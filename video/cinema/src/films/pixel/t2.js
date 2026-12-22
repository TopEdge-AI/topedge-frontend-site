/** View, cart, checkout: each event glides in and WhatsApp takes it. */
import { film, prog, keys, lerp, clamp, E, THREE } from '../../kit';

export default film({
  tone: 'teal', dur: 6, start: 1.1, still: 1.3,
  cam: [[0, { yaw: 0.12, pitch: 0.05 }], [0.6, { yaw: -0.1, pitch: 0.05, dist: 4.2 }, 2.4], [3.8, { yaw: 0.12, pitch: 0.05 }, 2]],
  build(s) {
    const home = s.tile('whatsapp', { size: 0.74, d: 0.14 });
    const evs = ['eye', 'shopping-cart', 'credit-card'].map((n) => s.tile(n, { size: 0.44, bg: '#0f857c', fg: '#ffffff' }));
    const way = new THREE.CatmullRomCurve3([[-1.7, 0.75, 0.3], [-0.95, 0.72, 0.36], [-0.34, 0.42, 0.42], [0.12, 0.2, 0.6], [0.3, -0.3, 0.22]].map((p) => new THREE.Vector3(...p)));
    return (t) => {
      let gulp = 0;
      evs.forEach((g, i) => {
        const u = (t - i * 2 + 6) % 6, k = keys(u, [[0, 0], [0.95, 0.5], [1.5, 0.52], [2.25, 1]]), p = way.getPoint(clamp(k)), e = u - 2.1;
        s.put(g, { x: p.x, y: p.y, z: p.z, rz: (0.5 - k) * 0.5, ry: (0.5 - k) * 0.9, s: u < 2.25 ? Math.min(1, (1 - k) * 3.2) : 0 });
        if (e > 0) gulp += Math.exp(-e * 5) * Math.sin(e * 15);
      });
      s.put(home, { x: 0.3, y: -0.3, z: 0.1 - gulp * 0.05, rz: -gulp * 0.05, ry: -0.08, s: 1 + gulp * 0.13 });
    };
  },
});
