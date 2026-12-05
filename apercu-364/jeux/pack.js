// Mini-jeu « Pack Battle » (Brigade Fantôme) — VERSION DE TEST, non reliée au menu (lien direct #jeux/pack).
// Chacun ouvre 500 ou 1 000 boosters Éclipse (500 000 / 1 000 000 KI au choix du créateur, ≈ 5 / 10 min), par 10, toutes les cartes à 5★.
// Puis équipe de 3 parmi ses tirages (1 carte par rôle, les cartes sans rôle sont neutres) et combat dans le moteur du simulateur.
// À 2 : écran partagé (l'ouverture de l'adversaire en direct). À 3 et plus : multiplex (la partie haute bascule sur le dernier
// gros tirage, bandeau de classement). Les tirages ne débloquent rien dans la collection du site.
// Tirages vérifiables : chaque joueur a une graine (code du salon + partie + joueur), tout le monde recalcule les mêmes cartes.
// Réseau : canal « broadcast » Supabase Realtime ; l'hôte arbitre et garde l'état dans son navigateur (comme le Colisée).

import { evoCine, evoMs, faceHTML, css as evoCss } from './evo-cine.js?v=9';
import { vortexSfx } from './cine-sfx.js?v=1';

const TIME = { open: 300, pick: 60, move: 45, spec: 3 };
const PER = 5, BATCH = 10;
// Budget choisi par le créateur du salon (Nicolas 29/11) : 500 000 KI = 500 boosters (≈ 5 min) ou 1 000 000 KI = 1 000 boosters (≈ 10 min).
const BUDGETS = { 500: '500 000 KI', 1000: '1 000 000 KI' };
const NP = G => (G && BUDGETS[G.packs] ? G.packs : 500);
const MIN = n => Math.round(n / 100);   // minutes d'ouverture affichées
const RN = { E: 'Épique', L: 'Légendaire', M: 'Mythique', S: 'Secret', T: 'Transcendant' };
const RLAB = { E: 'Épique', L: 'Légendaire', M: 'Mythique', S: 'LR', T: 'Transcendant' };
const RANK = { E: 0, L: 1, M: 2, S: 3, T: 4 };
const FORMATS = { duel: [2], equipes: [4, 6], royale: [3, 4, 6, 8] };
const TEAM_NAMES = ['Équipe rouge', 'Équipe bleue'];
const POOL_PAIRS = [[0, 1], [0, 2], [1, 2]];

