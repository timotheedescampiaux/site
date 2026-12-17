# 066 · Recette

## Couverture

- Bureau et fins de mission — invitation propre à chaque variante, autres missions, retour anticipé, maintien du choix forcé et persistance du tampon après rechargement.
- Quatre pilotes — étapes 1, 2 et 3, production, focus, réussite directe, reprise, reçu et cas inédit. Les scénarios mobiles utilisent 320 px en réussite directe et 390 px en reprise.
- Courrier — quatre couples de réponse et de consigne en messagerie, rectification avant nouvelle demande, distinction entre exemple et dossier sur fiche. Même cas inédit, avec les six combinaisons couvertes sous Node. Une correction conserve le score du premier constat et ne déclenche aucun second tampon.
- Tableur — cinq formules et résultats, D4 vide avec formule, essais sur copie pour le stock inconnu, zéro et le seuil. Document — résumé, références, vérification page 14, portée de la conclusion et refus du dépôt après altération du texte ou d’un renvoi. Les erreurs intermédiaires ne donnent pas de tampon.

## Interfaces

Aucune signature publique ajoutée. Les tests exercent notamment Parcours.creer, constater, Courrier.monter, Courrier.essai, testerRubans(formuleD4), commandeValide(cellules, tests) et deposable(note, pageVerifiee, paragraphe). Le DOM réduit des tests Node reste privé au fichier de test.

## Vérifications et limites

Les 11 tests unitaires du lot passent. Les cinq fichiers JavaScript modifiés passent node --check et git diff --check. Playwright --list recense 136 tests dans huit fichiers pour les deux projets. Chromium non lancé. Le rendu, le toucher, le focus et les interactions réelles restent à confirmer.

La commande node --test tests/*.test.js réussit pour six fichiers sur sept. Les quatre premiers tests de tests/kit-simulation.test.js lisent encore mission.etapes dans synthese.js ou formule.js, désormais configurés avec guide. Ce fichier est hors du lot et reste intact. Pour rétablir ces tests indépendants, il faudra leur fournir des jeux de données propres au moteur de simulation.

Aucun changement de pilote ni de moteur. Aucun commit.
