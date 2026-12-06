// Mode test Abysse : combats contre Ulquiorra simulés avec le moteur du jeu 3.0 (engine3.js), sans ticket.
// L'équipe du joueur est jouée sans IA simple : à chaque coup, tous les coups permis sont essayés avec le moteur du jeu (voir smartStep).
importScripts('engine3.js?v=367s');
const S = self.BFStory, RND = Math.random;
const seeded = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const snap = b => { const e = b.enemies[0] || {}, A = e.abyss || {};
  return { turn: b.turn, result: b.result || null,
    boss: { hp: Math.max(0, e.hp | 0), max: e.maxHp | 0, atk: e.attack | 0, spd: e.spd | 0, type: (e.types || [])[0] || '', ph: A.ph || 1, hierro: A.hierro | 0, hmax: A.hmax | 0, broke: A.broke | 0, osc: A.osc | 0, lz: A.lz ? A.lz.n : 0, r: A.r | 0 },
    p: b.players.map(u => ({ id: u.cardId, hp: Math.max(0, u.hp | 0), max: u.maxHp | 0, eye: (A.eye || {})[u.cardId] | 0, spd: u.spd | 0 })) }; };
// ---------- Stratégies (règles testées sur les mêmes combats que le jeu automatique de base) ----------
// hold  : les cartes de renvoi/protection (Lelouch, Frieren, Tanks) réservent leur technique pour le coup annoncé (CERO OSCURAS, Lanza, dernier Cero).
// heal  : le soigneur soigne juste avant les coups de zone (CERO OSCURAS en phase 2, Látigo et dernier Cero en phase 3) ou si un allié passe sous 35 %.
// burst : tant que le Hierro tient (plus de 4 points), les cartes de dégâts attaquent ; dès qu'il est brisé ou presque, elles lancent leur technique.
// Toujours : une carte à 2 cumuls d'Œil du vide utilise sa technique si elle est prête (sinon elle serait « observée »).
const DEF = /lelouch|frieren|yhwach/i;
const catOf = p => { try { return techniqueCategory(cardById(p.cardId)); } catch (e) { return null; } };
const nameOf = p => { try { return (cardById(p.cardId) || {}).name || p.name || ''; } catch (e) { return p.name || ''; } };
// Aucune IA simple : chaque coup de notre équipe est choisi en essayant tous les coups permis (attaque, technique, coups spéciaux)
// avec le moteur du jeu et en gardant la meilleure position (PV d'Ulquiorra, PV et cartes en vie de l'équipe). Ulquiorra est joué par le jeu.
let SM_K = 0;
function abVal(b) { if (b.result === 'won') return 99; if (b.result) return -99; const e = b.enemies[0] || {}, al = b.players.filter(u => u.hp > 0);
  return -3 * (e.maxHp ? e.hp / e.maxHp : 0) + al.reduce((a, u) => a + u.hp / u.maxHp, 0) + .6 * al.length + .25 * (((e.abyss || {}).ph || 1) - 1); }
function smartStep(b) { const { moves } = abLegal(b); if (!moves.length) return null; const live = Math.random; let best = null; SM_K++;
  for (const m of moves) { if (m.a === 'assist') continue; Math.random = seeded(SM_K * 7919 + 17); let nb = null; try { nb = abMove(b, m); } catch (e) { nb = null; } Math.random = live; if (!nb) continue; const v = abVal(nb); if (!best || v > best.v) best = { m, v }; }
  if (!best) return null; try { return { b: abMove(b, best.m), mv: best.m }; } catch (e) { return null; } }
