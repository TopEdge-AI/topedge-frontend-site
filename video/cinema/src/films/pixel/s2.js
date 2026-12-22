/** What she looked at and her number are two pieces of one picture. They click, and it is Priya. */
import { film, show, prog, spring, text, image, lerp, clamp, E, INK, THREE } from '../../kit';
import { NUM1 } from '../crm/parts.mjs';

export default film({
  tone: 'teal', dur: 8, start: 1.2, still: 4.9,
  cam: [[0, { yaw: -0.16, pitch: 0.05, dist: 4.5 }], [1.6, { yaw: 0.12, pitch: 0.05, dist: 4.2 }, 2.6], [6, { yaw: -0.16, pitch: 0.05, dist: 4.5 }, 1.8]],
  build(s) {
    const A = 0.4, c0 = 0.07, r = 0.1, D = 0.09, j = 0.0;
    const piece = (tab) => {
      const p = new THREE.Shape(), q = 0.09;
      p.moveTo(-A + q, -A); p.lineTo(A - q, -A); p.quadraticCurveTo(A, -A, A, -A + q);
      if (tab) { p.lineTo(A, -c0); p.absarc(A + c0, 0, r - 0.004, -Math.PI * 0.75, Math.PI * 0.75, false); p.lineTo(A, c0); }
      p.lineTo(A, A - q); p.quadraticCurveTo(A, A, A - q, A); p.lineTo(-A + q, A); p.quadraticCurveTo(-A, A, -A, A - q);
      if (!tab) { p.lineTo(-A, c0); p.absarc(-A + c0, 0, r, Math.PI * 0.75, -Math.PI * 0.75, true); p.lineTo(-A, -c0); }
      p.lineTo(-A, -A + q); p.quadraticCurveTo(-A, -A, -A + q, -A);
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(p, { depth: D, bevelEnabled: true, bevelSize: -0.004, bevelOffset: 0, bevelThickness: 0.008, bevelSegments: 3, curveSegments: 28 }), s.std({ color: tab ? 0xffffff : 0x0f857c }));
      m.receiveShadow = true; m.position.z = -D / 2; const g = new THREE.Group(); g.add(m); return s.add(g);
    };
    const L = piece(true), P = piece(false);
    const pic = s.card({ w: 160, h: 160, r: 26, d: 0.004, parent: L, draw: (c) => image(c, s.art.photo, 0, 0, 160, 160, 0, 0.22) }); pic.position.set(-0.02, 0, D / 2 + 0.012);
    const num = s.card({ w: 150, h: 160, r: 0, d: 0.004, edge: 0x0f857c, parent: P, draw: (c) => { c.drawImage(s.art.whatsapp, 43, 18, 64, 64); text(c, NUM1, 75, 126, 25, { w: 600, align: 'center', fill: '#fff', track: -0.02 }); } }); num.position.set(0.075, 0, D / 2 + 0.012);
    const her = s.person('priya', { size: 0.5, d: 0.06 });
    return (t, wave) => {
      const a = show(t, 0.1, 7.75, { dur: 1.1, bounce: 0.14, leave: 0.7 }), b = show(t, 0.7, 7.85, { dur: 1.1, bounce: 0.14, leave: 0.7 });
      const join = prog(t, 2.35, 3.0, E.exit), hit = t > 3 ? Math.exp(-(t - 3) * 6) * Math.sin((t - 3) * 18) : 0, gap = 0.3 * (1 - join) - 0.02 * hit * 0;
      s.put(L, { x: -A - gap / 2 * 0.7 - (1 - a) * 1.5, y: 0.0, z: 0.12 + hit * 0.06, rz: (1 - join) * 0.07 + (1 - a) * 0.4, s: a > 0 ? 1 - Math.abs(hit) * 0.02 : 0 });
      s.put(P, { x: A + gap / 2 * 0.7 + 0.002 + (1 - b) * 1.5, y: 0, z: 0.12 + hit * 0.06, rz: -(1 - join) * 0.09 - (1 - b) * 0.4, s: b > 0 ? 1 - Math.abs(hit) * 0.02 : 0 });
      const m = show(t, 3.6, 7.2, { dur: 0.9, bounce: 0.28, leave: 0.5 });
      s.put(her, { x: 0, y: 0.5 + (1 - clamp(m)) * 0.5, z: 0.36, ry: (1 - m) * -2.2, s: m });
    };
  },
});
