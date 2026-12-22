/**
 * Abandoned cart recovery, 16 s, one unbroken take.
 *  0.0  A finger hovers over Pay, then leaves. "She was one tap from paying."
 *  3.0  The sun crosses the set while the clock rolls 25 minutes.
 *  5.2  WhatsApp lands. The phone feels it and lights the room.
 *  6.6  The saved cart comes off the screen. One tap, then the tap she never made.
 * 10.7  The Shopify order slides out from behind the phone and turns over to Paid.
 * 14.3  The phone turns once and it is the first frame again.
 */
import * as THREE from 'three';
import { clamp, lerp, prog, spring, keys, E } from '../../../src/lib/time';
import { PHONE, phone, plasterSet, windowShade, slab } from '../objects';
import { surface, checkout, lockScreen, chat, bubble, banner, order, pill, headline, BUBBLE, BANNER, ORDER, INK } from '../ui';

export const DURATION = 16;
const PT = PHONE.screenW / 393; // one phone point in world units
const HOME = new THREE.Vector3(0.62, -0.075, 0.06); // where the phone floats
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const col = (h) => new THREE.Color(h);
const VIOLET = col(0x9a7bff), WHITE = col(0xfff3ea);

/** Type on glass: colours are converted before they are blended, so pale letters keep clean edges. */
const ink = (map) => {
  map.colorSpace = THREE.NoColorSpace;
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: map } }, transparent: true, premultipliedAlpha: true, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 vUv; uniform sampler2D map; void main(){ vec4 c = texture2D(map, vUv); vec3 s = c.rgb / max(c.a, .001);
      s = mix(s / 12.92, pow((s + .055) / 1.055, vec3(2.4)), step(.04045, s)); gl_FragColor = vec4(s * c.a, c.a); }`,
  });
};

/** Camera holds. `at` is relative to the phone. The move between holds is eased; a slow drift never stops. */
const WIDE = {
  pay:    { pos: V(-0.62, -0.62, 1.95), at: V(-0.42, -0.2, 0), fov: 30, open: 0.03, focus: V(0.0, -0.3, 0.05) },
  dusk:   { pos: V(-0.95, 0.2, 3.95), at: V(-0.6, 0.02, 0), fov: 30, open: 0.022, focus: V(0, 0.1, 0) },
  ping:   { pos: V(-0.3, 0.12, 2.35), at: V(-0.32, 0.12, 0), fov: 30, open: 0.03, focus: V(0, 0.1, 0.1) },
  chat:   { pos: V(-1.15, 0.12, 2.2), at: V(-0.36, 0.02, 0.05), fov: 30, open: 0.024, focus: V(0, 0.05, 0.27) },
  tap:    { pos: V(-0.05, -0.32, 2.1), at: V(-0.24, -0.14, 0), fov: 30, open: 0.03, focus: V(0, -0.2, 0.05) },
  sold:   { pos: V(-0.42, 0.1, 3.3), at: V(-0.62, 0.0, 0), fov: 30, open: 0.02, focus: V(-0.6, 0, 0.25) },
};
const TALL = {
  pay:    { pos: V(-0.5, -0.36, 3.05), at: V(0, 0.27, 0), fov: 34, open: 0.03, focus: V(0.0, -0.25, 0.05) },
  dusk:   { pos: V(-0.4, 0.22, 4.3), at: V(0, 0.18, 0), fov: 34, open: 0.022, focus: V(0, 0.1, 0) },
  ping:   { pos: V(0.25, 0.16, 2.9), at: V(0, 0.17, 0), fov: 34, open: 0.03, focus: V(0, 0.1, 0.1) },
  chat:   { pos: V(-0.85, 0.3, 2.65), at: V(0.02, 0.36, 0.05), fov: 34, open: 0.024, focus: V(0, 0.05, 0.27) },
  tap:    { pos: V(0.2, -0.2, 2.5), at: V(0, -0.02, 0), fov: 34, open: 0.03, focus: V(0, -0.2, 0.05) },
  sold:   { pos: V(-0.15, 0.1, 3.7), at: V(0, 0.12, 0), fov: 34, open: 0.02, focus: V(0, 0, 0.3) },
};
/** [hold, move starts, move ends] */
const MOVES = [['pay'], ['dusk', 2.55, 4.5], ['ping', 4.75, 6.0], ['chat', 6.25, 7.7], ['tap', 8.7, 10.0], ['sold', 10.35, 11.9], ['pay', 14.1, 15.95]];

/** Light through the day. Sun direction, colour, strength; sky colour, strength. */
const LIGHT = [
  [0.0, { dir: V(-1.5, 2.05, 2.5), sun: col(0xffe9d0), sunK: 3.0, sky: col(0xffd9cc), skyK: 1.35, air: 0.12 }],
  [2.7, { dir: V(-1.35, 2.1, 2.5), sun: col(0xffe9d0), sunK: 3.0, sky: col(0xffd9cc), skyK: 1.35, air: 0.12 }],
  [3.75, { dir: V(1.1, 1.2, 2.4), sun: col(0xff9048), sunK: 3.4, sky: col(0xc98aa8), skyK: 0.6, air: 0.05 }],
  [4.9, { dir: V(2.7, 0.7, 1.9), sun: col(0xff4e2e), sunK: 0.35, sky: col(0x5a50b4), skyK: 0.34, air: 0.025 }],
  [6.4, { dir: V(2.3, 1.2, 2.2), sun: col(0xff9a62), sunK: 0.75, sky: col(0x6a5cba), skyK: 0.42, air: 0.03 }],
  [9.6, { dir: V(1.6, 1.6, 2.5), sun: col(0xffb27c), sunK: 1.3, sky: col(0x9a7cc4), skyK: 0.6, air: 0.05 }],
  [11.7, { dir: V(-0.9, 2.1, 2.6), sun: col(0xffeedc), sunK: 3.1, sky: col(0xffe0d2), skyK: 1.4, air: 0.12 }],
  [15.9, { dir: V(-1.5, 2.05, 2.5), sun: col(0xffe9d0), sunK: 3.0, sky: col(0xffd9cc), skyK: 1.35, air: 0.12 }],
];

/** The one finger in the film, in phone points, [time, x, y]. */
const FINGER = [[0.35, 330, 900], [1.35, 296, 744], [1.95, 292, 739], [2.65, 420, 880],
  [5.75, 380, 640], [6.22, 236, 318], [6.45, 236, 318], [7.6, 330, 700], [8.45, 330, 700], [9.02, 262, 512], [9.3, 262, 512], [9.98, 294, 738], [10.25, 294, 738], [10.75, 380, 900]];
const tapAt = (t, at) => prog(t, at - 0.13, at, E.move) * (1 - prog(t, at + 0.05, at + 0.3, E.move));
const T_BANNER = 5.2, T_OPEN = 6.32, T_BUBBLE = 6.72, T_TAP = 9.1, T_SHEET = 9.22, T_PAY = 10.12, T_CARD = 10.75, T_FLIP = 12.05, T_SPIN = 14.35;

/** Fast moments need more sub-frames, or the blur breaks up into copies. */
const QUICK = [[5.2, 5.75], [6.65, 7.35], [10.75, 11.5], [12.05, 12.6], [13.9, 15.85]];

export default async function build(engine, art) {
  const { scene, camera, sun, sky, w: W, h: H } = engine;
  const tall = W < H;
  const HOLD = tall ? TALL : WIDE;

  const env = engine.studio([
    { at: [-7, 3, 5], size: [3, 9], power: 5 },
    { at: [6, 5, 4], size: [2.2, 7], power: 4 },
    { at: [0, 9, 2], size: [9, 3], power: 2.6 },
    { at: [3, -6, 6], size: [6, 1.2], power: 1.2, color: 0xffb8a0 },
    { at: [0, 1, -9], size: [12, 6], power: 0.7, color: 0xff9a80 },
  ]);
  scene.environment = env;

  const set = plasterSet(0xf3a892);
  const shade = windowShade();
  scene.add(set, shade);
  const air = new THREE.HemisphereLight(0xffffff, 0xe8917c, 0.1);
  scene.add(air);

  const screen = surface(393, 852, 3);
  const body = phone(screen.map, env);
  const rig = new THREE.Group(); // the phone and everything attached to its screen
  rig.add(body);
  scene.add(rig);
  const glow = new THREE.PointLight(0xffffff, 0, 5, 1.3);
  glow.position.set(-0.1, 0.05, 0.62);
  rig.add(glow);

  const Z0 = PHONE.d / 2;
  const place = (o, box, z) => o.position.set((box.x + box.w / 2 - 196.5) * PT, (426 - box.y - box.h / 2) * PT, z);

  const bubbleTex = surface(BUBBLE.w, BUBBLE.h, 4);
  const bubbleObj = slab({ w: BUBBLE.w * PT, h: BUBBLE.h * PT, d: 0.012, r: 17 * PT, map: bubbleTex.map, glow: 0.68 });
  const shirtMap = new THREE.Texture(art.cut);
  Object.assign(shirtMap, { colorSpace: THREE.SRGBColorSpace, needsUpdate: true, flipY: false, anisotropy: 8, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const shirtH = 222 * PT, shirtW = (shirtH * art.cut.width) / art.cut.height;
  const cloth = new THREE.PlaneGeometry(shirtW, shirtH, 28, 28);
  { // ImageBitmaps cannot be flipped on upload, and cloth is never flat
    const p = cloth.attributes.position, uv = cloth.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / shirtW, v = p.getY(i) / shirtH;
      p.setZ(i, 0.05 * Math.cos(u * Math.PI * 0.95) + 0.006 * Math.sin(u * 23 + v * 5) - 0.02 * v);
      uv.setY(i, 1 - uv.getY(i));
    }
    cloth.computeVertexNormals();
  }
  const shirt = new THREE.Mesh(cloth, new THREE.MeshStandardMaterial({
    map: shirtMap, emissive: 0xffffff, emissiveMap: shirtMap, emissiveIntensity: 0.4, color: 0xc8c8c8, roughness: 1, envMapIntensity: 0.1, alphaTest: 0.55, side: THREE.DoubleSide,
  }));
  shirt.castShadow = true;
  bubbleObj.add(shirt);
  rig.add(bubbleObj);

  const bannerTex = surface(BANNER.w, BANNER.h, 4);
  const bannerObj = slab({ w: BANNER.w * PT, h: BANNER.h * PT, d: 0.014, r: 22 * PT, map: bannerTex.map, glow: 0.62, edge: 0xfdf6f2 });
  rig.add(bannerObj);

  const tipMat = new THREE.MeshStandardMaterial({ color: 0xb9b2ba, emissive: 0xffffff, emissiveIntensity: 0.12, transparent: true, opacity: 0.6, roughness: 0.7, envMapIntensity: 0.2 });
  const tip = new THREE.Mesh(new THREE.SphereGeometry(25 * PT, 40, 24), tipMat);
  tip.castShadow = true;
  rig.add(tip);

  const CK = tall ? 0.00195 : 0.00245;
  const faces = [false, true].map((paid) => { const s = surface(ORDER.w, ORDER.h, 4); s.draw((c) => order(c, { art, paid })); return s; });
  const card = slab({ w: ORDER.w * CK, h: ORDER.h * CK, d: 0.022, r: 22 * CK, map: faces[0].map, back: faces[1].map, glow: 0.55 });
  scene.add(card);
  const PILL = { w: 262, h: 46 };
  const pillTex = surface(PILL.w, PILL.h, 4);
  pillTex.draw((c) => pill(c, { ...PILL, label: 'Reminders stop here', name: 'check', bg: '#0b0a10', fg: '#fff' }));
  const chip = slab({ w: PILL.w * CK * 0.9, h: PILL.h * CK * 0.9, d: 0.018, r: 23 * CK * 0.9, map: pillTex.map, glow: 0.6, edge: 0x0b0a10 });
  scene.add(chip);

  /** Sets the camera to a hold, so type and cards can be laid out against that exact frame. */
  const look = (name) => {
    const k = HOLD[name];
    camera.fov = k.fov;
    camera.position.copy(HOME).add(k.pos);
    camera.lookAt(k.at.clone().add(HOME));
    camera.updateMatrixWorld(true);
  };
  /** Pins an object to a point of a hold's frame: x, y in -1..1, at a distance from the lens. */
  const pin = (obj, hold, x, y, dist, turn = 0) => {
    look(hold);
    const hh = Math.tan((camera.fov * Math.PI) / 360) * dist;
    obj.position.set(x * hh * (W / H), y * hh, -dist).applyMatrix4(camera.matrixWorld);
    obj.quaternion.copy(camera.quaternion).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, turn, 0)));
    return hh * 2;
  };

  const CREAM = '#fff4ec', SOFT = '#7d3f30', SOFTC = '#f3b9a4';
  /** Type as an object in the room. `x, y` is the top-left of the block in the hold's frame. */
  const type = (hold, x, y, size, lines, out, turn = 0) => {
    look(hold);
    const dist = -HOLD[hold].focus.clone().add(HOME).applyMatrix4(camera.matrixWorld.clone().invert()).z;
    const px = { w: 1260, h: 40 + lines.length * 106 + 60 }, s = surface(px.w, px.h, 1.6);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), ink(s.map));
    const tallness = pin(mesh, hold, 0, 0, dist, turn);
    const unit = (tallness * size) / 96;
    mesh.geometry = new THREE.PlaneGeometry(px.w * unit, px.h * unit);
    mesh.geometry.translate((px.w / 2 - 40) * unit, (-px.h / 2 + 40) * unit, 0);
    pin(mesh, hold, x, y, dist, turn);
    mesh.renderOrder = 5;
    scene.add(mesh);
    return (t) => {
      mesh.visible = t > lines[0].at - 0.05 && t < out + 0.5;
      if (mesh.visible) s.draw((c) => headline(c, t, { lines, out, size: 96, x: 40, y: 124 }));
    };
  };
  const X = tall ? -0.86 : -0.86;
  const words = [
    type('pay', X, tall ? 0.91 : 0.42, tall ? 0.068 : 0.092, [{ text: 'She was one tap', at: 0.25, fill: SOFT }, { text: 'from paying.', at: 0.62 }], 2.55, tall ? 0 : 0.1),
    type('dusk', X, tall ? 0.86 : 0.3, tall ? 0.072 : 0.1, [{ text: '25 minutes', at: 3.35, fill: CREAM }, { text: 'later,', at: 3.55, fill: CREAM }], 4.85, tall ? 0 : 0.1),
    type('chat', X, tall ? 0.86 : 0.36, tall ? 0.072 : 0.1, [{ text: 'her cart', at: 6.95, fill: SOFTC }, { text: 'finds her.', at: 7.2, fill: CREAM }], 8.75, tall ? 0 : 0.12),
    type('sold', X, tall ? 0.88 : 0.66, tall ? 0.052 : 0.074, [{ text: 'Same cart. Same shopper.', at: 11.1, fill: SOFT }, { text: 'Sold.', at: 12.35 }], 13.9),
  ];
  const cardAt = new THREE.Object3D(), chipAt = new THREE.Object3D();
  if (tall) { pin(cardAt, 'sold', 0, -0.5, 3.05); pin(chipAt, 'sold', 0, -0.8, 2.95); }
  else { pin(cardAt, 'sold', -0.49, -0.13, 2.95, 0.1); pin(chipAt, 'sold', -0.643, -0.555, 2.85, 0.1); }

  const paint = (t) => {
    const lit = spring(t, T_BANNER, 0.5, 0.05);
    screen.draw((c) => {
      if (t < 3 || t > T_SPIN + 0.62) {
        checkout(c, { art });
        const sleep = prog(t, 2.62, 2.95, E.move);
        if (t < 3 && sleep) { c.globalAlpha = sleep; c.fillStyle = '#000'; c.fillRect(0, 0, 393, 852); c.globalAlpha = 1; }
      } else if (t < T_OPEN + 0.5) {
        lockScreen(c, { lit: lit * prog(t, 3, 3.3), minutes: 25 * prog(t, 3.25, 4.95, E.move) });
        if (t < 3.3) { c.globalAlpha = 1 - prog(t, 3, 3.3); c.fillStyle = '#000'; c.fillRect(0, 0, 393, 852); c.globalAlpha = 1; }
        const open = prog(t, T_OPEN, T_OPEN + 0.45);
        if (open > 0) { // the chat grows out of the banner it was opened from
          c.save();
          const y = lerp(BANNER.y, 0, open), x = lerp(BANNER.x, 0, open);
          c.beginPath(); c.roundRect(x, y, 393 - 2 * x, lerp(BANNER.h, 852, open), lerp(22, 55, open)); c.clip();
          c.globalAlpha = clamp(open * 3);
          chat(c, {});
          c.restore();
        }
      } else {
        const up = prog(t, T_SHEET, T_SHEET + 0.5);
        if (up < 1) chat(c, {});
        if (up > 0) {
          c.fillStyle = `rgba(0,0,0,${0.35 * up})`; c.fillRect(0, 0, 393, 852);
          c.save();
          c.translate(0, (1 - up) * 852);
          c.beginPath(); c.roundRect(0, 0, 393, 900, 28 * (1 - up)); c.clip();
          checkout(c, { art, time: '8:10', press: tapAt(t, T_PAY), paid: Math.max(0, t - T_PAY - 0.08) });
          c.restore();
        }
      }
    });
    if (t > 6 && t < 10) bubbleTex.draw((c) => bubble(c, { art, press: tapAt(t, T_TAP) }));
    if (t > 5 && t < 7) bannerTex.draw((c) => banner(c, { art }));
    words.forEach((f) => f(t));
  };

  const at = V(), focus = V(), a = {}, out = { sunDir: V(), sunSize: 0.022, focus: 1, aperture: 0 };
  const mixHold = (t) => {
    let from = HOLD[MOVES[0][0]], k = 0, to = from;
    for (const [name, t0, t1] of MOVES.slice(1)) {
      if (t < t0) break;
      from = to; to = HOLD[name];
      k = prog(t, t0, t1, E.camera);
      if (k < 1) break;
      from = to; k = 0;
    }
    a.pos = from.pos.clone().lerp(to.pos, k); a.at = from.at.clone().lerp(to.at, k); a.focus = from.focus.clone().lerp(to.focus, k);
    a.fov = lerp(from.fov, to.fov, k); a.open = lerp(from.open, to.open, k);
    return a;
  };

  const pose = (raw) => {
    const t = ((raw % DURATION) + DURATION) % DURATION, wave = (n, ph = 0) => Math.sin((t / DURATION) * Math.PI * 2 * n + ph);

    // Light
    let i = 1;
    while (i < LIGHT.length - 1 && t > LIGHT[i][0]) i++;
    const [t0, p] = LIGHT[i - 1], [t1, n] = LIGHT[i], k = E.move(clamp((t - t0) / (t1 - t0)));
    out.sunDir.copy(p.dir).lerp(n.dir, k);
    sun.color.copy(p.sun).lerp(n.sun, k); sun.intensity = lerp(p.sunK, n.sunK, k);
    sky.color.copy(p.sky).lerp(n.sky, k); sky.intensity = lerp(p.skyK, n.skyK, k);
    air.intensity = lerp(p.air, n.air, k) * 3;
    sun.target.position.set(0.1, 0, 0); sky.target.position.set(0.1, 0, 0);
    shade.position.copy(out.sunDir).normalize().multiplyScalar(3.4);
    shade.lookAt(0, 0, 0);
    shade.userData.frond.rotation.z = 0.05 * wave(4) + 0.02 * wave(9, 1);

    // Phone: floats, feels the message arrive, and makes one full turn to close the loop.
    const hit = t - T_BANNER - 0.1, jolt = hit > 0 ? Math.exp(-hit * 5.5) * Math.sin(hit * 30) : 0;
    const press = tapAt(t, T_TAP) + tapAt(t, T_PAY) + tapAt(t, 6.3);
    const spin = prog(t, T_SPIN, T_SPIN + 1.45, E.move);
    rig.position.copy(HOME);
    rig.position.y += 0.012 * wave(4) + 0.012 * jolt + 0.05 * Math.sin(spin * Math.PI);
    rig.position.z -= 0.012 * press;
    rig.rotation.set(-0.03 + 0.05 * jolt + 0.012 * press, 0.02 + 0.035 * wave(2, 0.6) + spin * Math.PI * 2, 0.02 * jolt);

    const awake = t < 3 ? 1 - prog(t, 2.62, 2.95) : t < 5 ? 0 : spring(t, T_BANNER, 0.5, 0.05);
    const night = prog(t, 4.4, 5) * (1 - prog(t, 9.6, 11.4, E.move)), opened = prog(t, T_OPEN, T_OPEN + 0.5);
    glow.color.copy(VIOLET).lerp(WHITE, opened);
    glow.intensity = awake * lerp(0.12, lerp(1.5, 0.95, opened), night) * (1 - Math.sin(spin * Math.PI));
    body.userData.display.material.emissiveIntensity = lerp(0.8, t > 4 && t < 11.2 ? 0.86 : 0.72, awake);

    // Banner: drops in, floats, then becomes the chat.
    const land = spring(t, T_BANNER, 0.75, 0.26), gone = prog(t, T_OPEN - 0.05, T_OPEN + 0.2, E.move);
    bannerObj.visible = t > T_BANNER && gone < 1;
    place(bannerObj, BANNER, Z0 + 0.022 + 0.075 * (1 - gone) + 0.55 * (1 - land));
    bannerObj.position.y += (1 - land) * 0.42;
    bannerObj.rotation.x = -(1 - land) * 0.9;
    bannerObj.scale.setScalar(lerp(0.9, 1.04, clamp(land)) * (1 - 0.03 * tapAt(t, 6.3)));

    // The saved cart: rises out of the chat, the shirt further than its card.
    const rise = spring(t, T_BUBBLE, 0.95, 0.2), sink = prog(t, T_TAP + 0.08, T_TAP + 0.45, E.move);
    bubbleObj.visible = t > T_BUBBLE && t < T_SHEET + 0.35;
    const lift = rise * (1 - sink);
    place(bubbleObj, BUBBLE, Z0 + 0.012 + 0.17 * lift);
    bubbleObj.position.y -= (1 - clamp(rise, 0, 2)) * 0.3 - sink * 0.05;
    bubbleObj.position.x += 0.07 * lift;
    bubbleObj.scale.setScalar(lerp(0.55, 1, rise) * (1 + 0.13 * lift) * (1 - 0.02 * tapAt(t, T_TAP)));
    bubbleObj.rotation.set(-0.35 * (1 - rise), -0.16 * lift + 0.04 * Math.sin(t * 1.3) * lift, 0);
    const off = spring(t, T_BUBBLE + 0.28, 1.1, 0.24) * (1 - sink);
    const shirtScale = lerp(0.72, 1.02, off);
    shirt.position.set(-0.05 * off, (BUBBLE.h / 2 - 5 - BUBBLE.photo / 2) * PT + 0.012 * off, 0.012 + 0.13 * off - 0.02 * (1 - off));
    shirt.scale.set(shirtScale, shirtScale, lerp(0.05, 1, clamp(off)));
    shirt.rotation.set(0.02, 0.1 * Math.sin((t - 7) * 1.7) * off, 0.05 * Math.sin((t - 7) * 2.3) * Math.exp(-Math.max(0, t - 7) * 0.5) * off);

    // Finger
    const fx = keys(t, FINGER.map((f) => [f[0], f[1]]), E.move), fy = keys(t, FINGER.map((f) => [f[0], f[2]]), E.move);
    const seen = prog(t, 0.45, 1, E.move) * (1 - prog(t, 2.2, 2.6, E.move)) + prog(t, 5.75, 6.1, E.move) * (1 - prog(t, 6.4, 6.7, E.move)) + prog(t, 8.45, 8.8, E.move) * (1 - prog(t, 10.3, 10.65, E.move));
    const down = Math.max(tapAt(t, 6.3), tapAt(t, T_TAP), tapAt(t, T_PAY));
    const deck = t < 5 ? 0 : t < 7.5 ? 0.1 : 0.195 * lift;
    tip.visible = seen > 0.01;
    tip.position.set((fx - 196.5) * PT + (t > 8 && t < 9.5 ? 0.09 * lift : 0), (426 - fy) * PT, Z0 + deck + lerp(0.085, 0.02, down));
    tip.scale.set(1, 1, 0.22).multiplyScalar(lerp(1.12, 0.94, down));
    tipMat.opacity = 0.62 * seen;

    // Order card: out from behind the phone, one physical turn to Paid.
    const slide = spring(t, T_CARD, 1.15, 0.1) * (1 - prog(t, T_SPIN - 0.4, T_SPIN + 0.3, E.move));
    const flip = spring(t, T_FLIP, 0.95, 0.16);
    card.visible = t > T_CARD && slide > 0.002;
    card.position.copy(rig.position).add(V(0, -0.15, -0.2)).lerp(cardAt.position, slide);
    card.position.z += 0.24 * Math.sin(clamp(flip) * Math.PI);
    card.position.y += 0.05 * Math.sin(clamp(flip) * Math.PI) + 0.01 * wave(5);
    card.quaternion.copy(cardAt.quaternion).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(flip * Math.PI, (1 - slide) * -0.7 + 0.02 * wave(3), 0)));
    card.scale.setScalar(lerp(0.72, 1, slide));

    const drop = spring(t, T_FLIP + 0.75, 0.7, 0.2) * (1 - prog(t, T_SPIN - 0.5, T_SPIN - 0.1, E.exit));
    chip.visible = drop > 0.003;
    chip.position.copy(chipAt.position); chip.position.y -= (1 - drop) * 0.12;
    chip.quaternion.copy(chipAt.quaternion);
    chip.scale.setScalar(Math.max(0.001, drop));

    // Camera
    const c = mixHold(t);
    camera.fov = c.fov;
    camera.position.copy(HOME).add(c.pos);
    camera.position.x += 0.1 * wave(2, 0.4); camera.position.y += 0.045 * wave(3, 1.2); camera.position.z += 0.08 * wave(2, 2.1);
    camera.lookAt(at.copy(c.at).add(HOME));
    camera.updateMatrixWorld(true);
    focus.copy(c.focus).add(HOME);
    out.focus = Math.max(0.3, -focus.applyMatrix4(camera.matrixWorldInverse.copy(camera.matrixWorld).invert()).z);
    out.aperture = c.open;
    return out;
  };
  return { pose, paint, samples: (t, n) => (QUICK.some(([a, b]) => t >= a && t <= b) ? n * 2 : n), duration: DURATION };
}
