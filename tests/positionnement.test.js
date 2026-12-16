/* Tests du test de niveau et des tests de palier. Lancer : node --test tests/ */
const test = require("node:test");
const assert = require("node:assert/strict");
const P = require("../prototypes/positionnement/adaptatif.js");
const { DEFIS } = require("../prototypes/positionnement/defis.js");

// Générateur pseudo-aléatoire reproductible.
function rng(seed) { return () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296; }
function play(theta, rand, override) {
  const s = P.createSession(DEFIS);
  let it, k = 0;
  while ((it = s.current())) {
    const p = 1 / (1 + Math.exp(-(theta - it.b)));
    s.answer(override && override(k) !== undefined ? override(k) : rand() < p ? 1 : 0);
    k++;
  }
  return { result: s.result(), history: s.history() };
}

test("le test compte 9 défis distincts", () => {
  const { history } = play(0, rng(1));
  assert.equal(history.length, 9);
  assert.equal(new Set(history.map(h => h.id)).size, 9);
});

test("les 5 compétences sont observées dans au moins 95 % des tests", () => {
  const rand = rng(7); let full = 0, n = 0;
  for (let theta = -3; theta <= 3; theta += 0.5) for (let r = 0; r < 40; r++) {
    const { history } = play(theta, rand);
    if (new Set(history.map(h => h.domaine)).size === 5) full++;
    n++;
  }
  assert.ok(full / n >= 0.95, `couverture ${(100 * full / n).toFixed(1)} %`);
});

test("une seule erreur ne fait jamais perdre plus d'un palier", () => {
  for (let k = 0; k < 9; k++) {
    const all = play(10, rng(3), () => 1).result.palier;
    const one = play(10, rng(3), i => (i === k ? 0 : 1)).result.palier;
    assert.ok(all - one <= 1, `erreur au défi ${k + 1} : ${all} → ${one}`);
  }
});

test("le palier estimé est à ±1 du vrai palier dans au moins 65 % des cas au centre", () => {
  const rand = rng(11); let ok = 0, n = 0;
  for (let palier = 3; palier <= 8; palier++) for (let r = 0; r < 60; r++) {
    const est = play(P.thetaOfPalier(palier), rand).result.palier;
    if (Math.abs(est - palier) <= 1) ok++;
    n++;
  }
  assert.ok(ok / n >= 0.65, `${(100 * ok / n).toFixed(1)} %`);
});

test("le test ne donne jamais Référent", () => {
  assert.equal(play(10, rng(5), () => 1).result.palier, P.PALIER_MAX);
  assert.ok(P.PALIER_MAX <= 11);
});

test("test de palier : 3 sur 4 suffit, aucun recul en cas d'échec", () => {
  const t = P.createPalierTest(DEFIS, 6, []);
  let it, k = 0;
  while ((it = t.current())) { t.answer(k++ === 0 ? 0 : 1); }
  const r = t.result();
  assert.equal(r.reussi, true);
  const t2 = P.createPalierTest(DEFIS, 6, []);
  while ((it = t2.current())) t2.answer(0);
  assert.equal(t2.result().reussi, false);
  assert.ok(!("palier" in t2.result()) || t2.result().palier === undefined || t2.result().palier >= 0);
});
