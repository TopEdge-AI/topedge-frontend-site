/**
 * Automatic collectors: clicks, sections, scroll depth, video, FAQ <details>.
 *
 * All listeners are passive or capture-phase observers that never call
 * preventDefault, and every one is bound once, after load, by initTracking().
 *
 * HOW BUTTONS AND SECTIONS ARE NAMED
 *   data-cta-id="pricing.plan.growth"   on a button or link (PrimaryButton /
 *                                        GhostButton take `trackId` and render it)
 *   data-section="pricing-plans"         on a section (the shared Section component
 *                                        renders it from `id`)
 * A link with no id still counts: it is classified by where it goes, and given an
 * id built from page type, section and label (classify.ts fallbackCtaId). A section
 * with no data-section falls back to its `id`.
 */
import { classifyHref, fallbackCtaId, hostOf, slugify } from './classify';
import { currentPage, track } from './track';
import { trackAdsConversion, ADS_LP_CTA_LABEL } from '../analytics';
import { metaPixelContact, metaPixelLead } from './metaPixel';

/* ------------------------------------------------------------------ */
/* Clicks                                                              */
/* ------------------------------------------------------------------ */

/**
 * A section's tracking name: data-section, else its id, else the id of the heading
 * that labels it (aria-labelledby, stable), else its aria-label slugged. Most
 * sections on this site carry one of the last two already, so they are named
 * without an extra attribute.
 */
export function sectionKey(el: Element): string {
  const h = el as HTMLElement;
  const raw =
    h.dataset?.section ||
    h.id ||
    (h.getAttribute('aria-labelledby') || '').split(' ')[0].replace(/^mkt-/, '') ||
    slugify(h.getAttribute('aria-label') || '', 40);
  return (raw || '').slice(0, 64);
}

const SECTION_SELECTOR = '[data-section], section[id], section[aria-labelledby], section[aria-label]';

export function sectionOf(el: Element | null): string {
  if (!el) return '';
  let node: Element | null = el.closest(SECTION_SELECTOR);
  while (node) {
    const key = sectionKey(node);
    if (key) return key;
    node = node.parentElement?.closest(SECTION_SELECTOR) || null;
  }
  if (el.closest('footer')) return 'footer';
  if (el.closest('nav, header')) return 'nav';
  return '';
}

function labelOf(el: HTMLElement): string {
  const raw = el.dataset.ctaLabel || el.getAttribute('aria-label') || el.textContent || '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, 80);
}

function onClick(e: MouseEvent): void {
  try {
    const target = e.target as Element | null;
    if (!target?.closest) return;
    const el = target.closest('[data-cta-id], a[href], button') as HTMLElement | null;
    if (!el) return;
    // Filter tabs (templates, festivals…): one tab_change, named by the tablist.
    const tab = el.closest('[role="tab"]') as HTMLElement | null;
    const tablist = tab?.closest('[role="tablist"]') as HTMLElement | null;
    if (tab && tablist) {
      if (tablist.hasAttribute('data-tabs-skip') || tab.getAttribute('aria-selected') === 'true') return;
      const group = tablist.dataset.tabGroup || slugify(tablist.getAttribute('aria-label') || '', 40) || 'tabs';
      const name = (tab.dataset.tab || tab.childNodes[0]?.textContent || tab.textContent || '').replace(/\s+/g, ' ').trim();
      track('tab_change', { tab_group: group, tab: name.slice(0, 60) });
      return;
    }
    // Contents links have their own event.
    if (el.closest('[data-toc]')) {
      const href = el.getAttribute('href') || '';
      if (href.startsWith('#')) track('toc_click', { target: href.slice(1, 80) });
      return;
    }
    const markedEl = (el.matches('[data-cta-id]') ? el : el.closest('[data-cta-id]')) as HTMLElement | null;
    const anchor = (el.matches('a[href]') ? el : el.closest('a[href]')) as HTMLAnchorElement | null;
    const href = anchor?.getAttribute('href') || '';
    const cls = href ? classifyHref(href, window.location.origin) : null;
    if (!markedEl && !cls) return;

    const page = currentPage();
    const section = sectionOf(el);
    const label = labelOf(markedEl || anchor || el);
    const destination = (markedEl?.dataset.ctaDestination as string) || cls?.destination || 'internal';
    const ctaId = markedEl?.dataset.ctaId || fallbackCtaId(page.type, section, label, destination);
    const plan = markedEl?.dataset.plan || cls?.plan || '';
    const cycle = markedEl?.dataset.cycle || cls?.cycle || '';
    const leaves = destination !== 'internal';

    track(
      'cta_click',
      {
        cta_id: ctaId,
        cta_label: label,
        section_id: section,
        destination,
        plan,
        cycle,
        href: href ? href.slice(0, 200) : undefined,
      },
      { beacon: leaves },
    );

    if (destination === 'signup') {
      track('signup_click', { link_text: label, plan, cycle, cta_id: ctaId, section_id: section }, { beacon: true });
      // Secondary Google Ads conversion: reached signup. The account may not get created.
      trackAdsConversion(ADS_LP_CTA_LABEL, { page_path: page.path, plan });
      metaPixelLead({ plan, cycle, cta_id: ctaId });
    } else if (destination === 'app_store') {
      track('app_store_click', { link_text: label, cta_id: ctaId, section_id: section }, { beacon: true });
    } else if (destination === 'whatsapp_sales') {
      track('whatsapp_sales_click', { link_text: label, cta_id: ctaId, section_id: section }, { beacon: true });
      metaPixelContact({ cta_id: ctaId });
    } else if (destination === 'outbound') {
      track('outbound_click', { host: cls?.host || hostOf(href), cta_id: ctaId, section_id: section }, { beacon: true });
    }
  } catch {
    /* tracking must never break a click */
  }
}

