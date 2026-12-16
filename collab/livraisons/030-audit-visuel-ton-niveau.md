# 030 · Émile — Où j’en suis, où je vais

**Je choisirais A, la ligne claire.** À 0 XP, on doit déjà voir qu’on est arrivé quelque part. Le cercle doré signale la place acquise, même quand la barre est entièrement vide. Et le fond blanc rend au grand bleu du bureau sa fonction première, attirer vers la mission.

[Comparer les six états](../../prototypes/atelier/maquettes-niveau.html) · [Explorer les deux bureaux](../../prototypes/atelier/maquettes-bureau.html)

## Lecture de la version 029

Les 16 captures Chromium sont la référence visuelle, à 390 et 1 280 px. J’ai croisé les consignes, l’identité et la refonte de décembre dans `/home/user/site` avec le code de `chatgpt/021-integration`. La copie du prototype dans le premier dossier est antérieure aux captures. Les décisions du 16 décembre priment sur l’ancienne proposition à dix niveaux. Aucun navigateur lancé. Une capture longue ne permet pas de juger le rythme réel des transitions.

Dans les tableaux, l’impact mesure le gain de compréhension ou de confort. L’effort est faible pour une retouche locale, fort quand la composition, les états ou les interactions changent.

### 01 · Bureau

Le duo titre Literata et illustration donne immédiatement un objet à produire. Le bouton ocre se trouve avant l’image sur téléphone, excellent ordre. Les trois familles et les pictogrammes au trait donnent une identité au catalogue.

Sur ordinateur, deux lourdes masses bleues se suivent à gauche et la semaine flotte à droite. Dans la rangée de six parcours, plusieurs étoiles tombent seules à la ligne. Sur téléphone, on atteint la carte vers 1 360 px. Deux lignes pointillées parallèles mangent la marge, puis un tampon et son nom se perdent dans le fondu latéral.

| Intervention | Impact | Effort |
|---|---|---|
| Regrouper durée et intention sur une ligne, remplacer « Tu repars avec… » par « À garder · Consigne de compte rendu ». Ramener la paire niveau et semaine à environ 260 px sur ordinateur. | Fort | Faible |
| Faire de la carte un seul dessin. Sur mobile, une seule ligne derrière les icônes, nom et compteur sur la même rangée quand ils tiennent, accroche dessous. Garder le détail au toucher, au focus et au survol. | Fort | Fort |
| Attacher l’étoile au dernier mot par une espace insécable. Ranger les huit tampons en deux colonnes mobiles, noms entiers. | Faible | Faible |

### 02 · Ton niveau et Ta semaine

Le ton des deux phrases est juste. Les deux coches de la semaine font comprendre le reste à faire avant de lire. Garder les cinq noms et cette économie de mots.

Le regard lit « Ton niveau », puis une petite pastille, puis cherche le même nom en bas à gauche. Il doit ensuite remonter cinq marches, redescendre aux chiffres romains et repartir à zéro sur un autre axe. Le crayon pointe le bord de la marche, sans valeur précise. Les cinq hauteurs différentes empêchent de comparer les noms. Le dessin ressemble à un graphique technique alors qu’il n’y a aucune hauteur à mesurer.

Le code explique le manque de netteté. Chaque marche étire son propre SVG de 17 px de haut. À 390 px, les libellés passent à 0,68 rem, soit environ 11 px. Les trois traits de 5 px et la barre de 9 px ont le même gris bleu. Le cran actif et la grande barre répètent la même fraction. À zéro, aucune des deux ne porte la couleur de progression. Le cartouche bleu et la petite ombre ajoutent encore un contour. À côté, la semaine laisse presque sa moitié inférieure vide.

| Intervention | Impact | Effort |
|---|---|---|
| Donner le premier rôle à « Découverte I » en 26–32 px. Mettre les cinq noms sur une ligne de lecture commune, puis isoler le cran et la distance. Un repère plein reste visible à zéro. | Fort | Fort |
| Afficher « Cran 1/3 » avec trois formes distinctes. Une seule jauge varie avec les XP. Garder les chiffres romains uniquement dans le nom complet du palier. | Fort | Faible |
| Aligner les deux cartes sur une marge interne commune de 24 px, 16 sur téléphone. Agrandir « 2 / 3 » et foncer le 3 de la case vide. Réserver les rotations aux tampons gagnés. | Fort | Faible |

