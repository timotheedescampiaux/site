# Partie A · Ce que je voudrais apprendre et découvrir avec Émile

1. Je veux savoir protéger les secrets et les données avant de partager du code avec une IA.
2. Je veux savoir faire reproduire un bug à partir de traces anonymisées.
3. Je veux savoir transformer un besoin flou en critères d’acceptation testables.
4. Je veux savoir faire générer des tests qui détectent une régression.
5. Je veux savoir vérifier une proposition technique dans la documentation officielle.
6. Je veux savoir faire relire un diff et hiérarchiser les risques.
7. Je veux savoir comparer deux architectures sous contraintes de coût et de latence.
8. Je veux savoir choisir entre assistant, recherche approfondie et agent.
9. Je veux savoir créer une procédure réutilisable pour les revues de code.
10. Je veux savoir déléguer une tâche à un agent avec des droits limités.
11. Je veux savoir mesurer le gain réel d’une automatisation.
12. Je veux savoir rédiger un compte rendu de décision fidèle aux échanges.

# Partie B · Audit

## 1. Première impression en 5 lignes

Le prototype possède une vraie identité et une richesse fonctionnelle remarquable pour du JavaScript natif.  
Le moteur adaptatif est suffisamment indépendant pour être testé automatiquement dès aujourd’hui.  
La dette principale concerne la cohérence des données entre les différents écrans.  
L’architecture Supabase UE et Brevo est proportionnée à une bêta de 30 personnes.  
**Je valide la poursuite du développement, mais je déconseille l’ouverture des comptes réels en l’état.**

## 2. Problèmes à régler

Les gravités sont appréciées par rapport à l’ouverture de la bêta externe.

| Gravité | Problème | Où | Pourquoi |
|---|---|---|---|
| Bloquant | Comptes simulés et informations d’inscription conservées dans le navigateur | `onboarding/app.js:95-202`, `landing.js:174` | Aucune véritable séparation des identités. |
| Bloquant | Progression commune aux comptes d’un navigateur | `engine.js:120-137` | Deux personnes partageant un appareil peuvent hériter des mêmes acquis. |
| Bloquant | Fusion perdant des données | `engine.js:142-155` | Deux sessions distinctes sur deux appareils deviennent une seule. Les scores disparaissent. |
| Bloquant | Authentification incomplètement spécifiée | `plan-technique-comptes.md` §3-5 | Le pseudo est obligatoire en base alors que le lien magique précède son choix. Reprise après interruption indéfinie. |
| Bloquant | Suppression de compte et confidentialité encore à construire | `plan-beta.md` §4 | Les engagements prévus pour la bêta ne sont pas opérationnels. |
| Majeur | Lecture du programme modifiant la progression | `engine.js:201-220` | Consulter le bureau peut créer une session et la dater du mauvais jour. |
| Majeur | Comptabilisation différente selon la mission | `missions/mission.js:15-38`, `engine.js:351-362` | Les sept missions autonomes enregistrent principalement un premier tampon. Le compte rendu enregistre chaque fin. |
| Majeur | Jours et sessions confondus | `engine.js:262-273`, `app.js:322` | Deux sessions aujourd’hui comptent pour une seule dans le compteur hebdomadaire. |
| Majeur | Journée calculée en UTC, semaine en heure locale | `engine.js:167,265` | Objectif et série potentiellement incohérents autour de minuit. |
| Majeur | Stockage prétendument centralisé mais encore dispersé | `paliers.js`, `test.js`, `app.js`, `mission.js` | Remplacer `EmileStore` ne suffira pas pour synchroniser l’application. |
| Majeur | Deux référentiels pédagogiques | `programme.js`, `catalogue.js` | J’ai compté 8 parcours et 63 modules en V3, contre 16 et 193 en V4. Risque de recommandations divergentes. |
| Majeur | Progression haute inaccessible par la pratique actuelle | `engine.js:299`, `catalogue.js`, `paliers.js` | Huit missions maîtrisées rapportent 160 XP maximum. Référent commence à 720 XP et les tests s’arrêtent à Avancé III. |
| Majeur | Analytics incomplets | `engine.js:161`, plan bêta §3 | Pas de parcours mesurable de bout en bout. La politique SQL proposée exclut les événements anonymes. |
| Majeur | Absence de suite de tests automatisés versionnée | Dépôt courant | Les règles métier évoluent rapidement sans protection reproductible. |
| Majeur | Échecs de sauvegarde silencieux | `engine.js:128-137`, `mission.js:25` | Une réussite peut être affichée sans être conservée. |
| Mineur | Concentration excessive des responsabilités | `atelier/app.js`, 1 072 lignes | Navigation, rendu, progression et mission sont fortement imbriqués. |
| Mineur | Chargement perfectible | `atelier/index.html`, `landing/index.html` | Nombreux scripts, polices externes et catalogue complet de 64,7 ko bruts dès l’accueil. |
| Mineur | Documentation désynchronisée | `adaptatif.js:3`, `plan-beta.md`, plan technique | Ancien test de 15 défis, anciennes règles de niveau et anciennes clés de stockage encore documentés. |

