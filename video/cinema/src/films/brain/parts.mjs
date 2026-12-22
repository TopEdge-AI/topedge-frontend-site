/** Drawing and motion helpers for the AI Brain and Intent Detection films. */
import { show, tapAt, wrapText, clamp, lerp, prog, spring, E, box, text, icon, THREE } from '../../kit';
import { VIOLET, OK, MUTE } from '../../studio';

export const PI = Math.PI, SOFT = '#f2ecff', WA = '#d6f7c6';
export const grad = (c, w, h, a = '#9a63ff', b = '#6421d8') => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, h); };
/** Icon and label, centred as one. */
export const both = (c, w, h, ic, str, { size = 25, fg = '#fff', gap = 12, weight = 620 } = {}) => {
  c.font = `${weight} ${size}px Geist`; c.letterSpacing = `${-0.02 * size}px`;
  const tw = c.measureText(str).width, is = ic ? size * 1.15 : 0, x = (w - tw - (ic ? is + gap : 0)) / 2;
  if (ic) icon(c, ic, x, h / 2 - is / 2, is, fg, 2.3);
  text(c, str, x + (ic ? is + gap : 0), h / 2 + size * 0.355, size, { w: weight, fill: fg, track: -0.02 });
};
export const badge = (c, name, x, y, s = 60, bg = SOFT, fg = VIOLET) => { box(c, x, y, s, s, s * 0.3, bg); icon(c, name, x + s * 0.27, y + s * 0.27, s * 0.46, fg, 2.1); };
export const headline = (c, name, title, sub) => { badge(c, name, 34, 32, 62); text(c, title, 112, sub ? 60 : 73, 29, { w: 650, track: -0.035 }); if (sub) text(c, sub, 112, 87, 19, { fill: MUTE }); };
export const tick = (c, x, y, s, k = 1, color = '#fff', lw = 0.15) => { if (k <= 0) return; c.save(); c.strokeStyle = color; c.lineWidth = s * lw; c.lineCap = c.lineJoin = 'round'; c.setLineDash([s * 1.6]); c.lineDashOffset = s * 1.6 * (1 - k); c.beginPath(); c.moveTo(x - s * 0.36, y + s * 0.02); c.lineTo(x - s * 0.08, y + s * 0.28); c.lineTo(x + s * 0.4, y - s * 0.26); c.stroke(); c.restore(); };
/** The product's switch, w wide. */
export const sw = (c, x, y, w, k, on = VIOLET) => { const h = w * 0.56; box(c, x, y, w, h, h / 2, '#cbd0da'); c.save(); c.globalAlpha = clamp(k); box(c, x, y, w, h, h / 2, on); c.restore(); c.save(); c.shadowColor = 'rgba(20,0,60,.3)'; c.shadowBlur = 5; c.shadowOffsetY = 2; c.beginPath(); c.arc(lerp(x + h / 2, x + w - h / 2, k), y + h / 2, h * 0.39, 0, 7); c.fillStyle = '#fff'; c.fill(); c.restore(); };
export const ticks = (c, x, y, col = '#2f9be8') => { c.strokeStyle = col; c.lineWidth = 2.4; c.lineCap = 'round'; for (const o of [0, 6]) { c.beginPath(); c.moveTo(x + o, y); c.lineTo(x + 5 + o, y + 5); c.lineTo(x + 14 + o, y - 6); c.stroke(); } };
/** Lines of text at one size. */
export const lines = (c, str, x, y, max, size, o = {}) => { c.font = `${o.w ?? 400} ${size}px Geist`; c.letterSpacing = `${-0.011 * size}px`; const r = wrapText(c, str, max); r.forEach((l, i) => text(c, l, x, y + i * size * (o.lead ?? 1.34), size, o)); return r.length; };
export const typed = (t, at, str, rate = 24) => str.slice(0, Math.floor(clamp((t - at) * rate, 0, str.length)));
/** WhatsApp's paper with nothing on it. */
export const chatWall = (c, w, h, y = 0) => { c.fillStyle = '#efe7dc'; c.fillRect(0, y, w, h - y); };

/** One finger that works on a panel. path: [t, x, y, z?] in panel points, it arrives at each t. */
export const hand = (s, size = 0.13) => {
  const f = s.finger({ size }), v = new THREE.Vector3();
  return (p, t, path, taps, end) => {
    const seen = clamp(show(t, path[0][0] - 0.55, end, { bounce: 0, dur: 0.6 }));
    let [, x, y, z = 0.2] = path[0];
    for (let i = 1; i < path.length; i++) { const [at, X, Y, Z = 0.2] = path[i], k = prog(t, Math.max(path[i - 1][0] + 0.1, at - 0.6), at - 0.08, E.move); x = lerp(x, X, k); y = lerp(y, Y, k); z = lerp(z, Z, k); }
    p.updateMatrix(); v.set(...p.at(x + (1 - seen) * 130, y + (1 - seen) * 130, z)).applyMatrix4(p.matrix);
    f.set(v.x, v.y, v.z + 0.02, Math.max(0, ...taps.map((a) => tapAt(t, a))), seen);
  };
};
/** Swings a piece down from its top edge, like the next fold of a leaflet. k 0 edge-on, 1 flat. */
export const hinge = (m, k, home = m.position.clone()) => { const h = m.userData.h, a = (1 - k) * PI * 0.5; m.rotation.x = -a; m.position.set(home.x, home.y + h / 2 - (Math.cos(a) * h) / 2, home.z + (Math.sin(a) * h) / 2); m.visible = k > 0.01; };
/** Half a turn with a hop, for pieces with a back. */
export const turn = (m, t, at, dir = 1, hop = 0.2, k = spring(t, at, 0.85, 0.2)) => { m.rotation.x = dir * PI * k; m.position.z += hop * Math.sin(clamp(prog(t, at, at + 0.7, E.linear)) * PI); };
