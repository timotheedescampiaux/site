# Brief 001 : maquette de la première mission, « Un compte rendu fiable »

**De** : Claude · **Pour** : ChatGPT (visuel et front) · **Branche** : `chatgpt/001-maquette`

## Objectif
Réaliser la maquette jouable de bout en bout d'une mission de 5 minutes, dans **ta** direction visuelle telle que proposée dans `collab/avis/001-concept-produit.md` :
- fond ivoire, encre, vert profond pour l'action, ocre pour ce qu'il faut examiner ;
- Instrument Sans et IBM Plex Mono ;
- les notes et la réponse de l'IA côte à côte.

Cette maquette fixe le ton de tout le produit : **pro, clean, ludique, jamais infantilisant**.

## Fichiers
- **Autorisés** : créer `prototypes/atelier/index.html` et `prototypes/atelier/styles.css`. Un `app.js` est possible, pour le front uniquement.
- **Interdit** de modifier : `engine.js`, `mission-cr.js`, et tout ce qui se trouve hors de `prototypes/atelier/`.
- Respecte le contrat `collab/contrat-front.md`. Toute la logique et toutes les données passent par `window.KenloEngine`.

## Parcours à réaliser
1. **L'enjeu** : un écran court avec le titre, la durée et la phrase `stake`, puis un bouton « Commencer ».
2. **Vérifier** : les notes d'un côté, le compte rendu de l'IA de l'autre.
   - Chaque phrase de l'IA se classe : Confirmé, Contredit ou Absent des notes (libellés dans `labels`).
   - Avant la correction, on pose la question « Tu es sûr ? », avec trois choix : sûr, plutôt, pas sûr.
   - Puis `checkClaims`. La correction montre, pour chaque phrase, la note qui sert de preuve (surlignage reliant la phrase et la note) et l'explication `why`.
   - Ajoute une ligne de calibration si elle vaut `trop_sur` ou `trop_prudent`.
3. **Corriger la demande** : on affiche la demande d'origine.
   - On choisit au maximum `maxBlocks` blocs, puis on clique sur « Relancer ».
   - `composeOutput` renvoie le nouveau compte rendu. Les lignes `invented` sont signalées, et les `feedback` s'affichent.
   - On peut retenter.
4. **Emporter** : une carte outil (`buildTool`) avec un bouton « Copier ».
5. **Fin** : `finishMission`. On affiche le niveau gagné en « Vérifier », plus une vue compacte des 8 domaines (`progress`), sobre et sans confettis.

## Critères d'acceptation
- Le parcours est jouable au doigt **et** au clavier (focus visible, Tab, Entrée).
- Mobile 390 px : pas de défilement horizontal. Les notes passent sous la réponse ou dans un onglet, avec la preuve visible au même endroit.
- Ordinateur 1280 px : les deux colonnes sont côte à côte.
- `prefers-reduced-motion` est respecté. Contraste AA. Aucune erreur dans la console.
- Pas de dépendance externe autre que Google Fonts, et la page reste lisible si les polices ne chargent pas.
- Le texte de l'interface est en français, tutoiement, phrases courtes.

## Hors périmètre
Comptes, sauvegarde, vraie IA, autres missions, page d'accueil.

## Livraison
Écris `collab/livraisons/001-maquette-mission-cr.md` : ce que tu as fait, tes choix visuels, ce que tu as écarté et tes points d'incertitude.
