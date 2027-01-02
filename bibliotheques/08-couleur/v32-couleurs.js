// Palette par rôle et par plan. Valeurs de la reconstruction #24, pas de profil colorimétrique original.
globalThis.V32 ??= {};
(() => {
  const nuances = {
    or:       ["Or sur rouge",      "#d81313","#f3b917","#fff1cc","#390600"],
    alerte:   ["Coupure",           "#201f1f","#f2f1f0","#e20009","#050405"],
    terrain:  ["Cartes",            "#4c673a","#f2f0ed","#be1419","#100d0f"],
    dates:    ["Dates",             "#2146ab","#f8f7f5","#f4a4ff","#073809"],
    ardoise:  ["Ardoise",           "#38383c","#f8f7f5","#f6272e","#131317"],
    bleu:     ["Bleu et papier",    "#163979","#f7f5f3","#f7f5f3","#09060c"],
    debut:    ["Papier collé",      "#7e1010","#f3eeea","#dc3641","#131316"],
    bronze:   ["Ambre",             "#27150d","#dfa912","#ffc742","#130f0c"],
    sceau:    ["Sceau",             "#305b30","#fffdfa","#ff9911","#ed1114"],
    cash:     ["Orange sur bleu",   "#173681","#e7970d","#ffb738","#120e09"],
    papier:   ["Carnet",            "#efeae3","#211c1a","#e63617","#fffbf4"],
    question: ["Carton jaune",      "#efeae3","#f8f7f5","#f6b810","#63291a"],
    cadre:    ["Cadre",             "#451318","#f8f7f5","#e2d8d1","#211f1f"],
    ciel:     ["Générique",         "#77b8e9","#100e10","#fc3035","#fffdf7"],
    nuit:     ["Nuit et citron",    "#11192a","#ffdf45","#fff5cc","#30240d"],
    menthe:   ["Menthe et encre",   "#102a26","#c1ffe0","#ffce84","#08140f"],
    brique:   ["Brique et ivoire",  "#8a151b","#fff3cf","#ffd554","#310b12"],
    clair:    ["Ivoire et marine",  "#faf2df","#142035","#ad2020","#fdf3cf"],
    cobalt:   ["Cobalt et glace",   "#192775","#e5f5ff","#74f3ff","#080e32"]
  };
  const palettes = Object.fromEntries(Object.entries(nuances).map(([id,[nom,fond,texte,accent,plaque]]) =>
    [id,{nom,fond,texte,accent,plaque}]));
  function luminance(hex) {
    const rgb = [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255)
      .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
    return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
  }
  function contraste(a,b) {
    const x=luminance(a), y=luminance(b);
    return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
  }
  // Mesurer uniquement les surfaces en contact. Ni l'ombre ni la vidéo ne sont évaluées ici.
  function paires(config) {
    const {couleurs:c,id}=config;
    const liste = {
      cartes:[["texte","accent"],["texte","fond"]],
      dates:[["texte","fond"],["accent","plaque"]],
      collage:[["texte","accent"],["plaque","texte"]],
      tampon:[["accent","plaque"],["texte","fond"]],
      carton:[["texte","accent"],["plaque","accent"]],
      cadres:[["texte","plaque"]],
      legende:[["texte","plaque"]]
    }[id] || (['impact','cascade','vente','prix','bloc','carnet','indice'].includes(id)
      ? [['texte','fond']] : id==='vague' ? [['accent','fond']] : [['texte','fond'],['accent','fond']]);
    return liste.map(([a,b])=>({a,b,rapport:contraste(c[a],c[b])}));
  }
  Object.assign(V32,{palettes,contraste,paires});
})();
