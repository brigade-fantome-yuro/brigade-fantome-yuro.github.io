// Brigade Fantôme : page « Modules » : toutes les LR en collection, module 1 et module 2 conseillés par mode, % de victoires
// de chaque réglage (simulations moteur du jeu 3.0, mods3.js) et explication. Règles du jeu : 2 modules max par carte, jamais deux
// fois la même stat ; PV +13 %, ATQ +13 %, vitesse +25 %, critique +25 points (60 % max) ; vitesse et critique : LR, EX et TRS seulement.
import { hero, sec, esc, PORTRAIT } from './v3-viz.js';
import { MODS_RK, MODS_AB } from './mods3.js?v=365m';
import { BASE3, CAT3 } from './cards3.js';

const ML = { hp: 'PV +13 %', atk: 'ATQ +13 %', spd: 'Vitesse +25 %', crit: 'Critique +25' };
const MC = { hp: '#7fc79a', atk: '#ff5a5a', spd: '#4aa8ff', crit: '#e9b44c' };
const ROLE = { degats: 'Dégâts', polyvalence: 'Polyvalence', tank: 'Tank', healer: 'Soigneur', stunner: 'Stunner' };
const pill = k => `<span class="md-pill" style="--c:${MC[k]}">${ML[k]}</span>`;
const pct = v => `${String(Math.round(v)).replace('.', ',')} %`;
// Module 1 = meilleur module seul ; module 2 = meilleure paire qui le contient. Gain = paire − sans module.
function pick(res) {
  if (res.hp == null) { // Étude du Stratège (02/12) : on équipe toujours 2 modules, seules les 6 paires sont testées.
    const P = Object.keys(res).filter(k => k.includes('+')).sort((a, b) => res[b] - res[a]), pair = P[0];
    const avg = s => { const L = P.filter(k => k.split('+').includes(s)); return L.reduce((a, k) => a + res[k], 0) / L.length; };
    const [a, b] = pair.split('+').sort((x, y) => avg(y) - avg(x));
    return { m1: a, m2: b, v1: null, v2: res[pair], base: res.none, pair, gain: res[pair] - res.none, flat: res[pair] - res.none < 2 };
  }
  const m1 = ['hp', 'atk', 'spd', 'crit'].sort((a, b) => res[b] - res[a])[0];
  const pair = Object.keys(res).filter(k => k.includes('+') && k.split('+').includes(m1)).sort((a, b) => res[b] - res[a])[0];
  const m2 = pair.split('+').find(k => k !== m1);
  return { m1, m2, v1: res[m1], v2: res[pair], base: res.none, pair, gain: res[pair] - res.none, flat: res[m1] - res.none < 2 };
}
// Pourquoi : mécanique du module + stats de la carte.
function why(id, k, role, mode) {
  const b = BASE3[id] || [0, 0, 0, 0];
  if (k === 'atk') return `chaque attaque et chaque technique tape 13 % plus fort (${b[1]} → ${Math.round(b[1] * 1.13)} d'ATQ de base) : la carte achève ses cibles un coup plus tôt${role === 'degats' ? ', c\'est tout le rôle d\'une carte Dégâts' : ''}.`;
  if (k === 'hp') return `${b[0]} → ${Math.round(b[0] * 1.13)} PV de base : elle survit à un coup de plus et garde le temps de relancer sa technique${role === 'healer' ? ' ; pour un soigneur, rester en vie = continuer à soigner' + (+id === 3248 ? ' (SUZAKU de Seiichi dépend de SES PV max)' : '') : role === 'tank' ? ' ; un Tank qui tient plus longtemps protège toute l\'équipe' : ''}.`;
  if (k === 'spd') return `vitesse ${b[2]} → ${Math.round(b[2] * 1.25)} : dans chaque échange elle joue avant les cartes plus lentes (la vitesse décide qui frappe en premier)${mode === 'ab' ? ' ; en Abysse, jouer avant ou après le boss change aussi le moment des Cero' : ''}.`;
  return `critique ${b[3]} % → ${Math.min(60, b[3] + 25)} % : un coup sur ${Math.max(1, Math.round(100 / Math.min(60, b[3] + 25)))} fait ×1,5 dégâts${b[3] >= 18 ? ' (son critique de base est déjà élevé, le module la pousse près du maximum de 60 %)' : ''}.`;
}
function warn(res, mode) {
  const bad = ['hp', 'atk', 'spd', 'crit'].filter(k => res[k] != null && res[k] < res.none - 8);
  return bad.length ? `<p class="md-warn">⚠ À éviter ${mode === 'ab' ? 'en Abysse' : 'en ranked'} : ${bad.map(k => `<b>${ML[k]}</b> (${pct(res[k])} au lieu de ${pct(res.none)})`).join(', ')}. Le module change l'ordre ou le rythme du combat et casse la stratégie.</p>` : '';
}

