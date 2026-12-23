/** Motion for every film: things arrive and settle, they do not bounce. */
import { spring as raw } from '../../src/lib/time';
export const spring = (t, at, dur, bounce = 0.1) => raw(t, at, dur, Math.min(bounce, 0.4) * 0.12);
