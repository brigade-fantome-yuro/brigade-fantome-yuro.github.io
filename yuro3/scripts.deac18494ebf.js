'use strict';
globalThis.__yuroBundleError||=function(e,f){try{if(typeof reportError==='function')reportError(e);else console.error('['+f+']',e);}catch(_){}};
/* salle-temps.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=v=>Number(v||0).toLocaleString('fr-FR');
 const ICO={hp:'assets/ui/ico-hp2.webp',atk:'assets/ui/ico-atk3.webp',ki:'assets/ki-orb.webp',pack:'assets/ui/pack-multivers.webp'};
 const BACK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/></svg>';
 const ARROW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg>';
 function data(){
  const f=typeof farmState==='function'?farmState():{wins:0,streak:0,ki:0,boosters:0,pity:0,best:0};
  const team=typeof storyAvailableTeam==='function'?storyAvailableTeam():[];
  const plan=(typeof farmEnemyPlan==='function'&&farmEnemyPlan(team))||[];
   const R=typeof farmRates==='function'?farmRates():typeof FARM_RATES!=='undefined'?FARM_RATES:{ki:20,chance:.015,pity:50};
  const left=typeof farmPityLeft==='function'?farmPityLeft(f):R.pity;
  const all=typeof cards!=='undefined'?cards:[];
  const foes=plan.map(u=>{const c=all.find(x=>x.id===u.cardId);const tk=typeof cardTypes==='function'&&typeof CARD_TYPES!=='undefined'?cardTypes(c)[0]:'';return c?{type:tk&&CARD_TYPES[tk]?{...CARD_TYPES[tk],k:tk}:null,img:typeof storyEnemyImage==='function'?storyEnemyImage(c):c.image,name:typeof combatEnemyName==='function'?combatEnemyName(c):c.name,hp:u.maxHp,atk:u.attack}:null;}).filter(Boolean);
  const units=team.map(c=>({c,u:typeof storyUnit==='function'?storyUnit(c):{attack:0,maxHp:0}}));
  return {f,team,units,foes,R,left,pityPct:Math.round(Math.min(f.pity||0,R.pity)/R.pity*100),
   chance:(R.chance*100).toLocaleString('fr-FR',{maximumFractionDigits:1}),power:units.reduce((n,x)=>n+(x.u.attack||0),0)};}
 const stat=(k,v,cls='')=>`<div class="stm-st ${cls}"><dt>${k}</dt><dd>${v}</dd></div>`;
 const hpAtk=(hp,atk)=>`<span class="stm-ha"><i><img src="${ICO.hp}" alt="PV">${fmt(hp)}</i><i><img src="${ICO.atk}" alt="Attaque">${fmt(atk)}</i></span>`;
 globalThis.yuroFarmStage=function(d,enter){const D=data(),f=D.f,F=D.foes;
  const go=d.go||{label:'Entrer dans la salle',off:!D.team.length};
  const art=esc(d.farm?.img||d.art||'assets/salle-du-temps.webp');
  const order=F.length===3?[[F[1],1],[F[0],0],[F[2],2]]:F.map((x,i)=>[x,i]);
  return `<section class="ss stm${enter?' is-enter':''}" aria-label="Salle du temps">
  <div class="stm-bg" aria-hidden="true"><img src="${art}" alt="" draggable="false"><i></i></div>
  <header class="stm-head"><button type="button" class="stm-back" data-ss="back"><span class="stm-back-ico">${BACK}</span><span>Tous les modes</span></button>
   <div class="stm-ttl"><small>Farm · niveau infini</small><h1>Salle du temps</h1></div></header>
  <aside class="stm-left">
   <p class="stm-k">Ta série</p>
   <div class="stm-streak"><b>${fmt(f.streak)}</b><span>victoire${f.streak>1?'s':''}<br>d’affilée</span></div>
   <p class="stm-best">Record : <b>${fmt(f.best)}</b> d’affilée</p>
   <dl class="stm-sts">${stat('Victoires',fmt(f.wins))}${stat('Ki gagnés',fmt(f.ki),'is-ki')}${stat('Boosters',fmt(f.boosters),'is-bo')}</dl>${D.R.boost&&globalThis.yuroWeather?`<div class="stm-wx"><span class="stm-wx-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><span class="stm-wx-t"><small>Météo serveur</small><b>Tempête du temps</b>${globalThis.yuroWeather.free?'<em>Météo gratuite</em>':globalThis.yuroWeather.by?`<em>Offerte par <i data-no-i18n>${esc(globalThis.yuroWeather.by)}</i></em>`:''}</span><span class="stm-wx-left" data-wx-left>--:--</span></div>`:''}
   <div class="stm-bar is-bo"><span class="stm-bar-ico"><img class="is-pack" src="${ICO.pack}" alt=""></span><span class="stm-bar-txt"><small>Booster garanti</small><b>dans ${fmt(D.left)} victoire${D.left>1?'s':''}</b><i><u style="width:${D.pityPct}%"></u></i></span></div>
  </aside>
  <main class="stm-mid">
   <p class="stm-slot-h"><span>Les gardiens</span>${new Set(F.map(x=>x.type?.label).filter(Boolean)).size===3?'<em>Trois types différents</em>':''}</p>
   <div class="stm-foes">${F.length?order.map(([x,i])=>`<figure class="stm-cf${i===0?' is-boss':''}" style="--i:${i}"><span class="stm-cf-slot">Gardien ${i+1}</span>
    <div class="stm-cf-card"><div class="stm-cf-art"><img src="${esc(x.img)}" alt="" draggable="false">${x.type?`<span class="stm-cf-type" style="--tc:${esc(x.type.color)}"><img src="assets/types/${esc(x.type.k)}.webp" alt="Type ${esc(x.type.label)}" title="Type ${esc(x.type.label)}" draggable="false"></span>`:''}<b>${esc(x.name)}</b></div>${hpAtk(x.hp,x.atk)}</div></figure>`).join(''):'<p class="stm-empty">Compose ta Squad pour voir les gardiens.</p>'}</div>
  </main>
  <aside class="stm-right">
   <section class="stm-pan stm-team"><header><b>Ta Squad</b><small>${fmt(D.power)} de puissance</small></header>
    <ul>${D.units.length?D.units.map((x,i)=>`<li style="--r:${esc(x.c.color||'#e8433a')}"><img src="${esc(x.c.image)}" alt="" loading="lazy" draggable="false"><span>${i===0?'Leader':'Carte '+(i+1)}</span></li>`).join(''):'<li class="is-none">Vide</li>'}</ul>
    <button type="button" class="stm-sq" data-ss="squad">Modifier<span aria-hidden="true">›</span></button></section>
   <section class="stm-pan stm-rew${D.R.boost?' is-storm':''}"><header><b>Par victoire</b></header>
    <ul><li><b>+${fmt(D.R.ki)} ki</b>${D.R.boost?`<em class="stm-x2">×${typeof WX_KINDS!=='undefined'?WX_KINDS.temps.ki:3}</em>`:''}</li><li><img class="is-pack" src="${ICO.pack}" alt=""><b>${D.chance} %</b><small>de booster</small>${D.R.boost?`<em class="stm-x2">×${typeof WX_KINDS!=='undefined'?WX_KINDS.temps.ki:3}</em>`:''}</li><li><span class="stm-pity">${D.R.pity}</span><small>victoires = 1 booster garanti</small></li></ul>${D.R.boost||typeof yuroWeatherShop!=='function'?'':'<button type="button" class="stm-boost" data-wx-shop-temps>Lancer une Tempête du temps</button>'}</section>
   <p class="stm-rule">Un seul niveau, à refaire autant de fois que tu veux.</p>
  </aside>
  <div class="stm-cta"><button type="button" class="stm-go" data-ss="go"${go.off?' disabled':''}><span>${esc(go.label||'Entrer dans la salle')}</span>${ARROW}</button>${go.off?`<small class="stm-off">${D.team.length?'Termine ton combat en cours':'Compose ta Squad'}</small>`:''}</div>
  </section>`;};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"salle-temps.js");}
/* collection-filtres.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof renderCollection!=='function')return;
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tools=()=>document.querySelector('.collection-layout .cxb-tools');
 const cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
 const ICON={sort:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 4v16M3.5 16.5 7 20l3.5-3.5M17 20V4m-3.5 3.5L17 4l3.5 3.5"/></svg>',
  uni:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>',
  role:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.6 3.4 8 8 9 4.6-1 8-4.4 8-9V6l-8-3Z"/></svg>',
  type:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3c3 4 6 6.5 6 10.5A6 6 0 0 1 6 13.5C6 9.5 9 7 12 3Z"/></svg>'};
 
 function sortInfo(){const sel=document.getElementById('sortSelect');if(!sel)return {opts:[],cur:''};
  const opts=[...sel.options].map(o=>({v:o.value,label:cap(o.textContent.replace(/^\s*Tri\s*:\s*/i,'').trim())}));return {opts,cur:sel.value};}
 function chipInfo(group){const row=document.querySelector('.collection-layout [data-cxt-row]');if(!row)return {opts:[],cur:'all'};
  const opts=[...row.querySelectorAll(`[data-cxt-${group}]`)].map(b=>({v:b.getAttribute(`data-cxt-${group}`),label:b.textContent.trim(),icon:group==='role'?'':b.querySelector('img')?.getAttribute('src')||'',glyph:group==='role'?roleGlyph(b.getAttribute(`data-cxt-${group}`)):'',color:b.style.getPropertyValue('--cc')||'',on:b.classList.contains('is-on')}));
  return {opts,cur:(opts.find(o=>o.on)||{v:'all'}).v};}
 const label=(info,fallback)=>(info.opts.find(o=>o.v===info.cur)||{label:fallback}).label;
 
 
 function roleGlyph(k){const m=typeof squadRoleMeta==='function'?squadRoleMeta(k):null;return m?`<i class="cxf-glyph" style="--cc:${esc(m.color)}">${m.icon}</i>`:'';}
 function ddBtn(key,name,value,on,opt){return `<button type="button" class="cxf-dd-btn${on?' is-set':''}" data-cxf-open="${key}" aria-haspopup="listbox" aria-expanded="false"${opt?.color?` style="--cc:${esc(opt.color)}"`:''}><span class="cxf-ico" aria-hidden="true">${on&&opt?.glyph?opt.glyph:on&&opt?.icon?`<img src="${esc(opt.icon)}" alt="">`:ICON[key]}</span><span class="cxf-txt"><small>${name}</small><b>${esc(value)}</b></span><i aria-hidden="true"></i></button>`;}
 function barHTML(){const s=sortInfo(),r=chipInfo('role'),t=chipInfo('type');
  return `<div class="cxf-slot" data-slot="sort">${ddBtn('sort','Trier par',label(s,'Numéro'),s.cur&&s.cur!=='number')}</div>
   <div class="cxf-slot is-uni" data-slot="uni"></div>
   <div class="cxf-slot" data-slot="role">${ddBtn('role','Rôle',r.cur==='all'?'Tous les rôles':label(r,'Tous les rôles'),r.cur!=='all',r.opts.find(o=>o.v===r.cur))}</div>
   ${t.opts.length?`<div class="cxf-slot" data-slot="type">${ddBtn('type','Type',t.cur==='all'?'Tous les types':label(t,'Tous les types'),t.cur!=='all',t.opts.find(o=>o.v===t.cur))}</div>`:''}`;}
 function activeHTML(){const T=tools();if(!T)return '';const out=[];
  const q=T.querySelector('#cardSearch')?.value.trim();if(q)out.push(['search','Recherche',q,'']);
  const u=document.getElementById('seriesSelect')?.value;if(u)out.push(['uni','Univers',u,'']);
  const r=chipInfo('role');if(r.cur!=='all'){const o=r.opts.find(x=>x.v===r.cur);out.push(['role','Rôle',o?.label||r.cur,'',o?.color,o?.glyph]);}
  const t=chipInfo('type');if(t.cur!=='all'){const o=t.opts.find(x=>x.v===t.cur);out.push(['type','Type',o?.label||t.cur,o?.icon,o?.color]);}
  if(!out.length)return '';
  return `<small class="cxf-active-h">Filtres actifs</small>${out.map(([k,n,v,ic,c,gl])=>`<button type="button" class="cxf-tag" data-cxf-clear="${k}" style="${c?`--cc:${esc(c)}`:''}" title="Retirer ce filtre">${gl||(ic?`<img src="${esc(ic)}" alt="">`:'')}<span>${n} : <b>${esc(v)}</b></span><i aria-hidden="true">×</i></button>`).join('')}<button type="button" class="cxf-clear-all" data-cxf-clear="all">Tout effacer</button>`;}
 
  const ours=el=>!el.closest('[data-react-island]');
 function close(){document.querySelectorAll('.cxf-menu').forEach(m=>{if(ours(m))m.remove();});document.querySelectorAll('.cxf-dd-btn[aria-expanded="true"]').forEach(b=>{if(ours(b))b.setAttribute('aria-expanded','false');});document.documentElement.classList.remove('cxf-sheet');}
 function open(btn){const key=btn.dataset.cxfOpen;close();let rows='';
  if(key==='sort'){const s=sortInfo();rows=s.opts.map(o=>`<button type="button" class="cxf-opt${o.v===s.cur?' is-on':''}" role="option" aria-selected="${o.v===s.cur}" data-cxf-sort="${esc(o.v)}"><span>${esc(o.label)}</span>${o.v===s.cur?'<em aria-hidden="true">✓</em>':''}</button>`).join('');}
  else{const info=chipInfo(key);rows=info.opts.map(o=>`<button type="button" class="cxf-opt${o.on?' is-on':''}" role="option" aria-selected="${o.on}" data-cxt-${key}="${esc(o.v)}" style="${o.color?`--cc:${esc(o.color)}`:''}">${o.glyph||(o.icon?`<img src="${esc(o.icon)}" alt="">`:`<span class="cxf-opt-all" aria-hidden="true"></span>`)}<span>${esc(o.label)}</span>${o.on?'<em aria-hidden="true">✓</em>':''}</button>`).join('');}
  const title={sort:'Trier les cartes par',role:'Filtrer par rôle',type:'Filtrer par type'}[key];
  btn.insertAdjacentHTML('afterend',`<div class="cxf-menu" role="listbox" aria-label="${title}"><p class="cxf-menu-h">${title}</p>${rows}</div>`);
  btn.setAttribute('aria-expanded','true');if(matchMedia('(max-width:760px)').matches)document.documentElement.classList.add('cxf-sheet');
  btn.nextElementSibling.querySelector('.is-on,.cxf-opt')?.focus({preventScroll:true});}
 
 function sync(){const T=tools();if(!T||!ours(T))return;close();
  let bar=T.querySelector(':scope>.cxf-bar');if(!bar){bar=document.createElement('div');bar.className='cxf-bar';bar.setAttribute('role','group');bar.setAttribute('aria-label','Trier et filtrer');T.appendChild(bar);}
  const uni=T.querySelector('.cxu-btn');bar.innerHTML=barHTML();
  if(uni){const slot=bar.querySelector('[data-slot="uni"]');slot.appendChild(uni);uni.classList.add('cxf-dd-btn');uni.classList.toggle('is-set',!!document.getElementById('seriesSelect')?.value);
   if(!uni.querySelector('.cxf-ico')){uni.insertAdjacentHTML('afterbegin',`<span class="cxf-ico" aria-hidden="true">${ICON.uni}</span>`);}
   const sm=uni.querySelector(':scope>small');if(sm)sm.textContent='Univers';}
  else bar.querySelector('[data-slot="uni"]')?.remove();
  let act=T.querySelector(':scope>.cxf-active');if(!act){act=document.createElement('div');act.className='cxf-active';act.setAttribute('aria-live','polite');T.appendChild(act);}
  const h=activeHTML();act.innerHTML=h;act.hidden=!h;
  T.classList.add('cxf-on');}
 let t=0;const later=()=>{clearTimeout(t);t=setTimeout(sync,30);};
 document.addEventListener('click',e=>{
  if(e.target.closest?.('[data-react-island]'))return;
  const ob=e.target.closest?.('[data-cxf-open]');if(ob){e.preventDefault();if(ob.getAttribute('aria-expanded')==='true')close();else open(ob);return;}
  const so=e.target.closest?.('[data-cxf-sort]');if(so){const sel=document.getElementById('sortSelect');if(sel&&sel.value!==so.dataset.cxfSort){sel.value=so.dataset.cxfSort;sel.dispatchEvent(new Event('change',{bubbles:true}));}close();later();return;}
  if(e.target.closest?.('.cxf-menu [data-cxt-role],.cxf-menu [data-cxt-type]')){close();later();return;}
  const cl=e.target.closest?.('[data-cxf-clear]');if(cl){const k=cl.dataset.cxfClear,T=tools();
   if(k==='all'){T?.querySelector('[data-action="reset-filters"]')?.click();later();return;}
   if(k==='search'){const i=document.getElementById('cardSearch');if(i){i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));}}
   if(k==='uni'){const s=document.getElementById('seriesSelect');if(s){s.value='';s.dispatchEvent(new Event('change',{bubbles:true}));}}
   if(k==='role'||k==='type')document.querySelector(`.collection-layout [data-cxt-row] [data-cxt-${k}="all"]`)?.click();
   later();return;}
  if(!e.target.closest?.('.cxf-menu'))close();
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.cxf-menu')){const b=document.querySelector('.cxf-dd-btn[aria-expanded="true"]');close();b?.focus();}});
 document.addEventListener('change',e=>{if(e.target?.closest?.('.collection-layout'))later();});
 document.addEventListener('input',e=>{if(e.target?.id==='cardSearch'&&ours(e.target)){clearTimeout(t);t=setTimeout(()=>{const T=tools();const act=T?.querySelector(':scope>.cxf-active');if(act){const h=activeHTML();act.innerHTML=h;act.hidden=!h;}},250);}});
 const base=renderCollection;renderCollection=function(){const r=base.apply(this,arguments);try{sync();}catch(e){console.warn('[filtres collection]',e);}return r;};
 
 const root=document.getElementById('viewRoot');
 if(root)new MutationObserver(muts=>{const T=tools();if(!T)return;if(!T.querySelector(':scope>.cxf-bar')||T.querySelector(':scope>.cxu-btn')){later();return;}
  for(const m of muts)if(m.target===T&&[...m.addedNodes].some(n=>n.nodeType===1&&n.matches?.('[data-cxt-row]'))){later();return;}}).observe(root,{childList:true,subtree:true});
 globalThis.yuroCollectionFilters={sync,close};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"collection-filtres.js");}
