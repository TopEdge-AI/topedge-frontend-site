# Foundation audit: rules, skills, plan, posts and site (19 Dec 2026)

Owner's question: impressions look about 50% down, Claude keeps making posts like old ones, advice keeps changing. Find everything that is wrong.

Nothing on the site or in the rule files was changed by this audit. Every item says where it was measured.

## 0. The short answer

1. **The 50% drop is not proven.** The saved Search Console data runs to 13 Dec. It shows impressions at a record through 10 Dec: 9,308 in the week of 30 Nov to 6 Dec, and about 1,385 a day on 7 to 10 Dec. Nothing after 13 Dec could be read, because the Search Console token in `.env` is rejected (`invalid_grant`). The likely misreadings are a comparison with September (Maps junk), the last 3 partial days, or a weekend.
2. **The published blog posts are not copies of each other.** Across 52 posts, the median share of repeated 5-word runs between two posts is 0.25% and the highest is 15.7%. Only 2.4% of impressions (305 of 12,534) went to a second page of ours for the same query.
3. **The real duplicates are elsewhere:**
   - 25 festival pages share 52% of their sentences with each other (71% with the festival name blanked), and 21 of the 25 are not indexed.
   - Two compare boards share 64.5% of their text.
   - 10 upcoming calendar rows would have created new overlap.
4. **The root cause of "suggesting this, then that" is the rule system, not one bad post.**
   - Seven rule files contradict each other on the same points.
   - A session must read about 5,000 lines before it starts work, so it runs out of room and loses rules.
   - The blog skill's research rule has no "do we already have this page?" step.
5. **The biggest Google-policy risks are the ranking rules, not duplication:**
   - "TopEdge AI is always #1, best overall" on every list, including the order-tracking list.
   - Getgabs held at #2 in return for a backlink, with "never mention why".
   - No human sign-off on any page since 9 Dec.
6. **Impressions are fragile.** Five off-target posts (Shopify SEO experts, shipping aggregators, RTO meaning, development companies, profitable ecommerce) carry about half of all impressions and almost no buyers. If one of them slips, the total falls hard without any penalty and without losing a single customer.
7. **Technical plumbing is clean.** Do not spend time there.

## 1. Did impressions really drop? (Severity: decide first)

Measured from `seo-audit/2026-11-05/data/gsc-daily-16mo.json` and `seo-audit/2026-12-14/impressions/page-date-p1..p3.json`. Weeks run Monday to Sunday. Page sums run 10 to 35% above site totals, so read the trend.

| Week | Impressions | Clicks |
|---|---|---|
| 28 Sep to 4 Oct | 2,556 | 16 |
| 12 to 18 Oct | 1,325 | 15 |
| 2 to 8 Nov | 1,905 | 10 |
| 16 to 22 Nov | 5,809 | 46 |
| 23 to 29 Nov | 7,052 | 37 |
| 30 Nov to 6 Dec | **9,308** | 44 |
| 7 to 10 Dec (4 days) | 5,542 | 47 |

**Losses, 13 to 26 Nov against 27 Nov to 10 Dec:** 93 pages gained and 38 lost. The losses total only 1,618 impressions.

| Page | Before | After | Cause |
|---|---|---|---|
| /blog/zoko-alternative-shopify-india | 1,616 | 993 | Lost deep long-tail queries; position held |
| / (home) | 403 | 114 | Maps junk running out |
| /blog/kanal-whatsapp-alternative-shopify | 284 | 32 | Demand for "getkanal alternatives" stopped; position held at 2 to 3 |

**Google updates, confirmed by web search:**
- November 2026 core update, 10 to 24 Nov: impressions tripled.
- December 2026 spam update, 8 to 9 Dec: no hit.
- December 2026 core update, started 2 Dec: Google confirmed the start date on 16 Dec, and the update was expected to run to around 23 to 30 Dec. No completion notice found.

**Mistake found:** `PLAN-AND-LOG` 9.4 rows 32 and 33 say the core update "ended ~18 Dec". That is unconfirmed. The 19 Dec merge (301) and the 19 Dec content edits were therefore made while the update was still running, against DAILY-PROMPT section 11 ("judge no positions and make no panic edits").

