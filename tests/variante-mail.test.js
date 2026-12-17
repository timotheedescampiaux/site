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
  assert.equal(mail.title, variante === "fiche" ? "Préparer la réponse" : "Organiser la livraison");
  assert.equal(mail.promise, variante === "fiche"
    ? "Compare deux formulations avant de prévenir ton équipe."
    : "Fais rédiger deux mails à partir d’un seul échange.");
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

test("les deux supports chargent le même tronc commun avant leur contrôleur", () => {
  for (const [page, pilote] of [["fiche","fiche"], ["v2","reformule"]]) {
    const html = fs.readFileSync(path.join(__dirname, "../prototypes/missions/reformule-" + page + ".html"), "utf8");
    const scripts = [...html.matchAll(/<script src="kit\/([^"]+)\.js"/g)].map(m => m[1]);
    assert.deepEqual(scripts.filter(s => ["parcours","compose",pilote].includes(s)), ["parcours","compose",pilote]);
  }
});

test("cas commun · seul 17 h en attente réussit, le premier essai reste acquis", () => {
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../prototypes/missions/kit/compose.js"), "utf8"), {window});
  for (const heure of ["9 h","15 h","17 h"]) {
    for (const statut of ["Confirmé","En attente"]) {
      let verifier;
      const bloc = window.Courrier.essai({essai(questions, choix, rappel) {
        assert.deepEqual(Array.from(choix, groupe => [...groupe]), [["9 h","15 h","17 h"],["Confirmé","En attente"]]);
        verifier = rappel;
        return {dataset:{}};
      }});
      assert.equal(bloc.dataset.premierEssai, undefined);
      const avis = verifier([heure, statut], true);
      const premier = heure === "17 h" && statut === "En attente" ? "reussi" : "erreur";
      assert.equal(bloc.dataset.premierEssai, premier);
      if (heure === "9 h") assert.match(avis, /À 9 h, le quai est fermé\./);
      if (heure === "15 h") assert.match(avis, /Le fournisseur ne propose pas 15 h\./);
      if (statut === "Confirmé") assert.match(avis, /Une demande ne réserve pas le quai\./);
      verifier(premier === "erreur" ? ["17 h","En attente"] : ["9 h","Confirmé"], false);
      assert.equal(bloc.dataset.premierEssai, premier);
    }
  }
});
