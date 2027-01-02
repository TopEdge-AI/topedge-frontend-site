// Redraws scripts/og/visuals/quotes.webp from socialProof.json, same layout as before. Run from the repo root.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire(path.resolve('package.json'))('playwright');
const q = JSON.parse(fs.readFileSync('src/marketing/data/socialProof.json', 'utf8')).trustpilot.quotes;
const font = pathToFileURL(path.resolve('scripts/og/fonts/figtree-latin.woff2')).href;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/'/g, '’');
const html = `<meta charset="utf-8"><style>html{zoom:2}@font-face{font-family:Fig;font-weight:300 900;src:url(${font}) format('woff2')}
*{box-sizing:border-box;margin:0}body{width:1350px;height:420px;overflow:hidden;background:rgb(235,248,241);font-family:Fig;color:#17131f;-webkit-font-smoothing:antialiased}
.r{display:grid;grid-template-columns:repeat(3,396px);column-gap:54px;padding:69px 27px 0}
.c{border-top:1px solid #c5e6d6;padding-top:31px}p{font-size:29.5px;line-height:39px;letter-spacing:-.02em}b{display:block;margin-top:19px;font-size:21px;font-weight:400;color:#5d6f66}</style>
<div class="r">${q.map((x) => `<div class="c"><p>“${esc(x.text)}”</p><b>${esc(x.author)}</b></div>`).join('')}</div>`;
const dir = process.argv[2];
fs.writeFileSync(path.join(dir, 'quotes.html'), html);
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM, args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 2700, height: 840 } });
await p.goto(pathToFileURL(path.join(dir, 'quotes.html')).href); await p.evaluate(() => document.fonts.ready);
console.log('content heights', await p.$$eval('.c', (e) => e.map((x) => Math.round(x.getBoundingClientRect().bottom))), 'of 840');
await p.screenshot({ path: path.join(dir, 'quotes.png') }); await b.close();
if (process.argv[3] === '--write') execFileSync('magick', [path.join(dir, 'quotes.png'), '-quality', '86', 'scripts/og/visuals/quotes.webp']);
console.log('drawn', q.length, 'quotes');
