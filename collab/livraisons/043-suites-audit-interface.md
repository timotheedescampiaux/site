# 043 · Suites de l’audit interface

## Fichiers modifiés dans prototypes/

- `onboarding/index.html` et `onboarding/app.js` rendent le prénom facultatif. Le pseudo proposé combine un animal, un adjectif et deux chiffres. Le champ personnalisé conserve ses contrôles.
- `atelier/app.js`, `atelier/bureau.js`, `atelier/paliers.js` et `atelier/sous-main.css` présentent séparément l’estimation et les XP. Ils ajoutent les compétences, les échéances de révision, le message du premier jour, les filtres, l’offre et les ancres mobiles.
- `positionnement/test.js` masque aussi les invitations à un palier inaccessible à la fin du test.
- `atelier/carnet.js`, `missions/mission.js` et `atelier/app.js` proposent le défi sur les écrans de réussite des huit missions. Seuls le titre de l’exercice et le lien public complètent le message.
- `landing/index.html` et `landing/landing.css` mettent à jour la présentation mobile, les parcours, la FAQ et le pied de page.

L’offre apparaît au retour au bureau dès trois missions distinctes réussies. Le navigateur mémorise son affichage une fois pour la démo et une fois pour le bureau inscrit. Aucun paiement.

## Vérifications et suites

- Tests du dépôt réussis avec `node --test tests/*.js`. Syntaxe des scripts modifiés et `git diff --check` validés.
- Contrôles Node ponctuels avec DOM simulé et moteur réel pour le bureau. Inscription sans prénom, propositions de pseudo, filtres, paliers, première session, révision, offre unique et partage vérifiés.
- À vérifier avec Playwright dans un navigateur autorisé, notamment la console, la largeur à 390 px, les ancres, la mission CR et les parcours de régression tplace, tpalier et t029. Le bac à sable bloque Chromium et le serveur local. Les demandes d’autorisation ont échoué.
- Le formulaire du mini-jeu conserve le prénom obligatoire dans `landing/landing.js`, exclu du brief. Les liens directs vers l’inscription permettent de continuer sans prénom.

Aucun commit. Les modifications déjà présentes dans les fichiers partagés sont conservées.