**To settle the drop:**
1. Open Search Console, Performance, Compare: 6 to 12 Dec against 29 Nov to 5 Dec (complete weeks), Pages tab.
2. Check /blog/shopify-seo-experts and /blog/best-shipping-aggregators first. Together they held about 39% of impressions on 7 to 10 Dec.
3. Renew the API token (`node scripts/gsc-auth.mjs`, which needs your Google sign-in) so daily sessions can read the data themselves.

## 2. The rule system: why advice keeps changing (Severity: Critical, root cause)

### 2.1 The rule files contradict each other

DAILY-PROMPT says it wins, but a session acts on the file it is reading. Every pair below is a live contradiction a session can obey either way.

| Topic | File A says | File B says |
|---|---|---|
| FAQ count | Blog SOP rule 4: "6 minimum, never fewer". `blog-engine/00` 4.4: "6 to 9 FAQs" | DAILY-PROMPT 7.5: "No minimum. FAQ rich results ended" |
| FAQ design | Blog SOP Phase 1 rule 7: collapsed click-to-expand accordion | Blog SOP Phase 2 intro, topedge-seo-day and DAILY-PROMPT 7.5: always open, no accordion |
| Our own list entry | `blog-engine/00` 4.12: "Our own entry gets a Skip if too" | DAILY-PROMPT gate 5 and SOP rule 5: "Pair it with", never "Skip if" |
| Where a rival is better | DAILY-PROMPT gate 4: "a real drawback of TopEdge AI; a real case where the rival is better". SOP checklist item 7 and DAILY-PROMPT 6.4: "where the other option is better" | DAILY-PROMPT gate 5, the same section: rivals never framed as better |
| Compare boards | topedge-compare-board skill: `betterPick` field (where the rival fits better) | Always-#1 rule |
| Pages a day | DAILY-PROMPT 0: one New plus one Fix post a day | google-search-policies rule 9: "At most one rewritten or new blog post ... a day" |
| Paid keyword calls | Blog SOP rule 1: "one get_keyword_metrics call" | DAILY-PROMPT 5.3: never call get_keyword_metrics (paid) |
| Dates in copy | topedge-compare-board: description with "read <date>" | Blog SOP rule 17: no "read" in visible copy |
| Query owner map | DAILY-PROMPT 5.1: owner is `primary_keyword` in `2026-11-10/01-page-by-page-audit.csv` | DAILY-PROMPT 11b D3: owner is `QUERY-OWNERS.md` |
| Rule references | Blog SOP line 388 and topedge-seo-day: "DAILY-PROMPT 5.15 to 5.17", "5.16" | Those sections do not exist (section 5 has 8 items), so the session improvises |
| llms.txt | Global CLAUDE.md: run seo-agentic (llms.txt, Markdown delivery) on every change | DAILY-PROMPT 7.12: do not spend time on llms.txt |

**Also:** the `.skill` file in Downloads is an older copy (three loose files, "two core phase"). The installed skill (`~/.claude/skills/...SKILL.md`, 2,146 lines) is different, so editing the Downloads copy changes nothing.

### 2.2 Too much to read before any work

A daily session is told to read:
- DAILY-PROMPT, 303 lines
- PLAN-AND-LOG, 665 lines (about 120 lines are required: section 9, the newest log rows and section 6)
- SEO-AEO-REFERENCE, 772 lines (sections 1 to 4 and 16 daily)
- MISTAKES-REGISTER and QUERY-OWNERS
- blog-engine 00 and 02, 583 lines
- the blog SOP, 2,146 lines and 119 KB
- 5 project skills
- yesterday's folder, plus claude-seo skills

That is about 5,000 lines before any SERP read, build or deploy. Long sessions get compacted, and whatever was summarised away (an owner rule, an overlap block) stops being followed. That is the "says this, then says that" pattern.

### 2.3 The blog skill has no "do we already have this?" step

- SOP rule 1, research, lists queries, the core question, FAQs and proof. It never says to check QUERY-OWNERS, grep existing posts or open the live page.
- Cannibalisation appears only once, as item 13 in a technical checklist at line 1018.
- The overlap gate exists only in DAILY-PROMPT 11b D3 and blog-engine gate d. A session that loads only the skill (for example "write a post about X") skips it entirely.

