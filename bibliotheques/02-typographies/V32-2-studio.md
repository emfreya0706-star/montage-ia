# V32 · De la référence au plan modifiable · #2

[Ouvrir l’atelier depuis une copie de la branche](../../outils/studio-v32/atelier.htm) · [Guide du moteur](../../outils/studio-v32/README.md) · [20 fiches détaillées](v32-fiches.js) · [Dessin des caractères](v32-lettres.js) · [Mouvements](../01-animations/v32-gestes.js) · [Couleurs](../08-couleur/v32-couleurs.js)

## Intention

Permettre au monteur de retrouver une écriture pour une idée précise, d’en voir le mouvement et de changer le texte en conservant la logique du plan. Les propositions restent ouvertes au choix d’Emmanuel.

## Observation

V32 du corpus #8, fichier fourni, visionné le 1er janvier 2027, auteur et URL publique non vérifiés. Les observations et mesures viennent des propositions #12, #16 et du [rendu #24](https://github.com/emfreya0706-star/montage-ia/tree/73794f525a0302b2c7ec4b859a9e88744bdeddab/outils/typo-v32-c32). Les indices ci-dessous commencent à zéro, à 16 images par seconde. La vidéo a 754 images. Chaque fiche associe une observation à des suggestions d’emploi. Les fenêtres sont parfois superposées, notamment la légende et les chiffres.

| Quand le spectateur doit… | Appel V32.creer | Images de la source | Composition |
| --- | --- | --- | --- |
| Retenir une conclusion | `impact` | 531–558 | Trois lignes massives se poussent vers le haut |
| Sentir la rupture | `cassure` | 432–449 | Deux mots blancs, puis le verbe rouge |
| Repérer le prochain sujet | `filet` | 450–471 | Le dernier mot reçoit un soulignement progressif |
| Voir une valeur changer | `cartes` | 472–530 | Seules les positions modifiées basculent |
| Comparer deux dates | `dates` | 362–405 | Un mot fin, puis une année sur un rectangle |
| Identifier une série | `indice` | 220–244 | Sigle et chiffres se dévoilent en deux temps |
| Comprendre l’unité | `hausse` | 248–280 | Le nombre glisse pour accueillir le signe |
| Lire une révision | `collage` | 18–63 | Une vignette remplace deux chiffres |
| Mesurer une ampleur | `bloc` | 87–136 | Les lignes épaisses remplissent la colonne |
| Suivre un débit de parole | `cascade` | 138–163 | Six groupes sur deux lignes |
| Compter une durée | `compte` | 164–190 | Trois coups suivis d’une synthèse |
| Isoler un verbe | `vente` | 195–209 | Ombre franche et deuxième ligne plus haute |
| Comprendre un pourquoi | `tampon` | 330–361 | Étiquette, puis réponse au-dessus |
| Distinguer deux moments | `cadres` | 408–431 | Les cartouches changent de hauteur |
| Entendre une insistance | `prix` | 560–580 | Trois rangs descendent en sortie |
| Ressentir une attente | `vague` | 581–593 | Départs décalés par lettre |
| Lire une question | `carnet` | 595–639 | Le manuscrit s’écrit par fragments |
| Découvrir l’alternative | `carton` | 640–665 | Le rectangle précède le texte |
| Retenir l’action finale | `fin` | 666–753 | Titre, destination, puis invitation |
| Lire une réplique | `legende` | 478–510 | Texte clair sur bande translucide |

## Interprétation et variantes

### Sur quelle image poser le rouge ?

Le carton de 33,1875 s fonctionne comme la réponse au nombre montré juste avant. Passer du vert au rouge marque la fin du calcul. Les mots se superposent dans le temps, ce qui laisse la première ligne lisible lorsque la dernière apparaît. Sur un autre montage, reprendre cette construction au moment où la voix tire une conclusion. Si la courbe sert encore à comprendre le chiffre, la laisser visible avant de couper.

| Événement | Temps depuis la coupe | Position verticale sur 1 280 px |
| --- | --- | --- |
| La première ligne apparaît | 0 s | 747 px |
| La deuxième pousse la première | 0,5625 s | 566 et 690 px dans le moteur |
| La troisième démarre plus bas | 1,1875 s | 456, 580 et 832 px |
| Les trois lignes sont lisibles | 1,5625 s | 410, 534 et 716 px |
| Coupe | 1,75 s | Fin de la fenêtre |

Le code de `impact` reprend ces positions, les hauteurs 99, 146 et 148 px, le grain et l’ombre. L’alphabet Masse est dessiné en courbes et polygones. Les accents possèdent leur propre espace. L’atelier limite les déformations quand la longueur change. Si un mot devient trop petit, redistribuer le texte ou garder une seule ligne au lieu de l’étirer.

| Contexte | Fond de départ | Texte ou accent | Contrôle à faire |
| --- | --- | --- | --- |
| Après une statistique, conclusion énergique | Rouge `#D81313` | Or `#F3B917` | Contraste 2,92 pour 1. Essayer `#FFF1CC` sur la dernière ligne pour atteindre 4,65 |
| La même conclusion avec un contraste plus fort | Brique `#8A151B` | Ivoire `#FFF3CF` | 8,61 pour 1. Contrôler que l’ombre conserve un relief utile |
| Explication sur un écran sombre | Nuit `#11192A` | Citron `#FFDF45` | Éviter la zone du clic et le texte du logiciel |
| Face caméra | Photo ou image du plan | Encre claire sur vêtement sombre | Essayer Buste. Contrôler la bouche, les mains et la place des légendes sur tout le mouvement |
| Lecture de données | Vert `#4C673A`, cartes `#BE1419` | Blanc `#F2F0ED`, contour `#100D0F` | Rouge et vert ont ici une luminance voisine. Garder la silhouette, le contour et l’unité |

Les rapports sont calculés sur aplats par luminance relative selon le [calcul W3C](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio). Ils servent de repère. Ils ne mesurent ni la vidéo, ni les ombres, ni la perception des lettres en mouvement. Les choix de couleurs sont des options. Un mot rouge peut contredire le sens d’une baisse de prix favorable.

### La bascule du chiffre

Dans V32, la légende « at 230 % » apparaît à 478. La carte porte encore 200 jusqu’à 492. Le 3 arrive à 493. En adaptation, utiliser une valeur de départ réellement justifiée et synchroniser le résultat avec la voix. Pour un nombre qui ne change pas, entrer deux fois le montant final et choisir la position fixe. Laisser le dernier champ vide si aucun timbre ne sert le propos.

## Réalisation

Le fichier [v32-fiches.js](v32-fiches.js) fournit pour chaque plan le texte observé, un exemple, les entrées, la pose, le fond, les variations, les limites et l’option sobre. Le mode privé conserve le dessin du rendu précédent. Le dessin paramétrique permet de composer d’autres mots. Les deux chemins sont décrits dans [la notice technique](../../outils/studio-v32/README.md). Les médias et les contours dérivés restent locaux. Aucun nom de police d’origine n’est affirmé.

## Avis et suite

Méthode de mise en bibliothèque demandée par Emmanuel. Rendus et variantes à étudier. Prochaine vérification proposée, regarder sur téléphone la même conclusion avec Or sur rouge et Brique et ivoire, à texte et mouvement identiques.
