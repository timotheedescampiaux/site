(() => {
  "use strict";

  function monter() {
    if (document.getElementById("emile-signaler")) return;
    const root = document.createElement("div");
    root.id = "emile-signaler";
    root.innerHTML = `
      <button type="button" aria-haspopup="dialog">Signaler un problème</button>
      <dialog aria-labelledby="signal-titre">
        <h2 id="signal-titre">Signaler un problème</h2>
        <form>
          <label>Type
            <select name="type" required>
              <option value="">Choisis un type</option>
              <option value="bug">Bug</option>
              <option value="pas compris">Pas compris</option>
              <option value="idée">Idée</option>
            </select>
          </label>
          <label>Message (facultatif, 300 caractères max.)
            <textarea name="message" maxlength="300" rows="4" aria-describedby="signal-info"></textarea>
          </label>
          <p id="signal-info">N'écris aucune donnée personnelle</p>
          <p>Prototype · La page et la version seront ajoutées. Tout reste sur cet appareil.</p>
          <p role="alert"></p>
          <button type="submit">Enregistrer</button>
        </form>
        <p role="status"></p>
        <button type="button">Fermer</button>
      </dialog>`;
    const dialog = root.querySelector("dialog");
    const form = dialog.querySelector("form");
    const status = dialog.querySelector('[role="status"]');
    const error = form.querySelector('[role="alert"]');
    const close = dialog.querySelector('button[type="button"]');
    root.firstElementChild.onclick = () => {
      form.hidden = false;
      status.textContent = error.textContent = "";
      dialog.showModal();
    };
    close.onclick = () => dialog.close();
    dialog.onclose = () => form.reset();
    form.onsubmit = event => {
      event.preventDefault();
      const report = {
        type: form.elements.type.value,
        message: form.elements.message.value.trim().slice(0, 300),
        page: location.protocol === "file:" ? location.pathname.split("/").slice(-2).join("/") : location.pathname,
        version: document.querySelector('meta[name="version"]')?.content || "prototype-053"
      };
      try {
        const key = "emile.signalements.v1";
        const reports = JSON.parse(localStorage.getItem(key) ?? "[]");
        reports.push(report);
        localStorage.setItem(key, JSON.stringify(reports));
      } catch {
        error.textContent = "Enregistrement impossible. Vérifie le stockage de ton navigateur.";
        return;
      }
      form.hidden = true;
      status.textContent = "Merci ! Ton signalement est enregistré sur cet appareil.";
      close.focus();
    };
    document.body.append(root);
  }

  window.EmileSignaler = { monter };
})();
