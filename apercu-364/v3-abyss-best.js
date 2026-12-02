// Brigade Fantôme : « Ma meilleure équipe Abysse » : toutes les équipes valides de la collection du membre testées contre Ulquiorra
// (moteur du jeu 3.0, workers en parallèle), classement, combat gagnant rejoué pas à pas et stratégie déduite des simulations.
import { tiles, bars, sec, mech, hero, PORTRAIT, IC, chip, esc, fmt, TL, TC } from './v3-viz.js';
import { BASE3, TYPES3, CAT3, STAR3 } from './cards3.js';

const CAT = { degats: 'Dégâts', polyvalence: 'Polyvalence', stunner: 'Stunner', tank: 'Tank', healer: 'Healer' };
const PH = [{ t: 'ombre', beat: 'lumiere', hierro: 6, name: 'Ulquiorra' }, { t: 'sang', beat: 'ombre', hierro: 6, name: 'Murciélago' }, { t: 'lumiere', beat: 'sang', hierro: 0, name: 'Segunda Etapa' }];
const BEATS = { feu: 'plante', plante: 'eau', eau: 'roche', roche: 'feu', ombre: 'sang', sang: 'lumiere', lumiere: 'ombre' };
const DEF = /lelouch|frieren|yhwach/i;

// Workers : un pour la liste des cartes, plusieurs en parallèle pour les classements.
const pool = []; let seq = 0; const wait = new Map();
function worker(k) { if (!pool[k]) { const w = new Worker('abyss-worker.js?v=364'); w.onmessage = ({ data }) => { const f = wait.get(data.id); if (!f) return; if (data.prog != null) { f.p && f.p(data.prog); return; } wait.delete(data.id); data.err ? f.ko(new Error(data.err)) : f.ok(data.r); }; pool[k] = w; } return pool[k]; }
const ask = (k, msg, p) => new Promise((ok, ko) => { const id = ++seq; wait.set(id, { ok, ko, p }); worker(k).postMessage({ ...msg, id }); });
const NW = Math.max(1, Math.min(4, (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) || 2));
async function rateAll(teams, n, onProg, seed = 7) {
  const parts = Array.from({ length: NW }, () => []); teams.forEach((t, i) => parts[i % NW].push(i));
  const done = new Array(NW).fill(0), out = new Array(teams.length);
  await Promise.all(parts.map((idx, k) => idx.length ? ask(k, { kind: 'rateMany', teams: idx.map(i => teams[i]), n, seed }, p => { done[k] = p * idx.length; onProg(done.reduce((a, b) => a + b, 0) / teams.length); }).then(r => r.forEach((x, j) => { out[idx[j]] = x; })) : null));
  return out;
}
// Valeur de chaque LR en Abysse, mesurée hors ligne avec le moteur 3.0 (2 600 équipes tirées au hasard × 3 combats, 0★) :
// moyenne de (victoires × 3 + profondeur atteinte) des équipes où la carte figure. Sert à ne tester en détail que les meilleures cartes du membre.
const ABYSS_SCORE = {"68":1.439,"105":1.211,"117":1.467,"122":1.127,"128":1.167,"156":1.474,"175":1.28,"183":1.319,"190":1.525,"222":1.563,"230":1.249,"247":0.966,"256":1.346,"290":1.777,"308":1.124,"320":1.495,"329":1.571,"340":1.334,"363":1.614,"369":1.476,"385":1.709,"408":1.539,"419":1.554,"451":1.31,"474":1.157,"499":1.354,"546":1.548,"941":1.16,"953":1.201,"961":1.348,"972":1.187,"973":1.478,"1070":1.824,"1071":1.535,"1083":1.015,"3239":1.195,"3240":1.63,"3241":1.392,"3243":1.532,"3244":1.642,"3245":1.225,"3246":1.385,"3247":1.687,"3248":1.484,"3250":1.337,"3251":1.336,"3252":1.284,"3253":1.599,"3254":1.761,"3255":1.25,"3256":1.627,"3257":1.407,"3259":1.425};
function quick(c, st) { const v = ABYSS_SCORE[c.id]; if (v != null) return v * (1 + .03 * (st || 0));
  const b = BASE3[c.id]; return b ? Math.sqrt(b[0] * b[1]) / 300 : 0; }
