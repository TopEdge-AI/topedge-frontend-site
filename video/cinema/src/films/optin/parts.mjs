/** Real objects for the opt-in films: a prize wheel, a ticket, a rubber stamp, a gift box. */
import { THREE, text, icon, image, box, clamp } from '../../kit';
import { surface } from '../../ui';
import { block, paper } from '../../objects';

export const solid = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; m.position.set(x, y, z); return m; };
const TAU = Math.PI * 2;
export const GOLD = (s, more = {}) => new THREE.MeshStandardMaterial({ color: 0xf0b445, metalness: 0.8, roughness: 0.28, envMap: s.env, envMapIntensity: 1.3, ...more });

/**
 * A prize wheel. slices: [{ share, bg, fg, label | icon }], shares add up to 1, slice 0 is centred on `mid`.
 * wheel.turn(a) turns it clockwise by a; at a = angleTo(i) slice i sits under the pointer. wheel.flap(k) bends the pointer.
 */
export function wheel(s, slices, { R = 0.62, stand = true, parent } = {}) {
  const g = new THREE.Group(), spin = new THREE.Group(), n = 1100;
  const face = surface(n, n, 1), gold = GOLD(s), wood = s.std({ color: 0xffffff });
  let at = -slices[0].share / 2; const mids = slices.map((q) => { const m = at + q.share / 2; at += q.share; return m * TAU; }); // clockwise from the top
  face.draw((c) => {
    c.translate(n / 2, n / 2);
    slices.forEach((q, i) => {
      const a = mids[i] - Math.PI / 2, h = q.share * Math.PI;
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, n, a - h, a + h); c.fillStyle = q.bg; c.fill();
      c.save(); c.rotate(mids[i]);
      if (q.icon) icon(c, q.icon, -56, -n * 0.415, 112, q.fg, 2);
      else { text(c, q.label, 0, -n * 0.31, q.size ?? 104, { w: 700, align: 'center', fill: q.fg, track: -0.05 }); if (q.sub) text(c, q.sub, 0, -n * 0.24, 60, { w: 600, align: 'center', fill: q.fg, track: -0.03 }); }
      c.restore();
    });
  });
  const skin = paper(face.map, 0.45);
  const wedges = slices.map((q, i) => { // each prize is its own thick wedge
    const w = new THREE.Group(), h = q.share * Math.PI, gap = 0.006, mid = Math.PI / 2 - mids[i];
    const shape = new THREE.Shape(), ox = Math.cos(mid) * gap, oy = Math.sin(mid) * gap;
    shape.moveTo(ox, oy); shape.absarc(0, 0, R - 0.006, mid - h + gap / R, mid + h - gap / R, false); shape.lineTo(ox, oy);
    const body = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.004, bevelSegments: 3, curveSegments: 40 });
    const top = new THREE.ShapeGeometry(shape, 40), p = top.attributes.position, uv = top.attributes.uv;
    for (let k = 0; k < p.count; k++) uv.setXY(k, p.getX(k) / (2 * R) + 0.5, p.getY(k) / (2 * R) + 0.5);
    const lid = solid(top, skin, 0, 0, 0.0555); lid.castShadow = false;
    w.add(solid(body, s.std({ color: q.bg })), lid); w.userData.mid = mid;
    spin.add(w); return w;
  });
  const rim = solid(new THREE.TorusGeometry(R + 0.028, 0.042, 22, 120), s.std({ color: 0x573600 }), 0, 0, 0.03);
  const pegGeo = new THREE.SphereGeometry(0.019, 20, 14), pegs = [];
  slices.forEach((q, i) => { const e = mids[i] - q.share * Math.PI, k = Math.max(1, Math.round(q.share * 16)); for (let j = 0; j < k; j++) pegs.push(e + (j / k) * q.share * TAU); });
  for (const a of pegs) spin.add(solid(pegGeo, gold, Math.sin(a) * (R + 0.028), Math.cos(a) * (R + 0.028), 0.074));
  const hub = solid(new THREE.CylinderGeometry(0.1, 0.115, 0.07, 56), gold, 0, 0, 0.085); hub.rotation.x = Math.PI / 2;
  const cap = solid(new THREE.SphereGeometry(0.062, 36, 20), s.std({ color: 0xffffff }), 0, 0, 0.12); cap.scale.z = 0.5;
  spin.add(rim, hub, cap); g.add(spin);
  const tip = new THREE.Shape(); tip.moveTo(0, -0.17); tip.quadraticCurveTo(0.075, -0.05, 0.075, 0.0); tip.absarc(0, 0, 0.075, 0, Math.PI, false); tip.quadraticCurveTo(-0.075, -0.05, 0, -0.17);
  const ptr = new THREE.Group(); ptr.position.set(0, R + 0.115, 0.1);
  ptr.add(solid(new THREE.ExtrudeGeometry(tip, { depth: 0.035, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 4, curveSegments: 24 }), s.std({ color: 0xd8432b })));
  const pinHead = solid(new THREE.SphereGeometry(0.028, 24, 16), gold, 0, 0, 0.05); ptr.add(pinHead); g.add(ptr);
  if (stand) {
    g.add(solid(block(0.13, R * 2 + 0.36, 0.05, 0.05, 0.012), wood, 0, -0.04, -0.075));
    const foot = solid(block(0.86, 0.09, 0.42, 0.045, 0.015), wood, 0, -R - 0.21, -0.02); g.add(foot);
  }
  (parent ?? s.stage).add(g);
  const ghost = new THREE.Group(); s.stage.add(ghost); // tells the renderer how fast the wheel turns, so blur stays smooth
  g.turn = (a) => { spin.rotation.z = -a; ghost.position.copy(g.position); ghost.rotation.z = -a; ghost.scale.copy(g.scale); };
  /** Slides a wedge towards the camera and outwards. */
  g.pull = (i, z, out = 0, k = 1) => { const w = wedges[i], m = w.userData.mid; w.position.set(Math.cos(m) * out, Math.sin(m) * out, z); w.scale.setScalar(k); };
  g.angleTo = (i) => -mids[i];
  g.flap = (k) => { ptr.rotation.z = k; };
  /** How far the pointer is bent when the wheel stands at angle a, moving at v rad/s. */
  g.bend = (a, v) => { const near = Math.min(...pegs.map((q) => { const d = (((q + a) % TAU) + TAU) % TAU; return d < 0.02 ? 0.02 - d : TAU - d > 0.16 ? 1 : TAU - d; })); return clamp(v / 1.5) * 0.5 * Math.max(0, 1 - near / 0.16) ; };
  g.pegs = pegs; g.wedges = wedges;
  return g;
}

