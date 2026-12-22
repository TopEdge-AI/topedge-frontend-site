# TopEdge AI SEO: every document we work from (index, 19 Dec 2026)

One page that says which file does what, in the order a day uses them. If two files disagree, the higher row wins.

## 1. Rules (what is allowed)

| # | File | What it is | When read |
|---|---|---|---|
| 1 | `seo-audit/DAILY-PROMPT.md` (v21) | **The only rule book.** Day type, gates, truth rules, keyword rules, on-page standard, off-page, tools, build and deploy, retiring a page, Google updates, Mondays, App Store listing | Pasted to start every day |
| 2 | `seo-audit/MISTAKES-REGISTER.md` | Every real mistake on this project, its damage, and the check that now stops it | Every day, before the agenda |
| 3 | `seo-audit/QUERY-OWNERS.md` | One owner page per search; pages retired by merge | Before planning any page; Monday cannibalisation check |
| 4 | `seo-audit/SEO-AEO-REFERENCE.md` | Google, Bing, AI search and App Store guidance compared with our site; section 16 is the per-page checklist | Every day, sections 1 to 4 and 16 |
| 5 | `CLAUDE.md` (repo root) | claude-seo phases; no Helmet outside a page | Every site change |
| 6 | `.claude/skills/*/SKILL.md` | How-to per page type: `topedge-seo-day`, `topedge-landing-page`, `topedge-compare-board`, `topedge-positioning`, `google-search-policies`. Two copies (repo and parent folder): edit both | When that page type is touched |

## 2. Plan (what to do today)

| File | What it is |
|---|---|
| `seo-audit/PLAN-AND-LOG.md` section 9 | **The live plan**, Days 20 to 45 (to 1 Jan 2027). 9.4 is the day table |
| `seo-audit/PLAN-AND-LOG.md` section 5 | Daily log, newest first; every change and its commit |
| `seo-audit/PLAN-AND-LOG.md` section 6 | Open items for the owner |
| `seo-audit/PLAN-AND-LOG.md` 1 to 4 and 8 | History only (labelled SUPERSEDED); 3b landing map still live |
| `seo-audit/blog-engine/00-BLOG-ENGINE-RULES.md` | How the daily New post is chosen (4 tests, test d = overlap) |
| `seo-audit/blog-engine/02-NEW-POST-CALENDAR-AND-BRIEFS.md` | New post queue; blocked and check-first rows marked 19 Dec |
| `seo-audit/medium/QUEUE.md` | Daily Medium article queue |
| `seo-audit/PAGE-ANALYSIS-PROMPT.md` | How a Fix page is analysed |

## 3. Evidence (why the rules exist; never rules themselves)

| File | What it shows |
|---|---|
| `seo-audit/2026-12-19/CANNIBALIZATION.md` | 29 queries split across 2+ of our pages; the merge decision |
| `seo-audit/2026-12-07/01-google-and-saas-evidence.md` | Google guidance behind the gates |
| `seo-audit/2026-11-20/01-google-ai-content-guidance.md` | AI content: people-first, not undetectable |
| `seo-audit/2026-12-14/impressions/ROOT-CAUSE-AND-SCALE-PLAN.md` | Why early impressions were junk; the scale plan |
| `seo-audit/2026-12-19/GSC-REQUEST-INDEXING.md` | All sitemap URLs for Request indexing, buyer pages first |
| `seo-audit/app-store-listing/` | Shopify App Store copy, images, rank tracker |

## 4. Tools (run them, do not estimate)

| Command | Checks |
|---|---|
| `npm run build:netlify > log 2>&1; echo "EXIT $?"` then `grep -c "✖\|FAILED" log` | Whole build; must be EXIT 0 and 0 fail lines |
| `npm run check:blog` | 3 links in and out per post, sources, no em dash |
| `node seo-audit/tools/people-first-audit.mjs dist <out> --only <route>` | Scaled or low-effort patterns; no new flags allowed |
| `node seo-audit/tools/fact-check.mjs dist <route>` | Every number traced to a source |
| `node seo-audit/tools/seo-diff.mjs dist <out> --only <routes>` | Only intended title, description, H1 changes |
| `node seo-audit/tools/onpage-audit.mjs ...` | Our page against real SERP rivals |
| `BASE_URL=https://topedgeai.com node scripts/check-head-survives.mjs` | Canonical, robots and schema survive JavaScript, live |
| `npm run indexnow:changed -- --submit` | IndexNow for changed URLs only |
| claude-seo `drift_baseline.py` / `drift_compare.py` | Before and after snapshot of each changed page |

## 5. A day in one line each

1. Paste DAILY-PROMPT. 2. Read MISTAKES-REGISTER, QUERY-OWNERS, plan 9.4, last 3 log rows. 3. Agenda. 4. Losing-pages check. 5. Fix page (14-day rule checked) and New page (overlap check 7a). 6. Gates and review files. 7. Build, grep the log, diff, commit only our files. 8. Push, live checks, IndexNow, drift compare. 9. Log in section 5, Request-indexing URLs to the owner. 10. Medium article and App Store check.
