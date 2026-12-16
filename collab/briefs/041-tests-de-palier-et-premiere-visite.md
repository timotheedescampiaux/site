# Brief 041 · Tests de palier + objectif « 2 sessions par jour » + première visite

Pas de données personnelles, clés ni secrets. Ne commite pas : Claude teste, commite et publie.
Ne modifie pas `prototypes/landing/*`, `positionnement/adaptatif.js`, `positionnement/defis.js` ni `atelier/engine.js` (Claude). Lis-les.

## Pourquoi (décision du fondateur, 16/12/2026)

> Il ne faut pas perdre un utilisateur avec un test chiant de 10 minutes qui lui donne juste un niveau. À la première connexion : il fait le test de niveau, puis **au moins 2 sessions** pour prendre l'habitude, puis il **revient le lendemain**.

Le test d'entrée est maintenant court : 3 manches de 3 défis (déjà fait, `EmilePlacement.MANCHES/PAR_MANCHE`). Il place volontairement un peu bas, et l'utilisateur remonte avec des **tests de palier**, façon Duolingo.

## API disponibles (Claude)

- `EmilePlacement.createPalierTest(DEFIS, cible, dejaVus)` : 4 défis, `current()`, `answer(score)` → `{fin, points}`, `result()` → `{source:"palier", cible, reussi, points, sur, modules, reponses}`. Il est validé avec 3 points sur 4 (une erreur permise). En cas d'échec, il n'y a aucune baisse.
- `engine.getToday()` → `{ date, sessions, goal: 2, reached, remaining, streak, firstDay }`. Une session, c'est une mission terminée ou une révision faite ; le moteur les compte tout seul.
- `engine.getLevel()` → le palier actuel et les suivants (`paliers`, `next`).

## 1. La carte du haut du bureau (`atelier/app.js`)

C'est toujours **une seule grande carte en haut**, selon l'état (la carte du test, faite en 040, est l'état 1) :

| État | Carte |
|---|---|
| 1. Test pas fait | (existe) « Fais ton test de niveau » · 9 défis, 4 minutes |
| 2. Test fait, 0 session aujourd'hui | « Ta session du jour · 5 min » + la mission conseillée (celle du tableau de bord) + jauge « 0/2 aujourd'hui » |
| 3. 1 session aujourd'hui | « Encore une, et l'objectif du jour est atteint » + mission suivante + jauge 1/2 |
| 4. Objectif atteint | « Objectif du jour atteint » + série « 🔥 n jour(s) d'affilée » + « Reviens demain pour garder ta série ». Option facultative, décochée : « M'envoyer un rappel demain » (prototype : on enregistre seulement la préférence dans `emile.rappel.v1` ; c'est un consentement, finalité dite en une ligne). Lien discret « Continuer quand même ». |

- Jauge du jour (2 pastilles) et série visibles aussi en petit dans l'en-tête du bureau.
- Premier jour (`firstDay`) : texte d'accueil adapté (« Premier jour : 2 sessions et tu as pris le pli »).
- Pas de culpabilisation, pas de fausse urgence : si la série est cassée, on dit simplement « Nouvelle série aujourd'hui ».

## 2. Fin du test d'entrée (`positionnement/test.js`)

- Bouton principal : « Commencer ma première session · 5 min » (vers la mission conseillée). Sous-titre : « Objectif d'aujourd'hui : 2 sessions ». « Aller à mon bureau » reste secondaire.
- Une ligne : « Tu penses valoir plus ? Passe un test de palier depuis ton bureau (2 min). »
- **Tampons de couleur juste** : « Bien vu » en vert, « Presque » en ocre, « Pas cette fois » en rouge. Aujourd'hui « Bien vu » est rouge et se lit comme un échec.

## 3. Tests de palier (`positionnement/test.js`, `index.html?palier=N`, `atelier/app.js`)

- **Au bureau**, dans la zone « Ton niveau », sous le palier actuel :
  - bouton « Valider le palier suivant · 4 défis, 2 min » → `../positionnement/index.html?palier=<index suivant>` ;
  - petit lien « Viser plus haut » : choix du palier cible jusqu'à +3 (chips), plafonné à l'index 11 (Avancé 3). Référent ne se passe pas au test.
  - Disponible seulement si le test d'entrée est fait.
  - Après un échec : le bouton revient seulement après une nouvelle session (`getToday().sessions` ou `days` a bougé depuis l'essai), avec la mention « Fais une mission, puis retente ». Enregistre l'essai dans le placement (`essaisPalier: [{cible, date, sessionsAuMoment, reussi}]`).
- **Page** `?palier=N` : même habillage que le test, une seule manche « Test de palier · {niveau échelon} · {label} », compteur « Défi n / 4 », rappel « 1 erreur permise ». `dejaVus` = ids de `placement.reponses` (ne pas resservir les mêmes défis).
- **Résultat** :
  - réussi : « Palier validé : {niveau} {échelon} · {label} », petite animation de montée sur l'échelle (respecte `prefers-reduced-motion`). Mettre à jour `emile.onboarding.placement` (local et session) : `palier = max(palier, cible)`, `level = niveau`, `modules` fusionnés, `reponses` ajoutées. Garder `source: "test"`.
  - raté : « Pas encore : {points} sur 4. Tu gardes ton palier. Fais une mission, puis retente. » Aucune baisse affichée.
  - Boutons : « Retour au bureau » et, si réussi et cible < 11, « Viser le palier suivant ».

## 4. Contraintes

Celles de 040 (téléphone d'abord, 44 px, AA, `aria-live`, pas de bibliothèque, style sous-main et carnet). Règles §6 bis.

## Livraison

`collab/livraisons/041-paliers-et-premiere-visite.md`.
