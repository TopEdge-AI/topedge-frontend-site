/**
 * Takeover, 8 s. "When an agent takes control, automation and AI pause until Release."
 * The AI is mid-reply to Priya. Neha taps Reply myself: a sheet of frosted glass slides over AI and Automations and both
 * freeze to Paused, the half-typed bot reply sinks, and her own words go out. Release, and the glass slides away.
 */
import { film, tapAt, show, image } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { tw, violet, hair, lift } from './parts.mjs';

const PK = 0.0026, W = 700, H = 610, TAKE = 1.35, TYPE = 2.55, TYPED = 3.35, FREE = 5.75, S = 36;
const Q = 'Can I change my address?', ANS = 'Sure Priya, send me the new one.', BOT = 'Let me check order #1042';
export default film({
  tone: 'violet', dur: 8, start: 0.35, still: 4.4, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: -0.22, pitch: 0.06, dist: 4.25, at: [0, 0, 0], open: 0.022, roll: -0.01 }],
    [0.7, { yaw: 0.2, pitch: 0.12, dist: 3.7, at: [0.1, 0.12, 0], open: 0.028, roll: 0.015 }, 1.1],
    [1.75, { yaw: 0.3, pitch: -0.02, dist: 3.85, at: [0.04, -0.08, 0.05], open: 0.032, roll: 0.02 }, 1.5],
    [4.6, { yaw: -0.06, pitch: 0.05, dist: 4.1, at: [0, 0, 0], open: 0.022 }, 1.4],
    [6.4, { yaw: -0.22, pitch: 0.06, dist: 4.25, at: [0, 0, 0], open: 0.022, roll: -0.01 }, 1.5],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    const off = (t) => prog(t, TAKE + 0.35, TAKE + 0.75) * (1 - prog(t, FREE + 0.2, FREE + 0.55)); // paused
    const engine = (name, ic) => (c, t) => {
      const w = 316, k = off(t); box(c, 0, 0, w, 104, 0, k > 0.5 ? '#eceaf1' : '#ffffff'); hair(c, w, 104, 29, k > 0.5 ? '#d5d1de' : '#bfe8d0', 3);
      box(c, 18, 20, 64, 64, 20, k > 0.5 ? '#dcd8e4' : '#f1eaff'); if (ic) icon(c, ic, 34, 36, 32, k > 0.5 ? '#7d778a' : VIOLET, 2.2); else { box(c, 18, 20, 64, 64, 20, k > 0.5 ? '#a9a3b5' : VIOLET); c.drawImage(art.wave, 27, 29, 46, 46); }
      text(c, name, 98, 48, 29, { w: 620, track: -0.03, fill: k > 0.5 ? '#5d5868' : INK });
      if (k > 0.5) { box(c, 99, 64, 6, 20, 2, '#b05a00'); box(c, 110, 64, 6, 20, 2, '#b05a00'); text(c, 'Paused', 126, 83, 26, { w: 620, fill: '#a35200' }); } else { c.beginPath(); c.arc(107, 74, 6 + 1.4 * Math.sin((t / 8) * Math.PI * 20), 0, 7); c.fillStyle = OK; c.fill(); text(c, 'Running', 124, 83, 26, { w: 580, fill: '#0b7040' }); }
    };
    const aw = tw(ANS, S) + 52, qw = tw(Q, S) + 52, bw = tw(BOT, S) + 100;
    const p = st.panel({ w: W, h: H, r: 40, k: PK, base: (c) => {
      box(c, 0, 116, W, 352, 0, '#efe7dc'); c.fillStyle = HAIR; c.fillRect(0, 115, W, 2); c.fillRect(0, 467, W, 2); image(c, art.priya, 28, 24, 68, 68, 34, 0.4); text(c, 'Priya Sharma', 114, 70, 35, { w: 640, track: -0.035 });
    }, parts: {
      q: { x: 24, y: 142, w: qw, h: 90, r: 24, z: 0.05, d: 0.022, draw: (c) => text(c, Q, 26, 57, S) },
      ai: { x: 24, y: 487, w: 316, h: 104, r: 30, z: 0.04, d: 0.026, draw: engine('AI replies', null) },
      auto: { x: W - 340, y: 487, w: 316, h: 104, r: 30, z: 0.04, d: 0.026, draw: engine('Automations', 'git-branch') },
    } });
    const btn = st.piece({ w: 240, h: 72, r: 36, k: PK, d: 0.034, res: 3, parent: p, bg: '#7430e8', draw: (c) => { violet(c, 240, 72); icon(c, 'hand', 24, 20, 32, '#fff', 2.2); text(c, 'Reply myself', 64, 46, 26, { w: 620, fill: '#fff', track: -0.025 }); }, back: (c) => { box(c, 0, 0, 240, 72, 0, '#0f8f55'); icon(c, 'play', 48, 21, 30, '#fff', 2.4); text(c, 'Release', 92, 47, 30, { w: 640, fill: '#fff', track: -0.02 }); } });
    const bot = st.piece({ w: bw, h: 90, r: 24, k: PK, d: 0.024, res: 3, parent: p, bg: '#efe6ff', draw: (c, t) => {
      text(c, BOT, 26, 57, S, { fill: '#3a1480' }); const run = t < TAKE || t > 6.6; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(bw - 58 + i * 15, 50 - (run ? 5 * Math.max(0, Math.sin((t / 8) * Math.PI * 24 - i * 0.9)) : 0), 4.5, 0, 7); c.fillStyle = '#7c3aed'; c.fill(); }
    } });
    const me = st.piece({ w: aw, h: 90, r: 24, k: PK, d: 0.026, res: 3, parent: p, bg: '#d6f7c6', draw: (c, t) => text(c, ANS.slice(0, Math.floor(clamp((t - TYPE) / (TYPED - TYPE)) * ANS.length)), 26, 57, S) });
    const ice = new s.Group(); s.stage.add(ice); const glass = st.pane({ w: 1.94, h: 0.42, r: 0.13, d: 0.07, frost: 0.7, tint: '#eef0ff', wash: 0.05, parent: ice });
    const f = s.finger({ size: 0.13 });
    return (t, wave) => {
      s.put(p, { y: 0.006 * wave(1) }); const pr = Math.max(tapAt(t, TAKE), tapAt(t, FREE)); lift(p, 1);
      const fl = spring(t, TAKE + 0.08, 0.85, 0.16) - spring(t, FREE + 0.08, 0.85, 0.1), turn = Math.sin(clamp(fl) * Math.PI);
      const b = p.at(W - 24 - 122, 58); btn.position.set(b[0], b[1], 0.07 + 0.2 * turn - 0.03 * pr); btn.rotation.x = Math.PI * fl;
      const dead = prog(t, TAKE + 0.35, TAKE + 0.95, E.exit), born = spring(t, 6.35, 0.85, 0.12), on = t < 5 ? 1 - dead : born;
      const bp = p.at(W - 24 - bw / 2, 299); bot.visible = on > 0.01; bot.position.set(bp[0], bp[1] - 0.05 * (1 - on), lerp(-0.02, 0.05, on)); bot.scale.setScalar(lerp(0.9, 1, on));
      const m = spring(t, TYPE - 0.2, 0.7, 0.16) * (1 - prog(t, 6.0, 6.4, E.exit)), mp = p.at(W - 24 - aw / 2, 299); me.visible = m > 0.01; me.position.set(mp[0], mp[1] - 0.05 * (1 - m), lerp(-0.02, 0.09, m)); me.scale.setScalar(lerp(0.9, 1, m));
      const g = spring(t, TAKE + 0.2, 1.05, 0.06), gone = prog(t, FREE + 0.1, FREE + 0.85, E.move);
      s.put(ice, { x: lerp(2.6, 0, g) + gone * 2.7, y: (H / 2 - 539) * PK, z: 0.2, ry: 0.4 * (1 - clamp(g)) + 0.4 * gone, s: t > TAKE + 0.2 && gone < 1 ? 1 : 0 }); glass.children[0].visible = ice.visible;
      const s1 = show(t, 0.6, 1.9, { bounce: 0, dur: 0.6 }), s2 = show(t, 4.95, 6.3, { bounce: 0, dur: 0.6 }), k = clamp(t < 3.5 ? s1 : s2), q = p.at(W - 70, 84);
      f.set(q[0] + (1 - k) * 0.3, q[1] - (1 - k) * 0.3, 0.14, pr, k);
    };
  },
});
