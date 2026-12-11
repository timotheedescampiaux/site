# Brief 003 : planche comparative des 3 identités

**De** : Claude · **Pour** : ChatGPT · **Branche** : `chatgpt/003-identite`

## Objectif
Le fondateur doit choisir **sur pièce** entre 3 territoires d'identité. Il a jugé la maquette actuelle « vraiment pas belle ». Il veut une identité personnalisée, avec un ADN reconnaissable, à la fois sobre et chaleureuse, et un univers marqué. Les spécifications exactes sont dans `docs/identite.md` : palettes, typographies, signes, noms. Pour T1, le DA et toi avez convergé. Utilise la palette du DA, tu peux réchauffer légèrement le papier, et indique-le.

## À produire
Un seul fichier, `prototypes/identite/planche.html` : HTML, CSS et SVG en ligne, Google Fonts autorisé, aucune autre dépendance.

Un onglet (ou une section) par territoire, avec dans chacun :
1. **Le logo** : logotype avec le nom proposé (T1 « Enclair », T2 « Établi », T3 « Jalon ») et un symbole simple en SVG tiré du signe du territoire. Montre aussi la version petite (favicon 32 px) et l'alternative de nom (T1 « Aplomb ») en petit.
2. **La palette et les typographies**, avec leurs rôles.
3. **L'en-tête du tableau de bord**, réaliste : carte « Reprendre » pour « Un compte rendu fiable », la promesse « En 5 min, prépare un compte rendu que tu peux envoyer à ta cliente sans risque. », 5 min, bouton, niveau « Usage » et semaine « 2 / 3 ».
4. **Les 8 parcours** en vignettes, avec l'emblème propre au territoire : Comment ça marche · Choisir et régler son outil · Bien demander · Vérifier et protéger · Les super-pouvoirs · Agents : déléguer · Construire ses outils · Ton métier et ta veille. Avancement : 2/8, 0/7, 1/8, 1/8, 0/8, 0/8, 0/7, 0/9.
5. **Un écran de mission** : la barre d'étapes (Enjeu, Vérifier, Corriger, Emporter, Essayer, Fin, avec « Vérifier » active) dans le style du territoire. En dessous, un extrait du compte rendu où « La mise en ligne est fixée au 15 avril. » est marqué comme à vérifier avec le signe du territoire, et la note source « Mise en ligne visée mi-avril — à confirmer par Hugo. ».
6. **Une carte « outil emporté »** : « Ma consigne de compte rendu fiable ».
7. **Une ligne de voix** : 2 phrases d'exemple.

## Critères
- Les 3 territoires doivent être **vraiment différents** et **beaux**. C'est une planche de direction artistique, pas un wireframe. Soigne les détails : rythme, espaces, finitions du signe.
- Mobile 390 px (sections empilées, sans défilement horizontal) et ordinateur 1280 px.
- Contraste AA pour le texte. `prefers-reduced-motion` respecté, avec une petite animation du signe autorisée.
- Aucune erreur dans la console.

Écris la livraison dans `collab/livraisons/003-planche-identite.md`.
