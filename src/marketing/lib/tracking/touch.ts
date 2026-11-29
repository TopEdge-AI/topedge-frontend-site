/**
 * First touch and last touch for every visitor.
 *
 *   te_ft  first touch, written once and kept for 90 days: { channel, source,
 *          campaign, lp, ts }. localStorage plus a cookie on `.topedgeai.com`, the
 *          same shape rules as te_attr, so the API reads it at signup with no help
 *          from the dashboard.
 *   last   this visit's source, kept in memory for the page session (and in
 *          sessionStorage when storage is allowed, so an SPA reload keeps it).
 *
 * Sources and Funnel in the admin Website page credit FIRST touch. Last touch is
 * shown beside it and never summed with it.
 *
 * In a consent region before Accept nothing is written: both records live in memory
 * for this page session only, and the signup link still carries them in its query
 * string (a URL is not device storage). On Accept, `persistTouches()` writes them.
 */
import { classifyTouch, type Touch } from './classify';
import { canPersist } from './consent';

export type FirstTouch = Touch & { lp: string; ts: string };

const FT = 'te_ft';
const LT = 'te_lt';
const MAX_AGE_S = 60 * 60 * 24 * 90;

let firstTouch: FirstTouch | null = null;
let lastTouch: Touch | null = null;

function clean(v: unknown, max = 120): string {
  return String(v ?? '').replace(/[<>"'`;]/g, '').trim().slice(0, max);
}

function validFt(raw: string | null | undefined): FirstTouch | null {
  if (!raw) return null;
  try {
    const o = JSON.parse(raw) as Record<string, unknown>;
    const ts = String(o.ts || '');
    const t = Date.parse(ts);
    if (!Number.isFinite(t) || Date.now() - t > MAX_AGE_S * 1000) return null;
    const channel = clean(o.channel, 32);
    if (!channel) return null;
    return {
      channel: channel as Touch['channel'],
      source: clean(o.source, 80),
      campaign: clean(o.campaign, 80),
      lp: clean(o.lp, 200),
      ts,
    };
  } catch {
    return null;
  }
}

function readStoredFt(): FirstTouch | null {
  try {
    const fromLs = validFt(window.localStorage.getItem(FT));
    if (fromLs) return fromLs;
  } catch {
    /* storage blocked */
  }
  try {
    const m = document.cookie.match(/(?:^|;\s*)te_ft=([^;]*)/);
    return m ? validFt(decodeURIComponent(m[1])) : null;
  } catch {
    return null;
  }
}

function writeFt(ft: FirstTouch): void {
  const json = JSON.stringify(ft);
  try {
    window.localStorage.setItem(FT, json);
  } catch {
    /* storage blocked */
  }
  try {
    const h = window.location.hostname;
    const onSite = h === 'topedgeai.com' || h.endsWith('.topedgeai.com');
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${FT}=${encodeURIComponent(json)}; Path=/; Max-Age=${MAX_AGE_S}; SameSite=Lax${onSite ? '; Domain=.topedgeai.com' : ''}${secure}`;
  } catch {
    /* ignore */
  }
}

function writeLt(lt: Touch): void {
  try {
    window.sessionStorage.setItem(LT, JSON.stringify(lt));
  } catch {
    /* storage blocked */
  }
}

function readLt(): Touch | null {
  try {
    const raw = window.sessionStorage.getItem(LT);
    if (!raw) return null;
    const o = JSON.parse(raw) as Touch;
    return o && o.channel ? o : null;
  } catch {
    return null;
  }
}

/** Call once per full page load, before React renders. */
export function captureTouches(): void {
  if (typeof window === 'undefined') return;
  try {
    const now = classifyTouch(document.referrer, window.location.search);
    const persist = canPersist();
    lastTouch = now || (persist ? readLt() : null) || { channel: 'direct', source: 'direct', campaign: '' };
    if (persist) writeLt(lastTouch);

    const stored = persist ? readStoredFt() : null;
    if (stored) {
      firstTouch = stored;
    } else {
      firstTouch = {
        ...lastTouch,
        lp: window.location.pathname.slice(0, 200),
        ts: new Date().toISOString(),
      };
      if (persist) writeFt(firstTouch);
    }
  } catch {
    /* attribution must never break the page */
  }
}

/** After Accept: write what was held in memory. */
export function persistTouches(): void {
  if (!canPersist()) return;
  if (firstTouch && !readStoredFt()) writeFt(firstTouch);
  if (lastTouch) writeLt(lastTouch);
}

export function getFirstTouch(): FirstTouch | null {
  return firstTouch;
}

export function getLastTouch(): Touch | null {
  return lastTouch;
}

/** Query parameters for the dashboard signup link. */
export function touchQuery(): Record<string, string> {
  const ft = firstTouch;
  if (!ft) return {};
  const out: Record<string, string> = { ft_channel: ft.channel };
  if (ft.source) out.ft_source = ft.source;
  if (ft.lp) out.ft_lp = ft.lp;
  if (ft.ts) out.ft_ts = ft.ts;
  return out;
}
