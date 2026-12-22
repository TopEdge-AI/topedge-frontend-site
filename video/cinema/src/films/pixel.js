/**
 * See who browses, 13.5 s. The most convincing three seconds: a shopper types a number at checkout and the "Anonymous" row under the page turns over to show it.
 *  0.0 words: See who / is browsing.
 *  2.1 a real product page. The look and the tap each lift a small event off the page and drop it in the tracking row below, still Anonymous.
 *  4.9 the checkout. The number goes in digit by digit, Anonymous flips to that number.
 *  8.4 words: Then / message them.
 * 10.0 the message about that same shirt arrives.
 */
import { film, show, tapAt, thread, image } from '../kit';
import { silk, field, label, caret, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../studio';
import { pill, violet, carry } from './crm/parts.mjs';

const K = 0.0026, LOOK = 2.95, TAP = 4.15, CHECK = 4.95, TYPE = 5.55, TYPED = 6.45, KNOW = 6.7, OUT = 7.85, NUM = '+91 98200 12345';
export default film({
  tone: 'teal', dur: 13.5, start: 0.95, still: 7.4, bloom: 1, fov: 24, room: silk('teal'),
  words: [{ at: 0, to: 2.2, lines: ['See who', 'is browsing.'] }, { at: 8.45, to: 10.05, lines: ['Then', 'message them.'] }],
  cam: [
    [0, { yaw: -0.38, pitch: 0.1, dist: 4.0, at: [0, 0.06, 0.05], open: 0.034, roll: -0.03 }],
    [3.6, { yaw: 0.26, pitch: 0.12, dist: 4.35, at: [0, -0.08, 0.1], open: 0.03, roll: 0.025 }, 1.5],
    [5.0, { yaw: 0.16, pitch: 0.05, dist: 4.4, at: [0, -0.06, 0.1], open: 0.028, roll: 0.01 }, 1.4],
    [6.35, { yaw: -0.16, pitch: 0.08, dist: 3.35, at: [-0.14, -0.36, 0.2], open: 0.032, roll: -0.015 }, 1.3],
    [8.5, { yaw: 0.22, pitch: 0.03, dist: 3.7, at: [0, 0.06, 0.1], open: 0.024, roll: 0.015 }, 0.5],
    [10.5, { yaw: -0.05, pitch: 0.03, dist: 3.3, at: [0, 0.06, 0.1], open: 0.024 }, 2.4],
    [12.7, { yaw: -0.38, pitch: 0.1, dist: 4.0, at: [0, 0.06, 0.05], open: 0.034, roll: -0.03 }, 0.8],
  ],
  build(s) {
    const { art } = s, st = s.studio, W = 600, H = 460;
    const page = st.panel({ w: W, h: H, r: 38, k: K, d: 0.05, base: (c) => { text(c, 'Urban Thread', 330, 62, 25, { w: 650, track: -0.03 }); text(c, 'Sky Linen Shirt', 330, 142, 34, { w: 640, track: -0.045 }); text(c, '₹2,419', 330, 194, 38, { w: 600, track: -0.04 }); label(c, 'Size', 330, 254, 22); }, parts: {
      photo: { x: 22, y: 22, w: 284, h: 416, r: 26, z: 0.12, draw: (c) => image(c, art.photo, 0, 0, 284, 416, 0, 0.3) },
      ...Object.fromEntries(['S', 'M', 'L'].map((z, i) => [z, { x: 328 + i * 82, y: 270, w: 70, h: 62, r: 18, z: 0.05, draw: (c) => { field(c, 70, 62, { r: 18, on: i === 1 ? 1 : 0, color: INK }); text(c, z, 35, 41, 27, { w: 600, align: 'center' }); } }])),
      add: { x: 328, y: 360, w: 250, h: 76, r: 38, z: 0.16, d: 0.03, bg: '#17131f', draw: (c) => text(c, 'Add to cart', 125, 48, 28, { w: 620, align: 'center', fill: '#fff', track: -0.025 }) },
    } });
    const typed = (t) => NUM.slice(0, Math.floor(clamp((t - TYPE) / (TYPED - TYPE)) * NUM.length));
    const pay = st.panel({ w: W, h: H, r: 38, k: K, d: 0.05, base: (c) => { text(c, 'Checkout', 36, 76, 42, { w: 650, track: -0.045 }); image(c, art.photo, W - 106, 28, 74, 74, 18, 0.3); label(c, 'WhatsApp number', 38, 148, 25); box(c, 38, 292, 38, 38, 11, VIOLET); c.strokeStyle = '#fff'; c.lineWidth = 4.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(47, 312); c.lineTo(54, 319); c.lineTo(67, 304); c.stroke(); text(c, 'Message me about my order', 92, 320, 26, { fill: '#4a4554' }); }, parts: {
      num: { x: 32, y: 166, w: W - 64, h: 100, r: 26, z: 0.18, draw: (c, t) => { field(c, W - 64, 100, { r: 26, on: prog(t, TYPE - 0.25, TYPE) }); c.drawImage(art.whatsapp, 24, 27, 46, 46); const q = typed(t); text(c, q, 90, 65, 42, { w: 600, track: -0.02 }); c.font = '600 42px Geist'; c.letterSpacing = '-0.84px'; if (t > TYPE - 0.2 && t < KNOW) caret(c, 96 + c.measureText(q).width, 28, 46, t); } },
      go: { x: 32, y: 360, w: W - 64, h: 72, r: 36, z: 0.1, d: 0.028, bg: '#17131f', draw: (c) => text(c, 'Continue', (W - 64) / 2, 46, 28, { w: 620, align: 'center', fill: '#fff' }) },
    } });
    // the row from Website tracking
    const TW = 672, TH = 208;
    const row = st.panel({ w: TW, h: TH, r: 36, k: K, d: 0.05, base: (c, t) => { text(c, 'Recent shoppers', 34, 54, 27, { w: 640, track: -0.035 }); const p = 0.5 + 0.5 * Math.sin(t * 5); c.beginPath(); c.arc(TW - 96, 45, 6 + 2 * p, 0, 7); c.fillStyle = '#12a05c'; c.fill(); text(c, 'Live', TW - 80, 54, 25, { w: 620, fill: '#0b7a45' }); }, parts: {
      who: { x: 22, y: 82, w: 330, h: 98, r: 49, z: 0.12, d: 0.034, bg: '#f4f2f7', draw: (c) => { box(c, 1.5, 1.5, 327, 95, 47, '#f4f2f7', '#e0dce8', 2); icon(c, 'user-2', 32, 30, 38, '#a09aae', 2.1); text(c, 'Anonymous', 90, 60, 33, { w: 600, fill: '#6d6878', track: -0.03 }); }, back: (c) => { violet(c, 330, 98); text(c, NUM, 165, 61, 35, { w: 640, align: 'center', fill: '#fff', track: -0.025 }); } },
    } });
    const EV = [['eye', '#0b7285', '#e0f8fb'], ['shopping-cart', '#3b3fc4', '#e9edff'], ['credit-card', '#96540a', '#fff4d9']];
    const ev = EV.map(([ic, fg, bg]) => st.piece({ w: 80, h: 80, r: 26, k: K, d: 0.034, bg, draw: (c) => { box(c, 1.5, 1.5, 77, 77, 25, bg, fg + '44', 2); icon(c, ic, 20, 20, 40, fg, 2.2); } }));
    const spill = st.halo({ size: 3.6, color: '#8f5bff' }), f = s.finger({ size: 0.13 });
    const SAY = 10.6;
    const phone = s.phone((c, t) => thread(c, t, [{ at: SAY, photo: art.photo, title: 'Still in your size', text: 'Hi Priya, your Sky Linen Shirt is waiting.', buttons: ['Back to my cart'] }], { size: 26, time: '9:32' }));
    st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone });
    return (t, wave) => {
      const a = show(t, 2.1, 1e9, { dur: 1.3, bounce: 0.05 }), sw = prog(t, CHECK, CHECK + 0.75, E.move), gone = prog(t, OUT, OUT + 0.65, E.exit), ty = -0.62;
      s.put(page, { x: -sw * 1.0, y: 0.27 + (1 - a) * 0.5, z: -0.05 - 0.4 * sw, ry: (1 - clamp(a)) * -0.8 - sw * 1.4, s: t > 2.05 && sw < 0.98 ? lerp(1, 0.8, sw) : 0 });
      page.open(0.25 + 0.6 * (1 - prog(t, 2.4, 3.6, E.move)), { add: -0.03 * tapAt(t, TAP), photo: 0.05 * tapAt(t, LOOK) });
      const inn = spring(t, CHECK + 0.2, 1.1, 0.08); s.put(pay, { x: (1 - inn) * 1.1, y: 0.27 + gone * 1.5, z: -0.05 - 0.3 * (1 - clamp(inn)), ry: (1 - clamp(inn)) * 1.2, rx: -gone * 0.5, s: t > CHECK + 0.2 && gone < 1 ? 1 : 0 }); pay.open(0.4);
      const b = show(t, 2.4, 1e9, { dur: 1.2, bounce: 0.06 });
      s.put(row, { y: ty - (1 - b) * 0.8 - gone * 0.1, x: -gone * 3, z: 0.28, rx: -0.06, ry: 0.01 * wave(2) - gone * 0.6, s: t > 2.35 && gone < 1 ? 1 : 0 }); row.open(0.4);
      const fl = spring(t, KNOW, 0.95, 0.2); row.part.who.rotation.x = Math.PI * fl; row.part.who.position.z += 0.24 * Math.sin(prog(t, KNOW, KNOW + 0.75, E.linear) * Math.PI) + 0.03 * clamp(fl);
      const from = [[page, page.at(164, 200, 0.25)], [page, page.at(452, 398, 0.2)], [pay, pay.at(300, 216, 0.2)]], T0 = [LOOK, TAP, TYPED];
      ev.forEach((g, i) => { const k = prog(t, T0[i] + 0.12, T0[i] + 0.85, E.move), pop = spring(t, T0[i], 0.5, 0.3); if (t < T0[i] || gone >= 1) { g.visible = false; return; } carry(g, ...from[i], row, row.at(414 + i * 92, 131, 0.06), k, { arc: 0.35, s0: 1.3 * clamp(pop, 0, 1.2) }); });
      spill.position.set(-0.3, ty, -0.4); spill.set(0.7 * prog(t, KNOW + 0.1, KNOW + 0.6) * (1 - gone));
      const q = show(t, 3.45, 4.75, { bounce: 0, dur: 0.55 }), at = page.at(470, 402); f.set(at[0] + 0.3 * (1 - clamp(q)), 0.27 + at[1] - 0.3 * (1 - clamp(q)), 0.14, tapAt(t, TAP), clamp(q));
      const ph = show(t, 10.0, 13.45, { dur: 1.3, bounce: 0.06, leave: 0.75 });
      s.put(phone, { y: -0.16 - (1 - ph) * 1.9, ry: -0.1 + (1 - clamp(ph)) * 0.7, rx: -0.02, s: ph > 0.002 ? 1.3 : 0 });
    };
  },
});
