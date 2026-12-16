# Brief 029 · Le tableau de bord sur une seule page

Branche : `chatgpt/021-integration` (worktree `/home/user/wt-021`). Ne committe pas, Claude teste et committe.
Pas de données personnelles, clés ni secrets.

À relire : `/home/user/site/docs/consignes-permanentes.md`, en particulier les nouvelles sections 4 et 4 bis du 16/12.

## Retour du fondateur sur la version 028

> « Je veux quelque chose de beaucoup plus fluide, beaucoup plus one page. J'aime pas la fonction J'ai une tâche à faire, on l'enlève. Tout en haut, j'aime bien le Je veux progresser, c'est bien de pouvoir cliquer, mais je veux un one page assez classique, pas de petites sections à venir cliquer. Le niveau, c'était mieux avant : remets comme avant. J'aime bien le côté points, mais mets plutôt de l'XP. Je préférais les phrases d'avant, et là ça fait trop d'étapes, pas assez visuel. Réunir par niveau, et après un moyen de voir les sous-niveaux. Un truc très différent. Les 16 parcours : je préférais la présentation avec la petite infographie, le petit dessin comme avant, et que ça s'imbrique dans un seul gros visuel qui soit vraiment le tableau de bord global, où on voit tout et où on n'a pas besoin de cliquer. »

Pour retrouver « avant », regarde `git show 2280b14:prototypes/atelier/app.js` :
- `levelSubtitles` donne les phrases des 5 niveaux ;
- `level-ladder` est l'échelle à 5 barreaux ;
- `trackEmblems` et `emblem()` sont les petits dessins au trait ;
- `track-grid` est la grille des parcours.

## La page, de haut en bas, en un seul défilement

On supprime les trois portes et la recherche « Je dois… ». Supprime aussi leur code et leur CSS.

1. **Je veux progresser** : le bandeau bleu nuit actuel avec l'illustration du bureau. On y trouve la prochaine mission, « Tu repars avec… » et le bouton ocre. C'est le seul gros appel à cliquer de la page.

