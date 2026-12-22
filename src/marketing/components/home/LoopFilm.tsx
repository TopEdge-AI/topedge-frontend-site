import { useEffect, useRef } from 'react';
import type { DemoVideo } from '../../data/homeFeatureMedia';
import HomeFilm from './HomeFilm';

/** Muted loop that plays only while on screen. Reduced motion keeps the poster. */
export default function LoopFilm({ film, title }: { film: DemoVideo; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return <HomeFilm ref={ref} film={film} title={title} loop />;
}
