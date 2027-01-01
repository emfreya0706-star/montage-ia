const $=s=>document.getElementById(s),ctx=$('c').getContext('2d',{alpha:false});
const available=fonts.map((_,i)=>present(ctx,i));
const sets=[studies,names,fonts,pal,places],labels=['Études','Animations','Polices','Palettes','Placements'];
const nums=['x','y','width','start','dur'],cols=['bg','ink','hi'];
let tab=0,page=0,scene=0,frame=0,running=false,stamp=0,raf=0,tiles=[],config;
const pad=n=>('0'+n).slice(-2);
function contrast(a,b){
 const lum=hex=>hex.slice(1).match(/../g).map(q=>parseInt(q,16)/255).reduce((acc,c,i)=>acc+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4),0);
 const l=lum(a),r=lum(b);return (max(l,r)+.05)/(min(l,r)+.05)
}
function colors(i){return pal[i].slice(1).map(s=>'#'+s)}
function position(i){const [,x,y,width,align]=places[i];return {x,y,width,align,pos:i}}
function shot(index,j){
 const a=studies[index], [pre,word,id]=a[2+j].split('|');
 return {pre,word,id:+id,font:a[5],sub:a[6],palette:a[7],colors:colors(a[7]),...position(a[8]),start:2,dur:17}
}
function moment(i,n){
 const j=min(2,Math.floor(n/50)),p=shot(i,j),local=n%50;
 return {p,local,fade:1-smooth((local-45)/6)}
}
function options(){return {scene,config:{...config}}}
function paint(g,n,o){
 if(o.scene<0){drawOn(g,n,o.config);return}
 const {p,local,fade}=moment(o.scene,n);drawOn(g,local,p);
 layer(g,()=>{g.globalAlpha=1-fade;g.fillStyle=p.colors[0];g.fillRect(0,0,1080,1920)})
}
function draw(n,o){paint(ctx,n,o)}
function render(n){
 frame=n;draw(n,options());$('seek').value=n;
 $('clock').textContent=(n/30).toFixed(2).replace('.',',')+' s';
 if(scene>=0 && config.id!==moment(scene,n).p.id){config=moment(scene,n).p;sync()}
}
function tick(t){if(!running)return;let n=Math.floor(max(0,t-stamp)*.03*+$('rate').value)%150;if(n!==frame){render(n);thumbs(n)}raf=requestAnimationFrame(tick)}
function play(on){cancelAnimationFrame(raf);running=on;$('play').textContent=on?'Pause':'Lecture';if(on){stamp=performance.now()-frame/(.03*+$('rate').value);raf=requestAnimationFrame(tick)}}
function replay(){render(0);play(true)}
function selected(){return [scene,config.id-1,config.font,config.palette,config.pos][tab]}
function sync(){
 const p=config;
 for(let id of [...nums,'font','sub','pre','word','align','palette','pos'])$(id).value=p[id];
 $('action').value=p.id;
 cols.forEach((k,i)=>$(k).value=p.colors[i]);
 for(let k of nums)$(k+'o').value=k==='start'||k==='dur'?(p[k]/30).toFixed(2).replace('.',',')+' s':p[k]+' %';
 let r=p.colors.slice(1).map(v=>contrast(v,p.colors[0]));
 $('status').textContent='Contraste du texte '+r[0].toFixed(1)+' · accent '+r[1].toFixed(1)+(min(...r)<4.5?' · vérifier la lisibilité':'')+(!available[p.font]||!available[p.sub]?' · police de repli probable':'');
 $('title').textContent=scene>=0?studies[scene][0]+' · '+studies[scene][1]:p.id?names[p.id-1][0]:'Coupe directe';
 $('use').textContent=scene>=0?studies[scene].slice(2,5).map(s=>names[+s.split('|')[2]-1][0]).join('  /  '):p.id?names[p.id-1][1]+' · '+fonts[p.font][0]:'Observer la lecture sans animation du mot.';
 tiles.forEach(t=>t.b.setAttribute('aria-pressed',t.i===selected()))
}
function customize(kind,i){
 if(kind===0){scene=i;config=shot(i,0)}
 else{
  scene=-1;
  if(kind===1)config.id=i+1;
  if(kind===2)config.font=i;
  if(kind===3){config.palette=i;config.colors=colors(i)}
  if(kind===4)Object.assign(config,position(i))
 }
 sync();replay()
}
function deck(){
 const data=sets[tab];tiles=[];$('deck').replaceChildren();
 Array.from($('tabs').children).forEach((b,i)=>b.setAttribute('aria-pressed',tab===i));
 for(let i=page*6;i<min(data.length,page*6+6);i++){
  const b=document.createElement('button'),a=document.createElement('canvas'),num=document.createElement('small'),name=document.createElement('strong');
  a.width=420;a.height=212;b.className='tile';
  num.textContent=tab===0?'ÉTUDE '+data[i][0]:pad(i+1)+(tab===2?' · '+fonts[i][2]:'');
  name.textContent=data[i][tab===0?1:0]+(tab===2&&!available[i]?' *':'');
  b.append(a,num,name);b.onclick=()=>customize(tab,i);$('deck').append(b);
  tiles.push({i,b,g:a.getContext('2d',{alpha:false})})
 }
 $('page').textContent=(page+1)+' / '+Math.ceil(data.length/6);sync();thumbs(0)
}
function thumbs(n){
 if(n%2&&running)return;
 for(let {i,g} of tiles)layer(g,()=>{
  const base=shot(0,0),j=Math.floor(n/50),p=tab===0?shot(i,j):{...base,font:4,sub:1,pre:'',word:'Élan',id:0,palette:0,colors:colors(0)};
  if(tab===1){p.id=i+1;p.word=names[i][2];p.font=[0,2,4,9,15,6][i%6];p.colors=colors([0,1,2,3,11,13][i%6])}
  if(tab===2){p.font=i;p.word='Élan 21';p.colors=colors(1)}
  if(tab===3){p.colors=colors(i);p.pre='Nuance';p.word='Aa'}
  if(tab===4){
    const [,X,Y,W]=places[i];g.fillStyle='#e5e6e0';g.fillRect(0,0,420,212);g.translate(155,8);g.fillStyle='#11282b';g.fillRect(0,0,110,196);
    g.fillStyle='#a4f0ca';g.fillRect((X-W/2)*1.1,Y*1.96-6,W*1.1,12);
    g.fillStyle='#213b33';g.font='21px Segoe UI';g.fillText(X+' %',-112,104);g.fillText(Y+' %',160,104);return
  }
  p.x=50;p.y=p.pre?54:50;p.width=75;p.align=0;p.dur=22;
  g.scale(420/1080,420/1080);g.translate(0,212*1080/840-960);drawOn(g,n%50,p)
 })
}
for(let [id,list] of Object.entries({font:fonts,sub:fonts,palette:pal,pos:places,action:[['Coupe directe'],...names]}))
 list.forEach((a,i)=>$(id).add(new Option(a[0]+(['font','sub'].includes(id)&&!available[i]?' *':''),i)));
