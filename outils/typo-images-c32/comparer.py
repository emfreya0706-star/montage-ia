"""Lecteur autonome pour comparer deux séquences 720 x 1280 à 30 i/s."""
import argparse
import base64
import csv
import json
from pathlib import Path

import cv2 as cv
import numpy as np

PAGE = """<!doctype html>
<html lang="fr"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Étude de typographie · Avant et après</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#101014;color:#f5f4fc;font:16px system-ui}
main{width:min(94%,76vh,800px);margin:18px auto}
header,nav,.row{display:flex;align-items:center;justify-content:space-between;gap:8px}
header{margin-bottom:15px}small{letter-spacing:.14em;font-size:11px;color:#c9bfff;font-weight:750}
strong{font-variant-numeric:tabular-nums;font-size:14px}
figure{margin:0}img{display:block;width:100%}
.row{font-size:13px;font-weight:650;margin:8px 0}
.row span{width:50%}input{width:100%;margin:8px 0 12px;accent-color:#cebeff}
button{cursor:pointer;font:inherit;background:#262631;border:1px solid #444350;color:inherit;padding:9px 10px;border-radius:9px;flex:1}
button:hover{border-color:#d7c9ff}#play{color:#171320;background:#d0c2ff;font-weight:bold}
p{font-size:13px;color:#b8b8c8;line-height:1.5}
#marks{display:flex;gap:5px;flex-wrap:wrap;margin-top:12px}
#marks button{font-size:13px;white-space:nowrap;background:transparent}
@media(max-width:510px){button{font-size:13px;padding:10px 4px}strong{font-size:12px}small{font-size:10px}}
</style>
<main>
<header><small>TYPOGRAPHIE</small><strong id="pos"></strong></header>
<div class="row"><span>Prise originale</span><span>Essai en français</span></div>
<figure><img id="pair" alt="À gauche la vidéo brute et à droite la composition à la même image"></figure>
<input type="range" min="0" step="1" id="bar" aria-label="Numéro d’image">
<nav><button id="prev">−1 image</button><button id="play">Lire × 0,25</button><button id="next">+1 image</button></nav>
<div id="marks"></div>
<p>Comparaison silencieuse à 30 images/s. Utilise les flèches pour avancer ou reculer. Le fond du plan de droite est prolongé de 76 px vers le haut pour le passage du titre.</p>
</main>
<script>
const frames=__FRAMES__
const $=id=>document.getElementById(id)
let pos=20, timer=null
$('bar').max=frames.length-1
function draw(n){
 pos=Math.min(frames.length-1,Math.max(0,n))
 $('bar').value=pos
 $('pair').src='data:image/jpeg;base64,'+frames[pos]
 $('pos').textContent='Image '+pos+' / '+(frames.length-1)+'   ·   '+(pos/30).toFixed(3).replace('.',',')+' s'
}
function stop(){clearInterval(timer);timer=null;$('play').textContent='Lire × 0,25'}
function go(n){stop();draw(n)}
$('prev').onclick=()=>go(pos-1)
$('next').onclick=()=>go(pos+1)
$('bar').oninput=e=>go(Number(e.target.value))
$('play').onclick=()=>{
 if(timer!==null){stop();return}
 if(pos===frames.length-1)draw(0)
 $('play').textContent='Pause'
 timer=setInterval(()=>{draw(pos+1);if(pos===frames.length-1)stop()},4000/30)
}
for(const [name,n] of [['Entrée',4],['Cheveux',23],['Liste',243],['Geste',310],['Rature',370],['Dernier mot',443]]){
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>go(n);$('marks').append(b)
}
document.addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(pos+(e.key==='ArrowRight'?1:-1))}
})
draw(pos)
</script></html>"""


def create(folder, render, dest):
    if any((d / '.git').exists() for d in dest.resolve().parents):
        raise ValueError('Ne pas enregistrer ce lecteur privé dans le dépôt')
    cv.setNumThreads(1)
    video = cv.VideoCapture(str(render))
    with (folder / 'images.csv').open(encoding='utf-8') as f:
        rows = list(csv.DictReader(f))
    if len(rows) != 457 or abs(video.get(cv.CAP_PROP_FPS)-30) > .001:
        raise ValueError('Vérifier les 457 images et la cadence de la prise.')
    frames = []
    for i, row in enumerate(rows):
        ok, b = video.read()
        if not ok or abs(float(row['temps_relatif_s']) - i/30) > .0001:
            raise ValueError(f'Décalage à {i}')
        a = cv.imread(str(folder / f'{i:06d}.png'))
        if a.shape != b.shape:
            raise ValueError('Dimensions différentes')
        pair = np.hstack([cv.resize(x, (360, 640), interpolation=cv.INTER_AREA)
                          for x in [a, b]])
        success, encoded = cv.imencode('.jpg', pair, [cv.IMWRITE_JPEG_QUALITY, 86])
        if not success:
            raise RuntimeError('Compression JPEG')
        frames.append(base64.b64encode(encoded).decode('ascii'))
    if video.read()[0]:
        raise ValueError('Images supplémentaires')
    video.release()
    with dest.open('x', encoding='utf-8') as out:
        out.write(PAGE.replace('__FRAMES__', json.dumps(frames)))


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    for name in ['captures', 'rendu', 'destination']:
        cli.add_argument(name, type=Path)
    args = cli.parse_args()
    create(args.captures, args.rendu, args.destination)
