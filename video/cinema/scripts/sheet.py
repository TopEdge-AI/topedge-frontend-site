import sys,glob
from PIL import Image
d,c,w,o=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
f=sorted(glob.glob(d+'/*.png')); im=[Image.open(x).convert('RGB') for x in f]; h=int(im[0].height*w/im[0].width)
r=(len(im)+c-1)//c; m=Image.new('RGB',(c*(w+6),r*(h+6)))
for i,x in enumerate(im): m.paste(x.resize((w,h),Image.LANCZOS),(i%c*(w+6),i//c*(h+6)))
m.save(o)
