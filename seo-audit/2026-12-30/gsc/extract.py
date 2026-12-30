import json,re
T='/Users/patelmoksh/.claude/projects/-Users-patelmoksh-Downloads-topedge-netlify-final/de1ddcc5-1c4f-4d1d-9aef-a76e8dcee157.jsonl'
want={('2026-12-22','2026-12-28'):'p7.json',('2026-12-15','2026-12-21'):'p7-prev.json',('2026-12-01','2026-12-28'):'p28.json',('2026-11-03','2026-11-30'):'p28-prev.json'}
def walk(o):
    if isinstance(o,dict):
        for v in o.values(): yield from walk(v)
    elif isinstance(o,list):
        for v in o: yield from walk(v)
    elif isinstance(o,str) and o.startswith('{"ok":true,"siteUrl"'): yield o
for l in open(T):
    if '"siteUrl' not in l and 'siteUrl' not in l: continue
    for s in walk(json.loads(l)):
        try:j=json.loads(s)
        except Exception: continue
        if j.get('dimensions')==['page'] and (j['startDate'],j['endDate']) in want:
            f=want[(j['startDate'],j['endDate'])]
            json.dump(j,open('seo-audit/2026-12-30/gsc/'+f,'w')); print(f,j['rowCount'],len(j['rows']),j['hasMore'],sum(r['clicks'] for r in j['rows']),sum(r['impressions'] for r in j['rows']))
