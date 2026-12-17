const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const {proposer} = require("../prototypes/missions/kit/simulation");
const calcul = require("../prototypes/missions/kit/calcul");

function charger(nom,contexte) {
  vm.runInNewContext(fs.readFileSync(__dirname+"/../prototypes/missions/kit/"+nom+".js","utf8"),contexte);
}
const moduleApps = {};
charger("apps",{module:moduleApps,...calcul});
const {commande,arrivage,fusionNote} = moduleApps.exports;

function fil(nom) {
  let mission;
  charger(nom,{missionV2:m=>mission=m,Tableur:{},DocumentPapier:{}});
  assert.equal(mission.etapes.length,1);
  let ids = [];
  return texte=>{
    const p = proposer(texte,ids,mission.etapes[0]);
    if (p) ids=p.ids;
    return p;
  };
}
const formule = p=>p.texte.split("\n")[0];
test("Stock · la première demande suffit, la recopie et l’essai utilisent la vraie grille",()=>{
  for (const demande of ["Si B est vide laisse D vide","Si le stock manque, laisse la case vide","Stock non renseigné","Stocks inconnus"]) {
    const demander = fil("formule");
    const f = formule(demander(demande));
    assert.match(f,/ESTNUM/);
    assert.deepEqual([...commande(f)],["Oui","Non","","Non","Oui"]);
    assert.deepEqual([...arrivage(f)],["","Oui","Non"]);
    assert.deepEqual([...commande(f)],["Oui","Non","","Non","Oui"]);
    assert.equal(formule(demander("Merci")),f);
    assert.doesNotMatch(formule(demander("Reviens à la formule simple")),/ESTNUM/);
  }
});
test("Stock · aucune progression automatique",()=>{
  const demander = fil("formule");
  assert.equal(demander("  "),null);
  const simple = demander("Compare B2 et C2");
  assert.equal(commande(formule(simple))[2],"Oui");
  assert.equal(demander("Merci !").texte,simple.texte);
  assert.equal(demander("Évidemment").texte,simple.texte);
  assert.match(demander("Case vide").texte,/ESTNUM/);
});
test("Note · format, citations et retrait explicite sont indépendants",()=>{
  const demander = fil("synthese");
  for (const t of ["Une page","Une page sans sources","En une page avec deux options sans sources"]) {
    assert.doesNotMatch(demander(t).texte,/p\. \d/);
  }
  const p = demander("Cite les pages");
  assert.match(p.texte,/Option 1.*\nOption 2/);
  assert.match(p.texte,/18 retards.*8 sur 100.*p\. 6.*p\. 14/);
  assert.match(p.texte,/Budget.*p\. 25/);
  assert.equal(demander("Merci").texte,p.texte);
  assert.match(demander("Ajoute les risques").texte,/Vigilance.*p\. 37/);
  assert.doesNotMatch(demander("Ne cite pas les pages").texte,/p\. \d/);
  assert.match(demander("Cite les pages").texte,/p\. 14/);
  assert.doesNotMatch(demander("Sans sources").texte,/p\. \d/);
});
test("Note · fusion par passage et références séparées du texte libre",()=>{
  const demander = fil("synthese");
  const initial = demander("Deux options et les risques").blocs;
  const budget = initial.find(b=>b.id==="budget");
  budget.texte += " À revoir jeudi.";
  budget.retouche = true;
  const suite = demander("En puces, cite les pages").blocs;
  const fusion = fusionNote(initial,suite);
  assert.match(fusion.find(b=>b.id==="delais").texte,/^•/);
  assert.equal(fusion.find(b=>b.id==="budget").texte,budget.texte);
  assert.deepEqual([...fusion.find(b=>b.id==="budget").pages],[25]);
  assert.equal(budget.pages.length,0);
  assert.ok(fusionNote(fusion,demander("Sans sources").blocs).every(b=>!b.pages.length));
});

