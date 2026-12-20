"use strict";

(() => {
  const {scene, phases, capsule, plans, dossier, pieces, tours, note, debrief,
    transfert, fiche, incomplet} = window.AtelierVerifier;
  const {composer, evaluer} = window.AtelierRegles;
  const cle = "emile:atelier:verifier:v1";
  const feuille = document.querySelector("#feuille");
  const statut = document.querySelector("#statut");
  const memoire = document.querySelector("#memoire");
  let lecteur, cible;
  let local = true;

  function horsStockage() {
    local = false;
    memoire.hidden = false;
    memoire.textContent = "Ta progression reste disponible tant que cette page est ouverte.";
  }

  function initial() {
    return {
      phase:1, sousEtape:"capsule", index:0, demandes:[], selection:null,
      choix:{}, revision:false, participation:false, ficheVue:false,
      note:{depot:null, initial:null, courant:null},
      transfert:{depot:null, initial:null, courant:null, reprise:false}
    };
  }

  let etat = initial();
  try {
    const lu = JSON.parse(localStorage.getItem(cle));
    if (lu && Number.isInteger(lu.phase) && phases[lu.phase - 1] &&
        Array.isArray(lu.demandes) && lu.choix && lu.note && lu.transfert) {
      etat = lu;
      if (etat.ficheVue) Object.assign(etat, {phase:6, sousEtape:"fiche"});
    }
  } catch { horsStockage(); }

  function sauver() {
    if (!local) return;
    try { localStorage.setItem(cle, JSON.stringify(etat)); }
    catch { horsStockage(); }
  }

  function ajouter(parent, type, texte, classe) {
    const el = document.createElement(type);
    if (texte != null) el.textContent = texte;
    if (classe) el.className = classe;
    parent.append(el);
    return el;
  }

  function bouton(texte, action, secondaire = false, parent = feuille) {
    const el = ajouter(parent, "button", texte, secondaire ? "second" : "");
    el.type = "button";
    el.addEventListener("click", action);
    return el;
  }

  function volet(texte) {
    const el = ajouter(feuille, "details");
    ajouter(el, "summary", texte);
    return el;
  }

  function titre(texte) {
    cible = ajouter(feuille, "h2", texte);
  }

  function aller(phase, sousEtape, index = 0) {
    Object.assign(etat, {phase, sousEtape, index, selection:null});
    sauver();
    afficher(true);
  }

  function piece(parent, source, texte = source.texte) {
    const bloc = ajouter(parent, "div", null, "parcours-source");
    const entete = ajouter(bloc, "h3", source.titre);
    if (source.tableau) {
      const table = ajouter(bloc, "table");
      source.tableau.forEach((ligne, i) => {
        const tr = ajouter(table, "tr");
        ligne.forEach((valeur, j) => {
          const cellule = ajouter(tr, i && j ? "td" : "th", valeur);
          if (!i || !j) cellule.scope = i ? "row" : "col";
        });
      });
    }
    ajouter(bloc, "p", texte);
    return entete;
  }

  function production(parent, texte) {
    const bloc = ajouter(parent, "div", null, "parcours-resultat");
    ajouter(bloc, "h3", "Production de l’Assistant");
    ajouter(bloc, "p", texte);
  }

  function options(groupe, code, changer) {
    const champ = ajouter(feuille, "fieldset");
    ajouter(champ, "legend", groupe.question);
    for (const option of groupe.options) {
      const label = ajouter(champ, "label");
      const radio = ajouter(label, "input");
      radio.type = "radio";
      radio.name = groupe.id || "demande";
      radio.value = option.code;
      radio.checked = option.code === code;
      ajouter(label, "span", option.texte);
      ajouter(label, "strong", "✓ Choisi");
      radio.addEventListener("change", () => {
        changer(option.code);
        sauver();
        statut.textContent = "Choisi";
      });
    }
  }

  function question(groupe, precedent, libelle, valider) {
    const code = etat.selection || precedent;
    options(groupe, code, valeur => {
      etat.selection = valeur;
      action.hidden = false;
    });
    const action = bouton(libelle, () => valider(etat.selection || precedent));
    action.hidden = !code;
  }

  function monterCapsule(parent) {
    lecteur = window.Capsule.monter(ajouter(parent, "div"), {
      plans,
      fin() { statut.textContent = "Lire le dossier"; },
      passer() { aller(2, "demande"); }
    });
    piece(parent, pieces[0]);
  }

  function voirCapsule() {
    titre(capsule.titre);
    monterCapsule(feuille);
  }

  function revoirCapsule() {
    const rappel = volet("Revoir la capsule");
    rappel.addEventListener("toggle", () => {
      if (!rappel.isConnected) return;
      if (!rappel.open) {
        lecteur?.pause();
        return;
      }
      if (!lecteur) {
        cible = ajouter(rappel, "h2", capsule.titre);
        monterCapsule(rappel);
      } else cible = rappel.querySelector("h2");
      focaliser();
    });
  }

  function option(groupe, code) {
    return groupe.options.find(o => o.code === code);
  }

  function demande(i) {
    return option(tours[i], etat.demandes[i]);
  }

  function preparer() {
    const i = etat.index;
    if (!i) {
      titre(dossier.titre);
      ajouter(feuille, "strong", dossier.entete);
      ajouter(feuille, "p", dossier.intro);
      cible = piece(feuille, pieces[0]);
      pieces.slice(1).forEach(p => piece(feuille, p));
    } else {
      titre("Tour " + (i + 1) + " · " + tours[i].titre);
      if (i === 1) {
        piece(feuille, pieces[0]);
        production(feuille, demande(0).production.split(". ")[0] + ".");
      } else {
        piece(feuille, pieces[1]);
        piece(feuille, pieces[2]);
      }
    }
    const actions = ["Préparer la note", "Demander une vérification", "Réécrire pour les équipes"];
    question(tours[i], etat.demandes[i], actions[i], code => {
      if (etat.demandes[i] !== code) etat.demandes.splice(i, Infinity, code);
      aller(3, "tour", i);
    });
  }

  function echange(parent, i) {
    const reponse = demande(i);
    ajouter(parent, "h3", "Ta demande à l’Assistant");
    ajouter(parent, "p", reponse.texte);
    production(parent, reponse.production);
    ajouter(parent, "p", reponse.retour);
  }

  function tour() {
    const i = etat.index;
    titre("Tour " + (i + 1) + " · " + tours[i].titre);
    ajouter(feuille, "h3", "À partir de");
    (i === 1 ? [pieces[0]] : pieces).forEach(p => piece(feuille, p));
    if (i === 2) echange(feuille, 1);
    echange(feuille, i);
    const actions = ["Examiner la première phrase", "Préparer la réécriture", "Composer ma note"];
    bouton(actions[i], () => {
      if (i < 2) aller(3, "demande", i + 1);
      else {
        etat.revision = false;
        aller(3, "ligne");
      }
    });
  }

  function historique() {
    const originaux = volet("Relire le dossier");
    pieces.forEach(p => piece(originaux, p));
    const journal = volet("Revoir les échanges");
    etat.demandes.forEach((code, i) => {
      ajouter(journal, "h3", "Tour " + (i + 1) + " · " + tours[i].titre);
      echange(journal, i);
      bouton(tours[i].question, () => aller(i ? 3 : 2, "demande", i), true, journal);
    });
  }

  function modifier(i) {
    etat.revision = true;
    aller(3, "ligne", i);
  }

  function ligne() {
    const i = etat.index;
    const groupe = note.groupes[i];
    titre(note.titre);
    ajouter(feuille, "p", note.intro);
    const sources = [[0], [1], [2], [3], [0, 2], [3]];
    for (const n of sources[i]) {
      const p = pieces[n];
      piece(feuille, p, i === 3 ? p.prive : i === 5 ? p.public : p.texte);
    }
    const extrait = groupe.extraits[etat.demandes[2]];
    if (extrait) production(feuille, extrait);
    question(groupe, etat.choix[groupe.id], "Inscrire cette ligne", code => {
      etat.choix[groupe.id] = code;
      aller(3, "retour", i);
    });
    if (i || etat.revision) documentNote(etat.choix, note.apercu);
  }

  function retour() {
    const i = etat.index;
    const groupe = note.groupes[i];
    titre(groupe.question);
    documentNote(etat.choix, note.apercu);
    ajouter(feuille, "p", option(groupe, etat.choix[groupe.id]).retour);
    if (etat.revision || i === note.groupes.length - 1) {
      bouton("Relire ma note", () => aller(3, "apercu"));
    } else bouton("Ligne suivante", () => aller(3, "ligne", i + 1));
    bouton("Modifier cette ligne", () => aller(3, "ligne", i), true);
  }

  function documentNote(choix, libelle, parent = feuille) {
    const bloc = ajouter(parent, "div", null, "document");
    ajouter(bloc, "h3", libelle);
    ajouter(bloc, "p", composer(note.groupes, choix).join(" "));
  }

  function apercu() {
    titre(note.destinataire);
    const bloc = ajouter(feuille, "div", null, "document apercu");
    composer(note.groupes, etat.choix).forEach((texte, i) => {
      ajouter(bloc, "p", texte);
      bouton("Modifier cette ligne", () => modifier(i), true, bloc);
    });
    bouton("Déposer la note", () => deposer("note", bloc));
  }

  function deposer(cas, bloc) {
    const autonome = cas === "transfert";
    const groupes = autonome ? transfert.groupes : note.groupes;
    const depot = Object.fromEntries(groupes.map(g => [g.id, etat.choix[g.id]]));
    const lignes = Array.from(bloc.childNodes)
      .filter(el => autonome || el.nodeName !== "BUTTON")
      .map(el => el.textContent);
    const resultat = evaluer(cas, depot, lignes);
    if (!resultat.complet) {
      feuille.replaceChildren();
      cible = ajouter(feuille, "h3", incomplet);
      bouton("Revoir la ligne", () => {
        const i = resultat.ecarts[0];
        if (!autonome) return modifier(i);
        aller(5, "composition");
        const champ = feuille.querySelectorAll("fieldset")[i];
        (champ.querySelector("input:checked") || champ.querySelector("input")).focus();
        champ.scrollIntoView({block:"start"});
      });
      focaliser();
      return;
    }
    const recu = etat[cas];
    if (autonome) recu.reprise = recu.initial !== null;
    else etat.participation = true;
    recu.depot = depot;
    recu.initial ??= resultat.regle;
    recu.courant = resultat.regle;
    aller(autonome ? 5 : 3, "recu");
  }

  function verdictNote() {
    return etat.note.courant ? "Dossier réglé" : "À reprendre";
  }

  function expliquer(groupe, depot) {
    const reponse = option(groupe, depot[groupe.id]);
    ajouter(feuille, "p", reponse.texte, "document");
    ajouter(feuille, "p", reponse.retour);
  }

  function recuNote() {
    const {depot, courant} = etat.note;
    const tampon = ajouter(feuille, "p", null, "parcours-participation");
    ajouter(tampon, "strong", "Participation enregistrée · À la source");
    titre(verdictNote());
    if (courant) {
      ajouter(feuille, "p", note.lundi[depot.E]);
      ajouter(feuille, "p", note.succes);
    } else {
      ajouter(feuille, "p", "La note reste en brouillon.");
      const {ecarts} = evaluer(note, depot, composer(note.groupes, depot));
      ecarts.forEach(i => expliquer(note.groupes[i], depot));
      bouton("Corriger la première ligne signalée", () => modifier(ecarts[0]));
    }
    bouton("Lire le débrief", () => aller(4, "debrief"), !courant);
  }

  function revenirNote() {
    if (!etat.note.courant) bouton("Revenir à ma note", () => aller(3, "apercu"), true);
  }

  function paragraphe(parent, texte, debut = 0) {
    const p = ajouter(parent, "p");
    const fin = texte.indexOf(". ", debut) + 1;
    ajouter(p, "strong", texte.slice(0, fin));
    p.append(texte.slice(fin));
  }

  function bilan() {
    titre(debrief.titre);
    const depot = etat.note.depot;
    documentNote(depot, note.destinataire);
    paragraphe(feuille, debrief.objections[depot.E]);
    debrief.paragraphes.forEach(p => paragraphe(feuille, p));
    bouton("Ouvrir le second dossier", () => aller(5, etat.transfert.depot ? "recu" : "composition"));
    revenirNote();
  }

  function composition() {
    titre(transfert.titre);
    ajouter(feuille, "p", transfert.intro);
    ajouter(feuille, "strong", etat.transfert.depot ? "Reprise après explication" : transfert.bandeau);
    transfert.pieces.forEach(p => piece(feuille, p));
    ajouter(feuille, "h3", transfert.source);
    ajouter(feuille, "p", transfert.demande);
    production(feuille, transfert.production);
    ajouter(feuille, "h3", transfert.consigne);
    for (const groupe of transfert.groupes) {
      options(groupe, etat.choix[groupe.id], code => {
        etat.choix[groupe.id] = code;
        actualiser();
      });
    }
    ajouter(feuille, "h3", transfert.apercu);
    const bloc = ajouter(feuille, "div", null, "document");
    const action = bouton("Déposer ma recommandation", () => deposer("transfert", bloc));
    function actualiser() {
      bloc.replaceChildren();
      const lignes = composer(transfert.groupes, etat.choix);
      lignes.forEach(texte => ajouter(bloc, "p", texte));
      action.hidden = lignes.length !== transfert.groupes.length;
    }
    actualiser();
    if (etat.transfert.depot) {
      const precedent = volet("Version déposée · Modifications en cours");
      ajouter(precedent, "p", composer(transfert.groupes, etat.transfert.depot).join(" "));
      verdicts(precedent);
    }
  }

  function verdicts(parent = feuille) {
    const {initial, courant, reprise} = etat.transfert;
    const verdict = ok => ok ? "Réussi" : "À reprendre";
    ajouter(parent, "h3", "Premier essai autonome · " + verdict(initial));
    if (reprise) ajouter(parent, "h3", "Après explication · " + verdict(courant));
  }

  function recomposer() {
    if (!etat.transfert.courant) {
      bouton("Recomposer la recommandation", () => aller(5, "composition"), etat.phase === 6);
    }
  }

  function recuTransfert() {
    titre(transfert.consigne);
    verdicts();
    transfert.groupes.forEach(g => expliquer(g, etat.transfert.depot));
    recomposer();
    bouton("Voir ma fiche", ouvrirFiche, !etat.transfert.courant);
  }

  function ouvrirFiche() {
    etat.ficheVue = true;
    aller(6, "fiche");
  }

  function methode() {
    titre(fiche.titre);
    const bloc = ajouter(feuille, "div", null, "document");
    fiche.points.forEach(p => paragraphe(bloc, p, 3));
    ajouter(bloc, "h3", fiche.libelle);
    ajouter(bloc, "p", fiche.demande);
    const texte = [fiche.titre, ...fiche.points, fiche.libelle, fiche.demande].join("\n\n");
    const message = ajouter(feuille, "p");
    message.setAttribute("role", "status");
    const copie = ajouter(feuille, "textarea");
    copie.readOnly = true;
    copie.hidden = true;
    copie.rows = 8;
    copie.setAttribute("aria-label", fiche.titre);
    copie.textContent = texte;
    bouton("Copier la fiche", async () => {
      try {
        await navigator.clipboard.writeText(texte);
        copie.hidden = true;
        message.textContent = "Fiche copiée";
      } catch {
        message.textContent = "Sélectionne le texte pour le copier.";
        copie.hidden = false;
        copie.focus();
        copie.select();
      }
    });
    ajouter(feuille, "h3", verdictNote());
    verdicts();
    revenirNote();
    recomposer();
    bouton("Relire le débrief", () => aller(4, "debrief"), true);
  }

  function focaliser() {
    cible.tabIndex = -1;
    cible.focus({preventScroll:true});
    cible.scrollIntoView({block:"start"});
    statut.textContent = cible.textContent;
  }

  function afficher(focus) {
    lecteur?.detruire();
    lecteur = null;
    feuille.replaceChildren();
    const {phase, sousEtape} = etat;
    ajouter(feuille, "p", "Étape " + phase + " sur 6 · " + phases[phase - 1], "parcours-etape");
    if (phase === 1) ajouter(feuille, "p", scene.intro);
    const vues = {
      capsule:voirCapsule, demande:preparer, tour, ligne, retour, apercu,
      recu:phase === 5 ? recuTransfert : recuNote, debrief:bilan, composition, fiche:methode
    };
    vues[sousEtape]();
    if (phase === 3 && etat.note.depot && sousEtape !== "recu") {
      const precedent = volet("Version déposée · Modifications en cours");
      documentNote(etat.note.depot, note.destinataire, precedent);
      ajouter(precedent, "strong", verdictNote());
    }
    if (phase === 3 || phase === 4) historique();
    if (phase !== 1 && phase !== 5) revoirCapsule();
    if (etat.ficheVue && phase !== 6 && phase !== 5) bouton("Voir ma fiche", ouvrirFiche, true);
    if (focus) focaliser();
  }

  const entete = document.querySelector("header");
  ajouter(entete, "strong", scene.entete);
  ajouter(entete, "h1", scene.titre);
  afficher(false);
  sauver();
})();
