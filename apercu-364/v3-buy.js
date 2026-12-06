// Brigade Fantôme : « Quoi acheter ? » (MAJ 3.0) : que faire des pièces du château et des récompenses (éclats, poudres, tickets, modules, resets).
// Chiffres du code du jeu 3.0 : ECO.shop (prix et limites par saison du château), ECO.starShards = 10, CARD_STAR_BONUS [0,1,3,5,7,10],
// towerCoinFor (pièces = somme de 10 + floor(étage/5) jusqu'au record), ABYSS.reward. Seule boutique de récompenses du jeu : celle du château (tower-shop.js).
import { tile, flow, gauge, mech, sec, podium, profiles, fmt, hero, PORTRAIT, IC } from './v3-viz.js';
import { savedTeam, rateTeam } from './v3-abyss.js?v=367s';

export const SHOP = { ticket: { p: 150, max: 6 }, shard: { p: 25, max: 50 }, reset: { p: 100, max: 6 } };
export const SHOP_ALL = SHOP.ticket.p * SHOP.ticket.max + SHOP.shard.p * SHOP.shard.max + SHOP.reset.p * SHOP.reset.max; // 2 750
export function coinsFor(best) { let s = 0; for (let f = 1; f <= Math.max(0, Math.min(100000, Math.floor(+best || 0))); f++) s += 10 + Math.floor(f / 5); return s; }
const roomFor = c => { let f = 0; while (coinsFor(f) < c) f++; return f; };
const BEST_P = 59; // Lelouch / Frieren / Hashirama, 71 victoires sur 120 (moteur 3.0)
const SEUIL = 40;
const num = x => String(x).replace('.', ',');
const myRate = () => { try { const v = +localStorage.bf_abyss_rate; return v >= 0 && v <= 100 ? Math.round(v) : null; } catch (e) { return null; } };

