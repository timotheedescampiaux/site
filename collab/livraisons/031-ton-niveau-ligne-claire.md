# 031 · Ton niveau — La ligne claire

Intégration sur `chatgpt/021-integration`, sans commit. [Ouvrir le bureau](../../prototypes/atelier/index.html).

## Changements

- **Bureau** — Le panneau blanc affiche les cinq niveaux, la phrase d’origine, les trois crans et les XP de `dashboard.palier`. La barre indique la progression bornée dans le cran courant. Au sommet, elle reste pleine avec « Dernier échelon atteint ! ». Le total grossit si les XP ont augmenté depuis le dernier affichage du bureau dans la même page. Les animations respectent la préférence de réduction des mouvements.
- **Bureau et parcours** — « À garder », étoile insécable, marges communes de 24 px et 16 px sur mobile, compteur hebdomadaire agrandi. Les missions jouables précèdent le chemin toujours visible. Les missions terminées restent accessibles avec « Rejouer ».
- **Compte rendu** — Trois lignes avec le risque en gras, étapes nommées et numérotées. Le verdict partage l’étape 3 avec la relecture. La hauteur réelle de la navigation fixe détermine l’espace en fin de page et la marge de défilement. Le verdict compte les réponses et présente les conseils avant les chiffres.
- **Styles de l’atelier** — Panneaux de 16 px, commandes de 10 px et ombres de relief réservées au papier. Modifications dans [app.js](../../prototypes/atelier/app.js) et [programme-v4.css](../../prototypes/atelier/programme-v4.css). Moteur et maquettes inchangés.

## Vérifications

`node --check prototypes/atelier/app.js` et `git diff --check` réussis. Tests Node avec DOM simulé réussis sur les 15 paliers du catalogue, les bornes et milieux de cran, le gain d’XP et les verdicts à zéro, une et trois réponses, conseil avant les scores. Les paliers hauts ont été simulés car les huit missions jouables ne permettent pas encore de les atteindre.

## À vérifier dans Chromium par Claude

À 390 et 1 280 px, contrôler les cinq libellés sur une ligne, le passage Découverte III → Pratique I, le retour au bureau après un gain et la réduction des mouvements. Sur le parcours Réunions, vérifier le lancement et l’opacité du chemin. En relecture, atteindre la dernière ligne au clavier puis vérifier le dégagement du pied de page quand les boutons passent sur deux rangées.
