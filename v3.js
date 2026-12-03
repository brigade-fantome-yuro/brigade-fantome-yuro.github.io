// Brigade Fantôme : contenu de la MAJ 3.0 de YURO (types, nouveaux modes, château et salle du temps v3).
// Chiffres relevés dans le code du jeu et en jeu le 01/12/2026.

export const TYPES = ['feu', 'plante', 'eau', 'roche', 'ombre', 'sang', 'lumiere'];
export const TYPE_LABEL = { feu: 'Feu', plante: 'Plante', eau: 'Eau', roche: 'Roche', ombre: 'Ombre', sang: 'Sang', lumiere: 'Lumière' };
export const TYPE_COLOR = { feu: '#ff6a3d', plante: '#5fd36a', eau: '#4aa8ff', roche: '#c49a6c', ombre: '#9a6bff', sang: '#e0334a', lumiere: '#ffe27a' };
// Chaque type bat le suivant : feu > plante > eau > roche > feu ; ombre > sang > lumière > ombre.
export const TYPE_BEATS = { feu: 'plante', plante: 'eau', eau: 'roche', roche: 'feu', ombre: 'sang', sang: 'lumiere', lumiere: 'ombre' };
export const TYPE_BONUS = 1.3, TYPE_MALUS = 0.7;

// Multiplicateur de dégâts d'un attaquant (types A) sur un défenseur (types D).
// Le 1er type compte en entier, le 2e type à moitié.
export function typeMult(A = [], D = []) {
  let m = 1;
  A.forEach((a, i) => {
    const w = i === 0 ? 1 : 0.5;
    D.forEach((d, j) => {
      const w2 = j === 0 ? 1 : 0.5, k = w * w2;
      if (TYPE_BEATS[a] === d) m *= 1 + (TYPE_BONUS - 1) * k;
      else if (TYPE_BEATS[d] === a) m *= 1 - (1 - TYPE_MALUS) * k;
    });
  });
  return Math.round(m * 1000) / 1000;
}

// Types des LR les plus jouées (relevés en jeu). Les autres cartes : type affiché dans le jeu.
export const CARD_TYPES = {
  1070: ['ombre'], 3248: ['plante'], 3247: ['roche'], 385: ['ombre'], 3244: ['lumiere'], 175: ['feu'],
  105: ['ombre'], 1071: ['lumiere'], 128: ['sang'], 68: ['lumiere'], 973: ['roche'], 363: ['ombre'],
  961: ['lumiere'], 340: ['sang'], 247: ['sang'], 256: ['ombre'], 419: ['feu'], 474: ['sang'],
  222: ['eau'], 408: ['eau'], 972: ['sang']
};

// Économie 3.0
export const ECO = {
  starShards: 10,                       // éclats pour monter 1 étoile
  storyShards: [0, 1, 2],               // éclats à la 1re victoire : Normal / Difficile / Cauchemar
  storyKi: [150, 225, 300],             // KI à la 1re victoire
  diffK: [[1, 1], [1.8, 1.15], [2.4, 1.35]], // PV ×, ATQ × des ennemis selon la difficulté
  farm: { ki: 50, shard: 0.005, pity: 50, hp: 1000, atk: 90 },
  powderPerModule: 50,
  shop: { ticket: { p: 150, max: 6, label: "Ticket d'Abysse" }, shard: { p: 25, max: 50, label: "Éclat d'étoile" }, reset: { p: 100, max: 6, label: 'Reset de module' } },
  farmDay: ['lumiere', 'feu', 'plante', 'eau', 'roche', 'ombre', 'sang'] // dimanche → samedi
};

// Pièces du château pour un record donné (formule du jeu).
export function towerCoinFor(best) {
  const b = Math.max(0, Math.min(100000, Math.floor(+best || 0))); let s = 0;
  for (let f = 1; f <= b; f++) s += 10 + Math.floor(f / 5);
  return s;
}
export const SHOP_TOTAL = Object.values(ECO.shop).reduce((a, it) => a + it.p * it.max, 0); // 2 750
export function roomForCoins(c) { let f = 0; while (towerCoinFor(f) < c && f < 100000) f++; return f; }

