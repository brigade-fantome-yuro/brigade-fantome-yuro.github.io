// Relevé du marché YURO → Supabase (tables tx et sales) + alertes push (Edge Function market-alert).
// Tourne dans l'onglet du jeu (yurocollection.fr), connecté au compte de Nicolas.
// Chargement : localStorage.__bfReleveScript = <ce fichier> ; (0,eval)(localStorage.__bfReleveScript)
// Le jeton « publisher » n'est jamais écrit dans ce fichier : Nicolas le colle lui-même dans le petit
// panneau « Relevé Brigade » (il est gardé dans localStorage.__bfPub, jamais affiché).
// Coût pour le jeu : 1 appel /api/market?sales=0 par minute (annonces + fil), et la liste des ventes
// (sales=1) toutes les 5 minutes seulement, comme le jeu lui-même.
(function () {
  const SB_URL = 'https://dqpcodckfujvfbmmytja.supabase.co';
  const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxcGNvZGNrZnVqdmZibW15dGphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzODE3MjYsImV4cCI6MjExMDk1NzcyNn0.-kABdj0FyreB0utfe2GRTByBX8m-06P5F3qs2kj-c3c';
  const LIST_MS = 60000, SALES_MS = 300000;
  try { clearInterval(window.__bfRvInt); } catch (e) {}
  const R = window.__bfRv = window.__bfRv || { log: [], sent: 0, alerts: 0, err: 0, lastOk: 0 };
  const log = (m) => { R.log.push(new Date().toTimeString().slice(0, 8) + ' ' + m); if (R.log.length > 60) R.log.shift(); };
  const ls = (k, d) => { try { return JSON.parse(localStorage[k] || d); } catch (e) { return JSON.parse(d); } };
  const save = (k, v) => { try { localStorage[k] = JSON.stringify(v); } catch (e) {} };
  // Vendeurs connus par annonce, acheteurs vus dans le fil, annonces déjà signalées.
  const sellers = ls('__bfRvSellers', '{}'), buys = ls('__bfRvBuys', '[]'), alerted = new Set(ls('__bfRvAlerted', '[]'));
  let lastSalesAt = 0, lastPushed = localStorage.__bfRvLast || '';

  // Petit panneau pour que Nicolas colle le jeton lui-même (champ masqué, jamais relu à l'écran).
  function panel() {
    if (localStorage.__bfPub || document.getElementById('__bfRvPanel')) return;
    const d = document.createElement('div');
    d.id = '__bfRvPanel';
    d.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;background:#1b1b22;color:#fff;padding:12px;border:2px solid #ff414e;border-radius:10px;font:13px sans-serif;width:260px';
    d.innerHTML = '<b>Relevé Brigade</b><br>Colle le jeton « publisher » (table secrets de Supabase) :<br><input id="__bfRvTok" type="password" style="width:100%;margin:6px 0"><button id="__bfRvOk">Enregistrer</button>';
    document.body.appendChild(d);
    d.querySelector('#__bfRvOk').onclick = () => { const v = d.querySelector('#__bfRvTok').value.trim(); if (v) { localStorage.__bfPub = v; d.remove(); log('jeton enregistré'); tick(true); } };
  }
  const MARCHE_OK = (c) => !!c && (c.rarity === 'Secret' || c.rarity === 'Transcendant' || (c.rarity === 'Mythique' && /^(vegeta|saitama|sukuna|sousuke aizen|ichigo kurosaki|enrico pucci)$/i.test((c.name || '').trim())));
  const card = (ck) => { try { return marketByKey(ck) || null; } catch (e) { return null; } };
  const ckOf = (c) => { try { const m = cards.find((x) => x.anilistCharacterId && x.anilistCharacterId === c.anilistCharacterId && (!c.series || x.series === c.series)); return m ? marketCardKey(m) : null; } catch (e) { return null; } };
  async function rpc(fn, body) {
    const r = await fetch(SB_URL + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw Error(fn + ' ' + r.status);
    return r.json();
  }
  async function alertsFor(listings) {
    const fresh = listings.filter((l) => l.kind === 'sale' && !alerted.has(l.id)).map((l) => ({ id: l.id, card: l.card && l.card.name, price: l.price, created_at: l.created_at }));
    if (!fresh.length) return;
    for (const l of fresh) alerted.add(l.id);
    save('__bfRvAlerted', [...alerted].slice(-3000));
    const r = await fetch(SB_URL + '/functions/v1/market-alert', { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ token: localStorage.__bfPub, listings: fresh.slice(0, 200) }) });
    const j = await r.json().catch(() => ({}));
    if (j && j.sent) { R.alerts += j.sent; log('alertes envoyées : ' + j.sent); }
  }
  async function tick(force) {
    if (!localStorage.__bfPub) { panel(); return; }
    if (window.__bfRvBusy) return; window.__bfRvBusy = true;
    try {
      const wantSales = force || Date.now() - lastSalesAt > SALES_MS;
      const r = await fetch('/api/market?sales=' + (wantSales ? 1 : 0), { credentials: 'same-origin', cache: 'no-store' });
      if (!r.ok) throw Error('market ' + r.status);
      const d = await r.json();
      for (const l of d.listings || []) if (l.seller_name) sellers[l.id] = l.seller_name;
      for (const e of d.events || []) if (e.kind === 'bought' && !buys.some((b) => b.id === e.id)) buys.push({ id: e.id, ck: ckOf(e.card || {}), price: e.price, t: Date.parse(e.created_at), buyer: e.actor_name || '', seller: sellers[e.listing_id] || '' });
      while (buys.length > 400) buys.shift();
      const ks = Object.keys(sellers); if (ks.length > 4000) for (const k of ks.slice(0, ks.length - 4000)) delete sellers[k];
      save('__bfRvSellers', sellers); save('__bfRvBuys', buys);
      await alertsFor(d.listings || []);
      if (wantSales && Array.isArray(d.sales)) {
        lastSalesAt = Date.now();
        const news = d.sales.filter((s) => s.created_at > lastPushed);
        if (news.length) {
          const tx = [], sales = []; let wait = false;
          for (const s of news) {
            const c = card(s.card_key), t = Date.parse(s.created_at), id = s.card_key + '|' + s.price + '|' + s.created_at;
            if (!c || !c.rarity) { R.skip = (R.skip || 0) + 1; let ready = false; try { ready = cards.length > 500 && !!marketByKey(news[0].card_key); } catch (e) {} if (ready) continue; wait = true; break; } // 05/12 : carte non reconnue (catalogue du jeu pas encore chargé, ex. page rechargée) → on n'envoie rien ce tour-ci (nouvel essai 5 min plus tard) plutôt qu'une fausse « LR »
            const b = buys.find((x) => x.ck === s.card_key && Number(x.price) === Number(s.price) && Math.abs(x.t - t) < 90000);
            const name = c ? c.name : s.card_key.split(':').slice(2).join(':');
            sales.push({ id, card: name, price: s.price, t });
            if (!MARCHE_OK(c)) continue; // Nicolas 05/12 : transactions = LR + UR Vegeta, Saitama, Pucci, Aizen, Ichigo, Sukuna seulement
            tx.push({ id, ck: s.card_key, card: name, rarity: c ? c.rarity : '', img: c ? c.image : '', price: s.price, t, buyer: b ? b.buyer : '', seller: b ? b.seller : '', prestige: false });
          }
          if (wait) { log('ventes en attente : catalogue du jeu pas prêt'); } else {
          for (let i = 0; i < tx.length; i += 200) await rpc('publish_tx', { token: localStorage.__bfPub, rows: tx.slice(i, i + 200) });
          for (let i = 0; i < sales.length; i += 200) await rpc('publish_sales', { token: localStorage.__bfPub, rows: sales.slice(i, i + 200) });
          lastPushed = news.reduce((m, s) => (s.created_at > m ? s.created_at : m), lastPushed);
          localStorage.__bfRvLast = lastPushed; R.sent += tx.length; log('ventes envoyées : ' + tx.length); }
        }
      }
      R.lastOk = Date.now();
    } catch (e) { R.err++; log('ERR ' + e.message); if (/refuse|401|403/.test(e.message)) { log('jeton refusé : à recoller'); delete localStorage.__bfPub; panel(); } }
    finally { window.__bfRvBusy = false; }
  }
  // Guide des prix du site (content.card_prices) et prix les plus bas en vente (content.market_watch), toutes les 15 min.
  // p : médiane des ventes des 14 derniers jours (historique gardé ici, il se remplit au fil des jours) ; l : annonce la moins chère.
  const PRICES_MS = 900000;
  function histAdd(sales) {
    const H = ls('__bfRvHist', '[]'), seen = new Set(H.map((h) => h[0] + '|' + h[1] + '|' + h[2]));
    for (const s of sales || []) { const t = Date.parse(s.created_at), k = s.card_key + '|' + s.price + '|' + t; if (!seen.has(k)) { H.push([s.card_key, s.price, t]); seen.add(k); } }
    const lim = Date.now() - 14 * 864e5; const K = H.filter((h) => h[2] >= lim); save('__bfRvHist', K); return K;
  }
  async function publishPrices(d) {
    const H = histAdd(d.sales), by = {};
    for (const [ck, price] of H) { const c = card(ck); if (!c) continue; const k = c.name + '|' + (c.series || ''); (by[k] = by[k] || []).push(Number(price)); }
    const p = {}; for (const k in by) { const v = by[k].sort((x, y) => x - y), m = v.length >> 1; p[k] = [v.length % 2 ? v[m] : Math.round((v[m - 1] + v[m]) / 2), v.length]; }
    const l = {}, watch = {};
    for (const x of d.listings || []) { if (x.kind !== 'sale' || !x.card) continue; const k = x.card.name + '|' + (x.card.series || ''), pr = Number(x.price); if (!(pr > 0)) continue; if (l[k] == null || pr < l[k]) l[k] = pr; const w = watch[x.card.name] || (watch[x.card.name] = { min: pr, n: 0 }); w.n++; if (pr < w.min) w.min = pr; }
    await rpc('publish_content', { token: localStorage.__bfPub, k: 'card_prices', d: { p, l, at: Date.now() } });
    await rpc('publish_content', { token: localStorage.__bfPub, k: 'market_watch', d: { at: new Date().toISOString(), cards: watch } });
    localStorage.__bfRvPricesAt = String(Date.now()); log('guide des prix publié : ' + Object.keys(p).length + ' cartes vendues, ' + Object.keys(l).length + ' en vente');
  }
  window.__bfRvPrices = async () => { const r = await fetch('/api/market?sales=1', { credentials: 'same-origin', cache: 'no-store' }); await publishPrices(await r.json()); };
  setTimeout(() => { if (localStorage.__bfPub && Date.now() - (+localStorage.__bfRvPricesAt || 0) > PRICES_MS) window.__bfRvPrices().catch((e) => log('ERR prix ' + e.message)); }, 20000);
  clearInterval(window.__bfRvPInt); window.__bfRvPInt = setInterval(() => { if (localStorage.__bfPub && Date.now() - (+localStorage.__bfRvPricesAt || 0) > PRICES_MS) window.__bfRvPrices().catch((e) => log('ERR prix ' + e.message)); }, 60000);
  window.__bfRvTick = tick;
  window.__bfRvInt = setInterval(() => tick(false), LIST_MS);
  log('relevé lancé'); tick(true);
})();
