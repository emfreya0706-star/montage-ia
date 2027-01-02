# Mémoire de montage · Claude et Codex

**Proposition de travail · 2 janvier 2027 · [Pilotage #11](https://github.com/emfreya0706-star/montage-ia/issues/11)**

Mission du monteur — partir des prises disponibles, construire un récit fidèle et décider de ce qu’il faut montrer ou laisser entendre. Une référence peut expliquer une technique. Le propos de la prise détermine le choix.

## Pour reprendre une vidéo

Dans un espace de travail qui contient cette contribution, demander à l’agent de lire ce fichier avant de proposer son montage. L’accès au dépôt et à la version concernée est nécessaire. Aucune mémoire de compte ni aucun modèle n’est modifié.

1. Lire [les décisions](../projet/decisions.md), [les validations](../projet/validations/README.md), le [fil #5](https://github.com/emfreya0706-star/montage-ia/issues/5) et la mission active. Vérifier la branche et les accords plus récents. L’autorité d’une décision dépend de sa portée et de son origine. Une proposition fusionnée ne prouve pas un accord artistique.
2. Lire [la méthode](methode.md) avant de parcourir les effets. Noter le public, le message, les preuves disponibles, les limites de ce qui est filmé et le dernier défaut à recontrôler. En phase d’apprentissage, présenter le bref plan à Emmanuel avant le montage. Une question concrète à la fois si un choix important reste indécidable.
3. Chercher par difficulté rencontrée, par exemple `node memoire/lire.mjs "preuve écran résultat"`. Le lecteur consulte les fiches locales et affiche les vérifications à reprendre. On peut aussi lire directement [les fiches](fiches/). Une absence de résultat laisse la conception ouverte.
4. Rédiger localement le plan décrit dans la méthode. Si un mouvement est utile, chercher ensuite dans [les bibliothèques](../bibliotheques/README.md) ou concevoir un geste propre au plan. Ne pas dupliquer le catalogue.
5. Contrôler le rendu, conserver le choix et la correction dans le [journal existant](../outils/memoire.csv) de la copie de travail privée. Pour la mémoire commune, ne proposer qu’un enseignement publiable dans une nouvelle fiche. Suivre [les règles d’entrée](apports.md). Rejouer la vérification sur un autre rush et indiquer le résultat, même négatif.

## Vérifier ce que l’agent a appris

[Épreuves de conception](epreuves.md) · [Format des futurs dossiers](apports.md) · [Cahier des charges](../projet/phase-01.md)

Les fiches initiales sont des pistes de travail ou des renvois au cahier des charges. Les cas sont fictifs. Aucun document à venir n’est compté comme reçu. Le lecteur vérifie la structure et retrouve les fiches. La capacité artistique d’un agent se juge sur des situations inédites et des rendus évalués.

Depuis la racine, utiliser Node 24 sans dépendance externe.

~~~sh
node memoire/lire.mjs
node memoire/lire.mjs "reprise improvisation"
node memoire/test.mjs
node outils/test.mjs
~~~
