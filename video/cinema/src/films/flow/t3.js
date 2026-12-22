/**
 * Webhook sync, 7.5 s. The order's status turns over in the store. The new status peels off the row, falls into the chat,
 * and the bot's answer unfolds around it: the word in the reply is the word in Shopify.
 */
import { film } from '../../kit';
import { silk, box, text, VIOLET, MUTE, clamp, lerp, prog, spring, E } from '../../studio';
import { HAIR } from './parts.mjs';

const FLIP = 1.4, PEEL = 2.25, LAND = 3.25, BACK = 6.45, K = 0.0028;
export default film({
  tone: 'emerald', dur: 7.5, start: 0.2, still: 4.9, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: 0.2, pitch: 0.14, dist: 4.15, at: [0, 0.03, 0], open: 0.026, roll: 0.015 }],
    [0.45, { yaw: 0.36, pitch: 0.16, dist: 3.5, at: [0.03, 0.34, 0.1], open: 0.036, roll: 0.025 }, 1.3],
    [2.2, { yaw: -0.2, pitch: -0.02, dist: 3.95, at: [-0.02, -0.05, 0.1], open: 0.032, roll: -0.015 }, 1.4],
    [4.4, { yaw: -0.08, pitch: 0.04, dist: 4.15, at: [0, 0.03, 0], open: 0.022, roll: 0 }, 1.6],
    [6.1, { yaw: 0.2, pitch: 0.14, dist: 4.15, at: [0, 0.03, 0], open: 0.026, roll: 0.015 }, 1.4],
  ],
  build(s) {
    const { art } = s, st = s.studio, W = 580, H = 252, PW = 172, PH = 56, back = (t) => 1 - prog(t, BACK, BACK + 0.55, E.move);
    const front = (c) => { box(c, 0, 0, PW, PH, 0, '#efedf4'); text(c, 'Unfulfilled', PW / 2, 37, 25, { w: 600, align: 'center', fill: '#5d5868' }); }, moved = (c) => { box(c, 0, 0, PW, PH, 0, '#7430e8'); text(c, 'In transit', PW / 2, 37, 26, { w: 640, align: 'center', fill: '#fff' }); };
    const p = st.panel({ w: W, h: H, r: 38, k: K, d: 0.055, base: (c) => { c.drawImage(art.shopify, 30, 26, 46, 46); text(c, 'Orders', 90, 61, 32, { w: 650, track: -0.035 }); text(c, 'from your store', 200, 61, 32, { w: 420, fill: VIOLET, track: -0.035 }); }, parts: {
      row: { x: 26, y: 100, w: W - 52, h: 126, r: 26, z: 0.1, draw: (c, t) => { const l = prog(t, FLIP, FLIP + 0.3) * back(t); c.strokeStyle = l > 0.5 ? '#b79bff' : HAIR; c.lineWidth = 3; c.beginPath(); c.roundRect(2, 2, W - 56, 122, 25); c.stroke(); text(c, '#1042', 26, 55, 31, { w: 640 }); text(c, 'Sky Linen Shirt', 26, 93, 25, { fill: MUTE }); } },
      pill: { x: W - 26 - PW - 22, y: 135, w: PW, h: PH, r: 28, z: 0.24, d: 0.026, bg: '#efedf4', draw: front, back: moved },
    } });
    const chat = new s.Group(); s.stage.add(chat);
    const ask = st.piece({ w: 330, h: 76, r: 26, k: K, d: 0.026, bg: '#d6f7c6', parent: chat, draw: (c) => text(c, 'Where is my order?', 24, 48, 29, { w: 500 }) }), AW = 470, AH = 172;
    const ans = st.piece({ w: AW, h: AH, r: 30, k: K, d: 0.03, parent: chat, draw: (c) => { text(c, 'Priya, order #1042 is', 28, 62, 32, { w: 500, track: -0.025 }); text(c, 'to Pune.', 28 + PW + 18, 124, 32, { w: 500, track: -0.025 }); } });
    for (const [m, w, h] of [[ask, 330, 76], [ans, AW, AH]]) st.shade({ w: w * K, h: h * K, r: 0.07, soft: 0.2, o: 0.36, parent: m });
    const drop = st.piece({ w: PW, h: PH, r: 28, k: K, d: 0.026, bg: '#7430e8', draw: moved });
    const spill = st.halo({ size: 3.8, color: '#2df09a' });
    const PY = 0.46;
    return (t, wave) => {
      const flip = spring(t, FLIP, 0.9, 0.22) * back(t), b = back(t), fall = prog(t, PEEL, LAND, E.move);
      s.put(p, { x: 0, y: PY + 0.008 * wave(1), ry: 0.01 * wave(1, 1) }); p.open(0.7);
      p.part.pill.rotation.x = Math.PI * flip; p.part.pill.position.z += 0.22 * Math.sin(prog(t, FLIP, FLIP + 0.75, E.linear) * Math.PI);
      s.put(ask, { x: 0.35, y: -0.09, z: 0.05, ry: -0.04 });
      const open = spring(t, LAND - 0.12, 0.95, 0.14) * b, ax = -0.16, ay = -0.48, az = 0.1;
      ans.visible = open > 0.01; const sx = lerp(0.38, 1, open), sy = lerp(0.35, 1, open), ox = (28 + PW / 2 - AW / 2) * K, oy = (AH / 2 - 112) * K; ans.position.set(ax + ox * (1 - sx), ay + oy * (1 - sy), az); ans.scale.set(sx, sy, 1); ans.rotation.x = -(1 - clamp(open)) * 0.5;
      const src = p.part.pill.position, tx = ax + (28 + PW / 2 - AW / 2) * K, ty = ay + (AH / 2 - 112) * K;
      drop.visible = t > PEEL - 0.02 && b > 0.02;
      drop.position.set(lerp(src.x, tx, fall), lerp(src.y + PY, ty, fall), lerp(src.z + 0.03, az + 0.035, fall) + 0.42 * Math.sin(fall * Math.PI)); drop.rotation.set(Math.sin(fall * Math.PI) * -0.5, Math.sin(fall * Math.PI) * 0.5, 0); drop.scale.setScalar((1 + 0.25 * Math.sin(fall * Math.PI)) * Math.max(clamp(b * 1.6), 0.001));
      spill.position.set(-0.1, -0.4, -0.6); spill.set(0.95 * prog(t, LAND, LAND + 0.45) * b);
    };
  },
});
