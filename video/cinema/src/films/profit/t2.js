/**
 * Fees and overhead, 8 s. The four settings of the Fees step, big as tiles. Each one turns over and stops being a rule: 2 % becomes ₹48.38 on this order.
 * The total on top climbs with every turn: 80 + 48.38 + 12.10 + 15 = ₹155.48 on a ₹2,419 order.
 */
import { film } from '../../kit';
import { silk, field, box, text, icon, INK, BODY, MUTE, clamp, lerp, prog, spring, E } from '../../studio';
import { ORANGE, money } from './parts.mjs';

const K1 = 0.0026, W = 580, H = 640, AT = [1.3, 2.05, 2.8, 3.55], BACK = 6.75;
const FEES = [['Marketing (CAC)', '80', '₹', 80, 'per order'], ['Payment gateway', '2', '%', 48.38, '2% of ₹2,419'], ['Shopify fee', '0.5', '%', 12.1, '0.5% of ₹2,419'], ['Fixed costs', '15', '₹', 15, 'per order']];
export default film({
  tone: 'emerald', dur: 8, start: 0, still: 5.4, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: -0.26, pitch: 0.12, dist: 4.4, at: [0, 0, 0], open: 0.022, roll: -0.015 }],
    [0.4, { yaw: 0.24, pitch: 0.24, dist: 3.6, at: [-0.04, -0.04, 0.1], open: 0.03, roll: 0.03 }, 1.4],
    [2.2, { yaw: -0.2, pitch: 0.2, dist: 3.45, at: [0, -0.1, 0.1], open: 0.03, roll: -0.02 }, 2.0],
    [4.5, { yaw: -0.1, pitch: 0.06, dist: 3.95, at: [0, 0.04, 0], open: 0.022 }, 1.3],
    [6.4, { yaw: -0.26, pitch: 0.12, dist: 4.4, at: [0, 0, 0], open: 0.022, roll: -0.015 }, 1.5],
  ],
  build(s) {
    const st = s.studio, back = (t, i) => prog(t, BACK + i * 0.09, BACK + 0.6 + i * 0.09, E.move);
    const sum = (t) => FEES.reduce((a, [, , , v], i) => a + v * prog(t, AT[i] + 0.3, AT[i] + 0.75) * (1 - back(t, i)), 0);
    const p = st.panel({ w: W, h: H, r: 40, k: K1, res: 3, base: (c, t) => {
      text(c, 'Fees & marketing', 36, 66, 32, { w: 650, track: -0.035 }); text(c, 'On a ₹2,419 order', 36, 104, 24, { fill: MUTE });
      text(c, money(sum(t), 2), 34, 190, 78, { w: 660, track: -0.055, fill: sum(t) > 1 ? '#c2500a' : '#c9c4d2' });
    }, parts: Object.fromEntries(FEES.map(([name, v, unit, inr, how], i) => ['f' + i, { x: 32 + (i % 2) * 262, y: 230 + (i >> 1) * 192, w: 254, h: 180, r: 26, z: 0.14, d: 0.036, draw: (c) => {
      text(c, name, 22, 46, 24, { w: 560, fill: BODY, track: -0.025 }); c.save(); c.translate(18, 74); field(c, 218, 84, { r: 20 }); text(c, v, 22, 57, 42, { w: 620 }); c.fillStyle = '#e6e2ee'; c.fillRect(152, 2, 2, 80); text(c, unit, 185, 56, 34, { w: 560, align: 'center' }); c.restore();
    }, back: (c) => { box(c, 0, 0, 254, 180, 0, ORANGE); text(c, name, 22, 46, 24, { w: 560, fill: '#fff', track: -0.025 }); text(c, money(inr, 2), 20, 112, 52, { w: 660, fill: '#fff', track: -0.05 }); text(c, how, 22, 152, 24, { w: 500, fill: '#fff' }); } }])) });
    return (t, wave) => {
      s.put(p, { y: 0.008 * wave(1), rx: -0.02 }); p.open(0.5);
      FEES.forEach((_, i) => {
        const m = p.part['f' + i], k = spring(t, AT[i], 0.95, 0.16) - back(t, i), arc = Math.sin(clamp(k) * Math.PI);
        m.rotation.x = Math.PI * k; m.position.z += 0.4 * arc;
      });
    };
  },
});
