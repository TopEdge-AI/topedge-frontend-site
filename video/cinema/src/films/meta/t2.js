/** A blueprint: drop the product on it, turn it over, and the message is already written. */
import { film, prog, spring, keys, box, text, image, wrapText, icon, lerp, clamp, E, GREEN } from '../../kit';

export default film({
  tone: 'sky', dur: 6, start: 0.3, still: 3.7,
  cam: [[0, { yaw: 0.14, pitch: 0.05 }], [1.7, { yaw: -0.12, pitch: 0.03, dist: 4.2 }, 1.8], [4.4, { yaw: 0.14, pitch: 0.05 }, 1.5]],
  build(s) {
    const W = 270, H = 350, dash = (c, x, y, w, h, r) => { c.setLineDash([11, 8]); c.lineCap = 'round'; box(c, x, y, w, h, r, null, 'rgba(255,255,255,.92)', 3.4); c.setLineDash([]); };
    const card = s.card({ w: W, h: H, r: 28, d: 0.035, k: 0.0044, edge: 0x2b74c9,
      draw: (c) => {
        c.strokeStyle = 'rgba(255,255,255,.13)'; c.lineWidth = 1; for (let i = 1; i < 18; i++) { c.beginPath(); c.moveTo(i * 20 - 5, 0); c.lineTo(i * 20 - 5, H); c.moveTo(0, i * 20 - 5); c.lineTo(W, i * 20 - 5); c.stroke(); }
        dash(c, 18, 18, W - 36, 180, 16); dash(c, 18, 216, 190, 20, 10); dash(c, 18, 248, 140, 20, 10); dash(c, 18, 288, W - 36, 44, 14);
      },
      back: (c) => {
        box(c, 0, 0, W, H, 0, '#fff'); image(c, s.art.photo, 12, 12, W - 24, 186, 18, 0.3);
        c.font = '650 26px Geist'; c.letterSpacing = '-0.6px';
        wrapText(c, 'Your cart is saved, Priya', W - 40).forEach((r, i) => text(c, r, 20, 234 + i * 31, 26, { w: 650, track: -0.023 }));
        c.fillStyle = '#ebe8ee'; c.fillRect(0, 288, W, 1.5); text(c, 'Complete checkout', W / 2, 327, 24, { w: 600, align: 'center', fill: GREEN, track: -0.02 });
      } });
    const shirt = s.shirt({ size: 0.72, parent: card });
    return (t, wave) => {
      const flip = spring(t, 2.05, 1.05, 0.13) * (1 - prog(t, 4.85, 5.75, E.move));
      const drop = spring(t, 0.75, 0.95, 0.16), press = Math.sin(prog(t, 1.0, 1.5, E.linear) * Math.PI);
      s.put(card, { y: 0.015 * wave(1), z: 0.1 - 0.05 * press + 0.35 * Math.sin(clamp(flip) * Math.PI), rx: -0.03 - Math.PI * flip });
      s.put(shirt, { x: (1 - drop) * 0.5, y: 0.3 + (1 - drop) * 0.75, z: 0.06 + (1 - drop) * 0.9, ry: (1 - drop) * -0.9, rz: (1 - drop) * 0.25, s: t > 0.75 && t < 3.6 && flip < 0.62 ? clamp(drop * 3) : 0 });
    };
  },
});
