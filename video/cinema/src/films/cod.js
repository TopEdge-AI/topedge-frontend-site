/**
 * COD confirmation, 14 s. The three convincing seconds: the order row leaves the table, becomes the WhatsApp question, and one tap turns that same row green.
 *  0.0 words: Is this COD order real?
 *  2.1 the store's order list. Row #1042 lifts out: cash on delivery, Awaiting reply.
 *  4.5 the row turns over in the air and lands in Priya's chat as the confirm message. Confirm order is tapped.
 *  8.7 words: Priya said yes. Now it ships.
 * 10.4 the same row: Awaiting reply turns to Confirmed, Unfulfilled turns to In transit, and the carton leaves.
 */
import { film, show, tapAt, thread, onPhone, tag, image, PT } from '../kit';
import { silk, box, text, icon, INK, VIOLET, BODY, MUTE, clamp, lerp, prog, spring, E, THREE } from '../studio';
import { block } from '../objects';

const K1 = 0.0026, LIFT = 2.95, FLY = 4.55, LAND = 5.45, TAP = 7.05, W2 = 8.75, BACK = 10.4, YES = 11.05, SHIP = 11.85, GO = 12.35;
const W = 660, H = 586, RW = 600, RH = 172, RY = 224;
const AMBER = ['#fff3d6', '#8a5200'], ORANGE = { bg: '#ffeedd', fg: '#b4500b' };

