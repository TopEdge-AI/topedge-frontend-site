/** One press on "Needs help": the rest sinks into the wall and only those chats step forward. */
import { film, prog, spring, tapAt, box, text, icon, lerp, clamp, E } from '../../kit';
import { bubble, REFUND } from './parts.mjs';

export default film({
  tone: 'teal', dur: 6, start: 0.2, still: 3.2,
  cam: [[0, { yaw: -0.13, pitch: 0.05 }], [1.4, { yaw: 0.1, pitch: 0.04, dist: 4.2 }, 2], [4.3, { yaw: -0.13, pitch: 0.05 }, 1.6]],
  build(s) {
    const HOT = [1, 3, 8], chats = Array.from({ length: 9 }, (_, i) => { const hot = HOT.indexOf(i); return { hot, i, o: hot >= 0 ? bubble(s, { color: REFUND, ic: 'life-buoy', w: 112, h: 80, r: 28, tail: -1 })
      : bubble(s, { w: 112, h: 80, r: 28, tail: i % 2 ? 1 : -1, draw: (c) => { box(c, 22, 25, 62, 11, 5.5, '#c9c5d3'); box(c, 22, 45, 40, 11, 5.5, '#dedbe5'); } }) }; });
    const pressed = (t) => prog(t, 1.12, 1.3) * (1 - prog(t, 4.6, 5.1, E.move));
    const key = s.card({ w: 300, h: 84, r: 42, d: 0.09, edge: 0x07403b, glow: 0.3, draw: (c, t) => {
      const k = pressed(t); box(c, 0, 0, 300, 84, 0, '#07403b'); c.globalAlpha = k; box(c, 0, 0, 300, 84, 0, '#e4604a'); c.globalAlpha = 1;
      text(c, 'Needs help', 150, 55, 38, { w: 600, align: 'center', fill: '#fff', track: -0.03 });
    } });
    const f = s.finger();
    return (t, wave) => {
      const press = tapAt(t, 1.12), seen = (prog(t, 0.45, 0.85) - prog(t, 1.5, 2.0, E.move));
      s.put(key, { y: -0.68, z: 0.16 - 0.05 * press });
      f.set(0.36 + (1 - seen) * 0.3, -0.7 - (1 - seen) * 0.2, 0.2 - 0.05 * press, press, seen);
      chats.forEach(({ o, hot, i }) => {
        const x = ((i % 3) - 1) * 0.54, y = 0.68 - Math.floor(i / 3) * 0.42, back = prog(t, 4.5 + i * 0.03, 5.3 + i * 0.03, E.move);
        if (hot < 0) { const k = prog(t, 1.2 + i * 0.035, 1.85 + i * 0.035, E.move) * (1 - back); s.put(o, { x, y, z: 0.1 - 0.9 * k, s: 1 - k }); return; }
        const k = spring(t, 1.55 + hot * 0.1, 0.95, 0.15) * (1 - back);
        s.put(o, { x: lerp(x, (hot - 1) * 0.5, k), y: lerp(y, 0.2, k), z: 0.1 + 0.14 * clamp(k) + 0.12 * hot * Math.sin(clamp(k) * Math.PI), s: 1 });
      });
    };
  },
});
