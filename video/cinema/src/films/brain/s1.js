/**
 * Your key, your model, your cost, 8 s. The key says Connected and the models it unlocks slide out from behind it,
 * each with its price per message. One is picked, comes to the front and turns over: the running count and what it cost.
 * 40 messages x 0.025 = 1 rupee.
 */
import { film } from '../../kit';
import { silk, field, box, text, icon, image, tag, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from './base.mjs';
import { hand, grad, tick, PI, SOFT } from './parts.mjs';

const OUT = 0.75, PICK = 2.55, FLIP = 3.2, COUNT = 3.85, BACK = 6.75, K = 0.0026, W = 470, H = 230;
const MODELS = [['Gemini 2.5 Flash-Lite', 'Suggested', '₹0.025'], ['Gemini 2.5 Flash', 'Balanced', '₹0.10'], ['Gemini 2.5 Pro', 'Premium', '₹0.45']];
export default film({
  tone: 'violet', dur: 8, start: 1.95, still: 5.6, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: 0.0, pitch: 0.06, dist: 4.3, at: [0, 0.1, 0], open: 0.02 }],
    [0.6, { yaw: 0.42, pitch: 0.1, dist: 4.2, at: [0, -0.04, 0.05], open: 0.024, roll: 0.02 }, 1.6],
    [2.75, { yaw: -0.2, pitch: 0.03, dist: 3.3, at: [0, -0.02, 0.2], open: 0.026, roll: -0.015 }, 1.6],
    [6.4, { yaw: 0.0, pitch: 0.06, dist: 4.3, at: [0, 0.1, 0], open: 0.02 }, 1.5],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    const key = st.piece({ w: 560, h: 118, r: 34, k: K, d: 0.05, draw: (c) => {
      box(c, 24, 24, 70, 70, 21, SOFT); icon(c, 'key-round', 42, 42, 34, VIOLET, 2.1); text(c, 'API key', 114, 48, 21, { fill: MUTE }); text(c, 'AIza…9xK2', 114, 84, 32, { w: 600, track: -0.01 });
      tag(c, 'Connected', 534, 38, { size: 21, align: 'right', bg: '#e0f6ea', fg: '#0c7a45', dot: OK });
    } });
    st.shade({ w: 560 * K, h: 118 * K, r: 0.08, soft: 0.18, o: 0.3, parent: key });
    const cards = MODELS.map(([name, kind, price], i) => {
      const g = st.piece({ w: W, h: H, r: 32, k: K, d: 0.034, res: 3.2, draw: (c, t) => {
        const on = i ? 0 : prog(t, PICK, PICK + 0.2) * (1 - prog(t, BACK, BACK + 0.4)); field(c, W, H, { r: 32, on });
        image(c, art.gemini, 26, 27, 42, 42, 10); text(c, name, 80, 58, 28, { w: 640, track: -0.035 });
        if (i) text(c, price, W - 28, 142, 58, { w: 660, fill: '#0c7a45', track: -0.05, align: 'right' }); else { text(c, price, 28, 156, 66, { w: 660, fill: '#0c7a45', track: -0.05 }); text(c, 'a message, est.', 30, 197, 23, { fill: MUTE }); }
        tag(c, kind, W - 26, 164, { size: 20, align: 'right', bg: i ? '#f1eff5' : SOFT, fg: i ? '#5d5868' : '#6326cf' });
      }, back: i ? undefined : (c, t) => {
        grad(c, W, H, '#8a4dff', '#5a1cc9'); const k = prog(t, COUNT, COUNT + 1.5, E.move), n = Math.round(40 * k);
        text(c, 'AI cost', 30, 58, 25, { w: 550, fill: '#e3d4ff' }); text(c, `₹${(n * 0.025).toFixed(2)}`, 26, 152, 92, { w: 680, fill: '#fff', track: -0.05 });
        text(c, `${n} replies x ₹0.025`, 30, 200, 25, { w: 500, fill: '#e3d4ff' });
        box(c, W - 96, 28, 66, 66, 20, 'rgba(255,255,255,.16)'); image(c, art.gemini, W - 83, 41, 40, 40, 8);
      } });
      const sh = st.shade({ w: W * K, h: H * K, r: 0.08, soft: 0.2, o: 0.34, parent: g }); return Object.assign(g, { sh });
    });
    const spill = st.halo({ size: 3, color: '#c9a2ff' }), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const back = prog(t, BACK, BACK + 0.7, E.move), pick = prog(t, PICK, PICK + 0.9, E.move) * (1 - back), press = clamp(1 - Math.abs(t - PICK) / 0.16);
      s.put(key, { y: 0.5 + 0.06 * pick + lerp(0, -0.36, back * 0) - 0.4 * (1 - spring(t, OUT - 0.15, 1.1, 0.08)) * (t < BACK ? 1 : 0) - 0.4 * back, z: 0.16 - 0.35 * pick, rx: -0.02 + 0.006 * wave(1) });
      cards.forEach((g, i) => {
        const k = spring(t, OUT + i * 0.13, 1.25, 0.1) * (1 - back), kk = clamp(k), lead = i === 0;
        // they wait behind the key, then fan down towards us in a stair
        const X = [-0.42, 0.06, 0.5][i], Y = [-0.42, -0.24, -0.06][i], Z = [0.42, 0.12, -0.18][i];
        const y0 = lerp(0.1, 0.1, k), away = lead ? 0 : pick;
        const flip = lead ? spring(t, FLIP, 0.95, 0.14) * (1 - back) : 0, hop = lead ? 0.25 * Math.sin(clamp(prog(t, FLIP, FLIP + 0.8, E.linear)) * PI) : 0;
        s.put(g, { x: lerp(X * k, lead ? 0 : X + 0.1 * i, pick), y: lerp(lerp(y0, Y, k), lead ? -0.1 : Y + 0.12, pick), z: lerp(lerp(-0.12, Z, k), lead ? 0.42 : -0.5, pick) + hop - 0.05 * press * (lead ? 1 : 0), ry: -0.06 * kk * (1 - pick), rx: PI * flip, s: kk > 0.01 ? lerp(0.8, lead ? lerp(1, 1.16, pick) : 1, kk) : 0 });
        g.sh.visible = !lead || (flip < 0.5); 
      });
      spill.position.set(0, -0.1, -0.5); spill.set(0.35 * prog(t, FLIP + 0.3, FLIP + 0.9) * (1 - back));
      const seen = clamp((t > 1.7 ? spring(t, 1.75, 0.6, 0) : 0) * (1 - prog(t, PICK + 0.2, PICK + 0.5)));
      f.set(lerp(0.1, -0.1, seen), lerp(-0.95, -0.52, seen), 0.47, press, seen);
    };
  },
});
