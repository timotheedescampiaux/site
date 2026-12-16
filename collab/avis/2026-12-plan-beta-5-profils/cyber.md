# Avis cyber et RGPD : le minimum pour 30 testeurs réels

**[Loi]** = obligation légale. **[BP]** = bonne pratique. Les « à vérifier » se confirment sur cnil.fr avant l'ouverture.

## 1. Ce qui manque avant la bêta

**Bloquant**
- **Éditeur non identifié** [Loi, LCEN art. 6]. Tous les champs sont entre crochets (`prototypes/landing/mentions-legales.html`). Il manque aussi l'hébergeur du site : nom, adresse, téléphone. Il n'est pas choisi (`README.md` : « GitHub Pages, Netlify »).
- **Contrats de sous-traitance (DPA) non signés** [Loi, RGPD art. 28]. Comptes Supabase et Brevo pas créés (`docs/plan-technique-comptes.md` étape 5). L'hébergeur du site reçoit les adresses IP : c'est aussi un sous-traitant.
- **Page « Tes données » incomplète** [Loi, art. 13] (`landing/donnees.html`) :
  - nom et contact du responsable absents (renvoi vers des mentions vides) ;
  - aucun mot sur les **entretiens et enregistrements**, alors que `consent_entretien` existe dans le modèle ;
  - transferts hors UE non traités : Supabase est une société américaine, même avec des serveurs dans l'UE (à vérifier : clauses types ou certification DPF) ;
  - réservé aux 18 ans et plus (`plan-beta.md` §4) : ce n'est pas écrit ;
  - incohérence : la page cite prénom et pseudo, le plan technique dit « une adresse e-mail et rien d'autre ».
