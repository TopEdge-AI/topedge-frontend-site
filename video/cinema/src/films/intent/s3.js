/** Everyday questions stay with the bot. Ask for a person, and the table turns to one while the bot rests. */
import { film, prog, spring, clamp, lerp, E, THREE } from '../../kit';
import { bot, bubble, cyl, PI } from './parts.mjs';

export default film({
  tone: 'rose', dur: 8, start: 3.05, still: 5.4,
  cam: [[0, { yaw: 0.0, pitch: 0.17, dist: 4.05 }], [3.6, { yaw: -0.16, pitch: 0.15, dist: 3.8 }, 1.6], [6.1, { yaw: 0.0, pitch: 0.17, dist: 4.05 }, 1.6]],
  build(s) {
    const g = new THREE.Group(); s.stage.add(g);
    const disc = cyl(0.78, 0.09, s.std({ color: 0xffffff })), rim = cyl(0.7, 0.06, s.std({ color: s.tone.deep })); rim.position.y = -0.07; g.add(disc, rim);
    const away = (t) => prog(t, 3.9, 4.6) * (1 - prog(t, 6.8, 7.2));
    const b = bot(s, { size: 0.6, d: 0.24, awake: (t) => 1 - away(t), parent: g });
    const who = s.person('A', { size: 0.62, parent: g, d: 0.08 }), stand = cyl(0.13, 0.04, s.std({ color: 0xffffff })); g.add(stand);
    const one = bubble(s, { w: 270, h: 104, r: 40, label: 'kab aayega?', size: 44, side: -1, tx: -0.2 }), two = bubble(s, { w: 330, h: 104, r: 40, label: 'Talk to a person', size: 41, side: -1, tx: -0.2 });
    return (t) => {
      const a = 0.62 + (prog(t, 3.75, 4.95, E.camera) + prog(t, 6.25, 7.45, E.camera)) * PI, r = 0.4;
      s.put(g, { y: -0.55, z: 0 });
      disc.rotation.y = a;
      const on = (o, ang, y) => { o.position.set(-Math.sin(ang) * r, y, Math.cos(ang) * r); }; // both always face the room
      on(b, a, 0.36); on(who, a + PI, 0.37); stand.position.set(who.position.x, 0.06, who.position.z);
      b.lamp(1 - away(t)); b.rotation.set(0.14 * away(t), 0, 0);
      const h = (t0, t1) => (t < t0 ? 0 : spring(t, t0, 0.75, 0.2)) * (1 - prog(t, t1 - 0.5, t1, E.move));
      const p = h(0.15, 2.6), q = h(2.7, 6.3);
      s.put(one, { x: 0.04, y: 0.55 - (1 - clamp(p)) * 0.2, z: 0.3, s: p }); s.put(two, { x: 0.04, y: 0.55 - (1 - clamp(q)) * 0.2, z: 0.3, s: q });
    };
  },
});
