# Brief 064 · Quatre chantiers en parallèle avant le prétest (ChatGPT)

Chaque run ne touche QUE sa zone. Pas de données personnelles, clés ni secrets. Ne committe pas. Claude lance Playwright, toi tu lances `node --test tests/*.test.js` et `bash scripts/verifier-depot.sh`.

## 1 · Chantier B du brief 062 : le mail en messagerie
- Lis `collab/briefs/062-mise-en-oeuvre-hybride.md`, ainsi que `collab/livraisons/062-A.md` et `062-C.md`. Une première tentative a été interrompue : pars de l'état actuel des fichiers.
- **Zone :** `prototypes/missions/kit/reformule.js`, `kit/compose.js`, `reformule-v2.html`, la partie messagerie de `kit/apps.js` et `tests/e2e/missions-v2.spec.js`.
- **Livraison :** `collab/livraisons/062-B.md`.

## 2 · Supabase et les événements
- Dans `supabase/migrations/` et `supabase/tests/rls.test.sql`, autorise l'événement `variante_mail`, sans texte libre.
- Écris `collab/livraisons/064-evenements.md` :
  - la correspondance entre les 7 événements requis par le protocole (`/home/user/site/docs/protocole-tests-utilisateurs.md` et `docs/kit-testeur/seuils-et-suivi.md`, à lire seulement) et les événements réellement émis par `prototypes/atelier/engine.js` (fonction `track`) ;
  - les manques et la façon de les combler ;
  - ce qu'il faut vérifier quand Supabase sera branché.
- **Zone :** `supabase/` et ce fichier de livraison.

## 3 · Spec Playwright `tests/e2e/fins-socle.spec.js`
- Les 14 missions du socle, à savoir les 8 premières plus les 6 du lot A (voir `EMILE_JOUABLES` dans `prototypes/atelier/programme.js` et `docs/plan-vers-la-beta.md`), doivent se terminer sur ordinateur et sur mobile : `mission_terminee` est émis et le tampon est enregistré.
- Les liens forcés `?variante=fiche` et `?variante=logiciel` doivent garder la même version jusqu'au retour au bureau.
- Réutilise `tests/e2e/commun.js`.
- **Zone :** ce seul fichier.

## 4 · Docs du prétest (dépôt site, `/home/user/site`)
- `docs/kit-testeur/controles-pretest.md` : les 8 contrôles du 15/1 listés dans `docs/plan-vers-la-beta.md` et `docs/protocole-tests-utilisateurs.md`. Pour chacun, indique la preuve attendue, qui la produit, et rouge / vert / inconnu.
- `docs/kit-testeur/seances-hors-cohorte.md` : 5 séances de 30 min entre le 26/12 et le 3/1, sur le prototype, dont au moins 2 sur téléphone, avec accord. Prévois la consigne, le déroulé minute par minute, un relevé agrégé sans nom ni texte, et le seuil (4/5 comprennent la promesse et réussissent seuls).
- Rappelle la décision D014 : pas de vente pour l'instant.

## 5 · Corrections après le Playwright de Claude (17/12, 15 h 30)
`tests/e2e/fins-socle.spec.js` échoue sur 14 cas. Deux défauts sont à corriger.

**a) Bureau** (zone `prototypes/atelier/app.js`, `engine.js`, `catalogue.js` seulement si nécessaire).
- Les missions jouables du lot A et du lot B (m-reformule, m-fil, m-mes-mots, m-ton-metier, m-sans-ia, m-rapprochement, m-formule, m-fauxdirigeant, m-synthese, m-feedback) ne figurent dans aucun parcours de `programme()`. Elles manquent donc dans « Tes tampons » (`.achievement-stamps`) et dans les totaux (8 au lieu de 18).
- Rattache-les proprement au bon parcours. Les familles du Carnet et `docs/programme-v4.md` donnent l'indication.
- Ensuite, le tampon, l'état `earned`, les totaux, la progression des parcours et la « prochaine mission » doivent fonctionner pour les 18.
- La variante du mail forcée par `?variante=` doit rester la même jusqu'au retour au bureau : les liens de retour doivent la conserver, ou bien le tirage doit être mémorisé au forçage.
- La 2e révision doit tomber à J7, pas à J9. Voir `collab/livraisons/064-evenements.md`.

**b) Supabase** (zone `supabase/`) : la base doit accepter les 18 modules jouables, lot A et lot B compris.

Ensuite, lance `node --test` et `verifier-depot`. N'adapte pas `tests/e2e/fins-socle.spec.js` pour qu'il passe : il sert de référence.
