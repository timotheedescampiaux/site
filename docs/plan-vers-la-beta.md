# Plan vers la bêta

État au 16/12/2026. Le plan croise l'avis de 5 profils : chef de produit, développeur full stack, cybersécurité et RGPD, pédagogie, recherche utilisateur. Leurs avis complets sont dans `collab/avis/2026-12-plan-beta-5-profils/`. Ce document remplace le calendrier de `plan-beta.md` là où ils diffèrent.

## 0. Avancement au 17/12/2026

**Fait (Claude + ChatGPT), en avance sur le calendrier** :
- CI GitHub : tests unitaires, 62 tests Playwright (ordinateur et mobile), recherche de secrets, garde-fou contre les adresses e-mail réelles.
- Base de données prête à appliquer : `supabase/migrations/` (tables, RLS, pseudo libre, suppression et export du compte, purge) et tests de RLS à 2 comptes (`supabase/tests/`). À exécuter dès que le projet Supabase existe.
- Les missions passent par le moteur (avec reprise des anciennes progressions) ; 10 événements de mesure, sans aucun texte saisi ; envoi prêt à brancher.
- Révisions : J7 et J21 posent une question nouvelle (24 questions écrites, dont 8 de réserve).
- Contenu : lot A (6 missions) **et lot B (4 missions)** jouables : **18 missions** au total. m-poste-partage est une fiche du Carnet, offerte d'emblée.
- Pré-test et post-test : 2 formes parallèles de 8 défis (`positionnement/pre-post.html?forme=A&moment=pre`), contre-balancées par code testeur.
- Inscription « e-mail seul » avec code à 6 chiffres (prototype : aucun e-mail envoyé) ; plus aucun e-mail stocké dans le navigateur (critère 4) ; Google et Apple retirés.
- Bouton « Signaler un problème » sur le bureau et les missions.
- Pages « Tes données » et mentions légales complétées (champs entre crochets à remplir) ; kit testeur (`docs/kit-testeur/`) et protocole de test à jour.
- Faits datés n° 8, 9, 10 réglés (`faits-a-verifier.md`).

- **17/12 · [Missions v2](missions-v2.md), D011 et D012.** Garder le tableur et le document. Comparer messagerie et fiche à part. Décider de la suite par famille. **Conflit de calendrier (§ 6 et § 8)** — Le 15/1, il faut terminer 14 missions (8 + 6) sur téléphone et ordinateur. Suspendre aussi m-fil et m-mes-mots laisserait au mieux 12 sur 14. Le lot A reste en place dans ses parcours actuels. Vérifier les 14 fins sur les deux supports. Si une fin manque, le critère reste rouge et le prétest ne permet pas d’ouvrir la vague suivante.

**Reste, et dépend de tes comptes** : domaine, OVHcloud, Supabase (appliquer la migration), Brevo, DPA ; puis connexion réelle, synchronisation, déploiement, en-têtes de sécurité, sauvegardes (4-13/1).

## 1. Où on en est

**Le produit à tester existe** :
- un mini-jeu d'accueil ;
- l'inscription et le test de niveau ;
- 8 missions jouables, des révisions, les paliers et le Carnet.

**Ce qui manque, c'est tout ce qui entoure le testeur.** Les 5 profils sont d'accord sur ce constat.

| # | Manque bloquant | Pourquoi ça bloque | Source |
|---|---|---|---|
| 1 | Pas de vrais comptes : ni Supabase, ni Brevo, ni DPA | Faux comptes dans le navigateur, et des e-mails stockés en clair | `onboarding/app.js` |
| 2 | Aucune mesure ne remonte | Les événements restent dans le navigateur : impossible de savoir qui revient à J2 et J7 | `engine.js` (`track`) |
| 3 | Pas de domaine ni d'hébergement | Pas de lien à envoyer aux testeurs | `livrables.md` |
| 4 | Mentions légales et page « Tes données » incomplètes | Obligation légale (LCEN art. 6, RGPD art. 13). Registre des traitements absent (art. 30) | `landing/*.html` |
| 5 | Pas assez de contenu | Avec 2 sessions par jour, les 8 missions sont épuisées en 4 jours, et en 2 à 3 jours pour une débutante | pédagogie |
| 6 | Les révisions reposent la même question à J2, J7 et J21 | On mesure le souvenir de la réponse, pas la compétence | `programme.js` |
| 7 | Aucun testeur recruté. Protocole de test périmé | Il décrit encore l'ancien « tour de chauffe » | `protocole-tests-utilisateurs.md` |
| 8 | Pas d'accord écrit des testeurs pour les entretiens | RGPD et droit à la voix | protocole |

## 2. Les arbitrages entre les 5 avis

