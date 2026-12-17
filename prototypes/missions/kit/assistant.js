"use strict";
const tailleAssistant = matchMedia("(max-width: 820px)");
function assistant(etape, fil, consulter, appliquer) {
  const panneau = document.querySelector("#assistant");
  const ouvrir = document.querySelector("#ouvrir");
  const mobile = tailleAssistant;
  const app = document.querySelector("#travail");
  const saisie = element("textarea");
  const journal = element("div",null,"journal");
  const puces = element("div",null,"puces");
  const envoyer = bouton("Demander",demander);
  const fermer = bouton("Fermer",()=>basculer(false),"second mobile");
  function basculer(actif) {
    panneau.classList.toggle("ouvert",actif);
    ouvrir.setAttribute("aria-expanded",String(actif));
    app.inert = actif && mobile.matches;
    ouvrir.hidden = actif;
    if (actif) {
      if (document.querySelector("#objectif").getBoundingClientRect().top > 0) {
        document.querySelector("#objectif").scrollIntoView();
      }
      saisie.focus({preventScroll:true});
    }
    else if (mobile.matches) ouvrir.focus();
  }
  mobile.onchange = ()=>basculer(false);
  panneau.onkeydown = e=>{
    if (e.key==="Escape" && mobile.matches) basculer(false);
  };
  ouvrir.hidden = false;
  ouvrir.onclick = ()=>basculer(true);
  ouvrir.setAttribute("aria-expanded","false");
  panneau.classList.remove("ouvert");
  const entete = element("div",null,"ligne");
  entete.append(element("h2","✧ Assistant"),fermer);
  saisie.placeholder = etape.indice;
  saisie.rows = 3;
  saisie.setAttribute("aria-label","Ta demande");
  saisie.onkeydown = e=>{
    if (e.key==="Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); demander(); }
  };
  journal.tabIndex = 0;
  journal.setAttribute("role","log");
  journal.setAttribute("aria-label","Échanges avec l’Assistant");
  function suggestions() {
    puces.replaceChildren();
    for (const i of etape.ingredients) {
      if (fil.ids.includes(i.id)) continue;
      const b = bouton("+ "+i.libelle,()=>{
        saisie.value = ajouterSuggestion(saisie.value,i.suggestion);
        saisie.focus();
        b.disabled = true;
      },"puce");
      puces.append(b);
    }
  }
  saisie.oninput = ()=>puces.querySelectorAll("button").forEach(b=>b.disabled=false);
  function demander() {
    if (envoyer.disabled) return;
    const demande = saisie.value.trim() || etape.defaut;
    saisie.value = "";
    if (mobile.matches) saisie.blur();
    fil.messages.push(demande);
    const ids = analyser(demande,etape.ingredients);
    const nouveaux = etape.ingredients.filter(i=>ids.includes(i.id) && !fil.ids.includes(i.id));
    fil.ids = combiner(fil.ids,ids,etape.ingredients);
    const texte = choisirReponse(fil.ids,etape);
    const effet = nouveaux.map(i=>i.effet).filter(Boolean).join(" ");
    if (effet) fil.effets.add(effet);
    const bulle = element("div",null,"reponse");
    const contenu = element("div");
    journal.querySelectorAll(".reponse > button").forEach(b=>b.remove());
    journal.setAttribute("aria-busy","true");
    journal.append(element("div",demande,"moi"),bulle);
    bulle.append(contenu);
    envoyer.disabled = true;
    suggestions();
    const debut = performance.now();
    function ecrire(t) {
      const part = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : Math.max(0,Math.min(1,(t-debut)/600));
      contenu.textContent = texte.slice(0,Math.ceil(texte.length*part));
      if (part < 1) requestAnimationFrame(ecrire);
      else {
        if (consulter) {
          contenu.replaceChildren();
          for (const morceau of texte.split(/(p\. \d+)/)) {
            if (!/^p\. \d+$/.test(morceau)) contenu.append(morceau);
            else contenu.append(bouton(morceau,()=>{
              basculer(false);
              consulter(Number(morceau.slice(3)));
            },"citation"));
          }
        }
        if (effet) bulle.append(element("p",effet,"effet"));
        else bulle.append(element("p",etape.conseil,"effet"));
        bulle.append(bouton(etape.action,()=>{
          basculer(false);
          appliquer(texte,fil.ids);
        }));
        journal.setAttribute("aria-busy","false");
        envoyer.disabled = false;
        if (mobile.matches) panneau.scrollTop = 0;
        saisie.placeholder = "Précise ta demande…";
      }
      journal.scrollTop = journal.scrollHeight;
    }
    requestAnimationFrame(ecrire);
  }
  suggestions();
  panneau.replaceChildren(entete,element("small","Réponses simulées : aucune IA n'est appelée"),
    element("strong",etape.consigne),journal,puces,saisie,envoyer);
}
