/**
 * Direction shared by every film, applied after the film has placed its props.
 *
 * calm(): nothing pops. A prop that a film grows from nothing fades in at (almost) full size, and
 * tilts are reduced to a hint. fitCamera(): every held shot shows whole screens, in any frame shape.
 */
import * as THREE from 'three';
import { clamp, lerp } from '../../src/lib/time';

const STEP = 1 / 40, FADE = 0.26, TILT = 0.24;
const isProp = (o) => o.isGroup && (o.userData.w || o.userData.size || o.userData.phone || o.userData.pane);
const I = new THREE.Quaternion();

export function calm(stage, script, dur) {
  const props = [];
  stage.traverse((o) => { if (isProp(o)) props.push({ o, raw: { q: o.quaternion.clone(), s: o.scale.x, v: o.visible } }); });
  const wave = (t) => (n, ph = 0) => Math.sin((t / dur) * Math.PI * 2 * n + ph);
  const restore = () => { for (const p of props) { p.o.quaternion.copy(p.raw.q); p.o.scale.setScalar(p.raw.s); p.o.visible = p.raw.v; } };
  const save = () => { for (const p of props) { p.raw.q.copy(p.o.quaternion); p.raw.s = p.o.scale.x; p.raw.v = p.o.visible; } };

  // Read the whole story once: how big each prop is when it rests, when it comes and goes, whether it turns over.
  const N = Math.ceil(dur / STEP), z = new THREE.Vector3();
  for (const p of props) { p.size = new Float32Array(N); p.flips = false; }
  for (let i = 0; i < N; i++) {
    script(i * STEP, wave(i * STEP));
    for (const p of props) { p.size[i] = p.o.visible ? p.o.scale.x : 0; if (p.size[i] > 0.05 && z.set(0, 0, 1).applyQuaternion(p.o.quaternion).z < -0.15) p.flips = true; }
  }
  for (const p of props) {
    const max = p.size.reduce((a, b) => Math.max(a, b), 0); let rest = Infinity;
    for (let i = 6; i < N; i++) if (p.size[i] > 0.4 * max && Math.abs(p.size[i] - p.size[i - 6]) < 0.004) rest = Math.min(rest, p.size[i]);
    p.rest = Number.isFinite(rest) ? rest : max;
    p.edges = []; // [time, +1 comes / -1 goes], only where the film grew or shrank it
    for (let i = 0; i < N; i++) {
      const a = p.size[(i + N - 1) % N], b = p.size[i];
      if (a <= 0.004 && b > 0.004 && b < 0.93 * p.rest) p.edges.push([i * STEP, 1]);
      if (a > 0.004 && b <= 0.004 && a < 0.93 * p.rest) p.edges.push([i * STEP, -1]);
    }
  }
  const alpha = (p, t) => p.edges.reduce((k, [at, way]) => {
    let d = (t - at) * way; if (d < -dur / 2) d += dur; if (d > dur / 2) d -= dur;
    return d >= 0 && d < FADE ? Math.min(k, d / FADE) : k;
  }, 1);

  /** u is the sample's place in the exposure, 0..1: a prop at 40% is drawn in 40% of the samples. */
  return (t, wv, u = 0) => {
    restore(); script(t, wv ?? wave(t)); save();
    for (const p of props) {
      const { o } = p;
      if (!o.visible) continue;
      const k = alpha(p, t);
      if (k < 1) { const e = k * k * (3 - 2 * k); o.visible = u < e; }
      if (p.edges.length && o.scale.x < p.rest) o.scale.setScalar(lerp(p.rest * 0.965, p.rest, clamp((o.scale.x / p.rest - 0.2) / 0.8)));
      if (!p.flips) o.quaternion.copy(I.identity().slerp(p.raw.q, TILT));
    }
  };
}

/**
 * Moves each held camera back, and sideways, until the screens on show are whole. Wide frames may
 * keep a gentle close-up; square and tall ones (phones) always show everything.
 */
