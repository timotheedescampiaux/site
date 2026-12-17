const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const programme = fs.readFileSync(path.join(__dirname, "../prototypes/atelier/programme.js"), "utf8");
const cle = "emile.variante.mail";
function charger(stock, search = "", hasard = 0, pathname = "/atelier/") {
  const events = [];
  const window = {
    location: {search, pathname},
    get localStorage() {
      if (!stock) throw new Error("Stockage indisponible");
      return {getItem: k => stock.get(k), setItem: (k,v) => stock.set(k,v)};
    },
    addEventListener(type, fn) {
      assert.equal(type, "DOMContentLoaded");
      fn();
    },
    KenloEngine: {track: (nom, champs) => events.push([nom, {...champs}])}
  };
  vm.runInNewContext(programme, {window, URLSearchParams, Math: {random: () => hasard}});
  return {window, events};
}

function bureau(stock, search, hasard) {
  const {window, events} = charger(stock, search, hasard);
  const variante = window.choisirVarianteMail();
  const mail = window.EMILE_JOUABLES["m-reformule"];
  assert.equal(mail.href, "../missions/reformule-" + (variante === "fiche" ? "fiche" : "v2") + ".html");
  assert.equal(mail.stamp, "Plume fidèle");
  assert.deepEqual(events, []);
  return variante;
}

test("tirage 50/50 à la frontière, stable au rechargement", () => {
  for (const [n, attendu] of [[0, "fiche"], [.49999, "fiche"], [.5, "logiciel"], [.99999, "logiciel"]]) {
    const stock = new Map();
    assert.equal(bureau(stock, "", n), attendu);
    assert.equal(stock.get(cle), attendu);
    assert.equal(bureau(stock, "", 1-n), attendu);
  }
});

test("le forçage prime sans écraser le groupe, les valeurs inconnues sont écartées", () => {
  const stock = new Map([[cle, "inconnu"]]);
  assert.equal(bureau(stock, "?variante=autre", 0), "fiche");
  assert.equal(bureau(stock, "?variante=logiciel"), "logiciel");
  assert.equal(bureau(stock, "", .9), "fiche");
  stock.set(cle, "logiciel");
  assert.equal(bureau(stock, "?variante=fiche"), "fiche");
  assert.equal(stock.get(cle), "logiciel");
  assert.equal(bureau(null, "", .8), "logiciel");
  assert.equal(bureau(null, "?variante=fiche", .8), "fiche");
});

test("l’événement identifie seulement le support effectivement ouvert", () => {
  for (const [page, variante] of [["fiche","fiche"], ["v2","logiciel"]]) {
    const {events} = charger(null, "?variante=inconnue", 0, "/missions/reformule-" + page + ".html");
    assert.deepEqual(events, [["variante_mail", {variante}]]);
  }
  assert.deepEqual(charger(null, "", 0, "/missions/formule-v2.html").events, []);
});
