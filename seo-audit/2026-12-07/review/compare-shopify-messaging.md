Approved: Moksh Patel (owner), 24 December 2026, in chat, as one approval for all 54 rows of the sign-off queue. Recorded by Claude on the owner's instruction.

# Gate check: /compare/shopify-messaging (new) and the cart calculator example (Day 20b)

Owner asked for both in chat on 7 Dec.

| Gate | Result | Proof |
|---|---|---|
| 1 Buyer | Pass | Store owner choosing between Shopify's own app and a paid app |
| 2 One owner | Pass, demand unproven | No other page of ours owns the query. Search Console shows 0 impressions for "shopify messaging" |
| 3 Only us | Pass | Break-even message counts per plan; India costs in rupees |
| 4 First-hand | Partial | Read from Shopify's help pages, not tested; the page says so. No Shopify Messaging screenshots (planned in 9.4, not done) |
| 5 Disclosure | Pass | Short answer says "TopEdge AI, our own app" |
| 6 Finished answer | Pass | Both prices, the break-even and when to pick Shopify in the first box |
| 7 True and sourced | Pass | Shopify pages in sources.ts, read 7 Dec. Untraced numbers are sums (below) |
| 8 Honest date | Pass | New page, 7 Dec. Posts that only gained a link keep their dates |
| 9 Not scaled | Pass | people-first: no flags, 13.1% shared passages |
| 10 Next step | Pass | Trial, WhatsApp, App Store |

Sums: $0.024 x 93.92 = Rs 2.254; less 0.8631 = 1.391; 1,694 / 3,389 / 5,508 divided by 1.391 = 1,218 / 2,437 / 3,960. Calculator: (1,694 + 155) / 200 = 10 orders; (3,389 + 777) / 375 = 12 orders. Both example stores are labelled made up.

Run: build, fact-check (`../fact-check-2.md`), people-first, seo-diff (0 hard changes), content_quality 94 (one "repetitive" flag, 37), JSON-LD parse, robots, 1440 and 375 width. Skills used: blog SOP, seo-competitor-pages, seo-geo and seo-content checklists. Not run: seo-sxo, seo-cluster, PageSpeed, AI-assistant visibility.

Found and fixed before the push: tool pages silently dropped `specTable` blocks; a line said we have no public reviews while the page shows Trustpilot and Product Hunt; sitemap lastmod for every compare page moved when one board was edited (each now uses the date its page shows, so nine boards and /compare/alternatives move back to their true dates).
