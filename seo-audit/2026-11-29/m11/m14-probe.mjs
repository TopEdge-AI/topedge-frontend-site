// Positions of banner, nav and page wrapper at 412px, HTML only vs after the app runs.
import { chromium } from 'playwright';
import { chromeLaunchOptions } from '../../../scripts/lib/local-chrome.mjs';
const [base, route] = process.argv.slice(2);
const b = await chromium.launch(chromeLaunchOptions());
const probe = () => {
  const q = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { top: Math.round(r.top), h: Math.round(r.height), pos: cs.position, pt: cs.paddingTop, mt: cs.marginTop }; };
  return { ann: q('.mkt-ann'), header: q('header, .mkt-nav'), outer: q('div.min-h-screen.transition-colors'), inner: q('div.min-h-screen.antialiased'), main: q('main'), h1: q('h1'), annVar: getComputedStyle(document.documentElement).getPropertyValue('--mkt-ann-h'), navVar: getComputedStyle(document.documentElement).getPropertyValue('--marketing-nav-h') };
};
for (const js of [false, true]) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 823 }, javaScriptEnabled: js });
  const p = await ctx.newPage();
  await p.goto(base + route, { waitUntil: 'load' });
  await p.waitForTimeout(js ? 4000 : 300);
  console.log(js ? 'AFTER APP' : 'HTML ONLY', JSON.stringify(await p.evaluate(probe)));
  await ctx.close();
}
await b.close();
