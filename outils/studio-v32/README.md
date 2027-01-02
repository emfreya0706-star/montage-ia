# Studio V32 · Guide pour le montage et les agents

[Catalogue des 20 compositions et cas du carton rouge](../../bibliotheques/02-typographies/V32-2-studio.md) · [Fiches exécutables](../../bibliotheques/02-typographies/v32-fiches.js) · [Atelier](atelier.htm)

## Prendre en main un plan

1. Récupérer la branche entière. Ouvrir `outils/studio-v32/atelier.htm` dans un navigateur récent, en gardant les dossiers relatifs. Aucune installation pour cette étape. Sur le paquet privé, ouvrir directement `Studio-V32.html`.
2. Choisir la composition. **Fiche** indique son rôle, le passage, les entrées cliquables et les situations à éviter. Les numéros V32 sont ceux de la référence à partir de zéro. **Revoir** conserve le texte du plan étudié.
3. **Adapter** permet d’écrire, de changer la police ou la couleur de chaque groupe et de choisir un fond. Le réglage **Encres auto** remet les couleurs de la palette. Le rythme affecte la durée exportée. Le ralenti sous le lecteur sert uniquement au contrôle.
4. Essayer une photo locale, recadrée au centre. Les placements Haut et Buste sont des départs fixes. Vérifier la lisibilité à la main. Aucun suivi automatique du visage. La photo ne quitte pas le navigateur.
5. **Projet** enregistre la composition sélectionnée, ses réglages et sa fiche en JSON. Importer le fichier dans l’atelier pour la rouvrir. Une photo est référencée par son nom et doit être rechargée. Le navigateur ne sauvegarde pas les modifications d’une session à l’autre.
6. **PNG** exporte une image avec transparence si demandée. **Exporter MP4** produit le plan entier avec fond et sans son en 720 × 1 280 à 16 i/s. Il nécessite WebCodecs et un encodeur AVC. Pour l’incrustation dans un autre montage, préférer les PNG transparents ci-dessous.

## Reproduire et adapter

| Matériel disponible | Résultat |
| --- | --- |
| Dépôt seul | 20 animations paramétriques et leurs exemples. Revoir utilise le libellé de la référence avec les caractères de la bibliothèque. |
| Paquet privé avec `V32-Code.zip` | Revoir utilise le moteur et les tracés de #24. La copie du MP4 original n’est pas nécessaire. |
| Projet JSON sauvegardé | Même adaptation, texte et réglages avec la même version du moteur. Pour une égalité de pixels, utiliser le même navigateur et les mêmes polices, ainsi que l’image de fond si nécessaire. |

Les formes extraites sont des données de travail privées. Ne pas publier l’archive, un HTML assemblé avec elle ou les images calculées. En leur absence, le moteur de #24 et son script d’extraction permettent de les régénérer à partir du MP4 autorisé. Les tracés redessinés en code ne garantissent pas la police originale. Masse et Pixel couvrent principalement les capitales latines. Manuscrite couvre les notes de l’exemple. Pour les signes non couverts, un repli vers des fontes locales s’applique. Les options Sans et Sérif dépendent aussi du système.

### Utiliser la bibliothèque dans une autre page

Charger les quatre scripts dans cet ordre. Exemple de chemins pour une page au niveau de la racine du dépôt.

```html
<canvas id="titre" width="720" height="1280"></canvas>
<script src="bibliotheques/08-couleur/v32-couleurs.js"></script>
<script src="bibliotheques/02-typographies/v32-fiches.js"></script>
<script src="bibliotheques/02-typographies/v32-lettres.js"></script>
<script src="bibliotheques/01-animations/v32-gestes.js"></script>
<script>
const canvas = document.getElementById('titre')
const plan = V32.creer('impact', {
  textes: ['C’EST', 'TRÈS', 'HAUT'],
  encres: [null, null, '#fff1cc'],
  couleurs: { fond: '#d81313', texte: '#f3b917' },
  vitesse: 1
})
const debut = performance.now()
function lire(temps) {
  const i = Math.floor(Math.max(0, temps - debut) * 16 / 1000)
  V32.dessiner(canvas, plan, i % V32.duree(plan))
  requestAnimationFrame(lire)
}
requestAnimationFrame(lire)
</script>
```

