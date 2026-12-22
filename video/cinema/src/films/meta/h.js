/**
 * Meta Manager, 14 s. One template: written, sent to Meta, approved, delivered.
 *  0.0 words: Meta approves it first.
 *  2.2 the real template builder. The sentence types itself, Add variable throws first_name into it, Submit for review.
 *  5.6 the whole builder tips over and lands as one row in the template library, In review. Meta's seal presses the
 *      status and leaves Approved.
 *  9.1 words: Then it reaches your shopper.
 * 10.8 the same sentence on Priya's phone, her name where the variable was.
 */
import { film, show, tapAt, thread } from '../../kit';
import { silk, label, field, caret, box, text, icon, INK, VIOLET, BODY, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { tw, violet, tick, row, status, lift } from './parts.mjs';

const PK = 0.00265, W = 700, H = 600, FS = 37;
const HEAD = 2.75, VAR = 3.2, TYPE = 3.85, TYPED = 4.75, TAP = 5.2, FOLD = 5.65, STAMP = 7.35, OUT = 8.85;
const L1 = 'Hi ', L1b = ', your cart is', L2 = 'saved. We kept your size.';
export default film({
  tone: 'sky', dur: 14, start: 0.95, still: 7.9, bloom: 1, fov: 24, room: silk('sky'),
  words: [{ at: 0, to: 2.2, lines: ['Meta approves', 'it first.'] }, { at: 9.15, to: 10.85, lines: ['Then it reaches', 'your shopper.'] }],
  cam: [
    [0, { yaw: 0.36, pitch: 0.16, dist: 3.1, at: [0, 0.1, 0.1], open: 0.03, roll: 0.03 }],
    [2.2, { yaw: 0.16, pitch: 0.08, dist: 3.05, at: [-0.02, 0.08, 0.1], open: 0.026, roll: 0.01 }, 1.5],
    [3.7, { yaw: -0.16, pitch: 0.05, dist: 3.8, at: [0, 0, 0], open: 0.022, roll: -0.01 }, 1.6],
    [5.9, { yaw: -0.26, pitch: 0.08, dist: 3.0, at: [0.13, 0.18, 0.15], open: 0.032, roll: -0.02 }, 1.5],
    [7.75, { yaw: 0.05, pitch: 0.04, dist: 3.9, at: [0, 0, 0], open: 0.02 }, 1.3],
    [9.15, { yaw: -0.22, pitch: 0.06, dist: 3.9, at: [0, 0, 0], open: 0.02 }, 0.1],
    [10.85, { yaw: 0.16, pitch: 0.04, dist: 3.2, at: [0.02, 0.06, 0.05], open: 0.024 }, 2.4],
    [13.2, { yaw: 0.36, pitch: 0.16, dist: 3.1, at: [0, 0.1, 0.1], open: 0.03, roll: 0.03 }, 0.8],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    // ---- the builder
    const X = 34, wH = tw(L1, FS), cw = tw('first_name', 33, 600) + 32;
    const typed = (t) => Math.floor(clamp((t - TYPE) / (TYPED - TYPE)) * (L1b.length + L2.length));
    const p = st.panel({ w: W, h: H, r: 40, k: PK, base: (c) => {
      text(c, 'New WhatsApp template', 36, 76, 38, { w: 640, track: -0.04 }); text(c, 'Meta template name', 36, 122, 22, { fill: MUTE }); text(c, 'cart_recovery_1', 262, 122, 22, { w: 560, fill: BODY });
      text(c, 'Body', 38, 196, 27, { w: 600 });
    }, parts: {
      add: { x: W - 250, y: 154, w: 222, h: 60, r: 30, z: 0.12, d: 0.024, bg: '#f4eeff', draw: (c) => text(c, '+ Add variable', 111, 40, 27, { w: 620, align: 'center', fill: VIOLET, track: -0.02 }) },
      body: { x: 28, y: 226, w: W - 56, h: 200, r: 26, z: 0.1, draw: (c, t) => {
        field(c, W - 56, 200, { r: 26, on: 1 - prog(t, TAP, TAP + 0.3) }); const a = Math.floor(clamp((t - HEAD) / 0.2) * L1.length), n = typed(t);
        text(c, L1.slice(0, a), X, 82, FS); text(c, L1b.slice(0, n), X + wH + cw + 8, 82, FS); text(c, L2.slice(0, Math.max(0, n - L1b.length)), X, 144, FS);
        if (t < TAP - 0.1) { const two = n > L1b.length, x = two ? X + tw(L2.slice(0, n - L1b.length), FS) : t < VAR + 0.45 ? X + tw(L1.slice(0, a), FS) : X + wH + cw + 8 + tw(L1b.slice(0, n), FS); caret(c, x + 4, two ? 110 : 48, 44, t); }
      } },
      go: { x: 28, y: 462, w: W - 56, h: 100, r: 50, z: 0.14, d: 0.036, bg: '#7430e8', draw: (c, t) => {
        const w = W - 56, k = prog(t, TAP + 0.03, TAP + 0.4); violet(c, w, 100); if (k > 0) { c.fillStyle = '#16a45c'; c.beginPath(); c.arc(w / 2, 50, k * 340, 0, 7); c.fill(); }
        c.globalAlpha = 1 - k; text(c, 'Submit for review', w / 2, 63, 36, { w: 620, align: 'center', fill: '#fff', track: -0.03 }); c.globalAlpha = 1; tick(c, w / 2, 52, 1.6, prog(t, TAP + 0.12, TAP + 0.45)); } },
    } });
    const chip = st.piece({ w: cw, h: 52, r: 15, k: PK, d: 0.026, res: 3, bg: '#efe7ff', parent: p, draw: (c) => text(c, 'first_name', cw / 2, 37, 33, { w: 600, align: 'center', fill: '#6326cf' }) });
    // ---- the library
    const RW = W - 56, RH = 122, TOP = 126, GAP = 138, NAMES = [['Cart Recovery 1', 'Marketing'], ['Order Confirmation', 'Utility'], ['Welcome Offer 10', 'Marketing']];
    const lib = st.panel({ w: W, h: H - 34, r: 40, k: PK, base: (c) => {
      text(c, 'WhatsApp', 36, 82, 43, { w: 560, track: -0.04 }); text(c, 'templates', 36 + tw('WhatsApp ', 43, 560, -0.04), 82, 43, { w: 560, fill: VIOLET, track: -0.04 });
    }, parts: Object.fromEntries(NAMES.map(([n, cat], i) => [`r${i}`, { x: 28, y: TOP + i * GAP, w: RW, h: RH, r: 26, z: 0.03, d: 0.024, draw: (c) => row(c, n, cat, RW, RH) }])) });
    const PW = 212, PH2 = 68, pills = NAMES.map((_, i) => { const m = st.piece({ w: PW, h: PH2, r: 34, k: PK, d: 0.028, res: 3, parent: lib.part[`r${i}`], draw: (c, t) => (i ? status(c, 'Approved', PW, PH2) : t > STAMP ? status(c, 'Approved', PW, PH2, '#16a45c') : status(c, 'In review', PW, PH2)) }); m.position.set((RW / 2 - 130) * PK, 0, 0.045); return m; });
    const seal = new s.Group(); s.stage.add(seal);
    const glass = st.pane({ w: 0.62, h: 0.62, r: 0.19, d: 0.12, frost: 2.2, tint: '#d6e6ff', wash: 0.2, parent: seal });
    const mark = st.decal({ w: 300, h: 300, k: 0.0016, res: 3, parent: seal, draw: (c) => c.drawImage(art.meta, 40, 40, 220, 220) }); mark.position.z = 0.064;
    const green = st.halo({ size: 4.2, color: '#2df09a' }), f = s.finger({ size: 0.13 });
    // ---- the phone
    const MSG = 11.45;
    const phone = s.phone((c, t) => thread(c, t, [{ at: MSG, typing: 0.35, photo: art.photo, title: 'Hi Priya, your cart is saved.', text: 'We kept your size.', buttons: ['Complete checkout'] }], { size: 27, time: '8:09' }));
    st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone });
    const ok = st.piece({ w: 300, h: 96, r: 30, k: 0.0021, d: 0.03, res: 3, draw: (c) => { c.drawImage(art.meta, 24, 22, 52, 52); text(c, 'Approved', 94, 59, 33, { w: 640, fill: '#0b7040', track: -0.03 }); icon(c, 'check', 246, 32, 32, '#12a05c', 3.4); } });

    return (t, wave) => {
      const inn = clamp(show(t, 2.1, 1e9, { dur: 1.4, bounce: 0.03 })), tip = prog(t, FOLD, FOLD + 0.55, E.exit);
      const slotY = (H - 34) / 2 * PK - (TOP + RH / 2) * PK;
      p.visible = t > 2.05 && tip < 1;
      s.put(p, { y: lerp(0, slotY, tip) - 0.5 * (1 - inn), z: lerp(0, 0.35, tip), rx: -0.06 - (1 - inn) * 0.5 - tip * 1.46, s: p.visible ? lerp(0.86, 1, inn) * lerp(1, 0.94, tip) : 0 });
      const apart = lerp(1, 0.4, spring(t, 2.3, 1.4, 0.1)); lift(p, (id) => apart * (1 + 0.6 * (1 - spring(t, 2.25 + ['add', 'body', 'go'].indexOf(id) * 0.1, 1.1, 0.1))), { go: -0.05 * tapAt(t, TAP), add: -0.03 * tapAt(t, VAR) });
      // Add variable throws its chip into the sentence
      const fly = spring(t, VAR + 0.04, 0.95, 0.12), k = clamp(fly), a = p.at(W - 139, 184), b = p.at(28 + X + wH + cw / 2 + 4, 226 + 70);
      chip.visible = t > VAR + 0.04; chip.position.set(lerp(a[0], b[0], fly), lerp(a[1], b[1], fly) + 0.06 * Math.sin(k * Math.PI), 0.09 + p.part.body.position.z - 0.04 + 0.3 * Math.sin(k * Math.PI)); chip.rotation.set(0, 0, 0.12 * Math.sin(k * Math.PI)); chip.scale.setScalar(lerp(0.7, 1, k));
      const s1 = show(t, 2.6, 3.65, { bounce: 0, dur: 0.5 }), s2 = show(t, 4.55, 5.6, { bounce: 0, dur: 0.6 }), q = t < 4 ? s1 : s2, w = t < 4 ? p.at(W - 90, 200) : p.at(W / 2 + 190, 524);
      f.set(p.position.x + w[0] + (1 - clamp(q)) * 0.3, w[1] - (1 - clamp(q)) * 0.3, 0.14, Math.max(tapAt(t, VAR), tapAt(t, TAP)), clamp(q));
      // the library: its first row is the builder, landed
      const li = spring(t, FOLD - 0.05, 1.15, 0.06), gone = prog(t, OUT - 0.35, OUT + 0.25, E.exit), land = spring(t, FOLD + 0.52, 0.8, 0.16), hit = t > STAMP ? Math.exp(-(t - STAMP) * 6) * Math.cos((t - STAMP) * 14) : 0;
      lib.visible = t > FOLD - 0.05 && gone < 1;
      s.put(lib, { y: -(1 - li) * 1.0 - gone * 0.3, z: -0.05 - (1 - clamp(li)) * 0.55 - 0.035 * hit, rx: -(1 - clamp(li)) * 0.3, s: lib.visible ? 1 - 0.55 * gone : 0 });
      lift(lib, 1); const r = lib.part.r0; r.visible = t > FOLD + 0.52; r.rotation.x = (1 - land) * 1.35; r.position.z += 0.32 * (1 - clamp(land)); pills[0].position.z = 0.045 + (t > STAMP ? 0.06 * prog(t, STAMP + 0.1, STAMP + 0.5) : 0);
      // Meta's seal
      const come = spring(t, STAMP - 0.95, 1.0, 0.05), press = prog(t, STAMP - 0.28, STAMP, E.exit), off = prog(t, STAMP + 0.12, STAMP + 0.85, E.move), px = (28 + RW - 130 - W / 2) * PK;
      s.put(seal, { x: px + 0.5 * (1 - clamp(come)) + off * 0.75, y: slotY + 0.02 + 0.35 * (1 - clamp(come)) + off * 0.1, z: lerp(0.62, 0.21, press) + off * 0.35 + 0.5 * (1 - clamp(come)), ry: -0.5 * (1 - clamp(come)) - 0.4 * off, s: t > STAMP - 0.95 && off < 0.99 ? clamp(come) * (1 - prog(off, 0.65, 1, E.exit)) : 0 });
      glass.children[0].visible = seal.visible;
      green.position.set(0.2, 0.2, -0.85); green.set(0.55 * prog(t, STAMP, STAMP + 0.35) * (1 - gone));
      // delivered
      const ph = show(t, 10.75, 13.95, { dur: 1.3, bounce: 0.06, leave: 0.75 });
      s.put(phone, { y: -0.16 - (1 - ph) * 1.8, z: 0.02, ry: -0.12 + (1 - clamp(ph)) * 0.7 + 0.02 * wave(2), rx: -0.02, s: ph > 0.002 ? 1.32 : 0 });
      const c = show(t, MSG + 0.55, 13.55, { dur: 1.1, bounce: 0.2, leave: 0.5 });
      s.put(ok, { x: 0.16 - (1 - clamp(c)) * 0.3, y: -0.45, z: 0.3, ry: -0.1 - (1 - clamp(c)) * 1.1, rz: -0.02, s: c });
    };
  },
});
