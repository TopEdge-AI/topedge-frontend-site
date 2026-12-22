/** Orders, chats and campaigns each click into their place on one contact. */
import { film, prog, spring, text, box, lerp, clamp, E } from '../../kit';
import { face } from './parts.mjs';

export default film({
  tone: 'sky', dur: 6, start: 0, still: 3.9,
  cam: [[0, { yaw: -0.12, pitch: 0.06 }], [0.3, { yaw: 0.1, pitch: 0.06, dist: 4.2 }, 3.2], [4.4, { yaw: -0.12, pitch: 0.06 }, 1.5]],
  build(s) {
    const card = s.card({ w: 340, h: 340, r: 38, d: 0.05, draw: (c) => {
      face(c, s.art.priya, 170, 98, 68); text(c, 'Priya', 170, 206, 36, { w: 600, align: 'center', track: -0.035 });
      for (let i = 0; i < 3; i++) box(c, 26 + i * 101, 232, 86, 86, 23, '#e6eaf0');
    } });
    const tiles = [s.tile('shopify', { size: 0.33 }), s.tile('whatsapp', { size: 0.33 }), s.tile('megaphone', { size: 0.33, bg: '#2b74c9', fg: '#fff' })];
    const from = [[-0.75, 1.15], [0, -1.3], [0.75, 1.15]];
    return (t) => {
      let bump = 0;
      tiles.forEach((g, i) => {
        const at = 0.45 + i * 0.75, k = spring(t, at, 0.95, 0.12), out = prog(t, 4.75 + i * 0.13, 5.5 + i * 0.13, E.exit), X = (i - 1) * 0.404, Y = -0.375;
        const v = k * (1 - out), far = 1 - v;
        s.put(g, { x: lerp(X, from[i][0], far), y: lerp(Y, from[i][1] * 1.15, far), z: 0.1 + 0.55 * Math.sin(clamp(far) * Math.PI) + 0.05, rz: far * (i - 1 || 0.6) * 0.8, s: t > at && out < 1 ? 1 : 0 });
        bump += Math.sin(prog(t, at + 0.4, at + 0.85, E.linear) * Math.PI) * 0.03;
      });
      s.put(card, { y: 0.02, z: 0 - bump, rx: -0.02 - bump * 0.8, s: 1.12 / 1.12 });
    };
  },
});
