# 038 · Missions visuelles

## Lot A · Kit commun, Caviarde, Devin et Assemble

Dans `prototypes/missions/`, charger `visuel.css` après `screens.css` et `visuel.js` après `mission.js`. Chaque `Visuel.page` fournit le titre, la consigne, le libellé `next` et une fonction `content()` qui reconstruit la scène depuis les choix de `play()`. Les boutons `data-choice` appellent `choose(index, scene, type)`. La fonction facultative `ready()` active l’action principale. Le bandeau affiche l’étape, la jauge, le compteur éventuel et « Un indice » après 20 secondes sans choix.

Le kit propose feuille, carnet, main de cartes, feutre, stylo, loupe, frappe, enveloppe, réponse et tampon. Les retours permettent de modifier les choix jusqu’au bilan. Les fonctions `result()`, le débrief, les outils et les récompenses restent inchangés.

### Chemins gagnants pour Chromium

Sur chaque page, cliquer d’abord trois fois sur `Suivant`, puis sur `Commencer`. Les noms ci-dessous sont les noms accessibles exacts des boutons.

#### caviarde.html · 6 / 6

1. `K. · identifiant d’équipe 04`
2. `seul cariste de nuit à Vénissieux`
3. `sans port de charge de plus de 10 kg`
4. `Karim`
5. `Coller dans l’assistant RH →`
6. `Voir le résultat`

#### devin.html · 2 / 2

1. `1952 · 90 / 100`
2. `Compléter le volume`
3. `450 tonnes · 85 / 100`
4. `Relire la fiche`
5. `Ouvrir la plaquette`
6. `Prendre dans la plaquette · 2011`
7. `Vérifier le volume`
8. `Non trouvé`
9. `Déposer au service qualité`
10. `Voir le résultat`

#### assemble.html · 4 / 4

1. `Envoyer à 140 clients`
2. `Ajouter un garde-fou`
3. `Utilise seulement les faits donnés. N’ajoute ni promotion ni lien de réservation.`
4. `Renvoyer à 140 clients`
5. `Voir le résultat`

### Vérifications

Sous Node, avec un DOM simulé, les 64 combinaisons de masquage, les 54 parcours de la fiche et les 3 cartes donnent les scores et nombres d’erreurs attendus. Contrôle de syntaxe et `git diff --check` effectués. Chromium n’a pas pu démarrer dans le bac à sable. Le rendu à 390 px et sur ordinateur, les cibles tactiles, le contraste, les animations et la navigation complète restent à valider dans le navigateur.
