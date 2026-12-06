// Kakashi Bot : moteur de réponses gratuit, sans IA payante.
// Il cherche dans la base de connaissances (fiches, guides, lexique, prix, FAQ).
// Même fichier pour le site et pour le bot Discord.
import { BASE3, STAR3 } from './cards3.js?v=366i';

const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9★ ]+/g, ' ').replace(/\s+/g, ' ').trim();
const fmt = n => n == null ? '—' : Math.round(n).toLocaleString('fr-FR');

export const ROLE = { degats: 'Dégâts', tank: 'Tank', healer: 'Healer', stunner: 'Contrôle', polyvalence: 'Polyvalence' };

// Formule exacte des gardiens du château (identique au jeu)
// Gardiens du château 3.0 (towerRoomStats du jeu) : plancher 760 PV / 70 ATQ (+4 PV et +1 ATQ par chambre), chambre « dure » = chambre^1,27.
export function towerAt(_t, room) {
  room = Math.max(1, Math.floor(room)); const fh = 760 + 4 * (room - 1), fa = 70 + (room - 1); const r = room <= 1 ? 1 : Math.round(Math.pow(room, 1.27));
  const scale = .5 + r * .018 + Math.floor(r / 10) * .02, pr = r - 1;
  return { hp: Math.max(fh, Math.round((155 + Math.min(90, pr * 3)) * scale)), atk: Math.max(fa, Math.round((32 + Math.min(26, pr * .9)) * scale * .95)) };
}
let TS = null;
export function setTwoShot(t) { TS = {}; for (const r of t || []) TS[r.id] = r.s; }
// Stats par étoile. MAJ 3.0 : stats de base du jeu 3.0 × étoiles (+1 / +3 / +5 / +7 / +10 %), arrondies comme dans le jeu ;
// repli : table relevée dans le jeu, puis +8 % par étoile.
export function statsAt(card, stars) {
  const s = Math.max(0, Math.min(5, stars || 0));
  const b = BASE3[card.id]; if (b) return { hp: Math.round(b[0] * STAR3[s]), atk: Math.round(b[1] * STAR3[s]), spd: b[2], crit: b[3] };
  const r = TS && TS[card.id]; if (r) return { hp: r[s][0], atk: r[s][1] };
  const k = 1 + 0.08 * s; return { hp: Math.round(card.hp * k), atk: Math.round(card.atk * k) };
}
// Dernière chambre où la carte survit à 2 coups de gardien avec au moins 1 PV (0 PV = morte).
// Avec soin entre les deux coups : true = Rimuru (30 % des PV max de la carte) ; un nombre = soin fixe en PV (Seiichi 3.0 : 25 % des PV max de Seiichi).
export function twoShotRoom(_t, card, stars, heal) {
  const hp = statsAt(card, stars).hp; let last = 0;
  for (let room = 1; room <= 3000; room++) {
    const atk = towerAt(null, room).atk; let v = hp - atk; if (v <= 0) break;
    if (heal) v = Math.min(hp, v + Math.max(1, typeof heal === 'number' ? Math.round(heal) : Math.round(hp * .3)));
    v -= atk; if (v >= 1) last = room; else break;
  }
  return last;
}
const q = (a, f) => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); const i = (s.length - 1) * f, lo = Math.floor(i), hi = Math.ceil(i); return Math.round(s[lo] + (s[hi] - s[lo]) * (i - lo)); };
const r1 = v => v == null ? null : Math.round(v / 1000) * 1000;
// Même calcul que le guide des prix : médiane, bon prix (25 %), max conseillé (75 %)
// Prix aberrants (Nicolas 27/11) : une vente sous 40 % ou au-dessus de 300 % de la médiane de la période
// (0 oublié ou en trop, vente « cadeau ») ne compte ni dans la moyenne ni dans les stats. Pas de filtre sous 3 ventes.
export const PX_LO = 0.4, PX_HI = 3;
// MAJ 3.0 (Nicolas 01/12 23:34) : changement de méta, TOUTES les ventes réelles comptent dans les moyennes (plus de filtre des prix aberrants).
export function priceOk(ps) { return p => +p > 0; }
export function cleanPrices(ps) { const ok = priceOk(ps); return ps.filter(p => +p > 0 && ok(p)); }
export function priceStats(sales, card, days, offsetDays = 0) {
  const now = Date.now(), from = now - (days + offsetDays) * 864e5, to = now - offsetDays * 864e5;
  const ps = cleanPrices(sales.filter(x => x.card === card && x.ts >= from && x.ts < to).map(x => x.price));
  return { n: ps.length, med: q(ps, .5), good: r1(q(ps, .25)), max: r1(q(ps, .75)), lo: ps.length ? Math.min(...ps) : null, hi: ps.length ? Math.max(...ps) : null };
}

