p='seo-audit/SIGN-OFF-QUEUE.md'
L=open(p,encoding='utf-8').read().split('\n')
N='not read today (Search Console signed out)'
def row(n,path,slug,note): return f'| {n} | https://topedgeai.com{path} | 2027-01-02 | `2027-01-02/review/{slug}.md` | {N} | Waiting | Day 46: {note} |'
t1=[row(85,'/blog/bitespeed-pricing-india','bitespeed-pricing-india','Bitespeed now shows prices on its App Store listing; plan table, bill estimate, FAQs and cover corrected'),
row(86,'/compare/bitespeed','bitespeed','same prices; title and three card headings changed because they were no longer true'),
row(87,'/blog/bitespeed-alternative-shopify-india','bitespeed-alternative-shopify-india','same prices, trial and rating'),
row(88,'/blog/best-whatsapp-apps-for-shopify','best-whatsapp-apps-for-shopify','Bitespeed entry, Interakt 248 reviews, our Trustpilot 9'),
row(89,'/customers','customers','Trustpilot 9 reviews; three old quotes replaced with three that are on Trustpilot; the same quotes show on the landing pages')]
t2=[row(90,'/blog/best-shopify-app-for-abandoned-cart-recovery-india','best-shopify-app-for-abandoned-cart-recovery-india','Bitespeed entry and price cells'),
row(91,'/blog/how-to-choose-whatsapp-app-shopify-app-store','how-to-choose-whatsapp-app-shopify-app-store','one sentence on Bitespeed'),
row(92,'/compare/alternatives','alternatives','Bitespeed card and reading dates'),
row(93,'/tools/best-whatsapp-tool-for-shopify','best-whatsapp-tool-for-shopify','Bitespeed cautions; its "no public price" penalty removed, so results can rank it higher')]
assert not any(l.startswith('| 85 |') for l in L)
i=next(k for k,l in enumerate(L) if l.startswith('| 78 |')); L[i+1:i+1]=t1
i=next(k for k,l in enumerate(L) if l.startswith('| 84 |')); L[i+1:i+1]=t2
open(p,'w',encoding='utf-8').write('\n'.join(L))
