// Charge le moteur du jeu (scripts de yuro3/ + engine3.js) dans Node, comme un worker du site.
// Usage : const G = require('./load-game.js')(dossierDuSite)  → globalThis du jeu (cards, towerUnit, BFDuel…).
const fs = require('fs'), vm = require('vm'), path = require('path');
module.exports = function (site) {
  globalThis.self = globalThis;
  globalThis.postMessage = () => {};
  const quiet = console.error, qw = console.warn, ql = console.log; console.error = console.warn = console.log = () => {};
  globalThis.importScripts = (...us) => { for (const u of us) { const rel = u.split('?')[0].replace(/^.*?(yuro3\/|engine3)/, (m, a) => a); const f = path.join(site, rel); if (!fs.existsSync(f)) { quiet('MANQUANT', f); continue; } vm.runInThisContext(fs.readFileSync(f, 'utf8'), { filename: f }); } };
  globalThis.importScripts('engine3.js');
  console.error = quiet; console.warn = qw; console.log = ql;
  globalThis.$g = name => vm.runInThisContext(name);   // variables du jeu déclarées avec let/const (cards, state…)
  return globalThis;
};
