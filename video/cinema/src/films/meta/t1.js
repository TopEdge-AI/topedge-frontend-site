/**
 * Template library, 8 s. "Draft, pending, approved and rejected in one list, with Meta's rejection reason on the row."
 * The camera runs down the status column. The rejected row leaves the list, a flap swings down from its lower edge and
 * the words that broke the rule lift out of the message in red. They drop away, the row turns to In review and goes home.
 */
import { film } from '../../kit';
import { silk, box, text, INK, MUTE, BODY, clamp, lerp, prog, spring, E } from '../../studio';
import { row, status, tw, lift as raise } from './parts.mjs';

const PK = 0.0026, W = 640, H = 640, RW = 592, RH = 112, GAP = 124, TOP = 122;
const ROWS = [['Cart Recovery 1', 'Marketing', 'Approved'], ['Diwali Sale 2026', 'Marketing', 'In review'], ['Shipping Update', 'Utility', 'Rejected'], ['Welcome Offer 10', 'Marketing', 'Draft']];
const OUT = 1.55, FLAP = 2.05, WORD = 2.75, CUT = 4.75, SENT = 5.35, HOME = 6.0, BACK = 7.15, FH = 206;
const A = 'Order #1042 has shipped.', B = 'Free gift inside.';

export default film({
  tone: 'sky', dur: 8, start: 0.1, still: 4, bloom: 1, fov: 24, room: silk('sky'),
  cam: [
    [0, { yaw: -0.24, pitch: 0.08, dist: 4.5, at: [0, 0, 0], open: 0.02, roll: -0.015 }],
    [0.45, { yaw: 0.2, pitch: 0.06, dist: 3.5, at: [0.18, 0.06, 0], open: 0.03, roll: 0.015 }, 1.5],
    [2.0, { yaw: 0.12, pitch: 0.04, dist: 3.95, at: [0.0, -0.22, 0.3], open: 0.03 }, 1.4],
    [5.9, { yaw: -0.24, pitch: 0.08, dist: 4.5, at: [0, 0, 0], open: 0.02, roll: -0.015 }, 1.7],
  ],
  build(s) {
    const st = s.studio;
    const p = st.panel({ w: W, h: H, r: 40, k: PK, base: (c) => {
      text(c, 'WhatsApp', 34, 74, 37, { w: 560, track: -0.04 }); text(c, 'templates', 34 + tw('WhatsApp ', 37, 560, -0.04), 74, 37, { w: 560, fill: '#7c3aed', track: -0.04 });
      box(c, W - 88, 40, 54, 54, 27, '#f3f1f6'); text(c, '4', W - 61, 76, 25, { w: 600, align: 'center', fill: BODY });
    }, parts: Object.fromEntries(ROWS.map(([n, cat], i) => [`r${i}`, { x: 24, y: TOP + i * GAP, w: RW, h: RH, r: 24, z: 0.04, d: 0.02, draw: (c) => row(c, n, cat, RW, RH) }])) });
    const rows = ROWS.map((_, i) => p.part[`r${i}`]);
    const pills = ROWS.map(([, , name], i) => {
      const m = st.piece({ w: 172, h: 56, r: 28, k: PK, d: 0.024, res: 3, parent: rows[i], draw: (c) => status(c, name, 172, 56), back: i === 2 ? (c) => status(c, 'In review', 172, 56) : undefined });
      m.position.set((RW / 2 - 104) * PK, 0, 0.05); return m;
    });
    // the reason, hinged on the row
    const hinge = new s.Group(); rows[2].add(hinge); hinge.position.set(0, (-RH / 2 + 3) * PK, 0);
    const wA = tw(A, 26), wB = tw(B, 26, 640) + 26;
    const flap = st.piece({ w: RW, h: FH, r: 26, k: PK, d: 0.02, res: 3, bg: '#fff4f4', parent: hinge, draw: (c) => {
      c.drawImage(s.art.meta, 28, 28, 42, 42); text(c, 'Promotional word in a', 86, 47, 26, { w: 640, fill: '#a51422', track: -0.025 }); text(c, 'Utility template', 86, 79, 26, { w: 640, fill: '#a51422', track: -0.025 });
      box(c, 24, 104, RW - 48, 78, 18, '#ffffff'); text(c, A, 46, 153, 26, { fill: INK });
    } });
    flap.position.set(0, (-FH / 2) * PK, 0);
    const word = st.piece({ w: wB, h: 44, r: 13, k: PK, d: 0.026, res: 3, bg: '#e23440', parent: flap, draw: (c) => text(c, B, wB / 2, 31, 26, { w: 640, align: 'center', fill: '#fff' }) });
    const wx = (46 + wA + 14 + wB / 2 - RW / 2) * PK, wy = (FH / 2 - 144) * PK;
    const red = st.halo({ size: 3.4, color: '#ff4a4a' });

    return (t, wave) => {
      const up = spring(t, OUT, 1.0, 0.1) * (1 - prog(t, HOME, HOME + 0.75, E.move)), f = spring(t, FLAP, 1.05, 0.16) * (1 - prog(t, HOME - 0.35, HOME + 0.2, E.move));
      s.put(p, { y: 0.006 * wave(1), ry: 0.01 * wave(1, 1) });
      raise(p, 1);
      rows.forEach((r, i) => { if (i !== 2) r.position.z -= 0.03 * up; });
      const r = rows[2]; r.position.z += 0.4 * up; r.position.y += 0.07 * up; r.rotation.x = -0.05 * up;
      hinge.visible = f > 0.01; hinge.rotation.x = (1 - f) * 1.62;
      // the word leaves the sentence
      const w = spring(t, WORD, 0.8, 0.2), cut = prog(t, CUT, CUT + 0.6, E.exit);
      word.visible = cut < 0.99 && hinge.visible;
      word.position.set(wx, wy - cut * 0.75, 0.022 + 0.11 * w + 0.1 * cut); word.rotation.set(cut * 0.5, 0, -0.03 * w - cut * 0.5);
      const flip = spring(t, SENT, 0.85, 0.2) * (1 - prog(t, BACK, BACK + 0.55, E.move));
      pills[2].rotation.x = Math.PI * flip; pills[2].position.z = 0.05 + 0.14 * Math.sin(clamp(flip) * Math.PI) + 0.04 * up;
      const run = (i) => Math.exp(-(((t - 0.62 - i * 0.34) / 0.2) ** 2)); // a small lift as the eye passes each status
      [0, 1, 3].forEach((i) => { pills[i].position.z = 0.05 + 0.05 * run(i); });
      red.position.set(0.1, -0.25, -0.8); red.set(0.5 * w * (1 - prog(t, CUT, CUT + 0.7)));
    };
  },
});
