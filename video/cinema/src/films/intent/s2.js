/** Set once: the same stamp answers every message that means the same, whatever the words. */
import { film, prog, clamp, lerp, text, box, icon, E, THREE } from '../../kit';
import { solid, block, cyl, brass, PI } from './parts.mjs';

const HIT = 2.0;
export default film({
  tone: 'rose', dur: 8, start: 1.35, still: 2.75,
  cam: [[0, { yaw: -0.1, pitch: 0.3, dist: 4.3 }]],
  build(s) {
    const table = new THREE.Group(); s.stage.add(table);
    const belt = solid(new THREE.Mesh(block(7, 0.86, 0.08, 0.04, 0.015), s.std({ color: s.tone.deep }))); table.add(belt);
    const cards = ['kab aayega?', 'Where is my order?'].map((label, i) => s.card({ w: 330, h: 156, r: 26, d: 0.03, parent: table, draw: (c, t) => {
      const u = ((t - 4 * i) % 8 + 8) % 8, small = label.length > 12;
      if (small) { text(c, 'Where is', 28, 72, 40, { w: 600, track: -0.035 }); text(c, 'my order?', 28, 118, 40, { w: 600, track: -0.035 }); } else text(c, label, 26, 92, 38, { w: 600, track: -0.04 });
      if (u > HIT && u < 6.5) { c.save(); c.translate(272, 80); c.rotate(-0.12); c.beginPath(); c.arc(0, 0, 45, 0, 7); c.fillStyle = '#12894c'; c.fill(); icon(c, 'truck', -26, -26, 52, '#ffffff', 2.2); c.restore(); }
    } }));
    const st = new THREE.Group(); table.add(st);
    const wood = s.std({ color: 0xb8703c });
    const base = cyl(0.2, 0.07, s.std({ color: 0x12894c })); base.position.z = 0.035; const plate = cyl(0.215, 0.05, brass(s)); plate.position.z = 0.09;
    for (const m of [base, plate]) { m.rotation.x = PI / 2; st.add(m); }
    const prof = [[0, 0.6], [0.06, 0.595], [0.105, 0.56], [0.118, 0.5], [0.1, 0.43], [0.06, 0.37], [0.045, 0.3], [0.05, 0.22], [0.09, 0.15], [0.13, 0.11], [0, 0.11]].map(([x, y]) => new THREE.Vector2(x, y)).reverse();
    const grip = solid(new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof.slice(1)).getPoints(50), 56), wood)); wood.side = THREE.DoubleSide; grip.rotation.x = PI / 2; st.add(grip);
    return (t) => {
      s.put(table, { y: -0.12, z: 0, rx: -0.72 });
      cards.forEach((c, i) => {
        const u = ((t - 4 * i) % 8 + 8) % 8, inn = prog(u, 0, 1.15, E.camera), out = prog(u, 4, 5.15, E.camera);
        s.put(c, { x: lerp(-2.3, 0, inn) + 2.3 * out, z: 0.056, s: u < 5.2 ? 1 : 0 });
      });
      const u = t % 4, down = prog(u, HIT - 0.32, HIT, E.exit) * (1 - prog(u, HIT + 0.12, HIT + 0.8, E.move));
      const wind = prog(u, HIT - 0.8, HIT - 0.35, E.move) * (1 - prog(u, HIT - 0.32, HIT, E.exit));
      const aside = prog(u, HIT + 0.15, HIT + 0.95, E.camera) * (1 - prog(u, HIT - 1.0 + 4, HIT - 0.4 + 4)) * (u > HIT ? 1 : 0) + (u < HIT ? 1 - prog(u, HIT - 1.15, HIT - 0.4, E.camera) : 0);
      s.put(st, { x: 0.43 + aside * 0.18, y: -0.01 + aside * 0.34, z: lerp(0.5 + 0.1 * wind + 0.05 * aside, 0.073, down), ry: 0.1 * (1 - down) });
    };
  },
});
