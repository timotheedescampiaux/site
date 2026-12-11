# Livraison 011 — Palette en nuances

Ouvrir [la planche de comparaison](../../prototypes/identite/palette-v2.html) dans un navigateur. Les trois liens en tête mènent aux variantes. La planche tient dans un seul fichier HTML, avec CSS et JavaScript natifs. Newsreader et DM Sans sont chargées via Google Fonts, avec Georgia et Arial en repli.

## Palette commune

Chacune des cinq familles présente cinq tons, de 50 à 900. Le nuancier encadre les valeurs de référence du brief.

| Famille | Ton de référence | Valeur | Usages sur la planche |
| --- | --- | --- | --- |
| Crème | 200 | `#FBF5E9` | Papier des fiches, fonds alternés, texte clair sur les aplats foncés |
| Sable | 200 | `#F2E6D3` | Bureau, parcours, fond du surlignage en sable 400 |
| Encre | 900 | `#2C2723` | Titres, texte et traits des emblèmes |
| Terre cuite | 600 | `#963D2C` | Boutons, liens et annotations du bureau, nuances moyennes sur les objets et les tampons |
| Taupe | 600 | `#6B5E54` | Métadonnées, objets et fond de la note de marge |

## Trois candidates

Chaque piste ajoute un seul aplat, employé aux mêmes endroits pour permettre la comparaison. Il habille le bureau, le badge « Niveau Pratique », un emblème et son tampon, l’étape active et le cercle autour de la date. Le sable 400 surligne la phrase et la terre cuite porte les actions.

| Candidate | Hex | Crème sur l’accent | Cercle sur sable 400 |
| --- | --- | --- | --- |
| Bleu d’encre | `#23466B` | 8,95:1 | 5,62:1 |
| Vert sapin | `#244D3B` | 8,79:1 | 5,51:1 |
| Ocre bruni | `#795013` | 6,51:1 | 4,08:1 |

Les trois mises en situation reprennent la scène illustrée et le salut « Bonjour, Sacha ! », la carte de trois tampons, les huit parcours de Fusion et la mission « Un compte rendu fiable ». Chaque parcours a son emblème, son intitulé et sa progression. Les cartes réutilisent les mêmes fonds crème et sable, et les tampons reprennent les emblèmes des parcours correspondants. Le bouton « Reprendre » ouvre la mission de sa variante, avec la phrase surlignée, la note d’Émile et la source.

## Recommandation

Retenir **le bleu d’encre `#23466B`**. Il rappelle le stylo et se détache du papier et des bruns, tout en laissant la terre cuite identifier les actions. Le vert sapin évoque davantage le carnet de terrain. L’ocre bruni donne un ensemble plus chaud et se rapproche visuellement de la terre cuite.

## Vérifications

- Les trois tableaux indiquent 21 paires par variante. Les 63 usages contrôlés atteignent les seuils AA sur les aplats choisis, soit 4,5:1 pour le texte et 3:1 pour les emblèmes et traits. Le texte surligné atteint 8,53:1.
- La vérification du HTML généré a confirmé les cinq valeurs conservées, les 25 nuances, les éléments attendus dans chaque variante et les références internes.
- À 390 px, le CSS dispose le bureau et la mission en une colonne, les parcours en deux colonnes et les étapes en deux rangées de trois. La mesure du débordement en navigateur reste à confirmer. Le lancement de Chromium a échoué dans le bac à sable et la demande de lancement hors bac à sable a été rejetée.

Aucun commit créé.
