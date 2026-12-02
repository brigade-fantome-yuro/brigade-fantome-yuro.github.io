/*__rkStratege3Script 02/12 — LE STRATÈGE en ranked YURO 3.0 (dans l'onglet du jeu).
 Cerveau : rk-brain.js sur le moteur 3.0 (engine3.js = les fonctions de combat du jeu en direct), dans un Worker.
 Le Worker charge les scripts du jeu tels que la page les a chargés (toujours la version du jeu en cours), puis engine3.js et rk-brain.js
 (site de la Brigade ; copie gardée dans IndexedDB « obBrain/src » tant que la version du site n'est pas en ligne).
 Ranked 3.0 : à chaque échange, les deux camps choisissent en secret (carte prête, action, cible) ; la carte la plus rapide joue d'abord.
 On choisit quand : match actif, aucun échange en cours (sim.pending), notre choix pas encore fait (sim.picks[side]), une carte prête.
 Envoi : comme un clic du joueur (rankedUI.active / target puis rankedSend(action)), jamais d'aide (assist) ni d'action cachée.
 Ne joue QUE si localStorage.__nightMode === 'ranked' ET localStorage.__st3On === '1' (armé par Nicolas). Sinon il ne fait rien :
 Nicolas peut jouer ses ranked à la main sans être gêné.
 Secours : cerveau sans réponse → coup du jeu du site (même moteur) ; rien de parti après 25 s → la main est rendue (journal).
 À la fin du match : la fiche de l'adversaire reçoit le modèle de son jeu (poids des styles) appris sur ses vrais coups. */
