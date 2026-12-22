/**
 * Cart recovery, 14.5 s. One phone, one cart, told in close-up.
 *  0.0 words: She almost bought it.
 *  2.1 the real checkout. Her finger comes down on "Pay ₹2,419", stops, and leaves. The screen goes dark, the cart is marked abandoned.
 *  6.1 words: So her cart finds her.
 *  7.8 WhatsApp: her cart, saved. One tap opens the same checkout, this time she pays, and the order card turns over to Paid.
 */
import { film, show, tapAt, thread, onPhone, image } from '../kit';
import { checkout } from '../ui';
import { silk, text, box, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../studio';
import { tick, turn, hop } from './journeys/parts.mjs';

const PS = 1.24, SHY = 3.55, DARK = 4.05, MARK = 4.35, PING = 8.35, OPEN = 10.05, PAY = 11.35, FLIP = 12.05;
export default film({
  tone: 'coral', dur: 14.5, start: 0.95, still: 12.95, bloom: 1, fov: 24, room: silk('coral'),
  words: [{ at: 0, to: 2.15, lines: ['She almost', 'bought it.'] }, { at: 6.05, to: 7.85, lines: ['So her cart', 'finds her.'] }],
  cam: [
    [0, { yaw: -0.42, pitch: 0.1, dist: 2.3, at: [0, -0.1, 0.05], open: 0.034, roll: -0.05 }],
    [2.2, { yaw: 0.24, pitch: 0.04, dist: 1.9, at: [0.02, -0.17, 0.05], open: 0.034, roll: 0.03 }, 1.6],
    [3.95, { yaw: -0.14, pitch: 0.06, dist: 3.35, at: [0, 0.0, 0], open: 0.024 }, 1.6],
    [6.05, { yaw: 0.3, pitch: 0.05, dist: 3.1, at: [0, 0.2, 0], open: 0.024 }, 0.1],
    [7.9, { yaw: -0.16, pitch: 0.05, dist: 2.5, at: [0, 0.17, 0.05], open: 0.028, roll: -0.02 }, 1.7],
    [10.15, { yaw: 0.2, pitch: 0.04, dist: 2.1, at: [0.02, -0.12, 0.05], open: 0.03, roll: 0.02 }, 1.1],
    [11.55, { yaw: -0.1, pitch: 0.05, dist: 3.35, at: [0, -0.02, 0.05], open: 0.022 }, 1.5],
    [13.75, { yaw: -0.42, pitch: 0.1, dist: 2.3, at: [0, -0.1, 0.05], open: 0.034, roll: -0.05 }, 0.75],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    const phone = s.phone((c, t) => {
      if (t < 7) { checkout(c, { art, press: 0, paid: 0, time: '7:44' }); const d = prog(t, DARK, DARK + 0.4, E.move); if (d) { c.globalAlpha = d * 0.93; c.fillStyle = '#0b0810'; c.fillRect(0, 0, 393, 852); c.globalAlpha = 1; } return; }
      const k = prog(t, OPEN + 0.08, OPEN + 0.6, E.move);
      if (k < 1) { c.save(); c.translate(-110 * k, 0); thread(c, t, [{ at: PING, photo: art.photo, title: 'Your cart is saved, Priya', text: 'Sky Linen Shirt, M for ₹2,419.', buttons: ['Complete checkout'], tap: { i: 0, at: OPEN } }], { size: 25, time: '8:09' }); c.restore(); }
      if (k > 0) { c.save(); c.translate(393 * (1 - k), 0); checkout(c, { art, press: tapAt(t, PAY), paid: Math.max(0, t - PAY - 0.12), time: '8:10' }); c.restore(); }
    });
    const order = (paid) => (c) => {
      box(c, 0, 0, 400, 216, 0, '#fff'); c.drawImage(art.shopify, 22, 20, 40, 40); text(c, '#1042', 72, 51, 29, { w: 660, track: -0.03 });
      const w = paid ? 122 : 172; box(c, 378 - w, 18, w, 46, 23, paid ? '#16a45c' : '#fff0d9');
      if (paid) { tick(c, 276, 34, 20, 1, '#fff', 4.4); text(c, 'Paid', 306, 50, 25, { w: 650, fill: '#fff' }); } else text(c, 'Abandoned', 378 - w / 2, 49, 23, { w: 620, align: 'center', fill: '#8f5405' });
      c.fillStyle = HAIR; c.fillRect(0, 82, 400, 2); image(c, art.photo, 22, 100, 84, 96, 18, 0.28);
      text(c, 'Sky Linen Shirt', 124, 130, 26, { w: 620, track: -0.03 }); text(c, '₹2,419', 124, 184, 44, { w: 660, track: -0.045, fill: paid ? '#0c7a45' : '#0b0a10' });
    };
    const card = st.piece({ w: 400, h: 216, r: 36, k: 0.0026, d: 0.034, res: 3.4, draw: order(false), back: order(true) });
    const spill = st.halo({ size: 3.8, color: '#22e08a' }), f = s.finger({ size: 0.13 });
    const spot = (x, y, dz = 0.03) => { const [a, b, z] = onPhone(x, y); return [phone.position.x + a * PS, phone.position.y + b * PS, z * PS + dz]; };
    return (t, wave) => {
      const one = t < 7, pay = tapAt(t, PAY), tap = tapAt(t, OPEN);
      const k = one ? show(t, 1.9, 6.05, { dur: 1.3, bounce: 0.03, leave: 0.75 }) : show(t, 7.8, 14.45, { dur: 1.3, bounce: 0.05, leave: 0.7 });
      const low = one ? lerp(0.42, 0.0, prog(t, SHY + 0.3, SHY + 1.7, E.move)) : lerp(lerp(0, 0.42, prog(t, OPEN + 0.1, OPEN + 1.1, E.move)), 0.2, prog(t, PAY + 0.2, PAY + 1.6, E.move));
      const y = (one ? low - 0.05 : low - 0.03);
      s.put(phone, { y: y - (1 - k) * 2, z: -0.012 * Math.max(tap, pay), ry: -0.06 + (1 - clamp(k)) * 0.8 + 0.02 * wave(2), rx: -0.02, s: k > 0.002 ? PS : 0 });
      const buzz = t > PING && t < PING + 0.5 ? Math.sin((t - PING) * 75) * 0.006 * (1 - (t - PING) / 0.5) : 0; phone.position.x = buzz;

      // the finger that almost pays, then the one that does
      const near = show(t, 2.5, SHY + 0.65, { bounce: 0, dur: 0.9, leave: 0.55 }), b = spot(215, 735);
      const t2 = show(t, 9.25, 11.95, { bounce: 0, dur: 0.6 }), a2 = spot(180, 535), go = prog(t, OPEN + 0.3, PAY - 0.25, E.move), b2 = spot(215, 735);
      if (one) f.set(b[0] + (1 - clamp(near)) * 0.45, b[1] - (1 - clamp(near)) * 0.4, b[2] + 0.02, 0.45 * prog(t, 3.0, 3.3) * (1 - prog(t, SHY, SHY + 0.3)), clamp(near));
      else f.set(lerp(a2[0], b2[0], go) + (1 - clamp(t2)) * 0.4, lerp(a2[1], b2[1], go) - (1 - clamp(t2)) * 0.4, b2[2], Math.max(tap, pay), clamp(t2));

      const c1 = show(t, MARK, 6.0, { dur: 1.1, bounce: 0.14, leave: 0.6 }), c2 = show(t, PAY + 0.35, 14.3, { dur: 1.0, bounce: 0.12, leave: 0.6 }), c = one ? c1 : c2;
      s.put(card, { x: 0.02, y: lerp(-0.95, one ? -0.2 : -0.36, c), z: lerp(0.0, 0.4, clamp(c)), ry: 0.07, rz: -0.02, s: c > 0.01 ? lerp(0.6, 1, clamp(c)) : 0 });
      card.rotation.x = 0; if (!one) turn(card, spring(t, FLIP, 0.95, 0.18), hop(t, FLIP, 0.8), 0.28); card.rotation.x += (1 - clamp(c)) * 0.9;
      spill.position.set(0, 0.05, -0.7); spill.set(0.85 * prog(t, PAY + 0.25, PAY + 0.8) * (1 - prog(t, 13.7, 14.3)));
    };
  },
});
