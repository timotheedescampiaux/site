# Débat des 10 auditeurs d’Émile

**La question centrale du débat est la suivante.** Comment donner envie de revenir demain, sans compliquer l’arrivée, surestimer les compétences acquises ou promettre davantage que les huit missions disponibles ?

J’ai confronté les dix rapports au code du prototype. Les échanges ci-dessous sont une reconstitution des arguments des auditeurs. Les arbitrages sont mes propositions. Les accords indiqués à la fin sont estimés à partir de leurs rapports.

Aucun fichier modifié.

---

## P1. Le pseudo à l’inscription

### Positions

- **Novice** — Je veux apprendre discrètement. Un pseudo automatique me rassurerait.
- **Adepte** — Je veux découvrir ce qu’Émile peut m’apprendre avant de choisir une identité.
- **Pédagogie** — Attendre l’ouverture de la Communauté.
- **UX/UI** — Conserver cette étape si elle est clairement annoncée et rapide.
- **Webmarketing** — Préremplir un pseudo neutre, modifiable en un geste.
- **Business** — Automatiser pour réduire les abandons.
- **Cyber** — Ne jamais fabriquer le pseudo à partir du prénom.
- **Fullstack** — Le modèle de compte doit fonctionner même si l’inscription est interrompue.

### Débat

**Tour 1.** Webmarketing défend le pseudo automatique. Il préserve la personnalité du produit pour un coût minime. Pédagogie répond que toute étape sans bénéfice immédiat reste une distraction.

**Tour 2.** UX/UI souhaite conserver l’écran déjà travaillé. Cyber rappelle qu’une identité publique anticipée crée des problèmes de confidentialité. Fullstack confirme que différer le pseudo nécessite d’adapter le modèle de compte.

**Décision proposée —** Différer le choix du pseudo jusqu’à la première utilisation de la Communauté, puis proposer un pseudo neutre et modifiable.

**À mesurer en bêta**

- Abandons entre inscription et première mission.
- Temps nécessaire pour accéder à la première mission.
- Besoin spontané de personnaliser son profil.

---

## P2. Le test de niveau et la première journée

### Positions

- **Novice** — Commencer par un test me rappelle une évaluation scolaire.
- **Adepte** — Je veux pouvoir passer directement le diagnostic, idéalement sans compte.
- **Pédagogie** — Le cumul inscription, pseudo, test et deux sessions contredit la promesse de cinq minutes.
- **Webmarketing** — Le premier défi du test pourrait être l’astuce suivante promise à l’accueil.
- **UX/UI** — Il faut respecter la promesse de l’écran précédent.
- **Business** — Garder le diagnostic facultatif et mesurer son influence.
- **Fullstack** — Mesurer séparément le test et la première mission.

### Débat

**Tour 1.** L’Adepte refuse de commencer systématiquement par un exercice élémentaire. La Novice refuse de devoir prouver son niveau avant d’apprendre. Ces deux objections sont légitimes.

**Tour 2.** Webmarketing propose d’intégrer le test dans la découverte. Pédagogie souligne que neuf défis restent neuf défis, même avec un habillage ludique.

Le parcours actuel représente environ **14 minutes d’apprentissage** le premier jour, hors inscription et navigation.

**Décision proposée —** Proposer une première mission par défaut, rendre le diagnostic accessible immédiatement et le reproposer après cette mission, avec une seule session comme objectif du premier jour.

**Parcours recommandé**

> Mini-jeu → Inscription → Première mission → Première réussite → Diagnostic facultatif ou retour demain.

Un lien secondaire permet aux utilisateurs expérimentés de commencer par le diagnostic.

**À mesurer en bêta**

- Première mission terminée.
- Temps jusqu’à la première réussite.
- Choix spontané du diagnostic avant ou après la mission.
- Abandon du diagnostic.
- Retour le lendemain selon le parcours choisi.

---

## P3. Deux sessions quotidiennes et série

### Positions

- **Novice** — Deux sessions obligatoires peuvent transformer une journée chargée en échec.
- **Adepte** — Une difficulté professionnelle nouvelle me motive davantage qu’une flamme.
- **Pédagogie** — Une révision doit compter comme une session. La deuxième session peut rester un encouragement.
- **Webmarketing** — Donner une raison concrète de revenir demain.
- **UX/UI** — Les deux sessions sont acceptables si l’interface reste lisible.
- **Business** — L’utilisation réelle des acquis vaut davantage que la série.
- **Fullstack** — Fiabiliser le comptage des sessions et les changements de journée.

### Débat

