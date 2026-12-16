# Avis full stack · ce qui reste avant une bêta réelle (16/12/2026)

## 1. Ce qui manque

**Déjà fait (vérifié)** : `EmileStore`, `mergeProgress()` et la file `track()` existent dans `prototypes/atelier/engine.js` (l. 127-170). Les étapes 1 à 3 de `plan-technique-comptes.md` §5 sont donc faites. Les polices sont locales sur les écrans de la bêta.

**Bloquant**
- **Aucun back-end.** Pas de Supabase, pas de Brevo, pas d'hébergement, pas de domaine (`livrables.md` l. 30, case non cochée).
- **Faux comptes dans le navigateur.** `onboarding/app.js` l. 95-222 écrit `emile.onboarding.accounts` (e-mails) dans localStorage. Le pseudo « libre » est vérifié en local.
- **Faux boutons Google / Apple.** `onboarding/index.html` l. 77-78 crée des profils fictifs (« Sacha », « Camille »). À retirer.
- **Sur la landing, l'e-mail passe par sessionStorage** (`app.js` l. 523). Il faut appeler directement l'envoi du lien magique.
- **Progression éclatée.** `missions/mission.js` l. 29-42 écrit `emile.missions.*` en dehors d'`EmileStore`. La synchronisation doit couvrir ces clés.
- **Mentions légales incomplètes.** `mentions-legales.html` l. 33 contient encore « [hébergeur du site statique, adresse] ».

**Important**
- **Mesure incomplète.** `track()` n'est appelé que depuis le moteur (`review_answer`, `mission_complete`…). `landing_view`, `demo_complete`, `signup_complete`, `warmup_done` et `mission_start` ne sont pas branchés.
- **La commande de test documentée échoue.** `node --test tests/` renvoie « Cannot find module » sous Node 22. Les deux fichiers passent quand on les lance séparément. Il faut `node --test tests/*.test.js`.
- **Pas de CI, pas de `package.json`, pas de Playwright, pas de test de bout en bout.**
- **Aucune sauvegarde ni suivi des erreurs.**

**Peut attendre** : sitemap, fiches SEO, maquettes qui chargent Google Fonts (`atelier/maquettes-*.html`, hors parcours).

## 2. Le plan

