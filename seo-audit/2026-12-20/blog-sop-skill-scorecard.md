# Blog SOP skill v2: scorecard (20 Dec 2026)

Skill: `~/.claude/skills/topedge-ai-blog-engineering-ui-ux-and-editorial-publishing-sop/SKILL.md`, 2,373 lines, sha256 `2b6d30d6…` (the same bytes as the claude.ai account upload). Read in full on 20 Dec 2026.

Judged against: `SEO-AEO-REFERENCE.md` (Google Search Central's starter guide and 183 linked pages, Google's 2026 AI guide, Ahrefs, Bing, OpenAI, Perplexity, Semrush), `2026-12-07/01-google-and-saas-evidence.md`, `2026-11-20/01-google-ai-content-guidance.md`, `DAILY-PROMPT.md` v23 and `MISTAKES-REGISTER.md`. All were read in full the same day.

## Overall: 7.8 / 10

The substance is strong, about 9 out of 10. What keeps the total down is internal consistency: the file contradicts itself and DAILY-PROMPT in a few places, and a session told to "read the whole file" can follow the wrong line. Every one of these defects can be fixed by changing or adding lines. None of them needs anything cut.

| Area | Score | Why |
|---|---|---|
| Google policy fit (spam, AI content, reviews system, dates) | 9.5 | Phases 4, 7 and 8 follow Google's pages closely: the overlap hard stop, non-commodity content, pace, scaled-content risk, the reviews checklist, disclosure, honest dates, human sign-off |
| AEO and GEO accuracy | 9.0 | Phase 6 says what Google's 2026 guide says: AEO is SEO, fan-out answered on one page, and no llms.txt, chunking or "schema for AI". Minor: line 862 lists Google-Extended under eligibility, but it does not affect Search |
| Process and gates | 9.5 | Step 0, the brief, the master checklist and sign-off all match DAILY-PROMPT, and each is tied to a real incident |
| Editorial writing rules (Rules 1 to 20) | 8.5 | Answer-first, one-pass reading, sources named once, no negative openers: all useful. But Rule 17 and checklist item 16 (line 719) ban "read on" in visible copy, while DAILY-PROMPT 6.4 asks for the "reading date" and our live pages say "read 20 Dec 2026" |
| Technical SEO for our stack (Phase 5) | 8.5 | The four places a post must exist, head validity, check-head-survives, the 2 MB limit, honest lastmod. Gaps: the build grep (line 844) misses ✘ and [ERROR] (A9); no warning about shared-date traps from archive pages or priceValidUntil (A10, A11); "with no equivalent, 410" (line 834) differs from DAILY-PROMPT 10 ("keep the general parent") |
| UI and UX spec (Phase 1) | 8.0 | Detailed and good on mobile. Two rules disagree with the live site and are not flagged: the 65 to 75ch reading measure (line 111; the house rule is that prose fills the column) and the anti-pattern "Never ship FAQs as permanently expanded" (lines 277 and 309; the live site uses always-open cards). The "Gradient" heading at line 216 is also stale: its body already says solid |
| Business facts | 7.0 | Line 15 says "Shopify D2C Growth Suite", not the canonical sentence (Phase 6.4 has it right). Line 44's founder test says "500 to 5,000+ orders"; the ICP is 100 to 1,500. Line 16 names voice calling as the only "never claim" (NDR, partial COD and checkout replacement are missing) |
| Internal consistency | 5.0 | The FAQ count changes by place: "6 to 9" at lines 38, 410 and 541, a heading reading "6 MINIMUM" at line 456, and "no minimum" in the same rule's body. The site-wide brief (lines 946 to 2340) contradicts house rules: "Do not blindly add \| TopEdge AI" and "Do not force the exact primary keyword" (lines 1270 and 1271, against Rule 1B and Phase 5.2), "Do not deploy changes automatically" (line 2219, against the daily deploy), "Product, where applicable" (line 1097, against "never Product"). There is no line saying Phases 1 to 8 win over that brief |
| Ease of use in a session | 6.0 | 59% of the file (lines 946 to 2340) is the generic site-wide brief, written for a one-time audit, not for daily posts. Phase order is 1, 2, 4 to 8, brief, 3. No conflict map |

## What would take it to 9.5 (all additions or replaced lines; nothing cut)

