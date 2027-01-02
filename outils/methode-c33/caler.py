"""Retrouver six paramètres de pose par image à partir de la couleur du mot."""
import argparse
import json
from pathlib import Path

import cv2 as cv
import numpy as np
from PIL import Image
from ecarts import masque

cv.setNumThreads(1)


def lire(racine, n):
    with Image.open(racine / f'{n:06d}.png') as im:
        if im.size != (240, 427):
            raise ValueError('Grille attendue de 240 × 427 px')
        m = masque(im.convert('RGB'), 'jaune')
    # En 167 le F sur papier entre par le bas. L'isoler avant de suivre le script.
    m[:94] = False
    m[198 if n >= 167 else 209:] = False
    m[:, 155:] = False
    m[:, :28] = False
    y, x = np.where(m)
    if x.size < 100:
        raise ValueError(f'Script absent à {n}')
    return m.astype(np.float32), np.array([x.mean(), y.mean()]), x.std(), y.std()


def caler(racine):
    # x_grille = (x_dessin / 2 + origine_du_recadrage) / 3 - 0,5.
    # OpenCV travaille au centre des pixels. Canvas utilise le bord pour origine.
    base = np.array([[1/6, 0, 88/3-.5], [0, 1/6, 295/3-.5], [0, 0, 1]])
    retour = np.array([[1, 0, .5], [0, 1, .5]])
    modele, centre, sx, sy = lire(racine, 156)
    poses = []
    for n in range(152, 185):
        cible, arrivee, ax, ay = lire(racine, n)
        # Démarrer sur les centres de masse. La dernière partie du mouvement penche à droite.
        candidates = []
        for pente in [0, -.14, -.28]:
            a = np.array([[ax/sx + pente*.45, pente], [0, ay/sy]])
            m = np.column_stack((a, arrivee-a@centre)).astype(np.float32)
            try:
                for taille in [9, 5, 3]:
                    r, m = cv.findTransformECC(modele, cible, m, cv.MOTION_AFFINE,
                                               (cv.TERM_CRITERIA_COUNT | cv.TERM_CRITERIA_EPS,
                                                60, 1e-6), None, taille)
                if np.linalg.det(m[:, :2]) > 0:
                    candidates.append((r, m))
            except cv.error:
                continue
        if not candidates:
            raise ValueError(f'Alignement à reprendre à {n}')
        _, m = max(candidates, key=lambda x: x[0])
        pose = retour @ np.vstack([m, [0, 0, 1]]) @ base
        poses.append(pose.T.flatten().round(6).tolist())
    return poses


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('images', type=Path)
    print(json.dumps(caler(p.parse_args().images), indent=2))
