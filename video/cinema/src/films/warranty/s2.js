/** A queue of warranties. The front one waits with an empty seat until a teammate takes it; then the next steps up. */
import { film, show, prog, spring, clamp, lerp, E } from '../../kit';
import { cert, ring, disc } from './parts.mjs';

export default film({
  tone: 'emerald', dur: 8, start: 0.6, still: 3.9,
  cam: [[0, { yaw: 0.26, pitch: 0.12, dist: 4.4 }], [1.4, { yaw: 0.12, pitch: 0.08, dist: 4 }, 2], [5.4, { yaw: 0.26, pitch: 0.12, dist: 4.4 }, 2.2]],
  build(s) {
    // every card shows the same product so the shuffle forward loops
    const cards = [0, 1, 2, 3].map((i) => s.card({ w: 260, h: 290, r: 32, d: 0.03, draw: (c) => { cert(c, 'headphones'); ring(c, 212, 238, 31, '#9a94a3', [9, 8]); } }));
    const who = s.person('A', { size: 0.27, bg: '#128a58' });
    return (t, wave) => {
      const step = spring(t, 5.0, 1.2, 0.06), leave = prog(t, 4.35, 5.5, E.exit);
      cards.forEach((m, i) => {
        const q = i === 0 ? 0 : i - step, a = i === 3 ? clamp(step) : 1; // place in the queue
        s.put(m, { x: q * 0.36 - 0.24 + (i === 0 ? -leave * 2.6 : 0), y: -0.02 + q * 0.13, z: 0.5 - q * 0.42, ry: i === 0 ? leave * 0.5 : 0, s: i === 0 && leave >= 1 ? 0 : a });
      });
      const k = spring(t, 2.2, 1.15, 0.1), f = 1 - k, seat = [(212 - 130) * s.K, (145 - 238) * s.K];
      const snap = t > 3 ? Math.exp(-(t - 3) * 8) * Math.sin((t - 3) * 22) * 0.05 : 0;
      s.put(who, { x: cards[0].position.x + seat[0] + f * 0.9, y: -0.02 + seat[1] - f * 0.95, z: 0.5 + 0.045 + Math.abs(f) * 0.3, ry: cards[0].rotation.y + f * 2.2, s: t > 2.2 && leave < 1 ? 1 + snap : 0 });
    };
  },
});
