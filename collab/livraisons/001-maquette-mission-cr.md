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
