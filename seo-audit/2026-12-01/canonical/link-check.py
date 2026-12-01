import re, os, glob, subprocess, concurrent.futures as cf, json, collections
pages = [p for p in glob.glob('dist/**/*.html', recursive=True) if '/assets/' not in p]
redir = {}
for line in open('dist/_redirects', encoding='utf-8'):
    parts = line.split()
    if len(parts) >= 3 and parts[0].startswith('/') and parts[2].startswith(('301', '302', '410')) and '*' not in parts[0]:
        redir[parts[0].rstrip('/') or '/'] = (parts[1], parts[2])
internal_bad = collections.defaultdict(set); ext = collections.defaultdict(set)
for p in pages:
    s = open(p, encoding='utf-8', errors='ignore').read()
    s = re.sub(r'<script.*?</script>', '', s, flags=re.S)
    route = '/' + p[5:].replace('index.html', '').replace('.html', '')
    for h in re.findall(r'<a[^>]+href="([^"#]+)', s):
        if h.startswith('/'):
            k = h.split('?')[0].rstrip('/') or '/'
            if k in redir: internal_bad[h].add(route)
        elif h.startswith('http') and 'topedgeai.com' not in h:
            ext[h].add(route)
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
def chk(u):
    r = subprocess.run(['curl', '-s', '-o', '/dev/null', '-m', '20', '-A', UA, '-w', '%{http_code} %{redirect_url}', u], capture_output=True, text=True).stdout
    code, _, loc = r.partition(' ')
    return u, int(code or 0), loc
skip = ('linkedin.com/shareArticle', 'twitter.com/intent', 'x.com/intent', 'api.whatsapp.com/send', 'facebook.com/sharer', 'wa.me/')
targets = [u for u in ext if not any(x in u for x in skip)]
with cf.ThreadPoolExecutor(16) as ex: res = list(ex.map(chk, targets))
bad = [r for r in res if r[1] >= 400 or r[1] == 0]
red = [r for r in res if 300 <= r[1] < 400]
print('pages', len(pages), 'external unique', len(targets))
print('INTERNAL links to redirect/410 sources:', len(internal_bad))
for h, rs in internal_bad.items(): print('  ', h, '->', redir.get(h.split('?')[0].rstrip('/') or '/'), 'on', sorted(rs)[:4])
print('EXTERNAL 4xx/5xx/timeout:', len(bad))
for u, c, l in sorted(bad, key=lambda x: x[1]): print('  ', c, u, 'on', sorted(ext[u])[:3])
print('EXTERNAL redirects:', len(red))
for u, c, l in red: print('  ', c, u, '->', l, 'on', sorted(ext[u])[:2])
