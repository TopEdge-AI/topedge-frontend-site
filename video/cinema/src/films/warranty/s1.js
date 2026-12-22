/** Loose warranty slips fly in from everywhere and settle on one board, each with a status. */
import { film, prog, spring, clamp, lerp, E } from '../../kit';
import { box, icon, disc } from './parts.mjs';

const FROM = [[-1.0, 0.5, 0.5, 0.5, -0.4], [0.95, 0.62, 0.35, -0.5, 0.45], [-0.85, -0.6, 0.6, -0.6, 0.35]]; // x y z ry rz
export default film({
  tone: 'emerald', dur: 8, start: 0.5, still: 4.6,
  cam: [[0, { yaw: -0.16, pitch: 0.06, dist: 4.4 }], [1, { yaw: 0.12, pitch: 0.06, dist: 4 }, 3], [5.9, { yaw: -0.16, pitch: 0.06, dist: 4.4 }, 1.9]],
  build(s) {
    const board = s.card({ w: 400, h: 420, r: 38, d: 0.05, edge: 0x0b5a39, draw: (c) => { [0, 1, 2].forEach((i) => box(c, 26, 30 + i * 124, 348, 110, 22, '#0a4c31')); } });
    const slips = ['lamp-desk', 'headphones', 'plug'].map((ic, i) => s.card({ w: 336, h: 98, r: 20, d: 0.018, draw: (c, t) => {
      icon(c, ic, 20, 20, 58, '#0a4227', 1.8); box(c, 98, 30, 120, 15, 7, '#0b0a10'); box(c, 98, 57, 84, 12, 6, '#dcd8e2');
      const k = spring(t, 3.1 + i * 0.35, 0.5, 0.3) * (1 - prog(t, 6.1, 6.5)), g = ['#16a45c', '#e79a1c', '#16a45c'][i];
      disc(c, 288, 49, 24, '#ece9f1'); if (k > 0.01) { disc(c, 288, 49, 24 * k, g); if (k > 0.5) icon(c, i === 1 ? 'clock' : 'check', 274, 35, 28, '#fff', 3); }
    } }));
    return (t, wave) => {
      s.put(board, { z: 0 });
      slips.forEach((m, i) => {
        const [x, y, z, ry, rz] = FROM[i], k = spring(t, 1.0 + i * 0.5, 1.1, 0.08) * (1 - prog(t, 6.2 + i * 0.12, 7.6 + i * 0.12, E.move)), f = 1 - k;
        s.put(m, { x: x * 0.62 * f, y: lerp(0.5 - i * 0.496, y, f), z: lerp(0.045, z + 0.1 * i, f) + Math.sin(clamp(k) * Math.PI) * 0.14, ry: ry * f, rz: rz * f + 0.02 * wave(1, i) * f });
      });
    };
  },
});
