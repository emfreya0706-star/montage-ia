// node outils/cascade-d82e.mjs > cascade.html
// Icônes Lucide, licence intégrée
process.stdout.write(String.raw`<!doctype html><meta charset=utf-8><title>Courrier</title>
<style>
*{box-sizing:border-box}
body{margin:0;overflow:hidden;background:#d3eaff;font:16px Arial;color:#102444}
main{position:absolute;width:480px;height:854px;top:50%;left:50%;margin:-427px -240px;overflow:hidden;perspective:950px;background:radial-gradient(ellipse at 74% 26%,white,transparent 54%),linear-gradient(155deg,#9ccafa,#ddf7ff 46%,#acccff)}
.wave{position:absolute;width:1150px;height:940px;border-radius:46%;background:linear-gradient(115deg,#fbffff,#75eeff 23%,#337ffe 47%,#3048db);box-shadow:inset 0 3px 10px white,0 -32px 90px #277ffb44;top:680px;left:-260px}
#rig,#box{position:absolute;inset:0;transform-style:preserve-3d}
#box{inset:157px 45px;border-radius:42px;background:linear-gradient(130deg,#ffffffee,#e6f2ffdd);border:2px solid white;box-shadow:0 5px 1px #bbdaf8,0 16px 26px #18479429,0 56px 82px #16479640}
header,footer,article,span,b,#tag{display:flex;align-items:center}
header{margin:24px 22px;gap:15px;font-size:22px;font-weight:bold}
svg{width:21px;height:21px;stroke-width:1.8}
b{justify-content:center;width:44px;height:44px;border-radius:14px;color:white;background:linear-gradient(#53d9ff,#085afd);box-shadow:inset 0 2px 3px #ffffff99,0 4px 10px #005bff40}
b svg{width:27px;height:27px}
header svg:nth-last-child(2){margin-left:auto}
article{position:absolute;left:14px;top:93px;width:358px;height:84px;border-radius:22px;background:linear-gradient(118deg,white,#f7fbff);box-shadow:0 2px 1px #ccdff5,0 6px 15px #25588e14;gap:13px;padding:15px;border:1px solid white}
span{width:49px;height:49px;border-radius:17px;justify-content:center;color:white;box-shadow:inset 0 2px 4px #ffffff88,0 4px 8px #24548820;background:linear-gradient(155deg,var(--a),var(--b))}
span svg{height:29px;width:29px;stroke:none;fill:white}
strong{font-size:17px}small{display:block;margin-top:6px;color:#596f89;font-size:14px}
aside{margin-left:auto;text-align:right;font-size:12px;color:#68809a}
aside svg{display:block;margin:8px 0 0 auto;width:16px;height:16px}
footer{position:absolute;bottom:15px;left:28px;right:20px;justify-content:space-between;color:#748aab}
footer svg:first-child{color:#0467ff}
#folder{position:absolute;left:4px;top:210px;width:378px;height:145px;background:linear-gradient(135deg,#47caff,#1763ff 62%,#1038db);border-radius:25px;box-shadow:inset 0 2px 3px #fff9,0 5px #1853d9,0 24px 36px #1248c451;color:white}
#folder:before{content:'';position:absolute;width:146px;height:32px;top:-15px;left:0;background:#47caff;border-radius:20px 30px 0 0}
#tag{position:absolute;top:1px;left:20px;gap:9px;font-weight:bold;width:338px}
#tag svg:last-child{margin-left:auto}

.wave{display:none}
main{background:linear-gradient(142deg,#becde0,#fdfcfa 27%,#d1deec 43%,#a8bcd6 66%,#eefaff 87%)}
section,i{position:absolute;top:93px;left:14px;width:358px;height:84px;transform-style:preserve-3d}
i{background:#233956;border-radius:16px}
article,section div{position:absolute;inset:0;border-radius:16px;box-shadow:none;backface-visibility:hidden}
section div{backface-visibility:visible}
#box{background:linear-gradient(135deg,#fff,#d0dfed 50%,#f5faff)}
</style>
<main><div class=wave></div><div class=wave></div><div id=rig><div id=box></div></div></main>
<script>
const icons={"folder": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />\n</svg>\n", "pen-line": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M13 21h8\" />\n  <path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" />\n</svg>\n", "check": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M20 6 9 17l-5-5\" />\n</svg>\n", "paperclip": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551\" />\n</svg>\n", "sliders-horizontal": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />\n</svg>\n", "inbox": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\" />\n  <path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\" />\n</svg>\n", "search": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />\n</svg>\n", "archive": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" />\n  <path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" />\n  <path d=\"M10 12h4\" />\n</svg>\n", "mail": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" />\n  <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />\n</svg>\n", "send": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" />\n  <path d=\"M20.7 3.3 9.34 14.66\" />\n</svg>\n", "star": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />\n</svg>\n"}
const icon=k=>icons[k]
const data=[
['Orbit','Réunion d’équipe','10:24','#a483ff','#5839ee','<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="12" ry="5" transform="rotate(-40 12 12)" fill="none" stroke="white" stroke-width="2"/>'],
['Ana Martin','Devis studio','10:18','#ffb344','#ff503e','<path d="M1 20 10 3h4l9 17h-6L12 10 7 20Z"/><circle cx="12" cy="18" r="2"/>'],
['Forma','Nouvelle collection','09:46','#42e7cb','#009486','<path d="M3 3h18a8 8 0 0 1-8 8H3zm0 10h10A10 10 0 0 1 3 23Z"/>'],
['Pulse','Bilan de la semaine','08:32','#ff91bc','#eb2b78','<path d="M2 13h5l3-9 4 16 3-9h5" fill="none" stroke="white" stroke-width="3" stroke-linejoin="round"/>']]
box.innerHTML='<header><b>'+icon('mail')+'</b>Réception'+icon('search')+icon('sliders-horizontal')+'</header><div id=folder><div id=tag>'+icon('folder')+'Clients'+icon('check')+'</div></div>'+data.map(([name,title,time,a,b,logo],i)=>'<article><span style="--a:'+a+';--b:'+b+'"><svg viewBox="0 0 24 24">'+logo+'</svg></span><strong>'+name+'<small>'+title+'</small></strong><aside>'+time+icon(i===1?'paperclip':'star')+'</aside></article>').join('')+'<footer>'+['inbox','send','archive','folder'].map(icon).join('')+'<b>'+icon('pen-line')+'</b></footer>'
const rows=document.querySelectorAll('article'),waves=document.querySelectorAll('.wave')
const cards=Array.from(rows,(row,i)=>{
 const body=document.createElement('section')
 row.replaceWith(body)
 const tint=data[i][4]
 const front=row.cloneNode(true)
 front.querySelector('strong').innerHTML=data[i][0]+'<small>Nouveau message</small>'
 front.querySelector('span').innerHTML=icon('mail')
 front.querySelector('span').style.background=tint
 front.querySelector('span svg').style.cssText='fill:none;stroke:white'
 const shadow=document.createElement('i')
 box.append(shadow)
 for(let j=-4;j<=4;j+=2){
  const slice=document.createElement('div')
  slice.style.cssText='background:'+tint+';transform:translateZ('+j+'px)'
  body.append(slice)
 }
 body.append(front,row)
 front.style.transform='translateZ(5px)'
 row.style.transform='rotateX(180deg) translateZ(5px)'
 return {body,shadow,front,row,tint}
})
function draw(t){
 const ease=(a,d)=>{let x=Math.min(1,Math.max(0,(t-a)/d));return x*x*x*(10+x*(-15+6*x))}
 const zoom=ease(0,1.3)-ease(3,1.6),focus=ease(4,1.1),land=ease(5.1,1.45),peak=focus-land
 const sweep=ease(.75,2.8)
 rig.style.transform='translate3d('+((37-68*sweep)*zoom-14*peak)+'px,'+((125-153*sweep)*zoom-45*land)+'px,'+(138*zoom+35*peak-27*land)+'px) rotateZ('+(-5-19*zoom+8*land)+'deg) rotateX('+(16+34*zoom-11*land)+'deg) rotateY('+(-8+12*zoom+20*peak)+'deg)'
 cards.forEach(({body,shadow,front,row,tint},i)=>{
 const turn=ease(.75+.53*i,1.12)
 const rise=ease(.38+.11*i,.95)-ease(3.25+.09*i,.95)
 const arc=Math.sin(Math.PI*turn)
 const hero=i===1
 const z=9+rise*(41+6*i)+60*arc+(hero?139*peak+19*land:0)
 const y=i*92+(i-1.5)*27*rise+(hero?80*peak+76*land:i>1?87*focus:-18*peak)
 const x=hero?-17*peak:0
 body.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px) rotateX('+(-180*turn-10*arc)+'deg)'
 shadow.style.transform='translate3d('+(x+z*.12)+'px,'+(y+z*.43)+'px,1px) scaleY('+(1-.56*arc)+')'
 shadow.style.boxShadow='0 0 '+(6+z*.25)+'px '+(z*.04)+'px #233956'
 shadow.style.opacity=.23-.00075*z
 const shine=100-90*arc
 front.style.background=row.style.background='linear-gradient(118deg,#eaf0f8,white '+shine+'%,#edf2fa)'
 })
 const f=ease(4.62,1.15),s=ease(6.06,.52)
 folder.style.transform='translate3d(0,'+(45*(1-f))+'px,14px) scale('+(0.16+.84*f)+','+(.24+.76*f)+')'
 folder.style.opacity=f
 tag.lastElementChild.style.transform='scale('+(s+.25*Math.sin(Math.PI*s))+')'
 box.style.height=536+87*focus+'px'
}
function resize(){document.querySelector('main').style.transform='scale('+Math.min(innerWidth/480,innerHeight/854)+')'}
onresize=resize;resize()
let start=performance.now()
function tick(now){if(window.manual)return;draw(((now-start)/1000)%7.5);requestAnimationFrame(tick)}
requestAnimationFrame(tick)
</script>
<!-- ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 -->
`);
