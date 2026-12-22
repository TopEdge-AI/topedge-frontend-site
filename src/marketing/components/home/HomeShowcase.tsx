import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Pause, Play } from 'lucide-react';
import { SHOWCASE_TABS } from '../../data/homeShowcase';

type HomeShowcaseProps = {
  active: number;
  onChange: (index: number) => void;
};

function posterSrcSet(name: string) {
  return `/marketing/hero/${name}-720.webp 720w, /marketing/hero/${name}-1280.webp 1280w`;
}

/**
 * Tabbed product player. Each tab plays its own recording and the tab underline
 * tracks playback; when a recording ends the next tab opens.
 */
export default function HomeShowcase({ active, onChange }: HomeShowcaseProps) {
  const tab = SHOWCASE_TABS[active];
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [src, setSrc] = useState<string>();

  // Reduced motion starts paused; the play button still works.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  // Video bytes wait for the page to settle, so the poster stays the LCP element.
  useEffect(() => {
    setPlaying(false);
    const pick = () =>
      setSrc(window.matchMedia('(max-width: 900px)').matches ? tab.video.mobileSrc ?? tab.video.src : tab.video.src);
    if (document.readyState === 'complete') {
      pick();
      return undefined;
    }
    window.addEventListener('load', pick, { once: true });
    return () => window.removeEventListener('load', pick);
  }, [tab]);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    if (inView && !paused) video.play().catch(() => {});
    else video.pause();
  }, [src, inView, paused]);

  // Keep the open tab visible in the scrolling mobile strip without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const button = list?.children[active] as HTMLElement | undefined;
    if (!list || !button || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({
      left: button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2,
      behavior: 'smooth',
    });
  }, [active]);

  const setProgress = (value: number) => {
    listRef.current?.style.setProperty('--hp-progress', String(value));
  };

  const goTo = useCallback(
    (index: number) => {
      listRef.current?.style.setProperty('--hp-progress', '0');
      onChange((index + SHOWCASE_TABS.length) % SHOWCASE_TABS.length);
    },
    [onChange],
  );

  const onTimeUpdate = () => {
    const video = videoRef.current;
    if (!video?.duration) return;
    const end = Math.min(tab.endAt ?? video.duration, video.duration);
    setProgress(Math.min(1, video.currentTime / end));
    if (tab.endAt && video.currentTime >= tab.endAt) goTo(active + 1);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: -1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    goTo(next);
    const index = (next + SHOWCASE_TABS.length) % SHOWCASE_TABS.length;
    (listRef.current?.children[index] as HTMLElement | undefined)?.focus({ preventScroll: true });
  };

  return (
    <div className="hp-show" data-tone={tab.tone}>
      <div
        ref={listRef}
        className="hp-show__tabs"
        role="tablist"
        aria-label="Product demos"
        onKeyDown={onKeyDown}
      >
        {SHOWCASE_TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`hp-tab-${t.id}`}
            aria-selected={i === active}
            aria-controls="hp-show-panel"
            tabIndex={i === active ? 0 : -1}
            className="hp-show__tab"
            onClick={() => goTo(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        ref={panelRef}
        id="hp-show-panel"
        className="hp-show__panel"
        role="tabpanel"
        aria-labelledby={`hp-tab-${tab.id}`}
      >
        <img
          key={tab.poster}
          className="hp-show__poster"
          src={`/marketing/hero/${tab.poster}-1280.webp`}
          srcSet={posterSrcSet(tab.poster)}
          sizes="(max-width: 1240px) 94vw, 1168px"
          alt={`TopEdge ${tab.label} screen`}
          width={1280}
          height={720}
          loading="eager"
          decoding="async"
          {...{ fetchpriority: 'high' }}
        />
        {src ? (
          <video
            key={src}
            ref={videoRef}
            className={`hp-show__video${playing ? ' is-playing' : ''}`}
            src={src}
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            aria-label={`${tab.label} demo`}
            disablePictureInPicture
            onPlaying={() => setPlaying(true)}
            onTimeUpdate={onTimeUpdate}
            onEnded={() => goTo(active + 1)}
          />
        ) : null}
        <button
          type="button"
          className="hp-show__toggle"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play demo' : 'Pause demo'}
        >
          {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
        </button>
      </div>
    </div>
  );
}
