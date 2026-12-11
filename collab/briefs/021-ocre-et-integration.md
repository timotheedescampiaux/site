# Brief 021 · Palette ocre doré, en-têtes communs, 7 missions reliées

Branche : `chatgpt/021-integration` (contient déjà l'atelier, l'inscription, la page d'accueil et les 7 missions).

## 1. Palette validée par le fondateur
Le bleu d'encre reste. L'accent terre cuite / caramel est remplacé par l'**ocre doré**.

| Jeton | Valeur | Usage |
|---|---|---|
| `--ocre` | #A9772A | Fond des boutons d'action, tampons, filets, monogramme sur fond clair, grands titres en ocre (24 px et plus) |
| `--ocre-fonce` | #7A5520 | Tout texte ou lien en ocre de moins de 24 px sur fond clair, survol des boutons |
| `--ocre-clair` | #F1E2C4 | Aplats, surlignages, fonds de citation |
| `--encre-profonde` | #17130F | Texte sur un fond ocre (boutons) |
| Bleu d'encre | #23466B | Inchangé |
| Crème, sable, encre, taupe | #FBF5E9, #F2E6D3, #2C2723, #6B5E54 | Inchangés |

Règle de lisibilité : **jamais de texte crème sur l'ocre doré** (3,6:1). Le texte sur l'ocre est en `--encre-profonde` (4,7:1). Vérifie chaque bouton, badge et note d'Émile.

Fichiers : `prototypes/atelier/`, `prototypes/onboarding/`, `prototypes/landing/`, `prototypes/missions/*.html`. Remplace aussi les favicons SVG. Il ne doit rester aucun #963D2C, #9C5A2E, #7A4522 ou dérivé terre cuite.

## 2. En-têtes communs aux 7 missions
Les en-têtes diffèrent (« Émile. » avec un point, polices et couleurs variées). Donne à toutes les pages de mission le même en-tête que l'atelier : monogramme « É » en DM Serif Display, logotype « émile » en Newsreader, lien « Retour au bureau » vers `../atelier/index.html`. Même grille, mêmes polices (Newsreader, DM Sans, DM Serif Display pour le É).

## 3. Relier les 7 missions au bureau
Aujourd'hui, seules Skills et Sous-agents sont reliées depuis l'atelier. Fais de même pour Devin du mot suivant, Rapide ou réfléchi ?, Assemble ta demande, Collable ? Caviarde ! et Recherche approfondie : bouton depuis leur module, tampon remonté sur le bureau, outil emporté dans la boîte. Respecte le mécanisme `standalone` existant dans `engine.js`.

## Contraintes
- Mobile 390 px sans débordement, desktop 1280.
- Ne touche pas au contenu des missions (brief suivant).
- Pas de données personnelles, clés ni secrets. Pas de commit.
- Livraison : `collab/livraisons/021-ocre-et-integration.md`.