function findCard(cards, q) {
  const nq = ' ' + norm(q) + ' '; let best = null, bl = 0;
  for (const c of cards) {
    const base = norm(c.n.replace(/\(.*\)/, ''));
    const full = norm(c.n);
    const words = base.split(' ').filter(w => w.length > 2);
    let hit = 0;
    if (nq.includes(' ' + full + ' ')) hit = full.length + 10;
    else if (nq.includes(' ' + base + ' ')) hit = base.length + 5;
    else for (const w of words) if (nq.includes(' ' + w + ' ')) hit = Math.max(hit, w.length);
    if (/aya/.test(nq) && /ayanokouji/.test(full)) hit = Math.max(hit, 12);
    if (hit > bl) { bl = hit; best = c; }
  }
  return bl >= 4 ? best : null;
}

function cardAnswer(c, prices, stars) {
  const s = statsAt(c, stars || 0);
  const lines = [`**${c.n}** · ${c.a}${c.r ? ' · ' + c.r : ' · LR'}${c.c ? ' · ' + (ROLE[c.c] || c.c) : ''}${c.p ? ' · version éveillée' : ''}`,
    `PV ${fmt(s.hp)} · ATQ ${fmt(s.atk)}${stars ? ` (à ${stars}★)` : ' (à 0★)'}`];
  for (const t of c.t || []) lines.push(`• **${t[0]}** : ${t[1]}`);
  const p = (prices || []).find(x => norm(x.card) === norm(c.n));
  if (p) lines.push(`Prix (7 j) : médiane ${fmt(p.median)} KI · bon prix ${fmt(p.good)} · max conseillé ${fmt(p.max)}`);
  return lines.join('\n');
}

