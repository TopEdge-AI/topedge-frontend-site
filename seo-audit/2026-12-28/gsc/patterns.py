import json,os,re,collections
R=os.path.expanduser('~/.claude/projects/-Users-patelmoksh-Downloads-topedge-netlify-final/0cdb65ba-23e7-49a2-a4f1-fa15b1be4cfb/tool-results/')
qp=json.load(open('seo-audit/2026-12-28/qp.json'))['rows'];w=json.load(open(R+'toolu_01AJsVqJQGoyuVPubwvYPcX2.txt'))['rows']
cc=json.load(open(R+'mcp-eded9dfb-3f9b-439b-a309-2d2c4d6caa0f-get_search_console_performance-gmwstdjrrjmb.txt'))['rows']
print('cc clicks',sum(r['clicks'] for r in cc),'imps',sum(r['impressions'] for r in cc))
for r in cc:
    if r['clicks']: print(r['keys'][0][21:],r['keys'][1:],r['clicks'],r['impressions'],round(r['position'],1))
P={'questions':r"^(who|what|where|when|why|how|which|can|is|are|does|do|should|will)\b|\?",'comparing':r"\b(best|top|vs|versus|reviews?|compare|comparison|alternativ(e|es|a|as)|competitors?)\b",'buying':r"\b(buy|prices?|pricing|costs?|charges?|rates?|plans?|fees?|discount|coupon|deal|order|for sale|cheap(est)?|demo|trial|sign ?up|payments?)\b",'long':r"^(\S+\s+){4,}.*(whatsapp|cart|checkout|cod|prepaid|interakt|wati|sensy|bitespeed|zoko|kwik|gallabox|d2c|inbox|chatbot)",'topics':r"whats ?app|abandoned cart|cart recovery|\bcod\b|prepaid|interakt|wati|sensy|bitespeed|zoko|kwik|gallabox|kanal|getgabs|dondy|updatrr|shiprocket engage"}
OFF=['shipping-agg','seo-experts','development-comp','upsell','trending','rto-meaning','profitable','organic-','facebook-ads','evolution','funnel']
g=lambda u:re.sub(r'https?://topedgeai.com','',u).split('#')[0] or '/'
rows=[r for r in qp if '#' not in r['keys'][1]]
W={(r['keys'][0],g(r['keys'][1])):r for r in w if '#' not in r['keys'][1]}
hit=[]
cnt=collections.Counter()
for r in rows:
    m=[k for k,p in P.items() if re.search(p,r['keys'][0],re.I)]
    for k in m: cnt[k]+=1
    if m and not any(o in r['keys'][1] for o in OFF) and '-site:' not in r['keys'][0]: hit.append((r,m))
print(len(rows),cnt,'buyer rows',len(hit))
hit.sort(key=lambda t:-t[0]['impressions'])
for r,m in hit:
    if r['impressions']>=6 or 'questions' in m:
        x=W.get((r['keys'][0],g(r['keys'][1])));print(f"{r['keys'][0][:95]} | {g(r['keys'][1])[:60]} | {r['clicks']}/{r['impressions']}@{r['position']:.1f} | "+(f"{x['clicks']}/{x['impressions']}@{x['position']:.1f}" if x else '-'))
print('\nNEW last week, not seen before (28d==7d)')
for (q,p),x in W.items():
    b=next((r for r in rows if r['keys'][0]==q and g(r['keys'][1])==p),None)
    if b and b['impressions']==x['impressions'] and x['impressions']>=2 and any(re.search(v,q,re.I) for v in P.values()) and '-site:' not in q and not any(o in p for o in OFF): print(q,'|',p,x['impressions'],round(x['position'],1))
print('\nCANNIBAL')
d=collections.defaultdict(list)
for r in rows: d[r['keys'][0]].append((g(r['keys'][1]),r['clicks'],r['impressions'],round(r['position'],1)))
for q,l in d.items():
    l=[x for x in l if x[2]>=3 and x[3]>10]
    if len(l)>1 and re.search(P['topics'],q,re.I): print(q,l)
