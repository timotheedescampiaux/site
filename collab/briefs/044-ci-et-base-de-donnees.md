# Brief 044 · CI, tests de bout en bout, schéma Supabase (ChatGPT)

Contexte : `/home/user/site/docs/plan-vers-la-beta.md` (§3 colonne Claude 17-23/12, §6 critères 2, 4, 5) et `/home/user/site/docs/plan-technique-comptes.md`.
Pas de données personnelles, clés ni secrets. Aucune clé Supabase ou Brevo dans le dépôt, même factice d'apparence réelle.

**Zone de fichiers autorisée (et elle seule)** : `package.json`, `.github/`, `tests/e2e/`, `scripts/`, `supabase/`, `.gitleaks.toml`, `README` de ces dossiers. Ne touche à rien dans `prototypes/` ni à `tests/*.test.js` (d'autres travaux s'y font en parallèle).

## À livrer
1. **`package.json`** racine (privé, sans dépendance d'exécution) : scripts `test` (= `node --test tests/*.test.js`, attention : `node --test tests/` échoue sous Node 22), `test:e2e` (Playwright), `serve` (serveur statique local, ex. `npx http-server prototypes -p 8080` ou un petit `scripts/serve.js` en Node pur, préféré).
2. **Tests Playwright versionnés** dans `tests/e2e/*.spec.js` (`@playwright/test`, `playwright.config.js` avec `webServer` sur `scripts/serve.js`, `--trace off` par défaut, projets desktop + mobile Pixel 7). Transpose les scripts de Claude qui marchent aujourd'hui : `collab/briefs/044-reference/tcro.js`, `collab/briefs/044-reference/tsignup.js`, `collab/briefs/044-reference/tland.js`, `collab/briefs/044-reference/t029.js`, `collab/briefs/044-reference/tplace.js`, `collab/briefs/044-reference/tpalier.js`, `collab/briefs/044-reference/t043.js`. Pour chaque page : aucun débordement horizontal, aucune erreur console. Garde leurs assertions métier.
   Tu ne peux pas lancer Chromium : écris-les soigneusement, Claude les exécutera et corrigera.
3. **`.github/workflows/ci.yml`** : sur push et PR, Node 22 ; job `unit` (`npm test`), job `e2e` (installe `@playwright/test` + chromium, `npm run test:e2e`), job `secrets` (gitleaks action, config `.gitleaks.toml` qui ignore les woff2), job `garde-fous` : `scripts/verifier-depot.sh` qui échoue si on trouve dans `prototypes/` ou `docs/` une clé ressemblant à `sk-`, `eyJhbGci` (JWT), `service_role`, `xkeysib-` (Brevo), ou une adresse e-mail hors domaines d'exemple (`exemple.fr`, `example.com`, `avecemile.fr`).
4. **`supabase/migrations/20261217000000_schema_beta.sql`** (Postgres 15, région UE) :
   - `profils` (id = auth.users.id, pseudo unique insensible à la casse 3-20 caractères `[A-Za-z0-9_]`, prenom facultatif ≤ 40, cree_le) ;
   - `progressions` (user_id PK, donnees jsonb ≤ 200 ko, version int, maj_le) — le jsonb est l'objet `emile.progression.v1` du moteur ;
   - `evenements` (id bigserial, user_id nullable, nom texte dans une liste fermée, champs jsonb ≤ 2 ko, le timestamptz) — **jamais de texte saisi** : contrainte CHECK sur la liste de noms (`landing_vue`, `demo_terminee`, `inscription_terminee`, `test_niveau_termine`, `mission_debut`, `mission_terminee`, `revision_repondue`, `offre_interet`, `test_palier`, `reutilisation_declaree`) et fonction qui rejette les valeurs texte > 60 caractères dans `champs` ;
   - `erreurs` (message ≤ 300, page ≤ 120, le) ;
   - RLS activée partout ; chacun lit/écrit seulement ses lignes ; `evenements` et `erreurs` : insertion seule, aucune lecture côté client ;
   - RPC `pseudo_libre(p text) returns boolean` (security definer, ne révèle rien d'autre) ; `supprimer_mon_compte()` (efface profils, progressions, evenements de l'appelant puis `auth.users`) ; `exporter_mes_donnees() returns jsonb` ;
   - `evenements_anonymes` : vue réservée au rôle service, sans user_id, pour les statistiques ;
   - purge : fonction `purger()` (événements > 13 mois, comptes inactifs > 24 mois) prête à brancher sur pg_cron (commentée).
5. **`supabase/tests/rls.test.sql`** (pgTAP) avec 2 comptes fictifs : A ne lit ni ne modifie jamais les lignes de B ; un anonyme ne lit rien ; `evenements` refuse un nom hors liste et un champ texte long ; `supprimer_mon_compte` ne laisse aucune ligne. Plus `supabase/README.md` : comment le fondateur l'applique (CLI `supabase db push` ou coller dans l'éditeur SQL), **sans aucune clé**.

## Livraison
`collab/livraisons/044-ci-et-base-de-donnees.md` : fichiers créés, ce que Claude doit lancer pour vérifier, points incertains.
