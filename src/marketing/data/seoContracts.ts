/**
 * SEO / AEO snippet budgets + page-type schema contracts (SSOT constants for React).
 * Node prerender uses scripts/seo-contracts.mjs — keep limits in sync.
 */

export const TITLE_MIN = 15;
export const TITLE_MAX = 65;
/**
 * The brand suffix is appended only when the whole rendered title still fits
 * in 60 characters (15 Nov 2026 rule: rendered titles stay at or under 60).
 */
export const TITLE_SUFFIX_MAX = 60;
export const DESC_MIN = 110;
export const DESC_MAX = 160;

/** Share card size: every card in public/share/ (scripts/og/render-og-cards.mjs, 11 Dec 2026). */
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT_DEFAULT =
  'TopEdge AI, all-in-one D2C software for Shopify stores: order and cart recovery updates on WhatsApp';

export type SnippetBudgetResult = {
  ok: boolean;
  errors: string[];
  titleLen: number;
  descriptionLen: number;
};

export function assertSnippetBudgets(
  title: string,
  description: string,
): SnippetBudgetResult {
  const titleLen = [...title].length;
  const descriptionLen = [...description].length;
  const errors: string[] = [];

  if (titleLen < TITLE_MIN) errors.push(`title too short (${titleLen}<${TITLE_MIN})`);
  if (titleLen > TITLE_MAX) errors.push(`title too long (${titleLen}>${TITLE_MAX})`);
  if (descriptionLen < DESC_MIN) errors.push(`description too short (${descriptionLen}<${DESC_MIN})`);
  if (descriptionLen > DESC_MAX) errors.push(`description too long (${descriptionLen}>${DESC_MAX})`);

  return { ok: errors.length === 0, errors, titleLen, descriptionLen };
}
