"use strict";

const engine = window.KenloEngine;
let missionId;
let mission;
const brandLine = document.querySelector("#brand-line");
const screen = document.querySelector("#screen");
let closeMission;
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
const confidenceOptions = [
  ["sur", "Sûr"],
  ["plutot", "Plutôt"],
  ["pas_sur", "Pas sûr"]
];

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
  showReportMission();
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

function showReportMission() {
  closeMission?.();
  brandLine.hidden = true;
  if (missionQuit) missionQuit.hidden = false;
  const answers = {};
  const blocks = [];
  let correction;
  let output;
  const takeaway = "Une consigne de compte rendu fiable à réutiliser.";
  const escape = text => element("span", text).innerHTML;
  const fold = (label, content) => `<details><summary>${label}</summary>${content}</details>`;
  const copy = (label, text, id) => fold(label,
    `<pre id="${id}">${escape(text)}</pre>
    <button type="button" class="secondary" data-copy="${id}">Copier le texte</button> <span role="status"></span>`);
  const notes = fold("Consulter les notes", `<p>${escape(mission.notesTitle)}</p><ul>
    ${mission.notes.map(note => `<li>${escape(note.text)}</li>`).join("")}</ul>`);
  const labels = Object.entries(mission.labels);
  const pages = [
    ...EmileScreens.opening(mission.moduleId, mission.title, takeaway),
    ...mission.claims.map((claim, index) => ({
      title: `Vérifie la phrase ${index + 1}`,
      text: "Classe cette phrase à partir de tes notes.",
      html: `<blockquote>${escape(claim.text)}</blockquote>${notes}`,
      options: labels.map(([, label]) => label),
      complete: choice => { answers[claim.id] = labels[choice][0]; }
    })),
    {
      title: "Tu es sûr de ton classement ?",
      options: confidenceOptions.map(([, label]) => label),
      complete: choice => { correction = engine.checkClaims(missionId, answers, confidenceOptions[choice][0]); }
    },
    ...mission.blocks.map((block, index) => () => ({
      title: `Répare la demande · ${index + 1} / ${mission.blocks.length}`,
      text: `Ajoutes-tu ce bloc ? ${blocks.length} / ${mission.maxBlocks} choisis.`,
      html: `<blockquote>${escape(block.text)}</blockquote>` +
        (index === 0 ? fold("Consigne initiale", `<p>${escape(mission.originalPrompt)}</p>`) : ""),
      options: [{label: "Ajouter", disabled: blocks.length >= mission.maxBlocks}, "Passer"],
      complete: choice => { if (choice === 0) blocks.push(block.id); }
    })),
    {
      title: "Relance l’IA",
      text: "L’IA reprend les mêmes notes avec ta nouvelle consigne.",
      next: "Relancer",
      complete: () => { output = engine.composeOutput(missionId, blocks); }
    },
    () => ({
      title: "Le nouveau compte rendu",
      text: output.success ? "Zéro invention. Ce compte rendu peut partir." :
        `Encore ${output.invented} invention${output.invented === 1 ? "" : "s"} dans le compte rendu.`,
      html: fold("Lire le compte rendu", output.lines.map(line =>
        line.status === "heading" ? `<h2>${escape(line.text)}</h2>` :
          `<p>${line.status === "invented" ? "<strong>Inventé · </strong>" : ""}${escape(line.text)}</p>`).join(""))
    })
  ];

  closeMission = EmileScreens.mount(screen, pages, () => {
    engine.finishMission(missionId);
    const module = engine.getDashboard().parcours.flatMap(track => track.modules)
      .find(item => item.id === mission.moduleId);
    const earned = correction.score >= correction.total - 1 && output.success;
    const tool = engine.buildTool(missionId, blocks);
    const errors = correction.per.filter(item => !item.correct)
      .sort((a, b) => Number(a.expected === "confirme") - Number(b.expected === "confirme"))
      .map(item => {
        const index = mission.claims.findIndex(claim => claim.id === item.id);
        return {
          title: `Phrase ${index + 1} · ${mission.labels[item.expected]}`,
          text: item.why,
          html: fold("Voir la phrase et la preuve", `<p>${escape(mission.claims[index].text)}</p>
            <p>Ton choix · ${mission.labels[item.given]}</p>
            ${item.evidence ? `<blockquote>${escape(item.evidence.text)}</blockquote>` : ""}`)
        };
      });
    if (!output.success) errors.unshift({
      title: "La consigne laisse des inventions",
      text: output.feedback[0],
      html: output.feedback.length > 1 ?
        fold("Voir l’effet des blocs", output.feedback.slice(1).map(message => `<p>${escape(message)}</p>`).join("")) : ""
    });
    const calibration = {
      trop_sur: "Relie chaque choix à une ligne des notes.",
      trop_prudent: "Tes indices étaient bons. Tu peux t’appuyer dessus."
    };
    return EmileScreens.debrief({
      score: correction.score, total: correction.total, stamp: module.stamp, earned, errors,
      summary: calibration[correction.calibration],
      tool: {text: takeaway, html: copy(tool.title, tool.text, "consigne-cr")},
      attempt: {
        text: "Lance la consigne avec les notes fictives, puis vérifie le résultat.",
        html: copy("Consigne à essayer", mission.tryPrompt, "essai-cr") +
          fold("Ouvrir un assistant", engine.getTryLinks(mission.tryPrompt).map(({name, href, prefill}) =>
            `<p><a href="${escape(href).replace(/"/g, "&quot;")}" target="_blank" rel="noopener noreferrer">${name}</a>${prefill ? "" : " · Copie la consigne avant d’ouvrir."}</p>`).join("")) +
          fold("Vérifier le résultat", `<ul>${mission.tryCheck.map(question => `<li>${escape(question)}</li>`).join("")}</ul>`)
      },
      restart: showReportMission,
      exit: '<button class="secondary" type="button" data-return-dashboard>Retour au bureau</button>'
    });
  });
}

screen.addEventListener("click", event => {
  if (event.target.closest("[data-return-dashboard]")) showDashboard();
});

if (placement) engine.loadPlacement(placement);
else engine.loadDemoProfile();

const entry = new URLSearchParams(window.location.search);
const track = engine.getDashboard().parcours.find(item => item.id === entry.get("parcours"));
const firstMission = entry.get("mission");
if (placement && firstMission && engine.getMission(firstMission)?.id === firstMission) startMission(firstMission);
else if (placement && track) showTrack(track, entry.get("proposition"));
else showDashboard(false);