// Points relevés au château v3 (gardiens d'une chambre, jour plante).
export const CASTLE_POINTS = [[1, 760, 70], [97, 1757, 395], [130, 2492, 560]];

import { tile, tiles, flow, merge, bars, gauge, mech, sec, typeWheelSVG, IC, hero, PORTRAIT } from './v3-viz.js';
import { castleShopBlock, bindCastleShop } from './v3-buy.js';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.round(n).toLocaleString('fr-FR');
const chip = t => `<span class="chip" style="background:${TYPE_COLOR[t]}22;border:1px solid ${TYPE_COLOR[t]};color:${TYPE_COLOR[t]}">${TYPE_LABEL[t]}</span>`;
const todayType = () => ECO.farmDay[new Date().getDay()];
const num = x => String(x).replace('.', ',');

function typeWheel() {
  const opt = sel => TYPES.map(t => `<option value="${t}" ${t === sel ? 'selected' : ''}>${TYPE_LABEL[t]}</option>`).join('');
  return sec('Combat', 'La roue des types', `<div class="vz-wheel">${typeWheelSVG()}
    <div>${tiles([['bolt', '+30 %', 'quand tu frappes le type que tu <b>bats</b> (flèche)', '#7fc79a'], ['shield', '−30 %', 'quand tu frappes le type qui <b>te bat</b>', '#ff3b54'], ['cycle', '½', 'le <b>2e type</b> d\'une carte compte à moitié (±15 %)']])}</div></div>
    <h3>Calculateur</h3>
    <div class="row" style="gap:14px"><div style="flex:1;min-width:150px"><label>Attaquant</label><select id="v3ta">${opt('feu')}</select><select id="v3ta2"><option value="">— pas de 2e type —</option>${opt('')}</select></div>
    <div style="flex:1;min-width:150px"><label>Défenseur</label><select id="v3td">${opt('plante')}</select><select id="v3td2"><option value="">— pas de 2e type —</option>${opt('')}</select></div></div>
    <div class="cd" id="v3tm" style="margin-top:12px">—</div>`);
}
function bindTypeWheel(root) {
  const q = s => root.querySelector(s); if (!q('#v3ta')) return;
  const f = () => { const A = [q('#v3ta').value, q('#v3ta2').value].filter(Boolean), D = [q('#v3td').value, q('#v3td2').value].filter(Boolean);
    const m = typeMult(A, D); q('#v3tm').textContent = '×' + num(m) + (m > 1 ? ' : avantage' : m < 1 ? ' : désavantage' : ' : neutre'); };
  root.querySelectorAll('#v3ta,#v3ta2,#v3td,#v3td2').forEach(e => e.addEventListener('change', f)); f();
}

function combatBlock() {
  return sec('Combat', 'Ce qui change en combat', tiles([
    ['speed', 'Vitesse', 'la carte la plus <b>rapide</b> joue en premier, ennemis compris'],
    ['crit', '×1,5', 'un <b>critique</b> (chaque carte a son % de critique)'],
    ['team', '1 / catégorie', '<b>une carte par catégorie</b> de technique ; les types peuvent se répéter'],
    ['star', '+10 %', 'PV et attaque à <b>5★</b> (+1 / +3 / +5 / +7 / +10 %)'],
    ['module', '2 modules', '+13 % PV · +13 % ATQ · +25 % vitesse · +25 crit'],
    ['eye', 'Secret', 'en <b>ranked</b>, choix secrets puis la plus rapide joue']]) +
    `<p class="note"><a href="#guide/cartes3">Toutes les cartes 3.0</a> · <a href="#guide/items">Items</a></p>`);
}

