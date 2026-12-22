/**
 * Inbox filters, 8 s. "Live Chat status filters (assigned to me, open, needs help) stay aligned with the rules you publish."
 * The real inbox with every open chat. The violet thumb slides to Assigned to me and the rows that are not hers fold flat
 * like blinds while hers close ranks. It slides to Needs help, and the list folds again to the two that cannot wait.
 */
import { film, tapAt, show, image } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { face } from './parts.mjs';

const PK = 0.0026, W = 650, H = 640, RW = 602, RH = 104, TOP = 152, GAP = 114;
const TABS = [['Open', 118, 4], ['Assigned to me', 262, 2], ['Needs help', 208, 2]], T1 = 1.55, T2 = 3.95, T3 = 6.65;
// name, last line, mine, needs help (rows from the inbox screen)
const ROWS = [['Rohan Gupta', 'Needs attention', 0, 1], ['Priya Sharma', 'Requested support', 1, 1], ['Ananya Iyer', 'Do you ship to Kochi?', 0, 0], ['Arjun Mehta', 'Can I switch COD to prepaid?', 1, 0]];
const TINT = ['#dfe9ff', 0, '#ffe3ea', '#e2f3e4'];
export default film({
  tone: 'violet', dur: 8, start: 0.4, still: 3.3, bloom: 1, fov: 24, room: silk('indigo'),
  cam: [
    [0, { yaw: 0.28, pitch: 0.05, dist: 4.3, at: [0, 0, 0], open: 0.022, roll: 0.012 }],
    [1.1, { yaw: -0.12, pitch: 0.16, dist: 4.0, at: [0, 0.12, 0], open: 0.028, roll: -0.01 }, 1.7],
    [3.4, { yaw: -0.32, pitch: 0.1, dist: 4.0, at: [0, 0.12, 0], open: 0.03, roll: -0.018 }, 2.0],
    [6.0, { yaw: 0.28, pitch: 0.05, dist: 4.3, at: [0, 0, 0], open: 0.022, roll: 0.012 }, 1.8],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    const x0 = TABS.map((_, i) => 32 + TABS.slice(0, i).reduce((a, q) => a + q[1], 0));
    const pos = (t) => spring(t, T1, 0.8, 0.12) + spring(t, T2, 0.8, 0.12) - 2 * prog(t, T3, T3 + 0.7, E.move);
    const at = (t, arr) => { const p = clamp(pos(t), 0, 2), i = Math.min(1, Math.floor(p)); return lerp(arr[i], arr[i + 1], p - i); };
    const p = st.panel({ w: W, h: H, r: 40, k: PK, base: (c) => { box(c, 24, 30, W - 48, 84, 42, '#f1eef7'); box(c, 0, 138, W, 2, 0, HAIR); }, parts: {} });
    const thumb = TABS.map(([, w]) => w); // one thumb that changes width
    // the thumb and the words are one print, so a word turns white exactly where the thumb covers it
    const tabs = st.decal({ w: W, h: 100, k: PK, res: 3, parent: p, draw: (c, t) => {
      const w = at(t, thumb), x = at(t, x0), label = (fill) => TABS.forEach(([n, tw_], i) => text(c, n, x0[i] + tw_ / 2, 60, 30, { w: 620, align: 'center', fill, track: -0.03 }));
      label('#5d5868'); c.save(); c.shadowColor = 'rgba(70,20,160,.38)'; c.shadowBlur = 18; c.shadowOffsetY = 12; box(c, x, 16, w, 68, 34, '#7430e8'); c.restore();
      c.save(); c.beginPath(); c.roundRect(x, 16, w, 68, 34); c.clip(); const g = c.createLinearGradient(0, 16, 0, 84); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, W, 100); label('#fff'); c.restore();
    } });
    const rows = ROWS.map(([n, l, mine, help], i) => st.piece({ w: RW, h: RH, r: 24, k: PK, d: 0.022, res: 3, parent: p, draw: (c) => {
      c.strokeStyle = HAIR; c.lineWidth = 2; c.beginPath(); c.roundRect(1, 1, RW - 2, RH - 2, 23); c.stroke();
      if (i === 1) image(c, art.priya, 20, 18, 68, 68, 34, 0.4); else { c.beginPath(); c.arc(54, 52, 34, 0, 7); c.fillStyle = TINT[i]; c.fill(); text(c, n.split(' ').map((v) => v[0]).join(''), 54, 62, 27, { w: 620, align: 'center', fill: '#3c3a55' }); }
      c.beginPath(); c.arc(82, 80, 13, 0, 7); c.fillStyle = '#fff'; c.fill(); c.drawImage(art.whatsapp, 72, 70, 20, 20);
      text(c, n, 108, 47, 30, { w: 620, track: -0.03 }); text(c, l, 108, 81, 24, { w: help ? 560 : 400, fill: help ? '#cc2430' : MUTE, track: -0.015 });
      if (mine) { face(c, 'Neha Kapoor', RW - 76, 24, 56); } if (help && !mine) { c.beginPath(); c.arc(RW - 48, 52, 20, 0, 7); c.fillStyle = '#e8343f'; c.fill(); text(c, '1', RW - 48, 61, 25, { w: 640, align: 'center', fill: '#fff' }); }
    } }));
    const f = s.finger({ size: 0.13 });
    // is each row shown, for the three filters
    const on = ROWS.map(([, , m, h]) => [1, m, h]);
    const keep = (t, i) => clamp(at(t, on[i]));
    return (t, wave) => {
      s.put(p, { y: 0.006 * wave(1) });
      const press = Math.max(tapAt(t, T1), tapAt(t, T2)); tabs.position.set(...p.at(W / 2, 72, 0.004));
      let y = TOP + 8;
      ROWS.forEach((_, i) => {
        const k = keep(t, i), g = rows[i]; g.visible = k > 0.02;
        g.position.set(...p.at(W / 2, y + (RH / 2) * k, 0.014 + 0.02 + 0.12 * Math.sin(k * Math.PI))); g.rotation.x = (1 - k) * -1.5; y += GAP * k;
      });
      const go = prog(t, T1 + 0.5, T2 - 0.4, E.move), a = show(t, 0.75, T2 + 0.9, { bounce: 0, dur: 0.6 });
      const A = p.at(x0[1] + 200, 92), B = p.at(x0[2] + 160, 92); f.set(lerp(A[0], B[0], go) + (1 - clamp(a)) * 0.35, lerp(A[1], B[1], go) - (1 - clamp(a)) * 0.35, 0.13, press, clamp(a));
    };
  },
});
