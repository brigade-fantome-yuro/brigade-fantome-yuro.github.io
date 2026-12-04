// Brigade Fantôme : Abysse (MAJ 3.0 de YURO) : fiche complète d'Ulquiorra et mode test (combats simulés avec le moteur du jeu 3.0, sans ticket).
// Chiffres relevés dans le code du jeu 3.0 (abyss-rules.js, eco-rules.js, battle-pass-rules.js) le 01/12/2026.
import { tile, tiles, flow, merge, bars, mech, sec, hero, PORTRAIT } from './v3-viz.js';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.round(n).toLocaleString('fr-FR');
const TL = { feu: 'Feu', plante: 'Plante', eau: 'Eau', roche: 'Roche', ombre: 'Ombre', sang: 'Sang', lumiere: 'Lumière' };
const TC = { feu: '#ff6a3d', plante: '#5fd36a', eau: '#4aa8ff', roche: '#c49a6c', ombre: '#9a6bff', sang: '#e0334a', lumiere: '#ffe27a' };
const chip = t => t ? `<span class="chip" style="background:${TC[t]}22;border:1px solid ${TC[t]};color:${TC[t]}">${TL[t]}</span>` : '';
const CAT = { degats: 'Dégâts', polyvalence: 'Polyvalence', stunner: 'Stunner', tank: 'Tank', healer: 'Healer' };

// ABYSS du jeu 3.0
export const ABYSS = {
  name: 'Ulquiorra Cifer',
  phases: [
    { hp: 2000, atk: 230, spd: 112, crit: 10, type: 'ombre', hierro: 6 },
    { hp: 2600, atk: 240, spd: 118, crit: 12, type: 'sang', hierro: 6 },
    { hp: 3400, atk: 300, spd: 122, crit: 15, type: 'lumiere', hierro: 0 }],
  reward: { ki: 10000, modules: 1, frags: 1, need: 10 },
  enrage: 0.05, wipeTurn: 10, crumble: 0.15, regen: 0.05, steal: 10, stealMax: 3, despairMax: 3, videMax: 3,
  hierroCut: 0.5, brokenBonus: 1.25, eyeCut: 0.6, brokenTurns: 2
};
// Étude Abysse (moteur 3.0, 120 combats par équipe, jeu simple : technique dès qu'elle est prête, sinon attaque).
// Équipes conseillées : % mesurés par LE STRATÈGE (02/12 soir, 8 combats chacune, 5★, sans aide), aucune IA simple.
export const ABYSS_TEAMS = [
  { t: ['Shinra Kusakabe', 'Lelouch Lamperouge', 'Rimuru Tempest'], w: 7, n: 8 },
  { t: ['Lelouch Lamperouge', 'Xebec', 'Genryuusai Yamamoto'], w: 7, n: 8 },
  { t: ['Lelouch Lamperouge', 'Frieren ( Black Hole )', 'Hashirama Senju'], w: 6, n: 8 },
  { t: ['Shinra Kusakabe', 'Lelouch Lamperouge', 'Frieren ( Black Hole )'], w: 6, n: 8 },
  { t: ['Aizen ( Hōgyoku )', 'Alucard', 'Lelouch Lamperouge'], w: 3, n: 8 }];
const teamPct = x => x.p != null ? x.p : Math.round(x.w / x.n * 100);
const BEATEN_BY = { ombre: 'lumiere', sang: 'ombre', lumiere: 'sang' }; // type qui bat la phase
const BEATS = { ombre: 'sang', sang: 'lumiere', lumiere: 'ombre' };     // type que la phase bat

const PH_NAME = ['Ulquiorra', 'Murciélago', 'Segunda Etapa'];
const PH_MOVES = [
  ['<b>BALA</b> 60 % sur une cible', '<b>CERO</b> 110 %, <b>143 %</b> sur ta plus grosse attaque', 'Insensible aux contrôles tant que le Hierro tient'],
  ['En entrant : tes bonus effacés, <b>−10 % PV max</b>', '<b>CERO OSCURAS</b> 110 % sur toute l\'équipe (toutes les 4 manches)', '<b>LUZ DE LA LUNA</b> 130 %, vole <b>10 de vitesse</b> aux cartes Lumière', '<b>Régénère 5 %</b> par manche, sauf critique ou technique Ombre'],
  ['En entrant : <b>−15 % PV</b> actuels', '<b>Rage</b> : +5 % d\'ATQ par manche', '<b>LANZA</b> annoncée : 300 % + 50 % sur les autres', '<b>LÁTIGO</b> 70 % sur l\'équipe + Désespoir (−10 % ATQ)', 'Sous 15 % : <b>DERNIER CERO</b> 200 %', '<b>Manche 10 : équipe K.O.</b>']];
