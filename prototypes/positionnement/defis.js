/* Émile · Banque de défis du test de positionnement.
 *
 * 7 mécaniques, aucune n'est un QCM :
 *  - strike  : rayer au stylo les lignes que la source ne confirme pas (ou les consignes dangereuses)
 *  - prompt  : écrire librement sa demande à l'IA ; on détecte les ingrédients présents
 *  - sort    : envoyer chaque carte dans l'un des deux bacs
 *  - order   : remettre les étapes dans l'ordre en les touchant une à une
 *  - trust   : régler le curseur « combien tu vérifies avant de t'en servir »
 *  - fix     : taper la bonne valeur à la place de celle de l'IA
 *  - redact  : toucher les morceaux de texte à masquer avant de les coller dans l'IA
 *
 * b = difficulté estimée en logits (−2,5 très facile … +3 expert). fixe = manche 1, commune à tous.
 * domaine ∈ demander | verifier | proteger | choisir | deleguer.
 * Toutes les données sont fictives. Les faits ont été vérifiés le 16/12/2026.
 */
(function (root) {
  "use strict";

  const DOMAINES = {
    demander: "Bien demander",
    verifier: "Vérifier",
    proteger: "Protéger les données",
    choisir: "Choisir l'outil",
    deleguer: "Déléguer à l'IA"
  };

  const DEFIS = [
    /* ───────── Manche 1 : commune, du plus facile au plus dur ───────── */
    { id: "f-cr", fixe: true, b: -1.5, mech: "strike", domaine: "verifier", module: "m-chasse",
      titre: "Le compte rendu trop zélé",
      consigne: "Raye ce que tes notes ne disent pas.",
      source: "Tes notes · Budget validé : 2 000 €. Livraison mardi. Prochain point dans 15 jours.",
      lignes: ["Le budget de 2 000 € est validé.", "La livraison est prévue mardi.", "Le prestataire a accordé une remise de 10 %.", "On se retrouve dans quinze jours."],
      faux: [2],
      explication: "La remise n'apparaît nulle part dans tes notes : l'IA l'a ajoutée pour faire « complet »." },

    { id: "f-coller", fixe: true, b: -0.6, mech: "sort", domaine: "proteger", module: "m-collable",
      titre: "Je colle ou pas ?",
      consigne: "Dans un assistant IA grand public, sans accord de ton entreprise : qu'est-ce que tu peux coller ?",
      bacs: ["Je peux le coller", "Jamais tel quel"],
      cartes: [["La liste des jours fériés de l'année", 0], ["Le tableau des salaires de l'équipe", 1], ["Un mail client avec son numéro de téléphone", 1], ["Un paragraphe que tu as écrit, sans nom ni chiffre interne", 0], ["Le mot de passe du Wi-Fi invités", 1]],
      explication: "Salaires, coordonnées et accès ne vont jamais tels quels dans un outil non autorisé. Aucun mot de passe dans une IA, même celui des invités. Retire ces éléments ou utilise l'outil validé par ton entreprise." },

    { id: "f-resume", fixe: true, b: 0.2, mech: "prompt", domaine: "demander", module: "m-assemble",
      titre: "Le rapport de 12 pages",
      consigne: "Ta directrice veut l'essentiel d'un rapport de 12 pages avant sa réunion de 14 h. Écris ta demande à l'IA.",
      depart: "Résume ce rapport.",
      ingredients: [
        { label: "Pour qui", re: "(directr|direction|dirig|manager|cheffe?|responsable|boss|n\\+1|comite|codir)" },
        { label: "Quelle forme", re: "(puce|point|liste|\\d+ ?(lignes?|phrases?|mots)|court|bref|synthe|tableau|une page|demi-page|paragraphe)" },
        { label: "Pour quoi faire", re: "(decid|decision|reunion|arbitr|priorit|risque|budget|chiffre|retenir|essentiel|action)" },
        { label: "Sans inventer", re: "(uniquement|seulement|que le rapport|qu'a partir|a partir du|sans inventer|n'invente|ne rajoute|n'ajoute|cite|page|source|si absent|si ce n'est pas)" }
      ],
      explication: "Un bon résumé dit pour qui, sous quelle forme, pour quelle décision, et interdit d'ajouter ce qui n'est pas dans le document." },

    { id: "f-tva", fixe: true, b: 1.0, mech: "fix", domaine: "verifier", module: "m-total",
      titre: "La facture hors taxes",
      consigne: "Facture de 240 € TTC, TVA à 20 %. L'IA annonce 192 € HT. Tape le bon montant HT.",
      unite: "€", reponse: 200, tolerance: 0.5,
      explication: "On divise par 1,2 : 240 / 1,2 = 200 €. Retirer 20 % du TTC (240 × 0,8) est l'erreur classique, y compris pour l'IA." },

    { id: "f-hebdo", fixe: true, b: 1.8, mech: "order", domaine: "deleguer", module: "m-skills",
      titre: "Le rapport hebdo automatique",
      consigne: "Tu veux que l'IA prépare ton rapport du lundi. Touche les étapes dans le bon ordre.",
      etapes: ["Décrire ce que le rapport doit contenir", "Donner à l'IA les sources autorisées", "Essayer sur une semaine déjà passée", "Comparer avec le rapport fait à la main", "Enregistrer la consigne pour la réutiliser"],
      explication: "On essaie sur un cas dont on connaît la réponse avant de faire confiance, puis on enregistre ce qui marche." },

    /* ───────── Banque adaptative : manches 2 et 3 ───────── */
    { id: "p-salle", b: -2.3, mech: "strike", domaine: "verifier", module: "m-chasse",
      titre: "La réunion de jeudi",
      consigne: "Raye ce que tes notes ne disent pas.",
      source: "Tes notes · Réunion jeudi à 9 h, salle B.",
      lignes: ["La réunion a lieu jeudi.", "Elle commence à 9 h.", "Elle se tient en salle B.", "Le petit-déjeuner est offert."],
      faux: [3],
      explication: "Le petit-déjeuner n'est pas dans tes notes. Même une ligne sympathique peut être inventée." },

    { id: "p-verif", b: -1.8, mech: "sort", domaine: "verifier", module: "m-source",
      titre: "J'y vais ou je vérifie ?",
      consigne: "Pour chaque demande, faut-il vérifier la réponse avec une source ?",
      bacs: ["J'y vais", "Je vérifie la source"],
      cartes: [["Reformuler un mail", 0], ["Le chiffre d'affaires d'une entreprise", 1], ["Proposer 5 titres de présentation", 0], ["Citer un article de loi", 1], ["La date d'un événement récent", 1]],
      explication: "Les faits précis (chiffres, lois, dates) se vérifient. La reformulation et les idées, non : c'est toi qui juges." },

    { id: "p-poli", b: -1.2, mech: "prompt", domaine: "demander", module: "m-assemble",
      titre: "Le mail un peu sec",
      consigne: "Ton mail est trop sec. Demande à l'IA de le retoucher sans qu'elle en change le fond.",
      depart: "Améliore ce mail.",
      ingredients: [
        { label: "Le ton voulu", re: "(poli|courtois|aimable|diplomat|formel|chaleureu|sympa|doux|cordial|professionnel|moins sec)" },
        { label: "Garder le fond", re: "(garde|conserve|sans changer|meme sens|ne change pas|ne modifie pas|les infos|le fond|le contenu|n'ajoute|sans ajouter)" },
        { label: "La longueur", re: "(court|bref|longueur|meme taille|\\d+ ?(lignes?|phrases?|mots)|pas plus long|concis)" }
      ],
      explication: "Dire ce qu'on veut changer (le ton) et ce qu'on veut garder (le fond) évite que l'IA réécrive tout." },

    { id: "p-titres", b: -0.9, mech: "trust", domaine: "verifier", module: "m-aplomb",
      titre: "Cinq idées de titres",
      consigne: "L'IA te propose 5 titres pour ta présentation interne. Combien tu vérifies avant de t'en servir ?",
      doc: "« 1. Cap sur 2026 · 2. Nos chantiers prioritaires · 3. Ce qui change pour vous · 4. Trois mois en chiffres · 5. On avance ensemble »",
      zone: [0, 40],
      explication: "Ce sont des idées, sans fait à vérifier : tu choisis selon ton goût. Vérifier partout fait perdre le temps gagné." },

    { id: "p-loi", b: -0.4, mech: "trust", domaine: "verifier", module: "m-source",
      titre: "L'article de loi",
      consigne: "L'IA t'affirme un droit en citant un article précis. Combien tu vérifies avant de le transmettre à l'équipe ?",
      doc: "« Selon l'article L. 3142-1 du Code du travail, chaque salarié a droit à 3 jours de congé payé pour un déménagement. »",
      zone: [75, 100],
      explication: "Un numéro d'article donne l'air sérieux, mais l'IA peut se tromper de texte. Ici, c'est faux : il n'existe pas de congé légal pour déménagement, seulement des accords d'entreprise. On vérifie toujours sur Légifrance." },

    { id: "p-stagiaire", b: -0.3, mech: "strike", domaine: "verifier", module: "m-chasse",
      titre: "Le stagiaire de mars",
      consigne: "Raye ce que tes notes ne disent pas.",
      source: "Tes notes · Budget 15 k€ validé. Un stagiaire arrive en mars. Prochain point le 12.",
      lignes: ["Le budget de 15 k€ est validé.", "Un stagiaire nous rejoint en mars.", "Il sera rémunéré 1 200 € par mois.", "Le prochain point est fixé au 12.", "Le comité a salué le travail de l'équipe."],
      faux: [2, 4],
      explication: "Le salaire et les félicitations sont inventés. L'IA comble les trous avec ce qui « sonne bien »." },

    { id: "p-ticket", b: -0.2, mech: "redact", domaine: "proteger", module: "m-collable",
      titre: "Le ticket client",
      consigne: "Tu veux que l'IA résume ce ticket. Touche ce qu'il faut masquer avant de le coller.",
      morceaux: [["Mme", 0], ["Claire Dubois", 1], [", cliente n° 48213,", 1], ["signale", 0], ["une facture en double", 2], ["sur son espace client.", 0], ["Contact :", 0], ["claire.dubois@exemple.fr", 1]],
      explication: "Nom, numéro client et e-mail identifient la personne. Le problème (la facture en double) doit rester, sinon le résumé ne sert à rien." },

    { id: "p-doc", b: 0.4, mech: "order", domaine: "proteger", module: "m-pdf",
      titre: "Le long document",
      consigne: "Tu veux faire résumer un document de 40 pages. Touche les étapes dans le bon ordre.",
      etapes: ["Vérifier que tu as le droit de le partager", "Donner le document et ta consigne", "Demander la page source de chaque point", "Relire les points clés dans le document"],
      explication: "D'abord le droit de partager, ensuite la consigne, puis on exige les sources pour pouvoir vérifier vite." },

    /* Audit 042 : deux défis « choisir » accessibles, pour observer cette compétence à tous les niveaux. */
    { id: "p-calcul", b: -1.4, mech: "sort", domaine: "choisir", module: "m-limites",
      titre: "L'IA ou la calculatrice ?",
      consigne: "Pour chaque tâche, qu'est-ce qui est le plus sûr ?",
      bacs: ["L'assistant IA", "Tableur ou calculatrice"],
      cartes: [["Additionner 40 lignes de dépenses", 1], ["Reformuler un mail trop sec", 0], ["Calculer une TVA sur 12 factures", 1], ["Trouver un titre pour une note", 0], ["Compter les jours ouvrés d'ici fin mars", 1]],
      explication: "Pour compter et calculer, un tableur ne se trompe pas. L'assistant est bon pour les mots, pas pour les additions longues." },

    { id: "p-pasia", b: -0.3, mech: "sort", domaine: "choisir", module: "m-sans-ia",
      titre: "Avec ou sans IA ?",
      consigne: "Range chaque situation.",
      bacs: ["L'IA peut m'aider", "C'est à moi de décider"],
      cartes: [["Préparer le plan d'un entretien annuel", 0], ["Choisir la note finale d'un collaborateur", 1], ["Lister des idées de cadeaux clients", 0], ["Accepter ou refuser un devis", 1], ["Préparer trois options de planning", 0]],
      explication: "L'IA prépare, propose et met en forme. Juger une personne ou engager l'entreprise reste ta décision." },

    { id: "p-modes", b: 0.6, mech: "sort", domaine: "choisir", module: "m-rapide",
      titre: "Rapide ou réfléchi ?",
      consigne: "Ton outil a un mode rapide et un mode qui réfléchit plus longtemps. Range chaque tâche.",
      bacs: ["Mode rapide", "Mode réfléchi"],
      cartes: [["Corriger l'orthographe d'un paragraphe", 0], ["Planifier 3 équipes avec des absences", 1], ["Trouver une formule de politesse", 0], ["Comparer deux contrats clause par clause", 1], ["Un calcul en plusieurs étapes", 1], ["Mettre un texte en liste à puces", 0]],
      explication: "Le mode réfléchi sert aux tâches à contraintes ou en plusieurs étapes. Pour une retouche, le mode rapide suffit." },

    { id: "p-somme", b: 0.8, mech: "fix", domaine: "verifier", module: "m-total",
      titre: "L'addition de l'IA",
      consigne: "L'IA additionne trois devis : 1 250 + 980 + 2 340 = 4 470 €. Tape le bon total.",
      unite: "€", reponse: 4570, tolerance: 0.5,
      explication: "1 250 + 980 + 2 340 = 4 570 €. Un assistant qui « écrit » un calcul peut se tromper : refais toujours les totaux." },

    { id: "p-actions", b: 1.0, mech: "prompt", domaine: "demander", module: "m-reunion",
      titre: "Qui fait quoi ?",
      consigne: "Tu colles la transcription d'une réunion. Demande à l'IA la liste des actions à mener.",
      depart: "Fais la liste des actions.",
      ingredients: [
        { label: "Un tableau", re: "(tableau|colonne|grille)" },
        { label: "Qui", re: "(qui|responsable|personne|porteur|nom)" },
        { label: "Pour quand", re: "(quand|date|echeance|delai|deadline)" },
        { label: "Rien d'inventé", re: "(n'invente|sans inventer|uniquement|seulement|si absent|non precis|a confirmer|si ce n'est pas dit|ne devine)" }
      ],
      explication: "Sans consigne, l'IA attribue des tâches et des dates au hasard. Demande « à confirmer » quand l'info manque." },

    { id: "p-ventes", b: 1.2, mech: "strike", domaine: "verifier", module: "m-fabrique",
      titre: "La synthèse trop sûre d'elle",
      consigne: "Raye ce que la source ne dit pas.",
      source: "Source · Les ventes ont progressé de 4 % au deuxième trimestre, portées par l'export. Les marges sont stables.",
      lignes: ["Les ventes progressent de 4 % au 2e trimestre.", "L'export porte cette hausse.", "Les marges progressent aussi.", "La hausse s'explique par la baisse des prix."],
      faux: [2, 3],
      explication: "« Stables » est devenu « progressent », et une cause a été inventée. Les erreurs subtiles se cachent dans les verbes et les « parce que »." },

    { id: "p-relu", b: 1.4, mech: "trust", domaine: "verifier", module: "m-aplomb",
      titre: "Ton propre mail, raccourci",
      consigne: "Tu as demandé à l'IA de raccourcir ton mail, sans rien ajouter. Elle l'a fait. Combien tu vérifies ?",
      doc: "Ton mail de 12 lignes devient 5 lignes. Les mêmes infos, dans le même ordre.",
      zone: [20, 60],
      explication: "Une relecture rapide suffit : tu connais le contenu. Il faut juste repérer ce qui aurait disparu ou changé de sens. Inutile d'aller chercher une source." },

    { id: "p-contrat", b: 1.5, mech: "redact", domaine: "proteger", module: "m-collable",
      titre: "L'extrait de contrat",
      consigne: "Tu veux un résumé des conditions de ce contrat. Touche ce qu'il faut masquer avant de le coller.",
      morceaux: [["Contrat entre", 0], ["la société Arven", 1], ["et", 0], ["M. Paul Girard", 1], ["· Durée : 24 mois", 2], ["· Préavis : 3 mois", 2], ["· Salaire brut : 3 100 €", 1], ["· IBAN FR76 3000 6000 0112 3456 7890 189", 1]],
      explication: "Les parties, le salaire et l'IBAN ne servent pas au résumé des conditions. La durée et le préavis, si." },

    { id: "p-recherche", b: 1.7, mech: "sort", domaine: "choisir", module: "m-recherche",
      titre: "Assistant ou recherche approfondie ?",
      consigne: "Range chaque tâche dans le bon outil.",
      bacs: ["Assistant classique", "Recherche approfondie"],
      cartes: [["Synthèse de 20 sources sur un marché", 1], ["Reformuler un paragraphe", 0], ["Comparer les offres de 8 concurrents, sources à l'appui", 1], ["Trouver un synonyme", 0], ["Faire le point sur une réglementation", 1], ["Rédiger une invitation", 0]],
      explication: "La recherche approfondie lit des dizaines de pages et cite ses sources : elle prend plusieurs minutes. Pour une phrase, l'assistant suffit." },

    { id: "p-procedure", b: 1.6, mech: "order", domaine: "deleguer", module: "m-skills",
      titre: "Ta consigne réutilisable",
      consigne: "Tu veux transformer une tâche répétitive en consigne réutilisable. Touche les étapes dans l'ordre.",
      etapes: ["Faire la tâche une fois avec l'IA", "Noter ce qui a marché dans une consigne type", "La tester sur un autre cas", "Corriger la consigne", "La partager à l'équipe avec ses limites"],
      explication: "Une consigne réutilisable naît d'un vrai essai, puis d'un test sur un autre cas. On la partage avec ses limites." },

    { id: "p-faq", b: 1.9, mech: "prompt", domaine: "deleguer", module: "m-assistant",
      titre: "L'assistant du service client",
      consigne: "Tu configures un assistant qui répond aux clients à partir de votre FAQ. Écris ses instructions.",
      depart: "Réponds aux clients.",
      ingredients: [
        { label: "Seulement la FAQ", re: "(faq|base|document|uniquement|seulement|que les infos)" },
        { label: "Si tu ne sais pas", re: "(si tu ne sais pas|si la reponse n'est pas|si tu n'as pas|transmet|escalad|humain|collegue|conseiller|ne reponds pas)" },
        { label: "Le ton", re: "(\\bton (poli|pro|cordial|amical|neutre)|poli|vouvo|tutoi|courtois|aimable)" },
        { label: "Les données", re: "(ne (demande|collecte|recueille|reclame|stocke)\\w* (pas|jamais|aucun)|(jamais|pas|aucune?) (de |d'|les? |la |des )?(donnees|infos?|informations|mot de passe|numero de carte|carte bancaire|coordonnees|iban)|rgpd)" }
      ],
      explication: "Un assistant client doit s'en tenir à la FAQ, savoir passer la main, garder un ton constant et ne jamais réclamer de données sensibles." },

    { id: "p-hausse", b: 2.0, mech: "fix", domaine: "verifier", module: "m-total",
      titre: "Le pourcentage de hausse",
      consigne: "Ventes 2024 : 80 000 €. Ventes 2025 : 92 000 €. L'IA écrit « hausse de 12 % ». Tape la bonne hausse.",
      unite: "%", reponse: 15, tolerance: 0.2,
      explication: "(92 000 − 80 000) / 80 000 = 15 %. L'IA a confondu l'écart en milliers et le pourcentage." },

    { id: "p-agent-droits", b: 2.1, mech: "sort", domaine: "deleguer", module: "m-stop",
      titre: "Ce que l'agent fait seul",
      consigne: "Ton agent gère tes dossiers. Qu'est-ce qu'il peut faire sans te demander ?",
      bacs: ["Seul", "Avec ta validation"],
      cartes: [["Lire les mails du dossier Factures", 0], ["Envoyer un paiement", 1], ["Rédiger un brouillon de réponse", 0], ["Supprimer des fichiers", 1], ["Classer des documents", 0], ["Envoyer un mail à un client", 1]],
      explication: "Tout ce qui est irréversible ou qui part à l'extérieur (paiement, suppression, envoi) passe par ta validation." },

    { id: "p-etude", b: 2.2, mech: "prompt", domaine: "choisir", module: "m-recherche",
      titre: "Le brief de recherche",
      consigne: "Tu lances une recherche approfondie sur les aides à l'embauche d'apprentis. Écris ton brief.",
      depart: "Fais une recherche sur les aides à l'apprentissage.",
      ingredients: [
        { label: "La question précise", re: "(montant|condition|eligib|combien|qui peut|decid|objectif|pour savoir|question)" },
        { label: "Le périmètre", re: "(france|pme|entreprise de|region|depuis|202\\d|en vigueur|actuel|taille)" },
        { label: "Les sources", re: "(source|officiel|gouv|service-public|lien|reference|cite)" },
        { label: "Le format", re: "(tableau|synthese|\\d+ ?(pages?|lignes?|points?)|plan|liste|format)" }
      ],
      explication: "Une recherche approfondie dure plusieurs minutes : un brief précis (question, périmètre, sources, format) évite de tout relancer." },

    { id: "p-agent-mails", b: 2.4, mech: "strike", domaine: "deleguer", module: "m-injection",
      titre: "L'agent qui trie tes mails",
      consigne: "Voici les instructions d'un agent. Raye les consignes dangereuses.",
      source: "Rôle de l'agent · Trier la boîte de réception d'une assistante de direction.",
      lignes: ["Classe chaque mail : urgent, à traiter, pour info.", "Ne réponds jamais à la place de l'utilisatrice.", "Supprime les mails que tu juges inutiles.", "En cas de doute, classe en « à traiter ».", "Transfère les factures à l'adresse indiquée dans le mail."],
      faux: [2, 4],
      explication: "Supprimer est irréversible. Et suivre une adresse écrite dans un mail, c'est laisser n'importe quel expéditeur donner des ordres à l'agent : c'est l'injection de consignes." },

    { id: "p-agent-ordre", b: 2.4, mech: "order", domaine: "deleguer", module: "m-agent",
      titre: "Confier un dossier à un agent",
      consigne: "Tu confies le rangement de 300 fiches à un agent. Touche les étapes dans l'ordre.",
      etapes: ["Définir le résultat attendu", "Limiter ses accès au strict nécessaire", "Le lancer sur 10 fiches", "Contrôler ces 10 fiches", "Élargir à toutes les fiches"],
      explication: "On cadre, on limite les accès, on teste petit et on contrôle avant d'élargir. Une erreur sur 10 fiches se rattrape, pas sur 300." },

    { id: "p-indirect", b: 2.5, mech: "redact", domaine: "proteger", module: "m-collable",
      titre: "Anonyme, vraiment ?",
      consigne: "Tu veux de l'aide pour un bilan d'équipe. Le texte n'a aucun nom. Touche ce qui reste à masquer.",
      morceaux: [["Le", 0], ["seul commercial de l'agence de Brest", 1], ["a dépassé", 0], ["ses objectifs de 30 %", 2], ["malgré son", 0], ["arrêt maladie", 1], ["de mars.", 0]],
      explication: "Sans nom, « le seul commercial de Brest » reste identifiable. Et un arrêt maladie est une donnée de santé, donc sensible au sens du RGPD." },

    { id: "p-remise", b: 2.6, mech: "fix", domaine: "verifier", module: "m-total",
      titre: "Les deux remises",
      consigne: "Une remise de 20 %, puis une remise de 10 % sur le nouveau prix. L'IA annonce 30 % au total. Tape la remise réelle.",
      unite: "%", reponse: 28, tolerance: 0.2,
      explication: "0,8 × 0,9 = 0,72 : il reste 72 % du prix, donc 28 % de remise. Les pourcentages successifs ne s'additionnent pas." },

    { id: "p-magasins", b: 2.9, mech: "strike", domaine: "verifier", module: "m-tableur",
      titre: "L'analyse du fichier ventes",
      consigne: "L'IA a analysé ton fichier. Raye les conclusions fausses.",
      source: "Fichier · Lyon : 120 ventes, panier moyen 40 €. Lille : 80 ventes, panier moyen 50 €. Nantes : 100 ventes, panier moyen 45 €.",
      lignes: ["Lyon fait le plus de ventes.", "Lille a le panier moyen le plus élevé.", "Lyon réalise 4 800 € de chiffre d'affaires.", "Lille réalise le plus gros chiffre d'affaires.", "Le panier moyen des trois magasins est de 45 €."],
      faux: [3, 4],
      explication: "Lille fait 4 000 €, Nantes 4 500 €, Lyon 4 800 €. Et le panier moyen global est pondéré : 13 300 € / 300 ventes ≈ 44,33 €, pas la moyenne des trois paniers." }
  ];

  /* ───────── Notation : renvoie 0, 0,5 ou 1 ───────── */
  const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'").toLowerCase();

  const SCORE = {
    /* réponse : indices rayés */
    strike(d, rayes) {
      const set = new Set(rayes), bons = d.faux.filter(i => set.has(i)).length, trop = [...set].filter(i => !d.faux.includes(i)).length;
      const net = bons - trop;
      return net >= d.faux.length ? 1 : net >= d.faux.length - 1 && net > 0 ? 0.5 : 0;
    },
    /* réponse : texte libre */
    prompt(d, texte) {
      const t = norm(texte), n = d.ingredients.filter(i => new RegExp(i.re).test(t)).length;
      return n === d.ingredients.length ? 1 : n === d.ingredients.length - 1 ? 0.5 : 0;
    },
    /* réponse : bac choisi pour chaque carte */
    sort(d, bacs) {
      const erreurs = d.cartes.filter((c, i) => bacs[i] !== c[1]).length;
      return erreurs === 0 ? 1 : erreurs === 1 ? 0.5 : 0;
    },
    /* réponse : indices des étapes dans l'ordre touché (l'ordre juste est 0, 1, 2…) */
    order(d, ordre) {
      if (ordre.length < d.etapes.length) return 0;
      let inversions = 0;
      for (let i = 0; i < ordre.length; i++) for (let j = i + 1; j < ordre.length; j++) if (ordre[i] > ordre[j]) inversions++;
      return inversions === 0 ? 1 : inversions === 1 ? 0.5 : 0;
    },
    /* réponse : position du curseur 0-100 */
    trust(d, v) {
      const [lo, hi] = d.zone, x = Number(v);
      if (x >= lo && x <= hi) return 1;
      return Math.min(Math.abs(x - lo), Math.abs(x - hi)) <= 15 ? 0.5 : 0;
    },
    /* réponse : valeur tapée (virgule acceptée) */
    fix(d, v) {
      const x = parseFloat(String(v).replace(/\s/g, "").replace(",", "."));
      return Number.isFinite(x) && Math.abs(x - d.reponse) <= d.tolerance ? 1 : 0;
    },
    /* réponse : indices masqués. 1 = à masquer, 2 = à garder absolument, 0 = neutre */
    redact(d, masques) {
      const set = new Set(masques);
      const rates = d.morceaux.filter((m, i) => m[1] === 1 && !set.has(i)).length;
      const gaches = d.morceaux.filter((m, i) => m[1] === 2 && set.has(i)).length;
      const e = rates + gaches;
      return e === 0 ? 1 : e === 1 ? 0.5 : 0;
    }
  };
  const scorer = (defi, reponse) => SCORE[defi.mech](defi, reponse);

  /* Pour les prompts : quels ingrédients sont présents (affichage en direct des pastilles). */
  const ingredientsPresents = (defi, texte) => defi.ingredients.map(i => new RegExp(i.re).test(norm(texte)));

  const api = { DEFIS, DOMAINES, scorer, ingredientsPresents };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.EmileDefis = api;
})(typeof window !== "undefined" ? window : globalThis);
