# GEO / AEO audit, topedgeai.com, 2026-12-08 (read-only)

Method: curl of live URLs, plain HTTP, no JavaScript, no search engine queries, 0 WebSearch calls used. All 10 URLs returned 200 (none skipped). Scratch copies were kept outside the repo. Heuristic checklist only; no citation-rate or platform score is claimed.

## Measured and fine (no action)
- robots.txt: one shared group lists *, Googlebot, Bingbot, Applebot, Applebot-Extended, GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-SearchBot, Claude-User, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, GoogleOther, CCBot, Meta-ExternalAgent, Amazonbot, DuckAssistBot with `Allow: /`; Disallow only /admin/, /private/, /api/, /dev/. Search/retrieval bots allowed: OAI-SearchBot (ChatGPT Search), Claude-SearchBot, PerplexityBot, Googlebot, Bingbot. Training-only bots also allowed: GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended. A request to /blog/wati-pricing-india with the OAI-SearchBot, Claude-SearchBot, PerplexityBot, GPTBot and ClaudeBot user-agent strings each returned 200 and the same 169,928 bytes (no UA blocking at Netlify).
- llms.txt: 200, text/plain. Plan prices match the pricing page and the SoftwareApplication offers (Launch 1,999 / Growth 3,999 / Scale 6,499 monthly; 19,188 / 38,388 / 62,388 yearly; $19/$39/$65 Shopify; trial 20 orders and 200 sends, all present in /pricing text). Entity block (name, founders, address, phone, email) matches Organization JSON-LD. 178 of 178 internal URLs in the file returned 200 (one 404 was my regex catching a trailing full stop in "/partners."). /llms-full.txt is 200, 200,709 bytes. Treated as an agent convenience only, not a Google lever.
- Raw HTML without JS: all 10 pages are prerendered. Visible words after stripping script/style: / 841, /pricing 1,405, best-whatsapp-apps 6,218, abandoned-cart 6,892, wati 3,000, gokwik 2,969, zoko 3,383, compare/bitespeed 2,339, order-notifications 2,071, cod-confirmation 854. Each has one h1, a self-canonical and `index, follow, max-snippet:-1`.
- Organization JSON-LD is identical on /, /pricing, 5 blogs, compare, cod-confirmation: same @id, legalName, taxID, founders, address, contactPoint, 6 sameAs (LinkedIn, Instagram, YouTube, Shopify App Store, Trustpilot, Product Hunt). No aggregateRating anywhere (good: ratings are visible text only).
- Hidden text: no display:none content found that carries copy. The only `hidden` attributes are FAQ accordion panels (11 on /pricing, 4 on /features/cod-confirmation); the answers are in the DOM and in FAQPage JSON-LD. This is an ordinary accordion, not cloaking.
- Answer-first passages: /blog/wati-pricing-india opens with a 48-word direct answer; /blog/whatsapp-abandoned-cart-recovery-shopify opens "WhatsApp abandoned cart recovery on Shopify is a two- or three-step sequence of Meta-approved templates..." with a Baymard citation; blogs show author, publish date and Updated date. Question-form H2s exist on the blogs. No chunking advice is given.

## Findings

### 1. MEDIUM, /shopify-whatsapp-order-notifications (and /features/cod-confirmation): same entity @id, divergent definitions
Evidence (measured):
- Organization on this page: `{"@type":"Organization","@id":"https://topedgeai.com/#organization","name":"TopEdge AI","alternateName":["TopEdge","TopEdge Ai"],"url":...,"logo":{...}}`: no sameAs, legalName, taxID, founder, address or contactPoint. Every other page declares the full node under the same @id.
- SoftwareApplication here has no @id and offers `{"name":"Launch","price":1999,"priceCurrency":"INR"}` with no GST flag or billing period; the home/pricing node has @id `#software`, valueAddedTaxIncluded true and P1M billing.
- /features/cod-confirmation reuses `#software` but with `"featureList":["COD confirmation"]` and no offers, while / and /pricing use the same @id with the full feature list and offers.
Why it matters: parsers that merge by @id get two different descriptions of the same entity, and this page is the only one with no sameAs.
Fix: have the static order-notifications page emit the shared Organization and SoftwareApplication builder output (identical to /pricing), including @id `https://topedgeai.com/#software`. On /features/cod-confirmation either drop the SoftwareApplication or reference `{"@id":"https://topedgeai.com/#software"}` instead of redefining it.
Type: code change (schema only, no visible copy touched).

