"use strict";
(() => {
  const sources = [
    [6, "Retards", "Sur 100 colis, 18 arrivent en retard."],
    [14, "Essai", "Avec le second passage, 8 retards pour 100 colis."],
    [25, "Budget", "Le second passage coûte 120 € par semaine. Plafond de 150 €."],
    [37, "Conditions", "Un seul secteur testé. Un chauffeur de réserve est nécessaire."]
  ];
  const plans = [
    {
      choix: "Résumer les faits",
      plan: "Plan · Retards et budget",
      demande: "Pour la réunion de 14 h, résume les faits sur les retards et le budget.",
      references: "Sources prévues · p. 6, 14 et 25",
      blocs: ["Retards · 18 sur 100 actuellement (p. 6), 8 sur 100 pendant l’essai (p. 14). Budget · 120 € par semaine pour un plafond de 150 € (p. 25)."]
    },
    {
      choix: "Comparer deux options",
      plan: "Plan · Garder la tournée ou prolonger l’essai",
      demande: "Pour la réunion de 14 h, compare le maintien de la tournée et la prolongation de l’essai. Précise les conditions de l’essai.",
      references: "Sources prévues · p. 6, 14, 25 et 37",
      blocs: [
        "Garder la tournée actuelle — On observe 18 retards sur 100 colis (p. 6).",
        "Prolonger l’essai du second passage — On observe 8 retards sur 100 colis pendant l’essai (p. 14). Le second passage coûte 120 € par semaine pour un plafond de 150 € (p. 25). Il faut un chauffeur de réserve (p. 37)."
      ]
    }
  ];
  const conclusions = [
    "On observe 8 retards sur 100 partout.",
    "On observe 8 retards sur 100 sur le seul secteur testé."
  ];

  function deposable(note, pageVerifiee, paragraphe) {
    if (pageVerifiee !== 14 || note.childNodes.length !== 3) return false;
    const attendus = [...plans[1].blocs, conclusions[1] + " (p. 14 et 37)"];
    // Reconstruire les paragraphes attendus indépendamment du contenu affiché.
    return attendus.every((texte, i) => note.childNodes[i].textContent === texte &&
      note.childNodes[i].isEqualNode(paragraphe(texte)));
  }

  missionV2({
    stamp: "Pages à l’appui",
    titre: "Quatre extraits pour comparer deux options",
    scene: "Tu prépares la réunion de 14 h pour la direction. Il faut choisir entre garder la tournée actuelle et prolonger l’essai du second passage. Fais transformer quatre extraits par l’Assistant en deux options avec leurs sources. Tu réussis si ta note compare les retards, précise le coût et les conditions de l’essai et permet de retrouver le chiffre vérifié.",
    guide(zone, parcours) {
      NoteGuidee.monter(zone, parcours, {sources, plans, conclusions, deposable});
    }
  });
})();
