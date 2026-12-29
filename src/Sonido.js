const{min,max}=Math;
export class Sonido{
  constructor(){this.v=+(localStorage.cpw_v??.7);this.m=+(localStorage.cpw_m??.35);this.b={};this.u={};this.n={};}
  async ini(){this.n=await fetch('recursos/sonidos.json').then(r=>r.json());}
  abre(){if(!this.c){this.c=new(window.AudioContext||webkitAudioContext)();this.g=this.c.createGain();this.g.gain.value=this.v;this.g.connect(this.c.destination);this.z=this.c.createGain();this.z.connect(this.c.destination);if(this.p)this.musica(this.p,1);}if(this.c.state==='suspended')this.c.resume();}
  vol(v,m){this.v=v;this.m=m;localStorage.cpw_v=v;localStorage.cpw_m=m;if(this.g)this.g.gain.value=v;if(this.a)this.a.volume=m;if(this.e)this.e.volume=m*.7;}
  buf(k){return this.b[k]??=fetch(`recursos/sonidos/${k}.mp3`).then(r=>r.arrayBuffer()).then(a=>this.c.decodeAudioData(a)).catch(()=>null);}
  async toca(k,v=1,pan=0){
    const n=this.n[k];if(!n||!this.c||!this.v||document.hidden)return;const t=performance.now();if(t-(this.u[k]||0)<45)return;this.u[k]=t;
    const b=await this.buf(k+(Math.random()*n|0));if(!b||performance.now()-t>900)return;
    const s=this.c.createBufferSource(),g=this.c.createGain(),p=this.c.createStereoPanner();s.buffer=b;s.playbackRate.value=.95+Math.random()*.1;g.gain.value=v;p.pan.value=max(-.8,min(.8,pan));s.connect(g).connect(p).connect(this.g);s.start();return s;
  }
  pista(k,v){const a=new Audio(`recursos/sonidos/${k}0.mp3`);a.loop=true;a.volume=v;a.play().catch(()=>{});return a;}
  musica(k,f){if(this.p===k&&!f)return;this.p=k;if(!this.c)return;this.a?.pause();this.a=k?this.pista(k,this.m):null;}
  ambiente(k){if(this.q===k)return;this.q=k;this.e?.pause();this.e=k&&this.c?this.pista(k,this.m*.7):null;if(!this.c)this.q=null;}
}
