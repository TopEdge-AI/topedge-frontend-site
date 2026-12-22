/**
 * Products and COGS, 8 s. The price of one shirt is a solid bar. Type its Cost of Goods and a fifth of the bar breaks off and drops; type packaging
 * and a sliver follows. What still stands is where margin starts: ₹2,419 - ₹480 - ₹45 = ₹1,894. (480 and 45 are the fields on the setup screen.)
 */
import { film, show, tapAt, image } from '../../kit';
import { THREE, silk, field, label, caret, box, text, icon, INK, VIOLET, BODY, MUTE, clamp, lerp, prog, spring, E } from '../../studio';
import { ORANGE, GREEN, GREEN_INK, BLUE, money } from './parts.mjs';

const K1 = 0.0026, W = 580, H = 660, C1 = 1.35, D1 = 2.2, C2 = 3.0, D2 = 3.65, BACK = 7.0, BW = 508, PR = 2419, G = 480, P = 45;
const wG = (BW * G) / PR, wP = Math.max(14, (BW * P) / PR), wL = BW - wG - wP;
export default film({
  tone: 'emerald', dur: 8, start: 0, still: 4.9, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: 0.22, pitch: 0.08, dist: 4.45, at: [0, 0, 0], open: 0.022, roll: 0.01 }],
    [0.45, { yaw: -0.28, pitch: 0.1, dist: 3.4, at: [-0.02, 0, 0.05], open: 0.032, roll: -0.02 }, 1.5],
    [2.6, { yaw: 0.3, pitch: 0.14, dist: 3.5, at: [0.08, -0.25, 0.05], open: 0.032, roll: 0.02 }, 1.6],
    [4.9, { yaw: 0.22, pitch: 0.08, dist: 4.45, at: [0, 0, 0], open: 0.022, roll: 0.01 }, 1.9],
  ],
  build(s) {
    const { art } = s, st = s.studio, keep = (t) => 1 - prog(t, BACK, BACK + 0.5, E.move), a = (t) => prog(t, D1, D1 + 0.6) * keep(t), b = (t) => prog(t, D2, D2 + 0.6) * keep(t);
    const input = (str, from, to) => (c, t) => {
      const n = t < BACK + 0.2 ? Math.floor(clamp((t - from) / (to - from)) * (str.length + 0.99)) : 0, on = prog(t, from - 0.35, from - 0.1) * (1 - prog(t, to + 0.35, to + 0.7));
      field(c, 246, 82, { r: 20, on }); text(c, '₹', 22, 53, 30, { fill: MUTE }); text(c, str.slice(0, n), 58, 54, 35, { w: 620, track: 0 }); if (!n && on < 0.5) text(c, '0', 58, 54, 35, { fill: '#c9c4d2' });
      if (on > 0.5) { c.font = '620 35px Geist'; c.letterSpacing = '0px'; caret(c, 62 + c.measureText(str.slice(0, n)).width, 24, 36, t); }
    };
    const p = st.panel({ w: W, h: H, r: 40, k: K1, res: 3, base: (c, t) => {
      image(c, art.photo, 36, 34, 104, 122, 20, 0.2); text(c, 'Sky Linen Shirt', 162, 82, 31, { w: 650, track: -0.035 }); icon(c, 'lock', 162, 104, 24, MUTE, 2.2); text(c, '₹2,419', 194, 126, 28, { w: 560 });
      label(c, 'Cost of Goods', 38, 206, 23); label(c, 'Packaging cost', 298, 206, 23);
      text(c, b(t) + a(t) > 0.02 ? 'Left after unit costs' : 'Product price', 38, 366, 24, { fill: BODY });
      text(c, money(Math.round(PR - G * a(t) - P * b(t))), 34, 446, 78, { w: 660, track: -0.055, fill: a(t) > 0.5 ? GREEN_INK : INK });
      box(c, 36, 486, BW, 66, 16, '#f0eef4');
    }, parts: { cogs: { x: 36, y: 224, w: 246, h: 82, r: 20, z: 0.12, draw: input('480', C1, C1 + 0.5) }, pack: { x: 298, y: 224, w: 246, h: 82, r: 20, z: 0.12, draw: input('45', C2, C2 + 0.35) } } });
    const slab = (w, on) => st.piece({ w, h: 66, r: Math.min(16, w / 2.2), k: K1, d: 0.07, parent: p, bg: BLUE, draw: (c, t) => { c.globalAlpha = on(t); c.fillStyle = ORANGE; c.fillRect(0, 0, w, 66); c.globalAlpha = 1; } });
    const main = st.piece({ w: wL, h: 66, r: 16, k: K1, d: 0.07, parent: p, bg: BLUE, draw: (c, t) => { c.globalAlpha = a(t); c.fillStyle = GREEN; c.fillRect(0, 0, wL, 66); c.globalAlpha = 1; } });
    const cut = slab(wG, (t) => prog(t, D1 - 0.25, D1) * keep(t)), sliver = slab(wP, (t) => prog(t, D2 - 0.25, D2) * keep(t));
    const note = (str, w) => st.piece({ w, h: 54, r: 18, k: K1, d: 0.02, parent: p, bg: '#fff1e6', draw: (c) => text(c, str, w / 2, 37, 27, { w: 640, align: 'center', fill: '#c2500a' }) });
    const n1 = note('−₹480', 124), n2 = note('−₹45', 104);
    const blue = new THREE.Color(BLUE), green = new THREE.Color(GREEN), orange = new THREE.Color(ORANGE), sides = (m, col, k) => m.children[0].children[0].material.color.copy(blue).lerp(col, k);
    return (t, wave) => {
      sides(main, green, a(t)); sides(cut, orange, prog(t, D1 - 0.25, D1) * keep(t)); sides(sliver, orange, prog(t, D2 - 0.25, D2) * keep(t));
      const jolt = [D1, D2].reduce((q, c) => q + (t > c ? Math.exp(-(t - c) * 7) : 0), 0);
      s.put(p, { y: 0.008 * wave(1), rx: -0.02 - 0.02 * jolt }); p.open(0.5);
      const y = (H / 2 - 519) * K1, X = (x) => (x - W / 2) * K1, d1 = spring(t, D1, 0.9, 0.2) * keep(t), d2 = spring(t, D2, 0.9, 0.2) * keep(t);
      s.put(main, { x: X(36 + wL / 2), y, z: 0.065 });
      s.put(cut, { x: X(36 + wL + wG / 2) - 0.02 * d1, y: y - 0.17 * d1, z: 0.065 + 0.24 * d1, rz: -0.1 * d1, ry: -0.2 * d1 });
      s.put(sliver, { x: X(36 + wL + wG + wP / 2) + 0.03 * d2, y: y - 0.16 * d2, z: 0.065 + 0.3 * d2, rz: 0.22 * d2 });
      s.put(n1, { x: X(36 + wL + wG / 2) - 0.36, y: y - 0.19, z: 0.2, ry: (1 - clamp(d1)) * 1.2, s: clamp(d1) });
      s.put(n2, { x: X(36 + wL + wG + wP / 2) - 0.02, y: y + 0.2, z: 0.24, ry: (1 - clamp(d2)) * 1.2, s: clamp(d2) });
    };
  },
});
