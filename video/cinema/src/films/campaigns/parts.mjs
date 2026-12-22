import { THREE, prog, E } from '../../kit';
export const WHO = [['A', '#c96a4b'], ['R', '#3d7f8c'], ['priya'], ['M', '#8a5a9c'], ['S', '#b98322'], ['K', '#4a7a55'], ['D', '#5b6fa8'], ['N', '#b0506a'], ['J', '#7a6a5c']];
/** A person who can turn round: back is a plain grey disc, front is someone you know. */
export const turner = (s, i, size, parent) => s.person(WHO[i][0], { size, bg: WHO[i][1], d: 0.06, parent });
/** A green tick that pops on. */
export const pop = (t, at) => prog(t, at, at + 0.35, E.enter);
/** Lay a coin down: the face looks up. */
export const flat = -Math.PI / 2;
export { THREE };
