# Do our blog posts compete with each other? (19 Dec 2026)

Data: Search Console, query x page, 16 Sep to 16 Dec 2026, top 1,000 rows by clicks (more rows exist), queries with 2+ impressions, local junk removed. 564 queries; 29 show 2 or more of our pages. Titles and H1s read from the built site (53 posts).

## Verdict
- **The December posts have no overlap data yet.** Search Console stops on 16 Dec and these posts are 1 to 19 days old. Judged by title and target query, none duplicates an older post (table B). They are the same type of page as older ones ("best X app"), but each targets a different query.
- **The real overlap is older (Sep to Oct).** The worst cluster is "best WhatsApp app for Shopify": 3 to 4 of our pages split the same query and all sit on page 2 or 3 (table A, row 1).
- **The process has a gap.** Rule 11b D3 ("one query, one page") checks Search Console only. A new page targets a query we do not rank for yet, so that check finds nothing. Nothing compares a new page's query with every existing page's title, H1 and slug before publishing.

## A. Measured overlaps (Search Console)

| # | Query | Our pages (impressions, avg position) | Problem | Fix (needs owner yes where marked) |
|---|---|---|---|---|
| 1 | best whatsapp app for shopify (109) / best whatsapp commerce tools for shopify stores (124) | best-whatsapp-apps-for-shopify (84, 23.0 / 105, 30.7); whatsapp-automation-for-shopify (20, 27.2 / 12, 22.3); best-whatsapp-automation-tools-shopify-india (5, 16.0); how-to-choose-whatsapp-app-shopify-app-store (5, 36.2) | Real split. Three listicle-style pages for one intent, all on page 2 to 3 | Owner page: best-whatsapp-apps-for-shopify (its title is frozen). Merge best-whatsapp-automation-tools-shopify-india into it with a 301 (**owner yes**). Re-angle whatsapp-automation-for-shopify to "how to set up" only, with no app list. how-to-choose stays as a buying checklist that links to the owner |
| 2 | aisensy vs wati (36) / aisensy vs interakt (61) | compare/topedge-vs-wati-vs-aisensy (28, 28.7); compare/topedge-vs-wati-vs-interakt-vs-aisensy (8 to 25, 29 to 36); blog/aisensy-alternative (36, 54.2) | Two compare boards with nearly the same rivals | Keep both, but each title owns one query: the 3-way board owns "aisensy vs wati", the 4-way owns "aisensy vs interakt". Cross-link them |
| 3 | getgabs alternatives (56); kanal alternatives (1,001); zoko, bitespeed, dondy and others | blog/<rival>-alternative (page 1: pos 2 to 6) plus compare/<rival> (pos 5 to 10) | Mild. Both are on page 1 for getgabs and kanal, which is fine. For bitespeed the blog is at 16 and compare at 39 | Rule: blog/<rival>-alternative owns "alternative"; compare/<rival> owns "<rival> vs TopEdge AI" and "<rival> pricing" only. Compare page H1 and title must not say "alternative" |
| 4 | bitespeed pricing (53) | blog/bitespeed-pricing-india (27, 6.7); compare/bitespeed (14, 30.3); blog/bitespeed-alternative (12, 24.8) | Clear owner, no action | none |
| 5 | abandoned cart whatsapp (8 + 6) | blog/whatsapp-abandoned-cart-recovery-shopify (25 to 75); docs/guides/abandoned-cart-recovery (15 to 28); also LP /whatsapp-abandoned-cart-recovery-app, best-shopify-app-for-abandoned-cart-recovery-india, shopify-automation-checklist-whatsapp-cart-recovery | 5 pages on one topic, low volume so far | Owners: "whatsapp abandoned cart recovery" goes to the blog guide; "best app for abandoned cart recovery" goes to the best-app post; docs stays help-only (no "best", no intro marketing) |
| 6 | cod confirmation (9) | features/cod-confirmation (52.8); whatsapp-journey-examples/cod-confirmation (59); docs/guides/cod-confirmation (38) | All weak; no blog post targets the bare term | Owner: features/cod-confirmation. Journey example and docs link to it with the anchor "COD confirmation" |
| 7 | ecommerce whatsapp automation (12) | what-is-ecommerce-automation-shopify-whatsapp (32); whatsapp-automation-for-shopify (17.3); also how-to-automate-ecommerce-store-india | Three "automation" explainers | Owner: whatsapp-automation-for-shopify. Fold the "what is" post into it later (**owner yes**) |
| 8 | cod rto full form (14) | blog/rto-meaning-ecommerce (3.4); blog/category/cod-rto (8.3) | Category page ranking for a definition | Fine: the post is ahead |

## B. December posts against older pages (by intent; no Search Console data yet)

| New post (date) | Closest older pages | Same query? | Risk |
|---|---|---|---|
| best-cod-app-for-shopify-india (16 Dec) | how-to-stop-fake-cod-orders, how-to-reduce-rto (COD SOP), cod-to-prepaid, features/cod-confirmation, /rto-reduction-shopify | No: "best app" vs "how to" | Low. Each "how to" post must link to it as the app pick and not carry its own app list |
| best-shopify-marketing-apps (19 Dec) | best-whatsapp-apps-for-shopify, best-shopify-upsell-apps | No, broader query | Low to medium. Must not rank WhatsApp apps in depth; link to the owner post instead |
| best-shopify-order-tracking-app (17 Dec) | LP /shopify-whatsapp-order-notifications | Near: tracking app vs notification app | Medium. The LP owns "order notifications"; the post owns "order tracking app" |
| whatsapp-business-app-vs-api-shopify (15 Dec) | whatsapp-business-api-pricing-india, meta-whatsapp-cloud-api-shopify-templates | No | Low |
| how-to-increase-repeat-customers-shopify (18 Dec) | none | No | None |
| shiprocket-engage-alternative (13 Dec) | none for this rival | No | None |
| how-to-stop-fake-cod-orders-shopify (10 Dec) | how-to-reduce-rto-with-whatsapp-cod-confirmation | Near: fake COD vs RTO | Low to medium. Check on 26 Dec for shared queries |
| bitespeed-pricing-india (8 Dec) | compare/bitespeed, bitespeed-alternative | Clear owner (row A4) | None |

Re-run this check on 26 Dec and 2 Jan, when the December posts have Search Console data.

## C. Process fix proposed for DAILY-PROMPT (not applied yet)
1. A query-owner map, `seo-audit/QUERY-OWNERS.md`: one row per main query with its one owner URL. A new page may target only a query that has no owner.
2. A pre-publish overlap check on every New day: compare the new title, H1, slug and main query with every existing title, H1 and slug; list any page sharing the head term. Same intent means fix the old page instead of publishing.
3. A cannibalization check every Monday: Search Console query x page, last 28 days. Any query with 2 of our pages both below position 10 gets one owner, links and anchors pointed at it, and the other page re-angled. A merge or 301 only with the owner's yes.
