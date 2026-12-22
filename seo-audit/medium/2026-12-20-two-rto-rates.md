# Two Founders, Same Store, Two Different RTO Rates

*Subtitle: Before you compare your RTO with anyone's, agree on what goes above the line and what goes below it. Here is the one-page definition I would use.*

Picture two co-founders of the same Shopify store walking into the same Monday meeting. One says RTO is 18%. The other says it is 25%. Both pulled their number from the same courier panel that morning, and neither is lying.

It is an easy trap. RTO looks like a single number, but it is a fraction, and every part of that fraction involves a choice. Change one choice and the number moves by several points without a single parcel behaving differently.

The fix is boring and it works: write the definition down once, and make everyone use it.

## Where the two numbers came from

Take a store that ships 700 orders in a month: 500 cash on delivery and 200 prepaid. Of those, 125 COD parcels and 4 prepaid parcels come back to the warehouse.

- **Founder A** divides all returns by all shipments: 129 out of 700, which is about 18.4%.
- **Founder B** looks at COD only: 125 out of 500, which is 25%.

Prepaid on its own is 4 out of 200, or 2%.

Founder A's number is not wrong. It is just a blend, and blends move whenever the mix moves. If a sale week pushes more buyers to pay online, the blended rate falls even if COD buyers refuse parcels exactly as often as before. Founder A will report an improvement that nobody earned.

So the first line of the definition is simple: COD RTO and prepaid RTO, on separate lines. If you must show a blended figure, show it third.

## The denominator nobody writes down

The second argument is about what you divide by. There are at least three common bottoms for the same fraction:

- **Orders placed.** This includes orders cancelled before they ever shipped. It makes RTO look smaller, because cancelled orders pad the bottom without ever being able to come back.
- **Orders shipped.** The parcels that actually left the warehouse. This is the one I would use, because only a shipped parcel can return to origin.
- **Orders delivered or returned.** Parcels still in transit are left out. It sounds tidy, but it changes every day as parcels land, so the number you quote on Monday is different by Friday.

Orders shipped is the honest choice. It also keeps one good thing visible: every COD order your team cancels before dispatch, because the buyer said no on a confirmation message, never enters the fraction at all. That saving belongs in its own rupee line, not hidden inside a smaller RTO rate.

## The period problem

The third argument is about time. "December RTO" can mean two different things:

- Parcels that came back in December, whenever they were shipped.
- Parcels shipped in December, and what happened to them.

The first mixes cohorts. Returns arriving in early December mostly left the warehouse in November, so a change you made on 1 December cannot show up in them yet. The second is the one that tells you whether a change worked, but only once enough time has passed. Failed deliveries take time to travel back, so pick orders dispatched at least two weeks before the day you pull the report.

## The one-page definition

Here is the version I would put at the top of the dashboard, so the Monday meeting argues about causes instead of arithmetic:

- **RTO % = parcels returned to origin, divided by parcels shipped, times 100.**
- **COD and prepaid on separate lines.** Blended only as a third line, if at all.
- **Cohort by dispatch date.** Report a period only once its newest parcel is two weeks old.
- **Cancelled before dispatch is not RTO.** Count it separately, with your own round-trip cost per parcel next to it.
- **Same courier panel, same export, same filters**, written down with the date.

Once both founders use this, they will see the same 25%. Then the useful question starts: is 25% normal for what you sell? That depends on your category, your average order value and how much of your volume is COD, and a blended national figure will not answer it.

We put category ranges and the COD rows from public Indian data in one place, with the steps above, in [our India COD and RTO benchmark](https://topedgeai.com/blog/cod-rto-benchmark-india-2026?utm_source=medium&utm_medium=article&utm_campaign=medium-daily&utm_content=two-rto-rates). Agree on the definition first, then compare.

---

*Moksh Patel is a co-founder of TopEdge AI, all-in-one D2C software for Shopify stores. TopEdge AI is our own product. This article was drafted with AI help and checked by the author.*

---

## Hand-over (not part of the article)

- **Topics (5):** Ecommerce, Shopify, D2C, Logistics, Startups
- **Image:** the main post cover, public/blog/cod-rto-benchmark-india-2026.jpg (1200 x 675), or a plain screenshot of the five-line definition above.
- **Numbers and sources:** 500 COD / 125 returned = 25%; 200 prepaid / 4 returned = 2%; blended 129 / 700 = 18.4%; the two-week dispatch rule. All from the "How to calculate your RTO percentage" section of /blog/cod-rto-benchmark-india-2026. No other figures used.
- **LinkedIn post (under 120 words):**

Two co-founders, same Shopify store, same courier panel. One says RTO is 18%. The other says 25%. Both are right.

500 COD orders, 125 returned: 25%. Add 200 prepaid orders with 4 returns and the blended rate drops to 18.4%, without one parcel behaving differently.

Before you compare RTO with anyone, write the definition down:
- Returned divided by shipped, not by placed
- COD and prepaid on separate lines
- Cohort by dispatch date, two weeks old
- Cancelled before dispatch is not RTO

I wrote up the full one-page definition on Medium: [Medium link]
