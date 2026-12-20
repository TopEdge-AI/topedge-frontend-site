# Mistakes register: what went wrong, and the rule that stops it (started 19 Dec 2026)

Read every day (DAILY-PROMPT section 1, step 3b). Each row is a real mistake on this project, the damage it did or could do, and the check that now prevents it. Add a row the same day a new mistake is found. A rule here is enforced in the file named in the last column. If that file and this one differ, DAILY-PROMPT wins; fix this file.

## A. Indexing and technical

| # | Date | Mistake | Damage | Rule now | Enforced in |
|---|---|---|---|---|---|
| A1 | 15 Dec | A `<Helmet>` in a shared layout deleted the canonical, robots tag and schema while pages loaded | Google saw no canonical on home, pricing and rival pages | No Helmet outside a page component; check-head-survives runs in every build and live after deploy | CLAUDE.md, DAILY-PROMPT 11b A |
| A2 | 7 Nov | Slash 301 rule turned on | Redirect loops on every path | Never turn on slash 301s | DAILY-PROMPT 10, netlify.toml comment |
| A3 | 4 Dec | Prerender baked the video error fallback into every feature page | No video in the HTML Google read | Check the built HTML of changed pages, not the browser view | memory topedge-media-cdn |
| A4 | Nov | A post missing from the hardcoded BLOG_SLUGS | Absent from sitemap and never prerendered while every check passed | A post ships only when all four places agree | DAILY-PROMPT 10 |
| A5 | 13 Dec, 18 Dec | Two post objects joined on one line (`},  {`) | Old posts' sitemap dates moved to "today" (fake freshness) | `grep -n "^  },  {"` before commit; check `git diff public/sitemap.xml` | DAILY-PROMPT 10 |
| A6 | repeated | A local build strips the tracking loader from static pages | Signups stop being counted on those pages | After a local build, restore every static page you did not mean to change; commit only intended files | DAILY-PROMPT 10 |
| A7 | 19 Dec | The build ran as `npm run build:netlify; echo EXIT`, so a failed check still looked like exit 0 | A broken build could have been pushed | Never chain the build with `;`. Read the log: any line with ✖ or FAILED means the build failed | DAILY-PROMPT 10 |
| A8 | 19 Dec | Removing a post dropped another post (bitespeed-pricing-india) below 3 inbound links | Build failed; the post would have lost link support | Retire checklist: run `npm run check:blog` after any removal, and add a real link where a post falls under 3 | DAILY-PROMPT 10 |
| A9 | 20 Dec | A straight apostrophe inside a single-quoted string in `sources.ts` broke the build (esbuild `✘ [ERROR] Expected "}"`), and the log check `grep -c "✖\|FAILED"` printed 0 because esbuild marks errors with ✘ and ERROR | Only the exit code showed the failure; a session reading the grep alone would have pushed | Read the exit code first; grep the log for `✖\|✘\|FAILED\|\[ERROR\]`; use curly ’ inside quoted strings in data files | DAILY-PROMPT 10 (widened in v24, 20 Dec) |
| A10 | 20 Dec (since the blog split) | `generate-sitemap.mjs` dated /blog, /blog/page/N and every /blog/category page by the last edit of the blog data files, and stamp-date-modified copied that into their dateModified | Every one-post edit moved 11 archive pages to that day (19 Dec too); 10 were byte-identical: fake freshness | Archive pages now date from the posts they show (`loadBlogArchiveDates` in generate-sitemap.mjs, 20 Dec); check `git diff public/sitemap.xml` before every commit | generate-sitemap.mjs, DAILY-PROMPT 10 |
| A11 | 20 Dec (found) | Offer `priceValidUntil` in shared schema is build date + 1 year, so 21 pages we did not touch change every build | `indexnow:changed` sends them to Bing daily (D4 noise); the Day 28 to 33 logs called it "re-hashed again" without a cause | Run `--why` on any untouched page before sending; pin priceValidUntil to a fixed date (owner yes pending) | PLAN-AND-LOG 6, DAILY-PROMPT 10 |

## B. Content, overlap and Google policy

