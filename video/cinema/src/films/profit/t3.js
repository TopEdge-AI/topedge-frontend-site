/** A parcel reaches the door, the door shuts, the parcel comes back and money falls out of the trip. */
import { film, prog, spring, lerp, clamp, E, THREE } from '../../kit';

export default film({
  tone: 'emerald', dur: 6, start: 0.5, still: 4.0,
  cam: [[0, { yaw: -0.12, pitch: 0.08, dist: 4.4 }], [1.2, { yaw: 0.1, pitch: 0.08, dist: 4.2 }, 2.2], [4.4, { yaw: -0.12, pitch: 0.08, dist: 4.4 }, 1.5]],
  build(s) {
    const house = new THREE.Group(), mk = (w, h, d, color, p = house) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), s.std({ color })); m.receiveShadow = true; s.add(m, p); return m; };
    s.stage.add(house);
    const W = 0.62, H = 1.3;
    mk(W + 0.16, 0.08, 0.16, 0xffffff).position.y = H / 2 + 0.04;
    for (const x of [-1, 1]) mk(0.08, H, 0.16, 0xffffff).position.x = x * (W / 2 + 0.04);
    mk(W, H, 0.02, 0x0a3a26).position.z = -0.07;
    const leaf = new THREE.Group(); leaf.position.set(W / 2, 0, 0.03); house.add(leaf);
    mk(W, H, 0.05, 0x128a58, leaf).position.x = -W / 2;
    for (const y of [0.32, -0.3]) mk(W * 0.68, 0.44, 0.02, 0x1fa06a, leaf).position.set(-W / 2, y, 0.03);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.042, 28, 18), s.std({ color: 0xf2b632 })); knob.position.set(-W + 0.09, -0.02, 0.08); s.add(knob, leaf);
    const parcel = s.parcel({ size: 0.56 }), coins = [0, 1].map(() => s.coin({ size: 0.27 }));
    return (t, wave) => {
      const open = prog(t, 0.45, 1.15, E.move) * (1 - prog(t, 2.0, 2.3, E.exit)), slam = t > 2.3 ? Math.exp(-(t - 2.3) * 7) * Math.sin((t - 2.3) * 34) : 0;
      s.put(house, { x: 0.4, y: 0.12, z: -0.05 + slam * 0.012, ry: -0.24 });
      leaf.rotation.y = open * 1.25 + slam * 0.02;
      const go = prog(t, 0.6, 1.75, E.move), back = prog(t, 2.35, 3.5, E.move);
      const at = go - back, x = lerp(-0.46, 0.12, at), jolt = t > 2.3 ? Math.exp(-(t - 2.3) * 5) * Math.sin((t - 2.3) * 16) : 0;
      s.put(parcel, { x, y: -0.36 + 0.035 * Math.abs(Math.sin(at * Math.PI * 3)), z: 0.4, rx: 0.1, ry: 0.35 - 0.2 * at, rz: jolt * 0.06 - 0.05 * Math.sin(back * Math.PI) });
      coins.forEach((c, i) => {
        const a = 2.75 + i * 0.5, k = t - a, up = k * 1.45 - 1.05 * k * k;
        s.put(c, { x: lerp(-0.02, -0.3, i) + k * 0.12 * (i ? -1 : 1), y: -0.12 + up, z: 0.66, ry: k * 3.2, rz: 0.2, s: k > 0 && k < 2.1 ? clamp(k * 6) : 0 });
      });
    };
  },
});
