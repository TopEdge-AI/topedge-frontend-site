// M11 checks, 29 Nov 2026. Run against the built site on the preview server.
//   node seo-audit/2026-11-29/m11/m11-check.mjs visual http://localhost:4190
//   node seo-audit/2026-11-29/m11/m11-check.mjs perf   http://localhost:4190
// visual: screenshot each page with only the inlined critical CSS (the /assets
//   stylesheets are blocked) and with everything loaded, at 375, 768 and 1440,
//   and report the share of viewport pixels that differ.
// perf: throttled mobile lab run (150 ms RTT, 1.6 Mbps down, 4x CPU), new HTML
//   against the same HTML with the critical CSS removed and the sheets blocking
//   again. Not Lighthouse: FCP, LCP and CLS from PerformanceObserver.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const [mode, base] = process.argv.slice(2);
const OUT = path.dirname(fileURLToPath(import.meta.url));
const ROUTES = [
  '/',
  '/pricing',
  '/features',
  '/features/journeys',
  '/features/cod-confirmation',
  '/customers',
  '/compare/interakt',
  '/compare/getgabs',
  '/blog/cod-rto-benchmark-india-2026',
  '/blog/best-whatsapp-apps-for-shopify',
  '/partners',
  '/docs',
  '/tools',
  '/about',
];
const launch = () =>
  chromium.launch({
    headless: true,
    executablePath: process.env.PRERENDER_CHROMIUM_PATH,
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  });

function oldHtml(html) {
  return html
    .replace(/<style data-critical-css>[\s\S]*?<\/style>\n?/, '')
    .replace(/<noscript>(?:<link rel="stylesheet" href="[^"]+">)+<\/noscript>\n?/, '')
    .replace(/<link media="print" onload="this\.media='all'"([^>]*href="\/assets\/[^"]+\.css"[^>]*)>/g, '<link$1>');
}

async function diffShare(page, a, b) {
  return page.evaluate(
    async ([a64, b64]) => {
      const load = (src) =>
        new Promise((res) => {
          const i = new Image();
          i.onload = () => res(i);
          i.src = src;
        });
      const [ia, ib] = await Promise.all([load(`data:image/png;base64,${a64}`), load(`data:image/png;base64,${b64}`)]);
      const w = Math.min(ia.width, ib.width);
      const h = Math.min(ia.height, ib.height);
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const x = c.getContext('2d');
      x.drawImage(ia, 0, 0);
      const da = x.getImageData(0, 0, w, h).data;
      x.clearRect(0, 0, w, h);
      x.drawImage(ib, 0, 0);
      const db = x.getImageData(0, 0, w, h).data;
      let diff = 0;
      for (let k = 0; k < da.length; k += 4) {
        if (Math.abs(da[k] - db[k]) + Math.abs(da[k + 1] - db[k + 1]) + Math.abs(da[k + 2] - db[k + 2]) > 30) diff += 1;
      }
      return diff / (w * h);
    },
    [a.toString('base64'), b.toString('base64')],
  );
}

async function visual() {
  const browser = await launch();
  const scratch = await (await browser.newContext()).newPage();
  await scratch.goto('about:blank');
  const rows = [];
  for (const width of [375, 768, 1440]) {
    for (const route of ROUTES) {
      const shots = {};
      for (const variant of ['critical-only', 'full']) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        if (variant === 'critical-only') {
          await page.route(/\/assets\/[^/]+\.css$/, (r) => r.abort());
        }
        await page.addInitScript(() => {
          // Freeze motion and media so both shots compare layout, not frames.
          const s = document.createElement('style');
          s.textContent = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important} video{visibility:hidden!important}';
          document.addEventListener('DOMContentLoaded', () => document.head.appendChild(s));
        });
        // Read the HTML as served, before React replaces it: that is what paints first.
        await page.route(`${base}${route}`, async (r) => {
          const res = await r.fetch();
          const body = (await res.text()).replace(/<script\b[^>]*type="module"[^>]*><\/script>/g, '');
          await r.fulfill({ response: res, body });
        });
        await page.goto(`${base}${route}`, { waitUntil: 'load', timeout: 60000 });
        await page.waitForTimeout(600);
        shots[variant] = await page.screenshot();
        await ctx.close();
      }
      const share = await diffShare(scratch, shots['critical-only'], shots.full);
      const name = `${width}${route.replace(/\//g, '_') || '_home'}`;
      if (share > 0.005) {
        fs.writeFileSync(path.join(OUT, `${name}-critical.png`), shots['critical-only']);
        fs.writeFileSync(path.join(OUT, `${name}-full.png`), shots.full);
      }
      rows.push({ width, route, diffPct: +(share * 100).toFixed(2) });
      console.log(`${width}\t${route}\t${(share * 100).toFixed(2)}% of viewport pixels differ`);
    }
  }
  fs.writeFileSync(path.join(OUT, 'visual.json'), JSON.stringify(rows, null, 1));
  await browser.close();
}

async function perfRun(browser, route, variant) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => {
    window.__m = { fcp: 0, lcp: 0, cls: 0 };
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (e.name === 'first-contentful-paint') window.__m.fcp = e.startTime; })).observe({ type: 'paint', buffered: true });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.__m.lcp = e.startTime; })).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__m.cls += e.value; })).observe({ type: 'layout-shift', buffered: true });
  });
  if (variant === 'old') {
    await page.route(`${base}${route}`, async (r) => {
      const res = await r.fetch();
      await r.fulfill({ response: res, body: oldHtml(await res.text()) });
    });
  }
  await page.goto(`${base}${route}`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForTimeout(5000);
  const m = await page.evaluate(() => window.__m);
  await ctx.close();
  return m;
}

async function perf() {
  const browser = await launch();
  const median = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
  const rows = [];
  const perfRoutes = process.env.PERF_ROUTES ? process.env.PERF_ROUTES.split(',') : ['/blog/cod-rto-benchmark-india-2026', '/pricing', '/features/cod-confirmation', '/compare/interakt', '/'];
  for (const route of perfRoutes) {
    const runs = { old: [], new: [] };
    for (let i = 0; i < 3; i += 1) {
      for (const v of i % 2 ? ['new', 'old'] : ['old', 'new']) runs[v].push(await perfRun(browser, route, v));
    }
    const row = { route };
    for (const v of ['old', 'new']) {
      row[`${v}_fcp`] = Math.round(median(runs[v].map((r) => r.fcp)));
      row[`${v}_lcp`] = Math.round(median(runs[v].map((r) => r.lcp)));
      row[`${v}_cls`] = +median(runs[v].map((r) => r.cls)).toFixed(3);
    }
    rows.push(row);
    console.log(JSON.stringify(row));
  }
  fs.writeFileSync(path.join(OUT, process.env.PERF_OUT || 'perf.json'), JSON.stringify(rows, null, 1));
  await browser.close();
}

if (mode === 'visual') await visual();
else if (mode === 'perf') await perf();
else console.error('mode must be visual or perf');