// LR qui ne gagnent aucun combat en Abysse dans les équipes testées (consigne Nicolas 03/12 : les afficher quand même, avec l'explication).
const zero = r => Object.values(r).every(v => !v);
const zpick = id => MODS_RK[id] ? pick(MODS_RK[id].r) : null;
function openZero(id, x, c, role) {
  const p = zpick(id), mates = x.t.filter(n => n !== x.n).map(n => n.split(' (')[0]).join(' et ');
  const d = document.createElement('div'); d.className = 'modal';
  d.innerHTML = `<div class="mbox md-box"><div class="row" style="gap:12px;align-items:center">${c.img ? `<img src="${esc(c.img)}" alt="" style="width:70px;height:88px;object-fit:cover;border-radius:6px">` : ''}<div><h3 style="margin:0">${esc(c.n || x.n)}</h3><div class="small mute">${ROLE[role] || ''} · Abysse · avec ${esc(mates)}</div></div></div>
    <p style="margin-top:14px"><b>0 % de victoires contre Ulquiorra</b>, sans module comme avec chacune des 6 paires (16 combats par réglage, dans l'équipe ${esc(mates)} + cette carte).</p>
    <p>Aucun module ne la fait gagner en Abysse : le problème vient de sa façon de jouer face à Ulquiorra, pas de ses stats. Pour l'Abysse, mieux vaut la remplacer par une carte de la liste qui gagne (Lelouch, Rimuru, Shinra, Sukuna, Boros Second Form…).</p>
    ${p ? `<p><b>Si tu lui mets quand même des modules</b>, prends ceux du ranked : ${pill(p.m1)}${pill(p.m2)}</p>` : ''}
    <div class="row" style="margin-top:12px"><button class="btn ghost" data-x>Fermer</button></div></div>`;
  d.onclick = e => { if (e.target === d || e.target.closest('[data-x]')) d.remove(); }; document.body.appendChild(d);
}
export function modulesPage(m, ctx = {}) {
  const cards = (ctx.cards || []).filter(c => MODS_RK[c.id] || MODS_AB[c.id]);
  const own = ctx.own || {};
  let mode = 'rk', mine = false;
  const prio = Object.entries(MODS_RK).map(([id, x]) => ({ id, x, p: pick(x.r) })).sort((a, b) => b.p.gain - a.p.gain);
  m.innerHTML = `<div class="v3">${hero({ eyebrow: 'Modules · MAJ 3.0', title: 'Quels modules pour quelle carte', lead: 'Pour chaque LR : le module 1, le module 2 et pourquoi, à partir de milliers de combats simulés avec le moteur du jeu.', jp: '強化', img: PORTRAIT.aizen, tag: '2 modules par carte', facts: [['+13 %', 'PV ou ATQ'], ['+25 %', 'vitesse'], ['+25', 'critique (60 % max)']] })}
    ${sec('Règles du jeu', 'Comment marchent les modules', `<ul class="list"><li>2 modules au maximum par carte, jamais deux fois la même stat. Un module se fabrique avec 50 poudres ; un reset de module s'achète 100 pièces à la boutique du château.</li><li>PV +13 % et ATQ +13 % : toutes les cartes. Vitesse +25 % et critique +25 points (60 % au maximum) : LR, EX et TRS seulement.</li><li>Aucun module sur la carte d'aide (assist) : son effet ne dépend que de sa catégorie (soin de 20 % des PV de l'allié, bouclier −20 %, esquive 30 %, étourdissement 30 %), jamais de ses stats.</li><li>Les chiffres ci-dessous viennent du Stratège (aucune IA simple) : sans module et les 6 paires possibles, testés sur les mêmes combats ; chaque fiche montre les 3 meilleurs. Seule la carte étudiée porte les modules.</li></ul>`)}
    <div class="card section"><div class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><div class="tabs" id="mdMode" style="margin:0"><button data-m="rk" class="on">Ranked</button><button data-m="ab">Abysse</button></div>
      <label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="mdMine"> Mes cartes seulement</label><input id="mdQ" placeholder="Rechercher une carte" style="flex:1;min-width:160px"></div>
      <p class="small mute" id="mdNote" style="margin:10px 0 0"></p><div class="pgrid4 md-grid" id="mdGrid" style="margin-top:10px"></div></div>
    ${sec('Priorité', 'Peu de modules ? Équipe ces cartes d\'abord (ranked)', `<ol class="list">${prio.slice(0, 10).map(({ id, x, p }) => `<li><b>${esc(x.n.split(' (')[0])}</b> : ${pill(p.m1)} puis ${pill(p.m2)}, <b>+${Math.round(p.gain)} points</b> de victoire (${pct(p.base)} → ${pct(p.v2)}).</li>`).join('')}</ol><p class="note">Classement par gain total des 2 modules en ranked. Les écarts de moins de 3-4 points sont dans la marge des simulations.</p>`)}
    <p class="note">Calculé par le Stratège le 02/12/2026 (aucune IA simple), moteur du jeu 3.0, ranked au tour par tour : chaque LR à 5★ dans sa meilleure équipe, contre les 8 meilleures équipes de la finale, 16 combats par réglage (sans module et les 6 paires de modules). Avec 16 combats, un écart de moins d'une dizaine de points reste dans la marge du hasard. Abysse (03/12/2026, Stratège) : 53 LR, chacune avec deux partenaires pris dans les meilleures équipes Abysse (une carte par rôle), 16 combats identiques par réglage contre Ulquiorra. Les 7 LR qui ne gagnent aucun combat dans ces équipes (Madara, Toji, Hisoka, Yhwach, Goku MUI, Kirito, Higuruma) sont listées avec « 0 % en Abysse » et l'explication.</p></div>`;
  const draw = () => {
    const q = (m.querySelector('#mdQ').value || '').toLowerCase(), D = mode === 'rk' ? MODS_RK : MODS_AB;
    m.querySelector('#mdNote').textContent = mode === 'rk' ? 'Ranked : touche une carte pour voir ses meilleurs réglages (Stratège) et le pourquoi.' : 'Abysse : touche une carte pour voir ses meilleurs réglages contre Ulquiorra (Stratège) et le pourquoi.';
    const L = cards.filter(c => D[c.id] && (!mine || own[c.id] != null) && (!q || c.n.toLowerCase().includes(q)));
    m.querySelector('#mdGrid').innerHTML = L.map(c => { const z = zero(D[c.id].r), p = z ? zpick(c.id) : pick(D[c.id].r); return `<button class="pmini md-card" data-id="${c.id}">${c.img ? `<img loading="lazy" src="${esc(c.img)}" alt="">` : '<div class="noimg" style="aspect-ratio:3/3.8"></div>'}${p ? `<span class="md-mods"><i style="--c:${MC[p.m1]}">1 ${ML[p.m1].split(' ')[0]}</i><i style="--c:${MC[p.m2]}">2 ${ML[p.m2].split(' ')[0]}</i></span>` : ''}<span class="pm-b"><b>${esc(c.n)}</b><small>${z ? '0 % en Abysse' : `${pct(p.base)} → ${pct(p.v2)}`}</small></span></button>`; }).join('') || '<div class="empty">Aucune carte.</div>';
    m.querySelectorAll('.md-card').forEach(b => b.onclick = () => open(+b.dataset.id));
  };
  const open = id => {
    const D = mode === 'rk' ? MODS_RK : MODS_AB, x = D[id], c = cards.find(y => y.id === id) || { n: x.n }, role = CAT3[id] || x.c;
    if (mode === 'ab' && zero(x.r)) return openZero(id, x, c, role);
    const p = pick(x.r);
    const rows = Object.entries(x.r).filter(([k]) => k !== 'none').sort((a, b) => b[1] - a[1]).slice(0, 3); // les 3 meilleurs réglages (consigne Nicolas)
    const d = document.createElement('div'); d.className = 'modal';
    d.innerHTML = `<div class="mbox md-box"><div class="row" style="gap:12px;align-items:center">${c.img ? `<img src="${esc(c.img)}" alt="" style="width:70px;height:88px;object-fit:cover;border-radius:6px">` : ''}<div><h3 style="margin:0">${esc(c.n || x.n)}</h3><div class="small mute">${ROLE[role] || ''} · ${mode === 'rk' ? 'Ranked' : 'Abysse'} · avec ${esc(x.t.filter(n => typeof n === 'string' ? n !== x.n : n !== id).map(n => typeof n === 'string' ? n.split(' (')[0] : (MODS_RK[n]?.n || '').split(' (')[0]).join(' et '))}</div></div></div>
      <div class="md-best"><div><span class="small mute">Module 1</span>${pill(p.m1)}${p.v1 != null ? `<b>${pct(p.v1)}</b>` : ''}</div><div><span class="small mute">Module 2</span>${pill(p.m2)}<b>${pct(p.v2)}</b></div><div><span class="small mute">Sans module</span><b>${pct(p.base)}</b></div></div>
      <p><b>Pourquoi ${ML[p.m1]} d'abord :</b> ${why(id, p.m1, role, mode)}</p><p><b>Puis ${ML[p.m2]} :</b> ${why(id, p.m2, role, mode)}</p>
      ${p.flat ? '<p class="small mute">Les modules changent peu de chose pour cette carte (moins de 2 points) : garde-les pour une autre si tu en as peu.</p>' : ''}${warn(x.r, mode)}
      <h4 style="margin:12px 0 4px">Les 3 meilleurs réglages</h4><table class="tbl" style="margin-top:4px"><thead><tr><th>Réglage</th><th class="n">Victoires</th><th class="n">vs sans module (${pct(p.base)})</th></tr></thead><tbody>${rows.map(([k, v]) => `<tr${k === p.pair ? ' style="font-weight:800"' : ''}><td>${k === 'none' ? 'Sans module' : k.split('+').map(pill).join(' ')}</td><td class="n">${pct(v)}</td><td class="n">${k === 'none' ? '' : (v - p.base >= 0 ? '+' : '') + Math.round(v - p.base)}</td></tr>`).join('')}</tbody></table>
      <div class="row" style="margin-top:12px"><button class="btn ghost" data-x>Fermer</button></div></div>`;
    d.onclick = e => { if (e.target === d || e.target.closest('[data-x]')) d.remove(); }; document.body.appendChild(d);
  };
  m.querySelectorAll('#mdMode button').forEach(b => b.onclick = () => { mode = b.dataset.m; m.querySelectorAll('#mdMode button').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  m.querySelector('#mdMine').onchange = e => { mine = e.target.checked; draw(); };
  m.querySelector('#mdQ').oninput = draw;
  if (!document.getElementById('mdCss')) { const st = document.createElement('style'); st.id = 'mdCss'; st.textContent = `.md-pill{display:inline-block;padding:2px 8px;border-radius:999px;border:1px solid var(--c);color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);font-size:12px;font-weight:700;margin:2px 4px 2px 0}.md-card{position:relative}.md-mods{position:absolute;top:6px;left:6px;display:flex;flex-direction:column;gap:3px}.md-mods i{font-style:normal;font-size:10px;font-weight:800;padding:1px 6px;border-radius:999px;background:rgba(0,0,0,.72);border:1px solid var(--c);color:var(--c)}.md-best{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}.md-best>div{border:1px solid var(--line);border-radius:6px;padding:8px;display:flex;flex-direction:column;gap:4px}.md-best b{font-size:20px}.md-warn{color:#ffb4a8;font-size:14px}.md-box{max-width:620px}`; document.head.appendChild(st); }
  draw();
}
