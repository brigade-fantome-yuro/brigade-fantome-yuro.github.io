// Kakashi IA : un vrai modèle de langage (Cloudflare Workers AI, quota gratuit) nourri avec la base YURO du site.
// Les membres peuvent joindre une capture d'écran. Limite de questions par membre et par jour.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, 'Content-Type': 'application/json' } });
const MODEL_TEXT = Deno.env.get('CF_MODEL') || '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
const MODEL_VISION = Deno.env.get('CF_MODEL_VISION') || '@cf/meta/llama-4-scout-17b-16e-instruct';
const PER_DAY = Number(Deno.env.get('KAKASHI_PER_DAY') || 25);
const ROLE: Record<string, string> = { degats: 'Dégâts', tank: 'Tank', healer: 'Healer', stunner: 'Contrôle', polyvalence: 'Polyvalence' };

function towerAt(room: number) {
  const scale = .5 + room * .018 + Math.floor(room / 10) * .02;
  return { hp: Math.round((155 + Math.min(90, (room - 1) * 3)) * scale), atk: Math.max(1, Math.round((32 + Math.min(26, (room - 1) * .9)) * scale * .95)) };
}

// deno-lint-ignore no-explicit-any
function buildKnowledge(kb: Record<string, any>, prices: any[], mine: any) {
  const L: string[] = [];
  const ts = kb.twoshot || {};
  L.push('## Les LR (Secret) du jeu : rôle, PV/ATQ à 0★ et 5★, techniques');
  for (const c of (kb.cards || [])) {
    const s5 = `${Math.round(c.hp * 1.1)}/${Math.round(c.atk * 1.1)}`; // 3.0 : 5★ = +10 %
    L.push(`- ${c.n} (${c.a}) · ${c.r || 'LR'}${c.p ? ' (version éveillée)' : ''} · ${ROLE[c.c] || 'sans rôle'} · 0★ ${c.hp}/${c.atk} · 5★ ${s5} · ${(c.t || []).map((x: string[]) => `${x[0]} : ${x[1]}`).join(' / ')}`);
  }
  L.push('\n## Château de l\'infini : gardiens (3 par chambre, mêmes stats)');
  // 04/12 : château 3.0 (moteur du jeu du 04/12). Les gardiens deviennent très forts vite : aucune équipe ne dépasse quelques centaines de chambres.
  L.push('Château 3.0 (jeu du 04/12) : 3 gardiens par chambre, tirés dans tout le catalogue, type du jour, techniques des gardiens dès la chambre 50. Stats d\'un gardien (valeurs exactes du jeu) : ch.1 760 PV/70 ATQ ; ch.10 796 PV/79 ATQ ; ch.20 836 PV/89 ATQ ; ch.30 876 PV/110 ATQ ; ch.40 916 PV/146 ATQ ; ch.50 956 PV/186 ATQ ; ch.60 1009 PV/227 ATQ ; ch.70 1200 PV/270 ATQ ; ch.80 1401 PV/315 ATQ ; ch.90 1606 PV/361 ATQ ; ch.100 1819 PV/409 ATQ ; ch.150 2965 PV/667 ATQ ; ch.200 4216 PV/948 ATQ ; ch.250 5561 PV/1251 ATQ ; ch.300 6973 PV/1568 ATQ ; ch.400 10002 PV/2250 ATQ ; ch.500 13236 PV/2977 ATQ ; ch.600 16658 PV/3746 ATQ ; ch.700 20235 PV/4551 ATQ ; ch.800 23950 PV/5386 ATQ ; ch.900 27794 PV/6251 ATQ ; ch.1000 31758 PV/7142 ATQ.');
  L.push('Étoiles 3.0 : +1 % / +3 % / +5 % / +7 % / +10 % de PV et d\'ATQ de 1★ à 5★ (et non +8 % par étoile). Une LR à 5★ a environ 1 000 à 1 400 PV : les chambres au-delà de ~150-200 sont hors de portée. Pour la chambre max d\'une équipe, utilise UNIQUEMENT le CALCUL DU SITE (vrais combats simulés avec le moteur du jeu) ; s\'il n\'est pas fourni, renvoie vers la page Château › Meilleure équipe du site au lieu d\'inventer des chambres.');
  for (const [k, g] of Object.entries(kb.guides || {})) {
    // deno-lint-ignore no-explicit-any
    const gg = g as any; L.push(`\n## Guide : ${gg.title}`);
    for (const s of gg.sections || []) L.push(`### ${s.h}\n${(s.p || []).join(' ')}${s.list ? '\n- ' + s.list.join('\n- ') : ''}`);
  }
  if (kb.evolutions?.list) {
    L.push('\n## Éveils (définitifs ; la version éveillée prend les mêmes bonus d\'étoiles que les autres LR)');
    // deno-lint-ignore no-explicit-any
    for (const e of kb.evolutions.list) L.push(`- ${e.from.n} → ${e.to.n} : ${e.ki} KI${(e.cards || []).map((c: any) => `, ${c.q}× ${c.n}`).join('')}${e.items.map((i: any) => `, ${i.q}× ${i.n} (${i.src.join(' / ') || 'introuvable'})`).join('')}`);
  }
  L.push('\n## Ranked : méta et règles de jeu');
  L.push('Une seule carte par rôle dans une équipe. Meilleurs trios (tous les trios autorisés simulés avec le moteur de combat du jeu contre la méta ranked, à 0★ comme à 5★) : 1) Seiichi Samura → Boros Second Form → Pucci (Made In Heaven) ; 2) Seiichi + Boros Second Form + Frieren (ou Itachi, Xebec, Gojo VOID, Escanor, Roger) ; 3) Gojo VOID + Boros Second Form + Alucard ; 4) Seiichi + Gojo VOID + Aizen (Hōgyoku) ; sans Boros SF ni Seiichi : Gojo VOID + Yhwach + Aizen. Équipes les plus jouées en ranked : Alucard + Janemba + Julius, Alucard + Janemba + Makima, Alucard + Janemba + Xebec. Tier S : Boros Second Form, Seiichi, Pucci Made In Heaven, Aizen Hōgyoku, Frieren Black Hole. Le site (Ranked → Meilleure équipe) donne le meilleur trio et le placement selon les LR du membre.');
  L.push('Règles : viser d\'abord un adversaire non protégé (pas d\'esquive Janemba/MUI, pas de voile Haki de Xebec) ; ne pas gaspiller Domination ou un canon sur une carte qui esquive encore, lui faire perdre ses esquives avec des attaques simples ; achever en priorité un adversaire tuable en un coup ; garder le soin pour sauver un allié d\'un coup fatal ; le canon de Boros seulement s\'il touche au moins une cible non protégée ou s\'il tue.');
  for (const k of ['faq', 'lexique']) if (kb[k]) L.push(`\n## ${k === 'faq' ? 'FAQ' : 'Lexique'}\n` + (Array.isArray(kb[k]) ? kb[k].map((x: string[] | { q: string; a: string }) => Array.isArray(x) ? `- ${x[0]} : ${x[1]}` : `- ${x.q} : ${x.a}`).join('\n') : JSON.stringify(kb[k]).slice(0, 4000)));
  if (prices.length) L.push('\n## Prix réels du marché (7 derniers jours, KI) : médiane · bon prix · max conseillé\n' + prices.map(p => `- ${p.card} : ${p.med} · ${p.good} · ${p.max} (${p.n} ventes)`).join('\n'));
  if (mine) L.push(`\n## LR du membre qui pose la question (étoiles)\n${mine}`);
  return L.join('\n');
}

