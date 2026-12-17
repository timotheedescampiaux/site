# 060 · Avis du learning designer | 17 décembre 2026

**Verdict — Garder et faire évoluer.** Je garderais les trois pilotes pour la bêta et j’attendrais avant de produire les neuf autres missions Usage sur ce modèle. Émile montre très bien où l’IA peut faire gagner un geste. Il reste à faire pratiquer la décision essentielle au travail, celle de choisir quoi lui déléguer et quelles informations lui donner.

## Ce qui marche

Le meilleur moment des trois pilotes tient dans un clic. Depuis la note, « p. 14 » ouvre et surligne les 8 retards sur 100 dans le dossier (capture 6, livraison 059). On découvre qu’on peut demander une synthèse qui permet de retrouver un chiffre en réunion. La recopie jusqu’à D6 rend tout aussi visible le passage d’une règle à cinq résultats. Je conserverais ces effets, la direction artistique du bureau et la liberté de retoucher avant envoi. Pour un débutant, pouvoir essayer sans connaître le vocabulaire du logiciel est un vrai bénéfice.

## Problèmes par gravité

Les chemins ci-dessous partent de `prototypes/missions/kit/`. J’ai exécuté les règles de réponse sous Node et lu les conditions de passage. Les captures documentent des parcours possibles. Elles ne mesurent ni l’apprentissage ni l’envie de revenir.

**1 · Critique — Le tampon peut consacrer un travail inutilisable.** Capture 2, « 3 / 3 », « Plume fidèle · Mission accomplie ». Le fournisseur qui proposait 9 h ou 16 h reçoit « Je reviens vers vous pour la livraison. » Il ne peut réserver aucun créneau. Le bilan propose bien « Avec contexte », mais après l’envoi, quand la décision ne peut plus changer. Même problème dans le document. Les deux demandes par défaut donnent des chiffres puis « Discuter de la poursuite de l’essai », sans recommandation ni comparaison des options. Un texte non vide permet de valider (`apps.js`, lignes 42 et 243–245). Le score additionne les ingrédients reconnus dans le fil et la fin déclenche `earned:true` (`mission-v2.js`, lignes 25–39). Une retouche manuelle décisive ne rapporte rien. Conserver la récompense de participation prévue au brief 057, mais distinguer dans le bilan « trois réponses envoyées » et « le fournisseur peut réserver le quai ».

**2 · Majeur — Le simulateur enseigne parfois une fausse relation de cause à effet.** Test reproduit dans `reformule.js` et `simulation.js` avec « Réponds au sujet du créneau de 9 h ». Le mot « créneau » active le contexte et produit « Le quai sera libre à 16 h. » Le retour attribue à l’apprenant un détail fourni par le scénario. Dans `formule.js`, « Améliore la formule » suffit à obtenir ESTNUM. Inversement, préciser le cas vide dès le premier tour donne toujours la formule simple. La simulation récompense le passage à l’écran suivant. Pour enseigner la délégation, rendre visibles les éléments transmis et honorer une demande complète dès le premier tour.

**3 · Important — La difficulté change de décor, l’aide reste constante.** Sur mobile, l’objectif reste visible mais l’Assistant masque le mail, les cellules ou le dossier (captures 3, 5, 7). Il dicte même la solution « Demande une version qui laisse D vide quand B est vide. » Il faut se souvenir des données alors que le choix utile est déjà fait. Au bureau, « Tableur · la formule » annonce encore l’outil (captures 8–9). À quel moment l’apprenant reconnaît-il seul une occasion de s’en servir ?

## Est-ce un jeu auquel je reviendrais ?

Oui pour découvrir les trois transformations. Après, je crains le formulaire déguisé. Je peux enchaîner Demander, Insérer, Valider et collectionner les tampons. Les 11 secondes de la capture 2 illustrent ce raccourci, sans renseigner sur la durée typique. Je reviendrais demain pour savoir comment le fournisseur a réagi à **mon** mail. Une conséquence crédible suffit à créer cet enjeu, sans chronomètre ni piège sur les failles de l’IA.

## Deux options à débattre

**A · Faire répondre le destinataire au troisième mail.** Premier mail guidé, deuxième avec suggestions à la demande, troisième avec le post-it du quai visible dans l’Assistant. Si l’heure manque au texte final, le fournisseur répond « Je vous garde quel créneau ? ». Une relance ou une retouche directe suffit. Afficher ensuite la réservation dans l’agenda fictif. En cas d’ambiguïté, laisser choisir le créneau à réserver. **Coût estimé** de 2 à 3 jours-personne pour la messagerie, tests mobiles compris. **Risque** de mal interpréter une formulation libre, notamment deux heures citées. **Effet attendu** davantage de messages immédiatement exploitables, y compris par ceux qui préfèrent corriger eux-mêmes.

**B · Remplacer la prochaine mission isolée par une permanence de cinq minutes.** Le lendemain, une nouvelle demande arrive au bureau. « Il reste douze places. Qui dois-je relancer avant midi ? » Une liste d’inscrits contient des confirmations, des refus et des réponses manquantes. Libre à chacun de commencer par filtrer, demander une règle ou rédiger. Le résultat montre qui recevrait la relance. Le Carnet reste disponible en secours. **Coût estimé** de 5 à 8 jours-personne pour une scène réutilisant tableur et messagerie, avec deux parcours testés. **Risque** de surcharge dès l’entrée, à limiter par un indice facultatif. **Effet attendu** rendre observable le choix spontané d’un usage dans une situation nouvelle.

## Décision pour la bêta du 14 janvier

Je commencerais par A. Avec les 30 testeurs prévus, proposer à J+2 un cas inédit de salle à réserver, sans nommer l’outil. Relever séparément le retour spontané avant invitation, le recours à l’Assistant avant indice et le résultat obtenu. Le destinataire peut-il réserver la bonne salle au bon horaire sans demander de précision ? Compter aussi les réussites manuelles. À J+7, demander quel geste a été réutilisé au travail ou en cours, sans recueillir de texte professionnel. Si les livrables sont bons mais que l’usage de l’IA dépend encore de l’indice, tester B avant d’étendre le catalogue. Ce petit pilote donnera des pistes de conception. Seul le dernier retour renseignera sur le transfert réel, et il restera déclaratif.
