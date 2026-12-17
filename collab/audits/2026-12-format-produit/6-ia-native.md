# 6 · Disrupteur IA-native — Émile peut-il apprendre à se passer de lui ?

17 décembre 2026 · Brief 063

**Verdict — Changer le cœur du produit si le coach réussit un test de retrait.** Je garderais le bureau web, le papier, le Carnet et les rappels. À l’ouverture, je proposerais « Essaie ta demande » sur un dossier fictif. Après une tentative, Émile pose une seule question adaptée à ce que la personne vient d’écrire. Au dossier suivant, il se tait. Si la personne attend sa question pour agir, on a créé une dépendance et la fiche gagne.

La simulation du brief 062 sait déjà faire respecter les horaires et distinguer demande et accord. Ses deux choix « Informer » et « Obtenir un accord » donnent aussi les mots qui manquent au débutant. **La seule raison de payer une IA ici est de pouvoir retirer ces choix tout en aidant quelqu’un qui bloque.** Je garderais la recopie du tableur et les renvois aux sources dans le document. Un modèle qui affirme avoir vérifié une cellule vaut moins que la cellule qu’on peut tester.

## Deux alternatives au jeu comme porte d’entrée

### A · Le coach qui questionne — mon premier essai

La personne écrit « Préviens la réception que le camion arrive à 16 h ». Émile demande « Quelle pièce du dossier te permet d’annoncer cette heure à la réception ? » La personne relit l’offre, distingue la disponibilité du quai de l’accord du fournisseur et reprend sa demande. Si elle avait déjà demandé une confirmation, le coach la laisse avancer immédiatement. Le Carnet propose alors une question réutilisable, « Qui doit encore me répondre avant que je m’engage ? »

Le modèle choisit une relance parmi quelques questions relues, avec une sortie « aucune aide » et une sortie « incertain ». Le dossier conserve seul l’état de la livraison. En cas de doute ou après quatre secondes sans réponse, proposer la fiche à déplier. Compter ces replis séparément.

**Effet recherché** — Au moins 8 personnes sur 12 savent ensuite déléguer et expliquer leur choix sans aide sur un dossier inédit. **Risque** — Une relance injustifiée apprend à douter d’une bonne réponse. Au-delà de 2 relances inutiles sur 20 demandes déjà correctes, suspendre l’essai.

### B · L’assistant qui produit deux brouillons

La personne confie à Émile deux messages à préparer à partir de la même offre, pour le fournisseur et pour la réception. Elle reçoit les brouillons côte à côte avec la source, corrige sa consigne puis compare les passages modifiés. Elle décide quel texte peut partir. Aucun envoi réel. L’intérêt d’une IA devient tangible quand il faut coordonner deux destinataires. Pour écrire une seule ligne évidente, chronométrer aussi l’essai à la main.

**Effet recherché** — Sur 12 essais, au moins 9 personnes distinguent correctement les deux messages et le temps médian baisse de 20 % à qualité égale face à la rédaction manuelle sur cas équivalents, ordre alterné. **Risque** — La fluidité masque une invention. Insérer un brouillon témoin identique pour tous qui annonce à tort un accord. Si deux personnes ou plus le valident, arrêter avant toute extension.

## Combien coûte réellement le coach ?

Base de calcul HT, hors franchise gratuite, sur [Scaleway Generative APIs, région Paris](https://www.scaleway.com/en/pricing/model-as-a-service/), Mistral Small 3.2 24B Instruct 2506 à 0,15 € le million de jetons entrants et 0,35 € le million sortant. Revalider modèle, région et prix avant achat. Hypothèses de dimensionnement par appel, dossier et historique inclus. Temps interne valorisé à 500 € par jour, infrastructure web existante, hors acquisition et support général.

| Budget estimé | A · Question | B · Brouillons |
|---|---:|---:|
| Appels par séance × jetons entrée / sortie | 2 × (1 200 / 100) | 4 × (2 000 / 500) |
| Modèle par séance | 0,00043 € | 0,00190 € |
| 30 personnes × 18 séances, pour comparaison | 0,2322 € | 1,0260 € |
| Conception, intégration et tests initiaux | 4 j = 2 000 € | 8 j = 4 000 € |
| Modèle pour 10 000 actifs × 8 séances par mois | 34,40 € | 152,00 € |
| Contrôle mensuel sur cas fictifs | 1 j = 500 € | 3 j = 1 500 € |
| **Total mensuel à ce volume après lancement** | **534,40 €** | **1 652,00 €** |

À ce volume, B doit apporter **1 117,60 € de valeur supplémentaire par mois** pour couvrir le surcoût récurrent. Je laisserais la première séance gratuite. Avant de vendre une certification, je proposerais à deux écoles un pilote accompagné à 500 € HT par groupe de 25 avec restitution agrégée des réussites sans aide. C’est un prix à tester. Une commande justifierait de poursuivre les entretiens, sans valider la rentabilité. Le modèle ne donne aucun point de niveau et ne corrige jamais sa propre production.

## Mes 30 prochains jours, du 18 décembre au 16 janvier

- **18–23 décembre · 1 jour.** Préparer 60 demandes fictives dont 20 complètes, 20 incomplètes et 20 ambiguës ou négatives. Fixer avant essai les relances acceptables. Toute invention d’accord bloque la suite. Vérifier le traitement à Paris et les conditions de conservation du prestataire avant toute saisie libre.
- **24 décembre–8 janvier · 2 jours.** Prototyper A à part, avec plafond de deux appels, sans compte transmis ni journalisation du texte. Afficher clairement l’appel distant. Tant que la conservation n’est pas clarifiée, tester uniquement les exemples rédigés à l’avance. Aucune pièce professionnelle. Rejouer les 60 cas après chaque changement de modèle.
- **9–13 janvier · 1 jour.** Si les contrôles passent, observer 12 volontaires hors bêta sur A et 12 autres sur fiche, répartis au hasard. Deux jours après, proposer à tous le même cas inédit sans aide, par exemple un devis à faire approuver avant commande. Compter les personnes qui confient une tâche précise, transmettent la contrainte et expliquent pourquoi elles attendent l’accord. Relever les absences. Budget A cumulé de 2 000 € de travail, plus 0,03096 € de modèle pour 72 séances au format A, hors recrutement.
- **14–16 janvier.** Préserver la vague 0 et son test papier de la salle à J2. Aucun appel distant dans les deux variantes du mail. Pour l’essai séparé, exiger 8 réussites sur 12 avec A et au moins 3 de plus qu’avec la fiche pour financer une répétition sur un autre métier. Si les deux groupes restent sous 8, revoir la tâche. Sinon, à résultat voisin, garder la fiche. En cas d’absences susceptibles de changer la décision, compléter l’observation.

Ces seuils orientent une dépense. Le cas inédit mesure un premier transfert en exercice. À J7, demander séparément quel geste a resservi au travail et si le coach était présent. Un bon brouillon produit avec Émile ne suffit pas à démontrer l’autonomie.
