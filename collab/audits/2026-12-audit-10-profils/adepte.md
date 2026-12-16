# Audit Émile — Profil 04 · Adepte de l’IA

**32 ans · Chef de projet · Utilisateur quotidien de ChatGPT et Claude · Déjà expérimenté avec les agents et les GPT personnalisés**

## Partie A · Ce que je voudrais apprendre et découvrir avec Émile

Par ordre de priorité, avant lecture du produit.

1. Je veux savoir construire un agent qui transforme un point projet en actions et attend mon accord avant publication.
2. Je veux savoir mesurer la qualité d’un assistant sur des cas de référence avant de modifier ses consignes.
3. Je veux savoir détecter les décisions contradictoires entre plusieurs sources et justifier chaque arbitrage.
4. Je veux savoir automatiser un reporting hebdomadaire sans doublons et reprendre après une erreur.
5. Je veux savoir sécuriser un agent contre les instructions cachées dans les documents.
6. Je veux savoir choisir entre conversation, projet, assistant personnalisé et agent selon le risque et le coût.
7. Je veux savoir bâtir une base documentaire à jour pour mon équipe.
8. Je veux savoir tester un planning sous contraintes et repérer le chemin critique.
9. Je veux savoir analyser les écarts budgétaires et vérifier les calculs.
10. Je veux savoir obtenir des données structurées validables pour mon outil de suivi.
11. Je veux savoir transférer une procédure de ChatGPT à Claude et comparer les résultats.
12. Je veux savoir mesurer le temps réellement gagné par mon équipe, relecture comprise.

## Partie B · Audit

### 1. Première impression en 5 lignes

L’univers graphique est soigné, identifiable et suffisamment professionnel pour me donner envie d’essayer.  
Le mail à décaler me fait immédiatement penser que l’application s’adresse aux débutants.  
Les parcours « Automatiser et déléguer » et « Piloter l’IA dans l’équipe » me réconcilient avec la promesse.  
Le test adaptatif, les procédures téléchargeables et les exercices sur les sous-agents éveillent ma curiosité.  
Je risque néanmoins d’épuiser le contenu intéressant en une soirée, sans raison professionnelle de revenir.

### 2. Problèmes à régler

| Gravité | Problème | Où | Pourquoi pour moi |
|---|---|---|---|
| Bloquant | Niveau Référent inaccessible dans le prototype. Huit missions maîtrisées rapportent au maximum 160 XP, contre 720 nécessaires. Tests plafonnés à Avancé III. | `engine.js`, `catalogue.js`, `paliers.js` | Mon objectif de progression est mathématiquement inaccessible. |
| Bloquant | 193 missions cataloguées, huit jouables, aucune de niveau Avancé ou Référent dans le catalogue V4. | `catalogue.js`, `programme.js` | Je m’inscris pour une profondeur que je ne peux pas encore explorer. |
| Majeur | Neuf des seize parcours n’ont aucune mission jouable. | `atelier/app.js`, `EMILE_JOUABLES` | Même « Piloter l’IA dans l’équipe » ne me permet pas de commencer. |
| Majeur | L’accueil propose uniquement de corriger un mail. | `landing/index.html`, capture 8 | Je peux quitter avant de découvrir les contenus avancés. |
| Majeur | Les quatre critères du jeu vérifient surtout des mots-clés. Une mauvaise date peut valider « Quand ». | `landing/landing.js`, `INGREDIENTS` | L’exercice censé combattre les inventions peut récompenser une information fausse. |
| Majeur | Inscription puis pseudo avant diagnostic. | `onboarding/app.js`, capture 13 | Je dois investir avant de savoir si Émile a quelque chose à m’apprendre. |
| Majeur | Autonome et Avancé partagent le même ordre de recommandation. | `engine.js`, `startingLevel`, `EMILE_ORDRE` | Mon diagnostic distingue mes compétences, mais la suite exploite peu cette finesse. |
| Majeur | Pourcentages par compétence sans nombre d’observations visible. | `positionnement/test.js`, capture 15 | Un 0 % sur un seul exercice peut donner une impression trompeuse de précision. |
| Majeur | Le test privilégie volontairement un placement prudent. | `docs/test-positionnement.md` | Je risque de devoir démontrer plusieurs fois des acquis déjà solides. |
| Majeur | Les missions avancées restent principalement guidées et simulées. | `skills.html`, `sous-agents.html`, `recherche.html` | Je veux produire, exécuter et éprouver une solution sur un cas inédit. |
| Majeur | Deux référentiels pédagogiques coexistent. | `programme.js` V3, `catalogue.js` V4 | Les niveaux et intitulés divergent. `m-sousagents` est notamment classé différemment. |
| Majeur | La progression valorise les cartes et révisions davantage que les résultats terrain. | `engine.js`, `getLevel()` | Je peux accumuler des XP sans démontrer une amélioration professionnelle. |
| Mineur | Sur mobile, l’illustration du bureau occupe beaucoup de place avant les parcours. | Captures 1, 3 et 12 | Je veux accéder rapidement aux missions spécialisées. |
| Mineur | Certaines missions multiplient les écrans introductifs. | `recherche.html`, capture 10 | Cliquer sur « Suivant » avec peu de contenu me fait décrocher. |
| Mineur | Le rappel est simulé et la série constitue la principale incitation au retour. | Capture 2 | Une nouvelle difficulté professionnelle me motive davantage qu’une flamme. |

