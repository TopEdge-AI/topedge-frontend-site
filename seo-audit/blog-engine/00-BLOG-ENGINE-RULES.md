# Blog engine: how the daily New post is chosen, researched and built

Version 1, 14 December 2026. Owner request: "make rule in proper doc and read from it".

**Where this sits.**
- `seo-audit/DAILY-PROMPT.md` is the rule book and wins over this file.
- This file is the how-to for the **New** page of each day. The Fix page follows PLAN-AND-LOG 9.4 and DAILY-PROMPT, not this file.
- If this file and DAILY-PROMPT ever disagree, follow DAILY-PROMPT and fix this file the same day.

The files in this folder:

| File | What it holds | When to read it |
|---|---|---|
| `00-BLOG-ENGINE-RULES.md` (this file) | How to pick, research, build and refill | Every day that has a New page |
| `01-RIVAL-BLOG-PATTERNS.md` | What Wati, AiSensy, Bitespeed, Updatrr, Getgabs, Kanal and Kaching publish, and what brings them clients | When refilling the calendar (section 6) |
| `02-NEW-POST-CALENDAR-AND-BRIEFS.md` | The dated list of New posts, each with a full brief | Every day that has a New page |
| `rival-sitemaps-<date>.json` | The raw rival post lists behind the study | When refilling |

---

## 1. Which post today

1. Open `02-NEW-POST-CALENDAR-AND-BRIEFS.md`. Today's New post is the **first row with an empty Status**. The date in the row is a guide; order is what matters.
2. **Review days** (PLAN-AND-LOG 9.4 marks them) run no New page.
3. **New-page brake (DAILY-PROMPT section 11):** if it is on, run no New page. Write "Brake" in the day's log and do a second Fix instead.
4. **When the gate (section 2) fails,** write `Skipped: <reason>` in the Status column and take the next row the same day. Never skip a row because it is hard.
5. **When the post ships,** write `Done <date>, <commit>` in the Status column.

At most 3 New pages a week, never two on one day, and none while New pages are paused (DAILY-PROMPT section 0, 19 Dec 2026). More new URLs is the scaled-content pattern Google penalises.

## 2. The gate: four tests, all free

A row is built only if all four pass. Record the proof in `seo-audit/<date>/questions.md`.