**Tour 1.** Webmarketing défend le rituel quotidien. La Novice accepte le principe si sa première session constitue déjà une réussite.

**Tour 2.** Pédagogie défend la révision, essentielle à la mémorisation. L’Adepte demande qu’elle puisse prendre la forme d’un problème inédit.

Le moteur actuel compte déjà une révision comme une session, même en cas de mauvaise réponse. Une seule session suffit également pour entretenir la série.

**Décision proposée —** Fixer l’objectif quotidien à une session, proposer une deuxième session facultative, conserver une série discrète et compter chaque révision effectuée une seule fois.

**Exemple d’affichage**

> ✓ Objectif du jour atteint !  
> Tu as encore cinq minutes ? Essaie un nouveau défi.

**À mesurer en bêta**

- Retour à J1, J2 et J7.
- Deuxième session choisie spontanément.
- Révisions effectuées lorsqu’elles deviennent disponibles.
- Sentiment de pression déclaré.
- Retour après une journée manquée.

---

## P4. XP, paliers et maîtrise réelle

### Positions

- **Adepte** — Le niveau Référent inaccessible rend ma progression frustrante.
- **Pédagogie** — Une seule révision réussie ne démontre pas une maîtrise durable.
- **Expert IA** — Il faut réussir face à une situation professionnelle inédite.
- **Business** — Un diagnostic insuffisamment validé fragilise une future offre aux entreprises.
- **Fullstack** — La progression disponible et les seuils actuels sont incompatibles.
- **Webmarketing** — Mesurer le réemploi des outils au travail.

### Débat

**Tour 1.** L’Adepte souhaite une progression ambitieuse. Pédagogie refuse d’abaisser artificiellement les seuils pour permettre à chacun de devenir Référent.

**Tour 2.** Business défend les niveaux comme repères commerciaux. L’Expert IA accepte ces repères à condition de préciser ce qu’ils démontrent réellement.

### Le problème actuel

| Repère | XP |
|---|---:|
| Une mission terminée | 10 |
| Une mission avec révision réussie | 20 |
| Maximum des huit missions | **160** |
| Autonome I | 190 |
| Référent I | 720 |

Le diagnostic peut attribuer un niveau supérieur à celui obtenu par les XP. Les tests plafonnent toutefois à Avancé III.

**Décision proposée —** Conserver les XP comme indicateur d’activité, afficher séparément le niveau estimé et les compétences démontrées, puis retirer les paliers inaccessibles des objectifs de progression de la bêta.

### Affichage recommandé

| Indicateur | Exemple |
|---|---|
| Niveau estimé | Autonome II |
| Entraînement | 110 XP sur 160 disponibles |
| Missions terminées | 7 sur 8 |
| Révisions réussies | 4 |
| Compétences démontrées en autonomie | 2 |

La mention « maîtrisé » exige une réussite autonome, différée et dans un contexte différent.

**À mesurer en bêta**

- Compréhension de la différence entre XP et niveau.
- Concordance entre diagnostic et performances ultérieures.
- Réussite sans aide à J2 et J7.
- Réussite sur un exercice inédit.
- Frustration lorsque les huit missions sont terminées.

---

## P5. Le tampon « Prêt à envoyer » et le 4/4

### Positions

- **Expert IA** — Le jeu récompense actuellement une réponse contenant une invention.
- **Pédagogie** — Le tampon doit dépendre de la cohérence des faits.
- **Cyber** — Le résultat doit être réévalué après chaque modification.
- **Novice** — « Brouillon à relire » serait plus rassurant et plus juste.
- **Webmarketing** — Préserver la satisfaction immédiate et la possibilité de copier sa demande.

### Débat

**Tour 1.** Webmarketing défend le moment de victoire. L’Expert IA répond que ce moment est précisément celui où l’utilisateur mémorise la leçon.

Le code confirme le problème. Une demande indiquant jeudi sans préciser l’heure peut obtenir 4/4, alors que la réponse invente 9 h.

**Tour 2.** Pédagogie propose de renforcer les conditions de validation. L’Expert IA va plus loin et souhaite transformer l’invention en dernier défi.

**Décision proposée —** Conserver le 4/4 pour la qualité de la consigne, ajouter une vérification des faits et remplacer « Prêt à envoyer » par « Brouillon vérifié dans cet exercice ».

### Nouveau déroulement du jeu

1. **4/4 — Bravo, ta consigne est précise !**
2. « Pourtant, l’IA a peut-être inventé quelque chose. »
3. L’utilisateur repère l’heure inventée.
4. Il corrige ou retire l’information.
5. Le tampon apparaît.

Toute modification ultérieure invalide la vérification précédente.

