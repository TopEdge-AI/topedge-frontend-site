/**
 * Welcome popup, 8 s. One popup, three layouts. The white sheet slides across the shirt photo: over the foot, to the side,
 * into a card on a full background, and the brand colour changes with each. Headline, number and button re-seat themselves.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, INK, MUTE, HAIR, clamp, lerp, prog, E } from '../../studio';
import { image, number, shopBrand } from './parts.mjs';

const K = 0.0027, W = 660, H = 470, A = 1.55, B = 3.85, C = 6.3, D = 0.85;
const LAY = [ // sheet, headline, number, button: x y (centre) in popup points; sheet has w h
  { sheet: [330, 326, 660, 290], head: [330, 246], num: [190, 356], go: [476, 356], col: [124, 58, 237] },
  { sheet: [482, 235, 356, 470], head: [482, 128], num: [482, 268], go: [482, 366], col: [15, 138, 104] },
  { sheet: [330, 240, 372, 380], head: [330, 144], num: [330, 278], go: [330, 372], col: [214, 74, 45] },
];
const NAMES = ['Standard', 'Side image', 'Background'];
export default film({
  tone: 'violet', dur: 8, start: 0.4, still: 3.2, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: -0.22, pitch: 0.08, dist: 4.1, at: [0, 0, 0], open: 0.024, roll: -0.012 }],
    [1.2, { yaw: 0.24, pitch: 0.06, dist: 3.85, at: [0, 0.02, 0.05], open: 0.026, roll: 0.014 }, 2.2],
    [3.6, { yaw: -0.05, pitch: 0.04, dist: 3.8, at: [0, 0.02, 0.05], open: 0.024 }, 2.0],
    [6.0, { yaw: -0.22, pitch: 0.08, dist: 4.1, at: [0, 0, 0], open: 0.024, roll: -0.012 }, 1.9],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    const mix = (t, get) => { const a = prog(t, A, A + D, E.move), b = prog(t, B, B + D, E.move), c = prog(t, C, C + D, E.move); return lerp(lerp(lerp(get(LAY[0]), get(LAY[1]), a), get(LAY[2]), b), get(LAY[0]), c); };
    const at = (t) => prog(t, A - 0.25, A) - prog(t, B - 0.25, B) >= 0.5 ? 1 : t >= B - 0.12 && t < C - 0.12 ? 2 : 0;
    const col = (t) => `rgb(${[0, 1, 2].map((i) => Math.round(mix(t, (l) => l.col[i]))).join(',')})`;
    const g = new s.Group(); s.stage.add(g);
    const photo = st.piece({ w: W, h: H, r: 42, k: K, d: 0.05, parent: g, draw: (c, t) => { const x = mix(t, (l) => (l === LAY[1] ? 152 : 330)), y = mix(t, (l) => (l === LAY[0] ? 96 : l === LAY[1] ? 235 : 235)), z = mix(t, (l) => (l === LAY[1] ? 460 : l === LAY[0] ? 660 : 660)); const h = z * art.photo.height / art.photo.width; c.fillStyle = '#e4ddd6'; c.fillRect(0, 0, W, H); c.save(); c.filter = 'none'; c.drawImage(art.photo, x - z / 2, y - h * 0.48, z, h); c.restore(); } });
    st.shade({ w: W * K, h: H * K, r: 0.11, o: 0.5, parent: g });
    const sheet = st.piece({ w: 660, h: 660, r: 0.01, k: K, d: 0.03, parent: g, draw: () => {} }); sheet.visible = false;
    // the sheet keeps its corners: a real canvas-drawn plate, redrawn at each size
    const plate = st.decal({ w: W, h: H, k: K, res: 2.4, parent: g, draw: (c, t) => { const [x, y, w, h] = [0, 1, 2, 3].map((i) => mix(t, (l) => l.sheet[i])); const card = prog(t, B, B + D) * (1 - prog(t, C, C + D));
      c.save(); c.beginPath(); c.roundRect(1, 1, W - 2, H - 2, 40); c.clip(); c.shadowColor = 'rgba(30,14,60,.35)'; c.shadowBlur = 26 * 2; c.shadowOffsetY = 8; c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 34 * Math.max(card, 0.0)); c.fill(); c.restore(); } });
    const head = st.decal({ w: 400, h: 130, k: K, res: 3, parent: g, draw: (c) => { shopBrand(c, 200, 26, 18, 'center', MUTE); text(c, 'Get 10% off', 200, 82, 54, { w: 690, align: 'center', track: -0.045 }); text(c, 'your first order', 200, 118, 28, { align: 'center', fill: '#5d5868' }); } });
    const num = st.piece({ w: 300, h: 80, r: 22, k: K, d: 0.024, parent: g, draw: (c) => number(c, 300, 80, 11, 0, 28) });
    const go = st.piece({ w: 300, h: 80, r: 40, k: K, d: 0.032, bg: '#ffffff', parent: g, draw: (c, t) => { c.fillStyle = col(t); c.fillRect(0, 0, 300, 80); text(c, 'Get my code', 150, 51, 30, { w: 640, align: 'center', fill: '#fff' }); } });
    const TW = 218, tabs = st.panel({ w: 690, h: 92, r: 46, k: K, d: 0.04, base: (c) => box(c, 0, 0, 690, 92, 0, '#ffffff'), parts: Object.fromEntries(NAMES.map((n, i) => [`t${i}`, { x: 14 + i * 222, y: 12, w: TW, h: 68, r: 34, z: 0.05, draw: (c, t) => { const on = at(t) === i; c.fillStyle = on ? col(t) : '#fff'; c.fillRect(0, 0, TW, 68); text(c, n, TW / 2, 45, 28, { w: 600, align: 'center', fill: on ? '#fff' : '#5d5868', track: -0.03 }); } }])) });
    const f = s.finger({ size: 0.12, parent: tabs });
    return (t, wave) => {
      s.put(g, { y: 0.13 + 0.006 * wave(1) }); s.put(tabs, { y: -0.66, z: 0.12 }); tabs.open(0.4);
      const hop = [A, B, C].reduce((m, a) => m + Math.sin(prog(t, a, a + D, E.linear) * Math.PI), 0), P = (m, key, z, lag = 0) => { const x = mix(t - lag, (l) => l[key][0]), y = mix(t - lag, (l) => l[key][1]); m.position.set((x - W / 2) * K, (H / 2 - y) * K, z); };
      plate.position.set(0, 0, 0.03); P(head, 'head', 0.05 + 0.1 * hop); P(num, 'num', 0.09 + 0.22 * hop, 0.05); P(go, 'go', 0.13 + 0.32 * hop, 0.09);
      num.rotation.y = 0.25 * Math.sin(hop * 1.2) * 0.4; go.rotation.y = -0.2 * Math.sin(hop * 1.2) * 0.4;
      const taps = [A - 0.12, B - 0.12, C - 0.12], i = t < 2.2 ? 0 : t < 4.6 ? 1 : 2, h = clamp(show(t, taps[i] - 0.7, taps[i] + 0.4, { bounce: 0, dur: 0.55 })), pos = tabs.at(14 + [1, 2, 0][i] * 222 + TW / 2 + 40, 52);
      f.set(pos[0] + (1 - h) * 0.25, pos[1] - (1 - h) * 0.2, 0.07, tapAt(t, taps[i]), h);
    };
  },
});
