/** Handoff: the bot turns into a person, and the order comes along. */
import { film, show, prog, spring, text, icon, image, box, clamp, E } from '../../kit';

export default film({
  tone: 'emerald', dur: 6, start: 0.9, still: 3.9,
  cam: [[0, { yaw: -0.1, dist: 4.1 }]],
  build(s) {
    const disc = (c, bg) => { c.beginPath(); c.arc(100, 100, 100, 0, 7); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(100, 100, 91, 0, 7); c.fillStyle = bg; c.fill(); };
    const face = s.card({ w: 200, h: 200, r: 100, d: 0.09, draw: (c) => { disc(c, '#0a4227'); icon(c, 'bot', 46, 40, 108, '#fff', 1.7); }, back: (c, _t) => {
      disc(c, '#ffd58c'); c.save(); c.beginPath(); c.arc(100, 100, 91, 0, 7); c.clip();
      c.fillStyle = '#128a58'; c.beginPath(); c.ellipse(100, 186, 66, 62, 0, 0, 7); c.fill();
      c.fillStyle = '#b87350'; box(c, 86, 104, 28, 34, 12, '#a5633f'); c.beginPath(); c.ellipse(100, 82, 31, 37, 0, 0, 7); c.fillStyle = '#b87350'; c.fill();
      c.fillStyle = '#2b1a16'; c.beginPath(); c.moveTo(66, 92); c.quadraticCurveTo(56, 34, 102, 36); c.quadraticCurveTo(146, 36, 134, 92); c.quadraticCurveTo(132, 66, 112, 58); c.quadraticCurveTo(82, 66, 72, 74); c.quadraticCurveTo(68, 80, 66, 92); c.fill(); c.restore();
    } });
    const ask = s.card({ w: 250, h: 74, r: 30, edge: 0xd6f7c6, draw: (c) => text(c, 'I need a person', 125, 46, 28, { w: 500, align: 'center' }) });
    const order = s.card({ w: 300, h: 124, r: 26, d: 0.03, draw: (c) => { image(c, s.art.photo, 14, 14, 88, 96, 16, 0.3); text(c, '#1042', 122, 60, 42, { w: 600, track: -0.04 }); box(c, 122, 80, 140, 13, 6.5, '#d9e6de'); } });
    return (t, wave) => {
      const turn = spring(t, 1.75, 1.1, 0.18) + spring(t, 5.1, 0.95, 0.1) * 1; // 0 bot, 1 person, 2 bot again
      const hold = Math.sin(clamp((t - 1.75) / 0.8) * Math.PI) + Math.sin(clamp((t - 5.1) / 0.8) * Math.PI);
      s.put(face, { y: 0.24 + 0.01 * wave(1), z: 0.12 + 0.3 * hold, rx: (t > 5.97 ? 2 : turn) * Math.PI, s: 1.12 });
      const a = show(t, 0.35, 1.75, { bounce: 0.24, leave: 0.45 });
      s.put(ask, { x: 0, y: -0.5 - (1 - clamp(a)) * 0.18, z: 0.3, rz: (1 - clamp(a)) * -0.12, s: a < 0.12 ? 0 : a });
      const o = show(t, 2.45, 5.35, { dur: 1, bounce: 0.2, leave: 0.7 });
      s.put(order, { y: -0.5 - (1 - clamp(o)) * 0.5, z: 0.32, rx: (1 - clamp(o)) * -0.9, s: o < 0.12 ? 0 : o });
    };
  },
});
