# Query pages: research and plan (owner request, 29 Nov 2026)

The owner asked: Click400 has a page for every city ("Shopify Development in Mumbai, Jaipur, Pune, Dubai, London…"). Should TopEdge AI build pages for every winning query in the same way, such as "best abandoned cart recovery tool in India" or "best Shopify app in India", and what is the end-to-end plan to rank higher in Google and in AI answers?

Short answer: **yes to a page for every real query, no to city copies.** Research runs now and on every Monday scorecard; the decision and first builds happen on Days 27 and 28; the plan is then extended.

Labels: **Verified** = read on 29 Nov 2026 from OpenSEO (India, 2356, en), Search Console or a live SERP. **Estimate** / **Hypothesis** as marked.

## 1. Why city pages work for Click400 and not for us

| | Click400 | TopEdge AI |
|---|---|---|
| What they sell | A Shopify agency: people, calls, meetings | Software, the same product in every city |
| Does the city change the answer? | Partly (a buyer may want a local team) | No. Price, features and setup are identical in Jaipur and Pune |
| Search demand with a city (Verified) | "shopify development company in mumbai" **140**/mo, "shopify agency india" 170 | "whatsapp marketing software delhi" **10**, "whatsapp marketing in jaipur" 10, "whatsapp marketing company in ahmedabad" 10, "abandoned cart recovery app mumbai" no volume |
| Google policy | Doorway risk, softened by real local service | **Doorway abuse**: "pages for different cities that funnel users to one page" is Google's own example. Our `google-search-policies` skill lists "doorway variants (city or industry pages)" under Never |

So 30 city pages would add near-zero demand (about 10 searches a month each) and the single biggest penalty risk on the site. The site already lost ground once to near-duplicate pages (25 festival pages, 23 discovered-not-indexed). **Not recommended.**

## 2. What to copy from Click400 instead

The useful idea is "one page per thing people search, each fully answered". For software, the searches that carry buying intent are by **job, product type, comparison and tool**, not by city. Every page must pass the one-owner rule (one query, one page) and the people-first gate.

### Page families, with today's evidence

| Family | Example queries (India volume/mo, Verified 29 Nov) | Who ranks now (live India SERP) | Page type | Status |
|---|---|---|---|---|
| A. "Best X" lists | best shopify apps **210**; best abandoned cart app for shopify, best whatsapp app for shopify **30**; best whatsapp marketing app for shopify 10 | Small sites and listicles (codeconfig.dev, gauravpundir.me, outfy, webtoffee): **go** | Blog post (blogs own "best X") | Have: best WhatsApp apps, best cart recovery app India, best automation tools. Planned: best COD confirmation apps (Day 18), best Shopify apps for Indian stores (Day 34). **New:** best CRM for Shopify India |
| B. Product type | whatsapp automation tool **1,300** (KD 4); whatsapp marketing software **1,900** (KD 26); shopify crm **110**; abandoned cart app shopify 40; shopify email marketing app 40 | Automation tool: listicles plus vendors, GoKwik's "for eCommerce" page ranks, so an ecommerce angle has room. Marketing software: AiSensy, Brevo "bulk messages", WhatChimp, i.e. **bulk-sender intent: drop**. Shopify CRM: old small posts: **go** | Landing page (landing pages own product keywords) | **Verify first**: "whatsapp automation tool" may already belong to /blog/whatsapp-automation-for-shopify (pillar). If the pillar keeps it, do not build a second page |
| C. Jobs and outcomes | rto reduction, cod confirmation, cart recovery, order notifications | Covered by the six landing pages live since 20 to 27 Nov | Landing page | Done; watch Search Console |
| D. Free tools (citable, earn links) | shopify profit calculator **50**; whatsapp api pricing calculator **40**; RTO calculator (have) | Small tool sites (mercadokit, sequenzy, getprofitkit): **go** | Tool page | **New:** Shopify profit calculator (India: COD fee, RTO, GST, Shopify plan), WhatsApp API cost calculator |
| E. Comparisons | "X alternative", "TopEdge AI vs X" | Ours already rank 9 to 25 | Blog / compare board | Done; refresh dates |
| F. Industry use cases | whatsapp marketing for clothing brand, jewellery, cosmetics | **No measurable volume** returned | Section inside a guide, not a page | Hypothesis only; re-test on Day 27 |

### The scoring rule for a new page (used on Day 27)

Build a page only when all five are true:
1. India volume at least 30 a month, or real Search Console impressions for it.
2. Positions 3 to 10 in the live India SERP include small sites or listicles, not only vendors and giants.
3. No existing page of ours owns it (01-page-by-page-audit.csv `primary_keyword`).
4. We can put something only we can say on it: a dated price reading, a rupee bill, a real screenshot, our own calculator.
5. Not a chatbot, bulk-sender, BSP or rival-versus-rival query.

## 3. The end-to-end plan to rank higher (Google, AEO, GEO)

What moves a page from position 15 to 5, in the order the evidence says matters for us:

1. **Proof and links (largest gap, not a website fix).** 0 Shopify App Store reviews; 11 real referring domains. Reviews and list inclusions move both Google and AI answers (apps.shopify.com was cited in 31 of 80 AI answers in our category on 3 Nov). Weekly: review asks, 3 list emails, one citable data page.
2. **One page per real query** (section 2), each answer-first with a dated fact and a table.
3. **CTR on pages already on page 1.** Queries where we sit at 5 to 10 with 0 clicks (Search Console, India, 28 days): aisensy pricing 114 @ 9.1 (Day 14), interakt pricing india 10 @ 8.2, rto full form in logistics 19 @ 8.9, the RTO benchmark post (title rewritten 29 Nov; judge from 13 Dec). Fix titles and descriptions to match the exact query; never more than one page a day.
4. **Speed and stability.** M11 inlined critical CSS (29 Nov); feature-page shift fixed the same day. Re-measure with Lighthouse once the PageSpeed quota resets.
5. **AEO / GEO.** Answer-first openings, liftable tables, sourced numbers, the same brand facts everywhere (canonical sentence), real YouTube demos, independent lists. Not tactics: llms.txt for Google, chunking for AI, schema added for AI (Google, 15 May 2026).
6. **Measure monthly, not daily.** Search Console impressions per family, App Store reviews, real referring domains, AI-visibility spot checks on 10 fixed prompts.

## 4. Timeline

| When | What |
|---|---|
| Now to Day 26 (research only) | Each Monday: one `get_keyword_metrics` call for the families above plus any new Search Console queries; one SERP read for the top 5; log to `seo-audit/<date>/query-pages-research.csv`. No new pages from this list before Day 27 |
| Day 27 | Score every candidate with the five-point rule; owner picks the build list; write each page's brief (question research, owner check, the one first-hand element) |
| Day 28 | Build the first two pages (likely the Shopify profit calculator and "best CRM for Shopify India", if they still score); write the extension of the plan (Days 38 onward) with one new query page a day at most |

Expected impact (Estimate, not a promise): a "best X" post that reaches page 1 for a 200/mo query brings roughly 5 to 15 visits a month; a free calculator that earns 2 to 3 links is worth more than its own traffic.
