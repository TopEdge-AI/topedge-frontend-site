// Renders suite-og.html to public/og/suite.jpg (1200x630, drawn at 2x and downscaled by Chrome's
// JPEG encoder via a second 1x pass for sharp text). Run from the repo root:
//   PW_CHROMIUM="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node seo-audit/2026-12-08/og/render.mjs
import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '../../../public/og/suite.jpg');
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined });
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
await p.goto(pathToFileURL(path.join(here, 'suite-og.html')).href, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: path.join(here, 'suite-og@2x.png'), type: 'png' });
await b.close();
console.log('rendered', path.join(here, 'suite-og@2x.png'), '->', out);
