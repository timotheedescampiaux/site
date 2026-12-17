/* Charger après defis.js. Les b des nouveaux défis sont à recalibrer en bêta.
   Référentiel C, D, P, M, E, F, V, X. On garde les cinq codes de la banque
   (choisir pour le choix des fonctionnalités, deleguer pour les outils). */
(function (root) {
  "use strict";
  const banque = new Map(root.EmileDefis.DEFIS.map(d => [d.id, d]));
  const existant = id => banque.get(id);
  const paires = [];

  function paire(a, b) {
    paires.push([a, b]);
  }

  function lecture(domaine, b, consigne, explication, versions) {
    paire(...versions.map(([id, titre, source, lignes, faux]) => ({
      id, titre, domaine, b, mech: "strike", provisoire: true,
      consigne, source, lignes, faux, explication
    })));
  }

  lecture("comprendre", -1.5, "Raye ce que cet assistant ne peut pas consulter.",
    "Sans connexion externe, seuls les éléments fournis dans la conversation sont accessibles.", [
      ["pp-agenda", "Préparer la semaine",
        "Nouvelle conversation sans mémoire ni accès externe. Tu as collé le programme et joint une liste de salles lisible.",
        ["Le programme collé", "Ton agenda en ligne", "La liste des salles jointe"], [1]],
      ["pp-stock", "Préparer une commande",
        "Nouvelle conversation sans mémoire ni accès externe. Tu as joint un inventaire lisible et collé une liste de prix.",
        ["Le stock en direct sur le site du fournisseur", "L’inventaire joint", "La liste de prix collée"], [0]]
    ]);

  const mail = existant("p-poli");
  paire(mail, {
    id: "pp-relance", domaine: "demander", b: -1.2, mech: "prompt", provisoire: true,
    titre: "Une relance trop brusque",
    consigne: "Ta relance est trop sèche. Demande à l’IA de l’adoucir en gardant les mêmes informations.",
    depart: "Reformule cette relance.", ingredients: mail.ingredients,
    explication: "Précise le ton, le contenu à conserver et la longueur souhaitée."
  });

  paire({
    id: "pp-partage", domaine: "proteger", b: -0.6, mech: "sort", provisoire: true,
    titre: "Préparer une présentation",
    consigne: "Que peux-tu transmettre à une IA grand public sans accord de ton entreprise ?",
    bacs: ["Je peux le coller", "Jamais tel quel"],
    cartes: [["Le fichier des coordonnées des clients", 1], ["Un exemple que tu as inventé de toutes pièces", 0],
      ["Le budget confidentiel du projet", 1], ["Les évaluations individuelles de l’équipe", 1],
      ["Les horaires publics du salon", 0]],
    explication: "Garde les données personnelles et confidentielles hors de l’outil."
  }, existant("f-coller"));

  lecture("usages", -0.3, "Raye les tâches qui ne respectent pas les décisions de la réunion.",
    "Vérifie les échéances et les responsables avant de distribuer les tâches.", [
      ["pp-salon", "Organiser un salon",
        "La logistique réserve le stand lundi et commande les badges mardi. La communication publie le programme vendredi.",
        ["Réserver le stand lundi", "Commander les badges mercredi", "Confier le programme à la logistique",
          "Publier le programme vendredi", "Confier les badges à la logistique"], [1, 2]],
      ["pp-stage", "Organiser un stage",
        "La formation réserve la salle mardi et prépare les supports jeudi. L’accueil envoie les invitations vendredi.",
        ["Réserver la salle mercredi", "Confier les supports à la formation", "Préparer les supports jeudi",
          "Confier les invitations à la formation", "Envoyer les invitations vendredi"], [0, 3]]
    ]);

  lecture("veille", 0.4, "Raye les affirmations que cette annonce ne confirme pas.",
    "Une annonce limitée à un groupe ou à une période ne garantit rien au-delà.", [
      ["pp-voix", "Un nouveau mode vocal",
        "Annonce de l’éditeur · Dès juin, le mode vocal sera testé sur mobile par les abonnés Pro volontaires.",
        ["Le test commence en juin.", "Le mode sera aussi disponible sur ordinateur en juin.",
          "Le test repose sur le volontariat.", "Tous les abonnés Pro auront automatiquement le mode."], [1, 3]],
      ["pp-image", "Un nouvel éditeur d’images",
        "Annonce de l’éditeur · Dès avril, les équipes pilotes pourront tester gratuitement la retouche sur ordinateur.",
        ["Toutes les équipes auront accès à la retouche en avril.", "Le test démarre en avril.",
          "La retouche restera gratuite après le test.", "Les équipes pilotes pourront tester sur ordinateur."], [0, 2]]
    ]);

  paire(existant("p-modes"), {
    id: "pp-modes", domaine: "choisir", b: 0.6, mech: "sort", provisoire: true,
    titre: "Quel mode utiliser ?",
    consigne: "Réserve le mode réfléchi aux tâches complexes. Classe chaque demande.",
    bacs: ["Mode rapide", "Mode réfléchi"],
    cartes: [["Optimiser une tournée avec dix horaires imposés", 1], ["Mettre un titre en majuscules", 0],
      ["Comparer trois budgets avec plusieurs plafonds", 1], ["Corriger deux fautes de frappe", 0],
      ["Proposer une formule de bienvenue", 0], ["Repérer les contradictions entre quatre procédures", 1]],
    explication: "Les tâches à contraintes multiples justifient davantage de temps de raisonnement."
  });

  paire(existant("p-somme"), existant("f-tva"));
  paire(existant("f-hebdo"), existant("p-procedure"));

  root.EMILE_FORMES = { A: paires.map(p => p[0]), B: paires.map(p => p[1]) };
  root.formePour = function formePour(code, moment = "pre") {
    if (!/^T(0[1-9]|[12][0-9]|30)$/.test(code) || !["pre", "post"].includes(moment)) {
      throw new RangeError("Code T01 à T30 et moment pre ou post attendus.");
    }
    const pair = Number(code.slice(1)) % 2 === 0;
    return pair === (moment === "pre") ? "A" : "B";
  };
})(window);
