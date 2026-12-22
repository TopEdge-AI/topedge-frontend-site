/**
 * Flow Builder, 14 s. The path is drawn once by hand, then a shopper walks it.
 *  0.0 words: Build the chat once.
 *  2.2 inside the canvas: a finger pulls a line out of "Track my order" and plugs it into the Shopify step. Draft turns Live.
 *  6.2 both steps are reeled in along the line.
 *  7.1 words: It reads every order.
 *  8.9 Priya taps that same button. The reply carries her order, and the Shopify record it came from floats beside it.
 */
import { film, show, tapAt, thread } from '../kit';
import { silk, text, OK, clamp, lerp, prog, spring, E } from '../studio';
import { choice, node, port, tag, CW, CH } from './flow/parts.mjs';

const K = 0.0026, GRAB = 3.0, PLUG = 4.45, REEL = 6.15, MENU = 9.45, TAP = 10.7, ANS = 11.45;
export default film({
  tone: 'emerald', dur: 14, start: 0.95, still: 12.7, bloom: 1, fov: 24,
  room: silk('emerald'),
  words: [{ at: 0, to: 2.25, lines: ['Build the chat', 'once.'] }, { at: 7.05, to: 8.95, lines: ['It reads', 'every order.'] }],
  cam: [
    [0, { yaw: -0.42, pitch: 0.16, dist: 2.7, at: [-0.7, 0.2, 0.1], open: 0.034, roll: -0.04 }],
    [2.25, { yaw: -0.24, pitch: 0.08, dist: 2.75, at: [-0.62, 0.02, 0.1], open: 0.028, roll: -0.015 }, 1.1],
    [3.15, { yaw: 0.24, pitch: 0.06, dist: 3.0, at: [0.55, -0.05, 0.1], open: 0.03, roll: 0.015 }, 1.6],
    [4.95, { yaw: -0.08, pitch: 0.05, dist: 5.0, at: [0, 0, 0], open: 0.018 }, 1.5],
    [7.05, { yaw: -0.3, pitch: 0.08, dist: 4.4, at: [0, 0, 0], open: 0.02 }, 0.1],
    [8.95, { yaw: 0.16, pitch: 0.04, dist: 2.95, at: [0.04, 0.1, 0], open: 0.022 }, 2.3],
    [11.3, { yaw: 0.02, pitch: 0.03, dist: 2.85, at: [0.02, -0.21, 0], open: 0.022 }, 1.4],
    [13.2, { yaw: -0.42, pitch: 0.16, dist: 2.7, at: [-0.7, 0.2, 0.1], open: 0.034, roll: -0.04 }, 0.8],
  ],
  build(s) {
    const { art } = s, st = s.studio, live = (t) => prog(t, PLUG + 0.05, PLUG + 0.4);
    const all = new s.Group(); s.stage.add(all);
    const a = choice(st, K, { parent: all, wired: (t) => (t > GRAB ? 1 : 0), pick: (t) => 0.9 * prog(t, GRAB - 0.1, GRAB + 0.2), live });
    const SW = 440, SH = 452;
    const b = st.panel({ w: SW, h: SH, r: 34, k: K, d: 0.05, parent: all, base: (c, t) => node(c, SW, SH, 'shopify', 'Shopify', 'Looks up the latest order', { foot: '· Order status', live: live(t), line: live(t) }), parts: {
      look: { x: 26, y: 116, w: SW - 52, h: 116, r: 20, z: 0.16, bg: '#f7f5fa', draw: (c) => { c.drawImage(art.shopify, 22, 28, 60, 60); text(c, 'Latest order for', 104, 53, 26, { w: 560 }); text(c, 'this number', 104, 86, 26, { w: 560 }); } },
      yes: { x: 26, y: 246, w: SW - 52, h: 64, r: 18, z: 0.24, bg: '#e4f7ed', draw: (c) => { text(c, 'Found record', 24, 41, 26, { w: 620, fill: '#0c7a45' }); port(c, SW - 84, 32, OK); } },
      no: { x: 26, y: 322, w: SW - 52, h: 64, r: 18, z: 0.12, bg: '#f4f2f8', draw: (c) => { text(c, 'No order on file', 24, 41, 26, { w: 560 }); port(c, SW - 84, 32, OK); } },
    } });
    const P0 = [-0.7, 0.02, 0], P1 = [0.7, -0.06, 0.02];
    const from = [P0[0] + (CW - 64 - CW / 2) * K, P0[1] + (CH / 2 - 350) * K, 0.11], to = [P1[0] - (SW / 2) * K, P1[1] + 0.12, 0.05];
    const wire = s.cable([from, [from[0] + 0.14, from[1], 0.2], [to[0] - 0.1, to[1], 0.16], to], { r: 0.0105, color: '#14b374', bead: 0.06, parent: all });
    const plug = s.finger({ size: 0.13, parent: all }), spill = st.halo({ size: 4.6, color: '#2df09a' });

    const phone = s.phone((c, t) => thread(c, t, [
      { at: MENU, text: 'Hi Priya! What can we help you with today?', buttons: ['Shop new arrivals', 'Track my order', 'Talk to us'], tap: { i: 1, at: TAP } },
      { at: TAP + 0.25, me: true, text: 'Track my order' },
      { at: ANS, typing: 0.4, title: 'Order #1042', text: 'Your Sky Linen Shirt is on its way to Pune.' },
    ], { size: 24, time: '9:12' }));
    const tap = s.finger({ size: 0.1, parent: phone });
    const rec = st.piece({ w: 330, h: 132, r: 30, k: 0.0021, d: 0.024, draw: (c) => { c.drawImage(art.shopify, 22, 34, 62, 62); text(c, '#1042', 104, 56, 27, { w: 640 }); tag(c, 'In transit', 104, 74, { size: 19, bg: '#efe7ff', fg: '#6326cf' }); } });
    st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone }); st.shade({ w: 0.69, h: 0.27, r: 0.06, soft: 0.14, o: 0.34, parent: rec });

    return (t, wave) => {
      const reel = prog(t, REEL, REEL + 0.95, E.exit), on = t > 2.15 && reel < 0.995;
      all.visible = on;
      const in0 = show(t, 2.15, 1e9, { dur: 1.4, bounce: 0.04 }), in1 = spring(t, 2.7, 1.4, 0.08), q0 = clamp(in0), q1 = clamp(in1);
      s.put(a, { x: P0[0] * (1 - reel), y: P0[1] - (1 - q0) * 0.6, z: -reel * 0.7, rx: (1 - q0) * -0.6, ry: 0.05 + reel * 1.2, s: on ? 1 - 0.85 * reel : 0 });
      s.put(b, { x: P1[0] * (1 - reel) + (1 - q1) * 0.9, y: P1[1], z: P1[2] - (1 - q1) * 0.4 - reel * 0.7, ry: -0.05 - (1 - q1) * 0.9 - reel * 1.2, s: on && t > 2.6 ? 1 - 0.85 * reel : 0 });
      const lift = lerp(0.9, 0.2, spring(t, 2.3, 1.5, 0.1)) * (1 - reel); a.open(lift); a.part.b1.position.z += 0.05 * prog(t, 2.6, 3, E.move);
      b.open(lerp(1, 0.3, spring(t, PLUG, 0.8, 0.25)));
      const pull = prog(t, GRAB, PLUG, E.move);
      wire.visible = t > GRAB - 0.05 && reel < 0.6; wire.set(pull * (1 - reel)); wire.ball(t > PLUG ? clamp((t - PLUG - 0.15) / 1.0) * 0.999 : 0);
      wire.scale.setScalar(1 - reel * 0.6);
      const seen = show(t, 2.5, PLUG + 0.6, { bounce: 0, dur: 0.5 }), f = wire.at(pull);
      plug.set(f.x + (1 - clamp(seen)) * 0.3, f.y - (1 - clamp(seen)) * 0.3, f.z + 0.05, t > GRAB - 0.14 && t < PLUG + 0.1 ? 1 : tapAt(t, GRAB), clamp(seen));
      spill.position.set(0.5, 0, -0.7); spill.set(0.85 * live(t) * (1 - reel));

      const ph = show(t, 8.9, 13.95, { dur: 1.3, bounce: 0.06, leave: 0.75 });
      s.put(phone, { y: -0.12 - (1 - ph) * 1.8, ry: -0.1 + (1 - clamp(ph)) * 0.7 + 0.02 * wave(2), rx: -0.02, s: ph > 0.002 ? 1.2 : 0 });
      const ts = show(t, 10.1, 11.1, { bounce: 0, dur: 0.5 });
      tap.set(0.08 + (1 - clamp(ts)) * 0.25, 0.196 - (1 - clamp(ts)) * 0.2, 0.05, tapAt(t, TAP), clamp(ts));
      const r = show(t, ANS + 0.4, 13.7, { dur: 1.1, bounce: 0.18, leave: 0.5 });
      s.put(rec, { x: 0.24 + (1 - clamp(r)) * 0.4, y: -0.57, z: 0.24, ry: -0.14 - (1 - clamp(r)) * 1.1, rz: -0.02, s: r });
    };
  },
});
