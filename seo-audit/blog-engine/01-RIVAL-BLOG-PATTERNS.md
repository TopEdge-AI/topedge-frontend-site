# How rival blogs pick topics and build posts (read 14 Dec 2026)

**Source:** each rival's public XML sitemap, fetched 14 Dec 2026 and saved as
`rival-sitemaps-2026-12-14.json`. Nine posts were also fetched and measured (word count, H2s,
images, tables, schema, title and description length). Rival pages are studied only for
structure. Never copy their wording, lists or data.

**Why the counts are approximate:** the topic types come from slug keywords, so they are a
rough sort. "Last modified" is the sitemap's own date. Some sites re-stamp every URL on each
build (AiSensy and Updatrr show one date for every page), so that date is not a publish date.

## 1. What each rival publishes

| Rival | Posts (English) | Pace | What most of it is | Where buyers come from |
|---|---|---|---|---|
| **Wati** | 520 in /en/blog, plus 8 languages (about 1,150 in all) | About 10 new or updated a day in December | WhatsApp how-to and "WhatsApp API" explainers (errors, templates, character limits, pricing, CRM), plus a large new AI voice agent cluster | Huge range of WhatsApp-user queries; brand power carries it |
| **AiSensy** | 130 tutorials, 79 case studies, about 100 template pages, 74 chatbot templates, 24 AI agent templates | Large libraries, not dated posts | Templates by industry ("whatsapp-marketing-template-payment-reminder"), product tutorials, many small-business case studies | Template and how-to searches, then signup from the template |
| **Bitespeed** | None found | n/a | `/blog` now redirects to the home page and no sitemap is published | It does not use a blog to get clients |
| **Updatrr** | 6 guides, 7 "best" pages, 25 "Updatrr vs X" pages | One batch | Almost all comparisons, plus 6 short guides of about 800 words (RTO, COD to prepaid, Shopify WhatsApp API) | Comparison and "best app" searches |
| **Getgabs** | 106 posts, 9 alternatives pages | About 1 a day in December | "Automate X on WhatsApp" guides (COD confirmation, delivery updates, payment reminders), API admin problems (access token, permissions, error 131026, switching provider), "best X tools" lists | People already running WhatsApp who hit a job or a problem |
| **Kanal** | 86 posts, 37 glossary terms, 22 "best Shopify apps" lists, 24 alternatives, 13 calculators, 4 playbooks | Several a week | WhatsApp operations explained for Shopify (quality rating, opt-in, broadcast, templates, catalog), "best Shopify X apps" outside WhatsApp, rival pricing pages (Klaviyo, Omnisend, Tidio), a 2027 marketing calendar | Shopify merchants at every stage; the glossary and calculators feed AI answers |
| **Kaching** | 38 posts, 11 case studies | Clusters every few weeks | One topic cluster at a time around its own product: bundles and AOV, then popups, then subscriptions. Each cluster has a how-to, a "best apps" list and an alternatives post | Shopify how-to searches for the exact job its app does |

## 2. The patterns that bring clients, not just readers

1. **Job-to-be-done how-to, ending in the product.** Getgabs: "Automate COD order
   confirmation on WhatsApp", "Convert COD orders to prepaid on WhatsApp". Kaching: "How to
   create a bundle on Shopify (3 methods)", where method 1 is its own app. The reader wants the
   exact job the product does.
2. **Problems that only active WhatsApp senders hit.** Wati: API error codes. Kanal: quality
   rating explained. Getgabs: error 131026, access token, switching provider. These readers
   already pay a provider, so they are switchers. Our rival-pricing posts reach the same people
   from a different angle.
3. **Copy-ready templates.** AiSensy runs over 200 template pages; Kanal has "15 WhatsApp
   abandoned cart templates that convert". The reader copies one, then needs a tool to send it.
4. **Topic clusters, one at a time (Kaching).** A pillar how-to, a "best apps" list and an
   alternatives page, all linked, published within weeks of each other. This is how a small
   site earns topical authority without a big domain.
5. **"Best Shopify X apps" beyond the rival's own category (Kanal).** It appears in its own
   list, but most entries are not rivals, so Google treats the list as useful. It brings
   Shopify owners who are shopping for apps right now.
