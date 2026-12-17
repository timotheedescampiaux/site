# Brief 054 · L'accueil ne stocke plus l'e-mail (ChatGPT)

Critère go/no-go n° 4 : aucun e-mail stocké dans le navigateur. Voir `collab/livraisons/053-email-seul-et-signaler.md` (« Point bloquant »). Pas de données personnelles, clés ni secrets.

**Zone autorisée** : `prototypes/landing/landing.js`, `prototypes/landing/landing.css`, `prototypes/landing/index.html`, `prototypes/onboarding/app.js` (seulement pour la nouvelle entrée `#verifier` et pour retirer la lecture de compatibilité de `emile.landing.inscription`).

## À faire
- La landing garde son formulaire après le mini-jeu (c'est le moment de conversion, ne pas ajouter d'étape) mais avec **le champ e-mail seul** (le prénom se demande plus tard, facultatif) et le bouton « Recevoir mon lien ». Retire « Ou continuer avec Google ou Apple ».
- À la validation (format e-mail correct), **rien n'est écrit** dans localStorage ni sessionStorage : on va à `../onboarding/index.html#verifier`. Commentaire `// TODO Supabase : signInWithOtp({ email }) ici, puis redirection` à l'endroit de l'envoi. L'e-mail ne passe pas non plus dans l'URL.
- Dans l'onboarding, `#verifier` ouvre directement l'écran « Vérifie ta boîte » (code à 6 chiffres, renvoi) sans afficher l'adresse ; le texte dit « l'adresse que tu as indiquée ». Supprime la lecture/compatibilité de `emile.landing.inscription`. Le reste du parcours ne change pas.
- Garde le texte rassurant sous le champ (« Gratuit, sans carte bancaire » ou équivalent existant) et l'événement `inscription_terminee` là où il est.
- Microcopie : tutoiement, phrases courtes.

## Livraison
`collab/livraisons/054-accueil-sans-stockage.md` : fichiers modifiés, sélecteurs et textes exacts des écrans (pour les tests Playwright).
