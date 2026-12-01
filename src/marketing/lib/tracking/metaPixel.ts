/**
 * Meta pixel for the marketing site (TopEdge AI Website Pixel, dataset 1000357309333700,
 * owned by the TopEdge Ai business portfolio, connected to the "TopEdge AI - Ads" ad
 * account).
 *
 * Loads only when VITE_META_PIXEL_ID is set at build time (netlify.toml sets it) AND
 * the visitor's consent state allows it (outside the consent regions, or after Accept).
 * Browsers marked internal with ?te_internal=1 never load it, so our own visits stay
 * out of ad audiences.
 *
 * The site's half of the funnel. Each step is a Meta standard event so Ads Manager can
 * optimise on it without custom conversions:
 *
 *   PageView              every real page (pageView() in ./index.ts)
 *   ViewContent           pricing, feature, compare and keyword landing pages
 *   Lead                  a click through to signup (collectors.ts)
 *   Contact               a click that opens a chat with our WhatsApp sales number
 *
 * The account itself is created on dash.topedgeai.com, which sends
 * CompleteRegistration and InitiateCheckout, and the API sends CompleteRegistration and
 * Purchase over the Conversions API. fbevents.js writes _fbp / _fbc on .topedgeai.com,
 * so the dashboard and the API see the same browser and the same ad click.
 *
 * The static landing pages carry the same pixel from static-entry.ts.
 */
import { afterLoadIdle } from '../afterLoadIdle';
import { canPersist, isInternal, onConsentChange } from './consent';
import type { PageType } from './classify';

type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown; callMethod?: (...a: unknown[]) => void };

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const RAW = String(import.meta.env?.VITE_META_PIXEL_ID ?? '').trim();
export const META_PIXEL_ID = /^\d{10,20}$/.test(RAW) ? RAW : '';

/** Standard events the site sends. Anything else would need a custom conversion. */
export type MetaStandardEvent = 'PageView' | 'ViewContent' | 'Lead' | 'Contact';

/** Page types whose view says "this person is evaluating the product". */
const VIEW_CONTENT_TYPES: ReadonlySet<PageType> = new Set<PageType>(['pricing', 'feature', 'compare', 'landing_page']);

let started = false;

function live(): boolean {
  return Boolean(META_PIXEL_ID) && typeof window !== 'undefined' && !window.__TOPEDGE_PRERENDER__ && !isInternal();
}

/** `pageViewNow`: a late start (after Accept) counts the page already open. */
function boot(pageViewNow: boolean): void {
  if (started || !live() || !canPersist()) return;
  started = true;
  // Meta's standard stub: queue calls until fbevents.js arrives.
  const n: Fbq = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue!.push(args);
  } as Fbq;
  n.queue = [];
  n.loaded = true;
  n.version = '2.0';
  n.push = n;
  window.fbq = n;
  window._fbq = n;
  window.fbq('init', META_PIXEL_ID);
  if (pageViewNow) window.fbq('track', 'PageView');
  afterLoadIdle(() => {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
  });
}

export function initMetaPixel(): void {
  if (!live()) return;
  // The first page view is sent by pageView() in ./index.ts once the route renders.
  boot(false);
  onConsentChange(() => boot(true));
}

/** Send one standard event. No-op until the pixel has started; never throws. */
export function metaPixelEvent(name: MetaStandardEvent, params: Record<string, unknown> = {}): void {
  if (!started || !window.fbq) return;
  try {
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== '') clean[k] = v;
    if (Object.keys(clean).length) window.fbq('track', name, clean);
    else window.fbq('track', name);
  } catch {
    /* tracking must never break the page */
  }
}

/** PageView, plus ViewContent on the pages that show buying intent. */
export function metaPixelPageView(page?: { type: PageType; slug: string }): void {
  metaPixelEvent('PageView');
  if (page && VIEW_CONTENT_TYPES.has(page.type)) {
    metaPixelEvent('ViewContent', { content_category: page.type, content_name: page.slug });
  }
}

/** A click through to signup. */
export function metaPixelLead(props: { plan?: string; cycle?: string; cta_id?: string } = {}): void {
  metaPixelEvent('Lead', { content_name: props.plan || 'signup', content_category: props.cycle, cta_id: props.cta_id });
}

/** A click that opens a chat with our WhatsApp sales number. */
export function metaPixelContact(props: { cta_id?: string } = {}): void {
  metaPixelEvent('Contact', { content_name: 'whatsapp_sales', cta_id: props.cta_id });
}
