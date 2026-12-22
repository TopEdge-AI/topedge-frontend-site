/**
 * Playbooks, 8 s. The real "Browse playbooks" window with its four ready journeys. One tap on Cart recovery:
 * the card comes forward and unfolds, hinge by hinge, into the three messages already written inside it. Then it folds shut.
 */
import { film, show, tapAt, tag } from '../../kit';
import { silk, text, icon, box, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { glyph, rim, LILAC, DEEP, GREENBG, GREENFG } from './parts.mjs';

const K = 0.0028, W = 520, H = 112, TAP = 1.5, OUT = 1.75, SHUT = 6.2;
const CARDS = [['shopping-cart', 'Cart recovery', '25m → 4h → 36h', 1], ['package', 'Order placed', 'Order status confirmation', 1], ['check-circle', 'COD confirmation', 'Confirm → split → cancel', 0], ['truck', 'Order shipped', 'Order status when it ships', 0]];
const MSG = [['After 25m', 'cart_recovery_1'], ['4h later', 'cart_recovery_2'], ['36h later', 'cart_recovery_3']];
export default film({
  tone: 'violet', dur: 8, start: 0.1, still: 4.6, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: 0.24, pitch: 0.1, dist: 4.25, at: [0, 0, 0], open: 0.024, roll: 0.015 }],
    [0.5, { yaw: 0.05, pitch: 0.08, dist: 3.5, at: [0, 0.16, 0.05], open: 0.03 }, 1.5],
    [2.1, { yaw: -0.3, pitch: 0.06, dist: 4.1, at: [0, -0.01, 0.3], open: 0.028, roll: -0.02 }, 1.9],
    [4.2, { yaw: -0.16, pitch: 0.04, dist: 3.8, at: [0, -0.02, 0.35], open: 0.024, roll: -0.01 }, 2],
    [6.3, { yaw: 0.24, pitch: 0.1, dist: 4.25, at: [0, 0, 0], open: 0.024, roll: 0.015 }, 1.6],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    const paint = ([ic, name, sub, pop], i) => (c, t) => {
      rim(c, W, H, 26, i ? 0 : tapAt(t, TAP) + 0.75 * prog(t, TAP, TAP + 0.2) * (1 - prog(t, SHUT + 0.6, SHUT + 1)));
      c.beginPath(); c.arc(58, 56, 34, 0, 7); c.fillStyle = LILAC; c.fill(); icon(c, ic, 42, 40, 32, '#7c3aed', 2);
      text(c, name, 110, 50, 28, { w: 640, track: -0.03 }); text(c, sub, 110, 83, 22, { fill: '#5f5a69' });
      if (pop) tag(c, 'Popular', W - 60, 24, { size: 17, bg: LILAC, fg: DEEP, align: 'right' }); icon(c, 'chevron-right', W - 48, 44, 26, '#9d8fc4', 2);
    };
    const p = st.panel({ w: 600, h: 640, r: 40, k: K, d: 0.05, base: (c) => {
      c.beginPath(); c.arc(76, 62, 32, 0, 7); c.fillStyle = LILAC; c.fill(); icon(c, 'book-open', 60, 46, 32, '#7c3aed', 2);
      text(c, 'Browse playbooks', 126, 60, 31, { w: 650, track: -0.035 }); text(c, 'Pick a template for your store', 126, 91, 21, { fill: MUTE });
      c.fillStyle = HAIR; c.fillRect(0, 124, 600, 2);
    }, parts: Object.fromEntries(CARDS.slice(1).map((d, i) => ['c' + i, { x: 40, y: 146 + (i + 1) * 121, w: W, h: H, r: 26, z: 0.12, draw: paint(d, i + 1) }])) });
    const card = st.piece({ w: W, h: H, r: 26, k: K, d: 0.026, draw: paint(CARDS[0], 0) });
    // three leaves, each hinged on the bottom edge of the one above
    let parent = card; const HH = H * K;
    const hinge = MSG.map(([when, name], i) => {
      const g = new s.Group(); g.position.y = -HH / 2 - (i ? 0.012 : 0.02); g.position.z = i ? 0 : -0.026; parent.add(g);
      const leaf = st.piece({ w: W, h: H, r: 26, k: K, d: 0.022, parent: g, draw: (c, t) => {
        const on = prog(t, OUT + 1.0 + i * 0.5, OUT + 1.4 + i * 0.5) * (1 - prog(t, SHUT, SHUT + 0.3)); rim(c, W, H, 26, on, '#25b06a');
        glyph(c, '', 24, 22, 68, { art: art.whatsapp, bg: GREENBG }); text(c, `Message ${i + 1}`, 112, 50, 28, { w: 640, track: -0.03 }); text(c, name, 112, 83, 22, { fill: '#5f5a69' });
        tag(c, when, W - 24, 35, { size: 21.5, bg: LILAC, fg: DEEP, align: 'right' });
      } });
      leaf.position.y = -HH / 2; parent = leaf; return g;
    });
    const f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const out = prog(t, OUT, OUT + 1, E.move) * (1 - prog(t, SHUT + 0.45, SHUT + 1.35, E.move)), press = tapAt(t, TAP);
      s.put(p, { y: 0.005 * wave(1) + 2.3 * out, z: -0.35 * out, rx: 0.5 * out });
      p.open(0.35 + 0.3 * (1 - spring(t, 0.05, 1.2, 0.08)) * 0);
      const h = p.at(300, 146 + H / 2);
      s.put(card, { y: lerp(h[1] * 1.03, 0.58, out), z: lerp(0.09 + h[2], 0.42, out) - 0.04 * press, rx: 0.02 * wave(1), s: 1 + 0.02 * out });
      hinge.forEach((g, i) => { const k = spring(t, OUT + 0.55 + i * 0.4, 0.95, 0.14) * (1 - prog(t, SHUT + (2 - i) * 0.14, SHUT + 0.5 + (2 - i) * 0.14, E.move)); g.visible = k > 0.01; g.rotation.x = Math.PI * 0.985 * (1 - k); });
      const seen = show(t, 0.55, 2.2, { bounce: 0, dur: 0.55 });
      f.set(0.2 + (1 - clamp(seen)) * 0.4, h[1] - 0.02 - (1 - clamp(seen)) * 0.3, card.position.z + 0.02, press, clamp(seen));
    };
  },
});
