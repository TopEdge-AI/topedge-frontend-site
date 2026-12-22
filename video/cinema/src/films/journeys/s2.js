/** A fork in the road: a COD order rolls off to a WhatsApp question, a prepaid one goes straight to the parcel. */
import { film, show, prog, keys, spring, tag, text, clamp, THREE, E } from '../../kit';

export default film({
  tone: 'violet', dur: 8, start: 1.3, still: 1.4,
  cam: [[0, { yaw: -0.12, dist: 4.4 }], [3.9, { yaw: 0.12, dist: 4.4 }, 1.8], [6.7, { yaw: -0.12, dist: 4.4 }, 1.3]],
  build(s) {
    const trunk = s.cable([[0, 1.3, 0], [0, 0.9, 0], [0, 0.5, 0], [0, 0.24, 0]], { r: 0.034, bead: 0.001, color: 0xf4effd });
    const way = (e) => s.cable([[0, 0.24, 0], [e * 0.06, 0.12, 0], [e * 0.28, 0.0, 0], [e * 0.5, -0.12, 0], [e * 0.56, -0.5, 0]], { r: 0.034, bead: 0.001, color: 0xf4effd });
    const L = way(-1), R = way(1); for (const w of [trunk, L, R]) w.set(1);
    const label = (str) => s.card({ w: 230, h: 88, r: 44, d: 0.06, k: 0.0036, draw: (c) => text(c, str, 115, 58, 40, { w: 650, align: 'center', track: -0.03 }) });
    const cod = label('COD'), pre = label('Prepaid'), chat = s.tile('whatsapp', { size: 0.5, d: 0.11, pad: 0.17 }), box = s.parcel({ size: 0.5 });
    const run = (o, rail, t, at) => {
      // down the trunk, a breath at the fork so the label reads, then its own way
      const a = prog(t, at, at + 0.7), b = prog(t, at + 1.15, at + 2.0, E.move), p = rail.at(b);
      s.put(o, { x: p.x, y: b > 0 ? p.y + 0.16 * (1 - prog(b, 0, 0.3, E.move)) : 1.45 - a * 1.05, z: 0.13, rz: -Math.sin(b * Math.PI) * 0.12 * Math.sign(p.x), s: a > 0 && b < 1 ? 1 - prog(b, 0.86, 1, E.exit) : 0 });
    };
    const hit = (t, at) => { const x = t - at; return x > 0 ? Math.exp(-x * 4) * Math.sin(x * 13) : 0; };
    return (t) => {
      run(cod, L, t, 0.4); run(pre, R, t, 3.8);
      const a = hit(t, 2.3), b = hit(t, 5.7);
      s.put(chat, { x: -0.56, y: -0.6, z: 0.1, ry: 0.12, rz: a * 0.16, s: 1 + a * 0.16 });
      const go = prog(t, 6.1, 7.1, E.move), back = prog(t, 7.2, 7.95);
      s.put(box, { x: 0.56 + (go < 1 ? go * 1.9 : 0), y: go < 1 ? -0.6 - 0.05 * b : -0.6 + (1 - back) * 0.12, z: 0.1, ry: -0.35, rx: 0.12, s: go < 1 ? 1 + b * 0.08 : back });
    };
  },
});
