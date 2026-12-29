import json,re,collections
D='seo-audit/2026-12-29/gsc/';L=lambda f:json.load(open(D+f))
OFF=['best-shipping-aggregators','shopify-seo-experts','development-companies','upsell-apps','trending-products','rto-meaning','profitable-ecommerce','organic-vs-paid','facebook-ads','organic-ecommerce-leads','evolution-of-ai','funnel-drop-off','topedge-ai-voice','best-shopify-marketing-apps']
g=lambda u:re.sub(r'https?://topedgeai.com','',u).rstrip('/') or '/'
rows=[r for f in('qp28-1.json','qp28-2.json') for r in L(f)['rows'] if '#' not in r['keys'][1]]
W={(r['keys'][0],g(r['keys'][1])):r for r in L('qp7.json')['rows']}
P={'questions':r"^(who|what|where|when|why|how|which|can|is|are|does|do|should|will)\b|\?",'comparing':r"\b(best|top|vs|versus|reviews?|compare|comparison|alternativ(e|es|a|as)|competitors?)\b",'buying':r"\b(buy|prices?|pricing|costs?|charges?|rates?|plans?|fees?|discount|coupon|deal|order|for sale|cheap(est)?|demo|trial|sign ?up|payments?)\b",'long':r"^(\S+\s+){4,}.*(whatsapp|cart|checkout|cod|prepaid|interakt|wati|sensy|bitespeed|zoko|kwik|gallabox|d2c|inbox|chatbot)",'topics':r"whats ?app|abandoned cart|cart recovery|\bcod\b|prepaid|interakt|wati|sensy|bitespeed|zoko|kwik|gallabox|kanal|getgabs|dondy|updatrr|shiprocket engage"}
c=collections.Counter();hit=[]
for r in rows:
    m=[k for k,p in P.items() if re.search(p,r['keys'][0],re.I)]
    c.update(m)
    if m and not any(o in r['keys'][1] for o in OFF) and '-site:' not in r['keys'][0]: hit.append(r)
print('rows',len(rows),dict(c),'buyer',len(hit))
f=lambda x:f"{x['clicks']}/{x['impressions']} @ {x['position']:.1f}" if x else '-'
out=[]
for r in sorted(hit,key=lambda r:-r['impressions']):
    q,p=r['keys'][0],g(r['keys'][1]);out.append(f"| {q[:110].replace('|','/')} | {p} | {f(r)} | {f(W.get((q,p)))} |")
open(D+'buyer-rows.md','w').write('\n'.join(out))
print('\n'.join(out[:60]))
print('NEW');
for (q,p),x in W.items():
    b=next((r for r in rows if r['keys'][0]==q and g(r['keys'][1])==p),None)
    if b and b['impressions']==x['impressions']>=2 and re.search(P['topics'],q,re.I) and '-site:' not in q:print(q,p,f(x))
