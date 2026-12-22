import { useMemo } from 'react';
import qrcode from 'qrcode-generator';
import { Check } from 'lucide-react';
import DitherCanvas, { type DitherTone } from '../effects/DitherCanvas';
import type { FreeTool } from '../../data/freeTools';
import { QUESTIONS, VENDORS } from '../../data/toolFinder';

/** One colour per tool, the same on its card and on its own page. */
export const TOOL_TONE: Record<string, DitherTone> = {
  'best-whatsapp-tool-for-shopify': 'violet',
  'rto-cost-calculator': 'coral',
  'cart-recovery-calculator': 'emerald',
  'whatsapp-link-generator': 'teal',
  'meta-rates': 'sky',
};

function Quiz() {
  const q = QUESTIONS[0];
  return (
    <span className="mkt-tv__card mkt-tv__card--quiz">
      <span className="mkt-tv__label">Question 1 of {QUESTIONS.length}</span>
      <span className="mkt-tv__q">{q.title}</span>
      {q.options.slice(0, 3).map((o, i) => (
        <span key={o.id} className={`mkt-tv__opt${i === 0 ? ' is-on' : ''}`}>
          <i>{i === 0 ? <Check size={11} strokeWidth={3.5} /> : null}</i>
          {o.label}
        </span>
      ))}
      <span className="mkt-tv__logos">
        {(['topedge', 'wati', 'interakt', 'aisensy', 'bitespeed'] as const).map((id) => (
          <img key={id} src={VENDORS[id].logo} alt="" aria-hidden="true" width={30} height={30} loading="lazy" />
        ))}
      </span>
    </span>
  );
}

function LinkCode() {
  const svg = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData('https://topedgeai.com/tools/whatsapp-link-generator');
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  }, []);
  return (
    <span className="mkt-tv__card mkt-tv__card--link">
      <span dangerouslySetInnerHTML={{ __html: svg }} />
      <span className="mkt-tv__url">wa.me/91…</span>
    </span>
  );
}

/** Figures below are the calculators' own opening values. */
function Figure({ label, fig, at, color, rows }: { label: string; fig: string; at?: string; color: string; rows: [string, string][] }) {
  return (
    <span className="mkt-tv__card" style={{ '--tv': color, '--at': at } as React.CSSProperties}>
      <span className="mkt-tv__label">{label}</span>
      <span className="mkt-tv__fig">{fig}</span>
      {at ? <span className="mkt-tv__slider"><i /></span> : null}
      {rows.map(([name, value]) => (
        <span key={name} className="mkt-tv__row">
          {name} <b>{value}</b>
        </span>
      ))}
    </span>
  );
}

function pick(slug: string) {
  switch (slug) {
    case 'best-whatsapp-tool-for-shopify':
      return <Quiz />;
    case 'rto-cost-calculator':
      return <Figure label="Lost to RTO every month" fig="₹28,080 to ₹37,440" at="26%" color="#ee5f3c" rows={[['Parcels that come back', '156']]} />;
    case 'cart-recovery-calculator':
      return <Figure label="Revenue recovered every month" fig="₹1,50,000" at="10%" color="#17966a" rows={[['Carts recovered', '100']]} />;
    case 'whatsapp-link-generator':
      return <LinkCode />;
    default:
      return <Figure label="One marketing message, India" fig="₹0.8631" color="#2f72e6" rows={[['One utility message', '₹0.1150']]} />;
  }
}

/** A small, still piece of the tool on the living dither. Decorative: the card's own text says what it does. */
export default function ToolVisual({ tool }: { tool: FreeTool }) {
  return (
    <span className="mkt-tv" aria-hidden>
      <DitherCanvas tone={TOOL_TONE[tool.slug] ?? 'violet'} />
      {pick(tool.slug)}
    </span>
  );
}
