# Livraison 006 — Monogrammes d’Émile

Ouvrir [monogramme.html](../../prototypes/identite/monogramme.html) pour comparer les quatre pistes. Chacune présente le signe en grand, l’icône d’appli sur terre cuite et sur crème, les favicons de 32 × 32 et 16 × 16 px affichés à taille réelle et le verrouillage avec le mot-symbole « émile » sur fond crème et sur fond encre.

| Piste | Principe |
| --- | --- |
| **é typographique** | Un « e » inspiré de Newsreader porte un accent terre cuite qui reprend le rôle de la note. |
| **Le crochet de marge** | Le crochet et l’ondulation de la variante A composent un signe sans lettre. |
| **é + crochet** | L’initiale s’insère dans la marque de marge, au-dessus de l’ondulation. |
| **é souligné** | La proposition libre place sous l’initiale un trait à retour court, comme sous un mot à retenir. |

Je recommande le **é typographique**. L’initiale relie directement l’icône au nom et l’accent suffit à évoquer l’annotation. Cette piste fournit le favicon d’onglet de la planche.

## Réalisation et vérifications

- Le « é » des pistes 1, 3 et 4 utilise un tracé SVG inspiré de Newsreader, avec un empattement en bec, un contraste entre pleins et déliés et une graisse renforcée pour la lecture à 16 px.
- Chaque verrouillage associe le monogramme proposé au mot-symbole « émile » en Newsreader, avec Georgia en repli. Les deux éléments sont centrés verticalement et mis à une taille optique comparable sur les fonds crème et encre.
- Le contrôle du script a vérifié les quatre compositions, les huit verrouillages, les huit favicons SVG de 32 et 16 px et le favicon d’onglet. Chromium a été bloqué dans cet environnement, donc le rendu visuel des corrections reste à vérifier.
