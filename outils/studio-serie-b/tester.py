"""Exercer les 1 281 rendus et l'interface sans aucune capture privée."""
import argparse
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright
from assembler import construire

VERIFIER = """() => {
  const tailles = [39,32,168,45,37,30,27,49];
  const c = document.createElement('canvas');
  let compteur = 0;
  for (const [j,p] of SerieB.plans.entries()) {
    if (p.frames.length !== tailles[j]) throw Error('Durée du plan '+p.id);
    for (const mots of [p.mots,...p.essais]) {
      for (let i=0;i<p.frames.length;i++) {
        const n = SerieB.dessiner(c,p.id,i,{mots});
        if (n!==p.frames[i] || c.width!==p.w || c.height!==p.h) throw Error('Pose '+n);
        compteur++;
      }
    }
    let refus = false;
    try { SerieB.dessiner(c,p.id,p.frames.length) } catch (e) { refus=e instanceof RangeError }
    if (!refus) throw Error('Index hors plage accepté');
  }
  return compteur;
}"""


def tester(navigateur=None):
    with TemporaryDirectory() as d, sync_playwright() as pw:
        sortie = Path(d) / 'serie.htm'
        construire(sortie)
        browser = pw.chromium.launch(executable_path=navigateur, args=['--disable-gpu'])
        page = browser.new_page()
        erreurs = []
        page.on('pageerror', lambda exc: erreurs.append(str(exc)))
        page.set_content(sortie.read_text(encoding='utf8'))
        page.wait_for_selector('#video4')
        assert page.evaluate('Object.keys(Etude.banque).length') == 0
        assert page.evaluate('!SerieB.contours')
        assert page.evaluate(VERIFIER) == 1281
        page.click('#video1')
        page.click('#debut')
        page.click('#apres')
        assert page.input_value('#numero') == '2'
        page.click('#v1')
        page.locator('#champ input').first.fill('TEST')
        assert 'TEST' in page.text_content('#code')
        page.check('#alpha')
        assert page.is_disabled('#film')
        for largeur in [320, 370, 768, 1150, 1370]:
            page.set_viewport_size({'width': largeur, 'height': 800})
            assert page.evaluate('document.documentElement.scrollWidth') == largeur
        assert not erreurs, erreurs
        browser.close()
    print('8 séquences, 1 281 poses, saisie, navigation, fond transparent et 5 largeurs vérifiés.')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--chromium', help='Chemin du navigateur. Sinon Chromium de Playwright.')
    tester(p.parse_args().chromium)
