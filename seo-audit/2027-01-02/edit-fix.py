import sys
files={};bad=0
def ed(p,a,b,n=1):
    global bad
    s=files.get(p) or open(p,encoding='utf8').read()
    if s.count(a)!=n: print('MISS',p,s.count(a),a[:90]); bad=1
    files[p]=s.replace(a,b)
bad_q="At first their team built me everything, their growth team stay connected with us everytime... I think the better USP they have is the after support they provide on my account."
q="I think the better USP they have is the after support they provide on my account."
ed('src/marketing/data/socialProof.json',bad_q,q)
ed('scripts/check-landing-pages.mjs',bad_q,q)
ed('scripts/check-landing-pages.mjs',"These were read there, word for word; the three\n// dots in the last one mark words left out.","These were read there and are word for word; the last one\n// is the closing sentence of a longer review.")
ed('scripts/generate-landing-pages.mjs',"h: 'At first their team built me everything'","h: 'The better USP they have is the after support'")
ed('src/marketing/data/compareCompetitors.ts',"(2027): Prices, COD and AI Calls","(2027): Plan Prices Compared")
S='src/data/sources.ts'
ed(S,"both billing views unchanged; 7-day trial without a card on Basic.","both billing views unchanged; 7-day trial without a card. The ₹200 figure was not seen on the page that day.")
ed(S,"all three billing views unchanged; AI Agents add-on ₹3,000.","all three billing views unchanged; AI Agents add-on ₹3,000. The 100 free AI messages and the ₹0.50 rate were not seen that day.")
if bad: sys.exit('nothing written')
for p,s in files.items(): open(p,'w',encoding='utf8').write(s)
print('written',len(files))
