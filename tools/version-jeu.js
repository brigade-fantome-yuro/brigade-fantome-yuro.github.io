// ---- Version du jeu (05/12, ajouté à la fin du relevé) : toutes les 10 min, liste des scripts et styles de la page du jeu.
// Si elle change : ligne « MAJ DU JEU » dans le journal de la veille (le bilan horaire prévient Nicolas), localStorage.__yuroMaj,
// et content « yuro_version » sur Supabase (le site compare avec sa propre version, tools/maj-jeu).
(function () {
  const SB_URL = 'https://dqpcodckfujvfbmmytja.supabase.co', SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxcGNvZGNrZnVqdmZibW15dGphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzODE3MjYsImV4cCI6MjExMDk1NzcyNn0.-kABdj0FyreB0utfe2GRTByBX8m-06P5F3qs2kj-c3c', VER_MS = 600000;
  const R = window.__bfRv = window.__bfRv || { log: [] }, log = m => { try { R.log.push(new Date().toTimeString().slice(0, 8) + ' ' + m); if (R.log.length > 60) R.log.shift(); } catch (e) {} };
  async function verCheck() {
    try {
      const h = await (await fetch('/', { cache: 'no-store', credentials: 'same-origin' })).text();
      const js = [...h.matchAll(/src="\/?((?:scripts|i18n)\.[0-9a-f]+\.js)/g)].map(m => m[1]), css = [...h.matchAll(/href="\/?(styles\.[0-9a-f]+\.css)/g)].map(m => m[1]);
      if (js.length < 5) return;
      const key = js.concat(css).join(' '), prev = localStorage.__yuroVer || '';
      if (prev && prev !== key) {
        const line = new Date().toTimeString().slice(0, 8) + ' MAJ DU JEU détectée (' + js.length + ' scripts, ' + css.length + ' styles)';
        try { let L = JSON.parse(localStorage.__wdLog || '[]'); if (!Array.isArray(L)) L = []; L.push(line); localStorage.__wdLog = JSON.stringify(L.slice(-400)); } catch (e) {}
        localStorage.__yuroMaj = JSON.stringify({ at: Date.now(), js, css }); log('MAJ du jeu détectée');
      }
      localStorage.__yuroVer = key;
      if (localStorage.__bfPub && localStorage.__yuroVerPub !== key) {
        const r = await fetch(SB_URL + '/rest/v1/rpc/publish_content', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ token: localStorage.__bfPub, k: 'yuro_version', d: { at: new Date().toISOString(), js, css } }) });
        if (r.ok) localStorage.__yuroVerPub = key; else log('version : publication refusée ' + r.status);
      }
    } catch (e) { log('ERR version ' + e.message); }
  }
  window.__bfRvVer = verCheck;
  clearInterval(window.__bfRvVInt); window.__bfRvVInt = setInterval(verCheck, VER_MS); setTimeout(verCheck, 30000);
})();
