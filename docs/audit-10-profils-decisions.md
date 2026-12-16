# Audit à 10 profils : décisions et couverture des souhaits

État au 16/12/2026. Rapports complets et débat : branche `chatgpt/021-integration`, dossier `collab/audits/2026-12-audit-10-profils/`. Brief de l'audit : `collab/briefs/042-audit-10-profils.md`.

## 1. Méthode

1. **10 auditeurs.** ChatGPT (Codex) a joué 10 profils en parallèle, en lecture seule : utilisateur adepte de l'IA, utilisateur non adepte, expert IA, expert pédagogique, expert UI/UX, expert webmarketing, développeur full stack, expert cybersécurité, expert business et expert SEO/GEO.
2. **Souhaits d'abord.** Avant de lire le code, chacun a listé les 12 choses qu'il voudrait apprendre avec Émile. Cela fait 120 souhaits (§ 4).
3. **Audit.** Chacun a ensuite donné son impression, la liste des problèmes, ses propositions et la couverture de ses souhaits. Il a aussi nommé 3 décisions sur lesquelles il ne céderait pas.
4. **Débat.** ChatGPT a fait débattre les profils sur les 10 points de désaccord, en 2 tours par point.
5. **Arbitrage.** Claude a tranché (§ 2), mis en œuvre sa part et confié l'interface à ChatGPT (brief 043).

## 2. Les 10 arbitrages

Quand le débat contredisait une décision du fondateur, l'arbitrage garde l'intention du fondateur et retient la critique sous une forme compatible. Ces cas sont marqués ⚑.

| # | Sujet | Ce que voulait le débat | Décision retenue | Statut |
|---|---|---|---|---|
| P1 ⚑ | Pseudo | Le différer jusqu'à la Communauté | **Garder le pseudo à l'inscription** (demande du fondateur), mais le proposer **neutre** (adjectif + animal + 2 chiffres, jamais tiré du prénom), à **valider en un geste**, privé et modifiable. **Prénom facultatif.** | Brief 043 |
| P2 ⚑ | Première visite | Commencer par une mission, test facultatif, 1 session | **Le test reste mis en avant** (demande du fondateur). **Le test compte comme la 1re session**, donc le premier jour = test + 1 mission, soit environ 9 minutes au lieu de 14. Un lien « Commencer par une mission » est ajouté. Le premier défi joue l'« astuce 2 » promise. | Moteur fait · interface brief 043 |
| P3 ⚑ | Objectif quotidien | 1 session, la 2e facultative | **L'objectif reste à 2 sessions** (demande du fondateur). **Une seule session suffit pour la série.** Une révision compte comme une session. | Fait |
| P4 | XP et maîtrise | Séparer activité, niveau estimé et compétences prouvées | **Fait.** On affiche à part « Niveau estimé » (test) et « Entraînement : x XP sur 160 disponibles en bêta ». Les paliers inatteignables sont grisés avec la mention « arrive avec les prochains parcours ». Compétences : À confirmer → En bonne voie → **Solide** (3 révisions espacées). | Moteur fait · interface brief 043 |
| P5 | Mini-jeu « Prêt à envoyer » | Garder le 4/4 sans enseigner une fausse fiabilité | **Fait.** « Quand » ne compte que si le jour **et** l'heure sont ceux des notes (jeudi 10 h). Une heure ou un jour manquant, ou une date différente des notes, est surligné. Le tampon devient « Conforme à tes notes ». Il se grise si la demande redevient incomplète. Mention « Exercice fictif : aucune IA n'est appelée, rien n'est envoyé ». Astuce : « Puis relis : c'est toi qui envoies. » | Fait |
| P6 | Catalogue | Promouvoir les 8 missions jouables | « **8 missions jouables en bêta · 18 parcours en préparation** », avec un filtre « Jouables maintenant ». Le nombre de modules ne sert plus d'argument. | Brief 043 |
| P7 | Faire payer tôt | Bêta gratuite, offre montrée après la 3e mission | Bêta gratuite. **Après la 3e mission, un encart « Ce qui arrive après la bêta »** (prix testé autour de 29 € pour 3 mois) avec un bouton « Ça m'intéresse » qui est mesuré. Précommande réelle en phase 2. Réserve de Business notée : un clic n'est pas un achat. | Brief 043 |
| P8 | SEO et polices | Polices locales tout de suite, 8 fiches pendant la bêta | **Polices hébergées localement (fait).** Titre et description de la page d'accueil, Open Graph, JSON-LD, `noindex` sur les écrans personnels, `robots.txt`, page d'accueil Émile à la racine (fait). Les 8 fiches publiques seront publiées pendant la bêta. Le sitemap et l'URL canonique attendent le domaine définitif. | Partiellement fait |
| P9 | Confidentialité | Conditions d'ouverture | Pages « **Tes données** » et « **Mentions légales** » rédigées (versions de travail, champs éditeur à compléter). Prénom facultatif. Corrections de sécurité dans les défis (fait). Comptes réels, RLS testée et suppression **avant toute ouverture** (plan technique, étapes 5 à 8). | En cours |
| P10 | Social | Partage d'un défi fictif maintenant, comparaison plus tard | Bouton « **Défier un collègue** » après une mission réussie. Le message contient le titre de l'exercice et le lien, jamais le score ni le prénom. Classements et comparaison entre amis : après validation du diagnostic. | Brief 043 |

