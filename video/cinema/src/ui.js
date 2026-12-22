/** Product UI, drawn on canvas in phone points (393 x 852) at 3x or more. */
import * as THREE from 'three';
import { clamp, lerp, prog, spring, E } from '../../src/lib/time';
import LUCIDE from './lucide.json';

export const INK = '#0b0a10', MUTED = '#6d6a76', LINE = '#e9e7ee', GREEN = '#12894c';
const FONT = 'Geist';

/** Lucide outlines (ISC licence), 24 px grid. */
const ICONS = {
  lock: 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4',
  back: 'm15 18-6-6 6-6',
  video: 'm22 8-6 4 6 4V8ZM4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z',
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
  link: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3',
  wallet: 'M21 12V7H5a2 2 0 0 1 0-4h14v4M3 5v14a2 2 0 0 0 2 2h16v-5M18 12a2 2 0 0 0 0 4h4v-4Z',
  card: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM2 10h20',
  cash: 'M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM6 12h.01M18 12h.01',
  check: 'M20 6 9 17l-5-5',
  leave: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  plus: 'M5 12h14M12 5v14',
  mic: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3ZM19 10v2a7 7 0 0 1-14 0v-2M12 19v3',
  badge: 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z',
  tick: 'm8.4 12.2 2.4 2.4 4.8-4.9',
  star: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.300 9.300l6.100-.7z',
  bag: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0',
};

/** A canvas in points, wrapped as a texture. */
export function surface(w, h, scale = 3) {
  const canvas = new OffscreenCanvas(Math.round(w * scale), Math.round(h * scale));
  const c = canvas.getContext('2d');
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  map.premultiplyAlpha = true;
  return {
    c, map, w, h,
    draw(fn) {
      c.setTransform(scale, 0, 0, scale, 0, 0);
      c.clearRect(0, 0, w, h);
      c.globalAlpha = 1;
      fn(c);
      map.needsUpdate = true;
    },
  };
}

export const box = (c, x, y, w, h, r, fill, stroke, lw = 1) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
};
export const text = (c, s, x, y, size, { w = 400, fill = INK, align = 'left', track = -0.011 } = {}) => {
  c.font = `${w} ${size}px ${FONT}`;
  c.letterSpacing = `${size * track}px`;
  c.textAlign = align;
  c.fillStyle = fill;
  c.fillText(s, x, y);
};
/** Any Lucide icon by its file name, e.g. 'package-check'. */
const cache = {};
const lucide = (name) => (cache[name] ??= (() => {
  if (!LUCIDE[name]) throw new Error(`no icon ${name}`);
  const p = new Path2D();
  for (const [tag, a] of LUCIDE[name]) {
    const n = (k) => Number(a[k] ?? 0);
    if (tag === 'path') p.addPath(new Path2D(a.d));
    else if (tag === 'circle') { p.moveTo(n('cx') + n('r'), n('cy')); p.arc(n('cx'), n('cy'), n('r'), 0, Math.PI * 2); }
    else if (tag === 'ellipse') { p.moveTo(n('cx') + n('rx'), n('cy')); p.ellipse(n('cx'), n('cy'), n('rx'), n('ry'), 0, 0, Math.PI * 2); }
    else if (tag === 'rect') p.roundRect(n('x'), n('y'), n('width'), n('height'), n('rx') || n('ry'));
    else if (tag === 'line') { p.moveTo(n('x1'), n('y1')); p.lineTo(n('x2'), n('y2')); }
    else { a.points.trim().split(/[ ,]+/).map(Number).forEach((v, i, l) => i % 2 || p[i ? 'lineTo' : 'moveTo'](v, l[i + 1])); if (tag === 'polygon') p.closePath(); }
  }
  return p;
})());
export const icon = (c, name, x, y, size, color = INK, lw = 2, fill) => {
  c.save();
  c.translate(x, y);
  c.scale(size / 24, size / 24);
  const p = ICONS[name] ? new Path2D(ICONS[name]) : lucide(name);
  if (fill) { c.fillStyle = fill; c.fill(p); }
  if (color) { c.strokeStyle = color; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.stroke(p); }
  c.restore();
};
export const image = (c, img, x, y, w, h, r = 0, focusY = 0.5) => {
  c.save();
  c.beginPath(); c.roundRect(x, y, w, h, r); c.clip();
  const k = Math.max(w / img.width, h / img.height), iw = img.width * k, ih = img.height * k;
  c.drawImage(img, x + (w - iw) / 2, y + (h - ih) * focusY, iw, ih);
  c.restore();
};

