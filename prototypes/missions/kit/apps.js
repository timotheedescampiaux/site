"use strict";
// Un seul défilement, même sans prise en charge de field-sizing.
function ajusterChampMail(champ) {
  function ajuster() {
    champ.style.height = "auto";
    champ.style.height = champ.scrollHeight+4+"px";
  }
  let largeur;
  new ResizeObserver(([{contentRect}])=>{
    if (contentRect.width && largeur!==contentRect.width) {
      largeur = contentRect.width;
      ajuster();
    }
  }).observe(champ);
  return ajuster;
}

const Messagerie = {
  nom:"Messagerie",
  etape(zone,s,e,suivant) {
    s.envois ||= [];
    s.lus ||= new Set();
    const boite = element("div",null,"boite");
    const liste = element("div",null,"reception");
    const compteur = element("strong");
    liste.append(compteur);
    const volet = element("div",null,"volet");
    const retour = bouton("← Réception",()=>vue(boite.dataset.vue==="edition"?"lecture":"liste"),"second mobile");
    const lecture = element("article");
    const repondre = bouton("↩ Répondre",()=>vue("edition"),"mobile");
    const editeur = element("div",null,"editeur");
    const champ = element("textarea");
    champ.rows = 6;
    champ.setAttribute("aria-label","Ta réponse");
    champ.placeholder = "Écris ta réponse ou insère un brouillon.";
    champ.autocomplete = "off";
    champ.spellcheck = false;
    const precision = element("label","Après ta retouche, que veux-tu dire ?");
    const intention = element("select");
    intention.append(new Option("Précise ton intention",""));
    for (const [code,nom] of e.intentions || []) intention.append(new Option(nom,code));
    precision.append(intention);
    const outils = element("div",null,"outils");
    const envoi = bouton("Envoyer →",()=>{
      envoi.disabled = true;
      if (!e.intentions) document.querySelector("#ouvrir").hidden = true;
      champ.readOnly = true;
      const index = e.boite.indexOf(e);
      const mail = {nom:e.nom,texte:champ.value.trim(),retouche:champ.value!==champ.defaultValue};
      if (mail.retouche && e.intentions) mail.intention = intention.value;
      s.envois[index] = mail;
      champ.oninput();
      if (e.apresEnvoi) {
        e.apresEnvoi(mail,{recevoir,reprendre,suivant});
        lire(e);
        return;
      }
      editeur.classList.add("depart");
      setTimeout(suivant,matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 540);
    });
    const effacer = bouton("Effacer",()=>{
      champ.value = "";
      champ.oninput();
      champ.focus();
    },"second");
    const annuler = bouton("Rétablir",()=>{
      champ.value = champ.defaultValue;
      champ.oninput();
      champ.focus();
    },"second");
    const ajuster = e.intentions ? ajusterChampMail(champ) : null;
    function actualiser() {
      precision.hidden = !e.intentions || champ.value===champ.defaultValue || !champ.value.trim();
      effacer.disabled = !champ.value.trim() || champ.readOnly;
      envoi.disabled = effacer.disabled || (!precision.hidden && !intention.value);
      annuler.disabled = champ.readOnly || champ.value===champ.defaultValue;
    }
    intention.onchange = actualiser;
    champ.oninput = ()=>{
      ajuster?.();
      intention.value = "";
      actualiser();
    };
    champ.oninput();
    outils.append(envoi,annuler,effacer);
    const apercu = element("div");
    apercu.append(element("strong","À · "+e.nom),champ,precision,outils);
    editeur.append(apercu);
    volet.append(retour,lecture,repondre,editeur);
    boite.append(liste,volet);
    zone.append(boite);
    function vue(mode) {
      retour.textContent = mode==="edition"?"← Message":"← Réception";
      boite.dataset.vue = mode;
      if (!e.intentions && tailleAssistant.matches) boite.scrollIntoView({block:"start"});
    }
    function lire(mail,sansLecture=false) {
      if (!sansLecture) s.lus.add(mail);
      const restants = e.boite.length-s.lus.size;
      compteur.textContent = "Réception · "+restants+" non lu"+(restants>1?"s":"");
      e.boite.forEach((m,i)=>{
        const b = liste.children[i+1];
        b.setAttribute("aria-pressed",String(m===mail));
        b.classList.toggle("nonlu",!s.lus.has(m));
        b.querySelector("small").textContent = s.envois[i] ? "✓ Répondu" : m.message;
      });
      lecture.replaceChildren(element("h2",mail.sujet),element("strong","De · "+mail.nom),
        element("p",mail.message),element("div",mail.contexte,"pense"));
      const envoye = s.envois[e.boite.indexOf(mail)];
      if (envoye) lecture.append(element("h3",envoye.etat || "Répondu"),element("div",envoye.texte,"envoye"));
      if (envoye?.reponse) lecture.append(element("h3","Réponse simulée · "+mail.nom),element("p",envoye.reponse));
      if (mail!==e) lecture.append(bouton("Continuer avec "+e.nom,()=>{
        lire(e);
        liste.children[e.boite.indexOf(e)+1].focus();
      },"second"));
      repondre.hidden = editeur.hidden = mail!==e || champ.readOnly;
      if (!sansLecture) vue("lecture");
    }
    e.boite.forEach((mail,i)=>{
      const b = bouton("",()=>lire(mail),"second");
      b.append(element("time",["09:42","09:31","09:18"][i]),element("strong",mail.nom),
        element("span",mail.sujet),element("small"));
      liste.append(b);
    });
    boite.dataset.vue = "liste";
    lire(e,!e.intentions && tailleAssistant.matches);
    if (e.intentions) {
      retour.hidden = true;
      repondre.remove();
    }
    function recevoir(texte) {
      s.envois[e.boite.indexOf(e)].reponse = texte;
      lire(e);
      const titre = lecture.querySelector("h3:last-of-type");
      titre.tabIndex = -1;
      titre.focus();
    }
    function reprendre() {
      envoi.disabled = champ.readOnly = false;
      if (!e.intentions) document.querySelector("#ouvrir").hidden = false;
      lire(e);
      vue("edition");
      champ.oninput();
      champ.focus();
    }
    function inserer(texte) {
      if (champ.readOnly) return false;
      if (champ.value!==champ.defaultValue &&
          !window.confirm("Remplacer ton texte retouché par le nouveau brouillon ?")) return false;
      lire(e);
      vue("edition");
      champ.readOnly = false;
      apercu.hidden = false;
      champ.defaultValue = champ.value = texte;
      champ.oninput();
      champ.focus();
      return true;
    }
    inserer.apercu = apercu;
    inserer.champ = champ;
    return inserer;
  },
  fin(zone,s) {
    zone.append(element("h2","Envoyés · "+s.envois.length));
    for (const mail of s.envois) zone.append(element("strong",mail.nom),element("article",mail.texte));
  }
};

