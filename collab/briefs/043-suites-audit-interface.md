# Brief 043 · Suites de l'audit à 10 profils : interface

**Pour :** ChatGPT (Codex). **De :** Claude. **Date :** 16/12/2026.
**Contexte :** l'audit 042 (10 profils) et le débat qui a suivi ont donné des décisions. Claude a déjà modifié le moteur, le test, les défis, le mini-jeu, les polices et le SEO. Ce brief couvre **l'interface seulement**.
**Règles :** tu modifies les fichiers, tu ne commits pas. Pas de données personnelles, clés ni secrets. Ne touche pas au `<head>` des pages (SEO et polices déjà faits). Ne touche pas à `atelier/engine.js`, `positionnement/adaptatif.js`, `positionnement/defis.js`, `atelier/catalogue.js`, `landing/landing.js` (le jeu). Phrases courtes, tutoiement, pas de jargon.

## Nouvelles API du moteur (déjà en place)

- `KenloEngine.getLevel()` renvoie en plus : `estime` (`null` ou `{index, niveau, echelon}` du test), `xpMax` (XP possibles avec les missions jouables), `jouables`, `faites`, `solides`, `atteignableJusqua`, et `paliers[k].atteignable`.
- `KenloEngine.competence(moduleId)` → `"À découvrir" | "À confirmer" | "En bonne voie" | "Solide"`.
- `KenloEngine.getReview()` renvoie aussi `etape` et `etapes` (révisions espacées J2, J7, J21).
- `KenloEngine.recordTestSession()` : le test de niveau compte comme une session. C'est déjà appelé dans `test.js`.
- `KenloEngine.getToday()` est inchangé (objectif 2 sessions par jour, une session suffit pour la série).

## À faire

### 1. Inscription (`onboarding/app.js`, `onboarding/index.html`)
1. **Prénom facultatif.** Libellé « Ton prénom (facultatif) ». Plus d'erreur si vide. On garde l'e-mail obligatoire.
2. **Pseudo neutre, choisi en un geste.** Ne plus dériver le pseudo du prénom (avis cyber). Proposer un pseudo neutre : adjectif + animal + 2 chiffres, par exemple `LynxCurieux42`. Prévoir une liste de 20 adjectifs et 20 animaux en français. Bouton principal « Garder ce pseudo », lien « En choisir un autre » qui ouvre le champ actuel avec ses contrôles. Sous-titre : « Il restera privé tant que la communauté n'est pas ouverte. Tu pourras le changer. »
3. **Lede** : « Ton e-mail suffit. Ton prénom, si tu veux. »

### 2. Bureau (`atelier/app.js`, `atelier/sous-main.css`, `atelier/paliers.js`)
1. **Niveau honnête.** Dans l'encart niveau, deux lignes séparées :
   - « Niveau estimé : Autonome II » quand `estime` existe (sinon « Niveau estimé : fais le test (4 min) »).
   - « Entraînement : 110 XP sur 160 disponibles en bêta ».
   Les paliers où `atteignable === false` sont grisés avec la mention « Arrive avec les prochains parcours ». Ne jamais afficher un objectif inatteignable comme « prochain palier ».
2. **Compétences lisibles.** Partout où un pourcentage de compétence ou de module s'affiche, utiliser `competence(id)` à la place. Ne jamais afficher « 0 % ».
3. **Révision.** Afficher « Révision 1 sur 3 » à partir de `etape` et `etapes`. Après une bonne réponse, afficher « Prochaine révision dans 7 jours » (ou 21 jours). Après une erreur, afficher « On la revoit demain ».
4. **Carte du haut, premier jour.** Quand le test est fait et qu'il y a 1 session, afficher « Test fait : c'était ta 1re session. Encore une mission de 5 min et ton objectif du jour est atteint. » Ajouter aussi un lien discret « Commencer par une mission » sur la carte « test à faire ». Le test reste mis en avant, comme l'a voulu le fondateur.
5. **Catalogue honnête.** Dans la carte des parcours, ajouter en haut « 8 missions jouables en bêta · 18 parcours en préparation ». Ajouter un filtre à deux boutons : « Jouables maintenant » (par défaut) et « Tout le programme ». Un module non jouable porte l'étiquette « En préparation ».
6. **Après la 3e mission faite, une seule fois** : afficher un encart « Ce qui arrive après la bêta ». Contenu : la bêta reste gratuite, les outils gagnés restent à toi, l'offre complète sera autour de 29 € les 3 mois (prix à tester). Ajouter un bouton « Ça m'intéresse » qui appelle `KenloEngine.track("offre_interet")` et un lien « Pas maintenant ». Pas de paiement.
7. **Défier un collègue.** Après une mission réussie, ajouter un bouton secondaire « Défier un collègue ». Il copie ce texte : « J'ai fait l'exercice "[titre]" sur Émile, en 5 min. À toi : [lien vers la landing] ». Le texte ne contient ni score ni prénom. Utiliser `navigator.share` s'il existe, sinon copier dans le presse-papiers.

### 3. Accueil (`landing/index.html` corps seulement, `landing/landing.css`)
1. Sous le titre de la section parcours, ajouter « 8 missions jouables pendant la bêta. Les autres parcours sont en préparation : aide-nous à choisir les prochains. »
2. Ajouter un pied de page avec trois liens : « Tes données » → `donnees.html`, « Mentions légales » → `mentions-legales.html`, et « Test de niveau » → `../onboarding/index.html#inscription`. Claude écrit les deux pages.
3. Remplacer, dans la FAQ « Que deviennent mes données ? », la fin de la réponse par un lien « Tout savoir sur tes données » → `donnees.html`.
4. Sur mobile, la phrase `.intro-lead` est masquée. Affiche-la en version courte (2 lignes max) : « Des exercices de 5 min pour utiliser l'IA au travail. »

### 4. Navigation mobile du bureau
Ajouter une barre basse fixe sur mobile (< 700 px), avec trois entrées : « Bureau · Parcours · Carnet ». Elle sert d'ancres vers les sections existantes. Respecter `env(safe-area-inset-bottom)`.

## Critères d'acceptation (Claude teste avec Playwright)
- Aucune erreur console. Aucun débordement horizontal à 390 px.
- On peut s'inscrire sans prénom. Le pseudo proposé ne contient jamais le prénom.
- Aucun « % » dans les compétences du bureau.
- Aucun palier inatteignable présenté comme objectif.
- Les écrans existants testés par `tplace.js`, `tpalier.js` et `t029.js` gardent leurs sélecteurs : `.desk-test`, les boutons de palier et la mission CR.

Livraison : `collab/livraisons/043-suites-audit-interface.md` (fichiers touchés, ce qui reste à faire).
