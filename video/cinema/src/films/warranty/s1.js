/**
 * Warranty hub, 8 s. The list reads itself: each record steps forward in turn and its badge lights the room (green, amber, white, red).
 * Then one tap on Active and the board turns: every row that does not belong flips over to a record that does.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, VIOLET, MUTE, clamp, lerp, prog, spring, E } from '../../studio';
import { record } from './parts.mjs';

const W = 760, H = 640, K1 = 0.00252, TAP = 4.55, ALL = 7.0, AT = [0.7, 1.4, 2.1, 2.8];
const RW = 712, SETS = [['priya', 'priya'], ['ananya', 'ananya'], ['vikram', 'arjun'], ['sneha', 'kavya']];
const TABS = [['All', '', 26, 82], ['Active', '6', 122, 142], ['Expired', '1', 278, 152], ['Void', '1', 444, 116]];
export default film({
  tone: 'emerald', dur: 8, start: 0, still: 2.35, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: 0.2, pitch: 0.1, dist: 4.3, at: [0, 0, 0], open: 0.022, roll: 0.01 }],
    [0.35, { yaw: -0.36, pitch: 0.14, dist: 3.15, at: [0.16, 0.1, 0.05], open: 0.036, roll: -0.03 }, 1.3],
    [1.65, { yaw: -0.28, pitch: 0.1, dist: 3.15, at: [0.16, -0.32, 0.05], open: 0.036, roll: -0.02 }, 1.7],
    [3.4, { yaw: 0.2, pitch: 0.1, dist: 4.3, at: [0, 0, 0], open: 0.022, roll: 0.01 }, 1.5],
  ],
  build(s) {
    const st = s.studio, on = (t) => prog(t, TAP, TAP + 0.25) * (1 - prog(t, ALL, ALL + 0.25));
    const p = st.panel({ w: W, h: H, r: 40, k: K1, base: (c) => { text(c, 'Warranty', 32, 66, 36, { w: 650, track: -0.04 }); text(c, 'records', 192, 66, 36, { w: 500, track: -0.04, fill: VIOLET }); }, parts: {
      tabs: { x: 24, y: 94, w: 576, h: 66, r: 33, z: 0.06, bg: '#f6f4f9', draw: (c, t) => {
        const k = on(t), a = TABS[0], b = TABS[1]; box(c, lerp(8, b[2] - 6, k), 8, lerp(a[3] - 4, b[3], k), 50, 25, '#7430e8');
        TABS.forEach(([n, q, x, w], i) => { const o = i === 0 ? 1 - k : i === 1 ? k : 0; text(c, n, x + (i ? 14 : 4), 41, 23, { w: 600, fill: o > 0.5 ? '#fff' : '#4a4554' }); if (q) text(c, q, x + w - 28, 41, 21, { w: 600, align: 'center', fill: o > 0.5 ? '#e2d2ff' : MUTE }); });
      } },
      ...Object.fromEntries(SETS.map(([a, b], i) => ['r' + i, { x: 24, y: 176 + i * 112, w: RW, h: 104, r: 22, z: 0.05, d: 0.024, draw: (c) => record(c, a, RW), back: (c) => record(c, b, RW) }])),
    } });
    const glow = ['#2fe594', '#ffb52e', '#dfe6f2', '#ff4d4d'].map((color) => st.halo({ size: 2.6, color })), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      s.put(p, { y: 0.008 * wave(1), ry: 0.012 * wave(1, 1) });
      p.open(0.5);
      SETS.forEach((_, i) => {
        const m = p.part['r' + i], k = prog(t, AT[i] - 0.1, AT[i] + 0.3, E.move) * (1 - prog(t, AT[i] + 0.65, AT[i] + 1.1, E.move));
        const turn = i < 2 ? 0 : spring(t, TAP + 0.1 + (i - 2) * 0.12, 0.95, 0.14) - spring(t, ALL + 0.02 + (i - 2) * 0.08, 0.8, 0.06), arc = i < 2 ? 0 : Math.sin(clamp(turn) * Math.PI);
        m.position.z += 0.17 * k + 0.24 * arc; m.position.x += 0.03 * k; m.rotation.x = Math.PI * turn; m.rotation.y = -0.05 * k;
        glow[i].position.set(0.75, m.position.y, -0.35); glow[i].set(0.6 * k);
      });
      const press = Math.max(tapAt(t, TAP), tapAt(t, ALL)), q = clamp(show(t, 3.85, 5.3, { bounce: 0, dur: 0.65 }) + show(t, 6.35, 7.6, { bounce: 0, dur: 0.6 })), a = p.at(t < 5.8 ? 224 : 84, 140);
      f.set(a[0] + (1 - q) * 0.3, a[1] - (1 - q) * 0.4, 0.12, press, q);
    };
  },
});
