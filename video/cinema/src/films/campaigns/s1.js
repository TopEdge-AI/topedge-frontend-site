/** Lead scores: shoppers stand as high as they are warm. A bar rises, the cold ones drop out, the warm ones are picked. */
import { film, show, prog, spring, lerp, clamp, THREE, E } from '../../kit';
import { block } from '../../objects';
import { WHO } from './parts.mjs';

const FOLK = [[4, 0.3], [2, 0.92], [0, 0.45], [1, 0.78], [3, 0.18]];
export default film({
  tone: 'coral', dur: 8, start: 0.6, still: 4.6,
  cam: [[0, { yaw: 0.16, dist: 4.5 }], [1.0, { yaw: -0.08, dist: 4.2 }, 3], [6.2, { yaw: 0.16, dist: 4.5 }, 1.6]],
  build(s) {
    const H = 1.05, FLOOR = -0.86;
    const folk = FOLK.map(([w, h], i) => {
      const g = new THREE.Group(), stem = new THREE.Mesh(block(0.24, h * H, 0.2, 0.04, 0.014), s.std({ color: h > 0.6 ? s.tone.deep : 0xf6d9cf }));
      stem.position.y = (h * H) / 2; stem.castShadow = stem.receiveShadow = true; g.add(stem);
      s.person(WHO[w][0], { size: 0.33, bg: WHO[w][1], d: 0.06, parent: g }).position.set(0, h * H + 0.19, 0.03);
      return s.add(g);
    });
    const bar = new THREE.Mesh(block(1.86, 0.045, 0.05, 0.022, 0.01), s.std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.3 })); bar.castShadow = true; s.add(bar);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.062, 32, 20), bar.material); s.add(knob);
    const chats = [1, 3].map(() => s.tile('whatsapp', { size: 0.28, d: 0.07, pad: 0.17 }));
    return (t) => {
      const up = prog(t, 0.9, 2.7, E.move), reset = prog(t, 6.6, 7.5, E.move), y = lerp(FLOOR + 0.02, FLOOR + 0.64 * H, up * (1 - reset));
      s.put(bar, { y, z: 0.32 }); s.put(knob, { x: 0.93, y, z: 0.32 });
      folk.forEach((g, i) => { const h = FOLK[i][1], x = (i - 2) * 0.37;
        if (h > 0.6) return s.put(g, { x, y: FLOOR, z: 0 });
        const at = 1.7 + h * 1.9, d = prog(t, at, at + 0.75, E.move) * (1 - prog(t, 6.7 + i * 0.06, 7.6 + i * 0.06, E.move));
        s.put(g, { x, y: FLOOR - d * 1.5, z: 0, s: 1 - d * 0.999 < 0.01 ? 0 : 1 }); });
      chats.forEach((c, j) => { const i = [1, 3][j], m = show(t, 3.5 + j * 0.3, 6.5, { bounce: 0.3, leave: 0.5 }); s.put(c, { x: (i - 2) * 0.37 + 0.18, y: FLOOR + FOLK[i][1] * H + 0.42, z: 0.24, rz: -0.08, ry: (1 - clamp(m)) * -1.6, s: m }); });
    };
  },
});
