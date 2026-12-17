"use strict";

// Seules les bandes alimentent la proposition. Le premier jet reste dans son champ.
function composerMail(heure, inserer) {
  const bloc = element("section",null,"composition");
  const jet = element("textarea");
  jet.id = "jet";
  jet.rows = 2;
  jet.autocomplete = "off";
  jet.spellcheck = false;
  jet.oninput = ()=>{
    jet.style.height = "auto";
    jet.style.height = jet.scrollHeight+4+"px";
  };
  const invite = element("label","Dis ta demande à voix haute ou écris-la ici (facultatif).");
  invite.htmlFor = jet.id;
  const essai = element("div");
  const bandes = element("div");
  const titre = element("h3","Ta demande au fournisseur");
  titre.tabIndex = -1;
  const aide = element("details");
  aide.open = heure===16;
  aide.append(element("summary","Un indice"),"Que sait le fournisseur sur le quai ? Qu’attends-tu de lui ?");
  const piece = element("input");
  piece.type = "checkbox";
  const joindre = element("label");
  joindre.append(piece,"Joindre la note du quai");
  const choix = element("div",null,"puces");
  const horaire = element("label","Créneau à demander");
  const select = element("select");
  select.append(new Option("Sans précision",""));
  for (const h of [9,15,17]) select.append(new Option(h+" h",String(h)));
  horaire.append(select);
  horaire.hidden = true;
  const demande = element("p");
  demande.setAttribute("role","status");
  let but, issue;
  function creneau() {
    return heure===17 ? select.value : piece.checked ? "16" : "";
  }
  function actualiser() {
    horaire.hidden = heure!==17 || but!=="accord";
    if (!but) return;
    const objet = creneau() ? "la livraison à "+creneau()+" h" : "un créneau";
    const action = but==="accord" ? "demande-lui de confirmer "+objet :
      piece.checked ? "informe-le de nos disponibilités" : "accuse réception de son message";
    demande.textContent = "Réponds au fournisseur à partir de son offre. "+
      (piece.checked ? "En tenant compte de la note jointe, " : "Avec la seule offre, ")+action+".";
    appliquer.disabled = false;
  }
  for (const [id,nom] of [["info","Informer"],["accord","Obtenir un accord"]]) {
    const b = bouton(nom,()=>{
      but = id;
      for (const option of choix.children) option.setAttribute("aria-pressed",String(option===b));
      actualiser();
    },"second");
    b.setAttribute("aria-pressed","false");
    choix.append(b);
  }
  piece.onchange = select.onchange = actualiser;
  const appliquer = bouton("Insérer le brouillon",()=>{
    const contrainte = heure===16 ? "Le quai est libre à 16 h." : "Le quai ouvre à 15 h.";
    const info = piece.checked ? contrainte : "Nous avons bien reçu vos deux propositions.";
    const accord = creneau() ? " Pouvez-vous confirmer la livraison à "+creneau()+" h ?" :
      " Pouvez-vous confirmer un créneau ?";
    const texte = "Bonjour,\n"+info+(but==="accord" ? accord : "")+"\nMerci !";
    if (!inserer(texte)) return;
    // Les choix ultérieurs ne valent qu’à la prochaine insertion.
    issue = but==="info" ? "info" : creneau() || "vague";
    bandes.hidden = true;
    modifier.hidden = false;
    inserer.champ.scrollIntoView({block:"center"});
  });
  appliquer.disabled = true;
  function composer() {
    essai.hidden = modifier.hidden = true;
    bandes.hidden = false;
    titre.focus();
  }
  const modifier = bouton("Modifier ma demande",composer,"second");
  modifier.hidden = bandes.hidden = true;
  essai.append(element("h3","Avec tes mots"),invite,jet,
    element("p","Ce premier jet reste privé. Seuls tes choix serviront à rédiger."),
    bouton("Composer ma demande",composer));
  bandes.append(titre,aide,joindre,choix,horaire,demande,appliquer);
  bloc.append(essai,bandes,modifier);
  inserer.champ.parentElement.prepend(bloc);
  return ()=>issue;
}
