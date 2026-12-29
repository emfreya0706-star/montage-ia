# Des gestes d’After Effects dans Claude Code

Phase 02.1.1 · [Recherche nº 4](https://github.com/emfreya0706-star/montage-ia/issues/4) · 29 décembre 2026 · Codex AE-01

**Conclusion de recherche.** Commencer par le choix du mouvement avec LottieFiles, puis étudier deux cas distincts. Pour une interface qui se transforme, prendre `motion-effects`. Pour un mot qui passe derrière une personne filmée, prendre `camera-3d-captions`. Utiliser un seul moteur de rendu à la fois pour faciliter la comparaison. Cette sélection est une proposition, aucune direction artistique n’est validée.

Une skill donne des consignes à Claude et peut inclure des scripts. La création d’un fichier vidéo exige aussi des outils de rendu. Ces pistes visent des effets visuels comparables. Aucune compatibilité avec les projets .aep ou les plugins Adobe n’est supposée.

## Ce que Claude peut apprendre à partir des références

Les repères [V01–V07](../bibliotheques/references.md) et les fiches [du lot 03](https://github.com/emfreya0706-star/montage-ia/blob/70f06331cf128abb85c46d8f02da6b4b2c456936/bibliotheques/lot03/README.md) sont des observations déjà consignées. Les rapprochements ci-dessous sont des hypothèses de travail. Les originaux n’ont pas été visionnés à nouveau pour cette étude. Les fiches du lot 03 sont en cours de contribution dans [la tâche nº 7](https://github.com/emfreya0706-star/montage-ia/issues/7).

| Passage | Geste à comprendre | Skill ou ressource à examiner | Critère de comparaison |
|---|---|---|---|
| V01 · 31–34,5 s | Suivre un détail de l’interface et isoler une ligne | motion-effects, recettes 06 et 14. Comparer à notre voile statique E01 | Le texte réel reste lisible et aucun résultat n’est inventé. |
| V02 · 6–8,75 s | Passer d’un compteur à une grille ordonnée | animated-chart, fonction countUp de hyperframes-motion et départs décalés de LottieFiles | Conserver le bon chiffre. Ne pas attribuer de proportion arbitraire aux carrés. |
| V06 · 14,5–16,9 s | Un titre arrive en biais, se redresse derrière la tête puis un second passe devant | camera-3d-captions pour la profondeur et le détourage. Tester l’entrée oblique séparément | Cheveux et mains stables, mot lisible à vitesse normale. Le modèle proposé suppose une prise fixe en paysage. |
| [V09](https://github.com/emfreya0706-star/montage-ia/blob/70f06331cf128abb85c46d8f02da6b4b2c456936/bibliotheques/lot03/V09.md) · 4,8–6,8 s | Une onde devient un réseau | motion-effects, recette 15 pour les trajectoires. La ramification reste à concevoir | Chaque branche part du bon point et accompagne une idée. |
| [V11](https://github.com/emfreya0706-star/montage-ia/blob/70f06331cf128abb85c46d8f02da6b4b2c456936/bibliotheques/lot03/V11.md) · 1–3 s | Épaissir la lettre la plus proche d’un curseur | Découpe par lettre de hyperframes-motion et principe de [Variable Proximity](https://github.com/DavidHDev/react-bits/blob/main/src/content/TextAnimations/VariableProximity/VariableProximity.jsx) | Piloter la graisse d’une police variable par la distance à un curseur enregistré. Vérifier la licence avant toute reprise de composant. |
| [V18](https://github.com/emfreya0706-star/montage-ia/blob/70f06331cf128abb85c46d8f02da6b4b2c456936/bibliotheques/lot03/V18.md) · 7–9 s | Un bouton pivote, la tuile s’élargit et révèle du contenu | motion-effects, recettes 02 et 03 | L’œil suit le même objet pendant toute la transformation. |
| [V38](https://github.com/emfreya0706-star/montage-ia/blob/70f06331cf128abb85c46d8f02da6b4b2c456936/bibliotheques/lot03/V38.md) · 4–6 s | Un petit compteur devient un panneau de graphiques | motion-effects, recettes 03 et 05, puis animated-chart | La position de départ reste perceptible. Les valeurs ne changent pas à cause de l’ouverture du panneau. |

## Fichiers réellement examinés

Les liens ouvrent les fichiers SKILL.md. L’identifiant abrégé correspond à l’objet Git du fichier à la lecture. Les branches en ligne peuvent évoluer. Les licences indiquées sont celles relevées au niveau du dépôt. Vérifier les dépendances et médias séparément.

| Skill et auteur | Apport | Licence repérée | Objet Git |
|---|---|---|---|
| [motion-video-director](https://github.com/mattypark/Motion-graphics-skill/blob/main/skills/motion-video-director/SKILL.md) · mattypark | Montage local | À vérifier avant reprise | `9aef29c0b2a4` |
| [hyperframes-motion](https://github.com/2boysfromtown/hyperframes-motion/blob/main/skills/hyperframes-motion/SKILL.md) · 2boysfromtown | Animation de texte et de caméra | [MIT](https://github.com/2boysfromtown/hyperframes-motion/blob/main/LICENSE) | `b39b78ffeea7` |
| [motion-effects](https://github.com/charlie947/motion-graphics-skills/blob/main/skills/motion-effects/SKILL.md) · charlie947 | Morphing d’interface | [MIT](https://github.com/charlie947/motion-graphics-skills/blob/main/LICENSE) | `d6ba3d23f2dc` |
| [reference-to-motion](https://github.com/charlie947/motion-graphics-skills/blob/main/skills/reference-to-motion/SKILL.md) · charlie947 | Décomposition d’une référence | [MIT](https://github.com/charlie947/motion-graphics-skills/blob/main/LICENSE) | `69878eeacb18` |
| [motion-design](https://github.com/LobzyJay/motion-design-with-claude-and-codex/blob/main/skills/motion-design/SKILL.md) · LobzyJay | Rythme et critique du mouvement | [MIT](https://github.com/LobzyJay/motion-design-with-claude-and-codex/blob/main/LICENSE) | `6f68ef1a9689` |
| [title-sequence-3d](https://github.com/charlie947/motion-graphics-skills/blob/main/skills/title-sequence-3d/SKILL.md) · charlie947 | Titre en volume | [MIT](https://github.com/charlie947/motion-graphics-skills/blob/main/LICENSE) | `e482958bc502` |
| [motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing/blob/main/SKILL.md) · Tejashmakwana | Relecture du mouvement | [Apache-2.0](https://github.com/Tejashmakwana/motionmaxxing/blob/main/LICENSE) | `9ad89cf2d48d` |
| [remotion-markup](https://github.com/remotion-dev/skills/blob/main/skills/remotion-markup/SKILL.md) · remotion-dev | Rendu React | À vérifier avant reprise | `a150fdca3127` |
| [hyperframes](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/SKILL.md) · heygen-com | Rendu HTML | [Apache-2.0](https://github.com/heygen-com/hyperframes/blob/main/LICENSE) | `bcc66d0529b5` |
| [camera-3d-captions](https://github.com/heygen-com/hyperframes-community-skills/blob/master/skills/camera-3d-captions/SKILL.md) · heygen-com | Texte autour du présentateur | [Apache-2.0](https://github.com/heygen-com/hyperframes-community-skills/blob/master/LICENSE) | `b4dabcd1bd45` |
| [facecammaxxing](https://github.com/aaksa/facecammaxxing/blob/main/SKILL.md) · aaksa | Effets autour du visage | [MIT](https://github.com/aaksa/facecammaxxing/blob/main/LICENSE) | `d1ca3ff51606` |
| [animated-chart](https://github.com/charlie947/motion-graphics-skills/blob/main/skills/animated-chart/SKILL.md) · charlie947 | Graphique animé | [MIT](https://github.com/charlie947/motion-graphics-skills/blob/main/LICENSE) | `dd6c9817f7e5` |
| [motion-design](https://github.com/LottieFiles/motion-design-skill/blob/main/skills/motion-design/SKILL.md) · LottieFiles | Chorégraphie d’interface | [MIT](https://github.com/LottieFiles/motion-design-skill/blob/main/LICENSE) | `4246c6498663` |

## Détails utiles à la future bibliothèque

1. **Lire une référence.** `reference-to-motion` transforme des captures ou des scènes en instructions minutées pour Claude Motion. Réutiliser sa méthode d’analyse dans Claude Code. Ce guide ne calcule pas à lui seul les images d’un MP4.
2. **Décider du mouvement.** Les deux guides nommés `motion-design` ont le même identifiant. Les comparer séparément pour éviter une collision. Celui de LottieFiles privilégie le mouvement d’interface. Celui de LobzyJay traite notamment l’anticipation, l’espacement et la critique des mouvements. Le module voisin `aftereffects-motion` pilote Adobe, donc il sort du besoin étudié. Les habitudes stylistiques des auteurs restent facultatives.
3. **Transformer une interface.** Les [16 recettes de motion-effects](https://github.com/charlie947/motion-graphics-skills/blob/main/skills/motion-effects/references/effects.md) décrivent des états et des enchaînements. La sortie prévue est une boucle HTML pilotable dans le temps. Adapter les durées à la parole d’Emmanuel. Un élément peut aussi rester immobile.
4. **Détourer et recomposer.** Le [script de préparation](https://github.com/heygen-com/hyperframes-community-skills/blob/master/skills/camera-3d-captions/scripts/prep-take.sh) extrait le plan, prépare les marges et produit le masque de la personne. Le [code de caméra](https://github.com/heygen-com/hyperframes-community-skills/blob/master/skills/camera-3d-captions/assets/kit/cam3d.js) et les [recettes de profondeur](https://github.com/heygen-com/hyperframes-community-skills/blob/master/skills/camera-3d-captions/references/recipes.md) coordonnent les mots et la silhouette. Vérifier la correspondance des images après conversion à 30 i/s. Un plan à main levée exige un essai de suivi distinct.
5. **Animer le texte et la caméra.** Les [10 fonctions JavaScript](https://github.com/2boysfromtown/hyperframes-motion/blob/main/skills/hyperframes-motion/js/text-animations.js) et la [feuille d’effets](https://github.com/2boysfromtown/hyperframes-motion/blob/main/skills/hyperframes-motion/css/motion-effects.css) donnent des exemples de masque, compteur, animation lettre par lettre et mouvements de caméra simulés. Certains exemples utilisent minuteries et hasard. Pour une vidéo reproductible, piloter la progression par le temps du rendu et stabiliser le hasard. Tester deux fois la même image en revenant en arrière.
6. **Isoler les outils spécialisés.** `title-sequence-3d` donne des consignes pour une scène Three.js avec caméra et lumière. `motionmaxxing` fournit des critères de relecture. `motion-video-director` détaille la planification et le montage local. Son périmètre inclut des fonctions audio ou externes que ce projet n’a pas demandées. Ne pas les activer par défaut.

## Faisabilité sur Windows

| Chemin | Entrées et sorties | Prérequis, coûts et limites |
|---|---|---|
| Guides de direction et d’analyse | Brief, captures, repères → plan et choix de mouvement | Consultation des guides sans moteur de rendu. L’accès à l’agent et sa consommation restent distincts. |
| motion-effects et hyperframes-motion | États graphiques, texte → HTML, puis export séparé | Navigateur et, selon la recette, GSAP chargé en ligne. La page HTML seule n’est pas une vidéo. Vérifier la licence de GSAP. |
| HyperFrames et camera-3d-captions | Prise fixe, police autorisée, repères par mot → masque, composition puis vidéo | Le guide spécialisé indique HyperFrames 0.8.62, Node 22+, FFmpeg, Bash, Python avec fonttools, brotli, numpy et pillow. Le premier détourage télécharge un modèle d’environ 170 Mo. GSAP est chargé depuis un CDN. Aucun appel payant requis dans le parcours de base décrit. Vérifier les chemins Windows, l’environnement Bash, la prise verticale et les versions avant exécution. |
| remotion-markup | Données et composants React → composition à rendre | Piloter chaque image depuis la chronologie Remotion. Ne pas transposer telles quelles les animations CSS autonomes. Vérifier les [conditions Remotion](https://www.remotion.dev/docs/license) selon l’usage. |
| facecammaxxing | Plan face caméra et configuration d’effet → vidéo composée | L’auteur indique macOS ou Linux. Utiliser comme référence sur Windows, sans présumer un fonctionnement natif. |
| motion-video-director et motionmaxxing | Plan, texte et ressources → séquences et export local selon le guide | Le premier indique Node 18+, FFmpeg, ffprobe, Playwright et Chrome. Le second indique Node 22+, Python 3, FFmpeg et Chrome. Les services optionnels peuvent être payants. Aucun téléchargement ni appel externe autorisé par cette fiche. |

**Contrôle documentaire.** Dans le terminal de cette session, Node 24.22.1 est visible. Les commandes ffmpeg, ffprobe et bash n’ont pas été résolues par la vérification. Cela ne permet pas d’établir leur absence sur tout l’ordinateur. Aucun installateur, script tiers ou rendu lancé. Aucun verdict de compatibilité Windows ni note artistique.

## Premier essai proposé après accord

Commencer par le geste de V38 sur une carte de démonstration sans données réelles. Comparer une ouverture immédiate et une ouverture où le compteur reste ancré pendant le déploiement des graphiques. Garder le texte et le cadrage identiques. Vérifier le point d’ancrage, la lecture sur téléphone, la stabilité de la valeur et la répétabilité à un instant précis.

Pour V06, prévoir un essai séparé sur un plan vertical fixe autorisé, avec un seul mot et sans relief au départ. Un rendu réussi de l’interface ne validerait pas le détourage. Documenter la correction et le contrôle à rejouer. Aucune recette ne constitue une obligation de style.
