/**
 * Intent detection, 13 s. 0 words. 2.0 three messages in three wordings each turn over into what they mean.
 * 7.9 words. 9.5 the shipping question gets its shipping answer at once.
 */
import { film, show, prog, spring, thread, clamp, lerp, E } from '../kit';
import { bubble, PI } from './intent/parts.mjs';

const SAID = [[2.0, 'kab aayega?', 'truck', 340, 54], [3.8, 'return karna hai', 'undo-2', 380, 46], [5.6, 'kisi se baat karo', 'user', 380, 44]];
export default film({
  tone: 'rose', dur: 13, start: 0.85, still: 11.6,
  words: [{ at: 0, to: 2.1, lines: ['They ask it', 'their own way.'] }, { at: 7.9, to: 9.6, lines: ['No AI tokens', 'spent.'] }],
  cam: [[0, { yaw: -0.14, dist: 4.2 }], [2.9, { yaw: 0.12, dist: 3.9 }, 2.6], [7.9, { yaw: -0.16, dist: 4.0 }, 0.2], [9.7, { yaw: 0.1, dist: 3.6, at: [0, 0.02, 0] }, 2.2], [11.9, { yaw: -0.14, dist: 4.2 }, 1.1]],
  build(s) {
    const items = SAID.map(([at, label, name, w, size], i) => ({ at, i,
      say: bubble(s, { w, h: 150, r: 52, label, size, side: -1 }),
      mean: s.tile(name, { size: 0.5, bg: s.tone.deep, fg: '#ffffff', d: 0.11, pad: 0.24, lw: 2 }) }));
    const phone = s.phone((c, t) => thread(c, t, [
      { at: 9.75, me: true, text: 'bhaiya order kab aayega?' },
      { at: 10.65, title: '#1042 has shipped', text: 'It is due on Saturday.', buttons: ['Track order'] },
    ], { time: '7:41', size: 25 }));
    return (t) => {
      const bye = prog(t, 7.25, 7.9, E.move);
      for (const { at, i, say, mean } of items) {
        const k = show(t, at - 0.1, 1e9, { dur: 0.85, bounce: 0.16 }), turn = prog(t, at + 0.95, at + 1.5, E.camera) * PI, go = prog(t, at + 1.5, at + 2.1, E.camera);
        const live = t > at - 0.1 && t < 8;
        s.put(say, { y: 0.16 + (1 - clamp(k)) * 0.7, z: 0.2, rx: turn, ry: (1 - clamp(k)) * 0.5, s: live && turn < PI / 2 ? clamp(k * 1.5) * 1.06 : 0 });
        s.put(mean, { x: lerp(0, (i - 1) * 0.54, go), y: lerp(0.16, -0.5, go) - bye * 0.0, z: 0.2 - 0.1 * go, rx: turn - PI, ry: bye * 1.2, s: live && turn >= PI / 2 ? lerp(1.15, 0.86, go) * (1 - bye) : 0 });
      }
      const up = show(t, 9.45, 12.95, { dur: 1.05, bounce: 0.1, leave: 0.75 });
      s.put(phone, { y: -0.02 - (1 - up) * 1.9, z: 0.12, ry: -0.08 + (1 - clamp(up)) * 0.6, rx: -0.03, s: up > 0.002 ? 1.12 : 0 });
    };
  },
});
