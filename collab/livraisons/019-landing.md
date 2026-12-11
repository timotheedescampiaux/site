# Livraison 019 — Page d’accueil publique d’Émile

Branche `chatgpt/019-landing`. Ouvrir [la page d’accueil](../../prototypes/landing/index.html) directement dans un navigateur. Le prototype tient dans un fichier HTML avec CSS et JavaScript natifs. Les polices Google Fonts ont des équivalents système.

## Ce qui est livré

- La promesse « Ton compagnon de pratique pour l’IA » et une chasse à l’invention jouable dès le premier écran, sans compte. L’IA a ajouté un détail à un compte rendu fictif. Le joueur le repère à partir des notes, reçoit une explication pour chaque choix et peut rejouer. Les 20 secondes sont un ordre de grandeur pour une situation et un choix.
- Les huit parcours du programme v3, chacun illustré par un usage de travail, puis le déroulé d’une mission de cinq minutes. Une fiche de relecture peut servir dès le prochain compte rendu. Le lien vers l’atelier existant donne accès à la démo complète.
- Une présentation des usages envisagés pour les écoles et les entreprises, et une FAQ sur les données, le prix et le niveau de départ. La gratuité du mini-jeu est explicite. Les options freemium sont présentées sans tarif avant validation.
- Deux appels « Créer mon compte ». Sur cette branche, le prototype d’inscription du brief 018 est absent. Les deux appels ouvrent une boîte de dialogue qui l’indique et donne accès à l’atelier existant. Une fois le brief 018 intégré, les deux appels devront pointer vers son écran d’accueil.

## Choix

La démo sert de visuel principal et rend la promesse vérifiable immédiatement. Sur mobile, le lien « Essayer le mini-jeu » amène directement à l’exercice. Le fond crème, les nuances de sable, les fiches à coin coupé et le tampon É reprennent la charte. La terre cuite porte les actions et le bleu d’encre `#23466B` distingue l’espace de pratique. Les métadonnées de titre et de description préparent le partage de la page. Les réponses au jeu vivent uniquement en mémoire dans la page.

## Vérifications

Le contrôle Node en DOM simulé couvre les trois réponses, le débrief, le rejeu, le retour du focus et l’ouverture de la boîte de dialogue depuis les deux appels. Les huit parcours, les trois questions de la FAQ, les références d’accessibilité et les liens locaux ont été vérifiés dans le HTML. Les contrôles d’espacement Git n’ont signalé aucune anomalie.

Le CSS prévoit une seule colonne pour le premier écran et deux colonnes pour les parcours à 390 px. Chromium a été bloqué au démarrage par le bac à sable et la demande d’exécution hors bac à sable a été rejetée. Le rendu réel à 390 px et sur grand écran, le comportement natif au clavier et la durée auprès de nouveaux joueurs restent à confirmer. Aucune capture n’a été produite.

Aucun commit créé.
