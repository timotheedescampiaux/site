"use strict";

// Seules les bandes alimentent la proposition. Le premier jet reste dans son champ.
function composerMail(heure, inserer) {
  const {apercu,champ} = inserer;
  apercu.hidden = true;
  const bloc = element("section",null,"composition");
  const jet = element("textarea");
  jet.id = "jet";
  jet.rows = 2;
  jet.autocomplete = "off";
  jet.spellcheck = false;
  jet.oninput = ajusterChampMail(jet);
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
  let but, insertion;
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
    const b = bouton(nom,()=>choisir(id),"second");
    b.value = id;
    b.setAttribute("aria-pressed","false");
    choix.append(b);
  }
  function choisir(id) {
    but = id;
    for (const option of choix.children) option.setAttribute("aria-pressed",String(option.value===id));
    actualiser();
  }
  piece.onchange = select.onchange = actualiser;
  const appliquer = bouton("Insérer le brouillon",()=>{
    const contrainte = heure===16 ? "Le quai est libre à 16 h." : "Le quai ouvre à 15 h.";
    const info = piece.checked ? contrainte : "Nous avons bien reçu vos deux propositions.";
    const accord = creneau() ? " Pouvez-vous confirmer la livraison à "+creneau()+" h ?" :
      " Pouvez-vous confirmer un créneau ?";
    const texte = "Bonjour,\n"+info+(but==="accord" ? accord : "")+"\nMerci !";
    // Une annulation conserve la demande et l’intention du brouillon en cours.
    if (inserer(texte)) {
      insertion = {but, joint:piece.checked, heure:select.value,
        issue:but==="info" ? "info" : creneau() || "vague"};
      resume.textContent = demande.textContent;
    }
    afficherBrouillon();
  });
  function afficherBrouillon() {
    bandes.hidden = true;
    apercu.hidden = false;
    resume.hidden = modifier.hidden = false;
    champ.oninput();
    champ.focus();
    champ.scrollIntoView({block:"center"});
  }
  appliquer.disabled = true;
  function composer() {
    essai.hidden = resume.hidden = modifier.hidden = apercu.hidden = true;
    garder.hidden = !insertion;
    if (insertion) {
      piece.checked = insertion.joint;
      select.value = insertion.heure;
      choisir(insertion.but);
    }
    bandes.hidden = false;
    titre.focus();
  }
  const resume = element("p");
  const garder = bouton("Garder mon brouillon",afficherBrouillon,"second");
  const modifier = bouton("Modifier ma demande",composer,"second");
  resume.hidden = modifier.hidden = bandes.hidden = true;
  essai.append(element("h3","Avec tes mots"),invite,jet,
    element("p","Ce premier jet reste privé. Seuls tes choix serviront à rédiger."),
    bouton("Composer ma demande",composer));
  bandes.append(titre,aide,joindre,choix,horaire,demande,appliquer,garder);
  bloc.append(essai,bandes,resume,modifier);
  apercu.before(bloc);
  return ()=>insertion.issue;
}
