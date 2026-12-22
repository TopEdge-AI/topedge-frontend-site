/** A turntable with two seats. A teammate comes round to the front and the bot goes to sleep behind them, until Release. */
import { film, prog, spring, box, icon, lerp, clamp, E, THREE } from '../../kit';
import { pawn, bubble, VIP } from './parts.mjs';

export default film({
  tone: 'teal', dur: 8, start: 0.6, still: 4.2,
  cam: [[0, { yaw: -0.1, pitch: 0.2, at: [0, -0.06, 0] }], [1.5, { yaw: 0.12, pitch: 0.16, dist: 4.1, at: [0, -0.06, 0] }, 2.4], [5.2, { yaw: -0.1, pitch: 0.2, at: [0, -0.06, 0] }, 2.2]],
  build(s) {
    const table = new THREE.Group(), white = s.std({ color: 0xffffff });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.09, 96), white), foot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.56, 0.08, 72), s.std({ color: 0x0f857c })); foot.position.y = -0.085;
    disc.receiveShadow = foot.receiveShadow = true; table.add(disc, foot); s.add(table);
    const human = pawn(s, VIP, { size: 1.25 });
    const nap = (t) => prog(t, 1.9, 2.5, E.move) * (1 - prog(t, 5.75, 6.35, E.move));
    const bot = s.card({ w: 200, h: 200, r: 54, d: 0.12, k: 0.0025, draw: (c, t) => {
      const k = nap(t); c.globalAlpha = k; box(c, 0, 0, 200, 200, 0, '#c4d2d0'); c.globalAlpha = 1 - k; icon(c, 'bot', 38, 34, 124, '#0f857c', 2);
      c.globalAlpha = k; box(c, 62, 58, 26, 84, 9, '#5c7b77'); box(c, 112, 58, 26, 84, 9, '#5c7b77'); c.globalAlpha = 1;
    } });
    const say = bubble(s, { w: 190, h: 88, r: 32, tail: 0, d: 0.06, draw: (c, t) => {
      const mine = t > 2.2 && t < 6.1;
      if (mine) { box(c, 0, 0, 190, 88, 0, '#0f857c'); const k = prog(t, 2.9, 3.7), j = prog(t, 3.4, 4.1); box(c, 28, 26, 134 * k, 13, 6.5, k > 0.05 ? '#fff' : null); box(c, 28, 50, 86 * j, 13, 6.5, j > 0.08 ? '#bfe6e0' : null); } else
        for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(63 + i * 32, 44 - 6 * Math.max(0, Math.sin((t * 1.0 - i * 0.14) * Math.PI * 2)), 10, 0, 7); c.fillStyle = '#8fa9a6'; c.fill(); }
    } });
    say.children[1].material = say.children[1].material.clone();
    const dark = new THREE.Color(VIP), light = new THREE.Color(0xffffff);
    return (t, wave) => {
      const a = Math.PI * (prog(t, 1.35, 2.55, E.move) + prog(t, 5.2, 6.4, E.move)), R = 0.4, zc = -0.02;
      s.put(table, { y: -0.72, z: zc, ry: a });
      s.put(bot, { x: Math.sin(a) * R, y: -0.42 - 0.02 * nap(t), z: zc + Math.cos(a) * R, rx: 0.12 * nap(t), s: 1 });
      s.put(human, { x: -Math.sin(a) * R, y: -0.675, z: zc - Math.cos(a) * R });
      const front = a < 0.01 || a > Math.PI * 1.99, mid = t > 2.2 && t < 6.1;
      const k = (1 - prog(t, 1.15, 1.6, E.move)) + spring(t, 2.5, 0.75, 0.2) * (1 - prog(t, 5.0, 5.45, E.move)) + spring(t, 6.4, 0.75, 0.2);
      const m = say.children[1].material; m.color.copy(mid ? dark : light).multiplyScalar(0.8); m.emissive.copy(mid ? dark : light);
      s.put(say, { x: 0, y: (mid ? 0.42 : 0.12) , z: 0.36, s: k });
    };
  },
});
