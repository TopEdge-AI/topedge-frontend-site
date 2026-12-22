/**
 * Opt-in tools, 14 s. A shopper says yes on the storefront, and that yes becomes a record.
 *  0.0 words: Turn a visit into a yes.
 *  2.2 Urban Thread on a phone. The welcome popup lifts off the glass: number typed, box ticked by hand, code handed over.
 *  6.2 the popup is taken away, the phone drops.
 *  7.1 words: Every yes is on record.
 *  9.0 the same popup turns over and lies down as a row in the Subscriber List, consent and time stamped on it.
 */
import { film, show, tapAt, PT } from '../kit';
import { silk, caret, box, text, icon, INK, MUTE, OK, HAIR, clamp, lerp, prog, spring, E } from '../studio';
import { store, consent, number, violet, tick, tag, image, shopBrand } from './optin/parts.mjs';

const TYPE = 3.2, TYPED = 4.1, AGREE = 4.55, GET = 5.2, OUT = 6.15, FLY = 9.0, LAND = 10.3, SK = 0.00186;
export default film({
  tone: 'amber', dur: 14, start: 0.95, still: 5.7, bloom: 1, fov: 24, room: silk('amber'),
  words: [{ at: 0, to: 2.25, lines: ['Turn a visit', 'into a yes.'] }, { at: 7.05, to: 8.95, lines: ['Every yes', 'is on record.'] }],
  cam: [
    [0, { yaw: 0.44, pitch: 0.12, dist: 3.3, at: [0, 0.1, 0], open: 0.032, roll: 0.03 }],
    [2.25, { yaw: 0.2, pitch: 0.05, dist: 3.1, at: [0.02, 0.06, 0.15], open: 0.03, roll: 0.01 }, 1.0],
    [3.3, { yaw: -0.26, pitch: 0.04, dist: 2.6, at: [0, -0.02, 0.25], open: 0.034, roll: -0.018 }, 1.7],
    [5.0, { yaw: -0.05, pitch: 0.04, dist: 3.0, at: [0, -0.02, 0.15], open: 0.024 }, 1.2],
    [7.05, { yaw: -0.25, pitch: 0.12, dist: 4.6, at: [0, 0, 0], open: 0.022 }, 0.1],
    [8.95, { yaw: 0.14, pitch: 0.1, dist: 3.75, at: [0, 0.02, 0], open: 0.026 }, 1.4],
    [10.6, { yaw: -0.14, pitch: 0.05, dist: 3.2, at: [0, 0.14, 0], open: 0.03, roll: -0.012 }, 2.2],
    [13.2, { yaw: 0.44, pitch: 0.12, dist: 3.3, at: [0, 0.1, 0], open: 0.032, roll: 0.03 }, 0.8],
  ],
  build(s) {
    const { art } = s, st = s.studio, W = 400, H = 500, ok = (t) => prog(t, GET + 0.12, GET + 0.45);
    const phone = s.phone((c, t) => store(c, art, { dim: prog(t, 2.6, 3.0) }));
    st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone });
    const pop = st.panel({ w: W, h: H, r: 36, k: SK, d: 0.034, base: (c) => {
      shopBrand(c, W / 2, 56, 18, 'center', MUTE); text(c, 'Get 10% off', W / 2, 118, 50, { w: 680, align: 'center', track: -0.045 }); text(c, 'your first order', W / 2, 155, 27, { align: 'center', fill: MUTE });
    }, parts: {
      num: { x: 28, y: 192, w: W - 56, h: 78, r: 21, z: 0.12, draw: (c, t) => { const n = Math.floor(clamp((t - TYPE) / (TYPED - TYPE)) * 11 + 0.01), x = number(c, W - 56, 78, n, prog(t, TYPE - 0.25, TYPE) * (1 - prog(t, TYPED + 0.1, TYPED + 0.3))); if (t > TYPE - 0.25 && t < TYPED + 0.15) caret(c, x + 3, 22, 34, t); } },
      yes: { x: 28, y: 288, w: W - 56, h: 76, r: 20, z: 0.17, bg: '#faf8fd', draw: (c, t) => consent(c, 16, 16, prog(t, AGREE, AGREE + 0.35), { fs: 21 }) },
      go: { x: 28, y: 386, w: W - 56, h: 82, r: 41, z: 0.24, d: 0.03, bg: '#7430e8', draw: (c, t) => { violet(c, W - 56, 82); const k = ok(t); if (k > 0) { c.fillStyle = OK; c.beginPath(); c.arc((W - 56) / 2, 41, k * 210, 0, 7); c.fill(); } if (k < 0.5) text(c, 'Get my code', (W - 56) / 2, 52, 29, { w: 640, align: 'center', fill: '#fff' }); else { tick(c, 58, 41, 0.9, k); text(c, 'WELCOME10', 92, 53, 33, { w: 700, fill: '#fff', track: 0.02 }); } } },
    } });
    const f = s.finger({ size: 0.105, parent: pop }), spill = st.halo({ size: 3.6, color: '#37e58f' });
    // the list
    const LW = 620, LH = 470, K = 0.0027, RW = 572, RH = 132;
    const row = (name, no, src, when, me) => (c, t) => { const g = me ? prog(t, LAND, LAND + 0.4) : 0; c.strokeStyle = g > 0.5 ? OK : HAIR; c.lineWidth = g > 0.5 ? 5 : 2.5; c.beginPath(); c.roundRect(2, 2, RW - 4, RH - 4, 25); c.stroke();
      if (me) image(c, art.priya, 20, 30, 72, 72, 36, 0.4); else { c.beginPath(); c.arc(56, 66, 36, 0, 7); c.fillStyle = '#f2ecff'; c.fill(); icon(c, 'user', 39, 49, 34, '#7c3aed', 2); }
      text(c, name, 112, 60, 28, { w: 640, track: -0.03 }); text(c, no, 112, 94, 22, { fill: MUTE });
      tag(c, 'Opt-in', RW - 22, 22, { size: 23, align: 'right', bg: '#dff6e9', fg: '#0c7a45', dot: OK }); text(c, `${src}, ${when}`, RW - 24, 103, 22, { align: 'right', fill: MUTE }); };
    const list = st.panel({ w: LW, h: LH, r: 40, k: K, d: 0.055, base: (c) => { text(c, 'Subscriber List', 30, 74, 38, { w: 650, track: -0.04 }); tag(c, 'Consented', LW - 28, 38, { size: 22, align: 'right', bg: '#f2ecff', fg: '#6326cf' }); box(c, 24, 112, RW, RH, 26, '#f6f4f9'); }, parts: {
      a: { x: 24, y: 112, w: RW, h: RH, r: 27, z: 0.3, d: 0.026, draw: row('Priya Sharma', '+91 98765 43210', 'Popup', 'today 9:12', 1) },
      b: { x: 24, y: 256, w: RW, h: RH, r: 27, z: 0.1, draw: row('Subscriber', '+91 94846 XXXXX', 'Spin wheel', '9:04') },
    } });
    const fly = st.piece({ w: W, h: H, r: 36, k: 0.0025, d: 0.03, draw: (c) => { shopBrand(c, W / 2, 56, 18, 'center', MUTE); text(c, 'Get 10% off', W / 2, 118, 50, { w: 680, align: 'center', track: -0.045 }); text(c, 'your first order', W / 2, 155, 27, { align: 'center', fill: MUTE }); c.save(); c.translate(28, 192); c.beginPath(); c.roundRect(0, 0, W - 56, 78, 21); c.clip(); number(c, W - 56, 78, 11); c.restore(); consent(c, 44, 304, 1, { fs: 21 }); box(c, 28, 386, W - 56, 82, 41, OK); tick(c, 86, 427, 0.9, 1); text(c, 'WELCOME10', 120, 439, 33, { w: 700, fill: '#fff', track: 0.02 }); } });
    return (t, wave) => {
      const ph = show(t, 2.15, 6.95, { dur: 1.3, bounce: 0.05, leave: 0.75 }), p = clamp(ph);
      s.put(phone, { y: -0.03 - (1 - ph) * 1.7, ry: 0.1 + (1 - p) * -0.8, s: ph > 0.002 && t < 7 ? 1.18 : 0 });
      const k = spring(t, 2.62, 1.2, 0.12), gone = prog(t, OUT, OUT + 0.8, E.exit), on = t > 2.6 && t < 7;
      s.put(pop, { x: gone * 0.5, y: lerp(-0.7, -0.03, k) + gone * 1.6, z: 0.1 + 0.2 * clamp(k) + gone * 0.3, rx: (1 - clamp(k)) * -0.8 - gone * 0.7, ry: 0.04 - gone * 0.6, s: on ? lerp(0.86, 1, clamp(k)) : 0 });
      pop.open(lerp(1, 0.32, spring(t, 2.75, 1.3, 0.1)), { go: -0.03 * tapAt(t, GET) });
      const seen = show(t, 4.05, 5.75, { bounce: 0, dur: 0.5 }), q = clamp(seen), g = prog(t, AGREE + 0.12, GET - 0.12, E.move), a = pop.at(28 + 38, 326), b = pop.at(W / 2 + 60, 432);
      f.set(lerp(a[0], b[0], g) + (1 - q) * 0.2, lerp(a[1], b[1], g) - (1 - q) * 0.25, 0.1, Math.max(tapAt(t, AGREE), tapAt(t, GET)), q);
      const done = prog(t, LAND + 0.1, LAND + 0.6) * (1 - prog(t, 12.9, 13.6)); spill.position.set(0, 0.1, -0.7); spill.set(0.75 * ok(t) * (1 - gone) + 0.8 * done);

      const li = show(t, 8.9, 13.95, { dur: 1.2, bounce: 0.05, leave: 0.75 }), l = clamp(li);
      s.put(list, { y: -0.02 - (1 - li) * 1.7, z: 0, rx: (1 - l) * -0.5, s: li > 0.002 ? 1 : 0 });
      const e = prog(t, FLY + 0.15, LAND, E.move), hit = t > LAND ? Math.exp(-(t - LAND) * 6) * Math.sin((t - LAND) * 20) : 0; list.open(0.4); list.rotation.x += 0.018 * hit;
      const m = list.part.a, home = m.position.clone(); m.visible = e >= 0.5; const arc = Math.sin(e * Math.PI);
      m.position.set(home.x, home.y + (1 - e) * 0.5, home.z + arc * 0.5); m.rotation.x = -Math.PI * (1 - e); m.scale.setScalar(lerp(0.75, 1, e));
      s.put(fly, { x: lerp(0.35, 0, e), y: lerp(1.25, home.y, prog(e, 0, 0.5, E.linear)), z: home.z + arc * 0.5, rx: Math.PI * e, ry: (1 - e) * -0.4, s: t > FLY && e < 0.5 ? 1 : 0 }); fly.scale.y = t > FLY && e < 0.5 ? lerp(1, 0.45, e * 2) : 0.001;
    };
  },
});
