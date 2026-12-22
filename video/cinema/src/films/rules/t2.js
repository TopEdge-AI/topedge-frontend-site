/**
 * Intent handoff, 8 s. "Escalation opens the right agent queue with thread history intact."
 * Priya asks for a person and the intent is tagged on her message. Her three messages lift off the bot's screen and hold
 * perfectly still in the air while the screen under them is changed for Neha's. They settle back, nothing lost.
 */
import { film, show, image } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { tw, face, hair } from './parts.mjs';

const PK = 0.00262, W = 580, H = 650, TAG = 1.0, UP = 1.75, SWAP = 2.15, DOWN = 3.25, REPLY = 4.05, UP2 = 6.2, BACK = 6.5;
const MSGS = [['This M is too small', 0], ['I can help with a new size.', 1], ['I want to talk to a person', 0]];
export default film({
  tone: 'rose', dur: 8, start: 0.5, still: 5, bloom: 1, fov: 24, room: silk('rose'),
  cam: [
    [0, { yaw: 0.22, pitch: 0.06, dist: 4.4, at: [0, 0, 0], open: 0.022, roll: 0.01 }],
    [1.5, { yaw: 0.44, pitch: 0.1, dist: 4.15, at: [0.02, 0, 0.1], open: 0.028, roll: 0.025 }, 1.4],
    [3.2, { yaw: -0.18, pitch: 0.05, dist: 3.95, at: [0, -0.04, 0.05], open: 0.022, roll: -0.01 }, 1.7],
    [6.0, { yaw: 0.22, pitch: 0.06, dist: 4.4, at: [0, 0, 0], open: 0.022, roll: 0.01 }, 1.8],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    const screen = (who) => st.panel({ w: W, h: H, r: 42, k: PK, base: (c, t) => {
      box(c, 0, 124, W, H - 124, 0, who ? '#efe7dc' : '#e9e5f3'); c.fillStyle = HAIR; c.fillRect(0, 123, W, 2);
      if (who) { face(c, 'Neha Kapoor', 28, 26, 72); text(c, 'Neha Kapoor', 118, 60, 35, { w: 640, track: -0.035 }); text(c, 'Exchanges & returns queue', 118, 93, 23, { fill: MUTE }); }
      else { c.beginPath(); c.arc(64, 62, 36, 0, 7); c.fillStyle = VIOLET; c.fill(); c.drawImage(art.wave, 40, 38, 48, 48); text(c, 'TopEdge AI', 118, 60, 35, { w: 640, track: -0.035 }); text(c, 'Bot is replying', 118, 93, 23, { fill: MUTE }); }
    }, parts: {} });
    const bot = screen(0), agent = screen(1);
    const S = 34, BH = 82, ys = [150, 246, 342];
    const group = new s.Group(); s.stage.add(group);
    const bubbles = MSGS.map(([m, ai], i) => { const w = tw(m, S) + 52, x = ai ? W - 26 - w : 26, b = st.piece({ w, h: BH, r: 24, k: PK, d: 0.024, res: 3, parent: group, bg: ai ? '#efe6ff' : '#ffffff', draw: (c) => text(c, m, 26, 53, S, { fill: ai ? '#3a1480' : INK }) }); b.position.set((x + w / 2 - W / 2) * PK, (H / 2 - ys[i] - BH / 2) * PK, 0); return b; });
    const TWd = 296, tagp = st.piece({ w: TWd, h: 62, r: 31, k: PK, d: 0.028, res: 3, parent: group, bg: '#fff1d8', draw: (c) => { hair(c, TWd, 62, 30, '#ffc98a', 3); icon(c, 'hand', 22, 15, 32, '#c75a00', 2.2); text(c, 'Requested support', 64, 41, 25, { w: 620, fill: '#a34a00', track: -0.025 }); } });
    const RT = 'Hi Priya, Neha here.', rw = tw(RT, S) + 52, reply = st.piece({ w: rw, h: BH, r: 24, k: PK, d: 0.026, res: 3, parent: agent, bg: '#d6f7c6', draw: (c) => text(c, RT, 26, 53, S) });
    const glow = st.halo({ size: 4, color: '#ffd9a0' });
    return (t, wave) => {
      const up = spring(t, UP, 0.9, 0.08) * (1 - prog(t, DOWN, DOWN + 0.55, E.move)) + prog(t, UP2, UP2 + 0.35, E.move) * (1 - prog(t, 7.35, 7.85, E.move));
      const sw = prog(t, SWAP, SWAP + 1.05, E.move), bk = prog(t, BACK, BACK + 1.0, E.move);
      const slab = (g, x, on) => s.put(g, { x: x * 2.3, y: -0.01, z: -0.12 * Math.min(1, Math.abs(x) * 3), ry: x * 0.7, s: on ? 1 : 0 });
      slab(bot, t < 5 ? -sw : -(1 - bk), t < 5 ? sw < 0.999 : bk > 0.001);
      slab(agent, t < 5 ? 1 - sw : bk, t < 5 ? sw > 0.001 : bk < 0.999);
      s.put(group, { y: 0.012 * wave(2) * clamp(up), z: 0.045 + 0.4 * up, rx: 0 });
      bubbles.forEach((b, i) => { b.position.z = 0.03 * i * up; });
      const g = spring(t, TAG, 0.85, 0.2) * (1 - prog(t, 7.2, 7.6, E.exit)); tagp.visible = g > 0.01;
      tagp.position.set((26 + TWd / 2 + 18 - W / 2) * PK, (H / 2 - ys[2] - BH - 22) * PK + 0.1 * (1 - clamp(g)), 0.045 + 0.05 * clamp(g)); tagp.rotation.x = (1 - clamp(g)) * -1.4;
      const r = spring(t, REPLY, 0.8, 0.18) * (1 - prog(t, UP2 - 0.2, UP2 + 0.2, E.exit)); reply.visible = r > 0.01; reply.position.set((W - 26 - rw / 2 - W / 2) * PK, (H / 2 - 530 - BH / 2) * PK - 0.08 * (1 - r), 0.06); reply.scale.setScalar(Math.max(0.01, r));
      glow.position.set(0, 0, -0.8); glow.set(0.3 * clamp(up));
    };
  },
});
