import json,glob,os,re,csv,collections,sys
R=os.path.expanduser('~/.claude/projects/-Users-patelmoksh-Downloads-topedge-netlify-final/0cdb65ba-23e7-49a2-a4f1-fa15b1be4cfb/tool-results/')
O='seo-audit/2026-12-28/gsc/'
P='mcp-eded9dfb-3f9b-439b-a309-2d2c4d6caa0f-get_search_console_performance-'
L=lambda n:json.load(open(R+n))
qp28=L(P+'usjmdjahasxy.txt')['rows']+L('toolu_01HaoYWFLR1ys1QcWXmXaHah.txt')['rows']
qp7=L('toolu_01AJsVqJQGoyuVPubwvYPcX2.txt')['rows']
pdF=[P+'uakcjhcbcbyb.txt',P+'ovcdtltepodw.txt',P+'nnphlvvlmmnl.txt','toolu_015nsZJ9kZ9uf38EqczU3qE5.txt']
for i,f in enumerate(pdF): json.dump(L(f),open(O+f'page-date-{i+1}.json','w'))
pd=[r for f in pdF for r in L(f)['rows']]
ai=L('toolu_01QoEzecEPzA4aZrqVm2FL2V.txt')['rows']
cc=L(P+'gmwstdjrrjmb.txt')['rows']
json.dump({'rows':qp28},open('seo-audit/2026-12-28/qp.json','w'))
def path(u): return re.sub(r'^https?://topedgeai\.com','',u).split('#')[0].rstrip('/') or '/'
OFF=['best-shipping-aggregators','shopify-seo-experts','development-companies','upsell-apps','trending-products','rto-meaning','profitable-ecommerce','organic-vs-paid','facebook-ads','organic-ecommerce-leads','evolution-of-ai','funnel-drop-off','topedge-ai-voice','best-shopify-marketing-apps']
def kind(p):
    if p.startswith('/whatsapp-festival'): return 'festival'
    if p.startswith('/docs'): return 'docs'
    if p in('/','/about','/contact','/services','/customers','/privacy','/terms','/partners','/blog','/watch/topedge-ai-demo','/testimonials') or p.startswith('/blog/category') or p.startswith('/blog/page'): return 'brand/other'
    if any(o in p for o in OFF): return 'off'
    return 'buyer'
nh=[r for r in pd if '#' not in r['keys'][0]]
def agg(a,b,rows=nh):
    d=collections.defaultdict(lambda:[0,0,0.0])
    for r in rows:
        if a<=r['keys'][1]<=b:
            x=d[path(r['keys'][0])];x[0]+=r['clicks'];x[1]+=r['impressions'];x[2]+=r['impressions']*r.get('position',0)
    return d
W={'15-21 Nov':('2026-11-15','2026-11-21'),'13-19 Dec':('2026-12-13','2026-12-19'),'20-26 Dec':('2026-12-20','2026-12-26')}
A={k:agg(*v) for k,v in W.items()}
print('page-date rows',len(pd),'qp28',len(qp28),'qp7',len(qp7),'ai',len(ai),'cc',len(cc))
for k,d in A.items():
    t=collections.defaultdict(lambda:[0,0,0])
    for p,x in d.items():
        for i in range(3): t[kind(p)][i]+=x[i]
    print(k,{q:(v[0],v[1],round(v[2]/max(1,v[1]),1)) for q,v in t.items()},'all',sum(v[0] for v in t.values()),sum(v[1] for v in t.values()))
def lose(a,b,ttl):
    print('\n##',ttl)
    for p in sorted(a,key=lambda p:-a[p][1]):
        x=a[p];y=b.get(p,[0,0,0])
        if x[1]<50 or kind(p) in('off',): continue
        pa=x[2]/x[1];pb=y[2]/y[1] if y[1] else 0
        if (x[0]-y[0]>=3 and y[0]<=.7*x[0]) or y[1]<=.7*x[1] or pb-pa>=3: print(kind(p),p,f'{x[0]}/{x[1]} @ {pa:.1f} -> {y[0]}/{y[1]} @ {pb:.1f}')
lose(A['13-19 Dec'],A['20-26 Dec'],'7v7')
def fromj(name): return None
print('\nBUYER 20-26 top')
for p,x in sorted(A['20-26 Dec'].items(),key=lambda z:-z[1][1]):
    if kind(p)=='buyer' and x[1]>=25:
        y=A['13-19 Dec'].get(p,[0,0,0]);z=A['15-21 Nov'].get(p,[0,0,0]);f=lambda t:f"{t[0]}/{t[1]}@{t[2]/max(1,t[1]):.1f}"
        print(p,f(z),f(y),f(x))
print('\nAI by week')
for k in('13-19 Dec','20-26 Dec'):
    d=agg(*W[k],[r for r in ai if '#' not in r['keys'][0]]);t=collections.Counter();c=collections.Counter()
    for p,x in d.items(): t[kind(p)]+=x[1];c[kind(p)]+=x[0]
    print(k,dict(t),'clicks',dict(c),'total',sum(t.values()))
    print([ (p,x[0],x[1]) for p,x in sorted(d.items(),key=lambda z:-z[1][1]) if kind(p)=='buyer'][:14])
print('\nBuyer clicks 20-26 by country/device')
for r in cc:
    if r['clicks'] and kind(path(r['keys'][0]))=='buyer': print(r['keys'],r['clicks'],r['impressions'],round(r['position'],1))
print('\nCHECK 19-25')
d=agg('2026-12-19','2026-12-25');t=collections.defaultdict(lambda:[0,0])
for p,x in d.items(): t[kind(p)][0]+=x[0];t[kind(p)][1]+=x[1]
print(dict(t))
for nm,(a,b) in W.items():
    print(nm,[(p,x[0],x[1]) for p,x in agg(a,b).items() if kind(p)=='brand/other'])
    print(' zoko+kanal',sum(x[1] for p,x in agg(a,b).items() if 'zoko-alt' in p or 'kanal-what' in p))
    s=[(p,x[0]) for p,x in agg(a,b).items() if kind(p)=='buyer' and x[0]]; print(' buyer clicks',s)
