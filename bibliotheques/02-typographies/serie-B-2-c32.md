# Série B · Lire un mot pendant que le cadre change

[Typographie, tâche 2](https://github.com/emfreya0706-star/montage-ia/issues/2) · [Gestes associés](../01-animations/serie-B-2-c32.md) · [69 passages](../../outils/studio-serie-b/passages.json) · [Mode d’emploi](../../outils/studio-serie-b/README.md)

## Intention

Le spectateur doit pouvoir repérer le mot qui donne son sens au plan, même si les autres éléments changent de place ou de taille.

## Observation

Quatre vidéos fournies en privé, étudiées le 2 janvier 2027. Auteurs et liens d’origine non vérifiés. Repères B locaux à cette série. Chaque vidéo a été échantillonnée à sa cadence de lecture sur toute sa durée. Mesures automatiques sur 2 421 images de 240 px de large, inspection des planches et des changements, puis contrôle de 16 poses en 720 px. Les images sont indexées depuis zéro. Les bornes en images sont inclusives. Les minutages sont arrondis et la fin temporelle est exclue. Le classement en passages est une lecture de montage.

| Source | Durée, cadence, images | Passage codé | Observation à contrôler |
|---|---|---|---|
| B1 · Still looking for an editor | 11,93 s à 30 i/s, 358 | 1–39, 0,033 à 1,333 s | L’amorce se décale vers le haut pour laisser la place aux caractères plus épais. Le cache passe du premier groupe au deuxième puis au mot de liaison. |
| B2 · SaaSWAVE | 25,50 s à 24 i/s, 612 | 531–562, 22,125 à 23,458 s | Le petit mot perd sa couleur. Les lettres du suivant dépassent les bords, puis la conclusion chute en taille. Panneau supérieur observé pour le rendu. |
| B3 · A quick breakdown of my animation in After Effects | 19,47 s à 30 i/s, 584 | 1–168, 0,033 à 5,633 s | Les légendes restent fixes. Les barres et la batterie se recomposent autour du Wi-Fi. Le lecteur conserve aussi les deux reprises. |
| B4 · Comment STICKER | 34,68 s à 25 i/s, 867 | 140–184, 5,600 à 7,400 s | Une sans blanche, une écriture liée jaune, une touche et des lettres en papier se superposent. Le poteau masque le mot de fin dans un autre passage, vers 29,32 s. |

## Interprétation et variantes

Les graisses, polices, couleurs et ordres de calques sont des propositions de reconstruction. Les mesures de pixels n’identifient pas les paramètres du projet de montage.

### B1 · Question en deux poids

Fonction **accroche**. Sur noir #121112, essayer Inter 470 pour la ligne haute et 790 pour le nom du métier en #FAFAFF. À la pose stable, la ligne haute occupe environ 103 px sur 240 et la seconde ligne, objet compris, environ 130. Le cache #00BCFF doit suivre la largeur du mot couvert. La diffusion peut dépasser la boîte, le rectangle garde ses bords nets. Les images 22–24, 25–27 et 28–29 forment trois accents distincts. À 30 l’ordinateur prend la place de « for ».

Pour « Tu cherches un monteur », garder « un » dans la phrase finale. Une icône à sa place casserait la lecture en français. Sur une interview, le fond transparent et le décor coupé laissent place au visage. Sans mouvement, garder les deux poids.

### B2 · Échelle du mot

Fonction **echelle**. Choisir un mot court et large, par exemple « Fort ». Tester Inter 792 en #EF2B79 sur ivoire #EFECE8, avec une amorce #1C1234. Le cadre utile est le rectangle du haut. En 544, le fût du R commence à environ 16 px sur 240. En 546, sa partie gauche est sortie. Les trois dernières lettres doivent apparaître assez longtemps pour que le mot entier puisse être déduit. En 555 et 556, le mot suivant mesure 128 px sur la grille, puis 49 px en 557.

Pour une annonce, réserver ce changement de taille à la promesse, jamais au prix ou aux conditions. Sur fond sombre, remplacer le rose par #FFDA32 et l’encre par #F5FAFF. Sans mouvement, tenir l’amorce et la conclusion à taille lisible.

### B3 · Signal et légende

Fonction **signal**. Dans une explication en deux panneaux, garder les légendes en petites capitales fixes sur la marge sombre. Le premier plan est un signe #08030D sur #DED8E5. Les points mobiles, le trait qui se courbe et le cœur Wi-Fi ont des rôles séparés. La variante bicolore souligne cette séparation. La recomposition du pictogramme ne donne aucune indication sur une police animée.

Sur une interface réelle, reprendre uniquement le signe du panneau supérieur. Pour un état statique, garder la pose 137. Si le mouvement signale un chargement, ne pas afficher l’état final avant sa fin réelle.

### B4 · Script et papier

Fonction **collage**. Le ciel bleu #0051F7 permet de lire à la fois la sans blanche et le jaune #FFD530. Les deux lignes se touchent. Le l de « Cool » traverse la première. Une ombre bleue courte aide à distinguer les jambages sur les pixels clairs. Le script atteint environ 101 px de hauteur en 157 sur une image de 240 × 427, puis environ 56 px en 166. La touche se place à droite dès 159. Les quatre papiers commencent en 167, 169, 171 et 173. Le texte blanc revient en bas à droite.

Sur un fond de ciel clair, déplacer le groupe vers une zone bleue ou assombrir localement le fond. Sur un aplat violet, essayer une sans blanche et un seul accent jaune. Le mot source utilise un tracé dessiné à la main. Les autres mots utilisent Kaushan Script. Vérifier au moins une ascendante et la place de la première ligne. Sans mouvement, conserver la ligne claire et le script puis omettre les accessoires qui n’apportent rien au message.

## Réalisation et limites

[gestes.js](../../outils/studio-serie-b/gestes.js) contient les quatre fonctions et les variantes. [relever.py](../../outils/studio-serie-b/relever.py) régénère les indicateurs et les poses de B3. Les choix de tracé, de découpe et de perspective restent des approximations. Le ciel est redessiné, les logos et les écrans de travail ne font pas partie de l’export. Le lecteur permet de prélever une couleur sur une image et de comparer un autre texte. Les valeurs de l’aperçu compressé sont indicatives. Sons et musique exclus de l’étude.

Tests du 2 janvier 2027 sous Chromium. Les 69 passages sont accessibles et les quatre extraits B ont été décodés après export MP4. Les tests de l’atelier et les modalités de reproduction sont dans le [guide technique](../../outils/studio-serie-b/README.md). Aucune licence de réutilisation publique des références n’a été établie. Images réservées à la consultation privée.

## Avis et suite

À étudier avec Emmanuel. La mise en bibliothèque suit la méthode de [la contribution 25](https://github.com/emfreya0706-star/montage-ia/pull/25). Aucun choix de police ou de palette n’est acquis. Prochaine action, comparer sur téléphone B4 aux images 156 et 184 pour décider si la boucle peut croiser la première ligne avec cette amplitude.
