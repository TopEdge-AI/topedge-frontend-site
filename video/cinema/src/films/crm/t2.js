/** One audience feeds campaigns and journeys: two cables, shoppers run straight through. */
import { film, prog, spring, lerp, clamp, E } from '../../kit';
import { ghost, nobody, face } from './parts.mjs';

export default film({
  tone: 'sky', dur: 6, start: 1.2, still: 3.05,
  cam: [[0, { yaw: 0.14, pitch: 0.05 }], [0.6, { yaw: -0.1, pitch: 0.05, dist: 4.2 }, 2.6], [4.2, { yaw: 0.14, pitch: 0.05 }, 1.7]],
  build(s) {
    const group = s.card({ w: 200, h: 200, r: 52, d: 0.09, k: 0.0032, draw: (c) => { nobody(c, 62, 104, 38, '#cfdcec', '#7d97b8'); nobody(c, 138, 104, 38, '#cfdcec', '#7d97b8'); c.beginPath(); c.arc(100, 100, 52, 0, 7); c.fillStyle = '#fff'; c.fill(); face(c, s.art.priya, 100, 100, 46); } });
    const ends = [s.tile('megaphone', { size: 0.5, bg: '#2b74c9', fg: '#fff' }), s.tile('workflow', { size: 0.5, bg: '#2b74c9', fg: '#fff' })];
    const wires = [1, -1].map((k) => s.cable([[-0.4, 0, 0.06], [-0.02, 0.0 + 0.02 * k, 0.07], [0.12, 0.4 * k, 0.07], [0.5, 0.42 * k, 0.06]], { r: 0.02, color: 0xffffff }));
    const riders = Array.from({ length: 6 }, () => ghost(s, { size: 0.17, d: 0.04, bg: '#ffffff', fg: '#2b74c9' }));
    return (t) => {
      const back = prog(t, 5.05, 5.75, E.move);
      wires.forEach((w, i) => w.set(prog(t, 0.35 + i * 0.12, 1.15 + i * 0.12, E.move) * (1 - back)));
      const hits = [0, 0];
      riders.forEach((g, i) => {
        const w = i % 2, at = 1.35 + i * 0.36, k = prog(t, at, at + 1.15, E.move), p = wires[w].at(0.3 + 0.62 * k), end = t - at - 1.0;
        s.put(g, { x: p.x, y: p.y, z: p.z + 0.09, s: k > 0 && k < 1 ? Math.min(1, k * 6, (1 - k) * 9) : 0 });
        if (end > 0) hits[w] += Math.exp(-end * 7) * Math.sin(end * 16);
      });
      s.put(group, { x: -0.44, z: 0.1, ry: 0.1 });
      ends.forEach((g, i) => { const y = i ? -0.42 : 0.42; s.put(g, { x: 0.48, y, z: 0.12, rz: hits[i] * 0.16, ry: -0.1, s: 1 + hits[i] * 0.12 }); });
    };
  },
});
