"use strict";

const engine = window.KenloEngine;
let missionId;
let mission;
const brandLine = document.querySelector("#brand-line");
const screen = document.querySelector("#screen");
const steps = document.querySelector("#steps");
const missionNav = document.querySelector("#mission-nav");
const stepNames = ["Enjeu", "Vérifier", "Corriger", "Emporter", "Essayer", "Fin"];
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

function mountScreen(title, description, moveFocus = true) {
  brandLine.hidden = true;
  const section = element("section");
  const heading = element("h1", title);
  heading.tabIndex = -1;
  const intro = element("div", "", "intro");
  intro.append(heading);
  if (description) intro.append(element("p", description, "description"));
  section.append(intro);
  screen.replaceChildren(section);
  if (moveFocus) heading.focus();
  return section;
}

function startScreen(step, title, note) {
  missionNav.hidden = false;
  document.querySelector("#mission-progress").value = step + 1;
  steps.replaceChildren(...stepNames.map((name, index) => {
    const item = element("li", name);
    if (index === step) item.setAttribute("aria-current", "step");
    return item;
  }));
  const section = mountScreen(title);
  section.firstChild.append(emileNote(note));
  return section;
}

function meter(value, max, label) {
  const progress = element("progress", "", "dashboard-meter");
  progress.max = max;
  progress.value = value;
  progress.setAttribute("aria-label", label);
  return progress;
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
  const {next, parcours, totals, level, levels, toolbox, week} = engine.getDashboard();
  const section = mountScreen("Tableau de bord", "", moveFocus);
  section.className = "dashboard";
  brandLine.hidden = false;

  const resume = element("section", "", "resume");
  const resumeCopy = element("div", "", "resume-copy");
  if (next) {
    resumeCopy.append(
      element("p", "Reprendre", "tab meta"),
      element("h2", next.title),
      element("p", next.promise, "resume-promise"),
      element("p", `${next.module} · ${next.durationMin} min`, "meta"),
      button("Commencer", () => startMission(next.missionId))
    );
  } else {
    resumeCopy.append(element("h2", "Tu es à jour"), element("p", "Tu as terminé les missions disponibles."));
  }
  resume.append(resumeCopy, emileNote(next
    ? "Content de te revoir. On reprend ton compte rendu ?"
    : "Tu as terminé les missions disponibles. Ta boîte à outils est là quand tu en as besoin."));

  const overview = element("div", "", "overview");
  const levelPanel = documentPanel("Ton niveau");
  const ladder = element("ol", "", "level-ladder");
  for (const name of levels) {
    const rung = element("li", name);
    if (name === level) rung.setAttribute("aria-current", "true");
    ladder.append(rung);
  }
  levelPanel.append(element("p", level, "stat-value"), ladder);

  const weekPanel = documentPanel("Ta semaine");
  weekPanel.append(
    element("p", `${week.thisWeek} / ${week.weekGoal} sessions`, "stat-value"),
    meter(week.thisWeek, week.weekGoal, "Objectif hebdomadaire"),
    element("p", `Objectif de ${week.weekGoal} sessions cette semaine`, "muted")
  );
  overview.append(levelPanel, weekPanel);

  const tracks = element("section", "", "dashboard-section");
  const tracksHeading = element("div", "", "section-heading");
  tracksHeading.append(element("h2", "Tes parcours"), element("p", `${totals.done} / ${totals.total} modules terminés`, "meta"));
  const grid = element("ul", "", "track-grid");
  for (const track of parcours) {
    const item = element("li", "", "track");
    const open = button(track.name, () => showTrack(track), "track-open");
    item.append(emblem(trackEmblems[track.id]), open, meter(track.done, track.total, `Avancement · ${track.name}`));
    const counts = element("p", "", "track-counts");
    counts.append(element("span", `${track.done} / ${track.total} faits`), element("span", `${track.beta} en bêta`));
    item.append(counts);
    grid.append(item);
  }
  tracks.append(tracksHeading, grid);

  const tools = element("section", "", "dashboard-section toolbox");
  const toolsHeading = element("div", "", "section-heading");
  const toolGrid = element("div", "", "tool-grid");
  toolsHeading.append(element("h2", "Boîte à outils"), element("p", `${totals.tools} ${totals.tools === 1 ? "outil emporté" : "outils emportés"}`, "meta"));
  for (const tool of toolbox) toolGrid.append(toolCard(tool, {compact: true}));
  tools.append(toolsHeading, toolGrid);
  section.append(resume, overview, tracks, tools);
}

const moduleStatuses = {
  fait: "Fait",
  disponible: "Disponible",
  bientot: "Bientôt (bêta)",
  plus_tard: "Plus tard"
};

