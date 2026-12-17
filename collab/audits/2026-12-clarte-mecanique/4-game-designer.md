# 04 · Game design mobile · La mission peut se terminer alors que le travail reste à faire

Relecture de conception v35, phase 1. Captures 0 à 4, lecture de kit/ et des décisions de missions-v2.md. Les comportements déduits du code sont distingués des états photographiés. Les durées proposées sont un budget de conception, sans mesure auprès de joueurs.

## Verdict

Le meilleur moment des quatre pilotes tient dans une ligne de 1d. « Confirmé · Je réserve 16 h. » Quelqu’un vient de prendre un engagement grâce à mon geste. Puis 1e me donne la réponse à envoyer, déjà rédigée et correcte. Je peux finir sans avoir décidé ce que cet accord change pour la réception. Le jeu consacre plusieurs écrans à me faire demander un brouillon et joue à ma place le moment qui donnerait du sens à ce brouillon.

**Bloquant** indique que le joueur peut réussir l’interface en ratant la tâche. **Majeur** indique qu’il doit deviner la règle ou le geste suivant.

| Dimension | Diagnostic | Conséquence |
|---|---|---|
| Victoire · bloquant | Dans reformule.js, prevenu affiche 2/2 même quand le constat signale une livraison annoncée sans accord. Dans apps.js, un seul passage non vide active la finalisation. Deux identifiants de blocs suffisent à signaler deux options, même après réécriture. | Le signal le plus lisible contredit le résultat. Un tampon de participation est légitime. Le confondre avec une preuve de réussite rend le retour correctif facultatif. |
| Action · bloquant | En 1a et 2a, la première tâche proposée est une formulation sans effet. Le champ qui lui ressemble en 3 et 4 pilote réellement la simulation. En 1b, si je choisis d’obtenir un accord, ai-je demandé quelque chose à l’Assistant ou au fournisseur ? | La première mission enseigne à ignorer le principal contrôle des deux suivantes. Supprimer ce champ du démarrage. Distinguer visuellement ma commande à l’Assistant du courrier destiné à un tiers. |
| But · majeur | 3a demande Oui ou Non. Le bandeau impose un troisième état. En 4a, « dépose une note » ne dit rien de la comparaison attendue. La consigne parle d’extension alors que synthese.js propose maintien ou prolongation de l’essai. | Un joueur consciencieux peut suivre exactement la consigne et manquer le cas décisif. Annoncer les trois états du stock et choisir un seul arbitrage pour Karim. |
| Retour · majeur | 1c montre la demande et le mail après insertion. En 1d, l’envoi et la réponse sont bien distincts, mais le rappel affiche encore l’offre initiale. En 4a, je lis p. 6 tandis que l’Assistant affiche p. 14. | Je ne sais plus quelle pièce a servi ni ce qui vient de changer. Garder la source choisie au-dessus de son effet et remplacer le rappel périmé. |
| Progression · majeur | objectif.js compte selon le pilote des envois, des lignes ou un dépôt. Le premier segment est déjà coloré à zéro. La fiche numérote les étapes sans annoncer leur total. | 0/1 ne m’aide pas à reprendre après interruption. Nommer le geste en cours et séparer l’avancement de la tâche de celui du parcours. |
| Enjeu · majeur | Le bureau 0 promet une mission, propose trois entrées puis met « Commencer » sur une quatrième. Les intitulés décrivent des travaux que je sais peut-être déjà faire. | Avant même de jouer, je dois choisir une pédagogie à l’aveugle. Montrer une entrée conseillée avec son gain concret, puis un lien discret vers les autres. |

Je conteste trois absolus du constat initial. Karim et sa réunion donnent déjà un contexte. Les compteurs existent. Le bilan de objectif.js prévoit même un contraste conditionnel et une durée. Le problème est leur disponibilité **au moment de décider**. Une durée écoulée ne mesure aucun temps économisé. Un bon premier essai mérite aussi de montrer le gain, sans imposer une mauvaise demande préalable.

Sur 1c, 3b et 4b, le bandeau traverse respectivement le sujet, les lignes et le titre de note. Une capture pleine page ne prouve pas un recouvrement permanent en usage réel. Tester le défilement clavier ouvert. Même sans collision, le joueur doit rapprocher mentalement deux surfaces éloignées pour comprendre un seul geste.

## Boucle commune proposée · Donner une pièce → demander un résultat → s’en servir

Règle de conception pour chaque pilote. Si je peux retirer l’Assistant en conservant exactement la même décision et le même effort de production, la mission ne démontre rien. Laisser au joueur le jugement métier. Confier au simulateur la transformation visible de la matière brute.

