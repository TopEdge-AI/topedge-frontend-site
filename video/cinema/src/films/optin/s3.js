/**
 * Spin to win, 8 s. The reel from the real popup as a drum: the box is ticked by hand, one push and the prizes blur past, slow, and lock on 10% off.
 * The winning slice turns green, its own code comes out as a coupon, and the opt-in is saved under it.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, MUTE, VIOLET, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { ticket, tick, violet, shopBrand } from './parts.mjs';

const TICK = 0.55, TAP = 1.2, SPIN = 1.3, STOP = 3.35, CODE = 3.55, SAVE = 4.4, BACK = 6.7, K = 0.0027, N = 8, R = 0.4;
const PRIZES = [['10% off', 'percent'], ['Free shipping', 'truck'], ['₹200 off', 'ticket'], ['10% off', 'percent'], ['Free shipping', 'truck'], ['10% off', 'percent'], ['₹200 off', 'ticket'], ['Free shipping', 'truck']];
export default film({
  tone: 'coral', dur: 8, start: 0.15, still: 5.2, bloom: 1, fov: 24, room: silk('coral'),
  cam: [
    [0, { yaw: 0.26, pitch: 0.06, dist: 4.1, at: [0, 0, 0.05], open: 0.026, roll: 0.015 }],
    [1.1, { yaw: 0.36, pitch: 0.0, dist: 3.0, at: [-0.3, 0.0, 0.3], open: 0.036, roll: 0.02 }, 1.7],
    [3.4, { yaw: -0.16, pitch: 0.05, dist: 4.05, at: [0, 0, 0.05], open: 0.026, roll: -0.01 }, 1.5],
    [6.4, { yaw: 0.26, pitch: 0.06, dist: 4.1, at: [0, 0, 0.05], open: 0.026, roll: 0.015 }, 1.5],
  ],
  build(s) {
    const st = s.studio, W = 700, H = 500, back = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move), won = (t) => prog(t, STOP, STOP + 0.3) * back(t);
    const p = st.panel({ w: W, h: H, r: 44, k: K, d: 0.05, base: (c, t) => { box(c, 24, 24, 336, H - 48, 32, '#f3effb'); shopBrand(c, 530, 72, 18, 'center', MUTE); const v = won(t); c.globalAlpha = clamp(1 - 2 * v); text(c, 'Spin & unlock', 530, 142, 41, { w: 690, align: 'center', track: -0.045 }); c.globalAlpha = clamp(2 * v - 1); text(c, 'You won', 530, 142, 44, { w: 690, align: 'center', track: -0.045 }); c.globalAlpha = 1; }, parts: {
      go: { x: 388, y: 186, w: 284, h: 84, r: 42, z: 0.18, d: 0.034, bg: '#7430e8', draw: (c) => { violet(c, 284, 84); text(c, 'Win now', 142, 54, 32, { w: 650, align: 'center', fill: '#fff' }); } },
      yes: { x: 388, y: 386, w: 284, h: 82, r: 24, z: 0.12, bg: '#f7f5fa', draw: (c, t) => { const g = prog(t, SAVE, SAVE + 0.35) * back(t), y = prog(t, TICK, TICK + 0.3) * back(t); if (g > 0) { c.globalAlpha = g; c.fillStyle = '#e4f7ed'; c.fillRect(0, 0, 284, 82); c.globalAlpha = 1; } box(c, 18, 18, 46, 46, 13, y > 0.02 ? OK : '#fff', y > 0.02 ? OK : '#c9c3d4', 3); tick(c, 41, 41, 0.85, y); text(c, g > 0.5 ? 'Opt-in saved' : 'WhatsApp offers', 78, 50, 25, { w: 600, fill: g > 0.5 ? '#0c7a45' : '#0b0a10', track: -0.03 }); } },
    } });
    const drum = new s.Group(); p.add(drum); const CX = (192 - W / 2) * K;
    const slices = PRIZES.map(([name, ic], i) => { const hold = new s.Group(); drum.add(hold); const m = st.piece({ w: 312, h: 116, r: 26, k: K, d: 0.034, parent: hold, draw: (c, t) => { const g = i === 0 ? won(t) : 0, pc = ic === 'percent'; c.fillStyle = pc ? '#f4eeff' : '#fff'; c.fillRect(0, 0, 312, 116); if (g > 0) { c.globalAlpha = g; c.fillStyle = OK; c.fillRect(0, 0, 312, 116); c.globalAlpha = 1; }
      c.strokeStyle = g > 0.5 ? OK : pc ? '#c9b2fb' : '#e2dcec'; c.lineWidth = 4; c.beginPath(); c.roundRect(2, 2, 308, 112, 24); c.stroke(); icon(c, ic, 24, 40, 36, g > 0.5 ? '#fff' : VIOLET, 2.2); text(c, name, 76, 69, name.length > 9 ? 32 : 39, { w: 660, fill: g > 0.5 ? '#fff' : '#0b0a10', track: -0.035 }); } }); m.position.z = R; return hold; });
    const hand = st.piece({ w: 44, h: 44, r: 12, k: K, d: 0.05, bg: '#f59a23', parent: p, draw: (c) => box(c, 0, 0, 44, 44, 0, '#f59a23') });
    const T = 330, cut = st.piece({ w: T, h: 142, r: 28, k: K, d: 0.034, bg: '#dff6e9', draw: (c) => ticket(c, T, 142, 'UT10-7QD', { sub: 'Your unique code', bg: '#dff6e9', fg: '#0c7a45' }), back: (c) => box(c, 0, 0, T, 142, 0, OK) }); st.shade({ w: T * K, h: 142 * K, r: 0.08, soft: 0.16, o: 0.45, parent: cut });
    const f = s.finger({ size: 0.13, parent: p }), glow = st.halo({ size: 3.8, color: '#37e58f' });
    return (t, wave) => {
      s.put(p, { y: 0.007 * wave(1) }); const b = back(t); p.open(0.5, { go: -0.05 * tapAt(t, TAP) });
      const q = clamp((t - SPIN) / (STOP - SPIN)), ease = 1 - Math.pow(1 - q, 3), step = (Math.PI * 2) / N, turn = 3 * step + ease * (Math.PI * 2 * 3 - 3 * step) + prog(t, BACK, BACK + 1, E.move) * 3 * step;
      drum.position.set(CX, 0, -0.1); slices.forEach((h, i) => { h.rotation.x = turn - i * step; const front = Math.cos(h.rotation.x); h.visible = front > 0.18; if (i === 0) h.children[0].position.z = R + 0.1 * won(t); });
      hand.position.set((28 - W / 2) * K, 0, R - 0.02); hand.rotation.z = Math.PI / 4 + 0.12 * Math.sin(t * 40) * (1 - q) * (t > SPIN ? 1 : 0);
      const g = p.part.go, gk = 1 - prog(t, STOP, STOP + 0.35, E.move) * b; g.visible = gk > 0.02; g.scale.setScalar(Math.max(gk, 0.01));
      const c = spring(t, CODE, 1.2, 0.12) * b, v = clamp(c), ex = (538 - W / 2) * K; s.put(cut, { x: lerp(CX + 0.2, ex, c), y: lerp(0, -0.1, v), z: 0.3 + 0.35 * Math.sin(v * Math.PI), ry: (1 - c) * -Math.PI, rz: -0.03 * v, s: c > 0.03 ? lerp(0.5, 1, c) : 0 });
      const s1 = clamp(show(t, 0.05, 1.65, { bounce: 0, dur: 0.5 })), u = p.at(430, 427), v0 = p.at(570, 236), mv = prog(t, TICK + 0.12, TAP - 0.12, E.move), a = [lerp(u[0], v0[0], mv), lerp(u[1], v0[1], mv)]; f.set(a[0] + (1 - s1) * 0.3, a[1] - (1 - s1) * 0.3, 0.16, Math.max(tapAt(t, TICK), tapAt(t, TAP)), s1);
      glow.position.set(-0.1, 0, -0.7); glow.set(0.8 * won(t));
    };
  },
});
