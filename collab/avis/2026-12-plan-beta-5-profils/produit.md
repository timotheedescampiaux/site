# Bêta Émile · angle produit (chef de produit, 16/12/2026)

Constat : le produit à tester existe. Ce qui manque, c'est **tout ce qui entoure le testeur** : vrai compte, relances, canal de retour, mesure qui remonte.

## 1. Ce qui manque

**Bloquant**
- **Comptes réels et données qui remontent.** Tout reste dans le navigateur. Les événements s'empilent en local et ne partent nulle part (`prototypes/atelier/engine.js`, l. 163 : « Rien n'est envoyé »). Sans ça, aucune mesure J2/J7. Étapes 5 à 9 de `docs/plan-technique-comptes.md`.
- **Comptes Supabase UE + Brevo + DPA**, à créer par le fondateur (`plan-technique-comptes.md` §5, étape 5 ; `livrables.md`, « Création des comptes »).
- **Faux comptes avec e-mails dans le navigateur** (`emile.onboarding.accounts`), à supprimer (`plan-technique-comptes.md` §1).
- **Mentions légales à trous** : `[Nom]`, `[SIREN]`, `[hébergeur]` (`prototypes/landing/mentions-legales.html`, l. 29-33).
- **Domaine et hébergement** non choisis (`livrables.md`, l. 30). Sans eux, pas de lien à envoyer.
- **Aucun canal de retour** dans l'appli : pas de « Signaler un problème », pas de questionnaire.

**Important**
- Relances J1/J2/J7 : aucun e-mail n'existe (`plan-beta.md` §6).
- Kit testeur : message d'invitation, consignes, questionnaire J7 (`livrables.md` : « kit retour testeurs » non fait).
- Test d'usage à 5 personnes jamais mené (`docs/protocole-tests-utilisateurs.md` existe, aucun résultat).
- Hypothèses chiffrées de la bêta non écrites (`plan-beta.md` §3 liste des indicateurs, sans seuils).

**Peut attendre**
- Pub Meta, précommande, fiches SEO, pages écoles/entreprises, recalibrage du test (il se fait *avec* la bêta) (`audit-10-profils-decisions.md` §3).

## 2. Le parcours du testeur (cible)

| Moment | Ce qui se passe | Qui le fait |
|---|---|---|
| Invitation | E-mail perso du fondateur : 3 lignes, le lien avec `?utm_source=reseau&utm_campaign=vague1`, « 3 missions en 7 jours, 5 min chacune ». | Fondateur |
| Inscription | Landing → mini-jeu → prénom + e-mail → **lien magique** → test de niveau (passable). 18 ans et plus, 2 cases facultatives. | Appli |
| J0 | Première mission (Compte rendu), puis bureau « On reprend ? ». | Appli |
| J1 | E-mail « Ta 2e mission t'attend » (une suggestion selon le niveau). | Fondateur (envoi groupé) |
| J2 | E-mail « Une carte de révision de 30 s + as-tu resservi ton outil ? ». | Fondateur (envoi groupé) |
| J7 | E-mail : révision J7 + **5 questions** (celles du protocole §5) en réponse directe au mail. | Fondateur |
| J8-J14 | Entretien de 20 min avec 8 volontaires (case « entretien » cochée). | Fondateur |
| À tout moment | Bouton « Signaler un problème » : un `mailto:` pré-rempli avec l'écran en cours. | Appli |

Astuce clé : **toute une vague commence le même lundi.** J1, J2 et J7 deviennent des dates fixes : un envoi groupé Brevo suffit, pas besoin de tâche planifiée.

## 3. Le plan

| # | Étape | Qui | Jours | Dépend de | Fini quand |
|---|---|---|---|---|---|
| 1 | Choisir domaine + hébergeur statique, créer Supabase UE et Brevo, signer les DPA, donner les infos des mentions légales | Fondateur | 2 | — | Comptes ouverts, DPA signés, aucune clé dans le dépôt |
| 2 | Pré-bêta : 5 séances observées sur le prototype actuel (protocole existant), pendant les fêtes | Fondateur + 5 proches | 3 | rien | Grille remplie, sans nom |
| 3 | Retirer les faux comptes, brancher l'inscription sur le lien magique, tables + RLS, envoi des événements, suppression de compte | Claude | 4 | 1 | Test avec 2 comptes : chacun ne voit que ses données ; suppression vérifiée |
| 4 | Écrans : « Signaler un problème », lien confidentialité, suppression de compte, états d'erreur du lien magique | ChatGPT | 2 | 3 | Testé à 390 px et 1 280 px, 0 erreur console |
| 5 | Corriger les blocages vus chez 2 personnes ou plus | Claude + ChatGPT | 3 | 2 | Plus aucun « bloquant » de la grille |
| 6 | Kit testeur : invitation, 3 e-mails J1/J2/J7, questionnaire, guide d'entretien, hypothèses chiffrées | Claude | 1 | — | Relu par le fondateur |
| 7 | Vague 0 : 3 personnes sur la vraie infra, téléphone + ordinateur, Gmail + Outlook | Fondateur | 2 | 3, 4 | Go/no-go validé (ci-dessous) |
| 8 | Vague 1 (10 testeurs), puis vague 2 (20) | Fondateur + testeurs | 21 | 7 | J7 de la vague 2 atteint |
| 9 | Bilan : chiffres + entretiens → décisions | Claude + Fondateur | 2 | 8 | Note de bilan avec « on garde / on change / on coupe » |

