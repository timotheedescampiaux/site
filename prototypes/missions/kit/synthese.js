"use strict";
const sources = [
  ["1–10","Retours clients",6,"Sur 100 colis, 18 arrivent en retard."],
  ["11–20","Essai sur un secteur",14,"Avec le second passage, 8 retards pour 100 colis."],
  ["21–30","Budget",25,"Le second passage coûte 120 € par semaine. Plafond de 150 €."],
  ["31–40","Déploiement",37,"Un seul secteur testé. Un chauffeur de réserve est nécessaire."]
];
function synthese(ids) {
  const blocs = [];
  function ajouter(id,texte,...pages) {
    if (ids.includes("table")) texte = texte.replace(" — "," | ");
    else if (ids.includes("format")) texte = "• "+texte;
    blocs.push({id,texte,pages:ids.includes("pages") ? pages : []});
  }
  if (ids.includes("pour")) ajouter("destinataire","Pour Karim · Arbitrage de 14 h");
  if (ids.includes("decision")) ajouter("decision","Décision proposée — Prolonger l’essai avant de l’étendre.");
  ajouter("delais","Délais — 18 retards sur 100, contre 8 sur 100 avec un second passage.",6,14);
  ajouter("budget","Budget — 120 € par semaine pour un plafond de 150 €.",25);
  if (ids.includes("options")) {
    ajouter("maintien","Option 1 — Maintenir la tournée actuelle avec 18 retards sur 100.",6);
    ajouter("essai","Option 2 — Prolonger l’essai à 120 € par semaine sur un autre secteur.",25);
  }
  if (ids.includes("risques")) ajouter("risques","Vigilance — Un seul secteur testé. Prévoir un chauffeur de réserve.",37);
  return blocs;
}
missionV2({
  id:"m-synthese",stamp:"Pages à l’appui",titre:"Prépare la décision de 14 h",app:DocumentPapier,
  objectif:"Dépose une note pour la réunion de 14 h",
  modele:"À partir de [dossier], prépare une page pour [destinataire]. Compare deux options pour [décision], précise les risques et cite les pages.",
  lecon:"Deux options permettent de comparer les suites possibles. Les renvois servent à vérifier les chiffres.",
  etapes:[{
    sources,fil:"note",nom:"Note de décision",consigne:"Karim doit décider s’il étend le second passage. Prépare une synthèse du dossier.",
    extrait:"Essai · p. 14 — "+sources[1][3],
    indice:"Résume ce dossier pour…",action:"Insérer dans la note",suite:"Finaliser la note",blocs:synthese,
    suggestions:["options","risques","pages"],
    ingredients:[
      {id:"pour",libelle:"Pour qui",motifs:[/\b(karim|manager|direction|responsable)\b/],suggestion:"Prépare une note pour Karim."},
      {id:"decision",libelle:"Décision",motifs:[/\b(decision|decid\w*|tranch\w*|arbitr\w*|etendre|generalis\w*|recommand\w*|choisir)\b/],retrait:[/sans (?:decision|recommandation)/],suggestion:"Propose une décision."},
      {id:"pages",libelle:"Pages citées",motifs:[/\b(sources?|citations?|cit(?:e|er|ez|ant|ees?)|references?|renvois?|sourc(?:e|er|ez))\b/,/\b(indique|mentionne|donne|avec|ajoute|precise|renvoie aux) (?:les |la |des |numeros de )?pages?\b/],
        retrait:[/\b(?:sans|pas|plus|retire|enleve|supprime|omets) (?:les |de |des |la |aucune |mes |ces |aux |les numeros de )?(?:sources?|pages?|cit\w*|references?|renvois?)\b/,/\bne (?:cite|source|mentionne|indique) (?:pas|plus)\b/],
        suggestion:"Cite les pages."},
      {id:"options",libelle:"Deux options",motifs:[/\b(options?|alternatives?|scenarios?|choix|possibilites?|comparer?|comparaison)\b/],retrait:[/\b(sans|retire|supprime|pas de) (les )?options?\b/],suggestion:"Compare deux options."},
      {id:"risques",libelle:"Vigilance",motifs:[/\b(vigilance|risques?|limites?|attention|obstacles?|freins?)\b/],retrait:[/\b(sans|retire|supprime|pas de) (les )?risques?\b/],suggestion:"Ajoute les points de vigilance."},
      {id:"format",groupe:"presentation",libelle:"En puces",motifs:[/\b(puces?|liste|tirets?|bullets?)\b/],suggestion:"Présente les faits en puces."},
      {id:"table",groupe:"presentation",libelle:"En tableau",motifs:[/\b(tableau|colonnes?)\b/],suggestion:"Présente les faits en tableau."}
    ]
  }]
});
