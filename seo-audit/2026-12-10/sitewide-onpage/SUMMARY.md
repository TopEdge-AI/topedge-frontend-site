# Site-wide on-page audit against ranked rivals, 10 Dec 2026

Tool: seo-audit/tools/onpage-audit.mjs (the exploremayank.in free on-page SEO audit, run locally), each page against 3 rival URLs.
Rival URLs: the ranked pages recorded in each page's last audit (dates in seo-audit/<date>/page-audits/*/before/). Not re-read from a live SERP today: the 5-a-day Google search cap and 1 OpenSEO credit. Re-read them on each page's fix day.
Per-page reports: seo-audit/2026-12-10/sitewide-onpage/<slug>/onpage-audit.txt and .pdf.

| Page | Keyword tested | Ours | Best-ranked rival (comp 1) |
|---|---|---|---|
| zoko-alternative-shopify-india | zoko alternative | 98 | chatarmin.com 51 |
| aisensy-pricing-india | aisensy pricing | 98 | aisensy.com 62 |
| whatsapp-abandoned-cart-recovery-shopify | whatsapp abandoned cart recovery | 98 | abandonedcartrecovery.com 41 |
| whatsapp-business-api-pricing-india | whatsapp business api pricing | 98 | whatsappbusiness.com 55 |
| bitespeed-alternative-shopify-india | bitespeed alternative | 97 | quickreply.ai 58 |
| aisensy-alternative-shopify-india | aisensy alternative | 96 | whatchimp.com 56 |
| interakt-alternative-shopify-india | interakt alternative | 96 | softwares.com 38 |
| interakt-pricing-india | interakt pricing | 96 | gokwik.co 56 |
| wati-pricing-india | wati pricing | 96 | wabb.in 56 |
| whatsapp-automation-for-shopify | shopify whatsapp automation | 95 | zapify.pt 54 |
| cod-to-prepaid-whatsapp-shopify-india | cod to prepaid | 94 | bepragma.ai 50 |
| how-to-reduce-rto-with-whatsapp-cod-confirmation | how to reduce rto | 92 | chirai.dev 47 |
| best-shopify-app-for-abandoned-cart-recovery-india | best shopify abandoned cart app | 89 | wisepops.com 56 |
| best-whatsapp-apps-for-shopify | best whatsapp app for shopify | 87 | slashdot.org 38 |
| cod-rto-benchmark-india-2026 | rto rate india ecommerce | 83 | base.com 47 |

## What the findings mean

- Every page scores well above the rival that outranks it. **Our gap is not on-page setup.** The rivals win on age, domain authority and links (off-page), which this tool does not measure. Backlink data: not available today (Ahrefs signed out, no other backlink source connected).
- False alarms on every page: "not in sitemap" and "canonical points to another URL" come from the ?v= cache-buster on the tested URL. The clean URLs are in the sitemap with self-canonicals.
- Real gap, fixed today: the searched phrase missing from the first sentence on cod-to-prepaid, interakt-pricing and wati-pricing. how-to-reduce-rto and whatsapp-automation-for-shopify already open with natural forms of their queries, so left as they are.
- Not changed: best-whatsapp-apps-for-shopify (title locked by the owner); best-shopify-app-for-abandoned-cart-recovery-india (rewritten 5 Dec, 14-day rule; its title already carries the query words); cod-rto-benchmark-india-2026 (tested on an old keyword; its top Search Console query, "rto rate by product category india", is in its title; fix day is Day 39).

## Titles changed today (top Search Console query, 28 days)
- /blog/what-is-ecommerce-automation-shopify-whatsapp: "whatsapp ecommerce automation" 36 @ 18.7 → "What Is WhatsApp Ecommerce Automation on Shopify?"
- /blog/whatsapp-template-rejected-meta-shopify-fix: "whatsapp message template rejected" 8 @ 24.1 → "WhatsApp Message Template Rejected? Fix It on Shopify"
- /blog/gokwik-pricing-india: "gokwik charges" 20 @ 4.8 → "GoKwik Pricing and Charges (2027): Checkout, Engage"

## Titles still showing 2026 (change on each page's fix day or on 1 Jan, never by a year swap alone)
getgabs-alternative-shopify-whatsapp, dondy-alternative-shopify-india, wati-alternative-shopify-india (Day 26), updatrr-alternative-shopify-india, how-to-automate-ecommerce-store-india, plus three off-target posts.
