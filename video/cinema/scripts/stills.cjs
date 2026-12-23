// Contact sheet of a film, in story time. node scripts/stills.cjs <film> <out.png> <columns> t1 t2 ...
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const [film, out, cols, ...ts] = process.argv.slice(2);
const [w, h] = process.env.SIZE ? process.env.SIZE.split('x').map(Number) : /\/t\d$/.test(film) ? [640, 640] : /\/s\d$/.test(film) ? [960, 600] : [1120, 630];
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stills-'));
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && console.log(m.text().slice(0, 600)));
  p.on('pageerror', (e) => { console.log(e.stack); process.exit(1); });
  await p.goto(`http://127.0.0.1:5195/?film=${film}&w=${w}&h=${h}&fps=24`);
  await p.waitForFunction('window.ready', null, { timeout: 60000 });
  const [start, dur] = await p.evaluate(() => [window.start, window.duration]);
  for (const [i, t] of ts.entries()) fs.writeFileSync(`${dir}/${String(i).padStart(3, '0')}.png`, Buffer.from(await p.evaluate(([t, n]) => window.frame(t, n), [(+t - start + dur) % dur, 6]), 'base64'));
  await b.close();
  execFileSync('python3', [path.join(__dirname, 'sheet.py'), dir, cols, String(Math.min(w, Math.floor(1900 / cols))), out]);
  fs.rmSync(dir, { recursive: true });
})();
