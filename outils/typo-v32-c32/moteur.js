// V32. Un appel dessine une image complète. Origine en haut à gauche, indices à partir de 0.
function construire(canvas, données) {
  const c = canvas.getContext('2d')
  const {art, cards, subs} = données
  const blanc = '#f8f7f5', noir = '#100e10'
  const chemins = new Map()
  const trace = d => {
    if (!chemins.has(d)) chemins.set(d,new Path2D(d))
    return chemins.get(d)
  }
  function groupe(x,y,échelle,angle,fn) {
    c.save()
    c.translate(x,y)
    c.rotate(angle*Math.PI/180)
    c.scale(échelle,échelle)
    fn()
    c.restore()
  }
  function découpe(x,y,w,h,fn) {
    c.save()
    c.beginPath()
    c.rect(x,y,w,h)
    c.clip()
    fn()
    c.restore()
  }
  function ombre(flou,dx=0,dy=flou/2,teinte='#000a') {
    c.shadowBlur=flou
    c.shadowOffsetX=dx
    c.shadowOffsetY=dy
    c.shadowColor=teinte
  }
  function rectangle(x,y,w,h,teinte,bord=0,trait=noir,r=0) {
    c.fillStyle=teinte
    c.beginPath()
    c.roundRect(x,y,w,h,r)
    c.fill()
    if (bord) {
      c.strokeStyle=trait
      c.lineWidth=bord
      c.stroke()
    }
  }
  function forme(d,couleur,épaisseur=0,trait=noir) {
    const p=trace(d)
    if (épaisseur) {
      c.strokeStyle=trait
      c.lineWidth=épaisseur*2
      c.stroke(p)
    }
    c.fillStyle=couleur
    c.fill(p,'evenodd')
  }
  function mot(id,x,y,w,h,couleur=blanc,bord=0,trait=noir,alpha=1) {
    const [largeur,hauteur,d]=typeof id==='string'?art[id]:id
    c.save()
    c.globalAlpha*=Math.max(0,Math.min(1,alpha))
    c.translate(x,y)
    c.scale(w/largeur,h/hauteur)
    forme(d,couleur,bord*largeur/w,trait)
    c.restore()
  }
  function centre(id,x,y,w,h,couleur,bord,trait,alpha) {
    mot(id,x-w/2,y-h/2,w,h,couleur,bord,trait,alpha)
  }
  // Points mesurés, interpolation linéaire uniquement dans les intervalles.
  function courbe(n,clés) {
    let [a,v]=clés[0]
    if (n<=a) return v
    for (const [b,w] of clés.slice(1)) {
      if (n<=b) return v+(n-a)/(b-a)*(w-v)
      a=b
      v=w
    }
    return v
  }
  function série(n,début,valeurs) {
    return valeurs[Math.min(valeurs.length-1,Math.max(0,n-début))]
  }

  function chute(n) {
    const encre='#f2f1f0'
    const entrée=(début,nom,x,w,positions,h,teinte=encre)=>{
      if (n<début) return
      const opacité=série(n,début,[.46,.79,.94,1])
      mot(nom,x,série(n,début,positions),w,h,teinte,4,'#050405',opacité)
    }
    if (n<450) {
      entrée(434,'when',101,215,[588,577,571,567,564,563,562,561,560,558,555,551,544,536,523,488],66)
      entrée(437,'prices',343,276,[587,576,570,566,563,561,558,555,551,544,536,523,488],66)
      entrée(440,'crashed',188,366,[676,666,660,654,648,644,636,628,614,580],66,'#e20009')
    } else {
      entrée(450,'now',163,213,[696,638,613,597,585,576,570,566,563,561],66)
      entrée(452,'the',403,153,[630,607,592,581,573,568,564,562,561],66)
      entrée(454,'market',137,467,[704,678,669,660,654,650,648,647,646,646,645],96)
      if (n>=460) {
        const longueur=série(n,460,[28,68,242,412,452,470,480,482])
        rectangle(124,752,longueur+4,11,'#0f0b0e')
        rectangle(126,754,longueur,6,'#e00008')
      }
    }
  }

  // Dessin sur un module de 110 × 150. La découpe intérieure appartient au glyphe.
  const chiffres = {
    2:'M0 0H100V10H110V80H100V90H31V119H110V150H0V70H10V60H79V31H0Z',
    0:'M10 0H100V10H110V140H100V150H10V140H0V10H10Z M32 32H78V118H32Z',
    3:'M0 0H100V10H110V69H100V79H110V140H100V150H0V119H78V91H29V59H78V31H0Z'
  }
  function carte(n,i,[x,y,w,h]) {
    const chiffre=i===0?2:i===1 && n>=493?3:0
    c.save()
    c.translate(x,y)
    c.scale(w/110,h/150)
    c.save()
    ombre(3,0,1)
    rectangle(-12,-13,134,176,'#be1419',5,'#231d19')
    c.restore()
    forme(chiffres[chiffre],'#f2f0ed',3.6,'#100d0f')
    c.restore()
  }
  function étoile(x,y,r,couleur) {
    c.fillStyle=couleur
    c.beginPath()
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5, t=r*(i%2?.392:1)
      c.lineTo(x+Math.sin(a)*t,y-Math.cos(a)*t)
    }
    c.fill()
  }
  function timbre(n) {
    // Le timbre est construit en calques pour garder le bord perforé à toute échelle.
    const a=courbe(n,[[508,6],[510,13],[513,18],[516,21],[519,23],[524,24],[530,24]])
    const y=série(n,508,[1237,1057,953,889,843,808,781,760,742,728,716,706,697,689,682,675,667,658,648,635,618,591,526])
    const x=courbe(n,[[508,350],[511,354],[514,361],[517,367],[523,371],[530,373]])
    groupe(x+13,y+courbe(n,[[508,0],[510,2],[515,21],[522,24]]),1,a,()=>{
      const p=new Path2D()
      p.moveTo(-224,-141)
      for (let i=-210;i<=210;i+=28)p.arc(i,-141,9,Math.PI,0,true)
      p.lineTo(224,-141)
      for (let j=-126;j<=126;j+=28)p.arc(224,j,9,-Math.PI/2,-3*Math.PI/2,true)
      p.lineTo(224,141)
      for (let i=210;i>=-210;i-=28)p.arc(i,141,9,0,-Math.PI,true)
      p.lineTo(-224,141)
      for (let j=126;j>=-126;j-=28)p.arc(-224,j,9,Math.PI/2,-Math.PI/2,true)
      p.closePath()
      c.save()
      ombre(20,10,13,'#000b')
      c.fillStyle='#14122a'
      c.fill(p,'evenodd')
      c.restore()
      c.save()
      c.clip(p,'evenodd')
      for(const j of [-82,82]){
        rectangle(-224,j-42,448,84,'#fff4c1')
        for(let i=-198;i<=198;i+=98) étoile(i,j,30,'#b9080c')
      }
      for(let i=-224;i<=224;i+=97) étoile(i+27,0,29,'#fff4c1')
      for(let i=-196;i<230;i+=98) for (const j of [-151,151]) étoile(i,j,26,'#fff4c1')
      c.restore()
      ombre(22,9,9,'#350012a6')
      forme('M-151 -80H-78V20Q-78 26 -75 26Q-72 26 -72 20V-80H1V19Q1 81 -75 81Q-151 81 -151 19Z',blanc,2.6)
      forme('M156 -14H81Q81 -22 77 -22Q73 -22 73 -18Q73 -14 81 -13C137 -10 158 -3 158 30Q158 82 79 82Q2 82 2 22H74Q74 29 79 29Q84 29 84 24Q84 21 79 20C23 16 4 7 4 -29Q4 -83 80 -83Q155 -83 156 -14Z',blanc,2.6)
    })
  }
  function proportion(n) {
    const cases=cards[n-472]
    cases.forEach((r,i)=>carte(n,i,r))
    if (n>=498) {
      const [x,y,w,h]=cases[0]
      const largeur=cases[2][0]+cases[2][2]-x+26
      const fraction=série(n,498,[.142,.418,.576,.873,1])
      découpe(x-20,y+h+12,largeur*fraction+8,110,()=>{
        mot('percent',x-12,y+h+Math.round(w*.276),largeur,w*.607,'#f5f3ec',1.8,'#343028')
      })
    }
    if(n>=508) timbre(n)
  }
  function empilement(n) {
    const y=série(n,531,[747,686,662,646,634,625,618,608,596,566,538,526,518,512,
      506,502,498,492,482,456,430,420,416,412,410,410,408,408])
    const or='#f3b917'
    ombre(7,4,5,'#39060090')
    mot('thats',108,y,504,99,or)
    if(n>=540) mot('very',86,y+124,548,146,or)
    if(n>=550) mot('high',105,série(n,550,[832,772,750,736,727,720,716,712,710]),510,148,or)
  }

  function fortune(n) {
    if (n<18) {
      if (n===0) return
      const x=courbe(n,[[1,290],[4,244],[10,209],[17,155]])
      const y=courbe(n,[[1,525],[3,510],[11,490],[17,469]])
      const s=courbe(n,[[1,.45],[3,.84],[17,1.05]])
      groupe(x,y,s,série(n,1,[32,15,5,1,-1,0]),()=>{
        ombre(6,1,3)
        rectangle(-72,-15,144,30,'#ece8e3',0,noir,15)
        ombre(0,0,0,'transparent')
        c.fillStyle=noir
        c.font='bold 13px Arial'
        c.textAlign='center'
        c.fillText("I'm Warren Buffett",0,5,130)
      })
      return
    }
    if (n>=64) return
    const s=courbe(n,[[18,.82],[19,.93],[20,1],[23,1.055],[26,1.047],[30,1.02],
      [31,1],[33,.89],[35,.84],[39,.82],[43,.84],[48,.93],[53,.98],[60,1]])
    const y=courbe(n,[[18,1082],[19,1030],[20,1013],[22,980],[24,960],[27,946],
      [30,933],[32,906],[34,882],[37,873],[41,871],[46,883],[50,907],[56,918],[63,920]])
    const x=360+28*s
    groupe(x,y,s,-1.7,()=>{
      c.save()
      ombre(20,13,17)
      rectangle(-182,-86,364,172,'#e7e5e3')
      c.restore()
      centre('3',-104,0,103,120,'#131316')
      découpe(-53,-69,223,138,()=>mot('500',-166,-61,324,121,'#131316'))
    })
    if(n>=32) {
      const dy=série(n,32,[130,72,48,34,27,22,19,16,13,12,10])
      groupe(x+65*s,y+dy,s,8.9,()=>{
        c.save()
        ombre(19,0,10,'#1e030794')
        rectangle(-115,-77,230,154,'#dc3641')
        c.restore()
        découpe(-104,-65,106,136,()=>mot('80',-94,-59,201,118,'#f3eeea'))
        mot('1',19,-54,70,108,'#f3eeea')
      })
    }
    if (n>=48 && n<63) {
      const w=520*s, top=courbe(n,[[48,295],[52,275],[56,266],[63,263]])
      const portion=série(n,48,[.14,.18,.24,.34,.43,.61,.735,.795,.95,1])
      const gauche=360-w*.5
      découpe(gauche-25,top-38,portion*w+25,215,()=>{
        ombre(12,3,7,'#190202a6')
        mot('billion',gauche,top,w,130*s,'#ddbe09')
      })
    }
  }

  // Alphabet très gras du carton de géographie, redessiné sur une grille de 60 unités.
  const masse={
    T:'M0 0H60V23H46V60H14V23H0Z',
    H:'M0 0H28V20H32V0H60V60H32V38H28V60H0Z',
    E:'M0 0H54V19H31V21H52V39H31V41H54V60H0Z',
    N:'M0 0H27L35 20V0H60V60H33L25 40V60H0Z',
    W:'M0 0H24L26 26L29 0H47L49 26L51 0H75L65 60H39L37 36L35 60H10Z',
    O:'M30 0Q60 0 60 30Q60 60 30 60Q0 60 0 30Q0 0 30 0 M29 19H31V41H29Z',
    L:'M0 0H32V37H55V60H0Z',
    C:'M60 28H31V19H29V41H31V31H60Q60 60 30 60Q0 60 0 30Q0 0 30 0Q60 0 60 28Z',
    U:'M0 0H29V39H31V0H60V35Q60 60 30 60Q0 60 0 35Z',
    R:'M0 0H37Q60 0 60 21Q60 31 53 36L62 60H32L29 42V60H0Z M29 17V27H31V17Z',
    Y:'M0 0H29L31 17L33 0H62L47 37V60H15V37Z',
    F:'M0 0H54V20H31V22H52V40H31V60H0Z',
    G:'M60 24H31V18H29V42H31V39H30V27H60V60H45L42 55Q37 60 26 60Q0 60 0 30Q0 0 30 0Q60 0 60 24Z'
  }
  function pays(n) {
    if(n<87 || n>136)return
    const s=courbe(n,[[87,.87],[96,.89],[105,.914],[112,.96],[117,1.045],[121,1.085],[136,1.16]])
    const y=courbe(n,[[87,500],[92,494],[105,488],[114,485],[120,467],[136,445]])
    groupe(360,y,s,0,()=>{
      ombre(4,2,3,'#0008')
      const rang=(début,texte,x,haut,w)=>{
        if(n<début)return
        const large=lettre=>({W:75,E:54,F:54,L:55}[lettre]||60)
        c.save()
        c.translate(x,haut+série(n,début,[9,3,0]))
        c.scale(w/[...texte].reduce((t,l)=>t+large(l)+2,0),1.06)
        for(const l of texte) {
          forme(masse[l],'#f7f5f3',.4,'#8a837c')
          c.translate(large(l)+2,0)
        }
        c.restore()
      }
      rang(87,'THEN',-197,0,235)
      rang(91,'THE',59,0,166)
      rang(98,'WHOLE',-158,88,322)
      rang(103,'COUNTRY',-211,176,429)
      rang(110,'OF',-42,264,117)
      rang(114,'GREECE',-158,352,359)
    })
  }
  function dépense(n) {
    const s=courbe(n,[[138,1.13],[141,1.09],[146,1.035],[152,1],[156,1],[160,1.035],[162,1.078],[163,1.14]])
    const y=courbe(n,[[138,865],[141,847],[146,836],[152,831],[155,830],[159,834],[162,844],[163,855]])
    groupe(360,y,s,0,()=>{
      ombre(5,3,7,'#000d')
      for(const [début,id,x,w,dy] of [[138,'but1',40,174,0],[140,'he1',242,114,0],
        [142,'is',386,88,0],[144,'not',504,181,0],[146,'spending',73,465,73],[148,'it',568,82,73]]){
        if(n<début)continue
        mot(id,x-360,dy+série(n,début,[61,33,21,12,7,4,2,0]),w,65,'#dfa912',3.3,'#130f0c',série(n,début,[.19,.55,.8,.95,1]))
      }
    })
  }

  function compte(n,ardoise) {
    if(n<176){
      const i=Math.floor((n-164)/4)
      const nom=['one','two','three'][i], teinte=[ardoise?'#d9d6cf':'#111015','#dbdad9','#ef351b'][i]
      const scale=série(n,164,[.83,.92,.98,1,1.04,1.075,1.095,1.11,1.112,1.124,1.13,1.14])
      groupe(360,630,scale,0,()=>{
        const a=[-2,0,5][i]
        centre(nom,a,-211,167,[60,71,56][i],teinte)
        centre(String(i+1),[0,22,15][i],42,[166,241,240][i],283,teinte)
        const barre=i===1?'#e13c22':teinte
        rectangle(-276,-214,170,12,barre)
        rectangle(105,-214,170,12,barre)
        for(let j=0;j<=i;j++) {
          c.font='bold 50px Arial'
          c.fillStyle=teinte
          c.fillText(j+1,233,-54+j*108)
        }
        const cases=Math.min(6,n-163)
        for(let j=0;j<cases;j++)rectangle(-298+j%2*71,-46+Math.floor(j/2)*72,60,60,j<=i?teinte:'#0004')
      })
    } else {
      const s=courbe(n,[[176,1.18],[177,1.043],[178,1.01],[181,1],[184,.98],[188,.91],[190,.807]])
      const a=courbe(n,[[176,0],[177,3],[181,7],[190,12]])
      groupe(366,645,s,0,()=>{
        groupe(191,35,1,a+2,()=>centre('2',0,0,154,173,'#c0bfc0'))
        groupe(-184,11,1,-a,()=>centre('1',0,0,147,218,ardoise?'#f6f4ee':'#111013'))
        centre('3',13,-1,236,279,'#e63617')
        centre('years',12,197,465,49,ardoise?'#eeeae7':'#0e0f12')
      })
    }
  }
  function ardoise(n) {
    if (n<210) {
      const s=courbe(n,[[195,1.07],[201,1],[205,1],[208,1.029],[209,1.046]])
      groupe(360,640,s,0,()=>{
        c.globalAlpha=n===209?.16:1
        ombre(1,8,9,'#09060cee')
        if(n>=195)mot('hes',-213,-30,186,59,blanc,1.3)
        if(n>=198)mot('been',4,-29,211,57,blanc,1.3)
        if(n>=201)mot('selling',-250,43,503,85,blanc,1.3)
      })
    } else if(n>=220 && n<245) {
      const x=série(n,220,[-9,0,4,5,5,5,3,2,1,0])
      groupe(x,0,1,0,()=>{
        découpe(200,354,série(n,220,[104,104,219,219,325]),150,
          ()=>mot('sp',219,390,287,96,blanc,3))
        if(n>=225)découpe(131,494,série(n,225,[157,157,299,299,462]),208,
          ()=>mot('500',158,516,410,156,blanc,3))
      })
    } else if (n>=248 && n<281) {
      const x=courbe(n,[[248,0],[265,0],[269,-4],[274,-15],[276,-24],[278,-48],[279,-78],[280,-156]])
      for(const [id,d,g,w] of [['went',248,110,308],['up',250,468,140]]){
        if (n<d)continue
        c.save()
        if (n<=d+1)c.filter='blur('+(n===d?4:1)+'px)'
        c.globalAlpha=n===d?(d===250?.29:.66):1
        mot(id,g+x-4,430,w,70,'#e97728',4,'#131317')
        mot(id,g+x+4,432,w,70,'#1663c1')
        mot(id,g+x,431,w,70,blanc)
        c.restore()
      }
      if (n>=260) {
        const left=série(n,260,[170,170,170,170,170,170,168,164,154,112,72,60,54,48,42,34,24,8,-14,-44,-124])
        découpe(left-10,510,n===260?188:401,280,()=>mot('80',left,535,360,207,'#f6272e',4,'#211f25'))
        if(n>=269)mot('pc',série(n,269,[606,492,454,434,420,412,404,392,378,356,324,244]),535,274,211,'#f6272e',4,'#211f25')
      }
    }
  }

  function question(n) {
    const échelle=courbe(n,[[330,1],[338,1],[339,1.45],[354,1.45],[358,1.37],[361,1.08]])
    const hauteur=courbe(n,[[330,722],[338,722],[339,1172],[342,1112],[356,1102],[359,1060],[361,1009]])
    groupe(n<339?346:355,hauteur,échelle,0,()=>{
      ombre(16,4,6)
      rectangle(-121,-51,242,102,'#ed1114',6)
      ombre(4,1,2)
      centre('why',0,0,196,59,'#ff9911',2,'#611806')
    })
    if (n<341)return
    const s=courbe(n,[[341,1],[354,1],[357,.98],[360,.86],[361,.77]])
    groupe(356,598,s,0,()=>{
      ombre(10,1,5)
      for (const [d,id,x,y,w] of [[341,'because',24,0,290],[343,'hes2',338,0,143],
        [346,'done',507,0,171],[348,'this',154,50,148],[350,'before',327,50,240]]) {
        if(n>=d)mot(id,x-356,y,w,44,blanc,1.3,'#2e2220',série(n,d,[.34,.7,.96,1]))
      }
    })
  }

  function années(n) {
    const s=série(n,397,[1,1.004,1.011,1.023,1.039,1.059,1.084,1.135,1.27])
    groupe(357,641,s,0,()=>{
      const y=série(n,362,[807,742,716,698,686,677,670,666,663,661,660,660,660,660,659,657,656,653,648,640,627,588,550,537,530,526,522,520,518,517,516])
      mot('in',-193,y-641,117,97)
      const cartouche=(id,x,haut,w)=>{
        rectangle(x-357,haut-641,296,148,'#073809',3,'#12210f')
        centre(id,x+149-357,haut+74-641,w,101,'#f4a4ff')
      }
      if(n>=364)cartouche('1999',298,série(n,364,[776,710,684,667,654,646,639,634,631,630,629,629,628,626,624,621,616,608,596,557,518,506,498,494,490,488,486,485,484]),231)
      if(n>=383)mot('and',-279,série(n,383,[858,776,743,722,707,694,686,679,676,675,674])-641,249,101)
      if(n>=385)cartouche('2007',345,série(n,385,[766,720,701,688,680,673,668,666,664,662]),246)
    })
  }

  function achat(n) {
    if(n>=408 && n<419) {
      const y=série(n,408,[1013,1007,1004,1001,1000,999,998,991,973,957,939])
      ombre(9,3,4)
      mot('he',136,y,103,55,'#e2d8d1',1.5,noir,n===408?.55:1)
      if(n>=410)mot('waited',263,y+série(n,410,[27,10,4,1,0]),321,55,'#e2d8d1',1.5,noir,n===410?.55:1)
    }
    if(n<416)return
    const s=série(n,416,[1.15,1.09,1.06,1.04,1.02,1.01,1])
    groupe(357,520,s,0,()=>{
      function étiquette(nom,x,y,w,h,marge) {
        c.save()
        ombre(8,4,5)
        rectangle(x-marge,y-marge,w+2*marge,h+2*marge,'#211f1fe8')
        ombre(0,0,0,'transparent')
        mot(nom,x,y,w,h,blanc,2)
        c.restore()
      }
      étiquette('then',-280,série(n,416,[140,78,48,23,11,2,-6,-11,-14,-16,-18,-19,-20]),173,59,13)
      if(n>=419)étiquette('bought',-45,série(n,419,[88,45,23,10,0,-6,-12,-15,-17,-19,-20]),264,59,13)
      if(n>=423)étiquette('big',-132,série(n,423,[220,155,125,113,106,102,98,95,93]),245,146,20)
    })
  }

  function attente(n) {
    if (n<581) {
      const dy=série(n,577,[2,9,19,53])
      ombre(8,3,6)
      for (const [d,id,x,y,w] of [[560,'but',140,760,185],[563,'hes2',360,760,212],[565,'sitting',164,840,382],[568,'on',153,918,135],[570,'cash',324,918,260]]) {
        if (n>=d)mot(id,x,y+dy+série(n,d,[39,27,19,13,9,6,4,2,1,0]),w,66,'#e7970d',3.3,'#120e09',série(n,d,[.22,.54,.77,.92,1]))
      }
    } else {
      const cuts=[0,110,202,269,306,373,466,565]
      for(let i=0;i<7;i++) {
        const t=(n-582)-i*.36
        if(t<-.4)continue
        const haut=596+Math.round(11*Math.sin((t-2)*1.7)*Math.exp(-Math.max(0,t-2)*.46))
        découpe(79+cuts[i],555,cuts[i+1]-cuts[i],187,
          ()=>mot('waiting',84,haut,554,88,'#dc1119',3,noir,.23+t*.69))
      }
    }
  }

  function carnet(n,clair) {
    const s=courbe(n,[[595,1],[613,1],[615,.94],[620,.87],[632,.83],[639,.8],[642,.74],[651,.67],[665,.8]])
    const cy=courbe(n,[[595,640],[613,640],[616,646],[625,650],[639,658],[650,729],[665,676]])
    groupe(360,Math.min(cy,650),s,0,()=>{
      const b=série(n,595,[[388,546],[600,546],[265,633],[600,633],[205,745],[333,745],[441,745],[528,745],[600,745],[600,865]])
      const poser=()=>mot('question',-226,-185,452,371,clair?'#1e1917':'#f6eee2')
      const haut=b[1]===546?0:b[1]===633?546:b[1]===745?633:745
      if(n>=604)poser()
      else {
        découpe(-290,-257,610,haut-383,poser)
        découpe(-290,haut-640,b[0]-70,b[1]-haut,poser)
      }
    })
    if(n<640)return
    const y=série(n,640,[663,613,591,576,564,554,546,540,536,531,526,523,520,518,516,514,513,512,511,510,510,508,506,504,500,487])
    const w=série(n,640,[594,564,548,540,532,528,523,520,516,515,512,512,510,509,508,508,508,508,509,512,516,520,528,538,555,600])
    groupe(360,y,w/508,0,()=>{
      c.save()
      ombre(17,0,8)
      rectangle(-254,0,508,298,'#f6b810',7,'#27170f')
      c.restore()
      for(const [d,x,largeur] of [[643,-207,105],[645,-102,184],[647,82,127]]){
        if(n<d)continue
        découpe(x,28,largeur,71,()=>mot('short',-199,42,380,45,blanc,2.7,'#63291a',série(n,d,[.18,.66,.94,1])))
      }
      if(n>=649)mot('start',-196,94,361,81,blanc,2.7,'#63291a',série(n,649,[.17,.66,1]))
      if(n>=651)mot('buying',-220,183,444,80,blanc,2.7,'#63291a',série(n,651,[.17,.59,.87,1]))
    })
  }

  // Complément pour les caractères masqués par les nuages et le téléphone.
  function inscription(texte,x,y,w,h,teinte,bord=0) {
    c.save()
    c.font='900 100px Arial, sans-serif'
    c.textBaseline='alphabetic'
    const m=c.measureText(texte)
    c.translate(x,y+h)
    c.scale(w/m.width,h/m.actualBoundingBoxAscent)
    c.lineJoin='round'
    if(bord){
      c.lineWidth=6+bord*2
      c.strokeStyle=noir
      c.strokeText(texte,0,0)
    }
    c.fillStyle=c.strokeStyle=teinte
    c.lineWidth=6
    c.strokeText(texte,0,0)
    c.fillText(texte,0,0)
    c.restore()
  }
  function fin(n,sombre) {
    const encre=sombre?'#e9e6e0':'#0e0c0c'
    const s=courbe(n,[[666,.84],[669,.94],[673,1],[687,1],[691,.93],[697,.75],[709,.68],[716,.7]])
    groupe(360,640,s,0,()=>{
      c.globalAlpha=courbe(n,[[666,.5],[669,.91],[672,1],[716,1],[720,.67],[726,.18],[729,0]])
      découpe(-185,-72,471,150,()=>mot('editors',-250,-42,499,85,'#fc3035',2.2,blanc))
      groupe(-254,-42,1.415,0,()=>{
        c.scale(.8,1)
        forme('M0 0H53V14H23V22H50V36H23V45H53V60H0Z','#fc3035',1.6,blanc)
      })
      if(n>=678) {
        const y=série(n,678,[119,99,92,88,84,82,80])
        c.globalAlpha*=série(n,678,[.55,.8,.98,1])
        inscription('PROJECT',-245,y,321,49,encre)
        if(n>=684)mot('file',102,y,142,49,encre)
      }
    })
    if(n>=695) {
      const x=courbe(n,[[695,123],[704,139],[712,146],[716,169],[720,234],[726,260],[734,270]])
      const y=courbe(n,[[695,1026],[704,1016],[712,1018],[716,1030],[720,1060],[726,1072],[734,1076]])
      const w=courbe(n,[[695,392],[707,412],[715,420],[720,458],[735,469]])
      c.save()
      ombre(13,1,7)
      découpe(x-23,y-25,23+w*Math.min(1,(n-694)/10),109,()=>mot('site',x,y,w,w*.088,'#149919',2.3))
      c.restore()
    }
    if(n>=720) {
      ombre(3,1,1)
      mot('visit',190,545,189,49,blanc,2)
      if(n>=722)mot('now2',405,545,171,49,blanc,2)
      if(n>=724)inscription('&',84,600,57,49,blanc,4)
      if(n>=725)inscription('DOWNLOAD',171,599,403,49,blanc,4)
      if(n>=727)mot('it2',610,601,63,47,blanc,2)
    }
  }
  function fond(n) {
    for (const [limite,couleur] of [[18,'#3b719a'],[64,'#7e1010'],[85,'#303031'],[137,'#163979'],
      [164,'#27150d'],[168,'#df361c'],[172,'#2c2b2b'],[176,'#0e0d0e'],[191,'#e2dfdb'],
      [210,'#325fa5'],[280,'#38383c'],[362,'#305b30'],[406,'#2146ab'],[432,'#451318'],
      [472,'#201f1f'],[531,'#4c673a'],[559,'#d81313'],[581,'#173681'],[594,'#1f1e1e'],
      [666,'#efeae3'],[754,'#77b8e9']]) if(n<limite)return couleur
  }
  // Un grain fixe sur l'encre et les cartons. Le fond reste entièrement uni.
  const toile=document.createElement('canvas')
  toile.width=toile.height=192
  const g=toile.getContext('2d'), bruit=g.createImageData(192,192)
  let germe=32
  for(let i=0;i<bruit.data.length;i+=4){
    germe=(Math.imul(germe,1664525)+1013904223)>>>0
    const v=germe>>>31?255:0
    bruit.data.set([v,v,v,(germe>>>24)%14],i)
  }
  g.putImageData(bruit,0,0)
  const grain=c.createPattern(toile,'repeat')
  return (n,{couleur='#343a45',légendes=true,matière=true}={})=>{
    if(!Number.isInteger(n)||n<0||n>=754)throw new RangeError('Image attendue entre 0 et 753')
    const base=couleur==='plans'?fond(n):couleur
    c.clearRect(0,0,720,1280)
    c.save()
    c.lineJoin='round'
    if(n<64)fortune(n)
    else if(n<137)pays(n)
    else if(n>=138 && n<164)dépense(n)
    else if(n>=164 && n<191)compte(n,couleur!=='plans' && parseInt(base.slice(1,3),16)<140)
    else if(n>=195 && n<281)ardoise(n)
    else if(n>=330 && n<362)question(n)
    else if(n>=362 && n<406)années(n)
    else if(n>=406 && n<432)achat(n)
    else if(n>=432 && n<472)chute(n)
    else if(n>=472 && n<531)proportion(n)
    else if(n>=531 && n<559)empilement(n)
    else if(n>=560 && n<594)attente(n)
    else if(n>=595 && n<666)carnet(n,parseInt(base.slice(1,3),16)>153)
    else if(n>=666)fin(n,couleur!=='plans' && parseInt(base.slice(1,3),16)<140)
    c.restore()
    if(matière){
      c.save()
      c.globalCompositeOperation='source-atop'
      c.fillStyle=grain
      c.fillRect(0,0,720,1280)
      c.restore()
    }
    if(légendes) {
      const ligne=subs.find(([a,b])=>a<=n && n<b)
      if(ligne){
        const [,,x,y,p]=ligne
        const w=p[0]/4,h=p[1]/4
        rectangle(x-12,939,w+24,h<38?55:63,'#07070792',0,noir,6)
        mot(p,x,y,w,h,'#fff')
      }
    }
    if(base!=='transparent'){
      c.save()
      c.globalCompositeOperation='destination-over'
      rectangle(0,0,720,1280,base)
      c.restore()
    }
  }
}
