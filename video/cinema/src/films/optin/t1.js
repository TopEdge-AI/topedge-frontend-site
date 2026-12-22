/**
 * Subscriber list, 8 s. One tick by the shopper. The consent strip lifts, and the rest of the record fans out from behind it:
 * who, which number, which tool, what time. Five facts, one row, then they close back into the tick.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { tick, image } from './parts.mjs';

const TAP = 1.0, FAN = 1.75, SHUT = 6.55, K = 0.0029, W = 540, H = 116;
const ROWS = [['Name', 'Priya Sharma', 'user'], ['Phone', '+91 98765 43210', 'phone'], ['Consent', 'Opt-in', 'check'], ['Source tool', 'Spin wheel', 'gift'], ['Timestamp', 'Today, 9:12 am', 'clock']];
export default film({
  tone: 'amber', dur: 8, start: 3.6, still: 5.2, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: -0.26, pitch: 0.08, dist: 3.85, at: [0, 0, 0.1], open: 0.034, roll: -0.02 }],
    [1.5, { yaw: 0.3, pitch: 0.16, dist: 4.35, at: [0, 0, 0], open: 0.026, roll: 0.02 }, 1.5],
    [3.4, { yaw: 0.02, pitch: 0.03, dist: 4.3, at: [0, 0.0, 0], open: 0.022 }, 2.6],
    [6.4, { yaw: -0.26, pitch: 0.08, dist: 3.85, at: [0, 0, 0.1], open: 0.034, roll: -0.02 }, 1.5],
  ],
  build(s) {
    const { art } = s, st = s.studio, got = (t) => prog(t, TAP, TAP + 0.35) * (1 - prog(t, 7.15, 7.5));
    const strips = ROWS.map(([lab, val, ic], i) => { const m = st.piece({ w: W, h: H, r: 32, k: K, d: 0.04, draw: (c, t) => {
      if (i === 2) { const g = got(t), f = prog(t, FAN, FAN + 0.4) * (1 - prog(t, SHUT + 0.2, SHUT + 0.6));
        c.globalAlpha = f; c.fillStyle = '#e6f8ee'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; c.strokeStyle = g > 0.5 ? OK : '#d8d3e0'; c.lineWidth = g > 0.5 ? 6 : 3; c.beginPath(); c.roundRect(3, 3, W - 6, H - 6, 30); c.stroke();
        box(c, 28, 28, 60, 60, 17, g > 0.02 ? OK : '#fff', g > 0.02 ? OK : '#bdb6ca', 3.5); tick(c, 58, 58, 1.15, g);
        c.globalAlpha = 1 - f; text(c, 'Send me WhatsApp offers', 110, 53, 31, { w: 600, track: -0.03 }); text(c, 'from Urban Thread', 110, 87, 25, { fill: MUTE }); c.globalAlpha = f; text(c, lab, 110, 45, 23, { fill: '#3c7a5a' }); text(c, val, 110, 86, 36, { w: 660, fill: '#0c7a45', track: -0.03 }); c.globalAlpha = 1; return; }
      if (i === 0) image(c, art.priya, 24, 24, 68, 68, 34, 0.4); else { box(c, 26, 26, 64, 64, 20, '#f2ecff'); icon(c, ic, 41, 41, 34, VIOLET, 2.1); }
      text(c, lab, 110, 45, 23, { fill: MUTE }); text(c, val, 110, 86, 36, { w: 640, track: -0.035 });
    } }); st.shade({ w: W * K, h: H * K, r: 0.09, soft: 0.12, o: 0.4, parent: m }); return m; });
    const f = s.finger({ size: 0.14 }), spill = st.halo({ size: 4.2, color: '#37e58f' });
    return (t, wave) => {
      const shut = prog(t, SHUT, SHUT + 0.7, E.move);
      strips.forEach((m, i) => {
        const d = i - 2, k = i === 2 ? 1 : spring(t, FAN + (Math.abs(d) - 1) * 0.2, 1.15, 0.12) * (1 - shut), q = clamp(k);
        s.put(m, { x: i === 2 ? 0 : Math.sin(q * Math.PI) * 0.12 * d, y: d * -0.352 * k + 0.006 * wave(1, i), z: (i === 2 ? 0.12 + 0.12 * prog(t, FAN - 0.3, FAN + 0.3, E.move) * (1 - shut) - 0.03 * tapAt(t, TAP) : lerp(-0.06 * Math.abs(d), 0.02, q) + 0.16 * Math.sin(q * Math.PI)), rx: (1 - q) * d * -0.5, ry: 0.01 * wave(1, i * 0.7), s: q > 0.01 ? lerp(0.9, 1, q) : 0 });
      });
      const k = clamp(show(t, 0.2, 1.6, { bounce: 0, dur: 0.6 })); f.set((58 - W / 2) * K + (1 - k) * 0.35, -(1 - k) * 0.35 - 0.01, 0.17, tapAt(t, TAP), k);
      spill.position.set(0, 0, -0.7); spill.set(0.85 * prog(t, TAP, TAP + 0.4) * (1 - shut));
    };
  },
});
