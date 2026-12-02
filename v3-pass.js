// Brigade Fantôme : page « Passe de combat » (saison 1 de YURO, MAJ 3.0). Chiffres relevés dans battle-pass-rules.js du jeu 3.0.
const fmt = n => Math.round(n).toLocaleString('fr-FR');
export const BP = {
  season: 'Saison 1 : Ascension Virtuelle', start: '30/11', end: '31/12', levels: 50, xpPerLevel: 800, price: '4,99 €',
  free: { ki: 200000, shards: 80, powder: 50, boosters: 50, tickets: 10, eclipse: 10, modules: 2, resets: 1 },
  premium: { ki: 100000, shards: 20, modules: 2, resets: 1, cosmetics: 11 },
  missions: {
    daily: [['Ouvre 3 boosters', 220], ['Remporte 30 combats en Histoire', 270], ['Remporte 30 combats de Raid', 270], ['Gagne 30 combats dans la Salle du temps', 270], ['Remporte 2 combats Ranked', 270]],
    weekly: [['Ouvre 25 boosters dans la semaine', 800], ['Remporte 150 combats en Histoire', 1000], ['Remporte 150 combats de Raid', 1000], ['Gagne 150 combats dans la Salle du temps', 1000], ['Remporte 12 combats Ranked', 1200]],
    season: [['Réclame 10 missions quotidiennes', 500], ['Réclame 30 missions quotidiennes', 1000], ['Réclame 60 missions quotidiennes', 1500], ['Réclame 5 missions hebdo', 1000], ['Réclame 10 missions hebdo', 1000], ['Réclame 4 missions quotidiennes le même jour, 7 jours', 1000]]
  }
};
import { tiles, flow, bars, gauge, sec, IC, hero, PORTRAIT } from './v3-viz.js';
const sum = l => l.reduce((a, x) => a + x[1], 0);
export function passPage(m) {
  const M = BP.missions, total = BP.levels * BP.xpPerLevel, d = sum(M.daily), w = sum(M.weekly), s = sum(M.season);
  const need = total - s, perDay = d + w / 7, days = Math.ceil(need / perDay);
  const F = BP.free, P = BP.premium, mb = (l, c) => bars(l.map(([t, x]) => ({ t, v: x, max: 1500, c })));
  const ROWS = [['ki', 'KI', fmt(F.ki), fmt(P.ki)], ['shard', 'Éclats d\'étoile', F.shards, P.shards], ['powder', 'Poudres', F.powder, 0], ['gift', 'Boosters', F.boosters, 0], ['ticket', 'Tickets d\'Abysse', F.tickets, 0], ['star', 'Éclipses', F.eclipse, 0], ['module', 'Modules', F.modules, P.modules], ['cycle', 'Reset de module', F.resets, P.resets], ['card', 'Asuna LR (niv. 25)', '✔', 0, 1], ['card', 'Kirito LR (niv. 50)', '✔', 0, 1], ['star', 'Cosmétiques', 0, P.cosmetics]];
  const cell = (v, st) => `<div class="${v ? 'y' : 'no'}${st ? ' star' : ''}">${v || '—'}</div>`;
  m.innerHTML = `<div class="v3">${hero({ eyebrow: 'Saison 1 · Ascension Virtuelle', title: 'Passe de combat', lead: 'Du 30/11 au 31/12. Les deux LR de la saison sont sur la voie gratuite.', jp: '戦記', img: PORTRAIT.kirito, tag: 'Kirito · niv. 50', facts: [['50', 'niveaux'], ['800', 'XP / niveau'], ['2', 'LR gratuites']] })}
  ${sec('En chiffres', 'La saison', tiles([['pass', BP.levels, 'niveaux'], ['bolt', BP.xpPerLevel, 'XP par niveau'], ['clock', fmt(total), 'XP en tout'], ['card', '2 LR', 'sur la <b>voie gratuite</b>', '#7fc79a', true]]))}
  ${sec('XP', 'Les missions', `${tiles([['clock', '≈ ' + fmt(d), 'XP par jour (5 quotidiennes)'], ['cal', '≈ ' + fmt(w), 'XP par semaine (5 hebdo)'], ['star', fmt(s), 'XP de saison (une fois)'], ['bolt', '≈ ' + days + ' j', `pour finir les ${BP.levels} niveaux`, '#ff3b54', true]])}
    ${gauge(days, 31, `<b>${days} jours</b> de missions suffisent`, `${31} jours de saison`, days)}
    <h3>Quotidiennes</h3>${mb(M.daily, '#7fc79a')}<h3>Hebdomadaires</h3>${mb(M.weekly, '#e9b44c')}<h3>De saison</h3>${mb(M.season, '#9a6bff')}`)}
  ${sec('Récompenses', 'Gratuit ou premium ?', `<div class="vz-cmp"><div class="h">Récompense</div><div class="h f">Gratuit</div><div class="h p">Premium ${BP.price}<br><span class="small mute" style="text-transform:none;letter-spacing:0">en plus</span></div>
    ${ROWS.map(([ic, t, f, p, st]) => `<div class="k"><span style="width:18px;height:18px;display:inline-block">${IC[ic] || ''}</span>${t}</div>${cell(f, st)}${cell(p)}`).join('')}</div>`)}
  ${sec('Notre avis', 'Pas d\'avantage décisif', tiles([['card', '2 LR', 'Asuna et Kirito : <b>voie gratuite</b>', '#7fc79a', true], ['ticket', '10', 'tickets d\'Abysse, plus poudres et boosters : <b>voie gratuite</b>', '#7fc79a'], ['star', '4,99 €', 'premium : KI, 2★, 2 modules, 1 reset, cosmétiques', '#e9b44c']]) +
    '<p>À prendre si ces bonus ou les cosmétiques te font plaisir ; sans lui, tu ne rates aucune carte.</p>')}</div>`;
}
