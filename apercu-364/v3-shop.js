// Brigade Fantôme : page « Boutiques & quoi acheter pour progresser » (MAJ 3.0 de YURO).
// Prix et taux relevés dans le code du jeu 3.0 (01/12/2026) : packs, ECO.shop, towerCoinFor, PRESTIGE, cadres et titres.
import { tile, tiles, bars, sec, hero, PORTRAIT } from './v3-viz.js';
import { castleShopBlock, bindCastleShop } from './v3-buy.js?v=364p';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Number(n).toLocaleString('fr-FR');
const pct = v => String(v).replace('.', ',') + ' %';

// Boutique du château (ECO.shop) : prix en pièces de la Tour, maximum par saison.
export const TOWER_SHOP = [
  { k: 'ticket', label: "Ticket d'Abysse", pl: "tickets d'Abysse", p: 150, max: 6, why: '1 entrée en Abysse = 1 module par victoire (+13 % PV ou ATQ, +25 % vitesse ou +25 crit).' },
  { k: 'shard', label: "Éclat d'étoile", pl: "éclats d'étoile", p: 25, max: 50, why: '10 éclats = 1 étoile. En 3.0, 5★ ne donne que +10 % de stats au total.' },
  { k: 'reset', label: 'Reset de module', pl: 'resets de module', p: 100, max: 6, why: 'Retire les modules d\'une carte (ils sont perdus). Utile seulement si un module est mal placé.' },
];
// Pièces gagnées pour un record de saison (towerCoinFor) : chaque chambre f rapporte 10 + floor(f/5).
export function towerCoins(best) { let s = 0; for (let f = 1; f <= Math.max(0, Math.floor(best)); f++) s += 10 + Math.floor(f / 5); return s; }

// Boosters (packs du jeu) : prix en KI et taux par carte.
const PACKS = [
  { n: 'Multivers', price: '100 KI (gratuit toutes les 10 min)', w: { Commun: 67.99599, Rare: 24, 'Épique': 6.5, 'Légendaire': 1.4, Mythique: 0.1, Secret: 0.004 } },
  { n: 'Éclipse', price: '1 000 KI', w: { 'Épique': 93.30999, 'Légendaire': 6, Mythique: 0.6, Secret: 0.09 } },
  { n: 'Shōnen / Shōjo / Isekai', price: '500 KI', w: { Commun: 67.99599, Rare: 24, 'Épique': 6.5, 'Légendaire': 1.4, Mythique: 0.1, Secret: 0.004 }, note: 'Mêmes taux que Multivers, mais uniquement les séries de la catégorie.' },
  { n: 'Prestige', price: '15 tokens (2 par semaine)', w: { Mythique: 85, Secret: 15 }, note: '3 cartes, Mythique minimum.' },
];
const COSM = [
  ['Cadres de profil', '200 000 à 2 000 000 KI (Abysse, Sakura, Foudre, Éclipse, Nébuleuse, Dragon d’or, Prisme, Divin…)'],
  ['Titres', 'à partir de 10 000 KI'],
];
const SALE = { Commun: 1, Rare: 4, 'Épique': 18, 'Légendaire': 70, Mythique: 280, Secret: 1100 };


export function shopPage(m) {
  m.innerHTML = `<div class="v3">${hero({ eyebrow: 'Boutiques · MAJ 3.0', title: 'Boutiques', lead: 'Prix et taux exacts. Que faire de tes récompenses : <a href="#guide/acheter">Quoi acheter ? →</a>', jp: '商店', img: PORTRAIT.ishtar, tag: 'Prix' })}
  ${sec('Boutique du château', 'Les 3 objets', tiles(TOWER_SHOP.map(x => [x.k === 'shard' ? 'shard' : x.k === 'ticket' ? 'ticket' : 'cycle', x.p, `pièces · <b>${esc(x.label)}</b> · max ${x.max} par saison`, x.k === 'shard' ? '#ffe27a' : x.k === 'ticket' ? '#2fd39a' : '#9a6bff'])))}
  ${castleShopBlock('sh')}
  ${sec('Boosters', 'Prix et taux', `<div class="vz-tiles">${PACKS.map(p => tile('gift', esc(p.price.split(' (')[0]), `<b>${esc(p.n)}</b>${p.price.includes('(') ? ' · ' + esc(p.price.replace(/^[^(]*\(/, '').replace(/\)$/, '')) : ''}<br>LR ${pct(p.w.Secret || 0)} · Mythique ${pct(p.w.Mythique || 0)}`, p.n === 'Prestige' ? '#ffe27a' : p.n === 'Éclipse' ? '#c291ff' : '#63cfff', false)).join('')}</div><p class="note">Taux par carte. Éclipse : LR garantie à 500 000 KI dépensés sans LR. Tokens Prestige : 3 exemplaires LR recyclés = 1 token, 1 Transcendant = 2.</p>`)}
  ${sec('Doublons', 'Revente au jeu', tiles(Object.entries(SALE).map(([r, v]) => ['card', fmt(v), `KI pour un exemplaire <b>${r === 'Secret' ? 'LR' : esc(r)}</b>`, r === 'Secret' ? '#ff3b54' : '', r === 'Secret'])))}
  ${sec('Cosmétiques', 'Pour le style seulement', tiles([['star', '200 000 à 2 M', 'KI pour un <b>cadre de profil</b>'], ['book', '10 000+', 'KI pour un <b>titre</b>'], ['lock', '0 %', 'd\'effet en combat']]))}</div>`;
  bindCastleShop(m, 'sh');
}
