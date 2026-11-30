// Cinématique d'évolution, reproduite d'après celle du jeu (vidéos de Nicolas, 29/11) :
// la carte de départ apparaît, les ingrédients volent vers elle, des anneaux pulsent, la carte s'illumine et se fend de lumière,
// flash, la carte évoluée apparaît avec une onde de choc et des rayons, un reflet la traverse, puis « 進化 · ÉVEIL RÉUSSI ».
// Couleur de la cinématique = rareté d'arrivée : UR violet, LR rouge, Transcendant blanc. Chaîne possible (SSR → UR → UR évoluée).
// Cartes : { n: nom, a: anime, r: 'E'|'L'|'M'|'S'|'T', hp, img }.

const PAINT = {
  E: 'linear-gradient(140deg,#d490ff 0%,#a64fff 30%,#7332d6 65%,#b66cff 100%)',
  L: '#f5ce65',
  M: 'conic-gradient(from -45deg at 50% 50%,#ff6268 0deg,#ffbf48 90deg,#62d9d7 150deg,#bd35f1 210deg,#8255ff 270deg,#63e5b0 305deg,#ff6268 360deg)',
  S: '#ff414e',
  T: 'conic-gradient(from 30deg,#fff,#79efff,#8176ff,#fff,#ffd6f3,#a1fcff,#fff)'
};
const RC = { E: '#a657ff', L: '#f5ce65', M: '#c282ff', S: '#ff414e', T: '#f4f4ff' };
const RNAME = { E: 'Épique', L: 'Légendaire', M: 'Mythique', S: 'Secret', T: 'Transcendant' };
const CODE = { E: 'SR', L: 'SSR', M: 'UR', S: 'LR', T: 'TRS' };
const KANJI = { E: '傑', L: '伝', M: '神', S: '秘', T: '超' };
// Couleur de l'effet selon la rareté d'arrivée (le jeu : violet pour une UR ; LR = code couleur LR)
const FX = { L: ['#f5ce65', '#fff3c4'], M: ['#a96bff', '#e6d4ff'], S: ['#ff2d55', '#ffd0d8'], T: ['#bfe9ff', '#ffffff'], E: ['#a657ff', '#e6d4ff'] };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

import { evoStepSfx } from './cine-sfx.js?v=1';
export const STEP_MS = 4300, HOLD_MS = 1300;
export const evoMs = n => n * STEP_MS + HOLD_MS;

// Face de carte du jeu (même balisage que les cartes du jeu, styles dans card-face.css)
export function faceHTML(c) {
  const r = c.r, rc = RC[r];
  return `<div class="portrait-card anime-card-frame" style="--r:${rc}"><span class="tcg-card-border" data-rarity="${RNAME[r]}" style="background:${PAINT[r]}" aria-hidden="true"></span><span class="tcg-card-portrait"><img src="${esc(c.img)}" alt="" loading="lazy" decoding="async" draggable="false" width="300" height="430"></span><span class="tcg-card-shade" aria-hidden="true"></span><span class="cf3"><span class="cf3-tag" data-rarity="${RNAME[r]}" data-rarity-plain style="--tag:${PAINT[r]};--tag-c:${rc}"><b lang="ja" aria-hidden="true">${KANJI[r]}</b><i>${CODE[r]}</i></span><span class="cf3-top">${c.id != null ? `<small class="cf3-serial">#${esc(String(c.id))}</small>` : ''}${c.hp ? `<span class="tcg-card-hp cf3-hp"><small>PV</small><b>${c.hp}</b></span>` : ''}</span><span class="tcg-card-header cf3-cap"><strong class="tcg-card-name cf3-name">${esc(c.n)}</strong><i class="cf3-rule" aria-hidden="true"></i><span class="cf3-row"><span class="tcg-card-series cf3-series">${esc(c.a || '')}</span><span class="card-evolution-stars">${'<i class="lit">★</i>'.repeat(c.st ?? 5)}${'<i>★</i>'.repeat(5 - (c.st ?? 5))}</span></span></span></span><span class="yuro-card-material" data-material-rarity="${RNAME[r]}" aria-hidden="true"><span class="yuro-material-shine"></span><span class="yuro-material-relief"></span><span class="yuro-material-glare"></span></span></div>`;
}

