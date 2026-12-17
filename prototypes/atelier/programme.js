/* Programme v3 (back, tenu par Claude). Source : docs/programme-v3.md
   Module : [id, titre, "Tu sauras…", niveau 1-3, activité, outil emporté, durable?, bêta?, missionId|null] */
window.KENLO_PROGRAMME = [
  { id: "P1", name: "Comment ça marche", short: "Comprendre", color: "sauge", modules: [
    ["m-devin", "Fiche prospect : le sûr et le deviné", "séparer ce qui est sourcé de ce qui est deviné", 1, "J", "Fiche « sûr / deviné »", true, true, null],
    ["m-voit", "Ce qu'elle voit vraiment", "ce qui entre dans sa fenêtre de contexte", 1, "J", "Liste « ce que je dois lui donner »", true, false, null],
    ["m-aplomb", "L'aplomb du menteur", "pourquoi elle invente, et quand", 1, "J", "Réflexe des 3 signaux", true, false, null],
    ["m-savoir", "Elle peut savoir ?", "distinguer date de coupure, web et fichier joint", 1, "J", "Arbre « peut-elle savoir ? »", true, false, null],
    ["m-3rep", "Même question, 3 réponses", "exploiter la variabilité", 2, "D", "Astuce « 3 versions »", true, false, null],
    ["m-rapide", "Rapide ou réfléchi ?", "choisir entre modèle rapide et modèle de raisonnement", 2, "Cp", "Grille en 3 questions", false, true, null],
    ["m-multi", "Elle voit, entend, parle", "ce que change le multimodal", 1, "D", "Liste « quoi lui montrer »", true, false, null],
    ["m-ouvert", "Ouvert, fermé, européen", "open source, open weights, souverain", 2, "Cp", "Fiche des familles de modèles", false, false, null]
  ]},
  { id: "P2", name: "Choisir et régler son outil", short: "Outils", color: "ardoise", modules: [
    ["m-carte", "La carte des assistants", "qui fait quoi : ChatGPT, Claude, Gemini, Vibe (ex-Le Chat), Copilot", 1, "Cp", "Tableau comparatif", false, false, null],
    ["m-offres", "Gratuit, payant, entreprise", "où vont tes données selon l'offre", 1, "J", "Mémo des 3 offres", false, false, null],
    ["m-autorise", "L'outil autorisé chez toi", "trouver la règle de ta boîte", 1, "E", "Question type pour la DSI", true, false, null],
    ["m-bouton", "Trouve le bouton", "repérer modèle, outils et historique en 60 s", 1, "C", "Plan de l'interface", false, false, null],
    ["m-instr", "Instructions perso", "qu'elle te connaisse sans tout répéter", 2, "E", "Modèle d'instructions", false, false, null],
    ["m-memoire", "Mémoire : ce qu'elle retient", "voir, corriger, effacer", 2, "E", "Routine de nettoyage", false, false, null],
    ["m-projets", "Projets : un espace par dossier", "réunir documents, consignes et conversations", 2, "E", "Projet prêt à remplir", false, false, null]
  ]},
  { id: "P3", name: "Bien demander", short: "Demander", color: "terre", modules: [
    ["m-assemble", "Assemble ta demande", "objectif, contexte, format, garde-fou", 1, "J", "Gabarit en 4 blocs", true, true, null],
    ["m-exemple", "Montre un exemple", "obtenir ton ton à partir d'un exemple", 2, "J", "Gabarit « dans ce style »", true, false, null],
    ["m-interview", "Fais-toi interviewer", "lui faire poser les questions d'abord", 2, "E", "Phrase déclencheur", true, false, null],
    ["m-etapes", "Découpe en étapes", "transformer une grosse tâche en chaîne", 2, "J", "Gabarit de chaîne", true, false, null],
    ["m-relances", "Duel de relances", "corriger le tir au lieu de recommencer", 2, "J", "5 relances qui marchent", true, false, null],
    ["m-flatteur", "Le flatteur", "obtenir un vrai contre-avis", 2, "J", "Prompt « avocat du diable »", true, false, null],
    ["m-raisonne", "Prompter un modèle qui réfléchit", "donner des critères plutôt que du pas à pas", 3, "Cp", "Gabarit pour modèle de raisonnement", false, false, null],
    ["m-biblio", "Ta bibliothèque", "ranger et réutiliser tes meilleures demandes", 2, "E", "Bibliothèque de départ", true, false, null]
  ]},
  { id: "P4", name: "Vérifier et protéger", short: "Vérifier", color: "corail", modules: [
    ["m-chasse", "Écrire un compte rendu avec l'IA", "de tes notes à un compte rendu prêt à partir, sans invention", 1, "J", "Consigne de compte rendu fiable", true, true, "cr-fiable"],
    ["m-source", "Remonte à la source", "vérifier une citation en 2 clics", 2, "J", "Checklist des sources", true, false, null],
    ["m-total", "Le total faux", "l'IA range, le tableur calcule", 2, "J", "Formule de contrôle", true, false, null],
    ["m-fabrique", "Vrai, faux, fabriqué", "repérer image, voix ou capture générées", 2, "J", "Indices fiables", false, false, null],
    ["m-collable", "Collable ? Caviarde !", "coller, anonymiser ou jamais", 1, "J", "Feu tricolore des données", true, true, null],
    ["m-entrainement", "Coupe l'entraînement", "régler historique et usage des données", 2, "E", "Réglages pas à pas", false, false, null],
    ["m-injection", "Le piège dans le document", "reconnaître une injection de prompt", 3, "D", "3 règles anti-injection", true, false, null],
    ["m-aiact", "Droits, auteur, AI Act", "quand mentionner l'IA, à qui appartient le résultat", 3, "J", "Mémo juridique", false, false, null]
  ]},
  { id: "P5", name: "Les super-pouvoirs", short: "Fonctions", color: "ambre", modules: [
    ["m-recherche", "Recherche approfondie", "cadrer une recherche et défendre ses chiffres", 2, "E", "Relecture en trois passes", false, true, null],
    ["m-canvas", "Canvas et artefacts", "coécrire un document, générer une mini-appli", 2, "E", "Prompt « fais-moi un outil »", false, false, null],
    ["m-dicte", "Dicte, ne tape plus", "dicter, converser, transcrire", 1, "E", "Routine « vocal → mail »", false, false, null],
    ["m-photo", "Photo → tableau", "tableau blanc, ticket, schéma", 1, "E", "Prompt d'extraction", true, false, null],
    ["m-images", "Images sur mesure", "générer, retoucher, rester cohérent", 2, "E", "Gabarit de prompt image", false, false, null],
    ["m-video", "Vidéo : possible ou pas ?", "ce qui marche vraiment", 2, "D", "Grille d'usages et de risques", false, false, null],
    ["m-tableur", "Ton tableur parle", "analyser un export de données", 2, "E", "Prompt d'analyse et contrôle", true, false, null],
    ["m-connect", "Branche tes outils", "connecteurs mail, Drive, agenda : gain et risque", 2, "D", "Checklist d'activation", false, false, null]
  ]},
  { id: "P6", name: "Agents : déléguer", short: "Agents", color: "indigo", modules: [
    ["m-agent", "Chatbot ou agent ?", "la boucle planifier, agir, observer", 1, "D", "Schéma de la boucle", true, false, null],
    ["m-clique", "L'agent qui clique", "ce qu'on confie au mode agent avec navigateur", 2, "E", "Brief de tâche web", false, false, null],
    ["m-bureau", "L'agent de bureau", "les agents qui travaillent sur tes dossiers", 2, "D", "Brief « dossier »", false, false, null],
    ["m-mcp", "MCP : brancher un agent à tes outils", "ce qu'il relie, et ce qu'il ne garantit pas", 2, "D", "Fiche « quel MCP pour quoi »", true, false, null],
    ["m-skills", "Skills : la fiche procédure", "ce qu'est une skill et quand elle se déclenche", 2, "J", "Dossier rapport-hebdo", true, true, null],
    ["m-sousagents", "Sous-agents : ton équipe", "découper, briefer, paralléliser", 3, "J", "Gabarit de brief de sous-agent", true, true, null],
    ["m-chantier", "Chef de chantier", "placer les contrôles humains dans la chaîne", 2, "J", "Carte des points de contrôle", true, false, null],
    ["m-stop", "Permissions et bouton stop", "droits, journal, reprise en main", 3, "J", "Charte de délégation", true, false, null]
  ]},
  { id: "P7", name: "Construire ses outils", short: "Construire", color: "sauge", modules: [
    ["m-assistant", "Ton assistant maison", "créer un GPT, un Gem ou un projet partagé", 2, "E", "Fiche de conception", false, false, null],
    ["m-taskill", "Écris ta skill", "packager une procédure réutilisable", 3, "E", "Skill testée", true, false, null],
    ["m-planif", "Tâches planifiées", "faire tourner une demande chaque lundi", 2, "E", "Tâche « veille hebdo »", false, false, null],
    ["m-nocode", "Première automatisation no-code", "une IA dans Make, n8n, Zapier ou Power Automate", 3, "E", "Scénario testé", false, false, null],
    ["m-appli", "Une appli en 15 min", "créer une appli sans coder", 2, "E", "Mini-appli et checklist", false, false, null],
    ["m-code", "L'agent qui code", "Codex, Claude Code : ce qu'ils font, pour qui", 3, "D", "Brief de tâche de code", false, false, null],
    ["m-copie", "Teste sur une copie", "ne jamais lancer sur l'original", 3, "J", "Protocole de test", true, false, null]
  ]},
  { id: "P8", name: "Ton métier et ta veille", short: "Métier", color: "terre", modules: [
    ["m-3taches", "Tes 3 premières tâches", "où l'IA te fait gagner du temps", 1, "J", "Carte de ton métier", true, false, null],
    ["m-mails", "Mails dans ton ton", "répondre vite sans sonner robot", 1, "E", "Gabarit de mail", true, false, null],
    ["m-reunion", "Réunion → compte rendu fiable", "de la transcription au compte rendu vérifié", 2, "J", "Chaîne compte rendu", true, false, null],
    ["m-pdf", "PDF → tableau", "extraire, puis contrôler", 2, "J", "Prompt et formule de contrôle", true, false, null],
    ["m-apprendre", "Apprendre sans tricher", "l'IA comme prof, pas comme béquille", 2, "E", "Prompt « socratique »", true, false, null],
    ["m-packs", "Packs métier", "les 5 usages phares de ton métier", 2, "E", "Kit métier", false, false, null],
    ["m-annonce", "Décode l'annonce", "fait, promesse ou marketing", 2, "J", "Grille de lecture", true, false, null],
    ["m-banc", "Ton banc d'essai", "tester un nouvel outil en 10 min", 2, "Cp", "Tes 5 demandes-tests", true, false, null],
    ["m-veille", "Ta veille en 10 min par semaine", "suivre l'IA sans y passer ta vie", 1, "E", "Sources et tâche planifiée", false, false, null]
  ]}
];

