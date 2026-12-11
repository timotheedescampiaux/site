# Livraison 022 · Le carnet d’Émile

La [planche v5](../../prototypes/identite/mascotte-v5.html) présente le carnet seul, trois réglages du crayon, les quatre expressions validées et deux mises en situation pour l’atelier.

## Réglage recommandé

**Pointe en bas, au ras de l’élastique.** La pointe taillée reste visible près de la tranche. L’élastique passe devant le crayon sur la longueur de la couverture. Le crayon mesure 84 unités, soit environ 92 % de la hauteur du carnet, et suit l’axe du dos dans les quatre poses.

La planche compare ce réglage à un crayon retourné, pointe en haut, puis à un crayon placé légèrement plus à gauche et plus bas. Le premier réglage est repris dans les quatre expressions, le bandeau de tableau de bord et l’avatar de 48 × 48 px.

Les tracés des visages et leurs inclinaisons viennent de la v4. L’ocre doré `#A9772A` colore le marque-page, les extrémités du crayon et les hachures des joues. La planche charge Newsreader et DM Sans via Google Fonts.

## SVG prêts à intégrer

| Fichier | Usage |
| --- | --- |
| [accueil.svg](../../prototypes/identite/emile/accueil.svg) | Accueil |
| [reflexion.svg](../../prototypes/identite/emile/reflexion.svg) | Réflexion |
| [bravo.svg](../../prototypes/identite/emile/bravo.svg) | Bravo |
| [attention.svg](../../prototypes/identite/emile/attention.svg) | Attention ici |
| [avatar.svg](../../prototypes/identite/emile/avatar.svg) | Avatar 48 × 48 px et illustration compacte du bandeau |

Les fichiers SVG sont autonomes, sur fond transparent. L’avatar reprend le cadrage serré et la simplification des traits de la v4.

## Vérifications

Les cinq SVG et les deux variantes intégrées à la planche ont été validés en XML et rendus avec librsvg. Le rendu de l’avatar a été vérifié à 48 × 48 px. Les références d’images locales ont été contrôlées.

À 390 px, la grille prévoit 358 px de largeur utile, trois réglages côte à côte et deux expressions par rangée. La mesure du débordement et du chargement effectif des polices dans Chromium reste à confirmer. Le bac à sable a bloqué son lancement et la demande d’exécution hors bac à sable a échoué.
