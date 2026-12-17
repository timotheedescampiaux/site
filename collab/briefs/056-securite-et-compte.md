# Brief 056 · En-têtes de sécurité OVHcloud + page « Mon compte » (export, suppression) (ChatGPT)

Plan vers la bêta §3 (4-13/1) et critères go/no-go 3 et 7. Pas de données personnelles, clés ni secrets. Rien d'appelé en réseau.

**Zone autorisée : nouveaux fichiers seulement** : `deploy/ovh/.htaccess`, `deploy/README.md`, `prototypes/atelier/compte.html`, `prototypes/atelier/compte.js`, `prototypes/atelier/compte.css`, `tests/e2e/compte.spec.js`, `tests/securite.test.js`. Ne modifie aucun fichier existant ; ce qu'il faut brancher ailleurs (lien vers la page), mets-le dans la livraison.

## 1. En-têtes (hébergement mutualisé OVHcloud, Apache)
`.htaccess` : HTTPS forcé (redirection 301), HSTS (max-age 1 an, sans preload pour l'instant), Content-Security-Policy stricte adaptée au prototype (lis les pages : scripts et styles locaux, quelques `<script>` et `style=` en ligne existent → propose soit des hachages, soit `'unsafe-inline'` limité aux styles et un plan pour retirer les scripts en ligne ; `connect-src` prévu pour `https://*.supabase.co` à remplacer par l'URL exacte du projet), `frame-ancestors 'none'`, X-Content-Type-Options, Referrer-Policy `strict-origin-when-cross-origin`, Permissions-Policy (caméra, micro, géolocalisation désactivés), cache long pour polices/CSS/JS versionnés, pas de listing de répertoires, `robots` cohérent avec `robots.txt`. `deploy/README.md` : comment le fondateur dépose les fichiers (FTP/SFTP OVH), vérification avec securityheaders.com et observatory, et la checklist critère 7.
`tests/securite.test.js` (node:test) : lit le `.htaccess` et vérifie la présence de chaque en-tête ; liste les scripts en ligne des pages `prototypes/**/*.html` pour suivre leur retrait.

## 2. Page « Mon compte »
`compte.html` (même DA que le bureau : polices `../fonts/polices.css`, `palette.css`, `masthead.css`, `noindex`) :
- **Exporter mes données** : télécharge un JSON lisible avec la progression (`emile.progression.v1`), les événements (`emile.evenements.v1`), les signalements, le pré/post-test, le placement. Plus tard : RPC `exporter_mes_donnees` (commentaire TODO).
- **Supprimer mon compte** : explication claire de ce qui est effacé (et que Brevo est aussi effacé), confirmation en tapant « SUPPRIMER », puis effacement de toutes les clés `emile.*` et `emile-tampon:*` du navigateur, et retour à l'accueil. Plus tard : RPC `supprimer_mon_compte` + suppression Brevo côté serveur (TODO).
- Rappel des droits et lien vers `../landing/donnees.html`.
- Accessible au clavier, mobile 320 px.
`tests/e2e/compte.spec.js` : export (téléchargement JSON contenant la progression), suppression (après confirmation, plus aucune clé `emile`), aucun débordement mobile.

## Livraison
`collab/livraisons/056-securite-et-compte.md`.
