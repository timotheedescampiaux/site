# 055 · Tests de bout en bout du parcours e-mail seul

## Couverture et sélecteurs

- `accueil.spec.js` conserve les accueils et le mini-jeu. Le formulaire `.signup` attend un seul champ e-mail, « Recevoir mon lien », aucun Google ou Apple et une erreur dans `.signup-error`. L’entrée directe vérifie `#email`, `#form-error`, le refus du code incomplet et le focus. L’horloge Playwright contrôle `#resend` à 29 999 et 30 000 ms. Saisie case par case et collage par événement `paste` avec zéro initial.
- `commun.js` partage `inscrire(page, { depuis, prenom })`. La landing mène exactement à `/onboarding/index.html#verifier` avec le texte générique dans `#screen .lede`. L’entrée directe utilise `#inscription`. Après les six `#digits input`, les deux chemins vérifient `#proposal`. Depuis la landing, le test remplace le pseudo réservé admin par un pseudo libre et contrôle `#availability`. En direct, il garde la proposition. Le prénom facultatif arrive ensuite dans `#first-name`, avant le bureau.
- `niveau.spec.js` conserve les deux profils adaptatifs et le parcours de palier avec prénom vide. Le critère 4 examine toutes les valeurs des deux stockages sans distinction de casse à la vérification, après le code, à la saisie du prénom, au bureau, après neuf défis et au retour au bureau. Il exige aussi l’absence des anciennes clés de comptes et de transfert. Ces contrôles portent sur les états observés aux étapes indiquées.
- Le pré-test A dans `niveau.spec.js` utilise `EMILE_FORMES.A`, les compteurs de 1 à 8, les titres et les champs de chaque défi. Il compare le résultat affiché à `emile.prepost.v1.pre.theta` et vérifie la forme et la date.
- `missions.spec.js` découvre les fichiers HTML sauf `rapport-hebdo.html`. Il attend un titre non vide dans `#game h1` visible dans la fenêtre. La fixture commune surveille les erreurs console et JavaScript et le débordement horizontal dans les deux projets.
- `signaler.spec.js` ouvre `/atelier/index.html`, cherche le bouton et le dialogue « Signaler un problème », choisit bug, enregistre le message, vérifie le statut, l’entrée de `emile.signalements.v1` et la fermeture. Contrôle de largeur de la page et du dialogue.

## Vérifications et intégration

Syntaxe Node et collecte Playwright vérifiées sans lancer Chromium. 62 cas recensés sur les deux projets, dont 17 missions par format. Exécution navigateur à faire par Claude.

Le flux 054 était présent lors de la dernière lecture. Le bureau ne chargeait pas encore le composant 053. Le test attend son montage réel par `EmileSignaler.monter()` et échouera sur le bouton tant que cette intégration manque.
