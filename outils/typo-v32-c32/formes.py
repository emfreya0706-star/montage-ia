"""Mesure V32 depuis les PNG locaux de #16. Aucun média n'est téléchargé."""
from functools import lru_cache
from pathlib import Path
import argparse
import json

import cv2 as cv
import numpy as np


@lru_cache(maxsize=5)
def image(n):
    src = cv.imread(str(dossier / f"{n:06d}.png"))
    if src is None or src.shape != (1280, 720, 3):
        raise ValueError(f"Image {n} absente ou dimensions différentes de V32")
    return src


def tracé(masque, seuil=0, aire=4, lisse=.32):
    """Un seul dessin par élément. Normalisation sur sa boîte d'encre."""
    s = 4
    m = cv.resize(masque.astype('float32'), None, fx=s, fy=s, interpolation=cv.INTER_CUBIC)
    m = cv.GaussianBlur(m, (0, 0), s*lisse)
    contours, _ = cv.findContours((m > seuil).astype('uint8'), cv.RETR_LIST,
                                   cv.CHAIN_APPROX_SIMPLE)
    cc = [cv.approxPolyDP(c, s*.35, True).reshape(-1, 2)
          for c in contours if cv.contourArea(c) > s*s*aire]
    x, y, w, h = cv.boundingRect(np.concatenate(cc))
    # Les chemins sont exprimés en quarts de pixel. Les contreformes
    # (le centre des zéros par exemple) se dessinent avec le mode evenodd.
    d = ''.join('M'+' '.join(f'{i-x},{j-y}' for i, j in c)+'Z' for c in cc)
    return [w-1, h-1, d], [x/s, y/s]


def forme(n, x, y, x2, y2, canal='clair', seuil=146, aire=8):
    b, g, r = cv.split(image(n)[y:y2, x:x2].astype('float32'))
    masque = {
        'clair': np.minimum(np.minimum(b, g), r),
        'noir': 255-np.maximum(np.maximum(b, g), r),
        'rouge': r-g, 'or': g-b, 'orange': np.minimum(r-50, g)-b,
        'rose': np.minimum(b, r)-g*.35, 'bleu': b,
        'vert': g-(r+b)/2, 'ambre': r-b, 'jaune': g-b*.65
    }[canal]
    # Les petites légendes recouvrent une partie de ces mots. Sur les
    # images 575 et 580, les lettres passent sous la légende à deux hauteurs.
    if n == 580:
        u, _, v = cv.split(image(575)[y-52:y2-52, x:x2].astype('float32'))
        masque[:31] = v[:31]-u[:31]
    if n == 155 and canal == 'ambre':
        for a, z in [(242,304), (311,372), (376,401), (408,470)]:
            src = masque[4:27, a-x:z-x]
            masque[46:69, a-x:z-x] = src[::-1] if a==311 else src[::-1,::-1]
    return tracé(masque, seuil, aire)[0]


