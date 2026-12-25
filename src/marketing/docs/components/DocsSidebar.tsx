import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DOC_NAV, docPathFor } from '../registry';

/**
 * Full docs tree, always in the HTML, so every page links to every other page
 * and the whole set is one crawl hop from any entry point. The phone sheet
 * reuses it.
 */
export default function DocsSidebar({ onNavigate, onSearch }: { onNavigate?: () => void; onSearch: () => void }) {
  const { pathname, hash } = useLocation();
  const current = pathname.replace(/\/+$/, '') || '/docs';
  const tree = useRef<HTMLElement>(null);

  // Keep the open page in view inside the sidebar's own scroll.
  useEffect(() => {
    const link = tree.current?.querySelector<HTMLElement>('[aria-current="page"]');
    const box = link?.closest<HTMLElement>('[data-docs-scroll]');
    if (!link || !box) return;
    const a = link.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (a.top < b.top + 120 || a.bottom > b.bottom - 40) box.scrollTop += a.top - b.top - b.height / 3;
  }, [current]);

  return (
    <div className="docs-nav">
      <button type="button" className="docs-search" onClick={onSearch}>
        <Search size={15} aria-hidden />
        <span>Search the docs</span>
        <kbd aria-hidden>/</kbd>
      </button>

      <nav className="docs-nav__tree" aria-label="Documentation" ref={tree}>
        {DOC_NAV.map((group) => (
          <section key={group.id} className="docs-nav__group">
            <p className="docs-nav__label">{group.label}</p>
            <ul>
              {group.articles.map((article) => {
                const href = docPathFor(article.slug);
                const active = current === href;
                return (
                  <li key={href}>
                    <Link
                      to={href}
                      onClick={onNavigate}
                      aria-current={active ? 'page' : undefined}
                      className={cn('docs-nav__link', active && 'is-active')}
                    >
                      {article.navLabel}
                    </Link>
                    {article.sections?.length ? (
                      <ul className="docs-nav__sub">
                        {article.sections.map((s) => (
                          <li key={s.id}>
                            <Link
                              to={`${href}#${s.id}`}
                              onClick={onNavigate}
                              className={cn('docs-nav__link', active && hash === `#${s.id}` && 'is-here')}
                            >
                              {s.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </nav>
    </div>
  );
}
