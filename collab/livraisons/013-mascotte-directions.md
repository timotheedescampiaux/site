# Livraison 013 — Quatre directions pour Émile

Ouvrir [Deux figures, quatre styles](../../prototypes/identite/mascotte-v3.html) dans un navigateur. La planche reprend le carnet relié et le tablier de la version 012. La figure au tablier a une coupe courte, des traits sobres et une silhouette de travail aux épaules droites, avec une poche à crayon. Les expressions reposent sur les sourcils, le regard, l’inclinaison et la ligne de bouche.

Le bleu d’encre `#23466B` domine, avec des nuances bleues créées pour cette planche, le papier crème et les sables de la palette v2, et des touches de terre cuite sur les accessoires et le décalage d’impression. Les illustrations sont en SVG dans un seul fichier HTML avec CSS et JavaScript vanilla. Le fichier utilise Newsreader et DM Sans via Google Fonts, avec des polices de repli.

| Direction | Ce qu’elle raconte | Coût de déclinaison estimé |
| --- | --- | --- |
| Gravure éditoriale | Les hachures et filets d’encre rappellent une illustration de manuel. | Élevé, avec des tailles et postures à redessiner. |
| Géométrie moderne | Les aplats et formes modulaires évoquent un outil de travail. | Faible, avec des formes réutilisables entre poses et tailles. |
| Risographie | Le grain, la trame et le calage décalé évoquent une édition d’atelier en deux encres. | Moyen, avec la densité et le décalage à régler selon le format. |
| Papier découpé | Les arêtes et ombres portées évoquent le travail de composition à la main. | Élevé, avec des calques et ombres à recomposer pour chaque pose. |

Chaque direction présente les deux portraits en grand. Chaque personnage a quatre expressions (accueil, réflexion, bravo et attention ici), une mise en situation dans le bloc « Bonjour, Sacha ! » du tableau de bord et un avatar de 48 × 48 px.

## Recommandation

Retenir **le carnet géométrique** pour l’interface. Son dos relié et son étiquette se lisent à 48 px, sa silhouette renvoie aux fiches de pratique et ses aplats facilitent les déclinaisons. La gravure convient aux illustrations éditoriales de plus grand format, où ses hachures restent visibles.

## Vérifications

Le JavaScript a été exécuté avec un DOM simulé. Les 56 SVG, les ancres et les références aux filtres et motifs ont été contrôlés. Les huit portraits et les huit avatars ont été examinés après rendu SVG, avec les avatars à 48 px.

À 390 px, la grille passe sur une colonne et le contenu dispose de 358 px de largeur. Les vignettes rétrécissent avec leurs colonnes et la navigation revient à la ligne. La mesure du débordement en navigateur reste à confirmer. Le bac à sable a bloqué Chromium et la demande d’exécution hors bac à sable a échoué.