| # | Date | Mistake | Damage | Rule now | Enforced in |
|---|---|---|---|---|---|
| B1 | Sep to Oct | Three posts targeted "best whatsapp app for shopify" | All stuck on page 2 to 3; Google could not pick one | One search, one owner page; overlap check before every New page; Monday cannibalisation check | QUERY-OWNERS.md, DAILY-PROMPT 11b D3, step 7a |
| B2 | 7 Dec | Four planned pages duplicated pages we already had | Wasted days, near-duplicate URLs | Search the repo and open the live URL before planning a page | DAILY-PROMPT 1.7 |
| B3 | 19 Dec | The new-post calendar still held a topic cut on 7 Dec (support apps), a near-duplicate (shared inbox) and an off-target "meaning" post (NDR) | Would have repeated B1 and the RTO-meaning trap | Every calendar row passes the overlap check before it is written; blocked rows marked in the calendar | blog-engine calendar, DAILY-PROMPT 7a |
| B4 | Dec | 21 of 25 festival pages discovered but not indexed | The scaled-content signal Google penalises | New-page brake; never more than one New page a day | DAILY-PROMPT 0, 11 |
| B5 | Sep to Nov | Off-target posts (shipping, SEO experts, trending products, RTO meaning) | Impressions from people who never buy | Buyer-only New slots; keep the old ones, never expand them | DAILY-PROMPT 11b D |
| B6 | 19 Dec | A plan row scheduled a rewrite 11 days after the page changed | Breaks the 14-day rule; nobody can tell which change worked | Before running a Fix row, read the page's last change date in git; under 14 days, move the row | DAILY-PROMPT 11, PLAN-AND-LOG 9.4 |
| B7 | 10 Dec | Titles reworded the query ("Fake COD Orders: How to Stop Them") | The searched phrase was missing from title and URL | Title, H1, slug and first sentence use the searched words | DAILY-PROMPT 7.1 |
| B8 | 7 Nov | A redirect sent a removed page to an unrelated one | Google treats it as a soft 404 | 301 only to an equivalent page; otherwise 410 | public/_redirects comments, DAILY-PROMPT 11b D3 |
| B9 | 14 Dec | The blog engine said "publish clusters of 3 to 5" and its calendar was filled from rival topic lists | 10 of the open calendar rows overlapped pages we already had (blocked 19 Dec) | One post per buyer question; a shared head term becomes a section on the existing page; Step 0 overlap check is a hard stop in the blog SOP rule 1 | blog-engine 00 section 6, blog SOP rule 1 |
| B11 | 16 to 19 Dec | Gate 5's "outside our category: not ranked, fits box" line was read as permission to write new outside-category lists; three shipped in four days (best Shopify order tracking app, best Shopify marketing apps, how to increase repeat customers) while 11b D2 only banned five named topics | More off-target pages on a site whose off-target posts already carried 55% of impressions (1 to 10 Dec) and almost no buyers; the site-focus signal core updates judge | Topic boundary: every New page and new section leads to one of our modules, for an Indian Shopify D2C reader, inside our own category; the fits box keeps existing posts honest and is never a reason to write one | DAILY-PROMPT gate 1, gate 5, 11b D2; blog SOP 4.1A; blog-engine 00 gate a |
| B10 | 1 Nov | 25 festival pages shipped in one commit from one template (52% shared sentences) | 21 of 25 "Discovered, currently not indexed" (Search Console, 19 Dec); 20 earn 0 to 1 impressions in 3 months | Never ship a set of pages from one template. Fixed 19 Dec: 21 pages folded into the hub (301), 4 kept; check-festival-templates.mjs fails the build if a festival without a page has no 301 | FOUNDATION-AUDIT 2026-12-19 |

## C. Facts and truth

| # | Date | Mistake | Damage | Rule now | Enforced in |
|---|---|---|---|---|---|
| C1 | 5 Dec | A stale copy of a rule in two files stripped a correct "Meta Business Partner" badge | Real proof removed from a live page | DAILY-PROMPT is the only rule file; others point to it | DAILY-PROMPT header |
| C2 | Nov | Getgabs shows USD to visitors outside India | Wrong price on a page | Read rival prices in the built-in browser, dated, on every billing view | DAILY-PROMPT 4 |
| C3 | 25 Nov | Copy said "plus GST" after prices became GST-inclusive | Wrong price stated | Prices include 18% GST; grep for "plus GST" when prices change | DAILY-PROMPT 3 |
| C5 | 26 Nov to 20 Dec | Ahrefs DR 40 and 889 referring domains were taken as "good authority" | Rewrites were aimed at short buyer searches that content cannot win; the owner believed our authority matched rivals'. Google's Links report shows 41 linking sites, 2 earned editorial links, 181 of 248 links to the home page; the spam domains behind DR 40 do not appear there | Authority is read only from Search Console's Links report every Monday; never report DR; short searches past 25 get links and App Store reviews, not rewrites | DAILY-PROMPT 11d |
| C4 | Nov | Impressions before 28 Sep used as a baseline | 90% were other businesses' Maps listings | Never compare with pre-28 Sep data; never judge the last 3 days | DAILY-PROMPT 11 |

## D. Accounts, listings and outside tools

| # | Date | Mistake | Damage | Rule now | Enforced in |
|---|---|---|---|---|---|
| D1 | 19 Dec | Work started in the Delitech org's "topedgeai-final" app, not the App Store app | The live listing's warnings were not fixed | App Store app = TopEdge AI partner org 4881970, app 353322401793; check the app name and install count before editing | DAILY-PROMPT 11c |
| D2 | 19 Dec | Listing copy drafted to remembered limits (7 features) when the editor allows 5, alt text 64, terms 20 | Copy would not fit | Read the live editor's limits first, then write | DAILY-PROMPT 11c, SEO-AEO-REFERENCE 17 |
| D3 | 19 Dec | Deck slides carried small Shopify logos | Listing rejection risk | Scan every listing image for the Shopify bag before upload | DAILY-PROMPT 11c |
| D4 | 19 Dec | Full-sitemap IndexNow resend | Fine once; repeated, Bing treats it as noise | Changed URLs only; full resend only when the owner asks | DAILY-PROMPT 11b C |
| D5 | 14 Dec | Paid OpenSEO calls | Credits spent the owner will not top up | Free calls only | DAILY-PROMPT 5.3 |

