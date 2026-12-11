# Livraison 012 — Mascotte Émile, tour 2

Ouvrir [Les visages d’Émile](../../prototypes/identite/mascotte-v2.html) dans un navigateur. Cette planche reprend le format comparatif de `mascotte.html` et les codes de `fusion.html` (fond crème, fiches sable, titre en Newsreader, texte en DM Sans et tampon « É »). Les illustrations sont dessinées en SVG dans le fichier HTML. Les volumes viennent des aplats de terre cuite et de leurs nuances, avec une touche ocre pour les détails d’atelier.

| Piste | Idée | Dose proposée |
| --- | --- | --- |
| **Le carnet d’atelier** | Une fiche reliée prend vie, avec une étiquette expressive, un ruban et un crayon dans le dos. | Premier accueil, conseil qui débloque un exercice, premier tampon et boîte à outils vide. |
| **Le tablier** | Une figure humaine stylisée au visage ouvert, vêtue pour le travail d’atelier. | Premier accueil et exercices où Émile montre un geste. |
| **La lampe de bureau** | Un abat-jour sur pied articulé évoque le détail qu’on éclaire avant de décider. | Notes de vérification et étapes de relecture. |
| **Le pli vivant** | Une chute de toile se redresse en croisant ses pans. | Reprise après un essai raté et jalon important. |

Chaque piste montre un portrait, des avatars à 32 et 48 px et six expressions (accueil, réflexion, bravo, attention ici, encouragement après un échec et fête du tampon). Les quatre mises en situation utilisent les mêmes textes pour comparer les personnages en note de marge, sur l’accueil « Bonjour, Sacha ! », à l’obtention d’un tampon et dans la boîte à outils vide.

## Recommandation

Retenir **le carnet d’atelier**. La reliure, les pages et le crayon renvoient aux fiches de pratique qu’on garde sous la main. Le visage tient dans une étiquette claire qui garde son contraste à 48 px. Émile peut ainsi signer un conseil en marge et accompagner les premières étapes. À la réussite, le carnet accompagne le tampon « É », qui reste le signe principal.

## Vérifications

Le JavaScript a été exécuté avec un DOM simulé. Les 56 SVG générés, les liens internes, les 24 expressions, les 16 mises en situation et les dimensions déclarées des huit avatars ont été contrôlés. Les quatre portraits et les huit avatars ont été inspectés après rendu SVG aux tailles prévues pour les avatars.

À 390 px, les règles CSS placent le portrait, le tableau d’expressions et les scènes sur une colonne, avec une navigation sur deux colonnes. La mesure du débordement en navigateur reste à confirmer. Chromium a été bloqué par le bac à sable et la demande d’exécution hors bac à sable a échoué.
