/**
 * Branch, 8 s. The order itself travels. #1042 drops into the Branch card, which reads one line on it, "Payment",
 * and sends it down its own side: cash on delivery to COD confirmation, then the same order, now prepaid, to Order status.
 */
import { film, image } from '../../kit';
import { silk, text, box, OK, lerp, prog, spring, E } from '../../studio';
import { glyph, rim, tick, LILAC, GREENBG, GREENFG } from './parts.mjs';

const K = 0.0028, RUN = 4;
export default film({
  tone: 'violet', dur: 8, start: 0.75, still: 3.0, bloom: 1, fov: 24, room: silk('teal'),
  cam: [
    [0, { yaw: 0.04, pitch: 0.08, dist: 3.55, at: [0, 0.27, 0], open: 0.024 }],
    [1.0, { yaw: 0.3, pitch: 0.06, dist: 3.35, at: [-0.27, -0.2, 0.1], open: 0.03, roll: 0.02 }, 1.3],
    [3.3, { yaw: -0.04, pitch: 0.08, dist: 3.55, at: [0, 0.27, 0], open: 0.024 }, 1.2],
    [5.0, { yaw: -0.3, pitch: 0.06, dist: 3.35, at: [0.27, -0.2, 0.1], open: 0.03, roll: -0.02 }, 1.3],
    [7.0, { yaw: 0.04, pitch: 0.08, dist: 3.55, at: [0, 0.27, 0], open: 0.024 }, 1.0],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    const at = (t) => t % RUN, cod = (t) => t < RUN, lit = (t, i) => (cod(t) === !i ? prog(at(t), 1.15, 1.4) * (1 - prog(at(t), 3.4, 3.9)) : 0);
    // the branch reads the order as it passes behind
    const branch = st.panel({ w: 420, h: 168, r: 30, k: K, d: 0.06, base: (c, t) => {
      box(c, 0, 0, 420, 168, 0, '#faf8ff'); rim(c, 420, 168, 30, prog(at(t), 0.8, 1.05) * (1 - prog(at(t), 1.7, 2.2)));
      glyph(c, 'git-branch', 22, 18, 54, { bg: '#ece5ff' }); text(c, 'Branch', 92, 43, 27, { w: 650, track: -0.03 }); text(c, 'Payment method', 92, 69, 20, { fill: '#6d6878' });
    }, parts: Object.fromEntries(['COD', 'Prepaid'].map((n, i) => [n, { x: 22 + i * 193, y: 92, w: 183, h: 56, r: 18, z: 0.1, d: 0.022, draw: (c, t) => { const k = lit(t, i); box(c, 0, 0, 183, 56, 0, '#fbf9ff'); if (k) { c.globalAlpha = k; box(c, 0, 0, 183, 56, 0, '#7430e8'); c.globalAlpha = 1; } rim(c, 183, 56, 18, k); text(c, n, 91.5, 37, 25, { w: 640, align: 'center', fill: k > 0.5 ? '#fff' : '#4a4554' }); } }])) });
    const goal = [['shield-check', 'COD confirmation', 'Asks her to confirm', 'Confirmed'], ['package', 'Order status', 'Sends the update', 'Sent']].map(([ic, name, sub, end], i) => st.piece({ w: 310, h: 212, r: 32, k: K, d: 0.045, draw: (c, t) => {
      const u = at(t), k = cod(t) === !i ? prog(u, 2.0, 2.3) * (1 - prog(u, 3.4, 3.9)) : 0; rim(c, 310, 212, 32, k, OK);
      c.setLineDash([8, 7]); c.strokeStyle = '#d9d0ec'; c.lineWidth = 2; c.beginPath(); c.roundRect(16, 16, 278, 104, 22); c.stroke(); c.setLineDash([]); glyph(c, ic, 129, 42, 52, { bg: LILAC });
      text(c, name, 22, 156, 27, { w: 650, track: -0.035 });
      c.globalAlpha = 1 - k; text(c, sub, 22, 188, 22, { fill: '#5f5a69' }); c.globalAlpha = k; if (k) { tick(c, 24, 173, 18, prog(u, 2.1, 2.5), GREENFG, 4); text(c, end, 52, 188, 23, { w: 640, fill: GREENFG }); } c.globalAlpha = 1;
    } }));
    const order = st.piece({ w: 360, h: 132, r: 28, k: K, d: 0.03, res: 3, draw: (c, t) => {
      const pre = !cod(t), on = prog(at(t), 0.55, 0.85); rim(c, 360, 132, 28); image(c, art.photo, 16, 16, 88, 100, 18, 0.25);
      text(c, '#1042', 122, 46, 29, { w: 660, track: -0.03 }); text(c, '₹2,419', 340, 46, 26, { w: 600, align: 'right', track: -0.03 });
      const w = pre ? 116 : 206; box(c, 120, 64, w, 48, 16, on > 0.3 ? '#7430e8' : pre ? GREENBG : '#fff1d8'); text(c, pre ? 'Prepaid' : 'Cash on delivery', 120 + w / 2, 95.5, 22, { w: 620, align: 'center', fill: on > 0.3 ? '#fff' : pre ? GREENFG : '#8a5200' });
    } });
    const wires = [-1, 1].map((d) => s.cable([[d * 0.27, 0.0, 0], [d * 0.3, -0.12, 0.0], [d * 0.44, -0.2, 0.0], [d * 0.47, -0.3, 0]], { r: 0.012, color: '#8d79d8', bead: 0.04 }));
    const spill = st.halo({ size: 2.4, color: '#22e08a' });
    return (t) => {
      const u = at(t), d = cod(t) ? -1 : 1;
      s.put(branch, { y: 0.1, z: u > 1.05 ? -0.02 * Math.exp(-(u - 1.05) * 6) : 0 }); branch.open((id) => 0.3 + 0.7 * lit(t, id === 'COD' ? 0 : 1));
      goal.forEach((g, i) => { const hit = cod(t) === !i && u > 2.0 ? Math.exp(-(u - 2.0) * 5) : 0; s.put(g, { x: (i ? 1 : -1) * 0.47, y: -0.58 - 0.02 * hit, z: 0.03, rx: 0.12 * hit, ry: (i ? -1 : 1) * 0.05 }); });
      const inn = spring(u, 0.0, 1.0, 0.08), down = prog(u, 0.85, 1.3, E.move), side = prog(u, 1.25, 2.0, E.move), gone = prog(u, 3.3, 3.9, E.exit);
      const x = d * 0.47 * side, y = lerp(lerp(1.3, 0.64, inn), 0.1, down) - 0.549 * side, z = lerp(0.05, -0.16, down) + (0.24 + 0.24 * Math.sin(side * Math.PI)) * prog(u, 1.3, 1.6);
      s.put(order, { x: x + d * 1.4 * gone, y, z, rx: -0.3 * Math.sin(down * Math.PI), ry: d * -0.25 * Math.sin(side * Math.PI) + d * 0.6 * gone, rz: d * -0.08 * Math.sin(side * Math.PI), s: lerp(1, 0.78, side) });
      wires.forEach((w, i) => { w.set(1); w.ball(cod(t) === !i ? prog(u, 1.2, 2.0, E.move) : 0); });
      spill.position.set(d * 0.5, -0.5, -0.7); spill.set(0.7 * prog(u, 2.0, 2.4) * (1 - prog(u, 3.3, 3.9)));
    };
  },
});
