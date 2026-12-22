/** Mystery discount: a coin scratches the silver away, the prize is under it, and the yes is kept. */
import { film, THREE, show, prog, spring, text, box, icon, clamp, lerp, E } from '../../kit';
import { solid } from './parts.mjs';

// the coin's path over the foil, in card points from the foil's centre
const PATH = [[-118, 34], [-86, -44], [-58, 46], [-26, -46], [4, 46], [34, -46], [64, 46], [92, -44], [122, 34]], A = 1.0, B = 3.3;
const at = (k) => { const x = clamp(k) * (PATH.length - 1), i = Math.min(PATH.length - 2, Math.floor(x)), u = E.move(x - i); return [lerp(PATH[i][0], PATH[i + 1][0], x - i), lerp(PATH[i][1], PATH[i + 1][1], u)]; };
const run = (t) => clamp((t - A) / (B - A));
export default film({
  tone: 'amber', dur: 8, start: 1.9, still: 4.4,
  cam: [[0, { yaw: -0.22, pitch: 0.08, dist: 3.9 }], [2.6, { yaw: 0.14, pitch: 0.05, dist: 3.6 }, 2.3], [6.0, { yaw: -0.22, pitch: 0.08, dist: 3.9 }, 1.9]],
  build(s) {
    const W = 360, H = 250, FX = 26, FY = 62, FW = 308, FH = 162, res = 2.6;
    const foil = new OffscreenCanvas(FW * res, FH * res), pen = foil.getContext('2d');
    const paintFoil = (c, t) => { // a sheet of silver with the coin's strokes rubbed out
      pen.setTransform(res, 0, 0, res, 0, 0); pen.globalCompositeOperation = 'source-over'; pen.clearRect(0, 0, FW, FH);
      box(pen, 0, 0, FW, FH, 18, '#b9b6b4'); pen.save(); pen.beginPath(); pen.roundRect(0, 0, FW, FH, 18); pen.clip();
      pen.strokeStyle = 'rgba(255,255,255,.34)'; pen.lineWidth = 7; for (let i = -10; i < 22; i++) { pen.beginPath(); pen.moveTo(i * 22, 0); pen.lineTo(i * 22 + 90, FH); pen.stroke(); }
      icon(pen, 'gift', FW / 2 - 36, FH / 2 - 36, 72, '#837d79', 1.8); pen.restore();
      const k = run(t); if (k > 0) { pen.globalCompositeOperation = 'destination-out'; pen.lineCap = pen.lineJoin = 'round'; pen.lineWidth = 58; pen.beginPath(); const n = Math.ceil(k * 260); for (let i = 0; i <= n; i++) { const [x, y] = at((i / n) * k); pen[i ? 'lineTo' : 'moveTo'](FW / 2 + x, FH / 2 + y); } pen.stroke(); pen.globalAlpha = 1 - 0; }
      c.save(); c.globalAlpha = 1 - prog(t, 3.3, 3.85, E.move); c.shadowColor = 'rgba(60,40,10,.35)'; c.shadowBlur = 5; c.shadowOffsetY = 2; c.drawImage(foil, FX, FY, FW, FH); c.restore();
    };
    const face = (c, t) => {
      box(c, 0, 0, W, H, 0, '#e8682c'); text(c, 'Urban Thread', W / 2, 43, 27, { w: 600, align: 'center', fill: '#ffffff', track: -0.03 });
      box(c, FX, FY, FW, FH, 18, '#fffaf0'); text(c, '10% off', W / 2, FY + 105, 76, { w: 700, align: 'center', fill: '#573600', track: -0.055 }); paintFoil(c, t);
    };
    const fresh = (t) => (t > 7.0 ? 0 : t); // the card turns over once, and comes back unscratched
    const card = s.card({ w: W, h: H, r: 30, d: 0.03, edge: 0xe8682c, draw: (c, t) => face(c, fresh(t)), back: (c, _t) => { box(c, 0, 0, W, H, 0, '#e8682c'); icon(c, 'gift', W / 2 - 50, H / 2 - 50, 100, '#ffd9bd', 1.6); } });
    const coin = s.coin({ size: 0.3 }), ok = s.medal('check', { size: 0.32 });
    const bitGeo = new THREE.BoxGeometry(0.026, 0.012, 0.004), bitMat = s.std({ color: 0xaaa6a3 }), bits = Array.from({ length: 16 }, (_, i) => { const m = solid(bitGeo, bitMat); card.add(m); return { m, k: (i + 0.6) / 16.5, a: i * 2.4 }; });
    return (t, wave) => {
      const turn = prog(t, 6.45, 7.65, E.move), scr = run(t) > 0 && run(t) < 1 ? 1 : 0;
      s.put(card, { y: 0.0, z: 0.1 + 0.35 * Math.sin(turn * Math.PI), rx: turn * Math.PI * 2 - 0.05, rz: 0.008 * scr * Math.sin(t * 22), s: 1.12 });
      const [x, y] = at(run(t)), k = s.K * 1.12, inn = show(t, 0.2, 4.1, { dur: 0.85, bounce: 0.08, leave: 0.75 }), o = 1 - clamp(inn);
      s.put(coin, { x: x * k + o * 0.75, y: -(y + FY + FH / 2 - H / 2) * k - 0.06 - o * 0.6, z: 0.24 + 0.35 * o, rx: -0.55 + o * 1.4, ry: 0.25, rz: -0.2, s: inn < 0.12 ? 0 : 1 - 0.4 * o });
      for (const { m, k: q, a } of bits) { const born = A + q * (B - A), d = t - born; m.visible = d > 0 && d < 0.8; if (!m.visible) continue; const [bx, by] = at(q); m.position.set((bx + 24 * Math.cos(a)) * s.K + Math.cos(a) * 0.16 * d, -(by + FY + FH / 2 - H / 2) * s.K + 0.25 * d - 1.5 * d * d, 0.03 + 0.26 * d); m.rotation.set(a + d * 9, d * 7, a); m.scale.setScalar(1 - prog(t, born + 0.5, born + 0.8)); }
      const m = show(t, 4.35, 6.4, { bounce: 0.32, leave: 0.55 });
      s.put(ok, { x: 0.6, y: 0.5, z: 0.36, ry: (1 - clamp(m)) * -2.2, s: m < 0.12 ? 0 : m });
    };
  },
});