labels.forEach((label,i)=>{const btn=document.createElement('button');btn.textContent=label+' '+sets[i].length;btn.onclick=()=>{tab=i;page=0;deck()};$('tabs').append(btn)});
function turn(d){const k=Math.ceil(sets[tab].length/6);page=(page+d+k)%k;deck()}
$('prev').onclick=()=>turn(-1);$('next').onclick=()=>turn(1);
$('play').onclick=()=>play(!running);$('again').onclick=replay;
$('seek').oninput=()=>{play(false);render(+$('seek').value);thumbs(frame)};
$('freeze').onclick=()=>{scene=-1;sync();replay()};
$('json').onclick=()=>{
 const body={format:'Montage IA / atlas 1',fps:30,images:150,plans:(scene<0?[config]:[0,1,2].map(i=>shot(scene,i))).map((p,i)=>({...p,origine:i*50,police:fonts[p.font][0],soutien:fonts[p.sub][0],animation:p.id?names[p.id-1][0]:'Coupe'}))};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(body,null,2)],{type:'application/json'}));a.download='atlas-essai.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
};
document.querySelectorAll('section select,section input').forEach(el=>el.oninput=()=>{
 const k=el.id;if(k==='rate'){play(running);return}
 scene=-1;let p=config;
 if(k==='palette'){p.palette=+el.value;p.colors=colors(p.palette)}
 else if(k==='pos')Object.assign(p,position(+el.value));
 else if(cols.includes(k))p.colors[cols.indexOf(k)]=el.value;
 else if(k==='word'||k==='pre')p[k]=el.value;
 else p[k==='action'?'id':k]=+el.value;
 if(['x','width','y','align'].includes(k))p.pos=-1;
 if(cols.includes(k))p.palette=-1;
 p.x=max(5+p.width/2,min(95-p.width/2,p.x));
 sync();if(['action','start','dur'].includes(k))replay();else render(max(30,frame))
});
config=shot(0,0);deck();replay();