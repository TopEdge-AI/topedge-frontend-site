# Traffic drop check, 20 Dec 2026 (owner: "pages deindexed, 0 clicks today, impressions 600 from 1,600 to 2,000")

Every number below was read on 20 Dec 2026 from Search Console (OpenSEO connector, free calls), the live site and status.search.google.com. No site change was made.

## Verdict

- **Nothing is deindexed.** 20 buyer and top pages were inspected with URL Inspection: all 20 are "Submitted and indexed", the Google canonical equals ours, and robots is allowed. 5 of them were crawled today (/, /pricing, /blog/best-whatsapp-apps-for-shopify, /blog/rto-meaning-ecommerce, /blog/bitespeed-alternative-shopify-india). The Page indexing report shows 186 indexed against 163 sitemap URLs.
- **The "0 clicks, 466 impressions" day is 19 Dec, and it is not finished.** Search Console's final data stops at 18 Dec (dataState "final"). Our rule (DAILY-PROMPT 11): the last 3 days are still filling. 20 Dec has no rows yet.
- **Clicks held.** 1 to 10 Dec: 86 clicks (8.6 a day). 11 to 18 Dec: 67 clicks (8.4 a day). Every complete day from 11 to 18 Dec had 4 to 10 clicks.
- **Impressions really fell, from about 11 Dec.** 1 to 10 Dec: 13,380 (1,338 a day, including the 3 Dec spike of 2,098). 11 to 18 Dec: 6,824 (853 a day), -36%. Late November ran about 1,000 a day, so against that baseline the fall is about 15%.
- **Cause, best evidence: Google's ranking updates, not our site.** The December 2026 spam update ran 8 to 9 Dec (1 day, 4 hours) and the December 2026 core update ended about 18 Dec (23 days, 19 hours, listed from 24 Nov). Google pre-announced a January 2027 core update on 16 Dec (freshness and longer, complex questions). The fall began 11 Dec, inside that window, on pages we did not change that week. Our technical checks are all clean (below).

## Where the impressions went (daily average, 1 to 10 Dec vs 11 to 18 Dec)

| Group | Before | After | Change |
|---|---|---|---|
| Off-target posts (shipping aggregators, Shopify SEO experts, RTO meaning, profitable ecommerce, trending products, Shopify development, Facebook ads cost) | 731 | 477 | -35% |
| Everything else, mostly buyer pages | 607 | 376 | -38% |

Biggest buyer losers (impressions a day; position before to after):
- zoko-alternative: 65 to 39 (10.4 to 7.3, better)
- gokwik-pricing: 104 to 78 (8.9 to 5.2, better)
- aisensy-pricing: 37 to 15 (8.2 to 9.8)
- interakt-pricing: 24 to 5 (8.0 to 14.8, worse)
- wati-pricing: 13 to 8 (10.5 to 13.9, worse)
- bitespeed-alternative: 12 to 7 (19.3 to 25.2, worse)
- aisensy-alternative: 21 to 21 (19.2 to 33.4, worse, but clicks 1 to 5)

Pages whose position improved while impressions fell are showing for fewer long-tail queries. Above 25 impressions, only 14 to 19 queries exist in each period; the rest is long tail. Head queries that moved: "shopify seo expert" 671 to 414 (21.2 to 29.0), "bitespeed alternative" 111 to 63 (20.6 to 28.4), "zoko alternative" 631 to 331 (11.8 to 10.5), "aisensy alternative" 77 to 60 (17.0 to 37.2).

## Technical checks run today (all pass)

- All 163 sitemap URLs fetched as Googlebot: 200, index allowed, self canonical, no X-Robots-Tag noindex.
- robots.txt allows every search and AI crawler.
- SSL certificate valid until 15 Mar 2027 (Let's Encrypt, verified).
- `BASE_URL=https://topedgeai.com node scripts/check-head-survives.mjs`: exit 0. JavaScript does not strip the canonical, robots or schema.
- Search Console Manual actions: No issues detected. Security issues: No issues detected.
- Page indexing: 186 indexed, 80 not indexed. Not-indexed reasons are expected: noindex 17, redirect 14, alternate canonical 9, discovered not indexed 26 (mostly the 21 festival URLs folded into the hub on 19 Dec), crawled not indexed 8.

## What to do

1. No ranking edits now (DAILY-PROMPT 11): wait a full week after the core update ends, then compare complete weeks. First fair read: Sat 26 Dec, comparing 19 to 25 Dec against the week before the update.
2. Monday 21 Dec: run the weekly impressions-watch and the full sitemap inspect_urls as usual.
3. Losing buyer pages with worse positions (interakt-pricing, wati-pricing, bitespeed-alternative, aisensy-alternative) go first in the Fix queue after 26 Dec, if the full-week compare confirms the loss.
4. The January 2027 core update (freshness, longer questions) is the next risk: dated, re-read prices on the pricing and alternative posts are the right preparation, which the Fix rows already do.
