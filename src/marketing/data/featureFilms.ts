/**
 * The hero film on each feature page, described for search engines.
 *
 * Why this exists. Every feature page's hero plays a real product film, and
 * since 2 December 2026 those files are served from the media CDN. Until now
 * not one of them carried VideoObject markup: `ProductFeaturePage` only built a
 * node for the old screen recordings (`heroDemo`), and that path is dead
 * because every page now has a launch film instead. So the site shipped twelve
 * product films and told Google nothing about any of them.
 *
 * What this is not. Google defines a watch page as one whose "main purpose is
 * to show users a single video", and lists a product page carrying a video as
 * an example of a page that is *not* one
 * (developers.google.com/search/docs/appearance/video, read 4 December 2026).
 * A feature page is a product page, so this markup is here to describe the film
 * accurately, not to claim a watch page. The blog post that gives a video its
 * own section is the closer thing to one.
 *
 * Rules for every entry:
 *   - `duration` is measured with ffprobe against the file in public/, never
 *     estimated. Google compares it against the file it fetches.
 *   - `uploadDate` is the date the film first landed in the repo (git log
 *     --diff-filter=A), not the date the markup was added.
 *   - `poster` stays on our own domain: it is the LCP image for the hero and
 *     Google wants a stable thumbnail URL it can fetch.
 *   - `src` is the desktop file the page actually plays. The phone cut (`h-m`)
 *     is a crop of the same film, so it is not a second video.
 *   - One film, one page. Seven of these files are shared with the home page,
 *     which deliberately claims none of them: a page playing eleven films is
 *     not the home of any one of them.
 */

import films from './featureFilms.json';

export type FeatureFilm = {
  /** The feature page this film belongs to, and the only page that claims it. */
  page: string;
  /** Path of the desktop file, without the version query. */
  src: string;
  /** Poster frame, served from our own domain. */
  poster: string;
  /** ISO 8601, measured with ffprobe on 4 December 2026. */
  duration: string;
  /** First commit date of the file (git log --diff-filter=A). */
  uploadDate: string;
  name: string;
  description: string;
};

/**
 * Hero film version, kept in step with `HV` in components/visuals/clips.tsx.
 *
 * The data lives in `featureFilms.json` rather than in this file so that
 * `scripts/generate-sitemap.mjs` reads exactly what the pages emit. A video
 * sitemap that disagrees with the page's own markup is worse than no sitemap.
 */
export const FEATURE_FILM_VERSION: string = films.version;

export const FEATURE_FILMS: Record<string, FeatureFilm> = films.films;

export const featureFilmFor = (pageId: string): FeatureFilm | undefined => FEATURE_FILMS[pageId];