## 3. Autres corrections

### Faites par Claude
- **Moteur** (`atelier/engine.js`) :
  - le jour est calculé en heure locale, et non plus en UTC qui décalait la série autour de minuit ;
  - une mission détectée est datée au jour de son tampon, et non au jour de la lecture du bureau ;
  - la fusion de deux appareils ne perd plus une révision réussie ;
  - les révisions sont espacées à J2, J7 et J21, et une erreur fait revenir la question le lendemain ;
  - nouvelles fonctions `competence()`, `nextReviewAt()` et `recordTestSession()`.
- **Test de niveau** :
  - les 5 compétences sont toujours observées : un bonus favorise une compétence pas encore vue, et la dernière manche la force ;
  - 2 nouveaux défis « choisir » accessibles : « L'IA ou la calculatrice ? » et « Avec ou sans IA ? » ;
  - les résultats ne montrent plus de pourcentage : « Déjà repéré », « En bonne voie », « À travailler » ou « Pas encore observé » ;
  - date en heure locale.
- **Sécurité des défis** :
  - « Un article de presse publié » ne figure plus dans « je peux coller » ;
  - « Aucun mot de passe dans une IA » est ajouté ;
  - le critère « Les données » de la consigne d'assistant exige désormais une interdiction (« ne demande jamais… »), et plus un simple mot-clé.
- **Cartes et programme** :
  - « Marque [INTERNE] » devient « Retire ce qui ne doit pas sortir : l'IA lit tout ce que tu colles » ;
  - « l'IA ne sait pas, elle prédit » est nuancé ;
  - « sans qu'elle invente » devient « puis vérifie chaque engagement » ;
  - « MCP, la prise universelle » devient « ce qu'il relie, et ce qu'il ne garantit pas ».
- **Accueil** :
  - la barre collante ne recouvre plus le texte en fin de jeu ;
  - les mentions « tour de chauffe » sont remplacées par « test de niveau ».
- **Tests automatisés** : 12 tests `node:test` dans `tests/` (test de niveau, paliers, moteur). À lancer avec `node --test tests/*.test.js`.
- **`plan-beta.md`** : le 5 janvier 2027 est un mardi, la date est corrigée en lundi 4 janvier 2027.

### Restent ouverts (hors de portée du prototype)
- Authentification réelle, isolation des comptes, RLS testée avec 2 comptes, suppression effective, synchronisation avec gestion des conflits. Voir `plan-technique-comptes.md`, étapes 5 à 9. Le fondateur doit d'abord créer les comptes Supabase UE et Brevo.
- Événements anonymes avant connexion : la RLS prévue les refuse. Il faut une table d'audience séparée, sans identifiant.
- Une seule source pour le programme : `programme.js` (v3) doit disparaître au profit de `catalogue.js` (v4). Chantier M.
- Recalibrage du test sur les 30 bêta-testeurs (`test-positionnement.md` § recalibrage).
- Pages publiques des 8 missions (SEO), pages écoles et entreprises, pilote à 1 500 € HT (Business).
- Qualification AI Act de l'évaluation avant toute offre école ou entreprise (Cyber).

