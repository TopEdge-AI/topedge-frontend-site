/**
 * The marketing site's tracking layer. Plan: docs/tracking-plan.md (generated from
 * catalogue.json by scripts/check-tracking.mjs --write).
 *
 *   catalogue.json   every event and its properties (the contract)
 *   classify.ts      pure rules: channels, page types, link destinations, regions
 *   consent.ts       consent state, te_consent, te_internal
 *   touch.ts         first touch (te_ft) and last touch
 *   track.ts         track(name, props) -> PostHog + GA4
 *   collectors.ts    clicks, sections, scroll, video, <details>
 *   metaPixel.ts     Meta pixel, inert until VITE_META_PIXEL_ID is set
 *
 * Boot order: main.tsx calls captureInternalFlag() and captureTouches() before React
 * renders; the Analytics component calls initTracking() once and pageView() on
 * every route change.
 */
import { initAnalytics, trackPageView } from '../analytics';
import { initPostHog, phPageView } from '../posthog';
import { hostOf, isOwnHost } from './classify';
import { onConsentChange } from './consent';
import { bindCollectors, resetCollectorsForPage } from './collectors';
import { initMetaPixel, metaPixelPageView } from './metaPixel';
import { persistTouches } from './touch';
import { currentPage, isNotFound, setPageContext } from './track';
import { persistHeldAttribution } from '../attribution';
import { persistHeldPartnerRef } from '../partnerRef';

export { track, markNotFound, currentPage } from './track';
export { sectionOf } from './collectors';
export type { EventName, EventProps } from './track';

let initialised = false;
let views = 0;

/** Routes that only redirect: no page view, the destination page counts instead. */
const REDIRECT_ROUTES = new Set(['/signup', '/login']);

export function initTracking(): void {
  if (initialised || typeof window === 'undefined' || window.__TOPEDGE_PRERENDER__) return;
  initialised = true;
  // Page context first, so anything sent before the first page view still carries it.
  setPageContext(window.location.pathname);
  initAnalytics();
  initPostHog();
  initMetaPixel();
  bindCollectors();
  // Accept writes what was held in memory until then.
  onConsentChange((s) => {
    if (s === 'granted' || s === 'not_required') {
      persistTouches();
      persistHeldAttribution();
      persistHeldPartnerRef();
    }
  });
}

/** One page view per real page. Call after the route's <title> has applied. */
export function pageView(pathWithSearch: string): void {
  if (typeof window === 'undefined' || window.__TOPEDGE_PRERENDER__) return;
  const path = pathWithSearch.split('?')[0].replace(/\/+$/, '') || '/';
  if (REDIRECT_ROUTES.has(path)) return;
  setPageContext(path);
  views += 1;
  const refHost = views === 1 ? hostOf(document.referrer) : '';
  const props = {
    referrer_host: refHost && !isOwnHost(refHost) ? refHost : '',
    is_entry: views === 1,
    is_404: isNotFound(),
  };
  phPageView(pathWithSearch, props);
  trackPageView(pathWithSearch);
  metaPixelPageView(currentPage());
  resetCollectorsForPage();
}