const stock = [["Article","Stock","Seuil","À commander"],["Stylos",4,8],["Blocs",12,6],["Rubans","",5],["Boîtes",6,6],["Pochettes",2,9]];

function commande(formule,lignes=stock) {
  return lignes.slice(1).map((_,i)=>calculer(recopier(formule,i),lignes));
}
function arrivage(formule) {
  return ["",0,5].map(n=>{
    const copie = stock.map(ligne=>ligne.slice());
    copie[3][1] = n;
    return commande(formule,copie)[2];
  });
}
function feuille(zone,s) {
  const lignes = stock;
  const barre = element("textarea");
  barre.rows = 2;
  barre.setAttribute("aria-label","Barre de formule");
  const legende = element("label","D2   ƒx   ");
  legende.append(barre);
  const grille = element("table");
  grille.setAttribute("aria-label","Stock et commandes");
  const statut = element("div");
  statut.role = "status";
  function dessiner() {
    grille.replaceChildren();
    [["A","B","C","D"],...lignes].forEach((row,y)=>{
      const tr = grille.insertRow();
      tr.append(element("th",y||""));
      row.forEach(v=>tr.append(element(y<2?"th":"td",v)));
      if (y>=2) {
        const f = y<=s.fin ? recopier(s.formule,y-2) : "";
        const valeur = f ? s.valeurs[y-2] : "";
        const cellule = element("td",s.afficher ? f : valeur,valeur==="Oui"?"oui":"");
        cellule.title = f;
        if (f && valeur==="" && !s.afficher) cellule.setAttribute("aria-label","En attente");
        tr.append(cellule);
      }
    });
    barre.value = s.formule || "";
  }
  dessiner();
  const outils = element("div",null,"outils");
  const couleurs = bouton("Surbrillance",()=>{
    couleurs.setAttribute("aria-pressed",String(!grille.classList.toggle("neutre")));
  },"second");
  couleurs.setAttribute("aria-pressed","true");
  const afficher = bouton("Formules",()=>{
    s.afficher = !s.afficher;
    afficher.setAttribute("aria-pressed",String(s.afficher));
    const saisie = barre.value;
    dessiner();
    barre.value = saisie;
  },"second");
  afficher.setAttribute("aria-pressed",String(!!s.afficher));
  outils.append(element("strong","A1:D6"),afficher,couleurs);
  legende.className = "formule";
  zone.append(outils,legende,grille,element("span","▦  Stock","feuille"),statut);
  return {barre,statut,dessiner};
}
const Tableur = {
  nom:"Tableur   /   Stock",
  etape(zone,s,e,suivant) {
    const {barre,statut,dessiner} = feuille(zone,s);
    e.lignes = stock.slice(1);
    e.apercu = texte=>{
      const v = commande(texte.split("\n")[0]);
      return "D2 · Stylos → "+v[0]+"\nD4 · Rubans → "+(v[2] || "en attente");
    };
    const copie = bouton("Recopier jusqu’à D6 ↓",()=>{
      s.fin = 6;
      actualiser();
      suite.focus();
    });
    const suite = bouton(e.suite,suivant);
    const appliquer = bouton("Calculer",()=>coller(barre.value),"second");
    const essai = element("div",null,"pense");
    const tester = bouton("Tester un arrivage",()=>{
      const valeurs = arrivage(s.formule);
      essai.replaceChildren(element("strong","Rubans · seuil 5 · essai sans modifier la commande"));
      valeurs.forEach((v,i)=>essai.append(element("div",["Vide","0","5"][i]+" → "+(v===""?"en attente":v))));
      essai.append(bouton("Fermer l’essai",()=>{ essai.hidden = true; tester.focus(); },"second"));
      essai.hidden = false;
      essai.tabIndex = -1;
      essai.focus();
    },"second");
    const historique = [];
    const annuler = bouton("Annuler",()=>{
      if (appliquer.hidden) Object.assign(s,historique.pop());
      actualiser();
      barre.focus();
    },"second");
    const grille = zone.querySelector("table");
    grille.onclick = ev=>{
      if (!ev.target.matches("tr:nth-child(3) td:last-child")) return;
      if (!copie.hidden) copie.click();
      else barre.focus();
    };
    function actualiser() {
      dessiner();
      s.progres(s.fin ? s.fin-1 : 0);
      essai.hidden = appliquer.hidden = true;
      annuler.disabled = !historique.length;
      copie.hidden = s.fin!==2;
      suite.hidden = tester.hidden = s.fin!==6;
      if (s.fin===6) {
        const oui = stock.slice(1).filter((_,i)=>s.valeurs[i]==="Oui").map(l=>l[0]);
        s.observation = "À commander · "+(oui.join(", ") || "aucun Oui")+". Rubans · "+
          (s.valeurs[2]===""?"en attente":s.valeurs[2])+".";
      }
      statut.textContent = s.fin===6 ? s.observation : s.fin===2 ?
        "D2 est prête. Touche D2 ou recopie avec le bouton." : "Demande une formule ou écris-la dans D2.";
    }
    function coller(formule) {
      let valeurs;
      try {
        valeurs = commande(formule);
        if (!valeurs.every(v=>["Oui","Non",""].includes(v))) throw Error();
      } catch {
        statut.textContent = "Formule non reconnue. Utilise Oui, Non ou une chaîne vide.";
        barre.focus();
        return;
      }
      if (formule!==s.formule) historique.push({formule:s.formule,fin:s.fin,valeurs:s.valeurs});
      Object.assign(s,{formule,valeurs,fin:s.fin || 2});
      actualiser();
      (copie.hidden ? tester : copie).focus();
    }
    barre.oninput = ()=>{
      suite.hidden = copie.hidden = tester.hidden = essai.hidden = true;
      appliquer.hidden = false;
      annuler.disabled = false;
      statut.textContent = "Appuie sur Entrée pour calculer.";
    };
    barre.onkeydown = ev=>{
      if (ev.key==="Enter" && !ev.isComposing) { ev.preventDefault(); coller(barre.value); }
    };
    zone.append(appliquer,copie,annuler,tester,essai,suite);
    actualiser();
    return texte=>coller(texte.split("\n")[0]);
  },
  fin(zone,s) {
    feuille(zone,s).barre.readOnly = true;
  }
};

