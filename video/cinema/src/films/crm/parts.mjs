/** Shared by the audience and pixel films: the product's small controls, and the move that carries a piece from one screen to another. */
import { THREE, box, text, icon, INK, VIOLET, MUTE, HAIR, OK, clamp, lerp } from '../../studio';
import { image } from '../../kit';

/** Status pill with a hairline rim, the way the tables draw it. Returns its width. */
const KIND = { ok: ['#e3f9ec', '#a9e9c4', '#0b7a45'], violet: ['#f3edff', '#d6c4ff', '#6326cf'], blue: ['#e9edff', '#c2ccff', '#3b3fc4'], cyan: ['#e0f8fb', '#a5e6ee', '#0b7285'], amber: ['#fff4d9', '#fbd88a', '#96540a'], red: ['#ffeaee', '#ffc2cd', '#c81e46'], grey: ['#f4f3f7', '#e2dfe9', '#6d6878'] };
export function pill(c, s, x, y, { size = 22, kind = 'violet', align = 'left', dot, w: weight = 600 } = {}) {
  const [bg, rim, fg] = KIND[kind]; c.font = `${weight} ${size}px Geist`; c.letterSpacing = `${-0.011 * size}px`;
  const tw = c.measureText(s).width, pad = size * 0.75, w = tw + pad * 2 + (dot ? size * 0.75 : 0), h = size * 1.9, X = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  box(c, X, y, w, h, h / 2, bg, rim, 1.6);
  if (dot) { c.beginPath(); c.arc(X + pad + size * 0.2, y + h / 2, size * 0.23, 0, 7); c.fillStyle = fg; c.fill(); }
  text(c, s, X + pad + (dot ? size * 0.75 : 0), y + h / 2 + size * 0.355, size, { w: weight, fill: fg }); return w;
}
export const violet = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
export const line = (c, x, y, w) => { c.fillStyle = HAIR; c.fillRect(x, y, w, 1.6); };
/** Priya's photo, or the grey outline of someone not known yet. */
export function face(c, art, x, y, s) {
  if (art) { c.beginPath(); c.arc(x + s / 2, y + s / 2, s / 2, 0, 7); c.fillStyle = '#ece4ff'; c.fill(); image(c, art, x, y, s, s, s / 2, 0.4); }
  else { box(c, x, y, s, s, s / 2, '#eeecf2'); icon(c, 'user-2', x + s * 0.24, y + s * 0.23, s * 0.52, '#a09aae', 2); }
}
export const TIER = { grey: '#8f8a9c', amber: '#f0a01e', violet: '#7c3aed' };
/** The product's score card: number, tier, bar. */
export function score(c, w, h, n, tier, color) {
  text(c, `${Math.round(n)}`, w / 2, h * 0.46, h * 0.4, { w: 550, align: 'center', track: -0.03 });
  text(c, tier, w / 2, h * 0.7, h * 0.17, { w: 620, align: 'center', fill: color });
  box(c, w * 0.1, h * 0.82, w * 0.8, h * 0.06, h * 0.03, '#ece9f1'); box(c, w * 0.1, h * 0.82, w * 0.8 * n / 100, h * 0.06, h * 0.03, color);
}
export const tick = (c, x, y, s, k = 1, color = '#fff', lw = 0.13) => { if (k <= 0) return; c.strokeStyle = color; c.lineWidth = s * lw; c.lineCap = c.lineJoin = 'round'; c.setLineDash([s * 1.3]); c.lineDashOffset = s * 1.3 * (1 - k); c.beginPath(); c.moveTo(x + s * 0.16, y + s * 0.53); c.lineTo(x + s * 0.4, y + s * 0.76); c.lineTo(x + s * 0.86, y + s * 0.26); c.stroke(); c.setLineDash([]); };

const v = new THREE.Vector3(), a = new THREE.Vector3(), q = new THREE.Quaternion(), r = new THREE.Quaternion();
/** Where a point of a placed prop is in the room. */
export const spot = (o, p) => v.set(...p).multiplyScalar(o.scale.x).applyEuler(o.rotation).add(o.position).toArray();
/** Carries a stage piece from a point on prop A to a point on prop B; k 0..1, arc lifts it towards the lens on the way. */
export function carry(piece, A, pa, B, pb, k, { arc = 0.4, s0 = 1, s1 = 1 } = {}) {
  a.fromArray(spot(A, pa)); v.fromArray(spot(B, pb)); piece.position.lerpVectors(a, v, k); piece.position.z += arc * Math.sin(clamp(k) * Math.PI);
  q.setFromEuler(A.rotation); r.setFromEuler(B.rotation); piece.quaternion.slerpQuaternions(q, r, clamp(k));
  piece.scale.setScalar(lerp(A.scale.x * s0, B.scale.x * s1, k)); piece.visible = true;
}