function statusBar(c, time, color = INK) {
  text(c, time, 58, 35, 17, { w: 600, align: 'center', fill: color });
  box(c, 134, 12, 125, 36, 18, '#000');
  c.fillStyle = color;
  [5, 7.5, 10, 12.5].forEach((h, i) => { c.beginPath(); c.roundRect(301 + i * 5, 35 - h, 3.3, h, 1); c.fill(); });
  c.strokeStyle = color; c.lineWidth = 2.3; c.lineCap = 'butt';
  [9.4, 5.6].forEach((r) => { c.beginPath(); c.arc(333, 35, r, -Math.PI * 0.75, -Math.PI * 0.25); c.stroke(); });
  c.beginPath(); c.arc(333, 33.6, 2, 0, 7); c.fill();
  box(c, 348, 23, 24, 12, 3.8, null, color, 1.1);
  box(c, 350, 25, 17, 8, 2, color);
  box(c, 373.4, 27, 1.6, 4, 1, color);
}
const homeBar = (c, color = '#000') => box(c, 127, 837, 139, 5, 2.5, color);

/** Shopify-style mobile checkout. `press` 0..1 squeezes the pay button; `paid` runs the success beat. */
export function checkout(c, { art, press = 0, paid = 0, time = '7:44' }) {
  box(c, 0, 0, 393, 852, 0, '#fff');
  statusBar(c, time);
  box(c, 92, 62, 209, 32, 16, '#f3f2f6');
  icon(c, 'lock', 112, 71, 13, MUTED, 2.4);
  text(c, 'urbanthread.in', 204, 83, 14, { align: 'center', fill: '#3f3c48', w: 500 });
  text(c, 'URBAN THREAD', 24, 136, 16, { w: 700, track: 0.09 });
  icon(c, 'bag', 345, 121, 22, INK, 1.8);
  c.fillStyle = LINE; c.fillRect(0, 158, 393, 1);

  image(c, art.photo, 24, 180, 84, 96, 14, 0.3);
  text(c, 'Sky Linen Shirt', 126, 216, 18.5, { w: 600 });
  text(c, 'Size M', 126, 241, 15.5, { fill: MUTED });
  text(c, '₹2,419', 369, 216, 18.5, { w: 600, align: 'right' });
  c.fillStyle = LINE; c.fillRect(24, 298, 345, 1);

  text(c, 'Deliver to', 24, 330, 14.5, { fill: MUTED });
  text(c, 'Priya Sharma, Pune', 369, 330, 14.5, { align: 'right', w: 500 });
  c.fillStyle = LINE; c.fillRect(24, 350, 345, 1);

  text(c, 'Payment', 24, 388, 18.5, { w: 600 });
  [['wallet', 'UPI'], ['card', 'Card'], ['cash', 'Cash on delivery']].forEach(([ic, label], i) => {
    const y = 408 + i * 70;
    box(c, 24.75, y, 343.5, 58, 15, i ? '#fff' : '#fbfaff', i ? '#e2dfe8' : INK, i ? 1.2 : 1.8);
    icon(c, ic, 42, y + 18, 22, INK, 1.8);
    text(c, label, 78, y + 35, 16.5, { w: 500 });
    c.beginPath(); c.arc(343, y + 29, 10, 0, 7); c.fillStyle = i ? '#fff' : INK; c.fill();
    c.strokeStyle = i ? '#cfcbd8' : INK; c.lineWidth = 1.5; c.stroke();
    if (!i) { c.beginPath(); c.arc(343, y + 29, 4, 0, 7); c.fillStyle = '#fff'; c.fill(); }
  });

  text(c, 'Total', 24, 668, 16.5, { fill: MUTED });
  text(c, '₹2,419', 369, 668, 20, { w: 650, align: 'right' });
  const k = 1 - press * 0.035;
  c.save();
  c.translate(196.5, 733); c.scale(k, k);
  box(c, -172.5, -33, 345, 66, 19, press > 0.02 ? '#2a2733' : '#0b0a10');
  if (paid <= 0) text(c, 'Pay ₹2,419', 0, 7.5, 21, { w: 600, align: 'center', fill: '#fff' });
  c.restore();
  homeBar(c);

  if (paid > 0) {
    const up = prog(paid, 0, 0.5);
    c.save();
    c.globalAlpha = clamp(paid * 6);
    c.beginPath(); c.arc(196.5, 733 - up * 300, lerp(30, 900, up), 0, 7); c.clip();
    box(c, 0, 0, 393, 852, 0, '#fff');
    statusBar(c, time);
    const pop = spring(paid, 0.18, 0.55, 0.32);
    c.translate(196.5, 372); c.scale(pop, pop);
    c.beginPath(); c.arc(0, 0, 58, 0, 7); c.fillStyle = '#e3f7ec'; c.fill();
    c.beginPath(); c.arc(0, 0, 41, 0, 7); c.fillStyle = '#16a45c'; c.fill();
    c.setLineDash([60]); c.lineDashOffset = 60 * (1 - prog(paid, 0.32, 0.7));
    c.strokeStyle = '#fff'; c.lineWidth = 6.5; c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-17, 1); c.lineTo(-5, 13); c.lineTo(18, -12); c.stroke();
    c.restore();
    const word = prog(paid, 0.38, 0.85);
    c.globalAlpha = word;
    text(c, 'Payment received', 196.5, 480 + (1 - word) * 14, 25, { w: 600, align: 'center', track: -0.025 });
    text(c, '₹2,419 by UPI', 196.5, 511 + (1 - word) * 14, 17, { align: 'center', fill: MUTED });
    c.globalAlpha = 1;
    homeBar(c);
  }
}

