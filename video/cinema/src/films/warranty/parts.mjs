/** What the warranty screens share: status colours and one record row. Records are the ones on the warranty hub screen. */
import { tag } from '../../kit';
import { box, text, MUTE, BODY } from '../../studio';
export const STATUS = { Active: ['#e4f7ed', '#0c7a45', '#12a05c'], 'Expiring soon': ['#fff3d6', '#9a5a00', '#e08a00'], Void: ['#eef0f3', '#5b616d', '#8b919d'], Expired: ['#fde9e9', '#b32020', '#dc2f2f'] };
export const status = (c, name, x, y, size = 22) => tag(c, name, x, y, { size, align: 'right', bg: STATUS[name][0], fg: STATUS[name][1], dot: STATUS[name][2] });
export const RECORDS = {
  priya: ['Priya Sharma', 'Kolhapuri Leather Flats', '6 months left', 'Active'], arjun: ['Arjun Mehta', 'Oxidised Silver Jhumkas', '11 months left', 'Active'], kavya: ['Kavya Reddy', 'Kolhapuri Leather Flats', '4 months left', 'Active'],
  ananya: ['Ananya Iyer', 'Kolhapuri Leather Flats', '1 month left', 'Expiring soon'], vikram: ['Vikram Singh', 'Oxidised Silver Jhumkas', '6 months left', 'Void'], sneha: ['Sneha Patel', 'Kolhapuri Leather Flats', 'To 9 Sept 2026', 'Expired'],
};
export const record = (c, key, w) => {
  const [name, what, left, st] = RECORDS[key];
  box(c, 0, 0, w, 104, 0, '#fff'); text(c, name, 26, 46, 27, { w: 640, track: -0.03 }); text(c, what, 26, 78, 21, { fill: MUTE });
  text(c, left, w - 212, 62, 21, { fill: BODY, align: 'right' }); status(c, st, w - 22, 31, 21);
};
export const violet = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9a63ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, w, h); };
