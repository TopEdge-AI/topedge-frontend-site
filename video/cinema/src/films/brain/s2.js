/** A shopper asks. The line on your policy page lifts off and becomes the answer. */
import { film, show, prog, spring, text, box, clamp, lerp, E } from '../../kit';
import { bubble } from './parts.mjs';

export default film({
  tone: 'violet', dur: 8, start: 0.95, still: 5,
  cam: [[0, { yaw: -0.16, pitch: 0.05, dist: 4.2 }], [2.2, { yaw: 0.12, pitch: 0.05, dist: 3.95 }, 2], [6.0, { yaw: -0.16, pitch: 0.05, dist: 4.2 }, 1.9]],
  build(s) {
    const page = s.card({ w: 200, h: 270, r: 16, d: 0.03, draw: (c) => {
      text(c, 'Exchanges', 20, 44, 31, { w: 650, track: -0.035 });
      for (const [y, w] of [[68, 160], [86, 130], [180, 160], [198, 146], [216, 160], [234, 84]]) box(c, 20, y, w, 10, 5, '#dcd8e2');
      box(c, 16, 110, 168, 54, 12, '#f1ecfa');
    } });
    const line = s.card({ w: 168, h: 54, r: 12, d: 0.03, edge: 0x6d28d9, draw: (c) => text(c, 'Within 7 days', 84, 35, 23, { w: 600, align: 'center', track: -0.02, fill: '#fff' }) });
    const ask = bubble(s, { w: 200, h: 78, r: 30, size: 24.5, label: 'Can I exchange?', side: -1, tx: -0.24 });
    const reply = bubble(s, { w: 204, h: 92, r: 30, side: 1, tx: 0.24, draw: (c, t) => {
      const k = 1 - prog(t, 3.2, 3.5) + prog(t, 5.9, 6.3);
      for (let i = 0; i < 3; i++) { c.globalAlpha = clamp(k); c.beginPath(); c.arc(80 + i * 22, 46 - 5 * Math.max(0, Math.sin(t * 8 - i * 0.9)), 7, 0, 7); c.fillStyle = '#a49cb3'; c.fill(); }
      c.globalAlpha = 1;
    } });
    return (t) => {
      s.put(page, { x: -0.45, y: 0, z: 0.05, ry: 0.12 });
      const q = show(t, 0.15, 7.4, { bounce: 0.18, leave: 0.6 }), r = show(t, 1.35, 6.9, { bounce: 0.18, leave: 0.5 });
      s.put(ask, { x: 0.4, y: 0.32 - (1 - clamp(q)) * 0.25, z: 0.16, ry: -0.08, s: q });
      s.put(reply, { x: 0.4, y: -0.2 - (1 - clamp(r)) * 0.25, z: 0.16, ry: -0.08, s: r });
      const lift = spring(t, 2.05, 0.7, 0.12), go = prog(t, 2.6, 3.6, E.camera), home = prog(t, 5.6, 6.7, E.camera);
      const k = go * (1 - home), up = clamp(lift) * (1 - prog(t, 6.5, 6.9, E.move));
      const arc = Math.sin(k * Math.PI);
      s.put(line, { x: lerp(-0.45, 0.4, k), y: lerp(-0.008, -0.2, k) + arc * 0.12, z: lerp(0.085 + 0.14 * up, 0.215, k) + arc * 0.24, ry: lerp(0.12, -0.08, k), rz: -arc * 0.08, s: 1 + 0.07 * up * (1 - k) + 0.05 * k });
    };
  },
});
