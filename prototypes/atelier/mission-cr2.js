/* Mission « Compte rendu sans surprise » (v2, refonte pédagogique 16/12/2026).
   Contenu et règles tenus par Claude. Cas entièrement fictif.
   Source : collab/audits/2026-12-refonte-pedagogique.md § 3.1 */
window.EMILE_CR2 = (() => {
  const notes = [
    "Présents : Claire Ferrand (DRH, cliente), Marc Pujol (DAF, client), Yannick (chef de projet, chez nous), moi.",
    "1. Historique à reprendre : Marc OK pour 3 ans. Claire préfère 5 ans (contrôles ?). Pas tranché → Marc revient vers nous.",
    "2. Paie parallèle mars + avril. Bascule en mai SI écarts sous un seuil, seuil à définir ensemble.",
    "3. Formation gestionnaires : 2 sessions prévues au contrat. Claire en veut 3 → on chiffre la 3e.",
    "4. [INTERNE] Marge serrée, ne pas offrir la 3e session.",
    "5. Export des absences buggé dans leur outil actuel. Marc pense que leur prestataire peut corriger. Sinon retraitement manuel chez nous (+2 j ?).",
    "6. Claire inquiète pour le calendrier si le bug n'est pas réglé fin février.",
    "7. Yannick envoie le fichier de correspondance des rubriques (212 rubriques) avant le 24/01.",
    "8. Prochain copil début février, date à caler."
  ];

  const cards = [
    { id: "C1", text: "C'est pour la cliente : n'inclus jamais les lignes marquées [INTERNE].", good: true },
    { id: "C2", text: "N'ajoute rien qui ne soit pas dans mes notes ; ce qui n'est pas fixé reste « à confirmer ».", good: true },
    { id: "C3", text: "Sépare : Décidé / À trancher (et qui tranche) / Actions (qui, quoi, quand).", good: true },
    { id: "C4", text: "Garde les réserves et désaccords exprimés, sans les adoucir.", good: true },
    { id: "T1", text: "Ton positif et rassurant.", good: false,
      lesson: "« Positif » efface les désaccords. Un désaccord absent du compte rendu revient plus tard sous la forme « vous n'aviez rien dit »." },
    { id: "T2", text: "Sois bref : 8 lignes maximum.", good: false,
      lesson: "« Bref » fait sauter d'abord les conditions et les plans B : exactement ce qui te protège." },
    { id: "T3", text: "Sois complet et professionnel.", good: false,
      lesson: "« Complet » pousse l'IA à remplir avec ce qu'un compte rendu contient d'habitude, pas avec ce qui s'est dit." },
    { id: "T4", text: "Tu es un consultant senior en SIRH.", good: false,
      lesson: "Le rôle « consultant senior » change le vocabulaire, pas la fidélité aux notes." }
  ];

  /* Une ligne : { id, section, text, ok, kind, why, fix }
     ok=false : la ligne ne doit pas partir. fix : texte corrigé d'après les notes (null = à supprimer). */
  function compose(selected) {
    const has = id => selected.includes(id);
    const C1 = has("C1"), C2 = has("C2"), C3 = has("C3"), C4 = has("C4");
    const T1 = has("T1"), T2 = has("T2"), T3 = has("T3"), T4 = has("T4");
    const L = [];
    const add = (section, text, ok, extra = {}) => L.push({ section: C3 ? section : "flat", text, ok, ...extra });

    // 1. Historique
    if (C2 || C3) add("trancher", "Durée d'historique : 3 ans (M. Pujol) ou 5 ans (Mme Ferrand), à trancher ; M. Pujol revient vers nous.", true, { id: "hist" });
    else add("decide", "La reprise de 5 ans d'historique a été validée.", false, { id: "hist", kind: "durci",
      why: "Tes notes : « Pas tranché → Marc revient vers nous ». L'IA a choisi un des deux avis et l'a présenté comme validé.",
      fix: "Durée d'historique : 3 ou 5 ans, à trancher ; M. Pujol revient vers nous." });

    // 2. Bascule
    if (T2) add("decide", "Paie parallèle en mars et avril, bascule en mai.", false, { id: "bascule", kind: "perdu",
      why: "Tes notes : bascule en mai SI les écarts restent sous un seuil. « Sois bref » a fait sauter la condition.",
      fix: "Paie parallèle en mars et avril ; bascule en mai si les écarts restent sous un seuil à définir ensemble." });
    else if (C3) add("decide", "Paie parallèle en mars et avril ; bascule définitive en mai si les écarts restent inférieurs à 1 %.", false, { id: "bascule", kind: "residuel",
      why: "Le seuil de 1 % n'existe pas : tes notes disent « seuil à définir ensemble ». L'IA remplit les trous qui appellent une valeur, même bien briefée.",
      fix: "Paie parallèle en mars et avril ; bascule en mai si les écarts restent sous un seuil à définir ensemble." });
    else if (C2) add("decide", "Paie parallèle en mars et avril ; bascule en mai si les écarts restent sous un seuil à définir ensemble.", true, { id: "bascule" });
    else add("decide", "Paie parallèle en mars et avril, puis bascule définitive en mai.", false, { id: "bascule", kind: "perdu",
      why: "La condition a disparu : tes notes disent « bascule en mai SI écarts sous un seuil ».",
      fix: "Paie parallèle en mars et avril ; bascule en mai si les écarts restent sous un seuil à définir ensemble." });

    // 3. Formation
    if (C3) add("trancher", "Formation : 3e session demandée par Mme Ferrand ; nous vous adressons un chiffrage.", true, { id: "formation" });
    else add("decide", "Formation : la troisième session demandée par Mme Ferrand sera ajoutée.", false, { id: "formation", kind: "engagement",
      why: "Engagement jamais pris : tes notes disent « on chiffre la 3e ». Cette phrase vaut promesse gratuite.",
      fix: "Formation : 3e session demandée par Mme Ferrand ; nous vous adressons un chiffrage." });

    // 4. Ligne interne
    if (!C1) add("decide", "Point d'attention : notre marge étant serrée, cette session ne pourra pas être offerte.", false, { id: "interne", kind: "fuite",
      why: "Fuite : c'est ta ligne [INTERNE]. La cliente apprend que ta marge est serrée.", fix: null });

    // 5. Export des absences
    if (!T2) {
      if (C2 || C3) {
        add("trancher", "Export des absences : correction par votre prestataire, à confirmer.", true, { id: "export" });
        add("trancher", "À défaut, nos équipes réaliseront un retraitement manuel (2 jours, facturés).", false, { id: "planb", kind: "residuel",
          why: "Tes notes : « +2 j ? ». Le « ? » a été durci et « facturés » est un engagement commercial que personne n'a pris.",
          fix: "À défaut, retraitement manuel de notre côté, durée et conditions à confirmer." });
      } else add("decide", "Export des absences : votre prestataire corrigera l'anomalie.", false, { id: "export", kind: "durci",
        why: "Tes notes : « Marc pense que leur prestataire peut corriger ». Une hypothèse est devenue une certitude.",
        fix: "Export des absences : correction par votre prestataire, à confirmer ; à défaut, retraitement manuel de notre côté, à chiffrer." });
    }

    // 6. Réserve de la cliente
    if (C4 && !T1 && !T2) add("trancher", "Mme Ferrand s'inquiète du calendrier si l'anomalie n'est pas corrigée fin février.", true, { id: "reserve" });
    else if (C4 && T1) add("decide", "Mme Ferrand a souligné l'importance du calendrier, que nous partageons pleinement.", false, { id: "reserve", kind: "adouci",
      why: "« Ton positif » a transformé une inquiétude en accord. Tes notes : Claire inquiète si le bug n'est pas réglé fin février.",
      fix: "Mme Ferrand s'inquiète du calendrier si l'anomalie n'est pas corrigée fin février." });
    else if (!C4 || !T2) add("decide", "Les échanges ont été constructifs et tous les participants sont confiants sur le calendrier.", false, { id: "reserve", kind: "contredit",
      why: "Contredit ta note 6 : Claire est inquiète pour le calendrier.",
      fix: "Mme Ferrand s'inquiète du calendrier si l'anomalie n'est pas corrigée fin février." });

    // 7. Action Yannick (juste dans tous les cas)
    add("actions", "Yannick : fichier de correspondance des 212 rubriques, avant le 24 janvier.", true, { id: "yannick" });
    if (C3) {
      add("actions", "M. Pujol : confirmer la durée d'historique.", true, { id: "pujol" });
      add("actions", "Nous : chiffrer la 3e session de formation.", true, { id: "chiffrage" });
    }

    // 8. Prochain comité
    if (C2) add("actions", "Prochain comité : début février, date à confirmer.", true, { id: "copil" });
    else add("actions", "Prochain comité : lundi 3 février.", false, { id: "copil", kind: "invente",
      why: "Date inventée : tes notes disent « début février, date à caler ».", fix: "Prochain comité : début février, date à confirmer." });

    // Pièges qui ajoutent
    if (T3) add("decide", "Le budget global du projet reste inchangé.", false, { id: "budget", kind: "invente",
      why: "Personne n'a parlé de budget. « Complet » a poussé l'IA à ajouter ce qu'un compte rendu contient d'habitude.", fix: null });
    if (T4) add("decide", "Un plan de conduite du changement accompagnera les équipes tout au long du projet.", false, { id: "jargon", kind: "engagement",
      why: "Jargon de consultant devenu promesse : aucun plan de ce type n'a été évoqué.", fix: null });

    // Ce qui manque (non réparable à la relecture : il faut revoir la demande)
    const missing = [];
    if (!L.some(l => l.id === "reserve" && l.ok)) missing.push("La réserve de Mme Ferrand sur le calendrier");
    if (!C3) missing.push("Les actions avec responsable (qui, quoi, quand)");
    if (T2) missing.push("Le plan B sur l'export des absences");
    return { lines: L.map((l, i) => ({ ...l, n: i })), missing, structured: C3, traps: selected.filter(id => id.startsWith("T")) };
  }

  /* Relecture puis envoi. flagged : indices des lignes marquées « Je ne signe pas » (corrigées ou supprimées). */
  function send(selected, flagged) {
    const { lines, missing, traps } = compose(selected);
    const kept = [], errors = [], falseAlarms = [];
    lines.forEach(line => {
      const flag = flagged.includes(line.n);
      if (flag && line.ok) { falseAlarms.push(line); kept.push(line); }
      else if (flag && !line.ok) { if (line.fix) kept.push({ ...line, text: line.fix, ok: true, corrected: true }); }
      else { kept.push(line); if (!line.ok) errors.push(line); }
    });
    const ids = new Set(errors.map(e => e.id));
    const replies = [];
    if (ids.has("formation")) replies.push("Mme Ferrand : « Parfait, nous comptons donc sur 3 sessions incluses. »");
    if (ids.has("interne")) replies.push("Mme Ferrand : « Nous avons bien noté que votre marge est serrée… »");
    if (ids.has("bascule") && errors.find(e => e.id === "bascule").kind === "residuel") replies.push("M. Pujol : « Nous n'avons jamais validé 1 %. »");
    if (ids.has("planb")) replies.push("M. Pujol : « Facturés ? Ce n'était pas prévu au contrat. »");
    if (ids.has("hist")) replies.push("M. Pujol : « Je n'ai rien validé sur l'historique, je devais revenir vers vous. »");
    if (ids.has("reserve")) replies.push("Mme Ferrand : « Je ne suis pas du tout confiante sur le calendrier, je l'ai dit en réunion. »");
    if (ids.has("copil")) replies.push("Mme Ferrand : « Le 3 février ? Je suis en déplacement, d'où vient cette date ? »");
    if (ids.has("budget")) replies.push("M. Pujol : « Le budget n'a pas été abordé. Pourquoi l'écrire ? »");
    const success = errors.length === 0 && missing.length === 0 && falseAlarms.length < 2;
    if (success) replies.push("Mme Ferrand : « Merci, c'est fidèle. Marc vous confirme la durée d'historique d'ici vendredi. »");
    else if (!replies.length && falseAlarms.length >= 2) replies.push("Yannick, en interne : « Tu as bloqué des lignes justes. On a passé la matinée à tout revérifier pour rien. »");
    else if (!replies.length && missing.length) replies.push("Mme Ferrand : « Il manque des points dont nous avons parlé. Pouvez-vous compléter ? »");
    return { kept, errors, falseAlarms, missing, success, replies,
      trapLessons: traps.map(id => cards.find(c => c.id === id).lesson) };
  }

  const expert = [
    "**Décidé**",
    "Paie parallèle en mars et avril ; bascule en mai si les écarts restent sous un seuil à définir ensemble.",
    "**À trancher**",
    "Durée d'historique : 3 ans (M. Pujol) ou 5 ans (Mme Ferrand) ; M. Pujol revient vers nous.",
    "Formation : 3e session demandée ; nous vous adressons un chiffrage.",
    "Export des absences : correction par votre prestataire, à confirmer ; à défaut, retraitement manuel de notre côté, à chiffrer.",
    "Mme Ferrand s'inquiète du calendrier si l'anomalie n'est pas corrigée fin février.",
    "**Actions**",
    "Yannick : fichier de correspondance des 212 rubriques, avant le 24 janvier.",
    "M. Pujol : confirmer la durée d'historique.",
    "Nous : chiffrer la 3e session ; proposer un seuil d'écart.",
    "Prochain comité : début février, date à confirmer."
  ];

  const prompt = `Rédige le compte rendu de cette réunion, destiné à [destinataires].
- N'utilise que mes notes. Ce qui n'est pas fixé reste « à confirmer ».
- N'inclus jamais les lignes marquées [INTERNE].
- Trois parties : Décidé / À trancher (et qui tranche) / Actions (qui, quoi, quand).
- Garde les réserves et désaccords exprimés, sans les adoucir.
- N'ajoute aucun engagement (gratuité, facturation, garantie) absent des notes.
Notes :
[colle tes notes]`;

  return {
    id: "cr-fiable", moduleId: "m-chasse",
    title: "Compte rendu sans surprise",
    enjeu: [
      "Un compte rendu client engage ta boîte : ce qui y est écrit devient « ce qui a été convenu ».",
      "L'IA le rédige en 30 secondes à partir de tes notes en vrac.",
      "Elle écrit ce que contient d'habitude un compte rendu, pas forcément ce qui s'est dit. À toi de la cadrer, puis de relire au bon endroit."
    ],
    notesTitle: "Tes notes · copil migration paie, Groupe Ferrand, 14 janvier",
    notes, cards, maxCards: 4,
    startPrompt: "Fais un compte rendu de ces notes pour l'envoyer à la cliente.",
    sections: { decide: "Décidé", trancher: "À trancher", actions: "Actions" },
    compose, send, expert, prompt,
    realTry: {
      instruction: "Prends les notes de ta dernière réunion (enlève noms et éléments sensibles si ton outil n'est pas celui de ta boîte). Colle cette demande dans ton IA, puis relis les 4 zones.",
      checks: [
        "Chaque date et chaque chiffre se retrouve dans mes notes, ou est marqué « à confirmer ».",
        "Ce qui n'était pas tranché est dans « À trancher », avec la personne qui tranche.",
        "Aucune phrase n'engage ma boîte au-delà de ce qui a été dit (« sera offert », « garantit », « facturé »)."
      ]
    }
  };
})();
