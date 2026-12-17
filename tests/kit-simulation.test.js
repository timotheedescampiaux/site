const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const {analyser,choisirReponse} = require("../prototypes/missions/kit/simulation");
const {calculer,recopier} = require("../prototypes/missions/kit/calcul");

function pilote(nom) {
  let mission;
  vm.runInNewContext(fs.readFileSync(__dirname+"/../prototypes/missions/kit/"+nom+".js","utf8"),{
    missionV2:m=>mission=m, Messagerie:{},Tableur:{},DocumentPapier:{}
  });
  return mission.etapes;
}
test("Accents, faute sur le nom, synonymes et relance",()=>{
  const [mail] = pilote("reformule");
  const ids = Array.from(analyser("Rassure Mme Ferand du RETARD, sois aimable",mail.ingredients));
  assert.deepEqual(ids,["qui","contexte","but","ton"]);
  const riche = choisirReponse(ids,mail);
  assert.match(riche,/Mme Ferrand/);
  assert.match(riche,/midi/);
  assert.doesNotMatch(choisirReponse([],mail),/midi/);
  const court = choisirReponse([...ids,...analyser("plus concis",mail.ingredients)],mail);
  assert.ok(court.length<riche.length);
  assert.match(court,/midi/);
  assert.deepEqual(analyser("DÉCISION pour la direction",Array.from(pilote("synthese")[0].ingredients)),["pour","decision"]);
});
test("Chaque suggestion active son ingrédient et chaque étape a un repli",()=>{
  for (const nom of ["reformule","synthese","formule"]) {
    for (const etape of pilote(nom)) {
      assert.ok(choisirReponse([],etape).length);
      for (const i of etape.ingredients) assert.ok(analyser(i.suggestion,[i]).includes(i.id),i.libelle);
    }
  }
});
test("Note orientée décision puis complément avec sources",()=>{
  const [note] = pilote("synthese");
  assert.match(choisirReponse(["decision","pages"],note),/Décision proposée.*p\. 14/s);
  assert.match(choisirReponse(["options","risques","pages","table"],note),/Vigilance \| .*37/);
});
const grille = [["Article","Stock","Seuil"],["Stylos",4,8],["Blocs",12,6],["Rubans","",5],["Boîtes",6,6],["Pochettes",0,9]];
test("Formules des pilotes, vide, égalité, zéro et références fixes",()=>{
  const [simple,amelioree] = [[],["vide"]].map(ids=>choisirReponse(ids,pilote("formule")[0]).split("\n")[0]);
  assert.equal(calculer(recopier(simple,2),grille),"Oui");
  assert.deepEqual([0,1,2,3,4].map(d=>calculer(recopier(amelioree,d),grille)),["Oui","Non","","Non","Oui"]);
  assert.equal(recopier('=SI($B2<C$2;"A2";"")',2),'=SI($B4<C$2;"A2";"")');
});
test("Agrégats et recherche exacte ou approchée",()=>{
  assert.equal(calculer("=SOMME(B2:B6)",grille),22);
  assert.equal(calculer("=MOYENNE(B2:B6)",grille),5.5);
  assert.equal(calculer('=NB.SI(B2:B6;">5")',grille),2);
  assert.equal(calculer('=RECHERCHEV("blocs";A2:C6;2;FAUX)',grille),12);
  assert.equal(calculer("=RECHERCHEV(3;A1:B2;2;VRAI)",[[1,10],[4,20]]),10);
  assert.throws(()=>calculer("=SOMME(B2:B6",grille));
  assert.throws(()=>calculer("=inconnue(1)",grille));
});
test("Une relance peut remplacer le registre en gardant le contexte",()=>{
  const {combiner} = require("../prototypes/missions/kit/simulation");
  const [mail] = pilote("reformule");
  const ids = combiner(["contexte","formel"],["ton"],mail.ingredients);
  assert.deepEqual(ids,["contexte","ton"]);
  assert.match(choisirReponse(ids,mail),/désolé.*midi/s);
});

test("Ponctuation des suggestions et durée mesurée",()=>{
  const {ajouterSuggestion,duree} = require("../prototypes/missions/kit/simulation");
  const phrase = ajouterSuggestion("Rassure Mme Ferand pour le retard  ","adopte un ton chaleureux.");
  assert.equal(phrase,"Rassure Mme Ferand pour le retard. Adopte un ton chaleureux.");
  assert.equal(ajouterSuggestion(phrase,"Adopte un ton chaleureux."),phrase);
  assert.equal(ajouterSuggestion("Et ensuite ?","précise."),"Et ensuite ? Précise.");
  assert.equal(duree(220800),"3 min 40");
  assert.equal(duree(5000),"0 min 05");
});

test("Le fournisseur reçoit une phrase complète avec ou sans contexte",()=>{
  const mail = pilote("reformule")[2];
  assert.match(choisirReponse([],mail),/livraison\.\nBien cordialement/);
  assert.match(choisirReponse(["contexte"],mail),/quai sera libre à 16 h/);
});
