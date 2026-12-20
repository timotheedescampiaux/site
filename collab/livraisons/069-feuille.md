# 069 · Feuille

La page `prototypes/missions/atelier-verifier.html` charge les styles locaux puis les quatre scripts classiques dans l’ordre du brief. Les deux autres fichiers sont `prototypes/missions/kit/atelier.js` et `prototypes/missions/kit/atelier.css`. Aucun lancement du moteur de mission, aucun envoi ni crédit de semaine.

## Signatures et raccordement

Le contrôleur démarre au chargement et n’ajoute aucun global. Il utilise `Capsule.monter(zone, {plans, fin, passer})`, puis `pause()` et `detruire()`, les données de `AtelierVerifier`, `AtelierRegles.composer(groupes, choix)` et `AtelierRegles.evaluer(cas, choix, lignes)`. Les signatures du contenu figurent dans `069-contenu-regles.md` dans cette copie.

La clé locale `emile:atelier:verifier:v1` contient un objet JSON. Le bureau peut lire uniquement `phase` (1 à 6) et `ficheVue` (booléen). La réouverture après consultation de la fiche ramène à celle-ci.

- `sousEtape` vaut capsule, demande, tour, ligne, retour, apercu, recu, debrief, composition ou fiche. `index` commence à zéro. `revision` indique le retour à l’aperçu.
- `demandes` contient les codes des tours engagés. `selection` conserve le choix guidé en attente. `choix` associe les lettres A à J aux codes retenus.
- `participation` devient vrai au premier dépôt complet de la note. Les objets `note` et `transfert` contiennent chacun `depot` (copie des codes du dossier), `initial` et `courant` (booléens ou null avant dépôt). `transfert.reprise` signale un nouveau dépôt après explication.
- Les textes sont reconstruits au rendu. Le dépôt vérifie les lignes du DOM. Le stockage indisponible laisse la session en mémoire. La consultation de la capsule en dépliant conserve la phase en cours.

## Vérifications

`node --check prototypes/missions/kit/atelier.js` et `node --test tests/atelier-verifier.test.js` réussissent. Les neuf tests du contenu et des règles passent aussi en exécution directe.

Essais Node avec DOM simulé et scripts locaux réels réussis pour P/V/Y avec cinq corrections, Q/W/Z réussi directement, altération et ajout de ligne, changement de demande, rechargement, transfert après échec, reprise autonome, retour à la fiche, consultation de la capsule, copie refusée et stockage bloqué.

Le bac à sable bloque Chromium et la demande d’autorisation a échoué. Le rendu à 320 et 390 px, le zoom, le parcours clavier et le focus réel restent à vérifier en navigateur. Les durées et abandons relèvent des essais observés.
