/**
 * A person takes over, 8 s, on the real Live Chat screen. The bot is halfway into a reply. "Reply myself" is tapped:
 * the bot's bubble folds away, the lock on the box opens, and the box swings up into a reply typed by a human.
 */
import { film } from '../../kit';
import { silk, field, caret, box, text, icon, image, tag, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from './base.mjs';
import { hand, grad, both, typed, chatWall, ticks, turn, lines, WA, PI } from './parts.mjs';

const TAP = 1.9, OPEN = 2.35, TYPE = 2.85, SEND = 4.55, BACK = 6.85, W = 700, H = 600, K = 0.0026, SAY = 'Hi Priya, checking with the courier.';
export default film({
  tone: 'violet', dur: 8, start: 0.5, still: 5.6, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: -0.2, pitch: 0.06, dist: 4.2, at: [0, 0, 0], open: 0.02 }],
    [0.6, { yaw: 0.3, pitch: 0.1, dist: 3.1, at: [0.24, 0.34, 0.1], open: 0.03, roll: 0.02 }, 1.3],
    [2.2, { yaw: -0.26, pitch: -0.02, dist: 3.15, at: [0, -0.36, 0.1], open: 0.03, roll: -0.02 }, 1.2],
    [4.55, { yaw: 0.06, pitch: 0.04, dist: 4.1, at: [0, 0, 0], open: 0.018 }, 1.5],
    [6.6, { yaw: -0.2, pitch: 0.06, dist: 4.2, at: [0, 0, 0], open: 0.02 }, 1.4],
  ],
  build(s) {
    const { art } = s, st = s.studio, off = (t) => prog(t, BACK, BACK + 0.5, E.move);
    const p = st.panel({ w: W, h: H, r: 40, k: K, base: (c) => {
      chatWall(c, W, H); box(c, 0, 0, W, 122, 0, '#fff'); c.fillStyle = '#e6e2ee'; c.fillRect(0, 121, W, 1.5);
      image(c, art.priya, 28, 26, 70, 70, 35, 0.4); c.drawImage(art.whatsapp, 78, 72, 28, 28); text(c, 'Priya Sharma', 118, 50, 29, { w: 650, track: -0.035 });
      c.fillStyle = '#f7f4ef'; c.fillRect(0, 474, W, H - 474);
    }, parts: {
      who: { x: 118, y: 68, w: 198, h: 40, r: 20, z: 0.05, d: 0.02, bg: '#e9dcff', draw: (c, t) => { icon(c, 'bot', 14, 8, 24, '#6326cf', 2.2); text(c, 'Bot is replying', 46, 27, 20, { w: 600, fill: '#6326cf' }); },
        back: (c) => { c.fillStyle = OK; c.fillRect(0, 0, 198, 40); icon(c, 'user', 14, 9, 22, '#fff', 2.5); text(c, 'You are replying', 43, 27, 19.5, { w: 600, fill: '#fff' }); } },
      take: { x: 432, y: 26, w: 240, h: 72, r: 36, z: 0.3, d: 0.034, bg: '#7430e8', draw: (c, t) => { grad(c, 240, 72); const k = prog(t, TAP + 0.05, TAP + 0.35) * (1 - off(t)); if (k > 0) { c.globalAlpha = k; c.fillStyle = '#efe9f8'; c.fillRect(0, 0, 240, 72); c.globalAlpha = 1; } if (k > 0.5) both(c, 240, 72, 'pause', 'AI paused', { size: 27, fg: '#6326cf' }); else both(c, 240, 72, 'hand', 'Reply myself', { size: 27 }); } },
      ask: { x: 28, y: 146, w: 470, h: 116, r: 26, z: 0.1, d: 0.02, draw: (c) => lines(c, 'My order shows delivered, but I have not got it.', 26, 50, 430, 30, { track: -0.02 }) },
      bot: { x: 494, y: 290, w: 178, h: 84, r: 26, z: 0.14, d: 0.02, bg: '#e9dcff', draw: (c, t) => { icon(c, 'bot', 24, 25, 34, '#6326cf', 2.1); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(86 + i * 26, 43 - 6 * Math.max(0, Math.sin(t * PI * 3 - i * 0.9)), 7.5, 0, 7); c.fillStyle = '#8f5cf0'; c.fill(); } } },
      type: { x: 28, y: 490, w: W - 56, h: 88, r: 44, z: 0.14, d: 0.026, bg: '#efece8', draw: (c) => { text(c, 'Bot is replying', 40, 55, 29, { fill: '#a39da9' }); icon(c, 'lock', W - 56 - 66, 26, 34, '#a39da9', 2.2); },
        back: (c, t) => { const w = W - 56; field(c, w, 88, { r: 44, on: 1 }); const str = t < SEND + 0.05 ? typed(t, TYPE, SAY, 26) : ''; if (str) text(c, str, 38, 55, 30, { w: 500, track: -0.025 }); else text(c, t > SEND ? 'Message' : 'Type your reply', 38, 55, 30, { fill: '#b7b1c1' });
          c.font = '500 30px Geist'; c.letterSpacing = '-0.75px'; if (t < SEND) caret(c, 40 + (str ? c.measureText(str).width : 0), 26, 36, t);
          c.beginPath(); c.arc(w - 46, 44, 32, 0, 7); c.fillStyle = '#1daa61'; c.fill(); icon(c, 'send', w - 63, 29, 31, '#fff', 2.2); } },
    } });
    const sent = st.piece({ w: 560, h: 92, r: 28, k: K, d: 0.026, res: 3, bg: WA, parent: p, draw: (c) => { text(c, SAY, 26, 55, 30, { track: -0.025 }); ticks(c, 522, 70); } });
    const spill = st.halo({ size: 3.4, color: '#2fe08e' }), finger = hand(s);
    return (t, wave) => {
      const back = off(t), near = prog(t, 1, 1.9, E.move) * (1 - prog(t, 4.6, 5.6, E.move)); s.put(p, { y: 0.01 * wave(1), rx: -0.02, ry: 0.01 * wave(1, 1) });
      const pr = (a) => clamp(1 - Math.abs(t - a) / 0.16); p.open(0.4 + 0.4 * near, { take: -0.06 * pr(TAP), type: 0.12 * prog(t, OPEN, OPEN + 0.5, E.move) * (1 - prog(t, SEND, SEND + 0.6, E.move)) });
      const hopk = (at) => spring(t, at, 0.9, 0.2) + spring(t, BACK, 0.8, 0.05); turn(p.part.who, t, TAP + 0.12, 1, 0.12, hopk(TAP + 0.12)); turn(p.part.type, t, OPEN, -1, 0.3, spring(t, OPEN, 0.95, 0.12) + spring(t, BACK, 0.8, 0.03));
      // the bot's half-made reply folds shut on its right edge
      const f = prog(t, TAP + 0.1, TAP + 0.55, E.exit) * (1 - spring(t, BACK + 0.2, 0.7, 0.05)), b = p.part.bot, h = b.userData; b.visible = f < 0.98; b.scale.setScalar(Math.max(0.001, 1 - f)); b.position.x += (h.w / 2) * f; b.position.y += -0.05 * f; b.rotation.y = 1.2 * f;
      const k = spring(t, SEND, 0.95, 0.12), to = p.at(W - 28 - 280, 336), fr = p.at(28 + 290, 534), leave = prog(t, BACK, BACK + 0.45, E.exit);
      sent.visible = t > SEND && leave < 1; sent.position.set(lerp(fr[0], to[0], k) + 0, lerp(fr[1], to[1], k), 0.1 + 0.2 * Math.sin(clamp(prog(t, SEND, SEND + 0.7, E.linear)) * PI) + 0.06 * k); sent.scale.setScalar(Math.max(0.001, 1 - leave)); sent.rotation.y = 0.8 * leave;
      spill.position.set(0.2, -0.1, -0.7); spill.set(0.35 * prog(t, SEND + 0.2, SEND + 0.8) * (1 - back));
      finger(p, t, [[1.15, 540, 190, 0.3], [TAP, 590, 74, 0.27], [3.9, 560, 660, 0.3], [SEND, 634, 550, 0.24]], [TAP, SEND], 5.0);
    };
  },
});
