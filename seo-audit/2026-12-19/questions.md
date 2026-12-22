# Day 32 (19 Dec 2026): question research and page gates

Data: Search Console query x page, all countries, 19 Nov to 16 Dec 2026, at least 3 impressions: 569 rows, saved as gsc/query-page-28d.json. Google searches by hand in the built-in browser (google.co.in, gl=in): **3 of 5 used**, one at a time.

## Four patterns (DAILY-PROMPT section 6)

| Pattern | All rows | All impr | All clicks | Buyer rows | Buyer impr | Buyer clicks |
|---|---|---|---|---|---|---|
| Questions | 66 | 686 | 1 | 17 | 266 | 1 |
| Comparing | 164 | 4,499 | 17 | 70 | 3,678 | 15 |
| Buying | 76 | 990 | 8 | 63 | 895 | 8 |
| Long (5+ words, buyer terms) | 42 | 505 | 0 | 30 | 394 | 0 |

No new buyer question since 18 Dec. Top buyer questions are unchanged and each already has its owner page and Fix day (cart "without getting banned" 87 @ 2.8 on Day 38; "what is gokwik" 76 @ 1.5 on gokwik-pricing, Day 41; COD to prepaid 9 @ 7.4 on Day 34).

## Fix page: /blog/whatsapp-template-rejected-meta-shopify-fix
- Page, 28 days: 257 impressions, position 18.5, 0 clicks. Visible queries: whatsapp message template rejected 3 @ 19.3; whatsapp template message rejected fix 2 @ 11; whatsapp template rejection reasons 2 @ 14; whatsapp message template rejection reasons 1 @ 16 (most impressions hidden).
- Search 1 of 5, "whatsapp template rejected" (India): no AI Overview. Page 1: AWS docs, brixus365 (22 Nov 2026), usetenashi (29 Oct 2026), spurnow (25 Dec 2025), Brevo help, Zoho, ChatMaxima (3 Dec 2026). topedgeai.com not on page 1. People also ask: How do I approve a WhatsApp template? / How long do WhatsApp templates take to approve? / How to fix WhatsApp file format not supported? / How to set a template in WhatsApp?
- Meta's template review page read 19 Dec: up to 24 hours; duplicate rule; special characters; Business Support Home path; appeals need a sample, decided within 24 hours.

## New page gate (calendar rows in order)
1. Row 33 shopify-warranty-registration: **FAILED (d, not owned).** /features/warranty already has the title "Shopify Warranty Registration on WhatsApp with OTP" and the phrase in its H1. GSC: "shopify warranty" 1 impression @ 40 in 3 months, on /features/warranty. No search spent.
2. Row 34 how-to-get-whatsapp-business-api-shopify: **FAILED (c, winnable).** Search 2 of 5: AI Overview names BSPs (AiSensy, Interakt, Infobip); positions 1 to 8 are developers.facebook.com, whatsappbusiness.com, Reddit, AiSensy, Infobip, Twilio, YouTube (Respond.io), Interakt. PAA: Can I get WhatsApp Business API for free? / Is WhatsApp Business API cost? / How do I send 10,000 messages in WhatsApp? / Is there a WhatsApp Business API available in India? 0 GSC rows for "how to get / apply".
3. Row 35 best-shopify-marketing-apps: **PASSED.** Search 3 of 5: (a) buyer, Shopify store owners choosing apps; (b) PAA "What are the top 10 Shopify apps?", "What are the most profitable Shopify apps?", "What are the top 10 marketing apps?"; related "best shopify marketing apps free", "best marketing app in india"; (c) small and mid sites on page 1: ecomm.design, ecommerce-gold, commercegurus, tinyseo, tcfecommerce, MoEngage; (d) 0 GSC rows for "marketing app" in 28 days. AI Overview names Shopify Messaging, Omnisend, Klaviyo, Judge.me, Loox, Junip, ReConvert, Rebuy, Recharge, Appstle, Plug In SEO; topedgeai.com not cited.
   - Slug taken from the query: /blog/best-shopify-marketing-apps (calendar said best-shopify-marketing-apps-india; "india" is not in the query).
   - Note: the SERP showed the owner's Google Ads summary, "C7 Shopify Ecosystem: PAUSED". Read only; nothing clicked.

## FAQ bank for the new post (source)
1. What is the best marketing app for a Shopify store in India? (related search "best marketing app in india")
2. Which Shopify marketing apps are free? (related search "best shopify marketing apps free")
3. Which marketing apps should a new Shopify store install first? (calendar brief, PAA "top 10 Shopify apps")
4. What is the best email marketing app for Shopify in India? (calendar brief; AI Overview leads with email)
5. Should an Indian Shopify store start with WhatsApp or email? (calendar brief)
