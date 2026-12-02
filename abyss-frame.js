/* Simulateur d'Abysse de la Brigade Fantôme : le vrai combat d'Abysse du jeu YURO 3.0 (écran, techniques, aide, cinématiques),
   joué dans le cadre de combat (battle-frame3.html). On garde chaque état du combat pour les flèches ‹ › et l'analyse du coach. */
(function () {
  var H = [], I = 0, O = null, lock = false;
  function cur() { return state.story && state.story.battle; }
  function snap() { var b = cur(); return b ? structuredClone(b) : null; }
  function changed() { if (O && O.onChange) { try { O.onChange(api.info()); } catch (e) { } } }
  function record(before, mv) {
    if (lock || !before || !cur()) return;
    H = H.slice(0, I + 1); H.push({ b: snap(), from: before, mv: mv }); I = H.length - 1; changed();
  }
  // Coups du joueur : on enregistre l'état avant et après (le moteur du jeu applique le coup tout de suite, l'animation suit).
  var pA = performStoryAction;
  performStoryAction = function (action, automatic) {
    var b = cur(), before = b && b.mode === 'abyss' ? snap() : null;
    var r = pA.apply(this, arguments);
    if (r && before) { var id = storyImpact && storyImpact.player, i = before.players.findIndex(function (u) { return u.cardId === id; }); record(before, { i: i < 0 ? (before.active | 0) : i, a: action, t: 0 }); }
    return r;
  };
  var pS = typeof performStoryAssist === 'function' ? performStoryAssist : null;
  if (pS) performStoryAssist = function (index) {
    var b = cur(), before = b && b.mode === 'abyss' ? snap() : null;
    var r = pS.apply(this, arguments);
    if (r && before) { var i = before.players.findIndex(function (u) { return u.hp > 0 && !u.acted; }); record(before, { i: i < 0 ? 0 : i, a: 'assist', t: index | 0, foe: r.side === 'foe' ? 1 : 0 }); }
    return r;
  };
  function stopAnim() {
    try { clearTimeout(storyAutoTimer); } catch (e) { }
    try { storyAnimating = false; storyEntering = false; storyImpact = null; storyAuto = false; storyPre = null; } catch (e) { }
  }
  var api = {
    mount: function (opts) {
      O = opts || {};
      var st = document.getElementById('bfStage'); if (st) { st.className = 'bf-abyss'; if (!document.getElementById('viewRoot')) st.innerHTML = '<div id="viewRoot"></div>'; }
      try { (0, eval)("view='combat'"); } catch (e) { }
      // Hors ligne : pas de serveur YURO, le combat d'Abysse démarre en local comme dans le jeu sans connexion.
      try { (0, eval)("cloudIsLive=function(){return false;};save=function(){};"); } catch (e) { }
      try { var n0 = notify; notify = function (m) { if (/connexion revient|hors ligne/i.test(String(m))) return; return n0.apply(this, arguments); }; } catch (e) { }
    },
    start: function (team, assist) {
      stopAnim(); state.qty = state.qty || {}; state.story.cardStars = state.story.cardStars || {}; state.story.eco = state.story.eco || {}; state.story.eco.mods = {};
      var ids = [];
      (team || []).forEach(function (u) { var c = (u.id != null && cards.find(function (x) { return x.id === u.id; })) || cards.find(function (x) { return x.name === u.name; }); if (!c) return;
        ids.push(c.id); state.qty[c.id] = Math.max(1, state.qty[c.id] || 0); state.story.cardStars[c.id] = Math.max(0, Math.min(5, u.stars | 0));
        if (Array.isArray(u.mods) && u.mods.length) state.story.eco.mods[c.id] = u.mods.slice(0, 2); });
      state.story.team = ids; state.story.battle = null; state.story.assist = null;
      if (assist) { state.qty[assist] = Math.max(1, state.qty[assist] || 0); state.story.assist = assist; }
      try { state.story.preferences.auto = false; } catch (e) { }
      try { var e = ecoState(); if (e) e.tickets = Math.max(e.tickets || 0, 1); } catch (e) { }
      try { (0, eval)("view='combat'"); } catch (e) { }
      lock = true; var ok = false; try { ok = startAbyssBattle(ABYSS.level); } finally { lock = false; }
      if (!ok || !cur()) throw new Error('Combat impossible à lancer.');
      H = [{ b: snap(), from: null, mv: null }]; I = 0; changed(); return true;
    },
    go: function (i) {
      if (i < 0 || i >= H.length) return; stopAnim(); I = i; state.story.battle = structuredClone(H[i].b);
      lock = true; try { renderCombat(); } finally { lock = false; } changed();
    },
    info: function () { return { hist: H, idx: I, battle: cur() }; },
    stop: stopAnim
  };
  (typeof window !== 'undefined' ? window : self).BFAbyss = api;
})();
