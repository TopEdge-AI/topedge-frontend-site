/** She comes back to look, leaves again, and the message catches her on the way out. */
import { film, keys, prog, spring, show, clamp, lerp, E } from '../../kit';

export default film({
  tone: 'violet', dur: 8, start: 1.7, still: 5.6,
  cam: [[0, { yaw: 0.14, dist: 4.4 }], [3.6, { yaw: -0.12, dist: 4.1 }, 1.8], [6.4, { yaw: 0.14, dist: 4.4 }, 1.5]],
  build(s) {
    const shirt = s.shirt({ size: 1.25 }), her = s.person('priya', { size: 0.56, d: 0.07 }), chat = s.tile('whatsapp', { size: 0.34, d: 0.08, pad: 0.17 });
    return (t, wave) => {
      s.put(shirt, { x: -0.44, y: 0.04, z: 0.1, ry: 0.14 + 0.05 * wave(1), rz: 0.015 * wave(2) });
      const X = [[0.2, 2.3], [1.2, 0.38], [2.0, 0.38], [2.9, 2.3], [3.0, 2.3], [3.9, 0.38], [4.5, 0.38], [5.2, 0.56], [6.3, 0.56], [7.0, 0.38], [7.25, 0.38], [7.95, 2.3]];
      const x = keys(t, X), v = keys(t + 0.06, X) - keys(t - 0.06, X), caught = show(t, 5.0, 7.1, { bounce: 0.25, leave: 0.4 }), a = prog(t, 5.0, 5.55, E.move);
      s.put(her, { x, y: -0.42, z: 0.45, ry: clamp(v * 3, -0.7, 0.7), rz: clamp(-v * 0.5, -0.12, 0.12) });
      s.put(chat, { x: lerp(-0.3, 0.6, a), y: lerp(0, 0.09, a) + Math.sin(a * Math.PI) * 0.3, z: 0.5, rz: -0.1 * (1 - a), ry: (1 - a) * -1.2, s: caught });
    };
  },
});
