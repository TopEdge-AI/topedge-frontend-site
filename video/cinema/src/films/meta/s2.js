/** A blank in the message. The variable clicks into it, a shopper turns up, and the blank becomes her name. */
import { film, show, prog, spring, box, text, clamp, E } from '../../kit';

export default film({
  tone: 'sky', dur: 8, start: 1.7, still: 4.6,
  cam: [[0, { yaw: -0.16, pitch: 0.05 }], [2.3, { yaw: 0.12, pitch: 0.04, dist: 4.1 }, 2.2], [5.4, { yaw: -0.16, pitch: 0.05 }, 2.2]],
  build(s) {
    const card = s.card({ w: 410, h: 236, r: 34, d: 0.045, draw: (c) => {
      text(c, 'Hi', 34, 104, 66, { w: 600, track: -0.04 });
      box(c, 110, 38, 272, 92, 24, '#e4e1ea'); c.setLineDash([11, 8]); c.lineCap = 'round'; box(c, 112, 40, 268, 88, 22, null, '#bdb8c9', 3); c.setLineDash([]);
      box(c, 36, 160, 330, 16, 8, '#dcd8e2'); box(c, 36, 188, 210, 16, 8, '#dcd8e2');
    } });
    const token = s.card({ w: 260, h: 80, r: 20, d: 0.06, edge: 0x2b74c9, parent: card,
      draw: (c) => text(c, '{{first_name}}', 130, 52, 35, { w: 600, align: 'center', fill: '#fff', track: -0.02 }),
      back: (c) => { box(c, 0, 0, 260, 80, 0, '#2b74c9'); text(c, 'Priya', 130, 59, 60, { w: 600, align: 'center', fill: '#fff', track: -0.04 }); } });
    const priya = s.person('priya', { size: 0.52 });
    return (t, wave) => {
      const hit = Math.sin(prog(t, 1.05, 1.5, E.linear) * Math.PI);
      s.put(card, { y: -0.12 + 0.012 * wave(2), z: 0.1 - 0.05 * hit, rx: -0.03 });
      const inn = spring(t, 0.55, 0.95, 0.12) * (1 - prog(t, 6.9, 7.8, E.move)), flip = spring(t, 3.0, 0.85, 0.18) * (1 - prog(t, 6.15, 6.95, E.move));
      s.put(token, { x: 0.164 + (1 - inn) * 0.5, y: 0.136 - (1 - inn) * 0.95, z: 0.045 + (1 - clamp(inn)) * 0.7 + 0.24 * Math.sin(clamp(flip) * Math.PI), rx: -Math.PI * flip, ry: (1 - clamp(inn)) * -0.8, s: inn > 0.004 ? clamp(inn * 2.4) : 0 });
      const p = show(t, 2.3, 6.5, { dur: 0.95, bounce: 0.18, leave: 0.8 });
      s.put(priya, { x: 0.5 + (1 - p) * 0.3, y: 0.55 + (1 - p) * 0.9, z: 0.22, ry: -0.1 + (1 - clamp(p)) * 1.4, s: p > 0.004 ? 1 : 0 });
    };
  },
});
