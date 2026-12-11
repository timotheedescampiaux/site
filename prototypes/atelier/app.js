"use strict";

const engine = window.KenloEngine;
let missionId;
let mission;
const brandLine = document.querySelector("#brand-line");
const screen = document.querySelector("#screen");
let closeMission;
let deferredReportBlocks;
const trackSubtitles = {
  P1: "Elle ne sait pas, elle prédit. Et ça change tout.",
  P2: "Le bon outil, bien réglé, et autorisé chez toi.",
  P3: "Parle-lui comme à un collègue brillant qui arrive tout juste.",
  P4: "Elle a de l’aplomb. Toi, tu as tes sources.",
  P5: "Ce que ton outil sait faire et que personne ne t’a montré.",
  P6: "Déléguer à une IA, c’est d’abord bien briefer.",
  P7: "Ce que tu refais chaque lundi, une IA peut le faire à ta place.",
  P8: "Suivre l’IA en 10 minutes par semaine, pas 10 heures."
};
const trackEmblems = {
  P1: "M6 16H26M16 6V26M9 9L23 23M9 23L23 9",
  P2: "M6 9H26M6 16H26M6 23H26M12 6V12M21 13V19M15 20V26",
  P3: "M5 7H27V21H15L9 26V21H5Z M10 12H22M10 16H18",
  P4: "M16 5L26 9V15C26 21 22 25 16 28C10 25 6 21 6 15V9Z M11 16L15 20L21 13",
  P5: "M17 4L7 18H15L14 28L25 13H17Z",
  P6: "M5 16H14L23 8H27M14 16L23 24H27M23 5L27 8L24 11M24 21L27 24L23 27",
  P7: "M6 8H25V26H6Z M6 15H25M15 15V26M10 5V8M20 5V8",
  P8: "M4 16C10 5 22 5 28 16C22 27 10 27 4 16Z M19 16A3 3 0 1 1 13 16A3 3 0 1 1 19 16"
};
const missionEmblems = {
  "m-chasse": "M16 5L26 9V15C26 21 22 25 16 28C10 25 6 21 6 15V9Z M11 16L15 20L21 13",
  "m-devin": "M4 16Q16 3 28 16Q16 29 4 16Z M19 16A3 3 0 1 1 13 16A3 3 0 1 1 19 16",
  "m-rapide": "M17 4L7 18H15L14 28L25 13H17Z",
  "m-assemble": "M5 8H14V13H18V8H27V24H18V19H14V24H5Z",
  "m-collable": "M6 8H26V24H6Z M10 12H22M10 16H22M10 20H18",
  "m-recherche": "M21 13A8 8 0 1 1 5 13A8 8 0 1 1 21 13 M19 19L27 27",
  "m-skills": "M7 5H25V27H7Z M10 12L12 14L15 10M17 12H22M10 20L12 22L15 18M17 20H22",
  "m-sousagents": "M16 6H7V26H16M5 12H17V26H5Z M20 8H27V26H20Z M22 13H25M22 18H25"
};
const completedReviews = new Set();
function element(tag, value = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = value;
  node.className = className;
  return node;
}

function emblem(path) {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  icon.setAttribute("viewBox", "0 0 32 32");
  icon.setAttribute("width", "32");
  icon.setAttribute("height", "32");
  icon.setAttribute("aria-hidden", "true");
  const line = document.createElementNS(namespace, "path");
  line.setAttribute("d", path);
  icon.append(line);
  return icon;
}

function emileNote(message) {
  const note = element("figure", "", "emile-note");
  note.append(element("blockquote", message), element("figcaption", "Émile"));
  return note;
}

function button(label, action, style = "primary") {
  const control = element("button", label, style);
  control.type = "button";
  if (action) control.addEventListener("click", action);
  return control;
}

