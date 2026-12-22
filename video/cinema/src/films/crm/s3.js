/** A line draws itself around the shoppers you want. The rest step back; the group goes to the campaign. */
import { film, show, prog, spring, lerp, clamp, E, THREE } from '../../kit';
import { ghost } from './parts.mjs';

export default film({
  tone: 'sky', dur: 8, start: 0.5, still: 3.2,
  cam: [[0, { yaw: 0.1, pitch: 0.05, dist: 4.4 }], [1.2, { yaw: -0.12, pitch: 0.05, dist: 4.1 }, 2.8], [5.8, { yaw: 0.1, pitch: 0.05, dist: 4.4 }, 2]],
  build(s) {
    const inn = [[-0.2, 0.22], [0.2, 0.2], [-0.21, -0.19], [0.19, -0.21]], far = [[-0.72, 0.58], [0.0, 0.72], [0.7, 0.56], [-0.8, 0.02], [0.8, -0.05], [-0.68, -0.6], [0.02, -0.74], [0.7, -0.62]];
    const club = new THREE.Group(); s.stage.add(club);
    const people = inn.map((_, i) => i === 1 ? s.person('priya', { size: 0.33, parent: club }) : ghost(s, { size: 0.33, parent: club, bg: '#2b74c9', fg: '#cfe2fa' }));
    const rest = far.map(() => ghost(s, { size: 0.29 }));
    const N = 16, ring = s.cable(Array.from({ length: N + 1 }, (_, i) => { const a = 1.9 - (i / N) * Math.PI * 2.02; return [Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0.13]; }), { r: 0.018, color: 0xffffff, parent: club });
    const horn = s.tile('megaphone', { size: 0.5, bg: '#2b74c9', fg: '#fff' });
    return (t, wave) => {
      const draw = prog(t, 1.0, 2.2, E.move), back = prog(t, 6.5, 7.5, E.move), go = spring(t, 3.7, 1.1, 0.12) * (1 - prog(t, 6.2, 7.1, E.move));
      ring.set(draw * (1 - prog(t, 6.3, 7.2, E.move)));
      people.forEach((g, i) => { const hop = Math.sin(prog(t, 2.2 + i * 0.07, 2.65 + i * 0.07, E.linear) * Math.PI); s.put(g, { x: inn[i][0], y: inn[i][1], z: 0.1 + hop * 0.14 }); });
      club.position.set(-0.42 * go, 0, 0.12 * go); club.scale.setScalar(1 - 0.06 * go);
      rest.forEach((g, i) => { const k = prog(t, 2.5 + i * 0.05, 3.3 + i * 0.05, E.move) * (1 - back), [x, y] = far[i]; s.put(g, { x: x * (1 + 0.25 * k), y: y * (1 + 0.2 * k), z: 0.1 - 0.3 * k, s: 1 - k }); });
      const h = show(t, 4.0, 6.7, { dur: 0.95, bounce: 0.2, leave: 0.6 }), nod = clamp(t - 4.9, 0, 9), ripple = Math.exp(-nod * 4) * Math.sin(nod * 15);
      s.put(horn, { x: 0.52 + (1 - clamp(h)) * 0.6, y: 0, z: 0.22, ry: -0.15 + (1 - h) * 1.5, rz: -0.12 * ripple, s: h });
    };
  },
});
