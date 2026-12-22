/**
 * AI Brain, 15 s. One continuous idea: your key goes in, your store's knowledge goes in, a real answer comes out.
 *  0.0 words: Bring your own key.
 *  2.2 inside the real AI keys screen: a provider is picked, the key lands digit by digit, Connected.
 *  6.2 the screen folds into TopEdge AI's glass. The store's own documents slide in behind it and light it.
 *  9.4 words: It answers from your store.
 * 11.0 the shopper asks, the answer types itself, and the document it came from floats beside it.
 */
import { film, show, tapAt, thread, onPhone, tag, wrapText, image, MUTED } from '../../kit';
import { silk, studio, label, field, caret, box, text, icon, INK, VIOLET, BODY, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';

const PK = 0.00268, KEY = 'sk-proj-7Qd2', DOTS = 12;
const PICK = 3.15, TYPE = 3.6, TYPED = 4.75, TAP = 5.05, FOLD = 6.15;
const CARD = 214, PROV = [['openai', 'OpenAI'], ['claude', 'Claude'], ['gemini', 'Gemini']];
const DOCS = [['Returns policy', 'Exchanges within 7 days of delivery', 'for unused items with tags.'], ['Size guide', 'M fits chest 38 to 40 inches.', 'Between sizes? Take the larger one.'], ['Shipping and COD', 'Cash on delivery is available.', 'Orders ship from Pune.']];
const DOC_AT = [6.95, 7.45, 7.95];

export default film({
  tone: 'violet', dur: 15, start: 0.95, still: 5.7, bloom: 1, fov: 24,
  room: silk('violet'),
  light: (t) => {
    const on = prog(t, TAP, TAP + 0.4) * (1 - prog(t, FOLD, FOLD + 0.9, E.move));
    return { room: lerp(1, 1.06, prog(t, 6.6, 8.2, E.move) * (1 - prog(t, 9, 9.8, E.move))), hot: [lerp(0.62, 0.5, prog(t, 5.8, 7.2, E.move)), lerp(0.66, 0.52, prog(t, 5.8, 7.2, E.move))], sunK: 2.15 + 0.25 * on };
  },
  words: [{ at: 0, to: 2.25, lines: ['Bring your', 'own key.'] }, { at: 9.35, to: 11.05, lines: ['It answers from', 'your store.'] }],
  cam: [
    [0, { yaw: -0.5, pitch: 0.2, dist: 2.5, at: [-0.1, 0.12, 0.1], open: 0.034, roll: -0.05 }],
    [2.25, { yaw: -0.2, pitch: 0.1, dist: 2.75, at: [-0.02, 0.1, 0.1], open: 0.026, roll: -0.015 }, 1.5],
    [3.4, { yaw: 0.3, pitch: 0.08, dist: 2.1, at: [-0.12, -0.06, 0.12], open: 0.034, roll: 0.02 }, 1.7],
    [4.95, { yaw: 0.05, pitch: 0.05, dist: 4.35, at: [0, 0, 0], open: 0.018 }, 1.5],
    [6.4, { yaw: -0.22, pitch: 0.06, dist: 4.3, at: [0, 0, 0], open: 0.02 }, 2.4],
    [9.35, { yaw: -0.3, pitch: 0.06, dist: 4.1, at: [0, 0, 0], open: 0.02 }, 0.1],
    [11.05, { yaw: 0.16, pitch: 0.04, dist: 2.75, at: [0.05, 0.14, 0], open: 0.022 }, 2.6],
    [14.2, { yaw: -0.5, pitch: 0.2, dist: 2.5, at: [-0.1, 0.12, 0.1], open: 0.034, roll: -0.05 }, 0.8],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    const typed = (t) => clamp((t - TYPE) / (TYPED - TYPE)) * (KEY.length + DOTS);
    const live = (t) => prog(t, TAP + 0.1, TAP + 0.5);

    const p = st.panel({ w: 760, h: 590, r: 38, k: PK, d: 0.055, base: (c) => {
      box(c, 40, 38, 68, 68, 20, '#f2ecff'); icon(c, 'key-round', 58, 56, 32, VIOLET, 2.1);
      text(c, 'AI keys', 128, 72, 33, { w: 650, track: -0.035 }); text(c, 'Tokens bill to your provider', 128, 101, 19, { fill: MUTE });
      label(c, 'Provider', 42, 160); label(c, 'API key', 42, 306); label(c, 'Model', 42, 452);
    }, parts: {
      ...Object.fromEntries(PROV.map(([id, name], i) => [id, { x: 40 + i * (CARD + 19), y: 176, w: CARD, h: 88, r: 20, z: 0.12 + i * 0.07, draw: (c, t) => {
        const on = i === 0 ? prog(t, PICK, PICK + 0.25) : i === 2 ? 1 - prog(t, PICK - 0.05, PICK + 0.2) : 0;
        field(c, CARD, 88, { r: 20, on, bg: on > 0.5 ? '#fbf9ff' : '#fff' });
        const a = art[id]; image(c, a, 20, 22, 44, 44, id === 'claude' ? 11 : 22, 0.5);
        text(c, name, 78, 54, 24, { w: 600, track: -0.025 });
      } }])),
      key: { x: 40, y: 322, w: 680, h: 88, r: 20, z: 0.3, draw: (c, t) => {
        const n = typed(t), ok = live(t);
        field(c, 680, 88, { r: 20, on: Math.max(prog(t, TYPE - 0.25, TYPE), ok), color: ok > 0.5 ? OK : VIOLET });
        icon(c, 'key-round', 26, 30, 28, ok > 0.5 ? OK : '#a29bb0', 2.1);
        c.font = '500 27px Geist'; let x = 74;
        for (let i = 0; i < KEY.length + DOTS; i++) { // each character lands on its own
          const k = clamp(n - i + 0.4, 0, 1); if (k <= 0) break;
          c.save(); c.globalAlpha = k; const fresh = clamp(1 - (n - i) / 5) * (1 - prog(t, TYPED - 0.1, TYPED + 0.25));
          if (i < KEY.length) { text(c, KEY[i], x, 54 - (1 - k) * 22, 27, { w: 500, fill: fresh > 0.05 ? VIOLET : INK, track: 0 }); c.font = '500 27px Geist'; x += c.measureText(KEY[i]).width + 0.6; }
          else { c.beginPath(); c.arc(x + 8, 45 - (1 - k) * 20, 4.8 + fresh * 2.4, 0, 7); c.fillStyle = fresh > 0.05 ? VIOLET : INK; c.fill(); x += 17; }
          c.restore();
        }
        if (t > TYPE - 0.3 && t < TAP) caret(c, x + 5, 27, 34, t);
      } },
      go: { x: 552, y: 334, w: 156, h: 64, r: 32, z: 0.46, d: 0.03, bg: '#7430e8', draw: (c, t) => {
        const g = c.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, 156, 64);
        const ok = live(t); c.globalAlpha = ok; c.fillStyle = OK; c.fillRect(0, 0, 156, 64); c.globalAlpha = 1 - ok; text(c, 'Connect', 78, 41, 23, { w: 600, align: 'center', fill: '#fff' });
        c.globalAlpha = 1; if (ok > 0) { c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = c.lineJoin = 'round'; c.setLineDash([50]); c.lineDashOffset = 50 * (1 - prog(t, TAP + 0.2, TAP + 0.55)); c.beginPath(); c.moveTo(64, 33); c.lineTo(74, 43); c.lineTo(94, 22); c.stroke(); c.setLineDash([]); }
      } },
      model: { x: 40, y: 468, w: 680, h: 82, r: 20, z: 0.16, draw: (c) => {
        field(c, 680, 82); text(c, 'Suggested model', 28, 50, 24, { w: 600, track: -0.025 });
        tag(c, '₹0.10 to ₹0.30 a reply', 612, 24, { size: 18, align: 'right', bg: '#e4f7ed', fg: '#0c7a45' }); icon(c, 'chevron-down', 632, 29, 25, MUTE, 2);
      } },
      pill: { x: 516, y: 46, w: 204, h: 50, r: 25, z: 0.22, d: 0.026, bg: '#f3f1f6', draw: (c) => { c.beginPath(); c.arc(30, 25, 5.5, 0, 7); c.fillStyle = '#9b95a7'; c.fill(); text(c, 'Not connected', 46, 32, 20, { w: 550, fill: '#5d5868' }); },
        back: (c) => { box(c, 0, 0, 204, 50, 0, '#16a45c'); icon(c, 'check', 34, 13, 24, '#fff', 3); text(c, 'Connected', 67, 32, 20.5, { w: 600, fill: '#fff' }); } },
    } });
    const spill = st.halo({ size: 4.2, color: '#22e08a' });
    const finger = s.finger({ size: 0.13 });

    // ---- the glass
    const brain = new s.Group(); s.stage.add(brain);
    const glass = st.pane({ w: 0.98, h: 0.98, r: 0.27, d: 0.15, frost: 4, tint: '#c9b2ff', wash: 0.2, parent: brain });
    const mark = st.decal({ w: 300, h: 300, k: 0.0024, res: 3, light: 1, parent: glass, draw: (c) => c.drawImage(art.wave, 14, 14, 272, 272) });
    const aura = st.halo({ size: 3.4, color: '#a66bff' });
    const docs = DOCS.map(([title, a, b], i) => st.piece({ w: 430, h: 300, r: 28, k: 0.0022, d: 0.018, res: 2.6, draw: (c) => {
      box(c, 30, 30, 56, 56, 17, '#f2ecff'); icon(c, ['undo-2', 'ruler', 'truck'][i], 45, 45, 26, VIOLET, 2.1);
      text(c, title, 102, 67, 28, { w: 650, track: -0.03 }); c.fillStyle = HAIR; c.fillRect(30, 110, 370, 1.5);
      text(c, a, 30, 156, 22, { fill: BODY }); text(c, b, 30, 188, 22, { fill: BODY }); tag(c, 'Active', 30, 228, { size: 17, bg: '#e4f7ed', fg: '#0c7a45', dot: OK });
    } }));

    // ---- the answer
    const ANSWER = 'Yes, you can exchange it within 7 days, tags on.', Q = 11.55, A = 12.35;
    const phone = s.phone((c, t) => {
      const n = Math.floor(clamp((t - A) / 0.95) * ANSWER.length);
      thread(c, t, [{ at: Q, me: true, text: 'If M is tight, can I exchange it?' }, { at: A, typing: 0.5, text: ANSWER.slice(0, Math.max(3, n)) }], { size: 25, time: '9:12' });
    });
    const source = st.piece({ w: 330, h: 104, r: 30, k: 0.0021, d: 0.024, res: 3, draw: (c) => { box(c, 20, 20, 64, 64, 20, '#f2ecff'); icon(c, 'undo-2', 37, 37, 30, VIOLET, 2.2); text(c, 'From', 102, 46, 18, { fill: MUTE }); text(c, 'Returns policy', 102, 74, 25, { w: 620, track: -0.03 }); } });

    const PS = 1.32; st.shade({ w: 0.72, h: 1.5, r: 0.12, parent: phone }); docs.forEach((d) => st.shade({ w: 0.95, h: 0.66, r: 0.06, soft: 0.22, o: 0.34, parent: d })); st.shade({ w: 0.98, h: 0.98, r: 0.27, parent: brain }); st.shade({ w: 0.69, h: 0.22, r: 0.06, soft: 0.14, o: 0.34, parent: source });

    return (t, wave) => {
      // the screen arrives in pieces, works, then folds away
      const inn = show(t, 2.2, 1e9, { dur: 1.5, bounce: 0.04 }), fold = prog(t, FOLD, FOLD + 1.0, E.move);
      p.visible = t > 2.15 && fold < 0.995;
      const sc = lerp(1, 0.12, fold);
      s.put(p, { y: -0.02 + (1 - clamp(inn)) * -0.5, z: -fold * 1.1, rx: -0.05 + (1 - clamp(inn)) * -0.5, ry: 0.02 * wave(1) - fold * 1.9, s: p.visible ? sc * lerp(0.86, 1, clamp(inn)) : 0 });
      const apart = lerp(1, 0.34, spring(t, 2.35, 1.5, 0.1)) * (1 - prog(t, 4.95, 5.75, E.move)) + 0.05;
      const press = tapAt(t, TAP);
      p.open((id) => apart * (1 + 0.5 * (1 - spring(t, 2.3 + ['pill', 'openai', 'claude', 'gemini', 'key', 'model', 'go'].indexOf(id) * 0.07, 1.1, 0.12))), { go: -0.02 * press, key: 0.05 * prog(t, TYPE - 0.4, TYPE) * (1 - prog(t, TAP, TAP + 0.4)) });
      p.part.pill.rotation.x = Math.PI * spring(t, TAP + 0.18, 0.8, 0.22);
      p.part.pill.position.z += 0.16 * Math.sin(clamp(prog(t, TAP + 0.18, TAP + 0.9, E.linear)) * Math.PI);
      p.part.openai.scale.setScalar(1 + 0.05 * tapAt(t, PICK));
      spill.position.set(0.3, 0.3, -0.7); spill.set(0.85 * live(t) * (1 - prog(t, FOLD - 0.1, FOLD + 0.7, E.move)));

      const seen = show(t, 2.75, 5.45, { bounce: 0, dur: 0.6 }), go = prog(t, PICK + 0.2, PICK + 0.9, E.move), up = prog(t, TYPED - 0.35, TAP - 0.1, E.move);
      const A1 = p.at(180, 236), A2 = p.at(420, 440), A3 = p.at(640, 368);
      const L = (i) => lerp(lerp(A1[i], A2[i], go), A3[i], up);
      finger.set(p.position.x + L(0) + (1 - clamp(seen)) * 0.3, p.position.y + L(1) - (1 - clamp(seen)) * 0.3, 0.12 + lerp(0.12, 0.46, up) * apart, Math.max(tapAt(t, PICK), press), clamp(seen) * (1 - 0.75 * go * (1 - up)));

      // the glass takes its place
      const born = spring(t, FOLD + 0.25, 1.35, 0.12), gone = prog(t, 8.75, 9.35, E.exit), charge = DOC_AT.reduce((a, d) => a + prog(t, d + 0.35, d + 0.8), 0) / 3;
      s.put(brain, { y: 0.012 * wave(3), z: 0.42 - gone * 0.6, ry: -Math.PI * 1.02 * (1 - clamp(born, 0, 1.2)) + 0.1 - 0.12 * prog(t, 7, 9, E.linear), rx: 0.03, s: t > FOLD + 0.2 && gone < 1 ? clamp(born, 0, 1.1) * (1 - gone) : 0 });
      glass.children[0].visible = brain.visible; mark.position.z = 0.079; mark.mat.uniforms.light.value = 1 + 1.6 * charge; glass.mat.uniforms.wash.value = 0.16 + 0.2 * charge;
      aura.position.set(0, 0, -0.5); aura.set((0.2 + 0.65 * charge) * clamp(born) * (1 - gone));
      docs.forEach((d, i) => {
        const k = spring(t, DOC_AT[i], 1.25, 0.08), kk = clamp(k), side = [-1, 1, -1][i];
        const X = [-0.96, 0.98, -0.78][i], Y = [0.36, 0.1, -0.38][i], Z = [-0.05, -0.12, 0.1][i];
        s.put(d, { x: X * lerp(2.6, 1, k) * (1 - 0.94 * gone), y: lerp(Y - 0.35, Y, k) * (1 - gone) + 0.01 * wave(2, i), z: Z - (1 - kk) * 0.8, ry: side * -0.16 * k + side * (1 - kk) * 1.1, rz: [0.05, -0.045, 0.012][i], s: t > DOC_AT[i] && gone < 1 ? 1 - 0.6 * gone : 0 });
      });

      // the answer
      const ph = show(t, 11.0, 14.95, { dur: 1.3, bounce: 0.06, leave: 0.75 });
      s.put(phone, { x: 0, y: -0.24 - (1 - ph) * 1.8, z: 0, ry: -0.12 + (1 - clamp(ph)) * 0.7 + 0.02 * wave(2), rx: -0.02, s: ph > 0.002 ? PS : 0 });
      const src = show(t, A + 0.55, 14.6, { dur: 1.1, bounce: 0.2, leave: 0.5 });
      s.put(source, { x: 0.47 - (1 - clamp(src)) * 0.3, y: -0.2, z: 0.34, ry: -0.2 + (1 - clamp(src)) * -1.1, rz: -0.02, s: src });
    };
  },
});
