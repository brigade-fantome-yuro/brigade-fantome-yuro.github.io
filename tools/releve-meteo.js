// Relevé de la météo YURO → Edge Function market-alert (consigne Nicolas 06/12 16:39).
// Tourne dans l'onglet du jeu (compte de Nicolas), relancé par l'onglet VEILLE comme le relevé du marché.
// Chaque minute : lit la liste des météos que le jeu connaît (globalThis.yuroWeathers : gratuites + offertes,
// avec le pseudo de l'acheteur) et l'envoie à market-alert. Le serveur garde la liste des météos offertes
// pour la page « Météo du jeu » et envoie une notification à tous les appareils abonnés au début de chaque météo.
// Aucun appel en plus au serveur du jeu : on lit seulement ce que la page a déjà.
// Le jeton « publisher » est celui que Nicolas a collé dans le panneau du relevé (localStorage.__bfPub), jamais affiché.
(function () {
  const SB_URL = 'https://dqpcodckfujvfbmmytja.supabase.co';
  const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxcGNvZGNrZnVqdmZibW15dGphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzODE3MjYsImV4cCI6MjExMDk1NzcyNn0.-kABdj0FyreB0utfe2GRTByBX8m-06P5F3qs2kj-c3c';
  try { clearInterval(window.__bfWxInt); } catch (e) {}
  const R = window.__bfWx = { sent: 0, err: 0, last: 0, sig: '' };
  async function tick() {
    try {
      if (!localStorage.__bfPub) return;
      const L = (globalThis.yuroWeathers || []).map((w) => ({ id: w.id, k: w.k, s: w.s, e: w.e, by: w.by || '', free: !!w.free }));
      const now = Date.now();
      // On envoie quand la liste change, quand une météo est en cours (le serveur ne notifie qu'une fois), et au moins toutes les 10 min.
      const sig = JSON.stringify(L.map((w) => [w.k, w.s, w.free]));
      const active = L.some((w) => w.s <= now && now < w.e);
      if (sig === R.sig && !active && now - R.last < 600000) return;
      const r = await fetch(SB_URL + '/functions/v1/market-alert', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ token: localStorage.__bfPub, weather: L }) });
      const j = await r.json().catch(() => null);
      if (j && j.ok) { R.sig = sig; R.last = now; R.sent += j.sent || 0; } else R.err++;
    } catch (e) { R.err++; }
  }
  window.__bfWxInt = setInterval(tick, 60000);
  tick();
})();