// Ordre de la boutique du château selon le % de victoire de ton équipe en Abysse.
export function castleOrder(p) {
  const ev = Math.round(p / 100 * 10000), mod = num((p / 100 * 6).toFixed(1));
  const shard = { ic: 'shard', t: 'Éclats d\'étoile', why: '25 pièces · 10 = 1★ · 5★ = <b>+10 %</b> PV et ATQ, pour tous les modes, à vie', c: '#ffe27a' };
  const ticket = { ic: 'ticket', t: 'Tickets d\'Abysse', why: `150 pièces · à ${p} % : <b>≈ ${fmt(ev)} KI + ${num((p / 100).toFixed(2))} module</b> par ticket (6 tickets ≈ ${mod} modules)`, c: '#2fd39a' };
  const reset = { ic: 'cycle', t: 'Reset de module', why: '100 pièces · seulement pour <b>corriger</b> un module mal posé (les modules retirés sont perdus)', c: '#9a6bff' };
  return p >= SEUIL ? [ticket, shard, reset] : [shard, ticket, reset];
}
const short = n => String(n).replace(/\s*\(.*$/, '').trim();
export function castleShopBlock(id = 'cs') {
  const p0 = myRate() ?? SEUIL, team = savedTeam();
  return sec('Boutique du château', 'À acheter en priorité', `
    <div class="vz-ask">
      <div class="q"><label for="${id}R"><span class="qn">1</span>Ton record au château</label>
        <p class="help">La chambre la plus haute que tu as atteinte cette saison. Dans le jeu : <b>Château de l'infini → Record</b>.</p>
        <div class="in"><input id="${id}R" type="number" min="0" max="100000" value="100" inputmode="numeric"><span>chambre</span></div></div>
      <div class="q"><label for="${id}P"><span class="qn">2</span>Tes chances de battre Ulquiorra en Abysse</label>
        <p class="help">Tu ne sais pas ? Clique sur <b>Tester mon équipe</b> : on simule 200 combats dans le mode test Abysse et on remplit la case.</p>
        <div class="in"><input id="${id}P" type="number" min="0" max="100" value="${p0}" inputmode="numeric"><span>%</span><button type="button" class="btn primary small" id="${id}T">Tester mon équipe</button></div>
        <p class="help small" id="${id}Tm">Équipe testée : <b>${team.map(x => short(x.name) + (x.stars ? ' ' + x.stars + '★' : '')).join(' · ')}</b> · <a href="#guide/abysse-test">changer d'équipe</a></p></div>
    </div>
    <div class="vz-why"><span class="ttl">Pourquoi on te demande ça</span>
      <div class="vz-flow">
        <div class="vz-step" style="--c:#f0dcb0"><span class="ic">${IC.castle}</span><b>Ton record</b><span>fixe tes pièces de la saison</span></div><span class="vz-arrow">→</span>
        <div class="vz-step" style="--c:#f0dcb0"><span class="ic">${IC.ki}</span><b>Ton budget</b><span>10 pièces + 1 tous les 5 étages, par étage</span></div></div>
      <div class="vz-flow">
        <div class="vz-step" style="--c:#2fd39a"><span class="ic">${IC.skull}</span><b>Tes chances</b><span>en Abysse</span></div><span class="vz-arrow">→</span>
        <div class="vz-step" style="--c:#2fd39a"><span class="ic">${IC.ticket}</span><b>≥ ${SEUIL} %</b><span>les tickets sont rentables : ils passent en 1er</span></div><span class="vz-arrow" style="font-size:13px;letter-spacing:.2em;color:var(--mute)">OU</span>
        <div class="vz-step" style="--c:#ffe27a"><span class="ic">${IC.shard}</span><b>&lt; ${SEUIL} %</b><span>les éclats d'abord</span></div></div></div>
    <div id="${id}Pod" data-vzs></div><div id="${id}G" data-vzs></div><div class="vz-tiles" id="${id}Buy" data-vzs></div>
    <p class="note">Limites par saison du château : ${SHOP.ticket.max} tickets, ${SHOP.shard.max} éclats, ${SHOP.reset.max} resets. Tout acheter : ${fmt(SHOP_ALL)} pièces (record ≈ chambre ${roomFor(SHOP_ALL)}).</p>`);
}
export function bindCastleShop(root, id = 'cs') {
  const P = root.querySelector('#' + id + 'P'), R = root.querySelector('#' + id + 'R'); if (!P || !R) return;
  const draw = () => { const p = Math.max(0, Math.min(100, +P.value || 0)), order = castleOrder(p), c = coinsFor(+R.value || 0);
    root.querySelector('#' + id + 'Pod').innerHTML = podium(order, [
      p < SEUIL ? `Tickets : ton équipe gagne <b>${p} %</b> (moins de ${SEUIL} %) : un ticket perdu ne rapporte rien. Garde tes pièces pour les éclats et utilise d'abord les 10 tickets gratuits des raids.` : `Éclats : pas sur une carte que tu ne joues pas ; une LR à 5★ ne gagne que +10 %.`,
      'Resets : jamais « au cas où » : chaque reset efface les 2 modules de la carte.',
      'Rien du tout si un objet est déjà à sa limite de la saison.']);
    let left = c; const got = {};
    for (const x of order) { const k = x.ic === 'shard' ? 'shard' : x.ic === 'ticket' ? 'ticket' : 'reset'; if (k === 'reset') { got.reset = 0; continue; } const n = Math.min(SHOP[k].max, Math.floor(left / SHOP[k].p)); got[k] = n; left -= n * SHOP[k].p; }
    root.querySelector('#' + id + 'G').innerHTML = gauge(c, SHOP_ALL, `<b>${fmt(c)}</b> pièces pour un record de ${fmt(+R.value || 0)}`, c >= SHOP_ALL ? 'toute la boutique' : `il manque ${fmt(SHOP_ALL - c)}`);
    root.querySelector('#' + id + 'Buy').innerHTML = tile('shard', got.shard || 0, `éclats (${Math.floor((got.shard || 0) / 10)}★)`, '#ffe27a') + tile('ticket', got.ticket || 0, 'tickets d\'Abysse', '#2fd39a') + tile('ki', fmt(left), 'pièces en réserve (resets si besoin)', '#9b928a'); };
  P.addEventListener('input', draw); R.addEventListener('input', draw); draw();
  const T = root.querySelector('#' + id + 'T'), Tm = root.querySelector('#' + id + 'Tm');
  if (T) T.onclick = async () => { const team = savedTeam(), old = Tm.innerHTML; T.disabled = true; T.textContent = 'Simulation… 0 %';
    try { const r = await rateTeam(team, 12, k => { T.textContent = 'Simulation… ' + Math.round(k * 100) + ' %'; }); P.value = r.p; draw();
      Tm.innerHTML = `<b>${r.w} victoires sur ${r.n}</b> pour ${team.map(x => short(x.name)).join(' · ')} · <a href="#guide/abysse-test">changer d'équipe</a>`; }
    catch (e) { Tm.innerHTML = 'Simulation impossible : ' + e.message + ' · ' + old; }
    T.disabled = false; T.textContent = 'Tester mon équipe'; };
}

function rewardsBlock() {
  return sec('Tes récompenses', 'Que faire de chaque ressource', mech([
    ['shard', 'Éclats → étoiles', '10 éclats = 1★. Mets-les sur les cartes de ton équipe principale, jusqu\'à 5★ (+10 %) avant d\'en monter une autre.', '#ffe27a'],
    ['powder', 'Poudres → modules', '50 poudres = 1 module. Fabrique dès que tu as 50 : un module (+13 % ou +25 %) vaut plus que 5★.', '#d8d0c4'],
    ['module', 'Modules', 'Sur tes cartes jouées. LR, EX, TRS : vitesse (+25 %) ou critique (+25). Les autres : PV ou ATQ (+13 %). 2 par carte, stats différentes.', '#2fd39a'],
    ['ticket', 'Tickets d\'Abysse', `Passe d'abord au mode test : à moins de ${SEUIL} %, mets-les de côté ; à ${SEUIL} % ou plus, utilise-les.`, '#2fd39a'],
    ['cycle', 'Resets', 'Seulement pour corriger un module mal placé : les 2 modules de la carte sont perdus.', '#9a6bff'],
    ['castle', 'Pièces du château', 'Budget de la saison selon ton record : vide la boutique dans l\'ordre ci-dessus avant la fin de saison.', '#f0dcb0']]));
}

function calcBase() {
  return sec('Base de calcul', 'Pourquoi cet ordre', `<div class="vz-calc">
    <div class="box"><span class="kicker">Éclats</span><div class="eq">10 éclats = 1★</div><span>5★ = <b>+10 %</b> PV et ATQ (+1, +3, +5, +7, +10 %). Gain <b>permanent</b>, valable dans tous les modes. 50 éclats = 1 250 pièces.</span></div>
    <div class="box"><span class="kicker">Ticket d'Abysse</span><div class="eq">p × (10 000 KI + 1 module + 1/10 LR)</div><span>p = ton % de victoire au mode test. Meilleure équipe simulée : <b>${BEST_P} %</b> ≈ 5 900 KI + 0,59 module par ticket. Rentable à partir de <b>≈ ${SEUIL} %</b>.</span></div>
    <div class="box"><span class="kicker">Reset de module</span><div class="eq">corriger, pas tenter</div><span>Retire les 2 modules d'une carte, qui sont perdus. Seulement pour réparer un module mal placé.</span></div>
    <div class="box"><span class="kicker">Pièces du château</span><div class="eq">Σ (10 + étage / 5)</div><span>Chaque étage de ton record de la saison rapporte 10 pièces + 1 tous les 5 étages : record 50 ≈ ${fmt(coinsFor(50))}, 100 ≈ ${fmt(coinsFor(100))}, 125 ≈ ${fmt(coinsFor(125))}.</span></div></div>`);
}

export function buyPage(m) {
  m.innerHTML = `<div class="v3">${hero({ eyebrow: 'Récompenses · MAJ 3.0', title: 'Quoi acheter ?', lead: 'Que faire de tes pièces du château et de tes récompenses, dans quel ordre, et pourquoi.', jp: '購入', img: PORTRAIT.madara, tag: 'Boutique', facts: [['2 750', 'pièces pour tout'], ['40 %', 'seuil des tickets'], ['+10 %', 'à 5★']] })}
    ${sec('En bref', 'L\'ordre typique', flow([
      { ic: 'sword', num: '0', t: 'Raids chaque semaine', d: 'gratuit : 24 poudres + 10 tickets', c: '#ff3b54' },
      { ic: 'shard', num: '1', t: 'Éclats', d: 'sur ton équipe principale', c: '#ffe27a' },
      { ic: 'ticket', num: '2', t: 'Tickets d\'Abysse', d: `si ton équipe fait ≥ ${SEUIL} %`, c: '#2fd39a' },
      { ic: 'cycle', num: '3', t: 'Resets', d: 'au besoin seulement', c: '#9a6bff' }]) + `<p class="note">Si ton équipe dépasse ${SEUIL} % au mode test, les tickets passent devant les éclats : 6 tickets à ${BEST_P} % ≈ 3,5 modules (+13 % chacun), contre +10 % pour 5★.</p>`)}
    ${castleShopBlock('cs')}
    ${rewardsBlock()}
    ${calcBase()}
    ${sec('Selon ton profil', 'Ton parcours', profiles([
      { t: 'Débutant', sub: `record < 60 · Abysse < 20 %`, c: '#7fc79a', steps: ['Raids chaque semaine (poudres, tickets).', 'Boutique du château : <b>éclats</b> sur ta carte principale.', 'Poudres : 1er module dès 50.', 'Tickets d\'Abysse : mode test d\'abord, n\'en achète pas.'] },
      { t: 'Milieu de jeu', sub: `record 60-125 · Abysse 20-40 %`, c: '#e9b44c', steps: ['Raids + histoire Difficile/Cauchemar (éclats chaque semaine).', 'Boutique : <b>éclats</b> jusqu\'à 5★ sur 1 ou 2 cartes clés.', 'Modules sur l\'équipe principale.', 'Tickets gratuits des raids en Abysse dès que ton équipe atteint 40 %.'] },
      { t: 'Fin de jeu', sub: `record ≥ ${roomFor(SHOP_ALL)} · Abysse ≥ 40 %`, c: '#ff3b54', steps: ['<b>6 tickets d\'Abysse</b> chaque saison.', 'Puis les <b>50 éclats</b>.', 'Resets seulement pour corriger un module.', 'Modules : vitesse et critique sur les LR, PV ou ATQ ailleurs.'] }]))}</div>`;
  bindCastleShop(m, 'cs');
}
