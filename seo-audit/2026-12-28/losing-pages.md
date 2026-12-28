# Day 41 (28 Dec 2026): losing pages and working pages (DAILY-PROMPT 11a)

Source: Search Console through OpenSEO, all countries, final data to 26 Dec, `#` rows left out. Format: clicks/impressions @ position. Full weeks, Sunday to Saturday.
Google watch 28 Dec: 0 changes, 0 not checked. December core update ended 18 Dec (7 days passed 25 Dec). January 2027 core update announced, not started.

| Group | 15 to 21 Nov | 13 to 19 Dec | 20 to 26 Dec |
|---|---|---|---|
| Buyer pages | 24/2,869 | 23/2,401 | 13/2,425 |
| Home, about, services and other brand pages | 6/354 | 4/120 | 5/197 |
| **Both together (the 9.2 measure)** | **30/3,223** | **27/2,521** | **18/2,622** |
| Off-target posts | 11/2,314 | 16/2,932 | 12/2,808 |
| Festival | 1/53 | 3/189 | 10/309 |
| Docs | 2/91 | 1/75 | 0/95 |
| All | 44/5,681 | 47/5,717 | 40/5,834 |

- Without the suspicious pattern (E20: outside India, desktop, one showing, one click): 20 to 26 Dec is 16, not 18. The two are Gallabox pricing from the Netherlands and Russia.
- Buyer impressions without the Zoko and Kanal posts: 1,846 (15 to 21 Nov), 2,248 (13 to 19 Dec), 2,379 (20 to 26 Dec). The rest of the buyer pages are up 29% on November; the total is down because those two rival names stopped being searched.
- This is the first reading on the Sunday to Saturday week. The verdict on the update is due 29 Dec (row 42).

## 7 days: 13 to 19 Dec, then 20 to 26 Dec
| Buyer page that meets the losing rule | Before | After | Cause | Action |
|---|---|---|---|---|
| gokwik-pricing | 8/504 @ 5.4 | 5/476 @ 6.5 | Holiday week; impressions steady | Working page, price re-read only |
| zoko-alternative | 0/153 @ 9.1 | 0/41 @ 10.3 | Fewer searches | Row 42, facts only |
| aisensy-alternative | 3/118 @ 34.7 | 0/60 @ 28.5 | Suspicious clicks stopped | Row 48 |
| aisensy-pricing | 3/89 @ 8.8 | 0/70 @ 12.0 | Suspicious clicks stopped | Judge the description test 29 Dec |
| meta-rates | 0/77 @ 7.4 | 0/36 @ 6.7 | Too little data after | Leave |
| whatsapp-automation | 0/71 @ 18.0 | 0/41 @ 9.7 | Too little data after | Leave |
| bitespeed-pricing | 0/68 @ 5.7 | 1/35 @ 9.0 | Too little data after | Receiver in link pass 1 |
| gallabox-pricing | 0/52 @ 6.8 | 2/33 @ 9.4 | Too little data after | Receiver in link pass 1 |

## 28 days: 1 to 28 Nov, then 29 Nov to 26 Dec
| Page | Before | After | Reading |
|---|---|---|---|
| / | 23/950 @ 10.3 | 17/282 @ 33.7 | Spa and salon searches went away |
| zoko-alternative | 4/2,099 @ 14.9 | 3/1,196 @ 9.9 | Fewer searches, better rank |
| kanal-alternative | 3/829 @ 2.6 | 0/34 @ 11.4 | "getkanal alternatives" stopped |
| bitespeed-alternative | 0/308 @ 13.0 | 0/265 @ 20.8 | Row 49 |
| interakt-pricing | 3/382 @ 6.6 | 1/347 @ 9.8 | Row 52 |
| how-to-reduce-rto | 0/150 @ 10.6 | 0/320 @ 17.5 | Row 50 |
| cod-to-prepaid | 0/114 @ 5.2 | 0/240 @ 10.8 | More searches, lower average |
| **cart post (today's Fix)** | 2/227 @ 29.5 | 1/255 @ 30.1 | Flat. Ranks 4 for one long question, 45 to 75 for the short ones |

**Working, do not touch:** gokwik-pricing 20/2,181 @ 7.3; best-cod-app 1/165 @ 6.8 and best cart app 0/99 @ 11.3 (both rising this week); best-whatsapp-apps 0/80 @ 11.3; whatsapp-business-api-pricing 0/170 @ 20.4; cod-rto-benchmark 1/59 @ 7.6.

Files: `gsc/analyse.py`, `gsc/page-date-*.json`, `qp.json`, `impressions/watch.md`.