function phaseCard(k) {
  const p = ABYSS.phases[k], c = TC[p.type];
  const pips = p.hierro ? `<div class="small">Hierro ${'◆'.repeat(p.hierro)}</div>` : '<div class="small mute">Pas de Hierro</div>';
  return `<div class="vz-ph" style="--c:${c}"><div class="top"><span class="n">${k + 1}</span>${chip(p.type)}</div><h3>${PH_NAME[k]}</h3>
    ${bars([{ t: 'PV', v: p.hp, max: 3400, c }, { t: 'ATQ', v: p.atk, max: 300, c }, { t: 'Vitesse', v: p.spd, max: 125, c }, { t: 'Critique', v: p.crit, max: 15, lab: p.crit + ' %', c }])}${pips}
    <div class="weak">Faible contre ${chip(BEATEN_BY[p.type])} · frappe fort ${chip(BEATS[p.type])}</div>
    <ul>${PH_MOVES[k].map(x => `<li>${x}</li>`).join('')}</ul></div>`;
}

export function abyssGuide() {
  const R = ABYSS.reward;
  return `<div class="v3">${hero({ eyebrow: 'Abysse · MAJ 3.0', title: 'Ulquiorra Cifer', lead: 'Un boss en 3 phases, à battre d\'affilée. <a href="#guide/abysse-test">Tester ton équipe sans ticket →</a>', jp: '深淵', img: PORTRAIT.ulquiorra, tag: '4e Espada', facts: [['3', 'phases'], ['8 000', 'PV en tout'], ['10 000', 'KI à la clé']] })}
  ${sec('Le combat', 'Un ticket, trois phases', flow([
      { ic: 'ticket', num: '1', t: 'ticket', d: 'retiré dès l\'entrée', c: '#2fd39a' },
      { ic: 'skull', num: '3', t: 'phases d\'affilée', d: 'ses PV remontent, pas les tiens', c: '#9a6bff' },
      { ic: 'gift', t: 'Victoire', d: 'récompenses ci-dessous', c: '#ffe27a' }]) +
    tiles([['ki', fmt(R.ki), 'KI', '#f0dcb0'], ['module', '+' + R.modules, 'module', '#2fd39a'], ['card', `${R.frags} / ${R.need}`, 'morceau : <b>10 = Ulquiorra (Murciélago) LR</b>', '#ffe27a', true], ['skull', '0', 'en cas de <b>défaite</b> : ticket perdu, rien gagné', '#ff3b54']]))}
  ${sec('Tickets', 'Comment en avoir', merge([
      { ic: 'sword', num: '10 / sem.', t: 'Raids', d: '1 par monde de raid et par semaine' },
      { ic: 'castle', num: '6 / saison', t: 'Boutique du château', d: '150 pièces le ticket' },
      { ic: 'pass', num: '10', t: 'Passe de combat', d: 'voie gratuite · <a href="#guide/passe">voir</a>' }],
      { ic: 'ticket', t: 'Ticket d\'Abysse', d: '1 entrée', c: '#2fd39a' }))}
  <div class="card section"><span class="kicker">Ulquiorra</span><h2>Les 3 phases</h2><div class="vz-tl">${ABYSS.phases.map((_, k) => phaseCard(k)).join('')}</div>
    <p class="note">Il joue à son rang de vitesse : seules tes cartes plus rapides passent avant lui.</p></div>
  ${sec('Mécaniques', 'À connaître', mech([
      ['shield', 'Hierro (phases 1-2)', '−50 % de dégâts subis. Chaque coup retire 1 point (2 avec avantage de type, 0 avec désavantage), ×2 pour une technique.', '#e9b44c'],
      ['bolt', 'Hierro brisé', 'À 0 : étourdi, +25 % de dégâts, sensible aux contrôles pendant 2 manches.', '#7fc79a'],
      ['eye', 'Œil du vide', '3 attaques d\'affilée : la carte fait −40 % et devient sa cible. Une technique efface.', '#9a6bff'],
      ['wave', 'Résonance du vide', '4 actions du même type : Cero 250 % sur ces cartes + Vide (+15 % de dégâts subis).', '#ff3b54'],
      ['shield', 'Provocation', 'La technique d\'un Tank l\'oblige à viser ce Tank jusqu\'à la fin de la manche.', '#4aa8ff'],
      ['cycle', 'Échanges', 'Une technique d\'échange échoue sur le Hierro et repart en recharge 4 tours.', '#9b928a'],
      ['skull', 'Dernier Cero', 'Sous 15 % de ses PV en phase 3, Ulquiorra s\'effrite et lance aussitôt un Cero sur toute l\'équipe (≈ 1 600 dégâts) : garde le Miroir de Lelouch pour ce moment et lance-le dès qu\'il passe sous 30 %.', '#ff3b54'],
      ['heart', 'Aide (assist)', 'La meilleure aide en Abysse est un Soigneur (+20 % des PV max d\'un allié, 2 fois) : environ +3 points de victoire en simulation. Appelle-la quand un allié passe sous 45 %.', '#7fc79a']]))}
  ${sec('Équipes', 'Conseillées', bars(ABYSS_TEAMS.map(x => ({ t: x.t.map(n => esc(n.replace(/\s*\(.*$/, ''))).join(' · '), v: teamPct(x), max: 100, lab: '≈ ' + teamPct(x) + ' % (Stratège, ' + x.w + '/' + x.n + ')', c: 'var(--blood2)' }))) +
    `<div class="vz-tiles">${tile('speed', '125', '<b>Lelouch</b> (Ombre) : le plus rapide, Miroir. Dans toutes les meilleures.', '#9a6bff', true)}${tile('shield', 'Black Hole', '<b>Frieren</b> (Lumière) : renvoie tout ce qui la vise.', '#ffe27a')}</div>
    <div class="vz-flow">${[0, 1, 2].map(k => `${k ? '<span class="vz-arrow">→</span>' : ''}<div class="vz-step" style="--c:${TC[BEATEN_BY[ABYSS.phases[k].type]]}"><b>Phase ${k + 1}</b><span>prends ${chip(BEATEN_BY[ABYSS.phases[k].type])}</span></div>`).join('')}</div>
    <p class="note">Moteur du jeu 3.0, cartes à 0★ sans module, jeu simple. Étoiles, modules et bon timing font monter ces chances.</p>`)}</div>`;
}