### 03 · Parcours

Le pétrole identifie Réunions, le chemin donne un ordre et le verbe du bouton désigne une vraie tâche. Sur ordinateur, la moitié droite de l’aplat reste libre. Le retour blanc interrompt le récit et touche presque la phrase suivante. Sur téléphone, le bouton de départ fait deux lignes après près de 500 px d’introduction. Les trois premières fiches disent toutes « Bientôt ».

La capture laisse ensuite beaucoup de papier vide. La boucle des groupes dans `app.js`, ajoute les sections puis appelle `revealOnScroll(root)`. La règle `.reveal-ready` les rend transparentes avant intersection. C’est une explication probable du blanc, sans preuve que neuf missions manquent.

| Intervention | Impact | Effort |
|---|---|---|
| Regrouper les retours dans l’en-tête. Placer la mission jouable sous le compteur, avec un bouton « Commencer · 6 min ». À droite, les trois gestes appris. Sur mobile, gestes après le bouton. | Fort | Faible |
| Laisser tout le chemin opaque au repos. Animer le repère courant sur 6 px. Distinguer le jouable par un nœud plein et réduire les fiches futures à un titre et une durée, avec « Bientôt » en texte secondaire. | Fort | Fort |
| Réserver la place du descriptif au survol pour éviter que le nœud suivant descende sous le pointeur. | Faible | Faible |

### 04 · Carnet

Les onglets colorés, la tranche et l’ombre centrale font reconnaître un livre avant de lire. La recherche a une vraie place. Mais le grand É pâle occupe une demi-double-page sans aider à débloquer l’outil. À 390 px, les pages s’empilent et repoussent les flèches sous la capture. La consigne de survol y paraît importée du bureau.

| Intervention | Impact | Effort |
|---|---|---|
| Sur téléphone, montrer un feuillet à la fois, titre et pagination juste sous les onglets. Garder les flèches et proposer le balayage. Adapter la consigne au mode de saisie. | Fort | Fort |
| Sur ordinateur, disposer l’usage à gauche et la mission de déblocage à droite, avec un dessin du type d’outil. Conserver le filigrane en coin, alléger l’ombre de reliure. | Fort | Faible |

### 05 · Enjeu

L’image assure la continuité depuis le bureau. Les trois pictos mobiles rythment bien la lecture. Sur ordinateur, le dernier argument casse en huit lignes étroites, tout en gras. Une grande plage crème sépare l’explication du départ. Les quatre segments et leur double contour ne nomment aucune étape.

| Intervention | Impact | Effort |
|---|---|---|
| Reprendre les trois lignes mobiles sur ordinateur, pictos de 22 px et texte courant de 16 px. Mettre en gras seulement le risque. Rapprocher le départ du bloc sur les écrans courts en contenu. | Fort | Faible |
| Ajouter « 1 / 4 · L’enjeu » près des segments. Remplacer le double contour par une forme active plus longue. Garder un contour de focus distinct pour les contrôles. | Faible | Faible |

### 06 · Demande

La confrontation notes, consignes et résultat est la meilleure trouvaille de la mission. Les dos des cartes conservent la mémoire des emplacements. Sur ordinateur, papier incliné, perforations, surligneur, ombres épaisses, rayures et huit rotations réclament tous l’attention. Sur téléphone, près d’un écran sépare certaines cartes du premier effet visible. Les deux petits indicateurs semblent détachés du mail.

| Intervention | Impact | Effort |
|---|---|---|
| Au choix d’une carte, afficher sous la demande un court extrait de la ligne modifiée et un accès au résultat complet dans la page. Signaler aussi les suppressions. Associer les indicateurs au titre du brouillon. | Fort | Fort |
| Redresser les cartes au repos, ombre de 2 px, dos uni avec étoile. Garder le relief au choix et le manuscrit pour les notes. Aligner les trois hauts de colonnes. | Fort | Faible |

