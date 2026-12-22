import './type.css';
import { Engine } from './engine';
import { loadArt } from './ui';
import { ROOMS } from './rooms';

const all = import.meta.glob('./films/**/*.js');
const q = new URLSearchParams(location.search);
const name = q.get('film') ?? 'cart';
const w = Number(q.get('w') ?? 1600), h = Number(q.get('h') ?? 900);

// A function, not top-level await: the film chunk imports the kit from this bundle and would wait for itself.
(async () => {
  await Promise.all([400, 500, 600, 700].flatMap((n) => ['Aa', '₹'].map((s) => document.fonts.load(`${n} 20px Geist`, s))));
  const engine = new Engine(w, h, { fps: Number(q.get('fps') ?? 24) });
  engine.room = ROOMS[name];
  const play = await (await all[`./films/${name}.js`]()).default(engine, await loadArt());
  const canvas = engine.renderer.domElement;
  const flat = new OffscreenCanvas(w, h), pen = flat.getContext('2d');

  /** t counts from the first frame of the file; play.start shifts where in the story that is. */
  window.frame = async (t, samples, type = 'image/png') => {
    const at = t + (play.start ?? 0), word = play.word?.(at);
    if (word) { pen.drawImage(await word.plate, 0, 0); word.draw(pen); }
    else engine.render(at, play.samples(at, samples), play);
    const blob = word ? await flat.convertToBlob({ type, quality: 0.95 }) : await new Promise((r) => canvas.toBlob(r, type, 0.95));
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let s = '';
    for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return btoa(s);
  };
  window.duration = play.duration;
  window.start = play.start ?? 0;
  window.still = (((play.still - play.start) % play.duration) + play.duration) % play.duration;
  window.engine = engine; window.play = play;
  engine.render(play.duration * 0.5, 1, play); engine.render(play.duration * 0.5, 1, play); // the first glass pass has no light yet
  window.ready = true;
})();
