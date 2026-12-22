/**
 * Shopify tools, 8 s. In the Modify order step a switch is turned on. That very row lifts out, turns over,
 * and its back is Priya's live order, where the address changes before your eyes and lands back in Shopify.
 */
import { film, show, tapAt } from '../../kit';
import { silk, caret, box, text, icon, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { toggle, tick, tag, HAIR } from './parts.mjs';

const TAP = 1.35, TURN = 2.05, WIPE = 3.2, TYPE = 3.55, SAVE = 4.6, BACK = 6.7, OLD = 'Kothrud, Pune', NEW = 'Baner, Pune';
export default film({
  tone: 'emerald', dur: 8, start: 0.3, still: 5.4, bloom: 1, fov: 24, room: silk('emerald'),
  cam: [
    [0, { yaw: 0.26, pitch: 0.1, dist: 4.1, at: [0, 0.02, 0.05], open: 0.026, roll: 0.015 }],
    [0.4, { yaw: 0.34, pitch: 0.02, dist: 3.3, at: [0.08, -0.16, 0.1], open: 0.034, roll: 0.02 }, 1.3],
    [2.0, { yaw: -0.12, pitch: 0.05, dist: 3.75, at: [0, -0.06, 0.4], open: 0.034 }, 1.5],
    [6.5, { yaw: 0.26, pitch: 0.1, dist: 4.1, at: [0, 0.02, 0.05], open: 0.026, roll: 0.015 }, 1.5],
  ],
  build(s) {
    const { art } = s, st = s.studio, W = 560, H = 560, RW = 504, RH = 132, back = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move);
    const on = (t) => prog(t, TAP, TAP + 0.25, E.move) * back(t), saved = (t) => prog(t, SAVE, SAVE + 0.4);
    const row = (ic, name, sub, k) => (c, t) => { c.strokeStyle = HAIR; c.lineWidth = 2.5; c.beginPath(); c.roundRect(2, 2, RW - 4, RH - 4, 24); c.stroke();
      box(c, 22, 35, 62, 62, 19, '#f2ecff'); icon(c, ic, 38, 51, 30, VIOLET, 2.1); text(c, name, 104, 61, 28, { w: 620, track: -0.03 }); text(c, sub, 104, 93, 22, { fill: MUTE }); toggle(c, RW - 106, 43, k(t)); };
    const p = st.panel({ w: W, h: H, r: 40, k: 0.00285, d: 0.055, base: (c) => { box(c, 28, 26, 60, 60, 19, '#e4f7ed'); icon(c, 'pencil', 44, 42, 28, OK, 2.2); text(c, 'Modify order', 106, 67, 34, { w: 650, track: -0.035 }); }, parts: {
      a: { x: 28, y: 108, w: RW, h: RH, r: 26, z: 0.1, draw: row('package-search', 'Fetch orders', 'Unfulfilled only', () => 1) },
      b: { x: 28, y: 252, w: RW, h: RH, r: 26, z: 0.15, draw: row('package-x', 'Cancel order', 'Before it ships', () => 1) },
      c: { x: 28, y: 396, w: RW, h: RH, r: 26, z: 0.24, d: 0.026, draw: row('map-pin', 'Change address', 'Shopper confirms in chat', on) },
    } });
    // the row's other side: the order in Shopify
    const O = 480, OH = 330;
    const card = st.piece({ w: O, h: OH, r: 34, k: 0.00285, d: 0.03, draw: (c, t) => {
      c.drawImage(art.shopify, 28, 26, 56, 56); text(c, 'Order #1042', 102, 65, 32, { w: 650, track: -0.035 });
      const ok = saved(t); tag(c, 'Unfulfilled', O - 28, 34, { size: 19, align: 'right', bg: '#f1eff5', fg: '#5d5868' });
      c.fillStyle = HAIR; c.fillRect(28, 104, O - 56, 2); text(c, 'Shipping address', 30, 146, 23, { fill: MUTE });
      box(c, 28, 162, O - 56, 88, 22, ok > 0.5 ? '#effbf4' : '#fff', ok > 0.5 ? OK : VIOLET, 3.5); icon(c, 'map-pin', 48, 189, 32, ok > 0.5 ? OK : VIOLET, 2.1);
      const n = Math.round(clamp((t - TYPE) / 0.8) * NEW.length), keep = Math.ceil(OLD.length * (1 - prog(t, WIPE, TYPE - 0.03, E.linear))), str = t < TYPE ? OLD.slice(0, keep) : NEW.slice(0, n);
      text(c, str, 96, 218, 36, { w: 620, track: -0.03 }); if (t > WIPE - 0.4 && t < SAVE) caret(c, 100 + c.measureText(str).width, 186, 42, t);
      if (ok > 0) { c.globalAlpha = ok; c.beginPath(); c.arc(43, 289, 15, 0, 7); c.fillStyle = OK; c.fill(); tick(c, 43, 289, 0.5, ok); text(c, 'Updated in Shopify', 70, 298, 25, { w: 600, fill: '#0c7a45' }); c.globalAlpha = 1; } else text(c, 'Priya Sharma', 30, 298, 25, { fill: MUTE });
    }, back: (c) => box(c, 0, 0, O, OH, 0, '#f7f4ff') });
    st.shade({ w: O * 0.00285, h: OH * 0.00285, r: 0.09, o: 0.5, parent: card });
    const spill = st.halo({ size: 4.4, color: '#2df09a' }), f = s.finger({ size: 0.13, parent: p });
    return (t, wave) => {
      const turn = spring(t, TURN, 1.15, 0.08) * back(t), q = clamp(turn), press = tapAt(t, TAP);
      s.put(p, { y: 0.01 * wave(1), z: -0.45 * q, rx: -0.16 * q, s: 1 }); p.open(0.45 + 0.2 * q, { c: -0.04 * press });
      const m = p.part.c; m.visible = q < 0.5; m.rotation.x = Math.PI * q; m.position.z += Math.sin(q * Math.PI) * 0.5;
      s.put(card, { x: 0, y: lerp(-0.58, -0.08, q), z: 0.12 + 0.4 * q + Math.sin(q * Math.PI) * 0.16, rx: -Math.PI * (1 - turn) + 0.01, s: q >= 0.5 ? lerp(0.92, 1, q) : 0 });
      spill.position.set(0, -0.2, -0.75); spill.set(0.95 * saved(t) * back(t));
      const seen = show(t, 0.45, 1.95, { bounce: 0, dur: 0.6 }), at = p.at(28 + RW - 65, 396 + 66);
      f.set(at[0] + (1 - clamp(seen)) * 0.3, at[1] - (1 - clamp(seen)) * 0.3, 0.2, press, clamp(seen));
    };
  },
});
