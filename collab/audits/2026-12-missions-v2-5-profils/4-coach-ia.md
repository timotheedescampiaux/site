# 060 · Avis du formateur en adoption de l’IA · 17 décembre 2026

**Verdict — garder et faire évoluer.** Je montrerais ces trois pilotes en atelier dès demain. J’attendrais avant de produire les quinze suivants. Le bureau fait comprendre où l’IA peut aider. Pour apprendre à s’en servir seul, il manque une expérience décisive, celle de voir le résultat changer parce que j’ai mieux expliqué mon besoin.

## Ce qui déclenche le déclic

La recopie de D2 à D6 rend tangible le gain pour quelqu’un qui ne connaît pas la fonction SI. Dans la note, toucher « p. 14 » et retrouver les 8 retards sur 100 surlignés donne une raison de demander des références. Dans le mail, « Plus court » conserve l’engagement avant midi et laisse la main pour signer à sa façon. Ces trois gestes valent une démonstration en formation. Je garderais le décor papier, l’objectif épinglé et la mention de simulation.

## Ce qui freine l’apprentissage, par gravité

Essais reproduits sous Node sur les scénarios de `prototypes/missions/kit/` avec `analyser` et `choisirReponse`. Les observations d’écran viennent des captures fournies. Aucun comportement de testeur n’est présumé.

**1 · Critique — Le scénario récompense parfois l’inverse du bon geste.** Dans `formule.js`, « Si B2 est vide laisse D2 vide sinon compare au seuil » donne au premier tour `=SI(B2<C2;"Oui";"Non")`. Au second, « Merci » suffit pour obtenir la version avec ESTNUM. Les exemples changent l’explication, jamais la formule. Dans `synthese.js`, « Résume en une page avec deux options et les risques » déclenche les citations grâce au fragment « pag ». Les options et risques sont ignorés, puis oubliés au tour suivant. `assistant.js` n’analyse que les ingrédients de l’étape active. Le salarié qui sait déjà décrire son besoin doit apprendre à le découper selon le logiciel. **Priorité avant la bêta** — reconnaître dès le départ les contraintes des deux tours, permettre de garder une version complète et distinguer longueur et références.

**2 · Majeur — Le joueur ne sait pas ce que l’Assistant a lu.** Dans `reformule.js`, « Réponds pour le colis » suffit pour promettre le suivi avant midi. Ce fait vient du pense-bête. « Confirme 9 h » produit une demande de confirmation à 16 h, seul créneau possible au quai, sans expliquer l’écart. Le bilan propose de copier la demande brute (`mission-v2.js`, `objectif.js`). Rejouée ailleurs, elle perd le pense-bête. Afficher « L’Assistant voit le mail · Joindre ma note » et, en cas de conflit, « Le quai est libre à 16 h. Je propose ce créneau ? ». À emporter, fournir aussi un modèle modifiable avec [message], [disponibilité] et [confirmation attendue], comme le prévoit la fiche 01 de `docs/missions-v2.md`.

**3 · Majeur — On peut finir sans résoudre le problème.** Sur `reformule-d-06`, « Mission accomplie » en 11 secondes accompagne « Je reviens vers vous pour la livraison ». Le fournisseur attend toujours un horaire. Cette capture prouve une possibilité, pas une durée moyenne. Le champ vide lance une demande par défaut, l’envoi accepte un texte non vide et le bilan compte les ingrédients du fil, même après retouche (`assistant.js`, `apps.js`, `mission-v2.js`). Le contraste ajouté en 059 arrive après l’envoi, derrière « Avec contexte ». Faire répondre le fournisseur dans le jeu et offrir une relance immédiate, sans retirer le tampon.

**4 · Important — Sur téléphone, le contexte disparaît au moment d’écrire.** Sur `formule-m-02` et `synthese-m-02`, l’objectif reste lisible mais la grille et les extraits sont couverts. Le premier mail propose six puces possibles contre trois prévues en conception. Garder une ligne dépliable « B = stock · C = seuil · D = résultat » et deux suggestions utiles à ce stade. Sur le bureau mobile, remplacer « Tableur · la formule » par « Repère quoi commander » pour parler aussi à ceux qui évitent les formules.

## Est-ce que je rejouerais demain ?

Je reviendrais découvrir le tableur après le mail. À la troisième répétition de « Demander → Insérer → Valider », je saurais remplir le formulaire. Le plaisir vient de l’effet dans l’application. Pour le renouveler, il faut que mon choix change la suite du travail. Inutile d’ajouter un chronomètre ou une chasse aux erreurs.

| Évolution à essayer | Coût estimé, écriture et tests compris | Risque et effet attendu |
|---|---|---|
| **Un dossier, trois interlocuteurs.** Reprendre la fiche 01. Un seul retard, un point possible à 11 h. Joindre le fait une fois, puis changer l’intention pour chaque destinataire. Le fournisseur renvoie un créneau ou demande une précision. Dernier mail avec aides à la demande. | 2 à 3 jours-personne pour la messagerie, avec le kit actuel | Réponses répétitives si seul le ton varie. Faire dépendre le retour de l’action demandée. Le joueur découvre comment réutiliser le contexte et changer de but. |
| **Une relève de bureau à J2.** Ouvrir directement sur un dossier inédit de réservation de salle, inspiré de la fiche 03. Laisser choisir quoi déléguer. Une note pour la direction ou un mail au loueur font avancer le dossier différemment. Deux suites écrites à la main, aide accessible après le premier essai. | 4 à 6 jours-personne pour une scène reliant deux applis, sans IA externe | Le choix peut intimider. Offrir un exemple facultatif. On observe si le joueur reconnaît seul une occasion d’utiliser l’IA. |

**Décision pour les 30 testeurs du 14 janvier.** Corriger d’abord les demandes anticipées et tester la première évolution. Avant de construire la seconde, jouer la réservation sur papier à J2, après le retour spontané. Relever sans conserver les textes combien nomment le destinataire, fournissent le fait utile et demandent une action exploitable sans puce. Distinguer ce résultat des 12 retours sur 30 visés et, à J7, demander quel geste a réellement resservi au travail (objectif du plan bêta de 40 % des actifs). Si les joueurs terminent mais attendent les puces sur le dossier neuf, revoir le guidage avant d’étendre le catalogue.
