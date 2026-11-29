/**
 * One way to send an event: `track(name, props)`.
 *
 * - The name must be in catalogue.json (typed: a typo is a compile error).
 * - Every event goes to PostHog. Events marked `ga` in the catalogue also go to GA4.
 * - The properties every event carries (page, touches, consent, release…) are
 *   registered on PostHog once per page view (see setPageContext), so they are not
 *   repeated in each call.
 * - Never throws, never runs during prerender, and in development warns about a
 *   property the catalogue does not list for that event.
 */
import catalogue from './catalogue.json';
import { pageSlugOf, pageTypeOf, viewportOf, type PageType } from './classify';
import { getConsentState, isInternal } from './consent';
import { getFirstTouch, getLastTouch } from './touch';
import { phCapture, phCaptureBeforeUnload, phRegister } from '../posthog';
import { trackEvent } from '../analytics';

export type EventName = keyof typeof catalogue.events;
export type EventProps = Record<string, string | number | boolean | null | undefined>;

type CatalogueEntry = { when: string; props: Record<string, string>; ga?: boolean };
const EVENTS = catalogue.events as Record<string, CatalogueEntry>;

export const SITE_RELEASE: string =
  typeof __SITE_RELEASE__ !== 'undefined' ? __SITE_RELEASE__ : 'dev';

let page: { path: string; type: PageType; slug: string } = { path: '/', type: 'home', slug: 'home' };
let notFoundFlag = false;

function live(): boolean {
  return typeof window !== 'undefined' && !window.__TOPEDGE_PRERENDER__;
}

function clean(props: EventProps): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === '') continue;
    out[k] = typeof v === 'string' ? v.slice(0, 200) : v;
  }
  return out;
}

function devCheck(name: string, props: EventProps): void {
  if (!import.meta.env?.DEV) return;
  const entry = EVENTS[name];
  if (!entry) {
    console.warn(`[tracking] "${name}" is not in catalogue.json`);
    return;
  }
  for (const k of Object.keys(props)) {
    if (!(k in entry.props)) console.warn(`[tracking] "${name}" has no property "${k}" in catalogue.json`);
  }
}

/** The properties every event carries. */
export function commonProps(): Record<string, string | boolean> {
  const ft = getFirstTouch();
  const lt = getLastTouch();
  const out: Record<string, string | boolean> = {
    page_path: page.path,
    page_type: page.type,
    page_slug: page.slug,
    surface: 'react',
    viewport: viewportOf(window.innerWidth || 1280),
    is_internal: isInternal(),
    consent_state: getConsentState(),
    site_release: SITE_RELEASE,
  };
  if (ft) {
    out.ft_channel = ft.channel;
    out.ft_source = ft.source;
    out.ft_landing = ft.lp;
  }
  if (lt) {
    out.lt_channel = lt.channel;
    out.lt_source = lt.source;
  }
  return out;
}

/** Called on every route change, before the page view is sent. */
export function setPageContext(path: string): void {
  notFoundFlag = false;
  const clean = (path || '/').split('?')[0];
  page = { path: clean, type: pageTypeOf(clean), slug: pageSlugOf(clean) };
  if (live()) phRegister(commonProps());
}

/** The 404 page calls this when it renders. */
export function markNotFound(): void {
  notFoundFlag = true;
  page = { ...page, type: 'not_found' };
  if (live()) phRegister(commonProps());
}

export function isNotFound(): boolean {
  return notFoundFlag;
}

export function currentPage(): { path: string; type: PageType; slug: string } {
  return page;
}

/**
 * Send a catalogue event. `beacon` for clicks that navigate away, so the request
 * outlives the page.
 */
export function track(name: EventName, props: EventProps = {}, opts: { beacon?: boolean } = {}): void {
  if (!live()) return;
  try {
    devCheck(name, props);
    const payload = clean(props);
    if (opts.beacon) phCaptureBeforeUnload(name, payload);
    else phCapture(name, payload);
    if (EVENTS[name]?.ga) {
      trackEvent(name, {
        ...payload,
        page_path: page.path,
        page_type: page.type,
        ...(opts.beacon ? { transport_type: 'beacon' } : {}),
      });
    }
  } catch {
    /* tracking must never break the page */
  }
}
