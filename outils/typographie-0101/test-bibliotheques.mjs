import assert from 'node:assert/strict';
import '../../bibliotheques/01-animations/gestes-0101.js';
import '../../bibliotheques/02-typographies/polices-0101.js';
const {familles,palettes,placements}=globalThis.Typographie;
const gestes=globalThis.Gestes;
for(const collection of [gestes,familles]){
  assert.equal(new Set(collection.map(x=>x.id)).size,collection.length);
  assert(collection.every(v=>v.id && v.nom && v.usage && v.source));
}
for(const p of palettes)for(const key of ['fond','encre','accent'])assert.match(p[key],/^#[0-9a-f]{6}$/i);
for(const p of placements)assert(p.x-p.largeur/2>=0 && p.x+p.largeur/2<=100 && p.y>=0 && p.y<=100);
for(const g of gestes)for(const position of [0,.5,1])for(let f=0;f<150;f++){
 const a=g.calcul({u:Math.min(1,f/11),position,temps:f/30});
 for(const v of Object.values(a))assert(typeof v==='boolean'||Number.isFinite(v),g.id);
 if(a.alpha!==undefined)assert(a.alpha>=0&&a.alpha<=1);
}
assert(gestes.find(x=>x.id==='montee').calcul({u:0,position:0}).dy>0);
assert(gestes.find(x=>x.id==='chute').calcul({u:0,position:0}).dy<0);
console.log(familles.length,'familles,',gestes.length,'gestes,',palettes.length,'palettes,',placements.length,'placements. Données et courbes vérifiées.');