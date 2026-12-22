/**
 * View, cart, checkout, 8 s. Three events from the store drop into the journey's trigger one after another.
 * The third completes it, the journey runs, and the WhatsApp message is printed out from under it.
 */
import { film, show, image } from '../../kit';
import { silk, label, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { tick } from '../crm/parts.mjs';

const K = 0.00262, W = 588, IN = [0.75, 1.85, 2.95], RUN = 3.85, SAY = 4.2, BACK = 6.75, CW = 170, CH = 176;
const EV = [['eye', 'Viewed', '#0b7285', '#e0f8fb'], ['shopping-cart', 'Cart', '#3b3fc4', '#e9edff'], ['credit-card', 'Checkout', '#96540a', '#fff4d9']];
export default film({
  tone: 'violet', dur: 8, start: 0.6, still: 5.4, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: -0.34, pitch: 0.16, dist: 3.9, at: [-0.04, 0.4, 0.1], open: 0.034, roll: -0.035 }],
    [1.4, { yaw: 0.3, pitch: 0.18, dist: 3.8, at: [0.04, 0.4, 0.1], open: 0.034, roll: 0.03 }, 2.4],
    [3.75, { yaw: 0.06, pitch: 0.02, dist: 4.1, at: [0, -0.02, 0.05], open: 0.026, roll: 0 }, 1.5],
    [6.5, { yaw: -0.34, pitch: 0.16, dist: 3.9, at: [-0.04, 0.4, 0.1], open: 0.034, roll: -0.035 }, 1.4],
  ],
  build(s) {
    const { art } = s, st = s.studio, off = (t) => 1 - prog(t, BACK, BACK + 0.45, E.move), run = (t) => prog(t, RUN, RUN + 0.35) * off(t), X = (i) => 24 + i * (CW + 15);
    const node = st.panel({ w: W, h: 330, r: 40, k: K, d: 0.06, base: (c, t) => {
      box(c, 28, 232, 70, 70, 21, '#f0e8ff'); icon(c, 'git-branch', 46, 250, 34, VIOLET, 2.2); text(c, 'Cart recovery', 116, 279, 35, { w: 650, track: -0.04 });
      for (let i = 0; i < 3; i++) { c.setLineDash([11, 9]); box(c, X(i), 28, CW, CH, 30, '#f7f4fb', '#cfc6e0', 2.5); c.setLineDash([]); }
    }, parts: { live: { x: 402, y: 237, w: 158, h: 60, r: 30, z: 0.12, d: 0.026, bg: '#f3f1f6', draw: (c) => text(c, 'Waiting', 79, 40, 27, { w: 600, align: 'center', fill: MUTE }), back: (c) => { box(c, 0, 0, 158, 60, 0, '#16a45c'); tick(c, 18, 17, 26, 1); text(c, 'Started', 94, 40, 27, { w: 640, align: 'center', fill: '#fff', track: -0.02 }); } } } });
    const cards = EV.map(([ic, n, fg, bg]) => st.piece({ w: CW, h: CH, r: 30, k: K, d: 0.05, bg, draw: (c, t) => { box(c, 2, 2, CW - 4, CH - 4, 28, bg, fg + '55', 3); icon(c, ic, 53, 30, 64, fg, 2); text(c, n, CW / 2, 140, 31, { w: 640, align: 'center', fill: fg, track: -0.035 }); } }));
    // the message
    const MW = 520, MH = 238;
    const msg = st.piece({ w: MW, h: MH, r: 32, k: K, d: 0.03, draw: (c) => { image(c, art.photo, 16, 16, 150, MH - 32, 20, 0.3); text(c, 'Hi Priya, your', 190, 62, 32, { w: 500 }); text(c, 'shirt is saved.', 190, 102, 32, { w: 500 }); c.fillStyle = HAIR; c.fillRect(186, 142, MW - 210, 2); text(c, 'Complete checkout', 190, 193, 30, { w: 640, fill: '#12894c', track: -0.03 }); } });
    const wa = st.piece({ w: 84, h: 84, r: 42, k: K, d: 0.034, draw: (c) => c.drawImage(art.whatsapp, 12, 12, 60, 60) });
    const spill = st.halo({ size: 3.8, color: '#24e08c' });
    return (t, wave) => {
      const push = IN.reduce((a, u) => a + (t > u + 0.42 ? Math.exp(-(t - u - 0.42) * 7) * prog(t, u + 0.42, u + 0.47) : 0), 0) * off(t), y = 0.36 - 0.035 * push;
      s.put(node, { y, rx: -0.02 + 0.05 * push, ry: 0.01 * wave(1) }); node.open(0.4);
      const fl = spring(t, RUN, 0.85, 0.22) * off(t); node.part.live.rotation.x = Math.PI * fl; node.part.live.position.z += 0.2 * Math.sin(prog(t, RUN, RUN + 0.6, E.linear) * Math.PI);
      cards.forEach((g, i) => {
        const tt = t > 7.35 ? t - 8 : t, u = IN[i], come = show(tt, u - 1.25, 1e9, { dur: 1.0, bounce: 0.08 }), k = prog(tt, u, u + 0.45, E.exit), at = node.at(X(i) + CW / 2, 28 + CH / 2), leave = tt > 0 ? prog(tt, BACK - 0.1 + i * 0.06, BACK + 0.4 + i * 0.06, E.exit) : 0;
        const beat = Math.sin(prog(t, RUN - 0.35 + i * 0.1, RUN + 0.2 + i * 0.1, E.linear) * Math.PI);
        s.put(g, { x: at[0] * lerp(0.86, 1, k), y: lerp(0.8 + (1 - come) * 0.9, y + at[1], k) + leave * 1.6, z: lerp(0.62, 0.06, k) + 0.09 * beat + leave * 0.4, rx: lerp(-0.45, 0, k) - leave * 0.8, rz: lerp((i - 1) * -0.06, 0, k), s: tt > u - 1.25 && leave < 1 ? 1 : 0 });
      });
      const out = prog(t, SAY, SAY + 1.0, E.move) * (1 - prog(t, BACK - 0.1, BACK + 0.55, E.move)), done = spring(t, SAY + 0.75, 0.9, 0.12) * (1 - prog(t, BACK - 0.35, BACK, E.move));
      s.put(msg, { y: lerp(0.3, -0.45, out), z: lerp(-0.08, 0.1, clamp(done)), rx: 0.03 * clamp(done), s: out > 0.001 ? 1 : 0 });
      s.put(wa, { x: 0.62, y: -0.17, z: 0.16, ry: (1 - clamp(done)) * 1.4, s: done }); 
      spill.position.set(0, -0.2, -0.6); spill.set(0.7 * run(t));
    };
  },
});
