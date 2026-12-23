/**
 * The right few, 12.5 s. The most convincing three seconds: one tap on a segment, and everyone who already bought leaves the list by themselves.
 *  0.0 words: Don't message / everyone.
 *  2.1 the customer list, 4,812 people. The segment is switched to Abandoned cart. The Purchased rows slide out, the open carts close ranks, 331.
 *  7.6 words: Only the carts / left behind.
 *  9.2 Priya gets her cart back on WhatsApp and taps it.
 */
import { film, show, tapAt, thread, onPhone } from '../kit';
import { silk, box, text, icon, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../studio';
import { pill, face } from './crm/parts.mjs';

const K = 0.0027, W = 620, TAP = 3.55, CUT = 3.85, OUT = 7.0;
const MEN = [['Priya Sharma', '₹2,419', 1, ''], ['Rahul Verma', '₹3,299', 0, '#3b6fd6'], ['Kavya Reddy', '₹2,499', 1, '#d2577f'], ['Meera Joshi', '₹18,450', 0, '#0f8f86'], ['Karan Mehta', '₹1,499', 0, '#c97a1c']];
export default film({
  tone: 'violet', dur: 12.5, start: 0.95, still: 6, bloom: 1, fov: 24, room: silk('violet'),
  words: [{ at: 0, to: 2.2, lines: ['Don’t message', 'everyone.'] }, { at: 7.6, to: 9.25, lines: ['Only the carts', 'left behind.'] }],
  cam: [
    [0, { yaw: -0.36, pitch: 0.14, dist: 3.5, at: [0, 0.2, 0], open: 0.034, roll: -0.03 }],
    [3.6, { yaw: 0.24, pitch: 0.06, dist: 4.5, at: [0, 0, 0], open: 0.026, roll: 0.02 }, 1.7],
    [5.2, { yaw: 0.04, pitch: 0.05, dist: 3.35, at: [0, 0.2, 0.05], open: 0.03, roll: 0 }, 1.9],
    [7.7, { yaw: 0.24, pitch: 0.03, dist: 3.7, at: [0, 0.06, 0.1], open: 0.024, roll: 0.015 }, 0.5],
    [9.7, { yaw: -0.04, pitch: 0.03, dist: 3.3, at: [0, 0.06, 0.1], open: 0.024 }, 2.4],
    [11.7, { yaw: -0.36, pitch: 0.14, dist: 3.5, at: [0, 0.2, 0], open: 0.034, roll: -0.03 }, 0.8],
  ],
  build(s) {
    const { art } = s, st = s.studio, sw = (t) => prog(t, TAP, TAP + 0.4, E.move), n = (t) => Math.round(lerp(4812, 331, prog(t, CUT, CUT + 1.3, E.move))).toLocaleString('en-IN');
    const top = st.panel({ w: W, h: 150, r: 38, k: K, d: 0.055, parts: {
      seg: { x: 18, y: 20, w: 390, h: 110, r: 30, z: 0.08, draw: (c, t) => { box(c, 1.5, 1.5, 387, 107, 29, '#fff', HAIR, 2); const on = prog(t, TAP - 0.1, TAP + 0.1); if (on) { c.globalAlpha = on; box(c, 2.5, 2.5, 385, 105, 28, null, VIOLET, 4); c.globalAlpha = 1; }
        text(c, 'Segment', 28, 42, 23, { fill: MUTE }); c.save(); c.beginPath(); c.rect(0, 48, 330, 50); c.clip(); text(c, 'All customers', 28, 85 - sw(t) * 60, 35, { w: 650, track: -0.04 }); text(c, 'Abandoned cart', 28, 145 - sw(t) * 60, 35, { w: 650, track: -0.04, fill: '#6326cf' }); c.restore(); icon(c, 'chevron-down', 338, 40, 32, MUTE, 2.3); } },
      n: { x: 424, y: 20, w: 178, h: 110, r: 30, z: 0.14, bg: '#e3f9ec', draw: (c, t) => text(c, n(t), 89, 74, 56, { w: 660, align: 'center', fill: '#0b7a45', track: -0.05 }) },
    } });
    const rows = MEN.map(([name, amt, open, tint], i) => st.piece({ w: W, h: 104, r: 32, k: K, d: 0.04, draw: (c) => {
      if (i) { box(c, 20, 18, 68, 68, 34, tint); text(c, name[0], 54, 64, 33, { w: 620, align: 'center', fill: '#fff' }); } else face(c, art.priya, 20, 18, 68);
      text(c, name, 108, 49, 30, { w: 640, track: -0.035 }); text(c, amt, 108, 82, 24, { fill: MUTE }); pill(c, open ? 'Abandoned' : 'Purchased', W - 24, 29, { size: 25, kind: open ? 'amber' : 'ok', align: 'right', dot: true });
    } }));
    rows.forEach((r) => st.shade({ w: W * K, h: 0.28, r: 0.09, soft: 0.16, o: 0.3, parent: r }));
    const spill = st.halo({ size: 4, color: '#ffb340' }), f = s.finger({ size: 0.13 });
    const SAY = 9.75, GO = 11.0;
    const phone = s.phone((c, t) => thread(c, t, [{ at: SAY, photo: art.photo, title: 'Sky Linen Shirt, ₹2,419', text: 'Hi Priya, your cart is saved. Want to finish?', buttons: ['Complete checkout'], tap: { i: 0, at: GO } }], { size: 25, time: '8:09' }));
    const tagp = st.piece({ w: 330, h: 108, r: 32, k: 0.0021, d: 0.026, draw: (c) => { box(c, 18, 18, 72, 72, 22, '#fff4d9'); icon(c, 'shopping-cart', 36, 36, 36, '#b46a08', 2.1); text(c, 'Abandoned cart', 106, 50, 25, { w: 640, track: -0.03 }); text(c, '331 people', 106, 81, 22, { fill: MUTE }); } });
    st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone }); st.shade({ w: 0.69, h: 0.23, r: 0.07, soft: 0.14, o: 0.34, parent: tagp });
    return (t, wave) => {
      const gone = (i) => prog(t, OUT + i * 0.04, OUT + 0.6 + i * 0.04, E.exit), k0 = show(t, 2.1, 1e9, { dur: 1.3, bounce: 0.05 });
      s.put(top, { y: 0.62 + (1 - k0) * 0.6 + gone(0) * 1.4, z: 0.08, rx: (1 - clamp(k0)) * -0.8, ry: 0.01 * wave(2), s: t > 2.05 && gone(0) < 1 ? 1 : 0 });
      top.open(0.45, { seg: -0.03 * tapAt(t, TAP), n: t > CUT ? 0.1 * Math.sin(prog(t, CUT, CUT + 1.5, E.linear) * Math.PI) : 0 });
      let slot = 0;
      rows.forEach((r, i) => {
        const open = MEN[i][2], k = show(t, 2.2 + i * 0.1, 1e9, { dur: 1.25, bounce: 0.07 }), leave = open ? 0 : prog(t, CUT + i * 0.13, CUT + 0.75 + i * 0.13, E.exit), shut = spring(t, CUT + 0.85, 1.1, 0.12), to = slot; if (open) slot++;
        const y = lerp(0.24 - i * 0.297, 0.17 - to * 0.36, open ? shut : 0), g = gone(to + 1), lift = open ? spring(t, CUT + 0.05, 0.8, 0.2) : 0;
        s.put(r, { x: leave * 3.0, y: y - (1 - k) * 0.9 - 0.12 * leave - g * 0, z: -0.02 + 0.1 * lift - 0.2 * leave - (1 - clamp(k)) * 0.4, rx: (1 - clamp(k)) * 0.9, ry: -leave * 0.7 + 0.008 * wave(2, i), rz: -leave * 0.12, s: t > 2.15 && leave < 1 && g < 1 ? lerp(1, 1.06, clamp(lift)) : 0 });
        r.position.x -= g * 2.8; r.rotation.y += g * 0.6;
      });
      spill.position.set(0, 0, -0.6); spill.set(0.55 * prog(t, CUT + 0.8, CUT + 1.5) * (1 - prog(t, OUT, OUT + 0.6)));
      const ph = show(t, 9.2, 12.45, { dur: 1.3, bounce: 0.06, leave: 0.75 });
      s.put(phone, { x: -0.02, y: -0.16 - (1 - ph) * 1.9, ry: 0.1 - (1 - clamp(ph)) * 0.7, rx: -0.02, s: ph > 0.002 ? 1.3 : 0 });
      const w = show(t, SAY + 0.3, 11.8, { dur: 1.1, bounce: 0.2, leave: 0.5 }); s.put(tagp, { x: (s.tall ? 0.2 : 0.36) - (1 - clamp(w)) * 0.3, y: 0.5, z: 0.3, ry: -0.18 - (1 - clamp(w)) * 1.1, s: w });
      const a = show(t, 3.0, 4.3, { bounce: 0, dur: 0.6 }), b = show(t, GO - 0.6, GO + 0.55, { bounce: 0, dur: 0.5 }), q = b > 0 ? b : a, o = onPhone(210, 478);
      if (b > 0) f.set(-0.02 + o[0] * 1.3, -0.16 + o[1] * 1.3 - 0.3 * (1 - clamp(b)), 0.07, tapAt(t, GO), clamp(b)); else f.set(0.08 + (1 - clamp(a)) * 0.3, 0.6 - (1 - clamp(a)) * 0.3, 0.24, tapAt(t, TAP), clamp(q));
    };
  },
});
