import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { YOUTUBE_VIDEOS } from '../../data/homeShowcase';
import DitherCanvas from '../effects/DitherCanvas';
import { COMPANY_SOCIAL } from '../../legal/companyIdentity';

/** YouTube loads only after a click; until then this is images and buttons. */
export default function HomeVideos() {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const video = YOUTUBE_VIDEOS[active];

  const play = (index: number) => {
    setActive(index);
    setStarted(true);
  };

  return (
    <section className="hp-section hp-section--ink" aria-labelledby="hp-videos-title" data-section="home-videos">
      <div className="hp-frame">
        <header className="hp-head">
          <div>
            <h2 id="hp-videos-title" className="hp-h2">
              Learn TopEdge AI in minutes
            </h2>
            <p className="hp-sub">Short videos on carts, COD and WhatsApp for Shopify stores.</p>
          </div>
          <a href={COMPANY_SOCIAL.youtube} target="_blank" rel="noopener noreferrer" className="hp-link">
            Watch on YouTube <ArrowUpRight aria-hidden />
          </a>
        </header>

        <div className="hp-videos">
          <div className="hp-videos__main">
            <div className="hp-videos__bezel">
              <DitherCanvas tone="violet" />
              <div className="hp-videos__player">
                {started ? (
                  <iframe
                    key={video.id}
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
                    title={video.title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    className="hp-videos__cover"
                    onClick={() => play(active)}
                    aria-label={`Play video: ${video.title}`}
                  >
                    <img
                      src={`/marketing/youtube/${video.id}-1280.webp`}
                      alt={`Thumbnail: ${video.title}`}
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="hp-videos__play" aria-hidden>
                      <Play /> Play video
                    </span>
                  </button>
                )}
              </div>
            </div>
            <div className="hp-videos__caption">
              <h3>{video.title}</h3>
              <span>{video.duration}</span>
            </div>
          </div>

          <ul className="hp-videos__list">
            {YOUTUBE_VIDEOS.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="hp-videos__item"
                  aria-current={i === active ? 'true' : undefined}
                  aria-label={`Play video: ${item.title}, ${item.duration}`}
                  onClick={() => play(i)}
                >
                  <img
                    src={`/marketing/youtube/${item.id}-320.webp`}
                    alt={`Thumbnail: ${item.title}`}
                    width={320}
                    height={180}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="hp-videos__meta">
                    <strong>{item.title}</strong>
                    <span>
                      {item.duration} <i aria-hidden /> {item.topic}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
