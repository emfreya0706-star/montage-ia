# Bibliothèque de gestes · Mission 2

[Code des gestes](gestes-0101.js) · [Composer](../../outils/typographie-0101/composer.html) · [Méthode](../../outils/typographie-0101/explorer.md)

Choisir d’abord ce que le spectateur doit ressentir. Ces dix entrées sont des points de départ, y compris la coupe franche qui sert de témoin. Les adaptations du compositeur sont plus simples que les scènes originales.

| Identifiant | Intention et point de départ | Vérification |
|---|---|---|
| fixe | Couper directement sur la phrase. | Que gagne-t-on en ajoutant un geste ? |
| chute, montee | Poids puis reprise d’élan, d’après 03. | Les accents et les fins de mots restent-ils entiers ? |
| onde, echo | Pensée ou habitude, d’après 04. | Le spectateur sait-il quelle ligne lire ? |
| ampleur | Déployer un mot comme dans 05. | Les lettres restent-elles reconnaissables ? |
| rideau | Révélation depuis une ligne de base. | Le masque cesse-t-il à temps ? |
| ecart | Passer de signes épars à un ensemble. | La marge résiste-t-elle aux lettres extrêmes ? |
| pli | Redresser la ligne autour de son axe. | La lecture commence-t-elle assez tôt ? |
| relais | Passer l’accent coloré d’une lettre à la suivante. | Le texte reste-t-il lisible en niveaux de gris ? |

Pour ajouter une piste sur une branche distincte, ajouter un objet à Gestes avec un identifiant inédit, un nom, l’origine, l’usage et une fonction calcul. Le compositeur construit le menu à partir de cette liste. Les paramètres sont la progression normalisée u, la position de la lettre et le temps écoulé en secondes. Le résultat peut indiquer le déplacement, l’échelle, la transparence ou l’accent. Le code de dessin accepte aussi un masque et un écho. Étendre le moteur si une idée ne rentre pas dans ces paramètres. Garder la version précédente et référencer le nouveau test dans #2.