/**
 * Rule builder, 8 s. "Define triggers (keyword, intent, tag) and actions (assign, escalate, pause bot)."
 * A rule is two halves. On the left Keyword is picked and "refund" is typed; on the right Assign is picked and Neha
 * drops in. The halves close on each other, light runs through the seam, and the rule turns Active.
 */
import { film, tapAt, show } from '../../kit';
import { silk, field, caret, box, text, icon, INK, VIOLET, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { tw, face, tick, lift } from './parts.mjs';

const PK = 0.0026, W = 356, H = 580, P1 = 0.9, TYPE = 1.35, TYPED = 1.95, P2 = 3.0, NEHA = 3.35, JOIN = 4.25, HIT = 4.7, BACK = 6.75, WORD = 'refund';
const L = [['Keyword', 'message-square'], ['Intent', 'zap'], ['Tag', 'tag']], R = [['Assign', 'user-check'], ['Escalate', 'shield-alert'], ['Pause bot', 'pause']];
export default film({
  tone: 'teal', dur: 8, start: 0.4, still: 5.8, bloom: 1, fov: 24, room: silk('teal'),
  cam: [
    [0, { yaw: 0.2, pitch: 0.08, dist: 3.75, at: [-0.26, 0.04, 0], open: 0.026, roll: 0.012 }],
    [2.1, { yaw: -0.3, pitch: 0.06, dist: 3.45, at: [0.42, 0.0, 0], open: 0.03, roll: -0.016 }, 1.25],
    [3.9, { yaw: -0.04, pitch: 0.05, dist: 4.3, at: [0, 0, 0], open: 0.02 }, 1.4],
    [6.3, { yaw: 0.2, pitch: 0.08, dist: 3.75, at: [-0.26, 0.04, 0], open: 0.026, roll: 0.012 }, 1.65],
  ],
  build(s) {
    const st = s.studio, home = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move);
    const half = (title, opts, pick, label, draw) => st.panel({ w: W, h: H, r: 38, k: PK, base: (c) => { text(c, title, 28, 72, 44, { w: 640, track: -0.045 }); text(c, label, 28, 438, 25, { fill: MUTE }); }, parts: {
      ...Object.fromEntries(opts.map(([n, ic], i) => [`o${i}`, { x: 22, y: 104 + i * 98, w: W - 44, h: 86, r: 24, z: 0.05 + 0.03 * (i === 0), d: 0.024, draw: (c, t) => {
        const on = i ? 0 : prog(t, pick, pick + 0.2) * home(t), w = W - 44; field(c, w, 86, { r: 24, on, bg: on > 0.5 ? '#f7f2ff' : '#fff' });
        icon(c, ic, 24, 27, 32, on > 0.5 ? VIOLET : '#8d8799', 2.1); text(c, n, 74, 54, 31, { w: 600, track: -0.03, fill: on > 0.5 ? '#4a17ad' : INK });
        if (on > 0) { c.beginPath(); c.arc(w - 40, 43, 15 * on, 0, 7); c.fillStyle = VIOLET; c.fill(); tick(c, w - 40, 45, 0.5, on, '#fff', 7); }
      } }])),
      val: { x: 22, y: 458, w: W - 44, h: 92, r: 24, z: 0.08, d: 0.026, draw },
    } });
    const n = (t) => Math.floor(clamp((t - TYPE) / (TYPED - TYPE)) * WORD.length) * (t < BACK + 0.4 ? 1 : 0);
    const a = half('When', L, P1, 'message contains', (c, t) => { const lit = prog(t, HIT, HIT + 0.2) * home(t); field(c, W - 44, 92, { r: 24, on: Math.max(lit, prog(t, TYPE - 0.2, TYPE) * (1 - prog(t, 2.4, 2.8))), color: '#e6a100', bg: n(t) ? '#fff8dc' : '#fff' }); const str = WORD.slice(0, n(t)); if (str) text(c, `"${str}"`, 28, 58, 35, { w: 660, fill: '#6b2f06', track: -0.02 }); if (t > TYPE - 0.2 && t < 2.4) caret(c, 34 + (str ? tw(`"${str}"`, 35, 660, -0.02) : 0), 26, 40, t); });
    const b = half('Then', R, P2, 'chat goes to', (c, t) => { const lit = prog(t, HIT + 0.1, HIT + 0.3) * home(t); field(c, W - 44, 92, { r: 24, on: lit, color: OK }); });
    const who = st.piece({ w: W - 68, h: 68, r: 34, k: PK, d: 0.026, res: 3, bg: '#f1eaff', parent: b, draw: (c) => { face(c, 'Neha Kapoor', 8, 8, 52); text(c, 'Neha Kapoor', 74, 45, 31, { w: 620, fill: '#4d1cae', track: -0.035 }); } });
    const link = st.piece({ w: 66, h: 66, r: 33, k: PK, d: 0.04, res: 3, bg: '#7430e8', draw: (c, t) => { box(c, 0, 0, 66, 66, 0, t > HIT ? '#16a45c' : '#7430e8'); icon(c, 'arrow-right', 15, 15, 36, '#fff', 2.8); } });
    const act = st.piece({ w: 184, h: 68, r: 34, k: PK, d: 0.03, res: 3, bg: '#16a45c', draw: (c) => { tick(c, 42, 36, 0.8, 1, '#fff', 6); text(c, 'ACTIVE', 70, 45, 28, { w: 680, fill: '#fff', track: 0.01 }); } });
    const seam = st.halo({ size: 3.6, color: '#2df09a' }), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const j = prog(t, JOIN, HIT, E.exit) * (1 - prog(t, BACK - 0.1, BACK + 0.8, E.move)), kick = t > HIT ? Math.exp(-(t - HIT) * 7) * Math.sin((t - HIT) * 22) : 0;
      const X = lerp(0.6, (W / 2) * PK - 0.012, j) + 0.016 * kick;
      s.put(a, { x: -X, y: 0.006 * wave(1), ry: lerp(0.12, 0, j), z: 0 }); s.put(b, { x: X, y: 0.006 * wave(1, 1.2), ry: lerp(-0.12, 0, j), z: 0 });
      lift(a, 1, { o0: -0.03 * tapAt(t, P1) }); lift(b, 1, { o0: -0.03 * tapAt(t, P2) });
      const d = spring(t, NEHA, 0.85, 0.16), dn = clamp(d) * home(t); who.visible = dn > 0.01; const o = b.at(W / 2, 504, 0.1); who.position.set(o[0], o[1] + 0.1 * (1 - d), 0.125 + 0.3 * (1 - clamp(d))); who.scale.setScalar(Math.max(0.01, dn < 1 && t > BACK ? dn : 1));
      const lk = spring(t, HIT - 0.12, 0.8, 0.25) * (1 - prog(t, BACK - 0.2, BACK + 0.25, E.exit)); s.put(link, { x: 0, y: (H / 2 - 504) * PK, z: 0.2, s: lk });
      const ac = spring(t, HIT + 0.35, 0.8, 0.2) * (1 - prog(t, BACK - 0.2, BACK + 0.25, E.exit)); s.put(act, { x: 236 * PK, y: (H / 2 - 57) * PK, z: 0.11, rx: (1 - clamp(ac)) * 1.4, s: ac > 0.02 ? 1 : 0 });
      seam.position.set(0, 0, -0.8); seam.set(0.5 * prog(t, HIT, HIT + 0.25) * home(t));
      const s1 = show(t, 0.25, 1.5, { bounce: 0, dur: 0.55 }), s2 = show(t, 2.4, 3.5, { bounce: 0, dur: 0.6 }), k = clamp(t < 2 ? s1 : s2), sx = t < 2 ? -X : X;
      const q = a.at(250, 166); f.set(sx + q[0] + (1 - k) * 0.3, q[1] - (1 - k) * 0.3, 0.15, Math.max(tapAt(t, P1), tapAt(t, P2)), k);
    };
  },
});
