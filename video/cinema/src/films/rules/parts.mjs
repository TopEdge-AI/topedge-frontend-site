import { icon, text, THREE } from '../../kit';
import { block } from '../../objects';

export const COD = 0xf0a02c, REFUND = 0xe4604a, VIP = 0x0f857c;
/** A teammate: a turned figure on a round base. Feet at y 0, about 0.62 tall. */
export function pawn(s, color, { size = 1, name, parent } = {}) {
  const g = new THREE.Group(), mat = s.std({ color }), inner = new THREE.Group();
  const pts = [[0, 0], [0.2, 0], [0.205, 0.02], [0.2, 0.05], [0.185, 0.14], [0.165, 0.24], [0.135, 0.315], [0.085, 0.36], [0, 0.372]].map(([x, y]) => new THREE.Vector2(x, y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pts.slice(1, -1)).getPoints(40), 56), mat);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.0852, 32, 16), mat); cap.scale.y = 0.3; cap.position.y = 0.355;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.128, 40, 26), mat); head.position.y = 0.49;
  inner.add(body, cap, head); g.add(inner);
  for (const m of [body, cap, head]) m.castShadow = m.receiveShadow = true;
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.27, 0.07, 64), s.std({ color: 0xffffff })); plinth.position.y = -0.035; plinth.castShadow = plinth.receiveShadow = true; g.add(plinth);
  inner.scale.setScalar(size); g.userData.name = name;
  /** nod 0..1: a small squash, as when something lands. */
  g.nod = (k) => inner.scale.set(size * (1 + 0.09 * k), size * (1 - 0.12 * k), size * (1 + 0.09 * k));
  g.inner = inner;
  (parent ?? s.stage).add(g);
  return g;
}
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
/** A chat bubble you could hold. label: words; ic: an icon. tail: -1 left, 1 right, 0 middle. */
export function bubble(s, { color = 0xffffff, ic, label, w = 80, h = 66, r = 22, d = 0.075, fg = '#ffffff', fs = 34, tail = -1, k = 0.004, draw, parent } = {}) {
  const g = s.card({ w, h, r, d, k, edge: color, glow: 0.3, parent, draw: draw ?? ((c) => {
    if (ic) icon(c, ic, w / 2 - h * 0.31, h * 0.19, h * 0.62, fg, 2.5);
    if (label) text(c, label, w / 2, h / 2 + fs * 0.35, fs, { w: 600, align: 'center', fill: fg, track: -0.03 });
  }) });
  const T = 26 * k, sh = new THREE.Shape(); sh.moveTo(-T * 0.55, T * 0.5); sh.lineTo(T * 0.55, T * 0.5); sh.lineTo(tail * T * 0.45, -T * 0.55); sh.closePath();
  const c = new THREE.Color(color), m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d * 0.72, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 3 }), s.std({ color: c.clone().multiplyScalar(0.8), emissive: c, emissiveIntensity: 0.2 }));
  m.position.set(tail * w * k * 0.27, -h * k / 2 - T * 0.1, -d * 0.36); m.castShadow = true; g.add(m);
  return g;
}
export { block, hex };
