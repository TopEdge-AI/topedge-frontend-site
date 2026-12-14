# Index state of every sitemap URL, and where docs should live (14 Dec 2026)

Source: OpenSEO `inspect_urls` (Search Console URL Inspection API), all 179 URLs in
`public/sitemap.xml`, run 14 Dec 2026. Live curl checks the same day.

## Result

| Group | In sitemap | Indexed | Not indexed |
|---|---|---|---|
| Everything else: blog, core, pricing, features, compare, tools, journeys, landing pages, legal | 115 | 115 | 0 |
| Docs | 38 | 28 | 10 |
| Festival template pages (25 + hub) | 26 | 5 (hub, New Year, Makar Sankranti, Diwali, Christmas) | 21 |
| **Total** | **179** | **148** | **31** |

Trend for sitemap URLs not indexed: 38 (19 Nov) to 32 (11 Dec) to 31 (14 Dec). It is falling.
/blog/organic-ecommerce-leads-short-form-video, unindexed on 11 Dec, is now indexed (crawled 13 Dec).

Not indexed, by reason:
- Festival, "URL is unknown to Google" (13): maha-shivaratri, holi, ugadi-gudi-padwa, eid-ul-fitr, rama-navami, easter, eid-ul-adha, raksha-bandhan, krishna-janmashtami, ganesh-chaturthi, dussehra, dhanteras, bhai-dooj.
- Festival, "Discovered - currently not indexed" (8): vasant-panchami, good-friday, akshaya-tritiya, onam, milad-un-nabi, navratri-durga-puja, karwa-chauth, chhath-puja.
- Docs, "Discovered - currently not indexed" (6): go-live-checklist, guides/segment-your-customers, reference/orders, reference/ai-brain, platform/whatsapp-service-window, platform/message-templates.
- Docs, "URL is unknown to Google" (4): guides/order-status-updates, reference/audience-crm, reference/analytics, reference/settings-billing.

## Why the Search Console "not indexed" number keeps rising

That report counts every URL Google has ever seen, not only sitemap URLs. Seen in today's
inspection results (referring URLs) and checked live:

| URL seen by Google | Live today | Report bucket |
|---|---|---|
| `/compare/wati/` and other slash variants | 200, canonical to `/compare/wati` | Alternate page with proper canonical |
| `/?ref=producthunt` | 200, canonical to `/` | Alternate page with proper canonical |
| `www.topedgeai.com/`, `http://topedgeai.com/` | 301 to `https://topedgeai.com/` | Page with redirect |
| `/whatsapp-cart-recovery/` (old URL) | 301 to `/features/journeys` | Page with redirect |
| `dash.topedgeai.com/docs` | 301 to `topedgeai.com/docs` | other host |
| `/login`, `/signup` | 200, `noindex, follow` | Excluded by noindex |

Each of these is correct behaviour. The count rises as Google finds more links (directories,
Product Hunt, the app). It is not a penalty and needs no fix. Slash 301s stay off (house rule).
The Search Console UI was signed out in the built-in browser, so the per-reason totals were not
read; the bucket names above come from Google's documented reasons and the earlier UI read of 28 Nov.

## Why the 31 pages are not indexed, and what was checked

- No technical block: every one is in the sitemap, returns 200, `index, follow`, self canonical.
- Not orphaned: each docs page has 39 to 41 internal links (the docs sidebar) plus 1 to 3 from
  feature pages, the demo page or posts. Each festival page has 4 (hub plus the previous 3 festivals).
- Not thin: docs pages carry 578 to 1,287 words in `<main>`; festival pages 1,317 to 1,413.
- Indexed docs have the same link profile (e.g. guides/whatsapp-broadcast, 39 links, 1,214 words),
  so links are not the difference. Google is choosing what to crawl. Festival pages still share
  about 52% of their text (scorecard 14 Dec), which reads as a template.

## What I changed, and what I deliberately did not

Changed: nothing on the site. There is no defect to fix, and every available lever makes things worse:
- **Noindex the 21 festival pages:** they move from "Discovered" to "Excluded by noindex". Same
  not-indexed count, and the spring festivals (Holi, Eid ul-Fitr, Ugadi) lose any chance to rank in season.
- **Delete them (410):** loses the seasonal pages; they still show as "Not found" for months.
- **More internal links:** already linked; indexed siblings have the same links.
- **Request indexing for all 31:** the quota is small and Google ignores repeated requests for low-priority URLs.

What will move them: unique copy per festival (the dashboard catalog rewrite, owner item since
20 Nov), and links from outside (directories, partners). The 27 Dec review (Day 40) decides
keep, merge or noindex with impressions data.

Owner action that helps now: in Search Console, Request indexing for the next three festivals
only (they matter first): vasant-panchami, maha-shivaratri, holi.

## Docs: main site, subdomain or dashboard?

**Keep them at topedgeai.com/docs.** Reasons:
1. A subfolder shares the domain's authority. A `docs.` subdomain is treated as a separate site
   for crawl budget and starts from zero; moving 38 URLs needs 38 redirects and months of re-crawl.
2. dash.topedgeai.com is the logged-in app. It already 301s `/docs` to the main site, which is right.
3. Docs bring buyers: product how-to queries (e.g. "whatsapp broadcast shopify") land on docs that
   link to /pricing and /features. 28 of 38 are indexed and gaining.
4. The 10 unindexed docs are not hurting anything. Unindexed pages do not pull down indexed ones
   unless the site is mostly low-quality, and 148 of 179 indexed is healthy.

Revisit only if docs grow past a few hundred pages, or if they need a separate docs tool (Mintlify,
GitBook); even then, serve them at /docs through a proxy, not a subdomain.
