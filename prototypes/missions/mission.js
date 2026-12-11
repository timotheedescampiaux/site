"use strict";

const game = document.querySelector("#game");
const step = document.createElement("div");
step.className = "mission-step";
step.innerHTML = '<p class="meta"></p><progress max="2" aria-label="Progression de la mission"></progress>';
game.before(step);
const stepLabel = step.querySelector("p");
const stepProgress = step.querySelector("progress");

function showStep(number, label) {
  stepLabel.textContent = `Étape ${number} / 2 · ${label}`;
  stepProgress.value = number;
}
const button = (label, action, value = "", style = "", attributes = "") =>
  `<button type="button" class="${style}" data-action="${action}" data-value="${value}" ${attributes}>${label}</button>`;
const primary = (label, action, value = "") => button(label, action, value, "primary");
const note = text => `<aside class="note">${text}<span>— Émile</span></aside>`;
const panel = (title, body) => `<section class="panel"><h2 tabindex="-1">${title}</h2>${body}</section>`;
const sheet = (body, style = "") => `<div class="sheet ${style}">${body}</div>`;
const actions = (...controls) => `<div class="actions">${controls.join("")}</div>`;
const escapeHtml = text => text.replace(/[&<>]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);

function show(html, focus = "h2", finished = false) {
  showStep(finished ? 2 : 1, finished ? "Bilan" : "Pratiquer");
  game.innerHTML = html;
  if (focus) game.querySelector(focus)?.focus();
}

function mission({ stamp, threshold, total = threshold, guide, tool, extra = "", previous, start, play }) {
  const key = "emile-tampon:" + stamp;
  const toolCard = () => `<section class="sheet"><h2 id="outil" tabindex="-1">Ta boîte à outils</h2>${tool}</section>`;

  function finish(score, feedback, retry, evidence = "") {
    const earned = score >= threshold;
    if (earned) {
      try { localStorage.setItem(key, "1"); } catch {}
    }
    show(panel("Bilan · " + score + " / " + total,
      `<p>Seuil du tampon · ${threshold} / ${total}. ${guide}</p>
      ${earned ? `<p class="stamp">${stamp}</p>` : "<p><strong>Tampon en attente</strong></p>"}
      ${evidence}${note(feedback)}
      ${earned ? actions(button("Rejouer la mission", "restart", "", "secondary")) : actions(retry)}`) +
      (earned ? toolCard() + extra : ""), "h2", true);
  }

  game.addEventListener("click", async event => {
    const control = event.target.closest("button[data-action]");
    if (!control) return;
    const { action, value } = control.dataset;
    if (action === "copy") {
      const text = document.getElementById(value).textContent;
      try {
        await navigator.clipboard.writeText(text);
        control.textContent = "Copié";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(document.getElementById(value));
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        control.textContent = "Texte sélectionné. Tu peux le copier.";
      }
    } else if (action === "restart") {
      start(true);
    } else {
      play(action, value, finish);
    }
  });

  let unlocked = false;
  try {
    unlocked = localStorage.getItem(key) === "1" ||
      Boolean(previous && Number(localStorage.getItem(previous[0])) >= previous[1]);
  } catch {}
  if (location.hash === "#outil" && unlocked) {
    step.hidden = true;
    show(toolCard(), "#outil");
  } else {
    start(false);
  }
}

const textTool = (title, text, id = "fiche") =>
  `<details><summary>${title}</summary><pre id="${id}">${escapeHtml(text)}</pre>
    ${button("Copier le texte", "copy", id, "secondary")}</details>`;
const external = (title, content) => `<section class="sheet"><h2>${title}</h2>${content}</section>`;
const link = (label, url) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
