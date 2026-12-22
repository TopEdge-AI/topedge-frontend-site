/**
 * Intent detection, 14.5 s. The same phone twice: a plain question that costs no AI at all, and a real one that wakes it.
 *  0.0 words: Know what they want.
 *  2.2 "Order kab aayega?" hangs in the air. A pane of violet glass passes over it and prints what it means: Shipping, 96%.
 *  4.9 the message drops into the shopper's chat. The flow answers. TopEdge AI's glass sleeps beside it: AI tokens 0.
 *  8.7 words: Save AI for the rest.
 * 10.4 a product question arrives. Now the glass lights up, the tag turns over, and the answer types itself.
 */
import { film } from '../kit';
import { silk, field, box, text, icon, tag, thread, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, show, E } from './brain/base.mjs';
import { badge, ticks, grad, WA, PI } from './brain/parts.mjs';

const K = 0.0026, READ = 3.05, PRINT = 3.55, DROP = 4.95, HOME = 5.75, REPLY = 6.75, OUT1 = 8.72, IN2 = 10.35, ASK = 11.0, WAKE = 11.55, SAY = 12.35, OUT2 = 14.5, PS = 1.3, PX = 0, PY = -0.27;
export default film({
  tone: 'rose', dur: 14.5, start: 0.95, still: 7.8, bloom: 1, fov: 24, room: silk('rose'),
  words: [{ at: 0, to: 2.25, lines: ['Know what', 'they want.'] }, { at: 8.65, to: 10.4, lines: ['Save AI for', 'the rest.'] }],
  cam: [
    [0, { yaw: -0.34, pitch: 0.1, dist: 3.0, at: [0, 0.1, 0.1], open: 0.03, roll: -0.03 }],
    [2.25, { yaw: 0.2, pitch: 0.03, dist: 3.15, at: [0, 0.02, 0.1], open: 0.026, roll: 0.015 }, 2.4],
    [4.9, { yaw: -0.2, pitch: 0.04, dist: 3.0, at: [0, 0.09, 0.05], open: 0.024, roll: -0.01 }, 1.7],
    [6.6, { yaw: 0.08, pitch: 0.03, dist: 2.95, at: [0, 0.05, 0.05], open: 0.022 }, 2.0],
    [8.65, { yaw: 0.24, pitch: 0.05, dist: 3.0, at: [0, 0.1, 0.05], open: 0.022, roll: 0.01 }, 0.1],
    [10.4, { yaw: -0.08, pitch: 0.03, dist: 2.95, at: [0, 0.05, 0.05], open: 0.022 }, 2.2],
    [14.4, { yaw: -0.34, pitch: 0.1, dist: 3.0, at: [0, 0.1, 0.1], open: 0.03, roll: -0.03 }, 0.1],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    // ---- the message, big, and the glass that reads it
    const say = st.piece({ w: 470, h: 116, r: 34, k: K, d: 0.036, res: 3.4, bg: WA, edge: '#f3fbee', draw: (c) => { text(c, 'Order kab aayega?', 34, 72, 41, { w: 520, track: -0.03 }); ticks(c, 410, 90); } });
    const lens = new s.Group(); s.stage.add(lens);
    const glass = st.pane({ w: 1.16, h: 0.42, r: 0.14, d: 0.08, frost: 2.2, tint: '#a57bff', wash: 0.12, parent: lens });
    const print = st.piece({ w: 416, h: 132, r: 34, k: K, d: 0.022, res: 3.4, bg: '#ffffff', parent: lens, draw: (c, t) => {
      const k = prog(t, PRINT, PRINT + 0.75, E.move); badge(c, 'truck', 24, 26, 80, '#7430e8', '#fff'); text(c, 'They want', 126, 52, 23, { fill: MUTE }); text(c, 'Shipping', 124, 99, 43, { w: 660, track: -0.045 });
      text(c, `${Math.round(96 * k)}%`, 392, 85, 43, { w: 660, align: 'right', fill: VIOLET, track: -0.045 });
    } });
    // ---- the chat
    const typed = (t, at, str) => str.slice(0, Math.max(3, Math.floor(clamp((t - at) / 0.8) * str.length)));
    const A1 = 'Order #1042 ships tomorrow.', A2 = 'Yes, M fits chest 38 to 40 inches.';
    const phone = s.phone((c, t) => (t < 9.5
      ? thread(c, t, [{ at: HOME - 0.02, me: true, text: 'Order kab aayega?' }, { at: REPLY, typing: 0.45, text: typed(t, REPLY, A1) }], { size: 27, time: '2:14' })
      : thread(c, t, [{ at: ASK, me: true, text: 'Will M fit a 40 inch chest?' }, { at: SAY, typing: 0.6, text: typed(t, SAY, A2) }], { size: 27, time: '2:20' })));
    st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone });
    // ---- TopEdge AI, asleep then awake
    const ai = new s.Group(); s.stage.add(ai);
    const core = st.piece({ w: 150, h: 150, r: 46, k: K, d: 0.07, res: 3, parent: ai, bg: '#ded9e4', draw: (c, t) => { const k = t > 9.5 ? prog(t, WAKE, WAKE + 0.5) : 0; c.globalAlpha = k; grad(c, 150, 150, '#9a63ff', '#5a1cc9'); c.globalAlpha = lerp(0.75, 1, k); c.save(); if (k < 0.5) c.filter = 'brightness(.62) grayscale(1)'; c.drawImage(art.wave, 27, 27, 96, 96); c.restore(); c.globalAlpha = 1; } });
    const bill = st.piece({ w: 236, h: 116, r: 34, k: K, d: 0.034, res: 3.4, parent: ai, draw: (c) => { text(c, 'AI tokens', 26, 44, 22, { fill: MUTE, w: 500 }); text(c, '₹0', 24, 95, 52, { w: 680, track: -0.05 }); text(c, 'not used', 100, 93, 25, { w: 550, fill: '#0c7a45', track: -0.02 }); },
      back: (c) => { grad(c, 236, 116, '#8a4dff', '#5a1cc9'); text(c, 'AI Brain', 26, 44, 22, { fill: '#dccbff', w: 500 }); text(c, 'Answering', 25, 88, 35, { w: 650, fill: '#fff', track: -0.035 }); } });
    st.shade({ w: 236 * K, h: 116 * K, r: 0.08, soft: 0.14, o: 0.34, parent: bill });
    const aura = st.halo({ size: 2.6, color: '#a66bff' }), green = st.halo({ size: 3, color: '#2fe08e' });
    return (t, wave) => {
      const first = t < 9.5, up = spring(t, 2.2, 1.25, 0.1), go = prog(t, DROP, HOME, E.move);
      // the bubble, then its place in the chat
      s.put(say, { x: lerp(0, 0.125, go), y: lerp(lerp(-0.9, 0.24, up), 0.285, go) + 0.12 * Math.sin(go * PI), z: lerp(0.18, 0.075, go) + 0.12 * Math.sin(go * PI), rx: 0.7 * (1 - clamp(up)), ry: 0.05 * (1 - go), s: t > 2.15 && t < HOME + 0.16 ? lerp(1, 0.5, go) : 0 });
      const sweep = prog(t, READ, PRINT + 0.05, E.move), inn = prog(t, 2.55, READ + 0.1, E.move), away = prog(t, DROP - 0.05, DROP + 0.7, E.exit);
      s.put(lens, { x: -1.5 * away, y: lerp(lerp(1.1, 0.3, inn), -0.2, sweep), z: 0.42 - 0.12 * sweep, ry: -0.5 * (1 - inn) - 0.9 * away, rx: 0.02, s: t > 2.55 && away < 1 ? 1 : 0 });
      glass.children[0].visible = lens.visible; const pr = spring(t, PRINT - 0.15, 0.95, 0.16); print.visible = lens.visible && t > PRINT - 0.15; print.position.set(0, 0.0, lerp(-0.02, 0.085, pr)); print.rotation.x = -1.5 * (1 - pr); print.scale.setScalar(lerp(0.9, 1, clamp(pr)));
      // the phone, twice
      const a = show(t, DROP - 0.05, OUT1, { dur: 1.2, bounce: 0.05, leave: 0.7 }), b = show(t, IN2, OUT2, { dur: 1.2, bounce: 0.05, leave: 0.7 }), k = first ? a : b;
      s.put(phone, { x: PX, y: PY - (1 - k) * 1.9, z: 0, ry: (first ? 0.1 : -0.1) + (1 - clamp(k)) * (first ? -0.6 : 0.6) + 0.015 * wave(2), rx: -0.02, s: k > 0.002 ? PS : 0 });
      const q = first ? show(t, HOME + 0.1, OUT1, { dur: 1.1, bounce: 0.14, leave: 0.55 }) : show(t, IN2 + 0.25, OUT2, { dur: 1.1, bounce: 0.1, leave: 0.55 }), wake = first ? 0 : spring(t, WAKE, 0.95, 0.2), think = wake * (t > WAKE && t < SAY ? Math.sin((t - WAKE) * PI * 2.4) : 0);
      s.put(ai, { x: 0.06, y: -0.315 - (1 - q) * 0.9, z: 0.24, ry: -0.06 + 0.02 * wave(1), rx: 0.5 * (1 - clamp(q)), s: q > 0.01 ? 1 : 0 });
      core.position.set(-0.33, 0, 0.06 + 0.07 * clamp(wake)); core.scale.setScalar(1 + 0.1 * clamp(wake) + 0.035 * think); core.rotation.y = PI * 2 * prog(t, WAKE, WAKE + 1, E.move) * (first ? 0 : 1);
      bill.position.set(0.18, 0, 0.2 * Math.sin(clamp(wake) * PI)); bill.rotation.x = PI * wake;
      aura.position.set(-0.25, -0.26, -0.3); aura.set(0.7 * clamp(wake) * clamp(b)); green.position.set(0, 0.1, -0.6); green.set(first ? 0.4 * prog(t, REPLY, REPLY + 0.6) * clamp(a) : 0);
    };
  },
});