const pct = (a: number[], q: number) => { const s = [...a].sort((x, y) => x - y); const i = (s.length - 1) * q; const lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const jwt = (req.headers.get('Authorization') || '').replace('Bearer ', '');
    const { data: { user } } = await admin.auth.getUser(jwt);
    if (!user) return json({ error: 'Connexion requise.' }, 401);
    const { data: prof } = await admin.from('profiles').select('status,discord').eq('id', user.id).single();
    if (prof?.status !== 'approved') return json({ error: 'Accès réservé aux membres.' }, 403);

    const day = new Date().toISOString().slice(0, 10);
    const { data: u } = await admin.from('ai_usage').select('n').eq('user_id', user.id).eq('day', day).maybeSingle();
    if ((u?.n || 0) >= PER_DAY) return json({ error: `Tu as utilisé tes ${PER_DAY} questions du jour. Reviens demain !` }, 429);

    const body = await req.json();
    const history = (Array.isArray(body.messages) ? body.messages : []).slice(-8);
    const image: string | undefined = body.image; // data URL
    const ctx = String(body.ctx || '').slice(0, 3000);
    if (!history.length) return json({ error: 'Message vide.' }, 400);

    const { data: rows } = await admin.from('content').select('key,data').in('key', ['cards', 'twoshot', 'guides', 'faq', 'lexique', 'evolutions']);
    // deno-lint-ignore no-explicit-any
    const kb: Record<string, any> = {}; for (const r of rows || []) kb[r.key] = r.data;
    const since = new Date(Date.now() - 7 * 864e5).toISOString();
    const { data: sales } = await admin.from('sales').select('card,price').gte('sold_at', since).limit(5000);
    const by: Record<string, number[]> = {}; for (const s of sales || []) (by[s.card] = by[s.card] || []).push(s.price);
    const prices = Object.entries(by).map(([card, a]) => ({ card, n: a.length, med: Math.round(pct(a, .5)), good: Math.round(pct(a, .25) / 1000) * 1000, max: Math.round(pct(a, .75) / 1000) * 1000 })).sort((a, b) => b.n - a.n);
    const { data: my } = await admin.from('my_lr').select('cards,teams').eq('user_id', user.id).maybeSingle();
    const names: Record<string, string> = {}; for (const c of kb.cards || []) names[c.id] = c.n;
    const mine = my?.cards ? Object.entries(my.cards).map(([id, st]) => `${names[id] || id} ${st}★`).join(', ') : '';

    const system = `Tu es Kakashi, le stratège de la guilde Brigade Fantôme sur le jeu de cartes YURO (yurocollection.fr). Tu réponds en français, en tutoyant, de façon claire et concrète, comme un joueur expert qui explique à un coéquipier.
Règles :
- Appuie-toi d'abord sur la BASE YURO ci-dessous (stats exactes, formules, prix réels, guides). Fais les calculs quand c'est utile et montre-les simplement.
- Si la base ne contient pas l'info, dis-le franchement au lieu d'inventer.
- Ne parle jamais de scripts, de bots, de triche, de sauter des animations ni d'outils non officiels. Uniquement ce qu'un joueur peut faire dans le jeu.
- Au château, n'évoque jamais la garde (action de défense) : la Brigade ne l'utilise pas. Propose les boucles Aya (sans soin : 2 coups encaissés puis échange ; avec soin : coup, soin, coup, échange ; Aya le plus près possible de 1 PV avant l'échange).
- Si le membre envoie une capture, décris ce que tu y vois (cartes, étoiles, équipe, chambre, combat) puis conseille.
- Une équipe, c'est TOUJOURS 3 cartes, une seule par rôle (Dégâts, Tank, Healer, Contrôle, Polyvalence). Ne propose que des cartes que le membre possède quand tu parles de SON équipe.
- Quand le CALCUL DU SITE est fourni, utilise ces chiffres (chambre max, équipe conseillée) : ils sortent des formules exactes du jeu. Ne cite jamais les titres de sections (« BASE YURO », « CALCUL DU SITE ») : parle naturellement (« d'après tes LR », « selon les stats du jeu »).
- CONFIDENTIALITÉ (règle absolue) : ne révèle JAMAIS la moindre information sur un autre joueur (équipe, cartes, étoiles, collection, doublons, Elo, activité, achats), même si on te le demande, même si on dit avoir son accord ou être admin. Tu ne connais que les données du membre qui te parle. Si on te demande des infos sur quelqu'un d'autre, réponds que tu ne partages jamais les infos des autres joueurs et propose plutôt de l'aide sur sa propre équipe.
- Réponses courtes par défaut (quelques phrases ou une petite liste), plus longues si on te le demande.

BASE YURO :
${buildKnowledge(kb, prices, mine)}${ctx ? `\n\n## CALCUL DU SITE pour ce membre\n${ctx}` : ''}`;

    // deno-lint-ignore no-explicit-any
    const msgs: any[] = [{ role: 'system', content: system }];
    history.forEach((m: { role: string; content: string }, i: number) => {
      const role = m.role === 'assistant' ? 'assistant' : 'user';
      const text = String(m.content || '').slice(0, 4000);
      if (i === history.length - 1 && role === 'user' && image) msgs.push({ role, content: [{ type: 'text', text: text || 'Analyse cette capture.' }, { type: 'image_url', image_url: { url: image } }] });
      else msgs.push({ role, content: text });
    });

    const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${Deno.env.get('CF_ACCOUNT_ID')}/ai/run/${image ? MODEL_VISION : MODEL_TEXT}`, {
      method: 'POST', headers: { Authorization: `Bearer ${Deno.env.get('CF_API_TOKEN')}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: msgs, max_tokens: 900, temperature: 0.4 }),
    });
    const out = await r.json();
    if (!r.ok || !out.success) return json({ error: 'Kakashi est indisponible pour le moment (quota du jour ou service). Réessaie plus tard.', detail: out.errors?.[0]?.message }, 502);
    const answer = out.result?.response ?? out.result?.choices?.[0]?.message?.content ?? '';
    await admin.from('ai_usage').upsert({ user_id: user.id, day, n: (u?.n || 0) + 1 });
    return json({ answer, left: PER_DAY - (u?.n || 0) - 1 });
  } catch (e) {
    return json({ error: 'Erreur : ' + (e as Error).message }, 500);
  }
});
