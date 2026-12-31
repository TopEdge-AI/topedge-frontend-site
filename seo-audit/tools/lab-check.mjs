// Lab check of live pages in local Chrome: LCP, CLS, lazy images in the first screen, hidden text.
// Lab data from one machine, never field data. Usage: node seo-audit/tools/lab-check.mjs <out.json> <path> ...
import { writeFileSync } from 'node:fs';
const lib = await import('playwright-core').catch(() => import('playwright')).catch(() => import('puppeteer-core')).catch(() => import('puppeteer'));
const api = lib.chromium || lib.default?.chromium || lib.default || lib;
const exe = process.env.PW_CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [out, ...paths] = process.argv.slice(2);
const base = process.env.BASE_URL || 'https://topedgeai.com';
const browser = await api.launch({ executablePath: exe, headless: true });
const rows = [];
for (const p of paths) {
  const page = await browser.newPage();
  if (page.setViewportSize) await page.setViewportSize({ width: 390, height: 844 }); else await page.setViewport({ width: 390, height: 844 });
  const cdp = page.context().newCDPSession ? await page.context().newCDPSession(page) : await page.createCDPSession();
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const init = () => { window.__l = 0; window.__c = 0; window.__el = '';
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__l = e.startTime; window.__el = (e.element?.tagName || '') + ' ' + (e.url || e.element?.textContent || '').trim().slice(0, 70); } }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__c += e.value; }).observe({ type: 'layout-shift', buffered: true }); };
  await (page.addInitScript ? page.addInitScript(init) : page.evaluateOnNewDocument(init));
  let error;
  try { await page.goto(base + p, { waitUntil: 'load', timeout: 45000 }); } catch (e) { error = String(e).slice(0, 120); }
  await new Promise((r) => setTimeout(r, 2500));
  const r = await page.evaluate(() => {
    const first = [...document.querySelectorAll('main img')][0];
    const lazyTop = [...document.images].filter((i) => { const b = i.getBoundingClientRect(); return i.loading === 'lazy' && b.width > 0 && b.top < innerHeight && b.bottom > 0 && b.left < innerWidth && b.right > 0; }).map((i) => i.currentSrc.split('/').pop());
    const hidden = [];
    for (const el of document.querySelectorAll('main *')) {
      const t = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').trim();
      if (t.length < 25) continue;
      const s = getComputedStyle(el), b = el.getBoundingClientRect();
      const why = !el.checkVisibility() ? 'not displayed' : s.visibility === 'hidden' ? 'visibility' : parseFloat(s.fontSize) < 6 ? 'tiny font' : b.width <= 1 || b.height <= 1 ? 'clipped to 1px' : Math.abs(parseInt(s.textIndent)) > 900 ? 'indent' : b.right < -500 ? 'off screen' : '';
      if (why) hidden.push(why + ': ' + t.slice(0, 90));
    }
    return { lcpMs: Math.round(window.__l), lcpElement: window.__el, cls: +window.__c.toFixed(4), firstMainImgLazy: first?.loading === 'lazy', firstMainImgTop: first ? Math.round(first.getBoundingClientRect().top) : null, lazyInFirstScreen: lazyTop, hidden };
  }).catch((e) => ({ error: String(e).slice(0, 120) }));
  rows.push({ page: p, error, ...r });
  console.log(p, error || '', 'LCP', r.lcpMs, 'CLS', r.cls, '| first main img lazy', r.firstMainImgLazy, 'at', r.firstMainImgTop, 'px | lazy in first screen', JSON.stringify(r.lazyInFirstScreen), '| hidden', r.hidden?.length, '|', r.lcpElement);
  await page.close();
}
await browser.close();
writeFileSync(out, JSON.stringify(rows, null, 1));
console.log(`${rows.length} pages read, ${rows.filter((r) => r.error).length} failed`);
