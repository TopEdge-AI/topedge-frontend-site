/**
 * The site's living backdrop: folds of light under a fine dot screen, drawn on the GPU.
 *
 * - One WebGL2 context serves every backdrop on the page. Each surface is drawn off screen and
 *   copied into its own 2D canvas, so a page may hold any number of them.
 * - The pointer drags a small fluid grid. The grid bends the folds and lights the dots, so the
 *   trail swirls and settles instead of a spot following the cursor. A press sends a ring out.
 * - Only surfaces on screen are drawn: 30 frames a second at rest, every frame while touched.
 *   A slow machine is drawn smaller, and reduced motion gets one still frame.
 */

export type FieldShape = 'corner' | 'rise' | 'side' | 'crown';

const VERT = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 size;      // CSS pixels
uniform float scale;    // buffer pixels per CSS pixel
uniform float t, seed, live;
uniform int shape;      // 0 corner, 1 rise, 2 side, 3 crown
uniform vec3 ramp[5];
uniform sampler2D flow; // rg push, b energy
out vec4 outColor;

vec3 pick(float v){
  v = clamp(v, 0., 1.) * 4.; float i = floor(min(v, 3.)); float f = v - i; f = f * f * (3. - 2. * f);
  return mix(ramp[int(i)], ramp[int(i) + 1], f);
}
// Folded silk: each pass bends the cloth along its own waves. Returns its height.
float silk(vec2 p){
  p += seed * vec2(3.1, 7.7);
  for (float i = 1.; i < 5.; i++) {
    p.x += .66 / i * sin(i * 1.35 * p.y + t * (.19 + .03 * i) + i * 1.9);
    p.y += .56 / i * cos(i * 1.18 * p.x - t * (.15 + .02 * i) + i * .7);
  }
  return .5 + .33 * sin(p.x * 1.5 + p.y * .8) + .17 * sin(p.y * 1.9 - p.x * .6 + 1.3);
}
// Crown: rise, plus folds hanging from the top corners. 0 behind the headline, 1 out at the edges.
float drape(vec2 px){
  bool narrow = size.x < 640.;
  vec2 reach = narrow ? vec2(size.x * .66, 330.) : vec2(min(size.x * .5, 760.), 330.);
  float d = length((px - vec2(size.x * .5, narrow ? 370. : 345.)) / reach);
  return smoothstep(.68, 1.22, d) * (1. - smoothstep(.45, .8, px.y / size.y));
}
float bias(vec2 uv, float h){
  if (shape == 3) {
    float y = clamp((uv.y - .16) / .84, 0., 1.);
    return .06 + y * .6 + (h - .5) * (.3 + .4 * smoothstep(.35, .85, y)) + drape(uv * size) * (.3 + (h - .5) * .5);
  }
  if (shape == 1) return .06 + uv.y * .6 + (h - .5) * (.3 + .4 * smoothstep(.35, .85, uv.y));
  if (shape == 2) {
    bool narrow = size.x < 640.;
    float k = clamp(narrow ? (uv.y - .28) / .34 : (uv.x - .3) / .5, 0., 1.);
    return k * (.6 + (h - .5) * .9);
  }
  return .46 + (uv.y - uv.x) * .3 + (h - .5) * .74;
}
void main(){
  vec2 px = vec2(gl_FragCoord.x, size.y * scale - gl_FragCoord.y) / scale;
  // Staggered lattice, like a printed screen.
  float cell = 5.;
  vec2 pitch = vec2(cell, cell * .866);
  float row = floor(px.y / pitch.y);
  float off = mod(row, 2.) * .5;
  vec2 mid = vec2((floor(px.x / cell - off) + .5 + off) * cell, (row + .5) * pitch.y);
  float r = length(px - mid), aa = .7 / scale + .1;
  vec2 uv = px / size, mu = mid / size;
  float unit = clamp(size.x * .3, 210., 430.);

  vec3 fl = texture(flow, uv).rgb, fm = texture(flow, mu).rgb;
  vec2 push = (fl.rg - .5019608) * 2.;
  float heat = smoothstep(.02, .8, fl.b), heatM = smoothstep(.02, .8, fm.b);

  vec2 q = px / unit - push * .85;
  float h = silk(q), e = .03;
  vec2 slope = vec2(silk(q + vec2(e, 0.)) - h, silk(q + vec2(0., e)) - h) / e + push * .5;
  float v = bias(uv, h);
  vec3 col = pick(v);

  // Lit like cloth: a soft lamp from the upper left, a tight highlight on the turned edge.
  vec3 n = normalize(vec3(-slope * .75, 1.));
  float lamp = dot(n, normalize(vec3(-.55, -.7, .75)));
  float shine = pow(clamp(dot(n, normalize(vec3(-.5, -.62, 1.35))), 0., 1.), 26.);
  float body = shape == 1 ? smoothstep(.35, .85, uv.y) : shape == 3 ? max(smoothstep(.45, .88, uv.y), drape(px) * .85) : shape == 2 ? smoothstep(.1, .5, v) : 1.;
  vec3 light = shape == 2 ? mix(ramp[3], ramp[4], .75) : mix(ramp[0], vec3(1.), .5);
  // Shade towards the deeper dye, never towards grey.
  float dark = clamp((.62 - lamp) * 1.5, 0., 1.) * body;
  col = mix(col, shape == 2 ? pick(v - .3) : pick(v + .34) , dark * .8);
  col = mix(col, light, shine * (.3 + .3 * heat) * body);

  // The dot screen rides the cloth and swells in the wake of the pointer.
  float hm = silk(mid / unit - (fm.rg - .5019608) * 1.7 + vec2(.3, -.22));
  float grow = clamp(smoothstep(.45, .98, hm) * .5 + heatM * .9, 0., 1.);
  float dotR = cell * .46 * sqrt(grow);
  float d = (1. - smoothstep(dotR - aa, dotR + aa, r)) * step(.015, grow);
  vec3 ink = shape == 2 ? mix(pick(v + .25), light, heatM * .8) : light;
  col = mix(col, ink, d * (.3 + .6 * heatM) * (shape == 2 ? smoothstep(.0, .25, v + heatM * .6) : 1.));

  float cover = 1.;
  if (shape == 1 || shape == 3) {
    float my = shape == 3 ? clamp((mu.y - .16) / .84, 0., 1.) : mu.y;
    // The top dissolves dot by dot, and the pointer can pull colour up into it.
    float edge = my * 2.1 + (hm - .5) * .62 * (1. - my) - .14 + heatM * .6 * smoothstep(.1, .5, my);
    if (shape == 3) edge = max(edge, drape(mid) * 1.15 + (hm - .5) * .35 * drape(mid));
    float c = clamp(edge, 0., 1.); c = c * c * (3. - 2. * c);
    float R = cell * .62 * sqrt(c);
    float dots = 1. - smoothstep(R - aa, R + aa, r);
    cover = mix(dots * smoothstep(.0, .12, c), 1., smoothstep(.3, 1., c) * .999);
    cover = max(cover * .55 + c * .45, 0.) * smoothstep(0., .06, c);
  }
  outColor = vec4(clamp(col, 0., 1.) * cover, cover);
}`;

const GRID = 56;

export type Surface = {
  canvas: HTMLCanvasElement;
  pen: CanvasRenderingContext2D;
  w: number;
  h: number;
  shape: FieldShape;
  seed: number;
  ramp: Float32Array;
  goal: Float32Array;
  /** Fluid grid: push x, push y, energy. */
  gw: number;
  gh: number;
  vel: Float32Array;
  next: Float32Array;
  bytes: Uint8Array;
  heat: number;
  visible: boolean;
  dirty: boolean;
};

const SHAPES: Record<FieldShape, number> = { corner: 0, rise: 1, side: 2, crown: 3 };

type Gpu = { gl: WebGL2RenderingContext; canvas: HTMLCanvasElement; u: Record<string, WebGLUniformLocation | null>; tex: WebGLTexture };

let gpu: Gpu | null | undefined;
const surfaces = new Set<Surface>();
let raf = 0;
let last = 0;
let quality = 1;
let slow = 0;

function open(): Gpu | null {
  if (gpu !== undefined) return gpu;
  gpu = null;
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const program = gl.createProgram();
  const tex = gl.createTexture();
  if (!program || !tex) return null;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) {
    gl.texParameteri(gl.TEXTURE_2D, k, v);
  }
  const u = Object.fromEntries(['size', 'scale', 't', 'seed', 'live', 'shape', 'ramp', 'flow'].map((n) => [n, gl.getUniformLocation(program, n)]));
  canvas.addEventListener('webglcontextlost', () => {
    gpu = undefined;
    surfaces.forEach((s) => { s.dirty = true; });
  });
  gpu = { gl, canvas, u, tex };
  return gpu;
}

/** Whether this browser can draw the field at all. */
export const canDraw = () => open() !== null;

/** Lets the push drift along itself, spread a little and die away. */
export function settle(s: Surface) {
  const { gw, gh, vel, next } = s;
  let heat = 0;
  for (let y = 0, k = 0; y < gh; y += 1) {
    for (let x = 0; x < gw; x += 1, k += 3) {
      const bx = Math.min(gw - 1.001, Math.max(0, x - vel[k] * 1.6));
      const by = Math.min(gh - 1.001, Math.max(0, y - vel[k + 1] * 1.6));
      const x0 = bx | 0;
      const y0 = by | 0;
      const fx = bx - x0;
      const fy = by - y0;
      const p = (y0 * gw + x0) * 3;
      const q = p + (x0 + 1 < gw ? 3 : 0);
      const down = y0 + 1 < gh ? gw * 3 : 0;
      for (let c = 0; c < 3; c += 1) {
        const top = vel[p + c] + (vel[q + c] - vel[p + c]) * fx;
        const bot = vel[p + down + c] + (vel[q + down + c] - vel[p + down + c]) * fx;
        const here = top + (bot - top) * fy;
        const l = x ? vel[k - 3 + c] : here;
        const r = x + 1 < gw ? vel[k + 3 + c] : here;
        const a = y ? vel[k - gw * 3 + c] : here;
        const b = y + 1 < gh ? vel[k + gw * 3 + c] : here;
        const v = (here * 0.88 + (l + r + a + b) * 0.03) * (c === 2 ? 0.935 : 0.955);
        next[k + c] = v;
        if (c === 2 && v > heat) heat = v;
      }
    }
  }
  s.vel = next;
  s.next = vel;
  s.heat = heat;
}

/** The pointer moved from a to b (CSS pixels inside the surface): stir the grid along the way. */
export function stir(s: Surface, ax: number, ay: number, bx: number, by: number) {
  const cell = s.w / s.gw;
  const dx = bx - ax;
  const dy = by - ay;
  const far = Math.hypot(dx, dy);
  if (!far) return;
  const steps = Math.min(24, Math.max(1, Math.ceil(far / cell)));
  const pushX = Math.max(-1, Math.min(1, dx / 46));
  const pushY = Math.max(-1, Math.min(1, dy / 46));
  const reach = Math.max(1.5, 46 / cell);
  const power = Math.min(1, 0.25 + far / 70);
  for (let i = 1; i <= steps; i += 1) splat(s, (ax + (dx * i) / steps) / cell, (ay + (dy * i) / steps) / cell, reach, pushX, pushY, power / Math.sqrt(steps));
  wake();
}

function splat(s: Surface, cx: number, cy: number, reach: number, px: number, py: number, power: number) {
  const { gw, gh, vel } = s;
  const x1 = Math.min(gw - 1, Math.ceil(cx + reach * 2));
  const y1 = Math.min(gh - 1, Math.ceil(cy + reach * 2));
  for (let y = Math.max(0, Math.floor(cy - reach * 2)); y <= y1; y += 1) {
    for (let x = Math.max(0, Math.floor(cx - reach * 2)); x <= x1; x += 1) {
      const g = Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (reach * reach)) * power;
      const k = (y * gw + x) * 3;
      vel[k] = Math.max(-1, Math.min(1, vel[k] + px * g * 0.6));
      vel[k + 1] = Math.max(-1, Math.min(1, vel[k + 1] + py * g * 0.6));
      vel[k + 2] = Math.min(1, vel[k + 2] + g * 0.5);
    }
  }
  s.heat = Math.max(s.heat, 0.1);
}

/** A press: everything around the point is pushed outwards. */
export function ring(s: Surface, x: number, y: number) {
  const cell = s.w / s.gw;
  const reach = Math.max(3, 130 / cell);
  for (let j = 0, k = 0; j < s.gh; j += 1) {
    for (let i = 0; i < s.gw; i += 1, k += 3) {
      const dx = i - x / cell;
      const dy = j - y / cell;
      const d = Math.hypot(dx, dy) || 1;
      const g = Math.exp(-(((d - reach * 0.7) / (reach * 0.55)) ** 2));
      s.vel[k] = Math.max(-1, Math.min(1, s.vel[k] + (dx / d) * g * 0.9));
      s.vel[k + 1] = Math.max(-1, Math.min(1, s.vel[k + 1] + (dy / d) * g * 0.9));
      s.vel[k + 2] = Math.min(1, s.vel[k + 2] + g * 0.8);
    }
  }
  s.heat = 1;
  wake();
}

export function resize(s: Surface, w: number, h: number) {
  s.w = w;
  s.h = h;
  s.gw = Math.max(8, Math.min(GRID, Math.round(w / 16)));
  s.gh = Math.max(6, Math.min(GRID, Math.round((s.gw * h) / w)));
  s.vel = new Float32Array(s.gw * s.gh * 3);
  s.next = new Float32Array(s.vel.length);
  s.bytes = new Uint8Array(s.gw * s.gh * 4);
  s.heat = 0;
  s.dirty = true;
}

function draw(s: Surface, seconds: number) {
  const g = open();
  if (!g || !s.w || !s.h) return false;
  const { gl, u } = g;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const scale = Math.min(dpr, Math.sqrt(2.2e6 / (s.w * s.h))) * quality;
  const W = Math.max(1, Math.round(s.w * scale));
  const H = Math.max(1, Math.round(s.h * scale));
  if (g.canvas.width < W || g.canvas.height < H) {
    g.canvas.width = Math.max(g.canvas.width, W);
    g.canvas.height = Math.max(g.canvas.height, H);
  }
  if (s.canvas.width !== W || s.canvas.height !== H) {
    s.canvas.width = W;
    s.canvas.height = H;
  }
  for (let i = 0, k = 0, b = 0; i < s.gw * s.gh; i += 1, k += 3, b += 4) {
    s.bytes[b] = 128 + s.vel[k] * 127;
    s.bytes[b + 1] = 128 + s.vel[k + 1] * 127;
    s.bytes[b + 2] = s.vel[k + 2] * 255;
    s.bytes[b + 3] = 255;
  }
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, s.gw, s.gh, 0, gl.RGBA, gl.UNSIGNED_BYTE, s.bytes);
  gl.viewport(0, 0, W, H);
  gl.enable(gl.SCISSOR_TEST);
  gl.scissor(0, 0, W, H);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(u.size, W / scale, H / scale);
  gl.uniform1f(u.scale, scale);
  gl.uniform1f(u.t, seconds);
  gl.uniform1f(u.seed, s.seed);
  gl.uniform1i(u.shape, SHAPES[s.shape]);
  gl.uniform3fv(u.ramp, s.ramp);
  gl.uniform1i(u.flow, 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  // Must run in the same task as the draw: the shared buffer is not kept.
  s.pen.globalCompositeOperation = 'copy';
  s.pen.drawImage(g.canvas, 0, g.canvas.height - H, W, H, 0, 0, W, H);
  if (!('ready' in s.canvas.dataset)) {
    s.canvas.dataset.ready = '';
    s.canvas.style.background = 'none';
  }
  s.dirty = false;
  return true;
}

function tick(now: number) {
  raf = 0;
  const on = [...surfaces].filter((s) => s.visible);
  if (!on.length) return;
  raf = requestAnimationFrame(tick);
  const busy = on.some((s) => s.heat > 0.004 || s.ramp.some((v, i) => Math.abs(v - s.goal[i]) > 0.004));
  if (!busy && now - last < 32) return;
  const gap = now - last;
  last = now;
  for (const s of on) {
    if (s.heat > 0.004) settle(s);
    for (let i = 0; i < s.ramp.length; i += 1) s.ramp[i] += (s.goal[i] - s.ramp[i]) * 0.12;
    draw(s, now / 1000);
  }
  // Late frames in a row: draw fewer pixels. It never climbs back, so it cannot flicker.
  slow = gap > 58 && gap < 400 ? slow + 1 : Math.max(0, slow - 0.5);
  if (slow > 14 && quality > 0.5) {
    quality = quality > 0.75 ? 0.7 : 0.5;
    slow = 0;
  }
}

export function wake() {
  if (!raf) raf = requestAnimationFrame(tick);
}

export function join(s: Surface) {
  surfaces.add(s);
}
export function leave(s: Surface) {
  surfaces.delete(s);
}
/** One finished frame, for reduced motion. */
export function still(s: Surface) {
  s.ramp.set(s.goal);
  draw(s, 12);
}