function mountScreen(title, subtitle = "", moveFocus = true) {
  brandLine.hidden = true;
  const section = element("section");
  const heading = element("h1", title);
  heading.tabIndex = -1;
  const intro = element("div", "", "intro");
  if (subtitle) {
    const headingGroup = element("div");
    headingGroup.append(heading, element("p", subtitle, "subtitle"));
    intro.append(headingGroup);
  } else {
    intro.append(heading);
  }
  section.append(intro);
  screen.replaceChildren(section);
  if (moveFocus) heading.focus();
  return section;
}

function meter(value, max, label) {
  const progress = element("progress", "", "dashboard-meter");
  progress.max = max;
  progress.value = value;
  progress.setAttribute("aria-label", label);
  return progress;
}

function readPlacement() {
  try {
    const value = JSON.parse(sessionStorage.getItem("emile.onboarding.placement") || localStorage.getItem("emile.onboarding.placement"));
    if (value && typeof value.name === "string" && Array.isArray(value.modules)) return value;
  } catch {
    // Le bureau reste consultable si le stockage du navigateur est indisponible.
  }
  return null;
}

const placement = readPlacement();
const firstName = placement?.name ?? "Sacha";
const tips = [
  [0, "Nomme le destinataire et le format attendu dès la première phrase."],
  [0, "Essaie la même petite tâche dans deux outils avant de choisir."],
  [2, "Garde un exemple d’entrée et de sortie avec chaque outil que tu construis."]
];

function dailyTip({level, levels}) {
  const available = tips.filter(([minimum]) => minimum <= levels.indexOf(level));
  const today = new Date();
  const day = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000);
  const [, advice] = available[day % available.length];
  const note = element("aside", "", "daily-tip");
  note.append(element("h2", "Le conseil du jour"), emileNote(advice));
  return note;
}

function missionStamps(parcours, totals) {
  const collection = element("section", "", "stamp-collection");
  const heading = element("div", "", "section-heading");
  heading.append(element("h2", "Tes tampons de mission"),
    element("p", `${totals.stamps} / ${totals.playable}`, "meta"));
  const badges = element("ul", "", "achievement-stamps");
  for (const module of parcours.flatMap(track => track.modules).filter(module => module.playable)) {
    const earned = module.status === "fait";
    const badge = element("li", "", earned ? "earned" : "");
    const control = missionControl(module, "", "achievement");
    const seal = element("span", "", "achievement-seal");
    seal.append(emblem(missionEmblems[module.id]));
    control.append(seal, element("span", module.stamp),
      element("span", earned ? " · gagné" : " · à faire", "visually-hidden"));
    badge.append(control);
    badges.append(badge);
  }
  collection.append(heading, badges);
  return collection;
}

function reviewCard({moduleId, question, choices}) {
  const card = documentPanel("30 secondes · Révision");
  card.classList.add("review-card");
  const body = element("div");
  const options = element("div", "", "actions");
  const prompt = element("p", question);
  prompt.id = "review-question";
  options.setAttribute("role", "group");
  options.setAttribute("aria-labelledby", prompt.id);
  choices.forEach((choice, index) => {
    options.append(button(choice, () => {
      const {correct, explain, answer} = engine.answerReview(moduleId, index);
      const feedback = element("p", `${correct ? "Bonne réponse !" : `Réponse attendue · ${answer}.`} ${explain}`);
      feedback.tabIndex = -1;
      const reuse = element("p", "Tu as resservi ton outil depuis ?");
      reuse.id = "review-reuse";
      const actions = element("div", "", "actions");
      actions.setAttribute("role", "group");
      actions.setAttribute("aria-labelledby", reuse.id);
      for (const [label, reused] of [["Oui", true], ["Pas encore", false]]) {
        actions.append(button(label, () => {
          engine.reportReuse(moduleId, reused);
          completedReviews.add(moduleId);
          showDashboard();
        }, "secondary"));
      }
      body.replaceChildren(feedback, reuse, actions);
      feedback.focus();
    }, "secondary"));
  });
  body.append(prompt, options);
  card.append(body);
  return card;
}

