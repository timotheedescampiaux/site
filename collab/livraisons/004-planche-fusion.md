# Livraison 004 — Planche Fusion

Ouvrir [fusion.html](../../prototypes/identite/fusion.html) dans un navigateur. La planche réunit les signes de marque, la palette, les typographies, le tableau de bord, la mission, la fiche d’atelier, les composants et trois exemples de voix.

## Choix

- **Logo.** Le monogramme principal entoure l’initiale d’un cercle de relecture. Le même dessin sert au favicon de 32 px. Les variantes associent le logotype Newsreader à un signe de marge ou à une fiche à onglet. Le nom provisoire est piloté par la constante `BRAND`.
- **Papier et couleurs.** Le crème sert de fond, le sable distingue les fiches et l’encre brune porte le texte. La terre cuite relie les boutons, le cercle de correction et les traits ondulés. L’olive repère les outils, les emblèmes et les métadonnées. L’ocre adouci souligne les onglets, le badge et la phrase à vérifier. Le grain est dessiné en CSS. Newsreader porte aussi les extraits et la voix. DM Sans sert à l’interface.
- **Tableau de bord.** La carte « Reprendre » affiche le niveau Usage et la semaine 2/3. Les huit parcours conservent les intitulés et les progressions de la planche 003, avec des emblèmes distincts tracés dans la même encre olive. La boîte à outils ouvre la fiche de consigne.
- **Mission.** L’étape « Vérifier » et la phrase à relire reçoivent le trait ondulé. Le cercle isole le « 15 avril » et la note de réunion précise que la date reste à confirmer. La note passe de la marge au-dessous de l’extrait sur mobile.
- **Composants.** Les liens « Reprendre » et « Relire la source » illustrent le bouton principal et le bouton secondaire et mènent à leurs cibles dans la planche. Le badge « À vérifier » et le champ de note complètent le jeu de composants.

## Vérifications et points ouverts

- Le script de vérification a comparé les huit intitulés et leurs chiffres à la planche 003, contrôlé l’unicité des emblèmes, la génération du favicon et les cibles des liens. Les neuf paires texte/fond calculées vont de 5,68:1 à 13,60:1, au-dessus du seuil AA de 4,5:1.
- À 390 px, les fiches de parcours sont prévues sur deux colonnes, les six étapes sur deux rangées de trois et les signes comparés empilent leur emblème et leur logotype. Chromium a échoué au lancement dans le bac à sable et la demande de lancement hors bac à sable a été rejetée. Le rendu à 390 px, l’absence de débordement en navigateur, le chargement des polices et les captures restent à vérifier.
- Le nom définitif et le choix du signe restent ouverts. Si l’initiale change, les tracés qui la dessinent seront à adapter en plus de remplacer le nom dans `BRAND`.
