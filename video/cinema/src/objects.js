/** Physical props: rounded slabs, the phone, the plaster set and the window that shades it. */
import * as THREE from 'three';

/** Rounded rectangle with Apple-style continuous corners. */
export function rounded(w, h, r) {
  const s = new THREE.Shape(), x = w / 2, y = h / 2, k = Math.min(r * 1.3, x, y), c = k * 0.26;
  if (r >= Math.min(x, y) * 0.96) { // pills and discs are true arcs
    const q = Math.min(x, y);
    s.moveTo(-x + q, -y); s.lineTo(x - q, -y); s.absarc(x - q, -y + q, q, -Math.PI / 2, 0, false);
    s.lineTo(x, y - q); s.absarc(x - q, y - q, q, 0, Math.PI / 2, false);
    s.lineTo(-x + q, y); s.absarc(-x + q, y - q, q, Math.PI / 2, Math.PI, false);
    s.lineTo(-x, -y + q); s.absarc(-x + q, -y + q, q, Math.PI, Math.PI * 1.5, false);
    return s;
  }
  s.moveTo(-x + k, -y);
  s.lineTo(x - k, -y); s.bezierCurveTo(x - c, -y, x, -y + c, x, -y + k);
  s.lineTo(x, y - k); s.bezierCurveTo(x, y - c, x - c, y, x - k, y);
  s.lineTo(-x + k, y); s.bezierCurveTo(-x + c, y, -x, y - c, -x, y - k);
  s.lineTo(-x, -y + k); s.bezierCurveTo(-x, -y + c, -x + c, -y, -x + k, -y);
  return s;
}

/** Flat rounded face with 0..1 UVs. */
export function face(w, h, r) {
  const g = new THREE.ShapeGeometry(rounded(w, h, r), 20);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}

export function block(w, h, d, r, bevel) {
  const g = new THREE.ExtrudeGeometry(rounded(w - bevel * 2, h - bevel * 2, Math.max(r - bevel, 0.001)), {
    depth: d - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 6, curveSegments: 20,
  });
  g.translate(0, 0, -d / 2 + bevel);
  return g;
}

const cast = (m, on = true, receive = true) => { m.castShadow = on; m.receiveShadow = receive; return m; };

/** Printed-paper style material: mostly lit by the set, partly self-lit so UI whites stay clean. */
export const paper = (map, glow = 0.35) =>
  new THREE.MeshLambertMaterial({ map, color: new THREE.Color().setScalar(1 - glow), emissive: 0xffffff, emissiveMap: map, emissiveIntensity: glow });

/** A UI element as a physical object: thickness, edge, a printed face and a real shadow. */
export function slab({ w, h, d = 0.014, r = 0.03, map, back, edge = 0xffffff, glow }) {
  const g = new THREE.Group();
  const bevel = Math.min(d * 0.45, 0.006);
  g.add(cast(new THREE.Mesh(block(w, h, d, r, bevel), new THREE.MeshLambertMaterial({ color: edge }))));
  const front = cast(new THREE.Mesh(face(w - bevel, h - bevel, r - bevel / 2), paper(map, glow)), false);
  front.position.z = d / 2 + 0.0006;
  g.add(front);
  g.userData.front = front;
  if (back) {
    const b = cast(new THREE.Mesh(face(w - bevel, h - bevel, r - bevel / 2), paper(back, glow)), false);
    b.position.z = -d / 2 - 0.0006;
    b.rotation.x = Math.PI;
    g.add(b);
  }
  return g;
}

export const PHONE = { w: 0.715, h: 1.496, d: 0.083, r: 0.118, screenW: 0.677, screenH: 1.4677 };

export function phone(screenMap, env) {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0xa89c92, metalness: 1, roughness: 0.3, envMap: env, envMapIntensity: 1.7 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.35, envMap: env, envMapIntensity: 0.4 });
  g.add(cast(new THREE.Mesh(block(PHONE.w, PHONE.h, PHONE.d, PHONE.r, 0.016), metal)));

  const bezel = cast(new THREE.Mesh(face(PHONE.w - 0.017, PHONE.h - 0.017, PHONE.r - 0.008), dark), false, false);
  bezel.position.z = PHONE.d / 2 + 0.0004;
  const rear = bezel.clone();
  rear.material = new THREE.MeshPhysicalMaterial({ color: 0x5f5752, roughness: 0.5, metalness: 0.2, envMap: env, envMapIntensity: 0.9 });
  rear.rotation.y = Math.PI;
  rear.position.z = -PHONE.d / 2 - 0.0004;
  g.add(bezel, rear);

  // The display is its own light source, yet still catches the shadows of cards floating over it.
  const display = new THREE.Mesh(
    face(PHONE.screenW, PHONE.screenH, 0.099),
    new THREE.MeshLambertMaterial({ map: screenMap, color: 0x4a4a4a, emissive: 0xffffff, emissiveMap: screenMap, emissiveIntensity: 0.76 }),
  );
  display.position.z = PHONE.d / 2 + 0.0012;
  display.receiveShadow = true;
  const pane = new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.04, metalness: 0, envMap: env, envMapIntensity: 0.8, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  // Reflects the studio only: point highlights from the lamps would sit on top of the interface.
  pane.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular = vec3(0.);');
  };
  const glass = new THREE.Mesh(face(PHONE.w - 0.017, PHONE.h - 0.017, PHONE.r - 0.008), pane);
  glass.position.z = PHONE.d / 2 + 0.0024;
  g.add(display, glass);

  const plate = cast(new THREE.Mesh(block(0.34, 0.34, 0.022, 0.09, 0.006), rear.material));
  plate.position.set(0.165, 0.545, -PHONE.d / 2 - 0.009);
  g.add(plate);
  const lensGlass = new THREE.MeshStandardMaterial({ color: 0x07070a, roughness: 0.08, envMap: env, envMapIntensity: 1.4 });
  for (const [x, y] of [[0.235, 0.615], [0.235, 0.475], [0.095, 0.545]]) {
    const ring = cast(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.063, 0.02, 48), metal));
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.052, 32, 16), lensGlass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(x, y, -PHONE.d / 2 - 0.028);
    eye.scale.z = 0.12;
    eye.position.set(x, y, -PHONE.d / 2 - 0.037);
    g.add(ring, eye);
  }

  const key = (h, y, side) => {
    const m = cast(new THREE.Mesh(block(0.02, h, 0.024, 0.006, 0.004), metal));
    m.position.set((side * PHONE.w) / 2, y, 0);
    g.add(m);
  };
  key(0.075, 0.44, -1); key(0.13, 0.29, -1); key(0.13, 0.13, -1); key(0.2, 0.22, 1);
  g.userData = { display };
  return g;
}

