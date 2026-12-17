"use strict";

// Compatibilité avec les consommateurs historiques de simulation.js sans DOM.
// La messagerie du navigateur ne charge plus ce moteur.
if (typeof document==="undefined") {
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
  missionV2({etapes:boite});
} else lancerMessagerie();

function lancerMessagerie() {
  const {el, bouton, ouvrir, choix} = Courrier;
  if (!readPlacement()) KenloEngine.loadDemoProfile();
  const parcours = Parcours.creer(document.querySelector("main"), {
    titre:"Organiser la livraison",
    scene:"Tu coordonnes les livraisons et la réception doit savoir quand préparer le quai. Le fournisseur propose deux horaires. Donne la disponibilité du quai à l’Assistant pour qu’il rédige la réponse, puis fais-lui préparer la consigne pour l’équipe. Tu réussis quand le fournisseur a réservé une heure possible et que la réception connaît cette heure.",
    stamp:EMILE_JOUABLES["m-reformule"].stamp
  });
  // Le bureau force parfois la variante sans la transmettre dans le lien.
  // Ne reporter que ce choix explicite, sans modifier le tirage du navigateur.
  const origine = new URL(document.referrer || location.href);
  if (new URLSearchParams(location.search).get("variante")==="logiciel" ||
      (origine.origin===location.origin && /\/atelier\/(index\.html)?$/.test(origine.pathname) &&
       origine.searchParams.get("variante")==="logiciel")) {
    for (const lien of document.querySelectorAll('a[href="../atelier/index.html"]')) {
      lien.search = "?variante=logiciel";
    }
  }
  const {zone} = parcours;
  const fil = el("details");
  fil.append(el("summary", "Échanges passés"));
  zone.before(fil);
  fil.hidden = true;

  function archiver(destinataire, texte) {
    fil.hidden = false;
    fil.open = false;
    fil.append(el("strong", destinataire), el("p", texte));
  }

  const reprendre = Courrier.monter(zone, parcours, ({intention, texte}) => {
    zone.append(bouton("Envoyer au fournisseur", () => {
      archiver("À · Fournisseur", texte);
      const nouveau = el("h3", "Nouveau message du fournisseur");
      zone.replaceChildren(el("p", "Demande envoyée · En attente"), nouveau,
        bouton("Lire sa réponse", () => lire(intention === "accord")));
      ouvrir(nouveau);
    }));
  });

  function lire(accord) {
    const reponse = accord ? "Je réserve 16 h." : "Message lu. Aucun créneau réservé.";
    archiver("Fournisseur", reponse);
    function annoncer() {
      parcours.etape(3);
      zone.replaceChildren(el("strong", "Fournisseur"), el("p", reponse, "parcours-source"));
      choix(zone, "Que peux-tu annoncer à la réception ?", {
        confirme:"Horaire confirmé", attente:"Accord en attente"
      }, (statut, retour, actions) => {
        const confirme = statut === "confirme";
        retour.replaceChildren(el("strong", "Ta demande à l’Assistant"),
          el("p", "À partir de la réponse du fournisseur, rédige une consigne pour la réception."),
          el("p", confirme ? "Annonce la réservation." : "Signale que l’accord manque."));
        actions.append(bouton("Rédiger la consigne", () => rediger(confirme)));
      });
    }

    function rediger(confirme, rectification = false) {
      parcours.etape(3);
      zone.replaceChildren();
      const mail = el("div");
      const corps = el("p", confirme ? "Le fournisseur a confirmé la livraison à " : "Livraison envisagée à ");
      corps.append(el("u", "16 h"), confirme ? ". Préparez le quai pour cette heure."
        : ". Attendez la confirmation avant de préparer le quai.");
      mail.append(el("strong", "À · Réception"), el("p", "Objet · Préparation du quai"), corps);
      parcours.produire(el("p", reponse), mail);
      if (!rectification) zone.append(bouton("Modifier ce choix", annoncer, true));
      zone.append(bouton("Envoyer à la réception", () => {
        archiver("À · Réception", corps.textContent);
        zone.replaceChildren(el("p", reponse, "parcours-source"), mail);
        const regle = accord && confirme;
        const message = accord
          ? (confirme ? "Réception prévenue · L’équipe préparera le quai à 16 h." : "Le fournisseur a réservé 16 h, mais l’équipe attend encore.")
          : (confirme ? "L’équipe prépare le quai à 16 h sans réservation." : "L’équipe attend. Le créneau reste à réserver.");
        const issue = parcours.constater({
          regle, message,
          acquis:"Tu sais maintenant faire rédiger une demande d’accord puis transformer la réponse en consigne pour ton équipe.",
          modele:"À partir de [offre] et de [disponibilité], demande confirmation de [heure]. À réception de la réponse, rédige pour [équipe] la consigne correspondant au statut réel de l’accord."
        });
        if (regle) Courrier.essai(parcours);
        else if (accord) issue.append(bouton("Corriger la consigne", annoncer));
        else if (confirme) issue.append(bouton("Rectifier le message", () => rediger(false, true)));
        else issue.append(bouton("Demander une confirmation", reprendre));
      }));
    }
    annoncer();
  }
}
