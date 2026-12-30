export const RG_ROTAS=[];
export const RG_MAX=8,RG_VIDA=150,RG_G=600,RG_R=22;
export const RG_TURNO=20;
export const RG_RONDAS=n=>[6,6,6,5,4,4,3,3,3][n];
export const RG_TT=[10,15,0,30,45,60],RG_MT=[0,3,5,8,12,20],RG_GR=[1,.5,.28],RG_AG=[0,20,45],RG_C0=[0,0,0,0,0,0,0,0],RG_LI=[180,180,300,480,720,1200],RG_ES=A=>A.li?60:A.m>=99?42:A.m>2?66:A.m>1?105:160;
export const RG_CF=c=>Array.isArray(c)&&(c.length===7||c.length===8)&&c.every(Number.isInteger)&&RG_TT.includes(c[0])&&RG_MT.includes(c[1])&&[0,1,2].includes(c[2])&&(c[3]===0||RG_UNA.includes(RG_LISTA[c[3]-1]))&&[0,1,2].includes(c[4])&&[0,1,2,3,4].includes(c[5])&&[0,1].includes(c[6])&&[0,1].includes(c[7]|0);
const bum=(d,r,i,a,b,o)=>({x:[d,r,i,a,b],...o});
const mis=(s,a,o)=>({s,r:6,d:.05,b:0,g:1,k:'t',t:900,a,...o});
const gra=(s,t,a,o)=>({s,r:7,d:.05,b:.5,g:1,k:'r',t,a,...o});
const zona=(s,t,c,o)=>({s,r:4,d:.02,b:0,g:1,k:'r',t,a:[],z:1,cada:c,...o});
const V=[170,1050],VC=[90,760],FU=zona('fuego',260,{t:26,x:[4,45,0,0,0],st:'fu'}),AC=zona('acido',240,{t:30,x:[4,42,0,0,0],st:'ac'}),GA=zona('gas',330,{t:30,x:[5,85,0,0,0]},{g:.04,b:.4});
const PL=(d,r,n,a)=>({s:'plasma',r:6,d:.02,b:.3,g:.25,k:'b',t:55,tr:'plasma',a:[bum(d,r,220,30,48,{fx:'plasma',so:'plasma'}),...(n?[{h:[{c:2,v:[260,260],f:a,P:n}]}]:[])]});
export const RG_ARMAS={
nuke:{n:'Bazuca',i:'bazooka',s:'bazooka',q:'large_weapon',t:'p',m:99,so:'cohete',e:[{v:V,P:mis('ammo_bazooka',[bum(42,150,330,58,76)],{tr:'humo'})}]},
puno:{n:'Pinazo',i:'punch',s:'punch',q:'punch',t:'a',m:99,so:'puno',e:[{X:bum(25,40,560,0,0,{am:1,fx:'golpe',so:'puno_g'}),l:42}]},
grana:{n:'Granada',i:'frag_grenade',s:'grenade',q:'small_object',t:'p',m:6,so:'lanza',e:[{v:V,P:gra('ammo_frag_grenade',240,[bum(60,175,400,62,82)])}]},
pist:{n:'Pistola',i:'pistol',s:'pistol',q:'small_weapon',t:'a',m:6,so:'pistola',e:[{R:900,X:bum(40,24,300,3,6,{fx:'bala',so:'pega'})}]},
roca:{n:'Roca',i:'rock',s:'rock',q:'large_object',t:'p',m:4,so:'piedra',e:[{v:[100,780],P:{s:'ammo_rock',r:20,d:.12,b:.2,g:1,k:'r',t:420,a:[],dm:.1,golpe:bum(10,70,240,18,26,{fx:'tierra',so:'piedra'})}}]},
mbaz:{n:'Mini bazuca',i:'minigun_bazooka',s:'minigun_bazooka',q:'large_weapon',t:'p',m:3,so:'cohetitos',e:[{c:4,d:18,v:V,f:5,P:mis('ammo_minigun_bazooka',[bum(18,80,190,30,40)],{r:4,tr:'humo'})}]},
esco:{n:'Escopeta',i:'shotgun',s:'shotgun',q:'large_weapon',t:'a',m:4,so:'escopeta',e:[{c:9,f:16,R:520,X:bum(8,26,85,4,9,{fx:'bala',so:'perdigon'})}]},
fran:{n:'Rifle de precision',i:'sniper_rifle',s:'sniper_rifle',q:'large_weapon',t:'a',m:3,so:'franco',d:'Cuanto mas lejos, mas duele',e:[{R:2600,le:75,X:bum(50,26,260,4,7,{fx:'bala',so:'pega'})}]},
mini:{n:'Ametralladora',i:'jatimatic',s:'jatimatic',q:'large_weapon',t:'a',m:3,so:'mini',du:2.15,e:[{c:32,d:4,f:9,z:1,R:900,X:bum(3,18,44,5,10,{fx:'bala',so:'pega'})}]},
dina:{n:'Dinamita',i:'dynamite',s:'dynamite',q:'large_object',t:'p',m:3,so:'mecha',du:4.6,e:[{v:VC,P:gra('ammo_dynamite',270,[bum(78,260,500,88,120,{so:'bum_g'})],{b:0,tr:'chispa'})}]},
mort:{n:'Mortero',i:'mortar',s:'mortar',q:'large_weapon',t:'p',m:2,so:'mortero',e:[{v:[130,1380],P:mis('ammo_mortar',[bum(70,240,430,86,108)],{r:8,tr:'humo'})}]},
pega:{n:'Bomba pegajosa',i:'sticky_bomb',s:'ammo_sticky_bomb',q:'small_object',t:'p',m:3,so:'lanza',e:[{v:V,P:gra('ammo_sticky_bomb',170,[bum(52,150,330,70,92,{st:'pe'})],{pe:1})}]},
molo:{n:'Molotov',i:'molotov',s:'molotov',q:'small_object',t:'p',m:3,so:'molotov',e:[{v:V,P:mis('ammo_molotov',[bum(10,60,60,0,0,{st:'fu',fx:'fuego',so:'fuego'}),{h:[{c:6,v:[120,260],f:150,P:FU}]}],{gi:1,tr:'chispa'})}]},
gas:{n:'Granada de gas',i:'gas_grenade',s:'gas_grenade',q:'small_object',t:'p',m:3,so:'lanza',e:[{v:V,P:gra('ammo_gas_grenade',180,[bum(5,60,40,0,0,{fx:'gas',so:'gas'}),{h:[{c:6,v:[20,70],f:360,P:GA}]}])}]},
limo:{n:'Limon acido',i:'acid_lemon',s:'acid_lemon_grenade',q:'small_object',t:'p',m:3,so:'lanza',e:[{v:V,P:gra('ammo_acid_lemon_grenade',180,[bum(22,130,200,0,0,{st:'ac',fx:'acido',so:'limon'}),{h:[{c:8,v:[120,300],f:160,P:AC}]}])}]},
raci:{n:'Granada racimo',i:'cluster_grenade',s:'cluster_grenade',q:'small_object',t:'p',m:2,so:'lanza',e:[{v:V,P:gra('ammo_cluster_grenade',180,[bum(34,140,290,64,86),{h:[{c:11,v:[200,430],f:150,P:gra('ammo_frag_grenade',95,[bum(18,105,220,48,64)],{r:4})}]}])}]},
crac:{n:'Cohete racimo',i:'cluster_rocket',s:'cluster_rocket',q:'large_weapon',t:'p',m:2,so:'cohete',e:[{v:V,P:mis('ammo_cluster_rocket_01',[bum(28,140,250,64,86),{h:[{c:12,v:[170,420],f:160,ab:1,P:mis('ammo_cluster_rocket_02',[bum(18,105,210,48,64)],{r:4,tr:'humo'})}]}],{k:'b',t:420,ca:120,tr:'humo'})}]},
frag:{n:'Misil de esquirlas',i:'flak_missile',s:'fragmentation_missile',q:'large_weapon',t:'p',m:2,so:'cohete',e:[{v:V,P:mis('ammo_fragmentation_missile',[bum(34,150,290,52,70,{so:'flak'}),{h:[{c:12,v:[420,620],f:200,ab:1,P:mis('ammo_fragmentation_missile_child',[bum(9,26,80,8,14,{fx:'bala',so:'pega'})],{r:3,t:200})}]}],{k:'b',t:420,ca:90,tr:'humo'})}]},
tala:{n:'Taladro',i:'drillbot',s:'drillbot',q:'large_object',t:'p',m:3,so:'taladro',e:[{v:V,P:mis('ammo_drillbot',[bum(44,105,320,45,60)],{r:8,D:{v:125,t:150,c:14,x:[15,48,60,30,38]}})}]},
perf:{n:'Cohete perforante',i:'armor_piercing_rocket',s:'armor_piercing_rocket',q:'large_weapon',t:'p',m:2,so:'cohete',e:[{v:V,P:mis('ammo_armor_piercing_rocket',[bum(62,170,380,62,80)],{D:{j:1,v:640,t:17,c:3,x:[7,40,60,17,22]},tr:'humo'})}]},
saco:{n:'Escopeta de salva',i:'beanbag_gun',s:'bean_bag',q:'small_weapon',t:'a',m:3,so:'bolsa',e:[{v:[900,900],P:mis('ammo_bean_bag',[bum(14,34,900,3,6,{fx:'golpe',so:'bolsa_g'})],{g:.25,t:90,k:'b'})}]},
riel:{n:'Canon de riel',i:'railgun',s:'railgun',q:'small_weapon',t:'a',m:1,so:'riel',e:[{R:3000,pa:1,ra:'riel',X:bum(65,26,330,10,14,{fx:'plasma'})}]},
llam:{n:'Lanzallamas',i:'flamethrower',s:'flamethrower',q:'large_weapon',t:'a',m:2,so:'lanzallamas',e:[{c:20,d:7,v:[480,480],f:10,z:1,P:{s:'fuego',r:4,d:.02,b:0,g:.45,k:'b',t:46,a:[bum(3,34,20,0,0,{st:'fu',fx:'nada'}),{h:[{c:1,v:[0,0],f:0,P:{...FU,t:95,cada:{...FU.cada,am:1}}}]}]}}]},
napa:{n:'Napalm',i:'napalm',s:'napalm',q:'large_object',t:'p',m:2,so:'mecha',du:4.1,e:[{v:VC,P:gra('ammo_napalm',240,[bum(30,140,260,30,42,{st:'fu',fx:'fuego',so:'fuego'}),{h:[{c:10,v:[180,420],f:170,P:FU}]}],{b:0,tr:'chispa'})}]},
cind:{n:'Granada de brasas',i:'cinder_grenade',s:'cinder_grenade',q:'small_object',t:'p',m:3,so:'lanza',e:[{v:V,P:gra('ammo_cinder_grenade',230,[bum(42,110,280,58,76,{st:'fu'}),{h:[{c:5,v:[150,280],f:140,P:FU}]}],{tr:'chispa'})}]},
beng:{n:'Bengala',i:'flaregun',s:'flare_gun',q:'small_weapon',t:'a',m:3,so:'bengala',e:[{v:[620,620],P:gra('ammo_flaregun_sparkle',190,[bum(24,80,130,0,0,{st:'fu',fx:'fuego',so:'fuego'})],{b:.7,g:.5,dm:.02,st:'fu',tr:'chispa'})}]},
impa:{n:'Canon de impacto',i:'impact_cannon',s:'impact_cannon',q:'large_weapon',t:'a',m:2,so:'impacto',e:[{X:bum(34,55,650,0,0,{am:1,fx:'aire'}),l:50},{X:bum(26,90,560,0,0,{am:1,fx:'aire'}),l:105,w:4},{X:bum(18,120,460,0,0,{am:1,fx:'aire'}),l:180,w:8}]},
vien:{n:'Vara de viento',i:'wind_wand',s:'wind_wand',q:'small_weapon',t:'a',m:2,so:'viento',du:2.7,e:[{v:[190,190],P:{s:'ammo_whirl_wind',r:10,d:.02,b:.3,g:0,k:'r',t:150,z2:1,cada:{t:6,x:[0,130,75,0,0],fx:'nada'},a:[bum(34,220,620,0,0,{fx:'aire',so:'viento_g'})]}}]},
gato:{n:'Gato',i:'halloween_cat',s:'halloween_cat',q:'large_object',t:'p',m:2,so:'gato',e:[{v:V,P:mis('ammo_halloween_cat',[bum(8,85,90,0,0,{st:'ga',fx:'pelos',so:'gato_g'})],{r:12,gi:1})}]},
esba:{n:'Escobazo',i:'broom',s:'broom',q:'large_weapon',t:'a',m:3,so:'puno',e:[{X:bum(12,55,820,0,0,{am:1,fx:'golpe',so:'puno_g'}),l:48}]},
niev:{n:'Bola de nieve',i:'snowball',s:'snowball',q:'small_object',t:'p',m:4,so:'lanza',e:[{v:V,P:mis('ammo_snowball',[bum(32,125,150,0,0,{st:'hi',fx:'nieve',so:'ice_r'})],{r:9})}]},
arti:{n:'Fuegos artificiales',i:'fireworks',s:'fireworks_rocket',q:'large_weapon',t:'p',m:2,so:'cohete',e:[{v:V,P:mis('ammo_fireworks_rocket',[{h:[{c:6,d:13,v:[220,320],f:360,P:{s:'nada',r:3,d:.02,b:0,g:0,k:'b',t:16,a:[bum(24,100,230,26,38,{fx:'fiesta'})]}}]}],{k:'b',t:300,ca:-30,tr:'chispa'})}]},
plas:{n:'Canon de plasma',i:'plasma_cannon',s:'plasmagun',q:'small_weapon',t:'a',m:2,so:'plasma',e:[{v:[430,430],P:{...PL(38,100,PL(20,80,PL(12,60),80),90),g:.05,t:300}}]},
pbom:{n:'Bomba de plasma',i:'plasma_bomb',s:'plasma_bomb',q:'large_object',t:'p',m:2,so:'lanza',e:[{v:VC,P:gra('ammo_plasma_bomb',240,[bum(30,170,380,58,74,{fx:'plasma',so:'plasma'}),{h:[{c:4,v:[330,430],f:120,P:PL(18,110)}]}],{b:0})}]},
pmor:{n:'Mortero de plasma',i:'plasma_mortar',s:'plasma_mortar',q:'large_weapon',t:'p',m:2,so:'mortero',e:[{v:V,P:mis('ammo_plasma_mortar',[bum(26,130,260,46,60,{fx:'plasma',so:'plasma'}),{h:[{c:3,v:[320,400],f:100,P:PL(16,100,PL(10,70),80)}]}],{tr:'plasma'})}]},
lase:{n:'Pistola laser',i:'laser_pistol',s:'laserpistol',q:'small_weapon',t:'a',m:3,so:'laserc',e:[{c:3,d:9,f:2,z:1,R:1600,ra:'blip',X:bum(16,22,120,5,9,{fx:'plasma'})}]},
mlas:{n:'Laser minero',i:'mining_laser',s:'mining_laser',q:'large_weapon',t:'a',m:2,so:'laserm',du:2.1,e:[{c:20,d:6,f:0,R:900,ra:'laser',X:bum(3,30,40,24,32,{fx:'plasma',so:'nada'})}]},
lgra:{n:'Lanzagranadas',i:'grenade_launcher',s:'grenade_launcher',q:'large_weapon',t:'p',m:2,so:'mortero',e:[{so:'mortero',c:4,d:14,v:V,f:14,P:gra('ammo_frag_grenade',150,[bum(22,110,240,40,54)],{r:5})}]},
huev:{n:'Huevos de pascua',i:'easter_eggs',s:'easter_egg',q:'small_object',t:'p',m:2,so:'lanza',e:[{v:V,P:gra('ammo_easter_egg',140,[bum(30,130,280,30,44,{fx:'fiesta'}),{h:[{c:2,v:[260,340],f:70,P:gra('ammo_easter_egg2',85,[bum(22,110,240,28,40,{fx:'fiesta'}),{h:[{c:2,v:[220,300],f:80,P:gra('ammo_easter_egg3',65,[bum(14,90,200,24,34,{fx:'fiesta'})],{b:.75})}]}],{b:.75})}]}],{b:.75})}]},
caza:{n:'Misil buscador',i:'heatseeker',s:'heat_seeker',q:'large_weapon',t:'p',m:2,so:'cohete',e:[{v:V,P:mis('ammo_heat_seeker',[bum(58,120,320,52,68)],{g:.25,H:26,t:420,k:'b',tr:'humo'})}]},
glob:{n:'Globo de agua',i:'water_balloon',s:'water_balloon',q:'small_object',t:'p',m:5,so:'lanza',e:[{v:V,P:mis('ammo_waterBalloon',[bum(16,95,560,0,0,{fx:'agua',so:'agua',apaga:1})],{r:9})}]},
mang:{n:'Manguera',i:'fire_hose',s:'fire_hose',q:'large_weapon',t:'a',m:3,so:'gas',du:2.1,e:[{c:30,d:4,v:[560,560],f:7,z:1,P:mis('ammo_waterHose',[bum(1,34,95,0,0,{fx:'gota',so:'nada',apaga:1})],{r:4})}]},
choc:{n:'Canon de chocolate',i:'chocolate_cannon2',s:'chocolate_cannon2',q:'large_weapon',t:'p',m:2,so:'mortero',e:[{v:V,P:mis('ammo_chocolate_cannonball',[bum(46,150,300,0,0,{st:'pe',fx:'chocolate',so:'pegote'})],{r:11})}]},
bomb:{n:'Bombardeo',i:'artillery_barrage',s:'artillery_barrage',q:'large_object',t:'o',m:1,so:'lanza',e:[{c:6,d:16,ci:240,v:[520,520],P:mis('ammo_mortar',[bum(24,115,240,42,56)],{tr:'humo'})}]},
gtel:{n:'Granada teletransporte',i:'teleport_grenade',s:'ammo_teleport_grenade',q:'small_object',t:'p',m:3,so:'lanza',e:[{v:V,P:gra('ammo_teleport_grenade',180,[bum(22,120,260,0,0,{fx:'tele',so:'tele',am:1}),{te:1}])}]},
tele:{n:'Teletransporte',i:'teleport_gun',s:'orbital_plasma_attack',q:'small_weapon',t:'o',m:2,so:'tele',e:[{T:1}]},
muro:{n:'Muro de hielo',i:'shieldwall',s:'ammo_shield_generator',q:'small_object',t:'p',m:3,so:'lanza',e:[{v:V,P:mis('ammo_shield_generator',[{mu:1}],{r:7})}]},
doom:{n:'Dia del juicio',i:'doomsday_device',s:'doomsday_device',q:'large_object',t:'p',m:1,so:'lanza',d:'Suelta ocho cargas alrededor',e:[{v:V,P:gra('ammo_doomsday_device',150,[bum(38,170,420,84,104,{so:'bum_g'}),{h:[{c:8,v:[520,520],f:360,P:mis('ammo_doomsday_device_shard',[bum(28,110,270,46,60)],{tr:'humo'})}]}])}]},
mega:{n:'Mega bomba nuclear',i:'mega_nuke',s:'meganuke',q:'large_weapon',t:'p',m:1,so:'cohete',d:'Enorme: tirala lejos de vos',e:[{v:[150,860],P:mis('ammo_meganuke',[bum(80,330,640,150,180,{so:'bum_g'})],{r:12,tr:'humo'})}]},
vaci:{n:'Generador de vacio',i:'void_generator',s:'void_generator',q:'large_weapon',t:'a',m:1,so:'plasma',d:'Chupa todo hacia el centro y se cierra',e:[{v:[620,620],P:mis('ammo_void_generator',[{h:[{c:1,v:[0,0],f:0,P:{s:'vacio',r:5,d:.02,b:0,g:0,k:'b',t:130,z2:1,va:1,cada:{t:5,x:[1,270,-85,0,0],am:1},a:[bum(62,160,320,70,92,{fx:'plasma',so:'bum_g'})]}}]}],{g:.1})}]},
orbi:{n:'Laser orbital',i:'orbital_laser',s:'orbital_plasma_attack',q:'small_weapon',t:'o',m:1,so:'laserm',d:'Baja del cielo y perfora un pozo',e:[{c:20,d:3,O:1,X:bum(33,62,150,26,36,{fx:'plasma',so:'nada'})}]},
mina:{n:'Mina',i:'mine',s:'ammo_mina',q:'small_object',t:'p',m:2,so:'lanza',d:'Queda pegada y explota cuando pasa un rival',e:[{v:VC,P:gra('ammo_mina',9e3,[bum(56,150,440,56,74)],{b:0,pe:1,mi:{r:64,e:70}})}]},
abro:{n:'Abrojos',i:'caltrops',s:'ammo_caltrops',q:'small_object',t:'p',m:2,so:'lanza',d:'Llena el piso de puas para los rivales',e:[{c:7,f:26,z:1,v:VC,P:gra('ammo_abrojo',4500,[bum(13,34,150,0,0,{fx:'bala',so:'pega',st:'pe'})],{r:5,b:0,pe:1,mi:{r:34,e:40}})}]},
kami:{n:'Kamikaze',i:'kamikaze',s:'ammo_kamikaze',q:'large_object',t:'p',m:1,so:'cohete',d:'Volas con el cohete: pega fuerte y te cuesta 25',e:[{v:[250,900],P:mis('ammo_kamikaze',[bum(84,170,480,66,86,{am:1,so:'bum_g'}),{yo:25}],{r:14,g:.8,ll:1,tr:'humo'})}]},
guad:{n:'Guadana bumeran',i:'scythe',s:'ammo_guadana',q:'large_object',t:'a',m:2,so:'viento',du:1.6,d:'Va y vuelve, y te cura la mitad del dano',e:[{v:[720,720],P:{s:'ammo_guadana',r:9,d:.05,b:0,g:0,k:'b',t:200,gi:1,bu:{t:32,d:34},a:[]}}]},
trab:{n:'Trabuco',i:'blunderbuss',s:'trabuco',q:'large_weapon',t:'a',m:3,so:'escopeta',d:'Muy fuerte de cerca y te empuja para atras',e:[{re:380},{c:7,f:30,z:1,v:[760,940],P:mis('ammo_blunderbuss',[bum(12,36,190,12,18,{fx:'bala',so:'perdigon',am:1})],{r:4,t:26,k:'b',g:.6})}]},
goo:{n:'Plaga gris',i:'greygoo',s:'greygoo',q:'large_weapon',t:'p',m:2,so:'mortero',d:'Se come el suelo y se hunde',e:[{v:V,P:mis('ammo_plaga',[{h:[{c:1,v:[0,0],f:0,P:{...zona('plaga',160,{t:14,x:[9,62,0,30,40],fx:'plaga'}),r:8}}]}],{gi:1})}]},
hong:{n:'Hongo trampolin',i:'mushroom',s:'ammo_hongo',q:'small_object',t:'p',m:2,so:'lanza',d:'Hace saltar a quien lo pisa, tres veces',e:[{v:VC,P:gra('ammo_hongo',9e3,[bum(8,75,740,0,0,{fx:'golpe',so:'salta'})],{r:9,b:0,pe:1,mi:{r:36,e:50,u:3,y:1}})}]},
rayo:{n:'Rayo en cadena',i:'rayo',s:'tesla',q:'small_weapon',t:'a',m:2,so:'plasma',d:'Salta de un rival a otro',e:[{R:620,sa:3,ra:'elec',X:bum(40,30,160,0,0,{fx:'plasma',am:1})}]},
espe:{n:'Laser espejo',i:'espejo',s:'espejo',q:'small_weapon',t:'a',m:2,so:'laser',d:'Rebota seis veces y cada rebote pega mas',e:[{R:900,rb:6,ra:'espejo',X:bum(30,36,170,16,22,{fx:'plasma',am:1})}]},
conf:{n:'Canon de confeti',i:'confetti',s:'confetera',q:'large_weapon',t:'a',m:2,so:'mortero',d:'Marea: el rival camina al reves en su turno',e:[{X:bum(20,60,260,0,0,{am:1,st:'ma',fx:'confeti'}),l:55},{X:bum(16,85,240,0,0,{am:1,st:'ma',fx:'confeti'}),l:130,w:5}]},
camb:{n:'Cambiazo',i:'explosionscroll',s:'pergamino',q:'small_object',t:'o',m:1,so:'tele',d:'Cambias de lugar con otro y a el le explota',e:[{T:2},{T:3,w:12,X:bum(34,95,260,0,0,{am:1})}]},
escu:{n:'Escudo',i:'shield',s:'escudo',q:'small_object',t:'u',m:1,so:'vida',li:1,d:'Aguanta 50 de dano. No gasta el tiro',e:[{U:'es',n:50}]},
cura:{n:'Vendaje',i:'bandage',s:'venda',q:'small_object',t:'u',m:2,so:'vida',li:1,d:'Cura 40 y apaga el fuego. No gasta el tiro',e:[{U:'v',n:40}]},
sush:{n:'Sushi picante',i:'spicysushi',s:'sushi',q:'small_object',t:'u',m:1,so:'vida',li:1,d:'Tu tiro de este turno pega la mitad mas. No gasta el tiro',e:[{U:'fz',n:1}]},
pogo:{n:'Pogo',i:'pogostick',s:'pogo',q:'small_object',t:'u',m:2,so:'salta',li:1,d:'Saltas el doble y no te lastima caer. No gasta el tiro',e:[{U:'po',n:1}]},
aire:{n:'Bomba de aire y fuego',i:'fire_plasma',s:'ammo_fire_plasma',q:'small_object',t:'p',m:2,so:'lanza',d:'Revienta en catorce pedazos que rebotan prendidos',e:[{v:V,P:gra('ammo_fire_plasma',110,[bum(26,130,330,34,48,{st:'fu',so:'bum_g'}),{h:[{c:14,v:[230,560],f:350,P:gra('molotovshard',80,[bum(9,46,70,10,16,{st:'fu',fx:'fuego',so:'nada'})],{r:4,b:.65,tr:'chispa'})}]}])}]},
mfue:{n:'Mina de fuego',i:'flamemine',s:'ammo_mfue',q:'small_object',t:'p',m:2,so:'lanza',d:'Queda pegada y levanta un incendio cuando pasa un rival',e:[{v:VC,P:gra('ammo_mfue',9e3,[bum(20,110,300,0,0,{st:'fu',fx:'fuego',so:'fuego'}),{h:[{c:8,v:[120,340],f:160,P:FU}]}],{b:0,pe:1,mi:{r:64,e:70}})}]},
burr:{n:'Burrito picante',i:'burrito',s:'burrito',q:'small_object',t:'a',m:2,so:'gas',du:1.6,d:'Salis disparado para atras y dejas una nube que lastima',e:[{re:480,al:260},{c:5,f:36,z:1,v:[70,210],P:GA}]},
para:{n:'Paraguas',i:'umbrella',s:'paraguas',q:'small_object',t:'u',m:2,so:'viento',du:1,li:1,d:'Caes flotando hasta tu proximo turno, sin golpe. No gasta el tiro',e:[{U:'pa',n:1}]}
};
export const RG_FORMAS=Object.fromEntries(Object.entries({barril:[18,26],bidon:[15,20],cofre:[21,17],resorte:[30,12],venti:[24,14]}).map(([k,[x,y]])=>[k,{d:[k==='resorte'||k==='venti'?40:18,1,k==='resorte'?.7:.1],p:[[-x,-y,x,-y,x,y,-x,y]]}]));
export const RG_RARO={
barril:{v:14,q:'metal',e:[{w:5,l:0,f:0,X:bum(46,165,460,58,76,{so:'bum_g'})}]},
bidon:{v:9,q:'metal',e:[{w:4,l:0,f:0,X:bum(16,90,250,0,0,{st:'fu',fx:'fuego',so:'fuego'})},{c:7,v:[140,340],f:170,P:FU}]},
cofre:{v:16,q:'wood',ca:1},resorte:{v:0,q:'metal'},venti:{v:0,q:'metal'}};
export const RG_LISTA=Object.keys(RG_ARMAS);
export const RG_SON=l=>[...new Set(['bum',...l.flatMap(w=>[...JSON.stringify(RG_ARMAS[w]).matchAll(/"so":"(\w+)"/g)].map(x=>x[1]))])];
export const RG_ROBO=5,RG_FU=420,RG_ORD=(a,b)=>b.pu-a.pu||b.dn-a.dn;
const GRUPO=[[1,['doom','mega','vaci','orbi','bomb','kami','napa','riel']],[1,['tele','gtel','muro','hong','camb','burr']],[4,['pist','esco','fran','mini','saco','llam','beng','impa','vien','esba','lase','mlas','mang','trab','rayo','espe','guad','conf']],[4,null],[2,RG_LISTA.filter(w=>RG_ARMAS[w].li)]];
GRUPO[3][1]=RG_LISTA.filter(w=>!['nuke','puno'].includes(w)&&!GRUPO.some(([,l])=>l?.includes(w)));
export const RG_MOCHILA=RN=>{const r=['nuke','puno'];for(const[n,l]of GRUPO){const q=l.slice();for(let i=0;i<n;i++)r.push(...q.splice(Math.floor(RN()*q.length),1));}return RG_LISTA.filter(w=>r.includes(w));};
export const RG_UNA=RG_LISTA.filter(w=>!RG_ROTAS.includes(w)&&!['tele','gtel','muro','hong','camb','burr'].includes(w)&&!RG_ARMAS[w].li);
