"use strict";

const game = document.querySelector("#game");
const escapeHtml = text => text.replace(/[&<>]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);
const textTool = (title, text, id = "fiche") =>
  `<details><summary>${title}</summary><pre id="${id}">${escapeHtml(text)}</pre>
    <button type="button" class="secondary" data-copy="${id}">Copier le texte</button> <span role="status"></span></details>`;
const link = (label, url) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
const answer = (title, text, options, complete, html = "") => ({title, text, options, complete, html});
const read = (title, text, html = "") => ({title, text, html});
const details = (label, html) => `<details><summary>${label}</summary>${html}</details>`;
const error = (title, text) => ({title, text});

function mission({id, title, takeaway, stamp, threshold, total = threshold, previous, tool, attempt, play}) {
  const engine = window.KenloEngine;
  const key = "emile-tampon:" + stamp;
  game.addEventListener("click", event => {
    const control = event.target.closest("[data-challenge]");
    if (control) Carnet.challenge(title, control);
  });
  let close;
  const toolPage = {text: takeaway, html: tool};
  function start() {
    close?.();
    engine?.recordMissionStart(stamp);
    const {pages, result} = play();
    close = EmileScreens.mount(game, [...EmileScreens.opening(id, title, takeaway), ...pages], () => {
      const {score, errors, summary} = result();
      const earned = score >= threshold;
      if (engine) engine.recordMissionResult({ stamp, score, total, earned });
      else if (earned) {
        try { localStorage.setItem(key, "1"); if (!localStorage.getItem(key + ":at")) localStorage.setItem(key + ":at", String(Date.now())); } catch {}
      }
      return EmileScreens.debrief({
        score, total, stamp, earned, summary, errors,
        tool: toolPage, attempt, restart: start,
        exit: (earned && window.Carnet ? Carnet.reward(id) + '<button type="button" class="secondary" data-challenge>Défier un collègue</button>' : "") + '<a class="secondary" href="../atelier/index.html">Retour au bureau</a>'
      });
    });
  }

  let unlocked = false;
  try {
    unlocked = engine ? engine.hasStamp(stamp) : localStorage.getItem(key) === "1" ||
      Boolean(previous && Number(localStorage.getItem(previous[0])) >= previous[1]);
  } catch {}
  if (location.hash === "#outil" && unlocked) {
    close = EmileScreens.mount(game, [{id: "outil", title, ...toolPage, next: "Jouer la mission", complete: start}]);
  } else {
    start();
  }
}
