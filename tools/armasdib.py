import json,io,sys,math,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ropa import T,P,F,E,G,ST,DE
from PIL import Image
import cairosvg
R=sys.argv[1] if len(sys.argv)>1 else 'recursos/'
Z=3
def SV(a,w,h,z):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-w/2} {-h/2} {w} {h}" width="{w*z}" height="{h*z}">{DE}{a}</svg>'
    return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=s.encode()))).convert('RGBA')
def IC(n,w,g=0,c=None):
    m=Image.open(f'{R}iconos/{n}.webp').convert('RGBA')
    if c:m=m.crop(c)
    if g:m=m.resize((m.width*2,m.height*2),Image.LANCZOS).rotate(g,Image.BICUBIC,True)
    m=m.crop(m.getbbox());return m.resize((round(w*Z),round(w*Z*m.height/m.width)),Image.LANCZOS)
D={
'kami':T('M0,-24C7,-17 8,-8 8,10L-8,10C-8,-8 -7,-17 0,-24Z','#f4f6fb')+T('M0,-24C4.6,-19.6 6.6,-15 7.4,-9L-7.4,-9C-6.6,-15 -4.6,-19.6 0,-24Z','#e23b32')+F(E(0,1,4.6),'#e23b32')+T('M-8,2L-15,14L-8,11Z','#e23b32')+T('M8,2L15,14L8,11Z','#e23b32')+T('M-5,10L5,10L6.4,15L-6.4,15Z','#5a606c')+T('M-4,15C-5,20 -2,21 0,25C2,21 5,20 4,15Z','#ffb81f',.7),
'plaga':T('M-13,8C-17,1 -11,-3 -10,-6C-8,-12 -1,-9 1,-12C5,-14 9,-9 9,-6C14,-5 16,2 12,8C6,12 -7,12 -13,8Z','#8d96a3')+F(E(-4,-3,2.4),'#dfe6ee')+F(E(5,2,1.7),'#dfe6ee')+F(E(-7,4,1.4),'#c5ced8')+F(E(1,6,2),'#5d6572')+F(E(7,-4,1.2),'#5d6572'),
'tesla':T('M-20,-5L4,-6L4,6L-20,5Z','#3f6fd8')+T('M-14,4L-8,4L-10,15L-17,15Z','#2b2f3a')+''.join(T(E(x,0,2.4,8.4),'#e08a2e',.9) for x in(-13,-8,-3,2))+T('M4,-2.4L14,-2L14,2L4,2.4Z','#aab4c2')+T(E(18,0,5.4),'#bff3ff')+P('M14,-5L20,-9L18,-4L25,-6','#fff36a',1.4),
'espejo':T('M-19,-4.6L5,-5.4L5,5.4L-19,4.6Z','#cfd6e2')+T('M-13,4L-7,4L-9,14.6L-16,14.6Z','#2b2f3a')+T('M-15,-8.6L0,-8.6L-2,-5L-13,-5Z','#8b4be0')+T('M5,-8L11,-11L14,11L5,8Z','#7fe3ff')+P('M8,-6L10.4,6','#fff',1.4)+P('M14,0L26,0','#ff4ad0',1.8),
}
IR={
'rayo':T('M-17,6L2,-13L9,-6L-10,13Z','#3f6fd8')+T('M-12,9L-5,2L2,16L-4,19Z','#2b2f3a')+''.join(T(E(x,y,3,7.4),'#e08a2e',1,'s',f'transform="rotate(-45 {x} {y})"') for x,y in((-8,3),(-3.4,-1.6),(1.2,-6.2)))+T(E(9,-12,5),'#bff3ff')+T('M4,-20L20,-21L14,-14L21,-13L8,3L11,-7L5,-7Z','#ffe14d'),
'espejo':T('M-18,9L-2,-7L6,1L-10,17Z','#cfd6e2')+T('M-10,14L-4,8L6,17L1,21Z','#2b2f3a')+T('M-4,-12L10,2L14,-2L0,-16Z','#7fe3ff')+P('M1,-12L10,-3','#fff',1.4)+P('M7,-7L19,-19L20,-4L8,12','#ff4ad0',2.2),
}
if __name__=='__main__':
    for n,a in IR.items():SV(G(a,0,1,0,.98),44,48,2).save(f'{R}iconos/{n}.webp',quality=90,method=6)
    L=[('ammo_mina',IC('mine',19),.5,.5),('ammo_abrojo',IC('caltrops',14,0,(0,38,62,96)),.5,.5),('ammo_kamikaze',SV(D['kami'],34,54,Z),.5,.5),('ammo_guadana',IC('scythe',44,20),.5,.5),('trabuco',IC('blunderbuss',58,-32),.38,.5),('greygoo',IC('greygoo',48,-30),.38,.45),('ammo_plaga',SV(D['plaga'],34,30,Z),.5,.5),('ammo_hongo',IC('mushroom',30),.5,.62),('tesla',SV(D['tesla'],52,34,Z),.22,.7),('espejo',SV(D['espejo'],52,34,Z),.22,.7),('confetera',IC('confetti',46,-52),.35,.5),('pergamino',IC('explosionscroll',22),.5,.6),('escudo',IC('shield',24),.5,.6),('venda',IC('bandage',18),.5,.6),('sushi',IC('spicysushi',18),.5,.6),('pogo',IC('pogostick',22),.5,.6),('ammo_mfue',IC('flamemine',21),.5,.55),('burrito',IC('burrito',26),.5,.5),('paraguas',IC('umbrella',34),.5,.9)]
    a=json.load(open(R+'laminas/ar.json'));k=next((i for i,f in enumerate(a['f']) if f[0]==2),len(a['f']));a['f']=a['f'][:k];a['s']={n:s for n,s in a['s'].items() if s['q'][0]<k}
    W=512;x=y=h=0;S=Image.new('RGBA',(W,1024))
    for n,m,u,v in sorted(L,key=lambda i:-i[1].height):
        if x+m.width+2>W:x=0;y+=h+2;h=0
        S.paste(m,(x,y));a['s'][n]={'q':[len(a['f'])]};a['f'].append([2,x,y,m.width,m.height,round(m.width*u,1),round(m.height*v,1),Z]);x+=m.width+2;h=max(h,m.height)
    S.crop((0,0,W,y+h)).save(R+'laminas/ar-2.webp',quality=90,method=6);a['n']=3
    json.dump(a,open(R+'laminas/ar.json','w'),separators=(',',':'));print(len(L),y+h)
