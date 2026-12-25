/**
 * Takes the pictures in the docs (public/docs/img) from a running dashboard.
 *
 *   node scripts/docs-shots/capture.cjs                 every picture
 *   node scripts/docs-shots/capture.cjs journeys-list   only the ones named (a trailing * matches)
 *
 * Needs a dashboard with the sample store, never a real one: the pictures are
 * public. Set DOCS_BASE (default http://localhost:5175), DOCS_PASSWORD, and
 * DOCS_PICS (a folder with 0.webp to 5.webp for product photos).
 *
 * Each picture is a cut-out: `clip` names the part of the screen to keep and
 * `marks` the controls to point at. Their positions are written to shots.json in
 * percentages; the words for them are in content/docs.json, in the same order.
 */
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const shots = require('./shots.cjs');
const sample = require('./sample.cjs');

const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(ROOT, 'public/docs/img');
const MANIFEST = path.join(OUT, 'shots.json');
const BASE = process.env.DOCS_BASE || 'http://localhost:5175';
const BUDGET = 98 * 1024; // scripts/check-image-weight.mjs refuses 100 KB

const HIDE = `
  .scw-launcher-stack, [data-sonner-toaster], .scw-root { display: none !important }
  *, *::before, *::after { caret-color: transparent !important; scrollbar-width: none !important }
  ::-webkit-scrollbar { display: none !important }`;

const BANNERS = ['Your growth manager', 'Ask happy customers', 'See what your automations', 'A/B test your opt-in', 'Customers aren', 'WhatsApp sends are paused'];

/** Banners that come and go with the store's state are not part of a page. */
const hideBanners = (p) =>
  p.evaluate((words) => {
    for (const t of document.querySelectorAll('.app-dashboard-main :is(h2, h3, strong, p, span)')) {
      if (!words.some((w) => t.textContent.trim().startsWith(w)) || t.children.length > 1) continue;
      // Up to the part that holds the banner's button, then out to its own edge.
      let box = t;
      while (box.parentElement && !box.querySelector('button, a') && box.parentElement.offsetHeight < 200) box = box.parentElement;
      while (box.parentElement && box.parentElement.offsetHeight <= box.offsetHeight + 40) box = box.parentElement;
      box.style.display = 'none';
    }
  }, BANNERS);

const find = (p, s) => (typeof s === 'function' ? s(p) : p.locator(s)).first();

async function boxOf(p, s, id) {
  const box = await find(p, s).boundingBox({ timeout: 6000 }).catch(() => null);
  if (!box) throw new Error(`${id}: not on screen: ${s}`);
  return box;
}

/**
 * How busy the picture is on each side of a mark, 0 to 9, so the words are put
 * over empty space (src/marketing/docs/marks.ts reads them in this order: top,
 * bottom, top-end, bottom-end, right, left). Added to each mark as a fifth value.
 */
