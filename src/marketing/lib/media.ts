import cdn from '../data/generated/mediaCdn.json';

/**
 * Film and poster URLs, served from the media CDN (S3 + CloudFront) when the
 * file has been uploaded there, otherwise from the site itself.
 *
 * `mediaCdn.json` is written by `scripts/media-cdn/sync.mjs` after an upload:
 * `origin` is the CDN host and `files` lists every public/ path that is live on
 * it. A film added later and not yet uploaded is simply not in the list, so it
 * keeps loading from Netlify; nothing breaks between a new film and its sync.
 * The query string (?v=…) is kept: CloudFront includes it in the cache key.
 */
const ORIGIN = String(cdn.origin || '').replace(/\/$/, '');
const FILES = new Set<string>(cdn.files as string[]);

export function mediaUrl(src: string): string;
export function mediaUrl(src: string | undefined): string | undefined;
export function mediaUrl(src: string | undefined): string | undefined {
  if (!src || !ORIGIN || !src.startsWith('/')) return src;
  const q = src.indexOf('?');
  const path = q === -1 ? src : src.slice(0, q);
  return FILES.has(path) ? ORIGIN + src : src;
}

export const MEDIA_ORIGIN = ORIGIN;
