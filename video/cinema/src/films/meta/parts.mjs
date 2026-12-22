/** Meta Manager screen parts: status pills, template rows, category pills, the QR. */
import { box, text, icon, VIOLET, INK, HAIR } from '../../studio';

let probe;
/** Width of a string, so chips can sit inside a sentence. */
export const tw = (s, size, w = 400, track = -0.011) => { probe ??= new OffscreenCanvas(4, 4).getContext('2d'); probe.font = `${w} ${size}px Geist`; probe.letterSpacing = `${size * track}px`; return probe.measureText(s).width; };
/** The product's violet button. */
export const violet = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
export const tick = (c, x, y, s, k = 1, color = '#fff', lw = 5) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = color; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.setLineDash([50]); c.lineDashOffset = 50 * (1 - k); c.beginPath(); c.moveTo(-15, 0); c.lineTo(-5, 10); c.lineTo(15, -11); c.stroke(); c.restore(); };

/** One status style everywhere: draft, in review, approved, rejected (labels from the library screen). */
export const STATUS = {
  Approved: { bg: '#def5e8', fg: '#0b7040', ic: 'check' }, 'In review': { bg: '#fff0d2', fg: '#8a5200', ic: 'clock' },
  Rejected: { bg: '#ffe2e2', fg: '#c01f2e', ic: 'alert-triangle' }, Draft: { bg: '#eeecf2', fg: '#5d5868', ic: 'pencil' },
};
export const status = (c, name, w, h, solid) => {
  const s = STATUS[name], fg = solid ? '#fff' : s.fg, size = h * 0.44, lw = tw(name, size, 620), i = h * 0.44, x = (w - lw - i - h * 0.17) / 2;
  box(c, 0, 0, w, h, 0, solid ?? s.bg); icon(c, s.ic, x, (h - i) / 2, i, fg, 2.6); text(c, name, x + i + h * 0.17, h / 2 + size * 0.36, size, { w: 620, fill: fg });
};
/** A library row: template tile, name, category. */
export const row = (c, name, cat, w, h) => {
  box(c, 0, 0, w, h, 0, '#fff'); c.strokeStyle = HAIR; c.lineWidth = 2; c.beginPath(); c.roundRect(1, 1, w - 2, h - 2, 22); c.stroke();
  box(c, 20, h / 2 - 30, 60, 60, 18, '#f2ecff'); icon(c, 'layout-template', 35, h / 2 - 15, 30, VIOLET, 2);
  text(c, name, 98, h / 2 - 5, 27, { w: 620, track: -0.03 });
  const mk = cat === 'Marketing'; text(c, cat, 98, h / 2 + 26, 20, { w: 560, fill: mk ? '#c0245f' : '#1f5fd0' });
};
export const QR = ['1111111010110010101111111', '1000001011111000101000001', '1011101011000101101011101', '1011101000011101101011101', '1011101011101010101011101', '1000001001000100001000001', '1111111010101010101111111', '0000000001011100000000000', '1001111110010011110010111', '0011100110110111000111110', '1101001100101101100011001', '1000110110110010000101111', '0111001100101001101000001', '1110000100000011110010010', '1111001101111111001011111', '1000100010010001001101101', '1000001101100011111110110', '0000000010011100100010110', '1111111011110000101010001', '1000001011101011100010011', '1011101010101111111110011', '1011101011100010111000011', '1011101000001010010011111', '1000001001100010001110111', '1111111010000110101001001'];
export const qr = (c, x, y, s, ink = INK) => { const n = QR.length, m = s / n; c.fillStyle = ink; QR.forEach((r, j) => [...r].forEach((v, i) => { if (v === '1') c.fillRect(x + i * m, y + j * m, m + 0.35, m + 0.35); })); };
/** Lift a panel's pieces straight up, so words printed around them stay aligned. */
export const lift = (p, o, extra = {}) => { for (const [id, m] of Object.entries(p.part)) { const [x, y, z] = m.userData.home; m.position.set(x, y, z + m.userData.lift * (typeof o === 'function' ? o(id) : o) + (extra[id] ?? 0)); } };
