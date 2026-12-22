/**
 * COD confirmation, 13 s. A cash on delivery parcel waits. The shopper confirms on WhatsApp. Only that parcel leaves.
 */
import { film, show, prog, tapAt, thread, onPhone, text, lerp, clamp, E } from '../kit';

export default film({
  tone: 'sand', dur: 13, start: 0.85, still: 11.3,
  words: [{ at: 0, to: 2.1, lines: ['Will she really', 'take it?'] }, { at: 7.7, to: 9.4, lines: ['Only a yes', 'gets shipped.'] }],
  cam: [[0, { yaw: -0.16, pitch: 0.12, dist: 4.4 }], [2.4, { yaw: 0.12, pitch: 0.12, dist: 4.1 }, 1.9], [4.6, { yaw: -0.08, pitch: 0.04, dist: 3.6, at: [0, -0.04, 0] }, 1.8], [7.7, { yaw: 0.12, pitch: 0.12, dist: 4.4 }, 0.1], [9.6, { yaw: -0.16, pitch: 0.12, dist: 4.4 }, 3]],
  build(s) {
    const wait = s.parcel({ size: 0.98 }), yes = s.parcel({ size: 0.72 }), no = s.parcel({ size: 0.72 });
    const cash = s.card({ w: 280, h: 116, r: 26, edge: 0x0b0a10, draw: (c) => { text(c, 'Cash on delivery', 140, 41, 25, { w: 500, align: 'center', fill: '#e8dcc9' }); text(c, '₹2,419', 140, 91, 44, { w: 600, align: 'center', fill: '#fff', track: -0.04 }); } });
    const phone = s.phone((c, t) => thread(c, t, [
      { at: 4.6, title: 'Please confirm your order', text: '#1042, Sky Linen Shirt. ₹2,419, cash on delivery.', buttons: ['Confirm order', 'Cancel order'], tap: { i: 0, at: 6.15 } },
      { at: 6.55, me: true, text: 'Confirm order' },
    ], { size: 24 }));
    const f = s.finger(), tick = s.medal('check', { size: 0.34 }), hold = s.medal('pause', { size: 0.34, bg: '#8d8378' });
    return (t, wave) => {
      const a = show(t, 2.05, 4.35, { dur: 1, bounce: 0.18, leave: 0.75 });
      s.put(wait, { y: 0.12 + (1 - a) * 0.7, rx: 0.14, ry: -0.42 + 0.02 * wave(2), s: a });
      s.put(cash, { x: 0.02, y: -0.52, z: 0.62, ry: -0.06, rz: -0.04, s: show(t, 2.5, 4.2, { bounce: 0.28, leave: 0.6 }) * 0.86 });
      const up = show(t, 4.05, 7.72, { dur: 1.05, bounce: 0.1, leave: 0.8 }), press = tapAt(t, 6.15);
      s.put(phone, { y: -0.02 - (1 - up) * 1.9, z: 0.1 - 0.012 * press, ry: -0.08 + (1 - clamp(up)) * 0.7, rx: -0.03 + 0.012 * press, s: up > 0.002 ? 1.16 : 0 });
      const seen = show(t, 5.35, 6.8, { bounce: 0 }), [bx, by, bz] = onPhone(178, 326);
      f.set(phone.position.x + bx * 1.16 + (1 - clamp(seen)) * 0.35, phone.position.y + by * 1.16 - (1 - clamp(seen)) * 0.45, 0.1 + bz * 1.16 + 0.03, press, seen);
      // two parcels: the confirmed one drives off, the silent one stays
      const y1 = show(t, 9.3, 99, { dur: 0.95, bounce: 0.16 }), n1 = show(t, 9.5, 12.95, { dur: 0.95, bounce: 0.16, leave: 0.6 });
      const go = prog(t, 11.35, 12.7, E.exit), back = prog(t, 11.0, 11.4, E.move) * (1 - prog(t, 11.4, 11.7));
      const x = -0.43 - go * 3.2 + back * 0.05;
      s.put(yes, { x, y: -0.08 + (1 - y1) * 0.5, z: 0.25, rx: 0.12, ry: 0.36, rz: go * 0.04, s: t < 12.9 ? y1 : 0 });
      s.put(tick, { x: x + 0.02, y: 0.4, z: 0.4, ry: (1 - clamp(show(t, 10.05))) * 2.6, s: t < 12.9 ? show(t, 10.05, 99, { bounce: 0.32 }) : 0 });
      s.put(no, { x: 0.43, y: -0.08 + (1 - n1) * 0.5, z: 0.05, rx: 0.12, ry: -0.36, s: n1 });
      s.put(hold, { x: 0.43, y: 0.4, z: 0.2, ry: (1 - clamp(show(t, 10.4))) * -2.6, s: show(t, 10.4, 12.95, { bounce: 0.2, leave: 0.6 }) });
    };
  },
});
