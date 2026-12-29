# Étude de typographie sur prise réelle

Phase 02.1.1 · [Mission 2](https://github.com/emfreya0706-star/montage-ia/issues/2) · Codex C32 · [Relevés V26–V33](reperes.md)

Le premier exercice vérifie comment guider le regard au fil de trois exemples, puis rendre lisible une opposition dans la dernière phrase. Le dernier mot doit remplacer celui qui a été rejeté. Les textes en français condensent le propos anglais. Les deux pistes visuelles sont des propositions, sans validation de palette, de police ou de technique par Emmanuel.

## Entrées locales et confidentialité

Utiliser une copie de travail autorisée et des destinations neuves en dehors du dépôt. Les captures, les masques, les MP4 et les lecteurs HTML contiennent des médias privés. Ne pas les publier. Les polices et le modèle sont chargés depuis des fichiers locaux. Les programmes ne font pas de requête réseau.

- Python 3.12, FFmpeg et ffprobe 7.1.5 avec libx264. Essai sur Linux avec NumPy 2.3.5, opencv-python-headless 5.1.0.95, Pillow 13.0.0, ONNX Runtime 1.32.0 sur CPU. Windows reste à tester.
- [Robust Video Matting](https://github.com/PeterL1n/RobustVideoMatting/releases/tag/v1.0.0), MobileNetV3 FP32 ONNX, sous le nom rvm.onnx. Empreinte SHA-256 attendue 88d4531297118f595bf2fd60f6f566aec2e559393802d1f436c380f0cbbd2828. [Licence du dépôt RVM](https://github.com/PeterL1n/RobustVideoMatting/blob/master/LICENSE), GPL v3. Modèle non redistribué ici.
- Dans un dossier polices, renommer Anton-Regular.ttf en anton.ttf, InstrumentSerif-Italic.ttf en instrumentserif.ttf et Inter variable droit avec axes opsz et wght en inter.ttf. Sources et notices OFL 1.1 chez Google Fonts pour [Anton](https://github.com/google/fonts/tree/main/ofl/anton), [Instrument Serif](https://github.com/google/fonts/tree/main/ofl/instrumentserif) et [Inter](https://github.com/google/fonts/tree/main/ofl/inter). Ces choix concernent le rendu de travail. Les familles des clips originaux restent à identifier.

## Rejouer depuis ce dossier

Exemple de chemins relatifs à remplacer par des chemins privés. Les générateurs de capture et de masque fonctionnent également sur d’autres prises. Le minutage, les coordonnées et le lecteur comparatif sont calés sur la prise verticale de 457 images, 720 × 1280, 30 i/s avec une piste AAC.

~~~sh
python captures.py ../../../prive/prise.mp4 ../../../prive/frames
python masque.py ../../../prive/rvm.onnx ../../../prive/frames ../../../prive/alpha
python etude.py ../../../prive/prise.mp4 ../../../prive/frames ../../../prive/alpha ../../../prive/polices ../../../prive/essai.mp4
python comparer.py ../../../prive/frames ../../../prive/essai.mp4 ../../../prive/avant-apres.html
~~~

Le haut du fond est prolongé de 76 px par réflexion, et le bas est recadré d’autant. Contrôler les mains si la prise change. Pour comparer à cadrage identique, ajouter --sans-titre à etude.py avec un nouveau nom de sortie. Pour la première version documentaire à liste numérotée, remplacer etude.py par composition.py. Le lecteur avant-après affiche à gauche la vraie source, sans recadrage. Les légendes de ses boutons servent de raccourcis.

## Examiner les huit sources

Nommer les copies V26.mp4 à V33.mp4 dans un dossier contenant ces huit seules vidéos. Le lecteur passages.py s’appuie sur cet ordre et sur les horodatages extraits. Contrôler d’abord les empreintes des originaux contre les fiches de #8. Prévoir plusieurs Go pour les PNG.

~~~sh
python captures.py ../../../prive/references ../../../prive/images
python passages.py ../../../prive/images ../../../prive/essai.mp4 ../../../prive/passages.html
~~~

Le lecteur de passages rapproche deux fenêtres selon leur progression. Chaque côté conserve son propre numéro et son temps. Le ralenti à pas fixe facilite la lecture des images. Seul le MP4 final sert à juger le rythme sonore. Une autre entrée possible pour les captures seules est lot_zip.py avec une archive et une destination neuve, éventuellement --filtre typo. Elle produit des dossiers clip-NNN et un index local. Elle ne déduit pas les identifiants de référence.

## Contrôles et limites

Comparer le nombre d’images, la cadence et le hachage des paquets audio avec l’original. Vérifier les contours pendant les déplacements et relire les termes au format téléphone. Les captures de contrôle sont des JPEG réduits. Le passage d’un lecteur au suivant ne prouve ni la lisibilité humaine ni l’absence de défaut de détourage. Tester sans son la compréhension de la négation autour de la déchirure, puis avec la voix. Aucun média d’une référence n’entre dans l’encodage de la prise.
