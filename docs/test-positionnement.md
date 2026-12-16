# Le test de niveau d'Émile

Version 1 · 16/12/2026 · Fichiers : `prototypes/positionnement/` (branche `chatgpt/021-integration`).

## Ce que voulait le fondateur

- Un test complet mais fun, sans QCM.
- Il monte progressivement : les premiers résultats débloquent des défis plus durs ou plus faciles, comme le classement d'un jeu vidéo.
- Il couvre une large gamme de niveaux en peu de questions.
- Une seule erreur ne fait pas redescendre.

## Déroulé

| Manche | Défis | Choix des défis |
|---|---|---|
| 1 · Échauffement | 5 | Communs à tous, du plus facile au plus dur (difficulté −1,5 à +1,8) |
| 2 | 5 | Les 5 défis les plus proches du niveau estimé après la manche 1 |
| 3 · Le sprint final | 5 | Les 5 défis les plus proches du niveau estimé après 10 défis |

Dans une manche, on joue du plus facile au plus dur, avec au plus 2 défis de la même mécanique.

## Les 7 mécaniques (aucune n'est un QCM)

| Mécanique | Le joueur… | Exemple |
|---|---|---|
| Stylo rouge | raye les lignes que la source ne confirme pas | compte rendu, analyse de fichier, consignes d'agent |
| Consigne libre | écrit sa demande, les ingrédients s'allument en direct | résumé pour la directrice, brief de recherche |
| Deux bacs | envoie chaque carte dans le bon bac | « je colle / jamais tel quel », « rapide / réfléchi » |
| Remettre en ordre | touche les étapes dans l'ordre | confier un dossier à un agent |
| Curseur de confiance | règle combien il vérifie avant de s'en servir | 5 idées de titres, un article de loi |
| Corriger le chiffre | tape la bonne valeur | HT/TTC, pourcentage de hausse, remises successives |
| Caviarder | touche ce qu'il faut masquer avant de coller | ticket client, contrat, identification indirecte |

Il y a 30 défis : 5 pour la manche 1 et 25 en banque. Ils couvrent 5 compétences : Bien demander, Vérifier, Protéger les données, Choisir l'outil, Déléguer à l'IA. Les réponses partielles valent 0,5 (un oubli, une inversion).

## Comment le niveau est calculé

- **Modèle de Rasch.** Chaque défi a une difficulté *b*. La probabilité de réussir est 1 / (1 + e^−(θ−b)).
- **Estimation du niveau θ.** C'est la moyenne a posteriori sur **toutes** les réponses, avec un a priori N(0 ; 1,5²). Une erreur isolée pèse peu face aux autres réponses : elle ne fait pas chuter le niveau.
- **Palier.** Il y a un palier tous les 0,5 logit, de « Découverte 1 » (θ < −2,25) à « Avancé 3 » (θ ≥ 2,75), soit 12 paliers. « Référent » ne se donne pas au test : il se prouve en mission.
- **Fourchette.** On affiche aussi la fourchette (θ ± une erreur type), pour être honnête.
- **Profil.** Le profil par compétence donne le score moyen de chacune et oriente les missions conseillées.
- **Missions validées.** Une mission est validée quand son défi est réussi en entier et que sa difficulté ne dépasse pas le niveau estimé.

## Validation par simulation

Script : `scratchpad/place/sim.js`. 400 joueurs virtuels par niveau, avec des réponses tirées du modèle et notées 0 ou 1, ce qui est plus sévère que le vrai test, qui accepte les demi-points.

| Niveau vrai (θ) | Palier vrai | Écart moyen | Placé à ±1 palier |
|---|---|---|---|
| −2,0 | Découverte 2 | 0,95 | 86 % |
| −1,0 | Pratique 1 | 0,92 | 87 % |
| 0,0 | Pratique 3 | 0,83 | 87 % |
| 1,0 | Autonome 2 | 0,73 | 88 % |
| 2,0 | Avancé 1 | 0,82 | 82 % |
| 3,0 | Avancé 3 | 0,90 | 75 % |

- **Les 12 paliers sont atteints** sur 2 000 joueurs tirés au hasard.
- **Une erreur ne fait pas redescendre.** Un joueur parfait avec une seule erreur, même au 1er défi, reste au palier maximal.
- **Tous les défis sont utilisés.** Les moins vus sont les défis experts (≈ 200 passages sur 2 000), ce qui est normal.

## À faire avant et pendant la bêta

1. **Recalibrer les difficultés.** Les *b* actuels sont des estimations d'expert. Après environ 200 tests réels, il faudra réestimer chaque *b* à partir des réponses enregistrées (`reponses` dans le placement), puis retirer ou réécrire les défis qui ne discriminent pas.
2. **Revérifier les faits** des défis à chaque version (règle §6 ter) : congés légaux, RGPD, modes des outils.
3. **Mesurer** le taux de test commencé, puis terminé, et l'abandon par défi.
