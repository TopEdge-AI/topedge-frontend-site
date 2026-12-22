/** Three steps: view, cart, checkout. Visitors roll along, and you see exactly which gap they fall into. */
import { film, clamp, lerp } from '../../kit';
import { block } from '../../objects';
import { ghost } from '../crm/parts.mjs';
import { THREE } from '../../kit';

const R = 0.1, W = 0.36, X = [-0.58, 0, 0.58], TOP = [0.12, -0.12, -0.36], V = 0.62;
export default film({
  tone: 'teal', dur: 6, start: 3.4, still: 3.4,
  cam: [[0, { yaw: 0.2, pitch: 0.1, dist: 4.4 }], [0.3, { yaw: 0.02, pitch: 0.07, dist: 4.2 }, 2.7], [3.2, { yaw: 0.2, pitch: 0.1, dist: 4.4 }, 2.7]],
  build(s) {
    ['eye', 'shopping-cart', 'credit-card'].forEach((n, i) => {
      const h = TOP[i] + 0.98, m = new THREE.Mesh(block(W, h, 0.4, 0.03, 0.012), s.std({ color: 0xffffff }));
      m.position.set(X[i], TOP[i] - h / 2, 0.1); m.receiveShadow = true; s.add(m);
      const t = s.tile(n, { size: 0.29, d: 0.012, bg: '#ffffff', pad: 0.12, lw: 2 }); t.position.set(X[i], TOP[i] - 0.24, 0.304);
    });
    // fate: 0 falls in the first gap, 1 in the second, 2 checks out
    const fate = [0, 2, 0, 1, 0, 2], men = ['#0f857c', '#e0533a'].map((bg) => fate.map(() => ghost(s, { size: R * 2, d: 0.07, bg, fg: '#ffffff' })));
    const G = 5;
    const at = (u, k) => { // seconds since it landed
      const x0 = -0.68;
      if (u < 0) return [x0 + V * u * 0.4, TOP[0] + R + 0.5 * G * ((u + 0.5) ** 2 < 0.25 ? 0.25 - (0.5 + u) ** 2 : 0), 1];
      let x = x0 + V * u, y = TOP[0] + R, gone = 1;
      for (let i = 0; i < 2; i++) {
        const edge = X[i] + W / 2, tEdge = (edge - x0) / V;
        if (x <= edge) return [x, y, 1];
        const d = u - tEdge;
        if (k === i) return [edge + 0.11 * (1 - Math.exp(-d * 9)), TOP[i] + R - 0.5 * G * d * d, clamp(1 - (d - 0.55) * 8)];
        const span = (X[i + 1] - W / 2 + 0.1 - edge) / V, q = d / span; // a small hop down to the next step
        if (q < 1) return [x, lerp(TOP[i], TOP[i + 1], q * q) + R + 0.3 * q * (1 - q), 1];
        y = TOP[i + 1] + R;
      }
      gone = clamp((0.72 - x) * 8);
      return [x, y, gone];
    };
    return (t) => fate.forEach((_, i) => {
      const u = ((t - i + 12) % 6) - 0.5, [x, y, k] = at(u, fate[i]);
      const lost = fate[i] < 2 && u > (X[fate[i]] + W / 2 + 0.68) / V + 0.06;
      men.forEach((set, m) => s.put(set[i], { x, y, z: 0.1, rz: -(x + 0.68) / R, s: (m === 1) === lost ? k * clamp((u + 0.5) * 6) : 0 }));
    });
  },
});
