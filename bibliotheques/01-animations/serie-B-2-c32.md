# Série B · Huit mouvements à comparer

[Tâche 2](https://github.com/emfreya0706-star/montage-ia/issues/2) · [Étude de la lettre](../02-typographies/serie-B-2-c32.md) · [Guide de reproduction](../../outils/studio-serie-b/README.md)

## Intention

Le mouvement doit permettre de prévoir où lire le groupe suivant. Chaque essai peut être rejoué à l’arrêt pour évaluer ce qu’il apporte.

## Observation et hypothèses

Étude du 2 janvier 2027 à partir des fichiers privés fournis, dans la continuité de [la contribution 16](https://github.com/emfreya0706-star/montage-ia/pull/16). Auteurs et liens publics non vérifiés. B1 à B4 sont décrits dans la fiche de typographie. Pour les extraits V, 143 images ont été relevées à la taille source. Les bornes en images sont inclusives et la numérotation part de zéro. Les minutages ci-dessous indiquent le début des extraits.

| Fonction | Images, cadence, début | Ce qui est visible | Ce qui est reconstruit |
|---|---|---|---|
| accroche, B1 | 1–39 à 30 i/s, 0,033 s | Deux lignes de poids différent. Trois mots sont recouverts successivement. | Translation puis rotations décalées. La position du cache dépend des largeurs de mots. |
| echelle, B2 | 531–562 à 24 i/s, 22,125 s | Un carré traverse le premier mot. Le second déborde. Le dernier rapetisse. | Masque mobile, positions horizontales par image, trois zones de flou puis paliers de taille. |
| signal, B3 | 1–168 à 30 i/s, 0,033 s | Le disque se réduit, les signes se forment puis s’assemblent. | Boîtes des îlots noirs, arcs et angles interpolés. Le dernier zoom et les deux répétitions sont consultables dans le lecteur. |
| collage, B4 | 140–184 à 25 i/s, 5,600 s | La grande boucle se redresse, se penche puis rétrécit avant les impacts à 80 ms d’écart. | Dévoilement horizontal, tracé du mot, changement d’échelle et d’inclinaison, apparition de quatre lettres sur papiers distincts. |
| lumiere, V27 | 93–129 à 30 i/s, 3,100 s | Le point lumineux précède « You looked ». Le Y apparaît dès 96. | Suivi local du centre lumineux, corrélation des lettres avec la pose 128, halo, traînée et onde calculés. |
| miroir, V28 | 459–488 à 29,97 i/s, 15,315 s | Amorce sombre, mot rouge « WORD » et reflet qui monte avec lui. | Rectangle détecté par dominance rouge, estimation du flou vertical, symétrie autour du pied, trame et vignette. |
| ligneMobile, V29 | 118–144 à 30 i/s, 3,933 s | « IN BLOOM » en rouge sur fond noir puis pâle. Le M change de colonne en 124. | Indexation des composantes colorées, pose 130, nouveau cadrage en 133. Les lettres coupées sont estimées à partir des deux O entiers. |
| curseur, V31 | 201–219, 238–252 et 266–280 à 24 i/s, 8,375 s, 9,917 s et 11,083 s | Les trois mots apparaissent jusqu’au trait vertical. Les objets se transforment à gauche. | Masque calé sur le bord du pavé puis contraction. Appareil, livre et disque redessinés. Les passages intermédiaires sont omis. |

## Adaptations

- V27 convient à une question en une ligne. Sur #020104, réserver #FF851F au passage du point, puis ramener les lettres à #F0ECF1. Une grille trop claire réduit le contraste. Sur vidéo réelle, couper la grille et le halo avant d’augmenter le corps.
- V28 convient à une promesse verticale de trois à six lettres. Anton resserré, rouge #B2181B sur #FAFBFC et amorce #242324. La variante « sur un seul PLAN » utilise le bleu #1645DC sur papier crème. Retirer le reflet si le bas du plan contient déjà des informations.
- V29 convient à un chapitre graphique court. Inter 350 élargie, #D91A2B sur noir puis #F4EEF5. En pause, retenir 132 pour la ligne et vérifier la lisibilité avant le recadrage. En version sobre, garder un seul fond.
- V31 convient à une liste où chaque objet donne le sens du verbe. Inter 760 crème sur #151217, accent vermillon #E62F14. Si le sujet existe déjà dans le cadre, conserver seulement le masque et le trait.

## Réalisation

Les [pistes](../../outils/studio-serie-b/pistes.js) décrivent les positions de V. Le [script de mesure](../../outils/studio-serie-b/mesurer.py) peut relever les contours privés sur des poses stables. Le [rendu](../../outils/studio-serie-b/serie.js) se rabat sur des fontes remplaçables si les contours sont absents ou le texte change. La [série B](../../outils/studio-serie-b/gestes.js) ajoute quatre plans à la même interface. Le moteur propose aussi une sortie PNG transparente. Aucun son n’est ajouté.

Le test de l’atelier a exercé les trois configurations des 427 poses sans fichiers privés. Les huit exports ont retrouvé leur nombre d’images et leur cadence après décodage. La comparaison visuelle fait apparaître des écarts dans les silhouettes des lettres, les objets, les lumières et les fonds. Les trajectoires intermédiaires des originaux et les réglages du logiciel source restent inconnus.

## Avis et suite

À relire avec Emmanuel. Aucun modèle validé, aucune modification de V32. Reprendre par le croisement des deux lignes de B4 aux images 156 et 184, sur téléphone.
