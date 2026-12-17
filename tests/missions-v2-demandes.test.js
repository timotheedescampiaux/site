const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const calcul = require("../prototypes/missions/kit/calcul");

function charger(nom, contexte) {
  const fichier = __dirname + "/../prototypes/missions/kit/" + nom + ".js";
  vm.runInNewContext(fs.readFileSync(fichier, "utf8"), contexte, {filename: fichier});
}

function stockGuide() {
  const contexte = {...calcul, missionV2: () => {}};
  for (const nom of ["apps", "stock-guide", "formule"]) charger(nom, contexte);
  const grille = vm.runInNewContext("stock", contexte);
  const regles = vm.runInNewContext("reglesStock", contexte);
  const cellules = regles.map(regle => grille.slice(1).map((_, i) => {
    const formule = calcul.recopier(regle.formule, i);
    return {formule, valeur: calcul.calculer(formule, grille)};
  }));
  return {grille, cellules, ...contexte};
}

test("Tableur · les deux productions et le test sur copie distinguent vide, zéro et seuil", () => {
  const {grille, cellules: [simple, attente], testerRubans, commandeValide} = stockGuide();
  const avant = JSON.stringify(grille);
  assert.equal(simple[0].formule, '=SI(B2<C2;"Oui";"Non")');
  assert.equal(attente[2].formule, '=SI(ESTNUM(B4);SI(B4<C4;"Oui";"Non");"")');
  assert.deepEqual([...simple.map(c => c.valeur)], ["Oui","Non","Oui","Non","Oui"]);
  assert.deepEqual([...attente.map(c => c.valeur)], ["Oui","Non","","Non","Oui"]);
  const tests = testerRubans(attente[2].formule);
  assert.deepEqual([...tests], ["","Oui","Non"]);
  assert.equal(JSON.stringify(grille), avant);
  assert.equal(commandeValide(simple, tests), false);
  assert.equal(commandeValide(attente, tests), true);
});

test("Tableur · chaque résultat, chaque formule et les trois essais sont nécessaires", () => {
  const {cellules: [, lignes], commandeValide} = stockGuide();
  const tests = ["","Oui","Non"];
  for (const i of lignes.keys()) {
    for (const changement of [{formule:""}, {valeur:"?"}]) {
      const copie = lignes.slice();
      copie[i] = {...copie[i], ...changement};
      assert.equal(commandeValide(copie, tests), false);
    }
  }
  assert.equal(commandeValide(lignes.slice(1), tests), false);
  for (const i of tests.keys()) {
    assert.equal(commandeValide(lignes, tests.map((v,j) => i === j ? "?" : v)), false);
  }
  assert.equal(commandeValide(lignes, tests.slice(1)), false);
});

test("Document · deux options intactes, preuve page 14 et conclusion limitée au secteur testé", () => {
  let config;
  charger("synthese", {
    missionV2: m => m.guide(),
    NoteGuidee: {monter: (_, parcours, options) => { config = options; }}
  });
  const {plans, conclusions, deposable} = config;
  const [resume, comparaison] = plans;
  assert.deepEqual([...comparaison.blocs], [
    "Garder la tournée actuelle — On observe 18 retards sur 100 colis (p. 6).",
    "Prolonger l’essai du second passage — On observe 8 retards sur 100 colis pendant l’essai (p. 14). Le second passage coûte 120 € par semaine pour un plafond de 150 € (p. 25). Il faut un chauffeur de réserve (p. 37)."
  ]);
  const fin = "On observe 8 retards sur 100 sur le seul secteur testé. (p. 14 et 37)";
  // Le navigateur vérifie aussi la structure réelle des renvois dans missions-v2.spec.js.
  const paragraphe = textContent => ({textContent, isEqualNode: autre => autre.textContent === textContent});
  const accepte = (textes, page = 14) => deposable({childNodes: textes.map(paragraphe)}, page, paragraphe);
  const complet = [...comparaison.blocs, fin];
  assert.equal(accepte(complet), true);
  assert.equal(accepte(complet, 25), false);
  assert.equal(accepte(resume.blocs), false);
  assert.equal(accepte(comparaison.blocs), false);
  assert.equal(accepte([...comparaison.blocs, conclusions[0] + " (p. 14 et 37)"]), false);
  for (const i of complet.keys()) {
    assert.equal(accepte(complet.map((v,j) => i === j ? v + "!" : v)), false);
  }
});

