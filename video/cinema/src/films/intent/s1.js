/** The library: one solid drum, an intent on every side, each with its own switch. */
import { film, prog, spring, text, icon, clamp, lerp, E, THREE } from '../../kit';
import { solid, block, cyl, brass, PI } from './parts.mjs';

const SIDES = [['truck', 'Shipping'], ['undo-2', 'Returns'], ['banknote', 'COD'], ['user', 'Your team']];
export default film({
  tone: 'rose', dur: 8, start: 1.2, still: 1.45,
  cam: [[0, { yaw: 0.0, pitch: 0.2, dist: 4.0, at: [0, 0, -0.1] }]],
  build(s) {
    const g = new THREE.Group(), W = 1.02, H = 0.8; s.stage.add(g);
    g.add(solid(new THREE.Mesh(block(W, H, W, 0.05, 0.02), s.std({ color: 0xffffff }))));
    for (const [y, h] of [[-H / 2 - 0.05, 0.06], [H / 2 + 0.05, 0.06]]) { const c = cyl(0.44, h, s.std({ color: s.tone.deep })); c.position.y = y; g.add(c); }
    const knob = cyl(0.09, 0.08, brass(s)); knob.position.y = H / 2 + 0.11; g.add(knob);
    const foot = cyl(0.62, 0.07, s.std({ color: 0xffffff })); s.stage.add(foot);
    const sw = SIDES.map(([ic, name], i) => {
      const side = new THREE.Group(); side.rotation.y = (i * PI) / 2; g.add(side);
      const c = s.card({ w: 236, h: 180, r: 22, d: 0.016, parent: side, draw: (c) => { icon(c, ic, 22, 18, 62, s.tone.deep, 1.9); text(c, name, 20, 146, 42, { w: 600, track: -0.04 }); } });
      c.position.z = W / 2 + 0.008;
      const w = s.toggle({ size: 0.56, parent: side }); w.position.set(0.25, 0.185, W / 2 + 0.04);
      return w;
    });
    const f = s.finger({ size: 0.21 });
    return (t) => {
      const n = Math.floor(t / 2), u = t % 2;
      s.put(g, { y: 0.02, z: -0.3, ry: 0.26 - (n + prog(u, 0, 0.95, E.camera)) * PI / 2 }); s.put(foot, { y: -0.55, z: -0.3 });
      sw.forEach((w, i) => { const at = ((i - 1 + 4) % 4) * 2 + 1.3, q = ((t - at) % 8 + 8) % 8; w.set(spring(q, 0, 0.4, 0.15) * (1 - prog(q, 3, 3.3))); });
      const seen = prog(u, 0.9, 1.15) * (1 - prog(u, 1.5, 1.8, E.move)), slide = prog(u, 1.26, 1.45, E.move), a = 0.26, lx = 0.25 + lerp(-0.078, 0.078, slide), lz = W / 2 + 0.115;
      f.set(lx * Math.cos(a) + lz * Math.sin(a), 0.205 - (1 - seen) * 0.2, -0.3 + lz * Math.cos(a) - lx * Math.sin(a), prog(u, 1.14, 1.26) * (1 - prog(u, 1.46, 1.6)), seen);
    };
  },
});