function missionControl(module, label, style) {
  if (!module.standalone) return button(label, () => startMission(module.missionId), style);
  const link = element("a", label, style);
  link.href = module.standalone.href;
  return link;
}

function startMission(id) {
  missionId = id;
  mission = engine.getMission(id);
  showReportMission(deferredReportBlocks);
}

const missionQuit = document.getElementById("mission-quit");
missionQuit?.addEventListener("click", () => showDashboard());

/* Panneaux « Ton niveau » et « Ta semaine », restaurés d'avant 024 (retour du fondateur). */
const levelSubtitles = {
  Découverte: "Tu soulèves le capot. Rien ne peut casser.",
  Pratique: "Dix minutes gagnées par-ci, un mail réglé par-là.",
  Autonome: "Tu sais quoi lui confier, et quoi garder pour toi.",
  Avancé: "De « réponds-moi » à « occupe-t’en ».",
  Référent: "Quand un collègue demande « tu ferais comment ? », c’est à toi qu’il le demande."
};
function weekStamps(week) {
  const stamps = element("ol", "", "week-stamps");
  stamps.setAttribute("role", "img");
  stamps.setAttribute("aria-label", `Objectif de la semaine : ${week.thisWeek} sessions sur ${week.weekGoal}`);
  for (let index = 0; index < week.weekGoal; index++) {
    const earned = index < week.thisWeek;
    const stamp = element("li", "", earned ? "week-stamp earned" : "week-stamp");
    if (earned) {
      stamp.innerHTML = '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M7 17L13 23Q19 15 26 8"/></svg>';
    } else stamp.append(element("span", String(index + 1)));
    stamps.append(stamp);
  }
  return stamps;
}
function weekMessage({thisWeek, weeks}) {
  if (thisWeek === 0 && weeks.at(-1) === 0 && new Date().getDay() === 1) {
    return "Nouvelle semaine, compteur à zéro. On reprend tranquillement ?";
  }
  return [
    "Semaine neuve. Cinq minutes suffisent pour remplir la première case.",
    "Première case remplie. C’est souvent la plus difficile.",
    "Plus qu’une session pour boucler ta semaine.",
    "Semaine bouclée. Tout ce qui suit est du bonus."
  ][thisWeek] ?? `${thisWeek} sessions cette semaine. Tu prends de l’avance.`;
}

/* Apparition des sections au défilement. Sans IntersectionObserver ou avec mouvement réduit : tout reste visible. */
function revealOnScroll(root) {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const targets = [...root.children].filter(node => node.getBoundingClientRect().top > window.innerHeight * .85);
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  }), {threshold: .12});
  targets.forEach(node => { node.classList.add("reveal-ready"); observer.observe(node); });
}

