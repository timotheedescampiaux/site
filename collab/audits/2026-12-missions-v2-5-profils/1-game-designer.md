# 060 · Avis du game designer mobile · 17 décembre 2026

**Verdict — Garder et faire évoluer.** Je garderais les trois applications et je suspendrais la déclinaison en série. Le premier tableau qui se remplit me donne envie d’essayer l’IA au travail. Au troisième mail, j’ai appris à finir Émile en appuyant sur le bouton doré. Pour que je revienne demain, il faut me laisser découvrir une autre façon de résoudre le problème.

Avis fondé sur les neuf captures, les briefs et livraisons 057 et 059, les fiches de conception et le code des pilotes. J’ai rejoué les réponses du moteur sous Node. Le plaisir et le retour le lendemain restent des hypothèses à tester sur téléphone.

## Ce qui marche

La poignée de recopie fait voir le travail économisé, ligne après ligne. Toucher « p. 14 » et tomber sur les huit retards surlignés donne le plaisir de trouver en un geste une information enfouie (captures 4 et 6). Voilà deux récompenses propres au métier. L’avion qui emporte le mail clôt bien le tour. Le papier, l’encre et les annotations relient ces trois gestes au même bureau. Je garderais aussi l’échéance fictive sans chronomètre, qui donne une raison d’agir et laisse le temps de lire.

## Les problèmes, par gravité

**1 · Critique — Le tableur enseigne que la précision ne sert à rien.** J’ai demandé « Si B est vide laisse D vide » dès le départ. J’obtiens la formule simple qui fait commander les rubans. Au second tour, champ vide, j’obtiens la formule avec ESTNUM. Dans `kit/formule.js`, toutes les branches du premier tour donnent `base`, toutes celles du second donnent `robuste`. Seule l’explication varie. Le joueur qui anticipe doit refaire le même collage et la même recopie. C’est le moment le plus ludique des pilotes, et sa cause est le numéro du tour. La fiche 02 de `docs/missions-v2.md` prévoit aussi les mêmes cinq résultats aux trois niveaux. Il faudra rendre visible ce que la précision apporte, par exemple un essai automatique des cas limites.

**2 · Critique — Le jeu félicite un geste qui n’a rien produit.** Le fournisseur propose 9 h ou 16 h. Sur la capture 2, il reçoit « Je reviens vers vous pour la livraison. » et le joueur obtient « Mission accomplie ». Plus net encore, « Plus court » seul produit exactement « Bonjour, » et le commentaire « La version courte va droit au but. » (`kit/reformule.js`). Tout texte non vide active l’envoi (`kit/apps.js`). Le tampon garanti est bienvenu. Le problème est que personne dans la fiction ne réagit à la différence. Le meilleur moment pour comparer les versions est avant l’envoi. Au bilan, l’onglet « Avec contexte » arrive après trois commentaires et il est trop tard pour réserver le quai.

**3 · Majeur — Sur téléphone, le jeu efface son plateau.** Sur les captures 3, 5 et 7, on reconnaît immédiatement le même chat. Impossible de relire le post-it, de regarder D4 ou de comparer la note pendant la demande. La barre conserve le but, rarement le détail décisif. `kit/assistant.js` rend l’application inactive et propose initialement jusqu’à six puces pour le mail, contre trois prévues. Garder une bande de contexte dépliable dans le panneau, par exemple « Quai libre à 16 h », que l’on peut toucher pour joindre le fait. Donner ensuite la place à la réponse.

**4 · Majeur — Peu de raison de rejouer.** Le bureau montre « 0/2 aujourd’hui », une série et trois formats à tester (captures 8–9). Que vais-je découvrir au prochain tour ? La fiche 01 propose une excellente variation, raconter le même retard à trois interlocuteurs. Le pilote change aussi de dossier à chaque mail. Impossible d’isoler l’effet du destinataire. À l’inverse, la synthèse récompense parfois une intention absente. « Résume ce dossier de 40 pages sans citer les sources » déclenche les citations (`kit/synthese.js`, motif « pag », et `simulation.js`). Difficile de prendre plaisir à maîtriser une règle aussi imprévisible.

## Deux propositions à débattre

**A · Faire jouer la conséquence dès le premier tour.** Dans le tableur, accepter « vide » dès la première demande. Si la règle est complète, une seule recopie suffit. En bonus, toucher « Simuler un arrivage » et voir les commandes changer quand le stock passe de vide à zéro puis au seuil. Sinon, toucher la ligne Rubans pour demander l’ajustement ou garder la version. Dans le mail, montrer avant envoi « Créneau encore ouvert » ou « Confirmation demandée pour 16 h » selon le brouillon. Permettre de modifier et d’annuler. Un seul changement surligné remplace les commentaires accumulés.

**Coût estimé** de 3 à 5 jours-personne pour ces deux scènes, bande mobile et tests compris. **Risque** de mal interpréter une retouche libre. En cas de doute, laisser choisir le créneau dans l’aperçu. **Effet attendu** davantage de secondes tentatives volontaires et une réussite immédiate pour qui sait déjà faire.

**B · Remplacer la série de formulaires par une affaire à épisodes.** Le joueur choisit par où commencer sa matinée. La confirmation du créneau de 16 h devient une pièce à joindre au mail client. Si le créneau reste ouvert, l’autre chemin consiste à promettre un point à 11 h. Demain, le quai change d’horaire. Le joueur peut reprendre sa demande du Carnet et l’adapter en une minute. Chaque épisode reste accessible seul avec un bref récapitulatif. Deux états locaux et des textes écrits à l’avance suffisent pour le prototype.

**Coût estimé** de 6 à 9 jours-personne pour deux épisodes, écriture, sauvegarde et tests des branches compris. **Risque** de multiplier les variantes à maintenir. Faire converger les deux chemins après le mail client. **Effet attendu** une raison narrative de rouvrir le bureau et une occasion de réutiliser une demande.

## Décision pour la bêta

Tester A avant de produire B. Le 14 janvier, observer sans guider le troisième mail sur téléphone. Puis changer le créneau et masquer les suggestions au départ, avec une aide disponible. Relever qui obtient une demande de confirmation au nouvel horaire, qui affine spontanément son texte et qui sait expliquer le changement. À J2, distinguer les retours avant et après la relance manuelle. Si les joueurs réussissent le transfert mais ne reviennent que sur rappel, essayer B sur la vague suivante. Avec 30 testeurs, privilégier les gestes observés et les raisons données. Le seul taux de tampons mesure surtout la facilité à aller au bout.
