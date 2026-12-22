/**
 * Profit & loss, 14 s. The three convincing seconds: the sales figure stays on screen while each cost tears a piece out of it, and the card turns over to say Net profit.
 *  0.0 words: What did you actually keep?
 *  2.1 Revenue ₹16,349. Four costs break out of the bar and stack underneath; the number falls with each one.
 *  7.2 Revenue turns over to Net profit, ₹3,562, green.
 *  8.6 words: Not sales. What you kept.
 * 10.3 the Profit & costs screen: the trend line draws to 18 Sept, and that day's figures step off the chart.
 */
import { film, show } from '../kit';
import { silk, box, text, icon, INK, VIOLET, BODY, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../studio';
import { REVENUE, NET, COSTS, BLUE, ORANGE, GREEN, GREEN_INK, money, curve } from './profit/parts.mjs';

const K1 = 0.00245, W = 600, H = 292, CUT = [3.55, 4.45, 5.15, 5.85], TURN = 6.9, W2 = 8.6, DASH = 10.3, DAY = 11.75;
const LEFT = COSTS.reduce((a, [, v]) => [...a, a[a.length - 1] - v], [REVENUE]);
const DAYS = [[900, 200], [1010, 225], [1140, 265], [1020, 245], [1120, 235], [1260, 280], [1130, 260], [1280, 310], [1400, 290], [1260, 280], [1390, 320], [1500, 360], [1380, 290], [1500, 330]];

export default film({
  tone: 'emerald', dur: 14, start: 0.95, still: 7.9, bloom: 1, fov: 24, room: silk('emerald'),
  words: [{ at: 0, to: 2.15, lines: ['What did you', 'actually keep?'] }, { at: W2, to: DASH, lines: ['Not sales.', 'What you kept.'] }],
  cam: [
    [0, { yaw: 0.36, pitch: 0.12, dist: 2.7, at: [0.02, 0.36, 0], open: 0.032, roll: 0.02 }],
    [2.7, { yaw: -0.24, pitch: 0.12, dist: 3.15, at: [0.02, 0.12, 0.05], open: 0.03, roll: -0.02 }, 1.9],
    [4.9, { yaw: 0.14, pitch: 0.06, dist: 4.0, at: [0, 0, 0], open: 0.022 }, 1.7],
    [6.7, { yaw: -0.1, pitch: 0.04, dist: 3.75, at: [0, 0.05, 0], open: 0.026 }, 1.5],
    [W2, { yaw: -0.4, pitch: 0.16, dist: 3.0, at: [-0.1, -0.1, 0], open: 0.034, roll: -0.03 }, 0.1],
    [DASH, { yaw: 0.2, pitch: 0.08, dist: 3.95, at: [0, 0, 0], open: 0.024, roll: 0.01 }, 2.0],
  ],
  build(s) {
    const st = s.studio, BW = W - 72;
    const left = (t) => COSTS.reduce((a, [, v], i) => a - v * prog(t, CUT[i], CUT[i] + 0.65), REVENUE), kept = (t) => prog(t, TURN + 0.1, TURN + 0.6);
    const card = st.panel({ w: W, h: H, r: 38, k: K1, d: 0.055, res: 3, base: (c, t) => {
      const k = kept(t), n = left(t);
      text(c, money(Math.round(n)), 34, 186, 98, { w: 660, track: -0.055, fill: k > 0.5 ? GREEN_INK : INK });
      box(c, 36, 224, BW, 34, 12, '#f0eef4');
      COSTS.forEach(([, v], i) => { const o = prog(t, CUT[i] - 0.15, CUT[i]) * (1 - prog(t, CUT[i], CUT[i] + 0.15)); if (o > 0) { c.globalAlpha = o; box(c, 36 + (BW * LEFT[i + 1]) / REVENUE - 2, 224, Math.max(6, (BW * v) / REVENUE) + 2, 34, 6, ORANGE); c.globalAlpha = 1; } });
      const w = (BW * n) / REVENUE; box(c, 36, 224, w, 34, 12, BLUE); if (k > 0) { c.globalAlpha = k; box(c, 36, 224, w, 34, 12, GREEN); c.globalAlpha = 1; }
    }, parts: {
      name: { x: 34, y: 34, w: 178, h: 54, r: 27, z: 0.1, d: 0.028, bg: '#ebebff', draw: (c) => text(c, 'Revenue', 89, 37, 28, { w: 640, align: 'center', fill: '#4338ca' }), back: (c) => { box(c, 0, 0, 178, 54, 0, GREEN); text(c, 'Net profit', 89, 37, 28, { w: 640, align: 'center', fill: '#fff' }); } },
    } });
    const strips = COSTS.map(([name, v, ic]) => st.piece({ w: W, h: 72, r: 22, k: K1, d: 0.03, res: 3, draw: (c) => {
      box(c, 14, 13, 46, 46, 14, '#fff0e4'); icon(c, ic, 25, 24, 24, ORANGE, 2.3); text(c, name, 76, 46, 27, { w: 560, track: -0.025 }); text(c, `−${money(v)}`, W - 26, 47, 30, { w: 640, align: 'right', fill: '#c2500a', track: -0.03 });
    } }));
    const spill = st.halo({ size: 3.4, color: '#2fe594' });

    // ---- the screen
    const DW = 660, DH = 580, K2 = 0.0026, px = (i) => 40 + i * 44.6, y1 = (v) => 500 - v * 0.17, at = (t) => prog(t, DASH + 0.35, DAY + 0.15, E.move) * 11;
    const dash = st.panel({ w: DW, h: DH, r: 38, k: K2, res: 3, base: (c, t) => {
      text(c, 'Profit & costs', 36, 68, 36, { w: 640, track: -0.04, fill: VIOLET });
      text(c, 'Net profit', 36, 116, 23, { fill: BODY }); text(c, 'Revenue', 390, 116, 23, { fill: BODY }); text(c, money(REVENUE), 390, 186, 42, { w: 560, track: -0.04 });
      c.fillStyle = HAIR; for (const v of [0, 500, 1000, 1500]) c.fillRect(40, y1(v), 580, 1.5);
      const n = at(t); c.save(); c.beginPath(); c.rect(0, 200, px(n) + 2, 400); c.clip(); c.lineCap = c.lineJoin = 'round';
      const net = DAYS.map(([, b], i) => [px(i), y1(b)]); curve(c, net); c.lineTo(px(13), y1(0)); c.lineTo(px(0), y1(0)); c.fillStyle = 'rgba(15,176,124,.16)'; c.fill();
      curve(c, DAYS.map(([a], i) => [px(i), y1(a)])); c.strokeStyle = BLUE; c.lineWidth = 5; c.stroke(); curve(c, net); c.strokeStyle = GREEN; c.lineWidth = 7; c.stroke(); c.restore();
      const i = Math.floor(n), q = n - i, u = q * q * (3 - 2 * q), yy = (j) => lerp(DAYS[i][j], DAYS[Math.min(13, i + 1)][j], u);
      if (n > 10.9) { c.globalAlpha = clamp((n - 10.9) * 10); c.fillStyle = '#b9b2c6'; c.fillRect(px(11) - 1, 214, 2, 286); c.globalAlpha = 1; }
      if (n > 0.01) for (const [j, col] of [[0, BLUE], [1, GREEN]]) { c.beginPath(); c.arc(px(n), y1(yy(j)), 11, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = col; c.lineWidth = 6; c.stroke(); }
      text(c, '7 Sept', 40, 540, 21, { fill: MUTE }); text(c, '18 Sept', px(11), 540, 21, { fill: n > 10.9 ? INK : MUTE, align: 'center', w: 560 });
    }, parts: {
      net: { x: 30, y: 136, w: 300, h: 74, r: 22, z: 0.12, d: 0.03, bg: '#e6f8ef', draw: (c) => { text(c, money(NET), 18, 54, 48, { w: 660, track: -0.045, fill: GREEN_INK }); text(c, '21.8%', 282, 50, 26, { w: 600, align: 'right', fill: GREEN_INK }); } },
    } });
    const tip = st.piece({ w: 270, h: 146, r: 26, k: K2, d: 0.03, res: 3.2, parent: dash, draw: (c) => {
      text(c, '18 Sept', 24, 42, 22, { fill: MUTE }); [['Revenue', '₹1,500', BLUE], ['Net profit', '₹360', GREEN]].forEach(([n, v, col], i) => { const y = 84 + i * 40; c.beginPath(); c.arc(32, y - 8, 7, 0, 7); c.fillStyle = col; c.fill(); text(c, n, 50, y, 24, { fill: BODY }); text(c, v, 248, y, 25, { w: 640, align: 'right', fill: i === 1 ? GREEN_INK : INK }); });
    } });

    return (t, wave) => {
      const inn = show(t, 2.1, W2, { dur: 1.35, bounce: 0.05, leave: 0.75 }), low = 1 - clamp(inn), jolt = CUT.reduce((a, c) => a + (t > c ? Math.exp(-(t - c) * 7) : 0), 0), CY = 0.4;
      const flip = spring(t, TURN, 0.95, 0.18);
      s.put(card, { y: CY + low * 0.6 - 0.012 * jolt, z: 0.1 - low * 0.5, rx: low * 0.7 - 0.05 * jolt, ry: 0.012 * wave(2), s: t > 2.1 ? inn : 0 });
      card.open(0.7); card.part.name.rotation.x = Math.PI * flip; card.part.name.position.z += 0.24 * Math.sin(prog(t, TURN, TURN + 0.8, E.linear) * Math.PI);
      strips.forEach((m, i) => { // each strip starts as the slice of the bar it was cut from
        const k = spring(t, CUT[i], 0.95, 0.1), kk = clamp(k), x0 = (36 + (BW * (LEFT[i] + LEFT[i + 1])) / 2 / REVENUE - W / 2) * K1, y0 = CY + (H / 2 - 241) * K1, out = prog(t, TURN + 0.05 + (3 - i) * 0.07, TURN + 0.75 + (3 - i) * 0.07, E.move);
        s.put(m, { x: lerp(x0, 0, k), y: lerp(y0, -0.105 - i * 0.196, k) + (0.02 + i * 0.012) * out, z: lerp(0.16, 0.05, k) + 0.42 * Math.sin(kk * Math.PI) - 0.35 * out, rx: (1 - kk) * -1.2, rz: 0.1 * Math.sin(kk * Math.PI), s: t > CUT[i] && t < W2 ? lerp(0.12, 1, k) * (1 - 0.14 * out) * inn : 0 });
      });
      spill.position.set(0, 0.35, -0.75); spill.set(0.5 * kept(t) * (1 - prog(t, W2 - 0.6, W2, E.move)));

      const d = show(t, DASH - 0.05, 13.95, { dur: 1.3, bounce: 0.04, leave: 0.6 }), dl = 1 - clamp(d);
      s.put(dash, { y: -dl * 0.6, z: -dl * 0.5, rx: -dl * 0.6, ry: 0.01 * wave(1), s: t > DASH - 0.1 ? d : 0 }); dash.open(0.8);
      const p = spring(t, DAY + 0.1, 0.95, 0.14), pt = dash.at(px(11), y1(840));
      s.put(tip, { x: lerp(pt[0], pt[0] - 0.37, p), y: lerp(pt[1], pt[1] - 0.02, p), z: lerp(0.04, 0.16, p), ry: 0.12 * (1 - clamp(p)), s: t > DAY + 0.1 ? lerp(0.1, 0.84, p) : 0 });
    };
  },
});
