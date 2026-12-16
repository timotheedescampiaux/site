#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node <<'JS'
const fs = require('node:fs');
const path = require('node:path');
const domaines = new Set(['exemple.fr', 'example.com', 'avecemile.fr']);
const adresse = /[\p{L}\p{N}._%+'-]+@([\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+)/gu;
// La frontière avant sk- évite les classes CSS comme desk-card.
const sensible = /\bsk-|eyJhbGci|service_role|xkeysib-/i;
for (const dossier of ['prototypes', 'docs']) {
  for (const entree of fs.readdirSync(dossier, {recursive: true, withFileTypes: true})) {
    if (!entree.isFile()) continue;
    const fichier = path.join(entree.parentPath, entree.name);
    const lignes = fs.readFileSync(fichier, 'utf8').split('\n');
    lignes.forEach((ligne, i) => {
      const externe = [...ligne.matchAll(adresse)].some(m => !domaines.has(m[1].toLowerCase()));
      if (externe || sensible.test(ligne)) {
        console.error(fichier + ':' + (i + 1), externe ? 'adresse hors liste' : 'marqueur sensible');
        process.exitCode = 1;
      }
    });
  }
}
JS
