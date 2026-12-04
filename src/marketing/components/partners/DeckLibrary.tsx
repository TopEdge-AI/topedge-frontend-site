import { lazy, Suspense, useRef, useState } from 'react';
import { Check, Download, Maximize2 } from 'lucide-react';
import { DECKS, deckUpdatedLabel, slideSrc, type Deck } from '../../data/decks';
import { Reveal, SecHead } from './PartnerSections';

/**
 * The two decks a partner can read on the page or take away as a PDF.
 *
 * The cover is the deck's own first slide, so the card shows the real thing
 * rather than a stand-in. Everything past the cover is loaded only when the
 * viewer opens, which is why the viewer is a lazy chunk: a visitor who never
 * opens a deck pays for two images and no JavaScript.
 */

const DeckViewer = lazy(() => import('./DeckViewer'));

type OpenDeck = { deck: Deck; startAt: number };

function DeckCard({ deck, onOpen }: { deck: Deck; onOpen: (startAt: number) => void }) {
  return (
    <article className="pk-deck">
      <button
        type="button"
        className="pk-deck__cover"
        onClick={() => onOpen(0)}
        data-cta-id={`partners.deck.${deck.slug}.open-cover`}
      >
        <img
          src={slideSrc(deck, 0)}
          alt={deck.slides[0]}
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
        />
        <span className="pk-deck__cover-tag">
          <Maximize2 size={13} aria-hidden />
          Read {deck.slides.length} slides
        </span>
      </button>

      <div className="pk-deck__body">
        <p className="pk-deck__eyebrow">{deck.audience}</p>
        <h3 className="pk-deck__title">{deck.title}</h3>
        <p className="pk-deck__summary">{deck.summary}</p>

        <ul className="pk-deck__covers">
          {deck.covers.map((line) => (
            <li key={line}>
              <span className="pk-deck__mark" aria-hidden>
                <Check size={11} strokeWidth={2.5} />
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <div className="pk-deck__actions">
          <button
            type="button"
            className="mkt-btn-ghost pk-deck__open"
            onClick={() => onOpen(0)}
            data-cta-id={`partners.deck.${deck.slug}.open`}
          >
            Open the deck
          </button>
          <a
            className="pk-deck__get"
            href={deck.pdfPath}
            download={deck.downloadName}
            data-cta-id={`partners.deck.${deck.slug}.download`}
          >
            <Download size={15} aria-hidden />
            Download PDF
            <span className="pk-deck__size">{deck.pdfSizeMb} MB</span>
          </a>
        </div>

        <p className="pk-deck__meta">
          {deck.slides.length} slides · Updated {deckUpdatedLabel(deck)}
        </p>
      </div>
    </article>
  );
}

export default function DeckLibrary() {
  const [open, setOpen] = useState<OpenDeck | null>(null);
  // Where focus goes back to when the viewer closes.
  const returnTo = useRef<HTMLElement | null>(null);

  const openDeck = (deck: Deck, startAt: number) => {
    returnTo.current = (document.activeElement as HTMLElement) || null;
    setOpen({ deck, startAt });
  };

  const close = () => {
    setOpen(null);
    returnTo.current?.focus();
  };

  return (
    <Reveal className="pk-sec pk-decks-sec" labelledBy="partners-decks">
      <SecHead
        id="partners-decks"
        title="Everything you need"
        highlight="to pitch it."
        sub="Read a deck here, or download the PDF and send it to a client as it is."
      />
      <div className="pk-decks">
        {DECKS.map((deck) => (
          <DeckCard key={deck.slug} deck={deck} onOpen={(startAt) => openDeck(deck, startAt)} />
        ))}
      </div>
      {open ? (
        <Suspense fallback={null}>
          <DeckViewer deck={open.deck} startAt={open.startAt} onClose={close} />
        </Suspense>
      ) : null}
    </Reveal>
  );
}