const okTrio = t => { const k = t.map(c => CAT3[c.id] ?? c.k).filter(Boolean); if (new Set(k).size !== k.length) return false; const n = t.map(c => c.n.split(' (')[0].trim().toLowerCase()); return new Set(n).size === 3; };
const short = n => esc(String(n).replace(/\s*\(.*$/, '').trim());
const pctOf = r => r.n ? r.w / r.n * 100 : 0;

export async function abyssBestPage(m, ctx = {}) {
  const own = ctx.own || {};
  m.innerHTML = `<div class="v3">${hero({ eyebrow: 'Abysse · ta collection', title: 'Ma meilleure équipe Abysse', lead: 'On teste toutes les équipes valides de tes LR contre Ulquiorra (moteur du jeu 3.0), puis on affine les meilleures sur 200 combats.', jp: '最強', img: PORTRAIT.frieren, tag: 'Simulation' })}
    <div id="abB"></div></div>`;
  const root = m.querySelector('#abB');
  let data; try { data = await ask(0, { kind: 'cards' }); } catch (e) { root.innerHTML = `<div class="empty">Moteur indisponible : ${esc(e.message)}</div>`; return; }
  const byId = new Map(data.cards.map(c => [c.id, c])); CARDS = data.cards;
  const mine = Object.entries(own).map(([id, st]) => { const c = byId.get(+id); return c ? { ...c, st: Math.max(0, Math.min(5, +st || 0)) } : null; }).filter(Boolean);
  if (mine.length < 3) { root.innerHTML = sec('Ta collection', 'Il faut au moins 3 LR', `<p>Importe ta collection (ou ajoute tes LR et leurs étoiles) pour que le site connaisse tes cartes.</p><div class="row" style="gap:10px"><a class="btn primary" href="#meslr">Mes LR</a><a class="btn ghost" href="#guide/abysse-test">Tester une équipe à la main</a></div>`); return; }
  const sig = 'st3|' + mine.map(c => c.id + ':' + c.st).sort().join(',');
  let cache = null; try { cache = JSON.parse(localStorage.bf_abyss_best || 'null'); } catch (e) { /* rien */ }
  root.innerHTML = sec('Ta collection', `${mine.length} LR prises en compte`, `<div class="row" style="gap:10px;flex-wrap:wrap;align-items:center"><button class="btn primary" id="abGo">${cache && cache.sig === sig ? 'Relancer la recherche' : 'Trouver ma meilleure équipe'}</button><span class="small mute">Une carte par catégorie de technique · étoiles de ta collection${ctx.demo ? ' · aperçu : toutes les LR à 0★' : ''} · modules non comptés</span></div><div id="abProg"></div>`) + '<div id="abRes"></div><div id="abStrat"></div><div id="abView"></div>';
  const prog = (t, k) => { m.querySelector('#abProg').innerHTML = `<div class="vz-gauge" style="margin-top:16px"><div class="tr"><span class="fl" style="width:${(k * 100).toFixed(1)}%;transform:none"></span></div><div class="lg"><span>${t}</span><span>${Math.round(k * 100)} %</span></div></div>`; };
  const show = res => drawResults(m, res, own);
  if (cache && cache.sig === sig && cache.res) { show(cache.res); if (cache.strat) drawStrat(m, cache.res[0], cache.strat); }
  m.querySelector('#abGo').onclick = async () => {
    const go = m.querySelector('#abGo'); go.disabled = true;
    try {
      // 1) les 14 meilleures cartes (au moins 2 par catégorie), 2) toutes leurs équipes valides sur 8 combats, 3) les 25 meilleures sur 60, 4) les 5 meilleures sur 200.
      const sorted = mine.slice().sort((a, b) => quick(b, b.st) - quick(a, a.st)), pick = new Set(sorted.slice(0, 14).map(c => c.id));
      for (const k of Object.keys(CAT)) sorted.filter(c => CAT3[c.id] === k).slice(0, 2).forEach(c => pick.add(c.id));
      const P = sorted.filter(c => pick.has(c.id)), trios = [];
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) for (let k = j + 1; k < P.length; k++) { const t = [P[i], P[j], P[k]]; if (okTrio(t)) trios.push(t); }
      if (!trios.length) throw new Error('aucune équipe valide (une carte par catégorie)');
      const unit = c => ({ name: c.n, stars: c.st }), rank = (L, R) => L.map((t, i) => ({ t, r: R[i] })).filter(x => x.r && !x.r.bad).sort((a, b) => b.r.w - a.r.w || b.r.prog - a.r.prog);
      prog(`Étape 1/4 : ${trios.length} équipes × 12 combats`, 0);
      let L = rank(trios, await rateAll(trios.map(t => t.map(unit)), 12, k => prog(`Étape 1/4 : ${trios.length} équipes × 12 combats`, k * .45)));
      const T2 = L.slice(0, 25).map(x => x.t);
      L = rank(T2, await rateAll(T2.map(t => t.map(unit)), 60, k => prog('Étape 2/4 : 25 meilleures × 60 combats', .45 + k * .25), 101));
      const T3 = L.slice(0, 5).map(x => x.t);
      L = rank(T3, await rateAll(T3.map(t => t.map(unit)), 200, k => prog('Étape 3/4 : 5 meilleures × 200 combats', .7 + k * .3), 9001));
      // Étape 4 : LE STRATÈGE rejoue les 10 meilleures (il choisit chaque coup en simulant la suite) : l'IA simple sous-estime certaines équipes (ex. Seiichi / Lelouch / Yamamoto : 34 % en IA simple, ≈ 70 % avec le Stratège).
      const T4 = [...new Set([...T3, ...T2.slice(0, 10)])].slice(0, 10), SF = 6;
      const ST = new Array(T4.length); { const parts = Array.from({ length: NW }, () => []); T4.forEach((t, i) => parts[i % NW].push(i)); const dn = new Array(T4.length).fill(0);
        await Promise.all(parts.map((idx, k) => (async () => { for (const i of idx) { ST[i] = await ask(k, { kind: 'stratRate', team: T4[i].map(unit), n: SF, rollouts: 6, seed: 5000, assist: 408 }, p => { dn[i] = p; prog(`Étape 4/4 : le Stratège rejoue les ${T4.length} meilleures × ${SF} combats`, dn.reduce((a, b) => a + b, 0) / T4.length); }); } })())); }
      const simple = new Map(L.map(x => [x.t, x.r]));
      const L4 = T4.map((t, i) => ({ t, r: simple.get(t) || null, s: ST[i] })).filter(x => x.s);
      const need = L4.filter(x => !x.r); if (need.length) { const R = await rateAll(need.map(x => x.t.map(unit)), 200, () => {}, 9001); need.forEach((x, j) => { x.r = R[j]; }); }
      L = L4.sort((a, b) => b.s.w - a.s.w || pctOf(b.r) - pctOf(a.r)).map(x => ({ t: x.t, r: { ...x.r, sw: x.s.w, sn: x.s.n } }));
      const res = L.map(x => ({ t: x.t.map(c => ({ id: c.id, n: c.n, st: c.st, img: c.img, t: c.t, k: c.k })), r: x.r }));
      prog('Terminé', 1); show(res);
      const strat = await computeStrat(m, res[0]);
      try { localStorage.bf_abyss_best = JSON.stringify({ sig, res, strat, at: Date.now() }); localStorage.bf_abyss_team = JSON.stringify(res[0].t.map(c => ({ name: c.n, stars: c.st }))); localStorage.bf_abyss_rate = String(Math.round(pctOf(res[0].r))); } catch (e) { /* rien */ }
    } catch (e) { prog('Erreur : ' + esc(e.message), 0); }
    go.disabled = false; go.textContent = 'Relancer la recherche';
  };
}