**Vérifications réalisées en mémoire.** Les 512 combinaisons binaires du test initial produisent neuf défis distincts. Les 891 combinaisons testées sur onze paliers respectent le seuil de trois points. J’ai également reproduit la perte des scores, la fusion incorrecte des sessions et une révision réussie redevenant échouée après fusion.

## 3. Améliorations et changements proposés

Effort indicatif pour un développeur senior. S représente moins d’une journée, M une à trois journées, L davantage.

| Proposition précise | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Conserver le site statique et introduire progressivement les modules JavaScript ES | Fort | M | Tous les points d’entrée |
| Extraire un moteur métier pur avec horloge, stockage et identité injectables | Fort | L | `engine.js` |
| Créer une seule fonction `completeMission()` utilisée par les huit missions | Fort | M | `mission.js`, `engine.js` |
| Donner à chaque tentative un identifiant unique, une date, un module, un score et un résultat | Fort | M | `engine.js`, schéma SQL |
| Calculer sessions, séries et XP depuis ces tentatives dédupliquées | Fort | L | `engine.js` |
| Séparer stockage invité, démo et utilisateur authentifié. Nettoyer les données locales à la déconnexion | Fort | M | `EmileStore`, onboarding |
| Remplacer les sauvegardes aveugles par une synchronisation avec version attendue, reprise et gestion des conflits | Fort | L | Plan technique §4 |
| Garantir qu’une maîtrise acquise reste acquise lors d’une fusion | Fort | S | `mergeProgress()` |
| Unifier dates quotidiennes et hebdomadaires dans le fuseau choisi pour le compte | Fort | S | `engine.js` |
| Afficher « Progression enregistrée sur cet appareil, synchronisation en attente » en cas de panne | Fort | S | `app.js` |
| Prévoir lien expiré, renvoi, ouverture sur autre appareil, profil incomplet et reprise du pseudo | Fort | M | `onboarding/app.js` |
| Créer le profil après validation du pseudo. Contrôler format, disponibilité et noms réservés en base | Fort | M | SQL, onboarding |
| Tester les politiques RLS avec deux comptes distincts et une session anonyme | Fort | M | Migrations SQL |
| Limiter les événements à une liste de champs autorisés. Séparer mesure anonyme et progression authentifiée | Fort | M | `track()`, SQL |
| Mesurer jeu terminé, lien confirmé, pseudo choisi, test terminé, deuxième session, retours J1/J2/J7 | Fort | M | Landing, onboarding, atelier |
| Ajouter suppression effective du compte, purge locale et gestion des préférences de rappel | Fort | M | Fonction serveur, bureau |
| Générer programme, catalogue, recommandations et Carnet depuis une source unique contrôlée | Fort | L | `programme.js`, `catalogue.js` |
| Versionner la banque de défis et les règles de notation avec chaque placement | Fort | S | `adaptatif.js`, `test.js` |
| Ajouter tests unitaires avec `node:test` et parcours mobiles avec Playwright en intégration continue | Fort | M | Nouveau répertoire `tests/` |
| Charger les missions à la demande, héberger les polices localement, mesurer LCP, INP et CLS | Moyen | M | HTML, CSS, scripts |
| Introduire une mission développeur complète sur une régression avec dépôt fictif et tests exécutables | Moyen | L | Catalogue, missions |

