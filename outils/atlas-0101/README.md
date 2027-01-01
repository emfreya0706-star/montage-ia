# Atlas typographique · 06 à 17

Recherche ouverte, phase 02.1.1, mission #2. Proposition complémentaire à la [PR #22](https://github.com/emfreya0706-star/montage-ia/pull/22). Les cinq premières études restent dans leur proposition. Aucun favori ni validation artistique ne découle des tests. Aucune dépendance à une autre branche.

## Essayer

Ouvrir index.html avec Chrome récent depuis une copie du dépôt en conservant les dossiers. Tout le dessin est local. Les 32 familles utilisent les polices installées sur le poste. Une étoile signale un remplacement probable. Vérifier les deux polices avant export. Aucune police redistribuée.

1. Regarder 08 pour la reprise ou 07 pour une démonstration. Chaque étude dure cinq secondes en trois plans de 50 images. Comparer à vitesse normale, puis au ralenti.
2. Mettre en pause sur le plan intéressant et choisir « Isoler ce plan ». Modifier un seul paramètre à la fois. Les vignettes donnent des exemples, le grand lecteur montre le rendu final. Une modification isole le plan en cours.
3. Comparer la coupe directe aux 36 animations. Tester la lisibilité des accents, la hiérarchie des deux lignes, le rythme, la place du visage et les bords du cadre. Les 40 placements sont des points de départ ajustables. Les 32 palettes permettent de modifier fond, texte et accent séparément.
4. Exporter la fiche JSON avec les réglages ou le MP4 vertical muet de 150 images. L’export demande WebCodecs avec encodage AVC. La vitesse de lecture ne modifie pas le fichier. Aucun rush personnel à déposer ici.

## Parcours de comparaison

| Étude | Sujet | Gestes dans l’ordre |
| --- | --- | --- |
| 06 | Une décision | Contour → Ressort → Bascule |
| 07 | Le tri | Assemblage → Déchiffrement → Sceau |
| 08 | La reprise | Chute en cascade → Remontée → Rebond par lettre |
| 09 | La parole | Pendule → Sablier → Rideau |
| 10 | Du détail au sens | Loupe → Iris → Déploiement |
| 11 | Une interface | Charnière → Frappe → Cartouche |
| 12 | Le changement | Mise au point → Oblique → Glissement |
| 13 | Derrière le chiffre | Pli central → Dédoublement → Portique |
| 14 | Le rythme | Échos → Approche → Accordéon |
| 15 | Le projet | Encre → Mosaïque → Demi-tours |
| 16 | La création | Onde → Orbite → Ruban |
| 17 | À l’écran | Stores → Relais → Balayage |

## Étendre la bibliothèque

Les tables de bibliotheques/02-typographies/atlas-index.js contiennent les familles, les triplets de couleurs, les placements en pourcentage, les intentions indicatives et les trois plans par étude. Les indices des gestes démarrent à 1, le 0 est la coupe témoin. Les autres tables démarrent à 0. Ajouter à la fin et garder les identifiants. Ajouter le geste dans bibliotheques/01-animations/atlas-gestes.js puis une étude et actualiser le test de couverture. Faire des variantes libres, y compris des créations en dehors de ce répertoire. Ne transformer aucune appréciation en règle automatique.

Le compositeur est dans atelier.js. export.js reprend le multiplexeur AVC de la proposition #22, avec le panneau attaché au lecteur. Pour tester, charger verifier.js après les scripts dans une copie locale ou exécuter son contenu dans la console de l’atelier. Il interrompt la lecture et réinitialise le choix.

## Contrôles et limites

Sur Chrome sous Windows, 32 familles détectées sur le poste. Pour 1 152 couples police et geste, échantillonnage à 108 × 192 aux images 4, 11, 24 et 144. Vérification de présence de pixels contrastés à l’image 24 sur « Élan ». Les 36 suites d’images 4, 8 et 15 sont distinctes à réglages identiques. Parcours des 152 choix de la galerie et des 1 800 images des 12 études à taille réduite. Contraste minimal mesuré de 5,90 pour 1 sur couleur unie, pour le texte et l’accent par rapport au fond. La transparence pendant le mouvement et la vidéo réelle restent à vérifier. Essai MP4 muet de l’étude 08 relu en 1080 × 1920. Aucun test exhaustif de chaque combinaison de couleur, police, placement, texte et durée.

Prochaine étape proposée pour la revue artistique, comparer les entrées et travailler des sorties plus variées, des textures et des masques autour du sujet après choix sur fond neutre. Le fondu de fin actuel est commun. La superposition sur un visage, la transcription et la synchronisation avec la voix restent hors de cet atelier.

## Références techniques

- [Découpe du texte et masques, GSAP SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) et [décalages successifs, Motion](https://motion.dev/docs/stagger). Principes de mouvement réimplémentés sur Canvas, sans charger ces bibliothèques.
- [Segmentation des graphèmes, MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter) pour les accents et les séquences composées.
- [Contraste, W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) comme repère de lecture sur fond fixe.
