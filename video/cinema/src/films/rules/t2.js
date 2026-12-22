/** "Talk to human": the bot lifts the whole conversation over to a teammate, nothing lost, and the reply is written there. */
import { film, prog, spring, box, text, lerp, clamp, E, THREE } from '../../kit';
import { pawn, VIP } from './parts.mjs';

export default film({
  tone: 'teal', dur: 6, start: 1.1, still: 3.9,
  cam: [[0, { yaw: 0.12, pitch: 0.05 }], [1.3, { yaw: -0.12, pitch: 0.05, dist: 4.25 }, 2], [4.3, { yaw: 0.12, pitch: 0.05 }, 1.6]],
  build(s) {
    const bot = s.tile('bot', { size: 0.42, bg: '#ffffff', fg: '#0b4f49' }), base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.27, 0.07, 64), s.std({ color: 0xffffff }));
    base.receiveShadow = true; s.add(base);
    const human = pawn(s, VIP, { size: 0.95 });
    const chat = s.card({ w: 246, h: 246, r: 34, d: 0.05, draw: (c, t) => {
      const out = 1 - prog(t, 5.0, 5.5, E.move);
      box(c, 20, 22, 130, 38, 19, '#e6e3ec'); box(c, 116, 70, 110, 38, 19, '#cdebe6');
      const a = spring(t, 0.55, 0.55, 0.25) * out, b = spring(t, 3.1, 0.6, 0.25) * out;
      c.save(); c.translate(20, 170); c.scale(a, a); box(c, 0, -52, 206, 52, 24, '#0b0a10'); text(c, 'Talk to human', 103, -18, 27, { w: 600, align: 'center', fill: '#fff', track: -0.02 }); c.restore();
      c.save(); c.translate(226, 226); c.scale(b, b); box(c, -140, -46, 140, 46, 22, '#0f857c'); box(c, -118, -29, 96, 12, 6, '#fff'); c.restore();
    } });
    return (t, wave) => {
      const go = prog(t, 1.45, 2.55, E.move) * (1 - prog(t, 4.85, 5.75, E.move)), lift = Math.sin(go * Math.PI), nod = Math.sin(prog(t, 2.45, 2.95, E.linear) * Math.PI), shove = Math.sin(prog(t, 1.15, 1.75, E.linear) * Math.PI);
      s.put(base, { x: -0.44, y: -0.835, z: 0.12 });
      s.put(bot, { x: -0.44, y: -0.58 - 0.0 * shove, z: 0.12, ry: 0.1, rz: -0.1 * shove, s: 1 - 0.14 * go });
      s.put(human, { x: 0.44, y: -0.8, z: 0.12 }); human.nod(nod);
      s.put(chat, { x: lerp(-0.27, 0.27, go), y: 0.33 + 0.1 * lift, z: 0.14 + 0.2 * lift, rz: -0.09 * Math.sin(go * Math.PI * 2) + lerp(0.03, -0.03, go), rx: -0.02 });
    };
  },
});
