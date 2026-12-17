const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const window = {};
const contexte = vm.createContext({ window });
for (const fichier of ["defis.js", "formes.js"]) {
  vm.runInContext(fs.readFileSync(`${__dirname}/../prototypes/positionnement/${fichier}`, "utf8"), contexte);
}
const { EMILE_FORMES: { A, B }, formePour, EmileDefis } = window;

test("deux formes de huit défis distincts, nouveautés signalées", () => {
  assert.equal(A.length, 8);
  assert.equal(B.length, 8);
  const tous = [...A, ...B];
  assert.equal(new Set(tous.map(d => d.id)).size, 16);
  for (const d of tous) {
    assert.ok(d.id && d.consigne && Number.isFinite(d.b));
    if (!EmileDefis.DEFIS.includes(d)) assert.equal(d.provisoire, true);
  }
});

test("huit domaines appariés par mécanique et difficulté", () => {
  assert.equal(new Set(A.map(d => d.domaine)).size, 8);
  let ecart = 0;
  A.forEach((a, i) => {
    const b = B[i];
    assert.equal(a.domaine, b.domaine);
    assert.equal(a.mech, b.mech);
    assert.ok(Math.abs(a.b - b.b) <= 0.3 + 1e-12);
    ecart += a.b - b.b;
  });
  assert.ok(Math.abs(ecart / A.length) <= 0.1 + 1e-12);
});

test("T01 à T30, quinze passages dans chaque sens", () => {
  let a = 0;
  for (let i = 1; i <= 30; i++) {
    const code = "T" + String(i).padStart(2, "0");
    const pre = formePour(code);
    assert.equal(pre, i % 2 ? "B" : "A");
    assert.equal(formePour(code, "pre"), pre);
    assert.equal(formePour(code, "post"), pre === "A" ? "B" : "A");
    if (pre === "A") a++;
  }
  assert.equal(a, 15);
  for (const code of ["T00", "T31", "T1"]) assert.throws(() => formePour(code));
});

test("passation linéaire, EAP et journal sans texte saisi", () => {
  const html = fs.readFileSync(`${__dirname}/../prototypes/positionnement/pre-post.html`, "utf8");
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const EmilePlacement = require("../prototypes/positionnement/adaptatif.js");
  const stockage = new Map([["emile.evenements.v1", '[{"nom":"avant"}]']]);
  const localStorage = {
    getItem: cle => stockage.get(cle),
    setItem: (cle, valeur) => stockage.set(cle, valeur)
  };
  for (const [moment, forme] of [["pre", "A"], ["post", "B"]]) {
    const serie = window.EMILE_FORMES[forme];
    const bouton = {};
    const main = { querySelector: s => s === ".primary" ? bouton : { focus() {} } };
    const document = { querySelector: () => main };
    const location = { search: `?forme=${forme}&moment=${moment}` };
    const page = vm.createContext({ ...window, window: { scrollTo() {} }, document,
      location, URLSearchParams, EmilePlacement, localStorage });
    // Remplacer uniquement la saisie DOM par des réponses connues.
    vm.runInContext(script + `
      function interaction(d, zone, repondre) {
        repondre(d.faux || d.cartes?.map(c => c[1]) || d.etapes?.map((_, i) => i)
          || String(d.reponse || "Message fictif sans consigne"));
      }`, page);
    for (const d of serie) {
      assert.ok(main.innerHTML.includes(d.titre));
      assert.equal(bouton.disabled, false);
      bouton.onclick();
    }
    const attendu = EmilePlacement.estimate(serie.map(d => ({
      b: d.b, score: d.mech === "prompt" ? 0 : 1
    }))).theta;
    const bilan = JSON.parse(stockage.get("emile.prepost.v1"));
    assert.ok(bilan.pre);
    assert.ok(Number.isFinite(bilan[moment].le));
    assert.deepEqual(bilan[moment], { forme, theta: attendu, le: bilan[moment].le });
    const file = JSON.parse(stockage.get("emile.evenements.v1"));
    assert.equal(file.length, moment === "pre" ? 2 : 3);
    assert.deepEqual(file[0], { nom: "avant" });
    assert.deepEqual(file.at(-1), { nom: "prepost", champs: { moment, forme, theta: attendu } });
  }
});