| Sujet | Avis divergents | Décision |
|---|---|---|
| **Date d'ouverture** | Produit : 18/1. Recherche : 11/1. Pédagogie : 1 semaine de plus pour le contenu | **Vague 0 (3 personnes) les 14 et 15/1, vague 1 (10 personnes) le 25/1, vague 2 (20 personnes) le 1/2.** La semaine de plus sert à finir le lot A de missions. |
| **Durée par testeur** | 2 ou 4 semaines | **2 semaines minimum.** On prolonge à 4 si le lot B est en ligne avant J10. |
| **Synchronisation entre appareils** | Produit : à couper. Full stack : à garder | **Version simple** : la progression est envoyée au compte et rechargée à la connexion, avec la fusion déjà écrite. Pas de file hors ligne. On demande aux testeurs d'utiliser un appareil principal. |
| **Relances J1, J2 et J7** | Full stack : automatiques. Produit : manuelles | **Manuelles et par vague.** Toute une vague démarre le même lundi, donc les dates de relance sont fixes. On automatisera après la bêta. |
| **Connexion** | — | **E-mail seul : lien magique, plus un code à 6 chiffres.** Le code évite les liens « déjà cliqués » par les antivirus d'Outlook. On retire Google et Apple. |
| **Prénom et pseudo** | Cyber : les retirer | **On garde le pseudo** (ta décision). Le prénom reste facultatif. La page données dit exactement ça. |
| **Précommande payante** | Business (audit 042) : oui. Cyber : non sans statut | **Non pendant la bêta.** On garde le bouton « Ça m'intéresse ». Le paiement viendra avec une micro-entreprise. |
| **Pub Meta du 4/1** | Toutes : la décaler | **Après la vague 2, au plus tôt le 8/2.** Sans pixel : liens marqués UTM seulement, donc pas de bandeau cookies. |
| **Hébergeur** | Full stack : OVHcloud (France). Cyber : tout hébergeur UE qui accepte les en-têtes de sécurité | **OVHcloud** (domaine et hébergement chez le même prestataire, en France). Alternative : Bunny.net. On écarte GitHub Pages. |
| **Supabase** | Gratuit ou Pro | **Pro (environ 25 $/mois) pendant la bêta** : sauvegarde quotidienne, et le projet ne se met jamais en pause. Région Paris. Supabase est une société américaine : le transfert est à mentionner dans la page données (clauses types). |
| **Outil de questionnaires** | — | **Tally**, après vérification du DPA. Pas de Google Forms. Les réponses sont rangées sous des codes T01 à T30. |

## 3. Le calendrier

Le chemin critique, ce sont **tes créations de comptes**. Chaque jour de retard décale tout d'un jour.

