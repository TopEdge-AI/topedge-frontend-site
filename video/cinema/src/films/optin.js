/**
 * Opt-in tools, 12.6 s. 0 words. 2.1 a prize wheel: she spins, it lands on 10% off.
 * 6.9 words. 8.4 she ticks the box herself, and WhatsApp joins her card.
 */
import { film, show, prog, spring, tapAt, text, box, image, clamp, lerp, E } from '../kit';
import { wheel } from './optin/parts.mjs';

export default film({
  tone: 'amber', dur: 12.6, start: 0.85, still: 6.1,
  words: [{ at: 0, to: 2.1, lines: ['She was about', 'to leave.'] }, { at: 6.9, to: 8.5, lines: ['Now she wants', 'to hear from you.'] }],
  cam: [[0, { yaw: -0.24, dist: 4.4 }], [2.6, { yaw: 0.12, dist: 4.1 }, 2.6], [5.2, { yaw: 0.0, dist: 3.5, at: [0, 0.22, 0] }, 1.2], [6.9, { yaw: 0.14, dist: 4.1 }, 0.2], [8.9, { yaw: -0.24, dist: 4.4 }, 3]],
  build(s) {
    const w = wheel(s, [
      { share: 1 / 6, bg: '#e8682c', fg: '#ffffff', label: '10%', sub: 'off' }, { share: 1 / 6, bg: '#ffffff', fg: '#573600', icon: 'truck' },
      { share: 1 / 6, bg: '#ffd58c', fg: '#573600', label: '5%', sub: 'off' }, { share: 1 / 6, bg: '#ffffff', fg: '#573600', icon: 'gift' },
      { share: 1 / 6, bg: '#e8682c', fg: '#ffffff', icon: 'shirt' }, { share: 1 / 6, bg: '#ffffff', fg: '#573600', label: '5%', sub: 'off' },
    ], { R: 0.6 });
    const f = s.finger({ size: 0.12 });
    const card = s.card({ w: 340, h: 380, r: 44, d: 0.035, draw: (c, t) => {
      image(c, s.art.priya, 100, 34, 140, 140, 70, 0.4);
      text(c, 'Priya Sharma', 170, 222, 36, { w: 600, align: 'center', track: -0.035 });
      const k = clamp(spring(t, 9.95, 0.5, 0.3), 0, 1.2), on = prog(t, 9.92, 10.1);
      box(c, 24, 264, 292, 88, 26, on > 0.5 ? '#def5e6' : '#f5f1e9');
      box(c, 42, 282, 52, 52, 15, '#ffffff', '#cfc7b8', 3);
      if (k > 0) { c.save(); c.translate(68, 308); c.scale(k, k); box(c, -27, -27, 54, 54, 16, '#16a45c'); c.strokeStyle = '#fff'; c.lineWidth = 6.5; c.lineCap = c.lineJoin = 'round'; c.setLineDash([48]); c.lineDashOffset = 48 * (1 - prog(t, 10.0, 10.35)); c.beginPath(); c.moveTo(-13, 1); c.lineTo(-4, 10); c.lineTo(14, -9); c.stroke(); c.restore(); }
      text(c, 'WhatsApp me', 114, 318, 29, { w: 600, track: -0.03 });
    } });
    const wa = s.tile('whatsapp', { size: 0.36, pad: 0.12 });
    const FROM = w.angleTo(3) + 0.12, TO = w.angleTo(0) + Math.PI * 6;
    const angle = (t) => lerp(FROM, TO, prog(t, 3.3, 5.45, (x) => 1 - Math.pow(1 - x, 3.2))) - 0.24 * Math.sin(prog(t, 2.85, 3.38, E.linear) * Math.PI);
    return (t, wave) => {
      const k = show(t, 2.05, 6.9, { dur: 1.1, bounce: 0.14, leave: 0.8 });
      s.put(w, { y: -0.02 - (1 - clamp(k)) * 0.5, z: 0, ry: (1 - clamp(k)) * -1.4, s: k < 0.04 ? 0 : k });
      const a = angle(t); w.turn(a); w.flap(w.bend(a, (angle(t + 0.01) - angle(t - 0.01)) / 0.02) + 0);
      const win = spring(t, 5.5, 0.7, 0.28); w.pull(0, 0.12 * win, 0.02 * win, 1 + 0.13 * win);
      const swipe = prog(t, 3.05, 3.4, E.move), seen = show(t, 2.65, 3.85, { bounce: 0, leave: 0.4 }), fa = lerp(0.95, 2.0, swipe);
      const g = show(t, 9.0, 10.75, { bounce: 0, leave: 0.45, dur: 0.8 });
      if (t < 5) f.set(Math.sin(fa) * 0.5, Math.cos(fa) * 0.5 - 0.02, 0.1, prog(t, 2.9, 3.05) * (1 - prog(t, 3.38, 3.5)), seen);
      else f.set(-0.4 + (1 - clamp(g)) * 0.4, -0.52 - (1 - clamp(g)) * 0.35, 0.2, tapAt(t, 9.92), g);
      const c = show(t, 8.45, 12.55, { dur: 1.05, bounce: 0.15, leave: 0.75 });
      s.put(card, { y: -(1 - clamp(c)) * 0.4, z: 0.14, ry: (1 - clamp(c)) * -1.3 + 0.03 * wave(2), s: (c < 0.04 ? 0 : c) * 0.98 });
      const m = show(t, 10.45, 12.35, { bounce: 0.3, leave: 0.6 });
      s.put(wa, { x: 0.37, y: 0.27 - (1 - clamp(m)) * 0.1, z: 0.3 + (1 - clamp(m)) * 0.5, rz: -0.1, ry: (1 - clamp(m)) * 1.8, s: m < 0.04 ? 0 : m });
    };
  },
});
