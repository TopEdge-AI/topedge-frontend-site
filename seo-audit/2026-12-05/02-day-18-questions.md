# Day 18 question research, 5 December 2026

Source for every row: Google Search Console through the OpenSEO connector (free, no credits),
3 months to 2 December 2026, all countries unless marked. India volumes from one
`get_keyword_metrics` call (locationCode 2356, languageCode en, 5 December 2026).

## 1. /blog/whatsapp-abandoned-cart-recovery-shopify

| Query | Impr. | Position | What I did |
|---|---|---|---|
| how to automate whatsapp abandoned cart reminders on shopify without getting banned. | **61** | **5.4** | H2 renamed to these exact words, with a one-line answer and Meta's pause ladder under it |
| whatsapp cart recovery | 37 | 63.9 | no change, the page already owns it |
| whatsapp abandoned cart recovery | 30 | 35.5 | no change |
| whatsapp abandoned cart | 17 | 54.6 | no change |
| whatsapp abandoned cart recovery shopify india | 14 | 7.9 | no change |
| at what combination of abandoned-checkout volume, aov and margin does ai cart recovery usually become worth the money… | 2 | 8.0 | **Track F row 20 assigns this to /tools/cart-recovery-calculator, but it lands here.** Left for its own day, noted |
| our abandoned checkouts run 200 in january and 900 in november. which ai cart recovery plans flex up in q4… | 1 | 10 | Track F row 28. Answered on the cart-app post, where the pricing H2 now lives |

India volumes measured today: **whatsapp message limit per day 170** (KD 52),
**whatsapp business account banned 70** (KD 55). Both became H3s inside the new H2.
The other 14 keywords in the call returned no volume, which is why this section is an
AEO play and not a volume play.

## 2. /blog/best-whatsapp-apps-for-shopify

| Query | Impr. | Position | Clicks |
|---|---|---|---|
| best whatsapp commerce tools for shopify stores | **85** | 35.6 | 0 |
| best whatsapp app for shopify | 82 | 22.9 | **7** |
| top shopify support apps with whatsapp | 15 | 9.3 | 0 |
| best shopify whatsapp app | 9 | 10.6 | 0 |
| recommend a whatsapp messaging platform that integrates with shopify | 6 | 21 | 0 |
| leading whatsapp bot providers for e-commerce? (two long persona prompts) | 4 | 6.0 and 10 | 0 |
| best whatsapp marketing tools for e-commerce and direct-to-consumer brands | 3 | 5.7 | 0 |

India volume today: best whatsapp app for shopify **30**. "best whatsapp commerce tools for
shopify stores" has no measured volume, so its 85 impressions are AI Mode and long-tail.

**Cannibalisation found.** Two of these split across pages:

| Query | Owner post | Other page |
|---|---|---|
| best whatsapp commerce tools for shopify stores | 85 at **35.6** | pillar, 12 at **22.3** |
| best whatsapp app for shopify (India, 28 days) | 35 at **30.1**, 0 clicks | pillar, 11 at **20.9**, 1 click |

The non-owner outranks the owner on both. A third page,
/blog/best-whatsapp-automation-tools-shopify-india, carried an FAQ with the exact phrase "best
WhatsApp commerce tools for Shopify stores in India"; that is now reworded and links to the owner.
I did not weaken the pillar, which earns the click today.

## 3. /blog/best-shopify-app-for-abandoned-cart-recovery-india

| Query | Impr. | Position |
|---|---|---|
| best shopify abandoned cart app | 16 | 33.3 (1 click) |
| top store builders with abandoned cart recovery | 11 | 21.7 |
| what is the best app for abandoned cart flow marketing automation? | 7 | 6.4 |
| shopify abandoned cart app comparison | 5 | 10 |
| best shopify apps for abandoned cart recovery with email and sms | 3 | 8.7 |
| **how much do cart abandonment tools cost for mid-size retailers?** | 3 | **1.0** |
| leading ai solutions for abandoned cart recovery. | 1 | 1.0 |

The Day 18 Track F row is the "how much do cart abandonment tools cost" line. It already sits at
position 1.0 on 3 impressions, so the job was to deserve it with a real pricing-model answer
rather than to win a new position.

## 4. /shopify-whatsapp-order-notifications

One query in 3 months: "delitech mobile apps", 2 impressions at 17. The page has effectively no
Search Console presence.

The Track F row 17 question,
`which whatsapp business api provider works best with shopify order notifications for indian
stores`, has 15 impressions in 3 months and **none of them are on this page**:

| Page | Impr. | Position |
|---|---|---|
| /blog/interakt-pricing-india | 6 | 7.8 |
| /blog/zoko-alternative-shopify-india | 3 | 8 |
| /blog/aisensy-pricing-india | 2 | 11 |
| /blog/best-whatsapp-apps-for-shopify | 1 | 4 |
| /blog/best-whatsapp-automation-tools-shopify-india | 1 | 8 |
| /blog/wati-pricing-india | 1 | 10 |
| /blog/bitespeed-alternative-shopify-india | 1 | 14 |

So Google reads it as a comparison question and answers it with our pricing posts. The plan's
owner-page assignment was a judgement, not an observation.

## 5. AI answer check (DAILY-PROMPT 6.5), 5 December 2026

Query: `how to automate whatsapp abandoned cart reminders on shopify without getting banned`,
Google India (gl=in), built-in browser, one read.

**topedgeai.com is cited, and it is the first citation chip on the AI Overview.** The first source
card is our cart recovery post, dated 31 August 2026. Our organic result's snippet is the FAQ
answer itself: "How do I automate WhatsApp abandoned cart reminders on Shopify without getting
banned? Message only shoppers who opted in, use Meta-approved…"

Other sources the AI Overview cites: Getgabs, usewhapi.com, Chatfuel (YouTube), YCloud, BotSailor.
Page-1 organic also holds usezentalk.com, assistro.co and vendragrowth.com, the last of which has
an exact-match title for the question.

What the AI Overview claims that our page did not previously cover: the opt-in checkbox at
checkout, the marketing-vs-utility category point, the opt-out quick reply, the 30 to 60 minute
first-message delay, and capping at 1 to 2 messages. Our page covered opt-in, category, caps and
suppression; it did **not** state what Meta actually does on a low-quality template. That gap is
what the new pause ladder fills.

One read is not a trend. Judge over the 30 days, per Track F rule 4.

## 6. Generative AI features report

Opened in Search Console (Google is signed in again, unlike 4 December). The report page loaded
but its chart stayed on "Loading…" and the totals shown were the whole-Search totals (52,100
impressions, 379 clicks, 0.7% CTR, position 10.9, 3 months), not the AI-features split. **No new
AI-features number today.** The 2 December reading of 6,310 impressions and 45 clicks stands.
