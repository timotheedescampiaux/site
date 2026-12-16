# Brief 031 · Intégrer « Ton niveau » option A (La ligne claire) et les correctifs rapides de l'audit 030

Branche `chatgpt/021-integration`. Ne committe pas. Pas de données personnelles, clés ni secrets.
Le fondateur a choisi **l'option A, « La ligne claire »**, de `prototypes/atelier/maquettes-niveau.html`. À lire avant : `/home/user/site/docs/consignes-permanentes.md`.

## 1 · Remplacer l'escalier par la ligne claire dans le bureau

- Reprends fidèlement la maquette A : panneau blanc, nom du niveau en grand (« Découverte I »), phrase d'origine (`levelSubtitles`), 5 repères sur une ligne avec une bague dorée sur le niveau actuel et les niveaux passés pleins, 3 perles « Cran n/3 », XP à droite, barre d'encre et « Plus que N XP pour … ».
- **Tu prends les vraies données du moteur**, pas les valeurs de la maquette. Source : `dashboard.palier`, avec `xp`, `xpFloor`, `xpNext`, `levelIndex`, `echelon` et `next.missingXp`. La barre représente la fraction du cran en cours : `(xp - xpFloor) / (xpNext - xpFloor)`, bornée entre 0 et 1.
- Au sommet (Référent III), affiche « Dernier échelon atteint ! ».
- Quand le niveau change, affiche le nom complet du niveau suivant.
- Animations : la barre se déroule à l'arrivée, et le total grossit brièvement lors d'un gain. Tout est coupé en `prefers-reduced-motion`.
- Supprime l'escalier : SVG, crayon et CSS `.stairs`.

## 2 · Correctifs rapides de l'audit 030 (impact fort, effort faible)

- **Bureau.**
  - Remplace « Tu repars avec… » par « À garder · *outil* ».
  - Équilibre les cartes Niveau et Semaine : marges internes communes de 24 px, 16 px sur mobile. Agrandis « 2 / 3 ».
  - Attache l'étoile ★ au dernier mot par une espace insécable.
- **Parcours.** Place la mission jouable juste sous l'en-tête, avec le bouton « Commencer · N min », avant la série « Bientôt ». Le chemin reste opaque au repos.
- **Enjeu de la mission (ordinateur).** Reprends les trois lignes de la version mobile, et ne mets en gras que le risque. Ajoute « 1 / 4 · L'enjeu » près des segments de progression, et fais de même pour les écrans suivants.
- **Relecture.** Réserve la hauteur du pied de page fixe dans la marge de défilement, pour que rien ne passe dessous.
- **Verdict.**
  - Écris « 3 réponses » à partir de la vraie liste, avec le singulier et le cas zéro.
  - Supprime la pastille rouge « 1 ».
  - Place le conseil avant les détails chiffrés.
- **Partout.** Rayon de 16 px pour les panneaux, 10 px pour les objets qu'on manipule. Ombre réservée au papier soulevé.

## Livraison

`collab/livraisons/031-ton-niveau-ligne-claire.md`. Claude fera les tests dans Chromium.
