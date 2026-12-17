# Brief 053 · Écrans « e-mail seul » et « Signaler un problème » (ChatGPT)

Plan §3 (4-13/1, colonne ChatGPT), préparé dès maintenant, sans back-end. Pas de données personnelles, clés ni secrets.

**Zone autorisée** : `prototypes/onboarding/app.js`, `prototypes/onboarding/index.html`, `prototypes/onboarding/*.css`, nouveau fichier `prototypes/atelier/signaler.js` (+ `signaler.css`). Rien d'autre (d'autres agents modifient les pages missions et programme.js).

## 1. Connexion par e-mail seul
- Retire tout faux compte : l'onboarding ne stocke **plus jamais l'e-mail** dans localStorage ni sessionStorage (critère go/no-go n° 4). Supprime la liste de comptes locale ; l'unicité du pseudo passe par une fonction `verifierPseudo(p)` qui, sans back-end, renvoie toujours « libre » sauf une petite liste de pseudos réservés (`emile`, `admin`…) — elle appellera la RPC `pseudo_libre` plus tard (commentaire `// TODO Supabase`).
- Parcours : e-mail → écran « Vérifie ta boîte » avec **lien magique ou code à 6 chiffres** (6 cases, collage d'un code complet accepté, renvoi possible après 30 s, message si le lien ne s'ouvre pas sur le bon appareil : « tape le code »). En prototype, tout code à 6 chiffres est accepté et un bandeau « Prototype : aucun e-mail n'est envoyé » est visible.
- Ensuite pseudo (proposition neutre existante), prénom facultatif (gardé seulement en mémoire de page, jamais stocké), puis test de niveau comme aujourd'hui.
- Ajoute dans `index.html` la ligne `<script defer src="../atelier/engine.js"></script>` après programme.js et avant app.js (voir livraison 045).
- Pas de Google ni Apple.

## 2. « Signaler un problème »
`atelier/signaler.js` : petit bouton discret « Signaler un problème » (coin bas, accessible au clavier, ne masque rien sur mobile) qui ouvre un panneau : type (bug / pas compris / idée), message facultatif ≤ 300 caractères avec l'avertissement « N'écris aucune donnée personnelle », page et version ajoutées automatiquement. En prototype : enregistré dans `emile.signalements.v1` (local) et confirmation. Fonction `window.EmileSignaler.monter()` ; Claude l'inclura dans les pages.

## Livraison
`collab/livraisons/053-email-seul-et-signaler.md` : fichiers modifiés, lignes à ajouter dans les autres pages, et ce que les tests Playwright `tests/e2e` (signup) devront changer (sélecteurs).
