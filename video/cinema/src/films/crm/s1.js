/** Two numbers and an email, held like a hand of cards, close up and turn into one Priya. */
import { film, show, prog, spring, text, icon, lerp, clamp, E, INK } from '../../kit';
import { priyaCard, NUM1, NUM2 } from './parts.mjs';

export default film({
  tone: 'sky', dur: 8, start: 1.3, still: 2.1,
  cam: [[0, { yaw: -0.16, dist: 4.4 }], [1.6, { yaw: 0.12, dist: 4 }, 3], [6, { yaw: -0.16, dist: 4.4 }, 1.8]],
  build(s) {
    const it = (mark, label, size) => s.card({ w: 200, h: 270, r: 30, d: 0.028, draw: (c) => { if (s.art[mark]) c.drawImage(s.art[mark], 52, 52, 96, 96); else icon(c, mark, 54, 54, 92, s.tone.deep, 1.7); text(c, label, 100, 218, size, { w: 600, align: 'center', track: -0.02, fill: INK }); } });
    const hand = [it('whatsapp', NUM1, 30), it('whatsapp', NUM2, 30), it('mail', 'priya@•••', 32)], one = priyaCard(s);
    return (t, wave) => {
      const close = prog(t, 2.7, 3.45, E.move), turn = prog(t, 3.35, 3.95, E.exit), open = spring(t, 3.95, 1.1, 0.24), out = prog(t, 6.7, 7.5, E.exit);
      hand.forEach((g, i) => {
        const k = show(t, 0.15 + i * 0.2, 99, { dur: 1, bounce: 0.18 }), f = (i - 1) * (1 - close) * k;
        s.put(g, { x: f * 0.56 + (1 - k) * 0.2, y: -Math.abs(f) * 0.09 - (1 - k) * 1.6 + 0.01 * wave(2), z: 0.12 + (2 - i) * 0.05 * lerp(1, 0.7, close), rz: -f * 0.2, ry: turn * 1.55, s: t < 3.95 ? Math.min(1, k * 4) * 1.06 : 0 });
      });
      s.put(one, { y: out * -2, z: 0.2, ry: -1.55 * (1 - open), rz: out * -0.1, s: t >= 3.95 && out < 1 ? lerp(0.85, 1.12, clamp(open, 0, 1.1)) : 0 });
    };
  },
});
