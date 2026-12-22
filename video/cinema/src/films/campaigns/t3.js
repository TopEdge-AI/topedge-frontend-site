/**
 * Profit per campaign, 8 s. Revenue ₹48,230 stands as one solid bar, drawn to scale. A thin slice at its end is what Meta charged:
 * it breaks off, tips forward and shows its price, and the big number rolls down to what is left.
 * Figures: revenue from the campaigns screen; fees at the same ₹0.88 a message the screen's totals give (5,561 / 6,320), x 4,820 sent.
 */
import { film, inr } from '../../kit';
import { silk, text, icon, box, MUTE, HAIR, OK, INK, clamp, lerp, prog, spring, E } from '../../studio';
import { rim, tick, okBack, front, turn, hop, GREENBG, GREENFG } from '../journeys/parts.mjs';

const K = 0.0029, REV = 48230, FEE = 4241, CUT = 1.7, ROLL = 3.1, DONE = 4.1, BACK = 6.7, BW = 500, FW = Math.round(BW * FEE / REV);
export default film({
  tone: 'emerald', dur: 8, start: 0.1, still: 5.3, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: 0.24, pitch: 0.1, dist: 4.0, at: [0, 0, 0], open: 0.026, roll: 0.02 }],
    [0.9, { yaw: -0.36, pitch: 0.12, dist: 3.5, at: [0.3, -0.12, 0.1], open: 0.036, roll: -0.03 }, 1.6],
    [2.95, { yaw: 0.16, pitch: 0.06, dist: 4.05, at: [0, -0.08, 0.05], open: 0.026 }, 1.6],
    [6.4, { yaw: 0.24, pitch: 0.1, dist: 4.0, at: [0, 0, 0], open: 0.026, roll: 0.02 }, 1.5],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t) => prog(t, BACK, BACK + 0.8, E.move), low = (t) => prog(t, ROLL, ROLL + 0.95, E.move) * (1 - home(t));
    const p = st.panel({ w: 570, h: 470, r: 40, k: K, d: 0.055, base: (c, t) => {
      c.drawImage(art.whatsapp, 34, 30, 52, 52); text(c, 'Diwali flash sale', 102, 54, 29, { w: 650, track: -0.035 }); text(c, '4,820 sent', 102, 83, 21.5, { fill: MUTE });
      c.fillStyle = HAIR; c.fillRect(0, 112, 570, 2);
      const k = low(t); c.globalAlpha = clamp(1 - 2.2 * k); text(c, 'Revenue', 36, 162, 25, { w: 520, fill: '#5f5a69' }); c.globalAlpha = clamp(2.2 * k - 1.2); text(c, 'After message fees', 36, 162, 25, { w: 560, fill: GREENFG }); c.globalAlpha = 1;
      text(c, inr(REV - FEE * k), 33, 254, 94, { w: 660, track: -0.055, fill: k > 0.6 ? GREENFG : INK });
      box(c, 35, 300, BW, 110, 26, '#f0eef4');
    }, parts: {
      pill: { x: 386, y: 34, w: 152, h: 48, r: 24, z: 0.12, d: 0.026, bg: GREENBG, draw: front('Completed', 152, 48, 21, GREENFG), back: okBack('Net profit', 152, 48, 21) },
    } });
    const keep = st.piece({ w: BW - FW - 4, h: 110, r: 26, k: K, d: 0.09, bg: '#19ad63', edge: '#19ad63', draw: (c, t) => { const g = c.createLinearGradient(0, 0, 500, 0); g.addColorStop(0, '#12a05c'); g.addColorStop(1, '#2cc67b'); c.fillStyle = g; c.fillRect(0, 0, 500, 110); const k = low(t); if (k > 0) { c.globalAlpha = k; tick(c, 30, 38, 34, prog(t, DONE, DONE + 0.4), '#fff', 7); text(c, 'You keep this', 84, 66, 32, { w: 640, fill: '#fff', track: -0.03 }); c.globalAlpha = 1; } } });
    const fee = st.piece({ w: FW, h: 110, r: 14, k: K, d: 0.09, bg: '#ffb02e', edge: '#f5a01c', draw: (c) => { const g = c.createLinearGradient(0, 0, 0, 110); g.addColorStop(0, '#ffc14f'); g.addColorStop(1, '#f79b16'); c.fillStyle = g; c.fillRect(0, 0, FW, 110); } });
    const cost = st.piece({ w: 336, h: 112, r: 32, k: K, d: 0.034, res: 3, draw: (c) => { rim(c, 336, 112, 32, 0.9, '#f0a126'); box(c, 18, 21, 70, 70, 21, '#fff1d3'); c.drawImage(art.meta, 31, 34, 44, 44); text(c, 'Message fees', 106, 45, 23, { w: 520, fill: '#6d5a35' }); text(c, `-${inr(FEE)}`, 104, 88, 38, { w: 660, track: -0.04, fill: '#9a5b00' }); } });
    const spill = st.halo({ size: 4, color: '#2cf09a' });
    return (t, wave) => {
      s.put(p, { y: 0.02 + 0.006 * wave(1) }); p.open(0.35);
      const cut = prog(t, CUT, CUT + 0.75, E.move) * (1 - home(t)), tip = prog(t, CUT + 0.55, CUT + 1.1, E.exit) * (1 - home(t)), g = home(t);
      turn(p.part.pill, spring(t, DONE, 0.85, 0.22) * (1 - g), hop(t, DONE));
      const a = p.at(35 + (BW - FW - 4) / 2, 355), b = p.at(35 + BW - FW / 2, 355);
      s.put(keep, { x: a[0], y: p.position.y + a[1], z: 0.075 + 0.03 * low(t) });
      s.put(fee, { x: b[0] + 0.1 * cut, y: p.position.y + b[1] - 0.12 * cut - 0.1 * tip, z: 0.075 + 0.3 * cut, ry: -0.5 * cut - 1.0 * tip, rz: -0.12 * cut, s: tip < 0.98 ? 1 : 0 });
      const c1 = spring(t, CUT + 0.75, 1.0, 0.16), away = prog(t, BACK, BACK + 0.55, E.move);
      s.put(cost, { x: lerp(b[0] + 0.1, 0.3, c1), y: p.position.y - 0.69 + 0.01 * wave(2), z: 0.3, ry: (1 - clamp(c1)) * 1.5 - 0.1, rz: -0.03, s: t > CUT + 0.8 && away < 0.98 ? lerp(0.35, 1, clamp(c1, 0, 1.1)) * (1 - away) : 0 });
      spill.position.set(0, 0.1, -0.75); spill.set(0.8 * prog(t, DONE - 0.2, DONE + 0.4) * (1 - g));
    };
  },
});
