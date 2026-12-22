/**
 * AI Brain, 13 s. 0 words. 2.1 your key goes in and turns; the block swings round and it is awake.
 * 4.9 it answers a shopper from the store. 8.0 words. 9.6 a person arrives, the AI steps back and rests.
 */
import { film, show, prog, spring, thread, lerp, clamp, E } from '../../kit';
import { key, keyhole, bot, bubble, PI } from './parts.mjs';

export default film({
  tone: 'violet', dur: 13, start: 0.85, still: 7.4,
  words: [{ at: 0, to: 2.1, lines: ['Your own key.', 'Your own AI.'] }, { at: 8.0, to: 9.7, lines: ['It steps back', 'when you step in.'] }],
  cam: [[0, { yaw: -0.06, dist: 4.1, pitch: 0.1 }], [3.9, { yaw: 0.1, dist: 3.7 }, 1.6], [8.0, { yaw: 0.14, dist: 4.2, pitch: 0.07 }, 0.2], [10.2, { yaw: -0.06, dist: 4.1, pitch: 0.1 }, 1.8]],
  build(s) {
    const rest = (t) => prog(t, 11.0, 11.4, E.move);
    const b = bot(s, { size: 0.74, d: 0.38, awake: (t) => prog(t, 4.0, 4.35) * (1 - rest(t)), look: (t) => prog(t, 10.4, 10.7, E.move) });
    const lock = keyhole(s, { size: 0.2 }); b.add(lock); lock.rotation.y = PI; lock.position.z = -0.2;
    const arm = key(s, { parent: b });
    const phone = s.phone((c, t) => thread(c, t, [
      { at: 5.15, me: true, text: 'Is the Sky Linen Shirt in stock in M?' },
      { at: 6.4, typing: 0.65, photo: s.art.photo, title: 'Yes, M is in stock', text: 'It is ₹2,419.' },
    ], { time: '9:12', size: 24 }));
    const who = s.person('A', { size: 0.62, bg: s.tone.deep });
    const says = bubble(s, { w: 240, h: 100, label: 'Hi Priya', size: 44, side: -1, tx: -0.02 });
    return (t) => {
      const one = t < 7, a = one ? show(t, 1.95, 5.0, { dur: 1, bounce: 0.14, leave: 0.7 }) : show(t, 9.6, 12.85, { dur: 0.9, leave: 0.55 });
      const spin = prog(t, 3.35, 4.45, E.camera), back = prog(t, 10.35, 11.3, E.camera);
      if (one) s.put(b, { x: lerp(-0.24, 0, spin), y: -0.06, z: 0.15, ry: lerp(PI + 0.88, 2 * PI + 0.02, spin) - (1 - clamp(a)) * 0.6, rx: 0.02, s: a * 1.14 });
      else s.put(b, { x: lerp(0, -0.46, back), y: lerp(0.0, 0.03, back), z: lerp(0.3, -0.45, back), ry: lerp(0, 0.3, back), s: a * lerp(1.1, 0.78, back) });
      b.lamp(t < 7 ? prog(t, 4.0, 4.3) : 1 - rest(t));
      const go = prog(t, 2.15, 2.85, E.camera), turn = spring(t, 2.92, 0.5, 0.12) * PI / 2;
      arm.visible = one; lock.visible = one;
      arm.rotation.set(0, PI / 2 + PI, 0); arm.rotation.order = 'YXZ'; arm.rotation.x = 0;
      arm.position.set(0, 0, -0.245 - (1 - go) * 0.62);
      arm.rotation.set(turn, -PI / 2, 0, 'YXZ'); lock.rotation.z = turn;
      const up = show(t, 4.85, 8.0, { dur: 1.05, bounce: 0.1, leave: 0.75 });
      s.put(phone, { y: -0.02 - (1 - up) * 1.9, z: 0.12, ry: -0.1 + (1 - clamp(up)) * 0.6, rx: -0.03, s: up > 0.002 ? 1.12 : 0 });
      const p = show(t, 10.2, 12.75, { dur: 0.95, bounce: 0.12, leave: 0.6 });
      s.put(who, { x: 0.27 + (1 - clamp(p)) * 0.9, y: -0.16, z: 0.42, ry: -0.05, rz: -(1 - clamp(p)) * 1.6, s: clamp(p * 1.6) * 1.05 });
      const m = show(t, 11.35, 12.65, { bounce: 0.24, leave: 0.4 });
      s.put(says, { x: 0.32, y: 0.42 - (1 - clamp(m)) * 0.2, z: 0.5, s: m });
    };
  },
});