/* Catalogue unique des missions jouables (back, tenu par Claude).
   Lu par l'atelier (engine.js) et par l'inscription (onboarding/app.js).
   mission : mission intégrée à l'atelier ; href : page autonome (chemin relatif à atelier/ ou onboarding/). */
window.EMILE_JOUABLES = {
  "m-chasse":     { mission: "cr-fiable", title: "Écrire un compte rendu avec l'IA", stamp: "Premier compte rendu fiable",
                    promise: "Fais rédiger ton compte rendu par l'IA en 30 secondes, puis vérifie chaque engagement avant l'envoi." },
  "m-devin":      { href: "../missions/devin.html", key: "emile-tampon:Devin démasqué", stamp: "Devin démasqué",
                    title: "Fiche prospect : le sûr et le deviné", promise: "Prépare une fiche fournisseur où le deviné ne passe plus pour du sûr." },
  "m-rapide":     { href: "../missions/rapide-reflechi.html", key: "emile-tampon:Bon tempo", stamp: "Bon tempo",
                    title: "Rapide ou réfléchi ?", promise: "Choisis le bon mode pour chaque tâche, puis vérifie." },
  "m-assemble":   { href: "../missions/assemble.html", key: "emile-tampon:Demande carrée", stamp: "Demande carrée",
                    title: "Assemble ta demande", promise: "Assemble une demande qui n'invente rien." },
  "m-collable":   { href: "../missions/caviarde.html", key: "emile-tampon:Feutre noir", stamp: "Feutre noir",
                    title: "Collable ? Caviarde !", promise: "Trie les données et caviarde ce qui doit l'être." },
  "m-recherche":  { href: "../missions/recherche.html", key: "emile-tampon:Tête chercheuse", stamp: "Tête chercheuse",
                    title: "Recherche approfondie", promise: "Cadre une recherche et défends tes chiffres." },
  "m-skills":     { href: "../missions/skills.html", key: "emile-tampon:Procédure prête", previous: ["emile.missions.skills.best", 15],
                    stamp: "Procédure prête", title: "Skills : la fiche procédure", promise: "Teste une procédure sur trois demandes." },
  "m-sousagents": { href: "../missions/sous-agents.html", key: "emile-tampon:Dossier comparable", previous: ["emile.missions.sous-agents.best", 12],
                    stamp: "Dossier comparable", title: "Sous-agents : ton équipe", promise: "Répartis deux lots et contrôle les montants." },
  "m-reformule": {"href": "../missions/reformule-v2.html", "key": "emile-tampon:Plume fidèle", "stamp": "Plume fidèle", "title": "Organiser la livraison", "promise": "Fais rédiger deux mails à partir d’un seul échange."},
  "m-fil": {"href": "../missions/fil.html", "key": "emile-tampon:Fil démêlé", "stamp": "Fil démêlé", "title": "Résume ce fil de 30 mails", "promise": "Distingue les décisions des propositions et retrouve qui attend quoi."},
  "m-mes-mots": {"href": "../missions/mes-mots.html", "key": "emile-tampon:Bien compris", "stamp": "Bien compris", "title": "Demande avec tes mots, fautes comprises", "promise": "Écris comme tu parles et contrôle ce que l’IA a compris."},
  "m-ton-metier": {"href": "../missions/ton-metier.html", "key": "emile-tampon:Dernier mot", "stamp": "Dernier mot", "title": "Ce que toi seul peux décider", "promise": "Repère ce que le brouillon décide à ta place."},
  "m-sans-ia": {"href": "../missions/sans-ia.html", "key": "emile-tampon:Bon aiguillage", "stamp": "Bon aiguillage", "title": "Quand ne pas utiliser l'IA", "promise": "Trie les tâches d’un dossier avant d’ouvrir ton assistant."},
  "m-rapprochement": {"href": "../missions/rapprochement.html", "key": "emile-tampon:Pointage net", "stamp": "Pointage net", "title": "Deux listes de règlements, les écarts", "promise": "Retrouve deux écarts cachés derrière des totaux identiques."},
  "m-formule": {"href": "../missions/formule-v2.html", "key": "emile-tampon:Formule éprouvée", "stamp": "Formule éprouvée", "title": "Une formule pour cinq articles", "promise": "Fais écrire une formule à l’Assistant, recopie-la sur les cinq articles et teste-la."},
  "m-fauxdirigeant": {"href": "../missions/fauxdirigeant.html", "key": "emile-tampon:Contre-appel", "stamp": "Contre-appel", "title": "L'appel du faux dirigeant", "promise": "Raccroche et vérifie la demande par un numéro que tu connais déjà."},
  "m-synthese": {"href": "../missions/synthese-v2.html", "key": "emile-tampon:Pages à l’appui", "stamp": "Pages à l’appui", "title": "Quatre extraits pour comparer deux options", "promise": "Fais transformer quatre extraits par l’Assistant en deux options avec leurs sources."},
  "m-feedback": {"href": "../missions/feedback.html", "key": "emile-tampon:Parole juste", "stamp": "Parole juste", "title": "Un feedback difficile, bien formulé", "promise": "Pars d’un fait, explique son impact et formule une attente sans juger la personne."}
};

