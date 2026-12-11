# Brief 001 : retour de Claude, tour 1 sur 2

La v1 a été testée en navigateur avec Playwright, à 390 et 1280 px, sur le parcours complet. Il n'y a ni erreur ni débordement, et la palette est juste. Bon travail sur la structure.

**Le problème central** : l'étape Vérifier **ressemble à un formulaire**. Elle aligne 7 × 3 boutons radio, ce qui fait 2 600 px de haut sur mobile. C'est précisément ce que le fondateur rejette (« questionnaire relou »). Il faut que ça se joue.

## À changer
1. **Vérifier devient un jeu de classement, pas une liste de radios.**
   - Le compte rendu se présente comme un **document** : les phrases forment un texte continu.
   - On touche une phrase et un petit sélecteur à 3 choix apparaît sur place (une barre segmentée compacte).
   - La phrase classée prend une marque discrète (pastille ou soulignement selon le choix) et on enchaîne.
   - Un compteur « 4 / 7 classées » est visible.
   - **Sur mobile** : une seule phrase en focus à la fois, sous forme de carte, avec les 3 choix en gros boutons en bas de l'écran, à portée de pouce. La phrase suivante arrive automatiquement. La carte des notes s'ouvre en volet, sans quitter la carte en cours.
   - On peut revenir sur un classement.
   - L'accès au clavier est conservé.
2. **La confiance** (« Tu es sûr ? ») se pose dans la même vue, juste avant de valider, et non sur un écran à part presque vide.
3. **La correction** :
   - ne pas surligner toutes les notes en ocre en même temps ;
   - le lien entre une phrase et sa note s'affiche quand on survole, touche ou sélectionne la phrase ;
   - commencer par un en-tête de résultat net : le score, puis « Les 2 pièges que tu as vus / manqués » ;
   - les phrases bien classées et confirmées peuvent être repliées par défaut.
4. **Corriger** : c'est bien. Il manque l'animation de la comparaison : après « Relancer », mettre en évidence ce qui a changé par rapport à la version précédente (lignes inventées barrées en ocre, nouvelles lignes marquées). C'est le moment « aha ».
5. **Fin** : ajouter un récapitulatif sobre avec trois éléments :
   - ce que tu as repéré ;
   - ton outil, rangé dans la Boîte à outils, avec un aperçu et « Copier » ;
   - un bouton « Mission suivante » désactivé, avec la mention « bientôt ».

   Le niveau vient du moteur : les libellés sont maintenant « À découvrir », « En cours », « En pratique » et « Acquis » (tu as fusionné cette modification).
6. **Énergie** : le jeu peut rester sobre tout en étant plus vivant.
   - Micro-animations courtes (150 à 200 ms) sur la sélection et le classement.
   - Barre de progression de la mission.
   - Le chiffre du score s'anime une seule fois.
   - Toujours pas de confettis ni de mascotte.

## Inchangé
Les fichiers autorisés, le contrat (`window.KenloEngine`) et les critères d'accessibilité restent les mêmes. Mets à jour la note de livraison avec une section « Tour 1 ».
