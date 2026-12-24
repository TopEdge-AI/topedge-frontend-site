Approved: Moksh Patel (owner), 24 December 2026, in chat, as one approval for all 54 rows of the sign-off queue. Recorded by Claude on the owner's instruction.

# Review: /pricing/meta-rates (Day 25, Fix), 12 Dec 2026

Live URL: https://topedgeai.com/pricing/meta-rates
Owner sign-off: see the first line of this file.

## What changed
- Title: "Meta WhatsApp Rates India 2026: ₹0.8631 & ₹0.115" → **"Meta WhatsApp Rates India & API Cost Calculator"** (47 characters, noSuffix).
- Description: → **"WhatsApp API cost calculator on Meta’s India rate card: ₹0.8631 a marketing and ₹0.115 a utility message, unchanged on 1 Jan 2027. See what a markup adds."** (154).
- H1: unchanged, "Meta bills you directly. We add ₹0." (the hero is frozen, DAILY-PROMPT 7.11).
- New H2 + yellow answer box: "How much does the WhatsApp API cost per message in India?"
- Calculator moved from the fourth section to the first; head now "WhatsApp API cost calculator for India"; new H3 "What 10,000 WhatsApp messages cost" with three worked sums; honest limit (India only, Zoho's tool for other countries).
- New H2 "What changes on 1 January 2027" (three bullets).
- Dondy row: "($0.009 from 1 Jan 2027)". Source footnote dates moved to 12 Dec 2026; INR deadline sentence moved from the footnote to the 2027 section.
- Schema: WebPage name and Article headline "Meta WhatsApp rates for India and a WhatsApp API cost calculator"; dateModified now the page's own date (new `metaRates` content date; before, the schema followed /pricing and the sitemap followed the feature pages).
- Alt text: no image added or changed. FAQ: none added (the two PAA questions are answered in the box and the sums).

## Ten gates
1. **Buyer: Pass.** A Shopify D2C founder budgets WhatsApp before choosing a platform; the page sits on our pricing path. PAA and "People also search for" on the India SERP read today ask exactly this.
2. **One owner: Pass.** Search Console page breakdown (28 days): Meta-rate queries go 9 to this page and 7 to /blog/whatsapp-business-api-pricing-india; "WhatsApp API pricing/cost" queries go 77 to that post and 0 here. The new title avoids "WhatsApp API pricing" so the post keeps that query (Day 27). No page of ours targets "WhatsApp API cost calculator" (repo search: the only calculator embedding is the same widget inside that post, which is the same tool, not a competing page).
3. **Only us: Pass.** Meta's INR and USD sheets effective 1 Jan 2027, opened and read today (no rival on page 1 mentions the 2027 sheets); our rupee sums for 10,000 messages shown in full; AiSensy and Dondy per-message prices read today, set against Meta's card.
4. **First-hand on rival pages: n/a** (not a best / alternative / vs page). Where another tool is better is still stated: Zoho's calculator covers every market, ours India only.
5. **Disclosure: Pass.** Our own pricing page; the ₹0 claim is ours and labelled as TopEdge AI throughout. No paid placement; the Zoho link is editorial, plain rel="noopener noreferrer".
6. **Finished answer: Pass.** Per-message cost, GST, free service tier and the 2027 status sit in the first section under the stats; the calculator follows.
7. **True and sourced: see fact-check below.**
8. **Honest date: Pass.** dateModified 2026-12-12 for a real main-content change (new sections, reordered calculator, re-read rates). No visible "Updated" label on this page; the footnote's reading dates match the schema day.
9. **Not scaled: Pass.** One page; the answer box and 2027 section are written for this page; the calculator fallback paragraph is unchanged and appears only here and inside the API pricing post (people-first check below).
10. **Next step: Pass.** Existing PricingSalesCta (trial, tracked) plus links to /pricing and the API pricing guide.

## Every number on the new text, with source and reading date
| Figure | Source | Read |
|---|---|---|
| ₹0.8631 marketing, ₹0.115 utility, authentication, service; 1,000 free service a month per number | metaPricing (INR list-rate sheet eff. 1 Oct 2026; INR sheet eff. 1 Jan 2027) | 12 Dec 2026 |
| 18% GST | existing page and calculator constant | catalog |
| $0.0118 → $0.009 marketing, $0.0014 → $0.0012 utility (India, USD) | metaUsdRateCard (USD sheets eff. 1 Oct 2026 and 1 Jan 2027) | 12 Dec 2026 |
| INR billing by 31 Dec 2026, non-INR not delivered from 1 Jan 2027 | metaPricing page text | 12 Dec 2026 |
| AiSensy ₹0.145 service; Dondy $0.01888 India | aisensyPricing (monthly view), dondyPricing | 12 Dec 2026 |
| 10,000 × ₹0.8631 = ₹8,631; × 1.18 = ₹10,184.58 | our sum | shown |
| 10,000 × ₹0.115 = ₹1,150; × 1.18 = ₹1,357 | our sum | shown |
| (10,000 − 1,000) × ₹0.115 = ₹1,035; × 1.18 = ₹1,221.30 | our sum | shown |
| Zoho calculator lists other markets; no markup | zohoWhatsappPricingCalculator (228 countries, no "markup" on the page) | 12 Dec 2026 |

## Competitor facts used for the brief (not printed on the page unless listed above)
Zoho SalesIQ calculator (745 words, no schema), GreenAds Global /whatsapp-api-pricing-2025 (1,650 words, rates ₹0.8631 / ₹0.1150, page dated 14 Oct 2026), PROleeds free calculator (393 words, updated 6 Dec 2026). On-page tool: ours 81, theirs 70, 76, 80. Google AI Overview cites Zoho, PROleeds, GreenAds, MyOperator; not us.

## Checks (filled after build)
- `npm run build:netlify` exit 0 (`build.log`), with PRERENDER_CHROMIUM_PATH and VITE_META_PIXEL_ID. Local-build trap: `public/te-track.js` and `public/partner-destinations.json` restored to HEAD; no landing page touched.
- Dist audit of /pricing/meta-rates: 1 H1, 1 canonical (self), 4 JSON-LD blocks parse, no Product type, 6 images all with alt, no bare brand, dateModified 2026-12-12 in every node. One em dash in the file: the pre-existing developer comment in index.html's head, not page copy.
- seo-diff: 1 page, the intended title, description and og:title change; H2 "Run it on your own volume" replaced by the calculator H2; 3 H2 and 1 H3 added; words 880 to 1,188.
- fact-check: 74 traced, 22 untraced, every untraced figure is arithmetic shown on the page and re-done by hand (new: ₹8,631, ₹10,184.58, ₹1,150, ₹1,357, ₹1,035, ₹1,221.30; existing: ₹10,241, ₹12,084, ₹460, ₹120, ₹9,102, ₹1.7733, 26.1%, 60%, 7.5x).
- people-first: before 0 flags (live HTML), after 0 flags.
- claude-seo content_quality.py: before 95/100, filler 0, AI-pattern 0, repetition 36; after 95/100, filler 0, AI-pattern 0, repetition 35. Same "repetitive" flag both times (the calculator's repeated rate strings), not new.
- Preview (topedge-dist, port 4190) at 1440 and 375: answer box, calculator (binds, `is-live`), sums, 2027 section render; no horizontal scroll at 375; console has no errors.

## Result
All ten gates Pass or n/a. Publish.

## Untouched on purpose
- H1 and hero sub-line (frozen). The H1 has none of the searched words; owner decides whether to change it.
- The calculator's own "60% above Meta's own $0.0118" line in `blogCalculators.ts`: true until 31 Dec 2026, shared with the API pricing post. Must change on or before 1 Jan 2027 when Meta's USD India marketing rate becomes $0.009 (Dondy would then be about 110% above it if its price holds). Logged as an owner item and for Day 27.
