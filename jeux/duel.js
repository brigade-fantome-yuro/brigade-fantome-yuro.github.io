// Mini-jeu « Colisée » (Brigade Fantôme), #jeux/colisee (les anciens liens #jeux/duel redirigent ici).
// Salon à 2 ou plusieurs joueurs : avec ou sans règle. Avec règle : une règle du tournoi tirée au hasard au lancement.
// Puis 1 ban par joueur (secret), choix des équipes (cartes grisées par la règle et les bans), « Prêt »,
// écran scindé (pseudos + révélation des cartes) et combat dans le moteur du simulateur.
// À plusieurs : Équipes (duels 1 contre 1, l'équipe qui a le plus de victoires gagne) ou Royale (comme le Mercato royale).
// Le créateur du salon (l'hôte) fait tourner la partie ; tout passe par les canaux « broadcast » de Supabase Realtime.
// Aucune table : l'hôte garde l'état dans son navigateur (localStorage) pour reprendre après un rechargement.

const TIME = { ban: 30, pick: 180, move: 45, spec: 3 };
const RULES = [
  ['nohealer', 'Interdit : healer.'],
  ['nostunner', 'Interdit : stunner.'],
  ['notank', 'Interdit : tank.'],
  ['nodegats', 'Interdit : dégâts.'],
  ['nopoly', 'Interdit : polyvalence.'],
  ['ban2', 'Double ban : 2 bans par joueur.'],
  ['healer1', '1 healer obligatoire.'],
  ['noS', 'Interdit : les cartes du rang S de la tier list.'],
  ['budget', 'Budget : 10 points maximum (rang S 5, A 4, B 3, les autres 2).'],
  ['imposed', 'Carte imposée dans toutes les équipes.'],
  ['villains', 'Équipe de méchants uniquement.']];
const FORMATS = { duel: [2], equipes: [4, 6], royale: [3, 4, 6, 8] };
const TEAM_NAMES = ['Équipe rouge', 'Équipe bleue'];
const POOL_PAIRS = [[0, 1], [0, 2], [1, 2]];

