import cv2, numpy as np, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R='/Users/patelmoksh/Downloads/topedge netlify final/topedge-frontend-site-update-pricing/'
im=Image.open('src.png').convert('RGB'); b=cv2.cvtColor(np.array(im),cv2.COLOR_RGB2BGR)
m=np.zeros(b.shape[:2],np.uint8)
m[768:872,66:328]=255            # Meta Business Partner badge (unverified, H4)
m[416:452,680:972]=255           # chart title
m[560:668,686:834]=255           # first bar, its labels, axis stub
m[610:664,830:905]=255
cv2.fillPoly(m,[np.array([[900,610],[950,610],[944,620],[930,633],[915,645],[905,662],[900,664]])],255)
m[270:302,1406:1500]=255         # "Basic:"

def fit(b,m,box,deg=3):
    # smooth polynomial background fitted on the clean card pixels of box, used only inside the mask
    x0,y0,x1,y1=box; r=b[y0:y1,x0:x1].astype(float); mk=m[y0:y1,x0:x1]>0
    g=cv2.dilate(mk.astype(np.uint8),np.ones((9,9)))>0
    hsv=cv2.cvtColor(b[y0:y1,x0:x1],cv2.COLOR_BGR2HSV); bad=(hsv[...,1]<105)|(hsv[...,2]>185)
    bad=cv2.dilate(bad.astype(np.uint8),np.ones((11,11)))>0
    yy,xx=np.mgrid[0:r.shape[0],0:r.shape[1]]; X=xx/r.shape[1]; Y=yy/r.shape[0]
    T=np.stack([X**i*Y**j for i in range(deg+1) for j in range(deg+1-i)],-1)
    ok=~g&~bad
    out=r.copy()
    for c in range(3):
        k,*_=np.linalg.lstsq(T[ok],r[...,c][ok],rcond=None)
        out[...,c]=np.where(mk,T@k,r[...,c])
    # feather inwards
    dist=cv2.distanceTransform(mk.astype(np.uint8),cv2.DIST_L2,5)
    inp=cv2.inpaint(b[y0:y1,x0:x1],mk.astype(np.uint8)*255,3,cv2.INPAINT_TELEA).astype(float)
    sw=cv2.GaussianBlur((hsv[...,1]<90).astype(np.float32),(0,0),3)>0.05
    w=np.clip(dist/10,0,1)[...,None]; w=np.where(sw[...,None],1,w) 
    res=np.where(mk[...,None],out*w+inp*(1-w),r)
    b=b.copy(); b[y0:y1,x0:x1]=np.clip(res,0,255); return b
m2=m.copy(); m2[514:606,832:903]=255
bars=m2.copy(); bars[470:606,908:1000]=255   # keep green bar out of the fit samples
def fit_card(b):
    tmp=m2.copy()
    r=fit(b,bars,(672,405,985,675))
    return np.where((tmp>0)[...,None],r,b)
bb=fit_card(b)
for box in ((40,745,360,895),(1395,262,1620,306)):
    mm=m.copy(); bb=fit(bb,mm,box,2)
b=bb.astype(np.uint8)
im=Image.fromarray(cv2.cvtColor(b,cv2.COLOR_BGR2RGB)).convert('RGBA')
def font(sz,w):
    f=ImageFont.truetype('/System/Library/Fonts/SFNS.ttf',sz); f.set_variation_by_axes([100,28,400,w]); return f
# gray Meta bar: 109.6px so heights match 0.115 : 0.1323 (green bar 126px)
src=np.array(im); gray=im.crop((833,516,902,560))
ov=Image.new('RGBA',im.size,(0,0,0,0)); o=ImageDraw.Draw(ov)
SS=4
bar=Image.new('RGBA',((898-837)*SS,(606-496)*SS),(0,0,0,0))
ImageDraw.Draw(bar).rounded_rectangle((0,0,bar.width-1,bar.height+40),radius=8*SS,fill=(205,220,222,105))
bar=bar.resize((61,110),Image.LANCZOS); im.alpha_composite(bar,(837,496))
d=ImageDraw.Draw(im)
d.line((825,606,918,606),fill=(190,215,212,255),width=1)
d.text((689,419),'Utility rate per message',font=font(24,400),fill=(196,214,212))
def ctext(x,y,t,f,c): d.text((x-d.textlength(t,font=f)/2,y),t,font=f,fill=c)
ctext(867.5,471,'₹0.115',font(19,600),(255,255,255)); ctext(954.5,455,'₹0.132',font(19,600),(255,255,255))
ctext(867.5,580,'Meta',font(16,600),(255,255,255)); ctext(954.5,574,'Gallabox',font(15,600),(4,44,32))
d.text((697,640),'Prices read 3 Dec 2026',font=font(17,500),fill=(214,230,226))
d.text((1414,272),'Basic, quarterly:',font=font(24,400),fill=(196,212,214))
# real TopEdge AI mark
lg=Image.open(R+'_asset-backups/logo.original-backup.png').convert('RGBA'); lg=lg.crop(lg.getbbox())
lg=lg.resize((74,74),Image.LANCZOS); im.alpha_composite(lg,(1368-37,79-37))
im=im.convert('RGB').resize((1200,675),Image.LANCZOS); im.save('full.png')
n='gallabox-pricing-india-v2'
for q in (84,80,76,72,68):
    im.save(n+'.jpg',quality=q,optimize=True,progressive=True)
    if os.path.getsize(n+'.jpg')<98000: break
for q in (84,80,76,72): 
    im.save(n+'.webp',quality=q,method=6)
    if os.path.getsize(n+'.webp')<70000: break
print(os.path.getsize(n+'.jpg'),os.path.getsize(n+'.webp'))