export function answer(question, kb) {
  const q = norm(question);
  if (/^(salut|bonjour|yo|hello|coucou|hey)\b/.test(q) && q.split(' ').length < 4) return "Yo ! Moi c'est Kakashi. Demande-moi une carte (« Janemba »), un calcul (« two shot Aya 3 étoiles », « chambre 650 »), un prix (« prix Makima ») ou un guide (château, prestige, salle du temps, ranked).";
  if (!q) return "Pose-moi une question sur une carte, le château, le prestige, la salle du temps, le ranked ou les prix.";
  // MAJ 3.0 : réponses directes sur les nouveaux modes.
  if (/(abysse|abyss|ulquiorra|ticket)/.test(q) && !/murcielago/.test(q)) return "**Abysse** : Ulquiorra Cifer en 3 phases (Ombre 2 000 PV, Sang 2 600 PV, Lumière 3 400 PV), 1 ticket par entrée, perdu en cas de défaite. Victoire : 10 000 KI, 1 module, 1 morceau (10 morceaux = Ulquiorra LR). Tickets : raids (1 par monde et par semaine), boutique du château (150 pièces, 6 par saison), passe de combat (10).\n\n📖 Fiche : #guide/abysse · teste ton équipe sans ticket : #guide/abysse-test";
  if (/(passe de combat|battle pass|passe premium|\bpasse\b)/.test(q)) return "**Passe de combat** (saison 1, jusqu'au 31/12) : 50 niveaux de 800 XP. Voie gratuite : 200 000 KI, 80 éclats, 50 poudres, 50 boosters, 10 tickets d'Abysse, Asuna LR (niv. 25) et Kirito LR (niv. 50). Premium (4,99 €) : surtout du KI, 20 éclats, 2 modules et des cosmétiques.\n\n📖 #guide/passe";
  if (/(éclat|eclat)/.test(q)) return "**Éclats d'étoile** : ils ne tombent **pas** dans les boosters. On les gagne en Story Difficile (1 par niveau et par semaine, 1re victoire) et Cauchemar (2), en Salle du temps (0,5 % par victoire), à la boutique du château (25 pièces l'éclat, 50 max par saison) et avec le passe de combat (80 en voie gratuite, 20 en premium).";
  if (/(salle du temps|farm ki|farmer du ki)/.test(q)) return "**Salle du temps 3.0** : gardiens fixes (1 000 PV / 90 ATQ), **+50 KI par victoire**, 1,5 % de chances de booster (garanti toutes les 50 victoires) et 0,5 % de chances d'éclat d'étoile. Pendant la **Tempête du temps** (météo du jeu, 1 h gratuite environ toutes les 5 à 15 h, ou 4 h si un joueur l'achète pour tout le serveur) : **100 KI par victoire**, 3 % de booster, garanti toutes les 17 victoires. N'importe quelle équipe de 3 LR gagne, même à 0★.\n\n📖 #guide/temps";
  if (/(module|poudre)/.test(q)) return "**Modules** : 50 poudres (ou Abysse, passe). 2 par carte : +13 % PV, +13 % ATQ, +25 % vitesse ou +25 points de critique (vitesse et critique : LR, EX, TRS). Poudres : 1 par niveau de raid et par semaine (24).\n\n📖 #guide/items";
  const cards = (kb.cards || []).filter(c => !c.r), prices = kb.prices || [];
  if (kb.twoshot && !TS) setTwoShot(kb.twoshot);
  const starM = q.match(/(\d)\s*(★|etoile|etoiles|e\b)/); const stars = starM ? Math.min(5, +starM[1]) : null;
  const card = findCard(cards, question);

  if (card && /(two shot|2 shot|deux coups|2 coups|chambre max|jusqu ou|survit|tank)/.test(q)) {
    const lines = [`**${card.n}** : dernière chambre où elle survit à 2 coups (au moins 1 % de vie)`];
    const ss = card.p ? [0] : stars != null ? [stars] : [0, 1, 2, 3, 4, 5];
    for (const s of ss) lines.push(`${card.p ? 'Prestige' : s + '★'} : chambre ${twoShotRoom(null, card, s, false)} sans soin · ${twoShotRoom(null, card, s, true)} avec 1 soin de 30 %`);
    return lines.join('\n');
  }
  if (card && /(prix|vaut|combien|cote|vendre|acheter)/.test(q)) {
    const p = prices.find(x => norm(x.card) === norm(card.n));
    return p ? `**${card.n}** sur 7 jours : médiane ${fmt(p.median)} KI (${p.sales} ventes) · bon prix ${fmt(p.good)} · prix max conseillé ${fmt(p.max)}.`
             : `Pas assez de ventes récentes de **${card.n}** pour donner un prix fiable.`;
  }
  if (card) return cardAnswer(card, prices, stars);

  const room = q.match(/chambre\s*(\d{1,4})/);
  if (room) { const t = towerAt(null, +room[1]); return `Chambre ${room[1]} : 3 gardiens à ${fmt(t.hp)} PV et ${fmt(t.atk)} ATQ chacun. Ils prennent le type du jour (3.0) : une carte qui bat ce type fait +30 %.`; }

  for (const [term, def] of kb.lexique || []) { const nt = norm(term); if (nt.length > 1 && (' ' + q + ' ').includes(' ' + nt.split(' ')[0] + ' ') && /(c est quoi|definition|veut dire|signifie|qu est ce|quoi)/.test(q)) return `**${term}** : ${def}`; }
  for (const [keys, ans] of kb.faq || []) if (keys.split('|').some(k => q.includes(norm(k)))) {
    const g = bestSection(q, { ...(kb.guides || {}), ...GUIDES3 }); return ans + (g ? `\n\n📖 ${g}` : '');
  }
  const g = bestSection(q, { ...(kb.guides || {}), ...GUIDES3 }); if (g) return g;
  for (const [term, def] of kb.lexique || []) { const nt = norm(term); if (nt.length > 2 && (' ' + q + ' ').includes(' ' + nt + ' ')) return `**${term}** : ${def}`; }
  return "Je n'ai pas trouvé de réponse sûre dans ma base. Essaie avec le nom d'une carte, « chambre 600 », « jetons prestige » ou « two shot Aya 3 étoiles ». Tu peux aussi poser ta question dans la boîte à questions de la Brigade.";
}

