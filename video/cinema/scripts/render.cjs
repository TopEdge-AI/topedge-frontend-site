// Renders a film to numbered frames, then H.264. Re-running resumes where it stopped.
// node scripts/render.cjs <framesDir> <out.mp4> <w> <h> <fps> <samples> [workers] [crf]
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const [dir, out, w, h, fps, n, workers = 2, crf = 18] = process.argv.slice(2);
const total = 16 * +fps, name = (i) => `${dir}/${String(i).padStart(4, '0')}.png`;
(async () => {
  fs.mkdirSync(dir, { recursive: true });
  const todo = [...Array(total).keys()].filter((i) => !fs.existsSync(name(i)));
  let done = 0;
  const start = Date.now();
  await Promise.all([...Array(+workers)].map(async () => {
    const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    const p = await b.newPage({ viewport: { width: +w, height: +h } });
    p.on('pageerror', (e) => { console.error(e.stack); process.exit(1); });
    await p.goto(`http://127.0.0.1:5195/?w=${w}&h=${h}&fps=${fps}`);
    await p.waitForFunction('window.ready', null, { timeout: 120000 });
    while (todo.length) {
      const i = todo.shift();
      const png = Buffer.from(await p.evaluate(([t, s]) => window.frame(t, s), [i / fps, +n]), 'base64');
      fs.writeFileSync(`${name(i)}.part`, png);
      fs.renameSync(`${name(i)}.part`, name(i));
      if (++done % 20 === 0) console.log(`${done} frames, ${((Date.now() - start) / done / 1000).toFixed(2)} s each, ${todo.length} left`);
    }
    await b.close();
  }));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', fps, '-i', `${dir}/%04d.png`, '-c:v', 'libx264', '-preset', 'slow', '-crf', crf, '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-movflags', '+faststart', out]);
  console.log('wrote', out);
})();
