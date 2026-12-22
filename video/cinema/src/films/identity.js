/**
 * One shopper, 14 s. The most convincing three seconds: two contacts that look like strangers slide into one deck and open as one profile, and the sums add up.
 *  0.0 words: Two numbers. / One shopper.
 *  2.1 two contact cards from the Customers screen: Priya on her first number, "Unknown" on another. We read each.
 *  5.3 they slide together. The numbers lift off and file into one profile: Primary, Secondary. 4 + 2 orders become 6, the spend rolls to 18,450.
 *  9.1 words: One record. / Every chat.
 * 10.8 she writes from the other number, and the store already knows her order.
 */
import { film, show, thread, inr } from '../kit';
import { silk, label, box, text, INK, VIOLET, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../studio';
import { pill, face, score, line, carry } from './crm/parts.mjs';

const K = 0.0024, PK = 0.00252, JOIN = 5.35, SUM = 6.5, OUT = 8.55;
const NUM = ['+91 98200 12345', '+91 98200 20264'];

export default film({
  tone: 'sky', dur: 14, start: 0.95, still: 7.6, bloom: 1, fov: 24, room: silk('sky'),
  words: [{ at: 0, to: 2.2, lines: ['Two numbers.', 'One shopper.'] }, { at: 9.1, to: 10.85, lines: ['One record.', 'Every chat.'] }],
  cam: [
    [0, { yaw: -0.34, pitch: 0.1, dist: 3.05, at: [-0.66, 0.06, 0], open: 0.032, roll: -0.03 }],
    [3.55, { yaw: 0.3, pitch: 0.08, dist: 3.05, at: [0.66, 0.0, 0], open: 0.032, roll: 0.03 }, 1.15],
    [5.05, { yaw: 0.06, pitch: 0.05, dist: 4.3, at: [0, 0, 0], open: 0.024 }, 1.2],
    [6.3, { yaw: -0.2, pitch: 0.07, dist: 3.85, at: [0, -0.02, 0.06], open: 0.028, roll: -0.012 }, 2.2],
    [9.2, { yaw: 0.2, pitch: 0.02, dist: 3.6, at: [0.05, 0.05, 0.1], open: 0.024, roll: 0.015 }, 0.6],
    [11.3, { yaw: 0.02, pitch: 0.03, dist: 3.35, at: [0.05, 0.06, 0.1], open: 0.024 }, 2.2],
    [13.2, { yaw: -0.34, pitch: 0.1, dist: 3.05, at: [-0.66, 0.06, 0], open: 0.032, roll: -0.03 }, 0.8],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    // two contacts, as the Customers screen shows them
    const CW = 440, CH = 400;
    const cards = [0, 1].map((i) => st.panel({ w: CW, h: CH, r: 34, k: K, d: 0.045, base: (c) => {
      face(c, i ? null : art.priya, 30, 30, 78); text(c, i ? 'Unknown' : 'Priya Sharma', 126, 62, 33, { w: 650, track: -0.035, fill: i ? '#6d6878' : INK });
      text(c, i ? 'From WhatsApp' : 'From Shopify', 126, 94, 22, { fill: MUTE });
      label(c, 'Orders', 34, 258, 23); label(c, 'Spent', 168, 258, 23);
    }, parts: {
      spent: { x: 160, y: 278, w: 220, h: 80, r: 40, z: 0.1, bg: '#e3f9ec', draw: (c) => text(c, inr(i ? 5600 : 12850), 110, 54, 39, { w: 650, align: 'center', fill: '#0b7a45', track: -0.03 }) },
    } }));
    const nums = NUM.map((n) => st.piece({ w: 380, h: 78, r: 22, k: K, d: 0.022, draw: (c) => {
      box(c, 1.5, 1.5, 377, 75, 21, '#fff', HAIR, 2); c.drawImage(art.whatsapp, 18, 19, 40, 40); text(c, n, 74, 50, 31, { w: 600, track: -0.02 });
    } }));
    const ords = [4, 2].map((n) => st.piece({ w: 108, h: 80, r: 40, k: K, d: 0.026, bg: '#f0e8ff', draw: (c) => text(c, `${n}x`, 54, 54, 39, { w: 650, align: 'center', fill: '#6326cf' }) }));

    // the one profile
    const W = 660, H = 590;
    const p = st.panel({ w: W, h: H, r: 40, k: PK, d: 0.055, base: (c) => {
      face(c, art.priya, 36, 34, 96); text(c, 'Priya Sharma', 154, 80, 40, { w: 650, track: -0.04 }); text(c, '2 numbers, one profile', 154, 115, 23, { fill: MUTE });
      line(c, 36, 352, W - 72); label(c, 'Orders', 42, 398, 25); label(c, 'Spent', 240, 398, 25);
      text(c, 'Primary', W - 44, 215, 26, { w: 600, align: 'right', fill: OK }); text(c, 'Secondary', W - 44, 305, 26, { w: 550, align: 'right', fill: MUTE });
    }, parts: {
      spent: { x: 232, y: 420, w: 392, h: 124, r: 30, z: 0.16, bg: '#e3f9ec', draw: (c, t) => { const n = lerp(12850, 18450, prog(t, SUM, SUM + 0.75, E.move)); text(c, inr(n), 196, 86, 70, { w: 650, align: 'center', fill: '#0b7a45', track: -0.04 }); } },
      ord: { x: 36, y: 420, w: 176, h: 124, r: 30, z: 0.2, bg: '#f0e8ff', draw: (c, t) => { const k = prog(t, SUM - 0.05, SUM + 0.35, E.move); c.save(); c.beginPath(); c.rect(0, 12, 176, 100); c.clip(); for (const [n, o] of [[4, k], [6, k - 1]]) text(c, `${n}x`, 88, 86 - o * 104, 70, { w: 650, align: 'center', fill: '#6326cf', track: -0.04 }); c.restore(); } },
      vip: { x: 458, y: 34, w: 172, h: 108, r: 22, z: 0.26, draw: (c, t) => { box(c, 1.5, 1.5, 169, 105, 21, '#fff', HAIR, 2); const k = prog(t, SUM + 0.3, SUM + 1.0, E.move); score(c, 172, 108, lerp(80, 100, k), k > 0.6 ? 'VIP / Direct Buyer' : 'Repeat Buyer', VIOLET); } },
    } });
    const spill = st.halo({ size: 4.4, color: '#24e08c' });

    // she writes from the other number
    const Q = 11.3, A = 12.15;
    const phone = s.phone((c, t) => thread(c, t, [{ at: Q, me: true, text: 'Hi, this is my other number. Any news?' }, { at: A, typing: 0.45, text: 'Hi Priya! Your order #1042 is on its way.' }], { size: 26, time: '7:20' }));
    const who = st.piece({ w: 356, h: 116, r: 34, k: 0.0021, d: 0.026, draw: (c) => { face(c, art.priya, 18, 20, 76); text(c, 'Priya Sharma', 110, 53, 26, { w: 640, track: -0.03 }); text(c, '2 numbers, 6 orders', 110, 84, 21, { fill: MUTE }); } });
    st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone }); st.shade({ w: 0.75, h: 0.24, r: 0.07, soft: 0.14, o: 0.34, parent: who });

    return (t, wave) => {
      const book = prog(t, JOIN, JOIN + 0.75, E.move), born = spring(t, JOIN + 0.62, 1.0, 0.14), gone = prog(t, OUT, OUT + 0.6, E.exit), loose = 1 - prog(t, 2.6, 3.9, E.move);
      cards.forEach((g, i) => {
        const d = i ? 1 : -1, k = show(t, 2.1 + i * 0.35, 1e9, { dur: 1.35, bounce: 0.05 });
        s.put(g, { x: d * lerp(0.66, 0.0, book) + d * (1 - k) * 0.7, y: (i ? -0.02 : 0.04) + 0.008 * wave(3, i) - (1 - k) * 0.25, z: (i ? 0.03 : -0.05) * book - (1 - clamp(k)) * 0.4, ry: d * lerp(-0.1, 0, book) + d * (1 - clamp(k)) * 0.9, s: 1 }); g.visible = t > 2.05 && t < JOIN + 0.78;
        g.open(0.35 + 0.65 * loose);
      });
      s.put(p, { y: 0.02 + 0.006 * wave(2) + gone * 0.3, z: 0.1 - gone * 0.5, rx: gone * 0.7, ry: 0.02 * wave(2, 1), s: t > JOIN + 0.62 && gone < 1 ? lerp(0.66, 1, born) * (1 - gone) : 0 });
      p.open(0.32 + 0.7 * (1 - prog(t, JOIN + 0.6, JOIN + 1.7, E.move)));
      const pop = t > SUM ? prog(t, SUM, SUM + 0.12) * Math.exp(-(t - SUM) * 4) : 0; p.part.ord.position.z += 0.07 * pop; p.part.spent.position.z += 0.05 * pop;
      // the numbers are the same two pieces all the way through
      nums.forEach((n, i) => {
        const c = cards[i], from = c.at(CW / 2, 172, 0.02 + 0.09 * loose);
        if (!(t > 2.05 && gone < 1)) { n.visible = false; return; }
        if (p.visible) carry(n, c, from, p, p.at(238, 206 + i * 90, 0.07), spring(t, JOIN + 0.62 + i * 0.12, 0.9, 0.1), { arc: 0.5, s1: PK / K });
        else carry(n, c, from, c, from, 0);
      });
      ords.forEach((o, i) => {
        const c = cards[i], from = c.at(88, 318, 0.05);
        if (!(t > 2.05) || t > SUM + 0.08 * i + 0.14) { o.visible = false; return; }
        if (p.visible) carry(o, c, from, p, p.at(124, 482, 0.1), prog(t, JOIN + 0.62 + i * 0.1, SUM + 0.12 + i * 0.08, E.move), { arc: 0.55, s1: 1.25 });
        else carry(o, c, from, c, from, 0);
      });
      spill.position.set(0, -0.1, -0.7); spill.set(0.8 * prog(t, SUM, SUM + 0.5) * (1 - prog(t, OUT - 0.4, OUT + 0.4, E.move)));

      const ph = show(t, 10.8, 13.95, { dur: 1.3, bounce: 0.06, leave: 0.75 });
      s.put(phone, { x: -0.02, y: -0.16 - (1 - ph) * 1.9, ry: 0.12 - (1 - clamp(ph)) * 0.7 + 0.02 * wave(2), rx: -0.02, s: ph > 0.002 ? 1.3 : 0 });
      const w = show(t, A - 0.35, 13.6, { dur: 1.1, bounce: 0.2, leave: 0.5 });
      s.put(who, { x: 0.36 - (1 - clamp(w)) * 0.3, y: -0.28, z: 0.36, ry: -0.16 - (1 - clamp(w)) * 1.1, rz: -0.02, s: w });
    };
  },
});
