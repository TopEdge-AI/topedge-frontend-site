/**
 * Build an audience, 8 s. Two live conditions on the New segment card, one from Shopify orders, one from the store pixel.
 * Each switch sweeps the contacts below: whoever does not match slides away. Priya matches both, moves up and is in.
 */
import { film, show, tapAt, image } from '../../kit';
import { silk, text, icon, box, MUTE, HAIR, OK, VIOLET, clamp, lerp, prog, spring, E } from '../../studio';
import { rim, tick, LILAC, DEEP, GREENBG, GREENFG } from '../journeys/parts.mjs';

const K = 0.0029, A = 1.15, B = 2.95, IN = 4.35, BACK = 6.75;
// who, bought before, cart open
const WHO = [['+91 98••• ••264', 0, 1], ['Priya Sharma', 1, 1], ['+91 98••• ••183', 1, 0]];
export default film({
  tone: 'coral', dur: 8, start: 0.1, still: 5.4, bloom: 1, fov: 24, room: silk('coral'),
  cam: [
    [0, { yaw: 0.22, pitch: 0.1, dist: 4.25, at: [0, -0.04, 0], open: 0.024, roll: 0.015 }],
    [0.6, { yaw: -0.22, pitch: 0.08, dist: 3.95, at: [0, 0.03, 0.05], open: 0.03, roll: -0.015 }, 1.8],
    [2.7, { yaw: 0.2, pitch: 0.07, dist: 3.95, at: [0, 0.03, 0.05], open: 0.03, roll: 0.012 }, 1.6],
    [4.3, { yaw: -0.12, pitch: 0.05, dist: 4.0, at: [0, 0.05, 0.1], open: 0.026 }, 1.5],
    [6.6, { yaw: 0.22, pitch: 0.1, dist: 4.25, at: [0, -0.04, 0], open: 0.024, roll: 0.015 }, 1.3],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t, i = 0) => prog(t, BACK + i * 0.07, BACK + 0.65 + i * 0.07, E.move);
    const on = [(t) => prog(t, A, A + 0.25) * (1 - home(t)), (t) => prog(t, B, B + 0.25) * (1 - home(t))];
    const rule = (i, title, sub) => ({ x: 24, y: 78 + i * 108, w: 502, h: 96, r: 24, z: 0.12, draw: (c, t) => {
      const k = on[i](t); rim(c, 502, 96, 24, k); if (i) { box(c, 18, 18, 60, 60, 18, LILAC); icon(c, 'eye', 32, 32, 32, VIOLET, 2.1); } else { box(c, 18, 18, 60, 60, 18, '#eef7e4'); c.drawImage(art.shopify, 28, 27, 40, 41); }
      text(c, title, 96, 45, 27, { w: 640, track: -0.03 }); text(c, sub, 96, 75, 21, { fill: '#6d6878' });
      c.beginPath(); c.roundRect(412, 27, 70, 42, 21); c.fillStyle = '#d9d4e2'; c.fill(); c.globalAlpha = k; c.fillStyle = '#7430e8'; c.fill(); c.globalAlpha = 1; c.beginPath(); c.arc(433 + 28 * k, 48, 16, 0, 7); c.fillStyle = '#fff'; c.fill();
    } });
    const p = st.panel({ w: 550, h: 300, r: 38, k: K, d: 0.05, base: (c) => { text(c, 'New segment', 28, 52, 30, { w: 650, track: -0.035 }); text(c, 'Match all', 522, 51, 21, { align: 'right', fill: MUTE }); }, parts: { a: rule(0, 'Bought before', 'Shopify orders'), b: rule(1, 'Cart left open', 'Store pixel') } });
    const rows = WHO.map(([n, x, y], i) => st.piece({ w: 502, h: 84, r: 26, k: K, d: 0.026, res: 2.8, draw: (c, t) => {
      const me = i === 1, inn = me ? prog(t, IN, IN + 0.35) * (1 - home(t)) : 0; rim(c, 502, 84, 26, inn, OK);
      if (me) image(c, art.priya, 14, 12, 60, 60, 30, 0.4); else { c.beginPath(); c.arc(44, 42, 30, 0, 7); c.fillStyle = '#efecf4'; c.fill(); icon(c, 'user', 30, 27, 28, '#a19aae', 2); }
      text(c, n, 90, 51, me ? 26 : 23, { w: me ? 640 : 500, track: -0.02, fill: me ? '#0b0a10' : '#5f5a69' });
      c.globalAlpha = 1 - inn; [[x, 'package-check', on[0](t)], [y, 'shopping-cart', on[1](t)]].forEach(([has, ic, lit], j) => { const X = 368 + j * 62; box(c, X, 17, 50, 50, 16, lit > 0.3 ? (has ? GREENBG : '#fdeaea') : '#f5f3f8'); icon(c, has ? ic : 'minus', X + 12, 29, 26, lit > 0.3 ? (has ? GREENFG : '#c8474d') : has ? '#6d6878' : '#c4bdcf', 2.2); });
      if (inn > 0) { c.globalAlpha = inn; box(c, 336, 19, 146, 46, 23, '#16a45c'); tick(c, 354, 35, 18, prog(t, IN + 0.15, IN + 0.5), '#fff', 4); text(c, 'Added', 386, 50, 22.5, { w: 640, fill: '#fff' }); } c.globalAlpha = 1;
    } }));
    const spill = st.halo({ size: 3, color: '#22e08a' }), f = s.finger({ size: 0.12 });
    return (t, wave) => {
      s.put(p, { y: 0.36 + 0.005 * wave(1) }); p.open(0.35);
      rows.forEach((r, i) => {
        const [, x, y] = WHO[i], me = i === 1, at = !x ? A + 0.3 + i * 0.05 : !y ? B + 0.3 : 1e9, go = prog(t, at, at + 0.65, E.exit) * (1 - home(t, i)), up = me ? spring(t, IN - 0.45, 1, 0.12) * (1 - home(t)) : 0;
        // the ones who stay close ranks
        const seat = i === 2 ? 2 : i, dir = i % 2 ? 1 : -1;
        s.put(r, { x: dir * 2.1 * go, y: -0.22 - seat * 0.256 + (me ? up * 0.13 : 0), z: 0.05 + 0.22 * up + 0.14 * Math.sin(go * Math.PI), ry: dir * 0.7 * go, rz: -dir * 0.1 * go, s: go < 0.995 ? 1 + 0.09 * up : 0 });
      });
      spill.position.set(0, -0.3, -0.75); spill.set(0.75 * prog(t, IN, IN + 0.5) * (1 - home(t)));
      const seen = show(t, 0.4, B + 0.75, { bounce: 0, dur: 0.6 }), k = prog(t, A + 0.7, B - 0.3, E.move), a = p.at(472, 128), b = p.at(472, 236);
      f.set(a[0] + (1 - clamp(seen)) * 0.4, p.position.y + lerp(a[1], b[1], k) - (1 - clamp(seen)) * 0.3, 0.14, Math.max(tapAt(t, A), tapAt(t, B)), clamp(seen));
    };
  },
});
