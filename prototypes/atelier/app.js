"use strict";

const engine = window.KenloEngine;
const missionId = "cr-fiable";
const mission = engine.getMission(missionId);
const screen = document.querySelector("#screen");
const steps = document.querySelector("#steps");
const stepNames = ["L’enjeu", "Vérifier", "Corriger", "Emporter", "Fin"];
const answerOptions = Object.entries(mission.labels);
const confidenceOptions = [
  ["sur", "Sûr"],
  ["plutot", "Plutôt"],
  ["pas_sur", "Pas sûr"]
];
const answers = {};
const selectedBlocks = new Set();

function element(tag, value = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = value;
  node.className = className;
  return node;
}

function button(label, action, style = "primary") {
  const control = element("button", label, style);
  control.type = "button";
  if (action) control.addEventListener("click", action);
  return control;
}

function startScreen(step, title, description, moveFocus = true) {
  document.querySelector("#mission-progress").value = step + 1;
  steps.replaceChildren(...stepNames.map((name, index) => {
    const item = element("li", name);
    if (index === step) item.setAttribute("aria-current", "step");
    return item;
  }));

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

function showIntro() {
  const section = startScreen(0, mission.title, mission.stake, false);
  section.className = "cover";
  const meta = element("p", `${mission.domainName} · ${mission.durationMin} min`, "meta");
  section.firstChild.prepend(meta);
  section.firstChild.append(button("Commencer", showVerification));

  const preview = element("div", "", "cover-preview");
  preview.setAttribute("aria-hidden", "true");
  const sheet = element("div", "", "preview-sheet");
  sheet.append(element("div", "", "preview-title"));
  for (let line = 0; line < 4; line++) sheet.append(element("div", "", "preview-line"));
  preview.append(sheet);
  section.append(preview);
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
  const section = startScreen(1, "Vérifie le compte rendu", "Compare chaque phrase aux notes de réunion.");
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

  const controls = answerOptions.map(([value, label]) => {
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

function showCorrection(correction) {
  const section = startScreen(1, "La correction", "");
  const score = element("p", "", "score");
  score.append(element("strong", `${correction.score} / ${correction.total}`), " phrases bien classées");
  const traps = correction.per.filter(item => item.expected !== "confirme");
  const seen = traps.filter(item => item.correct).length;
  section.append(score, element("h2", `${traps.length} pièges : ${seen} repérés, ${traps.length - seen} manqués`, "result-title"));
  const calibration = {
    trop_sur: "Tu étais sûr de tes choix. Pour le prochain compte rendu, appuie chaque réponse sur un passage précis des notes.",
    trop_prudent: "Tu doutais de tes choix, et la plupart étaient justes. Appuie-toi sur les passages que tu as repérés."
  };
  if (calibration[correction.calibration]) {
    section.append(element("p", calibration[correction.calibration], "callout"));
  }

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
  const section = startScreen(2, "Corrige la demande", "Ajoute des consignes, puis observe ce qui change dans le compte rendu.");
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
  const section = startScreen(3, "Emporte ta consigne", "Réutilise-la pour rédiger ton prochain compte rendu.");
  const card = toolCard(tool, "Terminer la mission", () => {
    showFinish(engine.finishMission(missionId), correction, tool);
  });
  section.append(card);
}

function toolCard(tool, actionLabel, action) {
  const card = documentPanel(action ? tool.title : "Boîte à outils");
  card.classList.add("narrow");
  if (!action) card.append(element("h3", tool.title, "tool-title"));
  const copyText = element("textarea", tool.text);
  copyText.readOnly = true;
  copyText.rows = action ? tool.text.split("\n").length + 3 : 5;
  copyText.setAttribute("aria-label", tool.title);
  const status = element("p", "", "copy-status");
  status.setAttribute("role", "status");
  const actions = element("div", "", "actions");
  actions.append(button("Copier", async () => {
    try {
      await navigator.clipboard.writeText(tool.text);
      status.textContent = "Consigne copiée.";
    } catch {
      copyText.focus();
      copyText.select();
      status.textContent = "Texte sélectionné. Utilise la commande Copier de ton appareil.";
    }
  }, "secondary"));
  if (action) actions.append(button(actionLabel, action));
  card.append(copyText, actions, status);
  return card;
}

function showFinish(result, correction, tool) {
  const section = startScreen(4, "Mission terminée", "");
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
  const next = button("Mission suivante");
  next.disabled = true;
  const upcoming = element("div", "", "actions upcoming");
  upcoming.append(next, element("span", "bientôt", "meta"));
  section.append(recap, toolCard(tool), panel, upcoming);
}

showIntro();
