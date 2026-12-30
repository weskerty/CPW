import sys,random,os
from PIL import Image,ImageEnhance,ImageOps,ImageDraw,ImageFilter
IN,OU=sys.argv[1],'recursos/texturas'
L={
'musgo':('aerial_rocks_02',1.35,1.2),'roca':('rock_boulder_dry',1.0,.9),'hielo':('rock_boulder_dry',0,0,'#1d5f9e','#8fd6f7','#ffffff'),'nieve':('snow_02',0,0,'#a9c9e6','#e6f3ff','#ffffff'),
'pasto':('rocky_terrain_02',1.75,1.25),'arena':('sand_02',0,0,'#b07c3c','#e6bf7c','#fff0c4'),'arenisca':('old_sandstone_02',1.2,1.1),'bloques':('large_sandstone_blocks_01',1.15,1.25),
'canon':('cliff_side',1.45,1.15),'basalto':('rock_face',0,0,'#120c10','#4d3b42','#a88c86'),'ceniza':('burned_ground_01',1.3,.8),'ladrillo':('red_brick_03',1.35,1.2),
'castillo':('castle_brick_01',1.12,.9),'asfalto':('asphalt_02',1.35,1),'luna':('moon_meteor_01',0,0,'#4a4c5c','#9a9cab','#e6e8f2'),'hojas':('forest_floor',1.3,1.35),
'tierra':('brown_mud_leaves_01',1.45,1.15),'chapa':('metal_plate_02',0,0,'#23303c','#6f8696','#d3e2ec'),'oxido':('rusty_metal_02',1.0,1.1),'tablas':('worn_planks',1.25,1.1),'coral':('coral_fort_wall_01',1.12,1.2),
'piedras':('castle_wall_slates',1.05,1.1),'muralla':('castle_wall_varriation',1,1.1),'adoquin':('mossy_cobblestone',1.1,1.1),'empedrado':('cobblestone_floor_08',0.95,1),'pared':('broken_brick_wall',1.1,1),'corteza':('pine_bark',1.45,1.15),'tablones':('wood_planks_grey',1.75,1.2),'musgoso':('moss_wood',1.05,0.95),'lajas':('mud_cracked_dry_03',0.98,1.1),'seco':('dry_ground_01',1.05,1.2),'rojiza':('rock_06',1.1,1.05),'rosada':('rock_pitted_mossy',1,1.05),'medieval':('medieval_blocks_02',1.05,1.05),'sillares':('white_sandstone_bricks_03',1,1.1),'marmol':('marble_01',1,1),'liquen':('mossy_rock',1.2,1.15),'cantera':('rock_wall_10',1.55,1.1),'carbon':('rock_wall_08',1.5,1.1),'volcanica':('volcanic_rock_tiles',1.55,1.15),'rombos':('volcanic_herringbone_01',1.4,1),'hormigon':('concrete_wall_006',1.3,0.9),'verdechapa':('factory_wall',1.05,0.95),'rojachapa':('rusty_painted_metal',1.3,1),'azulchapa':('blue_metal_plate',1.5,0.95),'nieverala':('snow_03',1.05,0.6),'hojarasca':('leaves_forest_ground',1.15,1.15),'arenal':('gravelly_sand',1.25,1.1),'grieta':('sandstone_cracks',1,1.1)}
for n,(s,b,c,*g) in L.items():
    if not os.path.exists(f'{IN}/{s}.jpg'):continue
    im=Image.open(f'{IN}/{s}.jpg').convert('RGB').resize((384,384),Image.LANCZOS)
    if g:
        a=ImageOps.autocontrast(im.convert('L'),cutoff=1)
        if n=='luna':
            random.seed(4);k=Image.new('L',(1152,1152),128);d=ImageDraw.Draw(k)
            for _ in range(26):
                x,y,r=random.randrange(384),random.randrange(384),random.choice([6,8,10,14,20,30])
                for X in range(3):
                    for Y in range(3):
                        u,v=x+X*384,y+Y*384;d.ellipse((u-r,v-r,u+r,v+r),fill=205);d.ellipse((u-r+2,v-r+3,u+r-1,v+r+1),fill=70);d.ellipse((u-r*.7,v-r*.6,u+r*.75,v+r*.8),fill=112)
            k=k.filter(ImageFilter.GaussianBlur(1.6)).crop((384,384,768,768));a=Image.blend(a,k,.55)
        im=ImageOps.colorize(ImageOps.autocontrast(a,cutoff=.5),g[0],g[2],mid=g[1])
    else:im=ImageEnhance.Color(ImageEnhance.Brightness(im).enhance(b)).enhance(c)
    im.filter(ImageFilter.UnsharpMask(1.2,70,2)).save(f'{OU}/{n}.webp',quality=80,method=6)
