# Partie A · Ce que je voudrais apprendre et découvrir avec Émile

1. Je veux savoir vérifier chaque affirmation dans une source.
2. Je veux savoir protéger les informations sensibles.
3. Je veux savoir formuler une demande exploitable.
4. Je veux savoir repérer mes erreurs et les corriger seul.
5. Je veux savoir reproduire un geste sans aide plusieurs jours après.
6. Je veux savoir appliquer ce geste à un vrai livrable professionnel.
7. Je veux savoir quand renoncer à l’IA.
8. Je veux savoir choisir l’outil adapté à la tâche.
9. Je veux savoir décomposer une tâche et contrôler chaque étape.
10. Je veux savoir interpréter mon niveau et choisir quoi retravailler.
11. Je veux découvrir comment pratiquer à mon rythme avec des aides accessibles.
12. Je veux savoir mesurer le gain de qualité et de temps.

# Partie B · Audit

## 1. Première impression en 5 lignes

Émile possède une excellente intuition pédagogique : faire pratiquer une compétence avant de l’expliquer.  
Le compte rendu constitue un exercice particulièrement pertinent, avec des erreurs réalistes et des conséquences professionnelles compréhensibles.  
Le Carnet offre une passerelle prometteuse entre apprentissage et travail quotidien.  
Le positionnement adaptatif est ambitieux, mais sa précision apparente dépasse les preuves disponibles.  
**Mon verdict : favorable à une bêta pédagogique instrumentée, prématuré pour revendiquer une mesure fiable de la maîtrise.**

## 2. Problèmes à régler

| Gravité | Problème | Où | Pourquoi |
|---|---|---|---|
| **Bloquant** | Une demande incomplète peut obtenir « Prêt à envoyer ». | `landing/landing.js`, `INGREDIENTS`, `when()`, `finish()` | « Écris un mail bref au client car le devis tarde, pour jeudi » satisfait les quatre critères, alors que le simulateur invente encore une heure. Émile récompense précisément l’erreur qu’il enseigne à éviter. |
| **Bloquant** | La progression par XP plafonne prématurément. | `atelier/engine.js`, `catalogue.js` | Huit missions maîtrisées rapportent 160 XP maximum. Autonome I exige 190 XP, Référent I 720 XP. Les tests permettent de contourner une partie du plafond, mais s’arrêtent à Avancé III. |
| **Majeur** | Le diagnostic par compétence donne une impression de précision excessive. | `positionnement/adaptatif.js`, `test.js`, capture 15 | Une seule réponse peut produire 100 %. L’interface ne précise ni le nombre d’observations ni leur difficulté. |
| **Majeur** | La recommandation exploite insuffisamment le diagnostic. | `engine.js`, `getDashboard()` | L’ordre dépend principalement du niveau global et des modules disponibles. Une faiblesse en protection des données ne déclenche pas systématiquement une remédiation ciblée. |
| **Majeur** | Un défi réussi peut valider un module entier. | `adaptatif.js`, `result()` | Reconnaître une bonne décision ponctuelle ne démontre pas la capacité à produire le livrable correspondant. |
| **Majeur** | Les tests de palier sont encore fragiles. | `adaptatif.js`, `test-positionnement.md` | Difficultés estimées par expertise. Selon les simulations internes, un joueur situé deux paliers sous la cible conserve 22 % de chances de réussir. |
| **Majeur** | La maîtrise repose sur une seule révision réussie. | `engine.js`, `getReview()`, `programme.js` | Un choix correct à J2 suffit à doubler les XP. Aucune preuve de rétention ultérieure ni de reproduction autonome. |
| **Majeur** | La révision est peu prioritaire visuellement. | `app.js`, `showDashboard()` | Elle arrive après le niveau, la semaine et la carte des parcours. Sur mobile, l’apprenant peut facilement l’ignorer. |
| **Majeur** | Le transfert professionnel reste essentiellement déclaratif. | `app.js`, `reportReuse()` | « Tu as resservi ton outil depuis ? » mesure l’usage déclaré, sans établir la qualité du résultat. |
| **Majeur** | Charge initiale contradictoire avec la promesse. | Accueil, pseudo, bureau, résultat | Une minute annoncée conduit à l’inscription, au pseudo, à quatre minutes de test puis à deux sessions de cinq minutes. Risque d’abandon avant le premier apprentissage consolidé. |
| **Majeur** | Lisibilité pédagogique inégale. | Captures 6, 9, 10 | Barre superposée au texte, dix-neuf petits repères sur une mission, navigation différente selon les exercices. La charge de navigation concurrence l’apprentissage. |
| **Mineur** | Plusieurs représentations du programme coexistent. | `programme.js`, `catalogue.js`, accueil | Ancien programme à huit parcours, catalogue actuel de 193 modules répartis en seize parcours, huit missions jouables. La profondeur perçue dépasse l’expérience disponible. |
| **Mineur** | Les indicateurs d’engagement se concurrencent. | `engine.js`, `bureau.js`, `app.js` | Deux sessions quotidiennes, série, objectif hebdomadaire, XP, cartes et paliers rendent la priorité difficile à identifier. |

