/**
 * Product table, 8 s. Tap the Margin column and the rows leave the table, pass one another and settle by margin.
 * The product with no COGS cannot be ranked, so it sinks to the bottom with its amber flag. Rows are the ones on the product table screen.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, BODY, MUTE, clamp, lerp, prog, spring, E } from '../../studio';
import { GREEN_INK } from './parts.mjs';

const K1 = 0.00238, W = 784, H = 620, TAP = 1.75, BACK = 6.6, RH = 108, ROW0 = 146;
// name, revenue, cost, profit, margin, slot before, slot after
const ROWS = [['Vitamin C Serum', '₹6,200', '₹3,400', '₹2,800', 45.2, 2, 0], ['Hydrating Moisturizer', '₹4,100', '₹2,300', '₹1,800', 43.9, 3, 1], ['Niacinamide Toner', '₹2,800', '₹1,600', '₹1,200', 42.9, 1, 2], ['Under Eye Gel', null, null, null, 0, 0, 3]];
const COL = [362, 464, 578];
/** Small packshots, painted: dropper bottle, jar, toner, tube. */
const pack = (c, i) => {
  const bg = ['#ffe9d2', '#dff0ff', '#ffe1ea', '#e6f6e4'][i], gl = (a, b, x0, x1) => { const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, b); g.addColorStop(0.3, a); g.addColorStop(1, b); return g; };
  box(c, 0, 0, 76, 76, 18, bg); c.fillStyle = 'rgba(60,40,30,.13)'; c.beginPath(); c.ellipse(38, 66, 21, 4, 0, 0, 7); c.fill();
  if (i === 0) { box(c, 34, 8, 8, 12, 4, '#3a2b28'); box(c, 30, 18, 16, 11, 3, '#efe7df'); box(c, 24, 28, 28, 38, 8, gl('#d98a3d', '#97531a', 24, 52)); box(c, 27, 40, 22, 17, 2, '#fff6ea'); }
  if (i === 1) { box(c, 18, 24, 40, 14, 5, gl('#ffffff', '#c6d6e6', 18, 58)); box(c, 16, 37, 44, 29, 9, gl('#a9cdf0', '#6d9fd0', 16, 60)); box(c, 25, 45, 26, 11, 2, '#f4faff'); }
  if (i === 2) { box(c, 31, 9, 14, 13, 3, gl('#ffffff', '#d8c3ca', 31, 45)); box(c, 24, 21, 28, 45, 7, gl('#f6a9c0', '#d66f8f', 24, 52)); box(c, 28, 33, 20, 20, 2, '#fff3f6'); }
  if (i === 3) { box(c, 27, 54, 22, 12, 3, gl('#ffffff', '#bcd0b8', 27, 49)); c.beginPath(); c.moveTo(22, 11); c.lineTo(54, 11); c.lineTo(49, 55); c.lineTo(27, 55); c.closePath(); c.fillStyle = gl('#9fd69a', '#62a65d', 22, 54); c.fill(); box(c, 30, 24, 16, 16, 2, '#f4fff2'); }
};
export default film({
  tone: 'emerald', dur: 8, start: 0, still: 4.7, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: -0.18, pitch: 0.14, dist: 4.3, at: [0, 0, 0], open: 0.022, roll: -0.01 }],
    [0.5, { yaw: 0.32, pitch: 0.12, dist: 3.1, at: [0.24, 0.2, 0.05], open: 0.034, roll: 0.02 }, 1.3],
    [2.0, { yaw: 0.36, pitch: 0.24, dist: 4.1, at: [0.02, 0, 0], open: 0.026, roll: 0.02 }, 1.3],
    [3.7, { yaw: -0.2, pitch: 0.1, dist: 3.5, at: [0.04, -0.12, 0], open: 0.028, roll: -0.015 }, 1.7],
    [6.0, { yaw: -0.18, pitch: 0.14, dist: 4.3, at: [0, 0, 0], open: 0.022, roll: -0.01 }, 1.7],
  ],
  build(s) {
    const st = s.studio, sorted = (t) => prog(t, TAP, TAP + 0.3) * (1 - prog(t, BACK, BACK + 0.3));
    const p = st.panel({ w: W, h: H, r: 40, k: K1, res: 3, base: (c) => { text(c, 'Product', 34, 100, 24, { w: 560, fill: '#6d6878' }); text(c, 'Revenue', COL[0], 100, 24, { w: 560, align: 'right', fill: '#6d6878' }); text(c, 'Cost', COL[1], 100, 24, { w: 560, align: 'right', fill: '#6d6878' }); text(c, 'Profit', COL[2], 100, 24, { w: 560, align: 'right', fill: '#6d6878' }); }, parts: {
      head: { x: 604, y: 60, w: 158, h: 60, r: 30, z: 0.1, d: 0.028, bg: '#f3eefe', draw: (c, t) => { const k = sorted(t); c.globalAlpha = k; box(c, 0, 0, 158, 60, 0, '#7430e8'); c.globalAlpha = 1; const f = k > 0.5 ? '#fff' : VIOLET; text(c, 'Margin', 24, 39, 26, { w: 620, fill: f }); icon(c, k > 0.5 ? 'arrow-down' : 'arrow-up-down', 122, 19, 23, f, 2.6); } },
    } });
    const rows = ROWS.map(([name, rev, cost, profit, m], i) => st.piece({ w: W - 44, h: RH - 8, r: 24, k: K1, d: 0.03, res: 3.2, parent: p, bg: rev ? '#ffffff' : '#fffaf0', draw: (c) => {
      c.save(); c.translate(12, 12); pack(c, i); c.restore(); const w = name.split(' '), two = c && name.length > 14;
      if (two) { text(c, w.slice(0, -1).join(' '), 104, 44, 25, { w: 620, track: -0.03 }); text(c, w[w.length - 1], 104, 75, 25, { w: 620, track: -0.03 }); } else text(c, name, 104, 59, 25, { w: 620, track: -0.03 });
      if (!rev) { box(c, 300, 25, 416, 50, 25, '#ffedc7'); icon(c, 'alert-triangle', 322, 37, 25, '#b56a00', 2.4); text(c, 'Missing COGS, not ranked', 360, 59, 25, { w: 620, fill: '#8a5200', track: -0.025 }); return; }
      text(c, rev, COL[0] - 22, 59, 25, { align: 'right', fill: BODY, track: -0.03 }); text(c, cost, COL[1] - 22, 59, 25, { align: 'right', fill: BODY, track: -0.03 }); text(c, profit, COL[2] - 22, 59, 27, { w: 640, align: 'right', fill: GREEN_INK, track: -0.03 });
      text(c, m.toFixed(1) + '%', 716, 50, 28, { w: 640, align: 'right', track: -0.03 }); box(c, 590, 66, 126, 10, 5, '#ece8f3'); box(c, 590, 66, 126 * (m / 60), 10, 5, VIOLET);
    } }));
    const f = s.finger({ size: 0.13 });
    return (t, wave) => {
      s.put(p, { y: 0.008 * wave(1), rx: -0.02 }); const press = Math.max(tapAt(t, TAP), tapAt(t, BACK)); p.open(0.5, { head: -0.04 * press });
      rows.forEach((m, i) => {
        const [, , , , , a, b] = ROWS[i], d = b * 0.1, k = spring(t, TAP + 0.2 + d, 1.35, 0.07) - prog(t, BACK + 0.1 + d * 0.5, BACK + 1.0 + d * 0.5, E.move), arc = Math.sin(clamp(k) * Math.PI), [, y] = p.at(0, ROW0 + RH / 2 - 4 + lerp(a, b, k) * RH);
        const depth = [0.5, 0.34, 0.2, 0.62][i], flag = i === 3 ? prog(t, 3.7, 4.2, E.move) * (1 - prog(t, 5.4, 6.0, E.move)) : 0;
        s.put(m, { x: (i === 3 ? 0.12 : i === 0 ? -0.05 : 0) * arc, y, z: 0.05 + depth * arc + 0.1 * flag, rx: (b > a ? 0.16 : -0.16) * arc });
      });
      const q = clamp(show(t, 1.0, 2.25, { bounce: 0, dur: 0.65 }) + show(t, 5.95, 7.1, { bounce: 0, dur: 0.6 })), a = p.at(688, 92);
      f.set(a[0] + (1 - q) * 0.35, a[1] - (1 - q) * 0.4, 0.14, press, q);
    };
  },
});
