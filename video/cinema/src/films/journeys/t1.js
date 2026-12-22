/**
 * Build on a canvas, 8 s. The Steps list sits under the Entry card, as in the builder.
 * A finger lifts "Wait" out of the list, it snaps under Entry and becomes "Wait 4 hr"; the canvas moves up,
 * "Send WhatsApp" follows, a pulse runs down the finished line and the badge turns to Live. Then the steps go home.
 */
import { film, show, tapAt } from '../../kit';
import { silk, text, icon, box, MUTE, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { glyph, rim, okBack, front, turn, hop, LILAC, DEEP, GREENBG, GREENFG } from './parts.mjs';

const K = 0.0029, W = 500, H = 104, GAP = 0.44, HOME = [[-0.42], [-0.76]];
const A = 0.75, A2 = 1.75, B = 2.85, B2 = 3.85, RUN = 4.6, LIVE = 5.35, BACK = 6.85;
export default film({
  tone: 'violet', dur: 8, start: 0.1, still: 5.9, bloom: 1, fov: 24, room: silk('indigo'),
  cam: [
    [0, { yaw: -0.26, pitch: 0.12, dist: 4.2, at: [0, -0.03, 0], open: 0.026, roll: -0.02 }],
    [1.0, { yaw: 0.2, pitch: 0.1, dist: 3.7, at: [0, 0.06, 0.05], open: 0.03, roll: 0.015 }, 1.9],
    [3.0, { yaw: -0.16, pitch: 0.06, dist: 3.95, at: [0, 0.07, 0], open: 0.03, roll: -0.01 }, 1.7],
    [4.5, { yaw: 0.24, pitch: 0.05, dist: 3.75, at: [0, 0, 0], open: 0.026, roll: 0.015 }, 1.8],
    [6.6, { yaw: -0.26, pitch: 0.12, dist: 4.2, at: [0, -0.03, 0], open: 0.026, roll: -0.02 }, 1.4],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t) => prog(t, BACK, BACK + 0.8, E.move);
    const flow = new s.Group(); s.stage.add(flow);
    const lit = (t, y) => Math.exp(-(((t - RUN) / 0.95 - y) ** 2) * 14) * (t > RUN - 0.4 && t < RUN + 1.6 ? 1 : 0);
    const entry = st.panel({ w: W, h: 160, r: 30, k: K, d: 0.045, parent: flow, base: (c) => {
      box(c, 0, 0, W, 160, 0, '#faf8ff'); rim(c, W, 160, 30);
      glyph(c, 'zap', 24, 24, 60, { bg: '#ece5ff' }); text(c, 'Cart abandoned', 104, 53, 29, { w: 650, track: -0.03 }); text(c, 'Entry trigger from Shopify', 104, 82, 20, { fill: '#6d6878' });
      c.drawImage(art.shopify, 26, 104, 34, 34); text(c, 'All carts after 25m', 72, 129, 23, { w: 500 });
    }, parts: {
      pill: { x: 378, y: 102, w: 100, h: 42, r: 21, z: 0.1, d: 0.024, bg: '#eeebf3', draw: front('Draft', 100, 42, 20, '#5d5868', '#9b95a7'), back: okBack('Live', 100, 42, 20) },
    } });
    const step = (ic, name, sub, val, at, i) => st.piece({ w: W, h: H, r: 28, k: K, d: 0.034, res: 2.6, draw: (c, t) => {
      const on = prog(t, at - 0.15, at + 0.2) * (1 - home(t)), l = lit(t, 0.5 + i * 0.5);
      rim(c, W, H, 28, Math.max(l, 0.5 * tapAt(t, at)), l > 0.1 ? OK : '#7c3aed');
      glyph(c, ic, 22, 21, 62, ic === 'wa' ? { art: art.whatsapp, bg: GREENBG } : {});
      text(c, name, 104, on > 0.5 ? 47 : 62, 29, { w: 640, track: -0.03 });
      if (on > 0.5) { c.globalAlpha = (on - 0.5) * 2; text(c, sub, 104, 78, 20.5, { fill: '#6d6878' }); c.globalAlpha = 1; }
      c.save(); c.globalAlpha = 1 - on; box(c, W - 78, 26, 52, 52, 16, LILAC); icon(c, 'plus', W - 65, 39, 26, DEEP, 2.4); c.restore();
      if (on > 0) { c.save(); c.globalAlpha = on; c.font = '620 24px Geist'; const w = c.measureText(val).width + 34; box(c, W - 24 - w, 28, w, 48, 24, i ? GREENBG : LILAC); text(c, val, W - 24 - w / 2, 60, 24, { w: 620, align: 'center', fill: i ? GREENFG : DEEP }); c.restore(); }
    } });
    const wait = step('clock', 'Wait', 'Pause before next step', '4 hr', A2, 0), wa = step('wa', 'Send WhatsApp', 'cart_recovery_1', 'Approved', B2, 1);
    const list = st.piece({ w: 580, h: 420, r: 40, k: K, d: 0.05, res: 2.2, draw: (c) => {
      text(c, 'Steps', 40, 56, 28, { w: 650, track: -0.03 }); text(c, 'Drag or tap + to add', 540, 55, 20, { fill: MUTE, align: 'right' });
      for (const y of [82, 200]) { c.setLineDash([9, 8]); c.strokeStyle = '#d6cdea'; c.lineWidth = 2.2; c.beginPath(); c.roundRect(41, y + 1, W - 2, H - 2, 27); c.stroke(); c.setLineDash([]); }
      rimAt(c, 40, 318); glyph(c, 'git-branch', 62, 339, 62); text(c, 'Branch', 144, 380, 29, { w: 640, track: -0.03 }); box(c, W - 38, 344, 52, 52, 16, LILAC); icon(c, 'plus', W - 25, 357, 26, DEEP, 2.4);
    } });
    function rimAt(c, x, y) { c.save(); c.translate(x, y); rim(c, W, H, 28); c.restore(); }
    const w1 = s.cable([[0, 0.24, 0], [0, 0, 0]], { r: 0.011, color: '#8d79d8', bead: 0.034, parent: flow }), w2 = s.cable([[0, -0.2, 0], [0, -0.42, 0]], { r: 0.011, color: '#8d79d8', bead: 0.034, parent: flow });
    const f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const g = home(t), up1 = prog(t, A2 + 0.35, A2 + 1.35, E.move), up2 = prog(t, B2 + 0.05, B2 + 0.9, E.move);
      const fy = lerp(lerp(0.4, 0.56, up1), 0.42, up2), y0 = lerp(fy, 0.4, g);
      s.put(flow, { y: y0 + 0.006 * wave(1), ry: 0 });
      entry.position.y = 0.06; entry.open(0.3);
      turn(entry.part.pill, spring(t, LIVE, 0.85, 0.22) * (1 - g), hop(t, LIVE));
      const ly = lerp(-0.72, -2.4, prog(t, B2 - 0.05, B2 + 0.85, E.move)) + 1.68 * g - 0.22 * up1 * (1 - up2) * 0;
      s.put(list, { y: ly, z: -0.12, rx: -0.06 });
      const seat = [ly + (420 / 2 - 82 - H / 2) * K, ly + (420 / 2 - 200 - H / 2) * K];
      const place = (m, i, a, b, dy) => {
        const go = prog(t, a + 0.1, b, E.move) * (1 - g), lift = prog(t, a, a + 0.3) * (1 - prog(t, b, b + 0.28, E.exit)) + Math.sin(g * Math.PI) * 0.9;
        const land = t > b + 0.2 && t < BACK ? Math.exp(-(t - b - 0.2) * 7) * Math.sin((t - b - 0.2) * 22) * 0.02 : 0;
        s.put(m, { x: 0.1 * Math.sin(go * Math.PI) * (i ? -1 : 1), y: lerp(seat[i], y0 + dy, go), z: lerp(-0.07, 0.0, go) + 0.3 * lift + 0.02, rz: (i ? 1 : -1) * 0.05 * lift * (1 - go), rx: -0.12 * lift + land });
      };
      place(wait, 0, A, A2, -0.44); place(wa, 1, B, B2, -0.87);
      const run = (t - RUN) / 0.95;
      w1.set(prog(t, A2 + 0.15, A2 + 0.5) * (1 - prog(t, BACK - 0.1, BACK + 0.15))); w2.set(prog(t, B2 + 0.15, B2 + 0.5) * (1 - prog(t, BACK - 0.1, BACK + 0.15)));
      w1.position.y = -0.31; w2.position.y = -0.33; w1.ball(clamp(run * 2.6)); w2.ball(clamp((run - 0.55) * 2.6));
      const on = show(t, 0.35, 4.3, { bounce: 0, dur: 0.5 }), next = prog(t, A2 + 0.35, B - 0.1, E.move);
      const at = [lerp(wait.position.x, wa.position.x, next) + 0.28, lerp(wait.position.y, wa.position.y, next) - 0.02], hold = Math.max(prog(t, A - 0.15, A) * (1 - prog(t, A2 + 0.2, A2 + 0.4)), prog(t, B - 0.15, B) * (1 - prog(t, B2 + 0.2, B2 + 0.4)));
      f.set(at[0] + (1 - clamp(on)) * 0.4, at[1] - (1 - clamp(on)) * 0.2, Math.max(wait.position.z * (1 - next), wa.position.z * next) + 0.035, hold, clamp(on) * lerp(0.75, 1, hold));
    };
  },
});
