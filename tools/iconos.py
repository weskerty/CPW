import sys,math
from PIL import Image,ImageDraw,ImageFilter
P=Image.open(sys.argv[1]).convert('RGBA');D=sys.argv[2]
def I(n,z,r):
    S=n*4;f=Image.new('RGBA',(S,S),(18,110,200,255));d=ImageDraw.Draw(f)
    for i in range(0,24,2):
        a,b=[(i+k)*math.pi/12 for k in(0,1)];d.polygon([(S/2,S*.55)]+[(S/2+S*math.cos(x),S*.55+S*math.sin(x))for x in(a,b)],fill=(74,172,246,255))
    f=f.resize((n,n),Image.LANCZOS);h=round(n*z);w=round(P.width*h/P.height);p=P.resize((w,h),Image.LANCZOS);x=(n-w)//2;y=n-round(h*.93)
    s=Image.new('RGBA',(n,n));s.paste((8,40,90,190),(x+n//60,y+n//50),p);f.alpha_composite(s.filter(ImageFilter.GaussianBlur(n/50)));f.alpha_composite(p,(x,max(0,y)),(0,max(0,-y)))
    if r:
        m=Image.new('L',(S,S));ImageDraw.Draw(m).rounded_rectangle((0,0,S-1,S-1),S*.2,fill=255);f.putalpha(m.resize((n,n),Image.LANCZOS))
    return f
for n in(192,512):I(n,1.0,1).save(f'{D}/icono-{n}.png',optimize=True)
I(512,.74,0).convert('RGB').save(f'{D}/maskable-512.png',optimize=True)
I(180,.94,0).convert('RGB').save(f'{D}/apple-180.png',optimize=True)
I(48,1.0,1).save(f'{D}/favicon-48.png',optimize=True)
I(48,1.0,1).save(f'{D}/../../favicon.ico',sizes=[(16,16),(32,32),(48,48)])
