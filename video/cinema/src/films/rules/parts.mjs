/** Chat rules and inbox parts: teammates, condition chips, bubbles, buttons. */
import { box, text, icon, VIOLET, INK, MUTE, HAIR } from '../../studio';

let probe;
/** Width of a string, so chips can sit inside a sentence. */
export const tw = (s, size, w = 400, track = -0.011) => { probe ??= new OffscreenCanvas(4, 4).getContext('2d'); probe.font = `${w} ${size}px Geist`; probe.letterSpacing = `${size * track}px`; return probe.measureText(s).width; };
/** The product's violet button. */
export const violet = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
export const tick = (c, x, y, s, k = 1, color = '#fff', lw = 5) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = color; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.setLineDash([50]); c.lineDashOffset = 50 * (1 - k); c.beginPath(); c.moveTo(-15, 0); c.lineTo(-5, 10); c.lineTo(15, -11); c.stroke(); c.restore(); };

/** The team on the product screens. */
export const TEAM = { 'Neha Kapoor': ['#ffd9b8', '#8a3f0c'], 'Aisha Khan': ['#d9d2ff', '#4a2ab0'] };
export const face = (c, name, x, y, d) => { const [bg, fg] = TEAM[name] ?? ['#e6e3ec', '#55505f']; c.beginPath(); c.arc(x + d / 2, y + d / 2, d / 2, 0, 7); c.fillStyle = bg; c.fill(); text(c, name.split(' ').map((v) => v[0]).join(''), x + d / 2, y + d * 0.645, d * 0.4, { w: 640, align: 'center', fill: fg, track: -0.02 }); };
/** message contains "exchange", as printed on a rule. */
export const cond = (c, word, w, h, { on = 0 } = {}) => {
  box(c, 0, 0, w, h, 0, '#fffbe8'); if (on) { c.globalAlpha = on; c.fillStyle = '#ffc93c'; c.fillRect(0, 0, w, h); c.globalAlpha = 1; }
  c.strokeStyle = '#ffe08a'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(1.5, 1.5, w - 3, h - 3, h / 2 - 1); c.stroke();
  const s = h * 0.42, y = h / 2 + s * 0.36; icon(c, 'zap', h * 0.32, h / 2 - s * 0.5, s, '#d98300', 2.4);
  let x = h * 0.32 + s * 1.25; for (const [str, wt, f] of [['message', 620, '#6b2f06'], ['contains', 400, '#a4662c'], [`"${word}"`, 680, '#6b2f06']]) { text(c, str, x, y, s, { w: wt, fill: f }); x += tw(str, s, wt) + s * 0.34; }
};
export const condW = (word, h) => { const s = h * 0.42; return h * 0.32 + s * 1.25 + tw('message', s, 620) + tw('contains', s) + tw(`"${word}"`, s, 680) + s * 0.68 + h * 0.4; };
export const hair = (c, w, h, r, color = HAIR, lw = 2) => { c.strokeStyle = color; c.lineWidth = lw; c.beginPath(); c.roundRect(lw / 2, lw / 2, w - lw, h - lw, r); c.stroke(); };
export { VIOLET, INK, MUTE };
/** Lift a panel's pieces straight up, so words printed around them stay aligned. */
export const lift = (p, o, extra = {}) => { for (const [id, m] of Object.entries(p.part)) { const [x, y, z] = m.userData.home; m.position.set(x, y, z + m.userData.lift * (typeof o === 'function' ? o(id) : o) + (extra[id] ?? 0)); } };
