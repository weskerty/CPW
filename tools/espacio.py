import sys,numpy as np
from PIL import Image,ImageFilter
IN,OU=sys.argv[1],'recursos/fondos'
Image.MAX_IMAGE_PIXELS=None
W,A,TAU=3072,900,2*np.pi
F=lambda n:np.asarray(Image.open(f'{IN}/{n}').convert('RGB'),np.float32)/255
SM=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def RUIDO(n,b,s):
    r=np.random.default_rng(s);f=np.fft.fftfreq(n);k=np.hypot(f[:,None],f[None])*n;k[0,0]=1
    z=np.fft.ifft2(np.fft.fft2(r.standard_normal((n,n)))*np.where(k<n/2,k**-b,0)).real;return (z-z.mean())/z.std()
def CRATERES(h,n,lo,hi,s,p=1.9,d=.2):
    N=h.shape[0];g=np.random.default_rng(s)
    for r in np.sort((lo**-p+(hi**-p-lo**-p)*g.random(n))**(-1/p))[::-1]:
        c=int(r*2.4)+2;x,y=g.integers(0,N,2);q=np.arange(-c,c+1);e=1+.12*g.standard_normal();t=np.arctan2(q[:,None],q[None]);R=np.hypot(q[:,None]*e,q[None]/e)/r*(1+.05*np.sin(3*t+g.random()*9)+.03*np.sin(7*t+g.random()*9))
        v=g.uniform(.35,1);f=np.where(R<1,d*r*v*(R**2.6-1)+.045*r*v,.045*r*v*np.clip(R,1,9)**-4.);f*=1-SM(1.9,2.4,R);h[np.ix_((y+q)%N,(x+q)%N)]+=f.astype(np.float32)
def PIEDRAS(h,n,lo,hi,s):
    N=h.shape[0];g=np.random.default_rng(s)
    for _ in range(n):
        r=lo*(1-g.random())**-.75
        if r>hi:continue
        c=int(r)+2;x,y=g.integers(0,N,2);q=np.arange(-c,c+1);t=np.arctan2(q[:,None],q[None]);R=np.hypot(q[:,None]*g.uniform(.8,1.3),q[None])/r*(1+.13*np.sin(3*t+g.random()*9)+.09*np.sin(5*t+g.random()*9))
        k=np.ix_((y+q)%N,(x+q)%N);h[k]+=(np.sqrt(np.clip(1-R*R,0,1))**.6*r*g.uniform(.6,1.1)).astype(np.float32)
def SOMBRA(h,m,e):
    t=np.tan(e)*m;s=h[:,0].copy();o=np.zeros_like(h)
    for k in range(2):
        for i in range(h.shape[1]):s=np.maximum(s-t,h[:,i]);o[:,i]=s-h[:,i]
    return o
def SACA(a,x,y):
    n=a.shape[0];x=x%n;y=y%n;i=np.floor(x).astype(int);j=np.floor(y).astype(int);u=x-i;v=y-j;I=(i+1)%n;J=(j+1)%n;i%=n;j%=n
    if a.ndim>2:u=u[...,None];v=v[...,None]
    return (a[j,i]*(1-u)+a[j,I]*u)*(1-v)+(a[J,i]*(1-u)+a[J,I]*u)*v
