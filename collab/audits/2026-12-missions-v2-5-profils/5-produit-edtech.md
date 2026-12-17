# 05 · Produit edtech — Est-ce que je reviens demain ?

17 décembre 2026 · Brief 060 · Revue des captures, du code et du plan de bêta. Les effets attendus restent à tester.

**Verdict — Garder et faire évoluer.** Je lancerais les trois pilotes en janvier. Je suspendrais la déclinaison des douze missions d’usage jusqu’à ce qu’un joueur puisse montrer ce que sa demande a changé et refaire le geste sur un cas neuf. Je réserverais le faux logiciel aux situations où manipuler le résultat apporte quelque chose.

## Ce qui marche

Le tableur est la meilleure démonstration commerciale. Un débutant voit comment passer d’une phrase à cinq décisions de stock sans connaître la syntaxe. Dans la note, toucher « p. 14 » éclaire le passage qui justifie le chiffre. Ces gestes donnent une raison de préférer Émile à une vidéo. Le bureau en papier, l’objectif épinglé et l’avion à l’envoi donnent une identité commune à trois métiers de l’IA. Je les garderais, simulation annoncée comprise.

## Où le jeu perd le joueur

**1 · Critique — On peut gagner sans obtenir le résultat promis.** Sur la capture 2, « Mission accomplie » couronne « Je reviens vers vous pour la livraison ». Le fournisseur attend un choix entre deux horaires, le quai est libre à 16 h (`kit/reformule.js`). Le contraste arrive après l’envoi. Dans le tableur, laisser la seconde demande vide déclenche « Améliore la formule » et livre la même formule robuste que la consigne précise (`kit/assistant.js`, `formule.js`). Dans la note, un texte non vide suffit à valider (`apps.js`). Le moteur accorde le tampon en fin de parcours et compte les ingrédients reconnus dans le fil (`mission-v2.js`). Une école peut y lire de l’assiduité. Elle ne peut en déduire une compétence autonome.

**2 · Majeur — Le premier gain est caché sur téléphone.** Le bureau propose « Nouveau format à tester » et « une fausse appli » à côté d’un autre « Commencer » (captures 8–9). Utile pour recruter des testeurs, faible pour convertir un visiteur. Puis l’Assistant recouvre la source dans les trois captures mobiles. La formule coupe même « Non » en deux. Je mettrais une seule entrée en tête, « Réponds à trois mails avant 10 h », puis un extrait épinglé dans le volet, par exemple « Quai libre à 16 h ». Vérifier à 320 px avec clavier ouvert, point encore ouvert dans la livraison 059.

**3 · Majeur — La répétition prend le dessus.** Je rejouerais pour voir la colonne se remplir. Au troisième mail, si « Demander → Insérer → Envoyer » suffit, je remplis un formulaire. Le bilan accumule les explications avant la demande à emporter. Le bureau affiche 0/2 alors que la conception recommande une mission à la première visite (`missions-v2.md`, §4). Je viens de réussir et il me manque déjà quelque chose. Je donnerais la journée pour acquise dès la première mission, avec une suite facultative annoncée au bilan.

**4 · Important — Le défi perd sa destination.** « Défier un collègue » partage « en 5 min » et renvoie à l’accueil générique (`prototypes/atelier/carnet.js`, `challenge`), même quand le bilan affiche 11 secondes. Cette capture ne mesure pas la durée typique. Partager uniquement le cas fictif avec un lien direct jouable sans compte. Mesurer les premiers résultats obtenus depuis ce lien, pas les ouvertures du menu de partage.

## Deux paris à départager

**A · Faire répondre le bureau.** Sur le dernier mail, le fournisseur relance « Quel créneau dois-je réserver ? » ou renvoie un bon de livraison à 16 h suivant le brouillon envoyé. Laisser compléter à la main ou demander une retouche. Montrer le bon immédiatement. Le lendemain, proposer de traiter les stocks de cette livraison. **Coût estimé** de 2 à 4 jours-personnes pour la première boucle, écriture et tests mobiles compris. **Risque** de mal interpréter le texte libre. Limiter la détection aux horaires explicites et proposer un choix en cas d’ambiguïté. **Effet attendu** sur l’activation et le retour J1 grâce à une conséquence visible, sans leçon sur les failles de l’IA.

**B · Remplacer une partie du catalogue par des défis de 90 secondes.** À J7, une association attend une réservation de salle. Choisir les informations à joindre à la demande, puis voir l’invitation se remplir. Masquer les suggestions au premier essai, offrir l’aide ensuite. Même geste dans un univers étudiant, partageable tel quel. **Coût estimé** de 4 à 6 jours-personnes pour le gabarit, puis ½ à 1 jour par cas relu et testé, soit 54 à 106 jours pour 100 cas en français. **Risque** de réussir par reconnaissance. Faire reformuler la demande sur un autre cas en entretien. **Effet attendu** sur la réactivation et la preuve de transfert.

Je financerais A d’abord, puis trois variantes de B. Le kit mutualise l’interface, mais chaque scénario porte ses motifs français et ses réponses (`simulation.js`, `synthese.js`). Chronométrer écriture, tests et corrections sur ces variantes, puis en adapter une dans une seconde langue avant de budgéter l’Europe.

## Décider après la bêta

Sur 30 personnes, suivre les parcours individuels sans conserver les saisies ni diviser la cohorte en test A/B. Garder les seuils du plan (§7) pour l’ensemble de la bêta et isoler les expositions v2. Viser 21 premières fins à J0, 12 retours à J2 et 9 actifs à J7. Relever aussi le premier résultat utile, les retours J1 avant relance et le réemploi déclaré à J7 (cible de 40 % des actifs). Si les fins sont nombreuses mais que le geste disparaît sans puces, retravailler A avant d’étendre le catalogue.

**Offre.** Garder gratuits le premier cycle, la copie et le défi. Tester « Ça m’intéresse » pour une série métier après un premier réemploi. Pour une école, montrer la réussite sur cas inédit avec et sans aide. Pour une entreprise, demander à voir en entretien comment la personne a adapté la consigne sur un exemple fictif de son métier. C’est cette démonstration que je vendrais avant de promettre des heures économisées.