// R === 'strat' : LE STRATÈGE (chaque coup : la suite du combat rejouée pour chaque option, la meilleure est jouée).
function autoStep(b, R) { if (R === 'strat') { const res = abCoach(b, null, 6), m = res && res[0] && res[0].m; if (!m) return null; try { return { b: abMove(b, m), mv: m }; } catch (e) { return null; } } return smartStep(b); }
function fight(team, seed, keep, R, full) {
  Math.random = seeded(seed);
  try {
    let b = S.create({ mode: 'abyss', team }), n = 0; const steps = keep ? [{ s: snap(b), log: b.log.slice(-1) }] : null;
    if (full) steps[0].b = structuredClone(b);
    while (!b.result && n < 500) { const L = b.log.length, r = autoStep(b, R); if (!r) break; b = r.b; n++;
      if (keep) steps.push({ mv: r.mv, s: snap(b), log: b.log.slice(Math.max(0, Math.min(L, b.log.length - 6))), ...(full ? { b: structuredClone(b) } : {}) }); }
    return { won: b.result === 'won', ph: (b.enemies[0].abyss || {}).ph || 1, turn: b.turn, bossPct: b.enemies[0].maxHp ? b.enemies[0].hp / b.enemies[0].maxHp : 0, steps };
  } finally { Math.random = RND; }
}
// ---------- Jouer soi-même contre Ulquiorra (simulateur d'entraînement) ----------
// Le joueur choisit chaque coup ; le moteur du jeu joue Ulquiorra. L'historique permet ‹ › et le abCoach note chaque coup.
let AB_PL = null;
function abLegal(b) {
  const i = S.actor(b); if (i < 0 || b.result) return { i: -1, moves: [] };
  const p = b.players[i], mv = [{ i, a: 'attack', t: 0 }];
  let ok = false; try { ok = !(p.cooldown > 0) && !combatSpentSpecial(p) && !atomicLocked(p, p, b); } catch (e) { ok = !(p.cooldown > 0); }
  if (ok) mv.push({ i, a: 'skill', t: 0 });
  try { if (canFullPower(p)) mv.push({ i, a: 'ultimate', t: 0 }); } catch (e) { }
  try { if (canHollowPurple(p)) mv.push({ i, a: 'purple', t: 0 }); } catch (e) { }
  try { if (canRage(p)) mv.push({ i, a: 'rage', t: 0 }); } catch (e) { }
  let ar = false; try { ar = !!b.assist && assistReady(b.assist, b.assistArmed) && b.players.some(u => u.hp > 0 && !u.acted); } catch (e) { }
  if (ar) { if (b.assist.role === 'stunner') mv.push({ i, a: 'assist', t: 0, foe: 1 }); else b.players.forEach((u, k) => { if (u.hp > 0 && (b.assist.role !== 'healer' || u.hp < u.maxHp)) mv.push({ i, a: 'assist', t: k }); }); }
  return { i, moves: mv };
}
function abMove(b, m) {
  if (m.a !== 'assist') return S.step(b, m.a, m.i, m.t);
  state.story.battle = structuredClone(b); try { storyAnimating = false; storyAuto = false; } catch (e) { }
  const r = performStoryAssist(m.t); if (!r) throw Error('Aide impossible.');
  return structuredClone(state.story.battle);
}
const AB_PR = { hold: 1, heal: 1, burst: 0 };
function abRoll(b, seed) {
  Math.random = seeded(seed);
  try { let n = 0; while (!b.result && n < 400) { const r = smartStep(b); if (!r) break; b = r.b; n++; } return { won: b.result === 'won', alive: b.players.filter(u => u.hp > 0).length }; }
  finally { Math.random = RND; }
}
function abCoach(b, chosen, n) {
  const { moves } = abLegal(b); const out = [];
  for (const m of moves) { let w = 0, al = 0, c = 0;
    for (let k = 0; k < n; k++) { const sd = 977 + k * 7919; Math.random = seeded(sd * 3 + 1); let nb; try { nb = abMove(b, m); } catch (e) { nb = null; } finally { Math.random = RND; } if (!nb) break; const r = abRoll(nb, sd); c++; if (r.won) w++; al += r.alive; }
    if (c) out.push({ m, p: w / c, n: c, alive: al / c }); }
  out.sort((x, y) => y.p - x.p || (x.m.a === 'assist') - (y.m.a === 'assist'));
  return out;
}
function abView() {
  const b = AB_PL.H[AB_PL.k], L = abLegal(b), A = (b.enemies[0] || {}).abyss || {};
  return { k: AB_PL.k, len: AB_PL.H.length, s: snap(b), log: (b.log || []).slice(-6), result: b.result || null, actor: L.i, moves: L.moves,
    cd: b.players.map(u => u.cooldown | 0), acted: b.players.map(u => !!u.acted),
    assist: b.assist ? { id: b.assist.cardId, role: b.assist.role, left: b.assist.left | 0, ready: L.moves.some(m => m.a === 'assist') } : null,
    last: A.last ? 1 : 0, mv: AB_PL.M[AB_PL.k] || null };
}
onmessage = ({ data }) => {
  const { id, kind } = data;
  try {
    if (kind === 'pnew') {
      try { bfStoryPrep(); } catch (e) { }
      state.qty = state.qty || {}; state.story.assist = null;
      if (data.assist) { state.qty[data.assist] = Math.max(1, state.qty[data.assist] || 0); state.story.assist = data.assist; }
      Math.random = seeded((data.seed | 0) || 1); let b; try { b = S.create({ mode: 'abyss', team: data.team }); } finally { Math.random = RND; }
      AB_PL = { H: [b], M: [null], k: 0 }; postMessage({ id, r: abView() }); return;
    }
    // Le Stratège joue l'Abysse : à chaque coup, toutes les options rejouées avec le moteur du jeu (comme le coach), on joue la meilleure.
    if (kind === 'stratRate') { const F = Math.max(1, data.n | 0 || 6), N = Math.max(4, Math.min(16, data.rollouts | 0 || 6)); let w = 0, done = 0; const save = AB_PL;
      for (let s = 0; s < F; s++) { try { bfStoryPrep(); } catch (e) { } state.qty = state.qty || {}; state.story.assist = null; if (data.assist) { state.qty[data.assist] = Math.max(1, state.qty[data.assist] || 0); state.story.assist = data.assist; }
        Math.random = seeded(((data.seed | 0) || 5000) + s * 13); let b; try { b = S.create({ mode: 'abyss', team: data.team }); } finally { Math.random = RND; }
        for (let g = 0; g < 300 && b && !b.result; g++) { const res = abCoach(b, null, N); const m = res && res[0] && res[0].m; if (!m) break; b = abMove(b, m); }
        if (b && b.result === 'won') w++; done++; postMessage({ id, prog: done / F }); }
      AB_PL = save; postMessage({ id, r: { w, n: F } }); return; }
    if (kind === 'pact') { const b = AB_PL.H[AB_PL.k], nb = abMove(b, data.m); AB_PL.H = AB_PL.H.slice(0, AB_PL.k + 1); AB_PL.M = AB_PL.M.slice(0, AB_PL.k + 1); AB_PL.H.push(nb); AB_PL.M.push(data.m); AB_PL.k++; postMessage({ id, r: abView() }); return; }
    if (kind === 'pgoto') { AB_PL.k = Math.max(0, Math.min(AB_PL.H.length - 1, data.k | 0)); postMessage({ id, r: abView() }); return; }
    if (kind === 'pcoach') { const k = data.k | 0, b = AB_PL.H[k - 1], m = AB_PL.M[k]; if (!b || !m) { postMessage({ id, r: null }); return; } postMessage({ id, r: { k, res: abCoach(b, m, Math.max(6, Math.min(60, data.n | 0 || 16))) } }); return; }
    if (kind === 'pcoachB') { postMessage({ id, r: { res: abCoach(data.from, data.mv, Math.max(6, Math.min(60, data.n | 0 || 16))) } }); return; }
    if (kind === 'phintB') { postMessage({ id, r: { res: abCoach(data.b, null, Math.max(6, Math.min(60, data.n | 0 || 16))) } }); return; }
    if (kind === 'phint') { const b = AB_PL.H[AB_PL.k]; postMessage({ id, r: { k: AB_PL.k, res: abCoach(b, null, Math.max(6, Math.min(60, data.n | 0 || 16))) } }); return; }
    if (kind === 'cards') {
      const ok = ['Secret', 'Mythique', 'Exclusive', 'Transcendant'];
      const list = cards.filter(c => ok.includes(c.rarity) && !c.retired && !c.enemyOnly).map(c => { let t = [], k = null; try { t = cardTypes(c); } catch (e) { } try { k = techniqueCategory(c); } catch (e) { } return { id: c.id, n: c.name, r: c.rarity, img: c.image, t, k }; });
      postMessage({ id, r: { cards: list, abyss: S.abyss() } }); return;
    }
    if (kind === 'check') { postMessage({ id, r: S.teamOk(data.team.map(u => u.name)) }); return; }
    if (kind === 'rate') {
      const n = Math.max(1, Math.min(500, data.n | 0)), base = (data.seed | 0) || 1; let w = 0, turns = 0, ph = [0, 0, 0, 0];
      const R = data.strat ? 'strat' : null; if (R) { try { bfStoryPrep(); } catch (e) { } state.qty = state.qty || {}; state.story.assist = null; if (data.assist) { state.qty[data.assist] = Math.max(1, state.qty[data.assist] || 0); state.story.assist = data.assist; } }
      for (let k = 0; k < n; k++) { const f = fight(data.team, base + k * 7919, false, R); if (f.won) { w++; turns += f.turn; } else ph[f.ph]++; if (R || k % 20 === 19) postMessage({ id, prog: (k + 1) / n }); }
      postMessage({ id, r: { n, w, turns: w ? turns / w : 0, lostAt: ph } }); return;
    }
    if (kind === 'replay') { const f = fight(data.team, data.seed | 0 || 1, true, data.rules || null, !!data.full); postMessage({ id, r: f }); return; }
    if (kind === 'stratWin') { try { bfStoryPrep(); } catch (e) { } state.qty = state.qty || {}; state.story.assist = null; if (data.assist) { state.qty[data.assist] = Math.max(1, state.qty[data.assist] || 0); state.story.assist = data.assist; } let f = null; for (let k = 0; k < 4; k++) { f = fight(data.team, (data.seed | 0) + k * 104729, true, 'strat'); postMessage({ id, prog: (k + 1) / 4 }); if (f.won) break; } postMessage({ id, r: f }); return; }
    if (kind === 'win') { let f = null; for (let k = 0; k < 60; k++) { f = fight(data.team, (data.seed | 0) + k * 104729, true, data.rules || null); if (f.won) break; } postMessage({ id, r: f }); return; }
    // Plusieurs équipes, mêmes combats pour chacune (graines identiques) : sert au classement « Ma meilleure équipe ».
    if (kind === 'rateMany') { const out = []; const n = Math.max(1, data.n | 0), base = (data.seed | 0) || 7;
      data.teams.forEach((team, ti) => { let w = 0, turns = 0, ph = [0, 0, 0, 0], dmg = 0;
        try { S.teamOk && !S.teamOk(team.map(u => u.name)) && (w = -1); } catch (e) { }
        if (w < 0) { out.push({ w: 0, n: 0, bad: true }); return; }
        for (let k = 0; k < n; k++) { const f = fight(team, base + k * 7919, false, data.rules || null); if (f.won) { w++; turns += f.turn; } else { ph[f.ph]++; dmg += (f.ph - 1) + (1 - f.bossPct); } }
        out.push({ w, n, turns: w ? turns / w : 0, lostAt: ph, prog: dmg }); postMessage({ id, prog: (ti + 1) / data.teams.length }); });
      postMessage({ id, r: out }); return; }

  } catch (e) { postMessage({ id, err: String(e && e.message || e) }); }
};
