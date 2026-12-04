import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { type Deck, slideSrc, thumbSrc } from '../../data/decks';

/**
 * Full-screen slide viewer for a partner deck.
 *
 * It reads the WebP slides, not the PDF. A browser PDF viewer is the worst
 * version of this on a phone: it downloads megabytes before the first page,
 * renders text at an unreadable size and loses the back button. Here the first
 * slide is already in the page as the card cover, the rest are 1600px WebPs of
 * about 40 KB each, and the PDF stays one click away for anyone who wants the
 * real file.
 *
 * Only the current slide and its two neighbours are mounted, so opening the
 * viewer fetches one image, not sixteen.
 */

const NEIGHBOURS = 2;

export default function DeckViewer({
  deck,
  startAt = 0,
  onClose,
}: {
  deck: Deck;
  startAt?: number;
  onClose: () => void;
}) {
  const total = deck.slides.length;
  const [index, setIndex] = useState(() => Math.min(Math.max(startAt, 0), total - 1));
  const dialogRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback(
    (next: number) => setIndex(Math.min(Math.max(next, 0), total - 1)),
    [total],
  );

  // Esc closes, arrows move, Home and End jump. Tab is kept inside the dialog:
  // the page behind is inert while this is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIndex((i) => Math.min(i + 1, total - 1));
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === 'Home') {
        e.preventDefault();
        setIndex(0);
        return;
      }
      if (e.key === 'End') {
        e.preventDefault();
        setIndex(total - 1);
        return;
      }
      if (e.key !== 'Tab') return;
      const root = dialogRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, total]);

  // Lock the page behind without losing the scroll position.
  useEffect(() => {
    const { body } = document;
    const prev = body.style.overflow;
    body.style.overflow = 'hidden';
    return () => {
      body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);

  // Keep the active thumbnail in view when the slide changes by key or swipe.
  useEffect(() => {
    const rail = railRef.current;
    const active = rail?.querySelector<HTMLElement>('[data-active="true"]');
    if (!rail || !active) return;
    const left = active.offsetLeft - rail.clientWidth / 2 + active.clientWidth / 2;
    rail.scrollTo({ left, behavior: 'smooth' });
  }, [index]);

  const mounted = useMemo(() => {
    const set = new Set<number>();
    for (let i = index - NEIGHBOURS; i <= index + NEIGHBOURS; i += 1) {
      if (i >= 0 && i < total) set.add(i);
    }
    return set;
  }, [index, total]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    go(dx < 0 ? index + 1 : index - 1);
  };

  const titleId = `deck-viewer-${deck.slug}`;

  const body = (
    <div
      className="pk-dv"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      ref={dialogRef}
      tabIndex={-1}
    >
      {/* The scrim is a sibling, not a wrapper: a click on it closes, a click
          on the slide or the controls does not. It stays out of the tab order
          and out of the accessibility tree, because the close button in the bar
          is the same action with a name. */}
      <button
        type="button"
        className="pk-dv__scrim"
        tabIndex={-1}
        aria-hidden
        onClick={onClose}
      />

      <div className="pk-dv__frame">
        <header className="pk-dv__bar">
          <div className="pk-dv__id">
            <p className="pk-dv__title" id={titleId}>
              {deck.title}
            </p>
            <p className="pk-dv__count" aria-live="polite">
              Slide {index + 1} of {total}
            </p>
          </div>
          <div className="pk-dv__bar-actions">
            <a
              className="pk-dv__get"
              href={deck.pdfPath}
              download={deck.downloadName}
              data-cta-id={`partners.deck.${deck.slug}.download-viewer`}
            >
              <Download size={15} aria-hidden />
              <span className="pk-dv__get-text">PDF</span>
              <span className="pk-dv__get-size">{deck.pdfSizeMb} MB</span>
            </a>
            <button type="button" className="pk-dv__close" onClick={onClose}>
              <X size={18} aria-hidden />
              <span className="sr-only">Close the deck</span>
            </button>
          </div>
        </header>

        <div className="pk-dv__stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <button
            type="button"
            className="pk-dv__arrow pk-dv__arrow--prev"
            onClick={() => go(index - 1)}
            disabled={index === 0}
          >
            <ChevronLeft size={22} aria-hidden />
            <span className="sr-only">Previous slide</span>
          </button>

          <div className="pk-dv__slide">
            {Array.from(mounted).map((i) => (
              <img
                key={i}
                src={slideSrc(deck, i)}
                alt={i === index ? deck.slides[i] : ''}
                width={1600}
                height={900}
                className={i === index ? 'is-on' : undefined}
                aria-hidden={i === index ? undefined : true}
                decoding="async"
              />
            ))}
          </div>

          <button
            type="button"
            className="pk-dv__arrow pk-dv__arrow--next"
            onClick={() => go(index + 1)}
            disabled={index === total - 1}
          >
            <ChevronRight size={22} aria-hidden />
            <span className="sr-only">Next slide</span>
          </button>
        </div>

        <div className="pk-dv__rail" ref={railRef}>
          {deck.slides.map((_caption, i) => (
            <button
              key={`${deck.slug}-${i}`}
              type="button"
              className="pk-dv__thumb"
              data-active={i === index}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => go(i)}
            >
              <img
                src={thumbSrc(deck, i)}
                alt=""
                width={320}
                height={180}
                loading="lazy"
                decoding="async"
              />
              <span className="sr-only">{`Slide ${i + 1}`}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(body, document.body);
}
