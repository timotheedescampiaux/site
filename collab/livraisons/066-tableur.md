# 066 · Tableur

## Réalisation

`prototypes/missions/formule-v2.html` charge le socle et le guide avant la configuration. Le pilote utilise `missionV2({titre, scene, stamp, guide})` et conserve le tampon « Formule éprouvée ». Les textes et les deux formules suivent la synthèse.

Le choix du stock manquant complète la demande. L’Assistant local produit D2, puis le joueur recopie jusqu’en D6. « Compter zéro » propose les rubans sans inventaire et ouvre la correction avant le constat final. Le tableau précédent reste consultable sous un volet. « Attendre le relevé » laisse D4 vide à l’affichage avec sa formule consultable dans les outils. Le joueur teste ensuite trois stocks sur des copies avant de préparer la commande. Le reçu, le modèle et le cas inédit utilisent le socle. Le premier essai est indiqué dans `data-premier-essai` sur le volet du cas, absent avant validation et limité à la page courante.

## Signatures des scripts classiques

- `kit/formule.js` définit `reglesStock` et `commandeValide(cellules, tests) → boolean`. Les cinq objets `{formule, valeur}` sont dans l’ordre D2 à D6. Le prédicat exige les cinq formules recopiées et leurs résultats ainsi que les trois résultats de test.
- `kit/stock-guide.js` expose `monterStock(zone, parcours, regles, terminer)`. Le rappel `terminer(cellules, tests)` rend le bloc à corriger en cas d’échec. `testerRubans(formuleD4)` renvoie les résultats pour un stock vide, zéro et cinq. Le guide lit `stock` dans `apps.js` et utilise `calculer` et `recopier` de `calcul.js` sans modifier ces fichiers.

## Vérifications et limites

`node --check` réussi sur les deux scripts. Test Node en mémoire avec DOM et moteur de participation simulés, socle et calcul réels. Réussite directe et après correction, cinq valeurs, rejet de D4 sans formule, outils, test sans mutation, constat unique et premier essai réussi.

Chromium bloqué dans le bac à sable, demande d’autorisation échouée. Rendu à 320 et 390 px et sur ordinateur, zoom, toucher, navigation clavier et annonces vocales à vérifier en navigateur. Aucun appel à une IA ni envoi réel. Aucun commit.
