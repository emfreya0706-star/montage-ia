# V32 · Isoler le mouvement de la typographie · #2

## Intention

Voir comment le spectateur passe du mouvement d’un chiffre à la lecture de sa valeur. Comparer la source et un rendu sur fond uni au même instant. Étude locale, phase 02.1.1, dans la suite de #12 et #16.

## Observation

V32 du corpus de #8, visionnée le 1er janvier 2027. Fichier fourni, auteur et lien public non vérifiés. Contrôle par planches et par fenêtres image par image. Les 754 images de 720 × 1 280 sont numérotées à partir de zéro, à 16 images par seconde.

| Temps en secondes | Indices inclus | Lecture |
| --- | --- | --- |
| 27,125 à 28,0625 | 434–449 | WHEN puis PRICES puis CRASHED en rouge, sortie groupée vers le haut |
| 28,125 à 29,4375 | 450–471 | Nouvelle ligne, agrandissement de MARKET et filet rouge à partir de 460 |
| 29,5 à 30,75 | 472–492 | Arrivées aux images 472, 474 et 476. Le zéro central monte |
| 30,8125 à 31,375 | 493–502 | Le 3 arrive par le bas. P, PER, PERC, PERCEN puis PERCENT de 498 à 502 |
| 31,75 à 33,125 | 508–530 | Le bloc s’écarte et le timbre US remonte en tournant |
| 33,1875 à 34,875 | 531–558 | Trois lignes jaunes démarrent à 531, 540 et 550 |

Les sous-titres annoncent 230 % pendant que les chiffres affichent encore 200 durant 15 images, de 478 à 492. Le décalage est conservé pour l’étude.

## Interprétation et variantes

Le changement de hauteur distingue le chiffre qui change. Le sens du mouvement et le texte du bas peuvent aussi se concurrencer. Tester la même séquence avec et sans sous-titres. Pour une information où une erreur de valeur serait coûteuse, une variante à étudier consiste à présenter directement le montant final.

Le rendu reprend les contours d’un état lisible par mot, les courbes de déplacement, les entrées en cascade, les ombres et le grain. Les chiffres du compteur, le timbre et les lettres du carton géographique sont redessinés en code. Le fond graphite éclaircit certaines encres sombres pour garder le contraste. Les aplats suivent les couleurs des plans. Le décor, les portraits, les caches liés aux objets et le contenu interne du téléphone sont écartés.

Les contours restent sensibles à la compression. Les lettres cachées, les polices d’appoint, certaines rotations, les ombres et les derniers titres publicitaires sont approchés. La police originale et les courbes du projet de montage restent inconnues. Aucun résultat de perception ou d’identité pixel à pixel n’est déduit du contrôle des positions.

## Réalisation

Les droits des médias restent à leurs détenteurs. Garder en local les images, les formes obtenues, les vidéos et le lecteur assemblé. Le dépôt contient le code et le gabarit. Utiliser uniquement la source V32 autorisée. Aucune requête réseau du lecteur.

Depuis ce dossier, définir la variable d’environnement `V32` avec le chemin absolu du MP4 et `TRAVAIL` avec celui d’un répertoire local neuf, hors du dépôt. Utiliser Python 3.12, NumPy, OpenCV, FFmpeg, puis Playwright et Chromium pour l’export PNG.

```sh
mkdir -p "$TRAVAIL/images"
ffmpeg -v error -i "$V32" -map 0:v:0 -fps_mode passthrough -start_number 0 "$TRAVAIL/images/%06d.png"
python formes.py "$TRAVAIL/images" "$TRAVAIL/formes.json"
python assembler.py "$TRAVAIL/formes.json" "$TRAVAIL/lecteur.html" --reference "$V32"
```

Si les PNG de #16 sont disponibles, les réutiliser directement. Pour une lecture autonome sans son, retirer l’option `--reference` et sa valeur. L’ajout de cette option embarque une copie privée du MP4 dans le HTML. Les flèches permettent d’avancer et de reculer d’une image. Le menu propose notamment la vidéo entière et le changement de chiffre seul.

```sh
python exporter.py "$TRAVAIL/formes.json" "$TRAVAIL/rendu" --fond plans
ffmpeg -v error -framerate 16 -i "$TRAVAIL/rendu/%06d.png" -i "$V32" -map 0:v -map 1:a -c:v libx264 -crf 14 -pix_fmt yuv420p -c:a copy -movflags +faststart "$TRAVAIL/animation.mp4"
```

Les paramètres `--debut 432 --fin 559 --titres-seuls --fond transparent` exportent uniquement les 127 images centrales sans sous-titres sur fond transparent. Utiliser une destination différente pour chaque passage. Ajouter `--chromium` suivi du chemin de l’exécutable si nécessaire.

## Vérifications et suite

- 46 répliques et 59 images de chiffres mesurées, soit 171 boîtes de chiffres. Pour chacune, le rectangle de l’encre claire du rendu PNG avant compression rejoint les dimensions et la position relevées, au seuil de 157 dans les trois canaux. C’est un contrôle du placement imposé au moteur.
- Le second export des indices 432 à 558 donne les 127 mêmes PNG. Transparence contrôlée séparément sur 492 et 493.
- Rendus complets et comparaison à 16 images par seconde, 754 images chacun. Piste AAC de la source conservée et contrôlée par empreinte.
- Chromium, fenêtres de 1 224 × 839 et 390 × 844, avec et sans référence. Contrôles de lecture à vitesse réduite, déplacement d’une image, fond, sous-titres et export PNG. Essai mobile simulé.

À relire avec Emmanuel. Prochaine action proposée, comparer la transition des images 492 à 493 à vitesse normale et au quart de la vitesse sur téléphone. Aucun choix artistique validé.
