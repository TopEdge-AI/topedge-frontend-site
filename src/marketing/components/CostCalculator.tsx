import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import DitherCanvas, { type DitherTone } from './effects/DitherCanvas';
import { bindCalculators } from '../lib/blogCalculators';
import '../styles/calculator.css';

/**
 * Mounts one of the shared rupee calculators on a React page.
 *
 * The same widget is embedded in blog HTML through a `data-calc` placeholder,
 * so the arithmetic lives in one module rather than once per surface. Children
 * are the no-JavaScript fallback: they stay on screen until the widget binds,
 * which is why they should carry real figures and not a spinner.
 */
export default function CostCalculator({
  calc,
  tone,
  children,
}: {
  calc: 'whatsapp-bill' | 'rto-cost' | 'cart-recovery';
  /** Sets the answer half on the living dither. */
  tone?: DitherTone;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const [stage, setStage] = useState<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!ref.current) return undefined;
    const unbind = bindCalculators(ref.current);
    setStage(ref.current.querySelector<HTMLElement>('.mkt-calc__results'));
    return () => {
      setStage(null);
      unbind();
    };
  }, [calc]);

  return (
    <div ref={ref}>
      <div className="mkt-calc" data-calc={calc}>
        {children}
      </div>
      {tone && stage ? createPortal(<DitherCanvas tone={tone} />, stage) : null}
    </div>
  );
}
