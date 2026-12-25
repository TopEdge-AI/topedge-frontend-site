import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { CornerDownLeft, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { track } from '../../lib/tracking';
import { searchDocs } from '../search';

/** Shown before anything is typed. */
const POPULAR = [
  { href: '/docs/connect-whatsapp', title: 'Connect WhatsApp', page: 'Get started' },
  { href: '/docs/guides/abandoned-cart-recovery', title: 'Turn on cart recovery', page: 'How-to guides' },
  { href: '/docs/guides/create-whatsapp-template', title: 'Create a WhatsApp template', page: 'How-to guides' },
  { href: '/docs/troubleshooting', title: 'Something is not working', page: 'Help' },
];

/** The search window. Arrow keys move, Enter opens, Escape closes. */
export default function DocsSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [at, setAt] = useState(0);
  const navigate = useNavigate();
  const listId = useId();
  const list = useRef<HTMLUListElement>(null);
  const words = query.trim();
  const hits = useMemo(() => searchDocs(words, 9), [words]);
  const rows = words ? hits : POPULAR.map((p) => ({ ...p, group: '', snippet: '' }));

  useEffect(() => setAt(0), [words, open]);
  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  // docs_search once the words have settled for a second, so typing is one event.
  useEffect(() => {
    if (!open || words.length < 2) return undefined;
    const t = window.setTimeout(() => track('docs_search', { query: words.slice(0, 80), results_count: hits.length }), 1000);
    return () => window.clearTimeout(t);
  }, [open, words, hits.length]);

  useEffect(() => {
    if (!open) return undefined;
    const back = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
      back?.focus?.({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    list.current?.children[at]?.scrollIntoView({ block: 'nearest' });
  }, [at]);

  if (!open || typeof document === 'undefined') return null;

  const go = (href?: string) => {
    if (!href) return;
    onClose();
    navigate(href);
  };

  return createPortal(
    <div className="docs-find" role="dialog" aria-modal="true" aria-label="Search the docs">
      <button type="button" className="docs-find__scrim" aria-label="Close search" tabIndex={-1} onClick={onClose} />
      <div
        className="docs-find__box"
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose();
          else if (e.key === 'ArrowDown') {
            e.preventDefault();
            setAt((n) => (rows.length ? (n + 1) % rows.length : 0));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setAt((n) => (rows.length ? (n - 1 + rows.length) % rows.length : 0));
          } else if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT') go(rows[at]?.href);
        }}
      >
        <div className="docs-find__bar">
          <Search size={18} aria-hidden />
          <input
            type="search"
            role="combobox"
            aria-expanded
            aria-controls={listId}
            aria-activedescendant={rows.length ? `${listId}-${at}` : undefined}
            aria-label="Search the docs"
            placeholder="What do you need help with?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            autoFocus
          />
          <button type="button" className="docs-find__close" onClick={onClose} aria-label="Close search">
            <X size={16} aria-hidden />
          </button>
        </div>
        {rows.length ? (
          <>
            {words ? null : <p className="docs-find__label">Popular</p>}
            <ul className="docs-find__list" id={listId} role="listbox" ref={list} aria-label="Results">
              {rows.map((h, i) => (
                <li
                  key={`${h.href}-${i}`}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === at}
                  className={cn('docs-find__hit', i === at && 'is-at')}
                  onMouseMove={() => setAt(i)}
                  onClick={() => go(h.href)}
                >
                  <span className="docs-find__main">
                    <span className="docs-find__title">{h.title}</span>
                    {h.snippet ? <span className="docs-find__snip">{h.snippet}</span> : null}
                  </span>
                  <span className="docs-find__page">{h.page}</span>
                  <CornerDownLeft size={14} className="docs-find__enter" aria-hidden />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="docs-find__none" aria-live="polite">
            Nothing found for “{words}”. Try one word, like “cart” or “template”.
          </p>
        )}
      </div>
    </div>,
    document.body,
  );
}
