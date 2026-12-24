# Writing and impressions audit, 24 December 2026

Owner's questions: how good is our writing and the blog skill, why are impressions not growing (AI and normal), and how do we stay safe with Google?

Sources: Search Console through OpenSEO (free calls, web search and generative AI report, 8 Nov to 22 Dec), the build of commit 2332b5c, `people-first-audit.mjs`, `writing-check.py`, `git log`. Ahrefs was signed out, so nothing here comes from Ahrefs. Page and date rows are a 3,000-row export, about 95% of the week totals.

## 1. Impressions

| Week | Web impressions / clicks | AI impressions / clicks |
|---|---|---|
| 15 to 21 Nov | 5,451 / 43 | 1,746 / 14 |
| 1 to 7 Dec | 9,609 / 50 | 2,735 / 13 |
| 8 to 14 Dec | 7,332 / 70 | 2,450 / 17 |
| 15 to 21 Dec | 5,619 / 47 | 1,322 / 9 |

Buyer pages only (page rows), 15 to 21 Nov against 15 to 21 Dec: impressions 3,095 to 2,306 (-25%), clicks 32 to 26. Without the Zoko and Kanal alternative posts: 2,072 to 2,227 (+7%), clicks 28 to 26. Without the GoKwik pricing post too (new in December): 2,072 to 1,729 (-17%), clicks 28 to 18.
Read it as: one new pricing post is carrying the buyer total, and the older posts are weaker. The final reading is 29 December.

| Page | What happened | Likely cause | What to do |
|---|---|---|---|
| /blog/zoko-alternative-shopify-india | 899 to 77 impressions a week | "zoko alternative" 1,340 impressions (15 to 28 Nov) to 160 (13 to 22 Dec) while position went from 12.2 to 9.2, 0 clicks both times. Fewer searches counted, not a worse rank | No rewrite. Facts only |
| /blog/kanal-whatsapp-alternative-shopify | 401 (8 to 14 Nov) to 2 | Fell on 17 Nov, inside the November core update, at position 2 to 3 with 3 clicks in two weeks | Watch. No rewrite for this query |
| /blog/aisensy-pricing-india | 299 to 78; position 5.9 to 9.0 | "aisensy pricing" 9.4 to 25.6. Fall starts 11 to 13 Dec; our edit was 15 Dec; the December core update ran 24 Nov to 18 Dec | Real loss. Judge 29 Dec, then Fix |
| /blog/interakt-pricing-india | 165 to 34; position 5.7 to 16.6 | Fall starts 11 Dec; our edit was 17 Dec; same update | Real loss, small numbers. Row 52 |
| /blog/gokwik-pricing-india | 0 to 498; position 5.8; 8 clicks | New post answering prices rivals hide | The model to copy: a real bill nobody else shows |
| /blog/best-cod-app-for-shopify-india, /blog/bitespeed-pricing-india, /blog/gallabox-pricing-india | New, positions 6 to 8 | | Leave alone until their 14 days are up |

AI impressions, 24 Nov to 21 Dec: about 61% came from off-target posts, the shipping aggregator post alone 42%. Against November the loss is on Zoko, AiSensy pricing, Interakt pricing and Kanal.

November baseline: 15 to 21 Nov is inside the November core update (10 to 24 Nov), so no quiet week exists to compare with.

## 2. How good is the writing?

| Check | Result | Reading |
|---|---|---|
| Hidden characters, 52 posts | 0 | Nothing to clean |
| Em dashes | 0 | Rule holds |
| Stock AI phrasing (skill's density tier) | 52 low, 0 medium, 0 high | Wording is not the weak point |
| Sentence rhythm (variation 0.62 to 1.01) | Varied | Good |
| Habit sentences to re-read | 22 posts, 1 to 4 each, 32 in all | Fix on each page's next slot |
| Posts with no picture or video in the article | 37 of 52 | Weakest point on the page |
| Passages repeated on other pages | /blog/cod-rto-benchmark-india-2026 19%; the rest 11% or less | Fix in row 39 |
| Posts with no dated reading | 11, mostly off-target or how-to posts | Add where a fact needs a date |
| Founder sign-off | 0 of 54 rows signed | Weakest point overall |

These are tool counts, not a Google score.

## 3. The blog skill, before and after today

Strong before: page design, truth rules, overlap stop, topic boundary, answer-first writing, sources.
Missing before, added in Phase 9 (v6): editing step with named skills, copycat test, daily Google watch, the truth about watermarks, reading results after publishing, picture rule. Fixed: a stale sign-off line.
Still true: about 1,400 lines are an old one-time audit brief that repeats Phases 5 and 6. It stays because the owner asked never to shorten the skill; Phases 1 to 9 win over it.

## 4. Order of work this points to

1. Sign the Tier 1 review rows (owner). New posts are blocked until 3 or fewer wait.
2. First App Store reviews and links to buyer pages (owner): short searches such as "best whatsapp app for shopify" (33.9) and "bitespeed alternative" (20.1) are not won by rewriting.
3. From 26 Dec, one Fix a day in plan order, adding one real screen or our own chart to each buyer post that has none. By impressions, the first posts without one: GoKwik pricing, Zoko alternative, AiSensy pricing, WhatsApp API pricing, best COD app (after 30 Dec), cart recovery, Interakt pricing, Bitespeed alternative, WATI pricing.
4. Next new posts copy the GoKwik pattern: a buyer's price question where rivals hide the answer.
