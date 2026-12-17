# Brief 062 · Mise en œuvre de l'hybride décidé le 17/12/2026 (ChatGPT)

## Décisions du fondateur
Elles sont prises après les débats `collab/audits/2026-12-missions-v2-5-profils/00-debat.md` et `disrupteurs/00-debat-disrupteurs.md`. Lis les deux, surtout la section 5 du second, qui fait foi en cas d'écart.

1. **Tableur et document : on garde le faux logiciel et on le corrige.**
   - La recopie D2→D6 doit marcher.
   - Une condition « case vide » doit agir dès la première demande.
   - « Merci » ne doit rien changer.
   - « Tester un arrivage » montre vide → en attente, 0 → Oui, 5 → Non, sans modifier la commande.
   - La citation p. 14 renvoie au même passage.
   - Une retouche manuelle doit survivre au remplacement d'un autre bloc. Annuler doit être possible.
   - « Une page sans sources » ne doit produire aucune citation. « Cite les pages » ajoute les renvois exacts.
2. **Mail : deux versions concurrentes en bêta**, réparties au hasard entre testeurs :
   - **(a) la messagerie corrigée** ;
   - **(b) une fiche-recette papier**, avec un exemple fixe à déplier après un premier essai.

   Dans les deux versions, on garde la même offre, la même note, la même durée, le même modèle final et la mention « Simulation locale, aucune IA appelée ».
3. **Saisie du mail : composer puis retoucher.**
   - Le joueur peut d'abord formuler sa demande oralement ou par écrit, sans que ce soit analysé ni stocké.
   - Il joint ou retire la note « Quai libre à 16 h ».
   - Il choisit « Informer » ou « Obtenir un accord ».
   - La demande composée s'affiche en toutes lettres, et le brouillon s'insère.
   - Le brouillon est modifiable librement.
   - Plus d'interprétation du français libre sur ce pilote, donc plus de contresens possible.
4. **Conséquence.**
   - Le brouillon sert d'aperçu, sans prédire l'issue.
   - Après l'envoi fictif, « Confirmation demandée » reste visible. Seule une réponse distincte du fournisseur, marquée simulée, affiche « Confirmé ».
   - Une réponse vague déclenche « Quel créneau dois-je réserver ? ». On peut revenir sur un choix et rejouer.
   - Après une retouche libre, faire préciser l'intention et marquer le résultat comme « déclaré ».
   - Un tampon de participation, un seul, sans écran de victoire.
5. **Structure du mail en 5 minutes :**
   - deux destinataires, le fournisseur puis la réception ;
   - pas de point à 11 h ;
   - le message à la réception dépend de l'état réel du dossier ;
   - une revanche dès J0 : l'offre est 9 h / 17 h, le quai ouvre à 15 h, l'aide est repliée ;
   - le modèle à trous est à emporter.
6. **Retour.**
   - Une mission suffit le premier jour.
   - Le stock est proposé comme suite facultative.
   - Le cas neuf « salle pour 60 personnes » reste sur papier (protocole). Ne le code pas.
7. **Série par famille.** Aucune nouvelle mission. Les missions du lot A restent en place.

## Constantes
- DA papier et encre, Literata + Figtree.
- Mobile d'abord : à 320 px, une source visible pendant la demande, un seul défilement, cibles de 48 px, focus visible.
- Pas de marque réelle. Aucun texte saisi n'est persisté.
- Identifiants de mission et noms d'événements inchangés, plus un éventuel événement `variante_mail` sans texte.
- Un seul `recordMissionResult` par mission.

## Découpage en chantiers (ne touche QUE ta zone)
- **A · Kit + tableur + document.**
  - `prototypes/missions/kit/simulation.js`, `assistant.js`, `mission-v2.js`, `apps.js`, `apps.css`, `objectif.js`, `formule.js`, `synthese.js`.
  - `prototypes/missions/formule-v2.html` (titre « Repère quoi commander ») et `synthese-v2.html` (titre « Prépare la décision de 14 h »).
  - Les tests `tests/missions-v2-demandes.test.js` (nouveau) et `tests/kit-simulation.test.js`.
  - Prévois dans `apps.js` une messagerie qui peut recevoir une réponse simulée et un brouillon éditable : le chantier B s'en servira.
- **B · Mail messagerie** (lancé après A).
  - `prototypes/missions/kit/reformule.js`, plus un nouveau `kit/compose.js` pour la composition à bandes.
  - `prototypes/missions/reformule-v2.html` (titre « Obtiens le créneau »).
  - Retouches de la messagerie dans `apps.js` si nécessaire.
  - Étendre `tests/e2e/missions-v2.spec.js`.
- **C · Fiche-recette et tirage au sort.**
  - Nouveaux fichiers `prototypes/missions/reformule-fiche.html`, `kit/fiche.css`, `kit/fiche.js`. Ils ne dépendent pas de `apps.js`.
  - `prototypes/atelier/app.js`, `programme.js` et `sous-main.css` :
    - tirage stable par navigateur (`emile.variante.mail` = `logiciel` | `fiche`, 50/50) ;
    - forçable par `?variante=fiche|logiciel` pour l'animateur ;
    - événement `variante_mail` ;
    - le bandeau pilotes renvoie à la bonne version du mail.
  - Nouveau `tests/variante-mail.test.js`. Mise à jour de `tests/e2e/bureau.spec.js` si besoin.

Tu ne peux pas lancer Chromium : Claude lancera Playwright. Lance `node --test tests/*.test.js` et `bash scripts/verifier-depot.sh`.

Écris ta livraison dans `collab/livraisons/062-<A|B|C>.md` : ce qui a changé, les tests, les limites, et ce qu'il faut vérifier au navigateur.

Pas de données personnelles, clés ni secrets. Ne committe pas.
