"""Rejouer les 754 images de #24 ou une adaptation JSON avec un fond plein ou transparent."""
import argparse
from base64 import b64decode
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
from assembler import assembler


def rendre(args):
    with TemporaryDirectory() as dossier:
        html = Path(dossier) / "atelier.html"
        assembler(html, args.archive)
        code = html.read_text(encoding="utf8")
    plan = None
    if args.projet:
        data = json.loads(args.projet.read_text(encoding='utf8'))
        plan = data.get('plan', data)
        if data.get('photo') and not (args.alpha or plan.get('transparent')):
            raise ValueError("Photo séparée. Utiliser --alpha pour les titres seuls ou la recharger dans l’atelier.")
    with sync_playwright() as pw:
        navigateur = pw.chromium.launch(executable_path=args.chromium, args=['--disable-gpu'])
        page = navigateur.new_page()
        page.set_content(code)
        total = page.evaluate("""({plan,alpha,legendes})=>{
          const canvas=document.createElement('canvas');
          canvas.width=720;canvas.height=1280;
          const replay=plan?null:V32.revoir(canvas);
          if(plan){
            V32.verifier(plan);
            if(alpha)plan.transparent=true;
          }
          window.imageV32=i=>{
            if(plan)V32.dessiner(canvas,plan,i);
            else replay(i,{couleur:alpha?'transparent':'plans',légendes:legendes});
            return canvas.toDataURL('image/png').split(',')[1];
          };
          return plan?V32.duree(plan):754;
        }""", dict(plan=plan, alpha=args.alpha, legendes=not args.sans_legendes))
        fin = total if args.fin is None else args.fin
        if not 0 <= args.debut < fin <= total:
            raise ValueError(f"Plage attendue entre 0 et {total} exclu")
        args.dossier.mkdir(exist_ok=True, parents=True)
        for i in range(args.debut, fin):
            with (args.dossier / f'{i:06d}.png').open('xb') as sortie:
                sortie.write(b64decode(page.evaluate("i=>imageV32(i)", i)))
        navigateur.close()
        print(f"{fin-args.debut} images à 16 i/s")


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('dossier', type=Path)
    modes = p.add_mutually_exclusive_group(required=True)
    modes.add_argument('--projet', type=Path)
    modes.add_argument('--archive', type=Path)
    p.add_argument('--alpha', action='store_true')
    p.add_argument('--sans-legendes', action='store_true')
    p.add_argument('--debut', type=int, default=0)
    p.add_argument('--fin', type=int, help='Première image exclue')
    p.add_argument('--chromium', help='Chemin de Chromium si déjà installé')
    rendre(p.parse_args())
