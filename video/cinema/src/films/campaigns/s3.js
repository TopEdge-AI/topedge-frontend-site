/** What a campaign earned: orders land beside the message, then the message turns over and shows the rupees. */
import { film, prog, spring, lerp, clamp, text, image, box, icon, E } from '../../kit';

export default film({
  tone: 'coral', dur: 8, start: 0.3, still: 5,
  cam: [[0, { yaw: -0.16, pitch: 0.08, dist: 4.5, at: [0, -0.12, 0] }], [1.0, { yaw: 0.1, pitch: 0.06, dist: 4.2, at: [0, -0.12, 0] }, 3], [6.2, { yaw: -0.16, pitch: 0.08, dist: 4.5, at: [0, -0.12, 0] }, 1.6]],
  build(s) {
    const msg = s.card({ w: 250, h: 320, r: 30, d: 0.04, draw: (c) => {
      image(c, s.art.photo, 13, 13, 224, 178, 19, 0.3); box(c, 24, 212, 150, 14, 7, '#0b0a10'); box(c, 24, 238, 196, 11, 5, '#dcd8e2'); c.drawImage(s.art.whatsapp, 24, 262, 40, 40);
    }, back: (c) => { // the slab prints its back upside down for a sideways turn
      box(c, 0, 0, 250, 320, 0, '#fff'); c.translate(250, 320); c.rotate(Math.PI);
      text(c, '₹7,257', 125, 142, 66, { w: 650, align: 'center', track: -0.045 }); text(c, '3 orders', 125, 184, 28, { w: 500, align: 'center', fill: '#6d6a76' });
      c.beginPath(); c.arc(125, 250, 30, 0, 7); c.fillStyle = '#16a45c'; c.fill(); icon(c, 'check', 106, 231, 38, '#fff', 3);
    } });
    const boxes = [0, 1, 2].map(() => s.parcel({ size: 0.44 })), LAND = [1.15, 1.8, 2.45], P = [[0.36, -0.8], [0.84, -0.8], [0.6, -0.475]];
    return (t) => {
      const nod = LAND.reduce((a, l) => a + (t > l ? Math.exp(-(t - l) * 6) * Math.sin((t - l) * 16) : 0), 0);
      const turn = prog(t, 3.1, 4.0, E.move), over = prog(t, 6.5, 7.4, E.move);
      s.put(msg, { x: -0.44, y: 0.02 + nod * 0.02, z: 0.14 + Math.sin(turn * Math.PI) * 0.2, ry: 0.12 + (turn + over) * Math.PI, s: 1 });
      boxes.forEach((o, i) => { const f = prog(t, LAND[i] - 0.55, LAND[i], (x) => x * x), b = t > LAND[i] ? Math.exp(-(t - LAND[i]) * 8) * Math.abs(Math.sin((t - LAND[i]) * 12)) * 0.09 : 0, g = prog(t, 5.9 + i * 0.1, 6.8 + i * 0.1, E.move);
        s.put(o, { x: P[i][0] + g * 1.6, y: lerp(1.5, P[i][1], f) + b, z: 0.12, ry: [-0.2, 0.12, -0.08][i] + (1 - f) * 0.6, s: f > 0 && g < 1 ? 1 : 0 }); });
    };
  },
});
