"""Exporter une plage d'images calculées hors ligne, sans la vidéo d'origine."""
import argparse
from base64 import b64decode
import json
from pathlib import Path

from playwright.sync_api import sync_playwright


def exporter(args):
    if not 0 <= args.debut < args.fin <= 754:
        raise ValueError("Plage attendue dans [0, 754[")
    moteur = Path(__file__).with_name("moteur.js").read_text(encoding='utf8')
    données = json.loads(args.données.read_text(encoding='utf8'))
    options = {"couleur": args.fond, "légendes": not args.titres_seuls}
    args.sortie.mkdir(parents=True, exist_ok=True)
    fichiers = [(n, args.sortie / f"{n:06d}.png") for n in range(args.debut, args.fin)]
    if any(p.exists() for _, p in fichiers):
        raise FileExistsError("Des images de cette plage existent déjà dans la destination.")
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=args.chromium, args=['--disable-gpu'])
        page = b.new_page()
        page.set_content('<canvas id="sortie" width="720" height="1280"></canvas>')
        page.add_script_tag(content=moteur)
        page.evaluate("""data => {
          window.animer=construire(document.getElementById('sortie'),data)
        }""", données)
        for n, p in fichiers:
            png = page.evaluate("""([i,options]) => {
              animer(i,options)
              return document.getElementById('sortie').toDataURL().split(',')[1]
            }""", [n, options])
            with p.open('xb') as sortie:
                sortie.write(b64decode(png))
        b.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('données', type=Path)
    parser.add_argument('sortie', type=Path)
    parser.add_argument('--debut', type=int, default=0)
    parser.add_argument('--fin', type=int, default=754, help="Premier indice exclu")
    parser.add_argument('--fond', choices=['#343a45', 'plans', 'transparent'], default='plans')
    parser.add_argument('--titres-seuls', action='store_true')
    parser.add_argument('--chromium', help="Chemin de Chromium si déjà installé")
    exporter(parser.parse_args())