export function abyssPage(m) { m.innerHTML = abyssGuide(); }

// ---------- Mode test ----------
let W = null, seq = 0; const wait = new Map();
const call = (msg, onProg) => { if (!W) { W = new Worker('abyss-worker.js?v=366b'); W.onmessage = ({ data }) => { const f = wait.get(data.id); if (!f) return; if (data.prog != null) { f.p && f.p(data.prog); return; } wait.delete(data.id); data.err ? f.ko(new Error(data.err)) : f.ok(data.r); }; }
  return new Promise((ok, ko) => { const id = ++seq; wait.set(id, { ok, ko, p: onProg }); W.postMessage({ ...msg, id }); }); };

// Équipe enregistrée au mode test (ou la meilleure équipe simulée) et simulation de N combats : utilisé par « Quoi acheter ? ».
export function savedTeam() { try { const t = JSON.parse(localStorage.bf_abyss_team || '[]'); if (Array.isArray(t) && t.length === 3 && t.every(x => x && x.name)) return t; } catch (e) { /* rien */ } return ABYSS_TEAMS[0].t.map(name => ({ name, stars: 0 })); }
export async function rateTeam(team, n = 12, onProg) { const r = await call({ kind: 'rate', strat: true, team, n: Math.min(24, n), seed: (Math.random() * 1e9) | 0 }, onProg); const p = Math.round(r.w / r.n * 100); try { localStorage.bf_abyss_rate = String(p); } catch (e) { /* rien */ } return { p, ...r }; }
export async function abyssTestPage(m) {
  m.innerHTML = `<div class="v3">${hero({ eyebrow: 'Abysse · simulation', title: 'Mode test Abysse', lead: 'Choisis 3 cartes et leurs étoiles, lance des combats contre Ulquiorra simulés avec le moteur du jeu 3.0. Aucun ticket dépensé. <a href="#guide/abysse-equipe">Trouver ma meilleure équipe →</a>', jp: '試練', img: PORTRAIT.lelouch, tag: 'Simulation' })}
    <div class="card section"><h2>Ton équipe</h2><div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px"><span class="small mute">Équipes conseillées :</span>${ABYSS_TEAMS.map((x, i) => `<button class="btn ghost small" data-abt="${i}">${x.t.map(n => esc(n.split(' (')[0].split(' ')[0])).join(' · ')} (≈ ${teamPct(x)} %)</button>`).join('')}</div><div id="abPick" class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr))"><div class="empty">Chargement du moteur 3.0…</div></div>
      <p class="small mute" id="abRule" style="margin-top:8px">Règle 3.0 : une seule carte par catégorie de technique (les types peuvent se répéter).</p>
      <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
        <div><label for="abN">Combats joués par le Stratège</label><select id="abN"><option>6</option><option selected>12</option><option>24</option></select></div>
        <button class="btn primary" id="abGo" disabled>Lancer les combats</button><button class="btn ghost" id="abOne" disabled>Rejouer un combat pas à pas</button></div>
      <div id="abOut" style="margin-top:12px"></div></div>
    <div class="card section" id="abRep" style="display:none"></div>
    ${sec('Comment ça marche', 'La simulation', mech([['bolt', 'Ton équipe', 'Joue en auto : spéciales et techniques dès qu\'elles sont prêtes, soin quand il faut, sinon attaque.', '#7fc79a'], ['skull', 'Ulquiorra', 'Joue exactement comme dans le jeu (moteur 3.0).', '#9a6bff'], ['ticket', 'Gratuit', 'Aucun ticket dépensé. Modules non comptés ; un vrai joueur peut faire un peu mieux.', '#2fd39a']]))}</div>`;
  let data;
  try { data = await call({ kind: 'cards' }); } catch (e) { m.querySelector('#abPick').innerHTML = `<div class="empty">Moteur indisponible : ${esc(e.message)}</div>`; return; }
  const cards = data.cards.sort((a, b) => (a.r === 'Secret' ? 0 : 1) - (b.r === 'Secret' ? 0 : 1) || a.n.localeCompare(b.n, 'fr'));
  const byName = new Map(cards.map(c => [c.n.toLowerCase(), c]));
  const label = c => `${c.n} (${c.r === 'Secret' ? 'LR' : c.r === 'Mythique' ? 'UR' : c.r})`;
  const byLabel = new Map(cards.map(c => [label(c).toLowerCase(), c]));
  let saved = []; try { saved = JSON.parse(localStorage.bf_abyss_team || '[]'); } catch (e) { /* rien */ }
  const def = ABYSS_TEAMS[0].t;
  const pick = m.querySelector('#abPick');
  pick.innerHTML = `<datalist id="abList">${cards.map(c => `<option value="${esc(label(c))}">`).join('')}</datalist>` + [0, 1, 2].map(k => {
    const s = saved[k] || {}, c = byName.get(String(s.name || def[k]).toLowerCase()) || cards[k];
    return `<div class="ab-slot" data-k="${k}"><label>Carte ${k + 1}</label><input list="abList" class="abC" value="${esc(c ? label(c) : '')}" autocomplete="off">
      <div class="row" style="gap:6px;margin-top:6px;align-items:center"><label class="small mute" style="margin:0">Étoiles</label><select class="abS">${[0, 1, 2, 3, 4, 5].map(n => `<option value="${n}" ${(+s.stars || 0) === n ? 'selected' : ''}>${n}★ (+${[0, 1, 3, 5, 7, 10][n]} %)</option>`).join('')}</select></div>
      <div class="small abI" style="margin-top:6px"></div></div>`; }).join('');
  const team = () => [...pick.querySelectorAll('.ab-slot')].map(el => { const v = el.querySelector('.abC').value.trim().toLowerCase(); const c = byLabel.get(v) || byName.get(v); return c ? { name: c.n, id: c.id, stars: +el.querySelector('.abS').value, c } : null; });
  const go = m.querySelector('#abGo'), one = m.querySelector('#abOne'), out = m.querySelector('#abOut'), rule = m.querySelector('#abRule');
  const refresh = () => {
    const t = team(); pick.querySelectorAll('.ab-slot').forEach((el, k) => { const c = t[k]?.c; el.querySelector('.abI').innerHTML = c ? `${c.img ? `<img src="${esc(c.img)}" alt="" loading="lazy" style="width:44px;height:62px;object-fit:cover;border-radius:6px;float:left;margin-right:8px">` : ''}${(c.t || []).map(chip).join(' ')} <span class="chip">${CAT[c.k] || 'Sans catégorie'}</span>` : '<span class="mute">Carte introuvable</span>'; });
    const ok = t.every(Boolean), ids = ok ? t.map(x => x.id) : [], dup = new Set(ids).size !== ids.length;
    const cats = ok ? t.map(x => x.c.k).filter(Boolean) : [], clash = cats.find((k, i) => cats.indexOf(k) !== i);
    rule.innerHTML = !ok ? 'Choisis 3 cartes dans la liste.' : dup ? '<span style="color:var(--warn)">Une même carte ne peut pas être prise deux fois.</span>' : clash ? `<span style="color:var(--warn)">Deux cartes « ${CAT[clash]} » : le jeu n'accepte qu'une carte par catégorie de technique.</span>` : 'Équipe valide (une carte par catégorie de technique ; les types peuvent se répéter).';
    const valid = ok && !dup && !clash; go.disabled = one.disabled = !valid;
    if (valid) try { localStorage.bf_abyss_team = JSON.stringify(t.map(x => ({ name: x.name, stars: x.stars }))); } catch (e) { /* rien */ }
    return valid ? t.map(x => ({ id: x.id, name: x.name, stars: x.stars })) : null; };
  pick.addEventListener('input', refresh); pick.addEventListener('change', refresh); refresh();
  m.querySelectorAll('[data-abt]').forEach(b => b.onclick = () => { const x = ABYSS_TEAMS[+b.dataset.abt]; pick.querySelectorAll('.ab-slot').forEach((el, k) => { const c = byName.get(x.t[k].toLowerCase()); if (c) el.querySelector('.abC').value = label(c); el.querySelector('.abS').value = '0'; }); refresh(); });
  go.onclick = async () => { const t = refresh(); if (!t) return; go.disabled = one.disabled = true; const n = +m.querySelector('#abN').value;
    out.innerHTML = '<div class="msg">Combats en cours… <span id="abP">0 %</span></div>';
    try { const r = await call({ kind: 'rate', strat: true, team: t, n, seed: (Math.random() * 1e9) | 0 }, p => { const e = m.querySelector('#abP'); if (e) e.textContent = Math.round(p * 100) + ' %'; });
      const pct = r.w / r.n * 100, L = r.lostAt;
      const lost = r.n - r.w; try { localStorage.bf_abyss_rate = String(Math.round(pct)); } catch (e) { /* rien */ }
      out.innerHTML = tiles([['gift', pct.toFixed(pct < 10 && pct > 0 ? 1 : 0).replace('.', ',') + ' %', `de victoires (<b>${r.w}</b> sur ${r.n})`, pct >= 50 ? '#7fc79a' : '#ff3b54', true], ['clock', r.w ? r.turns.toFixed(1).replace('.', ',') : '—', 'manches par victoire'], ['ticket', lost, 'tickets qu\'auraient coûté les défaites', '#9b928a']]) +
        (lost ? `<h3>Où l'équipe tombe</h3>${bars([1, 2, 3].map(k => ({ t: 'Phase ' + k + ' ' + chip(ABYSS.phases[k - 1].type), v: L[k], max: lost, lab: L[k], c: TC[ABYSS.phases[k - 1].type] })))}` : '') +
        `<p class="note">${pct >= 80 ? 'Équipe solide : tu peux y aller.' : pct >= 40 ? 'Ça passe une fois sur deux environ : chaque défaite coûte un ticket.' : pct > 0 ? 'Victoire rare : adapte les types de chaque phase et les étoiles avant de dépenser un ticket.' : 'Cette équipe ne gagne pas : regarde à quelle phase elle tombe et adapte les types.'} <a href="#guide/acheter">Acheter des tickets ? Voir « Quoi acheter ? » →</a></p>`;
    } catch (e) { out.innerHTML = `<div class="msg">Erreur : ${esc(e.message)}</div>`; }
    refresh(); };
  one.onclick = async () => { const t = refresh(); if (!t) return; one.disabled = true; const rep = m.querySelector('#abRep'); rep.style.display = ''; rep.innerHTML = '<div class="msg">Combat en cours…</div>';
    try { const f = await call({ kind: 'replay', rules: 'strat', team: t, seed: (Math.random() * 1e9) | 0 }); showReplay(rep, f, team()); } catch (e) { rep.innerHTML = `<div class="msg">Erreur : ${esc(e.message)}</div>`; }
    refresh(); };
}

