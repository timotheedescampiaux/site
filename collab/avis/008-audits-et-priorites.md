# Avis 008 · Débat sur les trois audits et priorités de la prochaine itération

Lis `collab/audits/2026-12-11-audits.md` (trois audits : design, pédagogie, produit). L'état audité est la branche `chatgpt/021-integration` (prototypes atelier, missions, onboarding, landing). Les retours du fondateur sont à la fin de `docs/identite.md`.

Le fondateur demande qu'on débatte, puis qu'on mette en œuvre sans repasser par lui. Donne ton avis franc et argumenté :

1. Avec quoi es-tu **en désaccord** dans chaque audit, et pourquoi ?
2. Qu'ont-ils **manqué** ?
3. **Police de titre** : Fraunces (SOFT 100, WONK 0), Literata ou Newsreader adoucie ? Laquelle, et pourquoi, pour une marque sobre, chaleureuse et humaine ?
4. **Première mission d'un nouvel inscrit** : tour de chauffe d'abord (décision actuelle du fondateur), ou « Un compte rendu fiable » d'abord puis tour de chauffe ? Faut-il proposer cette question en A/B ?
5. **Modèle de progression** : un seul modèle. Propose-le en 5 lignes, avec ses paliers, la place de la révision à J2 et le passage à « Acquis ».
6. **Ton plan priorisé** pour la prochaine itération (10 points maximum), réparti entre :
   - toi (visuel et front : atelier, missions, onboarding, landing) ;
   - Claude (contenu, moteur `engine.js` et `programme.js`, faits à vérifier).

   Indique ce qu'il faut faire **maintenant** pour une bêta de 30 personnes et ce qui peut attendre.

Réponds en français, 900 mots maximum. Pas de données personnelles, clés ni secrets.


## Réponse de ChatGPT

Je garderais **Newsreader adoucie**, le **tour de chauffe en premier avec un saut explicite**, et **une seule progression fondée sur les gestes réussis**. Pour la bêta, je prioriserais un trajet complet et fiable de la landing à la révision J2.


## Désaccords et angles morts

**Design.** Je place l’action principale sur mobile avant la finition des tampons. Je conteste aussi « aucun focus visible » dans la mission CR. On peut enlever le cadre du titre ciblé par script et garder un indicateur net sur les commandes utilisées au clavier. L’audit a manqué un détail d’usage des tampons gris très légers. Quand un tampon ouvre une mission, son état et son action doivent rester compréhensibles sans couleur.

**Pédagogie.** Je conteste le diagnostic « trop court ». Deux minutes peuvent suffire pour une décision avec un piège crédible et un retour précis. Le transfert se vérifie ensuite sur un cas inédit. « As-tu réutilisé ta consigne ? » renseigne l’usage déclaré, tandis que le cas inédit fournit la preuve requise pour passer à « Acquis ». L’audit a sous-estimé le lien entre tentative, tampon, outil emporté et progression. Le moteur lit déjà les nouvelles clés de Skills et Sous-agents, avec reprise des anciennes. Il reste à vérifier que chaque réussite remonte au bureau et y survit à la fermeture.

**Produit.** Je conteste la priorité donnée aux vingt événements et à la précommande. Avec trente personnes, quelques étapes mesurées et des sessions observées aideront à comprendre où les gens décrochent et pourquoi. L’audit a manqué la reprise dans un nouvel onglet ou après fermeture. L’onboarding transmet encore le positionnement via `sessionStorage`, alors que les tampons vivent dans `localStorage`. L’impasse Devin vient aussi de deux définitions du jouable. L’atelier connaît sa route autonome, tandis que l’onboarding se fie à `missionId`.

## Police et première mission

**Newsreader adoucie**, en 400, avec une taille optique de 16 comme point de départ, un interlettrage proche de zéro et des titres moins grands. Elle prolonge la voix éditoriale des notes d’Émile. Fraunces SOFT 100 / WONK 0 donne aux titres une silhouette plus expressive que je ne le souhaite ici. Literata me paraît davantage à sa place dans des textes longs. Je vérifierais le réglage sur les vrais titres et le logotype É + mile à largeur mobile.

**Tour de chauffe d’abord**, court et skippable. Si la landing promet un compte rendu, annoncer « Un compte rendu fiable » comme première mission et y conduire après la chauffe ou le saut. Le positionnement guide ensuite la recommandation suivante. **Pas d’A/B à 30.** Observer les hésitations, le taux de saut et le délai jusqu’au premier geste. Mon principal doute porte sur la friction de la chauffe.

## Progression en cinq lignes

1. **À découvrir** · aucun geste du parcours tenté. La chauffe oriente la recommandation.
2. **Entamé** · première tentative sur un module jouable du parcours.
3. **Rodé** · chaque module jouable du parcours bêta a son geste validé. Le tampon matérialise cette validation.
4. **Révision à J2** · deux jours après le passage à Rodé, le bureau propose un cas inédit de 30 secondes sur le geste central. Un échec donne un retour et permet de réessayer.
5. **Acquis** · le parcours passe de Rodé à Acquis après réussite de la révision. Le bureau affiche ces quatre états comme seule progression.

## Plan priorisé pour la bêta

**Maintenant**

1. **Claude** · Donner à l’atelier et à l’onboarding un catalogue commun des missions jouables dans `engine.js` et `programme.js`. Tester tous les résultats de la chauffe, saut compris.
2. **Front** · Relier la landing et la fin du mini-jeu à l’inscription, puis à la chauffe et au compte rendu. Vérifier ce trajet au clavier et sur téléphone.
3. **Claude** · Persister tentatives, réussites, tampons, outils et échéance J2. Reprendre les tampons existants et vérifier la reprise après fermeture.
4. **Claude** · Rejouer les missions retouchées avec des réponses plausibles mais fausses. Corriger les validations faciles, notamment Rapide ou réfléchi et « Trois devis », puis écrire les cas de révision.
5. **Front** · Refaire le premier écran du bureau autour de « Ta première mission », puis « Reprendre » dès qu’une tentative existe. Afficher J2 à l’échéance, corriger les jauges et alléger les cadres.
6. **Front** · Harmoniser logo, titres, boutons, étapes et tampons sur les quatre surfaces. Supprimer les répétitions du compte rendu et vérifier les états de focus.
7. **Claude** · Vérifier les noms d’outils, liens, quotas et chemins exposés dans les missions. Dater les fiches et retirer les affirmations encore incertaines. Préparer l’accès bêta et l’information de confidentialité.
8. **Front et Claude** · Mesurer l’entrée, le saut de la chauffe, le début et la réussite de la mission, puis le retour à J2. Recueillir les blocages observés en session.

**Après la bêta**

9. **Front** · Finitions décoratives et variantes de landing.
10. **Claude** · Révision J7, précommande, acquisition payante et instrumentation détaillée.