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
  control.addEventListener("click", action);
  return control;
}

function startScreen(step, title, description, moveFocus = true) {
  steps.replaceChildren(...stepNames.map((name, index) => {
    const item = element("li", name);
    if (index === step) item.setAttribute("aria-current", "step");
    if (index < step) item.className = "past";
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

function notesPanel(correction) {
  const panel = documentPanel(mission.notesTitle);
  panel.classList.add("source-panel");
  const list = element("ul", "", "notes");
  for (const note of mission.notes) {
    const cited = correction?.per.some(result => result.evidence?.id === note.id);
    const row = element("li", "", cited ? "cited" : "");
    row.append(element("span", noteReference(note.id), "reference"), element("span", note.text));
    list.append(row);
  }
  panel.append(list);
  return panel;
}

function showVerification() {
  const section = startScreen(1, "Vérifie le compte rendu", "Compare chaque phrase aux notes de réunion.");
  const form = element("form");
  const layout = element("div", "", "columns");
  const report = documentPanel(mission.aiTitle);

  for (const claim of mission.claims) {
    const legend = element("legend", claim.text);
    const group = choices(legend, claim.id, answerOptions);
    group.addEventListener("change", event => {
      answers[claim.id] = event.target.value;
    });
    report.append(group);
  }

  const notes = notesPanel();
  const reportTitle = report.querySelector("h2");
  const notesTitle = notes.querySelector("h2");
  reportTitle.tabIndex = -1;
  notesTitle.tabIndex = -1;
  reportTitle.after(button("Consulter les notes", () => notesTitle.focus(), "mobile-link"));
  notes.append(button("Revenir aux phrases", () => reportTitle.focus(), "mobile-link"));
  layout.append(report, notes);
  const submit = element("button", "Continuer", "primary");
  submit.type = "submit";
  form.append(layout, submit);
  form.addEventListener("submit", event => {
    event.preventDefault();
    showConfidence();
  });
  section.append(form);
}

function showConfidence() {
  const section = startScreen(1, "Vérifie le compte rendu", "");
  const form = element("form", "", "panel narrow");
  form.append(choices(element("legend", "Tu es sûr ?", "question"), "confidence", confidenceOptions));
  const submit = element("button", "Voir la correction", "primary");
  submit.type = "submit";
  form.append(submit);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const confidence = new FormData(form).get("confidence");
    showCorrection(engine.checkClaims(missionId, answers, confidence));
  });
  section.append(form);
}

function showCorrection(correction) {
  const section = startScreen(1, "La correction", `${correction.score} / ${correction.total} phrases bien classées`);
  const calibration = {
    trop_sur: "Tu étais sûr de tes choix. Pour le prochain compte rendu, appuie chaque réponse sur un passage précis des notes.",
    trop_prudent: "Tu doutais de tes choix, et la plupart étaient justes. Appuie-toi sur les passages que tu as repérés."
  };
  if (calibration[correction.calibration]) {
    section.append(element("p", calibration[correction.calibration], "callout"));
  }

  const layout = element("div", "", "columns");
  const report = documentPanel(mission.aiTitle);
  const list = element("ul", "", "corrections");
  for (const result of correction.per) {
    const claim = mission.claims.find(item => item.id === result.id);
    const row = element("li");
    const verdict = result.correct ? "Bien classé" : "À revoir";
    row.append(
      element("h3", claim.text),
      element("p", `${verdict} · ${mission.labels[result.expected]}`, result.correct ? "verdict" : "verdict review")
    );
    if (!result.correct) row.append(element("p", `Ton choix · ${mission.labels[result.given]}`, "given"));
    if (result.evidence) {
      const proof = element("blockquote", "", "proof");
      proof.append(
        element("span", noteReference(result.evidence.id), "reference"),
        element("span", result.evidence.text)
      );
      row.append(proof);
    } else {
      row.append(element("p", "Aucune note ne permet de vérifier cette phrase.", "given"));
    }
    row.append(element("p", result.why));
    list.append(row);
  }
  report.append(list);
  layout.append(report, notesPanel(correction));
  section.append(layout, button("Corriger la demande", showPrompt));
}

function showPrompt() {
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

  const launch = button("Relancer", () => {
    const blockIds = [...selectedBlocks];
    renderOutput(result, engine.composeOutput(missionId, blockIds), blockIds, group);
  });
  updateLimit();
  editor.append(original, group, launch);
  layout.append(editor, result);
  section.append(layout);
}

function renderOutput(panel, output, blockIds, group) {
  const heading = element("h2", "Nouveau compte rendu");
  heading.tabIndex = -1;
  const summary = output.success
    ? "Aucune information inventée"
    : `${output.invented} ${output.invented === 1 ? "information inventée" : "informations inventées"}`;
  const report = element("div", "", "output");
  for (const line of output.lines) {
    const row = element(line.status === "heading" ? "h3" : "p", line.text);
    if (line.status === "invented") {
      row.className = "invented";
      row.prepend(element("strong", "Inventé"));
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
    button("Emporter ma consigne", () => showTool(blockIds))
  );
  panel.append(actions);
  panel.hidden = false;
  heading.focus();
}

function showTool(blockIds) {
  const tool = engine.buildTool(missionId, blockIds);
  const section = startScreen(3, "Emporte ta consigne", "Réutilise-la pour rédiger ton prochain compte rendu.");
  const card = documentPanel(tool.title);
  card.classList.add("narrow");
  const copyText = element("textarea", tool.text);
  copyText.readOnly = true;
  copyText.rows = tool.text.split("\n").length + 3;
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
  }, "secondary"), button("Terminer la mission", () => showFinish(engine.finishMission(missionId))));
  card.append(copyText, actions, status);
  section.append(card);
}

function showFinish(result) {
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
  section.append(panel);
}

showIntro();