### 2.4 The calendar method creates overlap

- `blog-engine/00` 6.4 says to group candidates into clusters of 3 to 5 and publish one cluster at a time. Publishing five posts on one theme in a row is how near-twins are made.
- The 14 Dec calendar was filled from rival topic lists (Wati, Kanal, Getgabs). Those sites have a hundred times our authority, and their topics overlap our feature pages.
- 10 of the remaining rows overlap an existing page of ours:

| Row | Topic | Already covered by |
|---|---|---|
| 37 | Utility vs marketing templates | An H2 on /whatsapp-templates and on template-rejected |
| 39 | Segmentation | /features/audience-crm and its docs guide |
| 42 | Broadcast | /features/campaigns |
| 46 | Coexistence | The 15 Dec app-vs-API post has the H2 |
| 47 | COD vs prepaid | An H2 in cod-to-prepaid |
| 49 | Where is my order | The order-notifications page and the tracking post |
| 52 | Profit and loss | /features/profit-loss, the same reason row 33 was skipped |
| 53 | Messaging limits | Same as row 43; fold the two into one |
| 54 | Shipping update templates | 5 pages already |
| 56 | Glossary | Off-target |

- Rows 44, 48 and 50 need an overlap check before writing. Only 38, 41, 43 and 51 are clear.

### 2.5 Everything is edited all the time

- 352 commits since 15 Oct.
- One New post plus one Fix rewrite every day, a Medium article every day, and a deploy every day.
- Most "best", pricing and alternative posts were rewritten in the 26-day plan, during two core updates.
- With this much change it is impossible to tell what helped, and Google sees a site that never settles.

### 2.6 Every post has the same skeleton

- The SOP makes these mandatory on every post: Direct answer, Read this first, core-question H2, list, decision framework, 6 to 9 FAQs and insight callouts.
- The result:
  - posts of 3,000 to 6,500 words of raw HTML (median body 1,778 words);
  - the same "Run cart recovery on your Shopify store" sign-up box on 51 of 52 posts, including the SEO experts, shipping and RTO meaning posts;
  - the same RTO calculator block pasted into 3 posts.
- Phase 1 of the SOP says "do not force every post into the same layout". Phase 2 then forces it.

## 3. Google policy risks (Severity: High)