1. **1/3 · Choisis ce qui compte.** Une personne attend quelque chose. Une pièce est déjà lue par l’Assistant. Toucher une seconde pièce ou une condition ajoute immédiatement une ligne à la demande. Retoucher ce choix reste possible.
2. **2/3 · Fais produire.** Choisir l’effet recherché parmi deux intentions plausibles. La demande complète tient au-dessus d’un seul bouton doré qui nomme le livrable. Le toucher fait apparaître le résultat sous les données d’origine, au même endroit. Souligner les mots ou valeurs issus du choix. Aucun écran de confirmation de la commande à l’Assistant.
3. **3/3 · Utilise le résultat.** Le joueur engage le brouillon dans la situation, observe la conséquence puis tranche. En cas d’écart, montrer la conséquence exacte et rouvrir uniquement le choix utile. Un bon choix fonctionne d’emblée. Le dernier geste laisse une trace dans le travail lui-même, par exemple « Réception prévenue · 16 h confirmé ». Le compteur désigne l’étape en cours. Seul ce reçu décrit l’issue.

Fin sur la feuille, sans écran de victoire. Afficher séparément l’état du dossier, le tampon unique de participation et un modèle copiable. On peut quitter avec un dossier ouvert. Un cas bref inédit, aide repliée, permet de distinguer compréhension et simple exécution. Aucun compte à rebours. Si une reprise prend la cinquième minute, laisser le cas inédit disponible au retour.

**Contrat mobile.** Une feuille crème, une preuve jaune, l’encre bleue pour la production, un bouton plein pour agir. Les alternatives sont des choix de contenu sur la feuille, jamais deux boutons de navigation concurrents. Le libellé explique l’effet même sans couleur. Une colonne, progression dans le flux, cibles de 48 px, source condensée visible à 320 px, clavier fermé au départ. Remplacer le panneau Assistant flottant par une zone de production intégrée. Focus sur le premier changement, annoncé à voix haute par le lecteur d’écran. Conserver le tableau et les renvois, seuls outils dont la manipulation démontre un gain.

### Les 30 premières secondes, geste par geste

Exemple de la messagerie après le toucher sur le bureau. Les temps indiquent un rythme de lecture possible. Rien ne change tout seul.

| Temps | Ce que je vois et fais | Ce que le jeu rend immédiatement |
|---|---|---|
| 0–5 s | « 5 min · 1/3 Choisis ce qui compte » puis « Obtiens le créneau ». Mention courte « Simulation locale · Envois fictifs ». | La scène et la première pièce sont déjà ouvertes. Aucun bouton Jouer. |
| 5–12 s | « Tu coordonnes les livraisons. Le fournisseur propose 9 h ou 16 h et la réception doit préparer le quai. Donne à l’Assistant la disponibilité du quai pour qu’il rédige ta réponse. Tu as réussi quand le fournisseur a confirmé une heure possible et que la réception connaît cette heure. » | « L’Assistant lit déjà → Offre · 9 h ou 16 h ». |
| 12–18 s | Sur le papier jaune « Note interne · Quai libre à 16 h » puis **[Donner la note à l’Assistant]**. Je touche. | La note porte « Jointe à la demande · Retirer ». La demande commence par « À partir de l’offre et de la disponibilité du quai… ». Aucune transmission externe. |
| 18–24 s | « 2/3 Fais rédiger · Que doit faire le fournisseur ? » Je choisis entre « Prendre connaissance de l’horaire » et « Confirmer le créneau ». | La demande se complète sous mes yeux avec le verbe choisi et 16 h. |
| 24–30 s | **[Rédiger le mail]** | Deux fragments deviennent « Bonjour, le quai est libre à 16 h. Pouvez-vous confirmer la livraison à 16 h ? Merci ! » L’heure et la demande d’accord sont soulignées. « Brouillon · Rien envoyé ». Le prochain geste est **[Envoyer au fournisseur]**. |

Si je choisis d’informer, je vois une phrase informative et peux l’envoyer. Le fournisseur accuse réception sans réserver. Le jeu me laisse constater la différence. Aucune faute artificielle injectée dans le brouillon.

## Quatre maquettes mobiles · cinq minutes chacune

Chaque ligne représente l’état utile de la feuille. Les crochets indiquent le geste principal du moment. Les flèches indiquent son effet ou le geste suivant. Les variantes sont des propositions de conception.

### 1 · Messagerie — obtenir un engagement réel dans la fiction