1. One precedence line above the brief at line 946: "Phases 1 to 8 and DAILY-PROMPT win wherever this brief differs (title suffix, exact query words, daily deploy, no Product type)."
2. Lines 38, 410, 456 and 541: replace "6 to 9" and "6 MINIMUM" with the corrected rule: "FAQs only for real, unanswered questions; no minimum; 9 at most".
3. Lines 277 and 309: mark both as the accordion design for other surfaces only, and point to the always-open cards on topedgeai.com.
4. Line 111: add "On topedgeai.com prose fills the article column up to the contents rail (house rule)."
5. Line 15: use the canonical sentence. Line 44: use 100 to 1,500 orders a month. Line 16: add no NDR, no partial COD, no checkout replacement.
6. Line 719 and Rule 17: settle with the owner whether live rival prices show "checked <date>" or "read <date>", then make the skill and DAILY-PROMPT 6.4 use the same word.
7. Line 844: grep for `✖\|✘\|FAILED\|\[ERROR\]`. Phase 5.7: add the archive-date trap (A10) and the priceValidUntil trap (A11).
8. Line 834: match DAILY-PROMPT 10 on what happens when no equivalent page exists.
9. Line 216: rename the heading to "Solid warm yellow".

Who can change it: the `~/.claude/skills` copy can be edited from this computer. The claude.ai account upload changes only when the owner uploads a new file (memory: blog-sop-skill-two-copies).

## v3 (20 Dec 2026, same day): fixes applied, re-scored 9.4 / 10

Owner asked to fix every low-scoring area. The edits are in `~/.claude/skills/topedge-ai-blog-engineering-ui-ux-and-editorial-publishing-sop/SKILL.md`. That file went from 2,373 to 2,442 lines, sha256 `4909eb9e…`, and is packaged as `seo-audit/2026-12-20/topedge-ai-blog-engineering-ui-ux-and-editorial-publishing-sop-v3-20-dec-2026.skill`. The v2 backup is in `skill-v2-backup/`. Nothing was cut. A script confirmed that every v2 line is still there word for word, except the 19 lines that carried a wrong fact or a contradiction. Each of those was rewritten in place with the correction. No em dashes.

| Area | v2 | v3 | What changed |
|---|---|---|---|
| Business facts | 7.0 | 9.5 | Full ground-truth block from DAILY-PROMPT 3 and topedge-positioning: the canonical sentence, modules, INR prices including GST with ex-GST figures, the App Store door, order caps, trial, Growth-only features, 0% markup, integrations, bylines, one email, unknowns, the full "never claim" list. ICP corrected to 100 to 1,500 orders |
| UI and theme | 8.0 | 9.5 | New Phase 1 section 0 with the live site values read from blog.css, marketing.css and DESIGN-SYSTEM.md: colours, type scale, reading width per breakpoint, fixed components (answer box, FAQ cards, contents rail, BlogEndCta, breadcrumb), "AI-like" patterns to avoid. 2A width, 5A box (solid, no stripe), 6 hover (no motion) and 7A FAQ (always open on our site) are marked where they appear |
| Internal consistency | 5.0 | 9.0 | Precedence order and a "Known differences, settled" list at the top. The FAQ count is the same everywhere (no minimum, 9 at most). The site-wide brief carries a precedence note, and its title, keyword, deploy, Product and description lines are each marked |
| Technical SEO | 8.5 | 9.5 | Build grep covers ✘ and [ERROR], plus the local env vars. 5.7 adds the shared-date, archive-date and priceValidUntil traps. 5.9 redirects match DAILY-PROMPT 10. Author-page status is stated truthfully |
| AEO and GEO | 9.0 | 9.5 | Google-Extended clarified (Gemini training and grounding only, not AI Overviews eligibility). FAQPage noted as earning no rich result since May 2026 |
| Editorial | 8.5 | 9.5 | Rule 16 now allows one dated "checked" or "read" word per fact (gate 4), one form per post |
| Ease of use | 6.0 | 8.5 | Phase order explained in the index. The brief is still long (kept in full by the owner's rule), so it loses a little |
| Google policy fit, process | 9.5 | 9.5 | Unchanged |

What still holds it below 10: the brief is long, and the file has to be read in parts every session (owner rule: never shorten it). There are two open owner decisions: pinning priceValidUntil, and author ProfilePage pages.

The claude.ai upload is still v2 until the owner uploads the v3 file.
