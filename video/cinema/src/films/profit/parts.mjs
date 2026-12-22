/**
 * What the profit films share. Every figure is on the product's own Profit & costs screens (public/pnl), and they add up:
 * revenue 16,349 = product, packaging and delivery 11,153 + marketing 400 + return losses 272 + fees, fixed and messages 962 + net profit 3,562.
 */
import { clamp, lerp, E, text, INK } from '../../studio';
export const REVENUE = 16349, NET = 3562;
export const COSTS = [['Product & delivery', 11153, 'package'], ['Marketing', 400, 'megaphone'], ['Return losses (RTO)', 272, 'undo-2'], ['Fees & fixed costs', 962, 'credit-card']];
export const BLUE = '#6366f1', ORANGE = '#f97316', GREEN = '#0fb07c', GREEN_INK = '#0a7a50';
export const money = (n, d = 0) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })}`;
export const violet = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
/** A number on drums. spin(i) 0..1 turns digit i through whole turns and lands on the same figure. */
export function drums(c, str, x, y, size, spin, { w = 640, fill = INK, turns = 2, back = '#ffffff' } = {}) {
  c.font = `${w} ${size}px Geist`; c.letterSpacing = '0px';
  const lh = size * 1.12, zero = c.measureText('0').width; let i = 0;
  for (const ch of str) {
    const digit = /\d/.test(ch), adv = digit ? zero * 0.97 : c.measureText(ch).width * 0.96;
    if (!digit) { text(c, ch, x, y, size, { w, fill, track: 0 }); x += adv; continue; }
    const k = clamp(spin(i++)), v = (Number(ch) + turns * 10 * E.camera(k)) % 10, f = Math.floor(v), q = v - f;
    c.save(); c.beginPath(); c.rect(x - 1, y - size * 0.84, adv + 2, size * 1.04); c.clip();
    text(c, String(f % 10), x + adv / 2, y - q * lh, size, { w, fill, track: 0, align: 'center' }); text(c, String((f + 1) % 10), x + adv / 2, y + (1 - q) * lh, size, { w, fill, track: 0, align: 'center' });
    if (k > 0.02 && k < 0.98) { const g = c.createLinearGradient(0, y - size * 0.84, 0, y + size * 0.2); g.addColorStop(0, back); g.addColorStop(0.3, back + '00'); g.addColorStop(0.7, back + '00'); g.addColorStop(1, back); c.fillStyle = g; c.fillRect(x - 1, y - size * 0.84, adv + 2, size * 1.04); }
    c.restore(); x += adv;
  }
  return x;
}
/** A smooth line through points. */
export const curve = (c, pts) => { const p = (i) => pts[clamp(i, 0, pts.length - 1)]; c.beginPath(); pts.forEach(([x, y], i) => { if (!i) return c.moveTo(x, y); const a = p(i - 2), b = p(i - 1), d = p(i + 1); c.bezierCurveTo(b[0] + (x - a[0]) / 6, b[1] + (y - a[1]) / 6, x - (d[0] - b[0]) / 6, y - (d[1] - b[1]) / 6, x, y); }); };
export { lerp };
