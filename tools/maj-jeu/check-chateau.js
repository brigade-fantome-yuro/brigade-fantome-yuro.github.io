// Gardiens du Château : le jeu (towerRoomStats) contre Kakashi (kakashi.js du site et texte de l'Edge Function kakashi-ai).
// Usage : node check-chateau.js <dossier du site> <fichier kakashi-ai/index.ts>
const fs = require('fs'), path = require('path');
const site = process.argv[2], edge = process.argv[3];
const G = require('./load-game.js')(site);
const out = { site: [], edge: [], ligne: '' };
// kakashi.js est un module ES : on récupère sa fonction towerAt (et ses dépendances simples) par son texte.
const kk = fs.readFileSync(path.join(site, 'kakashi.js'), 'utf8');
let towerAt = null;
try { const m = kk.match(/export function towerAt\(_t, room\) \{[\s\S]*?\n\}/); towerAt = new Function(m[0].replace('export ', '') + ';return towerAt;')(); } catch (e) { out.site.push('lecture de towerAt impossible : ' + e.message); }
for (let r = 1; r <= 1000; r++) { const g = G.towerRoomStats(r); if (towerAt) { const k = towerAt(null, r); if (k.hp !== g.hp || k.atk !== g.attack) { if (out.site.length < 12) out.site.push(`ch.${r} : site ${k.hp}/${k.atk}, jeu ${g.hp}/${g.attack}`); } } }
const rooms = [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 150, 200, 250, 300, 400, 500, 600, 700, 800, 900, 1000];
out.ligne = rooms.map(r => { const g = G.towerRoomStats(r); return `ch.${r} ${g.hp} PV/${g.attack} ATQ`; }).join(' ; ');
if (edge && fs.existsSync(edge)) { const t = fs.readFileSync(edge, 'utf8'); for (const r of rooms) { const g = G.towerRoomStats(r), m = t.match(new RegExp('ch\\.' + r + ' (\\d+) PV/(\\d+) ATQ')); if (!m) out.edge.push(`ch.${r} absente du texte`); else if (+m[1] !== g.hp || +m[2] !== g.attack) out.edge.push(`ch.${r} : Kakashi ${m[1]}/${m[2]}, jeu ${g.hp}/${g.attack}`); } }
console.log(JSON.stringify(out)); process.exit(0);
