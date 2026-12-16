# Plan de bêta · 30 personnes (arbitré le 11/12/2026)

> **Calendrier mis à jour le 16/12/2026 : voir `docs/plan-vers-la-beta.md`**, qui prime sur ce document en cas de différence.

Sources :
- les audits du 11/12 (`collab/audits/2026-12-11-audits.md`) ;
- l'avis 007 (modèle économique) ;
- l'avis 008 (débat sur les audits).

Le fondateur a demandé que ces arbitrages soient appliqués sans nouvelle validation. Tout point reste réversible.

## 1. Parcours cible
1. **Landing.** Accroche « Apprends à te servir de l'IA au travail, 5 minutes à la fois. », puis le mini-jeu, visible sans défiler.
2. **Fin du mini-jeu.** « Garde ce réflexe : crée ton compte en 30 s ».
3. **Inscription.** Prénom et e-mail.
4. **Tour de chauffe**, maintenu en premier (décision du fondateur). Il est court et on peut le **passer**.
5. **Première mission.** Pour le niveau Découverte, c'est « **Un compte rendu fiable** » : c'est la promesse de la landing et de la pub. Pour Pratique, Caviarde puis Assemble. Pour Autonome, Skills puis Sous-agents. On ne recommande que des missions jouables.
6. **Bureau.** « Ta première mission » pour un nouvel inscrit, « On reprend ? » ensuite.
7. **À J2.** Carte de révision de 30 secondes (un cas inédit), puis « Tu as resservi ton outil ? ».

**Pas d'A/B test à 30 personnes.** On observe le taux de saut du tour de chauffe, le délai avant le premier geste, et on mène les entretiens.

## 2. Progression (un seul modèle)
Chaque parcours a un état :
- **À découvrir** ;
- **Entamé** : un tampon, ou un module validé au tour de chauffe ;
- **Rodé** : tous les tampons jouables du parcours ;
- **Acquis** : Rodé, plus la révision J2 réussie sur chaque mission.

Le niveau global (Découverte → Référent) part du tour de chauffe et monte avec les parcours rodés :
- 1 parcours rodé → Pratique ;
- 3 parcours rodés → Autonome.

Le comptage de modules et les domaines v2 sont abandonnés. Implémenté dans `prototypes/atelier/engine.js` : `trackState`, `getReview`, `answerReview`, `reportReuse`.

## 3. Mesure (minimale, interne, sans pixel Meta)
Sept étapes suffisent à 30 personnes. Les sessions observées comptent davantage que le volume.

| Événement | Moment | Champs |
|---|---|---|
| `landing_view` | arrivée | utm_source, utm_campaign |
| `demo_complete` | fin du mini-jeu | réussi |
| `signup_complete` | compte créé | — |
| `warmup_done` | fin ou saut du tour de chauffe | niveau, sauté |
| `mission_start` / `mission_complete` | mission | module, score, tampon |
| `review_answer` | révision J2 | module, correct, réutilisé |

Indicateurs suivis :
- **activation :** première mission terminée et outil gardé, avant J2 ;
- **retour** à J2 et à J7 ;
- **réemploi déclaré ;**
- **cohortes** par canal : réseau, organique, Meta.

## 4. RGPD minimal avant la première personne externe
- Une page de confidentialité d'une page, liée sous le bouton d'inscription. Base légale : l'exécution du service.
- Deux cases facultatives et séparées : « Recevoir les nouveautés » et « Accepter d'être contacté pour un entretien ».
- Aucun traceur non essentiel, donc pas de bandeau cookies si la mesure reste interne et minimisée. **À vérifier** selon l'outil retenu.
- Hébergement dans l'UE et contrats de sous-traitance (DPA) signés.
- Bêta réservée aux personnes de 18 ans et plus.
- Un bouton « Supprimer mon compte ».
- Comptes réels par **lien magique** e-mail, pour retrouver sa progression sur un autre appareil. À construire : aujourd'hui, la progression est stockée seulement dans le navigateur (prototype).

## 5. Calendrier et modèle (écarts avec l'avis 007)
- **Pas de publicité Meta pendant les fêtes.** Le test Meta est décalé au **lundi 4 janvier 2027**. Le budget ne donne qu'un signal qualitatif (taux de clic, coût par visite, taux de jeu terminé) : pas de « création gagnante » à 60 € par création.
- **Les conversations avec les écoles et les entreprises démarrent dès S2**, en parallèle de la bêta. Argument : l'article 4 de l'AI Act, adouci par le règlement omnibus de juillet 2026 : l'entreprise doit « prendre des mesures » pour la maîtrise de l'IA de son personnel. Émile est une mesure simple et traçable ; ne jamais dire « obligatoire » ni « mise en conformité » (voir `faits-a-verifier.md` n° 10). Les cycles d'achat sont longs.
- **Offre fondateur.** Une précommande remboursable est proposée **après la 3e mission**, pour mesurer tôt la propension à payer. La cible « 5 achats sur 30 » est jugée optimiste.
- Le B2C sert aussi de canal vers le B2B : un bouton « Proposer Émile à mon équipe / mon école » après la 3e mission.
- Prix inchangés pour le test : 29 € TTC pour 3 mois, et les grilles école et entreprise de l'avis 007.

## 6. Reste à faire (hors prototype)
- Back-end minimal : comptes par lien magique, stockage de la progression, événements.
- E-mail à J2 « As-tu resservi ta consigne ? » avec une réponse en un toucher.
- Fiche datée unique « où est le bouton » (outils, offres, libellés), revue chaque trimestre.
- Vérification des faits marqués « à vérifier » dans les docs de missions.
