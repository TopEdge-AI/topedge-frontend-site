/** Not an old CSV: the sheet tips off, the Shopify bag lands, and real buyers step out of it. */
import { film, show, prog, spring, lerp, clamp, text, box, E } from '../../kit';
import { turner } from './parts.mjs';

export default film({
  tone: 'coral', dur: 6, start: 0.1, still: 3.4,
  cam: [[0, { yaw: 0.14, dist: 4.3 }], [1.2, { yaw: -0.1, dist: 4.2 }, 2], [4.5, { yaw: 0.14, dist: 4.3 }, 1.4]],
  build(s) {
    const sheet = s.card({ w: 280, h: 320, r: 20, d: 0.02, draw: (c) => {
      text(c, 'CSV', 26, 62, 42, { w: 650, fill: '#8b8794' });
      for (let r = 0; r < 6; r++) for (let q = 0; q < 3; q++) box(c, 24 + q * 80, 88 + r * 36, 72, 28, 4, r ? '#f0eef2' : '#d9d6de');
      for (let r = 1; r < 6; r++) for (let q = 0; q < 3; q++) box(c, 32 + q * 80, 98 + r * 36, 34 + ((r * 7 + q * 13) % 5) * 5, 8, 4, '#c9c5cf');
    } });
    const bag = s.tile('shopify', { size: 0.66, d: 0.13, pad: 0.17 }), who = [0, 2, 1].map((i) => turner(s, i, 0.48));
    return (t) => {
      const fall = prog(t, 0.55, 1.35, E.exit), back = show(t, 5.15, 1e9, { dur: 0.8, bounce: 0.1 });
      const there = t < 3 ? 1 : back;
      s.put(sheet, { y: t < 3 ? -fall * 2.3 : 0, z: 0.1 + (t < 3 ? fall * 0.3 : 0), rz: t < 3 ? -0.05 - fall * 0.7 : -0.05 * back, ry: -0.08, s: there });
      const b = spring(t, 1.25, 0.85, 0.28), off = prog(t, 4.6, 5.25, E.move), squash = Math.sin(prog(t, 1.95, 2.35, E.linear) * Math.PI);
      s.put(bag, { y: lerp(1.6, -0.34, b), z: 0.24, ry: -0.1, rz: (1 - clamp(b)) * 0.3, s: (t > 1.25 ? 1 : 0) * (1 + 0.1 * squash) * (1 - off) });
      who.forEach((o, i) => { const k = spring(t, 2.12 + i * 0.13, 0.85, 0.24), j = i - 1; const q = k * (1 - prog(t, 4.35 + i * 0.05, 4.95 + i * 0.05, E.move));
        s.put(o, { x: j * 0.55 * q, y: -0.3 + (0.72 - Math.abs(j) * 0.14) * q, z: 0.1, rz: -j * (1 - q) * 0.8, s: clamp(q * 1.4, 0, 1.1) }); });
    };
  },
});
