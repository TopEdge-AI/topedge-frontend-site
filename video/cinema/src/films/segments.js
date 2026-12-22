/** The right few, 12 s. words. A crowd stands there; most drop away, three stay and step forward. words. Each of the three gets a WhatsApp. */
import { film, show, prog, spring, lerp, clamp, E } from '../kit';
import { ghost, priya } from './crm/parts.mjs';

export default film({
  tone: 'violet', dur: 12, start: 0.85, still: 5.6,
  words: [{ at: 0, to: 2.1, lines: ["Don't message", 'everyone.'] }, { at: 6.4, to: 8.1, lines: ['Just the few', 'who care.'] }],
  cam: [[0, { yaw: -0.1 }], [2.6, { yaw: 0.12, dist: 4.1 }, 2.8], [6.4, { yaw: 0.16, dist: 4.2 }, 0.2], [8.2, { yaw: -0.1 }, 3]],
  build(s) {
    const pick = { 8: 0, 14: 1, 9: 2 }, who = ['R', 'priya', 'A'], tint = ['#0f857c', '#6d28d9', '#c97a00'], home = [];
    const crowd = Array.from({ length: 24 }, (_, i) => {
      const r = Math.floor(i / 6), q = i % 6;
      home.push([(q - 2.5) * 0.285 + (r % 2 ? 0.03 : -0.03), (1.5 - r) * 0.38 + 0.03 * Math.sin(i * 2.3)]);
      return ghost(s, { size: 0.25, d: 0.04, bg: '#dcd6ea', fg: '#978caf' });
    });
    const few = who.map((w, i) => (i === 1 ? priya : (_, o) => s.person(w, o))(s, { size: 0.46, bg: tint[i] })), chat = who.map(() => s.tile('whatsapp', { size: 0.24, d: 0.06 }));
    return (t, wave) => {
      crowd.forEach((g, i) => {
        const [x, y] = home[i], k = show(t, 2.05 + ((i * 7) % 24) * 0.022, 99, { dur: 0.8, bounce: 0.22 });
        const fall = prog(t, 3.75 + ((i * 11) % 24) * 0.035, 4.5 + ((i * 11) % 24) * 0.035, E.exit), hit = pick[i] !== undefined;
        s.put(g, { x, y: y - (hit ? 0 : fall * 2), z: 0.12 + (hit ? 0 : 0.25 * fall), rz: hit ? 0 : fall * (i % 2 ? 1 : -1), ry: hit ? prog(t, 3.3, 3.55, E.exit) * 1.55 : 0, s: (hit ? t > 3.55 : fall >= 1) ? 0 : k });
      });
      few.forEach((g, i) => {
        const [x, y] = home[+Object.keys(pick).find((k) => pick[k] === i)], turn = spring(t, 3.55, 0.8, 0.2), go = spring(t, 4.7 + i * 0.1, 1.1, 0.16), X = (i - 1) * 0.5;
        if (t < 7) { const out = prog(t, 5.85, 6.4, E.exit); s.put(g, { x: lerp(x, X, go), y: lerp(y, 0, go) + 0.0 + out * 1.7, z: lerp(0.12, 0.35, go), ry: -1.55 * (1 - turn), s: t < 3.55 || out >= 1 ? 0 : lerp(0.55, 1, go) }); chat[i].visible = false; return; }
        const k = show(t, 8.05 + i * 0.14, 11.95 - i * 0.05, { dur: 1, bounce: 0.18, leave: 0.55 }), m = show(t, 9.15 + i * 0.38, 11.5, { dur: 0.75, bounce: 0.34, leave: 0.4 });
        const nod = spring(t, 9.35 + i * 0.38, 0.5, 0.5) - prog(t, 9.35 + i * 0.38, 9.4 + i * 0.38);
        s.put(g, { x: X, y: -0.04 + nod * 0.03, z: 0.25, ry: (1 - k) * -1.6, s: k });
        s.put(chat[i], { x: X + 0.15, y: 0.21 + (1 - clamp(m)) * 0.7, z: 0.42, rz: (1 - m) * 0.5, s: m });
      });
    };
  },
});
