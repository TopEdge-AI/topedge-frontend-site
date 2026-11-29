import { chromium } from 'playwright';
import { chromeLaunchOptions } from '../../../scripts/lib/local-chrome.mjs';
const base = process.argv[2];
const b = await chromium.launch(chromeLaunchOptions());
const shots = [
  ['01-home-hero', '/', 0, 1440],
  ['02-home-film-band', '/', 1500, 1440],
  ['03-home-section-title', '/', 2350, 1440],
  ['04-feature-cod', '/features/cod-confirmation', 0, 1440],
  ['05-pricing', '/pricing', 0, 1440],
  ['06-compare-getgabs', '/compare/getgabs', 0, 1440],
  ['07-features-hub', '/features', 0, 1440],
  ['08-landing-page', '/whatsapp-app-for-shopify', 0, 1440],
  ['09-home-phone', '/', 0, 390],
];
for (const [name, route, y, w] of shots) {
  const ctx = await b.newContext({ viewport: { width: w, height: w > 500 ? 860 : 844 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('topedge-exit-shown', '1'); } catch {} });
  const p = await ctx.newPage();
  await p.goto(base + route, { waitUntil: 'load' });
  await p.waitForTimeout(2500);
  await p.evaluate(() => document.querySelectorAll('[role=dialog]').forEach((d) => d.remove()));
  if (y) { await p.evaluate((yy) => window.scrollTo(0, yy), y); await p.waitForTimeout(1500); }
  await p.evaluate(() => document.querySelectorAll('[role=dialog]').forEach((d) => d.remove()));
  await p.screenshot({ path: `seo-audit/2026-11-29/design/${name}.png` });
  await ctx.close();
}
await b.close();
