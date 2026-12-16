# Brief 030 · Audit visuel complet et refonte de « Ton niveau »

Branche : `chatgpt/021-integration` (worktree `/home/user/wt-021`). Ne committe pas, Claude teste et committe.
Pas de données personnelles, clés ni secrets.

## Contexte

Le fondateur a tout regardé dans la version 029 et la trouve « top » dans l'ensemble. Il te demande maintenant un **regard neuf de directeur artistique** : un audit des visuels, puis des idées concrètes pour améliorer. Il veut que tu te concentres surtout sur **« Ton niveau »**. Il dit, mot pour mot :

> « L'idée est bonne, j'aime bien tout sauf le visuel, qui fait, je trouve, pas très beau, pas très propre. Un peu vieux. Pas très moderne. »

L'idée qui lui plaît, et qu'on garde :
- les 5 niveaux d'abord, avec leurs phrases d'origine ;
- les 3 crans du niveau en cours ;
- l'XP et la barre jusqu'au prochain cran.

Ce qu'il rejette : le rendu actuel, c'est-à-dire l'escalier au trait sur fond bleu nuit, le crayon, les petits « I II III » et la barre grise.

## Ce qu'il faut lire d'abord (cela fait foi)

- `/home/user/site/docs/consignes-permanentes.md` : toutes les règles générales du fondateur pour l'app. Les points clés :
  - les parcours sont au cœur du produit ;
  - pratique et utile, jamais scolaire ;
  - dynamisme sur chaque page, mais toujours pro ;
  - au survol, on colore et on ne souligne jamais ;
  - des phrases courtes avec un peu d'esprit ;
  - les 5 niveaux Découverte → Référent ;
  - de l'XP, pas des « points » ;
  - une seule page fluide, où tout se voit sans cliquer ;
  - pas de recherche « Je dois… » ;
  - le Carnet en cahier qu'on feuillette.
- `/home/user/site/docs/identite.md` : l'identité visuelle. Encre bleue `#23466B` en structure, ocre doré pour l'action, Literata pour les titres, Figtree pour le texte, ton chaleureux et pro.
- `/home/user/site/collab/audits/2026-12-refonte-visuelle.md` : la spec du directeur artistique précédent.
- Le code actuel : `prototypes/atelier/app.js`, `programme-v4.css`, `styles.css`, `palette.css`.

## Les captures (jointes au prompt)

Claude a fait des captures dans Chromium, sur ordinateur (1280 px) et sur mobile (390 px) :
1. le bureau en entier ;
2. le gros plan de « Ton niveau » ;
3. la page d'un parcours ;
4. le Carnet ;
5. l'écran d'enjeu de la mission ;
6. la demande, avec les cartes ;
7. la relecture au stylo rouge ;
8. le verdict.

Tu ne peux pas lancer de navigateur. Appuie-toi sur ces images et sur le code.

## Ce que je te demande

### 1 · Audit visuel, écran par écran

Pour chaque écran, donne :
- ce qui marche, à garder ;
- ce qui fait « vieux », « pas propre » ou « pas moderne », et pourquoi : hiérarchie, densité, alignements, rythme vertical, couleurs, contrastes, tailles, ombres, rayons, icônes, cohérence entre écrans ;
- des **propositions concrètes et classées** : impact fort ou faible, effort faible ou fort.

Termine par une liste des **10 améliorations prioritaires** pour toute l'app.

### 2 · « Ton niveau » : trois directions modernes, maquettées

Propose **3 directions visuelles vraiment différentes**, dans l'esprit d'une app grand public de 2026 bien finie. Pense aux codes visuels de Duolingo, Apple Fitness, Strava, Linear ou Headspace, adaptés au ton pro et chaleureux d'Émile. Les noms de ces apps ne doivent pas apparaître dans l'app, et il ne faut pas copier leur identité.

Chaque direction doit montrer :
- le niveau actuel, son nom et sa phrase ;
- les 5 niveaux d'un coup d'œil, sans 15 jalons en ligne ;
- les 3 crans du niveau en cours ;
- l'XP actuelle, et l'XP manquante pour le prochain cran ;
- une micro-animation à l'arrivée et lors d'un gain d'XP, coupée en `prefers-reduced-motion`.

Pour chacune :
- un nom ;
- l'intention en 2 lignes ;
- le rendu sur mobile ;
- les risques.

**Maquette-les toutes les trois** dans un seul fichier autonome : `prototypes/atelier/maquettes-niveau.html`. Mets-les côte à côte ou les unes sous les autres, chacune présentée dans deux états : « Découverte I, 0 XP » et « Pratique II, 130 XP, plus que 40 XP ». Utilise les polices et les tokens de l'app (`palette.css`). Le rendu doit fonctionner à 390 px et à 1280 px. Claude fera les captures et les montrera au fondateur.

Dis laquelle tu recommandes, et pourquoi.

**Ne modifie pas encore `app.js` ni le CSS de l'app.** Le fondateur choisira d'abord la direction.

### 3 · En annexe : deux ou trois visions audacieuses de la page principale

Le fondateur ajoute, mot pour mot :

> « Laisse-le proposer deux, trois visuels très très différents, avec une grosse vision, une modulation de la page principale différente, en gardant l'ADN, mais des trucs beaucoup plus visuels, beaucoup plus originaux, qu'on a moins l'habitude de voir, qui impressionnent. »

Il les verra en annexe, puis il décidera : soit on laisse tomber, soit on pousse l'une d'elles.

- Il faut **2 ou 3 concepts de bureau (page principale) radicalement différents** de l'actuel et entre eux. Pas de variations de la même grille de cartes. Une vraie idée de mise en scène, à titre d'exemples :
  - un bureau vu de dessus, où les objets sont les sections ;
  - une carte ou un territoire qu'on explore ;
  - une planche éditoriale façon magazine ;
  - un espace en profondeur avec parallaxe ;
  - une frise vivante ;
  - un carnet géant.

  Trouve tes propres idées, si possible plus surprenantes.
- **On garde l'ADN** : encre bleue, ocre doré, Literata et Figtree, ton chaleureux et pro, illustrations au trait.
- **On garde le contenu** : la prochaine mission (« Je veux progresser »), ton niveau en XP avec les 5 niveaux, la semaine, la carte des 16 parcours, les tampons, le Carnet. On garde aussi les règles : une seule page fluide, tout visible sans cliquer, ça bouge, mais sobrement.
- Ça doit **impressionner** dès la première seconde, sans devenir un gadget, et rester utilisable sur mobile.
- **Maquette chacun** dans un fichier autonome `prototypes/atelier/maquettes-bureau.html`, avec un onglet ou une section par concept. Utilise les données fictives d'un utilisateur au niveau Pratique II (130 XP), avec 3 missions faites. Le rendu doit tenir à 1280 px et à 390 px, et les animations doivent être coupées en `prefers-reduced-motion`.
- Pour chaque concept, donne : un nom, l'idée en 2 lignes, ce qui impressionne, les risques (lisibilité, performance, accessibilité, coût de développement) et une note d'effort.

## Livraison

Rédige `collab/livraisons/030-audit-visuel-ton-niveau.md`, qui contient l'audit, le top 10 des améliorations, les 3 directions et ta recommandation, et les concepts de bureau en annexe. Ajoute `prototypes/atelier/maquettes-niveau.html` et `prototypes/atelier/maquettes-bureau.html`.
