/**
 * Template studio, 8 s. "Named variables like {{first_name}} map to Meta slots on submit. Utility stays transactional,
 * marketing owns promos." The category slides to Utility. Submit is tapped and the two named chips lift out of the
 * sentence, turn over in the air into {{1}} and {{2}}, and drop into the empty slots of the version Meta receives.
 */
import { film, tapAt, show } from '../../kit';
import { silk, box, text, icon, INK, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { tw, violet, tick, lift } from './parts.mjs';

const PK = 0.0026, W = 720, H = 600, CAT = 0.95, TAP = 2.75, FLY = 3.0, BACK = 6.9, FS = 35, CH = 52;
const A = 'Hi ', V = ['{{first_name}}', '{{product}}'], B = ', your', L2 = ' has shipped.';
export default film({
  tone: 'violet', dur: 8, start: 0.3, still: 4.9, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: 0.26, pitch: 0.08, dist: 3.95, at: [0.08, 0.1, 0], open: 0.024, roll: 0.015 }],
    [1.4, { yaw: -0.2, pitch: 0.1, dist: 3.5, at: [-0.06, 0.05, 0], open: 0.03, roll: -0.015 }, 1.6],
    [3.0, { yaw: -0.3, pitch: 0.02, dist: 3.55, at: [-0.02, -0.12, 0.1], open: 0.032, roll: -0.02 }, 1.6],
    [6.4, { yaw: 0.26, pitch: 0.08, dist: 3.95, at: [0.08, 0.1, 0], open: 0.024, roll: 0.015 }, 1.6],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move);
    const X = 52, wA = tw(A, FS), w1 = tw(V[0], 31, 600) + 30, w2 = tw(V[1], 31, 600) + 30, Y1 = 174, Y2 = 236, M1 = 452, M2 = 514, SW = 96;
    const util = (t) => spring(t, CAT, 0.75, 0.14) * home(t);
    const p = st.panel({ w: W, h: H, r: 40, k: PK, base: (c, t) => {
      text(c, 'Message', 32, 74, 37, { w: 640, track: -0.04 });
      box(c, W - 400, 30, 372, 68, 34, '#f1eef7');
      box(c, 28, 120, W - 56, 150, 26, '#fff'); c.strokeStyle = HAIR; c.lineWidth = 2.5; c.beginPath(); c.roundRect(29, 121, W - 58, 148, 25); c.stroke();
      text(c, A, X, Y1 + 12, FS); text(c, B, X + wA + w1 + 6, Y1 + 12, FS); text(c, L2, X + w2, Y2 + 12, FS);
      const g = clamp(prog(t, FLY + 0.5, FLY + 1.1) * home(t)); // the version Meta gets
      box(c, 28, 392, W - 56, 172, 26, '#eaf2ff'); c.strokeStyle = '#bcd6ff'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(29, 393, W - 58, 170, 25); c.stroke();
      const f = lerp(0.42, 1, g); c.globalAlpha = f; text(c, A, X, M1 + 12, FS); text(c, B, X + wA + SW + 10, M1 + 12, FS); text(c, L2, X + SW + 4, M2 + 12, FS); c.globalAlpha = 1;
      c.setLineDash([8, 7]); c.strokeStyle = '#7fb0fb'; c.lineWidth = 2.5; for (const [x, y] of [[X + wA, M1], [X, M2]]) { c.beginPath(); c.roundRect(x + 2, y - CH / 2, SW - 4, CH, 15); c.stroke(); } c.setLineDash([]);
      c.drawImage(art.meta, 30, 308, 56, 56); text(c, 'What Meta gets', 100, 346, 28, { w: 580, track: -0.025 });
    }, parts: {
      thumb: { x: W - 394, y: 36, w: 186, h: 56, r: 28, z: 0.05, d: 0.026, bg: '#7430e8', draw: (c) => violet(c, 186, 56) },
      go: { x: W - 296, y: 296, w: 268, h: 74, r: 37, z: 0.1, d: 0.034, bg: '#7430e8', draw: (c, t) => {
        const ok = prog(t, TAP + 0.05, TAP + 0.35) * home(t); violet(c, 268, 74); if (ok > 0) { c.fillStyle = '#16a45c'; c.beginPath(); c.arc(134, 37, ok * 170, 0, 7); c.fill(); }
        c.globalAlpha = 1 - ok; text(c, 'Submit for review', 134, 48, 28, { w: 620, align: 'center', fill: '#fff', track: -0.025 }); c.globalAlpha = 1; tick(c, 134, 39, 1.2, prog(t, TAP + 0.12, TAP + 0.45) * ok); } },
    } });
    // category words float just above the thumb so they can change colour
    const words = st.decal({ w: 372, h: 68, k: PK, res: 3, parent: p, draw: (c, t) => { const u = clamp(util(t)); text(c, 'Utility', 96, 44, 27, { w: 600, align: 'center', fill: u > 0.5 ? '#fff' : '#5d5868', track: -0.02 }); text(c, 'Marketing', 278, 44, 27, { w: 600, align: 'center', fill: u > 0.5 ? '#5d5868' : '#fff', track: -0.02 }); } });
    const chip = (label, w) => st.piece({ w, h: CH, r: 15, k: PK, d: 0.022, res: 3, parent: p, bg: '#efe7ff', draw: (c) => text(c, label, w / 2, 37, 31, { w: 600, align: 'center', fill: '#6326cf' }) });
    const slotted = (label, w, num) => st.piece({ w, h: CH, r: 15, k: PK, d: 0.024, res: 3, parent: p, bg: '#efe7ff', draw: (c) => text(c, label, w / 2, 37, 31, { w: 600, align: 'center', fill: '#6326cf' }),
      back: (c) => { box(c, 0, 0, w, CH, 0, '#1b6ff2'); c.translate(w / 2, 37); c.scale(w / SW, 1); text(c, num, 0, 0, 31, { w: 640, align: 'center', fill: '#fff' }); } });
    const at = (x, y) => p.at(x, y, 0);
    const fixed = [[chip(V[0], w1), at(X + wA + w1 / 2, Y1)], [chip(V[1], w2), at(X + w2 / 2, Y2)]];
    // the travelling copy narrows as it turns, from the name's width to the slot's
    const fly = [[slotted(V[0], w1, '{{1}}'), at(X + wA + w1 / 2, Y1), at(X + wA + SW / 2, M1), w1], [slotted(V[1], w2, '{{2}}'), at(X + w2 / 2, Y2), at(X + SW / 2, M2), w2]];
    const nums = ['{{1}}', '{{2}}'].map((l) => st.piece({ w: SW, h: CH, r: 15, k: PK, d: 0.024, res: 3, parent: p, bg: '#1b6ff2', draw: (c) => text(c, l, SW / 2, 37, 31, { w: 640, align: 'center', fill: '#fff' }) }));
    const f = s.finger({ size: 0.13 }), glow = st.halo({ size: 3.4, color: '#5aa2ff' });
    return (t, wave) => {
      s.put(p, { y: 0.006 * wave(1) });
      const u = util(t); lift(p, 1, { go: -0.07 * tapAt(t, TAP) }); p.part.thumb.position.x += lerp(182, 0, u) * PK; p.part.thumb.position.z = 0.045 + 0.02 * Math.sin(clamp(u) * Math.PI);
      words.position.set(...p.at(W - 214, 64, 0.056 + 0.02 * Math.sin(clamp(u) * Math.PI)));
      fixed.forEach(([m, h]) => m.position.set(h[0], h[1], h[2] + 0.022));
      fly.forEach(([m, a, b, w], i) => {
        const t0 = FLY + i * 0.38, k = prog(t, t0, t0 + 1.25, E.move), arc = Math.sin(k * Math.PI), turn = prog(t, t0 + 0.1, t0 + 0.95, E.move), hm = home(t), land = k > 0.999;
        m.visible = k > 0.002 && !land;
        m.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 0.05 * arc, a[2] + 0.024 + 0.42 * arc); m.rotation.x = Math.PI * turn; m.scale.set(turn < 0.5 ? 1 : lerp(1, SW / w, prog(k, 0.45, 1, E.move)), 1, 1);
        const n = nums[i], q = t - t0 - 1.25; n.visible = land && hm > 0.02; n.position.set(b[0], b[1], b[2] + 0.024 + 0.05 * Math.exp(-q * 7) * Math.sin(q * 12)); n.scale.setScalar(Math.max(0.01, hm));
      });
      glow.position.set(0, -0.35, -0.8); glow.set(0.3 * prog(t, FLY + 1.2, FLY + 1.8) * home(t));
      const c1 = show(t, 0.3, 1.45, { bounce: 0, dur: 0.6 }), c2 = show(t, 2.1, 3.15, { bounce: 0, dur: 0.6 }), k = t < 1.8 ? c1 : c2, q = t < 1.8 ? p.at(W - 280, 84) : p.at(W - 130, 346);
      f.set(q[0] + (1 - clamp(k)) * 0.3, q[1] - (1 - clamp(k)) * 0.3, t < 1.8 ? 0.12 : 0.18, Math.max(tapAt(t, CAT), tapAt(t, TAP)), clamp(k));
    };
  },
});
