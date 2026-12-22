/**
 * Live routing, 8 s. One message stays with us while the stations of the real Live routing screen revolve past it on a
 * four sided drum: received, intent read before AI, flow started, and last the person who can always take over.
 */
import { film } from '../../kit';
import { silk, field, box, text, icon, image, tag, INK, VIOLET, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../brain/base.mjs';
import { badge, both, grad, tick, ticks, WA, PI, SOFT } from '../brain/parts.mjs';

const GO = [1.35, 3.2, 5.05, 7.0], K = 0.0026, W = 480, H = 340, R = (W * K) / 2 + 0.02;
export default film({
  tone: 'rose', dur: 8, start: 0.4, still: 2.9, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: 0.14, pitch: 0.09, dist: 3.75, at: [0, -0.03, 0.3], open: 0.02 }],
    [1.2, { yaw: -0.16, pitch: 0.06, dist: 3.55, at: [0, -0.04, 0.3], open: 0.024, roll: -0.012 }, 1.3],
    [3.1, { yaw: 0.14, pitch: 0.13, dist: 3.6, at: [0, -0.06, 0.3], open: 0.022, roll: 0.012 }, 1.3],
    [5.0, { yaw: -0.12, pitch: 0.05, dist: 3.55, at: [0, -0.04, 0.3], open: 0.024 }, 1.3],
    [6.8, { yaw: 0.14, pitch: 0.09, dist: 3.75, at: [0, -0.03, 0.3], open: 0.02 }, 1.2],
  ],
  build(s) {
    const { art } = s, st = s.studio, drum = new s.Group(); s.stage.add(drum);
    const head = (c, ic, step, chip, bg, fg) => { badge(c, ic, 32, 30, 62); tag(c, chip, W - 32, 38, { size: 23, align: 'right', bg, fg }); text(c, step, 34, 142, 24, { fill: MUTE }); };
    const faces = [
      (c) => { c.drawImage(art.whatsapp, 32, 28, 66, 66); tag(c, 'Done', W - 32, 38, { size: 23, align: 'right', bg: '#e0f6ea', fg: '#0c7a45', dot: OK }); text(c, 'Inbound WhatsApp', 34, 142, 24, { fill: MUTE }); text(c, 'Received', 32, 204, 56, { w: 660, track: -0.045 }); image(c, art.priya, 34, 244, 56, 56, 28, 0.4); text(c, 'Priya Sharma', 106, 281, 28, { w: 550, track: -0.02 }); },
      (c, t) => { head(c, 'target', 'Intent Engine', 'Before AI', SOFT, '#6326cf'); const k = prog(t, GO[0] + 0.55, GO[0] + 1.15, E.move) * (t < 6 ? 1 : 0); text(c, 'Shipping', 32, 204, 56, { w: 660, track: -0.045 }); text(c, '96%', W - 34, 204, 52, { w: 660, align: 'right', fill: VIOLET, track: -0.045 }); box(c, 34, 252, W - 68, 26, 13, '#ece8f2'); box(c, 34, 252, Math.max(26, (W - 68) * 0.96 * k), 26, 13, '#7430e8'); },
      (c, t) => { head(c, 'git-branch', 'Start Flow', 'Before AI', SOFT, '#6326cf'); text(c, 'Order status', 32, 204, 56, { w: 660, track: -0.045 }); c.drawImage(art.shopify, 34, 240, 50, 50); text(c, '#1042', 98, 276, 31, { w: 620, track: -0.02 }); const k = spring(t, GO[1] + 0.7, 0.6, 0.2) * (t < 7 ? 1 : 0); if (k > 0) { c.beginPath(); c.arc(W - 64, 266, 28 * k, 0, 7); c.fillStyle = OK; c.fill(); tick(c, W - 64, 266, 32, prog(t, GO[1] + 0.85, GO[1] + 1.2)); } },
      (c, t) => { head(c, 'headphones', 'Live Chat takeover', 'AI paused', '#e0f6ea', '#0c7a45'); text(c, 'Still wins', 32, 204, 56, { w: 660, track: -0.045 }); c.save(); c.beginPath(); c.roundRect(32, 234, W - 64, 76, 38); c.clip(); c.translate(32, 234); grad(c, W - 64, 76); both(c, W - 64, 76, 'hand', 'Reply myself', { size: 30 }); c.restore(); },
    ].map((draw, i) => {
      const g = new s.Group(); drum.add(g); g.rotation.y = (i * PI) / 2; const m = st.piece({ w: W, h: H, r: 34, k: K, d: 0.04, res: 3, parent: g, draw, back: (c) => { c.fillStyle = '#efe9fa'; c.fillRect(0, 0, W, H); } }); m.position.z = R; return m;
    });
    // the passenger: one message, always in front, and what comes back
    const say = st.piece({ w: 440, h: 100, r: 32, k: K, d: 0.034, res: 3, bg: WA, edge: '#f3fbee', draw: (c) => { text(c, 'Order kab aayega?', 30, 63, 37, { w: 540, track: -0.03 }); ticks(c, 386, 76); }, 
      back: (c, t) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 440, 100); text(c, t < GO[2] + 0.5 ? '#1042 ships tomorrow.' : 'Hi Priya, I am here.', 30, 62, 35, { w: 540, track: -0.03 }); } });
    st.shade({ w: 440 * K, h: 100 * K, r: 0.08, soft: 0.16, o: 0.3, parent: say });
    const spill = st.halo({ size: 3.2, color: '#b48cff' });
    return (t, wave) => {
      const a = GO.reduce((q, g) => q + spring(t, g, 1.15, 0.1), 0), moving = GO.reduce((q, g) => q + Math.sin(clamp(prog(t, g, g + 0.8, E.linear)) * PI), 0);
      s.put(drum, { y: 0.17 + 0.006 * wave(1), z: -0.27 - 0.06 * moving, ry: (-PI / 2) * a });
      faces.forEach((m) => { m.position.z = R + 0.03 * moving; });
      // it turns to the reply at the flow, spins to the person's words at the takeover, and back to the question for the loop
      const f = spring(t, GO[1] + 0.75, 0.85, 0.18) + 2 * prog(t, GO[2] + 0.2, GO[2] + 1.0, E.move) + spring(t, GO[3] + 0.05, 0.85, 0.05);
      s.put(say, { x: 0, y: -0.5 + 0.008 * wave(2) + 0.02 * moving, z: 0.58 + 0.05 * moving, rx: -PI * f, rz: 0 });
      spill.position.set(0, 0.1, -0.8); spill.set(0.2);
    };
  },
});
