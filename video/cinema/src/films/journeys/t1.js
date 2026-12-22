/** Building a journey: cart and wait are there, a finger drops the WhatsApp block into the gap, and it runs. */
import { film, show, prog, keys, lerp, clamp, spring, E } from '../../kit';
import { clock } from './parts.mjs';

export default film({
  tone: 'violet', dur: 6, start: 0.2, still: 2.9,
  cam: [[0, { yaw: -0.16, pitch: 0.05 }], [0.6, { yaw: 0.12, dist: 4.2 }, 2.4], [4.6, { yaw: -0.16, pitch: 0.05 }, 1.3]],
  build(s) {
    const cart = s.tile('shopping-cart', { size: 0.46, d: 0.11 }), wait = clock(s, { size: 0.46 }), chat = s.tile('whatsapp', { size: 0.46, d: 0.11, pad: 0.17 });
    const a = s.cable([[0, 0.44, 0.1], [0, 0.32, 0.1], [0, 0.2, 0.1]], { r: 0.018, bead: 0.001 }), b = s.cable([[0, -0.16, 0.1], [0, -0.28, 0.1], [0, -0.44, 0.1]], { r: 0.018, bead: 0.001 });
    const bead = s.cable([[0, 0.62, 0.1], [0, 0, 0.1], [0, -0.62, 0.1]], { r: 0.0001, bead: 0.05 }), f = s.finger();
    const slot = s.card({ w: 200, h: 200, r: 54, d: 0.012, k: 0.0024, edge: 0xd9cbfb, draw: (c) => { c.setLineDash([16, 13]); c.lineCap = 'round'; c.strokeStyle = s.tone.deep; c.lineWidth = 5; c.beginPath(); c.roundRect(12, 12, 176, 176, 46); c.stroke(); c.setLineDash([]); } });
    a.set(1);
    const bump = (t, at) => Math.sin(prog(t, at, at + 0.45, E.linear) * Math.PI);
    return (t) => {
      s.put(cart, { y: 0.62, z: 0.1, s: 1 + 0.1 * bump(t, 2.6) });
      s.put(wait, { y: 0, z: 0.1, s: 1 + 0.1 * bump(t, 3.05) }); wait.set(prog(t, 3.0, 3.7, E.move) - prog(t, 4.75, 5.5, E.move));
      s.put(slot, { y: -0.62, z: 0.03 });
      const drag = prog(t, 0.5, 1.6, E.move), snap = spring(t, 1.62, 0.5, 0.35), out = prog(t, 5.0, 5.7, E.move);
      const lift = Math.sin(drag * Math.PI) * 0.25 + 0.14 * (1 - snap) * (drag > 0) * 1;
      // it leaves to the right and is waiting there again at the loop
      const x = lerp(0.56, 0, drag) + out * 0.56, y = lerp(-0.4, -0.62, drag) + out * 0.22;
      s.put(chat, { x, y, z: 0.12 + lift + Math.sin(out * Math.PI) * 0.2, rz: lerp(-0.12, 0, snap) - out * 0.12, ry: lerp(-0.25, 0, snap) - out * 0.25, s: 1 + 0.16 * bump(t, 3.95) });
      b.set(prog(t, 1.75, 2.2, E.move) * (1 - prog(t, 4.75, 5.05, E.move)));
      bead.ball(keys(t, [[2.6, 0], [3.1, 0.5], [3.55, 0.5], [4.05, 1]])); bead.set(0);
      const seen = show(t, 0.1, 2.15, { bounce: 0 }), off = 1 - clamp(seen);
      f.set(x + 0.05 + off * 0.2, y - 0.08 - off * 0.25, 0.2 + lift, prog(t, 0.35, 0.5) * (1 - prog(t, 1.6, 1.8)), seen);
    };
  },
});
