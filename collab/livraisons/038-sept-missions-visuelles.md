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

## Lot B · Régie, recherche, skills et sous-agents

Les quatre missions chargent le kit du lot A puis `lot-b.css` et `lot-b.js`. Les choix se font au toucher ou au clavier. En régie, changer un choix efface les décisions suivantes pour recalculer le budget. Dans la recherche, revenir sur une fiche retenue permet de libérer une place. Les fonctions `result()`, les données, les outils et le débrief sont conservés.

### Chemins gagnants pour Chromium

Commencer chaque parcours par `Suivant` → `Suivant` → `Suivant` → `Commencer`. Utiliser les noms accessibles exacts ci-dessous, dans l’ordre.

#### rapide-reflechi.html · 4 / 4

1. `Rapide · 2 min` → `Préparer le planning`
2. `Réfléchi · 10 min` → `Traiter la date`
3. `Ouvrir le courrier de la mairie · 5 min` → `Examiner le planning`
4. `Préparer le contrôle`
5. `Contrôler les deux · 6 min` → `Voir les besoins`
6. `Confirmer les renforts` → `Consulter la date`
7. `Transmettre à la régie` → `Voir le résultat`

#### recherche.html · 3 / 3

1. `Union européenne, avec un zoom France` → `Lire le rapport`
2. `Ouvrir la source` → `Écarter` → `Lire la fiche 2`
3. `Ouvrir la source` → `Retenir` → `Lire la fiche 3`
4. `Ouvrir la source` → `Écarter` → `Lire la fiche 4`
5. `Ouvrir la source` → `Retenir` → `Relire la diapo`
6. `Présenter` → `Voir le résultat`

#### skills.html · 3 / 3

1. `Tester le mail` → `Changer l’étiquette`
2. `Rédige le rapport hebdomadaire d’activité de l’équipe marketing, aussi appelé rapport hebdo, point de la semaine ou reporting du lundi.`
3. `Tester le rapport` → `Tester le mail` → `Tester le point de la semaine`
4. `Comparer les sorties` → `Voir le résultat`

#### sous-agents.html · 4 / 4

1. `Devis Tilleul` → `Lancer en parallèle` → `Cadrer la lecture`
2. `Relève le total TTC et cite la page du devis. Si le total manque, indique « non précisé ».`
3. `Relancer Orme` → `Ouvrir le devis Orme`
4. `1 080 € TTC` → `Comparer les offres`
5. `Tilleul` → `Voir le résultat`

### Vérifications du lot B

Sous Node avec un DOM simulé, 33 parcours de régie, 22 de recherche, 3 de skills et 24 de sous-agents donnent les scores et nombres d’erreurs attendus. Tests de changement de choix en régie et de remplacement de fiche réussis. `git diff --check` réussi. Le bac à sable a bloqué Chromium et la demande d’autorisation a échoué. Restent à vérifier dans le navigateur le rendu à 390 px et sur ordinateur, le contraste, les cibles, les animations et le parcours complet jusqu’au Carnet.
