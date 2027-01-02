// Les positions sont exprimées en pixels sur un canevas de 720 × 1280.
// Importer v32-couleurs, v32-fiches et v32-lettres avant ce fichier.
globalThis.V32 ??= {};
(() => {
  const trouver=id=>V32.fiches.find(f=>f.id===id);
  function creer(id,options={}){
    const f=trouver(id);
    if(!f)throw Error('Identifiant V32 inconnu');
    const {fond,texte,accent,plaque}=V32.palettes[f.palette];
    return verifier({version:'V32.1',id,textes:[...f.exemple],police:f.lettres,
      encres:f.exemple.map(()=>null),x:0,y:0,taille:1,vitesse:1,fixe:false,transparent:false,grain:true,
      ...options,couleurs:{fond,texte,accent,plaque,...options.couleurs}});
  }
  function verifier(a) {
    const f=trouver(a?.id);
    if(!f || a.version!=='V32.1'||!V32.polices.includes(a.police))throw Error('Version, plan ou police inconnue');
    if(!Array.isArray(a.textes)||a.textes.length!==f.exemple.length ||
      a.textes.some(t=>typeof t!=='string'||t.length>80))throw Error('Nombre ou longueur des textes incorrects');
    for(const [k,min,max] of [['x',-360,360],['y',-640,640],['taille',.2,1.6],['vitesse',.25,2]])
      if(!Number.isFinite(a[k])||a[k]<min||a[k]>max)throw Error('Réglage hors plage : '+k);
    for(const k of ['fixe','transparent','grain'])if(typeof a[k]!=='boolean')throw Error('Interrupteur incorrect');
    for(const k of ['texte','accent','fond','plaque'])if(!/^#[0-9a-f]{6}$/i.test(a.couleurs?.[k]))throw Error('Couleur non valide');
    if(!Array.isArray(a.encres)||a.encres.length!==a.textes.length||
        a.encres.some(c=>c!==null&&!/^#[0-9a-f]{6}$/i.test(c)))throw Error('Encre de ligne incorrecte');
    const [u,v]=a.textes;
    if(a.id==='cartes' && (!/^\d{1,6}$/.test(u)||!/^\d{1,6}$/.test(v)||u.length!==v.length))
      throw Error('Deux nombres de même longueur, de 1 à 6 chiffres.');
    if(a.id==='collage' && (!/^\d{3}$/.test(u)||!/^\d{2}$/.test(v)))throw Error('Base de 3 chiffres et ajout de 2 chiffres.');
    return a;
  }
  const durée=a=>{const f=trouver(a.id);return Math.ceil((1+f.fin-f.debut)/a.vitesse)};
  function indice(a,i) {
    const f=trouver(a.id);
    return a.fixe?f.pose:Math.max(f.debut,Math.min(f.fin,f.debut+Math.floor(i*a.vitesse)));
  }
  // Une mesure par chiffre blanc visible, position et taille, sans image d'origine.
  const cases=[
    [[194,663,91,123]],
    [[173,621,102,139]],
    [[162,601,108,147],[304,667,109,147]],
    [[153,585,112,155],[301,618,114,155]],
    [[145,573,117,160],[299,596,118,161],[455,669,118,159]],
    [[138,564,121,165],[297,581,122,166],[459,617,121,165]],
    [[132,557,124,170],[296,570,124,170],[462,595,124,169]],
    [[126,551,127,174],[294,560,127,175],[464,579,127,174]],
    [[121,546,130,178],[292,553,131,178],[466,566,129,178]],
    [[117,543,132,181],[291,547,133,181],[468,557,132,181]],
    [[114,541,134,184],[291,543,135,184],[470,550,134,184]],
    [[110,540,136,186],[289,539,137,187],[471,544,136,186]],
    [[107,539,137,188],[288,536,139,189],[472,540,137,189]],
    [[105,538,139,190],[288,532,140,190],[474,538,138,190]],
    [[104,537,139,191],[288,526,140,192],[475,537,139,191]],
    [[103,537,140,191],[288,518,140,193],[475,537,140,192]],
    [[103,537,139,192],[287,508,141,193],[475,537,139,192]],
    [[103,537,139,191],[287,495,141,192],[475,537,139,191]],
    [[105,538,138,190],[288,477,139,191],[474,538,138,190]],
    [[108,539,136,188],[288,450,139,189],[472,539,137,188]],
    [[113,541,134,184],[290,385,136,184],[470,541,135,184]],
    [[123,545,129,177],[293,638,131,177],[467,545,129,177]],
    [[134,549,123,169],[296,596,124,169],[461,549,123,169]],
    [[141,552,119,163],[298,581,120,164],[458,552,119,163]],
    [[145,554,117,160],[300,572,117,160],[456,554,117,160]],
    [[148,555,115,158],[300,566,116,158],[455,555,115,158]],
    [[150,556,114,156],[300,561,115,157],[453,556,114,156]],
    [[151,556,113,155],[301,557,114,156],[453,556,113,155]],
    [[152,556,113,154],[301,555,113,154],[452,555,112,155]],
    [[153,554,111,154],[300,551,113,154],[450,554,112,154]],
    [[153,551,111,153],[300,548,112,153],[449,551,112,153]],
    [[152,547,111,152],[299,543,111,153],[447,547,112,152]],
    [[150,541,110,151],[296,537,112,152],[444,541,111,152]],
    [[147,531,110,152],[293,527,111,152],[441,531,111,152]],
    [[143,517,110,151],[288,513,111,151],[436,517,111,151]],
    [[135,492,110,151],[280,488,111,151],[427,492,111,151]],
    [[120,447,109,150],[264,443,111,150],[412,446,110,151]],
    [[103,396,109,150],[247,392,110,150],[394,396,110,150]],
    [[92,365,109,149],[236,361,110,149],[383,364,110,150]],
    [[85,344,109,149],[229,340,110,149],[375,344,110,149]],
    [[80,329,109,149],[223,325,110,148],[370,328,110,149]],
    [[76,318,109,148],[220,313,109,149],[366,317,110,148]],
    [[74,309,109,148],[217,304,110,149],[363,308,110,148]],
    [[71,302,109,148],[214,297,110,148],[361,301,109,148]],
    [[69,296,109,148],[212,291,110,148],[358,294,110,148]],
    [[67,290,109,148],[211,286,109,147],[357,289,110,148]],
    [[66,287,109,148],[210,282,109,148],[356,285,110,148]],
    [[65,284,109,147],[209,279,109,147],[355,282,109,148]],
    [[64,280,109,148],[207,275,110,148],[353,279,110,148]],
    [[63,277,109,148],[206,272,110,148],[352,276,110,147]],
    [[62,273,109,148],[205,269,110,147],[351,272,110,148]],
    [[62,269,109,148],[205,264,109,148],[351,268,109,147]],
    [[62,264,109,147],[205,259,110,147],[351,262,110,148]],
    [[62,257,109,147],[205,252,109,147],[351,255,109,148]],
    [[62,248,109,147],[204,243,110,147],[350,246,110,147]],
    [[61,236,109,146],[204,231,110,146],[350,234,110,147]],
    [[61,219,109,146],[204,214,109,146],[350,217,109,146]],
    [[62,194,108,146],[204,189,109,145],[350,192,109,146]],
    [[63,133,108,143],[205,127,109,144],[350,130,109,144]]
  ];
  const chiffres={
    2:'M0 0H100V10H110V80H100V90H31V119H110V150H0V70H10V60H79V31H0Z',
    0:'M10 0H100V10H110V140H100V150H10V140H0V10H10Z M32 32H78V118H32Z',
    3:'M0 0H100V10H110V69H100V79H110V140H100V150H0V119H78V91H29V59H78V31H0Z'
  };
  let grain;
  function texture(c) {
    if(!grain){
      grain=document.createElement('canvas');
      grain.width=grain.height=128;
      const g=grain.getContext('2d'), im=g.createImageData(128,128);
      let r=32;
      for(let i=0;i<im.data.length;i+=4){
        r=(Math.imul(r,1664525)+1013904223)>>>0;
        const v=r>>>31?255:0;
        im.data.set([v,v,v,(r>>>24)%16],i);
      }
      g.putImageData(im,0,0);
    }
    c.save(); c.globalCompositeOperation='source-atop';
    c.fillStyle=c.createPattern(grain,'repeat'); c.fillRect(0,0,720,1280); c.restore();
  }
  function dessiner(canvas,config,i) {
    const a=verifier(config), f=trouver(a.id);
    if(!Number.isFinite(i))throw Error('Image invalide');
    const n=indice(a,i), mots=a.textes, {fond,texte:T,accent:A,plaque:P}=a.couleurs;
    const c=canvas.getContext('2d');
    c.save();c.setTransform(canvas.width/720,0,0,canvas.height/1280,0,0);
    c.clearRect(0,0,720,1280);
    const phase=(d,vals)=>vals[Math.min(vals.length-1,Math.max(0,n-d))];
    function groupe(x,y,s,r,fn){
      c.save();c.translate(x,y);c.rotate(r*Math.PI/180);c.scale(s,s);fn();c.restore();
    }
    function ombre(flou,dx=1,dy=3,couleur='#0009'){
      Object.assign(c,{shadowBlur:flou,shadowOffsetX:dx,shadowOffsetY:dy,shadowColor:couleur});
    }
    function plaque(x,y,w,h,encre,b=0,trait='#130e0e',rayon=0){
      c.fillStyle=encre;c.beginPath();c.roundRect(x,y,w,h,rayon);c.fill();
      if(b){c.strokeStyle=trait;c.lineWidth=b;c.stroke()}
    }
    function mot(j,x,y,w,h,encre=T,b=0,trait=P,police=a.police,alpha=1){
      const txt=typeof j==='number'?mots[j]:j;
      if(!txt.trim())return;
      if(typeof j==='number' && a.encres[j])encre=a.encres[j];
      c.save(); c.globalAlpha*=Math.min(1,Math.max(0,alpha));
      V32.ligne(c,txt,police,x,y,w,h,encre,b,trait);
      c.restore();
    }
    // Répartir les mots d'une même ligne selon le texte saisi.
    function ranger(blocs,indices,espace){
      const debut=blocs[indices[0]][0], dernier=blocs[indices.at(-1)];
      const total=dernier[0]+dernier[2]-debut;
      const poids=indices.map(j=>V32.lettres(mots[j].trim()).reduce((l,g)=>l+(/[Iil.’']/u.test(g)?.55:1),0));
      const somme=poids.reduce((x,y)=>x+y,0)||1;
      const disponible=total-espace*Math.max(0,poids.filter(Boolean).length-1);
      const largeur=Math.min(disponible,somme*blocs[indices[0]][3]*1.12);
      let x=debut+(disponible-largeur)/2;
      indices.forEach((j,k)=>{
        const w=largeur*poids[k]/somme;
        blocs[j][0]=x;blocs[j][2]=w;
        if(w)x+=w+espace;
      });
    }
    function revele(j,d,x,y,w,h,intervalle=1,encre=T,police=a.police){
      if(n<d)return;
      const suite=V32.lettres(mots[j]);
      if(!suite.length)return;
      const nb=Math.min(suite.length,Math.ceil((n-d+1)/intervalle));
      if(!nb)return;
      const part=nb/suite.length;
      mot(suite.slice(0,nb).join(''),x,y,w*part,h,a.encres[j]||encre,0,P,police);
    }
    function entre(j,d,x,y,w,h,encre=T,b=2){
      if(n<d)return;
      mot(j,x,y+phase(d,[40,24,14,8,4,2,0]),w,h,encre,b,P,a.police,phase(d,[.24,.57,.81,.94,1]));
    }
    function compteurs(){
      const [avant,apres,unite,label]=mots,nb=avant.length;
      const r=cases[n-472];
      const [x,y,w,h]=r[0], espace=1.34*w;
      const z=Math.min(1,590/(nb*espace));
      const centre=Math.max(nb*espace*z/2+15,x+w/2+espace);
      for(let j=0;j<nb;j++){
        const d=472+Math.round(j*4/Math.max(1,nb-1));
        if(n<d)continue;
        const changement=avant[j]!==apres[j];
        const ajusté=nb===3 && (j===1?changement:!changement);
        const offset=changement && n>=484?r[1][1]-y:j===0?0:phase(d,[94,44,22,10,4,0]);
        const [xx,yy,l,ha]=ajusté?r[j]:[centre+((j-(nb-1)/2)*espace-w/2)*z,y+offset+(1-z)*h/2,w*z,h*z];
        const signe=(n<493?avant:apres)[j];
        const encre=a.encres[n<493?0:1]||T;
        groupe(xx,yy,l/110,0,()=>{
          c.scale(1,(ha/150)/(l/110));
          c.save();ombre(3,0,1);plaque(-12,-13,134,176,A,5,P);c.restore();
          if(chiffres[signe] && a.police==='Pixel'){
            const p=new Path2D(chiffres[signe]);
            c.strokeStyle=P;c.lineWidth=7.2;c.stroke(p);c.fillStyle=encre;c.fill(p,'evenodd');
          }else mot(signe,0,0,110,150,encre,3.6,P);
        });
      }
      const largeur=nb===3 && r[2]?r[2][0]+r[2][2]-x+26:nb*espace*z;
      if(n>=498 && unite){
        const part=phase(498,[.142,.418,.576,.873,1]);
        const graphemes=V32.lettres(unite);
        const nbVu=Math.max(1,Math.round(graphemes.length*part));
        const gauche=nb===3?x-12:centre-largeur/2;
        mot(graphemes.slice(0,nbVu).join(''),gauche,y+h+Math.round(w*.276),
            largeur*nbVu/graphemes.length,w*.607,a.encres[2]||T,1.8,P,'Sans');
      }
      if(n>=508 && label.trim()){
        const haut=phase(508,[1237,1057,955,895,854,823,799,781,764,750,738,728,720,712,706,699,691,682,672,659,642,615,550]);
        groupe(365+Math.min(21,n-508),haut,1,Math.min(24,6+(n-508)*1.9),()=>{
          c.save();ombre(22,9,13);plaque(-222,-133,444,266,P);c.restore();
          for(const y of [-92,47])plaque(-222,y,444,45,A);
          mot(3,-156,-75,312,150,T,2,P,'Masse');
        });
      }
    }
    function composer(){
      switch(f.id){
        case 'impact':{
          const y=phase(531,[747,686,662,646,634,625,618,608,596,566,538,526,518,512,
            506,502,498,492,482,456,430,420,416,412,410,410,408,408]);
          ombre(7,4,5,P+'90');
          mot(0,108,y,504,99);
          if(n>=540)mot(1,86,y+124,548,146);
          if(n>=550)mot(2,105,phase(550,[832,772,750,736,727,720,716,712,710]),510,148);
          break;
        }
        case 'cassure':
        case 'filet':{
          function fragment(j,d,x,w,positions,h,couleur=T){
            if(n>=d)mot(j,x,phase(d,positions),w,h,couleur,4,P,a.police,phase(d,[.46,.79,.94,1]));
          }
          if(f.id==='cassure'){
            fragment(0,434,101,215,[588,577,571,567,564,563,562,561,560,558,555,551,544,536,523,488],66);
            fragment(1,437,343,276,[587,576,570,566,563,561,558,555,551,544,536,523,488],66);
            fragment(2,440,188,366,[676,666,660,654,648,644,636,628,614,580],66,A);
          }else{
            fragment(0,450,163,213,[696,638,613,597,585,576,570,566,563,561],66);
            fragment(1,452,403,153,[630,607,592,581,573,568,564,562,561],66);
            fragment(2,454,137,467,[704,678,669,660,654,650,648,647,646,646,645],96);
            if(n>=460)plaque(126,754,phase(460,[28,68,242,412,452,470,480,482]),6,A,2,P);
          }
          break;
        }
        case 'cartes':compteurs();break;
        case 'dates':{
          const s=phase(397,[1,1.004,1.011,1.023,1.039,1.059,1.084,1.135,1.27]);
          groupe(357,641,s,0,()=>{
            const y=phase(362,[807,742,716,698,686,677,670,666,663,661,660,660,660,660,659,657,656,653,648,640,627,588,550,537,530,526,522,520,518,517,516]);
            mot(0,-193,y-641,117,97);
            function date(j,x,haut){
              plaque(x-357,haut-641,296,148,P,3,'#12210f');
              mot(j,x-331,haut-618,244,101,A);
            }
            if(n>=364)date(1,298,phase(364,[776,710,684,667,654,646,639,634,631,630,629,629,628,626,624,621,616,608,596,557,518,506,498,494,490,488,486,485,484]));
            if(n>=383)mot(2,-279,phase(383,[858,776,743,722,707,694,686,679,676,675,674])-641,249,101);
            if(n>=385)date(3,345,phase(385,[766,720,701,688,680,673,668,666,664,662]));
          });
          break;
        }
        case 'indice':{
          const x=phase(220,[-9,0,4,5,5,5,3,2,1,0]);
          ombre(3,1,3);
          revele(0,220,219+x,390,287,96,Math.min(2,5/V32.lettres(mots[0]).length));
          revele(1,225,158+x,516,410,156,Math.min(2,5/V32.lettres(mots[1]).length));
          break;
        }
        case 'hausse':{
          const dx=phase(269,[-4,-6,-8,-10,-12,-15,-19,-24,-34,-48,-78,-156]);
          for(const [j,d,x,w] of [[0,248,110,308],[1,250,468,140]]){
            if(n<d)continue;
            c.save();if(n<d+2)c.filter='blur('+(n===d?4:1)+'px)';
            mot(j,x+dx-4,430,w,70,'#dd7329',4,P);
            mot(j,x+dx+4,432,w,70,'#1663c1');mot(j,x+dx,431,w,70);c.restore();
          }
          const left=phase(260,[170,170,170,170,170,170,168,164,154,112,72,60,54,48,42,34,24,8,-14,-44,-124]);
          ombre(4,1,4);revele(2,260,left,535,360,207,Math.min(1,8/V32.lettres(mots[2]).length),A);
          if(n>=269)mot(3,phase(269,[606,492,454,434,420,412,404,392,378,356,324,244]),535,274,211,A,4);
          break;
        }
        case 'collage':{
          const y=phase(18,[1082,1030,1013,993,980,970,960,954,950,946,941,937,933,920,906,890,882,878,875,873,871])+Math.min(49,Math.max(0,n-43)*3.6);
          groupe(388,y,1,-1.7,()=>{
            c.save();ombre(20,13,17);plaque(-182,-86,364,172,T);c.restore();
            mot(0,-156,-61,316,121,P);
          });
          if(n>=32)groupe(453,y+phase(32,[130,72,48,34,27,22,19,16,13,12,10]),1,8.9,()=>{
            c.save();ombre(19,0,10);plaque(-115,-77,230,154,A);c.restore();mot(1,-94,-59,188,118,T);
          });
          ombre(11,3,7);revele(2,48,100,267,520,130,10/Math.max(1,V32.lettres(mots[2]).length),'#ddbe09','Manuscrite');
          break;
        }
        case 'bloc':{
          const s=.87+Math.pow((n-87)/49,1.8)*.29;
          ombre(4,2,3);
          groupe(360,502-(n-87),s,0,()=>{
            const rangees=[[-197,0,235,63],[59,0,166,63],[-158,88,322],[-211,176,429],[-42,264,117],[-158,352,359]];
            ranger(rangees,[0,1],18);
            rangees.forEach(([x,y,w],j)=>{
              const d=f.arrivees[j];
              if(n>=d)mot(j,x,y+phase(d,[9,3,0]),w,63);
            });
          });
          break;
        }
        case 'cascade':
        case 'prix':
        case 'vente':{
          const vente=f.id==='vente', prix=f.id==='prix';
          const blocs=vente?[[147,610,186,59],[364,611,211,57],[110,683,503,85]]:
            prix?[[140,760,185,66],[360,760,212,66],[164,840,382,66],[153,918,135,66],[324,918,260,66]]:
            [[40,830,174,65],[242,830,114,65],[386,830,88,65],[504,830,181,65],[73,903,465,65],[568,903,82,65]];
          ranger(blocs,prix||vente?[0,1]:[0,1,2,3],vente?31:20);
          if(!vente)ranger(blocs,prix?[3,4]:[4,5],20);
          const s=vente?1+Math.abs(202-n)*.008:prix?1:1+Math.pow(Math.abs(n-153)/38,2);
          groupe(360,760+(prix?phase(577,[2,9,19,53]):0),s,0,()=>{
            ombre(vente?1:6,vente?8:3,vente?9:7);
            if(vente && n===209)c.globalAlpha=.16;
            blocs.forEach(([x,y,w,h],j)=>{
              if(!vente)entre(j,f.arrivees[j],x-360,y-760,w,h,T,3);
              else if(n>=f.arrivees[j])mot(j,x-360,y-760,w,h,T,1.3);
            });
          });
          break;
        }
        case 'compte':{
          if(n<176){
            const j=Math.floor((n-164)/4), t=[T,A,P][j];
            if(!a.transparent)plaque(0,0,720,1280,[A,'#383735',T][j]);
            groupe(360,630,phase(164,[.83,.92,.98,1,1.04,1.075,1.095,1.11,1.112,1.124,1.13,1.14]),0,()=>{
              mot(j,-83,-240,166,60,t);
              for(const x of [-276,105])plaque(x,-212,170,11,t);
              mot(String(j+1),-108,-100,216,280,t);
              for(let k=0;k<6;k++)plaque(-288+k%2*68,-61+Math.floor(k/2)*67,58,58,k<=j?t:'#0003');
            });
          }else groupe(360,640,phase(176,[1.18,1.043,1.01,1,1,1,1,1,.98,.97,.95,.93,.91,.86,.807]),0,()=>{
            groupe(194,31,1,10,()=>mot('2',-77,-86,154,173,'#bcbabc'));
            groupe(-180,9,1,-8,()=>mot('1',-73,-108,146,216,T));
            mot('3',-103,-138,236,279,A);mot(3,-220,172,465,49,T);
          });
          break;
        }
        case 'tampon':{
          groupe(350,n<339?722:phase(339,[1172,1150,1120,1112,1102])-Math.max(0,n-356)*17,n<339?1:1.4,0,()=>{
            ombre(10);plaque(-121,-51,242,102,P,6);mot(0,-98,-29,196,59,A,2,'#611806');
          });
          ombre(6);
          const reponse=[[24,598,290,44],[338,598,143,44],[507,598,171,44],[154,648,148,44],[327,648,240,44]];
          const lignes=[null,...reponse];
          ranger(lignes,[1,2,3],20);ranger(lignes,[4,5],19);
          reponse.forEach(([x,y,w],j)=>{
            const d=f.arrivees[j+1];if(n>=d)mot(j+1,x,y,w,44,T,1,'#2e2220',a.police,phase(d,[.34,.7,.96,1]));
          });
          break;
        }
        case 'cadres':{
          if(n<419){
            entre(0,408,136,998,103,55,A,0);
            entre(1,410,263,998,321,55,A,0);
          }
          function etiquette(j,d,x,w,h,points,b){
            if(n<d)return;
            const y=phase(d,points);
            c.save();ombre(8,4,5);plaque(x-b,y-b,w+b*2,h+b*2,P);c.restore();
            mot(j,x,y,w,h,T,2,'#0c0b0c');
          }
          etiquette(2,416,77,173,59,[660,598,568,543,531,522,514,509,506,504,502,501,500],13);
          etiquette(3,419,312,264,59,[608,565,543,530,520,514,508,505,503,501,500],13);
          etiquette(4,423,225,245,146,[740,675,645,633,626,622,618,615,613],20);
          break;
        }
        case 'vague':{
          const suite=V32.lettres(mots[0]);
          const w=554/Math.max(1,suite.length);
          suite.forEach((l,j)=>{
            const t=(n-582)-j*2.5/suite.length;
            if(t<-.4)return;
            const y=596+Math.round(11*Math.sin((t-2)*1.7)*Math.exp(-Math.max(0,t-2)*.46));
            mot(l,84+j*w,y,w*.91,88,a.encres[0]||A,3,P,a.police,.23+t*.69);
          });
          break;
        }
        case 'carnet':
          groupe(360,640,1-Math.min(.2,Math.max(0,n-613)*.012),0,()=>{
            [180,203,452,85].forEach((w,j)=>{
              const d=f.arrivees[j];
              const intervalle=[2,2,5,1][j]/Math.max(1,V32.lettres(mots[j]).length);
              revele(j,d,-w/2,-185+j*92,w,82,intervalle);
            });
          });
          break;
        case 'carton':{
          const y=phase(640,[663,613,591,576,564,554,546,540,536,531,526,523,520,518,516,514,513,512,511,510,510,508,506,504,500,487]);
          const w=phase(640,[594,564,548,540,532,528,523,520,516,515,512,512,510,509,508,508,508,508,509,512,516,520,528,538,555,600]);
          groupe(360,y,w/508,0,()=>{
            c.save();ombre(17,0,8);plaque(-254,0,508,298,A,7,P);c.restore();
            [[-198,42,88,45],[-95,42,170,45],[90,42,85,45],[-196,94,361,81],[-220,183,444,80]].forEach(([x,y,w,h],j)=>{
              const d=f.arrivees[j+1];
              if(n>=d)mot(j,x,y,w,h,T,2.7,P,a.police,phase(d,[.18,.66,.94,1]));
            });
          });
          break;
        }
        case 'fin':{
          const s=Math.max(.68,Math.min(1,.84+(n-666)*.033,1-(n-687)*.024));
          groupe(360,640,s,0,()=>{
            c.globalAlpha=Math.min(1,.5+(n-666)*.08,Math.max(0,(729-n)/12));
            mot(0,-250,-42,499,85,A,2,P);
            const blocs=[null,[-245,80,321,49],[102,80,142,49]];
            ranger(blocs,[1,2],20);
            entre(1,678,...blocs[1],T,0);entre(2,684,...blocs[2],T,0);
          });
          revele(3,695,135,1024,450,40,10/Math.max(1,V32.lettres(mots[3]).length),T);
          entre(4,720,180,532,360,51,P,2);entre(5,725,87,606,546,55,P,2);
          break;
        }
        case 'legende':{
          const w=Math.min(570,Math.max(120,V32.lettres(mots[0]).length*20));
          plaque(348-w/2,939,w+24,63,P+'a0',0,P,6);
          mot(0,360-w/2,951,w,38);
          break;
        }
      }
    }
    c.save();
    c.translate(360+a.x,640+a.y);c.scale(a.taille,a.taille);c.translate(-360,-640);
    composer();
    c.restore();
    if(a.grain)texture(c);
    if(!a.transparent){c.globalCompositeOperation='destination-over';plaque(0,0,720,1280,fond)}
    c.restore();
    return n;
  }
  Object.assign(V32,{trouver,creer,verifier,duree:durée,indice,dessiner});
})();
