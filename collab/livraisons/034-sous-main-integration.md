# 034 · Sous-main intégré au bureau Émile

Branche `chatgpt/021-integration` · Aucun commit.

## Résultat

Ouvrir `prototypes/atelier/index.html`. Le bureau utilise la prochaine mission, la ligne claire, la semaine, la révision éventuelle, les tampons et le Carnet du moteur. Le dessin de Sous-main et son avion ont leur propre modèle SVG pour préserver celui de la mission. Les huit tampons restent accessibles dans une grille fixe. Le script du bandeau défilant et les styles de l’ancien bureau ont été supprimés.

La carte crème regroupe les parcours par `famille` en trois colonnes de 5, 6 et 5 stations. À 960 px et moins, le chemin pointillé devient vertical. Chaque station ouvre son parcours. Les emblèmes pleins signalent une progression et « Tu es ici » suit la mission proposée. Le papier reste opaque pendant le dépliage et la cascade. Les animations respectent la préférence de mouvement réduit.

Le compteur ne retient que les missions faites du catalogue actuel. Le profil de démonstration fourni par le moteur inclut une ancienne mission hors catalogue, ce qui explique les 0 XP et 0 / 193 missions au premier affichage sans progression enregistrée. Aucun changement du moteur ou des données.

## Contrôles effectués

- Syntaxe de `app.js` et `git diff --check` validés.
- Exécution locale sous Node avec DOM simulé et moteur réel pour le profil neuf, la démo et une progression fictive de 10 XP. Trois familles, 16 stations, un seul repère et une station entamée pour le dernier cas.
- Contraste minimal calculé des 16 couleurs sur le fond crème de 5,40 pour 1.

## Validation Chromium par Claude

Le bac à sable a bloqué le lancement de Chrome et de Chromium Headless Shell. La demande d’exécution hors bac à sable a échoué. Les contrôles visuels et interactifs restent à faire.

- À 1280 et 390 px, contrôler le cadrage, les plis, les libellés et l’absence de débordement horizontal.
- Descendre puis remonter pour vérifier le déclenchement unique, puis activer la réduction des animations.
- Tester au clavier et au clic la mission, le retour au bureau, les stations, la révision si proposée, les tampons gagnés et le Carnet.
