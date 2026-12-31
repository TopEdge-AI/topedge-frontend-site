# Full audit, 30 December 2026 (read only, nothing on the site changed)

Run inline, no sub-agents. No overall score: Ahrefs was not readable and speed samples are small.

## 1. Where the data came from
| Source | State |
|---|---|
| Search Console | Connected through OpenSEO (sc-domain:topedgeai.com). Final data to 28 Dec |
| GA4 | Connected (organic landing pages) |
| PostHog | Connected, project 657165, read only. Counts only visitors whose events are recorded, so it can undercount |
| Live crawl | 162 of 162 sitemap URLs read, all 200; on-page checks run on all 162 |
| Google policy pages | 8 of 8 read in full, 0 changes since the last watch |
| Ahrefs | NOT READ. Connector: "Insufficient plan", 0 units. Browser: signed out. Chrome: not connected. Last reading 25 Dec |
| PageSpeed / CrUX | NOT READ (daily quota used up). Speed below is PostHog real visitors |

## 2. What is losing (15 to 28 Nov against 15 to 28 Dec; clicks/impressions @ position)
| Page | Before | After | Reading |
|---|---|---|---|
| /blog/zoko-alternative-shopify-india | 4/1,612 @ 11.3 | 1/140 @ 10.2 | Fewer showings, rank steady. No rewrite |
| /blog/aisensy-pricing-india | 2/660 @ 6.2 | 2/144 @ 11.1 | Fell from 11 Dec, no edit of ours that day |
| /blog/interakt-pricing-india | 2/325 @ 6.3 | 0/57 @ 18.3 | Same day. Google last read it 15 Dec, our fix went live 17 Dec |
| /blog/wati-pricing-india | 2/154 @ 10.2 | 0/100 @ 14.7 | Inside the update |
| /blog/bitespeed-alternative-shopify-india | 0/245 @ 11.2 | 0/69 @ 26.5 | Slipping since about 24 to 28 Nov |
| /pricing/meta-rates | 2/187 @ 6.3 | 0/96 @ 8.2 | Inside the update |
| /blog/kanal-whatsapp-alternative-shopify | 2/138 @ 3.4 | 0/5 | Too little data now |

The two windows are not clean: the first sits inside the November update, the second has the end of the December update, Google's signed-out limit (from about 16 Dec) and Christmas. Dates that match are a lead, not proof.

Rising: gokwik-pricing 0 to 12/999 @ 6.1; best-cod-app new, 1/254 @ 7.3; best-cart-app @ 33.8 to @ 12.2; best-whatsapp-apps @ 19.8 to @ 12.1; whatsapp-business-api-pricing @ 30.1 to @ 20.2.

Off-target posts: 14,623 of 28,777 impressions, 1 to 28 Dec (51%).

## 3. Signups: the gap that matters more than rank
- PostHog, 1 to 28 Dec: 33 signup clicks from 24 people. 4 of the 24 later logged in; they may be existing users. signup_complete: 1 ever, 24 Nov.
- The site hands over to dash.topedgeai.com/signup correctly (tested at phone size, nothing submitted). The errors on /signup are harmless ResizeObserver notices.
- **Found:** from /signup the form shows "14-day trial. No card." From a plan button on /pricing it does not. It shows "Launch · Yearly" and "You'll confirm Launch (yearly) in billing after signup." /pricing had 16 signup clicks from 7 people in 90 days, second only to home. This is in the dashboard app, not this repo.
- GoKwik pricing: 25 Google sessions, 0 signup key events (GA4, 1 to 28 Dec).

## 4. Technical (162 pages)
Clean: titles, descriptions, one H1, canonicals, JSON-LD, no Product schema, alt text, share images, no noindex, no meta refresh.
| Finding | Pages | Severity |
|---|---|---|
| Images without width and height | 8 (home, customers, pricing, 5 landing pages) | Low: measured layout shift is good |
| First image lazy loaded | 5 landing pages | Low, check on the next landing edit |
| Bare "TopEdge" and em dashes | Reviews in customers' own words on the pages opened (home, customers, pricing, services, tools, christmas); "TopEdge Opt-In" is the Shopify block name in docs | None |
| Shared text 26 to 30% | diwali and makar-sankranti; tools pages; API pricing and meta-rates | Watch |

Speed, real visitors, 28 days, p75 (samples small, so a guide only):
| | Load (LCP) | Response (INP) | Layout shift (CLS) |
|---|---|---|---|
| Desktop | 2.0 s good (437) | 128 ms good (415) | 0.03 good (466) |
| Mobile | 2.3 s good (266) | 260 ms, needs work (175) | 0.00 good (223) |
| /lp/suite, mobile | 2.6 s, just over (90) | 404 ms, needs work (51) | not split out |

## 5. Index and crawl
20 key pages: all indexed, canonical right. Changed after Google last read them: interakt-pricing (17 Dec, read 15 Dec), whatsapp-automation (19, 18), /pricing (23, 20), /whatsapp-app-for-shopify (23, 21), /whatsapp-abandoned-cart-recovery-app (30, 24).

