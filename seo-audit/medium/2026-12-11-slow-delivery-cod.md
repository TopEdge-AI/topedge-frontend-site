# Slow Delivery and Cancelled COD Orders: What Indian Data Shows

*Subtitle: The first delivery attempt matters more than most founders think. Indian courier data puts the gap between a fast and a slow first attempt at 13 points of RTO.*

Most RTO advice starts at checkout: confirm the order, push prepaid, block bad pincodes. All of that helps. But a large share of returns is decided later, between the warehouse and the first knock on the door.

## The number that surprised me

Shipway's ShipNotes FY25 data, as quoted by Amazon Shipping India, splits RTO by how soon the first delivery attempt happens:

- First attempt within 1 to 2 days: **22% RTO**
- First attempt after 5 or more days: **35% RTO**

That is 13 points from speed alone. A buyer who paid nothing up front has five days to change their mind, buy the same thing elsewhere, or simply forget.

## Order value matters, but not the way you would guess

The same data splits RTO by order value:

- Below ₹500: 25%
- ₹500 to ₹1,000: **28%**, the highest band
- Above ₹1,000: 24%

The middle band is the riskiest. Amazon Shipping India puts it down to impulse buying: cheap enough to order without thinking, expensive enough to refuse at the door.

## After a failed attempt, the clock is short

When a delivery fails, the courier raises an NDR (non-delivery report). Amazon Shipping India's NDR guide says nearly every failed delivery not resolved within **36 hours** of the NDR ends in RTO. Most couriers try two or three times, 24 to 48 hours apart.

So the window to save a parcel is about a day and a half, not a week.

## What I would do with this

1. **Confirm ₹500 to ₹1,000 COD orders first.** If you only have the time or budget to confirm some orders, start with the band that returns most.
2. **Watch dispatch time, not just courier choice.** If orders sit in the warehouse for two days, no courier can make the first attempt fast.
3. **Act on every NDR the same day.** Reach the buyer, fix the address or reschedule, and update the courier inside the 36 hours.

None of this needs new software. It needs someone to look at the numbers every morning.

*I'm one of the founders of TopEdge AI, a Shopify app for Indian D2C stores that includes WhatsApp COD confirmation. The full benchmark, with every source, is here: https://topedgeai.com/blog/cod-rto-benchmark-india-2026*

---

**Figures:** all from `src/data/sources.ts` entries `amazonShippingRto` (read 29 Nov 2026, Shipway ShipNotes FY25 as quoted) and `amazonShippingNdr` (read 29 Nov 2026), the same figures as the main post's "Does order value or delivery speed change RTO?" section. Owner: re-open both Amazon Shipping pages before posting if more than a week passes.

**Medium topics:** Ecommerce, D2C, Logistics, Small Business, India

**Canonical:** none (an original angle on the post, not a copy).

**LinkedIn post (under 120 words):**

A COD parcel whose first delivery attempt comes within 1 to 2 days has a 22% RTO rate. After 5 or more days, 35%. (Shipway FY25 data, quoted by Amazon Shipping India.)

The riskiest order value is not the cheapest: ₹500 to ₹1,000 orders return most, at 28%.

And after a failed attempt, nearly every parcel not sorted out within 36 hours comes back.

Three things to do: confirm mid-value COD orders first, cut warehouse dispatch time, act on every NDR the same day.

Written up here: [Medium link]