function showTrack(track) {
  const section = mountScreen(track.name, `${track.done} / ${track.total} modules terminés · ${track.beta} en bêta`);
  section.className = "track-detail";
  section.firstChild.prepend(emblem(trackEmblems[track.id]));
  section.firstChild.append(button("Retour au tableau de bord", () => showDashboard(), "secondary"));
  const modules = element("ul", "", "module-list");
  for (const module of track.modules) {
    const item = element("li", "", `panel module module-${module.status}`);
    const heading = element("div", "", "module-heading");
    heading.append(element("h2", module.title), element("span", moduleStatuses[module.status], "module-status"));
    item.append(heading, element("p", `Niveau ${module.level}`, "meta"), element("p", `Tu sauras… ${module.skill}`));
    if (module.status === "disponible") {
      item.append(button("Commencer", () => startMission(module.missionId)));
    }
    modules.append(item);
  }
  section.append(modules);
}

function showIntro() {
  const section = startScreen(0, mission.title, "Regarde ce qui change quand on garde le doute sur la date. Tu vas essayer le même geste.");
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
  launch.append(element("p", mission.stake), button("Commencer", showVerification));
  section.append(margin, launch);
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

function showVerification() {
  const section = startScreen(1, "Vérifie le compte rendu", "Relis une phrase à la fois. Cherche dans tes notes ce qui te permet de trancher.");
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
  const submit = element("button", "Voir la correction", "primary");
  submit.type = "submit";
  form.append(choices(question, "confidence", confidenceOptions), submit);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const confidence = new FormData(form).get("confidence");
    mobile.removeEventListener("change", syncLayout);
    showCorrection(engine.checkClaims(missionId, answers, confidence));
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
  trop_sur: "Pour ton prochain compte rendu, essaie de relier chacun de tes choix à un passage précis des notes.",
  trop_prudent: "Tu avais déjà repéré de bons indices. Appuie-toi sur ces passages lors de ta prochaine relecture."
};

function showCorrection(correction) {
  const section = startScreen(1, "La correction", calibration[correction.calibration]
    ?? "Regarde les passages qui t’ont aidé à trancher. Tu pourras refaire ce geste dans ton prochain compte rendu.");
  const score = element("p", "", "score");
  score.append(element("strong", `${correction.score} / ${correction.total}`), " phrases bien classées");
  const traps = correction.per.filter(item => item.expected !== "confirme");
  const seen = traps.filter(item => item.correct).length;
  const missed = traps.length - seen;
  section.append(score, element("h2", `${traps.length} pièges : ${seen} repéré${seen > 1 ? "s" : ""}, ${missed} manqué${missed > 1 ? "s" : ""}`, "result-title"));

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
        : (result.given === "confirme" ? "Manqué" : "À revoir");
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
  section.append(layout, button("Corriger la demande", () => showPrompt(correction)));
}

function showPrompt(correction) {
  const section = startScreen(2, "Corrige la demande", "Essaie quelques blocs, puis relance la demande. Regarde ce que tes consignes changent dans le texte.");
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
  const launch = button("Relancer", () => {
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
    ? "Aucune information inventée"
    : `${output.invented} ${output.invented === 1 ? "information inventée" : "informations inventées"}`;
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
    button("Emporter ma consigne", () => showTool(blockIds, correction))
  );
  panel.append(actions);
  panel.hidden = false;
  heading.focus();
}

function showTool(blockIds, correction) {
  const tool = engine.buildTool(missionId, blockIds);
  const section = startScreen(3, "Emporte ta consigne", "Garde cette consigne sous la main. Tu pourras l’adapter à tes prochaines notes de réunion.");
  section.append(toolCard(tool, {
    actionLabel: "Passer à l’essai",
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

  async function copy(message = "Consigne copiée.") {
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
  const section = startScreen(4, "Refais-le dans ton outil", "Essaie la consigne dans ton outil habituel, puis reviens ici avec le compte rendu sous les yeux.");
  const panel = documentPanel("Consigne à essayer");
  const {field, status, copy} = copyField("Consigne à essayer", mission.tryPrompt, 12);
  const links = element("div", "", "actions");
  const fallback = element("div", "", "actions");
  const handoff = "Consigne copiée, colle-la dans l’outil";
  const copyAction = element("div", "", "actions");
  copyAction.append(button("Copier la consigne", () => copy(), "secondary"));
  for (const {name, href, prefill} of engine.getTryLinks(mission.tryPrompt)) {
    if (prefill) {
      links.append(toolLink(name, href));
      continue;
    }
    links.append(button(name, async () => {
      fallback.replaceChildren();
      const copied = await copy(handoff);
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

  const checklist = documentPanel("À vérifier à ton retour");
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
  const section = startScreen(5, "Mission terminée", "À ta prochaine réunion, relis les dates et les décisions avant de partager ton compte rendu.");
  const panel = documentPanel("Ta progression");
  panel.append(element("p", `${result.domainName} · ${result.level}`, "callout"));
  const progress = element("ul", "", "progress");
  for (const domain of result.progress) {
    const card = element("li", "", domain.name === result.domainName ? "earned" : "");
    card.append(element("strong", domain.name), element("span", domain.level));
    progress.append(card);
  }
  panel.append(progress);
  const recap = documentPanel("Ce que tu as repéré");
  recap.append(element("p", `${correction.score} / ${correction.total} phrases bien classées.`));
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
  section.append(recap, toolCard(tool), panel, button("Retour au tableau de bord", () => showDashboard()));
}

engine.loadDemoProfile();
showDashboard(false);
