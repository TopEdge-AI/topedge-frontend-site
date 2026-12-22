/** Props shared by the AI and intent films: the key and its lock, the bot, a speech bubble. */
import { THREE, clamp, lerp, box, text, icon } from '../../kit';
import { rounded, block } from '../../objects';

export const PI = Math.PI;
const solid = (m) => { m.castShadow = m.receiveShadow = true; return m; };
export const brass = (s, color = 0xffc850, roughness = 0.27) =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.62, roughness, envMap: s.env, envMapIntensity: 1.9, emissive: color, emissiveIntensity: 0.1 });
export const steel = (s) => brass(s, 0xcfccd6, 0.28);
const extrude = (shape, d, b) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 5, curveSegments: 40 });
  g.translate(0, 0, -d / 2 + b);
  return g;
};
export const cyl = (r, h, mat, r2 = r) => solid(new THREE.Mesh(new THREE.CylinderGeometry(r, r2, h, 56), mat));
export { solid, block, extrude };

/** A key that points along +x. Its shoulder (the part that meets the lock) is at 0. Turn it with rotation.x. */
export function key(s, { parent, mat = brass(s) } = {}) {
  const g = new THREE.Group();
  const bow = new THREE.Shape(); // three soft lobes round one eye
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * PI * 2, r = 0.172 + 0.02 * Math.cos(3 * a);
    bow[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  const eye = new THREE.Path(); eye.absarc(-0.03, 0, 0.082, 0, PI * 2, true); bow.holes.push(eye);
  const head = solid(new THREE.Mesh(extrude(bow, 0.056, 0.017), mat)); head.position.x = -0.235;
  g.add(head);
  for (const [x, r, w] of [[-0.052, 0.046, 0.028], [-0.012, 0.055, 0.024]]) {
    const m = solid(new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 48), mat)); m.rotation.z = PI / 2; m.position.x = x; g.add(m);
  }
  const shaft = solid(new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.35, 10, 32), mat)); shaft.rotation.z = PI / 2; shaft.position.x = 0.19; g.add(shaft);
  const bit = new THREE.Shape();
  [[0, 0], [0.13, 0], [0.13, -0.115], [0.092, -0.115], [0.092, -0.07], [0.064, -0.07], [0.064, -0.13], [0.03, -0.13], [0.03, -0.088], [0, -0.088]].forEach(([x, y], i) => bit[i ? 'lineTo' : 'moveTo'](x, y));
  const teeth = solid(new THREE.Mesh(extrude(bit, 0.036, 0.006), mat)); teeth.position.set(0.235, -0.012, 0); g.add(teeth);
  (parent ?? s.stage).add(g);
  return g;
}

/** Brass keyhole, facing +z. Turn it with rotation.z. */
export function keyhole(s, { parent, size = 0.2 } = {}) {
  const g = new THREE.Group(), m = brass(s, 0xe7ae44, 0.32), dark = s.std({ color: 0x1b1030 });
  const rim = cyl(size, 0.04, m, size * 1.06), core = cyl(size * 0.78, 0.05, brass(s, 0xf6cd72, 0.36));
  for (const x of [rim, core]) { x.rotation.x = PI / 2; g.add(x); }
  const hole = new THREE.Shape(); hole.absarc(0, 0, size * 0.21, -PI * 0.36, PI * 1.36, false); hole.lineTo(-size * 0.14, -size * 0.6); hole.lineTo(size * 0.14, -size * 0.6);
  const h = new THREE.Mesh(new THREE.ShapeGeometry(hole, 30), dark); h.position.z = 0.0262; h.userData.cast = false; g.add(h);
  parent?.add(g);
  return g;
}

const mix = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();
/** The bot: a soft white block with a dark face. awake(t) 0..1 opens its eyes and lights the lamp. */
export function bot(s, { size = 0.6, d = 0.24, awake = () => 1, look = () => 0, parent } = {}) {
  const g = new THREE.Group(), n = 200;
  const face = s.card({ w: n, h: n, r: n * 0.27, d, k: size / n, parent: g, draw: (c, t) => {
    const a = clamp(awake(t)), blink = 1 - Math.exp(-(((t % 2.9) - 2.1) ** 2) / 0.0016), o = a * blink;
    box(c, 22, 40, 156, 120, 44, mix('#77717f', s.tone.deep, a));
    for (const x of [72, 128]) box(c, x - 11 + 9 * look(t), 98 - lerp(3, 23, o), 22, lerp(6, 46, o), lerp(3, 11, o), mix('#c9c5cf', '#ffffff', a));
  } });
  const stem = cyl(size * 0.022, size * 0.16, steel(s)); stem.position.y = size * 0.57; g.add(stem);
  const lamp = s.std({ color: 0xb7b2bf }), bulb = solid(new THREE.Mesh(new THREE.SphereGeometry(size * 0.066, 28, 20), lamp)); bulb.position.y = size * 0.69; g.add(bulb);
  const off = new THREE.Color(0xb7b2bf), on = new THREE.Color(0x19b566);
  g.lamp = (k) => { lamp.color.copy(off).lerp(on, clamp(k)); lamp.emissive.copy(on).multiplyScalar(0.35 * clamp(k)); };
  g.lamp(0); g.face = face;
  (parent ?? s.stage).add(g);
  return g;
}

/** A speech bubble with a tail. side -1: shopper (left tail), 1: reply (right tail). */
export function bubble(s, { w = 330, h = 110, r = 40, side = -1, edge = 0xffffff, tail = true, draw, back, size = 40, label, fg, parent, tx, k = 0.004 } = {}) {
  const g = new THREE.Group();
  const paint = draw ?? ((c) => text(c, label, w / 2, h / 2 + size * 0.35, size, { w: 600, align: 'center', track: -0.03, ...(fg ? { fill: fg } : {}) }));
  g.add(s.card({ w, h, r, d: 0.05, k, edge, draw: paint, back, parent: g }));
  if (tail) {
    const q = new THREE.Shape(); q.moveTo(-0.075, 0.05); q.lineTo(0.075, 0.05); q.quadraticCurveTo(0.03, -0.03, side * 0.105, -0.085); q.quadraticCurveTo(side * -0.02, -0.06, -0.075, 0.05);
    const m = solid(new THREE.Mesh(extrude(q, 0.044, 0.006), s.std({ color: edge, emissive: edge, emissiveIntensity: 0.25 })));
    m.position.set(tx ?? side * (w * k * 0.5 - 0.17), -h * k * 0.5, 0); g.add(m);
  }
  (parent ?? s.stage).add(g);
  return g;
}
