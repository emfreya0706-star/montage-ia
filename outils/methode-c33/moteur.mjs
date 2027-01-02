// Le générateur lit les fichiers du moteur étudié à leur version exacte.
// Il n'utilise ni l'éditeur ni les médias de la contribution précédente.
import {readFileSync, existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

export const version='fe04631099f099d57599ed26a8c9e09d9ce79e15';
export const lire=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const origine={
  'gestes.js':'250c3af542f232f8f7fd3862a6ac28d71bfe6f2b',
  'serie.js':'82fdb9f937fb2cb6c6d0f049425093651409814b',
  'pistes.js':'0e9a3ef058bfb79701bf181badd89fc9dde88ca7',
  'signal.js':'9035b632f5ab8f05ba08b40fd83f5b656194e677'
};
export function source(nom){
  if(!Object.hasOwn(origine,nom))throw Error('Fichier inconnu');
  const fichier='outils/studio-serie-b/'+nom;
  const chemin=new URL('../../'+fichier,import.meta.url);
  const contenu=existsSync(chemin)?readFileSync(chemin):
    execFileSync('git',['show',version+':'+fichier],{cwd:fileURLToPath(new URL('.',import.meta.url))});
  const id=createHash('sha1').update('blob '+contenu.length+'\0').update(contenu).digest('hex');
  if(id!==origine[nom])throw Error('Écart avec la version #26 pour '+nom);
  return contenu.toString('utf8');
}

// Garder la numérotation des lignes pour pouvoir relire chaque extrait dans GitHub.
function etude(js){
  return js.split('\n').map(ligne=>{
    if(ligne.trimStart().startsWith('variante:'))return '    },';
    if(ligne.trimStart().startsWith('tons:'))return ligne.split('],[')[0]+']],';
    return ligne.replace(/essais:.*?\]\],/,'');
  }).join('\n');
}

export function moteur(){
  const plume=lire('plume.js');
  const poses=JSON.parse(lire('poses.json'));
  const lignes=etude(source('gestes.js')).split('\n');
  if(!lignes[219].includes('const boucle=')||!lignes[228].includes('n>=152')||
     !lignes[239].includes('n>=159'))throw Error('Bornes du script B4 déplacées');
  // Ne remplacer que le lettrage et ses poses. Laisser l’ordre des calques intact.
  lignes[219]='  // Le dessin de la plume est défini dans plume.js.';
  lignes.fill('',228,239);
  lignes[228]='    if(n>=152) tracerMot(c,jaune,posesB4[n-152]);';
  const fichiers={'serie.js':etude(source('serie.js')),'gestes.js':lignes.join('\n'),'plume.js':plume};
  const js=[source('pistes.js'),source('signal.js'),plume,
    'const posesB4='+JSON.stringify(poses)+';',fichiers['serie.js'],fichiers['gestes.js']].join('\n');
  return {fichiers,js,poses};
}