| Dates | Toi (fondateur) | Claude | ChatGPT |
|---|---|---|---|
| **17-23/12** | Domaine `avecemile.fr` (revérifier qu'il est libre). Comptes OVHcloud, Supabase (2 projets : prod et recette, région Paris, 2FA, DPA), Brevo (domaine expéditeur, SPF, DKIM, DMARC, DPA). Adresse de contact dédiée. Choix du statut (§ 5). **Lancer le recrutement** (§ 4). | CI GitHub (tests, Playwright, recherche de secrets). Missions passées par le moteur. 7 événements branchés. Script SQL, RLS et tests de RLS. Protocole de test à jour. Kit testeur, questionnaires et formulaire d'accord. 2 révisions de plus par mission (24 questions). | — |
| **26/12-3/1** | **5 séances observées** sur le prototype actuel : sans compte, rien n'est stocké. | Synthèse des séances. Lot A : 6 missions. Pages légales et registre des traitements. | Corrections issues des séances. |
| **4-13/1** | Coller les réglages fournis par Claude dans Supabase et Brevo (jamais de clé dans le chat). | Connexion réelle, synchronisation simple, suppression et export, suivi des erreurs, en-têtes de sécurité, déploiement. Pré-test et post-test (2 formes de 8 défis). | Écrans « e-mail seul », retrait des faux comptes, « Signaler un problème », intégration du lot A. |
| **14-15/1** | **Vague 0** : 3 proches sur la vraie infrastructure, sur iOS, Android et ordinateur. | Contrôle des 8 critères (§ 6). | Correctifs. |
| **Ven. 15/1** | **Go ou no-go.** | | |
| **Lun. 25/1** | **Vague 1 : 10 testeurs.** | Lot B (4 missions) avant J10. | Intégration du lot B. |
| **Lun. 1/2** | **Vague 2 : 20 testeurs.** | | |
| **8/2 et 15/2** | Entretiens « montre-moi » à J14. Post-test. | Bilan de chaque vague. | |
| **~22/2** | **Bilan final : 3 décisions**, consignées dans `journal.md`. | | |

## 4. Les testeurs

**Profils.** 30 actifs, donc environ 45 personnes à recruter :

| Profil | Nombre |
|---|---|
| Débutants complets | 8 |
| Utilisent ChatGPT de temps en temps | 10 |
| Utilisateurs réguliers | 4 |
| Plus de 50 ans | 4 |
| Étudiants ou alternants | 4 |

**Règles de recrutement** : au moins 10 personnes sur mobile, au plus un tiers de proches, au plus 3 développeurs, 18 ans et plus.

**Canaux** : famille et entourage, tuteurs de stage, LinkedIn, BDE, promos en alternance, associations locales.

**Contrepartie** : 3 mois offerts au lancement et le statut de « membre fondateur ». Pas d'argent, et pas de gratuité à vie : elle fausserait le test de prix.

**Rythme de chaque semaine**
- Lundi : chiffres et tri des retours.
- Mardi à jeudi : séances et appels.
- Jeudi : une seule mise en ligne.
- Vendredi : 3 décisions au plus, puis un message « ce qu'on a changé » aux testeurs.

**Modèles de messages prêts à envoyer** (invitation, post LinkedIn, J-1, J0, relance J4, J7, bilan) et **questionnaires** (sélection, J0, J7, fin) : voir `collab/avis/2026-12-plan-beta-5-profils/recherche.md`. Claude les recopie dans le kit testeur.

## 5. Ce qui est coupé de la bêta

Google et Apple, la synchronisation hors ligne, les relances automatiques, la précommande, le pixel Meta, la Communauté, les variantes Expert, les fiches SEO, la révision J21 si la bêta dure 2 semaines, le NPS, l'enregistrement vidéo et le recalibrage du test (il faut environ 200 passages).

## 6. Go ou no-go du 15/1 : les 8 critères doivent être au vert

1. Le lien magique ou le code arrive en moins de 2 minutes sur Gmail, Outlook et une boîte d'un fournisseur d'accès. Il s'ouvre sur téléphone.
2. Deux comptes ne voient jamais les données l'un de l'autre. Le test automatique passe.
3. La suppression de compte efface tout, y compris dans Brevo.
4. Aucun e-mail n'est stocké dans le navigateur.
5. Les 7 événements arrivent en base, sans aucun texte saisi.
6. Les 14 missions (8 existantes + lot A) se terminent sur mobile et sur ordinateur.
7. Les mentions légales et la page données sont complètes, et les DPA sont signés.
8. Aux séances observées, 4 personnes sur 5 comprennent la promesse et réussissent seules la mission « compte rendu ».

## 7. Ce que la bêta doit nous apprendre

Les seuils sont fixés **avant** l'ouverture. À 30 personnes, ce sont des tendances, pas des preuves.

| Question | Seuil « ça marche » |
|---|---|
| Première mission finie le jour même | ≥ 21 sur 30 |
| Retour à J2 | ≥ 12 sur 30 |
| Actifs à J7 | ≥ 9 sur 30 |
| « J'ai resservi l'outil au travail » (J7) | ≥ 40 % des actifs |
| Progrès entre pré-test et post-test (5 missions ou plus) | ≥ +0,5 logit, environ un demi-niveau |
| Révision J7 réussie sur une question nouvelle | ≥ 70 % |
| « Très déçu si Émile disparaissait » | ≥ 8 sur 30 |
| Clic « Ça m'intéresse » sur l'offre | ≥ 5 sur 30 |
| Bug bloquant après la semaine 1 | 0 |

## 8. Le contenu à écrire

- **Lot A, avant la vague 1** (niveaux Découverte et Pratique, sans fait daté, avec n'importe quel assistant) : m-reformule, m-fil, m-mes-mots, m-ton-metier, m-sans-ia, m-rapprochement.
- **Lot B, avant J10** : m-formule, m-fauxdirigeant, m-synthese, m-feedback.
- **m-poste-partage** devient une simple fiche de 4 lignes dans le Carnet : les libellés des outils changent trop souvent pour en faire une mission.
- **Faits datés à régler avant l'ouverture** (`faits-a-verifier.md`) : n° 8 (réglages Gemini dans Caviarde), n° 9 (numéros fictifs Arcep), n° 10 (calendrier AI Act, accueil et argumentaire B2B).

## 9. Tes décisions, avec la recommandation

| # | Décision | Recommandation |
|---|---|---|
| 1 | Statut juridique | **Rester particulier pour la bêta gratuite.** Les mentions légales peuvent alors ne citer que l'hébergeur et un contact. Créer une micro-entreprise (statut étudiant-entrepreneur, réseau PEPITE) avant toute précommande ou tout devis. |
| 2 | Domaine | `avecemile.fr` |
| 3 | Hébergeur | OVHcloud |
| 4 | Supabase | Offre Pro pendant la bêta (environ 25 $/mois) |
| 5 | Calendrier | Vague 0 le 14/1, vague 1 le 25/1, vague 2 le 1/2 |
| 6 | Contrepartie des testeurs | 3 mois offerts et le statut de membre fondateur |
| 7 | Séances observées | Tu les mènes toi-même. Claude fait la synthèse. Enregistrements conservés 3 mois au plus, avec accord écrit. |
| 8 | Budget à prévoir | Domaine (environ 10 € par an), hébergement (quelques euros par mois), Supabase Pro (environ 25 $/mois). Brevo et Tally sont gratuits à ce volume. Tarifs à revérifier. |
