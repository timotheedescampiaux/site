# Livraison 029 · Le bureau sur une page

## Bureau

Le bandeau « Je veux progresser » ouvre la prochaine mission. Les trois portes et la recherche de tâches ont disparu. La recherche du Carnet reste disponible. Le niveau et la semaine précèdent la carte, puis viennent les tampons, le Carnet et le conseil du jour. La révision reste accessible sous la carte quand le moteur la propose.

L’escalier à cinq marches distingue la progression globale du prochain effort. Le crayon posé sur la marche active reprend le motif du bureau et indique où reprendre. Seule cette marche porte les trois crans I, II et III. Le badge, la phrase d’origine, la jauge et l’XP manquante donnent le détail sans survol. Les quatre autres phrases sont disponibles au survol des marches.

La carte réunit trois familles sur un même chemin pointillé. Chaque station affiche son dessin, son nom, son accroche, sa jauge, le nombre de missions faites sur le total et, le cas échéant, l’étoile des premiers pas. Un toucher ouvre directement le parcours. Son en-tête présente l’objectif, les acquis et le public. Le retour « Tous les parcours » ramène au titre de la carte. Sur petit écran, les stations se suivent verticalement.

## Les 16 emblèmes au trait

| Parcours | Dessin |
| --- | --- |
| 01 · Premiers gains | Éclair |
| 02 · Écrire et répondre | Enveloppe et crayon |
| 03 · Réunions | Bulle de dialogue |
| 04 · Lire et synthétiser | Feuillets superposés |
| 05 · Tableurs et chiffres | Histogramme |
| 06 · Chercher et vérifier | Loupe et coche |
| 07 · Présenter et convaincre | Écran de présentation et courbe |
| 08 · Clients et ventes | Mallette |
| 09 · Équipe et RH | Deux silhouettes |
| 10 · S’organiser | Calendrier |
| 11 · Protéger | Bouclier et coche |
| 12 · Ton assistant sur mesure | Curseurs de réglage |
| 13 · Contenus et visuels | Paysage encadré |
| 14 · Apprendre et évoluer | Livre ouvert |
| 15 · Automatiser et déléguer | Flèches en boucle |
| 16 · Piloter l’IA dans l’équipe | Organigramme |

## Mission compte rendu

Les quatre écrans et les règles de `EMILE_CR2` sont conservés. L’envoi est simulé.

- Bloc-notes ligné, écriture Kalam avec repli cursif, numéros au feutre et surlignage interne. Les notes se replient sur mobile.
- Huit cartes illustrées, quatre emplacements dans la demande, déplacement animé et retour dans la main au second appui. Une cinquième sélection secoue la main et déclenche un message accessible.
- Mail avec destinataires et objet, voyants de structure et d’exhaustivité, rédaction ligne par ligne. Le brouillon reste sans rubriques tant que la consigne de structure manque, conformément au moteur.
- Relecture au stylo rouge, correction ou suppression réversible, enveloppe animée, notification et fil de réponses. Les heures sont fictives.
- Verdict par tampon ou trois compteurs avec détails consultables, leçons des pièges au dos des cartes et mail expert surligné en vert après réussite.
- Boutons natifs, focus visible, états pressés et prise en compte du mouvement réduit.

## Fichiers touchés

- `prototypes/atelier/app.js` rend le bureau, la carte, l’en-tête de parcours et la mission.
- `prototypes/atelier/programme-v4.css` porte la mise en page, les illustrations et les animations.
- `prototypes/atelier/index.html` ajoute Kalam à la requête Google Fonts existante.
- `collab/livraisons/029-tableau-de-bord-one-page.md` documente la livraison.

## Contrôles

`node --check` et `git diff --check` passent. Un essai Node avec DOM simulé et moteur réel couvre les 15 seuils, les cinq marches, les trois zones et 16 stations, l’ouverture d’un parcours, la sélection et le retrait, la limite de quatre cartes, les deux verdicts, le nouvel essai, la validation simulée, la fiche, le Carnet et la sortie. Le contraste minimal calculé pour les 16 couleurs de titres sur le fond de carte au repos est de 5,40 pour 1.

Chromium a été bloqué par le bac à sable et la demande d’autorisation de lancement a échoué. Restent à vérifier dans un navigateur le rendu à 390 px, les animations, le chargement des polices, le parcours clavier et la conformité AA complète. Aucun commit.