const ACT = { attack: 'attaque', skill: 'technique', ultimate: 'ultime', purple: 'HOLLOW PURPLE', rage: 'RAGE' };
function bar(v, max, col) { const p = max ? Math.max(0, Math.min(100, v / max * 100)) : 0; return `<div style="height:8px;border-radius:6px;background:#2a1f23;overflow:hidden"><div style="height:100%;width:${p}%;background:${col}"></div></div>`; }
function showReplay(el, f, team) {
  const S = f.steps; let k = 0;
  const draw = () => { const st = S[k], s = st.s, B = s.boss;
    el.innerHTML = `<h2>Combat pas à pas <span class="chip ${f.won ? 'ok' : 'red'}" style="margin-left:6px">${f.won ? 'Victoire' : 'Défaite'} en ${S[S.length - 1].s.turn} manches</span></h2>
      <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0"><button class="btn ghost small" data-ab="0">⏮</button><button class="btn ghost small" data-ab="-1">◀</button><span class="small">Action ${k} / ${S.length - 1} · manche ${s.turn}</span><button class="btn ghost small" data-ab="1">▶</button><button class="btn ghost small" data-ab="9">⏭</button></div>
      <div class="card" style="padding:12px;margin-bottom:10px"><b>Ulquiorra · phase ${B.ph}</b> ${chip(B.type)} <span class="small mute">ATQ ${B.atk} · vitesse ${B.spd}</span>
        <div class="small" style="margin:4px 0">${fmt(B.hp)} / ${fmt(B.max)} PV${B.hmax ? ` · Hierro ${B.broke ? '<b>brisé</b>' : B.hierro + '/' + B.hmax}` : ''}${B.ph === 2 && B.osc > 0 && B.osc <= 3 ? ` · CERO OSCURAS dans ${B.osc}` : ''}${B.ph === 3 && B.lz ? ` · Lanza dans ${B.lz}` : ''}${B.ph === 3 ? ` · manche ${B.r}/10` : ''}</div>${bar(B.hp, B.max, '#2fd39a')}</div>
      <div class="grid" style="grid-template-columns:repeat(3,1fr);gap:8px">${s.p.map((u, i) => `<div class="card" style="padding:10px;${u.hp ? '' : 'opacity:.45'}"><b class="small">${esc(team[i]?.name || '?')}</b>${st.mv && st.mv.i === i ? ` <span class="chip warn" style="font-size:10px">${ACT[st.mv.a] || st.mv.a}</span>` : ''}<div class="small mute">${fmt(u.hp)} / ${fmt(u.max)} PV · vit. ${u.spd}${u.eye ? ` · Œil ${u.eye}/3` : ''}</div>${bar(u.hp, u.max, '#e0334a')}</div>`).join('')}</div>
      <ul class="list small" style="margin-top:10px">${(st.log || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    el.querySelectorAll('[data-ab]').forEach(b => b.onclick = () => { const d = +b.dataset.ab; k = d === 0 ? 0 : d === 9 ? S.length - 1 : Math.max(0, Math.min(S.length - 1, k + d)); draw(); }); };
  draw();
}
