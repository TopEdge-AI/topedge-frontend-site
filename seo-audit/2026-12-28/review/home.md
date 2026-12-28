# Review: home page (28 December 2026, second deploy)

https://topedgeai.com/ . The owner asked for this change to the hero by name on 28 December ("this badge move it down in company logo", "top side of hero ... make something so not look plain"), and for the second deploy the same day. Tier 2: layout only, no words, prices or claims changed.

| Change | Where |
|---|---|
| Ratings strip taken out of the hero; Trustpilot 4.3 and Product Hunt 5.0 now close the "Trusted by" logo row in a new design | HomeHero.tsx, HomeRatings.tsx, home-v2.css |
| Logo row loop 52 to 32 seconds on desktop, 39 to 24 on phones (shared with pricing, features, customers and the product pages) | trust-brands.css |
| Purple backdrop now also comes down from the hero's top corners (`crown` shape, home only) | silkField.ts, DitherCanvas.tsx |

Title, description, H1, canonical and schema: unchanged, see the SEO comparison in `seo-diff-home/` and `drift/compare-home.json`.

Gates: 5 **Pass** (no ranking or recommendation changed). 7 **Pass** (both scores come from `socialProof.json`, unchanged: Trustpilot read 20 December, Product Hunt read 26 October; not re-read today). 8 **Pass** (date checked against the live sitemap before the push).