6. **Calculators and glossary for AI answers (Kanal).** Short definition pages (quality
   rating, utility template, customer service window) are what AI Overviews quote.
7. **Case studies with numbers (Kaching, AiSensy).** Titles carry the result ("boosted AOV by
   28%"). We cannot do this until a brand approves its numbers (plan row 37).

The owner is right that rival pricing posts alone will not fill the funnel. Our Search Console
backs this: pricing and alternatives posts collect impressions, but readers compare and leave.
Patterns 1 to 5 reach store owners before they have picked a tool.

## 3. How their posts are built (measured 14 Dec)

| Post | Words | H2s | Images | Tables | FAQ (schema) | Schema |
|---|---|---|---|---|---|---|
| Kanal, quality rating | about 3,400 | 13 | 21 | 1 | 7 | BlogPosting, FAQPage, HowTo, Breadcrumb |
| Kanal, cart recovery templates | about 3,700 | 11 | 21 | 1 | 6 | same |
| Getgabs, automate COD confirmation | about 2,300 | 9 | 1 | 1 | 5 | Article, FAQPage, Person author |
| Getgabs, COD to prepaid | about 2,700 | 10 | 1 | 4 | 5 | same |
| Wati, API error codes | about 5,250 | 9 | 1 | 2 | 10 | Article, FAQPage, Person |
| Updatrr, reduce RTO | about 830 | 11 | 0 | 0 | 3 | FAQPage only |
| Kaching, create bundles | about 2,000 | 7 | 4 | 1 | 0 | BlogPosting, Person |
| Kaching, best WhatsApp apps | about 4,500 | 15 | 13 | 1 | 0 | BlogPosting, Person |
| AiSensy, template guidelines | about 1,450 | 6 | 6 | 0 | 0 | none |

What they share:
- **Title:** 51 to 61 characters, the searched words first, a number or the year after them.
- **Description:** 120 to 160 characters, the answer in plain words.
- **Canonical:** self-referencing on every post.
- **Opening:** a short "key takeaways" or "read this first" block.
- **H2s:** questions or steps, 7 to 15 of them.
- **Ending:** a product section and related links.
- **Kanal** illustrates every section, with about 21 images a post.
- **Getgabs and Wati** use one cover image and carry the substance in tables.
- **Updatrr's** 830-word guides are the thinnest. Do not copy them: they are what Google's
  scaled-content policy describes.

**What this means for us:** our own standard (DAILY-PROMPT section 7) already matches the
best of these. The gap is topic choice, not page build.

## 3. Deeper read, 19 Dec 2026 (38 posts read as raw HTML, 9 sitemaps; working files were in the session scratchpad)

**Correction to section 1:** Wati's "about 10 a day" was lastmod re-stamps and translations, not new posts. Real new English posts: about 1 to 3 a week for Wati, Getgabs and Kanal. Lastmod spikes at AiSensy, Zoko, GoKwik and Gallabox are bulk re-stamps and year bumps.

**Self-ranking:** 24 of 24 rival listicles and alternative pages put the vendor #1 in its own category. None says plainly "this is our product". Only Zoko gives itself real "Not ideal for" lines and a "Who should not pick Zoko" H2; Kanal writes "When Wati is the better choice" on its vs page. **Outside its category, Kanal leaves itself out of the ranking** ("Kanal has no tracking page, so it is not ranked") and shows itself in a separate featured box; Zoko leaves itself out of its COD list.

**What ranks (US index, approximate):**
- AiSensy and Zoko win the listicles.
- "X alternative" queries go to G2, Capterra and AlternativeTo.
- COD confirmation and cart recovery queries go almost entirely to Shopify App Store listings, so our App Store listing matters more there than any post.

**Signals to avoid (seen at rivals):**
- placeholder headings and editing notes left in published text (Gallabox);
- no-author template posts (Interakt "[EXPLAINED]");
- FAQs shown without answers (GoKwik);
- "2 min read" stamped on 3,500 words (Getgabs);
- ratings that disagree inside one post (GoKwik).