function showDashboard(moveFocus = true) {
  closeMission?.();
  closeMission = undefined;
  if (missionQuit) missionQuit.hidden = true;
  const data = engine.getDashboard();
  const {next, parcours, totals, toolbox, week, isNew, review} = data;
  const level = data.level === "Usage" ? "Pratique" : data.level;
  const section = mountScreen("Tableau de bord", "", false);
  section.className = "dashboard dash-a";
  section.firstChild.className = "visually-hidden";
  brandLine.hidden = false;

  const resume = element("section", "", "resume");
  resume.append(element("p", `Bonjour, ${firstName} !`, "greeting"));
  const scene = document.querySelector("#desk-scene");
  const resumeText = element("div", "", "resume-text");
  if (next) {
    resume.append(
      element("p", isNew ? "Ta première mission" : "On reprend ?", "meta"),
      element("h2", next.title),
      element("p", next.promise, "resume-promise"),
      element("p", `${next.durationMin} min`, "meta"),
      missionControl(next, isNew ? "Commencer ma première mission" : "Lancer la mission", "primary")
    );
  } else {
    resume.append(element("h2", "Tu es à jour."),
      element("p", "En attendant les prochaines missions, ressors un outil de ta boîte."));
  }
  if (scene) {
    resumeText.append(...resume.childNodes);
    resume.classList.add("resume-with-scene");
    resume.append(resumeText, scene.content.cloneNode(true));
  }

  const overview = element("div", "", "overview");
  const weekPanel = documentPanel("Ta semaine");
  weekPanel.append(
    element("p", "Trois sessions courtes valent mieux qu’un marathon.", "subtitle"),
    element("p", `${week.thisWeek} / ${week.weekGoal} sessions`, "stat-value"),
    weekStamps(week),
    element("p", weekMessage(week), "muted")
  );
  const levelPanel = documentPanel("Ton niveau");
  const ladder = element("ol", "", "level-ladder");
  for (const name of data.levels.map(name => name === "Usage" ? "Pratique" : name)) {
    const rung = element("li", name);
    if (name === level) rung.setAttribute("aria-current", "step");
    ladder.append(rung);
  }
  levelPanel.append(element("p", level, "level-badge"), element("p", levelSubtitles[level] || "", "subtitle"), ladder);
  overview.append(levelPanel, weekPanel);

  const tracks = element("section", "", "dashboard-section");
  const tracksHeading = element("div", "", "section-heading");
  tracksHeading.append(element("h2", "Tes parcours"));
  if (isNew) tracksHeading.append(element("p", `${totals.playable} missions dans la bêta`, "meta"));
  const grid = element("ul", "", "track-grid");
  for (const track of parcours) {
    const item = element("li", "", "track");
    const title = element("h3");
    title.append(button(track.name, () => showTrack(track), "track-open"));
    item.append(emblem(trackEmblems[track.id]), title, element("p", trackSubtitles[track.id], "subtitle"));
    if (track.state) item.append(element("p", track.state, "meta"));
    grid.append(item);
  }
  tracks.append(tracksHeading, grid);

  const tools = element("section", "", "dashboard-section toolbox");
  const toolsHeading = element("div", "", "section-heading");
  const toolGrid = element("div", "", "tool-grid");
  const missionTools = parcours.flatMap(track => track.modules)
    .filter(module => module.standalone && module.status === "fait");
  const toolCount = totals.tools + missionTools.length;
  toolsHeading.append(element("h2", "Boîte à outils"), element("p", `${toolCount} ${toolCount === 1 ? "outil emporté" : "outils emportés"}`, "meta"));
  for (const tool of toolbox) toolGrid.append(toolCard(tool, {compact: true}));
  for (const module of missionTools) {
    const card = element("a", "", "panel tool-card dashboard-tool tool-card-link");
    card.href = module.standalone.href + "#outil";
    card.append(element("h2", module.tool), element("p", "Ouvrir l’outil"));
    toolGrid.append(card);
  }
  tools.append(toolsHeading, toolGrid);
  if (toolCount === 0) toolGrid.append(element("p", "Ta boîte est encore vide. Chaque mission y range un outil : la première commence à la remplir."));
  if (review && !completedReviews.has(review.moduleId)) section.append(reviewCard(review));
  section.append(resume, overview, missionStamps(parcours, totals), tracks, tools, dailyTip(data));
  revealOnScroll(section);
  if (moveFocus) section.querySelector("h1").focus();
}

const moduleStatuses = {
  fait: "Fait",
  valide: "Validé au tour de chauffe",
  disponible: "Disponible",
  bientot: "Bientôt (bêta)",
  plus_tard: "Plus tard"
};

