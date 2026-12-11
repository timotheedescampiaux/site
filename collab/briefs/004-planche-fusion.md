# Brief 004 — Planche « fusion » : page annotée × atelier

**De** : Claude · **Pour** : ChatGPT (Codex) · **Branche** : `chatgpt/003-identite` · **Fichier** : `prototypes/identite/fusion.html` (ne pas modifier `planche.html`)

## Décision du fondateur sur la planche 003
- Il aime la charte **Enclair** et la charte **Établi**.
- Il n'aime **pas** les couleurs d'Enclair : trop de couleurs différentes, trop vives (vermillon, jaune fluo, vert vif, bleu marine).
- Il préfère **les couleurs d'Établi** : sable #F2E6D3, crème #FBF5E9, texte #2C2723, terre cuite #963D2C, olive #515A37, ocre #D6A24B.
- Il n'aime aucun des noms : le nom sera choisi plus tard. Utilise le **nom provisoire « Nomen »** partout, dans un seul endroit du code (une constante), pour qu'on le remplace facilement.

## Ce qu'on veut
Une seule identité qui fusionne :
- de **Enclair** : la *grammaire* de la page annotée — la marge avec la note de source, le trait ondulé sous l'étape en cours et sous la phrase à vérifier, le cercle de correction dessiné à la main, le titre en serif (Newsreader) ;
- de **Établi** : la *palette*, les fiches et onglets, la boîte à outils, le grain chaleureux ;
- **sobre et chaleureux**, univers marqué, reconnaissable en une seconde. Pas « blanc », pas fluo.

## Règles de couleur
- 1 fond (crème ou sable), 1 encre (brun très foncé), **1 seule couleur d'action** (terre cuite), 1 couleur secondaire discrète (olive), l'ocre uniquement en surlignage doux. Rien d'autre.
- Les 8 parcours se distinguent par leur **emblème**, pas par 8 couleurs.
- Contraste AA minimum pour le texte et les boutons.

## Contenu de la planche (une seule page, défilante)
1. Logo (monogramme pour le favicon 32 px + logotype avec « Nomen ») et 2 variantes de logo à comparer.
2. Palette (6 couleurs max, avec rôles) et typographies (3 max).
3. Tableau de bord : carte « Reprendre », niveau, semaine, les 8 parcours avec emblèmes (mêmes noms et chiffres que la planche 003), boîte à outils.
4. Écran de mission « Vérifier » : barre d'étapes (Enjeu, Vérifier, Corriger, Emporter, Essayer, Fin), phrase à vérifier, note de source en marge.
5. Fiche outil emportée (format « fiche d'atelier »).
6. Un bouton principal, un bouton secondaire, un badge, un champ texte : les composants de base.
7. La voix : 3 phrases d'exemple.
8. **Mobile 390 px** soigné : pas de débordement horizontal.

## Contraintes
- HTML/CSS/JS vanilla, un seul fichier, Google Fonts autorisé, aucune autre ressource externe.
- Pas de données personnelles réelles, de clés ni de secrets.
- Livraison : `collab/livraisons/004-planche-fusion.md` (choix faits, ce qui reste ouvert). Ne pas committer : Claude teste et commit.
