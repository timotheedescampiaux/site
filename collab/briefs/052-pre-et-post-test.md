# Brief 052 · Pré-test et post-test : 2 formes parallèles de 8 défis (ChatGPT)

But (plan §7) : mesurer le progrès entre le début et la fin de la bêta (seuil ≥ +0,5 logit). Pas de données personnelles, clés ni secrets.

**Zone autorisée : nouveaux fichiers seulement** : `prototypes/positionnement/formes.js`, `prototypes/positionnement/pre-post.html`, `tests/formes.test.js`. Ne modifie aucun fichier existant.

## À faire
1. Lis `prototypes/positionnement/defis.js` (banque de défis, paramètre `b` de difficulté Rasch, domaines, types d'interaction) et `adaptatif.js` (EAP), `test.js` (rendu).
2. `formes.js` : `window.EMILE_FORMES = { A: [8 défis], B: [8 défis] }`. Deux formes **parallèles** : même répartition de domaines (couvrir les 8 domaines principaux, un défi par domaine si possible), mêmes types d'interaction, difficultés appariées (|bA − bB| ≤ 0,3 pour chaque paire, moyenne des b égale à ±0,1). Tu peux réutiliser des défis existants (par id) et en écrire de nouveaux au même format (« nouveau » : b estimé, à recalibrer, marqué `provisoire: true`). Aucun défi commun entre A et B. Contre-balancement : moitié des testeurs A puis B, l'autre B puis A (`formePour(code)` déterministe à partir du code testeur T01-T30 : pair → A d'abord).
3. `pre-post.html` : page autonome qui réutilise `test.js` ou, si plus simple, un petit moteur de passation linéaire (8 défis, pas d'adaptatif, pas de retour bonne/mauvaise réponse pendant le test), paramètres d'URL `?forme=A|B&moment=pre|post`. Résultat : θ estimé (EAP avec les b de la forme), stocké en local sous `emile.prepost.v1` `{ pre: {forme, theta, le}, post: {…} }` et événement `{ nom: "prepost", champs: { moment, forme, theta } }` dans la file `emile.evenements.v1` (sans aucun texte saisi). Même style visuel que le test de niveau, mobile 320 px, `noindex`, polices `../fonts/polices.css`.
4. `tests/formes.test.js` (node:test, vm comme `tests/positionnement.test.js`) : 8 + 8 défis, aucun doublon, appariement des b, domaines identiques, `formePour` équilibrée sur T01-T30.

## Livraison
`collab/livraisons/052-pre-post.md` : tableau des paires (domaine, id A, b A, id B, b B), défis nouveaux en clair pour relecture, et ce que Claude doit brancher. `node --test tests/*.test.js` doit passer.
