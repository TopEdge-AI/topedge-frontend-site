/**
 * Profit, 12.5 s. A tall block of sales; the costs slide out of it, layer by layer; one slice is what you kept.
 * Sizes are illustrative and carry no rupee figures on purpose.
 */
import { film, show, prog, spring, text, icon, clamp, E, THREE } from '../kit';

const LAYERS = [['Ads', 'megaphone', 0.2], ['Fees', 'percent', 0.14], ['Returns', 'undo-2', 0.2], ['Delivery', 'truck', 0.22], ['Product', 'shirt', 0.42]]; // top first
const KEEP = 0.24, W = 0.92;
export default film({
  tone: 'emerald', dur: 12.5, start: 0.85, still: 10.6,
  words: [{ at: 0, to: 2.1, lines: ['Sales look', 'great.'] }, { at: 7.5, to: 9.1, lines: ['What did', 'you keep?'] }],
  cam: [[0, { yaw: -0.2, pitch: 0.1, dist: 4.4 }], [2.5, { yaw: 0.16, pitch: 0.1, dist: 4.2 }, 4.4], [7.5, { yaw: 0.2, pitch: 0.1, dist: 4 }, 0.1], [9.2, { yaw: -0.2, pitch: 0.1, dist: 4.4 }, 2.8]],
  build(s) {
    const col = new THREE.Group(); s.stage.add(col);
    const k = 0.004, green = 0x128a58;
    const slices = [...LAYERS, ['', '', KEEP]].map(([name, ic, h], i) => {
      const last = i === LAYERS.length;
      return s.card({ w: W / k, h: h / k, r: 7, d: 0.46, k, edge: last ? 0xf2b632 : green, glow: 0.45, parent: col, draw: (c, t) => {
        const a = last ? 0 : prog(t, 3.35 + i * 0.68, 3.7 + i * 0.68), H = h / k;
        if (last) return; c.globalAlpha = a; icon(c, ic, 26, H / 2 - 14, 28, '#fff', 2.2); text(c, name, 70, H / 2 + 10, 29, { w: 600, fill: '#fff', track: -0.03 }); c.globalAlpha = 1;
      } });
    });
    const sales = s.card({ w: 200, h: 78, r: 39, edge: 0x0b0a10, draw: (c) => text(c, 'Sales', 100, 52, 38, { w: 600, align: 'center', fill: '#fff' }) });
    const kept = s.card({ w: 250, h: 96, r: 48, edge: 0x0b0a10, draw: (c) => text(c, 'Yours', 125, 64, 47, { w: 600, align: 'center', fill: '#fff', track: -0.035 }) });
    const coins = Array.from({ length: 3 }, () => s.coin({ size: 0.5 }));
    return (t, wave) => {
      const inn = show(t, 2.05, 7.5, { dur: 1.1, bounce: 0.12, leave: 0.6 });
      const total = KEEP + LAYERS.reduce((a, l) => a + l[2], 0);
      s.put(col, { y: -(1 - clamp(inn)) * 0.25, ry: (1 - inn) * -1.1, s: inn });
      let y = total / 2 + 0.02;
      slices.forEach((m, i) => {
        const h = [...LAYERS, [0, 0, KEEP]][i][2], at = 3.45 + i * 0.68, last = i === LAYERS.length, side = i % 2 ? -1 : 1;
        const out = last ? 0 : prog(t, at, at + 0.4, E.move) * 0.2 + prog(t, at + 0.42, at + 1.25, E.exit) * 2.9;
        const centre = last ? prog(t, 6.75, 7.2) * 0.0 : 0;
        s.put(m, { x: side * out, y: y - h / 2 + centre, rz: last ? 0 : -side * prog(t, at + 0.5, at + 1.25, E.exit) * 0.3, s: t > at + 1.3 && !last ? 0 : 1 });
        y -= h;
      });
      s.put(sales, { x: 0.0, y: 0.83, z: 0.3, rz: -0.03, s: show(t, 2.5, 3.5, { bounce: 0.25, leave: 0.35 }) * 0.9 });
      // payoff: the kept slice becomes money in hand
      coins.forEach((c, i) => {
        const a = show(t, 9.05 + i * 0.16, 12.4, { dur: 0.95, bounce: 0.2, leave: 0.6 });
        s.put(c, { x: (i - 1) * 0.42, y: 0.2 + (i === 1 ? 0.06 : 0) + (1 - a) * 0.6, z: i === 1 ? 0.3 : 0.12, ry: (1 - clamp(a)) * 5 + (1 - i) * 0.18 + 0.05 * wave(2), s: a * 1.05 });
      });
      s.put(kept, { y: -0.34, z: 0.36, ry: 0.03, s: show(t, 9.7, 12.4, { bounce: 0.22, leave: 0.5 }) });
    };
  },
});
