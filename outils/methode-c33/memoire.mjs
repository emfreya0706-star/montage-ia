// Recherche et préparation sans réseau ni dépendance de montage.
import {lire,moteur,version} from './moteur.mjs';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

export const memoire=JSON.parse(lire('../../bibliotheques/02-typographies/memoire-2-c33.json'));
const verifier=(ok,msg)=>{if(!ok)throw Error(msg)};
const normaliser=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
const mots=s=>normaliser(s).split(' ').filter(m=>m.length>2&&!['avec','pour','une','qui','sur','des','les','par','dans','mon','son','que','aux','est','duquel'].includes(m));
export const images=g=>g.plages.flatMap(([a,b])=>Array.from({length:b-a+1},(_,i)=>a+i));
export function retrouver(id){
  const g=memoire.gestes.find(g=>g.id===id.toUpperCase());
  verifier(g,'Référence inconnue');
  return g;
}
export function chercher(question){
  const termes=[...new Set(mots(question))];
  return memoire.gestes.flatMap(g=>{
    const index=normaliser([g.titre,g.intention,...g.recherche,...g.couches].join(' ')).split(' ');
    const indices=termes.filter(t=>index.includes(t));
    if(!indices.length&&normaliser(question)!==normaliser(g.id))return [];
    return [{id:g.id,indices,intention:g.intention,principe:g.transfert,risque:g.risque}];
  }).sort((a,b)=>b.indices.length-a.indices.length);
}
export function decrire(id,n){
  const g=retrouver(id);
  const j=images(g).indexOf(n);
  verifier(j>=0,'Image hors extrait, vérifier les plages incluses');
  const e=g.etapes.find(([a,b])=>a<=n&&n<=b);
  const [a,b,observation,construction,fichier,debut,fin]=e;
  const chemin=fichier==='plume.js'?'outils/methode-c33/':'outils/studio-serie-b/';
  const resultat={id:g.id,image:n,indexLocal:j,secondeSource:n*g.hz[1]/g.hz[0],
    intention:g.intention,couches:g.couches,intervalle:[a,b],observation,construction,
    fichier:chemin+fichier,lignes:[debut,fin],transfert:g.transfert,risque:g.risque,controle:g.controle};
  if(fichier!=='plume.js')resultat.lien='https://github.com/emfreya0706-star/montage-ia/blob/'+version+'/'+resultat.fichier+'#L'+debut+'-L'+fin;
  return resultat;
}
export function expliquer(id,n){
  const r=decrire(id,n);
  const [a,b]=r.lignes;
  const {fichiers,poses}=moteur();
  const code=fichiers[r.fichier.split('/').at(-1)].split('\n').slice(a-1,b).join('\n');
  if(r.id==='B4'&&n>=152)r.matriceDuMot=poses[n-152];
  return {...r,code};
}

// Un plan neuf commence par le propos, les preuves et les contraintes fournis
// par le monteur. Aucune référence, taille, couleur ou durée n'est imposée.
function texte(s,nom){verifier(typeof s==='string'&&s.trim(),nom+' manquant');return s.trim()}
function rectangle(zone){
  verifier(Array.isArray(zone)&&zone.length===4&&zone.every(Number.isFinite),'Zone attendue [x,y,l,h]');
  const [x,y,l,h]=zone;
  verifier(x>=0&&y>=0&&l>0&&h>0&&x+l<=1+1e-10&&y+h<=1+1e-10,'Zone hors cadre');
  return zone;
}
const croise=([x,y,w,h],[u,v,l,t])=>x<u+l&&u<x+w&&y<v+t&&v<y+h;

export function preparer(brief){
  const {cadence,dureeMs,scenes}=brief;
  verifier(Array.isArray(cadence)&&cadence.length===2&&cadence.every(n=>Number.isSafeInteger(n)&&n>0),'Cadence attendue [numérateur,dénominateur]');
  verifier(Number.isSafeInteger(dureeMs)&&dureeMs>0,'Durée invalide');
  verifier(Array.isArray(scenes)&&scenes.length,'Scènes manquantes');
  const [num,den]=cadence;
  // Garder le premier échantillon dont la date atteint la borne. Ne pas
  // arrondir chaque durée séparément, ce qui cumulerait une dérive.
  const image=ms=>Math.ceil(ms*num/(1000*den));
  const decisions=scenes.map((s,j)=>{
    const {debutMs,finMs,proteger=[],departsMs=[],zone}=s;
    verifier(Number.isSafeInteger(debutMs)&&Number.isSafeInteger(finMs)&&debutMs>=0&&
      finMs>debutMs&&finMs<=dureeMs&&image(finMs)>image(debutMs),'Intervalle vide ou invalide en scène '+(j+1));
    verifier(Array.isArray(proteger)&&Array.isArray(departsMs),'Listes de zones et de départs attendues');
    const protegerIci=proteger.map(rectangle);
    const intention=texte(s.intention,'Intention');
    const preuve=texte(s.preuve,'Preuve à garder');
    const decision=texte(s.decision,'Décision de montage');
    const controle=texte(s.controle,'Contrôle de lecture');
    const alertes=[];
    if(zone&&protegerIci.some(r=>croise(rectangle(zone),r)))alertes.push('La zone prévue recouvre une preuve. Revoir le placement ou le moment.');
    if(zone)rectangle(zone);
    verifier(departsMs.every((t,i)=>Number.isSafeInteger(t)&&t>=debutMs&&t<finMs&&
      (!i||t>=departsMs[i-1])),'Départs hors scène ou non chronologiques');
    const departs=departsMs.map(image);
    if(new Set(departs).size!==departs.length)alertes.push('Deux départs tombent sur la même image. Vérifier si cet accord est voulu.');
    if(departs.some(n=>n>=image(finMs)))alertes.push('Un départ est trop tardif pour apparaître avant la coupe.');
    return {scene:j+1,intention,preuve,decision,controle,debut:image(debutMs),finExclue:image(finMs),
      departs,zone,proteger:protegerIci,alertes};
  });
  return {propos:texte(brief.propos,'Propos'),cadence,images:image(dureeMs),decisions,validation:'À examiner avec Emmanuel'};
}

function lancer([action,...args]){
  if(action==='chercher'&&args.length)return chercher(args.join(' '));
  if(action==='lire'&&args.length===2)return decrire(args[0],Number(args[1]));
  if(action==='code'&&args.length===2)return expliquer(args[0],Number(args[1]));
  if(action==='preparer'&&args.length===1)return preparer(JSON.parse(readFileSync(args[0],'utf8')));
  if(!action)return memoire.gestes.map(({id,titre,plages})=>({id,titre,plages}));
  throw Error('Commandes possibles : chercher MOTS, lire B4 169, code B4 169, preparer projet.json');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  try{console.log(JSON.stringify(lancer(process.argv.slice(2)),null,2))}
  catch(e){console.error(e.message);process.exitCode=1}
}
