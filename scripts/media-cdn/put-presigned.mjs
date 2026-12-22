/**
 * Uploads public/ files to S3 through presigned PUT URLs (the AWS MCP connector
 * signs them; this machine needs no AWS keys).
 *
 *   node scripts/media-cdn/put-presigned.mjs <urls.json>
 *
 * urls.json: [{ "key": "marketing/demos/x.mp4", "url": "https://…" }, …]
 * Each URL must be signed with ContentType and CacheControl equal to
 * contentType(key) and CACHE below, because those headers are sent here.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const CACHE = 'public, max-age=31536000, immutable';
export function contentType(key) {
  const ext = key.split('.').pop().toLowerCase();
  return { mp4: 'video/mp4', webm: 'video/webm', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[ext] || 'application/octet-stream';
}

if (process.argv[2]) {
  const list = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  let ok = 0;
  const failed = [];
  const queue = [...list];
  async function worker() {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const body = fs.readFileSync(path.join(root, 'public', job.key));
      const res = await fetch(job.url, { method: 'PUT', body, headers: { 'Content-Type': contentType(job.key), 'Cache-Control': CACHE } });
      if (res.ok) ok += 1; else failed.push(`${job.key} ${res.status} ${(await res.text()).slice(0, 160)}`);
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log(`uploaded ${ok} of ${list.length}`);
  if (failed.length) { console.error(failed.join('\n')); process.exit(1); }
}
