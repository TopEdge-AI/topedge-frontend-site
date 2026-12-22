/**
 * Step 1, Audience, 8 s. A tick on "Abandoned cart" and that segment empties its people into the contacts card, scores in view.
 * "Select all 318" runs a tick down the list, and the count of who will receive it rises.
 */
import { film, show, tapAt, image } from '../../kit';
import { silk, text, icon, box, MUTE, OK, VIOLET, clamp, lerp, prog, spring, E } from '../../studio';
import { rim, check, violet, LILAC, DEEP } from '../journeys/parts.mjs';

const K = 0.0028, PICK = 1.0, POUR = 1.35, ALL = 3.7, BACK = 6.75;
const SEG = [['All customers', '4,812'], ['Abandoned cart', '331'], ['Checkout started', '214'], ['Exactly 1 order', '1,514']];
const WHO = [['Priya Sharma', 5], ['+91 98••• ••264', 4], ['+91 98••• ••183', 3]];
export default film({
  tone: 'coral', dur: 8, start: 0.1, still: 5.2, bloom: 1, fov: 24, room: silk('coral'),
  cam: [
    [0, { yaw: -0.2, pitch: 0.08, dist: 3.6, at: [-0.45, 0, 0], open: 0.026, roll: -0.015 }],
    [0.3, { yaw: -0.26, pitch: 0.07, dist: 3.0, at: [-0.6, 0.05, 0.05], open: 0.032, roll: -0.02 }, 1.0],
    [1.4, { yaw: 0.18, pitch: 0.07, dist: 3.45, at: [0.5, 0.0, 0.1], open: 0.03, roll: 0.012 }, 1.6],
    [3.9, { yaw: 0.05, pitch: 0.06, dist: 3.35, at: [0.62, 0.0, 0.1], open: 0.024 }, 1.6],
    [6.55, { yaw: -0.2, pitch: 0.08, dist: 3.6, at: [-0.45, 0, 0], open: 0.026, roll: -0.015 }, 1.4],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t) => prog(t, BACK, BACK + 0.7, E.move);
    const on = (t) => prog(t, PICK, PICK + 0.3) * (1 - home(t));
    const left = st.panel({ w: 430, h: 500, r: 38, k: K, d: 0.05, base: (c) => { text(c, 'Who receives it', 28, 54, 28, { w: 650, track: -0.035 }); }, parts: Object.fromEntries(SEG.map(([n, v], i) => ['s' + i, { x: 20, y: 82 + i * 100, w: 390, h: 88, r: 22, z: i === 1 ? 0.2 : 0.07, d: 0.018, draw: (c, t) => {
      const k = i === 1 ? on(t) : 0; if (k) { c.globalAlpha = k; box(c, 0, 0, 390, 88, 0, '#f7f3ff'); c.globalAlpha = 1; } rim(c, 390, 88, 22, k); check(c, 20, 28, 32, k); text(c, n, 70, 53, 25, { w: 620, track: -0.03, fill: k > 0.5 ? DEEP : '#0b0a10' }); text(c, v, 368, 53, 24, { align: 'right', w: 520, fill: '#6d6878' });
    } }])) });
    const right = st.panel({ w: 500, h: 500, r: 38, k: K, d: 0.05, base: (c, t) => {
      text(c, 'Contacts', 28, 56, 28, { w: 650, track: -0.035 });
      const k = prog(t, POUR + 0.3, POUR + 1.1) * (1 - home(t)); if (k < 1) { c.globalAlpha = 1 - k; box(c, 190, 218, 120, 120, 60, '#f4f1f8'); icon(c, 'users', 224, 252, 52, '#b9b0c8', 1.8); c.globalAlpha = 1; }
      text(c, 'Selected', 28, 462, 24, { fill: '#6d6878' }); const n = Math.round(318 * prog(t, ALL + 0.15, ALL + 1.1) * (1 - home(t))); text(c, `${n}`, 472, 468, 42, { w: 660, align: 'right', track: -0.04, fill: n ? DEEP : '#b9b0c8' });
    }, parts: { all: { x: 282, y: 24, w: 196, h: 54, r: 27, z: 0.18, d: 0.03, bg: '#7430e8', draw: (c) => { violet(c, 196, 54); text(c, 'Select all 318', 98, 35, 22.5, { w: 620, align: 'center', fill: '#fff' }); } } } });
    const rows = WHO.map(([n, v], i) => st.piece({ w: 460, h: 94, r: 24, k: K, d: 0.022, res: 2.8, draw: (c, t) => {
      const k = prog(t, ALL + 0.15 + i * 0.16, ALL + 0.45 + i * 0.16) * (1 - home(t)); rim(c, 460, 94, 24, k); check(c, 18, 31, 32, k);
      if (!i) image(c, art.priya, 66, 17, 60, 60, 30, 0.4); else { c.beginPath(); c.arc(96, 47, 30, 0, 7); c.fillStyle = '#efecf4'; c.fill(); icon(c, 'user', 82, 32, 28, '#a19aae', 2); }
      text(c, n, 142, 56, i ? 23 : 26, { w: i ? 520 : 640, track: -0.02, fill: i ? '#4a4554' : '#0b0a10' }); for (let j = 0; j < 5; j++) { const h = 16 + j * 8; box(c, 362 + j * 16, 70 - h, 11, h, 4, j < v ? '#7430e8' : '#e6e1ee'); }
    } }));
    const f = s.finger({ size: 0.12 });
    return (t, wave) => {
      const g = home(t), press = tapAt(t, ALL);
      s.put(left, { x: -0.68, y: 0.005 * wave(1), ry: 0.1 }); left.open(0.35, { s1: 0.05 * on(t) });
      s.put(right, { x: 0.72, y: 0.005 * wave(1, 1), z: 0.05, ry: -0.06 }); right.open(0.35, { all: -0.03 * press });
      rows.forEach((r, i) => {
        const a = POUR + i * 0.2, go = prog(t, a, a + 0.95, E.move) * (1 - prog(t, BACK + i * 0.05, BACK + 0.7 + i * 0.05, E.move)), arc = Math.sin(go * Math.PI);
        s.put(r, { x: lerp(-0.68, 0.72, go), y: lerp(0.067, (250 - 106 - 47 - i * 104) * K, go) + 0.16 * arc, z: lerp(0.0, 0.1, go) + 0.42 * arc, ry: lerp(0.1, -0.06, go) + 0.35 * arc, rz: -0.06 * arc, s: go > 0.02 ? lerp(0.82, 1, go) : 0 });
      });
      const seen = show(t, 0.25, 1.6, { bounce: 0, dur: 0.55 }) + show(t, 3.0, 4.35, { bounce: 0, dur: 0.55 }), a = left.at(56, 226), b = right.at(396, 54), one = t < 2;
      f.set((one ? -0.68 + a[0] : 0.72 + b[0]) + (1 - clamp(seen)) * 0.35, (one ? a[1] : b[1]) - 0.02 - (1 - clamp(seen)) * 0.35, one ? 0.14 : 0.2, Math.max(tapAt(t, PICK), press), clamp(seen));
    };
  },
});