let cssDone = false;
export function css() {
  if (cssDone) return; cssDone = true;
  if (!document.querySelector('link[href*="card-face.css"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'card-face.css?v=2'; document.head.appendChild(l); }
  const s = document.createElement('style');
  s.textContent = `
.evc{position:absolute;inset:0;overflow:hidden;container-type:size;display:grid;place-items:center;background:radial-gradient(circle at 50% 46%,#1c1424 0%,#0b080f 55%,#050307 100%);z-index:6;font-family:Outfit,system-ui,sans-serif;--fx:#a96bff;--fx2:#e6d4ff}
.evc *{box-sizing:border-box}
.evc-stage{position:relative;width:min(58cqw,260px,calc(46cqh * .717));aspect-ratio:330/460;margin-top:-20cqh}
.evc-rays{position:absolute;left:50%;top:50%;width:340%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;opacity:0;background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--fx) 34%,transparent) 0deg 4deg,transparent 4deg 13deg);-webkit-mask:radial-gradient(circle,#000 8%,transparent 62%);mask:radial-gradient(circle,#000 8%,transparent 62%);animation:evcSpin 24s linear infinite;pointer-events:none}
.evc-glow{position:absolute;left:50%;top:50%;width:230%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--fx) 40%,transparent) 0%,transparent 60%);opacity:.0;transition:opacity .5s;pointer-events:none}
.evc-ring{position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:2px solid var(--fx);box-shadow:0 0 18px var(--fx),inset 0 0 18px color-mix(in srgb,var(--fx) 60%,transparent);opacity:0;pointer-events:none}
.evc-ring.go{animation:evcRing 1.5s cubic-bezier(.2,.7,.3,1) forwards}
.evc-shock{position:absolute;left:50%;top:50%;width:120%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:14px solid rgba(255,255,255,.55);filter:blur(2px);opacity:0;pointer-events:none}
.evc-shock.go{animation:evcShock .9s ease-out forwards}
.evc-card{position:absolute;inset:0;container-type:inline-size;transition:transform .5s cubic-bezier(.2,1.2,.3,1),filter .7s}
.evc-card>.portrait-card{position:absolute;inset:0;width:100%!important;height:100%!important;aspect-ratio:auto!important;pointer-events:none}
.evc-card.in{animation:evcIn .45s cubic-bezier(.2,1.1,.3,1) both}
.evc-card.charge{transform:scale(1.045);filter:brightness(1.25) saturate(.8)}
.evc-tint{position:absolute;inset:0;border-radius:5.3%;background:linear-gradient(160deg,color-mix(in srgb,var(--fx2) 75%,transparent),color-mix(in srgb,var(--fx) 55%,transparent));mix-blend-mode:screen;opacity:0;transition:opacity .7s;pointer-events:none;z-index:8}
.evc-card.charge .evc-tint{opacity:.55}
.evc-cracks{position:absolute;inset:-4%;width:108%;height:108%;z-index:9;pointer-events:none;filter:drop-shadow(0 0 4px #fff) drop-shadow(0 0 10px var(--fx))}
.evc-cracks line{stroke:#fff;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:var(--l);stroke-dashoffset:var(--l)}
.evc-cracks.go line{animation:evcCrack .32s ease-out forwards}
.evc-glare{position:absolute;inset:0;border-radius:5.3%;overflow:hidden;pointer-events:none;z-index:9}
.evc-glare::before{content:"";position:absolute;inset:-20% -60%;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.75) 48%,rgba(255,255,255,.15) 54%,transparent 62%);transform:translateX(-80%)}
.evc-glare.go::before{animation:evcGlare .8s ease-in-out forwards}
.evc-tok{position:absolute;left:50%;top:50%;width:13%;aspect-ratio:1;margin:-6.5% 0 0 -6.5%;border-radius:22%;background:linear-gradient(145deg,#2a2335,#14101b);border:1.5px solid color-mix(in srgb,var(--fx2) 70%,transparent);box-shadow:0 0 12px var(--fx);display:grid;place-items:center;color:var(--fx2);font-size:clamp(9px,3.4cqw,15px);opacity:0;pointer-events:none;z-index:7}
.evc-flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 44%,#fff 0%,var(--fx2) 40%,color-mix(in srgb,var(--fx) 70%,#fff) 100%);opacity:0;pointer-events:none;z-index:12}
.evc-flash.go{animation:evcFlash .75s ease-out forwards}
.evc-cap{position:absolute;left:0;right:0;bottom:7%;text-align:center;padding:0 12px;opacity:0;transform:translateY(10px);transition:opacity .45s,transform .45s;z-index:11}
.evc-cap.on{opacity:1;transform:none}
.evc-cap small{display:block;font:800 clamp(8px,2.6cqmin,12px) "Chakra Petch",Outfit,sans-serif;letter-spacing:3px;color:#e8c46a;margin-bottom:4px}
.evc-cap b{display:block;font:800 clamp(15px,5.2cqmin,30px) Outfit,sans-serif;color:#fff;text-shadow:0 2px 18px rgba(0,0,0,.6);line-height:1.1}
.evc-cap span{display:block;margin-top:4px;font-size:clamp(9px,2.6cqmin,13px);color:#a8a0b4}
.evc-who{position:absolute;top:10px;left:0;right:0;text-align:center;font:800 12px Outfit,sans-serif;letter-spacing:2px;color:var(--fx2);z-index:11;text-shadow:0 0 10px var(--fx)}
@keyframes evcSpin{to{rotate:1turn}}
@keyframes evcIn{from{opacity:0;transform:scale(.86)}}
@keyframes evcRing{0%{opacity:0;transform:scale(.55)}25%{opacity:.95}100%{opacity:0;transform:scale(1.9)}}
@keyframes evcShock{0%{opacity:.95;transform:scale(.7)}100%{opacity:0;transform:scale(2.6);border-width:2px}}
@keyframes evcCrack{to{stroke-dashoffset:0}}
@keyframes evcGlare{to{transform:translateX(80%)}}
@keyframes evcFlash{0%{opacity:0}18%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.evc-rays{animation:none}}
`;
  document.head.appendChild(s);
}

// Lignes de lumière qui fendent la carte (comme dans le jeu : longues diagonales qui se croisent)
const CRACKS = [[8, 30, 92, 62], [20, 96, 70, 4], [96, 18, 6, 78], [40, 0, 62, 100], [0, 52, 100, 40], [78, 100, 30, 10]];
const crackSVG = () => `<svg class="evc-cracks" viewBox="0 0 100 100" preserveAspectRatio="none">${CRACKS.map(([a, b, c, d], i) => { const l = Math.hypot(c - a, d - b).toFixed(1); return `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" style="--l:${l};animation-delay:${i * 70}ms"/>`; }).join('')}</svg>`;

// Joue la cinématique dans host (position relative ou absolue). steps = [{from, to}, ...]. Renvoie une promesse terminée à la fin.
export function evoCine(host, steps, opts = {}) {
  css();
  const el = document.createElement('div'); el.className = 'evc';
  el.innerHTML = `${opts.who ? `<div class="evc-who">${esc(opts.who)}</div>` : ''}<div class="evc-rays"></div><div class="evc-stage"><div class="evc-glow"></div><div class="evc-ring"></div><div class="evc-ring"></div><div class="evc-ring"></div><div class="evc-shock"></div><div class="evc-card face"></div></div><div class="evc-flash"></div><div class="evc-cap"></div>`;
  host.appendChild(el);
  const $ = s => el.querySelector(s), card = $('.evc-card'), stage = $('.evc-stage'), timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const setCard = c => { card.innerHTML = faceHTML(c) + '<div class="evc-tint"></div>' + crackSVG() + '<div class="evc-glare"></div>'; };
  const fx = c => { const [a, b] = FX[c.r] || FX.M; el.style.setProperty('--fx', a); el.style.setProperty('--fx2', b); };
  steps.forEach((s, i) => {
    const t0 = i * STEP_MS;
    at(t0, () => {
      fx(s.to); $('.evc-cap').classList.remove('on');
      if (opts.audio) evoStepSfx(opts.audio, s.to.r);   // bruitages (Nicolas 30/11)
      if (i === 0) { setCard(s.from); card.classList.remove('in'); void card.offsetWidth; card.classList.add('in'); }
      $('.evc-rays').style.transition = 'opacity .6s'; $('.evc-rays').style.opacity = i ? '.55' : '0'; $('.evc-glow').style.opacity = '.35';
    });
    // ingrédients qui volent vers la carte
    at(t0 + 380, () => {
      const glyph = ['◆', '✦', '⬢', '❖'];
      for (let k = 0; k < 4; k++) {
        const t = document.createElement('div'); t.className = 'evc-tok'; t.textContent = glyph[k];
        const ang = (k / 4) * Math.PI * 2 + 0.6, R = 115 + (k % 2) * 25;
        stage.appendChild(t);
        t.animate([
          { opacity: 0, transform: `translate(${Math.cos(ang) * R}%, ${Math.sin(ang) * R * 0.9}%) scale(.6)` },
          { opacity: 1, transform: `translate(${Math.cos(ang + .9) * R * .9}%, ${Math.sin(ang + .9) * R * .8}%) scale(1)`, offset: .35 },
          { opacity: 1, transform: `translate(${Math.cos(ang + 1.8) * 60}%, ${Math.sin(ang + 1.8) * 70}%) scale(.9)`, offset: .75 },
          { opacity: 0, transform: 'translate(0,0) scale(.2)' }
        ], { duration: 1150 + k * 120, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'forwards' });
        setTimeout(() => t.remove(), 1700 + k * 120);
      }
    });
    // anneaux qui pulsent autour de la carte
    el.querySelectorAll('.evc-ring').forEach((r, k) => at(t0 + 700 + k * 380, () => { r.classList.remove('go'); void r.offsetWidth; r.classList.add('go'); }));
    // la carte s'illumine puis se fend de lumière
    at(t0 + 1750, () => card.classList.add('charge'));
    at(t0 + 1900, () => card.querySelector('.evc-cracks')?.classList.add('go'));
    // flash, nouvelle carte, onde de choc, rayons
    at(t0 + 2550, () => { const f = $('.evc-flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); });
    at(t0 + 2700, () => {
      setCard(s.to); card.classList.remove('charge'); card.style.transform = 'scale(1.08)';
      requestAnimationFrame(() => requestAnimationFrame(() => { card.style.transform = ''; }));
      const sh = $('.evc-shock'); sh.classList.remove('go'); void sh.offsetWidth; sh.classList.add('go');
      $('.evc-rays').style.opacity = '1'; $('.evc-glow').style.opacity = '.7';
      opts.onReveal?.(s.to, i);
    });
    at(t0 + 3150, () => card.querySelector('.evc-glare')?.classList.add('go'));
    at(t0 + 3300, () => {
      const cap = $('.evc-cap');
      cap.innerHTML = `<small>進化 · ÉVEIL RÉUSSI</small><b>${esc(s.to.n)}</b><span>${esc(s.from.n)} a révélé sa véritable forme.</span>`;
      cap.classList.add('on');
    });
  });
  const total = evoMs(steps.length);
  return new Promise(res => at(total, () => { if (!opts.keep) el.remove(); res(); })).finally(() => timers.forEach(clearTimeout));
}
