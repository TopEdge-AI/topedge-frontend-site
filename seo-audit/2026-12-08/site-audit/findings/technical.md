# Technical audit, topedgeai.com, 8 Dec 2026 (read-only, live crawl)

Method: crawl_site.py (182 pages, complete, 0 errors), live sitemap.xml (175 URLs), raw curl of every sitemap URL, URL-variant probes, render_page.py (--mode always) on 3 pages, media HEAD checks.

## Measured clean
- All 175 sitemap URLs: raw HTTP 200, no noindex (meta or X-Robots-Tag), self-referencing canonical. Zero sitemap URLs redirect, 404 or canonical elsewhere.
- Crawl: 0 broken internal links, 0 redirect chains, 0 orphans, 0 uncrawled sitemap URLs.
- Raw vs rendered robots and canonical identical on /features/journeys, /blog/cod-to-prepaid-whatsapp-shopify-india, /docs/reference/chat-rules.
- Unknown URLs return real 404 (or 410 for /community*) with noindex; no soft 404s found. /blog/page/1, /blog/page/5, /blog/page/99, /lp and /sitemap-video.xml all 404.
- http:// and www. 301 to https apex. Video sitemap: 13 entries; all 12 mp4 (CloudFront) and 13 thumbnails answer 200 with correct types; the blog entry's player URL is a YouTube embed, 200.
- robots.txt allows all, blocks only /admin/ /private/ /api/ /dev/; no conflict with the sitemap.

## Findings

1. HIGH - Every URL variant returns 200 with a canonical, none redirect (known, deliberate). Measured on /pricing: /pricing/, /pricing.html, /PRICING, /pricing?utm_source=x all 200, identical 223,578-byte body, canonical /pricing. Same for /features/, /blog/, /privacy/, /privacy.html, /terms/, /index.html (canonical /). Impact: each stray link or campaign URL becomes a "Duplicate, Google chose / submitted URL is not selected" or "Alternate page with proper canonical" row, which grows non-indexed counts without any real new page. Fix: nothing needed for indexing safety (canonicals are correct); to stop the count growth, keep these variants from being linked. Internal links are clean (see 2 and 3). Code change only if the owner later reverses the slash decision. Decision: owner.

2. MEDIUM - Internal link to a 301. /features/flow-builder links to /blog/shopify-whatsapp-automation-what-to-automate-first, which 301s to /blog/whatsapp-automation-for-shopify. The crawler counted 16 inlinks to the old URL. It is not in the sitemap or llms.txt. Fix: repoint the link(s) to /blog/whatsapp-automation-for-shopify. Code change.

3. MEDIUM - Signup parameter URLs. Pricing links to /signup?plan=growth&cycle=yearly, plan=launch, plan=scale (3 URLs, 1 inlink each, crawled as 200). /signup and /login are noindex,follow with NO canonical tag (/signup?cycle=yearly&plan=* identical title, description, H1, 17 words). They are not in the sitemap, so they appear in Search Console as "Excluded by noindex". Fix: either leave (noindex is respected) or add a canonical to /signup on the parameter variants; low value. Code change, optional.

4. MEDIUM - /partners/terms is linked (1 inlink, from /partners) but is noindex,follow, title "draft under legal review", not in sitemap. Consistent, but it is a noindex URL that Google will list as excluded. No fix needed unless the owner wants it gone from the crawl path; if so, remove the link (owner decision).

5. MEDIUM - Thin indexable pages in the sitemap (words from crawler, rendered text for chat-rules 1,377 chars): /docs/reference/chat-rules (292 words), /docs/reference/commerce (297), /docs/reference/warranty-hub (294), /docs/reference/email (384); /blog/category/ai-and-inbox (128 words, 11 inlinks), /blog/category/meta-templates (216), /blog/category/automation (254), /blog/category/cod-rto (274); /about (218), /contact (135), /customers (359), /tools (332). The category pages are index lists with little unique text and are the most likely to land in "Crawled, currently not indexed". Fix: add an intro paragraph (80 to 150 words) and keep them in the sitemap, or, as owner decision, noindex the four thin categories. Intro text is a code/content change; noindex is an owner decision.

6. MEDIUM - Blog pagination: /blog, /blog/page/2, /3, /4 are all sitemap URLs with the identical H1 "Shopify India operator guides for WhatsApp growth", each self-canonical, 3 inlinks for pages 2 to 4. Fine technically, but paginated list pages in the sitemap are prime "crawled, not indexed" candidates. Fix: owner decision whether to drop /blog/page/N from the sitemap (code change to the sitemap generator) and give each page a distinct H1 (code change).

7. MEDIUM - Templated near-duplicates. /whatsapp-festival-templates/* (26 pages) pair at 0.39 to 0.42 shingle similarity (4-word shingles, nav stripped), e.g. krishna-janmashtami vs milad-un-nabi, easter vs good-friday. /compare/topedge-vs-wati-vs-aisensy vs /compare/topedge-vs-wati-vs-interakt-vs-aisensy 0.41. Nothing above 0.45, so no true duplicates, but 26 festival pages from one template with 39 to 42 percent shared phrasing is the likeliest source of "Crawled, not indexed" growth if the count rises as these were added. Fix: add festival-specific content per page (customs, send dates, example copy), or hold back low-value ones (owner decision).

8. LOW - 2-hop redirect: http://www.topedgeai.com/pricing 301 to https://www.topedgeai.com/pricing then 301 to https://topedgeai.com/pricing (2 redirects measured). Fix: Netlify domain/redirect rule sending http://www straight to https apex. Code/config change.

9. LOW - Sitemap lastmod is coarse: 73 URLs 2026-12-07, 38 on 2026-11-11, 12 on 2026-10-21. Bulk lastmod bumps (73 on one day) weaken the signal; only change when page content changes. Code change.

10. LOW - Two PDFs are crawlable and indexable (no X-Robots-Tag): /decks/topedge-ai-agency-proposal-deck.pdf and /decks/topedge-ai-partner-program-deck.pdf, 200, application/pdf, linked from pages and listed in llms.txt, not in sitemap. They will show as separate indexed or non-indexed items. Fix: owner decision whether they should rank; if not, add an X-Robots-Tag: noindex header in netlify.toml for /decks/*. Code change after owner yes.

11. LOW - /site.webmanifest is served as application/octet-stream (should be application/manifest+json). Minor; netlify headers fix. Code change.

12. LOW - Duplicate title across two URLs: "Shopify WhatsApp Automation: India Guide (2027) | TopEdge AI" appears on /blog/whatsapp-automation-for-shopify and the redirecting old slug (crawler followed the 301). Resolved by fix 2; no separate action.

13. INFO - No sitemap/robots conflicts; sitemap covers 175 of 175 indexable crawlable pages plus none missing; /login and /signup are the only noindex pages reachable and are rightly absent. /features/chat-rules has only 5 inlinks versus 168 for sibling feature pages (internal-link gap, not an orphan); add it to the feature nav or hub cards (code change).

## Answer to the main question
Nothing measured shows a sitemap URL that is excluded by technical error: all 175 are 200, indexable and self-canonical. Growth in non-indexed counts is most plausibly from (a) variant URLs that answer 200 and canonicalise (finding 1), the old blog slug and signup parameter URLs (2, 3), the noindex shells /login, /signup, /partners/terms, and 404/410 /community URLs, and (b) quality-based "Crawled, not indexed" on thin category/doc pages, pagination and templated festival pages (5, 6, 7). This audit did not query Search Console, so which of these Google actually reports was not measured.

Browser sandbox: render_page.py runs gave no sandbox warning in output tail; not verified further.
