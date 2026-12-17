"use strict";

function lire(cle) {
  // Même priorité que le bureau pour le test de placement.
  const brut = (cle === "emile.onboarding.placement" ? sessionStorage.getItem(cle) : null)
    ?? localStorage.getItem(cle);
  try { return JSON.parse(brut); }
  catch { return brut; }
}

document.querySelector("#exporter").addEventListener("click", () => {
  const etat = document.querySelector("#etat");
  try {
    // TODO Supabase : intégrer le résultat de la RPC exporter_mes_donnees.
    const donnees = {
      progression: lire("emile.progression.v1"),
      evenements: lire("emile.evenements.v1"),
      signalements: lire("emile.signalements.v1"),
      prepost: lire("emile.prepost.v1"),
      placement: lire("emile.onboarding.placement")
    };
    const fichier = new Blob([JSON.stringify(donnees, null, 2)], { type: "application/json" });
    const lien = document.createElement("a");
    lien.download = "emile-donnees.json";
    lien.href = URL.createObjectURL(fichier);
    lien.click();
    setTimeout(() => URL.revokeObjectURL(lien.href), 30000);
    etat.textContent = "Téléchargement demandé. Garde ce fichier en lieu sûr.";
  } catch {
    etat.textContent = "Export impossible. Vérifie les autorisations de stockage du navigateur.";
  }
});

const formulaire = document.querySelector("form");
const confirmation = document.querySelector("#confirmation");
function verifier() {
  formulaire.querySelector("button").disabled = !confirmation.validity.valid;
}
confirmation.addEventListener("input", verifier);
window.addEventListener("pageshow", verifier);

formulaire.addEventListener("submit", event => {
  event.preventDefault();
  if (confirmation.value !== "SUPPRIMER") return;
  // TODO Supabase : attendre la RPC supprimer_mon_compte et la suppression Brevo côté serveur.
  let erreur = false;
  for (const nom of ["localStorage", "sessionStorage"]) {
    try {
      const stockage = window[nom];
      for (let i = stockage.length - 1; i >= 0; i--) {
        const cle = stockage.key(i);
        if (cle?.startsWith("emile.") || cle?.startsWith("emile-tampon:")) stockage.removeItem(cle);
      }
    } catch { erreur = true; }
  }
  if (erreur) {
    formulaire.querySelector("[role=alert]").textContent =
      "Effacement incomplet. Vérifie les autorisations de stockage puis réessaie.";
    return;
  }
  location.replace("../landing/index.html?compte=supprime");
});
