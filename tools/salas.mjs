import fs from 'fs';import{Partida}from'../src/Partida.js';import{RG_LISTA,RG_ROTAS}from'../src/Reglas.js';import{MU_LISTO}from'../src/Mundo.js';await MU_LISTO;await new Promise(r=>setTimeout(r,200));
let T=0,id=0;const CO=[],real=setTimeout.bind(globalThis);
globalThis.performance={now:()=>T};Date.now=()=>1e12+T;
globalThis.setTimeout=(f,d=0,...a)=>{CO.push({i:++id,t:T+d,f:()=>f(...a)});return id;};
globalThis.setInterval=(f,d)=>{const i=++id;CO.push({i,t:T+d,d,f});return i;};
globalThis.clearInterval=globalThis.clearTimeout=i=>{const k=CO.findIndex(c=>c.i===i);if(k>=0)CO.splice(k,1);};
globalThis.document={hidden:false,addEventListener(){},removeEventListener(){}};globalThis.addEventListener??=()=>{};globalThis.MediaStream=class{};
const CH=new Map();
globalThis.BroadcastChannel=class{constructor(n){this.n=n;(CH.get(n)||CH.set(n,new Set()).get(n)).add(this);}postMessage(m){const s=JSON.stringify(m);for(const c of CH.get(this.n))if(c!==this)setTimeout(()=>c.onmessage?.({data:JSON.parse(s)}),5+Math.random()*40);}close(){CH.get(this.n).delete(this);}};
const RE=JSON.parse(fs.readFileSync(new URL('../recursos/mapas.json',import.meta.url))),L=[],ERR=[];process.on('unhandledRejection',e=>ERR.push(e.stack));
const NU=n=>{
  const av=[],V={foto(){},ev(){},mundo(){},hen:new Set()},UI={aviso:t=>av.push(t),monta(){},espera(){},gente(){},voz(){},sala(){},salir(){},dijo(){},gesto(){},gallina(){},ev(e){if(e[0]==='nulo')av.push('nulo '+e[2]);}};
  const P=new Partida({V,UI,so:{},mapas:()=>RE,nombre:()=>n,ropa:()=>[-1,-1,-1],azar:()=>[-1,-1,-1],local:1});P.av=av;P.n=n;P.viva=1;L.push(P);P.conecta('TEST');return P;
};
const JUEGA=P=>{if(!P.miTurno)return;const S=P.M.S;P.man.m=Math.random()<.02?Math.random()*8|0:P.man.m;if(!S.tu.d&&Math.random()<.02){const l=RG_LISTA.filter(w=>!RG_ROTAS.includes(w)&&S.j[P.mi].am[w]>0);Object.assign(P.man,{w:l[Math.random()*l.length|0],a:-(Math.random()*18000|0),p:40+Math.random()*60|0,x:Math.random()*P.M.M.w|0,y:200});P.dispara();}};
const CORRE=async(ms,fn)=>{const F=T+ms;while(T<F){T+=16;for(;;){let k=-1;for(let i=0;i<CO.length;i++)if(CO[i].t<=T&&(k<0||CO[i].t<CO[k].t))k=i;if(k<0)break;const c=CO[k];if(c.d)c.t+=c.d;else CO.splice(k,1);c.f();}for(const P of L)if(P.viva&&P.M){JUEGA(P);P.avanza(.016);}fn?.();if(T%64===0)await new Promise(r=>real(r,0));}};
const VER=t=>{const A=L.filter(P=>P.viva&&P.g),m=new Map();for(const P of A)(m.get(P.g+'.'+P.ep)||m.set(P.g+'.'+P.ep,[]).get(P.g+'.'+P.ep)).push(P.n+'@'+P.M.S.t);
  console.log((T/1000|0)+'s',t,'| partidas',m.size,'| activos',A[0]?.M.S.j.filter(j=>!j.out).map(j=>j.n).join(),'| turno',A[0]?.M.S.j[A[0].M.S.tu.i]?.n,'| ronda',A[0]?.M.S.tu.ron,'|',[...m].map(x=>x[0].split('.')[1]+':'+x[1].join(' ')).join(' / '));};
const AV=()=>{for(const P of L)if(P.av.length)console.log('  ',P.n,[...new Set(P.av)].slice(-6).join(' | ')),P.av.length=0;};
const q=process.argv[2];
NU('A');NU('B');await CORRE(14000);VER('dos');
if(q==='entra'){for(const n of'CDEFGH'){NU(n);await CORRE(9000);}VER('ocho');NU('Z');await CORRE(15000);VER('noveno afuera');L.pop();await CORRE(90000);VER('sigue');AV();}
if(q==='cae'){NU('C');NU('D');await CORRE(12000);VER('cuatro');for(let v=0;v<2;v++){const d=L.find(P=>P.viva&&P.miTurno)||L[0];d.viva=0;d.red.fin();console.log('  corta',d.n);await CORRE(16000);VER('tras corte');}AV();const s=L.find(P=>P.viva&&P.miTurno)||L.find(P=>P.viva);s.viva=0;console.log('  se cuelga',s.n);await CORRE(20000);s.viva=1;await CORRE(20000);VER('vuelve');AV();}
if(q==='trampa'){NU('C');await CORRE(12000);const X=L[1];
  let n=0;await CORRE(60000,()=>{if(X.miTurno&&!X.M.S.tu.d&&n<4){n++;X.ev.push(['f','mega',-4500,90,0,0],['f','nuke',-4500,900,0,0],['f','tele',0,0,-900,0]);}});VER('disparo prohibido');AV();
  X.M.S.j[X.mi].v=9999;X.M.S.j[X.mi].pu=900;await CORRE(45000);VER('vida cambiada');console.log('   vida',L.map(P=>P.n+':'+P.M.S.j.find(j=>j.id===X.id).v+'/'+P.M.S.j.find(j=>j.id===X.id).pu).join(' '));AV();}
if(q==='trampa2'){const X=L.find(P=>P.M.S.j[0].id===P.id);await CORRE(30000);X.M.S.j[X.mi].v=9999;X.M.S.j[X.mi].pu=500;await CORRE(45000);VER('dos, jefe tramposo');console.log('   puntos',L.map(P=>P.n+':'+P.M?.S.j.find(j=>j.id===X.id)?.pu+'/'+P.M?.S.j.find(j=>j.id===X.id)?.v).join(' '));AV();}
if(q==='final'){const g=L[0].M;await CORRE(420000,()=>0);VER('fin y otra');console.log('   mapa nuevo',L.every(P=>P.M!==g),L.map(P=>P.M.S.m).join());AV();}
await CORRE(1);const h=L.filter(P=>P.viva&&P.g).map(P=>P.hs);const t=[...h[0].keys()].reverse().find(t=>h.every(m=>m.has(t)));const v=t&&h.map((m,i)=>m.get(t).get(L.filter(P=>P.viva&&P.g)[i].id));console.log(q,'huellas',v&&new Set(v).size===1?'iguales':'DISTINTAS '+v,ERR.length?'ERRORES '+[...new Set(ERR)].slice(0,2).join('\n'):'sin errores');process.exit();
