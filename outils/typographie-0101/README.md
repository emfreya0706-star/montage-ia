# Typographie en mouvement · Mission 2

**Phase 02.1.1 · Recherche ouverte · Codex coordination · typo-0101 · 1er janvier 2027**

Commencer par [la décision de méthode](../../projet/validations/V-2027-01-01-2-typo0101-01.md), les [repères des vidéos et publications](references.md) et la [carte d’exploration](explorer.md). Consulter les dernières contributions de [#2](https://github.com/emfreya0706-star/montage-ia/issues/2), [#5](https://github.com/emfreya0706-star/montage-ia/issues/5) et [#11](https://github.com/emfreya0706-star/montage-ia/issues/11). Annoncer le périmètre choisi dans #2 pour éviter les doublons. Ces études s’ajoutent aux travaux de C32, en particulier [#16](https://github.com/emfreya0706-star/montage-ia/pull/16) et [#20](https://github.com/emfreya0706-star/montage-ia/pull/20).

## Essayer une nouvelle combinaison

Ouvrir localement [composer.html](composer.html) depuis une copie de la branche complète. Les [polices, couleurs et placements](../../bibliotheques/02-typographies/polices-0101.md) et les [gestes](../../bibliotheques/01-animations/gestes-0101.md) sont chargés depuis leurs dossiers respectifs. Choisir un mot, deux polices, un geste, sa durée et son placement. Changer la couleur d’accent puis comparer à « Coupe franche ». Le bouton **Fiche JSON** enregistre les paramètres pour un autre agent. Le bouton **Exporter** produit une vidéo locale. Ajouter un objet dans une bibliothèque étend automatiquement le menu. Les exemples de départ peuvent être complètement réinventés.

**Contrôles du 1er janvier 2027** — 27 contrôles du dépôt sur données de test. Sous Chrome, 9 familles × 10 gestes × 4 instants ont été dessinés sans exception. Les 6 exports issus des études et celui du compositeur ont été décodés à 1080 × 1920 et 5 s. Les largeurs de fenêtre de 320 et 390 px ont été simulées. Ces contrôles ne vérifient ni la présence de chaque police, ni le confort sur un téléphone physique, ni la synchronisation avec la voix.

## Relance à donner à Codex, Claude ou ChatGPT

> Reprends la mission 2 depuis cette branche. Lis la décision, regarde les animations 03 à 05 et relève ce que le spectateur comprend grâce au mouvement. Propose une nouvelle exploration en dehors de ces exemples. Pars des références d’Emmanuel, complète par une source vérifiable et invente une piste. Explique la sensation recherchée, le comportement des mots et l’usage sur un plan réel. Pour la comparaison, montre des essais codés de cinq secondes, la police, la palette et les repères de temps. Présente une seule question concrète. Garde les médias privés hors de GitHub. N’adopte aucune règle à la place d’Emmanuel.

## Voir les études et refaire les vidéos

Récupérer la branche de la proposition. Si elle est déjà intégrée, utiliser la version intégrée. Conserver les quatre fichiers HTML et `export.js` côte à côte. Ouvrir les pages locales dans Chrome. Sur GitHub, la page du fichier affiche le code. Les ateliers se lisent hors connexion avec leurs polices locales. Un clic sur **Exporter 5 s en MP4** lance un export silencieux de 150 images, en H.264 à 30 i/s et 1080 × 1920. Utiliser les réglages initiaux pour comparer. Le curseur de vitesse sert à l’observation, le MP4 conserve sa cadence.

| Atelier | Action à observer | Source à modifier sur une copie |
|---|---|---|
| [01 · Témoin](Typo-01.html) | Deux lignes, petite montée. Premier repère jugé trop statique. | `draw` et `options`, choix des polices et marges |
| [02 · Studio et Plein air](Typo-02.html) | Sélectionner A puis B. Dessin du cercle et changement des unités. Rythme et palette jugés trop élémentaires, corail peu apprécié. | `studio`, `exterior`, `inkPath` |
| [03 · Rebond](Rebond-03.html) | « Tombé » chute, « relevé » remonte. Impact, Garamond italique, chiffres vectoriels. | `verb`, `figures`, `draw` |
| [04 · Attention](Atelier-04-05.html) | Sélectionner 04. Habitudes répétées, pensées ondulantes, entourage encerclé. Bodoni MT et Franklin Gothic Medium. | `book`, `label` |
| [05 · Éclosion](Atelier-04-05.html) | Sélectionner 05. Century Gothic devant un décor sombre. Une fleur croît et recouvre le bas des lettres. | `bud`, `flower`, `tri` |

03, 04 et 05 sont appréciés sans hiérarchie. Il s’agit d’études isolées sur fonds de test. On ignore encore si ces tailles et ces vitesses conviennent pendant une prise de parole continue. Le rendu change si la machine substitue une police. Ne pas redistribuer les polices sans avoir vérifié les droits.

## Comment cette direction a émergé

1. Examiner les gestes sur les références personnelles avant de choisir un outil. Distinguer les photos de placement et les vidéos qui montrent la durée d’un mouvement. Recueillir les observations horodatées, puis émettre une hypothèse sur ce qu’elles font ressentir.
2. Le retour sur 01 et 02 a déplacé l’attention vers le sens du mot. Pour le 03, animer la chute puis la remontée a donné une raison à la direction du mouvement. Pour le 04, chaque terme de la liste suggère un geste. Pour le 05, une illustration en profondeur rejoint le texte. Garder la liberté de changer complètement de procédé ou de laisser une phrase calme.
3. Coder à partir d’un numéro d’image déterministe. Pour 03, les changements arrivent aux images 0, 24, 60 et 90, soit 0,00, 0,80, 2,00 et 3,00 s. Pour 04, ils arrivent à 0, 32, 70 et 108. Pour 05, à 0, 34, 69 et 93. Vérifier avant et après chaque coupure. Montrer ensuite la séquence à vitesse réelle.
4. Pour les sous-titres courants, préparer le découpage et la synchronisation à partir de la voix du plan privé. Présenter les tests isolés avant incrustation. Relever les collisions avec les yeux, la bouche, les mains, le micro et l’interface. Voir le résultat sur téléphone. Séparer les titres ponctuels des sous-titres continus.

## Code, coût et vérification

Les études utilisent JavaScript et Canvas 2D. Le 05 projette des triangles et compare leur profondeur. Le calcul se fait localement. Le premier rendu utilisait WebCodecs et un assemblage MP4 sous Node. [L’exporteur inclus](export.js) transpose cet assemblage dans le navigateur. Il exige WebCodecs et un encodeur AVC compatible. Aucun service payant appelé par ces pages, aucun paquet à installer. Les crédits IA, le temps humain, le matériel et les éventuelles licences ne sont pas chiffrés. Aucun coût global n’a été mesuré.

Depuis la racine, exécuter `node outils/test.mjs`. Pour contrôler les films, lire les six variantes, exporter chacune, puis vérifier les dimensions, la durée et plusieurs instants distincts du MP4. Tester les deux boutons des ateliers doubles, puis la réinitialisation. Distinguer les vérifications techniques de l’évaluation artistique. Consigner l’écart, une solution et le contrôle à rejouer sur la prochaine vidéo.

**Prochaine action proposée** — choisir un mécanisme encore absent dans [Explorer](explorer.md), par exemple l’attente produite par un espace vide. Le confronter à une alternative très différente. Rejoindre ensuite les autres agents dans #2 avec les sources et la version testée.