async function addBusy(p, png, marks, width) {
  const busy = await p.evaluate(
    async ({ data, marks: list, scale }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${data}`;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = img.width / 2;
      c.height = img.height / 2;
      const x2 = c.getContext('2d', { willReadFrequently: true });
      x2.drawImage(img, 0, 0, c.width, c.height);
      const px = x2.getImageData(0, 0, c.width, c.height).data;
      const lum = (x, y) => {
        const i = (y * c.width + x) * 4;
        return px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11;
      };
      const W = 135 / scale;
      const H = 28 / scale;
      const G = 7 / scale;
      const ink = (x, y) => {
        let n = 0;
        let hit = 0;
        for (let b = Math.max(1, y | 0); b < Math.min(c.height, y + H); b += 2)
          for (let a = Math.max(1, x | 0); a < Math.min(c.width, x + W); a += 2) {
            n += 1;
            if (Math.abs(lum(a, b) - lum(a - 1, b)) > 14 || Math.abs(lum(a, b) - lum(a, b - 1)) > 14) hit += 1;
          }
        return n ? Math.min(9, Math.round((hit / n) * 45)) : 9;
      };
      return list.map(([l, t, w, h]) => {
        const x = (l * c.width) / 100;
        const y = (t * c.height) / 100;
        const r = x + (w * c.width) / 100;
        const b = y + (h * c.height) / 100;
        const mid = (y + b) / 2 - H / 2;
        return [ink(x, y - G - H), ink(x, b + G), ink(r - W, y - G - H), ink(r - W, b + G), ink(r + G, mid), ink(x - G - W, mid)].join('');
      });
    },
    { data: png.toString('base64'), marks, scale: Math.min(1, 640 / width) },
  );
  marks.forEach((m, i) => m.push(busy[i]));
}

async function take(ctx, id, shot) {
  const p = await ctx.newPage();
  try {
    p.setDefaultTimeout(8000);
    const [vw, vh] = shot.view || [1440, 900];
    await p.setViewportSize({ width: vw, height: vh });
    await p.goto(BASE + shot.url);
    await p.waitForTimeout(shot.wait || 3500);
    for (const b of await p.getByRole('button', { name: /^(Not now|Maybe later)$/ }).all()) await b.click().catch(() => {});
    await p.addStyleTag({ content: HIDE + (shot.css || '') });
    await hideBanners(p);
    if (shot.act) await shot.act(p);
    await p.waitForTimeout(shot.after || 900);
    await hideBanners(p);
    await p.mouse.move(2, vh - 2);
    await p.waitForTimeout(250);

    // A pop-up is cut out on white, not with the dimmed page showing at its corners.
    const first = [].concat(shot.clip || [])[0];
    if (first && first !== 'body') {
      await find(p, first).evaluate((el) => {
        // Menus opened from the pop-up are drawn beside it and stay.
        const keep = (s) => s.matches('[role=listbox], [role=menu]') || s.querySelector('[role=listbox], [role=menu]');
        for (let n = el; n.parentElement && n !== document.body; n = n.parentElement) {
          for (const s of n.parentElement.children) if (s !== n && !keep(s)) s.style.visibility = 'hidden';
          n.parentElement.style.setProperty('background', '#fff', 'important');
          n.parentElement.style.setProperty('backdrop-filter', 'none', 'important');
        }
        el.style.setProperty('box-shadow', 'none', 'important');
      });
    }

    const pad = shot.pad ?? 0;
    const boxes = [];
    for (const s of [].concat(shot.clip || '.app-dashboard-main')) boxes.push(await boxOf(p, s, id));
    let x = Math.max(0, Math.min(...boxes.map((b) => b.x)) - pad);
    let y = Math.max(0, Math.min(...boxes.map((b) => b.y)) - pad);
    let r = Math.min(vw, Math.max(...boxes.map((b) => b.x + b.width)) + pad);
    let b = Math.min(vh, Math.max(...boxes.map((q) => q.y + q.height)) + pad);
    if (shot.trim) [x, y, r, b] = [x + (shot.trim.left || 0), y + (shot.trim.top || 0), r - (shot.trim.right || 0), b - (shot.trim.bottom || 0)];
    if (shot.height) b = Math.min(b, y + shot.height);
    if (shot.width) r = Math.min(r, x + shot.width);
    const clip = { x: Math.round(x), y: Math.round(y), width: Math.round(r - x), height: Math.round(b - y) };

    const marks = [];
    for (const s of shot.marks || []) {
      const m = await boxOf(p, s, id);
      const g = 4;
      const L = Math.max(clip.x + 2, m.x - g);
      const T = Math.max(clip.y + 2, m.y - g);
      const R = Math.min(clip.x + clip.width - 2, m.x + m.width + g);
      const B = Math.min(clip.y + clip.height - 2, m.y + m.height + g);
      if (R <= L || B <= T) throw new Error(`${id}: mark outside the picture: ${s}`);
      const pc = (n, of) => Math.round((n / of) * 10000) / 100;
      marks.push([pc(L - clip.x, clip.width), pc(T - clip.y, clip.height), pc(R - L, clip.width), pc(B - T, clip.height)]);
    }

    const png = await p.screenshot({ clip, animations: 'disabled' });
    if (marks.length) await addBusy(p, png, marks, clip.width);
    // WebP through the browser's own encoder, lighter until it fits the budget.
    const webp = await p.evaluate(
      async ({ data, budget }) => {
        const img = new Image();
        img.src = `data:image/png;base64,${data}`;
        await img.decode();
        const c = document.createElement('canvas');
        const x2 = c.getContext('2d');
        for (const [scale, q] of [[1, 0.9], [1, 0.82], [1, 0.74], [1, 0.66], [0.85, 0.72], [0.7, 0.72]]) {
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          x2.imageSmoothingQuality = 'high';
          x2.drawImage(img, 0, 0, c.width, c.height);
          const url = c.toDataURL('image/webp', q).split(',')[1];
          if ((url.length * 3) / 4 < budget) return url;
        }
        return null;
      },
      { data: png.toString('base64'), budget: BUDGET },
    );
    if (!webp) throw new Error(`${id}: over ${BUDGET / 1024} KB at every quality`);
    fs.writeFileSync(path.join(OUT, `${id}.webp`), Buffer.from(webp, 'base64'));
    return { w: clip.width * 2, h: clip.height * 2, ...(marks.length ? { marks } : {}) };
  } catch (err) {
    if (process.env.DOCS_DEBUG) await p.screenshot({ path: path.join(process.env.DOCS_DEBUG, `${id}.png`) }).catch(() => {});
    throw err;
  } finally {
    await p.close();
  }
}

(async () => {
  const want = process.argv.slice(2);
  const ids = Object.keys(shots).filter(
    (id) => !want.length || want.some((w) => (w.endsWith('*') ? id.startsWith(w.slice(0, -1)) : id === w)),
  );
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const done = {};
  let failed = 0;
  const stores = [...new Set(ids.map((id) => shots[id].store || 'live'))];
  await Promise.all(
    stores.map(async (store) => {
      const ctx = await browser.newContext({ baseURL: BASE, deviceScaleFactor: 2, viewport: { width: 1280, height: 860 } });
      await sample.signIn(ctx, store, process.env.DOCS_PASSWORD);
      await sample.shopify(ctx, process.env.DOCS_PICS);
      const queue = ids.filter((id) => (shots[id].store || 'live') === store);
      await Promise.all(
        Array.from({ length: Math.min(4, queue.length) }, async () => {
          while (queue.length) {
            const id = queue.shift();
            for (let go = 0; go < 2 && !done[id]; go += 1) {
              await take(ctx, id, shots[id]).then(
                (size) => (done[id] = size),
                (e) => go && ((failed += 1), console.log(`✖ ${id}: ${e.message.replace(/\s+/g, ' ').slice(0, 200)}`)),
              );
            }
          }
        }),
      );
    }),
  );
  await browser.close();
  const all = { ...JSON.parse(fs.readFileSync(MANIFEST, 'utf8')), ...done };
  const keep = Object.fromEntries(Object.keys(all).sort().filter((id) => fs.existsSync(path.join(OUT, `${id}.webp`))).map((id) => [id, all[id]]));
  fs.writeFileSync(MANIFEST, `{\n${Object.entries(keep).map(([id, v]) => `  ${JSON.stringify(id)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
  console.log(`${Object.keys(done).length} of ${ids.length} pictures taken`);
  process.exit(failed ? 1 : 0);
})();
