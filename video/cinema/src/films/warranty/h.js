/**
 * Warranty, 12.5 s. The paper card drifts away. She registers with a WhatsApp code; the record sits with her order.
 */
import { film, show, prog, spring, tapAt, text, box, icon, tag, onPhone, clamp, lerp, E, INK, MUTED } from '../../kit';
import { cert } from './parts.mjs';

const T0 = 6.05;
export default film({
  tone: 'emerald', dur: 12.5, start: 0.85, still: 11.1,
  words: [{ at: 0, to: 2.1, lines: ['Paper warranties', 'get lost.'] }, { at: 4.4, to: 6.0, lines: ['Keep them on', 'WhatsApp.'] }],
  cam: [[0, { yaw: -0.16, dist: 4.4 }], [2.4, { yaw: 0.1, dist: 4.1 }, 1.8], [4.4, { yaw: -0.14, dist: 4 }, 0.1], [6.3, { yaw: 0.1, dist: 3.6, at: [0, -0.04, 0] }, 2.2], [9.3, { yaw: -0.16, dist: 4.4 }, 1.9]],
  build(s) {
    const paper = s.card({ w: 300, h: 250, r: 8, d: 0.006, edge: 0xfff6e2, draw: (c) => {
      box(c, 12, 12, 276, 226, 4, null, '#b9a47c', 2.5); text(c, 'Warranty', 150, 76, 40, { w: 600, align: 'center', fill: '#4f3f1d' });
      icon(c, 'lamp-desk', 114, 98, 72, '#4f3f1d', 1.4); box(c, 50, 196, 200, 9, 4, '#d9c8a2'); 
    } });
    const phone = s.phone((c, t) => {
      box(c, 0, 0, 393, 852, 0, '#ffffff'); box(c, 134, 12, 125, 36, 18, '#000'); box(c, 127, 838, 139, 5, 2.5, '#000');
      c.drawImage(s.art.whatsapp, 152, 108, 90, 90);
      text(c, 'Enter your code', 196, 262, 37, { w: 600, align: 'center', track: -0.035 });
      [4, 8, 2, 6].forEach((d, i) => {
        const at = T0 + 1.25 + i * 0.2, on = t > at, k = spring(t, at, 0.45, 0.3);
        box(c, 30 + i * 86, 312, 74, 92, 18, '#f3f1f6', on ? '#16a45c' : '#dcd8e2', 3);
        if (on) { c.save(); c.translate(67 + i * 86, 376); c.scale(k, k); text(c, String(d), 0, 0, 50, { w: 600, align: 'center' }); c.restore(); }
      });
      const p = tapAt(t, T0 + 2.6); box(c, 30, 446, 332, 78, 39, p > 0.3 ? '#0c6f3d' : '#16a45c'); text(c, 'Register', 196, 496, 31, { w: 600, align: 'center', fill: '#fff' });
    });
    const f = s.finger(), rec = s.card({ w: 280, h: 300, r: 34, d: 0.035, draw: (c) => { cert(c, 'lamp-desk', { w: 280 }); box(c, 0, 166, 280, 134, 0, '#fff'); text(c, 'Order #1042', 140, 206, 32, { w: 600, align: 'center', track: -0.03 }); tag(c, 'Registered', 140, 230, { size: 22, bg: '#dff6e8', fg: '#0c6f3d', align: 'center', dot: '#16a45c' }); } });
    const shield = s.tile('shield-check', { size: 0.42, bg: '#128a58', fg: '#ffffff', d: 0.07 });
    return (t, wave) => {
      const inn = show(t, 2.05, 99, { dur: 0.95, bounce: 0.12 }), g = prog(t, 3.1, 4.4, E.exit);
      s.put(paper, { x: Math.sin(g * 5) * 0.28, y: 0.02 - g * 1.75, z: 0.3 + g * 0.2, rx: -g * 0.9, ry: (1 - inn) * 1.2, rz: -0.05 + Math.sin(g * 6) * 0.45, s: t < 4.4 ? inn * 1.05 : 0 });
      const up = show(t, T0 - 0.1, T0 + 3.75, { dur: 1.05, bounce: 0.1, leave: 0.8 }), press = tapAt(t, T0 + 2.6);
      s.put(phone, { y: -0.02 - (1 - up) * 1.9, z: 0.1 - 0.012 * press, ry: -0.08 + (1 - clamp(up)) * 0.7, rx: -0.03 + 0.012 * press, s: up > 0.002 ? 1.16 : 0 });
      const seen = show(t, T0 + 1.95, T0 + 3.1, { bounce: 0 }), [bx, by, bz] = onPhone(210, 490);
      f.set(bx * 1.16 + (1 - clamp(seen)) * 0.35, phone.position.y + by * 1.16 - (1 - clamp(seen)) * 0.45, 0.1 + bz * 1.16 + 0.03, press, seen);
      const r = show(t, 9.65, 12.4, { dur: 1, bounce: 0.16, leave: 0.6 });
      s.put(rec, { y: -0.04 + 0.012 * wave(3), z: 0.2, ry: (1 - clamp(r)) * -1.5 + 0.06, s: r * 1.08 });
      const h = show(t, 10.25, 12.3, { dur: 0.8, bounce: 0.3, leave: 0.5 });
      s.put(shield, { x: 0.56, y: 0.54, z: 0.42, ry: (1 - clamp(h)) * 2.6 - 0.16, rz: 0.06, s: h });
    };
  },
});
