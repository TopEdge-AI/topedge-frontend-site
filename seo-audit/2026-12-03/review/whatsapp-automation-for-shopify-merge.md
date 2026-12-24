Approved: Moksh Patel (owner), 24 December 2026, in chat, as one approval for all 54 rows of the sign-off queue. Recorded by Claude on the owner's instruction.

# Sign-off: Day 16 (3 Dec 2026)

Owner: write "Reviewed <name> <date>" on the first line after reading this and the live pages.

## 1. /blog/shopify-whatsapp-automation-what-to-automate-first: merged, 301 to the pillar

- Owner chose "301 into the pillar" in chat on 3 Dec 2026.
- Evidence (Search Console, India, 3 Nov to 30 Nov 2026, read 3 Dec): the post's only queries were "shopify whatsapp automation" 14 @ 33.7, "whatsapp automation for shopify" 2 @ 56, "whatsapp automation shopify" 1 @ 15; 0 clicks. The pillar had "shopify whatsapp automation" 30 @ 10.8 plus section links at 5 to 9.8.
- `public/_redirects`: `/blog/shopify-whatsapp-automation-what-to-automate-first` (and the trailing-slash form) 301 to `/blog/whatsapp-automation-for-shopify`.
- Post data removed from `src/data/blogPosts.ts`; slug removed from BLOG_SLUGS and the IndexNow list; both cover files deleted. Sitemap, llms files, partner destinations and content dates regenerate at build.
- Internal links repointed to `/blog/whatsapp-automation-for-shopify#what-to-automate-in-the-order-that-pays`: cart recovery post (one link repointed, one duplicate removed from a related list), checklist post, what-is-ecommerce-automation post, the Q4 post with "Order of operations", and seoTopics (unused, kept in step). The /features/flow-builder related link still points at the old URL and takes one 301 hop: editing productPages.ts re-dates every feature page in the sitemap (generate-content-dates.mjs), which would look like a fake freshness signal for a one-link change. Repoint it on the next day a feature page has a real content change.

## 2. /blog/whatsapp-automation-for-shopify (pillar): what changed

Title, description and H1 unchanged.
- Title: Shopify WhatsApp Automation: India Guide (2027)
- Description: Shopify WhatsApp automation in India: what to automate first, the rupee cost per order, and what Shopify Messaging’s new WhatsApp does not cover.
- `updated` moved 20 Nov to 3 Dec 2026 (two new sections and a new FAQ: a real content change).

New H3 under "What to automate, in the order that pays": **What not to automate first**
- Discount blasts to cold lists, AI without catalogue and order data, multi-branch flows before a three-step cart sequence works.
- "Blocks and reports count against the same number that sends your order updates and COD checks." (Same claim the page already made in section 8; no new number.)

New H3 under "Setting it up, step by step": **Your first 30 days of Shopify WhatsApp automation**
- Days 1 to 7, 8 to 14, 15 to 21, 22 to 30 (carried over from the merged post).
- "A template that is still pending cannot be sent." (Meta sends only approved templates.)

New FAQ (8 in total now): **What should I automate first on Shopify WhatsApp?** Answer opens with the direct answer, 60 words, no numbers.

Untraced numbers added: none. No competitor facts added.

## 3. Cover alt text shortened to 125 characters or fewer (Track D, L9)

No change to what each alt says the image shows; words cut only. Posts: shopify-automation-checklist-whatsapp-cart-recovery, best-whatsapp-automation-tools-shopify-india (dropped "4.8 out of 5"), how-to-reduce-rto-with-whatsapp-cod-confirmation, zoko-alternative-shopify-india, whatsapp-business-api-pricing-india, whatsapp-automation-for-shopify, organic-vs-paid-ecommerce-marketing-2026, cod-rto-benchmark-india-2026, organic-ecommerce-leads-short-form-video, trending-products-to-sell-online-india-2026, wati-pricing-india (dropped "audited"), rto-meaning-ecommerce, best-shipping-aggregators-logistics-tools-india (dropped "10 best"), best-shopify-development-companies-india.

Not touched: /blog/best-whatsapp-apps-for-shopify cover alt (135 characters). Touching that post means re-reading Getgabs's prices first; left for the next day that post is edited.

## 4. Image dimensions (Track D, L9)

- Festival scene images (`FestivalImage.tsx`, 25 SVGs, all 320 by 180): width and height attributes added. CSS already sizes the box (100% by 100%, object-fit cover), so nothing moves.
- /partners logo strip: each PNG's own width and height added; partners.css keeps height 30 px and width auto.
- Not changed: the proof wall logos (home, /pricing, /customers; CSS uses max-height only, and home is frozen) and the static landing pages (/whatsapp-app-for-shopify is about 10 bytes under its 102,400-byte budget).
