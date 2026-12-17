"use strict";

(() => {
  const {el, bouton, ouvrir, choix} = Courrier;
  if (!readPlacement()) KenloEngine.loadDemoProfile();
  const parcours = Parcours.creer(document.querySelector("main"), {
    titre:"Préparer la réponse",
    scene:"Tu prépares les réponses de l’équipe livraison. Le fournisseur propose deux horaires et ton équipe attend une consigne. Donne la disponibilité du quai à l’Assistant et compare son brouillon à un exemple, sans rien envoyer. Tu réussis si tu demandes un accord précis et indiques ce qui reste à confirmer.",
    stamp:EMILE_JOUABLES["m-reformule"].stamp
  });
  const {zone} = parcours;
  const reprendre = Courrier.monter(zone, parcours, ({intention, texte}) => {
    zone.append(bouton("Comparer avec l’exemple", () => comparer(intention, texte)));
  });

  function comparer(intention, texte) {
    const comparaison = el("div", null, "comparaison");
    const question = el("div");
    question.append(el("strong", "Ta question"), el("p", texte.slice(texte.indexOf("Pouvez"), texte.indexOf("?") + 1)));
    comparaison.append(question, el("div", "Exemple · Pouvez-vous confirmer la livraison à 16 h ?"));
    zone.replaceChildren(comparaison);
    if (intention !== "accord") {
      zone.append(el("p", "Tu sauras si le message a été lu. L’heure restera à réserver."),
        bouton("Changer la demande", reprendre));
      ouvrir(comparaison);
      return;
    }

    const exemple = el("div", "Exemple uniquement · Le fournisseur répond “Je réserve 16 h.”", "parcours-source");
    const dossier = el("strong", "Ton dossier · Brouillon sans envoi");
    const consigne = el("section");
    zone.append(el("p", "Les deux questions demandent de réserver 16 h."), exemple, dossier, consigne);
    function preparer(cible) {
      parcours.etape(3);
      consigne.replaceChildren();
      choix(consigne, "Quelle ligne préparer pour ton équipe ?", {
        confirme:"16 h confirmé", attente:"16 h envisagé, accord attendu"
      }, (statut, retour, actions) => {
        const attente = statut === "attente";
        const ligne = attente ? "16 h envisagé, accord attendu" : "16 h confirmé";
        retour.textContent = ligne;
        actions.append(bouton("Vérifier ma consigne", () => {
          if (!exemple.querySelector("strong")) exemple.append(el("strong", "Accord reçu"));
          consigne.replaceChildren(el("p", ligne));
          const regle = intention === "accord" && attente;
          const issue = parcours.constater({
            regle,
            message:regle ? "Fiche prête · Accord demandé dans le brouillon, aucun créneau réservé."
              : "Seul l’exemple contient un accord. Ton brouillon n’est pas parti.",
            acquis:"Tu sais maintenant faire rédiger une demande précise et distinguer un accord demandé d’un accord reçu.",
            modele:"À partir de [offre] et de [contrainte], rédige une question pour faire confirmer [heure]. Prépare une ligne pour [équipe] en précisant ce qui reste à confirmer."
          });
          if (regle) Courrier.essai(parcours);
          else issue.append(bouton("Revoir ma consigne", () => preparer()));
        }));
      }, cible);
    }
    preparer(comparaison);
  }
})();
