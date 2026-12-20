# 069 · Recette navigateur

Huit scénarios dans `tests/e2e/atelier-verifier.spec.js` et un ajout dans `tests/e2e/bureau.spec.js`. Les tests purs existants restent dans le lot Contenu et règles.

## Signatures

Aucun export ni global ajouté. Les scénarios utilisent `test`, `expect`, `ouvrir(page, chemin)` et `largeur(page)` de `./commun`. Les aides locales asynchrones sont `preparer(page, demandes)`, `choisir(page, code)`, `inscrire(page, code, suite)`, `composer(page, codes)`, `deposerBrouillon(page)`, `reussir(page, initial, objection)` et `recommander(page, codes)`. La lecture `etat(page)` restitue le JSON de `emile:atelier:verifier:v1`.

## Couverture

- Capsule au clavier, horloge simulée, transcription, pause sur changement de visibilité simulé, mouvement réduit, fin, relecture, destruction, passage immédiat et focus.
- P/V/Y et cinq corrections, Q/W/Z au premier dépôt, confidentialité de la note, changement de demande, ligne altérée, stockage bloqué et tampon unique après rechargement.
- Transfert après échec, absence de retours avant dépôt, reprise G1/H1/I2/J1 puis G2/H3/I1/J4, copie refusée, retour au bureau et fiche retrouvée. Contrôle des requêtes et comparaison de la semaine et des modules.
- Invitation hors dépliant, variante courte et reprise du choix. Contrôles de largeur à 320 et 390 px et sur ordinateur. Le test à 640 × 430 reproduit la surface utile de 1280 × 860 à 200 %.

## Vérifications

`node --check` réussit sur les deux fichiers. `node --test tests/*.test.js` passe sur les huit fichiers. Playwright avec `--list` recense 52 cas sur les trois fichiers du brief, projets ordinateur et mobile confondus.

Chromium non lancé. Restent à confirmer les parcours réels, le changement d’onglet, le zoom natif à 200 % et les essais observés avec salariés.

```sh
node_modules/.bin/playwright test --config tests/e2e/playwright.config.js atelier-verifier.spec.js bureau.spec.js missions-v2.spec.js
```
