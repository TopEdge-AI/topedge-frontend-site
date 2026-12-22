/**
 * Approval gate, 8 s, on the real template screen. The journey button is locked while Meta reviews.
 * A pane of light reads the message, the status turns over to Approved, the lock opens, one tap and it is live for Priya.
 */
import { film, show, tapAt, image, MUTED } from '../../kit';
import { silk, studio, box, text, icon, INK, VIOLET, BODY, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';

const PK = 0.00262, TRY = 0.75, SCAN = 1.7, SCANNED = 3.15, YES = 3.25, OPEN = 4.25, GO = 5.0, BACK = 7.0;
export default film({
  tone: 'violet', dur: 8, start: 0.15, still: 6, bloom: 1, fov: 24,
  room: silk('indigo'),
  light: (t) => ({ hot: [0.5 + 0.14 * Math.sin((t / 8) * Math.PI * 2), 0.6], room: 1 }),
  cam: [
    [0, { yaw: -0.3, pitch: 0.1, dist: 4.55, at: [0, 0, 0], open: 0.026, roll: -0.02 }],
    [1.3, { yaw: 0.26, pitch: 0.12, dist: 3.6, at: [0, 0.16, 0], open: 0.034, roll: 0.02 }, 2.0],
    [2.75, { yaw: 0.3, pitch: 0.1, dist: 3.05, at: [0.2, 0.42, 0.05], open: 0.036, roll: 0.02 }, 1.15],
    [3.95, { yaw: -0.14, pitch: -0.02, dist: 4.0, at: [0, -0.12, 0], open: 0.028 }, 1.15],
    [6.3, { yaw: -0.3, pitch: 0.1, dist: 4.55, at: [0, 0, 0], open: 0.026, roll: -0.02 }, 1.6],
  ],
  build(s) {
    const { art } = s, st = s.studio, reset = (t) => 1 - prog(t, BACK, BACK + 0.55, E.move);
    const ok = (t) => prog(t, OPEN, OPEN + 0.35) * reset(t), live = (t) => prog(t, GO, GO + 0.3) * reset(t);
    const W = 560, H = 640, BW = 440;
    const p = st.panel({ w: W, h: H, r: 40, k: PK, d: 0.055, base: (c) => {
      box(c, 34, 34, 60, 60, 18, '#e5f7ec'); c.drawImage(art.whatsapp, 45, 45, 38, 38);
      text(c, 'Cart recovery', 110, 63, 28, { w: 650, track: -0.035 }); text(c, 'cart_recovery_1', 110, 89, 18, { fill: MUTE });
      box(c, 34, 116, W - 68, 398, 26, '#f1ebe2');
      box(c, 60, 140, BW, 350, 24, '#ffffff');
    }, parts: {
      photo: { x: 70, y: 150, w: BW - 20, h: 178, r: 18, z: 0.22, draw: (c) => image(c, art.photo, 0, 0, BW - 20, 178, 0, 0.14) },
      body: { x: 70, y: 334, w: BW - 20, h: 92, r: 14, z: 0.12, draw: (c) => {
        text(c, 'Hi', 18, 36, 24); text(c, 'your cart is', 205, 36, 24); text(c, 'saved. We kept your size.', 18, 70, 24);
      } },
      name: { x: 121, y: 341, w: 142, h: 40, r: 12, z: 0.17, d: 0.024, bg: '#efe7ff', draw: (c) => text(c, 'first_name', 71, 27, 21, { w: 600, align: 'center', fill: '#6326cf' }),
        back: (c) => { box(c, 0, 0, 142, 40, 0, '#7430e8'); text(c, 'Priya', 71, 28, 23, { w: 650, align: 'center', fill: '#fff' }); } },
      cta: { x: 70, y: 432, w: BW - 20, h: 50, r: 14, z: 0.2, draw: (c) => { c.fillStyle = HAIR; c.fillRect(0, 0, BW, 1.5); icon(c, 'external-link', 98, 15, 21, OK, 2.2); text(c, 'Complete checkout', 130, 33, 22, { w: 600, fill: OK }); } },
      pill: { x: 380, y: 42, w: 148, h: 46, r: 23, z: 0.24, d: 0.026, bg: '#fff1d8', draw: (c, t) => { c.save(); c.translate(29, 23); c.rotate(t * 2.2); c.strokeStyle = '#d98300'; c.lineWidth = 3.2; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 8, 0, 4.4); c.stroke(); c.restore(); text(c, 'In review', 48, 30, 19.5, { w: 600, fill: '#8a5200' }); },
        back: (c) => { box(c, 0, 0, 148, 46, 0, '#16a45c'); icon(c, 'check', 17, 12, 22, '#fff', 3.2); text(c, 'Approved', 45, 30, 19.5, { w: 620, fill: '#fff' }); } },
      go: { x: 34, y: 538, w: W - 68, h: 70, r: 35, z: 0.2, d: 0.034, bg: '#ebe8f0', draw: (c, t) => {
        const o = ok(t), l = live(t), w = W - 68;
        c.globalAlpha = o; const g = c.createLinearGradient(0, 0, 0, 70); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, w, 70);
        if (l > 0) { c.globalAlpha = 1; c.fillStyle = '#16a45c'; c.beginPath(); c.arc(w / 2, 35, l * 280, 0, 7); c.fill(); }
        c.globalAlpha = 1; const fg = o > 0.5 ? '#fff' : '#8d8799';
        c.globalAlpha = 1 - l; icon(c, o > 0.5 ? 'unlock' : 'lock', 118, 21, 27, fg, 2.4); text(c, 'Turn on journey', 158, 44, 25, { w: 620, fill: fg, track: -0.02 });
        if (l > 0) { c.globalAlpha = l; c.beginPath(); c.arc(w / 2 - 74, 35, 7 + 1.6 * Math.sin(t * 6), 0, 7); c.fillStyle = '#d5ffe6'; c.fill(); text(c, 'Journey live', w / 2 + 18, 44, 25, { w: 650, align: 'center', fill: '#fff', track: -0.02 }); }
        c.globalAlpha = 1;
      } },
    } });
    const spill = st.halo({ size: 4.6, color: '#1fe287' });
    // Meta's review: a pane of glass that reads the message top to bottom
    const lens = new s.Group(); s.stage.add(lens);
    const glass = st.pane({ w: 1.56, h: 0.36, r: 0.13, d: 0.07, frost: 1.35, tint: '#dbe9ff', wash: 0.03, parent: lens });
    const beam = st.decal({ w: 600, h: 60, k: 0.0025, res: 2, light: 1.9, parent: lens, draw: (c) => { const g = c.createLinearGradient(0, 0, 600, 0); g.addColorStop(0, 'rgba(90,160,255,0)'); g.addColorStop(0.5, 'rgba(120,180,255,1)'); g.addColorStop(1, 'rgba(90,160,255,0)'); c.fillStyle = g; c.beginPath(); c.roundRect(20, 26, 560, 7, 4); c.fill(); } });
    const meta = st.piece({ w: 96, h: 96, r: 30, k: 0.00262, d: 0.05, parent: lens, draw: (c) => c.drawImage(art.meta, 18, 18, 60, 60) });
    const f = s.finger({ size: 0.13 });

    return (t, wave) => {
      const deny = t < 2 ? Math.sin(prog(t, TRY + 0.04, TRY + 0.55, E.linear) * Math.PI * 5) * (1 - prog(t, TRY + 0.04, TRY + 0.55)) : 0;
      const press = Math.max(tapAt(t, TRY), tapAt(t, GO)), hit = Math.exp(-Math.max(0, t - YES - 0.3) * 6) * (t > YES + 0.3 ? 1 : 0);
      s.put(p, { y: 0.01 * wave(1), rx: -0.02 + 0.03 * hit, ry: 0.01 * wave(1, 1), z: -0.03 * press });
      const open = 0.3 + 0.55 * prog(t, 1.35, 2.3, E.camera) * (1 - prog(t, 3.3, 4.3, E.camera));
      const flip = spring(t, YES, 0.85, 0.25) * reset(t), you = spring(t, GO + 0.35, 0.9, 0.22) * reset(t);
      p.open(open, { go: -0.05 * press + 0.04 * ok(t) });
      p.part.go.position.x += deny * 0.045; p.part.go.rotation.z = deny * 0.012;
      p.part.pill.rotation.x = Math.PI * flip; p.part.pill.position.z += 0.22 * Math.sin(clamp(prog(t, YES, YES + 0.7, E.linear)) * Math.PI) + 0.06 * hit;
      p.part.name.rotation.x = Math.PI * you; p.part.name.position.z += 0.2 * Math.sin(prog(t, GO + 0.35, GO + 1.05, E.linear) * Math.PI);
      spill.position.set(0.1, lerp(0.6, -0.4, prog(t, 4.0, 5.0, E.move)), -0.6); spill.set((0.75 * prog(t, YES + 0.15, YES + 0.6) + 0.35 * live(t)) * reset(t));
      const k = show(t, SCAN - 0.35, SCANNED + 0.6, { dur: 0.9, bounce: 0.06, leave: 0.55 }), y = lerp(0.62, -0.3, prog(t, SCAN, SCANNED, E.move));
      s.put(lens, { x: 0.02 - (1 - clamp(k)) * 0.9, y, z: 0.62 + (1 - clamp(k)) * 0.5, ry: 0.06 - (1 - clamp(k)) * 0.8, s: k });
      glass.children[0].visible = lens.visible; meta.position.set(0.56, 0.17, 0.09); meta.rotation.z = -0.06; beam.position.set(0, -0.18, 0.06);
      const seen = show(t, 0.3, 1.35, { bounce: 0, dur: 0.6 }) + show(t, 4.45, 5.65, { bounce: 0, dur: 0.6 }), at = p.at(330, 584);
      f.set(at[0] + (1 - clamp(seen)) * 0.35, at[1] - (1 - clamp(seen)) * 0.35, 0.09 + 0.2 * open, press, clamp(seen));
    };
  },
});