function teamRow(x, i) {
  const r = x.r, p = pctOf(r), lost = r.n - r.w, L = r.lostAt || [0, 0, 0, 0];
  return `<div class="vz-best${i ? '' : ' top'}"><div class="rk">${i + 1}</div>
    <div class="cards">${x.t.map(c => `<figure><div class="im">${c.img ? `<img src="${esc(c.img)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</div><figcaption><b>${short(c.n)}</b><span>${c.st}★ ${(c.t || []).map(chip).join('')}</span></figcaption></figure>`).join('')}</div>
    <div class="st">${r.sn ? `<span class="big">${Math.round(r.sw / r.sn * 100)} %</span><span class="small"><b>Avec le Stratège :</b> ${r.sw} victoires sur ${r.sn} combats</span><span class="small mute">IA simple : ${p.toFixed(0)} %</span>` : `<span class="big">${p.toFixed(0)} %</span>`}<span class="small mute">${r.w} victoires sur ${r.n}${r.w ? ` · ${r.turns.toFixed(1).replace('.', ',')} manches` : ''}</span>
      ${lost ? bars([1, 2, 3].map(k => ({ t: `S'arrête en phase ${k}`, v: L[k], max: r.n, lab: L[k], c: TC[PH[k - 1].t] }))) : '<p class="small" style="color:var(--ok)">Aucune défaite.</p>'}
      <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn primary small" data-view="${i}">👁 Voir la victoire (coup par coup ◀ ▶)</button><button class="btn ghost small" data-strat="${i}">Stratégie</button></div></div></div>`;
}
let CARDS = [];
// Aide conseillée (règles 3.0 : seule la catégorie compte) : Soigneur en premier (85,5 % au lieu de 82 % en simulation), puis Tank, Stunner, Dégâts, Polyvalence.
function assistHTML(team, own) {
  const ids = team.map(c => c.id), R = { healer: 'Soigneur', tank: 'Tank', stunner: 'Stunner', degats: 'Dégâts', polyvalence: 'Polyvalence' };
  const free = CARDS.filter(c => own[c.id] != null && !ids.includes(c.id));
  for (const role of ['healer', 'tank', 'stunner', 'degats', 'polyvalence']) { const L = free.filter(c => (CAT3[c.id] ?? c.k) === role).sort((x, y) => (+own[y.id] || 0) - (+own[x.id] || 0)); if (L.length) { const c = L[0];
    return `<div class="card section" style="margin-top:12px"><b>Aide conseillée : ${short(c.n)}</b> <span class="chip">${R[role]}</span><p class="small" style="margin:6px 0 0">${role === 'healer' ? 'Un allié récupère 20 % de ses PV max, 2 fois par combat : appelle-la quand un allié passe sous 45 %. C\'est la meilleure aide mesurée en Abysse (85,5 % au lieu de 82 % sans aide). Seule la catégorie compte, pas la carte.' : 'Tu n\'as pas de Soigneur libre (la meilleure aide en Abysse) : celle-ci est la suivante.'}</p></div>`; } }
  return '';
}
function drawResults(m, res, own) {
  const el = m.querySelector('#abRes'); if (!res.length) { el.innerHTML = ''; return; }
  el.innerHTML = sec('Classement', 'Tes meilleures équipes', `<div class="vz-bestlist">${res.map(teamRow).join('')}</div><p class="note">200 combats simulés par équipe, jeu automatique (techniques dès qu'elles sont prêtes). Une victoire = les 3 phases battues ; un boss tombé avant la phase 3 (brûlure, saignement) passe à la phase suivante.</p>`);
  try { el.insertAdjacentHTML('beforeend', assistHTML(res[0].t, own)); } catch (e) { /* rien */ }
  el.querySelectorAll('[data-view]').forEach(b => b.onclick = () => viewFight(m, res[+b.dataset.view]));
  el.querySelectorAll('[data-strat]').forEach(b => b.onclick = async () => { b.disabled = true; await computeStrat(m, res[+b.dataset.strat]); b.disabled = false; });
}

