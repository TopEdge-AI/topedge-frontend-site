/** One list, one light per template. The red one steps out, turns over and says why. */
import { film, prog, spring, box, text, icon, clamp, E } from '../../kit';

const ROWS = [['Approved', 'check', '#16a45c'], ['Pending', 'clock', '#e08a12'], ['Rejected', 'x', '#dc3f3f'], ['Draft', 'pencil', '#8d8a98']];
export default film({
  tone: 'sky', dur: 6, start: 0, still: 3,
  cam: [[0, { yaw: -0.13, pitch: 0.05 }], [1.0, { yaw: 0.08, pitch: 0.05, dist: 4.2 }, 1.8], [4.1, { yaw: -0.13, pitch: 0.05 }, 1.8]],
  build(s) {
    const rows = ROWS.map(([label, ic, bg], i) => s.card({ w: 366, h: 92, r: 26, d: 0.035,
      draw: (c) => {
        c.beginPath(); c.arc(48, 46, 28, 0, 7); c.fillStyle = bg; c.fill(); icon(c, ic, 32, 30, 32, '#fff', 3);
        text(c, label, 92, 58, 34, { w: 600, track: -0.03 }); box(c, 272, 40, 66, 12, 6, '#e3e0e9');
      },
      back: i === 2 ? (c) => { box(c, 0, 0, 366, 92, 0, '#dc3f3f'); text(c, 'Wrong category', 183, 59, 38, { w: 600, align: 'center', fill: '#fff', track: -0.03 }); } : undefined }));
    return (t, wave) => {
      const out = spring(t, 0.9, 0.9, 0.14) * (1 - prog(t, 4.55, 5.6, E.move)), flip = spring(t, 1.5, 0.95, 0.16) * (1 - prog(t, 4.1, 5.0, E.move));
      rows.forEach((r, i) => {
        const me = i === 2, away = (i < 2 ? 1 : -1) * 0.05 * out;
        s.put(r, { x: 0, y: 0.66 - i * 0.44 + (me ? 0.03 * out : away) + 0.006 * wave(1, i), z: me ? 0.08 + 0.38 * out : 0.08 - 0.1 * out, rx: me ? -Math.PI * flip : 0, s: me ? 1 - 0.02 * out : 1 - 0.05 * clamp(out) });
      });
    };
  },
});
