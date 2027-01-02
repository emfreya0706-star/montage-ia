// Deux alphabets d’adaptation dessinés en unités relatives, sans fichier de police.
globalThis.V32 ??= {};
(() => {
  // Dessin massif sur 60 unités. Les jours internes restent étroits, comme sur le carton rouge.
  const noir={
    A:'M0 60L10 0H50L60 60H34L33 51H27L26 60Z M28 38H32L30 13Z',
    B:'M0 0H36Q59 0 59 16Q59 26 51 29Q60 32 60 44Q60 60 36 60H0Z M27 13V24Q34 24 34 18Q34 13 27 13Z M27 36V47Q34 47 34 42Q34 36 27 36Z',
    C:'M60 28H32V19H28V41H32V32H60Q60 60 30 60Q0 60 0 30Q0 0 30 0Q60 0 60 28Z',
    D:'M0 0H31Q60 0 60 30Q60 60 31 60H0Z M27 16V44Q33 44 33 30Q33 16 27 16Z',
    E:'M0 0H60V18H31V21H56V39H31V42H60V60H0Z',
    F:'M0 0H60V19H31V22H56V41H31V60H0Z',
    G:'M60 24H32V18H28V42H32V38H30V27H60V60H44L42 55Q37 60 26 60Q0 60 0 30Q0 0 30 0Q60 0 60 24Z',
    H:'M0 0H28V20H32V0H60V60H32V39H28V60H0Z',
    I:'M0 0H60V60H0Z',
    J:'M25 0H60V36Q60 60 30 60Q0 60 0 36V28H21V42H25Z',
    K:'M0 0H26V19L32 0H60L48 27L60 60H32L26 40V60H0Z',
    L:'M0 0H34V38H60V60H0Z',
    M:'M0 0H24L30 21L36 0H60V60H39V34L35 60H25L21 34V60H0Z',
    N:'M0 0H27L35 20V0H60V60H33L25 40V60H0Z',
    O:'M30 0Q60 0 60 30Q60 60 30 60Q0 60 0 30Q0 0 30 0Z M28 19H32V41H28Z',
    P:'M0 0H32Q60 0 60 22Q60 45 32 45H28V60H0Z M27 14V29Q34 29 34 22Q34 14 27 14Z',
    Q:'M30 0Q60 0 60 30Q60 45 52 52L60 60H37L35 59Q0 64 0 30Q0 0 30 0Z M28 17V37H32V17Z',
    R:'M0 0H36Q58 0 58 21Q58 31 51 36L60 60H31L27 42V60H0Z M27 15V27H31V15Z',
    S:'M60 23H31V17H28V23C49 27 60 25 60 40Q60 60 30 60Q0 60 0 37H29V43H32V37C14 34 0 36 0 19Q0 0 30 0Q60 0 60 23Z',
    T:'M0 0H60V23H46V60H14V23H0Z',
    U:'M0 0H28V39H32V0H60V35Q60 60 30 60Q0 60 0 35Z',
    V:'M0 0H26L30 37L34 0H60L49 60H11Z',
    W:'M0 0H19L21 26L24 0H36L39 26L41 0H60L51 60H33L30 34L27 60H9Z',
    X:'M0 0H27L30 13L33 0H60L49 29L60 60H33L30 45L27 60H0L11 29Z',
    Y:'M0 0H27L30 18L33 0H60L45 38V60H15V38Z',
    Z:'M0 0H60V19L36 40H60V60H0V40L24 19H0Z',
    "'":'M0 0H60V15L30 24H0L18 15H0Z',
    '.':'M0 40H60V60H0Z', '-':'M0 22H60V38H0Z', '!':'M0 0H60L54 38H6Z M3 41H57V60H3Z'
  };
  // Les bits d’un rang indiquent les cinq colonnes pleines.
  const pixel={
    A:[14,31,27,31,27,27,27],B:[30,27,27,30,27,27,30],C:[15,24,24,24,24,24,15],
    D:[30,27,27,27,27,27,30],E:[31,24,24,30,24,24,31],F:[31,24,24,30,24,24,24],
    G:[15,24,24,27,27,27,15],H:[27,27,27,31,27,27,27],I:[31,14,14,14,14,14,31],
    J:[31,3,3,3,3,27,14],K:[27,27,30,28,30,27,27],L:[24,24,24,24,24,24,31],
    M:[17,27,31,31,21,17,17],N:[17,25,29,31,23,19,17],O:[14,27,27,27,27,27,14],
    P:[30,27,27,30,24,24,24],Q:[14,27,27,27,31,30,15],R:[30,27,27,30,27,27,27],
    S:[15,24,24,14,3,3,30],T:[31,31,14,14,14,14,14],U:[27,27,27,27,27,27,14],
    V:[27,27,27,27,27,14,4],W:[17,17,21,31,31,27,17],X:[27,27,14,4,14,27,27],
    Y:[27,27,27,14,4,4,4],Z:[31,3,6,14,12,24,31],
    '&':[12,18,20,8,21,18,13],"'":[12,12,8,0,0,0,0],'!':[14,14,14,14,4,0,4],
    '-':[0,0,0,31,0,0,0],'.':[0,0,0,0,0,14,14],'%':[25,26,2,4,8,11,19],
    0:[14,27,27,27,27,27,14],1:[6,14,6,6,6,6,15],2:[30,3,3,31,24,24,31],
    3:[30,3,3,14,3,3,30],4:[27,27,27,31,3,3,3],5:[31,24,24,30,3,3,30],
    6:[15,24,24,30,27,27,14],7:[31,3,3,6,12,12,12],8:[14,27,27,14,27,27,14],9:[14,27,27,15,3,3,30]
  };
  const accents={
    '\u0301':'M21 -3L32 -14H52L37 -3Z','\u0300':'M39 -3L28 -14H8L23 -3Z',
    '\u0302':'M8 -3L21 -14H39L53 -3H36L30 -8L24 -3Z',
    '\u0308':'M12 -14H26V-3H12Z M34 -14H48V-3H34Z','\u0327':'M23 59H37L34 65H42V73H20V68H26Z'
  };
  const fontes={Sans:'900 100px "Arial Black",Arial,sans-serif','Sérif':'100px Georgia,"Times New Roman",serif',
    Manuscrite:'italic 100px "Segoe Print","Comic Sans MS","URW Chancery L",cursive'};
  const seg=typeof Intl.Segmenter==='function'?new Intl.Segmenter('fr',{granularity:'grapheme'}):null;
  const lettres=t=>seg?[...seg.segment(t)].map(o=>o.segment):Array.from(t.normalize('NFC'));
  const cache=new Map();
  function glyphe(s,police){
    const key=police+s;
    if(cache.has(key))return cache.get(key);
    const [l,a]=s.normalize('NFD');
    if(a && !accents[a])return null;
    const lourd=police==='Masse';
    if(l!==' ' && !(lourd?noir[l]:pixel[l]))return null;
    const p=new Path2D((lourd?noir[l]:'')||'');
    if(!lourd && l!==' ')pixel[l].forEach((rang,y)=>{
      for(let x=0;x<5;x++)if(rang&(16>>x))p.rect(x*12,y*60/7,12,60/7);
    });
    if(a)p.addPath(new Path2D(accents[a]));
    const largeur=({I:28,"'":23,'.':23,' ':22,'!':26,W:74,M:71}[l]||60);
    const dessin={p,a,largeur};
    cache.set(key,dessin);
    return dessin;
  }
  // Trait ouvert pour les notes de carnet. La pente s'applique à toute la ligne.
  const plume={
    a:'M33 25C23 13 3 32 4 51Q6 68 33 33M34 20L32 60',
    b:'M8 3L6 60M7 39C26 8 44 21 29 44Q17 64 6 55',
    c:'M32 29C29 8 2 28 5 51Q10 70 34 47',
    d:'M34 26C15 8 -1 44 6 55Q13 66 33 36M34 2L33 60',
    e:'M6 38Q30 38 31 25C31 10 4 23 5 48Q9 70 34 48',
    f:'M10 60L12 19Q14 -4 33 7M3 30L29 27',
    g:'M34 25C18 8 -1 43 6 52Q13 64 32 31M34 21Q37 91 5 70',
    h:'M6 2L5 60Q15 23 27 23Q38 22 32 59',
    i:'M9 22L8 59M10 8L10 6', j:'M13 21Q20 78 1 74M14 8L14 6',
    k:'M8 3L6 60M34 19L8 40L33 59',l:'M10 3L8 53Q8 61 14 57',
    m:'M5 22L4 58Q18 1 22 31L23 56Q38 0 42 32L43 59',
    n:'M5 22L4 59Q16 20 29 23Q36 24 32 59',
    o:'M27 21C9 9 -5 61 17 58C35 56 41 22 22 21',
    p:'M8 23L6 75M8 39C27 7 41 28 30 43Q19 63 8 54',
    q:'M34 26C17 9 -1 46 7 55Q16 64 32 34M34 21L33 73',
    r:'M6 21L5 59Q11 20 30 23',s:'M32 25Q25 12 9 27C-6 44 44 33 28 53Q20 64 3 54',
    t:'M16 8L15 51Q15 64 30 55M3 25L31 23',u:'M6 21Q-1 94 32 27L34 21L33 60',
    v:'M4 23L15 60L35 22',w:'M3 22L11 58L24 25L28 58L45 22',
    x:'M5 23L35 59M33 22L4 60',y:'M3 21L16 57M35 21L7 76',z:'M5 25L33 21L5 58L36 56',
    T:'M0 10L47 4M23 9L24 59',L:'M6 4L6 59L40 55',M:'M3 60L4 5L24 43L46 4L48 60',
    B:'M7 6L5 59M4 11C37 -9 63 14 12 29C66 12 54 62 5 58',
    Q:'M25 5C-3 5 -2 65 21 59C48 58 54 1 25 5M24 43L48 68',
    '?':'M3 17C10 -6 46 0 35 18Q29 28 17 32L16 44M16 56V58',"'":'M10 3L8 13',
    '.':'M7 56L7 58',' ':''
  };
  function note(c,t,x,y,w,h,encre){
    const suite=lettres(t.replaceAll('’',"'")).map(g=>g.normalize('NFD'));
    if(!suite.every(([l,a])=>l in plume && (!a || ['\u0300','\u0301','\u0302','\u0308'].includes(a))))return false;
    const chemin=new Path2D();
    let gauche=0;
    for(const [l,a] of suite){
      const p=new Path2D(plume[l]);
      if(a)p.addPath(new Path2D({'\u0300':'M11 5L22 12','\u0301':'M29 4L18 13','\u0302':'M8 12L19 5L29 12','\u0308':'M11 9V8M26 9V8'}[a]));
      chemin.addPath(p,new DOMMatrix([1,0,-.12,1,gauche+8,0]));
      gauche+=/[ilj' .]/.test(l)?20:/[mwA-Z]/.test(l)?52:40;
    }
    const haut=/[gjpqyQ]/.test(t)?78:62;
    c.translate(x,y);
    [w,h]=ajuster(c,w,h,gauche+9,haut,'Manuscrite');
    c.scale(w/(gauche+9),h/haut);
    c.lineJoin=c.lineCap='round';c.lineWidth=4;c.strokeStyle=encre;
    c.stroke(chemin);
    return true;
  }
  // Limiter la déformation. Un libellé court ne s’étire pas jusqu’aux deux bords.
  function ajuster(c,w,h,largeur,hauteur,police){
    const ratio=largeur/Math.max(1,hauteur);
    const largeurCible=Math.min(w,ratio*h*(police==='Masse'?1.42:1.26));
    const hauteurCible=Math.min(h,largeurCible/Math.max(.01,ratio)*1.58);
    c.translate((w-largeurCible)/2,(h-hauteurCible)/2);
    return [largeurCible,hauteurCible];
  }
  function ligne(c,texte,police,x,y,w,h,encre,bord=0,contour='#160f10'){
    if(!texte.trim())return;
    c.save();
    if(police==='Manuscrite' && note(c,texte,x,y,w,h,encre)){c.restore();return}
    c.translate(x,y);
    c.lineJoin='round';
    c.strokeStyle=contour;
    c.fillStyle=encre;
    const dessins=fontes[police]?[]:lettres(texte.toLocaleUpperCase('fr').replaceAll('’',"'")).map(l=>glyphe(l,police));
    if(dessins.length && dessins.every(Boolean)){
      const esp=police==='Masse'?2.2:5;
      const largeur=dessins.reduce((s,d)=>s+d.largeur+esp,0)-esp;
      const haut=dessins.some(d=>d.a && d.a!=='\u0327')?15:0;
      const bas=dessins.some(d=>d.a==='\u0327')?14:0;
      const bloc=new Path2D();
      let gauche=0;
      for(const {p,largeur:l} of dessins){
        bloc.addPath(p,new DOMMatrix([l/60,0,0,1,gauche,haut]));
        gauche+=l+esp;
      }
      [w,h]=ajuster(c,w,h,largeur,60+haut+bas,police);
      const forme=new Path2D();
      forme.addPath(bloc,new DOMMatrix([w/largeur,0,0,h/(60+haut+bas),0,0]));
      if(bord){c.lineWidth=2*bord;c.stroke(forme)}
      c.fill(forme,'evenodd');
    }else{
      c.font=fontes[police]||fontes.Sans;
      c.textBaseline='alphabetic';
      const m=c.measureText(texte);
      const largeur=m.actualBoundingBoxLeft+m.actualBoundingBoxRight;
      const hauteur=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
      [w,h]=ajuster(c,w,h,largeur,hauteur,police);
      c.scale(w/Math.max(1,largeur),h/Math.max(1,hauteur));
      const épais=police==='Sans'||!fontes[police]?5:0;
      c.lineWidth=2*bord*hauteur/h+épais;
      if(bord)c.strokeText(texte,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
      c.strokeStyle=encre;
      if(épais){c.lineWidth=épais;c.strokeText(texte,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent)}
      c.fillText(texte,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
    }
    c.restore();
  }
  Object.assign(V32,{ligne,lettres,polices:['Masse','Pixel',...Object.keys(fontes)]});
})();
