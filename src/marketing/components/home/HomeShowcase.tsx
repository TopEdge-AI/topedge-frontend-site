import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { SHOWCASE_TABS } from '../../data/homeShowcase';
import DitherCanvas from '../effects/DitherCanvas';
import BrandName from './BrandName';
import HomeFilm from './HomeFilm';

/**
 * Tabs that play themselves: the underline follows the film, and the next tab
 * opens when it ends. Every panel's words stay in the HTML.
 */
export default function HomeShowcase() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const tab = SHOWCASE_TABS[active];

  // Reduced motion starts paused; the play button still works.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView && !paused) video.play().catch(() => {});
    else video.pause();
  }, [active, inView, paused]);

  // Keep the open tab visible in the scrolling mobile strip without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const button = list?.children[active] as HTMLElement | undefined;
    if (!list || !button || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  const goTo = useCallback((index: number) => {
    listRef.current?.style.setProperty('--hp-progress', '0');
    setActive((index + SHOWCASE_TABS.length) % SHOWCASE_TABS.length);
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: -1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    goTo(next);
    const index = (next + SHOWCASE_TABS.length) % SHOWCASE_TABS.length;
    (listRef.current?.children[index] as HTMLElement | undefined)?.focus({ preventScroll: true });
  };

  return (
    <section className="hp-section" aria-labelledby="hp-show-title" data-section="home-features">
      <div className="hp-frame">
        <header className="hp-head hp-head--center">
          <h2 id="hp-show-title" className="hp-h2 hp-h2--lg">
            Watch it sell on <BrandName platform="whatsapp">WhatsApp</BrandName>
          </h2>
          <p className="hp-sub">Pick a job. Each film takes a few seconds.</p>
        </header>

        <div className="hp-show" data-tone={tab.tone}>
          <div ref={listRef} className="hp-show__tabs" role="tablist" aria-label="Product films" onKeyDown={onKeyDown}>
            {SHOWCASE_TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`hp-tab-${t.id}`}
                aria-selected={i === active}
                aria-controls={`hp-panel-${t.id}`}
                tabIndex={i === active ? 0 : -1}
                className="hp-show__tab"
                onClick={() => goTo(i)}
              >
                <t.icon aria-hidden />
                {t.tab}
              </button>
            ))}
          </div>

          <div ref={stageRef} className="hp-show__stage">
            <DitherCanvas tone={tab.tone} />
            <div className="hp-show__screen">
              <HomeFilm
                key={tab.id}
                ref={videoRef}
                film={tab.film}
                title={tab.title}
                onTimeUpdate={(e) => {
                  const { currentTime, duration } = e.currentTarget;
                  if (duration) listRef.current?.style.setProperty('--hp-progress', String(currentTime / duration));
                }}
                onEnded={() => goTo(active + 1)}
              />
              <button
                type="button"
                className="hp-show__toggle"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play film' : 'Pause film'}
              >
                {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
              </button>
            </div>
          </div>

          {SHOWCASE_TABS.map((t, i) => (
            <div
              key={t.id}
              id={`hp-panel-${t.id}`}
              role="tabpanel"
              aria-labelledby={`hp-tab-${t.id}`}
              className="hp-show__panel"
              hidden={i !== active}
              data-section={`home-feature-${t.id}`}
            >
              <div>
                <h3 className="hp-h3">{t.title}</h3>
                <p className="hp-card__body">{t.body}</p>
              </div>
              <Link to={t.href} className="hp-link">
                {t.cta} <ArrowRight aria-hidden />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
