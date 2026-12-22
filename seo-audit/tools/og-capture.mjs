// Capture a 1200x630 Open Graph image from a real section of a live TopEdge AI page.
// Usage: PW_CHROMIUM=<chrome> node seo-audit/tools/og-capture.mjs <url> <cssSelector|y=<px>> <out.jpg> [offsetY] [quality]
// Hides fixed/sticky chrome (navbar, banners, consent) so the crop shows page content only.
import { chromium } from 'playwright';
const [url, target, out, offArg = '0', qArg = '82'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}' });
await p.evaluate(() => { for (const el of document.querySelectorAll('body *')) { const s = getComputedStyle(el); if (s.position === 'fixed' || s.position === 'sticky') el.style.setProperty('display', 'none', 'important'); } });
let y;
if (target.startsWith('y=')) y = Number(target.slice(2));
else y = await p.evaluate((sel) => { const el = document.querySelector(sel); return el ? Math.round(el.getBoundingClientRect().top + scrollY) : null; }, target);
if (y == null) { console.error('selector not found', target); process.exit(1); }
y += Number(offArg);
// scroll through so lazy images load, then settle
await p.evaluate(async (yy) => { window.scrollTo(0, yy); await new Promise((r) => setTimeout(r, 1500)); }, y);
await p.waitForTimeout(1200);
await p.screenshot({ path: out, type: 'jpeg', quality: Number(qArg), clip: { x: 0, y, width: 1200, height: 630 }, fullPage: true });
await b.close();
console.log('saved', out, 'from', url, 'y', y);
