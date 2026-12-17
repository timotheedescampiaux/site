# Consignes permanentes du fondateur

Ces consignes s'appliquent à **chaque page, chaque mission et chaque brief**, sans qu'il faille les redemander. Tout brief à ChatGPT ou à un agent doit y renvoyer. Dernière mise à jour : 16/12/2026.

## 1. Les parcours sont le cœur du produit

- Chacun doit y trouver son compte : **assez de champs d'exploration et de missions** pour tous les métiers, tous les niveaux et toutes les envies.
- Le catalogue vise **au moins 180 missions différentes**. On ne les développe pas toutes d'un coup, mais le programme les prévoit.
- **Pratique d'abord.** Les premières briques sont très concrètes, utiles tout de suite et rapides à mettre en place au travail : mettre le pied à l'étrier.
- **Pas de théorie en ouverture.** Les notions que tout le monde a déjà entendues (l'IA prédit le mot suivant, « plausible ≠ vrai ») ne sont pas des premières briques. Si une notion sert, elle s'apprend **dans** une tâche concrète, en une ligne, au moment où elle aide.
- Une mission n'est jamais un exercice « pour comprendre une notion » : on y fait une vraie tâche de travail, et on repart avec quelque chose d'utilisable.
- Les missions sont exigeantes : pas de réponse qui se devine à sa forme, des cas réalistes, de vrais arbitrages, des conséquences visibles. Voir `collab/audits/2026-12-refonte-pedagogique.md` § 2.

## 2. Dynamisme sur toutes les pages

- Ça bouge, tout en restant pro et sans en faire trop.
- **Survol** : réactions visibles (couleur, léger soulèvement, icône qui s'anime). Pas de soulignement : on colore.
- **Défilement** : petites animations d'apparition en descendant.
- **Petits moments fun** qui donnent envie d'avancer : tampon qui se pose, compteur qui change, carte qui se retourne.
- On peut se permettre **quelques excentricités** maîtrisées : le design reste pur, beau et propre, mais pas sage.
- Tout est coupé proprement sous `prefers-reduced-motion`.

## 3. Ton et identité

- On garde les **petites phrases** et le ton complice (tutoiement), tout au long du jeu.
- Typographie : Literata (titres) + Figtree (texte). Bleu d'encre en structure, ocre doré pour l'action et la récompense, une couleur par parcours. Pas de mascotte pour l'instant. Pas d'effet drapeau.
- Peu de texte par écran, lisible en quelques secondes.

## 4. Niveaux

- On garde les cinq noms : **Découverte, Pratique, Autonome, Avancé, Référent**.
- Il faut **assez de paliers pour tout le monde** : chaque niveau se découpe en échelons visibles (proposition : 3 échelons par niveau, soit 15 paliers).
- Le niveau doit être **visuel** (échelle, jalons, progression qui s'anime), pas une simple étiquette.
- *(16/12)* On affiche de l'**XP**, pas des « points » (1 carte obtenue = 10 XP, maîtrisée = 20 XP).
- *(16/12)* **Les 5 niveaux d'abord**, avec leurs phrases d'origine (« Tu soulèves le capot. Rien ne peut casser. »…). Les 15 échelons ne s'affichent pas comme une règle à 15 jalons : trop d'étapes. Ils se voient discrètement à l'intérieur du niveau en cours (par exemple 3 crans), avec la barre d'XP jusqu'au prochain cran.
- *(16/12)* Rendu retenu : **« La ligne claire »** (maquette 030 A) — panneau blanc, nom du niveau en grand, 5 repères sur une ligne avec bague dorée, 3 perles de cran, barre d'XP.
- *(16/12)* **L'illustration du bureau (café, carnet, loupe, crayon) est un attachement du fondateur : on la garde.** Il aime l'avion de papier qui s'envole. Pour la page principale, il cherche une configuration globale disruptive et originale, pas un tableau de bord classique.

## 4 bis. Le tableau de bord : une seule page, fluide (16/12)

- **Une page classique qu'on fait défiler**, sans « portes » ni petites sections sur lesquelles il faut cliquer pour voir quelque chose. Tout se voit sans cliquer.
- **Pas de recherche « J'ai une tâche à faire / Je dois… »** pour l'instant.
- En haut, **« Je veux progresser »** : la prochaine mission, cliquable.
- Les parcours forment **un seul grand visuel** (infographie avec un petit dessin par parcours), qui sert de tableau de bord global : on y voit tous les parcours et sa progression d'un coup d'œil.

- *(16/12)* **Page principale retenue : « Sous-main »** — toute la page est le bureau (table d'encre, feuille de mission scotchée, post-it de la semaine, café, loupe, avion de papier). La carte des parcours y est un plan papier net et lumineux, jamais grisé ni délavé.
- *(16/12)* **Carte des parcours validée (v034)** — papier crème opaque, 3 familles (5, 6, 5), une station par parcours avec emblème, accroche et jauge, repère « Tu es ici ». On n'y touche plus sans demande.

## 5. Parcours : comprendre à quoi ça sert, sans charger la page

- Au **survol** (ou au toucher sur mobile), une carte de parcours dévoile en bas : l'objectif, ce qu'on va savoir faire, à qui ça sert, un exemple de mission.
- La page reste légère au repos.

## 6. La boîte à outils devient « le Carnet »

- On n'y range **que des outils débloqués à des paliers où c'est légitime et utile** (un prompt éprouvé, une procédure, un gabarit, une grille). Pas un outil par mission.
- Une notion de leçon (ex. « plausible ≠ vrai ») n'est **pas** un outil : elle reste dans la leçon.
- Concept : un **grand cahier** dont on tourne les pages, très dynamique : laisser la souris sur le bord droit fait tourner les pages toutes seules, les éléments apparaissent en douceur, et on peut **rechercher** un outil.
- *(16/12, remplace le grand cahier)* **Format retenu : une collection de cartes**, toutes visibles sur une seule page et rangées par famille. Une carte gagnée est la plus éclatante de l'album : cadre doré, fond plein de la famille, reflet. Une carte à gagner se montre de dos, à la couleur de sa famille, avec la silhouette et le nom de l'outil. Un clic retourne la carte. La carte gagnée se retourne aussi à la fin de la mission.
- Les badges restent liés aux compétences : un badge ouvre le résumé de sa leçon.

## 6 bis. Les missions : toujours au format visuel

- *(16/12)* **On manipule des objets, on ne lit pas un questionnaire.** Cartes, feuille, feutre, stylo rouge, loupe, mail qui se tape, enveloppe, réponse qui arrive, tampon. La mission compte rendu v2 sert de référence, et le kit commun est dans `missions/visuel.css` et `visuel.js`.
- **On sait toujours quoi faire et où on en est.** Une consigne en une phrase, un compteur d'étapes, un bouton d'action explicite (« Envoyer », « Ouvrir la source »… jamais « Suivant » quand une action existe), et « Un indice » après 20 s sans geste.
- **On voit les conséquences** : une réponse arrive, un tampon tombe, une jauge bouge. Pas de paragraphe d'explication à la place.
- Quand l'IA garde des erreurs malgré une bonne demande, **on l'annonce** (« 2 erreurs se cachent dans ce mail ») et on compte celles qui ont été trouvées.
- **Essai « Pour de vrai »** : Émile copie toujours la demande avant d'ouvrir l'outil d'IA, car le pré-remplissage par lien n'est garanti par aucun éditeur.

## 6 ter. Les faits

- Toute affirmation sur un outil réel se vérifie dans les pages d'aide officielles ou auprès de la CNIL. Le registre est `docs/verification-faits-2026-12.md`. **On le refait avant chaque mise en ligne**, et au moins tous les 3 mois.

## 6 quater. L'accroche de la page d'accueil (validée le 16/12/2026)

- Promesse : **« Une astuce IA en 5 minutes, utile dès ta prochaine tâche. »** On vend un geste concret, applicable tout de suite, pas un cours.
- Sous-titre : chaque mission apprend un geste sur un vrai cas de bureau, pratiqué ici puis refait dans son propre outil d'IA.
- Le mini-jeu est présenté comme « Ta première astuce » et se joue pour de vrai, pas en QCM : **« La consigne qui change tout »** (validé le 16/12/2026). Le visiteur écrit librement sa demande à l'IA pour décaler une réunion. La réponse simulée se réécrit en direct. Ce qui manque (destinataire, raison, date, forme) apparaît surligné : à compléter, vague, inventé, trop long. Le score va de 0 à 4.
- Aucune IA réelle n'est appelée sur la page d'accueil : rien n'est envoyé, pas de coût. On passera à une vraie IA seulement une fois les comptes et le serveur en place (plan technique, étape 5 et suivantes).
- **Correctifs de conversion (16/12/2026, après audit CRO, 5 visiteurs simulés et avis de ChatGPT) :**
  - les pastilles manquantes sont des boutons « + » qui complètent la demande en un toucher (la saisie libre reste) ; pastilles et score sont au-dessus du champ et restent visibles clavier ouvert ;
  - le simulateur reprend le jour, l'heure et la raison tapés et n'invente que ce qui manque, en le surlignant ; mots-clés élargis (18 formulations réelles testées) ;
  - jamais de focus automatique sur le formulaire (il volait la frappe en cours) ;
  - titre du jeu : « L'IA a inventé une date. Corrige ta demande. » ;
  - « Voir une demande complète » apparaît après 30 s.
- À 4/4 : tampon « Prêt à envoyer », « Avant : 9 lignes, une date inventée. Après : 3 lignes, rien d'inventé. », l'astuce à garder, puis **le formulaire d'inscription dans la carte du jeu** :
  - titre « Astuce 2 : repère en 30 s ce que l'IA a inventé », prénom + e-mail, bouton « Commencer gratuitement » ;
  - finalité de l'e-mail dite clairement (« sert à te connecter et à retrouver ta progression · pas de pub, pas de newsletter »), lien « Que deviennent mes données ? », lien « Ou continuer avec Google ou Apple » ;
  - pas de case pré-cochée, aucun pistage avant l'envoi, pas de fausse rareté ni de faux compteur.
- Parcours après inscription : écran « Choisis ton pseudo », puis **directement le bureau**, où le test de niveau attend (§6 quinquies). Les boutons d'en-tête mènent à `onboarding/#inscription` (formulaire direct).
- Les boutons d'inscription disent « Commencer gratuitement », jamais « Créer mon compte ».
- L'onboarding reprend la même promesse, mot pour mot.
- À mesurer pendant les tests : part des visiteurs qui finissent le mini-jeu, puis part de ceux qui cliquent sur le bouton qui suit.

## 6 quinquies. Le test de niveau et le pseudo (validés le 16/12/2026)

- Tant que le test n'est pas fait, une grande carte « Fais ton test de niveau » est la première chose qu'on voit au bureau. Ensuite, une simple ligne « Refaire le test ».
- **Première visite : test de niveau (il compte comme la 1re session), puis 1 mission, puis revenir le lendemain** (ajusté après l'audit, §6 sexies). Le test d'entrée est court (9 défis, 3 manches de 3, environ 4 min) et place un peu bas. On remonte avec des **tests de palier** façon Duolingo : 4 défis, une erreur permise, aucune baisse en cas d'échec. Objectif du jour : 2 sessions, avec une série de jours. Rappel seulement sur demande.
- Le test : 9 défis en 3 manches de 3, aucun QCM (rayer, écrire sa demande, trier dans des bacs, remettre en ordre, régler un curseur de confiance, corriger un chiffre, caviarder). La manche 1 est commune ; ses résultats débloquent les défis des manches 2 puis 3, comme un jeu classé.
- Une erreur isolée ne fait jamais redescendre : le niveau est estimé sur toutes les réponses. On n'affiche jamais de baisse.
- Résultat : un palier de départ parmi 12 (Découverte 1 à Avancé 3), avec une fourchette honnête et un profil sur 5 compétences. Référent se prouve en mission. Détails : `docs/test-positionnement.md`.
- Pseudo unique, proposé neutre et validé en un geste juste après l'inscription (§6 sexies) : 3 à 20 caractères, insensible à la casse, visible des amis quand la partie Communauté ouvrira. Prénom et e-mail restent privés.
- Plus tard : Amis et Communauté (comparer son niveau et ses sessions de la semaine avec ses amis et la communauté). Pas encore développé.

## 6 sexies. Suites de l'audit à 10 profils (16/12/2026)

Détail et matrice des souhaits : `docs/audit-10-profils-decisions.md`.
- **Mini-jeu** : « Quand » exige le jour et l'heure des notes. Tampon « Conforme à tes notes ». Mention « Exercice fictif : aucune IA n'est appelée, rien n'est envoyé ».
- **Premier jour** : le test de niveau compte comme la 1re session. Premier jour = test + 1 mission. L'objectif reste à 2 sessions par jour, mais une seule session suffit pour la série.
- **Pseudo** : toujours à l'inscription, mais proposé neutre (jamais tiré du prénom), validé en un geste, privé et modifiable. **Prénom facultatif.**
- **Niveau** : « Niveau estimé » (test) et « Entraînement (XP sur XP disponibles) » sont affichés séparément. Jamais d'objectif inatteignable.
- **Compétences** : jamais de pourcentage. Échelle À découvrir, puis À confirmer, puis En bonne voie, puis Solide (3 révisions espacées J2, J7, J21).
- **Catalogue honnête** : « 8 missions jouables en bêta · 18 parcours en préparation ». Le programme compte 235 modules (2 parcours ajoutés : Produit et technique, Marketing et visibilité).
- **Confidentialité visible** : polices hébergées localement, pages « Tes données » et « Mentions légales », aucun texte saisi dans les statistiques.
- **Social** : « Défier un collègue » partage l'exercice, jamais le score. Comparaisons et classements plus tard.
- **Tests automatisés** : `node --test tests/*.test.js` avant chaque livraison.

## 7. Méthode de travail

- Découper en sous-parties, 2-3 agents quand c'est utile ; poser seulement les questions bloquantes, avec 2-3 propositions.
- Claude valide ; ChatGPT fait le visuel et le front ; Claude fait le contenu, le moteur et les faits. Avis de ChatGPT à l'aveugle sur les décisions importantes.
- Tenir les docs à jour dans le dépôt. Pas de données personnelles, clés ni secrets.

## 6 septies · Missions v2 (17/12/2026)

- Chaque mission s’ouvre dans une application de travail fictive, avec la situation, les pièces et un objectif chiffré toujours visible.
- Le panneau « Assistant » accepte la saisie libre et propose des suggestions modifiables. La reconnaissance tolère les variantes, les accents et les fautes courantes.
- Trois niveaux de réponses préparées selon les ingrédients de la demande. Même une demande vague donne un résultat utilisable. Afficher « Réponses simulées : aucune IA n’est appelée ».
- L’apprenant applique la réponse dans l’app, voit le travail avancer et peut relancer puis remplacer. Le livrable fini donne le tampon. Le score ne bloque jamais une mission d’usage.
- Les missions d’usage montrent ce que l’IA peut faire pour toi. Vérification, confidentialité, fraude et autres réflexes ont leurs propres scènes au niveau Pratique, dans le même kit.
- Bureau illustré, papier et sous-main, Literata, Figtree et Kalam. Applications génériques sans marque, mobile dès 320 px, clavier, tutoiement, cas fictifs sans fait daté, environ cinq minutes.
- Montrer le résultat et ce qui a fait la différence, puis « À toi, pour de vrai » avec la demande copiable et la carte du Carnet. L’essai externe reste facultatif.
- Les pilotes sont la messagerie, le tableur et la synthèse de décision. Voir [les fiches et le parcours proposé pour les 18 missions](missions-v2.md).
