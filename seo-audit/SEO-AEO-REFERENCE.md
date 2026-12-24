# SEO, AEO and GEO reference for TopEdge AI (version 1, 19 December 2026)

**What this is.** One reference, read before any page is planned, built or fixed. It summarises
what Google, Ahrefs, Bing, OpenAI, Perplexity, Semrush and Shopify publish about ranking and AI
answers, compares each rule with what topedgeai.com does today, and lists what to change.

**Where it sits.** `seo-audit/DAILY-PROMPT.md` stays the rule book and wins on any conflict. This
file is the knowledge behind those rules. If you find a rule here that DAILY-PROMPT does not carry
and it matters, propose it to the owner. Do not act on it silently.

**How it was made.** On 19 December 2026 we downloaded the Google SEO Starter Guide and every
Search Central page it links to, plus one more level of links: 184 pages, about 342,000 words. All
of those pages were read, in 7 groups:

- fundamentals and policies
- ranking and monitoring
- search appearance
- structured data
- crawling and indexing
- JavaScript, crawlers and site operations
- ecommerce

Pages for formats we do not publish, such as recipes, jobs, AMP and vacation rentals, are noted in
section 13 only. We also read the 9 Ahrefs SEO guide chapters, Ahrefs, Semrush, Bing, OpenAI and
Perplexity material on AI answers, the Shopify article on SEO best practices, and the Shopify App
Store rules.

Everything here is paraphrased. Each figure gives its source. Where two sources disagree, Google's
own documentation decides for Google Search.

**Re-read schedule.** Re-check the Google sources when the Search Status Dashboard shows a core
update, and at least every 3 months. Then update the "Checked" date in section 0.

---

## 0. Sources and dates

| Source | What it gave | Checked |
|---|---|---|
| Spam policies, helpful content, AI features guide, AI content, core updates, and the new ranking and attribution pages (Google) | Section 20; watched daily by `tools/google-watch.mjs` | 24 Dec 2026 |
| developers.google.com/search/docs/fundamentals/seo-starter-guide and the 183 pages it links to (two levels) | All Google rules below | 19 Dec 2026 |
| developers.google.com/search/docs/fundamentals/ai-optimization-guide (same page as /appearance/ai-features) | Google's own AEO/GEO guidance | 19 Dec 2026 |
| Search Central blog, 28 Aug 2026: site reputation policy update | EEA split of manual actions, from 30 Aug 2026 | 19 Dec 2026 |
| Search Central blog, 30 Oct 2026: shared AI training control | IETF AIPREF token, Google support planned for 2027 | 19 Dec 2026 |
| ahrefs.com/seo plus 9 chapters (basics, how search works, keyword research, content, on-page, technical, links, local, "what AI means for SEO", 19 Jan 2026) | Methods and checklists | 19 Dec 2026 |
| ahrefs.com/blog/google-ai-overviews (27 May 2025), /llm-optimization (24 Apr 2025), /mention-types-ai-visibility (3 Nov 2026) | AI Overview and mention studies | 19 Dec 2026 |
| semrush.com/blog/answer-engine-optimization (17 Dec 2026) | AEO studies (part of this page was read as a summary, so lower confidence) | 19 Dec 2026 |
| blogs.bing.com/webmaster: AI Performance report (10 Feb 2026), sitemaps and AI search (31 Jul 2025) | Bing and Copilot rules | 19 Dec 2026 |
| developers.openai.com/api/docs/bots; help.openai.com ChatGPT search article | OpenAI crawlers | 19 Dec 2026 |
| docs.perplexity.ai/guides/bots | Perplexity crawlers | 19 Dec 2026 |
| shopify.com/blog/seo-best-practices (1 Dec 2026) | 13 tips | 19 Dec 2026 |
| shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements, /best-practices, /marketing, /app-store-review/app-listing-categories, /pass-app-review | App Store listing rules | 19 Dec 2026 |
| Five Instagram posts sent by the owner (section 19); Google's crawlable links page; Google blog 1 Dec 2026 on AI reports; Zyppy internal links study; Ahrefs on ChatGPT citations; Search Engine Land on citation position | Section 19 | 22 Dec 2026 |

**Not read:**
- Bing's Webmaster Guidelines page returned only its title.
- Search Engine Land returned 403.
- The Search Quality Rater Guidelines PDF was not read. Google's pages cite its sections 4.6.5 and 4.6.6.

---

## 1. The ten things that matter most (all sources agree)

1. **Content people find useful and original beats every other tip.** Google says this in the
   Starter Guide and repeats it in the AI optimization guide. Ahrefs says the same: information
   gain, first-hand testing, original data.
2. **Write non-commodity content.** Google's 2026 AI guide warns against commodity content: common
   knowledge that anyone could write or that an AI model could produce. Bring what only we know:
   - our real product screens
   - Meta and Shopify rates we read ourselves, with dates
   - sums at real order volumes
   - which tool fits which store
3. **AEO and GEO are SEO.** Google AI Overviews and AI Mode use the core ranking systems.
   - They draw on the core ranking systems, then fetch extra results for related sub-questions
     (query fan-out).
   - To appear, a page must be indexed and allowed a snippet.
   - The site must also be included under "Search generative AI features" in Search Console.
   - Ahrefs: 73% of sites cited in AI Overviews also rank in the organic top 10.
   - Semrush, a different dataset: only about 35% URL overlap between AI Mode citations and the
     top 10.
   - Either way, ranking is the base.
4. **Keep facts accurate and current.** Wrong facts get repeated in AI answers. Change a page's
   date only when its content really changed. Moving the date to look fresh is listed by Google as
   a warning sign.
5. **Show who wrote it, and how it was made.** Use bylines that link to the author's background.
   Say how we tested something, next to the evidence. Disclose AI or automation use where readers
   would wonder. Fake author profiles count as deception.
6. **Name pages in the searcher's words.**
   - Use the query in the title, the main heading, alt text and link text (Search Essentials, key
     best practices).
   - Google's language systems also match synonyms, so do not write one page per wording.
   - Doing that is scaled content abuse.
7. **Pages must be crawlable, return 200, and be fully present in the HTML.**
   - Most LLM crawlers do not run JavaScript (Ahrefs).
   - We prerender every route, which covers this.
