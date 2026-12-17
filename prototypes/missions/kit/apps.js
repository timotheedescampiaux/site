"use strict";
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
    champ.placeholder = "Insère la réponse de l’Assistant, puis ajoute ta touche.";
    champ.readOnly = true;
    const outils = element("div",null,"outils");
    const envoi = bouton("Envoyer →",()=>{
      envoi.disabled = true;
      document.querySelector("#ouvrir").hidden = true;
      champ.readOnly = true;
      s.envois.push({nom:e.nom,texte:champ.value.trim()});
      liste.children[s.envois.length].querySelector("small").textContent = "Répondu";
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
    champ.oninput = ()=>{
      envoi.disabled = effacer.disabled = !champ.value.trim() || champ.readOnly;
      annuler.disabled = champ.readOnly || champ.value===champ.defaultValue;
    };
    champ.oninput();
    outils.append(envoi,annuler,effacer);
    editeur.append(element("strong","À · "+e.nom),champ,outils);
    volet.append(retour,lecture,repondre,editeur);
    boite.append(liste,volet);
    zone.append(boite);
    function vue(mode) {
      retour.textContent = mode==="edition"?"← Message":"← Réception";
      boite.dataset.vue = mode;
      if (tailleAssistant.matches) boite.scrollIntoView({block:"start"});
    }
    function lire(mail,apercu=false) {
      if (!apercu) s.lus.add(mail);
      const restants = e.boite.length-s.lus.size;
      compteur.textContent = "Réception · "+restants+" non lu"+(restants>1?"s":"");
      e.boite.forEach((m,i)=>{
        const b = liste.children[i+1];
        b.setAttribute("aria-pressed",String(m===mail));
        b.classList.toggle("nonlu",!s.lus.has(m));
      });
      lecture.replaceChildren(element("h2",mail.sujet),element("strong","De · "+mail.nom),
        element("p",mail.message),element("div",mail.contexte,"pense"));
      const envoye = s.envois[e.boite.indexOf(mail)];
      if (envoye) lecture.append(element("h3","Répondu"),element("div",envoye.texte));
      else if (mail!==e) lecture.append(bouton("Continuer avec "+e.nom,()=>lire(e),"second"));
      repondre.hidden = editeur.hidden = mail!==e;
      if (!apercu) vue("lecture");
    }
    e.boite.forEach((mail,i)=>{
      const b = bouton("",()=>lire(mail),"second");
      b.append(element("time",["09:42","09:31","09:18"][i]),element("strong",mail.nom),
        element("span",mail.sujet),element("small",s.envois[i]?"✓ Répondu":mail.message));
      liste.append(b);
    });
    boite.dataset.vue = "liste";
    lire(e,tailleAssistant.matches);
    return texte=>{
      if (editeur.classList.contains("depart")) return;
      lire(e);
      vue("edition");
      champ.readOnly = false;
      champ.defaultValue = champ.value = texte;
      champ.oninput();
      champ.focus();
    };
  },
  fin(zone,s) {
    zone.append(element("h2","Envoyés · 3"));
    for (const mail of s.envois) zone.append(element("strong",mail.nom),element("article",mail.texte));
  }
};

function feuille(zone,s) {
  const lignes = [["Article","Stock","Seuil","À commander"],["Stylos",4,8],["Blocs",12,6],["Rubans","",5],["Boîtes",6,6],["Pochettes",2,9]];
  const barre = element("input");
  barre.setAttribute("aria-label","Barre de formule");
  const legende = element("label","D2   ƒx   ");
  legende.append(barre);
  const grille = element("table");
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
        const valeur = f ? calculer(f,lignes) : "";
        const cellule = element("td",s.afficher ? f : valeur,valeur==="Oui"?"oui":"");
        cellule.title = f;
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
    dessiner();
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
    let delai;
    const copie = bouton("Recopier jusqu’à D6 ↓",recopie);
    zone.querySelector("table").onclick = ev=>{
      if (ev.target.matches("tr:nth-child(3) td:last-child") && !copie.hidden) copie.click();
    };
    function recopie() {
      copie.disabled = true;
      s.fin++;
      dessiner();
      if (s.fin<6) {
        delai = setTimeout(recopie,matchMedia("(prefers-reduced-motion: reduce)").matches?0:145);
        return;
      }
      copie.disabled = false;
      suite.hidden = false;
      copie.hidden = true;
      statut.textContent = e.bilan;
      suite.focus();
    }
    const suite = bouton(e.suite,suivant);
    copie.hidden = suite.hidden = true;
    function coller(f) {
      clearTimeout(delai);
      copie.disabled = false;
      suite.hidden = copie.hidden = true;
      const ancien = {...s};
      try {
        s.formule = f;
        s.fin = 2;
        dessiner();
        copie.hidden = false;
        statut.textContent = "D2 est prête. Étends la formule aux autres articles.";
      } catch {
        Object.assign(s,{formule:"",fin:0},ancien);
        dessiner();
        barre.value = f;
        statut.textContent = "Essaie la formule proposée par l’Assistant.";
      }
    }
    barre.readOnly = true;
    barre.oninput = ()=>{
      clearTimeout(delai);
      suite.hidden = copie.hidden = true;
      statut.textContent = "Appuie sur Entrée pour calculer.";
    };
    barre.onkeydown = ev=>{
      if (!barre.readOnly && ev.key==="Enter") coller(barre.value);
    };
    zone.append(copie,suite);
    return texte=>{
      barre.readOnly = false;
      coller(texte.split("\n")[0]);
      copie.focus();
    };
  },
  fin(zone,s) {
    feuille(zone,s).barre.readOnly = true;
    zone.append(element("p","Pour repérer les commandes, sélectionne D2:D6. Dans la mise en forme conditionnelle, choisis « texte égal à Oui » et un fond doré.","pense"));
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
  afficher(e.sources[e.ajout?3:0]);
  return numero=>{
    afficher(e.sources.find(source=>source[2]===numero));
    page.focus({preventScroll:true});
    lecteur.scrollIntoView({block:"center"});
  };
}
function enteteNote() {
  return element("h2","Note pour Karim · réunion de 14 h","enteteNote");
}
const DocumentPapier = {
  nom:"Document   /   Livraison",
  etape(zone,s,e,suivant) {
    const consulter = documentSource(zone,e);
    const note = element("textarea");
    note.className = "note";
    note.rows = 9;
    note.value = s.note || "";
    note.placeholder = "Ta synthèse apparaîtra ici.";
    note.setAttribute("aria-label","Note de décision");
    note.readOnly = true;
    const valider = bouton(e.suite,()=>{ s.note = note.value; suivant(); });
    valider.disabled = true;
    note.oninput = ()=>valider.disabled = !note.value.trim();
    zone.append(enteteNote(),note,valider);
    const inserer = texte=>{
      note.readOnly = false;
      note.value = (s.note ? s.note+"\n\n":"")+texte;
      note.oninput();
      note.focus();
      note.scrollTop = note.scrollHeight;
    };
    inserer.consulter = consulter;
    return inserer;
  },
  fin(zone,s) { zone.append(enteteNote(),element("article",s.note,"note")); }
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
