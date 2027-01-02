"""Assembler un fichier HTML sans réseau. Option --images pour une consultation privée."""
import argparse
import base64
import io
import json
from pathlib import Path

racine = Path(__file__).parent


def encoder(path):
    return base64.b64encode(path.read_bytes()).decode('ascii')


def vignette(path, largeur=None):
    from PIL import Image
    with Image.open(path) as src:
        im = src.convert('RGB')
    if largeur and im.width > largeur:
        im = im.resize((largeur, round(im.height*largeur/im.width)), Image.Resampling.LANCZOS)
    flux = io.BytesIO()
    im.save(flux, 'WEBP', quality=86 if largeur else 94, method=2)
    return base64.b64encode(flux.getvalue()).decode('ascii')


def construire(sortie, images=None, mesures=None, polices=None, contours=None):
    css, licences = [], []
    if polices:
        for famille in ['Inter', 'Anton', 'KaushanScript']:
            nom = famille.lower()
            graisse = '100 900' if nom == 'inter' else '400'
            data = encoder(polices/(nom+'.ttf'))
            css.append(f'@font-face{{font-family:{famille};font-weight:{graisse};src:url(data:font/ttf;base64,{data})}}')
            licences.append((polices/(nom+'-OFL.txt')).read_text(encoding='utf8'))
    banque, details = {}, {}
    fiches = json.loads((racine/'passages.json').read_text(encoding='utf8'))
    if images:
        for k, fiche in fiches.items():
            banque[k] = [vignette(images/k/('%06d.png' % i), 240) for i in range(fiche['total'])]
            for fichier in sorted((images/('H'+k[1:])).glob('*.png')):
                details[k+'/'+str(int(fichier.stem))] = vignette(fichier)
        from mesurer import PLANS
        for v, intervalles in PLANS.items():
            k = 'V%d' % v
            dossier = images/k
            if dossier.is_dir():
                banque[k] = {str(i): vignette(dossier/('%06d.png' % i), 560) for a, b in intervalles for i in range(a, b+1)}
    elements = dict(fiches=fiches, mesures=json.loads(mesures.read_text()) if mesures else {},
                    banque=banque, details=details, licences=licences)
    scripts = [racine/'pistes.js', racine/'signal.js']
    if contours:
        scripts.append(contours)
    scripts.extend(racine/(nom+'.js') for nom in ('serie', 'gestes', 'export'))
    code = '\n'.join(path.read_text(encoding='utf8') for path in scripts)
    data = json.dumps(elements, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    gabarit = (racine/'atelier.htm').read_text(encoding='utf8')
    for cle, texte in [('POLICES', '\n'.join(css)), ('MODULES', code), ('DONNEES', 'globalThis.Etude='+data+';')]:
        gabarit = gabarit.replace('/* '+cle+' */', texte)
    sortie.write_text(gabarit, encoding='utf8')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('sortie', type=Path)
    for nom in ['images', 'mesures', 'polices', 'contours']:
        p.add_argument('--'+nom, type=Path)
    construire(**vars(p.parse_args()))
