# Livraison 001 — Un compte rendu fiable

La maquette s’ouvre dans `prototypes/atelier/index.html`. Elle suit les cinq étapes du brief sur la branche `chatgpt/001-maquette`.

- **L’enjeu** présente la mission, sa durée et la situation de départ.
- **Vérifier** propose trois classements pour chaque phrase, puis recueille la confiance avant de demander la correction au moteur. La correction affiche le verdict, l’explication, l’extrait source lorsqu’il existe et le retour de calibration prévu par le moteur.
- **Corriger** présente la demande d’origine et limite le choix au nombre de blocs autorisé. Chaque relance affiche le compte rendu renvoyé par le moteur, ses passages inventés et ses retours. Le joueur peut ajuster ses blocs et relancer ou emporter sa consigne après chaque essai.
- **Emporter** affiche la consigne réutilisable. Si l’accès au presse-papiers échoue, le bouton « Copier » sélectionne le texte pour la copie manuelle.
- **Fin** affiche le niveau renvoyé pour « Vérifier » et les huit domaines.

## Choix visuels

Le fond ivoire, le texte encre et le vert profond reprennent la direction de L’Atelier. Instrument Sans sert à la lecture, IBM Plex Mono aux repères et aux compteurs. Des polices système prennent le relais si Google Fonts est indisponible.

Les documents sont côte à côte sur écran large. Sur mobile, les notes passent sous le compte rendu et deux boutons permettent de circuler entre les documents pendant le classement. À la correction, l’extrait figure aussi directement sous la phrase, avec le même repère dans les notes. Un bref surlignage ocre associe les deux passages. Le libellé et le repère restent visibles avec la réduction des animations activée.

J’ai écarté le chronomètre, le glisser-déposer et les confettis. Les choix utilisent des boutons, des radios et des cases à cocher natifs, avec un focus visible. Le front délègue la correction, la relance, la consigne à emporter et la progression à `window.KenloEngine`.

## Vérifications et points à confirmer

- `node --check` passe sur les trois scripts chargés. Un contrôle Node du moteur couvre les deux écarts de calibration, un essai avec inventions, une relance réussie, la consigne et les huit domaines.
- Les principales paires texte/fond de la palette atteignent le seuil AA de 4,5:1. Le bord des contrôles sur fond clair atteint 3:1.
- Chromium a été bloqué au démarrage par le bac à sable et l’exécution hors bac à sable a été rejetée. Le rendu à 390 et 1280 px, le parcours clavier et tactile, la console et le presse-papiers restent à vérifier en navigateur.
- Le confort des allers-retours entre les sept phrases et les notes sur téléphone reste à évaluer en situation. La durée de cinq minutes est celle des données de la mission.

## Tour 1

- **Vérifier** se joue directement dans le compte rendu. Sur ordinateur, une barre à trois choix s’ouvre dans le texte. Sur mobile, les phrases défilent une à une, les choix restent en bas de l’écran et les notes s’ouvrent dans un volet. Le compteur suit le classement, chaque réponse peut être revue et la question de confiance apparaît dans la même vue.
- **Correction** affiche le score, puis les deux types de pièges, les contradictions et les affirmations absentes des notes. Le survol, le focus ou la sélection d’une phrase associe l’extrait à sa note. Les phrases confirmées et bien classées sont repliées par défaut.
- **Corriger** compare la première relance au compte rendu généré avec la demande d’origine, puis chaque relance à la précédente. Les inventions retirées sont barrées en ocre et les nouvelles lignes sont signalées.
- **Fin** récapitule les pièges repérés, présente la consigne à copier dans la Boîte à outils et affiche « Mission suivante » désactivé, avec « bientôt ». Les niveaux affichés proviennent du moteur.
- La barre de mission indique l’étape en cours. Les animations du classement, du score et de la comparaison respectent la préférence de réduction des animations.

Les trois scripts passent `node --check` et `git diff --check` passe. Une simulation DOM couvre les parcours ordinateur et mobile, du classement au niveau de fin. Chromium a été bloqué au démarrage par le bac à sable et la demande d’exécution hors bac à sable a été rejetée. Le rendu, le parcours au clavier et au toucher et la copie restent à vérifier en navigateur pour ce tour.

## Brief 002

- L’Atelier s’ouvre sur le tableau de bord avec le profil de démonstration. La carte « Reprendre » présente la prochaine mission. Les cinq paliers, l’objectif de la semaine, les huit parcours et la Boîte à outils reprennent les données de KenloEngine. Chaque parcours ouvre ses modules, avec le niveau, la compétence visée et le statut.
- L’ouverture de la mission présente la promesse, le public, les livrables et un exemple avant/après. L’enjeu précède directement « Commencer ». La barre suit six étapes. « Essayer » propose la consigne de démonstration, cinq outils d’IA et trois questions à cocher au retour. Gemini et Copilot demandent une copie avant ouverture. En cas de blocage du presse-papiers, le texte est sélectionné et le lien reste disponible après la copie manuelle.
- La fin de mission permet de revenir au tableau de bord. La simulation confirme le passage de 4 à 5 modules terminés sur 63 et de 2 à 3 outils. Le compteur hebdomadaire reprend la valeur du moteur, qui reste à 2 sur 3 dans cette démonstration.
- La carte ardoise, le fond ivoire et les teintes des parcours structurent l’accueil. Le corail indique l’action principale et l’ambre marque les validations. Les motifs sont dessinés en CSS. Les principales paires texte et fond contrôlées atteignent le seuil AA.
- Les quatre scripts passent `node --check` et `git diff --check` passe. Une simulation DOM couvre le parcours complet, dont la copie avant ouverture et l’actualisation du tableau de bord. Le bac à sable bloque Chromium au démarrage et la demande de lancement hors bac à sable a été rejetée. Le rendu à 390 et 1280 px, le clavier, le tactile, la console et le presse-papiers réel restent à vérifier en navigateur.
