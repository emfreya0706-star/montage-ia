"""Relever chaque image. Les fichiers de consultation sont des sorties privées."""
import argparse
import csv
import json
from pathlib import Path

import cv2 as cv
import numpy as np

# Noms locaux, pas de renumérotation du catalogue principal.
FORMATS = [(30, 358, 240), (24, 612, 427), (30, 584, 292), (25, 867, 427)]


def couleur(rgb):
    return '#%02x%02x%02x' % tuple(int(v) for v in rgb)


def indicateurs(a, precedente, v):
    # Le cadre utile en haut des deux décompositions exclut les marges noires.
    zone = {2: a[72:204], 3: a[16:136, 13:227]}.get(v, a)
    coins = np.vstack([z.reshape(-1, 3) for z in
                       [zone[:8, :8], zone[:8, -8:], zone[-8:, :8], zone[-8:, -8:]]])
    pixels = zone.reshape(-1, 3)
    s = np.ptp(pixels, axis=1)
    i = s >= max(42, int(np.percentile(s, 95)))
    accent = couleur(np.median(pixels[i], axis=0)) if i.sum() >= 15 else ''
    if precedente is None:
        return [couleur(np.median(coins, axis=0)), accent, '', '', '', '', '', '']
    d = cv.absdiff(a, precedente)
    masque = (d.max(axis=2) > 30).astype('uint8')
    rect = list(cv.boundingRect(masque)) if np.any(masque) else [''] * 4
    return [couleur(np.median(coins, axis=0)), accent, round(float(d.mean()), 3),
            round(float(masque.mean()) * 100, 2), *rect]


def signal(a):
    # B3, panneau supérieur. Boîtes de formes, aucun pixel conservé.
    masque = (a[17:136, 13:227].mean(axis=2) < 100).astype('uint8')
    stats = cv.connectedComponentsWithStats(masque)[2]
    return sorted([[int(x+13), int(y+17), int(w), int(h)]
                   for x, y, w, h, aire in stats[1:] if aire >= 4])


def relever(dossier, sortie):
    fiches = json.loads(Path(__file__).with_name('passages.json').read_text(encoding='utf8'))
    sortie.mkdir(parents=True, exist_ok=True)
    reseau, bilan = [], {}
    with (sortie/'images.csv').open('w', newline='', encoding='utf-8-sig') as f:
        csvout = csv.writer(f, delimiter=';')
        csvout.writerow(['source', 'image_0', 'temps_ms', 'ips', 'passage', 'motif',
                         'coins', 'saturation', 'delta_RVB', 'modifie_pct', 'x', 'y', 'l', 'h'])
        for v, (fps, nb, h) in enumerate(FORMATS, 1):
            cle = 'B%d' % v
            sections = fiches[cle]['plans']
            starts = [p[0] for p in sections]
            assert starts[0] == 0 and starts == sorted(set(starts)) and starts[-1] < nb
            precedente = None
            bilan[cle] = []
            for n in range(nb):
                path = dossier/cle/('%06d.png' % n)
                src = cv.imread(str(path))
                if src is None:
                    raise ValueError(f'Fichier absent ou illisible {path}')
                a = cv.cvtColor(cv.resize(src, (240, h), interpolation=cv.INTER_AREA), cv.COLOR_BGR2RGB)
                j = max(k for k, t in enumerate(starts) if t <= n)
                data = indicateurs(a, precedente, v)
                bilan[cle].append(data)
                csvout.writerow([cle, n, round(1000*n/fps, 3), fps, j+1, sections[j][1], *data])
                if v == 3 and 1 <= n <= 168:
                    reseau.append(signal(a))
                precedente = a
    compact = dict(ensure_ascii=False, separators=(',', ':'))
    (sortie/'mesures.json').write_text(json.dumps(bilan, **compact)+'\n', encoding='utf8')
    (sortie/'signal.js').write_text('globalThis.signalB3='+json.dumps(reseau, **compact)+';\n', encoding='utf8')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('images', type=Path)
    p.add_argument('sortie', type=Path)
    options = p.parse_args()
    relever(options.images, options.sortie)