### 2. MEDIUM, /blog/gokwik-pricing-india: no visible Updated date
Evidence: byline line reads "9 min readSummarize this post withRead this first" with no "Updated" text, while /blog/wati-pricing-india reads "8 min read Updated 7 Dec 2026" and abandoned-cart reads "14 min read Updated 5 Dec 2026". The BlogPosting JSON-LD for GoKwik has dateModified 2026-12-07 and datePublished 2026-12-02. The first GoKwik answer line says "read 2 Dec 2026".
Fix: render the same "Updated <date>" element used on the sibling posts, sourced from dateModified (or from the date the figures were last checked if that is earlier; the visible date and schema date must agree).
Type: code change.

### 3. MEDIUM, /compare/bitespeed: schema names an author the page never shows
Evidence: Article JSON-LD has `author: Moksh Patel (Co-founder)`; the visible text has "Comparison · Updated 25 Nov 2026" but no author name anywhere (search for "Moksh", "By ", "Reviewed" returned nothing). The blog posts do show the author in the byline. dateModified equals datePublished (2026-11-25), 13 days old on a page whose competitor figures are "read 25 November 2026".
Fix: add a visible byline (author + "Updated 25 Nov 2026") to the compare template matching the Article author, and re-verify and re-date Bitespeed figures when next checked; do not change the date without re-reading Bitespeed's pages.
Type: code change for the byline; owner decision for re-verifying Bitespeed (owner/analyst must do the check).

### 4. LOW, Offer schema dates look build-generated
Evidence: SoftwareApplication offers on / and /pricing have `"priceValidUntil":"2027-12-08"` (today plus one year) and `"validFrom":"2026-11-25"`. The first suggests the value rolls forward on each build rather than being a pricing decision (inference from the match with today's date).
Fix: set priceValidUntil from a constant in the billing catalog that is changed only when prices are reviewed, or drop it (optional property).
Type: code change.

### 5. LOW, year labels disagree across the site
Evidence: titles and H1s use "2027" (e.g. "Best WhatsApp Apps for Shopify in 2027, Priced", "Wati Pricing India 2027"), while the /pricing mega-menu says "Best Shopify App for Abandoned Cart / The 2026 India shortlist, compared". Date today is 8 Dec 2026.
Fix: pick one convention and apply it in the nav link text and titles. Whether to keep "2027" ahead of the year is a judgment call.
Type: owner decision (nav copy is a component string; titles are post front matter).

### 6. INFO, training crawlers are allowed
Evidence: GPTBot, ClaudeBot, anthropic-ai, CCBot, Google-Extended, Applebot-Extended, Meta-ExternalAgent are in the `Allow: /` group. This does not affect Google Search/AI Overviews (Googlebot) or ChatGPT Search (OAI-SearchBot) either way.
Fix: none required. If the owner wants to opt out of model training, move only those user-agents to their own `Disallow: /` group and leave OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot in the allow group.
Type: owner decision.

### 7. INFO, trust figures are visible text only
Evidence: "4.2 on Trustpilot, from 6 reviews, read on 24 November 2026" and "5.0 on Product Hunt, from 8 reviews, read on 26 October 2026" on /, /pricing and /compare/bitespeed, with no aggregateRating markup.
Fix: keep it that way (self-serving review markup on the publisher's own product is not eligible for rich results). Re-read both figures when the date label is next refreshed; the labels are 14 and 43 days old.
Type: owner decision (someone has to re-read the live profiles).

## Not done
- No Search & Entity Grounding Check was run (0 WebSearch calls, by instruction); no brand-mention or off-site sameAs profile consistency was measured, only that the 6 sameAs URLs are declared identically on every page except the order-notifications page (finding 1). No paid assistant-visibility data was supplied, so no platform scores are given.
- Home, feature copy and hero sections untouched by any recommendation; no invented numbers proposed.