/* ------------------------------------------------------------------ */
/* FAQ and other <details> blocks                                      */
/* ------------------------------------------------------------------ */

function onToggle(e: Event): void {
  try {
    const d = e.target as HTMLDetailsElement | null;
    if (!d || d.tagName !== 'DETAILS' || !d.open || d.closest('[data-toc]')) return;
    const q = d.querySelector('summary')?.textContent || '';
    track('faq_open', { question: q.replace(/\s+/g, ' ').trim().slice(0, 120), section_id: sectionOf(d) });
  } catch {
    /* ignore */
  }
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

let io: IntersectionObserver | null = null;
let mo: MutationObserver | null = null;
const seen = new Set<string>();
const timers = new Map<Element, number>();
const observed = new WeakSet<Element>();

function sectionEls(): Element[] {
  const root = document.querySelector('[role="main"]') || document.body;
  return Array.from(root.querySelectorAll(SECTION_SELECTOR)).filter((el) => sectionKey(el));
}

function scanSections(): void {
  if (!io) return;
  for (const el of sectionEls()) {
    if (observed.has(el)) continue;
    observed.add(el);
    io.observe(el);
  }
}

function onIntersect(entries: IntersectionObserverEntry[]): void {
  const vh = window.innerHeight || 800;
  for (const entry of entries) {
    const el = entry.target;
    const key = sectionKey(el);
    if (!key || seen.has(key)) continue;
    // Half of the section is visible, or the section fills half the screen (a tall
    // section can never be 50% visible on a phone).
    const visible = entry.isIntersecting && (entry.intersectionRatio >= 0.5 || entry.intersectionRect.height >= vh * 0.5);
    if (visible && !timers.has(el)) {
      timers.set(
        el,
        window.setTimeout(() => {
          timers.delete(el);
          if (seen.has(key)) return;
          seen.add(key);
          const index = sectionEls().findIndex((s) => sectionKey(s) === key);
          track('section_view', { section_id: key, section_index: index });
        }, 1000),
      );
    } else if (!visible && timers.has(el)) {
      window.clearTimeout(timers.get(el));
      timers.delete(el);
    }
  }
}

/* ------------------------------------------------------------------ */
/* Scroll depth                                                        */
/* ------------------------------------------------------------------ */

const STEPS = [25, 50, 75, 100];
const reached = new Set<number>();
let scrollRaf = 0;

function measureScroll(): void {
  scrollRaf = 0;
  const doc = document.documentElement;
  const total = Math.max(doc.scrollHeight, document.body?.scrollHeight || 0);
  if (total <= 0) return;
  const pct = ((window.scrollY + window.innerHeight) / total) * 100;
  for (const step of STEPS) {
    if (reached.has(step)) continue;
    if (pct >= (step === 100 ? 98 : step)) {
      reached.add(step);
      track('scroll_depth', { percent: step });
    }
  }
}

function onScroll(): void {
  if (!scrollRaf) scrollRaf = window.requestAnimationFrame(measureScroll);
}

/* ------------------------------------------------------------------ */
/* Video                                                               */
/* ------------------------------------------------------------------ */

const videoProgress = new WeakMap<HTMLVideoElement, Set<number>>();
const unmuted = new WeakSet<HTMLVideoElement>();

function videoId(v: HTMLVideoElement): string {
  const named = v.dataset.videoId || v.id;
  if (named) return named.slice(0, 64);
  const src = v.currentSrc || v.querySelector('source')?.getAttribute('src') || '';
  return (src.split('/').pop() || 'video').split('?')[0].slice(0, 64);
}

/** Time of the visitor's last pointer or key press. */
let lastGesture = 0;
const noteGesture = () => {
  lastGesture = Date.now();
};

function userGesture(): boolean {
  return Date.now() - lastGesture < 1500;
}

function onVideo(e: Event): void {
  const v = e.target as HTMLVideoElement | null;
  if (!v || v.tagName !== 'VIDEO') return;
  // Muted, looping background clips are decoration, not something a visitor chose to watch.
  if (v.autoplay && v.muted && v.loop && e.type !== 'volumechange') return;
  try {
    if (e.type === 'play') {
      if (!videoProgress.has(v)) {
        videoProgress.set(v, new Set());
        track('video_play', { video_id: videoId(v) });
      }
    } else if (e.type === 'timeupdate') {
      const done = videoProgress.get(v);
      if (!done || !v.duration || !Number.isFinite(v.duration)) return;
      const pct = (v.currentTime / v.duration) * 100;
      for (const step of STEPS) {
        if (!done.has(step) && pct >= (step === 100 ? 97 : step)) {
          done.add(step);
          track('video_progress', { video_id: videoId(v), percent: step });
        }
      }
    } else if (e.type === 'volumechange') {
      // Only a visitor's own unmute counts: players also change volume from code
      // (the home hero does on load), which is not a choice anyone made.
      if (!userGesture()) return;
      if (!v.muted && v.volume > 0 && !unmuted.has(v)) {
        unmuted.add(v);
        track('video_unmute', { video_id: videoId(v) });
      }
    }
  } catch {
    /* ignore */
  }
}

function onFullscreen(): void {
  const el = document.fullscreenElement as HTMLElement | null;
  if (!el) return;
  const v = (el.tagName === 'VIDEO' ? el : el.querySelector('video')) as HTMLVideoElement | null;
  if (v) track('video_fullscreen', { video_id: videoId(v) });
}

/* ------------------------------------------------------------------ */
/* Lifecycle                                                           */
/* ------------------------------------------------------------------ */

let bound = false;

export function bindCollectors(): void {
  if (bound || typeof window === 'undefined') return;
  bound = true;
  document.addEventListener('click', onClick, { capture: true, passive: true });
  document.addEventListener('toggle', onToggle, { capture: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  for (const t of ['play', 'timeupdate', 'volumechange']) {
    document.addEventListener(t, onVideo, { capture: true, passive: true });
  }
  document.addEventListener('fullscreenchange', onFullscreen);
  document.addEventListener('pointerdown', noteGesture, { capture: true, passive: true });
  document.addEventListener('keydown', noteGesture, { capture: true, passive: true });
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(onIntersect, { threshold: [0, 0.25, 0.5, 0.75] });
    let pending = 0;
    mo = new MutationObserver(() => {
      if (pending) return;
      pending = window.setTimeout(() => {
        pending = 0;
        scanSections();
      }, 400);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }
}

/** Reset per-page state. Called on every route change after the page view. */
export function resetCollectorsForPage(): void {
  seen.clear();
  reached.clear();
  timers.forEach((t) => window.clearTimeout(t));
  timers.clear();
  if (io) {
    io.disconnect();
    io = new IntersectionObserver(onIntersect, { threshold: [0, 0.25, 0.5, 0.75] });
  }
  // The observer was replaced, so every section has to be observed again.
  for (const el of sectionEls()) observed.delete(el);
  window.setTimeout(scanSections, 600);
}
