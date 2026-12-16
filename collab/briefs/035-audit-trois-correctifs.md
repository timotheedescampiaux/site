# Brief 035 · Trois correctifs de l'audit visuel

Branche `chatgpt/021-integration`. Ne committe pas. Pas de données personnelles, clés ni secrets.
À lire : `/home/user/site/docs/consignes-permanentes.md` et ta livraison 030 (audit), qui propose ces trois points.

Le fondateur a validé : « on y va pour les 3 corrections ». Ne touche pas au reste du tableau de bord Sous-main (034), qui est validé.

## 1 · Le Carnet sur mobile : une page à la fois

Dans `showNotebook` (`app.js`), en dessous de 700 px de large :
- on affiche **une seule page à la fois**, en pleine largeur et lisible sans zoom, au lieu de la double page réduite ;
- on tourne la page par un glissement horizontal (swipe) et par des boutons ‹ › d'au moins 44 px ;
- un repère « 3 / 30 » indique où on en est, et les 6 onglets restent accessibles (en bandeau défilant si besoin) ;
- l'effet de page qui tourne est conservé, en version courte, et respecte `prefers-reduced-motion`.

Sur ordinateur, rien ne change : la double page reste.

## 2 · Mission compte rendu sur mobile : l'effet des cartes près du geste

Dans la mission CR (cartes `.report-cards` et emplacements `.slots`), au tap sur une carte, le résultat apparaît aujourd'hui loin du doigt, hors de la vue.
- La carte doit **voler visiblement vers son emplacement**, et l'emplacement doit être visible à ce moment-là (défilement doux si besoin, ou emplacements collés en haut de l'écran).
- Le retour (juste, à revoir) s'affiche **près de la carte touchée**, dans la vue.
- L'effet reste court (moins de 400 ms) et respecte `prefers-reduced-motion`.

## 3 · Ordinateur : les notes à côté du mail pendant la relecture

À l'étape où l'on relit le mail avec le stylo rouge (`button.red-pen`), à partir de 1024 px :
- **le carnet de notes de Kalam reste affiché à côté du mail**, en deux colonnes, pour qu'on puisse comparer chaque ligne aux notes sans faire défiler ;
- les notes sont en lecture seule et restent collées (`sticky`) quand le mail est long ;
- sur mobile, on garde l'empilement actuel, avec un bouton « Revoir les notes » qui les ouvre en tiroir.

## Qualité

- Aucun débordement à 390 px. Contraste AA. Cibles tactiles d'au moins 44 px.
- Garde les sélecteurs existants (`.report-cards button`, `button.red-pen`, `.slots`, `.station`) : les tests de Claude s'en servent.

## Livraison

`collab/livraisons/035-audit-trois-correctifs.md`. Claude fera les tests dans Chromium.
