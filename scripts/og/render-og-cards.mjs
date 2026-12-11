// Renders every share card in scripts/og/cards.mjs to public/share/<key>.jpg (1200x630) and
// writes the route -> card manifest the site reads (src/marketing/data/generated/shareCards.json).
// Drawn at 1x so the dither dots stay pixel-sharp (a 2x downscale blurred them and doubled the JPEG); ImageMagick encodes the JPEG. Run from the repo root:
//   PW_CHROMIUM="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node scripts/og/render-og-cards.mjs [key,key]
// The site does not run this at build time: the JPEGs are committed. Re-run after changing a
// card, the client logos (trustBrands.json) or the template, then commit public/share/.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CARDS } from './cards.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const outDir = path.join(root, 'public/share');
const only = process.argv[2] ? new Set(process.argv[2].split(',')) : null;
const logos = JSON.parse(fs.readFileSync(path.join(root, 'src/marketing/data/trustBrands.json'), 'utf8'));

const keys = new Set();
for (const c of CARDS) {
  if (keys.has(c.key)) throw new Error(`duplicate card key ${c.key}`);
  keys.add(c.key);
}

fs.mkdirSync(outDir, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined, args: ['--allow-file-access-from-files', '--disable-web-security'] });
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await p.goto(pathToFileURL(path.join(here, 'card.html')).href, { waitUntil: 'networkidle' });

for (const card of CARDS) {
  if (only && !only.has(card.key)) continue;
  const size = await p.evaluate(([c, l]) => window.draw(c, l), [card, logos]);
  const png = path.join(tmp, `${card.key}.png`);
  await p.screenshot({ path: png, type: 'png' });
  const jpg = path.join(outDir, `${card.key}.jpg`);
  // ImageMagick, 4:2:0 chroma. scripts/check-image-weight.mjs fails the build over 100 KB, so
  // step the quality down from 86 until the card fits (most land at 86, 60-95 KB).
  let q = 86, kb;
  for (;;) {
    execFileSync('magick', [png, '-strip', '-sampling-factor', '4:2:0', '-quality', String(q), jpg]);
    kb = fs.statSync(jpg).size / 1024;
    if (kb <= 96 || q <= 66) break;
    q -= 4;
  }
  if (kb > 100) throw new Error(`${card.key}.jpg is ${Math.round(kb)} KB at q${q}; over the 100 KB image budget`);
  kb = Math.round(kb);
  console.log(`${card.key.padEnd(34)} ${String(kb).padStart(4)} KB q${q}  headline ${size}px`);
}
await b.close();

// Manifest: exact routes, plus prefixes ("/docs/") for every page under a section.
const exact = {};
const prefix = {};
for (const c of CARDS) {
  const entry = { src: `/share/${c.key}.jpg`, alt: c.alt };
  for (const r of c.paths) (r.length > 1 && r.endsWith('/') ? prefix : exact)[r] = entry;
}
const manifest = { width: 1200, height: 630, exact, prefix };
fs.writeFileSync(path.join(root, 'src/marketing/data/generated/shareCards.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`manifest: ${Object.keys(exact).length} routes, ${Object.keys(prefix).length} prefixes`);
