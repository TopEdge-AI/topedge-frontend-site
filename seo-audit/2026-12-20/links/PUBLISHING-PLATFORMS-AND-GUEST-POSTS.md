# Publishing platforms and guest posts: what really passes a link (checked 20 Dec 2026)

Owner, 20 Dec 2026: "find sites that give dofollow guest post backlinks, plus Medium and dev.to style sites and underrated ones, create accounts, publish, get as many referring domains as we can."

Read with `REFERRING-DOMAINS-PLAN.md` (same folder) and DAILY-PROMPT 8 and 11d.

## 1. What Google says (read 20 Dec 2026)

- Google's spam policies list as link spam "links with optimized anchor text in articles, guest posts, or press releases distributed on other sites", and paid or exchanged links without `rel="sponsored"`. ([Spam policies](https://developers.google.com/search/docs/essentials/spam-policies))
- Google's link spam update note: sites "publishing or acquiring links with excessive sponsored and guest posting without proper link tags" can get algorithmic and manual actions. ([2021 post](https://developers.google.com/search/blog/2021/07/link-tagging-and-link-spam-update))
- Google's article-campaign reminder warns against "large-scale article campaigns" built for links. ([2017 post](https://developers.google.com/search/blog/2017/05/a-reminder-about-links-in-large-scale))
- **What this means for us:** a few real articles on relevant sites, with a plain brand or page-name link, are fine and useful. Accounts on dozens of free blog platforms posting articles mainly to link to us is the "web 2.0" link scheme. SpamBrain ignores those links at best; at worst it is a manual action on a young domain, just after the 8 Dec spam update. **We do not do that, however many platforms allow it.**

## 2. Self-publishing platforms: link type tested today

Tested by reading the rel attribute of links inside real article bodies (scripts and the built-in browser), 20 Dec 2026.

| Platform | Article body links | Proof | Worth it for us? |
|---|---|---|---|
| Medium | **nofollow ugc** | Read live in browser on a Dec 2026 Shopify post | Yes, for readers and AI answers (Medium pages rank and are often cited). Not for link equity. Keep the daily Medium article (DAILY-PROMPT 8). |
| Hashnode | **nofollow ugc** | Our own post topedgeai.hashnode.dev (COD workflow) | Low. Developer audience. No new posts unless a real dev topic. |
| dev.to | **followed** (rel noopener noreferrer only) | Read live in browser on a Dec 2026 article | Only for real developer topics (Shopify webhooks to WhatsApp, Meta template API errors). One honest technical post a month at most. |
| Substack | **followed** | 11 body links on a Substack post, no nofollow | A new Substack has no authority, so the link adds little. Value: a founder newsletter for D2C readers. Owner's choice; not a link tactic. |
| Blogger (blogspot) | **followed** | Google's Blogger blog, 29 links | **No.** A blogspot made by us to link to us is a self-made link Google ignores, and the classic web 2.0 pattern. |
| Tumblr | **followed** | Staff blog, 50 links | **No**, same reason. |
| LinkedIn articles | not tested (needs sign-in) | | Yes, from the founders' own profiles, for reach and AI answers; LinkedIn posts are often cited. |
| Quora, Reddit, GitHub | nofollow (known, not re-tested today) | | Quora and Reddit only by the owner, disclosed (DAILY-PROMPT 8). |

**Bottom line:** the platforms that pass followed links pass them because anyone can post there, and Google knows it. A link counts when someone else chose to give it.

## 3. Real guest-post sites in our niche (found 20 Dec 2026; read each page again before pitching)

Only sites with an editor who picks what to publish. Never pay a "publishing fee" or buy a "link insertion" (paid link, would need rel=sponsored). Never trade links (owner rule).

