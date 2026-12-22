/** The shirt leaves the Shopify shop and drops into its place in the WhatsApp catalog. */
import { film, prog, spring, keys, box, text, image, lerp, clamp, E, PT } from '../../kit';

export default film({
  tone: 'sky', dur: 6, start: 0.9, still: 3.9,
  cam: [[0, { yaw: 0.14, pitch: 0.05 }], [1.2, { yaw: -0.1, pitch: 0.04, dist: 4.25 }, 1.9], [4.3, { yaw: 0.14, pitch: 0.05 }, 1.6]],
  build(s) {
    const shop = s.tile('shopify', { size: 0.5 }), shirt = s.shirt({ size: 0.95 });
    const phone = s.phone((c, t) => {
      box(c, 0, 0, 393, 852, 0, '#fff'); box(c, 134, 12, 125, 36, 18, '#000');
      text(c, 'Catalog', 28, 128, 48, { w: 600, track: -0.04 });
      c.drawImage(s.art.whatsapp, 309, 86, 56, 56);
      const k = spring(t, 2.55, 0.6, 0.2) * (1 - prog(t, 5.3, 5.85, E.move));
      c.setLineDash([14, 11]); c.lineCap = 'round'; box(c, 28, 164, 337, 380, 26, '#f5f4f8', '#c9c5d3', 3.5); c.setLineDash([]);
      c.save(); c.globalAlpha = clamp(k * 1.5); c.translate(196, 354); c.scale(lerp(0.8, 1, k), lerp(0.8, 1, k)); c.translate(-196, -354); image(c, s.art.photo, 24, 160, 345, 388, 26, 0.3); c.restore();
      c.globalAlpha = 1 - clamp(k); box(c, 28, 578, 190, 24, 12, '#e6e3ec'); c.globalAlpha = clamp(k); text(c, '₹2,419', 28, 612, 56, { w: 600, track: -0.045 }); c.globalAlpha = 1;
      for (const x of [28, 204]) box(c, x, 664, 161, 230, 22, '#f0eef4');
    });
    return (t, wave) => {
      const pop = Math.sin(prog(t, 0.85, 1.35, E.linear) * Math.PI), got = Math.sin(prog(t, 2.5, 2.95, E.linear) * Math.PI);
      s.put(shop, { x: -0.5, y: 0.3 + 0.012 * wave(1), z: 0.15, ry: 0.18, rz: -0.05 * pop, s: 1 + 0.1 * pop });
      s.put(phone, { x: 0.34, y: -0.02, z: 0.08 - 0.05 * got, ry: -0.12 + 0.04 * got, rx: -0.02, s: 1.06 });
      const go = prog(t, 0.95, 1.7, E.enter), fly = prog(t, 1.65, 2.6, E.move);
      s.put(shirt, { x: lerp(lerp(-0.5, -0.36, go), 0.34, fly), y: lerp(lerp(0.3, -0.18, go), 0.11, fly) + 0.3 * Math.sin(fly * Math.PI), z: lerp(lerp(0.12, 0.7, go), 0.22, fly), ry: (1 - go) * 1.8 - 0.3 * Math.sin(fly * Math.PI), rz: 0.12 * Math.sin(fly * Math.PI), s: t < 0.95 || t > 2.66 ? 0 : lerp(lerp(0.1, 0.86, go), 0.6, fly) * (1 - prog(t, 2.5, 2.66)) });
    };
  },
});
