"use strict";

// Les boutons restent en place pour conserver le focus pendant la manipulation.
function decision({options, value, select, preview, below = false, layout = "v-hand", ...page}) {
  const current = () => options().length === 0 || value() !== undefined;
  return Visuel.page({
    ...page, ready: current,
    content() {
      const view = '<div class="preview" aria-live="polite">' + preview() + '</div>';
      const cards = options().map((option, i) => {
        const {label, disabled, html} = typeof option === "string" ? {label: option} : option;
        return `<button class="v-card" aria-label="${label}" aria-pressed="${value() === i}"
          ${disabled ? "disabled" : `data-choice="${i}"`}>${html || label}</button>`;
      }).join("");
      const hand = cards ? `<div class="${layout}">${cards}</div>` : "";
      return below ? hand + view : view + hand;
    },
    choose(i, scene) {
      select(i);
      scene.querySelectorAll("[data-choice]").forEach(button =>
        button.setAttribute("aria-pressed", Number(button.dataset.choice) === value()));
      scene.querySelector(".preview").innerHTML = preview();
    }
  });
}

function portrait(index) {
  return `<svg aria-hidden="true" width="54" height="54" viewBox="0 0 54 54" stroke="#193c60" stroke-width="2" fill="#ffdf9b">
    <circle cx="27" cy="27" r="26" fill="#fff9eb"/>
    <path d="M7 44Q9 31 27 31T47 44" fill="${index ? "#95d6cd" : "#f3be67"}"/>
    <circle cx="27" cy="21" r="11"/>
    <path d="M16 20Q15 7 27 9Q39 7 38 20L${index ? "24 14" : "33 14"}Z" fill="#193c60"/>
    <path d="M23 20v2m8-2v2m-7 4q3 3 6 0" fill="none"/>
    <path d="M13 36h28l-3 13H16Z" fill="#dceafa"/></svg>`;
}