- **Registre des traitements absent** [Loi, art. 30]. L'exemption pour moins de 250 salariés ne joue pas : un service à comptes n'est pas « occasionnel ». Un tableau d'une page suffit (modèle CNIL).
- **RLS jamais testée** [Loi, art. 32 : sécurité adaptée]. Le script SQL existe, aucun test (`/home/user/wt-021/tests/` ne contient que le moteur et le positionnement).
- **Accord écrit des testeurs pour les entretiens** [Loi : RGPD + droit à l'image et à la voix, Code civil art. 9]. Le protocole dit seulement « avec l'accord de la personne » (`docs/protocole-tests-utilisateurs.md` l. 22).

**Important**
- **Précommande « offre fondateur »** (`plan-beta.md` §5). Encaisser de l'argent impose un statut déclaré, des CGV, l'information sur la rétractation et un prestataire de paiement [Loi, Code de la consommation]. `livrables.md` l. 42 le liste, rien n'est fait.
- **Google/Apple** (`consignes-permanentes.md` l. 88) et **pixel Meta** (test du 4 janvier) : deux destinataires de plus, et le pixel impose un bandeau de consentement [Loi]. Voir §3.
- **CSP absente** partout [BP]. Le choix de l'hébergeur compte : GitHub Pages ne permet pas les en-têtes HTTP, seulement une balise `meta` (sans `frame-ancestors`).
- **Domaine et e-mail non configurés** (`livrables.md` l. 30). Sans SPF, DKIM et DMARC, les liens magiques arrivent en spam [BP, mais bloquant en pratique].
- **Procédure d'incident absente** [Loi, art. 33-34 : notification CNIL sous 72 h, registre des violations].

**Peut attendre**
- Polices Google seulement dans des maquettes hors parcours (`atelier/maquettes-*.html`) [BP : ne pas les déployer].
- `innerHTML` nombreux (`landing.js`, `atelier/app.js`), sans faille trouvée. Passer à `textContent` pour tout ce qui vient du serveur [BP].
- AIPD : non obligatoire ici.

## 2. Le plan

| # | Étape | Qui | Jours | Dépend | Fini quand |
|---|---|---|---|---|---|
| 1 | Choisir le statut (voir §4) et l'adresse affichée | Fondateur | 0,5 | — | Décision écrite |
| 2 | Acheter le domaine, choisir un hébergeur UE qui accepte les en-têtes (Netlify, Cloudflare Pages ou un hébergeur français) | Fondateur | 0,5 | — | Site en ligne sur le domaine |
| 3 | Créer Supabase (région UE) et Brevo, accepter les DPA, noter les dates | Fondateur | 0,5 | 2 | DPA archivés hors dépôt |
| 4 | Remplir mentions légales ; réécrire « Tes données » (responsable, 18 ans, entretiens, transferts, hébergeur, durée des enregistrements) | Claude | 1 | 1, 3 | Plus aucun crochet |
| 5 | Registre des traitements (4 lignes : comptes, mesure d'usage, e-mails, entretiens) + registre des violations vide | Claude, signé par le Fondateur | 0,5 | 4 | Fichier daté |
| 6 | Formulaire d'accord testeur (voir ci-dessous) | Claude | 0,5 | 4 | Relu par le Fondateur |
| 7 | Configurer l'auth : lien à usage unique, expiration 15 min, flux PKCE, URL de redirection en liste blanche, limite d'envoi, SMTP Brevo avec SPF/DKIM/DMARC | Claude + Fondateur (DNS) | 1 | 2, 3 | Lien reçu en boîte de réception chez Gmail et Outlook |
| 8 | **Tests RLS automatisés** : deux comptes de test, A ne lit ni n'écrit rien de B ; `evenements` illisible ; anonyme ne lit rien ; suppression de compte efface tout. Plus l'outil « Security Advisor » de Supabase | Claude | 1 | 6 du plan technique | Tests verts, rejoués avant chaque mise en ligne |
| 9 | CSP stricte : `default-src 'self'`, `connect-src` limité au projet Supabase, `frame-ancestors 'none'`, pas de script externe ; plus `Referrer-Policy`, `X-Content-Type-Options` | ChatGPT (front) + Claude (contrôle) | 0,5 | 2 | Note A sur un scanner d'en-têtes, aucune erreur console |
| 10 | Fiche incident d'une page : qui coupe quoi (révoquer les clés, suspendre l'auth), quand prévenir la CNIL (72 h) et les testeurs | Claude | 0,5 | 3 | Fiche relue |
| 11 | Exclure les maquettes et prototypes hors parcours du déploiement | ChatGPT | 0,25 | 2 | Aucune requête vers un domaine tiers |
| 12 | Revue finale (liste ci-dessus) avant la 1re invitation | Claude | 0,5 | tout | Liste cochée |

Total : environ 7 jours de travail, 2 jours côté fondateur.

**Contenu du formulaire d'accord testeur** [Loi pour l'enregistrement] : but de l'entretien ; ce qui est enregistré (écran, voix, visage ?) ; case séparée par usage (notes / enregistrement d'écran / citation anonyme) ; lieu de stockage ; durée (je propose : suppression des enregistrements 3 mois après l'analyse) ; droit de retrait à tout moment ; contact.

**Cookies et traceurs.** Le stockage local de la progression et le jeton de session sont strictement nécessaires : exemptés [Loi, art. 82 loi Informatique et libertés]. La file d'événements locale reste exemptée si elle respecte les conditions CNIL de mesure d'audience : finalité unique, pas de croisement, 13 mois max (déjà prévu), pas de transmission à un tiers. Donc **pas de bandeau**, tant qu'il n'y a ni pixel Meta ni outil tiers.

**AI Act, article 4.** Émile n'utilise pas d'IA (simulation dans le navigateur) : l'article 4 ne crée pas d'obligation pour Émile lui-même pendant la bêta. Il pèse sur les clients (écoles, entreprises). Deux précautions : ne jamais écrire « conforme AI Act » ou « certifiant » [Loi : pratique commerciale trompeuse] ; **à vérifier** : la proposition « omnibus numérique » de la Commission (fin 2025) prévoyait d'alléger l'article 4. Son sort en décembre 2026 change l'argument B2B de `plan-beta.md` §5.

## 3. Ce que je couperais

- **La précommande payante.** La remplacer par une question « Paierais-tu 29 € ? » ou un bouton d'intention sans paiement. Gain : pas de CGV, pas de Stripe, pas de statut commercial obligatoire.
- **Google et Apple** : lien magique seul.
- **Pixel Meta** : UTM uniquement.
- **Pseudo et prénom** : e-mail seul pendant la bêta, comme le dit le plan technique.
- **Rappels par e-mail optionnels** : garder seulement le lien de connexion et l'e-mail J+2. Le J+2 doit alors figurer clairement dans « Tes données » (intérêt légitime, désinscription en un clic).

## 4. Décisions du fondateur

1. **Statut juridique.** Trois options :
   - *Particulier, bêta gratuite.* Possible. Un non-professionnel peut ne publier que l'hébergeur et un contact, s'il a donné son identité à l'hébergeur [Loi, LCEN art. 6 III-2]. Mais il reste responsable de traitement RGPD, en son nom.
   - *Micro-entreprise*, gratuite et en ligne (guichet unique INPI). Obligatoire dès qu'on encaisse.
   - *Statut national étudiant-entrepreneur* (réseau PEPITE) : il s'ajoute à la micro-entreprise. Il apporte accompagnement et souvent un domicile légal.
   **Recommandation :** particulier pour la bêta gratuite ; micro-entreprise + étudiant-entrepreneur avant toute précommande ou devis B2B.
2. **Hébergeur du site** : un hébergeur qui accepte les en-têtes de sécurité, idéalement européen.
3. **Durée de conservation des enregistrements** : je recommande 3 mois après l'analyse.
4. **Adresse de contact dédiée** (contact@domaine), jamais l'adresse personnelle.
5. **Précommande maintenant ou plus tard** : je recommande plus tard (voir §3).
