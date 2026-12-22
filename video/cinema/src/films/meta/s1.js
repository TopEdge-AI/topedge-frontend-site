/** A card box with four coloured tabs. A template made in Meta drops into the green one. */
import { film, prog, spring, icon, lerp, clamp, E, THREE } from '../../kit';
import { block } from '../../objects';
import { message } from './parts.mjs';

const TABS = [['check', 0x16a45c], ['clock', 0xe08a12], ['x', 0xdc3f3f], ['pencil', 0x8d8a98]];
export default film({
  tone: 'sky', dur: 8, start: 0.6, still: 3.4,
  cam: [[0, { yaw: -0.2, pitch: 0.16, dist: 4.6, at: [0, -0.04, 0] }], [1.6, { yaw: 0.12, pitch: 0.13, dist: 4.35, at: [0, -0.04, 0] }, 2.4], [5.4, { yaw: -0.2, pitch: 0.16, dist: 4.6, at: [0, -0.04, 0] }, 2.2]],
  build(s) {
    const crate = new THREE.Group(), wood = s.std({ color: 0xffffff });
    const wall = (w, h, d, x, y, z) => { const m = new THREE.Mesh(block(w, h, d, 0.03, 0.01), wood); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; crate.add(m); };
    wall(1.44, 0.46, 0.05, 0, 0, 0.42); wall(1.44, 0.46, 0.05, 0, 0, -0.42);
    for (const x of [-0.695, 0.695]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 0.8), wood); m.position.x = x; m.castShadow = m.receiveShadow = true; crate.add(m); }
    s.add(crate);
    const folders = TABS.map(([ic, color], i) => {
      const g = new THREE.Group(), mat = s.std({ color }), body = new THREE.Mesh(block(1.26, 0.74, 0.022, 0.05, 0.006), mat);
      const x = -0.46 + i * 0.307, tab = s.card({ w: 76, h: 62, r: 18, d: 0.022, edge: color, glow: 0, parent: g, draw: (c) => icon(c, ic, 21, 9, 34, '#fff', 3.2) });
      tab.position.set(x, 0.42, 0); g.add(body); s.add(g); return g;
    });
    const meta = s.tile('meta', { size: 0.4 }), msg = s.card({ w: 210, h: 270, k: 0.0026, d: 0.02, draw: (c) => message(c, s.art) });
    return (t, wave) => {
      const land = Math.sin(prog(t, 2.95, 3.5, E.linear) * Math.PI) * (1 - prog(t, 2.95, 3.6, E.linear));
      s.put(crate, { y: -0.6 - 0.03 * land });
      folders.forEach((g, i) => {
        const hop = i ? 0 : 0.13 * spring(t, 3.15, 0.8, 0.25) * (1 - prog(t, 5.6, 6.6, E.move)), glance = 0.07 * Math.sin(prog(t, 0.5 + i * 0.13, 1.2 + i * 0.13, E.linear) * Math.PI);
        s.put(g, { y: -0.36 + i * 0.085 + hop + glance - 0.03 * land, z: 0.14 - i * 0.15, rx: -0.07 });
      });
      const m = spring(t, 0.9, 0.9, 0.16) * (1 - prog(t, 4.6, 5.5, E.move));
      s.put(meta, { y: 0.68 + (1 - m) * 0.75, z: 0.27, ry: 0.06 * wave(2) + (1 - clamp(m)) * 1.2, s: m > 0.003 ? 1 : 0 });
      const slip = prog(t, 1.75, 2.35, E.enter), drop = prog(t, 2.4, 3.1, E.exit), gone = prog(t, 5.6, 6.9, E.move);
      s.put(msg, { x: -0.02, y: lerp(lerp(0.7, 0.24, slip), -0.2, drop) + 0.13 * spring(t, 3.15, 0.8, 0.25) - gone * 0.55, z: 0.265, rz: 0.05 * Math.sin(slip * Math.PI) + 0.03 * drop, s: t > 1.75 && t < 6.95 ? lerp(0.4, 1, slip) : 0 });
    };
  },
});
