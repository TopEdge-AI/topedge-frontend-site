/** Points on a track: the word in the chat tips the arm, and the chat rolls to the right teammate. */
import { film, prog, spring, keys, lerp, clamp, E, THREE } from '../../kit';
import { pawn, bubble, block, COD, REFUND } from './parts.mjs';

export default film({
  tone: 'teal', dur: 6, start: 4.0, still: 4.2,
  cam: [[0, { yaw: -0.1, pitch: 0.06 }], [0.6, { yaw: 0.1, pitch: 0.05, dist: 4.3 }, 2.2], [3.8, { yaw: -0.1, pitch: 0.06 }, 2]],
  build(s) {
    const arm = new THREE.Group(), bar = new THREE.Mesh(block(0.78, 0.075, 0.26, 0.036, 0.012), s.std({ color: 0xffffff })), pin = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.34, 40), s.std({ color: 0x0b4f49 }));
    pin.rotation.x = Math.PI / 2; arm.add(bar, pin); s.add(arm);
    const cast = [[-1, COD, 'COD', 0.25], [1, REFUND, 'Refund', 2.1]].map(([side, color, label, at]) => ({ side, at, p: pawn(s, color, { size: 0.95 }), b: bubble(s, { color, label, w: 134, h: 74, r: 26, fs: 33, tail: -side }) }));
    return (t, wave) => {
      const tilt = 0.42 * (spring(t, 0.62, 0.55, 0.25) - 2 * spring(t, 2.47, 0.6, 0.22) + prog(t, 4.6, 5.6, E.move));
      s.put(arm, { x: 0, y: 0.32, z: 0.12, rz: tilt });
      for (const { side, at, p, b } of cast) {
        s.put(p, { x: side * 0.52, y: -0.84, z: 0.12 }); p.nod(Math.sin(prog(t, at + 1.28, at + 1.65, E.linear) * Math.PI));
        const u = t - at, fall = clamp(u / 0.42), roll = clamp((u - 0.42) / 0.5), drop = clamp((u - 0.92) / 0.4), gone = prog(t, 5.25, 5.8, E.move);
        // rides along the arm, which slopes down to its own side
        const along = roll * roll, x1 = side * along * 0.64, y1 = 0.54 - along * 0.27;
        const x = u < 0.92 ? x1 : lerp(side * 0.64, side * 0.52, E.move(drop)), y = u < 0.42 ? lerp(1.45, 0.54, fall * fall) : u < 0.92 ? y1 : lerp(0.27, -0.06, drop * drop) + 0.025 * Math.sin(prog(t, at + 1.32, at + 1.6, E.linear) * Math.PI);
        s.put(b, { x, y, z: 0.14, rz: -side * 0.42 * Math.sin(clamp((u - 0.36) / 0.75) * Math.PI), s: u > 0 && gone < 1 ? 1 - gone : 0 });
      }
    };
  },
});