let Z = null;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mkCode = n => Array.from({ length: n }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join('');
const $ = s => Z?.root.querySelector(s);
const fmtTxt = f => f.mode === 'duel' ? 'Duel 1 contre 1' : f.mode === 'equipes' ? `Équipes ${f.size / 2} contre ${f.size / 2}` : `Royale à ${f.size}`;

/* ===================== Cartes et règles ===================== */
const pool = () => (Z.ctx.S.kb?.cards || []).filter(c => c.r !== 'Transcendant');
const card = id => (Z.ctx.S.kb?.cards || []).find(c => c.id === +id);
const pts = c => ({ S: 5, A: 4, B: 3 }[Z.tier?.[c.id]] || 2);
const vil = c => !!Z.vil?.has(c.id);
const ruleTxt = r => !r ? 'Sans règle' : r.id === 'imposed' ? `Carte imposée : ${card(r.card)?.n || '?'} dans toutes les équipes.` : (RULES.find(x => x[0] === r.id)?.[1] || r.id);
const unit = (c, st) => { const s = Z.ctx.statsAt(c, st); return { name: c.n, rarity: 'Secret', image: Z.ctx.lrImg(c), hp: s.hp, atk: s.atk }; };
// Bans façon Brawl Stars classé (Nicolas 29/11) : tout le monde bannit en même temps, sans voir les bans adverses ;
// on voit ceux de ses coéquipiers (et on ne peut pas bannir la même carte qu'eux). À la fin du temps (ou quand tout le monde
// a banni), tous les bans sont révélés d'un coup, et une carte bannie est interdite à tous les joueurs.
const allBans = G => [...new Set(Object.values(G.bansPub || {}).flat().map(Number))];
const banN = G => G.rule?.id === 'ban2' ? 2 : 1;
const mateOf = (G, a, b) => a === b || (G.fmt.mode === 'equipes' && G.members.find(x => x.uid === a)?.team === G.members.find(x => x.uid === b)?.team);
const teamBans = (G, uid) => [...new Set(Object.entries(G.bans || {}).filter(([u]) => mateOf(G, u, uid)).flatMap(([, L]) => L).map(Number))];
// Raison pour laquelle une carte est interdite pour tout le monde (règle ou ban), sinon ''.
function forbid(G, c) {
  const r = G.rule, bans = allBans(G);
  if (bans.includes(c.id)) return 'Bannie';
  if (!r) return '';
  if (r.id === 'nohealer' && c.c === 'healer') return 'Interdite';
  if (r.id === 'nostunner' && c.c === 'stunner') return 'Interdite';
  if (r.id === 'notank' && c.c === 'tank') return 'Interdite';
  if (r.id === 'nodegats' && c.c === 'degats') return 'Interdite';
  if (r.id === 'nopoly' && c.c === 'polyvalence') return 'Interdite';
  if (r.id === 'noS' && Z.tier?.[c.id] === 'S') return 'Rang S';
  if (r.id === 'villains' && !vil(c)) return 'Pas méchant';
  return '';
}
// Équipe complète valable ? (texte de l'erreur, ou '')
function teamErr(G, ids) {
  if (!Array.isArray(ids) || ids.length !== 3 || new Set(ids).size !== 3) return 'Il faut 3 cartes différentes.';
  const cs = ids.map(card); if (cs.some(c => !c)) return 'Carte inconnue.';
  const roles = cs.map(c => c.c).filter(Boolean); if (new Set(roles).size !== roles.length) return 'Une seule carte par catégorie de technique (règle 3.0).';
  for (const c of cs) { const f = forbid(G, c); if (f) return `${c.n} : ${f.toLowerCase()}.`; }
  const r = G.rule;
  if (r?.id === 'healer1' && !cs.some(c => c.c === 'healer')) return 'Il faut un healer.';
  if (r?.id === 'budget' && cs.reduce((a, c) => a + pts(c), 0) > 10) return 'Budget de 10 points dépassé.';
  if (r?.id === 'imposed' && !ids.includes(+r.card)) return `${card(r.card)?.n || 'La carte imposée'} doit être dans l’équipe.`;
  return '';
}
// Carte grisée pendant le choix (règle, ban, rôle déjà pris, budget, place réservée à la carte imposée ou au healer).
function pickOff(G, mine, c) {
  if (mine.includes(c.id)) return false;
  if (forbid(G, c) || mine.length >= 3) return true;
  const cs = mine.map(card).filter(Boolean), r = G.rule;
  if (c.c && cs.some(x => x.c === c.c)) return true;
  if (r?.id === 'budget' && cs.reduce((a, x) => a + pts(x), 0) + pts(c) > 10) return true;
  if (r?.id === 'imposed' && mine.length === 2 && !mine.includes(+r.card) && c.id !== +r.card) return true;
  if (r?.id === 'healer1' && mine.length === 2 && !cs.some(x => x.c === 'healer') && c.c !== 'healer') return true;
  return false;
}
// Équipe valable au hasard (fin du temps de choix sans équipe prête).
function autoTeam(G, start = []) {
  for (let t = 0; t < 400; t++) {
    const mine = start.filter(id => card(id) && !forbid(G, card(id))).slice(0, 3);
    for (const c of shuffle(pool().slice())) { if (mine.length >= 3) break; if (!pickOff(G, mine, c)) mine.push(c.id); }
    if (!teamErr(G, mine)) return mine; start = [];
  }
  return [];
}
async function loadMeta() {
  if (Z.tier) return; const sb = Z.ctx.sb;
  try {
    const [{ data: tg }, { data: rm }] = await Promise.all([sb.from('content').select('data').eq('key', 'arena_tags').maybeSingle(), sb.from('content').select('tiers:data->tiers').eq('key', 'ranked_meta').maybeSingle()]);
    Z.vil = new Set(tg?.data?.villain || []); Z.tier = {}; (rm?.tiers || []).forEach(x => { Z.tier[x[0]] = x[2]; });
  } catch (e) { Z.tier = {}; Z.vil = new Set(); }
}

/* ===================== Page ===================== */
export async function page(m, arg, ctx) {
  if (/^duel(\/|$)/.test(arg || '')) { location.replace('#jeux/colisee' + String(arg).slice(4)); return; }
  cleanup();
  const parts = String(arg || '').split('/').filter(Boolean), code = (parts[1] || '').toUpperCase();
  Z = { ctx, root: m, timers: [], me: ctx.S.user.id, name: ctx.S.profile?.discord || 'Membre', moves: {}, done: {} };
  ensureCss();
  if (!/^[A-Z]{5}$/.test(code)) return hub(m);
  return room(m, code);
}
function cleanup() {
  if (!Z) return;
  try { Z.net?.close(); } catch (e) { /* rien */ }
  Z.timers.forEach(t => clearInterval(t)); try { Z.duel?.stop(); } catch (e) { /* rien */ }
  window.removeEventListener('hashchange', Z.onHash); if (Z.onOnl) window.removeEventListener('bf-online', Z.onOnl); Z = null;
}
function ensureCss() {
  if (document.getElementById('mjdCss')) return; const s = document.createElement('style'); s.id = 'mjdCss';
  s.textContent = `.mjd-test{background:var(--warn);color:#000;font-weight:700;border-radius:8px;padding:6px 10px;display:inline-block;margin-bottom:10px;font-size:13px}
  .mjd-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:10px}
  .mjd-mem{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.mjd-mem span{border:1px solid var(--line);border-radius:999px;padding:5px 12px;font-size:14px}
  .mjd-mem .t0{border-color:#c0392b}.mjd-mem .t1{border-color:#2f6fd6}.mjd-mem .off{opacity:.45}.mjd-mem button{all:unset;cursor:pointer}
  .mjd-rule{font-size:20px;font-weight:800;margin:6px 0;transition:opacity .15s}.mjd-rule.spin{opacity:.55}
  .mjd-tm{font-variant-numeric:tabular-nums;font-weight:700}.mjd-tm.hot{color:var(--blood2)}
  .mjd-row{display:flex;align-items:center;gap:10px;justify-content:space-between;border-top:1px solid var(--line);padding:8px 0;flex-wrap:wrap}
  .mjd-flt{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.mjd-flt input{flex:1;min-width:180px}
`;
  document.head.appendChild(s);
}

function hub(m) {
  m.innerHTML = `<p><a class="btn ghost" href="#jeux" style="min-height:36px">← Mini-jeux</a></p><section class="hero mx-hero"><span class="chip red">Mini-jeux</span><h1 style="margin-top:12px">Colisée</h1><p class="mute">Ban, choix des équipes et combat en 3 contre 3 dans le moteur du simulateur. Avec règle : une règle du tournoi est tirée au hasard au lancement.</p></section>
  <div class="card section"><h2>Créer un salon</h2><div class="mjd-opts">
    <div><label>Format</label><select id="dF"><option value="duel:2">Duel 1 contre 1</option><option value="equipes:4">Équipes 2 contre 2</option><option value="equipes:6">Équipes 3 contre 3</option><option value="royale:3">Royale à 3 (poule)</option><option value="royale:4">Royale à 4 (demies, finale)</option><option value="royale:6">Royale à 6 (2 poules, finale)</option><option value="royale:8">Royale à 8 (quarts, demies, finale)</option></select></div>
    <div><label>Règle</label><select id="dR"><option value="1">Avec règle (tirée au hasard)</option><option value="0">Sans règle</option></select></div>
    <div><label>Étoiles des cartes</label><select id="dS">${[0, 1, 2, 3, 4, 5].map(s => `<option value="${s}" ${s === 5 ? 'selected' : ''}>${s}★ pour tous</option>`).join('')}</select></div></div>
    <button class="btn primary section" id="dNew">Créer le salon</button></div>
  <div class="card section"><h2>Rejoindre</h2><div class="row"><input id="dCode" maxlength="5" placeholder="CODE" autocomplete="off" style="text-transform:uppercase;max-width:140px"><button class="btn primary" id="dJoin">Rejoindre</button></div><p class="red small" id="dErr"></p></div>
  <div class="card section"><h2>Règles du jeu</h2><ul class="small">
    <li>Avec règle : une règle du tournoi tirée au hasard au lancement (${RULES.map(r => r[1].replace(/\.$/, '')).map(esc).join(' · ')}).</li>
    <li>Chaque joueur bannit 1 carte (2 avec la règle « double ban »), en ${TIME.ban} s. Bans à l’aveugle comme en classé Brawl Stars : on ne voit pas les bans adverses (on voit ceux de son équipe), puis tous les bans sont révélés en même temps. Une carte bannie est interdite à tout le monde.</li>
    <li>Choix de l’équipe (${TIME.pick / 60} min) : 3 cartes, 1 par rôle, toutes aux mêmes étoiles. Les cartes interdites par la règle ou les bans sont grisées. Puis « Prêt ».</li>
    <li>Écran scindé avec les pseudos et la révélation des équipes, puis combat. ${TIME.move} s par coup (sinon coup automatique).</li>
    <li>Équipes : duels 1 contre 1 en même temps, l’équipe qui a le plus de victoires gagne (égalité : PV restants). Royale : comme le Mercato royale.</li></ul></div>`;
  m.querySelector('#dNew').onclick = () => {
    const [mode, size] = m.querySelector('#dF').value.split(':'), code = mkCode(5);
    try { sessionStorage.setItem('mjd-new-' + code, JSON.stringify({ mode, size: +size, rules: m.querySelector('#dR').value === '1', stars: +m.querySelector('#dS').value })); } catch (e) { /* rien */ }
    location.hash = '#jeux/colisee/' + code;
  };
  const join = () => { const c = m.querySelector('#dCode').value.trim().toUpperCase(); if (!/^[A-Z]{5}$/.test(c)) { m.querySelector('#dErr').textContent = 'Le code fait 5 lettres.'; return; } location.hash = '#jeux/colisee/' + c; };
  m.querySelector('#dJoin').onclick = join; m.querySelector('#dCode').onkeydown = e => { if (e.key === 'Enter') join(); };
}

/* ===================== Salon ===================== */
async function room(m, code) {
  Z.code = code;
  m.innerHTML = `<p><a class="btn ghost" href="#jeux/colisee" style="min-height:36px">← Colisée</a></p><div id="dBody"><div class="empty">Connexion au salon ${esc(code)}…</div></div>`;
  await loadMeta();
  { const S = Z.ctx.S; if (!S.members?.length) { const { data } = await Z.ctx.sb.from('profiles').select('id,discord,share,status').eq('status', 'approved'); S.members = data || []; } }
  Z.onOnl = () => { if (Z?.G?.stage === 'lobby' && !Z.invFocus) render(); }; window.addEventListener('bf-online', Z.onOnl);
  let fresh = null, saved = null;
  try { fresh = JSON.parse(sessionStorage.getItem('mjd-new-' + code) || 'null'); saved = JSON.parse(localStorage.getItem('mjd-' + code) || 'null'); } catch (e) { /* rien */ }
  if (saved && saved.host === Z.me) { Z.host = true; Z.G = saved; }
  else if (fresh) { Z.host = true; Z.G = newGame(code, fresh); }
  try { Z.my = JSON.parse(sessionStorage.getItem('mjd-my-' + code) || 'null') || {}; } catch (e) { Z.my = {}; }
  Z.my.pick = Z.my.pick || [];
  const net = Z.net = channel(code);
  net.on('state', G => { if (Z.host || !G) return; if (Z.G && G.seq < Z.G.seq) return; Z.G = G; Z.lastState = Date.now();
    if (G.stage === 'lobby' && meIdx(G) < 0 && G.members.length < G.fmt.size && Date.now() - (Z.helloAt || 0) > 3000) { Z.helloAt = Date.now(); net.send('hello', { uid: Z.me, name: Z.name }); }
    onState(); });
  net.on('hello', p => { if (Z.host) { hAct(p.uid, 'hello', p); } });
  net.on('act', p => { if (Z.host) hAct(p.uid, p.t, p); });
  net.on('mv', p => onMove(p));
  net.onPresence(ids => { Z.online = new Set(ids); if (Z.host) { if (Z.G.stage === 'lobby') { const before = Z.G.members.length; Z.G.members = Z.G.members.filter(x => x.bot || x.uid === Z.me || Z.online.has(x.uid)); if (Z.G.members.length !== before) { teamsFix(Z.G); commit(); } } } render(); });
  await net.start();
  if (Z.host) { if (!Z.G.members.some(x => x.uid === Z.me)) hAct(Z.me, 'hello', { uid: Z.me, name: Z.name }); else commit(); }
  else { net.send('hello', { uid: Z.me, name: Z.name }); Z.timers.push(setInterval(() => { if (!Z.G || Date.now() - (Z.lastState || 0) > 8000) net.send('hello', { uid: Z.me, name: Z.name }); }, 4000)); }
  Z.timers.push(setInterval(tick, 1000));
  Z.onHash = () => { if (!location.hash.startsWith('#jeux/colisee/' + code)) cleanup(); }; window.addEventListener('hashchange', Z.onHash);
  setTimeout(() => { if (Z && !Z.G) { const b = $('#dBody'); if (b) b.innerHTML = '<div class="empty">Salon introuvable : l’hôte n’est pas connecté, ou le code est faux.</div>'; } }, 9000);
}
function channel(code) {
  const sb = Z.ctx.sb, ch = sb.channel('mjduel-' + code, { config: { broadcast: { self: false }, presence: { key: Z.me } } });
  return {
    on: (ev, fn) => ch.on('broadcast', { event: ev }, ({ payload }) => fn(payload)),
    onPresence: fn => ch.on('presence', { event: 'sync' }, () => fn(Object.keys(ch.presenceState()))),
    start: () => new Promise(ok => { let done = false; ch.subscribe(s => { if (s === 'SUBSCRIBED' && !done) { done = true; ch.track({ uid: Z.me, t: Date.now() }); ok(); } }); setTimeout(() => { if (!done) { done = true; ok(); } }, 8000); }),
    send: (ev, payload) => ch.send({ type: 'broadcast', event: ev, payload }),
    close: () => { try { sb.removeChannel(ch); } catch (e) { /* rien */ } }
  };
}
function newGame(code, f) {
  return { v: 1, code, host: Z.me, seq: 0, fmt: { mode: f.mode, size: FORMATS[f.mode]?.includes(f.size) ? f.size : FORMATS[f.mode][0], rules: !!f.rules, stars: f.stars ?? 5 },
    members: [], stage: 'lobby', rule: null, bans: {}, bansPub: {}, banDone: {}, picks: {}, ready: {}, teams: {}, matches: [], round: 0, dl: 0, log: [], result: null };
}
// Ce que voient les autres : les bans restent secrets pendant la phase de ban, les équipes jusqu'au début des combats.
function pub(G) { const P = { ...G }; delete P.picks; if (G.stage !== 'fights' && G.stage !== 'over') P.teams = {}; return P; }
function commit() { const G = Z.G; G.seq++; try { localStorage.setItem('mjd-' + G.code, JSON.stringify(G)); } catch (e) { /* rien */ } Z.net.send('state', pub(G)); onState(); }
function act(t, p = {}) { if (Z.host) hAct(Z.me, t, p); else Z.net.send('act', { ...p, uid: Z.me, t }); }
const meIdx = G => G.members.findIndex(x => x.uid === Z.me);
function log(G, t) { G.log.unshift(t); G.log.length = Math.min(G.log.length, 40); }
function teamsFix(G) { if (G.fmt.mode !== 'equipes') return; const n = [0, 0]; G.members.forEach(x => { if (x.team == null || n[x.team] >= G.fmt.size / 2) x.team = n[0] <= n[1] ? 0 : 1; n[x.team]++; }); }

/* ---------- arbitre (chez l'hôte) ---------- */
function hAct(uid, t, p) {
  const G = Z.G; if (!G) return;
  const mi = G.members.findIndex(x => x.uid === uid);
  switch (t) {
    case 'hello': {
      if (mi < 0 && G.stage === 'lobby' && G.members.length < G.fmt.size) { G.members.push({ uid, name: String(p.name || 'Membre').slice(0, 40), team: null }); teamsFix(G); log(G, `${p.name} rejoint le salon.`); return commit(); }
      Z.net.send('state', pub(G)); if (G.stage === 'fights') resendMoves(); return;
    }
    case 'team': { if (uid !== G.host || G.stage !== 'lobby' || G.fmt.mode !== 'equipes') return; const x = G.members[p.i]; if (!x) return; const to = 1 - x.team, n = G.members.filter(y => y.team === to).length; if (n >= G.fmt.size / 2) { const y = G.members.find(z => z.team === to); y.team = x.team; } x.team = to; return commit(); }
    case 'bot': { if (uid !== G.host || G.stage !== 'lobby' || G.members.length >= G.fmt.size) return; const n = G.members.filter(x => x.bot).length + 1; G.members.push({ uid: 'bot-' + mkCode(6), name: 'IA ' + n, team: null, bot: true }); teamsFix(G); log(G, `IA ${n} rejoint le salon (joueur de test).`); return commit(); }
    case 'kick': { if (uid !== G.host || G.stage !== 'lobby' || !G.members[p.i] || G.members[p.i].uid === G.host) return; G.members.splice(p.i, 1); teamsFix(G); return commit(); }
    case 'start': {
      if (uid !== G.host || G.stage !== 'lobby' || G.members.length !== G.fmt.size) return;
      G.bans = {}; G.bansPub = {}; G.banDone = {}; G.picks = {}; G.ready = {}; G.teams = {}; G.matches = []; G.round = 0; G.result = null;
      if (G.fmt.rules) { const r = RULES[Math.floor(Math.random() * RULES.length)][0]; G.rule = { id: r }; if (r === 'imposed') { const L = pool().filter(c => c.c); G.rule.card = L[Math.floor(Math.random() * L.length)].id; } }
      else G.rule = null;
      G.stage = 'ban'; G.dl = Date.now() + (TIME.ban + (G.rule ? 3 : 0)) * 1000; G.ruleAt = Date.now();
      log(G, G.rule ? `Règle tirée : ${ruleTxt(G.rule)}` : 'Partie sans règle.'); return commit();
    }
    case 'ban': {
      if (G.stage !== 'ban' || mi < 0) return; const c = card(p.card); if (!c || (G.rule?.id === 'imposed' && c.id === +G.rule.card) || forbid(G, c)) return;
      if (teamBans(G, uid).includes(c.id)) return;
      const L = G.bans[uid] = G.bans[uid] || []; if (L.length >= banN(G)) return; L.push(c.id); G.banDone[uid] = L.length >= banN(G);
      if (G.members.every(x => G.banDone[x.uid])) return toPick(G); return commit();
    }
    case 'pick': {
      if (G.stage !== 'pick' || mi < 0) return; const ids = (p.team || []).map(Number).slice(0, 3);
      if (p.ready && teamErr(G, ids)) return; G.picks[uid] = ids; G.ready[uid] = !!p.ready;
      if (G.members.every(x => G.ready[x.uid])) return toFights(G); return commit();
    }
    case 'res': {
      if (G.stage !== 'fights') return; const m = G.matches[p.mid]; if (!m || m.w != null) return;
      if (uid !== G.members[m.a]?.uid && uid !== G.members[m.b]?.uid) return;
      if (p.w === -1) { m.seed = 1 + Math.floor(Math.random() * 2147483000); m.starter = Math.random() < .5 ? 0 : 1; m.moves = []; m.again = (m.again || 0) + 1; log(G, `${m.label} : égalité, le combat est rejoué.`); return commit(); }
      m.w = p.w === 0 ? m.a : m.b; m.hp = Array.isArray(p.hp) ? p.hp.map(v => Math.max(0, Math.round(+v || 0))) : [0, 0];
      log(G, `${m.label} : ${G.members[m.w].name} bat ${G.members[m.w === m.a ? m.b : m.a].name}.`);
      roundDone(G); return commit();
    }
    case 'again': { if (uid !== G.host || G.stage !== 'over') return; G.stage = 'lobby'; G.rule = null; G.matches = []; G.result = null; G.dl = 0; log(G, 'Nouvelle partie : même salon.'); return commit(); }
  }
}
function toPick(G) {
  G.bansPub = JSON.parse(JSON.stringify(G.bans || {})); G.banRevealAt = Date.now(); G.stage = 'pick'; G.dl = Date.now() + (TIME.pick + 4) * 1000;
  const L = allBans(G).map(id => card(id)?.n).filter(Boolean); log(G, L.length ? `Bannies : ${L.join(', ')}.` : 'Aucune carte bannie.'); commit();
}
function toFights(G) {
  G.members.forEach(x => { const t = G.picks[x.uid]; G.teams[x.uid] = t && G.ready[x.uid] && !teamErr(G, t) ? t : autoTeam(G, t || []); if (!G.ready[x.uid]) log(G, `${x.name} n’était pas prêt : équipe complétée au hasard.`); });
  G.stage = 'fights'; G.dl = 0; G.matches = []; G.round = 0;
  const N = G.members.length, ids = shuffle(G.members.map((_, i) => i));
  if (G.fmt.mode === 'duel') match(G, 0, 1, 1, 'Duel');
  else if (G.fmt.mode === 'equipes') { const T = [0, 1].map(t => G.members.map((x, i) => x.team === t ? i : -1).filter(i => i >= 0)); T[0].forEach((a, p) => match(G, a, T[1][p], 1, `Duel ${p + 1}`)); }
  else if (N === 3) { G.groups = [ids]; poolRound(G); }
  else if (N === 6) { G.groups = [ids.slice(0, 3), ids.slice(3)]; poolRound(G); }
  else { for (let j = 0; j < ids.length; j += 2) match(G, ids[j], ids[j + 1], 1, N === 8 ? 'Quart de finale' : 'Demi-finale'); }
  log(G, 'Les équipes sont prêtes : place aux combats !'); commit();
}
function match(G, a, b, round, label) { G.matches.push({ id: G.matches.length, a, b, w: null, hp: null, round, label, starter: Math.random() < .5 ? 0 : 1, seed: 1 + Math.floor(Math.random() * 2147483000), moves: [] }); G.round = round; }
function poolRound(G) { const r = G.round + 1; for (const [g, grp] of G.groups.entries()) { const [x, y] = POOL_PAIRS[r - 1]; match(G, grp[x], grp[y], r, G.groups.length === 1 ? `Poule, tour ${r}` : `Poule ${g ? 'B' : 'A'}, tour ${r}`); } }
function poolStand(G, grp) { return grp.map(i => { const M = G.matches.filter(m => m.label.startsWith('Poule') && (m.a === i || m.b === i) && m.w != null); return { i, w: M.filter(m => m.w === i).length, hp: M.reduce((s, m) => s + (m.hp ? (m.a === i ? m.hp[0] : m.hp[1]) : 0), 0) }; }).sort((p, q) => q.w - p.w || q.hp - p.hp); }
function roundDone(G) {
  const cur = G.matches.filter(m => m.round === G.round); if (cur.some(m => m.w == null)) return;
  if (G.fmt.mode === 'duel') return over(G, { champ: cur[0].w });
  if (G.fmt.mode === 'equipes') {
    const wins = [0, 0], hp = [0, 0]; for (const m of cur) { wins[G.members[m.w].team]++; if (m.hp) { hp[G.members[m.a].team] += m.hp[0]; hp[G.members[m.b].team] += m.hp[1]; } }
    return over(G, { team: wins[0] !== wins[1] ? (wins[0] > wins[1] ? 0 : 1) : hp[0] >= hp[1] ? 0 : 1, score: wins, why: wins[0] === wins[1] ? 'hp' : 'wins' });
  }
  if (G.groups) {
    if (G.round < 3) return poolRound(G);
    if (G.round === 3 && G.groups.length === 1) { const st = poolStand(G, G.groups[0]); return over(G, { champ: st[0].i, why: st[1] && st[1].w === st[0].w ? 'hp' : 'wins' }); }
    if (G.round === 3) { const a = poolStand(G, G.groups[0])[0].i, b = poolStand(G, G.groups[1])[0].i; return match(G, a, b, 4, 'Finale'); }
    return over(G, { champ: cur[0].w });
  }
  const win = cur.map(m => m.w); if (win.length === 1) return over(G, { champ: win[0] });
  for (let j = 0; j < win.length; j += 2) match(G, win[j], win[j + 1], G.round + 1, win.length === 4 ? 'Demi-finale' : 'Finale');
}
function over(G, r) { G.stage = 'over'; G.result = r; log(G, r.team != null ? `${TEAM_NAMES[r.team]} gagne ${r.score[r.team]}-${r.score[1 - r.team]}${r.why === 'hp' ? ' (aux PV restants)' : ''} !` : `${G.members[r.champ].name} gagne${G.fmt.mode === 'royale' ? ' la Royale' : ' le duel'} !`); }
function tick() {
  if (!Z?.G) return; const G = Z.G;
  if (Z.host && G.dl && Date.now() > G.dl) { G.dl = 0; if (G.stage === 'ban') toPick(G); else if (G.stage === 'pick') toFights(G); }
  if (Z.host) botsTick(G);
  Z.root.querySelectorAll('[data-dl]').forEach(el => { const s = Math.max(0, Math.ceil((+el.dataset.dl - Date.now()) / 1000)); el.textContent = s >= 60 ? `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')}` : s + ' s'; el.classList.toggle('hot', s <= 10); });
  if (!Z.host && Z.G && Z.online && !Z.online.has(G.host)) { const b = $('#dHost'); if (b) b.hidden = false; } else { const b = $('#dHost'); if (b) b.hidden = true; }
  fightTick();
}

/* ===================== Affichage ===================== */
function onState() {
  const G = Z.G; if (!G) return;
  // Nouvelle partie (nouveau tirage) : on oublie le ban et l'équipe de la partie précédente.
  if (G.ruleAt && Z.my.game !== G.ruleAt) { Z.my = { pick: [], game: G.ruleAt }; saveMy(); }
  (G.matches || []).forEach(m => { const L = Z.moves[m.id + ':' + m.seed] = Z.moves[m.id + ':' + m.seed] || []; (m.moves || []).forEach((mv, k) => { if (mv && !L[k]) L[k] = { ...mv, _at: 0 }; }); });
  render();
}
function saveMy() { try { sessionStorage.setItem('mjd-my-' + Z.code, JSON.stringify(Z.my)); } catch (e) { /* rien */ } }
function render() {
  const G = Z?.G, B = $('#dBody'); if (!G || !B) return;
  window.__bfLive = !!G && !['lobby','over'].includes(G.stage);   // partie en cours : pas de mise à jour du site pendant ce temps (app.js)
  if (G.stage === 'fights' && Z.view?.startsWith('fight')) {
    const m = G.matches[+Z.view.split(':')[1]];
    if (m && Z.duel && m.w == null && Z.duel.key !== m.id + ':' + m.seed) { openFight(m.id); return; }   // égalité : combat rejoué
    if (m && (m.w == null || Z.keepEnd)) return;
  }
  if (Z.view?.startsWith('fight') && !Z.keepEnd) stopDuel();
  // Joueur dont le combat est prêt : le simulateur s'ouvre tout seul (une fois par combat).
  if (G.stage === 'fights') { const me = meIdx(G), mm = G.matches.find(m => m.round === G.round && m.w == null && (m.a === me || m.b === me)); if (mm && Z.autoOpen !== mm.id + ':' + mm.seed) { Z.autoOpen = mm.id + ':' + mm.seed; openFight(mm.id); return; } }
  const head = `<div class="card section"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px"><div><span class="small mute">Salon</span> <b style="font-size:22px;letter-spacing:2px">${esc(G.code)}</b> <span class="chip">${esc(fmtTxt(G.fmt))}</span> <span class="chip">${G.fmt.rules ? 'Avec règle' : 'Sans règle'}</span> <span class="chip">${G.fmt.stars}★</span></div>${G.stage === 'lobby' ? '<button class="btn ghost" id="dCopy" style="min-height:34px">Copier le lien</button>' : ''}</div><p class="small red" id="dHost" hidden>L’hôte n’est plus connecté : la partie reprendra à son retour.</p></div>`;
  let body = '';
  if (G.stage === 'lobby') body = lobbyHTML(G);
  else if (G.stage === 'ban') body = banHTML(G);
  else if (G.stage === 'pick') body = pickHTML(G);
  else if (G.stage === 'fights') body = fightsHTML(G);
  else if (G.stage === 'over') body = overHTML(G);
  B.innerHTML = head + body + `<details class="card section"><summary class="small">Journal</summary><p class="small">${G.log.map(esc).join('<br>')}</p></details>`;
  wire(G);
  if (G.stage === 'ban' && G.rule && Z.spun !== G.ruleAt) spinRule(G);
  // Changement de phase (ban, choix des équipes) : la page se place sur la règle et la grille des personnages, sans avoir à défiler (Nicolas 29/11).
  if (Z.lastStage !== G.stage) { Z.lastStage = G.stage; if (G.stage === 'ban' || G.stage === 'pick') requestAnimationFrame(() => { const el = $('#dPhase'); if (!el) return; const top = [...document.querySelectorAll('header, .topbar, #n2top, .nav2')].reduce((h, x) => { const r = x.getBoundingClientRect(); return r.top <= 0 && r.bottom > h && getComputedStyle(x).position.match(/fixed|sticky/) ? r.bottom : h; }, 0); window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - top - 10), behavior: 'smooth' }); }); }
}
const memChip = (G, x, i) => `<span class="${G.fmt.mode === 'equipes' ? 't' + x.team : ''} ${!x.bot && Z.online && !Z.online.has(x.uid) ? 'off' : ''}">${x.uid === G.host ? '👑 ' : x.bot ? '🤖 ' : ''}${esc(x.name)}${x.uid === Z.me ? ' (toi)' : ''}${Z.host && G.stage === 'lobby' && G.fmt.mode === 'equipes' ? ` <button data-team="${i}" title="Changer d’équipe">⇄</button>` : ''}${Z.host && G.stage === 'lobby' && x.uid !== G.host ? ` <button data-kick="${i}" title="Retirer">✕</button>` : ''}</span>`;
function lobbyHTML(G) {
  const full = G.members.length === G.fmt.size, inRoom = meIdx(G) >= 0;
  const list = G.fmt.mode === 'equipes' ? [0, 1].map(t => `<div style="margin-top:10px"><b>${TEAM_NAMES[t]}</b><div class="mjd-mem">${G.members.map((x, i) => x.team === t ? memChip(G, x, i) : '').join('') || '<span class="small mute">vide</span>'}</div></div>`).join('') : `<div class="mjd-mem">${G.members.map((x, i) => memChip(G, x, i)).join('')}</div>`;
  return `<div class="card section"><h2>Joueurs ${G.members.length}/${G.fmt.size}</h2>${list}
    ${!inRoom ? '<p class="small red">Le salon est complet.</p>' : ''}
    ${inRoom && !full ? invHTML(G) : ''}
    ${Z.host ? `<div class="row section"><button class="btn primary" id="dStart" ${full ? '' : 'disabled'}>Lancer la partie</button><span class="small mute">${full ? '' : 'En attente de joueurs : envoie le code ou le lien.'}</span></div>${G.fmt.mode === 'equipes' ? '<p class="small mute">⇄ pour changer un joueur d’équipe. Les duels se font dans l’ordre d’arrivée de chaque équipe (1er contre 1er…).</p>' : ''}` : `<p class="small">${full ? 'Le salon est complet : l’hôte va lancer la partie.' : 'En attente des autres joueurs…'}</p>`}</div>`;
}
// Invitation par pseudo Discord : message direct (canal de présence du site) aux membres en ligne, bandeau « Rejoindre » chez eux (29/11).
function invHTML(G) {
  const S = Z.ctx.S, inRoom = new Set(G.members.map(x => x.uid)), onl = new Set((S.online || []).map(o => o.id));
  const q = String(Z.invQ || '').trim().replace(/^@+/, '').toLowerCase(), sent = Z.invSent || (Z.invSent = new Set());
  const mem = (S.members || []).filter(x => x.id !== S.user.id && !inRoom.has(x.id) && (!q || (x.discord || '').toLowerCase().includes(q)))
    .sort((a, b) => (onl.has(b.id) - onl.has(a.id)) || (a.discord || '').localeCompare(b.discord || '')).slice(0, 40);
  return `<div class="section"><b>📨 Inviter un membre</b> <span class="small mute">Il reçoit un bandeau « Rejoindre » sur le site (membres en ligne).</span>
    <input id="dInvQ" placeholder="Pseudo Discord…" value="${esc(Z.invQ || '')}" autocomplete="off" style="margin-top:8px"><div class="mx-inv-list">${mem.map(x => { const o = onl.has(x.id), d = sent.has(x.id); return `<button class="mx-inv ${d ? 'on' : ''}" data-inv="${x.id}" ${o && !d ? '' : 'disabled'} ${o ? '' : 'style="opacity:.45"'}>${o ? '🟢 ' : ''}${esc(x.discord || '?')}${d ? ' ✓' : o ? '' : ' · hors ligne'}</button>`; }).join('') || '<span class="small mute">Aucun membre trouvé.</span>'}</div></div>`;
}
const tileHTML = (G, c, cls, extra = '') => { const s = Z.ctx.statsAt(c, G.fmt.stars); return `<button class="ar-c ${cls}" data-c="${c.id}" ${cls.includes('off') ? 'disabled' : ''}><img src="${esc(Z.ctx.lrImg(c))}" alt="" loading="lazy"><b>${esc(c.n)}</b><span class="small">${c.c ? Z.ctx.ROLE?.[c.c] || c.c : 'Sans rôle'}${c.p ? ' · UR' : ' · LR'}</span><span class="small mute">${s.hp} PV · ${s.atk} ATQ${G.rule?.id === 'budget' ? ` · ${pts(c)} pts` : ''}</span>${extra}</button>`; };
const fltHTML = () => `<div class="mjd-flt"><input id="dQ" placeholder="Chercher une carte ou un anime" value="${esc(Z.q || '')}" autocomplete="off"><select id="dRo" style="width:auto"><option value="">Tous les rôles</option>${Object.entries(Z.ctx.ROLE || {}).map(([k, v]) => `<option value="${k}" ${Z.ro === k ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></div>`;
const shown = () => { const q = (Z.q || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); return pool().filter(c => (!Z.ro || c.c === Z.ro) && (!q || (c.n + ' ' + (c.a || '')).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q))); };
const ruleBox = G => `<p class="small mute" style="margin:0">${G.fmt.rules ? 'Règle tirée au hasard' : 'Partie sans règle'}</p><div class="mjd-rule" id="dRule">${esc(G.fmt.rules ? ruleTxt(G.rule) : '1 ban par joueur')}</div>`;
function banHTML(G) {
  const me = meIdx(G), mine = (G.bans || {})[Z.me] || [], n = banN(G), imp = G.rule?.id === 'imposed' ? +G.rule.card : null, all = me < 0 ? [] : teamBans(G, Z.me);
  const who = G.members.map(x => { const L = (G.bans || {})[x.uid] || [], see = me >= 0 && mateOf(G, x.uid, Z.me); return `${esc(x.name)} : ${see && L.length ? L.map(id => '<b>' + esc(card(id)?.n || '?') + '</b>').join(', ') : G.banDone[x.uid] ? '✅ a banni' : '…'}`; }).join(' · ');
  if (me < 0) return `<div class="card section" id="dPhase">${ruleBox(G)}<p><b>Phase de ban</b> · <span class="mjd-tm" data-dl="${G.dl}"></span></p><p class="small">${who}</p></div>`;
  return `<div class="card section" id="dPhase">${ruleBox(G)}<p><b>${n > 1 ? `Bannis ${n} cartes` : 'Bannis une carte'}</b> <span class="small mute">(à l’aveugle : les bans adverses sont révélés à la fin${G.fmt.mode === 'equipes' ? ', tu vois ceux de ton équipe' : ''})</span> · <span class="mjd-tm" data-dl="${G.dl}"></span></p>
    <p class="small">${mine.length >= n ? 'Ban envoyé : en attente des autres.' : `Clique sur une carte pour la bannir${n > 1 ? ` (${mine.length}/${n})` : ''}. Le ban est définitif.`}</p><p class="small">Bans : ${who}</p></div>
    ${fltHTML()}<div class="ar-grid" id="dGrid">${shown().map(c => tileHTML(G, c, (all.includes(c.id) ? 'ban off' : (forbid(G, c) || c.id === imp || mine.length >= n) ? 'off' : ''), all.includes(c.id) ? `<i class="ar-tag">${mine.includes(c.id) ? 'Ton ban' : 'Ban équipe'}</i>` : c.id === imp ? '<i class="ar-tag" style="background:var(--warn);color:#000">Imposée</i>' : '')).join('')}</div>`;
}
function pickHTML(G) {
  const me = meIdx(G), mine = Z.my.pick || [], rd = !!G.ready[Z.me], err = mine.length === 3 ? teamErr(G, mine) : '';
  const bans = allBans(G).map(id => card(id)?.n).filter(Boolean), imp = G.rule?.id === 'imposed' ? +G.rule.card : null;
  const who = G.members.map(x => `${esc(x.name)} ${G.ready[x.uid] ? '✅ prêt' : '…'}`).join(' · ');
  const fresh = Z.revSeen !== G.banRevealAt && Date.now() - (G.banRevealAt || 0) < 4000; Z.revSeen = G.banRevealAt;   // animation de révélation une seule fois
  const rev = Object.entries(G.bansPub || {}).flatMap(([u, L]) => L.map(id => [u, +id])).filter(([, id]) => card(id));
  const revHTML = `<div class="mjd-bans ${fresh ? 'fresh' : ''}"><b class="small">Bans révélés</b><div class="mjd-banrow">${rev.length ? rev.map(([u, id], k) => { const c = card(id); return `<figure style="--k:${k}"><img src="${esc(Z.ctx.lrImg(c))}" alt=""><i>BANNI</i><figcaption>${esc(c.n)}<small>${esc(G.members.find(x => x.uid === u)?.name || '?')}</small></figcaption></figure>`; }).join('') : '<span class="small mute">Aucun ban.</span>'}</div></div>`;
  const head = `<div class="card section" id="dPhase">${ruleBox(G)}${revHTML}<p><b>Choix des équipes</b> · <span class="mjd-tm" data-dl="${G.dl}"></span></p><p class="small mute">${who}</p>`;
  if (me < 0) return head + '</div>';
  const used = mine.map(card).filter(Boolean).reduce((a, c) => a + pts(c), 0);
  const why = c => { const f = forbid(G, c); return f ? `<i class="ar-tag">${f}</i>` : c.id === imp ? '<i class="ar-tag" style="background:var(--warn);color:#000">Imposée</i>' : ''; };
  return head + `<div class="ar-team" id="dTeam">${[0, 1, 2].map(i => { const c = card(mine[i]); return c ? tileHTML(G, c, 'on' + (rd ? ' off' : '')) : `<div class="ar-c empty">Carte ${i + 1}</div>`; }).join('')}</div>
    ${G.rule?.id === 'budget' ? `<p class="small">Points : <b>${used}/10</b></p>` : ''}${err ? `<p class="small red">${esc(err)}</p>` : ''}
    <div class="row section"><button class="btn primary" id="dReady" ${mine.length === 3 && !err ? '' : 'disabled'}>${rd ? '✅ Prêt (annuler)' : 'Prêt'}</button><span class="small mute">${rd ? 'Équipe envoyée : en attente des autres.' : 'Ton équipe reste secrète jusqu’au combat.'}</span></div></div>
    ${rd ? '' : fltHTML() + `<div class="ar-grid" id="dGrid">${shown().map(c => tileHTML(G, c, mine.includes(c.id) ? 'on' : pickOff(G, mine, c) ? 'off' : '', why(c))).join('')}</div>`}`;
}
const nm = (G, i) => esc(G.members[i]?.name || '?');
function fightsHTML(G) {
  const me = meIdx(G), cur = G.matches.filter(m => m.round === G.round), mineM = cur.find(m => (m.a === me || m.b === me) && m.w == null);
  const row = m => `<div class="mjd-row"><span><span class="small mute">${esc(m.label)}</span><br><b>${nm(G, m.a)}</b> contre <b>${nm(G, m.b)}</b></span>${m.w != null ? `<span class="chip">${nm(G, m.w)} gagne</span>` : (m.a === me || m.b === me) ? `<button class="btn primary" data-play="${m.id}">Jouer mon combat</button>` : `<button class="btn" data-watch="${m.id}">Regarder</button>`}</div>`;
  let extra = '';
  if (G.fmt.mode === 'equipes') { const w = [0, 0]; cur.forEach(m => { if (m.w != null) w[G.members[m.w].team]++; }); extra = `<p><b>${TEAM_NAMES[0]} ${w[0]} - ${w[1]} ${TEAM_NAMES[1]}</b></p>`; }
  if (G.groups) extra = G.groups.map((g, gi) => `<p class="small"><b>${G.groups.length > 1 ? 'Poule ' + (gi ? 'B' : 'A') : 'Poule'}</b> : ${poolStand(G, g).map(s => `${nm(G, s.i)} ${s.w} V`).join(' · ')}</p>`).join('');
  const past = G.matches.filter(m => m.round !== G.round);
  return `<div class="card section"><h2>Combats</h2>${extra}${cur.map(row).join('')}${mineM ? '<p class="small">Ton combat est prêt : clique sur « Jouer mon combat ».</p>' : ''}${past.length ? `<details><summary class="small">Tours précédents</summary>${past.map(row).join('')}</details>` : ''}</div>`;
}
function overHTML(G) {
  const r = G.result || {}, me = meIdx(G);
  const title = r.team != null ? `${TEAM_NAMES[r.team]} gagne ${r.score[r.team]}-${r.score[1 - r.team]}${r.why === 'hp' ? ' aux PV restants' : ''}` : `${nm(G, r.champ)} gagne${r.champ === me ? ' : bravo !' : ''}`;
  return `<div class="card section"><h2>🏆 ${title}</h2>${G.matches.map(m => `<div class="mjd-row"><span class="small">${esc(m.label)} : <b>${nm(G, m.a)}</b> contre <b>${nm(G, m.b)}</b></span><span class="chip">${m.w != null ? nm(G, m.w) + ' gagne' : '—'}</span></div>`).join('')}
    ${Z.host ? '<div class="row section"><button class="btn primary" id="dAgain">Rejouer dans le même salon</button><a class="btn ghost" href="#jeux/colisee">Quitter le salon</a></div>' : '<p class="small mute">L’hôte peut relancer une partie dans le même salon.</p><div class="row section"><a class="btn ghost" href="#jeux/colisee">Quitter le salon</a></div>'}</div>`;
}
function wire(G) {
  const R = Z.root, on = (s, f) => { const el = R.querySelector(s); if (el) el.onclick = f; };
  on('#dCopy', () => { navigator.clipboard?.writeText(location.origin + location.pathname + '#jeux/colisee/' + G.code).then(() => Z.ctx.toast?.('Lien copié')); });
  const iq = R.querySelector('#dInvQ'); if (iq) { if (Z.invFocus) { iq.focus(); iq.setSelectionRange(iq.value.length, iq.value.length); } iq.onfocus = () => { Z.invFocus = true; }; iq.onblur = () => { Z.invFocus = false; }; iq.oninput = () => { Z.invQ = iq.value; clearTimeout(Z.iqT); Z.iqT = setTimeout(render, 160); }; }
  R.querySelectorAll('[data-inv]').forEach(b => b.onclick = () => { const S = Z.ctx.S, to = b.dataset.inv;
    if (!S.presCh) { Z.ctx.toast?.('Invitation impossible : connexion au site en cours.'); return; }
    S.presCh.send({ type: 'broadcast', event: 'colinv', payload: { to, code: G.code, from: S.profile?.discord || 'Un membre', fmt: fmtTxt(G.fmt), at: Date.now() } });
    (Z.invSent || (Z.invSent = new Set())).add(to); Z.ctx.toast?.('Invitation envoyée à ' + ((S.members || []).find(x => x.id === to)?.discord || 'ce membre')); render(); });
  on('#dStart', () => act('start')); on('#dBot', () => act('bot')); on('#dAgain', () => act('again'));
  R.querySelectorAll('[data-team]').forEach(b => b.onclick = () => act('team', { i: +b.dataset.team }));
  R.querySelectorAll('[data-kick]').forEach(b => b.onclick = () => act('kick', { i: +b.dataset.kick }));
  const q = R.querySelector('#dQ'); if (q) { q.oninput = () => { Z.q = q.value; clearTimeout(Z.qT); Z.qT = setTimeout(() => { const pos = q.selectionStart; render(); const q2 = R.querySelector('#dQ'); if (q2) { q2.focus(); q2.setSelectionRange(pos, pos); } }, 160); }; }
  const ro = R.querySelector('#dRo'); if (ro) ro.onchange = () => { Z.ro = ro.value; render(); };
  if (G.stage === 'ban') R.querySelectorAll('#dGrid .ar-c').forEach(b => b.onclick = () => { if (b.disabled) return; b.disabled = true; act('ban', { card: +b.dataset.c }); });
  if (G.stage === 'pick') {
    const send = rdy => act('pick', { team: Z.my.pick, ready: rdy });
    R.querySelectorAll('#dGrid .ar-c, #dTeam .ar-c[data-c]').forEach(b => b.onclick = () => { if (G.ready[Z.me]) return; const id = +b.dataset.c, P = Z.my.pick; Z.my.pick = P.includes(id) ? P.filter(x => x !== id) : [...P, id].slice(0, 3); Z.my.stage = 'pick'; saveMy(); render(); clearTimeout(Z.pT); Z.pT = setTimeout(() => send(false), 300); });
    on('#dReady', () => { clearTimeout(Z.pT); send(!G.ready[Z.me]); });
  }
  R.querySelectorAll('[data-play],[data-watch]').forEach(b => b.onclick = () => openFight(+(b.dataset.play ?? b.dataset.watch)));
}
// Tirage de la règle : défilement rapide des règles puis arrêt sur la règle tirée.
function spinRule(G) {
  Z.spun = G.ruleAt; const el = $('#dRule'); if (!el || Date.now() - G.ruleAt > 4000) return;
  el.classList.add('spin'); let k = 0; const end = G.ruleAt + 2600;
  const step = () => { const e2 = $('#dRule'); if (!e2 || !Z) return; if (Date.now() >= end) { e2.textContent = ruleTxt(G.rule); e2.classList.remove('spin'); return; } e2.textContent = RULES[k++ % RULES.length][1]; setTimeout(step, 90 + k * 6); };
  step();
}

/* ===================== Combats ===================== */
// Coups reçus : rangés par combat (id + graine, car un combat nul est rejoué avec une nouvelle graine).
function onMove(p) {
  const G = Z.G; if (!G) return; const m = G.matches[p.mid]; if (!m || m.seed !== p.seed) return;
  const L = Z.moves[p.mid + ':' + p.seed] = Z.moves[p.mid + ':' + p.seed] || [];
  if (!L[p.k]) L[p.k] = { i: p.mv.i, a: p.mv.a, t: p.mv.t, s: p.s, _at: Date.now() };
  if (Z.host && !m.moves[p.k]) { m.moves[p.k] = { i: p.mv.i, a: p.mv.a, t: p.mv.t, s: p.s }; clearTimeout(Z.svT); Z.svT = setTimeout(() => { try { localStorage.setItem('mjd-' + G.code, JSON.stringify(G)); } catch (e) { /* rien */ } }, 600); }
  Z.duel?.feed();
}
function resendMoves() { const G = Z.G; (G.matches || []).forEach(m => { if (m.w == null) (m.moves || []).forEach((mv, k) => { if (mv) Z.net.send('mv', { mid: m.id, seed: m.seed, k, mv, s: mv.s }); }); }); }
function stopDuel() { try { Z.duel?.stop(); } catch (e) { /* rien */ } Z.duel = null; Z.view = ''; Z.keepEnd = false; }
async function openFight(mid) {
  const G = Z.G, m = G.matches[mid]; if (!m) return; stopDuel();
  const me = meIdx(G), side = me === m.a ? 0 : me === m.b ? 1 : null;
  Z.view = 'fight:' + mid; Z.keepEnd = false;
  $('#dBody').innerHTML = `<div class="card section"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px"><b>${esc(m.label)} : ${nm(G, m.a)} contre ${nm(G, m.b)}</b><span class="small" id="dMoveT"></span><button class="btn ghost" id="dBack" style="min-height:34px">${side == null ? '← Retour aux combats' : '← Salon'}</button></div></div><div class="cs-wrap" style="grid-template-columns:1fr"><div class="cs-stage" id="dHostF"></div></div><p class="small mute section">${side == null ? `Mode spectateur : ${TIME.spec} s de différé.` : `${TIME.move} s par coup, sinon un coup est joué automatiquement.`}</p>`;
  $('#dBack').onclick = () => { stopDuel(); render(); };
  let W; try { W = await Z.ctx.loadBattleFrame($('#dHostF')); } catch (e) { $('#dHostF').innerHTML = '<p class="red">Impossible de charger le moteur de combat.</p>'; return; }
  if (!Z || Z.view !== 'fight:' + mid) return;
  Z.duel = duelDriver(W, m, side);
}
function duelDriver(W, m0, side) {
  const G = Z.G, spec = side == null, me = spec ? 0 : side, key = m0.id + ':' + m0.seed;
  const team = s => (G.teams[G.members[s === 0 ? m0.a : m0.b].uid] || []).map(id => unit(card(id), G.fmt.stars));
  const A = team(me), B = team(1 - me), names = [G.members[m0.a].name, G.members[m0.b].name], E = W.BFDuel.engine;
  W.__arSeed = m0.seed | 0; W.__arIdx = 0;
  if (!W.__arWrapped) {
    const rng = salt => { let s = (W.__arSeed ^ Math.imul(W.__arIdx + 1, 2654435761) ^ salt) | 0; return () => { s = s + 0x6D2B79F5 | 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; };
    const wrap = (fn, salt) => function () { const R = W.Math.random; W.Math.random = rng(salt); try { return fn.apply(this, arguments); } finally { W.Math.random = R; } };
    W.duelAdvanceCore = wrap(W.duelAdvanceCore, 0x1F2E3D); W.duelAfter = wrap(W.duelAfter, 0x4C5B6A); W.__arWrapped = 1;
  }
  const moves = () => Z.moves[key] = Z.moves[key] || [];
  let applied = 0, waiter = null, lastLen = 1, stopped = false, done = false;
  const D0 = { dl: 0, tk: -1 };
  const flush = () => {
    if (!waiter || stopped) return; const mv = moves()[applied]; if (!mv) return;
    if (!spec && (mv.s ^ me) !== 1) return;
    const w = waiter; waiter = null; const go = () => { if (!stopped) w({ i: mv.i, a: mv.a, t: mv.t }); };
    if (spec) { const d = (mv._at || 0) + TIME.spec * 1000 - Date.now(); if (d > 0) setTimeout(go, d); else go(); } else go();
  };
  const onChange = info => {
    const H = info.hist;
    if (H.length > lastLen) {
      for (let k = lastLen; k < H.length; k++) {
        const h = H[k], idx = applied; applied++; W.__arIdx = applied;
        if (!spec && (h.side === 0 || bot)) { const s0 = h.side === 0 ? me : 1 - me; const mv = { i: h.mv.i, a: h.mv.a, t: h.mv.t }; const L = moves(); if (!L[idx]) L[idx] = { ...mv, s: s0, _at: Date.now() }; Z.net.send('mv', { mid: m0.id, seed: m0.seed, k: idx, mv, s: s0 }); if (Z.host) onMove({ mid: m0.id, seed: m0.seed, k: idx, mv, s: s0 }); if (h.side === 0) D0.dl = 0; }
      }
      lastLen = H.length;
    }
    const D = info.D;
    if (D.winner != null && !done) {
      done = true; Z.keepEnd = true;
      if (!spec) {
        const wl = D.winner === 'draw' ? -1 : (D.winner ^ me), b = D.b, hpMe = b.players.reduce((a, u) => a + Math.max(0, u.hp), 0), hpOp = b.enemies.reduce((a, u) => a + Math.max(0, u.hp), 0);
        const hp = me === 0 ? [hpMe, hpOp] : [hpOp, hpMe];
        setTimeout(() => act('res', { mid: m0.id, w: wl, hp }), 1500);
      }
      setTimeout(() => { if (Z && Z.view === 'fight:' + m0.id) { Z.keepEnd = false; const b = $('#dBack'); if (b) b.textContent = '← Retour au salon'; } }, 6000);
    } else if (!spec && D.winner == null && D.s === 0 && H.length - 1 === info.idx && D0.tk !== H.length) { D0.tk = H.length; D0.dl = Date.now() + TIME.move * 1000; }
  };
  const ai = spec ? [true, true] : [false, true];
  const nmL = spec ? names : [names[me], names[1 - me]];
  // Adversaire IA (test) : ses coups sont choisis ici par l'IA du simulateur, puis envoyés comme ceux d'un joueur.
  const bot = !spec && !!G.members[me === 0 ? m0.b : m0.a]?.bot;
  const pick = D => { if (bot) { const L = moves(); if (L[applied]) return Promise.resolve({ i: L[applied].i, a: L[applied].a, t: L[applied].t }); return new Promise(ok => setTimeout(() => { if (stopped) return; let x = null; try { x = E.policyStep(D); } catch (e) { /* rien */ } ok(x ? x.mv : null); }, 700)); } return new Promise(ok => { waiter = ok; flush(); }); };
  W.BFDuel.mount(null, { frame: true, A, B, names: spec ? nmL : ['Toi', nmL[1]], ai, aiPick: pick, remote: true, onBad: () => Z.ctx.toast?.('Coup impossible selon le moteur.'), onChange });
  const starterL = m0.starter ^ me;
  const past = moves().filter(Boolean), keep = spec ? Math.max(0, past.length - 1) : past.length;
  if (keep) {
    let D = E.start(A, B, starterL);
    for (let k = 0; k < keep; k++) { W.__arIdx = k; try { D = E.step(D, past[k]); } catch (e) { break; } }
    applied = keep; W.__arIdx = applied; lastLen = 1; W.BFDuel.jump(D);
  } else {
    const intro = W.yuroMatchIntro ? W.yuroMatchIntro({ names: nmL, teams: [A, B], kanji: '決', eyebrow: 'Colisée · ' + m0.label + (G.rule ? ' · ' + ruleTxt(G.rule).replace(/\.$/, '') : ''), meLabel: spec ? 'JOUEUR 1' : 'TOI' }) : Promise.resolve();
    intro.then(() => { if (!stopped) { lastLen = 1; W.BFDuel.start(starterL); } });
  }
  return {
    key, feed: flush, D0, W, me, spec,
    stop: () => { stopped = true; try { W.BFDuel.stop(); } catch (e) { /* rien */ } }
  };
}
// Chrono de 45 s par coup : à zéro, une carte prête attaque (ou lance sa technique) automatiquement.
function fightTick() {
  const d = Z?.duel; if (!d || d.spec) return; const W = d.W, el = $('#dMoveT');
  let D; try { D = W.BFDuel.info().D; } catch (e) { return; } if (!D) return;
  const mine = D.winner == null && D.s === 0;
  if (el) el.innerHTML = D.winner != null ? '' : mine && d.D0.dl ? `À toi : <b class="mjd-tm ${d.D0.dl - Date.now() < 10000 ? 'hot' : ''}">${Math.max(0, Math.ceil((d.D0.dl - Date.now()) / 1000))} s</b>` : 'Au tour de ton adversaire…';
  if (mine && d.D0.dl && Date.now() > d.D0.dl && !W.infinityPlayback.animating) {
    d.D0.dl = 0; const pb = W.BFDuel.engine.persp(D.b, 0), n0 = W.BFDuel.info().hist.length;
    for (let i = 0; i < pb.players.length && W.BFDuel.info().hist.length === n0; i++) {
      if (!W.BFDuel.engine.ready(pb.players[i])) continue; W.infinityPlayback.active = i;
      for (const a of ['attack', 'skill']) { try { W.performInfinityAction(a); } catch (e) { /* rien */ } if (W.BFDuel.info().hist.length !== n0) break; }
    }
  }
}

/* ===================== Joueurs IA (tests) ===================== */
// Chez l'hôte : les IA bannissent et choisissent leur équipe quelques secondes après le début de chaque phase,
// et un combat entre deux IA est simulé directement avec le moteur du simulateur.
function botsTick(G) {
  const bots = G.members.filter(x => x.bot); if (!bots.length) return;
  const t0 = G.stage === 'ban' ? G.ruleAt + (G.rule ? 3000 : 0) : G.dl - TIME.pick * 1000;
  if (G.stage === 'ban') for (const b of bots) { if (G.banDone[b.uid] || Date.now() < t0 + 2000 + (b.uid.charCodeAt(5) % 5) * 500) continue; const imp = G.rule?.id === 'imposed' ? +G.rule.card : null; const tb = teamBans(G, b.uid), L = pool().filter(c => c.id !== imp && !forbid(G, c) && !tb.includes(c.id)); const c = L[Math.floor(Math.random() * L.length)]; if (c) return hAct(b.uid, 'ban', { card: c.id }); }
  if (G.stage === 'pick') for (const b of bots) { if (G.ready[b.uid] || Date.now() < t0 + 3000 + (b.uid.charCodeAt(5) % 5) * 700) continue; const t = autoTeam(G); if (t.length === 3) return hAct(b.uid, 'pick', { team: t, ready: true }); }
  if (G.stage === 'fights') for (const m of G.matches) { if (m.round !== G.round || m.w != null || m.sim || !G.members[m.a].bot || !G.members[m.b].bot) continue; m.sim = 1; simBots(G, m); }
}
let SIMW = null;
function simBots(G, m) {
  const team = i => (G.teams[G.members[i].uid] || []).map(id => unit(card(id), G.fmt.stars));
  try {
    if (!SIMW) { const url = new URL('engine3.js?v=' + (Z.ctx.APP_V || ''), location.href).href, base = new URL('./', location.href).href; SIMW = new Worker(URL.createObjectURL(new Blob([`self.__bfBase=${JSON.stringify(base)};importScripts(${JSON.stringify(url)});const E=self.BFDuel.engine;onmessage=({data})=>{let D=E.start(data.A,data.B,data.s),mv=[];for(let g=0;g<400&&D.winner==null;g++){const x=E.policyStep(D);if(!x)break;D=x.D;mv.push({...x.mv,s:x.D?0:0});}const hp=t=>t.reduce((a,u)=>a+Math.max(0,u.hp),0);postMessage({id:data.id,w:D.winner==null?-1:D.winner==='draw'?-1:D.winner,hp:[hp(D.b.players),hp(D.b.enemies)]});};`], { type: 'text/javascript' }))); }
  } catch (e) { SIMW = null; }
  const done = r => { if (!Z?.G || Z.G !== G || m.w != null) return; m.sim = 0; if (r.w === -1) { m.seed = 1 + Math.floor(Math.random() * 2147483000); m.moves = []; log(G, `${m.label} : égalité entre les IA, combat rejoué.`); commit(); return; } m.w = r.w === 0 ? m.a : m.b; m.hp = r.hp; log(G, `${m.label} : ${G.members[m.w].name} bat ${G.members[m.w === m.a ? m.b : m.a].name} (combat simulé entre IA).`); roundDone(G); commit(); };
  if (!SIMW) { setTimeout(() => done({ w: Math.random() < .5 ? 0 : 1, hp: [0, 0] }), 3000); return; }
  const id = m.id + ':' + m.seed;
  const on = ({ data }) => { if (data.id !== id) return; SIMW.removeEventListener('message', on); setTimeout(() => done(data), 4000); };
  SIMW.addEventListener('message', on); SIMW.postMessage({ id, A: team(m.a), B: team(m.b), s: m.starter });
}
