# Brief 033 · Deux pages principales « carnet » qui font dire « waouh »

Pas de commit. Pas de données personnelles, clés ni secrets. Ne touche ni à `app.js` ni au CSS de l'app : un autre agent y travaille. Le seul fichier à produire est `prototypes/atelier/maquettes-bureau-carnet.html`, autonome (il peut charger `palette.css`), accompagné de sa livraison.

## Demande du fondateur, mot pour mot

> « J'aimais bien l'idée du carnet. Donc fais-moi deux autres propositions dans cet esprit-là. Et vraiment insiste sur le fait que je veux un truc où je me dis waouh, et quand j'arrive sur le site, je me dis : j'ai jamais vu ça. »

Il a aussi dit qu'il :
- tenait à **l'illustration du bureau** (café, carnet, loupe, crayon, `#desk-scene` dans `index.html`) ;
- aimait **l'avion de papier qui s'envole** ;
- voulait une **configuration globale disruptive**, pas un tableau de bord classique.

Il a déjà vu, sans être convaincu :
- « La une », un bureau façon journal ;
- « En vol », un ciel bleu avec un avion, puis une page classique.

Ce qui lui plaît dans l'existant :
- le Carnet en cahier qu'on feuillette (onglets, double page) ;
- l'option C de `maquettes-niveau.html` (les intercalaires) ;
- la mission avec son bloc-notes manuscrit et son stylo rouge.

## Ce que je te demande

**Deux concepts où la page principale tout entière EST un carnet.** Ce n'est pas une page avec un carnet dedans : c'est l'objet lui-même, vivant, qui s'ouvre et se feuillette. Les deux concepts doivent être très différents l'un de l'autre.

Quelques directions possibles, à dépasser :
- Le carnet est posé sur le bureau illustré (le café fume à côté). À l'arrivée, il **s'ouvre** : la couverture pivote en 3D, la page de garde affiche le prénom. Les intercalaires colorés des 16 parcours dépassent de la tranche. Le défilement **tourne les pages** : prochaine mission, niveau, parcours, Carnet d'outils.
- Le carnet de croquis d'un explorateur : les parcours sont une carte dessinée à la main sur une double page. Les notes, les tampons et les post-it sont collés dans les marges. La prochaine mission est une page cornée. Le crayon dessine en direct ta progression.
- Un carnet géant qui se **déplie en accordéon** (leporello) horizontalement au défilement.
- Un carnet dont les pages s'animent en **pop-up** : les éléments se dressent en relief quand la page s'ouvre.

Trouve mieux si tu peux.

**Exigences.**
- **L'effet « waouh » dès la première seconde**, sur ordinateur ET sur mobile. Sur mobile, ce n'est pas une version dégradée : on peut y tourner les pages au doigt, par exemple.
- **Garde l'illustration du bureau** (café, loupe, crayon) dans les deux concepts, et un clin d'œil à l'avion de papier qui s'envole.
- **ADN** : encre bleue `#23466B`, ocre doré, Literata, Figtree et Kalam pour le manuscrit, traits fins, papier crème. Le ton est chaleureux et pro, jamais enfantin.
- **Contenu complet** :
  - la prochaine mission et son bouton ;
  - le niveau en « ligne claire » (5 niveaux, crans, XP), retenu par le fondateur ;
  - la semaine ;
  - les 16 parcours avec leurs emblèmes et leur progression ;
  - les tampons ;
  - le Carnet d'outils.
- **On doit pouvoir tout voir sans chercher.** Si le concept cache du contenu derrière des pages, un sommaire ou des intercalaires toujours visibles doivent permettre d'y accéder en un geste.
- **Performance** : transformations CSS 3D et SVG, pas de bibliothèque lourde ni d'animation continue coûteuse. `prefers-reduced-motion` donne une version statique lisible. Le clavier doit fonctionner, avec ← → pour les pages.
- **Données fictives** : Pratique II, 130 XP, 3 missions faites.

**Livrable.**
- `maquettes-bureau-carnet.html`, avec un onglet par concept.
- `collab/livraisons/033-bureau-carnet.md` : pour chaque concept, son nom, l'idée en 2 lignes, le moment « waouh », ses risques et une note d'effort sur 5. Termine par ta recommandation.

Sois audacieux : mieux vaut un « non » franc qu'un « bof ».