/** Lock screen. `lit` 0..1 fades from always-on dim to full; `minutes` rolls the clock. */
export function lockScreen(c, { lit, minutes }) {
  const g = c.createLinearGradient(0, 0, 160, 852);
  g.addColorStop(0, '#d9c9ff'); g.addColorStop(0.42, '#8160f2'); g.addColorStop(1, '#22104f');
  c.fillStyle = '#000'; c.fillRect(0, 0, 393, 852);
  c.globalAlpha = lerp(0.1, 1, lit);
  c.fillStyle = g; c.fillRect(0, 0, 393, 852);
  c.globalAlpha = lerp(0.62, 1, lit);
  text(c, 'Friday, 18 December', 196.5, 118, 21, { w: 500, align: 'center', fill: '#fff' });
  // Each digit column rolls on its own, like a station clock.
  const m = 44 + minutes, whole = Math.floor(m + 1e-6), part = E.move(clamp(((m % 1) - 0.35) / 0.65));
  const show = (v) => `${7 + Math.floor(v / 60)}${String(v % 60).padStart(2, '0')}`;
  const now = show(whole), next = show(whole + 1);
  const xs = [100, 208, 285];
  c.save();
  c.beginPath(); c.rect(0, 138, 393, 104); c.clip();
  xs.forEach((x, i) => {
    const roll = now[i] === next[i] ? 0 : part;
    text(c, now[i], x, 226 - roll * 96, 104, { w: 640, align: 'center', fill: '#fff', track: -0.02 });
    if (roll) text(c, next[i], x, 226 + (1 - roll) * 96, 104, { w: 640, align: 'center', fill: '#fff', track: -0.02 });
  });
  text(c, ':', 155, 217, 96, { w: 600, align: 'center', fill: '#fff' });
  c.restore();
  c.globalAlpha = 1;
  box(c, 134, 12, 125, 36, 18, '#000');
  c.globalAlpha = lerp(0.3, 1, lit);
  homeBar(c, '#fff');
  c.globalAlpha = 1;
}

