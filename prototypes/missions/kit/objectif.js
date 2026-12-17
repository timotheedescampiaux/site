"use strict";
function element(tag, texte, classe) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texte != null) el.textContent = texte;
  return el;
}
function bouton(texte, action, classe) {
  const b = element("button",texte,classe);
  b.type = "button";
  b.onclick = action;
  return b;
}
function objectif(m, index) {
  if (document.querySelector(".parcours-guide")) return;
  const barre = document.querySelector("#objectif");
  const n = m.unites || m.etapes.length;
  const progression = element("span",index+" / "+n);
  const piste = element("div",null,"piste");
  Array.from({length:n}).forEach((e,i)=>piste.append(element("i",null,i<index?"fait":i===index?"ici":"")));
  barre.replaceChildren(element("strong",m.objectif),progression,piste);
}
function bilan(m, demandes, effets, contraste, temps, observation) {
  if (document.querySelector(".parcours-guide")) return;
  const fin = element("section",null,"papier fin");
  const titre = element("h2","Participation · "+m.stamp);
  titre.tabIndex = -1;
  fin.append(titre,element("strong","Fait en "+temps,"temps"),element("h3","Ce qui a fait la différence"),element("p",observation || m.lecon));
  for (const effet of effets) fin.append(element("p",effet,"effet"));
  if (contraste) {
    const bloc = element("div",null,"contraste");
    const vue = element("p",contraste.texte);
    function choisir(actif) {
      initial.setAttribute("aria-pressed",String(!actif));
      enrichi.setAttribute("aria-pressed",String(actif));
      vue.textContent = actif ? "Avec le contexte, l’Assistant aurait répondu :\n\n"+contraste.exemple : contraste.texte;
    }
    const initial = bouton("Brouillon",()=>choisir(false),"second");
    const enrichi = bouton("Avec contexte",()=>choisir(true),"second");
    choisir(true);
    bloc.append(element("h3",contraste.nom),initial,enrichi,vue);
    fin.append(bloc);
  }
  fin.append(element("h3","À toi, pour de vrai"),element("p","Adapte ta demande et joins le contenu à traiter."));
  demandes.forEach(({nom,texte})=>{
    const champ = element("textarea");
    champ.value = texte || m.modele || "";
    champ.rows = 4;
    champ.setAttribute("aria-label",nom);
    const copier = bouton("Copier la demande",async ()=>{
      try { await navigator.clipboard.writeText(champ.value); copier.textContent="Demande copiée"; }
      catch { champ.focus(); champ.select(); copier.textContent="Sélection prête à copier"; }
    });
    const bloc = element("div",null,"demande");
    bloc.append(element("strong",nom),champ,copier);
    if (m.modele) bloc.append(bouton("Utiliser le modèle",()=>{
      champ.value = m.modele;
      champ.oninput();
      champ.focus();
    },"second"));
    champ.oninput = ()=>copier.textContent = "Copier la demande";
    fin.append(bloc);
  });
  const carte = element("div");
  carte.innerHTML = Carnet.reward(m.id);
  const defi = bouton("Défier un collègue",()=>Carnet.challenge(m.titre,defi),"second");
  const retour = element("a","Retour au bureau");
  retour.href = "../atelier/index.html";
  fin.append(carte,defi,element("p","Une mission suffit pour aujourd’hui."),retour);
  if (m.id!=="m-formule") {
    const suite = element("a","Suite facultative · Repère quoi commander");
    suite.href = "formule-v2.html";
    fin.append(suite);
  }
  document.querySelector("#atelier").append(fin);
  titre.focus();
}
