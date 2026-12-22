import { forwardRef, type VideoHTMLAttributes } from 'react';
import type { DemoVideo } from '../../data/homeFeatureMedia';
import { mediaUrl } from '../../lib/media';

/** Must match the portrait-frame rule for .hp-film in home-v2.css. */
const NARROW = '(max-width: 767px)';

type HomeFilmProps = { film: DemoVideo; title: string } & Omit<VideoHTMLAttributes<HTMLVideoElement>, 'title' | 'src'>;

/**
 * Poster with the film on top. Both encodes are in the HTML under preload="none",
 * so nothing downloads until play() and the browser picks the phone cut itself.
 */
const HomeFilm = forwardRef<HTMLVideoElement, HomeFilmProps>(({ film, title, ...video }, ref) => (
  <div className="hp-film">
    <picture>
      <source media={NARROW} srcSet={film.mobilePoster} />
      <img src={film.poster} alt={`${title} in TopEdge AI`} width={1600} height={900} loading="lazy" decoding="async" />
    </picture>
    <video
      ref={ref}
      muted
      playsInline
      preload="none"
      tabIndex={-1}
      aria-label={`${title} film`}
      disablePictureInPicture
      onPlaying={(e) => e.currentTarget.classList.add('is-playing')}
      {...video}
    >
      <source src={mediaUrl(film.mobileSrc)} media={NARROW} type="video/mp4" />
      <source src={mediaUrl(film.src)} type="video/mp4" />
    </video>
  </div>
));
HomeFilm.displayName = 'HomeFilm';

export default HomeFilm;
