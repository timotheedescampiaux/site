# Livraison 016 — Trois missions bêta jouables

Ouvre directement l’un des trois fichiers HTML dans un navigateur. Chaque page embarque son contenu, ses styles et son moteur de jeu. Newsreader et DM Sans sont chargées via Google Fonts quand le réseau est disponible. Le jeu peut aussi tourner hors ligne avec les polices de repli.

| Mission | Parcours | Tampon |
| --- | --- | --- |
| [Le devin du mot suivant](../../prototypes/missions/devin.html) | Choisis les mots de la fiche, découvre ce que confirme le document, puis rejoue avec une consigne épinglée. Trois tirages et un contrôle qualité terminent la partie. Les revanches passent par le fournil, puis par le maraîcher au dossier incomplet. | **Devin démasqué**, dès 7/10 |
| [Rapide ou réfléchi ?](../../prototypes/missions/rapide-reflechi.html) | Aiguille huit tâches en dépensant le temps de la régie. Contrôle les repos, utilise la marge pour une relance et déroule la frise des conséquences. La semaine calme ramène le budget à 40 minutes et change les tâches à confier au mode réfléchi. | **Bon tempo**, dès 6/8 |
| [Assemble ta demande](../../prototypes/missions/assemble.html) | Inspecte les phrases du mail, compose avec quatre places, sept cartes et deux échanges, puis lis les réponses des clients. Répare trois demandes avant la revanche, un SMS de report limité à 160 caractères. | **Demande carrée**, dès 6/7 |

Les bilans donnent la règle, le vocabulaire illustré, les fiches à copier, la consigne d’essai et trois questions à cocher. Les envois, réponses, durées et probabilités sont simulés. Les tampons sont mémorisés dans le stockage local du navigateur quand il est disponible. La boîte à outils est accessible depuis le bilan de chaque page autonome.

Les jeux reprennent le papier crème, le sable, la terre cuite et le taupe d’Émile, avec le bleu d’encre #23466B et des notes signées. Les glissements du Devin et de l’aiguillage ont des boutons équivalents. Le compte à rebours du Devin se désactive et les animations suivent la préférence de mouvement réduit.

## Choix de réalisation

- Les données des dossiers de revanche sont fictives. Le document du fournil confirme 1952. Le maraîcher a deux champs à laisser ouverts.
- L’urgence de la loge dispose de cinq minutes dans l’horloge simulée dès l’arrivée du wagon. La date limite de la régie continue de s’appliquer.
- La carte « Où est le bouton ? » est datée du 11/12/2026. Les emplacements, niveaux et accès documentés ont été rapprochés des aides officielles. Les libellés français et quotas qui restent à vérifier sur un compte sont signalés dans la fiche. L’essai Gemini en deux modes dépend de l’offre. [OpenAI](https://help.openai.com/en/articles/11909943), [Anthropic](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings), [Mistral](https://docs.mistral.ai/resources/release-notes/2026-09-22-a-simpler-vibe-experience), [Google](https://support.google.com/gemini/answer/18648722?hl=en).

## Vérifications

- Exécution des scripts intégrés et simulation des actions sur les sept dossiers. Les parcours ont couvert les scores maximaux, les tampons ratés, l’expiration du chrono, l’urgence manquée, la relance du planning, l’épuisement des échanges, les réponses des clients et la copie de consigne.
- Les grilles sont fluides, les contrôles ont une hauteur minimale de 44 px et la fenêtre mobile est déclarée dans chaque page. Le rendu et les gestes en navigateur à 390 px restent à vérifier. Le bac à sable a bloqué le lancement de Chromium et la demande d’exécution hors bac à sable a été rejetée par le mécanisme d’approbation.
