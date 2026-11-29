/**
 * Meta pixel, inert until configured.
 *
 * Loads only when VITE_META_PIXEL_ID is set at build time AND the visitor's consent
 * state allows it (outside the consent regions, or after Accept). Sends PageView on
 * every route change and Lead on a signup click. With no id, nothing loads and
 * nothing is sent — the old component logged a console warning on every route.
 */
import { afterLoadIdle } from '../afterLoadIdle';
import { canPersist, onConsentChange } from './consent';

type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown; callMethod?: (...a: unknown[]) => void };

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const RAW = String(import.meta.env?.VITE_META_PIXEL_ID ?? '').trim();
export const META_PIXEL_ID = /^\d{10,20}$/.test(RAW) ? RAW : '';

let started = false;

function live(): boolean {
  return Boolean(META_PIXEL_ID) && typeof window !== 'undefined' && !window.__TOPEDGE_PRERENDER__;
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

export function metaPixelPageView(): void {
  if (!started || !window.fbq) return;
  try {
    window.fbq('track', 'PageView');
  } catch {
    /* ignore */
  }
}

export function metaPixelLead(props: Record<string, unknown> = {}): void {
  if (!started || !window.fbq) return;
  try {
    window.fbq('track', 'Lead', props);
  } catch {
    /* ignore */
  }
}
