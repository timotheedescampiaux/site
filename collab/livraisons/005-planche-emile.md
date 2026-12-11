# Livraison 005 · Planche Émile

Ouvrir la [planche d’identité Émile](../../prototypes/identite/fusion.html) dans un navigateur. La phrase « Ton compagnon de pratique pour l'IA. » figure sous le nom.

## Identité

- Le tampon terre cuite conserve son cercle tracé à la main et porte un É. Le favicon reprend ce dessin dans un carré de 32 px.
- La variante A associe le signe de marge au logotype « émile ». La variante B associe la fiche à onglet au logotype « Émile ».
- La palette compte cinq couleurs. Crème #FBF5E9, sable #F2E6D3, encre #2C2723, terre cuite #963D2C et taupe #6B5E54. Pour ramener la palette de six à cinq couleurs, le surlignage ocre a laissé place à un mélange de terre cuite et de crème. Newsreader et DM Sans conservent leurs rôles.

## Émile dans la pratique

- Le tableau de bord garde les huit parcours et la boîte à outils en encre. Émile accueille l’apprenant avec « Content de te revoir. On reprend ton compte rendu ? »
- Dans la mission, une note signée Émile attire l’attention sur « mi-avril ». Le É tracé à la main et le trait sous la signature identifient sa voix à côté de l’extrait. La note de réunion reste consultable juste sous son conseil.
- La fiche d’atelier propose une consigne réutilisable. Les deux boutons, le badge et le champ de note illustrent les composants de base.
- « La voix d’Émile » donne six exemples, de la comparaison d’outils à la délégation à un agent, en passant par la formulation d’une consigne.

## Vérifications

- Le contrôle statique et l’exécution du JavaScript dans Node ont validé les cibles des liens internes, les cinq couleurs, les huit parcours, les six phrases et la génération du favicon de 32 px. La planche tient dans un fichier HTML/CSS/JS vanilla. Google Fonts fournit les deux polices.
- À 390 px, les règles CSS placent la note sous l’extrait, les parcours sur deux colonnes et les étapes sur deux rangées de trois. Chromium a échoué au démarrage dans le bac à sable et l’exécution hors bac à sable a été rejetée par le mécanisme d’approbation. L’absence de débordement et le chargement des polices restent à confirmer en navigateur.
