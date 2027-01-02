# Writes review/<slug>.md from the built pages. Gates are written by hand below; page details are read from dist.
import re,json,html,os
D='seo-audit/2027-01-02'
T=lambda s: html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',s))).strip()
BS='https://apps.shopify.com/bitespeed-fb-messenger-chatbot'
F={
'bs':f'| Bitespeed: free plan; WhatsApp Insta Pro ₹23,359.66 and Omnichannel ₹32,741.05 a month; 14-day trial on both | {BS} | Changed: our page said no price was published |',
'bsr':f'| Bitespeed 4.4 from 409 reviews, 371 five-star; no per-message rate; nothing about GST | {BS} | Updated |',
'bsw':'| Bitespeed’s own pricing link still opens a demo request | https://www.bitespeed.co/pricing | Unchanged |',
'tp':'| TopEdge AI on Trustpilot: 4.3 from 9 reviews | https://www.trustpilot.com/review/topedgeai.com | Changed from 8 |',
'ph':'| TopEdge AI on Product Hunt: 5.0 from 8 reviews | https://www.producthunt.com/products/topedge-ai/reviews | Unchanged |',
'ik':'| Interakt 4.3 from 248 reviews | https://apps.shopify.com/interakt-marketing | Changed from 246 |',
'lock':'| Bitespeed’s terms: 1-year lock-in | Bitespeed’s Terms and Conditions | Unchanged |',
}
N='No title, heading, section or link changed.'
P=[
('/blog/bitespeed-pricing-india','8 December 2026','The page said Bitespeed publishes no price. It now does, on its Shopify listing. Plan table, answer box, summary, bill estimate, FAQs, description, cover picture price and alt text corrected.',['bs','bsr','bsw','lock'],'No title or heading changed. The page is locked for ranking edits until 11 January, and nothing was changed for ranking.'),
('/blog/bitespeed-alternative-shopify-india','20 December 2026','Bitespeed’s price, trial, rating and the sentences that said no price is published.',['bs','bsr','bsw'],'No title or heading changed.'),
('/blog/best-whatsapp-apps-for-shopify','24 December 2026','Bitespeed’s row and entry, Interakt’s review count, our own Trustpilot count.',['bs','bsr','ik','tp','ph'],'No title or heading changed; the title is locked.'),
('/blog/best-shopify-app-for-abandoned-cart-recovery-india','1 January 2027','Bitespeed’s price cells and entry.',['bs','bsr','bsw'],'No title or heading changed.'),
('/blog/how-to-choose-whatsapp-app-shopify-app-store','25 December 2026','One sentence: Bitespeed shows plan prices on its listing but no per-message rate.',['bs','bsr'],N),
('/compare/bitespeed','20 December 2026','Verdict, price rows, three reasons, FAQs, description, and wording that was no longer true.',['bs','bsr','bsw'],'**Exception, for the owner to check:** the title and three card headings were changed on a Saturday because they stated something false ("Public Prices vs Demo Quote", "The plan price is not public", "A price you can read before the call", "A trial on your own orders, no demo first").'),
('/compare/alternatives','1 January 2027','Bitespeed’s card, the reading dates and the line that said one app publishes no price.',['bs','bsr'],'No title or heading changed.'),
('/customers','23 December 2026','Trustpilot count 8 to 9; three quotes that are not on our Trustpilot page replaced with three that are, word for word; the share picture redrawn with the same three.',['tp','ph'],'No title or heading changed. Why the old quotes are not on Trustpilot is not known.'),
('/tools/best-whatsapp-tool-for-shopify','23 December 2026','Bitespeed’s cautions, and the score penalty for "no public price" removed.',['bs','bsr'],'No title or heading changed.'),
]
SUMS={'/blog/bitespeed-pricing-india':'- ₹23,359.66 / ₹93.81 = $249; ₹32,741.05 / ₹93.81 = $349 (estimate)\n- 12 x ₹23,359.66 = ₹2,80,316, shown as about ₹2.80 lakh\n- ₹1,761 + ₹23,360 = ₹25,121; ₹9,034 + ₹23,360 = ₹32,394; ₹27,331 + ₹23,360 = ₹50,691',
'/blog/bitespeed-alternative-shopify-india':'- 12 x ₹23,359.66 = ₹2,80,316, shown as about ₹2.80 lakh'}
def built(path):
  for f in ('dist'+path+'.html','dist'+path+'/index.html'):
    if os.path.exists(f): return f
  raise SystemExit('not built: '+path)
for path,last,what,facts,note in P:
  h=open(built(path),encoding='utf-8').read()
  def g(r):
    m=re.search(r,h,re.S); return m[1] if m else 'not found'
  faqs=[];dates=set()
  def walk(o):
    if isinstance(o,dict):
      if o.get('@type')=='Question': faqs.append(o['name'])
      if 'dateModified' in o: dates.add(o['dateModified'])
      for v in o.values(): walk(v)
    elif isinstance(o,list):
      for v in o: walk(v)
  for s in re.findall(r'<script[^>]*ld\+json[^>]*>(.*?)</script>',h,re.S): walk(json.loads(s))
  slug=path.split('/')[-1]; fc=f'{D}/fact-check/{slug}.md'
  line='not run'
  if os.path.exists(fc):
    line=next((l.strip() for l in open(fc,encoding='utf-8') if re.search(r'\d+ (numbers )?traced|untraced',l,re.I)),'see file')
  tool=slug=='best-whatsapp-tool-for-shopify'
  moved='The date did not move: this page shares one fixed date with the other product pages.' if tool else 'The date moved to 2 January 2027 because facts on the page changed.'
  rows='\n'.join(F[x] for x in facts)
  out=f'''# Review: {path} (2 January 2027)

What changed: {what}

- Live URL: https://topedgeai.com{path} (unchanged)
- Title: {T(g(r'<title[^>]*>(.*?)</title>'))}
- Description: {html.unescape(g(r'<meta[^>]*name="description"[^>]*content="([^"]*)"'))}
- H1: {T(g(r'<h1[^>]*>(.*?)</h1>'))}
- Share picture alt: {html.unescape(g(r'<meta[^>]*property="og:image:alt"[^>]*content="([^"]*)"'))}
- Last changed: {last}
- Structured data date: {', '.join(sorted(dates)) or 'none'}
- FAQ questions: {' / '.join(dict.fromkeys(faqs)) or 'none'}

## Facts read on 2 January 2027
| Fact | Source | Result |
|---|---|---|
{rows}

## Gates
Factual fix only (14-day rule): gates 5, 7 and 8 apply. {note}

5. **Disclosure: Pass.** The own-product line and the ranking are unchanged.
7. **True and sourced: Pass.** Every changed fact is in the table above and in src/data/sources.ts or socialProof.json.
8. **Honest date: Pass.** {moved}

Fact-check tool: {line}
'''
  if path in SUMS: out+='\n## Sums\n'+SUMS[path]+'\n'
  open(f'{D}/review/{slug}.md','w',encoding='utf-8').write(out)
  print(slug,'|',sorted(dates),'|',len(faqs),'FAQ |',line)
print(len(P),'reviews written')
