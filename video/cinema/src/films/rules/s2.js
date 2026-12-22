/** A line of chats waits for a teammate. The VIP at the back hops over everyone to the front. */
import { film, prog, spring, box, lerp, clamp, E, THREE } from '../../kit';
import { pawn, bubble, block, VIP } from './parts.mjs';

export default film({
  tone: 'teal', dur: 8, start: 0.4, still: 4,
  cam: [[0, { yaw: 0.2, pitch: 0.1 }], [1.3, { yaw: -0.1, pitch: 0.07, dist: 4.1 }, 2.6], [5.4, { yaw: 0.2, pitch: 0.1 }, 2.2]],
  build(s) {
    const ledge = s.add(new THREE.Mesh(block(2.0, 0.09, 0.6, 0.04, 0.014), s.std({ color: 0xffffff }))); ledge.receiveShadow = true;
    const mate = pawn(s, VIP, { size: 1.18 });
    const plain = [0, 1, 2].map(() => bubble(s, { w: 88, h: 74, r: 25, tail: 1, draw: (c) => { box(c, 18, 23, 50, 10, 5, '#c9c5d3'); box(c, 18, 41, 32, 10, 5, '#dedbe5'); } }));
    const vip = bubble(s, { color: 0xf3b52f, ic: 'crown', w: 100, h: 84, r: 28, tail: 1, d: 0.09 });
    const X = (i) => -0.84 + i * 0.395, Y = -0.29;
    return (t, wave) => {
      s.put(ledge, { y: -0.51, z: 0.12 });
      const jump = prog(t, 1.75, 2.85, E.move), step = prog(t, 2.0, 2.8, E.move), crouch = Math.sin(prog(t, 1.35, 1.8, E.linear) * Math.PI), land = Math.sin(prog(t, 2.8, 3.25, E.linear) * Math.PI);
      const leave = prog(t, 5.4, 6.3, E.move), back = spring(t, 6.55, 1.0, 0.12), nod = Math.sin(prog(t, 2.85, 3.3, E.linear) * Math.PI) + Math.sin(prog(t, 5.9, 6.4, E.linear) * Math.PI);
      s.put(mate, { x: 0.72, y: -0.395, z: 0.12, ry: 0 }); mate.nod(nod);
      // served by the teammate, then a new VIP joins at the back while the line shuffles up
      const again = t > 6.5;
      if (!again) s.put(vip, { x: lerp(lerp(X(0), X(3) - 0.05, jump), 0.66, leave), y: Y + 0.02 + 0.74 * Math.sin(jump * Math.PI) - 0.035 * crouch - 0.02 * land + 0.5 * leave, z: 0.12 + 0.1 * Math.sin(jump * Math.PI) + 0.25 * leave, rz: -0.35 * Math.sin(jump * Math.PI * 2) * 0.6, s: 1 - leave });
      else s.put(vip, { x: X(0) - (1 - back) * 1.1, y: Y + 0.02, z: 0.12, s: back > 0.01 ? 1 : 0 });
      const shuffle = prog(t, 6.0, 6.9, E.move);
      plain.forEach((o, i) => s.put(o, { x: X(i + 1 - step + shuffle), y: Y + 0.03 * Math.sin(prog(t, 2.0 + i * 0.05, 2.7 + i * 0.05, E.linear) * Math.PI) + 0.03 * Math.sin(prog(t, 6.0, 6.9, E.linear) * Math.PI), z: 0.12 }));
    };
  },
});
