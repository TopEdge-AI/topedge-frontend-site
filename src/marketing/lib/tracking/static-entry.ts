/**
 * The tracker for pages React does not render: the generated keyword landing pages
 * (public/<slug>/index.html) and the static /privacy and /terms files.
 *
 * Built by scripts/build-static-tracker.mjs into public/te-track.js (esbuild, IIFE,
 * minified). It imports the same classify.ts, catalogue.json and
 * posthog-config.json as the React app, so the two surfaces cannot drift: same event
 * names (a name not in the catalogue is a type error here), same properties, same
 * channel rules, same consent regions, same PostHog options.
 *
 * The PostHog key, the direct host and the build hash are baked in at build time
 * (scripts/build-static-tracker.mjs `define`), so the page carries only a tiny inline
 * loader (scripts/lib/tracking-snippet.mjs). The landing pages have a 100 KB byte
 * budget, which is why this is a file and not inline. window.__TE_TRACK still
 * overrides the baked values, for previews.
 *
 * Things the landing pages already do inline and this file does NOT repeat:
 * te_attr / te_ref capture and the signup href (scripts/lp/attribution.js), the
 * GA4 cta_click and the Google Ads conversion on the trial button.
 *
 * The Meta pixel (id baked in from VITE_META_PIXEL_ID) follows the same rules as
 * metaPixel.ts: consent-gated, never for internal browsers, PageView + ViewContent on
 * load, Lead on a signup click, Contact on a WhatsApp sales click.
 */
import catalogue from './catalogue.json';
import phShared from './posthog-config.json';
import {
  classifyHref,
  classifyTouch,
  fallbackCtaId,
  hostOf,
  isOwnHost,
  needsConsent,
  pageSlugOf,
  pageTypeOf,
  regionFromTimeZone,
  slugify,
  viewportOf,
  CONSENT_REGIONS,
  type Touch,
} from './classify';

type EventName = keyof typeof catalogue.events;
type Props = Record<string, string | number | boolean | undefined>;
type Ph = {
  init: (k: string, c: Record<string, unknown>) => void;
  capture: (e: string, p?: Record<string, unknown>, o?: Record<string, unknown>) => void;
  register: (p: Record<string, unknown>) => void;
  opt_in_capturing?: () => void;
  opt_out_capturing?: () => void;
  startSessionRecording?: () => void;
  stopSessionRecording?: () => void;
};

declare global {
  interface Window {
    __TE_TRACK?: { k?: string; h?: string; r?: string };
  }
  // Baked in by scripts/build-static-tracker.mjs.
  const __TE_PH_KEY__: string;
  const __TE_PH_HOST__: string;
  const __TE_RELEASE__: string;
  const __TE_META_PIXEL__: string;
  interface Window {
    __teSetHrefs?: () => void;
  }
}

