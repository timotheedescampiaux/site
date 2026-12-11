"use strict";

const engine = window.KenloEngine;
let missionId;
let mission;
const brandLine = document.querySelector("#brand-line");
const screen = document.querySelector("#screen");
const steps = document.querySelector("#steps");
const missionNav = document.querySelector("#mission-nav");
const stepNames = ["Enjeu", "Vérifier", "Réparer", "Emporter", "Essayer", "Fin"];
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
const levelSubtitles = {
  Découverte: "Tu soulèves le capot. Rien ne peut casser.",
  Pratique: "Dix minutes gagnées par-ci, un mail réglé par-là.",
  Autonome: "Tu sais quoi lui confier, et quoi garder pour toi.",
  Avancé: "De « réponds-moi » à « occupe-t’en ».",
  Référent: "Quand un collègue demande « tu ferais comment ? », c’est à toi qu’il le demande."
};
const stampName = "Premier compte rendu fiable";
let reportStampEarned = false;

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
const confidenceOptions = [
  ["sur", "Sûr"],
  ["plutot", "Plutôt"],
  ["pas_sur", "Pas sûr"]
];
let answers = {};
const selectedBlocks = new Set();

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
  note.append(element("span", "É", "note-monogram"), element("blockquote", message), element("figcaption", "Émile"));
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

function startScreen(step, title, subtitle, note) {
  missionNav.hidden = false;
  document.querySelector("#mission-progress").value = step + 1;
  steps.replaceChildren(...stepNames.map((name, index) => {
    const item = element("li", name);
    if (index === step) item.setAttribute("aria-current", "step");
    return item;
  }));
  const section = mountScreen(title, subtitle);
  if (note) section.firstChild.append(emileNote(note));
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
const dashboardViews = {
  a: "Le bureau d’Émile",
  b: "Le carnet de route",
  c: "Le panneau d’atelier"
};
const requestedView = new URLSearchParams(window.location.search).get("dash");
let dashboardView = Object.hasOwn(dashboardViews, requestedView) ? requestedView : "a";
const tips = [
  ["P3", "Nomme le destinataire et le format attendu dès la première phrase."],
  ["P2", "Essaie la même petite tâche dans deux outils avant de choisir."],
  ["P7", "Garde un exemple d’entrée et de sortie avec chaque outil que tu construis."]
];

function dashboardGreeting({next, toolbox, week}) {
  const greeting = element("div", "", "dashboard-greeting");
  const observations = [];
  if (week.thisWeek > 0) observations.push(`${week.thisWeek} ${week.thisWeek === 1 ? "session" : "sessions"} cette semaine.`);
  if (toolbox[0]) observations.push(`Tu peux ressortir « ${toolbox[0].title} » de ta boîte à outils.`);
  if (!next) observations.unshift(placement ? "Tu peux explorer les parcours depuis ton bureau." : "Tu as tout fait. Les prochaines missions sont en atelier.");
  if (next && observations.length === 0) observations.push(`On reprend avec « ${next.module} » ?`);
  const now = new Date();
  const salutation = now.getHours() >= 18 ? `Bonsoir, ${firstName}.` : `Bonjour, ${firstName} !`;
  if (next && observations.length === 1 && week.thisWeek > 0 && !toolbox[0]) observations.push("On garde le rythme ?");
  greeting.append(element("p", salutation, "handwritten"), emileNote(observations.slice(0, next ? 2 : 1).join(" ")));
  return greeting;
}

function dailyTip() {
  const today = new Date();
  const [trackId, advice] = tips[Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000) % tips.length];
  const track = engine.getProgramme().find(({id}) => id === trackId);
  const note = element("aside", "", "daily-tip");
  note.append(
    element("span", "É", "brand-mark"),
    element("h2", "Le conseil du jour d’Émile"),
    element("p", "Trente secondes, une habitude.", "subtitle"),
    element("p", advice),
    element("p", track.name, "meta")
  );
  note.firstChild.setAttribute("aria-hidden", "true");
  return note;
}

