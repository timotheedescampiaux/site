# Audit 042 — Profil expert business

## Partie A · Ce que je voudrais apprendre et découvrir avec Émile

Par ordre de priorité.

1. Je veux savoir mesurer le gain net d’une tâche, relecture comprise.
2. Je veux savoir vérifier un compte rendu avant envoi.
3. Je veux savoir protéger les données d’un client.
4. Je veux savoir transformer une tâche récurrente en procédure testée.
5. Je veux savoir choisir un outil selon son coût et ses risques.
6. Je veux savoir comparer des concurrents avec des sources datées.
7. Je veux savoir contrôler une prévision de ventes dans un tableur.
8. Je veux savoir préparer un rendez-vous commercial.
9. Je veux savoir tester un prix auprès de prospects.
10. Je veux savoir déployer une pratique commune en équipe.
11. Je veux savoir démontrer mes acquis sur un cas inédit.
12. Je veux savoir préparer un dossier de levée fondé sur des preuves.

## Partie B · Audit

### 1. Première impression en 5 lignes

Émile possède une véritable identité de marque et une démonstration produit convaincante dès l’accueil.  
Le format court, les situations professionnelles et le Carnet constituent un positionnement commercial prometteur.  
Le produit donne davantage envie de jouer que de payer, faute de bénéfice premium identifiable.  
Le potentiel économique me paraît supérieur dans les écoles et les entreprises, sous réserve de démontrer les acquis.  
**Je financerais une expérimentation commerciale de trois mois. Je ne lancerais pas encore une levée institutionnelle.**

### 2. Problèmes à régler

| Gravité | Problème | Où | Pourquoi |
|---|---|---|---|
| Bloquant | Proposition payante indéfinie | `landing/index.html`, FAQ | « Une offre payante arrivera ensuite » empêche d’évaluer la valeur marchande. |
| Bloquant | Écart entre catalogue et disponibilité | `catalogue.js`, `programme.js` | 193 modules recensés, 16 parcours affichés, huit missions jouables. Risque de déception immédiate. |
| Bloquant | Comptes et mesure uniquement locaux | `onboarding/app.js`, `engine.js` | Impossible de mesurer correctement la rétention multidevice et les cohortes commerciales. |
| Bloquant | Aucun produit réellement achetable par un établissement | Accueil, « Écoles et entreprises » | Aucun pilote, tarif, formulaire commercial ou suivi collectif présenté. |
| Majeur | Cible initiale trop large | Accueil | Tous les actifs français constituent un marché potentiel, difficilement un segment d’acquisition rentable. |
| Majeur | Différenciation défendable insuffisante | Missions, Carnet | Les exercices et modèles de consignes restent reproductibles par les concurrents. |
| Majeur | Niveau insuffisamment validé | `test-positionnement.md` | Difficultés estimées par expertise et simulations. Une entreprise pourrait contester la fiabilité du diagnostic. |
| Majeur | Valeur professionnelle peu mesurée | `engine.js` | Le réemploi déclaré ne mesure ni temps économisé ni erreurs évitées. |
| Majeur | Acquisition potentiellement déficitaire | `plan-beta.md` | À 29 € TTC pour trois mois, la marge disponible pour acheter un client est limitée. |
| Majeur | Friction avant la première mission | Inscription, pseudo, test | Le pseudo prépare une communauté inexistante. Le test ajoute quatre minutes au parcours. |
| Majeur | Promesses parfois excessives | Bureau, `programme.js` | « En 30 secondes, sans qu’elle invente » expose la marque à une contradiction avec sa propre pédagogie. |
| Majeur | Maintenance éditoriale coûteuse | `verification-faits-2026-12.md` | Quatorze nuances corrigées sur huit missions. Le passage à 193 modules peut devenir très coûteux. |
| Majeur | Référentiels divergents | `programme.js`, `catalogue.js`, `plan-beta.md` | Ancienne progression, nouveaux paliers et identifiants réutilisés fragilisent les statistiques. |
| Mineur | Terminologie fluctuante | Accueil, bureau, résultat | Astuce, carte, session, mission, outil et palier compliquent l’explication commerciale. |

