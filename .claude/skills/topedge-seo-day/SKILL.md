---
name: topedge-seo-day
description: Run one TopEdge AI SEO day end to end (Track A blog page audit and fix, Track B landing page, off-page drafts, build, deploy, IndexNow, log). Use when the owner says "Continue TopEdge SEO, Day N" or pastes seo-audit/DAILY-PROMPT.md.
---
> **Precedence (5 December 2026).** `seo-audit/DAILY-PROMPT.md` is the one source of truth for
> the rules. Where this skill disagrees with it, DAILY-PROMPT wins. This file is how-to for its
> page type; it must not restate a global rule, because a restated rule drifts. If you find a
> rule here that contradicts DAILY-PROMPT, fix it here and tell the owner.


# TopEdge AI SEO day

The plan and log live in `seo-audit/PLAN-AND-LOG.md`. The prompt the owner pastes is `seo-audit/DAILY-PROMPT.md`. This skill is the checklist that makes a day repeatable. It never overrides the plan file or the owner's latest message.

## 0. Before anything
1. `git fetch`, `git status -sb`, `git log --oneline -10`. Other sessions push to `update-pricing`; Netlify deploys that branch. If the tree is dirty, tell the owner what is uncommitted first.
2. Read the files DAILY-PROMPT section 1 lists, in full. In PLAN-AND-LOG: all of section 10 (the live plan from 1 Jan 2027; 10.4 is the day rows, 10.5 the ranked list), the newest 3 rows of section 5 (the log) and section 6 (owner items). Sections 1 to 4, 8 and 9 are history. Today's row is the 10.4 row with today's date (Day 45 = 1 Jan 2027). Each weekday has one main job, and some days change no page: DAILY-PROMPT section 0 and the first lines of section 12 say which steps run.
3. Read memory `topedge-seo-plan-nov15` and `feedback-ai-content-people-first`. The plan file wins over memory.
4. Give the owner a five-line status (done per log, today's pages, what you need, blockers), then start.

## 0b. House rules that override the account blog SOP skill (owner, 22 Nov 2026)
- Positioning: read `.claude/skills/topedge-positioning/SKILL.md` before writing any copy that names TopEdge AI. All-in-one D2C software for Shopify stores, built as one suite; single jobs are modules. Never write about positioning itself.
- FAQs are always open: visible cards, no accordion (the blog SOP's accordion rule is replaced).
- Direct answer box: solid light yellow, thin border, no gradient, no left bar.
- Prose fills the article column up to the contents rail; no capped measure leaving an empty band (overrides the SOP's 65 to 75ch rule).
- No monospace or `<code>` styling in articles; paths and file names use the body font.
- Question-first structure (owner, 24 Nov 2026): research real questions (GSC queries, People Also Ask, free keyword tools in DAILY-PROMPT 5.3); the first H2 above the list or body is the main searched question with a one-line direct answer; list entries are numbered "1. Name: best for Y" with a spec box; a "Which X is best for your Y?" section answers long-tail queries in one line each; FAQ heading is "Frequently asked questions about <topic>" (`faqHeading`), numbered questions, answers start with Yes/No or the answer. Full rule: DAILY-PROMPT sections 6.4 and 7; FAQs have no minimum (7.5).

## 0c. Topic boundary and authority (owner, 20 Dec 2026; rule text in DAILY-PROMPT gate 1, gate 5, 11b D2 and 11d)
- Before any New page or new section, apply DAILY-PROMPT 11b D2: it leads to one of our modules, the reader runs a Shopify D2C store in any country, and the topic is inside our own category. Lists of other categories' apps fail, even with a fits box.
- A short buyer search (two to four words) whose owner page sits past position 25 needs earned links and App Store reviews, not a rewrite (11d). Authority is read from Search Console's Links report, never Ahrefs DR.

## 0d. Monday extras (DAILY-PROMPT sections 11 and 11e)
- Sign-up check first: signup clicks, `signup_complete`, and people who connected Shopify or WhatsApp, side by side. PostHog counts only people who allow analytics; the full number is in the dashboard's Admin > Website page. Never write "0 sign-ups" from PostHog alone.
- Internal link pass, how-to: save the 28-day query and page export as `seo-audit/<date>/qp.json`, run `python3 -I seo-audit/tools/internal-links.py dist seo-audit/<date>/qp.json seo-audit/<date>/internal-links.md` on a fresh build, pick receivers and givers by 11e, read each paragraph before adding a link, then run the tool again and check the count rose.
- PostHog funnel: signup_click to signup_complete over the last 28 days, read only; Bing Webmaster AI Performance report when the owner is signed in. Write both into the Monday PLAN-AND-LOG row.

## 1. Data (Search Console and Ubersuggest; OpenSEO is retired since 31 Dec 2026, DAILY-PROMPT 5.3 and 9)
- Google Search Status Dashboard (Ranking history): note any core or spam update in progress before reading Search Console numbers; never judge a page inside a rollout window.
- Search Console (connector once the owner has signed in, otherwise the built-in browser): inspect yesterday's pages; striking-distance list (query + page, country `ind`, last 28 days, minPosition 8, minImpressions 3, query notContains `spa`). Ignore local junk (restaurants, salons, massage).
- Demand and who ranks: Ubersuggest set to India, English (DAILY-PROMPT 9: read the results' date, mind the credits), then the other sources in 5.3. Large exports: parse the saved file with python, do not read it whole.
- Ahrefs site audit in the built-in browser: `https://app.ahrefs.com/site-audit/10574646/overview`. If it shows the public site with "Sign in", tell the owner and move on.

## 2. Track A: blog pages, full audit for each (how many a day: DAILY-PROMPT section 0)
Folder: `seo-audit/<YYYY-MM-DD>/page-audits/<short-name>/`.
0. **Before a word is written (DAILY-PROMPT 12.6 and 7.1):** the deep competitor audit and the exact query phrasing come first, on New days as well as Fix days.
   - Query phrasing: copy it from People also ask or Search Console. It is the title's opening, the H1, the start of the description and first sentence, and on a new page the slug (`how-to-stop-fake-cod-orders-shopify`, not `fake-cod-orders-shopify-india`). Indexed pages keep their slug.
   - Rivals: the top 3 to 5 India URLs from the live SERP (never guessed). Run the on-page tool into `before/` (step 2 below). On a New day, run it with our closest page or the #1 result as the subject.
   - Write `gap.md` in the page folder: keyword-placement gaps (title, H1, H2, first 100 words, URL, alt, anchors), H2 topics and PAA questions they answer and we do not, schema types, links in and out, images and video, word counts, and the cluster (main query, supporting queries, which of our pages owns each). Backlinks only where a tool shows them; otherwise write "not available".
   - Also in `gap.md`: the facts only we have, counted against the top 3, and the one-line prediction (DAILY-PROMPT 12, step 7). The prediction is copied into the log row.
   - The brief is built from `gap.md`. After deploy, re-run the tool into `after/` with the same keyword and rivals.
1. Save `gsc-export-india-28-days.csv` and `gsc-export-all-countries-3-months.csv`.
2. `node seo-audit/tools/onpage-audit.mjs <url> "<keyword>" <folder>/before <comp1> <comp2> <comp3>` with the top 3 India results above us. This is the exploremayank.in free on-page SEO audit tool run locally (https://exploremayank.in/tools/free-on-page-seo-audit-tool/); background it. Read its keyword-placement map, competitor table, headings, links and images sections into `gap.md`.
3. List the real questions for the topic (GSC queries, People Also Ask from the SERP read, question forms from Keyword Planner or autocomplete) with their source; they decide the opening question H2, the "which is best for" H3s and the FAQ (DAILY-PROMPT sections 6.4 and 7.5).
4. Run `seo-audit/PAGE-ANALYSIS-PROMPT.md`; write `analysis-report.html`, render with `node seo-audit/tools/html-to-pdf.mjs`.
5. Re-read every competitor price or feature the page states, on the live page, every billing toggle; date the reading; register new hosts in `src/data/sources.ts`.
6. Implement. On-page standard is DAILY-PROMPT section 7. People-first gate: `node seo-audit/tools/people-first-audit.mjs dist <folder>/people-first --only <route>` before and after; no new flags.
7. Before a New page: the overlap check (DAILY-PROMPT 11b D3 and step 7a) against `seo-audit/QUERY-OWNERS.md`. Same intent as an existing page means improve that page, not publish.

## 3. Track B: landing pages
Only when a plan row names one. Use the `topedge-landing-page` skill; the owner page for each keyword is in `seo-audit/QUERY-OWNERS.md` (the old PLAN-AND-LOG 3b map is history).

## 3c. Track C: compare boards
Only when a plan row names one (the old "three a day" ended). Use the `topedge-compare-board` skill.

## 4. Off-page
The day's item from PLAN-AND-LOG 10.7 and the link plan in DAILY-PROMPT 11d. Thursday is the link day; the weekly article is Monday's (DAILY-PROMPT section 8). Drafts only; the owner sends, submits and signs in. At most 20 sends a week. Do-not-approach list: `seo-audit/2026-11-05/24-outreach-templates.md`.

## 5. Ship
0. **Penalty-safety gate first** (`.claude/skills/google-search-policies/SKILL.md`, owner 26 Nov 2026): update calendar read, `fact-check.mjs` on every changed page with every UNTRACED line resolved, people-first and `content_quality.py`, spam table for the page type, honesty and technical checks. A page that fails any step does not ship.
1. `npm run build:netlify` must exit 0 (run in background; it takes a few minutes).
2. Dist audit of every changed page: title (≤65, ≤60 preferred with suffix), description 110 to 160, one H1, canonical, JSON-LD parses, no Product type, no missing alt, no bare "TopEdge", no em dash.
3. Preview: `preview_start` name `topedge-dist` (port 4190); check each changed page renders, console clean.
4. Commit with the attribution line, push `update-pricing`. One deploy a day unless the owner asks for more. Log-only commits carry `[skip netlify]`.
5. Live check with curl (new text present, HTTP 200), re-run the on-page tool into `after/` with `?v=<date>`.
6. `npm run indexnow:changed -- --submit` on a build of the committed code (DAILY-PROMPT 10); give the owner the full URLs for Search Console Request indexing.
7. Log the day in PLAN-AND-LOG section 5, mark the 10.4 row, update section 6 owner items, and add each page to the sign-off queue in its tier (DAILY-PROMPT section 0). Memory: new facts only.

## Never
- Publish a page whose main query already has an owner in `seo-audit/QUERY-OWNERS.md`, or remove a post without the retire checklist (DAILY-PROMPT section 10).
- Invent a number, a customer result or a competitor fact. Unknown means `[NEEDS REAL DATA]`.
- Write bare "TopEdge", em dashes, or a year in a title unless the page was really rewritten that day (DAILY-PROMPT 7.1).
- Touch the title on /blog/best-whatsapp-apps-for-shopify, or a /compare/* title outside the Track C template (topedge-compare-board skill).
- Change the home page or feature pages beyond factual fixes (DAILY-PROMPT 7.11).
- Turn on slash 301s, paste gtag into index.html, add Product schema, or click Validate fix in Search Console.