### 07 · Relecture

La correction manuscrite rouge sous la ligne barrée raconte exactement le geste. Garder l’enveloppe blanche et les séparateurs fins. Sur grand écran, la colonne de 720 px oblige à remonter vers les sources. Sur les deux captures, le bandeau fixe traverse le mail. Il s’agit de sa position dans la fenêtre lors de la capture, pas d’une preuve qu’une ligne reste inaccessible.

| Intervention | Impact | Effort |
|---|---|---|
| Dès 1 050 px, notes à gauche et mail à droite. Sur mobile, rappel de la note source près de la ligne en cours, avec possibilité de refermer le rappel. | Fort | Fort |
| Réserver la hauteur réelle du pied, zone sûre comprise, dans la marge de défilement des lignes ciblées. Après correction, vérifier que les deux versions restent visibles. Renommer l’action « Simuler l’envoi ». | Fort | Faible |

### 08 · Verdict

Les répliques donnent immédiatement du sens à la relecture. Le conseil bleu explique le lien avec la carte choisie. Le badge rouge affiche pourtant 1 pour trois messages, valeur littérale de `feedback()`. Les triangles isolés semblent détachés des compteurs. Le conseil passe derrière la barre sur la capture mobile, juste au moment où il devient utile.

| Intervention | Impact | Effort |
|---|---|---|
| Écrire « 3 réponses » à partir de la liste réelle, gérer zéro et le singulier. Supprimer le badge rouge redondant. | Fort | Faible |
| Placer le conseil avant les détails chiffrés. Faire de chaque couple nombre et libellé une seule cible avec chevron adjacent et état ouvert visible. Passer en lignes sur téléphone. | Fort | Fort |
| Remplacer « Recommencer » par « Ajuster ma demande » si les cartes sont conservées. Sinon garder le libellé actuel. | Faible | Faible |

### Les dix priorités, dans l’ordre

1. Remplacer l’escalier par la ligne claire, y compris à zéro XP.
2. Faire remonter la carte des parcours et simplifier son tracé mobile.
3. Mettre la mission jouable avant la série « Bientôt » et garantir un chemin visible.
4. Rapprocher l’effet d’une carte du geste qui la choisit sur téléphone.
5. Garder sources et corrections en regard, hors du pied fixe.
6. Corriger le décompte des réponses et rendre le conseil visible plus tôt.
7. Passer le Carnet mobile à un seul feuillet avec flèches visibles.
8. Rééquilibrer la semaine et le niveau par les chiffres et les marges.
9. Donner un nom aux étapes et reprendre le rythme mobile de l’enjeu sur ordinateur.
10. Harmoniser les surfaces. Rayon de 16 px pour les panneaux, 10 pour les objets manipulables, ombre réservée au papier soulevé. Survol coloré sans soulignement, focus visible et mouvement facultatif.

## Trois directions pour Ton niveau

La planche juxtapose les deux états sur ordinateur et les empile à 390 px. Le bouton de simulation ajoute 10 XP aux six exemples puis permet de revenir aux valeurs initiales. La préférence de mouvement réduit laisse les données changer instantanément.

**Convention de démonstration.** Le brief impose 130 XP et 40 XP restants. J’ai donc pris 100 à 170 XP pour ce cran fictif, soit 30/70 remplis. Dans `catalogue.js` et `engine.js`, Pratique II commence à 100 et III à 140. À 130, le produit afficherait 10 XP restants et 75 %. Les trois missions du bureau sont également une donnée de mise en scène indépendante. Aucun seuil modifié.

### A · La ligne claire — recommandée

Le nom et la phrase ouvrent la lecture. Cinq repères sur le même horizon situent le niveau, avec une bague d’or autour de la position actuelle.  
En dessous, trois perles indiquent le cran. La bande d’encre relie le total à l’effort restant.

**Mobile.** Une rangée de cinq noms, puis cran à gauche et XP à droite. La distance peut passer à la ligne. À l’arrivée la bande se déroule, au gain elle avance et le total grossit brièvement.

