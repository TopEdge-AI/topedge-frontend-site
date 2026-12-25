import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { shotFor, shotSrc, type ShotSize } from '../shots';
import { labelSides } from '../marks';
import { plainText } from '../inline';
import type { DocMark } from '../types';
import DocInline from './DocInline';

const pct = (n: number) => `${n}%`;

/** Rings and words on the picture, in percentages so they track it at any width. */
function Marks({ marks, size }: { marks: DocMark[]; size: ShotSize }) {
  const sides = labelSides(marks, size);
  return (
    <>
      {marks.map((m, i) => {
        const box = size.marks?.[i];
        if (!box) return null;
        const [x, y, w, h] = box;
        return (
          <span
            key={i}
            aria-hidden
            className={cn('docs-mark', ...sides[i].split('-').map((s) => `is-${s}`))}
            style={{ left: pct(x), top: pct(y), width: pct(w), height: pct(h) }}
          >
            <span className="docs-mark__tag">
              <span className="docs-mark__num">{i + 1}</span>
              <span className="docs-mark__text">{plainText(m.label)}</span>
            </span>
          </span>
        );
      })}
    </>
  );
}

/**
 * A cut-out of the dashboard on a soft stage. The numbers on the picture are
 * the numbers in the list, which sits beside a wide picture and under a step's.
 * Renders nothing when the id is not in public/docs/img/shots.json, so a missing
 * capture never breaks a page. Click opens it full screen.
 */
export default function DocImage({
  shot,
  alt,
  caption,
  marks,
  inStep = false,
  eager = false,
}: {
  shot: string;
  alt: string;
  caption?: string;
  marks?: DocMark[];
  /** Inside a numbered step: no list beside it, no anchor id. */
  inStep?: boolean;
  /** First picture on the page. */
  eager?: boolean;
}) {
  const size = shotFor(shot);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!size) return null;
  const src = shotSrc(shot);
  const list = marks || [];
  const explained = list.some((m) => m.text);
  // Pictures are taken at 2x, so half the width is the size on screen. A cut-out
  // of a pop-up keeps its own size on the stage and is never stretched.
  const width = Math.round(size.w / 2);

  return (
    <figure
      className={cn('docs-figure', inStep && 'docs-figure--step', explained && !inStep && 'docs-figure--tour')}
      id={inStep ? undefined : `shot-${shot}`}
    >
      <button
        type="button"
        className="docs-figure__zoom"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge screenshot: ${alt}`}
      >
        <span className="docs-figure__stage" style={{ maxWidth: Math.round(width * 1.2) }}>
          <img
            src={src}
            alt={alt}
            width={size.w}
            height={size.h}
            loading={eager ? undefined : 'lazy'}
            decoding="async"
            className="docs-figure__img"
          />
          <Marks marks={list} size={size} />
        </span>
        <span className="docs-figure__hint" aria-hidden>
          <Maximize2 size={13} />
          Enlarge
        </span>
      </button>
      {list.length ? (
        <ol className={cn('docs-figure__legend', !explained && 'docs-figure__legend--short')}>
          {list.map((m, i) => (
            <li key={i}>
              <span className="docs-figure__legend-num" aria-hidden>
                {i + 1}
              </span>
              <span>
                <strong>
                  <DocInline text={m.label} />
                </strong>
                {m.text ? (
                  <span className="docs-figure__legend-text">
                    <DocInline text={m.text} />
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ol>
      ) : null}
      {caption ? (
        <figcaption className="docs-figure__caption">
          <DocInline text={caption} />
        </figcaption>
      ) : null}
      {open && typeof document !== 'undefined'
        ? createPortal(
            <div className="docs-lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
              <button
                type="button"
                className="docs-lightbox__close"
                aria-label="Close"
                onClick={() => setOpen(false)}
                autoFocus
              >
                <X size={18} aria-hidden />
              </button>
              <span
                className={cn('docs-lightbox__stage', width > 760 && 'is-wide')}
                style={{
                  aspectRatio: `${size.w} / ${size.h}`,
                  maxWidth: `min(100%, ${size.w}px, calc((100dvh - 120px) * ${size.w / size.h}))`,
                }}
              >
                <img src={src} alt="" aria-hidden="true" className="docs-lightbox__img" />
                <Marks marks={list} size={size} />
              </span>
              <p className="docs-lightbox__caption">{plainText(caption || alt)}</p>
            </div>,
            document.body,
          )
        : null}
    </figure>
  );
}