La récompense devient plus intéressante. L’utilisateur vient d’apprendre à contrôler une réponse apparemment convaincante.

**À mesurer en bêta**

- Détection spontanée de l’invention.
- Réussite avec et sans indice.
- Abandon pendant la vérification.
- Capacité à repérer une autre invention le lendemain.
- Compréhension des limites d’une bonne consigne.

**Statut — Correction indispensable avant la bêta.**

---

## P6. Afficher 16 parcours et 193 modules ?

### Positions

- **Business** — L’écart entre promesse et disponibilité menace la confiance.
- **Adepte** — Je risque de m’inscrire pour une profondeur inexistante.
- **Novice** — Huit exercices utiles peuvent largement suffire pour commencer.
- **Pédagogie** — Approfondir les huit missions avant d’élargir le catalogue.
- **SEO** — Publier des ressources correspondant aux contenus disponibles.
- **Expert IA** — Maintenir un catalogue unique et vérifiable.
- **Fullstack** — Les deux versions du programme peuvent produire des recommandations contradictoires.

### Débat

**Tour 1.** Montrer les 16 parcours donne une vision ambitieuse du produit. Business souligne que cette ambition devient une déception dès le premier clic sur une mission indisponible.

**Tour 2.** L’Adepte aimerait connaître la suite du programme. Pédagogie accepte une présentation des futurs thèmes, séparée des contenus accessibles.

**Décision proposée —** Promouvoir les huit missions jouables et présenter les futurs parcours dans une rubrique distincte « En préparation », sans utiliser les 193 modules comme argument d’acquisition.

**Formulation recommandée**

> **8 missions pratiques disponibles pendant la bêta.**  
> De nouveaux parcours arrivent. Aide-nous à choisir les prochains.

**À mesurer en bêta**

- Nombre de missions terminées.
- Déception liée au volume disponible.
- Demandes de nouveaux sujets.
- Thèmes les plus attendus.
- Retour après épuisement des huit missions.

---

## P7. Faire payer après la troisième mission ?

### Positions

- **Business** — Une précommande remboursable apporte une preuve commerciale supérieure à une déclaration d’intention.
- **Webmarketing** — Démontrer l’utilité et le retour régulier avant d’accélérer la commercialisation.
- **Novice** — J’ai besoin de prendre confiance avant de m’engager.
- **Adepte** — Je testerais gratuitement. Je ne paierais pas encore.
- **Expert IA** — Démontrer une amélioration professionnelle avant de vendre aux entreprises.

Les rapports Webmarketing et Novice ne formulent pas de veto explicite à toute précommande. Leur logique privilégie toutefois une découverte sans pression commerciale.

### Débat

**Tour 1.** Business pose une objection forte. Trente personnes satisfaites gratuitement peuvent parfaitement devenir zéro client payant.

**Tour 2.** Webmarketing répond qu’une précommande prématurée peut aussi mesurer le manque de contenu disponible. L’Adepte veut savoir précisément ce qu’il achète.

Les deux camps cherchent des preuves différentes. L’un veut vérifier la valeur économique. L’autre veut vérifier la valeur pédagogique.

**Décision proposée —** Maintenir les huit missions gratuites pendant la bêta, présenter une future offre tarifée après la troisième mission et réserver la précommande réelle à une seconde phase avec un contenu, un prix et une date de livraison définis.

**À mesurer en bêta**

- Nombre de personnes atteignant la troisième mission.
- Consultation volontaire de l’offre.
- Intérêt pour un prix explicitement affiché.
- Réemploi professionnel des outils.
- Retour à J7 après exposition à l’offre.
- Motifs de refus.

Business propose comme repère trois précommandes réelles sur trente participants, cinq constituant un excellent signal. Ce repère reste à tester lors de la phase payante.

**Réserve importante —** Un clic sur une offre ne constitue pas une preuve d’achat.

---

## P8. Huit fiches publiques et Google Fonts

### Positions

- **SEO** — Les huit missions constituent déjà un excellent point de départ éditorial.
- **Cyber** — Les polices distantes transmettent des métadonnées réseau à un tiers.
- **Fullstack** — Héberger les polices localement et mesurer les performances mobiles.
- **Expert IA** — Chaque affirmation évolutive doit avoir une source et une date de vérification.
- **Webmarketing** — Faire découvrir gratuitement la valeur d’Émile.
- **UX/UI** — Priorité à une expérience mobile accessible et fluide.

### Débat

**Tour 1.** SEO défend une publication immédiate. Les pages peuvent commencer à être découvertes pendant la bêta. L’Expert IA rappelle le coût de vérification et de maintenance des contenus.

