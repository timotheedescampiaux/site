# Livraison 008 — Trois directions pour le tableau de bord d’Émile

Ouvrir `prototypes/atelier/index.html`. Le sélecteur en bas de page permet de comparer les trois directions. Les paramètres `?dash=a`, `?dash=b` et `?dash=c` ouvrent directement chaque variante. Le bureau s’affiche par défaut. La direction choisie est conservée au retour d’un parcours ou d’une mission.

## Les trois directions

- **A — Le bureau d’Émile.** Le salut manuscrit adressé à Camille accompagne une vue de dessus en SVG avec un compte rendu annoté, un crayon, une tasse et des fiches. La semaine se lit sur une carte à trois cases. Dans la démo, deux tampons terre cuite se posent et leur coche se dessine. Les outils sont suspendus à un panneau perforé.
- **B — Le carnet de route.** Huit étapes illustrées relient les parcours par un sentier en pointillés. Un trait terre cuite autour de chaque emblème indique l’avancement du parcours. Le sentier serpente sur deux rangées sur ordinateur et se lit verticalement sur mobile. Le salut et le conseil d’Émile sont scotchés sur la page.
- **C — Le panneau d’atelier.** Un fond de liège accueille les fiches épinglées et les anneaux de progression au trait. Chaque parcours offre un tampon rond dès le premier module terminé. Les tampons gagnés sont terre cuite. Ceux à gagner sont taupe grisé et portent un libellé.

Dans chaque version, Émile appelle la personne Camille et adapte son message au compteur hebdomadaire, au premier outil remonté par le moteur et à la mission suivante. Le conseil change avec la date locale et alterne entre trois parcours hors vérification. Les données de pratique viennent de `getDashboard()` et `getProgramme()`. Le compteur hebdomadaire reflète la valeur fournie par le moteur au retour de mission. Les animations se désactivent avec `prefers-reduced-motion`.

## Recommandation

Garder **A — Le bureau d’Émile** par défaut. Les objets et les annotations installent l’ambiance de l’atelier, et la semaine se lit d’un coup d’œil avec trois cases. Le bouton de reprise reste proche du salut. B se prête à l’exploration du programme. C donne davantage de place aux réussites à collectionner.

## Vérifications

- La simulation DOM a couvert les trois directions, le repli par défaut, le changement de variante, l’ouverture d’un parcours, les étapes de la mission et le retour au tableau de bord. Elle confirme le maintien de la variante, le passage de 4 à 5 modules terminés sur 63 et de 2 à 3 outils, ainsi que la mise à jour du message d’Émile.
- La syntaxe JavaScript et `git diff --check` passent. Chromium a été bloqué au démarrage par le bac à sable et la demande d’exécution hors bac à sable a été rejetée. Le rendu réel à 390 et 1280 px, les dimensions tactiles et les animations restent à confirmer en navigateur.