(function () {
  if (window.__ob3 && window.__ob3.alive) return;
  const SITE = 'https://brigade-fantome-yuro.github.io/';
  const OB = window.__ob3 = { alive: true, log: [], obs: [], seen: new Set(), pending: null, matchId: null, prior: null, saved: new Set(), lastErr: null, decisions: 0, fallback: 0, src: null };
  const L = m => { OB.log.push(new Date().toISOString().slice(11, 19) + ' ' + m); if (OB.log.length > 200) OB.log.shift(); try { const S = JSON.parse(localStorage.__st3LogS || '[]'); S.push(OB.log[OB.log.length - 1]); localStorage.__st3LogS = JSON.stringify(S.slice(-120)); } catch (e) { } };
  const armed = () => localStorage.__nightMode === 'ranked' && localStorage.__st3On === '1';
  // IndexedDB : fiches du cerveau + copie des sources (engine3.js, rk-brain.js, yuro3/shim.js).
  const idb = () => new Promise((ok, ko) => { const r = indexedDB.open('obBrain', 2); r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('fiches')) d.createObjectStore('fiches'); if (!d.objectStoreNames.contains('src')) d.createObjectStore('src'); }; r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
  const get = async (st, k) => { const db = await idb(); return new Promise(ok => { const q = db.transaction(st).objectStore(st).get(k); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); }); };
  const put = async (st, k, v) => { const db = await idb(); return new Promise(ok => { const t = db.transaction(st, 'readwrite'); t.objectStore(st).put(v, k); t.oncomplete = () => ok(true); t.onerror = () => ok(false); }); };
  OB.fget = k => get('fiches', k); OB.fput = (k, v) => put('fiches', k, v); OB.srcPut = (k, v) => put('src', k, v);
  let W = null, seq = 0; const wait = new Map();
  // Source d'un fichier du site : version en ligne si elle contient le moteur 3.0, sinon la copie locale.
  async function siteFile(name, test) {
    try { const v = (await (await fetch(SITE + 'version.txt?' + Date.now())).text()).trim(); const r = await fetch(SITE + name + '?v=' + v); if (r.ok) { const t = await r.text(); if (test(t)) return { t, from: 'site v' + v }; } } catch (e) { }
    const c = await get('src', name); if (c) return { t: c, from: 'copie locale' };
    throw Error(name + ' introuvable (ni sur le site, ni en copie locale)');
  }
  OB.build = async () => {
    const eng = await siteFile('engine3.js', t => /BF_DUEL/.test(t) && /tbPolicyStep/.test(t));
    const brain = await siteFile('rk-brain.js', t => /kind === 'policy'/.test(t) && /tbMask/.test(t));
    const shim = await siteFile('yuro3/shim.js', t => /__bfShim/.test(t));
    // Scripts du jeu dans l'ordre de la page (la version du jeu en cours, même après une mise à jour du jeu).
    const game = [...document.scripts].map(s => s.src).filter(s => s && s.indexOf(location.origin) === 0 && /\/(i18n|scripts)\.[0-9a-f]+\.js(\?|$)/.test(s));
    if (game.length < 5) throw Error('scripts du jeu introuvables dans la page');
    const code = 'self.__bfBase=' + JSON.stringify(SITE) + ';self.__yuroSkip=true;\n' + shim.t + '\n;importScripts(' + game.map(u => JSON.stringify(u)).join(',') + ');\n' + eng.t + '\n;\n' + brain.t;
    if (W) W.terminate();
    W = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
    W.onmessage = ({ data }) => { const f = wait.get(data.id); if (f) { wait.delete(data.id); f(data); } };
    W.onerror = e => { OB.lastErr = 'worker: ' + (e.message || e); L(OB.lastErr); };
    OB.src = { engine3: eng.from, brain: brain.from, shim: shim.from, game: game.length };
    // Contrôle : le Worker doit répondre avec un coup sur une position de départ.
    const r = await ask({ kind: 'policy', S: { b: { room: 1, players: [], enemies: [], turn: 1, alt: 0, result: null, log: [] }, s: 0, last: 1, winner: null, pk: null, ex: 1, first: 1 } }, 30000);
    if (r.err === 'timeout') throw Error('le cerveau ne répond pas');
    L('cerveau 3.0 prêt (moteur : ' + eng.from + ', cerveau : ' + brain.from + ', ' + game.length + ' scripts du jeu)');
  };
  const ask = (msg, ms) => new Promise(ok => { if (!W) return ok({ err: 'pas de cerveau' }); const id = ++seq; const tm = setTimeout(() => { wait.delete(id); ok({ err: 'timeout' }); }, ms); wait.set(id, d => { clearTimeout(tm); ok(d); }); W.postMessage({ ...msg, id }); });
  OB.ask = ask;
  const cut = n => String(n).split('(')[0].trim();
  const teamKey = t => t.map(u => cut(u.name)).sort().join('|');
  const clone = x => JSON.parse(JSON.stringify(x));
  // État du moteur 3.0 vu du camp « me » (camp 0 du cerveau). Le choix adverse éventuel reste secret (pk : null).
  const mkS = (teams, me, round) => ({ b: { room: 1, players: clone(teams[me]), enemies: clone(teams[1 - me]), turn: round || 1, alt: 0, result: null, log: [] }, s: 0, last: 1, winner: null, pk: null, ex: 1, first: 1 });
  const actOf = a => a === 'attack' ? 'attack' : /purple/.test(a) ? 'purple' : a === 'rage' ? 'rage' : /ultimate|fullpower/.test(a) ? 'ultimate' : 'skill';
  const ready = u => !!u && u.hp > 0 && !u.acted && !u.banished && (!(u.frozen > 0) || (typeof rimuruSelfCleanse === 'function' && rimuruSelfCleanse(u)));
  const fiches = () => { try { return JSON.parse(localStorage.__rkFiches || '{}'); } catch (e) { return {}; } };
  async function tick() {
    try {
      if (!W) return;
      const d = typeof rankedUI !== 'undefined' && rankedUI.data, m = d && d.match;
      if (!m || !m.battle) { if (OB.holding) { OB.holding = false; window.__rkLock = false; } return; }
      const b = m.battle, me = m.side, opp = (m.names || [])[1 - me];
      if (m.id !== OB.matchId) {
        OB.matchId = m.id; OB.obs = []; OB.seen = new Set(); OB.pending = null; OB.revSince = null;
        const key = teamKey(b.teams[1 - me]); OB.oppKey = key; OB.opp = opp;
        OB.prior = fiches()[opp]?.scenarios?.[key]?.brain?.w || null;
        OB.fget(opp + '|' + key).then(f => { if (f && f.w && OB.matchId === m.id) { OB.prior = f.w; L('fiche cerveau chargée (' + f.n + ' match' + (f.n > 1 ? 's' : '') + ')'); } });
        if (!OB.prior && b.teams[1 - me].some(u => /chrollo|all for one/i.test(u.name))) OB.prior = { ai: 1, asapLow: 1, thief: 4, healer: 1, strong: 1, smart: 2, random: .5 };
        L('match ' + String(m.id).slice(0, 8) + ' vs ' + opp + ' [' + key + ']' + (OB.prior ? ' (fiche)' : '') + (armed() ? '' : ' — Stratège non armé, il ne joue pas'));
      }
      // Coups de l'adversaire observés (état juste avant + coup joué), même quand le Stratège n'est pas armé (pour la fiche).
      const last = b.last, lk = m.id + ':' + m.revision;
      if (last && last.side === 1 - me && last.oldTeams && !OB.seen.has(lk)) { OB.seen.add(lk); OB.obs.push({ S: mkS(last.oldTeams, 1 - me, b.round), m: { i: last.active, a: actOf(last.action), t: last.target } }); if (OB.obs.length > 60) OB.obs.shift(); }
      if (m.status === 'finished') { if (OB.holding) { OB.holding = false; window.__rkLock = false; } await finish(m); return; }
      if (m.status !== 'active' || !armed()) return;
      OB.holding = true; window.__rkLock = true;
      const sim = b.sim;
      const tb = !sim; if (tb ? (b.turn !== me || b.winner != null || !b.teams[me].some(ready)) : (sim.pending || (sim.picks && sim.picks[me]) || (b.winner != null) || !b.teams[me].some(ready))) { OB.revSince = null; return; }
      if (!OB.revSince || OB.revSince.k !== lk) OB.revSince = { k: lk, t: Date.now() };
      const age = Date.now() - OB.revSince.t;
      if (rankedUI.busy || rankedUI.animating) { OB.revSince.t = Math.max(OB.revSince.t, Date.now() - 20000); return; }
      if (age > 80000) { if (!OB.gaveUp || OB.gaveUp !== lk) { OB.gaveUp = lk; OB.fallback++; window.__rkLock = false; L('secours : aucun coup parti depuis 25 s, la main est rendue pour ce coup'); } return; }
      if (OB.pending === lk) return;
      OB.pending = lk;
      const S = mkS(b.teams, me, b.round); if (tb) { S.tb = 1; S.next = Number.isInteger(b.next) ? b.next : b.teams[me].findIndex(ready); }
      let r = await ask({ kind: 'decide', S, obs: OB.obs, prior: OB.prior, ms: 3500 }, 10000);
      if (r.err || !r.r || !r.r.best) { L('cerveau : ' + (r.err || 'aucun coup') + ' → coup du jeu du site'); r = await ask({ kind: 'policy', S }, 3000); OB.fallback++; }
      const d2 = rankedUI.data, m2 = d2 && d2.match;
      if (!m2 || m2.id !== m.id || m2.revision !== m.revision || (m2.battle.sim ? (m2.battle.sim.pending || (m2.battle.sim.picks && m2.battle.sim.picks[me])) : m2.battle.turn !== me)) { OB.pending = null; return; }
      if (r.err || !r.r || !r.r.best) { OB.lastErr = r.err || 'aucun coup'; L('erreur : ' + OB.lastErr); OB.pending = null; return; }
      const mv = r.r.best; OB.lastW = r.r.w; OB.lastRes = r.r.res;
      rankedUI.active = mv.i; rankedUI.target = mv.t; rankedUI.assistTarget = undefined;
      await window.rankedSend(mv.a);
      { const m3 = rankedUI.data && rankedUI.data.match; if (m3 && m3.id === m.id && m3.revision === m.revision && !rankedUI.error) { OB.pending = null; L('coup non pris par le jeu (animation en cours) : nouvel essai'); return; } }
      OB.decisions++;
      L(cut(b.teams[me][mv.i].name) + ' ' + mv.a + ' → ' + cut(b.teams[1 - me][mv.t]?.name || '?') + (mv.p != null ? ' (' + Math.round(mv.p * 100) + ' % de victoires, ' + mv.n + ' simulations)' : ' (coup du jeu du site)'));
    } catch (e) { OB.lastErr = String(e && e.message || e); L('erreur : ' + OB.lastErr); OB.pending = null; }
  }
  async function finish(m) {
    if (OB.saved.has(m.id)) return; OB.saved.add(m.id);
    try {
      const me = m.side, opp = (m.names || [])[1 - me], key = teamKey(m.battle.teams[1 - me]);
      const win = m.battle.winner === me;
      const r = OB.obs.length ? await ask({ kind: 'fit', obs: OB.obs, prior: OB.prior }, 8000) : null;
      const k = opp + '|' + key, prevF = await OB.fget(k);
      await OB.fput(k, { player: opp, team: key, w: r && r.r ? r.r : (OB.prior || null), obs: OB.obs.length, last: win ? 'V' : 'D', t: Date.now(), id: m.id, n: ((prevF && prevF.n) || 0) + 1, hist: [...((prevF && prevF.hist) || []), { id: m.id, win, t: Date.now() }].slice(-30) });
      L('fiche ' + opp + ' [' + key + '] mise à jour (' + (win ? 'victoire' : 'défaite') + ', ' + OB.obs.length + ' coups adverses)');
    } catch (e) { L('fiche : erreur ' + (e && e.message)); }
  }
  OB.tick = tick; OB.finish = finish;
  OB.ready = OB.build().then(() => { clearInterval(window.__ob3Int); window.__ob3Int = setInterval(tick, 400); return true; }).catch(e => { OB.lastErr = 'build: ' + e.message; L(OB.lastErr); return false; });
})();
