/**
 * After an upload: checks every used file on the CDN (HTTP 200 or 206, same
 * byte size as public/) and writes src/marketing/data/generated/mediaCdn.json
 * with only the files that passed. A file that fails keeps loading from Netlify.
 *
 *   node scripts/media-cdn/finalize.mjs https://dxxxx.cloudfront.net
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const origin = String(process.argv[2] || '').replace(/\/$/, '');
if (!/^https:\/\//.test(origin)) throw new Error('usage: finalize.mjs https://<cdn host>');
const { files } = JSON.parse(fs.readFileSync(path.join(root, 'scripts/media-cdn/used-media.json'), 'utf8'));
const passed = [];
const failed = [];
const queue = [...files];
async function worker() {
  for (let f = queue.shift(); f; f = queue.shift()) {
    try {
      const res = await fetch(origin + f.path, { headers: { Range: 'bytes=0-0' } });
      const total = Number((res.headers.get('content-range') || '').split('/')[1] || res.headers.get('content-length'));
      if ((res.status === 206 || res.status === 200) && total === f.bytes) passed.push(f.path);
      else failed.push(`${f.path} ${res.status} ${total} != ${f.bytes}`);
      await res.arrayBuffer();
    } catch (e) { failed.push(`${f.path} ${e.message}`); }
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
passed.sort();
fs.writeFileSync(path.join(root, 'src/marketing/data/generated/mediaCdn.json'), JSON.stringify({ origin, files: passed }, null, 2) + '\n');
console.log(`CDN live: ${passed.length} of ${files.length}`);
if (failed.length) console.error(`not on CDN (stay on Netlify):\n${failed.slice(0, 40).join('\n')}`);
