"use strict";

window.Carnet = (() => {
  const texts = {
    "m-assemble": "Objectif · Quel résultat veux-tu ?\nContexte · Quels faits et quel public ?\nFormat · Quelle longueur, quelle structure et quel ton ?\nGarde-fou · Quels faits ou engagements sont interdits sans preuve ? Que faire quand une information manque ?",
    "m-collable": "Vérifie l’outil et l’usage autorisés par ton entreprise. Relis aussi la signature et les pièces jointes. Masque ce qui identifie directement ou par recoupement. Une mention publique ou dans l’annuaire ne vaut pas autorisation. Une restriction de port de charge révèle une information de santé si la personne est identifiable.",
    "m-rapide": "La tâche est-elle une reformulation ? Essaie le mode rapide. Faut-il croiser des contraintes ? Le mode réfléchi peut aider. Une information manque ? Ouvre la source. Sur un planning, vérifie chaque repos et chaque effectif.",
    "m-recherche": "Cadre la question, la zone et la période. Ouvre chaque source et retrouve la phrase exacte. Vérifie le périmètre et la méthode avant de reprendre un chiffre. Si la page manque ou que l’extrait ne suffit pas, laisse le chiffre de côté.",
    "m-sousagents": "Confie un lot indépendant à chaque lecteur. Donne les fichiers autorisés, la tâche et le format. Pour des devis, demande le montant TTC, la page, le délai et la garantie. Fais écrire « non précisé » quand l’information manque. Ouvre les sources avant de comparer. Le contexte, les fichiers et les permissions accessibles dépendent de l’outil.",
    "m-reformule": "Raccourcis ce mail. Mets ma demande en évidence. Garde mes expressions, mon tutoiement ou mon vouvoiement et toutes mes conditions. N’ajoute aucun engagement. Voici mon brouillon\n[à compléter]",
    "m-fil": "Fais le point sur ce fil. Sépare les décisions confirmées des points en attente. Pour chaque suite, précise qui attend quoi de qui. Cite les mots qui le prouvent. Tiens compte des corrections et écris « à préciser » si une information manque. Voici le fil\n[à compléter]",
    "m-mes-mots": "Reformule ma demande en une phrase avant de commencer. Dis-moi ce qui reste flou et attends mon accord. Voilà ce que je veux\n[à compléter]",
    "m-ton-metier": "Jugement · Quels faits me permettent de trancher ?\nResponsabilité · Qui peut tenir cette promesse ?\nRelation · Comment la personne souhaite-t-elle être contactée ?\nJe confie la rédaction à l’IA et je valide chaque engagement avant l’envoi.",
    "m-sans-ia": "Calcul · Je vérifie les cellules et la formule du tableur.\nRègle fixe · J’applique la procédure validée.\nRecherche exacte · Je retrouve le passage dans la source officielle à jour.\nDécision · La personne habilitée tranche.\nL’IA peut ensuite mettre en mots les faits validés.",
    "m-rapprochement": "Je fixe la période et la règle de paiement. Au tableur, je compare les références dans les deux sens, les montants et le nombre de lignes par référence. Je vérifie les pièces avant toute relance ou suppression. Un total identique peut cacher deux écarts.",
    "m-formule": "Je veux [résultat] en [cellule] à partir de [colonnes et règle]. Voici trois lignes fictives avec le résultat attendu pour chacune.\n1. […] → […]\n2. […] → […]\n3. […] → […]\nSi la cellule est vide ou contient du texte, je veux […]. Donne une formule à recopier, compatible Excel et LibreOffice Calc en français, avec ; et des fonctions classiques. Explique comment la tester sur ces trois lignes et sur le cas limite.",
    "m-fauxdirigeant": "1. Je suspends le virement et je raccroche, même si je reconnais la voix ou le visage.\n2. Je rappelle la personne sur un numéro connu de l’annuaire interne. J’écarte le numéro dicté ou affiché pendant l’appel.\n3. Même si la demande est confirmée, je garde la double validation par deux personnes habilitées. En cas de doute, le virement reste bloqué.\n4. Je préviens sans attendre la comptabilité et le service chargé de la sécurité par les canaux internes habituels.",
    "m-synthese": "À partir des seuls extraits fournis, prépare une page maximum pour la décision indiquée. Cite la page de chaque fait, chiffre et condition. Distingue les faits des déductions. Signale les limites de la couverture du dossier. Termine par « Ce qui manque » avec les informations à vérifier avant de décider. N’invente ni réponse ni numéro de page.\n[Décision et extraits numérotés]",
    "m-feedback": "Reformule mes notes en trois phrases que je pourrais dire de vive voix. Commence par le fait observable, précise son impact concret puis exprime mon attente sous forme de demande. Garde le tutoiement. N’ajoute ni intention, ni jugement sur la personne, ni fait. S’il manque un élément, pose-moi une question.\n[Fait, impact et attente]",
    "m-poste-partage": "Avant de quitter un poste partagé :\n1. Déconnecte-toi de l’assistant depuis le menu de ton compte. Fermer l’onglet ne suffit pas.\n2. N’enregistre pas ton mot de passe dans ce navigateur. Une fenêtre de navigation privée évite d’en laisser la trace.\n3. Oubli ? Depuis ton propre appareil, déconnecte toutes les sessions dans les réglages de sécurité de ton compte.\n4. L’historique reste lisible par la personne suivante : rien de confidentiel dedans."
  };
  const families = [
    ["Écrire", "#284e85", [3, 7, 8, 9, 16, 31, 33, 37]],
    ["Organiser", "#14695f", [1, 2, 12, 17, 21, 32, 35, 38]],
    ["Analyser", "#75428a", [4, 10, 11, 13, 14, 18, 19, 20, 36]],
    ["Créer", "#a43e36", [5, 6, 22, 23]],
    ["Déléguer", "#865208", [24, 25, 26, 27, 34]],
    ["Transmettre", "#20617d", [15, 28, 29, 30]]
  ];
  // Fiches sans mission : offertes dès le départ (plan vers la bêta §8).
  const OFFERTES = new Set([38]);
  const cards = families.flatMap(([family, color, numbers]) => numbers.map(n => ({
    ...EMILE_CARNET.find(t => t.n === n), family, color, offerte: OFFERTES.has(n)
  })));

  // Un dessin par numéro du catalogue, indépendamment de l'ordre de rangement.
  const paths = [
    null,
    "M12 6H6V28H26V6H20M12 4H20V9H12ZM10 15L12 17L15 13M18 15H22M10 22L12 24L15 20M18 22H22",
    "M6 4L11 5L13 11L10 14Q12 19 18 22L21 19L27 21L28 26Q22 31 11 21T6 4M27 6L18 15M18 8V15H25",
    "M4 5H28V22H15L8 28V22H4ZM13 11C13 6 23 8 18 13L16 15M16 18V18.2",
    "M5 24Q12 30 14 15T24 6M8 13H20M20 19L27 26M27 19L20 26",
    "M5 8H19M24 8H27M5 16H9M14 16H27M5 24H17M22 24H27M19 5H24V11H19ZM9 13H14V19H9ZM17 21H22V27H17Z",
    "M5 14A11 11 0 1 1 8 24M4 7L5 14L12 12M13 11H19M13 11V16Q20 14 19 19T13 21",
    "M23 11V4H6V28H23V23M10 10H17M10 15H14M10 22H13M15 23L16 18L26 8L30 12L20 22ZM23 11L27 15",
    "M3 9H29V26H3ZM3 9L16 19L29 9M4 25L12 16M28 25L20 16M16 3V6M10 4L11 6M22 4L21 6",
    "M5 27L22 10M9 23Q6 6 28 4L26 13L21 14L24 16Q20 23 9 23M15 28H27",
    "M10 4H26V23H10ZM6 9V28H21M14 10H22M14 14H22M14 18H18",
    "M4 5H28V15M4 5V26H14M4 11H28M12 5V26M4 18H14M27 22A5 5 0 1 1 17 22A5 5 0 1 1 27 22M26 26L29 29",
    "M5 7H27V27H5ZM5 13H27M10 4V10M22 4V10M11 20L15 23L21 17",
    "M4 4H13V13H4ZM19 4H28V13H19ZM4 19H13V28H4ZM19 19H28V28H19ZM13 8H19M8 13V19M24 13V19M13 24H19",
    "M16 4V27M9 27H23M4 9L28 7M8 9L3 19H13L8 9M24 8L19 18H29L24 8",
    "M3 5H20V17H11L6 21V17H3ZM20 12H29V24H26V28L21 24H14V17M8 11H15M19 20H24",
    "M16 28V16L6 6M6 13V6H13M16 16L26 6M19 6H26V13M21 21L24 24L29 18",
    "M4 5H28V27H4ZM4 12H28M4 20H28M14 5V27M7 16L9 18L11 15M18 16H24M18 24H24",
    "M5 4V27H28M10 23V18M17 23V14M24 23V10M9 13L15 8L19 10L26 4",
    "M22 13A9 9 0 1 1 4 13A9 9 0 1 1 22 13M20 20L28 28M10 16L12 12L16 10L14 14Z",
    "M3 5H13V27H3ZM19 5H29V27H19ZM6 11H10M6 16H10M22 11H26M22 16H26M22 21H26",
    "M4 4H16V10H4ZM10 10V18H17M14 15L17 18L14 21M21 15H29V21H21ZM25 21V27H10M13 24L10 27L13 30",
    "M11 4H21M13 4V13L5 26Q5 28 8 28H24Q27 28 27 26L19 13V4M9 20H23M14 24H15M17 17H18",
    "M5 10H27V26H5ZM16 10V5M14 4H18M10 16V18M22 16V18M13 22H19M2 15V21M30 15V21",
    "M11 10H27V28H11ZM6 21H5V4H21V6M15 19L18 22L24 15",
    "M10 7A3 3 0 1 1 4 7A3 3 0 1 1 10 7H23Q31 7 26 15Q25 16 22 16H10Q2 16 5 24Q6 25 9 25H19M20 22L23 25L29 18",
    "M4 6H28V26H4ZM16 6V26M4 16H28M8 11H12M20 21H24M22 19V23M8 21L10 23L13 19",
    "M3 14L28 4L20 28L14 19L3 14M14 19L28 4M6 21L3 24M10 25L7 28",
    "M16 9Q10 5 3 7V25Q10 23 16 27Q22 23 29 25V7Q22 5 16 9V27M7 13L12 14M7 18L12 19M20 16L22 18L26 13",
    "M3 5H29M5 5V23H27V5M16 23V28M11 29L16 26L21 29M13 10L21 14L13 18Z",
    "M7 29V4Q13 1 19 5T28 5V18Q22 21 17 17T7 17M12 10L15 13L21 8",
    "M23 11V4H6V28H23V23M10 10H17M10 15H14M10 22H13M15 23L16 18L26 8L30 12L20 22ZM23 11L27 15",
    "M3 9H29V26H3ZM3 9L16 19L29 9M4 25L12 16M28 25L20 16M16 3V6M10 4L11 6M22 4L21 6",
    "M4 5H28V22H15L8 28V22H4ZM13 11C13 6 23 8 18 13L16 15M16 18V18.2",
    "M11 10H27V28H11ZM6 21H5V4H21V6M15 19L18 22L24 15",
    "M4 5H28V15M4 5V26H14M4 11H28M12 5V26M4 18H14M27 22A5 5 0 1 1 17 22A5 5 0 1 1 27 22M26 26L29 29",
    "M3 5H13V27H3ZM19 5H29V27H19ZM6 11H10M6 16H10M22 11H26M22 16H26M22 21H26",
    "M3 5H20V17H11L6 21V17H3ZM20 12H29V24H26V28L21 24H14V17M8 11H15M19 20H24",
    "M12 6H6V28H26V6H20M12 4H20V9H12ZM10 15L12 17L15 13M18 15H22M10 22L12 24L15 20M18 22H22"
  ];

  function face(t, locked = false, latest = false) {
    const art = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${paths[t.n]}"/></svg>`;
    return `<span class="collectible ${locked ? "ink-back" : ""}" style="--family:${t.color}">
      <span class="serial">n° ${String(t.n).padStart(2, "0")}${locked ? "<span>À gagner</span>" : latest ? "<b>Nouveau</b>" : ""}</span>
      ${art}<strong>${t.nom}</strong>
      ${locked ? "" : `<small>${t.palier}</small>`}
    </span>`;
  }

  function reward(id) {
    const t = cards.find(card => card.mission === id);
    if (!t) return "";
    return `<a class="album-reward" aria-label="Carte gagnée · ${t.nom} · Voir ma collection" href="../atelier/index.html?carnet">
      ${face(t, true)}${face(t)}<span>Voir ma collection →</span></a>`;
  }
  async function challenge(title, control) {
    const url = new URL("../landing/index.html", location.href);
    const text = `J'ai fait l'exercice "${title}" sur Émile, en 5 min. À toi : ${url}`;
    if (navigator.share) {
      try {
        await navigator.share({text});
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      control.textContent = "Défi copié !";
    } catch {
      window.prompt("Copie ce défi", text);
    }
  }
  return {families, cards, texts, face, reward, challenge};
})();
