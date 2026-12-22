/**
 * Test Flow, 8 s. The simulator phone walks the menu while the checklist beside it keeps score. One path stops dead and is
 * flagged amber, one tap fixes it, the missing reply arrives, and only then does Publish light up.
 */
import { film, show, tapAt, thread } from '../../kit';
import { silk, box, text, icon, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { green, tick, tag, HAIR } from './parts.mjs';

const T1 = 0.7, OK1 = 1.35, T2 = 2.0, FLAG = 2.65, FIX = 3.75, OK2 = 4.1, PUB = 5.35, TURN = 6.75, NEW = 7.3;
export default film({
  tone: 'coral', dur: 8, start: 0.25, still: 4.9, bloom: 1, fov: 24, room: silk('coral'),
  cam: [
    [0, { yaw: 0.2, pitch: 0.05, dist: 3.9, at: [-0.08, 0.1, 0], open: 0.026, roll: 0.012 }],
    [2.1, { yaw: -0.16, pitch: 0.05, dist: 3.55, at: [0.1, 0.0, 0.1], open: 0.03, roll: -0.012 }, 1.5],
    [4.6, { yaw: -0.05, pitch: 0.04, dist: 3.95, at: [0.02, 0, 0], open: 0.024 }, 1.5],
    [6.6, { yaw: 0.2, pitch: 0.05, dist: 3.9, at: [-0.08, 0.1, 0], open: 0.026, roll: 0.012 }, 1.4],
  ],
  build(s) {
    const st = s.studio, W = 430, H = 540, K = 0.00235, RW = 382, back = (t) => 1 - prog(t, TURN, TURN + 0.5, E.move);
    const phone = s.phone((c, raw) => { const t = raw > NEW ? 0 : raw; thread(c, t, [
      { at: -2, text: 'Hi Priya! What can we help you with today?', buttons: ['Track my order', 'Talk to us'], tap: t < T2 - 0.2 ? { i: 0, at: T1 } : { i: 1, at: T2 } },
      { at: T1 + 0.2, me: true, text: 'Track my order' }, { at: OK1, text: 'Order #1042 is on its way to Pune.' },
      { at: T2 + 0.2, me: true, text: 'Talk to us' }, { at: OK2 + 0.1, typing: OK2 - T2 - 0.45, text: 'Connecting you to our team.' },
    ], { size: 24, name: 'Test Flow', time: '9:12' }); });
    const f1 = s.finger({ size: 0.1, parent: phone });
    const row = (name, at) => ({ draw: (c, t) => { c.strokeStyle = HAIR; c.lineWidth = 2.5; c.beginPath(); c.roundRect(2, 2, RW - 4, 96, 23); c.stroke(); const k = prog(t, at, at + 0.35) * back(t); c.beginPath(); c.arc(48, 50, 21, 0, 7); c.fillStyle = k > 0.02 ? OK : '#eeebf3'; c.fill(); tick(c, 48, 50, 0.72, k); text(c, name, 88, 60, 27, { w: 600, track: -0.03 }); } });
    const ok = (t) => prog(t, FIX + 0.5, FIX + 0.8) * back(t), live = (t) => prog(t, PUB, PUB + 0.3) * back(t);
    const p = st.panel({ w: W, h: H, r: 38, k: K, d: 0.055, base: (c) => { icon(c, 'play', 28, 32, 34, VIOLET, 2.2); text(c, 'Test Flow', 76, 60, 33, { w: 650, track: -0.035 }); }, parts: {
      a: { x: 24, y: 98, w: RW, h: 100, r: 25, z: 0.12, ...row('Track my order', OK1) },
      b: { x: 24, y: 212, w: RW, h: 100, r: 25, z: 0.2, d: 0.024, draw: (c, t) => { const k = prog(t, FLAG, FLAG + 0.3) * (t < 6 ? 1 : 0); c.globalAlpha = k; c.fillStyle = '#fff3dc'; c.fillRect(0, 0, RW, 100); c.globalAlpha = 1; c.strokeStyle = k > 0.5 ? '#f0a020' : HAIR; c.lineWidth = k > 0.5 ? 5 : 2.5; c.beginPath(); c.roundRect(2, 2, RW - 4, 96, 23); c.stroke();
        if (k > 0.5) icon(c, 'alert-triangle', 27, 28, 42, '#c97500', 2.2); else { c.beginPath(); c.arc(48, 50, 21, 0, 7); c.fillStyle = '#eeebf3'; c.fill(); }
        text(c, 'Talk to us', 88, k > 0.5 ? 46 : 60, 27, { w: 600, track: -0.03 }); if (k > 0.5) { text(c, 'Reply is missing', 88, 77, 22, { fill: '#8a5200' }); box(c, RW - 88, 26, 66, 48, 24, '#c97500'); text(c, 'Fix', RW - 55, 58, 24, { w: 640, align: 'center', fill: '#fff' }); } },
        back: (c) => { box(c, 0, 0, RW, 100, 0, '#fff'); box(c, 2, 2, RW - 4, 96, 23, null, OK, 5); c.beginPath(); c.arc(48, 50, 21, 0, 7); c.fillStyle = OK; c.fill(); tick(c, 48, 50, 0.72, 1); text(c, 'Talk to us', 88, 60, 27, { w: 600, track: -0.03 }); } },
      c: { x: 24, y: 326, w: RW, h: 74, r: 25, z: 0.08, bg: '#f7f5fa', draw: (c) => { icon(c, 'shield-check', 26, 21, 32, MUTE, 2); text(c, 'No customer messaged', 72, 46, 24, { fill: '#5d5868' }); } },
      go: { x: 24, y: 432, w: RW, h: 80, r: 40, z: 0.2, d: 0.034, bg: '#ebe8f0', draw: (c, t) => { const o = ok(t), l = live(t); c.globalAlpha = o; green(c, RW, 80); c.globalAlpha = 1; const fg = o > 0.5 ? '#fff' : '#8d8799'; if (l < 0.5) { icon(c, o > 0.5 ? 'upload' : 'lock', 112, 25, 29, fg, 2.4); text(c, 'Publish', 156, 50, 29, { w: 640, fill: fg }); } else { tick(c, 124, 40, 0.9, l); text(c, 'Published', 152, 50, 29, { w: 640, fill: '#fff' }); } } },
    } });
    st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone });
    const f2 = s.finger({ size: 0.12, parent: p }), glow = st.halo({ size: 3.4, color: '#2df09a' });
    return (t, wave) => {
      const spin = prog(t, TURN - 0.05, TURN + 1.15, E.move);
      s.put(phone, { x: -0.5, y: -0.12 + 0.008 * wave(1), ry: 0.12 + spin * Math.PI * 2, s: 1.12 });
      s.put(p, { x: 0.47, y: 0.0, z: 0.04, ry: -0.1 });
      p.open(0.5, { go: 0.05 * ok(t) - 0.05 * tapAt(t, PUB), b: 0.14 * prog(t, FLAG, FLAG + 0.4, E.move) * (1 - prog(t, FIX + 0.6, FIX + 1, E.move)) - 0.04 * tapAt(t, FIX) });
      const flip = t < 6 ? spring(t, FIX + 0.12, 0.9, 0.18) : back(t); p.part.b.rotation.x = Math.PI * flip; p.part.b.position.z += 0.2 * Math.sin(clamp(flip) * Math.PI);
      const s1 = show(t, 0.1, T2 + 0.4, { bounce: 0, dur: 0.55 }), k1 = clamp(s1), y = lerp(0.292, 0.2, prog(t, T1 + 0.5, T2 - 0.3, E.move));
      f1.set((1 - k1) * 0.25, y - (1 - k1) * 0.25, 0.05, Math.max(tapAt(t, T1), tapAt(t, T2)), k1);
      const s2 = show(t, 3.0, PUB + 0.6, { bounce: 0, dur: 0.55 }), k2 = clamp(s2), g = prog(t, FIX + 0.35, PUB - 0.35, E.move), a = p.at(24 + RW - 55, 262), b = p.at(24 + RW / 2 + 60, 472);
      f2.set(lerp(a[0], b[0], g) + (1 - k2) * 0.25, lerp(a[1], b[1], g) - (1 - k2) * 0.25, 0.17, Math.max(tapAt(t, FIX), tapAt(t, PUB)), k2);
      glow.position.set(0.4, 0.3, -0.7); glow.set(0.7 * live(t));
    };
  },
});
