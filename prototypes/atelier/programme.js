/* Programme v3 (back, tenu par Claude). Source : docs/programme-v3.md
   Module : [id, titre, "Tu sauras…", niveau 1-3, activité, outil emporté, durable?, bêta?, missionId|null] */
window.KENLO_PROGRAMME = [
  { id: "P1", name: "Comment ça marche", short: "Comprendre", color: "sauge", modules: [
    ["m-devin", "Le devin du mot suivant", "pourquoi l'IA produit du plausible, pas du vrai", 1, "J", "Carte « plausible ≠ vrai »", true, true, null],
    ["m-voit", "Ce qu'elle voit vraiment", "ce qui entre dans sa fenêtre de contexte", 1, "J", "Liste « ce que je dois lui donner »", true, false, null],
    ["m-aplomb", "L'aplomb du menteur", "pourquoi elle invente, et quand", 1, "J", "Réflexe des 3 signaux", true, false, null],
    ["m-savoir", "Elle peut savoir ?", "distinguer date de coupure, web et fichier joint", 1, "J", "Arbre « peut-elle savoir ? »", true, false, null],
    ["m-3rep", "Même question, 3 réponses", "exploiter la variabilité", 2, "D", "Astuce « 3 versions »", true, false, null],
    ["m-rapide", "Rapide ou réfléchi ?", "choisir entre modèle rapide et modèle de raisonnement", 2, "Cp", "Grille en 3 questions", false, true, null],
    ["m-multi", "Elle voit, entend, parle", "ce que change le multimodal", 1, "D", "Liste « quoi lui montrer »", true, false, null],
    ["m-ouvert", "Ouvert, fermé, européen", "open source, open weights, souverain", 2, "Cp", "Fiche des familles de modèles", false, false, null]
  ]},
  { id: "P2", name: "Choisir et régler son outil", short: "Outils", color: "ardoise", modules: [
    ["m-carte", "La carte des assistants", "qui fait quoi : ChatGPT, Claude, Gemini, Le Chat, Copilot", 1, "Cp", "Tableau comparatif", false, false, null],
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
    ["m-chasse", "Chasse à l'invention", "classer chaque phrase : confirmé, contredit, absent", 1, "J", "Consigne de compte rendu fiable", true, true, "cr-fiable"],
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
    ["m-mcp", "MCP, la prise universelle", "comment un agent se branche à tout", 2, "D", "Fiche « quel MCP pour quoi »", true, false, null],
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