### Plan technique recommandé

| Ordre | Chantier | Condition de passage |
|---|---|---|
| 1 | Stabiliser le modèle métier | Les huit missions utilisent les mêmes règles et passent les tests. |
| 2 | Unifier le stockage local | Aucun accès direct aux données métier hors de l’adaptateur. |
| 3 | Supabase UE, Brevo, authentification et RLS | Deux comptes isolés, lien expiré géré, suppression vérifiée. |
| 4 | Synchronisation | Deux appareils hors ligne peuvent rejouer leurs opérations sans perte ni doublon. |
| 5 | Analytics et rappels | Activation et retour mesurables sans collecter les textes saisis. |
| 6 | Recette mobile avec cinq personnes | Parcours complet autonome, progression retrouvée sur un second appareil. |

**Estimation indicative : 15 à 25 jours de développement**, hors contractualisation des prestataires, rédaction pédagogique et refonte graphique. Je différerais la Communauté et toute réécriture complète avec un framework.

## 4. Couverture de mes attentes

Je distingue les missions effectivement jouables des modules simplement inscrits au programme.

| N° | Attente | Couverture | Modules concernés |
|---|---|---|---|
| 1 | Secrets et données | Partiellement | `m-collable`, `m-injection`, `m-autorise` |
| 2 | Reproduction de bugs | Non couverte | Aucun exercice dédié |
| 3 | Critères d’acceptation | Partiellement | `m-assemble`, `m-raisonne` |
| 4 | Tests de régression | Non couverte | `m-copie` aborde une autre problématique |
| 5 | Documentation officielle | Partiellement | `m-source`, `m-recherche` |
| 6 | Relecture de diff | Non couverte | `m-agent-code` reste introductif |
| 7 | Comparaison d’architectures | Non couverte | Aucun exercice dédié |
| 8 | Choix des outils | Partiellement | `m-rapide`, `m-recherche`, `m-agent` |
| 9 | Procédure réutilisable | Partiellement | `m-skills`, `m-taskill` |
| 10 | Délégation contrôlée | Partiellement | `m-sousagents`, `m-stop`, `m-chantier` |
| 11 | Mesure des gains | Partiellement | `m-gain`, `m-temps`, `m-banc` |
| 12 | Compte rendu fiable | Couverte | `m-chasse`, `m-reunion` |

**Bilan : 1 attente couverte, 7 partiellement, 4 absentes.** Le socle généraliste est pertinent. Un parcours développeur spécialisé pourra enrichir ultérieurement l’offre professionnelle.

## 5. Les trois décisions sur lesquelles je ne céderais pas

1. **Une seule vérité pour la progression.** Chaque session doit être identifiable, persistée et synchronisable indépendamment de l’écran.
2. **Une séparation stricte des comptes.** Authentification réelle, isolation vérifiée, suppression complète et aucune collecte des contenus de travail.
3. **Des tests automatisés avant la bêta.** Positionnement, paliers, progression, fusion et parcours d’inscription doivent être reproductibles.

### Compromis acceptables

- JavaScript natif et architecture statique conservés.
- JSONB pour les agrégats de progression durant la bêta.
- Synchronisation différée avec état visible.
- Huit missions jouables initialement, si les limites du catalogue sont explicites.
- Analytics internes simples et entretiens qualitatifs prioritaires.

**Verdict final :** Émile mérite une consolidation technique ciblée. Son moteur pédagogique constitue déjà un actif solide. La priorité absolue est de rendre chaque progrès fiable et durable.

*Audit en lecture seule, sans modification de fichier. Vérifications fonctionnelles partielles en mémoire, sans déploiement Supabase ni mesure réelle des performances réseau.*