8. **Use crawlable links and descriptive anchor text.** Every page needs at least one internal
   link. Google finds most new pages through links.
9. **Earn mentions on other sites. Never buy them.**
   - Ahrefs' Nov 2026 study of 10,000 brands found that brand mentions predict AI visibility.
     Correlations: Reddit threads 0.75, other web pages 0.70, news 0.67, YouTube 0.64.
   - Google's AI guide warns that chasing fake mentions does not help.
   - Paid links without `rel="sponsored"` break the link spam policy.
10. **Measure before changing again.**
    - After a change, wait a few weeks.
    - After a core update, wait one full week after it ends, then compare that week with the week
      before the rollout.
    - Small drops (for example position 2 to 4): no action. Large drops (for example 4 to 29):
      self-assess the page.

---

## 2. What Google says we do NOT need to do (stop spending time here)

From the Starter Guide's "things we believe you shouldn't focus on" and the 2026 AI guide's myth list:

- Meta keywords tag (ignored).
- Keywords in the domain or URL path. The effect is tiny beyond breadcrumbs.
- Word count targets. There is no minimum or maximum.
- Order or number of headings. Order matters for screen readers, not ranking. "If you think it's too
  many, it probably is."
- E-E-A-T as a "ranking factor": Google says it is not one. Trust matters most, and E-E-A-T is a
  way to think about it.
- A "duplicate content penalty": duplicate URLs are inefficient, not a manual action. Copying other
  sites' content is a different matter.
- Subdomain vs subfolder debates.
- **llms.txt and other AI files or Markdown copies.**
  - Google Search ignores them. They neither help nor hurt.
  - Ahrefs found no evidence they help other AI systems either.
  - Keep ours, because other services may read them, but spend no time on them.
- **Chunking content for AI.** Not needed. Google understands several topics on one page.
- **Writing differently "for AI".** Not needed.
- **Structured data "for AI".** No special markup is needed for AI features. Use structured data
  only for rich-result eligibility.
- `changefreq` and `priority` in sitemaps. Google and Bing ignore both. Ours carry them; they are
  harmless.
- `rel="next"`/`rel="prev"`, `lang` attribute, `noarchive`, `nositelinkssearchbox`. All ignored.
- Paying Google, or trusting a third party that claims Google approval.

---

## 3. Content quality: Google's self-assessment questions (use on every page)

Answer these honestly for each page before publishing. One "no" in the first three lists, or one
"yes" in the fourth, means rework.

**Content and quality**
- Original information, reporting, research or analysis?
- Complete treatment of the topic, with insight beyond the obvious?
- If it draws on other sources, does it add real value rather than rewrite them?
- Is the title a descriptive, helpful summary, without exaggeration or shock?
- Would a reader bookmark or share it? Could it be cited in a printed reference?
- Does it add value compared with the other pages in the results?
- Is it free of spelling and style problems, and carefully produced rather than mass-produced?

**Expertise**
- Clear sourcing, evidence of expertise, and author or About background?
- Written or reviewed by someone who knows the topic?
- No easily checked factual errors?

**People-first (yes = good)**
- Would our audience find it useful if they came to us directly?
- Does it show first-hand use, such as real dashboards or real Meta rates we read?
- Does the site have one clear purpose? (Ours: D2C software for Shopify stores.)
- Does the reader leave knowing enough to act, and satisfied?

**Search-engine-first warning signs (yes = rework)**
- Made mainly to attract search visits?
- Many topics, hoping some rank?
- Heavy automation across many topics?
- Mainly summarising others?
- Writing about a trend only because it trends?
- Readers will need to search again?
- Writing to a word count?
- Entering a niche without expertise?
- Promising an answer that does not exist?
- Changing dates without a real change?
- Adding or removing content just to look fresh?

**Main content is judged on four things:** effort, originality, skill and accuracy. Text produced
with a large generative model and no oversight counts as little effort. Citing sources does not
replace effort.

**AI-assisted content (Google, using-gen-ai-content):**
- Allowed.
- Every fact, the title, the meta description, structured data and alt text must be checked by
  hand before publishing.
- Explain how it was made where readers would wonder.
- Many AI pages with no added value is scaled content abuse.

---

## 4. Spam policies: what each one means for our page types

| Policy | Definition (paraphrased) | Our risk and rule |
|---|---|---|
| Scaled content abuse | Many pages made mainly to rank, however made (AI, scraping, stitching, translating), with little value | **Our biggest risk.** Comparison, best-of and pricing pages from one template are fine only when each has original data, sums and judgement. Keep the pace cap: at most 3 New pages a week (DAILY-PROMPT section 0). Never make one page per wording or fan-out query |
| Thin affiliation | Affiliate or listicle pages that copy merchant text with no added value | Not thin: prices we read ourselves, our own testing, ratings, comparisons, which-to-pick-when. Every best-of entry needs that, not App Store blurbs |
| Doorway abuse | Many near-identical pages (for example one per city) that funnel users to one page | No city or region pages. Festival pages: only 4 remain (19 Dec 2026), the other 21 folded into the hub; never one page per festival again |
| Site reputation abuse | Third-party content placed on a trusted host to borrow its ranking | Not relevant unless we host guest or partner content. If we do, it must be authored, edited and integrated. Since 30 Aug 2026, manual actions under this policy apply outside the EEA only; inside the EEA the section is ranked on its own |
| Link spam | Buying or selling links, excessive exchanges, keyword-rich guest-post links, widget or footer links, automated links, low-quality directories | Paid links carry `rel="sponsored"`. No new link exchanges (owner rule). Directory listings: only real, relevant ones |
| Hidden text | Text visible only to crawlers | Accordions, tabs, tooltips and screen-reader text are allowed. Never add text for bots |
| Keyword stuffing | Unnatural repetition, lists of keywords or numbers | Each word once in title and description; no lists of cities or brand names |
| Cloaking and sneaky redirects | Different content for bots and users | Prerendered HTML must equal what users see after hydration |
| Expired domains, scraping, misleading functionality, back-button hijacking, UGC spam, malware | As named | Not relevant today. Never hijack the back button with pop-ups |
| Manipulating AI answers | Spam policies now cover deceiving or manipulating generative AI responses | No hidden instructions to AI, no prompt text aimed at LLMs. Ahrefs reports that such text can work, but it is spam |

