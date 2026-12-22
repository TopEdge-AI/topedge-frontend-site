/**
 * WhatsApp widget, 8 s. Close on the corner of the shop: the floating button is tapped, opens into the little chat card,
 * keeps the number, and the green of its button floods the screen into the real WhatsApp chat.
 */
import { film, show, tapAt, thread, PT } from '../../kit';
import { silk, box, text, icon, clamp, lerp, prog, spring, E } from '../../studio';
import { store, number } from './parts.mjs';

const TAP = 0.95, GO = 3.35, FLOOD = 3.5, TURN = 6.7, SWAP = 7.25, K = 0.0021, G1 = '#0f8f6c';
export default film({
  tone: 'teal', dur: 8, start: 0.2, still: 2.7, bloom: 1, fov: 24, room: silk('teal'),
  cam: [
    [0, { yaw: -0.32, pitch: 0.08, dist: 3.0, at: [0.06, -0.2, 0.05], open: 0.034, roll: -0.03 }],
    [0.8, { yaw: -0.08, pitch: 0.02, dist: 3.15, at: [0.02, -0.2, 0.2], open: 0.032 }, 1.4],
    [3.4, { yaw: 0.26, pitch: 0.05, dist: 3.4, at: [0, 0.1, 0], open: 0.028, roll: 0.02 }, 1.8],
    [6.4, { yaw: -0.32, pitch: 0.08, dist: 3.0, at: [0.06, -0.2, 0.05], open: 0.034, roll: -0.03 }, 1.6],
  ],
  build(s) {
    const { art } = s, st = s.studio, BX = 262, BY = 762;
    const phone = s.phone((c, raw) => { const t = raw > SWAP ? 0 : raw;
      if (t < FLOOD + 0.75) store(c, art, { dim: 0.55 * prog(t, TAP, TAP + 0.4) });
      if (t > FLOOD) { const r = prog(t, FLOOD, FLOOD + 0.7, E.move) * 900; c.save(); c.beginPath(); c.arc(196, 590, r, 0, 7); c.fillStyle = G1; c.fill(); const r2 = prog(t, FLOOD + 0.22, FLOOD + 0.95, E.move) * 900; if (r2 > 1) { c.beginPath(); c.arc(196, 590, r2, 0, 7); c.clip(); thread(c, t, [{ at: FLOOD + 0.75, me: true, text: 'Hi! Is the Sky Linen Shirt true to size?' }, { at: FLOOD + 1.85, typing: 0.6, text: 'Yes. M fits chest 38 to 40 inches.' }], { size: 27, time: '9:12' }); } c.restore(); }
    });
    st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone });
    const fab = st.piece({ w: 236, h: 76, r: 38, k: K, d: 0.034, bg: G1, parent: phone, draw: (c) => { const g = c.createLinearGradient(0, 0, 0, 76); g.addColorStop(0, '#18a87f'); g.addColorStop(1, '#0c7f5f'); c.fillStyle = g; c.fillRect(0, 0, 236, 76); c.drawImage(art.whatsapp, 16, 16, 44, 44); text(c, 'Chat with us', 72, 48, 27, { w: 620, fill: '#fff', track: -0.03 }); } });
    st.shade({ w: 236 * K, h: 76 * K, r: 0.07, soft: 0.1, o: 0.4, parent: fab });
    const W = 350, H = 396, card = st.panel({ w: W, h: H, r: 34, k: K, d: 0.032, parent: phone, base: (c) => { box(c, 0, 0, W, 96, 0, G1); c.drawImage(art.whatsapp, 22, 22, 52, 52); text(c, 'Urban Thread', 88, 58, 29, { w: 640, fill: '#fff', track: -0.03 }); }, parts: {
      say: { x: 20, y: 114, w: W - 40, h: 76, r: 20, z: 0.08, bg: '#d6f7c6', draw: (c) => text(c, 'Need help with sizing?', 20, 48, 26, { w: 500 }) },
      num: { x: 20, y: 206, w: W - 40, h: 74, r: 21, z: 0.13, draw: (c, t) => number(c, W - 40, 74, Math.floor(clamp((t - 2.0) / 0.8) * 11.01), prog(t, 1.8, 2) * (1 - prog(t, 2.9, 3.1)), 28, G1) },
      go: { x: 20, y: 300, w: W - 40, h: 74, r: 37, z: 0.2, d: 0.028, bg: G1, draw: (c) => { const g = c.createLinearGradient(0, 0, 0, 74); g.addColorStop(0, '#18a87f'); g.addColorStop(1, '#0c7f5f'); c.fillStyle = g; c.fillRect(0, 0, W, 74); text(c, 'Open WhatsApp', (W - 40) / 2, 47, 28, { w: 640, align: 'center', fill: '#fff' }); } },
    } });
    const f = s.finger({ size: 0.1, parent: phone }), glow = st.halo({ size: 3.4, color: '#3df0b0' });
    return (t, wave) => {
      const spin = prog(t, TURN, TURN + 1.1, E.move), P = 1.22;
      s.put(phone, { y: 0.0 + 0.006 * wave(1), ry: 0.02 + spin * Math.PI * 2, s: P });
      const k = spring(t, TAP + 0.08, 0.95, 0.14), q = clamp(k), out = prog(t, FLOOD, FLOOD + 0.45, E.exit), fresh = t > SWAP;
      const X = (BX - 196) * PT, Y = (426 - BY) * PT;
      s.put(fab, { x: X, y: Y, z: 0.13 - 0.04 * tapAt(t, TAP), s: fresh || q < 0.4 ? 1 - (fresh ? 0 : 0.8 * q) : 0 });
      s.put(card, { x: lerp(X, 0, q), y: lerp(Y, -0.17, k) - out * 0.05, z: lerp(0.1, 0.24, q) + out * 0.1, rx: (1 - q) * 0.7, s: !fresh && k > 0.08 && out < 0.99 ? lerp(0.35, 1, k) * (1 - 0.9 * out) : 0 }); card.open(0.5 * q, { go: -0.03 * tapAt(t, GO) });
      const s1 = clamp(show(t, 0.25, 1.4, { bounce: 0, dur: 0.55 })), s2 = clamp(show(t, 2.7, 3.75, { bounce: 0, dur: 0.55 })), h = Math.max(s1, s2), a = t < 2 ? [X, Y, 0.16] : [0.04, -0.17 - (337 - H / 2) * K, 0.4];
      f.set(a[0] + (1 - h) * 0.2, a[1] - (1 - h) * 0.2, a[2], Math.max(tapAt(t, TAP), tapAt(t, GO)), h);
      glow.position.set(0, 0, -0.7); glow.set(0.8 * prog(t, FLOOD + 0.3, FLOOD + 0.9) * (1 - prog(t, TURN, TURN + 0.5)));
    };
  },
});
