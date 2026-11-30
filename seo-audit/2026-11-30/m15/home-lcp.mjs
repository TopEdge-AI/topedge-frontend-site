// M15 lab check, 30 Nov 2026: home page LCP element, its fetch priority and LCP time.
// node seo-audit/2026-11-30/m15/home-lcp.mjs http://localhost:4190 [runs]
// Throttled mobile lab (150 ms RTT, 1.6 Mbps, 4x CPU, 375x812), same as the Day 12 M11 lab. Not Lighthouse.
import { chromium } from 'playwright';
const [base = 'http://localhost:4190', runsArg = '3'] = process.argv.slice(2);
const runs = Number(runsArg);
const browser = await chromium.launch({
  executablePath: process.env.PW_CHROMIUM || undefined,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
const out = [];
for (let i = 0; i < runs; i++) {
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const prio = {};
  cdp.on('Network.requestWillBeSent', (e) => { if (/hero-aurora|launch-poster/.test(e.request.url)) prio[e.request.url.split('/').pop()] = e.request.initialPriority; });
  await page.addInitScript(() => {
    window.__m = { lcp: 0, el: '' };
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.__m.lcp = e.startTime; window.__m.el = e.element ? (e.element.tagName + '.' + (e.element.className || '')).slice(0, 80) : e.url; })).observe({ type: 'largest-contentful-paint', buffered: true });
  });
  await page.goto(base + '/', { waitUntil: 'load', timeout: 120000 });
  await page.waitForTimeout(4000);
  const m = await page.evaluate(() => window.__m);
  out.push({ run: i + 1, lcpMs: Math.round(m.lcp), lcpElement: m.el, priority: prio });
  await ctx.close();
}
await browser.close();
const sorted = out.map((r) => r.lcpMs).sort((a, b) => a - b);
console.log(JSON.stringify({ runs: out, medianLcpMs: sorted[Math.floor(sorted.length / 2)] }, null, 1));
