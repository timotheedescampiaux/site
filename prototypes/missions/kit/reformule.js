"use strict";
const boite = [
  {
    nom:"Mme Ferrand",sujet:"Toujours rien…",
    message:"Le colis devait arriver hier. Je ne peux plus attendre sans nouvelles. Où en est ma commande ?",
    contexte:"Le colis est parti ce matin. Tu peux envoyer le suivi avant midi.",
    destinataire:[/fer+an/,"cliente","madame"], sujetCle:["retard","colis","suivi","midi"],
    detail:"Le colis est parti ce matin.", engagement:"Je vous envoie le suivi avant midi.",
    intention:"Rassure-la et propose un suivi.", chaleur:"Je suis désolé pour cette attente."
  },
  {
    nom:"Karim",sujet:"Un point avant la réunion ?",
    message:"Tu as deux minutes pour me dire où en est le dossier ? Je dois répartir le travail.",
    contexte:"Le devis est prêt. Il manque le feu vert de Karim avant l’envoi.",
    destinataire:["karim","manager","responsable"], sujetCle:["devi","dossier","feu vert"],
    detail:"Le devis est prêt.", engagement:"Tu me donnes ton feu vert pour l’envoyer ?",
    intention:"Demande sa validation.", chaleur:"Merci de prendre le relais !"
  },
  {
    nom:"Fournisseur",sujet:"Quel créneau de livraison ?",
    message:"Nous avons encore deux créneaux libres, à 9 h et à 16 h. Lequel vous convient ?",
    contexte:"Le quai est libre à 16 h. Demande une confirmation.",
    destinataire:["fourni","prestataire"], sujetCle:["quai","16","creneau"],
    detail:"Le quai sera libre à 16 h.", engagement:"Pouvez-vous confirmer la livraison à 16 h ?",
    intention:"Choisis 16 h et demande confirmation.", chaleur:"Merci pour votre souplesse !"
  }
];
for (const [index,m] of boite.entries()) {
  const qui = ["Mme Ferrand","Karim",""][index];
  const generique = ["Je reviens vers vous au sujet de votre commande.","Je fais le point sur le dossier.","Je reviens vers vous pour la livraison."][index];
  const suite = ["Je vous tiens au courant dès que possible.","Je te tiens au courant.",""][index];
  const rediger = (ids,court=false)=>{
    const salut = ids.includes("formel") && index===0 ? "Madame," :
      "Bonjour"+(qui && ids.includes("qui")?" "+qui:"")+",";
    const corps = [ids.includes("formel")?["Je vous prie de bien vouloir excuser ce retard.","Voici le point demandé.","Je vous remercie pour votre proposition."][index]:ids.includes("ton")?m.chaleur:"",
      ids.includes("contexte")?m.detail:court?"":generique,
      index===2 && ids.includes("contexte")?"Pouvez-vous confirmer ce créneau ?":
        ids.includes("but") || ids.includes("contexte")?m.engagement:suite].filter(Boolean);
    return salut+"\n"+corps.join(" ")+(court?"":"\n"+(index===1?"À tout à l’heure !":"Bien cordialement"));
  };
  Object.assign(m,{
    boite,consigne:"Réponds à "+(index===2?"ton fournisseur":m.nom)+". Ajuste le texte avant l’envoi.",
    indice:"Écris un mail pour…",defaut:"Rédige une réponse.",action:"Insérer",
    conseil:"Tu peux préciser le ton ou demander plus court.",
    ingredients:[
      {id:"qui",libelle:"Destinataire",motifs:m.destinataire,suggestion:"Réponds à "+(index===2?"mon fournisseur":m.nom)+".",effet:index===2?"La réponse garde le vouvoiement.":"La réponse s’adresse à "+qui+"."},
      {id:"contexte",libelle:"Contexte",motifs:m.sujetCle,suggestion:m.contexte,effet:"Le détail concret donne une prochaine étape."},
      {id:"but",libelle:"Intention",motifs:["rassur","propos","valid","confirm","demand","excuse"],suggestion:m.intention},
      {id:"ton",groupe:"registre",libelle:"Plus chaleureux",motifs:[/chal+eu?r+eu/,"aimable","amical","sympa","empath","bienveil","humain","cordial"],suggestion:"Adopte un ton chaleureux.",effet:"Le ton chaleureux ajoute une attention personnelle."},
      {id:"formel",groupe:"registre",libelle:"Plus formel",motifs:["formel",/profes+ion/,"soutenu","poli","sobre"],suggestion:"Garde un ton professionnel.",effet:"La formulation est plus formelle."},
      {id:"court",libelle:"Plus court",motifs:["court","plus cour","bref","concis","raccour","synthétique","2 phrases"],suggestion:"Fais plus court.",effet:"La version courte va droit au but."}
    ],
    reponses:[{texte:ids=>rediger(ids)}],
    relances:[{si:["court"],adapter:(_,ids)=>rediger(ids,true)}]
  });
}
missionV2({
  id:"m-reformule",stamp:"Plume fidèle",titre:"Ton mail, en mieux, en une minute",
  objectif:"Réponds aux 3 mails avant la réunion de 10 h",app:Messagerie,etapes:boite,
  lecon:"Le destinataire et l’action attendue guident le brouillon. La dernière retouche te permet de garder ta voix."
});
