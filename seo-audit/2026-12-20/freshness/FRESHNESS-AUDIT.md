# Freshness audit, 20 Dec 2026 (before the January 2027 core update)

Owner, 20 Dec 2026: "Start the audit". Read-only: nothing on the site changed.

## Why, and the rule it works under

Google pre-announced a January 2027 core update on 16 Dec 2026 (Search Status Dashboard). Freshness is in focus, and there is no start date and no guidance for site owners. Google's standing guidance is that a page's date changes only when the content substantially changes. Its helpful-content self-assessment asks whether a site changes dates "to make them seem fresh when the content has not substantially changed". So the plan is to make the content newer and let the date follow. **Date bumps or token edits across the site are ruled out.** The owner asked for them on 20 Dec and was declined with this evidence; MISTAKES A11 records what shared fake dates did to us before.

## How it was measured

- **Pages:** all 163 sitemap URLs in `dist/` (build-fix-2.log, commit d3f02f3, the live code).
- **Last real update:** sitemap `lastmod`. It equals the schema `dateModified` on all 163 pages (0 mismatches), so the dates we publish are honest.
- **Dated facts:** every "read / checked / re-read / verified / as of <date>" in the visible text.
  - Counted separately: the Trustpilot and Product Hunt proof, and a page's own "Updated <date>" stamp.
  - "Stale" means read more than 30 days ago.
- **Cited sources:** links to `src/data/sources.ts` entries, with their `verified` date. This is shown for information only: most old ones are reference docs (Meta, Shopify and Google help pages, Littledata benchmarks) that do not change monthly.
- **Impressions and clicks:** Search Console, all countries, 17 Sep to 17 Dec 2026 (OpenSEO, free), with slash and #anchor variants added to the page.
- **Off-target pages:** the DAILY-PROMPT 11b D2 list.
- **Full table:** `freshness-by-page.csv`, one row per page. Rerun: `python3 -I seo-audit/tools/freshness-audit.py <repo> <gsc-pages.tsv> <out.csv>` (the TSV is page, impressions, clicks, position from Search Console).

## Headline

- **Age of last real update:** 0 to 14 days: 77, 15 to 30 days: 26, 31 to 60 days: 59, over 60 days: 1.
- **Stale facts:** 33 buyer pages and 6 off-target pages quote a fact read more than 30 days ago.
- **Social proof:** the Product Hunt badge on every page was read 26 Oct. Trustpilot quote "retrieved" dates are as old as 30 Sep (on 6 pages).
- **Titles:** 7 still say 2026; 43 say 2027.

## 1. Social proof, every page (21 Dec batch)

| Item | Live reading, 20 Dec | Action |
|---|---|---|
| Product Hunt badge: "5.0 from 8 reviews, read on 26 October 2026" | 5.0 from 8 reviews, 9 followers (was 8) | Update `asOf`, `retrieved` and `followers` in `socialProof.json`. Same fact, so only /customers may take a new date |
| Trustpilot quotes "retrieved 30 September / 6 October 2026" (landing pages, /customers) | not re-read yet | Re-read each quoted review on Trustpilot word for word. Update the retrieved date if unchanged; remove the quote if the review is gone |
| Trustpilot score | 4.3 from 8 | Done 20 Dec (d3f02f3) |

## 2. Tier A: buyer pages quoting a fact older than 30 days (33). Factual re-reads, 21 to 24 Dec

- **Re-read:** every dated price, rating, trial and plan on the live rival page, from India, with every billing toggle.
- **When a fact changed:** fix it, note it in sources.ts, and the page takes a new date.
- **When nothing changed:** update only the "read on" date in the text and in sources.ts. The page date stays, because a confirmed fact is not a substantial change.
- **Why now:** factual fixes are exempt from the post-update freeze (DAILY-PROMPT 11a).
- **Order:** impressions, highest first.

