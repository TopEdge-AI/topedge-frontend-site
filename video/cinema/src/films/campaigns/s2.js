/**
 * Step 2, Message, 8 s. The campaign has one empty place for a template. "Diwali Sale 2026", still in review, is offered first:
 * the place will not take it and it is pushed back out. "Cart Recovery 1", approved, slides in, the place seals and Send wakes up.
 */
import { film, show, tapAt, image } from '../../kit';
import { silk, text, icon, box, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { rim, tick, violet, LILAC, GREENBG, GREENFG } from '../journeys/parts.mjs';

const K = 0.0028, A = 0.95, HIT = 1.8, B = 3.2, IN = 4.15, SEND = 4.65, BACK = 6.75, W = 316, H = 386;
export default film({
  tone: 'sky', dur: 8, start: 0.1, still: 5.4, bloom: 1, fov: 24, room: silk('sky'),
  cam: [
    [0, { yaw: 0.02, pitch: 0.12, dist: 4.15, at: [0, 0, 0], open: 0.022 }],
    [0.7, { yaw: -0.24, pitch: 0.08, dist: 3.35, at: [-0.16, 0.04, 0.1], open: 0.032, roll: -0.02 }, 1.3],
    [2.95, { yaw: 0.24, pitch: 0.08, dist: 3.4, at: [0.18, 0.04, 0.1], open: 0.032, roll: 0.02 }, 1.5],
    [4.3, { yaw: 0.03, pitch: 0.07, dist: 3.75, at: [0, 0, 0.05], open: 0.024 }, 1.4],
    [6.5, { yaw: 0.02, pitch: 0.12, dist: 4.15, at: [0, 0, 0], open: 0.022 }, 1.4],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t) => prog(t, BACK, BACK + 0.8, E.move);
    const no = (t) => prog(t, HIT, HIT + 0.12) * (1 - prog(t, HIT + 1.05, HIT + 1.4)), yes = (t) => prog(t, IN, IN + 0.3) * (1 - home(t));
    const p = st.panel({ w: 380, h: 560, r: 40, k: K, d: 0.06, base: (c, t) => {
      text(c, 'Message', 32, 52, 29, { w: 650, track: -0.035 });
      box(c, 30, 74, 320, 390, 30, '#f1eef6'); const n = no(t), y = yes(t);
      c.setLineDash([11, 9]); c.strokeStyle = n > 0.3 ? '#e4484f' : '#c9bfdd'; c.lineWidth = 3; c.beginPath(); c.roundRect(32, 76, 316, 386, 28); c.stroke(); c.setLineDash([]);
      icon(c, n > 0.3 ? 'lock' : 'message-circle', 158, 206, 64, n > 0.3 ? '#e4484f' : '#b9b0c8', 1.7); text(c, n > 0.3 ? 'Not approved yet' : 'Approved templates', 190, 312, 24, { w: 580, align: 'center', fill: n > 0.3 ? '#c22f37' : '#857e93' }); if (n <= 0.3) text(c, 'only', 190, 342, 24, { w: 580, align: 'center', fill: '#857e93' });
    }, parts: {
      go: { x: 30, y: 480, w: 320, h: 60, r: 30, z: 0.1, d: 0.03, bg: '#e9e6ee', draw: (c, t) => { const k = prog(t, SEND, SEND + 0.35) * (1 - home(t)); if (k) { c.save(); c.beginPath(); c.arc(160, 30, k * 190, 0, 7); c.clip(); violet(c, 320, 60); c.restore(); } const fg = k > 0.5 ? '#fff' : '#928b9f'; icon(c, k > 0.5 ? 'send' : 'lock', 70, 18, 24, fg, 2.3); text(c, 'Send campaign', 106, 39, 24, { w: 630, fill: fg, track: -0.02 }); } },
    } });
    const card = (name, title, line, btn, ok) => st.piece({ w: W, h: H, r: 28, k: K, d: 0.032, res: 3, draw: (c, t) => {
      rim(c, W, H, 28, ok ? yes(t) : no(t), ok ? OK : '#e4484f');
      const g = ok ? GREENBG : '#fff1d8'; box(c, 14, 14, W - 28, 50, 25, g); if (ok) tick(c, 34, 31, 20, 1, GREENFG, 4.4); else icon(c, 'clock', 30, 26, 26, '#a36200', 2.4); text(c, ok ? 'Approved' : 'In review', 68, 47, 23, { w: 640, fill: ok ? GREENFG : '#8a5200' });
      if (ok) image(c, art.photo, 14, 76, W - 28, 150, 18, 0.14); else { const q = c.createLinearGradient(14, 76, 300, 226); q.addColorStop(0, '#ff9a4d'); q.addColorStop(1, '#e8476f'); box(c, 14, 76, W - 28, 150, 18, q); text(c, 'Diwali Sale', W / 2, 146, 36, { w: 680, align: 'center', fill: '#fff', track: -0.04 }); text(c, '2026', W / 2, 188, 30, { w: 600, align: 'center', fill: '#ffe9d6' }); }
      text(c, title, 20, 266, 24, { w: 640, track: -0.03 }); text(c, line, 20, 298, 22, { fill: '#5f5a69' }); c.fillStyle = HAIR; c.fillRect(14, 322, W - 28, 2); text(c, btn, W / 2, 361, 23, { w: 640, align: 'center', fill: OK, track: -0.02 });
    } });
    const bad = card('', 'Diwali sale is live', 'Hi {{first_name}}', 'Shop now', 0), good = card('', 'Your cart is saved', 'Hi {{first_name}}', 'Complete checkout', 1);
    const spill = st.halo({ size: 3.8, color: '#22e08a' }), red = st.halo({ size: 2.8, color: '#ff4b4b' }), f = s.finger({ size: 0.12 });
    return (t, wave) => {
      const g = home(t), shut = t > HIT ? Math.exp(-(t - HIT) * 4.5) * Math.sin((t - HIT) * 24) : 0, thud = t > IN ? Math.exp(-(t - IN) * 7) : 0;
      s.put(p, { y: 0.005 * wave(1), rz: 0.012 * shut, ry: 0.03 * shut, z: -0.03 * thud * (1 - g) }); p.open(0.35, { go: 0.05 * prog(t, SEND, SEND + 0.3) * (1 - g) });
      const slot = p.at(190, 269), X = 1.06;
      // in review: carried up to the place, refused, set down again further back
      const go = prog(t, A, HIT, E.exit) * (1 - spring(t, HIT + 0.05, 0.7, 0.12)), far = prog(t, HIT + 0.3, HIT + 1.2, E.move) * (1 - g);
      s.put(bad, { x: lerp(-X, -0.33, go) - 0.12 * far, y: 0.03 + 0.05 * go, z: 0.05 + 0.3 * go - 0.25 * far, ry: lerp(0.3, 0.12, go) + 0.12 * far, rz: 0.03 + 0.06 * shut });
      const inn = prog(t, B, IN, E.move) * (1 - g), arc = Math.sin(inn * Math.PI);
      s.put(good, { x: lerp(X, slot[0], inn), y: lerp(0.03, slot[1], inn) + 0.05 * arc, z: lerp(0.05, 0.06, inn) + 0.34 * arc, ry: lerp(-0.3, 0, inn), rz: -0.03 * (1 - inn) - 0.04 * arc });
      spill.position.set(0, 0, -0.75); spill.set(0.8 * yes(t)); red.position.set(-0.2, 0, -0.72); red.set(0.5 * no(t));
      const one = t < 2.6, seen = one ? show(t, 0.4, HIT + 0.3, { bounce: 0, dur: 0.5 }) : show(t, 2.75, IN + 0.45, { bounce: 0, dur: 0.45 }), m = one ? bad : good, grip = one ? prog(t, A - 0.15, A) * (1 - prog(t, HIT, HIT + 0.15)) : prog(t, B - 0.15, B) * (1 - prog(t, IN, IN + 0.2));
      f.set(m.position.x + 0.12 + (1 - clamp(seen)) * 0.3, m.position.y - 0.05 - (1 - clamp(seen)) * 0.3, m.position.z + 0.05, grip, clamp(seen));
    };
  },
});