function modesBlock() {
  return sec('Farm', 'Quoi farmer, et ce que ça rapporte', `<div class="vz-tiles">
    ${tile('sword', '24 + 10', '<b>Raids</b> chaque semaine : 24 poudres et 10 tickets d\'Abysse', '#ff3b54', true)}
    ${tile('ticket', '10 000 KI', '<b>Abysse</b> : + 1 module + 1 morceau d\'Ulquiorra · <a href="#guide/abysse-test">tester</a>', '#2fd39a')}
    ${tile('castle', '2 750', '<b>Château</b> : pièces pour vider la boutique de saison', '#f0dcb0')}
    ${tile('shard', '135', '<b>Histoire</b> Difficile + Cauchemar : éclats par semaine', '#ffe27a')}
    ${tile('pass', '2 LR', '<b>Passe de combat</b> : Asuna et Kirito, voie gratuite · <a href="#guide/passe">voir</a>', '#9a6bff')}
    ${tile('clock', '+50 KI', '<b>Salle du temps</b> par victoire, quand il n\'y a rien d\'autre', '#9b928a')}</div>
    <h3>Histoire Difficile et Cauchemar</h3>
    ${flow([{ ic: 'book', t: 'Normal', d: 'finir le monde' }, { ic: 'shard', num: '+1', t: 'Difficile', d: 'éclat / niveau / semaine · butin ×2', c: '#ffe27a' }, { ic: 'shard', num: '+2', t: 'Cauchemar', d: 'éclats / niveau / semaine · butin ×4', c: '#ff3b54' }])}
    ${bars([{ t: 'PV ennemis Difficile', v: 1.8, max: 2.4, lab: '×1,8 → ×1,15', c: '#ffe27a' }, { t: 'PV ennemis Cauchemar', v: 2.4, max: 2.4, lab: '×2,4 → ×1,35', c: '#ff3b54' }])}
    <p class="note">Du 1er au dernier monde, le bonus des ennemis diminue ; leur attaque monte un peu moins que leurs PV. KI de 1re victoire : ${ECO.storyKi[1]} (Difficile), ${ECO.storyKi[2]} (Cauchemar).</p>
    <h3>Étoiles et modules</h3>
    ${flow([{ ic: 'shard', num: '10', t: 'éclats', d: 'histoire, salle, passe, boutique' }, { ic: 'star', num: '+1★', t: 'étoile', d: 'jusqu\'à 5★ = +10 %', c: '#ffe27a' }])}
    ${flow([{ ic: 'powder', num: '50', t: 'poudres', d: 'raids, passe' }, { ic: 'module', num: '1', t: 'module', d: '2 par carte, stats différentes', c: '#2fd39a' }])}`);
}