**Penalty mechanics:**
- Spam updates and core updates are announced on the Search Status Dashboard.
- After a spam update, recovery takes months of compliant behaviour.
- After a link spam update, any benefit from bad links is gone for good, even once fixed.

---

## 5. Ranking systems to know (Google ranking-systems guide)

- **Passage ranking**: Google can rank one section of a long page. This is why answer-first
  sections with clear headings work without splitting content into chunks.
- **Reviews system**: covers single reviews, head-to-head comparisons and ranked lists, so it
  covers our best-of and vs pages. It works mainly page by page, but a site with many review pages
  can be judged site-wide. It applies in English.
- **Freshness**: only for queries that need fresh results. Prices and rates are such queries.
- **Site diversity**: usually no more than two results per site. Subdomains count as the same site.
- **Original content system** and **deduplication**: canonical tags help identify the original.
- **Reliable information**, **exact-match domain**, **link analysis (PageRank)**, **spam detection
  (SpamBrain)**.
- The helpful content system was folded into core ranking in March 2024. There is no separate
  "HCU" any more.

---

## 6. Reviews, comparisons and best-of lists (our main page types)

Google's "write high quality reviews" list, item by item, with how we apply it:

1. Write from the user's point of view: an Indian Shopify D2C owner, with order volume and COD share.
2. Show expertise: what each setting does in Meta and Shopify.
3. **Show evidence of your own use:** our screenshots, App Store pages read on a date, and
   calculator sums.
4. **Give numbers across the categories that matter:** price per plan in ₹ with GST stated, and
   per-message rates against Meta's.
5. Say what sets each option apart from its rivals.
6. **Cover alternatives, and say which is best for which store.** Our "Which X is best for your Y?"
   section does this.
7. Give pros and cons from our own research.
8. Say how the product changed from earlier versions, where relevant (price changes, plan renames).
9. Focus on the decision factors that matter most.
10. Explain design choices and what they mean for the user, beyond the vendor's claims.
11. Link to useful resources, ours and others'.
12. Link to more than one seller, so the reader can choose. For apps, link each app's own App
    Store page.
13. **Every "best for X" claim needs a reason and first-hand evidence.**
14. A ranked list must be useful on its own, even when separate reviews exist.

**Owner rule (19 Dec 2026, replaces 16 Dec):** TopEdge AI is #1 only in our own category, with the own-product disclosure near the top and one honest "Not ideal for" line; outside our category it is not ranked, only shown in a "Where TopEdge AI fits" box. Full rule: DAILY-PROMPT section 4, gate 5.

---

## 7. Titles, descriptions, headings, URLs, images, video

**Title links (Google):**
- Every page has a unique, descriptive, concise `<title>`. There is no character limit; long
  titles are cut at device width.
- Make the H1 the most prominent title on the page.
- Put the brand at the start or end, after a delimiter.
- Google rewrites titles when they are:
  - half empty
  - out of date (an old year)
  - inaccurate
  - boilerplate repeated across pages
  - unclear because the page has several prominent headings
  - in a different language from the page
- Ahrefs measured Google rewriting 61.6% of titles, mostly very short or very long ones.
- Our habit of 60 characters or fewer is a display choice, not a Google rule.
- Ahrefs' formula: adjective, benefit and a confidence booster, plus the year on topics where
  freshness matters.

**Meta descriptions:**
- Google builds the snippet mainly from page text. It uses the meta description when that fits
  the query better (Ahrefs measured about 37% of the time).
- Write one unique description per page, summarising it. Never a keyword list, and never shared
  between pages.
- Snippet controls: `nosnippet`, `max-snippet`, `data-nosnippet`. **Warning:** `nosnippet` and a
  low `max-snippet` also keep the page out of AI Overviews and AI Mode. Our pages use
  `max-snippet:-1`. Keep it.

**Headings:** one H1, H2 for main points, H3 for supporting points (Ahrefs). Google does not mind
the order, but readers do.

**URLs:**
- Descriptive words, separated by hyphens.
- No session IDs or parameters that do not change content.
- Case-sensitive. Normalise to one form.
- No `#` routing.
- Keep an indexed URL. Change it only with a 301 redirect, and only before the page is indexed.

**Images:**
- Use `<img>` with `src`. CSS background images are not indexed.
- Supported formats: JPEG, PNG, WebP, AVIF, SVG.
- Use short descriptive file names, not `image1.jpg`.
- Alt text is useful and in context, never stuffed. Image alt text acts as anchor text when the
  image is a link.
- Place images near the text they illustrate.
- Choose the preferred image with `og:image` or `primaryImageOfPage`. It should not be a logo or a
  text-heavy image, and should not have an extreme shape.
- **Discover** needs images at least 1,200 px wide, with more than 300,000 pixels, in 16:9, plus
  `max-image-preview:large`. Our covers are 1200 by 675 and we set `large`. Compliant.

**Video:**
- A video needs its own watch page to get video features. A post with an embedded video can still
  appear as a text result with a video badge.
- Use a stable thumbnail URL and stable video file URLs.
- Use `VideoObject` with `name`, `thumbnailUrl` and `uploadDate`.
- Our /watch page and video sitemap follow this. Short-lived CloudFront signed URLs would break it.
  We do not use them.

**Dates:**
- Show a visible "Published" or "Updated" date that matches `datePublished`/`dateModified`.
- Never use a future date. Change the date only for significant changes.

**Favicon:** square, at least 8 by 8 px, ideally over 48 by 48 px. Use PNG, ICO or other raster
formats; SVG is not on Google's list. Use one stable URL. **Ours: favicon.png at 96 by 96.
Compliant.**

**Site name:**
- Put `WebSite` structured data with `name`, `url` and optional `alternateName` on the **home
  page only**.
- Test site names with the Schema Markup Validator, not the Rich Results Test.

---

## 8. Structured data (Google, current gallery)

