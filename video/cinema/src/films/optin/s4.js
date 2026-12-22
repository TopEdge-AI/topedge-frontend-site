/**
 * Mystery discount, 8 s. A silver card, seen from close and low so the foil catches the light. A finger rubs it away stroke by
 * stroke, the prize is underneath, and the strip that hands it over takes the number and the tick.
 */
import { film, show } from '../../kit';
import { silk, box, text, icon, MUTE, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { consent, number, shopBrand } from './parts.mjs';

const RUB = 0.7, DONE = 2.95, FORM = 3.5, TYPE = 4.0, AGREE = 5.05, BACK = 6.75, K = 0.0027, FW = 500, FH = 236;
const PATH = [[40, 60], [430, 40], [70, 128], [450, 104], [50, 196], [440, 176], [110, 224], [470, 214]];
const along = (k) => { const n = PATH.length - 1, x = clamp(k) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, e = f * f * (3 - 2 * f); return [lerp(PATH[i][0], PATH[i + 1][0], e), lerp(PATH[i][1], PATH[i + 1][1], f)]; };
export default film({
  tone: 'emerald', dur: 8, start: 0.25, still: 5.7, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: -0.3, pitch: -0.04, dist: 3.5, at: [0, 0.03, 0.05], open: 0.032, roll: -0.025 }],
    [0.6, { yaw: 0.34, pitch: -0.02, dist: 3.05, at: [0.0, 0.05, 0.1], open: 0.036, roll: 0.025 }, 2.2],
    [2.9, { yaw: 0.02, pitch: 0.06, dist: 4.4, at: [0, -0.05, 0.05], open: 0.024 }, 1.5],
    [6.4, { yaw: -0.3, pitch: -0.04, dist: 3.5, at: [0, 0.03, 0.05], open: 0.032, roll: -0.025 }, 1.55],
  ],
  build(s) {
    const st = s.studio, W = 560, H = 440, back = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move);
    const p = st.panel({ w: W, h: H, r: 42, k: K, d: 0.055, base: (c, t) => { shopBrand(c, W / 2, 54, 18, 'center', MUTE); const v = prog(t, DONE - 0.1, DONE + 0.3) * back(t); c.globalAlpha = clamp(1 - 2 * v); text(c, 'Scratch & unlock', W / 2, 116, 45, { w: 690, align: 'center', track: -0.045 }); c.globalAlpha = clamp(2 * v - 1); text(c, 'You unlocked a prize', W / 2, 116, 42, { w: 690, align: 'center', track: -0.045 }); c.globalAlpha = 1; }, parts: {
      prize: { x: 30, y: 158, w: FW, h: FH, r: 30, z: 0.1, bg: '#fff6e2', draw: (c) => { const g = c.createLinearGradient(0, 0, FW, FH); g.addColorStop(0, '#fff3d2'); g.addColorStop(1, '#ffe2a6'); c.fillStyle = g; c.fillRect(0, 0, FW, FH); box(c, 10, 10, FW - 20, FH - 20, 22, null, '#e3ab3c', 3); text(c, '₹99', FW / 2, 128, 98, { w: 720, align: 'center', track: -0.05, fill: '#7a4800' }); text(c, 'shipping credit', FW / 2, 182, 36, { w: 600, align: 'center', fill: '#7a4800', track: -0.03 }); } },
    } });
    const foil = st.decal({ w: FW, h: FH, k: K, res: 2.2, parent: p.part.prize, draw: (c, t) => {
      const again = t > BACK, k = again ? 0 : (t - RUB) / (DONE - RUB); c.save(); c.beginPath(); c.roundRect(0, 0, FW, FH, 30); c.clip(); c.globalAlpha = again ? prog(t, BACK + 0.35, BACK + 0.9) : 1 - prog(t, DONE - 0.05, DONE + 0.35);
      const x = -300 + ((t + 1) / 8) * 1100, g = c.createLinearGradient(x - 260, 0, x + 260, 170); g.addColorStop(0, '#a9adb8'); g.addColorStop(0.32, '#c9ccd5'); g.addColorStop(0.5, '#ffffff'); g.addColorStop(0.68, '#c4c7d1'); g.addColorStop(1, '#a3a7b3'); c.fillStyle = g; c.fillRect(0, 0, FW, FH);
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (let i = -10; i < 30; i++) { c.beginPath(); c.moveTo(i * 26, 0); c.lineTo(i * 26 + 110, FH); c.stroke(); }
      icon(c, 'gift', FW / 2 - 34, 48, 68, '#5b5f6d', 1.8); text(c, 'Scratch here', FW / 2, 168, 36, { w: 640, align: 'center', fill: '#4c505d', track: -0.03 });
      if (k > 0) { c.globalAlpha = 1; c.strokeStyle = '#000'; c.globalCompositeOperation = 'destination-out'; c.lineCap = c.lineJoin = 'round'; for (const [lw, o] of [[84, 0], [66, 7], [58, -9]]) { c.lineWidth = lw; c.beginPath(); const m = 160 * clamp(k); for (let i = 0; i <= m; i++) { const [a, b] = along(i / 160), n = Math.sin(i * 2.7 + o) * 5; c.lineTo(a + n, b + o + Math.cos(i * 3.9) * 5); } c.stroke(); } }
      c.restore(); } });
    const form = st.panel({ w: 610, h: 206, r: 40, k: K, d: 0.045, base: () => {}, parts: {
      num: { x: 24, y: 24, w: 340, h: 76, r: 21, z: 0.1, draw: (c, t) => number(c, 340, 76, Math.floor(clamp((t - TYPE) / 0.75) * 11.01) * (t < BACK + 0.5 ? 1 : 0), prog(t, TYPE - 0.25, TYPE) * (1 - prog(t, TYPE + 0.8, TYPE + 1)), 30, OK) },
      go: { x: 384, y: 24, w: 202, h: 76, r: 38, z: 0.16, d: 0.03, bg: '#ebe8f0', draw: (c, t) => { const v = prog(t, AGREE + 0.1, AGREE + 0.45); c.globalAlpha = v; c.fillStyle = OK; c.fillRect(0, 0, 202, 76); c.globalAlpha = 1; text(c, 'Claim', 101, 49, 31, { w: 650, align: 'center', fill: v > 0.5 ? '#fff' : '#8d8799' }); } },
      yes: { x: 24, y: 114, w: 562, h: 72, r: 20, z: 0.07, bg: '#f7f5fa', draw: (c, t) => consent(c, 16, 14, prog(t, AGREE, AGREE + 0.35) * (t < BACK + 0.5 ? 1 : 0), { l1: 'Send me WhatsApp offers', l2: '', fs: 28 }) },
    } });
    const f = s.finger({ size: 0.17, parent: p.part.prize }), f2 = s.finger({ size: 0.12, parent: form }), glow = st.halo({ size: 3.8, color: '#ffd76a' }), ok = st.halo({ size: 3.8, color: '#37e58f' });
    f.renderOrder = 8;
    return (t, wave) => {
      const b = back(t), k = clamp((t - RUB) / (DONE - RUB)), up = prog(t, FORM - 0.2, FORM + 0.8, E.move) * b;
      s.put(p, { y: 0.24 * up + 0.006 * wave(1), rx: 0.015 * Math.sin(k * 40) * (k > 0 && k < 1 ? 1 : 0) }); p.open(0.4);
      const pop = Math.sin(prog(t, DONE - 0.05, DONE + 0.7, E.linear) * Math.PI); p.part.prize.position.z += 0.16 * pop; foil.position.z = 0.0105; foil.visible = t < DONE + 0.36 || t > BACK + 0.34;
      const [x, y] = along(k), h = clamp(show(t, 0.15, DONE + 0.35, { bounce: 0, dur: 0.55 })); f.set((x - FW / 2) * K, (FH / 2 - y) * K - (1 - h) * 0.3, 0.02, k > 0 && k < 1 ? 1 : 0, h);
      const m = spring(t, FORM, 1.15, 0.09) * b, q = clamp(m); s.put(form, { y: -0.6 - (1 - m) * 0.7, z: 0.2, rx: (1 - q) * -0.9, s: m > 0.005 ? 1 : 0 }); form.open(0.6);
      const h2 = clamp(show(t, AGREE - 0.7, AGREE + 0.55, { bounce: 0, dur: 0.55 })), a = form.at(62, 150); f2.set(a[0] + 0.02 + (1 - h2) * 0.25, a[1] - (1 - h2) * 0.25, 0.09, tapAt2(t), h2);
      glow.position.set(0, 0.1, -0.7); glow.set(0.7 * prog(t, DONE - 0.1, DONE + 0.3) * (1 - prog(t, AGREE, AGREE + 0.5))); ok.position.set(0, -0.2, -0.7); ok.set(0.8 * prog(t, AGREE + 0.1, AGREE + 0.6) * b);
    };
  },
});
const tapAt2 = (t) => prog(t, AGREE - 0.14, AGREE, E.move) * (1 - prog(t, AGREE + 0.06, AGREE + 0.32, E.move));
