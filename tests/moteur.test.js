/* Tests du moteur de progression (atelier/engine.js), chargé dans un faux navigateur. Lancer : node --test tests/ */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const DAY = 86400000;
const dir = path.join(__dirname, "../prototypes/atelier");

function boot(saved, search = "") {
  const store = new Map();
  if (saved) store.set("emile.progression.v1", JSON.stringify(saved));
  const ctx = { console, URLSearchParams, Date, Math, JSON };
  ctx.window = ctx;
  ctx.localStorage = { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) };
  ctx.location = { search };
  vm.createContext(ctx);
  for (const f of ["catalogue.js", "programme.js", "engine.js"]) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
  return { E: ctx.KenloEngine, ctx, store, read: () => JSON.parse(store.get("emile.progression.v1") || "{}") };
}
const local = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

test("le jour du moteur est le jour local", () => {
  const { E } = boot();
  assert.equal(E.getToday().date, local(new Date()));
});

test("le test de niveau compte comme une session du jour", () => {
  const { E } = boot();
  E.recordTestSession("niveau");
  const t = E.getToday();
  assert.equal(t.sessions, 1);
  assert.equal(t.remaining, 1);
  assert.equal(t.streak, 1);
});

test("révisions espacées : J2, puis J7, puis J21 ; une erreur revient le lendemain", () => {
  const { E, ctx } = boot();
  const id = Object.keys(ctx.EMILE_REVISIONS)[0];
  const answer = ctx.EMILE_REVISIONS[id].answer;
  const { E: E2 } = boot({ done: [id], stampedAt: { [id]: Date.now() - 3 * DAY }, reviews: {}, days: [], sessions: {} });
  const r = E2.getReview();
  assert.equal(r && r.moduleId, id);
  assert.equal(r.etape, 1);
  assert.equal(E2.competence(id), "À confirmer");
  E2.answerReview(id, (answer + 1) % ctx.EMILE_REVISIONS[id].choices.length);
  assert.equal(E2.getReview(), null, "une erreur ne redemande pas le jour même");
  assert.ok(Math.abs(E2.nextReviewAt(id) - (Date.now() + DAY)) < 5000);
  E2.answerReview(id, answer);
  assert.equal(E2.competence(id), "En bonne voie");
  assert.ok(Math.abs(E2.nextReviewAt(id) - (Date.now() + 7 * DAY)) < 5000);
  E.answerReview; // évite l'avertissement de variable inutilisée
});

test("3 révisions réussies = compétence solide, plus de révision ensuite", () => {
  const { ctx } = boot();
  const id = Object.keys(ctx.EMILE_REVISIONS)[0];
  const { E } = boot({ done: [id], stampedAt: { [id]: Date.now() - 40 * DAY }, reviews: { [id]: { passed: true, step: 3, last: true, at: Date.now() - DAY } }, days: [], sessions: {} });
  assert.equal(E.competence(id), "Solide");
  assert.equal(E.nextReviewAt(id), null);
});

test("la fusion de deux appareils ne perd jamais une révision réussie", () => {
  const { E } = boot();
  const a = { reviews: { "m-x": { passed: true, step: 2, at: 1000 } } };
  const b = { reviews: { "m-x": { passed: false, step: 0, at: 2000, last: false } } };
  const m = E.mergeProgress(a, b);
  assert.equal(m.reviews["m-x"].passed, true);
  assert.equal(m.reviews["m-x"].step, 2);
});

test("niveau estimé séparé de l'entraînement, paliers inatteignables signalés", () => {
  const { E } = boot();
  E.loadPlacement({ source: "test", palier: 7 });
  const L = E.getLevel();
  assert.equal(L.estime.index, 7);
  assert.equal(L.xpMax, L.jouables * 20);
  assert.ok(L.paliers.at(-1).atteignable === false, "Référent III n'est pas atteignable en bêta");
  assert.ok(L.paliers[7].atteignable);
});
