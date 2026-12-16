# Partie A · Ce que je voudrais apprendre et découvrir avec Émile

Mes attentes d’ingénieur ML et de consultant en IA générative, par ordre de priorité.

1. Je veux savoir distinguer une réponse plausible d’un fait établi.
2. Je veux savoir vérifier les affirmations à la source.
3. Je veux savoir protéger les données avant tout envoi.
4. Je veux savoir donner un objectif, des contraintes et un format testable.
5. Je veux savoir évaluer une solution sur des cas représentatifs et adverses.
6. Je veux savoir choisir entre modèle, recherche, calcul et règle déterministe.
7. Je veux savoir diagnostiquer les erreurs d’un RAG.
8. Je veux savoir borner les actions et les permissions d’un agent.
9. Je veux découvrir ce que MCP relie et ce qu’il ne garantit pas.
10. Je veux savoir estimer le coût par tâche réussie.
11. Je veux savoir distinguer résidence, contrôle et souveraineté des données.
12. Je veux savoir repérer et retester une consigne devenue obsolète.

# Partie B · Audit

## 1. Première impression en 5 lignes

Émile possède une excellente intuition pédagogique, celle de faire constater une erreur avant d’expliquer son origine.  
Les missions sur les sources, le caviardage et les sous-agents enseignent déjà de bons réflexes professionnels.  
Le catalogue réel dépasse le brief avec 16 parcours et 193 missions référencées, dont huit jouables.  
Le principal danger technique vient des simplifications qui transforment des probabilités en certitudes.  
**Mon verdict fin 2026 est favorable à une bêta corrigée, prématuré pour revendiquer une mesure fiable de compétence professionnelle.**

## 2. Problèmes à régler

