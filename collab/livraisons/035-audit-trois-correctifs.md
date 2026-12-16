# 035 · Carnet, cartes et relecture

Branche `chatgpt/021-integration`, sans commit. Les changements se limitent à `prototypes/atelier/app.js` et `prototypes/atelier/programme-v4.css`. Le bureau Sous-main, les données et le calcul du verdict restent inchangés.

## Carnet

Sous 700 px, un feuillet rassemble la fiche et le modèle à copier quand celui-ci est débloqué. Les six onglets défilent horizontalement. Les flèches de 46 px et le compteur précèdent le feuillet. Le balayage et le clavier restent disponibles. La page tourne en 240 ms. Dès 700 px, la double page reprend au même numéro.

## Compte rendu

Jusqu’à 1 000 px, seuil existant du passage de l’atelier à une colonne, les quatre emplacements restent en haut pendant le choix. Chaque carte y apparaît sous un libellé court avec son pictogramme. Son nom accessible conserve la consigne entière. Une copie visuelle rejoint la cible en 320 ms. Le retour près du geste utilise la propriété `good` de la carte. Le message reste lisible 1,5 seconde, y compris en cas de retrait ou de main pleine.

À partir de 1 024 px, les notes en Kalam restent à gauche du mail. Si la hauteur disponible est insuffisante, elles défilent indépendamment au-dessus du pied fixe. En dessous, « Revoir les notes » ouvre un tiroir modal. Le même contenu en lecture seule passe d’une vue à l’autre.

## Contrôles

`node --check prototypes/atelier/app.js` et `git diff --check` passent. Un test temporaire avec DOM simulé a parcouru les 30 fiches débloquées, vérifié la présence du panneau de copie et le retour en double page, ajouté puis retiré les huit cartes, ouvert le tiroir et basculé en deux colonnes.

Chromium a été bloqué au démarrage par le bac à sable. La demande d’autorisation n’a pas abouti. Contrôles de rendu à faire par Claude dans Chromium avec les polices chargées :

- À 390 px, vérifier l’absence de débordement horizontal, les contrastes AA, les cibles de 44 px minimum, le balayage dans les deux sens et la copie. Tester aussi une fiche verrouillée et le passage de 699 à 700 px.
- Toucher les cartes du bas, remplir les quatre emplacements, tenter un cinquième ajout puis retirer une carte. Vérifier le trajet, la visibilité de la cible et la position du retour. Refaire le parcours avec réduction des animations, sans vol ni rotation.
- Ouvrir et fermer le tiroir au milieu du mail, tester Échap, puis agrandir de 1 023 à 1 024 px. Barrer la dernière ligne et vérifier que les notes et la correction restent accessibles au-dessus du pied.