**Vérification du positionnement.** J’ai exécuté les 512 suites possibles de neuf réponses binaires sur le moteur actuel. Dans 160 suites, « Choisir l’outil » n’est jamais évalué, et dans 32, « Protéger les données » ne l’est pas. Le code prévoit correctement « Non évalué ». Ces décomptes décrivent les branches possibles, sans estimer leur fréquence chez les utilisateurs réels.

## 3. Améliorations et changements proposés

| Proposition précise | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Conditionner « Prêt à envoyer » à l’absence d’invention, à la cohérence des faits et à la présence du jour **et** de l’heure. Retirer le tampon si la demande se dégrade. | Fort | S | `landing.js` |
| Après les quatre aides, proposer un second mail inédit sans boutons. Mesurer la réussite autonome. | Fort | M | `landing.js` |
| Introduire trois tentatives pédagogiques par geste : exemple expliqué, exercice avec indices facultatifs, production autonome sur un autre contexte. | Fort | L | `missions/*.html`, `mission-cr.js` |
| Après une erreur, demander une correction active avant de révéler la solution complète. Conserver le premier essai pour évaluer les progrès. | Fort | M | `mission.js`, `test.js` |
| Garantir une observation de chacun des cinq domaines pendant les neuf défis. Réserver les quatre autres observations à l’adaptation. | Fort | M | `adaptatif.js` |
| Remplacer les pourcentages fragiles par « 1 réussite sur 1 · à confirmer » ou « 2 réussites sur 3 · à consolider ». | Fort | S | `test.js` |
| Remplacer « validé » après le positionnement par « déjà repéré ». Réserver la maîtrise aux productions réussies et révisions différées. | Fort | M | `engine.js`, `adaptatif.js` |
| Recommander une mission à partir des erreurs observées, avec une justification visible. Exemple : « Tu as laissé passer une information confidentielle. Entraîne-toi à la masquer. » | Fort | M | `engine.js`, `bureau.js` |
| Constituer une réserve distincte de défis de palier, avec variantes inédites et contrôle des erreurs critiques. | Fort | L | `defis.js`, `adaptatif.js` |
| Calibrer les difficultés en bêta et comparer le classement à une production professionnelle évaluée indépendamment. | Fort | L | `test-positionnement.md`, protocole |
| Programmer des rappels à J2, J7 et J21, conformément au plan technique. Après erreur, proposer une variante dès le lendemain. | Fort | M | `engine.js`, `programme.js` |
| Placer la révision due dans la carte principale. Elle compte comme l’une des deux sessions quotidiennes. | Fort | S | `app.js` |
| Réserver « maîtrisée » à une réussite différée sans indice. Afficher auparavant « découverte », puis « pratiquée ». | Fort | M | `engine.js`, `carnet.js` |
| Recalculer les seuils accessibles en bêta et signaler explicitement les paliers encore indisponibles. | Fort | S | `catalogue.js`, `bureau.js` |
| Créer une mission « Au travail demain » : utiliser le modèle du Carnet, vérifier trois critères et déclarer la difficulté rencontrée, sans importer de document professionnel. | Fort | M | `carnet.js`, `app.js` |
| Reporter le pseudo à l’ouverture de la Communauté. Présenter la deuxième session comme un encouragement, avec possibilité de reprendre demain. | Moyen | S | `onboarding/app.js`, `app.js` |
| Uniformiser les étapes, proposer « Besoin d’un indice ? », permettre la reprise et annoncer « Étape 3 sur 5 » aux lecteurs d’écran. | Fort | M | `screens.js`, `mission.js`, CSS |
| Ajouter des cas où la meilleure décision consiste à travailler sans IA ou à solliciter un humain. | Fort | M | `programme.js`, missions |
| Tester à J7 une tâche inédite sans aide. Mesurer exactitude, autonomie, temps et erreurs critiques en complément de la rétention produit. | Fort | M | `protocole-tests-utilisateurs.md`, `plan-beta.md` |

