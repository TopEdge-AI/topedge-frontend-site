/**
 * Shopper journey, 8 s. The real "How far shoppers get" chart as solid steps: 5,130 views, 1,268 carts, 642 at checkout.
 * The camera walks along it, stops at the cliff, and a tap on -75% opens the page behind it: 3,180 views, 210 carts.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { pill, line } from '../crm/parts.mjs';

const K = 0.0026, W = 620, H = 600, CX = [116, 310, 504], VAL = [5130, 1268, 642], TAP = 3.3, BACK = 6.7, BH = 0.8;
export default film({
  tone: 'coral', dur: 8, start: 0.1, still: 4.8, bloom: 1, fov: 24, room: silk('coral'),
  cam: [
    [0, { yaw: -0.3, pitch: 0.12, dist: 4.4, at: [0, 0, 0], open: 0.026, roll: -0.02 }],
    [0.4, { yaw: 0.36, pitch: 0.2, dist: 3.15, at: [-0.16, 0.02, 0.1], open: 0.034, roll: 0.035 }, 1.7],
    [2.3, { yaw: 0.2, pitch: 0.12, dist: 2.95, at: [0.02, 0.06, 0.12], open: 0.034, roll: 0.015 }, 1.2],
    [3.5, { yaw: -0.2, pitch: 0.06, dist: 4.2, at: [0, -0.02, 0.1], open: 0.026, roll: -0.01 }, 1.6],
    [6.4, { yaw: -0.3, pitch: 0.12, dist: 4.4, at: [0, 0, 0], open: 0.026, roll: -0.02 }, 1.5],
  ],
  build(s) {
    const st = s.studio, off = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move);
    const p = st.panel({ w: W, h: H, r: 42, k: K, d: 0.06, base: (c, t) => {
      text(c, 'How far shoppers get', 34, 70, 34, { w: 650, track: -0.04 });
      ['Viewed', 'Added to cart', 'Checkout'].forEach((n, i) => { text(c, n, CX[i], 126, 25, { align: 'center', fill: '#6d6878', w: 500 }); text(c, VAL[i].toLocaleString('en-IN'), CX[i], 176, 46, { w: 650, align: 'center', track: -0.05 }); });
      line(c, 34, H - 52, W - 68);
      // the pale slopes between steps
      const y = (i) => H - 52 - (BH / K) * (VAL[i] / 5130); c.fillStyle = '#c9f3dc';
      for (const i of [0, 1]) { c.beginPath(); c.moveTo(CX[i] + 74, y(i)); c.lineTo(CX[i + 1] - 74, y(i + 1)); c.lineTo(CX[i + 1] - 74, H - 53); c.lineTo(CX[i] + 74, H - 53); c.fill(); }
    }, parts: {} });
    const step = VAL.map((v) => { const h = Math.max(24, (BH / K) * (v / 5130)); return st.piece({ w: 148, h, r: 10, k: K, d: 0.2, bg: '#14b47e', edge: '#0f9d6c', parent: p, draw: (c) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#22c88f'); g.addColorStop(1, '#10ab75'); c.fillStyle = g; c.fillRect(0, 0, 148, h); } }); });
    step.forEach((b, i) => b.position.set(...p.at(CX[i], H - 53 - b.userData.h / K / 2, 0.1)));
    const drop = ['−75%', '−49%'].map((n, i) => st.piece({ w: i ? 120 : 176, h: i ? 60 : 84, r: 42, k: K, d: 0.034, bg: '#ffe3e8', draw: (c, t) => { const on = i ? 0 : prog(t, TAP, TAP + 0.2) * off(t); if (on) { c.globalAlpha = on; box(c, 0, 0, 176, 84, 0, '#e5264f'); c.globalAlpha = 1; } text(c, n, i ? 60 : 88, i ? 40 : 58, i ? 29 : 46, { w: 680, align: 'center', fill: on > 0.5 ? '#fff' : '#d11c45', track: -0.03 }); } }));
    const PW = 540, page = st.panel({ w: PW, h: 262, r: 36, k: K, d: 0.045, base: (c) => {
      box(c, 26, 24, 62, 62, 18, '#e3ebff'); icon(c, 'file-text', 41, 39, 32, '#3b62d8', 2.1); text(c, 'Kurta Indigo', 106, 65, 33, { w: 650, track: -0.04 }); pill(c, 'Product', PW - 26, 32, { size: 23, kind: 'grey', align: 'right' }); line(c, 26, 108, PW - 52);
      text(c, '3,180', 30, 184, 62, { w: 650, track: -0.05 }); text(c, 'views', 32, 224, 26, { fill: MUTE }); icon(c, 'arrow-right', 226, 142, 46, '#d11c45', 2.4); text(c, '210', 310, 184, 62, { w: 650, fill: '#d11c45', track: -0.05 }); text(c, 'carts', 312, 224, 26, { fill: MUTE });
    }, parts: {} });
    const f = s.finger({ size: 0.13 });
    return (t, wave) => {
      s.put(p, { ry: 0.01 * wave(1), z: -0.12 });
      const a = p.at(213, 0)[0], look = prog(t, 2.0, 2.8, E.move) * off(t);
      s.put(drop[0], { x: a + 0.14, y: 0.02, z: 0.3 + 0.16 * look - 0.05 * tapAt(t, TAP), ry: 0.0, s: lerp(0.8, 1.12, look) }); s.put(drop[1], { x: p.at(407, 0)[0] + 0.04, y: -0.34, z: 0.22, s: 0.95 });
      const k = show(t, TAP + 0.12, BACK + 0.35, { dur: 1.1, bounce: 0.1, leave: 0.6 });
      s.put(page, { x: lerp(a + 0.1, 0, k), y: lerp(-0.05, -0.4, k), z: lerp(0.2, 0.5, k), rx: (1 - clamp(k)) * -1.2, s: k > 0.01 ? lerp(0.25, 1, k) : 0 });
      const q = show(t, 2.4, TAP + 0.55, { bounce: 0, dur: 0.6 }); f.set(a + 0.2 + 0.35 * (1 - clamp(q)), 0.0 - 0.35 * (1 - clamp(q)), 0.5, tapAt(t, TAP), clamp(q));
    };
  },
});
