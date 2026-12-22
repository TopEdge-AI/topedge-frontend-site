/**
 * Node twin of src/marketing/lib/media.ts for the static landing pages:
 * returns the media CDN URL for a public/ path that is live on the CDN
 * (listed in src/marketing/data/generated/mediaCdn.json), else the path as is.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/marketing/data/generated/mediaCdn.json'), 'utf8'));
const ORIGIN = String(manifest.origin || '').replace(/\/$/, '');
const FILES = new Set(manifest.files || []);

export function mediaUrl(src) {
  if (!src || !ORIGIN || !src.startsWith('/')) return src;
  const q = src.indexOf('?');
  const p = q === -1 ? src : src.slice(0, q);
  return FILES.has(p) ? ORIGIN + src : src;
}

export const MEDIA_ORIGIN = ORIGIN;