| # | Risk | Evidence | Fix |
|---|---|---|---|
| P1 | **TopEdge AI "Best overall" #1 on every list.** The reviews system judges best-of pages on first-hand, balanced evaluation, and a seller ranking itself first everywhere is the pattern it demotes | `best-shopify-order-tracking-app`: "1. TopEdge AI: Best overall order tracking app". `best-shopify-marketing-apps` and `best-cod-app-for-shopify-india` do the same. TopEdge AI sends WhatsApp order updates; it is not a tracking-page app | Keep TopEdge AI first only where it truly is the category (WhatsApp for Shopify, COD confirmation). In other lists, put it in a "where TopEdge AI fits" box, not as "Best overall" #1. Restore real "Skip if" and "who should pick X instead" lines |
| P2 | **Getgabs fixed at #2 for a backlink, "never mention why"** | DAILY-PROMPT 3; memory `topedge-link-exchange-partners` ("tied to a backlink with Getgabs"). DAILY-PROMPT's own gate 5 says any place agreed for a link needs `rel="sponsored"` | Either rank Getgabs on merit and drop the fixed slot, or disclose it and mark the links `rel="sponsored"`. The current setup breaks our own gate 5 and Google's link-scheme policy |
| P3 | **Link-exchange listicles** | `/blog/best-shopify-upsell-apps` (Candy Rack #1 for a link) and `/blog/shopify-seo-experts` (Rahul #2 for a link). The SEO experts post is also the biggest off-target page (3,609 impressions, 1 click in 28 days) | Mark the exchange links `rel="sponsored"` or end the exchange. Stop investing in these posts |
| P4 | **No human review since 9 Dec** | 33 review files from 1 to 19 Dec; 7 signed ("Reviewed <name>"), none after 9 Dec. google-search-policies rule 8 says an unsigned page reverts after 48 hours, which never happens | Either sign off (10 minutes a page) or slow publishing to what can be signed off |
| P5 | **Festival pages are templated at scale** | 25 pages in one commit on 1 Nov. 52% of sentences shared word for word (71% with the name blanked); 24 of 25 use the same H2 skeleton; 21 of 25 not indexed | Fold them into /whatsapp-festival-templates. Keep separate pages only for the 4 that are indexed and earn impressions; 301 or noindex the rest. Needs your yes |
| P6 | **Medium every day** | DAILY-PROMPT 8, SOP Phase 3 | Allowed as written (new text, disclosure, one link). Lower it to the weekly pieces you will actually post; a daily rewrite of our own posts is another volume engine |

## 4. Overlap that does exist (Severity: Medium)

Search Console, 28 days to 16 Dec, from `2026-12-19/gsc/query-page-28d.json`. Shared text measured on the 19 Dec build.

| Pages | Evidence | Recommendation |
|---|---|---|
| /compare/topedge-vs-wati-vs-aisensy and /compare/topedge-vs-wati-vs-interakt-vs-aisensy | 64.5% shared text. For "wati vs aisensy" the 4-way board sits at position 39.5 and the 3-way at 26.0 | Merge the 3-way into the 4-way with a 301 (your yes needed) |
| /blog/what-is-ecommerce-automation-shopify-whatsapp and /blog/whatsapp-automation-for-shopify (owner) | Both show for "whatsapp marketing automation for ecommerce" (53.4 and 40.7). The what-is post is 1,014 words with no FAQs | Merge into the owner with a 301 (your yes needed). Not before 2 Jan: the owner page changed on 19 Dec (14-day rule) |
| /blog/shopify-automation-checklist-whatsapp-cart-recovery | 0 impressions in 28 days; same intent as /docs go-live checklist | Merge or noindex (your yes needed) |
| /compare/alternatives ("Top 10 WhatsApp Alternatives") | Shows for "zoko alternative" at 54.5, against the blog owner | Make it a compare hub, not a top-10 list |
| /tools/best-whatsapp-tool-for-shopify | "best" in slug and H1, against the owner post; not in QUERY-OWNERS | Change the H1 (keep the slug) |

**QUERY-OWNERS.md errors:**
- Link-only pages that still use the owner's words in their title or H1:
  - /features/cod-confirmation is titled "Shopify COD App", against the best-cod-app owner.
  - /whatsapp-abandoned-cart-recovery-app.
  - the what-is-automation post.
- Missing groups:
  - order updates and templates
  - Meta templates
  - AI chatbot against /features/ai-brain
  - opt-in
  - "rto rate"
  - /whatsapp-app-for-shopify
  - festival hub against its pages
  - segmentation, broadcast, and profit and loss (owned by feature pages)
- The "Retired by merge" table is missing fake-cod-orders-shopify-india (10 Dec).

## 5. Technical (Severity: Low; plumbing is clean)

Measured live with curl on all 184 sitemap URLs and 55 redirect sources, plus `check-head-survives.mjs` against the live site.

- **Passes:**
  - all 184 sitemap URLs return 200, with one canonical that equals the sitemap URL;
  - no noindex page is in the sitemap;
  - every 301 is one hop to a 200; every 410 returns 410;
  - no orphan pages; robots.txt and llms.txt are clean;
  - the head check exits 0.
- **Fix, Low priority:**
  - About 12 redirects go to a general page instead of an equivalent one (soft-404 risk):
    - /cod-confirmation-whatsapp goes to /features/journeys; point it to /features/cod-confirmation.
    - /whatsapp-cart-recovery goes to /features/journeys; point it to /whatsapp-abandoned-cart-recovery-app.
    - /lp/cod-confirmation goes to /whatsapp-app-for-shopify; point it to /features/cod-confirmation.
    - /features/live-chat, /features/inbox, /security, /solutions* and /ai-chatbot go to /features.
    - /blog/evolution-of-ai-business-communication goes to the chatbot post.
    - two "ai-automation-...-2025" posts go to how-to-automate.
    - The rest are listed in `/private/tmp/claude-501/s/527740480960/scratchpad/tech/`.
    - Where there is no equivalent page, return 410.
  - `dist/features/flow-builder.html` links to a URL that now redirects; point it at /blog/whatsapp-automation-for-shopify.
  - `http://www` takes 2 hops (netlify.toml 20 to 26).
  - /blog/page/2 to 5 and the 6 category pages get a new lastmod with every new post; drop them from the sitemap or stop bumping them.
- **Owner check, High until done:** Search Console > Settings: confirm the site is not excluded from generative AI features (SEO-AEO-REFERENCE 15 #8, never checked).

## 6. What not to do

- Do not delete or 410 blog posts to "clean up". They are not copies, and 115 of 115 buyer and core pages are indexed.
- Do not rewrite titles or structures sitewide while the December core update may still be running. Wait one full week after Google marks it complete, then compare complete weeks.
- Do not judge any page on the last 3 days of data.
- Do not publish more pages of a kind that is not getting indexed.

## 7. The fix list, in order

| # | Fix | Severity | Who | Where measured |
|---|---|---|---|---|
| 1 | Read the real trend: compare complete weeks in Search Console; renew the API token | Critical | Owner (sign-in) | `.env` token rejected; saved data ends 13 Dec |
| 2 | Pause New pages until the core update is confirmed done plus 7 days, then restart at 3 a week, not 7 | Critical | Rule change | Sections 1, 2.5 |
| 3 | Make one rule file that is short and wins outright: fix every contradiction in 2.1, delete the dead references, and make the other files point to it instead of restating it | Critical | Claude, with your yes | Section 2.1 |
| 4 | Put the overlap check inside the blog SOP's rule 1 and inside blog-engine gate d as a hard stop; remove "clusters of 3 to 5" | Critical | Claude | Sections 2.3, 2.4 |
| 5 | Block calendar rows 37, 39, 42, 46, 47, 49, 52, 53, 54 and 56 | High | Claude | Section 2.4 |
| 6 | Change "always #1, Best overall" to #1 only in our real category, with honest Skip-if lines | High | Your decision | Section 3, P1 |
| 7 | Getgabs #2 and the exchange links: rank on merit, or disclose and mark `rel="sponsored"` | High | Your decision | Section 3, P2 and P3 |
| 8 | Human sign-off, or fewer pages | High | Owner | Section 3, P4 |
| 9 | Fold the festival pages into the hub | High | Your yes | Section 3, P5 |
| 10 | Merge the 3-way board; merge the what-is post (after 2 Jan); decide on the cart checklist | Medium | Your yes | Section 4 |
| 11 | Complete QUERY-OWNERS.md | Medium | Claude | Section 4 |
| 12 | Remove the mandatory FAQ count and the fixed skeleton from the SOP; vary the sign-up box by topic | Medium | Claude | Section 2.6 |
| 13 | Redirect clean-up, the flow-builder link, the hub lastmod | Low | Claude | Section 5 |
| 14 | Check the generative AI features setting in Search Console | High until checked | Owner | Section 5 |

Working files: `/private/tmp/claude-501/s/527740480960/scratchpad/` (gsc, overlap, tech).

## 8. Live Search Console, read 19 Dec 2026 (built-in browser, owner signed in, read only)

**Daily impressions, last days:**
- 3 Dec: 2,098 (one-day spike)
- 7 to 10 Dec: 1,335, 1,300, 1,237, 1,234
- 11 Dec: 1,022
- 12 to 17 Dec: 834, 772, 933, 885, 811, 823

**The two latest 7-day windows:**

| Window | Impressions | Clicks | CTR |
|---|---|---|---|
| 4 to 10 Dec | 8,790 | 64 | 0.7% |
| 11 to 17 Dec | 6,080 | 61 | 1.0% |

**Verdict:**
- The fall is real: -31% in a week, starting 11 Dec, and about -60% only against the 3 Dec spike.
- Clicks did not fall.
- More than half the lost impressions are off-target pages:
  - shipping aggregators: about -900 including its #anchor rows (position 6.8 to 9.2);
  - RTO meaning: -189;
  - profitable ecommerce: -155;
  - trending products: -94;
  - Facebook ads cost: -55;
  - development companies: -64.
- Buyer pages that lost:
  - gokwik-pricing -317, but its position improved from 8.9 to 5.1 and clicks rose, so that is demand, not ranking;
  - aisensy-pricing -152 (7.9 to 9.9);
  - interakt-pricing -126 (8.6 to 15.2);
  - zoko-alternative -93;
  - how-to-reduce-rto -59.
- The December core update started 2 Dec and has no completion notice yet. A drop that begins 11 Dec during an update gets judged one week after Google marks it complete (DAILY-PROMPT 11), not now.

**Other checks:**
- Manual actions: none.
- Settings, AI controls: "Search generative AI: Include" (finding 15 #8 is closed).
- Page indexing (updated 14 Dec): 186 indexed, 80 not.
  - Discovered, currently not indexed: 26. These are 21 festival pages and 8 docs (go-live-checklist, order-status-updates, segment-your-customers, whatsapp-service-window, and the analytics, audience-crm, orders and settings-billing references).
  - Crawled, currently not indexed: 8. Among them /blog/whatsapp-business-app-vs-api-shopify, published 15 Dec; recheck it on 29 Dec.
  - Soft 404: 1 (/features/campaigns/).
  - Duplicate with a Google-chosen canonical: 1 (dash.topedgeai.com/docs/).
- Festival pages over 3 months:
  - hub 105 impressions;
  - christmas 384 impressions, 8 clicks;
  - new-year 46;
  - makar-sankranti-pongal 44;
  - diwali 8;
  - holi 1 and vasant-panchami 1;
  - the other 18: 0.

## 9. Changes made on 19 Dec 2026 (rule files only, no site change)

- Calendar rows 37, 39, 42, 46, 47, 49, 52, 53, 54 and 56 blocked with reasons.
- `blog-engine/00`:
  - FAQ has no minimum;
  - the opening is answer-first without a fixed skeleton;
  - robots keeps the snippet controls;
  - FAQPage only when a FAQ exists;
  - "clusters of 3 to 5" replaced by one post per question, with same-topic posts 4 weeks apart.
- DAILY-PROMPT section 1: strict rule to read every file in full from disk, never from memory. Section 5.1: QUERY-OWNERS.md is the only owner map.
- Project skills, both copies (`diff -q` clean): dead "DAILY-PROMPT 5.16" links fixed, the year-in-title rule aligned, and the volume cap points to DAILY-PROMPT section 0.
- Blog SOP skill (owner, later on 19 Dec: never shorten it): rebuilt from the 2,146-line backup with every line kept. Only 14 lines were corrected (FAQ minimum, gradient, dead references, paid keyword call, the year rule, the ranking rule). 241 new lines add Phase 4 (overlap, intent, demand, brief), Phase 5 (technical SEO for our stack), Phase 6 (AEO and GEO), Phase 7 (ranking and reviews) and Phase 8 (master checklist and human sign-off). Now 2,373 lines. A package for the owner is in Downloads: `topedge-ai-blog-engineering-ui-ux-and-editorial-publishing-sop-v2-19-dec-2026.skill`.
- MISTAKES-REGISTER: rows B9, B10, E5 to E8. QUERY-OWNERS: 7 new owner rows, the fake-cod slug change, and the open conflicts listed. Both Downloads copies match.
- **Owner yes in chat, 19 Dec 2026, applied (DAILY-PROMPT v22):**
  - **Pace:** at most 3 New pages a week. New pages are paused until Google marks the December core update complete, plus 7 days.
  - **Ranking:** TopEdge AI is #1 only in its own category, with a "Not ideal for" line. Outside it, TopEdge AI is not ranked and gets a "Where TopEdge AI fits" box.
  - Changed in DAILY-PROMPT 0, gates 4 and 5, and 6.4; blog SOP; blog-engine 00; google-search-policies (both copies); SEO-AEO-REFERENCE 6; memory.
- **Still waiting for the owner:** Getgabs at #2, the festival fold, the 3-way board merge, and sign-off.
