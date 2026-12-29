import glob,json,os,re,shutil,subprocess,sys,xml.etree.ElementTree as ET
from PIL import Image
RM,SV,OU=sys.argv[1],sys.argv[2],sys.argv[3]
R=RM+'/Assets/CPW/Resources/';O=R+'Original/'
LJ=lambda p:json.load(open(p,encoding='utf-8'))
def SA(p,o):
    os.makedirs(os.path.dirname(p),exist_ok=True)
    json.dump(o,open(p,'w'),separators=(',',':'))
FF=['ffmpeg','-hide_banner','-y','-i']
def SN(k,f,d):
    if k in('menu','busca','espera','musica'):a='loudnorm=I=-16:TP=-1.5'
    elif k.startswith('amb_'):a='loudnorm=I=-26:TP=-4'
    else:
        q=float(re.search(r'max_volume: ([-\d.]+)',subprocess.run([*FF,f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr)[1])
        a=f'volume={-2-q}dB,acompressor=threshold=-34dB:ratio=6:attack=1:release=60:makeup=8,alimiter=limit=.8' if k=='reloj' else f'volume={(-4-q)*(.95 if k in("final","apura","cola","entra","cambio") else .65)}dB'
    subprocess.run([*FF,f,'-map','0:a','-map_metadata','-1','-af',a,'-ar','44100','-b:a','128k',d],check=True,capture_output=True)
def LA(n,gs,T=2048):
    F={};S={}
    for d,z,rx in gs:
        m=LJ(O+d+'/_meta.json')
        for k,s in list(m.get('symbols',{k:{'f':[k],'q':[0]} for k in m['files']}).items())+[(k,{'f':[v],'q':[0]}) for k,v in m.get('bitmaps',{}).items()]:
            if not re.fullmatch(rx,k):continue
            q=[]
            for f in s['f']:
                i=(d,f)
                if i not in F:
                    fp=m['files'].get(f) or [0,0,1]
                    p=O+d+'/'+f+'.png'
                    if not os.path.exists(p):F[i]=None
                    else:
                        im=Image.open(p).convert('RGBA');oz=fp[2];e=min(1,z/oz)
                        if k=='dying' and im.height>420:fp=[fp[0],fp[1]-im.height+420,oz];im=im.crop((0,im.height-420,im.width,im.height))
                        if e<1:im=im.resize((max(1,round(im.width*e)),max(1,round(im.height*e))),Image.LANCZOS)
                        b=im.getchannel('A').point(lambda a:255 if a>6 else 0).getbbox() or (0,0,1,1)
                        F[i]=[im.crop(b),fp[0]*e-b[0],fp[1]*e-b[1],oz*e]
                q.append(i)
            S[k]=(q,s)
    I=sorted([i for i in F if F[i]],key=lambda i:-F[i][0].height);P=[];X={}
    x=y=h=0;pg=None
    for i in I:
        im=F[i][0]
        if pg is None or x+im.width+2>T:
            x=0;y+=h;h=0
        if pg is None or y+im.height+2>T:
            pg=Image.new('RGBA',(T,T));P.append(pg);x=y=h=0
        pg.paste(im,(x,y));X[i]=len(X);F[i].append([len(P)-1,x,y,im.width,im.height,round(F[i][1],1),round(F[i][2],1),round(F[i][3],3)])
        x+=im.width+2;h=max(h,im.height+2)
    os.makedirs(OU+'/laminas',exist_ok=True)
    for f in glob.glob(f'{OU}/laminas/{n}-*'):os.remove(f)
    for k,p in enumerate(P):
        b=p.getbbox();p.crop((0,0,T,b[3])).save(f'{OU}/laminas/{n}-{k}.webp',quality=86,method=6,alpha_quality=90)
    fr=[None]*len(X)
    for i,k in X.items():fr[k]=F[i][4]
    sy={}
    for k,(q,s) in S.items():
        sq=[X.get(q[j]) for j in s['q'] if j<len(q)]
        o={'q':[-1 if a is None else a for a in sq]}
        if s.get('l'):o['l']=s['l']
        sy[k]=o
    SA(f'{OU}/laminas/{n}.json',{'n':len(P),'f':fr,'s':sy});print(n,len(P),len(fr))
if 'p' in sys.argv[4]:
    LA('pj',[('characters/penguin_animations',1.7,'(?!idle01|damagefall).*'),('characters/penguin_overhead_animations',1.7,'.*'),('clothes',1.7,'.*')])
if 'a' in sys.argv[4]:
    LA('ar',[('weapons/weapon_animations',1.7,'(?!chocolate_cannon$|blunderbuss|fire_plasma|meganuke_rocket).*'),('missiles/ammo',1.7,'(?!orbital_bomb).*')])
if 'x' in sys.argv[4]:
    LA('fx',[('fx/particles',1,'(?!foliage|lava_ball|low_perf|cat_sil|void_gen|plasma_ring_1).*'),('emotes/emotes',1.1,'(?!icon_).*')])
    for t in ['forest','desert','mountain','winter']:LA('f_'+t,[('levels/level_bg_'+t,1,'parallax_.*')])
def CL(o,n,q=88,z=None):
    im=Image.open(o).convert('RGBA')
    if z:im.thumbnail((z,z),Image.LANCZOS)
    os.makedirs(os.path.dirname(n),exist_ok=True);im.save(n,quality=q,method=6)
MT={'wood':'forest','ice':'winter','stone':'mountain','desert':'desert'}
if 'o' in sys.argv[4]:
    for m in ['wood','ice','stone','metal']:
        for f in glob.glob(O+f'level_objects/level_obstacles_{m}/_bitmaps/*.png'):
            CL(f,f'{OU}/objetos/{m}/{os.path.basename(f)[:-4]}.webp')
    for m,t in MT.items():
        for f in glob.glob(O+f'terrain/level_assets_{t}/**/*.png',recursive=True):
            CL(f,f'{OU}/suelo/{m}/{os.path.basename(f)[:-4]}.webp',92)
        CL(O+f'levels/level_bg_{t}/background_gradient.png',f'{OU}/suelo/{m}/cielo.webp',95)
    for f in glob.glob(O+'terrain/level_assets_terrain_generic/**/*.png',recursive=True):CL(f,f'{OU}/suelo/gris/{os.path.basename(f)[:-4]}.webp',92)
    for a,b in [('level_water_winter/winter_water_tile','agua'),('level_lava_mountain/mountain_lava_tile','lava'),('level_mud_desert/desert_mud_tile','barro')]:
        CL(O+'liquids/'+a+'.png',f'{OU}/suelo/{b}.webp',92)
    for f in glob.glob(O+'icons/icons_weapons/*.png')+glob.glob(O+'icons/icons_boosters/*.png'):CL(f,f'{OU}/iconos/{re.sub("icon_(wpn_)?","",os.path.basename(f)[:-4])}.webp',88,96)
    for w in ['Scythe','HeatSeeker','GreyGoo','ShieldWall','SpringMine','Innertube']:
        f=R+f'Icons/WeaponsTextured/{w}.png'
        if os.path.exists(f):CL(f,f'{OU}/iconos/{w.lower()}.webp',88,96)
    for f in glob.glob(O+'emotes/emotes/icon_*.png'):CL(f,f'{OU}/emotes/{os.path.basename(f)[5:-4]}.webp')
    U={'fondo':'home_screen/_bitmaps/bitmap_315','logo':'home_screen/_bitmaps/bitmap_25','gallina':'popups/_bitmaps/bitmap_271','gana':'popups/_bitmaps/bitmap_33','pierde':'popups/_bitmaps/bitmap_134','luz':'home_screen/_bitmaps/bitmap_4','ropa':'home_screen/_bitmaps/bitmap_124','amigos':'home_screen/_bitmaps/bitmap_159','jugar':'home_screen/_bitmaps/bitmap_261','reloj':'ingame/_bitmaps/bitmap_163','caja':'popups/_bitmaps/bitmap_259','estrella':'home_screen/_bitmaps/bitmap_221','mira':'character_ui/_bitmaps/bitmap_118'}
    for k,v in U.items():
        c=O+'ui/'+v+'.png'
        if os.path.exists(c):CL(c,f'{OU}/ui/{k}.webp',88)
        else:print('falta',v)
    for f in ['Fredoka.ttf','LuckiestGuy.ttf','Fredoka-OFL.txt','LuckiestGuy-LICENSE.txt']:
        os.makedirs(OU+'/../fuentes',exist_ok=True);shutil.copy(R+'Fonts/'+f,OU+'/../fuentes/'+f)
if 'r' in sys.argv[4]:
    A=LJ(O+'characters/penguin_rig.json')['animations'];G=LJ(O+'clothes/rig_fill.json')['animations']
    RS=A['damagehit_small_weapon']['slots'];SL={'head_gear':'h','body_gear':'b','left_foot_gear':'l','right_foot_gear':'r'};o={}
    N=lambda v:round(v,3)
    for k,a in A.items():
        if re.match('idle01|damagefall',k):continue
        c={}
        for s,t in SL.items():
            T=G.get(k,{}).get(s) or a['slots'].get(s)
            if not T:continue
            r=RS[s][0];D=r[0]*r[3]-r[1]*r[2];i=[r[3]/D,-r[1]/D,-r[2]/D,r[0]/D]
            c[t]=[0 if not m else [N(m[0]*i[0]+m[2]*i[1]),N(m[1]*i[0]+m[3]*i[1]),N(m[0]*i[2]+m[2]*i[3]),N(m[1]*i[2]+m[3]*i[3]),N(m[4]),N(m[5]),m[6]] for m in T]
        if a['slots'].get('tool'):c['t']=[0 if not m else [N(x) for x in m] for m in a['slots']['tool']]
        for t in c:
            if all(m==c[t][0] for m in c[t]):c[t]=c[t][:1]
        o[k]=c
    SA(OU+'/rig.json',o)
    it=LJ(O+'clothes/_meta.json')['items'];SA(OU+'/ropa.json',{k:sorted(i for i in it if it[i]['slot']==k) for k in ['head','chest','feet']})
if 'm' in sys.argv[4]:
    FX={}
    for m in ['Wood','Ice','Stone','Metal']:
        for b in ET.parse(SV+f'/assets/dynamicobjects/{m}.xml').getroot().iter('body'):
            f=b.find('.//fixture');e=[float(f.find(k).text) for k in ['density','friction','restitution']]
            c=f.find('.//circle');p=[[round(float(v),1) for v in q.text.replace('\n','').split(',')] for q in f.iter('polygon')]
            FX.setdefault(m.lower(),{})[b.get('name').lower().replace('_big','_large')]={'d':e,'r':float(c.get('r'))} if c is not None else {'d':e,'p':p}
    MP={}
    for f in sorted(glob.glob(R+'Data/Levels/*.json')):
        j=LJ(f);k=os.path.basename(f)[:-5]
        if k.startswith('tutorial'):continue
        t=[];ob=[]
        for e in j['elements']:
            if 'Terrain' in e['element_type']:
                q=[round(v) for p in e['points'] for v in (p['x'],p['y'])]
                s=e['tint']-e['shade'];mt=e['theme'].lower();tx=re.search('level_assets_(\\w+)',e['texture_swf'] or '')
                tx={'forest':'wood','winter':'ice','mountain':'stone','desert':'desert','terrain_generic':'gris'}[tx.group(1)] if tx else mt
                g=e['grass_theme'];g=mt if g=='[Material]' else 0 if g=='[None]' else g.lower()
                t.append({'p':q,'m':mt,'x':tx,'g':g,'f':int(e['no_fixtures']),'u':int(e['unbreakable']),'o':int(e['outline']),'c':[e['red']+s,e['green']+s,e['blue']+s]})
            else:ob.append([round(e['x'],1),round(e['y'],1),round(e['angle'],3),e['fixture'].replace('_big','_large'),e['theme'].lower(),int(e.get('unbreakable') or 0)])
        MP[k]={'w':j['width'],'h':j['height'],'a':round(j['water_line']),'t':j['theme'].lower(),'s':[[round(p['x']),round(p['y'])] for p in j['spawn_points']],'e':t,'o':ob,'l':[[p['x'],p['y'],p['camera_x_pan'],p['camera_y_pan'],p.get('gap') or 0,int(p['tile_horizontally']),p['graphics_export']] for p in j.get('parallax_layers',[])]}
    SA(OU+'/mapas.json',{'f':FX,'m':MP});print(len(MP))
if 's' in sys.argv[4]:
    M=R+'Audio/music/';W='weapons/';C='character/'
    G={'bum':W+'standard[2-8]','bum_g':W+'nuke','cohete':W+'bazooka_fire*','vuela':W+'missile_fly_low','lanza':W+'small_throw_bling*','pique':W+'bounces/grenade_pong*','pique_p':W+'bounces/stone_impact*','molotov':W+'throw_molotov','fuego':W+'fire','llama':W+'flame','piedra':W+'throw_stone','mini':W+'minigun_fire','pistola':W+'pistol_fire','pega':W+'pistol_hits','mecha':W+'dynamite_hiss','mortero':W+'fx_mortar','escopeta':W+'shotgun_fire','perdigon':W+'shotgun_hits','gas':W+'gas','plasma':W+'plasma','puno':W+'fx_punch_new','puno_g':W+'fx_punch_hit','vacio':W+'vortex','flak':W+'fx_flak_missile_hits','pegote':W+'goo_splat','riel':W+'fx_railgun','bolsa':W+'fx_beanback_fire','bolsa_g':W+'fx_beanbag','lanzallamas':W+'fx_flamethrower','taladro':W+'fx_drill_machine','tele':W+'fx_teleport','limon':W+'fx_lemon_grenade','cohetitos':W+'mini_rockets','impacto':W+'impact_cannon','bengala':W+'flare_gun','franco':W+'sniper_rifle','viento':W+'windwand_travelsound_fadeout','viento_g':W+'windwand_explosion','gato':W+'halloween_wep_cat_launcher','gato_g':W+'halloween_wep_cat_attack','laser':W+'fx_laser','saca':W+'draw/draw_basic','saca_g':W+'draw/draw_gun1',
    'camina':C+'walk2','duele':C+'hurt[2-5]','salta':C+'jump','turno':C+'fx_your_turn*','nace':C+'spawn','muere':C+'death[2-7]','ahoga':C+'death_drowning','pinguino':C+'idle/pengu*','fin1':C+'clapping_1st','fin2':C+'clapping_4th','final':'ending','cambio':'screens/clock_transforms_play','entra':'screens/playbutton_activated','cola':'tuxwars_enterqueue','reloj':C+'time_ending_effect2_with_pengu',
    'click':'menu/button','ropa':'menu/clothes*','caja':'pickups/spawn3','vida':'pickups/pickup*','muni':'pickups/ammo*','punto':'pickups/exper*','crece':'boosters/growth',
    'wood_r':'materials/wood_break*','wood':'materials/wood[1-8]','ice_r':'materials/ice_break*','ice':'materials/ice[1-8]','stone_r':'materials/stone_break*','stone':'materials/stone[1-8]','metal_r':'materials/stone_break4','metal':'materials/metal[1-8]',
    'agua':'water_splash/splash/waterhitmedium*','menu':'tuxwars_menumusic|tuxwars_maintitle','busca':'itux_waitingmodemusic','espera':'tuxwars_waitingmusic','inicio':'tuxwars_gamestart','musica':'gameplay_background_music|tuxwars_briefing','apura':'tuxwars_warning_12seconds_left','amb_forest':'ambient/ambi_mus_forest','amb_winter':'ambient/ambi_mus_snow','amb_mountain':'ambient/ambi_mus_lava','amb_desert':'ambient/ambi_mus_desert'}
    for a,b in {'angry':'Angry','ouch':'BeatenUp','waiting':'Bored','woot':'Cheer','scream':'Crazy','cry':'Crying','dizzy':'Dizzy','facepalm':'Facepalm','srsly':'Grumpy','wtf':'Huh','laugh':'Lol','taunt':'MakingFaces','phew':'Sigh','wow':'Surprise','nice':'ThumbsUp','trollface':'TrollFace'}.items():G['e_'+a]='emoticons/Emoticon'+b
    os.makedirs(OU+'/sonidos',exist_ok=True);ix={}
    for k,g in G.items():
        fs=[f for p in g.split('|') for f in sorted(glob.glob(M+p+'.mp3'))]
        if not fs:print('falta',k,g)
        for n,f in enumerate(fs):SN(k,f,f'{OU}/sonidos/{k}{n}.mp3')
        ix[k]=len(fs)
    SA(OU+'/sonidos.json',ix)
