Approved: Moksh Patel (owner), 24 December 2026, in chat, as one approval for all 54 rows of the sign-off queue. Recorded by Claude on the owner's instruction.

# Review: /blog/add-whatsapp-chat-button-shopify (Day 29, Fix, 16 Dec 2026)

Working page. Search Console, 28 days (16 Nov to 13 Dec): 6 clicks, 269 impressions, position 8.9; 109 impressions in Google's AI features.
Last full week (6 to 12 Dec): 1 click, 58 impressions, position 7.2 (week before: 1 / 92 / 13.5). Position is improving, so small edits only.

- Title, H1, description, slug, images, alts and FAQs: unchanged.
- Visible Updated date: unchanged (15 Nov 2026). The edits add a section and re-read two app listings; the core method is unchanged.

## What changed
1. Disclosure line rewritten (SOP rule 13): the two free methods need nothing from us; TopEdge AI is one of the app options in Method 3.
2. New H3 "An “Order on WhatsApp” button on product pages": Custom Liquid block in Dawn's product section, a wa.me link with product.title, shop.url + product.url and url_encode. This is the case Google's AI Overview covers and the page did not ("Order on WhatsApp button Shopify" in People also search for).
3. Method 3 now names the two free chat-button apps Google's AI Overview cites (Chaty, SK: WhatsApp Chat Button) with plan and rating read today.
4. Footnote: dropped the "read 15 November" research-log phrasing; added Shopify's Liquid reference.

The query "how to add custom code snippets (like a whatsapp chat widget) to a shopify theme?" (8 impressions at 1.0) was already answered by Method 2 at position 1; no new section for it.

## Gates (small factual fix: 5, 7, 8)
5. Disclosure: Pass, first paragraph under the intro.
7. True and sourced: Pass. Chaty 4.9 from 340, free to 500 visitors a month; SK 4.8 from 86, free plan (App Store, 16 Dec). url_encode, shop.url, product.url: shopify.dev. wa.me with text encoded as + and %20 both render the same message: tested 16 Dec. All in sources.ts.
8. Honest date: Pass. Updated date not moved; listing readings dated in a footnote.

## Not changed, logged for after the core update
- Title candidate: "How to Add a WhatsApp Chat Button to Shopify" (exact query words; the on-page tool failed the exact keyword in title, description and first 100 words). Decide on or after 30 Dec, when the update has settled and two clean weeks exist.

## Undo
Restore the post from commit 43be20e.
