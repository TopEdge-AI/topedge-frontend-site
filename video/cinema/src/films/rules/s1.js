/** A rule is two pieces that click together: what the shopper says, and who gets it. Swap one, it clicks again. */
import { film, prog, spring, text, icon, lerp, clamp, E, THREE } from '../../kit';
import { COD, REFUND, VIP, hex } from './parts.mjs';

const H = 0.62, KN = 0.115;
function piece(s, { w, color, knob, socket, draw }) {
  const sh = new THREE.Shape(), x = w / 2, y = H / 2, r = 0.09, q = Math.PI / 2;
  sh.moveTo(-x + r, -y); sh.lineTo(x - r, -y); sh.absarc(x - r, -y + r, r, -q, 0, false);
  if (knob) { sh.lineTo(x, -KN * 0.62); sh.absarc(x + KN * 0.72, 0, KN, -q - 0.72 + 0.03, q + 0.72 - 0.03, false); sh.lineTo(x, KN * 0.62); }
  sh.lineTo(x, y - r); sh.absarc(x - r, y - r, r, 0, q, false); sh.lineTo(-x + r, y); sh.absarc(-x + r, y - r, r, q, q * 2, false);
  if (socket) { sh.lineTo(-x, KN * 0.7); sh.absarc(-x + KN * 0.72, 0, KN * 1.06, q + 0.72, -q - 0.72, true); sh.lineTo(-x, -KN * 0.7); }
  sh.lineTo(-x, -y + r); sh.absarc(-x + r, -y + r, r, q * 2, q * 3, false);
  const g = new THREE.Group(), m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelSize: -0.008, bevelOffset: 0, bevelThickness: 0.012, bevelSegments: 5, curveSegments: 24 }), s.std({ color }));
  m.position.z = -0.06; m.castShadow = m.receiveShadow = true; g.add(m);
  const cw = 150, ch = 110, label = s.card({ w: cw, h: ch, r: 10, d: 0.003, edge: color, glow: 0, parent: g, draw }); label.position.set(socket ? 0.06 : 0, 0, 0.0708);
  s.add(g); return g;
}
export default film({
  tone: 'teal', dur: 8, start: 0.3, still: 4.6,
  cam: [[0, { yaw: -0.2, pitch: 0.08 }], [1.6, { yaw: 0.14, pitch: 0.06, dist: 4.1 }, 2.4], [5.2, { yaw: -0.2, pitch: 0.08 }, 2.3]],
  build(s) {
    const word = (str) => (c) => text(c, str, 75, 71, str.length < 4 ? 54 : 42, { w: 600, align: 'center', fill: '#fff', track: -0.035 });
    const cod = piece(s, { w: 0.76, color: COD, knob: true, draw: word('COD') }), refund = piece(s, { w: 0.76, color: REFUND, knob: true, draw: word('Refund') });
    const who = piece(s, { w: 0.8, color: VIP, socket: true, draw: (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(75, 33, 21, 0, 7); c.fill(); c.beginPath(); c.roundRect(37, 61, 76, 44, [36, 36, 10, 10]); c.fill(); } });
    const ok = s.medal('check', { size: 0.34 });
    return (t, wave) => {
      // two swaps, so the loop closes: COD out, Refund in, and back again
      const swap = (at) => ({ out: prog(t, at, at + 0.95, E.move), in: spring(t, at + 0.75, 0.85, 0.08), hit: Math.sin(prog(t, at + 1.1, at + 1.55, E.linear) * Math.PI) });
      const a = swap(1.2), b = swap(5.6), hit = Math.max(a.hit, b.hit);
      const place = (o, inn, out) => s.put(o, { x: -0.41 - (1 - inn) * 1.75 + 0.02 * hit, y: 0.95 * out * (out > 0 ? 1 : 0) * 1.6, z: 0.14 + 0.5 * Math.sin(clamp(out) * Math.PI) * 0.8, rz: 0.3 * out + 0.12 * (1 - inn), s: out >= 1 || inn < 0.002 ? 0 : 1 });
      if (t < 5.6 + 0.75) place(cod, 1, a.out); else place(cod, b.in, 0);
      place(refund, a.in, b.out);
      s.put(who, { x: 0.39 + 0.03 * hit, y: 0, z: 0.14, rz: -0.012 * hit });
      const m = (1 - prog(t, 1.0, 1.4, E.move)) + spring(t, 2.45, 0.7, 0.3) * (1 - prog(t, 5.4, 5.8, E.move)) + spring(t, 6.85, 0.7, 0.3);
      s.put(ok, { x: 0.73, y: 0.33, z: 0.32, ry: (1 - clamp(m)) * 1.4, s: m });
    };
  },
});