export function fitCamera({ holds, stage, soft, dur, fov, aspect, words }) {
  const props = [], c = new THREE.Vector3(), cam = new THREE.PerspectiveCamera(fov, aspect, 0.05, 40);
  stage.traverse((o) => { if (isProp(o)) props.push(o); });
  const most = aspect > 1.2 ? 1.4 : 2, margin = aspect > 1.2 ? 0.89 : 0.86;
  const shown = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  const done = holds.map((h, i) => {
    const from = i ? h.t + h.d * 0.8 : 0, to = holds[i + 1]?.t ?? dur, mid = [0.1, 0.3, 0.5, 0.7, 0.92].map((k) => lerp(from, Math.max(from, to), k)).filter((t) => !words.some((w) => t >= w.at && t < w.to));
    if (!mid.length) return null;
    cam.fov = fov; cam.position.set(Math.sin(h.yaw) * Math.cos(h.pitch), Math.sin(h.pitch), Math.cos(h.yaw) * Math.cos(h.pitch)).multiplyScalar(h.dist).add(h.at);
    cam.up.set(0, 1, 0); cam.lookAt(h.at); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
    const box = [1e9, 1e9, -1e9, -1e9], was = new Map(), wide = Math.max(aspect, 1.55) / aspect;
    const grab = (o) => {
      const [w, ht, d] = o.userData.phone ? [...o.userData.phone, 1] : o.userData.w ? [o.userData.w, o.userData.h] : o.userData.size ?? o.userData.pane;
      const b = [1e9, 1e9, -1e9, -1e9];
      for (const x of [-w / 2, w / 2]) for (const y of [-ht / 2, ht / 2]) { c.set(x, y, 0).applyMatrix4(o.matrixWorld).project(cam); b[0] = Math.min(b[0], c.x); b[1] = Math.min(b[1], c.y); b[2] = Math.max(b[2], c.x); b[3] = Math.max(b[3], c.y); }
      if (d) { b[1] = Math.max(b[1], -0.95); b[3] = Math.min(b[3], 0.98); } // a phone may run off the bottom of the frame
      return b;
    };
    mid.forEach((t, n) => {
      soft(t + 0.12, undefined, 0); stage.updateMatrixWorld(true); const next = new Map();
      for (const o of props) if (shown(o)) next.set(o, grab(o));
      soft(t, undefined, 0); stage.updateMatrixWorld(true);
      for (const o of props) {
        if (!shown(o) || !next.has(o)) continue;
        const b = grab(o), q = next.get(o), move = Math.max(...b.map((v, k) => Math.abs(v - q[k])));
        const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
        if (move > 0.1 || Math.abs(cx) > wide * (aspect > 1.2 ? 1.25 : 0.92) || Math.abs(cy) > 1.3) continue; // passing through, or parked outside
        for (const k of [0, 1]) { box[k] = Math.min(box[k], b[k]); box[k + 2] = Math.max(box[k + 2], b[k + 2]); }
      }
      was.set(n, 1);
    });
    if (box[0] > box[2]) return null;
    // Centre first, then step back.
    const half = Math.tan((fov * Math.PI) / 360) * h.dist, free = aspect > 1.2 ? 0.6 : 1;
    const dx = ((box[0] + box[2]) / 2) * half * aspect * free, over = [(box[2] - box[0]) / 2 + Math.abs((box[0] + box[2]) / 2) * (1 - free), (box[3] - box[1]) / 2];
    const tall = Math.max(Math.abs(box[3]), Math.abs(box[1])), dy = tall > margin ? ((box[1] + box[3]) / 2) * half : 0;
    h.at.x += dx; h.at.y += dy;
    const k = clamp(Math.max(over[0] / margin, (dy ? over[1] : tall) / margin, aspect > 1.2 ? 1 : 0.94), aspect > 1.2 ? 1 : 0.94, most);
    h.dist *= k;
    return [dx, dy, k];
  });
  // A shot that starts under the words takes the framing of the one it leads into.
  holds.forEach((h, i) => {
    if (done[i]) return;
    const next = done.slice(i + 1).find(Boolean) ?? done.find(Boolean);
    if (next) { h.at.x += next[0]; h.at.y += next[1]; h.dist *= next[2]; }
  });
}
