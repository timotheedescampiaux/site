"use strict";
const sources = [
  ["1–10","Retours clients",6,"Sur 100 colis, 18 arrivent en retard."],
  ["11–20","Essai sur un secteur",14,"Avec le second passage, 8 retards pour 100 colis."],
  ["21–30","Budget",25,"Le second passage coûte 120 € par semaine. Plafond de 150 €."],
  ["31–40","Déploiement",37,"Un seul secteur testé. Un chauffeur de réserve est nécessaire."]
];
function synthese(ids) {
  const avec = id=>ids.includes(id);
  const page = p=>avec("pages")?" (p. "+p+")":"";
  const lignes = [
    "Délais — 18 retards sur 100"+page(6)+", contre 8 sur 100 avec un second passage"+page(14)+".",
    "Budget — 120 € par semaine pour un plafond de 150 €"+page(25)+"."
  ];
  if (avec("decision")) lignes.unshift("Décision proposée — Prolonger l’essai du second passage avant de l’étendre.");
  return (avec("pour")?"Pour Karim · Arbitrage de 14 h\n":"")+
    (avec("format")?lignes.map(l=>"• "+l).join("\n"):lignes.join(" "));
}
const citations = {id:"pages",libelle:"Pages citées",motifs:["pag","source","cit","reference","renvoi"],suggestion:"Cite les pages.",effet:"Les références permettent de retrouver les chiffres."};
missionV2({
  id:"m-synthese",stamp:"Pages à l’appui",titre:"40 pages → une page pour décider",app:DocumentPapier,
  objectif:"Prépare la note de décision pour la réunion de 14 h",
  lecon:"En nommant la décision à prendre, tu donnes un fil conducteur à la note. Les options aident à trancher.",
  etapes:[
    {
      sources,fil:"note",nom:"Note de décision",consigne:"Karim doit décider s’il étend le second passage. Demande une synthèse du dossier.",
      indice:"Résume ce dossier pour…",defaut:"Résume ce dossier.",action:"Insérer dans la note",
      suite:"Compléter la note",conseil:"Précise qui va décider et sur quoi.",
      ingredients:[
        {id:"pour",libelle:"Pour qui",motifs:["karim","manager","direction","responsable"],suggestion:"Prépare une note pour Karim.",effet:"Le destinataire figure en tête."},
        {id:"decision",libelle:"Décision",motifs:["deci","tranch","arbitr","etendre","generalis","recommand","choisir"],suggestion:"Faut-il étendre le second passage ? Propose une décision.",effet:"La recommandation ouvre la note."},
        {id:"format",libelle:"En puces",motifs:["puce","liste","point","tiret","bullet"],suggestion:"Présente les faits en puces."},
        citations
      ],
      reponses:[{texte:synthese}]
    },
    {
      sources,fil:"note",ajout:true,consigne:"Ajoute les options et les points de vigilance avant la réunion.",
      indice:"Quelles options…",defaut:"Complète la note.",action:"Ajouter à la note",suite:"Finaliser la note",
      conseil:"Demande deux options à comparer.",
      ingredients:[
        {id:"options",libelle:"Deux options",motifs:["option","alternative","scenario","choix","possibilite"],suggestion:"Compare deux options.",effet:"Deux options rendent le choix explicite."},
        {id:"risques",libelle:"Vigilance",motifs:["vigilan","risqu","limite","attention","obstacle","frein"],suggestion:"Ajoute les points de vigilance."},
        citations,
        {id:"table",libelle:"En tableau",motifs:["tableau","colonne"],suggestion:"Présente le complément en tableau."}
      ],
      reponses:[{texte:ids=>{
        const choix = ids.includes("options")?["Maintenir la tournée — Aucun surcoût, sans gain de délai attendu.",
          "Prolonger l’essai — Mesurer le gain sur un autre secteur."]:["Suite — Discuter de la poursuite de l’essai."];
        choix.push((ids.includes("risques")?"Vigilance — Un seul secteur testé. Prévoir un chauffeur de réserve.":"À prévoir — Un chauffeur de réserve.")+(ids.includes("pages")?" (p. 37)":""));
        return choix.join("\n");
      }}],
      relances:[{si:["table"],adapter:t=>"Point | Conséquence\n"+t.replace(/ — /g," | ")}]
    }
  ]
});
