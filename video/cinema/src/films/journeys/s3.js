/**
 * Return and leave, 8 s. The store page is open on Sky Linen Shirt. The pointer goes for the close button, the page swings
 * away like a door, and behind it the journey is already running: "Product viewed" lights, 2h passes on the dial,
 * and her message arrives. Then she is back on the page.
 */
import { film, show, tapAt, image } from '../../kit';
import { silk, text, icon, box, MUTE, HAIR, OK, VIOLET, clamp, lerp, prog, spring, E } from '../../studio';
import { glyph, rim, tick, LILAC, DEEP, GREENBG, GREENFG, violet } from './parts.mjs';

const K = 0.0028, LEAVE = 1.55, FIRE = 2.7, WAIT = 3.2, SEND = 4.7, BACK = 6.8;
export default film({
  tone: 'violet', dur: 8, start: 0.1, still: 5.7, bloom: 1, fov: 24, room: silk('coral'),
  cam: [
    [0, { yaw: -0.18, pitch: 0.06, dist: 3.75, at: [0, 0, 0.1], open: 0.024 }],
    [0.5, { yaw: 0.02, pitch: 0.05, dist: 3.15, at: [0.1, 0.12, 0.1], open: 0.03 }, 1.2],
    [1.7, { yaw: 0.28, pitch: 0.06, dist: 3.35, at: [0, 0.12, 0], open: 0.03, roll: 0.015 }, 1.6],
    [4.3, { yaw: -0.16, pitch: 0.05, dist: 3.65, at: [0, -0.14, 0.1], open: 0.026, roll: -0.01 }, 1.5],
    [6.7, { yaw: -0.18, pitch: 0.06, dist: 3.75, at: [0, 0, 0.1], open: 0.024 }, 1.2],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    const door = new s.Group(); s.stage.add(door);
    const W = 540, H = 520, home = (t) => prog(t, BACK, BACK + 0.9, E.move);
    const page = st.panel({ w: W, h: H, r: 34, k: K, d: 0.045, parent: door, base: (c, t) => {
      box(c, 0, 0, W, 64, 0, '#efeaf0'); box(c, 24, 14, 380, 38, 19, '#fff'); icon(c, 'lock', 40, 23, 19, '#7b7584', 2.3); text(c, 'urbanthread.in', 68, 40, 21, { fill: '#4a4554' });
      const hot = tapAt(t, LEAVE); box(c, W - 62, 13, 40, 40, 13, hot > 0.2 ? '#f0484f' : '#e2dbe4'); icon(c, 'x', W - 54, 21, 24, hot > 0.2 ? '#fff' : '#4a4554', 2.8);
      text(c, 'Sky Linen Shirt', 300, 126, 30, { w: 650, track: -0.035 }); text(c, 'Size M', 300, 160, 22, { fill: MUTE });
      text(c, '₹2,419', 300, 226, 44, { w: 650, track: -0.04 });
    }, parts: {
      shot: { x: 24, y: 88, w: 254, h: 404, r: 24, z: 0.12, draw: (c) => image(c, art.photo, 0, 0, 254, 404, 0, 0.3) },
      add: { x: 300, y: 428, w: 216, h: 64, r: 32, z: 0.14, d: 0.026, bg: '#17131f', draw: (c) => text(c, 'Add to cart', 108, 41, 24, { w: 620, align: 'center', fill: '#fff' }) },
    } });
    const entry = st.piece({ w: 500, h: 124, r: 30, k: K, d: 0.04, draw: (c, t) => {
      const k = prog(t, FIRE, FIRE + 0.3); box(c, 0, 0, 500, 124, 0, '#faf8ff'); rim(c, 500, 124, 30, k); if (k) { c.globalAlpha = k; } glyph(c, 'zap', 24, 28, 68, { bg: k > 0.5 ? VIOLET : '#ece5ff', fg: k > 0.5 ? '#fff' : VIOLET }); c.globalAlpha = 1;
      text(c, 'Product viewed', 114, 58, 31, { w: 650, track: -0.035 }); text(c, 'Browse abandonment', 114, 92, 22.5, { fill: '#5f5a69' });
    } });
    const wait = st.piece({ w: 500, h: 124, r: 30, k: K, d: 0.034, draw: (c, t) => {
      const k = prog(t, WAIT, SEND - 0.25, E.move); rim(c, 500, 124, 30, k > 0 && k < 1 ? 1 : 0.4 * (k >= 1 ? 1 : 0));
      c.lineWidth = 9; c.lineCap = 'round'; c.strokeStyle = '#ece5ff'; c.beginPath(); c.arc(64, 62, 33, 0, 7); c.stroke(); c.strokeStyle = VIOLET; if (k > 0.002) { c.beginPath(); c.arc(64, 62, 33, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); c.stroke(); }
      const a = -Math.PI / 2 + k * Math.PI * 4; c.lineWidth = 5; c.strokeStyle = DEEP; c.beginPath(); c.moveTo(64, 62); c.lineTo(64 + Math.cos(a) * 19, 62 + Math.sin(a) * 19); c.stroke();
      text(c, 'Wait', 124, 74, 31, { w: 650, track: -0.035 }); const m = Math.round(k * 120); text(c, `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`, 476, 77, 40, { w: 640, align: 'right', track: -0.035, fill: DEEP });
    } });
    const msg = st.piece({ w: 500, h: 186, r: 32, k: K, d: 0.034, res: 3, draw: (c) => {
      box(c, 0, 0, 500, 186, 0, '#fff'); image(c, art.photo, 18, 18, 116, 150, 20, 0.25); c.drawImage(art.whatsapp, 154, 20, 34, 34); text(c, 'Urban Thread', 198, 46, 24, { w: 640, track: -0.03 }); text(c, 'now', 476, 45, 20, { fill: MUTE, align: 'right' });
      text(c, 'Still thinking it over, Priya?', 154, 90, 23.5); c.fillStyle = HAIR; c.fillRect(154, 112, 322, 2); text(c, 'View Sky Linen Shirt', 154, 151, 25, { w: 640, fill: OK, track: -0.02 });
    } });
    const wires = [0, 1].map(() => s.cable([[0, 0.07, 0], [0, -0.07, 0]], { r: 0.012, color: '#8d79d8' }));
    const spill = st.halo({ size: 3.6, color: '#8b5cff' }), f = s.finger({ size: 0.12 });
    return (t, wave) => {
      const g = home(t), press = tapAt(t, LEAVE), swing = prog(t, LEAVE + 0.12, LEAVE + 1.25, E.move) * (1 - g), hx = (W * K) / 2;
      // hinge on the left edge
      s.put(door, { x: -hx, y: 0.006 * wave(1), z: 0.1, ry: -swing * 1.75 });
      door.position.x -= 0.9 * swing; door.visible = swing < 0.97;
      page.position.x = hx; page.open(0.35 + 0.2 * swing); page.position.z = -0.02 * press;
      const seen = show(t, 0.45, 1.95, { bounce: 0, dur: 0.7 }), a = page.at(W - 42, 33);
      f.set(a[0] - (1 - clamp(seen)) * 0.4, a[1] + 0.0 - (1 - clamp(seen)) * 0.5, 0.17, press, clamp(seen));
      // behind the door
      const up = prog(t, SEND - 0.2, SEND + 0.8, E.move), gone = g;
      const show1 = t > LEAVE && gone < 0.985, dy = lerp(0.12, 0.3, up);
      const back = (k) => -0.35 * k;
      s.put(entry, { y: 0.24 + dy - 0.1, z: back(1 - prog(t, LEAVE + 0.2, FIRE, E.move)) + back(gone), s: show1 ? 1 : 0 });
      s.put(wait, { y: -0.2 + dy - 0.1, z: back(1 - prog(t, LEAVE + 0.3, FIRE + 0.1, E.move)) + back(gone), s: show1 ? 1 : 0 });
      wires[0].position.set(0, 0.02 + dy - 0.1, entry.position.z); wires[0].set(show1 ? 1 : 0);
      const m = spring(t, SEND, 1.05, 0.14); s.put(msg, { y: lerp(-0.2, -0.75, m) + dy - 0.1 + 0.02, z: lerp(-0.1, 0.1, clamp(m)) + back(gone), rx: (1 - clamp(m)) * -0.7, s: t > SEND && show1 ? 1 : 0 });
      wires[1].position.set(0, -0.43 + dy - 0.1, 0); wires[1].set(show1 ? prog(t, SEND + 0.1, SEND + 0.5) : 0);
      spill.position.set(0, 0.1, -0.75); spill.set(0.35 * prog(t, FIRE, FIRE + 0.4) * (1 - prog(t, WAIT, WAIT + 1)));
    };
  },
});
