import{RG_ARMAS as AR,RG_LISTA,RG_ROTAS,RG_VIDA,RG_G}from'./Reglas.js';
import{Vista,VS_CARGA,VS_R,VS_PINTA,VS_CSS,LA}from'./Vista.js';
import{Partida,PA_COD}from'./Partida.js';
import{Sonido}from'./Sonido.js';
const Q=s=>document.querySelector(s),L=localStorage,{min,max,atan2,hypot,PI,round,floor,cos,sin}=Math;
const EL=(t,o,...h)=>{const e=document.createElement(t);for(const k in o||{})k==='css'?e.style.cssText=o[k]:k==='c'?e.className=o[k]:k in e?e[k]=o[k]:e.setAttribute(k,o[k]);e.append(...h);return e;};
const EM=['laugh','angry','cry','dizzy','facepalm','nice','ouch','phew','scream','srsly','taunt','trollface','waiting','woot','wow','wtf'];
const NM={head:'Cabeza',chest:'Cuerpo',feet:'Pies'};
const so=new Sonido(),V=new Vista(),UR=new URLSearchParams(location.search),TO=matchMedia('(pointer:coarse)').matches||UR.has('tactil');
let RP_=[-1,-1,-1];try{RP_=JSON.parse(L.cpw_r)||RP_;}catch(e){}
if(!L.cpw_n)L.cpw_n='Pingu'+(100+Math.random()*900|0);
const nombre=()=>UR.get('nombre')?.slice(0,14)||L.cpw_n,ropa=()=>RP_,azar=()=>['head','chest','feet'].map(k=>Math.random()<.25?-1:Math.random()*VS_R.ropa[k].length|0);
const BR={},PG={ab:'',cod:'',pub:false,chat:[],tec:new Set(),mo:null,arr:null,z:new Map()};
const GO=e=>{e.replaceChildren();return e;};
const AVISA=t=>{const p=EL('p',{textContent:t});Q('#AV').append(p);setTimeout(()=>p.remove(),3600);while(Q('#AV').children.length>3)Q('#AV').firstChild.remove();};
const GRITA=t=>{GO(Q('#GR')).append(EL('span',{textContent:t}));setTimeout(()=>{if(Q('#GR').textContent===t)GO(Q('#GR'));},1500);};
const SO=(k,x,y,v)=>{const c=V.cam,w=innerWidth/2/c.z;so.toca(k,(v??1)*min(1,1.3-Math.abs(x-c.x)/(w*4)),(x-c.x)/w*.6);};
V.so=SO;
const UI={
  aviso:AVISA,
  monta(){const M=PA.M;Q('#H').hidden=false;if(PG.ab==='menu'||PG.ab==='final')CIERRA();so.musica('musica');so.ambiente('amb_'+M.M.t);PG.hj='';LISTA();ARMA(PA.man.w);so.toca('inicio',.7);},
  espera(t){Q('#ES').hidden=!t;Q('#ES span').textContent=t;if(t&&PG.cod&&!PG.pub&&!Q('#ES button'))Q('#ES').append(EL('button',{textContent:'Invitar',onclick:INVITA}),EL('button',{textContent:'Con bots',onclick:()=>{PA.conBots(3);}}));if(PG.pub||!t)Q('#ES').querySelectorAll('button').forEach(b=>b.remove());},
  gente(){PG.hj='';},voz(){Q('#BV').className=PA.vz?.on?'on':'no';},
  sala(c,p){PG.cod=c;PG.pub=p;if(!p)history.replaceState(0,'',location.pathname+'?sala='+c);},
  salir(){SALIR();},
  dijo(p,n,x){if(!x.trim())return;const i=PA.M?PA.M.S.j.findIndex(j=>j.id===p):-1,b=EL('b',{textContent:n+': ',css:'--c:'+(VS_CSS[i%8]||'#fff')}),e=EL('p',{},b,x);Q('#CH').append(e);while(Q('#CH').children.length>30)Q('#CH').firstChild.remove();VERCHAT();setTimeout(()=>{e.vi=1;VERCHAT();},9000);V.pg?.get(i)?.dice(x);if(p!==PA.id)so.toca('pinguino',.5);},
  gesto(p,k){if(!EM.includes(k))return;const i=PA.M?.S.j.findIndex(j=>j.id===p);V.pg?.get(i)?.emote(k);so.toca('e_'+k,.8);},
  gallina(p,x){x?V.hen.add(p):V.hen.delete(p);},
  ev(e){
    const M=PA.M,S=M.S,[k,a,b]=e;
    if(k==='turno'){PG.hj='';if(a===PA.mi){GRITA('Tu turno');so.toca('turno',.9);if(navigator.vibrate)navigator.vibrate(60);if(!(S.j[a].am[PA.man.w]>0))ARMA('nuke');}}
    else if(k==='sigue'){PG.hj='';PA.man.m=0;}
    else if(k==='ronda')AVISA(a===S.tu.R?'Ultima ronda':'Ronda '+a+' de '+S.tu.R);
    else if(k==='nulo')AVISA(a===PA.mi?'No se puede: '+b:'Accion rechazada de '+S.j[a].n+': '+b);
    else if(k==='muere'){const u=e[5];AVISA(u>=0&&u!==a?S.j[u].n+' elimino a '+S.j[a].n:S.j[a].n+(e[4]==='agua'?' se hundio':e[4]==='fuera'?' salio volando':' se elimino solo'));}
    else if(k==='entra')AVISA(S.j[a].n+' entro');
    else if(k==='sale')AVISA(S.j[a].n+' salio');
    else if(k==='toma'&&a===PA.mi)AVISA(b==='muni'?'+2 '+AR[e[3]].n:b==='vida'?'+60 de vida':'+40 puntos');
    else if(k==='final')setTimeout(()=>ABRE('final'),900);
    if(['dano','muere','toma','entra','sale','nace','final'].includes(k))PG.hj='';
    if(k==='tiro'||k==='toma')ARMA(PA.man.w);
  }
};
const PA=new Partida({V,UI,so,local:UR.has('local'),mapas:()=>VS_R.mapas,nombre,ropa,azar});
const VERCHAT=()=>{for(const p of Q('#CH').children)p.hidden=!!p.vi&&!Q('#CH').classList.contains('ab');};
const LISTA=()=>{
  const M=PA.M;if(!M)return;const S=M.S,o=PA.orden(),k=o.map(i=>{const j=S.j[i];return i+j.n+j.pu+'.'+j.v+(S.tu.i===i);}).join();if(k===PG.hj)return;PG.hj=k;
  GO(Q('#HJ')).append(...o.map(i=>{const j=S.j[i];return EL('li',{c:(S.tu.i===i?'t ':'')+(j.b==null?'m':''),css:'--c:'+VS_CSS[i%8]},EL('b',{textContent:j.n+(i===PA.mi?' (vos)':'')}),EL('i',{textContent:j.pu}),EL('u',{css:`width:${min(100,j.v/RG_VIDA*100)}%`}));}));
  const j=S.j[S.tu.i],n=Q('#HN');n.textContent=j&&S.tu.f!=='final'?(S.tu.i===PA.mi?'Tu turno':j.n):'';n.style.setProperty('--c',VS_CSS[S.tu.i%8]||'');Q('#HR').textContent=S.tu.f==='final'?'Final':'Ronda '+S.tu.ron+'/'+S.tu.R;
};
const RELOJ=()=>{const T=PA.M.S.tu,s=T.f==='turno'||T.f==='final'?Math.ceil(T.q/60):'',e=Q('#HS'),x=String(s);if(e.textContent===x)return;e.textContent=x;const u=T.f==='turno'&&s<=5;e.className=u?'u':'';if(u&&s===5&&PA.miTurno&&!T.d)so.toca('reloj',.6);};
const ARMA=w=>{const j=PA.M?.S.j[PA.mi];PA.man.w=w;Q('#WI').src='recursos/iconos/'+AR[w].i+'.webp';const m=j?.am[w]??AR[w].m;Q('#WM').textContent=m>=99?'∞':m;Q('#WN').textContent=AR[w].n;Q('#BP').hidden=!PA.miTurno;};
const INVITA=async()=>{const u=location.origin+location.pathname+'?sala='+PG.cod;try{if(TO&&navigator.share)await navigator.share({title:'Crazy Penguin Wars',url:u});else{await navigator.clipboard.writeText(u);AVISA('Enlace copiado');}}catch(e){if(e.name!=='AbortError')AVISA(u);}};
const PINTOR=(c,z,f)=>{const r=min(2,devicePixelRatio||1),w=c.clientWidth||+c.width,h=c.clientHeight||+c.height;c.width=w*r;c.height=h*r;z=min(z,h/84);const g=c.getContext('2d');const t0=performance.now();(function F(){if(!c.isConnected)return;const t=(performance.now()-t0)/1000;g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);g.translate(w/2,h*.58);g.scale(z,z);f(g,t);requestAnimationFrame(F);})();};
const ANIMA=(c,z,o={})=>setTimeout(()=>PINTOR(c,z,(g,t)=>{const ks=['idle','idle02','idle','wave01','idle03'],k=o.k||ks[(t/3|0)%5];VS_PINTA(g,k,k==='wave01'?t%3:t,ropa());if(PG.em&&performance.now()-PG.et<2600){g.save();g.translate(4,-26);LA.fx.pinta(g,PG.em,min(59,(performance.now()-PG.et)*.024));g.restore();}else if(o.h){g.save();g.translate(2,2);LA.pj.pinta(g,'chicken_out',floor(t*24)%28);g.restore();}}));
const BT=(t,c,f)=>EL('button',{c:'bt '+c,textContent:t,onclick:()=>{so.abre();so.toca('click',.6);f();}});
const CIERRA=()=>{if(PG.ab==='juego')PA.menu(false);PG.ab='';Q('#P').hidden=true;Q('#P').className='';GO(Q('#P'));};
const PANEL=(t,...h)=>EL('div',{c:'pa'},EL('button',{c:'x',textContent:'✕',onclick:()=>{so.toca('click',.6);PG.vu?ABRE(PG.vu):CIERRA();}}),EL('h2',{textContent:t}),...h);
const EMOTES=f=>EL('div',{c:'gd e'},...EM.map(k=>EL('button',{title:k,onclick:()=>f(k)},EL('img',{src:'recursos/emotes/'+k+'.webp',alt:k}))));
const PAN={
  menu(){
    const c=EL('canvas'),n=EL('input',{c:'in',value:nombre(),maxLength:14,placeholder:'Tu nombre',oninput(){L.cpw_n=this.value.replace(/[<>]/g,'').trim().slice(0,14)||'Pingu';}});
    const h=EL('h1');h.innerHTML='<span>Crazy</span> <span>Penguin</span> <span>Wars</span>';
    ANIMA(c,2.6);
    return EL('div',{id:'MM'},h,c,EL('div',{},n,BT('Jugar','v ju',()=>ENTRA()),EL('div',{c:'fi'},BT('Con amigos','a',()=>ABRE('sala')),BT('Practicar','a',()=>{CIERRA();PA.sal_();PG.cod='';PA.practica(3);})),EL('div',{c:'fi'},BT('Ropa','',()=>ABRE('ropa','menu')),BT('Opciones','',()=>ABRE('opc','menu')))),EL('small',{innerHTML:'Proyecto de fans sin fines comerciales. Juego original de Digital Chocolate. <a href="https://github.com/weskerty/CPW" target="_blank" rel="noopener">Creditos y codigo</a>'}));
  },
  sala(){
    const i=EL('input',{c:'in',placeholder:'Codigo',maxLength:8,css:'text-transform:uppercase'}),f=()=>{const c=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length<4)return AVISA('Codigo incompleto');ENTRA(c);};PG.vu='menu';
    return PANEL('Jugar con amigos',BT('Crear sala privada','v',()=>ENTRA(PA_COD())),EL('h3',{textContent:'Tengo un codigo'}),EL('div',{c:'fi'},i,EL('button',{c:'bt a',css:'margin:0;flex:0 0 110px',textContent:'Entrar',onclick:f})));
  },
  armas(){
    const j=PA.M?.S.j[PA.mi],d=EL('div',{id:'WD',textContent:AR[PA.man.w].n}),t={p:'Potencia con la distancia',a:'Apunta directo',x:'Cae a tus pies',o:'Elegi el lugar'};
    return PANEL('Armas',EL('div',{c:'gd'},...RG_LISTA.map(w=>{const A=AR[w],m=j?.am[w]??A.m,r=RG_ROTAS.includes(w);return EL('button',{c:(r?'r ':m<=0?'n ':'')+(w===PA.man.w?'s':''),title:A.n,onmouseenter:()=>d.textContent=A.n+(r?': demasiado fuerte, no se usa':': '+t[A.t]),onclick:()=>{if(r){d.textContent=A.n+': demasiado fuerte, no se usa';return so.toca('click',.4);}if(m<=0){d.textContent=A.n+': sin municion';return;}ARMA(w);so.toca(A.q.includes('weapon')?'saca_g':'saca',.7);CIERRA();}},EL('img',{src:'recursos/iconos/'+A.i+'.webp',alt:A.n,loading:'lazy'}),EL('b',{textContent:r?'':m>=99?'∞':m}));})),d);
  },
  emotes(){return PANEL('Emotes',EMOTES(k=>{PA.gesto(k);CIERRA();}));},
  juego(){
    PA.menu(true);const c=EL('canvas',{c:'mp'});ANIMA(c,1.55,{h:1});
    return PANEL('Menu',c,EMOTES(k=>{PG.em=k;PG.et=performance.now();PA.gesto(k);}),EL('img',{c:'ga',css:'margin:12px 0 2px',src:'recursos/ui/gallina.webp',alt:''}),BT('Seguir jugando','v',CIERRA),
      EL('div',{c:'fi'},BT('Ropa','',()=>ABRE('ropa','juego')),BT('Opciones','',()=>ABRE('opc','juego'))),...(PG.cod?[BT('Invitar a la sala '+PG.cod,'a',INVITA)]:[]),BT('Salir de la partida','r',SALIR));
  },
  ropa(){
    const c=EL('canvas',{c:'mp'}),b=EL('div');ANIMA(c,1.6);
    const D=()=>GO(b).append(...['head','chest','feet'].flatMap((k,q)=>[EL('h3',{textContent:NM[k]}),EL('div',{c:'gd e'},...[-1,...VS_R.ropa[k].keys()].map(i=>{const v=EL('canvas',{width:88,height:88}),n=VS_R.ropa[k][i],g=v.getContext('2d');if(n){const s=q===2?n+'_l':n,f=LA.pj.f[LA.pj.s[s].q[0]],z=min(2.4,78/max(f[3],f[4]));g.drawImage(LA.pj.im[f[0]],f[1],f[2],f[3],f[4],44-f[3]*z/2,44-f[4]*z/2,f[3]*z,f[4]*z);}else{g.font='40px sans-serif';g.textAlign='center';g.fillStyle='#0a4684';g.fillText('✕',44,58);}
      return EL('button',{c:RP_[q]===i?'s':'',onclick:()=>{RP_=RP_.slice();RP_[q]=i;L.cpw_r=JSON.stringify(RP_);so.toca('ropa',.7);D();}},v);}))]));D();
    return PANEL('Ropa',c,b,EL('div',{c:'fi'},BT('Al azar','a',()=>{RP_=azar();L.cpw_r=JSON.stringify(RP_);D();}),BT('Listo','v',()=>PG.vu?ABRE(PG.vu):CIERRA())));
  },
  opc(){
    const R=(t,v,f)=>EL('label',{},t,EL('input',{type:'range',min:0,max:1,step:.05,value:v,oninput(){f(+this.value);}})),A=EL('div',{c:'ay'});
    for(const[k,t]of TO?[['◀ ▶','Caminar'],['▲','Saltar'],['Arrastrar','Apuntar, y soltar para disparar'],['Volver','Achicar el arrastre cancela'],['Dos dedos','Mover y acercar la camara']]:[['A D','Caminar, o flechas'],['W','Saltar, o espacio'],['Mouse','Apuntar, lejos es mas potencia'],['Clic','Disparar'],['R F','Subir o bajar la mira'],['T G','Mas o menos potencia'],['X','Disparar'],['Q','Armas'],['E','Emotes'],['Enter','Chat'],['V','Voz'],['Rueda','Acercar'],['Clic der.','Mover la camara']])A.append(EL('b',{textContent:k}),t);
    return PANEL('Opciones',R('Sonidos',so.v,v=>so.vol(v,so.m)),R('Musica',so.m,v=>so.vol(so.v,v)),EL('h3',{textContent:'Controles'}),A,EL('h3',{textContent:'Como se gana'}),EL('div',{textContent:'Suma puntos por dano y 25 por eliminar. Al terminar las rondas gana quien tiene mas. Si te eliminan, volves a aparecer.',css:'font-size:14px'}));
  },
  final(){
    const S=PA.M.S,o=PA.orden(),g=o[0]===PA.mi;so.toca(g?'fin1':'fin2',.9);PG.fi=EL('p',{css:'text-align:center;margin-top:10px'});
    return PANEL(g?'Ganaste':'Gana '+(S.j[o[0]]?.n||''),EL('img',{c:'fin',src:'recursos/ui/'+(g?'gana':'pierde')+'.webp',alt:''}),EL('ol',{c:'po'},...o.map((i,n)=>{const j=S.j[i];return EL('li',{css:'--c:'+VS_CSS[i%8]},EL('span',{textContent:n+1}),EL('b',{textContent:j.n}),EL('small',{textContent:j.mt+' eliminados, '+j.md+' caidas'}),EL('i',{textContent:j.pu}));})),PG.fi);
  }
};
const ABRE=(k,vu)=>{if(PG.ab==='juego'&&k!=='juego')PA.menu(false);PG.vu=vu||'';PG.ab=k;PG.em=null;const p=Q('#P');p.className=k==='menu'||vu==='menu'||k==='sala'?'mn':'';GO(p).append(PAN[k]());p.hidden=false;p.scrollTop=0;if(k==='menu'){Q('#H').hidden=true;so.musica('menu');}};
const ENTRA=c=>{CIERRA();PG.cod='';UI.espera('Conectando');PA.conecta(c);};
const SALIR=()=>{CIERRA();PA.sal_();PG.cod='';PG.pub=false;UI.espera('');so.ambiente('');history.replaceState(0,'',location.pathname);UI.voz();ABRE('menu');};
const CHAT=x=>{const f=Q('#CF');f.hidden=!x;Q('#CH').classList.toggle('ab',x);VERCHAT();if(x){Q('#CI').focus();Q('#CH').scrollTop=1e6;}else Q('#CI').blur();};
const VOZ=async()=>{if(!PA.red)return AVISA('La voz funciona en una sala');if(PA.vz.on)PA.vz.calla();else{const r=await PA.vz.abre();if(r===false)AVISA('Error Microfono sin permiso');else if(r)AVISA('Te escuchan todos');}UI.voz();};
const ACC={BV:VOZ,BC:()=>CHAT(Q('#CF').hidden),BM:()=>ABRE('juego'),BW:()=>ABRE('armas'),BE:()=>ABRE('emotes'),BP:()=>{if(PA.miTurno)PA.ev.push(['s']);}};
for(const k in ACC)Q('#'+k).onclick=e=>{e.currentTarget.blur();so.abre();so.toca('click',.5);ACC[k]();};
Q('#CF').onsubmit=e=>{e.preventDefault();const x=Q('#CI').value.trim();Q('#CI').value='';if(x)PA.di(x);if(!TO||!x)CHAT(false);};
Q('#P').onclick=e=>{if(e.target===Q('#P')&&PG.ab&&!['menu','sala'].includes(PG.ab)&&PG.vu!=='menu'){PG.vu?ABRE(PG.vu):CIERRA();}};
const TEC={KeyA:1,ArrowLeft:1,KeyD:2,ArrowRight:2,KeyW:4,ArrowUp:4,Space:4};
const TA={KeyR:[-1,0],KeyF:[1,0],KeyT:[0,1],KeyG:[0,-1]};
const MASC=()=>{let m=0;PG.tec.forEach(k=>m|=k);PA.man.m=m;};
addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT'){if(e.key==='Escape')CHAT(false);return;}if(!PA.M||Q('#H').hidden)return;
  const m=TEC[e.code];if(m&&!PG.ab){PG.tec.add(m);MASC();e.preventDefault();return;}
  const ta=TA[e.code];if(ta&&!PG.ab){const n=PA.man,z=cos(n.a*PI/18000)<0?-1:1;PG.mo=null;PG.kb=1;n.a+=ta[0]*z*150;n.p=max(0,min(100,n.p+ta[1]*2));return;}if(e.repeat)return;if(e.code==='KeyX'&&!PG.ab)return FUEGO();
  if(e.key==='Escape')PG.ab?PG.ab!=='final'&&CIERRA():ABRE('juego');else if(e.key==='Enter'){e.preventDefault();CHAT(true);}
  else if(e.code==='KeyQ')PG.ab==='armas'?CIERRA():!PG.ab&&ABRE('armas');else if(e.code==='KeyE')PG.ab==='emotes'?CIERRA():!PG.ab&&ABRE('emotes');else if(e.code==='KeyV')VOZ();
});
addEventListener('keyup',e=>{const m=TEC[e.code];if(m){PG.tec.delete(m);MASC();}});
addEventListener('blur',()=>{PG.tec.clear();MASC();});
for(const[b,m]of[['TA',1],['TD',2],['TJ',4]]){const e=Q('#'+b),f=x=>v=>{v.preventDefault();x?PG.tec.add(m):PG.tec.delete(m);MASC();};e.onpointerdown=f(1);e.onpointerup=e.onpointercancel=e.onpointerleave=f(0);}
const YO=()=>{const j=PA.M?.S.j[PA.mi];if(!j||j.b==null)return null;const q=V.en(j,PA.k);return[q[0],q[1]-3];};
const FIJA=(dx,dy,l)=>{PA.man.a=round(atan2(dy,dx)*18000/PI);PA.man.p=max(0,min(100,round(l)));};
const RATON=(x,y)=>{PG.mo=[x,y];PG.kb=0;};
const APUNTA=()=>{
  const m=PA.man,A=AR[m.w];V.mira=null;if(!PA.miTurno||PA.M.S.tu.d||PG.ab){V.apunta(null);return;}
  const y=YO();if(!y){V.apunta(null);return;}
  if(PG.arr){const{x,y:Y,X,Z}=PG.arr;if(A.t==='o'){const[a,b]=V.mundoDe(X,Z-60);m.x=round(a);m.y=round(b);FIJA(a-y[0],b-y[1],100);}else{const l=hypot(X-x,Z-Y);if(l<22){V.apunta(null);return;}FIJA(X-x,Z-Y,(l-22)/1.5);V.mira=[cos(m.a*PI/18000)*m.p*1.6,sin(m.a*PI/18000)*m.p*1.6];}}
  else if(!TO&&PG.mo){const[a,b]=V.mundoDe(...PG.mo);FIJA(a-y[0],b-y[1],(hypot(a-y[0],b-y[1])-34)/2.7);m.x=round(a);m.y=round(b);V.mira=[(PG.mo[0]-innerWidth/2)/V.cam.z*.42,(PG.mo[1]-innerHeight/2)/V.cam.z*.42];}
  else if(!PG.kb){V.apunta(null);return;}
  V.apunta({x:y[0],y:y[1],an:m.a*PI/18000,p:m.p,A,mx:m.x,my:m.y,no:A.t==='o'&&!!PA.M.puede(PA.mi,m.w,m.a,m.p,m.x,m.y)});
};
const FUEGO=()=>{const r=PA.dispara();if(r)AVISA('No se puede: '+r);};
const J=Q('#J'),PT=new Map();
J.addEventListener('contextmenu',e=>e.preventDefault());
J.addEventListener('pointerdown',e=>{
  so.abre();if(document.activeElement?.tagName==='INPUT')CHAT(false);PT.set(e.pointerId,[e.clientX,e.clientY]);J.setPointerCapture?.(e.pointerId);RATON(e.clientX,e.clientY);
  if(PT.size===2){PG.arr=null;const[a,b]=[...PT.values()];PG.pz=hypot(a[0]-b[0],a[1]-b[1]);return;}
  const pu=PA.miTurno&&!PA.M.S.tu.d;
  if(e.pointerType==='mouse'&&!TO){if(e.button===0&&pu){APUNTA();FUEGO();}else PG.pan=1;}
  else if(pu)PG.arr={x:e.clientX,y:e.clientY,X:e.clientX,Z:e.clientY};else PG.pan=1;
});
J.addEventListener('pointermove',e=>{
  const p=PT.get(e.pointerId),x=e.clientX,y=e.clientY;RATON(x,y);if(!p)return;const dx=x-p[0],dy=y-p[1];PT.set(e.pointerId,[x,y]);
  if(PT.size===2){const[a,b]=[...PT.values()],d=hypot(a[0]-b[0],a[1]-b[1]);if(PG.pz)V.acerca(d/PG.pz);PG.pz=d;V.lleva(dx/2,dy/2);return;}
  if(PG.arr){PG.arr.X=x;PG.arr.Z=y;}else if(PG.pan)V.lleva(dx,dy);
});
const SUBE=e=>{
  PT.delete(e.pointerId);if(PG.arr&&e.type==='pointerup'){const a=PG.arr,o=AR[PA.man.w].t==='o';APUNTA();PG.arr=null;if(o||hypot(a.X-a.x,a.Z-a.y)>=22)FUEGO();}PG.arr=null;if(!PT.size)PG.pan=0;
};
J.addEventListener('pointerup',SUBE);J.addEventListener('pointercancel',SUBE);
J.addEventListener('wheel',e=>{e.preventDefault();V.acerca(e.deltaY<0?1.1:.9);},{passive:false});
addEventListener('pointerdown',()=>so.abre(),{capture:true});
for(const k of['error','unhandledrejection'])addEventListener(k,e=>AVISA('Error '+(e.reason?.message||e.message||k)));
let T0=performance.now();
const CICLO=t=>{
  requestAnimationFrame(CICLO);const dt=min(.1,max(0,(t-T0)/1000));T0=t;if(!PA.M||Q('#H').hidden)return;
  PA.avanza(dt);if(!PA.M)return;APUNTA();V.cuadro(dt,PA.k);LISTA();RELOJ();const b=!PA.miTurno;if(Q('#BP').hidden!==b)Q('#BP').hidden=b;
  if(PG.ab==='final'&&PG.fi)PG.fi.textContent='Siguiente partida en '+Math.ceil(PA.M.S.tu.q/60);
};
(async()=>{
  if(TO)document.body.classList.add('to');let n=0;
  try{
    await Promise.all([VS_CARGA(p=>{Q('#CB i').style.width=p*100+'%';}),so.ini(),document.fonts.load('600 20px Fredoka'),document.fonts.load('20px "Luckiest Guy"')]);
    await V.ini(J);Q('#C').style.opacity=0;setTimeout(()=>Q('#C').remove(),400);
    UI.voz();ABRE('menu');requestAnimationFrame(CICLO);
    const c=UR.get('sala')?.toUpperCase();if(c&&/^[A-Z0-9]{4,8}$/.test(c))ENTRA(c);
  }catch(e){Q('#CP').textContent=e.message||'Error Carga '+e;console.error(e);}
})();
