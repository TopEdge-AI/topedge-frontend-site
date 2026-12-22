/** No code: one flick of a switch on the Shopify store and the eye opens. */
import { film, prog, spring, show, tapAt, lerp, clamp, E } from '../../kit';

export default film({
  tone: 'teal', dur: 6, start: 0.4, still: 3,
  cam: [[0, { yaw: -0.14, pitch: 0.05 }], [1.2, { yaw: 0.12, pitch: 0.04, dist: 4.1 }, 2.2], [4.1, { yaw: -0.14, pitch: 0.05 }, 1.7]],
  build(s) {
    const eye = s.card({ w: 260, h: 200, r: 50, d: 0.09, draw: (c, t) => {
      const o = clamp(spring(t, 1.75, 0.8, 0.25), 0, 1.15) * (1 - prog(t, 5.15, 5.6, E.move)) * (1 - 0.95 * Math.sin(prog(t, 3.9, 4.15, E.linear) * Math.PI));
      const look = 20 * (prog(t, 2.35, 2.7, E.move) - 2 * prog(t, 3.0, 3.4, E.move) + prog(t, 3.85, 4.05, E.move)), up = lerp(34, -66, o);
      const lid = () => { c.beginPath(); c.moveTo(42, 100); c.bezierCurveTo(85, 100 + up, 175, 100 + up, 218, 100); c.bezierCurveTo(175, 100 + Math.max(34, 66 * o), 85, 100 + Math.max(34, 66 * o), 42, 100); c.closePath(); };
      if (o > 0.04) { c.save(); lid(); c.clip(); c.beginPath(); c.arc(130 + look, 100, 34, 0, 7); c.fillStyle = s.tone.deep; c.fill(); c.beginPath(); c.arc(130 + look, 100, 15, 0, 7); c.fillStyle = '#062e2b'; c.fill(); c.beginPath(); c.arc(140 + look, 90, 7, 0, 7); c.fillStyle = '#fff'; c.fill(); c.restore(); }
      if (o < 0.3) { c.globalAlpha = 1 - o / 0.3; c.lineWidth = 9; c.lineCap = 'round'; c.strokeStyle = '#9aaba9'; for (const [x, y, dx] of [[78, 121, -9], [113, 126, -3], [147, 126, 3], [182, 121, 9]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, y + 22); c.stroke(); } c.globalAlpha = 1; }
      lid(); c.lineWidth = 11; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = o > 0.3 ? '#07403b' : '#9aaba9'; c.stroke();
    } });
    const shop = s.tile('shopify', { size: 0.36 }), sw = s.toggle({ size: 1.15 }), f = s.finger({ size: 0.1 });
    return (t, wave) => {
      const on = spring(t, 1.5, 0.5, 0.15) * (1 - prog(t, 5.1, 5.45, E.move)), pop = Math.sin(prog(t, 1.75, 2.3, E.linear) * Math.PI);
      s.put(eye, { y: 0.24 + 0.01 * wave(1), z: 0.12 + pop * 0.12, s: 1.08 });
      s.put(shop, { x: -0.52, y: 0.64, z: 0.3, ry: 0.15, rz: 0.06 });
      s.put(sw, { y: -0.56, z: 0.14 }); sw.set(on);
      const seen = show(t, 0.55, 2.2, { bounce: 0 }), v = clamp(seen);
      f.set(lerp(-0.16, 0.18, prog(t, 1.45, 1.75, E.move)), -0.56 - (1 - v) * 0.35, 0.29, tapAt(t, 1.5), seen);
    };
  },
});