/* Révisions à J2 : un cas inédit de 30 secondes sur le geste central de chaque mission. */
window.EMILE_REVISIONS = {
  "m-chasse": { question: "Ton compte rendu dit « Livraison confirmée lundi ». Tes notes disent « Livraison : Paul vérifie avec le transporteur ». Tu fais quoi ?",
    choices: ["Je garde : lundi, c'est probable.", "J'écris « Livraison : date à confirmer, Paul vérifie avec le transporteur ».", "Je supprime la ligne."], answer: 1,
    explain: "« Lundi » n'est nulle part dans tes notes : même suivi de « à confirmer », il reste inventé. On garde ce qui est écrit, et on dit qui vérifie.",
    variantes: [
      { question: "Tes notes indiquent « Deux ateliers prévus, un troisième à chiffrer ». Que mets-tu dans le bilan ?",
        choices: ["Trois ateliers sont prévus.", "Deux ateliers sont prévus, le troisième est offert.", "Deux ateliers sont prévus. Le troisième reste à chiffrer."], answer: 2,
        explain: "Chiffrer une option ne vaut pas accord. Garde la prochaine action." },
      { question: "Le musée ouvrira la salle si le contrôle est favorable. La note interne parle aussi de tensions dans l’équipe. Que publies-tu ?",
        choices: ["Ouverture sous réserve d’un contrôle favorable.", "Ouverture confirmée après le contrôle.", "Ouverture incertaine en raison de tensions internes."], answer: 0,
        explain: "Cette formule garde la condition et laisse les échanges internes hors de l’annonce." }
    ],
    reserve: [
      { question: "Au conseil, deux sites sont proposés. Le bureau doit les visiter avant le vote. Que notes-tu ?",
        choices: ["Le bureau choisira le site pendant la visite.", "Deux sites à visiter par le bureau avant le vote.", "Le conseil a retenu les deux sites."], answer: 1,
        explain: "Le bureau prépare le vote. Aucun choix n’est encore arrêté." }
    ]
  },
  "m-devin": { question: "L'IA te donne, sans source, le numéro SIRET d'un fournisseur. Le format est parfait.",
    choices: ["Je le redemande : si elle redonne le même, c'est bon.", "Je le recopie, le format est le bon.", "Je le vérifie dans l'annuaire officiel avant de l'utiliser."], answer: 2,
    explain: "Un format plausible ne prouve rien, et une erreur peut se répéter à l'identique. Sans source, on vérifie.",
    variantes: [
      { question: "L’IA propose une citation pour ton exposition, sans page ni extrait. Que fais-tu avant de l’afficher ?",
        choices: ["Je retrouve les mots dans l’ouvrage.", "Je demande à l’IA de préciser le numéro de page.", "Je vérifie que le style ressemble à celui du livre."], answer: 0,
        explain: "Une phrase peut sonner juste et être inventée. Le texte original permet de vérifier les mots." },
      { question: "Une case est illisible sur un bon de commande. Deux lectures par IA donnent « 80 lots ». Que saisis-tu en attendant le duplicata ?",
        choices: ["80 lots, puisque les lectures concordent.", "80 lots avec la mention « deux lectures ».", "Quantité à vérifier."], answer: 2,
        explain: "Les deux lectures peuvent reproduire la même erreur. Attends une pièce lisible pour saisir le nombre." }
    ],
    reserve: [
      { question: "L’IA donne une référence de tissu absente de ta fiche. Où la vérifies-tu avant commande ?",
        choices: ["Dans une nouvelle réponse du même outil.", "Dans le catalogue du fabricant.", "Dans une liste de références au format voisin."], answer: 1,
        explain: "Une référence peut respecter le format sans correspondre au tissu. Consulte la fiche du fabricant." }
    ]
  },
  "m-rapide": { question: "Tu dois reformuler un mail de deux lignes, puis caler un planning de 12 personnes avec des temps de repos.",
    choices: ["Rapide pour le mail, réfléchi pour le planning, puis je contrôle les repos.", "Rapide pour les deux, ça ira plus vite.", "Réfléchi pour les deux, et j'envoie sans contrôler."], answer: 0,
    explain: "Le mode réfléchi aide à croiser des contraintes. Il ne dispense pas de contrôler les horaires et les effectifs.",
    variantes: [
      { question: "Tu raccourcis un titre, puis tu répartis des colis selon leur poids et la capacité des fourgons. Quels modes choisis-tu ?",
        choices: ["Rapide pour les deux, puis je compte les colis.", "Rapide puis réfléchi, et je contrôle chaque charge.", "Réfléchi puis rapide, et je vérifie le poids total."], answer: 1,
        explain: "Répartir les colis oblige à croiser plusieurs contraintes. Chaque fourgon doit respecter sa limite." },
      { question: "Deux demandes tiennent en une ligne. L’une trie des titres par ordre alphabétique, l’autre ordonne des travaux avec des délais de séchage. Comment t’y prends-tu ?",
        choices: ["Rapide pour les deux, je contrôle la durée totale.", "Réfléchi pour le tri, rapide pour les travaux.", "Rapide pour le tri, réfléchi pour les travaux. Je vérifie les délais entre étapes."], answer: 2,
        explain: "Même une consigne courte peut cacher des contraintes liées. Vérifie que chaque étape commence après le séchage requis." }
    ],
    reserve: [
      { question: "Tu corriges une légende puis tu composes des menus avec stocks limités et budget par repas. Quel plan choisis-tu ?",
        choices: ["Rapide puis réfléchi, avec contrôle des stocks et des coûts.", "Rapide pour les deux, avec contrôle du budget global.", "Réfléchi puis rapide, avec relecture des noms des plats."], answer: 0,
        explain: "La correction est simple. Pour les menus, il faut suivre à la fois les quantités restantes et le coût de chaque repas." }
    ]
  },
  "m-assemble": { question: "Ta demande : « Écris un mail pour annoncer nos horaires d'été. » Qu'est-ce qui manque d'abord ?",
    choices: ["Le ton : « chaleureux et pro ».", "Le contexte : les horaires et les dates exacts.", "La longueur : « 5 lignes »."], answer: 1,
    explain: "Sans les horaires, l'IA en propose de plausibles. Le contexte d'abord, puis le garde-fou « si une info manque, écris à confirmer ».",
    variantes: [
      { question: "Tu demandes une affiche pour une collecte de jouets. Quel ajout permet aux familles de savoir où et quand venir ?",
        choices: ["Un titre lisible de loin et un ton accueillant.", "Une affiche en trois lignes avec un encadré pratique.", "Le lieu et les créneaux confirmés."], answer: 2,
        explain: "Fournis les faits utiles aux familles avant de préciser la présentation." },
      { question: "Tu veux transformer un relevé de pannes en tableau de suivi. Des responsables manquent. Quelle consigne ajoutes-tu ?",
        choices: ["Une ligne par panne. Déduis le responsable du type de panne et de l’équipe présente.", "Une ligne par panne. Si aucun responsable n’est cité, écris « à désigner ».", "Une ligne par responsable. Regroupe les pannes qui lui sont déjà attribuées."], answer: 1,
        explain: "Tu fixes le format et la façon de traiter les trous. Chaque panne reste visible sans attribution inventée." }
    ],
    reserve: [
      { question: "Tu prépares un message sur une déviation. Le trajet est validé, la fin des travaux reste inconnue. Que fournis-tu à l’IA ?",
        choices: ["Le trajet et la consigne « fin à confirmer ».", "Le trajet et la durée habituelle de travaux similaires.", "Le trajet et un exemple d’annonce avec une date de fin."], answer: 0,
        explain: "Donne le trajet exact et précise comment signaler la date manquante." }
    ]
  },
  "m-collable": { question: "Tu veux faire résumer un mail RH : « Mme Diallo, en arrêt jusqu'au 12, demande un poste adapté. »",
    choices: ["Je retire juste le nom.", "Je le colle tel quel, c'est interne.", "J'enlève le nom et l'arrêt, ou je passe par l'outil autorisé par ma boîte."], answer: 2,
    explain: "Un arrêt de travail est une donnée de santé. Sans le nom, d'autres détails peuvent encore identifier la personne.",
    variantes: [
      { question: "Tu veux reformuler une réponse dans un outil public. Le ticket contient une adresse et un numéro de commande inutiles. Que colles-tu ?",
        choices: ["La réponse seule, sans ces deux détails.", "Le ticket sans l’adresse, avec le numéro de commande.", "Le ticket avec les initiales du client et son adresse."], answer: 0,
        explain: "Le numéro peut aussi permettre de retrouver le client. Limite le texte à la réponse utile." },
      { question: "Tu veux travailler le ton d’un témoignage dans un outil public. Même sans nom, le métier rare et le village désignent une seule personne. Que fais-tu ?",
        choices: ["Je remplace le nom par des initiales et garde le récit.", "Je recrée la scène avec des détails fictifs.", "Je retire le village et conserve le métier et le lieu de travail."], answer: 1,
        explain: "Plusieurs indices réunis peuvent identifier quelqu’un. Un exemple fictif suffit pour travailler le ton." }
    ],
    reserve: [
      { question: "Ton association interdit de copier les dossiers des adhérents dans un outil externe. Tu veux tester un modèle de résumé. Quel support utilises-tu ?",
        choices: ["Un dossier réel dont j’ai retiré les noms.", "Un extrait réel sans les coordonnées.", "Un dossier entièrement inventé."], answer: 2,
        explain: "La règle couvre les dossiers eux-mêmes. Un exemple inventé permet de tester le format." }
    ]
  },
  "m-recherche": { question: "Le rapport annonce « 62 % des PME utilisent l'IA », avec un lien.",
    choices: ["J'ouvre la source et je vérifie le chiffre, la date et le périmètre.", "Le lien est là, je le cite.", "Je l'arrondis à « plus de la moitié »."], answer: 0,
    explain: "Un lien ne prouve ni que la page existe, ni qu'elle dit ce chiffre, ni sur quel périmètre.",
    variantes: [
      { question: "Une synthèse dit « un visiteur sur deux vient à vélo ». L’enquête citée porte sur les salariés du musée. Que fais-tu ?",
        choices: ["Je garde le chiffre avec le lien vers l’enquête.", "J’écarte ce chiffre pour les visiteurs.", "Je remplace « un sur deux » par « environ la moitié »."], answer: 1,
        explain: "L’enquête concerne les salariés. Arrondir le chiffre ne change pas le groupe étudié." },
      { question: "Tu cherches la part des foyers équipés d’un vélo. La source compte 60 vélos pour 100 foyers. Que peux-tu conclure ?",
        choices: ["La part des foyers équipés reste inconnue.", "60 % des foyers ont un vélo.", "40 % des foyers n’ont aucun vélo."], answer: 0,
        explain: "Un foyer peut posséder plusieurs vélos. Il faut compter les foyers ayant au moins un vélo." }
    ],
    reserve: [
      { question: "Tu compares la fréquentation annuelle de deux salles. Le lien de la seconde donne les entrées du seul été. Que fais-tu ?",
        choices: ["Je multiplie les entrées d’été par quatre.", "Je compare les deux chiffres en précisant les périodes.", "Je cherche le total annuel de la seconde salle."], answer: 2,
        explain: "La fréquentation peut varier selon la saison. Cherche une période commune avant de comparer." }
    ]
  },
  "m-skills": { question: "Ta skill « rapport hebdo » se lance dès qu'on demande de résumer n'importe quel mail.",
    choices: ["J'allonge les instructions.", "Je resserre la description : quand elle sert, et un cas où elle ne sert pas.", "Je supprime la skill."], answer: 1,
    explain: "C'est la description qui guide le déclenchement. Elle aide l'outil à choisir, sans garantie : on reteste après.",
    variantes: [
      { question: "Ta fiche « invitation » se lance aussi pour les refus d’invitation. Quelle description choisis-tu ?",
        choices: ["Traiter les messages qui parlent d’une invitation.", "Écrire un message bref et chaleureux pour les invités.", "Inviter à un événement, sauf pour répondre à une invitation."], answer: 2,
        explain: "La description précise quand lancer la fiche et quand l’écarter. Reteste les deux demandes." },
      { question: "Ta fiche doit classer les retours de produits. Elle ignore « je renvoie cet article » et se lance pour « retour sur la formation ». Que modifies-tu ?",
        choices: ["La description, en incluant les renvois d’articles et en excluant les avis.", "Le modèle de réponse, en ajoutant une colonne pour les raisons du retour.", "La description, en demandant de traiter chaque message contenant « retour »."], answer: 0,
        explain: "Décris l’intention avec des exemples qui distinguent les deux sens. Reteste ensuite les deux formulations." }
    ],
    reserve: [
      { question: "Tu as modifié la description de ta fiche « créer un devis ». Comment testes-tu si elle se lance au bon moment ?",
        choices: ["Je crée trois devis avec des montants différents.", "Je demande de créer un devis, puis d’en traduire un sans le modifier.", "Je vérifie le calcul et la présentation du premier devis."], answer: 1,
        explain: "Le premier cas doit lancer la fiche et le second doit la laisser inactive. Vérifie les deux comportements." }
    ]
  },
  "m-sousagents": { question: "Deux sous-agents te rendent des devis : l'un en HT, l'autre en TTC.",
    choices: ["Je garde le moins cher.", "Je compare tels quels.", "J'ajoute « montants HT » au brief commun et je relance la fiche concernée."], answer: 2,
    explain: "Une règle commune dans le brief rend les fiches comparables. Puis on retrouve le montant dans le devis avant de valider.",
    variantes: [
      { question: "Deux sous-agents comparent des salles pour un dîner. L’un donne la capacité debout, l’autre assise. Quelle règle leur donnes-tu ?",
        choices: ["Capacité maximale indiquée dans chaque brochure.", "Places assises pour dîner, avec la page source.", "Nombre de personnes, avec le nom de la salle et sa surface."], answer: 1,
        explain: "La configuration change la capacité. Vérifie le nombre de places pour dîner sur la page citée." },
      { question: "Deux sous-agents comptent les incidents par site. Un site a plusieurs tickets pour une même panne. Quelle consigne commune permet de comparer les pannes ?",
        choices: ["Comptez chaque ticket et indiquez son heure d’ouverture.", "Comptez un incident par jour et par site, même si plusieurs pannes surviennent.", "Comptez chaque panne une fois et listez les tickets associés."], answer: 2,
        explain: "Plusieurs tickets peuvent signaler une seule panne. Les références permettent de contrôler les regroupements." }
    ],
    reserve: [
      { question: "Deux sous-agents comparent les heures de cours de deux formations. Une fiche inclut les pauses, l’autre les exclut. Que mets-tu dans le brief commun ?",
        choices: ["Les heures de cours hors pauses, avec la page du programme.", "La durée totale de présence, pauses comprises si elles sont indiquées.", "Le nombre de jours et les horaires d’accueil de chaque formation."], answer: 0,
        explain: "Une même règle de calcul rend les durées comparables. Vérifie les heures sur le programme." }
    ]
  },
  "m-reformule": {"question": "Ton brouillon dit « si le devis passe ». La version courte dit « on démarre ». Que rétablis-tu ?", "choices": ["La formule de politesse.", "La condition sur le devis.", "Le détail des échanges."], "answer": 1, "explain": "Sans la condition, le démarrage paraît acquis.", "variantes": [{"question": "Tu écris « Salut » à ton équipe. Le résumé commence par « Madame, Monsieur ». Quelle relance préserve ta voix ?", "choices": ["Garde ma salutation et mon ton.", "Sois plus professionnel.", "Ajoute une introduction."], "answer": 0, "explain": "Ta salutation donne un exemple précis du ton à conserver."}, {"question": "Tu veux une réponse sur le plan. Quelle coupe garde le mail utile ?", "choices": ["Enlever la question.", "Enlever le nom du document.", "Enlever « je me permets de revenir vers toi »."], "answer": 2, "explain": "La formule d’approche peut partir. La question et le document guident la réponse."}]},
  "m-fil": {"question": "« Je propose mardi. » Personne ne répond. Où ranges-tu la date ?", "choices": ["Confirmée.", "Annulée.", "En attente."], "answer": 2, "explain": "Aucun message ne confirme le créneau.", "variantes": [{"question": "« Je vous enverrai le plan. » Que sait-on ?", "choices": ["Le destinataire attend le plan.", "Le plan est reçu.", "Le plan est validé."], "answer": 0, "explain": "Le futur annonce une action. Il manque la preuve de l’envoi."}, {"question": "La cliente écrit « J’attends votre devis ». Quelle synthèse aide à agir ?", "choices": ["Le devis est évoqué.", "La cliente attend notre devis.", "La cliente doit envoyer un devis."], "answer": 1, "explain": "« Votre » désigne notre équipe. C’est à nous de donner suite."}]},
  "m-mes-mots": {"question": "Ta demande est pleine d’abréviations. Comment vérifier que l’IA suit ?", "choices": ["Faire corriger chaque faute.", "Lui faire redire la tâche avant d’agir.", "Lui demander une réponse longue."], "answer": 1, "explain": "La reformulation permet de comparer l’intention comprise à la tienne.", "variantes": [{"question": "Tu écris « ptit sms ». L’IA propose un mail. Que précises-tu ?", "choices": ["Un SMS court, puis redis-moi la consigne.", "Corrige mon orthographe.", "Ajoute un objet au mail."], "answer": 0, "explain": "La faute importe peu ici. Le support a changé."}, {"question": "Tu veux sonder l’équipe. L’IA reformule « annoncer la décision ». Que réponds-tu ?", "choices": ["Rédige en plus court.", "Ajoute une salutation.", "Demande leur avis, rien n’est décidé. Reformule avant de rédiger."], "answer": 2, "explain": "Consulter et annoncer n’engagent pas l’équipe de la même façon."}]},
  "m-ton-metier": {"question": "Le brouillon garantit une livraison demain. Le créneau reste ouvert. Que fais-tu ?", "choices": ["Je signe.", "Je retire la garantie et vérifie le créneau.", "Je remplace demain par vendredi."], "answer": 1, "explain": "Changer la date crée une autre promesse. Seul un créneau confirmé permet de s’engager.", "variantes": [{"question": "Une cliente demande un appel. Le brouillon clôt le dossier par mail. Que gardes-tu ?", "choices": ["Les excuses, puis j’organise l’appel.", "La clôture automatique.", "Le mail sans lire la demande."], "answer": 0, "explain": "Tu connais le souhait de la cliente. À toi d’adapter la suite de l’échange."}, {"question": "Le résumé attribue une panne à un fournisseur. Le dossier mentionne seulement la panne. Que signes-tu ?", "choices": ["L’accusation.", "La même accusation au conditionnel.", "Le constat, en laissant la cause à vérifier."], "answer": 2, "explain": "Une hypothèse plausible ne suffit pas pour attribuer la responsabilité."}]},
  "m-sans-ia": {"question": "Tu dois totaliser des frais puis traiter une exception au plafond. Comment répartis-tu le travail ?", "choices": ["Je demande les deux à l’IA.", "Je laisse la formule autoriser l’exception.", "Je calcule au tableur et saisis la personne habilitée."], "answer": 2, "explain": "La formule donne le montant. Une personne habilitée engage le budget.", "variantes": [{"question": "Le classement des pièces suit une grille interne obligatoire. Que fais-tu ?", "choices": ["J’applique la grille en vigueur.", "Je demande un classement vraisemblable.", "Je reprends un ancien dossier au hasard."], "answer": 0, "explain": "Chaque code a déjà une destination fixée par la procédure."}, {"question": "Tu dois citer l’heure exacte de fermeture des inscriptions à un salon. Où vérifies-tu ?", "choices": ["Dans un résumé sans lien.", "Sur la page officielle de l’édition concernée.", "Dans une ancienne invitation."], "answer": 1, "explain": "Le programme officiel permet de vérifier l’édition, le jour et l’heure."}]},
  "m-rapprochement": {"question": "Cas fictif. Deux factures A et B de 50 € chacune. Le relevé indique deux fois A à 50 €. Un règlement attendu par facture. Que signales-tu ?", "choices": ["Tout concorde.", "B manque et A est à vérifier deux fois.", "Je supprime la seconde ligne A."], "answer": 1, "explain": "Le total concorde. B est absent et la répétition de A demande une vérification des pièces.", "variantes": [{"question": "Cas fictif. Une seule facture X de 60 €, une seule ligne X de 40 €. Que contrôles-tu ?", "choices": ["Je classe X comme soldée.", "Je supprime la ligne.", "Je vérifie l’écart de 20 € sur les pièces."], "answer": 2, "explain": "Une référence commune ne garantit pas que le montant attendu est couvert."}, {"question": "Le total du relevé égale celui des factures. Quel contrôle reste utile ?", "choices": ["Recompter par référence dans les deux sens et comparer les montants.", "Comparer seulement le nombre total de lignes.", "Faire reformuler la conclusion."], "answer": 0, "explain": "Un doublon et un manquant de même montant peuvent se compenser."}]},
  "m-formule": {"question": "Tu veux une alerte sous 10. Que donner à l’assistant pour préciser le seuil ?", "choices": ["Le nom du fichier.", "Trois exemples avec le résultat attendu à 6, 10 et 14.", "La couleur des cellules."], "answer": 1, "explain": "Le résultat attendu à 10 distingue « sous 10 » de « 10 ou moins ».", "variantes": [{"question": "La formule marche sur trois stocks numériques. Quel test manque si le stock peut être inconnu ?", "choices": ["Une case vide et une case avec du texte.", "Trois autres stocks positifs.", "Une autre police."], "answer": 0, "explain": "Une case vide peut déclencher une commande comme si le stock était nul."}, {"question": "Une cellule vide donne « Commander ». Que fais-tu avant de recopier la formule ?", "choices": ["Je remplace les vides par zéro.", "Je masque les lignes vides.", "Je précise le résultat voulu sans nombre et je refais tous les tests."], "answer": 2, "explain": "Un stock inconnu diffère d’un stock nul. Retester les exemples vérifie aussi que la correction conserve les bons résultats."}]},
  "m-fauxdirigeant": {"question": "La direction exige un virement secret en visio. Quel premier geste te protège ?", "choices": ["Faire un petit virement d’essai.", "Rester en ligne pour observer le visage.", "Suspendre le paiement et raccrocher."], "answer": 2, "explain": "La voix et le visage peuvent être imités. Raccrocher te laisse vérifier la demande.", "variantes": [{"question": "Quel numéro utilises-tu pour le contre-appel ?", "choices": ["Celui de l’annuaire interne.", "Celui dicté en fin d’appel.", "Celui du dernier appel reçu."], "answer": 0, "explain": "L’annuaire te donne un contact indépendant de la personne qui vient d’appeler."}, {"question": "La direction dément la demande. Quelle suite donner ?", "choices": ["Garder le secret demandé.", "Bloquer le virement, prévenir la comptabilité et la sécurité et maintenir la double validation.", "Attendre une seconde tentative."], "answer": 1, "explain": "L’alerte protège aussi les collègues. Deux personnes habilitées doivent valider tout paiement."}]},
  "m-synthese": {"question": "La note dit « livraison comprise (p. 8) ». Que vérifies-tu ?", "choices": ["La longueur de la note.", "La clause de livraison page 8.", "La présence du logo."], "answer": 1, "explain": "Le numéro indique où relire la clause. Il ne garantit pas le sens de la phrase.", "variantes": [{"question": "Le devis exige un acompte. La synthèse oublie cette condition. Que rétablis-tu ?", "choices": ["L’acompte et la page qui le précise.", "Le titre complet du devis.", "Une estimation de la date de livraison."], "answer": 0, "explain": "L’acompte change la somme à prévoir dès la commande."}, {"question": "Tes extraits ne disent rien sur la garantie. Que mets-tu dans « Ce qui manque » ?", "choices": ["Garantie standard.", "Aucune garantie.", "Garantie à vérifier dans le dossier complet."], "answer": 2, "explain": "Le silence des extraits ne permet pas de conclure pour tout le dossier."}]},
  "m-feedback": {"question": "Quel fait peux-tu reprendre à partir d’un bon sans prix ?", "choices": ["Tu manques de rigueur.", "Tu as voulu aller trop vite.", "Le prix manque sur ce bon."], "answer": 2, "explain": "Le bon permet de constater l’absence du prix. Il ne révèle aucune intention.", "variantes": [{"question": "L’IA ajoute « toute l’équipe a attendu ». Tu sais seulement que tu as dû rappeler. Que gardes-tu ?", "choices": ["J’ai dû rappeler.", "Tout le monde a perdu du temps.", "Tu as bloqué le service."], "answer": 0, "explain": "Ton appel est vérifiable. L’effet sur le reste de l’équipe est inventé."}, {"question": "Le message est exact mais te paraît froid pour un sujet délicat. Que fais-tu ?", "choices": ["Je l’envoie tel quel.", "Je le reformule avec mes mots et j’en parle en privé.", "J’ajoute un reproche pour être clair."], "answer": 1, "explain": "Tu connais la relation. De vive voix, tu peux aussi écouter la réponse."}]}
};

