/**
 * Chat rules, 14 s. One word finds one person.
 *  0.0 words: Right chat, right person.
 *  2.2 Priya's message hangs over the real rule. The word "exchange" lights up, leaves her sentence and drops into the
 *      empty quotes of the condition. The rule runs: its target path turns on, Neha comes forward, the chat docks to her.
 *  9.0 words: No one digs through the inbox.
 * 10.7 Neha's own inbox, Priya's chat already open, and the reply types itself.
 */
import { film, show, wrapText, image } from '../../kit';
import { silk, caret, box, text, icon, INK, VIOLET, BODY, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { tw, face, hair, tick, lift } from './parts.mjs';

const PK = 0.0026, W = 720, H = 440, LIT = 3.3, FLY = 3.75, HIT = 4.75, RUN = 5.15, DOCK = 5.75, OUT = 8.75;
const A = 'Can I ', WORD = 'exchange', B = ' this for an L?', FS = 40, WS = 33;
export default film({
  tone: 'teal', dur: 14, start: 0.95, still: 7.6, bloom: 1, fov: 24, room: silk('teal'),
  words: [{ at: 0, to: 2.2, lines: ['Right chat,', 'right person.'] }, { at: 9.0, to: 10.75, lines: ['No one digs', 'through the inbox.'] }],
  cam: [
    [0, { yaw: -0.4, pitch: 0.12, dist: 2.9, at: [0, 0.3, 0.1], open: 0.03, roll: -0.03 }],
    [2.2, { yaw: -0.14, pitch: 0.06, dist: 3.0, at: [-0.02, 0.36, 0.15], open: 0.026 }, 1.4],
    [3.75, { yaw: 0.24, pitch: 0.12, dist: 2.75, at: [-0.02, 0.02, 0.1], open: 0.034, roll: 0.02 }, 1.15],
    [5.2, { yaw: 0.06, pitch: 0.05, dist: 3.95, at: [0, 0, 0], open: 0.02 }, 1.5],
    [9.0, { yaw: 0.2, pitch: 0.05, dist: 3.9, at: [0, 0, 0], open: 0.02 }, 0.1],
    [10.75, { yaw: -0.16, pitch: 0.05, dist: 3.35, at: [0, 0.02, 0], open: 0.022 }, 2.4],
    [13.2, { yaw: -0.4, pitch: 0.12, dist: 2.9, at: [0, 0.3, 0.1], open: 0.03, roll: -0.03 }, 0.8],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    const wW = tw(WORD, WS, 680) + 8, wA = tw(A, FS), bw = tw(WORD, FS, 640) + 26, run = (t) => prog(t, RUN, RUN + 0.45);
    // ---- the rule, as on Chat routing & rules
    const CH = 74, CX = 150, cq = 66 + tw('message', WS, 620) + 14 + tw('contains', WS) + 14, cw = cq + tw('"', WS, 680) * 2 + wW + 34;
    const rule = st.panel({ w: W, h: H, r: 38, k: PK, base: (c) => {
      box(c, 28, 34, 88, 88, 26, '#f4eeff'); c.strokeStyle = '#dccdfc'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(29, 35, 86, 86, 25); c.stroke(); text(c, '1', 72, 92, 40, { w: 640, align: 'center', fill: '#5a1fc4' });
      text(c, 'Exchanges & returns', 144, 72, 38, { w: 640, track: -0.035 }); text(c, 'Priority 1', 144, 108, 25, { fill: MUTE });
      c.fillStyle = HAIR; c.fillRect(28, 254, W - 56, 2);
      icon(c, 'arrow-right', 38, 320, 40, '#a49db3', 2);
    }, parts: {
      on: { x: W - 158, y: 46, w: 128, h: 58, r: 20, z: 0.06, d: 0.022, bg: '#def5e8', draw: (c) => text(c, 'ACTIVE', 64, 39, 25, { w: 680, align: 'center', fill: '#0b7040', track: 0.01 }) },
      cond: { x: 28, y: 152, w: cw, h: CH, r: 37, z: 0.09, d: 0.026, bg: '#fffbe8', draw: (c, t) => {
        const on = prog(t, HIT, HIT + 0.2) * lerp(1, 0.35, prog(t, HIT + 0.5, HIT + 1.4)); box(c, 0, 0, cw, CH, 0, '#fffbe8'); c.globalAlpha = on; c.fillStyle = '#ffd04d'; c.fillRect(0, 0, cw, CH); c.globalAlpha = 1; hair(c, cw, CH, 36, '#ffdf86', 3);
        icon(c, 'zap', 24, 22, 31, '#d98300', 2.4); let x = 66; text(c, 'message', x, 49, WS, { w: 620, fill: '#6b2f06' }); x += tw('message', WS, 620) + 14; text(c, 'contains', x, 49, WS, { fill: '#a4662c' });
        text(c, '"', cq, 49, WS, { w: 680, fill: '#6b2f06' }); text(c, '"', cq + tw('"', WS, 680) + wW, 49, WS, { w: 680, fill: '#6b2f06' });
        if (t < HIT) { c.setLineDash([6, 6]); c.strokeStyle = '#e2b34a'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(cq + tw('"', WS, 680) + 2, 15, wW - 4, 44, 10); c.stroke(); c.setLineDash([]); } else text(c, WORD, cq + tw('"', WS, 680) + 4, 49, WS, { w: 680, fill: '#6b2f06' });
      } },
      path: { x: 104, y: 282, w: W - 132, h: 124, r: 28, z: 0.1, d: 0.03, bg: '#faf8ff', draw: (c, t) => {
        const w = W - 132, k = run(t); box(c, 0, 0, w, 124, 0, '#faf8ff'); if (k > 0) { c.fillStyle = '#efe6ff'; c.fillRect(0, 0, w * k, 124); }
        hair(c, w, 124, 27, k > 0.5 ? VIOLET : '#ddd0fb', k > 0.5 ? 5 : 2.5); text(c, 'TARGET PATH', 126, 50, 21, { w: 680, fill: VIOLET, track: 0.06 }); text(c, 'Neha Kapoor', 126, 90, 37, { w: 640, fill: '#2b0f66', track: -0.03 });
      } },
    } });
    const neha = st.piece({ w: 84, h: 84, r: 42, k: PK, d: 0.034, res: 3, bg: '#ffd9b8', parent: rule.part.path, draw: (c) => face(c, 'Neha Kapoor', 0, 0, 84) });
    const done = st.piece({ w: 172, h: 60, r: 30, k: PK, d: 0.03, res: 3, bg: '#16a45c', parent: rule.part.path, draw: (c) => { tick(c, 36, 32, 0.68, 1, '#fff', 6); text(c, 'Assigned', 58, 40, 23, { w: 640, fill: '#fff', track: -0.02 }); } });
    // ---- her message
    const MW = 60 + wA + bw + tw(B, FS) + 44, MH = 190;
    const msg = st.piece({ w: MW, h: MH, r: 34, k: PK, d: 0.03, res: 3, draw: (c, t) => {
      image(c, art.priya, 32, 26, 60, 60, 30, 0.4); text(c, 'Priya Sharma', 108, 66, 28, { w: 620, track: -0.025 }); c.drawImage(art.whatsapp, MW - 74, 34, 42, 42);
      const k = prog(t, LIT, LIT + 0.35), on = k > 0.35; text(c, A, 34, 146, FS); text(c, B, 34 + wA + lerp(tw(WORD, FS), bw + 2, k), 146, FS);
      box(c, 34 + wA, 108, bw * k, 54, 14, '#ffd04d'); text(c, WORD, 34 + wA + 12 * k, 146, FS, { w: on ? 640 : 400, fill: on ? '#3d2300' : INK });
    } });
    st.shade({ w: MW * PK, h: MH * PK, r: 0.08, soft: 0.2, o: 0.3, parent: msg });
    const word = st.piece({ w: bw, h: 54, r: 14, k: PK, d: 0.028, res: 3, bg: '#ffd04d', draw: (c) => text(c, WORD, 12, 38, FS, { w: 640, fill: '#3d2300' }) });
    const amber = st.halo({ size: 2.4, color: '#ffcf4a' }), green = st.halo({ size: 4.4, color: '#2df09a' });
    // ---- her inbox
    const IW = 680, IH = 580, ANS = 'Yes, Priya. I will swap your M for an L today.', T0 = 11.75;
    const box2 = st.panel({ w: IW, h: IH, r: 40, k: PK, base: (c) => {
      box(c, 0, 118, IW, IH - 118, 0, '#efe7dc'); c.fillStyle = HAIR; c.fillRect(0, 117, IW, 2); image(c, art.priya, 30, 26, 66, 66, 33, 0.4); text(c, 'Priya Sharma', 114, 71, 34, { w: 640, track: -0.035 });
    }, parts: {
      me: { x: IW - 266, y: 30, w: 238, h: 60, r: 30, z: 0.07, d: 0.026, bg: '#f1eaff', draw: (c) => { face(c, 'Neha Kapoor', 8, 8, 44); text(c, 'Neha Kapoor', 62, 39, 26, { w: 620, fill: '#4d1cae', track: -0.03 }); } },
      q: { x: 28, y: 146, w: tw(A + WORD + B, 36) + 52, h: 92, r: 24, z: 0.05, d: 0.022, draw: (c) => text(c, A + WORD + B, 26, 58, 36) },
      a: { x: IW - 28 - 470, y: 262, w: 470, h: 142, r: 24, z: 0.09, d: 0.024, bg: '#d6f7c6', draw: (c, t) => { const n = Math.floor(clamp((t - T0) / 0.85) * ANS.length), str = ANS.slice(0, n); c.font = '400 36px Geist'; c.letterSpacing = '-0.4px'; wrapText(c, ANS, 420).reduce((u, r, i) => { text(c, str.slice(u, u + r.length), 26, 58 + i * 48, 36); return u + r.length + 1; }, 0); } },
      write: { x: 28, y: IH - 112, w: IW - 56, h: 84, r: 42, z: 0.05, d: 0.022, draw: (c) => { text(c, 'Reply as Neha', 34, 53, 31, { fill: '#9a94a5' }); c.beginPath(); c.arc(IW - 56 - 42, 42, 32, 0, 7); c.fillStyle = VIOLET; c.fill(); icon(c, 'send', IW - 56 - 58, 26, 31, '#fff', 2.1); } },
    } });
    return (t, wave) => {
      const inn = clamp(show(t, 2.1, 1e9, { dur: 1.4, bounce: 0.03 })), gone = prog(t, OUT - 0.4, OUT + 0.2, E.exit), wide = prog(t, 5.2, 6.4, E.move);
      const RY = -0.32, MY = 0.6;
      rule.visible = msg.visible = t > 2.05 && gone < 1;
      const vis = rule.visible ? 1 - 0.5 * gone : 0;
      s.put(rule, { y: RY + 0.08 * wide - 0.7 * (1 - inn), rx: -0.05 - 0.5 * (1 - inn), z: -0.4 * gone, s: vis });
      const hit = t > HIT ? Math.exp(-(t - HIT) * 6) : 0, kr = spring(t, RUN + 0.1, 0.9, 0.2);
      lift(rule, 0.6, { cond: 0.02 + 0.05 * kr * 0 - 0.045 * hit, path: 0.12 * kr });
      neha.position.set((-(W - 132) / 2 + 66) * PK, 0, 0.034 + 0.05 * kr); neha.scale.setScalar(1 + 0.08 * kr);
      const dn = spring(t, DOCK + 0.75, 0.8, 0.25); done.visible = dn > 0.01; done.position.set(((W - 132) / 2 - 108) * PK, 0, 0.04 + 0.03 * dn); done.scale.setScalar(Math.max(0.01, dn));
      // the message, then docked to Neha
      const mi = clamp(show(t, 2.35, 1e9, { dur: 1.3, bounce: 0.05 })), dock = prog(t, DOCK, DOCK + 0.95, E.move);
      s.put(msg, { x: lerp(-0.02, 0.02, dock), y: lerp(MY, 0.545, dock) + 0.55 * (1 - mi) + 0.006 * wave(2), z: lerp(0.24, 0.12, dock) + 0.3 * Math.sin(dock * Math.PI) - 0.4 * gone, rx: 0.4 * (1 - mi), rz: lerp(-0.012, 0, dock), s: vis * lerp(1, 0.98, dock) });
      // the word leaves the sentence for the rule
      const k = prog(t, FLY, HIT, E.move), arc = Math.sin(k * Math.PI), from = [msg.position.x + (34 + wA + bw / 2 - MW / 2) * PK, MY + (MH / 2 - 135) * PK, 0.27], c1 = rule.at(28 + cq + tw('"', WS, 680) + wW / 2, 152 + CH / 2), to = [c1[0], RY + 0.08 * wide + c1[1], 0.16];
      s.put(word, { x: lerp(from[0], to[0], k) + 0.1 * arc, y: lerp(from[1], to[1], k), z: lerp(from[2], to[2], k) + 0.34 * arc, rz: -0.12 * arc, ry: 0.25 * arc, s: t > FLY - 0.05 && t < HIT ? lerp(1, WS / FS, k) : 0 });
      amber.position.set(0, -0.2, -0.8); amber.set(0.5 * prog(t, HIT, HIT + 0.2) * (1 - prog(t, HIT + 0.6, HIT + 1.6)));
      green.position.set(0.1, 0, -0.85); green.set(0.45 * prog(t, DOCK + 0.8, DOCK + 1.2) * (1 - gone));
      const p2 = show(t, 10.65, 13.95, { dur: 1.3, bounce: 0.05, leave: 0.75 }), q = clamp(p2);
      s.put(box2, { y: -0.01 - (1 - p2) * 1.6, rx: -0.04 - 0.4 * (1 - q), ry: 0.02 * wave(2), s: p2 > 0.002 ? 1 : 0 });
      const as = spring(t, T0 - 0.15, 0.8, 0.16); lift(box2, 1); box2.part.a.visible = as > 0.01; box2.part.a.scale.setScalar(Math.max(0.01, lerp(0.7, 1, as))); box2.part.a.position.y -= 0.12 * (1 - as);
    };
  },
});
