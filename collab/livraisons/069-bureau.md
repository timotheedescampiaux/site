# 069 · Bureau

Dans `prototypes/atelier/app.js`, `showDashboard(moveFocus = true)` ajoute le bloc juste après `choixMissions(next)`, hors du dépliant. Le lien secondaire pointe vers `../missions/atelier-verifier.html`. Le moteur ignore déjà les tampons inconnus et reste inchangé.

## Signatures

- `atelierVerifier() → HTMLElement` construit la section avec les textes du brief, sur toute la largeur de la grille, avec une cible de 48 px minimum.
- `libelleAtelier() → string` lit uniquement `emile:atelier:verifier:v1`, sans écriture. La convention retenue est « Revoir l’atelier » pour `ficheVue === true` ou `phase === "fiche"`, « Reprendre l’atelier » pour une autre phase renseignée (zéro compris), « Ouvrir l’atelier » sinon, y compris si le stockage est bloqué ou illisible.

## Vérifications

`node --check prototypes/atelier/app.js` et `git diff --check` sur ce fichier réussissent. Huit cas de lecture simulée passent sous Node. La recette Playwright reste à confirmer, notamment à 320 px. Le bac à sable bloque le serveur local et Chromium. Le contrôleur de la feuille était absent lors du test des libellés.