function weekStamps(week) {
  const stamps = element("ol", "", "week-stamps");
  stamps.setAttribute("role", "img");
  stamps.setAttribute("aria-label", `Objectif de la semaine : ${week.thisWeek} sessions sur ${week.weekGoal}`);
  for (let index = 0; index < week.weekGoal; index++) {
    const earned = index < week.thisWeek;
    const stamp = element("li", "", earned ? "week-stamp earned" : "week-stamp");
    if (earned) stamp.append(emblem("M7 17L13 23Q19 15 26 8"));
    else stamp.append(element("span", String(index + 1)));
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

function trackArtwork(track) {
  const art = element("span", "", "track-art");
  if (dashboardView !== "a") {
    const ring = emblem("M16 2.4C23.6 2.2 29.9 8.7 29.7 16.4C29.3 24.5 23.8 29.6 15.8 29.7C8 29.9 2.1 24.2 2.3 16C2.4 8.1 8.4 2.6 16 2.4Z");
    ring.classList.add("track-ring");
    const outline = ring.firstChild;
    const trace = outline.cloneNode();
    trace.classList.add("track-trace");
    trace.setAttribute("pathLength", "100");
    const fill = track.total ? 100 * track.done / track.total : 0;
    trace.style.setProperty("--fill", fill);
    if (fill > 0) ring.append(trace);
    art.append(ring);
  }
  art.append(emblem(trackEmblems[track.id]));
  return art;
}

function stampCollection(parcours) {
  const collection = element("section", "", "stamp-collection");
  const badges = element("ul", "", "achievement-stamps");
  for (const track of parcours) {
    const earned = track.id === "P4" ? reportStampEarned : track.done > 0;
    const badge = element("li", "", earned ? "achievement earned" : "achievement");
    const seal = element("span", "", "achievement-seal");
    seal.append(emblem(trackEmblems[track.id]));
    badge.append(seal, element("span", track.id === "P4" ? stampName : track.short), element("span", earned ? "Gagné" : "À gagner", "achievement-status"));
    badge.setAttribute("aria-label", `${track.id === "P4" ? stampName : track.name} · ${earned ? "Tampon gagné" : "Tampon à gagner"}`);
    badges.append(badge);
  }
  collection.append(element("h2", "Tes tampons de réussite"), element("p", "Huit parcours, huit tampons. Ils ne s’achètent pas.", "subtitle"));
  if (!badges.querySelector(".earned")) {
    collection.append(element("p", "Pas encore de tampon. Le premier tombe à ta première mission réussie."));
  }
  collection.append(badges);
  return collection;
}

function missionStamps(parcours) {
  const collection = element("section", "", "stamp-collection");
  const badges = element("ul", "", "achievement-stamps");
  for (const { trackId, module } of parcours.flatMap(track => track.modules
    .filter(module => module.standalone).map(module => ({ trackId: track.id, module })))) {
    const earned = module.status === "fait";
    const badge = element("li", "", earned ? "achievement earned" : "achievement");
    const seal = element("span", "", "achievement-seal");
    seal.append(emblem(trackEmblems[trackId]));
    badge.append(seal, missionControl(module, module.standalone.stamp),
      element("span", earned ? "Gagné" : "À gagner", "achievement-status"));
    badges.append(badge);
  }
  collection.append(element("h2", "Tes tampons de mission"), badges);
  return collection;
}

function missionControl(module, label, style) {
  if (!module.standalone) return button(label, () => startMission(module.missionId), style);
  const link = element("a", label, style);
  link.href = module.standalone.href;
  return link;
}

function dashboardSelector() {
  const nav = element("nav", "", "dashboard-selector");
  nav.setAttribute("aria-label", "Direction du tableau de bord");
  for (const [id, name] of Object.entries(dashboardViews)) {
    const control = button(name, () => {
      if (dashboardView === id) return;
      dashboardView = id;
      const url = new URL(window.location.href);
      url.searchParams.set("dash", id);
      // The in-page switch also works when file URL history is restricted.
      try { window.history.replaceState(null, "", url); } catch (error) {
        if (error.name !== "SecurityError") throw error;
      }
      showDashboard();
    }, "dashboard-choice");
    control.setAttribute("aria-pressed", String(dashboardView === id));
    nav.append(control);
  }
  return nav;
}

function startMission(id) {
  missionId = id;
  mission = engine.getMission(id);
  answers = {};
  selectedBlocks.clear();
  showIntro();
}

function showDashboard(moveFocus = true) {
  missionNav.hidden = true;
  const data = engine.getDashboard();
  const {next, parcours, totals, toolbox, week} = data;
  const level = data.level === "Usage" ? "Pratique" : data.level;
  const levels = data.levels.map(name => name === "Usage" ? "Pratique" : name);
  const section = mountScreen("Tableau de bord", "", moveFocus);
  section.className = `dashboard dash-${dashboardView}`;
  brandLine.hidden = false;

  const resume = element("section", "", "resume");
  const resumeCopy = element("div", "", "resume-copy");
  resumeCopy.append(element("h2", "Reprendre"), element("p", "Là où tu t’étais arrêté.", "subtitle"));
  if (next) {
    if (!totals.done) resumeCopy.append(element("p", "Ta première mission t’attend. 5 minutes, un vrai cas de bureau, un outil à emporter."));
    resumeCopy.append(
      element("h3", next.title),
      element("p", next.promise, "resume-promise"),
      element("p", `${next.module} · ${next.durationMin} min`, "meta"),
      missionControl(next, "Lancer la mission", "primary")
    );
  } else {
    resumeCopy.append(element("h3", "Tu es à jour."), element("p", placement
      ? "Les prochaines missions sont en préparation. En attendant, ressors un outil de ta boîte."
      : "Les prochaines missions sont en atelier. En attendant, ressors un outil de ta boîte."));
  }
  const greeting = dashboardGreeting(data);
  if (dashboardView === "a") {
    const desk = document.querySelector("#desk-scene").content.cloneNode(true);
    const deskHeader = element("div", "", "desk-header");
    deskHeader.append(greeting, desk);
    section.append(deskHeader);
  }
  resume.append(resumeCopy, dashboardView === "a" ? dailyTip() : greeting);

  const overview = element("div", "", "overview");
  const levelPanel = documentPanel("Ton niveau");
  const ladder = element("ol", "", "level-ladder");
  for (const name of levels) {
    const rung = element("li", name);
    if (name === level) rung.setAttribute("aria-current", "true");
    ladder.append(rung);
  }
  levelPanel.append(element("p", level, "level-badge"), element("p", levelSubtitles[level], "subtitle"), ladder);

  const weekPanel = documentPanel("Ta semaine");
  weekPanel.append(
    element("p", "Trois sessions courtes valent mieux qu’un marathon.", "subtitle"),
    element("p", `${week.thisWeek} / ${week.weekGoal} sessions`, "stat-value"),
    dashboardView === "a" ? weekStamps(week) : meter(week.thisWeek, week.weekGoal, `Objectif de la semaine : ${week.thisWeek} sessions sur ${week.weekGoal}`),
    element("p", weekMessage(week), "muted")
  );
  overview.append(levelPanel, weekPanel);

  const tracks = element("section", "", "dashboard-section");
  const tracksHeading = element("div", "", "section-heading");
  tracksHeading.append(sectionTitle("Tes parcours", "Commence où ça t’aide, pas où ça commence."), element("p", `${totals.done} / ${totals.total} modules terminés`, "meta"));
  const grid = element(dashboardView === "b" ? "ol" : "ul", "", "track-grid");
  for (const track of parcours) {
    const item = element("li", "", "track");
    const open = button(track.name, () => showTrack(track), "track-open");
    item.append(trackArtwork(track), open, element("p", trackSubtitles[track.id], "subtitle"));
    if (dashboardView === "a") {
      item.append(meter(track.done, track.total, `Avancement · ${track.name}`));
    }
    const counts = element("p", "", "track-counts");
    counts.append(element("span", `${track.done} / ${track.total} faits`), element("span", `${track.beta} en bêta`));
    item.append(counts);
    grid.append(item);
  }
  tracks.append(tracksHeading);
  if (!totals.done) tracks.append(element("p", "0 module terminé. Le meilleur moment pour commencer, c’est maintenant."));
  tracks.append(grid);

  const tools = element("section", "", "dashboard-section toolbox");
  const toolsHeading = element("div", "", "section-heading");
  const toolGrid = element("div", "", "tool-grid");
  const missionTools = parcours.flatMap(track => track.modules)
    .filter(module => module.standalone && module.status === "fait");
  const toolCount = totals.tools + missionTools.length;
  toolsHeading.append(sectionTitle("Boîte à outils", "Tes consignes testées, à portée de main."), element("p", `${toolCount} ${toolCount === 1 ? "outil emporté" : "outils emportés"}`, "meta"));
  for (const tool of toolbox) toolGrid.append(toolCard(tool, {compact: true}));
  for (const module of missionTools) {
    const card = element("article", "", "panel");
    const link = element("a", module.tool);
    link.href = module.standalone.href + "#outil";
    card.append(link);
    toolGrid.append(card);
  }
  tools.append(toolsHeading, toolGrid);
  if (toolCount === 0) toolGrid.append(element("p", "Ta boîte est encore vide. Chaque mission y range un outil : la première commence à la remplir."));
  section.append(resume, overview);
  if (dashboardView === "b") tracks.append(dailyTip());
  if (dashboardView === "c") section.append(stampCollection(parcours), dailyTip());
  else if (reportStampEarned) {
    const badge = documentPanel("Tampon gagné");
    badge.classList.add("mission-stamp", "earned");
    badge.append(element("p", stampName));
    section.append(badge);
  }
  section.append(missionStamps(parcours), tracks, tools);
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
    element("p", `${track.done} / ${track.total} modules terminés · ${track.beta} en bêta`, "meta"));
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
    if (module.status === "disponible" || module.standalone) {
      item.append(missionControl(module, module.status === "fait" ? "Rejouer" : "Commencer", "primary"));
    } else if (module.status === "valide" && module.missionId) {
      item.append(button("Voir la mission", () => startMission(module.missionId), "secondary"));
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

function showIntro() {
  const section = startScreen(0, mission.title, "Le compte rendu part dans 10 minutes. L’IA l’a écrit. Toi, tu le signes.", mission.preview.note);
  section.className = "cover";
  const intro = section.firstChild;
  intro.prepend(element("p", `${mission.domainName} · ${mission.durationMin} min`, "meta"));
  const note = intro.querySelector(".emile-note");
  intro.append(element("p", mission.promise, "description"), element("p", mission.forWho, "audience"));

  const deliverables = documentPanel("Ce que tu emportes");
  const items = element("ul", "", "deliverables");
  items.append(...mission.deliverables.map(text => element("li", text)));
  deliverables.append(items);
  intro.append(deliverables);

  const preview = documentPanel("Avant / Après");
  preview.classList.add("cover-preview");
  for (const [label, text, style] of [
    ["Avant", mission.preview.before, "preview-before"],
    ["Après", mission.preview.after, "preview-after"]
  ]) {
    const sample = element("div", "", style);
    sample.append(element("h3", label), element("blockquote", text));
    preview.append(sample);
  }
  const margin = element("aside", "", "cover-margin");
  margin.append(preview, note);

  const launch = element("div", "", "cover-launch");
  launch.append(element("p", mission.stake), button("Commencer", () => showVerification()));
  section.append(margin, launch);
}

function sectionTitle(title, subtitle) {
  const heading = element("div");
  heading.append(element("h2", title), element("p", subtitle, "subtitle"));
  return heading;
}

function documentPanel(title) {
  const panel = element("section", "", "panel");
  panel.append(element("h2", title));
  return panel;
}

function choices(legend, name, options) {
  const group = element("fieldset", "", "choices");
  group.append(legend);
  for (const [value, label] of options) {
    const option = element("label", "", "choice");
    const input = element("input");
    input.type = "radio";
    input.name = name;
    input.value = value;
    input.required = true;
    option.append(input, element("span", label));
    group.append(option);
  }
  return group;
}

function noteReference(noteId) {
  return `N${mission.notes.findIndex(note => note.id === noteId) + 1}`;
}

function notesPanel() {
  const panel = documentPanel(mission.notesTitle);
  panel.classList.add("source-panel");
  const list = element("ul", "", "notes");
  for (const note of mission.notes) {
    const row = element("li");
    row.dataset.note = note.id;
    row.append(element("span", noteReference(note.id), "reference"), element("span", note.text));
    list.append(row);
  }
  panel.append(list);
  return panel;
}

function showVerification(finishReplay) {
  const section = startScreen(1, "Vérifie le compte rendu", "Une phrase à la fois. Tes notes font foi.",
    "Pour chaque phrase, cherche la ligne de tes notes qui tranche. Pas de ligne ? C’est déjà une réponse.");
  section.classList.add("verification");
  const layout = element("div", "", "columns");
  const report = documentPanel(mission.aiTitle);
  const counter = element("p", "", "meta");
  counter.setAttribute("role", "status");

  const mobile = window.matchMedia("(max-width: 740px)");
  let active = 0;
  const notes = notesPanel();
  const drawer = element("dialog", "", "notes-drawer");
  const drawerNotes = notesPanel();
  const drawerTitle = drawerNotes.querySelector("h2");
  drawerTitle.id = "drawer-title";
  drawer.setAttribute("aria-labelledby", drawerTitle.id);
  drawerNotes.prepend(button("Fermer les notes", () => drawer.close(), "secondary"));
  drawer.append(drawerNotes);
  const openNotes = button("Consulter les notes", () => drawer.showModal(), "secondary mobile-only");

  const documentText = element("p", "", "report-text");
  const picker = element("span", "", "picker");
  picker.id = "classification-picker";
  picker.setAttribute("role", "group");
  picker.setAttribute("aria-label", "Classer la phrase");
  const form = element("form", "", "panel confidence");
  const question = element("legend", "Tu es sûr ?", "question");
  question.tabIndex = -1;
  const submit = element("button", "Voir le débrief", "primary");
  submit.type = "submit";
  form.append(choices(question, "confidence", confidenceOptions), submit);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const confidence = new FormData(form).get("confidence");
    mobile.removeEventListener("change", syncLayout);
    showCorrection(engine.checkClaims(missionId, answers, confidence), finishReplay);
  });

  const controls = Object.entries(mission.labels).map(([value, label]) => {
    const control = button(label, () => classify(value), "segment");
    control.dataset.value = value;
    picker.append(control);
    return control;
  });

  const sentences = mission.claims.map(({id, text}, index) => {
    const wrapper = element("span", "", "sentence");
    const trigger = element("span", text, "sentence-trigger");
    trigger.setAttribute("role", "button");
    trigger.tabIndex = 0;
    trigger.addEventListener("click", () => {
      if (mobile.matches) {
        controls[0].focus();
        return;
      }
      if (active === index && picker.classList.contains("expanded")) {
        picker.classList.remove("expanded");
        trigger.setAttribute("aria-expanded", "false");
        return;
      }
      showSentence(index, true);
      controls.find(control => control.dataset.value === answers[id])?.focus();
      if (!answers[id]) controls[0].focus();
    });
    trigger.addEventListener("keydown", event => {
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        if (!event.repeat) trigger.click();
      }
    });
    trigger.setAttribute("aria-controls", picker.id);
    wrapper.append(trigger);
    documentText.append(wrapper, " ");
    return {wrapper, trigger, id, text};
  });

  picker.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      picker.classList.remove("expanded");
      sentences[active].trigger.setAttribute("aria-expanded", String(mobile.matches));
      sentences[active].trigger.focus();
    }
  });

  const position = element("span", "", "meta");
  const previous = button("Précédente", () => move(-1), "secondary");
  const next = button("Suivante", () => move(1), "secondary");
  const navigation = element("div", "", "sentence-navigation mobile-only");
  navigation.append(previous, position, next);

  function showSentence(index, expanded = false) {
    active = index;
    const {wrapper, id, text} = sentences[active];
    for (const [i, sentence] of sentences.entries()) {
      const current = i === active;
      sentence.wrapper.classList.toggle("active", current);
      sentence.trigger.setAttribute("aria-expanded", String(current && (expanded || mobile.matches)));
    }
    picker.classList.toggle("expanded", expanded);
    picker.setAttribute("aria-label", `Classer la phrase ${active + 1} · ${text}`);
    wrapper.append(picker);
    for (const control of controls) {
      control.setAttribute("aria-pressed", String(answers[id] === control.dataset.value));
    }
    position.textContent = `${active + 1} / ${sentences.length}`;
    previous.disabled = active === 0;
    next.disabled = active === sentences.length - 1;
  }

  function move(offset) {
    showSentence(active + offset);
    sentences[active].trigger.focus();
  }

  function updateCount() {
    const count = Object.keys(answers).length;
    counter.textContent = `${count} / ${sentences.length} classées`;
    form.hidden = count < sentences.length;
  }

  function classify(value) {
    const {id, trigger, text} = sentences[active];
    const completing = form.hidden;
    answers[id] = value;
    trigger.dataset.answer = value;
    trigger.setAttribute("aria-label", `${text} · ${mission.labels[value]}`);
    trigger.classList.remove("classified");
    requestAnimationFrame(() => trigger.classList.add("classified"));
    updateCount();
    if (mobile.matches && completing && !form.hidden) {
      showSentence(active);
      question.focus();
      return;
    }
    if (mobile.matches && completing) {
      const nextUnclassified = sentences.findIndex((sentence, index) => index > active && !answers[sentence.id]);
      const firstUnclassified = sentences.findIndex(sentence => !answers[sentence.id]);
      showSentence(nextUnclassified < 0 ? firstUnclassified : nextUnclassified);
      sentences[active].trigger.focus();
      return;
    }
    showSentence(active);
    trigger.focus();
  }

  function syncLayout() {
    if (!mobile.matches && drawer.open) drawer.close();
    showSentence(active, picker.classList.contains("expanded"));
  }
  mobile.addEventListener("change", syncLayout);

  report.append(counter, openNotes, documentText, navigation);
  layout.append(report, notes);
  section.append(layout, form, drawer);
  showSentence(0);
  updateCount();
}

