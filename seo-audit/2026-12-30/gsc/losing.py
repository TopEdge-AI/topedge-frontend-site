import json,re,collections,sys
D='seo-audit/2026-12-30/gsc/';L=lambda f:json.load(open(D+f))
OFF=['best-shipping-aggregators','shopify-seo-experts','development-companies','upsell-apps','trending-products','rto-meaning','profitable-ecommerce','organic-vs-paid','facebook-ads','organic-ecommerce-leads','evolution-of-ai','funnel-drop-off','topedge-ai-voice','best-shopify-marketing-apps','best-shopify-order-tracking','repeat-customers']
g=lambda u:(re.sub(r'https?://(www\.)?topedgeai.com','',u).split('#')[0].rstrip('/') or '/')
def grp(p):
    if any(o in p for o in OFF):return 'off'
    if 'festival' in p:return 'festival'
    if p.startswith('/docs'):return 'docs'
    if p in('/','/about','/services','/contact','/customers','/partners','/terms','/privacy','/blog','/login','/signup') or p.startswith('/blog/page') or p.startswith('/blog/category') or p.startswith('/watch'):return 'brand'
    return 'buyer'
def agg(rows,f=lambda r:True):
    a=collections.defaultdict(lambda:[0,0,0.0])
    for r in rows:
        if '#' in r['keys'][0] or not f(r):continue
        x=a[g(r['keys'][0])];x[0]+=r['clicks'];x[1]+=r['impressions'];x[2]+=r['position']*r['impressions']
    return a
for f in('p28-prev.json','p28.json','p7-prev.json','p7.json'):
    j=L(f);print(f,len(j['rows']),'hasMore',j['hasMore'],j['startDate'],j['endDate'])
W=[agg(L(f)['rows']) for f in ('p28-prev.json','p28.json','p7-prev.json','p7.json')]
F=lambda x:f"{x[0]}/{x[1]} @ {x[2]/x[1]:.1f}" if x and x[1] else '-'
for G in('buyer','brand','off','festival','docs',None):
    print(G or 'ALL',[ (sum(v[0] for p,v in w.items() if not G or grp(p)==G),sum(v[1] for p,v in w.items() if not G or grp(p)==G)) for w in W])
print('buyer minus zoko,kanal',[(sum(v[0] for p,v in w.items() if grp(p)=='buyer' and 'zoko-alt' not in p and 'kanal-whats' not in p),sum(v[1] for p,v in w.items() if grp(p)=='buyer' and 'zoko-alt' not in p and 'kanal-whats' not in p)) for w in W])
out=[]
for a,b,n in((0,1,'28'),(2,3,'7')):
    print('LOSERS',n)
    for p,x in sorted(W[a].items(),key=lambda k:-k[1][1]):
        if grp(p)!='buyer' or x[1]<50:continue
        y=W[b].get(p,[0,0,0]);why=[]
        if x[0]-y[0]>=3 and (x[0]-y[0])/x[0]>=.3:why.append('clicks')
        if y[1]<=.7*x[1]:why.append('impr')
        if y[1] and y[2]/y[1]-x[2]/x[1]>=3:why.append('pos')
        if why:print(' ',p,F(x),'->',F(y),why)
print('WORKING 28d by clicks')
for p,x in sorted(W[1].items(),key=lambda k:-k[1][0])[:25]:print(' ',grp(p),p,F(W[0].get(p)),'->',F(x),'| 7d',F(W[2].get(p)),'->',F(W[3].get(p)))
for p in('/whatsapp-abandoned-cart-recovery-app','/tools/best-whatsapp-tool-for-shopify','/features/cod-confirmation','/blog/zoko-alternative-shopify-india','/blog/best-shopify-app-for-abandoned-cart-recovery-india','/blog/whatsapp-abandoned-cart-recovery-shopify','/blog/best-whatsapp-apps-for-shopify'):print('T',p,[F(w.get(p)) for w in W])
