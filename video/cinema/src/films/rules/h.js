/** Chat rules, 12 s. Words. Chats rain into one heap. Words. The same chats fall in line above the right teammate. */
import { film, show, prog, spring, lerp, clamp, E } from '../../kit';
import { pawn, bubble, COD, REFUND, VIP } from './parts.mjs';

const KIND = [[COD, 'banknote'], [REFUND, 'undo-2'], [VIP, 'crown']];
const HEAP = [[-0.62, 0], [0.33, 0], [-0.14, 0], [0.62, 0], [-0.38, 0], [0.1, 0], [0.22, 1], [-0.5, 1], [0.46, 1], [-0.26, 1], [-0.02, 1], [-0.37, 2], [0.34, 2], [-0.13, 2], [0.11, 2], [0.23, 3], [-0.24, 3], [0.0, 3], [0.1, 4], [-0.12, 4]];
export default film({
  tone: 'teal', dur: 12, start: 0.85, still: 10.4,
  words: [{ at: 0, to: 2.0, lines: ['Every chat', 'at once.'] }, { at: 5.2, to: 6.8, lines: ['Now each one', 'finds its person.'] }],
  cam: [[0, { yaw: -0.16, pitch: 0.06 }], [2.3, { yaw: 0.14, pitch: 0.07, dist: 4.15 }, 2.4], [5.2, { yaw: 0.2, pitch: 0.06, dist: 4.3 }, 0.2], [7.2, { yaw: -0.06, pitch: 0.05, dist: 4.2 }, 2.6], [10.3, { yaw: -0.16, pitch: 0.06 }, 1.5]],
  build(s) {
    const heap = HEAP.map((p, i) => bubble(s, { color: KIND[i % 3][0], ic: KIND[i % 3][1], w: 72, h: 56, r: 19, tail: i % 2 ? 1 : -1 }));
    const team = KIND.map(([c]) => pawn(s, c, { size: 0.92 }));
    const calls = Array.from({ length: 9 }, (_, i) => ({ who: [0, 2, 1, 1, 0, 2, 2, 1, 0][i], at: 7.35 + i * 0.24, i }));
    const seat = [0, 0, 0]; calls.forEach((c) => { c.row = seat[c.who]++; c.o = bubble(s, { color: KIND[c.who][0], ic: KIND[c.who][1], w: 86, h: 62, r: 21, tail: 0 }); });
    return (t, wave) => {
      heap.forEach((o, i) => {
        const [x, row] = HEAP[i], at = 1.95 + i * 0.085, y0 = -0.74 + row * 0.262, r = Math.sin(i * 7.3), fall = clamp((t - at) / 0.42);
        const hop = Math.abs(Math.sin(prog(t, at + 0.42, at + 0.72, E.linear) * Math.PI)) * 0.05, out = prog(t, 4.5 + (19 - i) * 0.012, 4.95 + (19 - i) * 0.012, E.move);
        s.put(o, { x: x + (1 - fall) * r * 0.25, y: lerp(1.75, y0, fall * fall) + hop, z: 0.12 + 0.09 * Math.sin(i * 3.1), rz: r * 0.3 + (1 - fall) * r * 1.4, ry: 0.25 * Math.sin(i * 5.7), s: t > at && t < 5.2 ? 1.05 * (1 - out) : 0 });
      });
      const down = prog(t, 11.15, 11.9, E.move);
      team.forEach((p, i) => {
        const up = spring(t, 6.75 + i * 0.09, 0.95, 0.16);
        s.put(p, { x: (i - 1) * 0.56, y: -0.8 - (1 - up) * 1.1 - down * 1.1, z: 0.12, s: up > 0.003 && down < 1 ? 1 : 0 });
        p.nod(calls.reduce((m, c) => (c.who === i ? Math.max(m, Math.sin(prog(t, c.at + 0.66, c.at + 1.0, E.linear) * Math.PI)) : m), 0));
      });
      calls.forEach(({ o, who, at, row, i }) => {
        const k = prog(t, at, at + 0.85, E.move), x = (who - 1) * 0.56, y = -0.02 + row * 0.33, gone = prog(t, 11.0 + (2 - row) * 0.08, 11.6 + (2 - row) * 0.08, E.move);
        s.put(o, { x: lerp(0, x, E.move(clamp(k * 1.25 - 0.1))), y: lerp(1.5, y, k), z: 0.14 + 0.22 * Math.sin(k * Math.PI), rz: (1 - k) * (i % 2 ? 0.5 : -0.5), s: t > at && gone < 1 ? 1 - gone : 0 });
      });
    };
  },
});
