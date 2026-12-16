# Brief 039 · Remettre la page d'accueil (landing) au niveau du produit

Branche `chatgpt/021-integration`. Ne committe pas. Pas de données personnelles, clés ni secrets.
À lire : `/home/user/site/docs/consignes-permanentes.md` (en particulier §4 bis, §6, §6 bis). Capture jointe : la landing actuelle sur ordinateur.

## Constat de Claude
`prototypes/landing/index.html` date d'avant les refontes, et elle ne raconte plus le produit.
- **Elle annonce « Les 8 parcours ».** Le programme v4 en compte 16, en 3 familles (`EMILE_PARCOURS` dans `atelier/catalogue.js`). La carte des parcours du bureau Sous-main est validée par le fondateur.
- **La démo du héros est l'ancienne « Chasse à l'invention »**, en questionnaire. La mission de référence est maintenant le compte rendu visuel : les cartes de consigne, le stylo rouge, puis « 2 erreurs se cachent dans ce mail ».
- **Le Carnet**, en collection de cartes, et **les niveaux en ligne claire**, avec les XP, n'apparaissent nulle part.
- **Contraste insuffisant.** « Que s'est permis l'IA ? » dans le héros, ainsi que « Écoles et entreprises », « À l'école » et « En entreprise » dans la section bleue, sont en bleu foncé sur bleu foncé : presque invisibles.

## Ce qu'on veut
Une landing qui donne **la même impression que le bureau Sous-main** : table d'encre, papier crème, or, objets dessinés. En 10 secondes, on comprend la promesse, « Apprends à te servir de l'IA au travail, 5 minutes à la fois », et on voit le produit.

1. **Le héros.** Garde le titre. À droite, une **démo jouable en 20 s, sans compte**. C'est une version miniature de la relecture au stylo rouge : un mail de 3 lignes, une ligne inventée par l'IA, on la raye, puis le tampon « Envoyé sans surprise ». Reprends le kit de `missions/visuel.css` et `visuel.js`.
2. **« 16 parcours, 3 familles ».** Une version compacte et non cliquable de la carte des parcours (familles Au quotidien, Pour aller plus loin, Pour changer sa façon de travailler), avec les emblèmes, les noms et les accroches de `EMILE_PARCOURS`.
3. **« Une mission en 5 minutes ».** Garde les 3 temps, avec un visuel par temps : Tu joues (cartes), Tu débriefes (tampon et version experte), Tu emportes un outil (une carte dorée du Carnet).
4. **« Tu progresses ».** La ligne claire des 5 niveaux, de Découverte à Référent, avec les XP. Réutilise le composant du bureau.
5. **Écoles et entreprises, FAQ et appel final :** on garde, mais avec un contraste AA. Les titres sur fond bleu passent en crème ou en or.

## Qualité
- Pas de débordement à 390 px, contraste AA partout, `prefers-reduced-motion` respecté, aucune erreur console.
- Les liens « Créer mon compte » mènent toujours au questionnaire d'accueil (`../onboarding/index.html`).
- Garde le texte existant quand il est juste : c'est Claude qui tient le contenu. Pour tout nouveau texte, reste court et concret, au tutoiement.

## Livraison
`collab/livraisons/039-landing-a-jour.md`. Claude fera les tests dans Chromium.