// ---------- Stratégie ----------
const RULES_OF = new Map(); const keyOf = x => x.t.map(c => c.id + ':' + c.st).join(',');
async function computeStrat(m, x) {
  const el = m.querySelector('#abStrat'); el.innerHTML = sec('Stratégie', 'Calcul en cours…', '<div id="abSP"></div>');
  const team = x.t.map(c => ({ name: c.n, stars: c.st }));
  const res = await ask(1 % NW, { kind: 'strat', team, n: 200, seed: 9001 }, k => { const p = el.querySelector('#abSP'); if (p) p.innerHTML = `<div class="vz-gauge"><div class="tr"><span class="fl" style="width:${(k * 100).toFixed(0)}%;transform:none"></span></div><div class="lg"><span>8 façons de jouer × 200 combats</span><span>${Math.round(k * 100)} %</span></div></div>`; });
  drawStrat(m, x, res); return res;
}
const RULE = { hold: ['shield', 'Réserver la technique de renvoi pour le coup annoncé'], heal: ['heart', 'Soigner juste avant les coups de zone'], burst: ['bolt', 'Techniques de dégâts quand le Hierro cède'] };
function drawStrat(m, x, res) {
  const el = m.querySelector('#abStrat'); if (!res || !res.length) return;
  const base = res.find(v => !v.R.hold && !v.R.heal && !v.R.burst), best = res.slice().sort((a, b) => b.w - a.w || (a.R.hold + a.R.heal + a.R.burst) - (b.R.hold + b.R.heal + b.R.burst))[0];
  const gain = best.w - base.w, on = Object.keys(RULE).filter(k => best.R[k]); RULES_OF.set(keyOf(x), on.length ? best.R : null);
  const cs = x.t, spd = c => Math.round((BASE3[c.id] || [0, 0, 100])[2]), order = cs.slice().sort((a, b) => spd(b) - spd(a));
  const has = f => cs.filter(f), heal = has(c => CAT3[c.id] === 'healer'), def = has(c => CAT3[c.id] === 'tank' || DEF.test(c.n)), dmg = has(c => !def.includes(c) && !heal.includes(c));
  const adv = t => cs.filter(c => (TYPES3[c.id] || c.t || []).includes(t)), weak = t => cs.filter(c => (TYPES3[c.id] || c.t || []).includes(BEATS[t]));
  const names = L => L.length ? L.map(c => `<b>${short(c.n)}</b>`).join(', ') : '<span class="mute">aucune carte de ton équipe</span>';
  const ph = k => { const P = PH[k], A = adv(P.beat), W = weak(P.t), items = [];
    items.push(`Avantage de type : ${chip(P.beat)} → ${names(A)}${A.length ? ' (+30 %' + (P.hierro ? ', 2 points de Hierro par attaque' : '') + ')' : ''}.`);
    if (W.length) items.push(`Attention : ${names(W)} ${W.length > 1 ? 'prennent' : 'prend'} +30 % (type ${TL[BEATS[P.t]]}).`);
    if (P.hierro) items.push(`Hierro ${P.hierro} : techniques = 2 fois plus de points retirés ; <b>Hierro brisé</b> (2 manches, +25 % de dégâts) : ${dmg.length ? names(dmg) + ' lance' + (dmg.length > 1 ? 'nt' : '') + ' ses techniques' : 'toutes les techniques'}.`);
    if (k === 0) items.push('Alterne attaque et technique : 3 attaques d\'affilée = « observé » (−40 %).');
    if (k === 1) items.push(`CERO OSCURAS toutes les 4 manches : ${heal.length ? names(heal) + ' soigne juste avant' : 'conserve de la marge de PV'}${def.length ? ', ' + names(def) + ' réserve sa technique pour ce coup' : ''}. Critique ou technique ${TL.ombre} = régénération bloquée.`);
    if (k === 2) items.push(`Lanza annoncée (2 manches puis toutes les 4) : ${def.length ? names(def) + ' : technique de renvoi ou provocation juste avant' : 'sépare les PV, la cible prend 300 %'}. Dernier Cero sous 15 % : ${heal.length ? names(heal) + ' soigne avant' : 'finis vite'}. <b>Termine avant la manche 10</b>.`);
    const L = (x.r.lostAt || [])[k + 1] || 0;
    return `<div class="vz-ph" style="--c:${TC[P.t]}"><div class="top"><span class="n">${k + 1}</span>${chip(P.t)}</div><h3>${P.name}</h3><div class="small mute">${L} défaite${L > 1 ? 's' : ''} sur ${x.r.n} ici</div><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`; };
  el.innerHTML = sec('Stratégie personnalisée', short(cs[0].n) + ' · ' + short(cs[1].n) + ' · ' + short(cs[2].n), `
    ${tiles([['gift', (best.w / best.n * 100).toFixed(0) + ' %', `de victoires avec cette stratégie (${best.w}/${best.n})`, '#7fc79a', true], ['cycle', (base.w / base.n * 100).toFixed(0) + ' %', 'en jouant chaque technique dès qu\'elle est prête'], ['bolt', (gain >= 0 ? '+' : '') + gain, 'victoires sur les mêmes 200 combats', gain > 0 ? '#7fc79a' : '#9b928a']])}
    <h3>Ordre de jeu (vitesse)</h3><div class="vz-flow">${order.map((c, i) => `${i ? '<span class="vz-arrow">→</span>' : ''}<div class="vz-step"><span class="num">${spd(c)}</span><b>${short(c.n)}</b><span>${CAT[CAT3[c.id]] || ''}</span></div>`).join('')}<span class="vz-arrow">·</span><div class="vz-step" style="--c:#9a6bff"><span class="num">112-122</span><b>Ulquiorra</b><span>selon la phase</span></div></div>
    <h3>Règles retenues</h3>${on.length ? mech(on.map(k => [RULE[k][0], RULE[k][1], k === 'hold' ? `${names(def)} : seulement juste avant CERO OSCURAS, la Lanza ou le dernier Cero (librement en phase 1).` : k === 'heal' ? `${names(heal)} : juste avant les coups de zone, ou si un allié passe sous 35 %.` : `${names(dmg)} : attaque tant que le Hierro a plus de 4 points, technique ensuite.`, '#7fc79a'])) : '<p>Le plus simple est le meilleur ici : <b>chaque technique dès qu\'elle est prête</b>. Aucune règle testée ne fait mieux sur les mêmes 200 combats.</p>'}
    <p class="note">Toujours : une carte à 2 attaques d'affilée lance sa technique si elle est prête (sinon elle devient « observée »). Cible : Ulquiorra est seul. Règles testées : ${Object.values(RULE).map(r => r[1].toLowerCase()).join(' ; ')}, et leurs combinaisons (8 façons de jouer, mêmes combats).</p>
    <h3>Phase par phase</h3><div class="vz-tl">${[0, 1, 2].map(ph).join('')}</div>`);
}

