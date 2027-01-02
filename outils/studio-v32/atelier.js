'use strict';
(() => {
  const $=id=>document.getElementById(id);
  const el=(tag,txt,cls)=>{
    const node=document.createElement(tag);
    if(txt!==undefined)node.textContent=txt;
    if(cls)node.className=cls;
    return node;
  };
  const decimal=(n,d=2)=>n.toFixed(d).replace('.',',');
  const indice=n=>String(n).padStart(3,'0');
  const temps=n=>decimal(n/16,4).replace(/0+$/,'').replace(/,$/,'')+' s';
  const sujet=t=>t.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const screen=$('screen'), relecture=V32.revoir?.(screen);
  const essais=new Map(V32.fiches.map(f=>[f.id,V32.creer(f.id)]));
  const images=new Map();
  let f=V32.fiches[0],projet=essais.get(f.id),revoir=false,filtre='Tout';
  let i=0,enCours=false,raf=0,depart=0,origine=0,erreur=false,delai,frais=true,page='settings';
  const duree=()=>revoir?f.fin-f.debut+1:V32.duree(projet);
  const numero=()=>revoir?f.debut+i:V32.indice(projet,i);
  function message(txt){
    clearTimeout(delai);
    $('notice').textContent=txt;
    $('notice').hidden=false;
    delai=setTimeout(()=>$('notice').hidden=true,4200);
  }
  function fichier(blob,nom){
    const lien=el('a');
    lien.href=URL.createObjectURL(blob);
    lien.download=nom;
    lien.click();
    setTimeout(()=>URL.revokeObjectURL(lien.href),60000);
  }
  const icone=lecture=>'<svg viewBox="0 0 20 20" fill="currentColor"><path d="'+
    (lecture?'M4 3h4v14H4zm8 0h4v14h-4Z':'M5 2l13 8L5 18Z')+'"/></svg>';
  function dessiner(){
    if(revoir && relecture){
      relecture(numero(),{couleur:'plans',légendes:$('captions').checked});
    }else if(revoir){
      V32.dessiner(screen,V32.creer(f.id,{textes:f.vu}),i);
    }else{
      const photo=images.get(f.id);
      V32.dessiner(screen,photo?{...projet,transparent:true}:projet,i);
      if(photo && !projet.transparent){
        const c=screen.getContext('2d'),im=photo.bitmap;
        const s=Math.max(720/im.width,1280/im.height);
        c.save();c.globalCompositeOperation='destination-over';
        c.drawImage(im,(720-im.width*s)/2,(1280-im.height*s)/2,im.width*s,im.height*s);
        c.restore();
      }
    }
    $('frame').value=i;
    $('clock').textContent='V32 · '+indice(numero());
    $('seconds').textContent=decimal((i+1)/16)+' / '+decimal(duree()/16)+' s';
    $('frame').setAttribute('aria-valuetext','Image '+numero()+' de V32');
  }
  function pause(){
    cancelAnimationFrame(raf);enCours=false;
    $('play').innerHTML=icone(false);$('play').setAttribute('aria-label','Lecture');
  }
  function aller(idx){
    pause();frais=false;i=Math.max(0,Math.min(idx,duree()-1));dessiner();
  }
  function lecture(){
    if(enCours){pause();return}
    if(erreur)return;
    if(frais||i===duree()-1)i=0;
    frais=false;enCours=true;origine=i;depart=performance.now();
    $('play').innerHTML=icone(true);$('play').setAttribute('aria-label','Pause');
    function tick(t){
      if(!enCours)return;
      const j=(origine+Math.floor(Math.max(0,t-depart)*.016*Number($('rate').value)))%duree();
      if(j!==i){i=j;dessiner()}
      raf=requestAnimationFrame(tick);
    }
    dessiner();raf=requestAnimationFrame(tick);
  }
  function vignette(fiche){
    const c=el('canvas');c.width=184;c.height=148;
    const grand=el('canvas');grand.width=360;grand.height=640;
    V32.dessiner(grand,V32.creer(fiche.id,{fixe:true,grain:false}),0);
    const y=({cascade:304,prix:289,collage:315,legende:336,fin:246,tampon:248})[fiche.id]??174;
    c.getContext('2d').drawImage(grand,0,y,360,290,0,0,c.width,c.height);
    return c;
  }
  const vignettes=new Map();
  function liste(){
    const terme=sujet($('query').value.trim());
    const choix=V32.fiches.filter(r=>(filtre==='Tout'||filtre===r.groupe)&&
      sujet([r.nom,r.lettres,r.groupe,r.intention,r.plan,...r.vu,...r.exemple].join(' ')).includes(terme));
    $('list').replaceChildren();$('count').textContent=choix.length;
    for(const r of choix){
      const b=el('button',undefined,'item');
      b.dataset.id=r.id;b.classList.toggle('active',r.id===f.id);
      b.setAttribute('aria-pressed',String(r.id===f.id));
      const info=el('span',r.nom);
      info.append(el('small',r.groupe+' · '+decimal((1+r.fin-r.debut)/16)+' s'));
      if(!vignettes.has(r.id))vignettes.set(r.id,vignette(r));
      b.append(vignettes.get(r.id),info);
      b.onclick=()=>{if(!erreur)ouvrir(r.id);else message('Corrige le champ ou réinitialise ce plan.')};
      $('list').append(b);
    }
    if(!choix.length)$('list').append(el('p','Aucun résultat. Essaie « rouge », « chiffre » ou « visage ».','note'));
  }
  for(const famille of ['Tout','Affiche','Données','Récit','Parole']){
    const b=el('button',famille);b.classList.toggle('active',famille===filtre);
    b.onclick=()=>{filtre=famille;for(const btn of $('filters').children)btn.classList.toggle('active',b===btn);liste()};
    $('filters').append(b);
  }
  $('query').oninput=liste;
  function onglet(id){
    page=id;
    document.querySelectorAll('[data-page]').forEach(btn=>{
      $(btn.dataset.page).hidden=btn.dataset.page!==id;btn.classList.toggle('active',btn.dataset.page===id);
    });
    document.querySelector('article').scrollTop=0;
    if(id==='source')code();
  }
  document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>onglet(b.dataset.page));
  function reperes(){
    $('events').replaceChildren();
    for(const no of f.arrivees){
      const j=versIndex(no);
      const marque=el('i');marque.style.left=100*j/Math.max(1,duree()-1)+'%';
      marque.title='Image '+no;marque.onclick=()=>aller(j);$('events').append(marque);
    }
  }
  function versIndex(n){return Math.min(duree()-1,Math.ceil((n-f.debut)/(revoir?1:projet.vitesse)))}
  function guide(){
    const référence=V32.palettes[f.palette];
    const infos=[
      ['Pourquoi ce geste',f.intention],['Dans la référence',f.observation],['Sur quelle image',f.plan],
      ['Couleurs du rendu',référence.nom+' · Fond '+référence.fond+', texte '+référence.texte+'. '+(tons[f.id]||'Voir la palette et les pastilles de ligne dans Réglages.')],
      ['Comment l’adapter',f.adaptation],['À vérifier',f.risque],['Option sobre',f.sobre],
      ['Source','V32 · 16 images par seconde. La relecture reprend le rendu de l’étude 24 quand il est chargé. Les exemples français sont des propositions.']
    ];
    $('guide').replaceChildren();
    for(const [k,v] of infos){
      const bloc=el('div',undefined,'sub');
      bloc.append(el('h3',k),el('p',v));
      if(k==='Dans la référence'){
        const m=el('div');m.id='markers';
        for(const n of f.arrivees){
          const b=el('button',n+' · '+temps(n));
          b.onclick=()=>{if(projet.fixe&&!revoir){projet.fixe=false;$('freeze').checked=false}aller(versIndex(n))};
          m.append(b);
        }
        bloc.append(m);
      }
      $('guide').append(bloc);
    }
  }
  function code(){
    const data=JSON.stringify(projet,null,2).replaceAll('<','\\u003c');
    $('snippet').textContent=revoir && relecture?
      "const rendu = V32.revoir(canvas)\nrendu("+f.pose+", {couleur:'plans', légendes:"+$('captions').checked+"})":
      "const plan = "+(revoir?"V32.creer('"+f.id+"', {textes: V32.trouver('"+f.id+"').vu})":data)+
      "\nV32.verifier(plan)\n// Image de contrôle dans le plan à 16 i/s\nV32.dessiner(canvas, plan, "+versIndex(f.pose)+")";
    const moteur=V32.dessiner.toString();
    const depart=moteur.indexOf("case '"+f.id+"':");
    const fin=moteur.indexOf('break;',depart);
    const codePlan=moteur.slice(depart,fin+6);
    $('drawing').textContent=revoir && relecture?relecture.toString():
      (f.id==='cartes'?moteur.slice(moteur.indexOf('function compteurs()'),moteur.indexOf('function composer()')):codePlan);
    $('record').textContent=JSON.stringify(f,null,2);
    $('codeHelp').textContent=revoir && relecture?'Le moteur de la relecture et les contours proviennent du paquet privé V32-Code.':
      'Charger les quatre scripts V32 et fournir un canvas de 720 × 1280. Appeler V32.dessiner pour chaque indice de 0 à V32.duree(plan) − 1. La photo reste séparée.';
  }
  $('copy').onclick=async()=>{
    try{await navigator.clipboard.writeText($('snippet').textContent);message('Code copié.')}
    catch{const r=document.createRange();r.selectNodeContents($('snippet'));getSelection().removeAllRanges();getSelection().addRange(r);message('Code sélectionné. Copie-le avec Ctrl ou Cmd + C.')}
  };
  const tons={
    impact:'La plaque teinte ici l’ombre. Pour détacher la conclusion, change la pastille du dernier mot. Ivoire sur rouge donne 4,65 pour 1.',
    cassure:'Le rouge porte le verbe final. Pour un fait neutre, essaie Cobalt et glace.',
    cartes:'Blanc sur rouge pour les chiffres, blanc sur vert pour l’unité. Le cadre sombre sépare le rouge et le vert de luminosités proches.',
    dates:'Le rose se lit sur les deux rectangles verts. Garde une encre plus discrète pour les mots de liaison.',
    hausse:'Les chiffres et le signe partagent l’accent. Les franges orange et bleue du haut restent fixes.',
    collage:'L’encre claire sert aussi de papier. La dernière pastille remplace le jaune de la note.',
    carton:'Sur jaune, essayer le brun #32190E pour les petites lettres ou renforcer le contour.',
    fin:'Le titre et les premières lignes utilisent des rôles différents. Comparer les deux états avant export.',
    legende:'La bande laisse passer le décor. Vérifier la lisibilité sur les plans clairs et sombres.'
  };
  const noms={fond:'Fond',texte:'Texte',accent:'Accent',plaque:'Plaque'};
  function contrastes(){
    const cible=$('contrast');
    const paires=V32.paires(projet);
    const faible=paires.some(p=>p.rapport<3);
    cible.classList.toggle('warn',faible);
    cible.textContent=images.has(f.id)||projet.transparent?'Contraste à vérifier sur l’image finale.':
      'Palette · '+paires.map(p=>noms[p.a]+' / '+noms[p.b].toLowerCase()+' '+decimal(p.rapport,1)+' ∶ 1').join(' · ')+
      (faible?' · À vérifier en petit.':'')+(projet.encres.some(Boolean)?' Hors encres manuelles.':'');
  }
  function valable(){
    try{V32.verifier(projet);erreur=false}
    catch(e){erreur=true;$('help').textContent=e.message}
    for(const id of ['video','save','play','still','review','frame','start','prev','next'])$(id).disabled=erreur;
    $('help').className=erreur?'note warn':'hint';
    if(!erreur)$('help').textContent=({cartes:'Départ, arrivée, unité et timbre facultatif.',collage:'Trois chiffres, deux chiffres de remplacement et mention.'})[f.id]||'La pastille de chaque ligne règle sa couleur.';
    return !erreur;
  }
  function changer(){
    pause();
    if(!valable())return;
    if(frais)i=versIndex(f.pose);
    i=Math.min(i,duree()-1);
    $('frame').max=duree()-1;reperes();contrastes();dessiner();
    if(page==='source')code();
  }
  function champCouleur(value,nom,fn){
    const b=el('input');b.type='color';b.title=nom;b.value=value;b.setAttribute('aria-label',nom);
    b.oninput=()=>fn(b.value);
    return b;
  }
  function encres(){
    const choix={
      cassure:[2],dates:[1,3],hausse:[2,3],vague:[0],tampon:[0],cadres:[0,1],fin:[0],compte:[1]
    }[f.id]||[];
    [...$('words').children].forEach((ligne,j)=>{
      const defaut=choix.includes(j)?'accent':(f.id==='collage'&&j===0)||(f.id==='compte'&&j===2)||(f.id==='fin'&&j>=4)?'plaque':'texte';
      const autre=f.id==='collage'&&j===2?'#ddbe09':projet.couleurs[defaut];
      ligne.lastChild.value=projet.encres[j]||autre;
    });
  }
  function reglages(){
    $('words').replaceChildren();
    projet.textes.forEach((v,j)=>{
      const ligne=el('div',undefined,'field');
      const champ=el('input');champ.type='text';champ.maxLength=80;champ.value=v;
      champ.setAttribute('aria-label','Texte '+(j+1));champ.placeholder=f.vu[j];
      champ.oninput=()=>{projet.textes[j]=champ.value;changer()};
      ligne.append(el('span',String(j+1).padStart(2,'0')),champ,champCouleur('#000000','Encre '+(j+1),c=>{projet.encres[j]=c;changer()}));
      $('words').append(ligne);
    });
    $('font').value=projet.police;
    $('grain').checked=projet.grain;$('freeze').checked=projet.fixe;$('alpha').checked=projet.transparent;
    encres();nuances();
    $('sliders').replaceChildren();
    for(const [k,label,min,max,pas,unite] of [['taille','Taille',.2,1.6,.01,'%'],['x','Horizontal',-360,360,1,'px'],['y','Vertical',-640,640,1,'px'],['vitesse','Rythme',.25,2,.05,'×']]){
      const l=el('label',label,'slider'),ctrl=el('input'),out=el('output');
      const montrer=()=>{out.textContent=(unite==='%'?Math.round(projet[k]*100):String(projet[k]).replace('.',','))+' '+unite};
      Object.assign(ctrl,{type:'range',min,max,step:pas,value:projet[k]});ctrl.id='s-'+k;
      ctrl.oninput=()=>{const n=numero();projet[k]=Number(ctrl.value);if(k==='vitesse')i=versIndex(n);montrer();changer()};
      l.append(ctrl,out);$('sliders').append(l);montrer();
    }
    const photo=images.get(f.id);$('photoName').textContent=photo?.nom||'';
    $('clear').hidden=!photo;
  }
  function nuances(){
    $('paletteInfo').textContent=tons[f.id]||'Les pastilles de ligne ont priorité sur la palette. Encres auto rétablit les couleurs du plan.';
    const id=Object.keys(V32.palettes).find(id=>Object.keys(noms).every(k=>V32.palettes[id][k]===projet.couleurs[k]));
    $('colors').value=id||'libre';
    $('swatches').replaceChildren();
    const sansAccent=['impact','bloc','cascade','vente','prix','indice','carnet','legende'];
    const sansPlaque=['indice','bloc','carnet'];
    for(const [k,label] of Object.entries(noms)){
      if((k==='accent'&&sansAccent.includes(f.id))||(k==='plaque'&&sansPlaque.includes(f.id)))continue;
      const l=el('label',undefined,'color'),texte=el('span',label);
      const hex=el('code',projet.couleurs[k].toUpperCase());texte.append(hex);
      const champ=champCouleur(projet.couleurs[k],label,c=>{
        projet.couleurs[k]=c;hex.textContent=c.toUpperCase();$('colors').value='libre';encres();changer();
      });
      l.append(champ,texte);$('swatches').append(l);
    }
  }
  for(const txt of V32.polices)$('font').add(new Option(txt,txt));
  $('font').onchange=()=>{projet.police=$('font').value;changer()};
  $('colors').add(new Option('Personnalisée','libre'));$('colors').options[0].disabled=true;
  for(const [id,p] of Object.entries(V32.palettes))$('colors').add(new Option(p.nom,id));
  $('colors').onchange=()=>{
    for(const k of Object.keys(noms))projet.couleurs[k]=V32.palettes[$('colors').value][k];
    nuances();encres();changer();
  };
  document.querySelectorAll('[data-pos]').forEach(btn=>btn.onclick=()=>{
    const zone=btn.dataset.pos;
    const ancre=({cascade:901,prix:876,vente:690,legende:970,cartes:659,carton:662,fin:789,collage:637,bloc:688})[f.id]||640;
    const taille=zone==='source'?1:.72;
    projet.x=0;projet.taille=taille;
    projet.y=zone==='source'?0:Math.round((zone==='haut'?330:890)-(640+(ancre-640)*taille));
    reglages();changer();
  });
  $('inherit').onclick=()=>{projet.encres.fill(null);encres();changer()};
  for(const [id,k] of [['grain','grain'],['freeze','fixe'],['alpha','transparent']]){
    $(id).onchange=()=>{projet[k]=$(id).checked;changer()};
  }
  function ouvrir(id){
    f=V32.trouver(id);projet=essais.get(id);
    frais=true;i=versIndex(f.pose);
    $('name').textContent=f.nom;
    $('origin').textContent='V32  /  '+temps(f.debut)+' – '+temps(f.fin)+'  /  '+f.debut+'–'+f.fin;
    $('edit').classList.toggle('active',!revoir);$('review').classList.toggle('active',revoir);
    $('lock').hidden=!revoir;$('params').hidden=revoir;$('captionsLabel').hidden=!relecture;
    $('lockText').textContent=relecture?'Relecture du rendu V32 de l’étude 24. Passe à Adapter pour écrire tes mots.':
      'Étude avec les mots du plan et les alphabets redessinés. Pour rejouer le rendu 24, assembler la version privée.';
    $('save').hidden=revoir;
    for(const bouton of $('list').children){
      bouton.classList.toggle('active',bouton.dataset.id===id);
      bouton.setAttribute('aria-pressed',String(bouton.dataset.id===id));
    }
    reglages();guide();changer();onglet(page);
  }
  $('edit').onclick=()=>{revoir=false;ouvrir(f.id)};
  $('review').onclick=()=>{revoir=true;ouvrir(f.id)};
  $('captions').onchange=()=>{dessiner();code()};
  $('restore').onclick=()=>{
    essais.set(f.id,V32.creer(f.id));images.get(f.id)?.bitmap.close();images.delete(f.id);ouvrir(f.id);
  };
  $('rate').onchange=()=>{origine=i;depart=performance.now()};
  $('frame').oninput=()=>aller(Number($('frame').value));
  $('prev').onclick=()=>aller(i-1);$('next').onclick=()=>aller(i+1);
  $('start').onclick=()=>aller(0);$('play').onclick=lecture;
  $('screen').onclick=()=>{if(!$('play').disabled)lecture()};
  document.addEventListener('keydown',e=>{
    if($('play').disabled||e.target.matches('input,select,textarea'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();aller(i+(e.key==='ArrowLeft'?-1:1))}
    if(e.code==='Space'&&!e.target.matches('button')){e.preventDefault();lecture()}
  });
  const nom=()=> 'V32-'+f.id+(revoir?'-relecture':'');
  $('save').onclick=()=>fichier(new Blob([JSON.stringify({plan:projet,fiche:f,photo:images.get(f.id)?.nom||null},null,2)],{type:'application/json'}),nom()+'.json');
  $('import').onclick=()=>$('project').click();
  $('project').onchange=async e=>{
    const fichier=e.target.files[0];e.target.value='';
    if(!fichier)return;
    try{
      const data=JSON.parse(await fichier.text());
      const plan=V32.verifier(data.plan||data);
      essais.set(plan.id,plan);images.get(plan.id)?.bitmap.close();images.delete(plan.id);
      revoir=false;$('query').value='';$('filters').firstChild.click();ouvrir(plan.id);
      $('list').querySelector('.active')?.scrollIntoView({block:'nearest'});
      message(data.photo?'Recharge la photo « '+data.photo+' » pour retrouver le fond.':'Projet chargé.');
    }catch(e){message('Import impossible. '+e.message)}
  };
  $('choose').onclick=()=>$('photo').click();
  $('photo').onchange=async e=>{
    const fichier=e.target.files[0],id=f.id;e.target.value='';
    if(!fichier)return;
    try{
      const bitmap=await createImageBitmap(fichier);
      images.get(id)?.bitmap.close();images.set(id,{bitmap,nom:fichier.name});
      essais.get(id).transparent=false;
      if(f.id===id){reglages();changer()}
    }catch{message('Photo illisible. Utilise un fichier JPEG, PNG ou WebP.')}
  };
  $('clear').onclick=()=>{
    images.get(f.id)?.bitmap.close();images.delete(f.id);reglages();changer();
  };
  $('still').onclick=()=>{
    pause();const nomImage=nom()+'-'+indice(numero())+'.png';
    screen.toBlob(blob=>fichier(blob,nomImage));
  };
  $('video').onclick=async()=>{
    pause();
    if(!revoir && projet.transparent){message('Pour le MP4, désactive Transparent. Le PNG conserve le canal alpha.');return}
    const avant=i;
    const elements=[...document.querySelectorAll('input:enabled,select:enabled,button:enabled')];
    elements.forEach(e=>e.disabled=true);
    try{
      $('video').textContent='Calcul…';
      const fichierVideo=await V32.exportFilm(screen,duree(),j=>{i=j;dessiner()},
        (j,n)=>{$('video').textContent=j+' / '+n});
      fichier(fichierVideo,nom()+'.mp4');
    }catch(e){message(e.message)}
    finally{
      elements.forEach(e=>e.disabled=false);
      $('video').textContent='Exporter MP4';i=avant;dessiner();
    }
  };
  liste();ouvrir('impact');
})();
