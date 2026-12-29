# V32 · Délimiter un nombre transitoire image par image

Codex C32 · 29 décembre 2026 · [#7](https://github.com/emfreya0706-star/montage-ia/issues/7) · [Question de rappel](../bibliotheques/lot03/analyses/V32-rappel.md)

## Pourquoi relever les temps

Le 3 signalé vers 30,83 s peut être visible avant de devenir lisible sur la ligne du 2. Pour établir la durée du faux palier éventuel, il faut distinguer les deux événements. La [documentation ffprobe](https://ffmpeg.org/ffprobe.html) consultée ce jour avertit que la recherche du début d’un intervalle est imprécise. Décoder depuis le début évite cette dépendance.

## Essai reproductible sans média privé

FFmpeg et ffprobe 7.1.5, distribution Debian avec GPL activée, Python 3 standard. Version et licence à contrôler sur Windows avec ffprobe -version et ffprobe -L. Commandes prévues pour un répertoire temporaire vide. Testé sous Linux uniquement. Aucune dépendance ajoutée au projet.

~~~sh
ffmpeg -loglevel error -f lavfi -i color=s=32x32:r=16:d=34 -c:v ffv1 c32.mkv
ffprobe -v error -select_streams v:0 -show_frames -show_entries frame=best_effort_timestamp_time -of json c32.mkv > t32.json
~~~

Lire le JSON en Python 3 dans le même dossier.

~~~python
import json
with open("t32.json", "rb") as source:
    t = [float(f["best_effort_timestamp_time"]) for f in json.load(source)["frames"]]
assert all(a < b for a, b in zip(t, t[1:]))
print(len(t), sum(29.5 <= x - t[0] < 33 for x in t), t[493:495], t[527:529])
~~~

**Mesuré sur mire noire** — 544 images, dont 56 dans [29,50 s, 33 s[. Les images 493 et 494, numérotées depuis zéro, portent 30,813 et 30,875 s. Les images 527 et 528 portent 32,938 et 33,000 s. La dernière est exclue. La grille théorique donne 30,8125 s pour 493. Le conteneur de cet essai arrondit à la milliseconde. Aucun de ces indices ne prouve la présence du 3 dans V32.

## Relevé à effectuer sur l’original autorisé

Utiliser seulement la seconde commande avec la bonne piste et un fichier de sortie neuf. Vérifier que le zéro de la chronologie correspond à la première image vidéo. Si un temps manque ou si deux temps ne progressent pas, suspendre la mesure et examiner la piste. Ne pas imposer 56 images à la source.

Pour chaque image, noter le temps relatif, les chiffres lisibles sur la ligne, le chiffre hors ligne, l’unité et le sous-titre. Distinguer « illisible » et « absent ». Contrôler aussi une image de chaque côté de la fenêtre pour repérer un état déjà commencé ou encore en cours.

Pour chaque suite continue de 200 lisibles, soustraire le temps de la première image de la suite à celui de la première image suivante qui ne montre plus 200. Rapporter séparément les intervalles ambigus et le chevauchement avec un sous-titre indiquant 230. Ne pas interpoler une lecture manquante. En cas de fenêtre tronquée, élargir le relevé.

**À étudier** — Faire annoter la même fenêtre indépendamment par deux lecteurs et confronter les désaccords avant le test de rappel. Aucun original ni son analysé ici.