2. **Ton niveau + Ta semaine**, côte à côte comme avant (empilés sur mobile).
   - **Ton niveau reprend la présentation d'avant** : le badge du niveau, sa phrase d'origine (`levelSubtitles`) et les **5 niveaux** seulement. Jamais 15 jalons en ligne.
   - Les sous-niveaux se voient **dans le niveau en cours seulement** : 3 crans (I, II, III). Le cran atteint est plein, le cran en cours se remplit. En dessous, une barre d'XP : « 40 XP · plus que 30 XP pour Pratique II ».
   - Le fondateur veut **« un truc très différent », plus visuel**. Propose une métaphore forte et sobre, dessinée en SVG au trait, dans le style des emblèmes. Par exemple :
     - un escalier de 5 marches, avec un personnage ou un crayon posé sur la marche actuelle ;
     - une montagne à 5 camps.

     Les 3 crans se lisent sur la marche ou le camp actuel. Les niveaux suivants sont en filigrane, avec leur nom. Au survol d'un niveau, sa phrase s'affiche (bonus, rien n'en dépend).
   - Données : `dashboard.palier`, avec `xp`, `xpFloor`, `xpNext`, `levelIndex`, `echelon`, `next.missingXp` et `paliers[]` (champ `xp`). On écrit « XP », jamais « points ».

3. **La carte des parcours : UN seul grand visuel**, qui est le cœur du tableau de bord.
   - Les 16 parcours (`EMILE_PARCOURS`) tiennent dans un **seul panneau illustré**. Pense à une carte, un plan ou une planche d'infographie, pas à une grille de cartes séparées.
   - Le panneau est découpé en **3 zones**, une par `famille` : « Au quotidien », « Pour aller plus loin », « Pour changer sa façon de travailler ». Un fil, un chemin ou une ligne pointillée les relie, pour qu'on lise une progression.
   - Chaque parcours est une **station** qui montre directement, sans clic ni survol :
     - un **petit dessin au trait** de 40 à 48 px, dans la couleur du parcours. Il faut dessiner 16 emblèmes dans le style de `trackEmblems` (viewBox 32, traits simples), et en réutiliser quand c'est pertinent ;
     - le nom ;
     - l'accroche ;
     - un anneau ou une jauge de progression (missions faites / total) ;
     - ★ si le parcours contient des premiers pas.
   - Tout est lisible d'un coup d'œil. **Supprime le dépliage au survol** de la v028.
   - Le survol fait seulement réagir la station (couleur, légère élévation, petit mouvement du dessin), sans jamais souligner.
   - Cliquer sur une station ouvre la page du parcours, qui existe déjà. Mais rien d'essentiel ne doit dépendre de ce clic.
   - Sur mobile, le chemin devient vertical et les stations s'empilent dans le même panneau. Pas de défilement horizontal.
   - L'objectif, les « tu sauras » et « pour qui » restent sur la page du parcours, en tête. Ne les affiche pas sur la carte.

4. **Tes tampons de mission**, la bande défilante actuelle.

5. **Le Carnet**, l'encart actuel avec « Feuilleter → ».

6. **Le conseil du jour.**

## Ce qui ne change pas

La page d'un parcours (chemin de nœuds), le Carnet en cahier, les cartes de compétence, la mission compte rendu v2 et `#mission-quit` restent tels quels. Ne casse pas leurs entrées.

## Dynamisme

- Révélation au défilement.
- La barre d'XP se remplit à l'arrivée.
- Les stations apparaissent en cascade le long du chemin.
- Un petit mouvement sur le dessin du niveau, par exemple le personnage qui saute d'un cran quand on gagne de l'XP.
- `prefers-reduced-motion` est respecté, pas de débordement à 390 px, contraste AA.

## Lot 2 · La mission compte rendu doit devenir visuelle

Retour du fondateur, à l'instant :

> « Au niveau de la mission, fais un truc un peu plus visuel. Ça rend très fade, très ligne de code, ligne à lire. Ça fait très scolaire comme taf, c'est pas assez visuel. »

On garde le contenu et les règles (`EMILE_CR2`, déroulé en 4 écrans). On change l'**habillage** : on doit avoir l'impression de manipuler des objets de bureau, pas de lire des lignes de texte.

- **Les notes** deviennent une page de carnet photographiée ou un bloc-notes, posé légèrement de travers.
  - Écriture manuscrite pour le texte (une Google Font manuscrite sobre, avec repli). Chaque point est numéroté au feutre.
  - La ligne `[INTERNE]` est surlignée au fluo, avec un petit post-it « interne ».
  - Sur mobile, le bloc se replie en vignette qu'on touche pour l'agrandir.
- **Les 8 consignes** deviennent de vraies **cartes à jouer**, posées en éventail ou en main.
  - Chaque carte porte une petite icône au trait (bouclier, ciseaux, colonnes, guillemets, soleil, chrono, cravate…), le texte court et un dos coloré.
  - On choisit une carte : elle **vole** dans l'emplacement « Ta demande », qui ressemble à la zone de saisie d'un assistant IA.
  - Il y a 4 emplacements visibles, vides en pointillés. Une carte de trop fait trembler la main.
- **Le compte rendu** devient un **vrai mail** ou un document dans un cadre de messagerie.
  - On y voit « À : Claire Ferrand, Marc Pujol » et « Objet : Compte rendu copil du 14 janvier », puis trois blocs : Décidé, À trancher, Actions.
  - Pendant que l'IA écrit, un curseur et un « Claude rédige… » s'animent. Les lignes s'écrivent une par une, comme une machine à écrire rapide (coupé en mouvement réduit).
  - Au-dessus du mail, deux voyants : « Structuré » et « Rien d'oublié ». Ils s'allument quand c'est le cas.
- **La relecture** se fait au **stylo rouge**.
  - « Je ne signe pas » devient un geste. On touche une ligne : elle est barrée d'un trait rouge dessiné, puis la correction (`fix`) apparaît dessous, à la main.
  - Toucher à nouveau annule.
  - Le bouton « Envoyer à la cliente » est un vrai bouton d'envoi de mail. Le mail part avec une animation d'avion en papier ou d'enveloppe.
- **La réponse de la cliente** arrive comme une notification, puis comme un fil de messagerie : avatar à initiales, nom, heure, bulle. Elle s'accompagne d'un petit son visuel, une pastille rouge « 1 ».
- **Le verdict** est un tableau très visuel, sans paragraphe :
  - en cas de réussite, un grand tampon « Envoyé sans surprise » qui s'écrase ;
  - sinon, 3 pastilles chiffrées (erreurs laissées, oublis, fausses alertes) ;
  - les pièges choisis réapparaissent en cartes retournées, avec leur leçon en une ligne au dos.
- **La version experte** s'affiche en mail « corrigé », avec des surlignages verts sur ce qui a changé.
- **Moins de texte à lire partout.** Une consigne d'écran tient en une ligne. Le reste passe par le visuel.

Tout cela reste accessible : boutons réels, focus visible, `aria-pressed` sur les cartes et les lignes barrées, alternatives textuelles.

## Livraison

Rédige `collab/livraisons/029-tableau-de-bord-one-page.md`. Indique ce que tu as fait, la métaphore choisie pour le niveau et pourquoi, la liste des 16 emblèmes, les fichiers touchés et ce que tu as fait sur la mission.