let Z = null, DB = null;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mkCode = n => Array.from({ length: n }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join('');
const $ = s => Z?.root.querySelector(s);
const fmtTxt = f => f.mode === 'duel' ? 'Duel 1 contre 1' : f.mode === 'equipes' ? `Équipes ${f.size / 2} contre ${f.size / 2}` : `Royale à ${f.size}`;
const ROLE = r => r ? (Z.ctx.ROLE?.[r] || r) : 'Neutre';

/* ===================== Cartes et tirages ===================== */
async function loadDB() {
  if (DB) return;
  const j = await fetch('jeux/pack-stats.json?v=' + (Z.ctx.APP_V || '')).then(r => r.json());
  const cat = new Map((Z.ctx.S.kb?.card_catalog?.cards || []).map(c => [c[0], c]));
  const cards = new Map(), by = { E: [], L: [], M: [], S: [], T: [] };
  // Cartes réellement présentes dans le booster Éclipse du jeu (relevé du 03/12 : nouvelles LR ajoutées, cartes exclusives comme Alucard, Janemba ou Ryuk retirées).
  let POOL = null; if (j.pool) { POOL = new Set(); for (const x of String(j.pool).split(',')) { const [a, b] = x.split('-').map(Number); for (let i = a; i <= (b || a); i++) POOL.add(i); } }
  for (const [id, r, hp, atk, c] of j.cards) {
    if (!by[r]) continue; const k = cat.get(id); if (!k) continue;
    // Étoiles (Nicolas 30/11) : SSR, UR… à 5★ (valeurs du fichier) ; LR et TR à 0★.
    let H = hp, A = atk, st = 5;
    if (r === 'S' || r === 'T') { st = 0; const b0 = { id, hp: Math.round(hp / 1.4), atk: Math.round(atk / 1.4) }; try { const s0 = Z.ctx.statsAt ? Z.ctx.statsAt(b0, 0) : b0; H = s0.hp; A = s0.atk; } catch (e) { H = b0.hp; A = b0.atk; } }
    cards.set(id, { id, n: k[1], a: k[2] || '', r, hp: H, atk: A, st, c: c || '', img: k[4] || '', p: H * A });
    if (!k[5] && (!POOL || POOL.has(id))) by[r].push(id);   // versions éveillées (prestige) : pas dans les boosters, seulement par évolution ; POOL = cartes du vrai booster Éclipse du jeu
  }
  // UR d'évolution (Nicolas 29/11) : une carte de base tirée évolue tout de suite dans le booster (Boros → Boros Second Form…).
  const byName = new Map([...cards.values()].map(c => [c.n, c.id])), evo = new Map();
  for (const e of Z.ctx.S.kb?.evolutions?.list || []) { const a = byName.get(e.from?.n), b = byName.get(e.to?.n); if (a && b && a !== b) evo.set(a, b); }
  // Les formes évoluées ne sortent JAMAIS directement d'un booster (Nicolas 30/11 : Aizen ( Hōgyoku ) LR n'est pas packable,
  // il faut tirer Aizen UR puis le voir évoluer). On les retire des tirages, quelle que soit leur rareté.
  const tgt = new Set(evo.values()); for (const r of Object.keys(by)) by[r] = by[r].filter(id => !tgt.has(id));
  const W = j.pack.eclipse, RW = [['E', W['Épique']], ['L', W['Légendaire']], ['M', W['Mythique']], ['S', W['Secret']], ['T', W['Transcendant']]];
  // Probabilité qu'une carte de base tirée évolue : la forme évoluée sort aussi souvent qu'une carte normale de sa rareté
  // (chance par carte de la rareté d'arrivée ÷ chance par carte de la rareté de départ). Sans ça, une SSR banale évoluait à
  // chaque tirage et les mêmes UR d'évolution tombaient plusieurs fois par partie (Nicolas 30/11).
  const per = Object.fromEntries(RW.map(([r, w]) => [r, w / Math.max(1, by[r].length)])), evoP = new Map();
  for (const [a, b] of evo) { const A = cards.get(a), B = cards.get(b); evoP.set(a, Math.min(1, (per[B.r] || 0) / (per[A.r] || 1))); }
  // Boros → Boros Second Form : seulement si le joueur a déjà tiré Saitama dans la partie (Nicolas 30/11).
  const need = new Map(); { const bo = byName.get('Boros'), sa = byName.get('Saitama'); if (bo && sa && evo.has(bo)) need.set(bo, sa); }
  DB = { cards, by, RW, evo, evoP, need, tot: RW.reduce((s, x) => s + x[1], 0) };
}
const card = id => DB?.cards.get(+id);
function hashStr(s) { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return (h ^ h >>> 16) >>> 0; }
function rng(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
// Les 2 500 cartes d'un joueur pour cette partie (dans l'ordre d'ouverture), et les compteurs cumulés par rareté.
const PULLS = new Map();
function pulls(G, uid) {
  const key = G.code + ':' + G.game + ':' + uid; let P = PULLS.get(key); if (P) return P;
  const R = rng(hashStr(key)), ids = new Array(NP(G) * PER), cum = [], ev = {};
  const cnt = { E: 0, L: 0, M: 0, S: 0, T: 0 }, got = new Set(), done = new Set();
  for (let i = 0; i < ids.length; i++) {
    let x = R() * DB.tot, r = 'E'; for (const [k, w] of DB.RW) { if (x < w) { r = k; break; } x -= w; }
    const L = DB.by[r].length ? DB.by[r] : DB.by.E; let id = L[Math.floor(R() * L.length)];
    got.add(id);
    // Évolution (Nicolas 30/11) : la PREMIÈRE fois qu'un joueur tire une carte de base, elle évolue tout de suite ; les suivantes
    // restent normales (1er Sanji SSR → Sanji Blue Flame UR, le 2e reste SSR). Boros n'évolue que si Saitama a déjà été tiré.
    if (DB.evo.has(id)) { const ch = []; for (let g = 0; g < 3 && DB.evo.has(id) && !done.has(id); g++) { const nd = DB.need.get(id); if (nd && !got.has(nd)) break; done.add(id); ch.push(id); id = DB.evo.get(id); } if (ch.length) ev[i] = ch; }
    ids[i] = id;
    cnt[card(ids[i]).r]++; if ((i + 1) % PER === 0) cum.push({ ...cnt });
  }
  P = { ids, cum, ev }; PULLS.set(key, P); return P;
}
const counts = (G, uid, n) => n > 0 ? pulls(G, uid).cum[Math.min(n, NP(G)) - 1] : { E: 0, L: 0, M: 0, S: 0, T: 0 };
const batchCards = (G, uid, n) => { const P = pulls(G, uid), a = Math.max(0, n - BATCH) * PER; return P.ids.slice(a, n * PER).map((id, k) => P.ev[a + k] ? { ...card(id), from: card(P.ev[a + k][0]), chain: P.ev[a + k].map(card) } : card(id)); };   // ouverture qui finit au booster n
// Multiplex + sonnerie (Nicolas 29/11) : SSR qui évolue, UR qui évolue, LR et Transcendant. Une SR qui évolue (Reiner → Titan) n'en fait pas partie.
const bigEvo = c => !!(c && c.from && RANK[c.r] >= 2);   // cinématique seulement pour les évolutions qui donnent une UR ou mieux (SR→SSR comme Reiner : pas de cinématique)
const isBig = c => c && (RANK[c.r] >= 3 || bigEvo(c));
const best = L => L.slice().sort((a, b) => RANK[b.r] - RANK[a.r] || !!b.from - !!a.from || b.p - a.p);
const owned = (G, uid) => { const n = G.stage === 'open' ? openedNow(G) : (G.opened?.[uid] ?? NP(G)); return [...new Set(pulls(G, uid).ids.slice(0, n * PER))].map(card); };
const score = c => (c.T || 0) * 1e6 + (c.S || 0) * 1e4 + (c.M || 0) * 100 + (c.L || 0) / 100;
const unit = c => ({ name: c.n, rarity: RN[c.r], image: c.img, hp: c.hp, atk: c.atk });
function teamErr(G, uid, ids) {
  if (!Array.isArray(ids) || ids.length !== 3 || new Set(ids).size !== 3) return 'Il faut 3 cartes différentes.';
  const own = new Set(pulls(G, uid).ids.slice(0, (G.stage === 'open' ? openedNow(G) : (G.opened?.[uid] ?? NP(G))) * PER)), cs = ids.map(card);
  if (cs.some(c => !c || !own.has(c.id))) return 'Carte non tirée.';
  const roles = cs.map(c => c.c).filter(Boolean); if (new Set(roles).size !== roles.length) return 'Une seule carte par rôle.';
  return '';
}
function autoTeam(G, uid, start = []) {
  const mine = start.filter(id => card(id)).slice(0, 3), roles = new Set(mine.map(id => card(id).c).filter(Boolean));
  for (const c of best(owned(G, uid))) { if (mine.length >= 3) break; if (mine.includes(c.id) || (c.c && roles.has(c.c))) continue; mine.push(c.id); if (c.c) roles.add(c.c); }
  return teamErr(G, uid, mine) ? [] : mine;
}

/* ===================== Page ===================== */
export async function page(m, arg, ctx) {
  cleanup();
  const parts = String(arg || '').split('/').filter(Boolean), code = (parts[1] || '').toUpperCase();
  Z = { ctx, root: m, timers: [], me: ctx.S.user.id, name: ctx.S.profile?.discord || 'Membre', moves: {}, mx: [], seen: {} };
  // iPhone / Safari : le son ne marche qu'après un geste de l'utilisateur. Au premier toucher (n'importe où), on débloque
  // le son du Pack Battle, sinon les bruitages des ouvertures (lancées par minuterie) resteraient muets.
  { const un = () => { try { if (Z?.G && !['lobby', 'open'].includes(Z.G.stage)) return; const a = Z && (Z.ac = Z.ac || new (window.AudioContext || window.webkitAudioContext)()); if (!a) return; if (a.state === 'suspended') a.resume(); const b = a.createBuffer(1, 1, 22050), s = a.createBufferSource(); s.buffer = b; s.connect(a.destination); s.start(0); if (a.state === 'running') ['pointerdown', 'touchend', 'keydown'].forEach(e => document.removeEventListener(e, un, true)); } catch (e) { /* rien */ } };
    ['pointerdown', 'touchend', 'keydown'].forEach(e => document.addEventListener(e, un, true)); }
  ensureCss();
  try { await loadDB(); } catch (e) { m.innerHTML = '<p class="red">Impossible de charger les cartes du Pack Battle.</p>'; return; }
  const admin = ctx.S.profile?.role === 'admin';
  // Pages de test (admin) : #jeux/pack/ia = partie express contre l'IA (salon créé et lancé tout seul, duel 500 000 KI),
  // #jeux/pack/vortex = la cinématique LR « Vortex » rejouable sur une LR au hasard.
  if (admin && parts[1] === 'ia') { const c = mkCode(5); try { sessionStorage.setItem('mjp-new-' + c, JSON.stringify({ mode: 'duel', size: 2, packs: 500, auto: 'ia' })); } catch (e) { /* rien */ } location.replace('#jeux/pack/' + c); return; }
  if (admin && parts[1] === 'vortex') return vxDemo(m);
  if (admin) window.__pkSim = (N = 200, packs = 500) => {   // contrôle des taux (admin) : moyenne par joueur sur N parties simulées
    const tot = { E: 0, L: 0, M: 0, S: 0, T: 0 }, evo = {}; let ev = 0, maxSame = 0;
    for (let i = 0; i < N; i++) { const P = pulls({ code: 'SIM' + i, game: 1, packs }, 'u'); const c = P.cum[P.cum.length - 1]; for (const k in tot) tot[k] += c[k] / N;
      const per = {}; for (const j in P.ev) { ev++; const n = card(P.ids[j]).n; evo[n] = (evo[n] || 0) + 1 / N; per[n] = (per[n] || 0) + 1; } maxSame = Math.max(maxSame, ...Object.values(per), 0); }
    return { cartes: packs * PER, moyenne: tot, evolutionsParJoueur: ev / N, memeEvoMaxDansUnePartie: maxSame, topEvo: Object.entries(evo).sort((a, b) => b[1] - a[1]).slice(0, 8), hogyokuDirect: DB.by.S.some(id => /Hōgyoku/.test(card(id).n)) };
  };
  if (!/^[A-Z]{5}$/.test(code)) return hub(m);
  return room(m, code);
}
function cleanup() {
  if (!Z) return;
  try { Z.net?.close(); } catch (e) { /* rien */ }
  Z.timers.forEach(t => clearInterval(t)); clearTimeout(Z.autoT); try { Z.duel?.stop(); } catch (e) { /* rien */ }
  window.removeEventListener('hashchange', Z.onHash); if (Z.onOnl) window.removeEventListener('bf-online', Z.onOnl); document.getElementById('pkTake')?.remove(); Z = null;
}
function ensureCss() {
  if (!schCss) { schCss = true; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'jeux/pack-sch.css?v=' + (Z?.ctx?.APP_V || '367e'); document.head.appendChild(l); }   // styles téléphone (noms sous les cartes, etc.) dès l'arrivée
  if (document.getElementById('pkCss')) return; const s = document.createElement('style'); s.id = 'pkCss';
  s.textContent = `.pk-test{background:var(--warn);color:#000;font-weight:700;border-radius:8px;padding:6px 10px;display:inline-block;margin-bottom:10px;font-size:13px}
  .pk-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:10px}
  .pk-mem{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.pk-mem span{border:1px solid var(--line);border-radius:999px;padding:5px 12px;font-size:14px}
  .pk-mem .t0{border-color:#c0392b}.pk-mem .t1{border-color:#2f6fd6}.pk-mem .off{opacity:.45}.pk-mem button{all:unset;cursor:pointer}
  .pk-tm{font-variant-numeric:tabular-nums;font-weight:800}.pk-tm.hot{color:var(--blood2)}
  .pk-row{display:flex;align-items:center;gap:10px;justify-content:space-between;border-top:1px solid var(--line);padding:8px 0;flex-wrap:wrap}
  .pk-arena{display:grid;gap:10px}
  @media(min-width:900px){.pk-arena.duo{grid-template-columns:1fr 1fr}.pk-arena.duo .pk-clock{grid-column:1/-1}}
  /* Nicolas 30/11 : chaque moitié d'écran prend toute la place disponible (largeur ET hauteur de l'écran de chacun),
     les Meilleurs tirages en bande horizontale sous les deux écrans. */
  @media(min-width:900px){.pk-arena.duo .pk-side{min-height:calc(100vh - 330px);display:flex;flex-direction:column}
    .pk-arena.duo .pk-grid{width:100%;max-width:calc((100vh - 400px) * .3587 * 5 + 24px);margin:0 auto}}
  /* Téléphone (Nicolas 30/11) : ma moitié d'abord, juste sous le chrono, puis l'adversaire plus petit ; tout tient sur un écran. */
  @media(max-width:899px){.pk-arena{gap:6px}body .pk-arena.duo .pk-clock{order:0;display:flex;align-items:center;justify-content:center;gap:12px;font-size:22px;flex-wrap:wrap}
    .pk-arena.duo #pMe{order:1}.pk-arena.duo .pk-opp{order:2}.pk-arena.duo .pk-best{order:3}
    .pk-side{padding:8px;border-radius:12px}.pk-grid{gap:4px}.pk-bar{margin:4px 0 6px}.pk-hd{font-size:12px}.pk-hd b{font-size:13px}
    .pk-arena.duo .pk-opp .pk-grid{max-width:300px;margin:0 auto}.pk-best>p,#pMe>p.small{display:none}.pk-arena.duo .pk-ki{margin-top:0;font-size:15px;padding:4px 11px}}
  .pk-arena>.pk-side{margin:0}.pk-arena.duo .pk-clock{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;font-size:26px;position:sticky;top:0;z-index:30;background:rgba(8,6,9,.92);backdrop-filter:blur(6px);padding:4px 0;border-radius:0 0 12px 12px}.pk-arena.duo .pk-clock #pStartIn{flex-basis:100%}.pk-arena.duo .pk-clock #pStartIn:empty{display:none}.pk-arena.duo .pk-ki{margin-top:0}
  /* iPhone avec les barres de Safari (écran utile ≈ 660 px) : les deux moitiés tiennent sans défiler. */
  @media(max-width:899px) and (max-height:800px){.pk-arena.duo #pMe .pk-grid{max-width:318px;margin:0 auto}.pk-arena.duo .pk-opp .pk-grid{max-width:262px}
    .pk-arena.duo #pOppCnt{display:none}.pk-arena.duo .pk-side{padding:6px 8px}.pk-arena.duo .pk-bar{margin:3px 0 5px}body .pk-arena.duo .pk-clock{font-size:22px;padding:2px 0}body .pk-arena.duo .pk-ki{font-size:14px;padding:3px 10px}
    .pk-arena.duo .pk-cnt{margin-top:4px;font-size:11px}}
  .pk-clock{text-align:center;font-size:30px;font-weight:800;letter-spacing:1px;font-variant-numeric:tabular-nums}
  .pk-side{border:1px solid var(--line);border-radius:16px;padding:12px;background:#0d0a0e;position:relative;overflow:hidden}
  .pk-side.me{border-color:#5a1222}
  .pk-hd{display:flex;justify-content:space-between;align-items:center;font-size:14px;gap:8px}.pk-hd b{font-size:15px}
  .pk-bar{height:5px;border-radius:9px;background:#221a24;margin:6px 0 10px;overflow:hidden}.pk-bar i{display:block;height:100%;background:var(--blood2);transition:width .4s}
  .pk-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
  .pk-c{aspect-ratio:330/460;border-radius:9px;position:relative;perspective:600px}
  .pk-c .in{position:absolute;inset:0;border-radius:9px;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
  .pk-c .bk,.pk-c .fr{position:absolute;inset:0;border-radius:9px;backface-visibility:hidden;overflow:hidden}
  .pk-c .bk{background:none;border:0;display:grid;place-items:center;color:#c291ff;font-size:22px;font-weight:800}
  .pk-c .fr{transform:rotateY(180deg);background:transparent;border-radius:5.3%;overflow:visible}.pk-c .fr>.face,.pk-pick .face{position:relative;width:100%;aspect-ratio:330/460;container-type:inline-size}.pk-c .fr>.face>.portrait-card,.pk-pick .face>.portrait-card{position:absolute;inset:0;width:100%!important;height:100%!important;aspect-ratio:auto!important}.pk-c .fr .face img,.pk-pick .face img{width:100%;height:100%;aspect-ratio:auto;border:0}
  .pk-c .fr img{width:100%;height:100%;object-fit:cover;display:block}
  .pk-c .fr b{position:absolute;left:0;right:0;bottom:0;padding:14px 4px 3px;font-size:10px;line-height:1.1;background:linear-gradient(transparent,rgba(0,0,0,.92));text-align:center;font-weight:700}
  .pk-c.up .in{transform:rotateY(180deg)}
  .pk-c.empty{border:1px dashed #3a2c3e}
  .pk-c[data-r=E]{--rc:#8d5cf6}.pk-c[data-r=L]{--rc:#3b82f6}.pk-c[data-r=M]{--rc:#f5b301}.pk-c[data-r=S]{--rc:#ff2d55}.pk-c[data-r=T]{--rc:#fff}
  .pk-c.up[data-r=M] .fr,.pk-c.up[data-r=S] .fr,.pk-c.up[data-r=T] .fr{box-shadow:0 0 16px var(--rc)}.pk-c .bk{border-radius:5.3%}
  .pk-cnt{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;font-size:12px}.pk-cnt span{padding:3px 8px;border-radius:7px;font-weight:700;white-space:nowrap}
  .pk-cnt .S{background:#3b0d18;color:#ff6b86}.pk-cnt .M{background:#3a2a05;color:#f5c542}.pk-cnt .L{background:#0d2140;color:#79a8ff}.pk-cnt .T{background:#333;color:#fff}
  .pk-btns{display:grid;grid-template-columns:2fr 1fr;gap:8px;margin-top:10px}.pk-btns .btn{min-height:48px;font-size:16px}
  .pk-btns .btn.on{background:var(--blood2);color:#fff}
  .pk-side.pk-opp{display:block}
  .pko{position:absolute;left:50%;top:58%;height:62%;width:auto;max-width:60%;aspect-ratio:238/381;transform:translate(-50%,-50%);z-index:7;pointer-events:none;container-type:inline-size}
  .pk-c.best .fr{animation:pkBest .9s cubic-bezier(.2,1.2,.4,1) both;box-shadow:0 0 0 2px var(--rc),0 0 26px var(--rc)}
  @keyframes pkBest{0%{transform:rotateY(180deg) scale(1)}35%{transform:rotateY(180deg) scale(1.16)}100%{transform:rotateY(180deg) scale(1)}}
  .pko-dim{position:absolute;inset:0;z-index:6;pointer-events:none;background:radial-gradient(70% 55% at 50% 50%,#1c1920 0,#0e0d10 62%,#08070a 100%);animation:pkoDim 1.65s ease both}
  @keyframes pkoDim{0%{opacity:0}10%,80%{opacity:1}100%{opacity:0}}
  .pko .sch{position:absolute;inset:0;width:100%!important;height:100%!important}
  .pko-in{position:absolute;inset:0;animation:pkoIn .38s cubic-bezier(.2,.9,.25,1.15) both}
  .pko-body{position:absolute;left:0;right:0;top:7.1%;bottom:0;overflow:hidden;z-index:2;box-shadow:0 6cqw 12cqw #000c}
  .pko-body>.sch{top:-7.6%;height:107.6%!important}
  .pko-cap{position:absolute;left:0;right:0;top:0;height:7.4%;overflow:hidden;z-index:4;transform-origin:0 100%}
  .pko-cap>.sch{height:1351%!important}
  .pko-zip{position:absolute;left:4%;top:6.6%;height:3px;width:0;border-radius:2px;z-index:5;background:linear-gradient(90deg,#fff0,#fffdf6 40%,#fff);box-shadow:0 0 10px 3px #fff6dc,0 0 22px 6px var(--lc,#f5c84b88)}
  .pko-light{position:absolute;left:-40%;right:-40%;bottom:92.9%;height:110%;z-index:0;opacity:0;transform-origin:50% 100%;transform:scaleY(0);background:radial-gradient(ellipse 50% 100% at 50% 100%,#fff 0,var(--lc,#fff7e8) 9%,color-mix(in srgb,var(--lc,#fff7e8) 45%,transparent) 30%,transparent 68%)}
  .pko-seal{position:absolute;left:50%;bottom:calc(100% + 28cqw);z-index:8;transform:translateX(-50%) scale(.6);opacity:0;padding:3cqw 6cqw 2.6cqw;border:.9cqw solid var(--lc);border-radius:2.6cqw;background:#0b0a0ce6;color:var(--lc);font:900 7.5cqw/1 Archivo,'Arial Black',sans-serif;letter-spacing:.14em;white-space:nowrap;box-shadow:0 0 0 1.2cqw #0b0a0c,0 0 10cqw color-mix(in srgb,var(--lc) 45%,transparent)}
  .pko-back{position:absolute;left:12.5%;width:75%;aspect-ratio:330/460;bottom:62%;z-index:1;opacity:0;transform:translateY(40%)}
  .pko-back:nth-of-type(1){transform:translate(-14%,40%) rotate(-8deg)}.pko-back:nth-of-type(3){transform:translate(14%,40%) rotate(8deg)}
  .pko.go .pko-zip{animation:pkoZip .32s .32s linear forwards}
  .pko.go .pko-cap{animation:pkoCap .55s .62s cubic-bezier(.4,0,.7,.5) forwards}
  .pko.go .pko-light{animation:pkoLight .5s .66s cubic-bezier(.2,.8,.3,1) forwards}
  .pko.go .pko-seal{animation:pkoSeal .5s .72s cubic-bezier(.2,1.3,.4,1) forwards}
  .pko.go .pko-back{animation:pkoBack .5s .86s cubic-bezier(.2,.8,.3,1) forwards}
  .pko.go .pko-back:nth-of-type(1){animation-name:pkoBackL}.pko.go .pko-back:nth-of-type(3){animation-name:pkoBackR}
  .pko.go{animation:pkoOut .32s 1.32s ease-in forwards}
  @keyframes pkoIn{from{opacity:0;transform:translateY(14%) scale(.82) rotate(-5deg)}to{opacity:1;transform:none}}
  @keyframes pkoZip{to{width:92%}}
  @keyframes pkoCap{0%{transform:none}25%{transform:translate(4%,-30%) rotate(-4deg)}100%{transform:translate(60%,-260%) rotate(24deg);opacity:0}}
  @keyframes pkoLight{to{opacity:1;transform:scaleY(1)}}
  @keyframes pkoSeal{to{opacity:1;transform:translateX(-50%) scale(1)}}
  @keyframes pkoBack{to{opacity:1;transform:translateY(-6%)}}
  @keyframes pkoBackL{to{opacity:1;transform:translate(-22%,0) rotate(-9deg)}}
  @keyframes pkoBackR{to{opacity:1;transform:translate(22%,0) rotate(9deg)}}
  @keyframes pkoOut{to{opacity:0;transform:translate(-50%,-62%) scale(1.04)}}
  .pk-back{position:absolute;inset:0;border-radius:5.3%;background:radial-gradient(circle at 50% 50%,#1d1a21,#0e0c10 75%);box-shadow:inset 0 0 0 2px #0b0a0c,inset 0 0 0 3px #d23a3a,inset 0 0 0 5px #0b0a0c,inset 0 0 0 6px #b58b45;overflow:hidden;container-type:inline-size}
  .pk-back::before{content:'';position:absolute;inset:0;opacity:.35;background:repeating-linear-gradient(60deg,#ffffff08 0 1px,transparent 1px 7px),repeating-linear-gradient(-60deg,#ffffff08 0 1px,transparent 1px 7px)}
  .pk-back i{position:absolute;left:50%;top:50%;width:50%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:1px solid #c49a52;box-shadow:inset 0 0 0 3cqw transparent,inset 0 0 0 calc(3cqw + 1px) #c49a5280;background:radial-gradient(circle,#00000055,transparent 70%)}
  .pk-back img{position:absolute;left:50%;top:50%;width:24%;transform:translate(-50%,-50%);border-radius:18%;box-shadow:0 2cqw 5cqw #000a}
  .pk-ki{display:inline-flex;align-items:center;gap:8px;margin-top:4px;padding:5px 14px;border-radius:999px;background:#1a1410;border:1px solid #f5c84b55;color:#ffe39a;font:800 17px/1 Outfit,sans-serif;font-variant-numeric:tabular-nums;position:relative}
  .pk-ki .d{position:absolute;right:-6px;top:-4px;color:#ff6b6b;font-size:13px;font-weight:900;opacity:0}
  .pk-ki .d.go{animation:pkKiD 1.3s ease-out}
  @keyframes pkKiD{0%{opacity:0;transform:translateY(4px)}15%{opacity:1}100%{opacity:0;transform:translateY(-18px)}}
  .pk-best{grid-column:1/-1;border:1px solid var(--line);border-radius:16px;padding:14px;background:#0d0a0e}
  .pk-best h4{margin:0;font:900 italic 18px/1 Archivo,'Arial Black',sans-serif;letter-spacing:.01em;text-transform:uppercase}.pk-best h4 em{font-style:normal;color:#ff3b4f;font-size:12px;margin-left:6px}
  .pk-best p{margin:4px 0 10px}
  .pk-best .g{display:grid;grid-auto-flow:column;grid-auto-columns:clamp(92px,9vw,128px);gap:10px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x proximity}.pk-best .it{scroll-snap-align:start}
  .pk-best .it{min-width:0}.pk-best .it>span{display:block;font:700 11px/1.2 Outfit,sans-serif;color:#e8dcff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:4px}
  .pk-best .it.mine>span{color:#ff8fa0}
  .pk-best .face{position:relative;width:100%;aspect-ratio:330/460;container-type:inline-size}.pk-best .face>.portrait-card{position:absolute;inset:0;width:100%!important;height:100%!important;aspect-ratio:auto!important}.pk-best .face img{width:100%;height:100%;aspect-ratio:auto;border:0}
  .pk-best .it.new .face{animation:pkoIn .45s cubic-bezier(.2,.9,.25,1.15) both}
  .pk-flash{animation:pkFlash 1.2s ease-out}@keyframes pkFlash{0%{box-shadow:0 0 0 0 rgba(255,45,85,.9) inset}100%{box-shadow:0 0 0 30px rgba(255,45,85,0) inset}}
  .pk-hit{position:absolute;inset:0;z-index:5;display:grid;place-items:center;background:rgba(5,2,8,.82);animation:pkIn .25s ease-out}
  .pk-hit figure{margin:0;width:min(46%,220px);text-align:center;animation:pkPop .6s cubic-bezier(.2,1.4,.3,1)}
  .pk-hit img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:14px;border:3px solid var(--rc);box-shadow:0 0 40px var(--rc)}
  .pk-face{position:relative;width:100%;aspect-ratio:330/460;container-type:inline-size;border-radius:5.3%;box-shadow:0 0 40px var(--rc)}.pk-face>.portrait-card{position:absolute;inset:0;width:100%!important;height:100%!important;aspect-ratio:auto!important}.pk-hit .pk-face img{border:0;box-shadow:none;aspect-ratio:auto;border-radius:0}
  .pk-hit figcaption{margin-top:8px;font-weight:800}.pk-hit small{display:block;color:var(--rc);font-size:13px;letter-spacing:2px}
  .pk-hit[data-r=M]{--rc:#f5b301}.pk-hit[data-r=S]{--rc:#ff2d55}.pk-hit[data-r=T]{--rc:#fff}
  .pk-hit[data-r=S]::before,.pk-hit[data-r=T]::before{content:'';position:absolute;inset:-50%;background:conic-gradient(from 0deg,transparent,rgba(255,45,85,.35),transparent 30%);animation:pkSpin 2.4s linear infinite}
  @keyframes pkIn{from{opacity:0}}@keyframes pkPop{from{transform:scale(.4) rotate(-8deg);opacity:0}}@keyframes pkSpin{to{transform:rotate(1turn)}}
  .pk-take{position:fixed;inset:0;z-index:9000;background:rgba(4,2,7,.88);display:grid;place-items:center;padding:14px;animation:pkIn .2s ease-out}
  .pk-take .pk-side{width:min(560px,100%);min-height:min(80vh,560px);display:flex;flex-direction:column;gap:12px;justify-content:center}
  .pk-hit.charge img{animation:pkCharge 1.1s ease-in infinite;filter:brightness(1.4)}
  @keyframes pkCharge{0%,100%{transform:translate(0,0)}25%{transform:translate(-3px,2px)}75%{transform:translate(3px,-2px)}}
  .pk-hit.burst figure{animation:pkBurst .8s cubic-bezier(.2,1.4,.3,1)}.pk-hit.burst::after{content:'';position:absolute;inset:0;background:#fff;animation:pkWhite .7s ease-out forwards;pointer-events:none}
  @keyframes pkBurst{from{transform:scale(1.35)}}@keyframes pkWhite{from{opacity:.95}to{opacity:0}}
  .pk-hit.evo[data-r=S] figcaption small{color:#ff6b86}
  .pk-mx{min-height:150px}.pk-mx .pk-hit{position:relative;inset:auto;background:none;min-height:150px}
  .pk-tick{display:flex;flex-direction:column;gap:4px;margin-top:8px}
  .pk-tick div{display:grid;grid-template-columns:22px 1fr auto;gap:8px;align-items:center;font-size:13px;padding:5px 8px;border-radius:8px;background:#151017;cursor:pointer}
  .pk-tick div.lit{animation:pkFlash 1.2s ease-out}.pk-tick div.sel{outline:1px solid var(--blood2)}
  .pk-tick .pk-cnt{margin:0}
  .pk-pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin-top:10px}
  .pk-pick button{all:unset;cursor:pointer;border-radius:10px;overflow:hidden;background:#0b0910;position:relative}
  .pk-pick button[data-r=E]{--rc:#8d5cf6}.pk-pick button[data-r=L]{--rc:#3b82f6}.pk-pick button[data-r=M]{--rc:#f5b301}.pk-pick button[data-r=S]{--rc:#ff2d55}.pk-pick button[data-r=T]{--rc:#fff}
  
  @media(max-width:899px){#pTeam,#pGrid{grid-template-columns:repeat(3,1fr);gap:6px}#pTeam .pk-c.empty{min-height:0!important;aspect-ratio:330/460!important}.pk-pick span{font-size:10px;padding:3px 4px}}   /* téléphone : 3 cartes par ligne au choix d'équipe */
  body:has(#pBody .pk-arena, #pBody #pTeam, #pBody iframe) #bfvbar{display:none!important}   /* le bandeau « Nouvelle version » ne cache pas la partie (il s'installe après) */
  .pk-vx{position:absolute;inset:0;z-index:8;background:#050305;animation:pkIn .25s ease-out;overflow:hidden}.pk-vx iframe{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none;background:#050305;color-scheme:dark}
  .pk-vx .cap{position:absolute;left:0;right:0;bottom:6px;text-align:center;font-weight:800;font-size:clamp(14px,3.4vw,22px);text-shadow:0 0 18px rgba(255,51,85,.7);opacity:0;animation:pkIn .5s ease-out 4.6s forwards}.pk-vx .cap small{display:block;color:#ff6b86;letter-spacing:3px;font-size:11px}
  .pk-fs{position:absolute;right:8px;bottom:8px;z-index:9;width:36px;height:36px;display:grid;place-items:center;border-radius:10px;border:1px solid #3a2c3e;background:rgba(10,7,12,.85);color:#fff;cursor:pointer;backdrop-filter:blur(4px)}
  .pk-fs:hover{border-color:var(--blood2)}
  .pk-arena.duo.fs-me .pk-opp,.pk-arena.duo.fs-opp #pMe{display:none}
  .pk-arena.duo.fs-me,.pk-arena.duo.fs-opp{grid-template-columns:1fr!important}
  .pk-arena.duo.fs-me #pMe,.pk-arena.duo.fs-opp .pk-opp{min-height:calc(100dvh - 260px);display:flex;flex-direction:column;justify-content:center}
  .pk-arena.duo.fs-me #pMe .pk-grid,.pk-arena.duo.fs-opp .pk-opp .pk-grid{max-width:min(100%,calc((100dvh - 330px) * .3587 * 5 + 24px))!important;width:100%;margin:0 auto}
  .pk-banner{position:sticky;top:120px;z-index:31;grid-column:1/-1;order:-1;margin:0 auto;padding:10px 18px;border-radius:999px;background:linear-gradient(90deg,#5a0f22,#ff2d55,#5a0f22);color:#fff;font-weight:800;letter-spacing:1px;text-align:center;box-shadow:0 0 24px rgba(255,45,85,.6);animation:pkBan 3s ease both}
  @keyframes pkBan{0%{opacity:0;transform:translateY(-12px) scale(.9)}10%,85%{opacity:1;transform:none}100%{opacity:0}}
  .pk-side .pk-grid .cf3-top,.pk-take .pk-grid .cf3-top{display:none!important}
  .pk-hit{container-type:size}.pk-hit figure{width:min(46cqw,220px,calc((100cqh - 70px) * .717))!important}
  .pk-pick button{position:relative}.pk-tq{position:absolute;top:6px;right:6px;z-index:3;width:26px;height:26px;display:grid;place-items:center;border-radius:50%;background:rgba(10,7,12,.85);border:1px solid #ffd56a;color:#ffd56a;font-style:normal;font-size:13px;cursor:pointer}
  .pk-techm{position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.72);display:grid;place-items:center;padding:16px}.pk-techm .in{position:relative;max-width:460px;width:100%;max-height:85vh;overflow:auto;background:#120d14;border:1px solid #3a2c3e;border-radius:16px;padding:16px}
  .pk-techm .x{position:absolute;top:8px;right:8px;all:unset;cursor:pointer;padding:6px 10px;font-size:18px}.pk-techm .hd{display:flex;gap:12px;align-items:center;margin-bottom:10px}.pk-techm .hd .face{width:84px;flex:none;aspect-ratio:330/460;position:relative;container-type:inline-size}.pk-techm .hd .face>.portrait-card{position:absolute;inset:0;width:100%!important;height:100%!important}
  .pk-techm .tech{border-top:1px solid #2a2030;padding:10px 0}
  .pk-pick span{display:block;padding:4px 5px;font-size:11px;line-height:1.25}.pk-pick button.on{outline:3px solid #fff}.pk-pick button.off{opacity:.3;cursor:not-allowed}
  .pk-pick em{position:absolute;top:4px;left:4px;font-style:normal;font-size:10px;font-weight:800;background:rgba(0,0,0,.75);padding:2px 5px;border-radius:5px}
`;
  document.head.appendChild(s);
}

function hub(m) {
  const admin = Z.ctx.S.profile?.role === 'admin';
  m.innerHTML = `<p><a class="btn ghost" href="#jeux" style="min-height:36px">← Mini-jeux</a></p>
  <section class="hero mx-hero"><span class="chip red">Mini-jeux</span><h1 style="margin-top:12px">Pack Battle</h1><p class="mute">500 000 KI (500 boosters Éclipse, 5 minutes) ou 1 000 000 KI (1 000 boosters, 10 minutes), toutes les cartes à 5★. Ton équipe de 3 sort de tes tirages, puis combat en 3 contre 3.</p></section>
  <div class="card section"><h2>Créer un salon</h2><div class="pk-opts">
    <div><label>KI d’ouverture</label><select id="pB"><option value="500">500 000 KI (5 minutes)</option><option value="1000">1 000 000 KI (10 minutes)</option></select></div>
    <div><label>Format</label><select id="pF"><option value="duel:2">Duel 1 contre 1 (écran partagé)</option><option value="equipes:4">Équipes 2 contre 2</option><option value="equipes:6">Équipes 3 contre 3</option><option value="royale:3">Royale à 3 (poule)</option><option value="royale:4">Royale à 4</option><option value="royale:6">Royale à 6</option><option value="royale:8">Royale à 8</option></select></div></div>
    <button class="btn primary section" id="pNew">Créer le salon</button></div>
  <div class="card section"><h2>Rejoindre</h2><div class="row"><input id="pCode" maxlength="5" placeholder="CODE" autocomplete="off" style="text-transform:uppercase;max-width:140px"><button class="btn primary" id="pJoin">Rejoindre</button></div><p class="red small" id="pErr"></p></div>
  <div class="card section"><h2>Règles du jeu</h2><ul class="small">
    <li>Le créateur du salon choisit le KI d’ouverture : <b>500 000 KI</b> (500 boosters, environ 5 minutes) ou <b>1 000 000 KI</b> (1 000 boosters, environ 10 minutes). Chaque joueur ouvre ses boosters Éclipse (5 cartes chacun, taux du jeu : Épique 93,3 %, Légendaire 6 %, Mythique 0,6 %, LR 0,09 %), par 10. L'ouverture est automatique et synchronisée : tout le monde ouvre au même rythme. Quand un joueur sort une LR, tout le monde bascule sur sa cinématique (avec une sonnerie) et l'ouverture reprend ensuite pour tous.</li>
    <li>Toutes les cartes sont à <b>5★</b>. Rien n'est ajouté à ta collection : les cartes ne servent que pour la partie.</li>
    <li>Équipe de <b>3 cartes</b> parmi tes tirages, en ${TIME.pick} s : 1 carte par rôle, les cartes sans rôle sont neutres (autant que tu veux).</li>
    <li>Combat en 3 contre 3 dans le moteur du simulateur, ${TIME.move} s par coup. À 2 : écran partagé, tu vois l'ouverture de l'adversaire en direct. À 3 et plus : multiplex sur les plus gros tirages.</li>
    <li>Équipes : duels 1 contre 1, l'équipe qui a le plus de victoires gagne. Royale : poule ou tableau, comme le Mercato royale.</li></ul></div>`;
  m.querySelector('#pNew').onclick = () => {
    const [mode, size] = m.querySelector('#pF').value.split(':'), code = mkCode(5);
    try { sessionStorage.setItem('mjp-new-' + code, JSON.stringify({ mode, size: +size, packs: +m.querySelector('#pB').value })); } catch (e) { /* rien */ }
    location.hash = '#jeux/pack/' + code;
  };
  const join = () => { const c = m.querySelector('#pCode').value.trim().toUpperCase(); if (!/^[A-Z]{5}$/.test(c)) { m.querySelector('#pErr').textContent = 'Le code fait 5 lettres.'; return; } location.hash = '#jeux/pack/' + c; };
  m.querySelector('#pJoin').onclick = join; m.querySelector('#pCode').onkeydown = e => { if (e.key === 'Enter') join(); };
  if (admin) m.querySelector('.hero')?.insertAdjacentHTML('afterend', '<div class="card section"><b>Tests (admin)</b><div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><a class="btn primary" href="#jeux/pack/ia">🤖 Partie express contre l’IA</a><a class="btn" href="#jeux/pack/vortex">🌀 Voir la cinématique LR Vortex</a></div></div>');
}

/* ===================== Salon ===================== */
async function room(m, code) {
  Z.code = code;
  m.innerHTML = `<p><a class="btn ghost" href="#jeux/pack" style="min-height:36px">← Pack Battle</a></p><div id="pBody"><div class="empty">Connexion au salon ${esc(code)}…</div></div>`;
  { const S = Z.ctx.S; if (!S.members?.length) { const { data } = await Z.ctx.sb.from('profiles').select('id,discord,share,status').eq('status', 'approved'); S.members = data || []; } }
  Z.onOnl = () => { if (Z?.G?.stage === 'lobby' && !Z.invFocus) render(); }; window.addEventListener('bf-online', Z.onOnl);
  let fresh = null, saved = null;
  try { fresh = JSON.parse(sessionStorage.getItem('mjp-new-' + code) || 'null'); saved = JSON.parse(localStorage.getItem('mjp-' + code) || 'null'); } catch (e) { /* rien */ }
  if (saved && saved.host === Z.me) { Z.host = true; Z.G = saved; }
  else if (fresh) { Z.host = true; Z.G = newGame(code, fresh); }
  Z.autoIa = !!(fresh && fresh.auto === 'ia');
  try { Z.my = JSON.parse(sessionStorage.getItem('mjp-my-' + code) || 'null') || {}; } catch (e) { Z.my = {}; }
  Z.my.pick = Z.my.pick || [];
  const net = Z.net = channel(code);
  net.on('state', G => { if (Z.host || !G) return; if (Z.G && G.seq < Z.G.seq) return; Z.G = G; Z.lastState = Date.now();
    if (G.stage === 'lobby' && meIdx(G) < 0 && G.members.length < G.fmt.size && Date.now() - (Z.helloAt || 0) > 3000) { Z.helloAt = Date.now(); net.send('hello', { uid: Z.me, name: Z.name }); }
    onState(); });
  net.on('hello', p => { if (Z.host) hAct(p.uid, 'hello', p); });
  net.on('act', p => { if (Z.host) hAct(p.uid, p.t, p); });
  net.on('mv', p => onMove(p));
  net.onPresence(ids => { Z.online = new Set(ids); if (Z.host && Z.G.stage === 'lobby') { const before = Z.G.members.length; Z.G.members = Z.G.members.filter(x => x.bot || x.uid === Z.me || Z.online.has(x.uid)); if (Z.G.members.length !== before) { teamsFix(Z.G); commit(); } } if (Z.G?.stage === 'lobby') render(); });
  await net.start();
  if (Z.host) { if (!Z.G.members.some(x => x.uid === Z.me)) hAct(Z.me, 'hello', { uid: Z.me, name: Z.name }); else commit(); }
  else { net.send('hello', { uid: Z.me, name: Z.name }); Z.timers.push(setInterval(() => { if (!Z.G || Date.now() - (Z.lastState || 0) > 8000) net.send('hello', { uid: Z.me, name: Z.name }); }, 4000)); }
  Z.timers.push(setInterval(tick, 500)); Z.timers.push(setInterval(() => { try { openTick(); } catch (e) { /* rien */ } }, 100));
  Z.onHash = () => { if (!location.hash.startsWith('#jeux/pack/' + code)) cleanup(); }; window.addEventListener('hashchange', Z.onHash);
  setTimeout(() => { if (Z && !Z.G) { const b = $('#pBody'); if (b) b.innerHTML = '<div class="empty">Salon introuvable : l’hôte n’est pas connecté, ou le code est faux.</div>'; } }, 9000);
}
function channel(code) {
  const sb = Z.ctx.sb, ch = sb.channel('mjpack-' + code, { config: { broadcast: { self: false }, presence: { key: Z.me } } });
  return {
    on: (ev, fn) => ch.on('broadcast', { event: ev }, ({ payload }) => fn(payload)),
    onPresence: fn => ch.on('presence', { event: 'sync' }, () => fn(Object.keys(ch.presenceState()))),
    start: () => new Promise(ok => { let done = false; ch.subscribe(s => { if (s === 'SUBSCRIBED' && !done) { done = true; ch.track({ uid: Z.me, t: Date.now() }); ok(); } }); setTimeout(() => { if (!done) { done = true; ok(); } }, 8000); }),
    send: (ev, payload) => ch.send({ type: 'broadcast', event: ev, payload }),
    close: () => { try { sb.removeChannel(ch); } catch (e) { /* rien */ } }
  };
}
function newGame(code, f) {
  return { v: 1, code, host: Z.me, seq: 0, fmt: { mode: f.mode, size: FORMATS[f.mode]?.includes(f.size) ? f.size : FORMATS[f.mode][0] }, packs: BUDGETS[f.packs] ? f.packs : 500,
    members: [], stage: 'lobby', game: 0, opened: {}, picks: {}, ready: {}, teams: {}, matches: [], round: 0, dl: 0, log: [], result: null };
}
function pub(G) { const P = { ...G }; delete P.picks; if (G.stage !== 'fights' && G.stage !== 'over') P.teams = {}; return P; }
function commit() { const G = Z.G; G.seq++; try { localStorage.setItem('mjp-' + G.code, JSON.stringify(G)); } catch (e) { /* rien */ } Z.net.send('state', pub(G)); onState(); }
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
      G.game = Date.now(); G.opened = {}; G.picks = {}; G.ready = {}; G.teams = {}; G.matches = []; G.round = 0; G.result = null;
      G.stage = 'open'; Z.sch = null; G.dl = schedule(G).end + 1500; log(G, `Ouverture des boosters : ${BUDGETS[NP(G)]}, environ ${MIN(NP(G))} minutes, au même rythme pour tous !`); return commit();
    }
    case 'open': {
      if (G.stage !== 'open' || mi < 0) return; const n = Math.min(NP(G), Math.max(G.opened[uid] || 0, Math.floor(+p.n || 0)));
      if (n === (G.opened[uid] || 0)) return; G.opened[uid] = n;
      if (G.members.every(x => (G.opened[x.uid] || 0) >= NP(G))) return toPick(G);
      clearTimeout(Z.cT); Z.cT = setTimeout(commit, 120); return;   // regroupe les ouvertures très rapprochées
    }
    case 'pick': {
      if (G.stage !== 'pick' || mi < 0) return; const ids = (p.team || []).map(Number).slice(0, 3);
      if (p.ready && teamErr(G, uid, ids)) return; G.picks[uid] = ids; G.ready[uid] = !!p.ready;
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
    case 'again': { if (uid !== G.host || G.stage !== 'over') return; G.stage = 'lobby'; G.matches = []; G.result = null; G.dl = 0; G.opened = {}; log(G, 'Nouvelle partie : même salon.'); return commit(); }
  }
}
function toPick(G) {
  G.members.forEach(x => { G.opened[x.uid] = NP(G); });
  G.stage = 'pick'; G.dl = Date.now() + (TIME.pick + 3) * 1000;
  log(G, 'Fin de l’ouverture : ' + G.members.map(x => { const c = counts(G, x.uid, NP(G)); return `${x.name} ${c.S + c.T} LR, ${c.M} Myth.`; }).join(' · ')); commit();
}
function toFights(G) {
  G.members.forEach(x => { const t = G.picks[x.uid]; G.teams[x.uid] = t && G.ready[x.uid] && !teamErr(G, x.uid, t) ? t : autoTeam(G, x.uid, t || []); if (!G.ready[x.uid]) log(G, `${x.name} n’était pas prêt : équipe complétée avec ses meilleures cartes.`); });
  G.stage = 'fights'; G.dl = 0; G.matches = []; G.round = 0;
  const N = G.members.length, ids = shuffle(G.members.map((_, i) => i));
  if (G.fmt.mode === 'duel') match(G, 0, 1, 1, 'Duel');
  else if (G.fmt.mode === 'equipes') { const T = [0, 1].map(t => G.members.map((x, i) => x.team === t ? i : -1).filter(i => i >= 0)); T[0].forEach((a, p) => match(G, a, T[1][p], 1, `Duel ${p + 1}`)); }
  else if (N === 3) { G.groups = [ids]; poolRound(G); }
  else if (N === 6) { G.groups = [ids.slice(0, 3), ids.slice(3)]; poolRound(G); }
  else { G.groups = null; for (let j = 0; j < ids.length; j += 2) match(G, ids[j], ids[j + 1], 1, N === 8 ? 'Quart de finale' : 'Demi-finale'); }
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
function over(G, r) { G.stage = 'over'; G.result = r; log(G, r.team != null ? `${TEAM_NAMES[r.team]} gagne ${r.score[r.team]}-${r.score[1 - r.team]}${r.why === 'hp' ? ' (aux PV restants)' : ''} !` : `${G.members[r.champ].name} gagne le Pack Battle !`); }
function tick() {
  if (!Z?.G) return; const G = Z.G;
  if (Z.host && G.dl && Date.now() > G.dl) { G.dl = 0; if (G.stage === 'open') toPick(G); else if (G.stage === 'pick') toFights(G); }
  if (Z.host) botsTick(G);
  Z.root.querySelectorAll('[data-dl]').forEach(el => { const s = Math.max(0, Math.ceil((+el.dataset.dl - Date.now()) / 1000)); el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; el.classList.toggle('hot', s <= 30); });
  if (!Z.host && Z.G && Z.online && !Z.online.has(G.host)) { const b = $('#pHost'); if (b) b.hidden = false; } else { const b = $('#pHost'); if (b) b.hidden = true; }
  fightTick();
}

/* ===================== Affichage ===================== */
function onState() {
  const G = Z.G; if (!G) return;
  if (G.game && Z.my.game !== G.game) { Z.my = { pick: [], game: G.game, n: 0 }; saveMy(); Z.mx = []; Z.seen = {}; }
  (G.matches || []).forEach(m => { const L = Z.moves[m.id + ':' + m.seed] = Z.moves[m.id + ':' + m.seed] || []; (m.moves || []).forEach((mv, k) => { if (mv && !L[k]) L[k] = { ...mv, _at: 0 }; }); });
  if (G.stage === 'open' && Z.built === G.game) return;   // pendant l'ouverture : tout suit le calendrier commun (pas de rechargement)
  render();
}
function saveMy() { try { sessionStorage.setItem('mjp-my-' + Z.code, JSON.stringify(Z.my)); } catch (e) { /* rien */ } }
function render() {
  evoCss();   // face de carte du jeu pour toutes les cartes tirées
  const G = Z?.G, B = $('#pBody'); if (!G || !B) return;
  window.__bfLive = !!G && !['lobby','over'].includes(G.stage);   // partie en cours : pas de mise à jour du site pendant ce temps (app.js)
  if (G.stage === 'fights' && Z.view?.startsWith('fight')) {
    const m = G.matches[+Z.view.split(':')[1]];
    if (m && Z.duel && m.w == null && Z.duel.key !== m.id + ':' + m.seed) { openFight(m.id); return; }
    if (m && (m.w == null || Z.keepEnd)) return;
  }
  if (Z.view?.startsWith('fight') && !Z.keepEnd) stopDuel();
  if (G.stage === 'fights') { const me = meIdx(G), mm = G.matches.find(m => m.round === G.round && m.w == null && (m.a === me || m.b === me)); if (mm && Z.autoOpen !== mm.id + ':' + mm.seed) { Z.autoOpen = mm.id + ':' + mm.seed; openFight(mm.id); return; } }
  if (G.stage !== 'open') { Z.built = 0; Z.slot = null; document.getElementById('pkTake')?.remove(); }
  const head = `<div class="card section"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px"><div><span class="small mute">Salon</span> <b style="font-size:22px;letter-spacing:2px">${esc(G.code)}</b> <span class="chip">${esc(fmtTxt(G.fmt))}</span> <span class="chip">Éclipse · 5★</span></div>${G.stage === 'lobby' ? '<button class="btn ghost" id="pCopy" style="min-height:34px">Copier le lien</button>' : ''}</div><p class="small red" id="pHost" hidden>L’hôte n’est plus connecté : la partie reprendra à son retour.</p></div>`;
  let body = '';
  if (G.stage === 'lobby') body = lobbyHTML(G);
  else if (G.stage === 'open') body = openHTML(G);
  else if (G.stage === 'pick') body = pickHTML(G);
  else if (G.stage === 'fights') body = fightsHTML(G);
  else if (G.stage === 'over') body = overHTML(G);
  B.innerHTML = head + body + `<details class="card section"><summary class="small">Journal</summary><p class="small">${G.log.map(esc).join('<br>')}</p></details>`;
  wire(G);
  if (G.stage === 'open') { Z.built = G.game; Z.slot = null; fsBind(); fsApply(); openTick(); }
  if (Z.lastStage !== G.stage) { Z.lastStage = G.stage; if (G.stage === 'open' || G.stage === 'pick') requestAnimationFrame(() => { const el = $('#pPhase'); if (el) { const hd = document.querySelector('header.n2top'); window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - (hd ? hd.getBoundingClientRect().height : 70) - 6), behavior: 'smooth' }); } }); }
}
const memChip = (G, x, i) => `<span class="${G.fmt.mode === 'equipes' ? 't' + x.team : ''} ${!x.bot && Z.online && !Z.online.has(x.uid) ? 'off' : ''}">${x.uid === G.host ? '👑 ' : x.bot ? '🤖 ' : ''}${esc(x.name)}${x.uid === Z.me ? ' (toi)' : ''}${Z.host && G.stage === 'lobby' && G.fmt.mode === 'equipes' ? ` <button data-team="${i}" title="Changer d’équipe">⇄</button>` : ''}${Z.host && G.stage === 'lobby' && x.uid !== G.host ? ` <button data-kick="${i}" title="Retirer">✕</button>` : ''}</span>`;
function lobbyHTML(G) {
  const full = G.members.length === G.fmt.size, inRoom = meIdx(G) >= 0, admin = Z.ctx.S.profile?.role === 'admin';
  const list = G.fmt.mode === 'equipes' ? [0, 1].map(t => `<div style="margin-top:10px"><b>${TEAM_NAMES[t]}</b><div class="pk-mem">${G.members.map((x, i) => x.team === t ? memChip(G, x, i) : '').join('') || '<span class="small mute">vide</span>'}</div></div>`).join('') : `<div class="pk-mem">${G.members.map((x, i) => memChip(G, x, i)).join('')}</div>`;
  return `<div class="card section"><h2>Joueurs ${G.members.length}/${G.fmt.size}</h2><p class="small mute" style="margin:4px 0 0">💰 ${BUDGETS[NP(G)]} d’ouverture (${MIN(NP(G))} minutes) · ${esc(fmtTxt(G.fmt))}</p>${list}
    ${!inRoom ? '<p class="small red">Le salon est complet.</p>' : ''}
    ${inRoom && !full ? invHTML(G) : ''}
    ${Z.host ? `<div class="row section"><button class="btn primary" id="pStart" ${full ? '' : 'disabled'}>Lancer la partie</button>${!full && admin ? '<button class="btn" id="pBot">🤖 Joueur IA (test)</button>' : ''}<span class="small mute">${full ? '' : 'En attente de joueurs : envoie le code ou le lien.'}</span></div>` : `<p class="small">${full ? 'Le salon est complet : l’hôte va lancer la partie.' : 'En attente des autres joueurs…'}</p>`}</div>`;
}
function invHTML(G) {
  const S = Z.ctx.S, inRoom = new Set(G.members.map(x => x.uid)), onl = new Set((S.online || []).map(o => o.id));
  const q = String(Z.invQ || '').trim().replace(/^@+/, '').toLowerCase(), sent = Z.invSent || (Z.invSent = new Set());
  const mem = (S.members || []).filter(x => x.id !== S.user.id && !inRoom.has(x.id) && (!q || (x.discord || '').toLowerCase().includes(q)))
    .sort((a, b) => (onl.has(b.id) - onl.has(a.id)) || (a.discord || '').localeCompare(b.discord || '')).slice(0, 40);
  return `<div class="section"><b>📨 Inviter un membre</b> <span class="small mute">Il reçoit un bandeau « Rejoindre » sur le site (membres en ligne).</span>
    <input id="pInvQ" placeholder="Pseudo Discord…" value="${esc(Z.invQ || '')}" autocomplete="off" style="margin-top:8px"><div class="mx-inv-list">${mem.map(x => { const o = onl.has(x.id), d = sent.has(x.id); return `<button class="mx-inv ${d ? 'on' : ''}" data-inv="${x.id}" ${o && !d ? '' : 'disabled'} ${o ? '' : 'style="opacity:.45"'}>${o ? '🟢 ' : ''}${esc(x.discord || '?')}${d ? ' ✓' : o ? '' : ' · hors ligne'}</button>`; }).join('') || '<span class="small mute">Aucun membre trouvé.</span>'}</div></div>`;
}

