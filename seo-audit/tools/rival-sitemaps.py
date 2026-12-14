"""Pull the public XML sitemaps of the rival blogs and save every URL with its lastmod.
Usage: python3 seo-audit/tools/rival-sitemaps.py seo-audit/blog-engine/rival-sitemaps-<date>.json
Public sitemaps only; one request per sitemap file. Bitespeed publishes none (14 Dec 2026)."""
import re,subprocess,sys,json
def get(u):
    try: return subprocess.run(['curl','-sL','-m','25','-A','Mozilla/5.0',u],capture_output=True,text=True).stdout
    except Exception as e: return ''
def walk(u,seen,out,depth=0):
    if u in seen or depth>3: return
    seen.add(u); x=get(u)
    locs=re.findall(r'<loc>\s*(.*?)\s*</loc>',x)
    if '<sitemapindex' in x:
        for l in locs: walk(l.replace('&amp;','&'),seen,out,depth+1)
    else:
        for m in re.finditer(r'<url>(.*?)</url>',x,re.S):
            b=m.group(1); l=re.search(r'<loc>\s*(.*?)\s*</loc>',b); lm=re.search(r'<lastmod>(.*?)</lastmod>',b)
            if l: out.append((l.group(1),lm.group(1)[:10] if lm else ''))
roots={'wati':['https://www.wati.io/sitemap-index.xml'],'aisensy':['https://aisensy.com/sitemap.xml','https://aisensy.com/sitemap_index.xml','https://m.aisensy.com/blog/sitemap.xml','https://aisensy.com/blog/sitemap.xml','https://aisensy.com/blog/sitemap_index.xml'],
'bitespeed':['https://www.bitespeed.co/sitemap.xml','https://www.bitespeed.co/blog/sitemap.xml'],'updatrr':['https://updatrr.com/sitemap.xml'],'getgabs':['https://getgabs.com/sitemap_index.xml'],
'kanal':['https://getkanal.com/sitemap.xml'],'kaching':['https://www.kachingappz.com/sitemap.xml']}
res={}
for k,rs in roots.items():
    out=[];seen=set()
    for r in rs: walk(r,seen,out)
    res[k]=out; print(k,len(out),file=sys.stderr)
out=sys.argv[1] if len(sys.argv)>1 else 'rival-sitemaps.json'
json.dump(res,open(out,'w'))
print('saved',out,file=sys.stderr)
