# Brief 045 · Les missions passent par le moteur, 7 événements branchés (ChatGPT)

Contexte : `/home/user/site/docs/plan-vers-la-beta.md` (§1 manques 2 et 6 ; §6 critère 5). Pas de données personnelles, clés ni secrets.

**Zone autorisée** : `prototypes/missions/mission.js`, `prototypes/atelier/engine.js` (ajouts seulement, voir ci-dessous), `prototypes/landing/landing.js`, `prototypes/onboarding/app.js`, `prototypes/positionnement/test.js`, `prototypes/atelier/paliers.js`, `tests/moteur.test.js` (ajouter des tests à la fin, ne pas modifier les existants). Ne touche pas à `programme.js`, `catalogue.js`, aux pages `missions/*.html` ni à `landing/*.html` (d'autres travaux en parallèle).

## 1. Une seule source de vérité
Aujourd'hui `missions/mission.js` écrit directement `emile-tampon:<stamp>` et `:at` dans localStorage, et `engine.js` relit ces clés (`grep -n "localStorage" prototypes/atelier/engine.js`).
- Ajoute à `KenloEngine` : `recordMissionStart(stamp)` et `recordMissionResult({ stamp, score, total, earned })`. Si `earned`, le moteur marque le module (retrouvé via `EMILE_JOUABLES[...].stamp` / `.key`) comme fait, date `stampedAt`, appelle `recordActivity()`, et `track`.
- `mission.js` appelle ces fonctions si `window.KenloEngine` existe (les pages mission doivent charger `../atelier/catalogue.js`, `../atelier/programme.js`, `../atelier/engine.js` : indique dans ta livraison la ligne `<script>` à ajouter, Claude l'ajoutera dans les html). Garde l'écriture `emile-tampon:*` en repli si le moteur est absent.
- **Migration** : au démarrage, le moteur absorbe une seule fois les anciennes clés `emile-tampon:*` (+ `:at`) et `emile.missions.*` dans `emile.progression.v1` puis pose `emile.migration.v1 = 1`. Ne supprime pas les anciennes clés (bêta : prudence).
- Test unitaire : anciennes clés → après boot, `competence(id)` = « À confirmer » et `stampedAt` repris de `:at`.

## 2. Les événements de la bêta
Noms (exactement ceux de la base, brief 044) : `landing_vue`, `demo_terminee`, `inscription_terminee`, `test_niveau_termine`, `mission_debut`, `mission_terminee`, `revision_repondue`, `offre_interet`, `test_palier`, `reutilisation_declaree`.
- Renomme les `track(...)` existants du moteur vers ces noms (`review_answer` → `revision_repondue`, etc.) et expose `KenloEngine.track`.
- Branche : landing (vue au chargement, démo terminée avec `{ score }` sur 4), onboarding (inscription terminée, **sans** e-mail ni prénom ni pseudo), test (`{ palier, manches: 3 }`), missions (début, fin `{ module, score, total, obtenue }`), paliers (`{ palier, reussi }`).
- **Jamais de texte saisi** : ajoute dans `track` un filtre qui supprime toute valeur texte de plus de 60 caractères et toute clé nommée `email|mail|prenom|pseudo|texte|reponse` ; test unitaire qui le prouve.
- Sur la landing le moteur n'est pas chargé : utilise une petite fonction locale qui écrit dans la même file `emile.evenements.v1` (même format `{ nom, champs, le, demo }`).
- Prépare `KenloEngine.flushEvents(sendFn)` : vide la file en appelant `sendFn(lot)` (non branché ; le back-end viendra en janvier).

## Livraison
`collab/livraisons/045-…md` : fichiers modifiés, lignes `<script>` à ajouter dans chaque page, points incertains. Lance `node --test tests/*.test.js` (doit passer).