**Changement audacieux :** faire du Carnet le cœur de la progression. Chaque outil gagné devient un défi de réutilisation dans une autre situation professionnelle. La collection matérialise alors des compétences effectivement mobilisables.

## 4. Couverture de mes attentes

J’évalue ici ce que l’apprenant peut effectivement pratiquer dans le prototype. Un module inscrit au catalogue constitue une intention pédagogique.

| Attente | Couverture | Modules et constat |
|---|---|---|
| 1. Vérifier les affirmations | Couverte | `m-chasse`, `m-devin`, `m-recherche` |
| 2. Protéger les informations | Couverte | `m-collable`, exercice de caviardage |
| 3. Formuler une demande | Couverte | `m-assemble`, `m-chasse`, mini-jeu |
| 4. Corriger seul ses erreurs | Partiellement | `m-chasse`, `m-relances` prévu |
| 5. Reproduire après plusieurs jours | Partiellement | Révisions des huit missions à J2 |
| 6. Produire un livrable professionnel | Partiellement | `m-chasse`, `m-skills`, Carnet |
| 7. Renoncer à l’IA | Partiellement | `m-collable`, `m-autorise` prévu, arbitrage général insuffisant |
| 8. Choisir son outil | Partiellement | `m-rapide`, `m-recherche`, `m-choisir-outil` prévu |
| 9. Décomposer et contrôler | Couverte | `m-skills`, `m-sousagents` |
| 10. Interpréter son niveau | Partiellement | Positionnement et paliers, remédiation insuffisante |
| 11. Pratiquer à son rythme | Partiellement | Navigation libre, aides et reprise à homogénéiser |
| 12. Mesurer les gains | Non couverte | `m-gain` prévu au catalogue |

## 5. Les trois décisions sur lesquelles je ne céderais pas

1. **Ne jamais récompenser une réponse factuellement incorrecte.** La confiance pédagogique d’Émile dépend de la cohérence entre ses enseignements et ses corrections.
2. **Distinguer activité, réussite assistée et maîtrise durable.** Une compétence maîtrisée nécessite une réussite autonome, différée, dans un contexte différent.
3. **Conserver un positionnement explicitement estimatif jusqu’à sa validation empirique.** Aucune comparaison publique des niveaux entre amis avant d’avoir établi leur fiabilité.

### Les compromis que j’accepte

- Conserver neuf défis et quatre minutes de positionnement, avec une fourchette et des résultats par domaine prudents.
- Garder les quinze paliers, les XP et la série quotidienne, à condition que l’erreur reste une occasion de progresser.
- Ouvrir la bêta avec huit missions seulement, en privilégiant leurs variantes, leurs révisions et leur transfert professionnel avant d’élargir le catalogue.

**Ma priorité pour la bêta : démontrer qu’une personne sait encore accomplir seule, sept jours plus tard, une tâche qu’elle ne maîtrisait pas auparavant.** C’est la preuve pédagogique la plus convaincante qu’Émile puisse apporter.