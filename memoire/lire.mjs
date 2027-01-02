import {readFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'

const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
const texte=s=>typeof s==='string'&&!!s.trim()

export function verifier(fiches){
 const ids=new Set()
 for(const f of fiches){
  if(!f||!texte(f.id)||!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.id)||ids.has(f.id))throw Error('Identifiant absent, invalide ou répété')
  ids.add(f.id)
  if(!['repere','hypothese','essai','retour'].includes(f.type))throw Error(f.id+' · type non admis')
  for(const k of ['source','contexte','principe','limite','alternative','test','suite'])if(!texte(f[k]))throw Error(f.id+' · champ manquant '+k)
  if(!Array.isArray(f.mots)||!f.mots.length||!f.mots.every(texte))throw Error(f.id+' · mots manquants')
  if(['essai','retour'].includes(f.type)&&!texte(f.preuve))throw Error(f.id+' · preuve manquante')
  if(f.liens!==undefined&&!Array.isArray(f.liens))throw Error(f.id+' · liens invalides')
 }
 for(const f of fiches)for(const id of f.liens??[])if(!ids.has(id)||id===f.id)throw Error(f.id+' · lien invalide')
 return fiches
}
export function lire(){
 const dir=new URL('./fiches/',import.meta.url)
 return verifier(readdirSync(dir,{withFileTypes:true}).filter(e=>e.isFile()&&e.name.endsWith('.json')).map(e=>{
  if(!/^[a-z0-9-]+\.json$/.test(e.name))throw Error('Nom incorrect '+e.name)
  const f=JSON.parse(readFileSync(new URL(e.name,dir),'utf8').replace(/^\uFEFF/,''))
  if(e.name!==f.id+'.json')throw Error('Nom différent de l’identifiant '+e.name)
  return f
 }))
}
export function chercher(fiches,requete){
 const mots=[...new Set(norm(requete))]
 if(!mots.length)return requete.trim()?[]:fiches
 return fiches.map(f=>{
  const cles=new Set(norm([f.id,...f.mots].join(' ')))
  const corps=new Set(norm([f.contexte,f.principe,f.limite,f.alternative,f.test,f.suite].join(' ')))
  return {f,score:mots.reduce((s,m)=>s+(cles.has(m)?4:corps.has(m)?1:0),0)}
 }).filter(o=>o.score).sort((a,b)=>b.score-a.score||a.f.id.localeCompare(b.f.id)).map(o=>o.f)
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1])){
 const q=process.argv.slice(2).join(' '),trouves=chercher(lire(),q)
 console.log('Décisions et validations à consulter en priorité. Ces résultats ne valent pas accord.')
 if(!trouves.length)console.log('Aucune correspondance. Repartir du propos et proposer une solution originale ou sobre.')
 for(const f of trouves)console.log('\n'+f.id+' · '+f.type+' · '+f.source+'\n'+(q?[f.contexte,f.principe,f.limite,f.alternative,f.test,f.suite,f.preuve].filter(Boolean).join('\n'):f.contexte))
}
