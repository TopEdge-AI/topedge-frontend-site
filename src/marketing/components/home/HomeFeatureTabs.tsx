import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { mediaUrl } from '../../lib/media';
import type { DemoVideo } from '../../data/homeFeatureMedia';

export type FeatureTab = {
  id: string;
  /** Short name on the tab. */
  tab: string;
  icon: ReactNode;
  title: string;
  body: string;
  href: string;
  cta: string;
  video: DemoVideo;
};

/** Must match the portrait-cut CSS in home.css (.home-ft). */
const NARROW = '(max-width: 900px)';

/**
 * Tabs that play themselves: each film runs once, then the next tab opens. The
 * bar under the open tab is that film's own progress. Every panel's words are in
 * the HTML; only the open panel's film is ever fetched, and only on screen.
 */
export default function HomeFeatureTabs({ tabs }: { tabs: FeatureTab[] }) {
  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setInView(Boolean(e?.isIntersecting)), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // A newly opened tab always starts its film from the beginning.
  useEffect(() => {
    const v = videos.current[open];
    if (v && v.readyState > 0) v.currentTime = 0;
    bars.current.forEach((b) => b && (b.style.transform = 'scaleX(0)'));
  }, [open]);

  useEffect(() => {
    const v = videos.current[open];
    if (!v || !inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = () => {
      if (!document.hidden) v.play().catch(() => {});
    };
    const onVisibility = () => (document.hidden ? v.pause() : start());
    start();
    document.addEventListener('visibilitychange', onVisibility);
    let raf = 0;
    const tick = () => {
      const bar = bars.current[open];
      if (bar && v.duration) bar.style.transform = `scaleX(${Math.min(1, v.currentTime / v.duration)})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
      v.pause();
    };
  }, [open, inView]);

  // Crossing 900px swaps the frame's shape, so fetch the cut that fits it.
  useEffect(() => {
    const mq = window.matchMedia(NARROW);
    const onChange = () => {
      videos.current.forEach((v) => v?.load());
      const v = videos.current[open];
      if (v && inView && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {});
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [open, inView]);

  const onKey = useCallback(
    (e: KeyboardEvent) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = (open + d + tabs.length) % tabs.length;
      setOpen(n);
      buttons.current[n]?.focus();
    },
    [open, tabs.length],
  );

  return (
    <div className="home-ft" ref={root}>
      <div className="home-ft__tabs" role="tablist" aria-label="More features" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`ft-tab-${t.id}`}
            aria-controls={`ft-${t.id}`}
            aria-selected={i === open}
            tabIndex={i === open ? 0 : -1}
            className="home-ft__tab"
            onClick={() => setOpen(i)}
          >
            {t.icon}
            <span>{t.tab}</span>
            <i
              className="home-ft__bar"
              aria-hidden
              ref={(el) => {
                bars.current[i] = el;
              }}
            />
          </button>
        ))}
      </div>
      <div className="home-ft__panels">
      {tabs.map((t, i) => (
        <div
          key={t.id}
          id={`ft-${t.id}`}
          role="tabpanel"
          aria-labelledby={`ft-tab-${t.id}`}
          className={`home-ft__panel${i === open ? ' is-open' : ''}`}
          data-section={`home-feature-${t.id}`}
        >
          <div className="home-ft__copy">
            <div>
              <h3 className="home-ft__title">{t.title}</h3>
              <p className="home-ft__body">{t.body}</p>
            </div>
            <Link className="mkt-btn-primary home-ft__cta" to={t.href}>
              {t.cta}
            </Link>
          </div>
          <div className="home-ft__film">
            <picture>
              <source media={NARROW} srcSet={t.video.mobilePoster} />
              <img src={t.video.poster} alt={`${t.title} in TopEdge AI`} width={1600} height={900} loading="lazy" decoding="async" />
            </picture>
            <video
              ref={(el) => {
                videos.current[i] = el;
              }}
              muted
              playsInline
              preload={i === open && inView ? 'auto' : 'none'}
              aria-label={`${t.title} preview`}
              tabIndex={-1}
              disablePictureInPicture
              onEnded={() => setOpen((i + 1) % tabs.length)}
            >
              <source src={mediaUrl(t.video.mobileSrc)} media={NARROW} type="video/mp4" />
              <source src={mediaUrl(t.video.src)} type="video/mp4" />
            </video>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}
