# Partie A · Ce que je voudrais apprendre et découvrir avec Émile

Par ordre de priorité, du point de vue cybersécurité et conformité.

1. Je veux savoir reconnaître les informations interdites dans une demande à l’IA.
2. Je veux savoir choisir un outil autorisé pour un document sensible.
3. Je veux savoir anonymiser un extrait et tester sa réidentification.
4. Je veux savoir repérer une instruction malveillante dans un document.
5. Je veux savoir limiter les droits d’un agent et valider ses actions.
6. Je veux savoir réagir après une divulgation accidentelle.
7. Je veux savoir vérifier dates, chiffres et sources avant envoi.
8. Je veux savoir distinguer historique, conservation et entraînement.
9. Je veux savoir protéger mon compte sur un poste partagé.
10. Je veux savoir exercer mes droits sur mes données.
11. Je veux savoir évaluer les biais d’un usage RH.
12. Je veux savoir quand signaler l’usage de l’IA.

# Partie B · Audit

## 1. Première impression en cinq lignes

Émile adopte une excellente approche pédagogique avec ses documents fictifs et ses exercices de vérification.  
Le mini-jeu sans connexion à une IA constitue un véritable avantage de confidentialité.  
La promesse de protection des données dépasse cependant les garanties techniques actuelles.  
Le projet Supabase présente de bonnes fondations, avec plusieurs lacunes importantes avant déploiement.  
**Mon verdict est favorable à la démonstration fictive, défavorable à une bêta collectant de vraies données en l’état.**

## 2. Problèmes à régler

Audit statique du code, des captures et des documents de conception. Les risques du futur serveur restent prévisionnels. Aucun test intrusif effectué.

| Gravité | Problème | Où | Pourquoi |
|---|---|---|---|
| **Bloquant** | Connexion par simple connaissance de l’adresse | `onboarding/app.js:114-138` | Toute personne utilisant le même navigateur peut retrouver un profil existant. Google et Apple sont simulés. |
| **Bloquant** | Comptes conservés en clair dans le navigateur | `onboarding/app.js:95,202` | Exposition sur ordinateur partagé et aux scripts exécutés sur cette origine. |
| **Bloquant** | Progression commune et fusion sans vérification du propriétaire | `engine.js:128-129`, plan technique §4 | Risque d’attribuer les résultats d’une personne à une autre. |
| **Bloquant** | Information RGPD insuffisante | `landing/index.html:262-263` | « Que deviennent mes données ? » explique le jeu mais oublie le compte, les scores, les destinataires, les durées et les droits. |
| **Bloquant** | Mentions légales absentes du pied de page | Accueil complet | Éditeur, responsable de publication et hébergeur non identifiés. |
| **Majeur** | Pseudo proposé à partir du prénom | `onboarding/app.js:161-163` | Contredit l’esprit de la promesse « Ton prénom et ton e-mail restent privés ». |
| **Majeur** | Chargement distant de Google Fonts | `landing/index.html:14`, onboarding, atelier, missions | Communication de métadonnées réseau à un tiers dès l’ouverture. |
| **Majeur** | Consignes transmises dans les URL | `engine.js:107-108` | Historique et journaux susceptibles de conserver le contenu. Aujourd’hui, l’exemple est fictif. |
| **Majeur** | Nombreuses constructions HTML dynamiques | `landing.js:75-127`, `positionnement/test.js:167` | Surface XSS à surveiller lors du raccordement au serveur. Aucune XSS exploitable confirmée dans les flux examinés. |
| **Majeur** | RLS limitée à la propriété des lignes | Plan technique §3 | Un utilisateur pourra modifier ses propres scores, résultats et indicateurs de consentement sans validation métier. |
| **Majeur** | Événements visiteurs incompatibles avec la RLS prévue | Plan bêta §3, plan technique ligne 71 | Avant authentification, `auth.uid()` est nul. Les événements d’acquisition ne pourront pas être enregistrés ainsi. |
| **Majeur** | Mesure interne supposée dispensée de consentement | Plan bêta §4 | L’exemption dépend des finalités et de la configuration effective. |
| **Majeur** | E-mail J+2 insuffisamment expliqué | Plan bêta §5, inscription | La promesse limite l’usage de l’adresse à la connexion et à la progression. |
| **Majeur** | Correction dangereusement permissive | `positionnement/defis.js:39-42` | Un article publié en ligne est accepté sans réserve. La correction peut laisser croire qu’un accès confidentiel devient partageable dans un outil autorisé. |
| **Majeur** | Faux sentiment de fiabilité | `landing.js:44-49,86-87,130` | Un jour sans heure suffit à valider le critère. Une heure inventée peut accompagner « rien d’inventé ». |
| **Majeur** | Évaluation de sécurité par mots-clés | `defis.js:196,272` | Mentionner une donnée confidentielle peut rapporter un point même si la consigne demande de la collecter. |
| **Mineur** | Notes de recherche présentées comme anonymes | `protocole-tests-utilisateurs.md:16` | Un code participant associé à des caractéristiques précises peut permettre une réidentification. |

