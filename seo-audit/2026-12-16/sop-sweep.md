# Blog SOP sweep, recent posts (16 Dec 2026)

Owner asked to bring every recent post up to the blog SOP. The December core update is still open, so today is mechanical only: no titles, H1s, headings, descriptions, facts or structure changed. Scope: posts dated or updated on or after 16 Nov 2026, plus the FAQ constants they use.

## Done today
- **SOP rule 17 (no research-log dates).** "read 3 December 2026", "re-read on …", "Read on …" in visible copy and FAQ answers became "checked 3 December 2026", or "On 3 December 2026," at the start of a sentence. About 170 changed lines across 24 posts and 12 FAQ sets. Dates themselves unchanged.
- Skipped on purpose: every heading, every meta description and title, and /blog/best-whatsapp-apps-for-shopify (touching it means re-reading Getgabs; it has its own Fix row on Day 32).
- **Em dashes:** 0 (build check).
- **All-caps labels:** none. The only caps are the brand "WATI" and Meta's status name "APPROVED".
- **Direct answer box:** solid #FEF9C3 with a #FDE68A border, sentence case (blog.css). Matches the house rule.
- Visible Updated dates not moved: a wording change is not a content update.

Undo: restore src/data/blogPosts.ts, blogPostsQ4.ts and blogPostsRoundups.ts from 43be20e, then re-apply today's two page edits.

## Left for rewrite rows after the core update (needs a person's sentence, not a regex)
| Post | What | Rule |
|---|---|---|
| /blog/facebook-ads-cost-india-by-category | "No India source we checked … publishes a jewellery CPM" opens an H2 answer; "Gaps. No India source we read …"; "an example, not a benchmark" | 18 |
| /blog/cod-rto-benchmark-india-2026 | "the page we read it on, on 29 November"; "none we read names the data" | 17, 18 |
| /blog/best-shopify-development-companies-india | "the profile we read" (x2), "agencies we checked", "How we checked these 10 agencies" | 17 |
| /blog/wati-pricing-india | "We read Wati’s pricing page on all three billing views"; "an estimate, not a benchmark" | 17, 18 |
| /blog/interakt-pricing-india, /blog/gallabox-pricing-india | "our estimate, not a benchmark" | 18 |
| /blog/gokwik-pricing-india | "What we read, and when." footnote heading | 17 |
| /blog/aisensy-pricing-india | "when we re-read it on 15 December" (14-day rule to 29 Dec) | 17 |
| /blog/zoko-alternative-shopify-india | H2 "Zoko Pricing in 2027: Plans Read on 3 December 2026" | 17 (heading: after the update) |
| /blog/bitespeed-alternative-shopify-india, /blog/best-shipping-aggregators-logistics-tools-india | "the page we read it on"; "We read each vendor’s site" | 17 |
| 10 meta descriptions | "…, read 3 Dec 2026: …" in the description (wati-alt, interakt-alt, bitespeed-alt, cart-app, interakt/wati/aisensy/gokwik/gallabox pricing, facebook-ads, zoko-alt) | 17; description change is a ranking edit, so after the update |
| /blog/best-whatsapp-apps-for-shopify | 17 "read/re-read" phrases | 17, with the Day 32 Fix (re-read Getgabs then) |
