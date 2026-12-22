/**
 * Campaigns, 14 s. A message and an audience, then the money.
 *  0.0 words: One message. The right people.
 *  2.2 the Review step: the audience docks, the message docks, Send. The message leaves the screen, copy after copy, and one stops in front of us: Priya's.
 *  7.4 words: Count rupees, not sends.
 *  9.1 the Campaigns screen: the revenue of two rows lifts off, flies up and adds itself into one total. 48,230 + 12,990 = 61,220.
 */
import { film, show, tapAt, image, inr } from '../kit';
import { silk, text, icon, box, MUTE, HAIR, OK, INK, clamp, lerp, prog, spring, E } from '../studio';
import { rim, tick, violet, LILAC, DEEP, GREENBG, GREENFG } from './journeys/parts.mjs';

const K = 0.0027, AUD = 2.75, MSG = 3.3, SEND = 4.6, ONE = 5.05, F1 = 10.35, F2 = 11.25, W = 500;
export default film({
  tone: 'coral', dur: 14, start: 0.95, still: 12.7, bloom: 1, fov: 24, room: silk('coral'),
  words: [{ at: 0, to: 2.25, lines: ['One message.', 'The right people.'] }, { at: 7.35, to: 9.1, lines: ['Count rupees,', 'not sends.'] }],
  cam: [
    [0, { yaw: 0.4, pitch: 0.14, dist: 3.3, at: [0, 0.05, 0.05], open: 0.03, roll: 0.03 }],
    [2.3, { yaw: -0.24, pitch: 0.08, dist: 4.0, at: [0, 0.01, 0.05], open: 0.026, roll: -0.015 }, 2.0],
    [4.4, { yaw: 0.1, pitch: 0.04, dist: 3.75, at: [0, 0.04, 0.2], open: 0.026 }, 1.6],
    [7.35, { yaw: -0.36, pitch: 0.1, dist: 3.4, at: [0, 0.0, 0], open: 0.026, roll: -0.02 }, 0.1],
    [9.15, { yaw: 0.2, pitch: 0.08, dist: 3.55, at: [0, 0, 0.05], open: 0.026, roll: 0.01 }, 2.2],
    [11.3, { yaw: -0.08, pitch: 0.05, dist: 3.1, at: [0, 0.14, 0.1], open: 0.024 }, 1.6],
    [13.2, { yaw: 0.4, pitch: 0.14, dist: 3.3, at: [0, 0.05, 0.05], open: 0.03, roll: 0.03 }, 0.8],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    // ---- review and send
    const p = st.panel({ w: 520, h: 590, r: 40, k: K, d: 0.055, base: (c) => {
      text(c, 'Diwali early access', 32, 56, 31, { w: 650, track: -0.035 }); text(c, 'Review', 488, 55, 23, { align: 'right', w: 560, fill: DEEP });
      c.setLineDash([10, 9]); c.strokeStyle = '#d6cbe8'; c.lineWidth = 2.4; for (const [y, h] of [[84, 88], [188, 290]]) { c.beginPath(); c.roundRect(26, y, 468, h, 26); c.stroke(); } c.setLineDash([]);
    }, parts: { go: { x: 26, y: 498, w: 468, h: 68, r: 34, z: 0.14, d: 0.034, bg: '#7430e8', draw: (c, t) => { violet(c, 468, 68); const k = prog(t, SEND, SEND + 0.3); if (k) { c.fillStyle = '#16a45c'; c.beginPath(); c.arc(234, 34, k * 260, 0, 7); c.fill(); } if (k > 0.5) { tick(c, 176, 24, 24, prog(t, SEND + 0.15, SEND + 0.5), '#fff', 5); text(c, 'Sent', 216, 43, 28, { w: 650, fill: '#fff' }); } else { icon(c, 'send', 126, 20, 28, '#fff', 2.2); text(c, 'Send campaign', 168, 43, 27, { w: 640, fill: '#fff', track: -0.025 }); } } } } });
    const aud = st.piece({ w: 468, h: 88, r: 26, k: K, d: 0.03, res: 3, draw: (c) => { rim(c, 468, 88, 26); box(c, 14, 14, 60, 60, 18, LILAC); icon(c, 'users', 29, 29, 30, '#7c3aed', 2.1); text(c, 'Abandoned cart', 92, 54, 27, { w: 640, track: -0.03 }); text(c, '331', 446, 57, 34, { w: 660, align: 'right', fill: DEEP, track: -0.03 }); } });
    const paint = (name) => (c) => {
      image(c, art.photo, 12, 12, 444, 158, 20, 0.13); text(c, `Diwali sale is live${name}`, 24, 210, 28, { w: 650, track: -0.03 });
      c.fillStyle = HAIR; c.fillRect(0, 233, 468, 2); icon(c, 'external-link', 158, 249, 25, OK, 2.3); text(c, 'Shop now', 194, 271, 27, { w: 640, fill: OK, track: -0.02 });
    };
    const msg = () => st.piece({ w: 468, h: 290, r: 28, k: K, d: 0.032, res: 3, draw: paint('') }), first = msg(), copies = Array.from({ length: 6 }, msg);
    const hers = st.piece({ w: 468, h: 290, r: 28, k: K, d: 0.034, res: 3, draw: paint(', Priya') });
    const face = st.piece({ w: 250, h: 74, r: 37, k: K, d: 0.034, res: 3, draw: (c) => { image(c, art.priya, 8, 8, 58, 58, 29, 0.4); text(c, 'Priya', 78, 47, 27, { w: 640, track: -0.03 }); c.drawImage(art.whatsapp, 190, 17, 40, 40); } });

    // ---- what it earned
    const total = (t) => 48230 * prog(t, F1 + 0.6, F1 + 1.1) + 12990 * prog(t, F2 + 0.6, F2 + 1.1);
    const board = st.panel({ w: 580, h: 540, r: 40, k: K, d: 0.055, base: (c, t) => {
      text(c, 'Campaigns', 34, 60, 31, { w: 650, track: -0.035 });
    }, parts: {
      sum: { x: 28, y: 84, w: 524, h: 170, r: 30, z: 0.18, d: 0.032, draw: (c, t) => { const v = total(t), k = clamp(v / 48230); if (k) { c.globalAlpha = k; box(c, 0, 0, 524, 170, 0, '#eefaf3'); c.globalAlpha = 1; } rim(c, 524, 170, 30, k, OK); text(c, 'Revenue', 28, 48, 25, { w: 540, fill: '#6d6878' }); text(c, inr(v), 25, 134, 88, { w: 660, track: -0.055, fill: v ? GREENFG : INK }); const q = prog(t, F2 + 1.2, F2 + 1.7); if (q) { c.globalAlpha = q; text(c, 'Message spend', 496, 48, 21, { align: 'right', fill: '#6d6878' }); text(c, '₹5,455', 496, 82, 29, { w: 620, align: 'right', track: -0.03 }); c.globalAlpha = 1; } } },
      ...Object.fromEntries([['Diwali flash sale', 'Completed', GREENFG, GREENBG], ['Cart recovery nudge', 'Sending', DEEP, LILAC]].map(([n, stt, fg, bg], i) => ['r' + i, { x: 28, y: 274 + i * 122, w: 524, h: 108, r: 26, z: 0.08, draw: (c) => { rim(c, 524, 108, 26); c.drawImage(art.whatsapp, 20, 28, 52, 52); text(c, n, 90, 49, 25.5, { w: 640, track: -0.03 }); c.beginPath(); c.arc(97, 75, 5, 0, 7); c.fillStyle = fg; c.fill(); text(c, stt, 111, 82, 21, { w: 560, fill: fg }); } }])),
    } });
    const pay = [48230, 12990].map((v) => st.piece({ w: 164, h: 58, r: 29, k: K, d: 0.03, res: 3, bg: GREENBG, draw: (c) => text(c, inr(v), 82, 40, 28, { w: 650, align: 'center', fill: GREENFG, track: -0.03 }) }));
    const spill = st.halo({ size: 4, color: '#22e08a' }), f = s.finger({ size: 0.13 });

    return (t, wave) => {
      const inn = show(t, 2.2, 7.3, { dur: 1.2, bounce: 0.05, leave: 0.6 }), press = tapAt(t, SEND), fade = prog(t, ONE - 0.05, ONE + 0.9, E.move), up = prog(t, 6.75, 7.35, E.exit), lift = prog(t, 5.55, 6.4, E.move);
      s.put(p, { y: 0.01 - (1 - inn) * 1.9 * (t < 4 ? 1 : 0) + 2.2 * lift, z: -0.5 * fade, ry: 0.0, rx: 0.12 * fade, s: t > 2.15 && lift < 0.99 ? 1 : 0 }); p.open(0.4, { go: -0.05 * press });
      const dock = (m, at, y, h, dir, gone = 0) => { const k = spring(t, at, 1.05, 0.12), q = p.at(260, y + h / 2); s.put(m, { x: dir * 1.7 * (1 - k), y: p.position.y + q[1], z: p.position.z + 0.05 + 0.4 * (1 - clamp(k)), ry: dir * -0.9 * (1 - clamp(k)), rz: dir * 0.06 * (1 - k), rx: p.rotation.x, s: t > at && lift < 0.99 && !gone ? 1 : 0 }); };
      dock(aud, AUD, 84, 88, 1); dock(first, MSG, 188, 290, -1);
      const from = p.at(260, 333);
      copies.forEach((m, i) => { const a = ONE - 0.15 + i * 0.13, k = prog(t, a, a + 1.15, E.exit), dir = i % 2 ? 1 : -1; s.put(m, { x: dir * (0.25 + 2.4 * k * (1 + 0.1 * i)) * Math.min(1, k * 4), y: from[1] + (0.25 + 0.5 * ((i * 0.37) % 1)) * k * (i % 3 ? 1 : -0.5), z: p.position.z + 0.1 + 1.1 * k, ry: dir * 0.8 * k, rz: -dir * 0.15 * k, s: t > a && k < 0.98 ? 0.95 : 0 }); });
      const h = spring(t, ONE + 0.2, 1.15, 0.1); s.put(hers, { x: 0, y: lerp(from[1], 0.02, h) + 2.2 * up, z: lerp(-0.3, 0.55, h), rx: 0.25 * Math.sin(clamp(h) * Math.PI), ry: 0.04 * wave(2), s: t > ONE + 0.2 && up < 0.99 ? 1 : 0 });
      const n = show(t, ONE + 0.85, 1e9, { dur: 0.85, bounce: 0.2 }); s.put(face, { x: -0.24, y: hers.position.y + lerp(0.2, 0.46, n), z: hers.position.z + lerp(-0.06, 0.06, n), rz: -0.02, s: n > 0.01 && up < 0.99 && t < 8 ? lerp(0.7, 1, clamp(n)) : 0 });
      const seen = show(t, 3.75, 5.0, { bounce: 0, dur: 0.6 }), g0 = p.at(330, 532); f.set(g0[0] + (1 - clamp(seen)) * 0.4, p.position.y + g0[1] - 0.01 - (1 - clamp(seen)) * 0.3, 0.16, press, clamp(seen));

      const b = show(t, 9.05, 13.95, { dur: 1.3, bounce: 0.04, leave: 0.7 });
      s.put(board, { y: 0.0 - (1 - b) * 1.9 * (t < 11 ? 1 : -1.2), rx: -0.35 * (1 - clamp(b)), s: b > 0.002 ? 1 : 0 }); board.open(0.4);
      pay.forEach((m, i) => { const at = [F1, F2][i], k = prog(t, at, at + 0.7, E.move), arc = Math.sin(k * Math.PI), a = board.at(452, 328 + i * 122), z = board.at(170, 186);
        s.put(m, { x: lerp(a[0], z[0], k) * 1.04, y: board.position.y + lerp(a[1], z[1], k) * 1.02, z: lerp(0.09, 0.14, k) + 0.4 * arc, rx: board.rotation.x, rz: 0.07 * arc, s: b > 0.002 && k < 0.985 ? 1 + 0.45 * arc : 0 }); });
      spill.position.set(0, 0.15, -0.75); spill.set(t < 8 ? 0.55 * prog(t, SEND + 0.1, SEND + 0.5) * (1 - prog(t, 6.4, 7.2)) : 0.8 * prog(t, F2 + 0.5, F2 + 1.1) * (1 - prog(t, 13.2, 13.8)));
    };
  },
});
