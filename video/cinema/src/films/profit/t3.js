/**
 * COD and returns, 8 s. A return rate is hard to feel, so ten cash on delivery orders stand under the field. Type 10 % and one in ten turns over:
 * refused, ₹200 lost. The other nine step back and leave it standing alone.
 */
import { film } from '../../kit';
import { silk, field, label, caret, box, text, icon, INK, BODY, MUTE, clamp, lerp, prog, spring, E } from '../../studio';

const K1 = 0.0026, W = 600, H = 250, TYPE = 1.25, TYPED = 1.75, REF = 2.35, BACK = 6.8, HIT = 6;
export default film({
  tone: 'emerald', dur: 8, start: 0, still: 4.2, bloom: 1, fov: 24, room: silk('coral'),
  cam: [
    [0, { yaw: 0.26, pitch: 0.14, dist: 4.5, at: [0, 0, 0], open: 0.022, roll: 0.01 }],
    [0.35, { yaw: -0.24, pitch: 0.06, dist: 3.35, at: [-0.14, 0.32, 0], open: 0.03, roll: -0.02 }, 1.1],
    [2.0, { yaw: 0.2, pitch: 0.12, dist: 3.0, at: [-0.02, -0.28, 0.1], open: 0.032, roll: 0.015 }, 1.4],
    [4.9, { yaw: 0.26, pitch: 0.14, dist: 4.5, at: [0, 0, 0], open: 0.022, roll: 0.01 }, 1.9],
  ],
  build(s) {
    const st = s.studio, keep = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move);
    const p = st.panel({ w: W, h: H, r: 38, k: K1, res: 3, base: (c) => { text(c, 'COD, delivery & returns', 32, 60, 30, { w: 650, track: -0.035 }); label(c, 'COD return rate', 32, 112, 23); label(c, 'Loss per refused COD', 310, 112, 23); }, parts: {
      rate: { x: 30, y: 130, w: 262, h: 88, r: 22, z: 0.14, draw: (c, t) => { const n = t < BACK + 0.2 ? Math.floor(clamp((t - TYPE) / (TYPED - TYPE)) * 2.99) : 0, on = prog(t, 0.9, 1.15) * (1 - prog(t, 2.1, 2.5)); field(c, 262, 88, { r: 22, on }); text(c, n ? '10'.slice(0, n) : '0', 24, 59, 40, { w: 640, fill: n ? INK : '#c9c4d2' }); if (on > 0.5) caret(c, 30 + n * 23, 25, 40, t); text(c, '%', 238, 58, 34, { align: 'right', fill: MUTE }); } },
      loss: { x: 308, y: 130, w: 262, h: 88, r: 22, z: 0.08, draw: (c) => { field(c, 262, 88, { r: 22 }); text(c, '200', 24, 59, 40, { w: 640 }); text(c, '₹', 238, 58, 34, { align: 'right', fill: MUTE }); } },
    } });
    const T = 118, TH = 150;
    const cards = [...Array(10)].map((_, i) => st.piece({ w: T, h: TH, r: 24, k: K1, d: 0.04, res: 3, draw: (c) => { icon(c, 'package', 33, 24, 52, '#b06a2c', 1.7); text(c, 'COD', T / 2, 122, 28, { w: 640, align: 'center', fill: '#b4500b' }); },
      back: i === HIT ? (c) => { box(c, 0, 0, T, TH, 0, '#dc2f2f'); icon(c, 'undo-2', 34, 14, 48, '#fff', 2.3); text(c, 'Refused', T / 2, 90, 25, { w: 620, align: 'center', fill: '#fff', track: -0.03 }); text(c, '−₹200', T / 2, 130, 36, { w: 680, align: 'center', fill: '#fff', track: -0.04 }); } : undefined }));
    const red = st.halo({ size: 2.2, color: '#ff3b3b' });
    return (t, wave) => {
      s.put(p, { y: 0.5, rx: -0.02 }); p.open(0.5);
      const flip = spring(t, REF, 1.05, 0.16) * keep(t), alone = prog(t, REF + 0.15, REF + 0.95, E.move) * keep(t);
      cards.forEach((m, i) => {
        const col = i % 5, row = i >> 1 > 2 || i === 5 ? 1 : 0, r = i < 5 ? 0 : 1, x = (col - 2) * 0.335, y = -0.1 - r * 0.43, me = i === HIT, wv = Math.exp(-(((t - 1.95 - col * 0.07) / 0.13) ** 2)) * 0.07;
        if (me) s.put(m, { x: x + 0.06 * alone, y: y + 0.05 * alone, z: 0.1 + wv + 0.4 * alone + 0.18 * Math.sin(clamp(flip) * Math.PI), rx: Math.PI * flip, s: 1 + 0.12 * alone });
        else s.put(m, { x: x + 0.05 * alone * Math.sign(col - 1), y: y - 0.01 * alone, z: 0.1 + wv - 0.42 * alone + 0.004 * wave(1, i), s: 1 });
      });
      red.position.set(-0.3, -0.5, -0.1); red.set(0.45 * alone);
    };
  },
});