**Tour 2.** Fullstack propose un modèle de page commun. Cyber défend l’hébergement local des polices indépendamment du calendrier éditorial.

**Décision proposée —** Héberger les polices localement avant l’ouverture et publier progressivement les huit fiches publiques pendant la bêta, sans retarder celle-ci pour attendre la dernière fiche.

Chaque fiche comprendrait :

- Un problème professionnel concret.
- Un exemple et sa correction.
- Une erreur fréquente.
- Un exercice accessible.
- Les sources et la date de vérification.
- Un accès à Émile.

Les écrans personnels, résultats et anciennes maquettes restent exclus de l’indexation.

**À mesurer en bêta**

- Fiches découvertes et indexées.
- Visites issues des moteurs de recherche.
- Passage d’une fiche au jeu.
- Première mission terminée après cette visite.
- Temps de chargement sur téléphone.
- Absence de requêtes vers les serveurs de polices de Google.

Les résultats SEO demanderont davantage de recul que les premières semaines de bêta.

---

## P9. Confidentialité avant l’ouverture à 30 personnes

### Positions

- **Cyber** — Aucune ouverture externe sans transparence et contrôle fiable des données.
- **Fullstack** — Tester l’authentification, l’isolation des comptes et la suppression.
- **Novice** — Je dois comprendre qui peut voir ma progression.
- **Webmarketing** — Mesurer les étapes importantes du parcours.
- **Expert IA** — Enseigner la protection des informations professionnelles dès les premiers exercices.

### Débat

**Tour 1.** Webmarketing a besoin de comprendre les abandons. Cyber accepte la mesure d’événements prédéfinis, sans conserver les textes saisis.

**Tour 2.** Fullstack rappelle qu’un hébergement européen ne suffit pas à garantir la confidentialité. La Novice demande une explication compréhensible au moment de l’inscription.

**Décision proposée —** Conditionner l’ouverture aux trente participants à une information complète, une collecte minimale et des contrôles techniques vérifiés, avec un prénom facultatif et une progression privée par défaut.

### Conditions d’ouverture proposées

| Élément | Exigence avant ouverture |
|---|---|
| Mentions légales | Identifier l’éditeur, la direction de publication et l’hébergeur selon le statut applicable. |
| Page « Tes données » | Expliquer les finalités, bases légales, destinataires, durées, transferts éventuels, droits et recours. |
| Inscription | Prénom facultatif, pseudo différé, collecte minimale. |
| Comptes | Authentification fonctionnelle et séparation vérifiée entre comptes. |
| Suppression | Procédure opérationnelle et testée. |
| Mesure d’usage | Événements prédéfinis, sans texte libre ni contenu professionnel. |
| Traceurs | Consentement préalable lorsque requis, exemption documentée lorsqu’elle s’applique. |
| Prestataires | Vérification des traitements, contrats et transferts éventuels. |
| Polices | Hébergement local. |
| Exercices | Données fictives et consigne explicite de ne rien saisir de confidentiel. |
| Visibilité | Progression et résultats privés par défaut. |

Cette liste distingue les obligations applicables des précautions supplémentaires proposées pour Émile. Le cadre de référence comprend les [mentions obligatoires présentées par Service Public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351?lang=fr), le [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj/fra) et les [recommandations de la CNIL sur les traceurs](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ).

**À vérifier avant et pendant la bêta**

- Aucun accès aux résultats d’un autre compte lors des tests.
- Suppression effective d’un compte de test.
- Aucun texte libre dans les statistiques.
- Compréhension de la confidentialité par les participants.
- Aucun incident de divulgation.

**Statut — Condition d’ouverture.** Les contrôles techniques doivent être exécutés sur l’environnement réel. La lecture du prototype ne permet pas de les certifier.

---

## P10. Défis entre collègues et comparaison sociale

### Positions

- **Webmarketing** — Tester rapidement « Défie un collègue » et les modèles partageables.
- **Novice** — Toute comparaison doit rester facultative et désactivée initialement.
- **Pédagogie** — Aucune comparaison publique avant validation de la fiabilité des niveaux.
- **Cyber** — Séparer strictement les informations communautaires des données privées.
- **Business** — La Communauté complète peut attendre.
- **Adepte** — Un défi intéressant m’attire davantage qu’une collection de récompenses.

### Débat

**Tour 1.** Webmarketing défend le potentiel de recommandation. Un exercice amusant peut circuler naturellement entre collègues.

**Tour 2.** Pédagogie et Cyber distinguent le partage d’un exercice de la publication d’un résultat. La Novice accepterait volontiers le premier sans vouloir participer au second.

