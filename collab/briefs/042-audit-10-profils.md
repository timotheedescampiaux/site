# Brief 042 · Audit de la solution par 10 profils

NE MODIFIE AUCUN FICHIER. Tu rends seulement ton rapport (en français) dans ta réponse finale.
Pas de données personnelles, clés ni secrets.

## La solution

**Produit.** « Émile », application web française pour apprendre à se servir de l'IA au travail, « le Projet Voltaire de l'IA ».
- **Mission :** démocratiser l'IA, en France puis en Europe.
- **Modèle :** freemium, puis écoles, puis entreprises.
- **État :** prototype statique, avant la bêta. Pas encore de serveur ; les comptes sont simulés dans le navigateur, et le plan technique vise Supabase UE + Brevo.

**À lire** (dans ce dépôt, branche courante) :
- **Pages :**
  - accueil : `prototypes/landing/` ;
  - inscription et pseudo : `prototypes/onboarding/` ;
  - bureau, tableau de bord, Carnet, parcours et missions : `prototypes/atelier/`, avec `app.js`, `engine.js`, `bureau.js`, `paliers.js` ;
  - programme : `catalogue.js` et `programme.js` (8 parcours, environ 60 modules, 15 paliers) ;
  - les 8 missions jouables : `prototypes/missions/*.html` ;
  - test de niveau adaptatif et tests de palier : `prototypes/positionnement/`.
- **Décisions et plans** (dans le dépôt docs, sur la même machine) : `/home/user/site/docs/consignes-permanentes.md` (les règles validées par le fondateur), `plan-beta.md`, `plan-technique-comptes.md`, `test-positionnement.md`, `protocole-tests-utilisateurs.md`, `verification-faits-2026-12.md`, `faits-a-verifier.md`.
- **Captures jointes :** les écrans clés en téléphone 390×844, et l'accueil complet sur ordinateur.

**Parcours voulu pour un nouvel utilisateur :**
1. Sur l'accueil, il joue au mini-jeu « La consigne qui change tout ».
2. Il s'inscrit (prénom + e-mail) directement dans la carte du jeu.
3. Il choisit son pseudo.
4. Il arrive au bureau, avec la carte « Fais ton test de niveau ».
5. Il passe le test : 9 défis, 3 manches, aucun QCM.
6. Il fait 2 sessions le jour même, puis revient le lendemain (objectif quotidien, série de jours).
7. Ensuite, des tests de palier de 4 défis (une erreur permise) lui permettent de monter de niveau.

Plus tard viendront « Amis et Communauté », avec comparaison du niveau et des sessions de la semaine.

## Ce que tu rends, dans cet ordre exact

### Partie A · Ce que je voudrais apprendre et découvrir avec Émile
Écris-la **AVANT** de lire les fichiers, uniquement à partir de ton profil.
- 10 à 15 attentes concrètes, chacune en une ligne : « Je veux savoir / savoir faire / découvrir… ».
- Classe-les de la plus importante à la moins importante.

### Partie B · Audit
1. **Première impression en 5 lignes**, du point de vue de ton profil.
2. **Problèmes à régler.** Un tableau : gravité (bloquant, majeur, mineur), problème, où (fichier ou écran), pourquoi c'est un problème pour ton profil.
3. **Améliorations et changements proposés.** Un tableau : proposition précise (texte, comportement ou code à changer), impact (fort, moyen, faible), effort (S, M, L), fichier concerné. Sois exhaustif ; propose aussi des changements audacieux.
4. **Couverture de tes attentes.** Pour chaque attente de la partie A : couverte, partiellement ou non couverte par les parcours, modules et missions actuels, avec le module concerné (id `m-...`) si tu le trouves dans `catalogue.js` ou `programme.js`.
5. **Les 3 décisions sur lesquelles tu ne céderais pas**, et celles où tu acceptes un compromis.

Maximum 1 500 mots. Sois concret et vérifiable : cite le fichier, l'écran ou le texte exact.
