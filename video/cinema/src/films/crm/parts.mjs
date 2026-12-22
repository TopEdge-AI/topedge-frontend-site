/** Shared by the CRM and pixel films: unknown shoppers, known shoppers and phone numbers. */
import { box, text, icon, image, INK } from '../../kit';

export const NUM1 = '98••• ••210', NUM2 = '70••• ••458';
/** A round portrait painted on a card. */
export const face = (c, img, x, y, r) => { // slightly tighter crop: the source photo has a cut edge
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); const q = r * 1.14; c.drawImage(img, x - q * 1.03, y - q, 2 * q, 2 * q); c.restore();
};
export const priya = (s, { size = 0.4, d = 0.05, parent } = {}) => s.card({ w: 200, h: 200, r: 100, d, k: size / 200, parent, draw: (c) => face(c, s.art.priya, 100, 100, 90) });
export const nobody = (c, x, y, r, bg = '#d9dfe8', fg = '#8a96a8') => {
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = bg; c.fill(); c.clip();
  c.fillStyle = fg; c.beginPath(); c.arc(x, y - r * 0.2, r * 0.36, 0, 7); c.fill();
  c.beginPath(); c.ellipse(x, y + r * 0.86, r * 0.68, r * 0.62, 0, 0, 7); c.fill(); c.restore();
};
/** An unknown visitor: a plain silhouette on a disc. */
export const ghost = (s, { size = 0.4, bg, fg, parent, d = 0.05 } = {}) => s.card({ w: 200, h: 200, r: 100, d, k: size / 200, parent, draw: (c) => nobody(c, 100, 100, 90, bg, fg) });
/** A group whose front is one thing and whose back is another; turn it with ry. */
export const coinFlip = (s, make1, make2) => {
  const g = new s.stage.constructor(); s.stage.add(g);
  const a = make1(g), b = make2(g); b.rotation.y = Math.PI; a.position.z = 0.025; b.position.z = -0.025;
  return g;
};
export const number = (s, n, o = {}) => s.card({ w: 270, h: 84, r: 42, d: 0.04, ...o, draw: (c) => { c.drawImage(s.art.whatsapp, 18, 18, 48, 48); text(c, n, 82, 54, 32, { w: 600, track: -0.02, fill: INK }); } });
export const priyaCard = (s, o = {}) => s.card({ w: 300, h: 330, r: 34, d: 0.035, ...o, draw: (c) => {
  face(c, s.art.priya, 150, 104, 74);
  text(c, 'Priya', 150, 222, 38, { w: 600, align: 'center', track: -0.035 });
  text(c, NUM1, 150, 262, 24, { w: 500, align: 'center', fill: '#4c5563' });
  text(c, NUM2, 150, 295, 24, { w: 500, align: 'center', fill: '#4c5563' });
} });