const calibration = {
  trop_sur: "Tu étais sûr, et plusieurs phrases t’ont échappé. La prochaine fois, relie chaque choix à une ligne de tes notes.",
  trop_prudent: "Tu doutais, et pourtant tes indices étaient bons. Appuie-toi sur eux lors de ta prochaine relecture."
};

function reportScore({score, total}) {
  const ratio = `${score} / ${total}`;
  if (score === total) return [`${ratio}. Rien ne t’a échappé.`, "Pas même le séminaire à Lisbonne. Ce compte rendu, tu peux le signer."];
  if (score === total - 1) return [`${ratio}. À une phrase du sans-faute.`, "Une seule t’a échappé. Regarde laquelle dans le débrief."];
  if (score >= 4) return [`${ratio}. Bon œil.`, "Tu as vu l’essentiel. Reviens sur les phrases signalées et cherche la ligne qui permet de trancher."];
  return [`${ratio}. L’IA a été convaincante.`, "Elle écrit avec aplomb, c’est tout le piège. Regarde les phrases signalées, puis rejoue."];
}

function showCorrection(correction, finishReplay) {
  const section = startScreen(1, "Le débrief", "Ce qui tenait, ce qui était inventé, et comment le voir venir.",
    calibration[correction.calibration] ?? "Sélectionne une phrase pour retrouver la ligne de tes notes qui tranche.");
  const [scoreTitle, scoreNote] = reportScore(correction);
  const score = documentPanel(scoreTitle);
  score.append(emileNote(scoreNote));
  const traps = correction.per.filter(item => item.expected !== "confirme");
  const seen = traps.filter(item => item.correct).length;
  const missed = traps.length - seen;
  section.append(score, element("p", missed
    ? `${traps.length} inventions cachées : ${seen} démasquée${seen !== 1 ? "s" : ""}, ${missed} passée${missed > 1 ? "s" : ""} entre les mailles.`
    : `${traps.length} inventions cachées, toutes démasquées.`, "result-title"));

  const layout = element("div", "", "columns");
  const report = element("div", "", "result-groups");
  const notes = notesPanel();
  const noteRows = [...notes.querySelectorAll("[data-note]")];
  let selected = null;
  let highlighted = null;
  function highlight(summary) {
    highlighted?.closest("li").classList.remove("linked");
    summary?.closest("li").classList.add("linked");
    highlighted = summary;
    for (const row of noteRows) row.classList.toggle("cited", row.dataset.note === summary?.dataset.note);
  }

  const groups = [
    ["contredit", "Les affirmations qui contredisent les notes"],
    ["absent", "Les affirmations absentes des notes"],
    ["confirme", "Les phrases confirmées par les notes"]
  ];
  for (const [expected, title] of groups) {
    const panel = documentPanel(title);
    const list = element("ul", "", "corrections");
    for (const result of correction.per.filter(item => item.expected === expected)) {
      const claim = mission.claims.find(item => item.id === result.id);
      const row = element("li");
      const collapsible = expected === "confirme" && result.correct;
      const details = element(collapsible ? "details" : "div");
      const summary = collapsible
        ? element("summary", claim.text)
        : button(claim.text, null, "correction-trigger");
      const verdict = result.correct
        ? (expected === "confirme" ? "Bien classée" : "Repéré")
        : (result.given === "confirme" ? "Passé inaperçu" : "À revoir");
      summary.append(element("span", verdict, result.correct ? "verdict" : "verdict review"));
      details.append(summary, element("p", mission.labels[expected], "expected"));
      if (!result.correct) details.append(element("p", `Ton choix · ${mission.labels[result.given]}`, "given"));
      const evidenceId = result.evidence?.id;
      if (result.evidence) {
        summary.dataset.note = evidenceId;
        const proof = element("blockquote", "", "proof");
        proof.append(element("span", noteReference(evidenceId), "reference"), result.evidence.text);
        details.append(proof);
      }
      details.append(element("p", result.why));
      summary.addEventListener("pointerenter", event => {
        if (event.pointerType !== "touch") highlight(summary);
      });
      summary.addEventListener("pointerleave", () => highlight(document.activeElement === summary ? summary : selected));
      summary.addEventListener("focus", () => highlight(summary));
      summary.addEventListener("blur", () => highlight(selected));
      summary.addEventListener("click", () => {
        selected = summary;
        highlight(selected);
      });
      row.append(details);
      list.append(row);
    }
    panel.append(list);
    report.append(panel);
  }
  layout.append(report, notes);
  section.append(layout, finishReplay
    ? button("Voir le résultat", () => finishReplay(correction))
    : button("Réparer la demande", () => showRepair(correction)));
}

