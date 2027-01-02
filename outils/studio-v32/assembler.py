"""Regrouper l'atelier dans un HTML hors ligne. Le mode privé ajoute la relecture #24."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import re
from zipfile import ZipFile

BASE = Path(__file__).resolve().parent
MOTEUR_24 = "224cd5d8207c69024137f772535e02daf5e2f0c725728138863f54cc71436cb6"


def assembler(sortie, archive=None):
    html = (BASE / 'atelier.htm').read_text(encoding='utf8')

    def inclure(m):
        return '<script>\n' + (BASE / m[1]).read_text(encoding='utf8') + '\n</script>'

    html = re.sub(r'<script src="([^"]+)"></script>', inclure, html)
    if archive:
        with ZipFile(archive) as z:
            code = z.read('moteur.js')
            if sha256(code).hexdigest() != MOTEUR_24:
                raise ValueError("Moteur différent de la version #24. Utiliser l’archive V32-Code.zip.")
            data = json.loads(z.read('formes.json'))
        if len(data['cards']) != 59 or len(data['subs']) != 46:
            raise ValueError("Jeu de formes incomplet")
        contenu = json.dumps(data, separators=(',', ':')).replace('<', r'\u003c')
        js = code.decode('utf8')+'\nconst formes24='+contenu+';\nV32.revoir=canvas=>construire(canvas,formes24);'
        html = html.replace('<!-- RELECTURE -->', '<script>\n(()=>{\n'+js+'\n})();\n</script>')
    with sortie.open('x', encoding='utf8') as f:
        f.write(html)


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('sortie', type=Path)
    p.add_argument('--archive', type=Path)
    args = p.parse_args()
    assembler(args.sortie, args.archive)