| Page | Impr. 3 mo | Clicks | Pos. | Last real update | Why |
|---|---|---|---|---|---|
| /blog/kanal-whatsapp-alternative-shopify | 1072 | 4 | 3.0 | 2026-11-02 | 1 of 1 dated facts read over 30 days ago (oldest 2026-10-21); no real update for 48 days |
| /blog/whatsapp-automation-for-shopify | 1068 | 4 | 17.9 | 2026-12-19 | 3 of 8 dated facts read over 30 days ago (oldest 2026-11-16) |
| /blog/whatsapp-abandoned-cart-recovery-shopify | 607 | 3 | 27.5 | 2026-12-05 | 1 of 9 dated facts read over 30 days ago (oldest 2026-11-16) |
| /pricing/meta-rates | 580 | 4 | 7.4 | 2026-12-12 | 1 of 5 dated facts read over 30 days ago (oldest 2026-10-21) |
| /blog/how-to-reduce-rto-with-whatsapp-cod-confirmation | 409 | 1 | 15.9 | 2026-11-26 | 2 of 7 dated facts read over 30 days ago (oldest 2026-10-21); oldest cited source verified 2026-10-21 |
| /blog/wati-pricing-india | 393 | 2 | 11.4 | 2026-12-07 | 2 of 10 dated facts read over 30 days ago (oldest 2026-11-09) |
| /blog/best-shopify-app-for-abandoned-cart-recovery-india | 390 | 6 | 31.3 | 2026-12-05 | 3 of 30 dated facts read over 30 days ago (oldest 2026-10-28); oldest cited source verified 2026-10-30 |
| /blog/cod-to-prepaid-whatsapp-shopify-india | 314 | 1 | 9.5 | 2026-12-04 | 1 of 20 dated facts read over 30 days ago (oldest 2026-06-17) |
| /compare/topedge-vs-wati-vs-interakt-vs-aisensy | 222 | 3 | 27.7 | 2026-11-27 | 8 of 12 dated facts read over 30 days ago (oldest 2026-10-21) |
| /blog/ai-whatsapp-chatbot-for-shopify-india | 175 | 0 | 7.7 | 2026-10-21 | 2 of 3 dated facts read over 30 days ago (oldest 2026-07-01); no real update for 60 days; oldest cited source verified 2026-10-21 |
| /blog/wati-alternative-shopify-india | 170 | 0 | 27.5 | 2026-12-13 | 2 of 13 dated facts read over 30 days ago (oldest 2026-05-21); oldest cited source verified 2026-10-21 |
| /blog/getgabs-alternative-shopify-whatsapp | 117 | 2 | 17.0 | 2026-11-24 | 3 of 8 dated facts read over 30 days ago (oldest 2026-11-08) |
| /whatsapp-templates | 110 | 0 | 18.3 | 2026-12-07 | 2 of 2 dated facts read over 30 days ago (oldest 2026-11-16) |
| /compare/topedge-vs-wati-vs-aisensy | 99 | 4 | 27.5 | 2026-11-27 | 4 of 9 dated facts read over 30 days ago (oldest 2026-11-07) |
| /features/cod-confirmation | 91 | 0 | 23.3 | 2026-12-07 | 2 of 2 dated facts read over 30 days ago (oldest 2026-10-21) |
| /compare/wati | 86 | 0 | 11.7 | 2026-11-24 | 4 of 7 dated facts read over 30 days ago (oldest 2026-11-07) |
| /compare/dondy | 81 | 1 | 10.5 | 2026-11-25 | 2 of 6 dated facts read over 30 days ago (oldest 2026-11-08) |
| /tools/cart-recovery-calculator | 72 | 0 | 20.4 | 2026-12-07 | 1 of 1 dated facts read over 30 days ago (oldest 2026-10-21) |
| /blog/dondy-alternative-shopify-india | 71 | 2 | 8.6 | 2026-11-08 | 8 of 11 dated facts read over 30 days ago (oldest 2026-11-08); no real update for 42 days |
| /terms | 70 | 0 | 11.1 | 2026-10-05 | 1 of 1 dated facts read over 30 days ago (oldest 2026-08-02); no real update for 76 days |
| /shopify-whatsapp-order-notifications | 66 | 0 | 19.5 | 2026-12-07 | 2 of 8 dated facts read over 30 days ago (oldest 2026-11-16) |
| /whatsapp-abandoned-cart-recovery-app | 58 | 1 | 24.8 | 2026-12-07 | 1 of 3 dated facts read over 30 days ago (oldest 2026-11-16) |
| /shopify-whatsapp-integration | 56 | 0 | 19.1 | 2026-12-07 | 1 of 4 dated facts read over 30 days ago (oldest 2026-11-18) |
| /compare/interakt | 55 | 1 | 17.6 | 2026-11-24 | 4 of 7 dated facts read over 30 days ago (oldest 2026-10-21) |
| /features/profit-loss | 49 | 0 | 13.5 | 2026-12-07 | 1 of 1 dated facts read over 30 days ago (oldest 2026-10-21) |
| /blog/whatsapp-shared-inbox-shopify-order-context | 49 | 0 | 18.1 | 2026-10-21 | 1 of 1 dated facts read over 30 days ago (oldest 2026-10-21); no real update for 60 days |
| /compare/aisensy | 45 | 0 | 12.4 | 2026-11-24 | 1 of 4 dated facts read over 30 days ago (oldest 2026-11-07) |
| /blog/how-to-choose-whatsapp-app-shopify-app-store | 34 | 0 | 31.8 | 2026-11-07 | 3 of 3 dated facts read over 30 days ago (oldest 2026-11-07); no real update for 43 days |
| /blog/updatrr-alternative-shopify-india | 30 | 0 | 26.4 | 2026-12-17 | 6 of 9 dated facts read over 30 days ago (oldest 2026-10-21) |
| /features/warranty | 26 | 0 | 28.3 | 2026-12-07 | 1 of 1 dated facts read over 30 days ago (oldest 2026-10-21) |
| /blog/page/2 | 0 | 0 | 0 | 2026-12-19 | 1 of 5 dated facts read over 30 days ago (oldest 2026-11-03) |
| /blog/category/comparisons | 0 | 0 | 0 | 2026-12-20 | 1 of 12 dated facts read over 30 days ago (oldest 2026-11-03) |
| /blog/whatsapp-business-app-vs-api-shopify | 0 | 0 | 0 | 2026-12-15 | 1 of 4 dated facts read over 30 days ago (oldest 2026-09-23) |

