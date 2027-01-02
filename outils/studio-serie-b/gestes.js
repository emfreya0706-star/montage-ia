// B1 à B4. Les coordonnées sont exprimées sur la grille d'étude de 240 px.
(() => {
  'use strict';
  const plans=[
    {id:1,nom:'Le mot éclairé',w:720,h:720,hz:[30,1],plages:[[1,39]],pose:23,
      mots:['Still','looking','for','an editor'],essais:[['Tu','cherches','un','monteur'],['On','prépare','le','tournage']],
      champs:['Début','Suite','Lien','Mot fort'],max:[9,11,6,15],
      tons:[['#121112','#00bcff','#fafaff'],['#0e0620','#ff357d','#fffcef'],['#06191d','#08f3ae','#fffbea']],
      detail:'L’amorce glisse. Les groupes se séparent et le second rebondit lettre par lettre. Trois caches lumineux remplacent trois mots de suite.',
      usage:'Dans un format carré, pose la question sur deux lignes. Garde le nom du métier sur la ligne forte.',
      variante:'Seul « for » est remplacé par l’ordinateur. Coupe le décor pour le garder. Réduis l’intensité pour enlever la diffusion.'},
    {id:2,nom:'Le mot traverse le cadre',w:768,h:432,hz:[24,1],plages:[[531,562]],pose:15,
      mots:['Building','Real','projects'],essais:[['Des idées','Vives','en action'],['Un plan','Fort','en trois mots']],
      champs:['Amorce','Mot très grand','Conclusion'],max:[16,7,17],
      tons:[['#efece8','#ef2b79','#1c1234'],['#fff5df','#ed3c16','#281212'],['#121124','#ffda32','#f5faff']],
      detail:'Un carré efface la couleur de l’amorce. Le mot suivant traverse le cadre puis cède sa place à un mot qui rétrécit par paliers.',
      usage:'En plein écran, choisis un mot court qui reste identifiable quand les deux bords sortent. Le rendu reprend le panneau du haut.',
      variante:'Pour un message plus calme, coupe directement de la première à la troisième ligne. L’intensité dose le flou au pied des lettres.'},
    {id:3,nom:'Du point au signal',w:768,h:432,hz:[30,1],plages:[[1,168]],pose:136,
      mots:[],essais:[[],[]],champs:[],max:[],
      tons:[['#ded8e5','#08030d','#08030d'],['#141328','#83edff','#fff3dd'],['#f6e7c6','#cd310d','#480d05']],
      detail:'Les barres deviennent quatre points. La batterie s’amincit et décrit une orbite autour du signal. Les légendes de travail restent hors du rendu.',
      usage:'Pour une transition d’interface. Les 168 poses reprennent le début du premier cycle, avant la traversée du signe.',
      variante:'Change les teintes du centre et des éléments mobiles indépendamment. Coupe le décor pour ne garder que le signal central.'},
    {id:4,nom:'Lettres de papier',w:720,h:1280,hz:[25,1],plages:[[140,184]],pose:42,
      mots:['Recreating','Cool','shit','FROM','the...'],essais:[['Imaginer','Libre','ici','AVEC','toi...'],['Composer','Fort','prise','PLAN','un...']],
      champs:['Ligne claire','Script','Touche','Papier · 4 lettres','Fin'],max:[15,8,7,4,10],
      tons:[['#0051f7','#ffd530','#ffffff'],['#3918bc','#ffdb36','#fff8e5'],['#172742','#ff6f48','#fff5eb']],
      detail:'La ligne blanche s’écrit avant la boucle jaune. La touche arrive à droite. Les quatre capitales se posent toutes les deux images.',
      usage:'Pour une ouverture verticale sur un ciel ou un aplat. Choisis un script à grande ascendante pour relier les deux lignes.',
      variante:'Le mot Cool utilise un tracé dessiné pour cette pose. Un autre mot passe par Kaushan Script. Le ciel est procédural. Désactive le décor pour un aplat.'}
  ];
  const clamp=x=>Math.min(1,Math.max(0,x));
  const mix=(a,b,k)=>a+(b-a)*clamp(k);
  function cle(n,points){
    let [t,a]=points[0];
    for(const [u,b] of points.slice(1)){
      if(n<=u)return mix(a,b,(n-t)/(u-t));
      t=u;a=b;
    }
    return a;
  }
  function cadre(c,x,y,w,h,r,col){
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();
  }
  const font='Inter,Arial,sans-serif';
  function texte(c,s,x,y,w,h,col,gras=500,esp=-6,police=font){
    if(!s||!w||!h)return;
    c.save();c.translate(x,y);
    c.fillStyle=col;c.textBaseline='alphabetic';c.font=gras+' 100px '+police;
    c.letterSpacing=esp+'px';
    const m=c.measureText(s);
    c.scale(w/Math.max(1,m.actualBoundingBoxLeft+m.actualBoundingBoxRight),h/Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));
    c.fillText(s,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
    c.restore();
  }
  function accroche(c,n,o){
    const [fond,lumiere,blanc]=o.tons,[a,b,d,e]=o.mots;
    const k=cle(n,[[1,.68],[10,.62],[16,.70],[22,.86],[27,.99],[36,1],[39,.95]]);
    const axe=cle(n,[[1,15],[2,62],[3,87],[4,101],[5,110],[6,116],[9,121],[17,122],[24,123],[39,123]]);
    const top=cle(n,[[1,114],[9,116],[15,107],[22,103],[26,102],[28,104],[37,104],[39,106]]);
    c.save();
    if(n<9){
      const r=[0,6,5,3.4,2.5,1.7,1,.65,.34][n]*o.force;
      c.globalAlpha=mix(.46,1,(n-1)/5);
      if(r)c.filter='blur('+r*2.7+'px)';
    }
    const ratio=Math.min(.54,Math.max(.24,a.length/(a.length+b.length)-.056));
    const w1=98*ratio*k,w2=98*k-w1,x1=axe-51.5*k,x2=axe+51.5*k-w2;
    if(n<22||n>24)texte(c,a,x1,top,w1,14*k,blanc,470,-4);
    if(n<25||n>27)texte(c,b,x2,top+5*clamp((16-n)/3)*clamp((n-9)/3),w2,18*k,blanc,470,-4);
    c.restore();
    const ordi=o.decor&&d.toLowerCase()==="for";
    const f=clamp((n-7)/5),x0=axe-67*k;
    const y=cle(n,[[7,121],[13,121],[19,120],[26,122],[37,123],[39,124]]);
    const wd=Math.max(24,Math.min(49,d.length*10))*k;
    if(n>7&&(n<28||(!ordi&&n>=30))){
      c.save();c.translate(x0+wd/2,y+7*k);c.rotate(-.16*clamp((24-n)/8));
      texte(c,d,-wd*f/2,-10*k*f,wd*f,20*k*f,blanc,780,-6);c.restore();
    }
    if(n>=10){
      const l=[...e], avances=l.map(t=>t===' '?3:/[iltj]/.test(t)?7:13);
      const pas=(131*k-wd)/avances.reduce((u,v)=>u+v,0);
      let x=x0+wd+3*k;
      for(let j=0;j<l.length;j++){
        const age=n-10-(j*9/Math.max(1,l.length-1)),w=pas*avances[j];
        if(l[j]!==' '&&age>=0){
          const s=cle(age,[[0,.43],[3,1.08],[6,1]]);
          const angle=(-.18*Math.cos(.93*j)+.2*Math.exp(-age*.42))*clamp((32-n)/8);
          const dy=(Math.sin(j*1.53+1)*3.2*Math.cos(.16*n)+2)*clamp((32-n)/9);
          c.save();c.translate(x+w/2,y+9*k+dy);c.rotate(angle);c.scale(s,s);
          const h=(/[dbhkfltijA-Z]/.test(l[j])?20:15)*k;
          texte(c,l[j],-.46*w,10*k-h,w*.94,h,blanc,790,0);
          c.restore();
        }
        x+=w;
      }
    }
    if(n>=22&&n<30){
      const [x,v,w,h,col]=n<=24?[x1,top,w1,19*k,lumiere]:n<=27?[x2,top,w2,19*k,blanc]:[x0,y-4,wd+2,26*k,blanc];
      c.save();c.shadowColor=lumiere;c.shadowBlur=83*o.force;
      cadre(c,x,v,w,h,0,col);
      c.globalAlpha=.47*clamp(o.force);c.shadowBlur=124*o.force;
      cadre(c,x,v,w,h,0,col);c.restore();
    }
    if(n>=30&&ordi){
      c.save();c.translate(x0+wd*.57,y+10);c.rotate(-.22);
      c.shadowColor=blanc;c.shadowBlur=21*o.force;
      cadre(c,-10,-10,15,12,1,blanc);
      const g=c.createLinearGradient(0,-10,0,2);g.addColorStop(0,fond);g.addColorStop(1,lumiere);
      c.shadowBlur=0;cadre(c,-9,-9,13,10,1,g);
      c.fillStyle=blanc;c.fill(new Path2D('M-10 2L5 2L11 8L-4 10Z'));
      cadre(c,-4,3,9,3,1,'#8897a3');c.restore();
      if(n<36){
        c.save();c.shadowColor=blanc;c.shadowBlur=16*o.force;
        cadre(c,[193,193,198,198,217,217][n-30],[139,139,147,147,161,161][n-30],n===32||n===33?16:4,3,1,blanc);c.restore();
      }
    }
  }

  function echelle(c,n,o){
    const [fond,rose,noir]=o.tons,[intro,titre,fin]=o.mots;
    if(!o.alpha&&o.decor){
      const g=c.createRadialGradient(120,67,2,120,67,152);
      g.addColorStop(0,'#ffffff16');g.addColorStop(1,n>=553?'#8d85f12a':'#cc736016');
      cadre(c,0,0,240,135,0,g);
    }
    if(n<=540){
      const j=n-531,x=[169,124,103,92,84,78,74,72,72,40][j];
      const w=j?35:45,u=j?110:112;
      texte(c,intro,u,62,w,j?10:12,noir,756,-4);
      c.save();c.beginPath();c.rect(0,0,x,135);c.clip();texte(c,intro,u,62,w,j?10:12,rose,756,-4);c.restore();
      if(o.decor)cadre(c,x,64,5.5,5.5,1.2,rose);
    }else if(n<=554){
      const j=n-541;
      const x=[156,74,40,16,-2,-16,-28,-38,-46,-54,-60,-66,-70,-73][j];
      const y=[11,11,10,9,8,8,8,8,8,8,8,8,9,9][j];
      const dessiner=()=>{
        if(titre==='Real'){
          const v=[0,100,182,276],hauts=[109,81,82,111],largeurs=[95,76,84,27];
          for(let i=0;i<4;i++)texte(c,titre[i],x+v[i],119-hauts[i]+(i?0:y-9),largeurs[i],hauts[i],rose,792,0);
        }else texte(c,titre,x,y,302,110,rose,800,-3);
      };
      // Trois bandes de netteté, le flou ne suit pas toute la hauteur du fût.
      for(const [a,b,r] of [[0,77,0],[77,105,.68],[105,135,1.85]]){
        c.save();c.beginPath();c.rect(0,a,240,b-a);c.clip();
        if(r*o.force)c.filter='blur('+r*3.2*o.force+'px)';
        dessiner();c.restore();
      }
    }else{
      const j=n-555,w=[128,128,49,40,32,28,27,26][j],h=[31,31,11,9,7,6,5.5,5][j];
      texte(c,fin,120-w/2,67-h/2,w,h,rose,780,-4);
    }
  }
  function signal(c,n,o){
    const [,mobile,centre]=o.tons;
    c.save();c.scale(240/218,135/122);c.translate(-11,-15);
    c.lineJoin='round';c.lineCap='round';
    const liste=signalB3[n-1];
    function arc(x,y,r,a,b,ep,col){
      c.beginPath();c.arc(x,y,r,a*Math.PI/180,b*Math.PI/180);
      c.strokeStyle=col;c.lineWidth=ep;c.stroke();
    }
    for(const [x,y,w,h] of liste){
      const u=x+w/2,v=y+h/2;
      if(n>=28&&x>=104&&y>=63&&h<=12&&w<=38&&y+h<=89&&u<133&&w>=h*.76&&w/h<4.6){
        if(w>h*1.65){
          const ep=Math.max(1.6,Math.min(.72*h,.24*w));
          const r=(w-ep)*.76;
          arc(u,y+r+ep/2,r,229,311,ep,centre);
        }else{
          c.beginPath();c.moveTo(u,y+h);c.quadraticCurveTo(x-w*.33,y+.1*h,u,y);
          c.quadraticCurveTo(x+w*1.33,y+.1*h,u,y+h);c.fillStyle=centre;c.fill();
        }
      }else if(o.decor){
        if(n>=82&&n<=103&&x>=98&&Math.max(w,h)>9){
          if(n<87){
            const a=[-48,0,22,65,91][n-82];
            arc(u-Math.sin(a*.0174533)*8,v+Math.cos(a*.0174533)*8,10,a-132,a-48,3.2,mobile);
          }else{
            const a=cle(n,[[87,-21],[90,-64],[94,-87],[98,-109],[101,-148],[102,-168],[103,-201]]);
            arc(120,76,19.7,a-25,a+25,3.1,mobile);
          }
        }else if(n>=104&&(w>20||h>16)&&y<84){
          const a=cle(n,[[104,70],[105,22],[106,-21],[108,-84],[110,-131],[114,-185],[120,-215],[134,-211],[168,-214]]);
          const b=cle(n,[[104,160],[109,104],[116,58],[125,24],[139,30],[168,28]]);
          const r=n<116?19:(w-3.3)/2.04;
          arc(120,76,r,a,b,Math.max(3.1,r*.156),mobile);
        }else if(n<28||(n>=87&&w<10&&h<10)){
          c.beginPath();c.ellipse(u,v,w/2,h/2,0,0,2*Math.PI);c.fillStyle=mobile;c.fill();
        }else cadre(c,x,y,w,h,Math.min(w,h)*(w>20?.32:.5),mobile);
      }
    }
    c.restore();
  }

  const ciel=document.createElement('canvas');
  ciel.width=112;ciel.height=199;
  function nuages(c,n,ton){
    const u=ciel.getContext('2d');u.reset();
    const g=u.createLinearGradient(0,8,0,199);
    g.addColorStop(0,ton);g.addColorStop(.42,ton);g.addColorStop(.74,ton==='#0051f7'?'#00bafd':'#8662be');g.addColorStop(1,'#c9fbfe');
    cadre(u,0,0,112,199,0,g);
    let seed=573;
    const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
    const t=(n-140)*.11;
    for(const [x,y,w,h] of [[-4,72,44,22],[113,43,37,12],[25,152,32,14],[101,191,46,22],[-15,117,46,6],[68,106,39,2]]){
      for(let i=0;i<275;i++){
        const a=(rand()-.5)*2,b=(rand()-.5)*2;
        if(a*a+b*b>1)continue;
        const dx=x+a*w+t,dy=y+b*h+Math.sin(a*3+t*.08)*h*.68-t*1.5;
        u.globalAlpha=(h<4?.025:h<13?.12:.48)*(1-a*a);
        const l=Math.ceil(rand()*6)+2;
        u.fillStyle=b<.15?'#fffefd':'#9dbbff';u.fillRect(Math.floor(dx),Math.floor(dy),l,Math.ceil(l*.6));
      }
    }
    c.save();c.imageSmoothingEnabled=false;c.drawImage(ciel,0,0,240,427);c.restore();
  }
  // Tracé en coordonnées relatives. La grande boucle du l peut pivoter sans déplacer la ligne blanche.
  const boucle=new Path2D('M26 65 C32 45 11 64 6 80 C-3 111 20 97 30 83 C40 67 46 54 38 63 Q26 78 31 90 C36 94 49 51 39 62 C28 77 34 90 53 75 C66 48 53 64 51 70 C49 78 46 96 54 85 Q69 51 61 58 C45 74 51 91 73 75 C84 61 100 -1 96 3 C88 9 68 55 72 79 Q76 103 98 77');
  function collage(c,n,o){
    const [fond,jaune,blanc]=o.tons,[ligne,mot,touche,lettres,fin]=o.mots;
    if(o.decor&&!o.alpha)nuages(c,n,fond);
    c.save();
    c.shadowBlur=4*o.force;c.shadowColor='#03174aaa';c.shadowOffsetY=4*o.force;c.shadowOffsetX=2*o.force;
    const visible=([4,6,7,8,9,9,9,9][n-140]||10)/10;
    c.save();c.beginPath();c.rect(38,121,4+131*visible,85);c.clip();
    texte(c,ligne,41,153-4*clamp((n-140)/11),131,28,blanc,433,-7);c.restore();
    if(n>=152){
      const poses=[[56,137,68,61],[48,121,88,81],[44,117,96,86],[44,111,90,95],[44,108,89,100],[44,107,88,101],[42,116,104,88],[42,120,108,86],[42,121,108,85],[44,117,100,86],[44,117,96,86],[46,120,90,82],[50,127,82,73],[58,138,64,59],[59,141,61,56]];
      const [x,y,w,h]=poses[n-152]||[58,139,64,58];
      c.save();c.translate(x,y);c.scale(w/100,h/100);
      if(mot.toLowerCase()==='cool'){
        const angle=cle(n,[[152,.08],[157,0],[159,.16],[162,.05],[165,.1]]);
        c.transform(1-angle,0,-angle,1,angle*96,0);
        c.strokeStyle=jaune;c.lineWidth=3.4;c.lineJoin='round';c.lineCap='round';c.stroke(boucle);
      }else texte(c,mot,0,16,100,82,jaune,400,-4,'KaushanScript,cursive');
      c.restore();
    }
    if(n>=159){
      const k=cle(n,[[159,1.02],[162,.89],[165,.9],[168,1]]);
      c.save();c.translate(163,191);c.rotate(-.065);c.scale(k,k);
      cadre(c,-34,-19,68,38,4,'#f4f4f5');c.shadowColor='transparent';
      c.strokeStyle='#657285';c.lineWidth=1.3;c.stroke();cadre(c,-32,-17,64,34,3,'#ecebed');
      texte(c,touche,6,3,22,10,'#848589',400,0);c.restore();
    }
    const papier=[['#c6a740','#ab2920'],['#384849','#65846d'],['#7d7799','#d1cacc'],['#c3a44b','#3b2426']];
    for(let j=0;j<4;j++){
      if(n<167+j*2)continue;
      const [x,y,w,h,r]=[[58,221,35,41,-.058],[88,225,31,44,.17],[108,223,20,52,.047],[137,221,41,37,-.043]][j];
      c.save();c.translate(x,y);c.rotate(r);
      c.fillStyle=papier[j][0];
      c.beginPath();c.moveTo(-w*.53,-h*.48);c.lineTo(w*.56,-h*.52);c.lineTo(w*.42,h*.45);c.lineTo(-w*.49,h*.52);c.closePath();c.fill();
      c.shadowColor='#24182277';c.shadowBlur=2*o.force;
      texte(c,lettres[j],-w*.45,-h*.42,w*.93,h*.83,papier[j][1],900,0,j===3?'serif':j===2?'Anton,sans-serif':font);
      c.restore();
    }
    if(n>=175){
      const m=Math.min(fin.length,Math.floor((n-174)*.72));
      texte(c,fin.slice(0,m),153,229,62*m/fin.length,22,blanc,455,-6);
    }
    c.restore();
  }
  const base=SerieB.dessiner;
  for(const p of plans){
    const [deb,fin]=p.plages[0];
    p.frames=Array.from({length:fin-deb+1},(_,i)=>i+deb);
    p.fps=p.hz[0]/p.hz[1];
  }
  SerieB.plans.unshift(...plans);
  SerieB.dessiner=(canvas,id,index,options={})=>{
    if(id>=20)return base(canvas,id,index,options);
    const p=plans.find(x=>x.id===id),n=p?.frames[index];
    if(!n||!Number.isInteger(index))throw RangeError('Image hors plage');
    const o={mots:p.mots,tons:p.tons[0],decor:true,force:1,alpha:false,...options};
    if(!Array.isArray(o.mots)||o.mots.length!==p.mots.length)throw TypeError('Champs manquants');
    o.mots=o.mots.map((s,i)=>String(s).trim().normalize('NFC').slice(0,p.max[i]));
    if(o.mots.some(t=>!t))throw TypeError('Compléter le texte');
    if(id===4){
      o.mots[3]=o.mots[3].toUpperCase();
      if(!/^\p{L}{4}$/u.test(o.mots[3]))throw TypeError('Il faut quatre lettres pour les papiers');
    }
    o.force=Math.max(0,Math.min(1.5,o.force));
    if(canvas.width!==p.w)canvas.width=p.w;
    if(canvas.height!==p.h)canvas.height=p.h;
    const c=canvas.getContext('2d');c.reset();
    if(!o.alpha)cadre(c,0,0,p.w,p.h,0,o.tons[0]);
    c.scale(p.w/240,p.w/240);
    [null,accroche,echelle,signal,collage][id](c,n,o);
    return n;
  };
})();