/** A coupon with two bites taken out of its sides. draw and back paint 320 x 150 points. */
export function ticket(s, draw, back, { k = 0.0035, edge = 0xffffff, w = 320, h = 150, parent } = {}) {
  const g = new THREE.Group(), W = (w * k) / 2, H = (h * k) / 2, r = 0.05, b = 0.045, sh = new THREE.Shape();
  sh.moveTo(-W + r, -H); sh.lineTo(W - r, -H); sh.absarc(W - r, -H + r, r, -Math.PI / 2, 0, false); sh.lineTo(W, -b); sh.absarc(W, 0, b, -Math.PI / 2, Math.PI / 2, true);
  sh.lineTo(W, H - r); sh.absarc(W - r, H - r, r, 0, Math.PI / 2, false); sh.lineTo(-W + r, H); sh.absarc(-W + r, H - r, r, Math.PI / 2, Math.PI, false); sh.lineTo(-W, b); sh.absarc(-W, 0, b, Math.PI / 2, -Math.PI / 2, true);
  sh.lineTo(-W, -H + r); sh.absarc(-W + r, -H + r, r, Math.PI, Math.PI * 1.5, false);
  const body = new THREE.ExtrudeGeometry(sh, { depth: 0.014, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.004, bevelSegments: 3, curveSegments: 18 }); body.translate(0, 0, -0.007);
  g.add(solid(body, s.std({ color: edge })));
  [draw, back].forEach((fn, i) => {
    if (!fn) return;
    const f = surface(w, h, 3.4); f.draw(fn);
    const geo = new THREE.ShapeGeometry(sh, 18), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let j = 0; j < p.count; j++) uv.setXY(j, p.getX(j) / (2 * W) + 0.5, p.getY(j) / (2 * H) + 0.5);
    const m = solid(geo, paper(f.map, 0.6), 0, 0, i ? -0.0118 : 0.0118); m.castShadow = false; if (i) m.rotation.x = Math.PI; g.add(m);
  });
  (parent ?? s.stage).add(g);
  return g;
}