**Décision proposée —** Tester dès la bêta le partage volontaire d’un défi fictif et de cartes génériques, puis différer les profils publics, les classements et les comparaisons entre amis.

| Fonction | Calendrier |
|---|---|
| Lien vers un exercice fictif commun | Bêta |
| Carte générique signée Émile | Bêta |
| Modèle de consigne sans contenu saisi | Bêta |
| Partage automatique du score | Écarté |
| Comparaison entre amis | Après validation du diagnostic |
| Classement public | À réexaminer ultérieurement |
| Communauté complète | Après confirmation de l’usage régulier |

**À mesurer en bêta**

- Utilisation du bouton de partage.
- Ouvertures des liens partagés.
- Exercices terminés par les destinataires.
- Inscriptions issues des recommandations.
- Sentiment de pression sociale.
- Absence de données personnelles dans les éléments partagés.

---

## Conclusion du débat

Les dix regards convergent vers une priorité commune. **Émile doit d’abord prouver qu’il améliore une pratique professionnelle en quelques minutes.**

Je retiendrais trois priorités pour l’ouverture :

1. **La confiance.** Corriger le mini-jeu, sécuriser les comptes et expliquer l’utilisation des données.
2. **La première réussite.** Retirer le pseudo, rendre le test facultatif et alléger l’objectif quotidien.
3. **La preuve d’utilité.** Observer le retour, la mémorisation et le réemploi professionnel avant d’accélérer la commercialisation.

Avec trente participants, les mesures seront surtout directionnelles. Je privilégierais cinq premières séances observées, puis l’analyse des trente parcours. Les statistiques seraient agrégées, sans conservation des contenus saisis.

## Décisions du débat

Les accords ci-dessous correspondent aux positions compatibles avec l’arbitrage. Ils ne constituent pas un vote réellement organisé.

| Point | Décision | Profils d’accord | Profil en désaccord et réserve |
|---|---|---|---|
| **P1 · Pseudo** | Différé jusqu’à la Communauté. Suggestion neutre et modifiable. | Pédagogie, Adepte, Cyber, Novice | UX/UI, Webmarketing et Business préfèrent préserver un pseudo automatique. Fullstack doit adapter le modèle de compte. |
| **P2 · Première visite** | Mission d’abord. Test facultatif. Une session suffit le premier jour. | Novice, Pédagogie, Business, UX/UI | Adepte veut accéder immédiatement au diagnostic. Webmarketing préfère l’intégrer à l’astuce suivante. |
| **P3 · Objectif quotidien** | Une session suffisante. Deuxième facultative. Révision comptabilisée. Série discrète. | Novice, Pédagogie, Adepte, Business | Webmarketing et UX/UI accepteraient de conserver l’objectif de deux sessions. |
| **P4 · XP et maîtrise** | Séparer activité, niveau estimé et compétences démontrées. Masquer les objectifs inaccessibles. | Pédagogie, Expert IA, Adepte, Business, Fullstack | Pédagogie souhaite préserver les quinze paliers à terme. |
| **P5 · Mini-jeu** | Garder le 4/4, ajouter une vérification et corriger le tampon. | Expert IA, Pédagogie, Cyber, Novice | Webmarketing tient à préserver la satisfaction immédiate. |
| **P6 · Catalogue** | Promouvoir huit missions. Séparer les futurs contenus. | Business, Adepte, Novice, SEO, Pédagogie, Fullstack, Expert IA | Aucun désaccord majeur. L’Adepte souhaite connaître la suite. |
| **P7 · Paiement** | Bêta gratuite. Offre tarifée après trois missions. Précommande dans une seconde phase. | Webmarketing, Novice, Adepte, Expert IA | **Business** veut une preuve d’achat réelle dès la première bêta. |
| **P8 · SEO** | Polices locales immédiatement. Huit fiches publiées progressivement pendant la bêta. | SEO, Cyber, Fullstack, Webmarketing | Expert IA demande une vérification éditoriale rigoureuse. UX/UI privilégie le mobile. |
| **P9 · Confidentialité** | Informations légales, collecte minimale, prénom facultatif et comptes sécurisés avant ouverture. | Cyber, Fullstack, Novice, Expert IA | Aucun désaccord de fond. Webmarketing doit conserver une mesure d’usage exploitable. |
| **P10 · Social** | Défis fictifs et cartes génériques maintenant. Comparaison et Communauté plus tard. | Webmarketing, Novice, Pédagogie, Cyber, Business, Adepte | Webmarketing envisage aussi le partage facultatif du résultat personnel, différé ici. |