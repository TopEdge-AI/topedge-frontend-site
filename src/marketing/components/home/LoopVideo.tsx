import { useEffect, useRef, useState } from 'react';

type LoopVideoProps = {
  src: string;
  poster: string;
  label: string;
  /** Loop back before this second instead of at the end of the file. */
  endAt?: number;
};

/** Muted card loop: loads near the viewport, plays only while visible. */
export default function LoopVideo({ src, poster, label, endAt }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [activeSrc, setActiveSrc] = useState<string>();

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSrc(src);
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      src={activeSrc}
      poster={poster}
      width={1280}
      height={720}
      muted
      loop
      autoPlay={Boolean(activeSrc)}
      playsInline
      preload="none"
      tabIndex={-1}
      aria-label={label}
      disablePictureInPicture
      onTimeUpdate={(e) => {
        if (endAt && e.currentTarget.currentTime >= endAt) e.currentTarget.currentTime = 0;
      }}
    />
  );
}
