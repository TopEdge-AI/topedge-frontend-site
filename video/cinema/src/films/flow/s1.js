/**
 * Flow list, 8 s. The pencil opens the Welcome menu row into its canvas. One press on Update live drops the new
 * version back into the same row, Draft turns Live, and the very next "hi" gets the new welcome.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { NODE, green, tag, HAIR } from './parts.mjs';

const OPEN = 1.25, PUB = 3.35, DROP = 3.7, HI = 4.75, RE = 5.4, BACK = 6.95, K = 0.0026;
export default film({
  tone: 'emerald', dur: 8, start: 0.2, still: 2.8, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: -0.22, pitch: 0.12, dist: 4.25, at: [0, 0.02, 0], open: 0.024, roll: -0.015 }],
    [0.9, { yaw: 0.16, pitch: 0.06, dist: 3.35, at: [0, 0.14, 0.3], open: 0.032, roll: 0.012 }, 1.4],
    [3.6, { yaw: -0.1, pitch: 0.1, dist: 3.95, at: [0, -0.08, 0.05], open: 0.026 }, 1.5],
    [6.6, { yaw: -0.22, pitch: 0.12, dist: 4.25, at: [0, 0.02, 0], open: 0.024, roll: -0.015 }, 1.3],
  ],
  build(s) {
    const { art } = s, st = s.studio, W = 700, H = 590, RW = 644, RH = 120, back = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move);
    const fresh = (t) => prog(t, DROP + 0.45, DROP + 0.8) * back(t);
    const row = (name, live, when, me) => (c, t) => {
      const f = me ? fresh(t) : 0; c.strokeStyle = f > 0.5 ? OK : HAIR; c.lineWidth = f > 0.5 ? 5 : 2.5; c.beginPath(); c.roundRect(2, 2, RW - 4, RH - 4, 25); c.stroke();
      c.drawImage(art.whatsapp, 22, 34, 52, 52); text(c, name, 94, 56, 29, { w: 620, track: -0.03 }); text(c, f > 0.5 ? 'Updated just now' : when, 94, 89, 22, { fill: f > 0.5 ? '#0c7a45' : MUTE });
      tag(c, live ? 'Live' : 'Draft', 520, 39, { size: 22, align: 'right', bg: live ? '#e4f7ed' : '#f1eff5', fg: live ? '#0c7a45' : '#5d5868', dot: live ? OK : undefined });
      c.beginPath(); c.arc(582, 60, 30, 0, 7); c.fillStyle = '#f6f1ff'; c.fill(); c.strokeStyle = '#d9c9fb'; c.lineWidth = 2; c.stroke(); icon(c, 'pencil', 568, 46, 28, VIOLET, 2.1);
    };
    const p = st.panel({ w: W, h: H, r: 42, k: K, d: 0.055, base: (c) => { text(c, 'WhatsApp', 34, 77, 38, { w: 600, track: -0.035 }); text(c, 'automations', 222, 77, 38, { w: 420, fill: VIOLET, track: -0.035 }); }, parts: {
      a: { x: 28, y: 116, w: RW, h: RH, r: 27, z: 0.2, d: 0.024, draw: row('Welcome menu', 1, 'Updated 29 Oct', 1) },
      b: { x: 28, y: 252, w: RW, h: RH, r: 27, z: 0.12, draw: row('Size guide helper', 1, 'Updated 26 Oct') },
      c: { x: 28, y: 388, w: RW, h: RH, r: 27, z: 0.08, draw: row('Diwali offer quiz', 0, 'Updated 17 Oct') },
    } });
    const EW = 660, EH = 340, steps = [['entry', 'Flow entry', 'hi, menu'], ['choice', 'Interaction', '3 buttons'], ['shopify', 'Shopify', 'Find order']];
    const ed = st.panel({ w: EW, h: EH, r: 36, k: K, d: 0.04, base: (c) => {
      text(c, 'Welcome menu', 32, 62, 31, { w: 650, track: -0.035 }); tag(c, 'Draft', 252, 30, { size: 21, bg: '#f1eff5', fg: '#5d5868' }); c.fillStyle = '#f8f6fb'; c.fillRect(0, 100, EW, EH - 100); c.fillStyle = HAIR; c.fillRect(0, 99, EW, 2);
      c.fillStyle = '#dcd6e6'; for (let y = 124; y < EH; y += 28) for (let x = 24; x < EW; x += 28) c.fillRect(x, y, 2.5, 2.5);
      c.strokeStyle = '#a9a0ba'; c.lineWidth = 4; for (const x of [208, 424]) { c.beginPath(); c.moveTo(x, 220); c.lineTo(x + 28, 220); c.stroke(); }
    }, parts: {
      ...Object.fromEntries(steps.map(([kind, a, b], i) => [kind, { x: 24 + i * 216, y: 134, w: 184, h: 172, r: 24, z: 0.12 + i * 0.05, draw: (c) => { const n = NODE[kind], g = c.createLinearGradient(0, 0, 0, 110); g.addColorStop(0, n.tint); g.addColorStop(1, '#fff'); c.fillStyle = g; c.fillRect(0, 0, 184, 110); c.strokeStyle = n.line; c.lineWidth = 5; c.beginPath(); c.roundRect(2, 2, 180, 168, 22); c.stroke(); icon(c, n.ic, 22, 24, 38, n.fg, 2.1); text(c, a, 22, 106, 27, { w: 640, fill: n.fg, track: -0.03 }); text(c, b, 22, 140, 23, { fill: MUTE }); } }])),
      go: { x: EW - 210, y: 22, w: 184, h: 60, r: 30, z: 0.2, d: 0.03, bg: '#0f9a5a', draw: (c) => { green(c, 184, 60); text(c, 'Update live', 92, 39, 25, { w: 620, align: 'center', fill: '#fff' }); } },
    } });
    const sheet = st.piece({ w: 712, h: 300, r: 38, k: K, d: 0.034, bg: '#efe7dc', draw: () => {} }); st.shade({ w: 712 * K, h: 300 * K, r: 0.1, soft: 0.22, o: 0.4, parent: sheet });
    const hi = st.piece({ w: 96, h: 74, r: 26, k: K, d: 0.026, bg: '#d6f7c6', draw: (c) => text(c, 'hi', 48, 48, 31, { w: 520, align: 'center' }) });
    const re = st.piece({ w: 430, h: 112, r: 28, k: K, d: 0.026, draw: (c) => { text(c, 'Hi Priya! Welcome to', 26, 48, 29, { w: 500 }); text(c, 'Urban Thread.', 26, 86, 29, { w: 500 }); } });
    st.shade({ w: 96 * K, h: 74 * K, r: 0.07, soft: 0.14, o: 0.36, parent: hi }); st.shade({ w: 430 * K, h: 112 * K, r: 0.07, soft: 0.18, o: 0.4, parent: re });
    const spill = st.halo({ size: 4.2, color: '#2df09a' }), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const o = t < DROP ? spring(t, OPEN, 1.05, 0.1) : 1 - prog(t, DROP, DROP + 0.5, E.exit), q = clamp(o), hit = t > DROP + 0.48 ? Math.exp(-(t - DROP - 0.48) * 7) * Math.sin((t - DROP - 0.48) * 22) : 0;
      s.put(p, { y: 0.008 * wave(1), rx: 0.02 * hit }); p.open(0.4);
      const ra = p.part.a.position; ra.z -= 0.05 * Math.abs(hit) + 0.03 * tapAt(t, OPEN - 0.05);
      p.part.b.position.z += 0.05 * hit; p.part.c.position.z += 0.03 * hit;
      ed.visible = o > 0.01; ed.position.set(0, lerp(ra.y, 0.1, q), lerp(ra.z + 0.01, 0.52, q)); ed.scale.set(lerp(0.96, 1, q), lerp(0.36, 1, o), 1); ed.rotation.x = -0.5 * Math.sin(q * Math.PI) * (t < DROP ? 1 : -0.6);
      ed.open(0.32 * q, { go: -0.05 * tapAt(t, PUB) });
      const s1 = show(t, 0.4, OPEN + 0.5, { bounce: 0, dur: 0.6 }), s2 = show(t, 2.55, DROP + 0.15, { bounce: 0, dur: 0.6 }), k = clamp(Math.max(s1, s2)), g = ed.at(EW - 118, 52), a = t < 2 ? [ra.x + (582 - RW / 2) * K, ra.y, ra.z + 0.03] : [g[0], ed.position.y + g[1], ed.position.z + 0.16];
      f.set(a[0] + (1 - k) * 0.3, a[1] - (1 - k) * 0.3, a[2], Math.max(tapAt(t, OPEN - 0.05), tapAt(t, PUB)), k);
      spill.position.set(0, 0.2, -0.7); spill.set(0.95 * fresh(t));
      const sh = show(t, HI - 0.35, BACK + 0.5, { dur: 1.05, bounce: 0.06, leave: 0.6 }); s.put(sheet, { y: -0.4 - (1 - sh) * 1.2, z: 0.36, rx: (1 - clamp(sh)) * -0.7, s: sh > 0.002 ? 1 : 0 });
      const h = show(t, HI, BACK + 0.4, { dur: 0.9, bounce: 0.14 }), r = show(t, RE, BACK + 0.4, { dur: 1, bounce: 0.12 });
      s.put(hi, { x: 0.72, y: -0.17 - (1 - clamp(h)) * 0.4, z: 0.42, ry: -0.05, s: h }); s.put(re, { x: -0.28 - (1 - clamp(r)) * 0.25, y: -0.53 - (1 - clamp(r)) * 0.2, z: 0.46, ry: 0.03, s: r });
    };
  },
});
