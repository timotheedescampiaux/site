"use strict";
const tailleAssistant = matchMedia("(max-width: 820px)");
function assistant(etape, fil, consulter, appliquer) {
  if (document.querySelector(".parcours-guide")) return;
  const panneau = document.querySelector("#assistant");
  const ouvrir = document.querySelector("#ouvrir");
  const saisie = element("textarea");
  const journal = element("div",null,"journal");
  const puces = element("div",null,"puces");
  const envoyer = bouton("Demander",demander);
  const fermer = bouton("Fermer",()=>basculer(false),"second mobile");
  const titre = element("h2","✧ Assistant");
  titre.tabIndex = -1;
  const ajuster = bouton("Ajuster",()=>{
    composition.hidden = false;
    ajuster.hidden = true;
    saisie.focus();
  },"second");
  ajuster.hidden = true;
  function basculer(actif) {
    panneau.classList.toggle("ouvert",actif);
    ouvrir.setAttribute("aria-expanded",String(actif));
    ouvrir.hidden = actif;
    if (actif) {
      titre.focus({preventScroll:true});
      panneau.scrollIntoView({block:"start"});
    } else if (tailleAssistant.matches) ouvrir.focus();
  }
  tailleAssistant.onchange = ()=>basculer(false);
  panneau.onkeydown = e=>{
    if (e.key==="Escape" && tailleAssistant.matches) basculer(false);
  };
  ouvrir.onclick = ()=>basculer(true);
  ouvrir.hidden = false;
  ouvrir.setAttribute("aria-expanded","false");
  panneau.classList.remove("ouvert");
  const entete = element("div",null,"ligne");
  entete.append(titre,fermer);
  saisie.placeholder = etape.indice;
  saisie.rows = 3;
  saisie.setAttribute("aria-label","Ta demande");
  saisie.onkeydown = e=>{
    if (e.key==="Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); demander(); }
  };
  const composition = element("div",null,"composition");
  const source = element("div",etape.extrait || etape.message || etape.consigne,"extrait");
  if (etape.sources || etape.lignes) {
    const details = element("details");
    details.append(element("summary",etape.sources ? "Les quatre extraits" : "Les cinq articles"));
    for (const [article,n,seuil] of etape.lignes || []) details.append(element("p",article+" · "+(n===""?"vide":n)+" sur "+seuil));
    for (const [,,n,texte] of etape.sources || []) details.append(element("p","p. "+n+" · "+texte));
    composition.append(details);
  }
  composition.append(source,saisie,envoyer,puces);
  journal.setAttribute("role","log");
  journal.setAttribute("aria-label","Échanges avec l’Assistant");
  function suggestions() {
    puces.replaceChildren();
    const disponibles = etape.ingredients.filter(i=>!fil.ids.includes(i.id));
    const prioritaires = etape.suggestions || [];
    disponibles.sort((a,b)=>Number(prioritaires.includes(b.id))-Number(prioritaires.includes(a.id)));
    for (const i of disponibles.slice(0,3)) {
      const b = bouton("+ "+i.libelle,()=>{
        saisie.value = ajouterSuggestion(saisie.value,i.suggestion);
        saisie.oninput();
        b.disabled = true;
      },"puce");
      puces.append(b);
    }
    saisie.oninput();
  }
  saisie.oninput = ()=>{
    envoyer.disabled = !saisie.value.trim();
    puces.querySelectorAll("button").forEach(b=>b.disabled=false);
  };
  function demander() {
    const demande = saisie.value.trim();
    const proposition = proposer(demande,fil.ids,etape);
    if (!proposition) return;
    const {ids,texte,blocs} = proposition;
    const identique = fil.texte===texte;
    fil.texte = texte;
    fil.messages.push(demande);
    fil.ids = ids;
    saisie.value = "";
    saisie.placeholder = "Précise ta demande…";
    suggestions();
    const bulle = element("div",null,"reponse");
    bulle.tabIndex = -1;
    if (identique) bulle.append(element("p","Proposition inchangée.","effet"));
    if (blocs) {
      for (const bloc of blocs) {
        const p = element("p",bloc.texte);
        p.append(renvois(bloc,consulter));
        bulle.append(p);
      }
    } else bulle.append(element("div",texte));
    if (etape.apercu) bulle.append(element("p",etape.apercu(texte),"effet"));
    bulle.append(bouton(etape.action,()=>{
      basculer(false);
      appliquer(texte,ids,blocs);
    }));
    if (etape.extrait) journal.replaceChildren();
    else journal.querySelectorAll(".reponse > button").forEach(b=>b.remove());
    journal.append(element("div",demande,"moi"),bulle);
    composition.hidden = !!etape.extrait;
    ajuster.hidden = !composition.hidden;
    bulle.focus({preventScroll:true});
    bulle.scrollIntoView({block:"start"});
  }
  suggestions();
  panneau.replaceChildren(entete,element("small","Simulation locale, aucune IA appelée"),journal,ajuster,composition);
}
