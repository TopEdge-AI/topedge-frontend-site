# Search Console question queries and AI-feature visibility (read 2 Dec 2026)

Read in the built-in browser, read only. Property sc-domain:topedgeai.com, last 3 months (30 Aug to 29 Nov 2026), all countries.

## How to re-run (the daily prompt uses this)

Performance > Search results > + Add filter > Query > Custom (regex) > Matches regex:

```
^(how|why|what|which|when|where|who|is|are|can|does|do|should|will)\b|\?
```

Direct URL (3 months):
https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Atopedgeai.com&num_of_months=3&query=~%5E(how%7Cwhy%7Cwhat%7Cwhich%7Cwhen%7Cwhere%7Cwho%7Cis%7Care%7Ccan%7Cdoes%7Cdo%7Cshould%7Cwill)%5Cb%7C%5C%3F

Second regex for long AI-style prompts (8 words or more): `^(\S+\s+){7,}\S+`
AI-feature report: Performance > Generative AI features (beta): https://search.google.com/search-console/performance/search-analytics/ai?resource_id=sc-domain%3Atopedgeai.com&num_of_months=3

## Totals (Verified)

- Question-regex queries: **160 queries, 433 impressions, 0 clicks, average position 6.3.**
- Generative AI features (AI Overviews and AI Mode): **6,310 impressions, 45 clicks, CTR 0.7%** over the same 3 months.
- Many question queries are long conversational prompts (AI Mode style), for example "which whatsapp business api provider works best with shopify order notifications for indian stores" and prompts that start with a persona ("about me: business owner ... question: leading whatsapp bot providers for e-commerce?"). Our pages already surface for them at positions 1 to 10.

## Top pages in Generative AI features (3 months, Verified)

| Page | AI clicks | AI impressions |
|---|---|---|
| /blog/best-shipping-aggregators-logistics-tools-india | 10 | 1,385 |
| /about | 8 | 203 |
| / | 4 | 501 |
| /blog/add-whatsapp-chat-button-shopify | 3 | 60 |
| /blog/profitable-ecommerce-business-india | 2 | 756 |
| /blog/interakt-pricing-india | 2 | 238 |
| /features | 2 | 13 |
| /blog/aisensy-pricing-india | 1 | 272 |
| /blog/rto-meaning-ecommerce | 1 | 145 |
| /blog/whatsapp-automation-for-shopify | 1 | 70 |

## ICP question clusters (impressions @ average position, 3 months)

Noise removed: restaurant, spa, food and cinema questions (other businesses' listings on our domain, per PLAN-AND-LOG section 1), and Shopify SEO-expert questions (link-partner posts, not buyers).

### A. WhatsApp cart recovery and automation (buyers; our core)
| Question | Impr. @ pos. |
|---|---|
| how to automate whatsapp abandoned cart reminders on shopify without getting banned. | 52 @ 5.5 |
| which whatsapp business api provider works best with shopify order notifications for indian stores | 10 @ 7.1 |
| what is the best app for abandoned cart flow marketing automation? | 7 @ 6.4 |
| how much do cart abandonment tools cost for mid-size retailers? | 3 @ 1.0 |
| does myoperator or interakt offer better pricing and value for a growing indian business? | 3 @ 4.3 |
| leading whatsapp bot providers for e-commerce? (persona prompts) | 3 @ 6.0, 1 @ 10 |
| how to recover abandoned carts on whatsapp d2c | 3 @ 17.3 |
| which whatsapp abandoned cart recovery app for shopify is the best? | 2 @ 5.0 |
| at what combination of abandoned-checkout volume, aov and margin does ai cart recovery usually become worth the money compared with just running email/sms? | 2 @ 8.0 |
| our abandoned checkouts run 200 in january and 900 in november. which ai cart recovery plans flex up in q4 and back down, and do unused leads roll over? | 2 @ 10.0 |
| what types of whatsapp automation tools help online stores answer product questions and recover abandoned checkouts? | 2 @ 24.0 |
| how are cart recovery apps priced for shopify stores, including per-shopper or revenue-based fees? | 1 @ 11.0 |
| how is pricing structured for per-contact bands used in cart recovery campaigns? | 1 @ 1.0 |
| which chat sales platforms actually help recover abandoned carts? free | 1 @ 1.0 |
| which companies help reduce cart abandonment for shopify stores in india? | 1 @ 1.0 |
| which checkout app can help reduce abandoned carts for indian customers? | 1 @ 1.0 |
| we want ai to filter spam, answer simple whatsapp questions, and route complex requests to the right department. is there a centralized inbox solution for that? | 1 @ 1.0 |
| when a salesperson leaves, whatsapp chats get lost: which tool keeps chats in one place and reassigns them? | 1 @ 11.0 |
| we need whatsapp ai to answer product questions, check stock, and identify vip buyers for human follow-up. can one platform do all this? | 1 @ 10.0 |
| which whatsapp automation platform handles high message volume for growing businesses | 1 @ 9.0 |
| how to add custom code snippets (like a whatsapp chat widget) to a shopify theme? | 6 @ 1.0 |

### B. COD, RTO and prepaid (buyers)
| Question | Impr. @ pos. |
|---|---|
| what is rto in ecommerce | 12 @ 15.2 (trap list: "rto meaning" class; owner /blog/rto-meaning-ecommerce exists) |
| how to convert cod orders to prepaid india d2c | 5 @ 10.8 |
| how to reduce rto in ecommerce india without removing cod | 2 @ 15.5 |
| which courier partners are best at reducing rto on cod orders? | 1 @ 1.0 |

### C. Ecommerce profitability and ads (ICP founders, not tool buyers)
| Question | Impr. @ pos. |
|---|---|
| is ecommerce business profitable in india | 55 @ 6.5 |
| is e commerce business profitable in india | 26 @ 6.7 |
| are ecommerce sites profitable in india | 11 @ 10.8 |
| is ecommerce advertising profitable in india | 9 @ 9.9 (answered by the new /blog/facebook-ads-cost-india-by-category) |
| what is a good profit margin for ecommerce | 1 @ 9.0 |

### D. Shipping and courier choice (ICP founders, not our product)
About 40 long questions, mostly at position 1 to 3, all on /blog/best-shipping-aggregators-logistics-tools-india ("which courier is best for a seller doing 200 to 300 orders a month?", "what are the best alternatives to shiprocket for a d2c brand?", "which shipping partner has the simplest dashboard for someone who is not technical?" 13 @ 1.0). Decision: answer them inside the existing post (no new shipping pages); the post's closing card now routes these readers to COD confirmation, not a signup they misread.
