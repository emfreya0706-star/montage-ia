// node outils/tri-ui-c59a.mjs > tri.html (ou argument de sortie sous Windows)
import {writeFileSync} from 'node:fs'
const html = `<!doctype html><html lang="fr"><meta charset=utf-8>
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Montage IA · Tri des messages</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#11141a;color:white;font:15px Arial;display:grid;place-content:center;min-height:100dvh}
main{width:min(100vw,calc((100dvh - 108px)*.5625));min-width:260px}
#scene{font-size:1cqw;aspect-ratio:9/16;overflow:hidden;position:relative;color:#172538;background:radial-gradient(ellipse at 0 75%,#8cb3f7,transparent 58%),radial-gradient(ellipse at 100% 45%,#a7e3da,transparent 56%),linear-gradient(155deg,#faf8f6,#dddffa);container-type:inline-size}
#scene *{position:absolute}#scene section{inset:0;font-size:4cqw}
#word{font:bold 31cqw Arial;letter-spacing:-2cqw;top:19%;width:100%;text-align:center}
#cover{width:100%;bottom:0}#clip{width:100%;height:100%;object-fit:cover}
#mail{perspective:160cqw}#stack{inset:0;transform-style:preserve-3d}
header{left:7%;top:19%;font:bold 9cqw Arial;letter-spacing:-.5cqw;white-space:nowrap}
.row{left:6%;width:88%;height:24cqw;border-radius:5cqw;background:linear-gradient(125deg,#fff,#f8fbffdf);border:1px solid white;box-shadow:0 2cqw 6cqw #233f7120,0 .5cqw 1cqw #1725380d}
.row i{top:6cqw;left:4cqw;font: bold 5cqw/12cqw Arial;text-align:center;border-radius:50%;width:12cqw}
.row small,.row strong{left:20cqw;white-space:nowrap}
.row small{top:5cqw;color:#56657a;font-size:3.6cqw}
.row strong{top:11cqw;font-size:4.8cqw;letter-spacing:-.18cqw}
#tag{right:3cqw;top:9cqw;color:#075849;background:#c6f6e6;border-radius:6cqw;padding:1.6cqw 2.2cqw;font:bold 3.25cqw Arial}
#sim{bottom:5%;width:100%;text-align:center;font: bold 2.7cqw Arial;letter-spacing:.55cqw;color:#324862;text-shadow:0 1px 5px #192944}
nav{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:9px 4px}
input[type=range]{width:100%;accent-color:#9ce7d9}button,label{background:#2c3440;color:white;padding:9px;border:none;border-radius:9px;cursor:pointer;font:13px Arial}
output{margin-left:auto;font:12px monospace}
</style>
<main><div id="scene">
<section id="intro"><div id="word">TRIER</div>
<svg id="cover" viewBox="0 0 400 490"><defs><linearGradient id="coat" x2="1" y2="1"><stop stop-color="#415676"/><stop offset="1" stop-color="#0e182e"/></linearGradient></defs>
<path fill="#273650" d="M0 490V395Q0 323 115 285L155 257V212Q112 183 118 92Q116 16 200 16Q284 16 282 92Q288 183 245 212V257L285 285Q400 323 400 395V490Z"/>
<path fill="url(#coat)" d="M0 490V395Q0 322 136 273Q200 345 264 273Q400 322 400 395V490Z"/>
<text x="200" y="385" fill="white" text-anchor="middle" font-size="13" letter-spacing="2">PLAN PRÉSENTATEUR</text></svg>
<video id="clip" muted playsinline hidden></video></section>
<section id="mail"><div id="stack"><header id="heading"></header></div></section>
<div id="sim">SIMULATION</div></div>
<nav><input aria-label="Temps" type="range" id="seek" min="0" max="6800" step="1">
<button id="play">Pause</button><button id="again">↺</button><button id="toggle">Sans titre</button>
<label>Plan détouré<input hidden id="file" type="file" accept="video/webm"></label><output id="time"></output></nav></main>
<script>
const el=id=>document.getElementById(id)
const rows=[['Lou','Planning','#b9eee0'],['Ana','Devis studio','#ddd4ff'],['Paul','Réunion','#ffe0c6']].map(([name,subject,color],i)=>{
 const row=document.createElement('div')
 row.className='row'
 row.style.top=(50+(i-1)*15)+'%'
 row.innerHTML='<i style="background:'+color+'">'+name[0]+'</i><small>'+name+'</small><strong>'+subject+'</strong>'+(i===1?'<span id="tag">✓ Clients</span>':'')
 el('stack').append(row)
 return row
})
const video=el('clip')
let titleOn=true, t=0, running=false, start, frame
const ease=(time,delay,length)=>{const x=Math.min(1,Math.max(0,(time-delay)/length));return x*x*(3-2*x)}
function draw(ms){
 t=Math.max(0,Math.min(ms,6800))
 el('seek').value=t
 el('time').value=(t/1000).toFixed(2)+' s'
 el("sim").style.color=t<1800?"white":"#324862"
 el('intro').hidden=t>=1800
 el('mail').hidden=t<1800
 const enter=1-Math.pow(1-Math.min(t/600,1),3)
 el('word').style.transform='translateX('+(-105*(1-enter))+'%) rotate('+(-12*(1-enter))+'deg)'
 el('word').hidden=!titleOn
 if(video.readyState && t<1800 && !video.seeking) video.currentTime=Math.min(video.duration,t/1000)
 const settle=ease(t,1800,560), focus=ease(t,2550,820), label=ease(t,3800,350), exit=ease(t,4800,520)
 el('stack').style.transform='rotateY('+(-13*(1-settle))+'deg) rotateX('+(10*(1-settle))+'deg) scale('+(.88+.12*settle)+')'
 el('heading').textContent=exit<.5?'Réception':'Clients'
 el('heading').style.opacity=Math.abs(1-2*exit)
 el('heading').style.transform='translateY('+(-12*Math.sin(exit*Math.PI))+'%)'
 rows.forEach((row,i)=>{
  const main=i===1
  row.style.opacity=main?1:(1-exit)*(1-.48*focus)
  row.style.transform='translateY('+(-50+(i-1)*exit*75)+'%) translateZ('+(main?focus*7:-focus*7)+'cqw)'
 })
 el('tag').style.opacity=label
 el('tag').style.transform='scale('+(.65+.35*label+.08*Math.sin(label*Math.PI))+')'
}
function pause(){running=false;cancelAnimationFrame(frame);el('play').textContent=t===6800?'Rejouer':'Lire'}
function tick(now){draw(now-start);if(t<6800)frame=requestAnimationFrame(tick);else pause()}
function play(){pause();running=true;start=performance.now()-(t===6800?0:t);el('play').textContent='Pause';frame=requestAnimationFrame(tick)}
el('play').onclick=()=>running?pause():play()
el('again').onclick=()=>{draw(0);play()}
el('seek').oninput=e=>{draw(+e.target.value);pause()}
el('toggle').onclick=()=>{titleOn=!titleOn;el('toggle').textContent=titleOn?'Sans titre':'Avec titre';draw(0);play()}
el('file').onchange=e=>{
 const file=e.target.files[0];if(!file)return
 video.onloadeddata=()=>{video.hidden=false;el('cover').hidden=true;draw(0);play()}
 if(video.src)URL.revokeObjectURL(video.src)
 video.src=URL.createObjectURL(file)
}
draw(0);play()
</script></html>`
if(process.argv[2])writeFileSync(process.argv[2],html)
else process.stdout.write(html)