| Test | Pass when | Free proof |
|---|---|---|
| a. Buyer, inside the topic boundary | The searcher runs a Shopify D2C store in India (or chooses tools for one), the post leads to a TopEdge AI module they could switch on this week, and the topic is inside our own category (DAILY-PROMPT gate 1, gate 5, 11b D2, 20 Dec 2026). A "best X apps" list for another category fails even with a fits box | The brief's "Product fit" line, checked against the docs and `public/llms-full.txt` today, plus one line naming the module |
| b. Demand | Real people ask it | Any one of: Search Console impressions for the query family; the question in People also ask or "People also search for" in a Google search done by hand; a Google Keyword Planner range above "0 to 10" (owner's Google Ads account, read only); Bing keyword research showing impressions; Google Trends showing non-zero interest in India over 12 months |
| c. Winnable | Small sites hold some of positions 3 to 10 in India | One Google search by hand, in Chrome |
| d. Not owned | No page of ours already gets impressions for the query, and no page of ours answers the same intent (19 Dec 2026: three posts split "best whatsapp app for shopify") | `seo-audit/QUERY-OWNERS.md` first; Search Console query + page (OpenSEO, free calls); grep titles and slugs in `src/data/blogPosts*.ts`; open the live URL. A post under 6 weeks old has no data yet: compare by title and intent. Same intent = improve the old page, skip the row |

**Short buyer searches need authority, not a new post (DAILY-PROMPT 11d, 20 Dec 2026).** If the main query is two to four words and its owner page sits past position 25, the gap is links and App Store reviews: skip the row and note it for the link plan. New slots go to longer, specific questions that a page can win on content.

The trap list in DAILY-PROMPT section 5 still applies. Never target chatbot, bulk sender, BSP or Meta Flows keywords. The broadcast row targets "WhatsApp broadcast from Shopify", never "bulk message sender".

If a row's brief says **Gate**, it names an extra check (usually a fact the owner must confirm). If that fact is not confirmed, skip the row.

## 3. Research with free tools only

The owner will not top up OpenSEO (14 Dec 2026). Its paid calls are **off**: `get_keyword_metrics`, `get_serp_results`, `research_keywords` and every other call that uses credits. Its free calls stay in use: Search Console performance, `inspect_urls`, `submit_indexnow_urls`, `whoami`. On 14 Dec, 179 URL inspections left the balance at 1 credit, so inspections cost nothing.

Run these in order and stop once the gate and brief are covered.

1. **Search Console** (OpenSEO free calls, or the built-in browser where signed in):
   - query + page for the main query and its variants;
   - impressions, position and the page Google shows.
2. **Google search by hand in Chrome:** at most 5 a day across all work, one at a time, never scripted (DAILY-PROMPT section 11). One search per New post, for the main query. Read:
   - the top 5 results and the AI Overview;
   - People also ask (open each);
   - "People also search for";
   - the autocomplete suggestions while typing.
3. **Google Keyword Planner** (owner's Google Ads account, read only, Chrome):
   - volume ranges for the main query and up to 10 variants, India, English;
   - only if the owner is signed in. Never create a campaign or change anything.
4. **Bing Webmaster Tools keyword research** (free, owner's account): Bing volumes, a second opinion. Only if signed in.
5. **Google Trends** (no sign-in): India, past 12 months, for seasonal topics (sale calendar, festivals).
6. **Rival pages:**
   - fetch the top 3 ranking URLs from step 2 and run `seo-audit/tools/onpage-audit.mjs` with them;
   - re-read every rival price and rating on its own page today.

Never guess a volume. Without one, write "volume not measured: <which free proof was used>".

## 4. Building the post (the brief plus these fixed rules)

The brief gives the title, H1, description draft, canonical, query, questions, length, images, links, facts, fit and rivals. These rules apply to every post.

1. **Exact query words** go in the title, H1, slug, the start of the description and the first sentence (DAILY-PROMPT section 7.1). If People also ask uses different words from the brief, use People also ask's words and change the brief.
2. **Length:** the brief's range, taken from what ranking rivals write. Never pad, never cut a real answer.
3. **Opening:** answer the main question in the first screen (DAILY-PROMPT gate 6). A Direct answer box, a short "Read this first" and the main question as an early H2 are the default tools; use the ones this query needs and vary the H2 structure from the last post of the same type (DAILY-PROMPT 7.7). Never a fixed skeleton copied post to post.
4. **Questions:** FAQs only for real questions (the brief's bank, People also ask, Search Console) that the body has not already answered. No minimum and no target count (DAILY-PROMPT 7.5, corrected 19 Dec 2026: the old "6 to 9" here padded posts). Always open, numbered; the heading names the topic.
5. **Images:**
   - real TopEdge AI dashboard screenshots from `public/docs/img/` (the brief names them), cropped to 1200x675 WebP, with alt text describing the screen;
   - the cover in the house share-card style (`scripts/og/`);
   - App Store screenshots in list posts carry the reading date;
   - no stock photos, no AI-made people.
6. **Head tags** (checked in `dist/`):
   - `<title>` is the brief's title plus " | TopEdge AI", 60 characters or fewer;
   - meta description 110 to 160 characters;
   - self-referencing canonical `https://topedgeai.com/blog/<slug>` with no trailing slash;
   - `og:title`, `og:description`, `og:image`, `twitter:card` summary_large_image;
   - robots `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` (the site default; never drop the snippet controls, they keep the page eligible for AI answers).
   - No meta keywords tag: Google ignores it.
7. **Category (our "tag"):** one of the existing blog categories named in the brief. Never a new category for one post.
8. **Schema:**
   - BlogPosting with author and dateModified, BreadcrumbList; FAQPage only when the post has a visible FAQ, with equal text (it gives no rich result since May 2026);
   - ItemList on list posts only;
   - never Product.
9. **Facts:**
   - every number in `src/data/sources.ts` or our catalog, read today;
   - anything else is `[NEEDS REAL DATA]` and blocks publishing;
   - never claim voice calling, NDR handling, partial COD, Meta's WhatsApp Flows or checkout replacement.
10. **Links:**
    - the hub in the first 200 words;
    - the brief's links out, and /pricing;
    - at least 3 links in from related posts, added the same day.
11. **Disclosure:** where TopEdge AI appears in a list or comparison, say near the top that it is our product.
12. **List posts:** every entry has Best for, Skip if, a dated rating with its review count, and plan prices read today. TopEdge AI's place follows DAILY-PROMPT gate 5: #1 with "Pair it with" and one "Not ideal for" line in our own category; not ranked, only a "Where TopEdge AI fits" box, outside it. Getgabs stays #2 on /blog/best-whatsapp-apps-for-shopify (that post only).
13. **Then:** the ten gates and `review/<slug>.md`, build, preview, one deploy, IndexNow (script and OpenSEO), and Request indexing URLs for the owner, all as in DAILY-PROMPT.

## 5. After a post ships

- **Day 14:** check the post with `inspect_urls` (free). If it is not indexed, count it toward the new-page brake.
- **Day 28:** Search Console queries for the post.
  - Queries we did not plan for go into the next Fix of that post (after the 14-day rule).
  - No impressions at all: list it for the next Review day (keep, merge or noindex).
- Record both checks in the calendar's Status column, e.g. `Done 15 Dec, abc123; indexed 29 Dec; 28-day: 40 impr`.

## 6. Refilling the calendar (every 4 weeks, or when 5 rows are left)

Every new row passes test d against `seo-audit/QUERY-OWNERS.md` before it is written into the calendar, not on the day it runs (19 Dec 2026: three rows had to be blocked for overlap or off-target intent).


1. Re-pull rival sitemaps with `python3 seo-audit/tools/rival-sitemaps.py <out.json>` and compare with the last saved file. Only the new slugs matter: they show what rivals started investing in.
2. Pull Search Console questions that are 5 or more words long, with their page (free). Any buyer question we rank badly for, with no good page, is a candidate.
3. For each candidate:
   - write which TopEdge AI module it leads to. No module, no row.
   - check the topic boundary (DAILY-PROMPT 11b D2): reader is an Indian Shopify D2C operator, topic inside our own category. Rival blogs publish outside their category too (shipping, SEO, agencies); copying those topics is how our off-target posts started, so never take a row from a rival list without this check.
   - check it against the trap list.
4. **One post per buyer question, never a cluster in a row (changed 19 Dec 2026).** The old rule "publish clusters of 3 to 5" made several posts on one theme in a row, which is how near-twins appear. A candidate that shares a head term with an existing page becomes a section on that page, not a new row. Space any two new posts on the same topic at least 4 weeks apart, so Search Console shows whether the first one works before the second is written.
5. Write each brief in the same format as `02-...` and add the rows to the end of the calendar. Log the refill in PLAN-AND-LOG.

## 7. What this file does not cover

- Fix pages, landing pages, compare boards, Medium and off-page work: DAILY-PROMPT and the project skills.
- Pricing and alternatives posts: they stay on the Fix line (PLAN-AND-LOG 9.4). New slots go to topics that reach store owners before they have picked a tool.
