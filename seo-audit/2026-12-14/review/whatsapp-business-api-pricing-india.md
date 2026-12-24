Approved: Moksh Patel (owner), 24 December 2026, in chat, as one approval for all 54 rows of the sign-off queue. Recorded by Claude on the owner's instruction.

# Review: /blog/whatsapp-business-api-pricing-india (Day 27, 14 Dec 2026)

Type: Fix (rewrite of the pricing sections, date moved). Build: build-2.log exit 0.

- Title: WhatsApp Business API Pricing in India (2027) | TopEdge AI (unchanged)
- Description (149): WhatsApp Business API pricing in India: Meta charges ₹0.8631 a marketing and ₹0.115 a utility message, unchanged on 1 Jan 2027. 5 resellers compared.
- H1: WhatsApp Business API Pricing in India (2027) (unchanged, one H1)
- Alt (changed images: none): existing alts are factual; cover alt names ₹0.8631.
- FAQ questions (8, schema equals visible): How much does a WhatsApp message cost in India? / How much do 1,000 WhatsApp messages cost in India? / Is the WhatsApp Business API free in India? / Does the WhatsApp Business app have an API? / How can I send 5,000 WhatsApp messages at once? / Are WhatsApp service replies still free in India? / Why does a prepaid discount make a COD confirmation cost 7.5x more? / Do I pay Meta directly or through my WhatsApp app?

## Gates
1. Buyer: Pass. "whatsapp business api pricing india" is asked by founders costing a WhatsApp tool (GSC: 12 impr @ 32.4; "whatsapp api pricing" 17 @ 37.4).
2. One owner: Pass. /pricing/meta-rates is the calculator (tool intent); this post owns the pricing question and links the calculator in the direct answer. Checked in gap.md (GSC query+page).
3. Only us: Pass. Rates read today on 6 publishers, our own rupee month (₹10,241 vs Gallabox ₹11,778.20) shown in full.
4. First-hand on rival pages: Pass. Each reseller rate is linked with its reading date; Meta direct is the floor, and the page says where resellers add value is outside the rate.
5. Disclosure: Fail on first build, fixed. Added in the intro: "We make TopEdge AI, one of the apps in the tables below; it passes Meta's rate through with no markup, so read our row with that in mind." Pass after build-2.
6. Finished answer: Pass. Direct answer box gives both rates, the date checked and the 1 Jan 2027 status, plus the calculator link.
7. True and sourced: Pass. fact-check: 197 traced, 2 catalog, 83 untraced (75 before); the 8 new are our sums below. Description and FAQ figures traced to metaPricing.
8. Honest date: Pass. updated 2026-12-14 for a real content change (2027 section, new provider, re-read rates). Visible "Updated 14 Dec 2026" = schema dateModified 2026-12-14.
9. Not scaled: Pass. dup_pct 12.8% (most overlap /pricing/meta-rates); people-first 0 flags before and after.
10. Next step: Pass. /pricing/meta-rates calculator link and signup links; signup_click tracked in collectors.ts and static-entry.ts.

Result: all ten Pass after the disclosure fix.

## Competitor facts (source, date read)
- Meta INR: ₹0.8631 marketing, ₹0.1150 utility/auth/service, no INR change 1 Jan 2027; USD India $0.0118 → $0.009 (marketing), $0.0014 → $0.0012 (others). developers.facebook.com pricing + rate-card sheets, read 12 Dec 2026, re-read 14 Dec.
- WhatsApp platform pricing page: free entry point 72 hours. whatsappbusiness.com, read 14 Dec 2026.
- AiSensy ₹1.09 / ₹0.145, Basic ₹1,500: aisensy.com/pricing, 14 Dec.
- Interakt Starter 0.970/0.160/0.129, Growth 0.958/0.150/0.128, Advanced 0.949/0.140/0.127: interakt rate table, 14 Dec.
- WATI rate-card PDFs Last-Modified 1 Oct 2026 (India rates read 13 Dec): 14 Dec header check.
- Dondy $0.01888: 14 Dec.
- Gallabox ₹0.9926 / ₹0.1323, no India change for Jan 2027: docs.gallabox.com rate card, 14 Dec.

## Untraced numbers (our sums)
- ₹993 = 1,000 × ₹0.9926; ₹132 = 1,000 × ₹0.1323 (utility and service columns)
- +15% = 0.9926 / 0.8631 − 1 = 15.0%
- ₹9,926 = 10,000 × 0.9926; ₹1,323 = 10,000 × 0.1323; ₹529 = 4,000 × 0.1323 = 529.20
- +₹1,537 = 9,926 + 1,323 + 529.20 − 10,241 = 1,537.20
- ₹863 = 1,000 × ₹0.8631 (PAA answer)
- about 110% = 0.01888 / 0.009 − 1 = 109.8%; 60% = 0.01888 / 0.0118 − 1 = 60.0%

## Other checks run
- seo-diff vs live: description, one H2 date, words 3,872 → ~4,120. No title, canonical, robots or H1 change.
- content_quality.py: 95/100, filler 0, AI-pattern 0 (same as live; repetition flag pre-existing).
- JSON-LD: 4 blocks parse; BlogPosting, FAQPage, BreadcrumbList, Organization; no Product.
- Preview 1440 and 375: no horizontal overflow, 1 H1, console clean.
