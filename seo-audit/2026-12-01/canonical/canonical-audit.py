import re, urllib.request, urllib.error, concurrent.futures as cf, json, html, ssl, sys
UA = {'User-Agent': 'Mozilla/5.0 (compatible; TopEdgeCanonicalAudit/1.0)'}
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None
opener = urllib.request.build_opener(NoRedirect)
import subprocess
def fetch(u, follow=True):
    args=['curl','-s','-m','30','-A',UA['User-Agent'],'-D','-','-o','-','-w','\n__END__%{http_code} %{url_effective}']
    if follow: args.append('-L')
    out=subprocess.run(args+[u],capture_output=True).stdout.decode('utf-8','ignore')
    body,_,tail=out.rpartition('\n__END__')
    code,_,eff=tail.partition(' ')
    hdr={}
    for m in re.finditer(r'^([A-Za-z-]+):\s*(.*?)\r?$', body[:20000], re.M): hdr[m.group(1)]=m.group(2)
    return int(code or 0), eff.strip() or u, body, hdr
def _old_fetch(u, follow=True):
    req = urllib.request.Request(u, headers=UA)
    try:
        if follow:
            r = urllib.request.urlopen(req, timeout=30); return r.status, r.geturl(), r.read().decode('utf-8', 'ignore'), dict(r.headers)
        r = opener.open(req, timeout=30); return r.status, u, '', dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, u, '', dict(e.headers or {})
    except Exception as e:
        return 0, u, str(e), {}
sm = fetch('https://topedgeai.com/sitemap.xml')[2]
urls = re.findall(r'<loc>([^<]+)</loc>', sm)
def audit(u):
    st, final, body, hdr = fetch(u)
    head = body.split('</head>')[0]
    canons = re.findall(r'<link[^>]+rel="canonical"[^>]*href="([^"]+)"', head)
    ogurl = re.findall(r'<meta property="og:url" content="([^"]+)"', head)
    robots = re.findall(r'<meta name="robots" content="([^"]+)"', head)
    xr = hdr.get('X-Robots-Tag') or hdr.get('x-robots-tag')
    issues = []
    if st != 200: issues.append(f'status {st}')
    if final.rstrip('/') != u.rstrip('/'): issues.append(f'redirects to {final}')
    if len(canons) != 1: issues.append(f'{len(canons)} canonicals')
    elif canons[0] != u: issues.append(f'canonical {canons[0]} != url')
    if ogurl and canons and ogurl[0] != canons[0]: issues.append(f'og:url {ogurl[0]} != canonical')
    if robots and 'noindex' in robots[0]: issues.append('noindex in sitemap')
    if xr and 'noindex' in xr: issues.append('X-Robots noindex')
    return {'url': u, 'status': st, 'canonical': canons, 'og_url': ogurl[:1], 'robots': robots[:1], 'issues': issues}
with cf.ThreadPoolExecutor(12) as ex: res = list(ex.map(audit, urls))
# variants on a sample of page types
variants = []
for base in ['/', '/pricing', '/blog/aisensy-pricing-india', '/compare/wati', '/features/cod-confirmation', '/whatsapp-app-for-shopify', '/tools/rto-calculator']:
    for v in [f'http://topedgeai.com{base}', f'https://www.topedgeai.com{base}', f'https://topedgeai.com{base.rstrip("/")}/' if base != '/' else None, f'https://topedgeai.com{base}?utm_source=x']:
        if not v: continue
        st, _, _, h = fetch(v, follow=False)
        variants.append({'variant': v, 'status': st, 'location': h.get('Location') or h.get('location')})
json.dump({'pages': res, 'variants': variants}, open(sys.argv[1], 'w'), indent=1)
bad = [r for r in res if r['issues']]
print(f'{len(res)} sitemap URLs, {len(bad)} with issues')
for r in bad: print(' ', r['url'], r['issues'])
print('variants:')
for v in variants: print(' ', v['status'], v['variant'], '->', v['location'])
