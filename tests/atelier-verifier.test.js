"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const window = {};
for (const fichier of ["atelier-verifier", "atelier-regles"]) {
  const chemin = require.resolve("../prototypes/missions/kit/" + fichier + ".js");
  vm.runInNewContext(fs.readFileSync(chemin, "utf8"), {window}, {filename: chemin});
}
const {plans, tours, note, transfert, pieces, debrief} = window.AtelierVerifier;
const {composer, evaluer} = window.AtelierRegles;

function combinaisons(groupes) {
  return groupes.reduce((listes, groupe) =>
    listes.flatMap(liste => groupe.options.map(option => [...liste, option])), [[]]);
}

for (const [cas, dossier, total, succes] of [
  ["note", note, 729, ["A2B1C3D2E1F2", "A2B1C3D2E2F2", "A2B3C3D2E1F2", "A2B3C3D2E2F2"]],
  ["transfert", transfert, 108, ["G2H3I1J2", "G2H3I1J3", "G2H3I1J4"]]
]) {
  const {groupes} = dossier;
  test(cas + " · " + total + " dépôts, " + succes.length + " réussites", () => {
    const essais = combinaisons(groupes);
    assert.equal(essais.length, total);
    const reussites = [];
    for (const options of essais) {
      const codes = options.map(o => o.code);
      const choix = Object.fromEntries(codes.map(code => [code[0], code]));
      const lignes = composer(groupes, choix);
      assert.deepEqual([...lignes], options.map(o => o.texte));
      const resultat = evaluer(cas, choix, lignes);
      assert.equal(resultat.complet, true);
      const erreurs = codes.flatMap((code, i) => succes.some(s => s.includes(code)) ? [] : [i]);
      assert.deepEqual([...resultat.ecarts], erreurs);
      if (resultat.regle) {
        reussites.push(codes.join(""));
        if (cas === "note") assert.doesNotMatch(lignes.join(" "), /relève|240|discussion/i);
      }
    }
    assert.deepEqual(reussites, succes);
  });

  test(cas + " · intégrité avant tout verdict", () => {
    const codes = succes[0].match(/../g);
    const lignes = composer(groupes, codes);
    function refuser(choix, depot, indices) {
      const resultat = evaluer(dossier, choix, depot);
      assert.equal(resultat.complet, false);
      assert.equal(resultat.regle, false);
      assert.deepEqual([...resultat.ecarts], indices);
    }
    const fin = lignes.length - 1;
    refuser(codes, lignes.slice(0, fin), [fin]);
    refuser(codes, [...lignes, ""], [fin]);
    refuser(codes, [lignes[1], lignes[0], ...lignes.slice(2)], [0, 1]);
    refuser(["?", ...codes.slice(1)], lignes, [0]);
    refuser(codes.slice(0, fin), lignes, [fin]);
    for (let i = 0; i <= fin; i++) {
      const copie = [...lignes];
      copie[i] += " ";
      refuser(codes, copie, [i]);
    }
    codes[0] = groupes[0].options[0].code;
    refuser(codes, composer(groupes, codes).slice(0, fin), [fin]);
  });
}

test("Douze historiques et extraits de la réécriture", () => {
  const parcours = combinaisons(tours);
  assert.equal(new Set(parcours.map(p => p.map(o => o.code).join(""))).size, 12);
  for (const historique of parcours) {
    for (const option of historique) {
      assert.ok(option.texte && option.production && option.retour);
    }
    const {code, production} = historique[2];
    const extraits = note.groupes.map(g => g.extraits[code]);
    assert.equal(extraits.filter(Boolean).join(" "), production);
    assert.equal(extraits[4], "");
    assert.equal(extraits[code === "Y" ? 5 : 3], "");
  }
  assert.doesNotMatch(pieces[3].public, /relève|240/);
});

test("Capsule de 90 secondes", () => {
  assert.deepEqual(Array.from(plans, p => p.duree), [10, 12, 12, 12, 12, 12, 11, 9]);
  assert.equal(plans.reduce((s, p) => s + p.duree, 0), 90);
});

test("5, 6 et 7 appels en attente avec départ au courrier", () => {
  const codes = ["A2", "B1", "C3", "D2", "E2", "F2"];
  const lignes = composer(note.groupes, codes);
  const seuil = Number(pieces[3].public.match(/Dès (\d+) appels en attente/)[1]);
  assert.match(lignes[5], new RegExp("Dès " + seuil + ", le renfort reste ou passe au téléphone"));
  assert.deepEqual([5, 6, 7].map(n => n >= seuil), [false, true, true]);
  assert.match(note.lundi.E2, /six appels attendent.*quitte le courrier/);
  assert.match(note.lundi.E1, /six appels attendent.*reste au téléphone/);
  assert.match(debrief.paragraphes[4], /À cinq, le planning tient. À six comme à sept, priorité au téléphone/);
  codes[5] = "F1";
  assert.deepEqual([...evaluer(note, codes, composer(note.groupes, codes)).ecarts], [5]);
});

test("1 000 et 1 001 colis au tarif de l’offre", () => {
  const [, fixe, unitaire] = transfert.pieces[1].texte.match(/(\d+) € pour la semaine, plus 0,(\d+) €/);
  const plafond = Number(transfert.pieces[2].texte.match(/(\d+) € inclus/)[1]) * 100;
  const couts = [1000, 1001].map(n => fixe * 100 + unitaire * n);
  assert.deepEqual(couts, [28000, 28010]);
  assert.deepEqual(couts.map(c => c <= plafond), [true, false]);
  const lignes = composer(transfert.groupes, {I: "I1"});
  assert.deepEqual([...lignes], ["À 1 000 colis, le coût prévu est de 280 €. À 1 001, il atteint 280,10 €."]);
});

test("Le reçu signale cinq écarts et conserve le départ au courrier", () => {
  const codes = ["A1", "B2", "C1", "D3", "E2", "F1"];
  const depot = composer(note.groupes, codes);
  const resultat = evaluer(note, codes, depot);
  assert.equal(resultat.complet, true);
  assert.equal(resultat.regle, false);
  assert.deepEqual([...resultat.ecarts], [0, 1, 2, 3, 5]);
  const correction = ["A2", "B3", "C3", "D2", "E2", "F2"];
  assert.equal(evaluer(note, correction, depot).complet, false);
  assert.equal(evaluer(note, correction, composer(note.groupes, correction)).regle, true);
});
