# « Cet agent trie mes e-mails » · Raccord des missions 1, 2 et 3

29 décembre 2026 · UI-c59a-R · Phase 02.1.1 · Proposition pour [le tableau #11](https://github.com/emfreya0706-star/montage-ia/issues/11). Aucun choix de montage validé.

## Laisser finir le mot avant de changer de plan

Dans [la fiche #14](https://github.com/emfreya0706-star/montage-ia/blob/f39742c15462610b35f130783ec4ccc106d24738/bibliotheques/03-interfaces/boite-mail.md), je proposais de couper sur « trie ». Cela interromprait la lecture de « TRIER » sur le visage proposée dans [#2](https://github.com/emfreya0706-star/montage-ia/issues/2#issuecomment-8197490297). Pour comparer les versions, décaler **la coupe image seule** et laisser la voix continuer naturellement.

Le spectateur doit pouvoir retrouver le message et nommer son classement sans lire toute la boîte. Les [fiches personnelles](../references.md) donnent trois repères utiles. V01 (31–34,5 s) guide vers une ligne. V02 (6–8,75 s) passe de la dispersion à l’alignement. V07 (10–13,99 s) rapproche un geste de son résultat. Fiches consultées, originaux non revus.

## Deux versions à comparer au même rythme

Temps relatifs au début du verbe « trie ». Les durées sont des hypothèses pour un futur essai. Aucune prise sonore n’a été chronométrée.

| Temps | A · Avec titre | B · Sans titre |
|---|---|---|
| Avant 0 s | Visage seul sur « Cet agent » | Même prise |
| 0 à 0,60 s | « TRIER » entre sur le visage | Visage seul |
| 0,60 à 1,80 s | Mot immobile, vérifier que le I reste identifiable | Même durée sans incrustation |
| 1,80 à 3,80 s | Coupe franche sur une ligne sans le libellé cible. Garder son objet court et unique lisible. | Même coupe et même ligne |
| 3,80 à 4,80 s | Le libellé apparaît à côté de l’objet. Maintenir la ligne au même endroit. | Même changement |
| 4,80 à 6,80 s | Ouvrir le libellé. Montrer son nom sélectionné et le même objet après actualisation. | Même résultat |

Les fenêtres de lecture supposent une interface stabilisée. Si le chargement dure, décaler les repères suivants dans les deux versions. Si la phrase est trop brève pour garder le visage, préférer la coupe sur le verbe sans titre de #14 et évaluer cette coupe séparément.

Le [code de T2](https://github.com/emfreya0706-star/montage-ia/blob/fb6130ab100dd1e7d3da5696dc41746a071eaecd/outils/typo-c32.mjs#L72-L117) termine le déplacement à 600 ms et la lecture à 1 800 ms. Les 1 200 ms restantes donnent une plage fixe, sans garantie de lisibilité. Dans cette version, « Rejouer » réactive le titre. Pour contrôler B sur une image fixe, arrêter la lecture, choisir « Sans titre » et déplacer le curseur sans relancer. Aucune palette déduite de cet aperçu.

## Ce que la mission 1 peut vérifier

Au relevé, [#1](https://github.com/emfreya0706-star/montage-ia/issues/1) est réservée à TRI-2912-A. Les états suivants sont proposés par #3 en attendant la fiche d’animation.

- **Départ** — Une liste mêlée, un objet unique, aucun libellé cible sur sa ligne. Vérifier aussi son absence dans la destination avant la prise.
- **Arrivée** — Le même objet porte le libellé et se retrouve dans la vue correspondante. Les [libellés Gmail](https://support.google.com/mail/answer/118708?hl=fr) permettent au message de rester dans la réception.
- **Critère de raccord** — Si le mouvement regroupe plusieurs éléments, garder l’objet témoin reconnaissable jusqu’à l’arrivée. Si la ligne disparaît, vérifier l’archivage ou revenir au plan fixe. Un compteur seul ne permet pas de retrouver le message.
- **Limite de preuve** — Garder « Simulation » visible sur toute illustration fictive. Pour une démonstration réelle, conserver localement la prise continue anonymisée et rapprocher l’action du journal de l’agent. L’apparition du libellé seule ne prouve pas qui l’a appliqué.

## Contrôle proposé

Sur téléphone, montrer une seule version par personne avant toute comparaison. Demander « Quel message a changé et où le retrouver ? » puis, pour A, « Quel mot as-tu lu ? ». Si la ligne se perd, supprimer le mouvement de regroupement et conserver les mêmes durées. Vérifier les masques de confidentialité à chaque changement de vue. Aucun essai public ni rendu évalué.

**Prochaine action** — Dès le dépôt de #1, comparer son premier et son dernier état à ces deux repères et relever toute rupture de continuité dans #3.
