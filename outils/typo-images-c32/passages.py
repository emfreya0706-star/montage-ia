"""Planche interactive privée de huit passages, construite avec les vraies images."""
import argparse
import base64
import csv
import json
from pathlib import Path
import cv2 as cv

# Les bornes sont inclusives et les images numérotées depuis zéro.
WINDOWS = [
    (26,266,290,411,435,'Déchirer la page',
     'La partie haute de la note reste en place. Le bas se détache et découvre un mot rouge.',
     'Le papier emporte « intuitive ». Le rouge apparaît sur « proactive » après la pause.'),
    (27,89,117,47,75,'Écrire avec la lumière',
     'Le point se déplace vers la droite. Les lettres reviennent dans son sillage.',
     'Une seule lumière écrit « J’observe » et termine sa course en point final.'),
    (28,337,357,86,106,'Compléter la ligne',
     'Le dernier mot remonte depuis le bas pendant que le début reste à gauche.',
     '« mes » garde sa place. « habitudes » rejoint la ligne en deuxième temps.'),
    (29,100,132,0,32,'Assembler les lettres',
     'Les lettres prennent la place de fragments photographiques avant de s’aligner.',
     'Les lettres de « CONSCIENCE » arrivent de deux hauteurs. Le fond reste stable.'),
    (30,7,27,283,310,'Passer derrière le sujet',
     'Une silhouette sépare les capitales du fond et celles du premier plan.',
     '« LE MONDE » passe derrière les cheveux. La ligne en italique vient devant le pull.'),
    (31,237,253,153,173,'Réduire le curseur',
     'La largeur du bloc blanc passe de 80 à 7 pixels entre les images 239 et 252.',
     'Le curseur à droite de « pensées » reprend la courbe mesurée, avec une échelle réduite.'),
    (32,472,503,398,456,'Éviter un faux palier',
     'Les trois chiffres du collage forment encore 200 quand le sous-titre indique déjà 230 %.',
     'La rature maintient la négation. Le remplacement se fait en un geste sans mot intermédiaire.'),
    (33,235,260,212,239,'Garder un point fixe',
     'Un pictogramme entre parenthèses sert de pivot aux deux morceaux de phrase.',
     'Le symbole de groupe prend place entre « mon » et « entourage ».')
]

