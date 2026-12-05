// Contrôles du moteur après une mise à jour : ancienne version (dossier A) contre nouvelle (dossier B).
// Usage : node test-moteur.js <dossier ancien> <dossier nouveau>  → JSON (Abysse, duels ranked, erreurs).
const { execFileSync } = require('child_process');
const run = (site, what) => JSON.parse(execFileSync(process.execPath, [__filename, '--one', site, what], { timeout: 170000, maxBuffer: 1 << 24 }).toString().trim().split('\n').pop());
if (process.argv[2] === '--one') {
  const site = process.argv[3], what = process.argv[4], vm = require('vm'), fs = require('fs'), path = require('path');
  const G = require('./load-game.js')(site);
  const out = { erreurs: 0 };
  if (what === 'abysse') {
    let src = fs.readFileSync(path.join(site, 'abyss-worker.js'), 'utf8').replace(/importScripts\('engine3\.js[^']*'\);/, '') + '\n;globalThis.__fight=fight;';
    vm.runInThisContext(src); const N = 40; let w = 0;
    for (let s = 1; s <= N; s++) { try { const f = globalThis.__fight([{ id: 3240, stars: 5 }, { id: 408, stars: 5 }, { id: 385, stars: 5 }], s, true, null); if (f && f.won) w++; } catch (e) { out.erreurs++; } }
    out.abysse = w + '/' + N;
  } else {
    const E = G.BFDuel.engine, T = [[[1070, 3248, 3247], [308, 340, 128]], [[953, 3248, 499], [961, 1083, 451]], [[68, 222, 340], [3240, 408, 385]]];
    let w0 = 0, n = 0, coups = 0;
    for (const [a, b] of T) for (let s = 0; s < 20; s++) {
      try { let D = E.start(a.map(id => ({ id, stars: 5 })), b.map(id => ({ id, stars: 5 })), s % 2); let k = 0; while (D.winner == null && k++ < 300) { const p = E.policyStep(D); if (!p) break; D = E.step(D, p.mv); coups++; } n++; if (D.winner === 0) w0++; } catch (e) { out.erreurs++; }
    }
    out.duels = n; out.victoiresEquipe1 = w0; out.coupsMoyens = n ? Math.round(coups / n) : 0;
  }
  console.log(JSON.stringify(out)); process.exit(0);
} else {
  const A = process.argv[2], B = process.argv[3], r = {};
  for (const w of ['abysse', 'duels']) { try { r[w] = { ancien: run(A, w), nouveau: run(B, w) }; } catch (e) { r[w] = { erreur: String(e.message).slice(0, 200) }; } }
  console.log(JSON.stringify(r));
}
