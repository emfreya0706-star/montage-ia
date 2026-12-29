# Continuer sans perdre les choix validés

Le [registre initial D01 à D09](../decisions.md) et les nouvelles fiches de ce dossier constituent la mémoire des validations. Le [fil commun n°5](https://github.com/emfreya0706-star/montage-ia/issues/5) donne les liens vers les contributions des autres conversations. Une proposition de recherche en attente reste une proposition, même si son fichier est déjà intégré.

## Quand Emmanuel dit « on continue »

1. Lire la dernière version de `main`, ce registre et les dernières réponses du fil commun. Chercher les propositions ouvertes, les tâches liées et les travaux déposés depuis la dernière session. Tenir compte des décisions plus récentes qu’Emmanuel vient de communiquer.
2. Identifier le périmètre de chaque décision. Les choix compatibles se cumulent. Un choix qui porte sur une scène ne s’applique pas à toutes les vidéos. Si la preuve d’une décision est incomplète, garder l’ancienne décision et signaler uniquement l’incertitude.
3. Reprendre la prochaine action pertinente. Une confirmation claire et documentée dans une autre conversation suffit. Ne pas demander de nouveau dossier de passation. Si le travail attendu est introuvable, le signaler sans inventer son contenu.

## Comment déposer une nouvelle avancée

- Dans sa branche dédiée, ajouter son travail dans un nouveau fichier dont le nom est distinct. Un fichier prévu par une tâche existe déjà ? Ajouter un suffixe avec le numéro de tâche et un repère de session. Ne jamais le remplacer.
- Si Emmanuel a donné un accord précis, ajouter une nouvelle fiche de validation à partir du [modèle](../../modeles/validation.md), par exemple `V-AAAA-MM-JJ-<tache>-<session>-01.md`. Une fiche décrit une décision. Pointer vers la version exacte du travail, de préférence par un lien GitHub contenant le SHA du commit. Ne pas publier la conversation privée.
- Pour une hypothèse ou un essai technique, utiliser une [fiche de recherche](../../modeles/fiche.md). Pour une révision, conserver la décision originale et créer une autre fiche qui identifie la décision remplacée, la nouvelle portée et le nouvel accord explicite. Une validation n’autorise jamais la suppression de l’historique.
- Ajouter un commentaire dans le fil n°5 avec le lien vers la proposition, les points confirmés, les points ouverts et la prochaine action. Si l’accès se limite aux commentaires, y laisser la synthèse et la portée de l’accord en précisant que l’inscription au registre reste à faire. Signaler le résultat de la revue dans une nouvelle réponse.

### Exemple fictif

Emmanuel approuve le passage d’un titre derrière sa tête. Une autre conversation propose une variante dorée. Conserver le placement validé et enregistrer la couleur comme piste indépendante. Même si cette couleur est ensuite approuvée pour une introduction précise, elle ne devient pas la palette générale.

## Contrôle avant intégration

Avec Git, actualiser la référence distante et contrôler les commits enregistrés sur la branche de contribution, depuis un dossier de travail propre.

~~~sh
git fetch origin main
node outils/verifier-ajouts.mjs origin/main HEAD
~~~

Le contrôle rejette une base divergente, un changement local non enregistré, une contribution vide et toute modification, suppression ou déplacement d’un chemin existant. Il compare les fichiers et ne juge ni le sens des propositions ni l’identité de la personne ayant approuvé. Un résultat positif ne vaut pas autorisation de fusionner. Sans Git, comparer la base et les fichiers de la proposition depuis GitHub.

Si un autre agent a avancé, relire sa contribution et intégrer la base récente sur sa propre branche sans écraser le travail existant. Refaire le contrôle. Pour une mise à jour réellement nécessaire d’un document commun, isoler le changement dans une proposition dédiée et préciser l’accord applicable. Ne pas forcer le passage du contrôle. Ces vérifications sont locales et procédurales. GitHub ne les impose pas automatiquement sur ce dépôt privé.

## En cas d’écrasement

Interrompre la modification concernée. Retrouver la dernière version approuvée dans la fiche et dans l’historique Git. Proposer la restauration des seuls éléments touchés dans une branche distincte. Conserver les ajouts compatibles. Ne jamais ramener tout le dépôt à un ancien état. La [version initiale](https://github.com/emfreya0706-star/montage-ia/tree/f794cf5e491c0e179ec03053a338ac68097949f3) sert de repère pour les travaux antérieurs à D09.