export default film({
  tone: 'sand', dur: 14, start: 0.95, still: 11.9, bloom: 1, fov: 24, room: silk('sand'),
  words: [{ at: 0, to: 2.15, lines: ['Is this COD', 'order real?'] }, { at: W2, to: BACK, lines: ['Priya said yes.', 'Now it ships.'] }],
  cam: [
    [0, { yaw: 0.34, pitch: 0.2, dist: 4.1, at: [0, 0, 0], open: 0.03, roll: 0.03 }],
    [2.15, { yaw: -0.3, pitch: 0.12, dist: 2.75, at: [-0.1, -0.03, 0.2], open: 0.036, roll: -0.025 }, 1.9],
    [4.45, { yaw: 0.14, pitch: 0.05, dist: 3.0, at: [0, 0.12, 0], open: 0.024 }, 1.6],
    [6.2, { yaw: -0.16, pitch: 0.02, dist: 2.55, at: [0, 0.0, 0.05], open: 0.026, roll: -0.01 }, 2.2],
    [W2, { yaw: 0.36, pitch: 0.1, dist: 2.7, at: [-0.05, 0.3, 0], open: 0.032, roll: 0.02 }, 0.1],
    [BACK + 1.0, { yaw: -0.24, pitch: 0.11, dist: 3.75, at: [0, 0, 0], open: 0.024 }, 1.25],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    const other = (y, id, name, what, inr) => ({ x: 24, y, w: RW + 12, h: 112, r: 20, z: 0.03, draw: (c) => {
      text(c, id, 24, 48, 27, { w: 620, track: -0.03 }); text(c, name, 24, 82, 21, { fill: MUTE }); text(c, what, 228, 65, 23, { fill: BODY });
      text(c, inr, RW - 12, 48, 25, { w: 600, align: 'right' }); tag(c, 'Paid', RW - 12, 62, { size: 18, align: 'right', bg: '#e4f7ed', fg: '#0c7a45' });
    } });
    const table = st.panel({ w: W, h: H, r: 38, k: K1, base: (c) => {
      c.drawImage(art.shopify, 32, 26, 44, 44); text(c, 'Orders', 92, 61, 34, { w: 650, track: -0.04 }); text(c, 'from your store', 214, 61, 34, { w: 500, track: -0.04, fill: VIOLET });
      box(c, 30, RY, RW, RH, 24, '#f3eee7');
    }, parts: { a: other(96, '#1043', 'Rahul Verma', 'Linen shirt, olive', '₹2,199'), b: other(440, '#1041', 'Karan Mehta', 'Chikankari kurti', '₹899') } });

    // the order itself: one object that travels through the whole film
    const row = st.panel({ w: RW, h: RH, r: 26, k: K1, d: 0.045, res: 3.2, base: (c) => {
      image(c, art.photo, 18, 18, 112, RH - 36, 18, 0.2);
      text(c, '#1042', 152, 56, 35, { w: 660, track: -0.04 }); text(c, 'Priya Sharma', 152, 90, 23, { fill: BODY });
      text(c, '₹2,419', RW - 26, 58, 37, { w: 640, align: 'right', track: -0.04 });
      tag(c, 'COD', 150, 110, { size: 21, ...ORANGE });
    }, parts: {
      ask: { x: 238, y: 108, w: 186, h: 46, r: 23, z: 0.12, d: 0.026, bg: AMBER[0], draw: (c) => { icon(c, 'clock', 16, 12, 22, '#c97a00', 2.4); text(c, 'Awaiting reply', 46, 31, 20, { w: 600, fill: AMBER[1], track: -0.02 }); },
        back: (c) => { box(c, 0, 0, 186, 46, 0, '#16a45c'); icon(c, 'check', 26, 11, 24, '#fff', 3.2); text(c, 'Confirmed', 60, 31, 22, { w: 620, fill: '#fff' }); } },
      ship: { x: 436, y: 108, w: 144, h: 46, r: 23, z: 0.12, d: 0.026, bg: '#eef0f3', draw: (c) => text(c, 'Unfulfilled', 72, 31, 21, { w: 560, fill: '#565b66', align: 'center' }),
        back: (c) => { box(c, 0, 0, 144, 46, 0, '#7430e8'); icon(c, 'truck', 16, 12, 22, '#fff', 2.3); text(c, 'In transit', 46, 31, 20.5, { w: 620, fill: '#fff' }); } },
    } });
    // what the row carries on its other side: the WhatsApp question
    const wa = st.piece({ w: RW, h: RH, r: 26, k: K1, d: 0.02, bg: '#1faa58', parent: row, draw: (c) => { c.drawImage(art.whatsapp, 150, 46, 80, 80); text(c, 'To Priya', 252, 102, 44, { w: 640, fill: '#fff', track: -0.03 }); } });
    wa.position.z = -0.036; wa.rotation.y = Math.PI;

    const phone = s.phone((c, t) => thread(c, t, [
      { at: LAND, photo: art.photo, title: 'Confirm your order?', text: 'Sky Linen Shirt, ₹2,419, cash on delivery.', buttons: ['Confirm order', 'Cancel order'], tap: { i: 0, at: TAP } },
      { at: TAP + 0.4, me: true, text: 'Confirm order' },
    ], { size: 25, time: '9:36' }));
    const PS = 1.32, PY = -0.06;
    const spill = st.halo({ size: 3.6, color: '#22e08a' }), finger = s.finger({ size: 0.13 });

    // the carton
    const crate = new THREE.Group(); s.stage.add(crate);
    const kraft = (color, r = 0.82) => new THREE.MeshStandardMaterial({ color, roughness: r, envMap: s.env, envMapIntensity: 0.4 });
    const put = (w, h, d, r, mat, x, y, z) => { const m = new THREE.Mesh(block(w, h, d, r, Math.min(r, 0.012)), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; crate.add(m); };
    put(1.12, 0.62, 0.7, 0.014, kraft(0xd8a26b), 0, 0, 0); put(1.122, 0.006, 0.012, 0.002, kraft(0x8a5c31), 0, 0.309, 0);
    put(1.126, 0.004, 0.13, 0.0015, kraft(0xf0d3aa, 0.35), 0, 0.311, 0); for (const x of [-0.5605, 0.5605]) put(0.004, 0.15, 0.13, 0.0015, kraft(0xf0d3aa, 0.35), x, 0.236, 0);
    const lab = st.piece({ w: 400, h: 230, r: 10, k: 0.00182, d: 0.005, res: 3.4, parent: crate, draw: (c) => {
      text(c, 'Priya Sharma', 24, 56, 34, { w: 660, track: -0.035 }); text(c, 'Pune', 24, 90, 25, { fill: BODY }); text(c, '#1042', 376, 56, 30, { w: 620, align: 'right', track: -0.03 });
      c.fillStyle = INK; c.fillRect(24, 110, 352, 3); let x = 24; for (let i = 0; x < 236; i++) { const w = [3, 7, 2, 5, 3, 9, 2, 4][(i * 5 + (i >> 2)) % 8]; c.fillRect(x, 130, w, 76); x += w + [4, 3, 6, 3][i % 4]; }
      text(c, 'COD', 376, 160, 24, { w: 600, align: 'right', fill: BODY }); text(c, '₹2,419', 376, 202, 36, { w: 680, align: 'right', track: -0.04 });
    } });
    lab.position.set(-0.05, -0.01, 0.353);

    return (t, wave) => {
      const inn = show(t, 2.1, 5.2, { dur: 1.4, bounce: 0.04, leave: 0.85 }), up = prog(t, LIFT, LIFT + 0.9, E.move), low = 1 - clamp(inn);
      s.put(table, { y: 0.02 - low * 0.6, z: -0.12 * up - low * 0.5, rx: low * -0.6, s: t > 2.1 && t < 5.25 ? lerp(0.5, 1, inn) : 0 });
      table.open(0.4);

      const [bx, by, bz] = onPhone(164, 236), fly = prog(t, FLY, LAND + 0.05, E.move), late = t > W2;
      const homeY = 0.02 + (H / 2 - RY - RH / 2) * K1, arc = Math.sin(fly * Math.PI), bk = show(t, BACK - 0.05, 13.95, { dur: 1.25, bounce: 0.05, leave: 0.55 });
      const flip = spring(t, YES, 0.85, 0.22), sent = spring(t, SHIP, 0.85, 0.22), in0 = fly > 0 ? 0 : low;
      if (!late) s.put(row, {
        x: lerp(0, bx * PS, fly), y: lerp(homeY, PY + by * PS, fly) + 0.2 * arc - in0 * 0.6, z: 0.052 + 0.26 * up * (1 - fly) + 0.5 * arc + fly * (bz * PS + 0.01) - in0 * 0.5,
        ry: -Math.PI * prog(t, FLY, FLY + 0.62, E.move) - 0.03 * up * (1 - fly), rx: fly > 0 ? 0.1 * arc : in0 * -0.6, s: t > 2.1 && t < LAND + 0.06 ? lerp(lerp(1, 0.5, in0), (300 * PT * PS) / (RW * K1), fly) : 0,
      }); else s.put(row, { y: 0.46 + (1 - clamp(bk)) * 0.4 + 0.006 * wave(2), z: 0.2 - (1 - clamp(bk)) * 0.6, rx: (1 - clamp(bk)) * 0.7, s: bk });
      wa.visible = !late && fly > 0;
      row.open(late ? 0.35 : 0.75 * up * (1 - prog(t, FLY - 0.1, FLY + 0.25, E.move)));
      row.part.ask.rotation.x = late ? Math.PI * flip : 0; row.part.ship.rotation.x = late ? Math.PI * sent : 0;
      if (late) { row.part.ask.position.z += 0.2 * Math.sin(prog(t, YES, YES + 0.7, E.linear) * Math.PI); row.part.ship.position.z += 0.2 * Math.sin(prog(t, SHIP, SHIP + 0.7, E.linear) * Math.PI); }

      const ph = show(t, FLY - 0.05, W2 + 0.02, { dur: 1.2, bounce: 0.05, leave: 0.75 }), press = tapAt(t, TAP);
      s.put(phone, { y: PY - (1 - ph) * 1.9, z: -0.015 * press, ry: (1 - clamp(ph)) * 0.6 + 0.012 * wave(2), rx: 0.01 * press, s: ph > 0.002 ? PS : 0 });
      const seen = clamp(show(t, 6.35, 7.75, { bounce: 0, dur: 0.7 })), [fx, fy, fz] = onPhone(250, 474);
      finger.set(fx * PS + (1 - seen) * 0.4, PY + fy * PS - (1 - seen) * 0.4, fz * PS + 0.02, press, seen);

      const yes = prog(t, TAP + 0.05, TAP + 0.5) * (1 - prog(t, W2 - 0.6, W2, E.move)), yes2 = prog(t, YES + 0.15, YES + 0.6) * (1 - prog(t, 13.4, 13.95, E.move));
      spill.position.set(late ? -0.1 : 0, late ? 0.35 : 0, -0.8); spill.set(0.4 * yes + 0.5 * yes2);

      const cr = show(t, BACK + 0.15, 99, { dur: 1.3, bounce: 0.05 }), lean = prog(t, GO - 0.28, GO, E.move) * (1 - prog(t, GO, GO + 0.3, E.move)), go = clamp((t - GO) / 1.4) ** 2.3;
      s.put(crate, { x: 0.02 - 0.05 * lean + 3.2 * go, y: -0.4 - (1 - clamp(cr)) * 0.7, z: -0.05 - (1 - clamp(cr)) * 0.4, rx: 0.1, ry: -0.24 + 0.1 * (1 - clamp(cr)) + 0.2 * go, rz: 0.03 * lean - 0.03 * go, s: t > W2 && t < 13.9 ? 0.86 * clamp(cr) : 0 });
    };
  },
});
