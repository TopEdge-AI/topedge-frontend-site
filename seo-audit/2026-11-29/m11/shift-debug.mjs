// Lists each layout shift with its time and the elements that moved (new HTML, throttled).
import { chromium } from 'playwright';
const [base, route, variant] = process.argv.slice(2);
const oldHtml = (html) => html.replace(/<style data-critical-css>[\s\S]*?<\/style>\n?/, '').replace(/<noscript>(?:<link rel="stylesheet" href="[^"]+">)+<\/noscript>\n?/, '').replace(/<link media="print" onload="this\.media='all'"([^>]*href="\/assets\/[^"]+\.css"[^>]*)>/g, '<link$1>');
const b = await chromium.launch({ headless: true, executablePath: process.env.PRERENDER_CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
const ctx = await b.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const cdp = await ctx.newCDPSession(page);
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 });
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await page.addInitScript(() => {
  window.__s = [];
  const desc = (n) => { if (!n || !n.tagName) return String(n && n.nodeName); return n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + (n.className && typeof n.className === 'string' ? '.' + n.className.trim().split(/\s+/).slice(0, 3).join('.') : ''); };
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__s.push({ t: Math.round(e.startTime), v: +e.value.toFixed(4), src: (e.sources || []).map((s) => desc(s.node) + ` ${Math.round(s.previousRect.y)}->${Math.round(s.currentRect.y)} h${Math.round(s.previousRect.height)}->${Math.round(s.currentRect.height)}`) }); })).observe({ type: 'layout-shift', buffered: true });
  window.__css = [];
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (/\.css/.test(e.name)) window.__css.push([e.name.split('/').pop(), Math.round(e.responseEnd)]); })).observe({ type: 'resource', buffered: true });
});
if (variant === 'old') await page.route(`${base}${route}`, async (r) => { const res = await r.fetch(); await r.fulfill({ response: res, body: oldHtml(await res.text()) }); });
await page.addInitScript(() => { window.__fcp = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (e.name === 'first-contentful-paint') window.__fcp = e.startTime; })).observe({ type: 'paint', buffered: true }); });
await page.goto(`${base}${route}`, { waitUntil: 'load', timeout: 120000 });
await page.waitForTimeout(6000);
console.log(JSON.stringify(await page.evaluate(() => ({ shifts: window.__s, css: window.__css, fcp: Math.round(window.__fcp) })), null, 1));
await b.close();
