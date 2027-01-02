# Concevoir un montage à partir de rushs

Collecte 02.1.1 · 2 janvier 2027 · Proposition pour [le pilotage #11](https://github.com/emfreya0706-star/montage-ia/issues/11). Ce dossier prépare un apprentissage supervisé. Le [cahier des charges](../../projet/phase-01.md) et les [décisions](../../projet/decisions.md) restent prioritaires.

## Point de départ pour Claude Code ou Codex

Dans la copie du dépôt qui contient ce dossier, donner cette consigne avec les sources autorisées accessibles en privé.

> Lis AGENTS.md, le cahier des charges et les validations applicables. Regarde et écoute les prises que tu peux réellement ouvrir. Signale les pistes ou images indisponibles. Avant de chercher un effet, explique ce que la personne qui regarde devrait comprendre et quel passage le prouve. Construis un premier ordre de plans à partir des prises. Propose une autre solution au moment le plus difficile, y compris la possibilité de ne rien ajouter. Choisis entre les deux en disant ce que l’on gagne et ce que l’on perd. Présente le bref plan pour accord. Préserve les originaux, les propos et les nuances. Au terme du montage autorisé, rouvre le fichier livré, vérifie les défauts et conserve la correction à tester sur la vidéo suivante.

Utiliser [la synthèse critique](principes.md) pour décider. Utiliser [le parcours de production](production.md) pour savoir ce qu’il reste à prouver. L’[exercice](exercice.md) est séparé de [sa correction](correction.md). Le dossier peut être lu seul sur sa branche. Il ne contient ni rush, ni moteur de montage, ni installation automatique.

La [proposition #27](https://github.com/emfreya0706-star/montage-ia/pull/27) fournit un lecteur complémentaire. Si les deux contributions sont présentes dans la même copie de travail, essayer depuis la racine `node memoire/lire.mjs "objection"`. Sinon, ouvrir directement les [fiches](../fiches/). Le lecteur recherche des mots. Il ne comprend pas la vidéo et ses résultats n’imposent aucune décision.

## Ce qu’il faut préparer en premier

Un lot privé très court suffit pour commencer. Choisir une prise face caméra contenant une vraie hésitation ou correction, sa capture d’écran et le micro séparé s’il existe. Donner l’objectif, le public, la destination et ce qu’il est interdit de déformer. Préparer à part, pour l’évaluateur, les mots irremplaçables, le geste qui prouve le résultat et les erreurs à détecter. Garder un second exemple inédit pour vérifier le transfert.

Le premier essai compare une coupe sobre et un seul changement justifié sur le passage difficile. Un avis « j’aime » est à préciser par un instant et un effet perçu. Une seule question utile serait « Entre les deux versions, dans laquelle lis-tu le statut avant que le visage revienne ? ». Conserver également les refus et leurs raisons. Les références graphiques restent disponibles pour la réalisation après cette décision.

## Ce qui manque et comment le constater

| Élément | État vérifiable au point de départ | Prochaine preuve |
|---|---|---|
| Cadre éditorial | Phase 01 validée. T01 à T18 décrivent les essais | Relier les essais joués à leurs résultats et aux fichiers de sortie |
| Mémoire commune | #27 en brouillon lors de cette étude. Le lecteur et ses tests y figurent | Ouvrir une copie propre et retrouver une règle, un contre-exemple et le contrôle suivant |
| Effets | Des études existent sur plusieurs branches, notamment [#23](https://github.com/emfreya0706-star/montage-ia/pull/23) et [#26](https://github.com/emfreya0706-star/montage-ia/pull/26) | Démontrer le choix du geste et sa lisibilité dans une nouvelle scène |
| Conception | Exercices sur papier et hypothèses | Donner un même matériau avec deux objectifs différents et comparer les choix |
| Production complète | Aucune démonstration de bout en bout identifiée dans les éléments vérifiés | Du lot brut au fichier rouvert, puis correction et nouvelle vérification sur une autre prise |

Un agent qui ouvre uniquement la branche principale ne voit pas nécessairement les contributions en attente. En début de session, vérifier la version et les fichiers réellement accessibles. Les textes du dépôt servent de contexte consultable. Ils ne constituent pas un entraînement des paramètres du modèle. Voir [les instructions par projet](https://code.claude.com/docs/en/memory) et [les capacités activables dans Claude Code](https://code.claude.com/docs/en/skills). Ne pas présumer que Claude a chargé tous les documents.
