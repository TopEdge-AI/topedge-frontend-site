# Day 16b (3 Dec 2026): owner answers, Google Business Profile draft, keyword gap

## 1. City pages ("Shopify development agency in Ahmedabad / Surat")

Already answered on 29 Nov in `seo-audit/2026-11-29/05-query-pages-plan.md`, and the answer still stands:

- **No city copies.** TopEdge AI sells software, and the price, features and setup are the same in every city. Measured India demand for our city queries was about 10 a month each ("whatsapp marketing company in ahmedabad" 10). Google names "pages for different cities that funnel users to one page" as its own example of doorway abuse, the biggest penalty risk we could add.
- **What we build instead:** one page per real buying query (by job, product type, comparison and tool), scored on Day 27, with the first two built on Day 28 (PLAN-AND-LOG 8.3).
- **"Shopify development agency" queries** belong to agencies. Our one page on that topic is /blog/best-shopify-development-companies-india (the link-exchange post; positions in its table stay as they are). We do not sell development work, so a TopEdge AI agency city page would also be a misleading claim.

## 2. Google Business Profile: yes, if customers can visit the office

Google’s rule, read 3 Dec 2026 (support.google.com/business/answer/3038177): a Business Profile is allowed if the business “has a physical location that customers can visit, or travels to customers where they are”. An online-only business does not qualify.

- **If merchants can visit Block-A, 606, Prahladnagar Trade Center during set hours** (demos, onboarding): create it. It gives a knowledge panel and a Maps pin for brand searches (“TopEdge AI”, “TopEdge AI Ahmedabad”), a place for Google reviews, and a verified address that helps Google separate us from the spa and salon listings that wrongly use topedgeai.com as their website.
- **If nobody receives visitors there:** do not create it. A profile for an office customers cannot visit can be suspended.
- **What it will not do:** it will not rank our blog or landing pages for non-local queries like “shopify cod app”. Expect brand and Maps visibility, not traffic on our main keywords.
- Searched 3 Dec 2026 (“TopEdge AI Ahmedabad Prahladnagar”): no TopEdge AI profile shows in the local results, so none exists yet. Google’s AI Overview already pulls our address, phone and founders from the website and Trustpilot.

**You create and verify it (Claude cannot create accounts or receive the verification code).** Use the account that owns Search Console. Draft fields:

| Field | Value |
|---|---|
| Business name | TopEdge AI (exactly this; no keywords added, Google suspends stuffed names) |
| Primary category | Software company |
| Additional category | (none needed; add “Internet marketing service” only if you also sell services) |
| Address | Block-A, 606, Prahladnagar Trade Center, Ahmedabad, Gujarat 380051 (same text as the website footer; fix the “Ahemdabad” typo on SaaSHub too) |
| Hours | Only the hours someone is really there to meet a visitor |
| Phone | +91 6353306984 (the number already on Trustpilot; confirm it is answered) |
| Website | https://topedgeai.com |
| Description (under 750 characters) | TopEdge AI is all-in-one D2C software for Shopify stores, built as one suite. Indian Shopify brands use it to recover abandoned carts on WhatsApp, confirm cash-on-delivery orders before dispatch, turn COD orders into prepaid ones, and send order and shipping updates, with a shared inbox for the team. Plans are priced in rupees by monthly order volume, with a 14-day free trial, and the app is also on the Shopify App Store. Founded by Moksh Patel and Smit Tilva in Ahmedabad. |
| Photos | Real office photos and real product screenshots only; no badges, no stock people |

After it is live: add the profile URL to Organization `sameAs` in the site schema (one line, next deploy).

## 3. Keyword gap: Getgabs (the peer that ranks most for ICP-adjacent terms)

OpenSEO `get_ranked_keywords`, getgabs.com, India, top 20, volume 20+, read 3 Dec 2026 (85 keywords; file `keyword-gap/getgabs-ranked-india.csv`). Most of its traffic is broad WhatsApp marketing that our rules exclude (bulk sending, “user defined meaning”, WhatsApp blue tick, BSP and API-provider terms). The gaps that fit our ICP and our rules:

| Keyword (India volume) | Getgabs rank | Our owner page | Action |
|---|---|---|---|
| promotional whatsapp messages (49,500, KD 5) and whatsapp promotional messages example (1,600, KD 0) | 11, 9 | none | Already queued: Track E item 9 (Day 31). Pull forward if you want it sooner. |
| whatsapp automation tools (1,300, KD 0) / whatsapp automation tool (1,300, KD 4) | 8, 9 | /blog/best-whatsapp-automation-tools-shopify-india | Track A candidate: add the exact phrase to that post’s H2 and FAQ |
| whatsapp automation (4,400, KD 3) | 7 | /blog/whatsapp-automation-for-shopify (pillar) | Broad, not Shopify-specific; watch only |
| meta pricing (880, KD 28) | 16 | /pricing/meta-rates | Title check on a later day |
| whatsapp commerce (320, KD 6) | 11 | none | Low priority |

Never targeted (rules): bulk sender, “best whatsapp bulk message sender”, “whatsapp api provider”, blue tick, user-defined meaning.

## 4. Ahrefs and Search Console checks, 3 Dec 2026

- Ahrefs (signed in today, crawl of 2 Dec): health 100, 0 errors, AI Discoverability 98 (bot access 100, machine readability 88). Warnings: 10 pages “link to redirect”, which are outbound links to interakt.shop/pricing/ (returns 200 to a browser, 302 only to Ahrefs’s bot) and bitespeed.co/pricing (301 to /request-demo, cited on purpose as evidence). No fix needed. 56 “rich results validation error” rows are SoftwareApplication without ratings: fixable only with real App Store reviews.
- Search Console Page indexing (last update 27 Nov): 173 indexed, 67 not indexed; 32 “Discovered, not indexed” (mostly festival pages). Nothing new to fix.
- Google Ads: paused campaign C5 lands on /whatsapp-api/india, which is a 404 (see `03-day-16-off-page.md`).
