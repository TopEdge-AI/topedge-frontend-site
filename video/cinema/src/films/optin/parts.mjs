/** Urban Thread's storefront and the opt-in pieces that appear on it. */
import { box, text, icon, INK, MUTE, HAIR, OK, VIOLET, clamp } from '../../studio';
import { image, tag } from '../../kit';

export const PHONE_NO = '98765 43210';
export const violet = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
export function tick(c, x, y, s, k, color = '#fff', lw = 5) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = color; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.setLineDash([50]); c.lineDashOffset = 50 * (1 - k); c.beginPath(); c.moveTo(-15, 0); c.lineTo(-5, 10); c.lineTo(15, -11); c.stroke(); c.restore();
}
/** The consent box: empty until the shopper taps it. */
export function consent(c, x, y, k, { size = 44, l1 = 'Send me WhatsApp offers', l2 = 'from Urban Thread', fs = 23 } = {}) {
  box(c, x, y, size, size, 12, '#fff', '#c9c3d4', 3); if (k > 0) { c.globalAlpha = clamp(k * 2); box(c, x, y, size, size, 12, OK); c.globalAlpha = 1; tick(c, x + size / 2, y + size / 2, 0.82, k); }
  text(c, l1, x + size + 16, y + (l2 ? 16 : 31), fs, { w: 500 }); if (l2) text(c, l2, x + size + 16, y + 16 + fs * 1.25, fs, { fill: MUTE });
}
/** +91 and the number, typed to n characters. */
export function number(c, w, h, n, on = 0, size = 30, color = VIOLET) {
  box(c, 0, 0, w, h, 0, '#fff'); c.strokeStyle = on > 0.5 ? color : '#dcd7e4'; c.lineWidth = on > 0.5 ? 4 : 2.5; c.beginPath(); c.roundRect(2, 2, w - 4, h - 4, 19); c.stroke();
  c.save(); c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 17); c.clip(); c.fillStyle = '#f4f2f8'; c.fillRect(0, 0, 92, h); c.restore();
  const y = h / 2 + size * 0.36; text(c, '+91', 24, y, size * 0.9, { w: 600 }); if (n > 0) { text(c, PHONE_NO.slice(0, n), 112, y, size, { w: 560 }); return 114 + c.measureText(PHONE_NO.slice(0, n)).width; } text(c, 'Mobile number', 112, y, size * 0.87, { fill: '#a39dae' }); return 112;
}
export function shopBrand(c, x, y, size = 20, align = 'left', fill = INK) { text(c, 'URBAN THREAD', x, y, size, { w: 700, track: 0.09, align, fill }); }
/** The product page on a phone, 393 x 852. dim 0..1 darkens it behind a popup; scroll in points. */
export function store(c, art, { dim = 0, scroll = 0 } = {}) {
  box(c, 0, 0, 393, 852, 0, '#fff'); c.save(); c.translate(0, -scroll);
  image(c, art.photo, 0, 118, 393, 430, 0, 0.3);
  text(c, 'Sky Linen Shirt', 22, 596, 30, { w: 650, track: -0.03 }); text(c, '₹2,419', 22, 634, 26, { w: 560 }); ['S', 'M', 'L', 'XL'].forEach((z, i) => { box(c, 22 + i * 62, 656, 52, 48, 13, i === 1 ? INK : '#fff', i === 1 ? INK : '#d8d3e0', 2); text(c, z, 48 + i * 62, 688, 21, { w: 600, align: 'center', fill: i === 1 ? '#fff' : INK }); });
  box(c, 22, 726, 349, 66, 33, INK); text(c, 'Add to cart', 196, 768, 25, { w: 620, align: 'center', fill: '#fff' }); c.restore();
  box(c, 0, 0, 393, 116, 0, '#fff'); c.fillStyle = HAIR; c.fillRect(0, 115, 393, 1.5); text(c, '9:12', 58, 35, 17, { w: 600, align: 'center' });
  icon(c, 'menu', 20, 70, 27, INK, 2); shopBrand(c, 196, 91, 19, 'center'); icon(c, 'shopping-bag', 346, 70, 27, INK, 2);
  if (dim > 0) { c.fillStyle = `rgba(18,12,34,${0.5 * dim})`; c.fillRect(0, 0, 393, 852); }
  box(c, 134, 12, 125, 36, 18, '#000'); box(c, 127, 838, 139, 5, 2.5, dim > 0.5 ? '#fff' : '#000');
}
/** A coupon with a torn stub. */
export function ticket(c, w, h, code, { sub = 'Your code', bg = '#efe7ff', fg = '#5a22c4' } = {}) {
  c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.fillRect(0, 0, 74, h); icon(c, 'ticket', 17, h / 2 - 20, 40, '#fff', 2);
  c.fillStyle = bg; for (let y = 14; y < h; y += 24) { c.beginPath(); c.arc(74, y, 6, 0, 7); c.fill(); }
  text(c, sub, 104, h / 2 - 16, 22, { w: 500, fill: fg }); text(c, code, 104, h / 2 + 28, 41, { w: 700, fill: fg, track: 0.02 });
}
export { tag, image };
