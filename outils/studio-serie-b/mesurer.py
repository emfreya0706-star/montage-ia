"""Mesures sur PNG numérotés depuis zéro. Les contours restent dans prive/."""
import argparse
import json
from pathlib import Path

import cv2 as cv
import numpy as np

cv.setNumThreads(1)
PLANS = {27: [(93, 129)], 28: [(459, 488)], 29: [(118, 144)],
         31: [(201, 219), (238, 252), (266, 280)]}
DIMENSIONS = {27: (1276, 718), 28: (720, 1280), 29: (1280, 720), 31: (960, 720)}


def feuille(mask):
    """Un seul dessin par forme, ramené à son rectangle d'encre."""
    x, y, w, h = cv.boundingRect(mask.astype('uint8'))
    if not w * h:
        raise ValueError('Contour vide')
    # Agrandissement pour lisser la frontière sans fermer les contreformes.
    zone = np.pad(mask[y:y+h, x:x+w].astype('uint8') * 255, 2)
    zone = cv.resize(zone, None, fx=4, fy=4, interpolation=cv.INTER_LINEAR)
    bw = cv.GaussianBlur(zone, (9, 9), 1.5) > 127
    paths, _ = cv.findContours(bw.astype('uint8'), cv.RETR_LIST, cv.CHAIN_APPROX_SIMPLE)
    d = []
    for p in paths:
        if cv.contourArea(p) > 45:
            pairs = cv.approxPolyDP(p, 1.7, True).reshape(-1, 2) - 8
            d.append('M' + ' '.join('%d,%d' % tuple(v) for v in pairs) + 'Z')
    return [w * 4, h * 4, ''.join(d)]


def composants(mask, aire):
    _, labels, stats, _ = cv.connectedComponentsWithStats(mask.astype('uint8'))
    items = [(list(map(int, s[:4])), j) for j, s in enumerate(stats) if j and s[4] >= aire]
    return sorted(items), labels


def suivre(g, patron, cadre, age):
    """Corrélation normalisée autour d'une prédiction de montée puis de rebond."""
    x, y, w, h = cadre
    echelles = [.44, .65, .84, .99, 1.07, 1.09, 1.08, 1.05, 1.02, 1, .98, .97]
    avance = [38, 24, 7, -4, -9, -10, -9, -6, -3, -1, 1, 2]
    s = echelles[age] if age < len(echelles) else 1
    cx = x + w/2 + max(0, 17 - 3*age)
    bas = y + h + (avance[age] if age < len(avance) else 0)
    rayon = 16 if age < 8 else 12
    best = (-1, None)
    for k in np.arange(s-.10, s+.105, .02) if age < 8 else np.arange(.93, 1.041, .01):
        a, b = round(w*k), round(h*k)
        modele = cv.resize(patron, (a, b), interpolation=cv.INTER_AREA)
        pad = 5
        modele = np.pad(modele, pad)
        u = round(cx-a/2)-rayon-pad
        v = round(bas-b)-rayon-pad
        fenetre = g[v:v+b+2*(rayon+pad), u:u+a+2*(rayon+pad)]
        _, score, _, (dx, dy) = cv.minMaxLoc(cv.matchTemplate(fenetre, modele, cv.TM_CCOEFF_NORMED))
        if score > best[0]:
            best = score, [u+dx+pad, v+dy+pad, a, b]
    return best[1]


