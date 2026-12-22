/** Try a phrase: a weak one barely lifts the gauge. Say it better, and it goes over the line. */
import { film, prog, spring, text, box, clamp, lerp, E, THREE } from '../../kit';
import { bubble, solid, block, PI } from './parts.mjs';

export default film({
  tone: 'rose', dur: 6, start: 1.1, still: 4.4,
  cam: [[0, { yaw: 0.16, pitch: 0.05, dist: 4.15 }]],
  build(s) {
    const say = bubble(s, { w: 268, h: 190, r: 52, side: -1, draw: (c, t) => {
      if (t > 2.45 && t < 5.75) { text(c, 'parcel', 134, 88, 48, { w: 600, align: 'center', track: -0.035 }); text(c, 'kab aayega?', 134, 140, 44, { w: 600, align: 'center', track: -0.035, fill: s.tone.deep }); }
      else text(c, 'parcel?', 134, 114, 56, { w: 600, align: 'center', track: -0.035 });
    } });
    const g = new THREE.Group(); s.stage.add(g);
    g.add(solid(new THREE.Mesh(block(0.32, 1.34, 0.14, 0.16, 0.03), s.std({ color: 0xffffff }))));
    const slot = solid(new THREE.Mesh(block(0.18, 1.2, 0.02, 0.09, 0.006), s.std({ color: 0xe6dbe2 }))); slot.position.z = 0.068; g.add(slot);
    const mat = s.std({ color: 0xe08a12 }), bar = new THREE.Group(); g.add(bar); bar.position.set(0, -0.6, 0.09);
    const body = solid(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1, 40), mat)), top = solid(new THREE.Mesh(new THREE.SphereGeometry(0.085, 36, 24), mat)), foot = top.clone(); foot.position.y = 0.085; bar.add(body, top, foot);
    const mark = solid(new THREE.Mesh(block(0.42, 0.03, 0.05, 0.015, 0.006), s.std({ color: 0x3b1323 }))); mark.position.set(0, 0.24, 0.12); g.add(mark);
    const ok = s.medal('check', { size: 0.34 }), lo = new THREE.Color(0xf0a02a), hi = new THREE.Color(0x16a45c);
    return (t) => {
      const turn = prog(t, 2.15, 2.75, E.camera) - prog(t, 5.45, 5.99, E.camera), rx = turn < 0.5 ? turn * PI : (turn - 1) * PI;
      s.put(say, { x: -0.24, y: 0.1, z: 0.12, rx });
      const lvl = 0.09 + 0.27 * (t < 0.55 ? 0 : spring(t, 0.55, 0.9, 0.3)) - 0.17 * prog(t, 2.1, 2.7, E.move) + 0.83 * (t < 3.0 ? 0 : spring(t, 3.0, 1.0, 0.14)) - 0.93 * prog(t, 5.2, 5.9, E.move);
      s.put(g, { x: 0.52, y: 0, z: 0.05 });
      const h = Math.max(0.1, lvl); body.scale.y = Math.max(0.01, h - 0.0); body.position.y = 0.085 + h / 2; top.position.y = 0.085 + h;
      mat.color.copy(lo).lerp(hi, prog(h, 0.72, 0.84, E.linear));
      const m = (t < 3.5 ? 0 : spring(t, 3.5, 0.6, 0.32)) * (1 - prog(t, 5.2, 5.7, E.move));
      s.put(ok, { x: 0.52, y: 0.62, z: 0.3, s: m });
    };
  },
});