/* ---------- ouverture ---------- */
const cntHTML = c => `<div class="pk-cnt">${c.T ? `<span class="T">Trans ${c.T}</span>` : ''}<span class="S">LR ${c.S}</span><span class="M">Myth ${c.M}</span><span class="L">Lég ${c.L}</span></div>`;
const tile = (c, up, k) => !c ? '<div class="pk-c empty"></div>' : `<div class="pk-c ${up ? 'up' : ''}" data-r="${c.r}" style="--k:${k}"><div class="in"><div class="bk">${BACK}</div><div class="fr"><div class="face">${faceHTML(c)}</div></div></div><div class="pk-nm">${esc(c.n)}</div></div>`;
// Plein écran d'une moitié (Nicolas 30/11) : bouton en bas à droite de chaque moitié, on agrandit l'une ou on revient à l'écran scindé.
const FSB = side => `<button class="pk-fs" data-fs="${side}" title="Plein écran / écran scindé" aria-label="Plein écran"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`;
function fsApply() { const a = $('#pPhase'); if (!a || !a.classList.contains('duo')) return; const v = Z.fsTmp || Z.fs || ''; a.classList.toggle('fs-me', v === 'me'); a.classList.toggle('fs-opp', v === 'opp'); }
function fsBind() { if (Z.fsBound) return; Z.fsBound = 1; Z.root.addEventListener('click', e => { const b = e.target.closest?.('.pk-fs'); if (!b) return; const s = b.dataset.fs; Z.fs = Z.fs ? '' : s; Z.fsTmp = ''; fsApply(); }); }
// Si on regarde une seule moitié et qu'une LR ou une évolution tombe de l'autre côté : bandeau, puis on bascule sur sa cinématique
// et on revient ensuite (Nicolas 30/11).
function focusSide(side, c, who) {
  const a = $('#pPhase'); if (!a || !a.classList.contains('duo') || side === 'me' && !Z.fs || Z.fs === side) return;
  if (!Z.fs) {   // écran scindé : bandeau + on fait défiler jusqu'à sa moitié sur téléphone
    a.querySelector('.pk-banner')?.remove(); a.insertAdjacentHTML('afterbegin', `<div class="pk-banner">⚡ ${bigEvo(c) ? 'ÉVOLUTION' : RLAB[c.r].toUpperCase()} chez ${esc(who)}</div>`);
    const bn = a.querySelector('.pk-banner'); setTimeout(() => bn?.remove(), 3000); try { chime(); } catch (e) { /* rien */ }
    const el = $(side === 'me' ? '#pMe' : '#pOpp'), hd = document.querySelector('header.n2top'), ck = a.querySelector('.pk-clock');
    if (el && innerWidth < 900) { const r = el.getBoundingClientRect(), top = (hd?.getBoundingClientRect().height || 0) + (ck?.offsetHeight || 0); if (r.top < top || r.bottom > innerHeight) window.scrollTo({ top: window.scrollY + r.top - top - 6, behavior: 'smooth' }); }
    return;
  }
  try { chime(); } catch (e) { /* rien */ }
  a.querySelector('.pk-banner')?.remove();
  a.insertAdjacentHTML('afterbegin', `<div class="pk-banner">⚡ ${bigEvo(c) ? 'ÉVOLUTION' : RLAB[c.r].toUpperCase()} chez ${esc(who)}</div>`);
  const bn = a.querySelector('.pk-banner'); setTimeout(() => bn?.remove(), 3000);
  Z.fsTmp = side; fsApply(); clearTimeout(Z.fsT); Z.fsT = setTimeout(() => { Z.fsTmp = ''; fsApply(); }, hitMs(c) + 1300);
}
function openHTML(G) {
  const me = meIdx(G), duo = G.members.length === 2, opp = duo ? G.members.find(x => x.uid !== Z.me) || G.members[1] : null;
  const mine = me < 0 ? '' : `<div class="pk-side me" id="pMe"><div class="pk-hd"><b>Toi</b><span id="pMeN"></span></div><div class="pk-bar"><i id="pMeBar"></i></div><div class="pk-grid" id="pMeGrid">${Array.from({ length: 10 }, () => tile(null)).join('')}</div><div id="pMeCnt"></div>
    <p class="small mute" style="margin:10px 0 0;text-align:center">⚙️ Ouverture automatique, au même rythme pour tout le monde.</p>${duo ? FSB('me') : ''}</div>`;
  const top = duo ? `<div class="pk-side pk-opp" id="pOpp"><div class="pk-hd"><b>${esc(opp.name)}</b><span id="pOppN"></span></div><div class="pk-bar"><i id="pOppBar"></i></div><div class="pk-grid" id="pOppGrid">${Array.from({ length: 10 }, () => tile(null)).join('')}</div><div id="pOppCnt"></div>${FSB('opp')}</div>`
    : `<div class="pk-side pk-mx" id="pMx"><div class="pk-hd"><b>📺 Multiplex</b><span class="small mute">les plus gros tirages en direct</span></div><div id="pMxStage"><p class="small mute" style="margin:30px 0;text-align:center">En attente d’un coup d’éclat…</p></div><div class="pk-tick" id="pTick"></div></div>`;
  return `<div id="pPhase" class="pk-arena ${duo ? 'duo' : ''}">${duo ? '' : top}<div class="pk-clock"><span class="pk-tm" data-dl="${G.dl}"></span><div><span class="pk-ki" id="pKi">💰 <b>${(NP(G) * 1000).toLocaleString('fr-FR')}</b> KI<span class="d">−10 000</span></span></div><div class="small mute" id="pStartIn"></div></div>${duo ? top : ''}${mine}<div class="pk-best" id="pBest"><h4>Meilleurs tirages<em>新着</em></h4><p class="small mute">Les meilleures cartes sorties pendant ce Pack Battle, tous joueurs confondus.</p><div class="g" id="pBestG"><p class="small mute">En attente des premières ouvertures…</p></div></div></div>`;
}
// Ouverture comme dans le jeu (Nicolas 30/11) : le sachet Éclipse apparaît, la fermeture éclair court sur la bande du haut,
// le haut s'arrache, puis les cartes se retournent de DROITE à GAUCHE, la meilleure à gauche en dernier.
const PACK_MS = 1650;
const FLIP = 250;   // une carte retournée toutes les 0,25 s (Nicolas 30/11)
const REVEAL = PACK_MS + 250 + 10 * FLIP + 300;   // sachet, retournement des 10 cartes, puis la grosse carte
const BEST_AT = PACK_MS - 150 + 9 * FLIP + 260;   // moment où la meilleure carte (à gauche) devait se retourner
// Grosses cartes d'une ouverture (LR, évolutions) : leur cinématique FAIT le reveal (Nicolas 30/11). Elle part au moment où la
// carte devait se retourner, et la carte ne se retourne qu'après. Une à la fois, dans l'ordre du calendrier.
function bigTimes(S, k) { const m = {}; let at = BEST_AT; for (const e of S.bigs[k - 1] || []) { m[e.x.uid] = { d: at, c: e.c, x: e.x }; at += hitMs(e.c) + 400; } m.end = Math.max(REVEAL, at); return m; }
const holdFor = uid => { const b = Z.bt?.[uid]; return b ? b.d + hitMs(b.c) - BEST_AT : 0; };
const PACK_IMG = 'https://yurocollection.fr/assets/ui/pack-eclipse.webp', YLOGO = 'https://yurocollection.fr/assets/yuro-logo.png';
const BACK = `<span class="pk-back"><i></i><img src="${YLOGO}" alt=""></span>`;
const CODE = { E: 'SR', L: 'SSR', M: 'UR', S: 'LR', T: 'TRS' }, LC = { E: '#c08bff', L: '#ffd56a', M: '#ff9bd6', S: '#ff4b68', T: '#ffffff' };
const SCH = `<span class="sch sch-eclipse"><span class="sch-crimp is-top"><b>YURO</b><span class="sch-tear">OUVRIR ICI ▸</span></span><span class="sch-face"><span class="sch-bg"></span><span class="sch-frame"><span class="sch-art"><img src="${PACK_IMG}" alt=""></span></span><img class="sch-mark" src="${YLOGO}" alt=""><span class="sch-seal">月</span><span class="sch-kicker">BOOSTER · YURO</span><span class="sch-name">ÉCLIPSE</span><span class="sch-meta"><b class="sch-count">5 CARTES</b><span>SR OU MIEUX</span></span><span class="sch-band"></span><span class="sch-bulge"></span><span class="sch-gloss"></span></span><span class="sch-crimp is-bottom"></span></span>`;
let schCss = false;
// Ouverture comme dans le jeu (Nicolas 30/11, relevé sur une vraie ouverture Éclipse) : le sachet arrive, la fente s'allume le long de la bande,
// le haut s'arrache et s'envole, un faisceau sort avec la rareté de la meilleure carte, les dos de cartes montent, puis les cartes
// se retournent de DROITE à GAUCHE, la meilleure à gauche en dernier.
function packFx(host, top, snd) {
  if (!host) return; host.querySelectorAll('.pko,.pko-dim').forEach(e => e.remove()); host.querySelector('.pk-hit')?.remove();   // la grosse carte précédente laisse la place au nouveau sachet
  if (!schCss) { schCss = true; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'jeux/pack-sch.css?v=' + (Z?.ctx?.APP_V || '367d'); document.head.appendChild(l); }
  const r = top?.r || 'E';
  host.insertAdjacentHTML('beforeend', '<div class="pko-dim"></div>'); const dim = host.querySelector('.pko-dim'); setTimeout(() => dim?.remove(), PACK_MS + 60);
  if (snd) { sfx.whoosh(.18); setTimeout(() => sfx.tear(), 330); setTimeout(() => sfx.pop(), 640); setTimeout(() => sfx.rise(r), 700); }
  host.insertAdjacentHTML('beforeend', `<div class="pko" style="--lc:${LC[r]}"><div class="pko-light"></div><div class="pko-seal">${CODE[r]}</div><div class="pko-back">${BACK}</div><div class="pko-back">${BACK}</div><div class="pko-back">${BACK}</div><div class="pko-in"><div class="pko-body">${SCH}</div><div class="pko-cap">${SCH}</div><div class="pko-zip"></div></div></div>`);
  const p = host.querySelector('.pko'); requestAnimationFrame(() => requestAnimationFrame(() => p?.classList.add('go')));
  setTimeout(() => p?.remove(), PACK_MS + 120);
}
const flipRTL = (el, step, snd, hold = 0) => { if (!el) return; const L = [...el.querySelectorAll('.pk-c')], n = L.filter(c => !c.classList.contains('empty')).length;
  L.forEach((c, k) => { if (k < n) setTimeout(() => { c.classList.add('up'); if (k === 0) { c.classList.add('best'); if (snd && !hold) sfx.best(c.dataset.r); } else if (snd) sfx.flip(c.dataset.r); }, PACK_MS - 150 + (n - 1 - k) * step + (k === 0 ? 260 + hold : 0)); }); };
