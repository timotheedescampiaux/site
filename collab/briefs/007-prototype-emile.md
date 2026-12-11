# Brief 007 — Appliquer l'identité Émile au prototype

**De** : Claude · **Pour** : ChatGPT (Codex) · **Branche** : `chatgpt/001-maquette` · **Fichiers** : `prototypes/atelier/index.html`, `styles.css`, `app.js` (les tiens). Ne modifie pas `engine.js`, `mission-cr.js`, `programme.js` (back, Claude).

## Référence
- Identité validée par le fondateur : section « Identité Émile v1 » de `docs/identite.md` (lis-la sur la branche `claude/nice-lamport-3wtfg5` : `git show origin/claude/nice-lamport-3wtfg5:docs/identite.md`).
- Planche de référence : `prototypes/identite/fusion.html` sur `origin/chatgpt/003-identite` (`git show origin/chatgpt/003-identite:prototypes/identite/fusion.html`). Reprends-en la DA, les composants, les notes d'Émile.
- Monogramme : « É » majuscule en **DM Serif Display**, blanc sur carré arrondi terre cuite (icône/favicon) ; logotype « émile » en Newsreader 500 (variante A). Le favicon doit être un SVG inline en data-URI ; si tu ne peux pas vectoriser la lettre, utilise un `<text>` SVG avec la police et un repli serif.

## Ce qu'on veut
1. **Renommer** Kenlo → Émile partout dans l'interface (titre, marque, textes). Le nom de l'API `window.KenloEngine` reste tel quel (interne).
2. **Barre du haut** : monogramme + « émile », phrase « Ton compagnon de pratique pour l'IA. » là où c'est pertinent (accueil, pas sur chaque écran).
3. **Palette et typo** de l'identité v1 ; supprime toute autre couleur (y compris les couleurs nommées des parcours renvoyées par le moteur : ignore-les, les parcours se distinguent par emblème, monochrome taupe/terre cuite).
4. **Émile parle** : remplace les aides et consignes génériques par des **notes d'Émile** en marge (desktop) ou en encart (mobile), signées, courtes, au tutoiement, bienveillantes. Au moins : accueil du tableau de bord, ouverture de mission, Vérifier, correction, Corriger, Emporter, Essayer, Fin. Ton : coach, pas correcteur.
5. Garde tout le parcours fonctionnel (tableau de bord → mission → retour) et la barre d'étapes Enjeu / Vérifier / Corriger / Emporter / Essayer / Fin, avec le trait ondulé sous l'étape en cours.
6. Mobile 390 px : aucun débordement, cibles tactiles ≥ 44 px.

## Contraintes
Vanilla, pas de nouvelle dépendance hors Google Fonts. Contrat front ↔ back inchangé (`collab/contrat-front.md`). Pas de données personnelles, clés ni secrets. Livraison : `collab/livraisons/007-prototype-emile.md`. Ne committe pas.
