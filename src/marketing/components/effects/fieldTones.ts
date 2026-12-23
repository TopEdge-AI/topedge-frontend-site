/** Pale to deep, one per film colour. `ink` runs the other way, black to light. */
export const RAMPS = {
  violet: ['#f4ecff', '#d3bcff', '#a07bf8', '#7135e0', '#4519a3'],
  coral: ['#fff0e6', '#ffc9ab', '#ff9870', '#ee5f3c', '#b3371b'],
  sand: ['#fdf5e4', '#eed8a9', '#d5ab68', '#ab763a', '#73491c'],
  emerald: ['#eafbef', '#aeeac2', '#5fcb8f', '#17966a', '#0a6149'],
  amber: ['#fff8d9', '#ffe588', '#fbc83f', '#e89a12', '#a8650a'],
  teal: ['#e4faf5', '#a4ebdf', '#51cbbd', '#15948c', '#0b5f5e'],
  sky: ['#eaf4ff', '#b5d8ff', '#6fb0fb', '#2f72e6', '#1f479f'],
  rose: ['#fff0f4', '#ffc4d5', '#f98fb0', '#dd4579', '#99264f'],
  indigo: ['#eef0ff', '#c3caff', '#8f98fb', '#5650e0', '#34309a'],
  lime: ['#f7fbe0', '#dcecA0', '#b5d355', '#7da324', '#4d6b13'],
  stone: ['#f8f4ec', '#e2d8c5', '#bfae92', '#8c7857', '#574a36'],
  navy: ['#e3ecfb', '#8fb0e8', '#3f6cc0', '#1d3f86', '#0e2250'],
  forest: ['#e2f8ea', '#8bdcab', '#2fa36c', '#0e6643', '#063a27'],
  ink: ['#0b0910', '#1f1145', '#5626b8', '#9a62f5', '#e3c8ff'],
};

export type DitherTone = keyof typeof RAMPS;