function showRepair(correction) {
  const section = startScreen(2, "Répare la demande", "L’IA n’a pas déraillé toute seule : la consigne lui laissait le champ libre.",
    "Coche des blocs, relance, regarde ce qui change. Tu as droit à l’erreur, c’est fait pour.");
  const layout = element("div", "", "columns");
  const editor = documentPanel("Ta demande");
  const result = documentPanel("Nouveau compte rendu");
  result.hidden = true;
  const original = element("blockquote", mission.originalPrompt, "original");
  const group = element("fieldset", "", "blocks");
  const count = element("p", "", "meta");
  count.id = "block-count";
  count.setAttribute("role", "status");
  group.setAttribute("aria-describedby", count.id);
  group.append(element("legend", `Choisis jusqu’à ${mission.maxBlocks} blocs.`), count);

  const controls = mission.blocks.map(block => {
    const label = element("label", "", "choice block");
    const input = element("input");
    input.type = "checkbox";
    input.checked = selectedBlocks.has(block.id);
    input.addEventListener("change", () => {
      if (input.checked) selectedBlocks.add(block.id);
      else selectedBlocks.delete(block.id);
      updateLimit();
      result.hidden = true;
    });
    label.append(input, element("span", block.text));
    group.append(label);
    return input;
  });

  function updateLimit() {
    const atLimit = selectedBlocks.size >= mission.maxBlocks;
    count.textContent = `${selectedBlocks.size} / ${mission.maxBlocks} blocs choisis`;
    for (const input of controls) input.disabled = atLimit && !input.checked;
  }

  let previousOutput;
  const launch = button("Relancer l’IA", () => {
    const blockIds = [...selectedBlocks];
    previousOutput ??= engine.composeOutput(missionId, []);
    const output = engine.composeOutput(missionId, blockIds);
    renderOutput(result, output, previousOutput, blockIds, group, correction);
    previousOutput = output;
  });
  updateLimit();
  editor.append(original, group, launch);
  layout.append(editor, result);
  section.append(layout);
}

