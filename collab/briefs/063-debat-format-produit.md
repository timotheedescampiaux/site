# Brief 063 · Une web app de jeu est-elle le meilleur format pour Émile ? Débat produit et plan d'action (ChatGPT)

## La question du fondateur (17/12/2026)
« Est-ce que le format web app de jeu répond de la façon la plus pertinente et la meilleure possible aux besoins que je veux adresser ? Soumets le débat et les idées, pour conclure un plan d'action le meilleur possible. »

## Les besoins à adresser
- **Mission :** démocratiser l'usage de l'IA au travail pour des personnes **non techniques**, en France d'abord, puis en Europe.
- **Modèle :** freemium, puis écoles, puis entreprises. Pitch : « le Projet Voltaire de l'IA ».
- **Bêta :** 30 testeurs, à partir du 14/1/2027. Plan dans `/home/user/site/docs/plan-vers-la-beta.md` et `/home/user/site/docs/plan-beta.md`.
- **Positionnement :** se servir de l'IA, pas ses failles.
- **Contraintes réglementaires :** l'article 4 de l'AI Act a été assoupli. Ne jamais parler d'« obligation » ni de « mise en conformité » (voir `/home/user/site/docs/faits-a-verifier.md` #10).

## Ce qui existe
- Une web app « bureau » (sous-main) avec :
  - un test de niveau, des paliers et un pré/post-test ;
  - 18 missions de 5 minutes et des révisions espacées (J7/J21) ;
  - un Carnet de cartes et des défis à partager ;
  - un onboarding par e-mail seul.
- Une DA papier et encre que le fondateur aime.
- Les missions v2 en faux logiciel, en cours de correction.
- À lire :
  - `collab/audits/2026-12-missions-v2-5-profils/` (les 5 avis, `00-debat.md` et `disrupteurs/`, dont `00-debat-disrupteurs.md`) ;
  - `collab/briefs/062-mise-en-oeuvre-hybride.md` ;
  - `/home/user/site/docs/` (programme, plans, positionnement).

## La thèse de Claude, à challenger, pas à suivre
> Web app oui. Jeu comme cœur de valeur, non. Le jeu est la couche d'engagement du freemium. Ce qui se vend, et ce qui fait le succès de Voltaire, c'est un **niveau mesuré + une certification reconnue** par écoles et employeurs, plus la **preuve de transfert** (refaire le geste sur un cas neuf).
> Le contenu IA vieillit vite. Il faut miser sur des gestes durables (contexte, délégation, précision du résultat, vérification) plutôt que sur l'imitation d'interfaces.
> Le vrai risque est l'absence de transfert au travail. Et 30 testeurs gratuits ne disent rien de l'envie de payer : il faut des entretiens acheteurs en parallèle.

## Six profils, un rapport chacun (`D/<n>-<profil>.md`, 1 à 2 pages)
1. **Responsable pédagogique d'école** (école d'ingénieurs, école de commerce, BTS/IUT). Ce qu'il achète, le calendrier d'achat, ce qu'il attend : intégration au cursus, évaluation, certification, ENT/LMS, RGPD. Faut-il un jeu ?
2. **Responsable formation / DRH d'ETI.** Ce qui se finance : plan de développement des compétences, OPCO, CPF via certification au Répertoire spécifique de France Compétences, Qualiopi. Ce qu'il rapporte à sa direction. Formats concurrents : présentiel, e-learning, coaching.
3. **Fondateur edtech B2C freemium.** Acquisition, activation, rétention, monétisation. Est-ce que le jeu convertit ? Prix et paywall. Leçons de Duolingo, Voltaire, Pix.
4. **Analyste marché et concurrence.** Qui occupe déjà le terrain en France et en Europe : formations IA gratuites des grands éditeurs, MOOC, Pix, organismes certifiants, plateformes e-learning. Pour chaque fait, indique ta source ou marque « à vérifier ». Où est l'espace libre pour Émile ?
5. **Disrupteur « pas d'app »** : coaching, ateliers, communauté, accompagnement sur les vrais outils de l'entreprise. Pourquoi une app serait le mauvais format.
6. **Disrupteur « IA-native »** : le produit lui-même est un assistant ou coach IA, avec un modèle bon marché hébergé en Europe. Chiffre précisément en euros.

Chaque rapport contient :
- un verdict sur le format (garder / ajuster / changer) ;
- 2 alternatives chiffrées (coût, risque, effet) ;
- ce qu'il ferait dans les 30 prochains jours.

Sois exigeant, pas de complaisance.

## Puis le débat → `D/00-debat-et-plan.md`
1. Les positions, en une ligne chacune.
2. Un débat contradictoire vif sur 4 questions :
   - jeu ou pas jeu ;
   - certification ou pas ;
   - B2C d'abord ou B2B/écoles d'abord ;
   - simulation ou vraie IA, ou vrais outils.
3. Le verdict sur le format, qui dit clairement ce que devient la web app de jeu.
4. **Plan d'action** :
   - J+30 (jusqu'à la bêta) ;
   - J+90 ;
   - 12 mois ;
   - pour chaque action : responsable (fondateur / Claude / ChatGPT), coût, critère de réussite, décision qu'elle débloque ;
   - ce qu'on arrête ou reporte ;
   - les entretiens acheteurs à mener : combien, qui, quelles questions.
5. Les risques majeurs et comment les mesurer.
6. Au plus 3 questions au fondateur, avec options et recommandation.

Pas de données personnelles, clés ni secrets. N'écris que dans `D/`. Aucun commit.
