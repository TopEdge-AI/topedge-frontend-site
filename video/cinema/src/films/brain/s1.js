/** Your key, your meter: the key goes in, turns, the needle climbs and stays under the cap you set. */
import { film, prog, spring, text, clamp, lerp, E, THREE } from '../../kit';
import { key, brass, cyl, solid, block, PI } from './parts.mjs';

const A0 = PI * 1.22, A1 = -PI * 0.22; // dial from lower left to lower right
const angle = (k) => lerp(A0, A1, k);
export default film({
  tone: 'violet', dur: 8, start: 1.2, still: 4.2,
  cam: [[0, { yaw: -0.26, pitch: 0.08, dist: 4.1 }], [1.6, { yaw: 0.12, pitch: 0.05, dist: 3.8 }, 2.2], [5.6, { yaw: -0.26, pitch: 0.08, dist: 4.1 }, 2]],
  build(s) {
    const g = new THREE.Group(); s.stage.add(g);
    const use = (t) => (0.6 * spring(t, 1.75, 1.3, 0.2) + 0.07 * prog(t, 3.3, 3.8) + 0.06 * prog(t, 4.3, 4.8)) * (1 - prog(t, 6.0, 6.8, E.move));
    const rim = cyl(0.56, 0.22, s.std({ color: s.tone.deep })); rim.rotation.x = PI / 2; g.add(rim);
    const dial = s.card({ w: 260, h: 260, r: 130, d: 0.03, parent: g, draw: (c, t) => {
      const arc = (a, b, col) => { c.beginPath(); c.arc(130, 130, 98, -a, -b); c.strokeStyle = col; c.lineWidth = 20; c.lineCap = 'round'; c.stroke(); };
      const k = clamp(use(t));
      arc(A0, A1, '#e8e4ef'); if (k > 0.01) arc(A0, angle(k), '#6d28d9');
      const cap = angle(0.86); c.beginPath(); c.moveTo(130 + 78 * Math.cos(cap), 130 - 78 * Math.sin(cap)); c.lineTo(130 + 118 * Math.cos(cap), 130 - 118 * Math.sin(cap)); c.strokeStyle = '#e0392b'; c.lineWidth = 9; c.stroke();
      text(c, 'Tokens', 130, 212, 30, { w: 600, align: 'center', track: -0.03 });
    } }); dial.position.z = 0.115;
    const needle = new THREE.Group(); g.add(needle); needle.position.z = 0.16;
    const n = new THREE.Shape(); n.moveTo(-0.06, -0.022); n.lineTo(0.33, -0.007); n.quadraticCurveTo(0.342, 0, 0.33, 0.007); n.lineTo(-0.06, 0.022);
    const nm = solid(new THREE.Mesh(new THREE.ExtrudeGeometry(n, { depth: 0.014, bevelEnabled: false }), s.std({ color: 0x17121f }))); needle.add(nm);
    const hub = cyl(0.055, 0.05, brass(s)); hub.rotation.x = PI / 2; hub.position.z = 0.012; needle.add(hub);
    const m = brass(s);
    for (const [x, r, w] of [[-0.575, 0.1, 0.06], [-0.615, 0.075, 0.04]]) { const c = cyl(r, w, m); c.rotation.z = PI / 2; c.position.x = x; g.add(c); }
    const k = key(s);
    return (t) => {
      const inn = prog(t, 0.45, 1.2, E.camera) * (1 - prog(t, 7.1, 7.9, E.camera)), turn = spring(t, 1.32, 0.5, 0.14) - prog(t, 6.0, 6.5, E.camera);
      s.put(g, { x: 0.3, z: 0.05 });
      needle.rotation.z = angle(use(t));
      s.put(k, { x: 0.3 - 0.665 - (1 - inn) * 0.36, z: 0.05, y: 0 }); k.rotation.x = -turn * PI / 2 + 0.0;
    };
  },
});
