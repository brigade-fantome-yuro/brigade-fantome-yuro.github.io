// Régénère tech3.js (TECH3 : techniques des LR / EX / Transcendantes, textes du jeu) et NAMES3 dans cards3.js
// (nom, univers, rareté, image des LR / EX / Transcendantes) pour que les nouvelles cartes du jeu entrent dans tout le site
// (collection, simulateurs, meilleure équipe, Abysse, château) sans attendre la base de données.
// Usage : node gen-tech3.js <dossier du site> [--write]
const fs = require('fs'), path = require('path');
const site = process.argv[2], write = process.argv.includes('--write');
const G = require('./load-game.js')(site), cards = G.$g('cards'), spec = G.$g('cardSpecialTechniques');
const LRX = ['Secret', 'Exclusive', 'Transcendant'];
const T = {}, N = {};
for (const c of cards.filter(c => c.rarity === 'Mythique' && !c.retired && !c.enemyOnly)) N[c.id] = [c.name, c.series || '', c.rarity, c.image || ''];
for (const c of cards.filter(c => LRX.includes(c.rarity)).sort((a, b) => a.id - b.id)) {
  N[c.id] = [c.name, c.series || '', c.rarity, c.image || ''];
  let t = null; try { t = spec(c); } catch (e) { }
  const list = (t && t.list) || [];
  if (list.length) T[c.id] = list.map(x => [x.name || '', x.text || '', x.tag || '']);
}
const tf = path.join(site, 'tech3.js'), cf = path.join(site, 'cards3.js');
let tsrc = fs.readFileSync(tf, 'utf8'); const old = JSON.parse(tsrc.match(/export const TECH3 = (\{.*?\});/s)[1]);
const diff = { nouvelles: [], changees: [] };
for (const id in T) { if (!old[id]) diff.nouvelles.push(N[id][0]); else if (JSON.stringify(old[id]) !== JSON.stringify(T[id])) diff.changees.push(N[id][0]); }
if (write) {
  tsrc = tsrc.replace(/export const TECH3 = \{.*?\};/s, 'export const TECH3 = ' + JSON.stringify(T) + ';');
  fs.writeFileSync(tf, tsrc);
  let csrc = fs.readFileSync(cf, 'utf8'); const line = 'export const NAMES3 = ' + JSON.stringify(N) + ';';
  csrc = /export const NAMES3 = \{.*?\};/s.test(csrc) ? csrc.replace(/export const NAMES3 = \{.*?\};/s, line) : csrc.trimEnd() + '\n// NAMES3 : [nom, univers, rareté, image] des UR, LR, EX et Transcendantes du jeu (gen-tech3.js).\n' + line + '\n';
  fs.writeFileSync(cf, csrc);
}
console.log(JSON.stringify({ n: Object.keys(T).length, diff }));
process.exit(0);