### 3. Améliorations et changements proposés

Effort estimé relativement au prototype. S = léger, M = intermédiaire, L = développement conséquent.

| Proposition précise | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Ajouter dès l’accueil « Tu utilises déjà l’IA tous les jours ? Relève le défi avancé ». | Fort | S | `landing/index.html` |
| Proposer une seconde démonstration de 90 secondes où un agent produit un reporting erroné à partir de trois documents. | Fort | M | `landing/landing.js` |
| Contrôler la concordance avec les faits du scénario, notamment jeudi à 10 h. Signaler explicitement les contradictions. | Fort | S | `landing/landing.js` |
| Permettre de commencer le diagnostic anonymement et proposer l’inscription pour conserver le résultat. | Fort | M | `onboarding/app.js`, `positionnement/test.js` |
| Afficher « 8 missions disponibles aujourd’hui » et le nombre jouable par parcours. | Fort | S | `landing/index.html`, `atelier/app.js` |
| Ajouter un filtre « Jouables maintenant » et un accès « Défis avancés » au bureau. | Fort | S | `atelier/app.js` |
| Conserver les neuf défis, puis proposer une épreuve facultative de confirmation aux meilleurs scores. | Fort | M | `adaptatif.js`, `defis.js` |
| Afficher les résultats sous forme « 1 défi réussi sur 2 · estimation à confirmer ». | Fort | S | `positionnement/test.js` |
| Recommander selon les erreurs, les acquis et le métier. Expliquer chaque proposition en une phrase. | Fort | M | `engine.js`, `programme.js` |
| Développer en priorité `m-stop`, `m-injection`, `m-banc`, `m-nocode`, `m-gain` et `m-pilote`. | Fort | L | `missions/`, `catalogue.js` |
| Créer une mission fil rouge « Du comité projet au reporting automatisé », avec contradictions, validation humaine et reprise après échec. | Fort | L | `missions/` |
| Ajouter un mode « Sans indices » avec documents fictifs téléchargeables, livrable libre et grille de correction. | Fort | M | `missions/screens.js`, `mission.js` |
| Transformer la skill téléchargeable en exercice de validation sur cinq cas, dont deux exceptions inédites. | Fort | M | `skills.html`, `rapport-hebdo/` |
| Proposer une comparaison reproductible ChatGPT/Claude sur les mêmes entrées et critères. | Fort | M | `m-deux-ia`, `m-banc` |
| Unifier les métadonnées pédagogiques dans un référentiel généré unique. | Fort | M | `programme.js`, source de `catalogue.js` |
| Rendre explicites les paliers accessibles en bêta et créer une véritable épreuve de passage Référent. | Fort | L | `engine.js`, `paliers.js` |
| Ajouter au Carnet des modèles exportables, leurs limites, leur date de vérification et leurs variantes par outil. | Fort | M | `carnet.js`, `cartes.js` |
| Permettre de condenser les introductions et de passer directement à l’exercice. | Moyen | S | `missions/screens.js` |
| Remplacer une partie des révisions par un incident inédit à résoudre le lendemain. | Fort | M | `EMILE_REVISIONS`, `engine.js` |
| Mesurer à J7 le réemploi et le temps gagné, contrôle compris. | Fort | M | `plan-beta.md`, `engine.js` |
| Recruter un groupe distinct d’utilisateurs quotidiens ayant déjà configuré un assistant. Mesurer leur retour volontaire après trois missions. | Fort | S | `protocole-tests-utilisateurs.md` |

