import re, os, json, html, datetime, csv, sys
root=sys.argv[1]; gscf=sys.argv[2]; out=sys.argv[3]
TODAY=datetime.date(2026,12,20)
MON={m:i+1 for i,m in enumerate(['january','february','march','april','may','june','july','august','september','october','november','december'])}
for k,v in list(MON.items()): MON[k[:3]]=v
sm=open(f'{root}/dist/sitemap.xml').read()
urls=re.findall(r'<loc>https://topedgeai\.com([^<]*)</loc><lastmod>([^<]*)</lastmod>',sm)
gsc={}
for line in open(gscf):
    p,i,c,pos=line.rstrip('\n').split('\t'); gsc[p]=(int(i),int(c),float(pos))
# sources.ts: url -> verified
src=open(f'{root}/src/data/sources.ts').read()
srcmap={}
for m in re.finditer(r"url:\s*'([^']+)'.*?verified:\s*'(\d{4}-\d{2}-\d{2})'",src,re.S):
    u=m.group(1).rstrip('/'); 
    if len(m.group(0))<20000: srcmap[u]=m.group(2)
def fileFor(p):
    for c in (['index.html'] if p in ('','/') else [p[1:]+'.html',p[1:]+'/index.html']):
        f=os.path.join(root,'dist',c)
        if os.path.exists(f): return f
DATE=re.compile(r'\b(\d{1,2})\s+(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?\s+(20\d\d)\b',re.I)
READ=re.compile(r'(read|re-read|checked|verified|retrieved|as of|captured|live on|accessed|updated)[^.]{0,60}$',re.I)
rows=[]
for p,lastmod in urls:
    f=fileFor(p); 
    if not f: continue
    h=open(f,encoding='utf8').read()
    title=(re.search(r'<title>(.*?)</title>',h,re.S) or [None,''])[1]
    m=re.search(r'"dateModified":"(\d{4}-\d{2}-\d{2})',h); dm=m.group(1) if m else ''
    body=re.sub(r'<script.*?</script>|<style.*?</style>','',h,flags=re.S)
    text=html.unescape(re.sub(r'<[^>]+>',' ',body)).replace('\xa0',' '); text=re.sub(r'\s+',' ',text)
    text=re.sub(r'(Product Hunt|Trustpilot)[^.]{0,80}?read(?: on)? \d{1,2} \w+ 20\d\d','',text)
    text=re.sub(r'read(?: on)? \d{1,2} \w+ 20\d\d (\d\.\d )?on (Product Hunt|Trustpilot)','',text)
    reads=[]; social=[]
    for d in DATE.finditer(text):
        try: dt=datetime.date(int(d.group(3)),MON[d.group(2).lower()[:3]],int(d.group(1)))
        except: continue
        if dt>TODAY: continue
        before=text[max(0,d.start()-170):d.start()]
        if re.search(r'Trustpilot|Product Hunt',before): social.append(dt); continue
        if re.search(r'Updated\s*$',before): continue
        if READ.search(before[-80:]): reads.append(dt)
    hrefs=set(u.rstrip('/') for u in re.findall(r'href="(https?://[^"#]+)',h))
    sv=sorted(srcmap[u] for u in hrefs if u in srcmap)
    prices=len(re.findall(r'(₹\s?[\d,]+|\$\s?\d+(\.\d+)?)',text))
    imp,clk,pos=gsc.get(p if p else '/',(0,0,0))
    oldest_read=min(reads).isoformat() if reads else ''
    stale_reads=sum(1 for r in reads if (TODAY-r).days>30)
    yr=re.findall(r'20(2[5-7])',title)
    rows.append(dict(path=p or '/',impr=imp,clicks=clk,pos=pos,lastmod=lastmod,dateModified=dm,
        days_since=(TODAY-datetime.date.fromisoformat(lastmod[:10])).days,
        dated_reads=len(reads),stale_reads_30d=stale_reads,oldest_read=oldest_read,
        cited_sources=len(sv),oldest_source_verified=sv[0] if sv else '',
        social_proof_oldest=min(social).isoformat() if social else '',price_mentions=prices,title_year=('20'+yr[0]) if yr else '',title=title.strip()[:90]))
def score(r):
    stale=r['days_since']>30 or r['stale_reads_30d']>0 or (r['oldest_source_verified'] and r['oldest_source_verified']<'2026-11-20')
    return (1 if stale else 0, r['impr'])
rows.sort(key=lambda r:score(r),reverse=True)
with open(out,'w',newline='') as fo:
    w=csv.DictWriter(fo,fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
pass
print(len(rows),'pages')