def SUELO(C,ojo,hz,sol,luz,som,te,niebla=None,rot=0,f=W/TAU):
    el,az=sol;D=np.geomspace(3,26000,2600);a=(np.arange(W)+.5)/W*TAU+rot;L=[(h,m,SOMBRA(h,m,el),*np.gradient(h,m),h.shape[0]/2) for h,m in C]
    z0=sum(h[len(h)//2,len(h)//2] for h,m in C)+ojo;out=np.zeros((A,W,3),np.float32);al=np.zeros((A,W),np.float32);fila=(hz-np.arange(A)[::-1]-.5)/f
    T=te.shape[0];tm=te.mean((0,1));sx,sz=np.cos(el),np.sin(el)
    for q in range(W):
        cx,cy=np.cos(a[q]),np.sin(a[q]);X=D*cx;Y=D*cy;h=sum(SACA(g[0],g[5]+X/g[1],g[5]+Y/g[1]) for g in L);t=np.maximum.accumulate((h-z0)/D)
        k=np.searchsorted(t,fila);m=k<len(D);k=k[m];d=D[k];x=d*cx;y=d*cy;gx=0;gy=0;s=1
        for H,mm,o,dy,dx,P in L:gx=gx+SACA(dx,P+x/mm,P+y/mm);gy=gy+SACA(dy,P+x/mm,P+y/mm);s=s*(1-SM(0,mm*.9+.02*mm,SACA(o,P+x/mm,P+y/mm)))
        n=1/np.sqrt(1+gx*gx+gy*gy);l=np.clip((-gx*-sx+sz)*n,0,None)*s
        c=(SACA(te,x*T/9,y*T/9)*SM(260,20,d)[:,None]+tm*(1-SM(260,20,d)[:,None]))*(SACA(te,x*T/170,y*T/170)/tm)**.8*(SACA(te,x*T/2300,y*T/2300)/tm)**.7
        c=c*(l[:,None]*luz+som*(n[:,None]*.6+.4))
        if niebla is not None:v=(1-np.exp(-d/niebla[1]))[:,None];c=c*(1-v)+niebla[0]*v
        r=np.arange(A)[::-1][m];out[r,q]=c;al[r,q]=1
    al=np.asarray(Image.fromarray((al*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)),np.float32)/255;return out,al[...,None]
def ESFERA(im,x,y,r,te,sol,rot,at=None,nu=None,inc=.35):
    H,V=np.mgrid[0:A,0:W].astype(np.float32);X=(V-x)/r;Y=(H-y)/r;R=np.hypot(X,Y);Z=np.sqrt(np.clip(1-R*R,0,1));s=np.array(sol)/np.linalg.norm(sol)
    ci,si=np.cos(inc),np.sin(inc);x1=X*ci-Y*si;y1=X*si+Y*ci;la=np.arcsin(np.clip(-y1,-1,1));lo=np.arctan2(x1,Z)+rot;h,w=te.shape[:2];u=(lo/TAU+.5)*w;v=(.5-la/np.pi)*(h-1)
    i=np.floor(u).astype(int);f=(u-i)[...,None];j=np.clip(v.astype(int),0,h-2);g=(v-j)[...,None]
    c=(te[j,i%w]*(1-f)+te[j,(i+1)%w]*f)*(1-g)+(te[j+1,i%w]*(1-f)+te[j+1,(i+1)%w]*f)*g
    if nu is not None:n=SACA(nu,u*nu.shape[1]/w,v*nu.shape[0]/h)[...,None];c=c*(1-n)+n*.95
    l=np.clip(X*s[0]+Y*s[1]+Z*s[2],0,1)[...,None]
    if at is not None:l=SM(-.05,1,l)*1.05;bo=(1-Z)[...,None]**2.6;c=c*(1-bo*.75)+np.array(at)*bo*.95
    m=SM(1+.9/r,1-.9/r,R)[...,None];im=im*(1-m)+c*l*m
    if at is not None:
        g=np.exp(-np.clip(R-1,0,9)*r/max(7,r*.022))*(R>=1-.9/r)*SM(-.35,.5,(X*s[0]+Y*s[1])/np.maximum(R,.01));im=im+np.array(at)*(g*.85)[...,None]*(1-m)
    return im
def NUBES(n=4096):
    a=RUIDO(n,1.45,21);b=RUIDO(n,1.7,8);y,x=np.mgrid[0:n,0:n];q=SACA(a,x+b*n*.02,y+np.roll(b,300,0)*n*.01);return SM(-.1,1.7,q+.45*np.cos(y/n*np.pi*7))*.93
def CIELO(x,y,w,luz,neg,b=300):
    im=Image.open(f'{IN}/rogland_clear_night.jpg').convert('RGB');h=int(w*A/W);e=int(b*w/W);z=np.asarray(im.crop((x-e,y,x+w,y+h)).resize((W+b,A),Image.LANCZOS),np.float32)/255
    t=SM(0,1,np.arange(b)/b)[None,:,None];o=z[:,b:].copy();o[:,-b:]=o[:,-b:]*(1-t)+z[:,:b]*t;return np.clip((o-neg)/(1-neg),0,1)**1.25*luz
def GUARDA(n,im):
    im=np.clip(im,0,1);p=Image.fromarray((im*255+np.random.default_rng(1).random(im.shape)*.99).astype(np.uint8));p.save(f'{OU}/{n}.webp',quality=70,method=6);p.resize((W//2,A//2),Image.LANCZOS).save(f'{OU}/{n}_b.webp',quality=60,method=6)
GRIS=lambda c,t=(1,1,1):c.mean(2,keepdims=True)*np.array(t,np.float32)
def LUNA(s,el,al,ojo,hz=600):
    a=RUIDO(4096,1.9,s)*5.5;CRATERES(a,5200,2.2,130,s);PIEDRAS(a,2600,.9,7,s+1);b=RUIDO(2048,2.15,s+2)*al;CRATERES(b,520,3,150,s+3);b-=b[1024,1024];a=a.astype(np.float32);t=GRIS(F('rock_ground.jpg'),(1.02,1,.97));t=t/t.mean()*.42
    return SUELO([(a*.55,.55),(b.astype(np.float32),22.)],ojo,hz,(el,0),np.array([2.5,2.42,2.3]),np.array([.03,.032,.04]),t,rot=s)
def MARTE(s,el,al,ojo,hz,pi):
    a=RUIDO(4096,1.8,s)*4;y,x=np.mgrid[0:4096,0:4096].astype(np.float32);q=x+190*RUIDO(4096,2.1,s+7);a=a+(0 if pi else 13*np.abs(((q/4096*30)%1)*2-1)**1.5*np.clip(1+.5*RUIDO(4096,2.2,s+9),.1,2)+.5*np.sin((y+q*.4)/4096*TAU*420));CRATERES(a,260,5,70,s);PIEDRAS(a,pi or 700,.8,9,s+1);b=RUIDO(2048,2.05,s+2);b=(np.where(b>.55,.55+.95*SM(.55,.8,b)+.12*b,b)*al).astype(np.float32);CRATERES(b,60,4,60,s+3);i,j=np.unravel_index(np.argmin(b),b.shape);b=np.roll(b,(1024-i-9,1024-j+14),(0,1));b-=b[1024,1024]
    t=F('red_laterite_soil_stones.jpg');t=GRIS(t,(1.,.55,.32))*.6+t*.55;t=t/t.mean()*.36
    return SUELO([(a.astype(np.float32)*.55,.55),(b,22.)],ojo,hz,(el,0),np.array([2.3,2.,1.7]),np.array([.2,.15,.12]),t,(np.array([.74,.52,.36]),9000),rot=s)
def AIRE(sx,sy):
    y,x=np.mgrid[0:A,0:W].astype(np.float32);t=(y/A)[...,None];c=np.array([.42,.29,.22])*(1-t)+np.array([.98,.72,.5])*t;d=np.hypot(np.minimum(np.abs(x-sx),W-np.abs(x-sx)),y-sy);n=np.concatenate([RUIDO(1024,1.9,4)]*3,1)[(np.arange(A)*3)%1024]
    c=c*(1+.035*n[...,None]);return c+(np.exp(-d/190)*.3)[...,None]*np.array([.75,.85,1.])+(SM(17,13,d))[...,None]
if __name__=='__main__':
    Q=sys.argv[2].split(',') if len(sys.argv)>2 else ['luna','crater','marte','duna','galaxias','via','orbita']
    T=F('earth-blue-marble.jpg')**.8*1.25;AT=(.35,.6,1.)
    if 'luna' in Q:
        g,a=LUNA(3,.36,620,9);c=CIELO(300,120,3600,.55,.27);c=ESFERA(c,770,360,104,T,(-.62,-.25,.75),-1.2,AT,NUBES());GUARDA('luna',c*(1-a)+g*a)
    if 'crater' in Q:
        g,a=LUNA(11,.3,800,18,640);c=CIELO(3560,60,3900,.8,.26);GUARDA('luna_via',c*(1-a)+g*a)
    if 'marte' in Q:
        g,a=MARTE(5,.45,560,8,660,2600);GUARDA('marte',AIRE(1250,330)*(1-a)+g*a)
    if 'duna' in Q:
        g,a=MARTE(17,.4,420,16,640,0);GUARDA('marte_dunas',AIRE(600,400)*(1-a)+g*a)
    if 'galaxias' in Q:
        im=Image.open(f'{IN}/hubble_deep_field.jpg').convert('RGB');L=[im,im.transpose(Image.ROTATE_180),im.transpose(Image.FLIP_LEFT_RIGHT)];o=np.zeros((A,W,3),np.float32);s=1144
        for i,p in enumerate(L):
            z=np.asarray(p.resize((s,int(s*.872)),Image.LANCZOS),np.float32)[40:40+A]/255;m=np.minimum(SM(0,120,np.arange(s)),SM(s,s-120,np.arange(s)))[None,:,None];k=(np.arange(s)+i*1024-60)%W;o[:,k]=np.maximum(o[:,k],z*m)
        o=np.clip(o-.045,0,1)*.8;v=CIELO(3560,60,3900,1,.26);n=np.asarray(Image.fromarray((np.clip(v,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(26)),np.float32)/255;GUARDA('galaxias',1-(1-o)*(1-n*np.array([.4,.38,.7])*.7))
    if 'via' in Q:
        c=CIELO(3560,60,3900,1.05,.25);y=np.mgrid[0:A,0:W][0];GUARDA('via_lactea',c*(1-.75*SM(620,900,y))[...,None])
    if 'orbita' in Q:
        c=CIELO(300,120,3600,.6,.27);GUARDA('orbita',ESFERA(c,1180,1560,1120,T,(-.45,-.75,.5),-2.6,AT,NUBES(),.2))
