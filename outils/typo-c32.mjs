/* node outils/typo-c32.mjs > typo.html */
process.stdout.write(String.raw`
<!doctype html>
<html lang="fr">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Atelier typo · Montage IA</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#101114;color:#f6f6fa;font:16px system-ui;min-height:100vh;display:grid;place-items:center}
main{display:flex;gap:clamp(24px,6vw,90px);align-items:center;padding:28px}
svg{width:min(47vw,49vh);border-radius:19px;box-shadow:0 18px 70px #0007}
section{width:min(350px,40vw)}
small{color:#b9b3ff;letter-spacing:.17em;font-weight:700}
h1{font-size:36px;letter-spacing:-1.6px;margin:10px 0}
p{color:#bbbcc7;line-height:1.5}
label{display:block;margin:20px 0 8px}
button,input{font:inherit;color:inherit;background:#24262c;border:1px solid #41434b;border-radius:10px;padding:11px;cursor:pointer;min-width:0}
input{width:100%;accent-color:#bbb4ff}
input[type=text]{cursor:text}
input[type=color]{padding:3px;height:42px}
.row{display:flex;gap:10px}
.row>*{flex:1}
button:hover{border-color:white}
#play{background:#d3ceff;color:#141328;font-weight:bold}
@media(max-width:700px){main{flex-direction:column;padding:16px}svg{width:min(88vw,36vh)}section{width:88vw}}
</style>
<main>
<svg viewBox="0 0 360 640" role="img" aria-label="Titre animé derrière un portrait illustré">
<defs>
<radialGradient id="studio" cy=".43" r=".74"><stop id="glow" stop-color="#464854"/><stop offset="1" id="wall" stop-color="#131418"/></radialGradient>
<linearGradient id="shirt"><stop stop-color="#484751"/><stop offset=".55" stop-color="#262632"/><stop offset="1" stop-color="#16151e"/></linearGradient>
</defs>
<rect width="360" height="640" fill="url(#studio)"/>
<g font-family="Arial,sans-serif" fill="white" font-weight="bold">
<text x="20" y="35" font-size="10" letter-spacing="2">MONTAGE IA</text>
<text x="340" y="35" font-size="10" text-anchor="end">T2</text>
<text id="title" x="180" y="164" text-anchor="middle" font-size="104" letter-spacing="-4">TRIER</text>
</g>
<!-- Portrait vectoriel au premier plan, sans média externe. -->
<path fill="url(#shirt)" d="M0 640V482Q3 421 52 405L139 368H221L308 405Q357 421 360 482V640Z"/>
<path fill="#ac634c" d="M140 312H220V394Q180 447 140 394Z"/>
<path fill="#753e38" d="M140 322H220V366L140 394Z"/>
<path fill="#e29a70" d="M108 277Q84 246 94 290Q96 307 111 308Q126 365 180 373Q234 365 249 308Q264 307 266 290Q276 246 252 277V217H108Z"/>
<path fill="#bf7356" d="M180 219H250V302Q233 358 180 369L194 311H171L180 279Z"/>
<path fill="#231d26" d="M109 286L96 239Q73 220 100 207Q83 178 119 164Q128 149 154 166Q178 139 201 163Q234 148 239 164Q272 175 261 207Q285 222 261 243L251 285L242 232Q225 235 208 208Q167 236 120 230Z"/>
<path fill="#46333a" d="M97 227Q92 207 111 207Q98 183 131 192Q130 167 152 178Q178 154 189 170Q163 169 153 193Q118 187 97 227"/>
<path stroke="#32232a" stroke-width="7" stroke-linecap="round" fill="none" d="M126 259Q141 251 158 258M202 258Q219 251 234 259"/>
<g fill="#2a1d22"><circle cx="145" cy="275" r="5"/><circle cx="215" cy="275" r="5"/></g>
<path fill="#38262a" d="M110 298Q152 381 180 368Q215 370 250 298Q238 370 180 377Q120 366 110 298"/>
<path fill="#fff3e5" d="M156 328Q180 336 204 328Q183 352 156 328"/>
<path fill="#171721" d="M136 368L180 423L116 406L86 387ZM224 368L180 423L244 406L274 387Z"/>
<rect x="48" y="468" width="264" height="40" rx="9" fill="#090a0c" opacity=".84"/>
<text x="180" y="493" font-family="Arial,sans-serif" font-weight="bold" font-size="18" fill="white" text-anchor="middle">Cet agent trie mes e-mails.</text>
</svg>
<section>
<small>02.1.1 / TYPOGRAPHIE</small>
<h1>Le mot derrière</h1>
<p>Le titre entre en biais puis se redresse derrière les cheveux. Le sous-titre reste fixe.</p>
<label for="word">Mot à mettre en avant</label>
<input id="word" type="text" value="TRIER" maxlength="16">
<label>Palette</label>
<div class="row"><button id="white">Blanc graphite</button><button id="blue">Bleu nuit</button></div>
<div class="row"><label>Titre<input type="color" id="ink" value="#ffffff"></label><label>Fond<input type="color" id="bg" value="#131418"></label></div>
<label for="height">Position verticale</label>
<input id="height" type="range" min="135" max="245" value="164">
<label for="time">Défilement manuel · <output id="stamp"></output></label>
<input id="time" type="range" min="0" max="1800" value="1800">
<div class="row"><button id="play">▶ Rejouer</button><button id="hide">Sans titre</button></div>
</section>
</main>
<script>
const el=id=>document.getElementById(id), title=el('title')
let frame, hidden=false
function draw(){
 const t=Number(el('time').value), y=Number(el('height').value)
 const eased=1-Math.pow(1-Math.min(t/600,1),3)
 title.textContent=el('word').value.trim().toLocaleUpperCase('fr')
 title.setAttribute('y',y)
 title.setAttribute('fill',el('ink').value)
 title.setAttribute('opacity',hidden?0:Math.min(t/180,1))
 const scale=Math.min(1.16,316/Math.max(title.getComputedTextLength(),1))
 title.setAttribute('transform','translate('+(eased-1)*230+' 0) rotate('+(-12*(1-eased))+' 180 '+y+') translate(180 '+y+') scale('+scale+') translate(-180 '+(-y)+')')
 const color=el('bg').value
 el('wall').setAttribute('stop-color',color)
 el('glow').setAttribute('stop-color','rgb('+color.slice(1).match(/../g).map(v=>Math.min(255,parseInt(v,16)+45)).join(',')+')')
 el('stamp').value=(t/1000).toFixed(2).replace('.',',')+' s'
}
function visible(show){
 hidden=!show
 el('hide').textContent=hidden?'Avec titre':'Sans titre'
 draw()
}
function palette(ink,bg){
 el('ink').value=ink
 el('bg').value=bg
 visible(true)
}
el('white').onclick=()=>palette('#ffffff','#131418')
el('blue').onclick=()=>palette('#44c8ff','#020e29')
el('hide').onclick=()=>visible(hidden)
document.querySelectorAll('input').forEach(input=>input.oninput=()=>{
 cancelAnimationFrame(frame)
 draw()
})
el('play').onclick=()=>{
 cancelAnimationFrame(frame)
 visible(true)
 const start=performance.now()
 function step(now){
  el('time').value=Math.min(1800,now-start)
  draw()
  if(now-start<1800)frame=requestAnimationFrame(step)
 }
 frame=requestAnimationFrame(step)
}
draw()
</script>
</html>
`)