**Calendrier réaliste**
- 17-23/12 : étapes 1 et 6 ; Claude avance 3 sur ce qui ne dépend pas des comptes.
- 26/12-3/1 : pré-bêta (étape 2). Les proches sont disponibles pendant les fêtes.
- 4-13/1 : étapes 3, 4, 5.
- 14-15/1 : vague 0, puis **go/no-go le vendredi 15/1**.
- **Lundi 18/1/2027 : ouverture vague 1. Lundi 25/1 : vague 2.**
- 1/2 : J7 de la vague 2. 1-5/2 : entretiens. **Bilan le 8/2.**

Chemin critique : les comptes du fondateur. Créés après le 23/12, tout glisse d'autant.

## 4. Critères de go/no-go (15/1)

On ouvre seulement si **tout** est vert :
1. Lien magique reçu en moins de 2 min sur Gmail, Outlook et une boîte FAI, ouvert sur téléphone.
2. Isolation testée avec 2 comptes ; suppression de compte effective.
3. Aucune adresse e-mail stockée dans le navigateur.
4. Les 7 événements du plan arrivent en base, sans aucun texte saisi.
5. Les 8 missions se terminent sur mobile et ordinateur, tests automatiques verts.
6. Mentions légales et confidentialité complètes, DPA signés, 18+ affiché.
7. Pré-bêta : promesse comprise 4/5, mission Compte rendu réussie seule 4/5.
8. Le fondateur lit un tableau : inscrits, missions finies, retours J2/J7.

## 5. Ce qu'on apprend (hypothèses écrites avant)

| Question | Signal | Seuil « ça marche » |
|---|---|---|
| La première minute accroche-t-elle ? | Inscrits qui finissent la 1re mission le jour même | ≥ 60 % |
| Revient-on ? | Retour J2 / J7 | ≥ 40 % / ≥ 25 % |
| Est-ce utile au travail ? | « J'ai resservi l'outil » | ≥ 30 % des réponses |
| Le format tient-il ? | 3 missions ou plus en 7 jours | ≥ 30 % |
| Le test de niveau est-il juste ? | Saut du test ; écart niveau / réussite en mission | Saut < 30 % |
| Paierait-on ? | Clic « Ça m'intéresse » après la 3e mission | ≥ 20 % (un clic n'est pas un achat) |
| Quelles missions perdent du monde ? | Abandon par mission | Repérer les 2 pires |
| Recommanderait-on ? | Note sur 10 (J7) | Médiane ≥ 7 |

À 30 personnes : des **tendances**, pas des preuves.

## 6. Ce que je couperais

- **Synchronisation multi-appareil et fusion des conflits** : on demande d'utiliser un seul appareil. Le compte sert à identifier et mesurer.
- **E-mails automatiques** : envois groupés manuels par vague.
- **Formulaire de retour intégré** : réponse au mail + `mailto:`.
- **Pseudo, Communauté, J21** : hors bêta.
- **Pub Meta du 4/1** : la landing n'aurait pas encore de vrais comptes.
- **Précommande, bouton « Proposer à mon équipe », fiches SEO** : après le bilan.

## 7. Décisions du fondateur

1. **Date d'ouverture.** Reco : lundi 18/1, à condition que les comptes soient créés avant le 23/12.
2. **Pub Meta.** Reco : la décaler au 25/1 au plus tôt, avec un petit budget, comme 3e cohorte.
3. **Qui inviter.** Reco : au moins la moitié hors du cercle proche (collègues de collègues, une école), sur les 5 profils du protocole, et au moins 1/3 sur mobile.
4. **Relances manuelles ou automatiques.** Reco : manuelles par vague.
5. **Un seul appareil.** Reco : oui, et on le dit dans l'invitation.
6. **Domaine, hébergeur, identité légale** affichée dans les mentions. À trancher cette semaine.
7. **Seuils de réussite** (§5). Reco : les valider avant l'ouverture, pour ne pas les ajuster après coup.