function shopCalc() {
  const S = ECO.shop;
  return sec('Château', 'Boutique de saison', `<div class="vz-tiles">
      ${tile('ticket', S.ticket.p, `pièces · <b>ticket d'Abysse</b> · max ${S.ticket.max}`, '#2fd39a')}
      ${tile('shard', S.shard.p, `pièces · <b>éclat d'étoile</b> · max ${S.shard.max}`, '#ffe27a')}
      ${tile('cycle', S.reset.p, `pièces · <b>reset de module</b> · max ${S.reset.max}`, '#9a6bff')}
      ${tile('castle', fmt(SHOP_TOTAL), `pièces pour tout acheter · record ≈ chambre <b>${roomForCoins(SHOP_TOTAL)}</b>`, '#ff3b54', true)}</div>
    <p class="note">Chaque étage de ton record rapporte 10 pièces + 1 tous les 5 étages.</p>
    <div class="row" style="gap:14px;margin-top:10px"><div style="flex:0 1 200px"><label for="v3best">Ton record</label><input id="v3best" type="number" min="0" value="100"></div></div>
    <div id="v3gauge"></div>
    <div class="vz-tiles" id="v3buy"></div>`);
}
function bindShop(root) {
  const q = s => root.querySelector(s); if (!q('#v3best')) return;
  const f = () => { const c = towerCoinFor(+q('#v3best').value || 0);
    let left = c; const sh = Math.min(ECO.shop.shard.max, Math.floor(left / ECO.shop.shard.p)); left -= sh * ECO.shop.shard.p;
    const tk = Math.min(ECO.shop.ticket.max, Math.floor(left / ECO.shop.ticket.p)); left -= tk * ECO.shop.ticket.p;
    const rs = Math.min(ECO.shop.reset.max, Math.floor(left / ECO.shop.reset.p));
    q('#v3gauge').innerHTML = gauge(c, SHOP_TOTAL, `<b>${fmt(c)}</b> pièces`, c >= SHOP_TOTAL ? 'tout est achetable' : `il manque ${fmt(SHOP_TOTAL - c)}`);
    q('#v3buy').innerHTML = tile('shard', sh, `éclats (${Math.floor(sh / ECO.starShards)}★)`, '#ffe27a') + tile('ticket', tk, 'tickets d\'Abysse', '#2fd39a') + tile('cycle', rs, 'resets de module', '#9a6bff'); };
  q('#v3best').addEventListener('input', f); f();
}

export function castleV3() {
  return `<div class="v3">${sec('Château 3.0', 'Ce qui change', tiles([
      ['cycle', 'Saison 4', 'records repartis de <b>0</b>'],
      ['bolt', TYPE_LABEL[todayType()], `<b>type du jour</b> des gardiens aujourd'hui : prends le type qui le bat`, TYPE_COLOR[todayType()], true],
      ['castle', '+30 %', 'pour une carte qui bat le type du jour'],
      ['star', 'Top 3', 'carte exclusive en fin de saison']]) +
    `<h3>Gardiens par chambre</h3>${bars(CASTLE_POINTS.map(p => ({ t: `Chambre ${p[0]}`, v: p[1], max: 2600, lab: `${fmt(p[1])} PV · ${p[2]} ATQ` })))}
    <p class="note">Exemple (jour plante, chambre 97) : avec une carte feu, une équipe passe de 12 à 40 victoires sur 40 dans nos simulations.</p>`)}${castleShopBlock('v3c')}<p class="note"><a href="#guide/acheter">Quoi acheter dans toutes les boutiques →</a></p></div>`;
}

// Étude salle du temps 3.0 (moteur du jeu, gardiens fixes, 02/12/2026) ; « fast » = durée réelle en vitesse ×2 (animations du jeu comprises, 03/12/2026).
export const SALLE = {
  fast: [["Eren Yeager", "Goku ( MUI )", "Majin Vegeta", 13.7], ["Eren Yeager", "Dracule Mihawk", "Ulquiorra Cifer ( Murciélago )", 14.6], ["Eren Yeager", "Majin Vegeta", "Kokushibo", 14.6], ["Eren Yeager", "Majin Vegeta", "Itachi Uchiha", 14.9], ["Goku ( MUI )", "Majin Vegeta", "Itachi Uchiha", 15.1], ["Majin Vegeta", "Itachi Uchiha", "Kokushibo", 15.3], ["Eren Yeager", "Dracule Mihawk", "Boros Second Form", 15.4], ["Eren Yeager", "Goku ( MUI )", "Ulquiorra Cifer ( Murciélago )", 15.4]],
  mods: [["Majin Vegeta", "Itachi Uchiha", "Kokushibo", 15.4, 11.7, ["atk+crit", "hp+spd", "atk+crit"]], ["Eren Yeager", "Higuruma", "Ulquiorra Cifer ( Murciélago )", 16.5, 11.8, ["hp+crit", "atk+crit", "atk+crit"]], ["Eren Yeager", "Goku ( MUI )", "Ulquiorra Cifer ( Murciélago )", 17.0, 12.0, ["atk+crit", "atk+crit", "atk+crit"]], ["Eren Yeager", "Majin Vegeta", "Itachi Uchiha", 16.1, 12.1, ["spd+crit", "atk+crit", "atk+crit"]], ["Eren Yeager", "Dracule Mihawk", "Ulquiorra Cifer ( Murciélago )", 15.0, 12.6, ["hp+atk", "atk+crit", "atk+crit"]], ["Goku ( MUI )", "Majin Vegeta", "Itachi Uchiha", 15.5, 12.8, ["atk+crit", "atk+spd", "atk+spd"]]],
  lr0: [['Majin Vegeta', 'Itachi Uchiha', 'Lelouch Lamperouge'], ['Majin Vegeta', 'Kokushibo', 'Dio Brando'], ['Majin Vegeta', 'Janemba', 'Escanor ( SUN )'], ['Itachi Uchiha', 'Lelouch Lamperouge', 'Cid Kagenou']],
  ur0: [['Thorfinn ( Rage )', 'Luffy ( Snake Man )', 'Qin Shi Huang ( Release )'], ['Thorfinn ( Rage )', 'Luffy ( Snake Man )', 'Asta ( Semi-Démon )'], ['Thorfinn ( Rage )', 'Qin Shi Huang ( Release )', 'Son Gohan ( Ultime )']]
};
const short = n => esc(n.replace(/\s*\(.*$/, '').replace('Dracule ', '').replace('Lamperouge', '').trim());
export function tempsV3() {
  const f = ECO.farm;
  return `<div class="v3">${sec('Salle du temps 3.0', 'Des gardiens fixes', tiles([
      ['heart', fmt(f.hp), 'PV par gardien, <b>quelle que soit ton équipe</b>'],
      ['sword', f.atk, 'd\'attaque par gardien'],
      ['ki', '+' + f.ki, 'KI par victoire', '#f0dcb0', true],
      ['shard', num(f.shard * 100) + ' %', 'de chance d\'éclat d\'étoile', '#ffe27a'],
      ['bolt', TYPE_LABEL[todayType()], 'type du jour', TYPE_COLOR[todayType()]]]))}
  ${sec('Étude 3.0', 'Quelle équipe ?', tiles([
      ['team', '≈ 100 %', '<b>3 LR</b> : 9 505 équipes sur 9 519 gagnent à chaque fois (5★), 1 805 sur 1 812 même à 0★', '#7fc79a', true],
      ['card', '2 600 / 2 600', '<b>100 % Mythiques</b> à 0★ : toutes gagnent (≈ 5 tours)', '#7fc79a'],
      ['skull', '0 / 10', 'l\'ancienne équipe Vegeta · Mai Zenin · Akira Hayama', '#ff3b54']]) +
    `<h3>Les plus rapides en temps réel (vitesse ×2, animations comprises)</h3>${bars(SALLE.fast.map(t => ({ t: t.slice(0, 3).map(short).join(' · '), v: t[3], max: 20, lab: num(t[3]) + ' s', c: 'var(--blood2)' })))}
    <p class="note">Durée d'un combat en vitesse ×2, sans assist, LR à 5★, avec les animations du jeu (moteur et cinématiques du jeu 3.0, 9 519 équipes de 3 LR testées puis les 60 meilleures rejouées 10 fois, 10 victoires sur 10). Le relancement entre deux combats ajoute environ 2 à 3 s. Vegeta finit en peu de tours mais ses animations sont longues : seul compte le temps réel.</p>
    <h3>Avec des modules</h3>
    <table class="tbl"><thead><tr><th>Équipe et modules</th><th class="n">Sans</th><th class="n">Avec</th></tr></thead><tbody>${SALLE.mods.map(t => `<tr><td>${t.slice(0, 3).map((n, i) => `${short(n)} <span class="small mute">(${t[5][i].split('+').map(k => ({ hp: 'PV', atk: 'ATQ', spd: 'VIT', crit: 'CRIT' }[k])).join(' + ')})</span>`).join(' · ')}</td><td class="n">${num(t[3])} s</td><td class="n"><b>${num(t[4])} s</b></td></tr>`).join('')}</tbody></table>
    <p class="note">Meilleurs modules trouvés carte par carte (10 combats par réglage, vitesse ×2), puis l'équipe complète rejouée 10 fois. Le plus souvent : <b>ATQ + critique</b> sur les cartes qui tapent, VIT pour jouer plus tôt. Gain : 1 à 5 s par combat.</p>
    <h3>Ce que ça rapporte</h3>
    ${(() => { const kpm = sec2 => Math.round(f.ki * 60 / (sec2 + 2.5)); const best = SALLE.fast[0][3]; return gauge(kpm(best), kpm(10), `La plus rapide (${num(best)} s) : <b>≈ ${kpm(best)} KI / min</b>`, `une équipe moyenne (≈ 27 s) : ≈ ${kpm(27)} KI / min`, kpm(27)); })()}
    <p>Toutes les équipes de 3 LR gagnent, mais la durée change tout : <b>une équipe rapide rapporte presque deux fois plus</b> qu'une équipe moyenne. Pas d'assist : d'après les joueurs, il fait perdre environ 5 s par combat.</p>
    <p class="note">Exemples de LR à 0★ : ${SALLE.lr0.map(t => t.map(short).join(' · ')).join(' ; ')}. Mythiques : ${SALLE.ur0.map(t => t.map(short).join(' · ')).join(' ; ')}.</p>`)}</div>`;
}
export function raidsV3() {
  return `<div class="v3">${sec('Raids 3.0', 'Garanti chaque semaine', merge([
      { ic: 'sword', num: '24', t: 'niveaux de raid', d: '1re victoire de la semaine sur chacun' },
      { ic: 'castle', num: '10', t: 'mondes de raid', d: '1re victoire de la semaine dans chacun' }],
      { ic: 'gift', num: '24 + 10', t: 'poudres + tickets d\'Abysse', d: 'remis à zéro le lundi' }) +
    flow([{ ic: 'powder', num: '50', t: 'poudres', d: '= 1 module' }, { ic: 'ticket', num: '1', t: 'ticket', d: '= 1 entrée en Abysse', c: '#2fd39a' }, { ic: 'pass', t: 'missions du passe', d: 'raids comptés aussi', c: '#9a6bff' }]))}</div>`;
}
export function maj3Page(m) {
  m.innerHTML = `<div class="v3">${hero({ eyebrow: 'Nouveautés', title: 'La mise à jour 3.0', lead: 'Vitesse, types, Abysse, modules, château et salle du temps revus, passe de combat.', jp: '覚醒', img: PORTRAIT.aizen, tag: 'Version 3.0', facts: [['7', 'types'], ['3', 'phases d\'Abysse'], ['50', 'niveaux de passe']] })}
    ${combatBlock()}${typeWheel()}${modesBlock()}</div>${castleV3()}${tempsV3()}${raidsV3()}`;
  bindV3(m);
}
export function tempsPage(m) { m.innerHTML = `<div class="v3">${hero({ eyebrow: 'Salle du temps · 3.0', title: 'Salle du temps', lead: 'Des gardiens fixes : n\'importe quelle équipe de 3 LR gagne. C\'est la durée du combat qui fixe le gain.', jp: '時の間', img: PORTRAIT.vegeta, tag: 'Farm', facts: [['+' + ECO.farm.ki, 'KI / victoire'], ['≈ ' + Math.round(ECO.farm.ki * 60 / (SALLE.fast[0][3] + 2.5)), 'KI / min max'], [fmt(ECO.farm.hp), 'PV gardien']] })}</div>` + tempsV3(); bindV3(m); }
export function castlePage(m) { m.innerHTML = `<div class="v3">${hero({ eyebrow: 'Château de l\'infini · saison 4', title: 'Château 3.0', lead: 'Type du jour, gardiens plus durs, pièces pour la boutique de saison.', jp: '無限城', img: PORTRAIT.madara, tag: 'Saison 4', facts: [['+30 %', 'type du jour'], ['2 750', 'pièces boutique'], ['Top 3', 'carte exclusive']] })}</div>` + castleV3() + raidsV3(); bindV3(m); }
export function bindV3(m) { bindTypeWheel(m); bindShop(m); bindCastleShop(m, 'v3c'); }