## 3. Tier B: buyer pages with current facts but no real update for over 30 days (44)

These need real new content on a Fix day from 26 Dec, not a re-read: a section that answers a Search Console question, a new comparison row, or current product screenshots. Docs pages carry "Updated 11 Nov 2026" and change only when the product changes. Take one from the top on each Fix day (PLAN-AND-LOG 9.4, "next losing buyer page").

| Page | Impr. 3 mo | Clicks | Pos. | Last real update | Why |
|---|---|---|---|---|---|
| /blog/add-whatsapp-chat-button-shopify | 296 | 6 | 8.9 | 2026-11-15 | no real update for 35 days; oldest cited source verified 2026-11-03 |
| /blog/meta-whatsapp-cloud-api-shopify-templates | 165 | 0 | 31.0 | 2026-10-21 | no real update for 60 days; oldest cited source verified 2026-10-21 |
| /docs | 138 | 2 | 6.4 | 2026-11-11 | no real update for 39 days |
| /blog/shopify-automation-checklist-whatsapp-cart-recovery | 98 | 0 | 44.1 | 2026-10-21 | no real update for 60 days; oldest cited source verified 2026-10-21 |
| /docs/reference/chat-rules | 88 | 1 | 12.2 | 2026-11-11 | no real update for 39 days |
| /docs/guides/whatsapp-broadcast | 78 | 1 | 8.7 | 2026-11-11 | no real update for 39 days |
| /docs/guides/abandoned-cart-recovery | 59 | 2 | 18.6 | 2026-11-11 | no real update for 39 days |
| /docs/guides/cod-confirmation | 53 | 2 | 16.8 | 2026-11-11 | no real update for 39 days |
| /docs/connect-whatsapp | 38 | 0 | 19.9 | 2026-11-11 | no real update for 39 days |
| /docs/guides/shared-inbox-handover | 37 | 0 | 28.4 | 2026-11-11 | no real update for 39 days |
| /docs/reference/flow-builder | 17 | 0 | 17.9 | 2026-11-11 | no real update for 39 days |
| /blog/whatsapp-opt-in-shopify-india | 16 | 0 | 22.9 | 2026-10-21 | no real update for 60 days |
| /blog/category/ai-and-inbox | 0 | 0 | 0 | 2026-10-21 | no real update for 60 days |
| /blog/organic-ecommerce-leads-short-form-video | 0 | 0 | 0 | 2026-10-21 | no real update for 60 days |
| /docs/quickstart | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/connect-shopify | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/go-live-checklist | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/guides/order-status-updates | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/guides/turn-journeys-on-off | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/guides/create-whatsapp-template | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/guides/website-opt-in | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/guides/build-your-first-flow | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/guides/train-your-ai-brain | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/guides/segment-your-customers | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/guides/warranty-registration | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/journeys | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/live-chat | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/orders | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/audience-crm | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/campaigns | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/email | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/meta-manager | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/opt-in-tools | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/ai-brain | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/analytics | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/store-growth | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/commerce | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/warranty-hub | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/reference/settings-billing | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/platform/whatsapp-service-window | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/platform/message-templates | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/platform/conversation-pricing | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/platform/limits-and-quotas | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |
| /docs/troubleshooting | 0 | 0 | 0 | 2026-11-11 | no real update for 39 days |

## 4. Tier C: off-target posts (15). Factual errors only, no refresh

DAILY-PROMPT 11b D2: keep these live, never expand them, and use Fix slots only for a factual error. Noindex or fold is an open owner decision for full-week data after the January update. Refreshing them would spend effort on pages that bring no buyers. The one action: re-read the dated facts on the top 3 by impressions and correct anything wrong, with no new sections.

