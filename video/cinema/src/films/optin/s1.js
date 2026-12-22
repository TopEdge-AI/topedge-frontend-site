/** Pulse Drop: the gift opens, a coupon rises, one tap turns it into a WhatsApp chat. */
import { film, show, prog, spring, tapAt, text, clamp, lerp, E } from '../../kit';
import { gift, ticket, coupon } from './parts.mjs';

export default film({
  tone: 'amber', dur: 8, start: 0.5, still: 3.6,
  cam: [[0, { yaw: 0.2, pitch: 0.14, dist: 4.2 }], [1.5, { yaw: -0.1, pitch: 0.08, dist: 4.15, at: [0, -0.06, 0] }, 2.2], [6.0, { yaw: 0.2, pitch: 0.14, dist: 4.2 }, 1.9]],
  build(s) {
    const g = gift(s, { size: 0.86 });
    const c = ticket(s, coupon('10% off', 'WELCOME10'), (x) => { x.fillStyle = '#25b865'; x.fillRect(0, 0, 320, 150); x.drawImage(s.art.whatsapp, 34, 35, 80, 80); text(x, 'Say hi', 132, 94, 52, { w: 600, fill: '#ffffff', track: -0.04 }); }, { k: 0.0036 });
    const f = s.finger({ size: 0.11 });
    return (t, wave) => {
      const shake = Math.sin(prog(t, 0.7, 1.35, E.linear) * Math.PI * 5) * (1 - prog(t, 0.7, 1.35));
      const open = spring(t, 1.3, 1.0, 0.12) * (1 - prog(t, 6.75, 7.5, E.move)), land = Math.sin(prog(t, 7.45, 7.75, E.linear) * Math.PI);
      s.put(g, { y: -0.77, z: 0, rz: shake * 0.035, ry: -0.38 }); g.scale.y = 1 - 0.03 * land;
      g.lid.position.set(0.62 * open, g.h + 0.34 * Math.sin(clamp(open) * Math.PI) - 0.42 * open, -0.12 * open); g.lid.rotation.set(0, 0, -1.12 * open + shake * 0.05);
      const up = spring(t, 1.55, 1.2, 0.14) * (1 - prog(t, 6.1, 6.95, E.move)), p = tapAt(t, 4.0), flip = spring(t, 4.1, 1.0, 0.16) + prog(t, 6.0, 6.6, E.move);
      s.put(c, { y: lerp(-0.5, 0.32, up) + 0.012 * wave(2), z: lerp(0, 0.34, clamp(up * 1.5 - 0.5)) + 0.25 * Math.sin(clamp((t - 4.1) / 0.7) * Math.PI) - 0.02 * p, rx: (t > 6.95 ? 0 : flip) * Math.PI, ry: lerp(-0.38, 0.02, clamp(up)), s: up < 0.02 ? 0 : lerp(0.55, 1, clamp(up)) });
      const h = show(t, 3.1, 4.6, { bounce: 0, leave: 0.45 });
      f.set(0.12 + (1 - clamp(h)) * 0.4, 0.22 - (1 - clamp(h)) * 0.5, 0.37 - 0.03 * p, p, h);
    };
  },
});
