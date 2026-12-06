// Force ranked d'une équipe : matchs ranked TOUR PAR TOUR (jeu du 02/12 après-midi) joués par LE STRATÈGE des deux côtés.
// Aucune IA simple : chaque coup des deux camps est choisi par le Stratège (rk-brain.js, suites du match simulées).
importScripts('engine3.js?v=367s', 'rk-brain.js?v=364q');
(() => {
  const EN = self.BFDuel.engine, MS = 25;
  const mk = u => ({ name: u.name, image: u.image || '', rarity: u.rarity || 'Secret', hp: u.hp, atk: u.atk, stars: u.stars, mods: u.mods });
  const flipS = S => ({ b: EN.persp(S.b, 1), s: 1 - S.s, next: S.next, winner: null, tb: 1, ex: S.ex, first: S.first == null ? null : 1 - S.first });
  const W0 = fitStyles([], null);
  function stGame(A, B, starter, seed) {
    Math.random = seeded(seed);
    try {
      let S = EN.tbStart(A.map(mk), B.map(mk), starter);
      for (let g = 0; g < 300 && S.winner == null; g++) {
        const F = S.s === 0 ? { b: structuredClone(S.b), s: 0, next: S.next, winner: null, tb: 1, ex: S.ex, first: S.first } : flipS(S);
        const r = decide(F, W0, MS); if (!r.best) return 'err';
        S = EN.tbStep(S, { i: r.best.i, a: r.best.a, t: r.best.t });
      }
      return S.winner == null ? 'draw' : S.winner;
    } catch (e) { return 'err'; } finally { Math.random = RND; }
  }
  function rate(A, B, n) { let w = 0, t = 0; for (let s = 0; s < n; s++) for (const st of [0, 1]) { const r = stGame(A, B, st, 1 + s * 7919 + st * 31337); if (r === 'err') continue; t++; if (r === 0) w++; else if (r === 'draw') w += .5; } return t ? w / t : 0; }
  onmessage = ({ data }) => {
    const { id, kind } = data;
    try {
      if (kind === 'ranked') { const res = data.opps.map((o, k) => { const w = rate(data.A, o.B, data.n || 2); postMessage({ id, prog: (k + 1) / data.opps.length }); return { name: o.name, w }; }); postMessage({ id, r: { avg: res.reduce((a, x) => a + x.w, 0) / Math.max(1, res.length), res } }); return; }
      if (kind === 'rankedMany') { const out = data.teams.map(A => { const res = data.opps.map(o => rate(A, o.B, data.n || 1)); return res.reduce((a, x) => a + x, 0) / Math.max(1, res.length); }); postMessage({ id, r: out }); return; }
    } catch (e) { postMessage({ id, err: String(e && e.message || e) }); }
  };
})();
