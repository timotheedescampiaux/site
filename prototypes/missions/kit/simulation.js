"use strict";
function normaliser(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
    .replace(/œ/g,"oe").replace(/[’']/g," ").replace(/\s+/g," ").trim();
}

function analyser(texte, ingredients) {
  const phrase = normaliser(texte);
  return ingredients.filter(i => i.motifs.some(m => typeof m === "string"
    ? phrase.includes(normaliser(m)) : new RegExp(m.source,"i").test(phrase))).map(i => i.id);
}

// Une relance remplace un choix incompatible du même groupe.
function combiner(precedents, ajouts, ingredients) {
  const actifs = new Set(precedents);
  for (const id of ajouts) {
    const groupe = ingredients.find(i=>i.id===id)?.groupe;
    if (groupe) for (const i of ingredients) {
      if (i.groupe===groupe) actifs.delete(i.id);
    }
    actifs.add(id);
  }
  return [...actifs];
}

// Les règles sont ordonnées de la plus spécifique au repli sans condition.
function choisirReponse(analyse, mission) {
  const convient = r => (r.si || []).every(id => analyse.includes(id));
  const produire = r => typeof r.texte === "function" ? r.texte(analyse) : r.texte;
  let texte = produire(mission.reponses.find(convient));
  for (const r of mission.relances || []) {
    if (convient(r)) texte = r.adapter(texte, analyse);
  }
  return texte;
}

function ajouterSuggestion(texte, suggestion) {
  const debut = texte.trim();
  const phrase = suggestion.trim().replace(/^./u,c=>c.toUpperCase());
  const cle = s=>normaliser(s).replace(/[.!?…]+$/,"");
  if (cle(debut).includes(cle(phrase))) return debut;
  return debut ? debut + (/[.!?…]$/.test(debut)?" ":". ") + phrase : phrase;
}

function duree(ms) {
  const secondes = Math.floor(ms/1000);
  return Math.floor(secondes/60)+" min "+String(secondes%60).padStart(2,"0");
}
if (typeof module !== "undefined") module.exports = { analyser, choisirReponse, combiner, ajouterSuggestion, duree };
