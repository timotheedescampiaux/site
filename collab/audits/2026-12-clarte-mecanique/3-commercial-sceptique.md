# 3 · Commercial sceptique sur ordinateur

« J’ai cinq minutes entre deux appels. Si je ressors avec une façon de préparer mon prochain rendez-vous plus vite, je prends. »

Je parcours les captures v35 à voix haute. Pour le bureau, la fiche et certaines étapes, seule la vue téléphone est fournie. J’y juge les choix proposés, sans supposer leur disposition sur mon écran. Les suites vérifiées dans le code sont signalées à part. Je n’ai pas chronométré une partie.

- **Bloquant** — Je quitterais le jeu ou je ne peux plus me fier à la victoire.
- **Majeur** — J’avance au hasard ou je ne vois plus ce que l’assistant m’apporte.
- **Mineur** — J’hésite, puis je trouve seul.

## 0 · Bureau

**Majeur** — « “Une mission suffit pour aujourd’hui.” Très bien. J’ai trois boutons, puis une énorme feuille qui me dit “Commencer” sur un quatrième sujet. Je cherche lequel lance la démo de cinq minutes. Le compte rendu en 30 secondes, ça m’intéresse. Pourquoi cette promesse est-elle sur le seul sujet qui ne figure pas dans les trois choix ? »

**Mineur** — « Je descends pour voir si les parcours me disent ce que je saurai faire. Niveau, semaine, étoiles, tampons… “Tu es ici” dans Réunions alors que je n’ai encore rien fait aujourd’hui. Je remonte. Je prends le créneau. Obtenir un oui, c’est mon métier. »

## 1 · Messagerie

### 1a · Premier mail, ordinateur

« Deux horaires, un seul quai libre. Je sais répondre. “Bonjour, pouvez-vous me confirmer 16 h ? Merci.” Voilà, j’ai déjà fini dans ma tête. »

**Majeur** — « Je cherche Répondre. Le seul champ me dit “Avec tes mots”. Mes mots pour le fournisseur ou pour l’assistant ? Je viens de rédiger la réponse. En dessous je lis que seuls mes choix serviront. Donc si je tape ma phrase, je vais devoir refaire le travail. Je laisse vide. »

**Mineur** — « Je vois 0/2 et deux correspondants. Je parie sur deux envois. Mais si le fournisseur ne confirme rien, est-ce que le premier point compte ? »

### 1b · Composer la demande, vue mobile

**Majeur** — « J’ouvre l’indice. Le fournisseur ignore que mon quai est pris le matin, ça se tient. “Joindre la note du quai” à qui ? Je veux bien donner mon planning à l’assistant. Je ne veux pas envoyer une note interne à un fournisseur. Je cherche le destinataire de la pièce jointe avant de cocher. »

**Mineur** — « “Informer” ou “Obtenir un accord”, ça je comprends. Je clique sur l’accord. Je surveille le bouton gris pour savoir si la note est obligatoire. J’aurais préféré voir la phrase que ce choix change. »

### 1c · Brouillon, vue mobile

**Bloquant** — « Je lis une demande de trois lignes qui explique à l’assistant comment écrire les trois lignes du dessous. J’ai dû choisir l’intention, examiner une pièce jointe, insérer puis relire pour retrouver la phrase que j’avais dès l’ouverture. À ce prix-là, je retourne dans Outlook. »

**Mineur** — « Si je poursuis pour le test, je vois “Modifier ma demande” et un mail déjà modifiable. Pour enlever le deuxième “16 h”, je corrige directement le mail. Je n’ai aucune raison de remonter à la demande. »

### 1d · Accord, ordinateur

« “Confirmé · Je réserve 16 h.” Là, je sais que j’ai obtenu quelque chose. Le compteur passe à 1/2 et “Prévenir la réception” est évident. Je clique. »

**Mineur** — « “Reprendre le fournisseur” me fait hésiter. Je vais rouvrir le fil, annuler l’accord ou lui écrire encore ? Je n’y touche pas. »

### 1e · Réception, vue mobile

« Tiens, le deuxième message est déjà écrit. Il reprend l’accord et dit à l’équipe quoi faire. Ça, je le garderais pour passer d’un accord client à une consigne au service livraison. »

**Majeur** — « Je cherche ce qui a produit ce mail. Est-ce que l’assistant a repris la réponse du fournisseur tout seul ? Est-ce un modèle de la réception ? Je clique sur Envoyer, mais demain, dans ma messagerie, qu’est-ce que je dois demander pour refaire ça ? Le jeu m’a fait travailler sur la phrase facile et a fait le boulot intéressant en silence. »

**Bloquant · suite vérifiée dans le code** — « Si j’annonce une livraison jamais confirmée, mon équipe mobilise un quai pour rien. Comment puis-je finir à 2/2 avec le tampon ? Qu’est-ce que j’ai gagné au juste ? » Dans `kit/reformule.js`, `prevenu` distingue bien les conséquences, puis enregistre 1/1 et le tampon au premier passage, y compris en cas de fausse annonce. Même récompense si le créneau reste ouvert et que je le dis honnêtement. Dans ce dernier cas, j’ai bien informé l’équipe, mais je n’ai toujours pas obtenu le créneau promis par le titre.

## 2 · Fiche-recette

### 2a · Avec tes mots, vue mobile