## E. Process

| # | Date | Mistake | Damage | Rule now | Enforced in |
|---|---|---|---|---|---|
| E1 | 19 Dec | The plan and skills still said "three compare boards a day" after the cap became two pages a day | A run could follow the stale cadence | Superseded sections are labelled SUPERSEDED in their heading; skills point to DAILY-PROMPT for cadence | PLAN-AND-LOG 3c and 8, skills |
| E2 | 19 Dec (corrected 20 Dec) | The rule said project skills exist in two copies; the parent folder's `.claude/skills` is a symbolic link to the repo's, so "edit both" ran one edit twice and duplicated a section in topedge-seo-day (20 Dec) | Duplicated rule text in a skill | One folder: edit once; check `ls -la` before scripting an edit over two paths | DAILY-PROMPT 10 (v25) |
| E3 | 19 Dec | Plan section 9 ends on 1 Jan 2027 | Days after that have no rows | On Day 45, write the next plan from the review before running another day | DAILY-PROMPT 0 |
| E4 | repeated | Memory said "section 8 is the live plan" after section 9 replaced it | A fresh session reads the wrong plan | Memory is point-in-time; the plan headings say which section is LIVE | memory, PLAN-AND-LOG headings |
| E5 | 19 Dec | The plan wrote that the December core update "ended ~18 Dec" without Google's completion notice | A merge and content edits went live while the update was still running, against DAILY-PROMPT 11 | An update has ended only when status.search.google.com marks it complete; quote that page in the log | DAILY-PROMPT 11 |
| E12 | 20 Dec | A partial Search Console day (19 Dec: 0 clicks, 466 impressions, not in the "final" data) was read as "0 clicks today, pages deindexed" | Alarm and pressure for panic edits right after a core update; the 20 checked pages were all indexed and clicks held at 8.4 a day through 18 Dec | Check dataState "final" before calling a day; inspect URLs before saying "deindexed"; note Google's signed-out limit past result 30 (from about 16 Dec) in any impressions compare | DAILY-PROMPT 11, 11d |
| E11 | 20 Dec | E5 and DAILY-PROMPT 11 still say the December core update was not confirmed complete; status.search.google.com (incident AXrqxXXdtSjj3672ux7X, read 20 Dec) says "The rollout was complete as of December 18, 2026" | The rule file kept a stale fact; the plan's "ended about 18 Dec" was right in date, though written before Google confirmed it | Quote the dashboard every day; DAILY-PROMPT 0 and 11 corrected in v24 (owner, 20 Dec): complete 18 Dec, New pages may resume 25 Dec | DAILY-PROMPT 0, 11 |
| E6 | Dec | Seven rule files disagreed (FAQ minimum 6 vs none, accordion vs open, Skip if vs Pair it with, paid keyword call, dead links to DAILY-PROMPT 5.15 to 5.17) | Sessions obeyed whichever file they read, so advice flipped day to day | Contradictions fixed 19 Dec; any new conflict is named in the agenda, never resolved silently; files are read in full from disk, never from memory | DAILY-PROMPT 1 |
| E7 | 30 Nov onward | No owner sign-off on any review file (0 of 34 signed; the earlier "7 of 33" count was wrong: those files only had a blank sign-off line) | AI-drafted pages live without a human check, against google-search-policies rule 8 | Sign off within 24 hours or publish less | google-search-policies 8 |
| E8 | 19 Dec | A "50% down" impression reading was judged against the 3 Dec one-day spike (2,098) and partial days | A panic diagnosis of a penalty; the real 11 to 17 Dec change was -31% impressions with clicks flat (61 vs 64), mostly off-target pages | Compare complete weeks only; report buyer and off-target pages apart | DAILY-PROMPT 11 |
| E9 | 19 Dec | The blog SOP skill was cut from 2,146 to 768 lines to make it readable | The owner's hard-won detail was moved out of the file sessions read; the owner objected | Never shorten, split or summarise the blog skill; add detail; read it in parts to the end (restored to 2,373 lines, Phases 4 to 8 added) | DAILY-PROMPT 1 (2a) |
| E10 | 19 Dec | A one-link edit to productPages.ts moved the lastmod and dateModified of all 30 feature pages to today | Fake-freshness signal on 30 pages; Google stops trusting our lastmod | Check `git diff public/sitemap.xml` before commit; hold an edit that re-dates pages you did not change (edit reverted before deploy) | DAILY-PROMPT 10 (shared-date trap), gate 8 |