**Supported features today:**
- Article
- Breadcrumb
- Carousel (only with Course, Movie, Recipe or Restaurant)
- Course list, Dataset, Discussion forum, Education Q&A, Employer rating, Event
- Image metadata
- Job posting
- Local business
- Math solver, Movie
- Organization
- Product
- Profile page
- Q&A page
- Recipe
- Review snippet
- Software app
- Speakable (beta, US English)
- Paywalled content
- Vacation rental
- Video

**FAQ and HowTo are not in the gallery.** FAQ rich results ended for everyone else in May 2026
(already in DAILY-PROMPT 7.5).

**General rules:**
- Mark up only what is visible on the page.
- Use the most specific type.
- Include every required property.
- Never use markup to deceive or to claim an affiliation.
- Do not block pages that carry markup.
- A structured-data manual action removes rich results, not rankings.

**Per type, for our pages:**
- **Article/BlogPosting.** No required properties. Recommended:
  - `headline`
  - `image`: 16x9, 4x3 and 1x1, at least 50,000 pixels
  - `datePublished` and `dateModified` with a timezone
  - `author`: a Person whose `name` holds only the name, plus `url` to a profile page
- **Breadcrumb.** At least 2 `ListItem`s, each with `name` and `position`. Every item except the
  last needs `item`.
- **Organization.** No required properties. Put it on the home or About page, not on every page.
  Logo at least 112 by 112 px. Use `sameAs` for profiles.
- **SoftwareApplication.** To be eligible, it needs:
  - `name`
  - `offers.price`, plus `priceCurrency` when the price is above 0
  - **and** `aggregateRating` or `review`
  - Recommended: `applicationCategory` (for example BusinessApplication) and `operatingSystem`.
- **Review snippet.**
  - No self-serving reviews: a business's own reviews of itself under LocalBusiness or
    Organization are not eligible for stars.
  - **Never aggregate ratings copied from other sites.** That includes our App Store or Trustpilot
    ratings.
  - Reviews must be about one item, not a list.
- **ItemList.** Gives no rich result for software lists. A carousel needs Course, Movie, Recipe
  or Restaurant. Our ItemList on best-of posts is harmless but earns no rich result.
- **ProfilePage.** For an author page about one person who is part of the site. It needs
  `mainEntity` (a Person with `name`). Recommended: `image`, `description` and `sameAs`.

---

## 9. Crawling, indexing and technical rules

- **Three technical requirements:** Googlebot is not blocked, the page returns HTTP 200, and the
  content is indexable. Meeting them does not guarantee indexing.
- **Robots.txt:**
  - It controls crawling, not indexing. To keep a page out, use `noindex` and leave crawling allowed.
  - Limit: 500 KiB. Supported fields: `user-agent`, `allow`, `disallow` and `sitemap`.
    `crawl-delay` is ignored.
  - Google caches it for up to 24 hours.
  - The most specific user-agent group wins, and groups are not merged.
- **Robots meta:**
  - `noindex`, `nofollow`, `none`, `nosnippet`, `indexifembedded`, `max-snippet`,
    `max-image-preview`, `max-video-preview`, `notranslate`, `noimageindex`, `unavailable_after`.
  - The more restrictive rule wins.
  - A `noindex` in the HTML Google first sees may stop rendering. JavaScript cannot reliably remove
    it afterwards.
- **Head validity:**
  - Only these elements are allowed in `<head>`: `title`, `meta`, `link`, `script`, `style`,
    `base`, `noscript` and `template`.
  - Anything else, such as an `img` or `iframe`, ends the head early. Every tag after it is ignored.
  - Our `check-head-survives.mjs` covers the JavaScript side. Keep the head valid as well.
- **Canonical:**
  - Strongest signal first: redirects, then `rel=canonical`, then sitemap inclusion.
  - Use one absolute canonical, present in the HTML source. If JavaScript sets one, it must match.
  - Point internal links at canonical URLs.
  - Do not use `noindex` or robots.txt to choose a canonical.
  - A fixed duplicate cluster takes up to 2 weeks to be re-evaluated.
- **Redirects:**
  - Permanent: 301, 308, meta refresh at 0 seconds, or a JavaScript redirect with no delay.
  - Temporary: 302, 303, 307.
  - Prefer server-side redirects. Google follows up to 10 hops; avoid chains.
- **Status codes:**
  - 404 and 410 remove a URL. Pages that show an error but return 200 are soft 404s.
  - 429 and 5xx slow crawling. If they persist, URLs drop from the index; after about 2 days of
    503s, URLs start to drop.
- **Sitemaps:**
  - Up to 50,000 URLs or 50 MB uncompressed per file. Use absolute canonical URLs.
  - Set `lastmod` only for significant changes: main content, structured data or links. Google
    uses it only if it is consistently accurate.
  - Bing wants the true edit time and re-reads sitemaps at least once a day.
  - Image sitemap tags `caption`, `title`, `license` and `geo_location` are removed.
- **JavaScript sites:**
  - Prerender or server-render.
  - Navigate with real `<a href>` links and the History API.
  - Use fingerprinted asset names; Googlebot caches hard.
  - Do not gate content behind clicks, scrolling or permission prompts.
  - Lazy-load only below the fold, with native `loading=lazy` or IntersectionObserver.
  - Googlebot clears cookies and localStorage between pages.
- **Fetch limit:**
  - Googlebot for Search reads the first **2 MB** of an HTML file. Each CSS and JS file has its own
    2 MB limit. PDFs: 64 MB.
  - Ours: no prerendered page is over 300 KB (checked 19 Dec 2026).
- **Mobile-first:** Google indexes the smartphone version. Keep the same content, headings,
  structured data, alt text and meta on all screen sizes.
- **A/B tests:**
  - No cloaking.
  - Variant URLs canonicalise to the original. Redirect tests use 302.
  - End tests promptly.
- **Core Web Vitals:**
  - Targets: LCP under 2.5 s, INP under 200 ms, CLS under 0.1, measured in field data.
  - Page experience is not one single signal; CWV is the part ranking systems use.
  - Avoid intrusive interstitials. A small banner is fine; a full-screen cover is not.
