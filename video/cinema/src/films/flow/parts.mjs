/** Diorama pieces for the flow films: a house and a map pin, both standing on y = 0. */
import { THREE } from '../../kit';
import { block } from '../../objects';

const solid = (m) => { m.castShadow = m.receiveShadow = true; return m; };

export function house(s, { size = 0.4, roof = 0x128a58, parent } = {}) {
  const g = new THREE.Group(), in_ = new THREE.Group();
  const body = solid(new THREE.Mesh(block(1, 0.72, 0.8, 0.03, 0.015), s.std({ color: 0xffffff }))); body.position.y = 0.36;
  const sh = new THREE.Shape(); sh.moveTo(-0.62, 0); sh.lineTo(0.62, 0); sh.lineTo(0, 0.52); sh.closePath();
  const top = solid(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.86, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4 }), s.std({ color: roof }))); top.position.set(0, 0.73, -0.43);
  const door = solid(new THREE.Mesh(block(0.24, 0.44, 0.05, 0.04, 0.01), s.std({ color: roof }))); door.position.set(0, 0.22, 0.4);
  in_.add(body, top, door);
  for (const x of [-0.32, 0.32]) { const w = solid(new THREE.Mesh(block(0.18, 0.2, 0.04, 0.03, 0.01), s.std({ color: 0xffd98a, emissive: 0xffd98a, emissiveIntensity: 0.35 }))); w.position.set(x, 0.4, 0.4); in_.add(w); }
  in_.scale.setScalar(size); g.add(in_); (parent ?? s.stage).add(g);
  return g;
}

export function pin(s, { size = 0.3, color = 0xe0502f, parent } = {}) {
  const pts = [[0, 0]]; // a teardrop, turned on the lathe
  for (let i = 0; i <= 26; i++) { const a = -0.62 + (i / 26) * (Math.PI / 2 + 0.62); pts.push([Math.cos(a) * 0.34, 0.66 + Math.sin(a) * 0.34]); }
  const g = new THREE.Group(), in_ = new THREE.Group();
  in_.add(solid(new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(Math.max(x, 0), y)), 48), s.std({ color, side: THREE.DoubleSide }))));
  const eye = solid(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 40), s.std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.25 }))); eye.rotation.x = Math.PI / 2; eye.position.set(0, 0.67, 0.31);
  in_.add(eye); in_.scale.setScalar(size); g.add(in_); (parent ?? s.stage).add(g);
  return g;
}