def mesurer(lire):
    formes, pistes = {}, {}
    entrees = [96, 97, 99, 100, 101, 102, 104, 106, 108]
    _, g, b = lire(27, 128)
    items, labels = composants((g > 153) & (b > 144), 600)
    assert len(items) == len(entrees)
    patrons = []
    for j, ((x, y, w, h), label) in enumerate(items):
        p = (labels[y:y+h, x:x+w] == label)
        formes['l'+str(j)] = feuille(p)
        patrons.append(p.astype('uint8')*255)
    for n in range(93, 130):
        r, g, b = lire(27, n)
        coeurs, _ = composants((b > 182) & (g > 242) & (r > 251), 15)
        x, y, w, h = coeurs[-1][0]
        lettres = [suivre(g, p, items[j][0], n-entrees[j]) if n >= entrees[j] else None
                   for j, p in enumerate(patrons)]
        pistes['27/'+str(n)] = [round(x+w/2), round(y+h/2), lettres]

    # Largeur et altitude du titre, profil du flou vertical en pixels.
    r, g, b = lire(28, 483)
    formes['haut'] = feuille((r[453:531, 105:615] < 141) & (g[453:531, 105:615] < 141))
    formes['bas'] = feuille((r.astype('int16')-g) > 83)
    for n in range(459, 489):
        r, g, _ = lire(28, n)
        d = r.astype('int16') - g
        x, _, w, _ = cv.boundingRect((d > 60).astype('uint8'))
        profil = d[:, 110:610].mean(axis=1)
        seuil = lambda t: int(np.argmax(profil > t))
        # Approximation de l'étendue de l'obturateur à partir du front rouge.
        pistes['28/'+str(n)] = [x, seuil(60)-2, w, round((seuil(100)-seuil(20))*1.45)]

    # Les indices ne sont pas l'ordre de lecture. À 124, le M change de colonne.
    for n in range(118, 145):
        r, g, _ = lire(29, n)
        items, labels = composants((r.astype('int16')-g) > 85, 1000)
        if n < 133:
            indices = ([0] if n >= 127 else []) + ([1] if n == 118 or n >= 121 else [])
            indices += [2, 3] + ([4] if n >= 122 else []) + ([5] if n >= 124 else []) + [6]
            assert len(indices) == len(items)
            pistes['29/'+str(n)] = {i: p for i, (p, _) in zip(indices, items)}
            if n == 130:
                for j, (_, label) in enumerate(items):
                    formes['f'+str(j)] = feuille(labels == label)
        else:
            # Le premier et le dernier glyphe sont coupés. Le O central reste entier.
            os = [p for p, _ in items if p[3] == 222]
            assert len(os) == 2
            u = os[0][0]
            pistes['29/'+str(n)] = {2: [u-454, 236, 214, 214], 3: [u-204, 236, 185, 214],
                         4: os[0], 5: os[1], 6: [u+584, 236, 250, 214]}

    for j, (debut, fin) in enumerate(PLANS[31]):
        for n in range(debut, fin+1):
            g = np.minimum.reduce(lire(31, n))
            mask = g[327:389, 500:] > 160
            rects, _ = composants(mask, 50)
            if n == debut or (j == 0 and n-debut <= 2):
                # Si mot et curseur se touchent, retenir les colonnes pleines.
                cols = np.flatnonzero(mask.sum(axis=0) >= 46)
                x, w = int(cols[0]), int(cols[-1]-cols[0]+1)
            else:
                x, _, w, _ = [p for p, _ in rects if p[3] >= 55][-1]
            mot = [p for p, _ in rects if (j != 0 or p[0] > 70) and p[0] < x-1 and p[2] > 5]
            gauche = mot[0][0]+500 if mot else x+500
            pistes['31/'+str(n)] = [x+500, w, gauche]
        vert = lire(31, fin-2)[1]
        formes['m'+str(j)] = feuille(vert[320:400, (630 if j == 0 else 545):840] > 126)
    return pistes, formes


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('racine', type=Path)
    cli.add_argument('sortie', type=Path)
    args = cli.parse_args()

    def lire(v, n):
        p = args.racine / ('V%d' % v) / ('%06d.png' % n)
        im = cv.imread(str(p))
        if im is None or im.shape[1::-1] != DIMENSIONS[v]:
            raise ValueError(f'Image absente ou dimensions inattendues pour {p}')
        return cv.split(im)[::-1]

    pistes, formes = mesurer(lire)
    folder = args.sortie / 'prive'
    folder.mkdir(parents=True, exist_ok=True)
    for path, data in [(args.sortie/'pistes.js', pistes), (folder/'formes.js', formes)]:
        variable = 'serieB' + path.stem.capitalize()
        lignes = [f'  "{k}":'+json.dumps(v, separators=(',', ':')) for k, v in sorted(data.items())]
        path.write_text('globalThis.' + variable + ' = {\n' + ',\n'.join(lignes) + '\n};\n', encoding='utf8')


if __name__ == '__main__':
    main()
