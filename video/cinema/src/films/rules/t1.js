/**
 * Keyword routing, 8 s. "Match COD, refund, or 'talk to human' phrases and assign to ops or sales before the queue piles up."
 * Three chats wait one behind the other. The front one's phrase lights up, the matching condition snaps on under it,
 * and the chat swings down into the right team's tray. The next steps up. Three beats, the queue is empty.
 */
import { film } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { tw, cond, condW, hair, lift } from './parts.mjs';

const PK = 0.00262, MW = 600, MH = 132, FS = 42, LEG = 2.15, GO = 1.35, T0 = 0.05, END = 6.95;
const CHATS = [['Is ', 'COD', ' available?', 'COD', 0, 0], ['I want a ', 'refund', ' please', 'refund', 0, 1], ['Let me ', 'talk to human', '', 'talk to human', 1, 0]];
const TW = 316, TH = 280, TX = [-0.43, 0.43], TY = -0.5;
export default film({
  tone: 'teal', dur: 8, start: 0.75, still: 3.1, bloom: 1, fov: 24, room: silk('teal'),
  cam: [
    [0, { yaw: -0.24, pitch: 0.12, dist: 4.65, at: [0, 0.05, 0], open: 0.024, roll: -0.012 }],
    [2.0, { yaw: 0.16, pitch: 0.14, dist: 4.5, at: [0, 0.05, 0], open: 0.024, roll: 0.01 }, 2.6],
    [5.2, { yaw: -0.24, pitch: 0.12, dist: 4.65, at: [0, 0.05, 0], open: 0.024, roll: -0.012 }, 2.6],
  ],
  build(s) {
    const st = s.studio;
    const trays = ['Ops', 'Sales'].map((n, i) => {
      const cnt = (t) => CHATS.filter((q, j) => q[4] === i && t > T0 + j * LEG + GO + 0.6).length * (t < END + 0.3 ? 1 : 0);
      return st.panel({ w: TW, h: TH, r: 36, k: PK, base: (c, t) => {
        box(c, 22, 22, 58, 58, 18, '#f1eaff'); icon(c, i ? 'shopping-bag' : 'users', 37, 37, 28, VIOLET, 2.1); text(c, n, 96, 64, 37, { w: 640, track: -0.035 });
        box(c, TW - 76, 24, 54, 54, 27, cnt(t) ? '#7c3aed' : '#f1eff5'); text(c, String(cnt(t)), TW - 49, 62, 29, { w: 640, align: 'center', fill: cnt(t) ? '#fff' : MUTE });
        box(c, 16, 92, TW - 32, TH - 108, 24, '#f3f0f9');
      }, parts: {} });
    });
    const chats = CHATS.map(([a, w, b, , side, slot]) => {
      const wa = tw(a, FS), ww = tw(w, FS, 640) + 24;
      const m = st.piece({ w: MW, h: MH, r: 34, k: PK, d: 0.03, res: 3, draw: (c, t) => {
        c.drawImage(s.art.whatsapp, 28, 38, 56, 56); const i = chats.indexOf(m), k = prog(t, T0 + i * LEG + 0.35, T0 + i * LEG + 0.75) * (1 - prog(t, END, END + 0.6, E.move)), x = 106;
        text(c, a, x, 80, FS); box(c, x + wa, 38, ww * k, 58, 15, '#ffd04d'); text(c, w, x + wa + 12 * k, 80, FS, { w: k > 0.4 ? 640 : 400, fill: k > 0.4 ? '#3d2300' : INK }); text(c, b, x + wa + lerp(tw(w, FS), ww, k), 80, FS);
      } });
      return m;
    });
    const H = 66, conds = CHATS.map(([, , , w]) => { const cw = condW(w, H); return st.piece({ w: cw, h: H, r: 33, k: PK, d: 0.026, res: 3, bg: '#fffbe8', draw: (c) => cond(c, w, cw, H) }); });
    return (t, wave) => {
      trays.forEach((p, i) => { const hit = CHATS.reduce((a, q, j) => { const u = t - (T0 + j * LEG + GO + 0.62); return a + (q[4] === i && u > 0 ? Math.exp(-u * 6) * Math.cos(u * 13) : 0); }, 0); s.put(p, { x: TX[i], y: TY - 0.03 * hit, z: 0, rx: -0.12 }); });
      const fill = prog(t, END, 7.75, E.move);
      chats.forEach((m, i) => {
        const [, , , , side, slot] = CHATS[i], t0 = T0 + i * LEG, go = prog(t, t0 + GO, t0 + GO + 0.75, E.move);
        // place in the queue: 0 is the front
        let q = i; for (let j = 0; j < i; j++) q -= spring(t, T0 + j * LEG + GO + 0.35, 0.9, 0.1);
        const back = fill; // when the day turns over, the same three step back in from behind
        const X = lerp(0, TX[side], go), Y = lerp(0.6 + q * 0.15, TY + (TH / 2 - 98 - 34 - slot * 80) * PK + 0.012, go), Z = lerp(0.32 - q * 0.36, 0.09, go) + 0.32 * Math.sin(go * Math.PI);
        if (back > 0) { const y0 = lerp(Y - 0.1 * 0, 0.6 + i * 0.15, back); s.put(m, { x: lerp(X, 0, back), y: y0, z: lerp(Z, 0.32 - i * 0.36, back) + 0.3 * Math.sin(back * Math.PI), rx: -0.12 * (1 - back), s: lerp(0.455, 1, back) }); }
        else s.put(m, { x: X, y: Y, z: Z, rx: -0.12 * go, rz: (side ? -1 : 1) * 0.12 * Math.sin(go * Math.PI), s: lerp(1, 0.455, go) });
        const c = conds[i], k = spring(t, t0 + 0.55, 0.75, 0.22) * (1 - prog(t, t0 + GO + 0.05, t0 + GO + 0.4, E.exit));
        s.put(c, { x: 0, y: 0.6 - 0.3 * Math.min(1, k), z: 0.36 + 0.03 * k, rx: (1 - clamp(k)) * 1.2, s: k > 0.02 ? lerp(0.7, 1, clamp(k)) : 0 });
      });
    };
  },
});