## 6. Google's 16 spam policies against our site
| Policy | Result |
|---|---|
| Cloaking, sneaky redirects | No sign found. Same HTML for everyone; redirects are merges to equivalent pages |
| Doorway abuse | OK. Watch the "alternative", "pricing" and "vs" sets: each must keep its own answer |
| Expired domain, scraping, thin affiliation, site reputation, user-generated spam | Does not apply, or none found |
| Hacked content | No Security issue on 28 Dec |
| Hidden text | None over 25 characters found in inline styles. Stylesheet hiding not checked |
| Keyword stuffing | None flagged |
| **Link spam** | **OPEN RISK.** Three posts carry link swaps (Getgabs, Candy Rack, Rahul) and no link in any post is marked sponsored. "Excessive link exchanges" is named by Google. Owner decision |
| Machine-generated traffic | OK for our searches (by hand, at most 5 a day). Someone's clicks look automated; ask if a click service was ever used |
| Malicious practices, back button | OK. /lp/suite adds a history step only after the visitor opens the form |
| Misleading functionality | OK. Calculators work |
| **Scaled content abuse** | **WATCH.** 51% of impressions are off-target; festival pages share 30%. No new off-topic pages |
| Scam and fraud | **Check:** the App Store review that may come from our own store |

Core update page: wait a full week after an update, no quick fixes, deleting is a last resort, recovery can take months.

## 7. AI writing
52 posts: 0 hidden characters, 0 above "low" for stock AI phrasing. 21 posts have 1 to 4 habit sentences. 5 people-first flags, all for arrow characters. 34 of 52 have no picture in the article.
Google does not penalise AI use. It names rewording and obfuscation at scale as spam. The two editing skills are for readers, not for hiding.

## 8. Changes proposed to the plan (not applied; owner's yes needed)
| Row | Now | Proposed | Why |
|---|---|---|---|
| 46, 2 Jan | Marketing apps fits box + New post | Fits box + **AiSensy pricing** (from 14 Jan) | Real loser, unlocked 29 Dec, and no New row passes the gate |
| 52, 8 Jan | Interakt pricing | Keep, but only if Google has read the 17 Dec version | Otherwise we edit blind |
| 58, 14 Jan | AiSensy pricing | **WATI pricing** (from 16 Jan) | Link-pass lock ends 11 Jan |
| 51 and 57 | New post or Fix | Fix only | Too many off-target pages, weak authority |
| 56, 12 Jan | GoKwik signup step | Keep | Best buyer page, locked to 11 Jan |
| New | none | Dashboard signup shows the trial on plan links | Outside this repo |
If the January update starts, all ranking edits stop until 7 days after it ends.

Unchanged: no rewrite for Zoko; short searches past position 25 need links and App Store reviews; the off-target decision waits for the January update.

## 9. Completed on 31 December 2026
The owner asked to check this audit and finish it. What was open, and where it stands now.

| Open item | Result | Severity |
|---|---|---|
| Ahrefs | Still not available: the plan gives 0 units. No figure is used | Data gap |
| PageSpeed and CrUX | Still blocked by the daily quota. Measured in Chrome on this computer with a slow-phone profile instead (`seo-audit/tools/lab-check.mjs`). One machine, not real visitors | Data gap |
| Images without width and height | Fixed for the review-wall logos on home, pricing and customers. Left: 3 badges on /customers (an edit would move that page's date) and the logos on the landing pages (size budget; shift measured there 0.0014 to 0.003) | Low |
| First image lazy loaded on 4 landing pages | No fix needed: those images sit 1,312 to 10,981 px down the page | None |
| Hidden text through stylesheets | 8 pages read, 2 to 32 hidden pieces each. The first 7 on each page are labels, closed tabs and plan switches. No keyword text in those; the rest were counted, not all read | None found |
| Google's copy of our pages | 8 buyer pages inspected: all indexed, right canonical. Interakt pricing was last read on 15 December, so Google still has not seen the 17 December version | Watch |
| Order tracking post ranked our own app first outside our category | Fixed today (Day 44) | Medium |

**New findings**
| Finding | Severity | Fix | Measured |
|---|---|---|---|
| /whatsapp-app-for-shopify: the headline jumps 36 px about 3.4 seconds into a slow load. Layout shift 0.1866 on both slow runs (good is 0.1 or less), 0.0074 on a fast one. Cause not proven | Medium | It is a hero, so nothing changes without the owner's yes | Lab, 31 Dec |
| The site says "8 Trustpilot reviews"; Trustpilot shows 9 | Low | One number in `socialProof.json`, with the 2 January deploy | Browser, 31 Dec |

Readings that did not repeat, so they are not findings: /customers 19.2 s then 3.3 s, shift 0.1658 then 0.002; the cart app page shift 0.1662 then 0.007. The cart app page also went the other way on load time, 3.2 s then 17.9 s, so its slow-phone time is not known.

Lab load time (LCP), slow phone, single runs: home 2.1 s, pricing 3.0, order tracking post 2.8, RTO page 2.9, order notifications 3.3, /whatsapp-app-for-shopify 3.5 and 4.1. Google calls 2.5 s or less good, for real visitors.

Section 8 is still not applied. It waits for the owner.