function bestSection(q, guides) {
  const words = q.split(' ').filter(w => w.length > 3); if (!words.length) return null;
  let best = null, bs = 0;
  for (const g of Object.values(guides || {})) for (const s of g.sections) {
    const txt = norm([g.title, s.h, ...(s.p || []), ...(s.list || [])].join(' '));
    let sc = 0; for (const w of words) if (txt.includes(w) || (w.length > 4 && txt.includes(w.slice(0, -1)))) sc += w.length > 6 ? 2 : 1;
    for (const w of words) { if (norm(g.title).includes(w)) sc += 2; if (norm(s.h).includes(w.slice(0, 5))) sc += 2; }
    if (sc > bs) { bs = sc; best = { g, s }; }
  }
  if (!best || bs < 2) return null;
  const s = best.s; const body = [...(s.p || []), ...(s.list || []).map(x => '• ' + x)].join('\n');
  return `**${best.g.title} — ${s.h}**\n${body}`;
}
// Soin 3.0 d'un soigneur (règles du jeu) : Seiichi = 25 % de SES PV max à chaque allié en vie (lui compris) ;
// Rimuru = 30 % des PV max de chaque allié (pas lui). Renvoie le soin reçu par une carte de PV max « hp ».
export const SEI_HEAL = .25, RIMURU_HEAL = .3;
export function healOn(hp, healer, healerStars) {
  if (!healer) return 0;
  if (healer.id === 3248) return Math.max(1, Math.round(statsAt(healer, healerStars || 0).hp * SEI_HEAL));
  return Math.max(1, Math.round(hp * RIMURU_HEAL));
}
// Guides 3.0 (remplacent les fiches de la base, écrites avant la MAJ 3.0) : règles relevées dans le code du jeu du 01/12/2026.
export const GUIDES3 = {
  ranked: { title: 'Ranked 3.0 : les bases pour monter', sections: [
    { h: 'Comment se joue un échange', list: ['Les deux joueurs choisissent en secret une carte prête, une action et une cible.', 'La carte la plus RAPIDE joue en premier (vitesse en combat) ; à vitesse égale, pile ou face.', 'La seconde carte joue ensuite si elle est encore debout et pas étourdie. Quand plus aucune carte n\'est prête, la manche se termine (brûlures, saignements, recharges).', 'L\'aide (assist) : une 4e carte hors de l\'équipe, 2 fois par combat. Seule sa catégorie compte : Soigneur = un allié récupère 20 % de ses PV max ; Tank = −20 % sur la prochaine attaque reçue ; Dégâts = +20 % d\'attaque pour la prochaine action ; Polyvalence = 30 % de chances d\'esquiver la prochaine attaque ; Stunner = 30 % de chances d\'étourdir un adversaire 1 tour.', 'Meilleure aide (simulations moteur 3.0) : un Soigneur. Avec Yhwach + Alucard + Janemba : 98 % au lieu de 88 % sans aide ; avec Janemba + Seiichi + Boros SF : 47 % au lieu de 29 % contre les compos fortes. Appelle-la quand un allié passe sous 50 % de ses PV.'] },
    { h: 'Construire une équipe', list: ['Une seule carte par catégorie de technique : Dégâts, Polyvalence, Tank, Soigneur, Stunner. Janemba et Ayanokouji sont Polyvalence.', 'Les types peuvent se répéter : Feu > Plante > Eau > Roche > Feu, et Ombre > Sang > Lumière > Ombre.', 'Seiichi (Soigneur) : SUZAKU rend à chacun 25 % des PV max de Seiichi ; il revient une fois à 30 % de ses PV ; ses attaques ne peuvent pas être esquivées.', 'Les étoiles donnent +1 / +3 / +5 / +7 / +10 % (1★ à 5★).'] },
    { h: 'En combat', list: ['Achève en priorité l\'ennemi tuable en un coup : la vitesse décide qui frappe le premier.', 'Ne gaspille pas un contrôle sur une carte protégée (esquives de Janemba ou Goku, voile du Haki de Xebec, Miroir de Lelouch qui renvoie le coup).', 'Lelouch : le premier adversaire qui l\'attaque se frappe lui-même (une fois par adversaire).', 'Ne quitte jamais un match en cours : c\'est une défaite.'] },
    { h: 'Compos qui marchent (simulations moteur 3.0, à 5★)', list: ['Garou (Cosmic) + Aizen + Lelouch : la plus forte mesurée.', 'Sans Garou : Aizen + Lelouch + Alucard.', 'Yhwach + Alucard + Janemba : très solide contre la méta.', 'Janemba + Seiichi + Boros Second Form : dégâts, soin et canon de zone.'] },
  ] },
  temps: { title: 'Salle du temps 3.0', sections: [
    { h: 'Ce qui a changé', list: ['Les 3 gardiens sont fixes : 1 000 PV et 90 d\'attaque chacun, quelle que soit ton équipe.', '+50 KI par victoire, 1,5 % de chances de booster (garanti toutes les 50 victoires) et 0,5 % de chances d\'éclat d\'étoile.', 'Tempête du temps (météo du jeu) : 100 KI par victoire, 3 % de booster, garanti toutes les 17 victoires. Gratuite 1 h environ toutes les 5 à 15 h, ou 4 h quand un joueur l\'achète pour tout le serveur.', 'Le jeu enregistre chaque combat auprès du serveur : une équipe qui tue vite les 3 gardiens fait plus de victoires par minute.'] },
    { h: 'Quelle équipe', list: ['N\'importe quelle équipe qui tue 3 gardiens à 1 000 PV en peu de coups : des cartes à forte attaque ou à dégâts de zone.', 'Plus besoin de l\'ancienne équipe Vegeta + Communes : les gardiens ne s\'adaptent plus à ton équipe.'] },
  ] },
  chateau: { title: 'Château 3.0', sections: [
    { h: 'Ce qui a changé', list: ['Type du jour : les cartes du bon type font +30 %, celles du mauvais type −30 %.', 'Chaque étage rapporte 10 + (étage ÷ 5) pièces pour la boutique de saison : ticket d\'Abysse 150 (6 max), éclat d\'étoile 25 (50 max), reset de module 100 (6 max).', 'L\'ordre de jeu suit la vitesse des cartes.', 'Saison 4 : les records sont repartis de 0.'] },
  ] },
};
