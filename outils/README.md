# Outils de travail

Depuis la racine avec Node.js, sans installation de dépendances. Version de test initiale 24.

~~~sh
node outils/test.mjs
node outils/outil.mjs cherche "derriere sujet"
node outils/outil.mjs code E14 1
node outils/outil.mjs titre "E-MAILS" 0.5 3.5
node outils/outil.mjs zone 1080 1920 0.1 0.25 0.8 0.1
node outils/focus.mjs 1080 1920 0.1 0.25 0.8 0.1
node outils/outil.mjs srt outils/exemple.srt
node outils/outil.mjs controle outils/controle.json
node outils/outil.mjs memoire
~~~

- `cherche` interroge les 22 effets. Dans ce dépôt, `code` renvoie l’URL du fichier d’origine. Les références Git sont consignées dans l’index. Vérifier les dépendances et droits avant toute réutilisation.
- `titre` produit des paramètres en secondes. `zone` et `focus` calculent une zone et une superposition SVG statique en partant de la taille du rendu et de quatre fractions du cadre. Aucun masquage de données privées n’est assuré par ce voile.
- `srt` convertit chaque bloc de sous-titres en une entrée JSON minutée en millisecondes. Les frontières précises de chaque mot exigent un alignement distinct.
- `controle` lit un fichier renseigné avec notes et preuves. Le modèle B est principal, D secondaire. Une fiche vide donne « incomplet ». Copier le modèle pour chaque essai. Les scores sont fournis par l’évaluateur.
- `memoire` lit le journal manuel des corrections. Avant un montage, consulter les actions restantes. Ajouter une ligne anonymisée après chaque essai, sans écraser les précédentes.

Les 27 essais portent sur la logique des outils et des données simulées. Le montage vidéo complet reste à construire.
