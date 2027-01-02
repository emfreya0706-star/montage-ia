// Série B · Canvas 2D. Index local, image source et cadence ne sont pas interchangeables.
(() => {
  'use strict';
  const pistes=globalThis.serieBPistes, formes=globalThis.serieBFormes||{};
  const plans=[
    {id:27,nom:'Dans le sillage',w:1276,h:718,hz:[30,1],plages:[[93,129]],pose:28,
      mots:['You looked'], essais:[['Tu as vu'],['Regarde ici']],champs:['Phrase sans point'],max:[18],
      tons:[['#020104','#ff851f','#f0ecf1'],['#020a1b','#00bcff','#f4fbff'],['#110621','#d64bff','#fff6f0']],
      detail:'Le point prend de l’avance. Chaque lettre monte, dépasse sa ligne et retombe. Une onde repart du dernier caractère.',
      usage:'Pour une question ou une révélation, garde une seule ligne sur un fond sombre et laisse la droite du cadre vide.',
      variante:'Sur une image chargée, coupe la trame et limite le halo. Le point peut rester seul pour guider le regard.'},
    {id:28,nom:'Le mot miroir',w:720,h:1280,hz:[2997,100],plages:[[459,488]],pose:22,
      mots:['without a single','WORD'],essais:[['sur un seul','PLAN'],['au premier','REGARD']],champs:['Amorce','Mot fort'],max:[23,12],
      tons:[['#fafbfc','#b2181b','#242324'],['#fff3d9','#1645dc','#191929'],['#f1edf8','#cf114b','#201630']],
      detail:'La petite phrase et le mot massif partagent le même axe. Le reflet suit le pied des lettres pendant la montée et le léger recul.',
      usage:'Pour une promesse en vertical, réserve la moitié basse au mot et à sa surface réfléchissante. Trois à six lettres donnent plus de matière.',
      variante:'Sur une photo ou si les sous-titres occupent le bas, supprime le reflet. Un fond clair uni garde les deux niveaux lisibles.'},
    {id:29,nom:'Ligne en mouvement',w:1280,h:720,hz:[30,1],plages:[[118,144]],pose:13,
      mots:['IN','BLOOM'],essais:[['EN','VOGUE'],['LA','FORME']],champs:['Préfixe · 2 lettres','Titre · 3 à 7 lettres'],max:[2,7],
      tons:[['#f4eef5','#d91a2b','#000000'],['#f7efdb','#5351fb','#050321'],['#e4ffe9','#007a5c','#001c18']],
      detail:'Les lettres oscillent sur des hauteurs distinctes. Le M se décale pour libérer la place du second O. Le fond change, puis le cadrage saute.',
      usage:'Pour une marque ou une ouverture de chapitre. Sur deux aplats, une seule encre relie les plans. Prévois un mot qui reste identifiable quand les bords sortent.',
      variante:'Sur un fond fixe, désactive la bascule. Pour une lecture prolongée, tiens la ligne entière à l’image 132 avant le gros plan.'},
    {id:31,nom:'Le bloc et le curseur',w:960,h:720,hz:[24,1],plages:[[201,219],[238,252],[266,280]],pose:28,
      mots:['action.','intention.','curiosity.'],essais:[['cadrer.','écrire.','écouter.'],['l’image.','le récit.','le son.']],champs:['Appareil','Livre','Disque'],max:[12,12,12],
      tons:[['#151217','#e62f14','#fff3e9'],['#0c1226','#ff584a','#f9f3de'],['#0c221e','#fda523','#fffbdd']],
      detail:'Un pavé découvre le mot puis se contracte en un trait de 62 px de haut. Trois plans ont été rapprochés, sans les transitions entre eux.',
      usage:'Pour une liste en trois temps. Place à gauche un objet qui donne le sens du verbe. Laisse un espace entre le dernier caractère et le curseur.',
      variante:'Si le sujet occupe déjà la gauche du plan, masque les objets. Sur un portrait, garde le curseur loin du visage.'}
  ];
  for(const p of plans){
    p.frames=p.plages.flatMap(([a,b])=>Array.from({length:b-a+1},(_,i)=>a+i));
    p.fps=p.hz[0]/p.hz[1];
  }
  const clip=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
  function surface(w,h){
    const el=document.createElement('canvas');
    el.width=w;el.height=h;
    return el.getContext('2d');
  }
  const couches=new Map(), chemins=new Map();
  function tampon(n,w,h){
    const key=[n,w,h].join('/');
    if(!couches.has(key))couches.set(key,surface(w,h));
    const c=couches.get(key);
    c.reset();
    return c;
  }
  function rect(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function teinte(col,alpha){
    return col+Math.round(255*clip(alpha)).toString(16).padStart(2,'0');
  }
  function mix(a,b,t){
    const canaux=[1,3,5].map(i=>[a,b].map(v=>parseInt(v.slice(i,i+2),16)));
    return '#'+canaux.map(([u,v])=>Math.round(u+(v-u)*clip(t)).toString(16).padStart(2,'0')).join('');
  }
  function halo(c,x,y,r,stops){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    for(const [k,col] of stops)g.addColorStop(k,col);
    rect(c,g,x-r,y-r,2*r,2*r);
  }
  function coller(c,src,rayon=0,alpha=1,mode='source-over'){
    c.save();c.globalAlpha=clip(alpha);c.globalCompositeOperation=mode;
    if(rayon)c.filter='blur('+rayon+'px)';
    c.drawImage(src.canvas,0,0);
    c.restore();
  }
  // La forme locale est facultative. La version éditable s'aligne sur l'encre réelle.
  function encre(c,key,txt,font,col,[x,y,w,h],esp=0){
    if(!txt||w<=0||h<=0)return;
    c.save();c.translate(x,y);c.fillStyle=col;
    if(key && formes[key]){
      const [a,b,d]=formes[key];
      if(!chemins.has(key))chemins.set(key,new Path2D(d));
      c.scale(w/a,h/b);
      c.fill(chemins.get(key),'evenodd');
    }else{
      c.font=font;c.letterSpacing=esp+'px';c.textBaseline='alphabetic';
      const m=c.measureText(txt);
      const large=m.actualBoundingBoxLeft+m.actualBoundingBoxRight;
      const haut=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
      if(large>0 && haut>0){
        c.scale(w/large,h/haut);
        c.fillText(txt,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
      }
    }
    c.restore();
  }
  const sans='680 200px Inter, Arial, sans-serif', etroit='400 230px Anton, Impact, sans-serif';
  const large='350 200px Inter, Arial, sans-serif';
  function ligne(c,texte){
    c.font=sans;
    let x=0;
    const r=[];
    for(const t of texte){
      const m=c.measureText(t),g=x-m.actualBoundingBoxLeft;
      if(t.trim())r.push({t,x:g,w:x+m.actualBoundingBoxRight-g,h:m.actualBoundingBoxAscent+m.actualBoundingBoxDescent,d:m.actualBoundingBoxDescent});
      x+=m.width-9;
    }
    if(!r.length)return [];
    const largeur=r.at(-1).x+r.at(-1).w-r[0].x;
    const k=Math.min(895/largeur,1.04);
    return r.map(o=>({...o,x:1063-largeur*k+(o.x-r[0].x)*k,w:o.w*k}));
  }
  function lumiere(c,p,n,o){
    const [x,y,lettres]=pistes['27/'+n], [fond,accent,blanc]=o.tons;
    const a=tampon('texte',p.w,p.h), b=tampon('lueur',p.w,p.h);
    const distance=(u,v)=>Math.hypot(u-x,v-y);
    const puissance=o.force;
    if(o.decor && !o.alpha){
      for(let j=-7;j<8;j++)for(let i=-12;i<13;i++){
        const u=p.w/2+54*i*(1+.0006*(n-109))+.08*i*i;
        const v=359+j*(54+.44*i)+Math.sin(i*.34+j*.21+n*.045)*3;
        const point=Math.exp(-distance(u,v)/190);
        const vague=clip((n-112)/3)*Math.exp(-Math.abs(distance(u,v)-Math.max(0,n-114)*39)/149);
        const amp=point+vague;
        c.fillStyle=teinte(mix('#594456',blanc,.4+amp*.45),.17+amp*.43);
        c.beginPath();c.arc(u,v,2+amp*2.3,0,7);c.fill();
      }
      for(let j=0;j<19;j++){
        const u=(j*431+81-n*1.1)%p.w,v=(j*97+54+n*.36)%p.h;
        halo(c,u,v,2+j%4*4,[[0,teinte(accent,.2)],[1,teinte(accent,0)]]);
      }
    }
    const texte=o.mots[0],ref=o.original && formes.l0;
    const edit=ref?null:ligne(c,texte);
    const count=ref?9:edit.length;
    const chaud=mix(accent,'#fff8ad',.52);
    for(let j=0;j<count;j++){
      const index=ref?j:Math.round(8*j/Math.max(1,count-1));
      const boite=lettres[index];
      if(!boite)continue;
      const [u,v,w,h]=boite, base=pistes['27/128'][2][index];
      const debut=[96,97,99,100,101,102,104,106,108][index];
      const age=n-debut, feu=clip(1-(age-2)/9)*puissance;
      const col=mix(blanc,chaud,feu);
      let r=boite, t='Youlooked'[index];
      if(!ref){
        const g=edit[j], k=h/base[3], dh=g.h*.93*k;
        t=g.t;
        r=[g.x+g.w*(1-k)/2+u+w/2-base[0]-base[2]/2,428+g.d*.93+v+h-base[1]-base[3]-dh,g.w*k,dh];
      }
      a.globalAlpha=clip(.62+age*.27);
      a.filter=age<3?'blur('+[4,2.5,1][age]+'px)':'none';
      encre(a,ref?'l'+j:null,t,sans,col,r);
      if(feu>0){
        b.globalAlpha=clip(feu);
        encre(b,ref?'l'+j:null,t,sans,accent,r);
      }
    }
    if(n<114){
      const trace=tampon('trace',p.w,p.h);
      for(let i=8;i>=1;i--){
        const pos=k=>k>=93?pistes['27/'+k]:[71+(k-93)*78,422+(93-k)*28];
        const [u,v]=pos(n-i),[s,t]=pos(n-i+1);
        trace.strokeStyle=teinte(mix(accent,blanc,.44),clip((9-i)/8)*clip((114-n)/7)*puissance);
        trace.lineWidth=13-i;trace.lineCap='round';
        trace.beginPath();trace.moveTo(u,v);trace.lineTo(s,t);trace.stroke();
      }
      coller(c,trace,4,.98);
    }
    if(puissance){
      coller(c,b,74,.85,'lighter');coller(c,b,22,.6,'lighter');coller(c,b,6,.86,'lighter');
    }
    coller(c,a);
    const k=clip((n-113)/10);
    c.save();c.globalCompositeOperation='lighter';
    if(puissance>0){
      c.globalAlpha=clip(puissance);
      const rad=262-85*k;
      halo(c,x,y,rad,[[0,accent],[.17,teinte(accent,.72)],[.46,teinte(accent,.23)],[1,teinte(accent,0)]]);
      if(n>113){
        const r=18+156*(1-Math.exp(-(n-113)*.177));
        c.globalAlpha=clip((130-n)/13)*clip(puissance);
        halo(c,x,y,r+17,[[0,teinte(accent,0)],[.61,teinte(accent,0)],[.84,teinte(accent,.28)],[.89,teinte(accent,.69)],[1,teinte(accent,0)]]);
      }
    }
    c.globalAlpha=1;
    halo(c,x,y,62-31*k,[[0,'#ffffff'],[.16,blanc],[.43,teinte(mix(accent,'#fff8a0',.55),.81)],[1,teinte(accent,0)]]);
    c.restore();
  }

  let motif;
  function papier(c,p){
    if(!motif){
      const t=surface(80,80),m=t.createImageData(80,80);
      for(let y=0;y<80;y++)for(let x=0;x<80;x++){
        const i=4*(y*80+x),k=Math.PI/40;
        m.data[i+3]=18*(1+Math.cos((18*x+8*y)*k))*(1+Math.sin((8*x-18*y)*k));
      }
      t.putImageData(m,0,0);
      motif=t.canvas;
    }
    c.save();c.globalAlpha=.34;
    rect(c,c.createPattern(motif,'repeat'),0,0,p.w,p.h);c.restore();
    halo(c,360,640,765,[[0,'#00000000'],[.3,'#00000006'],[.64,'#12162224'],[1,'#10142467']]);
  }
  function miroir(c,p,n,o){
    const [x,y,w,flou]=pistes['28/'+n],[fond,rouge,noir]=o.tons;
    const a=tampon('texte',p.w,p.h),b=tampon('reflet',p.w,p.h);
    const h=w*.57, ratio=w/502,bas=y+h;
    const titre=(z,col)=>encre(z,o.original?'bas':null,o.mots[1],etroit,col,[x,y,w,h],-3);
    const ht=o.original?71:Math.min(72,42+o.mots[0].length*2);
    encre(a,o.original?'haut':null,o.mots[0],sans,noir,[x+.022*w,y-ratio*(ht+2),.955*w,ratio*ht],-9);
    titre(a,rouge);
    if(o.decor){
      b.translate(0,bas+7+bas*.98);b.scale(1,-.98);
      titre(b,noir);
      a.save();a.globalAlpha=.36;a.filter='blur(5.8px)';a.drawImage(b.canvas,0,0);a.restore();
    }
    // Intégration sur la verticale uniquement. Une copie floue isotrope effacerait les fûts.
    const r=flou*o.force*.5;
    if(r>1){
      const m=tampon('moyenne',p.w,p.h);
      const passes=Math.min(51,Math.ceil(r)*2+1);
      m.globalCompositeOperation='lighter';m.globalAlpha=1/passes;
      for(let j=0;j<passes;j++)m.drawImage(a.canvas,0,Math.round(r*(2*j/(passes-1)-1)));
      coller(c,m,.55);
    }else coller(c,a);
    if(o.decor && !o.alpha)papier(c,p);
  }
  function ligneMobile(c,p,n,o){
    const [papier,rouge,noir]=o.tons, lettres=[...o.mots.join('')];
    if(n<130 && o.decor && !o.alpha)rect(c,noir,0,0,p.w,p.h);
    const poses=pistes['29/'+n];
    if(o.original){
      for(const [j,r] of Object.entries(poses))encre(c,'f'+j,lettres[j],large,rouge,r);
      return;
    }
    // Remapper les colonnes des deux groupes. Les formes suivent leur propre chasse.
    c.font=large;
    const sortie=n>=133;
    for(const groupe of (sortie?[1]:[0,1])){
      const mot=[...o.mots[groupe]];
      const mesures=mot.map(t=>Math.max(13,c.measureText(t).width));
      const depart=groupe?(sortie?poses[2][0]:364):90;
      const longueur=groupe?(sortie?1288:826):189;
      const pas=longueur/mesures.reduce((a,b)=>a+b,0);
      let x=depart;
      mot.forEach((t,j)=>{
        const i=groupe?2+Math.round(4*j/(mot.length-1)):j;
        const r=poses[i],l=mesures[j]*pas;
        if(r){
          const saut=i===6&&n<124&&mot.length===5?mesures[j-1]*pas:0;
          const h=sortie?214:138;
          encre(c,null,t,large,rouge,[x-saut,r[1]+(r[3]-h)/2,l*.91,h]);
        }
        x+=l;
      });
    }
  }
  function objet(c,j,i,accent){
    const t=tampon('objet',160,160);
    t.translate(80,80);
    function poly(col,points){
      t.fillStyle=col;t.beginPath();
      for(const [u,v] of points)t.lineTo(u,v);
      t.closePath();t.fill();
    }
    const cercle=(x,y,r,col)=>{
      t.beginPath();t.arc(x,y,r,0,Math.PI*2);t.fillStyle=col;t.fill();
    };
    let x,y,k=1,l=1,angle=0;
    if(j===0){
      x=[487,410,367,351,346,343,341,340][Math.min(i,7)]-Math.max(0,i-15)**3*4;
      y=369;angle=-.21;
      if(i>7){k=i<14?.98:2.38;l=i<14?2.38:.95}
      const metal=t.createLinearGradient(-28,0,28,0);
      ['#38343e','#b0aeb8','#74717b','#d4d0da','#504f55'].forEach((v,q)=>metal.addColorStop(q*.25,v));
      rect(t,metal,-27,-17,54,34);
      rect(t,'#221f27',-27,-8,54,23);rect(t,'#343039',-19,-8,44,22);
      rect(t,metal,-23,-19,8,2);rect(t,'#110f19',14,-15,10,6);
      rect(t,'#aaa6af',16,-13,4,2);cercle(-10,-12,2,'#72202b');
      [metal,'#2f2932','#aca5b0','#100f17','#383139','#17131b'].forEach((v,q)=>cercle(3,3,[14,13,12,11,6,4][q],v));
      rect(t,'#b7b5c6',1,0,3,1);
      t.fillStyle=accent;t.fill(new Path2D('M13 -48 Q12 -20 40 -20 Q13 -20 13 8 Q13 -20 -15 -20 Q13 -20 13 -48'));
    }else if(j===1){
      x=274+67*Math.exp(-i*.36);y=364;angle=-.20;
      c.fillStyle=accent;c.beginPath();
      c.moveTo(-40,710-i*18);c.lineTo(65,512-i*7);c.lineTo(280,392);
      if(i>=5){c.lineTo(294,209);c.lineTo(i<10?386:873,i<10?162:-185);c.lineTo(i<10?467:1133,i<10?266:-50)}
      c.lineTo(322,382);c.lineTo(83,538-i*8);c.closePath();c.fill();
      poly('#841f26',[[-36,-12],[1,-24],[37,-7],[37,9],[1,24],[-36,7]]);
      poly('#a22a30',[[-36,-12],[1,-24],[37,-7],[1,8]]);
      poly('#a5a166',[[-21,-11],[-3,-17],[9,-12],[-9,-5]]);
      poly('#f4e3ca',[[5,8],[36,-5],[36,7],[5,20]]);
      rect(t,'#b07a48',-6,5,7,15);rect(t,'#be317e',13,9,6,2);rect(t,'#d6cc54',30,1,7,3);
    }else{
      x=276+72*Math.exp(-i*.35);y=364;angle=i*.27;
      cercle(0,0,28,'#242733');
      for(let h=0;h<2;h++){
        t.rotate(Math.PI);
        t.beginPath();t.moveTo(0,0);t.arc(0,0,27,.14,.9);t.fillStyle='#585365';t.fill();
        t.beginPath();t.moveTo(0,0);t.arc(0,0,27,.22,.8);t.fillStyle='#888298';t.fill();
      }
      cercle(0,0,11,'#161421');cercle(0,0,9,mix(accent,'#e75472',.6));cercle(0,0,1.6,'#fff0e3');
    }
    c.save();c.translate(x,y);c.rotate(angle);c.scale(k,l);c.imageSmoothingEnabled=false;
    c.drawImage(t.canvas,-360,-360,720,720);c.restore();
  }
  function curseur(c,p,n,o){
    const j=n<220?0:n<253?1:2;
    const debut=p.plages[j][0],i=n-debut;
    const [x,w,gauche]=pistes['31/'+n];
    const a=tampon('texte',p.w,p.h),[fond,accent,creme]=o.tons;
    if(o.decor){
      const b=tampon('accessoire',p.w,p.h);
      objet(b,j,i,accent);
      coller(c,b,i<3?2.1:.86);
    }
    const texte=o.mots[j],lm=[176,236,224][j],hm=[47,46,57][j];
    a.save();a.beginPath();a.rect(0,0,x,720);a.clip();
    encre(a,o.original?'m'+j:null,texte,'760 185px Inter, Arial, sans-serif',creme,[gauche,329,lm,hm],-8);
    a.restore();
    rect(a,'#efeaf0',x,327,w,62);
    if(o.force)coller(c,a,5,.29*o.force,'lighter');
    coller(c,a,([2.5,1.6,1.4,1.2,.9,.65][i]||.52)*o.force);
    if(o.decor&&!o.alpha)halo(c,544,341,704,[[0,'#00000000'],[1,'#0503074c']]);
  }
  function dessiner(canvas,id,index,options={}){
    const p=plans.find(a=>a.id===id);
    if(!p||!Number.isInteger(index)||!p.frames[index])throw RangeError('Plan ou image hors plage');
    if(canvas.width!==p.w)canvas.width=p.w;
    if(canvas.height!==p.h)canvas.height=p.h;
    const c=canvas.getContext('2d');c.reset();
    const o={mots:p.mots,tons:p.tons[0],force:1,alpha:false,decor:true,...options};
    if(!Array.isArray(o.mots)||o.mots.length!==p.mots.length)throw TypeError('Nombre de champs incorrect');
    o.mots=o.mots.map((s,j)=>String(s).normalize('NFC').trim().slice(0,p.max[j]));
    if(o.mots.some(s=>!s))throw TypeError('Compléter le texte');
    if(id===28)o.mots[1]=o.mots[1].toUpperCase();
    if(id===29){
      o.mots=o.mots.map(t=>t.toUpperCase());
      if(!/^\p{L}{2}$/u.test(o.mots[0])||!/^\p{L}{3,7}$/u.test(o.mots[1]))throw TypeError('Préfixe de 2 lettres et titre de 3 à 7 lettres');
    }
    o.original=o.mots.every((t,j)=>t===p.mots[j]);
    o.force=clip(o.force,0,1.5);
    if(!o.alpha)rect(c,o.tons[0],0,0,p.w,p.h);
    ({27:lumiere,28:miroir,29:ligneMobile,31:curseur})[id](c,p,p.frames[index],o);
    return p.frames[index];
  }
  globalThis.SerieB={plans,dessiner,contours:!!formes.l0};
})();
