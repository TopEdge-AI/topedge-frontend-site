/**
 * Triggers, 8 s. The rule is picked in the Triggers tab: Scroll depth. The panel rolls up and away, the store follows it in and scrolls,
 * a gauge fills beside it, and exactly at half way the popup steps out.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { shopBrand, image, violet, tag } from './parts.mjs';

const TAP = 1.05, STORE = 1.75, SCROLL = 2.6, HALF = 4.0, BACK = 6.6;
const OPTS = [['After delay', 'timer'], ['Exit intent', 'log-out'], ['Scroll depth', 'mouse'], ['After add to cart', 'shopping-cart']];
export default film({
  tone: 'rose', dur: 8, start: 0.25, still: 5.2, bloom: 1, fov: 24, room: silk('rose'),
  cam: [
    [0, { yaw: 0.28, pitch: 0.1, dist: 4.1, at: [0, 0.02, 0], open: 0.026, roll: 0.018 }],
    [0.4, { yaw: 0.12, pitch: 0.02, dist: 3.5, at: [0.02, -0.08, 0.1], open: 0.03 }, 1.2],
    [1.8, { yaw: -0.24, pitch: 0.05, dist: 4.1, at: [0.02, 0, 0.25], open: 0.028, roll: -0.015 }, 1.8],
    [4.0, { yaw: -0.04, pitch: 0.04, dist: 3.75, at: [0, -0.02, 0.35], open: 0.028 }, 1.6],
    [6.3, { yaw: 0.28, pitch: 0.1, dist: 4.1, at: [0, 0.02, 0], open: 0.026, roll: 0.018 }, 1.6],
  ],
  build(s) {
    const { art } = s, st = s.studio, W = 540, H = 580, K = 0.0028, RW = 484, back = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move), pick = (t) => prog(t, TAP, TAP + 0.25) * back(t);
    const p = st.panel({ w: W, h: H, r: 40, k: K, d: 0.055, base: (c) => text(c, 'When to show', 30, 74, 38, { w: 650, track: -0.04 }), parts: Object.fromEntries(OPTS.map(([name, ic], i) => [`o${i}`, { x: 28, y: 108 + i * 112, w: RW, h: 100, r: 26, z: i === 2 ? 0.24 : 0.12, draw: (c, t) => {
      const on = i === 2 ? pick(t) : i === 0 ? 1 - pick(t) : 0; if (on > 0.5) { c.fillStyle = '#f8f4ff'; c.fillRect(0, 0, RW, 100); } c.strokeStyle = on > 0.5 ? VIOLET : HAIR; c.lineWidth = on > 0.5 ? 5 : 2.5; c.beginPath(); c.roundRect(2, 2, RW - 4, 96, 24); c.stroke();
      icon(c, ic, 28, 32, 36, on > 0.5 ? VIOLET : MUTE, 2.1); text(c, name, 86, 60, 30, { w: 600, track: -0.03 }); c.beginPath(); c.arc(RW - 46, 50, 16, 0, 7); c.strokeStyle = on > 0.5 ? VIOLET : '#cbc5d6'; c.lineWidth = on > 0.5 ? 10 : 3; c.stroke();
    } }])) });
    const SW = 400, SH = 560, SK = 0.0028, depth = (t) => 0.5 * prog(t, SCROLL, HALF, E.move) + 0.02;
    const store = st.piece({ w: SW, h: SH, r: 38, k: SK, d: 0.045, draw: (c, t) => {
      c.save(); c.translate(0, -prog(t, SCROLL, HALF, E.move) * 390);
      image(c, art.photo, 0, 84, SW, 410, 0, 0.3); text(c, 'Sky Linen Shirt', 26, 544, 34, { w: 650, track: -0.03 }); text(c, '₹2,419', 26, 584, 29, { w: 560 });
      box(c, 26, 610, SW - 52, 72, 36, INK); text(c, 'Add to cart', SW / 2, 656, 28, { w: 620, align: 'center', fill: '#fff' }); image(c, art.photo, 26, 714, SW - 52, 300, 24, 0.75); c.restore();
      box(c, 0, 0, SW, 84, 0, '#fff'); c.fillStyle = HAIR; c.fillRect(0, 83, SW, 2); shopBrand(c, SW / 2, 53, 22, 'center');
      const d = prog(t, HALF, HALF + 0.35) * back(t); c.fillStyle = `rgba(18,12,34,${0.52 * d})`; c.fillRect(0, 0, SW, SH);
    } });
    st.shade({ w: SW * SK, h: SH * SK, r: 0.1, o: 0.5, parent: store });
    const RH = 560, rail = st.piece({ w: 116, h: RH, r: 38, k: SK, d: 0.045, draw: (c, t) => {
      const v = depth(t), top = 40, len = RH - 150, y = top + len * v; box(c, 50, top, 16, len, 8, '#ece8f2'); box(c, 50, top, 16, len * v, 8, VIOLET);
      c.fillStyle = '#b9b1c8'; c.fillRect(38, top + len / 2 - 2, 40, 4); c.beginPath(); c.arc(58, y, 17, 0, 7); c.fillStyle = VIOLET; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.stroke();
      text(c, `${Math.round((v - 0.02) * 100)}%`, 58, RH - 44, 37, { w: 680, align: 'center', track: -0.04 });
    } });
    st.shade({ w: 116 * SK, h: RH * SK, r: 0.1, soft: 0.2, o: 0.4, parent: rail });
    const pop = st.panel({ w: 350, h: 330, r: 36, k: 0.0029, d: 0.034, base: (c) => { shopBrand(c, 175, 58, 19, 'center', MUTE); text(c, 'Get 10% off', 175, 124, 49, { w: 680, align: 'center', track: -0.045 }); text(c, 'your first order', 175, 163, 28, { align: 'center', fill: MUTE }); }, parts: {
      go: { x: 28, y: 214, w: 294, h: 80, r: 40, z: 0.14, d: 0.03, bg: '#7430e8', draw: (c) => { violet(c, 294, 80); text(c, 'Unlock my code', 147, 51, 29, { w: 640, align: 'center', fill: '#fff' }); } },
    } });
    const f = s.finger({ size: 0.13, parent: p }), glow = st.halo({ size: 3.6, color: '#b98bff' });
    return (t, wave) => {
      const k = spring(t, STORE, 1.35, 0.06) * back(t), q = clamp(k);
      s.put(p, { y: 1.95 * q, z: -0.3 * q, rx: 0.3 * q, s: q < 0.97 ? 1 : 0 }); p.open(0.5, { o2: -0.04 * tapAt(t, TAP) });
      s.put(store, { x: 0.18, y: -0.02 - (1 - k) * 1.75, z: 0.3, rx: (1 - q) * -0.6, ry: -0.05, s: k > 0.005 ? 1 : 0 });
      const r = spring(t, STORE + 0.15, 1.35, 0.08) * back(t); s.put(rail, { x: -0.62, y: -0.02 - (1 - r) * 1.75, z: 0.34, rx: (1 - clamp(r)) * -0.6, ry: 0.08, s: r > 0.005 ? 1 : 0 });
      const o = spring(t, HALF + 0.05, 1, 0.2) * back(t), v = clamp(o); s.put(pop, { x: 0.18, y: lerp(-0.4, -0.06, o), z: lerp(0.34, 0.62, v), rx: (1 - v) * -0.9, ry: -0.03, s: o > 0.01 ? lerp(0.6, 1, o) : 0 }); pop.open(0.4 + 0.5 * (1 - v));
      const h = clamp(show(t, 0.3, 1.65, { bounce: 0, dur: 0.6 })), a = p.at(28 + RW - 46, 382); f.set(a[0] + (1 - h) * 0.3, a[1] - (1 - h) * 0.3, 0.17, tapAt(t, TAP), h);
      glow.position.set(0.15, 0, -0.7); glow.set(0.5 * v);
    };
  },
});
