/** Priya adds to cart: her intent grows, she climbs past the others, and the message goes to her first. */
import { film, show, prog, spring, lerp, clamp, box, text, image, E } from '../../kit';
import { WHO } from './parts.mjs';

export default film({
  tone: 'coral', dur: 6, start: 0.1, still: 3.7,
  cam: [[0, { yaw: -0.14, dist: 4.4 }], [1.2, { yaw: 0.12, dist: 4.2 }, 2.4], [4.5, { yaw: -0.14, dist: 4.4 }, 1.4]],
  build(s) {
    const hot = (t) => prog(t, 1.25, 1.95, E.move) * (1 - prog(t, 4.9, 5.6, E.move));
    const row = (who, bg, len, me) => s.card({ w: 350, h: 112, r: 30, d: 0.04, draw: (c, t) => {
      c.beginPath(); c.arc(58, 56, 37, 0, 7); c.fillStyle = bg; c.fill();
      if (me) { c.save(); c.clip(); c.drawImage(s.art.priya, 17, 15, 82, 82); c.restore(); } else text(c, who, 58, 70, 38, { w: 600, align: 'center', fill: '#fff' });
      const k = me ? lerp(len, 0.84, hot(t)) : len;
      box(c, 116, 43, 208, 26, 13, '#f1ece9'); box(c, 116, 43, 208 * k, 26, 13, me ? s.tone.deep : '#d9b3a6');
    } });
    const rows = [row('R', WHO[1][1], 0.62), row('A', WHO[0][1], 0.45), row('', '#ddd', 0.24, true)];
    const cart = s.tile('shopping-cart', { size: 0.34, d: 0.08 }), chat = s.tile('whatsapp', { size: 0.34, d: 0.08, pad: 0.17 });
    const Y = [0.52, 0, -0.52];
    return (t) => {
      const back = prog(t, 5.0, 5.8, E.move), a = spring(t, 1.95, 0.7, 0.12) * (1 - back), b = spring(t, 2.35, 0.7, 0.12) * (1 - back);
      const move = Math.sin(prog(t, 1.85, 3.0, E.linear) * Math.PI);
      s.put(rows[2], { y: Y[2] + 0.52 * (a + b), z: 0.1 + 0.2 * Math.max(move, Math.sin(back * Math.PI)), ry: 0, s: 1 + 0.04 * clamp(b) });
      s.put(rows[1], { y: Y[1] - 0.52 * a, z: 0.08, s: 1 }); s.put(rows[0], { y: Y[0] - 0.52 * b, z: 0.08, s: 1 });
      const c = show(t, 0.45, 1.95, { bounce: 0.3, leave: 0.35 }), into = prog(t, 1.0, 1.3, E.exit);
      s.put(cart, { x: lerp(0.6, 0.3, into), y: -0.52 + lerp(0.24, 0.02, into), z: lerp(0.4, 0.2, into), rz: 0.1, s: c * (1 - into * 0.7) * (t < 1.32) });
      const m = show(t, 3.1, 4.85, { bounce: 0.28, leave: 0.5 });
      s.put(chat, { x: 0.62, y: 0.62 + (1 - clamp(m)) * 0.2, z: 0.4, rz: -0.08, ry: (1 - clamp(m)) * 1.6, s: m });
    };
  },
});
