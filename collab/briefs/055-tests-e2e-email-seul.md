# Brief 055 · Tests de bout en bout du parcours « e-mail seul » (ChatGPT)

**Zone autorisée** : `tests/e2e/` seulement. Pas de données personnelles (adresses en `@exemple.fr`), clés ni secrets.

Le parcours d'inscription change :
- brief 053, déjà livré : lis `collab/livraisons/053-email-seul-et-signaler.md` et `prototypes/onboarding/app.js` ;
- brief 054, en cours en parallèle : la landing n'a plus que le champ e-mail, le bouton « Recevoir mon lien » et pas de Google/Apple ; elle mène à `../onboarding/index.html#verifier` sans rien stocker ; l'onboarding `#verifier` ouvre « Vérifie ta boîte ». Lis `collab/briefs/054-accueil-sans-stockage.md`.

## À faire
- Mets à jour `accueil.spec.js` et `niveau.spec.js` (et `commun.js` : une fonction `inscrire(page, { depuis: 'landing' | 'direct', prenom })` partagée) selon les adaptations listées dans la livraison 053, avec le flux 054 pour l'entrée depuis la landing.
- Ajoute un test « critère 4 » : après tout le parcours (landing → code → pseudo → prénom → test → bureau), aucune valeur de localStorage ni sessionStorage ne contient l'adresse de test ni le prénom témoin.
- Ajoute un test du composant « Signaler un problème » sur le bureau (`/atelier/index.html`) : bouton visible, panneau, envoi d'un bug, entrée dans `emile.signalements.v1`, aucun débordement mobile.
- Ajoute un test « missions » qui ouvre chacune des pages `prototypes/missions/*.html` (sauf `rapport-hebdo`) sur mobile et ordinateur : aucune erreur console, aucun débordement horizontal, un premier écran visible.
- Ajoute un test pour `positionnement/pre-post.html?forme=A&moment=pre` : 8 défis, résultat stocké dans `emile.prepost.v1`.
Tu ne peux pas lancer Chromium : écris soigneusement, Claude exécute et corrige.

## Livraison
`collab/livraisons/055-tests-e2e.md` : liste des tests et hypothèses sur les sélecteurs.
