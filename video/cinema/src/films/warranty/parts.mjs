import { text, box, icon } from '../../kit';
/** A warranty certificate: shield, a product, two quiet lines. */
export const cert = (c, ic, { w = 260, ink = '#0a4227' } = {}) => {
  box(c, 14, 14, w - 28, 132, 16, '#dff3e7'); icon(c, ic, w / 2 - 42, 38, 84, ink, 1.6);
  box(c, 22, 170, w * 0.6, 15, 7, '#0b0a10'); box(c, 22, 196, w * 0.44, 12, 6, '#dcd8e2');
};
export const disc = (c, x, y, r, fill) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); };
export const ring = (c, x, y, r, stroke, dash) => { c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.strokeStyle = stroke; c.lineWidth = 4; c.setLineDash(dash); c.stroke(); c.restore(); };
export { text, box, icon };
