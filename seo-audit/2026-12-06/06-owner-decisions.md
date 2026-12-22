# Day 19: the two things that need your answer (6 Dec 2026)

## 1. The App Store button in the hero of /whatsapp-app-for-shopify

The Day 19 row in PLAN-AND-LOG 8.3 asks for it. I did not do it, because
`scripts/check-landing-pages.mjs` asserts the opposite, with its reason written beside it:

```js
// One button above the fold. The App Store is still offered, on the mobile bar.
must(heroCtas.length === 1 && heroCtas[0] === 'data-cta="trial"',
     'the hero should offer one button, the trial');
```

That is a decision about a page bought by the click: two CTAs above the fold split it. The audit
row that asked for the hero button was a recommendation written on 24 November; this assertion is
a rule somebody committed with a stated reason. I am not overriding one with the other on my own.

What I did instead: the App Store link now appears in the closing note of the new options section
(where a reader has just compared four options) and in the mid-CTA under the pricing block, which
**all four sibling landing pages already had and this one uniquely did not**. The mobile sticky
bar still carries it.

**If you want it in the hero**, say so and I will change the assertion and the comment in the same
commit, so the next session does not undo it. **Say nothing and it stays as shipped.**

## 2. The home-page link to /whatsapp-app-for-shopify (finding H8)

Home is frozen (DAILY-PROMPT 7.8), so this one is yours. The link matrix asks for the anchor
"the WhatsApp app built for Shopify stores". The only sensible place is the closing band, which
is a component with no prose:

`src/marketing/components/home/HomeClose.tsx` currently reads:

> title: "Recover more carts with TopEdge AI on WhatsApp"
> subtitle: "Start a 14-day free trial, connect Shopify in about 30 minutes, and send once Meta approves your templates."

Proposed change, one word of the subtitle becoming a link and nothing else moving:

> subtitle: "Start a 14-day free trial, connect Shopify in about 30 minutes, and send once Meta
> approves your templates." **plus** a new line under it: "New here? See **the WhatsApp app built
> for Shopify stores**."

That is an addition to the closing band, not to the hero, and it is reversible in one commit.
**I have not made it. Reply yes and it goes in tomorrow's deploy.**

## 3. One thing I am telling you, not asking

The Shopify App Store listing still shows **0 reviews** (re-read 5 Dec 2026). Meta's free
WhatsApp app, which the new options table now names directly beside us, shows over a thousand.
Section 8.4 targets 5 reviews by Day 37, and Day 20 has "App Store review round (owner)" against
it. On today's evidence that is the single largest limit on this page, and no on-page work moves
it.

## 4. The cover of /blog/profitable-ecommerce-business-india (rule 7.7)

The cover is `public/blog/profitable-ecommerce-business-india.jpg`, committed 27 Oct 2026 in
"Give every blog post its own cover image, matched to its title". I did not touch it today. Two
things on it need you:

**a. There is a face on it.** A woman in a cream blazer, right half of the frame. Rule 7.7 says I
must ask: **is she a real person or AI-made?** If she is real, I need the name and the permission
on record. If she is AI-made, that is fine by our own policy but I want it written down once so
nobody has to ask again.

**b. The baked-in headline is now stale.** The image reads **"Ecommerce Profit Margins in India"**.
Today the post's title became **"Is Ecommerce Profitable in India? 2027 Margins, CAC, RTO"**,
because that is the question the 111 impressions are actually asking. The cover is what gets
pulled into the social card and the blog index tile, so the tile and the title now say different
things. The image also has **"Net Margin: 22%"** rendered into it, which is a number on a page
with no entry in `sources.ts`.

I have not regenerated it: that is a new asset, and the volume cap plus rule 7.7 both point at
asking first. **Say the word and tomorrow's deploy gets a cover whose headline matches the new
title, with the 22% removed or sourced, and a face only if you tell me which kind.**

## 5. Pre-existing untraced numbers on the same post (telling you, not asking)

`fact-check.mjs` on the built page reports **180 numbers traced to sources.ts, 0 to catalog,
39 untraced** (`seo-audit/2026-12-06/fact-check/fact-check.md`).

I went through all 39. Today's additions are clean: every figure in the new table is arithmetic
the reader can follow on the page, and the two the checker flagged mid-build (₹23,355 and ₹214)
now show their sums in the copy.

The remainder are **pre-existing and unchanged by me**, verified identical to the version at
HEAD. They are the launch-cost ranges: ₹20,000 to ₹40,000, ₹50,000 to ₹80,000, and the
"below roughly ₹30,000 to ₹35,000 you are cutting corners" line. They read as estimates and
are written as ranges, but they have no source entry. They were not in today's scope and the
one-post-a-day cap means I did not open a second edit to deal with them. **Flagging so you can
decide whether they get a source or get softened.**
