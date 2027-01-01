// Un geste agit sur le mot entier ou sur ses unités graphiques.
// u = progression, position = fraction de la ligne, temps = secondes depuis l’entrée.
(() => {
  const borne = n => Math.min(1,Math.max(0,n));
  const souple = t => 1-(1-borne(t))**4;
  const glisse = sens => ({u,position}) => {
    const t=souple((u-.32*position)/.68);
    return {dy:sens*((1-t)*1.12-.07*Math.sin(t*Math.PI)),alpha:t};
  };
  globalThis.Gestes = [
    {id:"fixe",nom:"Coupe franche",source:"Témoin",usage:"Mesurer ce que le mouvement ajoute.",calcul:()=>({})},
    {id:"chute",nom:"Chute en cascade",source:"03",usage:"Donner un poids au verbe.",lettres:true,calcul:glisse(-1)},
    {id:"montee",nom:"Remontée en cascade",source:"03",usage:"Sentir une reprise d’élan.",lettres:true,calcul:glisse(1)},
    {id:"onde",nom:"Ondulation",source:"04",usage:"Laisser flotter un mot avant de le poser.",lettres:true,
      calcul:({u,position,temps})=>({dy:.22*Math.sin(temps*9-position*6)*Math.exp(-temps*.95),alpha:souple((u-.3*position)/.7)})},
    {id:"echo",nom:"Écho",source:"04",usage:"Faire percevoir une habitude ou une répétition.",
      calcul:({u,temps})=>({echo:Math.sin(Math.PI*borne(temps/1.55))*.35,alpha:souple(u)})},
    {id:"ampleur",nom:"Déploiement",source:"05",usage:"Passer du détail au titre sans perdre le centre.",
      calcul:({u})=>({sx:.42+.58*souple(u),sy:.63+.37*souple(u),alpha:souple(u)})},
    {id:"rideau",nom:"Masque horizontal",source:"Exploration",usage:"Faire apparaître un bloc depuis le bas d’une fenêtre fixe.",
      calcul:({u})=>({rideau:true,dy:1.17*(1-souple(u))})},
    {id:"ecart",nom:"Approche qui se resserre",source:"Exploration",usage:"Rassembler des lettres dispersées en une seule idée.",lettres:true,
      calcul:({u,position})=>({dx:(position-.5)*.65*(1-souple(u)),alpha:souple(u)})},
    {id:"pli",nom:"Pli central",source:"Exploration",usage:"Insister sur un changement de point de vue.",
      calcul:({u})=>({sy:Math.max(.02,Math.sin(borne(u)*Math.PI/2)),sx:1-.1*Math.sin(Math.PI*u),alpha:souple(u)})},
    {id:"relais",nom:"Relais de couleur",source:"Exploration",usage:"Guider la lecture sans déplacer les lettres.",lettres:true,
      calcul:({u,position})=>({accent:Math.abs(position-u)<.2 && u<1})}
  ];
})();