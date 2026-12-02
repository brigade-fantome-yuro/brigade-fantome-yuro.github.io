// Brigade Fantôme : jouer soi-même contre Ulquiorra (Abysse 3.0), avec le moteur du jeu, sans ticket.
// Chaque coup est noté par le coach (combats rejoués à partir de la position), flèches ‹ › pour revenir à n'importe quel coup.
import { sec, chip, esc, fmt, TC } from './v3-viz.js';
import { TECH3 } from './tech3.js?v=364';
import { savedTeam } from './v3-abyss.js?v=364';

let W = null, seq = 0; const wait = new Map();
const call = msg => { if (!W) { W = new Worker('abyss-worker.js?v=364'); W.onmessage = ({ data }) => { const f = wait.get(data.id); if (!f || data.prog != null) return; wait.delete(data.id); data.err ? f.ko(new Error(data.err)) : f.ok(data.r); }; }
  return new Promise((ok, ko) => { const id = ++seq; wait.set(id, { ok, ko }); W.postMessage({ ...msg, id }); }); };

const ROLE = { healer: 'Soin +20 % des PV max', tank: '−20 % au prochain coup reçu', degats: '+20 % ATQ à la prochaine action', polyvalence: '30 % d\'esquive', stunner: '30 % d\'étourdir Ulquiorra' };
const short = n => String(n || '').split(' (')[0];
const pc = v => Math.round(v * 100) + ' %';

export async function abyssPlayPage(m) {
  m.innerHTML = `<h1>Jouer contre Ulquiorra</h1>
    <p class="mute">Entraîne-toi sans ticket : le vrai moteur du jeu 3.0 joue Ulquiorra (3 phases, Hierro, Œil du vide, CERO OSCURAS, Lanza, Dernier Cero). Tu choisis chaque coup ; le coach te dit si c'était le bon et pourquoi. Les flèches ‹ › te ramènent à n'importe quel coup pour essayer autre chose.</p>
    <div class="card section" id="apSetup"><h2>Ton équipe</h2><div id="apPick" class="mute small">Chargement du moteur…</div>
      <div class="row section"><button class="btn primary" id="apGo" disabled>Entrer dans l'Abysse</button><span id="apErr" class="red small"></span></div></div>
    <div id="apGame" style="display:none"></div>`;
  let data; try { data = await call({ kind: 'cards' }); } catch (e) { m.querySelector('#apPick').innerHTML = `<div class="empty">Moteur indisponible : ${esc(e.message)}</div>`; return; }
  const cards = data.cards, byId = new Map(cards.map(c => [c.id, c])), cnt = {};
  cards.forEach(c => cnt[c.n] = (cnt[c.n] || 0) + 1);
  const label = c => cnt[c.n] > 1 ? `${c.n} (${c.r} #${c.id})` : c.n;
  const byLabel = new Map(cards.map(c => [label(c).toLowerCase(), c]));
  const find = v => byLabel.get(String(v || '').trim().toLowerCase());
  const st = savedTeam(); let asId = 408; try { const a = +localStorage.bf_abyss_assist; if (a && byId.has(a)) asId = a; } catch (e) { /* rien */ }
  const pick = m.querySelector('#apPick');
  pick.className = '';
  pick.innerHTML = `<datalist id="apList">${cards.map(c => `<option value="${esc(label(c))}">`).join('')}</datalist>
    <div class="pl-row">${[0, 1, 2].map(k => { const c = cards.find(x => x.n === st[k]?.name); return `<div class="pl-slot"><label for="apC${k}">Carte ${k + 1}</label><input id="apC${k}" list="apList" value="${esc(c ? label(c) : st[k]?.name || '')}" autocomplete="off"><label for="apS${k}" class="small mute">Étoiles</label><select id="apS${k}">${[0, 1, 2, 3, 4, 5].map(n => `<option value="${n}" ${(+st[k]?.stars || 0) === n ? 'selected' : ''}>${n}★</option>`).join('')}</select></div>`; }).join('')}</div>
    <div class="pl-row"><div class="pl-slot"><label for="apA">Aide (4e carte, 2 utilisations)</label><input id="apA" list="apList" value="${esc(byId.get(asId) ? label(byId.get(asId)) : '')}" placeholder="Aucune aide" autocomplete="off"><span class="small mute" id="apAR"></span></div>
    <div class="pl-slot"><label for="apN">Précision du coach</label><select id="apN"><option value="12">Rapide</option><option value="24" selected>Normale</option><option value="48">Fine (plus lent)</option></select></div></div>`;
  const go = m.querySelector('#apGo'), err = m.querySelector('#apErr');
  const showRole = () => { const a = find(m.querySelector('#apA').value); m.querySelector('#apAR').textContent = a ? `Rôle ${a.k || '?'} : ${ROLE[a.k] || 'effet selon le rôle'}` : 'Sans aide.'; };
  m.querySelector('#apA').addEventListener('input', showRole); showRole(); go.disabled = false;
  go.onclick = async () => {
    const team = [0, 1, 2].map(k => { const c = find(m.querySelector('#apC' + k).value); return c ? { name: c.n, id: c.id, stars: +m.querySelector('#apS' + k).value, c } : null; });
    if (team.includes(null)) { err.textContent = 'Une carte n\'est pas reconnue : choisis-la dans la liste.'; return; }
    const ks = team.map(t => t.c.k).filter(Boolean); if (new Set(ks).size !== ks.length) { err.textContent = 'Une seule carte par rôle (dégâts, tank, soigneur, stunner, polyvalence), comme dans le jeu.'; return; }
    const a = find(m.querySelector('#apA').value); err.textContent = '';
    try { localStorage.bf_abyss_team = JSON.stringify(team.map(t => ({ name: t.name, stars: t.stars }))); localStorage.bf_abyss_assist = String(a ? a.id : ''); } catch (e) { /* rien */ }
    go.disabled = true;
    try { await play(m, team, a, +m.querySelector('#apN').value); } catch (e) { err.textContent = 'Erreur du moteur : ' + e.message; }
    go.disabled = false;
  };
}

