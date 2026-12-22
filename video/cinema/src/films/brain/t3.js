/** Set the tone: a finger slides from formal to friendly, and the same greeting changes its voice. */
import { film, prog, spring, keys, text, box, clamp, lerp, E, THREE } from '../../kit';
import { bubble, solid, block, cyl, PI } from './parts.mjs';

export default film({
  tone: 'violet', dur: 6, start: 0.2, still: 3.2,
  cam: [[0, { yaw: 0.14, pitch: 0.06, dist: 4.1 }]],
  build(s) {
    const at = (t) => prog(t, 1.35, 2.05, E.camera) * (1 - prog(t, 4.45, 5.15, E.camera));
    const say = bubble(s, { w: 360, h: 180, r: 56, side: -1, draw: (c, t) => {
      const warm = at(t) > 0.5;
      text(c, warm ? 'Hey Priya!' : 'Dear customer,', 180, 108, warm ? 60 : 47, { w: 600, align: 'center', track: -0.04, fill: warm ? '#4a1ba8' : '#0b0a10' });
    } });
    const rail = new THREE.Group(); s.stage.add(rail);
    rail.add(solid(new THREE.Mesh(block(1.0, 0.13, 0.1, 0.065, 0.02), s.std({ color: 0xffffff }))));
    const fill = solid(new THREE.Mesh(block(1, 0.066, 0.03, 0.033, 0.008), s.std({ color: s.tone.deep }))); fill.position.z = 0.047; rail.add(fill);
    const knob = new THREE.Group(); rail.add(knob);
    const cap = cyl(0.135, 0.1, s.std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.2 })); cap.rotation.x = PI / 2; cap.position.z = 0.12; knob.add(cap);
    const dot = cyl(0.06, 0.01, s.std({ color: s.tone.deep })); dot.rotation.x = PI / 2; dot.position.z = 0.172; knob.add(dot);
    const work = s.tile('briefcase', { size: 0.27, d: 0.07 }), smile = s.tile('smile', { size: 0.27, d: 0.07 });
    const f = s.finger({ size: 0.12 });
    return (t) => {
      const k = at(t), x = lerp(-0.36, 0.36, k);
      const turn = k < 0.5 ? k * PI : (k - 1) * PI; // edge-on exactly when the words change
      s.put(say, { y: 0.32, z: 0.1, rx: turn, s: 1 });
      s.put(rail, { y: -0.36, z: 0.1 }); knob.position.x = x;
      const len = x + 0.47; fill.visible = len > 0.02; fill.scale.x = Math.max(len, 0.01); fill.position.x = -0.47 + len / 2;
      const hop = (on) => 1 + 0.16 * on;
      s.put(work, { x: -0.42, y: -0.725, z: 0.1, s: hop(1 - k) }); s.put(smile, { x: 0.42, y: -0.725, z: 0.1, s: hop(k) });
      const seen = prog(t, 0.75, 1.15) * (1 - prog(t, 2.2, 2.6, E.move)) + prog(t, 3.9, 4.25) * (1 - prog(t, 5.3, 5.7, E.move));
      f.set(x + 0.01, -0.36 - (1 - seen) * 0.22, 0.285, t < 3 ? prog(t, 1.1, 1.3) * (1 - prog(t, 2.05, 2.25)) : prog(t, 4.2, 4.4) * (1 - prog(t, 5.15, 5.35)), seen);
    };
  },
});
