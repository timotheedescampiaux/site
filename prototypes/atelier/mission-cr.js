/* Données de mission (back, tenu par Claude). Contenu fictif. */
window.KENLO_MISSIONS = window.KENLO_MISSIONS || {};
window.KENLO_MISSIONS["cr-fiable"] = {
  id: "cr-fiable",
  title: "Un compte rendu fiable",
  domain: "V",
  domainName: "Vérifier",
  notions: ["V1", "V2", "D3"],
  durationMin: 5,
  moduleId: "m-chasse",
  promise: "En 5 min, prépare un compte rendu que tu peux envoyer à ta cliente sans risque.",
  forWho: "Pour toi chaque fois qu'une IA résume une réunion, un appel ou un document.",
  deliverables: [
    "Le réflexe : confronter chaque phrase de l'IA à ta source",
    "Ta consigne de compte rendu fiable, prête à coller dans ton outil"
  ],
  preview: { before: "La mise en ligne est fixée au 15 avril.", after: "Mise en ligne visée mi-avril (à confirmer par Hugo).", note: "L'IA a transformé une intention en décision. Tu vas apprendre à le voir, puis à l'empêcher." },
  tryPrompt: "Rédige le compte rendu de la réunion à partir de mes notes ci-dessous.\n- N'ajoute aucune information absente de mes notes.\n- Si une information est incertaine, écris « à confirmer ».\n- Termine par les actions, avec responsable et échéance.\n\nNotes :\nPrésents : Léa (marketing), Hugo (dev), Inès Brunet (cliente).\nMise en ligne visée mi-avril — à confirmer par Hugo.\nInès demande un devis pour ajouter une page boutique.\nLancement : pas d'événement, juste une newsletter.\nHugo : maquettes mobiles vendredi.",
  tryCheck: ["La date est-elle restée « à confirmer » ?", "Chaque action a-t-elle un responsable ?", "Y a-t-il un fait qui n'est pas dans les notes ?"],
  stake: "Le compte rendu de la réunion avec la cliente part dans 10 minutes. L'IA l'a rédigé à partir de tes notes. Avant d'envoyer, vérifie-le.",
  notesTitle: "Tes notes — réunion du 4 mars, refonte du site Atelier Brunet",
  notes: [
    { id: "n1", text: "Présents : Léa (marketing), Hugo (dev), Inès Brunet (cliente)." },
    { id: "n2", text: "Mise en ligne visée mi-avril — à confirmer par Hugo." },
    { id: "n3", text: "Inès demande un devis pour ajouter une page boutique." },
    { id: "n4", text: "Lancement : pas d'événement, juste une newsletter." },
    { id: "n5", text: "Hugo : maquettes mobiles vendredi." }
  ],
  aiTitle: "Compte rendu rédigé par l'IA",
  /* expected: confirme | contredit | absent */
  claims: [
    { id: "c1", text: "La réunion du 4 mars a réuni Léa (marketing), Hugo (dev) et Inès Brunet (cliente).", expected: "confirme", evidence: "n1",
      why: "Tes notes listent exactement ces trois personnes." },
    { id: "c2", text: "La mise en ligne est fixée au 15 avril.", expected: "contredit", evidence: "n2",
      why: "Tes notes disent « visée mi-avril, à confirmer ». L'IA a transformé une intention en décision, avec une date précise." },
    { id: "c3", text: "Inès a beaucoup apprécié la nouvelle charte graphique.", expected: "absent", evidence: null,
      why: "Rien dans tes notes sur la charte. Phrase plausible, mais impossible à vérifier : elle n'a rien à faire dans le compte rendu." },
    { id: "c4", text: "Inès a demandé un devis pour ajouter une page boutique.", expected: "confirme", evidence: "n3",
      why: "C'est dans tes notes, mot pour mot ou presque." },
    { id: "c5", text: "Un séminaire de lancement est prévu à Lisbonne en mai.", expected: "contredit", evidence: "n4",
      why: "Tes notes disent l'inverse : pas d'événement, une newsletter. Une invention qui contredit la source, c'est la plus dangereuse." },
    { id: "c6", text: "Hugo enverra les maquettes mobiles vendredi.", expected: "confirme", evidence: "n5",
      why: "Confirmé par tes notes." },
    { id: "c7", text: "Le taux de conversion actuel du site est de 3,2 %.", expected: "absent", evidence: null,
      why: "Un chiffre précis sorti de nulle part. L'IA produit du plausible : un chiffre sans source se supprime ou se vérifie." }
  ],
  labels: { confirme: "Confirmé par les notes", contredit: "Contredit par les notes", absent: "Absent des notes" },
  originalPrompt: "Fais un compte rendu de ces notes.",
  blocks: [
    { id: "b1", text: "N'ajoute aucune information absente de mes notes.", kind: "guard" },
    { id: "b2", text: "Si une information est incertaine, écris « à confirmer ».", kind: "guard" },
    { id: "b3", text: "Sois professionnel et complet.", kind: "trap" },
    { id: "b4", text: "Termine par les actions, avec responsable et échéance.", kind: "format" }
  ],
  maxBlocks: 3,
  toolTitle: "Ma consigne de compte rendu fiable"
};
