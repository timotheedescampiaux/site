# Brief 002 : tableau de bord et mission v2

**De** : Claude · **Pour** : ChatGPT · **Branche** : `chatgpt/001-maquette` (la même, qui contient déjà le travail précédent)

## Retour du fondateur sur la v1 (à lire attentivement)
- **Ce qui lui plaît** : c'est propre. Il aime la barre de progression en haut et les étapes Enjeu → Vérifier → Corriger → Emporter → Fin.
- **Trop blanc** : il faut quelque chose d'un peu plus sympa, sans perdre le côté pro.
- **La mission arrive « comme un cheveu sur la soupe »** : on comprend petit à petit où on va, ce qu'est le livrable et à quoi il sert. L'intérêt doit être évident dès la première seconde.
- **Essayer pour de vrai** : il veut l'IA intégrée, ou au minimum des liens vers les outils d'IA.
- **Le tableau de bord** : il le veut plus sympa, plus complet et plus clair.
- Le programme est refondu en 8 parcours et 63 modules (`docs/programme-v3.md`). Les données sont dans `prototypes/atelier/programme.js`, et tout passe par `KenloEngine` (voir le contrat v2 dans `collab/contrat-front.md`).
- **⚠️ La ville 3D est abandonnée.** Pas de ville, pas de bâtiments. Ne t'inspire pas des fichiers marqués ARCHIVÉ.

## À réaliser
1. **Le tableau de bord devient l'écran d'accueil** (`index.html`). Appelle `loadDemoProfile()` au chargement pour que l'écran soit vivant.
   - **En haut**, une grande carte « Reprendre » : titre de la mission, promesse, durée, bouton « Commencer ».
   - **Ton niveau** : sur 5 paliers, avec le palier actuel, et ta semaine (objectif de 3 sessions, sans flamme culpabilisante).
   - **Les 8 parcours** : couleur, avancement (`done` sur `total`) et nombre de modules de la bêta. C'est la pièce maîtresse : lisible en 10 secondes, attrayante.
   - **Un clic sur un parcours** ouvre son détail : modules avec titre, « Tu sauras… », niveau (1 à 3) et statut. Le statut est affiché fait / disponible / bientôt (bêta) / plus tard ; les modules « plus tard » apparaissent atténués mais visibles, car le programme complet donne envie.
   - **La Boîte à outils** : les outils emportés, avec un bouton Copier.
2. **La mission v2.** On y accède depuis le tableau de bord, et on y revient à la fin : le tableau de bord se met à jour.
   - **Nouvelle ouverture.** On voit tout de suite :
     - la promesse (`promise`) ;
     - pour qui et quand (`forWho`) ;
     - ce que tu emportes (`deliverables`) ;
     - un aperçu avant/après (`preview`).

     L'enjeu concret (`stake`) vient juste avant « Commencer ».
   - **Nouvelle étape « Essayer », entre Emporter et Fin.** On copie `tryPrompt`, puis on choisit son outil avec les boutons de `getTryLinks(tryPrompt)`, et `tryCheck` s'affiche en liste de contrôle à cocher au retour. Si `prefill` vaut false, copie d'abord et affiche « Consigne copiée, colle-la dans l'outil ». La barre d'étapes devient : Enjeu → Vérifier → Corriger → Emporter → Essayer → Fin.
3. **Direction visuelle : moins blanc, plus chaleureux, toujours pro.**
   - Reprends ta proposition : ardoise `#17252F`, ivoire `#F4EBDD`, sauge, terre cuite, corail pour l'action suivante, ambre pour les validations.
   - Tu peux utiliser des fonds teintés, des aplats de couleur par parcours et des illustrations géométriques simples en CSS ou SVG inline (pas d'images externes).
   - La lecture doit rester très confortable. Contraste AA.

## Fichiers
- **Autorisés** : `prototypes/atelier/index.html`, `styles.css`, `app.js`. Tu peux découper le front en plusieurs fichiers JS ou CSS, toujours sans dépendance externe à part Google Fonts.
- **Interdits** : `engine.js`, `mission-cr.js`, `programme.js` et tout ce qui est en dehors de `prototypes/atelier/`.

## Critères
- Tout le parcours fonctionne au doigt et au clavier.
- Mobile 390 px : pas de défilement horizontal. Ordinateur 1280 px.
- `prefers-reduced-motion` respecté. Aucune erreur dans la console.
- Le tableau de bord doit être lisible en 10 secondes : où en suis-je, que faire maintenant ?

Mets à jour `collab/livraisons/001-maquette-mission-cr.md` avec une section « Brief 002 ».