| Gravité | Problème | Où | Pourquoi |
|---|---|---|---|
| **Bloquant** | Le jeu valide une réponse contenant une invention. | `landing/landing.js`, lignes 45-49 et 129 | Test reproduit avec « mail bref au client jeudi pour le devis ». Résultat obtenu à 4/4 avec 9 h inventé, puis tampon « Prêt à envoyer ». |
| **Bloquant** | « Sinon, elle invente » et « rien d’inventé ». | `landing/landing.js`, lignes 86-88, capture 6 | Une consigne complète réduit certains risques sans garantir la fidélité. Le premier apprentissage installe une fausse confiance. |
| **Majeur** | Simulation présentée comme une « Réponse de l’IA ». | Accueil, captures 6 à 8 | Le moteur utilise des expressions régulières et des textes préécrits. Le visiteur peut attribuer ces comportements à un véritable modèle. |
| **Majeur** | « L’IA ne sait pas, elle prédit » et « Elle est fiable pour structurer ». | `atelier/cartes.js`, ligne 22 | Confusion entre apprentissage prédictif et capacités du système complet. Une reformulation peut aussi altérer les faits. |
| **Majeur** | Les lignes `[INTERNE]` restent dans les notes transmises. | `atelier/cartes.js`, ligne 12 | Demander de les exclure du compte rendu ne protège pas leur confidentialité lors de l’envoi. |
| **Majeur** | Absence de véritable apprentissage du RAG. | `catalogue.js`, `m-questions-doc` | Exiger une citation ne permet pas de découvrir pourquoi le bon document n’a jamais été retrouvé. |
| **Majeur** | MCP décrit comme « la prise universelle », permettant de se brancher « à tout ». | `programme.js`, `m-mcp` | Le protocole organise les échanges entre composants compatibles. Les capacités disponibles et les autorisations restent distinctes. [Architecture MCP](https://modelcontextprotocol.io/docs/learn/architecture) |
| **Majeur** | Évaluation insuffisamment enseignée. | `catalogue.js`, `m-banc` | Cinq demandes réelles constituent un début. Il manque des résultats attendus, des cas limites et des critères de réussite reproductibles. |
| **Majeur** | Pourcentages de compétences excessivement précis. | `adaptatif.js`, lignes 69-76, capture 15 | Neuf défis pour cinq domaines permettent parfois un 100 % sur une seule observation. Les difficultés sont encore estimées par expertise. |
| **Majeur** | Progression supérieure inaccessible dans le prototype. | `engine.js`, lignes 300-305, `paliers.js`, `catalogue.js` | Huit missions rapportent au maximum 16 points. Référent I exige 72 points et les tests s’arrêtent à Avancé III. |
| **Majeur** | Coût réduit essentiellement aux licences. | `m-licences`, `m-choisir-outil` | Les appels multiples, les nouvelles tentatives, les outils et la validation humaine peuvent changer la rentabilité. |
| **Majeur** | Souveraineté trop peu approfondie. | `m-ouvert`, `m-choisir-outil`, plan technique | Hébergement européen, poids ouverts et maîtrise juridique répondent à des questions différentes. [ANSSI](https://cyber.gouv.fr/enjeux-technologiques/cloud/faq-qualification-secnumcloud/) |
| **Mineur** | Deux programmes coexistent. | `programme.js` v3, `catalogue.js` v4 | Les contenus, identifiants et recommandations risquent de diverger. MCP apparaît notamment sous deux identifiants. |
| **Mineur** | « Aucune affirmation fausse » donne une assurance excessive. | `verification-faits-2026-12.md` | La revue éditoriale ne couvre manifestement pas toutes les combinaisons produites par les simulateurs. |

**Actualité au 16 décembre 2026.** Le travail de veille est appréciable. J’ai notamment recoupé le changement de nom de Le Chat en Vibe auprès de [Mistral](https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe). Je conserverais les réserves de `faits-a-verifier.md` sur les versions et offres non confirmées. Mon contrôle externe est ciblé, sans revalidation exhaustive de chaque offre commerciale.

## 3. Améliorations et changements proposés

S correspond à une correction locale, M à une évolution pédagogique, L à une nouvelle mission ou fonctionnalité importante.

| Proposition précise | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Exiger le jour et l’heure attendus. Interdire le tampon tant qu’une invention subsiste. Tester les négations, contradictions et informations partielles. | Fort | M | `landing.js` |
| Afficher « Simulation pédagogique » et remplacer le tampon par « Brouillon à vérifier ». | Fort | S | `landing.js` |
| Remplacer l’astuce finale par « Donne les faits, précise le résultat attendu, puis vérifie les détails importants. » | Fort | S | `landing.js` |
| Introduire un dernier piège après le 4/4. Une date erronée subsiste malgré une excellente consigne. | Fort | M | `landing.js` |
| Écrire « Même en reformulant, une IA peut modifier un chiffre ou une réserve. Compare avec l’original. » | Fort | S | `cartes.js` |
| Ajouter « Retire les informations que cet outil n’est pas autorisé à recevoir » avant chaque modèle copiable. | Fort | S | `cartes.js`, `engine.js` |
| Créer « Le règlement introuvable ». Faire identifier successivement document absent, mauvaise version, passage ignoré et réponse infidèle. [Évaluation RAG](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators) | Fort | L | `catalogue.js`, `missions/` |
| Créer « Branche ton assistant ». Choisir le serveur MCP, les capacités nécessaires et les droits minimaux, puis refuser une permission superflue. | Fort | L | `m-brancher` |
| Prolonger les sous-agents avec budget maximal, arrêt, validation humaine et traitement des résultats contradictoires. | Fort | M | `sous-agents.html` |
| Transformer `m-banc` en comparaison à l’aveugle de deux solutions sur dix cas, dont trois difficiles, avec grille de correction. | Fort | L | `catalogue.js`, `missions/` |
| Ajouter un calculateur fictif du coût total divisé par le nombre de tâches acceptées, contrôle humain inclus. | Fort | M | `m-licences` |
| Faire comparer trois offres fictives selon hébergement, accès administrateur, conservation, sous-traitants et contrôle des clés. | Fort | M | `m-choisir-outil` |
| Afficher « 1 défi réussi sur 1, à confirmer ». Réserver les conclusions fortes aux observations répétées. | Fort | S | `adaptatif.js`, `test.js` |
| Mesurer en bêta le transfert sur une tâche inédite à J+7 et comparer ce résultat au placement initial. | Fort | M | `protocole-tests-utilisateurs.md` |
| Indiquer les paliers encore indisponibles et distinguer expérience accumulée et compétence démontrée. | Moyen | M | `engine.js`, `bureau.js` |
| Unifier les catalogues et associer à chaque affirmation volatile une source, une date de contrôle et une échéance de révision. | Fort | L | `programme.js`, `catalogue.js` |

## 4. Couverture de mes attentes

J’évalue la couverture réellement enseignée. Une mission annoncée sans exercice jouable constitue au mieux une couverture partielle.

| Nº | Attente | Couverture | Modules concernés |
|---|---|---|---|
| 1 | Plausibilité et vérité | Couverte | `m-devin`, `m-chasse` |
| 2 | Vérification des sources | Couverte | `m-recherche`, `m-source` |
| 3 | Protection des données | Couverte | `m-collable`, `m-autorise` |
| 4 | Consigne testable | Couverte | `m-assemble`, `m-skills` |
| 5 | Évaluation rigoureuse | Partiellement | `m-banc`, `m-skills` |
| 6 | Choix du bon outil | Partiellement | `m-rapide`, `m-limites`, `m-tableur` |
| 7 | Diagnostic du RAG | Non couverte | `m-questions-doc` est adjacent |
| 8 | Contrôle des agents | Partiellement | `m-sousagents`, `m-injection`, `m-stop` |
| 9 | Compréhension de MCP | Partiellement | `m-mcp`, `m-brancher` |
| 10 | Coût par tâche réussie | Non couverte | `m-licences` est adjacent |
| 11 | Souveraineté | Partiellement | `m-ouvert`, `m-choisir-outil` |
| 12 | Obsolescence et nouveaux tests | Partiellement | `m-veille-ia`, `m-banc` |

**Bilan : 4 attentes couvertes, 6 partiellement, 2 absentes.**

## 5. Les trois décisions sur lesquelles je ne céderais pas

1. **Aucune invention validée comme correcte.** Une simulation pédagogique doit respecter le principe qu’elle prétend transmettre.
2. **Aucune compétence avancée attribuée sans preuve suffisante.** Le positionnement reste indicatif tant que sa validité sur des tâches réelles demeure inconnue.
3. **Aucune délégation sans apprentissage du contrôle.** Permissions, confidentialité, vérification des résultats et possibilité d’arrêt doivent accompagner chaque usage agentique.

**Mes compromis acceptables.** Je conserverais les simulations déterministes, les sessions de cinq minutes, les neuf défis et l’absence de jargon en ouverture. Je reporterais les détails mathématiques du RAG, les architectures de modèles et les comparatifs tarifaires exhaustifs.

La priorité avant la bêta est de corriger le premier jeu. La priorité avant de vendre aux entreprises est de démontrer qu’un utilisateur formé par Émile prend de meilleures décisions face à une situation inédite.