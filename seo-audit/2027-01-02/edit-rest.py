import re,sys,json
files={}; bad=0
def ed(p,a,b,n=1):
    global bad
    s=files.get(p) or open(p,encoding='utf8').read()
    c=s.count(a)
    if c!=n: print('MISS',p,c,a[:80]); bad=1
    assert '—' not in b
    files[p]=s.replace(a,b)
Q='src/data/blogPostsQ4.ts'
ed(Q,"<strong>Bitespeed’s paid plans start at ₹23,359.66 a month</strong> on its Shopify listing (checked 2 January 2027). For an Indian store that runs WhatsApp first and ships mostly COD, TopEdge AI (our own app) costs less: ₹1,999","<strong>Bitespeed’s paid plans start at ₹23,359.66 a month</strong> on its Shopify listing, with a free plan below them (checked 2 January 2027). For an Indian store that runs WhatsApp first and ships mostly COD, TopEdge AI (our own app) costs less than those paid plans: ₹1,999")
ed(Q,"<td>Free plan, then ₹23,359.66/mo</td><td>USD or INR</td>","<td>Free plan, then ₹23,359.66/mo (2 January 2027)</td><td>USD or INR</td>")
R='src/marketing/data/compareRefresh.ts'
s=open(R,encoding='utf8').read(); i=s.index("\n  bitespeed: {"); blk=s[i:i+12000]
ed(R,"  bitespeed: {\n    updated: '2026-12-20',","  bitespeed: {\n    updated: '2027-01-02',")
ed(R,"For an Indian Shopify store that wants to see the bill before a demo, TopEdge AI is the simpler buy: ₹1,999 a month including GST, or $19 on the Shopify App Store, with COD confirmation on every plan. Bitespeed publishes no prices: its pricing address redirects to a demo request, and its App Store listing says free to install with additional charges it does not list. Bitespeed is the stronger pick if you want AI voice calls and SMS from the same vendor. Read 25 November 2026.",
"For an Indian Shopify store that runs WhatsApp first and ships mostly COD, TopEdge AI is the simpler buy: ₹1,999 a month including GST, or $19 on the Shopify App Store, with COD confirmation on every plan. Bitespeed’s Shopify listing shows a free plan, then ₹23,359.66 a month for WhatsApp Insta Pro and ₹32,741.05 for Omnichannel. Bitespeed is the stronger pick if you want AI voice calls and SMS from the same vendor. Prices checked 2 January 2027.")
ed(R,"title: 'A price you can read before the call',\n        body: 'On 25 November 2026 bitespeed.co/pricing redirected to bitespeed.co/request-demo. TopEdge AI’s three plans are on our pricing page: ₹1,999, ₹3,999 and ₹6,499 a month including GST, sized at 100, 800 and 1,500 orders.'",
"title: 'A much lower first paid plan',\n        body: 'TopEdge AI’s three plans are ₹1,999, ₹3,999 and ₹6,499 a month including GST, sized at 100, 800 and 1,500 orders. Bitespeed’s first paid plan is ₹23,359.66 a month on its Shopify listing, one step above a free plan.'")
ed(R,"Bitespeed publishes no per-message rate, so there is nothing to compare until a quote arrives.","Bitespeed publishes no per-message rate, so ask for it in writing.")
ed(R,"title: 'A trial on your own orders, no demo first',\n        body: 'TopEdge AI’s trial is 14 days with 20 orders and 200 sends, started from the App Store or our site. Bitespeed’s listing shows no trial length.'",
"title: 'A trial from our site or the App Store',\n        body: 'TopEdge AI’s trial is 14 days with 20 orders and 200 sends, started from the App Store or our site. Bitespeed also lists a 14-day trial on its paid plans, on the App Store; its own website sends you to a demo form.'")
ed(R,"title: 'The plan price is not public',\n        body: 'Bitespeed’s Shopify listing reads “Free to install. Additional charges may apply.” and shows no plan price. Two lines on the same listing disagree on currency: “billed in USD/INR” and “billed in USD”.'",
"title: 'The step from free to paid is big',\n        body: 'Bitespeed’s Shopify listing goes from a free plan to ₹23,359.66 a month, with nothing in between. bitespeed.co/pricing still redirects to a demo request, so the prices are only on the listing.'")
ed(R,"'Review history matters to you: Bitespeed is rated 4.4 from 410 reviews on the Shopify App Store (20 December 2026), and TopEdge AI has none yet.'",
"'You want a free plan to start on, or a long review history: Bitespeed’s listing shows a free plan and 4.4 from 409 reviews (2 January 2027). TopEdge AI has a 14-day trial and no App Store reviews yet.'")
ed(R,"competitor: 'Not published (pricing page redirects to a demo request)'","competitor: 'Free plan, then ₹23,359.66/mo on the App Store'")
ed(R,"{ label: 'Billed yearly', topedge: '₹1,599/mo billed yearly', competitor: 'Not published' }","{ label: 'Billed yearly', topedge: '₹1,599/mo billed yearly', competitor: 'No yearly price listed' }")
ed(R,"competitor: 'Free to install, additional charges not listed'","competitor: 'Free, ₹23,359.66 or ₹32,741.05 a month, plus usage charges'")
ed(R,"competitor: 'Not shown on the listing'","competitor: '14 days on paid plans'")
ed(R,"competitor: '4.4 from 410 reviews (20 Dec 2026)'","competitor: '4.4 from 409 reviews (2 Jan 2027)'")
ed(R,"Bitespeed’s Shopify App Store listing “B: WhatsApp, Voice, SMS & Chat” and bitespeed.co. TopEdge AI prices include 18% GST on our site.","Bitespeed’s Shopify App Store listing “B: WhatsApp, Voice, SMS & Chat” and bitespeed.co. The listing does not say whether Bitespeed’s prices include GST. TopEdge AI prices include 18% GST on our site.")
ed(R,"{ title: 'Get the Bitespeed quote in writing', body: 'Ask for the plan, the per-message charge on top of Meta and the notice period. Then you are comparing two real numbers, not a demo against a price page.' }","{ title: 'Get Bitespeed’s message rate in writing', body: 'Ask for the per-message charge on top of Meta, whether the plan price includes GST, and the notice period. Then you are comparing two full bills.' }")
ed(R,"'Bitespeed does not publish a price. On 25 November 2026 bitespeed.co/pricing redirected to a demo request, and its Shopify App Store listing said free to install with additional charges it does not list. TopEdge AI starts","'Bitespeed costs ₹23,359.66 a month for WhatsApp Insta Pro and ₹32,741.05 for Omnichannel on its Shopify App Store listing, each with a 14-day trial, and there is a free plan below them (checked 2 January 2027). TopEdge AI starts")
ed(R,"'Free to install, but not priced beyond that. Bitespeed’s listing says additional charges may apply and does not show them, and WhatsApp messages still cost","'Yes, for a basic plan. Bitespeed’s listing shows a free plan with cart recovery, broadcasts and a support inbox, and paid plans from ₹23,359.66 a month. WhatsApp messages still cost")
ed(R,"'Bitespeed was rated 4.4 from 410 reviews on the Shopify App Store on 20 December 2026: 372 five-star and 28 one-star.","'Bitespeed was rated 4.4 from 409 reviews on the Shopify App Store on 2 January 2027: 371 five-star and 28 one-star.")
ed(R,"'TopEdge AI if you want published INR plans, 0% markup on Meta’s rates and COD journeys from ₹1,999 a month; Bitespeed if you want AI voice calls and SMS beside WhatsApp and are happy to price it with sales.","'TopEdge AI if you want plans from ₹1,999 a month with COD confirmation and 0% markup on Meta’s rates; Bitespeed if you want AI voice calls and SMS beside WhatsApp and its paid plans, from ₹23,359.66 a month, fit your budget.")
C='src/marketing/data/compareCompetitors.ts'
ed(C,"TopEdge AI vs Bitespeed (2027): Public Prices vs Demo Quote","TopEdge AI vs Bitespeed (2027): Prices, COD and AI Calls")
ed(C,"TopEdge AI vs Bitespeed for Shopify India, read 25 Nov 2026: plans from ₹1,999/mo incl. GST and 0% Meta markup vs no published Bitespeed prices.","TopEdge AI vs Bitespeed for Shopify India, checked 2 Jan 2027: ₹1,999/mo incl. GST and 0% Meta markup vs Bitespeed’s paid plans from ₹23,360/mo.")
ed(C,"TopEdge AI vs Bitespeed for Shopify India D2C brands, checked 25 November 2026.","TopEdge AI vs Bitespeed for Shopify India D2C brands, prices checked 2 January 2027.")
ed(C,"Read 25 Nov 2026: bitespeed.co/pricing redirects to a demo request, and Bitespeed’s Shopify listing (B: WhatsApp, Voice, SMS & Chat; 4.6 from 408 reviews then, 4.4 from 410 on 20 Dec 2026) shows “Free to install. Additional charges may apply.” with no plan prices or message rates. Rows we could not re-read that day are as checked in September 2026.","Prices checked 2 Jan 2027 on Bitespeed’s Shopify listing (B: WhatsApp, Voice, SMS & Chat; 4.4 from 409 reviews): a free plan, WhatsApp Insta Pro ₹23,359.66 and Omnichannel ₹32,741.05 a month, each paid plan with a 14-day trial, and no message rates. bitespeed.co/pricing redirects to a demo request. Other rows are as checked in September and November 2026.")
M='src/marketing/data/compareFeatureMatrix.ts'
ed(M,"No plan prices published: bitespeed.co/pricing redirects to a demo request, and the Shopify listing reads “Free to install. Additional charges may apply.” (read 25 Nov 2026)","Free plan, then ₹23,359.66/month (WhatsApp Insta Pro) or ₹32,741.05/month (Omnichannel) with a 14-day trial on its Shopify listing, plus usage charges (read 2 Jan 2027)")
ed(M,"No per-message rate published on bitespeed.co or its Shopify listing (read 25 Nov 2026)","No per-message rate published on bitespeed.co or its Shopify listing (read 2 Jan 2027)")
A='src/marketing/data/compareAlternatives.ts'
ed(A,"AI marketing, sales and support across WhatsApp, AI voice, SMS and email, priced after a sales demo.","AI marketing, sales and support across WhatsApp, AI voice, SMS and email, with a free plan and two paid plans.")
ed(A,"entryPrice: 'Not published: /pricing redirects to a demo request',\n    markup: 'Not published',\n    currency: 'Not published',\n    read: '2026-11-28',","entryPrice: 'Free plan, then ₹23,359.66/mo on its Shopify App Store listing',\n    markup: 'Not published',\n    currency: 'USD or INR',\n    read: '2027-01-02',")
P='src/marketing/pages/CompareAlternativesPage.tsx'
ed(P,"read 27 Nov 2026 to 1 Jan 2027","read 27 Nov 2026 to 2 Jan 2027"); ed(P,"const MODIFIED_ISO = '2027-01-01';","const MODIFIED_ISO = '2027-01-02';")
ed(P,"Each row was read on the date shown, in November or December 2026, on the vendor","Each row was read on the date shown, between November 2026 and January 2027, on the vendor")
ed(P,"""Nine of the ten publish a price you can read today. Bitespeed does not: on
                  28 November 2026 its pricing page redirected to a demo request, so the only way
                  to compare it is a written quote. Ask for the plan fee and the India message
                  rates as numbers before you spend a week evaluating.""","""All ten publish a price you can read today. Bitespeed’s is only on its Shopify App
                  Store listing: a free plan, then ₹23,359.66 a month (checked 2 January 2027). Its
                  own pricing page still redirects to a demo request, and it lists no India message
                  rate, so ask for that as a number before you spend a week evaluating.""")