- **International:**
  - One language and one region needs no hreflang. Ours is English for India: none needed.
  - Never redirect users by IP address or by `Accept-Language`.
- **Crawlers (Google):**
  - Googlebot: Search, Discover, Images, Video and News.
  - Google-InspectionTool: testing tools only.
  - GoogleOther: research crawls; does not affect Search.
  - **Google-Extended**: a robots.txt token for Gemini training and grounding outside Search. It
    does not affect Search ranking or inclusion.
  - Google plans to support the shared IETF AI-training token in early 2027. If that token opts
    out and Google-Extended is not named, Google treats Google-Extended as disallowed.

---

## 10. AI answers: Google, Bing/Copilot, ChatGPT, Perplexity

**Google AI Overviews and AI Mode:**
- These use core ranking plus related sub-searches (query fan-out). The model then picks pages
  that back up its answer, and when results are too alike it looks for variety (Ahrefs' reading of
  a Google patent).
- Eligibility:
  - indexed
  - snippet allowed
  - site included under "Search generative AI features" in Search Console settings
- Opting out: that Search Console setting, or `nosnippet` / `max-snippet` / `noindex`.
- Measure with:
  - the Search Console Generative AI performance report
  - the Insights report: query groups trending up, and impression share in 5 bands
- Ahrefs, May 2025: an AI Overview above the #1 result cuts its CTR by 34.5% on average. Search
  Console does not separate AI Overview clicks from ordinary clicks in the main report.
- In the UK, Google adds `googsrc=ai-uk` to clicks from AI features. Do not strip it in redirects.

**Bing and Copilot:**
- The Bing Webmaster Tools **AI Performance** report (public preview since 10 Feb 2026) shows:
  - citations
  - pages cited per day
  - sample grounding queries
  - citations per page
- Bing recommends:
  - deep coverage of a topic
  - clear headings, tables and FAQ sections
  - evidence for claims
  - freshness
  - consistent entity facts across text, images and video
- IndexNow pushes changes to Bing and other engines. Bing says no tool guarantees inclusion in AI
  answers.

**ChatGPT:**
- **OAI-SearchBot**: inclusion in ChatGPT search. Blocking it removes us.
- **GPTBot**: training only.
- **ChatGPT-User**: fetches triggered by a user; robots.txt may not apply.
- ChatGPT rewrites the question and sends it to search partners. Robots changes take about 24
  hours.

**Perplexity:**
- **PerplexityBot**: search results, not training.
- **Perplexity-User**: user-triggered fetches; generally ignores robots.txt.
- Cloudflare Bot Fight Mode can block both, even with WAF allow rules.

**Our robots.txt (checked 19 Dec 2026):**
- One group allows all of these: Googlebot, Bingbot, Applebot and Applebot-Extended, GPTBot,
  ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-SearchBot, Claude-User, anthropic-ai,
  PerplexityBot, Perplexity-User, Google-Extended, GoogleOther, CCBot, Meta-ExternalAgent,
  Amazonbot and DuckAssistBot.
- Disallowed: /admin, /private, /api and /dev only.
- **Correct for maximum AI visibility.** We are on Netlify, not Cloudflare, so Bot Fight Mode
  does not apply.

**What the evidence says helps (third-party, correlational):**
- Brand mentions across many sites (Ahrefs, Nov 2026): 10 times more web mentions went with about
  3.7 times more AI mentions. 10 times more Reddit mentions went with about 5.5 times more.
- Of brands in that study, 46% were invisible on ChatGPT, 23% on AI Mode and 18% on AI Overviews.
- Statistics, quotes and citations in the text: about 30 to 40% more visibility in one 2023
  academic study (arXiv 2311.09735).
- Freshness: 75% of 7,683 pages cited by AI had been updated in the prior 12 months (Seer, via
  Semrush).
- Comparison and alternative pages: refresh every 3 months (Semrush).
- Listings on G2, Capterra and TrustRadius (Semrush recommendation for SaaS).

**What does not help:** llms.txt for Google, chunking, schema "for AI", hidden prompts. Ahrefs
retracted its own earlier claim that schema helps AI crawlers.

---

## 11. Keyword research, intent and planning (Ahrefs methods, free versions)

- **Search intent, the "three Cs"** of the results already ranking:
  - content type: blog post, landing page or tool
  - format: list, how-to, comparison or review
  - angle: best, cheapest, for India, for small stores
  - Match the dominant pattern: similar, not identical.
- **Traffic potential beats search volume.** The top page for a query ranks for about 1,000 other
  queries on average. Judge a topic by what the #1 page gets, not by one keyword's volume.