| Minute | Feuille et interaction |
|---|---|
| 0–1 | Séquence ci-dessus → « À · Fournisseur / Brouillon modifiable / [Envoyer au fournisseur] ». Après le toucher, le courrier est daté « Demande envoyée · En attente ». |
| 1–2 | « 3/3 Utilise la réponse / Nouveau message du fournisseur / [Lire sa réponse] » → « Je réserve 16 h. » La note du quai et la réponse sont maintenant côte à côte sur deux lignes. Si simple information → « Merci pour l’information. Aucun créneau réservé. » → [Demander une confirmation]. |
| 2–3 | « Réception · Quand préparer le quai ? / Que peux-tu annoncer ? ○ Horaire proposé ○ Horaire confirmé ». Mon choix produit le second mail à partir du fil. « Préparez le quai pour 16 h, le fournisseur a confirmé. » → [Envoyer à la réception]. |
| 3–4 | « Réception · Quai prévu pour 16 h » → dossier réglé. Si j’annonce un accord absent, juxtaposer « Fournisseur · Aucun créneau réservé » et « Réception · Équipe mobilisée à 16 h » → [Rectifier le message]. Une attente honnêtement signalée laisse le dossier ouvert. |
| 4–5 | « Autre livraison · 9 h ou 17 h / Ouverture à 15 h / Quelle réponse demander ? » → [Demander l’accord pour 17 h] → « 17 h demandé, encore à confirmer ». Reçu « Tu sais faire rédiger deux messages à partir d’un même fil en distinguant demande et accord. » [Copier le modèle]. |

**Pourquoi garder la messagerie ?** Seule la réponse d’un tiers change ce que je peux dire ensuite. Retirer la boîte de réception décorative tant qu’aucun message ne nécessite de choix. Après retouche libre, faire déclarer l’intention et indiquer « Résultat déclaré ». Ne jamais prétendre avoir compris le texte.

### 2 · Fiche-recette — répéter le geste sans simuler une réservation

« Tu prépares les réponses de l’équipe livraison. Le quai est libre à 16 h et le fournisseur propose 9 h ou 16 h. Fais rédiger une demande à l’Assistant puis compare-la à un exemple. Tu réussis si tu sais quoi demander et ce que tu peux annoncer avant l’accord. »

| Minute | Feuille et interaction |
|---|---|
| 0–1 | « 1/3 · Offre déjà lue / 9 h ou 16 h / Note interne · Quai libre à 16 h / [Joindre la note] » → la fiche relie la source à « Heure possible · 16 h ». |
| 1–2 | « 2/3 · Je veux ○ informer ○ obtenir une confirmation / [Rédiger mon brouillon] » → l’offre et la note deviennent un courrier modifiable. La demande complète reste lisible en marge. |
| 2–3 | « 3/3 · Mon brouillon / Quelle réponse est-ce que j’attends ? ○ Un accusé de lecture ○ Un accord pour 16 h / [Déplier l’exemple] » → deux passages alignés, ma phrase puis « Pouvez-vous confirmer 16 h ? ». Si l’intention diverge → [Changer le verbe]. |
| 3–4 | « Exemple uniquement · Le fournisseur répond “Je réserve 16 h.” / Ton dossier · Aucun envoi ». Je choisis la ligne à préparer pour mon équipe, « 16 h confirmé » ou « 16 h envisagé, accord attendu ». [Comparer les deux situations] → le cachet « Accord » reste uniquement sur l’exemple. |
| 4–5 | « Sans modèle · Offre 9 h ou 17 h / Quai ouvert dès 15 h ». Je choisis l’heure et le statut. [Vérifier] → « 17 h possible, accord à demander ». Reçu « Tu sais donner une contrainte à l’Assistant et demander un engagement précis. » [Copier la recette]. |

**Décision de test.** Conserver la fiche comme variante du même apprentissage. Comparer les deux supports sur le cas inédit identique, sans exemple, avec les mêmes choix d’heure et de statut. Un meilleur taux de dépôt sur la fiche ne prouverait rien sur le transfert.

### 3 · Tableur — transformer une règle en cinq décisions

« Tu prépares la commande de fournitures. Commande uniquement sous le seuil et laisse de côté les stocks inconnus. L’Assistant peut écrire une formule à recopier sur les cinq articles. Tu réussis si la liste contient tous les articles nécessaires et aucun achat incertain. »

