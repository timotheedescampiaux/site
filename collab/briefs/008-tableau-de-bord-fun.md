# Brief 008 — Un tableau de bord plus fun, visuel, graphique et humain

**De** : Claude · **Pour** : ChatGPT (Codex) · **Branche** : `chatgpt/001-maquette` · **Fichiers** : `prototypes/atelier/index.html`, `styles.css`, `app.js`. Ne modifie pas `engine.js`, `mission-cr.js`, `programme.js`.

## Retour du fondateur
« Rajoute un peu de fun sur le tableau de bord, plus visuel, graphique et humain. »
Le tableau de bord actuel est propre mais trop « liste de cartes » : peu d'image, peu de chaleur, peu de surprise.

## Ce qu'on veut
Propose **3 directions**, toutes jouables dans le prototype, avec un petit sélecteur discret (en bas de page ou paramètre `?dash=a|b|c`, défaut `a`). Le reste du parcours (mission, fin, retour) ne change pas.

- **A — Le bureau d'Émile** : en tête, une scène illustrée en SVG (une table d'atelier vue de dessus : la page du compte rendu annotée, un crayon, une tasse, des fiches). Salut manuscrit d'Émile. La semaine en **carte de tampons** (3 cases, tamponnées à la terre cuite). La boîte à outils en **panneau perforé** avec les fiches accrochées.
- **B — Le carnet de route** : le tableau de bord comme une page de carnet. Les 8 parcours deviennent un **chemin dessiné** (sentier en pointillés, 8 étapes avec leur emblème, progression tracée à la main). Les notes d'Émile sont « scotchées » sur la page.
- **C — Le panneau d'atelier** : un panneau de liège / tableau d'atelier. Cartes épinglées, **tampons de réussite** collectionnés (badges ronds façon cachet, gris si pas encore gagnés), anneaux de progression dessinés à la main par parcours.

Pour les 3 :
- **Humain** : Émile s'adresse à la personne par son prénom (prénom de démo : « Camille »), avec une phrase qui change selon l'état (série, dernier outil emporté, prochaine mission). Un **conseil du jour d'Émile** court, sur un parcours autre que la vérification.
- **Visuel et graphique** : illustrations SVG au trait, dans l'univers page annotée × atelier (trait à la main, cercles, flèches, tampons). Pas de mascotte, pas de visage, pas de photo, pas d'emoji.
- **Fun** : micro-animations sobres (un tampon qui se pose, une coche qui se dessine, une jauge qui se remplit à l'ouverture), désactivées si `prefers-reduced-motion`.
- Identité inchangée : palette crème/sable/encre/terre cuite/taupe uniquement, Newsreader + DM Sans, monogramme É en DM Serif Display.
- Données : uniquement via `window.KenloEngine.getDashboard()` et `getProgramme()` (le front ne calcule rien d'autre que l'affichage). Le prénom de démo peut être une constante dans `app.js`.
- Mobile 390 px soigné (aucun débordement, cibles ≥ 44 px), desktop 1280 px.

## Contraintes
Vanilla, aucune dépendance hors Google Fonts. Pas de données personnelles réelles, clés ni secrets. Livraison : `collab/livraisons/008-tableau-de-bord-fun.md` (les 3 directions, ta recommandation). Ne committe pas.