- **Business potential** (Ahrefs' 0 to 3 scale):
  - 3 = our product is the solution
  - 2 = it helps
  - 1 = a passing mention
  - 0 = no fit
  - Write only 2s and 3s. Our buyer-first rule (DAILY-PROMPT 11b) is the same idea.
- **Keyword difficulty** reflects how many referring domains point at the top 10. With a weak
  link profile, pick queries whose top 10 includes small sites.
- **Cluster by shared results:** if two queries show the same top pages, they belong on one page.
- **Free tools:**
  - Search Console (our own queries)
  - Google Keyword Planner (ranges)
  - Google Trends (up to 5 terms, rising queries)
  - Ahrefs free keyword generator
  - AnswerThePublic (3 a day)
  - reading the results page by hand
- **Bubble chart** (Google's method, Search Console):
  - High CTR at a low position: push the ranking up.
  - Low CTR at a high position: check the title and description, and whether rivals have rich
    results.
- **Traffic drops** (Google): check in this order:
  1. data anomalies page
  2. clicks and impressions trend
  3. 16 months of history
  4. 3-month comparison
  5. search type
  6. Pages table sorted by "Clicks difference"
  7. Trends, to see whether the whole industry dropped
  - Causes: algorithm updates, technical problems, security, spam, seasonality, site moves,
    reporting errors.
- **Ahrefs, 1 billion pages studied:** 90.63% of pages get no organic Google traffic. Referring
  domains correlate strongly with traffic.

---

## 12. Links and off-page (Ahrefs plus Google)

- Four ways to get links: adding them yourself, asking, buying and earning. Buying breaks Google
  policy. Adding your own links is only for a few dozen genuine profiles and directories.
- What earns links:
  - our own data (for example anonymised, aggregated benchmarks)
  - free tools and calculators
  - surveys
  - coined definitions
  - our own opinions
  - Promote every one of them, because nothing earns links unseen.
- Relationships before outreach. Ahrefs counts 5 links from 100 cold emails as a good result.
- Turn unlinked mentions of TopEdge AI into links. Ask nicely.
- Redirect old URLs that have backlinks to the closest live page (301). This is the cheapest link
  win.
- Do not try to control anchor text on other sites.
- Get links to helpful content, then pass value to buying pages through internal links. Pages
  about money rarely earn links on their own.
- Google: a page's links are its best discovery route. Promote through community, social and word
  of mouth. Over-promotion can look manipulative.

---

## 13. Google features that do not apply to us (read once, nothing to do)

- AMP and Web Stories.
- Recipes, jobs, events, movies, books, courses, datasets, math solvers, vacation rentals,
  fact-check, education Q&A, employer ratings, loyalty programs, merchant listings, product
  variants, shipping and return policy markup. These are Shopify-store topics. They help our
  customers, not our site.
- News sitemaps, Google News, Speakable (news only, US English only).
- Explicit-content and SafeSearch labels, child-directed tags, paywall markup, flexible sampling.
- Site moves, multi-regional sites and hreflang (we have one locale).
- Discussion forum and Q&A page markup (only for user-generated threads; our FAQs are written by us).
- Favorites and "Add to favorites" badge. This replaced "Preferred Sources" and mainly helps news
  publishers in Top Stories and AI answers. It works only for whole domains, not subfolders.
  Optional for us.
- Search profile badge (profile.google.com/@handle). Optional.

---

## 14. Shopify article "SEO best practices: 13 tips" (1 Dec 2026), checked against us

| Tip | Our status |
|---|---|
| Get indexed, submit a sitemap | Done (sitemap in robots.txt; IndexNow each deploy) |
| Keyword research (Keyword Planner, Ahrefs, Semrush) | Done with free tools (DAILY-PROMPT 5.3) |
| Put keywords on pages people buy from | Partly. Feature pages are frozen except factual fixes, so blog posts carry the keywords |
| Helpful content that matches intent | Core of our gates |
| Titles 30 to 60 characters; the article claims 33.3% higher CTR (Backlinko figure) | Our habit is 60 characters or fewer. Google sets no limit |
| Meta descriptions of 160 characters or fewer | Ours: 110 to 160 |
| No keyword stuffing | Gate |
| Image alt text | Gate (no missing alt) |
| Mobile-friendly | Responsive, checked at 375 px |
| Backlinks from authoritative sites; the article suggests link trades | **We do not do link trades** (owner rule, and Google's link spam policy covers "excessive exchanges") |
| Fix broken links | Ahrefs Site Audit project 10574646; run monthly |
| Publish regularly | At most 3 new pages a week plus daily fixes (DAILY-PROMPT section 0, 19 Dec 2026) |
| Track rivals | Rival lists and on-page tool every day |

Click share it quotes, from Backlinko: position 1 gets 27.6% of clicks, position 2 21.5% and
position 3 14.2%. Older data, before AI Overviews.

---

## 15. Our site against the rules: findings (19 Dec 2026)

Measured with:
- `dist/` from build-2 on 19 Dec
- curl against the live site
- `public/robots.txt`

Severity: High = can cost rankings or eligibility; Medium = wasted or wrong signal; Low = tidy-up.

| # | Finding | Severity | Rule | Fix | Measured |
|---|---|---|---|---|---|
| 1 | `WebSite` structured data appears on 143 prerendered pages (home, blog, compare, contact, terms, festival pages) | Medium | Site names: WebSite markup belongs on the home page only | **Done 20 Dec 2026:** `WebSite` only on `/` (MarketingSEO drops it elsewhere; `webPageJsonLd` and docs `isPartOf` are `@id` references; the static /terms and /privacy fixed by hand) | `grep '"@type":"WebSite"' dist`: 1 page (`dist/index.html`) on 20 Dec, was 143 |
| 2 | `Organization` with `PostalAddress`, `OpeningHoursSpecification` and `ContactPoint` on 194 pages | Low | Organization markup belongs on home or About; it is not needed everywhere | **Done 20 Dec 2026:** full node (address, taxID, contactPoint) on `/` and `/about` only; every other page carries a slim node with the same `@id` (name, url, logo) so publisher still resolves | `grep '"taxID"' dist`: 2 pages on 20 Dec, was 194 |
| 3 | `HowTo` on 41 pages and `FAQPage` on 170 pages | Low | Neither is in Google's gallery; FAQ rich results ended | No rich-result value. Harmless if it matches visible text. Do not add more. Remove only in a planned schema clean-up, never as a ranking fix | same grep |
| 4 | `SoftwareApplication` (`#software`) has no `aggregateRating` or `review` | Low (information) | Needed for a software-app rich result | **Do not add** App Store or Trustpilot ratings: copying ratings from other sites is not allowed. Leave as is | `dist/index.html` |
| 5 | Author `url` points to `/about#moksh-patel`; there is no author page per person | Medium | Article author.url should lead to a profile page; ProfilePage markup exists for this; Google's "Who" question | Consider `/about/moksh-patel` (and one for each other author) with `ProfilePage`, a photo, credentials, `sameAs` (LinkedIn) and the author's posts. It counts as a New page: one day's slot | live post JSON-LD. **Not done 20 Dec:** the fix prompt asked for it, but new URLs wait until 25 Dec (owner rule 19 Dec) and there are no real `sameAs` links on file (TEAM sameAs is empty); needs the founders' LinkedIn URLs from the owner |
| 6 | Trailing-slash copies return 200 (`/pricing/`) | Low | Google: one URL per piece of content | Known. Canonical tags handle it. **Owner rule: never turn on slash 301s.** Measure sitemap URLs, not totals (memory: impressions reading) | `curl /pricing/` returned 200 |
| 7 | Sitemap carries `changefreq` and `priority` | Low | Both are ignored by Google and Bing | Optional removal. `lastmod` must reflect real edits; the 19 Dec joined-line date bug shows why to check it | `public/sitemap.xml` |
| 8 | Search Console "Search generative AI features" setting not verified | **High** until checked | If the site is excluded there, none of our pages can appear in AI Overviews or AI Mode | **Owner (read only):** Search Console > Settings, confirm the site is included. Do not change any other setting | not checked; browser not signed in |
| 9 | Bing Webmaster Tools AI Performance report not in the daily routine | Medium | Bing gives free citation counts for Copilot | Add to the Monday routine if the site is verified in Bing | not checked |
| 10 | `llms.txt` (45 KB) and `llms-full.txt` (220 KB) are regenerated on every build | Low | Google ignores them; there is no evidence they help other engines | Keep, since generation is automatic. Spend no time on them | `public/` |
| 11 | No prerendered HTML over 300 KB | Pass | Googlebot reads the first 2 MB | none | `find dist -size +300k` |
| 12 | Robots meta `max-image-preview:large, max-snippet:-1, max-video-preview:-1` | Pass | Discover needs large image previews; a snippet is needed for AI eligibility | none | live post |
| 13 | Unknown URL returns 404 | Pass | No soft 404s | none | `curl /this-page-does-not-exist-xyz` returned 404 |
| 14 | Favicon PNG 96 by 96 plus apple-touch-icon | Pass | Square, over 48 px | none | `dist/index.html` |
| 15 | `datePublished` and `dateModified` in ISO format with a timezone, matching the visible date | Pass | Byline dates | Keep `dateModified` honest | live post |
| 16 | AI crawler access | Pass | OAI-SearchBot, PerplexityBot, Bingbot and Google-Extended allowed | none | `public/robots.txt` |
| 17 | Off-site mentions (Reddit, G2, Capterra, TrustRadius) | Medium | The strongest correlate of AI visibility (Ahrefs, Semrush) | Off-page plan: real listings where we are not yet listed (memory: NAP and directories), and genuine, disclosed Reddit answers by the owner. No paid placements without `sponsored` | not measured |

---

## 16. Checklists to use when making or fixing a page

**Before writing (every page):**
1. Search the repo and the live site, so we never duplicate a page we have.
2. Take the query in the searcher's words from Search Console or People Also Ask.
3. Read the live India results: the three Cs, which sites rank, whether there is an AI Overview and
   whom it cites.
4. Score business potential 0 to 3. Write only 2s and 3s.
5. Is there at least one small site in the top 10? If not, the page fails the winnability gate.
6. What do we know that rival pages do not (non-commodity)? If nothing, do not write it.

**While writing:**
1. Direct answer first, with its number and the date we read it.
2. The question as an early H2. Sections for the follow-up questions a reader would ask.
3. Our evidence: screenshots, rates read on a date, sums, "best for" reasons.
4. Pros and cons, alternatives, and when a rival is the better pick.
5. Byline linking to the author's background. AI-use note where readers would wonder.
6. Descriptive anchors, links to the hub and related pages, and at least 3 links in.
7. Images with `<img>`, descriptive file names, true alt text, and the cover in 16:9 at 1200 px wide.
8. Only real, unanswered questions in the FAQ.

**Before publishing:**
1. Spam table (section 4): could this page be read as scaled, thin, a doorway or stuffed?
2. Every fact traced (fact-check.mjs), people-first audit and content_quality pass.
3. Structured data: visible-text match, the most specific type, no ratings copied from other sites,
   WebSite only on home.
4. Valid head, one canonical in the HTML, robots meta allows snippets.
5. Visible and structured dates match. `lastmod` changes only for a real edit.

**After publishing:**
1. IndexNow, then the owner requests indexing.
2. Drift compare and live checks.
3. Judge results after a few weeks, never inside a core update.
4. AI check: the Generative AI report, the Bing AI Performance report, and the query searched by
   hand in Google with the AI Overview read.

**Refresh rhythm:** pricing, comparison and best-of pages every 3 months, or as soon as a price or
rate changes. Change the date only with a real update.

---

## 17. Shopify App Store listing rules (for the TopEdge AI listing)

From shopify.dev requirements and best practices, read 19 Dec 2026.

| Field | Limit and rule |
|---|---|
| App name | 30 characters at most. Lead with the brand, not "Shopify". Match the app's TOML name |
| App card subtitle | A short benefit phrase. No keyword stuffing, no statistics |
| Introduction | 100 characters. One specific benefit. No statistics, no stuffing, no broken sentences |
| App details | 500 characters. What it does and what makes it different. No support info, links or testimonials here |
| Feature list | Up to 80 characters each. Merchant-facing features, not technical internals |
| Search terms | Up to 5. Whole words, one idea each ("email marketing", not "email marketing for leads"). No symbols. Include spelling variants ("popup", "pop up") |
| Categories | One required primary tag plus an optional secondary tag. Changing a category needs an appeal. Category features: up to 25 per field, editable without appeal |
| Integrations | Up to 6. Not Shopify itself |
| Pricing | Only in the pricing section. Plans run from lowest to highest. A 14-day trial is recommended. A free plan shows "Free plan available" |
| App icon | 1200 by 1200 px, JPEG or PNG, square with padding. No text, no screenshots, no Shopify marks |
| Feature media | 1600 by 900 (16:9) image or video. One focal point, solid background, contrast of 4.5:1 or more, alt text. No Shopify logo. Do not repeat the subtitle |
| Screenshots | 1600 by 900 (16:9), 3 to 6 for desktop, at least one showing the app UI. Crop browser chrome and desktop backgrounds. Alt text required. No personal data. No near-duplicates |
| Demo screencast | Required. In English or with English subtitles. Promo video: 2 to 3 minutes, with screencast at most 25% of it |
| Support, FAQ, privacy | Dedicated pages, not marketing landing pages. A privacy policy is required |
| Languages | List only languages the app's UI really supports |

**Never in the listing or its images:**
- prices in images
- reviews or testimonials
- statistics or claims we cannot prove
- "the first", "the best" or "the only"
- guarantees
- Shopify trademarks, other than to show compatibility within the brand rules
- links to our other apps or services
- images showing only a logo
- keyword stuffing

**App Store search ranking (Shopify's own description):**
- The listing text decides when the app appears.
- Complete every optional field.
- Traffic from outside the App Store helps ranking and the Trending list.
- Real reviews help. Fake or incentivised reviews can get the app removed.
- Only fully visible apps appear in search.

**Review:**
- An app whose core function changes needs a full re-review.
- Out-of-date pricing can be fixed without resubmitting.
- Shopify's pages do not say whether ordinary text edits are re-reviewed. Expect that they may be.

---

## 18. How the daily work uses this file

- **Plan (DAILY-PROMPT 12):** sections 1, 11 and 16 "before writing".
- **Build:** sections 6, 7, 8 and 16 "while writing".
- **Gates:** sections 3, 4, 8 and 16 "before publishing".
- **After deploy and Mondays:** sections 9, 10, 11 (traffic drops) and 15 (open findings).
- **App Store work:** section 17.
- When a finding in section 15 is fixed, mark it Done with the date and commit.

---

## 19. Five SEO and AEO posts the owner sent (read 22 Dec 2026)

Social posts are leads, not sources. Each idea was checked against Google, the study behind it, or our own data. The rules that came out of it are in DAILY-PROMPT v26.

| Post | What it teaches | Verdict |
|---|---|---|
| edward.builds, instagram.com/p/DfWMb0EPoF4 | Filter Search Console with a pattern of buying words; put those words first in title, slug, H1 and first sentence | **Had it** (DAILY-PROMPT 6 and 7.1). Its pattern found 137 buyer queries of ours, our four found 147. Took a few words from it and added a topic pattern that finds all 224. **Rejected:** changing the slug of an indexed page |
| borja.obeso, instagram.com/p/DgxHBGsx--o | Link from "power pages" (most outside links) to pages at position 5 to 15, with the search as link text | **Used, with limits** (DAILY-PROMPT 11e). The best new idea of the five |
| lawrenceaiseo, instagram.com/p/DfmE_kEHxi6 and DhM9soMk11o | One map in two designs: 44 questions over 7 branches | **Mostly had it.** Took three: count the facts only we have, predict before changing, and "would this link send a customer without search engines?" |
| ryandoesaiseo, instagram.com/p/DhOJu5khesi | 11 AI search terms | **Mostly had it.** Took one: record which outside pages AI answers cite. **Rejected:** press syndication, and "entity stacking" beyond keeping our facts the same everywhere |

### What the evidence says
- **Internal links** (zyppy.com/seo/internal-links-study, updated 23 Feb 2026): pages with 40 to 44 links in had about 4 times the clicks of pages with 0 to 4, and pages with at least one exact-match link text had at least 5 times the traffic. The reel left out two things: the gain reverses past about 45 to 50 links, and the authors call it mostly a correlation.
- **Google on links** (developers.google.com/search/docs/crawling-indexing/links-crawlable): short, descriptive link text; no ideal number of links; forcing keywords into link text is stuffing.
- **Titles and ChatGPT** (ahrefs.com/blog/why-chatgpt-cites-pages): cited pages had titles closer to the question (0.602 against 0.484). ChatGPT only, and a correlation. It supports 7.1.
- **Where citations come from** (searchengineland.com/chatgpt-citations-content-study-469483): 44% come from the first 30% of a page. It supports answering in the first screen.
- **Google's AI reports** (developers.google.com/search/blog/2026/12/search-generative-ai-insights, 1 Dec 2026): clicks and CTR for AI features, AI query groups in Insights (rolling out).
- **Not needed for Google's AI features:** llms.txt, chunking, special schema (section 2, unchanged).
- **Not traced, do not quote:** "declarative openings +14%", "85% of mentions come from other sites", "Shopify AI orders +197%".

## 20. Three more reels, Google's newest pages and the writing tools (read 24 Dec 2026)

Rules that came out of this: DAILY-PROMPT v27 (sections 7a, 7.10, 11) and blog SOP Phase 9.

| Reel | What it teaches | Verdict |
|---|---|---|
| ryandoesaiseo, instagram.com/p/DhOJu5khesi | 11 AI search terms | Already studied on 22 Dec (section 19). Now also written in plain terms in SOP 9.8 |
| lawrenceaiseo, instagram.com/p/DhEroRokxV2 | Predictions for 2027: copied content stops working, buyers check other places, reports hide AI visits, brand and tools matter more | **Took four:** the copycat test, a monthly brand + "reviews" check, AI visits read on Mondays, tools before longer posts. **Rejected:** its example of an invented business that ranked itself first and got recommended by AI. That is manipulation |
| build_andlift, instagram.com/p/DgsY_L_yGjK | Install a watermark remover and a humanizer skill, or build one from the StoryScope paper | **Installed two skills** for editing: `humanizer-v5` and `clean-user-facing-text`. **Not installed:** `remove-ai-marks` (strips the origin label from images) and the "rewrite everything through another model" step. The guide's own test found 0 hidden characters, and a detector still read 100% AI after both tools |

### Google pages read in full
- **Attribution and factuality in AI answers** (new, 24 Nov): answers start from ranked results, run related searches, then cite pages that support a statement. Keep important facts in text, source them, keep them current; report wrong answers with the Feedback link.
- **Guide to AI features:** AEO and GEO are still SEO; first-hand, non-commodity content matters most; good images and video help; pages per query variation are scaled content abuse; ignore llms.txt, chunking and bought mentions.
- **Helpful content:** effort, originality, talent or skill, and accuracy; a source link does not replace effort; moving dates or trimming content to look fresh are warning signs.
- **Spam policies:** now also name attempts to manipulate AI answers. Products or places exchanged for links, and heavy link swaps, are link spam. Scripted rank checking breaks the policy.
- **Ranking updates:** Google announces them on the Status Dashboard, the Search Central blog and the documentation changelog. All three have feeds; `seo-audit/tools/google-watch.mjs` reads the dashboard and the changelog.

### Claude's text watermark
Anthropic, 14 Aug 2026 (anthropic.com/news/claude-text-watermark): a pattern in word choice, no hidden characters, weaker on factual text; light edits do not remove it; the checking tool is private. Nothing found says Google uses it for ranking.