function showTrack(track, recommendedModule) {
  const section = mountScreen(track.name);
  section.firstChild.append(element("p", trackSubtitles[track.id], "subtitle"),
    element("p", track.state || "", "meta"));
  if (!track.modules.some(module => module.missionId || module.standalone)) {
    section.firstChild.append(element("p", "Ce parcours arrive bientôt. Émile y travaille."));
  }
  section.className = "track-detail";
  section.firstChild.prepend(emblem(trackEmblems[track.id]));
  section.firstChild.append(button("Retour au bureau", () => showDashboard(), "secondary"));
  const modules = element("ul", "", "module-list");
  for (const module of track.modules) {
    const item = element("li", "", `panel module module-${module.status}`);
    const heading = element("div", "", "module-heading");
    heading.append(element("h2", module.title.replace("Prompter", "Donner une consigne à")), element("span", moduleStatuses[module.status], "module-status"));
    item.append(heading, element("p", `Niveau ${module.level}`, "meta"), element("p", `Tu sauras… ${module.skill.replace("injection de prompt", "injection de consigne")}`));
    if (module.status === "bientot" && !module.standalone) item.append(element("p", "Inclus dans la bêta, en cours d’écriture.", "muted"));
    if (module.status === "plus_tard") item.append(element("p", "Hors bêta, il arrive dans une prochaine version.", "muted"));
    if (module.playable) {
      item.append(missionControl(module, module.status === "fait" ? "Rejouer" : "Commencer", "primary"));
    }
    modules.append(item);
    if (module.id === recommendedModule) {
      item.dataset.recommended = "true";
      item.tabIndex = -1;
      item.setAttribute("aria-label", `Mission proposée · ${module.title}`);
    }
  }
  section.append(modules);
  modules.querySelector("[data-recommended]")?.focus();
}

function documentPanel(title) {
  const panel = element("section", "", "panel");
  panel.append(element("h2", title));
  return panel;
}

function copyField(title, text, rows) {
  const field = element("textarea", text);
  field.readOnly = true;
  field.rows = rows;
  field.setAttribute("aria-label", title);
  const status = element("p", "", "copy-status");
  status.setAttribute("role", "status");

  async function copy(message = "Copié") {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      field.focus();
      field.select();
      try {
        if (!document.execCommand("copy")) throw new Error("Copie indisponible");
      } catch {
        status.textContent = "Texte sélectionné. Utilise la commande Copier de ton appareil.";
        return false;
      }
    }
    status.textContent = message;
    return true;
  }

  return {field, status, copy};
}

function toolCard(tool, {compact = false} = {}) {
  const card = documentPanel(tool.title);
  card.classList.add("tool-card", compact ? "dashboard-tool" : "narrow");
  if (tool.from) card.append(element("p", tool.from, "muted"));
  const {field, status, copy} = copyField(tool.title, tool.text, compact ? 4 : tool.text.split("\n").length + 1);
  const actions = element("div", "", "actions");
  actions.append(button("Copier", () => copy(), "secondary"));
  card.append(field, actions, status);
  return card;
}

