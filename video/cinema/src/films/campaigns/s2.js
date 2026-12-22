/** The gate: a draft is stopped at the barrier; the approved template drives through. */
import { film, prog, spring, lerp, clamp, keys, tag, image, box, THREE, E } from '../../kit';
import { block } from '../../objects';

export default film({
  tone: 'coral', dur: 8, start: 1.2, still: 5.45,
  cam: [[0, { yaw: 0.2, pitch: 0.06, dist: 4.5 }], [3.0, { yaw: -0.05, pitch: 0.06, dist: 4.3 }, 2.2], [6.3, { yaw: 0.2, pitch: 0.06, dist: 4.5 }, 1.5]],
  build(s) {
    const tpl = (ok) => s.card({ w: 200, h: 236, r: 24, d: 0.04, draw: (c) => {
      image(c, s.art.photo, 11, 11, 178, 116, 15, 0.3); box(c, 20, 142, 120, 12, 6, '#0b0a10'); box(c, 20, 162, 152, 9, 4, '#dcd8e2');
      if (ok) tag(c, 'Approved', 18, 184, { size: 20, bg: '#dff6e8', fg: '#0c6f3d', dot: '#16a45c' }); else tag(c, 'Draft', 18, 184, { size: 20, bg: '#ece9ef', fg: '#5b5766', dot: '#8f8a99' });
    } });
    const draft = tpl(false), good = tpl(true);
    const post = new THREE.Mesh(block(0.2, 1.0, 0.22, 0.05, 0.014), s.std({ color: 0xffffff })); s.add(post);
    const arm = new THREE.Group();
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(block(0.2, 0.1, 0.07, 0.012, 0.006), s.std({ color: i % 2 ? 0xffffff : s.tone.deep })); m.position.x = -0.1 - i * 0.196; m.castShadow = m.receiveShadow = true; arm.add(m); }
    s.add(arm);
    return (t) => {
      const HIT = 1.0, ring = t > HIT ? Math.exp(-(t - HIT) * 4.5) * Math.sin((t - HIT) * 20) : 0;
      const open = spring(t, 3.75, 0.8, 0.12) * (1 - prog(t, 5.9, 6.7, E.move));
      // seen from the front: templates slide in from the left, the arm lies across them
      s.put(post, { x: 0.68, y: -0.48, z: 0.36 });
      s.put(arm, { x: 0.68, y: -0.12, z: 0.52, rz: -open * 1.42 + ring * 0.05 });
      const dx = keys(t, [[0.1, -2.2], [HIT, -0.12], [1.25, -0.24], [2.0, -0.24], [2.9, -2.2]], E.move);
      s.put(draft, { x: dx, y: -0.12, z: 0.2, rz: ring * 0.05, ry: 0.1, s: t < 2.95 ? 1 : 0 });
      const x = keys(t, [[2.7, -2.2], [3.7, -0.2], [4.6, -0.2], [5.9, 2.4]]);
      s.put(good, { x, y: -0.12 + 0.06 * Math.sin(prog(t, 3.8, 4.4, E.linear) * Math.PI), z: 0.2, ry: 0.1, s: t > 2.7 && t < 5.9 ? 1 : 0 });
    };
  },
});