function renderOutput(panel, output, previous, blockIds, group, correction) {
  const heading = element("h2", "Nouveau compte rendu");
  heading.tabIndex = -1;
  const summary = output.success
    ? "Zéro invention. Ce compte rendu peut partir."
    : `Encore ${output.invented} invention${output.invented === 1 ? "" : "s"}. Ajuste les blocs et relance l’IA.`;
  const report = element("div", "", "output");
  const currentTexts = new Set(output.lines.map(line => line.text));
  const previousTexts = new Set(previous.lines.map(line => line.text));
  const removed = previous.lines.filter(line => line.status === "invented" && !currentTexts.has(line.text));
  for (const line of removed) {
    const row = element("p", "", "removed changed");
    row.append(element("strong", "Invention retirée", "change-label"), element("del", line.text));
    report.append(row);
  }
  for (const line of output.lines) {
    const row = element(line.status === "heading" ? "h3" : "p", line.text);
    if (line.status === "invented") {
      row.className = "invented";
      row.prepend(element("strong", "Inventé"));
    }
    if (!previousTexts.has(line.text)) {
      row.classList.add("added", "changed");
      row.prepend(element("strong", "Nouveau", "change-label"));
    }
    report.append(row);
  }
  panel.replaceChildren(heading, element("p", summary, output.success ? "verdict" : "verdict review"), report);
  if (output.feedback.length) {
    const feedback = element("ul", "", "feedback");
    feedback.append(...output.feedback.map(message => element("li", message)));
    panel.append(element("h3", "L’effet de tes consignes"), feedback);
  }
  const actions = element("div", "", "actions");
  actions.append(
    button("Ajuster les blocs", () => group.querySelector("input:enabled").focus(), "secondary"),
    button("Ranger dans ma boîte", () => showTool(blockIds, correction))
  );
  panel.append(actions);
  panel.hidden = false;
  heading.focus();
}

