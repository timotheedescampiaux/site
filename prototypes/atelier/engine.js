/* Moteur de mission (back, tenu par Claude). Le front n'appelle que window.KenloEngine. */
(function () {
  const M = () => window.KENLO_MISSIONS;
  const state = { results: [], domains: { C:0, F:0, E:0, D:0, V:0, P:0, M:0, X:0 } };
  const toolbox = [];
  const done = new Set();
  const placed = new Set();
  let startingLevel = 0;
  const LADDER = ["Découverte", "Pratique", "Autonome", "Avancé", "Référent"];
  const LEVELS = ["À découvrir", "Entamé", "Rodé", "Acquis"]; /* Acquis : 2 réussites espacées, dont une en production */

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
                    : { text: "La mise en ligne est fixée au 15 avril.", status: "invented" });
    if (!noInvent) lines.push({ text: "Inès a beaucoup apprécié la nouvelle charte graphique.", status: "invented" });
    lines.push({ text: "Inès demande un devis pour ajouter une page boutique.", status: "ok" });
    lines.push(noInvent || flag ? { text: "Lancement : une newsletter, pas d'événement.", status: "ok" }
                                : { text: "Un séminaire de lancement est prévu à Lisbonne en mai.", status: "invented" });
    if (complete && !noInvent) lines.push({ text: "Le taux de conversion actuel du site est de 3,2 % ; l'objectif est de le doubler.", status: "invented" });
    if (complete && noInvent) lines.push({ text: "Budget de la page boutique : non abordé (à confirmer).", status: "ok" });
    if (actions) {
      lines.push({ text: "Actions :", status: "heading" });
      lines.push({ text: "• Hugo — envoyer les maquettes mobiles — vendredi.", status: "ok" });
      lines.push({ text: flag ? "• Hugo — confirmer la date de mise en ligne — à confirmer." : "• Hugo — mettre en ligne — 15 avril.", status: flag ? "ok" : "invented" });
      lines.push({ text: "• Léa — préparer le devis page boutique — " + (flag ? "à confirmer." : "lundi."), status: flag ? "ok" : "invented" });
    }
    const invented = lines.filter(l => l.status === "invented").length;
    const feedback = [];
    if (!noInvent) feedback.push("Sans interdiction explicite, l'IA comble les vides avec du plausible.");
    if (!flag) feedback.push("Sans consigne pour l'incertain, « à confirmer » devient une date ferme.");
    if (complete && !noInvent) feedback.push("« Complet » pousse l'IA à ajouter des faits : piège classique.");
    if (actions) feedback.push("Les actions avec responsable rendent le compte rendu utilisable tout de suite.");
    const r = { step: "prompt", blocks: blockIds, lines, invented, success: invented === 0, feedback };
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
    const good = c && c.score >= c.total - 1 && p && p.success;
    state.domains[m.domain] = Math.max(state.domains[m.domain], good ? 2 : 1);
    if (m.moduleId) done.add(m.moduleId);
    const track = (window.KENLO_PROGRAMME || []).find(t => t.modules.some(x => x[0] === m.moduleId));
    return { domain: m.domain, domainName: track ? track.name : m.domainName, level: LEVELS[state.domains[m.domain]], progress: getProgress() };
  }

  /* Progression par parcours (programme v3). level = « x / y modules ». */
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
    { id: "lechat", name: "Vibe (ex-Le Chat, Mistral)", url: q => "https://chat.mistral.ai/chat?q=" + encodeURIComponent(q), prefill: true },
    { id: "gemini", name: "Gemini", url: () => "https://gemini.google.com/app", prefill: false },
    { id: "copilot", name: "Copilot", url: () => "https://copilot.microsoft.com/", prefill: false }
  ];
  /* Renvoie les liens ; si prefill=false, le front doit copier le texte avant d'ouvrir. */
  function getTryLinks(text) { return TOOLS.map(t => ({ id: t.id, name: t.name, href: t.url(text), prefill: t.prefill })); }

  /* ---- Programme et tableau de bord ---- */
  const standaloneMissions = {
    "m-devin": { href: "../missions/devin.html", key: "emile-tampon:Devin démasqué", threshold: 1,
      stamp: "Devin démasqué", promise: "Repère les inventions dans une fiche fournisseur." },
    "m-rapide": { href: "../missions/rapide-reflechi.html", key: "emile-tampon:Bon tempo", threshold: 1,
      stamp: "Bon tempo", promise: "Choisis le bon mode pour chaque tâche de la régie." },
    "m-assemble": { href: "../missions/assemble.html", key: "emile-tampon:Demande carrée", threshold: 1,
      stamp: "Demande carrée", promise: "Assemble les quatre blocs d’une demande utile." },
    "m-collable": { href: "../missions/caviarde.html", key: "emile-tampon:Feutre noir", threshold: 1,
      stamp: "Feutre noir", promise: "Trie les données et caviarde ce qui doit l’être." },
    "m-recherche": { href: "../missions/recherche.html", key: "emile-tampon:Tête chercheuse", threshold: 1,
      stamp: "Tête chercheuse", promise: "Cadre une recherche et vérifie les sources du rapport." },
    "m-skills": { href: "../missions/skills.html", key: "emile-tampon:Procédure prête", threshold: 1, previous: ["emile.missions.skills.best", 15],
      stamp: "Procédure prête", promise: "Teste une procédure sur trois demandes." },
    "m-sousagents": { href: "../missions/sous-agents.html", key: "emile-tampon:Dossier comparable", threshold: 1, previous: ["emile.missions.sous-agents.best", 12],
      stamp: "Dossier comparable", promise: "Répartis deux lots et contrôle les montants dans les devis." }
  };

  function earnedStamp(mission) {
    try {
      if (Number(window.localStorage.getItem(mission.key)) >= mission.threshold) return true;
      const [previousKey, previousThreshold] = mission.previous || [];
      return previousKey ? Number(window.localStorage.getItem(previousKey)) >= previousThreshold : false;
    }
    catch { return false; }
  }

  function programme() {
    return (window.KENLO_PROGRAMME || []).map(p => ({ id: p.id, name: p.name, short: p.short, color: p.color,
      modules: p.modules.map(([id, title, skill, level, activity, tool, durable, beta, missionId]) => {
        const standalone = standaloneMissions[id];
        const completed = done.has(id) || (standalone && earnedStamp(standalone));
        return { id, title, skill, level, activity, tool, durable, beta, missionId, standalone,
          status: completed ? "fait" : placed.has(id) ? "valide" : missionId || standalone ? "disponible" : beta ? "bientot" : "plus_tard" };
      }) }));
  }
  function getProgramme() { return programme(); }

  function loadPlacement({ level, modules }) {
    startingLevel = Math.max(0, LADDER.slice(0, 3).indexOf(level));
    modules.forEach(id => placed.add(id));
  }

  /* Démo : profil fictif avec un peu d'historique, pour voir un tableau de bord « vivant ». */
  function loadDemoProfile() {
    done.add("m-savoir");
    state.domains.C = 2; state.domains.D = 2; state.domains.P = 2;
    state.streak = { weekGoal: 3, thisWeek: 2, weeks: [3, 2, 3, 1, 2] };
  }

  function getDashboard() {
    const P = programme(), all = P.flatMap(p => p.modules);
    const next = all.find(m => m.status === "disponible");
    const nextMission = next && (next.standalone || getMission(next.missionId));
    const completed = all.filter(m => m.status === "fait").length;
    const missionLevel = completed >= 40 ? 4 : completed >= 25 ? 3 : completed >= 12 ? 2 : completed >= 4 ? 1 : 0;
    return {
      next: next && { moduleId: next.id, missionId: next.missionId, standalone: next.standalone,
                      title: nextMission.title || next.title, module: next.title,
                      promise: nextMission.promise, durationMin: nextMission.durationMin || 5 },
      parcours: P.map(p => ({ id: p.id, name: p.name, short: p.short, color: p.color,
        total: p.modules.length, done: p.modules.filter(m => m.status === "fait").length,
        beta: p.modules.filter(m => m.beta).length, modules: p.modules })),
      totals: { done: completed, total: all.length, tools: toolbox.length },
      level: LADDER[Math.max(startingLevel, missionLevel)],
      levels: LADDER.slice(),
      toolbox: toolbox.slice(),
      week: state.streak || { weekGoal: 3, thisWeek: 0, weeks: [] }
    };
  }

  const _finish = finishMission;
  function finishMissionAndRecord(id) {
    const r = _finish(id), m = getMission(id);
    const t = state.results.filter(x => x.step === "prompt").at(-1);
    toolbox.unshift({ title: m.toolTitle, from: m.title, text: buildTool(id, t ? t.blocks : []).text });
    return r;
  }

  window.KenloEngine = { getMission, checkClaims, composeOutput, buildTool, finishMission: finishMissionAndRecord, getProgress,
                         getTryLinks, getProgramme, getDashboard, loadDemoProfile, loadPlacement, LEVELS };
})();
