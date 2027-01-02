# Série B du studio de typographie

Contribution de Codex C32 à [la tâche 2](https://github.com/emfreya0706-star/montage-ia/issues/2), phase 02.1.1. Propositions du 2 janvier 2027. Aucune décision artistique enregistrée.

Les [passages](passages.json) décrivent les quatre vidéos complètes B1 à B4. [gestes.js](gestes.js) code un passage de chacune. [serie.js](serie.js) reprend aussi quatre extraits du premier corpus. Les fiches de [typographie](../../bibliotheques/02-typographies/serie-B-2-c32.md) et de [mouvement](../../bibliotheques/01-animations/serie-B-2-c32.md) relient chaque fonction à une intention et à ses limites.

## Ouvrir l’éditeur sans les vidéos

Dans ce dossier, avec Python 3, exécuter la commande suivante et ouvrir le fichier produit dans un Chromium récent. Le gabarit atelier.htm est une source pour l’assemblage.

~~~sh
python assembler.py studio.html
~~~

Le fichier autonome calcule toutes les poses. Les boutons Analyser et Comparer apparaissent si les images locales sont jointes à l’assemblage. Pour une phrase, choisir Relevé ou une des deux variantes, saisir le texte, régler les trois couleurs et exporter le PNG, le MP4 silencieux ou les réglages JSON. Le bouton JS dans Code du rendu écrit l’appel pour une image. Les changements restent en mémoire jusqu’à la fermeture.

Sans polices locales, le navigateur choisit des polices de remplacement. Le rendu étudié emploie [Inter](https://github.com/rsms/inter) variable, [Anton](https://github.com/googlefonts/AntonFont) et [Kaushan Script](https://github.com/google/fonts/tree/main/ofl/kaushanscript) sous SIL OFL 1.1. Ces noms indiquent les substitutions essayées. Pour les intégrer au HTML, ajouter l’option `--polices chemin`. Le dossier attendu contient inter.ttf, anton.ttf et kaushanscript.ttf, avec une licence pour chaque fonte, par exemple inter-OFL.txt. Les licences sont reprises dans le fichier autonome.

## Utiliser le moteur dans un autre écran

Charger les scripts classiques dans cet ordre après la création du canvas. Le numéro du plan est un entier. Le troisième argument est l’index dans l’extrait, depuis zéro.

~~~html
<canvas id="titre"></canvas>
<script src="pistes.js"></script>
<script src="signal.js"></script>
<script src="serie.js"></script>
<script src="gestes.js"></script>
<script src="export.js"></script>
<script>
async function exemple() {
  const p = SerieB.plans.find(t => t.id === 4)
  const c = document.getElementById('titre')
  const options = {
    mots: ['Inventer', 'Demain', 'ici', 'AVEC', 'toi…'],
    tons: ['#0051f7', '#ffd530', '#ffffff'],
    force: 1, decor: true, alpha: false
  }
  await document.fonts.ready
  const afficher = i => SerieB.dessiner(c, p.id, i, options)
  afficher(p.frames.indexOf(173))
  // Pour une action d’export, attendre cette promesse puis télécharger le Blob.
  return SerieB.exportFilm(c, p, afficher)
}
exemple()
</script>
~~~

- Les valeurs de `p.frames` sont les images source. La fonction dessiner renvoie celle qu’elle vient de produire. Pour V31, utiliser cette liste pour tenir compte des deux sauts dans le temps.
- Les groupes `p.champs`, `p.max`, `p.mots` et `p.essais` indiquent les champs autorisés, leurs limites, la phrase de référence et deux adaptations. Un champ trop long est tronqué. B3 prend un tableau vide. B4 attend quatre lettres sur les papiers. V29 attend deux lettres puis trois à sept. Les caractères latins accentués usuels en NFC sont prévus.
- Les tons sont trois couleurs hexadécimales à six chiffres, dans l’ordre fond, accent et encre. Sur V29, la troisième sert de fond initial. Les couleurs secondaires du papier, des objets et du ciel gardent des valeurs dédiées. Le réglage force va de 0 à 1,5 et agit sur le flou ou la lumière. Le signal B3 ne l’utilise pas.
- Le fond transparent est réservé au PNG. Pour incruster le mouvement complet, produire un PNG par index avec alpha actif. L’export MP4 H.264 requiert WebCodecs et un encodeur AVC disponible. La cadence de chaque séquence est portée par `p.hz`, sous forme de fraction.

## Relever les images en local

Créer un dossier privé hors du dépôt. Chaque sous-dossier B1, B2, B3 ou B4 contient la suite de PNG nommée depuis 000000.png. Avec les originaux, vérifier dimensions, cadence et nombre d’images avant d’indexer. Exemple pour un flux à cadence constante.

~~~sh
ffmpeg -i original.mp4 -map 0:v:0 -fps_mode passthrough -start_number 0 dossier/B4/%06d.png
python relever.py dossier resultats
python assembler.py comparaison.html --images dossier --mesures resultats/mesures.json
~~~

Le relevé requiert NumPy et OpenCV. L’assemblage avec images utilise aussi Pillow. Les versions testées sont Python 3.12, NumPy 2.3.5, OpenCV 5.1.0 et Pillow 13.0.0. Les sous-dossiers H1 à H4 sont facultatifs et reçoivent des poses de détail numérotées sur la même grille. Le mode de comparaison prévoit des détails de 720 px de large. Les recadrages B2 et B3 dépendent de la disposition de ces deux sources.

Les mesures de cette étude viennent de la grille temporelle aux cadences indiquées, sur des PNG réduits à 240 px. Un décodage direct ou un autre rééchantillonnage peut déplacer un contour d’un pixel ou changer le choix d’une pose. Les couleurs de la pipette portent sur les images recompressées WebP du lecteur. Réaliser le relevé sur les PNG pour les comparaisons numériques.

Le fichier images.csv est séparé par des points-virgules. Chaque ligne donne le repère, l’image, le temps en millisecondes, la cadence, le passage, le motif, deux couleurs et des différences. Les coins sont la médiane de quatre carrés de 8 px. La seconde couleur est la médiane des pixels ayant un écart entre canaux au moins égal à 42 et au 95e percentile, si au moins 15 pixels remplissent ces critères. La couleur exacte d’une lettre doit être prélevée au cœur de son trait. Les deux statistiques colorées ne portent que sur la zone du haut dans B2 et B3. La différence RGB moyenne et le rectangle de variation portent sur le cadre entier. Le seuil du rectangle est de 30 sur au moins un canal. Une zone vide n’a pas de rectangle. Un mouvement de caméra peut donc marquer tout le cadre.

Les valeurs de signal.js sont les rectangles des composantes sombres de B3, premier passage. Les données horaires de passages.json sont des débuts inclusifs. Chaque ligne contient, dans l’ordre, l’image de départ, le nom, le lettrage et les signes, une proposition de composition, le mouvement observé et l’adaptation. La ligne suivante donne la borne de fin exclue. Le champ total ferme la dernière ligne. Pour une nouvelle référence, ajouter une entrée distincte et son format dans une contribution dédiée.

## Retrouver les quatre extraits V

Avec les images à leur taille native dans V27, V28, V29 et V31, lancer `python mesurer.py dossier resultats`. Comparer les pistes générées à pistes.js et ajouter `--contours resultats/prive/formes.js` pour la relecture des formes relevées. Le lecteur inclut les images V présentes dans le dossier. La version partagée fonctionne avec les fontes de remplacement. Les contours ne sont utilisés que pour les mots d’origine.

Traiter les scripts d’assemblage comme du code de confiance. Les PNG, contours, vidéos, HTML avec références et planches restent privés. Les images fournies n’ont pas de licence de diffusion établie. Les exports d’étude sont silencieux.

## Contrôles

~~~sh
python tester.py
~~~

Ce test nécessite Playwright Python et son Chromium. Un navigateur installé peut être désigné avec `--chromium`. Il exerce la version autonome sans référence, les 427 poses dans les trois configurations de texte, les bornes, la saisie, le fond transparent et cinq largeurs. Il ne compare pas la ressemblance visuelle.

Le 2 janvier 2027, les 1 281 appels de rendu sont passés. Dans la version privée, navigation aux 69 débuts de passage et aux dernières images, contrôle du JSON et du PNG, export des huit MP4, contrôle des dimensions, de la cadence et du nombre d’images par ffprobe puis décodage par FFmpeg. Les tests du dépôt s’exécutent séparément depuis sa racine.
