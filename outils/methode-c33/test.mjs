import assert from 'node:assert/strict';
import {memoire,chercher,decrire,expliquer,images,preparer} from './memoire.mjs';
import {moteur,version} from './moteur.mjs';

assert.equal(memoire.source,version);
const {js,fichiers,poses}=moteur();
assert.equal(poses.length,33);
for(const m of poses){
  assert(m.length===6&&m.every(Number.isFinite));
  assert(m[0]*m[3]-m[1]*m[2]>0);
}
assert(!/essais:|variante:|data:image|fetch\(/.test(js));
const ids=new Set();
let total=0,etapes=0;
for(const g of memoire.gestes){
  assert(!ids.has(g.id));ids.add(g.id);
  const ns=images(g);
  assert(ns.includes(g.pose));
  assert.equal(ns.length,new Set(ns).size);
  const couverts=[];
  for(const [a,b,observation,construction,f,d,e] of g.etapes){
    assert(a<=b&&observation&&construction);
    assert(d>0&&e>=d&&e<=fichiers[f].split('\n').length);
    assert(expliquer(g.id,a).code.trim());
    for(let i=a;i<=b;i++)couverts.push(i);
    etapes++;
  }
  assert.deepEqual(couverts,ns);
  for(const [i,n] of ns.entries())assert.equal(decrire(g.id,n).indexLocal,i);
  total+=ns.length;
}
assert.equal(total,427);
assert.equal(etapes,31);
assert.equal(chercher('révélation curseur')[0].id,'V31');
assert.deepEqual(chercher('astronomie'),[]);
assert.match(expliquer('b4',169).code,/167\+j\*2/);
assert.throws(()=>decrire('V31',220));
assert.equal(decrire('V31',238).indexLocal,19);
// Cas fictif de transfert. Aucun modèle requis et régie de plans différente du corpus.
const scene={debutMs:0,finMs:1200,intention:'Identifier le message avant le tri',
  preuve:'Objet anonymisé lisible',decision:'Tenir le plan fixe',
  controle:'Reconnaître le même objet après le changement de dossier',proteger:[[0,0,.6,.3]]};
const projet={propos:'Le même message va dans un autre dossier',cadence:[30000,1001],dureeMs:2000,
  scenes:[scene,{...scene,debutMs:1200,finMs:2000,decision:'Couper sur la destination',zone:[.65,0,.3,.3]}]};
const p=preparer(projet);
assert.equal(p.images,60);
assert.equal(p.decisions[0].finExclue,p.decisions[1].debut);
assert(p.decisions.every(d=>d.alertes.length===0));
const essai=mod=>preparer({...projet,scenes:[{...scene,...mod}]}).decisions[0];
assert.equal(essai({zone:[.2,.2,.4,.4]}).alertes.length,1);
assert.equal(essai({departsMs:[10,11,1199]}).alertes.length,2);
assert.throws(()=>essai({zone:[-.1,0,.5,.5]}));
assert.throws(()=>essai({departsMs:[1700]}));
assert.throws(()=>essai({preuve:''}));
assert.throws(()=>essai({debutMs:1199}));
console.log(ids.size+' études, '+etapes+' étapes et '+total+' positions. Indexation, extraits et transfert contrôlés.');
