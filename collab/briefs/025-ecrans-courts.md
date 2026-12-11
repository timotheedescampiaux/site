# Brief 025 · Enjeux utiles et écrans courts dans les 8 missions

Retours du fondateur, devenus les principes 17 et 18 (`docs/principes-missions.md`) :

> « L'enjeu, pour moi, c'est l'utilité de l'IA dans ce cas-là, pas les règles du jeu. On peut incorporer des jeux, mais qui servent à se rendre compte ou à mettre en exercice. »
> « J'aimerais éviter un maximum de texte. Je préfère passer des pages, aller plus vite, lire 3 trucs, 5-6 secondes, aller à la suite, pouvoir naviguer, aller et revenir, plutôt qu'une grosse page à digérer. »

**Ne modifie pas** `atelier/engine.js`, `atelier/programme.js`, `atelier/mission-cr.js` ni `atelier/enjeux.js` : c'est le contenu de Claude. Tu peux lire tous ces fichiers.

## 1. Ouverture de chaque mission : 3 écrans d'enjeu
- **Contenu :** `atelier/enjeux.js` (`window.EMILE_ENJEUX[moduleId]`). Les module ids sont `m-chasse` (le compte rendu de l'atelier), `m-devin`, `m-rapide`, `m-assemble`, `m-collable`, `m-recherche`, `m-skills` et `m-sousagents`. Charge-le dans l'atelier et dans les 7 pages de mission (`../atelier/enjeux.js`).
- **Un écran par entrée :** le titre dans la police de titre (assez grand), le texte dessous en DM Sans 1,125rem, beaucoup d'air, rien d'autre que la navigation.
- **Après le 3e écran,** un écran « À toi de jouer » : le titre de la mission, « 5 min », ce que tu emportes (une ligne) et le bouton « Commencer ».
- **On retire l'ancienne couverture** chargée de règles (« Enjeu » de l'atelier, intros des missions autonomes). Une règle du jeu s'explique **en une ligne, sur l'écran où elle sert**, jamais en amont.

## 2. Tout le déroulé en écrans courts
- **Un écran = un titre et une ou deux phrases** (5 à 6 s de lecture), plus **une seule** interaction. Au plus trois choix visibles.
- **Coupe les longs écrans en plusieurs.** Le document à vérifier peut rester un écran plus dense, puisque c'est l'objet du jeu, mais ses consignes tiennent en une ligne.
- **Débrief :**
  - un écran pour le score et le tampon ;
  - un écran par erreur importante (deux au plus, les autres repliées dans « Voir le détail ») ;
  - un écran pour l'outil emporté ;
  - un écran pour « Essaie-le pour de vrai ».
- **Navigation :**
  - boutons « Retour » et « Suivant » toujours au même endroit (en bas, fixes sur mobile) ;
  - **points de progression** en haut ;
  - glissement gauche/droite sur mobile, flèches du clavier sur ordinateur ;
  - le retour arrière **conserve** les réponses déjà données ;
  - une réponse validée n'est pas rejouable à l'aller : on revient la voir, on ne la change pas, sauf « Rejouer » à la fin.
- **Transitions courtes et douces** (150 à 200 ms, désactivées avec `prefers-reduced-motion`).
- **Composant commun :** le même dans l'atelier (mission compte rendu, `app.js`) et dans `missions/mission.js` / `mission.css`, pour un comportement identique partout. Garde le score, les tampons et les clés `localStorage` existantes.

## 3. Petits correctifs du bureau
- Les outils de la boîte à outils ne doivent plus s'afficher en lien bleu souligné, mais en cartes cohérentes avec le reste.
- « Bonjour, Prénom ! » trop petit : passe-le en police de titre, environ 1,5rem, en encre.

## Contraintes
- Mobile 390 px sans débordement, les boutons de navigation jamais cachés par le clavier ou le bas d'écran. Desktop 1280.
- Accessibilité : focus déplacé sur le titre de chaque nouvel écran (sans contour visible sur le titre), `aria-live` discret pour le score.
- Pas de données personnelles, clés ni secrets. Pas de commit.
- Livraison : `collab/livraisons/025-ecrans-courts.md`, avec le nombre d'écrans par mission et le nombre de mots maximal par écran.