## 4. Couverture des 120 souhaits d'apprentissage

**Règle.** Chaque souhait est relié à au moins un module du programme v4 (`docs/programme-v4.md`) ou à une fonction du produit. Quand rien ne le couvrait, un module a été ajouté. **42 modules ont été ajoutés**, ainsi que 2 parcours :
- **17. Produit et technique** (13 modules) ;
- **18. Marketing et visibilité** (13 modules) ;
- 16 modules répartis dans les parcours existants.

Le catalogue passe de 193 à **235 modules** et de 16 à **18 parcours**. Un module « au programme » n'est pas encore une mission jouable : 8 missions le sont aujourd'hui.

Légende : ✚ = module ajouté pour ce souhait · ⚙ = couvert par une fonction du produit · ✎ = tâche d'un module existant précisée.

### Utilisateur adepte
| Souhait | Couvert par |
|---|---|
| 1. Agent qui transforme un point projet en actions et attend mon accord | m-chantier, m-agent-dossier, m-stop |
| 2. Mesurer la qualité d'un assistant sur des cas de référence | ✚ m-eval, m-banc |
| 3. Décisions contradictoires entre sources | ✚ m-contradictions, m-3versions |
| 4. Reporting hebdomadaire sans doublons, reprise après erreur | ✎ m-planif, m-import |
| 5. Agent protégé contre les instructions cachées | m-injection, ✚ m-mcp |
| 6. Conversation, projet, assistant ou agent ? | m-choisir, m-projets, m-assistant, m-agent-web |
| 7. Base documentaire à jour pour l'équipe | ✚ m-rag, m-biblio-equipe |
| 8. Planning sous contraintes, chemin critique | m-rapide, m-retroplanning |
| 9. Écarts budgétaires et calculs vérifiés | m-budget, m-total, m-commente |
| 10. Données structurées validables | m-pdf, m-nettoie |
| 11. Transférer une procédure de ChatGPT à Claude | ✚ m-portabilite, m-skills |
| 12. Temps réellement gagné, relecture comprise | m-gain, m-temps |

