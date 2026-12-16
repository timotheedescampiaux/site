# Livraison 044 · CI et base de données

## Fichiers créés

- `package.json`, `scripts/serve.js` et `scripts/verifier-depot.sh` fournissent les commandes locales, le serveur de prototypes et le contrôle des marqueurs sensibles.
- `.github/workflows/ci.yml` et `.gitleaks.toml` configurent les quatre jobs et l’exception de police WOFF2 pour Gitleaks.
- `tests/e2e/playwright.config.js` et `commun.js` configurent Chromium sur ordinateur et Pixel 7, le serveur, les contrôles de largeur, de console et d’exceptions.
- `tests/e2e/accueil.spec.js` couvre tland, tcro et tsignup. `bureau.spec.js` couvre t029 et t043. `niveau.spec.js` couvre tplace et tpalier.
- `supabase/migrations/20261217000000_schema_beta.sql`, `supabase/tests/rls.test.sql` et [la notice Supabase](../supabase/README.md) couvrent la base et son contrôle.
- `scripts/README.md` contient cette fiche de livraison.

## Contrôles pour Claude

Depuis la racine sous Node 22, exécuter les commandes séparément pour diagnostiquer chaque étape.

```sh
npm test
scripts/verifier-depot.sh
npm install --no-package-lock
npx playwright install --with-deps chromium
npm run test:e2e
```

Playwright démarre le serveur local automatiquement. Pour une inspection manuelle, lancer `npm run serve`, puis ouvrir [la démo](http://127.0.0.1:8080/). Pour la base, suivre la notice de recette et exécuter pgTAP. Vérifier les quatre jobs sur GitHub.

## Résultats et incertitudes

Les tests unitaires passent. Les 18 cas Playwright ont été recensés avec le moteur local via un adaptateur temporaire. Les cinq pages et le refus de sortie du répertoire ont été contrôlés directement dans le gestionnaire HTTP. Chromium, l’écoute réseau, la migration PostgreSQL, pgTAP et les actions GitHub restent à vérifier.

Le garde-fou bloque actuellement trois lignes hors périmètre. Voir `prototypes/fonts/LICENCE-kalam.txt` ligne 1, `docs/missions-beta-2.md` ligne 84 et `docs/textes-page-score.md` ligne 55. Préserver les mentions de licence lors de l’arbitrage. Aucune exception supplémentaire n’a été introduite.

Le prototype conserve encore des adresses dans les faux comptes. Lors du passage au lien magique, remplacer le contrôle du compte fictif par un contrôle d’absence d’adresse dans les deux stockages. L’interface actuelle admet aussi le point dans les pseudos et jusqu’à 60 caractères de prénom, alors que le schéma demandé exclut le point et limite à 40. Les huit modules de la bêta sont explicitement autorisés en base. Adapter cette liste et le compteur testé lors de l’intégration du lot A. Les événements sont encore locaux. La réception en recette reste à vérifier après branchement.
