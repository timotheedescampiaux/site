# 040 · Test de niveau et pseudo

## Fichiers

- `prototypes/onboarding/index.html`, `app.js` et `styles.css` ajoutent le pseudo après inscription, la reprise depuis l’accueil et l’entrée directe au bureau. Le tour de chauffe reste disponible dans le code.
- `prototypes/atelier/app.js` et `sous-main.css` ajoutent l’invitation au-dessus des missions et le lien daté après le test. La démo reste sans bandeau.
- `prototypes/positionnement/index.html`, `test.js` et `test.css` présentent les sept interactions, les trois manches, les corrections, le profil et les liens vers le bureau et la mission conseillée.

## Choix et points d’attention

- Le pseudo est enregistré en minuscules. Son unicité reste locale au navigateur. Le placement est écrit en session et en local. Le compte simulé conserve aussi le résultat du test pour les reconnexions. Les saisies libres du test ne sont pas enregistrées.
- Le rang provisoire garde le meilleur palier atteint entre les manches. Le résultat final reprend l’estimation du moteur. Si une compétence n’a pas été testée, sa barre porte la mention « Non évalué ».
- Le score de la mécanique order accepte une suite incomplète sans inversion. L’interface impose toutes les étapes avant validation. Le moteur et la banque restent intacts.
- Les explications longues commencent par une phrase visible, avec la suite sous « Pourquoi ? ». Quitter un test en cours conserve le placement précédent.

## Vérifications

Les contrôles de syntaxe JavaScript et de différences Git ont réussi. Un essai Node avec DOM simulé a exercé les 30 défis, une session de 15 réponses, les deux passages de manche, les cinq barres, la sauvegarde et les cas de pseudo réservé, occupé, invalide et suggéré.

Chromium a été bloqué par le bac à sable, puis la demande d’exécution hors bac à sable a été refusée. Restent à vérifier avec Playwright le rendu à 390 × 844, le clavier, l’aide à 20 secondes, les animations et la navigation réelle depuis l’inscription jusqu’à la mission et à la reconnexion.
