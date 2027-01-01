function verifyAtlas(){
 play(false);
 const a=document.createElement('canvas');a.width=108;a.height=192;
 const g=a.getContext('2d',{willReadFrequently:true});g.scale(.1,.1);
 const assert=(ok,s)=>{if(!ok)throw Error(s)};
 let frames=0,visible=0;
 const ink=()=>{const r=g.getImageData(0,0,108,192).data;for(let i=4;i<r.length;i+=4)if(Math.abs(r[i]-r[0])+Math.abs(r[i+1]-r[1])+Math.abs(r[i+2]-r[2])>100)return true;return false};
 for(let i=0;i<fonts.length;i++)for(let id=1;id<=names.length;id++){
  const p={...shot(0,0),font:i,id,pre:'',word:'Élan',...position((i+id)%places.length),colors:colors((i+id)%pal.length)};
  for(const n of [4,11,24,144]){drawOn(g,n,p);frames++;if(n===24){assert(ink(),'vide '+[i,id]);visible++}}
 }
 const distinct=new Set();
 for(let id=1;id<=names.length;id++){
  const p={...shot(0,0),font:0,pre:'',word:'Élan',id};
  let k='';for(let n of [4,8,15]){drawOn(g,n,p);k+=a.toDataURL()}distinct.add(k);
 }
 assert(distinct.size===names.length,'gestes identiques');
 const ids=new Set();
 studies.forEach((s,i)=>{for(let j=0;j<3;j++)ids.add(shot(i,j).id);for(let n=0;n<150;n++)paint(g,n,{scene:i})});
 assert(ids.size===36,'gestes absents');
 let choices=0;
 for(let t=0;t<5;t++){
  tab=t;for(page=0;page<Math.ceil(sets[t].length/6);page++){deck();for(let tile of tiles){tile.b.click();play(false);render(20);assert(selected()===tile.i,'choix');choices++}}
 }
 let contrastMin=min(...pal.flatMap((p,i)=>colors(i).slice(1).map(t=>contrast(colors(i)[0],t))));
 assert(contrastMin>=4.5,'contraste');
 tab=page=0;customize(0,0);deck();play(false);render(26);thumbs(26);
 return {frames,visible,distinct:distinct.size,studies:studies.length,choices,contrastMin,fonts:available.filter(Boolean).length}
}
console.table(verifyAtlas());