### Utilisatrice non adepte
| Souhait | Couvert par |
|---|---|
| 1. Ce que je dois garder pour moi | m-collable, m-clients-tableur |
| 2. Essayer sans toucher aux vrais dossiers | ⚙ exercices fictifs annoncés (« rien n'est envoyé »), m-copie |
| 3. Repérer un montant, une date ou un calcul faux | m-total, m-source, défi « Le total de l'IA » |
| 4. Ce qui reste de mon ressort, l'utilité de mon métier | ✚ m-ton-metier, ✚ m-sans-ia |
| 5. Démarrer sur mon téléphone | ✎ m-telephone (de l'ouverture à la 1re question) |
| 6. Demander avec mes mots, même avec des fautes | ✚ m-mes-mots, m-vocal |
| 7. Corriger une mauvaise réponse sans recommencer | m-relance |
| 8. Relance de facture ferme et polie | m-impaye |
| 9. Échéances et pièces manquantes dans des mails | m-fil, m-mail-tri |
| 10. Comparer deux listes de règlements | ✚ m-rapprochement |
| 11. Faire expliquer une formule de tableur | m-formule, m-fichier-herite |
| 12. Garder une demande utile sur mon téléphone | m-biblio, m-telephone, ⚙ Carnet |

### Expert IA
| Souhait | Couvert par |
|---|---|
| 1. Plausible ou établi | m-devin, m-actu |
| 2. Vérifier à la source | m-source, m-recherche |
| 3. Protéger les données | m-collable, m-confidentiel |
| 4. Objectif, contraintes, format testable | m-assemble, ✚ m-criteres |
| 5. Évaluer sur des cas représentatifs et adverses | ✚ m-eval, m-banc |
| 6. Modèle, recherche, calcul ou règle | ✚ m-sans-ia, m-limites, défi « L'IA ou la calculatrice ? » |
| 7. Diagnostiquer un RAG | ✚ m-rag |
| 8. Borner un agent | m-stop, m-connecteurs |
| 9. Ce que MCP relie et ne garantit pas | ✚ m-mcp |
| 10. Coût par tâche réussie | ✚ m-cout-tache, m-licences |
| 11. Hébergement, contrôle, souveraineté | ✚ m-souverainete |
| 12. Consigne devenue obsolète | ✚ m-consigne-perimee |

### Expert pédagogique
| Souhait | Couvert par |
|---|---|
| 1. Vérifier chaque affirmation | m-source, m-chasse |
| 2. Protéger les informations sensibles | m-collable |
| 3. Demande exploitable | m-assemble |
| 4. Repérer mes erreurs et corriger seul | m-relis-contre, ⚙ corrections détaillées des défis |
| 5. Refaire le geste plusieurs jours après | ⚙ révisions espacées J2, J7, J21 |
| 6. L'appliquer à un vrai livrable | ⚙ « Refais-le dans ton outil » + Carnet, ⚙ question de réemploi |
| 7. Quand renoncer à l'IA | ✚ m-sans-ia, m-limites |
| 8. Choisir l'outil adapté | m-choisir, m-choisir-outil |
| 9. Décomposer et contrôler chaque étape | m-decoupe, m-doc-long |
| 10. Comprendre mon niveau et quoi retravailler | ⚙ niveau estimé distinct des XP, compétences lisibles, mission conseillée |
| 11. Pratiquer à mon rythme, avec des aides accessibles | ⚙ objectif de 2 sessions mais série à 1 session, indices après 20 s, m-accessible |
| 12. Gain de qualité et de temps | m-gain, m-temps |

### Expert UI/UX
| Souhait | Couvert par |
|---|---|
| 1. Anonymiser des verbatims | m-verbatims, m-collable |
| 2. Relier chaque conclusion à une observation | ✎ m-verbatims |
| 3. Affirmations inventées dans un audit | m-devin, m-hors-domaine |
| 4. Tâche mobile avec contraintes et critères | ✚ m-criteres |
| 5. Test utilisateur sans orienter | ✚ m-test-utilisateur |
| 6. Hiérarchie d'un écran à partir d'une capture | ✚ m-capture |
| 7. Accessibilité automatisable ou humaine | ✚ m-accessibilite, m-accessible |
| 8. Erreurs de formulaire utiles | ✚ m-formulaire |
| 9. Charge cognitive de deux parcours | ✚ m-charge |
| 10. Réunion → décisions et actions | m-transcript, m-chasse |
| 11. Outil pour analyser des maquettes | ✚ m-capture, m-banc |
| 12. Procédure d'audit réutilisable | m-skills |

### Expert webmarketing
| Souhait | Couvert par |
|---|---|
| 1. Verbatims → promesse vérifiable | ✚ m-promesse |
| 2. Une page par intention | ✚ m-landing, m-page-web |
| 3. Où les visiteurs abandonnent | ✚ m-entonnoir |
| 4. Activation mesurable | ✚ m-activation |
| 5. Retour par cohorte et canal | ✚ m-cohortes |
| 6. Séquence de bienvenue selon l'usage | ✚ m-sequence |
| 7. Protéger les données clients | m-clients-tableur |
| 8. Coût par utilisateur actif par canal | ✚ m-canaux |
| 9. Un cas client en posts et vidéos | ✚ m-decliner, m-post, m-script-video |
| 10. Chiffres et sources d'une campagne | m-source, m-chiffres-diapo |
| 11. Recommandation utile et son effet | ✚ m-reco |
| 12. Bilan hebdomadaire automatisé et validé | m-planif, m-chantier |

### Développeur full stack
| Souhait | Couvert par |
|---|---|
| 1. Secrets avant de partager du code | ✚ m-code-secrets |
| 2. Reproduire un bug depuis des traces | ✚ m-bug |
| 3. Critères d'acceptation testables | ✚ m-criteres |
| 4. Tests de régression | ✚ m-tests-regression, m-copie |
| 5. Vérifier dans la documentation officielle | ✚ m-doc-officielle, m-source |
| 6. Relecture de diff | ✚ m-diff |
| 7. Comparer deux architectures | ✚ m-archi |
| 8. Assistant, recherche approfondie ou agent | m-choisir, m-recherche, m-agent-web |
| 9. Procédure de revue de code | ✚ m-revue-code, m-skills |
| 10. Agent aux droits limités | m-stop, m-agent-code, ✚ m-mcp |
| 11. Gain d'une automatisation | m-gain |
| 12. Compte rendu de décision fidèle | m-chasse, m-transcript |

### Expert cybersécurité
| Souhait | Couvert par |
|---|---|
| 1. Informations interdites | m-collable, défi « Je colle ou pas ? » corrigé |
| 2. Outil autorisé pour un document sensible | m-autorise, m-confidentiel |
| 3. Anonymiser et tester la réidentification | m-collable, défi « Anonyme, vraiment ? » |
| 4. Instruction malveillante dans un document | m-injection |
| 5. Limiter les droits d'un agent | m-stop, m-connecteurs, ✚ m-mcp |
| 6. Réagir à une divulgation accidentelle | m-incident |
| 7. Dates, chiffres et sources avant envoi | m-source, ⚙ mini-jeu (date conforme aux notes) |
| 8. Historique, conservation, entraînement | m-reglages, m-donnees |
| 9. Compte sur un poste partagé | ✚ m-poste-partage |
| 10. Exercer mes droits sur mes données | ✚ m-mes-droits, ⚙ page « Tes données » |
| 11. Biais d'un usage RH | m-candidatures, m-annonce-poste |
| 12. Quand signaler l'usage de l'IA | m-mention |

### Expert business
| Souhait | Couvert par |
|---|---|
| 1. Gain net, relecture comprise | m-gain, ✚ m-cout-tache |
| 2. Vérifier un compte rendu | m-chasse |
| 3. Données d'un client | m-clients-tableur |
| 4. Tâche récurrente → procédure testée | m-skills |
| 5. Outil selon coût et risques | m-choisir-outil, m-licences |
| 6. Concurrents avec sources datées | m-concurrents |
| 7. Prévision de ventes dans un tableur | m-prevision |
| 8. Rendez-vous commercial | m-prospect |
| 9. Tester un prix | ✚ m-test-prix |
| 10. Déployer une pratique en équipe | m-pilote, m-biblio-equipe, m-charte |
| 11. Démontrer mes acquis sur un cas inédit | ⚙ tests de palier (défis jamais vus), révisions J21 |
| 12. Dossier de levée fondé sur des preuves | ✚ m-dossier-preuves |

### Expert SEO/GEO
| Souhait | Couvert par |
|---|---|
| 1. Vérifier les faits d'un texte IA | m-devin, m-source |
| 2. Recherche sourcée, remonter aux originaux | m-recherche, ✚ m-contradictions |
| 3. Consigne depuis un brief éditorial | m-assemble, m-ligne-edito |
| 4. Protéger les données | m-collable |
| 5. Notes → synthèse publiable | m-synthese, m-chasse |
| 6. Comparer deux réponses avec des critères | m-3versions, m-deux-ia |
| 7. Procédure de contrôle éditorial | m-skills |
| 8. Regrouper des requêtes par intention | ✚ m-requetes |
| 9. Plan de page qui répond tout de suite | m-page-web, ✚ m-landing |
| 10. Réponse citable par les moteurs génératifs | ✚ m-citable |
| 11. Contrôler le balisage | ✚ m-balisage |
| 12. Mesurer la visibilité classique et générative | ✚ m-visibilite |

**Bilan.** Les 120 souhaits sont tous abordés : la plupart par des modules du programme (dont 42 créés pour l'occasion), quelques-uns par des fonctions du produit (⚙). Le premier défi du test de niveau (« repère ce que l'IA a inventé dans le compte rendu ») est bien l'« astuce 2 » promise sur l'accueil. Il reste à écrire les missions jouables. Ordre proposé : d'abord les modules ✚ de niveau Découverte et Pratique, demandés par la non-adepte et la cybersécurité (m-mes-mots, m-ton-metier, m-poste-partage, m-sans-ia, m-rapprochement), puis les parcours 17 et 18.
