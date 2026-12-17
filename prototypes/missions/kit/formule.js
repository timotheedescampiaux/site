"use strict";
const base = '=SI(B2<C2;"Oui";"Non")';
const robuste = '=SI(ESTNUM(B2);SI(B2<C2;"Oui";"Non");"")';
missionV2({
  id:"m-formule",stamp:"Formule éprouvée",titre:"Repère quoi commander",app:Tableur,
  objectif:"Complète D2 à D6 · Stocks inconnus en attente",unites:5,
  modele:"En [cellule], affiche Oui si [stock] est inférieur à [seuil], Non sinon. Si [stock] est vide, laisse la réponse vide. Vérifie avec [exemples].",
  lecon:"ESTNUM distingue un stock de zéro d’une case encore vide.",
  etapes:[{
    nom:"Formule de stock",fil:"stock",consigne:"Affiche Oui si le stock est sous le seuil, Non sinon. Commence en D2.",
    extrait:"B stock · C seuil · D commande — Rubans : B4 vide, C4 = 5.",
    indice:"En D2, je veux…",action:"Coller dans D2",suite:"Terminer le tableau",
    suggestions:["vide","colonnes","exemples"],
    ingredients:[
      {id:"regle",libelle:"Règle",motifs:[/\b(sous|inferieur|moins|seuil)\b|</],suggestion:"Oui si le stock est sous le seuil, Non sinon."},
      {id:"colonnes",libelle:"Colonnes",motifs:[/\b([bcd]2|colonnes?)\b/],suggestion:"En D2, compare le stock B2 au seuil C2."},
      {id:"exemples",libelle:"3 exemples",motifs:[/4.*8|12.*6|6.*6|\b(stylos|blocs|exemples?)\b/],suggestion:"4 sur 8 → Oui, 12 sur 6 → Non, 6 sur 6 → Non."},
      {id:"vide",libelle:"Cellule vide",motifs:[/\b(vides?|manque|manquants?|absents?|inconnus?|estnum|non renseignees?|non renseignes?|en attente|sans stock|pas de stock)\b/,/\b(?:pas|non) (?:renseigne|rempli)e?s?\b/],
        retrait:[/\b(?:sans estnum|formule simple|ne laisse pas .*vide|(?:retire|supprime|enleve) .*vide|vides? (?:comme|vaut|=|par) (?:un |des )?(?:zeros?|0))\b/],
        suggestion:"Si B est vide, laisse D vide."},
      {id:"couleur",libelle:"Mise en forme",motifs:[/\b(couleurs?|mise en forme|surligne|colore|conditionnelle)\b/],suggestion:"Explique la mise en forme conditionnelle."}
    ],
    reponses:[{texte:ids=>{
      const lignes = ids.includes("vide") ? [robuste,"ESTNUM accepte zéro et laisse les stocks inconnus en attente."] : [base,"Seul un stock sous le seuil donne Oui. Une case vide compte ici comme zéro."];
      if (ids.includes("colonnes")) lignes.push("À la recopie, B2 et C2 deviennent B3 et C3.");
      if (ids.includes("exemples")) lignes.push("4 sur 8 → Oui, 12 sur 6 → Non, 6 sur 6 → Non.");
      if (ids.includes("couleur")) lignes.push("Sur D2:D6, colore en doré les cellules dont le texte vaut Oui.");
      return lignes.join("\n");
    }}]
  }]
});
