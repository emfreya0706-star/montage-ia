"""Calcul du montage de la mission 2, à partir des images décodées et des caches."""
import argparse
from concurrent.futures import ProcessPoolExecutor
import csv
import multiprocessing as mp
from pathlib import Path
import subprocess

import cv2 as cv

from version import frame


def compute(job):
    source, mattes, fonts, palette, i = job
    name = f'{i:06d}.png'
    rgb = cv.imread(str(source/name))
    mask = cv.imread(str(mattes/name),cv.IMREAD_GRAYSCALE)
    if rgb is None or mask is None or rgb.shape[:2] != (1280,720) or mask.shape != rgb.shape[:2]:
        raise ValueError(f'Image ou masque incorrect à {i}')
    return frame(cv.cvtColor(rgb,cv.COLOR_BGR2RGB),mask,fonts,i/30,palette).tobytes()


def render(args):
    out=args.sortie.resolve()
    if out.exists() or any((d/'.git').exists() for d in out.parents):
        raise ValueError('Choisir un nom neuf hors du dépôt')
    with (args.captures/'images.csv').open(encoding='utf-8') as f:
        stamps=[float(row['temps_relatif_s']) for row in csv.DictReader(f)]
    if len(stamps)!=457 or any(abs(t-i/30)>.0001 for i,t in enumerate(stamps)):
        raise ValueError('Seule la prise de 457 images à 30 i/s est calée.')
    command=['ffmpeg','-nostdin','-n','-loglevel','error','-f','rawvideo',
             '-pixel_format','rgb24','-video_size','720x1280','-framerate','30',
             '-i','pipe:0','-i',str(args.prise),'-map','0:v:0','-map','1:a:0',
             '-c:a','copy','-c:v','libx264','-threads','2','-preset','veryfast',
             '-crf','14','-vf','scale=out_color_matrix=bt709,format=yuv420p',
             '-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709',
             '-movflags','+faststart',str(out)]
    # Les workers ne doivent pas hériter du tube de FFmpeg lors du démarrage.
    with ProcessPoolExecutor(max_workers=args.processus, mp_context=mp.get_context('spawn')) as pool, subprocess.Popen(
            command,stdin=subprocess.PIPE) as enc:
        # Blocs courts pour borner les images en mémoire même avec un encodeur lent.
        for begin in range(0,len(stamps),30):
            jobs=((args.captures,args.masques,args.polices,args.palette,n)
                  for n in range(begin,min(begin+30,len(stamps))))
            for pixels in pool.map(compute,jobs):
                enc.stdin.write(pixels)
            print(args.palette,min(len(stamps),begin+30),flush=True)
        enc.stdin.close()
        if enc.wait():
            raise RuntimeError('Échec de l’encodage')


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    for key in ['prise','captures','masques','polices','sortie']:
        cli.add_argument(key,type=Path)
    cli.add_argument('--palette',choices=['azur','braise'],default='azur')
    cli.add_argument('--processus',type=int,default=3)
    render(cli.parse_args())
