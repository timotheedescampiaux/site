# Brief 027 · Pilote « mission hybride » sur le compte rendu

Branche : `chatgpt/021-integration` (worktree `/home/user/wt-021`). Ne committe pas : Claude teste et committe.
Pas de données personnelles, clés ni secrets.

## Pourquoi

Retour du fondateur sur l'état 025 : « trop d'écrans, pas visuel, le jeu de retrouver des trucs est trop long, pas fun, c'est pas de la vraie pratique ».
Il a choisi le format **hybride** : un écran d'enjeu illustré, un seul écran de jeu visuel où l'on voit tout de suite l'effet de ses choix, puis l'essai pour de vrai avec sa propre IA, puis le tampon. **4 écrans au total**, plus de débrief en 5 écrans.

Deuxième retour du fondateur : la mission ne doit pas être « je vérifie un compte rendu écrit par l'IA » mais **« j'apprends à écrire un compte rendu avec l'IA »**. Claude a renommé la mission « Écrire un compte rendu avec l'IA » et réécrit la promesse et les enjeux. L'atelier (écran 2) incarne ça : l'utilisateur écrit sa demande à l'IA (notes + cartes) et voit le compte rendu se construire ; repérer les inventions n'est qu'un retour visuel, pas un jeu de recherche.

On le fait d'abord sur la mission compte rendu (`showReportMission` dans `prototypes/atelier/app.js`). Si le fondateur valide, on l'étend aux 7 autres.

## Les 4 écrans

Navigation avant/arrière conservée (`EmileScreens` ou montage dédié, à toi de voir), barre de progression à 4 points, bouton « ← Retour au bureau » déjà présent dans l'en-tête (`#mission-quit`, ne pas le casser).

### 1 · L'enjeu, illustré (lecture 5 s)
- Titre : « Écrire un compte rendu avec l'IA »
- Trois points visuels côte à côte (empilés sur mobile), chacun = une petite icône trait + une ligne. Reprendre les 3 écrans de `EMILE_ENJEUX["m-chasse"]` (titres seulement, ou titre + texte très court) :
  « Une réunion, et après ? » · « L'IA le rédige en 30 secondes » · « Bien briefée, elle n'invente pas ».
- Réutiliser l'illustration du bureau (`#desk-scene` dans `atelier/index.html`) en bandeau ou en vignette.
- Bouton « Commencer ».

### 2 · L'atelier, sur un seul écran (le cœur) : « Écris ta demande »
Titre : « Écris ta demande à l'IA ». Sous-titre : « Ajoute les bonnes consignes. Le compte rendu doit pouvoir partir tel quel. »
Trois zones (colonnes sur ordinateur, empilées sur mobile avec la réponse juste sous les cartes) :
1. **Tes notes** (`mission.notes`, repliables sur mobile, ouvertes sur ordinateur).
2. **Ta demande** : la consigne initiale (`mission.originalPrompt`) puis les cartes ajoutées. En dessous, les 4 cartes (`mission.blocks`) à **toucher pour ajouter / retirer** (glisser-déposer en bonus si simple, le toucher doit suffire). Maximum `mission.maxBlocks` (3) ; au-delà, la carte tremble et un message court dit « 3 cartes maximum ».
3. **La réponse de l'IA**, qui se met à jour **en direct** à chaque carte via `engine.composeOutput(missionId, blocks)` :
   - courte animation « l'IA réécrit… » (300–500 ms, points qui défilent), puis les lignes apparaissent en cascade ;
   - chaque ligne `status: "invented"` est surlignée (fond rose pâle ou ocre clair, à toi de trancher pour rester dans la palette), avec un badge « Inventé » ; au toucher/survol, elle affiche `line.why` (ex. « Tes notes : « visée mi-avril, à confirmer » ») ;
   - au-dessus de la réponse, un **compteur visuel** : « 3 inventions » → « 0 invention » avec une animation quand il change ; et un indicateur « Actions : oui / non » (`output.hasActions`).
- Le bouton « Suivant » s'active quand `output.ready` est vrai (0 invention + actions). Avant, il reste visible mais désactivé, avec un indice d'une ligne qui change selon l'état (ex. « Encore 2 inventions » / « Il manque les actions »).
- Quand `ready` devient vrai : petite célébration sobre (le compteur passe en ocre, coche qui se dessine).

### 3 · Pour de vrai, avec ta propre IA
- Titre : « À toi, avec tes vraies notes »
- Une ligne : « Prends les notes de ta dernière réunion. Colle cette consigne dans ton IA. »
- La consigne prête (`engine.buildTool(missionId, blocks).text`) dans un bloc avec **« Copier »**, puis les liens `engine.getTryLinks(texte)` (ChatGPT, Claude, Vibe, Gemini, Copilot) en boutons-puces. Pour `prefill: false`, copier avant d'ouvrir.
- Rappel discret : « Évite d'y mettre des données sensibles ou confidentielles. »
- Trois cases à cocher (`mission.realChecks`) : « Je vérifie la réponse de mon IA ». Rien de ce que tape l'utilisateur n'est demandé ni stocké.
- Bouton « J'ai vérifié » actif quand les 3 cases sont cochées → `engine.recordRealTry(missionId, checks)`.
- Lien secondaire « Je le ferai plus tard » : passe à l'écran 4 sans tampon (tampon « en attente », on pourra revenir).

### 4 · Tampon et outil
- Si `engine.finishMission(missionId)` a donné le tampon (module `m-chasse` fait) : animation du tampon « Premier compte rendu fiable » qui se pose (reprendre le style des tampons du bureau, double trait ocre, rotation légère).
- Sinon : « Tampon en attente : fais l'essai pour de vrai pour le gagner. » + bouton « Faire l'essai ».
- « Ta consigne est rangée dans ta boîte à outils. » (le moteur l'ajoute déjà dans `finishMissionAndRecord`).
- Boutons : « Retour au bureau » (principal) · « Rejouer » (secondaire).

## Contraintes
- Ne modifie pas `engine.js`, `programme.js`, `mission-cr.js`, `enjeux.js` (Claude). API disponibles : `composeOutput` (lignes avec `status` et `why`, `invented`, `ready`, `hasActions`), `buildTool`, `getTryLinks`, `recordRealTry`, `finishMission`.
- L'ancien parcours (classement des phrases, confiance, réparation bloc par bloc, débrief en 5 écrans) disparaît pour le CR. `checkClaims` n'est plus appelé ; le moteur gère les deux formats.
- Palette : ocre `#A9772A`, ocre foncé `#7A5520`, ocre clair `#F1E2C4`, bleu d'encre `#23466B`, texte boutons ocre `#17130F`. Fraunces doux pour les titres. Pas de soulignement (ni au survol). Pas de mascotte.
- Animations : sobres et rapides, toutes coupées sous `prefers-reduced-motion`.
- Mobile 390 px sans débordement horizontal ; ordinateur 1280 px. Zones tactiles ≥ 44 px. Clavier : cartes et cases atteignables et activables, focus visible ; compteur annoncé par `aria-live="polite"`.
- Texte : 25 mots max visibles par zone hors notes et réponse de l'IA ; tutoiement.

## Livraison
`collab/livraisons/027-pilote-hybride.md` : ce que tu as fait, fichiers touchés, points à vérifier par Claude.