function documentSource(zone,e) {
  const lecteur = element("div",null,"lecteur");
  const vignettes = element("div",null,"vignettes");
  const page = element("article");
  page.tabIndex = -1;
  function afficher(source) {
    const [pages,nom,n,phrase] = source;
    [...vignettes.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(e.sources[i]===source)));
    page.replaceChildren(element("small","Livraisons · p. "+n+" / 40"),element("h3",nom),
      element("mark",phrase),element("small","Extrait · pages "+pages));
  }
  for (const source of e.sources) {
    const b = bouton("p. "+source[2],()=>afficher(source),"second");
    b.title = source[1];
    vignettes.append(b);
  }
  lecteur.append(vignettes,page);
  zone.append(element("strong","Dossier · 40 pages · 4 extraits"),lecteur);
  afficher(e.sources[0]);
  const retour = bouton("Retour au passage",()=>{}, "second");
  retour.hidden = true;
  lecteur.append(retour);
  return (numero,origine)=>{
    const position = origine.getBoundingClientRect().top;
    afficher(e.sources.find(source=>source[2]===numero));
    retour.hidden = false;
    retour.onclick = ()=>{
      retour.hidden = true;
      origine.focus({preventScroll:true});
      window.scrollBy(0,origine.getBoundingClientRect().top-position);
    };
    page.focus({preventScroll:true});
    page.scrollIntoView({block:"center"});
  };
}
function renvois(bloc,consulter) {
  const liens = element("span",null,"renvois");
  for (const n of bloc.pages) {
    const lien = bouton("p. "+n,()=>consulter(n,lien),"citation");
    liens.append(lien);
  }
  return liens;
}
function enteteNote() {
  return element("h2","Note pour Karim · réunion de 14 h","enteteNote");
}