def titres():
    return {k: forme(*v) for k, v in {
        'billion': (58, 90, 246, 637, 403, 'or', 75),
        'one': (167, 265, 378, 462, 471, 'noir', 155),
        'two': (170, 263, 344, 462, 464, 'clair', 127),
        'three': (174, 251, 355, 470, 460, 'rouge', 92),
        '1': (167, 259, 502, 472, 842, 'noir', 153),
        '2': (170, 237, 492, 540, 858, 'clair', 129),
        '3': (174, 233, 488, 533, 860, 'rouge', 85),
        'years': (181, 120, 797, 618, 877, 'noir', 140),
        'hes': (207, 138, 599, 348, 674, 'clair', 191),
        'been': (207, 348, 599, 589, 674, 'clair', 191),
        'selling': (207, 105, 678, 615, 776, 'clair', 173),
        'sp': (232, 205, 368, 525, 506),
        '500': (232, 144, 509, 586, 698),
        'went': (257, 100, 418, 432, 513),
        'up': (257, 452, 418, 621, 513),
        '80': (263, 139, 519, 563, 774, 'rouge', 99),
        'pc': (274, 408, 518, 702, 767, 'rouge', 99),
        'why': (336, 232, 680, 455, 763, 'or', 69),
        'in': (396, 144, 491, 293, 637, 'clair', 183),
        'and': (396, 47, 643, 339, 798, 'clair', 184),
        '1999': (396, 308, 492, 575, 627, 'rose', 107),
        '2007': (396, 355, 669, 630, 802, 'rose', 107),
        'he': (414, 124, 994, 253, 1066),
        'waited': (414, 255, 994, 603, 1066),
        'then': (429, 69, 496, 263, 571),
        'bought': (429, 306, 495, 582, 570),
        'big': (429, 212, 605, 484, 774),
        'when': (443, 83, 540, 326, 640),
        'prices': (443, 331, 540, 633, 640),
        'crashed': (445, 170, 636, 566, 724, 'rouge', 92),
        'now': (464, 147, 552, 387, 639),
        'the': (464, 392, 552, 579, 639),
        'market': (464, 122, 640, 611, 750),
        'percent': (502, 123, 725, 594, 814),
        'thats': (556, 89, 390, 622, 518, 'or', 99),
        'very': (556, 70, 522, 649, 696, 'or', 99),
        'high': (556, 90, 702, 624, 884, 'or', 99),
        'but': (574, 128, 749, 344, 834, 'orange', 76),
        'hes2': (574, 347, 749, 581, 834, 'orange', 76),
        'sitting': (574, 151, 833, 558, 913, 'orange', 76),
        'on': (580, 140, 966, 304, 1045, 'ambre', 67),
        'cash': (580, 311, 966, 594, 1045, 'ambre', 61),
        'waiting': (592, 66, 577, 656, 700, 'rouge', 90),
        'question': (609, 116, 428, 613, 848, 'noir', 117, 3),
        'short': (658, 150, 540, 560, 602, 'bleu', 135),
        'start': (658, 149, 602, 548, 690, 'bleu', 135),
        'buying': (658, 128, 690, 599, 793, 'bleu', 135),
        'editors': (674, 93, 577, 623, 701, 'rouge', 73),
        'ject': (687, 263, 711, 451, 784, 'noir', 130),
        'file': (687, 452, 711, 623, 784, 'noir', 130),
        'site': (712, 120, 1006, 582, 1069, 'vert', 54),
        'but1': (155, 27, 823, 222, 900, 'or', 78),
        'he1': (155, 231, 823, 371, 900, 'or', 78),
        'is': (155, 375, 823, 491, 900, 'or', 78),
        'not': (155, 497, 823, 698, 900, 'or', 78),
        'spending': (155, 58, 899, 556, 973, 'ambre', 48),
        'it': (155, 559, 899, 660, 973, 'or', 62),
        'because': (354, 22, 596, 322, 646, 'clair', 219, 19),
        'done': (354, 498, 591, 683, 648, 'clair', 219, 19),
        'this': (354, 152, 647, 315, 698, 'clair', 217, 20),
        'before': (354, 320, 647, 578, 698, 'clair', 166, 23),
        'visit': (735, 179, 534, 391, 598, 'clair', 226),
        'now2': (735, 395, 535, 581, 598, 'clair', 210),
        'down': (735, 166, 598, 364, 649, 'clair', 193),
        'it2': (735, 590, 599, 690, 665, 'clair', 190)
    }.items()}


def légendes():
    # Premier indice inclus et demi-largeur de chaque réplique, depuis x = 360.
    entrées = [(0,189), (20,139), (68,57), (76,196), (90,151), (105,183),
               (121,74), (140,123), (151,120), (166,161), (182,64), (192,174),
               (210,118), (224,94), (244,138), (280,187), (296,147), (316,126),
               (330,63), (339,194), (351,117), (363,117), (389,56), (407,103),
               (418,157), (433,217), (453,98), (469,134), (478,89), (511,95),
               (521,102), (532,168), (559,144), (570,88), (586,81), (596,177),
               (609,26), (618,132), (632,49), (644,111), (651,136), (668,79),
               (681,134), (697,157), (723,137), (737,127), (747,0)]
    résultat = []
    for (a, l), (b, _) in zip(entrées, entrées[1:]):
        ns = np.unique(np.linspace(a, b-1, min(b-a, 5), dtype=int))
        v = np.median([image(n)[945:997, 360-l:360+l].min(2) for n in ns], 0)
        if a == 182:
            v[:10] = 0
        forme, (x, y) = tracé(v, 180, aire=3)
        résultat.append([a, b, 360-l+x, 945+y, forme])
    return résultat


def cartons():
    """Les trois encres blanches restent séparées pendant le changement 200 → 230."""
    positions = []
    for n in range(472, 531):
        plafond = 880
        if 498 <= n < 502:
            plafond = [727,728,727,724][n-498]
        elif n >= 502:
            plafond = [723,717,710,702,685,659,614,565,533,511,495,483,475,467,
                       460,455,450,447,444,440,438,433,428,420,411,398,381,356,293][n-502]
        zone = image(n)[:plafond].min(2) > 157
        stats = cv.connectedComponentsWithStats(zone.astype('uint8'))[2][1:]
        cases = sorted((int(x), int(y), int(w), int(h))
                       for x, y, w, h, s in stats if s > 4100 and h > 103)
        if len(cases) != min(3, 1+(n-472)//2):
            raise ValueError(f"Vérifier le détourage des chiffres à l'image {n}: {cases}")
        positions.append(cases)
    return positions


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('images', type=Path)
    p.add_argument('sortie', type=Path)
    args = p.parse_args()
    dossier = args.images
    cv.setNumThreads(1)
    data = dict(art=titres(), cards=cartons(), subs=légendes())
    args.sortie.write_text(json.dumps(data, separators=(',', ':')), encoding='utf8')