// Bruitages (Nicolas 30/11) : synthétisés ici (le jeu ne fournit pas de fichiers son) : souffle du sachet, déchirure de la bande,
// « pop » du haut arraché, montée de lumière selon la rareté, petit clic par carte retournée, et une fanfare pour la meilleure carte.
const sfx = (() => {
  const A = () => { try { if (Z?.G && Z.G.stage !== 'open') return null; const a = Z.ac = Z.ac || new (window.AudioContext || window.webkitAudioContext)(); if (a.state === 'suspended') a.resume(); return a; } catch (e) { return null; } };
  const noise = (a, d) => { const b = a.createBuffer(1, a.sampleRate * d, a.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; const s = a.createBufferSource(); s.buffer = b; return s; };
  const env = (a, g, t, v, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(0.0001, t + d); };
  const tone = (f, at, d, v, type = 'triangle') => { const a = A(); if (!a) return; const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); env(a, g, t, v, d); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + .05); };
  const swish = (d, f0, f1, v, q = 1.2) => { const a = A(); if (!a) return; const t = a.currentTime, s = noise(a, d), bp = a.createBiquadFilter(), g = a.createGain(); bp.type = 'bandpass'; bp.Q.value = q; bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + d); env(a, g, t, v, d); s.connect(bp); bp.connect(g); g.connect(a.destination); s.start(t); s.stop(t + d); };
  const NOTES = { E: [659], L: [784, 988], M: [784, 988, 1319], S: [523, 784, 1047, 1568], T: [523, 784, 1047, 1319, 1760] };
  return {
    ac: A,
    whoosh: v => swish(.35, 300, 1400, v || .15, .8),
    tear: () => { swish(.32, 900, 5200, .22, 2.5); const a = A(); if (a) for (let i = 0; i < 9; i++) tone(2400 + Math.random() * 1600, i * .032, .02, .03, 'square'); },
    pop: () => { tone(180, 0, .16, .22, 'sine'); swish(.12, 2500, 900, .1); },
    rise: r => { const k = RANK[r] || 0; swish(.5 + k * .1, 400, 3000 + k * 1200, .06 + k * .02, .7); if (k >= 1) tone(392 * (1 + k * .25), .05, .5, .05, 'sine'); },
    flip: r => { tone(RANK[r] >= 1 ? 1500 : 1200, 0, .05, .05, 'square'); swish(.06, 3000, 1500, .04); },
    best: r => { const k = RANK[r] || 0, N = NOTES[r] || NOTES.E; swish(.25, 1200, 300, .1); N.forEach((f, i) => { tone(f, .06 + i * .09, .45 + k * .1, .12, 'triangle'); tone(f * 2, .06 + i * .09, .3, .03, 'sine'); }); if (k >= 3) { tone(65, 0, .9, .25, 'sine'); swish(1.1, 200, 6000, .07, .5); } }
  };
})();
const evoSteps = c => { const L = (c.chain || [c.from]).concat([c]); return L.slice(1).map((to, i) => ({ from: L[i], to })); };
const hitMs = c => bigEvo(c) ? evoMs(evoSteps(c).length) : RANK[c.r] >= 3 ? VX_MS : 1500;
// Cinématique 3D « Vortex » de cine.html (particules rouges en spirale qui forment la carte), jouée dans un cadre
// posé sur la moitié du joueur (duel) ou sur le multiplex (3 joueurs et plus).
const VX_MS = 6800;
function vxSrc(c, k) { const v = Z?.ctx?.APP_V || '1', m = innerWidth < 900 ? '&m=1' : ''; return c ? `cine.html?v=${v}&embed=1&k=${k}${m}&n=${encodeURIComponent(c.n)}&img=${encodeURIComponent(c.img)}&a=${encodeURIComponent(c.a || '')}&id=${c.id}&hp=${c.hp || 0}&st=${c.st ?? 5}` : `cine.html?v=${v}&embed=1&k=none${m}`; }
function vortexHit(host, c, who) {
  host.querySelector('.pk-vx')?.remove();
  host.insertAdjacentHTML('beforeend', `<div class="pk-vx" data-r="${c.r}"><iframe src="${vxSrc(c, 'vortex')}" title="" tabindex="-1"></iframe><div class="cap"><small>${RLAB[c.r].toUpperCase()}${who ? ' · ' + esc(who) : ''}</small>${esc(c.n)}</div></div>`);
  const el = host.querySelector('.pk-vx'), fr = el.querySelector('iframe');
  // Bruitages calés sur la scène 3D (Nicolas 30/11) : cine.html prévient quand l'animation démarre ; sinon on part après 1,5 s.
  let go = false; const start = () => { if (go) return; go = true; removeEventListener('message', onMsg); try { vortexSfx(sfx.ac, c.r); } catch (e) { /* rien */ } };
  const onMsg = e => { if (e.source === fr.contentWindow && e.data?.cine === 'start') start(); };
  addEventListener('message', onMsg); setTimeout(start, 1500);
  setTimeout(() => el?.remove(), VX_MS);
}
// Charge la scène 3D une fois en avance (three.js mis en cache) pour que le premier Vortex parte sans attente.
function vxDemo(m) {
  const L = [...DB.cards.values()].filter(c => c.r === 'S' && c.img); let c = L[Math.floor(Math.random() * L.length)];
  m.innerHTML = `<p><a class="btn ghost" href="#jeux/pack" style="min-height:36px">← Pack Battle</a></p><div class="card section"><h2>Test · cinématique LR Vortex</h2><p class="small mute">Comme dans une partie : la cinématique se joue dans la moitié d'écran du joueur (en duel) ou en plein écran (multiplex).</p><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn primary" id="vxPlay">↻ Rejouer</button><button class="btn" id="vxNext">Autre LR</button><a class="btn" href="#jeux/pack/ia">Partie express contre l'IA</a></div></div><div class="pk-side me" id="vxBox" style="height:min(62vh,560px);padding:0"></div>`;
  const go = () => vortexHit(m.querySelector('#vxBox'), c, 'Toi');
  m.querySelector('#vxPlay').onclick = go; m.querySelector('#vxNext').onclick = () => { c = L[Math.floor(Math.random() * L.length)]; go(); };
  go();
}
function vxWarm() { if (Z?.vxWarm) return; Z.vxWarm = 1; const f = document.createElement('iframe'); f.src = vxSrc(null); f.style.cssText = 'position:fixed;width:2px;height:2px;left:-10px;top:-10px;opacity:0;pointer-events:none'; f.tabIndex = -1; document.body.appendChild(f); setTimeout(() => f.remove(), 15000); }
// Grosse carte : en grand au centre. UR d'évolution : la carte de base apparaît, s'illumine, puis évolue dans le booster.
function showHit(host, c, who) {
  if (!host) return; host.querySelector('.pk-hit')?.remove(); host.querySelector('.evc')?.remove();
  // Évolution (SSR → UR, UR → UR évoluée, UR → LR) : cinématique d'évolution du jeu, jouée dans le booster.
  if (bigEvo(c)) { evoCine(host, evoSteps(c), { who: who ? '⚡ ÉVOLUTION · ' + who : '', audio: sfx.ac }); return; }
  if (RANK[c.r] >= 3) { vortexHit(host, c, who); return; }   // LR et plus : cinématique 3D « Vortex » (Nicolas 30/11)
  const lab = (x, k) => `<small>${k}${who ? ' · ' + esc(who) : ''}</small>${esc(x.n)}`;
  evoCss();   // vraie face de carte du jeu (PV, rareté, anime, étoiles)
  host.insertAdjacentHTML('beforeend', `<div class="pk-hit" data-r="${c.r}"><figure><div class="face pk-face">${faceHTML(c)}</div><figcaption>${lab(c, RLAB[c.r].toUpperCase())}</figcaption></figure></div>`);
  const el = host.querySelector('.pk-hit');
  setTimeout(() => el?.remove(), hitMs(c));
}
// Sonnerie « but au multiplex » quand un autre joueur sort une LR ou une évolution.
function chime() {
  try { const A = Z.ac = Z.ac || new (window.AudioContext || window.webkitAudioContext)(); if (A.state === 'suspended') A.resume();
    [[880, 0], [1175, .16], [1568, .32]].forEach(([f, t]) => { const o = A.createOscillator(), g = A.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, A.currentTime + t); g.gain.linearRampToValueAtTime(.28, A.currentTime + t + .02); g.gain.exponentialRampToValueAtTime(.001, A.currentTime + t + .5); o.connect(g); g.connect(A.destination); o.start(A.currentTime + t); o.stop(A.currentTime + t + .55); });
  } catch (e) { /* rien */ }
}
// Bascule plein écran sur le joueur qui sort une LR (multiplex) : sonnerie, on voit ses cartes se retourner puis sa cinématique,
// en même temps que lui. Pendant ce temps, l'ouverture de tout le monde est en pause (prévue dans le calendrier).
function takeover(x, n, withReveal) {
  if (!Z?.G || Z.G.stage !== 'open') return;
  chime();
  const G = Z.G, cs = best(batchCards(G, x.uid, n)), top = cs[0], ten = cs.slice(0, 10);
  document.getElementById('pkTake')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<div id="pkTake" class="pk-take"><div class="pk-side"><div class="pk-hd"><b>📺 Multiplex · ${esc(x.name)}</b><span class="small" style="color:#ff6b86">⚡ ${top.from ? 'ÉVOLUTION' : 'LR'} EN COURS</span></div><div class="pk-grid">${ten.map((c, k) => tile(c, !withReveal && k > 0, k)).join('')}</div></div></div>`);
  const T = document.getElementById('pkTake'), host = T.querySelector('.pk-side'), H = hitMs(top);
  if (withReveal) { packFx(host, top, true); flipRTL(T.querySelector('.pk-grid'), FLIP, true, H); }
  else setTimeout(() => T.querySelector('.pk-c')?.classList.add('up', 'best'), H);
  const d = withReveal ? BEST_AT : 0;
  setTimeout(() => showHit(host, top, x.name), d);
  setTimeout(() => T.remove(), d + H + 1100);
}
// Ouverture synchronisée (Nicolas 29/11) : tout le monde ouvre ses 10 boosters au même instant, toutes les SLOT ms.
// Quand quelqu'un sort une LR ou une évolution, l'ouverture suivante de TOUS les joueurs attend la fin de sa cinématique.
// Le calendrier se déduit des tirages (identiques chez tout le monde) : aucun joueur ne peut aller plus vite qu'un autre.
const SLOT = 6200, LEAD = 3000;   // 6,2 s par ouverture : sachet + 10 cartes à 0,25 s + la Mythique visible
function schedule(G) {
  if (Z.sch && Z.sch.game === G.game) return Z.sch;
  const t0 = G.game + LEAD, starts = [], bigs = []; let t = t0;
  for (let k = 0; k < NP(G) / BATCH; k++) {
    starts.push(t);
    const B = G.members.map(x => ({ x, c: best(batchCards(G, x.uid, (k + 1) * BATCH))[0] })).filter(e => isBig(e.c)).sort((a, b) => RANK[b.c.r] - RANK[a.c.r]);
    bigs.push(B); t += SLOT + B.reduce((s, e) => s + hitMs(e.c) + 400, 0);
  }
  return Z.sch = { game: G.game, starts, bigs, end: t };
}
// Nombre d'ouvertures déjà lancées (0 à 50) à l'instant présent.
const slotNow = G => { const S = schedule(G); let k = 0; while (k < S.starts.length && Date.now() >= S.starts[k]) k++; return k; };
const openedNow = G => G.stage === 'open' ? slotNow(G) * BATCH : NP(G);
function paintMe(G, animate) {
  const n = Math.min(NP(G), (Z.slot || 0) * BATCH), el = $('#pMeGrid'); if (!el) return;
  $('#pMeN').textContent = `${n / BATCH} / ${NP(G) / BATCH} ouvertures`; $('#pMeBar').style.width = (n / NP(G) * 100) + '%';
  const cnt = () => { const e = $('#pMeCnt'); if (e) e.innerHTML = cntHTML(counts(G, Z.me, n)); };   // compteurs mis à jour après le reveal (pas de spoil)
  if (animate) setTimeout(cnt, Z.bt?.end || REVEAL); else cnt();
  const top = n ? best(batchCards(G, Z.me, n)).slice(0, 10) : [];   // la meilleure à gauche, retournée en dernier (droite → gauche)
  el.innerHTML = Array.from({ length: 10 }, (_, k) => top[k] ? tile(top[k], !animate, k) : tile(null)).join('');
  if (animate) { packFx($('#pMe'), top[0], true); flipRTL(el, FLIP, true, holdFor(Z.me)); }
}
// Compteur de KI au centre (−10 000 KI à chaque ouverture de 10 boosters) et grille commune « Meilleurs tirages » (Nicolas 30/11).
function paintShared(G, animate) {
  const n = Math.min(NP(G), (Z.slot || 0) * BATCH), k = $('#pKi');
  if (k) { k.querySelector('b').textContent = ((NP(G) - n) * 1000).toLocaleString('fr-FR'); if (animate && n) { const d = k.querySelector('.d'); d.classList.remove('go'); void d.offsetWidth; d.classList.add('go'); } }
  const paint = () => {
    const g = $('#pBestG'); if (!g || !n) return;
    const all = []; for (const x of G.members) { const P = pulls(G, x.uid); const seen = new Set(); P.ids.slice(0, n * PER).forEach(id => { if (!seen.has(id)) { seen.add(id); all.push({ c: card(id), x }); } }); }
    const top = all.filter(e => e.c).sort((a, b) => RANK[b.c.r] - RANK[a.c.r] || b.c.p - a.c.p).slice(0, 12);
    const prev = new Set(Z.bestIds || []); Z.bestIds = top.map(e => e.x.uid + ':' + e.c.id);
    g.innerHTML = top.map(e => `<div class="it ${e.x.uid === Z.me ? 'mine' : ''} ${animate && !prev.has(e.x.uid + ':' + e.c.id) ? 'new' : ''}"><span>${esc(String(e.x.name).startsWith('@') ? e.x.name : '@' + e.x.name)}</span><div class="face">${faceHTML(e.c)}</div></div>`).join('');
  };
  if (animate) setTimeout(paint, (Z.bt?.end || REVEAL) + 200); else paint();   // après tous les reveals de l'ouverture (pas de spoil)
}
// Horloge de l'ouverture (appelée toutes les 100 ms) : lance l'ouverture k chez moi et chez les autres, au même moment pour tous.
function openTick() {
  const G = Z?.G; if (!G || G.stage !== 'open' || Z.built !== G.game) return;
  const S = schedule(G), k = slotNow(G), si = $('#pStartIn');
  const ck = document.querySelector('.pk-arena.duo .pk-clock'), hb = Math.max(0, ...['header.n2top', 'nav.n2subs', 'nav.n2tabs'].map(q => document.querySelector(q)).filter(e => e && /sticky|fixed/.test(getComputedStyle(e).position) && e.getBoundingClientRect().top < 200).map(e => e.getBoundingClientRect().bottom)); if (ck) ck.style.top = hb + 'px';   // chrono collé sous la barre du site (téléphone)
  if (si) si.textContent = k === 0 ? `Départ dans ${Math.max(0, Math.ceil((S.starts[0] - Date.now()) / 1000))} s` : '';
  vxWarm();
  if (Z.slot == null) { Z.slot = Math.max(0, k - 1); paintMe(G, false); updateOthers(G, false); paintShared(G, false); }   // arrivée en cours de partie : pas d'animation en retard
  if (k <= Z.slot) return;
  Z.slot = k; const late = Date.now() - S.starts[k - 1] > 1500; Z.bt = late ? null : bigTimes(S, k);
  if (meIdx(G) >= 0) paintMe(G, !late);
  updateOthers(G, !late);
  paintShared(G, !late);
  if (late) return;
  // Grosses cartes de cette ouverture : la mienne dans mon panneau, celles des autres en plein écran (multiplex), l'une après l'autre.
  const mineM = best(batchCards(G, Z.me, k * BATCH))[0];
  if (meIdx(G) >= 0 && mineM && RANK[mineM.r] === 2 && !mineM.from) setTimeout(() => showHit($('#pMe'), mineM, 'Toi'), REVEAL);
  for (const e of S.bigs[k - 1]) {
    const d = Z.bt[e.x.uid].d;
    if (e.x.uid === Z.me) setTimeout(() => { focusSide('me', e.c, 'Toi'); showHit($('#pMe'), e.c, 'Toi'); }, d);
    else if (G.members.length === 2) setTimeout(() => { focusSide('opp', e.c, e.x.name); showHit($('#pOpp'), e.c, e.x.name); }, d);   // duel : sur sa moitié d'écran, pas de multiplex (Nicolas 30/11)
    else setTimeout(() => takeover(e.x, k * BATCH, d === BEST_AT), d === BEST_AT ? 0 : d);
  }
}
// Les autres : écran partagé (duel) ou multiplex (3 joueurs et plus).
function updateOthers(G, animate) {
  const others = G.members.filter(x => x.uid !== Z.me), n = Math.min(NP(G), (Z.slot || 0) * BATCH);
  if (G.members.length === 2) {
    const x = others[0]; if (!x || !$('#pOpp')) return;
    $('#pOppN').textContent = `${n / BATCH} / ${NP(G) / BATCH}`; $('#pOppBar').style.width = (n / NP(G) * 100) + '%';
    const cnt = () => { const e = $('#pOppCnt'); if (e) e.innerHTML = cntHTML(counts(G, x.uid, n)); };
    if (animate) setTimeout(cnt, Z.bt?.end || REVEAL); else cnt();
    const top = n ? best(batchCards(G, x.uid, n)).slice(0, 10) : [];
    $('#pOppGrid').innerHTML = Array.from({ length: 10 }, (_, k) => tile(top[k], !animate, k)).join('');
    if (animate) { packFx($('#pOpp'), top[0]); flipRTL($("#pOppGrid"), FLIP, false, holdFor(x.uid)); }
    const b = n ? best(batchCards(G, x.uid, n))[0] : null;
    if (animate && b && RANK[b.r] === 2 && !b.from) setTimeout(() => { const o = $('#pOpp'); if (!o) return; o.classList.remove('pk-flash'); void o.offsetWidth; o.classList.add('pk-flash'); showHit(o, b, x.name); }, REVEAL);
    return;
  }
  const T = $('#pTick'); if (!T) return;
  const rows = G.members.map(x => ({ x, c: counts(G, x.uid, n) })).sort((a, b) => score(b.c) - score(a.c));
  const lit = new Set();
  if (animate && n) for (const x of others) { const b = best(batchCards(G, x.uid, n))[0]; if (b && RANK[b.r] === 2 && !b.from) { lit.add(x.uid); Z.mx.push({ x, c: b, at: Date.now() }); } }
  const tk = () => { if (T.isConnected) T.innerHTML = rows.map((r, i) => `<div class="${lit.has(r.x.uid) ? 'lit' : ''}"><b>${i + 1}</b><span>${esc(r.x.name)}${r.x.uid === Z.me ? ' (toi)' : ''} <span class="small mute">${n / BATCH}/${NP(G) / BATCH}</span></span>${cntHTML(r.c)}</div>`).join(''); };
  if (animate) setTimeout(tk, Z.bt?.end || REVEAL); else tk();
  if (lit.size) setTimeout(() => { if (Z && !Z.mxBusy) nextMx(); }, REVEAL);
}
function nextMx() {
  const S = $('#pMxStage'); if (!S) { Z.mxBusy = false; return; }
  const e = Z.mx.shift(); if (!e) { Z.mxBusy = false; return; }
  Z.mxBusy = true;
  S.innerHTML = `<div class="pk-hit" data-r="${e.c.r}"><figure><img src="${esc(e.c.img)}" alt=""><figcaption><small>⚡ ${RLAB[e.c.r].toUpperCase()} CHEZ ${esc(e.x.name).toUpperCase()}</small>${esc(e.c.n)}</figcaption></figure></div>`;
  setTimeout(() => { if (Z) nextMx(); }, 1700);
}
/* ---------- choix de l'équipe ---------- */
const pickCls = (c, mine, roles, rd) => mine.includes(c.id) ? 'on' : (mine.length >= 3 || (c.c && roles.has(c.c))) || rd ? 'off' : '';
function pickRefresh(G) {
  const mine = Z.my.pick || [], rd = !!G.ready[Z.me], roles = new Set(mine.map(id => card(id)?.c).filter(Boolean));
  Z.root.querySelectorAll('#pGrid [data-c]').forEach(b => { b.className = pickCls(card(+b.dataset.c), mine, roles, rd); });
  const T = Z.root.querySelector('#pTeam'); if (T) { const tmp = document.createElement('div'); tmp.innerHTML = pickHTML(G); const nT = tmp.querySelector('#pTeam'); if (nT) T.innerHTML = nT.innerHTML; const er = tmp.querySelector('#pTeam + .red'), old = T.nextElementSibling?.classList.contains('red') ? T.nextElementSibling : null; if (old) old.remove(); if (er) T.insertAdjacentElement('afterend', er); }
  const rb = Z.root.querySelector('#pReady'); if (rb) rb.disabled = !rd && (mine.length !== 3 || !!teamErr(G, Z.me, mine));
}
// Techniques des cartes (fiches de la base du site : LR, Transcendants, EX) : petit ✦ sur la carte, on touche pour les lire (Nicolas 30/11).
let TECH = null;
function techOf(c) { if (!TECH) { TECH = new Map(); for (const k of [...(Z.ctx.S.kb?.cards || []), ...(Z.ctx.S.kb?.ex_cards || [])]) if (k?.n && k.t?.length) TECH.set(k.n, k.t); } return TECH.get(c.n); }
function techModal(id) {
  const c = card(id), T = c && techOf(c); if (!T) return; document.getElementById('pkTech')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<div id="pkTech" class="pk-techm" role="dialog"><div class="in"><button class="x" aria-label="Fermer">✕</button><div class="hd"><div class="face">${faceHTML(c)}</div><div><b>${esc(c.n)}</b><div class="small mute">${esc(c.a)} · ${ROLE(c.c)} · ${c.hp} PV · ${c.atk} ATQ (${c.st ?? 5}★)</div></div></div>${T.map(t => `<div class="tech"><b>${esc(t[0])}</b><div class="small mute">${esc(t[1])}</div></div>`).join('')}</div></div>`);
  const M = document.getElementById('pkTech'); M.onclick = e => { if (e.target === M || e.target.closest('.x')) M.remove(); };
}
function pickHTML(G) {
  const me = meIdx(G), rd = !!G.ready[Z.me];
  const who = G.members.map(x => { const c = counts(G, x.uid, NP(G)); return `${esc(x.name)} (${c.S + c.T} LR, ${c.M} Myth) ${G.ready[x.uid] ? '✅' : '…'}`; }).join(' · ');
  const head = `<div class="card section" id="pPhase"><p><b>Choix de l’équipe</b> · <span class="pk-tm" data-dl="${G.dl}"></span></p><p class="small mute">${who}</p>`;
  if (me < 0) return head + '</div>';
  const mine = Z.my.pick || [], err = mine.length === 3 ? teamErr(G, Z.me, mine) : '', roles = new Set(mine.map(id => card(id)?.c).filter(Boolean));
  const L = best(owned(G, Z.me)), lim = Z.more ? L.length : 60;
  const tileP = c => `<button data-c="${c.id}" data-r="${c.r}" class="${pickCls(c, mine, roles, rd)}"><div class="face">${faceHTML(c)}</div><b class="pk-nm2">${esc(c.n)}</b><span>${ROLE(c.c)} · ${c.hp} PV · ${c.atk} ATQ</span>${techOf(c) ? `<i class="pk-tq" data-tech="${c.id}" title="Voir les techniques">✦</i>` : ''}</button>`;
  return head + `<div class="pk-pick" id="pTeam">${[0, 1, 2].map(i => { const c = card(mine[i]); return c ? tileP(c) : '<div class="pk-c empty" style="box-sizing:content-box;padding-bottom:30px"></div>'; }).join('')}</div>
    ${err ? `<p class="small red">${esc(err)}</p>` : ''}
    <div class="row section"><button class="btn primary" id="pReady" ${mine.length === 3 && !err ? '' : 'disabled'}>${rd ? '✅ Prêt (annuler)' : 'Prêt'}</button><button class="btn ghost" id="pBest" ${rd ? 'disabled' : ''}>Meilleure équipe</button><span class="small mute">1 carte par rôle, les cartes sans rôle sont neutres. Équipe secrète jusqu’au combat.</span></div></div>
    ${rd ? '' : `<div class="card section"><p class="small mute">${L.length} cartes différentes tirées, les plus fortes d’abord.</p><div class="pk-pick" id="pGrid">${L.slice(0, lim).map(tileP).join('')}</div>${L.length > lim ? '<button class="btn ghost section" id="pMore" style="width:100%">Afficher toutes mes cartes</button>' : ''}</div>`}`;
}
const nm = (G, i) => esc(G.members[i]?.name || '?');
function fightsHTML(G) {
  const me = meIdx(G), cur = G.matches.filter(m => m.round === G.round), mineM = cur.find(m => (m.a === me || m.b === me) && m.w == null);
  const row = m => `<div class="pk-row"><span><span class="small mute">${esc(m.label)}</span><br><b>${nm(G, m.a)}</b> contre <b>${nm(G, m.b)}</b></span>${m.w != null ? `<span class="chip">${nm(G, m.w)} gagne</span>` : (m.a === me || m.b === me) ? `<button class="btn primary" data-play="${m.id}">Jouer mon combat</button>` : `<button class="btn" data-watch="${m.id}">Regarder</button>`}</div>`;
  let extra = '';
  if (G.fmt.mode === 'equipes') { const w = [0, 0]; cur.forEach(m => { if (m.w != null) w[G.members[m.w].team]++; }); extra = `<p><b>${TEAM_NAMES[0]} ${w[0]} - ${w[1]} ${TEAM_NAMES[1]}</b></p>`; }
  if (G.groups) extra = G.groups.map((g, gi) => `<p class="small"><b>${G.groups.length > 1 ? 'Poule ' + (gi ? 'B' : 'A') : 'Poule'}</b> : ${poolStand(G, g).map(s => `${nm(G, s.i)} ${s.w} V`).join(' · ')}</p>`).join('');
  const past = G.matches.filter(m => m.round !== G.round);
  return `<div class="card section"><h2>Combats</h2>${extra}${cur.map(row).join('')}${mineM ? '<p class="small">Ton combat est prêt : clique sur « Jouer mon combat ».</p>' : ''}${past.length ? `<details><summary class="small">Tours précédents</summary>${past.map(row).join('')}</details>` : ''}</div>`;
}
function overHTML(G) {
  const r = G.result || {}, me = meIdx(G);
  const title = r.team != null ? `${TEAM_NAMES[r.team]} gagne ${r.score[r.team]}-${r.score[1 - r.team]}${r.why === 'hp' ? ' aux PV restants' : ''}` : `${nm(G, r.champ)} gagne${r.champ === me ? ' : bravo !' : ''}`;
  const pulls_ = G.members.map(x => { const c = counts(G, x.uid, NP(G)); return `<div class="pk-row"><span><b>${esc(x.name)}</b></span>${cntHTML(c)}</div>`; }).join('');
  return `<div class="card section"><h2>🏆 ${title}</h2>${G.matches.map(m => `<div class="pk-row"><span class="small">${esc(m.label)} : <b>${nm(G, m.a)}</b> contre <b>${nm(G, m.b)}</b></span><span class="chip">${m.w != null ? nm(G, m.w) + ' gagne' : '—'}</span></div>`).join('')}
    <h3 class="section">Tirages</h3>${pulls_}
    ${Z.host ? '<div class="row section"><button class="btn primary" id="pAgain">Rejouer dans le même salon</button><a class="btn ghost" href="#jeux/pack">Quitter le salon</a></div>' : '<p class="small mute">L’hôte peut relancer une partie dans le même salon.</p><div class="row section"><a class="btn ghost" href="#jeux/pack">Quitter le salon</a></div>'}</div>`;
}
function wire(G) {
  const R = Z.root, on = (s, f) => { const el = R.querySelector(s); if (el) el.onclick = f; };
  on('#pCopy', () => { navigator.clipboard?.writeText(location.origin + location.pathname + '#jeux/pack/' + G.code).then(() => Z.ctx.toast?.('Lien copié')); });
  const iq = R.querySelector('#pInvQ'); if (iq) { if (Z.invFocus) { iq.focus(); iq.setSelectionRange(iq.value.length, iq.value.length); } iq.onfocus = () => { Z.invFocus = true; }; iq.onblur = () => { Z.invFocus = false; }; iq.oninput = () => { Z.invQ = iq.value; clearTimeout(Z.iqT); Z.iqT = setTimeout(render, 160); }; }
  R.querySelectorAll('[data-inv]').forEach(b => b.onclick = () => { const S = Z.ctx.S, to = b.dataset.inv;
    if (!S.presCh) { Z.ctx.toast?.('Invitation impossible : connexion au site en cours.'); return; }
    S.presCh.send({ type: 'broadcast', event: 'colinv', payload: { to, code: G.code, game: 'pack', from: S.profile?.discord || 'Un membre', fmt: 'Pack Battle · ' + fmtTxt(G.fmt) + ' · ' + BUDGETS[NP(G)], at: Date.now() } });
    (Z.invSent || (Z.invSent = new Set())).add(to); Z.ctx.toast?.('Invitation envoyée à ' + ((S.members || []).find(x => x.id === to)?.discord || 'ce membre')); render(); });
  on('#pStart', () => act('start')); on('#pBot', () => act('bot')); on('#pAgain', () => act('again'));
  if (Z.autoIa && Z.host && G.stage === 'lobby') {   // partie express contre l'IA : ajoute l'IA puis lance
    if (G.members.length < G.fmt.size && !Z.autoBot) { Z.autoBot = 1; setTimeout(() => act('bot'), 400); }
    else if (G.members.length >= G.fmt.size && !Z.autoGo) { Z.autoGo = 1; setTimeout(() => act('start'), 600); }
  }
  R.querySelectorAll('[data-team]').forEach(b => b.onclick = () => act('team', { i: +b.dataset.team }));
  R.querySelectorAll('[data-kick]').forEach(b => b.onclick = () => act('kick', { i: +b.dataset.kick }));
  if (G.stage === 'pick') {
    const send = rdy => act('pick', { team: Z.my.pick, ready: rdy });
    // Sélection sans tout redessiner (Nicolas 30/11 : toutes les cartes clignotaient à chaque clic) : seules les classes changent.
    R.onclick = e => { const t = e.target.closest?.('[data-tech]'); if (t) { e.stopPropagation(); techModal(+t.dataset.tech); return; }
      const b = e.target.closest?.('#pGrid [data-c], #pTeam [data-c]'); if (!b || G.stage !== 'pick') return;
      if (G.ready[Z.me] || b.classList.contains('off') && !Z.my.pick.includes(+b.dataset.c)) return; const id = +b.dataset.c, P = Z.my.pick; Z.my.pick = P.includes(id) ? P.filter(x => x !== id) : [...P, id].slice(0, 3); saveMy(); pickRefresh(G); clearTimeout(Z.pT); Z.pT = setTimeout(() => send(false), 300); };
    on('#pReady', () => { clearTimeout(Z.pT); send(!G.ready[Z.me]); });
    on('#pBest', () => { Z.my.pick = autoTeam(G, Z.me); saveMy(); render(); send(false); });
    on('#pMore', () => { Z.more = true; render(); });
  }
  R.querySelectorAll('[data-play],[data-watch]').forEach(b => b.onclick = () => openFight(+(b.dataset.play ?? b.dataset.watch)));
}