ed('scripts/generate-content-dates.mjs',"const compareAlternatives = '2027-01-01';","const compareAlternatives = '2027-01-02';")
T='src/marketing/data/toolFinder.ts'
ed(T,"points: { topedge: 2, interakt: 2, aisensy: 2, wati: 1, bitespeed: -3 }","points: { topedge: 2, interakt: 2, aisensy: 2, wati: 1 }")
ed(T,"points: { topedge: 2, interakt: 2, aisensy: 2, wati: 1, bitespeed: -2 }","points: { topedge: 2, interakt: 2, aisensy: 2, wati: 1 }")
ed(T,"Publishes no price, so a store this size has to book a sales demo just to see a quote.","Has a free plan, but its first paid plan is ₹23,359.66 a month on the Shopify App Store (read 2 Jan 2027).",2)
ed(T,"Publishes no prices; its pricing page redirects to a demo request.","Has a free plan; its first paid plan is ₹23,359.66 a month on the Shopify App Store (read 2 Jan 2027).")
ed('src/marketing/components/tools/ToolFinder.tsx',"last checked October 2026.","last checked between October 2026 and January 2027.")
# Trustpilot, read on the live page 2 Jan 2027
J='src/marketing/data/socialProof.json'
ed(J,'"reviews": "8",\n    "asOf": "20 December 2026",\n    "retrieved": "20 December 2026"','"reviews": "9",\n    "asOf": "2 January 2027",\n    "retrieved": "2 January 2027"')
old=[("The overall software experience is top-notch, it's Indian software but feels like US Grade software quality.","Tirth P."),("Topedge helped me a lot to solve issues with my ecomm business like abandoned cart followups, complete tracing of what a lead did and where it dropped off. Their support team is very helpful.","Shubham P."),("In 2 days their team built me everything on the software... I'm on their ₹1,999 base plan, and mostly every feature is unlocked on every plan.","Robin")]
new=[("Excellent product has all major features that many flagship providers don't give for 10x the price.","Krunal Patel"),("great product , highly supportive support team. Best of all they have all cool and advance features which i have never seen in other products in my experience","Anand Patel"),("At first their team built me everything, their growth team stay connected with us everytime... I think the better USP they have is the after support they provide on my account.","Tirth Naliyapara")]
K='scripts/check-landing-pages.mjs'
for (ot,oa),(nt,na) in zip(old,new):
    ed(J,f'"text": "{ot}",\n        "author": "{oa}"',f'"text": "{nt}",\n        "author": "{na}"')
    q='"' if "'" in ot else "'"; nq='"' if "'" in nt else "'"
    ed(K,f"[{q}{ot}{q}, '{oa}']",f"[{nq}{nt}{nq}, '{na}']")
