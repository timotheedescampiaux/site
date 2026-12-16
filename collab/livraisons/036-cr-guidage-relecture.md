# 036 · Guider la relecture du compte rendu

Branche `chatgpt/021-integration`. Modifications dans `prototypes/atelier/app.js` et `programme-v4.css`. Le tableau de bord et le moteur restent inchangés.

## Parcours

Le bandeau accompagne l’aperçu dès le premier brouillon, pour permettre de finir avec moins de quatre cartes. À la quatrième carte, la page ramène le bandeau dans la zone visible si nécessaire. Le bouton « Relire et rayer les erreurs → » reste dans la navigation fixe.

La relecture présente un exemple tiré de la note 7, une fois par session d’onglet, sans modifier les réponses. Le mode mouvement réduit garde la légende et le stylo fixes. Chaque phrase se raye et se rétablit au toucher ou au clavier. Le compteur et l’envoi suivent les erreurs trouvées. Les fausses alertes restent évaluées au verdict. L’envoi anticipé reste possible.

Après 20 secondes sans trouvaille, « Un indice » surligne la section et la note. Sur mobile, il ouvre les notes au bon endroit. Avec les quatre bonnes cartes, les indices renvoient aux notes 2 et 5. Pour le budget et le plan de conduite du changement, l’indice signale que l’ajout est absent des notes. Le bouton « Revoir les notes » défile avec la page.

## Vérifications

- `node --check prototypes/atelier/app.js` et `git diff --check` réussis.
- 163 sélections possibles testées dans chacune des deux dispositions avec le moteur réel, un DOM simulé et une horloge simulée. Les 326 parcours valident les fausses alertes, le délai demandé, les indices, la fin de relecture, l’annulation et le nettoyage du minuteur.
- Chromium bloqué par le bac à sable. La demande d’exécution hors bac à sable a échoué. Le rendu réel à 390 px et sur ordinateur, les contrastes, les dimensions tactiles et les animations restent à contrôler dans un navigateur sur `prototypes/atelier/index.html?mission=cr-fiable`.
