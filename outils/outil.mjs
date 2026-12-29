import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
const lire=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const local=f=>new URL(f,import.meta.url);
const db=JSON.parse(lire(local('../bibliotheques/index.json')));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function ok(x,m){if(!x)throw Error(m)}
const source=p=>db.sources.find(s=>s.cle===p);
export function recherche(q){
  ok(q.trim(),'Mot manquant');
  return db.effets.filter(e=>norm(q).split(' ').every(w=>norm(JSON.stringify(e)).includes(w))).map(e=>({...e,renvois:e.renvois.map(source)}));
}
export function extrait(id,n=1){
  const e=db.effets.find(e=>e.id===id.toUpperCase());ok(e,'Effet inconnu');
  const s=source(e.renvois[n-1]);ok(s,'Renvoi inconnu');
  return s.url;
}
export function zone(w,h,x,y,l,a){
  ok([w,h].every(t=>Number.isSafeInteger(t)&&t>0)&&[x,y,l,a].every(Number.isFinite)&&x>=0&&y>=0&&l>0&&a>0&&x+l<=1+1e-12&&y+a<=1+1e-12,'Rectangle hors cadre');
  const left=Math.round(x*w),top=Math.round(y*h),width=Math.round((x+l)*w)-left,height=Math.round((y+a)*h)-top;
  ok(width&&height,'Zone sous un pixel');return {left,top,width,height};
}
export function titre(text,start,end){
  ok(text.trim()&&Number.isFinite(start)&&Number.isFinite(end)&&start>=0&&end>start,'Titre ou temps incorrect');
  return {effects:[{fx:'text-behind',start,end,text:text.trim()}]};
}
function ms(s){
 const r=/^(\d{2,}):([0-5]\d):([0-5]\d)[,.](\d{3})$/.exec(s);
 ok(r,'Horodatage incorrect '+s);return ((Number(r[1])*60+Number(r[2]))*60+Number(r[3]))*1000+Number(r[4]);
}
export function srt(str){
 let last=0;ok(str.trim(),'SRT vide');
 return str.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim().split(/\n[ \t]*\n+/).map((b,i)=>{
   const a=b.split('\n');if(/^\d+$/.test(a[0].trim()))a.shift();
   const times=a.shift().trim().split(/\s*-->\s*/);ok(times.length===2,'Bloc SRT incorrect');
   const [startMs,endMs]=times.map(ms),t=a.join(' ').trim();
   ok(startMs>=last&&endMs>startMs&&t&&!t.includes('-->'),'Chevauchement ou bloc invalide '+(i+1));last=endMs;
   return {text:(i?' ':'')+t,startMs,endMs,timestampMs:null,confidence:null};
 });
}
export function controle(b){
 const weights={B:[20,25,40,15],D:[20,30,35,15]}[b.modele];
 ok(Array.isArray(weights),'Choisir B ou D');
 const axes=['technique','narrative','artistique','conformite'];
 const manques=[],defauts=[],bas=[];let pts=0;
 axes.forEach((k,i)=>{let r=b.notes?.[k];if(!Number.isFinite(r?.note)||r.note<0||r.note>100||!r.preuve?.trim()){manques.push(k);return}
 pts+=r.note*weights[i];if(r.note<95)bas.push(k)});
 for(const k of Object.keys(db.defauts)){
 const r=b.controles?.[k];if(r?.etat==='présent')defauts.push(k);
 if(!['absent','présent'].includes(r?.etat)||!r.preuve?.trim())manques.push(k);
 }
 const total=manques.some(k=>axes.includes(k))?null:pts/100;
 return {total,bas,defauts,manques,etat:defauts.length?'bloqué':manques.length?'incomplet':bas.length||total<95?'provisoire':'seuils atteints, décision humaine requise'};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [cmd,...args]=process.argv.slice(2);
 try{
 const out=({cherche:()=>recherche(args.join(' ')),code:()=>extrait(args[0],Number(args[1]||1)),zone:()=>zone(...args.map(Number)),titre:()=>titre(args[0],+args[1],+args[2]),srt:()=>srt(lire(args[0])),controle:()=>controle(JSON.parse(lire(args[0]))),memoire:()=>lire(local('memoire.csv'))})[cmd];
 ok(typeof out==='function','Commandes disponibles — cherche, code, zone, titre, srt, controle, memoire');
 const v=out();console.log(typeof v==='string'?v:JSON.stringify(v,null,2));
 }catch(e){console.error(e.message);process.exitCode=1}
}
