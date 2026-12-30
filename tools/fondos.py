import sys,os,random
from PIL import Image,ImageEnhance,ImageFilter,ImageChops,ImageDraw,ImageOps
IN,OU=sys.argv[1],'recursos/fondos'
os.makedirs(OU,exist_ok=True)
L={
'prado':('lilienstein',),'niebla':('misty_pines',),'penas':('gamrig',),
'parque_nevado':('snowy_park_01',),'sendero_nevado':('snowy_forest_path_01',),'ladera_nevada':('snowy_hillside',{'b':1.25}),
'amanecer':('kiara_1_dawn',),'brasas':('kiara_1_dawn',{'m':('#12060a','#7a2412','#ffb45a'),'k':.72,'c':1}),
'pedregal':('goegap',),'veldt':('mpumalanga_veld',),
'jardin':('ninomaru_teien',),'arroyo':('stream',),
'costa':('simons_town_rocks',),'playa':('spiaggia_di_mondello',),'caleta':('secluded_beach',),'alba_mar':('umhlanga_sunrise',),
'lago_helado':('winter_lake_01',{'m':('#1b3a63','#7fb4dc','#f6fbff'),'k':.5,'b':1.1}),'campo_helado':('snow_field',{'m':('#1f4270','#86b8de','#ffffff'),'k':.6,'b':1.2}),
'ceniza':('cape_hill',{'m':('#0d0508','#6b1a12','#ff9a3c'),'k':.8}),'grieta':('valley_of_desolation',{'m':('#0a0406','#5a1a18','#ff8a40'),'k':.75}),
'luna':('goegap',{'luna':1}),
'otono':('autumn_park',{'c':1.25}),'colinas':('autumn_hill_view',),'ladera':('blaubeuren_hillside',{'c':1.1}),
'ruina':('zavelstein',),'castillo':('castel_st_angelo_roof',),
'noche_ciudad':('shanghai_bund',),'puerto':('golden_bay',),'torres':('canary_wharf',),'ocaso':('the_sky_is_on_fire',),
'salon':('old_hall',),'cerro':('rocky_ridge',),'desolacion':('valley_of_desolation',),
'taller':('industrial_workshop_foundry',{'c':.7,'b':.85}),'deposito':('empty_warehouse_01',{'b':.85}),
}
Q='ruina jardin arroyo niebla sendero_nevado parque_nevado taller deposito salon penas ladera caleta'.split()
def HAZ(n,s,o={}):
    im=Image.open(f'{IN}/{s}.jpg').convert('RGB').crop((0,130,4096,1330)).resize((3072,900),Image.LANCZOS)
    a=None
    if o.get('luna'):
        r,g,b=im.split();d=ImageChops.subtract(b,r).point(lambda v:255 if v>8 else 0).filter(ImageFilter.MedianFilter(9));y=ImageOps.grayscale(im).point(lambda v:255 if v>205 else 0)
        a=ImageOps.invert(ImageChops.lighter(d,y));k=Image.new('L',a.size,0);h=670
        px=a.load();q=k.load();H=[]
        for x in range(a.width):
            t=h+6
            while t>260 and sum(px[x,t-j] for j in range(0,16,4))>510:t-=1
            H.append(t)
        for x in range(a.width):
            t=sorted(H[(x+j)%a.width] for j in range(-60,61,3))[20]
            for v in range(t,a.height):q[x,v]=255
        a=k.filter(ImageFilter.GaussianBlur(1.2));g=ImageOps.autocontrast(ImageOps.grayscale(im),cutoff=1);im=ImageOps.colorize(g,'#0d0e18','#e4e6f4',mid='#63667e')
    elif o.get('m'):
        g=ImageOps.colorize(ImageOps.autocontrast(ImageOps.grayscale(im),cutoff=.5),o['m'][0],o['m'][2],mid=o['m'][1]);im=Image.blend(im,g,o['k'])
    im=ImageEnhance.Color(im).enhance(o.get('c',1)*.92);im=ImageEnhance.Brightness(im).enhance(o.get('b',1));im=ImageEnhance.Contrast(im).enhance(.92);q=n in Q
    if q:im=Image.blend(im,Image.new('RGB',im.size,tuple(int(v*.55+w*.45) for v,w in zip(im.resize((1,1),Image.BOX).getpixel((0,0)),(205,214,226)))),.2)
    w=Image.new('RGB',(3072+48,900));w.paste(im.crop((3048,0,3072,900)),(0,0));w.paste(im,(24,0));w.paste(im.crop((0,0,24,900)),(3096,0));im=w.filter(ImageFilter.GaussianBlur(2 if q else .7)).crop((24,0,3096,900))
    if a:im.putalpha(a)
    im.save(f'{OU}/{n}.webp',quality=74,method=6);im.resize((1536,450),Image.LANCZOS).save(f'{OU}/{n}_b.webp',quality=64,method=6)
if __name__=='__main__':
    from multiprocessing import Pool
    S=[(n,*v) for n,v in L.items() if len(sys.argv)<3 or n in sys.argv[2].split(',')]
    with Pool(4) as p:p.starmap(HAZ,S)
