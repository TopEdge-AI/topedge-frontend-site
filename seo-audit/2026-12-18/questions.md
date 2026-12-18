# Day 31 (18 Dec 2026): question research and page gates

Data: Search Console query x page, India and all countries, 18 Nov to 15 Dec 2026 (28 full days), at least 3 impressions: 567 rows, saved as gsc/query-page-28d.json. Google searches by hand in the built-in browser: 4 of 5 used, one at a time.

## Four patterns (DAILY-PROMPT 5.16)

| Pattern | All rows | All impr | All clicks | Buyer rows | Buyer impr | Buyer clicks |
|---|---|---|---|---|---|---|
| Questions | 64 | 655 | 1 | 21 | 271 | 1 |
| Comparing | 163 | 4,695 | 12 | 79 | 3,945 | 10 |
| Buying | 75 | 982 | 7 | 63 | 898 | 7 |
| Long (6+ words) | 42 | 509 | 0 | 30 | 399 | 0 |

Top buyer questions (impressions @ position):
- how to automate whatsapp abandoned cart reminders on shopify without getting banned: 88 @ 2.8 (Fix row 38, 25 Dec)
- what is gokwik: 64 @ 1.6
- evaluate the cloud telephony company gallabox on pricing & plans: 40 @ 7.1
- research shopify flow templates for cod to prepaid india: 33 @ 3.2
- best chatbot for shopify store in india that works on both whatsapp and website: 29 @ 2.9
- research best single whatsapp cod confirmation template shopify india: 28 @ 1.7

Several "research ..." and "evaluate ..." rows read like AI-agent or tool queries, not people. Noted, not acted on.

## Fix page: /blog/best-whatsapp-apps-for-shopify
- Queries: "best whatsapp commerce tools for shopify stores" 39 @ 12.4, "best whatsapp app for shopify" 21 @ 30.7, "best shopify whatsapp app" 6 @ 11.
- Search 3 of 5, "best whatsapp app for shopify" (India): AI Overview names Meta, Kanal, Zoko, WhatFlow, Chaty and SuperLemon. topedgeai.com is not cited. Page 1: chatmitra, kachingappz, whatflow blogs (audited in page-audits/.../before).
- Core update (December 2026) still rolling out, so no title, slug or list change: facts re-read and the owner's #1 rule applied.

## New row gate
1. ecommerce-sale-calendar-india-2027: FAILED. Search 1 of 5: People also ask were shopper questions ("Are 2027 calendars available for sale?", trading days); related searches were Flipkart and Myntra sale dates; 0 GSC impressions; page 1 nine near-identical calendars. Marked Skipped in the blog-engine calendar.
2. Repeat customers row: PASSED. Search 2 of 5, "how to increase repeat customers shopify" (India): People also ask "How to increase repeat customers?", "What is a good repeat customer rate?", "How to make customers repeat orders?", "How to retain repeat customers?"; related "how to increase repeat customers shopify 2022"; small sites on page 1; no AI Overview. 0 GSC rows (new topic for us). Search 4 of 5 reopened it for the rival URLs.
   - Slug taken from the query: /blog/how-to-increase-repeat-customers-shopify (calendar said increase-repeat-purchase-shopify-whatsapp).

## FAQ bank for the new post (source)
1. How do I increase repeat customers on Shopify? (PAA)
2. What is a good repeat customer rate for a Shopify store? (PAA)
3. How do I see repeat customers in Shopify? (PAA "How to retain repeat customers?" plus Shopify Help reports page)
4. Should I give a discount to bring customers back? (sales objection)
5. How much does a WhatsApp win-back message cost in India? (buying pattern, our rate data)
6. Is WhatsApp or email better for repeat purchases in India? (cluster: ecommerce-automation-whatsapp-vs-email-india)
7. Do I need consent to send repeat purchase messages on WhatsApp? (sales objection; opt-in cluster)

## AI answer check
- "best whatsapp app for shopify": AI Overview present, we are not cited (above).
- "how to increase repeat customers shopify": no AI Overview shown on 18 Dec.
