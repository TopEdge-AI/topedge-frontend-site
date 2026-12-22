/** Profit after fees: one thin slice of the coin stack goes to Meta, what is left is yours. */
import { film, show, prog, lerp, clamp, spring, E } from '../../kit';
import { flat } from './parts.mjs';

export default film({
  tone: 'coral', dur: 6, start: 0.2, still: 3.9,
  cam: [[0, { yaw: -0.16, pitch: 0.2, dist: 4.4, at: [0, -0.16, 0] }], [0.9, { yaw: 0.12, pitch: 0.2, dist: 4.1, at: [0, -0.16, 0] }, 2.4], [4.5, { yaw: -0.16, pitch: 0.2, dist: 4.4, at: [0, -0.16, 0] }, 1.4]],
  build(s) {
    const N = 7, coins = Array.from({ length: N }, () => s.coin({ size: 0.66 }));
    const meta = s.tile('meta', { size: 0.44, d: 0.1 }), tick = s.medal('check', { size: 0.4, d: 0.07 });
    return (t) => {
      const go = prog(t, 0.95, 2.0, E.move), back = prog(t, 4.85, 5.7, (x) => 1 - (1 - x) ** 3);
      coins.forEach((o, i) => {
        const y = -0.86 + i * 0.112, jit = 0.014 * Math.sin(i * 2.4);
        if (i < N - 1) return s.put(o, { x: -0.3 + jit, y, z: 0.2, rx: flat });
        // the top coin arcs over, stands up and goes into Meta's tile; a new one drops back for the loop
        if (t < 3) s.put(o, { x: lerp(-0.3, 0.44, go), y: lerp(y, 0.42, go) + Math.sin(go * Math.PI) * 0.35, z: 0.2, rx: lerp(flat, 0, go), rz: 0, ry: go * 0.0, s: lerp(1, 0.5, go) * (1 - prog(t, 1.85, 2.15, E.exit)) });
        else s.put(o, { x: -0.3, y: lerp(1.5, y, back), z: 0.2, rx: flat, s: t > 4.85 ? 1 : 0 });
      });
      const m = show(t, 0.3, 4.8, { bounce: 0.2, leave: 0.6 }), gulp = Math.sin(prog(t, 1.95, 2.35, E.linear) * Math.PI);
      s.put(meta, { x: 0.44, y: 0.42, z: 0.1, ry: -0.12 + (1 - clamp(m)) * 1.5, s: m * (1 + gulp * 0.14) });
      const k = show(t, 2.55, 4.85, { bounce: 0.3, leave: 0.5 });
      s.put(tick, { x: -0.3, y: 0.16, z: 0.34, ry: (1 - clamp(k)) * -2, s: k });
    };
  },
});
