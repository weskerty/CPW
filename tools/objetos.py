import io,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ropa import T,P,F,E,G,CLIP,DE
from PIL import Image
import cairosvg
R=sys.argv[1] if len(sys.argv)>1 else 'recursos/'
def SV(a,w,h,z=3):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-w/2} {-h/2} {w} {h}" width="{w*z}" height="{h*z}">{DE}{a}</svg>'
    return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=s.encode()))).convert('RGBA')
RO=lambda x,y,w,h,r:f'M{x+r},{y}L{x+w-r},{y}Q{x+w},{y} {x+w},{y+r}L{x+w},{y+h-r}Q{x+w},{y+h} {x+w-r},{y+h}L{x+r},{y+h}Q{x},{y+h} {x},{y+h-r}L{x},{y+r}Q{x},{y} {x+r},{y}Z'
LL='M0,7C-6,7 -7.4,1 -4.4,-2.6C-4,-.6 -2.8,0 -2,-.4C-3.4,-4.6 -.6,-7.6 1.6,-8.6C1,-5.6 5.6,-3.6 5.6,1.4C5.6,5 3.4,7 0,7Z'
GR=['','M-12,-6L-5,1L-9,8M8,-18L4,-11','M-12,-6L-5,1L-9,8L-2,15M8,-18L4,-11L11,-4L6,4M-14,18L-8,13']
def barril(n):
    d='M-18,-24C-20.5,-8 -20.5,8 -18,24C-10,27.4 10,27.4 18,24C20.5,8 20.5,-8 18,-24C10,-27.4 -10,-27.4 -18,-24Z'
    return T(d,'#d8342a',0,'v')+CLIP(d,''.join(P(f'M-22,{y}C-8,{y+3.4} 8,{y+3.4} 22,{y}','#7d1510',2.6)+P(f'M-22,{y-1.6}C-8,{y+1.8} 8,{y+1.8} 22,{y-1.6}','#ff8a76',.8) for y in(-14,13))+F(RO(-12,-9,24,17,2),'#ffd23f')+G(F(LL,'#e2571e')+F(LL,'#ffe36a','transform="translate(0 2.6) scale(.5)"'),0,-.6,0,.86)+P(GR[n],'#3c0b08',1.8))+T(d,'none',1.7,None)+T(E(0,-24,17,2.7),'#a8231b',1.2)+T(E(8,-24.4,3.2,1.1),'#3a3f4a',.8)
def bidon(n):
    d='M-15,-13L-8,-20L15,-20L15,20L-15,20Z'
    return P('M-6,-20L-6,-24L11,-24L11,-20','#17181c',5)+P('M-6,-20L-6,-24L11,-24L11,-20','#2f8f3c',2.6)+T('M-18,-17L-13,-22L-8.6,-18L-14,-12.4Z','#ffc928',1.2)+T(d,'#3fa84a',0)+CLIP(d,P('M-10,-10L10,15M10,-10L-10,15','#256b2f',4)+P('M-10,-11.4L10,13.6M10,-11.4L-10,13.6','#8fe08f',.9)+F(E(0,2.4,8.6),'#fff')+G(F(LL,'#e2571e'),0,2.4,0,.9)+P(GR[n],'#12351a',1.8,'transform="scale(.8)"'))+T(d,'none',1.7,None)
def cofre(n):
    d=RO(-21,-17,42,34,3)
    return T(d,'#a5642a',0)+CLIP(d,''.join(P(f'M-21,{y}L21,{y}','#6d3d14',1.2) for y in(-6,5))+F('M-21,-17L-14,-17L-14,17L-21,17ZM21,-17L14,-17L14,17L21,17Z','#ffc928')+F('M-21,-17L21,-17L21,-13L-21,-13ZM-21,17L21,17L21,13L-21,13Z','#ffc928')+P('M-14,-13L-14,13L14,13L14,-13Z','#8a5a00',1)+P(GR[n],'#3d1f08',1.8,'transform="scale(.9)"'))+T(d,'none',1.7,None)+T(E(0,0,8.4),'#7a3fd0',1.3)+F('M-3.6,-2.2C-3.6,-7 4,-6.8 3.8,-2C3.7,.6 1.2,.8 1.2,2.6L-1.4,2.6C-1.6,-.6 1.2,-.8 1.2,-2.4C1.2,-3.8 -1,-3.8 -1,-2.2ZM-1.5,3.8L1.3,3.8L1.3,6.2L-1.5,6.2Z','#fff')
def resorte(n):
    return T(RO(-28,5,56,7,3),'#5a6475',1.5)+''.join(P(f'M{x-6},5L{x+6},1.4L{x-6},-2L{x+6},-5','#17181c',3.6)+P(f'M{x-6},5L{x+6},1.4L{x-6},-2L{x+6},-5','#dfe6f0',1.9) for x in(-16,0,16))+T(RO(-30,-12,60,8,3.6),'#e8389a',1.6)+CLIP(RO(-30,-12,60,8,3.6),''.join(F(f'M{x},-12L{x+7},-12L{x+2},-4L{x-5},-4Z','#ffd23f') for x in range(-34,34,15)))+T(RO(-30,-12,60,8,3.6),'none',1.6,None)
def venti(n):
    b='M-26,14L-22,-2C-12,-7 12,-7 22,-2L26,14Z'
    return T(b,'#3f6fd8',1.7)+T(E(0,-3.4,22,5.4),'#2b2f3a',1.4)+''.join(G(T('M0,0C5,-3.6 13,-4 18,-1.6C14,1.8 6,2.6 0,0Z','#dfe6f0',.8),0,-3.4,g,1) for g in(8,172))+T(E(0,-3.4,3.2,2),'#ffd23f',1)+F('M-3,12L-3,6L-7,6L0,.6L7,6L3,6L3,12Z','#fff','opacity=".9" transform="translate(0 1)"')
S={'barril':(barril,46,62),'bidon':(bidon,44,56),'cofre':(cofre,46,38),'resorte':(resorte,64,28),'venti':(venti,56,36)}
if __name__=='__main__':
    O=R+'objetos/raro/';os.makedirs(O,exist_ok=True)
    for k,(f,w,h) in S.items():
        for n in range(3 if k in('barril','bidon','cofre') else 1):SV(f(n),w,h).save(f'{O}{k}_{n+1}.webp',quality=90,method=6)
