/**
 * Cost waterfall, 8 s. The bars are solid. The camera walks down the stairs from revenue as each cost drops from the step before it,
 * lands on what is left, then the key findings step out into the empty sky above the stairs.
 */
import { film } from '../../kit';
import { silk, box, text, VIOLET, INK, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { REVENUE, NET, COSTS, BLUE, ORANGE, GREEN, GREEN_INK, money } from './parts.mjs';

const K1 = 0.00234, W = 790, H = 610, BASE = 504, S = 350 / REVENUE, FOLD = 0.35, AT = [1.55, 2.15, 2.6, 3.05], NETAT = 3.6, FIND = [4.5, 4.75, 5.0], X = (i) => 36 + i * 122, BW = 108;
const NAMES = [['Revenue'], ['Product &', 'delivery'], ['Marketing'], ['Returns', '(RTO)'], ['Fees &', 'fixed'], ['Net profit']];
const VALUE = [REVENUE, ...COSTS.map(([, v]) => v), NET], TOP = [REVENUE]; COSTS.forEach(([, v], i) => TOP.push(i ? TOP[i] - COSTS[i - 1][1] : REVENUE)); TOP.push(NET);
const NOTES = [['Biggest cost: product & delivery'], ['RTO is costing ₹272 in this period'], ['64% of your orders are COD']];
export default film({
  tone: 'emerald', dur: 8, start: 0, still: 6.6, bloom: 1, fov: 24, room: silk('sky'),
  cam: [
    [0, { yaw: 0.2, pitch: 0.1, dist: 4.35, at: [0, 0, 0], open: 0.022, roll: 0.01 }],
    [0.45, { yaw: -0.3, pitch: 0.1, dist: 2.9, at: [-0.42, -0.02, 0.1], open: 0.034, roll: -0.02 }, 1.3],
    [1.95, { yaw: 0.3, pitch: 0.12, dist: 2.9, at: [0.36, -0.28, 0.1], open: 0.034, roll: 0.02 }, 2.0],
    [4.2, { yaw: 0.2, pitch: 0.1, dist: 4.35, at: [0, 0, 0], open: 0.022, roll: 0.01 }, 1.7],
  ],
  build(s) {
    const st = s.studio, fold = (t) => prog(t, FOLD, FOLD + 0.7, E.move);
    const on = (t, i) => (i === 0 ? 1 : t < 1.3 ? 1 - fold(t) : spring(t, i === 5 ? NETAT : AT[i - 1], 0.75, 0.12));
    const p = st.panel({ w: W, h: H, r: 40, k: K1, res: 3, base: (c, t) => {
      text(c, 'Where your money went', 36, 70, 34, { w: 650, track: -0.04 }); c.fillStyle = HAIR; c.fillRect(30, BASE, 730, 2.5);
      NAMES.forEach((rows, i) => rows.forEach((r, j) => text(c, r, X(i) + BW / 2, BASE + 38 + j * 28, 23, { w: i === 5 ? 640 : 480, align: 'center', fill: i === 5 ? GREEN_INK : '#4a4554', track: -0.03 })));
      VALUE.forEach((v, i) => { const k = clamp(on(t, i)); c.globalAlpha = k; text(c, (i % 5 ? '−' : '') + money(v), X(i) + BW / 2, BASE - TOP[i] * S - 14 - 8 * (1 - k), i === 5 ? 30 : 25, { w: 640, align: 'center', fill: i === 0 ? '#4338ca' : i === 5 ? GREEN_INK : '#c2500a', track: -0.045 }); });
      c.globalAlpha = 1; c.strokeStyle = '#c9c4d2'; c.lineWidth = 2; c.setLineDash([5, 6]);
      for (let i = 1; i < 5; i++) { const k = clamp(on(t, i)), y = BASE - (TOP[i] - VALUE[i]) * S; if (k > 0.6) { c.beginPath(); c.moveTo(X(i) + BW, y); c.lineTo(X(i + 1) + 2, y); c.stroke(); } } c.setLineDash([]);
    }, parts: {} });
    const bars = VALUE.map((v, i) => { const h = Math.max(9, v * S), g = new s.Group(); p.add(g); const m = st.piece({ w: BW, h, r: Math.min(12, h / 2.3), k: K1, d: 0.1, parent: g, bg: i === 0 ? BLUE : i === 5 ? GREEN : ORANGE, draw: () => {} }), up = i === 5; m.position.y = ((up ? 1 : -1) * h * K1) / 2; g.userData.y = up ? BASE : BASE - TOP[i] * S; return g; });
    const notes = NOTES.map(([a]) => st.piece({ w: 446, h: 66, r: 18, k: K1, d: 0.026, res: 3.2, parent: p, draw: (c) => { box(c, 0, 0, 9, 66, 0, VIOLET); text(c, a, 28, 42, 25, { w: 560, track: -0.028 }); } }));
    const spill = st.halo({ size: 2.6, color: '#2fe594' });
    return (t, wave) => {
      s.put(p, { y: 0.008 * wave(1), rx: -0.02 });
      bars.forEach((g, i) => { const k = on(t, i), [x, y] = p.at(X(i) + BW / 2, g.userData.y), from = i && i < 5 && t > 1.3 ? (1 - clamp(k)) * 0.16 : 0; g.visible = k > 0.01; g.position.set(x - from, y + from * 0.4, 0.078 + 0.12 * Math.sin(clamp(k) * Math.PI)); g.scale.set(1, Math.max(0.01, k), 1); });
      notes.forEach((n, i) => { const k = t < 2 ? 1 - prog(t, FOLD - 0.1 + i * 0.05, FOLD + 0.45 + i * 0.05, E.move) : spring(t, FIND[i], 0.95, 0.12), [x, y] = p.at(530, 138 + i * 76); s.put(n, { x: x + (1 - clamp(k)) * 0.5, y, z: 0.1 + 0.02 * wave(1, i) * 0.4 + (1 - clamp(k)) * 0.4, ry: (1 - clamp(k)) * 1.1, s: clamp(k) }); });
      spill.position.set(0.75, -0.35, -0.6); spill.set(0.5 * (t > 2 ? prog(t, NETAT + 0.1, NETAT + 0.6) : 1 - fold(t)));
    };
  },
});