HTML = """<!doctype html>
<html lang="fr"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Les huit références · Étude de typographie</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#101113;color:#fcfcff;font:16px system-ui}
main{width:min(980px,94%);margin:24px auto}
header,nav,section,.controls{display:flex;align-items:center;gap:10px}
header{justify-content:space-between;color:#bfbcd3;font-weight:650;font-size:12px;letter-spacing:.1em}
h1{font-size:clamp(24px,4vw,40px);letter-spacing:-.04em;margin:14px 0}
nav{margin-bottom:16px;gap:6px}
button{background:#23242a;border:1px solid #3c3d46;border-radius:8px;color:#f9f8ff;
font:600 14px system-ui;cursor:pointer;padding:10px 6px;min-width:0;flex:1}
button[aria-pressed=true],#play{background:#d5cbff;color:#15121c}
section{align-items:stretch;gap:16px}article{width:50%;min-width:0}
strong{font-size:14px}output{font:13px monospace;color:#d5cbff}
img{width:100%;height:min(46vh,58vw);object-fit:contain;background:#070708;border-radius:10px;display:block;margin:10px 0}
article div{display:flex;align-items:center;justify-content:space-between}
p{color:#cccbd3;font-size:15px;line-height:1.42;margin:10px 0}
footer{font-size:12px;color:#aaa9b3;margin-top:12px}
input{width:100%;accent-color:#ccc0ff;margin:10px 0 15px}
@media(max-width:620px){main{margin:14px auto}nav{gap:3px}button{font-size:12px;padding:9px 1px}section{gap:8px}article div{display:grid;gap:4px}p{font-size:13px}header{font-size:10px}img{height:79vw}output{font-size:12px}}
</style>
<main>
<header><span>ÉTUDE DE TYPOGRAPHIE</span><span>V26 – V33</span></header>
<h1 id="title"></h1>
<nav aria-label="Référence"></nav>
<section>
<article><div><strong id="ref"></strong><output id="rl"></output></div>
<img id="ri" alt="Capture de la référence"><p id="rd"></p></article>
<article><div><strong>Essai sur la prise</strong><output id="dl"></output></div>
<img id="di" alt="Capture de la version codée"><p id="dd"></p></article>
</section>
<input type="range" min="0" step="1" id="bar" aria-label="Image du passage">
<div class="controls"><button id="prev">−1 image</button><button id="play">Lire au ralenti</button><button id="next">+1 image</button></div>
<footer>Comparaison silencieuse. Le curseur avance d’une image de référence à la fois. Les deux passages sont alignés par progression, chacun avec son propre temps dans la vidéo.</footer>
</main>
<script>
const clips=__DATA__, $=id=>document.getElementById(id)
let clip,n,timer=null
function draw(x){
 n=Math.min(Math.max(0,x),clip.left.length-1)
 $('bar').value=n
 const j=Math.round(n*(clip.right.length-1)/(clip.left.length-1))
 for(const [k,z] of [['r',clip.left[n]],['d',clip.right[j]]]){
  $(k+'i').src='data:image/jpeg;base64,'+z[2]
  $(k+'l').textContent='#'+z[0]+' · '+z[1].toFixed(3).replace('.',',')+' s'
 }
}
function stop(){clearInterval(timer);timer=null;$('play').textContent='Lire au ralenti'}
function change(i){
 stop()
 clip=clips[i]
 $('title').textContent=clip.title
 $('ref').textContent='Référence '+clip.v
 $('rd').textContent=clip.a
 $('dd').textContent=clip.b
 $('bar').max=clip.left.length-1
 document.querySelectorAll('nav button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
 draw(Math.floor((clip.left.length-1)*.65))
}
clips.forEach((v,i)=>{
 const btn=document.createElement('button')
 btn.textContent=v.v;btn.onclick=()=>change(i);document.querySelector('nav').append(btn)
})
function go(x){stop();draw(x)}
$('prev').onclick=()=>go(n-1)
$('next').onclick=()=>go(n+1)
$('bar').oninput=e=>go(Number(e.target.value))
$('play').onclick=()=>{
 if(timer!==null){stop();return}
 draw(0)
 $('play').textContent='Pause'
 timer=setInterval(()=>{draw(n+1);if(n===clip.left.length-1)stop()},125)
}
document.addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(n+(e.key==='ArrowRight'?1:-1))}
})
change(0)
</script></html>"""


def jpeg(img):
    h,w = img.shape[:2]
    k = min(640/w, 640/h)
    thumb = cv.resize(img,(round(w*k),round(h*k)),interpolation=cv.INTER_AREA)
    ok, result = cv.imencode('.jpg',thumb,[cv.IMWRITE_JPEG_QUALITY,88])
    if not ok:
        raise RuntimeError('Compression impossible')
    return base64.b64encode(result).decode('ascii')


def create(folder, mp4, dest):
    if any((p / '.git').exists() for p in dest.resolve().parents):
        raise ValueError('Lecteur privé à créer hors du dépôt')
    cv.setNumThreads(1)
    video = cv.VideoCapture(str(mp4))
    if abs(video.get(cv.CAP_PROP_FPS)-30)>.001:
        raise ValueError('Rendu attendu à 30 i/s')
    targets = {i for _,_,_,a,b,*_ in WINDOWS for i in range(a,b+1)}
    encoded = {}
    for i in range(457):
        if not video.grab():
            raise ValueError('Rendu incomplet')
        if i in targets:
            encoded[i] = jpeg(video.retrieve()[1])
    video.release()
    data = []
    for v,start,end,a,b,title,ref,render in WINDOWS:
        root = folder / f'{v-26:03d}-V{v}'
        with (root/'images.csv').open(encoding='utf-8') as f:
            times = [float(row['temps_relatif_s']) for row in csv.DictReader(f)]
        left = [[i,times[i],jpeg(cv.imread(str(root/f'{i:06d}.png')))] for i in range(start,end+1)]
        right = [[i,i/30,encoded[i]] for i in range(a,b+1)]
        data.append(dict(v=f'V{v}',title=title,a=ref,b=render,left=left,right=right))
    with dest.open('x',encoding='utf-8') as output:
        output.write(HTML.replace('__DATA__',json.dumps(data)))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ['captures','rendu','destination']:
        parser.add_argument(name,type=Path)
    args = parser.parse_args()
    create(args.captures,args.rendu,args.destination)