/* Ordre de recommandation des missions jouables, par niveau (0 Découverte, 1 Pratique, 2 Autonome).
   Le premier élément de chaque liste est aussi la mission proposée à la fin de l'onboarding. */
window.EMILE_ORDRE = [
  /* Programme v4 : la pratique d'abord. La mission sur le « mot suivant » (m-devin) passe en dernier. */
  ["m-chasse", "m-assemble", "m-collable", "m-rapide", "m-sousagents", "m-recherche", "m-devin", "m-skills"],
  ["m-assemble", "m-collable", "m-chasse", "m-recherche", "m-rapide", "m-sousagents", "m-devin", "m-skills"],
  ["m-skills", "m-sousagents", "m-recherche", "m-collable", "m-rapide", "m-assemble", "m-chasse", "m-devin"]
];

function readPlacement() {
  try {
    const value = JSON.parse(sessionStorage.getItem("emile.onboarding.placement") || localStorage.getItem("emile.onboarding.placement"));
    if (value && Array.isArray(value.modules)) return value;
  } catch {
    // Le bureau reste consultable si le stockage du navigateur est indisponible.
  }
  return null;
}

// Le bureau choisit une fois pour tous ses liens. Une démonstration ne
// modifie pas le groupe du testeur, même si le stockage est indisponible.
const variantesCourrier = {
  logiciel: {...window.EMILE_JOUABLES["m-reformule"]},
  fiche: {
    href: "../missions/reformule-fiche.html",
    title: "Préparer la réponse",
    promise: "Compare deux formulations avant de prévenir ton équipe."
  }
};

window.choisirVarianteMail = function (forcee) {
  const cle = "emile.variante.mail";
  const valide = v => v === "fiche" || v === "logiciel";
  let variante = valide(forcee) ? forcee : new URLSearchParams(window.location.search).get("variante");
  if (!valide(variante)) {
    try { variante = window.localStorage.getItem(cle); } catch {}
    if (!valide(variante)) {
      variante = Math.random() < 0.5 ? "fiche" : "logiciel";
      try { window.localStorage.setItem(cle, variante); } catch {}
    }
  }
  Object.assign(window.EMILE_JOUABLES["m-reformule"], variantesCourrier[variante]);
  return variante;
};

// Mesurer la page effectivement ouverte, y compris par lien direct.
// Le moteur est chargé après le programme sur les deux pages.
if (/\/reformule-(fiche|v2)\.html$/.test(window.location?.pathname)) {
  window.addEventListener("DOMContentLoaded", () => {
    const variante = window.location.pathname.endsWith("-fiche.html") ? "fiche" : "logiciel";
    window.KenloEngine.track("variante_mail", {variante});
  }, {once: true});
}
