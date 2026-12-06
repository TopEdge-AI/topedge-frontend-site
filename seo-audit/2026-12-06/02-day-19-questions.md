# Day 19 (6 Dec 2026): question research and AI answer check

## Track F row 19: `is ecommerce business profitable in india`

Owner page: `/blog/profitable-ecommerce-business-india`
(`2026-11-10/01-page-by-page-audit.csv` gives this page `primary_keyword = is ecommerce profitable in india`
and already auto-flags "keyword missing in title, H1, description".)

### Search Console, 3 months to 3 Dec 2026 (OpenSEO connector, read 6 Dec). Verified.

Page total: 67 query rows, 1 click. The question family on its own:

| Query | Impressions | Avg position | Clicks |
|---|---|---|---|
| is ecommerce business profitable in india | **64** | 6.8 | 0 |
| is e commerce business profitable in india | 28 | 6.8 | 0 |
| e commerce business monthly income in india | 15 | 6.2 | 0 |
| are ecommerce sites profitable in india | 14 | 11.4 | 0 |
| is ecommerce advertising profitable in india | 10 | 11.3 | 0 |
| ecommerce business profit margin | 8 | 4.6 | 0 |
| e commerce business profit margin | 8 | 4.9 | 0 |
| e commerce business profit | 5 | 7.8 | 0 |
| electronic business profit margin | 5 | 8.4 | 0 |
| profit margin in electronic business | 5 | 8.6 | 0 |
| ecommerce business is profitable or not | 4 | 9.3 | 0 |
| e commerce profit margin | 3 | 4.3 | 0 |
| what is a good profit margin for ecommerce | 1 | 9.0 | 0 |

The row in 8.8 said 55 @ 6.5; the re-read on 6 Dec is **64 @ 6.8**, so the question is still growing.
The "is it profitable" family alone is **111 impressions at positions 6.8 to 11.4 with zero clicks**.

A second finding the plan row did not have: **`e commerce business monthly income in india`, 15 @ 6.2**,
and `is ecommerce advertising profitable in india`, 10 @ 11.3. Searchers want the rupee answer
("how much do people make") and the ad-cost answer, not a margin-theory page.

### AI answer check (rule 6.5). Verified, read 6 Dec 2026, Google India (`gl=in`), not signed in.

Query: `is ecommerce business profitable in india`. An **AI Overview is shown**.

- Its answer opens: "Yes, an e-commerce business can be profitable in India", then margins "often cited
  around 15%-30%", then ad spend, returns and RTO, sourcing, and compliance costs.
- **topedgeai.com is NOT cited in the AI Overview.** Cited sources: Reddit (r/StartUpIndia, repeatedly),
  YouTube (Konnection Business), FluentCart, Coursera.
- topedgeai.com **is** in the organic results, around the 6th blue link, titled
  "Ecommerce Profit Margins in India 2026: CAC, RTO & COD", snippet taken from our summary.
- Read of the trend, not of one prompt: the Overview is built from lived-experience threads plus
  generic guides. Nothing in the top ten shows the arithmetic of one real order. Our ₹799 kurta section
  does, which is the citable asset; it is currently buried under a theory H2 and a title that never
  says the word "profitable" as a question.

### People Also Ask (same SERP, 6 Dec)

1. How much can you earn from e-commerce in India?
2. What are 5 disadvantages of e-commerce?
3. Is e-commerce worth it in 2026?
4. What are the 7 types of e-commerce?

### People also search for (same SERP, 6 Dec)

is ecommerce business profitable in india reddit; ... quora; **e commerce business monthly income in
India**; how much investment needed to start E commerce business in India; license required for
e commerce business in India; best ecommerce business ideas in India.

### Organic top ten, read 6 Dec (who holds 3 to 10)

Reddit r/StartUpIndia, Reddit r/indianstartups, Amazon.in business blog, Quora, YouTube
(Konnection Business), **topedgeai.com**, Coursera, Bajaj Finserv, Docsico, YouTube.
No vendor page and no calculator. Winnable: two of the ten are forums and two are YouTube.

### OpenSEO credits

**23 credits** at the start of Day 19 (down from 67 on 5 Dec). No `get_keyword_metrics` and no
`get_serp_results` call was made today: at 4 credits a keyword the balance would not survive it.
Every number above is Search Console (free connector) or read in the built-in browser.
