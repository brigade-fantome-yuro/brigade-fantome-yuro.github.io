// Brigade Fantôme : petits composants visuels des pages 3.0 (styles dans v3-viz.css).
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fmt = n => Math.round(n).toLocaleString('fr-FR');
export const TL = { feu: 'Feu', plante: 'Plante', eau: 'Eau', roche: 'Roche', ombre: 'Ombre', sang: 'Sang', lumiere: 'Lumière' };
export const TC = { feu: '#ff6a3d', plante: '#5fd36a', eau: '#4aa8ff', roche: '#c49a6c', ombre: '#9a6bff', sang: '#e0334a', lumiere: '#ffe27a' };
export const BEATS = { feu: 'plante', plante: 'eau', eau: 'roche', roche: 'feu', ombre: 'sang', sang: 'lumiere', lumiere: 'ombre' };
export const chip = t => t ? `<span class="chip" style="background:${TC[t]}22;border:1px solid ${TC[t]};color:${TC[t]}">${TL[t]}</span>` : '';

const P = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const IC = {
  ticket: P('<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>'),
  ki: P('<circle cx="12" cy="12" r="8"/><path d="M12 7v10M9 9.5h4.5a2 2 0 0 1 0 4H9"/>'),
  module: P('<rect x="5" y="5" width="14" height="14" rx="1"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/><rect x="9" y="9" width="6" height="6"/>'),
  shard: P('<path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>'),
  card: P('<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 8h6M9 12h6"/><circle cx="12" cy="16.5" r="1.2"/>'),
  skull: P('<path d="M12 3a8 8 0 0 0-5 14.3V20h10v-2.7A8 8 0 0 0 12 3z"/><circle cx="9" cy="11" r="1.6"/><circle cx="15" cy="11" r="1.6"/><path d="M10 20v-2M14 20v-2"/>'),
  sword: P('<path d="M14.5 3.5H20.5V9.5L9 21l-6-6z"/><path d="M5 13l6 6M3 21l3-3"/>'),
  castle: P('<path d="M4 21V9l2-2 2 2V5l2-2 2 2 2-2 2 2v4l2-2 2 2v12z"/><path d="M10 21v-5h4v5"/>'),
  pass: P('<path d="M4 4h16v6H4zM4 14h16v6H4z"/><path d="M8 7h3M8 17h3"/>'),
  clock: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  speed: P('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  crit: P('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>'),
  team: P('<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20a6 6 0 0 1 12 0M10 20a6 6 0 0 1 12 0"/>'),
  star: P('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
  shield: P('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'),
  eye: P('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  bolt: P('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  wave: P('<path d="M2 12c3-4 5-4 8 0s5 4 8 0 3-3 4-2"/><path d="M2 17c3-4 5-4 8 0s5 4 8 0"/>'),
  heart: P('<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'),
  fire: P('<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1 1 2 2 3 2 0-2-1-4 0-6z"/>'),
  book: P('<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z"/>'),
  gift: P('<rect x="3" y="9" width="18" height="12"/><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z"/>'),
  powder: P('<path d="M7 21h10l-1-8H8z"/><path d="M9 13V9a3 3 0 0 1 6 0v4"/><circle cx="12" cy="4" r="1"/>'),
  cycle: P('<path d="M20 12a8 8 0 0 1-14 5M4 12a8 8 0 0 1 14-5"/><path d="M18 3v4h-4M6 21v-4h4"/>'),
  cal: P('<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>'),
  lock: P('<rect x="5" y="11" width="14" height="10"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')
};
// Tuile : icône, chiffre clé, légende courte.
export const tile = (ic, num, lab, c = '', hot = false) => `<div class="vz-tile${hot ? ' hot' : ''}"${c ? ` style="--c:${c}"` : ''}>${ic ? `<span class="ic">${IC[ic] || ''}</span>` : ''}<span class="num">${num}</span><span class="lab">${lab}</span></div>`;
export const tiles = list => `<div class="vz-tiles">${list.map(x => tile(...x)).join('')}</div>`;
// Flux : étapes reliées par des flèches.
export const flow = (steps, col = false) => `<div class="vz-flow${col ? ' col' : ''}">${steps.map((s, i) => `${i ? '<span class="vz-arrow" aria-hidden="true">→</span>' : ''}<div class="vz-step"${s.c ? ` style="--c:${s.c}"` : ''}>${s.ic ? `<span class="ic">${IC[s.ic]}</span>` : ''}${s.num != null ? `<span class="num">${s.num}</span>` : ''}<b>${s.t}</b>${s.d ? `<span>${s.d}</span>` : ''}</div>`).join('')}</div>`;
// Plusieurs sources vers un résultat.
export const merge = (srcs, to) => `<div class="vz-merge"><div class="src">${srcs.map(s => `<div class="vz-step"${s.c ? ` style="--c:${s.c}"` : ''}>${s.ic ? `<span class="ic">${IC[s.ic]}</span>` : ''}${s.num != null ? `<span class="num">${s.num}</span>` : ''}<b>${s.t}</b>${s.d ? `<span>${s.d}</span>` : ''}</div>`).join('')}</div><div class="to" aria-hidden="true">→</div><div class="vz-step" style="--c:${to.c || 'var(--blood2)'}"><span class="ic">${IC[to.ic] || ''}</span>${to.num != null ? `<span class="num">${to.num}</span>` : ''}<b>${to.t}</b>${to.d ? `<span>${to.d}</span>` : ''}</div></div>`;
// Barres horizontales [{t, v, max, c, lab}]
export const bars = list => `<div class="vz-bars">${list.map(b => `<div class="vz-bar"${b.c ? ` style="--c:${b.c}"` : ''}><span class="t">${b.t}</span><span class="tr"><span class="fl" style="width:${Math.max(0, Math.min(100, b.v / b.max * 100)).toFixed(1)}%"></span></span><span class="vv">${b.lab ?? fmt(b.v)}</span></div>`).join('')}</div>`;
// Jauge avec repère.
export const gauge = (v, max, left, right, mark) => `<div class="vz-gauge"><div class="tr"><span class="fl" style="width:${Math.min(100, v / max * 100).toFixed(1)}%"></span>${mark != null ? `<span class="mk" style="left:${Math.min(100, mark / max * 100).toFixed(1)}%"></span>` : ''}</div><div class="lg"><span>${left}</span><span>${right}</span></div></div>`;
// Mécanique : icône + titre + une ligne.
export const mech = list => `<div class="vz-mech">${list.map(([ic, t, d, c]) => `<div class="vz-m"${c ? ` style="--c:${c}"` : ''}><span class="ic">${IC[ic] || ''}</span><div><b>${t}</b><span>${d}</span></div></div>`).join('')}</div>`;
// En-tête héroïque : surtitre, grand titre serif, texte court, chiffres clés, portrait, titre japonais en filigrane.
export const hero = ({ eyebrow = 'MAJ 3.0', title, lead = '', jp = '', img = '', tag = '', facts = [] }) => `<section class="vz-hero">${jp ? `<span class="jp" aria-hidden="true">${jp}</span>` : ''}<div><span class="vz-eyebrow">${eyebrow}</span><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${facts.length ? `<div class="facts">${facts.map(([b, t]) => `<div><b>${b}</b><span>${t}</span></div>`).join('')}</div>` : ''}</div>
  <div class="vz-por" aria-hidden="true"><div class="ph"><i>${(jp || '・').slice(0, 1)}</i>${img ? `<img src="${img}" alt="" loading="eager" onerror="this.remove()">` : ''}</div>${tag ? `<span class="tag">${tag}</span>` : ''}</div></section>`;
export const PORTRAIT = { ulquiorra: 'https://yurocollection.fr/card-art/67e7b3bb7bcecaf3.webp', aizen: 'https://yurocollection.fr/card-art/ad163a285fde48da.webp', vegeta: 'https://yurocollection.fr/card-art/cdde7c58fac21ef7.webp', kirito: 'https://yurocollection.fr/card-art/002c5e80655c3d9c.webp', lelouch: 'https://yurocollection.fr/card-art/2cd61ff2e71b75b2.webp', frieren: 'https://yurocollection.fr/card-art/3ddd42a86e4a9ee7.webp', ishtar: 'https://yurocollection.fr/card-art/9d5850b781055217.webp', madara: 'https://yurocollection.fr/card-art/34114f42ca69ef3c.webp', asuna: 'https://yurocollection.fr/card-art/9e945f9390d4a9a4.webp' };
// Section : surtitre, titre, contenu.
export const sec = (kicker, title, body, id = '') => `<div class="card section"${id ? ` id="${id}"` : ''}>${kicker ? `<span class="kicker">${kicker}</span>` : ''}<h2>${title}</h2>${body}</div>`;

// Roue des types : feu → plante → eau → roche (carré) et ombre → sang → lumière (triangle). Chaque flèche = « bat » (+30 %).
export function typeWheelSVG() {
  const W = 600, H = 300, node = (t, x, y) => `<g class="nd"><circle cx="${x}" cy="${y}" r="34" fill="${TC[t]}22" stroke="${TC[t]}" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="${TC[t]}" font-size="14" font-weight="800" font-family="Manrope,sans-serif">${TL[t]}</text></g>`;
  const arrow = (x1, y1, x2, y2, c) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, a = [x1 + ux * 40, y1 + uy * 40], b = [x2 - ux * 44, y2 - uy * 44];
    return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="2.2" marker-end="url(#vzA)"/>`; };
  const sq = { feu: [70, 60], plante: [250, 60], eau: [250, 240], roche: [70, 240] }, tr = { ombre: [445, 60], sang: [550, 240], lumiere: [340, 240] };
  const all = { ...sq, ...tr }; let lines = '';
  for (const [a, b] of Object.entries(BEATS)) lines += arrow(...all[a], ...all[b], '#d8d0c4');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Cycle des types : feu bat plante, plante bat eau, eau bat roche, roche bat feu ; ombre bat sang, sang bat lumière, lumière bat ombre">
    <defs><marker id="vzA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ff3b54"/></marker></defs>
    <circle class="vz-spin" cx="160" cy="150" r="128" fill="none" stroke="#ffffff14" stroke-width="1.5" stroke-dasharray="2 10"/><circle class="vz-spin r" cx="445" cy="180" r="118" fill="none" stroke="#ffffff14" stroke-width="1.5" stroke-dasharray="2 10"/>
    ${lines}${Object.entries(all).map(([t, [x, y]]) => node(t, x, y)).join('')}</svg>`;
}
// Podium d'achat : list = [{ic, t, why, c}] dans l'ordre 1, 2, 3 ; dont = [lignes] (quand ne pas acheter).
export function podium(list, dont) {
  const H = [150, 112, 80], ord = [1, 0, 2].filter(i => list[i]);
  const pp = Array.from({ length: 10 }, (_, k) => `<i class="vz-pp" style="left:${8 + (k * 37) % 84}%;--t:${5 + (k % 4)}s;--w:${(k * 0.7).toFixed(1)}s"></i>`).join('');
  return `<div class="vz-podium">${pp}${ord.map(i => { const x = list[i]; return `<div class="pd" style="--c:${x.c || ['#ffe27a', '#d8d0c4', '#c49a6c'][i]};--o:${i}"><span class="ic">${IC[x.ic] || ''}</span><b>${x.t}</b><span class="why">${x.why}</span><div class="blk" style="height:${H[i]}px"><span>${i + 1}</span></div></div>`; }).join('')}</div>` +
    (dont && dont.length ? `<div class="vz-dont"><span class="ic">${IC.lock}</span><div><b>Quand ne pas acheter</b><ul>${dont.map(d => `<li>${d}</li>`).join('')}</ul></div></div>` : '');
}
export const profiles = cols => `<div class="vz-prof">${cols.map(c => `<div class="col" style="--c:${c.c}"><h3>${c.t}</h3><span class="sub">${c.sub}</span><ol>${c.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>`).join('')}</div>`;

// ---------- Relief et mouvement : apparition au défilement, compteurs, effet tilt (souris seulement), coupé si mouvement réduit ----------
(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined' || window.__vzMotion) return; window.__vzMotion = 1;
  const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = () => window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  const RV = '.vz-tile,.vz-step,.vz-m,.vz-ph,.vz-pt,.vz-podium .pd,.vz-bar,.vz-gauge,.vz-calc .box,.vz-prof .col,.vz-cmp,.vz-wheel svg,.vz-dont';
  const TILT = '.vz-tile,.vz-pt,.vz-ph,.vz-m,.vz-calc .box,.vz-podium .pd,.vz-prof .col';
  const NUM = /^([^\d]*?)(\d{1,3}(?:[\s  ]\d{3})*|\d+)(,\d+)?(.*)$/;
  function count(el) { if (el.children.length || el.dataset.vzc) return; const t = el.textContent, m = t.match(NUM); if (!m) return; el.dataset.vzc = 1;
    const end = +(m[2].replace(/[\s  ]/g, '') + (m[3] ? '.' + m[3].slice(1) : '')), dec = m[3] ? m[3].length - 1 : 0, grp = /[\s  ]/.test(m[2]) || end >= 10000; if (!(end > 0)) return;
    const t0 = performance.now(), D = 1100, f = n => (grp ? Number(n.toFixed(dec)).toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : n.toFixed(dec).replace('.', ','));
    const step = now => { const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = m[1] + f(end * e) + m[4]; if (k < 1) requestAnimationFrame(step); else el.textContent = t; };
    requestAnimationFrame(step); }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target; el.classList.add('vz-in'); io.unobserve(el);
    el.querySelectorAll(':scope .num, :scope .vv').forEach(count); if (el.matches('.vz-tile,.vz-step')) el.querySelectorAll('.num').forEach(count); }), { threshold: .15, rootMargin: '0px 0px -5% 0px' }) : null;
  function prep(root) { if (reduce() || !io) return;
    root.querySelectorAll(RV).forEach(el => { if (el.dataset.vzr || el.closest('[data-vzs]')) return; el.dataset.vzr = 1; const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0; el.style.setProperty('--d', Math.min(8, sib) * 70 + 'ms'); el.classList.add('vz-rv'); io.observe(el); });
    if (fine()) root.querySelectorAll(TILT).forEach(el => el.classList.add('vz-tilt')); }
  let raf = 0, last = null;
  document.addEventListener('pointermove', ev => { if (ev.pointerType !== 'mouse' || reduce()) return; const el = ev.target.closest && ev.target.closest('.vz-tilt');
    if (last && last !== el) { last.style.setProperty('--rx', '0deg'); last.style.setProperty('--ry', '0deg'); }
    last = el; if (!el) return; cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { const r = el.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height, k = el.matches('.vz-ph,.vz-pt,.vz-prof .col') ? 4 : 8;
      el.style.setProperty('--ry', ((x - .5) * k).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * k).toFixed(2) + 'deg'); el.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--my', (y * 100).toFixed(1) + '%'); }); }, { passive: true });
  document.addEventListener('pointerleave', () => { if (last) { last.style.setProperty('--rx', '0deg'); last.style.setProperty('--ry', '0deg'); last = null; } }, true);
  const run = () => document.querySelectorAll('.v3').forEach(prep);
  const mo = new MutationObserver(() => { clearTimeout(mo.t); mo.t = setTimeout(run, 30); });
  const start = () => { mo.observe(document.body, { childList: true, subtree: true }); run(); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
