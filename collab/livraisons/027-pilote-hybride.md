# Livraison 027 · Pilote hybride du compte rendu

La mission « Écrire un compte rendu avec l’IA » se déroule en quatre écrans.

1. L’enjeu reprend les trois titres du programme, avec des icônes et l’illustration du bureau.
2. Dans l’atelier, les cartes modifient la demande et le compte rendu simulé. Chaque invention peut être expliquée au toucher, au clic ou au survol. Le compteur et l’indicateur d’actions montrent quand la demande est prête.
3. L’essai réel fournit la consigne complète en lecture seule et cinq raccourcis. Gemini et Copilot s’ouvrent après la copie. La validation demande trois vérifications cochées.
4. Le résultat présente le tampon gagné ou en attente et range la consigne dans la boîte à outils dans les deux cas. « Faire l’essai » reprend directement l’étape réelle. Une mission différée reprend aussi à cette étape depuis le bureau tant que l’onglet reste ouvert.

## Fichiers touchés

- `prototypes/atelier/app.js` porte la navigation et les interactions du pilote. La consigne de l’essai est présentée dans un champ défilable et agrandissable pour garder l’écran court.
- `prototypes/missions/screens.css` ajoute les styles et les animations sous les classes du pilote.
- `collab/livraisons/027-pilote-hybride.md` consigne la livraison et les vérifications.

## Vérifications

Le scénario Node avec DOM simulé et moteur réel a couvert les quatre écrans avec les animations actives et réduites, la carte piège, la limite de trois cartes, le passage de trois à zéro invention, le verrou des actions, le retour arrière, l’ordre de la copie et de l’ouverture, le report, la reprise, la boîte à outils et le tampon. La syntaxe JavaScript et `git diff --check` passent.

Chromium a échoué au lancement dans le bac à sable et la demande de lancement hors bac à sable a été rejetée. Claude peut vérifier les points qui dépendent du navigateur.

- À 390 px, vérifier l’absence de débordement, les zones tactiles, les notes repliées, le balayage et la réponse sous les cartes. À 1280 px, vérifier les trois colonnes, le survol d’une invention et le rythme de la réécriture.
- Au clavier, vérifier le focus, les cartes, les explications et les cases. Au lecteur d’écran, vérifier l’annonce du compteur. Activer la réduction des animations et refaire un changement de carte.
- Dans un contexte sécurisé, vérifier la copie et l’ouverture effective des cinq assistants, en particulier Gemini et Copilot sur mobile. Vérifier le tampon et la consigne dans le bureau, puis refaire le parcours avec « Rejouer ».
