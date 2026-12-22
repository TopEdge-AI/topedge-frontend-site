/**
 * Unified profiles, 8 s. Two half conversations from two numbers hang side by side. They close like a zip,
 * message by message, into one thread, and the header that reads two numbers becomes one name.
 */
import { film, show, image } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { pill, face, tick } from './parts.mjs';

const K = 0.00262, ZIP = 2.0, STEP = 0.42, ONE = 4.0, BACK = 6.75, W = 470, H = 96;
const ITEM = [
  ['A', (c, art) => { image(c, art.photo, 0, 0, 100, H, 0, 0.3); text(c, 'Order #1042', 122, 44, 28, { w: 640, track: -0.03 }); text(c, 'Sky Linen Shirt', 122, 76, 23, { fill: MUTE }); }],
  ['B', (c) => { box(c, 0, 0, W, H, 0, '#d6f7c6'); text(c, 'Has my order shipped?', 26, 59, 30, { w: 500, track: -0.02 }); }],
  ['A', (c) => { box(c, 0, 0, W, H, 0, '#d6f7c6'); text(c, 'It is a gift, thank you', 26, 59, 30, { w: 500, track: -0.02 }); }],
  ['B', (c) => { text(c, 'priya.sharma@gmail.com', 76, 59, 27, { w: 550, track: -0.02 }); icon(c, 'mail', 24, 32, 32, VIOLET, 2.1); }],
];
export default film({
  tone: 'sky', dur: 8, start: 0.1, still: 5.4, bloom: 1, fov: 24, room: silk('sky'),
  cam: [
    [0, { yaw: -0.22, pitch: 0.1, dist: 4.3, at: [0, 0, 0], open: 0.024, roll: -0.02 }],
    [1.6, { yaw: 0.3, pitch: 0.12, dist: 3.7, at: [0, 0.12, 0.1], open: 0.032, roll: 0.025 }, 1.4],
    [3.1, { yaw: 0.05, pitch: 0.02, dist: 3.9, at: [0, 0.02, 0.05], open: 0.026 }, 1.7],
    [6.4, { yaw: -0.22, pitch: 0.1, dist: 4.3, at: [0, 0, 0], open: 0.024, roll: -0.02 }, 1.5],
  ],
  build(s) {
    const { art } = s, st = s.studio, half = (t) => 1 - prog(t, BACK, BACK + 0.9, E.move);
    const Y = (i) => 0.24 - i * 0.275;
    const spine = st.panel({ w: 560, h: 610, r: 42, k: K, d: 0.05, parts: {} });
    const items = ITEM.map(([, draw]) => { const g = st.piece({ w: W, h: H, r: 28, k: K, d: 0.034, draw: (c) => draw(c, art) }); return g; });
    const heads = ['+91 98200 12345', '+91 98200 20264'].map((n, i) => st.piece({ w: 372, h: 88, r: 44, k: K, d: 0.034, draw: (c) => { c.drawImage(art.whatsapp, 20, 20, 48, 48); text(c, n, 84, 55, 31, { w: 620, track: -0.02 }); }, back: (c) => { box(c, 0, 0, 372, 88, 0, '#fff'); if (!i) { face(c, art.priya, 10, 9, 70); text(c, 'Priya Sharma', 96, 55, 33, { w: 650, track: -0.035 }); } } }));
    const note = st.piece({ w: 236, h: 66, r: 33, k: K, d: 0.026, bg: '#16a45c', draw: (c) => { tick(c, 22, 18, 30, 1); text(c, 'One profile', 64, 43, 27, { w: 640, fill: '#fff', track: -0.025 }); } });
    const spill = st.halo({ size: 3.8, color: '#24e08c' });
    return (t, wave) => {
      const b = half(t), z = (i) => spring(t, ZIP + i * STEP, 0.85, 0.12) * b, one = spring(t, ONE - 0.45, 1.0, 0.1) * b;
      s.put(spine, { z: -0.16 - 0.35 * (1 - clamp(one)), y: 0.0, ry: 0.01 * wave(1), s: one > 0.01 ? lerp(0.75, 1, one) : 0 });
      items.forEach((g, i) => {
        const d = i % 2 ? 1 : -1, k = z(i), kk = clamp(k), gap = lerp(0.5, 0, k), mv = Math.sin(clamp(prog(t, ZIP + i * STEP, ZIP + i * STEP + 0.6, E.linear)) * Math.PI);
        // apart: each side keeps only its own two, stacked close. together: every other one
        s.put(g, { x: d * gap, y: lerp(0.12 - Math.floor(i / 2) * 0.26, Y(i), kk) + 0.012 * wave(1, i * 1.3) * (1 - kk), z: 0.12 * mv + (1 - kk) * 0.05, ry: -d * 0.3 * (1 - kk), rz: d * 0.05 * mv, s: lerp(0.77, 1, kk) });
      });
      heads.forEach((g, i) => {
        const d = i ? 1 : -1, k = prog(t, ZIP + i * 0.2, ONE - 0.15, E.move) * b, fl = spring(t, ONE - 0.15, 0.9, 0.18) * b;
        s.put(g, { x: lerp(d * 0.5, -0.2, k), y: lerp(0.42, 0.6, k) , z: lerp(0.08, i ? -0.06 : 0.0, k), ry: -d * 0.3 * (1 - k), rx: 0, s: i && k > 0.995 ? 0 : lerp(0.8, 1, k) });
        g.rotateX(Math.PI * fl); g.position.z += 0.2 * Math.sin(prog(t, ONE - 0.15, ONE + 0.55, E.linear) * Math.PI);
      });
      const nk = show(t, ONE + 0.4, BACK + 0.15, { dur: 0.8, bounce: 0.22, leave: 0.35 });
      s.put(note, { x: 0.45, y: 0.6, z: 0.1 * nk, ry: (1 - clamp(nk)) * 1.4, s: nk });
      spill.position.set(0, 0.2, -0.6); spill.set(0.7 * prog(t, ONE, ONE + 0.6) * (1 - prog(t, BACK - 0.3, BACK + 0.4)));
    };
  },
});