const DOODLES = ['bag', 'star', 'plus', 'link', 'card', 'phone', 'check', 'lock'];
export function chat(c, { time = '8:09' }) {
  box(c, 0, 0, 393, 852, 0, '#efe8df');
  c.globalAlpha = 0.065;
  for (let r = 0; r < 16; r++) for (let i = 0; i < 8; i++) {
    c.save();
    c.translate(i * 54 + (r % 2) * 27 + 4, 130 + r * 46);
    c.rotate((((r * 7 + i * 5) % 9) - 4) * 0.11);
    icon(c, DOODLES[(r * 3 + i) % DOODLES.length], 0, 0, 23, '#4a3b2a', 1.6);
    c.restore();
  }
  c.globalAlpha = 1;
  box(c, 0, 0, 393, 116, 0, '#fbfaf8');
  c.fillStyle = '#e3dfd9'; c.fillRect(0, 115.5, 393, 0.8);
  statusBar(c, time);
  icon(c, 'back', 8, 70, 28, INK, 2.2);
  c.beginPath(); c.arc(62, 84, 20, 0, 7); c.fillStyle = '#35527a'; c.fill();
  text(c, 'U', 62, 91, 19, { w: 600, align: 'center', fill: '#fff' });
  text(c, 'Urban Thread', 93, 82, 17.5, { w: 600 });
  icon(c, 'badge', 206, 68, 17, null, 0, '#1d9bf0'); icon(c, 'tick', 206, 68, 17, '#fff', 2.4);
  text(c, 'Business account', 93, 101, 13.5, { fill: MUTED });
  icon(c, 'video', 303, 72, 25, INK, 1.7); icon(c, 'phone', 351, 73, 22, INK, 1.7);
  box(c, 167, 130, 59, 26, 9, '#fff');
  text(c, 'Today', 196.5, 148, 13.5, { w: 500, align: 'center', fill: '#5f5b55' });
  box(c, 0, 772, 393, 80, 0, '#f6f3ee');
  icon(c, 'plus', 14, 784, 26, INK, 1.8);
  box(c, 52, 780, 284, 36, 18, '#fff', '#e2ddd5', 1);
  text(c, 'Message', 68, 803, 16, { fill: '#a19c94' });
  icon(c, 'mic', 351, 785, 25, INK, 1.8);
  homeBar(c);
}

export const BUBBLE = { w: 280, h: 350, x: 12, y: 170, photo: 208 };
export function bubble(c, { art, press = 0 }) {
  const { w, h, photo } = BUBBLE;
  box(c, 0, 0, w, h, 0, '#fff');
  image(c, art.paper, 5, 5, w - 10, photo, 12);
  text(c, 'Your cart is saved, Priya', 14, photo + 33, 17.5, { w: 650, track: -0.018 });
  text(c, 'Sky Linen Shirt, M for ₹2,419.', 14, photo + 57, 16.2);
  text(c, 'We kept your size for you.', 14, photo + 79, 16.2);
  text(c, '8:09 pm', w - 14, photo + 79, 12, { align: 'right', fill: '#96929c' });
  c.fillStyle = '#ebe8ee'; c.fillRect(0, h - 49, w, 1);
  if (press) { c.fillStyle = `rgba(18,137,76,${0.13 * press})`; c.fillRect(0, h - 48, w, 48); }
  icon(c, 'link', 60, h - 34, 18, GREEN, 2.1);
  text(c, 'Complete checkout', 86, h - 18.5, 17, { w: 600, fill: GREEN });
}

export const BANNER = { w: 365, h: 84, x: 14, y: 268 };
export function banner(c, { art }) {
  const { w, h } = BANNER;
  box(c, 0, 0, w, h, 0, '#fdf6f2');
  c.drawImage(art.whatsapp, 14, 20, 44, 44);
  text(c, 'Urban Thread', 72, 35, 16.5, { w: 650 });
  text(c, 'now', w - 16, 35, 13.5, { align: 'right', fill: '#8b8089' });
  text(c, 'Your cart is saved, Priya.', 72, 55, 15.2, { fill: '#2c2833' });
  text(c, 'We kept your size for you.', 72, 73, 15.2, { fill: '#2c2833' });
}