| Page | Impr. 3 mo | Clicks | Pos. | Last real update | Why |
|---|---|---|---|---|---|
| /blog/best-shipping-aggregators-logistics-tools-india | 7800 | 72 | 7.2 | 2026-11-17 | 4 of 4 dated facts read over 30 days ago (oldest 2026-11-17); no real update for 33 days; oldest cited source verified 2026-11-17 |
| /blog/shopify-seo-experts | 5460 | 2 | 28.1 | 2026-11-03 | 7 of 7 dated facts read over 30 days ago (oldest 2026-10-01); no real update for 47 days; oldest cited source verified 2026-11-03 |
| /blog/profitable-ecommerce-business-india | 2524 | 14 | 5.2 | 2026-12-06 | none |
| /blog/rto-meaning-ecommerce | 1649 | 1 | 11.7 | 2026-11-17 | 1 of 2 dated facts read over 30 days ago (oldest 2026-10-21); no real update for 33 days |
| /blog/best-shopify-development-companies-india | 447 | 0 | 45.7 | 2026-11-22 | none |
| /blog/trending-products-to-sell-online-india-2026 | 352 | 1 | 5.9 | 2026-10-21 | no real update for 60 days |
| /blog/what-is-ecommerce-automation-shopify-whatsapp | 158 | 1 | 29.0 | 2026-10-21 | no real update for 60 days |
| /blog/organic-vs-paid-ecommerce-marketing-2026 | 157 | 3 | 8.1 | 2026-10-21 | no real update for 60 days |
| /blog/how-to-automate-ecommerce-store-india | 157 | 2 | 13.2 | 2026-10-21 | no real update for 60 days |
| /blog/facebook-ads-cost-india-by-category | 138 | 0 | 5.6 | 2026-12-02 | 2 of 10 dated facts read over 30 days ago (oldest 2026-05-13) |
| /blog/best-shopify-upsell-apps | 121 | 1 | 31.8 | 2026-11-03 | 9 of 9 dated facts read over 30 days ago (oldest 2026-10-03); no real update for 47 days; oldest cited source verified 2026-10-31 |
| /blog/ecommerce-automation-whatsapp-vs-email-india | 106 | 0 | 15.6 | 2026-10-21 | no real update for 60 days |
| /blog/ecommerce-funnel-drop-off-benchmarks-visitor-identity-resolution | 49 | 1 | 5.6 | 2026-11-01 | 2 of 2 dated facts read over 30 days ago (oldest 2026-10-31); no real update for 49 days; oldest cited source verified 2026-10-31 |
| /blog/best-shopify-order-tracking-app | 0 | 0 | 0 | 2026-12-17 | none |
| /blog/best-shopify-marketing-apps | 0 | 0 | 0 | 2026-12-19 | none |

## 5. Titles still saying 2026 (7)

A year in a title is allowed only when the page was really rewritten that day (DAILY-PROMPT 7.1). Change a year only together with a Tier A or B update that justifies it, never alone.

| Page | Title |
|---|---|
| /blog/trending-products-to-sell-online-india-2026 | Top 5 Product Categories to Sell Online in India 2026 |
| /blog/organic-vs-paid-ecommerce-marketing-2026 | Organic vs Paid Ecommerce Marketing in India: 2026 Guide |
| /blog/how-to-automate-ecommerce-store-india | How to Automate a Shopify Store in India (2026) | TopEdge AI |
| /blog/getgabs-alternative-shopify-whatsapp | Best Getgabs Alternative for Shopify India 2026 | TopEdge AI |
| /blog/dondy-alternative-shopify-india | Best Dondy Alternative for Shopify India (2026) | TopEdge AI |
| /blog/ecommerce-funnel-drop-off-benchmarks-visitor-identity-resolution | Ecommerce Funnel Drop-Off Benchmarks (2026) &amp; Identity Guide |
| /blog/updatrr-alternative-shopify-india | Best Updatrr Alternative for Shopify India 2026 | TopEdge AI |

## 6. Already fresh (71 buyer pages)

Updated in the last 30 days, with every dated fact read in the last 30 days. No action.

## 7. Proposed rule for DAILY-PROMPT (owner to approve; not added yet)

> **Freshness (20 Dec 2026, before the January 2027 core update).** Fresh means current facts, not a new date. Every dated competitor fact on a buyer page is re-read at least every 30 days. A page's date moves only when a fact on it changed or a section was really added. A re-read that finds nothing new updates the "read on" note only. No site-wide date changes, no token edits, and no year swaps in titles without a rewrite. Rerun this audit on the first Monday of each month.

## 8. Refresh order, if the owner says go

1. **21 Dec:** social proof (section 1), then Tier A pages 1 to 6. One deploy.
2. **22 to 24 Dec:** the rest of Tier A, about 8 a day, one deploy a day, with IndexNow for changed pages only.
3. **26 Dec onward:** Tier B, one page per Fix day, inside PLAN-AND-LOG 9.4.
4. **1 Jan:** Meta rate re-read (9.4 row 45).
5. **Once the January update starts:** no ranking edits until it ends plus 7 days. Factual fixes only.