Ces constats s’appuient notamment sur les [articles 5, 6, 13, 25, 28 et 32 du RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj/fra), les [règles CNIL relatives aux traceurs](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ) et les [obligations françaises d’information légale](https://entreprendre.service-public.gouv.fr/vosdroits/F37351?lang=fr).

## 3. Améliorations et changements proposés

S = petit changement, M = chantier intermédiaire, L = chantier structurant.

| Proposition précise | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Afficher « Démonstration locale. Utilise uniquement des informations fictives. » avant toute saisie. | Fort | S | `landing.js`, onboarding |
| Supprimer les faux comptes persistants et purger les anciennes données du prototype lors de la migration. | Fort | M | `onboarding/app.js` |
| Déployer les liens magiques avec expiration courte, usage unique, limitation des demandes et destinations autorisées. Uniformiser les réponses de connexion. | Fort | M | Plan technique §2 |
| Séparer le stockage par utilisateur, nettoyer à la déconnexion et demander confirmation avant d’importer une progression invitée. | Fort | M | `engine.js`, `paliers.js` |
| Rendre le prénom facultatif. Proposer un pseudo indépendant de l’identité. | Fort | S | `onboarding/app.js` |
| Publier confidentialité et mentions légales accessibles depuis chaque formulaire. Préciser finalités, bases légales, destinataires, transferts, durées, droits et recours CNIL. | Fort | M | Accueil et onboarding |
| Prévoir accès, export, rectification et suppression. Vérifier également Brevo, sessions, caches et sauvegardes. | Fort | L | Plan technique §3 |
| Héberger localement Literata et Figtree. | Moyen | S | Tous les HTML |
| Remplacer les interpolations dynamiques par `textContent` et des éléments DOM. Déployer une CSP restrictive et limiter les ressources tierces. | Fort | M | Scripts et hébergement |
| Remplacer le préremplissage par URL par « Copier la consigne », puis « Ouvrir mon assistant ». | Fort | S | `engine.js`, `app.js` |
| Restreindre les privilèges SQL, valider les JSON, borner les tailles et calculer côté serveur les scores ayant une conséquence publique. | Fort | L | Plan technique §3 |
| Tester systématiquement les accès invité, propriétaire et autre compte, y compris les fonctions RPC et la suppression. | Fort | M | Tests backend |
| Valider côté serveur les pseudos réservés et limiter les consultations de disponibilité. Isoler les informations communautaires dans une vue dédiée. | Fort | M | Schéma `profil` |
| Collecter uniquement des événements prédéfinis, sans texte libre. Séparer audience anonyme et progression nominative. | Fort | M | Plans bêta et technique |
| Documenter les traitements, contrats, sous-traitants, transferts éventuels et durées avant ouverture. Vérifier la restriction aux adultes annoncée. | Fort | M | `plan-beta.md` |
| Prévoir des choix indépendants et révocables pour rappels, entretiens et nouveautés. Conserver date et version de chaque accord. | Fort | M | `profil`, `app.js` |
| Remplacer la correction par « Aucun mot de passe dans une IA. Une publication accessible ne garantit pas le droit de la transmettre. » | Fort | S | `defis.js` |
| Conditionner « Prêt à envoyer » à la concordance avec les faits fournis. Retirer le tampon dès qu’une modification invalide le résultat. | Fort | M | `landing.js` |
| Créer une mission jouable de divulgation accidentelle avec arrêt du partage, alerte interne et traitement de l’incident. | Fort | M | `m-incident` |
| Créer un exercice où un document contient une instruction contradictoire. Enseigner la séparation entre contenu et consigne. | Fort | M | `m-injection` |
| Ajouter un Carnet « Sécurité » accessible gratuitement dès l’arrivée, même sans compte. | Fort | M | `carnet.js`, bureau |

**Point AI Act.** Le simulateur à règles et le calcul adaptatif observés ne suffisent pas à établir la qualification juridique de système d’IA. Avant une offre scolaire ou professionnelle, documenter cette qualification, la finalité de l’évaluation et ses conséquences. L’évaluation des acquis et certains usages RH figurent parmi les usages potentiellement à haut risque. Prévoir une contestation humaine et une analyse de nécessité d’AIPD. Émile peut contribuer à la maîtrise de l’IA prévue à l’article 4, sans garantir à lui seul la conformité d’une organisation. [Règlement européen sur l’IA, articles 3, 4, 6 et annexe III](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/fra).

## 4. Couverture de mes attentes

Je distingue les missions réellement jouables des intentions inscrites au catalogue.

| Attente | Couverture | Modules concernés |
|---|---|---|
| 1. Informations interdites | Partiellement | `m-collable`, corrections à revoir |
| 2. Outil autorisé | Partiellement | `m-autorise`, `m-confidentiel` |
| 3. Réidentification | Couverte | `m-collable`, défi « Anonyme, vraiment ? » |
| 4. Injection indirecte | Partiellement | `m-injection`, catalogue |
| 5. Droits des agents | Partiellement | `m-sousagents`, `m-connecteurs`, `m-agent-web` |
| 6. Divulgation accidentelle | Partiellement | `m-incident`, catalogue |
| 7. Vérification des faits | Couverte | `m-devin`, `m-recherche`, `m-chasse` |
| 8. Conservation et entraînement | Partiellement | `m-donnees`, `m-reglages`, `m-offres` |
| 9. Poste partagé | Non couverte | Module dédié à créer |
| 10. Droits RGPD personnels | Non couverte | Module dédié à créer |
| 11. Biais RH | Partiellement | `m-candidatures`, catalogue |
| 12. Transparence de l’usage | Partiellement | `m-mention`, catalogue |

**Bilan : 2 attentes couvertes, 8 partielles, 2 absentes.** Le catalogue est ambitieux. La priorité consiste à rendre jouables les protections déjà prévues.

## 5. Les trois décisions sur lesquelles je ne céderais pas

1. **Aucune véritable donnée de compte avant authentification et isolation fiables.** La suppression des anciens comptes locaux fait partie de cette exigence.
2. **Aucune ouverture externe sans information transparente et maîtrise des traitements.** Chaque donnée collectée doit avoir une justification et une durée de conservation.
3. **Aucune récompense pédagogique pour un comportement dangereux.** Les corrections de sécurité et les affirmations de fiabilité doivent être testées contre des contre-exemples.

### Compromis acceptables

- Conserver Supabase UE et Brevo, sous réserve de vérification contractuelle et technique.
- Garder une progression locale anonyme pour les visiteurs.
- Reporter Google, Apple et la Communauté après la bêta.
- Accepter des scores calculés localement tant qu’ils restent personnels, indicatifs et sans conséquence professionnelle ou scolaire.
- Reporter le bandeau de consentement si l’exemption applicable aux traceurs est effectivement démontrée.

**Ma recommandation finale : faire de la confidentialité une fonctionnalité visible d’Émile.** Une application qui enseigne les bons réflexes doit permettre de les pratiquer dès sa propre inscription.

Aucun fichier modifié.