import { THREE, clamp } from '../../kit';
/** A wall clock with solid hands. clock.set(k): k whole turns of the long hand. */
export function clock(s, { size = 0.7, parent } = {}) {
  const n = 200, g = s.card({ w: n, h: n, r: n / 2, d: 0.1, k: size / n, parent, draw: (c) => {
    c.beginPath(); c.arc(100, 100, 90, 0, 7); c.strokeStyle = '#ece8f4'; c.lineWidth = 8; c.stroke();
    c.lineCap = 'round'; c.strokeStyle = '#bdb5cc'; c.lineWidth = 6;
    for (let i = 0; i < 12; i += 3) { const a = (i * Math.PI) / 6; c.beginPath(); c.moveTo(100 + Math.sin(a) * 66, 100 - Math.cos(a) * 66); c.lineTo(100 + Math.sin(a) * 74, 100 - Math.cos(a) * 74); c.stroke(); }
  } });
  const hand = (l, w, color, z) => { const h = new THREE.Group(), m = new THREE.Mesh(new THREE.CapsuleGeometry(w, l, 6, 14), s.std({ color })); m.position.y = l / 2; m.castShadow = true; h.add(m); h.position.z = z; g.add(h); return h; };
  const short = hand(size * 0.2, size * 0.03, '#0b0a10', 0.07), long = hand(size * 0.31, size * 0.022, s.tone.deep, 0.09);
  g.set = (k) => { long.rotation.z = -k * Math.PI * 2; short.rotation.z = -Math.PI / 3 - k * Math.PI / 6; };
  g.set(0);
  return g;
}
