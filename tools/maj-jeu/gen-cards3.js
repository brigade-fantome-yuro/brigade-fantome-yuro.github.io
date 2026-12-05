// Régénère CAT3 / BASE3 / TYPES3 de cards3.js avec le moteur du jeu (towerUnit, techniqueCategory, cardTypes) et liste les écarts.
// Usage : node gen-cards3.js <dossier du site> [--write]   → rapport JSON sur la sortie standard.
const fs = require('fs'), path = require('path');
const site = process.argv[2], write = process.argv.includes('--write');
const G = require('./load-game.js')(site), cards = G.$g('cards');
const file = path.join(site, 'cards3.js'); let src = fs.readFileSync(file, 'utf8');
const get = n => JSON.parse(src.match(new RegExp('export const ' + n + ' = (\\{.*?\\});'))[1]);
const old = { CAT3: get('CAT3'), BASE3: get('BASE3'), TYPES3: get('TYPES3') };
const R = ['Secret', 'Mythique', 'Exclusive', 'Transcendant'], LRX = ['Secret', 'Exclusive', 'Transcendant'];
const BASE3 = {}, CAT3 = {}, TYPES3 = {};
for (const c of cards.filter(c => R.includes(c.rarity)).sort((a, b) => a.id - b.id)) {
  const u = G.towerUnit(c); BASE3[c.id] = [u.maxHp, u.attack, u.spd, u.crit];
  const cat = G.techniqueCategory(c) || null;
  if (LRX.includes(c.rarity) || cat) { CAT3[c.id] = cat; TYPES3[c.id] = G.cardTypes ? (G.cardTypes(c) || []) : []; }
}
const name = id => (cards.find(x => String(x.id) === String(id)) || {}).name || id;
const diff = { nouvelles: [], retirees: [], stats: [], roles: [], types: [] };
for (const id in BASE3) { if (!old.BASE3[id]) { diff.nouvelles.push(name(id)); continue; } const a = old.BASE3[id], b = BASE3[id]; if (a.join() !== b.join()) diff.stats.push(`${name(id)} : PV ${a[0]}→${b[0]}, ATQ ${a[1]}→${b[1]}, VIT ${a[2]}→${b[2]}, CRIT ${a[3]}→${b[3]}`); }
for (const id in old.BASE3) if (!BASE3[id]) diff.retirees.push(name(id));
for (const id in CAT3) if (id in old.CAT3 && old.CAT3[id] !== CAT3[id]) diff.roles.push(`${name(id)} : ${old.CAT3[id]} → ${CAT3[id]}`);
for (const id in TYPES3) if (id in old.TYPES3 && JSON.stringify(old.TYPES3[id]) !== JSON.stringify(TYPES3[id])) diff.types.push(`${name(id)} : ${old.TYPES3[id].join('/')} → ${TYPES3[id].join('/')}`);
const changed = diff.nouvelles.length + diff.retirees.length + diff.stats.length + diff.roles.length + diff.types.length;
if (write && changed) {
  for (const [k, v] of Object.entries({ CAT3, BASE3, TYPES3 })) src = src.replace(new RegExp('export const ' + k + ' = \\{.*?\\};'), 'export const ' + k + ' = ' + JSON.stringify(v) + ';');
  fs.writeFileSync(file, src);
}
// Stats de base des LR (0★) pour Kakashi (content « cards ») : liste (id, PV, ATQ) prête pour la requête SQL.
const lr = cards.filter(c => LRX.includes(c.rarity)).map(c => `(${c.id},${BASE3[c.id][0]},${BASE3[c.id][1]})`).join(',');
console.log(JSON.stringify({ changed, diff, kakashiValues: lr }));
process.exit(0);