(function () {
  const w = window;
  const d = document;
  const baked = {
    k: typeof __TE_PH_KEY__ === 'string' ? __TE_PH_KEY__ : '',
    h: typeof __TE_PH_HOST__ === 'string' ? __TE_PH_HOST__ : '',
    r: typeof __TE_RELEASE__ === 'string' ? __TE_RELEASE__ : '',
  };
  const cfg = { ...baked, ...(w.__TE_TRACK || {}) };
  const KEY = String(cfg.k || '');
  const ph = (): Ph | undefined => (w as unknown as { posthog?: Ph }).posthog;
  let ready = false;
  const queue: Array<() => void> = [];

  /* ---------------- consent (same rules as consent.ts) ---------------- */

  let region = 'OTHER';
  try {
    const forced = new URLSearchParams(location.search).get('te_region');
    region = forced && /^[A-Z]{2,5}$/.test(forced) ? forced : regionFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone || '');
  } catch {
    /* ignore */
  }
  const domain = /(^|\.)topedgeai\.com$/.test(location.hostname) ? '; Domain=.topedgeai.com' : '';
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  const stored = (): string => {
    const m = d.cookie.match(/(?:^|;\s*)te_consent=([^;]*)/);
    const [c, ts] = (m ? decodeURIComponent(m[1]) : '').split('.');
    return (c === 'granted' || c === 'denied') && Date.now() / 1000 - Number(ts) < 15724800 ? c : '';
  };
  const consentState = (): string => {
    const s = stored();
    if (!needsConsent(region, CONSENT_REGIONS)) return s === 'denied' ? 'denied' : 'not_required';
    return s || 'pending';
  };
  const full = () => {
    const s = consentState();
    return s === 'granted' || s === 'not_required';
  };
  const isInternal = (): boolean => {
    try {
      const v = new URLSearchParams(location.search).get('te_internal');
      if (v === '1' || v === '0') {
        d.cookie = `te_internal=${v}; Path=/; Max-Age=${v === '1' ? 31536000 : 0}; SameSite=Lax${domain}${secure}`;
      }
    } catch {
      /* ignore */
    }
    return /(?:^|;\s*)te_internal=1/.test(d.cookie);
  };
  const internal = isInternal();

  /* ---------------- Meta pixel (same rules as metaPixel.ts) ---------------- */

  const PIXEL = typeof __TE_META_PIXEL__ === 'string' && /^\d{10,20}$/.test(__TE_META_PIXEL__) ? __TE_META_PIXEL__ : '';
  type Fbq = ((...a: unknown[]) => void) & { queue: unknown[]; loaded: boolean; version: string; push: unknown; callMethod?: (...a: unknown[]) => void };
  let pixelOn = false;
  function fb(...args: unknown[]) {
    if (!pixelOn) return;
    try {
      (w as unknown as { fbq: Fbq }).fbq(...args);
    } catch {
      /* ignore */
    }
  }
  function bootPixel() {
    if (pixelOn || !PIXEL || internal || !full()) return;
    pixelOn = true;
    const n = function (...a: unknown[]) {
      if (n.callMethod) n.callMethod(...a);
      else n.queue.push(a);
    } as Fbq;
    n.queue = [];
    n.loaded = true;
    n.version = '2.0';
    n.push = n;
    (w as unknown as { fbq: Fbq; _fbq: Fbq }).fbq = n;
    (w as unknown as { _fbq: Fbq })._fbq = n;
    fb('init', PIXEL);
    fb('track', 'PageView');
    const pt = pageTypeOf(location.pathname.replace(/\/+$/, '') || '/');
    if (pt === 'landing_page' || pt === 'pricing' || pt === 'feature' || pt === 'compare') {
      fb('track', 'ViewContent', { content_category: pt, content_name: pageSlugOf(location.pathname.replace(/\/+$/, '') || '/') });
    }
    const s = d.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    d.head.appendChild(s);
  }

  /* ---------------- touches (same rules as touch.ts) ---------------- */

  let ft: (Touch & { lp: string; ts: string }) | null = null;
  let lt: Touch | null = null;
  function readFt() {
    try {
      const m = d.cookie.match(/(?:^|;\s*)te_ft=([^;]*)/);
      const raw = localStorage.getItem('te_ft') || (m ? decodeURIComponent(m[1]) : '');
      const o = raw ? JSON.parse(raw) : null;
      return o && o.channel && Date.now() - Date.parse(o.ts) < 7776000000 ? o : null;
    } catch {
      return null;
    }
  }
  function writeTouches() {
    if (!full() || !ft) return;
    try {
      const json = JSON.stringify(ft);
      if (!readFt()) {
        localStorage.setItem('te_ft', json);
        d.cookie = `te_ft=${encodeURIComponent(json)}; Path=/; Max-Age=7776000; SameSite=Lax${domain}${secure}`;
      }
      sessionStorage.setItem('te_lt', JSON.stringify(lt));
    } catch {
      /* storage blocked */
    }
  }
  try {
    const now = classifyTouch(d.referrer, location.search);
    let prev: Touch | null = null;
    try {
      prev = full() ? JSON.parse(sessionStorage.getItem('te_lt') || 'null') : null;
    } catch {
      prev = null;
    }
    lt = now || prev || { channel: 'direct', source: 'direct', campaign: '' };
    ft = (full() && readFt()) || { ...lt, lp: location.pathname.slice(0, 200), ts: new Date().toISOString() };
    writeTouches();
  } catch {
    /* ignore */
  }

  // The signup links: add the first touch beside te_attr / via (attribution.js).
  function addFtToLinks() {
    if (!ft) return;
    d.querySelectorAll<HTMLAnchorElement>('a[data-cta="trial"]').forEach((a) => {
      try {
        const u = new URL(a.href);
        u.searchParams.set('ft_channel', ft!.channel);
        if (ft!.source) u.searchParams.set('ft_source', ft!.source);
        if (ft!.lp) u.searchParams.set('ft_lp', ft!.lp);
        u.searchParams.set('ft_ts', ft!.ts);
        a.href = u.toString();
      } catch {
        /* ignore */
      }
    });
  }
  addFtToLinks();
  // attribution.js rewrites the hrefs when the billing cycle changes.
  d.querySelectorAll('.cycle button[data-cycle]').forEach((b) => b.addEventListener('click', () => setTimeout(addFtToLinks, 10)));

  /* ---------------- sending ---------------- */

  const path = location.pathname.replace(/\/+$/, '') || '/';
  const common = (): Record<string, unknown> => ({
    page_path: path,
    page_type: pageTypeOf(path),
    page_slug: pageSlugOf(path),
    surface: 'static',
    viewport: viewportOf(w.innerWidth || 1280),
    is_internal: internal,
    consent_state: consentState(),
    site_release: cfg.r || 'unknown',
    ft_channel: ft?.channel,
    ft_source: ft?.source,
    ft_landing: ft?.lp,
    lt_channel: lt?.channel,
    lt_source: lt?.source,
  });

  function send(fn: () => void) {
    if (!KEY) return;
    if (ready) {
      try {
        fn();
      } catch {
        /* ignore */
      }
    } else if (queue.length < 200) queue.push(fn);
  }

  function track(name: EventName, props: Props = {}, beacon = false) {
    const clean: Record<string, unknown> = {};
    for (const k in props) if (props[k] !== undefined && props[k] !== '') clean[k] = props[k];
    send(() => ph()?.capture(name, clean, beacon ? { transport: 'sendBeacon', send_instantly: true } : undefined));
  }

  function applyConsent() {
    const p = ph();
    if (!p) return;
    if (full()) {
      p.opt_in_capturing?.();
      p.startSessionRecording?.();
    } else {
      p.stopSessionRecording?.();
      p.opt_out_capturing?.();
    }
  }

  function loadPostHog() {
    if (!KEY) return;
    const onSite = location.hostname === 'topedgeai.com' || location.hostname === 'www.topedgeai.com';
    const api = onSite ? location.origin + phShared.proxy_path : cfg.h || phShared.direct_host;
    const isFull = full();
    const s = d.createElement('script');
    s.async = true;
    s.src = `${api}/static/array.js`;
    s.onload = () => {
      try {
        ph()?.init(KEY, {
          ...phShared.options,
          defaults: phShared.defaults,
          api_host: api,
          ui_host: phShared.ui_host,
          capture_pageview: false,
          ...(isFull ? {} : { cookieless_mode: 'on_reject', disable_session_recording: true }),
          loaded: (p: Ph) => {
            if (!isFull) applyConsent();
            p.register(common());
            ready = true;
            queue.splice(0).forEach((fn) => {
              try {
                fn();
              } catch {
                /* ignore */
              }
            });
          },
        });
      } catch {
        /* ignore */
      }
    };
    d.head.appendChild(s);
  }

  /* ---------------- page view ---------------- */

  const ref = hostOf(d.referrer);
  send(() => ph()?.capture('$pageview', { $current_url: location.href, referrer_host: ref && !isOwnHost(ref) ? ref : '', is_entry: !ref || !isOwnHost(ref), is_404: false }));

  /* ---------------- clicks ---------------- */

  function sectionOf(el: Element | null): string {
    let node = el?.closest('[data-section], section[id], section[aria-labelledby], section[aria-label]') as HTMLElement | null;
    while (node) {
      const k = node.dataset.section || node.id || (node.getAttribute('aria-labelledby') || '').split(' ')[0] || slugify(node.getAttribute('aria-label') || '', 40);
      if (k) return k.slice(0, 64);
      node = node.parentElement?.closest('[data-section], section[id], section[aria-labelledby], section[aria-label]') as HTMLElement | null;
    }
    if (el?.closest('footer')) return 'footer';
    if (el?.closest('nav, header')) return 'nav';
    return '';
  }

  d.addEventListener(
    'click',
    (e) => {
      try {
        const t = e.target as Element | null;
        // The footer's "Cookie settings" link (plain /privacy#cookies without JS).
        const cookieLink = t?.closest?.('[data-cookie-settings], footer a[href="/privacy#cookies"]');
        if (cookieLink) {
          e.preventDefault();
          showBanner(true);
          return;
        }
        const el = t?.closest?.('[data-cta-id], a[href], button') as HTMLElement | null;
        if (!el) return;
        const tabBtn = el.closest('.cycle button[data-cycle]') as HTMLElement | null;
        if (tabBtn) {
          track('pricing_cycle_change', { cycle: tabBtn.dataset.cycle, section_id: sectionOf(tabBtn) });
          return;
        }
        const a = el.closest('a[href]') as HTMLAnchorElement | null;
        const href = a?.getAttribute('href') || '';
        const cls = href ? classifyHref(href, location.origin) : null;
        const marked = el.closest('[data-cta-id]') as HTMLElement | null;
        if (!cls && !marked) return;
        const section = sectionOf(el);
        const label = ((marked || a || el).getAttribute('aria-label') || (marked || a || el).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
        const dest = marked?.dataset.ctaDestination || cls?.destination || 'internal';
        // The landing pages name their buttons with data-cta (trial / shopify / whatsapp).
        const legacy = a?.dataset.cta ? `lp.${section || 'body'}.${a.dataset.cta}` : '';
        const ctaId = marked?.dataset.ctaId || legacy || fallbackCtaId(pageTypeOf(path), section, label, dest);
        const plan = a?.dataset.plan || cls?.plan || '';
        const cycle = cls?.cycle || '';
        const leaves = dest !== 'internal';
        track('cta_click', { cta_id: ctaId, cta_label: label, section_id: section, destination: dest, plan, cycle, href: href.slice(0, 200) }, leaves);
        if (dest === 'signup') {
          track('signup_click', { link_text: label, plan, cycle, cta_id: ctaId, section_id: section }, true);
          fb('track', 'Lead', { content_name: plan || 'signup', ...(cycle ? { content_category: cycle } : {}), cta_id: ctaId });
        } else if (dest === 'app_store') track('app_store_click', { link_text: label, cta_id: ctaId, section_id: section }, true);
        else if (dest === 'whatsapp_sales') {
          track('whatsapp_sales_click', { link_text: label, cta_id: ctaId, section_id: section }, true);
          fb('track', 'Contact', { content_name: 'whatsapp_sales', cta_id: ctaId });
        }
        else if (dest === 'outbound') track('outbound_click', { host: cls?.host, cta_id: ctaId, section_id: section }, true);
      } catch {
        /* ignore */
      }
    },
    { capture: true },
  );

  // The /lp/suite quick setup form announces its steps; only a lead that reached Ops is a Meta Lead.
  d.addEventListener('te:lead', (e) => {
    try {
      const x = ((e as CustomEvent).detail || {}) as Record<string, string>;
      if (x.step === 'open') track('lead_form_open', { cta_id: x.cta_id });
      else if (x.step === 'answer') track('lead_form_answer', { orders_band: x.orders_band });
      else if (x.step === 'submit') {
        track('lead_form_submit', { orders_band: x.orders_band, status: x.status, cta_id: x.cta_id }, true);
        // Meta counts a Lead only for a finished form that reached Ops from a Shopify store owner.
        if (x.status === 'sent' && x.orders_band !== 'No Shopify store') fb('track', 'Lead', { content_name: 'suite_quick_form', content_category: x.orders_band, cta_id: x.cta_id });
      }
    } catch {
      /* ignore */
    }
  });

  d.addEventListener(
    'toggle',
    (e) => {
      const det = e.target as HTMLDetailsElement;
      if (det?.tagName === 'DETAILS' && det.open) {
        track('faq_open', { question: (det.querySelector('summary')?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120), section_id: sectionOf(det) });
      }
    },
    true,
  );

  /* ---------------- sections and scroll ---------------- */

  if ('IntersectionObserver' in w) {
    const seen: Record<string, 1> = {};
    const timers = new Map<Element, number>();
    const els = Array.from(d.querySelectorAll('[data-section], section[id]'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          const el = en.target as HTMLElement;
          const key = (el.dataset.section || el.id).slice(0, 64);
          if (!key || seen[key]) continue;
          const vis = en.isIntersecting && (en.intersectionRatio >= 0.5 || en.intersectionRect.height >= (w.innerHeight || 800) * 0.5);
          if (vis && !timers.has(el)) {
            timers.set(
              el,
              w.setTimeout(() => {
                timers.delete(el);
                if (seen[key]) return;
                seen[key] = 1;
                track('section_view', { section_id: key, section_index: els.indexOf(el) });
              }, 1000),
            );
          } else if (!vis && timers.has(el)) {
            w.clearTimeout(timers.get(el));
            timers.delete(el);
          }
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75] },
    );
    els.forEach((el) => io.observe(el));
  }

  const reached: Record<number, 1> = {};
  let raf = 0;
  w.addEventListener(
    'scroll',
    () => {
      if (raf) return;
      raf = w.requestAnimationFrame(() => {
        raf = 0;
        const total = Math.max(d.documentElement.scrollHeight, d.body.scrollHeight);
        const pct = ((w.scrollY + w.innerHeight) / total) * 100;
        [25, 50, 75, 100].forEach((s) => {
          if (!reached[s] && pct >= (s === 100 ? 98 : s)) {
            reached[s] = 1;
            track('scroll_depth', { percent: s });
          }
        });
      });
    },
    { passive: true },
  );

  /* ---------------- video ---------------- */

  const vStarted = new WeakSet<HTMLVideoElement>();
  const vDone = new WeakMap<HTMLVideoElement, Record<number, 1>>();
  const vid = (v: HTMLVideoElement) => (v.dataset.videoId || v.id || (v.currentSrc.split('/').pop() || 'video').split('?')[0]).slice(0, 64);
  ['play', 'timeupdate', 'volumechange'].forEach((type) =>
    d.addEventListener(
      type,
      (e) => {
        const v = e.target as HTMLVideoElement;
        if (!v || v.tagName !== 'VIDEO') return;
        if (type === 'play' && !vStarted.has(v)) {
          vStarted.add(v);
          vDone.set(v, {});
          track('video_play', { video_id: vid(v) });
        } else if (type === 'timeupdate' && vDone.has(v) && v.duration) {
          const done = vDone.get(v)!;
          const pct = (v.currentTime / v.duration) * 100;
          [25, 50, 75, 100].forEach((s) => {
            if (!done[s] && pct >= (s === 100 ? 97 : s)) {
              done[s] = 1;
              track('video_progress', { video_id: vid(v), percent: s });
            }
          });
        } else if (type === 'volumechange' && !v.muted && v.volume > 0 && vStarted.has(v) && ((navigator as Navigator & { userActivation?: { isActive: boolean } }).userActivation?.isActive ?? true)) {
          track('video_unmute', { video_id: vid(v) });
        }
      },
      true,
    ),
  );

  /* ---------------- consent banner (same copy as ConsentBanner.tsx) ---------------- */

  let bannerEl: HTMLElement | null = null;
  function choose(choice: 'granted' | 'denied') {
    const value = `${choice}.${Math.floor(Date.now() / 1000)}`;
    d.cookie = `te_consent=${encodeURIComponent(value)}; Path=/; Max-Age=15724800; SameSite=Lax${domain}${secure}`;
    try {
      localStorage.setItem('te_consent', value);
    } catch {
      /* ignore */
    }
    bannerEl?.remove();
    bannerEl = null;
    applyConsent();
    writeTouches();
    if (choice === 'granted') bootPixel();
    const g = (w as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    if (g) {
      const v = choice === 'granted' ? 'granted' : 'denied';
      g('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    }
    track('consent_choice', { choice });
  }
  function showBanner(force: boolean) {
    if (bannerEl || (!force && consentState() !== 'pending')) return;
    const s = consentState();
    const now = s === 'granted' ? 'You accepted. ' : s === 'denied' ? 'You rejected. ' : '';
    const b = d.createElement('div');
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie choice');
    b.style.cssText =
      'position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;margin:0 auto;max-width:720px;display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;padding:14px 16px;background:#fff;color:#0c1222;border:1px solid #efeaf8;border-radius:12px;box-shadow:0 8px 30px rgba(12,18,34,.12);font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
    const btn = 'min-width:96px;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid #0c1222;background:#fff;color:#0c1222;font:500 14px/1 inherit;cursor:pointer;flex:1 0 auto';
    b.innerHTML =
      `<p style="margin:0;flex:1 1 260px;color:#5a6474">We use cookies for analytics, session recordings and ad measurement. ${now}<a href="/privacy#cookies" style="color:#7c3aed;text-decoration:underline">Privacy policy</a></p>` +
      `<div style="display:flex;gap:8px;flex:0 0 auto"><button type="button" data-c="denied" style="${btn}">Reject</button><button type="button" data-c="granted" style="${btn}">Accept</button></div>`;
    b.querySelectorAll('button[data-c]').forEach((x) =>
      x.addEventListener('click', () => choose((x as HTMLElement).dataset.c as 'granted' | 'denied')),
    );
    d.body.appendChild(b);
    bannerEl = b;
  }

  /* ---------------- boot ---------------- */

  showBanner(false);
  loadPostHog();
  // After load + idle, like the React site: the pixel is never on the critical path.
  const idle = () => ((w as unknown as { requestIdleCallback?: (f: () => void) => void }).requestIdleCallback || ((f: () => void) => w.setTimeout(f, 1)))(bootPixel);
  if (d.readyState === 'complete') idle();
  else w.addEventListener('load', idle, { once: true });
})();
