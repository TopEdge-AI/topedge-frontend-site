/**
 * Live intent feed, 8 s. One row in Recent shoppers is opened and her whole visit folds down out of it like a staircase:
 * page, product, scroll. Then a new step lands live, Add to cart, and the row above changes with it.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { pill } from '../crm/parts.mjs';

const K = 0.00262, W = 640, HH = 122, RH = 100, TAP = 1.15, NEW = 3.85, BACK = 6.75;
const EV = [['Page view', 'grey', 'Home', '9:24'], ['Product view', 'cyan', 'Sky Linen Shirt', '9:26'], ['Scroll', 'violet', 'Size guide', '9:27'], ['Add to cart', 'blue', 'Sky Linen Shirt', 'Now']];
export default film({
  tone: 'teal', dur: 8, start: 0.15, still: 5.3, bloom: 1, fov: 24, room: silk('teal'),
  cam: [
    [0, { yaw: 0.26, pitch: 0.14, dist: 3.5, at: [0, 0.4, 0.05], open: 0.03, roll: 0.02 }],
    [1.3, { yaw: -0.4, pitch: 0.24, dist: 3.8, at: [0, 0.12, 0.1], open: 0.034, roll: -0.035 }, 1.7],
    [3.4, { yaw: -0.12, pitch: 0.08, dist: 4.3, at: [0, -0.02, 0.1], open: 0.026, roll: -0.01 }, 1.9],
    [6.5, { yaw: 0.26, pitch: 0.14, dist: 3.5, at: [0, 0.4, 0.05], open: 0.03, roll: 0.02 }, 1.4],
  ],
  build(s) {
    const st = s.studio, off = (t) => 1 - prog(t, BACK, BACK + 0.7, E.move);
    const now = (t) => prog(t, NEW + 0.55, NEW + 0.85) * (1 - prog(t, BACK, BACK + 0.35));
    const top = st.piece({ w: 356, h: 78, r: 39, k: K, d: 0.034, draw: (c, t) => { text(c, 'Recent shoppers', 32, 50, 31, { w: 650, track: -0.04 }); const p = 0.5 + 0.5 * Math.sin((t / 8) * Math.PI * 16); c.beginPath(); c.arc(318, 39, 8 + 3 * p, 0, 7); c.fillStyle = '#19b56b'; c.fill(); } });
    const head = st.piece({ w: W, h: HH, r: 36, k: K, d: 0.045, draw: (c, t) => {
      const o = prog(t, TAP, TAP + 0.35, E.move) * off(t); if (o) { c.globalAlpha = o; box(c, 2.5, 2.5, W - 5, HH - 5, 34, null, VIOLET, 4); c.globalAlpha = 1; }
      c.save(); c.translate(46, HH / 2); c.rotate((o * Math.PI) / 2); icon(c, 'chevron-right', -19, -19, 38, VIOLET, 2.6); c.restore();
      text(c, '+91 98200 12345', 82, 73, 34, { w: 640, track: -0.03, fill: '#6326cf' });
      const n = now(t); c.globalAlpha = 1 - n; pill(c, 'Product view', W - 24, 37, { size: 25, kind: 'cyan', align: 'right' }); c.globalAlpha = n; pill(c, 'Add to cart', W - 24, 37, { size: 25, kind: 'blue', align: 'right' }); c.globalAlpha = 1;
    } });
    const step = EV.map(([n, kind, page, at], i) => st.piece({ w: W - 60, h: RH, r: 28, k: K, d: 0.036, draw: (c, t) => {
      const w = W - 60, k = i === 3 ? prog(t, NEW + 0.35, NEW + 0.6) * (1 - prog(t, NEW + 1.7, NEW + 2.4)) : 0; if (k) { c.globalAlpha = k; box(c, 0, 0, w, RH, 0, '#e3f9ec'); c.globalAlpha = 1; }
      const pw = pill(c, n, 22, 27, { size: 24, kind }); text(c, page, 246, 60, 28, { w: 580, track: -0.03 }); text(c, at, w - 26, 60, 25, { align: 'right', fill: i === 3 ? '#0b7a45' : MUTE, w: i === 3 ? 640 : 450 });
    } }));
    const spill = st.halo({ size: 3.2, color: '#24e08c' }), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const press = tapAt(t, TAP), y0 = 0.42, hit = t > NEW + 0.4 ? prog(t, NEW + 0.4, NEW + 0.5) * Math.exp(-(t - NEW - 0.5) * 4) : 0;
      s.put(top, { x: -0.35, y: 0.71, z: 0.02, ry: 0.01 * wave(1) });
      s.put(head, { y: y0 + 0.006 * wave(1), z: 0.04 - 0.03 * press + 0.09 * hit });
      let edge = y0 - (HH * K) / 2, z = 0.02; // each step hangs from the one above, a hinge at its top edge
      step.forEach((g, i) => {
        const u = i === 3 ? NEW : TAP + 0.2 + i * 0.3, k = (i === 3 ? spring(t, u, 0.8, 0.2) : spring(t, u, 0.95, 0.16)) * (1 - prog(t, BACK + (3 - i) * 0.08, BACK + 0.5 + (3 - i) * 0.08, E.move)), a = lerp(-1.62, 0, k), h = RH * K, gap = 0.024;
        edge -= gap * clamp(k); const live = i === 3 ? (1 - prog(t, u, u + 0.6, E.exit)) : 0;
        s.put(g, { x: 0.045 + (i === 3 ? 1.3 * live : 0), y: edge - (Math.cos(a) * h) / 2, z: z + 0.0 - (Math.sin(a) * h) / 2 * 0 + (Math.sin(-a) * h) / 2 * -1 + 0.05 * i * clamp(k) * (1 - prog(t, 2.9, 4.6, E.move)), rx: i === 3 ? 0 : a, ry: i === 3 ? -0.7 * live : 0, s: (i === 3 ? t > u && k > 0.02 : k > 0.02) ? 1 : 0 });
        edge -= Math.max(0, Math.cos(a)) * h * clamp(k * 3);
      });
      spill.position.set(0, -0.6, -0.4); spill.set(0.7 * prog(t, NEW + 0.4, NEW + 0.8) * off(t));
      const q = show(t, 0.35, TAP + 0.6, { bounce: 0, dur: 0.55 }); f.set(-0.68 + 0.3 * (1 - clamp(q)), y0 - 0.03 - 0.3 * (1 - clamp(q)), 0.08, press, clamp(q));
    };
  },
});
