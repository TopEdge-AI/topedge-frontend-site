/**
 * Catalog and QR, 8 s. "Import from Meta or Shopify, refresh after catalog changes, and download a wa.me QR."
 * One tap on Shopify fills the empty shelf with the real product. The whole card then turns over: the same shop is now
 * a QR on its back. PNG is tapped and the code comes off the card as a print, towards you.
 */
import { film, tapAt, image, show } from '../../kit';
import { silk, box, text, icon, INK, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { tw, violet, tick, qr, lift } from './parts.mjs';

const PK = 0.00262, W = 560, H = 640, TAP = 0.95, IN = 1.25, TURN = 2.95, PNG = 4.65, OFF = 4.85, HOME = 6.75;
export default film({
  tone: 'emerald', dur: 8, start: 2.3, still: 5.8, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: -0.28, pitch: 0.12, dist: 3.9, at: [0, 0.12, 0], open: 0.026, roll: -0.02 }],
    [1.1, { yaw: 0.1, pitch: 0.04, dist: 3.8, at: [0, -0.05, 0], open: 0.024 }, 1.6],
    [2.8, { yaw: 0.24, pitch: 0.06, dist: 4.45, at: [0, 0, 0], open: 0.02, roll: 0.012 }, 1.5],
    [4.7, { yaw: -0.12, pitch: 0.04, dist: 4.3, at: [0, 0.02, 0.1], open: 0.026 }, 1.6],
    [6.6, { yaw: -0.28, pitch: 0.12, dist: 3.9, at: [0, 0.12, 0], open: 0.026, roll: -0.02 }, 1.35],
  ],
  build(s) {
    const st = s.studio, { art } = s, reset = (t) => 1 - prog(t, 7.0, 7.6, E.move);
    const flipper = new s.Group(); s.stage.add(flipper);
    const src = (logo, name) => (c, t) => {
      const on = logo === 'shopify' ? prog(t, TAP, TAP + 0.2) * reset(t) : 0, w = 242;
      box(c, 0, 0, w, 96, 0, '#fff'); c.strokeStyle = on > 0.5 ? OK : HAIR; c.lineWidth = on > 0.5 ? 5 : 2.5; c.beginPath(); c.roundRect(2, 2, w - 4, 92, 24); c.stroke();
      c.drawImage(art[logo], 28, 26, 44, 44); text(c, name, 88, 59, 30, { w: 620, track: -0.03 });
    };
    const a = st.panel({ w: W, h: H, r: 40, k: PK, parent: flipper, base: (c, t) => {
      text(c, 'WhatsApp shop', 32, 72, 35, { w: 620, track: -0.04 }); text(c, 'Import from', 32, 122, 24, { fill: MUTE });
      box(c, 28, 264, W - 56, 348, 30, '#f6f4fa'); c.setLineDash([11, 10]); c.strokeStyle = '#c9bfe6'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(30, 266, W - 60, 344, 28); c.stroke(); c.setLineDash([]);
      const k = 1 - prog(t, IN - 0.1, IN + 0.2) * reset(t); c.globalAlpha = k; icon(c, 'shopping-bag', W / 2 - 28, 390, 56, '#b3a7d4', 1.8); text(c, 'No products yet', W / 2, 488, 26, { w: 520, align: 'center', fill: '#8d82ab' }); c.globalAlpha = 1;
    }, parts: {
      meta: { x: 28, y: 142, w: 242, h: 96, r: 26, z: 0.09, d: 0.026, draw: src('meta', 'Meta') },
      shop: { x: 290, y: 142, w: 242, h: 96, r: 26, z: 0.14, d: 0.026, draw: src('shopify', 'Shopify') },
    } });
    const item = st.piece({ w: W - 56, h: 348, r: 30, k: PK, d: 0.028, res: 3, parent: a, draw: (c, t) => {
      image(c, art.photo, 0, 0, W - 56, 240, 0, 0.13);
      text(c, 'Sky Linen Shirt', 26, 288, 31, { w: 620, track: -0.03 }); text(c, 'Size M', 26, 322, 23, { fill: MUTE }); text(c, '₹2,419', W - 82, 306, 35, { w: 650, align: 'right', track: -0.035 });
    } });
    const iy = (H / 2 - 264 - 174) * PK;

    const back = new s.Group(); back.rotation.y = Math.PI; back.position.z = -0.075; flipper.add(back);
    const Q = 330;
    const b = st.panel({ w: W, h: H, r: 40, k: PK, parent: back, base: (c) => {
      text(c, 'Packaging insert', 32, 72, 35, { w: 620, track: -0.04 }); box(c, W - 116, 38, 86, 46, 23, '#def5e8'); c.beginPath(); c.arc(W - 96, 61, 5.5, 0, 7); c.fillStyle = OK; c.fill(); text(c, 'Live', W - 82, 69, 23, { w: 620, fill: '#0b7040' });
      box(c, (W - Q) / 2 - 24, 116, Q + 48, Q + 48, 34, '#f6f4fa'); c.setLineDash([11, 10]); c.strokeStyle = '#c9bfe6'; c.lineWidth = 2.5; c.beginPath(); c.roundRect((W - Q) / 2 - 22, 118, Q + 44, Q + 44, 32); c.stroke(); c.setLineDash([]);
    }, parts: {
      png: { x: 28, y: 524, w: W - 56, h: 88, r: 44, z: 0.09, d: 0.034, bg: '#7430e8', draw: (c, t) => {
        const w = W - 56, ok = prog(t, PNG + 0.05, PNG + 0.4) * reset(t); violet(c, w, 88);
        if (ok > 0) { c.fillStyle = '#16a45c'; c.beginPath(); c.arc(w / 2, 44, ok * 300, 0, 7); c.fill(); }
        c.globalAlpha = 1 - ok; icon(c, 'download', w / 2 - 112, 26, 36, '#fff', 2.4); text(c, 'Download PNG', w / 2 - 62, 55, 31, { w: 620, fill: '#fff', track: -0.025 }); c.globalAlpha = 1;
        if (ok > 0) { c.globalAlpha = ok; tick(c, w / 2, 46, 1.35, prog(t, PNG + 0.15, PNG + 0.5)); c.globalAlpha = 1; }
      } },
    } });
    const print = st.piece({ w: Q + 24, h: Q + 24, r: 26, k: PK, d: 0.022, res: 3, parent: b, draw: (c) => qr(c, 26, 26, Q - 28), });
    const py = (H / 2 - 116 - Q / 2 - 24) * PK, badge = st.piece({ w: 84, h: 84, r: 26, k: PK, d: 0.03, parent: print, draw: (c) => c.drawImage(art.whatsapp, 13, 13, 58, 58) });
    const f = s.finger({ size: 0.13 }), glow = st.halo({ size: 3.8, color: '#2ff09a' });

    return (t, wave) => {
      const turn = spring(t, TURN, 1.35, 0.1) * Math.PI + prog(t, HOME, HOME + 1.0, E.move) * Math.PI;
      const mid = Math.abs(Math.sin(turn));
      s.put(flipper, { y: 0.006 * wave(1), z: 0.05 + 0.3 * mid, ry: turn });
      const p1 = tapAt(t, TAP), p2 = tapAt(t, PNG);
      lift(a, 1, { shop: -0.1 * p1 }); lift(b, 1, { png: -0.06 * p2 });
      const i = spring(t, IN, 1.0, 0.14); // the product swings up out of the shelf
      item.visible = i > 0.004 && (t < 7.25); item.position.set(0, iy - (1 - i) * 0.5, 0.05 + 0.3 * (1 - clamp(i))); item.rotation.x = (1 - i) * -1.35; item.scale.setScalar(lerp(0.75, 1, clamp(i)));
      const o = spring(t, OFF, 1.1, 0.14) * (1 - prog(t, HOME - 0.35, HOME + 0.3, E.move));
      print.position.set(0, py - 0.12 * o, 0.04 + 0.62 * o); print.rotation.set(-0.04 * o, 0.1 * o, -0.05 * o); print.scale.setScalar(1 + 0.1 * o); badge.position.z = 0.024 + 0.03 * o;
      glow.position.set(0, 0, -0.8); glow.set(0.42 * prog(t, PNG, PNG + 0.4) * (1 - prog(t, HOME - 0.4, HOME + 0.3)));
      const s1 = show(t, 0.25, 1.5, { bounce: 0, dur: 0.6 }), s2 = show(t, 4.05, 5.25, { bounce: 0, dur: 0.6 }), k = t < 2.5 ? s1 : s2;
      const at = t < 2.5 ? [0.42, 0.29] : [0.18, -0.66];
      f.set(at[0] + (1 - clamp(k)) * 0.35, at[1] - (1 - clamp(k)) * 0.35, t < 2.5 ? 0.25 : 0.24, Math.max(p1, p2), clamp(k));
    };
  },
});
