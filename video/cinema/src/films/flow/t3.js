/** Webhook sync: Shopify changes, the board flips in the same breath. */
import { film, THREE, prog, text, box, clamp, E } from '../../kit';
import { block } from '../../objects';

const WORDS = [['Packed', '#ffffff'], ['Shipped', '#ffffff'], ['Delivered', '#8df0b9']], W = 320, H = 92, FLIP = 0.42;
export default film({
  tone: 'emerald', dur: 6, start: 0.25, still: 3.2,
  cam: [[0, { yaw: 0.16, pitch: 0.05, dist: 4.1 }]],
  build(s) {
    const shop = s.tile('shopify', { size: 0.5, d: 0.11 });
    const wire = s.cable([[0, 0.34, 0.1], [0, 0.2, 0.1], [0, 0.06, 0.1]], { r: 0.017, bead: 0.06 });
    const board = new THREE.Group(); s.stage.add(board);
    const body = new THREE.Mesh(block(1.42, 0.9, 0.12, 0.09, 0.02), s.std({ color: 0xffffff })); body.castShadow = body.receiveShadow = true; body.position.z = -0.075; board.add(body);
    const seam = new THREE.Mesh(block(1.28, 0.74, 0.02, 0.05, 0.004), s.std({ color: 0x04200f })); seam.position.z = -0.012; board.add(seam);
    const half = (c, i, top) => {
      box(c, 0, 0, W, H, 0, '#0a4227'); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(top ? 1 : 0, 'rgba(0,0,0,.1)'); g.addColorStop(top ? 0.7 : 0.3, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      text(c, WORDS[i][0], W / 2, (top ? H : 0) + 23, 68, { w: 600, align: 'center', track: -0.04, fill: WORDS[i][1] });
    };
    const at = (t) => { const i = Math.floor(t / 2) % 3, u = t % 2; return { cur: i, next: (i + 1) % 3, k: prog(u, 1.4, 1.4 + FLIP, E.move) }; }; // flips at 1.4, 3.4, 5.4
    const card = (draw, back) => s.card({ w: W, h: H, r: 12, d: 0.02, edge: 0x0a4227, glow: 0.6, draw, back, parent: board });
    const top = card((c, t) => { const a = at(t); half(c, a.k > 0 ? a.next : a.cur, true); });
    const low = card((c, t) => { const a = at(t); half(c, a.k >= 1 ? a.next : a.cur, false); });
    const flap = new THREE.Group(); board.add(flap);
    const leaf = s.card({ w: W, h: H, r: 12, d: 0.014, edge: 0x0a4227, glow: 0.6, parent: flap, draw: (c, t) => half(c, at(t).cur, true), back: (c, t) => half(c, at(t).next, false) });
    const off = (H * s.K) / 2 - 0.0036;
    top.position.y = off; low.position.y = -off; leaf.position.y = off; flap.position.z = 0.022;
    return (t, wave) => {
      const u = t % 2, a = at(t), beat = Math.sin(prog(u, 0.6, 1.0, E.linear) * Math.PI);
      s.put(shop, { y: 0.56 + 0.012 * wave(1), z: 0.12, ry: 0.35 * beat, s: 1 + 0.1 * beat });
      wire.set(1); wire.ball(prog(u, 0.9, 1.45, E.move));
      s.put(board, { y: -0.36, z: 0.1, rx: -0.04 + 0.03 * Math.sin(prog(u, 1.75, 2, E.linear) * Math.PI) });
      flap.visible = a.k > 0 && a.k < 1; flap.rotation.x = a.k * Math.PI;
    };
  },
});