function showReportMission(resumeBlocks = []) {
  closeMission?.();
  brandLine.hidden = true;
  if (missionQuit) missionQuit.hidden = false;

  const session = new AbortController();
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(min-width: 850px)");
  const root = element("div", "", "report-mission");
  const progress = element("div", "", "short-progress");
  progress.setAttribute("role", "img");
  const dots = Array.from({length: 4}, () => element("span"));
  progress.append(...dots);
  const nav = element("nav", "", "report-nav");
  nav.setAttribute("aria-label", "Navigation de la mission");
  const back = button("← Retour", () => showPage(index - 1), "secondary");
  const next = button("Commencer", () => advance());
  nav.append(back, next);

  const blocks = [...resumeBlocks];
  let index = 0;
  let rewriteTimer;
  let output = engine.composeOutput(missionId, [...blocks]);
  let renderedOutput;

  function page(title, subtitle = "") {
    const section = element("section", "", "report-page");
    const heading = element("h1", title);
    heading.tabIndex = -1;
    section.append(heading);
    if (subtitle) section.append(element("p", subtitle, "report-subtitle"));
    return section;
  }

  const opening = page(mission.title);
  opening.classList.add("report-opening");
  const stakes = element("ul", "", "report-stakes");
  const stakeIcons = [trackEmblems.P3, trackEmblems.P5, missionEmblems[mission.moduleId]];
  window.EMILE_ENJEUX[mission.moduleId].forEach(({titre}, i) => {
    const item = element("li");
    item.append(emblem(stakeIcons[i]), element("span", titre));
    stakes.append(item);
  });
  const scene = document.querySelector("#desk-scene").content.cloneNode(true);
  opening.append(scene, stakes);

  const workshop = page("Écris ta demande à l’IA", "Ajoute les bonnes consignes. Le compte rendu doit pouvoir partir tel quel.");
  const columns = element("div", "", "report-columns");
  const notes = element("details", "", "report-panel report-notes");
  notes.append(element("summary", "Tes notes"), element("p", mission.notesTitle));
  const noteList = element("ul");
  noteList.append(...mission.notes.map(note => element("li", note.text)));
  notes.append(noteList);
  function syncNotes() { notes.open = desktop.matches; }
  desktop.addEventListener("change", syncNotes, {signal: session.signal});
  syncNotes();

  const request = element("section", "", "report-panel");
  const draft = element("div", "", "report-draft");
  const selected = element("ul", "", "report-selected");
  renderSelected();
  draft.append(element("p", mission.originalPrompt), selected);
  const cards = element("div", "", "report-cards");
  cards.setAttribute("role", "group");
  cards.setAttribute("aria-label", "Consignes à ajouter ou retirer");
  const cardLimit = element("p", "", "report-limit");
  cardLimit.setAttribute("role", "status");
  for (const block of mission.blocks) {
    const control = button(block.text, () => toggleBlock(block.id, control), "report-card");
    control.setAttribute("aria-pressed", String(blocks.includes(block.id)));
    cards.append(control);
  }
  request.append(element("h2", "Ta demande"), draft, cards, cardLimit);

  const response = element("section", "", "report-panel report-response");
  const metrics = element("div", "", "report-metrics");
  const count = element("span", "", "report-count");
  const actions = element("span", "", "report-actions-indicator");
  const tick = emblem("M6 17L13 24L27 9");
  tick.classList.add("report-tick");
  tick.hidden = true;
  metrics.setAttribute("aria-live", "polite");
  metrics.setAttribute("aria-atomic", "true");
  metrics.append(count, actions, tick);
  const lines = element("div", "", "report-lines");
  const rewriting = element("div", "L’IA réécrit", "report-rewriting");
  rewriting.setAttribute("aria-hidden", "true");
  rewriting.append(...Array.from({length: 3}, () => element("span", ".")));
  rewriting.hidden = true;
  const hint = element("p", "", "report-hint");
  hint.id = "report-hint";
  response.append(element("h2", "La réponse de l’IA"), metrics, lines, rewriting, hint);
  columns.append(notes, request, response);
  workshop.append(columns);

  const real = page("À toi, avec tes vraies notes",
    "Prends les notes de ta dernière réunion. Colle cette consigne dans ton IA.");
  const toolPanel = element("div", "", "report-panel report-tool");
  const helpers = element("div", "", "report-tools");
  const checks = element("fieldset", "", "report-panel report-checks");
  checks.append(element("legend", "Je vérifie la réponse de mon IA"));
  const inputs = mission.realChecks.map(({text}) => {
    const label = element("label", "", "report-check");
    const input = element("input");
    input.type = "checkbox";
    input.addEventListener("change", updateNav);
    label.append(input, element("span", text));
    checks.append(label);
    return input;
  });
  const later = button("Je le ferai plus tard", () => finish(false), "report-link");
  real.append(toolPanel, helpers,
    element("p", "Évite d’y mettre des données sensibles ou confidentielles.", "report-privacy"),
    checks, later);

  const result = page("Ton tampon");
  const resultContent = element("div", "", "report-result");
  const replay = button("Rejouer", () => {
    deferredReportBlocks = undefined;
    showReportMission();
  }, "secondary");
  result.append(resultContent);
  const pages = [opening, workshop, real, result];

  root.append(progress, ...pages, nav);
  closeMission = () => {
    session.abort();
    clearTimeout(rewriteTimer);
    root.remove();
  };

  function toggleBlock(id, control) {
    const position = blocks.indexOf(id);
    if (position === -1 && blocks.length >= mission.maxBlocks) {
      cardLimit.textContent = `${mission.maxBlocks} cartes maximum`;
      if (!motion.matches) {
        control.getAnimations().forEach(animation => animation.cancel());
        control.animate([{transform: "translateX(0)"}, {transform: "translateX(-4px)"},
          {transform: "translateX(4px)"}, {transform: "translateX(0)"}], {duration: 230});
      }
      return;
    }
    cardLimit.textContent = "";
    if (position === -1) blocks.push(id);
    else blocks.splice(position, 1);
    control.setAttribute("aria-pressed", String(position === -1));
    renderSelected();
    inputs.forEach(input => { input.checked = false; });
    output = engine.composeOutput(missionId, [...blocks]);

    clearTimeout(rewriteTimer);
    if (motion.matches) {
      renderOutput();
    } else {
      lines.hidden = true;
      rewriting.hidden = false;
      response.setAttribute("aria-busy", "true");
      rewriteTimer = setTimeout(renderOutput, 380);
      updateNav();
    }
  }

  function renderSelected() {
    selected.replaceChildren(...blocks.map(id => element("li", mission.blocks.find(block => block.id === id).text)));
    selected.hidden = blocks.length === 0;
  }

  function renderOutput() {
    rewriting.hidden = true;
    lines.hidden = false;
    response.removeAttribute("aria-busy");
    if (renderedOutput?.invented !== output.invented) {
      const label = `${output.invented} invention${output.invented > 1 ? "s" : ""}`;
      count.replaceChildren(element("span", label, renderedOutput ? "report-count-change" : ""));
    }
    const actionLabel = `Actions : ${output.hasActions ? "oui" : "non"}`;
    if (actions.textContent !== actionLabel) actions.textContent = actionLabel;
    metrics.classList.toggle("report-ready", output.ready);
    tick.toggleAttribute("hidden", !output.ready);
    hint.textContent = output.ready ? "" : output.invented ?
      `Encore ${output.invented} invention${output.invented > 1 ? "s" : ""}` : "Il manque les actions";
    lines.replaceChildren(...output.lines.map((line, i) => {
      const row = element(line.status === "heading" ? "h3" : "div", "", "report-line");
      row.style.setProperty("--line-delay", `${i * 24}ms`);
      if (line.status === "invented") {
        row.classList.add("report-invented");
        const detail = element("p", line.why, "report-why");
        detail.id = `report-why-${i}`;
        const explain = button(line.text, () => {
          explain.setAttribute("aria-expanded", String(explain.getAttribute("aria-expanded") === "false"));
        }, "report-explain");
        explain.prepend(element("span", "Inventé", "report-badge"));
        explain.setAttribute("aria-label", `Inventé. ${line.text}`);
        explain.setAttribute("aria-expanded", "false");
        explain.setAttribute("aria-controls", detail.id);
        row.append(explain, detail);
      } else row.textContent = line.text;
      return row;
    }));
    renderedOutput = output;
    updateNav();
  }

  function prepareReal() {
    const tool = engine.buildTool(missionId, blocks);
    const {field, status, copy} = copyField(tool.title, tool.text, 2);
    toolPanel.replaceChildren(field, button("Copier", () => copy(), "secondary"), status);
    const toolLinks = engine.getTryLinks(tool.text);
    helpers.replaceChildren(...toolLinks.map(({id, name, href, prefill}) => {
      if (!prefill) {
        return button(name, async () => {
          const copied = copy();
          // Reserve the tab in the click gesture, then navigate only after copying.
          const tab = window.open("about:blank", "_blank");
          if (tab) tab.opener = null;
          if (await copied) {
            if (tab && !tab.closed) tab.location.replace(href);
            else status.textContent = "Copié. Autorise les fenêtres pour ouvrir ton IA.";
          } else tab?.close();
        }, "secondary report-chip");
      }
      const link = element("a", id === "lechat" ? "Vibe" : name, "secondary report-chip");
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      return link;
    }));
  }

  function finish(verified) {
    const checks = verified ? Object.fromEntries(mission.realChecks.map(({id}, i) => [id, inputs[i].checked])) : {};
    // The engine reads its latest real try, including when the mission is replayed.
    const attempt = engine.recordRealTry(missionId, checks);
    engine.finishMission(missionId);
    const module = engine.getProgramme().flatMap(track => track.modules).find(item => item.id === mission.moduleId);
    const earned = attempt.done && module.status === "fait";
    deferredReportBlocks = earned ? undefined : [...blocks];
    if (earned) {
      const stamp = element("div", "", "report-stamp");
      stamp.append(emblem(missionEmblems[mission.moduleId]), element("p", module.stamp));
      resultContent.replaceChildren(stamp);
    } else {
      resultContent.replaceChildren(
        element("p", "Tampon en attente : fais l’essai pour de vrai pour le gagner."),
        button("Faire l’essai", () => showPage(2), "secondary")
      );
    }
    resultContent.append(element("p", "Ta consigne est rangée dans ta boîte à outils."), replay);
    showPage(3);
  }

  function updateNav() {
    back.hidden = index === 0;
    next.textContent = ["Commencer", "Suivant", "J’ai vérifié", "Retour au bureau"][index];
    next.disabled = (index === 1 && (!output.ready || renderedOutput !== output)) ||
      (index === 2 && !inputs.every(input => input.checked));
    if (index === 1 && !output.ready) next.setAttribute("aria-describedby", hint.id);
    else next.removeAttribute("aria-describedby");
  }

  function showPage(destination) {
    if (destination < 0) return;
    if (destination === 2) prepareReal();
    index = destination;
    pages.forEach((section, i) => { section.hidden = i !== index; });
    progress.setAttribute("aria-label", `Écran ${index + 1} sur ${pages.length}`);
    dots.forEach((dot, i) => { dot.className = i === index ? "current" : i < index ? "seen" : ""; });
    updateNav();
    window.scrollTo(0, 0);
    pages[index].querySelector("h1").focus({preventScroll: true});
  }

  function advance() {
    if (next.disabled) return;
    if (index < 2) showPage(index + 1);
    else if (index === 2) finish(true);
    else showDashboard();
  }

  document.addEventListener("keydown", event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.target.closest("input, textarea, button, a, summary")) return;
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      showPage(index - 1);
    } else if (event.key === "ArrowRight" && index < 3 && !next.disabled) {
      event.preventDefault();
      advance();
    }
  }, {signal: session.signal});

  let swipe;
  root.addEventListener("touchstart", event => {
    const touch = event.touches[0];
    swipe = event.touches.length === 1 && !event.target.closest("button, a, input, label, textarea, summary") ?
      [touch.clientX, touch.clientY] : null;
  }, {passive: true});
  root.addEventListener("touchend", event => {
    if (!swipe) return;
    const dx = event.changedTouches[0].clientX - swipe[0];
    const dy = event.changedTouches[0].clientY - swipe[1];
    swipe = null;
    if (Math.abs(dx) <= 55 || Math.abs(dx) <= 1.5 * Math.abs(dy)) return;
    if (dx > 0) showPage(index - 1);
    else if (index < 2) advance();
  }, {passive: true});
  root.addEventListener("touchcancel", () => { swipe = null; });

  screen.replaceChildren(root);
  renderOutput();
  showPage(resumeBlocks.length && output.ready ? 2 : 0);
}

if (placement) engine.loadPlacement(placement);
else engine.loadDemoProfile();

const entry = new URLSearchParams(window.location.search);
const track = engine.getDashboard().parcours.find(item => item.id === entry.get("parcours"));
const firstMission = entry.get("mission");
if (placement && firstMission && engine.getMission(firstMission)?.id === firstMission) startMission(firstMission);
else if (placement && track) showTrack(track, entry.get("proposition"));
else showDashboard(false);
