import { SITE_URL } from './marketingSeo';
import manifest from './generated/shareCards.json';

/**
 * Link-preview card for a route (og:image / twitter:image), 11 Dec 2026.
 * Cards are drawn by scripts/og/render-og-cards.mjs from scripts/og/cards.mjs into
 * public/share/<key>.jpg; this reads the manifest that script writes. Exact route first,
 * then the longest section prefix ("/docs/"), then the home card.
 */
export type ShareCard = { url: string; alt: string; width: number; height: number };

type Entry = { src: string; alt: string };
const exact = manifest.exact as Record<string, Entry>;
const prefix = manifest.prefix as Record<string, Entry>;
const prefixes = Object.keys(prefix).sort((a, b) => b.length - a.length);

export function shareCardFor(path: string): ShareCard {
  const clean = !path || path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  const hit =
    exact[clean] ||
    prefix[prefixes.find((p) => clean.startsWith(p)) ?? ''] ||
    exact['/'];
  return { url: `${SITE_URL}${hit.src}`, alt: hit.alt, width: manifest.width, height: manifest.height };
}