| Minute | Feuille et interaction |
|---|---|
| 0–1 | « 1/3 · Stylos 4 en stock / seuil 8 → Oui. Rubans ? / seuil 5. Que faire sans inventaire ? ○ Compter zéro ○ Attendre le relevé ». [Appliquer cette règle] → « Stock inconnu → en attente » si choisi. |
| 1–2 | « 2/3 · En D2, compare le stock B2 au seuil C2. Oui en dessous, Non sinon. Si le stock manque, laisse la case vide. » [Écrire la formule] → formule visible et aperçu « Stylos · 4 < 8 → Oui ». N’exiger aucune saisie de syntaxe. |
| 2–3 | « 3/3 · [Recopier jusqu’en D6] » → les cinq résultats apparaissent ensemble. « Stylos Oui / Blocs Non / Rubans — en attente / Boîtes Non / Pochettes Oui ». La case D4 reste vide, la mention est en marge. Si zéro par défaut → « Rubans ajoutés sans inventaire » → [Revoir la règle du stock manquant]. |
| 3–4 | « [Tester un arrivage] / Rubans · seuil 5 ». Sur une copie, je passe de stock inconnu à 0 puis 5 → « En attente → Oui → Non ». La vraie liste reste visible. « [Préparer la commande] » → « Stylos et Pochettes · 1 relevé attendu ». |
| 4–5 | « Nouveau lot · seuil 3 / stock 0. Commander ? » Choix puis [Vérifier] → « Oui, zéro est une quantité connue. » Reçu « Tu sais faire écrire une règle qui se recopie et distingue zéro d’une case vide. » [Copier la demande]. |

**Critère métier.** Vérifier les cinq résultats et le comportement de la formule sur les valeurs de test. Cinq cellules remplies seraient un mauvais objectif puisque la bonne réponse pour D4 est vide. Reléguer Formules et Surbrillance dans les outils secondaires.

### 4 · Document — donner à Karim deux options argumentées

« Tu prépares la réunion de Karim à 14 h. Il doit choisir entre garder la tournée actuelle et prolonger l’essai du second passage. Fais transformer quatre extraits par l’Assistant en deux options avec leurs sources. Tu réussis si Karim peut comparer les retards, le coût et la condition de l’essai, puis retrouver le chiffre clé. »

| Minute | Feuille et interaction |
|---|---|
| 0–1 | « 1/3 · Dossier de 40 pages / 4 extraits fournis · Délais, essai, budget, déploiement / Karim doit choisir / ○ Résumer les faits ○ Comparer deux options ». La sélection change le plan miniature de la note. |
| 1–2 | « 2/3 · Pour Karim, compare les deux options, indique la condition de l’essai. [Ajouter les références] » → chaque rubrique reçoit un emplacement de source. [Préparer la note] → quatre extraits deviennent deux paragraphes parallèles. Si résumé simple, proposer [Faire ressortir les deux options] en conservant les chiffres. |
| 2–3 | « 3/3 · Maintenir / 18 retards sur 100 observés p. 6. Prolonger / 8 sur 100 pendant l’essai p. 14, 120 € par semaine sur 150 € disponibles p. 25. Un secteur testé, chauffeur de réserve requis p. 37. » [Vérifier les 8 retards] → extrait p. 14 déplié sous la phrase. |
| 3–4 | « Que peut-on dire à Karim ? ○ 8 retards sur 100 partout ○ 8 sur 100 sur le secteur testé ». [Insérer la conclusion] → la phrase retenue prend place dans la note. Si généralisation, rapprocher la phrase de « Un seul secteur testé » → [Préciser le périmètre]. [Déposer la note] → « Karim peut comparer les deux options et retrouver le résultat p. 14. » |
| 4–5 | « Karim demande si le budget suffit. Quelle pièce lui ouvrir ? » Je choisis parmi les quatre pages → p. 25 montre les deux montants et 30 € de marge hebdomadaire. Reçu « Tu sais faire produire une comparaison sourcée et retrouver la preuve d’un chiffre. » [Copier le modèle]. |

**Critère métier.** Le simulateur connaît les blocs produits, les sources consultées et la conclusion choisie. Il peut montrer les éléments manquants avant dépôt. Pour du texte libre, proposer une relecture guidée avec les extraits, signalée comme autoévaluation. Aucune validation sémantique fictive. La décision revient à Karim.

## Ce que je testerais avant d’ajouter du contenu

- À 10 secondes, masquer la feuille. Le joueur peut-il nommer la personne qui attend, le résultat utile et le premier geste ? Si sa réponse est « remplir le champ », reprendre l’ouverture.
- À 30 secondes, demander ce que l’Assistant vient de produire et quel choix a changé le résultat. Observer si le joueur pointe une transformation précise sans ouvrir l’aide.
- Provoquer une reprise par pilote. Vérifier que la conséquence se voit avant tout défilement, que le choix reste modifiable et que le reste du travail survit.
- À cinq minutes, relever séparément le dossier réglé, le cas inédit réussi sans aide et la participation. Si les joueurs obtiennent le tampon mais confondent encore une proposition et un accord, la boucle reste à corriger.
