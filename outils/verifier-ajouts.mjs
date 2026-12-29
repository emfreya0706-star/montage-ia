// Contrôle local de la contribution ordinaire. Lire uniquement les versions Git.
import {execFileSync} from 'node:child_process';

const git = (...args) => execFileSync('git',args,{encoding:'utf8',stdio:['ignore','pipe','pipe']});
function resolve(ref) {
  return git('rev-parse','--verify','--end-of-options',ref+'^{commit}').trim();
}
try {
  const base=resolve(process.argv[2] || 'origin/main');
  const head=resolve(process.argv[3] || 'HEAD');
  if (git('merge-base',base,head).trim() !== base)
    throw new Error('La branche ne contient pas la base à jour. Comparer les changements avant de poursuivre.');
  if (git('status','--porcelain','--untracked-files=normal').trim())
    throw new Error('Le dossier contient des changements hors du commit. Examiner les fichiers locaux avant le contrôle.');
  const diff=git('diff','--no-renames','--name-status','-z',base,head,'--').split('\0');
  diff.pop();
  if (!diff.length) throw new Error('Aucune contribution à comparer.');
  let refus=0;
  for(let i=0;i<diff.length;i+=2){
    const code=diff[i],path=diff[i+1];
    if(code!=='A'){
      console.error('À isoler pour examen explicite',code,JSON.stringify(path));
      refus++;
    }else console.log('Ajout',JSON.stringify(path));
  }
  if(refus) throw new Error('Un fichier existant est modifié, déplacé ou supprimé. Ne pas fusionner comme simple ajout.');
  console.log('Ajouts seuls. Vérifier aussi le contenu et les décisions. Aucune validation automatique.');
} catch(e) {
  console.error('Contrôle non validé — '+e.message);
  process.exitCode=1;
}
