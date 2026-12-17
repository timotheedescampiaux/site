"use strict";

function testerRubans(formuleD4) {
  return ["",0,5].map(quantite=>{
    const copie = stock.map(ligne=>ligne.slice());
    copie[3][1] = quantite;
    return calculer(formuleD4,copie);
  });
}

function monterStock(zone, parcours, regles, terminer) {
  const source = element("div",null,"parcours-source");
  source.append(element("strong","Déjà lu par l’Assistant · Les cinq articles, leurs stocks et leurs seuils"),
    element("p","Stylos · 4 en stock, seuil 8 → Oui"),element("p","Rubans · Stock inconnu, seuil 5"));
  const retour = element("div");
  retour.setAttribute("role","status");
  const travail = element("div");
  const historique = element("div");
  zone.append(source,retour,travail);

  function montrer(titre) {
    titre.tabIndex = -1;
    titre.focus();
  }

  function choisir(precedent) {
    parcours.etape(1);
    retour.textContent = "";
    travail.replaceChildren(element("h3","Que faire si le stock manque ?"));
    const options = regles.map(regle=>{
      const option = bouton(regle.choix,()=>demander(regle),"second");
      option.setAttribute("aria-pressed","false");
      return option;
    });
    travail.append(...options);
    if (precedent) options[regles.indexOf(precedent)].focus();

    function demander(regle) {
      parcours.etape(2);
      retour.textContent = regle.effet;
      const demande = element("p","En D2, compare le stock B2 au seuil C2. Affiche Oui sous le seuil, Non sinon. ");
      demande.append(element("u",regle.instruction));
      const choisi = element("strong","✓ Choisi · "+regle.choix);
      travail.replaceChildren(choisi,bouton("Modifier ce choix",()=>choisir(regle),"second modifier"),
        element("h3","Ta demande à l’Assistant"),demande,
        bouton("Écrire la formule",()=>produire(regle,demande)));
      montrer(choisi);
    }
  }

  function produire(regle,demande) {
    parcours.etape(3);
    const formule = regle.formule;
    const cellules = [{formule,valeur:calculer(formule,stock)}];
    const resultat = element("div");
    resultat.append(element("strong","D2 · "),element("code",formule),
      element("p","Stylos · 4 est inférieur à 8 → "+cellules[0].valeur));
    zone.replaceChildren();
    parcours.produire(demande,resultat);
    travail.replaceChildren(bouton("Recopier jusqu’en D6",()=>{
      for (let i=1;i<5;i++) {
        const copie = recopier(formule,i);
        cellules.push({formule:copie,valeur:calculer(copie,stock)});
      }
      afficher(cellules,regle);
    }));
    zone.append(travail,historique);
  }

  function afficher(cellules,regle) {
    const titre = element("h3","Une formule → cinq décisions");
    const tableau = element("table");
    const entete = tableau.insertRow();
    stock[0].forEach(nom=>entete.append(element("th",nom)));
    const formules = element("div");
    cellules.forEach(({formule,valeur},i)=>{
      const ligne = tableau.insertRow();
      stock[i+1].forEach(donnee=>ligne.insertCell().textContent = donnee);
      const cellule = ligne.insertCell();
      cellule.textContent = valeur;
      cellule.title = formule;
      if (valeur === "Oui") cellule.dataset.achat = "";
      formules.append(element("p","D"+(i+2)+" · "));
      formules.lastChild.append(element("code",formule));
    });
    const outils = element("details");
    const voir = bouton("Formules",()=>{
      formules.hidden = !formules.hidden;
      voir.setAttribute("aria-expanded",String(!formules.hidden));
    },"second");
    formules.hidden = true;
    voir.setAttribute("aria-expanded","false");
    const couleur = bouton("Surbrillance",()=>{
      couleur.setAttribute("aria-pressed",String(tableau.classList.toggle("achats")));
    },"second");
    couleur.setAttribute("aria-pressed","false");
    outils.append(element("summary","Voir les outils du tableau"),voir,formules,couleur);
    const suite = element("div");
    const attente = cellules[2].valeur === "";
    travail.replaceChildren(titre,tableau,element("p",attente ?
      "Rubans · En attente du relevé" : "Les rubans sont ajoutés sans inventaire."),outils,suite);
    function revoir() {
      const precedent = element("details");
      precedent.append(element("summary",regle.choix+" · "+regle.effet),tableau);
      historique.append(precedent);
      zone.replaceChildren(source,retour,travail,historique);
      choisir(regle);
    }
    const correction = bouton("Revoir la règle du stock manquant",revoir);
    if (!attente) suite.append(correction);
    else suite.append(bouton("Tester un arrivage",()=>{
      const tests = testerRubans(cellules[2].formule);
      const preuve = element("h3","Test sans modifier la commande · Seuil 5");
      suite.replaceChildren(preuve);
      ["Stock inconnu","Stock 0","Stock 5"].forEach((nom,i)=>{
        suite.append(element("p",nom+" → "+(tests[i] === "" ? "En attente" : tests[i])));
      });
      const preparer = bouton("Préparer la commande",()=>{
        preparer.remove();
        const echec = terminer(cellules,tests);
        if (echec) echec.append(correction);
      });
      suite.append(preparer);
      montrer(preuve);
    }));
    montrer(titre);
  }
  choisir();
}
