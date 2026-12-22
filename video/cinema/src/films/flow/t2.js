/**
 * Live Chat handoff, 8 s, in the real inbox. Priya asks for a person, the bot's own status turns over to paused,
 * her order slides in and clips onto the chat, and the agent's first line already knows it.
 */
import { film, image, wrapText } from '../../kit';
import { silk, caret, box, text, icon, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { tag, HAIR } from './parts.mjs';

const ASK = 0.55, STOP = 1.55, ORDER = 2.35, TYPE = 3.7, SENT = 4.75, BACK = 7.0, LINE = 'Hi Priya, I can see your order here.';
export default film({
  tone: 'emerald', dur: 8, start: 3.4, still: 5.8, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: -0.3, pitch: 0.08, dist: 4.15, at: [0.02, 0.06, 0], open: 0.03, roll: -0.02 }],
    [1.0, { yaw: -0.18, pitch: -0.02, dist: 3.65, at: [0.03, 0.24, 0.1], open: 0.034, roll: -0.01 }, 1.1],
    [2.2, { yaw: 0.28, pitch: 0.06, dist: 4.15, at: [0, 0.0, 0.05], open: 0.026, roll: 0.02 }, 1.7],
    [6.5, { yaw: -0.3, pitch: 0.08, dist: 4.15, at: [0.02, 0.06, 0], open: 0.03, roll: -0.02 }, 1.5],
  ],
  build(s) {
    const { art } = s, st = s.studio, W = 580, H = 640, back = (t) => 1 - prog(t, BACK, BACK + 0.55, E.move);
    const stop = (t) => spring(t, STOP, 0.9, 0.2) * back(t);
    const p = st.panel({ w: W, h: H, r: 40, k: 0.0027, d: 0.055, bg: '#fbf6ea', base: (c) => {
      box(c, 0, 0, W, 112, 0, '#fff'); c.fillStyle = HAIR; c.fillRect(0, 111, W, 2);
      image(c, art.priya, 26, 22, 68, 68, 34, 0.4); c.drawImage(art.whatsapp, 72, 66, 28, 28);
      text(c, 'Priya Sharma', 112, 66, 31, { w: 650, track: -0.035 });
    }, parts: {
      pill: { x: 348, y: 30, w: 208, h: 54, r: 27, z: 0.24, d: 0.028, bg: '#e4f7ed', draw: (c, t) => { for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(24 + i * 11, 27 - 3 * Math.max(0, Math.sin(t * 8 - i)), 3.6, 0, 7); c.fillStyle = OK; c.fill(); } text(c, 'Bot replying', 62, 35, 22.5, { w: 600, fill: '#0c7a45' }); },
        back: (c) => { box(c, 0, 0, 208, 54, 0, '#7430e8'); icon(c, 'pause', 24, 15, 24, '#fff', 2.6, '#fff'); text(c, 'Bot paused', 58, 35, 23, { w: 620, fill: '#fff' }); } },
      ask: { x: 26, y: 142, w: 390, h: 78, r: 24, z: 0.16, draw: (c) => text(c, 'Can I talk to a person?', 24, 49, 28, { w: 480 }) },
      order: { x: 26, y: 246, w: 528, h: 148, r: 28, z: 0.42, d: 0.032, draw: (c) => { image(c, art.photo, 16, 16, 104, 116, 18, 0.2); c.drawImage(art.shopify, 138, 24, 34, 34); text(c, 'Order #1042', 180, 51, 26, { w: 640, track: -0.03 }); text(c, 'Sky Linen Shirt', 138, 89, 25, { fill: MUTE }); text(c, '₹2,419', 138, 122, 26, { w: 620 }); tag(c, 'In transit', 508, 86, { size: 21, align: 'right', bg: '#efe7ff', fg: '#6326cf' }); } },
      reply: { x: 164, y: 420, w: 390, h: 104, r: 24, z: 0.2, bg: '#d6f7c6', draw: (c) => { c.font = '480 28px Geist'; wrapText(c, LINE, 345).forEach((r, i) => text(c, r, 24, 45 + i * 36, 28, { w: 480 })); } },
      write: { x: 26, y: 548, w: 528, h: 70, r: 35, z: 0.14, draw: (c, t) => {
        const n = Math.round(clamp((t - TYPE) / 0.95) * LINE.length), typing = t > TYPE - 0.2 && t < SENT, str = LINE.slice(0, n);
        c.strokeStyle = typing ? VIOLET : HAIR; c.lineWidth = typing ? 3.5 : 2; c.beginPath(); c.roundRect(2, 2, 524, 66, 33); c.stroke();
        if (typing) { text(c, str, 28, 44, 25, { w: 500 }); caret(c, 31 + c.measureText(str).width, 20, 30, t); } else text(c, stop(t) > 0.5 ? 'Reply to Priya' : 'Bot is replying', 28, 44, 25, { fill: '#a39dae' });
        c.beginPath(); c.arc(491, 35, 24, 0, 7); c.fillStyle = stop(t) > 0.5 ? VIOLET : '#ded9e6'; c.fill(); icon(c, stop(t) > 0.5 ? 'send' : 'lock', 479, 24, 22, '#fff', 2.3);
      } },
    } });
    const spill = st.halo({ size: 4.2, color: '#3df0a0' });
    return (t, wave) => {
      const pop = (at, m) => { const k = spring(t, at, 0.95, 0.12) * back(t); m.visible = k > 0.01; m.scale.setScalar(lerp(0.75, 1, k)); return clamp(k); };
      s.put(p, { y: 0.01 * wave(1), ry: 0.01 * wave(1, 1) });
      p.open(0.45 + 0.2 * prog(t, 1.2, 2.4, E.move) * back(t));
      const a = pop(ASK, p.part.ask); p.part.ask.position.x -= (1 - a) * 0.5; p.part.ask.position.z += (1 - a) * 0.2;
      p.part.pill.rotation.x = Math.PI * stop(t); p.part.pill.position.z += 0.24 * Math.sin(prog(t, STOP, STOP + 0.75, E.linear) * Math.PI);
      const o = spring(t, ORDER, 1.25, 0.1) * back(t); p.part.order.visible = o > 0.01; p.part.order.position.x += (1 - o) * 1.7; p.part.order.position.z += (1 - clamp(o)) * 0.5 + 0.14 * (1 - prog(t, ORDER + 0.7, ORDER + 1.3)); p.part.order.rotation.y = -(1 - clamp(o)) * 1.0;
      const r = pop(SENT, p.part.reply); p.part.reply.position.y -= (1 - r) * 0.32;
      spill.position.set(0.1, 0, -0.7); spill.set(0.8 * prog(t, SENT + 0.1, SENT + 0.6) * back(t));
    };
  },
});
