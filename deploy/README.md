# Émile sur OVHcloud mutualisé

## Dépôt par le fondateur

1. Dans le Multisite OVHcloud, relève le dossier racine du domaine et vérifie le certificat HTTPS. Teste d’abord sur un sous-domaine dédié. Vérifie que seuls les noms d’hôte attendus atteignent le site, car la redirection reprend l’hôte reçu.
2. Dans FTP-SSH, relève le serveur et le port. Utilise un client SFTP si disponible, sinon FTP avec TLS. Affiche les fichiers cachés et sauvegarde la version en ligne, y compris son éventuel `.htaccess`, hors du dossier public.
3. À la racine publique, dépose `index.html` et `robots.txt` du dépôt. Conserve sous `prototypes/` les dossiers `landing`, `fonts`, `atelier`, `onboarding`, `positionnement` et `missions` avec leurs ressources. Exclus les maquettes `maquettes-*.html`. Ne transfère ni le dépôt entier ni les tests. Utilise le mode binaire pour conserver les fichiers à l’identique.
4. Dépose `deploy/ovh/.htaccess` sous le nom `.htaccess` à la racine publique. Si une configuration existe, fusionne les règles en préproduction avant remplacement. Apache doit autoriser Options, mod_rewrite, mod_headers et mod_setenvif. En cas de 500 ou de boucle, restaure la sauvegarde et vérifie les journaux et la détection HTTPS sur l’hébergement. Maintiens le certificat valide pendant toute la durée HSTS, même après restauration.

## Avant chaque publication

- Lance `node --test tests/securite.test.js` puis `npm run test:e2e -- compte.spec.js` avec les dépendances et Chromium déjà installés.
- L’inventaire affiche chaque script intégré et son SHA-256 calculé sur le texte exact. Vérifie chaque changement de code avant d’actualiser les empreintes de `script-src`. Garde une seule occurrence par empreinte et retire les empreintes inutilisées. Le JSON-LD est inerte.
- Déplace d’abord le montage de signalement dans son fichier local, puis les scripts des missions et du pré/post-test dans des JS locaux chargés dans le même ordre. À terme, conserve seulement `script-src 'self'`. Remplace progressivement les styles intégrés par des classes avant de retirer `'unsafe-inline'` de `style-src`.
- Avant branchement, remplace `https://*.supabase.co` par l’origine HTTPS exacte du projet dans `connect-src`. Aucun appel Supabase ou Brevo dans cette version.
- Change le nom des ressources immuables à chaque modification et actualise les références, y compris pour `programme-v4.css`. Exemples de suffixes reconnus pour CSS, JS et polices : `.v2.js`, `-0123abcd.woff2`.

## Critère 7 — contrôles à effectuer sur l’hébergement

- [ ] Une URL HTTP avec chemin et paramètres renvoie une seule 301 vers la même URL en HTTPS. Le certificat est valide.
- [ ] Dans les outils réseau du navigateur, vérifie sur la page d’accueil, le compte et une erreur 404 les en-têtes HSTS (31536000 secondes, sans preload), CSP, nosniff, Referrer-Policy et Permissions-Policy. Vérifie le refus des cadres et la désactivation de la caméra, du micro et de la géolocalisation.
- [ ] Parcours inscription, placement, bureau, mission, signalement, pré/post-test et compte sans violation CSP. Vérifie les polices et le fonctionnement au clavier à 320 px.
- [ ] Vérifie le cache immuable d’un an sur un fichier versionné et son absence sur le HTML et les fichiers sans version. Vérifie que le dossier des polices ne liste aucun fichier.
- [ ] Vérifie que l’accueil reste indexable et que les pages personnelles renvoient `X-Robots-Tag: noindex`. Laisse les robots lire ces pages pour voir la directive. Le fichier robots.txt exclut uniquement /neo.html. Le noindex ne protège pas l’accès aux données.
- [ ] Après publication, saisis uniquement l’URL HTTPS publique sans paramètres sur [Security Headers](https://securityheaders.com/) et [Mozilla HTTP Observatory](https://developer.mozilla.org/en-US/observatory). Consigne la date, les résultats et les écarts, corrige puis relance les contrôles.

## Livraison 056 — intégration par Claude

- Ajouter au bureau dans `prototypes/atelier/index.html` le lien `<a href="compte.html">Mon compte</a>`.
- Dans `prototypes/landing/landing.js`, différer l’événement automatique `landing_vue` jusqu’à une interaction pour éviter de recréer `emile.evenements.v1` immédiatement après suppression. Le test mesure les deux stockages avant le premier script d’accueil. Après correction, contrôler aussi leur état après chargement.
- Pour le critère 3, raccorder les RPC `exporter_mes_donnees` et `supprimer_mon_compte`, puis vérifier la suppression Brevo côté serveur et la gestion des erreurs avant d’annoncer une suppression en ligne. Aujourd’hui, seuls le stockage local du site et celui de l’onglet courant sont effacés.
