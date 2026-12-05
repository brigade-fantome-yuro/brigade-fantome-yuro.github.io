// Analyse des coups du simulateur ranked = LE STRATÈGE (rk-brain.js, moteur et techniques du jeu 3.0, ranked tour par tour).
// Pour chaque coup possible (carte, action, cible), la suite du match est simulée avec les mêmes tirages pour tous les coups,
// exactement comme le Stratège le fait avant de jouer ; les meilleurs coups (et le tien) sont ensuite rejoués beaucoup plus.
// Aucune IA simple : la note d'un coup vient uniquement de l'évaluation du Stratège.
importScripts('engine3.js?v=367m', 'rk-brain.js?v=364q');
(() => {
const EN = self.BFDuel.engine;
const flipS = S => ({ b: EN.persp(S.b, 1), s: 1 - S.s, last: 1 - (S.last ?? 0), winner: S.winner == null ? null : S.winner === 'draw' ? 'draw' : 1 - S.winner, pk: null, ex: S.ex, first: S.first == null ? null : 1 - S.first, tb: S.tb, next: S.next });
const nAlive = t => t.filter(u => u.hp > 0).length;
function play(F, m, k, w) {
  Math.random = seeded(1000003 * (k + 1));
  let nd; try { nd = D.step(F, m); } catch (e) { Math.random = RND; return null; }
  const me0 = F.b.players, fo0 = F.b.enemies, me1 = nd.b.players, fo1 = nd.b.enemies;
  const dealt = fo0.reduce((a, e, j) => a + Math.max(0, e.hp - (fo1[j]?.hp ?? e.hp)), 0);
  const kills = fo0.filter((e, j) => e.hp > 0 && fo1[j] && fo1[j].hp <= 0).length;
  const healed = me0.reduce((a, p, j) => a + Math.max(0, (me1[j]?.hp ?? p.hp) - p.hp), 0);
  const frozen = fo1.filter((e, j) => e.frozen > 0 && !(fo0[j]?.frozen > 0)).length;
  const end = nd.winner != null ? nd : rollout(nd, w);
  Math.random = RND;
  return { win: end.winner === 0, alive: nAlive(end.b.players), turns: end.b.turn || 0, dealt, kills, healed, frozen };
}
const FL = ['alive', 'turns', 'dealt', 'kills', 'healed', 'frozen'];
function scoreM(F, m, k0, n, w) { const s = { m, n: 0, w: 0 }; FL.forEach(f => s[f] = 0); for (let k = k0; k < k0 + n; k++) { const r = play(F, m, k, w); if (!r) return null; s.n++; if (r.win) s.w++; for (const f of FL) s[f] += r[f]; } return s; }
const merge = (a, b) => { for (const f of ['n', 'w', ...FL]) a[f] += b[f]; return a; };
const fin = s => { const o = { m: s.m, p: s.w / s.n, n: s.n }; FL.forEach(f => o[f] = s[f] / s.n); return o; };
const same = (x, y) => x && y && x.i === y.i && x.a === y.a && x.t === y.t;
onmessage = ({ data }) => {
  const { id, from, chosen } = data; const n = Math.max(8, data.n | 0 || 24);
  try {
    const side = from.s || 0, F = side ? flipS(from) : EN.hide(from);
    const w = fitStyles([], null);
    const all = D.options(F).map(m => scoreM(F, m, 0, n, w)).filter(Boolean);
    all.sort((a, b) => b.w - a.w || b.alive - a.alive);
    const refine = all.slice(0, 4); const mine = all.find(s => same(s.m, chosen)); if (mine && !refine.includes(mine)) refine.push(mine);
    for (const s of refine) { const extra = scoreM(F, s.m, n, n * 5, w); if (extra) merge(s, extra); }
    postMessage({ id, res: all.map(fin).sort((a, b) => b.p - a.p || b.alive - a.alive) });
  } catch (e) { postMessage({ id, res: [], err: String(e && e.message || e) }); }
};
})();
