/** One shopper, 12 s. words. Two unknown numbers swing together and turn into one Priya. words. Her order and her chat hang on one line. */
import { film, show, prog, spring, text, lerp, clamp, E, INK } from '../kit';
import { nobody, priyaCard, NUM1, NUM2 } from './crm/parts.mjs';

export default film({
  tone: 'sky', dur: 12, start: 0.85, still: 5.6,
  words: [{ at: 0, to: 2.1, lines: ['Two numbers.', 'One shopper.'] }, { at: 6.5, to: 8.2, lines: ['Her orders', 'and chats, together.'], size: 92 }],
  cam: [[0, { yaw: -0.14 }], [2.4, { yaw: 0.12, dist: 4 }, 2.6], [6.5, { yaw: 0.16, dist: 4.2 }, 0.2], [8.4, { yaw: -0.14 }, 3]],
  build(s) {
    const half = (n) => s.card({ w: 172, h: 226, r: 28, d: 0.035, draw: (c) => { nobody(c, 86, 88, 56); text(c, n, 86, 190, 27, { w: 600, align: 'center', track: -0.02, fill: INK }); } });
    const a = half(NUM1), b = half(NUM2), one = priyaCard(s);
    const her = s.person('priya', { size: 0.62 }), line = s.cable([[0, 0.3, 0.1], [0, 0, 0.1], [0, -0.3, 0.1], [0, -0.62, 0.1]], { r: 0.016 });
    const box = s.parcel({ size: 0.42 }), chat = s.tile('whatsapp', { size: 0.4 });
    const arms = [[-1, 0], [1, -0]].map(([k]) => s.cable([[0, -0.02, 0.1], [k * 0.1, -0.2, 0.1], [k * 0.34, -0.25, 0.1], [k * 0.42, -0.42, 0.1]], { r: 0.016 }));
    line.visible = false;
    return (t, wave) => {
      const ia = show(t, 2.05, 99, { bounce: 0.2 }), ib = show(t, 2.4, 99, { bounce: 0.2 });
      const meet = prog(t, 3.7, 4.55, E.exit), open = spring(t, 4.55, 1.1, 0.22), out = prog(t, 5.8, 6.5, E.exit);
      const on = t < 4.55;
      s.put(a, { x: lerp(-0.4, 0, meet), y: 0.015 * wave(4), z: 0.2 + (1 - ia) * 0.8, ry: (1 - ia) * -1.2 + 0.1 + meet * 1.47, s: on ? ia * 1.04 : 0 });
      s.put(b, { x: lerp(0.4, 0, meet), y: 0.015 * wave(4, 1.4), z: 0.2 + (1 - ib) * 0.8, ry: (1 - ib) * 1.2 - 0.1 - meet * 1.47, s: on ? ib * 1.04 : 0 });
      s.put(one, { y: out * 1.9, z: 0.2, ry: -1.55 * (1 - open) , rz: out * 0.08, s: t >= 4.55 && t < 6.5 ? lerp(0.86, 1.08, clamp(open, 0, 1.1)) : 0 });
      const p = show(t, 8.15, 11.95, { dur: 1, bounce: 0.2, leave: 0.55 }), q = show(t, 9.1, 11.75, { dur: 1, bounce: 0.25, leave: 0.55 }), r = show(t, 9.55, 11.65, { dur: 1, bounce: 0.25, leave: 0.55 });
      s.put(her, { y: 0.32, z: 0.24, ry: (1 - p) * 1.6, s: p * 1.12 });
      arms[0].set(prog(t, 8.8, 9.4, E.move) * (1 - prog(t, 11.2, 11.6, E.move))); arms[1].set(prog(t, 9.2, 9.8, E.move) * (1 - prog(t, 11.1, 11.5, E.move)));
      s.put(box, { x: -0.42, y: -0.46, z: 0.26, ry: 0.45 + (1 - q) * 1.4, rx: 0.16, s: q });
      s.put(chat, { x: 0.42, y: -0.46, z: 0.24, ry: -0.2 - (1 - r) * 1.6, s: r });
    };
  },
});
