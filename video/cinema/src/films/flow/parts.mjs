/** Flow Builder's own pieces: canvas nodes, ports, switches, buttons. */
import { box, text, icon, MUTE, HAIR, OK, VIOLET } from '../../studio';
import { tag } from '../../kit';

export const NODE = {
  entry: { fg: '#9a6206', line: '#f0d49a', tint: '#fff6e4', ic: 'hash' },
  choice: { fg: '#0c7c5b', line: '#a3dfca', tint: '#e9f9f2', ic: 'mouse-pointer-click' },
  shopify: { fg: '#0c7a45', line: '#a5dfbe', tint: '#e7f8ee', ic: 'package' },
  message: { fg: '#6326cf', line: '#d3c2f8', tint: '#f3eeff', ic: 'message-square' },
  human: { fg: '#b3263e', line: '#f3bcc4', tint: '#fff0f1', ic: 'headphones' },
};
/** A canvas node: tinted head, round icon, footer with its live dot. */
export function node(c, w, h, kind, title, sub, { foot, live = 1, line = 0 } = {}) {
  const n = NODE[kind], g = c.createLinearGradient(0, 0, 0, 120);
  g.addColorStop(0, n.tint); g.addColorStop(1, '#ffffff'); c.fillStyle = g; c.fillRect(0, 0, w, 120);
  c.strokeStyle = n.line; c.lineWidth = 5; c.beginPath(); c.roundRect(2, 2, w - 4, h - 4, 31); c.stroke();
  if (line > 0) { c.globalAlpha = line; c.strokeStyle = OK; c.lineWidth = 8; c.stroke(); c.globalAlpha = 1; }
  c.beginPath(); c.arc(62, 60, 31, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = n.line; c.lineWidth = 2; c.stroke();
  icon(c, n.ic, 46, 44, 32, n.fg, 2);
  text(c, title, 108, 56, 30, { w: 640, fill: n.fg, track: -0.03 }); text(c, sub, 108, 85, 21, { fill: MUTE });
  if (foot) { c.beginPath(); c.arc(40, h - 29, 6, 0, 7); c.fillStyle = live > 0.5 ? OK : '#a9a3b4'; c.fill(); text(c, live > 0.5 ? 'Live' : 'Draft', 55, h - 22, 21, { w: 600, fill: live > 0.5 ? '#0c7a45' : MUTE }); text(c, foot, live > 0.5 ? 103 : 113, h - 22, 21, { fill: MUTE }); }
}
export const port = (c, x, y, color = VIOLET, on = 0) => { c.beginPath(); c.arc(x, y, 11, 0, 7); c.fillStyle = on > 0.5 ? color : '#fff'; c.fill(); c.strokeStyle = color; c.lineWidth = 4; c.stroke(); };
export const violet = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
export const green = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1fb873'); g.addColorStop(1, '#0c8a50'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
export function tick(c, x, y, s, k, color = '#fff', lw = 5) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = color; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.setLineDash([50]); c.lineDashOffset = 50 * (1 - k); c.beginPath(); c.moveTo(-15, 0); c.lineTo(-5, 10); c.lineTo(15, -11); c.stroke(); c.restore();
}
export function toggle(c, x, y, k, { w = 82, h = 46, on = [124, 58, 237] } = {}) {
  const m = (a, b) => Math.round(a + (b - a) * k);
  box(c, x, y, w, h, h / 2, `rgb(${m(203, on[0])},${m(198, on[1])},${m(212, on[2])})`);
  c.save(); c.shadowColor = 'rgba(20,10,50,.28)'; c.shadowBlur = 8; c.shadowOffsetY = 3; c.beginPath(); c.arc(x + h / 2 + (w - h) * k, y + h / 2, h / 2 - 5, 0, 7); c.fillStyle = '#fff'; c.fill(); c.restore();
}
const MENU = ['Shop new arrivals', 'Track my order', 'Talk to us'];
export const CW = 480, CH = 522;
/** The welcome menu node. pick(t) lights a button, wired(t) fills its port. */
export const choice = (st, k, { pick = () => 0, wired = () => 0, live = () => 1, parent } = {}) => st.panel({ w: CW, h: CH, r: 34, k, d: 0.05, parent, base: (c, t) => {
  node(c, CW, CH, 'choice', 'Interaction', 'User choices', { foot: '· Welcome menu', live: live(t) });
  box(c, 26, 112, CW - 52, 344, 24, '#e6ddd0');
}, parts: {
  msg: { x: 36, y: 122, w: CW - 72, h: 124, r: 16, z: 0.1, draw: (c) => { text(c, 'Hi', 18, 38, 25); box(c, 48, 11, 146, 37, 10, '#efe7ff'); text(c, 'first_name', 121, 37, 24, { w: 560, fill: '#6326cf', align: 'center' }); text(c, 'Welcome to', 208, 38, 25); text(c, 'Urban Thread. What can we', 18, 72, 25); text(c, 'help you with today?', 18, 106, 25); } },
  ...Object.fromEntries(MENU.map((m, i) => [`b${i}`, { x: 36, y: 254 + i * 66, w: CW - 72, h: 60, r: 16, z: 0.16 + i * 0.05, d: 0.022, draw: (c, t) => {
    const on = i === 1 ? pick(t) : 0, w = CW - 72; if (on > 0) { c.globalAlpha = on; c.fillStyle = '#dcf6e7'; c.fillRect(0, 0, w, 60); c.globalAlpha = 1; }
    text(c, m, w / 2, 39, 26, { w: 600, align: 'center', fill: on > 0.5 ? '#0c7a45' : '#0a7ba6' }); port(c, w - 28, 30, on > 0.3 ? OK : VIOLET, i === 1 ? wired(t) : 0);
  } }])),
} });
export { tag, HAIR };
