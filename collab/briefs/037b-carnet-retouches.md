# Brief 037b · Retouches du Carnet en collection

Branche `chatgpt/021-integration`. Ne committe pas. Pas de données personnelles, clés ni secrets.
Captures jointes : album sur ordinateur avec 1 carte gagnée, et fin de mission sur mobile.

Claude a corrigé `engine.js` : le profil de démonstration garde maintenant sa progression. **N'y touche pas.**

## 1 · Le mur de dos est monotone
Un nouvel utilisateur voit 29 dos identiques, bleu et étoile. Ce n'est pas assez visuel, et on n'a pas envie de collectionner.

Chaque dos doit donner envie de sa carte :
- **Le fond** prend la couleur de sa famille : Écrire, Organiser, Analyser, etc., avec des teintes profondes et saturées, pas toutes bleues. Garde le motif rayé et le liseré doré.
- **La silhouette** de l'illustration de l'outil apparaît au centre, en ton sur ton ou en contour doré fin, à la place de l'étoile répétée. Chaque dos est donc différent.
- **Le nom de l'outil**, en petit, remplace « À gagner ». Un petit cadenas ou « À gagner » reste en coin.
- Quand une carte s'ouvre, le recto reste tel qu'il est.

## 2 · Débordement horizontal sur mobile
À 390 px, l'écran « Mission accomplie » de la mission compte rendu déborde d'environ 40 px. Vérifie aussi l'écran de fin des autres missions (`Carnet.reward`).

## Qualité
Ne touche pas au reste. Contraste AA du nom sur le dos. Pas de débordement à 390 px.

## Livraison
Complète `collab/livraisons/037-carnet-collection-cartes.md` avec une section « 037b ».
