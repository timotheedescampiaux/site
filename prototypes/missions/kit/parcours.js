"use strict";
window.Parcours = (() => {
  const phases = ["Choisis ce qui compte", "Fais produire", "Utilise le résultat"];

  function noeud(tag, texte, classe) {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texte != null) el.textContent = texte;
    return el;
  }

  function montrer(el) {
    el.tabIndex = -1;
    el.focus();
    el.scrollIntoView({block:"nearest"});
  }

  function copie(modele) {
    const bloc = noeud("details");
    const champ = noeud("textarea");
    champ.readOnly = true;
    champ.value = modele;
    champ.rows = 6;
    champ.setAttribute("aria-label", "Modèle");
    const retour = noeud("div");
    retour.setAttribute("role", "status");
    const bouton = noeud("button", "Copier le modèle", "second");
    bouton.type = "button";
    bouton.onclick = async () => {
      try {
        await navigator.clipboard.writeText(modele);
        retour.textContent = "Modèle copié";
      } catch {
        champ.focus();
        champ.select();
        retour.textContent = "Sélectionne le texte pour le copier.";
      }
    };
    bloc.append(noeud("summary", "Modèle"), champ, bouton, retour);
    return bloc;
  }

  function creer(racine, {titre, scene, stamp}) {
    const zone = noeud("div", null, "parcours-travail");
    const compteur = noeud("h2", null, "parcours-etape");
    const statut = noeud("div");
    statut.setAttribute("role", "status");
    statut.append(compteur);
    const recu = noeud("div", null, "parcours-recu");
    const issue = noeud("div");
    const participation = noeud("p", "Participation enregistrée ", "parcours-participation");
    participation.append(noeud("strong", stamp));
    const cas = noeud("div");
    const retour = noeud("a", "Retour au bureau");
    retour.href = "../atelier/index.html";
    recu.hidden = true;
    racine.classList.add("parcours-guide");
    racine.replaceChildren(noeud("strong", "5 min · Simulation locale"), noeud("h1", titre),
      noeud("p", scene), statut, zone, recu, retour);
    let enregistre = false;
    let regleCourant = false;

    function etape(n) {
      if (![1,2,3].includes(n)) throw new RangeError("Étape attendue de 1 à 3");
      compteur.textContent = "Étape "+n+" sur 3 · "+phases[n-1];
      if (!regleCourant) recu.hidden = true;
    }

    function produire(source, resultat) {
      const bloc = noeud("div", null, "parcours-production");
      const entree = noeud("div", null, "parcours-source");
      const sortie = noeud("div", null, "parcours-resultat");
      const titreResultat = noeud("h3", "Production de l’Assistant");
      entree.append(noeud("h3", "À partir de"), source);
      sortie.append(titreResultat, resultat);
      bloc.append(entree, sortie);
      zone.append(bloc);
      montrer(titreResultat);
      return bloc;
    }

    function constater({regle, message, acquis, modele}) {
      regleCourant = regle === true;
      if (!enregistre) {
        KenloEngine.recordMissionResult({stamp, earned:true, score:regleCourant ? 1 : 0, total:1});
        enregistre = true;
      }
      const titreIssue = noeud("h2", regleCourant ? "Dossier réglé" : "À reprendre");
      issue.replaceChildren(titreIssue, noeud("p", message));
      recu.replaceChildren(issue, participation);
      if (regleCourant) {
        issue.append(noeud("p", acquis));
        recu.append(cas);
        if (modele) recu.append(copie(modele));
      }
      recu.hidden = false;
      montrer(titreIssue);
      return issue;
    }

    function essai(question, choix, verifier) {
      const questions = Array.isArray(question) ? question : [question];
      const groupes = Array.isArray(question) ? choix : [choix];
      const bloc = noeud("details", null, "parcours-essai");
      const formulaire = noeud("form");
      const valider = noeud("button", "Vérifier");
      const avis = noeud("div");
      avis.setAttribute("role", "status");
      valider.hidden = true;
      let premier = true;
      const reponses = Array(questions.length).fill(null);
      questions.forEach((texte, i) => {
        const groupe = noeud("fieldset");
        groupe.append(noeud("legend", texte));
        groupes[i].forEach(libelle => {
          const ligne = noeud("label");
          const radio = noeud("input");
          radio.type = "radio";
          radio.name = "choix-"+i;
          radio.value = libelle;
          radio.onchange = () => {
            reponses[i] = libelle;
            valider.hidden = reponses.includes(null);
            avis.replaceChildren();
          };
          ligne.append(radio, noeud("span", libelle), noeud("strong", "✓ Choisi"));
          groupe.append(ligne);
        });
        formulaire.append(groupe);
      });
      formulaire.onsubmit = e => {
        e.preventDefault();
        if (reponses.includes(null)) return;
        const resultat = verifier(Array.isArray(question) ? reponses.slice() : reponses[0], premier);
        premier = false;
        avis.textContent = resultat;
        montrer(avis);
      };
      formulaire.append(valider, avis);
      bloc.append(noeud("summary", "Essaie sans modèle"), formulaire);
      cas.replaceChildren(bloc);
      return bloc;
    }

    etape(1);
    KenloEngine.recordMissionStart(stamp);
    return {zone, etape, produire, constater, essai};
  }
  return {creer};
})();
