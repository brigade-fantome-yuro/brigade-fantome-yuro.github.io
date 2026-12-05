// À exécuter dans l'onglet du jeu (yurocollection.fr) : télécharge UN fichier texte avec tous les scripts du jeu en ligne
// et la liste des styles (yuro-jeu-AAAAMMJJ-HHMM.txt, dans Téléchargements). Ensuite : python3 tools/maj-jeu/maj-jeu.py <ce fichier>
// (Téléchargement à faire avec l'accord de Nicolas, comme toute action de téléchargement.)
(async () => {
  const h = await (await fetch('/', { cache: 'no-store', credentials: 'same-origin' })).text();
  const js = [...h.matchAll(/src="\/?((?:scripts|i18n)\.[0-9a-f]+\.js)/g)].map(m => m[1]), css = [...h.matchAll(/href="\/?(styles\.[0-9a-f]+\.css)/g)].map(m => m[1]);
  if (js.length < 5) throw Error('Liste des scripts introuvable sur la page du jeu.');
  const parts = [];
  for (const f of js) parts.push('/*@@FILE ' + f + ' @@*/\n' + await (await fetch('/' + f, { cache: 'no-store' })).text());
  parts.push('/*@@FILE MANIFEST.json @@*/\n' + JSON.stringify({ js, css, at: new Date().toISOString() }));
  const d = new Date(), p = n => String(n).padStart(2, '0'), name = `yuro-jeu-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.txt`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([parts.join('\n')], { type: 'text/plain' })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  window.__yuroReleve = name + ' : ' + js.length + ' scripts, ' + css.length + ' styles';
})().catch(e => { window.__yuroReleve = 'ERREUR ' + e.message; });
