"""Comparer les silhouettes visibles dans les PNG locaux avant compression."""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image

# Cadre (x, y, largeur, hauteur), puis fenêtre (gauche, haut, droite, bas) dans ce cadre.
# Pour B2 et B3, le rendu ne contient que la partie supérieure du montage.
ZONES = {
    'B1': ((0, 0, 240, 240), (38, 90, 202, 155), 'clair', [(10, 37)]),
    'B2': ((0, 71, 240, 135), (0, 0, 240, 135), 'rose', [(541, 562)]),
    'B3': ((11, 15, 218, 122), (2, 2, 216, 120), 'sombre', [(1, 168)]),
    'B4': ((0, 0, 240, 427), (28, 94, 155, 209), 'jaune', [(140, 166)]),
    'V27': ((0, 0, 1276, 718), (64, 200, 1200, 530), 'clair', [(96, 129)]),
    'V28': ((0, 0, 720, 1280), (0, 0, 720, 1280), 'rouge', [(459, 488)]),
    'V29': ((0, 0, 1280, 720), (0, 0, 1280, 720), 'rouge', [(118, 144)]),
    'V31': ((0, 0, 960, 720), (500, 327, 940, 389), 'clair', [(201, 219), (238, 252), (266, 280)]),
}


def masque(im, couleur):
    r, g, b = np.asarray(im, dtype=np.int16).transpose(2, 0, 1)
    if couleur == 'jaune':
        return (r-b > 72) & (r > 163) & (g > 140)
    if couleur == 'rose':
        return (r-g > 75) & (r > 184)
    if couleur == 'rouge':
        return r-g > 85
    if couleur == 'sombre':
        return r+g+b < 300
    if couleur == 'clair':
        return (g > 160) & (b > 130) & (r > 150)
    raise ValueError(couleur)


def boite(m):
    y, x = np.where(m)
    if not x.size:
        return None
    return [int(x.min()), int(y.min()), int(x.max()-x.min()+1), int(y.max()-y.min()+1)]


def comparer(reference, rendu, zone):
    (x, y, w, h), fenetre, couleur, _ = zone
    with Image.open(reference) as im:
        if im.width < x+w or im.height < y+h:
            raise ValueError(f'Référence trop petite pour la grille {reference}')
        ref = im.convert('RGB').crop((x, y, x+w, y+h))
    with Image.open(rendu) as im:
        if abs((im.width/im.height)/(w/h)-1) > .01:
            raise ValueError(f'Proportions incorrectes {rendu}')
        dessin = im.convert('RGB').resize((w, h), Image.Resampling.LANCZOS)
    a, b = (masque(im.crop(fenetre), couleur) for im in (ref, dessin))
    union = int((a | b).sum())
    return dict(reference=boite(a), code=boite(b), pixels_reference=int(a.sum()),
                pixels_code=int(b.sum()), intersection=int((a & b).sum()), union=union)


def relever(sources, rendus):
    mesures = {}
    for cle, zone in ZONES.items():
        mesures[cle] = {}
        for debut, fin in zone[3]:
            for n in range(debut, fin+1):
                nom = f'{n:06d}.png'
                mesures[cle][n] = comparer(sources/cle/nom, rendus/cle/nom, zone)
    return mesures


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('sources', type=Path)
    p.add_argument('rendus', type=Path)
    args = p.parse_args()
    print(json.dumps(relever(args.sources, args.rendus), ensure_ascii=False))
