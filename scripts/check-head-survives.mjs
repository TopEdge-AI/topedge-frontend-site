/**
 * Fail the build if our own JavaScript can strip a page's SEO tags.
 *
 * Why this exists. On 15 Dec 2026 Search Console showed no user-declared canonical
 * and no breadcrumbs for the homepage, AiSensy pricing, the WATI, Zoko and other
 * buyer pages, although the prerendered HTML carries all of them. Cause: a small
 * site-wide <Helmet> (theme-color) in App.tsx mounted before the lazy page chunk.
 * react-helmet-async then deletes every data-rh tag that Helmet does not list, so
 * canonical, robots, hreflang, Open Graph and JSON-LD were gone until the page
 * chunk arrived. A renderer that takes its picture in that gap sees a bare page.
 *
 * For each route this loads the built page with every lazy chunk (1) delayed and
 * (2) blocked, and samples the head throughout. Canonical, robots and JSON-LD must
 * be present at every sample and the canonical must never change.
 *
 * The rule: no <Helmet> may render outside the lazy page component. Site-wide
 * constant tags belong in index.html.
 *
 * Runs in build:netlify after the prerender. Usage: node scripts/check-head-survives.mjs
 * Live: BASE_URL=https://topedgeai.com node scripts/check-head-survives.mjs
 */
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { chromeLaunchOptions } from './lib/local-chrome.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.HEAD_CHECK_PORT || 4183);
// Set BASE_URL to run the same check against the live site after a deploy.
const LIVE = (process.env.BASE_URL || '').replace(/\/$/, '');
const BASE = LIVE || `http://127.0.0.1:${PORT}`;
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const DELAY_MS = 1500;
const ROUTES = [
  '/',
  '/pricing',
  '/blog',
  '/blog/best-whatsapp-apps-for-shopify',
  '/blog/aisensy-pricing-india',
  '/compare/wati',
  '/compare/alternatives',
  '/features/cod-confirmation',
  '/whatsapp-festival-templates',
  '/whatsapp-festival-templates/diwali',
  '/docs/quickstart',
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * The entry script and everything it imports statically. All other chunks are lazy,
 * including route chunks the HTML preloads: a preload can still arrive late.
 */
async function staticGraph(html) {
  const seen = new Set();
  const queue = [...html.matchAll(/<script[^>]+src="\/assets\/([\w.-]+\.js)"/g)].map((m) => m[1]);
  while (queue.length) {
    const file = queue.pop();
    if (seen.has(file)) continue;
    seen.add(file);
    const code = await (await fetch(`${BASE}/assets/${file}`)).text();
    for (const m of code.matchAll(/(?:from|import)\s*"\.\/([\w.-]+\.js)"/g)) queue.push(m[1]);
  }
  return seen;
}

async function main() {
  const preview = LIVE
    ? null
    : spawn(
        process.execPath,
        [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
        { cwd: root, stdio: 'ignore', env: { ...process.env, BROWSER: 'none' }, detached: process.platform !== 'win32' },
      );
  const failures = [];
  let browser;
  try {
    for (let i = 0; ; i++) {
      if (await fetch(BASE).then((r) => r.ok, () => false)) break;
      if (i > 60) throw new Error('Preview server did not start');
      await sleep(250);
    }
    browser = await chromium.launch(chromeLaunchOptions());
    for (const route of ROUTES) {
      const html = await (await fetch(BASE + route)).text();
      const eager = await staticGraph(html);
      for (const mode of ['delayed', 'blocked']) {
        const ctx = await browser.newContext({ viewport: { width: 412, height: 900 } });
        await ctx.route((url) => !url.href.startsWith(BASE), (r) => r.abort());
        let held = 0;
        await ctx.route(
          (url) => /^\/assets\/.*\.js$/.test(url.pathname) && !eager.has(url.pathname.split('/').pop()),
          async (r) => {
            held += 1;
            if (mode === 'blocked') return r.fulfill({ status: 404, body: 'gone' });
            await sleep(DELAY_MS);
            return r.continue().catch(() => {});
          },
        );
        await ctx.addInitScript(() => {
          window.__head = [];
          const sample = () => {
            if (document.readyState === 'loading') return;
            const c = document.querySelectorAll('link[rel="canonical"]');
            const s = [
              c.length,
              c[0]?.href || '',
              document.querySelectorAll('meta[name="robots"]').length,
              document.querySelectorAll('script[type="application/ld+json"]').length > 0,
            ].join('|');
            if (window.__head.at(-1) !== s) window.__head.push(s);
          };
          setInterval(sample, 25);
        });
        const page = await ctx.newPage();
        await page.goto(BASE + route, { waitUntil: 'load' });
        await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
        await sleep(DELAY_MS + 500);
        const states = await page.evaluate(() => window.__head);
        await ctx.close();
        if (!held) failures.push(`${route} (${mode}): no lazy chunk was requested, so nothing was tested`);
        else if (states.length !== 1 || !/^1\|https:\/\/topedgeai\.com[^|]*\|1\|true$/.test(states[0])) {
          failures.push(`${route} (${mode}): head changed while loading: ${states.join('  ->  ')}`);
        } else console.log(`  ✓ ${route} (${mode}, ${held} chunks)`);
      }
    }
  } finally {
    await browser?.close().catch(() => {});
    try {
      if (!preview) {
        /* live run, nothing to stop */
      } else if (process.platform === 'win32') preview.kill('SIGKILL');
      else process.kill(-preview.pid, 'SIGKILL');
    } catch {
      /* already gone */
    }
  }
  if (failures.length) {
    console.error('\n✖ check-head-survives: JavaScript can strip canonical, robots or schema');
    for (const f of failures) console.error(`  ✗ ${f}`);
    process.exit(1);
  }
  console.log('✅ check-head-survives: canonical, robots and schema stay put while pages load');
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
