/**
 * The intent list, 8 s. Four rows of the real table, all paused. A finger runs down the Live switches: each row it
 * touches steps out of the table, its status turns to Active and its light comes on. A last pass along the rows.
 */
import { film } from '../../kit';
import { silk, field, box, text, icon, tag, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from '../brain/base.mjs';
import { hand, badge, sw, PI, SOFT } from '../brain/parts.mjs';

const ROWS = [['truck', 'Track My Order', '46 patterns'], ['undo-2', 'Exchange Or Return', '44 patterns'], ['banknote', 'COD Confirmation', '38 patterns'], ['user', 'Asking For Assistance', '90 patterns']];
const AT = [1.35, 2.1, 2.8, 3.5], BACK = 6.6, W = 720, H = 600, K = 0.0026, RW = W - 60, RH = 104;
export default film({
  tone: 'rose', dur: 8, start: 0.3, still: 5.4, bloom: 1, fov: 24, room: silk('rose'),
  cam: [
    [0, { yaw: -0.12, pitch: 0.05, dist: 4.4, at: [0, 0, 0], open: 0.02 }],
    [0.4, { yaw: 0.44, pitch: 0.1, dist: 3.0, at: [0.32, 0.3, 0.1], open: 0.034, roll: 0.03 }, 1.0],
    [1.6, { yaw: 0.4, pitch: 0.02, dist: 3.1, at: [0.28, -0.32, 0.1], open: 0.034, roll: 0.01 }, 2.2],
    [3.7, { yaw: -0.32, pitch: 0.08, dist: 4.35, at: [0.0, -0.02, 0], open: 0.022, roll: -0.02 }, 1.6],
    [6.2, { yaw: -0.12, pitch: 0.05, dist: 4.4, at: [0, 0, 0], open: 0.02 }, 1.6],
  ],
  build(s) {
    const st = s.studio, off = (t, i) => 1 - prog(t, BACK + i * 0.12, BACK + 0.45 + i * 0.12, E.move), on = (t, i) => clamp(spring(t, AT[i], 0.5, 0.1), 0, 1.08) * off(t, i);
    const p = st.panel({ w: W, h: H, r: 40, k: K, base: (c) => { text(c, 'What customers ask', 34, 72, 35, { w: 650, track: -0.035 }); text(c, 'Live', W - 78, 72, 24, { fill: MUTE, w: 550, align: 'center' }); } , parts: Object.fromEntries(ROWS.map(([ic, name, n], i) => [`r${i}`, { x: 30, y: 104 + i * 119, w: RW, h: RH, r: 26, z: 0.06, d: 0.028, res: 3, draw: (c, t) => {
      const k = clamp(on(t, i)); field(c, RW, RH, { r: 26, on: k }); badge(c, ic, 20, 21, 62, k > 0.5 ? '#7430e8' : '#f1eff5', k > 0.5 ? '#fff' : '#8a8495');
      text(c, name, 102, 49, 30, { w: 640, track: -0.035 }); text(c, n, 102, 80, 22, { fill: MUTE }); sw(c, RW - 100, 30, 78, k);
    } }])) });
    const pills = ROWS.map((_, i) => st.piece({ w: 118, h: 42, r: 21, k: K, d: 0.02, res: 3, bg: '#eceaf0', parent: p.part[`r${i}`], draw: (c) => text(c, 'Paused', 59, 28, 20, { w: 600, align: 'center', fill: '#6d6878' }), back: (c) => { c.fillStyle = '#16a45c'; c.fillRect(0, 0, 118, 42); text(c, 'Active', 59, 28, 21, { w: 640, align: 'center', fill: '#fff' }); } }));
    const spill = st.halo({ size: 3.6, color: '#c9a2ff' }), finger = hand(s, 0.12);
    return (t, wave) => {
      s.put(p, { y: 0.01 * wave(1), rx: -0.02, ry: 0.01 * wave(1, 1) }); p.open(1);
      ROWS.forEach((_, i) => {
        const k = spring(t, AT[i] + 0.05, 0.9, 0.22) * off(t, i), m = p.part[`r${i}`], hit = clamp(1 - Math.abs(t - AT[i]) / 0.16), run = Math.exp(-(((t - 5.0 - i * 0.14) / 0.2) ** 2));
        m.position.z += 0.17 * k - 0.05 * hit + 0.09 * run; m.position.x += 0.035 * k; m.rotation.y = -0.05 * k * (1 - clamp(k)) ;
        const l = pills[i]; l.position.set((RW / 2 - 182) * K, 0, 0.026); const f = spring(t, AT[i] + 0.12, 0.8, 0.2) * off(t, i); l.rotation.x = PI * f; l.position.z += 0.1 * Math.sin(clamp(f) * PI);
      });
      spill.position.set(0.3, 0.1, -0.7); spill.set(0.25 * prog(t, AT[0], AT[3] + 0.3) * off(t, 1));
      const x = 30 + RW - 60, y = (i) => 104 + i * 119 + 56; finger(p, t, [[0.95, x + 30, 300, 0.24], ...AT.map((a, i) => [a, x + 14, y(i), 0.12])], AT, 4.1);
    };
  },
});
