"""Créer localement le lecteur hors ligne. Garder le HTML résultant privé."""
import argparse
import base64
import json
from pathlib import Path


def assembler(données, sortie, référence=None):
    base = Path(__file__).resolve().parent
    texte = (base/'lecteur.html.in').read_text(encoding='utf8')
    moteur = (base/'moteur.js').read_text(encoding='utf8')
    objet = json.loads(données.read_text(encoding='utf8'))
    if len(objet['cards']) != 59 or len(objet['subs']) != 46:
        raise ValueError("Relevés de V32 incomplets")
    formes = json.dumps(objet, separators=(',', ':')).replace('<', r'\u003c')
    src = ''
    if référence:
        src = 'data:video/mp4;base64,'+base64.b64encode(référence.read_bytes()).decode()
    html = texte.replace('/* MOTEUR */', moteur).replace('/* FORMES */null', formes)
    sortie.write_text(html.replace('__SOURCE__', src), encoding='utf8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('données', type=Path)
    parser.add_argument('sortie', type=Path)
    parser.add_argument('--reference', type=Path)
    args = parser.parse_args()
    assembler(args.données, args.sortie, args.reference)
