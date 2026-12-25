import content from './content/docs.json';
import { plainText } from './inline';
import type { DocArticle, DocGroup, DocsContent } from './types';

/**
 * Lookups over content/docs.json. No content of its own.
 *
 * URL rule (shared with scripts/marketing-urls.mjs): `/docs` for the home
 * article, `/docs/<slug>` otherwise, never a trailing slash. Prerender writes
 * flat `docs/<slug>.html`, so Netlify serves the slashless form with a 200.
 */

const data = content as unknown as DocsContent;

export const DOC_GROUPS: DocGroup[] = data.groups;
export const DOC_ARTICLES: DocArticle[] = data.articles;

export function docPathFor(slug: string): string {
  return slug ? `/docs/${slug}` : '/docs';
}

const BY_SLUG = new Map(DOC_ARTICLES.map((a) => [a.slug, a]));
const BY_PATH = new Map(DOC_ARTICLES.map((a) => [docPathFor(a.slug), a]));

/** Sidebar tree: groups in reading order, each with its articles. */
export const DOC_NAV = DOC_GROUPS.map((group) => ({
  ...group,
  articles: group.slugs.map((slug) => BY_SLUG.get(slug)).filter(Boolean) as DocArticle[],
}));

/** Reading order across the whole set: the sidebar order. */
const READING_ORDER: DocArticle[] = DOC_NAV.flatMap((g) => g.articles);

export function getDocArticleByPath(pathname: string): DocArticle | undefined {
  const clean = pathname.replace(/\/+$/, '') || '/docs';
  return BY_PATH.get(clean);
}

export function getDocGroup(id: string): DocGroup | undefined {
  return DOC_GROUPS.find((g) => g.id === id);
}

export function getDocNeighbours(slug: string): { prev?: DocArticle; next?: DocArticle } {
  const i = READING_ORDER.findIndex((a) => a.slug === slug);
  if (i < 0) return {};
  return { prev: READING_ORDER[i - 1], next: READING_ORDER[i + 1] };
}

/**
 * Meta description inside the site's 110-160 character snippet budget
 * (scripts/seo-contracts.mjs fails the prerender outside it). Content is the
 * source of truth; this only trims an over-long one at a word boundary so a
 * single long description cannot fail the whole build.
 */
export function docMetaDescription(article: DocArticle): string {
  const text = plainText(article.description);
  if ([...text].length <= 160) return text;
  const cut = text.slice(0, 159);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.]+$/, '')}…`;
}

/** `<title>`: "<title> | TopEdge AI Docs", only when the whole title fits in 60 characters. */
export function docPageTitle(article: DocArticle): string {
  if (/TopEdge (AI )?Doc/i.test(article.title)) return article.title;
  const full = `${article.title} | TopEdge AI Docs`;
  return [...full].length <= 60 ? full : article.title;
}