async function play(m, team, assist, N) {
  const g = m.querySelector('#apGame'); g.style.display = '';
  const tech = id => (TECH3[id] && TECH3[id][0] && TECH3[id][0][0]) || 'Technique';
  const ACT = { attack: () => 'Attaque', skill: i => tech(team[i].id), ultimate: () => 'FULL POWER', purple: () => 'HOLLOW PURPLE', rage: () => 'RAGE', assist: () => 'Aide' };
  const mvTxt = mv => !mv ? '' : mv.a === 'assist' ? `Aide (${short(assist?.n)}) → ${mv.foe ? 'Ulquiorra' : short(team[mv.t]?.name)}` : `${short(team[mv.i]?.name)} : ${ACT[mv.a](mv.i)}`;
  const same = (x, y) => x && y && x.i === y.i && x.a === y.a && (x.t | 0) === (y.t | 0);
  const AN = new Map(); let V = null, busy = false, hint = null;
  g.innerHTML = sec('Combat', short(team[0].name) + ' · ' + short(team[1].name) + ' · ' + short(team[2].name) + (assist ? ' · aide ' + short(assist.n) : ''), `
    <div class="cs-wrap"><div class="cs-stage"><div class="vz-arena" id="apAr"></div><div id="apAct" class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px"></div><ul class="list small" id="apLog" style="margin-top:10px"></ul></div>
    <aside class="card cs-side"><div class="pl-nav"><button class="btn" id="apPrev" aria-label="Coup précédent">‹</button><span class="small mute" id="apPos">Coup 0</span><button class="btn" id="apNext" aria-label="Coup suivant">›</button></div>
      <div class="row" style="gap:6px;margin:8px 0"><button class="btn ghost small" id="apHint">💡 Conseil du coach</button><button class="btn ghost small" id="apNew">↻ Nouveau combat</button></div>
      <div id="apAn"></div><ol class="pl-hist" id="apHist"></ol></aside></div>
    <p class="small mute section">Le coach rejoue la suite du combat ${N} fois pour chaque coup possible (Ulquiorra vise et fait ses critiques au hasard, comme dans le jeu ; ton équipe finit le combat avec le meilleur jeu automatique : techniques de renvoi gardées pour les coups annoncés, soin juste avant les coups de zone). Un écart de quelques points reste dans la marge du hasard.</p>`);
  g.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const ar = g.querySelector('#apAr');
  ar.innerHTML = `<div class="boss" id="apBoss"><div class="ph"></div><div class="nm"></div><div class="hp"><i></i></div><div class="meta"></div><span class="pop"></span></div>
    <div class="team">${team.map((t, i) => `<div class="pc" data-i="${i}"><div class="im">${t.c.img ? `<img src="${esc(t.c.img)}" alt="" onerror="this.remove()">` : ''}<span class="pop"></span><span class="act"></span></div><b>${esc(short(t.name))}</b><div class="hp"><i></i></div><span class="hpv small"></span></div>`).join('')}</div>`;
  let prevS = null;
  const draw = () => {
    const s = V.s, B = s.boss, prev = prevS || s, bo = ar.querySelector('#apBoss');
    bo.style.setProperty('--c', TC[B.type] || '#9a6bff');
    bo.querySelector('.ph').innerHTML = `Phase ${B.ph} ${chip(B.type)}`; bo.querySelector('.nm').textContent = ['Ulquiorra', 'Murciélago', 'Segunda Etapa'][B.ph - 1] || 'Ulquiorra';
    bo.querySelector('.hp i').style.transform = `scaleX(${B.max ? B.hp / B.max : 0})`;
    bo.querySelector('.meta').innerHTML = `${fmt(B.hp)} / ${fmt(B.max)} PV · ATQ ${B.atk}${B.hmax ? ` · Hierro ${B.broke ? '<b style="color:var(--ok)">brisé</b>' : '◆'.repeat(B.hierro) + '◇'.repeat(Math.max(0, B.hmax - B.hierro))}` : ''}${B.ph === 2 && B.osc > 0 && B.osc <= 3 ? ` · CERO OSCURAS dans ${B.osc}` : ''}${B.ph === 3 && B.lz ? ` · Lanza dans ${B.lz}` : ''}${B.ph === 3 ? ` · manche ${B.r}/10` : ''}${V.last ? ' · <b class="red">Dernier Cero !</b>' : ''}`;
    const db = (prev.boss.ph === B.ph ? prev.boss.hp : prev.boss.max) - B.hp, bp = bo.querySelector('.pop');
    bp.textContent = db > 0 ? '−' + fmt(db) : ''; bp.classList.remove('go'); void bp.offsetWidth; if (db > 0) bp.classList.add('go');
    ar.querySelectorAll('.pc').forEach((el, i) => { const u = s.p[i], u0 = prev.p[i];
      el.classList.toggle('ko', !u.hp); el.classList.toggle('on', V.actor === i && !V.result);
      el.querySelector('.hp i').style.transform = `scaleX(${u.max ? u.hp / u.max : 0})`;
      el.querySelector('.hpv').textContent = `${fmt(u.hp)} / ${fmt(u.max)} PV${u.eye ? ' · Œil ' + u.eye + '/3' : ''}${V.cd[i] > 0 ? ' · recharge ' + V.cd[i] : ''}`;
      const d = u0.hp - u.hp, pp = el.querySelector('.pop'); pp.textContent = d > 0 ? '−' + fmt(d) : d < 0 ? '+' + fmt(-d) : ''; pp.classList.toggle('heal', d < 0); pp.classList.remove('go'); void pp.offsetWidth; if (d) pp.classList.add('go');
      el.querySelector('.act').textContent = V.mv && V.mv.i === i && V.mv.a !== 'assist' ? ACT[V.mv.a](i) : ''; });
    g.querySelector('#apLog').innerHTML = (V.log || []).map(t => `<li>${esc(t)}</li>`).join('');
    // Boutons d'action de la carte qui joue
    const A = g.querySelector('#apAct');
    if (V.result) A.innerHTML = `<div class="pl-an ${V.result === 'won' ? 'g' : 'b'}" style="width:100%"><b>${V.result === 'won' ? '🏆 Victoire : Ulquiorra est vaincu' : '💀 Défaite'}</b> en ${s.turn} manches. ${V.result === 'won' ? '' : 'Reviens avec ‹ au coup où tout a basculé et essaie le conseil du coach.'}</div>`;
    else if (V.actor < 0) A.innerHTML = '';
    else { const main = V.moves.filter(x => x.a !== 'assist'), as = V.moves.filter(x => x.a === 'assist');
      A.innerHTML = `<span class="small mute" style="width:100%">À <b>${esc(short(team[V.actor].name))}</b> de jouer :</span>` +
        main.map((x, k) => `<button class="btn ${x.a === 'attack' ? 'ghost' : 'primary'}" data-mv="m${k}">${esc(ACT[x.a](x.i))}</button>`).join('') +
        (V.assist ? (as.length ? `<span class="small mute" style="margin-left:8px">Aide (${V.assist.left} restante${V.assist.left > 1 ? 's' : ''}) :</span>` + as.map((x, k) => `<button class="btn ghost" data-mv="a${k}">❤ ${esc(x.foe ? 'Ulquiorra' : short(team[x.t].name))}</button>`).join('') : `<span class="small mute" style="margin-left:8px">Aide : ${V.assist.left ? 'pas utile maintenant' : 'épuisée'}</span>`) : '');
      A.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => { const k = b.dataset.mv; act(k[0] === 'm' ? main[+k.slice(1)] : as[+k.slice(1)]); }); }
    side();
  };
  const grade = (k) => { const a = AN.get(k); if (!a || !a.res.length) return null; const best = a.res[0], mine = a.res.find(r => same(r.m, a.mv)) || { p: 0, m: a.mv, n: best.n };
    const d = (best.p - mine.p) * 100, noise = 100 * Math.sqrt(Math.max(.05, best.p * (1 - best.p)) / Math.max(1, best.n)), top = same(best.m, a.mv);
    return { best, mine, top, g: top || d < Math.max(8, noise * 1.5) ? '✅' : d <= 20 ? '⚠️' : '❌' }; };
  function side() {
    g.querySelector('#apPos').textContent = `Coup ${V.k} / ${V.len - 1}`; g.querySelector('#apPrev').disabled = V.k <= 0 || busy; g.querySelector('#apNext').disabled = V.k >= V.len - 1 || busy;
    g.querySelector('#apHist').innerHTML = (V.H || []).map((mv, j) => { const r = grade(j + 1); return `<li class="${j + 1 === V.k ? 'on' : ''} ${j + 1 > V.k ? 'fut' : ''}" data-j="${j + 1}"><span class="pl-ic">${r ? r.g : '…'}</span> ${esc(mvTxt(mv))}</li>`; }).join('') || '<li class="mute small">Aucun coup joué.</li>';
    g.querySelectorAll('#apHist [data-j]').forEach(li => li.onclick = () => goto(+li.dataset.j));
    const an = g.querySelector('#apAn'); let h = '';
    if (hint && hint.k === V.k && !V.result) h += `<div class="pl-an"><b>💡 Le coach jouerait :</b><ol class="small" style="margin:6px 0 0 18px">${hint.res.slice(0, 3).map(r => `<li><b>${esc(mvTxt(r.m))}</b> : ${pc(r.p)} de victoire</li>`).join('')}</ol></div>`;
    if (V.k > 0) { const r = grade(V.k);
      if (!r) h += '<div class="pl-an mute small">Le coach analyse ce coup…</div>';
      else { const head = r.top ? 'C\'est le meilleur coup' : r.g === '✅' ? 'Bon coup (presque aussi bon que le meilleur)' : r.g === '⚠️' ? 'Imprécision' : 'Erreur';
        h += `<div class="pl-an ${r.g === '✅' ? 'g' : r.g === '⚠️' ? 'w' : 'b'}"><b>${r.g} ${head}</b><p class="small">${esc(mvTxt(r.mine.m))} : ${pc(r.mine.p)} de victoire${r.top ? '' : ` · meilleur : <b>${esc(mvTxt(r.best.m))}</b> (${pc(r.best.p)})`}.</p>${why(r)}${r.g !== '✅' ? '<button class="btn ghost small" data-ap-try>‹ Revenir avant ce coup et jouer le meilleur</button>' : ''}</div>`; } }
    if (V.result && V.k === V.len - 1) { const L = [...Array(V.len - 1).keys()].map(j => grade(j + 1)).filter(Boolean), c = x => L.filter(r => r.g === x).length; h += `<div class="pl-an"><b>Bilan · ${V.result === 'won' ? 'Victoire' : 'Défaite'}</b><p class="small">${c('✅')} bons coups · ${c('⚠️')} imprécisions · ${c('❌')} erreurs.</p></div>`; }
    an.innerHTML = h;
    const t = an.querySelector('[data-ap-try]'); if (t) t.onclick = async () => { const r = grade(V.k); await goto(V.k - 1); act(r.best.m); };
  }
  function why(r) { const b = r.best.m, mi = r.mine.m, out = [];
    if (r.top || r.g === '✅') return '';
    if (b.a === 'skill' && mi.a === 'attack') out.push(`${tech(team[b.i].id)} était prête : elle retire 2 fois plus de Hierro, efface l'Œil du vide et pèse plus sur la suite.`);
    if (mi.a === 'skill' && b.a === 'attack') out.push(`Garder ${tech(team[mi.i].id)} pour plus tard rapporte davantage (coup annoncé, Hierro presque brisé ou soin au bon moment).`);
    if (b.a === 'assist' && mi.a !== 'assist') out.push(`L'aide sur ${short(team[b.t]?.name)} maintenant évite une perte de carte sur les prochains coups.`);
    if (mi.a === 'assist' && b.a !== 'assist') out.push('L\'aide n\'était pas encore nécessaire : garde-la pour le moment où un allié tomberait (avant CERO OSCURAS, Látigo ou le Dernier Cero).');
    if (b.a === 'ultimate' || b.a === 'purple' || b.a === 'rage') out.push(`${ACT[b.a]()} était disponible : c'est le plus gros coup de cette carte.`);
    if (!out.length) out.push('C\'est le coup qui gagne le plus souvent quand on rejoue la suite.');
    out.push(`En moyenne ${r.best.alive.toFixed(1).replace('.', ',')} carte${r.best.alive >= 1.5 ? 's' : ''} encore debout à la fin avec le meilleur coup.`);
    return `<ul class="small cs-why">${out.map(w => `<li>${esc(w)}</li>`).join('')}</ul>`; }
  const H = []; // coups joués (index 1..)
  const setV = (v) => { prevS = V ? V.s : null; V = v; H.length = v.len - 1; V.H = H; };
  async function act(mv) { if (busy || !mv) return; busy = true; hint = null;
    try { const v = await call({ kind: 'pact', m: mv }); [...AN.keys()].filter(k => k >= v.k).forEach(k => AN.delete(k)); H.length = v.k - 1; H.push(mv); setV(v); draw();
      const k = v.k; call({ kind: 'pcoach', k, n: N }).then(r => { if (r) { AN.set(k, { res: r.res, mv }); if (V.k === k || V.len - 1 >= k) side(); } }).catch(() => { }); }
    catch (e) { g.querySelector('#apLog').insertAdjacentHTML('afterbegin', `<li class="red">${esc(e.message)}</li>`); }
    busy = false; side(); }
  async function goto(k) { if (busy) return; busy = true; try { const v = await call({ kind: 'pgoto', k }); setV(v); hint = null; draw(); } finally { busy = false; side(); } }
  g.querySelector('#apPrev').onclick = () => goto(V.k - 1);
  g.querySelector('#apNext').onclick = () => goto(V.k + 1);
  g.querySelector('#apHint').onclick = async () => { const b = g.querySelector('#apHint'); b.disabled = true; b.textContent = '💡 Le coach réfléchit…'; try { hint = await call({ kind: 'phint', n: N }); side(); } catch (e) { /* rien */ } b.disabled = false; b.textContent = '💡 Conseil du coach'; };
  g.querySelector('#apNew').onclick = () => { m.querySelector('#apGo').click(); };
  const v0 = await call({ kind: 'pnew', team: team.map(t => ({ id: t.id, name: t.name, stars: t.stars })), assist: assist ? assist.id : null, seed: (Math.random() * 1e9) | 0 });
  AN.clear(); H.length = 0; V = null; setV(v0); draw();
}