Le moteur redessine tout le canevas à chaque appel. Pour une incrustation, passer `transparent: true` et composer ce calque sur la vidéo. Pour conserver le rythme sur une séquence à 25 ou 30 i/s, utiliser `Math.floor(16 * secondesLocales)` comme indice. Les coordonnées x et y décalent le groupe en pixels et la taille est un facteur. Le fichier `v32-fiches.js` donne le nombre et l’ordre des entrées. L’onglet Code génère l’appel correspondant à la pose du projet ainsi qu’une vue de la fonction de dessin.

### Assembler et exporter hors ligne

Depuis ce dossier, utiliser Python 3.12. Pour assembler, la bibliothèque standard suffit. Donner un nom de sortie neuf hors du dépôt. La seconde commande est facultative.

```sh
python assembler.py "$TRAVAIL/Studio.html"
python assembler.py "$TRAVAIL/Studio-prive.html" --archive "$TRAVAIL/V32-Code.zip"
```

Pour les séquences PNG, installer le paquet Python Playwright et son Chromium ou ajouter `--chromium` suivi du chemin d’un Chromium installé. Les dossiers de sortie doivent être neufs ou dépourvus des images à produire.

```sh
python rendu.py "$TRAVAIL/titres" --projet "$TRAVAIL/mon-plan.json" --alpha
python rendu.py "$TRAVAIL/rouge" --archive "$TRAVAIL/V32-Code.zip" --debut 531 --fin 559 --sans-legendes
python rendu.py "$TRAVAIL/relecture" --archive "$TRAVAIL/V32-Code.zip"
ffmpeg -v error -framerate 16 -i "$TRAVAIL/relecture/%06d.png" -c:v libx264 -pix_fmt yuv420p -crf 14 -movflags +faststart "$TRAVAIL/relecture.mp4"
```

La fin est exclue. Les indices d’un projet démarrent à 0. Ceux de la relecture conservent les numéros V32. Dans ce dernier cas, ajouter `-start_number 531` avant `-i` pour le seul carton rouge. Le mode privé lit le moteur du paquet dont l’empreinte est contrôlée et injecte les données JSON dans un HTML local.

## Ajouter une référence au studio

- Chercher le numéro et les relevés déjà disponibles. Distinguer une source visionnée d’une hypothèse. Noter le plan, la cadence, l’origine des indices, les entrées, la pose, le départ et ce que la voix dit à ces instants.
- Choisir une intention. Relier mouvement, formes, graisse, casse, couleurs, fond, occupation du cadre et risque de double lecture. Prévoir une option sobre et un cas où l’effet ferait perdre de l’information.
- Réutiliser le code adapté si le geste existe. Pour un effet nouveau, déposer des fichiers distincts par référence et tâche, garder les versions précédentes et exposer une fonction déterministe par image. Isoler les données privées du dessin générique.
- Comparer une reproduction au même instant, une adaptation en français et un essai sur la prise réelle. Contrôler les accents, les limites du cadre, la voix, les chiffres et les zones masquées. Conserver les réglages, tester leur réouverture et montrer le résultat à Emmanuel.
- Lier la contribution à la tâche et au fil commun. Enregistrer séparément les décisions explicites, avec leur périmètre et leur version. Une entrée dans le catalogue ne vaut pas approbation visuelle.

## Vérifications

Le script [verifier.js](verifier.js) s’exécute après les scripts de l’atelier. Il rend les fenêtres à taille réduite et vérifie aussi la présence d’encre aux poses. Le multiplexeur MP4 de [#22](https://github.com/emfreya0706-star/montage-ia/blob/f0bba6eb6a1cce7766231a9b0b99a329cb36a2dc/outils/typographie-0101/export.js) a été adapté à la cadence de V32 et à une durée variable.

Contrôles locaux du 2 janvier 2027 sur Chromium. 20 fiches, 675 images cumulées dans les fenêtres, 100 poses pour cinq familles, six longueurs de compteur, cinq configurations invalides refusées. Les 40 appels générés pour les deux modes retrouvent leur pose dans les deux assemblages testés. Le mode privé reproduit les 754 PNG de #24 à l’octet près dans cet environnement. Cela ne mesure pas l’identité avec la vidéo source.

Réimportation du JSON, ajout et retrait d’une photo, PNG avec alpha et MP4 du carton rouge contrôlés. Largeurs simulées de 320 à 1 440 px. Essai sur téléphone physique et validation artistique encore ouverts.
