# 032 · Trois bureaux pour Émile

[Ouvrir les trois maquettes](../../prototypes/atelier/maquettes-bureau-v2.html). Les onglets se parcourent aussi avec les flèches gauche et droite. Chaque vue part de Pratique II, 130 XP et trois missions terminées sur 193. Survole un parcours ou touche son emblème pour lire un exemple.

## Sous-main · Effort 3/5

La feuille de mission, la note de la semaine et la carte pliée reposent sur une grande table d’encre.  
Sur téléphone, le pli de la carte sépare deux colonnes de parcours. La collection et le Carnet restent sur la table.

**Ce qui impressionne.** L’avion passe au-dessus du café tandis que la loupe se pose sur le carnet. En descendant, on retrouve la même échelle de dessin dans les objets qu’on peut utiliser, jusqu’à l’élastique du Carnet.

**Risque.** Les rotations et les ombres peuvent fatiguer à la lecture. La carte et la ligne de niveau se redressent sur petit écran.

## Rose des vents · Effort 5/5

Les seize parcours forment un cadran autour de la mission. On lit les progrès dans le sens des aiguilles d’une montre, en partant de midi.  
À 390 px, le cercle s’ouvre en deux rangées décalées de part et d’autre d’un axe pointillé.

**Ce qui impressionne.** Dès l’arrivée, on voit le rapport entre une tâche de six minutes et toute l’étendue du programme. L’avion semble quitter le centre du cadran.

**Risque.** Les titres longs et le zoom demandent un contrôle précis des distances entre les emblèmes. La forme dépend du nombre de parcours. Sur mobile, le niveau arrive après les seize parcours.

## Travelling · Effort 3/5

À gauche, la mission et le bureau restent en place. À droite, les parcours défilent le long d’un fil ocre, avec une phrase pour chacun.  
Sur téléphone, le bureau occupe le haut de l’écran puis laisse toute la largeur au fil des parcours.

**Ce qui impressionne.** On peut explorer jusqu’au dernier parcours en gardant le bouton « Commencer » sous les yeux sur ordinateur. Le léger pivot du dessin accompagne le mouvement de lecture.

**Risque.** Le défilement est le plus long des trois. Sur un écran peu haut, le bureau peut sortir partiellement du cadre.

## Contrôles

Les données et les tracés sont intégrés au HTML. Les boutons ouvrent des exemples locaux sans enregistrer de progression. La page utilise la palette du dossier et demande Literata et Figtree à Google Fonts, avec repli hors ligne.

Un test Node avec un DOM simulé a contrôlé les trois rendus HTML, les compteurs, les cinq niveaux, les seize progressions et le changement d’onglet par les flèches. Le lancement de Chromium a été bloqué. Restent à vérifier en navigateur le cadran à 1 280 px, les trois vues à 390 px, le focus et la réduction des mouvements.

## Recommandation

Je retiens **Sous-main**. C’est le seul où le café, la feuille de mission et les outils appartiennent à la même scène du début à la fin. Je garderais la carte dépliée bien droite sur mobile et je testerais en priorité si l’on repère les deux parcours entamés dès qu’elle entre dans le champ.
