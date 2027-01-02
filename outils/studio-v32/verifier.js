// Test autonome du moteur. Utilisable dans la console de l’atelier, sans toucher au projet.
(() => {
  const ok=(v,libelle)=>{if(!v)throw Error(libelle)};
  const canvas=document.createElement('canvas');
  canvas.width=180;canvas.height=320;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  const visible=()=>c.getImageData(0,0,180,320).data.some((v,i)=>i%4===3 && v>125);
  let vues=0,poses=0;
  ok(new Set(V32.fiches.map(f=>f.id)).size===20,'Identifiants');
  for(const f of V32.fiches){
    const a=V32.creer(f.id,{transparent:true});
    ok(f.arrivees.every(n=>n>=f.debut&&n<=f.fin),f.id+' · indices');
    ok(f.pose>=f.debut&&f.pose<=f.fin,f.id+' · pose');
    ok(V32.duree(a)===f.fin-f.debut+1,f.id+' · durée');
    ok(V32.paires(a).every(p=>Number.isFinite(p.rapport)),f.id+' · contraste');
    for(let i=0;i<V32.duree(a);i++){
      ok(V32.dessiner(canvas,a,i)===f.debut+i,f.id+' · instant');
      vues++;
    }
    for(const police of V32.polices){
      const b=V32.creer(f.id,{police,transparent:true,fixe:true});
      const v=JSON.parse(JSON.stringify(b));
      ok(V32.dessiner(canvas,v,0)===f.pose,f.id+' · pose fixe');
      ok(visible(),f.id+' · aucune encre visible avec '+police);
      poses++;
    }
    V32.dessiner(canvas,V32.creer(f.id,{textes:f.vu,fixe:true}),0);
  }
  for(const [avant,apres] of [['1','2'],['00','00'],['189','120'],['1999','2000'],['00201','00207'],['120015','120018']]){
    const a=V32.creer('cartes',{textes:[avant,apres,'UNITÉS','']});
    for(let i=0;i<59;i++)V32.dessiner(canvas,a,i);
  }
  for(const invalide of [{textes:['1','12','','']},{taille:0},{id:'sans-id'},{vitesse:NaN},{couleurs:{texte:'red'}}]){
    let rejet=false;
    try{V32.creer('cartes',invalide)}catch{rejet=true}
    ok(rejet,'Projet invalide accepté');
  }
  ok(V32.lettres('E\u0301').length===1,'Accent combiné');
  ok(Math.abs(V32.contraste('#ffffff','#000000')-21)<.001,'Contraste');
  return {fiches:V32.fiches.length,vues,poses,comptages:6,refus:5};
})()
