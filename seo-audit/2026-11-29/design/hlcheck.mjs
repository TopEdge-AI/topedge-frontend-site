// Every highlight on key pages: text colour vs background must differ (no invisible text).
import { chromium } from 'playwright';
import { chromeLaunchOptions } from '../../../scripts/lib/local-chrome.mjs';
const b = await chromium.launch(chromeLaunchOptions());
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const routes = ['/', '/pricing', '/features', '/features/cod-confirmation', '/customers', '/about', '/contact', '/services', '/tools', '/compare/getgabs', '/blog', '/partners', '/integrations', '/whatsapp-journey-examples', '/tools/whatsapp-link-generator'];
for (const r of routes) {
  const res = await p.goto(process.argv[2] + r, { waitUntil: 'load' }).catch(() => null);
  if (!res || res.status() >= 400) { console.log('skip', r); continue; }
  await p.waitForTimeout(1500);
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((x) => setTimeout(x, 60)); } });
  const bad = await p.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => { const cs = getComputedStyle(e); return (cs.backgroundColor === 'rgb(12, 18, 34)' || cs.backgroundColor === 'rgb(242, 232, 213)') && e.textContent.trim() && e.children.length < 4 && cs.color === cs.backgroundColor; }).map((e) => e.textContent.trim().slice(0, 40)));
  console.log(r, bad.length ? 'INVISIBLE: ' + bad.join(' | ') : 'ok');
}
await b.close();
