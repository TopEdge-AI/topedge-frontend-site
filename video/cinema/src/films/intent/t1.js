/** Five ways of saying it, each pulled into the same meaning, each lighting one peg. */
import { film, prog, spring, clamp, lerp, E, THREE } from '../../kit';
import { bubble, cyl, PI } from './parts.mjs';

const SAY = [['kab aayega?', -0.26, 0.62], ['Where is it?', 0.24, 0.6], ['order kidhar?', -0.22, 0.64], ['Shipped yet?', 0.26, 0.6], ['kitne din?', -0.22, 0.62]];
const GAP = 0.86;
export default film({
  tone: 'rose', dur: 6, start: 0.55, still: 2.2,
  cam: [[0, { yaw: -0.1, pitch: 0.06, dist: 4.2 }]],
  build(s) {
    const tile = s.tile('truck', { size: 0.64, bg: s.tone.deep, fg: '#ffffff', d: 0.14, pad: 0.23, lw: 1.9 });
    const say = SAY.map(([label], i) => bubble(s, { w: label.length > 12 ? 272 : 250, h: 100, r: 38, label, size: label.length > 12 ? 37 : 40, side: i % 2 ? 1 : -1 }));
    const pegs = SAY.map(() => { const m = cyl(0.062, 0.07, s.std({ color: 0xffffff })); s.stage.add(m); return m; });
    const off = new THREE.Color(0xffffff), on = new THREE.Color(0x16a45c);
    return (t) => {
      let bump = 0;
      say.forEach((b, i) => {
        const at = i * GAP + 0.02, k = t < at ? 0 : spring(t, at, 0.6, 0.2), pull = prog(t, at + 0.68, at + 1.02, E.exit), hit = t - at - 1.0;
        s.put(b, { x: lerp(SAY[i][1], 0, pull), y: lerp(SAY[i][2], -0.08, pull) + (1 - clamp(k)) * 0.35, z: lerp(0.18, -0.02, pull), rz: (i % 2 ? -1 : 1) * 0.05 * (1 - pull), s: pull < 1 ? clamp(k * 1.4) * lerp(1, 0.3, pull) : 0 });
        if (hit > 0) bump += Math.exp(-hit * 6) * Math.sin(hit * 15);
        const lit = hit > 0 ? spring(t, at + 1.0, 0.4, 0.3) * (1 - prog(t, 5.55, 5.95, E.move)) : 0;
        s.put(pegs[i], { x: (i - 2) * 0.2, y: -0.68, z: 0.12 + 0.05 * lit, rx: PI / 2 });
        pegs[i].material.color.copy(off).lerp(on, clamp(lit));
      });
      const spin = prog(t, 4.5, 5.4, E.camera) * PI * 2;
      s.put(tile, { y: -0.1, z: 0.1, ry: spin, s: 1 + 0.1 * bump });
    };
  },
});