// DOM réduit aux opérations du socle et du tronc commun. Le focus et la mise
// en page sont contrôlés par les scénarios navigateur.
class Noeud {
  constructor(tag) {
    this.tag = tag;
    this.children = [];
    this.classList = {add() {}};
  }
  append(...suite) { this.children.push(...suite); }
  replaceChildren(...suite) { this.children = suite; }
  set textContent(texte) { this.replaceChildren(texte); }
  get textContent() { return this.children.map(n => n.textContent ?? n).join(""); }
  setAttribute(nom, valeur) { this[nom] = valeur; }
  focus() {}
  scrollIntoView() {}
  trouver(tag, valeur) {
    if (this.tag === tag && (this.value === valeur || this.textContent === valeur)) return this;
    for (const enfant of this.children) {
      const cible = enfant.trouver?.(tag, valeur);
      if (cible) return cible;
    }
  }
}

test("Courrier · modifier la demande conserve la note et régénère la question", () => {
  const contexte = {window:{}, document:{createElement: tag => new Noeud(tag)},
    KenloEngine:{recordMissionStart() {}}};
  charger("parcours", contexte);
  charger("compose", contexte);
  const parcours = contexte.window.Parcours.creer(new Noeud("main"), {stamp:"Plume fidèle"});
  const {zone} = parcours;
  const productions = [];
  contexte.window.Courrier.monter(zone, parcours, sortie => productions.push({...sortie}));
  const clic = texte => zone.trouver("button", texte).onclick();
  clic("Donner la note à l’Assistant");
  for (const intention of ["lecture","accord"]) {
    if (intention === "accord") clic("Modifier ce choix");
    assert.match(zone.textContent, /Note lue par l’Assistant · Aucun fichier joint au mail/);
    assert.equal(zone.trouver("button", "Rédiger le mail"), undefined);
    zone.trouver("input", intention).onchange();
    clic("Rédiger le mail");
  }
  assert.deepEqual(productions, [
    {intention:"lecture", texte:"Bonjour, le quai est libre à 16 h. Pouvez-vous me dire si vous avez lu ce message ? Merci !"},
    {intention:"accord", texte:"Bonjour, le quai est libre à 16 h. Pouvez-vous confirmer la livraison à cette heure ? Merci !"}
  ]);
});

for (const direct of [false, true]) {
  test("Socle · participation unique " + (direct ? "en réussite directe" : "après deux reprises"), () => {
    const debuts = [], fins = [];
    const contexte = {window:{}, document:{createElement: tag => new Noeud(tag)}, KenloEngine:{
      recordMissionStart: stamp => debuts.push(stamp),
      recordMissionResult: resultat => fins.push({...resultat})
    }};
    charger("parcours", contexte);
    const stamp = "Plume fidèle";
    const parcours = contexte.window.Parcours.creer(new Noeud("main"), {stamp});
    if (!direct) {
      for (const phase of [2,3]) {
        parcours.etape(phase);
        const issue = parcours.constater({regle:false, message:"L’équipe attend. Le créneau reste à réserver."});
        assert.match(issue.textContent, /^À reprendre/);
        assert.equal(fins.length, 1);
      }
    }
    parcours.etape(3);
    const issue = parcours.constater({regle:true, message:"Réception prévenue · L’équipe préparera le quai à 16 h.",
      acquis:"Tu sais maintenant faire rédiger une demande d’accord puis transformer la réponse en consigne pour ton équipe."});
    assert.match(issue.textContent, /^Dossier réglé.*Tu sais maintenant/);
    assert.deepEqual(debuts, [stamp]);
    assert.deepEqual(fins, [{stamp, earned:true, score:Number(direct), total:1}]);
  });
}