// Le texte retouché appartient au joueur. Les renvois suivent la demande séparément.
function fusionNote(actuels,proposes) {
  const resultat = proposes.map(b=>{
    const ancien = actuels.find(a=>a.id===b.id);
    return ancien?.retouche ? {...b,texte:ancien.texte,retouche:true} : {...b};
  });
  for (const a of actuels) {
    if (a.retouche && !proposes.some(b=>b.id===a.id)) resultat.push({...a,pages:[]});
  }
  return resultat;
}
const DocumentPapier = {
  nom:"Document   /   Livraison",
  etape(zone,s,e,suivant) {
    const consulter = documentSource(zone,e);
    s.sources = e.sources;
    const note = element("div",null,"note");
    const historique = [];
    let blocs = [{id:"libre",texte:"",pages:[]}], modele = [];
    const annuler = bouton("Annuler",()=>{
      ({blocs,modele} = historique.pop());
      afficher();
    },"second");
    const valider = bouton(e.suite,()=>{
      s.note = blocs.filter(b=>b.texte.trim());
      const options = s.note.filter(b=>["maintien","essai"].includes(b.id));
      s.observation = options.length===2 ? "Deux options à comparer pour le second passage." :
        "Note déposée · "+s.note.length+" passage(s).";
      if (s.note.some(b=>b.retouche)) s.observation += " Relis les passages retouchés et vérifie leurs sources.";
      suivant();
    });
    function sauver() {
      historique.push({blocs:blocs.map(b=>({...b})),modele});
      annuler.disabled = false;
    }
    function afficher(cible,deplacer=true) {
      note.replaceChildren();
      annuler.disabled = !historique.length;
      valider.disabled = !blocs.some(b=>b.texte.trim());
      for (const b of blocs) {
        const champ = element("textarea");
        champ.value = b.texte;
        champ.placeholder = "Écris ici ou insère la proposition.";
        champ.setAttribute("aria-label","Note de décision · "+b.id);
        champ.rows = 2;
        let modifie = false;
        champ.onblur = ()=>modifie=false;
        champ.oninput = ()=>{
          if (!modifie) sauver();
          modifie = true;
          b.texte = champ.value;
          b.retouche = true;
          valider.disabled = !blocs.some(a=>a.texte.trim());
          remplacer.hidden = !original;
          ajusterHauteur();
        };
        function ajusterHauteur() {
          champ.style.height = "auto";
          champ.style.height = champ.scrollHeight+4+"px";
        }
        const original = modele.find(a=>a.id===b.id);
        const remplacer = bouton("Remplacer ce passage",()=>{
          sauver();
          Object.assign(b,original,{retouche:false});
          afficher(b.id);
        },"second");
        remplacer.hidden = !original || !b.retouche;
        remplacer.setAttribute("aria-label","Remplacer ce passage · "+b.id);
        note.append(champ,renvois(b,consulter),remplacer);
        ajusterHauteur();
        if (b.id===cible) champ.focus();
      }
      if (deplacer && !cible) {
        note.tabIndex = -1;
        note.focus({preventScroll:true});
        note.scrollIntoView({block:"start"});
      }
    }
    zone.append(enteteNote(),note,annuler,valider);
    afficher(null,false);
    const inserer = (_,proposition)=>{
      if (modele.length && JSON.stringify(modele)===JSON.stringify(proposition)) {
        note.focus();
        return;
      }
      sauver();
      modele = proposition;
      blocs = fusionNote(blocs,modele);
      afficher();
    };
    inserer.consulter = consulter;
    return inserer;
  },
  fin(zone,s) {
    const consulter = documentSource(zone,{sources:s.sources});
    const note = element("article",null,"note");
    for (const b of s.note) note.append(element("p",b.texte),renvois(b,consulter));
    zone.append(enteteNote(),note);
  }
};

const Agenda = {
  nom:"Agenda",
  etape(zone,s,e,suivant) {
    const liste = element("ol");
    for (const rdv of e.creneaux) liste.append(element("li",rdv));
    const ajout = element("li","Créneau libre","pense");
    liste.append(ajout);
    const ok = bouton("Confirmer le rendez-vous",()=>{ s.rdv = ajout.textContent; suivant(); });
    ok.disabled = true;
    zone.append(liste,ok);
    return texte=>{ ajout.textContent = texte; ok.disabled = false; ok.focus(); };
  },
  fin(zone,s) { zone.append(element("h2","Rendez-vous confirmé"),element("article",s.rdv)); }
};

if (typeof module !== "undefined") module.exports = {commande,arrivage,fusionNote};
