import '@fontsource-variable/inter/wght.css';
import { Engine } from './engine';
import { loadArt } from './ui';
import cart from './films/cart';

const FILMS = { cart };
const q = new URLSearchParams(location.search);
const film = FILMS[q.get('film') ?? 'cart'];
const w = Number(q.get('w') ?? 1600), h = Number(q.get('h') ?? 900);

await Promise.all([400, 500, 600, 700].map((n) => document.fonts.load(`${n} 20px "Inter Variable"`, 'Aa₹')));
const engine = new Engine(w, h, { fps: Number(q.get('fps') ?? 30) });
const play = await film(engine, await loadArt());
const canvas = engine.renderer.domElement;

window.frame = async (t, samples, type = 'image/png') => {
  engine.render(t, play.samples(t, samples), play);
  const blob = await new Promise((r) => canvas.toBlob(r, type, 0.95));
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let s = '';
  for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(s);
};
window.ready = true;
if (q.has('t')) engine.render(Number(q.get('t')), Number(q.get('n') ?? 8), play);
