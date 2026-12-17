"use strict";

(() => {
  const el = id => document.getElementById(id);
  const stamp = EMILE_JOUABLES["m-reformule"].stamp;
  if (!readPlacement()) KenloEngine.loadDemoProfile();
  KenloEngine.recordMissionStart(stamp);
  let heure = 16, termine = false;
  let initial, issue, declare, confirme, proposition;

  function ajuster(champ) {
    champ.style.height = "auto";
    champ.style.height = champ.scrollHeight + 2 + "px";
  }
  function afficher(id) {
    const bloc = el(id);
    bloc.hidden = false;
    bloc.querySelectorAll("textarea").forEach(ajuster);
    bloc.querySelector("h2").focus({preventScroll:true});
    bloc.scrollIntoView();
  }
  for (const champ of document.querySelectorAll("textarea")) {
    champ.addEventListener("input", () => ajuster(champ));
    new ResizeObserver(([entry]) => {
      if (entry.contentRect.width && champ.largeur !== entry.contentRect.width) {
        champ.largeur = entry.contentRect.width;
        ajuster(champ);
      }
    }).observe(champ);
  }

  el("composer").onclick = () => {
    el("essai").hidden = true;
    afficher("recette");
  };
  const but = () => document.querySelector("[name=but]:checked")?.value;
  const joint = () => el("piece").checked;
  function creneau() {
    if (heure === 17) return el("creneau").value;
    return joint() ? "16" : "";
  }
  el("recette").onchange = () => {
    if (!but()) return;
    el("choixHeure").hidden = heure !== 17 || but() !== "accord";
    const objet = heure === 17 && creneau() ? "la livraison à " + creneau() + " h" : "un créneau";
    const action = but() === "accord" ? "demande-lui de confirmer " + objet :
      joint() ? "informe-le de nos disponibilités" : "accuse réception de son message";
    el("demande").textContent = "Réponds au fournisseur à partir de son offre. " +
      (joint() ? "En tenant compte de la note jointe, " : "Avec la seule offre, ") + action + ".";
    el("inserer").disabled = false;
  };

  function rediger() {
    const contrainte = heure === 16 ? "Le quai est libre à 16 h." : "Le quai ouvre à 15 h.";
    const info = joint() ? contrainte : "Nous avons bien reçu vos deux propositions.";
    const accord = creneau() ? " Pouvez-vous confirmer la livraison à " + creneau() + " h ?" :
      " Pouvez-vous confirmer un créneau ?";
    return "Bonjour,\n" + info + (but() === "accord" ? accord : "") + "\nMerci !";
  }

  const mail = el("mail"), interne = el("interne");
  function verifierMail() {
    el("precision").hidden = mail.value === initial;
    el("envoyer").disabled = !mail.value.trim() || (!el("precision").hidden && !el("intention").value);
  }
  mail.oninput = () => {
    el("intention").value = "";
    verifierMail();
  };
  el("intention").onchange = verifierMail;
  el("inserer").onclick = () => {
    const nouveau = rediger();
    if (initial && nouveau !== initial && mail.value !== initial &&
        !window.confirm("Remplacer ton texte retouché par le nouveau brouillon ?")) return;
    if (nouveau !== initial) {
      initial = nouveau;
      mail.value = initial;
      el("intention").replaceChildren(new Option("Précise ton intention", ""),
        new Option("J’informe seulement", "info"), new Option("Un accord sans heure", "vague"),
        new Option("Un accord pour 9 h", "9"), new Option("Un accord pour " + heure + " h", String(heure)));
      if (heure === 17) el("intention").add(new Option("Un accord pour 15 h", "15"));
    }
    verifierMail();
    el("recette").hidden = true;
    afficher("apercu");
  };
  el("modifier").onclick = () => {
    el("apercu").hidden = true;
    afficher("recette");
  };

  function verifierInterne() {
    el("declaration").hidden = interne.value === proposition;
    el("prevenir").disabled = !interne.value.trim() || (!el("declaration").hidden && !el("annonce").value);
  }
  interne.oninput = () => {
    el("annonce").value = "";
    verifierInterne();
  };
  el("annonce").onchange = verifierInterne;
  function reception() {
    const retouche = proposition !== undefined && interne.value !== proposition;
    proposition = confirme ? "Bonjour, le fournisseur confirme la livraison à " + heure + " h. Préparez le quai pour cette heure." :
      "Bonjour, la livraison reste à confirmer. Je vous préviendrai dès que le créneau sera fixé.";
    if (!retouche) interne.value = proposition;
    el("actualite").textContent = retouche ? "Ta retouche est conservée. Vérifie-la avec l’état du dossier." : "";
    verifierInterne();
    ajuster(interne);
  }

  el("envoyer").onclick = () => {
    declare = mail.value !== initial;
    issue = declare ? el("intention").value : but() === "info" ? "info" : creneau() || "vague";
    confirme = false;
    el("etat").textContent = (issue === "info" ? "Information envoyée" : "Confirmation demandée") +
      (declare ? " · résultat déclaré" : "");
    el("envoi").textContent = mail.value;
    el("ouvrir").hidden = false;
    el("reponse").hidden = el("apercu").hidden = true;
    reception();
    afficher("suite");
  };
  el("ouvrir").onclick = () => {
    confirme = issue === String(heure);
    const reponse = confirme ? "Confirmé · Je réserve " + heure + " h." :
      issue === "15" ? "Je ne propose pas 15 h. Quel créneau dois-je réserver ?" :
      issue === "9" ? "9 h ne convient pas à votre quai. Quel créneau dois-je réserver ?" :
      "Quel créneau dois-je réserver ?";
    el("reponse").textContent = "Fournisseur · réponse simulée" + (declare ? " · résultat déclaré" : "") + " — " + reponse;
    el("reponse").hidden = false;
    el("ouvrir").hidden = true;
    el("reponse").tabIndex = -1;
    el("reponse").focus();
    reception();
  };
  el("reprendre").onclick = () => {
    el("suite").hidden = el("fin").hidden = true;
    afficher("apercu");
  };

  el("prevenir").onclick = () => {
    const manuel = interne.value !== proposition;
    const annonce = manuel ? el("annonce").value === "ok" : confirme;
    el("constat").textContent = (manuel || declare ? "Résultat déclaré · " : "") +
      (annonce && !confirme ? "Tu annonces une livraison sans avoir reçu d’accord. Reprends le dossier." :
       !annonce && confirme ? "Tu laisses l’équipe en attente alors que le fournisseur a donné son accord." :
       confirme ? "La réception connaît le créneau convenu." : "La réception sait que le créneau reste ouvert.");
    if (!termine) {
      termine = true;
      KenloEngine.recordMissionResult({stamp, score:1, total:1, earned:true});
    }
    afficher("fin");
  };
  el("revanche").onclick = () => {
    heure = 17;
    initial = proposition = undefined;
    interne.value = "";
    el("offre").textContent = "Fournisseur · 9 h ou 17 h ?";
    el("note").textContent = "Le quai ouvre à 15 h";
    el("tour").textContent = "Revanche · Avec tes mots";
    el("choixHeure").hidden = true;
    el("aide").open = false;
    el("jet").value = el("demande").textContent = "";
    for (const choix of document.querySelectorAll("input")) choix.checked = false;
    el("inserer").disabled = true;
    el("exemple").hidden = el("suite").hidden = el("fin").hidden = el("revanche").hidden = true;
    afficher("essai");
  };
  el("copier").onclick = async () => {
    try {
      await navigator.clipboard.writeText(el("modele").value);
      el("copier").textContent = "Modèle copié";
    } catch {
      el("modele").focus();
      el("modele").select();
      el("copier").textContent = "Sélection prête à copier";
    }
  };
})();
