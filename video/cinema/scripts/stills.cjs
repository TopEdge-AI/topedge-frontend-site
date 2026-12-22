// node scripts/stills.cjs <outDir> <samples> <w> <h> t1 t2 ...
const { chromium } = require('playwright');
const fs = require('fs');
const [out, n, w, h, ...ts] = process.argv.slice(2);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.type(), m.text().slice(0, 400)));
  p.on('pageerror', (e) => console.log('pageerror', e.stack));
  await p.goto(`http://127.0.0.1:5195/?w=${w}&h=${h}`);
  await p.waitForFunction('window.ready', null, { timeout: 60000 });
  for (const t of ts) {
    const s = Date.now();
    fs.writeFileSync(`${out}/${(+t).toFixed(2).padStart(5, '0')}.png`, Buffer.from(await p.evaluate(([t, n]) => window.frame(t, n), [+t, +n]), 'base64'));
    console.log(t, Date.now() - s, 'ms');
  }
  await b.close();
})();
