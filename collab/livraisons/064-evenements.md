# 064 · Événements du prétest

**Critère 5 du 15 janvier 2027 en attente.** Le prototype écrit dans le navigateur. Aucun appel applicatif à `flushEvents` ne prouve une réception en base. Les cinq séances hors ligne restent sans remontée. La vague 0 sert à la recette et reste exclue des 30.

## Quels sept événements vérifier ?

Le [protocole](/home/user/site/docs/protocole-tests-utilisateurs.md) exige sept événements sans les énumérer. Le [suivi](/home/user/site/docs/kit-testeur/seuils-et-suivi.md) définit les mesures. Le [brief 045](../briefs/045-missions-par-le-moteur-et-mesure.md) donne dix noms et demande de brancher les sept gestes ci-dessous. C’est la liste proposée pour le contrôle, à confirmer avant la vague 0. Vérifier aussi les quatre signaux complémentaires pour éviter qu’une autre interprétation laisse un trou de mesure.

| Geste à reproduire | Nom en file et champs attendus | Chemin réel |
|---|---|---|
| Charger l’accueil | `landing_vue` · {} | `landing/landing.js`, `trackLanding` écrit directement dans la même file, sauf retour de suppression |
| Terminer le mini-jeu | `demo_terminee` · score sur 4 | Même fonction locale, hors moteur |
| Finir l’inscription | `inscription_terminee` · {} | `onboarding/app.js` appelle `track` si le moteur est présent. À déclencher après confirmation réelle du compte |
| Finir le niveau | `test_niveau_termine` · palier, manches = 3 | `positionnement/test.js` → `recordTestSession` → `test_session` traduit par `track`, hors mode démo |
| Commencer une mission | `mission_debut` · module | `missions/mission.js` ou `atelier/app.js` → `recordMissionStart`, si le tampon correspond à un module |
| Terminer une mission | `mission_terminee` · module, score, total, obtenue | `recordMissionResult` inclut les échecs. Le chemin `mission_complete` du moteur convertit valid en score 0 ou 1 sur 1 et en booléen obtenue |
| Passer un palier | `test_palier` · palier, reussi | `positionnement/test.js` appelle directement `track`. Le moteur sait aussi traduire `test_session` de type palier |

Dans [engine.js](../../prototypes/atelier/engine.js), les noms historiques sont traduits avant stockage. Ne jamais envoyer les deux noms pour une action.

| Signal complémentaire | Émission observée dans le code | Usage et manque |
|---|---|---|
| `revision_repondue` | `review_answer` → module, correct, etape | Une tentative par réponse. Il manque un identifiant stable de question pour établir la nouveauté |
| `reutilisation_declaree` | `reportReuse` → `reuse_report` → module, reused | Déclaration dans l’application. Utiliser la question 1 de J7 pour le seuil, sans cumul |
| `offre_interet` | `atelier/app.js` → `track` avec {} | Compter une personne au premier clic jusqu’à J14 inclus, sans paiement |
| `variante_mail` | `atelier/programme.js` au chargement de chaque page mail → variante = fiche ou logiciel | La page ouverte peut être rechargée. Vérifier la stabilité jusqu’à J2 inclus. Pour comparer les groupes, garder les totaux de la grille prévue par le protocole |

## Écarts à traiter avant le relevé

- **Modules.** La [migration](../../supabase/migrations/20261217010000_variante_mail.sql) accepte exactement `{"variante":"fiche"}` et `{"variante":"logiciel"}` pour le seul nom `variante_mail`. Les règles des dix autres noms restent inchangées. Même si l’ouverture passe, `champs_valides` refuse encore les débuts, fins, révisions et réemplois portant les modules du lot A. Ajouter en migration dédiée `m-reformule`, `m-fil`, `m-mes-mots`, `m-ton-metier`, `m-sans-ia`, `m-rapprochement` et tester les 14 modules ainsi qu’un inconnu. Une seule ligne refusée peut bloquer tout un lot.
- **Activité.** Fixer J0 au lancement de chaque vague en heure de Paris. Compter chaque compte une fois à J0 si `obtenue=true`. À J2 et J7 exacts, retenir une action en mission, révision ou palier. Un chargement peut produire un début sans geste et une sortie avant validation peut masquer une action. Instrumenter la première interaction effective en mission et en palier avec un signal fermé si nécessaire. Exclure les simples ouvertures et garder les refus de mesure inconnus.
- **Révisions.** Le moteur calcule 2, 7 puis 21 jours depuis le tampon puis la dernière réponse. Une réussite à J2 donne donc J9 pour la deuxième échéance. Ancrer les échéances sur le premier tampon, distinguer les reprises et attribuer à chaque question un identifiant de catalogue autorisé en base. Le moteur peut réutiliser la question initiale si une variante manque. À J7 depuis la mission, prendre la première réponse admissible par personne et mission. Isoler répétitions, identifiants absents et non-réponses.
- **Autres sources.** Le niveau en trois manches ne mesure pas le gain. Apparier à J14 les deux formes de huit défis sur une même échelle en logits, avec au moins cinq modules distincts validés. Relever « très déçu » dans la question 4 de J7 et les blocages après J6 dans le journal des problèmes. Documenter les manquants séparément par vague.

## Recette Supabase des 14 et 15 janvier

1. Appliquer les migrations dans l’ordre en recette puis exécuter [pgTAP](../../supabase/tests/rls.test.sql) jusqu’au rollback. Vérifier les deux variantes, les refus de champ absent, nul, imbriqué, libre, supplémentaire ou hors contexte et la limite de 2 Kio. Vérifier l’isolation de deux comptes, le refus d’usurpation, la lecture interdite aux clients, l’export et l’effacement du seul compte visé.
2. Sur iOS, Android et ordinateur, reproduire les sept gestes puis les quatre signaux, y compris échec, réussite et rechargement. Comparer file, requête et lignes reçues depuis un accès privilégié. Conserver hors dépôt un relevé agrégé par appareil et nom avec effectifs attendus, reçus, rejets et doublons. Vérifier les types et valeurs, sans copier les saisies.
3. Filtrer avant envoi par nom, clés, types et valeurs fermées. Le filtre générique de `track` laisse passer certaines chaînes courtes. Envoyer uniquement `nom` et `champs`. Exclure les essais en mode démo et les mesures refusées. La base attribue l’heure et l’identité à réception. Séparer les files par session pour qu’une connexion ou un changement de compte ne réattribue aucune ligne anonyme ou étrangère.
4. Simuler coupure, reprise après minuit à Paris, refus SQL, réponse perdue et action pendant l’envoi. `emile.evenements.v1` garde les 200 dernières entrées. Faire retourner explicitement `false` ou lever une erreur en cas d’échec dans `sendFn`, acquitter seulement après succès et prévoir une clé d’idempotence pour les reprises. Prévoir un horodatage d’action validé distinct de la réception pour classer les envois différés. D’ici là, signaler les jours incertains.
5. Rapprocher les totaux des actions connues et des incidents. Toute fuite, perte inexpliquée ou vérification inconnue reporte les invitations.
