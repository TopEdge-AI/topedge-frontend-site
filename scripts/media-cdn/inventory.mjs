/**
 * Lists the video files (and their posters) the live site actually references,
 * so only those go to the media CDN. Old screen recordings and unused encodes
 * stay out. Rules mirror how the code builds film URLs:
 *   - every literal /…(.mp4|.webm) and its poster in src/, scripts/ and static HTML
 *   - HOME_FILMS (homeFeatureMedia.ts): <name>.mp4, -mobile.mp4, -poster.jpg, -mobile-poster.jpg
 *   - feature clips (clips.tsx PAGES): h, t1..tN, s1..sN slots with every suffix variant on disk
 * Output: scripts/media-cdn/used-media.json (paths relative to public/, with sizes).
 */
import fs from 'node:fs';
import path from 'node:path';

import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const pub = path.join(root, 'public');
const used = new Set();
const add = (p) => { const clean = p.split('?')[0]; if (fs.existsSync(path.join(pub, clean))) used.add(clean); };

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

// 1. Literal paths in code and static HTML (videos, and posters next to them).
const textFiles = [...walk(path.join(root, 'src')), ...walk(path.join(root, 'scripts'))]
  .filter((f) => /\.(ts|tsx|mjs|js|css)$/.test(f) && !f.includes('media-cdn'));
for (const f of fs.readdirSync(pub)) if (f.endsWith('.html')) textFiles.push(path.join(pub, f));
for (const d of fs.readdirSync(pub, { withFileTypes: true })) {
  const idx = path.join(pub, d.name, 'index.html');
  if (d.isDirectory() && fs.existsSync(idx)) textFiles.push(idx);
}
const lit = /\/marketing\/[A-Za-z0-9_./-]+\.(?:mp4|webm|jpg|jpeg|png|webp)/g;
for (const f of textFiles) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(lit)) {
    const p = m[0];
    // Images only when they are film posters (live next to films).
    if (/\.(mp4|webm)$/.test(p) || /poster/.test(p)) add(p);
  }
}

// 2. Home films.
const hf = fs.readFileSync(path.join(root, 'src/marketing/data/homeFeatureMedia.ts'), 'utf8');
const homeNames = [...hf.matchAll(/film\('([a-z-]+)'(?:, (\d+))?\)/g)];
for (const [, n, ed = '4'] of homeNames) for (const suf of ['.mp4', '-mobile.mp4', '-poster.jpg', '-mobile-poster.jpg']) add(`/marketing/feature-clips/home/${n}${ed}${suf}`);

// 3. Feature clips.
const clips = fs.readFileSync(path.join(root, 'src/marketing/components/visuals/clips.tsx'), 'utf8');
for (const m of clips.matchAll(/'?([a-z-]+)'?: \{ dir: '([a-z]+)'(?:, film: '([a-z]+)')?(?:, ed: (\d+))?, tiles: (\d+), shows: (\d+) \}/g)) {
  const [, , dir, film, ed = '4', tiles, shows] = m;
  const slots = [`h${ed}`, ...Array.from({ length: +tiles }, (_, i) => `t${i + 1}`), ...Array.from({ length: +shows }, (_, i) => `s${i + 1}`)];
  const files = fs.existsSync(path.join(pub, 'marketing/feature-clips', dir)) ? fs.readdirSync(path.join(pub, 'marketing/feature-clips', dir)) : [];
  for (const slot of slots) for (const f of files) if (f.startsWith(`${slot}.`) || f.startsWith(`${slot}-`)) add(`/marketing/feature-clips/${dir}/${f}`);
  if (film) for (const suf of ['.mp4', '-poster.jpg']) add(`/marketing/feature-clips/home/${film}${ed}${suf}`);
}

const list = [...used].sort().map((p) => ({ path: p, bytes: fs.statSync(path.join(pub, p)).size }));
const total = list.reduce((a, b) => a + b.bytes, 0);
const allVideos = walk(pub).filter((f) => /\.(mp4|webm)$/.test(f));
fs.writeFileSync(path.join(root, 'scripts/media-cdn/used-media.json'), JSON.stringify({ generated: new Date().toISOString(), files: list }, null, 2) + '\n');
console.log(`used files: ${list.length} (${(total / 1048576).toFixed(1)} MB); videos used: ${list.filter((f) => /\.(mp4|webm)$/.test(f.path)).length} of ${allVideos.length} on disk`);
