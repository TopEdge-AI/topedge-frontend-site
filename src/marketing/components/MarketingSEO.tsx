import { Helmet } from 'react-helmet-async';
import { SITE_URL } from '../data/marketingSeo';
import { FULL_ORG_PATHS, ORG_ID, organizationJsonLd, organizationRefJsonLd } from '../data/pageSeo';
import { shareCardFor } from '../data/shareCards';
import { OG_IMAGE_ALT_DEFAULT, TITLE_SUFFIX_MAX } from '../data/seoContracts';

const BRAND_SUFFIX = ' | TopEdge AI';

/**
 * Brand goes LAST, and only when it fits.
 *
 * A `TopEdge AI: ` prefix spent the first 12 characters — the weightiest part of
 * a title for ranking and the part users actually read — on a brand nobody
 * searches for yet, and pushed the keyword toward the truncation point.
 *
 * Titles that already name TopEdge keep their own wording. Titles that would
 * breach the snippet budget keep their keywords instead of the brand: a title
 * Google truncates loses the brand anyway, and Google appends the site name
 * from og:site_name on its own when it wants to.
 */
export function withBrandSuffix(title: string): string {
  if (title.includes('TopEdge')) return title;
  const full = `${title}${BRAND_SUFFIX}`;
  return [...full].length <= TITLE_SUFFIX_MAX ? full : title;
}

type FaqItem = { question: string; answer: string };

type MarketingSEOProps = {
  title: string;
  description: string;
  path: string;
  /**
   * Leave unset: the route's share card (public/share/, see data/shareCards.ts) is used.
   * Blog posts pass their own cover.
   */
  image?: string;
  imageAlt?: string;
  /** Pixel size of a passed-in og:image; emitted as og:image:width/height when given. */
  imageWidth?: number;
  imageHeight?: number;
  keywords?: string;
  noSuffix?: boolean;
  /** Soft-404 / auth handoff pages — keep out of the index */
  noIndex?: boolean;
  faqSchema?: FaqItem[];
  /** Extra JSON-LD objects (Organization, SoftwareApplication, etc.) */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  type?: 'website' | 'article';
  /** ISO-8601 dates for og:type=article */
  articlePublished?: string;
  articleModified?: string;
  /** Visible byline for og:type=article (emits article:author + meta author). */
  articleAuthor?: string;
  /** Section/category for og:type=article. */
  articleSection?: string;
  /**
   * Homepage LCP: responsive preload for the hero product shot.
   * Only set on `/` — prerender embeds it in dist/index.html for first paint.
   */
  preloadLcpImage?: {
    href: string;
    imagesrcset: string;
    imagesizes: string;
    type?: string;
  };
};

/** Absolute canonical. Homepage uses trailing slash to match sitemap.xml. */
export function canonicalUrlForPath(path: string): string {
  if (!path || path === '/') return `${SITE_URL}/`;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean.replace(/\/$/, '')}`;
}

export default function MarketingSEO({
  title,
  description,
  path,
  image: imageProp,
  imageAlt: imageAltProp,
  imageWidth: imageWidthProp,
  imageHeight: imageHeightProp,
  keywords,
  noSuffix = false,
  noIndex = false,
  faqSchema,
  jsonLd,
  type = 'website',
  articlePublished,
  articleModified,
  articleAuthor,
  articleSection,
  preloadLcpImage,
}: MarketingSEOProps) {
  const fullTitle = noSuffix ? title : withBrandSuffix(title);
  const url = canonicalUrlForPath(path);
  const card = imageProp ? null : shareCardFor(path);
  const image = card ? card.url : (imageProp as string);
  const imageAlt = card ? card.alt : imageAltProp || OG_IMAGE_ALT_DEFAULT;
  const imageWidth = card ? card.width : imageWidthProp;
  const imageHeight = card ? card.height : imageHeightProp;
  const robots = noIndex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const schemas: Record<string, unknown>[] = [];

  if (faqSchema?.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqSchema.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }

  if (jsonLd) {
    schemas.push(...(Array.isArray(jsonLd) ? jsonLd : [jsonLd]));
  }

  // Every page carries the one full Organization node (other nodes reference it
  // by @id), and no node is emitted twice.
  if (!noIndex && !schemas.some((n) => n['@id'] === ORG_ID)) {
    schemas.push(organizationJsonLd());
  }
  // Full Organization only on / and /about; a slim node with the same @id
  // elsewhere. WebSite only on the home page (section 15 #1 and #2, 20 Dec 2026).
  const isHome = !path || path === '/';
  const fullOrg = (FULL_ORG_PATHS as readonly string[]).includes(isHome ? '/' : path);
  const scoped = schemas
    .filter((n) => isHome || n['@type'] !== 'WebSite')
    .map((n) => (!fullOrg && n['@id'] === ORG_ID && n['@type'] === 'Organization' ? organizationRefJsonLd() : n));
  const seenIds = new Set<string>();
  const uniqueSchemas = scoped.filter((n) => {
    const id = typeof n['@id'] === 'string' ? (n['@id'] as string) : null;
    if (!id) return true;
    if (seenIds.has(id)) return false;
    seenIds.add(id);
    return true;
  });

  return (
    <Helmet prioritizeSeoTags>
      <html lang="en-IN" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <link rel="canonical" href={url} />
      {preloadLcpImage ? (
        <link
          rel="preload"
          as="image"
          type={preloadLcpImage.type || 'image/webp'}
          href={preloadLcpImage.href}
          imageSrcSet={preloadLcpImage.imagesrcset}
          imageSizes={preloadLcpImage.imagesizes}
          {...{ fetchpriority: 'high' }}
        />
      ) : null}
      <meta name="robots" content={robots} />
      <meta property="og:type" content={type} />
      <link rel="alternate" hrefLang="en-IN" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />
      <meta property="og:site_name" content="TopEdge AI" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      {imageWidth && imageHeight ? (
        <meta property="og:image:width" content={String(imageWidth)} />
      ) : null}
      {imageWidth && imageHeight ? (
        <meta property="og:image:height" content={String(imageHeight)} />
      ) : null}
      {card ? <meta property="og:image:type" content="image/jpeg" /> : null}
      {type === 'article' && articlePublished ? (
        <meta property="article:published_time" content={articlePublished} />
      ) : null}
      {type === 'article' && articleAuthor ? (
        <meta property="article:author" content={articleAuthor} />
      ) : null}
      {type === 'article' && articleAuthor ? <meta name="author" content={articleAuthor} /> : null}
      {type === 'article' && articleSection ? (
        <meta property="article:section" content={articleSection} />
      ) : null}
      {type === 'article' && articleModified ? (
        <meta property="article:modified_time" content={articleModified} />
      ) : null}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      {uniqueSchemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
