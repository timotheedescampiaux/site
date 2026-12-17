"use strict";
window.NoteGuidee = (() => {
  function el(tag, texte = "", classe = "") {
    const node = document.createElement(tag);
    if (texte) node.textContent = texte;
    if (classe) node.className = classe;
    return node;
  }

  function bouton(texte, action, secondaire = false) {
    const b = el("button", texte, secondaire ? "second" : "");
    b.type = "button";
    b.onclick = action;
    return b;
  }

  function montrer(node) {
    node.tabIndex = -1;
    node.focus();
    node.scrollIntoView({block:"nearest"});
  }

  function choix(question, options, selection) {
    const groupe = el("fieldset");
    groupe.append(el("legend", question));
    options.forEach((texte, i) => {
      const label = el("label");
      const radio = el("input");
      radio.type = "radio";
      radio.name = question;
      radio.onchange = () => selection(i);
      label.append(radio, el("span", texte), el("strong", "✓ Choisi"));
      groupe.append(label);
    });
    return groupe;
  }

  function monter(zone, parcours, {sources, plans, conclusions, deposable}) {
    const dossier = el("div", "", "parcours-source");
    dossier.append(el("strong", "Dossier de 40 pages · L’Assistant a reçu quatre extraits"));
    for (const [page, titre, texte] of sources) {
      const piece = el("details");
      piece.append(el("summary", "p. " + page + " · " + titre), el("p", texte));
      dossier.append(piece);
    }
    const demande = el("div");
    demande.setAttribute("aria-live", "polite");
    const statut = el("div");
    statut.setAttribute("role", "status");
    const suite = el("div");
    const archive = el("details");
    archive.hidden = true;
    let references = false;
    let production;
    let observateur;
    let pageVerifiee;
    const plansDisponibles = choix("Que doit montrer la note ?", plans.map(p => p.choix), preparer);
    zone.append(dossier, archive, plansDisponibles, demande, statut, suite);

    function modifier() {
      parcours.etape(1);
      observateur?.disconnect();
      production?.remove();
      suite.replaceChildren();
      statut.replaceChildren();
      demande.replaceChildren();
      plansDisponibles.hidden = false;
      for (const radio of plansDisponibles.querySelectorAll("input")) radio.checked = false;
      plansDisponibles.querySelector("input").focus();
    }

    function preparer(index) {
      const plan = plans[index];
      parcours.etape(2);
      plansDisponibles.hidden = false;
      demande.replaceChildren(
        bouton("Modifier ce choix", modifier, true), el("p", plan.plan),
        el("h3", "Ta demande à l’Assistant"), el("p", plan.demande));
      function citer() {
        references = true;
        statut.replaceChildren(el("p", "Cite la page de chaque fait."), el("p", plan.references));
        suite.replaceChildren(bouton("Préparer la note", () => produire(plan)));
      }
      if (references) citer();
      else suite.replaceChildren(bouton("Ajouter les références", citer));
      if (!plansDisponibles.contains(document.activeElement)) montrer(demande);
    }

    function paragraphe(texte) {
      const bloc = el("p");
      bloc.tabIndex = -1;
      for (const fragment of texte.split(/(p\. \d+|37(?=\))|^[^—]+(?= —)|\d+ retards sur 100 colis|\d+ €|un chauffeur de réserve)/g)) {
        if (!fragment) continue;
        if (/^(p\. )?\d+$/.test(fragment)) {
          const lien = bouton(fragment, null, true);
          lien.dataset.page = fragment.replace("p. ", "");
          bloc.append(lien);
        } else if (texte.startsWith(fragment + " —")) bloc.append(el("strong", fragment));
        else if (/^\d|^un chauffeur/.test(fragment)) bloc.append(el("u", fragment));
        else bloc.append(fragment);
      }
      return bloc;
    }

    function produire(plan) {
      parcours.etape(3);
      plansDisponibles.hidden = true;
      demande.prepend(el("strong", "✓ Choisi · " + plan.choix));
      suite.replaceChildren();
      const resultat = el("div");
      const note = el("div");
      note.append(...plan.blocs.map(paragraphe));
      const extrait = el("div");
      extrait.setAttribute("role", "status");
      note.onclick = e => {
        const page = e.target.dataset.page;
        if (!page) return;
        const source = sources.find(s => String(s[0]) === page);
        if (!source) return;
        extrait.replaceChildren(el("p", "p. " + page + " · " + source[2], "parcours-source"));
        montrer(extrait);
      };
      resultat.append(note, extrait);
      production = parcours.produire(el("div", plan.references), resultat);
      zone.append(suite);
      if (plan === plans[0]) {
        suite.append(el("p", "La direction connaît les chiffres. Quelles suites peut-elle comparer ?"),
          bouton("Faire ressortir les deux options", () => {
            archive.replaceChildren(el("summary", "Voir le résumé"), note, extrait);
            archive.hidden = false;
            archive.open = false;
            production.remove();
            suite.replaceChildren();
            plansDisponibles.querySelectorAll("input")[1].checked = true;
            preparer(1);
          }));
        return;
      }
      resultat.prepend(el("strong", "Quatre extraits → deux options pour 14 h"));
      pageVerifiee = null;
      suite.append(bouton("Vérifier les 8 retards", () => {
        pageVerifiee = 14;
        extrait.replaceChildren();
        const preuve = el("div", "", "parcours-source");
        preuve.append(el("p", "p. 14 · " + sources[1][2]), el("p", "p. 37 · Un seul secteur testé."));
        resultat.append(preuve);
        conclure(note);
        montrer(preuve);
      }));
    }

    function conclure(note) {
      const actions = el("div");
      const groupe = choix("Quelle conclusion ajouter ?", conclusions, i => {
        actions.replaceChildren(el("p", conclusions[i]), bouton("Insérer la conclusion", () => {
          const phrase = paragraphe(conclusions[i] + " (p. 14 et 37)");
          note.append(phrase);
          suite.replaceChildren();
          if (i === 0) {
            suite.append(el("p", "Un seul secteur a été testé. Les autres restent à étudier."),
              bouton("Préciser le périmètre", () => {
                phrase.remove();
                conclure(note);
                suite.querySelector("input").focus();
              }));
          }
          montrer(phrase);
          if (i === 1) verifierDepot(note);
        }));
      });
      actions.setAttribute("role", "status");
      suite.replaceChildren(groupe, actions);
    }

    function verifierDepot(note) {
      // Recontrôler aussi au clic, avant toute notification au moteur.
      const valide = () => production.contains(note) && zone.contains(production) &&
        deposable(note, pageVerifiee, paragraphe);
      function actualiser() {
        if (!valide()) {
          observateur.disconnect();
          suite.replaceChildren();
          montrer(demande);
          return;
        }
        suite.replaceChildren(bouton("Déposer la note", () => {
          if (!valide()) return actualiser();
          observateur.disconnect();
          suite.replaceChildren();
          demande.querySelector("button").remove();
          parcours.constater({
            regle: true,
            message: "Note déposée · La direction peut comparer les deux options et retrouver les 8 retards page 14.",
            acquis: "Tu sais maintenant faire comparer deux options, vérifier un chiffre à sa source et préciser où il s’applique.",
            modele: "À partir de [extraits], compare [option A] et [option B] pour [destinataire]. Indique les résultats observés, le coût, les conditions et les limites. Cite la page de chaque fait."
          });
          parcours.essai("Quelle page ouvrir pour vérifier si le budget suffit ?", sources.map(s => String(s[0])), page => {
            const source = sources.find(s => String(s[0]) === page);
            return "p. " + page + " · " + source[2] + " " + (page === "25"
              ? "150 € moins 120 € laissent 30 € par semaine."
              : "Cherche le coût et le plafond sur la même page.");
          });
        }));
      }
      observateur = new MutationObserver(() => {
        if (!valide()) actualiser();
      });
      observateur.observe(zone, {subtree:true, childList:true, characterData:true, attributes:true});
      actualiser();
    }
  }
  return {monter};
})();
