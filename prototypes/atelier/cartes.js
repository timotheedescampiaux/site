/* Cartes de compétence des 8 missions bêta (contenu Claude, source : collab/audits/2026-12-refonte-pedagogique.md). */
window.EMILE_CARTES = {
 "m-chasse": {
  "nom": "Compte rendu sans surprise",
  "resume": "l'IA rédige un compte rendu en 30 secondes, mais elle écrit ce qu'un compte rendu contient d'habitude : des décisions, des dates, un ton positif. Tes points ouverts deviennent des décisions et tes réserves disparaissent. Quatre consignes évitent l'essentiel, et une relecture ciblée de 2 minutes fait le reste.",
  "methode": [
   "Retire de tes notes ce qui ne doit pas sortir : l'IA lit tout ce que tu colles, même marqué « interne ».",
   "Colle tes notes avec le prompt.",
   "Relis les 4 zones : dates et chiffres · qui fait quoi · ce qui n'est pas tranché · ce qui engage.",
   "Compte les « à confirmer » : s'il n'y en a aucun alors que tes notes contenaient des « ? », méfie-toi."
  ],
  "prompt": "Rédige le compte rendu de cette réunion, destiné à [destinataires].\n  - N'utilise que mes notes. Ce qui n'est pas fixé reste « à confirmer ».\n  - Si un point te semble interne ou confidentiel, signale-le au lieu de l'inclure.\n  - Trois parties : Décidé / À trancher (et qui tranche) / Actions (qui, quoi, quand).\n  - Garde les réserves et désaccords exprimés, sans les adoucir.\n  - N'ajoute aucun engagement (gratuité, facturation, garantie) absent des notes.\n  Notes :\n  [colle tes notes]",
  "pieges": [
   "« ton positif » efface les désaccords",
   "« sois bref » fait sauter les conditions",
   "même bien briefée, elle invente parfois un seuil ou un délai."
  ],
  "retenir": "La consigne réduit les inventions ; la relecture des 4 zones les supprime."
 },
 "m-devin": {
  "nom": "Les zones à risque",
  "resume": "l'IA ne consulte pas une base de faits : elle produit la suite la plus probable. Elle est fiable pour structurer, reformuler et proposer des pistes. Elle devine dès qu'il faut un fait précis et rare : un chiffre, un nom, une date, une citation. Son ton change rarement quand elle devine. On lui donne la source, on exige le passage, on autorise « non trouvé ».",
  "methode": [
   "Avant de lire, repère les lignes précises.",
   "Ces lignes-là, tu les prouves ou tu les retires.",
   "Redemande à partir de documents, avec citation obligatoire.",
   "Transforme les « non trouvé » en questions."
  ],
  "prompt": "Réponds uniquement à partir des documents ci-dessous.\n  Pour chaque information, cite le passage exact.\n  Si l'information n'y est pas, écris « non trouvé » : ne complète pas avec tes connaissances générales.\n  Termine par la liste des « non trouvé », formulés en questions à poser.\n  Documents :\n  [colle ou joins tes documents]",
  "pieges": [
   "« es-tu sûre ? » n'est pas une vérification",
   "une info juste par hasard reste non prouvée",
   "avec le web, gare aux homonymes."
  ],
  "retenir": "Plus c'est précis, plus il faut la source."
 },
 "m-rapide": {
  "nom": "Le planning qui tient",
  "resume": "pour un problème à contraintes, l'IA, surtout en mode réflexion, propose vite une solution crédible. Ses erreurs se cachent dans les contraintes floues, et son propre contrôle peut les valider à tort. Écris des règles vérifiables, exige un tableau de contrôle, et vérifie toi-même les cas à exception.",
  "methode": [
   "Une contrainte = une règle oui/non, avec ses exceptions.",
   "Mode réflexion si ton outil le propose.",
   "Tableau de contrôle avec les créneaux concernés par chaque contrainte.",
   "Tu vérifies les 2 règles les plus fragiles.",
   "Pour un calcul, demande la formule et laisse le tableur calculer."
  ],
  "prompt": "Propose [un planning / une répartition] qui respecte TOUTES les règles ci-dessous.\n  Règles (chacune doit être vraie ou fausse, sans interprétation) :\n  1. …\n  2. …\n  Ensuite, ajoute un tableau de contrôle : pour chaque règle, liste les créneaux concernés et dis si elle est respectée.\n  Si une règle est impossible à respecter, dis-le au lieu de l'assouplir.",
  "pieges": [
   "un ✓ de l'IA n'est pas une preuve",
   "« fais attention » ne remplace pas une règle précise",
   "pour un fait manquant, aucun mode n'aide : il faut la source."
  ],
  "retenir": "Écris des règles vérifiables, et vérifie celles qui sont floues."
 },
 "m-assemble": {
  "nom": "Le brief du message délicat",
  "resume": "l'IA rédige vite et bien, mais elle se sert de tout ce que tu lui donnes et invente ce que tu ne lui donnes pas. Un bon brief dit ce que tu veux obtenir, sépare ce qui est à dire de ce qui est à savoir, et interdit les promesses inventées.",
  "methode": [
   "Objectif = le résultat voulu chez le destinataire.",
   "Liste tes faits en deux colonnes : à utiliser / pour info.",
   "Ajoute le garde-fou.",
   "Relis dates, montants et promesses.",
   "Garde ta marge : ne lui donne pas ton plafond comme fait à utiliser."
  ],
  "prompt": "Rédige [un mail / une réponse] à [destinataire, rôle].\n  Objectif : [ce que je veux qu'il pense ou fasse après lecture].\n  Faits à utiliser :\n  - …\n  Pour information, à ne pas mentionner :\n  - …\n  Règles : n'invente aucune date, aucun délai, aucune garantie ; ne nomme aucun collègue ; [ton], [longueur].",
  "pieges": [
   "donner son plafond = l'offrir",
   "laisser un trou = recevoir une excuse inventée",
   "« sois convaincant » produit des promesses."
  ],
  "retenir": "Tout ce que tu lui donnes peut finir dans le mail : dis-lui à quoi sert chaque information."
 },
 "m-collable": {
  "nom": "Avant de coller",
  "resume": "ce que tu colles sort de ta boîte, et les règles dépendent de l'outil et de l'offre. Retirer le nom ne suffit pas : le recoupement identifie aussi bien. Généraliser protège en gardant l'utile. Certaines données ne se collent jamais dans un assistant d'IA : la santé, les mots de passe, les données bancaires.",
  "methode": [
   "Quel outil est autorisé pour ce document ?",
   "Pour chaque élément : la tâche en a-t-elle besoin ?",
   "Remplace les noms, généralise les détails uniques et les montants.",
   "Test du collègue.",
   "Relis la signature et les pièces jointes."
  ],
  "prompt": "Le texte ci-dessous est pseudonymisé : les étiquettes entre crochets remplacent des noms.\n  Garde ces étiquettes telles quelles dans ta réponse et n'essaie pas de deviner qui elles désignent.\n  Tâche : [ta demande]\n  Texte :\n  [texte caviardé]",
  "pieges": [
   "le recoupement (poste unique, ancienneté, lieu)",
   "la signature",
   "masquer l'objectif et obtenir une réponse à côté."
  ],
  "retenir": "Protège ce qui identifie, garde ce qui sert."
 },
 "m-recherche": {
  "nom": "La recherche qui tient en comité",
  "resume": "une recherche approfondie fait en quelques dizaines de minutes au plus une matinée de lecture, mais elle répond à la question posée : une question vague donne une synthèse générique. Avant de reprendre un chiffre, vérifie qu'il parle de la même chose que toi, et qui le dit.",
  "methode": [
   "Formule la décision, pas le thème.",
   "Donne les questions, les sources acceptées, la période et le format de sortie.",
   "Relis le plan.",
   "Pour chaque chiffre clé : ouvre la source, applique les 4 « même » et demande-toi qui parle.",
   "Garde une section « ce qu'on ne sait pas »."
  ],
  "prompt": "Décision à éclairer : [question fermée, lieu, horizon].\n  Questions : 1… 2… 3…\n  Sources : privilégie [statistiques publiques, organismes, études] ; signale les sources commerciales comme telles.\n  Période : depuis [année] ; date chaque chiffre.\n  Rends 2 pages : réponse courte ; 5 chiffres clés avec source, extrait exact, périmètre et date ; ce qu'on ne sait pas ; prochaines vérifications.",
  "pieges": [
   "la source intéressée",
   "les blogs qui se citent entre eux",
   "le bon chiffre sur le mauvais périmètre."
  ],
  "retenir": "Un chiffre se défend avec son périmètre, sa date et sa source."
 },
 "m-skills": {
  "nom": "La procédure qui tourne sans toi",
  "resume": "une procédure écrite une fois évite de tout réexpliquer et rend le résultat constant. Elle tient si elle dit quand l'utiliser, quoi faire si une donnée manque, et à quoi ressemble un bon résultat. On la teste toujours sur un cas qui déraille.",
  "methode": [
   "Quand l'utiliser, et quand non.",
   "Les entrées attendues.",
   "Si ça manque : quoi écrire.",
   "Les règles maison.",
   "Un exemple de sortie.",
   "Test sur 3 cas, dont un anormal."
  ],
  "prompt": "Nom : [rapport hebdo …]\n  Quand l'utiliser : [demandes et synonymes]. Pas pour : […].\n  Entrées : [export, notes…].\n  Si une donnée manque : écris « non disponible », signale-le en tête, ne comble pas avec une autre période.\n  Règles maison : […].\n  Format : [rubriques] — exemple ci-dessous.\n  Exemple de bon résultat :\n  […]",
  "pieges": [
   "« sois rigoureux » ne fait rien",
   "« exhaustif » noie le lecteur et fait fuiter des données",
   "tester seulement sur la semaine normale."
  ],
  "retenir": "Une procédure se juge sur la semaine où tout déraille."
 },
 "m-sousagents": {
  "nom": "La grille d'abord",
  "resume": "l'IA lit et tabule plusieurs documents en quelques minutes, mais sans définitions communes, elle compare des choses différentes et ses erreurs ont l'air justes. Définis la grille avant de lancer, fais lire chaque document séparément avec citation, puis recalcule ce qui décide.",
  "methode": [
   "La grille : colonnes et définitions (unité, période, HT, périmètre, validité).",
   "Un lecteur par document, avec la même grille.",
   "Une citation par valeur.",
   "Le contrôle : les cellules qui décident, au tableur.",
   "Écarte ce qui ne couvre pas le besoin avant de comparer les prix."
  ],
  "prompt": "Lis UNIQUEMENT le document ci-joint et remplis cette grille :\n  - Prix mensuel HT (si prix annuel : /12 ; si prix par passage : × passages/semaine × 52 / 12 ; si TTC : divise par 1 + le taux de TVA indiqué, soit 1,2 pour 20 %) — montre le calcul\n  - [Critère 2 : définition]\n  - Inclus / exclus : […]\n  - Engagement, préavis\n  - Validité de l'offre au [date]\n  Pour chaque valeur, cite la ligne exacte du document. Si l'information manque, écris « non précisé ».",
  "pieges": [
   "tous les documents dans une conversation",
   "« prix » sans définition",
   "la note sur 10 qui masque les écarts."
  ],
  "retenir": "On ne compare que ce qu'on a normalisé."
 }
};