// DOM minimal pour exercer les gestionnaires réels sans dépendance navigateur.
// Les dimensions, le défilement et la navigation clavier restent à tester sur appareil.
class Noeud {
  constructor(tag) {
    this.tag = tag;
    this.children = [];
    this.style = {};
    this.classList = {toggle(){},remove(){}};
    this.value = "";
  }
  append(...suite) { this.children.push(...suite); }
  replaceChildren(...suite) { this.children = suite; }
  setAttribute(k,v) { this[k] = v; }
  remove() { this.hidden = true; }
  focus() { this.actif = true; }
  scrollIntoView() {}
  getBoundingClientRect() { return {top:15}; }
  insertRow() {
    const tr = new Noeud("tr");
    this.append(tr);
    return tr;
  }
  visibles() {
    return this.hidden ? [] : [this,...this.children.flatMap(x=>x.visibles?.() || [])];
  }
  querySelectorAll(tag) { return this.visibles().filter(x=>x.tag===tag); }
  querySelector(tag) { return this.querySelectorAll(tag)[0]; }
}

function jouer(nom) {
  const dom = {};
  for (const id of ["game","objectif","atelier","travail","assistant","ouvrir"]) dom["#"+id] = new Noeud(id);
  const app = dom["#travail"], chat = dom["#assistant"];
  const resultats = [];
  const contexte = {
    document:{querySelector:k=>dom[k],createElement:t=>new Noeud(t)},
    window:{scrollBy(){}},matchMedia:()=>({matches:false}),
    ResizeObserver:class{observe(){}},performance,
    KenloEngine:{recordMissionStart(){},recordMissionResult(r){resultats.push(r);}},
    Carnet:{reward(){return "";}}
  };
  for (const script of ["simulation","calcul","apps","assistant","objectif","mission-v2",nom]) charger(script,contexte);
  function clic(label,zone=app) {
    const b = zone.visibles().find(x=>x.tag==="button" && x.textContent===label);
    assert.ok(b && !b.disabled,label);
    b.onclick();
    return b;
  }
  function demander(value) {
    const el = chat.querySelector("textarea");
    el.value = value;
    el.oninput();
    clic("Demander",chat);
  }
  function terminer(label) {
    clic(label).onclick();
    assert.equal(resultats.length,1);
    assert.equal(resultats[0].earned,true);
    assert.deepEqual(Object.keys(resultats[0]).sort(),["earned","score","stamp","total"]);
  }
  return {app,chat,clic,demander,terminer,objectif:dom["#objectif"]};
}

test("Tableur · une recopie, remplacement sur cinq lignes, essai et annulation",()=>{
  const {app,chat,clic,demander,terminer,objectif} = jouer("formule");
  demander("Aide-moi");
  clic("Coller dans D2",chat);
  clic("Recopier jusqu’à D6 ↓");
  clic("Ajuster",chat);
  demander("B vide");
  clic("Coller dans D2",chat);
  const valeurs = ()=>app.querySelectorAll("tr").slice(2).map(r=>r.children.at(-1).textContent);
  assert.deepEqual(valeurs(),["Oui","Non","","Non","Oui"]);
  assert.equal(objectif.querySelector("span").textContent,"5 / 5");
  clic("Tester un arrivage");
  clic("Fermer l’essai");
  assert.equal(valeurs()[2],"");
  clic("Annuler");
  assert.equal(valeurs()[2],"Oui");
  terminer("Terminer le tableau");
});

test("Document · retour à la citation, retouche protégée et remplacement réversible",()=>{
  const {app,chat,clic,demander,terminer} = jouer("synthese");
  demander("Deux options sans sources");
  clic("Insérer dans la note",chat);
  const champ = app.querySelector("textarea");
  champ.value += " ajout";
  champ.oninput();
  clic("Ajuster",chat);
  demander("Cite les pages et ajoute les risques");
  const lien = clic("p. 14",chat);
  assert.match(app.querySelector("mark").textContent,/8 retards/);
  clic("Retour au passage");
  assert.ok(lien.actif);
  clic("Insérer dans la note",chat);
  assert.match(app.querySelector("textarea").value,/ajout/);
  clic("Remplacer ce passage");
  assert.doesNotMatch(app.querySelector("textarea").value,/ajout/);
  clic("Annuler");
  assert.match(app.querySelector("textarea").value,/ajout/);
  terminer("Finaliser la note");
});
