# Brief 065 · « Les jeux manquent de clarté et de contexte. On cherche, on ne comprend pas, on ne voit pas l'intérêt. C'est catastrophique. » (fondateur, 17/12 après la v35)

Il a précisé : **« au niveau mécanique de jeu »**. Le problème n'est donc pas seulement de mieux écrire les textes. C'est la boucle de jeu elle-même qui est en cause : but, action, retour, victoire.

## Matériel
- Les captures de la v35 sont jointes (d = ordinateur, m = mobile) :
  - 0 = bureau ;
  - 1 = mail en messagerie, étapes a à e ;
  - 2 = fiche-recette ;
  - 3 = tableur ;
  - 4 = document.
- Le code est dans `prototypes/missions/*-v2.html`, `reformule-fiche.html` et `kit/`. La conception est dans `/home/user/site/docs/missions-v2.md`.

## Constats de Claude (à vérifier, compléter ou contredire)
- **Aucune mise en situation.**
  - Qui suis-je ? Pour qui je travaille ? Pourquoi c'est urgent ?
  - Le bandeau « Fournisseur · 9 h ou 16 h ? · Quai libre à 16 h » est télégraphique.
- **Du jargon et des consignes cryptiques.** Exemples : « B stock · C seuil · D commande — Rubans : B4 vide, C4 = 5 », « Avec tes mots (facultatif) », « Composer ma demande », « Surbrillance ».
- **Des gestes abstraits.** On ne sait pas ce qu'on doit faire ni pourquoi. Il y a trop d'étapes sans enjeu visible.
- **Aucune règle du jeu annoncée.** Rien ne dit ce qui fait gagner, ce qu'on gagne, ni combien d'étapes il reste.
- **Le bénéfice de l'IA n'est jamais montré.** On ne voit ni le temps gagné, ni l'avant/après, ni ce qu'on n'aurait pas su faire seul.

## Phase 1 · 4 relecteurs, un fichier chacun dans `collab/audits/2026-12-clarte-mecanique/<n>-<profil>.md`
1. **Novice, assistante administrative de 52 ans.** Elle utilise Outlook et Excel, n'a jamais utilisé d'IA, et joue sur téléphone.
2. **Étudiant de BTS pressé**, qui joue sur téléphone.
3. **Commercial sceptique.** Pour lui, « l'IA c'est du gadget ». Il joue sur ordinateur.
4. **Game designer de jeux éducatifs mobiles**, spécialiste de l'onboarding et de la lisibilité (FTUE, boucle de jeu, retours, objectifs).

Les profils 1 à 3 :
- jouent écran par écran à partir des captures, en monologue à voix haute (« je lis… je cherche… je ne comprends pas… je ferais… ») ;
- notent chaque moment où ils cherchent, ne comprennent pas ou ne voient pas l'intérêt, avec un niveau de gravité ;
- à la fin, disent en une phrase ce qu'ils ont appris et s'ils rejoueraient.

Le profil 4 :
- diagnostique la mécanique : but, action, retour, progression, victoire, enjeu ;
- propose une **boucle de jeu claire et commune** aux missions, avec les 30 premières secondes en détail ;
- la décline sur les 4 pilotes, avec des maquettes en texte minute par minute.

Contraintes à respecter :
- pas de vraie IA ;
- DA papier et encre ;
- 5 minutes ;
- mobile d'abord ;
- le joueur apprend ce que l'IA fait pour lui, pas ses failles.

## Phase 2 · Synthèse → `D/00-synthese-et-gabarit.md`
- Les 10 problèmes les plus graves, classés.
- Le **gabarit de jeu commun**, avec :
  - un écran d'ouverture : la scène, le personnage, l'enjeu, ce que l'IA va faire, les règles du jeu et comment gagner, en 3 à 4 phrases maximum ;
  - une seule action évidente à chaque instant, mise en évidence ;
  - un retour immédiat et visible sur l'action ;
  - un compteur clair ;
  - un moment « waouh » où l'on voit le gain de l'IA (avant/après, temps) ;
  - une fin qui dit concrètement ce qu'on sait faire de plus.
- Pour chaque pilote, la liste exacte des changements : textes réécrits mot pour mot, éléments à retirer, nouvelle séquence.
- Un plan de mise en œuvre par fichier, avec des zones séparables pour des runs parallèles.

Pas de données personnelles, clés ni secrets. N'écris que dans ce dossier. Aucun commit.