/* combat-fin-anim.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
  
 const CAP=8000,MIN=90,IGNORE=/^(tcg(Sl|Cut|Nm)|hpTrail|playerEntrance|enemyEntrance|cv-pulse|burn-heat.*|gs-controlled)$/;
 let skipping=false;
 function remaining(){const root=document.querySelector('#viewRoot .story-battle')||document.querySelector('#duelDialog[open] .story-battle');if(!root||typeof document.getAnimations!=='function')return 0;let left=0;
  for(const a of document.getAnimations()){if(a.playState!=='running')continue;const el=a.effect?.target;if(!el||!root.contains(el)||el.closest('.tcg-hero'))continue;if(IGNORE.test(a.animationName||''))continue;
   const t=a.effect.getComputedTiming();if(!isFinite(t.endTime))continue;const r=(t.endTime-(Number(a.currentTime)||0))/(a.playbackRate||1);if(r>left&&r<12000)left=r;}
  try{const pk=window.PK?.left?.()||0;if(pk>left)left=pk;}catch{}
  return Math.min(CAP,left);}
 function install(){const orig=globalThis.finishStoryAnimation;if(typeof orig!=='function'||orig.__finWait)return false;
  const wrapped=function(...args){
   if(!skipping&&!(typeof reducedMotion==='function'&&reducedMotion())&&typeof view!=='undefined'&&view==='combat'&&typeof storyAnimating!=='undefined'&&storyAnimating){
     
    const self=this,go=budget=>{const left=Math.min(remaining(),budget);if(left>MIN&&typeof storyDelay==='function'&&typeof storyAnimating!=='undefined'&&storyAnimating){storyDelay(left*(typeof storySpeed==='number'?storySpeed:1),()=>go(budget-left));return;}orig.apply(self,args);};
    go(CAP);return;}
   return orig.apply(this,args);};
  wrapped.__finWait=true;globalThis.finishStoryAnimation=wrapped;
  const skip=globalThis.storySkipAnimation;if(typeof skip==='function'&&!skip.__finWait){const ws=function(...a){skipping=true;try{return skip.apply(this,a);}finally{skipping=false;}};ws.__finWait=true;globalThis.storySkipAnimation=ws;}
  return true;}
 if(!install())addEventListener('DOMContentLoaded',install,{once:true});
 

 const calm=()=>!(typeof reducedMotion==='function'&&reducedMotion())&&!document.hidden;
 function timed(orig,ui,timerKey,busy){const w=function(...args){if(!calm()||!busy())return orig.apply(this,args);const self=this,go=budget=>{const left=Math.min(remaining(),budget);
   if(left>MIN&&busy()){clearTimeout(ui[timerKey]);if('animationDeadline' in ui&&ui.animationDeadline)ui.animationDeadline=Math.max(ui.animationDeadline,Date.now()+left+250);ui[timerKey]=setTimeout(()=>go(budget-left),left);return;}
   orig.apply(self,args);};go(CAP);};w.__finWait=true;return w;}
 function installModes(){
  const tf=globalThis.infinityFinishAnimation;if(typeof tf==='function'&&!tf.__finWait&&typeof infinityPlayback==='object')globalThis.infinityFinishAnimation=timed(tf,infinityPlayback,'animationTimer',()=>infinityPlayback.animating&&view==='combat'&&storyMode==='infinity');
  if(typeof rankedUI==='object'&&rankedUI&&typeof rankedUI.finishVisual==='function'&&!rankedUI.finishVisual.__finWait)rankedUI.finishVisual=timed(rankedUI.finishVisual,rankedUI,'animationTimer',()=>rankedUI.animating&&view==='combat'&&storyMode==='ranked');
  if(typeof duelUI==='object'&&duelUI&&typeof duelFinishVisual==='function'&&!duelUI.finishVisual)duelUI.finishVisual=timed(duelFinishVisual,duelUI,'animationTimer',()=>duelUI.animating&&!!document.querySelector('#duelDialog[open]'));}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',installModes,{once:true});else installModes();
  
 let banner=null;
 function keepBanner(){const cur=document.querySelector('#viewRoot .story-arena>.combat-turn-banner');if(cur){if(cur!==banner){banner=cur;cur.dataset.at=String(performance.now());}return;}
  if(!banner||banner.isConnected)return;const t=performance.now()-(Number(banner.dataset.at)||0),arena=document.querySelector('#viewRoot .story-arena');if(!arena||t>2500){banner=null;return;}
  arena.append(banner);try{for(const a of banner.getAnimations())a.currentTime=t;}catch{}}
 const startObs=()=>{const vr=document.getElementById('viewRoot');if(vr)new MutationObserver(keepBanner).observe(vr,{childList:true,subtree:true});};
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',startObs,{once:true});else startObs();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-fin-anim.js");}
/* combat-appui.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const SEL='.story-battle .story-actions button,.story-battle>header button,.story-battle .combat-auto-group button,.story-battle .tcg-custom,#duelDialog .story-actions button';
  
 const fx=b=>{b.classList.remove('cp-tap');void b.offsetWidth;b.classList.add('cp-tap');clearTimeout(b._cpT);b._cpT=setTimeout(()=>b.classList.remove('cp-tap'),260);};
 let down=null;
 let last=0;
 document.addEventListener('pointerdown',e=>{const b=e.target.closest?.(SEL);if(!b||b.disabled)return;down=b;b.classList.add('cp-down');last=performance.now();},true);
 const up=()=>{if(down){down.classList.remove('cp-down');if(down.isConnected)fx(down);down=null;last=performance.now();}};
 document.addEventListener('pointerup',up,true);document.addEventListener('pointercancel',up,true);
 document.addEventListener('click',e=>{const b=e.target.closest?.(SEL);if(!b||b.disabled||performance.now()-last<600)return;fx(b);},true);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-appui.js");}
if(!globalThis.__yuroSkip)try{(()=>{
 const DECO=new Set(['tcg-armed','cp-down','cp-tap']);
 const txt=e=>(e?.textContent||'').replace(/^[^\p{L}\p{N}]+/u,'').replace(/\s+/g,' ').trim();
 const sig=a=>[...a.children].filter(e=>e.tagName==='BUTTON').map(b=>[b.disabled?1:0,[...b.classList].filter(c=>!DECO.has(c)).sort().join('.'),
  [...b.attributes].filter(x=>x.name.startsWith('data-')&&x.name!=='data-tcg-key').map(x=>x.name+'='+x.value).sort().join('&'),b.getAttribute('style')||'',txt(b.querySelector(':scope>b')),txt(b.querySelector(':scope>small'))].join('~')).join('|');
 const SEL='#viewRoot .story-battle>.story-actions,#duelDialog .story-battle>.story-actions';
 let prev=null,prevSig='';
 new MutationObserver(()=>{const a=document.querySelector(SEL);if(!a||a===prev)return;
  const s=sig(a);
  if(prev&&!prev.isConnected&&s&&s===prevSig){a.replaceWith(prev);return;}
  prev=a;prevSig=s;}).observe(document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-appui.js");}
if(!globalThis.__yuroSkip)try{(()=>{
 document.addEventListener('click',e=>{const b=e.target.closest?.('#viewRoot .story-battle .story-team-row.enemies>.story-fighter>button[data-story-target]');if(!b||b.disabled)return;
  try{if(window.yuroAssistUI?.aim)return; 
   const battle=state.story.battle,n=Number(b.dataset.storyTarget);if(!battle||battle.result||storyAnimating||storyAuto||!(battle.enemies[n]?.hp>0)||battle.enemies[n].banished)return;
   const row=b.closest('.story-team-row');const all=[...row.querySelectorAll(':scope>.story-fighter>button[data-story-target]')];
   if(all.length!==battle.enemies.length)return; 
    
   const orig=globalThis.renderCombat;if(typeof orig==='function'){const skip=function(){if(globalThis.renderCombat===skip)globalThis.renderCombat=orig;};globalThis.renderCombat=skip;setTimeout(()=>{if(globalThis.renderCombat===skip)globalThis.renderCombat=orig;},0);}
   battle.target=n;
   const tcg=!!b.closest('.story-battle.tcg');
   for(const x of all){const f=x.parentElement,on=x===b;if(f.classList.contains('combat-target-selected')!==on)f.classList.toggle('combat-target-selected',on);
    if(x.getAttribute('aria-pressed')!==String(on))x.setAttribute('aria-pressed',String(on));
    if(tcg){let c=f.querySelector(':scope>.tcg-chev');if(on&&!c){c=document.createElement('i');c.className='tcg-chev';c.setAttribute('aria-hidden','true');f.appendChild(c);}else if(!on&&c)c.remove();}}
    
   if(typeof storyPowerHTML==='function'){const pr=b.closest('.story-battle').querySelector('.story-team-row.players');const fs=pr?[...pr.querySelectorAll(':scope>.story-fighter')]:[];
    if(fs.length===battle.players.length)fs.forEach((f,i)=>{const pw=f.querySelector(':scope>.story-fighter-power');if(!pw)return;const t=document.createElement('template');t.innerHTML=storyPowerHTML(battle.players[i],false,battle);const nw=t.content.firstElementChild;if(!nw)return;
     if(pw.className!==nw.className)pw.className=nw.className;if(pw.textContent!==nw.textContent)pw.textContent=nw.textContent;
      const v=(nw.textContent.match(/\d+/)||[])[0];const a=f.querySelector(':scope>button>.tcg-atk');
     if(a&&v){if(a.textContent!==v)a.textContent=v;const up=nw.classList.contains('is-up'),dn=nw.classList.contains('is-down');if(a.classList.contains('is-up')!==up)a.classList.toggle('is-up',up);if(a.classList.contains('is-down')!==dn)a.classList.toggle('is-down',dn);
      if(f.classList.contains('is-active')){const sm=b.closest('.story-battle').querySelector('.tcg-hero .nm small');if(sm&&/^(⚔ )?\d+ /.test(sm.textContent)){const tx=sm.textContent.replace(/^(⚔ )?\d+/,(m,p)=>(p||'')+v);if(sm.textContent!==tx)sm.textContent=tx;}}}});}
  }catch(err){console.error(err);}
 },true);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-appui.js");}
if(!globalThis.__yuroSkip)try{(()=>{
 const locked=()=>{try{if(typeof view==='undefined'||view!=='combat')return false;const m=typeof storyMode!=='undefined'?storyMode:'';
  if(m==='infinity')return typeof infinityPlayback!=='undefined'&&!!infinityPlayback.animating;
  if(m==='ranked')return typeof rankedUI!=='undefined'&&!!rankedUI.animating;
  if(m==='unranked')return typeof duelUI!=='undefined'&&!!duelUI.animating;
  return typeof storyAnimating!=='undefined'&&!!storyAnimating&&!(typeof storyAuto!=='undefined'&&storyAuto);}catch{return false;}};
 const SEL='#viewRoot .story-battle>.story-actions';
 let on=false;
 const sync=()=>{const l=locked();const a=document.querySelector(SEL);const root=a?.parentElement;if(!root)return;if(root.classList.contains('cp-locked')!==l)root.classList.toggle('cp-locked',l);on=l;};
 setInterval(sync,80);
  
 let q=false;const vr=()=>document.getElementById('viewRoot');const boot=()=>{const v=vr();if(!v)return;new MutationObserver(()=>{if(q)return;q=true;queueMicrotask(()=>{q=false;sync();});}).observe(v,{childList:true});};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
 const block=e=>{if(!on&&!locked())return;const b=e.target.closest?.(SEL+' button,'+SEL+' .tcg-custom');if(!b)return;e.preventDefault();e.stopImmediatePropagation();};
 for(const t of ['pointerdown','click'])addEventListener(t,block,true);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-appui.js");}
/* combat-sfx.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 let noise=null;
 const ctx=()=>{try{return typeof gameAudio==='function'?gameAudio():null;}catch{return null;}};
 function buf(a){if(noise&&noise.sampleRate===a.sampleRate)return noise;const n=Math.ceil(a.sampleRate*1.2),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);let last=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;last=(last+.04*w)/1.04;d[i]=w*.75+last*3;}noise=b;return b;}
 let curve=null;const drive=a=>{if(curve)return curve;const n=1024,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;c[i]=Math.tanh(x*3.2)/Math.tanh(3.2);}return curve=c;};
 const env=(g,t,peak,att,dec)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+att+dec);};
 function nz(a,out,t,dur,type,f0,f1,q,peak,att=.004,off=0){const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=buf(a);f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);env(g,t,peak,att,dur);s.connect(f);f.connect(g);g.connect(out);s.start(t,off||Math.random()*.6);s.stop(t+att+dur+.02);s.onended=()=>{s.disconnect();f.disconnect();g.disconnect();};}
 function tone(a,out,t,dur,type,f0,f1,peak,att=.003){const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);env(g,t,peak,att,dur);o.connect(g);g.connect(out);o.start(t);o.stop(t+att+dur+.02);o.onended=()=>{o.disconnect();g.disconnect();};}
 function bus(a,vol){const g=a.createGain(),c=a.createDynamicsCompressor();g.gain.value=vol;c.threshold.value=-14;c.knee.value=8;c.ratio.value=5;c.attack.value=.002;c.release.value=.12;g.connect(c);c.connect(a.destination);setTimeout(()=>{try{g.disconnect();c.disconnect();}catch{}},1600);return g;}
 
 function whoosh(power=1){const a=ctx();if(!a)return;const B=bank(a);if(B&&B.swish.length){try{const out=bus(a,.3*power),l=B.swish;play(a,out,l[Math.floor(Math.random()*l.length)],a.currentTime+.002,.95+Math.random()*.12,1);}catch{}return;}try{const t=a.currentTime+.005,r=.9+Math.random()*.2,out=bus(a,.28*power);
  nz(a,out,t,.2,'bandpass',500*r,3200*r,1.4,.5,.05);nz(a,out,t+.03,.16,'highpass',2500*r,6000*r,.7,.18,.04);}catch{}}
 
 function synthImpact(o={}){const a=ctx();if(!a)return;try{const t=a.currentTime+.003,crit=!!o.crit,p=(o.power||1)*(crit?1.25:1),r=.92+Math.random()*.16,out=bus(a,.6*p);
  
  nz(a,out,t,.045,'highpass',3200*r,1800,.8,.9,.001);
  
  tone(a,out,t,.26,'sine',crit?120:105*r,34,1,.002);tone(a,out,t,.13,'triangle',260*r,70,.45,.002);
  
  const ws=a.createWaveShaper();ws.curve=drive(a);ws.oversample='2x';const wg=a.createGain();wg.gain.value=.55;ws.connect(wg);wg.connect(out);
  nz(a,ws,t,.16,'bandpass',1900*r,700,1.1,.9,.002);
  
  nz(a,out,t+.01,crit?.55:.38,'lowpass',900,120,.7,.5,.01);
  if(crit){tone(a,out,t+.01,.5,'square',1320*r,1250,.05,.004);tone(a,out,t+.01,.6,'sine',2640*r,2600,.09,.003);nz(a,out,t+.005,.3,'highpass',5000,8000,.8,.22,.002);}
  setTimeout(()=>{try{ws.disconnect();wg.disconnect();}catch{}},1500);}catch{}}
 const FILES={medium:[1,2,3,4,5,6].map(i=>'assets/coups/poing-'+i+'.mp3'),heavy:[1,2,3].map(i=>'assets/coups/poing-fort-'+i+'.mp3'),swish:[1,2,3].map(i=>'assets/coups/vent-'+i+'.mp3')};
 let raw=null;const decoded=new WeakMap();
 function fetchAll(){if(raw)return raw;raw=Promise.all(Object.entries(FILES).map(([k,l])=>Promise.all(l.map(u=>fetch(u).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null))).then(b=>[k,b]))).then(e=>Object.fromEntries(e));return raw;}
 function bank(a){let d=decoded.get(a);if(d)return d.ready?d:null;d={ready:false,medium:[],heavy:[],swish:[]};decoded.set(a,d);
  fetchAll().then(all=>Promise.all(Object.entries(all).map(([k,bufs])=>Promise.all(bufs.map(b=>b?a.decodeAudioData(b.slice(0)).catch(()=>null):null)).then(x=>{d[k]=x.filter(Boolean);})))).then(()=>{d.ready=d.medium.length>0;});return null;}
 let lastPick=-1;
 function play(a,out,b,t,rate,gain){const s=a.createBufferSource(),g=a.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=gain;s.connect(g);g.connect(out);s.start(t);s.onended=()=>{s.disconnect();g.disconnect();};}
 function impact(o={}){const a=ctx();if(!a)return;const B=bank(a);if(!B){synthImpact(o);return;}
  try{const t=a.currentTime+.002,crit=!!o.crit,list=crit&&B.heavy.length?B.heavy:B.medium;let i=Math.floor(Math.random()*list.length);if(list.length>1&&i===lastPick)i=(i+1)%list.length;lastPick=i;
   const out=bus(a,(o.power||1)*(crit?.72:.62)),rate=(crit?.92:.96)+Math.random()*.1;
   play(a,out,list[i],t,rate,1);
    tone(a,out,t,.18,'sine',crit?95:85,38,crit?.5:.35,.002);
   if(crit){play(a,out,(B.heavy[(i+2)%B.heavy.length]||list[i]),t+.035,.8,.45);tone(a,out,t+.02,.45,'sine',2640,2580,.05,.003);tone(a,out,t+.02,.4,'triangle',1320,1300,.035,.004);}
  }catch{synthImpact(o);}}
  
 const warm=()=>{fetchAll();const a=ctx();if(a)bank(a);};
 document.addEventListener('pointerdown',e=>{if(e.target.closest?.('.story-battle'))warm();},{capture:true,passive:true});
 setTimeout(()=>{(window.requestIdleCallback||(f=>setTimeout(f,500)))(()=>fetchAll(),{timeout:6000});},4000);
 window.yuroCombatSfx={whoosh,impact,_bank:bank};
  
 if(typeof playBattleHitSound==='function'){const old=playBattleHitSound;playBattleHitSound=function(skill){if(!skill&&window.GA?.running?.())return;return old.apply(this,arguments);};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-sfx.js");}
/* sfx-fondu.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const MAX_FADE=.6,PART=.35,CUT_FADE=.12;
 let lastCheck=-1e9,lastResult=false;
 function inCombat(){const now=performance.now();if(now-lastCheck<400)return lastResult;lastCheck=now;
  try{lastResult=(typeof view!=='undefined'&&view==='combat')||!!document.querySelector('.story-battle,.ranked-battle-root,.duel-shared-battle,.infinity-shared-battle');}catch{lastResult=false;}
  return lastResult;}
 const fadeLen=play=>Math.min(MAX_FADE,Math.max(0,play)*PART);
 
 function rampDown(param,from,to,v=1){try{param.cancelScheduledValues(from);param.setValueAtTime(v,from);param.linearRampToValueAtTime(0,to);}catch{}}

 const Src=window.AudioBufferSourceNode?.prototype;
 if(Src&&!Src.__yuroFondu){Src.__yuroFondu=true;
  const connect=Src.connect,disconnect=Src.disconnect,start=Src.start,stop=Src.stop;
  Src.connect=function(dest,...rest){
   
   if(!(dest instanceof AudioNode)||this.loop||!(this.__fade||inCombat()))return connect.call(this,dest,...rest);
   try{if(!this.__fade){this.__fade=this.context.createGain();connect.call(this,this.__fade);}this.__fade.connect(dest,...rest);return dest;}
   catch{return connect.call(this,dest,...rest);}};
  Src.disconnect=function(){if(!this.__fade)return disconnect.apply(this,arguments);
   if(!arguments.length){const r=disconnect.call(this);try{this.__fade.disconnect();}catch{}return r;}
   return this.__fade.disconnect.apply(this.__fade,arguments);};
  Src.start=function(when=0,offset=0,duration){const r=start.apply(this,arguments);const g=this.__fade;
   if(g&&!this.loop&&this.buffer){try{const ctx=this.context,rate=Math.abs(this.playbackRate.value)||1,at=Math.max(when||0,ctx.currentTime),
     len=Math.max(0,(duration!==undefined?Math.min(duration,this.buffer.duration-(offset||0)):this.buffer.duration-(offset||0)))/rate,f=fadeLen(len);
     this.__startAt=at;this.__endAt=at+len;this.__fn=f;if(f>=.02){g.gain.setValueAtTime(1,at+len-f);g.gain.linearRampToValueAtTime(0,at+len);}}catch{}}
   return r;};
  Src.stop=function(when=0){const g=this.__fade;if(!g)return stop.apply(this,arguments);
   try{const now=this.context.currentTime;let end=Math.max(when||0,now);
    if(this.__endAt!==undefined&&end>=this.__endAt)return stop.call(this,end);
    let f=this.__startAt!==undefined?fadeLen(end-this.__startAt):CUT_FADE;
    if(end-now<CUT_FADE){end=now+CUT_FADE;f=CUT_FADE;}
    const from=Math.max(now,end-Math.max(f,.02)),fn=this.__fn||0,v=fn>=.02&&from>this.__endAt-fn?Math.max(0,(this.__endAt-from)/fn):1;
    rampDown(g.gain,from,end,v);return stop.call(this,end);}
   catch{return stop.apply(this,arguments);}};}

 
 const Media=window.HTMLMediaElement?.prototype;
 if(Media&&!Media.__yuroFondu){Media.__yuroFondu=true;const play=Media.play;
  function watch(el){if(el.__fadeWatch)return;el.__fadeWatch=true;let fading=false;
   const tick=()=>{if(!fading)return;if(el.paused||el.ended){fading=false;return;}const d=el.duration,rate=el.playbackRate||1;
    const left=(d-el.currentTime)/rate,f=fadeLen(d/rate);
    if(left<f&&f>0){try{el.volume=Math.min(el.volume,el.__fadeBase*Math.max(0,left/f));}catch{}}requestAnimationFrame(tick);};
   el.addEventListener('timeupdate',()=>{if(fading||el.loop||!isFinite(el.duration))return;const rate=el.playbackRate||1,left=(el.duration-el.currentTime)/rate;
    if(left<fadeLen(el.duration/rate)+.3){fading=true;requestAnimationFrame(tick);}});
   el.addEventListener('ended',()=>{fading=false;try{el.volume=el.__fadeBase;}catch{}});}
  Media.play=function(){if(this instanceof HTMLAudioElement&&!this.loop&&inCombat()){this.__fadeBase=this.volume;watch(this);}return play.apply(this,arguments);};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"sfx-fondu.js");}
/* toji-wheel.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(typeof document==='undefined')return;
const W=[{k:'spear',img:'assets/pk/img/toji/spear2.webp',jp:'天逆鉾',name:'Lance céleste inversée',fx:'Soigne 100 %',rot:-45,sc:1.25},
 {k:'katana',img:'assets/pk/img/toji/sss.webp',jp:'釈魂刀',name:'Sabre fendeur d\'âme',fx:'Saignement · 3 tours',rot:40,sc:1.2},
 {k:'cloud',img:'assets/pk/img/toji/cloud_icon.webp',jp:'游雲',name:'Nuage joueur',fx:'Étourdit 1 tour',rot:0,sc:.95}];
const ease=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3),back=x=>{x=Math.max(0,Math.min(1,x));const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};


const SI=n=>{try{return ariseShadowImages[n];}catch{return '';}};
const SH=[{k:'Igris',img:SI('Igris'),name:'Igris',fx:'Dégâts · +5 % par coup'},{k:'Beru',img:SI('Beru'),name:'Beru',fx:'Polyvalent · se soigne'},{k:'Tank',img:SI('Tank'),name:'Tank',fx:'Protège l’équipe'}];
const SETS={toji:{sel:'button.arsenal-skill',items:W,hint:'Choisis ton outil maudit',spent:true},arise:{sel:'button.arise-skill',items:SH,hint:'Choisis ton ombre',spent:false}};
const setOf=btn=>btn&&btn.classList.contains('arise-skill')?SETS.arise:SETS.toji;
let wheel=null,pass=false;const PRE=[...W,...SH].map(w=>{const i=new Image();if(w.img)i.src=w.img;return i;});
 
function pvp(){try{if(storyMode==='ranked'&&typeof rankedCurrent==='function'){const d=rankedCurrent();return d?.battle?{d,i:rankedUI.active}:null;}if(['unranked','friendduel','duel'].includes(storyMode)&&typeof duelSelected==='function'){const d=duelSelected();return d?.battle?{d,i:duelUI.active}:null;}}catch{}return null;}
 
function tower(){try{return storyMode==='infinity'&&typeof infinityUI!=='undefined'&&infinityUI.data?.me?.battle?{b:infinityUI.data.me.battle,i:infinityPlayback.active}:null;}catch{return null;}}
function unit(){try{const T=tower();if(T)return T.b.players[T.i]||null;const P=pvp();if(P){const own=P.d.battle.teams?.[P.d.side]||[];return own[Number.isInteger(P.d.battle.next)?P.d.battle.next:P.i]||null;}const b=state.story.battle;return b&&b.players[b.active];}catch{return null;}}
function spent(u,i,S=SETS.toji){return !!S.spent&&((Number(u?.tojiSpent)||0)&(1<<i))!==0;}
function close(){if(!wheel)return;const w=wheel;w.closing=performance.now();}
function open(btn){if(wheel)wheel.el.remove();const host=btn.closest('.story-actions');if(!host)return;const u=unit();
 const S=setOf(btn),el=document.createElement('div');el.className='tw-wheel'+(S===SETS.arise?' tw-arise':'');el.innerHTML=S.items.map((w,i)=>`<button type="button" class="tw-w${spent(u,i,S)?' is-spent':''}" data-i="${i}" ${spent(u,i,S)?'disabled':''}><span class="tw-ring"></span><span class="tw-img"><img src="${w.img}" alt="" style="transform:rotate(${w.rot||0}deg) scale(${w.sc||1})"></span><span class="tw-lab"><b>${w.name}</b><small>${spent(u,i,S)?'Déjà utilisée':w.fx}</small></span></button>`).join('')+`<span class="tw-hint">${S.hint}</span>`;
 host.appendChild(el);btn.classList.add('tw-open');wheel={el,btn,S,t0:performance.now(),closing:0};
 el.addEventListener('click',e=>{const b=e.target.closest('.tw-w');if(!b||b.disabled)return;e.stopPropagation();pick(+b.dataset.i,b);});
 requestAnimationFrame(tick);}
function layout(){const w=wheel;if(!w)return;const host=w.el.parentElement,hb=host.getBoundingClientRect(),bb=w.btn.getBoundingClientRect();
 const ox=bb.left-hb.left-10,oy=bb.top-hb.top+bb.height/2,G=172;return {ox,oy,G,pos:[2,1,0].map(j=>({x:ox-92-j*G,y:oy-44-(j===1?18:0)}))};}
function tick(){const w=wheel;if(!w)return;const now=performance.now(),q=(now-w.t0)/1000,L=layout();if(!L)return;
 const c=w.closing?(now-w.closing)/1000:0;if(w.closing&&c>.28){w.el.remove();w.btn.classList.remove('tw-open');wheel=null;return;}
 w.el.querySelectorAll('.tw-w').forEach((b,i)=>{const p=back((q-i*.07)/.38),o=ease((q-i*.07)/.2)*(1-ease(c/.25)),P=L.pos[i],x=L.ox+(P.x-L.ox)*p,y=L.oy+(P.y-L.oy)*p,s=(.25+.75*p)*(1-.3*ease(c/.25))*(b.classList.contains('is-picked')?1+.25*ease(c/.12):1);
  b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${s.toFixed(3)})`;b.style.opacity=o.toFixed(3);
  const r=b.querySelector('.tw-ring');r.style.transform=`rotate(${(q*40+i*120).toFixed(1)}deg)`;});
 const h=w.el.querySelector('.tw-hint');h.style.opacity=(ease((q-.3)/.3)*(1-ease(c/.2))).toFixed(3);h.style.transform=`translate(${(L.pos[1].x).toFixed(0)}px,${(L.oy-160).toFixed(0)}px) translateX(-50%)`;
 requestAnimationFrame(tick);}
function pick(i,b){const u=unit(),S=wheel?.S||SETS.toji;if(!u||spent(u,i,S))return;b.classList.add('is-picked');
 if(S===SETS.arise){if(tower())window.towerWheelPick=i;else if(pvp())window.tojiPvpPick=i;else{u.arisePick=SH[i].k;u.tojiPick=i;}const btn=wheel.btn;close();setTimeout(()=>{pass=true;try{btn.click();}finally{pass=false;}},260);return;}
 
 if(tower())window.towerWheelPick=i;else if(pvp())window.tojiPvpPick=i;else{u.tojiLast=i;u.tojiSwap=true;u.tojiPick=i;}const btn=wheel.btn;close();setTimeout(()=>{pass=true;try{btn.click();}finally{pass=false;}},260);}
document.addEventListener('click',e=>{const btn=e.target.closest&&e.target.closest('#viewRoot .story-battle button.arsenal-skill,#viewRoot .story-battle button.arise-skill');
 if(!btn){if(wheel&&!e.target.closest('.tw-wheel'))close();return;}if(pass)return;
 try{if(tower()){if(infinityPlayback.animating)return;}else{if(storyAnimating)return;if(!pvp()&&!state.story.battle)return;}}catch{return;}e.preventDefault();e.stopImmediatePropagation();if(wheel&&!wheel.closing)close();else open(btn);},true);
window.tojiWheel={open:()=>{const b=document.querySelector('#viewRoot .story-battle button.arsenal-skill,#viewRoot .story-battle button.arise-skill');if(b)open(b);},pick:i=>{const b=wheel?.el.querySelector(`.tw-w[data-i="${i}"]`);if(b)pick(i,b);}};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"toji-wheel.js");}
/* collection-mobile.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const KEY='yuro-cxm-open';
 const isOpen=()=>{try{return sessionStorage.getItem(KEY)==='1';}catch{return false;}};
 const remember=v=>{try{sessionStorage.setItem(KEY,v?'1':'0');}catch{}};
 function activeCount(tools){let n=0;const own=[...tools.querySelectorAll('.cxb-own')];if(own.length&&own.findIndex(b=>b.classList.contains('active'))>0)n++;
  for(const s of tools.querySelectorAll('select.cxb-sel'))if(s.selectedIndex>0)n++; n+=tools.querySelectorAll('.cxt-chip.is-on:not([data-cxt-role="all"]):not([data-cxt-type="all"])').length;return n;}
 function sync(tools,btn){const open=isOpen();tools.classList.toggle('cxm-open',open);btn.setAttribute('aria-expanded',String(open));const n=activeCount(tools);btn.innerHTML='Filtres'+(n?' <b>'+n+'</b>':'');btn.title=n?n+' filtre'+(n>1?'s':'')+' actif'+(n>1?'s':''):'Afficher les filtres';}
 function mount(){const tools=document.querySelector('.collection-layout .cxb-tools');if(!tools)return;let btn=tools.querySelector(':scope>.cxm-filter-btn');
  if(!btn){btn=document.createElement('button');btn.type='button';btn.className='cxm-filter-btn';btn.setAttribute('aria-controls','cxmFilters');const search=tools.querySelector(':scope>.cxb-search');if(search)search.after(btn);else tools.prepend(btn);
   btn.addEventListener('click',()=>{remember(!isOpen());sync(tools,btn);});
   tools.addEventListener('change',()=>sync(tools,btn));tools.addEventListener('click',e=>{if(e.target.closest('.cxb-own,.cxb-reset'))setTimeout(()=>sync(tools,btn),0);});}
  sync(tools,btn);}
 new MutationObserver(()=>{if(document.querySelector('.collection-layout .cxb-tools:not(:has(>.cxm-filter-btn))'))mount();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
 mount();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"collection-mobile.js");}
/* home-mobile.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const MQ=matchMedia('(max-width:700px)'),KEY='yuro-home-da';
 const STYLES=[['classic','Classique'],['losange','Losange']];
 const DEF='losange';
 const getDA=()=>{let v=DEF;try{v=localStorage.getItem(KEY)||DEF;}catch{}return STYLES.some(s=>s[0]===v)?v:DEF;};
 const setDA=v=>{try{localStorage.setItem(KEY,v);}catch{}};
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function clear(lobby){lobby.classList.remove('gxm',...STYLES.map(s=>'gxm-'+s[0]),'gxm-alt');lobby.querySelectorAll('.gxm-ui,.gxm-da').forEach(e=>e.remove());}
 const flag=on=>{on=!!on;if(document.documentElement.classList.contains('gxm-home')!==on)document.documentElement.classList.toggle('gxm-home',on);};
 function apply(){const lobby=document.querySelector('#viewRoot .gx-lobby');flag(!!lobby&&MQ.matches);if(!lobby)return;
  if(!MQ.matches){if(lobby.classList.contains('gxm'))clear(lobby);return;}
  const da=getDA();if(lobby.classList.contains('gxm-'+da))return;
  clear(lobby);lobby.classList.add('gxm','gxm-'+da);if(da!=='classic')lobby.classList.add('gxm-alt');
  if(da!=='classic')build(lobby,da);else{const g=document.createElement('div');g.className='gxm-ui gxm-ui-classic';g.setAttribute('aria-hidden','true');lobby.appendChild(g);}}
 function items(lobby){const tiles=[...lobby.querySelectorAll('.gx-menu-grid>.gx-tile:not(.gx-bp-tile)')];
  const list=tiles.map(t=>({id:t.dataset.gxGo,k:t.querySelector('.gx-tile-k')?.textContent||'',label:t.querySelector('.gx-tile-copy b')?.textContent||'',sub:t.querySelector('.gx-tile-copy small')?.textContent||'',
   meta:t.querySelector('.gx-tile-meta')?.textContent.trim()||'',main:t.classList.contains('is-wide'),accent:t.classList.contains('is-accent')}));
  const i=Math.max(0,list.findIndex(x=>x.main));if(i>0)list.unshift(list.splice(i,1)[0]);return list;}
 const btn=(x,cls,inner)=>`<button type="button" class="${cls}${x.accent?' is-accent':''}" data-gx-go="${esc(x.id)}">${inner}</button>`;
 const kj=(x,c='gxm-k')=>`<span class="${c}" lang="ja" aria-hidden="true">${esc(x.k)}</span>`;
 const mini=x=>btn(x,'gxm-mini',`${kj(x)}<b>${esc(x.label)}</b>`);
 const head=(t,n)=>`<div class="gxm-hd" aria-hidden="true"><small>${t}</small><i></i>${n?`<b>${n}</b>`:''}</div>`;
 function build(lobby,da){const L=items(lobby);if(!L.length)return;const [main,...rest]=L;const art=lobby.querySelector('.gx-art img')?.getAttribute('src')||'';
  const w=document.createElement('div');w.className='gxm-ui gxm-ui-'+da;let h='';
  if(da==='losange'){const four=rest.slice(0,4),more=rest.slice(4);
   h=`<div class="gxm-lz"><i class="gxm-lz-ring" aria-hidden="true"></i><i class="gxm-lz-ring2" aria-hidden="true"></i><i class="gxm-lz-h" aria-hidden="true"></i><i class="gxm-lz-v" aria-hidden="true"></i>
    ${four.map((x,i)=>btn(x,'gxm-lz-t gxm-lz-'+i,`${kj(x)}<b>${esc(x.label)}</b><small>${esc(x.sub)}</small>`)).join('')}
    ${btn(main,'gxm-lz-core',`<span class="gxm-lz-in">${kj(main)}<b>${esc(main.label)}</b></span>`)}</div>
    ${more.length?`<div class="gxm-more">${head('Autres modes')}<div class="gxm-grid">${more.map(mini).join('')}</div></div>`:''}`;}
  w.innerHTML=h;lobby.appendChild(w);
}
 
 function styleSection(){const body=document.querySelector('#viewRoot .gx-custom .gx-custom-body');
  if(!body||!MQ.matches||body.querySelector('.gxm-style')||document.querySelector('#viewRoot .gx-tabs .is-on')?.dataset.gxTab!=='menu')return;
  const da=getDA(),sec=document.createElement('section');sec.className='gxm-style';
  sec.innerHTML=`<h3><span>✦</span>Style de l’accueil (téléphone)</h3><div class="gx-seg">${STYLES.map(([k,l])=>`<button type="button" data-gxm-style="${k}" class="${da===k?'is-on':''}" aria-pressed="${da===k}">${l}</button>`).join('')}</div>`;
  body.prepend(sec);}
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-gxm-style]');if(!b)return;e.stopPropagation();setDA(b.dataset.gxmStyle);
  b.parentElement.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('is-on',on);x.setAttribute('aria-pressed',on);});apply();},true);
 function watch(){const v=document.getElementById('viewRoot');if(!v){setTimeout(watch,300);return;}
  new MutationObserver(()=>{const l=v.querySelector('.gx-lobby');flag(!!l&&MQ.matches);if(l&&MQ.matches&&!l.classList.contains('gxm-'+getDA()))apply();styleSection();}).observe(v,{childList:true,subtree:true});apply();}
 MQ.addEventListener?.('change',apply);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"home-mobile.js");}
/* fiche-v4.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof renderDetail!=='function'||typeof storyUnit!=='function')return;
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
 const nf=n=>Number(n||0).toLocaleString('fr-FR').replace(/ | /g,' ');
 const A='assets/ui/fiche/';
 const SITE={hp:'assets/ui/ico-hp2.webp',atk:'assets/ui/ico-atk3.webp'}; 
 const ic=(n,cls='')=>`<i class="fv-ic${cls?' '+cls:''}" style="--ic:url(${SITE[n]||A+n+'.webp'})" aria-hidden="true"></i>`;
 const star=(on,cls='')=>`<img class="fv-star${cls?' '+cls:''}" src="${A}star-${on?'on':'off'}.webp" alt="" draggable="false">`;
 const stars=(n,cls)=>Array.from({length:5},(_,i)=>star(i<n,cls)).join('');
 const arrow=`<img class="fv-arrow" src="${A}arrow.webp" alt="" draggable="false">`;
 const STAT={hp:{k:'hp',label:'Points de vie',short:'PV',col:'#ff6b8b'},atk:{k:'atk',label:'Attaque',short:'ATQ',col:'#ffb23f'},spd:{k:'spd',label:'Vitesse',short:'VIT',col:'#5fd4ff'},crit:{k:'crit',label:'Crit %',short:'CRIT',col:'#c58bff',unit:' %'}};
 const owns=c=>Number(state.qty?.[c.id])>0;
 const speedy=c=>typeof cardHasSpeed==='function'&&cardHasSpeed(c);
 const mods=c=>(owns(c)&&state.story?.eco?.mods?.[c.id])||[];

  
 function breakdown(c){
  const d=defaultCombatStats(c),m=hasManualCombatStats(c)?c.combatStats:{},
   hp0=Number.isInteger(m.hp)&&m.hp>=1?m.hp:d.hp,atk0=Number.isInteger(m.attack)&&m.attack>=1&&m.attack<=400?m.attack:d.attack,
   evo=typeof combatEvolutionMultiplier==='function'?combatEvolutionMultiplier(c):1,st=cardStarCount(c),sm=cardStarMultiplier(st),
   u=storyUnit(c),hpB=Math.round(hp0*evo),atkB=Math.round(atk0*evo),hpS=Math.round(hp0*sm*evo),atkS=Math.round(atk0*sm*evo),
   x=speedy(c)?cardExtraStats(c):{spd:0,crit:0},full=speedy(c)?cardFullExtras(c,owns(c)):{spd:0,crit:0};
  const src=[];
  if(st>0)src.push({kind:'star',name:'Éveil '+st+' étoile'+(st>1?'s':''),tag:'+'+cardStarBonus(st)+' % PV et ATQ',v:{hp:hpS-hpB,atk:atkS-atkB}});
  mods(c).forEach((md,i)=>{const v={};if(md.s==='hp')v.hp=Math.round(hpS*md.v/100);else if(md.s==='atk')v.atk=Math.round(atkS*md.v/100);else if(speedy(c))v[md.s]=md.s==='spd'?Math.round(x.spd*md.v/100):md.v;
   src.push({kind:'mod',name:'Module '+(i+1),tag:(ECO_STAT_LABEL?.[md.s]||md.s)+' +'+md.v+' %',v,dead:(md.s==='spd'||md.s==='crit')&&!speedy(c)});});
  return {stars:st,speed:speedy(c),u,src,
   hp:{base:hpB,total:u.maxHp,plus:u.maxHp-hpB},atk:{base:atkB,total:u.attack,plus:u.attack-atkB},
   spd:{base:x.spd,total:full.spd,plus:full.spd-x.spd},crit:{base:x.crit,total:full.crit,plus:full.crit-x.crit}};}
 globalThis.ficheStatBreakdown=breakdown;

 const head=(kanji,small,title,right='')=>`<header class="fv-h"><span class="fv-h-k" aria-hidden="true" lang="ja">${kanji}</span><span class="fv-h-t"><small>${small}</small><h3>${title}</h3></span>${right}</header>`;

 function statRow(s,v,on){const max=Math.max(1,v.total),bw=on?Math.max(4,Math.round(v.base/max*100)):0,pw=on?Math.round(v.plus/max*100):0;
  return `<div class="fv-stat${on?'':' is-off'}" style="--sc:${s.col}"><span class="fv-stat-ic">${ic(s.k)}</span><span class="fv-stat-l"><b>${s.label}</b><small>${on?'Total au combat '+nf(v.total)+(s.unit||''):'LR, EX et TRS seulement'}</small></span>
   <span class="fv-stat-v">${on?`<strong>${nf(v.base)}${s.unit?'<em>%</em>':''}</strong><ins class="${v.plus>0?'':'is-zero'}" title="Bonus du build">+${nf(v.plus)}${s.unit&&v.plus>0?'<em>%</em>':''}</ins>`:'<strong class="is-none">—</strong>'}</span>
   <span class="fv-stat-bar" aria-hidden="true"><i style="width:${bw}%"></i><u style="width:${pw}%"></u></span></div>`;}

 const chips=v=>Object.keys(STAT).filter(k=>v[k]).map(k=>`<span class="fv-chip" style="--sc:${STAT[k].col}">${ic(k)}<ins>+${nf(v[k])}${k==='crit'?' %':''}</ins></span>`).join('');

 function specialHTML(c){const t=typeof cardSpecialTechniques==='function'?cardSpecialTechniques(c):null;const k=typeof techniqueCategory==='function'?techniqueCategory(c):null,cat=k&&typeof TECH_CATEGORIES!=='undefined'?TECH_CATEGORIES[k]:null;
  const catChip=cat?`<span class="fv-cat" style="--sc:${cat.color}" title="Catégorie ${esc(cat.label)} : une seule par équipe">${ic('cat-'+k)}${esc(cat.label)}</span>`:'';
  const note=cat?`<p class="fv-note">Une seule carte <b style="color:${cat.color}">${esc(cat.label)}</b> par équipe.</p>`:'';
   
  const art=esc(t?.art||c.image||'');
  const para=txt=>String(txt||'').split(  /\s*\n\s*|(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Ý])/).filter(Boolean).map(x=>`<p class="fv-txt">${esc(x)}</p>`).join('');
  if(!t)return cat?`<div class="fv-block fv-tech"><header>${ic('tech')}<small>Catégorie</small>${catChip}</header>${note}</div>`:'';
  return `<div class="fv-block fv-tech"><header>${ic('tech')}<small>Technique${t.list.length>1?'s':''} spéciale${t.list.length>1?'s':''}</small>${catChip}</header><div class="fv-tech-list${t.list.length>1?' is-acc':''}">${t.list.map((x,i)=>`<article style="--sp:${x.color}"${t.list.length>1?` class="fv-acc${i===0?' is-open':''}"`:''}>${art?`<span class="fv-tech-art" aria-hidden="true"><img src="${art}" alt="" loading="lazy" draggable="false"></span>`:''}<div class="fv-tech-n"><b>${esc(x.name)}</b><small lang="ja">${esc(x.kanji)}</small><em>${ic('recharge')}${esc(x.tag)}</em>${t.list.length>1?`<button type="button" class="fv-tech-tg" aria-expanded="${i===0}" aria-label="${i===0?'Replier':'Dérouler'} ${esc(x.name)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button>`:''}</div><div class="fv-tech-d">${para(x.text)}</div></article>`).join('')}</div>${note}</div>`;}

  
 function statsHTML(c){const b=breakdown(c),tech=Math.round(b.atk.total*(()=>{ try{const k=typeof rwIdentify==='function'?rwIdentify({},c):'';return k&&typeof rwSkillMult==='function'?rwSkillMult({rw:k,attack:b.atk.total}):1.8;}catch{return 1.8;}})()),crit=Math.round(b.atk.total*1.5);
  return `<section class="combat-card-info fv-stats" aria-label="Statistiques de combat"><div class="fv-title"><b>Stats</b><small>Build actuel</small><span class="fv-legend"><b>Base</b><ins>+ Bonus</ins></span></div>
   <div class="fv-stats-l"><div class="fv-stat-list">${statRow(STAT.hp,b.hp,true)}${statRow(STAT.atk,b.atk,true)}${statRow(STAT.spd,b.spd,b.speed)}${statRow(STAT.crit,b.crit,b.speed)}</div>
   <div class="fv-dmg"><span>${ic('tech')}<small>Technique</small><b>${nf(tech)}</b></span>${b.speed?`<span>${ic('crit')}<small>Coup critique</small><b>${nf(crit)}</b></span>`:''}<span>${ic('recharge')}<small>Recharge</small><b>3 tours</b></span></div></div>
   ${specialHTML(c)||(b.speed?'<div class="fv-block"><p class="fv-note">Vitesse : chance de rejouer une fois par tour. Critique : chance qu’un coup fasse ×1,5 dégâts.</p></div>':'')}</section>`;}
 combatCardInfoHTML=statsHTML;

  
  
 function shardsHTML(card,st,owned){if(typeof ECO==='undefined'||typeof normalizeEco!=='function')return '';const e=state.story?.eco||normalizeEco(),need=ECO.starShards,pct=Math.min(100,e.shards/need*100);
  return `<div class="fv-block fv-shards"><header><img class="fv-shard-ic" src="assets/ui/story-map/eclat-etoile.webp" alt=""><small>Éclats d’étoile</small><b class="fv-cost-n">${e.shards} <small>/ ${need}</small></b></header><span class="fv-bar"><i style="width:${pct}%"></i></span>
   <button type="button" class="fv-btn" data-eco-star="${card.id}" ${!owned||st>=5||e.shards<need?'disabled':''}>${star(true,'fv-btn-star')}<span>+1 étoile<small>${need} éclats</small></span></button></div>`;}
 const upgradeBefore=typeof cardUpgradeHTML==='function'?cardUpgradeHTML:null;
  
 function goldPlan(card){if(typeof cardUpgradeOptions!=='function')return {o:null,gold:false,plan:cardUpgradePlan(card)};const o=cardUpgradeOptions(card),c=cardUpgradeGoldChoice.get(card.id),gold=o.goldExtra>0&&(c===undefined?!o.normal.ready:c===true);return {o,gold,plan:gold?o.withGold:o.normal};}
 function upgradeHTML(card){if(typeof cardUpgradePlan!=='function')return upgradeBefore?upgradeBefore(card):'';
  const gp=goldPlan(card),gold=gp.gold,gx=gp.o?gp.o.goldExtra:0;
  const st=cardStarCount(card),max=st===5,plan=gp.plan,next=plan.ready?plan.target:Math.min(5,st+1),stats=storyUnit(card),pick=cardUpgradePreviewStar.get(card.id),preview=Number.isInteger(pick)&&pick>=1&&pick<=5?pick:next,target=cardStatsAtStars(card,preview),owned=owns(card);
  const a=lastCardUpgradeAnim&&lastCardUpgradeAnim.id===card.id&&Date.now()-lastCardUpgradeAnim.at<2500?lastCardUpgradeAnim:null;
  const node=i=>{const n=i+1,ang=-90+i*72,fresh=a&&i>=a.from&&i<st;return `<button type="button" class="fv-node${i<st?' is-on':i===st?' is-next':''}${n===preview?' is-preview':''}${fresh?' just-earned':''}" style="--a:${ang}deg${fresh?`;--d:${(i-a.from)*.28+.15}s`:''}" data-upgrade-preview-star="${n}" data-upgrade-preview-card="${card.id}" aria-pressed="${n===preview}" aria-label="Voir les stats à ${n} étoile${n>1?'s':''}"><span><b>${n}</b>${star(i<st,'fv-node-star')}<small>+${cardStarBonus(n)} %</small></span></button>`;};
  const dHp=target.maxHp-stats.maxHp,dAtk=target.attack-stats.attack,same=preview===st,need=plan.cost,have=plan.available;
  const delta=d=>d>0?`<ins>+${nf(d)}</ins>`:d<0?`<del>${nf(d)}</del>`:'';
  const btn=max?'Éveil maximum atteint':!state.qty[card.id]?'Obtiens cette carte':!plan.ready?'Il manque '+Math.max(0,need-have)+' doublon'+(need-have>1?'s':''):`Éveiller <span class="fv-go-st">${st}${star(true)}</span>${arrow}<span class="fv-go-st">${next}${star(true)}</span>`;
  return `<section class="card-upgrade-panel fv-up${plan.ready&&!max?' is-ready':''}" aria-labelledby="cardUpgradeTitle"><div class="fv-title"><b id="cardUpgradeTitle">Éveil</b><small>Tes doublons ont du pouvoir</small><span class="fv-pill">${stars(st,'is-small')}</span></div>
   <div class="fv-up-grid"><div class="fv-ring-wrap"><div class="fv-ring${a?' is-upgrading':''}" role="group" aria-label="${st} étoiles sur 5 · touche une étoile pour voir ses stats"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="78" class="fv-ring-track"/><circle cx="100" cy="100" r="78" class="fv-ring-fill" style="stroke-dasharray:${(st/5*490).toFixed(1)} 490"/></svg>
    <div class="fv-core"><small>Éveil</small><b>${st}</b><span>+${cardStarBonus(st)} %</span></div>${[0,1,2,3,4].map(node).join('')}</div></div>
   <div class="fv-up-side"><div class="fv-block fv-effect"><header>${ic('tab-up')}<small>${same?'Niveau actuel':'Aperçu à '+preview+' étoile'+(preview>1?'s':'')}</small></header><p class="fv-txt">PV et attaque <ins>+${cardStarBonus(preview)} %</ins> au total.</p>
     <div class="fv-cmp" style="--sc:${STAT.hp.col}">${ic('hp')}<span>PV</span><strong>${nf(stats.maxHp)}</strong>${same?'':`${arrow}<strong>${nf(target.maxHp)}</strong>${delta(dHp)}`}</div>
     <div class="fv-cmp" style="--sc:${STAT.atk.col}">${ic('atk')}<span>ATQ</span><strong>${nf(stats.attack)}</strong>${same?'':`${arrow}<strong>${nf(target.attack)}</strong>${delta(dAtk)}`}</div></div>
    <div class="fv-block fv-cost"><header>${ic('dup')}<small>Doublons</small><b class="fv-cost-n">${have} <small>dispo · ${need} par étoile</small></b></header>
     ${plan.sources.length>1?`<label class="upgrade-source-label fv-select"><span>Doublons utilisés</span><select data-upgrade-source="${card.id}"><option value="auto" ${plan.choice==='auto'?'selected':''}>Tous les doublons compatibles</option>${plan.sources.map(c=>`<option value="${c.id}" ${String(plan.choice)===String(c.id)?'selected':''}>${esc(c.name)} · ${upgradeDuplicates(c,card,gold)} doublon(s)</option>`).join('')}</select></label>`:''}
     <div class="fv-mats">${plan.sources.map(c=>{const n=upgradeDuplicates(c,card,gold);return `<span class="fv-mat${n>=need?' is-ok':''}" title="${esc(c.name)} · ${c.id===card.id?'même forme':'forme de base compatible'}"><img src="${esc(c.image)}" alt="" loading="lazy" draggable="false"><b>${n}</b><i style="width:${Math.min(100,n/need*100)}%"></i></span>`;}).join('')}<p class="fv-txt">${plan.ready?`Ce clic utilise <b>${plan.steps*plan.cost}</b> doublon${plan.steps*plan.cost>1?'s':''}. `:''}Un exemplaire reste toujours dans ta collection.</p></div>${gx&&!max?`<button type="button" class="fv-gold${gold?' is-on':''}" data-fv-upgrade-gold="${card.id}" aria-pressed="${gold}"><i aria-hidden="true">極</i><span><b>${gold?'Copies Prestige utilisées':'Utiliser mes copies Prestige'}</b><small>${gx} ${gx>1?'copies Prestige compatibles':'copie Prestige compatible'}</small></span></button>`:''}</div>${shardsHTML(card,st,owned)}</div></div>
   <button class="fv-go" data-card-upgrade="${card.id}" ${max||!plan.ready||!owned?'disabled':''}>${btn}</button></section>`;}
 if(upgradeBefore)cardUpgradeHTML=upgradeHTML;

  
  
 const modSeen=new Map(),modFresh=new Map();
 function modNews(id,n){const prev=modSeen.get(id);modSeen.set(id,n);if(prev!=null&&n>prev)modFresh.set(id,{i:n-1,at:Date.now()});const f=modFresh.get(id);return f&&Date.now()-f.at<1600?f.i:-1;}
 const BONUS=()=>typeof ECO_MODULE_BONUS!=='undefined'?ECO_MODULE_BONUS:{hp:13,atk:13,spd:25,crit:25};
 const modSel={card:0,slot:false,stat:''};
 const modReady=c=>{try{const e=state.story?.eco;return (Number(state.qty?.[c.id])||0)>0&&e&&e.modules>0&&(e.mods?.[c.id]||[]).length<2;}catch{return false;}};
 function modulesHTML(c){const e=state.story?.eco||normalizeEco(),owned=owns(c),list=e.mods[c.id]||[],sp=speedy(c),b=breakdown(c),roman=['I','II'],fresh=modNews(c.id,list.length),BN=BONUS();
  const canPose=owned&&e.modules>0;
  const slot=i=>{const m=list[i];
   if(m){const col=STAT[m.s]?.col||'#fff',dead=(m.s==='spd'||m.s==='crit')&&!sp,isNew=i===fresh;
    const reel='';
    return `<div class="fv-mslot is-full${isNew?' is-new':''}${dead?' is-dead':''}" style="--sc:${col}"><span class="fv-hex"><img src="assets/module-chip.webp" alt="" draggable="false"><span class="fv-hex-stat">${reel||ic(m.s)}</span></span><small>Module ${roman[i]}</small><b>${esc(ECO_STAT_LABEL[m.s]||m.s)} <ins>+${m.v} %</ins></b>${dead?'<em>Sans effet : Vitesse et Crit seulement sur LR, EX et TRS</em>':`<span class="fv-mslot-tag">${STAT[m.s]?.label||''}</span>`}</div>`;}
   if(i>list.length)return `<div class="fv-mslot is-locked"><span class="fv-hex is-empty">${ic('lock')}</span><small>Module ${roman[i]}</small><b>Après le module ${roman[i-1]}</b></div>`;
   if(canPose){const on=modSel.card===c.id&&modSel.slot;return `<div class="fv-mslot is-ready${on?' is-sel':''}" data-fv-slot="${c.id}" role="button" tabindex="0" aria-pressed="${on?'true':'false'}"><span class="fv-hex is-empty">${ic('plus')}</span><small>Module ${roman[i]}</small><b>${on?'Sélectionné':'Libre'}</b><span class="fv-mslot-tag">${on?'Choisis sa stat':'Touche-le, puis choisis une stat ou glisse-la ici'}</span></div>`;}
   return `<div class="fv-mslot is-locked"><span class="fv-hex is-empty">${ic('lock')}</span><small>Module ${roman[i]}</small><b>${owned?'Aucun module':'Carte non obtenue'}</b><span class="fv-mslot-tag">${owned?`Fabrique-en un : ${ECO.powderPerModule} poudres`:'Obtiens-la pour poser des modules'}</span></div>`;};
  const res=(img,label,val,pct)=>`<span class="fv-res">${img}<span><small>${label}</small><b>${val}</b></span>${pct!=null?`<u style="width:${pct}%"></u>`:''}</span>`;
   
  const u=typeof storyUnit==='function'?storyUnit(c):null,mb=typeof ecoModBonus==='function'?ecoModBonus(c.id):{hp:0,atk:0,spd:0,crit:0},xs=typeof cardExtraStats==='function'?cardExtraStats(c):{spd:0,crit:0};
  const gainOf=k=>{const v=BN[k];if(!u)return '';if(k==='hp'){const raw=u.maxHp/(1+mb.hp/100);return '+'+nf(Math.round(raw*v/100))+' PV';}if(k==='atk'){const raw=u.attack/(1+mb.atk/100);return '+'+nf(Math.round(raw*v/100))+' ATQ';}if(k==='spd')return '+'+nf(Math.round(xs.spd*v/100))+' VIT';return '+'+v+' % de chance';};
  const pool=['hp','atk','spd','crit'].map(k=>{const has=list.some(m=>m.s===k),off=(k==='spd'||k==='crit')&&!sp,why=has?'Déjà posé':off?'LR, EX, TRS':'';const dis=!canPose||list.length>=2||has||off;
   return `<button type="button" class="fv-pick${has?' is-has':''}${off?' is-off':''}${!dis&&modSel.card===c.id&&modSel.stat===k?' is-sel':''}" style="--sc:${STAT[k].col}" data-eco-equip="${c.id}" data-eco-stat="${k}" ${dis?'disabled':''}><span class="fv-pick-ic">${ic(k)}</span><b>${STAT[k].label}</b><strong>+${BN[k]} %</strong><small>${why||gainOf(k)}</small></button>`;}).join('');
  const gains=['hp','atk','spd','crit'].map(k=>{const md=b.src.filter(s=>s.kind==='mod').reduce((n,s)=>n+(s.v[k]||0),0);return md?`<span class="fv-chip" style="--sc:${STAT[k].col}">${ic(k)}${STAT[k].short}<ins>+${nf(md)}${k==='crit'?' %':''}</ins></span>`:'';}).join('');
  queueMicrotask(()=>paintCardMods(c));
  return `<section class="mod-panel fv-mod" data-mod-card="${c.id}"><div class="fv-title"><b>Modules</b><small>Amélioration de combat</small><span class="fv-pill">${list.length} / 2</span></div>
   <div class="fv-mod-l"><div class="fv-mslots">${slot(0)}${slot(1)}</div>
   ${list.length<2?`<div class="fv-block fv-pool-box${canPose?' is-live':''}"><header>${ic('tab-mod')}<small>${canPose?'Choisis la stat du module '+roman[list.length]:'Bonus des modules'}</small></header><div class="fv-picks">${pool}</div><p class="fv-note">${canPose?'Une même stat ne peut être posée qu’une fois par perso.':owned?'Fabrique un module ('+ECO.powderPerModule+' poudres) pour le poser.':'Obtiens cette carte pour lui poser des modules.'}</p></div>`:''}</div><div class="fv-mod-r">
   ${gains?`<div class="fv-block fv-effect"><header>${ic('tab-mod')}<small>Gain sur la carte</small></header><div class="fv-chips">${gains}</div></div>`:''}
   <div class="fv-cols"><div class="fv-col"><div class="fv-res-row">${res('<img src="assets/module-chip.webp" alt="">','Modules',e.modules)}${res('<img src="assets/ui/story-map/poudre.webp" alt="">','Poudre',e.powder+' / '+ECO.powderPerModule,Math.min(100,e.powder/ECO.powderPerModule*100))}${res(ic('reset'),'Resets',e.resets)}</div></div>
   <div class="fv-col"><div class="fv-acts"><button type="button" class="fv-btn" data-eco-craft ${e.powder<ECO.powderPerModule?'disabled':''}>${ic('craft')}<span>Fabriquer<small>${ECO.powderPerModule} poudres</small></span></button><button type="button" class="fv-btn" data-eco-reset="${c.id}" ${!owned||!list.length||e.resets<1?'disabled':''}>${ic('reset')}<span>Supprimer<small>1 reset · modules perdus</small></span></button></div></div></div>
   <p class="fv-note fv-note-box">La poudre se gagne en Raid (1 par raid et par semaine) ; les resets à la boutique du Château. Un reset supprime les 2 modules du perso : il faut en fabriquer d’autres pour en reposer.</p></div></section>`;}
  
 function paintCardMods(c){const inner=document.querySelector('#cardDialog #flipCard .detail-card-inner');if(!inner||typeof normalizeEco!=='function')return;const e=state.story?.eco||normalizeEco(),list=e.mods[c.id]||[],f=modFresh.get(c.id),fresh=f&&Date.now()-f.at<1600?f.i:-1;
  let box=inner.querySelector(':scope > .fv-cmods');if(!owns(c)){box?.remove();return;}if(!box){box=document.createElement('div');box.className='fv-cmods';inner.append(box);}
  box.innerHTML=[0,1].map(i=>{const m=list[i];return m?`<span class="fv-cmod is-full${i===fresh?' is-new':''}" style="--sc:${STAT[m.s]?.col||'#fff'}" title="Module ${['I','II'][i]} : ${esc(ECO_STAT_LABEL[m.s]||m.s)} +${m.v} %">${ic(m.s)}<b>+${m.v}%</b></span>`:`<span class="fv-cmod" title="Emplacement de module libre"></span>`;}).join('');
  inner.classList.toggle('fv-modded',list.length>0);if(fresh>=0){inner.classList.remove('fv-mod-flash');void inner.offsetWidth;inner.classList.add('fv-mod-flash');inner.style.setProperty('--fc',STAT[list[fresh]?.s]?.col||'#fff');}}
 if(typeof ECO!=='undefined'&&typeof normalizeEco==='function'){globalThis.cardModulesHTML=modulesHTML;}

  
 const TABS=[['combat','tab-stats','Stats'],['upgrade','tab-up','Améliorer'],['modules','tab-mod','Modules'],['sell','tab-sell','Vendre']];
 function decorate(id){const root=document.querySelector('#detailContent'),panel=root?.querySelector('.cdx-panel.dv2'),c=typeof cardById==='function'?cardById(id):null;if(!panel||!c)return;try{paintCardMods(c);}catch{}
  root.querySelector('.detail-layout')?.classList.add('fv4');panel.classList.add('fv4');document.getElementById('cardDialog')?.classList.add('fv4-on');
  panel.querySelector('[data-dv2="bio"]')?.remove();
   
  const owned=Number(state.qty?.[c.id])||0,st=cardStarCount(c),tab=panel.dataset.tab||'combat',ready=typeof detailUpgradeReady==='function'&&detailUpgradeReady(c,owned);
  const meta=panel.querySelector('.dv2-chips');if(meta){meta.className='dv2-chips fv-meta';meta.innerHTML=`<span class="fv-meta-q"><b>×${owned}</b>exemplaire${owned>1?'s':''}</span><span class="fv-meta-s" aria-label="${st} étoiles sur 5">${stars(st)}</span>`;}
  const nav=panel.querySelector('.dv2-tabs');if(nav){nav.className='dv2-tabs fv-tabs';nav.innerHTML=TABS.map(([k,icon,l])=>`<button type="button" role="tab" data-dv2-tab="${k}" aria-selected="${tab===k}">${ic(icon,'fv-tab-ic')}<b>${l}</b>${(k==='upgrade'&&ready)||(k==='modules'&&modReady(c))?`<i class="fv-dot" aria-label="${k==='upgrade'?'amélioration possible':'module à poser'}">!</i>`:''}</button>`).join('');}
  const sell=panel.querySelector('[data-dv2="sell"]');if(sell&&!sell.querySelector('.fv-title'))sell.insertAdjacentHTML('afterbegin','<div class="fv-title"><b>Vendre</b><small>Revente au ki</small></div>');
   
  if(nav&&!panel.querySelector('.fv-body')){meta?.remove();panel.prepend(nav);const body=document.createElement('div');body.className='fv-body';nav.after(body);panel.querySelectorAll(':scope > .dv2-panel').forEach(p=>body.append(p));}}
  
 function fit(){const p=document.querySelector('#cardDialog[open] .cdx-panel.fv4');if(!p)return;placeRail();if(innerWidth<=760){if(p.style.zoom)p.style.zoom='';return;}
   
  const z=Number(p.style.zoom)||1,r=p.getBoundingClientRect(),h=r.height/z,w=r.width/z,col=document.querySelector('#cardDialog .detail-card-column'),cw=col?col.getBoundingClientRect().width:0;
  const availH=innerHeight-48,availW=innerWidth>=1400?innerWidth-cw-44-120:Infinity,nz=Math.max(.5,Math.min(1,availH/h,availW/w));if(Math.abs(nz-z)>.005)p.style.zoom=nz>=.995?'':nz.toFixed(3);}
  
 function placeRail(){const rail=document.querySelector('#cardDialog .cdd-rail'),card=document.querySelector('#cardDialog #flipCard'),col=rail?.parentElement;if(!rail||!card||!col)return;
  const clear=()=>{['right','scale','top','transform-origin','display'].forEach(k=>rail.style.removeProperty(k));rail.classList.remove('fv-rail-compact');};
  if(innerWidth<=1100){clear();return;}rail.style.removeProperty('display');if(getComputedStyle(rail).position!=='absolute'){clear();return;}
   
  const off=el=>{let x=0,y=0;for(let e=el;e&&e!==col;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop;if(e.offsetParent&&!col.contains(e.offsetParent)&&e.offsetParent!==col)break;}return {x,y};};
  const o=off(card),cw=card.offsetWidth,ch=card.offsetHeight;if(!cw)return;let colLeft=0;for(let e=col;e;e=e.offsetParent)colLeft+=e.offsetLeft;const room=colLeft+o.x-12;
  let sc=Math.max(.6,Math.min(1.15,ch/560));if(room<230*sc)sc=room/230;const compact=sc<.6;rail.classList.toggle('fv-rail-compact',compact);
  if(compact){rail.style.removeProperty('scale');if(room<64){rail.style.setProperty('display','none');return;}rail.style.setProperty('right',Math.round(col.offsetWidth-o.x+12)+'px');rail.style.setProperty('top',Math.round(o.y+ch/2)+'px');return;}
  rail.style.setProperty('scale',sc.toFixed(3));rail.style.setProperty('transform-origin','right center');rail.style.setProperty('right',Math.round(col.offsetWidth-o.x+6)+'px');rail.style.setProperty('top',Math.round(o.y+ch/2)+'px');}
 let fitRaf=0;const fitSoon=()=>{cancelAnimationFrame(fitRaf);fitRaf=requestAnimationFrame(fit);};
 const ro=typeof ResizeObserver==='function'?new ResizeObserver(fitSoon):null;
 addEventListener('resize',fitSoon);document.addEventListener('click',e=>{if(e.target.closest?.('#cardDialog'))setTimeout(fitSoon,30);},true);
 

 const sfx=k=>{try{if(typeof yuroSfx==='function')yuroSfx(k);}catch{}};
 const curCard=()=>Number(document.querySelector('#cardDialog [data-mod-card]')?.dataset.modCard)||0;
 function modRefresh(){const id=curCard(),c=id&&cardById(id);if(!c)return;const p=document.querySelector('#cardDialog [data-dv2="modules"]');if(p)p.innerHTML=modulesHTML(c);const cb=document.querySelector('#cardDialog [data-dv2="combat"]');if(cb&&typeof combatCardInfoHTML==='function')cb.innerHTML=combatCardInfoHTML(c);paintCardMods(c);const mt=document.querySelector('#cardDialog .fv-tabs [data-dv2-tab="modules"]');if(mt){const on=modReady(c),dot=mt.querySelector('.fv-dot');if(on&&!dot)mt.insertAdjacentHTML('beforeend','<i class="fv-dot" aria-label="module à poser">!</i>');else if(!on)dot?.remove();}}
 const awake=(()=>{let rt=null,r=null,raw=null,ev=[],run=false;const B='assets/ui-fx/eff_equipment_grade_up/eff_equipment_grade_up';
  const load=()=>raw||(raw=(rt||(rt=window.spine?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src='assets/vfx/spine-webgl-3.8.js';s.onload=ok;s.onerror=ko;document.head.append(s);}))).then(()=>Promise.all([fetch(B+'.atlas').then(x=>x.text()),fetch(B+'.json').then(x=>x.json()),new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=B+'.webp';})])).catch(()=>{raw=null;return null;}));
  function setup(q){if(r)return r;const sp=window.spine,cv=document.createElement('canvas');cv.className='fv-awake-fx';const ctx=new sp.webgl.ManagedWebGLRenderingContext(cv,{alpha:true,premultipliedAlpha:true}),gl=ctx.gl,R=new sp.webgl.SceneRenderer(cv,ctx);
   const atlas=new sp.TextureAtlas(q[0],()=>new sp.webgl.GLTexture(ctx,q[2])),sd=new sp.SkeletonJson(new sp.AtlasAttachmentLoader(atlas)).readSkeletonData(q[1]);
   const BB=R.batcher,ob=BB.begin.bind(BB),bl=b=>{if(b.dstBlend===gl.ONE)gl.blendFuncSeparate(b.srcBlend,gl.ONE,gl.ZERO,gl.ONE);else gl.blendFuncSeparate(b.srcBlend,b.dstBlend,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);};BB.begin=function(s){ob(s);bl(this);};BB.setBlendMode=function(s,d){this.srcBlend=s;this.dstBlend=d;if(this.isDrawing){this.flush();bl(this);}};
   (document.getElementById('cardDialog')||document.body).append(cv);return r={cv,gl,R,sd,sk:new sp.Skeleton(sd),st:new sp.AnimationState(new sp.AnimationStateData(sd)),W:0,H:0};}
  function bounds(a){const {sk,st}=r,sp=window.spine;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const f of [.3,.5,.7]){sk.setToSetupPose();st.clearTracks();st.setAnimation(0,a.name,false);st.update(a.duration*f);st.apply(sk);for(const s of sk.slots)if(s.data.name!=="box_01")s.setAttachment(null);sk.x=sk.y=0;sk.scaleX=sk.scaleY=1;sk.updateWorldTransform();const o=new sp.Vector2(),z=new sp.Vector2();sk.getBounds(o,z,[]);if(z.x>0&&isFinite(o.x)&&z.x<1e5){x0=Math.min(x0,o.x);y0=Math.min(y0,o.y);x1=Math.max(x1,o.x+z.x);y1=Math.max(y1,o.y+z.y);}}return x0<x1?{cx:(x0+x1)/2,cy:(y0+y1)/2,w:x1-x0,h:y1-y0}:{cx:0,cy:0,w:400,h:400};}
  function frame(){if(!ev.length){run=false;r.gl.clearColor(0,0,0,0);r.gl.clear(r.gl.COLOR_BUFFER_BIT);r.cv.style.display='none';return;}requestAnimationFrame(frame);
   const W=innerWidth,H=innerHeight;if(r.W!==W||r.H!==H){r.W=r.cv.width=W;r.H=r.cv.height=H;}r.cv.style.display='';const {gl,R,sk,st,sd}=r,c=R.camera;gl.viewport(0,0,W,H);c.position.x=W/2;c.position.y=H/2;c.viewportWidth=W;c.viewportHeight=H;c.update();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);R.begin();
   const a=sd.findAnimation('legend')||sd.animations[0],now=performance.now()/1000;for(let i=ev.length-1;i>=0;i--){const e=ev[i],lt=(now-e.t0)*.6;if(lt>a.duration||!e.el.isConnected){ev.splice(i,1);continue;}const b=e.el.getBoundingClientRect(),m=r.m||(r.m=bounds(a)),kx=b.width*1.2/m.w,ky=b.height*1.16/m.h;
    sk.setToSetupPose();st.clearTracks();st.setAnimation(0,a.name,false);st.update(lt);st.apply(sk);sk.scaleX=kx;sk.scaleY=ky;sk.x=b.left+b.width/2-m.cx*kx;sk.y=H-(b.top+b.height/2)-m.cy*ky;sk.color.set(e.tint[0],e.tint[1],e.tint[2],1);sk.updateWorldTransform();R.drawSkeleton(sk,false);}
   R.end();}
  return async(el,tint)=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const q=await load();if(!q||!el?.isConnected)return;try{setup(q);const host=document.getElementById('cardDialog');if(host&&r.cv.parentNode!==host)host.append(r.cv);}catch{return;}ev.push({el,tint,t0:performance.now()/1000});if(!run){run=true;requestAnimationFrame(frame);}};})();
 const hex2rgb=h=>{const m=/^#?([0-9a-f]{6})/i.exec(h||'');if(!m)return [1,1,1];const n=parseInt(m[1],16);return [(n>>16&255)/255*.6+.4,(n>>8&255)/255*.6+.4,(n&255)/255*.6+.4];};
 function rankUpFx(stat){const inner=document.querySelector('#cardDialog #flipCard .detail-card-inner');if(!inner)return;const col=STAT[stat]?.col||'#fff';
  inner.querySelector(':scope>.fv-rankup')?.remove();const fx=document.createElement('div');fx.className='fv-rankup';fx.style.setProperty('--sc',col);
  fx.innerHTML='<i class="fv-ru-glow"></i><i class="fv-ru-sweep"></i>'+Array.from({length:12},(_,i)=>`<i class="fv-ru-arrow" style="--x:${4+((i*37)%84)}%;--d:${(.15+i*.06).toFixed(2)}s;--s:${(.7+((i*13)%6)/10).toFixed(2)}"></i>`).join('')+`<b class="fv-ru-label">${ic(stat)}<span>${esc(STAT[stat]?.label||'')} +${BONUS()[stat]} %</span></b>`;
  inner.append(fx);setTimeout(()=>fx.remove(),2200);awake(inner,hex2rgb(col));}
 let modBusy=false;
 async function placeModule(id,stat){if(modBusy)return;const card=cardById(id);if(!card||typeof ecoEquipModule!=='function')return;const snap=structuredClone(state.story.eco);
  try{ecoEquipModule(id,stat);}catch(err){notify(err?.message||'Module impossible.');sfx('error');return;}
  modSel.card=0;modSel.slot=false;modSel.stat='';sfx('upgrade');modRefresh();rankUpFx(stat);
  const live=typeof cloudIsLive==='function'&&cloudIsLive()&&typeof authorityImmediate==='function';
  if(!live){if(typeof save==='function')save();return;}
   
  state.story.eco=snap;modBusy=true;let ok=false;
  try{ok=await authorityImmediate({kind:'eco',action:'equip',cardId:id,stat});}catch{ok=false;}finally{modBusy=false;}
  if(!ok)notify('Le module n’a pas pu être posé, réessaie.');
  modRefresh();}
 function selectSlot(id){if(modSel.card!==id){modSel.card=id;modSel.stat='';}modSel.slot=true;sfx('tick');if(modSel.stat)return placeModule(id,modSel.stat);modRefresh();}
 function selectStat(id,stat){if(modSel.card!==id){modSel.card=id;modSel.slot=false;}sfx('tick');if(modSel.slot)return placeModule(id,stat);modSel.stat=modSel.stat===stat?'':stat;modRefresh();}
 let drag=null,dragEnd=0;
 document.addEventListener('click',e=>{if(Date.now()-dragEnd<350&&e.target.closest?.('#cardDialog .fv-pick,#cardDialog [data-fv-slot]')){e.preventDefault();e.stopImmediatePropagation();return;}
  const pick=e.target.closest?.('#cardDialog .fv-pick[data-eco-stat]');if(pick){e.preventDefault();e.stopImmediatePropagation();if(!pick.disabled)selectStat(Number(pick.dataset.ecoEquip),pick.dataset.ecoStat);return;}
  const slot=e.target.closest?.('#cardDialog [data-fv-slot]');if(slot){e.preventDefault();e.stopImmediatePropagation();selectSlot(Number(slot.dataset.fvSlot));}},true);
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('#cardDialog [data-fv-slot]')){e.preventDefault();selectSlot(Number(e.target.dataset.fvSlot));}});
  
 document.addEventListener('pointerdown',e=>{const pick=e.target.closest?.('#cardDialog .fv-pick[data-eco-stat]:not(:disabled)');if(!pick||e.button>0)return;
  drag={pick,x:e.clientX,y:e.clientY,id:e.pointerId,on:false,touch:e.pointerType!=='mouse',t:Date.now(),ghost:null};});
 function dragMove(e){if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.on){if(Math.hypot(dx,dy)<8)return;if(drag.touch&&Date.now()-drag.t<180){drag=null;return;}drag.on=true;const g=document.createElement('div');g.className='fv-drag-ghost';g.style.setProperty('--sc',drag.pick.style.getPropertyValue('--sc'));g.innerHTML=drag.pick.querySelector('.fv-pick-ic').outerHTML;document.body.append(g);drag.ghost=g;document.documentElement.classList.add('fv-dragging');sfx('card-pick');}
  e.preventDefault();drag.ghost.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const over=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('#cardDialog [data-fv-slot]');document.querySelectorAll('#cardDialog [data-fv-slot].is-over').forEach(s=>s!==over&&s.classList.remove('is-over'));over?.classList.add('is-over');}
 function dragStop(e){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;if(!d.on)return;dragEnd=Date.now();d.ghost?.remove();document.documentElement.classList.remove('fv-dragging');
  const over=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('#cardDialog [data-fv-slot]');if(over&&e.type==='pointerup'){modSel.card=Number(over.dataset.fvSlot);placeModule(modSel.card,d.pick.dataset.ecoStat);}else document.querySelectorAll('#cardDialog .is-over').forEach(s=>s.classList.remove('is-over'));}
 addEventListener('pointermove',dragMove,{passive:false});addEventListener('pointerup',dragStop);addEventListener('pointercancel',dragStop);
 addEventListener('touchmove',e=>{if(drag?.on)e.preventDefault();},{passive:false});
 

 const dlgOpen=id=>typeof detailId!=='undefined'&&detailId===id&&document.getElementById('cardDialog')?.open;
 const later=f=>typeof requestIdleCallback==='function'?requestIdleCallback(f,{timeout:1800}):setTimeout(f,900);
 const liveCloud=()=>typeof cloudIsLive==='function'&&cloudIsLive()&&typeof authorityImmediate==='function';
 function behind(){later(()=>{try{if(typeof updateStats==='function')updateStats();if(typeof renderView==='function'&&(view!=='combat'||typeof storyAnimating==='undefined'||!storyAnimating))renderView();}catch{}});}
 function showUp(id){detailTab='upgrade';if(typeof cardElementCache!=='undefined')cardElementCache.clear();renderDetail(id);}
 function starFx(id,from,to){if(!(to>from))return;sfx('upgrade');const dlg=document.getElementById('cardDialog');if(!dlg)return;
  const ring=dlg.querySelector('.fv-ring');if(ring){const fill=ring.querySelector('.fv-ring-fill');if(fill){fill.style.setProperty('--d0',(from/5*490).toFixed(1));fill.style.setProperty('--d1',(to/5*490).toFixed(1));fill.classList.add('is-grow');}
   ring.querySelector('.fv-core')?.classList.add('is-bump');
   for(let i=from;i<to;i++){const d=((i-from)*.28+.15).toFixed(2),bu=document.createElement('i');bu.className='fv-burst';bu.style.cssText=`--a:${-90+i*72}deg;--d:${d}s`;
    bu.innerHTML='<i class="fv-burst-wave"></i>'+Array.from({length:8},(_,k)=>`<img class="fv-burst-star" src="${A}star-on.webp" alt="" style="--r:${k*45+22}deg;--k:${(.6+(k%3)*.2).toFixed(1)}">`).join('');ring.append(bu);setTimeout(()=>bu.remove(),1900+(to-from)*300);}}
  dlg.querySelectorAll('.fv-pill .fv-star,.fv-meta-s .fv-star').forEach(el=>{const i=[...el.parentNode.children].indexOf(el);if(i>=from&&i<to){el.style.setProperty('--d',((i-from)*.28+.35).toFixed(2)+'s');el.classList.add('fv-star-pop');}});
  const inner=dlg.querySelector('#flipCard .detail-card-inner');if(inner)awake(inner,[1,.86,.42]);}
  
 let starBusy=false;
 document.addEventListener('click',async e=>{const b=e.target.closest?.('#cardDialog [data-eco-star]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(b.disabled||starBusy||typeof ecoStarUp!=='function')return;
  const id=Number(b.dataset.ecoStar),card=cardById(id);if(!card)return;state.story.cardStars=state.story.cardStars||{};
  const from=cardStarCount(card),snapE=structuredClone(state.story.eco),had=Object.prototype.hasOwnProperty.call(state.story.cardStars,id),snapS=state.story.cardStars[id];
  let to;try{to=ecoStarUp(id);}catch(err){notify(err?.message||'Amélioration impossible');sfx('error');return;}
  cardUpgradePreviewStar.delete(id);lastCardUpgradeAnim={id,from,at:Date.now()};showUp(id);starFx(id,from,to);notify('★ '+card.name+' · '+to+' / 5 étoiles · +'+cardStarBonus(to)+' %');
  if(!liveCloud()){if(typeof save==='function')save();behind();return;}
   
  state.story.eco=snapE;if(had)state.story.cardStars[id]=snapS;else delete state.story.cardStars[id];
  starBusy=true;let ok=false;try{ok=await authorityImmediate({kind:'eco',action:'star',cardId:id});}catch{ok=false;}finally{starBusy=false;}
  if(!ok){notify('L’étoile n’a pas pu être ajoutée, réessaie.');lastCardUpgradeAnim=null;if(dlgOpen(id))showUp(id);}behind();},true);
 document.addEventListener('click',e=>{const b=e.target.closest?.('#cardDialog [data-fv-upgrade-gold]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const id=Number(b.dataset.fvUpgradeGold),card=cardById(id);if(!card)return;cardUpgradeGoldChoice.set(id,!goldPlan(card).gold);showUp(id);},true);
  
 document.addEventListener('click',async e=>{const b=e.target.closest?.('#cardDialog .fv-go[data-card-upgrade]');if(!b||b.disabled)return;e.preventDefault();e.stopImmediatePropagation();
  const id=Number(b.dataset.cardUpgrade),card=cardById(id);if(!card)return;const stars=cardStarCount(card),gp=goldPlan(card),plan=gp.plan,gold=gp.gold;
  if(stars>=5||!plan.ready){notify('Il faut '+(plan.cost===1?'un doublon compatible':'deux doublons compatibles')+' et conserver un exemplaire de cette carte.');return;}
  const command={kind:'upgrade',cardId:id,stars,target:plan.target,source:cardUpgradeSourceChoice.get(id)||'auto',gold},live=liveCloud();
   
  if(live&&((typeof authorityBusy!=='undefined'&&authorityBusy)||cloudSaveState?.blocked)){b.disabled=true;if(await authorityImmediate(command)){const s=cardStarCount(card);lastCardUpgradeAnim={id,from:stars,at:Date.now()};if(dlgOpen(id)){showUp(id);starFx(id,stars,s);}notify('★ '+card.name+' · '+s+' / 5 étoiles');behind();}else if(b.isConnected)b.disabled=false;return;}
  let s;try{s=upgradeCard(id,stars,plan.spend,plan.target,gold);}catch(err){notify(err?.message||'Amélioration impossible');sfx('error');return;}
  showUp(id);starFx(id,stars,s);notify('★ '+card.name+' · '+s+' / 5 étoiles · +'+cardStarBonus(s)+' %');behind();
  if(live&&typeof authorityBackground==='function')void authorityBackground(command,()=>{if(typeof updateStats==='function')updateStats();if(dlgOpen(id)){lastCardUpgradeAnim=null;showUp(id);}});},true);
 const base=renderDetail;renderDetail=function(id){const r=base.apply(this,arguments);try{decorate(id);const b=document.querySelector('#cardDialog .cdx-panel.fv4 .fv-body');if(ro&&b){ro.disconnect();ro.observe(b);}fitSoon();setTimeout(fitSoon,700);}catch(e){console.warn('[fiche-v4]',e);}return r;};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"fiche-v4.js");}
if(!globalThis.__yuroSkip)try{(()=>{document.addEventListener('click',e=>{const h=e.target.closest?.('#detailContent .fv-tech-list.is-acc .fv-tech-n');if(!h)return;const a=h.closest('article');if(!a)return;
  const open=!a.classList.contains('is-open');
  for(const x of a.parentElement.children){const on=open&&x===a;x.classList.toggle('is-open',on);const b=x.querySelector('.fv-tech-tg');if(b){b.setAttribute('aria-expanded',String(on));const n=x.querySelector('.fv-tech-n b')?.textContent||'';b.setAttribute('aria-label',(on?'Replier ':'Dérouler ')+n);}}
  if(typeof sfx==='function')try{sfx('click');}catch{}
  if(typeof fitSoon==='function')try{fitSoon();}catch{}});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"fiche-v4.js");}
/* card-sell-market.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 if(typeof renderDetail!=='function')return;
 const TTL=60000,cache=new Map(),inflight=new Map();
 const nf=v=>Math.round(Number(v)||0).toLocaleString('fr-FR');
 const esc=v=>typeof escapeHTML==='function'?escapeHTML(String(v)):String(v).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);
 const keyOf=c=>typeof marketCardKey==='function'?marketCardKey(c):null;
 const ago=t=>typeof marketAgo==='function'?marketAgo(t):'';
 const unsellable=c=>{try{return typeof marketUnsellable==='function'&&marketUnsellable(c);}catch{return false;}};
 const gold=x=>x?.prestige===true||x?.card?.prestige===true;

 function load(key){const hit=cache.get(key);if(hit&&Date.now()-hit.at<TTL)return Promise.resolve(hit.data);if(inflight.has(key))return inflight.get(key);
  const p=fetch('/api/market?card='+encodeURIComponent(key)+'&sales=1',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(10000)})
   .then(async r=>{const d=await r.json().catch(()=>null);if(!r.ok||!d||!Array.isArray(d.listings))throw new Error('market');return d;})
   .then(d=>{const me=d.accountId,offers=d.listings.filter(l=>(l.kind||'sale')==='sale'&&!gold(l)),others=offers.filter(l=>l.seller_id!==me);
    const sales=(Array.isArray(d.sales)?d.sales:[]).filter(s=>!gold(s)&&Number(s.price)>0).map(s=>({at:Date.parse(s.created_at),value:Number(s.price)})).filter(s=>Number.isFinite(s.at)).sort((a,b)=>a.at-b.at);
    const pool=others.length?others:offers,low=pool.length?Math.min(...pool.map(l=>Number(l.price)||Infinity)):null;
    const data={low:Number.isFinite(low)?low:null,count:pool.length,sales,hasSales:Array.isArray(d.sales)};cache.set(key,{at:Date.now(),data});return data;})
   .finally(()=>inflight.delete(key));
  inflight.set(key,p);return p;}

 

 const LOC={fr:'fr-FR',en:'en-GB',es:'es-ES',de:'de-DE',zh:'zh-CN'};
 const loc=()=>LOC[globalThis.yuroLang]||'fr-FR';
  
 const DAYFMT=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris'}),DAY=86400000,dayKey=t=>DAYFMT.format(new Date(t)),dayTs=k=>Date.parse(k+'T12:00:00Z');
 const dayLabel=t=>new Date(t).toLocaleDateString(loc(),{day:'numeric',month:'short',timeZone:'UTC'});
 const compact=v=>v>=1e6?(v/1e6).toLocaleString('fr-FR',{maximumFractionDigits:v>=1e7?0:1})+' M':v>=1e4?(v/1e3).toLocaleString('fr-FR',{maximumFractionDigits:v>=1e5?0:1})+' k':nf(v);
 function niceStep(span,n){const raw=span/Math.max(1,n),p=10**Math.floor(Math.log10(raw||1)),f=raw/p;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p;}
  
 function daily(points){const by=new Map();for(const p of points){const k=dayKey(p.at);const d=by.get(k)||{k,at:dayTs(k),sum:0,n:0,min:Infinity,max:-Infinity};d.sum+=p.value;d.n++;d.min=Math.min(d.min,p.value);d.max=Math.max(d.max,p.value);by.set(k,d);}
  return [...by.values()].sort((a,b)=>a.at-b.at).map(d=>({...d,value:d.sum/d.n}));}
  
 function smooth(xy){const n=xy.length;if(n<2)return '';if(n===2)return `M${xy[0][0].toFixed(1)},${xy[0][1].toFixed(1)} L${xy[1][0].toFixed(1)},${xy[1][1].toFixed(1)}`;
  const dx=[],s=[],m=[];for(let i=0;i<n-1;i++){dx[i]=xy[i+1][0]-xy[i][0]||1e-6;s[i]=(xy[i+1][1]-xy[i][1])/dx[i];}
  m[0]=s[0];m[n-1]=s[n-2];for(let i=1;i<n-1;i++)m[i]=s[i-1]*s[i]<=0?0:3*(dx[i-1]+dx[i])/((2*dx[i]+dx[i-1])/s[i-1]+(dx[i]+2*dx[i-1])/s[i]);
  let d=`M${xy[0][0].toFixed(1)},${xy[0][1].toFixed(1)}`;
  for(let i=0;i<n-1;i++){const h=dx[i]/3;d+=` C${(xy[i][0]+h).toFixed(1)},${(xy[i][1]+m[i]*h).toFixed(1)} ${(xy[i+1][0]-h).toFixed(1)},${(xy[i+1][1]-m[i+1]*h).toFixed(1)} ${xy[i+1][0].toFixed(1)},${xy[i+1][1].toFixed(1)}`;}
  return d;}
 function chartSVG(points,low,W,H){
  const days=daily(points),today=dayTs(dayKey(Date.now()));
  let start=days[0].at,end=Math.max(today,days.at(-1).at);if(end-start<DAY){start=end-DAY;}
  const vals=points.map(p=>p.value).concat(low!=null?[low]:[]),vmin=Math.min(...vals),vmax=Math.max(...vals),span=vmax-vmin||Math.max(1,vmax*.2);
  const step=niceStep(span*1.25,3),lo=Math.max(0,Math.floor((vmin-span*.12)/step)*step),hi=Math.ceil((vmax+span*.12)/step)*step||step;
  const ticks=[];for(let v=lo;v<=hi+step/2;v+=step)ticks.push(v);
  const labW=Math.max(...ticks.map(t=>compact(t).length))*6.6+10,mob=W<420;
  const pad={l:labW,r:mob?12:16,t:14,b:26},iw=W-pad.l-pad.r,ih=H-pad.t-pad.b;
  const x=t=>pad.l+(t-start)/(end-start)*iw,y=v=>pad.t+(1-(v-lo)/(hi-lo||1))*ih,bottom=pad.t+ih;
  const xy=days.map(d=>[x(d.at),y(d.value)]),curve=smooth(xy);
  const grid=ticks.map(v=>`<line class="csm-grid" x1="${pad.l}" x2="${W-pad.r}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/><text class="csm-ty" x="${pad.l-8}" y="${(y(v)+3.5).toFixed(1)}">${compact(v)}</text>`).join('');
   
  const nx=mob?3:4,xt=[];for(let i=0;i<nx;i++){const t=start+(end-start)*i/(nx-1),k=dayKey(t);if(!xt.some(o=>o.k===k))xt.push({k,t:dayTs(k)});}
  const xlab=xt.map((o,i)=>`<text class="csm-tx" x="${x(Math.min(end,Math.max(start,o.t))).toFixed(1)}" y="${H-7}" text-anchor="${i===0?'start':i===xt.length-1?'end':'middle'}">${i===xt.length-1&&o.k===dayKey(today)?'Aujourd’hui':dayLabel(o.t)}</text>`).join('');
  const area=xy.length>1?`<path class="csm-area" d="${curve} L${xy.at(-1)[0].toFixed(1)},${bottom} L${xy[0][0].toFixed(1)},${bottom} Z" fill="url(#csmFill)"/>`:'';
  const line=xy.length>1?`<path class="csm-glow" d="${curve}"/><path class="csm-line" d="${curve}" pathLength="1"/>`:'';
  const raw=points.length>days.length?points.map(p=>`<circle class="csm-raw" cx="${x(dayTs(dayKey(p.at))).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="2.6"/>`).join(''):'';
  const dots=days.map((d,i)=>`<circle class="csm-dot${i===days.length-1?' is-last':''}" cx="${xy[i][0].toFixed(1)}" cy="${xy[i][1].toFixed(1)}" r="${i===days.length-1?5:3.4}"/>`).join('');
   
  const lx=xy.at(-1),carry=lx[0]<W-pad.r-2?`<line class="csm-carry" x1="${lx[0].toFixed(1)}" x2="${W-pad.r}" y1="${lx[1].toFixed(1)}" y2="${lx[1].toFixed(1)}"/>`:'';
  const ask=low!=null?`<line class="csm-ask" x1="${pad.l}" x2="${W-pad.r}" y1="${y(low).toFixed(1)}" y2="${y(low).toFixed(1)}"/>`:'';
  const svg=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Historique des ventes sur 30 jours"><defs><linearGradient id="csmFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3dff9a" stop-opacity=".32"/><stop offset="1" stop-color="#3dff9a" stop-opacity="0"/></linearGradient></defs>${grid}<line class="csm-base" x1="${pad.l}" x2="${W-pad.r}" y1="${bottom}" y2="${bottom}"/>${area}${ask}${raw}${carry}${line}<line class="csm-cross" x1="0" x2="0" y1="${pad.t}" y2="${bottom}"/>${dots}${xlab}</svg>`;
  return {svg,hits:days.map((d,i)=>({x:xy[i][0],y:xy[i][1],d}))};}
 function chart(points,low){
  if(!points.length)return `<div class="csm-chart is-empty"><span aria-hidden="true">⌁</span><p>Aucune vente ces 30 derniers jours.</p></div>`;
  return `<div class="csm-chart"><div class="csm-plot">${chartSVG(points,low,520,170).svg}<div class="csm-tip" hidden></div></div></div>`;}
  
 function fit(box,points,low){const plot=box.querySelector('.csm-plot');if(!plot)return;
  const draw=()=>{const W=Math.round(plot.clientWidth);if(W<120||plot._w===W)return;plot._w=W;const H=W<420?150:180,{svg,hits}=chartSVG(points,low,W,H);
   const tip=plot.querySelector('.csm-tip');plot.querySelector('svg')?.remove();plot.insertAdjacentHTML('afterbegin',svg);if(!plot._drawn){plot._drawn=true;plot.querySelector('svg')?.classList.add('is-intro');}plot._hits=hits;if(tip)tip.hidden=true;};
  draw();if(!plot._ro&&typeof ResizeObserver==='function'){plot._ro=new ResizeObserver(()=>draw());plot._ro.observe(plot);}
  if(plot._wired)return;plot._wired=true;
  const show=e=>{const hits=plot._hits;if(!hits?.length)return;const r=plot.getBoundingClientRect(),px=e.clientX-r.left;
   const h=hits.reduce((a,b)=>Math.abs(b.x-px)<Math.abs(a.x-px)?b:a);const svg=plot.querySelector('svg'),cross=svg?.querySelector('.csm-cross'),tip=plot.querySelector('.csm-tip');if(!cross||!tip)return;
   cross.setAttribute('x1',h.x);cross.setAttribute('x2',h.x);svg.classList.add('is-hover');svg.querySelectorAll('.csm-dot').forEach((c,i)=>c.classList.toggle('is-on',hits[i]===h));
   const d=h.d;tip.innerHTML=`<b>${nf(d.value)}<i>ki</i></b><span>${dayLabel(d.at)}</span><span>${d.n>1?`${nf(d.n)} ventes`:'1 vente'}</span>${d.n>1?`<span class="csm-tip-range">${nf(d.min)} – ${nf(d.max)}</span>`:''}`;tip.hidden=false;
   const tw=tip.offsetWidth,left=Math.min(Math.max(4,h.x-tw/2),plot.clientWidth-tw-4);tip.style.left=left+'px';tip.style.top=Math.max(0,h.y-tip.offsetHeight-14)+'px';};
  const hide=()=>{const svg=plot.querySelector('svg'),tip=plot.querySelector('.csm-tip');svg?.classList.remove('is-hover');svg?.querySelectorAll('.csm-dot.is-on').forEach(c=>c.classList.remove('is-on'));if(tip)tip.hidden=true;};
  plot.addEventListener('pointermove',show);plot.addEventListener('pointerdown',show);plot.addEventListener('pointerleave',hide);}

 function bodyHTML(c,d){
  const last=d.sales.at(-1),first=d.sales[0],trend=d.sales.length>1&&first.value?(last.value/first.value-1)*100:null;
  const avg=d.sales.length?d.sales.reduce((n,s)=>n+s.value,0)/d.sales.length:null;
  const delta=trend==null?'':`<span class="csm-delta ${trend>=0?'is-up':'is-down'}">${trend>=0?'▲ +':'▼ '}${trend.toLocaleString('fr-FR',{maximumFractionDigits:1})} %</span>`;
  const lowTile=`<div class="csm-tile is-ask"><small>En vente dès</small>${d.low!=null?`<b>${nf(d.low)}<i>ki</i></b><em>${d.count>1?`${nf(d.count)} annonces`:'1 annonce'}</em>`:`<b class="is-none">—</b><em>Aucune annonce</em>`}</div>`;
  const lastTile=`<div class="csm-tile is-last"><small>Dernière vente</small>${last?`<b>${nf(last.value)}<i>ki</i></b><em><span>${esc(ago(new Date(last.at).toISOString()))}</span>${delta}</em>`:`<b class="is-none">—</b><em>Pas encore vendue</em>`}</div>`;
  const foot=d.sales.length?`<span>${d.sales.length>1?`${nf(d.sales.length)} ventes en 30 jours`:'1 vente en 30 jours'}</span><span class="csm-avg">Moyenne : ${nf(avg)} ki</span>`:`<span>Les achats entre joueurs dessineront la courbe.</span>`;
  const legend=d.sales.length?`<div class="csm-legend" aria-hidden="true"><span class="is-sale">Prix moyen du jour</span>${d.sales.length>daily(d.sales).length?'<span class="is-raw">Une vente</span>':''}${d.low!=null?'<span class="is-ask">En vente dès</span>':''}</div>`:'';
  return `<div class="csm-tiles">${lowTile}${lastTile}</div>${chart(d.sales,d.low)}${legend}<div class="csm-foot">${foot}<button type="button" class="csm-go" data-csm-go="${esc(keyOf(c))}">Voir au marché <span aria-hidden="true">↗</span></button></div>`;}

 const shell=(inner,cls='')=>`<header><i class="fv-ic" style="--ic:url(assets/ui/fiche/tab-sell.webp)" aria-hidden="true"></i><small>Prix du marché</small><span class="csm-period">30 j</span></header><div class="csm-body${cls}" aria-live="polite">${inner}</div>`;
 const loadingHTML=()=>`<div class="csm-tiles"><div class="csm-tile is-skel"><small>En vente dès</small><b>…</b><em>&nbsp;</em></div><div class="csm-tile is-skel"><small>Dernière vente</small><b>…</b><em>&nbsp;</em></div></div><div class="csm-chart is-skel"></div>`;

 function paint(box,c){const key=keyOf(c);if(!box||!key)return;
  if(unsellable(c)){box.innerHTML=shell(`<p class="fv-note">Cette carte ne s’échange pas au marché des joueurs.</p>`);box.dataset.csmState='off';return;}
  if(box.dataset.csmState==='ok'||box.dataset.csmState==='loading')return;
  box.dataset.csmState='loading';box.innerHTML=shell(loadingHTML());
  load(key).then(d=>{if(!box.isConnected)return;box.dataset.csmState='ok';box.innerHTML=shell(bodyHTML(c,d));if(d.sales.length)requestAnimationFrame(()=>{if(box.isConnected)fit(box,d.sales,d.low);});})
   .catch(()=>{if(!box.isConnected)return;box.dataset.csmState='err';box.innerHTML=shell(`<p class="fv-note">Prix du marché indisponible pour le moment.</p><button type="button" class="csm-go is-retry" data-csm-retry>Réessayer</button>`);});}

 function sellPanel(){return document.querySelector('#cardDialog #detailContent .cdx-panel [data-dv2="sell"]');}
 function inject(id){const panel=sellPanel(),c=typeof cardById==='function'?cardById(id):null;if(!panel||!c)return null;
  const t=panel.querySelector('.fv-title>small');if(t)t.textContent='Marché et recyclage';
  let box=panel.querySelector('.csm');if(!box){box=document.createElement('div');box.className='fv-block csm';box.dataset.csmCard=String(id);const anchor=panel.querySelector('.fv-title');anchor?anchor.after(box):panel.prepend(box);}
  return box;}
 function sellOpen(){const p=document.querySelector('#cardDialog #detailContent .cdx-panel');return p?.dataset.tab==='sell'||document.querySelector('#cardDialog [data-dv2-tab="sell"][aria-selected="true"]')!=null;}
 function maybeLoad(){const box=document.querySelector('#cardDialog .csm');if(!box)return;const c=cardById(Number(box.dataset.csmCard));if(c)paint(box,c);}

 const base=renderDetail;renderDetail=function(id){const r=base.apply(this,arguments);try{const box=inject(id);if(box){const c=cardById(id);if(unsellable(c)||sellOpen())paint(box,c);}}catch(e){console.warn('[card-sell-market]',e);}return r;};
 document.addEventListener('click',e=>{const t=e.target.closest?.('#cardDialog [data-dv2-tab="sell"]');if(t){setTimeout(maybeLoad,0);return;}
  const retry=e.target.closest?.('#cardDialog [data-csm-retry]');if(retry){const box=retry.closest('.csm');if(box){box.dataset.csmState='';maybeLoad();}return;}
  const go=e.target.closest?.('#cardDialog [data-csm-go]');if(!go)return;const c=cardById(Number(go.closest('.csm')?.dataset.csmCard));
  if(typeof marketUI==='object'&&marketUI){Object.assign(marketUI,{mode:'players',tab:'buy',query:c?.name||'',rarity:'Toutes',series:'Toutes',owned:false,missing:false,min:'',max:'',limit:24});}
  if(typeof closeDialog==='function')closeDialog('cardDialog');if(typeof switchView==='function')switchView('market');});
 globalThis.cardSellMarket={load,cache,html:(c,d)=>shell(bodyHTML(c,d)), chart,fit};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"card-sell-market.js");}
/* victory-v2.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 if(typeof storyEndHTML!=='function'||typeof renderCombat!=='function')return;
 const esc=s=>escapeHTML(String(s??''));
 const fmt=n=>Number(n||0).toLocaleString('fr-FR');
 const clock=ms=>{const s=Math.max(1,Math.round(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};
 const star=(on)=>`<img class="vx-star${on?' is-on':''}" src="assets/ui/${on?'ico-star-gold':'ico-star'}.webp" alt="" draggable="false">`;
 const ico=(f,c='')=>`<img class="${c}" src="assets/ui/${f}.webp" alt="" draggable="false">`;
 const tidy=n=>String(n||'').replace(/\s+/g,' ').replace(/\(\s+/g,'(').replace(/\s+\)/g,')').trim();
 const seriesOf=c=>c&&!c.series?{...c,series:(cards.find(x=>x.name===c.name)||{}).series||''}:c;
 const rarOrder=r=>Object.keys(rarityColors).indexOf(r);
 const lastUrl=bg=>([...String(bg||'').matchAll(/url\("?([^")]+)"?\)/g)].pop()||[])[1]||'';
  
 function arenaBg(){const list=[...document.querySelectorAll('.story-arena')].reverse();for(const a of list){const bg=getComputedStyle(a).backgroundImage;if(bg&&bg!=='none')return bg;}return '';}

  
 const mk=()=>({t0:Date.now(),t1:0,bg:'',dmg:{},hp:{},mx:{},turn:0,done:false});
 function sample(t,players,enemies,by,result){
  if(by!=null&&!players.some(u=>u.cardId===by))by=null;
  enemies.forEach((e,i)=>{const k=e.cardId+':'+i,before=t.hp[k],mx=t.mx[k];
    
   const broke=mx!=null&&e.maxHp!=null&&e.maxHp!==mx&&e.hp>=before;
   const dealt=broke?before:before>e.hp?before-e.hp:0;
   if(by!=null&&dealt>0)t.dmg[by]=(t.dmg[by]||0)+dealt;t.hp[k]=e.hp;t.mx[k]=e.maxHp;});
  if(result&&!t.t1)t.t1=Date.now();}
 

 let storyCur=null;
 const storyKey=b=>[b.mode||'story',b.level,b.diff||''].join('|');
  
 const fresh=(b,t)=>b.turn===1&&Object.keys(t.dmg).length&&(b.enemies||[]).every(e=>e.hp>=e.maxHp)&&!(b.players||[]).some(u=>u.acted);
 

 const SK='yuro-combat-suivi';let saveAt=0;
 const keep=()=>{const now=Date.now();if(!storyCur||now-saveAt<400)return;saveAt=now;try{sessionStorage.setItem(SK,JSON.stringify(storyCur));}catch{}};
 const restore=(b,key)=>{try{const t=JSON.parse(sessionStorage.getItem(SK)||'null');if(!t||t.key!==key||t.done||!Number.isFinite(t.t0)||Date.now()-t.t0>2*36e5||t.t0>Date.now())return null;
   if(t.sa!=null&&b.serverStartedAt!=null&&t.sa!==b.serverStartedAt)return null;if((b.turn||1)<t.turn)return null;return {...mk(),...t,dmg:t.dmg||{},hp:t.hp||{},mx:t.mx||{}};}catch{return null;}};
 const ST=b=>{const key=storyKey(b),turn=b.turn||1,t0=storyCur;
  if(!t0||t0.key!==key||turn<t0.turn||(t0.done&&!b.result)||fresh(b,t0)){const back=!t0?restore(b,key):null;storyCur=back||{...mk(),key,sa:b.serverStartedAt??null};
    
   const at=b.serverStartedAt;if(!back&&Number.isSafeInteger(at)&&at<=Date.now()&&Date.now()-at<2*36e5&&(turn>1||(!t0&&Date.now()-at<10*60000)))storyCur.t0=at;}
  storyCur.turn=turn;storyCur.done=!!b.result;if(storyCur.sa==null&&b.serverStartedAt!=null)storyCur.sa=b.serverStartedAt;keep();return storyCur;};
 const sampleStory=b=>{if(b)sample(ST(b),b.players,b.enemies,storyImpact?.player,b.result);};
 const baseRender=renderCombat;
 renderCombat=function(...a){const b=state.story?.battle;if(b&&!b.result)sampleStory(b);const r=baseRender.apply(this,a);const nb=state.story?.battle;if(nb){sampleStory(nb);const bg=arenaBg();if(bg)ST(nb).bg=bg;}return r;};

  
 

 function vxHTML(o){
  const team=o.team.filter(x=>x.c),totalDmg=team.reduce((n,x)=>n+x.dmg,0)||1;
  const rank=x=>x.dmg*10+(x.ko?0:1);
  const mvp=team.slice().sort((a,z)=>rank(z)-rank(a)||rarOrder(z.c.rarity)-rarOrder(a.c.rarity))[0];
  if(!mvp)return '';
  const share=Math.round(mvp.dmg/totalDmg*100),rimC=rarityColors[mvp.c.rarity]||mvp.c.color||'#e8433a';
  const mvpStars=typeof cardStarCount==='function'&&mvp.c.id!=null?cardStarCount(mvp.c):0;
  const bgUrl=lastUrl(o.bg||arenaBg());
  const p=o.prog,tiles=o.tiles||[],btns=o.buttons||[];
  const L=!!o.lost;
  const btn=x=>`<button type="button" class="vx-btn${x.main?' is-main':''}" ${x.off?'disabled':x.attrs||''}>${x.icon==='refresh'?ico('ico-refresh'):''}${esc(x.label)}${x.icon==='next'?ico('btn-arrow'):''}</button>`;
  return `<section class="story-end-screen vx ${L?'lost vx-lost':'won'}" aria-labelledby="storyResultTitle" style="--vx-r:${rimC}">
<div class="vx-bg"${bgUrl?` style="background-image:url('${esc(bgUrl)}')"`:''} aria-hidden="true"></div><div class="vx-shade" aria-hidden="true"></div>
<div class="vx-hero" aria-hidden="true"><div class="vx-hero-art"><img src="${esc(mvp.c.image)}" alt="" draggable="false">${L?'<i class="vx-hero-crack"></i>':'<i class="vx-hero-shine"></i>'}</div><i class="vx-hero-edge"></i></div>
<div class="vx-badge"><div class="vx-ring" style="--p:${share}"><span>${ico('bp-missions/pvp')}<b>MVP</b></span></div><div class="vx-badge-txt"><small>${L?'Dernier rempart':'Joueur du match'}</small><strong>${esc(mvp.c.name)}</strong><div class="vx-badge-bar" style="--p:${share}%"><i></i></div><em>${fmt(mvp.dmg)} dégâts · ${share} % de l’équipe</em></div></div>
<div class="vx-plate"><span class="vx-chip">${esc(mvp.c.rarity)}${mvpStars?' · '+mvpStars+ico('ico-star-gold'):''}</span><b>${esc(mvp.c.name)}</b><small>${esc(mvp.c.series||o.series||'')}</small></div>
<div class="vx-panel">
 <header class="vx-head">
  ${L?'<span class="vx-stamp" aria-hidden="true">敗</span>':`<div class="vx-stars" role="img" aria-label="${o.stars} étoile${o.stars>1?'s':''} sur 3, selon les cartes encore en vie">${[1,2,3].map(n=>star(n<=o.stars)).join('')}</div>`}
  <p class="vx-title" id="storyResultTitle" role="heading" aria-level="2" tabindex="-1">${L?'DÉFAITE':'VICTOIRE'}</p>
  <p class="vx-where">${o.where}</p>
 </header>
 <div class="vx-stats">${o.stats.map(([i,v,l])=>`<div>${i}<b>${v}</b><small>${l}</small></div>`).join('')}</div>
 ${p?`<div class="vx-prog"><div class="vx-prog-top"><span>${p.label}</span><b>${p.done}<small>/${p.all}</small></b></div><div class="vx-bar" style="--p:${Math.round(Math.min(1,p.done/Math.max(1,p.all))*100)}%"><i></i></div>${p.note?`<small class="vx-prog-all">${p.note}</small>`:''}</div>`:''}
 <section class="vx-sec" style="--sc:${L?'#8e1b2b':'#e8433a'}"><h3>Ton équipe</h3><div class="vx-team">${team.map(x=>{const pc=Math.round(x.dmg/totalDmg*100);return `<figure class="${x.ko?'is-ko':''}${x===mvp?' is-mvp':''}" style="--rim:${rarityColors[x.c.rarity]||x.c.color}"><div class="vx-face"><img src="${esc(x.c.image)}" alt="" draggable="false">${x===mvp?'<b class="vx-face-mvp">MVP</b>':''}${x.ko?'<span class="vx-ko">K.O.</span>':''}</div><figcaption><span>${esc(x.c.name)}</span><div class="vx-share"><i style="--p:${pc}%"></i></div><small>${fmt(x.dmg)} dégâts · ${pc} %</small></figcaption></figure>`;}).join('')}</div></section>
 ${L&&!tiles.length?`<section class="vx-sec vx-advice" style="--sc:#8e9ab8"><h3>Pour la prochaine fois</h3><p class="vx-none">${o.tip||'Change ta Squad, joue les avantages de type et garde tes techniques pour le bon moment.'}</p>${o.none?`<small class="vx-advice-note">${o.none}</small>`:''}</section>`:`<section class="vx-sec" style="--sc:#ffcf5a"><h3>Récompenses</h3>${tiles.length?`<div class="vx-drops">${tiles.map((r,i)=>`<figure class="vx-drop${r.cur?' is-cur':''}${r.card?' is-card':''}${r.title?' is-title':''}" style="--i:${i};--ir:${r.c}" tabindex="0" role="button" aria-label="${esc(r.name)}" data-vx-name="${esc(r.name)}" data-vx-desc="${esc(r.d||'')}">${r.first?'<em>1re fois</em>':''}${r.pity?'<em>Garanti</em>':''}${r.tag?`<em>${esc(r.tag)}</em>`:''}<div class="vx-drop-ico">${r.img?`<img src="${esc(r.img)}" alt="" draggable="false">`:r.html}</div><b>${fmt(r.n)}</b><figcaption data-no-icons>${esc(r.name)}</figcaption></figure>`).join('')}</div>`:`<p class="vx-none">${o.none||''}</p>`}</section>`}
 <div class="vx-buttons is-n${btns.length}">${btns.map(btn).join('')}</div>
</div></section>`;}
 

 const DESC={
  ki:'Monnaie principale de Yuro : elle sert à ouvrir des boosters et à faire évoluer tes cartes.',
  shards:()=>`Réunis ${typeof ECO!=='undefined'?ECO.starShards:10} éclats pour ajouter une étoile à une carte, jusqu’à 5 étoiles.`,
  powder:()=>`${typeof ECO!=='undefined'?ECO.powderPerModule:50} poudres fabriquent un module, depuis la Collection.`,
  tickets:'Un ticket = une tentative contre le boss de l’Abysse.',
  modules:'Se pose sur une carte (2 par carte) pour renforcer une statistique : PV, Attaque, Vitesse ou Crit.',
  frags:need=>`Réunis ${need} morceaux pour reconstituer la carte Ulquiorra dans l’Abysse.`,
  booster:'Un booster offert : ouvre-le dans l’onglet Boosters.',
  coins:'Monnaie du Château de l’infini : à dépenser dans sa boutique.',
  card:'Nouvelle carte ajoutée à ta collection.',
  title:'Titre à afficher sur ton profil.',
  evo:'Objet d’évolution : sert à faire évoluer certaines cartes.'};
 const kiTile=(n,first)=>({img:'assets/ki-orb.webp',n,name:'KI',cur:1,first,c:'#c282ff',d:DESC.ki});
 const starsOf=list=>Math.max(1,Math.round(list.filter(u=>u.hp>0).length/Math.max(1,list.length)*3));
 const baseStats=(t,turns,list)=>[[ico('bp-missions/farm'),clock((t.t1||Date.now())-t.t0),'Durée'],[ico('bp-missions/story'),Math.max(1,turns),'Tours'],[ico('ico-hp2'),list.filter(u=>u.hp>0).length+'/'+list.length,'Cartes debout']];

  
 function cardOf(u){const c=ariseShadowCard(u,cardById(u.cardId),cards);return c?{...c,name:tidy(c.name)}:c;}
 function storyTiles(b){const out=[],e=b.eco||{};
  const ki=(b.reward?.ki||0)+(e.ki||0);
  if(ki>0)out.push(kiTile(ki,b.reward?.ki>0));
  if(e.shards)out.push({img:'assets/ui/story-map/eclat-etoile.webp',n:e.shards,name:'Éclat d’étoile',c:'#ffcf5a',d:DESC.shards()});
  if(e.powder)out.push({img:'assets/ui/story-map/poudre.webp',n:e.powder,name:'Poudre',c:'#79b8ff',d:DESC.powder()});
  if(e.tickets)out.push({img:'assets/ui/story-map/ticket-abysse.webp',n:e.tickets,name:'Ticket Abysse',c:'#e8433a',d:DESC.tickets});
  for(const l of b.loot||[]){const it=typeof evolutionItem==='function'?evolutionItem(l.item):null;out.push({html:typeof evoItemIcon==='function'?evoItemIcon(it):'',n:l.qty,name:it?.name||l.item,c:rarityColors[it?.rarity]||'#79b8ff',pity:!!l.pity,d:String(it?.description||'').trim()||DESC.evo});}
  return out;}
 const storyTeam=(b,t)=>b.players.map(u=>({c:cardOf(u),ko:!(u.hp>0),dmg:t.dmg[u.cardId]||0}));
 function storyVictory(b){
  const t=ST(b),isRaid=b.mode==='raid',level=battleLevel(b),next=nextBattleLevel(b);
  const worldActs=isRaid?0:storyWorldActCount(level.worldId),worldDone=isRaid?0:storyLevels.filter(l=>l.worldId===level.worldId&&state.story.cleared.includes(l.id)).length;
  const progDone=isRaid?state.story.raidCleared.length:storyVisibleCleared().length,progAll=isRaid?raidLevels.length:storyLevels.length;
  const lv=isRaid?'data-raid-level':'data-story-level';
  return vxHTML({bg:t.bg,stars:starsOf(b.players),series:combatSeriesLabel(level),
   where:`${esc(combatSeriesLabel(level))} · ${isRaid?'RAID '+level.act:'ACTE '+level.act} <i></i> ${esc(level.title)}`,
   stats:baseStats(t,b.turn-1,b.players),team:storyTeam(b,t),
   prog:{label:isRaid?'Raids remportés':'Monde · '+esc(combatSeriesLabel(level)),done:isRaid?progDone:worldDone,all:isRaid?progAll:worldActs,note:isRaid?'':`${progDone} / ${progAll} actes terminés au total`},
   tiles:storyTiles(b),none:'Les récompenses de première victoire se reçoivent une seule fois.',
   buttons:[{label:'Suivant',main:1,icon:'next',off:!next,attrs:next?`${lv}="${next.id}"`:''},{label:'Rejouer',icon:'refresh',attrs:`${lv}="${b.level}"`},{label:'Retour aux actes',attrs:'data-story-map'}]});}
 function farmVictory(b){
  const t=ST(b),r=b.farmReward||{},f=typeof farmState==='function'?farmState():{wins:0,streak:0,pity:0};
  const pityMax=typeof FARM_RATES!=='undefined'?FARM_RATES.pity:10,left=typeof farmPityLeft==='function'?farmPityLeft(f):0;
  const tiles=[];if(r.ki>0)tiles.push(kiTile(r.ki));if(r.booster)tiles.push({img:'assets/ui/bp-missions/boosters.webp',n:1,name:'Booster',c:'#ffcf5a',d:DESC.booster});
  return vxHTML({bg:t.bg,stars:starsOf(b.players),series:'Salle du temps',
   where:`Salle du temps <i></i> ${fmt(f.streak)} victoire${f.streak>1?'s':''} d’affilée`,
   stats:baseStats(t,b.turn-1,b.players),team:storyTeam(b,t),
   prog:r.booster?{label:'Booster obtenu !',done:pityMax,all:pityMax,note:`${fmt(f.wins)} victoires dans la salle`}:{label:'Prochain booster garanti',done:Math.max(0,pityMax-left),all:pityMax,note:`garanti d’ici ${left} victoire${left>1?'s':''}${r.capped?' · plafond de ki de la semaine atteint':''}`},
   tiles,none:r.capped?'Plafond de ki de la semaine atteint.':'',
   buttons:[{label:'Recommencer',main:1,icon:'refresh',attrs:'data-farm-start'},...(r.booster?[{label:'Ouvrir mon booster',attrs:'data-go="boosters"'}]:[]),{label:'Retour à la salle',attrs:'data-story-map'}]});}
  
 function abyssVictory(b){
  const t=ST(b),r=b.abyssReward||{},need=r.need||10,have=Math.min(need,r.fragTotal||0),boss=(globalThis.ABYSS_BOSSES||[])[0]||{};
  const tiles=[];if(r.ki>0)tiles.push(kiTile(r.ki));if(r.modules>0)tiles.push({img:'assets/module-chip.webp',n:r.modules,name:'Module',c:'#5ee7ff',d:DESC.modules});
  if(r.frags>0){const mini=typeof globalThis.abyssShardMini==='function'?globalThis.abyssShardMini(Math.max(0,((r.fragTotal||1)-1)%need)):'';tiles.push(mini?{html:mini,n:r.frags,name:'Morceau de carte',c:'#2fd39a',d:DESC.frags(need)}:{img:boss.thumb||'assets/abyss/ulquiorra-v2.webp',n:r.frags,name:'Morceau de carte',c:'#2fd39a',d:DESC.frags(need)});}
  const rc=r.card&&cardById(r.card.id);if(rc)tiles.push({img:rc.image,n:1,name:tidy(rc.name),c:rarityColors[rc.rarity]||'#2fd39a',card:1,tag:r.card.fresh?'Nouvelle':'',d:DESC.card});
  return vxHTML({bg:t.bg,stars:starsOf(b.players),series:'L’Abysse',
   where:`L’Abysse · Boss 1 <i></i> Ulquiorra Cifer`,
   stats:baseStats(t,b.turn-1,b.players),team:storyTeam(b,t),
   prog:{label:'Morceaux de carte',done:rc?need:have,all:need,note:rc?'Carte Ulquiorra obtenue !':have>=need?'Tous les morceaux : reconstitue la carte dans l’Abysse !':`${need-have} morceau${need-have>1?'x':''} avant la carte Ulquiorra`},
   tiles,none:'',
   buttons:[{label:'Rejouer',main:1,icon:'refresh',attrs:'data-ab-replay'},{label:'Retour à l’Abysse',attrs:'data-story-map'}]});}
  
 const KEEP='Tes cartes sont conservées et récupèrent tous leurs PV au prochain combat.';
 function storyDefeat(b){
  const t=ST(b),isRaid=b.mode==='raid',level=battleLevel(b);
  const worldActs=isRaid?0:storyWorldActCount(level.worldId),worldDone=isRaid?0:storyLevels.filter(l=>l.worldId===level.worldId&&state.story.cleared.includes(l.id)).length;
  const progDone=isRaid?state.story.raidCleared.length:storyVisibleCleared().length,progAll=isRaid?raidLevels.length:storyLevels.length;
  const lv=isRaid?'data-raid-level':'data-story-level';
  return vxHTML({lost:1,bg:t.bg,stars:0,series:combatSeriesLabel(level),
   where:`${esc(combatSeriesLabel(level))} · ${isRaid?'RAID '+level.act:'ACTE '+level.act} <i></i> ${esc(level.title)}`,
   stats:baseStats(t,b.turn-1,b.players),team:storyTeam(b,t),
   prog:{label:isRaid?'Raids remportés':'Monde · '+esc(combatSeriesLabel(level)),done:isRaid?progDone:worldDone,all:isRaid?progAll:worldActs,note:isRaid?'':`${progDone} / ${progAll} actes terminés au total`},
   tiles:storyTiles(b),tip:'Ce n’est que partie remise : modifie ta Squad, joue les avantages de type ou tente une autre stratégie.',none:KEEP,
   buttons:[{label:'Rejouer',main:1,icon:'refresh',attrs:`${lv}="${b.level}"`},{label:'Retour aux actes',attrs:'data-story-map'}]});}
 function farmDefeat(b){
  const t=ST(b),f=typeof farmState==='function'?farmState():{wins:0,streak:0,pity:0};
  const pityMax=typeof FARM_RATES!=='undefined'?FARM_RATES.pity:10,left=typeof farmPityLeft==='function'?farmPityLeft(f):0;
  return vxHTML({lost:1,bg:t.bg,stars:0,series:'Salle du temps',
   where:`Salle du temps <i></i> série remise à zéro`,
   stats:baseStats(t,b.turn-1,b.players),team:storyTeam(b,t),
   prog:{label:'Prochain booster garanti',done:Math.max(0,pityMax-left),all:pityMax,note:`garanti d’ici ${left} victoire${left>1?'s':''} · record : ${fmt(f.best||0)} d’affilée`},
   tiles:[],tip:'Les gardiens t’ont repoussé. Recompose ton équipe dans Squad et retente ta chance.',none:KEEP,
   buttons:[{label:'Recommencer',main:1,icon:'refresh',attrs:'data-farm-start'},{label:'Retour à la salle',attrs:'data-story-map'}]});}
 function abyssDefeat(b){
  const t=ST(b),ab=typeof abyssEco==='function'?abyssEco():{f:0},need=typeof ABYSS!=='undefined'?ABYSS.reward?.need||10:10,have=Math.min(need,ab.f||0);
  return vxHTML({lost:1,bg:t.bg,stars:0,series:'L’Abysse',
   where:`L’Abysse · Boss 1 <i></i> Ulquiorra Cifer`,
   stats:baseStats(t,b.turn-1,b.players),team:storyTeam(b,t),
   prog:{label:'Morceaux de carte',done:have,all:need,note:have>=need?'Tous les morceaux : reconstitue la carte dans l’Abysse !':`${need-have} morceau${need-have>1?'x':''} avant la carte Ulquiorra`},
   tiles:[],tip:'L’Abysse t’a repoussé. Avantage de type, rotation des cartes, et reviens plus fort.',none:KEEP,
   buttons:[{label:'Rejouer',main:1,icon:'refresh',attrs:'data-ab-replay'},{label:'Retour à l’Abysse',attrs:'data-story-map'}]});}
 const baseEnd=storyEndHTML;
 storyEndHTML=function(b){
  if(b&&b.result==='won'&&b.players?.some(u=>u.hp>0)){const m=b.mode||'story';
   try{if(m==='story'||m==='raid')return storyVictory(b)||baseEnd(b);if(m==='farm')return farmVictory(b)||baseEnd(b);if(m==='abyss')return abyssVictory(b)||baseEnd(b);}catch(e){console.warn('victoire v2',e);}}
  if(b&&b.result==='lost'&&b.players?.length){const m=b.mode||'story';
   try{if(m==='story'||m==='raid')return storyDefeat(b)||baseEnd(b);if(m==='farm')return farmDefeat(b)||baseEnd(b);if(m==='abyss')return abyssDefeat(b)||baseEnd(b);}catch(e){console.warn('défaite v2',e);}}
  return baseEnd(b);};

  
 if(typeof infinityBattleHTML==='function'&&typeof infinityResultHTML==='function'){
  let tw=null;
  const baseBattle=infinityBattleHTML;
  infinityBattleHTML=function(raw){
   if(raw){const done=!!raw.result;
    if(!tw||tw.room!==raw.room||raw.turn<tw.turn||(tw.done&&!done)){tw={...mk(),room:raw.room,best0:infinityUI?.data?.me?.best||0};}
    tw.turn=raw.turn;sample(tw,raw.players.map((u,i)=>({...u,cardId:i+1})),raw.enemies.map((u,i)=>({...u,cardId:-i-1})),storyImpact?.player,done);
    if(!done){const bg=arenaBg();if(bg)tw.bg=bg;}tw.done=done;}
   return baseBattle.apply(this,arguments);};
  const baseRes=infinityResultHTML;
   
  function towerDefeat(b){
   const t=tw&&tw.room===b.room?tw:mk(),best=Math.max(infinityUI.data?.me?.best||0,0),max=typeof ECO!=='undefined'&&ECO.towerMax?ECO.towerMax:100;
   const team=b.players.map(u=>{const c=ariseShadowCard(u,{...u,color:rarityColors[u.rarity]||'#bd9df1'},cards);return {c:c?seriesOf({...c,name:tidy(c.name)}):c,ko:!(u.hp>0),dmg:t.dmg[u.cardId]||0};});
   return vxHTML({lost:1,bg:t.bg,stars:0,series:'Château de l’infini',
    where:`Château de l’infini <i></i> Chambre ${b.room}`,
    stats:baseStats(t,b.turn-1,b.players),team,
    prog:{label:'Prochain palier de ki',done:best,all:Math.min(max,Math.floor(best/5)*5+5),note:`Record : chambre ${best} · ton record reste acquis`},
    tiles:[],tip:'Le château ne t’a pas vaincu pour toujours. Regarde le type du jour, ajuste ta Squad et reviens plus fort.',none:KEEP,
    buttons:[{label:'Rejouer',main:1,icon:'refresh',attrs:'data-infinity-replay'},{label:'Retour au château',attrs:'data-infinity-lobby'}]});}
  infinityResultHTML=function(b){
   if(b?.result==='lost'&&b.players?.length){try{return towerDefeat(b)||baseRes(b);}catch(e){console.warn('défaite v2',e);return baseRes(b);}}
   if(b?.result!=='won'||!b.players?.some(u=>u.hp>0))return baseRes(b);
   try{
    const t=tw&&tw.room===b.room?tw:mk(),best=Math.max(infinityUI.data?.me?.best||0,b.room||0),max=typeof ECO!=='undefined'&&ECO.towerMax?ECO.towerMax:100;
    const fresh=b.room>(t.best0||0)&&t!==null&&tw===t;
    const coins=fresh&&typeof towerCoinFor==='function'?towerCoinFor(b.room)-towerCoinFor(t.best0||0):0;
    const ki=b.rewardKi||(fresh&&typeof towerMilestoneKi==='function'?towerMilestoneKi(b.room):0);
    const cardName=b.rewardCard?.name||(fresh&&typeof towerMilestoneCards!=='undefined'?towerMilestoneCards[b.room]:''),cardRaw=cardName&&(b.rewardCard?.image?b.rewardCard:cards.find(x=>x.name===cardName));
    const tiles=[];if(ki)tiles.push(kiTile(ki,true));
    if(coins>0)tiles.push({img:'assets/tour/piece-tour.webp',n:coins,name:'Pièces de la Tour',c:'#ffcf5a',d:DESC.coins});
    if(cardName)tiles.push({img:cardRaw?.image||'',n:1,name:tidy(cardName),c:rarityColors[cardRaw?.rarity]||'#ffcf5a',card:1,tag:cardRaw?.rarity?(typeof rarityLabel==='function'?rarityLabel(cardRaw.rarity):cardRaw.rarity):'',d:DESC.card});
     {const tt=fresh&&typeof yuroTowerTitles!=='undefined'?yuroTowerTitles.find(x=>x.room===b.room):null;if(tt&&typeof yuroTitleBadge==='function')tiles.push({html:yuroTitleBadge(tt,'s'),n:1,name:'Titre « '+tt.name+' »',c:tt.color,tag:'Titre',title:1,d:DESC.title});}
    const team=b.players.map(u=>{const c=ariseShadowCard(u,{...u,color:rarityColors[u.rarity]||'#bd9df1'},cards);return {c:c?seriesOf({...c,name:tidy(c.name)}):c,ko:!(u.hp>0),dmg:t.dmg[u.cardId]||0};});
    return vxHTML({bg:t.bg,stars:starsOf(b.players),series:'Château de l’infini',
     where:`Château de l’infini <i></i> Chambre ${b.room}`,
     stats:baseStats(t,b.turn-1,b.players),team,
     prog:{label:'Prochain palier de ki',done:best,all:Math.min(max,Math.floor(best/5)*5+5),note:fresh?'Nouveau record !':`Record : chambre ${best}`},
     tiles,none:'Chambre déjà conquise : pas de nouvelle récompense.',
     buttons:[{label:'Suivant',main:1,icon:'next',attrs:'data-infinity-start'},{label:'Rejouer',icon:'refresh',attrs:'data-infinity-replay'},{label:'Retour au château',attrs:'data-infinity-lobby'}]})||baseRes(b);
   }catch(e){console.warn('victoire v2',e);return baseRes(b);}};
 }

  
 if(typeof duelBattleHTML==='function'&&typeof duelResultHTML==='function'){
  const duels=new Map();
  const DT=d=>{let t=duels.get(d.id);if(!t){t={...mk(),seen:{}};const at=Date.parse(d.createdAt||d.startedAt||'');if(at&&Date.now()-at<36e5)t.t0=at;duels.set(d.id,t);if(duels.size>8)duels.delete(duels.keys().next().value);}return t;};
  function sampleDuel(d){const b=d?.battle,l=b?.last;if(!b||d.id==null)return;const t=DT(d);
   const key=l?(l.at||'')+':'+(d.revision||''):'';if(l&&l.oldTeams&&!t.seen[key]&&!t.seen[l.at||key]){t.seen[key]=1;if(l.at)t.seen[l.at]=1;
    const foe=1-l.side,old=l.oldTeams[foe]||[],now=b.teams[foe]||[];let dealt=0;now.forEach((u,i)=>{const o=old[i];if(o&&o.hp>u.hp)dealt+=o.hp-u.hp;});
    if(dealt>0){const k=l.side+':'+l.active;t.dmg[k]=(t.dmg[k]||0)+dealt;}}
   if(b.winner!=null&&!t.t1)t.t1=Date.parse(d.updatedAt||'')||Date.now();
   if(!b.winner){const bg=arenaBg();if(bg)t.bg=bg;}}
  const baseDB=duelBattleHTML;
  duelBattleHTML=function(d){try{sampleDuel(d);}catch{}return baseDB.apply(this,arguments);};
  const baseDR=duelResultHTML;
  duelResultHTML=function(d){
   const b=d?.battle;if(!b||b.winner==null||b.winner==='draw'||!Array.isArray(b.teams))return baseDR.apply(this,arguments);
    const L=b.winner!==d.side;
   try{
    const t=DT(d),mine=b.teams[d.side]||[],foe=esc(d.names?.[1-d.side]||'');
    const team=mine.map((u,i)=>{const c=ariseShadowCard(u,{...u,color:rarityColors[u.rarity]||'#ad65ff'},cards);return {c:c?seriesOf({...c,name:tidy(c.name)}):c,ko:!(u.hp>0),dmg:t.dmg[d.side+':'+i]||0};});
    const turns=b.round||Math.ceil((b.log?.length||2)/2);
    const ranked=d.kind==='ranked';
    let stats=baseStats(t,turns,mine),prog=null,buttons,none,where;
    if(ranked){
     const delta=d.eloDelta?.[d.side]||0,beforeElo=d.eloBefore?.[d.side]||0,before=rankedRank(beforeElo),after=rankedRank(beforeElo+delta);
     const tier=typeof rankedRanks!=='undefined'?rankedRanks.findIndex(x=>x.name===after.name):-1;
     const rl=`<span>${esc(after.name)}</span> ${['I','II','III'][after.division-1]||after.division}`;
     const up=Math.floor(after.floor/100)>Math.floor(before.floor/100);
     const down=Math.floor(after.floor/100)<Math.floor(before.floor/100);
     stats=[stats[0],stats[2],[tier>=0&&tier<7?`<img src="assets/ranks/rank-${tier+1}.webp" alt="" draggable="false">`:ico('bp-missions/pvp'),(delta>0?'+':'')+delta,'Elo']];
     prog=after.next===null?{label:rl,done:100,all:100,note:`${fmt(after.elo)} Elo · rang maximal`}:{label:rl+(up?` · <span>${before.name!==after.name?'Nouveau rang !':'Division supérieure !'}</span>`:down?` · <span>${before.name!==after.name?'Rang perdu':'Division perdue'}</span>`:''),done:after.progress,all:100,note:`${fmt(beforeElo)} → ${fmt(after.elo)} Elo`+(L&&after.next!=null?` · ${fmt(Math.max(0,after.next-after.elo))} Elo avant ${(n=>esc(n.name)+' '+(['I','II','III'][n.division-1]||n.division))(rankedRank(after.next))}`:'')};
     where=(d.unranked?'Combat non classé':'Combat classé')+` <i></i> contre ${foe}`;
     buttons=[{label:'Retour à l’arène',main:1,icon:'next',attrs:'data-ranked-back'}];
     none=L?'Tes cartes sont conservées : seul l’Elo est en jeu.':'Chaque victoire classée te rapproche du rang suivant.';
    }else if(d.unranked){
      
     const quit=/Abandon/.test(String(b.log?.[b.log.length-1]||''));
     where=`Combat non classé <i></i> ${quit?(L?'abandon':`${foe} a abandonné`):`contre ${foe}`}`;
     none='Vos cartes sont conservées. Ni Elo ni ki en jeu.';
    }else{
     where=`Duel entre amis <i></i> contre ${foe}`;
     none='Vos cartes sont conservées. Aucun ki n’est mis en jeu.';
    }
     
    if(!buttons){const tmp=document.createElement('div');tmp.innerHTML=baseDR.apply(this,arguments);
     buttons=[...tmp.querySelectorAll('button')].filter(x=>!x.classList.contains('story-result-close')).map((x,i)=>({label:x.textContent.replace(/[→↻←]/g,'').trim(),main:i===0,icon:i===0?'next':'',attrs:[...x.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+(a.value?`="${esc(a.value)}"`:'')).join(' ')}));}
    return vxHTML({lost:L,tip:L?(ranked?'Ton adversaire l’emporte cette fois. Analyse sa Squad, ajuste la tienne et relance une partie.':'Ton adversaire l’emporte cette fois. Ajuste ta Squad et prends ta revanche.'):'',bg:t.bg,stars:L?0:starsOf(mine),series:ranked?'Combat classé':d.unranked?'Non classé':'Duel entre amis',where,stats,team,prog,tiles:[],none,buttons})||baseDR.apply(this,arguments);
   }catch(e){console.warn('victoire v2',e);return baseDR.apply(this,arguments);}};
 }

  
 let tip=null,tipFor=null;
 
 const gone=new MutationObserver(()=>{if(tipFor&&!tipFor.isConnected)tipHide();});
 function tipHide(){gone.disconnect();if(tip)tip.hidden=true;if(tipFor)tipFor.classList.remove('is-tip');tipFor=null;}
 function tipShow(el){
  if(!tip){tip=document.createElement('div');tip.className='vx-tip';tip.setAttribute('role','tooltip');tip.id='vxTip';tip.hidden=true;document.body.appendChild(tip);}
  const name=el.dataset.vxName||'',desc=el.dataset.vxDesc||'',n=el.querySelector(':scope>b')?.textContent.trim()||'';
  if(!name&&!desc)return;
  if(tipFor&&tipFor!==el)tipFor.classList.remove('is-tip');tipFor=el;el.classList.add('is-tip');el.setAttribute('aria-describedby','vxTip');
  tip.style.setProperty('--ir',getComputedStyle(el).getPropertyValue('--ir')||'#ffcf5a');
  tip.innerHTML=`<b><i>${esc(name)}</i>${n?` <span>${el.classList.contains('is-cur')?'+':'×'}${esc(n.replace(/^[×+]/,''))}</span>`:''}</b>${desc?`<p>${esc(desc)}</p>`:''}`;
  gone.disconnect();gone.observe(document.body,{childList:true,subtree:true});
  tip.hidden=false;tip.style.left='0px';tip.style.top='0px';
  const r=el.getBoundingClientRect(),t=tip.getBoundingClientRect(),m=8,vw=document.documentElement.clientWidth,vh=document.documentElement.clientHeight;
  let x=r.left+r.width/2-t.width/2;x=Math.max(m,Math.min(vw-t.width-m,x));
  let y=r.top-t.height-10,below=false;if(y<m){y=r.bottom+10;below=true;}if(y+t.height>vh-m)y=Math.max(m,vh-t.height-m);
  tip.classList.toggle('is-below',below);tip.style.setProperty('--ax',Math.round(r.left+r.width/2-x)+'px');
  tip.style.left=Math.round(x)+'px';tip.style.top=Math.round(y)+'px';}
 const dropOf=e=>e.target.closest?.('.vx .vx-drop[data-vx-name]');
 document.addEventListener('click',e=>{const d=dropOf(e);if(d){e.preventDefault();e.stopPropagation();if(tipFor===d&&tip&&!tip.hidden&&e.pointerType!=='mouse')tipHide();else tipShow(d);return;}if(tip&&!tip.hidden&&!e.target.closest?.('.vx-tip'))tipHide();},true);
 document.addEventListener('keydown',e=>{const d=dropOf(e);if(d&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(tipFor===d&&tip&&!tip.hidden)tipHide();else tipShow(d);return;}if(e.key==='Escape'&&tip&&!tip.hidden)tipHide();});
 
 document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const d=dropOf(e);if(d&&d!==tipFor)tipShow(d);});
 document.addEventListener('pointerout',e=>{if(e.pointerType!=='mouse')return;const d=dropOf(e);if(d&&d===tipFor&&!d.contains(e.relatedTarget))tipHide();});
 document.addEventListener('focusout',e=>{if(dropOf(e)&&dropOf(e)===tipFor)tipHide();});
 addEventListener('scroll',()=>{if(tip&&!tip.hidden)tipHide();},{capture:true,passive:true});
 addEventListener('resize',()=>{if(tip&&!tip.hidden)tipHide();},{passive:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"victory-v2.js");}
/* card-detail-decor.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
function typeOf(c){try{return typeof cardTypes==='function'?cardTypes(c)[0]||null:null;}catch{return null;}}
 
function detailTypeColor(c){const t=typeOf(c);return t&&typeof CARD_TYPES!=='undefined'?CARD_TYPES[t].color:(c?.color||'#9aa3b5');}
 
function brushSVG(){return '<i class="cdd-brush"></i>';}
function detailDecorHTML(c){const t=typeOf(c),label=t&&typeof CARD_TYPES!=='undefined'?CARD_TYPES[t].label:'';
 return `<div class="cdd" aria-hidden="true">${brushSVG()}<i class="cdd-band top">${t?`<img src="assets/types/${t}.webp" alt=""><span>${label.toUpperCase()}</span>`:''}</i></div>`;}
 
function equipRailHTML(){
 const W=230,H=540,cx=-250,cy=H/2,R=340,rad=a=>a*Math.PI/180,pt=(r,a)=>[cx+r*Math.cos(rad(a)),cy+r*Math.sin(rad(a))];
 let ticks='';for(let a=-70.2;a<=70.2;a+=2.6){const big=Math.round(a/2.6)%5===0,[x1,y1]=pt(R+4,a),[x2,y2]=pt(R+(big?18:10),a);ticks+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"${big?' class="big"':''}/>`;}
 const arc=(r,a0,a1)=>{const [x0,y0]=pt(r,a0),[x1,y1]=pt(r,a1);return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;};
 let dia='';for(const a of [-62,-46,-17,17,46,62]){const [x,y]=pt(R-16,a);dia+=`<rect x="${(x-3).toFixed(1)}" y="${(y-3).toFixed(1)}" width="6" height="6" transform="rotate(45 ${x.toFixed(1)} ${y.toFixed(1)})"/>`;}
 const A=[-25,0,25],RB=R+58,slots=A.map((a,i)=>{const [x,y]=pt(RB,a),[tx,ty]=pt(R+8,a),r=33,
   
  b1=[x+r*Math.cos(rad(a+180-28)),y+r*Math.sin(rad(a+180-28))],b2=[x+r*Math.cos(rad(a+180+28)),y+r*Math.sin(rad(a+180+28))];
  return {x,y,svg:`<g class="cdd-bub b${i}"><path class="tail" d="M${b1[0].toFixed(1)} ${b1[1].toFixed(1)} L${tx.toFixed(1)} ${ty.toFixed(1)} L${b2[0].toFixed(1)} ${b2[1].toFixed(1)}Z"/><circle class="o" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r+5}"/><circle class="i" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/><path class="plus" d="M${(x-9).toFixed(1)} ${y.toFixed(1)}h18M${x.toFixed(1)} ${(y-9).toFixed(1)}v18"/></g>`,i};});
 const btns=slots.map(s=>`<button type="button" class="cdd-slot s${s.i}" disabled style="left:${(s.x/W*100).toFixed(2)}%;top:${(s.y/H*100).toFixed(2)}%" aria-label="Emplacement d'équipement ${s.i+1}, bientôt disponible" title="Équipements : bientôt"></button>`).join('');
 return `<div class="cdd-rail"><svg class="cdd-arc" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="cddArcFade" gradientUnits="userSpaceOnUse" x1="0" y1="-150" x2="0" y2="${H+150}"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".34" stop-color="#fff"/><stop offset=".66" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="cddArcMask" maskUnits="userSpaceOnUse" x="-700" y="-300" width="1100" height="${H+600}"><rect x="-700" y="-300" width="1100" height="${H+600}" fill="url(#cddArcFade)"/></mask></defs><g mask="url(#cddArcMask)"><path class="arc glow" d="${arc(R,-80,80)}"/><path class="arc" d="${arc(R,-80,80)}"/><path class="arc dots" d="${arc(R-16,-74,74)}"/><path class="arc thin" d="${arc(R+26,-62,62)}"/><g class="ticks">${ticks}</g><g class="dia">${dia}</g></g>${slots.map(s=>s.svg).join('')}</svg>${btns}<small class="cdd-rail-label">ÉQUIPEMENT<em>bientôt</em></small></div>`;}
Object.assign(globalThis,{detailTypeColor,detailDecorHTML,equipRailHTML});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"card-detail-decor.js");}
/* eren-passif.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const fxN=n=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760?Math.ceil(n*.55):n;}catch{return n;}};
 const TOTAL=4600,STRIKE=1550,SND='assets/eren-titan-v1.mp3',TITAN_IMG='eren-founding-titan';
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 let L=null;function layer(){const h=host();if(!L){L=document.createElement('div');L.id='erLayer';L.setAttribute('aria-hidden','true');L.style.cssText='position:fixed;inset:0;z-index:60;pointer-events:none;overflow:hidden';}if(L.parentNode!==h)h.append(L);return L;}
 const rect=e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 function speed(){return 1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1);}
 const TXP='assets/pk/img/',TXV='?v=0412';
 const TX={pillar:'broly/pillar_soft',glow:'broly/glow',flash:'broly/flash',star:'broly/impact_star',
  spiky:'broly/shock_spiky',oring:'broly/speed_ring',gelec1:'broly/ground_elec1',gelec2:'broly/ground_elec2',elec:'broly/elec1',smoke1:'broly/smoke1',smoke2:'broly/smoke2',
  blood:'toji/blood',ishock:'broly/impact_shock'};
 const IM={};let loaded=false;
 const ok=i=>i&&i.complete&&i.naturalWidth>0;
 const GOLD='#ffd45a',PALE='#fff3c4',STEAM='#efe6d8',RED='#c4121c';
 function preload(){if(loaded)return;loaded=true;const ld=(k,src)=>{const i=new Image();i.decoding='async';i.src=src;IM[k]=i;i.decode?.().catch(()=>{});};
  for(const k in TX)ld(k,TXP+TX[k]+'.webp'+TXV);for(const k of ['thunder','burst','star','ground','spikes'])ld('s_'+k,TXP+'eren/'+k+'.webp'+TXV);{const h=humanImage();if(h)ld('human',h);}
  
  const W=[['pillar',GOLD],['pillar','#ffffff'],['glow',GOLD],['star',PALE],['spiky',PALE],['oring',PALE],['gelec1',GOLD],['gelec2',GOLD],['elec',PALE],['smoke1',STEAM],['smoke2',STEAM],['blood',RED],['flash',PALE],['ishock',GOLD]];
  
  const idle=f=>typeof requestIdleCallback==='function'?requestIdleCallback(f,{timeout:600}):setTimeout(f,60);
  const wr=()=>{if(!loaded)return;let left=0;for(const k in SEQ)if(!rc(k,GOLD))left++;if(left)setTimeout(wr,500);};setTimeout(wr,250);
  let wi=0;const warm=()=>{if(!loaded||wi>=W.length)return;const [k,c]=W[wi];if(tint(k,c)){wi++;idle(warm);}else setTimeout(warm,400);};setTimeout(warm,300);}
 
 const TC=new Map();
 function tint(k,col){const key=k+col;let c=TC.get(key);if(c)return c;const im=IM[k];if(!ok(im))return null;
  const z=Math.min(1,256/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*z)),h=Math.max(1,Math.round(im.naturalHeight*z));
  c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);
  
  
  try{const d=x.getImageData(0,0,w,h),p=d.data;for(let i=3;i<p.length;i+=4){const v=p[i];p[i]=v<28?0:Math.round((v-28)*255/227);}x.putImageData(d,0,0);}catch{}
  if(col){x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,w,h);}TC.set(key,c);return c;}
 
 let CV=null,G=null,items=[],running=false;
 function fxStart(cardsR){const l=layer();if(!CV){CV=document.createElement('canvas');CV.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';G=CV.getContext('2d');}
  if(CV.parentNode!==l)l.append(CV);const r=l.getBoundingClientRect(),d=.6; 
  
  
  let x0=1e9,x1=-1e9,y1=-1e9;for(const c of cardsR){const M=Math.max(c.w,c.h);x0=Math.min(x0,c.cx-M*1.6);x1=Math.max(x1,c.cx+M*1.6);y1=Math.max(y1,c.y+c.h+M*.8);}
  x0=Math.max(r.left,Math.floor(x0));x1=Math.min(r.right,Math.ceil(x1));const y0=r.top;y1=Math.min(r.bottom,Math.ceil(y1));
  CV.style.cssText='position:absolute;left:'+(x0-r.left)+'px;top:0;width:'+Math.max(1,x1-x0)+'px;height:'+Math.max(1,y1-y0)+'px';
  CV.width=Math.max(1,Math.round((x1-x0)*d));CV.height=Math.max(1,Math.round((y1-y0)*d));CV._d=d;CV._x=x0;CV._y=y0;}
 function add(at,dur,draw){items.push({t0:performance.now()+at,dur,draw});if(!running){running=true;requestAnimationFrame(loop);}}
 let FRAME=0;
 function loop(){const now=performance.now();FRAME++;if(!CV.isConnected)layer().append(CV);const d=CV._d;G.setTransform(1,0,0,1,0,0);G.clearRect(0,0,CV.width,CV.height);G.setTransform(d,0,0,d,-CV._x*d,-CV._y*d);
  items=items.filter(it=>{const u=(now-it.t0)/it.dur;if(u>=1)return false;if(u>=0){G.save();try{it.draw(u,now);}catch{}G.restore();}return true;});
  if(items.length)requestAnimationFrame(loop);else{running=false;items=[]; CV.width=CV.height=0;CV.remove();}}
 const c01=v=>v<0?0:v>1?1:v,eo=v=>1-Math.pow(1-c01(v),3),bell=(u,a,b)=>c01(u/a)*(1-c01((u-b)/(1-b)));
 
 const SEQ={thunder:{n:8,w:305,h:320,tip:.702},burst:{n:8,w:174,h:200},star:{n:6,w:320,h:203},ground:{n:4,w:249,h:147},spikes:{n:4,w:162,h:239}};
 
 const RC=new Map();
 function rc(k,col){const key=k+col;let c=RC.get(key);if(c)return c;const im=IM['s_'+k];if(!ok(im))return null;c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');
  x.drawImage(im,0,0);x.globalCompositeOperation='color';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0);RC.set(key,c);return c;}
 
 function seq(k,col,u,x,y,w,a=1){const m=SEQ[k],c=rc(k,col);if(!c||u<0||u>=1||a<=0)return;const f=Math.min(m.n-1,Math.floor(u*m.n)),h=w*m.h/m.w;G.globalCompositeOperation='lighter';G.globalAlpha=c01(a);G.drawImage(c,f*m.w,0,m.w,m.h,x-w/2,y-h/2,w,h);}
 
 function bolt(tx,ty,H,fl,u,sc){const m=SEQ.thunder,c=rc('thunder',GOLD);if(!c||u<0||u>=1)return;const f=Math.min(m.n-1,Math.floor(u*m.n)),h=H,w=h*m.w/m.h*sc;G.globalCompositeOperation='lighter';G.globalAlpha=1;
  G.save();G.translate(tx,ty);G.scale(fl,1);G.drawImage(c,f*m.w,0,m.w,m.h,-m.tip*w,-h,w,h);G.restore();}
 function spr(img,x,y,w,h,a=1,rot=0,mode='lighter'){if(!img||a<=0)return;h=h||w*img.height/img.width;G.globalCompositeOperation=mode;G.globalAlpha=c01(a);if(rot){G.save();G.translate(x,y);G.rotate(rot);G.drawImage(img,-w/2,-h/2,w,h);G.restore();}else G.drawImage(img,x-w/2,y-h/2,w,h);}
  
 
 function track(e){let cur=e,last=rect(e),seen=performance.now(),reads=1;const side=e.dataset.fighterSide,id=e.dataset.fighterId;
  return ()=>{const t=performance.now();if(cur.isConnected&&(reads>=2||t-seen<1200))return last;seen=t;reads++;if(!cur.isConnected&&id!==undefined){const n=document.querySelector('.story-battle .story-fighter[data-fighter-side="'+side+'"][data-fighter-id="'+id+'"]');if(n)cur=n;}if(cur.isConnected){const r=rect(cur);if(r.w>0)last=r;}return last;};}
 
 let holdStyle=null;
 function humanImage(){try{const c=typeof cards!=='undefined'?cards.find(x=>/^eren\s*(yeager|jaeger|jäger)?$/i.test(String(x.name||'').trim())&&x.rarity==='Secret'):null;const u=c?.image||'',m=/\/card-art\/((?:t\/)?[0-9a-f]{16}\.webp)/.exec(u);if(!m)return u;
  
  const seen=[...document.querySelectorAll('img[src*="'+m[1]+'"]')].find(i=>i.naturalWidth>0);return seen?seen.src:'/card-art/'+m[1];}catch{return '';}}
 function hold(els){const old=humanImage();if(!old)return;if(!holdStyle){holdStyle=document.createElement('style');document.head.append(holdStyle);}
  
  const u=old.replace(/["\\]/g,'');holdStyle.textContent='.story-battle img[src*="'+TITAN_IMG+'"]{content:url("'+u+'")}.story-battle .tcg-hero[style*="'+TITAN_IMG+'"]{--img:url("'+u+'")!important}';}
 function release(){if(holdStyle)holdStyle.textContent='';}
 
 let buf=null,bufP=null;
 function loadSnd(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(buf||bufP||!ctx?.decodeAudioData)return bufP;bufP=fetch(SND).then(r=>r.arrayBuffer()).then(d=>ctx.decodeAudioData(d)).then(b=>buf=b).catch(()=>null).finally(()=>{bufP=null;});return bufP;}
 function playSnd(){try{if(typeof state!=='undefined'&&state.sound===false||document.hidden)return;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource)return;const t0=performance.now();
  const go=(off)=>{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);s.start(ctx.currentTime+.01,off);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);};
  const run=()=>{if(buf){go(0);return;}const p=loadSnd();if(p)p.then(()=>{const off=(performance.now()-t0)/1000;if(buf&&off<buf.duration-.6)go(off);});};
  if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}catch{}}
 
 function shake(el,ms,amp){if(!el?.animate)return;const kf=[];for(let i=0;i<8;i++)kf.push({translate:(i%2?-amp:amp)*(1-i/8)+'px '+(i%3-1)*amp*.6*(1-i/8)+'px'});kf.push({translate:'0 0'});el.animate(kf,{duration:ms,easing:"linear"});}
 
 let busyUntil=0;
 if(typeof scheduleStoryAuto==='function'){const prev=scheduleStoryAuto;scheduleStoryAuto=function(){const w=busyUntil-performance.now();if(w>0){clearTimeout(window.__erAutoT);window.__erAutoT=setTimeout(()=>scheduleStoryAuto(),w+50);return;}return prev.apply(this,arguments);};}

 function transform(els){if(!els.length)return;preload();loadSnd();fxStart(els.map(rect));const k=speed();
  busyUntil=performance.now()+TOTAL*k;hold(els);playSnd();
  for(const e of els){const T=track(e);
   
   add(120*k,700*k,u=>{const r=T();spr(tint('blood',RED),r.cx-r.w*.1,r.y+r.h*.66,r.w*.45*eo(u/.5),0,bell(u,.2,.55),.4,'source-over');});
   
   add(200*k,(STRIKE-200)*k,(u,now)=>{const r=T(),p=.5+.5*Math.sin(now/70);spr(tint('glow',GOLD),r.cx,r.cy,Math.max(r.w,r.h)*(1.1+.5*u),0,(.25+.25*p)*c01(u/.2));const n=((now/90)|0)%2?'gelec1':'gelec2';spr(tint(n,GOLD),r.cx,r.y+r.h*.95,r.w*1.5,0,.6*c01(u/.3));});
   
   
   const strikes=[[350,1],[650,-1],[900,1],[1150,-1],[1350,1]].slice(0,fxN(5));
   for(const [at,fl] of strikes){add(at*k,340*k,u=>{const r=T();bolt(r.cx,r.cy,r.cy+r.h*.05,fl,u,.65);});
    add((at+40)*k,320*k,u=>{const r=T(),M=Math.max(r.w,r.h);seq('star',GOLD,u,r.cx,r.cy,M*.95,1);seq('ground',GOLD,u,r.cx,r.y+r.h*.86,r.w*1.25,.9);});}
   const crackles=fxN(6);for(let i=0;i<crackles;i++){const a=rnd(0,Math.PI*2),d=rnd(.35,.6);add(rnd(250,STRIKE-150)*k,rnd(160,260)*k,u=>{const r=T();spr(tint('elec',PALE),r.cx+Math.cos(a)*r.w*d,r.cy+Math.sin(a)*r.h*d*.8,r.w*.35,0,1-u,a);});}
   
   add((STRIKE-120)*k,520*k,u=>{const r=T(),h=r.y+r.h*.7,a=bell(u,.15,.45);spr(tint('pillar',GOLD),r.cx,h/2,r.w*1.3,h,a);spr(tint('pillar','#ffffff'),r.cx,h/2,r.w*.5,h,a);});
   
   for(const [fl,dx,sc] of [[1,0,.85],[-1,-.1,.65],[1,.12,.6]])add((STRIKE-100)*k,480*k,u=>{const r=T();bolt(r.cx+dx*r.w,r.cy,r.cy+r.h*.05,fl,u,sc);});
   
   add(STRIKE*k,650*k,u=>{const r=T(),M=Math.max(r.w,r.h);seq('burst',GOLD,u,r.cx,r.cy,M*1.5,1);seq('star',GOLD,u,r.cx,r.cy,M*2,1);seq('spikes',GOLD,u,r.cx,r.y+r.h*.55,r.w*1.3,.9);});
   add(STRIKE*k,1100*k,u=>{const r=T();const M=Math.max(r.w,r.h);spr(tint('flash',PALE),r.cx,r.cy,M*(1.2+1.2*eo(u)),0,1-u);spr(tint('ishock',GOLD),r.cx,r.cy,M*(.9+1.6*eo(u)),0,.85*(1-u));spr(tint('star',PALE),r.cx,r.cy,Math.max(r.w,r.h)*(.8+.8*eo(u)),0,.8*(1-u));spr(tint('spiky',PALE),r.cx,r.cy,Math.max(r.w,r.h)*(.7+1.1*eo(u)),0,.55*(1-u));});
   
   const puffs=fxN(8);for(let i=0;i<puffs;i++){const dx=rnd(-.55,.55),s=rnd(.6,1),n=i%2?'smoke1':'smoke2',rot=rnd(0,6);add((STRIKE+rnd(0,1900))*k,rnd(1300,1800)*k,u=>{const r=T();spr(tint(n,STEAM),r.cx+dx*r.w,r.y+r.h*(.85-.9*eo(u)),r.w*s*(.7+.8*u),0,.38*bell(u,.2,.5),rot+u,'source-over');});}
   
   add(STRIKE*k,(TOTAL-STRIKE)*k,(u,now)=>{const r=T();spr(tint('glow',GOLD),r.cx,r.cy,Math.max(r.w,r.h)*1.4,0,.35*bell(u,.05,.7));});
   const waves=fxN(5);for(let i=0;i<waves;i++)add((STRIKE+150+i*520)*k,900*k,u=>{const r=T(),s=Math.max(r.w,r.h)*(.9+2.1*eo(u));spr(tint('oring',PALE),r.cx,r.cy,s,s*.62,.7*(1-u));});
  }
  
  add(0,120*k,()=>{for(const [n,c] of [['pillar',GOLD],['pillar','#ffffff'],['star',PALE],['spiky',PALE],['oring',PALE],['smoke1',STEAM],['smoke2',STEAM],['flash',PALE],['ishock',GOLD]])spr(tint(n,c),-50,-50,40,40,.01);});
  
  setTimeout(()=>{release();for(const e of els){shake(e,650,6);setTimeout(()=>shake(e,900,3),700*k);}},STRIKE*k);
  setTimeout(release,TOTAL*k);}

 
 const seenPx=new WeakSet(),recent=new Map();let q=0;
 function fresh(unit){try{if(!unit||unit.rw!=='eren'||!unit.titan||!Array.isArray(unit.px)||seenPx.has(unit.px))return false; const x=unit.px.find(y=>y&&y.n==='TITAN ASSAILLANT'&&/^[−-]/.test(String(y.v||'')));if(!x)return false;seenPx.add(unit.px);
  
  

  const sig=(unit.pvTeam!=null?'t'+unit.pvTeam+':'+Math.abs(Number(unit.cardId)||0):(unit.cardId??unit.name??''))+':'+unit.maxHp+':'+x.v,now=Date.now();if(recent.has(sig)&&now-recent.get(sig)<90000)return false;recent.set(sig,now);if(recent.size>20)recent.delete(recent.keys().next().value);return true;}catch{return false;}}
 function scan(){q=0;if(typeof reducedMotion==='function'&&reducedMotion())return; if(document.querySelector('.pvs,.rki,.battle-transition.is-in')&&(scan.w=(scan.w||0)+1)<80){q=setTimeout(scan,250);return;}scan.w=0;const els=[...document.querySelectorAll('.story-battle .story-fighter[data-fighter-id]')].filter(e=>e.querySelector('img[src*="'+TITAN_IMG+'"]'));if(els.length)transform(els);}
 function install(){const prev=window.royFighterHTML;window.royFighterHTML=unit=>{try{if(fresh(unit)&&!q)q=requestAnimationFrame(()=>setTimeout(scan,0)); }catch{}return typeof prev==='function'?prev(unit):'';};}
 let humanSel='';
  
 let gone=0;const shown=()=>!!(document.querySelector('.story-battle img[src*="'+TITAN_IMG+'"]')||humanSel&&document.querySelector(humanSel));
 

 function freeTex(){if(running||shown())return;for(const k in IM){try{IM[k].src='';}catch{}delete IM[k];}for(const m of [TC,RC]){for(const c of m.values())c.width=c.height=0;m.clear();}loaded=false;}
 new MutationObserver(()=>{if(loaded){if(shown()||running){if(gone){clearTimeout(gone);gone=0;}}else if(!gone)gone=setTimeout(()=>{gone=0;freeTex();},8000);return;}try{if(!humanSel){const m=/card-art\/(?:t\/)?([0-9a-f]{16})/.exec(humanImage());if(m)humanSel='img[src*="'+m[1]+'"]';}}catch{}
  
  if(document.querySelector('.story-battle img[src*="'+TITAN_IMG+'"]')||humanSel&&document.querySelector(humanSel)){preload();loadSnd();}}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"eren-passif.js");}
globalThis.__yuroSkip=0;
