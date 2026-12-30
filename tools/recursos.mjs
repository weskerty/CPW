import fs from'node:fs';
const J=u=>JSON.parse(fs.readFileSync(new URL('../'+u,import.meta.url)));
import{RG_FORMAS}from'../src/Reglas.js';
export const RE={...J('recursos/mapas.json'),t:J('recursos/temas.json'),d:Object.fromEntries(fs.readdirSync(new URL('../mapas/',import.meta.url)).filter(f=>f.endsWith('.json')).sort().map(f=>[f.slice(0,-5),J('mapas/'+f)]))};
RE.f.raro=RG_FORMAS;
