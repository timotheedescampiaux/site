"use strict";
/* Tampons du bureau : une seule ligne qui défile en boucle (copie des tampons pour une boucle sans à-coup).
   Pause au survol et au focus. Mouvement réduit : simple ligne qu'on fait défiler à la main. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  function setup(list) {
    if (list.dataset.strip) return;
    list.dataset.strip = "1";
    const wrap = document.createElement("div");
    wrap.className = "stamp-strip";
    list.parentNode.insertBefore(wrap, list);
    wrap.append(list);
    if (reduce.matches || list.children.length < 4) { wrap.classList.add("static"); return; }
    [...list.children].forEach(item => {
      const clone = item.cloneNode(true);
      const original = item.querySelector("button");
      if (original) clone.querySelector("button").onclick = () => original.click();
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("a, button, [tabindex]").forEach(node => node.setAttribute("tabindex", "-1"));
      list.append(clone);
    });
    list.style.setProperty("--strip-duration", `${list.children.length * 2.6}s`);
  }
  const scan = () => document.querySelectorAll(".achievement-stamps").forEach(setup);
  new MutationObserver(scan).observe(document.documentElement, {childList: true, subtree: true});
  document.addEventListener("DOMContentLoaded", scan);
})();
