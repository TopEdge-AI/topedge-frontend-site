// Renders films and writes every encode the site uses.
// node scripts/queue.cjs <workDir> [film ...]      e.g. cart journeys/t3   (no names: every film)
// Resumes: frames that exist are kept. Delete <workDir>/<film> to render a film again.
const { chromium } = require('playwright');
const { execFile, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const FPS = Number(process.env.FPS || 24), SAMPLES = Number(process.env.SAMPLES || 10), WORKERS = Number(process.env.WORKERS || 4);
// A frozen build, so editing films while the queue runs cannot reload a page mid-render.
const PORT = Number(process.env.PORT || 5196);
const dist = path.join(process.argv[2], 'build'), http = require('http');
execFileSync('npx', ['vite', 'build', '--outDir', dist, '--emptyOutDir', '--logLevel', 'error'], { cwd: path.resolve(__dirname, '..'), stdio: 'inherit' });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  const f = path.join(dist, new URL(q.url, 'http://x').pathname.replace(/\/$/, '/index.html'));
  fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(f)] ?? 'application/octet-stream' }); r.end(b); });
}).listen(PORT, '127.0.0.1');
const BASE = `http://127.0.0.1:${PORT}`;
const root = path.resolve(__dirname, '..'), out = path.resolve(process.env.OUT || path.join(root, '../../public/marketing/feature-clips'));
const [work, ...names] = process.argv.slice(2);
const films = names.length ? names : execFileSync('find', ['src/films', '-name', '*.js'], { cwd: root }).toString().trim().split('\n').map((f) => f.slice(10, -3)).sort();
const kind = (n) => (/\/t\d$/.test(n) ? [800, 800] : /\/s\d$/.test(n) ? [1280, 800] : [1600, 900]);
/** [file, filter, crf]: heroes also ship the phone cuts, showcases a square one. */
const cuts = (n) => {
  if (/\/t\d$/.test(n)) return [[`${n}-3d`, 'null', 26]];
  if (/\/s\d$/.test(n)) return [[`${n}-3d`, 'null', 26], [`${n}-3d-sq`, 'crop=800:800,scale=720:720:flags=lanczos', 27]];
  if (/\/h$/.test(n)) return [[`${n}6`, 'null', 25], [`${n}6-m`, 'crop=720:900', 27]];
  return [[`home/${n}6`, 'null', 25], [`home/${n}6-mobile`, 'crop=720:900', 27]];
};
const run = (args) => new Promise((ok, no) => execFile('ffmpeg', ['-v', 'error', '-y', ...args], (e, _o, err) => (e ? no(new Error(err)) : ok())));
const bt = 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p';
async function encode(n, dir, still) {
  const s = String(Math.round(still * FPS)).padStart(4, '0');
  for (const [file, vf, crf] of cuts(n)) {
    const f = `${out}/${file}`;
    fs.mkdirSync(path.dirname(f), { recursive: true });
    await run(['-framerate', FPS, '-i', `${dir}/%04d.jpg`, '-vf', `${vf},hqdn3d=1.2:1.2:3:3,${bt}`, '-c:v', 'libx264', '-preset', 'slow', '-crf', crf, '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', '-an', `${f}.mp4`]);
    await run(['-i', `${dir}/0000.jpg`, '-vf', vf, '-q:v', '4', `${f}-poster.jpg`]);
    await run(['-i', `${dir}/${s}.jpg`, '-vf', vf, '-q:v', '4', `${f}-result.jpg`]);
  }
  console.log(new Date().toISOString().slice(11, 19), 'done', n);
}
(async () => {
  const jobs = [...films], open = {};
  let cur = null;
  const worker = async () => {
    const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    for (;;) {
      if (!cur || !cur.todo.length) {
        const n = jobs.shift();
        if (!n) break;
        cur = { n, dir: `${work}/${n.replace('/', '-')}`, todo: null };
        const me = cur;
        me.ready = (async () => {
          const [w, h] = kind(n), p = await b.newPage({ viewport: { width: w, height: h } });
          await p.goto(`${BASE}/?film=${n}&w=${w}&h=${h}&fps=${FPS}`); await p.waitForFunction('window.ready', null, { timeout: 120000 });
          [me.dur, me.still] = await p.evaluate(() => [window.duration, window.still]);
          fs.mkdirSync(me.dir, { recursive: true });
          me.total = Math.round(me.dur * FPS); me.left = me.total;
          me.todo = [...Array(me.total).keys()].filter((i) => !fs.existsSync(`${me.dir}/${String(i).padStart(4, '0')}.jpg`));
          me.left = me.todo.length;
          await p.close();
        })();
        me.todo = [-1];
      }
      const me = cur;
      await me.ready;
      if (!me.left) { if (!open[me.n]) { open[me.n] = 1; await encode(me.n, me.dir, me.still); } continue; }
      const [w, h] = kind(me.n), p = await b.newPage({ viewport: { width: w, height: h } });
      p.on('pageerror', (e) => { console.error(me.n, e.stack); });
      await p.goto(`${BASE}/?film=${me.n}&w=${w}&h=${h}&fps=${FPS}`); await p.waitForFunction('window.ready', null, { timeout: 120000 });
      while (me.todo.length) {
        const i = me.todo.shift(), f = `${me.dir}/${String(i).padStart(4, '0')}.jpg`;
        fs.writeFileSync(`${f}.part`, Buffer.from(await p.evaluate(([t, s]) => window.frame(t, s, 'image/jpeg'), [i / FPS, SAMPLES]), 'base64'));
        fs.renameSync(`${f}.part`, f);
        me.left--;
      }
      await p.close();
      if (!me.left && !open[me.n]) { open[me.n] = 1; await encode(me.n, me.dir, me.still); }
    }
    await b.close();
  };
  await Promise.all([...Array(WORKERS)].map(worker));
  server.close();
})();
