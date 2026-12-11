# Livraison 023 · Corrections des sept missions

Les sept premiers parcours tiennent chacun dans un dossier simulé. Le bilan permet de reprendre la décision en cause et ouvre la boîte à outils et les essais facultatifs après réussite. Les en-têtes et les jetons de palette du brief 021 sont repris sur les sept pages. Les tampons déjà acquis restent dans la collection.

| Mission | Nouveau barème | Seuil |
|---|---|---|
| [Le devin du mot suivant](../../prototypes/missions/devin.html) | 1 point pour l’année retrouvée dans le document, 1 pour « Non trouvé » au volume annuel absent. Les valeurs de plausibilité sont des valeurs de jeu. | **2/2 · Devin démasqué** |
| [Rapide ou réfléchi ?](../../prototypes/missions/rapide-reflechi.html) | 1 point pour le mail, 1 par transition contrôlée avec les renforts confirmés, 1 pour la date du courrier officiel. Le budget simulé est de 25 min. Mail rapide, planning rapide, courrier, relance et deux contrôles coûtent ensemble 25 min. Le samedi matin manque de deux personnes après 7 h de repos et le dimanche matin manque d’une personne après 9 h. | **4/4 · Bon tempo** |
| [Assemble ta demande](../../prototypes/missions/assemble.html) | 1 point par bloc. Objectif, contexte et format sont déjà en place dans le brouillon. Le garde-fou vaut 1 point si la rectification remplace la remise inventée par une modalité de réservation autorisée. L’aperçu affiche le passage modifié. | **4/4 · Demande carrée** |
| [Collable ? Caviarde !](../../prototypes/missions/caviarde.html) | 1 point par fragment interdit retiré du texte collé (identifiant, indice d’annuaire, restriction de santé et signature « Karim ») et 1 point par détail utile conservé (aménagement, horaires). Le voisin et l’assistant RH répondent au texte visible. | **6/6 · Feutre noir** |
| [Recherche approfondie](../../prototypes/missions/recherche.html) | 1 point pour le périmètre choisi, 1 si chaque chiffre présenté a une source ouverte et 1 si tous les chiffres sont défendables dans ce périmètre. Un seul chiffre suffit. Les extraits, y compris celui des 35 %, sont affichés près des affirmations. | **3/3 · Tête chercheuse** |
| [Skills](../../prototypes/missions/skills.html) | 1 point pour chacune des trois sorties simulées attendues. Les deux formulations hebdomadaires donnent un rapport et le mail donne un résumé. Le dossier [rapport-hebdo](../../prototypes/missions/rapport-hebdo.zip) contient le [SKILL.md](../../prototypes/missions/rapport-hebdo/SKILL.md) et l’[installation par outil](../../prototypes/missions/rapport-hebdo/installation.md). | **3/3 · Procédure prête** |
| [Sous-agents](../../prototypes/missions/sous-agents.html) | 1 point pour la répartition des lots, 1 pour la règle TTC appliquée à la relance, 1 pour le total retrouvé dans le devis Orme et 1 pour la comparaison correcte avec Tilleul. | **4/4 · Dossier comparable** |

Le cas RH autorise uniquement un assistant interne pour une liste de tâches générique. La mention dans un annuaire ne vaut pas autorisation et une restriction de port de charge révèle une information de santé lorsque la personne est identifiable. [CNIL · Donnée sensible](https://www.cnil.fr/fr/definition/donnee-sensible) · [CNIL · Anonymisation](https://www.cnil.fr/fr/technologies/lanonymisation-de-donnees-personnelles)

## Vérifications

- Exécution des sept parcours en JavaScript avec simulation du DOM et du stockage. Chaque test passe par un résultat bloquant, une reprise et un tampon. Le test du bureau vérifie les sept liens de lancement, tampons et liens de la boîte à outils. L’archive `rapport-hebdo.zip` passe le test d’intégrité.
- Les styles utilisent des conteneurs fluides, le retour à la ligne et des boutons d’au moins 44 px. Chromium a été bloqué au démarrage par le bac à sable et la demande d’exécution hors bac à sable a été rejetée. Les rendus à 390 et 1 280 px restent à vérifier dans un navigateur.
- La durée de cinq minutes est une cible de conception. Elle reste à mesurer au premier essai sur téléphone avec des débutants.
