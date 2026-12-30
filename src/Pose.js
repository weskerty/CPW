import{LA,VS_R,VS_RO,VS_LR}from'./Lamina.js';
const{cos,sin}=Math,ID=[1,0,0,1,0,0],HU=[['h',0],['b',1],['l',2,0],['r',2,1],['h',3]];
const RA=(r,k,c)=>{const v=r?.[k];return v?v.length>1?v[Math.min(v.length-1,c|0)]:v[0]:0;};
const GIRA=([a,b,c,d,x,y],g)=>{const C=cos(g),S=sin(g);return[C*a-S*b,S*a+C*b,C*c-S*d,S*c+C*d,x,y];};
export const PO_JS=[['rig','rig.json']];
export const PO_HAY=k=>!!LA.pj.s[k];
export const PO_N=k=>LA.pj.n(k);
export const PO_PIEZAS=(k,c,ro,gi)=>{
  const r=VS_R.rig[k],L=[{l:LA.pj,s:k,c,m:ID,z:-99}];
  for(const[h,i,l]of HU){const m=RA(r,h,c),s=VS_RO(ro,i,l);if(m&&s)L.push({l:VS_LR(s),s,m,z:s.startsWith('capa_')?-100:m[6]+(i===3?.5:0)});}
  const m=RA(r,'t',c);if(m)L.push({t:1,m:gi==null?m:GIRA(m,gi),z:m[6]});return L;
};
