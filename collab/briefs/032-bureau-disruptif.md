# Brief 032 · Page principale : trois configurations vraiment disruptives (maquettes)

Pas de commit. Pas de données personnelles, clés ni secrets. Ne touche ni à `app.js` ni au CSS de l'app. Le travail se fait **uniquement** dans le fichier `prototypes/atelier/maquettes-bureau-v2.html`, qui doit être autonome. Tu peux charger `palette.css`.

## Retour du fondateur sur la v1 (`maquettes-bureau.html`)

> « J'aime la dynamique de l'avion qui s'envole et ce qui bouge, mais je voulais un truc encore plus disruptif, encore plus original. Et je voulais garder l'illustration avec le café, la loupe et tout, j'y étais attaché. Je voulais un truc plus disruptif dans le sens d'une configuration vraiment globale qui sorte de ce qu'on a l'habitude de voir, très différente et originale. »

Lecture de Claude : « La une » et « En vol » restaient deux pages verticales classiques, où seul le haut changeait. Le fondateur veut une **organisation de page entière** qui ne ressemble pas à un tableau de bord SaaS ni à une landing page, et qui impressionne.

## Ce que je te demande

**Trois concepts**, chacun avec une composition globale radicalement différente des deux autres et de l'existant.

Pistes, à dépasser :
- **Le bureau vu de dessus, en plein écran.** Toute la page est le bureau illustré (café, carnet, loupe, crayon, post-it). Chaque objet est une section vivante : la tasse affiche la semaine, le carnet le Carnet, la règle le niveau, la carte dépliée les parcours, la feuille posée la prochaine mission. On défile et la caméra glisse sur le bureau.
- **Une scène en profondeur.** Des plans successifs défilent comme un travelling : la mission au premier plan, le niveau en ligne d'horizon, les parcours comme un paysage. Le mouvement est lié au défilement, sans gadget continu.
- **Une composition éclatée ou asymétrique.** Une grille brisée façon affiche ou atlas, où la carte des parcours est l'élément géant central et les autres blocs gravitent autour.
- Ou toute autre idée plus surprenante.

**Contraintes.**
- **Garde l'illustration du bureau** : café, carnet, loupe, crayon, celle de `#desk-scene` dans `index.html`. Elle doit être au cœur d'au moins deux concepts, agrandie, enrichie et animée.
- **Garde la dynamique d'envol** qu'il a aimée : l'avion de papier ou quelque chose qui bouge à l'arrivée, sobrement.
- **ADN** : encre bleue `#23466B`, ocre doré, Literata et Figtree, illustrations au trait, ton chaleureux et pro.
- **Contenu complet**, visible sans cliquer :
  - la prochaine mission et son bouton ;
  - le niveau au format « ligne claire » (option A retenue, voir `maquettes-niveau.html`) ;
  - la semaine ;
  - les 16 parcours avec leurs emblèmes et leur progression ;
  - les tampons ;
  - le Carnet.
- **Mobile 390 px** sérieusement pensé : pas une version dégradée, mais une adaptation du concept.
- **Performance et accessibilité.** Pas d'animation continue lourde. `prefers-reduced-motion` respecté. Ordre de lecture logique au clavier.

**Livrable.**
- `maquettes-bureau-v2.html`, avec un onglet par concept et des données fictives : Pratique II, 130 XP, 3 missions faites.
- `collab/livraisons/032-bureau-disruptif.md` : pour chaque concept, son nom, l'idée en 2 lignes, ce qui impressionne, ses risques et une note d'effort sur 5. Termine par ta recommandation.

Sois ambitieux. Le fondateur préfère dire « non » à une idée folle plutôt que « bof » à une idée sage.
