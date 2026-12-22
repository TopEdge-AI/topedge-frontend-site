/**
 * Warranty, 14.5 s. The three convincing seconds: the code in the WhatsApp message comes apart and its digits fill the registration page.
 *  0.0 words: Register it on WhatsApp.
 *  2.1 the buyer's mobile page. Send code. The WhatsApp message drops in, its six digits fly into the boxes. Register. The page turns green.
 *  8.4 words: Tied to her order.
 * 10.1 the warranty hub: Priya's record slides into the list and order #UT1840 plugs into it. Active.
 */
import { film, show, tapAt, onPhone, PT } from '../../kit';
import { silk, field, box, text, icon, VIOLET, BODY, MUTE, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { violet, status } from './parts.mjs';

const CODE = '482913', SEND = 3.35, MSG = 3.75, FLYAT = 4.75, REG = 6.5, W2 = 8.4, HUB = 10.1, ROW = 10.75, PLUG = 11.85;
const PS = 1.32, U = PT * PS, BX = (i) => 24 + i * 58.5, BY = 478, BW = 52, BH = 66;
const arrive = (i) => FLYAT + i * 0.1 + 0.62;

export default film({
  tone: 'emerald', dur: 14.5, start: 0.95, still: 5.55, bloom: 1, fov: 24, room: silk('emerald'),
  words: [{ at: 0, to: 2.15, lines: ['Register it', 'on WhatsApp.'] }, { at: W2, to: HUB, lines: ['Tied to', 'her order.'] }],
  cam: [
    [0, { yaw: 0.4, pitch: 0.16, dist: 3.7, at: [0, 0, 0], open: 0.03, roll: 0.03 }],
    [2.15, { yaw: -0.2, pitch: 0.05, dist: 3.0, at: [0, 0.1, 0], open: 0.026, roll: -0.015 }, 1.8],
    [4.05, { yaw: 0.3, pitch: 0.1, dist: 2.35, at: [0.02, 0.02, 0.15], open: 0.034, roll: 0.025 }, 1.5],
    [6.0, { yaw: -0.1, pitch: 0.03, dist: 3.1, at: [0, 0.02, 0], open: 0.022 }, 1.5],
    [W2, { yaw: 0.42, pitch: 0.18, dist: 3.3, at: [0.05, 0.1, 0], open: 0.034, roll: 0.03 }, 0.1],
    [HUB, { yaw: -0.3, pitch: 0.1, dist: 2.9, at: [0.02, 0.12, 0.1], open: 0.032, roll: -0.02 }, 1.7],
    [12.55, { yaw: 0.12, pitch: 0.06, dist: 3.8, at: [0, 0.04, 0], open: 0.02 }, 1.5],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    const sent = (t) => prog(t, SEND, SEND + 0.3), done = (t) => prog(t, REG + 0.05, REG + 0.65, E.move);
    const phone = s.phone((c, t) => {
      box(c, 0, 0, 393, 852, 0, '#fff');
      text(c, '9:41', 58, 35, 17, { w: 600, align: 'center' }); box(c, 134, 12, 125, 36, 18, '#000');
      c.beginPath(); c.arc(48, 100, 24, 0, 7); c.fillStyle = '#35527a'; c.fill(); text(c, 'U', 48, 108, 23, { w: 600, align: 'center', fill: '#fff' }); text(c, 'Urban Thread', 84, 108, 23, { w: 600, track: -0.02 });
      text(c, 'Register your', 24, 178, 36, { w: 660, track: -0.045 }); text(c, 'warranty', 24, 217, 36, { w: 660, track: -0.045 });
      box(c, 24, 240, 345, 82, 20, '#f2f7f4'); icon(c, 'shield-check', 40, 262, 36, OK, 2); text(c, 'Kolhapuri Leather Flats', 90, 276, 22.5, { w: 600, track: -0.03 }); text(c, '6 months', 90, 304, 20, { fill: MUTE });
      text(c, 'Phone number', 24, 356, 19, { fill: '#6d6878', w: 500 });
      c.save(); c.translate(24, 368); field(c, 345, 66, { r: 18, on: 1 - sent(t) }); text(c, '+91 98123 45670', 18, 42, 23, { w: 500 }); c.restore();
      text(c, 'WhatsApp code', 24, 466, 19, { fill: '#6d6878', w: 500 });
      for (let i = 0; i < 6; i++) { c.save(); c.translate(BX(i), BY); field(c, BW, BH, { r: 15, on: sent(t), color: t > arrive(i) ? OK : VIOLET }); if (t > arrive(i)) text(c, CODE[i], BW / 2, 46, 34, { w: 620, align: 'center' }); c.restore(); }
      const by = 570 + 2 * Math.max(tapAt(t, SEND), tapAt(t, REG));
      c.save(); c.beginPath(); c.roundRect(24, by, 345, 70, 35); c.clip(); c.translate(24, by); violet(c, 345, 70); text(c, t > SEND + 0.25 ? 'Register' : 'Send code', 172, 45, 26, { w: 620, align: 'center', fill: '#fff' }); c.restore();
      const k = done(t); if (k > 0) { // the button's green floods the page
        c.save(); c.beginPath(); c.arc(196, 605, k * 720, 0, 7); c.clip(); const g = c.createLinearGradient(0, 0, 0, 852); g.addColorStop(0, '#19b26a'); g.addColorStop(1, '#0a7d49'); c.fillStyle = g; c.fillRect(0, 0, 393, 852);
        const q = spring(t, REG + 0.35, 0.8, 0.25); c.translate(196, 330); c.scale(q, q); icon(c, 'shield', -74, -74, 148, '#fff', 1.5); c.restore();
        c.save(); c.strokeStyle = '#fff'; c.lineWidth = 11; c.lineCap = c.lineJoin = 'round'; c.setLineDash([110]); c.lineDashOffset = 110 * (1 - prog(t, REG + 0.65, REG + 1.05)); c.globalAlpha = t > REG + 0.65 ? 1 : 0; c.beginPath(); c.moveTo(166, 330); c.lineTo(187, 351); c.lineTo(227, 307); c.stroke(); c.restore();
        c.globalAlpha = prog(t, REG + 0.5, REG + 0.9); text(c, 'Registered', 196, 476, 50, { w: 660, align: 'center', fill: '#fff', track: -0.045 }); text(c, 'Covered to 19 Apr 2027', 196, 516, 24, { w: 500, align: 'center', fill: '#d8ffe9' }); c.globalAlpha = 1;
      }
    });
    const msg = st.piece({ w: 356, h: 190, r: 28, k: U, d: 0.03, res: 3.4, draw: (c, t) => {
      c.drawImage(art.whatsapp, 20, 18, 34, 34); text(c, 'Urban Thread', 64, 43, 21, { w: 600 }); text(c, 'now', 336, 43, 18, { fill: MUTE, align: 'right' });
      for (let i = 0; i < 6; i++) if (t < FLYAT + i * 0.1) text(c, CODE[i], 38 + i * 36, 112, 48, { w: 660, align: 'center' }); else box(c, 24 + i * 36, 74, 28, 44, 9, '#e9f8ef');
      text(c, 'is your verification code.', 22, 158, 24, { fill: BODY });
    } });
    const digits = [...CODE].map((d) => st.piece({ w: BW, h: BH, r: 15, k: U, d: 0.03, bg: '#16a45c', draw: (c) => text(c, d, BW / 2, 47, 38, { w: 660, align: 'center', fill: '#fff' }) }));
    const finger = s.finger({ size: 0.13 }), spill = st.halo({ size: 3.6, color: '#3dffa0' });

    // ---- the hub
    const W = 660, H = 560, K1 = 0.0026, ROWS = [['Arjun Mehta', 'Oxidised Silver Jhumkas', '#UT1841', 'Active'], ['Ananya Iyer', 'Kolhapuri Leather Flats', '#UT1844', 'Expiring soon']];
    const hubRow = (c, [name, what, id, stat]) => { text(c, name, 26, 50, 28, { w: 640, track: -0.03 }); text(c, what, 26, 84, 21, { fill: MUTE }); if (id) text(c, id, 346, 70, 24, { w: 560, align: 'center' }); status(c, stat, 590, 39, 21); };
    const hub = st.panel({ w: W, h: H, r: 38, k: K1, base: (c) => { text(c, 'Warranty', 34, 68, 36, { w: 650, track: -0.04 }); text(c, 'records', 194, 68, 36, { w: 500, track: -0.04, fill: VIOLET }); box(c, 24, 104, 612, 134, 24, '#e9f5ee'); },
      parts: { a: { x: 24, y: 256, w: 612, h: 122, r: 20, z: 0.04, draw: (c) => hubRow(c, ROWS[0]) }, b: { x: 24, y: 396, w: 612, h: 122, r: 20, z: 0.04, draw: (c) => hubRow(c, ROWS[1]) } } });
    const mine = st.piece({ w: 612, h: 134, r: 24, k: K1, d: 0.04, res: 3, parent: hub, draw: (c) => { c.translate(0, 5); hubRow(c, ['Priya Sharma', 'Kolhapuri Leather Flats', null, 'Active']); c.translate(0, -5); } });
    const order = st.piece({ w: 176, h: 78, r: 22, k: K1, d: 0.034, res: 3.4, parent: hub, bg: '#7430e8', draw: (c) => { c.drawImage(art.shopify, 14, 22, 32, 34); text(c, '#UT1840', 54, 48, 25, { w: 640, fill: '#fff', track: -0.03 }); } });

    return (t, wave) => {
      const ph = show(t, 2.1, W2 + 0.02, { dur: 1.35, bounce: 0.05, leave: 0.75 }), press = Math.max(tapAt(t, SEND), tapAt(t, REG)), py = -0.06;
      s.put(phone, { y: py - (1 - ph) * 1.9, z: -0.014 * press, ry: (1 - clamp(ph)) * -0.7, s: ph > 0.002 ? PS : 0 });
      const m = clamp(show(t, MSG, 6.05, { dur: 0.95, bounce: 0.14, leave: 0.6 })), MX = 0.02, MY = 0.34, MZ = 0.34;
      s.put(msg, { x: MX, y: MY + (1 - m) * 0.75, z: MZ, rx: (1 - m) * -0.9, s: t > MSG ? m : 0 });
      const top = onPhone(0, 0)[2] * PS;
      digits.forEach((d, i) => {
        const a = FLYAT + i * 0.1, k = prog(t, a, a + 0.62, E.move), [tx, ty] = onPhone(BX(i) + BW / 2, BY + BH / 2), sx = MX + (38 + i * 36 - 178) * U;
        s.put(d, { x: lerp(sx, tx * PS, k), y: lerp(MY, py + ty * PS, k), z: lerp(MZ + 0.03, top + 0.006, k) + 0.22 * Math.sin(k * Math.PI), rx: Math.PI * 2 * k, s: t > a && t < arrive(i) + 0.05 ? 1 : 0 });
      });
      const sn = clamp(show(t, 2.75, 3.95, { bounce: 0, dur: 0.6 }) + show(t, 5.9, 6.95, { bounce: 0, dur: 0.6 })), [fx, fy, fz] = onPhone(300, 612);
      finger.set(fx * PS + (1 - sn) * 0.35, py + fy * PS - (1 - sn) * 0.35, fz * PS + 0.02, press, sn);
      const hubIn = show(t, HUB - 0.05, 14.45, { dur: 1.3, bounce: 0.04, leave: 0.6 }), low = 1 - clamp(hubIn), plug = spring(t, PLUG, 0.85, 0.16);
      spill.position.set(0, 0.05, -0.8); spill.set(0.45 * done(t) * (1 - prog(t, W2 - 0.6, W2, E.move)) + 0.45 * prog(t, PLUG + 0.35, PLUG + 0.8) * (1 - prog(t, 13.8, 14.4, E.move)));

      s.put(hub, { y: -low * 0.6, z: low * -0.5, rx: low * -0.6, ry: 0.01 * wave(1), s: t > HUB - 0.1 ? hubIn : 0 });
      hub.open(0.7);
      const r = spring(t, ROW, 1.15, 0.08), hit = Math.exp(-Math.max(0, t - PLUG - 0.42) * 7) * (t > PLUG + 0.42 ? 1 : 0), ry = (H / 2 - 104 - 67) * K1, far = 1 - clamp(plug);
      s.put(mine, { x: 0, y: ry + (1 - clamp(r)) * 0.55, z: lerp(0.9, 0.1, r) - 0.03 * hit, rx: (1 - clamp(r)) * 0.8, s: t > ROW ? 1 : 0 });
      s.put(order, { x: lerp(1.25, (346 + 24 - W / 2) * K1, plug), y: ry - far * 0.35, z: lerp(0.55, 0.142, plug) - 0.03 * hit, ry: far * -1.1, s: t > PLUG ? 1 : 0 });
    };
  },
});
