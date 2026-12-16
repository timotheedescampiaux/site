# Brief 034 · Intégrer « Sous-main » comme page principale et refaire la carte des parcours

Branche `chatgpt/021-integration`. Ne committe pas. Pas de données personnelles, clés ni secrets.
À lire : `/home/user/site/docs/consignes-permanentes.md`.

## Décision du fondateur

> « Je pars sur l'option Sous-main. Par contre, j'aime pas la partie carnet des missions. Tout le reste, c'est très bien, mais cette partie, j'aime bien l'idée, mais pas le visuel. On va la refaire. »

La « partie carnet des missions », c'est **la carte dépliée des parcours** de `maquettes-bureau-v2.html` (onglet Sous-main). Sur la capture Chromium à 1280 px :
- le papier est gris-bleu délavé et semi-transparent, avec des icônes et des textes pâles, presque illisibles ;
- les familles sont répétées : « Au quotidien » et « Pour aller plus loin » apparaissent deux fois, « Pour changer sa façon de travailler » aussi ;
- les stations sont orphelines (une seule par rangée) et l'ensemble ressemble à un document fantôme.

## 1 · Intégrer Sous-main dans l'app

Remplace le bureau actuel de `app.js` (`showDashboard`) par la composition Sous-main, **avec les vraies données du moteur**.

- **Ce qu'on garde :** la grande table d'encre bleue ; la feuille de mission scotchée avec un trombone (« Je veux progresser ») ; l'illustration café, carnet, loupe et crayon, avec l'avion de papier qui s'envole à l'arrivée ; la fiche « Ton niveau » en ligne claire, qui reprend le composant actuel ; le post-it jaune « Ta semaine » ; les tampons ; le Carnet en cahier relié ; le conseil du jour.
- **Ce qu'on conserve aussi :** `revealOnScroll`, la révision quand le moteur la propose, `#mission-quit`, et toutes les entrées existantes (missions, parcours, Carnet, cartes de compétence).
- **Ce qu'on supprime :** l'ancien bureau, devenu inutile, et son CSS.

## 2 · Refaire la carte des parcours (le cœur du tableau de bord)

L'idée qu'on garde : **une carte ou un plan papier posé sur le bureau**, qui montre les 16 parcours d'un coup d'œil, sans clic.

Le nouveau visuel doit être **net, lumineux et vivant** :
- **Le papier.** Crème ou blanc, 100 % opaque, avec un léger relief de pli au plus, jamais un voile grisé. Les plis ne doivent pas assombrir le contenu.
- **La structure.** Exactement **3 familles, chacune une seule fois** (`EMILE_PARCOURS[].famille`), et 16 stations réparties proprement :
  - sur ordinateur, une colonne ou une bande par famille, de 5, 6 et 5 stations, sans orphelines ;
  - sur mobile, les familles s'empilent.
- **Les stations.** Chacune affiche, en pleine couleur de son parcours : l'emblème au trait (repris de la v029), le nom, l'accroche, la progression faite / total, et ★ pour les premiers pas.
  - Les parcours entamés se repèrent immédiatement : pastille ou emblème plein, jauge colorée.
  - Les parcours non entamés restent lisibles, avec un contraste AA. On n'utilise ni gris ni opacité pour les signaler.
- **Un chemin pointillé** relie les familles comme un itinéraire. Un petit repère « Tu es ici » est posé sur le parcours de la prochaine mission.
- **Le dynamisme.** La carte se déplie à l'arrivée dans le champ (une seule fois, sobrement), puis les stations apparaissent en cascade. Au survol, couleur, élévation et petit mouvement de l'emblème, sans soulignement. `prefers-reduced-motion` respecté.
- **Les interactions.** Un clic sur une station ouvre la page du parcours, mais rien d'essentiel n'en dépend.

## 3 · Qualité

- Pas de débordement à 390 px. Contraste AA partout, y compris le texte sur le post-it et sur la table bleue.
- Garde le niveau en ligne claire et les correctifs de l'audit déjà intégrés (031).
- Données réelles : nouvel utilisateur à 0 XP, ou profil de démonstration.

## Livraison

`collab/livraisons/034-sous-main-integration.md`. Claude fera les tests dans Chromium.
