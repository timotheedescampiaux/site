# Livraison 003 — Planche comparative des identités

Ouvrir [planche.html](../../prototypes/identite/planche.html) dans un navigateur. Les onglets Enclair, Établi et Jalon donnent accès aux trois propositions. Chaque onglet présente le logo et son favicon de 32 px, la palette, les typographies, le tableau de bord, les huit parcours, la mission, l’outil emporté et deux phrases de voix. Le bouton « Reprendre » mène à l’écran de mission de la proposition affichée.

## Choix visuels

- **Enclair.** Le vermillon relie le signe du logo, les marques de correction et la date à vérifier. La note source prend place dans la marge sur grand écran et sous l’extrait sur mobile. Le papier du produit garde le blanc chaud du DA (`#FAFAF7`). Le fond de l’illustration est légèrement réchauffé (`#F0EAE1`). Aplomb figure parmi les variantes.
- **Établi.** La fiche à coin coupé, l’onglet ocre et l’olive structurent la planche. L’illustration suggère la boîte à outils par une pile de fiches en aplats.
- **Jalon.** La ligne de 6 px et ses stations organisent les étapes. Le jaune signale la station active, le passage à vérifier et le bouton principal.

Les onglets conservent la même mission et les mêmes données pour faciliter la comparaison. Les autres pistes écartées pour la planche étaient un fond kraft texturé pour Établi et des couleurs propres à chaque parcours.

## Vérifications et points ouverts

- Vérification par script des trois vues, des 24 vignettes, de l’étape active, du changement d’onglet au clic et à la flèche, ainsi que de 16 paires de couleurs de texte au seuil AA de 4,5:1.
- Les mises en page à 390 et 1280 px et le mode de mouvement réduit sont prévus dans le CSS. Chromium a échoué au lancement dans le bac à sable et la demande de lancement hors bac à sable a été rejetée. Le rendu, la console du navigateur et le chargement des polices Google restent à vérifier. Les captures n’ont pas pu être produites.
- La disponibilité des noms reste à vérifier selon le circuit prévu dans le document d’identité.
