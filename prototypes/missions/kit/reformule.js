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
  const stamp = EMILE_JOUABLES["m-reformule"].stamp;
  if (!readPlacement()) KenloEngine.loadDemoProfile();
  KenloEngine.recordMissionStart(stamp);
  const dossier = document.querySelector("#dossier");
  const fin = document.querySelector("#fin");
  const revanche = document.querySelector("#revanche");
  const copier = document.querySelector("#copier");
  const modele = document.querySelector("#modele");
  ajusterChampMail(modele);
  let participe = false;
  copier.onclick = async ()=>{
    try {
      await navigator.clipboard.writeText(modele.value);
      copier.textContent = "Modèle copié";
    } catch {
      modele.focus();
      modele.select();
      copier.textContent = "Sélection prête à copier";
    }
  };
  revanche.onclick = ()=>jouer(17);
  jouer(16);

  function jouer(heure) {
    const note = heure===16 ? "Quai libre à 16 h" : "Le quai ouvre à 15 h";
    const offre = "Fournisseur · 9 h ou "+heure+" h ?";
    const fournisseur = {
      nom:"Fournisseur", sujet:"Quel créneau de livraison ?",
      message:"Nous avons encore deux créneaux libres, à 9 h et à "+heure+" h. Lequel vous convient ?",
      contexte:note, apresEnvoi:envoye,
      intentions:[["info","J’informe seulement"],["vague","Un accord sans heure"],
        ["9","Un accord pour 9 h"],[String(heure),"Un accord pour "+heure+" h"]]
    };
    if (heure===17) fournisseur.intentions.push(["15","Un accord pour 15 h"]);
    const reception = {
      nom:"Réception", sujet:"Préparation du quai",
      message:"Quand devons-nous préparer le quai ?", contexte:"En attente de nouvelles.",
      intentions:[["attente","Le créneau reste ouvert"],["ok","La livraison est confirmée"]],
      apresEnvoi:prevenu
    };
    fournisseur.boite = reception.boite = [fournisseur,reception];
    const etat = {};
    const externe = element("div");
    const suite = element("div",null,"suite");
    const suivi = element("div",null,"suite");
    let confirme = false, interne, brouillon;
    fin.hidden = true;
    revanche.hidden = heure===17;
    dossier.replaceChildren(externe,suivi,suite);
    const inserer = Messagerie.etape(externe,etat,fournisseur,prevenir);
    const intention = composerMail(heure,inserer);
    progres(0);
    if (heure===17) {
      const titre = element("h2","Revanche · nouvelle offre");
      titre.tabIndex = -1;
      dossier.prepend(titre);
      titre.focus();
    }

    function progres(n) {
      objectif({objectif:offre+" · "+note,unites:2},n);
    }
    function actions(zone,texte,...boutons) {
      const titre = element("h3",texte);
      titre.tabIndex = -1;
      const ligne = element("div",null,"puces");
      ligne.append(...boutons);
      zone.replaceChildren(titre,ligne);
      titre.focus();
    }
    function envoye(mail,{recevoir,reprendre,suivant}) {
      const issue = mail.retouche ? mail.intention : intention();
      const mention = mail.retouche ? " · résultat déclaré" : "";
      mail.etat = (issue==="info" ? "Information envoyée" : "Confirmation demandée")+mention;
      confirme = false;
      reception.contexte = "Aucun accord reçu.";
      progres(1);
      const reprendreFournisseur = ()=>{
        conserver();
        fin.hidden = true;
        suite.replaceChildren();
        suivi.replaceChildren();
        externe.hidden = suivi.hidden = false;
        etat.envois.length = 0;
        reception.contexte = "En attente de nouvelles.";
        progres(0);
        reprendre();
      };
      const ouvrir = bouton("Ouvrir la réponse du fournisseur",()=>{
        ouvrir.remove();
        confirme = issue===String(heure);
        if (confirme) {
          reception.contexte = "Accord reçu pour "+heure+" h.";
          // Le mail envoyé garde « Confirmation demandée » ; seul le titre de la suite annonce l'accord.
          const titre = suivi.querySelector("h3");
          if (titre) titre.textContent = "Accord reçu · "+heure+" h"+mention;
        }
        const refus = issue==="15" ? "Je ne propose pas 15 h. " :
          issue==="9" ? "9 h ne convient pas à votre quai. " : "";
        recevoir((confirme ? "Confirmé · Je réserve "+heure+" h." :
          refus+"Quel créneau dois-je réserver ?")+mention);
      });
      actions(suivi,mail.etat,ouvrir,bouton("Prévenir la réception",suivant),
        bouton("Reprendre le fournisseur",reprendreFournisseur,"second"));
    }

    // Conserver une retouche interne même si l’offre est rejouée entre-temps.
    function conserver() {
      if (!interne) return;
      const champ = interne.querySelector("textarea");
      brouillon = champ.value!==champ.defaultValue ? champ.value : undefined;
      interne.remove();
      interne = null;
    }
    function prevenir() {
      externe.hidden = suivi.hidden = true;
      interne = element("div");
      suite.before(interne);
      const rediger = Messagerie.etape(interne,etat,reception);
      rediger(confirme ? "Bonjour, le fournisseur confirme la livraison à "+heure+" h. Préparez le quai pour cette heure." :
        "Bonjour, la livraison reste à confirmer. Je vous préviendrai dès que le créneau sera fixé.");
      if (brouillon!==undefined) {
        rediger.champ.value = brouillon;
        rediger.champ.oninput();
        rediger.champ.before(element("p","Ta retouche est conservée. Vérifie-la avec l’état du dossier.","pense"));
      }
      const mail = etat.envois[0];
      actions(suite,mail.etat+" · "+reception.contexte,
        retourFournisseur());
      rediger.champ.focus();
    }
    function retourFournisseur() {
      return bouton("Retour au fournisseur",()=>{
        conserver();
        fin.hidden = true;
        etat.envois.length = 1;
        progres(1);
        externe.hidden = suivi.hidden = false;
        suite.replaceChildren();
        suivi.querySelector("h3").focus();
      },"second");
    }
    function prevenu(mail,{reprendre}) {
      const annonce = mail.retouche ? mail.intention==="ok" : confirme;
      const declare = mail.retouche && !etat.envois[0].retouche;
      const constat = annonce && !confirme ? "Tu annonces une livraison sans avoir reçu d’accord." :
        !annonce && confirme ? "Tu laisses l’équipe en attente malgré l’accord reçu." :
        confirme ? "La réception connaît le créneau convenu." : "La réception sait que le créneau reste ouvert.";
      progres(2);
      if (!participe) {
        participe = true;
        KenloEngine.recordMissionResult({stamp,score:1,total:1,earned:true});
      }
      fin.hidden = false;
      actions(suite,etat.envois[0].etat+(declare ? " · résultat déclaré" : "")+" · "+constat,
        bouton("Corriger la réception",()=>{
          fin.hidden = true;
          progres(1);
          etat.envois.length = 1;
          reprendre();
          suite.replaceChildren(element("h3",etat.envois[0].etat+" · "+reception.contexte),retourFournisseur());
        },"second"),retourFournisseur());
    }
  }
}
