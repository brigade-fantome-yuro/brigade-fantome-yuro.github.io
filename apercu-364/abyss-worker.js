// Mode test Abysse : combats contre Ulquiorra simulés avec le moteur du jeu 3.0 (engine3.js), sans ticket.
// L'équipe du joueur joue en automatique : techniques spéciales dès qu'elles sont prêtes, technique dès qu'elle est prête, sinon attaque.
importScripts('engine3.js?v=364');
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
function stratPolicy(b, R) {
  const i = S.actor(b); if (i < 0) return null; const p = b.players[i], boss = b.enemies[0] || {}, A = boss.abyss || {}, acts = [];
  if (canFullPower(p)) acts.push('ultimate'); if (canHollowPurple(p)) acts.push('purple'); if (canRage(p)) acts.push('rage');
  const ready = !(p.cooldown > 0) && !combatSpentSpecial(p) && !atomicLocked(p, p, b), cat = catOf(p), def = cat === 'tank' || DEF.test(nameOf(p));
  const big = (A.ph === 2 && A.osc <= 1) || (A.ph === 3 && ((A.lz && A.lz.n <= 1) || A.last)), soon = (A.ph === 2 && A.osc <= 2) || A.ph === 3;
  const al = b.players.filter(u => u.hp > 0), miss = al.reduce((a, u) => a + (u.maxHp - u.hp), 0), tot = al.reduce((a, u) => a + u.maxHp, 0), low = al.some(u => u.hp / u.maxHp < .35);
  const eye = ((A.eye || {})[p.cardId] || 0) >= 2;
  let use = ready;
  if (ready && cat === 'healer') use = R.heal ? (low || (soon && miss >= tot * .12)) : (miss >= tot * .2 || al.some(u => u.hp / u.maxHp < .4));
  else if (ready && def && R.hold) use = big || A.ph === 1 || eye;
  else if (ready && R.burst && !def) use = !(A.hmax > 0 && !(A.broke > 0) && A.hierro > 4) || eye;
  if (use) acts.push('skill'); acts.push('attack');
  return { i, acts, t: 0 };
}
function autoStep(b, R) { if (!R) return S.auto(b); const m = stratPolicy(b, R); if (!m) return null; for (const a of m.acts) { try { return { b: S.step(b, a, m.i, m.t), mv: { i: m.i, a, t: m.t } }; } catch (e) { } } return null; }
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
onmessage = ({ data }) => {
  const { id, kind } = data;
  try {
    if (kind === 'cards') {
      const ok = ['Secret', 'Mythique', 'Exclusive', 'Transcendant'];
      const list = cards.filter(c => ok.includes(c.rarity) && !c.retired && !c.enemyOnly).map(c => { let t = [], k = null; try { t = cardTypes(c); } catch (e) { } try { k = techniqueCategory(c); } catch (e) { } return { id: c.id, n: c.name, r: c.rarity, img: c.image, t, k }; });
      postMessage({ id, r: { cards: list, abyss: S.abyss() } }); return;
    }
    if (kind === 'check') { postMessage({ id, r: S.teamOk(data.team.map(u => u.name)) }); return; }
    if (kind === 'rate') {
      const n = Math.max(1, Math.min(500, data.n | 0)), base = (data.seed | 0) || 1; let w = 0, turns = 0, ph = [0, 0, 0, 0];
      for (let k = 0; k < n; k++) { const f = fight(data.team, base + k * 7919, false); if (f.won) { w++; turns += f.turn; } else ph[f.ph]++; if (k % 20 === 19) postMessage({ id, prog: (k + 1) / n }); }
      postMessage({ id, r: { n, w, turns: w ? turns / w : 0, lostAt: ph } }); return;
    }
    if (kind === 'replay') { const f = fight(data.team, data.seed | 0 || 1, true, data.rules || null, !!data.full); postMessage({ id, r: f }); return; }
    if (kind === 'win') { let f = null; for (let k = 0; k < 60; k++) { f = fight(data.team, (data.seed | 0) + k * 104729, true, data.rules || null); if (f.won) break; } postMessage({ id, r: f }); return; }
    // Plusieurs équipes, mêmes combats pour chacune (graines identiques) : sert au classement « Ma meilleure équipe ».
    if (kind === 'rateMany') { const out = []; const n = Math.max(1, data.n | 0), base = (data.seed | 0) || 7;
      data.teams.forEach((team, ti) => { let w = 0, turns = 0, ph = [0, 0, 0, 0], dmg = 0;
        try { S.teamOk && !S.teamOk(team.map(u => u.name)) && (w = -1); } catch (e) { }
        if (w < 0) { out.push({ w: 0, n: 0, bad: true }); return; }
        for (let k = 0; k < n; k++) { const f = fight(team, base + k * 7919, false, data.rules || null); if (f.won) { w++; turns += f.turn; } else { ph[f.ph]++; dmg += (f.ph - 1) + (1 - f.bossPct); } }
        out.push({ w, n, turns: w ? turns / w : 0, lostAt: ph, prog: dmg }); postMessage({ id, prog: (ti + 1) / data.teams.length }); });
      postMessage({ id, r: out }); return; }
    // Stratégie : toutes les combinaisons de règles sur les mêmes 200 combats ; la meilleure est comparée au jeu de base.
    if (kind === 'strat') { const n = Math.max(20, data.n | 0 || 200), base = (data.seed | 0) || 11, V = [];
      for (const hold of [0, 1]) for (const heal of [0, 1]) for (const burst of [0, 1]) V.push({ hold, heal, burst });
      const res = V.map((R, vi) => { let w = 0, ph = [0, 0, 0, 0], turns = 0; const RR = R.hold || R.heal || R.burst ? R : null;
        for (let k = 0; k < n; k++) { const f = fight(data.team, base + k * 7919, false, RR); if (f.won) { w++; turns += f.turn; } else ph[f.ph]++; }
        postMessage({ id, prog: (vi + 1) / V.length }); return { R, w, n, lostAt: ph, turns: w ? turns / w : 0 }; });
      postMessage({ id, r: res }); return; }
  } catch (e) { postMessage({ id, err: String(e && e.message || e) }); }
};