**Lecture concurrentielle**

| Concurrent | Avantage concurrentiel | Réponse stratégique d’Émile |
|---|---|---|
| [Projet Voltaire](https://aide.projet-voltaire.fr/s/article/le-suivi-des-statistiques) | Suivi pédagogique institutionnel | Construire une preuve de progression exploitable par les enseignants. |
| [LinkedIn Learning](https://www.linkedin.com/help/learning/answer/a7118820) | Distribution professionnelle et simulations interactives | Spécialisation dans les tâches professionnelles françaises. |
| [OpenClassrooms](https://openclassrooms.com/fr/courses/8531141-decouvrez-les-enjeux-de-l-ia-generative-pour-un-citoyen-europeen) | Catalogue pédagogique et partenariats académiques | Pratique quotidienne immédiatement réutilisable. |
| [Formations IA CPF, exemple Cegos](https://www.cegos.fr/formations/formation-de-formateurs/former-avec-lia-de-facon-efficace-et-responsable) | Financement et certification | Entraînement continu, accessible entre deux formations. |
| Assistants IA eux-mêmes | Conseils et exercices accessibles directement | Diagnostic indépendant, progression structurée et vérification des acquis. |

Le « Projet Voltaire de l’IA » constitue une excellente analogie pour les investisseurs. La promesse utilisateur doit rester centrée sur le travail quotidien.

### 3. Améliorations et changements proposés

| Proposition précise | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Cibler initialement les alternants du supérieur et les salariés administratifs. Tester deux pages dédiées. | Fort | M | `landing/index.html` |
| Conserver l’accroche validée et ajouter une preuve concrète du résultat obtenu. | Fort | S | `landing/index.html` |
| Afficher « 8 missions disponibles en bêta · 16 parcours prévus ». | Fort | S | `landing/index.html` |
| Remplacer « sans qu’elle invente » par « puis vérifie chaque engagement avant l’envoi ». | Fort | S | `programme.js` |
| Proposer un pseudo automatique modifiable ultérieurement. | Moyen | S | `onboarding/app.js` |
| Maintenir le test facultatif et mesurer son effet sur la première mission. | Fort | S | `bureau.js` |
| Présenter les avantages premium après la troisième mission, avec précommande remboursable. | Fort | M | `engine.js`, `bureau.js` |
| Donner accès gratuitement aux outils déjà gagnés, même après expiration. | Fort | M | `carnet.js` |
| Ajouter « Proposer Émile à mon école / mon équipe » après une réussite. | Fort | S | `app.js` |
| Créer deux pages institutionnelles proposant un pilote de quatre semaines. | Fort | M | `landing/` |
| Construire un tableau formateur avec invitations, participation et acquis agrégés. | Fort | L | Nouveau module atelier |
| Ajouter un cas inédit chronométré avant et après entraînement. | Fort | L | `positionnement/` |
| Mesurer le réemploi à J2 et J7, avec temps gagné et corrections nécessaires. | Fort | M | `engine.js` |
| Instrumenter inscription, activation, exposition au prix, achat et renouvellement. | Fort | M | `landing.js`, `engine.js`, serveur |
| Unifier le catalogue et versionner les identifiants pédagogiques. | Fort | M | `catalogue.js`, `programme.js` |
| Centraliser les informations changeantes sur les fournisseurs dans des fiches datées. | Moyen | M | `cartes.js`, `faits-a-verifier.md` |
| Reporter la communauté et privilégier les expérimentations institutionnelles. | Fort | S | `plan-beta.md` |

#### Modèle économique recommandé

Je conserve l’ordre freemium, écoles, entreprises, avec prospection institutionnelle dès la deuxième semaine conformément au plan de bêta.

Les montants institutionnels suivants sont mes hypothèses de test. L’avis 007 accessible contient le brief de tarification, sans les grilles finales.

| Offre | Prix à tester | Contenu |
|---|---:|---|
| Gratuit | 0 € | Diagnostic, premières missions, révisions, Carnet acquis |
| Individuel fondateur | 29 € TTC / 3 mois | Parcours disponibles, entraînement illimité, suivi détaillé |
| Individuel annuel | 79 € TTC / an | Accès complet après enrichissement du catalogue |
| École supérieure | 12 à 20 € HT / étudiant / an | Cohortes, diagnostic, bilan enseignant |
| Entreprise | 59 à 99 € HT / salarié / an | Parcours métier, suivi collectif, bilan des acquis |
| Pilote entreprise | 1 500 € HT | Quatre semaines, jusqu’à 30 salariés, restitution comprise |

À 79 € TTC annuels, avec une hypothèse de TVA à 20 % et de marge brute à 80 %, un abonné génère environ **53 € de marge brute annuelle**. Je viserais initialement un coût d’acquisition inférieur à 18 €.

Avec 3 % de conversion payante, cela autorise seulement 0,54 € d’acquisition par inscrit. La distribution organique et institutionnelle devient déterminante.

#### Métriques et financement

Les seuils suivants sont des objectifs expérimentaux, sans prétention de référence sectorielle.

| Indicateur | Seuil proposé |
|---|---:|
| Inscrits terminant une mission et conservant un outil avant J2 | ≥ 60 % |
| Inscrits actifs à J7 | ≥ 30 % |
| Activés déclarant un réemploi professionnel à J7 | ≥ 30 % |
| Précommandes effectives sur 30 bêta-testeurs | 3 encourageantes, 5 excellentes |
| Entretiens avec décideurs institutionnels | 15 |
| Pilotes payants sous 90 jours | 2 |

**Indicateur principal :** nombre hebdomadaire d’utilisateurs ayant réutilisé un outil dans une véritable tâche professionnelle.

À 30 participants, privilégier les observations individuelles et les motifs d’abandon. Reporter les tests A/B.

Je préparerais une levée après démonstration d’une rétention durable, de pilotes payants renouvelables et d’un coût de production pédagogique maîtrisé. Le principal actif défendable sera la qualité démontrée du référentiel d’évaluation.

### 4. Couverture de mes attentes

J’utilise le catalogue V4 effectivement chargé. Un module annoncé sans mission jouable constitue une couverture partielle.

| Attente | Couverture | Module et constat |
|---|---|---|
| 1. Gain net | Partiellement | `m-gain`, protocole prévu |
| 2. Compte rendu | Couverte | `m-chasse`, mission jouable |
| 3. Confidentialité | Couverte | `m-collable`, caviardage |
| 4. Procédure réutilisable | Couverte | `m-skills`, mise à l’épreuve |
| 5. Choix d’outil | Partiellement | `m-choisir-outil`, `m-licences`, `m-rapide` |
| 6. Concurrence | Partiellement | `m-concurrents`, `m-recherche` |
| 7. Prévisions commerciales | Partiellement | `m-prevision`, `m-budget` |
| 8. Rendez-vous commercial | Partiellement | `m-prospect`, `m-devin` |
| 9. Test de prix | Non couverte | Aucun module spécifique identifié |
| 10. Déploiement collectif | Partiellement | `m-pilote`, `m-biblio-equipe` |
| 11. Preuve des acquis | Partiellement | Révisions et tests de palier, validation empirique restante |
| 12. Levée de fonds | Non couverte | `m-pitch` couvre uniquement la présentation |

### 5. Les trois décisions sur lesquelles je ne céderais pas

1. **Faire payer rapidement.** Une précommande réelle renseigne davantage que cinquante intentions d’achat.
2. **Prouver le transfert au travail.** Les XP et les séries soutiennent l’engagement. Le réemploi et la qualité du résultat justifient le prix.
3. **Engager immédiatement les établissements.** Commencer par le supérieur et les alternants majeurs, avec des pilotes limités et mesurables.

**Compromis acceptables :** prix exact, nombre de missions gratuites, présence du pseudo, objectif quotidien, calendrier de la communauté et rythme de développement du catalogue.

**Verdict :** Émile mérite sa bêta. Sa priorité économique est désormais de démontrer que cinq minutes d’entraînement changent durablement une pratique professionnelle, et qu’un utilisateur ou une organisation accepte de payer pour ce changement.