/* ===================== Combats (même moteur que le Colisée) ===================== */
function onMove(p) {
  const G = Z.G; if (!G) return; const m = G.matches[p.mid]; if (!m || m.seed !== p.seed) return;
  const L = Z.moves[p.mid + ':' + p.seed] = Z.moves[p.mid + ':' + p.seed] || [];
  if (!L[p.k]) L[p.k] = { i: p.mv.i, a: p.mv.a, t: p.mv.t, s: p.s, _at: Date.now() };
  if (Z.host && !m.moves[p.k]) { m.moves[p.k] = { i: p.mv.i, a: p.mv.a, t: p.mv.t, s: p.s }; clearTimeout(Z.svT); Z.svT = setTimeout(() => { try { localStorage.setItem('mjp-' + G.code, JSON.stringify(G)); } catch (e) { /* rien */ } }, 600); }
  Z.duel?.feed();
}
function resendMoves() { const G = Z.G; (G.matches || []).forEach(m => { if (m.w == null) (m.moves || []).forEach((mv, k) => { if (mv) Z.net.send('mv', { mid: m.id, seed: m.seed, k, mv, s: mv.s }); }); }); }
function stopDuel() { try { Z.duel?.stop(); } catch (e) { /* rien */ } Z.duel = null; Z.view = ''; Z.keepEnd = false; }
async function openFight(mid) {
  // Un seul son à la fois sur iPhone : le contexte audio du Pack Battle est fermé avant le combat (deux contextes en même
  // temps provoquaient des « pops » et des crépitements, Nicolas 30/11).
  try { Z.ac?.close(); } catch (e) { /* rien */ } if (Z) Z.ac = null;
  const G = Z.G, m = G.matches[mid]; if (!m) return; stopDuel();
  const me = meIdx(G), side = me === m.a ? 0 : me === m.b ? 1 : null;
  Z.view = 'fight:' + mid; Z.keepEnd = false;
  $('#pBody').innerHTML = `<div class="card section"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px"><b>${esc(m.label)} : ${nm(G, m.a)} contre ${nm(G, m.b)}</b><span class="small" id="pMoveT"></span><button class="btn ghost" id="pBack" style="min-height:34px">${side == null ? '← Retour aux combats' : '← Salon'}</button></div></div><div class="cs-wrap" style="grid-template-columns:1fr"><div class="cs-stage" id="pHostF"></div></div><p class="small mute section">${side == null ? `Mode spectateur : ${TIME.spec} s de différé.` : `${TIME.move} s par coup, sinon un coup est joué automatiquement.`}</p>`;
  $('#pBack').onclick = () => { stopDuel(); render(); };
  let W; try { W = await Z.ctx.loadBattleFrame($('#pHostF')); } catch (e) { $('#pHostF').innerHTML = '<p class="red">Impossible de charger le moteur de combat.</p>'; return; }
  if (!Z || Z.view !== 'fight:' + mid) return;
  Z.duel = duelDriver(W, m, side);
}
function duelDriver(W, m0, side) {
  const G = Z.G, spec = side == null, me = spec ? 0 : side, key = m0.id + ':' + m0.seed;
  const team = s => (G.teams[G.members[s === 0 ? m0.a : m0.b].uid] || []).map(id => unit(card(id)));
  const A = team(me), B = team(1 - me), names = [G.members[m0.a].name, G.members[m0.b].name], E = W.BFDuel.engine;
  W.__arSeed = m0.seed | 0; W.__arIdx = 0;
  if (!W.__arWrapped) {
    const rngW = salt => { let s = (W.__arSeed ^ Math.imul(W.__arIdx + 1, 2654435761) ^ salt) | 0; return () => { s = s + 0x6D2B79F5 | 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; };
    const wrap = (fn, salt) => function () { const R = W.Math.random; W.Math.random = rngW(salt); try { return fn.apply(this, arguments); } finally { W.Math.random = R; } };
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
  const bot = !spec && !!G.members[me === 0 ? m0.b : m0.a]?.bot;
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
        setTimeout(() => act('res', { mid: m0.id, w: wl, hp: me === 0 ? [hpMe, hpOp] : [hpOp, hpMe] }), 1500);
      }
      setTimeout(() => { if (Z && Z.view === 'fight:' + m0.id) { Z.keepEnd = false; const b = $('#pBack'); if (b) b.textContent = '← Retour au salon'; } }, 6000);
    } else if (!spec && D.winner == null && D.s === 0 && H.length - 1 === info.idx && D0.tk !== H.length) { D0.tk = H.length; D0.dl = Date.now() + TIME.move * 1000; }
  };
  const ai = spec ? [true, true] : [false, true];
  const nmL = spec ? names : [names[me], names[1 - me]];
  const pick = D => { if (bot) { const L = moves(); if (L[applied]) return Promise.resolve({ i: L[applied].i, a: L[applied].a, t: L[applied].t }); return new Promise(ok => setTimeout(() => { if (stopped) return; let x = null; try { x = E.policyStep(D); } catch (e) { /* rien */ } ok(x ? x.mv : null); }, 700)); } return new Promise(ok => { waiter = ok; flush(); }); };
  W.BFDuel.mount(null, { frame: true, A, B, names: spec ? nmL : ['Toi', nmL[1]], ai, aiPick: pick, remote: true, onBad: () => Z.ctx.toast?.('Coup impossible selon le moteur.'), onChange });
  const starterL = m0.starter ^ me;
  const past = moves().filter(Boolean), keep = spec ? Math.max(0, past.length - 1) : past.length;
  if (keep) {
    let D = E.start(A, B, starterL);
    for (let k = 0; k < keep; k++) { W.__arIdx = k; try { D = E.step(D, past[k]); } catch (e) { break; } }
    applied = keep; W.__arIdx = applied; lastLen = 1; W.BFDuel.jump(D);
  } else {
    const intro = W.yuroMatchIntro ? W.yuroMatchIntro({ names: nmL, teams: [A, B], kanji: '月', eyebrow: 'Pack Battle · ' + m0.label, meLabel: spec ? 'JOUEUR 1' : 'TOI' }) : Promise.resolve();
    intro.then(() => { if (!stopped) { lastLen = 1; W.BFDuel.start(starterL); } });
  }
  return { key, feed: flush, D0, W, me, spec, stop: () => { stopped = true; try { W.BFDuel.stop(); } catch (e) { /* rien */ } } };
}
function fightTick() {
  const d = Z?.duel; if (!d || d.spec) return; const W = d.W, el = $('#pMoveT');
  let D; try { D = W.BFDuel.info().D; } catch (e) { return; } if (!D) return;
  const mine = D.winner == null && D.s === 0;
  if (el) el.innerHTML = D.winner != null ? '' : mine && d.D0.dl ? `À toi : <b class="pk-tm ${d.D0.dl - Date.now() < 10000 ? 'hot' : ''}">${Math.max(0, Math.ceil((d.D0.dl - Date.now()) / 1000))} s</b>` : 'Au tour de ton adversaire…';
  if (mine && d.D0.dl && Date.now() > d.D0.dl && !W.infinityPlayback.animating) {
    d.D0.dl = 0; const pb = W.BFDuel.engine.persp(D.b, 0), n0 = W.BFDuel.info().hist.length;
    for (let i = 0; i < pb.players.length && W.BFDuel.info().hist.length === n0; i++) {
      if (!W.BFDuel.engine.ready(pb.players[i])) continue; W.infinityPlayback.active = i;
      for (const a of ['attack', 'skill']) { try { W.performInfinityAction(a); } catch (e) { /* rien */ } if (W.BFDuel.info().hist.length !== n0) break; }
    }
  }
}