« Ici je lis tout de suite “Que demanderais-tu à l’Assistant ?” D’accord, je sais à qui je parle. Les deux horaires et la disponibilité côte à côte me suffisent. »

**Majeur** — « “1” sur combien ? Je cherche le mail à traiter, je n’en vois que le résumé. Et je retrouve le premier jet privé qui ne sert pas à rédiger. Je saute la seule étape où j’aurais pu essayer ma propre façon de demander. »

### 2b · Pour le fournisseur, vue mobile

**Majeur** — « Les boutons ronds me disent clairement qu’il faut choisir une intention. Mais je ne vois plus la question du fournisseur. Je coche la note sans savoir qui la recevra, je choisis l’accord parce que c’est dans le titre et j’insère. Je peux réussir cette fiche sans avoir formulé une demande de ma vie. »

**Bloquant · suite vérifiée dans le code** — « Si la fiche me dit de reprendre le dossier et me donne le tampon dans la foulée, je retiens que le dernier clic suffit. » Dans `kit/fiche.js`, la première fin attribue elle aussi 1/1, même quand le constat signale une annonce sans accord.

## 3 · Tableur

### 3a · Stock, ordinateur

« Là, vous avez une chance de me convaincre. Une formule que je peux recopier sur tout mon portefeuille, ça m’évite de reprendre chaque ligne. Je vois D2 sélectionnée. Stylos, 4 pour un seuil de 8, donc Oui. »

**Majeur** — « Je clique naturellement dans le grand champ D2 ƒx. J’allais écrire “Dis-moi quoi commander”. Puis je vois “En D2, je veux…” à droite. Où est-ce que j’écris en français ? Si je connais déjà la formule, pourquoi ouvrir l’assistant ? »

**Majeur** — « “Oui si le stock est sous le seuil, Non sinon.” Alors Rubans, c’est Non ? Le bandeau dit “Stocks inconnus en attente”. Je cherche une troisième valeur à afficher. Si je laisse D4 vide, comment le 0/5 va-t-il faire la différence entre une ligne traitée et une ligne oubliée ? C’est celle-là qui risque de déclencher un achat inutile. »

**Mineur** — « “Formules”, “Surbrillance”, “+ Colonnes”, “+ 3 exemples”… Je cherche ce que les exemples vont ajouter puisque j’ai déjà cinq articles sous les yeux. Je tente “+ Cellule vide” pour les rubans. »

### 3b · Même tableau, assistant ouvert, vue mobile

**Majeur** — « Je relis “B stock · C seuil · D commande”. J’ai déjà les en-têtes. Je cherche plutôt comment tester ma règle avant de la recopier. Je veux savoir ce qui se passe demain si le magasinier saisit zéro à la place du blanc. »

**Suite vérifiée dans le code** — « “Tester un arrivage” compare justement vide, zéro et cinq sans toucher à la commande. Voilà une démonstration que je regarderais jusqu’au bout. Si je vois en attente, Oui, Non, je sais pourquoi je peux réutiliser cette formule. Pourquoi ne m’a-t-on pas lancé ce défi dès D2 ? » Le test et la recopie existent dans `kit/apps.js`. Aucun des deux écrans de départ ne les annonce.

## 4 · Document

### 4a · Dossier, ordinateur

« Karim doit trancher à 14 h. Enfin je sais pour qui je travaille et à quoi ça sert. Quarante pages à dépouiller avant une réunion, ça m’arrive. Je prends cette mission en premier si on me raconte ça au bureau. »

**Majeur** — « À gauche je suis page 6, à droite l’assistant cite déjà la page 14. Je cherche si j’ai sélectionné le mauvais extrait. Va-t-il lire les quatre, seulement la page affichée ou seulement la jaune ? J’ouvre “Les quatre extraits” avant de lui confier le dossier. »

**Majeur** — « Je peux écrire dans la note, demander un résumé ou parcourir les pages. Si je lis tout pour savoir quoi demander, j’ai déjà fait le dépouillement. Je tente “Karim doit décider à 14 h s’il étend le second passage. Compare deux options, avec coût, risques et pages à l’appui.” »

### 4b · Même dossier, assistant ouvert, vue mobile

**Mineur** — « “+ Vigilance”, c’est une mise en garde pour moi ou une rubrique pour Karim ? Je cherche ce que le bouton va ajouter à ma demande. »

**Majeur** — « “Dépose une note”, 0/1. Si je recopie les 18 retards de la page 6 et que je finalise, ai-je gagné ? Karim ne peut rien décider avec ça. Mon critère à moi, c’est de pouvoir répondre quand il demande combien ça coûte et ce qui empêche de généraliser. »

**Suite vérifiée dans le code** — « Passer de quatre extraits à une comparaison sourcée, là je vois l’intérêt. De 18 à 8 retards sur 100, 120 € par semaine pour un plafond de 150 €, un seul secteur testé et un chauffeur de réserve à prévoir. Je peux défendre la poursuite de l’essai. Je voudrais voir cette note à côté de mon résumé brut avant de la déposer. » Dans `kit/synthese.js`, la proposition de base contient déjà les chiffres. Les options, les renvois et la réserve dépendent de la demande. C’est cette différence qui me ferait changer ma façon de préparer un rendez-vous.

## En sortant

J’ai appris à demander deux options chiffrées avec leurs sources et les conditions de mise en œuvre, et je rejouerais le dossier de Karim sur une autre décision client, mais je ne referais ni le mail ni sa fiche.
