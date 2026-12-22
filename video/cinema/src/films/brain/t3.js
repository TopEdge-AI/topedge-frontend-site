/**
 * Bot personality, 7.5 s. Name typed, FAQ written. Then the whole settings screen turns round, and its other side
 * is the WhatsApp chat: same name on top, same FAQ answered word for word. It keeps turning to close the loop.
 */
import { film } from '../../kit';
import { silk, field, caret, box, text, icon, label, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from './base.mjs';
import { headline, lines, typed, chatWall, ticks, tick, WA, PI } from './parts.mjs';

const TYPE = 0.35, FLIP = 2.55, ASK = 3.15, SAY = 3.85, BACK = 6.2, W = 560, H = 630, K = 0.00262, NAME = 'Urban Thread Assistant', RW = W - 68;
export default film({
  tone: 'violet', dur: 7.5, start: 1.6, still: 5, bloom: 1, fov: 24, room: silk('coral'),
  cam: [
    [0, { yaw: -0.26, pitch: 0.1, dist: 3.3, at: [-0.02, 0.24, 0.05], open: 0.028, roll: -0.02 }],
    [1.35, { yaw: -0.1, pitch: 0.02, dist: 4.4, at: [0, -0.02, 0], open: 0.018 }, 1.5],
    [3.5, { yaw: 0.2, pitch: 0.03, dist: 3.75, at: [0, 0.06, 0.05], open: 0.022, roll: 0.01 }, 2.0],
    [6.1, { yaw: -0.26, pitch: 0.1, dist: 3.3, at: [-0.02, 0.24, 0.05], open: 0.028, roll: -0.02 }, 1.4],
  ],
  build(s) {
    const { art } = s, st = s.studio, rig = new s.Group(); s.stage.add(rig);
    const p = st.panel({ w: W, h: H, r: 40, k: K, parent: rig, base: (c) => {
      headline(c, 'user', 'Identity & tone', 'How your bot sounds'); label(c, 'Assistant name', 36, 140, 21); label(c, 'Customer asks', 36, 292, 21); label(c, 'Bot replies', 36, 430, 21);
    }, parts: {
      name: { x: 34, y: 156, w: RW, h: 84, r: 20, z: 0.26, d: 0.022, draw: (c, t) => {
        const str = t > 7.2 ? '' : typed(t, TYPE, NAME, 24); field(c, RW, 84, { r: 20, on: prog(t, 0.15, 0.35) * (1 - prog(t, 7, 7.3)) }); text(c, str || 'Name your bot', 26, 53, 31, { w: str ? 600 : 400, fill: str ? INK : '#b7b1c1', track: -0.025 });
        c.font = '600 31px Geist'; if (str && t < FLIP) caret(c, 32 + c.measureText(str).width, 24, 37, t);
      } },
      ask: { x: 34, y: 308, w: RW, h: 78, r: 20, z: 0.16, draw: (c) => { field(c, RW, 78, { r: 20 }); text(c, 'Do you ship COD?', 26, 49, 29, { w: 500, track: -0.02 }); } },
      rep: { x: 34, y: 446, w: RW, h: 134, r: 20, z: 0.2, draw: (c) => { field(c, RW, 134, { r: 20 }); lines(c, 'Yes, COD is available on most Indian pin codes.', 26, 55, 430, 29, { w: 500, track: -0.02 }); } },
    } });
    const chat = new s.Group(); rig.add(chat); chat.rotation.y = PI; chat.position.z = -0.012;
    const wall = st.piece({ w: W, h: H, r: 40, k: K, d: 0.05, parent: chat, bg: '#efe7dc', edge: '#efe7dc', draw: (c) => {
      chatWall(c, W, H); box(c, 0, 0, W, 118, 0, '#fbfaf8'); c.fillStyle = '#e3dfd9'; c.fillRect(0, 117, W, 1);
      c.beginPath(); c.arc(70, 60, 36, 0, 7); c.fillStyle = '#7430e8'; c.fill(); c.drawImage(art.wave, 47, 37, 46, 46);
      text(c, NAME, 122, 56, 30, { w: 650, track: -0.035 }); text(c, 'online', 122, 86, 21, { fill: OK, w: 550 });
    } });
    const q = st.piece({ w: 330, h: 84, r: 26, k: K, d: 0.024, parent: chat, bg: WA, draw: (c) => { text(c, 'Do you ship COD?', 24, 52, 31, { track: -0.02 }); ticks(c, 296, 64); } });
    const a = st.piece({ w: 448, h: 152, r: 26, k: K, d: 0.024, parent: chat, draw: (c, t) => { lines(c, typed(t, SAY + 0.15, 'Yes, COD is available on most Indian pin codes.', 60), 26, 60, 410, 32, { track: -0.02 }); } });
    const spill = st.halo({ size: 3.8, color: '#ffd9a0' });
    return (t, wave) => {
      const r1 = spring(t, FLIP, 1.5, 0.05), r2 = prog(t, BACK, BACK + 1.2, E.move), mid = Math.sin(clamp(prog(t, FLIP, FLIP + 1, E.linear)) * PI) + Math.sin(prog(t, BACK, BACK + 1.2, E.linear) * PI);
      s.put(rig, { y: 0.01 * wave(1), z: 0.1 * mid, rx: -0.02, ry: PI * (r1 + r2) + 0.012 * wave(1, 1) });
      const back = t > FLIP + 0.1 && t < BACK + 1; p.open(lerp(0.75, 0.08, prog(t, FLIP - 0.15, FLIP + 0.5, E.move)) + 0.67 * prog(t, BACK + 0.6, BACK + 1.2, E.move));
      chat.visible = back; p.under.visible = !back || true;
      const kq = spring(t, ASK, 0.9, 0.2), ka = spring(t, SAY, 1.0, 0.2);
      q.visible = back && t > ASK; q.position.set((W / 2 - 24 - 165) * K, (H / 2 - 190) * K - 0.1 * (1 - clamp(kq)), lerp(0.04, 0.09, kq)); q.rotation.x = -0.3 * (1 - kq); q.scale.setScalar(lerp(0.75, 1, kq));
      a.visible = back && t > SAY; a.position.set((-W / 2 + 40 + 224) * K, (H / 2 - 338) * K - 0.1 * (1 - clamp(ka)), lerp(0.05, 0.12, ka)); a.rotation.x = -0.3 * (1 - ka); a.scale.setScalar(lerp(0.75, 1.04, ka));
      spill.position.set(0, 0, -0.7); spill.set(0.25);
    };
  },
});
