/**
 * Consent state for the marketing site.
 *
 *   not_required  outside the consent regions: tracking runs as it always has
 *   pending       in a consent region, no choice yet: cookieless counting only
 *   granted       Accept: everything on (GA4, Ads, PostHog with replay, Meta pixel)
 *   denied        Reject: stays cookieless
 *
 * The region comes from the device time zone (classify.ts), never from a network
 * call. The choice is stored for 6 months in a `te_consent` cookie on
 * `.topedgeai.com` (value `granted.<unix seconds>` / `denied.<unix seconds>`) so the
 * dashboard can honour it later, and mirrored in localStorage.
 *
 * The consent cookie and the `te_internal` staff flag are always stored: the first
 * is strictly necessary, the second is set by our own staff on purpose. Every other
 * write this site makes (te_attr, te_ft, te_ref, PostHog's cookie) asks
 * `canPersist()` first.
 */
import { CONSENT_REGIONS, needsConsent, regionFromTimeZone } from './classify';

export type ConsentState = 'not_required' | 'pending' | 'granted' | 'denied';

const COOKIE = 'te_consent';
const MAX_AGE_S = 60 * 60 * 24 * 182;

let cachedRegion: string | null = null;
const listeners = new Set<(s: ConsentState) => void>();

export function consentRegion(): string {
  if (cachedRegion) return cachedRegion;
  let tz = '';
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    /* very old browser: treat as outside */
  }
  // ?te_region=EEA lets staff test the banner from India without changing the OS clock.
  try {
    const forced = new URLSearchParams(window.location.search).get('te_region');
    if (forced && /^[A-Z]{2,5}$/.test(forced)) {
      cachedRegion = forced;
      return forced;
    }
  } catch {
    /* ignore */
  }
  cachedRegion = regionFromTimeZone(tz);
  return cachedRegion;
}

export function inConsentRegion(): boolean {
  return needsConsent(consentRegion(), CONSENT_REGIONS);
}

function cookieDomain(): string {
  try {
    const h = window.location.hostname;
    return h === 'topedgeai.com' || h.endsWith('.topedgeai.com') ? '; Domain=.topedgeai.com' : '';
  } catch {
    return '';
  }
}

function readStoredChoice(): 'granted' | 'denied' | '' {
  try {
    const m = document.cookie.match(/(?:^|;\s*)te_consent=([^;]*)/);
    const raw = m ? decodeURIComponent(m[1]) : window.localStorage.getItem(COOKIE) || '';
    const [choice, ts] = raw.split('.');
    const age = Date.now() / 1000 - Number(ts);
    if ((choice === 'granted' || choice === 'denied') && Number.isFinite(age) && age < MAX_AGE_S) return choice;
  } catch {
    /* storage blocked */
  }
  return '';
}

export function getConsentState(): ConsentState {
  if (typeof window === 'undefined') return 'pending';
  if (!inConsentRegion()) {
    // Outside the regions a stored Reject is still honoured: the footer link offers
    // the choice to everyone, and someone who said no should not be tracked anyway.
    return readStoredChoice() === 'denied' ? 'denied' : 'not_required';
  }
  return readStoredChoice() || 'pending';
}

/** May this site write cookies or local storage beyond the strictly necessary? */
export function canPersist(): boolean {
  const s = getConsentState();
  return s === 'not_required' || s === 'granted';
}

/** Whether a choice has been made (or is not needed). */
export function choiceMade(): boolean {
  return getConsentState() !== 'pending';
}

export function setConsent(choice: 'granted' | 'denied'): void {
  try {
    const value = `${choice}.${Math.floor(Date.now() / 1000)}`;
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${COOKIE}=${encodeURIComponent(value)}; Path=/; Max-Age=${MAX_AGE_S}; SameSite=Lax${cookieDomain()}${secure}`;
    try {
      window.localStorage.setItem(COOKIE, value);
    } catch {
      /* storage blocked */
    }
  } catch {
    /* ignore */
  }
  const state = getConsentState();
  listeners.forEach((fn) => {
    try {
      fn(state);
    } catch {
      /* a listener must not break the others */
    }
  });
}

export function onConsentChange(fn: (s: ConsentState) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/* ------------------------------------------------------------------ */
/* Cookie settings: the footer link reopens the banner                 */
/* ------------------------------------------------------------------ */

const OPEN_EVENT = 'te:consent-open';

export function openConsentSettings(): void {
  try {
    window.dispatchEvent(new Event(OPEN_EVENT));
  } catch {
    /* ignore */
  }
}

export function onConsentSettingsOpen(fn: () => void): () => void {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
}

/* ------------------------------------------------------------------ */
/* Internal (staff) traffic                                            */
/* ------------------------------------------------------------------ */

const INTERNAL = 'te_internal';
const INTERNAL_MAX_AGE_S = 60 * 60 * 24 * 365;

/**
 * `?te_internal=1` marks this browser as ours for a year, `?te_internal=0` clears it.
 * Call once at boot. Always stored, whatever the consent state: it exists to keep
 * our own visits out of the numbers.
 */
export function captureInternalFlag(): void {
  try {
    const v = new URLSearchParams(window.location.search).get(INTERNAL);
    if (v !== '1' && v !== '0') return;
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    const age = v === '1' ? INTERNAL_MAX_AGE_S : 0;
    document.cookie = `${INTERNAL}=${v}; Path=/; Max-Age=${age}; SameSite=Lax${cookieDomain()}${secure}`;
    try {
      if (v === '1') window.localStorage.setItem(INTERNAL, '1');
      else window.localStorage.removeItem(INTERNAL);
    } catch {
      /* storage blocked */
    }
  } catch {
    /* ignore */
  }
}

export function isInternal(): boolean {
  try {
    if (/(?:^|;\s*)te_internal=1/.test(document.cookie)) return true;
    return window.localStorage.getItem(INTERNAL) === '1';
  } catch {
    return false;
  }
}
