/**
 * Unified timeline, 8 s. Everything Priya did arrives in its own shape: a Shopify order, a WhatsApp message, a campaign.
 * Each one turns over in the air and lands as a line on the same contact's Activity list. Three apps in, one record out.
 */
import { film, show, image } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { pill, face, line, violet, carry } from './parts.mjs';

const PK = 0.0027, W = 560, H = 580, RW = 470, RH = 112, LAND = [1.05, 2.65, 4.25], COME = [-0.8, 1.35, 2.95], OUT = 6.75;
const ROW = [['ORDER', 'Order #1042', 'Sky Linen Shirt', 'ok'], ['CHAT', 'Asked about fit', 'WhatsApp', 'cyan'], ['CAMPAIGN', 'Got New arrivals', 'Tapped Shop now', 'violet']];
export default film({
  tone: 'sky', dur: 8, start: 0.2, still: 5.9, bloom: 1, fov: 24, room: silk('sky'),
  cam: [
    [0, { yaw: -0.3, pitch: 0.08, dist: 3.75, at: [0, 0.06, 0.2], open: 0.034, roll: -0.025 }],
    [1.5, { yaw: 0.28, pitch: 0.1, dist: 3.7, at: [0, -0.02, 0.2], open: 0.034, roll: 0.025 }, 1.5],
    [3.1, { yaw: -0.22, pitch: 0.12, dist: 3.7, at: [0, -0.1, 0.2], open: 0.034, roll: -0.02 }, 1.5],
    [4.6, { yaw: 0.12, pitch: 0.03, dist: 4.05, at: [0, 0, 0], open: 0.024 }, 1.6],
    [6.7, { yaw: -0.3, pitch: 0.08, dist: 3.75, at: [0, 0.06, 0.2], open: 0.034, roll: -0.025 }, 1.3],
  ],
  build(s) {
    const { art } = s, st = s.studio, src = new s.Group();
    const y0 = 170, step = 128;
    const p = st.panel({ w: W, h: H, r: 40, k: PK, d: 0.055, base: (c, t) => {
      line(c, 0, 146, W);
      c.fillStyle = '#ece8f3'; c.fillRect(37, y0 + 18, 4, step * 2 + 78);
      const g = Math.max(...LAND.map((l, i) => prog(t, l + 0.55, l + 0.95, E.move) * (i * step + 60))) * (1 - prog(t, OUT, OUT + 0.5)); c.fillStyle = VIOLET; c.fillRect(37, y0 + 18, 4, g);
      LAND.forEach((l, i) => { const k = prog(t, l + 0.6, l + 0.9) * (1 - prog(t, OUT, OUT + 0.4)); c.beginPath(); c.arc(39, y0 + RH / 2 + i * step, 11, 0, 7); c.fillStyle = k > 0.5 ? VIOLET : '#ddd7e8'; c.fill(); if (k > 0) { c.beginPath(); c.arc(39, y0 + RH / 2 + i * step, 4.5 * k, 0, 7); c.fillStyle = '#fff'; c.fill(); } });
    }, parts: {
      head: { x: 22, y: 20, w: 516, h: 108, r: 28, z: 0.12, draw: (c) => { face(c, art.priya, 8, 11, 86); text(c, 'Priya Sharma', 114, 51, 35, { w: 650, track: -0.04 }); text(c, '+91 98200 12345', 114, 84, 23, { fill: MUTE }); pill(c, 'Opt-in', 504, 32, { size: 22, kind: 'ok', align: 'right' }); } },
    } });
    const front = [
      (c) => { image(c, art.photo, 0, 0, 122, RH, 0, 0.3); text(c, 'Sky Linen Shirt', 142, 50, 29, { w: 640, track: -0.03 }); text(c, '₹2,419', 142, 86, 27, { fill: MUTE, w: 500 }); c.drawImage(art.shopify, 398, 30, 52, 52); },
      (c) => { box(c, 0, 0, RW, RH, 0, '#d6f7c6'); text(c, 'Is this a loose fit?', 28, 66, 33, { w: 500 }); c.drawImage(art.whatsapp, 394, 28, 56, 56); },
      (c) => { violet(c, RW, RH); icon(c, 'megaphone', 28, 32, 48, '#fff', 2); text(c, 'New arrivals', 100, 53, 32, { w: 650, fill: '#fff', track: -0.03 }); text(c, 'Campaign', 100, 86, 24, { fill: '#e5d8ff' }); },
    ];
    const rows = ROW.map(([k, a, b, kind], i) => st.piece({ w: RW, h: RH, r: 26, k: PK, d: 0.026, draw: front[i], back: (c) => {
      box(c, 0, 0, RW, RH, 0, '#fff'); box(c, 1.5, 1.5, RW - 3, RH - 3, 25, null, HAIR, 2);
      text(c, a, 26, 51, 30, { w: 640, track: -0.03 }); text(c, b, 26, 85, 23, { fill: MUTE }); pill(c, k, RW - 20, 35, { size: 19, kind, align: 'right', w: 650 });
    } }));
    return (t, wave) => {
      s.put(p, { y: 0.008 * wave(1), z: -0.12, rx: -0.02, ry: 0.012 * wave(1, 1) }); p.open(0.5 + 0.2 * wave(1));
      rows.forEach((r, i) => {
        const tt = i === 0 && t > 7.0 ? t - 8 : t, k = show(tt, COME[i], 1e9, { dur: 1.15, bounce: 0.1 }), land = prog(tt, LAND[i], LAND[i] + 0.95, E.move), side = i % 2 ? 1 : -1;
        const hit = tt > LAND[i] + 0.9 ? Math.exp(-(tt - LAND[i] - 0.9) * 7) : 0, out = tt < 0 ? 0 : prog(tt, OUT + (2 - i) * 0.07, OUT + 0.42 + (2 - i) * 0.07, E.exit);
        r.visible = tt > COME[i] && out < 1; if (!r.visible) return;
        s.put(src, { x: side * 1.6 * (1 - k), y: 0.04 - i * 0.05 + 0.01 * wave(2, i), z: 0.46, ry: side * (0.1 + 0.9 * (1 - clamp(k))), rz: side * 0.02, s: 0.98 });
        carry(r, src, [0, 0, 0], p, p.at(W - 24 - RW / 2, y0 + RH / 2 + i * step, 0.03 + 0.1 * hit), land, { arc: 0.24 });
        r.rotateX(-Math.PI * prog(tt, LAND[i] + 0.05, LAND[i] + 0.8, E.move)); r.position.x += out * 2; r.rotateY(-out * 0.6);
      });
    };
  },
});
