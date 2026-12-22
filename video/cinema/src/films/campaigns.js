/**
 * Campaigns, 12.5 s. A crowd; three step forward; one message reaches all three; then the rupees it earned.
 */
import { film, show, prog, spring, lerp, clamp, text, inr, E } from '../kit';
import { turner, flat } from './campaigns/parts.mjs';

const PICK = [1, 5, 6]; // seats in the 3 x 3 crowd
const SEAT = { 1: 0, 5: 2, 6: 1 }; // who sits there: A, Priya, R
const TO = { 1: 0, 5: 0.56, 6: -0.56 };
export default film({
  tone: 'coral', dur: 12.5, start: 0.85, still: 5.6,
  words: [{ at: 0, to: 2.1, lines: ['One message.', 'The right people.'] }, { at: 7.1, to: 8.7, lines: ['Count rupees,', 'not sends.'] }],
  cam: [[0, { yaw: -0.14, dist: 4.5 }], [2.7, { yaw: 0.1, dist: 4.1 }, 2.4], [8.75, { yaw: -0.14, pitch: 0.1, dist: 4.4 }, 1.6], [11.2, { yaw: -0.14, dist: 4.5 }, 1.2]],
  build(s) {
    let spare = 3;
    const crowd = Array.from({ length: 9 }, (_, i) => turner(s, PICK.includes(i) ? SEAT[i] : spare++, 0.46));
    const chat = s.tile('whatsapp', { size: 0.52, d: 0.11, pad: 0.17 });
    const wire = PICK.map((i) => s.cable([[0, -0.42, 0.06], [TO[i] * 0.35, -0.2, 0.06], [TO[i], 0.28, 0.06]], { r: 0.013, bead: 0.05 }));
    const ticks = PICK.map(() => s.medal('check', { size: 0.2, d: 0.05 }));
    const coins = [0, 1, 2].map(() => s.coin({ size: 0.62 }));
    const sum = s.card({ w: 330, h: 112, r: 56, d: 0.05, draw: (c, t) => text(c, inr(2419 * coinsDown(t)), 165, 79, 64, { w: 600, align: 'center', track: -0.045 }) });
    const LAND = [9.45, 9.85, 10.25], coinsDown = (t) => LAND.reduce((a, l) => a + prog(t, l, l + 0.3), 0);
    return (t) => {
      const out = prog(t, 6.2, 7.0, E.exit);
      crowd.forEach((o, i) => {
        const seat = [((i % 3) - 1) * 0.56, (1 - Math.floor(i / 3)) * 0.56], p = PICK.indexOf(i), a = show(t, 1.95 + i * 0.045, 1e9, { dur: 0.7 });
        if (p < 0) { const g = prog(t, 3.05 + (i % 3) * 0.06, 3.75 + (i % 3) * 0.06, E.move); s.put(o, { x: seat[0], y: seat[1] - g * 0.12, z: 0.05 - g * 0.5, s: a * (1 - g) }); return; }
        const up = prog(t, 2.75, 3.1, E.move), k = prog(t, 3.5, 4.35, E.move), nod = Math.sin(prog(t, 5.15, 5.5, E.linear) * Math.PI);
        s.put(o, { x: lerp(seat[0], TO[i], k), y: lerp(seat[1], 0.42, k) + out * 1.3, z: 0.05 + up * 0.22, s: t < 7.02 ? a * (1 + 0.1 * up + 0.07 * nod) : 0 });
        const m = ticks[p];
        s.put(m, { x: TO[i] + 0.19, y: 0.22 + out * 1.3, z: 0.4, s: spring(t, 5.3, 0.5, 0.35) * (t < 7) });
      });
      const c = show(t, 3.95, 1e9, { bounce: 0.22 }), push = Math.sin(prog(t, 4.45, 4.85, E.linear) * Math.PI);
      s.put(chat, { y: -0.5 - (1 - c) * 0.7 - out * 1.3, z: 0.12, s: c * (1 - 0.08 * push) * (t < 7) });
      wire.forEach((w) => { w.set(prog(t, 4.3, 4.75, E.move) * (1 - prog(t, 5.6, 6.0, E.move))); w.ball(prog(t, 4.6, 5.25, E.move)); });
      const bye = prog(t, 11.6, 12.4, E.move);
      coins.forEach((o, i) => { const f = prog(t, LAND[i] - 0.5, LAND[i], (x) => x * x), n = Math.exp(-Math.max(0, t - LAND[i]) * 7) * Math.sin(Math.max(0, t - LAND[i]) * 22) * 0.05;
        s.put(o, { x: 0.02 * (i - 1), y: lerp(1.5, 0.06 + i * 0.104, f) + bye * 1.4, z: 0.2, rx: flat + 0.42 + (1 - f) * 1.5 + n, s: t > LAND[i] - 0.5 && bye < 1 ? 1 : 0 }); });
      const n = show(t, 8.75, 12.45, { dur: 0.9, leave: 0.7 });
      s.put(sum, { y: -0.4, z: 0.3, rx: (1 - clamp(n)) * -0.9, s: n });
    };
  },
});
