import assert from 'node:assert/strict';
import {recherche,extrait,zone,titre,srt,controle} from './outil.mjs';
import {focus} from './focus.mjs';
import fs from 'node:fs';
const lire=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url),'utf8'));
const tests=[];function test(n,f){f();tests.push(n);console.log('OK '+n)}
test('Recherche sans accents',()=>assert(recherche('derriere sujet').some(e=>e.id==='E14')));
test('Recherche e-mails',()=>assert(recherche('e-mails').some(e=>e.id==='E01')));
test('Lien vers le code de référence',()=>assert(extrait('E14').endsWith('/guide.tsx')));
test('Aucun renvoi manquant',()=>{for(const e of lire('../bibliotheques/index.json').effets)e.renvois.forEach((_,i)=>assert(extrait(e.id,i+1).length>10))});
test('Rectangle 9:16',()=>assert.deepEqual(zone(1080,1920,.1,.25,.8,.1),{left:108,top:480,width:864,height:192}));
test('Zone débordante refusée',()=>assert.throws(()=>zone(100,100,.9,0,.5,1)));
test('Masque vectoriel aux coordonnées demandées',()=>assert(focus(1080,1920,.1,.25,.8,.1).includes('x="108" y="480" width="864" height="192"')));
test('Paramètres de titre',()=>assert.equal(titre('AGENT',.5,3.5).effects[0].fx,'text-behind'));
test('Durée négative refusée',()=>assert.throws(()=>titre('IA',2,1)));
const a='1\r\n00:00:00,250 --> 00:00:01,000\r\nÇa\r\nmarche';
test('SRT accentué avec BOM et seconde phrase',()=>assert.deepEqual(srt('\uFEFF'+a+'\n\n2\n00:00:01,000 --> 00:00:02,050\noui').map(x=>[x.text,x.startMs,x.endMs]),[['Ça marche',250,1000],[' oui',1000,2050]]));
test('SRT chevauché refusé',()=>assert.throws(()=>srt(a+'\n\n'+a)));
const b=lire('controle.json');
test('Contrôle vierge incomplet',()=>assert.equal(controle(b).etat,'incomplet'));
Object.values(b.controles).forEach(x=>Object.assign(x,{etat:'absent',preuve:'simulation'}));
for(const modele of ['B','D']){
 b.modele=modele;
 Object.values(b.notes).forEach((x,i)=>Object.assign(x,{note:[98,97,93,100][i],preuve:'simulation'}));
 test(modele+' moyenne élevée et artistique à 93',()=>{const r=controle(b);assert.equal(r.total,modele==='B'?96.05:96.25);assert.equal(r.etat,'provisoire')});
 Object.values(b.notes).forEach(x=>x.note=95);
 test(modele+' seuil exact',()=>assert(controle(b).etat.startsWith('seuils atteints')));
}
Object.values(b.notes).forEach(x=>x.note=99);
for(const [k,x] of Object.entries(b.controles)){x.etat='présent';test(k+' bloque à 99',()=>assert.equal(controle(b).etat,'bloqué'));x.etat='absent'}
test('Preuve manquante',()=>{b.controles.X01.preuve='';assert.equal(controle(b).etat,'incomplet')});
console.log(tests.length+' contrôles réussis sur données de test. Aucun rendu vidéo évalué.');
