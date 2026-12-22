/**
 * QR codes, 8 s. "QR tab downloads PNG links that open a chat or catalog on scan."
 * The printed code from the parcel fills the frame. A phone slides across it, its camera finds the code, the corners
 * lock, and the camera view itself lifts away into the WhatsApp chat, where the shirt arrives as a product card.
 */
import { film, thread, show, PT } from '../../kit';
import { silk, box, text, icon, INK, MUTE, clamp, lerp, prog, spring, E } from '../../studio';
import { qr } from './parts.mjs';

const PK = 0.0027, W = 460, H = 590, Q = 380, IN = 1.05, LOCK = 2.55, OPEN = 3.3, OUT = 6.85;
const card = (c, art) => { box(c, 0, 0, W, H, 34, '#fff'); text(c, 'Scan to chat', W / 2, 72, 42, { w: 650, align: 'center', track: -0.04 }); qr(c, (W - Q) / 2, 104, Q); c.drawImage(art.whatsapp, 96, 519, 38, 38); text(c, 'Urban Thread', 146, 549, 31, { w: 600, track: -0.03 }); };
export default film({
  tone: 'amber', dur: 8, start: 0.5, still: 5.6, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: -0.34, pitch: 0.1, dist: 3.7, at: [-0.02, 0.06, 0], open: 0.03, roll: -0.03 }],
    [0.9, { yaw: 0.12, pitch: 0.03, dist: 3.9, at: [0.02, 0.02, 0.2], open: 0.022 }, 1.7],
    [3.1, { yaw: 0.2, pitch: 0.03, dist: 3.25, at: [0.05, 0.1, 0.4], open: 0.026, roll: 0.012 }, 1.6],
    [4.9, { yaw: -0.08, pitch: 0.02, dist: 3.5, at: [0.04, 0.0, 0.4], open: 0.024 }, 1.9],
    [6.7, { yaw: -0.34, pitch: 0.1, dist: 3.7, at: [-0.02, 0.06, 0], open: 0.03, roll: -0.03 }, 1.3],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    const print = st.piece({ w: W, h: H, r: 34, k: PK, d: 0.02, res: 3, draw: (c) => card(c, art) });
    const slide = (t) => spring(t, IN, 1.5, 0.05);
    const phone = s.phone((c, t) => {
      const open = prog(t, OPEN, OPEN + 0.65, E.move);
      if (open < 1) { // the camera view
        c.save(); c.fillStyle = '#ffc76a'; c.fillRect(0, 0, 393, 852);
        const k = slide(t), sc = lerp(0.62, 0.74, prog(t, LOCK - 0.4, LOCK + 0.3)), dx = lerp(-330, 0, k);
        c.translate(196 + dx, 405); c.scale(sc, sc); c.rotate(lerp(-0.12, 0, k)); c.shadowColor = 'rgba(90,50,0,.35)'; c.shadowBlur = 40; c.shadowOffsetY = 18; box(c, -W / 2, -H / 2, W, H, 34, '#fff'); c.shadowColor = 'transparent'; c.translate(-W / 2, -H / 2); card(c, art); c.restore();
        const lock = spring(t, LOCK, 0.6, 0.3), R = lerp(168, 146, lock), cy = 405 - 2, col = lock > 0.2 ? '#17b364' : '#ffffff';
        c.strokeStyle = col; c.lineWidth = 9; c.lineCap = c.lineJoin = 'round'; c.globalAlpha = prog(t, IN + 0.7, IN + 1.1);
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.moveTo(196 + a * R, cy + b * (R - 44)); c.lineTo(196 + a * R, cy + b * (R - 18)); c.quadraticCurveTo(196 + a * R, cy + b * R, 196 + a * (R - 18), cy + b * R); c.lineTo(196 + a * (R - 44), cy + b * R); c.stroke(); }
        c.globalAlpha = 1; box(c, 134, 12, 125, 36, 18, '#000');
        if (lock > 0) { c.save(); c.translate(196, 690); c.scale(clamp(lock, 0, 1.1), clamp(lock, 0, 1.1)); box(c, -150, -38, 300, 76, 38, '#fff'); c.drawImage(art.whatsapp, -128, -24, 48, 48); text(c, 'Open chat', -64, 11, 32, { w: 640, track: -0.03 }); c.restore(); }
        box(c, 127, 838, 139, 5, 2.5, '#000');
      }
      if (open > 0) { c.save(); c.beginPath(); const y = (1 - open) * 852; c.roundRect(0, y, 393, 900, 44 * (1 - open)); c.clip(); c.translate(0, y); thread(c, t, [
        { at: OPEN + 0.55, me: true, text: 'Hi, show me your catalog' },
        { at: OPEN + 1.45, typing: 0.45, photo: art.photo, title: 'Sky Linen Shirt', text: '₹2,419', buttons: ['View product'] }], { size: 27, time: '6:20' }); c.restore(); }
    });
    st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone });
    const green = st.halo({ size: 3.6, color: '#7dffb0' });
    return (t, wave) => {
      const k = slide(t), out = prog(t, OUT, OUT + 0.95, E.move);
      s.put(print, { x: -0.02 - 0.34 * prog(t, OPEN, OPEN + 1.2, E.move) * (1 - prog(t, OUT, 7.8, E.move)), y: 0.01 * wave(1), z: -0.2 - 0.25 * k * (1 - out), rz: -0.03, ry: 0.05 });
      const x = t < IN ? 2.6 : lerp(2.3, 0.05, k) + out * 2.3;
      s.put(phone, { x, y: 0.0 + 0.006 * wave(2), z: 0.5, ry: -0.5 * (1 - clamp(k)) - 0.5 * out, rz: 0.05 * (1 - clamp(k)) + 0.05 * out, s: x > 2.2 ? 0 : 1.12 });
      green.position.set(0, 0, -0.8); green.set(0.35 * prog(t, LOCK, LOCK + 0.3) * (1 - prog(t, OPEN + 0.4, OPEN + 1.6)));
    };
  },
});
