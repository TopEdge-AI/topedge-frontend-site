---
name: google-search-policies
description: Check any TopEdge AI page, plan or tactic against Google's spam policies, its AI-content guidance and the people-first rules before publishing. Use before writing or changing any page, when someone asks how to avoid a Google penalty or "AI detection", or when an SEO, AEO or GEO tactic is proposed.
---
> **Precedence (5 December 2026).** `seo-audit/DAILY-PROMPT.md` is the one source of truth for
> the rules. Where this skill disagrees with it, DAILY-PROMPT wins. This file is how-to for its
> page type; it must not restate a global rule, because a restated rule drifts. If you find a
> rule here that contradicts DAILY-PROMPT, fix it here and tell the owner.


# Google search policies for TopEdge AI

The full reading, with Google's sources and dates, is `seo-audit/2026-11-20/01-google-ai-content-guidance.md` (sections 1 to 7). This skill is the short form.

## What Google acts on
- Not AI use. Google: AI content gets "no special gains", and the rater guidelines say generative AI alone does not set the quality rating.
- Low effort, low originality, no added value, filler at the top, templated near-duplicates, and pages produced at scale ("scaled content abuse"), however they were made.
- False or unverifiable claims, fake authors or credentials, and dates moved to look fresh.

## Before publishing any page, answer yes to all
1. Does it carry something only we can say, dated (a price read that day, our rupee arithmetic, a real screenshot, a founder's judgement)?
2. Is every number in `src/data/sources.ts` or our own catalog, with a date?
3. Does it answer its own query fully, without sending the reader elsewhere for the answer (doorway rule)?
4. Is it different in substance from every other page we have on a close query? Check the keyword map and run `seo-audit/tools/people-first-audit.mjs`.
5. Is the byline a real founder, and is the visible "Updated" date moved only because content really changed?
6. Are titles, descriptions, alt text and schema fact-checked (Google names all four)?

## Never
- Rewording by machine to hide AI use, beat a detector or make many pages from one text (Google lists synonymising, translating and "other obfuscation techniques" as scaled content abuse). Editing one page so a founder reads it easily is allowed, with the two skills and limits in DAILY-PROMPT section 7a.
- Deliberate typos, invented stories, invented customer results or quotes, fake reviews or incentivised reviews.
- Hidden text for crawlers, keyword lists, doorway variants (city or industry pages), sneaky redirects, bought links or new link exchanges.
- Paid press-release syndication for links, and the same exact keyword forced into every internal link (link spam and keyword stuffing; internal link rules: DAILY-PROMPT 11e).
- Tactics Google says it ignores: llms.txt for Google, chunking content for AI, rewriting for LLMs, schema added "for AI", seeded mentions.

## The 16 spam policies, one line each
Cloaking, doorway abuse, expired domain abuse, hacked content, hidden text and link abuse, keyword stuffing, link spam, machine-generated traffic, malicious practices (including back-button hijacking), misleading functionality, scaled content abuse, scraping, site reputation abuse, sneaky redirects, thin affiliation, user-generated spam. Plus demotion for many legal or personal-information removals, policy circumvention, and scam or fraud. Our rule for each is in section 7 of the guidance file.

## The penalty-safety gate (owner, 26 Nov 2026): run before every publish, no exceptions
Evidence and Google's sources: `seo-audit/2026-11-26/05-penalty-safety.md`. Sites that grow and then drop to zero almost always did one of: many near-identical pages, pages for keywords not readers, wrong or stale facts, dates bumped to look fresh, bought or traded links, borrowed authority (guest or sponsored content), fake people, hidden text or redirects, or a technical self-harm (stray noindex, wrong canonical). Every step below blocks one of those.

1. **Update calendar and policy watch.** Run `node seo-audit/tools/google-watch.mjs` (DAILY-PROMPT section 11): it reads the dashboard, Google's documentation changelog and the 8 policy pages, and prints every changed line. By hand: https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history. Inside a core or spam rollout, ship planned work but never rewrite a page because its position moved; judge a full week after the rollout ends, comparing the week before the start with the week after the end. Small drops (2 to 4): change nothing. Large drops: self-assess the whole site against the people-first questions.
2. **Fact-check.** Build, then `node seo-audit/tools/fact-check.mjs dist <route> --out seo-audit/<date>/fact-check/<page>.md`. Every UNTRACED number must be (a) our arithmetic shown on the page, re-done by hand, (b) a count or a date, or (c) given a `sources.ts` entry read that day. Read every SOURCE sentence too: a matched number can still sit in a wrong sentence. Titles, descriptions, alt text and schema are in scope (Google names all four). Images: the alt must describe what is really in the image.
3. **People-first and AI-pattern.** `people-first-audit.mjs` before and after (no new flag), plus claude-seo `content_quality.py` on the built HTML (AI-pattern 0, filler 0) and `python3 -I seo-audit/tools/writing-check.py dist <slug> --show`. The editing step and its limits are DAILY-PROMPT section 7a.
4. **Spam policies for the page type.** Landing page: doorway abuse (answers its own query; body shares at most a CTA with sibling pages). Any batch: scaled content (pace: DAILY-PROMPT section 0). Off-page: link spam (no bought, traded or seeded links). Third-party content: site reputation abuse (none on our domain). Scripts: no back-button handlers (`pushState`, `popstate`, `beforeunload` traps).
5. **Honesty.** Real byline (Moksh Patel or Smit Tilva). Visible Updated date moves only for a substantial content change. Competitor facts read that day and dated. An honest-limits section. No partnership, badge or certification on a page or image unless it is verified. **The “Meta Business Partner” badge is verified: the owner confirmed it on 5 December 2026, finding H4 is closed, and it must never be stripped from a page, a footer or a cover image.**
6. **Technical.** `npm run build:netlify` exit 0, dist audit (one H1, one canonical, JSON-LD parses, no Product type), `seo-diff.mjs` shows only intended title, description or H1 changes, sitemap and llms list the page.
7. **Monthly (first session of each month).** Search Console Manual actions, Security issues, AI controls ("Search generative AI: Include") and Page indexing, read only. Log the result in PLAN-AND-LOG.

8. **Human sign-off (owner, 30 Nov 2026; Google: "manually factcheck and review all AI-generated content").** Claude drafts and machine-checks; a person signs off. For every changed page, write `seo-audit/<date>/review/<page>.md` with: the live URL, the title, description, H1, image alt text and every FAQ question as they will ship, each competitor fact with its source link and reading date, and every number the fact-check marked UNTRACED with the sum shown. The same day, add the page to `seo-audit/SIGN-OFF-QUEUE.md`. The owner (or Smit) reads it and the live page within 24 hours and writes "Reviewed <name> <date>" at the top and in the queue. Claude never signs. Every agenda and report lists rows unsigned for more than 24 hours, and the New-page brake that counts Tier 1 rows is DAILY-PROMPT section 0. Log the sign-off in PLAN-AND-LOG. Metadata counts: Google names title, meta description, structured data and alt text as content that must be reviewed too.
9. **Volume cap.** How many pages a day is DAILY-PROMPT section 0 only (at most 3 New pages a week, never two on one day); no batch of pages that share a template body (scaled content abuse: "many pages without adding value"). A day that touches more pages may only make factual corrections on the extra ones.
10. **No machine-made authority.** No AI-generated headshots, invented author profiles or credentials (Google names these). Bylines stay Moksh Patel or Smit Tilva, who sign off the page. AI-generated images get labelled (IPTC DigitalSourceType TrainedAlgorithmicMedia) once the owner lists which covers are AI-made.
11. **How it was made.** Google suggests a disclosure where a reader might ask "How was this created?". The wording is the owner's decision (open item in PLAN-AND-LOG section 6); until it is set, never claim on a page that a person wrote or tested something they did not.

Google's own pages, re-read 30 Nov 2026: developers.google.com/search/docs/fundamentals/using-gen-ai-content, .../creating-helpful-content, .../essentials/spam-policies, and the 8 Feb 2023 post "Google Search's guidance about AI-generated content". AI use is not penalised; low-effort, unreviewed, inaccurate or mass-produced pages are.

## If asked "how do we stop Google detecting AI?"
Say plainly that Google does not penalise AI use, that rewording to evade is what its spam policy names, and that the method is the checklist above. Point to the guidance file.

On "AI watermarks": hidden characters can be found and removed (`clean-user-facing-text`; our 52 posts had none on 24 Dec 2026). The statistical watermark Anthropic described on 14 Aug 2026 lives in word choice. Light edits do not remove it, no public tool can check for it, and nothing Google publishes says Search uses it. Do not spend time on it.