**Risque.** La ligne des noms est serrée en très gros caractères. Tester le zoom à 200 % et passer à une liste verticale si les repères se désolidarisent. Cette direction gagne par sa lecture à zéro, son faible encombrement et sa compatibilité avec la semaine.

### B · Le cadran

Un large anneau d’encre se remplit autour du total. La phrase et les trois crans se lisent à côté.  
Les cinq niveaux forment une légende au pied du cadran, avec le niveau actuel sur papier blanc.

**Mobile.** Le cercle garde environ un tiers de la largeur. La distance passe sous le duo. Le tracé se dessine à l’arrivée puis prolonge son arc au gain.

**Risque.** Le total au centre est cumulatif, l’arc ne mesure que le cran. On pourrait prendre 130 XP pour une fraction de la progression entière. Tester cette lecture avant adoption.

### C · Les intercalaires

La tranche d’un carnet réunit les cinq noms dans la marge. L’intercalaire encre marque la page ouverte.  
Trois bandes obliques reprennent ce geste dans la fiche courante, sur un fond papier doré.

**Mobile.** La marge occupe 35 % de la largeur. Le texte se replie dans le feuillet. La fiche monte légèrement à l’arrivée, puis le filet ocre s’allonge au gain.

**Risque.** Les intercalaires peuvent sembler cliquables. Vérifier la phrase plus longue de Référent et le retour à la ligne du prochain cran. C’est l’option la plus liée au Carnet.

Pour l’intégration, reprendre les cinq phrases de `levelSubtitles`, afficher le nom complet du niveau suivant lors d’un changement de niveau et remplacer la distance par « Dernier échelon atteint ! » au sommet. Vérifier le cas du plancher de placement avec une fraction bornée à zéro.

## Annexe · Deux bureaux à essayer

Les boutons de la planche changent de concept. Dans chaque proposition, tout le bureau se parcourt par défilement. Les commandes métier sont figuratives. Les pictogrammes et effectifs viennent du catalogue. Deux missions terminées dans Premiers gains et une dans Écrire et répondre. Semaine, tampons et outils sont illustratifs.

### 01 · En vol — effort 4/5

Le compte rendu devient un avion de papier au-dessus d’une montagne gravée. Le soleil ocre attire le regard vers la pointe et la première action.  
Le ciel d’encre contient aussi la progression. En descendant, on retrouve les seize destinations sur trois lignes de repères.

**Effet recherché.** Un seul paysage occupe le haut de la fenêtre. L’avion avance une fois à l’arrivée. Sur téléphone, la mission précède le paysage et les destinations s’alignent le long d’une verticale.

**Risques.** La scène peut retarder l’accès aux parcours sur petit écran. Tester une coupe plus basse du relief. Le motif SVG limite le poids, surveiller le coût des hachures et éviter toute parallaxe continue. Les tracés sont décoratifs, chaque destination garde son libellé et son score. L’effort principal sera de décliner les illustrations pour d’autres missions.

### 02 · La une — effort 3/5

Émile devient le titre d’un quotidien. La prochaine mission occupe la une avec une grande illustration de vérification et les résultats dans la colonne de droite.  
En dessous, les trois familles composent un index en colonnes, séparé par un double filet d’imprimerie.

**Effet recherché.** Le contraste vient de la taille des lettres, du papier et du disque solaire. La loupe se pose sur la feuille. Sur téléphone, le titre garde sa présence et les rubriques suivent l’ordre de lecture du journal.

**Risques.** Les titres longs peuvent faire descendre l’action et les colonnes deviennent étroites sur tablette. Vérifier les retours à la ligne avec les polices de secours. Peu de coût graphique en exécution, mais éviter le décalage au chargement des fontes. Conserver l’ordre du document au clavier et des cibles de 44 px en intégration. L’effort porte sur les ruptures de grille et la longueur variable des titres.

**Choix pour une seconde exploration.** En vol pour une signature illustrée forte. La une si le critère décisif est de comparer rapidement les seize parcours sur ordinateur.
