"use strict";

window.Courrier = (() => {
  function el(tag, texte, classe) {
    const n = document.createElement(tag);
    if (texte) n.textContent = texte;
    if (classe) n.className = classe;
    return n;
  }

  function bouton(texte, action, secondaire = false) {
    const b = el("button", texte, secondaire ? "second" : "");
    b.type = "button";
    b.onclick = action;
    return b;
  }

  function ouvrir(n) {
    n.tabIndex = -1;
    n.focus();
    n.scrollIntoView({block:"nearest"});
  }

  function choix(zone, question, options, appliquer, cible) {
    const groupe = el("fieldset");
    const titre = el("legend", question);
    groupe.append(titre);
    const retour = el("div");
    retour.setAttribute("role", "status");
    const actions = el("div");
    for (const [valeur, texte] of Object.entries(options)) {
      const ligne = el("label");
      const radio = el("input");
      radio.type = "radio";
      radio.name = "courrier";
      radio.value = valeur;
      radio.autocomplete = "off";
      radio.onchange = () => {
        actions.replaceChildren();
        appliquer(valeur, retour, actions);
      };
      ligne.append(radio, el("span", texte), el("strong", "✓ Choisi"));
      groupe.append(ligne);
    }
    zone.append(groupe, retour, actions);
    ouvrir(cible || titre);
  }

  function monter(zone, parcours, suite) {
    const offre = "Fournisseur · Nous pouvons livrer à 9 h ou à 16 h. Quelle heure vous convient ?";
    const note = "Note interne · Quai libre à 16 h";
    const lue = "Note lue par l’Assistant · Aucun fichier joint au mail";
    const demande = "Réponds au fournisseur que le quai est libre à 16 h.";
    const papier = el("div", null, "parcours-source");
    papier.append(el("strong", note), el("p", "Seule l’heure figurera dans le mail."),
      bouton("Donner la note à l’Assistant", reprendre));
    zone.replaceChildren(el("strong", "Déjà lu par l’Assistant"), el("p", offre), papier);

    function reprendre() {
      parcours.etape(2);
      const confirmation = el("p", lue);
      zone.replaceChildren(el("p", offre), el("div", note, "parcours-source"),
        confirmation, el("strong", "Ta demande à l’Assistant"), el("p", demande));
      choix(zone, "Quelle réponse attends-tu du fournisseur ?", {
        lecture:"Un accusé de lecture", accord:"Un accord pour 16 h"
      }, (intention, retour, actions) => {
        const instruction = intention === "accord"
          ? "Demande de confirmer la livraison à cette heure." : "Demande un accusé de lecture.";
        retour.textContent = instruction;
        actions.append(bouton("Rédiger le mail", () => rediger(intention, instruction)));
      }, confirmation);
    }

    function rediger(intention, instruction) {
      parcours.etape(3);
      zone.replaceChildren(el("strong", "Offre + disponibilité → un mail prêt à relire"));
      const source = el("div");
      source.append(el("p", offre), el("p", note), el("p", instruction));
      const resultat = el("div");
      const corps = el("p", "Bonjour, le quai est libre à ");
      corps.append(el("u", "16 h"), ". Pouvez-vous ");
      if (intention === "accord") corps.append(el("u", "confirmer"), " la livraison à cette heure ? Merci !");
      else corps.append("me ", el("u", "dire"), " si vous avez ", el("u", "lu"), " ce message ? Merci !");
      resultat.append(el("strong", "À · Fournisseur"), el("p", "Objet · Livraison"),
        el("small", "Brouillon · Rien envoyé"), corps);
      parcours.produire(source, resultat);
      zone.append(bouton("Modifier ce choix", reprendre, true));
      suite({intention, texte:corps.textContent});
    }
    return reprendre;
  }

  function essai(parcours) {
    const bloc = parcours.essai([
      "Nouvelle livraison · Offre à 9 h ou 17 h. Le quai ouvre à 15 h. Quelle heure faire confirmer ?",
      "Avant la réponse, quel statut annoncer ?"
    ], [["9 h", "15 h", "17 h"], ["Confirmé", "En attente"]], ([heure, statut], premier) => {
      const erreurs = [];
      if (heure === "9 h") erreurs.push("À 9 h, le quai est fermé.");
      if (heure === "15 h") erreurs.push("Le fournisseur ne propose pas 15 h.");
      if (statut === "Confirmé") erreurs.push("Une demande ne réserve pas le quai.");
      if (premier) bloc.dataset.premierEssai = erreurs.length ? "erreur" : "reussi";
      return [...erreurs, "17 h est possible. L’accord reste à obtenir."].join(" ");
    });
    return bloc;
  }

  return {monter, essai, el, bouton, choix, ouvrir};
})();
