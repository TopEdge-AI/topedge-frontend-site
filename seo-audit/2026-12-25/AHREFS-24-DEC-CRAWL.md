# Ahrefs crawl of 24 December 2026: every issue, checked (25 December 2026)

Read in the owner's Ahrefs account through Claude in Chrome, read only. There are two Ahrefs projects for the site and both were read: 10574645 (206 internal URLs, health score 100, 0 errors, 70 warnings, 188 notices) and 10574646 (467 URLs including outside links, 0 errors, 146 warnings, 210 notices). The live site was then checked page by page (163 sitemap URLs).

## Fixed

| Issue in Ahrefs | Count | What it was | Fix |
|---|---|---|---|
| H1 tag missing or empty (indexable) | 28 | The H1 was there. Since 22 December a small icon sits in page titles as an inline SVG, and Ahrefs stops reading an H1 at the first inline SVG. All 28 pages are the ones whose title starts with that icon | Title icons are now image files, like the brand logos in titles, which Ahrefs reads in full |
| H1 tag changed | 60 | 47 pages with an icon in the title, read as cut off or empty ("Gallabox", "How to Reduce", "Top 5"). The other 13 are compare boards, whose H1 spacing was corrected on purpose on Day 37 | Same fix. No H1 wording changed |
| Page has links to redirect (10574645) | 1 | /features/flow-builder linked a post that was merged on 3 December | Links the live post |
| Page has links to redirect, external 3XX (10574646) | 14 pages, 11 addresses | Four source pages had moved: QuickReply on Bitespeed pricing, Bach.ai's benchmarks, two Wati help articles | New addresses on the Bitespeed pricing, Facebook ads cost and Wati pricing posts, after reading each new page: all four still say what we cite. No visible words and no dates changed |

The build now fails if an inline SVG or an empty H1 comes back (`check-dist.mjs`), and the link check also reads links written as data (`check-internal-links.mjs`), which is how this one was missed.

## Not faults, or not ours to fix with code

| Issue in Ahrefs | Count | Why it stays |
|---|---|---|
| Structured data: rich results validation error | 35 | "Missing required aggregateRating or review". We have 0 App Store reviews. A rating we wrote ourselves would break Google's rules. Only real reviews fix it |
| Noindex, nofollow, low word count, no outgoing links, H1 missing (not indexable), one incoming link | 21 to 37 | The dashboard (dash.topedgeai.com), /login, /signup and /partners/terms: kept out of Google on purpose |
| Date modified missing or not updated | 41 | All 163 pages have a dateModified. The design changed on 22 December, the articles did not, so their dates stay (gate 8) |
| Article page missing Article schema | 5 | /compare is a list page; the four docs pages carry TechArticle, which this check does not count |
| 3XX, HTTP to HTTPS, redirect chain | 4, 2, 1 | http and www going to https://topedgeai.com, and the merged post above |
| Meta description changed, word count changed | 15, 5 | Our own dated re-reads and the 22 December redesign |
| Page and SERP title do not match | 1 | /blog/shopify-seo-experts, off-target post; Google picks its own wording |
| Robots.txt rules disallow to crawl | 1 | partners.topedgeai.com, a separate sign-in site |
| Changed pages not submitted to IndexNow | 137 | Mostly the redesign. Changed pages go out after each deploy with our own tool; no full resend (11b C4) |
| Organic traffic dropped, dropped from top 10 | 2, 1 | Bitespeed pricing and GoKwik pricing. Ranking news, not a fault; judged on 29 December |
| Page not cited in AI answers | 1 | /blog/shopify-seo-experts, off-target post |

| Links to redirect that stay | 7 addresses | bitespeed.co/pricing opening a demo form is the fact we report. Interakt's pricing page and two WhatsApp help pages redirect by visitor location only. Three Shopify checkout pages: see below |
| External 4XX | 7 | Unicommerce, NimbusPost and Webkul open normally (checked 25 December); Trustpilot refuses robots. They block the crawler, not people |
| External time out | 1 | unofficialshopifypodcast.com opens normally (checked in Chrome, 25 December) |
| CSS file size too large | 1 | One stylesheet, 21 KB as sent (112 KB unpacked). Not worth a risky split |

## Open, for the upsell post's next slot

/blog/best-shopify-upsell-apps quotes two Shopify pages about the checkout.liquid deadline, read on 3 November. Shopify has since folded both into general pages that no longer carry those sentences (read 25 December; marked WITHDRAWN in sources.ts). The quotes are dated, but the links no longer prove them. The post is off-target and waits for the owner's link-swap decision, so its text was not changed.

## Did it hurt us in Google?

No sign of it. The words were always in the page HTML. With JavaScript running, all 163 pages kept one unchanged H1 through the whole load (Chrome, 25 December). How Google itself reads an SVG in a heading was not tested.