| # | Étape | Qui | Jours | Dépend | Fini quand |
|---|---|---|---|---|---|
| 0 | Choisir le nom de domaine et l'acheter | Fondateur | 0,5 | — | Le domaine est à son nom |
| 1 | Créer les comptes (détail plus bas) | Fondateur | 1 | 0 | DPA signés, 2FA active, clés saisies dans les consoles |
| 2 | `package.json`, script `test`, CI GitHub Actions : tests node, Playwright, recherche de secrets (gitleaks), contrôle « aucune clé `emile.onboarding.accounts` » | Claude | 1 | — | La CI est verte sur une PR |
| 3 | Faire passer `mission.js` par le moteur. Ajouter `scores` à `saved` et migrer les anciennes clés une seule fois | Claude | 1 | — | Tests de migration verts |
| 4 | Brancher les 7 événements du plan bêta (`landing_view`… `review_answer`) | Claude | 0,5 | 3 | Un test vérifie chaque événement et l'absence de texte saisi |
| 5 | Script SQL versionné (`supabase/migrations/`) : tables du plan, RLS, RPC `pseudo_libre()`, RPC `supprimer_mon_compte()`, table `evenements_anonymes` (voir 3.) | Claude | 1 | 1 | Le script s'applique sur le projet de recette. Un test prouve qu'un utilisateur B ne lit pas A |
| 6 | Réglages Auth : lien magique **et** code à 6 chiffres (les antivirus d'Outlook « cliquent » sur les liens), URL de redirection, modèle d'e-mail en français, SMTP Brevo | Claude rédige, Fondateur colle dans la console | 0,5 | 1, 5 | Un e-mail arrive chez Gmail et Outlook, hors spam |
| 7 | `EmileStore` distant : supabase-js copié dans le dépôt (pas de CDN), lecture puis `mergeProgress` puis écriture, envoi groupé toutes les 2 s, file hors ligne, jamais en mode démo | Claude | 2 | 3, 5 | Test Playwright : jouer sans compte, se connecter, retrouver la progression sur un 2e navigateur |
| 8 | Écrans : inscription par e-mail seul, saisie du code, pseudo vérifié par RPC, retrait de Google / Apple et des faux comptes | ChatGPT (écrans) + Claude (logique) | 2 | 6, 7 | Plus aucun e-mail dans le localStorage. Parcours Playwright vert |
| 9 | « Supprimer mon compte » + « Exporter mes données » (JSON) dans le bureau | Claude + ChatGPT | 1 | 5 | Après suppression, les lignes ont disparu des 3 tables |
| 10 | Suivi des erreurs maison : `window.onerror` → table `erreurs` (message, page sans paramètres, navigateur). Aucune donnée saisie | Claude | 0,5 | 5 | Une erreur volontaire apparaît dans la table |
| 11 | Hébergement + déploiement automatique depuis `main`, en-têtes CSP et HSTS (`connect-src` = Supabase seulement) | Claude + Fondateur (secret de déploiement) | 1 | 0, 2 | Le site est servi en HTTPS sur le domaine. Note A sur securityheaders.com |
| 12 | Sauvegarde : `pg_dump` chaque nuit par GitHub Actions, chiffré, gardé 14 jours (ou offre Pro de Supabase, voir 4.) | Claude + Fondateur (mot de passe de la base dans GitHub Secrets) | 0,5 | 5 | Une restauration réussie sur le projet de recette |
| 13 | E-mail J+2 : tâche `pg_cron` quotidienne → Edge Function → API Brevo | Claude | 1 | 6 | Un compte test reçoit l'e-mail à J+2 |
| 14 | Mentions légales et page données complétées (hébergeur, sous-traitants, durée de conservation) | Claude + Fondateur (relecture) | 0,5 | 11 | Plus aucun crochet [ ] |
| 15 | Recette : 3 proches sur téléphone (iOS Safari, Android Chrome) et ordinateur | Fondateur + testeurs | 2 | tout | Aucun bloquant ouvert |

**Total** : environ 12 jours IA (en partie parallèles) et 2 jours fondateur, soit **3 semaines** de calendrier. Les étapes 2 à 4 démarrent tout de suite, sans compte.

**Ce que le fondateur clique (étape 1)**, sans jamais coller une clé dans le chat ni dans le dépôt :
1. **Domaine** : chez le registraire choisi (voir 4.), avec la protection Whois.
2. **Supabase** : créer l'organisation, puis **deux projets** : `emile-prod` et `emile-recette`, région **Paris (eu-west-3)**. Activer la 2FA. Signer le DPA depuis la console (Settings → Legal). Donner à Claude l'URL du projet et la clé `anon`, qui est publique. La clé `service_role` et le mot de passe de la base vont **uniquement** dans GitHub Secrets.
3. **Brevo** : créer le compte et ajouter le domaine expéditeur. Copier les enregistrements SPF, DKIM et DMARC chez le registraire. Accepter le DPA. Générer une clé SMTP, puis la coller directement dans Supabase (Auth → SMTP) et dans les secrets des Edge Functions.
4. **Hébergeur** : créer le compte et générer un accès de déploiement à mettre dans GitHub Secrets.
5. **GitHub** : protéger la branche `main` (CI obligatoire avant fusion).

## 3. Ce que je couperais

- **Google et Apple** : à retirer. L'e-mail seul suffit pour 30 personnes.
- **Sentry, Plausible et tout autre outil de mesure** : inutiles. Les événements vont dans **la base Supabase elle-même**. Avant l'inscription (`landing_view`, `demo_complete`), on les écrit dans une table `evenements_anonymes` : insertion seule, liste fermée de noms, aucun identifiant de personne, ni cookie ni stockage. On compte les volumes, on ne suit pas les individus. Pas de bandeau cookies : c'est à confirmer avec le profil juridique. Une requête SQL suffit comme tableau de bord.
- **E-mail J+2** : s'il glisse, le fondateur l'envoie à la main depuis Brevo pendant les 2 premières semaines. La carte de révision du bureau continue de fonctionner.
- **Pas d'Edge Function pour la suppression.** Une RPC `security definer` qui supprime `auth.users where id = auth.uid()` suffit. L'adresse n'est pas inscrite comme contact Brevo (envois transactionnels seulement), donc il n'y a rien à retirer chez Brevo.

## 4. Décisions du fondateur

1. **Nom de domaine.** Recommandation : `avecemile.fr`, qui était libre au 11/12 (`identite.md` l. 101). À revérifier avant l'achat.
2. **Hébergeur du site statique.** Recommandation : **OVHcloud**, une entreprise française. Domaine et hébergement « Perso » sur la même facture, données en France. Il accepte `.htaccess` pour les en-têtes de sécurité, et le déploiement se fait par SFTP depuis GitHub Actions. Le coût est de quelques euros par mois : prix à vérifier. Alternative : **Bunny.net** (Slovénie). J'écarte GitHub Pages, Netlify et Cloudflare (sociétés américaines), qui contrediraient la page données.
3. **Supabase gratuit ou Pro (~25 $/mois).** En gratuit, le projet est mis en pause après une semaine sans activité et il n'y a pas de sauvegarde quotidienne. Recommandation : **Pro pendant la bêta**, ce qui permet de supprimer l'étape 12. Sinon, gratuit + `pg_dump` chaque nuit.
4. **Adresse d'expédition** des e-mails (par exemple `bonjour@domaine`) et adresse de contact RGPD.
5. **Durée de conservation.** Recommandation : comptes supprimés 12 mois après la dernière connexion, événements gardés 13 mois.
6. **Public ou privé.** Le dépôt `timotheedescampiaux/site` peut rester public : la clé `anon` est publique par nature. Il faut alors que la CI bloque tout secret (gitleaks).