// ---------- Combat gagnant rejoué ----------
const ACT = { attack: 'Attaque', skill: 'Technique', ultimate: 'Ultime', purple: 'HOLLOW PURPLE', rage: 'RAGE' };
async function viewFight(m, x) {
  const el = m.querySelector('#abView'); el.innerHTML = sec('Combat', 'Recherche d\'un combat gagnant…', '');
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const rules = RULES_OF.get(keyOf(x)) || null;
  const f = await ask(0, { kind: 'win', team: x.t.map(c => ({ name: c.n, stars: c.st })), seed: 31, rules });
  const S = f.steps; let k = 0, play = true, tm = null;
  el.innerHTML = sec('Combat pas à pas', `${f.won ? 'Victoire' : 'Défaite'} en ${S[S.length - 1].s.turn} manches`, `<p class="note" style="margin-top:0">${rules ? 'Joué avec la stratégie personnalisée ci-dessus.' : 'Jeu automatique : chaque technique dès qu\'elle est prête.'}</p><div class="vz-arena" id="abAr"></div>
    <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap;margin-top:14px"><button class="btn ghost small" data-k="0">⏮</button><button class="btn ghost small" data-k="-1">◀</button><button class="btn primary small" data-k="p">⏸ Pause</button><button class="btn ghost small" data-k="1">▶</button><button class="btn ghost small" data-k="9">⏭</button><span class="small mute" id="abK"></span></div>
    <ul class="list small" id="abLog" style="margin-top:12px"></ul>`);
  const ar = el.querySelector('#abAr');
  ar.innerHTML = `<div class="boss" id="abBoss"><div class="ph"></div><div class="nm"></div><div class="hp"><i></i></div><div class="meta"></div><span class="pop"></span></div>
    <div class="team">${x.t.map((c, i) => `<div class="pc" data-i="${i}"><div class="im">${c.img ? `<img src="${esc(c.img)}" alt="" onerror="this.remove()">` : ''}<span class="pop"></span><span class="act"></span></div><b>${short(c.n)}</b><div class="hp"><i></i></div><span class="hpv small"></span></div>`).join('')}</div>`;
  const draw = () => { const st = S[k], s = st.s, B = s.boss, prev = k ? S[k - 1].s : s;
    const bo = ar.querySelector('#abBoss'); bo.style.setProperty('--c', TC[B.type] || '#9a6bff');
    bo.querySelector('.ph').innerHTML = `Phase ${B.ph} ${chip(B.type)}`; bo.querySelector('.nm').textContent = 'Ulquiorra';
    bo.querySelector('.hp i').style.transform = `scaleX(${B.max ? B.hp / B.max : 0})`;
    bo.querySelector('.meta').innerHTML = `${fmt(B.hp)} / ${fmt(B.max)} PV · ATQ ${B.atk}${B.hmax ? ` · Hierro ${B.broke ? '<b style="color:var(--ok)">brisé</b>' : '◆'.repeat(B.hierro) + '◇'.repeat(Math.max(0, B.hmax - B.hierro))}` : ''}${B.ph === 2 && B.osc > 0 && B.osc <= 3 ? ` · CERO OSCURAS dans ${B.osc}` : ''}${B.ph === 3 && B.lz ? ` · Lanza dans ${B.lz}` : ''}${B.ph === 3 ? ` · manche ${B.r}/10` : ''}`;
    const db = (prev.boss.ph === B.ph ? prev.boss.hp : prev.boss.max) - B.hp; const bp = bo.querySelector('.pop'); bp.textContent = db > 0 ? '−' + fmt(db) : ''; bp.classList.remove('go'); void bp.offsetWidth; if (db > 0) bp.classList.add('go');
    ar.querySelectorAll('.pc').forEach((el2, i) => { const u = s.p[i], u0 = prev.p[i]; el2.classList.toggle('ko', !u.hp); el2.classList.toggle('on', !!(st.mv && st.mv.i === i));
      el2.querySelector('.hp i').style.transform = `scaleX(${u.max ? u.hp / u.max : 0})`; el2.querySelector('.hpv').textContent = `${fmt(u.hp)} PV${u.eye ? ' · Œil ' + u.eye : ''}`;
      const d = u0.hp - u.hp, pp = el2.querySelector('.pop'); pp.textContent = d > 0 ? '−' + fmt(d) : d < 0 ? '+' + fmt(-d) : ''; pp.classList.toggle('heal', d < 0); pp.classList.remove('go'); void pp.offsetWidth; if (d) pp.classList.add('go');
      const a = el2.querySelector('.act'); a.textContent = st.mv && st.mv.i === i ? ACT[st.mv.a] || st.mv.a : ''; });
    el.querySelector('#abK').textContent = `Action ${k} / ${S.length - 1} · manche ${s.turn}`;
    el.querySelector('#abLog').innerHTML = (st.log || []).map(t => `<li>${esc(t)}</li>`).join(''); };
  const tick = () => { clearTimeout(tm); if (!play || !el.isConnected) return; if (k < S.length - 1) { k++; draw(); tm = setTimeout(tick, 1100); } else { play = false; el.querySelector('[data-k="p"]').textContent = '▶ Lecture'; } };
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const v = b.dataset.k; if (v === 'p') { play = !play; b.textContent = play ? '⏸ Pause' : '▶ Lecture'; if (play) tick(); return; } play = false; el.querySelector('[data-k="p"]').textContent = '▶ Lecture'; clearTimeout(tm); k = v === '0' ? 0 : v === '9' ? S.length - 1 : Math.max(0, Math.min(S.length - 1, k + +v)); draw(); });
  draw(); tm = setTimeout(tick, 900);
}
