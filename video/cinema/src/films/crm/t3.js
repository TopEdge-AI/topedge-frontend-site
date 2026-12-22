/** Lead score: a purchase and a chat each lift Priya higher than the rest, until she earns the star. */
import { film, show, prog, spring, lerp, clamp, E } from '../../kit';
import { ghost } from './parts.mjs';

export default film({
  tone: 'sky', dur: 6, start: 0, still: 3.9,
  cam: [[0, { yaw: 0.16, pitch: 0.08, dist: 4.5 }], [0.4, { yaw: -0.12, pitch: 0.03, dist: 4.3 }, 3], [4.3, { yaw: 0.16, pitch: 0.08, dist: 4.5 }, 1.6]],
  build(s) {
    const bars = s.bars(3, { w: 0.4, gap: 0.08, d: 0.34, color: 0xffffff });
    bars.children[1].material.color.set(s.tone.deep);
    const heads = [ghost(s, { size: 0.34 }), s.person('priya', { size: 0.4 }), ghost(s, { size: 0.34 })];
    const coin = s.coin({ size: 0.32 }), chat = s.tile('whatsapp', { size: 0.32 }), star = s.medal('star', { size: 0.3, bg: '#f2b632', fg: '#ffffff' });
    return (t) => {
      const down = prog(t, 4.95, 5.75, E.move);
      const mid = 0.22 + (0.34 * spring(t, 1.25, 0.8, 0.28) + 0.42 * spring(t, 2.45, 0.8, 0.28)) * (1 - down), h = [0.3, mid, 0.22];
      bars.position.set(0, -0.86, 0.1); bars.set(h);
      heads.forEach((g, i) => s.put(g, { x: (i - 1) * 0.48, y: -0.86 + h[i] + (i === 1 ? 0.2 : 0.17), z: 0.12 }));
      const fly = (g, at, side) => { const k = prog(t, at, at + 0.95, E.move); s.put(g, { x: side * lerp(1.25, 0, k), y: lerp(0.55, -0.72, k * k), z: lerp(0.75, 0.36, k), ry: side * (1 - k) * 2.6, s: k > 0 && k < 1 ? Math.min(1, (1 - k) * 7) : 0 }); };
      fly(coin, 0.35, -1); fly(chat, 1.55, 1);
      const m = show(t, 3.1, 5.25, { dur: 0.8, bounce: 0.34, leave: 0.45 });
      s.put(star, { x: 0.17, y: -0.86 + mid + 0.38 + (1 - clamp(m)) * 0.4, z: 0.26, rz: (1 - m) * 1.2, s: m });
    };
  },
});
