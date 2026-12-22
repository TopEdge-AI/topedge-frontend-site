/** Take control: a teammate rolls in and pushes the switch off. The bot rests until they leave. */
import { film, prog, spring, lerp, clamp, E } from '../../kit';
import { bot, bubble, PI } from './parts.mjs';

export default film({
  tone: 'violet', dur: 8, start: 0.6, still: 4.2,
  cam: [[0, { yaw: 0.16, pitch: 0.08, dist: 4.3 }], [1.6, { yaw: -0.12, pitch: 0.06, dist: 4.0 }, 2], [5.9, { yaw: 0.16, pitch: 0.08, dist: 4.3 }, 1.9]],
  build(s) {
    const on = (t) => 1 - prog(t, 1.62, 1.95, E.move) + prog(t, 6.15, 6.5, E.move);
    const b = bot(s, { size: 0.72, d: 0.3, awake: on, look: (t) => prog(t, 1.0, 1.3) * (1 - prog(t, 6.6, 6.9)) });
    const sw = s.toggle({ size: 1.45 }), who = s.person('A', { size: 0.46 });
    const say = bubble(s, { w: 180, h: 88, r: 34, label: 'Hi Priya', size: 36, side: 1, tx: 0 });
    return (t) => {
      const k = clamp(on(t)), K = 1.45, kx = lerp(-0.14, 0.14, k) * K;
      const nod = t > 1.8 && t < 6 ? spring(t, 1.8, 0.9, 0.1) : 1 - (t > 6 ? 0 : 1); // chin drops while it rests
      const low = t < 1.8 ? 0 : t < 6.3 ? clamp(nod) : 1 - spring(t, 6.3, 0.7, 0.2);
      s.put(b, { x: -0.36, y: 0.3 - 0.05 * low, z: 0.02, rx: 0.2 * low, ry: 0.12, rz: 0.05 * low }); b.lamp(k);
      s.put(sw, { x: 0, y: -0.52, z: 0.06 }); sw.set(k);
      // rolls along the switch, pushes the knob left, then steps up beside the bot
      const come = prog(t, 0.75, 1.62, E.camera), push = prog(t, 1.62, 1.95, E.move), up = prog(t, 2.25, 3.0, E.camera), off = prog(t, 5.3, 6.3, E.move);
      const R = 0.23, touch = 0.14 * K + 0.193 + R;
      let x = lerp(1.9, touch, come) - 0.28 * K * push, y = -0.52;
      x = lerp(x, 0.4, up) ; y = lerp(y, 0.12, up) + Math.sin(up * PI) * 0.06;
      x += off * 1.6;
      s.put(who, { x, y, z: 0.24, rz: -(x - 0.4) / R * (1 - 0), s: x > 1.85 ? 0 : 1 });
      const m = (t < 3.05 ? 0 : spring(t, 3.05, 0.7, 0.22)) * (1 - prog(t, 4.8, 5.3, E.move));
      s.put(say, { x: 0.4, y: 0.56 - (1 - clamp(m)) * 0.2, z: 0.24, s: m });
    };
  },
});
