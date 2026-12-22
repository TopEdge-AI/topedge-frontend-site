/**
 * Buttons and branches, 8 s. One tap in the menu, and the camera rides the line it lights: through the order lookup,
 * out of the green "Found record" branch, to the message that gets sent.
 */
import { film, show, tapAt } from '../../kit';
import { silk, text, OK, clamp, prog, spring, E } from '../../studio';
import { choice, node, port, CW, CH } from './parts.mjs';

const TAP = 1.05, GO = 1.3, IN = 2.4, OUT = 3.25, END = 4.35, BACK = 6.3, K = 0.0026;
const A = [-1.75, 0.02], B = [0, -0.04], C = [1.72, 0.06], SW = 440, SH = 452, MW = 460, MH = 400;
export default film({
  tone: 'violet', dur: 8, start: 0.2, still: 5.4, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: 0.2, pitch: 0.06, dist: 3.65, at: [A[0] + 0.02, -0.02, 0.1], open: 0.03, roll: 0.015 }],
    [1.25, { yaw: 0.02, pitch: 0.04, dist: 3.3, at: [B[0] - 0.05, -0.03, 0.1], open: 0.032 }, 1.35],
    [3.2, { yaw: -0.2, pitch: 0.05, dist: 3.0, at: [C[0], C[1], 0.1], open: 0.03, roll: -0.015 }, 1.4],
    [6.0, { yaw: 0.2, pitch: 0.06, dist: 3.65, at: [A[0] + 0.02, -0.02, 0.1], open: 0.03, roll: 0.015 }, 1.95],
  ],
  build(s) {
    const { art } = s, st = s.studio, back = (t) => 1 - prog(t, BACK, BACK + 0.5);
    const hit = (t, at) => prog(t, at, at + 0.35) * back(t);
    const a = choice(st, K, { pick: (t) => hit(t, TAP), wired: (t) => hit(t, TAP) });
    const b = st.panel({ w: SW, h: SH, r: 34, k: K, d: 0.05, base: (c, t) => node(c, SW, SH, 'shopify', 'Shopify', 'Latest for this number', { foot: '· Order status', line: hit(t, IN) }), parts: {
      look: { x: 26, y: 116, w: SW - 52, h: 116, r: 20, z: 0.16, bg: '#f7f5fa', draw: (c, t) => { c.drawImage(art.shopify, 22, 28, 60, 60); const k = hit(t, IN + 0.1); c.globalAlpha = 1 - k; text(c, 'Order lookup', 104, 68, 28, { w: 560 }); c.globalAlpha = k; text(c, '#1042', 104, 53, 29, { w: 650 }); text(c, 'Sky Linen Shirt', 104, 87, 25, { fill: '#6d6878' }); c.globalAlpha = 1; } },
      yes: { x: 26, y: 246, w: SW - 52, h: 64, r: 18, z: 0.24, bg: '#f4f2f8', draw: (c, t) => { const k = hit(t, OUT - 0.35); c.globalAlpha = k; c.fillStyle = '#1aa665'; c.fillRect(0, 0, SW, 64); c.globalAlpha = 1; text(c, 'Found record', 24, 41, 27, { w: 620, fill: k > 0.5 ? '#fff' : '#0c7a45' }); port(c, SW - 84, 32, OK); } },
      no: { x: 26, y: 322, w: SW - 52, h: 64, r: 18, z: 0.12, bg: '#f4f2f8', draw: (c) => { text(c, 'No order on file', 24, 41, 27, { w: 560 }); port(c, SW - 84, 32, OK); } },
    } });
    const m = st.panel({ w: MW, h: MH, r: 34, k: K, d: 0.05, base: (c, t) => { node(c, MW, MH, 'message', 'Message', 'WhatsApp reply', { foot: '· Order update', line: hit(t, END) }); c.fillStyle = '#e6ddd0'; c.beginPath(); c.roundRect(26, 112, MW - 52, 224, 24); c.fill(); }, parts: {
      say: { x: 40, y: 128, w: MW - 80, h: 192, r: 22, z: 0.26, d: 0.026, draw: (c) => { text(c, 'Order #1042', 26, 52, 32, { w: 650, track: -0.03 }); text(c, 'Your Sky Linen Shirt', 26, 100, 30, { w: 460 }); text(c, 'is on its way to Pune.', 26, 142, 30, { w: 460 }); } },
    } });
    const wire = (p, q) => { const pts = [p, [p[0] + 0.16, p[1], 0.16], [q[0] - 0.16, q[1], 0.16], q]; return [s.cable(pts, { r: 0.009, color: '#c9bde6' }), s.cable(pts, { r: 0.0115, color: '#12a867', bead: 0.075 })]; };
    const ya = (CH / 2 - 350) * K, [d1, l1] = wire([A[0] + (CW / 2 - 66) * K, A[1] + ya, 0.12], [B[0] - (SW / 2) * K, B[1] + 0.12, 0.05]), [d2, l2] = wire([B[0] + (SW / 2 - 58) * K, B[1] + (SH / 2 - 278) * K, 0.12], [C[0] - (MW / 2) * K, C[1] + 0.02, 0.05]);
    const f = s.finger({ size: 0.13, parent: a }), spill = st.halo({ size: 4.4, color: '#35e89a' });
    return (t, wave) => {
      s.put(a, { x: A[0], y: A[1], ry: 0.03 }); s.put(b, { x: B[0], y: B[1] }); s.put(m, { x: C[0], y: C[1], ry: -0.03 });
      a.open(0.3, { b1: -0.04 * tapAt(t, TAP) + 0.03 }); b.open(0.3 + 0.35 * (spring(t, IN, 0.8, 0.3) - prog(t, IN + 0.3, IN + 1.3, E.move)), { yes: 0.09 * hit(t, OUT - 0.35) });
      const e = spring(t, END, 0.95, 0.24) * back(t); m.open(0.1 + 0.3 * e); m.part.say.scale.setScalar(lerpS(e));
      d1.set(1); d2.set(1); const k1 = prog(t, GO, IN, E.move), k2 = prog(t, OUT, END, E.move), z = back(t);
      l1.visible = l2.visible = z > 0.02; l1.set(k1 * z); l2.set(k2 * z); l1.ball(k1); l2.ball(k2);
      const seen = show(t, 0.1, GO + 0.35, { bounce: 0, dur: 0.6 }), at = a.at(CW / 2 + 20, 350), k = clamp(seen); f.set(at[0] + (1 - k) * 0.3, at[1] - (1 - k) * 0.3, 0.12, tapAt(t, TAP), k);
      spill.position.set(C[0], 0, -0.7); spill.set(0.95 * hit(t, END + 0.1));
    };
  },
});
const lerpS = (e) => 0.94 + 0.06 * e;