| Site | What they take | Fit | Status |
|---|---|---|---|
| [Shopify blog contributor guidelines](https://www.shopify.com/blog/contributor-guidelines) | Pitches judged on merit and audience fit | Best possible, hardest to get. Pitch a COD-to-prepaid or Indian COD/RTO data piece, not an app promotion | Draft pitch below |
| [ContactPigeon blog](https://blog.contactpigeon.com/write-for-us/) | Original ecommerce marketing posts, case studies; one do-follow link per post (their page) | Good: ecommerce messaging audience | Draft pitch below |
| [Ecommerce CEO](https://www.ecommerceceo.com/write-for-us/) | Original, researched, actionable ecommerce content; no backlink-only posts | Good | Pitch after the first two reply |
| [Locad](https://www.golocad.com/write-for-us/) | Content for ecommerce owners and D2C entrepreneurs | Good: D2C fulfilment, Asia | Pitch a COD and RTO piece |
| [TargetBay](https://targetbay.com/guest-post-guidelines/) | Established ecommerce professionals only | Fair: they sell email/SMS, may see us as a rival | Later |
| [Debutify](https://debutify.com/guest-post/guest-blogging-program) | Outside writers with samples | Fair: Shopify theme audience | Later |
| [Lilach Bullock, Shopify](https://www.lilachbullock.com/write-for-us-shopify/) | Shopify guides; declines app listicles and one-app promotion | Fair | Later |
| eCommerce Fastlane | Sells "guest posts and link insertions" | **Skip: paid placement** | |
| EcommerceMart | "Small publishing fee" | **Skip: paid** | |
| Artik Mart | "Exchange guest post system" | **Skip: link exchange, owner rule** | |

Rules for every guest post: original (never a copy of our blog), written for their readers, our numbers from `src/data/sources.ts`, one link to the most useful TopEdge AI page with a plain anchor (the page name or "TopEdge AI"), byline Moksh Patel or Smit Tilva, disclosed as the founder. At most 2 guest posts a month: that is what an editor-led programme looks like, and it fits the 20-sends-a-week limit.

## 4. Who does what

- Claude: finds and re-reads targets, drafts pitches and full articles from our data, checks each live link's rel after it goes up, logs the domain in the Monday Links reading.
- Owner: creates any account (passwords and verification codes stay with the owner), sends every pitch, approves and publishes every article. Nothing is created, sent or posted without the owner's yes on that exact item (DAILY-PROMPT 8).

## 5. Draft pitches (owner sends; not sent)

### Shopify blog
Subject: Pitch: how Shopify stores in India can confirm COD orders and move buyers to prepaid

Hi Shopify editorial team,

I'm Moksh Patel, co-founder of TopEdge AI, a Shopify app for Indian D2C brands. Cash on delivery is still most orders for many Indian stores, and failed COD deliveries are the cost founders ask us about most.

I'd like to write a practical guide for Shopify merchants selling in India: how to confirm COD orders before shipping, when to offer a prepaid switch, and what the public numbers on COD share and return-to-origin rates say, with every figure sourced. It would not promote our app; I'm happy to leave it out of the body entirely.

Outline: why COD fails; confirm before you ship; the prepaid nudge and what to offer; measuring it in Shopify reports; a checklist.

Samples of my writing: https://topedgeai.com/blog/cod-to-prepaid-whatsapp-shopify-india and https://topedgeai.com/blog/cod-rto-benchmark-india-2026

Thanks for considering it,
Moksh Patel
Co-founder, TopEdge AI

### ContactPigeon blog
Subject: Guest post idea: WhatsApp cart recovery for Shopify stores in India (with the real message costs)

Hi ContactPigeon team,

I read your write-for-us page and your ecommerce marketing posts. I'm Moksh Patel, co-founder of TopEdge AI, a Shopify app for Indian D2C brands.

I'd like to write an original piece on abandoned cart recovery over WhatsApp: when to send, how many messages, what Meta charges per marketing message in India today, and how it compares with email for COD-heavy stores. Every number would be sourced and dated. It would complement your email and SMS coverage rather than compete with it.

The piece would be written only for your blog and never published elsewhere.

Best,
Moksh Patel
Co-founder, TopEdge AI
