/** Pieces of the journey and campaign screens, shared by both pages. Points, drawn the way the product draws them. */
import { box, text, icon, HAIR, MUTE, OK, INK, prog } from '../../studio';

export const GREENBG = '#e4f7ed', GREENFG = '#0c7a45', LILAC = '#f1ebff', DEEP = '#6326cf';
export const violet = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
/** A tick that draws itself, k 0..1, s = width. */
export const tick = (c, x, y, s, k, color = '#fff', lw = 5) => {
  if (k <= 0) return;
  c.save(); c.strokeStyle = color; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.setLineDash([s * 1.7]); c.lineDashOffset = s * 1.7 * (1 - k);
  c.beginPath(); c.moveTo(x, y + s * 0.42); c.lineTo(x + s * 0.34, y + s * 0.74); c.lineTo(x + s, y); c.stroke(); c.restore();
};
/** Icon on a soft square. art: an image instead of an icon. */
export const glyph = (c, name, x, y, s, { bg = LILAC, fg = '#7c3aed', art, lw = 2.1 } = {}) => {
  box(c, x, y, s, s, s * 0.3, bg);
  if (art) c.drawImage(art, x + s * 0.18, y + s * 0.18, s * 0.64, s * 0.64); else icon(c, name, x + s * 0.24, y + s * 0.24, s * 0.52, fg, lw);
};
/** Hairline round a card, coloured when on. */
export const rim = (c, w, h, r, on = 0, color = '#7c3aed') => {
  c.strokeStyle = HAIR; c.lineWidth = 2; c.beginPath(); c.roundRect(1.5, 1.5, w - 3, h - 3, r - 1); c.stroke();
  if (on > 0.01) { c.save(); c.globalAlpha = Math.min(1, on); c.strokeStyle = color; c.lineWidth = 4; c.beginPath(); c.roundRect(2.5, 2.5, w - 5, h - 5, r - 1); c.stroke(); c.restore(); }
};
/** Checkbox. */
export const check = (c, x, y, s, k) => {
  box(c, x, y, s, s, s * 0.26, '#fff', '#cfc8dc', 2.4);
  if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k * 1.6); box(c, x - 1, y - 1, s + 2, s + 2, s * 0.28, '#7c3aed'); c.restore(); tick(c, x + s * 0.25, y + s * 0.3, s * 0.5, k, '#fff', s * 0.13); }
};
/** The turned-over side of a status pill. */
export const okBack = (label, w, h, size = 20) => (c) => { box(c, 0, 0, w, h, 0, '#16a45c'); const s = size * 0.9; c.font = `620 ${size}px Geist`; const tw = c.measureText(label).width, x = (w - tw - s - size * 0.5) / 2; tick(c, x, h / 2 - s * 0.36, s, 1, '#fff', size * 0.17); text(c, label, x + s + size * 0.5, h / 2 + size * 0.36, size, { w: 620, fill: '#fff' }); };
export const front = (label, w, h, size, fg, dot) => (c) => { if (dot) { c.beginPath(); c.arc(size * 1.05, h / 2, size * 0.28, 0, 7); c.fillStyle = dot; c.fill(); } text(c, label, dot ? w / 2 + size * 0.45 : w / 2, h / 2 + size * 0.36, size, { w: 600, align: 'center', fill: fg }); };
/** Turn a piece over with a small hop. k is the spring, hop 0..1 the linear time of the turn. */
export const turn = (m, k, hop, high = 0.16) => { m.rotation.x = Math.PI * k; m.position.z += high * Math.sin(Math.max(0, Math.min(1, hop)) * Math.PI); };
export const hop = (t, at, d = 0.7) => Math.max(0, Math.min(1, (t - at) / d));
