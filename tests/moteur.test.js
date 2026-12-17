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
  // Révisions ancrées sur le tampon : J7 après le tampon (posé il y a 3 jours).
  assert.ok(Math.abs(E2.nextReviewAt(id) - (Date.now() + 4 * DAY)) < 5000);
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

test("les révisions J7 et J21 posent les variantes quand elles existent, et notent la bonne réponse", () => {
  const { ctx } = boot();
  const id = Object.keys(ctx.EMILE_REVISIONS)[0];
  const saved = { done: [id], stampedAt: { [id]: Date.now() - 40 * DAY }, reviews: { [id]: { passed: true, step: 1, last: true, at: Date.now() - 8 * DAY } }, days: [], sessions: {} };
  const { E, ctx: c2 } = boot(saved);
  c2.EMILE_REVISIONS[id].variantes = [{ question: "Variante J7 ?", choices: ["a", "b"], answer: 1, explain: "x" }];
  const r = E.getReview();
  assert.equal(r.question, "Variante J7 ?");
  assert.equal(r.etape, 2);
  assert.equal(E.answerReview(id, 1).correct, true);
  assert.equal(E.competence(id), "En bonne voie");
});

test("toute variante de révision est bien formée", () => {
  const { ctx } = boot();
  for (const [id, r] of Object.entries(ctx.EMILE_REVISIONS)) {
    for (const q of [r, ...(r.variantes || [])]) {
      assert.ok(q.question && Array.isArray(q.choices) && q.choices.length >= 2, id);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length, id);
      assert.ok(q.explain, id);
    }
    assert.ok(!r.variantes || r.variantes.length <= 2, id);
  }
});

test("migration unique des tampons datés et des anciens meilleurs scores", () => {
  const { ctx, store, read } = boot();
  const reload = () => vm.runInContext(fs.readFileSync(path.join(dir, "engine.js"), "utf8"), ctx);
  store.clear();
  const at = Date.now() - 3 * DAY;
  const key = ctx.EMILE_JOUABLES["m-devin"].key;
  store.set(key, "1");
  store.set(key + ":at", String(at));
  store.set("emile.missions.skills.best", "15");
  store.set("emile.missions.sous-agents.best", "11");
  reload();
  assert.equal(read().stampedAt["m-devin"], at);
  assert.equal(ctx.KenloEngine.competence("m-devin"), "À confirmer");
  assert.equal(ctx.KenloEngine.competence("m-skills"), "À confirmer");
  assert.equal(store.get("emile.migration.v1"), "1");
  assert.equal(store.get(key), "1");
  assert.equal(store.get(key + ":at"), String(at));
  assert.equal(store.get("emile.missions.skills.best"), "15");
  const before = read();
  store.set("emile.missions.sous-agents.best", "12");
  reload();
  assert.equal(ctx.KenloEngine.competence("m-sousagents"), "À découvrir");
  assert.deepEqual(read(), before);
});

test("track écarte les champs privés, les objets et les chaînes de plus de 60 caractères", () => {
  const { E, store } = boot();
  E.track("mission_terminee", {
    email: 1, mail: 1, prenom: 1, pseudo: 1, texte: 1, reponse: 1, PRÉNOM: 1,
    long: "x".repeat(61), objet: { texte: 1 }, module: "x".repeat(60), score: 0, obtenue: false
  });
  const [event] = JSON.parse(store.get("emile.evenements.v1"));
  assert.deepEqual(event.champs, { module: "x".repeat(60), score: 0, obtenue: false });
});

test("mission jouable : échec, réussite et rejeu conservent le premier tampon", () => {
  const { E, ctx, read, store } = boot();
  const { stamp, key } = ctx.EMILE_JOUABLES["m-devin"];
  E.recordMissionStart(stamp);
  E.recordMissionResult({ stamp, score: 1, total: 2, earned: false });
  assert.equal(E.hasStamp(stamp), false);
  assert.equal(E.getToday().sessions, 0);
  E.recordMissionResult({ stamp, score: 2, total: 2, earned: true });
  const at = read().stampedAt["m-devin"];
  assert.ok(at);
  assert.equal(E.hasStamp(stamp), true);
  E.recordMissionResult({ stamp, score: 2, total: 2, earned: true });
  assert.equal(read().stampedAt["m-devin"], at);
  assert.equal(E.getToday().sessions, 2);
  assert.equal(store.has(key), false);
  const events = JSON.parse(store.get("emile.evenements.v1"));
  assert.equal(events[0].nom, "mission_debut");
  assert.equal(events[1].champs.obtenue, false);
  assert.equal(events[2].nom, "mission_terminee");
  assert.deepEqual(events[2].champs, { module: "m-devin", score: 2, total: 2, obtenue: true });
});

test("flushEvents conserve le lot en cas d'échec et les ajouts pendant l'envoi", async () => {
  const { E, store } = boot();
  E.recordTestSession({ palier: 2 });
  E.answerReview("m-devin", 0);
  E.reportReuse("m-devin", true);
  await assert.rejects(E.flushEvents(async () => { throw Error("hors ligne"); }));
  await E.flushEvents(async lot => {
    assert.deepEqual(lot.map(e => e.nom), ["test_niveau_termine", "revision_repondue", "reutilisation_declaree"]);
    assert.deepEqual(lot[0].champs, { palier: 2, manches: 3 });
    E.track("offre_interet");
  });
  assert.deepEqual(JSON.parse(store.get("emile.evenements.v1")).map(e => e.nom), ["offre_interet"]);
  await E.flushEvents(() => true);
  assert.deepEqual(JSON.parse(store.get("emile.evenements.v1")), []);
});
