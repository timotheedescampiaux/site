"use strict";
function missionV2(m) {
  const debut = performance.now();
  let contraste;
  const {stamp} = m;
  KenloEngine.recordMissionStart(stamp);
  const game = document.querySelector("#game");
  game.innerHTML = '<div id="objectif" role="status"></div><div id="atelier"><section id="travail" class="papier" tabindex="-1"></section><aside id="assistant" aria-label="Assistant"></aside></div><button id="ouvrir" class="mobile" aria-controls="assistant">✧ Ouvrir l’Assistant</button>';
  const travail = document.querySelector("#travail");
  new ResizeObserver(([entry])=>game.style.setProperty("--haut",entry.target.offsetHeight+8+"px")).observe(document.querySelector("#objectif"));
  const fils = new Map();
  const effets = new Set();
  const etat = {};
  let index = 0, score = 0, total = 0;
  function afficher(focus) {
    objectif(m,index);
    const e = m.etapes[index];
    const titre = element("h1",m.titre);
    travail.replaceChildren(element("span",m.app.nom+"   ·   5 min","rubrique"),titre);
    if (!e) {
      tailleAssistant.onchange = null;
      document.querySelector("#assistant").remove();
      document.querySelector("#ouvrir").remove();
      m.app.fin(travail,etat);
      KenloEngine.recordMissionResult({stamp,score,total,earned:true});
      bilan(m,[...fils.values()].map(f=>({nom:f.nom,texte:f.messages.join("\n")})),effets,contraste,duree(performance.now()-debut));
      return;
    }
    const cle = e.fil || index;
    if (!fils.has(cle)) fils.set(cle,{nom:e.nom,messages:[],ids:[],effets:new Set()});
    const fil = fils.get(cle);
    travail.append(element("p",e.consigne,"consigne"));
    let termine = false;
    const inserer = m.app.etape(travail,etat,e,()=>{
      if (termine) return;
      termine = true;
      total += 1+new Set(e.ingredients.map(i=>i.groupe || i.id)).size;
      score += 1+e.ingredients.filter(i=>fil.ids.includes(i.id)).length;
      index++;
      afficher(true);
    });
    assistant(e,fil,inserer.consulter,(texte,ids)=>{
      const vague = e.boite ? !ids.includes("contexte") :
        !e.ingredients.some(i=>i.id!=="pages" && ids.includes(i.id));
      if (vague && !contraste) {
        const complet = e.ingredients.map(i=>i.id).filter(id=>!["court","formel"].includes(id));
        contraste = {nom:e.nom || fil.nom, texte, exemple:choisirReponse(complet,e)};
      }
      fil.effets.forEach(effet=>effets.add(effet));
      inserer(texte);
    });
    if (focus) { travail.focus({preventScroll:true}); window.scrollTo(0,0); }
  }
  afficher(false);
}
