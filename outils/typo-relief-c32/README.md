# Une phrase en mouvement · Deux essais de lumière

[Mission 2](https://github.com/emfreya0706-star/montage-ia/issues/2) · Codex C32 · Phase 02.1.1

## Intention et limites

Le regard doit suivre une phrase continue. Emmanuel a écarté les pictogrammes placés entre le déterminant et le nom dans la version de [#16](https://github.com/emfreya0706-star/montage-ia/pull/16). Il demande une apparition plus marquée, du relief et des couleurs plus présentes. Ce retour concerne cette exécution. Le choix entre Azur et Braise reste ouvert.

Le projet conserve les images et la piste audio de la prise autorisée, avec recadrage et étalonnage. Les titres français résument la phrase anglaise. L’essai privilégie les mots porteurs de sens. Le maintien d’une même géométrie pour les deux palettes permet de juger la couleur sans changer le mouvement.

## Séquence proposée

| Temps sur la prise | Traitement | À surveiller |
|---|---|---|
| 0 à 1,64 s | Les capitales sortent derrière les cheveux. Le sous-titre manuscrit se dévoile à gauche du visage. | La profondeur des lettres doit rester lisible sur le fond éclairé. |
| 1,50 à 8,88 s | Le verbe entre en grand puis laisse la place aux trois noms. Les entrées des noms commencent à 2,88, 4,82 et 7,11 s. Le déterminant quitte le plan avant son remplacement. | Écouter la phrase une fois. Vérifier la continuité du groupe nominal, les accents et la lisibilité du dernier mot. |
| 9,19 à 11,14 s | Le cadre se desserre pendant le geste. Les deux niveaux typographiques encadrent le visage. | Vérifier les contours sur la tête et la main en mouvement. |
| 11,09 s à la fin | Une rature exprime le rejet. Le papier se sépare vers 14 s. Le mot final s’avance sous la partie haute de la feuille. | Vérifier sans son que le spectateur identifie le mot retenu. |

Les [relevés V26 à V33](https://github.com/emfreya0706-star/montage-ia/blob/3f8285533b921003e9de3918069f09d53ab2315c/outils/typo-images-c32/reperes.md) documentent les mécanismes étudiés. La séparation des plans vient de V30 et le papier de V26. Le pictogramme de V33, le curseur de V31 et le point de V27 ont été retirés. La lumière balaie maintenant la surface des lettres.

Le relief est calculé en compositing. Le code projette chaque ligne en perspective, décale des copies du masque pour dessiner la tranche et calcule les reflets depuis les contours. La lumière au mur et le recadrage suivent les accents. Le premier plan est protégé par le masque de la prise. Le cache peut rester imprécis sur les cheveux ou une épaule sombre. Contrôler ces bords à taille réelle. Pour une variante sobre, consulter la prise d’origine sans habillage.

## Reproduire en local

Les [scripts de préparation de la prise](https://github.com/emfreya0706-star/montage-ia/tree/3f8285533b921003e9de3918069f09d53ab2315c/outils/typo-images-c32) fournissent captures.py, masque.py et les consignes concernant le modèle. Préparer hors du dépôt les PNG numérotés depuis zéro, images.csv et les masques correspondants. Conserver le MP4 original avec sa voix. Le montage est spécifique à ces 457 images de 720 × 1280 à 30 i/s. Un autre plan nécessite de revoir les temps et les positions.

Installer en environnement isolé Python 3.12, NumPy, opencv-python-headless, Pillow, et FFmpeg avec libx264. ONNX Runtime sert seulement à préparer les masques. Testé sous Linux. Lire depuis le dossier polices les fichiers [Anton-Regular.ttf](https://github.com/google/fonts/tree/main/ofl/anton) et [KaushanScript-Regular.ttf](https://github.com/google/fonts/tree/main/ofl/kaushanscript), renommés anton.ttf et kaushanscript.ttf. Conserver les deux notices SIL OFL 1.1 si les fichiers sont transmis.

Exécuter depuis ce dossier avec des chemins privés et deux noms de sortie neufs.

~~~sh
python -B -m unittest test_relief
python -B rendre.py ../../../prive/prise.mp4 ../../../prive/frames ../../../prive/alpha ../../../prive/polices ../../../prive/azur.mp4 --palette azur
python -B rendre.py ../../../prive/prise.mp4 ../../../prive/frames ../../../prive/alpha ../../../prive/polices ../../../prive/braise.mp4 --palette braise
~~~

La copie audio concerne une prise en AAC. Comparer son empreinte avant et après avec ffmpeg -v error -i fichier.mp4 -map 0:a:0 -c copy -f hash -hash sha256. Vérifier ensuite le rythme sur la vidéo normale et les trois transitions au ralenti. Les tests automatiques contrôlent la géométrie, le texte, les palettes et un masque synthétique. Aucune note artistique n’est déduite de ces tests.