/* ===================== Joueurs IA (tests, admins) ===================== */
function botsTick(G) {
  const bots = G.members.filter(x => x.bot); if (!bots.length) return;
  if (G.stage === 'pick') for (const b of bots) { if (G.ready[b.uid] || Date.now() < G.dl - (TIME.pick - 4) * 1000) continue; const t = autoTeam(G, b.uid); if (t.length === 3) return hAct(b.uid, 'pick', { team: t, ready: true }); }
  if (G.stage === 'fights') for (const m of G.matches) { if (m.round !== G.round || m.w != null || m.sim || !G.members[m.a].bot || !G.members[m.b].bot) continue; m.sim = 1; simBots(G, m); }
}
let SIMW = null;
function simBots(G, m) {
  const team = i => (G.teams[G.members[i].uid] || []).map(id => unit(card(id)));
  try {
    if (!SIMW) { const url = new URL('engine3.js?v=' + (Z.ctx.APP_V || ''), location.href).href, base = new URL('./', location.href).href; SIMW = new Worker(URL.createObjectURL(new Blob([`self.__bfBase=${JSON.stringify(base)};importScripts(${JSON.stringify(url)});const E=self.BFDuel.engine;onmessage=({data})=>{let D=E.start(data.A,data.B,data.s);for(let g=0;g<400&&D.winner==null;g++){const x=E.policyStep(D);if(!x)break;D=x.D;}const hp=t=>t.reduce((a,u)=>a+Math.max(0,u.hp),0);postMessage({id:data.id,w:D.winner==null?-1:D.winner==='draw'?-1:D.winner,hp:[hp(D.b.players),hp(D.b.enemies)]});};`], { type: 'text/javascript' }))); }
  } catch (e) { SIMW = null; }
  const done = r => { if (!Z?.G || Z.G !== G || m.w != null) return; m.sim = 0; if (r.w === -1) { m.seed = 1 + Math.floor(Math.random() * 2147483000); m.moves = []; log(G, `${m.label} : égalité entre les IA, combat rejoué.`); commit(); return; } m.w = r.w === 0 ? m.a : m.b; m.hp = r.hp; log(G, `${m.label} : ${G.members[m.w].name} bat ${G.members[m.w === m.a ? m.b : m.a].name} (combat simulé entre IA).`); roundDone(G); commit(); };
  if (!SIMW) { setTimeout(() => done({ w: Math.random() < .5 ? 0 : 1, hp: [0, 0] }), 3000); return; }
  const id = m.id + ':' + m.seed;
  const on = ({ data }) => { if (data.id !== id) return; SIMW.removeEventListener('message', on); setTimeout(() => done(data), 4000); };
  SIMW.addEventListener('message', on); SIMW.postMessage({ id, A: team(m.a), B: team(m.b), s: m.starter });
}
