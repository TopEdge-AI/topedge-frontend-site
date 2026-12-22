/**
 * True net profit, 8 s. One tap on Recalculate and every figure on the board spins on drums and lands. The big one, Net profit, steps off the board,
 * and its tag turns over: +8.7% vs prior period.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, VIOLET, BODY, clamp, lerp, prog, spring, E } from '../../studio';
import { drums, violet, GREEN, GREEN_INK } from './parts.mjs';

const K1 = 0.0024, W = 780, H = 560, TAP = 1.0, UP = 3.0, FLIP = 3.45, BACK = 6.9;
const KPI = [['Revenue', '₹16,349'], ['Orders', '48'], ['Margin', '21.8%'], ['AOV', '₹341']];
export default film({
  tone: 'emerald', dur: 8, start: 0, still: 4.6, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: -0.22, pitch: 0.1, dist: 4.3, at: [0, 0, 0], open: 0.022, roll: -0.01 }],
    [0.75, { yaw: 0.34, pitch: 0.1, dist: 2.75, at: [-0.16, 0.1, 0.1], open: 0.034, roll: 0.025 }, 1.4],
    [2.85, { yaw: -0.18, pitch: 0.12, dist: 3.1, at: [0.08, 0.02, 0.1], open: 0.03, roll: -0.01 }, 1.4],
    [5.2, { yaw: -0.22, pitch: 0.1, dist: 4.3, at: [0, 0, 0], open: 0.022, roll: -0.01 }, 1.8],
  ],
  build(s) {
    const st = s.studio, spin = (d, n) => (t) => (i) => prog(t, TAP + 0.1 + d + i * 0.07, TAP + 1.5 + d + i * 0.17 + n * 0.02, E.linear);
    const big = spin(0.1, 0);
    const p = st.panel({ w: W, h: H, r: 40, k: K1, res: 3, base: (c) => { text(c, 'Profit & costs', 36, 72, 38, { w: 640, track: -0.04, fill: VIOLET }); box(c, 26, 120, 728, 216, 30, '#eaf6f0'); }, parts: {
      go: { x: 510, y: 32, w: 238, h: 64, r: 32, z: 0.1, d: 0.032, bg: '#7430e8', draw: (c, t) => { violet(c, 238, 64); c.save(); c.translate(42, 32); c.rotate(prog(t, TAP, TAP + 1.8, E.camera) * Math.PI * 6); icon(c, 'refresh-cw', -14, -14, 28, '#fff', 2.4); c.restore(); text(c, 'Recalculate', 70, 41, 26, { w: 620, fill: '#fff', track: -0.02 }); } },
      net: { x: 26, y: 120, w: 728, h: 216, r: 30, z: 0.08, d: 0.036, draw: (c, t) => { text(c, 'Net profit', 30, 54, 28, { w: 560, fill: BODY }); drums(c, '₹3,562', 28, 160, 98, big(t), { w: 660, fill: GREEN_INK }); } },
      ...Object.fromEntries(KPI.map(([n, v], i) => ['k' + i, { x: [26, 254, 412, 588][i], y: 356, w: [220, 150, 168, 166][i], h: 172, r: 26, z: 0.08, d: 0.028, draw: (c, t) => { text(c, n, 18, 48, 25, { fill: BODY }); drums(c, v, 16, 124, 43, spin(0.15 + i * 0.1, i)(t), { w: 600 }); } }])),
    } });
    const tag = st.piece({ w: 300, h: 60, r: 30, k: K1, d: 0.03, res: 3.2, parent: p, bg: '#eef0f3', draw: (c) => text(c, 'vs prior period', 150, 40, 27, { w: 560, align: 'center', fill: '#565b66' }), back: (c) => { box(c, 0, 0, 300, 60, 0, GREEN); icon(c, 'trending-up', 26, 16, 28, '#fff', 2.8); text(c, '+8.7%', 66, 41, 30, { w: 660, fill: '#fff' }); text(c, 'vs prior', 166, 40, 25, { w: 520, fill: '#fff' }); } });
    const spill = st.halo({ size: 3.6, color: '#2fe594' }), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const press = tapAt(t, TAP), up = spring(t, UP, 1.1, 0.14) - prog(t, BACK, BACK + 0.8, E.move), flip = spring(t, FLIP, 0.95, 0.2) - prog(t, BACK, BACK + 0.7, E.move);
      s.put(p, { y: 0.008 * wave(1), rx: -0.02 }); p.open(0.5, { go: -0.04 * press, net: 0.14 * up });
      const n = p.part.net.position; s.put(tag, { x: (572 - W / 2) * K1, y: n.y + 0.03, z: n.z + 0.05 + 0.24 * Math.sin(clamp(flip) * Math.PI), rx: Math.PI * flip });
      spill.position.set(0, 0.1, -0.6); spill.set(0.5 * clamp(up));
      const seen = clamp(show(t, 0.3, 1.6, { bounce: 0, dur: 0.6 })), a = p.at(640, 68);
      f.set(a[0] + (1 - seen) * 0.35, a[1] - (1 - seen) * 0.4, 0.15, press, seen);
    };
  },
});