function showTool(blockIds, correction) {
  const tool = engine.buildTool(missionId, blockIds);
  const section = startScreen(3, "Range ta consigne", "Testée, réglée, prête à resservir.",
    "Garde-la sous la main. À ta prochaine réunion, tu n’auras qu’à changer les notes.");
  section.append(toolCard(tool, {
    actionLabel: "Essayer pour de vrai",
    action: () => showTry(correction, tool)
  }));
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

function toolCard(tool, {actionLabel, action, compact = false} = {}) {
  const card = documentPanel(tool.title);
  card.classList.add("tool-card", compact ? "dashboard-tool" : "narrow");
  if (tool.from) card.append(element("p", tool.from, "muted"));
  const {field, status, copy} = copyField(tool.title, tool.text, compact ? 4 : tool.text.split("\n").length + 1);
  const actions = element("div", "", "actions");
  actions.append(button("Copier", () => copy(), "secondary"));
  if (action) actions.append(button(actionLabel, action));
  card.append(field, actions, status);
  return card;
}

function toolLink(name, href) {
  const link = element("a", name, "secondary external-link");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function showTry(correction, tool) {
  const section = startScreen(4, "Refais-le dans ton outil", "Même geste, ton outil, tes vraies notes.",
    "Colle, lance, puis reviens avec le résultat sous les yeux. On vérifie ensemble.");
  const panel = documentPanel("Consigne à essayer");
  const {field, status, copy} = copyField("Consigne à essayer", mission.tryPrompt, 12);
  const links = element("div", "", "actions");
  const fallback = element("div", "", "actions");
  const copyAction = element("div", "", "actions");
  copyAction.append(button("Copier la consigne", () => copy(), "secondary"));
  for (const {name, href, prefill} of engine.getTryLinks(mission.tryPrompt)) {
    if (prefill) {
      links.append(toolLink(name, href));
      continue;
    }
    links.append(button(name, async () => {
      fallback.replaceChildren();
      const copied = await copy(`Copié. Colle-la dans ${name}.`);
      if (copied) {
        const tab = window.open("", "_blank");
        if (tab) {
          tab.opener = null;
          tab.location.replace(href);
          return;
        }
      }
      const message = copied ? `Ouvrir ${name}` : `Ouvrir ${name} après la copie manuelle`;
      fallback.append(toolLink(message, href));
    }, "secondary"));
  }
  panel.append(field, copyAction, element("h3", "Choisis ton outil", "try-tools"), links, status, fallback);

  const checklist = documentPanel("Au retour, trois questions");
  const list = element("ul", "", "try-checklist");
  for (const question of mission.tryCheck) {
    const row = element("li");
    const label = element("label", "", "choice");
    const input = element("input");
    input.type = "checkbox";
    label.append(input, element("span", question));
    row.append(label);
    list.append(row);
  }
  checklist.append(list, button("Terminer la mission", () => showFinish(engine.finishMission(missionId), correction, tool)));
  section.append(panel, checklist);
}

function showFinish(result, correction, tool) {
  const section = startScreen(5, "Mission bouclée", "Une idée retenue, un outil emporté.");
  const earned = correction.score >= 6;
  reportStampEarned ||= earned;
  const stamp = documentPanel(stampName);
  stamp.classList.add("mission-stamp", earned ? "earned" : "retry");
  const seal = element("span", "", "achievement-seal");
  seal.append(emblem(trackEmblems.P4));
  stamp.prepend(seal);
  const [scoreTitle, scoreNote] = reportScore(correction);
  stamp.append(
    element("p", earned ? "Tampon gagné" : "Tampon raté de peu", "stamp-status"),
    element("p", earned ? "Il rejoint ta collection, sur ton bureau." : correction.score === 5
      ? "À une phrase du tampon. Tu sais maintenant où regarder."
      : "Le tampon t’attend. Les pièges, tu les connais.", "subtitle")
  );
  stamp.append(emileNote(earned
    ? "Le réflexe est pris : la source d’abord, l’IA ensuite."
    : "Rejoue la vérification seule : tu gardes ta consigne et ta progression."));
  if (!earned) stamp.append(button("Rejouer", () => {
    answers = {};
    showVerification(replayed => showFinish(result, replayed, tool));
  }));
  const recap = documentPanel("Ton tableau de chasse");
  recap.append(element("h3", scoreTitle), emileNote(scoreNote));
  const panel = documentPanel("Ta progression");
  panel.append(element("p", `${result.domainName} · ${({ "En cours": "Entamé", "En pratique": "Rodé" })[result.level] ?? result.level}`, "callout"));
  const progress = element("ul", "", "progress");
  for (const domain of result.progress) {
    const card = element("li", "", domain.name === result.domainName ? "earned" : "");
    card.append(element("strong", domain.name), element("span", domain.level));
    progress.append(card);
  }
  panel.append(progress);
  const spotted = correction.per.filter(item => item.correct && item.expected !== "confirme");
  if (spotted.length) {
    const list = element("ul", "", "recap-list");
    for (const item of spotted) {
      list.append(element("li", mission.claims.find(claim => claim.id === item.id).text));
    }
    recap.append(list);
  } else {
    recap.append(element("p", "Les affirmations contredites ou absentes des notes restaient à repérer."));
  }
  section.append(stamp, recap, toolCard(tool), panel, button("Retour au bureau", () => showDashboard()));
}

if (placement) engine.loadPlacement(placement);
else engine.loadDemoProfile();

const entry = new URLSearchParams(window.location.search);
const track = engine.getDashboard().parcours.find(item => item.id === entry.get("parcours"));
const firstMission = entry.get("mission");
if (placement && firstMission && engine.getMission(firstMission)?.id === firstMission) startMission(firstMission);
else if (placement && track) showTrack(track, entry.get("proposition"));
else showDashboard(false);