### 4. Couverture de mes attentes

Je distingue le contenu effectivement jouable des intentions du catalogue. Une mission simplement programmée ne suffit pas à valider une compétence.

| N° | Attente | Couverture actuelle | Modules concernés |
|---|---|---|---|
| 1 | Agent avec validation humaine | Partiellement | `m-sousagents` jouable ; `m-stop`, `m-agent-dossier` prévus. |
| 2 | Évaluation reproductible | Partiellement | `m-skills` teste des déclenchements ; `m-banc` prévu. |
| 3 | Arbitrage multisource | Partiellement | `m-recherche`, `m-sousagents` ; `m-versions` prévu. |
| 4 | Reporting robuste | Partiellement | `m-skills` ; `m-planif`, `m-nocode` prévus. Reprise et doublons à approfondir. |
| 5 | Instructions malveillantes | Partiellement | Défi `p-agent-mails` ; `m-injection` prévu. |
| 6 | Choix d’architecture | Partiellement | `m-rapide`, `m-skills` ; `m-choisir`, `m-assistant` prévus. |
| 7 | Base documentaire maintenue | Non couverte | `m-projets`, `m-biblio-equipe` prévus. |
| 8 | Planning et chemin critique | Non couverte | `m-retroplanning` prévu. |
| 9 | Contrôle budgétaire | Partiellement | Comparaison de devis dans `m-sousagents` ; `m-budget`, `m-total` prévus. |
| 10 | Sorties structurées validables | Non couverte | `m-import`, `m-pdf` voisins. Pas de validation explicite de schéma identifiée. |
| 11 | Portabilité entre assistants | Partiellement | `m-skills` ; `m-deux-ia` prévu. |
| 12 | Mesure du gain collectif | Non couverte | `m-gain`, `m-pilote` prévus. |

**Bilan personnel : 0 attente entièrement couverte, 8 partiellement couvertes, 4 non couvertes.** Le programme envisagé est beaucoup plus convaincant pour mon profil que le contenu actuellement disponible.

### 5. Les trois décisions sur lesquelles je ne céderais pas

**1. Me permettre de démontrer rapidement ce que je sais déjà.**  
Je veux rencontrer une difficulté réelle dès les premières minutes et pouvoir éviter les explications acquises.

**2. Faire de la compétence avancée une preuve observable.**  
Un agent correctement limité, une procédure qui résiste aux exceptions ou un rapport vérifiable constituent des preuves crédibles. Les XP peuvent les accompagner.

**3. Tenir une promesse transparente sur le contenu disponible.**  
Je préfère découvrir six excellentes missions avancées clairement annoncées que parcourir un vaste catalogue de « Bientôt ».

**Mes compromis acceptables**

- Des simulations, si les arbitrages sont difficiles et les conséquences réalistes.
- Des sessions de cinq minutes, avec possibilité de poursuivre sur un atelier de vingt minutes.
- Un placement initial prudent, si je peux rapidement le confirmer.
- Le pseudo, les séries et la collection de cartes, tant qu’ils restent secondaires.
- Une bêta au catalogue réduit, si elle propose régulièrement de nouveaux cas exigeants.

**Verdict — Je testerais Émile gratuitement. Je ne paierais pas encore.** La mission Skills et son dossier réutilisable constituent le meilleur début de preuve de valeur pour moi. Je deviendrais client si Émile m’apprenait régulièrement à concevoir des automatisations que je peux réellement confier à mon équipe et dont je sais contrôler les résultats.