export const ORDER = { w: 420, h: 184 };
export function order(c, { art, paid }) {
  const { w, h } = ORDER;
  box(c, 0, 0, w, h, 0, '#fff');
  c.drawImage(art.shopify, 20, 17, 34, 34);
  text(c, '#1042', 62, 42, 23, { w: 650, track: -0.02 });
  const label = paid ? 'Paid' : 'Cart abandoned', cw = paid ? 72 : 148;
  box(c, w - 20 - cw, 19, cw, 31, 15.5, paid ? '#dff6e8' : '#fff0d9');
  c.beginPath(); c.arc(w - cw - 4, 34.5, 3.6, 0, 7); c.fillStyle = paid ? '#16a45c' : '#e08a12'; c.fill();
  text(c, label, w - 34, 40, 15, { w: 600, align: 'right', fill: paid ? '#0c6f3d' : '#8f5405' });
  c.fillStyle = LINE; c.fillRect(20, 66, w - 40, 1);
  image(c, art.photo, 20, 83, 70, 82, 12, 0.3);
  text(c, 'Sky Linen Shirt', 106, 115, 19, { w: 600, track: -0.018 });
  image(c, art.priya, 106, 129, 26, 26, 13, 0.4);
  text(c, 'Priya Sharma, Pune', 140, 148, 15.5, { fill: MUTED });
  text(c, '₹2,419', w - 20, 131, 25, { w: 650, align: 'right', track: -0.03 });
}

export function pill(c, { w, h, label, name, bg, fg, art }) {
  box(c, 0, 0, w, h, 0, bg);
  if (art) c.drawImage(art, 13, h / 2 - 11, 22, 22);
  else icon(c, name, 15, h / 2 - 10, 20, fg, 2.2);
  text(c, label, 43, h / 2 + 6, 17, { w: 600, fill: fg });
}

/** Kinetic headline. Lines: [{ text, at, tone }]. Words rise out of a blur, one after another. */
export function headline(c, t, { lines, out, size = 96, x = 40, y = 120 }) {
  const gone = prog(t, out, out + 0.45, E.exit);
  if (gone >= 1) return;
  lines.forEach((line, i) => {
    c.font = `${line.w ?? 560} ${size}px ${FONT}`;
    c.letterSpacing = `${size * -0.048}px`;
    let px = x;
    line.text.split(' ').forEach((word, j) => {
      const at = line.at + j * 0.085, k = prog(t, at, at + 0.75), adv = c.measureText(`${word} `).width;
      if (k > 0) {
        c.save();
        c.globalAlpha = clamp(k * 1.4) * (1 - gone);
        const blur = (1 - k) * 16 + gone * 14;
        c.filter = blur > 0.3 ? `blur(${blur * 1.5}px)` : 'none';
        text(c, word, px, y + i * size * 1.1 + (1 - k) * size * 0.42 - gone * size * 0.25, size, { w: line.w ?? 560, fill: line.fill ?? INK, track: -0.048 });
        c.restore();
      }
      px += adv;
    });
  });
}

export async function loadArt() {
  const bmp = async (src) => createImageBitmap(await (await fetch(src)).blob());
  const svg = async (src) => {
    const img = new Image();
    const code = (await (await fetch(src)).text()).replace('<svg ', '<svg width="256" height="256" ');
    img.src = URL.createObjectURL(new Blob([code], { type: 'image/svg+xml' }));
    await img.decode();
    return img;
  };
  const [wave, openai, claude, gemini, meta, photo, cut, blank, priya, whatsapp, shopify] = await Promise.all([
    bmp('/brand/wave.png'), bmp('/brand/chatgpt.webp'), bmp('/brand/claude.webp'), bmp('/brand/gemini.webp'), bmp('/brand/meta-mark.webp'), bmp('/shirt-photo.webp'), bmp('/shirt-cut.webp'), bmp('/shirt-paper.webp'), bmp('/priya.webp'), svg('/brand/whatsapp-badge.svg'), svg('/brand/shopify-rich.svg'),
  ]);
  return { wave, openai, claude, gemini, meta, photo, cut, paper: blank, priya, whatsapp, shopify };
}
