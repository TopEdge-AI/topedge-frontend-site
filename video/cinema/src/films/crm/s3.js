/**
 * Segment builder, 8 s. The real rule sentence: Number of orders, At least once. Every dot on the wall is a contact.
 * The rule is changed to At least 2 times, the dots that do not fit go dark, and the count settles from 2,290 to 776. Same figures as the Segments page.
 */
import { film, tapAt, show } from '../../kit';
import { silk, field, box, text, icon, INK, VIOLET, MUTE, clamp, lerp, prog, spring, E } from '../../studio';
import { pill, tick } from './parts.mjs';

const K = 0.00262, W = 620, OPEN = 1.0, PICK = 2.45, DONE = 2.6, BACK = 6.8;
export default film({
  tone: 'emerald', dur: 8, start: 0.1, still: 5.2, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: 0.2, pitch: 0.08, dist: 4.65, at: [0, 0, 0], open: 0.026, roll: 0.015 }],
    [0.5, { yaw: 0.3, pitch: 0.14, dist: 3.15, at: [0.12, 0.2, 0.15], open: 0.034, roll: 0.025 }, 1.4],
    [2.7, { yaw: -0.24, pitch: 0.06, dist: 3.7, at: [0, -0.14, 0.05], open: 0.028, roll: -0.015 }, 1.6],
    [4.6, { yaw: -0.1, pitch: 0.04, dist: 4.6, at: [0, 0, 0], open: 0.024, roll: 0 }, 1.8],
    [6.6, { yaw: 0.2, pitch: 0.08, dist: 4.65, at: [0, 0, 0], open: 0.026, roll: 0.015 }, 1.3],
  ],
  build(s) {
    const st = s.studio, two = (t) => prog(t, DONE, DONE + 0.3) * (1 - prog(t, BACK, BACK + 0.5));
    const n = (t) => Math.round(lerp(2290, 776, prog(t, DONE + 0.1, DONE + 1.25, E.move) * (1 - prog(t, BACK, BACK + 0.8, E.move)))).toLocaleString('en-IN');
    const p = st.panel({ w: W, h: 330, r: 40, k: K, d: 0.055, base: (c) => { pill(c, 'IF', 30, 30, { size: 24, kind: 'grey' }); text(c, 'Match all of these rules', 100, 61, 27, { fill: MUTE }); }, parts: {
      a: { x: 28, y: 98, w: W - 56, h: 88, r: 26, z: 0.06, draw: (c) => { field(c, W - 56, 88, { r: 26 }); text(c, 'Number of orders', 28, 55, 32, { w: 620, track: -0.035 }); icon(c, 'chevron-down', W - 112, 30, 30, MUTE, 2.2); } },
      b: { x: 28, y: 204, w: 400, h: 92, r: 26, z: 0.14, draw: (c, t) => { const o = prog(t, OPEN, OPEN + 0.2) * (1 - prog(t, PICK + 0.8, PICK + 1.4)), k = two(t); field(c, 400, 92, { r: 26, on: o }); c.save(); c.beginPath(); c.rect(0, 10, 330, 72); c.clip(); for (const [str, y] of [['At least once', -k], ['At least X times', 1 - k]]) text(c, str, 28, 57 + y * 76, 32, { w: 620, track: -0.035, fill: y ? VIOLET : VIOLET }); c.restore(); icon(c, 'chevron-down', 344, 32, 30, VIOLET, 2.2); } },
      x: { x: 444, y: 204, w: 148, h: 92, r: 26, z: 0.2, draw: (c, t) => { const k = two(t); field(c, 148, 92, { r: 26, on: k }); text(c, k > 0.5 ? '2' : '1', 74, 62, 44, { w: 650, align: 'center', fill: k > 0.5 ? VIOLET : MUTE }); } },
    } });
    // the drop-down
    const OPT = ['At least once', 'Zero times', 'At least X times'];
    const menu = OPT.map((o, i) => st.piece({ w: 400, h: 76, r: 22, k: K, d: 0.022, draw: (c, t) => { const on = i === 2 ? prog(t, PICK - 0.35, PICK - 0.15) : 0; box(c, 0, 0, 400, 76, 0, `rgba(124,58,237,${0.14 * on})`); text(c, o, 28, 48, 29, { w: on > 0.5 || i === 0 ? 640 : 500, fill: on > 0.5 ? '#6326cf' : INK, track: -0.03 }); if (i === 2) tick(c, 344, 24, 28, prog(t, PICK, PICK + 0.2), VIOLET, 0.12); } }));
    // every contact is a dot: 23 x 10 of them stand for 2,290
    const COLS = 23, ROWS = 10, out = Array.from({ length: COLS * ROWS }, (_, i) => ((i * 97) % 230) >= 78);
    const pad = st.panel({ w: W, h: 330, r: 40, k: K, d: 0.055, base: (c, t) => {
      for (let i = 0; i < COLS * ROWS; i++) {
        const x = 40 + (i % COLS) * 24.55, y = 128 + Math.floor(i / COLS) * 19.4, d = DONE + 0.1 + (i % COLS) * 0.035, k = out[i] ? prog(t, d, d + 0.3) * (1 - prog(t, BACK, BACK + 0.6)) : 0, keep = out[i] ? 0 : Math.sin(prog(t, d, d + 0.6, E.linear) * Math.PI);
        c.beginPath(); c.arc(x, y, lerp(6.6, 3.2, k) + keep * 3, 0, 7); c.fillStyle = k > 0.5 ? '#ddd7e6' : VIOLET; c.fill();
      }
      const on = two(t); c.globalAlpha = 1 - on; text(c, 'Purchased at least once', 38, 74, 33, { w: 640, track: -0.04 }); c.globalAlpha = on; text(c, 'Repeat buyers', 38, 74, 33, { w: 640, track: -0.04 }); c.globalAlpha = 1;
    }, parts: { n: { x: W - 200, y: 22, w: 172, h: 78, r: 39, z: 0.2, d: 0.028, bg: '#e3f9ec', draw: (c, t) => text(c, n(t), 86, 54, 42, { w: 660, align: 'center', fill: '#0b7a45', track: -0.04 }) } } });
    const f = s.finger({ size: 0.13 });
    return (t, wave) => {
      s.put(p, { y: 0.47, rx: -0.02, ry: 0.01 * wave(1) }); p.open(0.35 + 0.35 * prog(t, 0.5, 1.5) * (1 - prog(t, 3, 4)), { b: -0.03 * tapAt(t, OPEN) });
      s.put(pad, { y: -0.47, rx: -0.02, ry: 0.01 * wave(1, 1) }); const hit = t > DONE ? prog(t, DONE, DONE + 0.15) * Math.exp(-(t - DONE) * 1.6) : 0; pad.open(0.4, { n: 0.12 * hit });
      menu.forEach((m, i) => { const k = show(t, OPEN + 0.05 + i * 0.06, PICK + 0.55 - i * 0.05, { dur: 0.65, bounce: 0.12, leave: 0.3 }), a = p.at(228, 204 + 92 + 46 + i * 80);
        s.put(m, { x: a[0], y: 0.47 + lerp(p.at(0, 250)[1], a[1], k), z: 0.24 + 0.03 * i, rx: -1.2 * (1 - clamp(k)), s: k > 0.02 ? clamp(k * 2, 0, 1) : 0 }); });
      const seen = show(t, 0.3, PICK + 0.4, { bounce: 0, dur: 0.6 }), g = prog(t, OPEN + 0.35, PICK - 0.25, E.move), a = p.at(372, 250), b = p.at(330, 204 + 92 + 46 + 172);
      f.set(lerp(a[0], b[0], g) + 0.3 * (1 - clamp(seen)), 0.47 + lerp(a[1], b[1], g) - 0.3 * (1 - clamp(seen)), lerp(0.16, 0.33, g), Math.max(tapAt(t, OPEN), tapAt(t, PICK)), clamp(seen));
    };
  },
});