s=files[J]
d=json.loads(s); drop=[r for r in d['reviews'] if r['author'] in('Consumer','Solanki Ira','Krunal Patel')]; assert len(drop)==3
for r in drop:
    a=s.index('"author": "%s",\n      "rating"'%r['author']); st=s.rfind('    {\n',0,a); en=s.index('\n    }',a)+6
    s=s[:st].rstrip().rstrip(',')+(s[en:] if s[en]!=',' else ','+s[en+1:]) 
json.loads(s); files[J]=s
ed(K,"html.includes('retrieved 6 October 2026')","html.includes('retrieved 2 January 2027')")
ed(K,"Two were corrected against the live page on 13 Oct 2026 by the\n// owner: our transcription had softened Tirth P.'s wording and elided a clause\n// from Robin's.","All three were replaced on 2 Jan 2027: the earlier three were no longer\n// on the live page that day. These were read there, word for word; the three\n// dots in the last one mark words left out.")
G='scripts/generate-landing-pages.mjs'
ed(G,"Verbatim Trustpilot reviews, retrieved 6 Oct 2026.","Verbatim Trustpilot reviews, retrieved 2 Jan 2027.")
ed(G,"h: 'In 2 days their team built me everything'","h: 'At first their team built me everything'")
for f in ['whatsapp-abandoned-cart-recovery-app','rto-reduction-shopify','shopify-whatsapp-integration','shopify-whatsapp','shopify-whatsapp-order-notifications']: ed(f'scripts/lp/{f}.body.html','retrieved 6 October 2026','retrieved 2 January 2027')
# sources
S='src/data/sources.ts'; s=open(S,encoding='utf8').read()
add={
'aisensyPricing':'monthly, quarterly and yearly views unchanged (quarterly: Basic ₹1,425, Pro ₹3,040, ₹8,645 a month for the third plan); ₹1.09 and ₹0.145 unchanged. The Enterprise quarterly total was cut off on screen.',
'aisensyOfferPage':'the offer is still live with the same prices, ₹3,999 + GST for 3 months or ₹1,200 a month + GST yearly.',
'aisensyShopifyListing':'4.1 from 54 reviews (30 five-star, 8 four-star, 3 three-star, 13 one-star), one-time charge ₹93.81.',
'gallaboxPricing':'both billing views unchanged; 7-day trial without a card on Basic.',
'gallaboxRateCard':'India marketing ₹0.9926 and utility ₹0.1323, unchanged.',
'gallaboxShopify':'still names COD to prepaid, cart reminders and COD order flows.',
'gallaboxShopifyListing':'4.2 from 5 reviews; Add-on ₹469.07 a month, yearly plans ₹1,00,193.26, ₹2,21,776.08 and ₹4,24,414.13 (only the exchange rate moved).',
'interaktPricing':'all three billing views unchanged; AI Agents add-on ₹3,000.',
'interaktRateTable':'India rates unchanged.',
'interaktShopifyListing':'4.3 from 248 reviews; ₹1,970.09, ₹3,846.37, ₹4,784.51 and ₹9,287.58 a month, the same dollar prices at a new exchange rate; 14-day trial.',
'watiPricing':'monthly, quarterly and annual prices and the add-ons unchanged; 7-day trial.',
'watiRateCard':'Growth 1.0357, Pro 0.9926 and Business 0.9667 per marketing message, unchanged.',
'bitespeedPricing':'bitespeed.co/pricing still redirects to /request-demo, but Bitespeed now publishes plan prices on its Shopify App Store listing (bitespeedListing), so “publishes no prices” above is WITHDRAWN. No per-message rate is published on either.',
'bitespeedListing':'the listing now shows plans. Free plan: chat button, AI voice agent, abandoned cart recovery, broadcasts, support inbox, popup widget, spin the wheel. WhatsApp Insta Pro ₹23,359.66 a month and Omnichannel ₹32,741.05 a month, each with a 14-day free trial; Omnichannel names 25k free emails a month, calling and a dedicated manager. “All charges are billed in USD/INR. Recurring and usage-based charges are billed every 30 days.” No word on GST. 4.4 from 409 reviews: 371 five-star, 7 four-star, 3 two-star, 28 one-star. About $249 and $349 is our sum at ₹93.81 a dollar.',
'bitespeedTerms':'unchanged: 1-year lock-in, automatic renewal.',
'bitespeedInternationalPricing':'unchanged, three plans with “Contact us”.',
'topedgeTrustpilot':'4.3 out of 5 from 9 reviews, all 9 read in full.'}
for k,t in add.items():
    m=re.search(r"\n  %s: \{\n.*?\n  \},"%k,s,re.S)
    if not m: print('NO SOURCE',k); bad=1; continue
    b=m.group(0); n=re.sub(r"',\n(\s+)verified: '[\d-]+'",lambda x:f" Re-read 2 January 2027: {t}',\n{x.group(1)}verified: '2027-01-02'",b)
    if n==b: print('NO CLAIM END',k); bad=1
    s=s.replace(b,n)
files[S]=s
if bad: sys.exit('nothing written')
for p,s in files.items(): open(p,'w',encoding='utf8').write(s)
print('written',len(files))