export const coupon = (big, small) => (c) => {
  box(c, 0, 0, 320, 150, 0, '#ffffff');
  text(c, big, 160, small ? 82 : 98, 66, { w: 700, align: 'center', fill: '#573600', track: -0.05 });
  if (small) text(c, small, 160, 122, 25, { w: 600, align: 'center', fill: '#a86400', track: 0.03 });
};

/** A rubber stamp; its rubber is at the origin, the handle points along +z. */
export function stamp(s, { parent } = {}) {
  const g = new THREE.Group(), wood = s.std({ color: 0x8a4b22 }), dark = s.std({ color: 0x573600 });
  g.add(solid(block(0.5, 0.26, 0.03, 0.04, 0.006), s.std({ color: 0x0f7a4e }), 0, 0, 0.015), solid(block(0.54, 0.3, 0.1, 0.05, 0.015), wood, 0, 0, 0.08));
  const pts = [[0, 0.62], [0.05, 0.615], [0.09, 0.58], [0.1, 0.53], [0.085, 0.47], [0.055, 0.4], [0.045, 0.32], [0.055, 0.24], [0.1, 0.17], [0.125, 0.13]].reverse().map(([x, y]) => new THREE.Vector2(x, y));
  const handle = solid(new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(48), 44), dark); handle.material.side = THREE.DoubleSide; handle.rotation.x = Math.PI / 2; g.add(handle);
  (parent ?? s.stage).add(g);
  return g;
}

/** An open gift box with its lid as a separate group: box.lid. Base stands on y = 0. */
export function gift(s, { size = 0.8, parent } = {}) {
  const g = new THREE.Group(), a = size, h = size * 0.62, d = size * 0.72, th = 0.03;
  const skin = s.std({ color: 0xfff7e8 }), inner = s.std({ color: 0x8a5200 }), rib = s.std({ color: 0xc2402a });
  g.add(solid(block(a, h, th, 0.012, 0.006), skin, 0, h / 2, d / 2), solid(block(a, h, th, 0.012, 0.006), skin, 0, h / 2, -d / 2), solid(block(a, th, d, 0.01, 0.005), inner, 0, th / 2, 0));
  for (const x of [-1, 1]) g.add(solid(new THREE.BoxGeometry(th, h, d), skin, x * (a / 2 - th / 2), h / 2, 0));
  g.add(solid(new THREE.BoxGeometry(a * 0.15, h, 0.006), rib, 0, h / 2, d / 2 + th / 2 + 0.002));
  const lid = new THREE.Group(); lid.position.y = h;
  lid.add(solid(block(a + 0.07, 0.15, d + 0.1, 0.025, 0.012), skin, 0, 0.055, 0), solid(new THREE.BoxGeometry(a * 0.15, 0.154, d + 0.106), rib, 0, 0.056, 0), solid(new THREE.BoxGeometry(a + 0.076, 0.154, a * 0.15), rib, 0, 0.056, 0));
  for (const x of [-1, 1]) { const loop = solid(new THREE.TorusGeometry(0.095, 0.026, 16, 48), rib, x * 0.095, 0.2, 0); loop.scale.set(1.15, 0.72, 1.5); loop.rotation.z = x * 0.4; lid.add(loop); }
  lid.add(solid(new THREE.SphereGeometry(0.045, 28, 18), rib, 0, 0.16, 0));
  g.add(lid); g.lid = lid; g.h = h;
  (parent ?? s.stage).add(g);
  return g;
}

/** A round portrait at x, y with diameter d; drawn a touch large so the photo's own edge never shows. */
export const portrait = (c, img, x, y, d) => { c.save(); c.beginPath(); c.arc(x + d / 2, y + d / 2, d / 2, 0, 7); c.clip(); const m = d * 0.08; image(c, img, x - m, y - m, d + 2 * m, d + 2 * m, 0, 0.4); c.restore(); };