/** A seamless plaster studio: floor sweeping up into the wall, an arch, two steps. */
export function plasterSet(color, props = 'arch') {
  const g = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({ color });
  const FLOOR = -0.98, WALL = -1.15, R = 0.7;
  const pts = [[5, FLOOR]];
  for (let i = 0; i <= 24; i++) { const a = (i / 24) * (Math.PI / 2); pts.push([WALL + R - Math.sin(a) * R, FLOOR + R - Math.cos(a) * R]); }
  pts.push([WALL, 5]);
  const pos = [], nor = [], idx = [];
  pts.forEach(([z, y], i) => {
    const p = pts[Math.max(i - 1, 0)], n = pts[Math.min(i + 1, pts.length - 1)];
    const dz = n[0] - p[0], dy = n[1] - p[1], l = Math.hypot(dz, dy);
    for (const x of [-9, 9]) { pos.push(x, y, z); nor.push(0, -dz / l, dy / l); }
    if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
  });
  const sweep = new THREE.BufferGeometry();
  sweep.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  sweep.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  sweep.setIndex(idx);
  const back = new THREE.Mesh(sweep, mat);
  back.material.side = THREE.DoubleSide;
  g.add(cast(back, false));

  const arch = (w, h, d, x, z) => {
    const s = new THREE.Shape(), r = w / 2;
    s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h - r); s.absarc(0, h - r, r, 0, Math.PI, false); s.lineTo(-r, 0);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 5, curveSegments: 48 }), mat);
    m.position.set(x, FLOOR, z);
    g.add(cast(m));
  };
  if (props === 'none') return Object.assign(g, { mat });
  arch(1.5, 2.15, 0.2, 0.78, WALL + 0.02);
  const step = (w, h, d, x, z) => { const m = new THREE.Mesh(block(w, h, d, 0.02, 0.012), mat); m.position.set(x, FLOOR + h / 2, z); g.add(cast(m)); };
  step(1.05, 0.13, 0.8, 0.62, 0.02);
  step(0.62, 0.3, 0.42, 1.42, -0.42);
  return Object.assign(g, { mat });
}

/** Window bars and a palm frond between the sun and the set. Never seen, only their shadows are. */
export function windowShade() {
  const g = new THREE.Group();
  const ghost = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide });
  const bar = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.03), ghost); m.position.set(x, y, 0); g.add(cast(m, true, false)); };
  bar(6, 1.6, 0, 2.2); bar(6, 1.6, 0, -2.25);
  bar(1.6, 6, -2.35, 0); bar(1.6, 6, 2.35, 0);
  for (const x of [-0.52, 0.52]) bar(0.055, 4, x, 0);
  bar(4, 0.055, 0, 0.35);
  const frond = new THREE.Group();
  const leaf = new THREE.Shape();
  leaf.moveTo(0, 0); leaf.quadraticCurveTo(0.24, 0.045, 0.62, 0); leaf.quadraticCurveTo(0.24, -0.045, 0, 0);
  const lg = new THREE.ShapeGeometry(leaf, 10);
  for (let i = 0; i < 15; i++) for (const side of [-1, 1]) {
    const k = i / 14, m = new THREE.Mesh(lg, ghost);
    m.position.set(k * 1.15, -k * k * 0.32, 0.2);
    m.rotation.z = side * (1.15 - k * 0.75) - k * 0.5;
    m.scale.setScalar((0.55 + Math.sin(k * Math.PI) * 0.6) * (1 - k * 0.25));
    frond.add(cast(m, true, false));
  }
  frond.position.set(-1.5, 0.95, 0);
  g.add(frond);
  g.userData.frond = frond;
  return g;
}
