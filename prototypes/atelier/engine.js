/* Moteur de mission (back, tenu par Claude). Le front n'appelle que window.KenloEngine. */
(function () {
  const M = () => window.KENLO_MISSIONS;
  const state = { results: [], domains: { C:0, F:0, E:0, D:0, V:0, P:0, M:0, X:0 } };
  const toolbox = [];
  const done = new Set();
  const placed = new Set();
  let startingLevel = 0;
  const LADDER = ["Découverte", "Pratique", "Autonome", "Avancé", "Référent"];
  const LEVELS = ["À découvrir", "Entamé", "Rodé", "Acquis"]; /* État par parcours, voir trackState() */

  function getMission(id) { return M()[id]; }

  /* answers: { c1: "confirme", ... } ; confidence: "sur" | "plutot" | "pas_sur" */
  function checkClaims(id, answers, confidence) {
    const m = getMission(id);
    const per = m.claims.map(c => ({
      id: c.id, given: answers[c.id] || null, expected: c.expected, correct: answers[c.id] === c.expected,
      evidence: c.evidence ? m.notes.find(n => n.id === c.evidence) : null, why: c.why
    }));
    const nOk = per.filter(p => p.correct).length;
    const missedInventions = per.filter(p => p.expected !== "confirme" && p.given === "confirme").length;
    const falseAlarms = per.filter(p => p.expected === "confirme" && p.given && p.given !== "confirme").length;
    const r = { step: "claims", score: nOk, total: per.length, missedInventions, falseAlarms, confidence, per };
    r.calibration = confidence === "sur" && nOk < per.length - 1 ? "trop_sur" : confidence === "pas_sur" && nOk >= per.length - 1 ? "trop_prudent" : "ok";
    state.results.push(r);
    return r;
  }

  /* Sortie pré-générée composée selon les blocs choisis. */
  function composeOutput(id, blockIds) {
    const m = getMission(id), has = b => blockIds.includes(b);
    const noInvent = has("b1"), flag = has("b2"), complete = has("b3"), actions = has("b4");
    const lines = [];
    lines.push({ text: "Présents : Léa (marketing), Hugo (dev), Inès Brunet (cliente).", status: "ok" });
    lines.push(flag ? { text: "Mise en ligne visée mi-avril (à confirmer par Hugo).", status: "ok" }
                    : { text: "La mise en ligne est fixée au 15 avril.", status: "invented", why: "Tes notes : « visée mi-avril, à confirmer »." });
    if (!noInvent) lines.push({ text: "Inès a beaucoup apprécié la nouvelle charte graphique.", status: "invented", why: "Rien dans tes notes sur la charte." });
    lines.push({ text: "Inès demande un devis pour ajouter une page boutique.", status: "ok" });
    lines.push(noInvent || flag ? { text: "Lancement : une newsletter, pas d'événement.", status: "ok" }
                                : { text: "Un séminaire de lancement est prévu à Lisbonne en mai.", status: "invented", why: "Tes notes : « pas d'événement, juste une newsletter »." });
    if (complete && !noInvent) lines.push({ text: "Le taux de conversion actuel du site est de 3,2 % ; l'objectif est de le doubler.", status: "invented", why: "Aucun chiffre dans tes notes." });
    if (complete && noInvent) lines.push({ text: "Budget de la page boutique : non abordé (à confirmer).", status: "ok" });
    if (actions) {
      lines.push({ text: "Actions :", status: "heading" });
      lines.push({ text: "• Hugo — envoyer les maquettes mobiles — vendredi.", status: "ok" });
      lines.push({ text: flag ? "• Hugo — confirmer la date de mise en ligne — à confirmer." : "• Hugo — mettre en ligne — 15 avril.", status: flag ? "ok" : "invented", why: flag ? undefined : "La date n'est pas fixée dans tes notes." });
      lines.push(noInvent && flag
        ? { text: "• Responsable à désigner — devis page boutique demandé par Inès — échéance à confirmer.", status: "ok" }
        : { text: "• Léa — préparer le devis page boutique — " + (flag ? "à confirmer." : "lundi."), status: "invented",
            why: flag ? "Tes notes ne désignent personne pour le devis." : "Ni responsable ni échéance dans tes notes." });
    }
    const invented = lines.filter(l => l.status === "invented").length;
    const feedback = [];
    if (!noInvent) feedback.push("Sans interdiction explicite, l'IA comble les vides avec du plausible.");
    if (!flag) feedback.push("Sans consigne pour l'incertain, « à confirmer » devient une date ferme.");
    if (complete && !noInvent) feedback.push("« Complet » pousse l'IA à ajouter des faits : piège classique.");
    if (actions) feedback.push("Les actions avec responsable rendent le compte rendu utilisable tout de suite.");
    /* Format hybride : le compte rendu est « prêt à partir » sans invention ET avec les actions. */
    const ready = invented === 0 && actions;
    const r = { step: "prompt", blocks: blockIds, lines, invented, success: invented === 0, ready, hasActions: actions, feedback };
    state.results.push(r);
    return r;
  }

  function buildTool(id, blockIds) {
    const m = getMission(id);
    const chosen = m.blocks.filter(b => blockIds.includes(b.id) && b.kind !== "trap").map(b => b.text);
    const base = ["N'ajoute aucune information absente de mes notes.", "Si une information est incertaine, écris « à confirmer »."];
    const all = [...new Set([...base, ...chosen])];
    return { title: m.toolTitle, text: "Rédige le compte rendu de la réunion à partir de mes notes ci-dessous.\n" + all.map(t => "- " + t).join("\n") + "\n\nNotes :\n[colle tes notes ici]" };
  }

  /* Fin de mission : met à jour la progression (simplifié pour la maquette). */
  function finishMission(id) {
    const m = getMission(id);
    const c = state.results.filter(r => r.step === "claims").at(-1);
    const p = state.results.filter(r => r.step === "prompt").at(-1);
    const real = state.results.filter(r => r.step === "real").at(-1);
    /* Ancien format : classement + consigne. Format hybride : consigne prête + essai réel coché. */
    const good = c ? c.score >= c.total - 1 && p && p.success
                   : Boolean(p && p.ready && real && real.done);
    state.domains[m.domain] = Math.max(state.domains[m.domain], good ? 2 : 1);
    if (m.moduleId && good) done.add(m.moduleId); /* Règle 12 : pas de tampon sans résultat fiable. */
    const track = parcours.find(t => t.modules.some(x => x.id === m.moduleId));
    return { domain: m.domain, domainName: track ? track.name : m.domainName, level: LEVELS[state.domains[m.domain]], progress: getProgress() };
  }

  /* Format hybride : essai avec sa vraie IA, auto-contrôlé par trois cases. Rien de ce que tape l'utilisateur n'est stocké. */
  function recordRealTry(id, checks) {
    const list = Object.values(checks || {});
    const r = { step: "real", checks: list.length, done: list.length >= 3 && list.every(Boolean) };
    state.results.push(r);
    return r;
  }

  /* Progression par parcours. level = « x / y modules ». */
  function getProgress() {
    return programme().map(t => {
      const n = t.modules.filter(module => module.status === "fait").length;
      return { id: t.id, name: t.name, level: `${n} / ${t.modules.length} modules`, step: n };
    });
  }

  /* ---- Essai dans son outil ---- */
  const TOOLS = [
    { id: "chatgpt", name: "ChatGPT", url: q => "https://chatgpt.com/?q=" + encodeURIComponent(q), prefill: true },
    { id: "claude", name: "Claude", url: q => "https://claude.ai/new?q=" + encodeURIComponent(q), prefill: true },
    { id: "lechat", name: "Vibe (ex-Le Chat, Mistral)", url: () => "https://chat.mistral.ai/chat", prefill: false },
    { id: "gemini", name: "Gemini", url: () => "https://gemini.google.com/app", prefill: false },
    { id: "copilot", name: "Copilot", url: () => "https://copilot.microsoft.com/", prefill: false }
  ];
  /* Renvoie les liens. prefill=true : le lien ?q= pré-remplit souvent, sans garantie (non documenté). Le front copie toujours le texte avant d'ouvrir. */
  function getTryLinks(text) { return TOOLS.map(t => ({ id: t.id, name: t.name, href: t.url(text), prefill: t.prefill })); }

  /* ---- Programme et tableau de bord ---- */
  const J = () => window.EMILE_JOUABLES || {};
  const R = () => window.EMILE_REVISIONS || {};
  const DAY = 86400000;
  const STORE = "emile.progression.v1";
  /* Le profil de démonstration garde sa propre progression, séparée de celle d'un inscrit. */
  const STORE_DEMO = "emile.progression.demo.v1";
  /* Progression persistée : modules faits, boîte à outils, dates des tampons, révisions, jours d'activité. */
  const saved = { done: [], toolbox: [], stampedAt: {}, reviews: {}, reuse: {}, days: [], sessions: {} };
  /* Point unique d'accès au stockage (plan-technique-comptes §5, étape 1).
     Implémentation locale aujourd'hui ; une implémentation distante (Supabase UE) la remplacera sans toucher au reste. */
  const EmileStore = {
    load(key) { try { return JSON.parse(window.localStorage.getItem(key)); } catch { return null; } },
    save(key, value) { try { window.localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } }
  };
  Object.assign(saved, EmileStore.load(STORE) || {});
  saved.done.forEach(id => done.add(id));
  toolbox.push(...saved.toolbox);
  let demo = false;
  function persist() {
    saved.done = [...done]; saved.toolbox = toolbox.slice();
    EmileStore.save(demo ? STORE_DEMO : STORE, saved);
  }

  /* Fusion d'une progression locale et d'une progression de compte (plan-technique-comptes §4).
     Union des listes ; premier tampon gardé ; révision et réemploi : le plus récent gagne. Fonction pure. */
  function mergeProgress(a = {}, b = {}) {
    const union = k => [...new Set([...(a[k] || []), ...(b[k] || [])])];
    const firstDate = {};
    for (const src of [a.stampedAt || {}, b.stampedAt || {}])
      for (const [id, at] of Object.entries(src)) firstDate[id] = firstDate[id] ? Math.min(firstDate[id], at) : at;
    const latest = k => {
      const out = { ...(a[k] || {}) };
      for (const [id, v] of Object.entries(b[k] || {})) if (!out[id] || (v && v.at > out[id].at)) out[id] = v;
      return out;
    };
    const tools = [...(a.toolbox || [])];
    for (const t of b.toolbox || []) if (!tools.some(x => x.title === t.title)) tools.push(t);
    const reviews = latest("reviews");
    for (const [id, r] of Object.entries(reviews)) {
      const x = (a.reviews || {})[id] || {}, y = (b.reviews || {})[id] || {};
      reviews[id] = { ...r, passed: Boolean(x.passed || y.passed), step: Math.max(x.step || (x.passed ? 1 : 0), y.step || (y.passed ? 1 : 0)) };
    }
    return { done: union("done"), toolbox: tools, stampedAt: firstDate, reviews, reuse: latest("reuse"), days: union("days").sort(),
             sessions: Object.fromEntries([...new Set([...Object.keys(a.sessions || {}), ...Object.keys(b.sessions || {})])].map(k => [k, Math.max((a.sessions || {})[k] || 0, (b.sessions || {})[k] || 0)])) };
  }

  /* File d'événements locale (plan-beta §3). Rien n'est envoyé tant qu'il n'y a pas de back-end.
     Jamais de contenu saisi par la personne : identifiants, scores et dates seulement. */
  const EVENTS = "emile.evenements.v1";
  function track(name, fields = {}) {
    // Traduire les appels historiques au format de la base avant la mise en file.
    if (name === "review_answer") name = "revision_repondue";
    if (name === "reuse_report") name = "reutilisation_declaree";
    if (name === "mission_complete") {
      name = "mission_terminee";
      fields = { module: fields.module, score: Number(fields.valid), total: 1, obtenue: fields.valid };
    }
    if (name === "test_session") {
      const test = fields.type;
      const palier = test?.palier;
      const passage = test === "palier" || test?.kind === "palier";
      name = passage ? "test_palier" : "test_niveau_termine";
      fields = passage ? { palier, reussi: test.reussi } : { palier, manches: 3 };
    }
    if (typeof name !== "string" || name.length > 60) return;
    const privateKey = /^(email|mail|pr[eé]nom|pseudo|texte|r[eé]ponse)$/i;
    fields = Object.fromEntries(Object.entries(fields).filter(([key, value]) =>
      !privateKey.test(key) && (typeof value === "boolean" || Number.isFinite(value) ||
        (typeof value === "string" && value.length <= 60))));
    const queue = EmileStore.load(EVENTS) || [];
    if (!Array.isArray(queue)) return;
    queue.push({ nom: name, champs: fields, le: Date.now(), demo });
    EmileStore.save(EVENTS, queue.slice(-200));
  }
  let sending = false;
  async function flushEvents(sendFn) {
    const lot = EmileStore.load(EVENTS);
    if (sending || !Array.isArray(lot) || !lot.length) return;
    sending = true;
    try {
      // Conserver les événements créés pendant l'envoi, même si la file a atteint sa limite.
      const sent = lot.map(event => JSON.stringify(event));
      if (await sendFn(lot) === false) return;
      const current = EmileStore.load(EVENTS) || [];
      let n = Math.min(sent.length, current.length);
      while (n && !sent.slice(-n).every((value, i) => value === JSON.stringify(current[i]))) n--;
      EmileStore.save(EVENTS, current.slice(n));
    } finally { sending = false; }
  }

  /* Jour local (audit 042 : l'UTC décalait l'objectif et la série autour de minuit). */
  const ymd = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const today = () => ymd(new Date());
  /* Une session = une mission terminée ou une révision faite. Compte par jour pour l'objectif quotidien. */
  function recordActivity(at) {
    const d = at ? ymd(new Date(at)) : today();
    if (!saved.days.includes(d)) saved.days.push(d);
    saved.sessions = saved.sessions || {};
    saved.sessions[d] = (saved.sessions[d] || 0) + 1;
    if (migrating) return; // Une seule sauvegarde après la reprise de tous les tampons.
    persist();
  }
  /* Objectif du jour : 2 sessions (décision du 16/12). Arbitrage audit 042 : le test de niveau compte comme
     une session (recordTestSession), donc le premier jour = test + 1 mission. Une seule session suffit
     à entretenir la série. Série = jours consécutifs avec au moins une session, jusqu'à aujourd'hui ou hier. */
  const DAILY_GOAL = 2;
  function getToday() {
    const d = today(), n = (saved.sessions || {})[d] || 0;
    const set = new Set(saved.days);
    let streak = 0;
    const cursor = new Date(d + "T12:00:00");
    if (!set.has(d)) cursor.setDate(cursor.getDate() - 1);
    while (set.has(ymd(cursor))) { streak++; cursor.setDate(cursor.getDate() - 1); }
    return { date: d, sessions: n, goal: DAILY_GOAL, reached: n >= DAILY_GOAL, remaining: Math.max(0, DAILY_GOAL - n),
             streak, firstDay: saved.days.length <= 1 && (!saved.days.length || saved.days[0] === d) };
  }

  const standaloneMissions = {};
  Object.entries(J()).forEach(([id, j]) => { if (j.href) standaloneMissions[id] = { ...j, threshold: 1 }; });

  function moduleForStamp(stamp) {
    if (!stamp) return;
    return Object.keys(J()).find(id => J()[id].stamp === stamp || J()[id].key === "emile-tampon:" + stamp);
  }
  function hasStamp(stamp) { return done.has(moduleForStamp(stamp)); }
  function recordMissionStart(stamp) {
    const module = moduleForStamp(stamp);
    if (module) track("mission_debut", { module });
  }
  function recordMissionResult({ stamp, score, total, earned }) {
    const module = moduleForStamp(stamp);
    if (!module) return;
    if (earned) {
      done.add(module);
      saved.stampedAt[module] ??= Date.now();
      recordActivity();
    }
    track("mission_terminee", { module, score, total, obtenue: Boolean(earned) });
  }

  function earnedStamp(mission) {
    try {
      if (Number(window.localStorage.getItem(mission.key)) >= mission.threshold) return true;
      const [previousKey, previousThreshold] = mission.previous || [];
      return previousKey ? Number(window.localStorage.getItem(previousKey)) >= previousThreshold : false;
    }
    catch { return false; }
  }
  let migrating = false;
  function migrateStamps() {
    const flag = "emile.migration.v1";
    if (!Object.keys(J()).length || EmileStore.load(flag) === 1) return;
    migrating = true;
    for (const [id, mission] of Object.entries(J())) {
      const key = mission.key || "emile-tampon:" + mission.stamp;
      if (!earnedStamp({ ...mission, key, threshold: 1 })) continue;
      done.add(id);
      isDone(id);
    }
    migrating = false;
    saved.done = [...done];
    if (EmileStore.save(STORE, saved)) EmileStore.save(flag, 1);
  }
  migrateStamps();

  /* Un module jouable est « fait » quand son tampon est gagné. On date le tampon à sa première détection. */
  function isDone(id) {
    if (!migrating) return done.has(id);
    const st = standaloneMissions[id];
    const ok = done.has(id) || Boolean(st && earnedStamp(st));
    if (ok && !saved.stampedAt[id] && (!demo || st)) {
      let at = 0;
      try { at = Number(window.localStorage.getItem(st ? st.key + ":at" : "")) || 0; } catch {}
      if (!at && st?.previous) at = Number(EmileStore.load(st.previous[0] + ":at"));
      if (!st) at = Number(EmileStore.load("emile-tampon:" + J()[id].stamp + ":at"));
      if (!(at > 0 && Number.isFinite(new Date(at).getTime()))) at = 0;
      saved.stampedAt[id] = at || Date.now();
      if (!demo) recordActivity(saved.stampedAt[id]);
    }
    return ok;
  }

  // La carte et les tampons suivent les mêmes parcours v4. Les pages sans
  // catalogue conservent le programme historique.
  const catalogue = new Map((window.EMILE_CATALOGUE || []).map(m => [m.id, m]));
  const parcours = window.EMILE_PARCOURS
    ? window.EMILE_PARCOURS.map(p => ({ ...p, modules: p.missions.map(id => catalogue.get(id)) }))
    : (window.KENLO_PROGRAMME || []).map(p => ({ ...p,
        modules: p.modules.map(([id, title, skill, level, activity, tool, durable, beta, missionId]) =>
          ({ id, title, skill, level, activity, tool, durable, beta, missionId })) }));

  function programme() {
    return parcours.map(p => ({ id: p.id, name: p.name, short: p.short || p.name, color: p.color,
      modules: p.modules.map(module => {
        const { id } = module;
        const mission = J()[id];
        const playable = Boolean(mission);
        return { ...module, missionId: mission?.mission || module.missionId, standalone: standaloneMissions[id], playable, beta: playable || Boolean(module.beta),
          stamp: mission?.stamp,
          status: isDone(id) ? "fait" : placed.has(id) ? "valide" : playable ? "disponible" : module.beta ? "bientot" : "plus_tard" };
      }) }));
  }
  function getProgramme() { return programme(); }

  /* Un seul modèle de progression, par parcours :
     À découvrir → Entamé (un tampon ou un module validé au tour de chauffe)
     → Rodé (tous les tampons jouables du parcours) → Acquis (Rodé + révision J2 réussie sur chacun). */
  function trackState(track) {
    const playable = track.modules.filter(m => m.playable);
    if (!playable.length) return null;
    const stamped = playable.filter(m => m.status === "fait");
    if (!stamped.length) return track.modules.some(m => m.status === "valide") ? "Entamé" : "À découvrir";
    if (stamped.length < playable.length) return "Entamé";
    return playable.every(m => saved.reviews[m.id] && saved.reviews[m.id].passed) ? "Acquis" : "Rodé";
  }

  /* Placement. Ancien tour de chauffe : { level, modules }. Test de positionnement (positionnement/) :
     { source: "test", palier: 0-11, modules, … } → le palier devient le plancher du niveau affiché. */
  let placementPalier = null;
  function loadPlacement({ level, modules, palier, source }) {
    if (source === "test" && Number.isInteger(palier)) {
      placementPalier = Math.max(0, Math.min(11, palier));
      startingLevel = Math.min(2, Math.floor(placementPalier / 3));
    } else {
      startingLevel = Math.max(0, LADDER.slice(0, 3).indexOf(level));
    }
    (modules || []).forEach(id => placed.add(id));
  }

  /* Démo : profil fictif, rien n'est enregistré. Utilisé seulement quand personne n'est inscrit. */
  function loadDemoProfile() {
    demo = true;
    done.clear(); toolbox.length = 0;
    Object.keys(saved).forEach(k => { saved[k] = Array.isArray(saved[k]) ? [] : {}; });
    Object.assign(saved, EmileStore.load(STORE_DEMO) || {});
    saved.done.forEach(id => done.add(id));
    toolbox.push(...saved.toolbox);
    done.add("m-savoir");
    state.streak = { weekGoal: 3, thisWeek: 2, weeks: [3, 2, 3, 1, 2] };
  }

  function week() {
    if (state.streak) return state.streak;
    const now = new Date(), monday = new Date(now); monday.setHours(0, 0, 0, 0);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    const weeks = [0, 0, 0, 0, 0];
    saved.days.forEach(d => {
      const k = Math.floor((monday - new Date(d + "T00:00:00")) / (7 * DAY)) + 1;
      if (new Date(d + "T00:00:00") >= monday) return;
      if (k >= 1 && k <= 5) weeks[5 - k]++;
    });
    return { weekGoal: 3, thisWeek: saved.days.filter(d => new Date(d + "T00:00:00") >= monday).length, weeks };
  }

  /* Révisions espacées (audit 042, pédagogie) : J2, J7 et J21 après le premier tampon.
     Une erreur fait revenir la question le lendemain. 3 réussites espacées = compétence « solide ».
     ?revision=maintenant rend la première révision due tout de suite (démo). */
  const REVIEW_DAYS = [2, 7, 21];
  function reviewOf(id) { const r = saved.reviews[id] || {}; return { ...r, step: r.step ?? (r.passed ? 1 : 0) }; }
  function nextReviewAt(id) {
    const r = reviewOf(id);
    if (r.step >= REVIEW_DAYS.length) return null;
    if (r.at && r.last === false) return r.at + DAY;
    const from = saved.stampedAt[id];
    /* Ancré sur le tampon, mais jamais deux révisions le même jour si l'une a été faite en retard. */
    return from ? Math.max(from + REVIEW_DAYS[r.step] * DAY, (r.at || 0) + DAY) : null;
  }
  /* Étape 1 : question de base ; étapes 2 et 3 (J7, J21) : variantes si fournies, pour ne pas reposer la même question. */
  function questionOf(id, step) { const r = R()[id]; if (!r) return null; return (step > 0 && r.variantes && r.variantes[step - 1]) || r; }
  function getReview() {
    const force = new URLSearchParams(window.location.search).get("revision") === "maintenant";
    const due = Object.keys(R()).filter(id => isDone(id) && nextReviewAt(id) !== null &&
      ((force && reviewOf(id).step === 0) || Date.now() >= nextReviewAt(id)));
    if (!due.length) return null;
    const id = due[0], r = questionOf(id, reviewOf(id).step);
    return { moduleId: id, mission: J()[id].title, question: r.question, choices: r.choices.slice(), etape: reviewOf(id).step + 1, etapes: REVIEW_DAYS.length };
  }
  function answerReview(moduleId, index) {
    const prev = reviewOf(moduleId), r = questionOf(moduleId, prev.step);
    if (!r) return null;
    const correct = index === r.answer;
    saved.reviews[moduleId] = { passed: correct || Boolean(prev.passed), step: prev.step + (correct ? 1 : 0), last: correct, at: Date.now() };
    recordActivity();
    track("review_answer", { module: moduleId, correct, etape: prev.step + 1 });
    return { correct, explain: r.explain, answer: r.choices[r.answer] };
  }
  /* Le test de niveau et les tests de palier comptent comme une session du jour. */
  function recordTestSession(kind) { if (demo) return; recordActivity(); track("test_session", { type: kind || "niveau" }); }
  /* Compétence lisible (audit 042) : jamais de pourcentage, jamais « 0 % ».
     À découvrir → À confirmer (tampon, pas encore révisé) → En bonne voie (1-2 révisions) → Solide (3 révisions espacées). */
  function competence(id) {
    if (!isDone(id)) return "À découvrir";
    const s = reviewOf(id).step;
    return s >= REVIEW_DAYS.length ? "Solide" : s >= 1 ? "En bonne voie" : "À confirmer";
  }
  /* Usage déclaré après la révision : « As-tu resservi l'outil depuis ? » */
  function reportReuse(moduleId, reused) { saved.reuse[moduleId] = { reused: Boolean(reused), at: Date.now() }; persist(); track("reuse_report", { module: moduleId, reused: Boolean(reused) }); }

  /* Programme v4 : 5 niveaux × 3 échelons (EMILE_PALIERS, catalogue.js). Carte obtenue = 1 point, maîtrisée = 2.
     Le placement donne un plancher (au plus Pratique 2). Le niveau est un repère, il ne verrouille rien. */
  const PLACEMENT_FLOOR = [0, 3, 4];
  function getLevel() {
    const pal = window.EMILE_PALIERS || [];
    const all = programme().flatMap(p => p.modules).filter(m => m.playable);
    const points = all.reduce((s, m) => s + (m.status !== "fait" ? 0 : saved.reviews[m.id] && saved.reviews[m.id].passed ? 2 : 1), 0);
    let i = 0;
    pal.forEach((p, k) => { if (points >= p.points) i = k; });
    i = Math.max(i, placementPalier ?? (PLACEMENT_FLOOR[startingLevel] || 0));
    const cur = pal[i] || { niveau: LADDER[0], echelon: 1, label: "", sousTitre: "", points: 0 }, nxt = pal[i + 1];
    /* Affichage en XP (décision du fondateur, 16/12) : 1 point = 10 XP. Carte obtenue 10 XP, maîtrisée 20 XP. */
    /* Audit 042 : niveau estimé (test) et entraînement (XP) affichés séparément ; paliers inatteignables
       avec les missions jouables de la bêta signalés, pour ne pas fixer d'objectif impossible. */
    const maxPoints = all.length * 2, estime = placementPalier;
    /* Atteignable : par l'entraînement (XP) ou par les tests de palier, qui montent jusqu'à Avancé III (palier 11).
       Référent se prouve en mission : hors de portée tant que ses missions ne sont pas jouables. */
    const reach = Math.max(11, estime ?? -1, pal.reduce((k, p, j) => p.points <= maxPoints ? j : k, 0));
    return { index: i, total: pal.length, estime: estime == null ? null : { index: estime, niveau: (pal[estime] || {}).niveau, echelon: (pal[estime] || {}).echelon },
             xpMax: maxPoints * 10, jouables: all.length, faites: all.filter(m => m.status === "fait").length,
             solides: all.filter(m => competence(m.id) === "Solide").length, atteignableJusqua: reach, niveau: cur.niveau, echelon: cur.echelon, label: cur.label, sousTitre: cur.sousTitre,
             points, xp: points * 10, xpFloor: (cur.points || 0) * 10, xpNext: nxt ? nxt.points * 10 : null,
             levelIndex: LADDER.indexOf(cur.niveau), next: nxt ? { niveau: nxt.niveau, echelon: nxt.echelon, label: nxt.label, points: nxt.points,
                                   missing: Math.max(0, nxt.points - points), missingXp: Math.max(0, nxt.points - points) * 10, condition: nxt.condition } : null,
             paliers: pal.map((p, k) => ({ niveau: p.niveau, echelon: p.echelon, label: p.label, points: p.points, xp: p.points * 10, reached: k <= i, atteignable: k <= reach })) };
  }

  function getDashboard() {
    const P = programme(), all = P.flatMap(p => p.modules);
    const states = P.map(trackState);
    const solid = states.filter(s => s === "Rodé" || s === "Acquis").length;
    const derived = solid >= 3 ? 2 : solid >= 1 ? 1 : 0;
    const levelIndex = Math.max(startingLevel, derived);
    /* Même règle que l'onboarding : l'ordre des missions dépend du niveau (EMILE_ORDRE, programme.js). */
    const order = (window.EMILE_ORDRE || [])[levelIndex] || [];
    const firstPlayable = order.map(id => all.find(m => m.id === id)).find(m => m && m.status === "disponible");
    const next = firstPlayable || all.find(m => m.playable && m.status === "disponible") || all.find(m => m.status === "disponible");
    const nextInfo = next && J()[next.id];
    const completed = all.filter(m => m.status === "fait").length;
    const playable = all.filter(m => m.playable);
    return {
      next: next && { moduleId: next.id, missionId: next.missionId || (nextInfo && nextInfo.mission), standalone: next.standalone,
                      title: (nextInfo && nextInfo.title) || next.title, module: next.title,
                      promise: (nextInfo && nextInfo.promise) || "", durationMin: 5 },
      isNew: !demo && playable.every(m => m.status !== "fait") && !saved.days.length,
      parcours: P.map((p, i) => ({ id: p.id, name: p.name, short: p.short, color: p.color, state: states[i],
        total: p.modules.length, done: p.modules.filter(m => m.status === "fait").length,
        playable: p.modules.filter(m => m.playable).length,
        beta: p.modules.filter(m => m.beta).length, modules: p.modules })),
      totals: { done: completed, total: all.length, tools: toolbox.length,
                stamps: playable.filter(m => m.status === "fait").length, playable: playable.length },
      level: LADDER[levelIndex],
      palier: getLevel(),
      levels: LADDER.slice(),
      trackLevels: LEVELS.slice(),
      review: getReview(),
      toolbox: toolbox.slice(),
      stampedAt: {...saved.stampedAt},
      week: week()
    };
  }

  const _finish = finishMission;
  function finishMissionAndRecord(id) {
    const r = _finish(id), m = getMission(id);
    const t = state.results.filter(x => x.step === "prompt").at(-1);
    const tool = { title: m.toolTitle, from: m.title, text: buildTool(id, t ? t.blocks : []).text };
    const i = toolbox.findIndex(x => x.title === tool.title);
    if (i >= 0) toolbox.splice(i, 1);
    toolbox.unshift(tool);
    if (m.moduleId && done.has(m.moduleId) && !saved.stampedAt[m.moduleId]) saved.stampedAt[m.moduleId] = Date.now();
    recordActivity();
    track("mission_complete", { module: m.moduleId, mission: id, valid: Boolean(m.moduleId && done.has(m.moduleId)) });
    return r;
  }

  window.KenloEngine = { getMission, checkClaims, composeOutput, buildTool, finishMission: finishMissionAndRecord, getProgress,
                         getTryLinks, getProgramme, getDashboard, loadDemoProfile, loadPlacement, getReview, answerReview, questionOf, reportReuse, recordRealTry, getLevel, getToday, LEVELS, recordTestSession, competence, nextReviewAt,
                         recordMissionStart, recordMissionResult, hasStamp, flushEvents,
                         mergeProgress, track };
})();
