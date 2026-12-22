/**
 * Journeys, 15 s. One cart walks through one journey.
 *  0.0 words: She leaves a cart. The journey starts.
 *  2.3 along the real canvas with her: Entry (cart abandoned), Cart-Recovery (the template opens into the message she gets), Wait 4 hr.
 *  9.3 words: She replies. It stops by itself.
 * 11.0 her reply on the phone; beside it the timeline crosses out what is left, because "Exit when: customer replies".
 */
import { film, show, thread, image } from '../../kit';
import { silk, text, icon, box, INK, MUTE, HAIR, OK, VIOLET, clamp, lerp, prog, spring, E } from '../../studio';
import { glyph, rim, tick, okBack, front, turn, hop, LILAC, DEEP, GREENBG, GREENFG } from './parts.mjs';

const K = 0.0029, GAP = 1.62;
const T1 = 4.15, T2 = 6.35, OPEN = 5.0, WAIT = 7.15, ASK = 11.75, STOP = 12.7;
export default film({
  tone: 'violet', dur: 15, start: 0.95, still: 5.95, bloom: 1, fov: 24, room: silk('indigo'),
  words: [{ at: 0, to: 2.3, lines: ['She leaves a cart.', 'The journey starts.'] }, { at: 9.25, to: 11.05, lines: ['She replies.', 'It stops by itself.'] }],
  cam: [
    [0, { yaw: -0.36, pitch: 0.12, dist: 3.3, at: [0, 0.03, 0], open: 0.03, roll: -0.03 }],
    [2.4, { yaw: 0.2, pitch: 0.08, dist: 3.05, at: [0, 0.08, 0], open: 0.03, roll: 0.01 }, 1.9],
    [4.4, { yaw: -0.24, pitch: 0.07, dist: 3.35, at: [0, 0.06, 0.1], open: 0.032, roll: -0.015 }, 1.9],
    [6.5, { yaw: 0.26, pitch: 0.08, dist: 3.0, at: [0, 0.08, 0], open: 0.03, roll: 0.015 }, 1.8],
    [9.25, { yaw: 0.2, pitch: 0.05, dist: 4.3, at: [0, -0.02, 0], open: 0.02 }, 0.1],
    [11.05, { yaw: -0.1, pitch: 0.05, dist: 3.55, at: [0.03, 0.1, 0], open: 0.02 }, 2.2],
    [14.2, { yaw: -0.36, pitch: 0.12, dist: 3.3, at: [0, 0.03, 0], open: 0.03, roll: -0.03 }, 0.8],
  ],
  build(s) {
    const st = s.studio, { art } = s, flow = new s.Group(); s.stage.add(flow);
    const lit = (t, a, b) => prog(t, a, a + 0.3) * (1 - prog(t, b, b + 0.4));
    const node = (w, h, ic, name, sub, on, body, parts = {}, green) => st.panel({ w, h, r: 34, k: K, d: 0.05, parent: flow, base: (c, t) => {
      const g = c.createLinearGradient(0, 0, 0, 130); g.addColorStop(0, green ? '#dcfaec' : '#f0ebff'); g.addColorStop(1, '#ffffff'); c.fillStyle = g; c.fillRect(0, 0, w, 130);
      rim(c, w, h, 34, on(t), green ? OK : VIOLET);
      glyph(c, ic, 24, 22, 60, { bg: green ? '#c5f3dc' : '#e4dbff', fg: green ? GREENFG : VIOLET }); text(c, name, 102, 50, 29, { w: 650, track: -0.03 }); text(c, sub, 102, 78, 20.5, { fill: '#6d6878' }); body?.(c, t);
    }, parts });
    const slot = (label, value) => (c) => { box(c, 0, 0, 392, 84, 0, '#faf9fc'); rim(c, 392, 84, 18); text(c, label, 22, 32, 20, { fill: '#6d6878' }); text(c, value, 22, 64, 25, { w: 630, track: -0.03 }); };
    const entry = node(440, 326, 'zap', 'Entry', 'Trigger', (t) => lit(t, 3.0, T1), null, {
      a: { x: 24, y: 112, w: 392, h: 84, r: 18, z: 0.14, draw: (c, t) => { slot('Enter when', 'Cart abandoned, 25m')(c); rim(c, 392, 84, 18, lit(t, 3.0, T1)); } },
      b: { x: 24, y: 214, w: 392, h: 84, r: 18, z: 0.08, draw: slot('Exit when', 'Customer replies') },
    });
    const send = node(440, 224, 'shopping-cart', 'Cart-Recovery', 'WhatsApp template', (t) => lit(t, OPEN - 0.15, T2), null, {
      a: { x: 24, y: 112, w: 392, h: 84, r: 18, z: 0.12, draw: slot('Template', 'cart_recovery_1') },
    }, true);
    // what the template becomes for her: hinged behind the node, it stands up in front
    const mail = st.piece({ w: 400, h: 336, r: 32, k: K, d: 0.032, res: 3, parent: flow, draw: (c) => {
      image(c, art.photo, 12, 12, 376, 178, 22, 0.14); text(c, 'Your cart is saved, Priya', 24, 228, 27, { w: 650, track: -0.03 }); text(c, 'Sky Linen Shirt, M for ₹2,419.', 24, 260, 22.5, { fill: '#3f3a4a' });
      c.fillStyle = HAIR; c.fillRect(0, 280, 400, 2); icon(c, 'external-link', 88, 297, 23, OK, 2.3); text(c, 'Complete order', 122, 317, 25, { w: 640, fill: OK, track: -0.02 });
    } });
    const wait = node(440, 260, 'clock', 'Wait', 'Pause before next step', (t) => lit(t, WAIT - 0.1, 8.9), (c, t) => {
      const k = prog(t, WAIT, WAIT + 1.15, E.move), x = 118, y = 176; box(c, 24, 112, 392, 126, 22, '#f6f3fd');
      c.lineWidth = 11; c.lineCap = 'round'; c.strokeStyle = '#e4dbff'; c.beginPath(); c.arc(x, y, 43, 0, 7); c.stroke(); if (k > 0.002) { c.strokeStyle = VIOLET; c.beginPath(); c.arc(x, y, 43, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); c.stroke(); }
      const a = -Math.PI / 2 + k * Math.PI * 8; c.strokeStyle = DEEP; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 25, y + Math.sin(a) * 25); c.stroke();
      text(c, `${Math.round(k * 4)} hr`, 208, 200, 66, { w: 640, track: -0.045 });
    });
    const xs = [0, GAP, GAP * 2]; [entry, send, wait].forEach((n, i) => { n.position.x = xs[i]; });
    const cable = (a) => s.cable([[a + 0.62, 0.03, 0], [a + 0.72, 0.028, 0], [a + 0.9, -0.028, 0], [a + 1.0, -0.03, 0]], { r: 0.012, color: '#8d79d8', parent: flow });
    [cable(0), cable(GAP), cable(GAP * 2)].forEach((c) => c.set(1));
    // Priya travels as her own chip
    const her = st.piece({ w: 236, h: 74, r: 37, k: K, d: 0.04, res: 3, draw: (c) => { image(c, art.priya, 8, 8, 58, 58, 29, 0.4); text(c, 'Priya', 78, 47, 27, { w: 640, track: -0.03 }); icon(c, 'shopping-cart', 186, 23, 28, VIOLET, 2.2); } });
    const spill = st.halo({ size: 3.4, color: '#22e08a' });

    // ---- she replies
    const phone = s.phone((c, t) => thread(c, t, [
      { at: 10.5, title: 'Your cart is saved, Priya', text: 'Sky Linen Shirt, M for ₹2,419.', buttons: ['Complete order'] },
      { at: ASK, me: true, text: 'Is size L in stock?' },
    ], { size: 25, time: '9:12' }));
    const LIST = [['Message 1', 'message-circle'], ['Wait 4h', 'clock'], ['Message 2', 'message-circle'], ['Wait 36h', 'clock'], ['Message 3', 'message-circle']];
    const line = st.panel({ w: 330, h: 470, r: 36, k: 0.0026, d: 0.045, base: (c) => text(c, 'Timeline', 28, 54, 27, { w: 650, track: -0.03 }), parts: Object.fromEntries([...LIST.map(([n, ic], i) => ['r' + i, { x: 22, y: 78 + i * 60, w: 286, h: 52, r: 16, z: 0.06, d: 0.014, draw: (c, t) => {
      const off = i > 1 ? prog(t, STOP + 0.25 + (i - 2) * 0.13, STOP + 0.65 + (i - 2) * 0.13) : 0, fg = off > 0.4 ? '#aaa4b3' : INK; box(c, 0, 0, 286, 52, 0, off > 0.4 ? '#f3f1f5' : '#fff'); rim(c, 286, 52, 16);
      icon(c, ic, 16, 14, 24, off > 0.4 ? '#b9b3c2' : VIOLET, 2.1); text(c, n, 54, 35, 23.5, { w: 560, fill: fg, track: -0.02 });
      if (i < 2) tick(c, 244, 18, 20, 1, OK, 4.4); if (off) { c.strokeStyle = '#aaa4b3'; c.lineWidth = 3; c.beginPath(); c.moveTo(52, 28); c.lineTo(52 + 118 * off, 28); c.stroke(); }
    } }]), ['end', { x: 22, y: 392, w: 286, h: 56, r: 28, z: 0.14, d: 0.03, bg: '#f1ebff', draw: front('Exit when replies', 286, 56, 22, DEEP), back: okBack('Customer replied', 286, 56, 23) }]]) });

    return (t, wave) => {
      const on = t > 2.25 && t < 9.3, inn = spring(t, 2.3, 1.4, 0.06), out = prog(t, 8.65, 9.3, E.exit);
      const x = -GAP * (prog(t, T1, T1 + 1.05, E.move) + prog(t, T2, T2 + 1.05, E.move)) - 2.2 * out;
      s.put(flow, { x: x + (1 - inn) * 2.4, y: 0, z: 0, s: on ? 1 : 0 });
      entry.open(0.4 + 0.4 * (1 - clamp(inn))); send.open(0.4); wait.open(0.4);
      const m = spring(t, OPEN, 1.1, 0.12) * (1 - prog(t, T2 + 0.1, T2 + 0.7, E.move));
      s.put(mail, { x: GAP, y: lerp(0.05, -0.02, m), z: lerp(-0.03, 0.42, m), rx: (1 - clamp(m)) * -1.35, ry: 0.04, s: m > 0.02 ? lerp(0.7, 1, clamp(m)) : 0 });
      // the chip drops onto the entry, then stays with the camera while the canvas moves under it
      const land = spring(t, 2.75, 0.9, 0.16), ride = Math.sin(prog(t, T1, T1 + 1.05, E.linear) * Math.PI) + Math.sin(prog(t, T2, T2 + 1.05, E.linear) * Math.PI);
      const seat = lerp(lerp(0.54, 0.6, prog(t, T1 + 0.2, T1 + 1, E.move)), 0.5, prog(t, T2 + 0.2, T2 + 1, E.move));
      s.put(her, { x: -0.26 * (1 - prog(t, T1, T1 + 1)) - 0.06, y: lerp(1.3, seat, land) - 0.03 * ride, z: 0.2 + 0.08 * ride, rz: -0.035 * ride, ry: -0.05 + 1.1 * out, s: t > 2.7 && on ? 1 : 0 }); her.position.x -= 2.2 * out;
      spill.position.set(0, 0, -0.75); spill.set(0.7 * lit(t, OPEN + 0.2, T2));

      const ph = show(t, 11.0, 14.95, { dur: 1.25, bounce: 0.05, leave: 0.7 }), ls = show(t, 11.25, 14.9, { dur: 1.2, bounce: 0.08, leave: 0.65 });
      s.put(phone, { x: -0.36, y: -0.08 - (1 - ph) * 1.9, z: 0, ry: 0.14 - (1 - clamp(ph)) * 0.6, rx: -0.02, s: ph > 0.002 ? 1.12 : 0 });
      const cut = Math.exp(-Math.max(0, t - STOP) * 6) * (t > STOP ? 1 : 0);
      s.put(line, { x: 0.42 + (1 - clamp(ls)) * 1.6, y: 0.1, z: 0.14 - 0.03 * cut, ry: -0.14 + (1 - clamp(ls)) * -0.7, s: ls > 0.002 ? 1 : 0 });
      line.open(0.5); turn(line.part.end, spring(t, STOP, 0.85, 0.22), hop(t, STOP));
      if (t > 10) { spill.position.set(0.4, -0.1, -0.75); spill.set(0.55 * prog(t, STOP + 0.1, STOP + 0.6) * (1 - prog(t, 14.2, 14.8))); }
    };
  },
});
