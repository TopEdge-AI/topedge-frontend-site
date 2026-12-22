# Indexing and impressions: root cause, fix and plan (15 December 2026)

Asked by the owner on 15 Dec: impressions are falling, pages look unindexed, buyer pages do not rank, has Google punished us?

## 1. What was wrong: our JavaScript deleted the SEO tags

**Symptom.** Search Console URL inspection showed no user canonical and no breadcrumbs for `/`, /blog/aisensy-pricing-india, /blog/wati-alternative-shopify-india, /blog/zoko-alternative-shopify-india, /compare/wati, /compare/alternatives and /whatsapp-festival-templates. The HTML file of the pages checked carried both.

**Cause.** `src/App.tsx` had a small site-wide `<Helmet>` that set only the theme colour. It mounted before the page's own script had loaded. `react-helmet-async` then deleted every managed head tag that small Helmet did not list: canonical, robots, hreflang, Open Graph and JSON-LD. The tags came back only when the page's script arrived. If that script was late or never arrived, the page stayed without them. First seen in git on 22 July 2026 (f2e9f67).

**Second, smaller path.** If a script never arrived, the error boundary in `App.tsx` put the page body back but not the head, so the tags stayed gone.

**Proof.** `head-check-live-before.txt`: on the live site, 21 of 22 tests failed. With page scripts delayed, 10 of 11 page types lost the tags and got them back. With page scripts blocked, all 11 lost canonical and robots for good.

**Why earlier checks missed it.** Every check read the HTML file. None looked at the page while its JavaScript was running.

**What it did and did not do.** It did not add noindex, and the affected pages stayed indexed. It took away the canonical and the schema from the version Google renders. How much ranking it cost cannot be measured; do not credit it with a number.

## 2. What was not wrong

- **No penalty.** Manual actions: "No issues detected". Security issues: "No issues detected" (read 15 Dec).
- **Buyer pages are indexed.** 28 of 181 sitemap URLs are not: 18 festival pages, 8 docs pages, /blog/page/5 and the post published today.
- **The "80 not indexed" figure is mostly not our pages.** Opened on 15 Dec: the first 10 of 14 noindex URLs are dashboard signup, login and app URLs; the 6 crawled-not-indexed are one tracking-parameter URL and five retired pages (301 or 410 today); the soft 404 is /features/campaigns/ with a slash, last crawled 29 Oct; the "different canonical" one is dash.topedgeai.com/docs/. Not opened: redirects 13, alternative canonical 9, robots 3, 403 1.
- **The big drop was not ours.** 27 to 28 Sept: 1,091 to 343 impressions a day. Those were searches like "chilis ahmedabad" and "spa near me", shown because other businesses' listings carried our domain.
- **Since then impressions rose.** About 133 to 250 a day in late October, 1,000 to 1,380 a day in December. 28 Nov to 4 Dec: about 8,700 impressions, 37 clicks. 5 to 11 Dec: about 8,435 impressions, 71 clicks. The last 3 days are always incomplete.
- **Two Google updates ran in this window.** December core update since 24 Nov (still open on 15 Dec) and a spam update on 8 Dec that lasted 1 day 4 hours.

## 3. Why buyer pages get few impressions

They are indexed but sit on pages 2 to 4 (15 Oct to 12 Dec):

| Query | Position |
|---|---|
| gokwik pricing | 5.1 |
| bitespeed pricing | 6.4 |
| wati pricing india | 6.6 |
| aisensy pricing | 10.5 |
| shopify whatsapp automation | 12 |
| zoko alternative | 14.2 |
| interakt pricing | 15.7 |
| wati pricing | 20.6 |
| best whatsapp app for shopify | 22.6 |
| whatsapp business api pricing india | 32.5 |

1. **Weak internal links.** The homepage linked to one buyer post. Compare that with /features, /pricing and /blog, linked from about 173 pages each.
2. **Low authority.** 11 real referring domains and 0 App Store reviews (read 7 and 14 Dec).
3. **Off-target posts took the effort.** Shipping aggregators, SEO experts and ecommerce profit bring many of the impressions and few buyers.
4. **Some queries show two or three of our pages** (Bitespeed alternative, Zoko alternative, WATI vs AiSensy).

## 4. What changed on 15 December

1. Removed the site-wide `<Helmet>`; the theme colour was already in `index.html`.
2. The error boundary now keeps the served head tags (`keepPrerenderHead` in `src/marketing/lib/prerenderSnapshot.ts`).
3. New build gate `scripts/check-head-survives.mjs`: 11 page types, scripts delayed and blocked. The build stops if a tag moves.
4. A "Buyer guides" group in the footer: best WhatsApp apps, WhatsApp API pricing, WATI, AiSensy, Interakt, GoKwik, Bitespeed and Gallabox pricing. Every page with the main footer now links to them, the homepage included.
5. Strict rules: DAILY-PROMPT section 11b, and CLAUDE.md.
6. New-post calendar: four buyer posts moved to the front.

No page copy was rewritten: a core update is running.

## 5. Getting the rest indexed

- **Buyer pages:** owner clicks Request indexing, in the order in `REQUEST-INDEXING.md`.
- **8 docs pages:** each has 37 or more links in; Google has not spent the crawl. Request the two useful ones; leave the rest.
- **18 festival pages:** they share one template, and Google skipped most of them. Pushing them is the wrong move. Recommendation: merge into the hub or noindex on the 27 Dec review. Needs the owner's yes.

## 6. How to judge it

- 22 Dec: inspect the seven pages in section 1 again. Expected: user canonical present.
- Judge positions only a full week after the core update ends.
