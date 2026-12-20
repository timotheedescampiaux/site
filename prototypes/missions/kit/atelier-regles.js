"use strict";

window.AtelierRegles = (() => {
  const {note, transfert} = window.AtelierVerifier;
  const admis = {
    A: ["A2"], B: ["B1", "B3"], C: ["C3"], D: ["D2"], E: ["E1", "E2"], F: ["F2"],
    G: ["G2"], H: ["H3"], I: ["I1"], J: ["J2", "J3", "J4"]
  };

  function selection(groupes, choix) {
    return groupes.map(({id, options}, index) => {
      const code = choix?.[Array.isArray(choix) ? index : id];
      return options.find(option => option.code === code);
    });
  }

  function composer(groupes, choix) {
    return selection(groupes, choix).filter(Boolean).map(option => option.texte);
  }

  function evaluer(cas, choix, lignes) {
    let groupes;
    if (cas === "note" || cas === note) groupes = note.groupes;
    else if (cas === "transfert" || cas === transfert) groupes = transfert.groupes;
    else throw new TypeError("Dossier inconnu");

    const attendues = selection(groupes, choix);
    const depot = Array.isArray(lignes) ? lignes : [];
    const erreurs = [];
    const ecarts = [];
    attendues.forEach((option, index) => {
      if (!option || option.texte !== depot[index]) erreurs.push(index);
      else if (!admis[groupes[index].id].includes(option.code)) ecarts.push(index);
    });
    // Pour un ajout en fin de note, rouvrir la dernière ligne modifiable.
    const derniere = groupes.length - 1;
    if (depot.length > groupes.length && !erreurs.includes(derniere)) erreurs.push(derniere);
    if (erreurs.length) return {complet: false, regle: false, ecarts: erreurs};
    return {complet: true, regle: ecarts.length === 0, ecarts};
  }

  return {composer, evaluer};
})();
