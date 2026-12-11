# Livraison 009 — Palette élargie d’Émile

Ouvrir [la planche de comparaison](../../prototypes/identite/palette.html) dans un navigateur. Les trois aperçus en tête mènent aux variantes. La planche tient dans un seul fichier HTML avec CSS et JavaScript natifs. Newsreader et DM Sans se chargent via Google Fonts, avec des polices de repli locales.

## Les trois pistes

| Piste | Bureau et note de marge | Tampons et badge Usage | Surlignage et étape active |
| --- | --- | --- | --- |
| Encre & papier | Bleu ardoise `#AABBC8` | Rose poudré `#E4BDBF` | Jaune beurre `#EED694` |
| Herbier & pastel | Sauge grisée `#ACC2B3` | Abricot `#EBBC99` | Lilas grisé `#D6C5DB` |
| Canard & ocre | Canard patiné `#88B3B1` | Corail clair `#E8ADA1` | Ocre doux `#DDB779` |

Le crème et le sable gardent leur rôle de papier et de fiches. L’encre porte le texte et les pictogrammes, le taupe les métadonnées. La terre cuite reste la seule couleur d’action. Les accents se répartissent sur les objets du bureau, les fonds et les repères. Sur les huit parcours, la couleur se concentre derrière les pictogrammes. Chaque tampon gagné reprend le pictogramme et l’accent de son parcours.

Chaque piste présente les mêmes contenus pour permettre la comparaison. Le bureau reprend l’illustration du prototype Atelier et le salut « Bonjour, Sacha ! ». Le tableau de bord reprend la carte de mission et les huit parcours de Fusion, avec leurs intitulés et progressions. La carte de tampons montre les trois réussites correspondant aux parcours déjà entamés et le badge « Niveau Usage ». Le bouton « Reprendre » mène à la mission de la même piste, avec ses six étapes, la date surlignée, la note d’Émile et la source.

## Recommandation

Retenir **Encre & papier**. Le bleu ardoise donne au bureau et aux notes une couleur qui rappelle l’encre de stylo. Le rose poudré réchauffe les réussites, et le jaune beurre garde l’effet d’un vrai surligneur sur le compte rendu. Herbier & pastel adoucit l’ensemble. Canard & ocre donne davantage de présence aux aplats.

## Vérifications

- Les neuf paires texte/fond de chaque piste sont consultables dans « Contrastes des textes · AA ». Les 27 ratios sur aplats vont de **5,08:1 à 13,60:1**, au-dessus du seuil de 4,5:1. Le texte crème sur le bouton terre cuite atteint **6,45:1**.
- Le HTML généré a été vérifié pour les trois pistes, les huit intitulés et progressions comparés à Fusion, les trois tampons et le badge par piste, les six étapes et les références internes.
- À 390 px, le bureau et la mission passent en une colonne, les parcours et nuanciers en deux colonnes, et les étapes en deux rangées de trois. Le contrôle de débordement en navigateur et le chargement effectif des polices restent à vérifier. Chromium n’a pas démarré dans le bac à sable et la demande de lancement hors bac à sable a été rejetée.

Aucun commit créé.
