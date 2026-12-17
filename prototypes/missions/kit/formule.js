"use strict";
const reglesStock = [
  {
    choix:"Compter zéro",
    effet:"Rubans · Achat proposé",
    instruction:"Compte un stock vide comme zéro.",
    formule:'=SI(B2<C2;"Oui";"Non")'
  },
  {
    choix:"Attendre le relevé",
    effet:"Rubans · En attente",
    instruction:"Si le stock manque, laisse la réponse vide.",
    formule:'=SI(ESTNUM(B2);SI(B2<C2;"Oui";"Non");"")'
  }
];

function commandeValide(cellules, tests) {
  const attendus = ["Oui","Non","","Non","Oui"];
  return cellules.length === 5 && tests.length === 3 &&
    attendus.every((valeur,i)=>cellules[i]?.valeur === valeur &&
      cellules[i].formule === recopier(reglesStock[1].formule,i)) &&
    ["","Oui","Non"].every((valeur,i)=>tests[i] === valeur);
}

missionV2({
  stamp:"Formule éprouvée",
  titre:"Une formule pour cinq articles",
  scene:"Tu prépares la commande de fournitures pour les achats. Commande sous le seuil, ne commande pas si le stock atteint ou dépasse le seuil et attends le comptage si le stock manque. Fais écrire une formule à l’Assistant, recopie-la sur les cinq articles et teste-la. Tu réussis si la commande contient tous les articles nécessaires et aucun achat incertain.",
  guide(racine, parcours) {
    monterStock(racine, parcours, reglesStock, (cellules, tests)=>{
      const regle = commandeValide(cellules, tests);
      const issue = parcours.constater({
        regle,
        message:regle ? "Commande prête · Stylos et Pochettes. Rubans en attente du relevé." : "Les rubans sont ajoutés sans inventaire.",
        acquis:"Tu sais maintenant faire écrire et recopier une formule qui distingue un stock nul d’un stock inconnu.",
        modele:"En [cellule], compare [stock] à [seuil]. Affiche Oui en dessous, Non sinon. Si le stock manque, laisse la réponse vide. Teste la formule avec une case vide, zéro et le seuil exact."
      });
      if (!regle) return issue;
      const essai = parcours.essai("Nouveau lot · Stock 0, seuil 3. Faut-il commander ?",
        ["Oui","Non","En attente"], (choix,premier)=>{
          if (premier) essai.dataset.premierEssai = choix === "Oui" ? "réussi" : "à reprendre";
          return "Oui. Zéro est une quantité connue, inférieure à 3.";
        });
    });
  }
});
