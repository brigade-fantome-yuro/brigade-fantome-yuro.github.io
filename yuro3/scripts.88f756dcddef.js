'use strict';
globalThis.__yuroBundleError||=function(e,f){try{if(typeof reportError==='function')reportError(e);else console.error('['+f+']',e);}catch(_){}};
/* perf-pause.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){if(!('IntersectionObserver' in window))return;const root=document.getElementById('viewRoot');if(!root)return;
 const io=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('yuro-offscreen',!e.isIntersecting);},{rootMargin:'150px 0px'});
 let watched=new Set(),queued=false;
 const scan=()=>{queued=false;const next=new Set();const blocks=root.querySelectorAll(':scope>*>*,:scope>*:not(:has(>*))');blocks.forEach(el=>{if(el.closest('.story-battle')||el.querySelector?.('.story-battle'))return;next.add(el);});
  watched.forEach(el=>{if(!next.has(el)||!el.isConnected){io.unobserve(el);el.classList.remove('yuro-offscreen');}});next.forEach(el=>{if(!watched.has(el))io.observe(el);});watched=next;};
 new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(scan);}}).observe(root,{childList:true});scan();
 
 document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('yuro-hidden',document.hidden));})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"perf-pause.js");}
if(!globalThis.__yuroSkip)try{(function(){const html=document.documentElement,FULL=new Set(['packDialog']);
 const alpha=c=>{const m=/rgba?\(([^)]+)\)/.exec(c||'');if(!m)return 0;const p=m[1].split(/[\s,\/]+/).filter(Boolean);return p.length>3?parseFloat(p[3]):1;};
 const covers=d=>{if(!d.open)return false;if(FULL.has(d.id))return true;try{if(!d.matches(':modal'))return false;if(alpha(getComputedStyle(d,'::backdrop').backgroundColor)>=1)return true;const r=d.getBoundingClientRect();return r.left<=0&&r.top<=0&&r.right>=innerWidth&&r.bottom>=innerHeight&&alpha(getComputedStyle(d).backgroundColor)>=1;}catch{return false;}};
 const set=on=>{if(html.classList.contains('yuro-covered')===on)return;const shell=document.querySelector('body>.shell');
  if(on){if(shell)shell.style.setProperty('--yuro-covered-h',shell.offsetHeight+'px');html.classList.add('yuro-covered');}
  else{html.classList.remove('yuro-covered');shell?.style.removeProperty('--yuro-covered-h');}};
 let queued=false;const check=()=>{queued=false;set([...document.querySelectorAll('dialog[open]')].some(covers));};
 
 new MutationObserver(ms=>{for(const m of ms)if(FULL.has(m.target.id)&&m.target.open){set(true);break;}if(!queued){queued=true;requestAnimationFrame(check);}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 document.addEventListener('close',()=>{if(!queued){queued=true;requestAnimationFrame(check);}},true);})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"perf-pause.js");}
if(!globalThis.__yuroSkip)try{(function(){const IDLE_MS=30000,html=document.documentElement;let last=Date.now(),moveAt=0;
 const busy=()=>html.classList.contains('in-battle')||html.classList.contains('ca-on')||html.classList.contains('ab-on')||(typeof view!=='undefined'&&view==='combat')||!!document.querySelector('dialog[open],.story-battle')||[...document.querySelectorAll('video')].some(v=>!v.paused&&!v.ended);
 const wake=()=>{last=Date.now();if(html.classList.contains('yuro-idle'))html.classList.remove('yuro-idle');};
 for(const t of ['pointerdown','keydown','wheel','touchstart','scroll','focus'])addEventListener(t,wake,{passive:true,capture:true});
 addEventListener('pointermove',()=>{const n=Date.now();if(n-moveAt<250)return;moveAt=n;wake();},{passive:true,capture:true});
 setInterval(()=>{if(document.hidden)return;const idle=Date.now()-last>=IDLE_MS&&!busy();if(html.classList.contains('yuro-idle')!==idle)html.classList.toggle('yuro-idle',idle);},5000);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"perf-pause.js");}
/* extras-v2.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){const panel=document.getElementById('headerExtrasPanel'),trigger=document.getElementById('headerExtrasTrigger');if(!panel||!trigger)return;
 const accents={guide:['#ffd25e','導'],friends:['#2fe0c4','友'],ranking:['#ffb347','番'],duel:['#ff5a6e','闘'],quests:['#4fd1ff','任'],cagnotte:['#ff7aa8','援']};
 function kind(b){return b.hasAttribute('data-tutorial-resume')?'guide':b.dataset.view==='friends'?'friends':b.dataset.view==='ranking'?'ranking':b.id==='duelInbox'?'duel':b.dataset.view==='quests'?'quests':b.dataset.view==='cagnotte'?'cagnotte':'';}
 function decorate(){panel.classList.add('xo');let i=0;for(const b of panel.querySelectorAll(':scope>button')){const k=kind(b),[c,kj]=accents[k]||['#c9c3d6','他'];b.style.setProperty('--xo',c);b.style.setProperty('--i',i++);b.dataset.xoKanji=kj;
   
   for(const n of b.childNodes){if(n.nodeType===3){const t=n.nodeValue.replace(/^[^\p{L}\p{N}]+/u,'');if(t!==n.nodeValue)n.nodeValue=t;}}
   const plain=[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue).join('').trim(),m=plain.match(/^(.*?)\s*·\s*(\d+)$/);if(m){b.textContent=m[1];b.dataset.xoCount=m[2];}else if(k==='duel'&&!b.querySelector('.xo-count'))delete b.dataset.xoCount;
   if(!b.querySelector('.xo-kj')){const s=document.createElement('i');s.className='xo-kj';s.setAttribute('aria-hidden','true');s.textContent=kj;b.append(s);}
   if(b.dataset.xoCount&&!b.querySelector('.xo-count')){const c=document.createElement('i');c.className='xo-count';c.setAttribute('aria-label',b.dataset.xoCount+' en cours');c.textContent=b.dataset.xoCount;b.append(c);}}
  if(!panel.querySelector('.xo-discord')){const a=document.createElement('a');a.className='xo-discord';a.href='https://discord.gg/yurocollection';a.target='_blank';a.rel='noopener noreferrer';a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.3 5.3A17 17 0 0 0 15 4l-.5 1a15.6 15.6 0 0 0-5 0L9 4a17 17 0 0 0-4.3 1.3C2 9.3 1.3 13.2 1.6 17a17 17 0 0 0 5.2 2.6l1.1-1.8a11 11 0 0 1-1.7-.8l.4-.3a12.2 12.2 0 0 0 10.8 0l.4.3-1.7.8 1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.1-11.7ZM8.7 14.7c-1 0-1.9-.9-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1Zm6.6 0c-1 0-1.9-.9-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1Z"/></svg><span><b>Rejoindre le Discord</b><small>Mises à jour, leaks et entraide</small></span><i aria-hidden="true">↗</i>';panel.append(a);}}
 
 const placeCagnotte=()=>{const cg=panel.querySelector('[data-view="cagnotte"]'),d=panel.querySelector('.xo-discord');if(cg&&d&&d.nextElementSibling!==cg)d.after(cg);};
 trigger.addEventListener('click',()=>{if(!panel.hidden){decorate();placeCagnotte();}});decorate();placeCagnotte();setTimeout(placeCagnotte,0);
 
 new MutationObserver(()=>{const b=document.getElementById('duelInbox');if(b&&!b.querySelector('.xo-kj'))decorate();}).observe(panel,{subtree:true,childList:true,characterData:true});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"extras-v2.js");}
/* mobile-nav.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof document.querySelector!=='function')return;
 const mq=matchMedia('(max-width:760px)');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 
 
 const MAIN=[['boosters','Booster','開','#ffd25e'],['collection','Collection','集','#f2ece0'],['combat','Combat','戦','#ff6b5e'],['market','Marché','市','#ffb347']];
 const ALIAS={album:'collection',favorites:'collection'};
 
 const META={
  ranked:['位','#5cc8ff','play'],evolution:['進','#b78cff','play'],hw26:['祭','#f5c84b','play'],halloween:['祭','#f5c84b','play'],guilds:['団','#c6f36b','play'],contest:['催','#ff9a5b','play'],
  tiktok:['踊','#ff7ab6','play'],parrainage:['招','#7fd1ff','play'],duels:['闘','#ff6b5e','play'],ranking:['番','#ffb347','play'],
  profile:['己','#f2ece0','me'],quests:['任','#4fd1ff','me'],mail:['信','#9fd3ff','me'],friends:['友','#2fe0c4','me'],news:['報','#ffb347','me'],updates:['新','#f2ece0','me'],guide:['導','#ffd25e','me'],
  cagnotte:['援','#ff7aa8','yuro'],discord:['話','#8f99ff','yuro'],minigames:['遊','#7ee0c3','yuro'],prestige:['栄','#c79bff','yuro'],import:['取','#a6c1ff','admin'],admin:['管','#ffb16d','admin']};
 const NAMES={guilds:'Guildes',updates:'Nouveautés',guide:'Guide de départ',mail:'Messages',profile:'Profil'};
 const GROUPS=[['play','遊','Jouer'],['me','己','Mon compte'],['yuro','援','YURO'],['admin','管','Administration']];
 const EVENT=new Set(['hw26','halloween']);
 const BADGE='.extras-quest-alert,.quest-alert,.mailbox-count,.news-count,.evo-nav-dot,.qol-dot,.xo-count';

 const tabHTML=(v,l,k,t)=>`<button type="button" class="mnv-tab" data-mnav="${v}" style="--mnv-tint:${t}"><span class="mnv-seal" lang="ja" aria-hidden="true">${k}</span><span class="mnv-label">${l}</span><i class="mnv-badge" aria-hidden="true" hidden></i><span class="mnv-sr"></span></button>`;
 const bar=document.createElement('nav');bar.className='mnav';bar.setAttribute('aria-label','Navigation principale');
 bar.innerHTML=MAIN.map(m=>tabHTML(...m)).join('')+'<button type="button" class="mnv-tab mnv-more" data-mnav-more aria-expanded="false" aria-controls="mnvPanel" aria-haspopup="dialog" style="--mnv-tint:#c9c1b1"><span class="mnv-seal" lang="ja" aria-hidden="true">他</span><span class="mnv-label">Plus</span><i class="mnv-badge" aria-hidden="true" hidden></i><span class="mnv-sr"></span></button>';
 const sheet=document.createElement('div');sheet.className='mnav-sheet';sheet.hidden=true;
 sheet.innerHTML='<div class="mnv-scrim" data-mnv-close></div><section class="mnv-panel" id="mnvPanel" role="dialog" aria-modal="true" aria-labelledby="mnvTitle" tabindex="-1"><div class="mnv-grab" aria-hidden="true"></div><header class="mnv-head"><span class="mnv-head-seal" lang="ja" aria-hidden="true">他</span><b id="mnvTitle">Plus</b><small>Tout le reste de Yuro</small><button type="button" class="mnv-close" data-mnv-close aria-label="Fermer le menu">×</button></header><div class="mnav-grid"></div></section>';
 document.body.append(bar,sheet);
 const moreBtn=bar.querySelector('[data-mnav-more]'),panel=sheet.querySelector('.mnv-panel'),grid=sheet.querySelector('.mnav-grid');

 
 const textOf=b=>[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue).join('').trim();
 function clean(l){l=String(l||'').replace(/\s+/g,' ').trim().replace(/^[^\p{L}\p{N}]+/u,'').replace(/\s*[0-9!]+$/,'').trim();if(l===l.toUpperCase()&&l.length>3)l=l.charAt(0)+l.slice(1).toLowerCase();return l;}
 function badgeOf(src){
  if(!src)return '';if(src.classList?.contains('has-qol-dot'))return '!';
  const shown=el=>{for(let n=el;n&&n!==src;n=n.parentElement)if(n.hidden)return false;return true;};
  for(const el of src.querySelectorAll(BADGE)){if(!shown(el))continue;const t=el.textContent.trim();
   if(/^\d+$/.test(t)){if(Number(t)>0)return Number(t)>9?'9+':t;continue;}if(t)return t.slice(0,2);if(el.classList.contains('evo-nav-dot')||el.classList.contains('qol-dot'))return '•';}
  return '';
 }
 function exists(b){return getComputedStyle(b).display!=='none';}
 function entries(){
  const list=[],seen=new Set(MAIN.map(m=>m[0]));
  const add=(key,src,name,hint)=>{if(!src||seen.has(key))return;seen.add(key);const [k,tint,group]=META[key]||['・','#c9c1b1','play'];list.push({key,src,name:NAMES[key]||clean(name)||key,hint:String(hint||'').replace(/\s+/g,' ').trim(),k,tint,group,view:src.dataset?.view||''});};
  for(const b of document.querySelectorAll('.sidebar .nav-item[data-view]')){if(!exists(b))continue;const c=b.querySelector('.nav-copy b');add(b.dataset.view,b,c?.firstChild?.nodeValue||c?.textContent||b.textContent,b.querySelector('.nav-copy em')?.textContent);}
  for(const b of document.querySelectorAll('#sidebarCreatorEvents [data-creator-tab]'))add(b.dataset.creatorTab,b,b.querySelector('b')?.textContent||b.textContent,b.querySelector('small')?.textContent);
  const prof=document.getElementById('discordAccountButton');if(prof)add('profile',prof,'Profil','Ton profil de collectionneur');
  for(const [key,sel,hint] of [['quests','.header-quest-tab','Missions du moment'],['mail','#mailboxButton','Messages et cadeaux'],['news','#newsButton','Mises à jour, buffs, nerfs'],['updates','.header-update-log','Nouveautés du jeu']]){const b=document.querySelector('.topbar '+sel);if(b)add(key,b,textOf(b)||b.textContent,hint);}
  for(const b of document.querySelectorAll('#headerExtrasPanel>button')){const key=b.hasAttribute('data-tutorial-resume')?'guide':b.id==='duelInbox'?'duels':b.dataset.view||b.id||clean(textOf(b)).toLowerCase();add(key,b,textOf(b)||b.textContent,b.dataset.extrasDescription);}
  
  {const i=list.findIndex(e=>e.key==='ranked');if(i>0)list.unshift(...list.splice(i,1));}
  for(const e of list)e.badge=badgeOf(e.src);
  return list;
 }

 
 let sources=[],lastFocus=null;
 const rankedOn=()=>typeof view==='string'&&view==='combat'&&typeof storyMode!=='undefined'&&storyMode==='ranked';
 
 
 
 let pendingView='',pendingAt=0;
 const currentView=()=>{if(pendingView&&Date.now()-pendingAt<800)return pendingView;pendingView='';const v=typeof view==='string'?view:'';return rankedOn()?'ranked':ALIAS[v]||v;};
 function lightNow(v){pendingView=ALIAS[v]||v;pendingAt=Date.now();let inMain=false;
  for(const b of bar.querySelectorAll('[data-mnav]')){const on=b.dataset.mnav===pendingView;inMain||=on;if(b.classList.contains('active')!==on)b.classList.toggle('active',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}
  const moreOn=!inMain;if(moreBtn.classList.contains('active')!==moreOn)moreBtn.classList.toggle('active',moreOn);if(moreOn)moreBtn.setAttribute('aria-current','page');else moreBtn.removeAttribute('aria-current');}
 function paint(){
  sources=entries();const v=currentView();
  const tile=(e,i)=>{const on=!!e.view&&e.view===v;return `<button type="button" class="mnv-tile${on?' is-active':''}${EVENT.has(e.key)?' is-event':''}" data-mnav-item="${i}"${e.view?` data-mnv-view="${esc(e.view)}"`:''} style="--mnv-tint:${e.tint}"${on?' aria-current="page"':''}><span class="mnv-seal" lang="ja" aria-hidden="true">${esc(e.k)}</span><b>${esc(e.name)}</b>${e.hint?`<small>${esc(e.hint)}</small>`:''}${e.badge?`<i class="mnv-badge" aria-hidden="true">${esc(e.badge)}</i><span class="mnv-sr">, à voir</span>`:''}</button>`;};
  grid.innerHTML=GROUPS.map(([g,k,t])=>{const items=sources.map((e,i)=>[e,i]).filter(([e])=>e.group===g);return items.length?`<section class="mnv-sec" aria-labelledby="mnvSec-${g}"><h3 class="mnv-sec-title" id="mnvSec-${g}"><span lang="ja" aria-hidden="true">${k}</span>${t}</h3><div class="mnv-tiles">${items.map(([e,i])=>tile(e,i)).join('')}</div></section>`:'';}).join('');
 }
 const isOpen=()=>!sheet.hidden&&sheet.classList.contains('is-open');
 function openSheet(){
  paint();lastFocus=document.activeElement;sheet.hidden=false;panel.style.transform='';
  document.documentElement.classList.add('mnv-open');moreBtn.setAttribute('aria-expanded','true');
  requestAnimationFrame(()=>{sheet.classList.add('is-open');panel.focus({preventScroll:true});});
 }
 function closeSheet({restore=false}={}){
  if(sheet.hidden)return;sheet.classList.remove('is-open');panel.style.transform='';document.documentElement.classList.remove('mnv-open');moreBtn.setAttribute('aria-expanded','false');
  if(restore)moreBtn.focus({preventScroll:true});
  setTimeout(()=>{if(!sheet.classList.contains('is-open'))sheet.hidden=true;},260);
 }
 
 panel.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeSheet({restore:true});return;}
  if(e.key!=='Tab')return;const f=[...panel.querySelectorAll('button:not([disabled]),a[href]')];if(!f.length)return;const i=f.indexOf(document.activeElement);
  if(e.shiftKey&&(i<=0)){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)closeSheet({restore:true});});
 
 {let y0=0,dy=0,t0=0,drag=false;
  panel.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;const onHead=!!e.target.closest('.mnv-grab,.mnv-head');if(!onHead&&panel.scrollTop>0)return;drag=true;y0=e.touches[0].clientY;dy=0;t0=Date.now();},{passive:true});
  panel.addEventListener('touchmove',e=>{if(!drag)return;dy=e.touches[0].clientY-y0;if(dy<=0){panel.style.transform='';return;}panel.classList.add('is-dragging');panel.style.transform=`translateY(${dy}px)`;if(e.cancelable)e.preventDefault();},{passive:false});
  const end=()=>{if(!drag)return;drag=false;panel.classList.remove('is-dragging');const fast=dy>40&&dy/Math.max(1,Date.now()-t0)>0.6;if(dy>90||fast)closeSheet({restore:true});else panel.style.transform='';dy=0;};
  panel.addEventListener('touchend',end);panel.addEventListener('touchcancel',end);}

 
 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b===moreBtn){sheet.hidden?openSheet():closeSheet({restore:true});return;}
  closeSheet();const v=b.dataset.mnav;lightNow(v);const src=document.querySelector('.sidebar .nav-item[data-view="'+v+'"]');if(src)src.click();else if(typeof switchView==='function')switchView(v);setTimeout(sync,0);});
 sheet.addEventListener('click',e=>{if(e.target.closest('[data-mnv-close]')){closeSheet({restore:true});return;}const it=e.target.closest('[data-mnav-item]');if(!it)return;const s=sources[Number(it.dataset.mnavItem)];closeSheet();if(s?.view)lightNow(s.key==='ranked'?'ranked':s.view);s?.src?.click();setTimeout(sync,0);});

 
 function setBadge(btn,txt,sr){const i=btn.querySelector('.mnv-badge'),s=btn.querySelector('.mnv-sr');if(i.textContent!==txt)i.textContent=txt;if(i.hidden!==!txt)i.hidden=!txt;const st=txt?sr:'';if(s.textContent!==st)s.textContent=st;}
 function sync(){
  const raw=typeof view==='string'?view:'',v=currentView();
  if(mq.matches){const cm=document.getElementById('sidebarCombatModes'),ce=document.getElementById('sidebarCreatorEvents');{const off=raw!=='combat'||rankedOn();if(cm&&cm.hidden!==off)cm.hidden=off;}if(ce&&ce.hidden!==(raw!=='contest'))ce.hidden=raw!=='contest';}
  let inMain=false;
   
  const mark=(b,on)=>{if(b.classList.contains('active')!==on)b.classList.toggle('active',on);if(on){if(b.getAttribute('aria-current')!=='page')b.setAttribute('aria-current','page');}else if(b.hasAttribute('aria-current'))b.removeAttribute('aria-current');};
  for(const b of bar.querySelectorAll('[data-mnav]')){const on=b.dataset.mnav===v;inMain||=on;mark(b,on);}
  const moreOn=!inMain&&!!v;mark(moreBtn,moreOn);
  if(!mq.matches||document.hidden)return;
  
  badgesSoon();
 }
 let badgeFrame=0;function badgesSoon(){if(!badgeFrame)badgeFrame=requestAnimationFrame(badges);}
 function badges(){badgeFrame=0;if(!mq.matches||document.hidden)return;const v=currentView();
  
  for(const b of bar.querySelectorAll('[data-mnav]')){const src=document.querySelector('.sidebar .nav-item[data-view="'+b.dataset.mnav+'"]');let txt='',sr='';
   if(b.dataset.mnav==='boosters'){const n=Number(document.getElementById('navPacks')?.textContent)||0;if(n>0&&src?.classList.contains('has-free-booster')){txt=n>9?'9+':String(n);sr=`, ${n} booster${n>1?'s':''} gratuit${n>1?'s':''}`;}}
   else{txt=badgeOf(src);sr=txt?', à voir':'';}
   setBadge(b,txt,sr);}
  
  const pending=entries().filter(e=>e.badge);setBadge(moreBtn,pending.length?'•':'',', à voir : '+pending.map(e=>e.name).join(', '));
  if(isOpen())for(const t of grid.querySelectorAll('[data-mnav-item]')){const e=sources[Number(t.dataset.mnavItem)];const on=!!e?.view&&e.view===v;t.classList.toggle('is-active',on);if(on)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current');}
 }
 if(typeof switchView==='function'){const base=switchView;switchView=async function(...a){let r;try{r=await base.apply(this,a);}finally{pendingView='';sync();}return r;};}
 setInterval(sync,1500);sync();
 const mode=()=>{document.documentElement.classList.toggle('has-mnav',mq.matches);if(!mq.matches)closeSheet();};
 mode();mq.addEventListener?.('change',mode);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mobile-nav.js");}
/* site-accent.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){let last=null,timer;const root=document.documentElement;
 
 const sync=()=>{try{if(typeof view!=='string')return;if(root.dataset.section!==view)root.dataset.section=view;last=view;}catch{}};sync();
 if(typeof switchView==='function'){const base=switchView;switchView=async function(...args){const r=await base.apply(this,args);sync();return r;};}
 window.addEventListener('hashchange',()=>setTimeout(sync,0));document.addEventListener('click',e=>{if(e.target.closest?.('[data-view]'))setTimeout(sync,0);},true);setTimeout(sync,500);})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"site-accent.js");}
if(!globalThis.__yuroSkip)try{(function(){const root=document.documentElement;const sync=()=>{const open=!!document.querySelector('dialog[open],.rki');if(root.classList.contains('yuro-modal-open')!==open)root.classList.toggle('yuro-modal-open',open);const mk=!!document.getElementById('marketDialog')?.open;if(root.classList.contains('yuro-market-dialog')!==mk)root.classList.toggle('yuro-market-dialog',mk);
  
 const cd=!!document.getElementById('cardDialog')?.open;if(root.classList.contains('yuro-card-dialog-open')!==cd)root.classList.toggle('yuro-card-dialog-open',cd);
 const ce=document.getElementById('sidebarCreatorEvents'),cm=!!ce&&!ce.hidden;if(root.classList.contains('yuro-creator-menu')!==cm)root.classList.toggle('yuro-creator-menu',cm);};globalThis.yuroSyncModal=sync;
 try{new MutationObserver(m=>{if(m.some(r=>r.target.tagName==='DIALOG'||r.target.id==='sidebarCreatorEvents'))sync();}).observe(document.body,{attributes:true,attributeFilter:['open','hidden'],subtree:true});}catch{}sync();})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"site-accent.js");}
/* booster-perf.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){if(typeof preparePackScene!=='function')return;const base=preparePackScene;const MAX=4;let queue=[],active=0,run=0;
 function pump(){while(active<MAX&&queue.length){const {src,token}=queue.shift();if(token!==run)continue;active++;const img=new Image();img.decoding='async';img.fetchPriority=active===1?'high':'low';
  const done=()=>{img.onload=img.onerror=null;active--;pump();};img.onload=()=>{Promise.resolve(img.decode?.()).catch(()=>{}).then(done);};img.onerror=done;img.src=src;}}
 preparePackScene=function(...args){const r=base.apply(this,args);try{const ids=typeof currentPull!=='undefined'&&Array.isArray(currentPull)?currentPull.slice(0,60):[];const seen=new Set(),token=++run;queue=[];
  for(const id of ids){const raw=cardById(id)?.image;if(!raw)continue;const src=typeof cardArtSource==='function'?cardArtSource(raw):raw;if(seen.has(src))continue;seen.add(src);queue.push({src,token});}pump();}catch{}return r;};})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"booster-perf.js");}
/* ranked-intro.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){if(typeof renderRanked!=='function')return;const seen=new Set();try{for(const id of JSON.parse(sessionStorage.getItem('yuro-ranked-intro')||'[]'))seen.add(id);}catch{}
 const remember=id=>{seen.add(id);try{sessionStorage.setItem('yuro-ranked-intro',JSON.stringify([...seen].slice(-20)));}catch{}};
 const esc=v=>typeof escapeHTML==='function'?escapeHTML(String(v??'')):String(v??'');
 function side(d,s,pos){const friendly=d.kind!=='ranked',elo=Array.isArray(d.eloBefore)?Number(d.eloBefore[s])||0:s===d.side?Number(rankedUI.data?.profile?.elo)||0:0,r=!friendly&&typeof rankedRank==='function'?rankedRank(elo):null,team=(d.battle?.teams?.[s]||[]).slice(0,3),foe=pos==='top';
  return `<section class="rki-side ${pos}" style="--rank-color:${r?.color||(foe?'#e8433a':'#d8b25e')}"><i class="rki-wm" lang="ja" aria-hidden="true">${foe?'敵':'己'}</i><div class="rki-band" aria-hidden="true"></div>
   <div class="rki-id">${r&&typeof rankedBadgeHTML==='function'?`<div class="rki-emblem">${rankedBadgeHTML(r,true)}</div>`:''}<div class="rki-copy"><span>${foe?'ADVERSAIRE':'TOI'}</span><strong>${esc(d.names?.[s]||'Joueur')}</strong><em>${r?`<b>${esc(r.label)}</b>`:''}<i>${friendly?(foe?'Ton ami':'Ta Squad'):elo.toLocaleString('fr-FR')+' Elo'}</i></em></div></div>
   <div class="rki-team">${team.map((u,i)=>{const c=typeof cardById==='function'?cardById(u.cardId):null,img=u.image||c?.image||'',name=u.shadowName||u.name||c?.name||'';return `<figure style="--i:${i};--r:${(typeof rarityColors!=='undefined'&&rarityColors[u.rarity||c?.rarity])||'#fff'}">${img?`<img src="${esc(typeof cardThumb==='function'?cardThumb(img):img)}" alt="" decoding="async">`:''}<figcaption>${esc(name)}</figcaption></figure>`;}).join('')}</div></section>`;}
 function play(d){if(document.querySelector('.rki'))return;const reduce=typeof reducedMotion==='function'&&reducedMotion();const el=document.createElement('div');el.className='rki'+(reduce?' is-reduced':'');el.setAttribute('role','dialog');const friendly=d.kind!=='ranked';el.setAttribute('aria-label',friendly?'Début du duel entre amis':'Début du combat classé');
  el.innerHTML=`<p class="rki-eyebrow"><i lang="ja" aria-hidden="true">${friendly?'友':'位'}</i>${friendly?'Duel entre amis':'Match classé'}</p>`+side(d,1-d.side,'top')+'<div class="rki-vs" aria-hidden="true"><i class="rki-slash"></i><span class="rki-k" lang="ja">対</span><b><em>V</em><em>S</em></b></div><div class="rki-flash"></div><button type="button" class="rki-skip">Passer ›</button>'+side(d,d.side,'bottom');
  document.body.append(el);document.documentElement.classList.add('yuro-modal-open');const imgs=[...el.querySelectorAll('img')];let closed=false;const close=()=>{if(closed)return;closed=true;el.classList.add('is-out');setTimeout(()=>{el.remove();globalThis.yuroSyncModal?.();},reduce?0:520);};
  el.addEventListener('click',close);const start=()=>{if(closed)return;el.classList.add('is-play');try{uiSound?.('skill');}catch{}setTimeout(close,reduce?1400:3000);};
  Promise.race([Promise.all(imgs.map(i=>i.decode?i.decode().catch(()=>{}):0)),new Promise(r=>setTimeout(r,900))]).then(()=>requestAnimationFrame(()=>requestAnimationFrame(start)));}
 const base=renderRanked;renderRanked=function(...args){const r=base.apply(this,args);try{const d=typeof rankedCurrent==='function'?rankedCurrent():null;if(d&&!rankedUI.showLobby&&!rankedUI.historyId&&d.status==='active'&&d.id&&!seen.has(d.id)&& d.kind!=='ranked'&&view==='combat'&&storyMode==='ranked'){remember(d.id);const fresh=!d.createdAt||Date.now()-Date.parse(d.createdAt)<120000;if(fresh)play(d);}}catch{}return r;};
 globalThis.yuroRankedIntro=play;})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-intro.js");}
/* ranked-arena-bg.js */
globalThis.__yuroSkip=0;
const RANKED_BG_KEY='yuro-ranked-bg';
function rankedBackgroundChoices(){const out=[],seen=new Set();const add=(id,label,image,tag)=>{if(!image||seen.has(image))return;seen.add(image);out.push({id,label,image,tag});};
 const rag=typeof storyWorlds!=='undefined'?storyWorlds.find(w=>/ragnarok/i.test(w.title||w.series||'')):null;
 add('default','Ragnarok',rag?.background||'https://yurocollection.fr/card-art/39bf0ebd97948441.webp','Par défaut');
 add('farm','Salle du temps','assets/salle-du-temps.webp','Farm');
 add('infinity','Château de l’infini','assets/infinity-room-background.webp','Château');
 if(typeof storyWorlds!=='undefined')for(const w of storyWorlds)add('story:'+w.id,w.title||w.series,w.background||w.image,'Story');
 if(typeof raidWorlds!=='undefined')for(const w of raidWorlds)add('raid:'+w.id,w.title||w.series,w.background||w.image,'Raid');
 add('city','Ville de nuit','assets/story-city-night.webp','Décor');
 return out;}
function rankedBackgroundId(){try{return localStorage.getItem(RANKED_BG_KEY)||'default';}catch{return 'default';}}
function rankedArenaBackground(){const id=rankedBackgroundId();if(id==='default')return '';return rankedBackgroundChoices().find(c=>c.id===id)?.image||'';}
function rankedBackgroundPickerHTML(){const cur=rankedBackgroundId(),list=rankedBackgroundChoices(),sel=list.find(c=>c.id===cur)||list[0];
 return `<section class="ranked-bg-picker"><div class="rk3-ladder-head"><h2>Fond de combat</h2><p>Actuel : <b>${escapeHTML(sel?.label||'Ragnarok')}</b>. Le décor ne change que sur ton écran.</p></div><div class="ranked-bg-list" role="radiogroup" aria-label="Fond de combat Ranked">${list.map(c=>`<button type="button" role="radio" aria-checked="${c.id===sel?.id}" class="${c.id===sel?.id?'is-selected':''}" data-ranked-bg="${escapeHTML(c.id)}" style="--bg:url(&quot;${escapeHTML(c.image)}&quot;)"><span class="ranked-bg-thumb" aria-hidden="true"></span><b>${escapeHTML(c.label)}</b><small>${escapeHTML(c.tag)}</small>${c.id===sel?.id?'<em aria-hidden="true">✓</em>':''}</button>`).join('')}</div></section>`;}
if(!globalThis.__yuroSkip)try{if(typeof rankedLobbyHTML==='function'){const rankedLobbyBeforeBg=rankedLobbyHTML;rankedLobbyHTML=function(){const html=rankedLobbyBeforeBg.apply(this,arguments),at=html.indexOf('<section class="ranked-ladder">');return at<0?html+rankedBackgroundPickerHTML():html.slice(0,at)+rankedBackgroundPickerHTML()+html.slice(at);};}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-arena-bg.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest?.('[data-ranked-bg]');if(!b)return;try{localStorage.setItem(RANKED_BG_KEY,b.dataset.rankedBg);}catch{}if(typeof rankedUI!=='undefined'){rankedUI.paintKey=null;rankedUI.signature=null;}const y=window.scrollY;if(typeof renderRanked==='function')renderRanked();window.scrollTo(0,y);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-arena-bg.js");}
/* qol.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const ls={get(k){try{return localStorage.getItem(k);}catch{return null;}},set(k,v){try{localStorage.setItem(k,v);}catch{}}};
 const typing=e=>{const t=e.target;return t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));};
 const dialogOpen=()=>!!document.querySelector('dialog[open]');

  
 function restoreCollectionFilters(){try{const saved=JSON.parse(ls.get('yuro-collection-filters')||'null');if(!saved||typeof saved!=='object')return false;
  if(typeof saved.rarity==='string')rarity=saved.rarity;
  if(['all','owned','missing','duplicates','evolution'].includes(saved.ownership))ownership=saved.ownership;
  if(['number','name','rarity','quantity','hp','attack'].includes(saved.sort))sort=saved.sort;return true;}catch{return false;}}
 window.restoreCollectionFilters=restoreCollectionFilters;
 if(restoreCollectionFilters()&&typeof view!=='undefined'&&view==='collection'&&typeof renderCollection==='function')setTimeout(()=>{try{if(view==='collection')renderCollection();}catch{}},0);
  
 if(typeof boosterPool==='function'){const basePool=boosterPool,memo=new Map();boosterPool=function(id='multivers'){const key=id+'|'+(typeof cards!=='undefined'?cards.length:0),hit=memo.get(key);if(hit&&performance.now()-hit.at<1500&&hit.src===cards)return hit.list.slice();const list=basePool.apply(this,arguments);memo.set(key,{list,at:performance.now(),src:cards});return list.slice();};}
 if(typeof renderCardResults==='function'){const base=renderCardResults;renderCardResults=function(){const r=base.apply(this,arguments);try{if(view==='collection')ls.set('yuro-collection-filters',JSON.stringify({rarity,ownership,sort}));}catch{}return r;};}

  
 const battleRoot=()=>document.querySelector('.story-battle');
 const click=el=>{if(el&&!el.disabled){el.click();return true;}return false;};
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||typing(e)||dialogOpen()||typeof view==='undefined'||view!=='combat')return;
  const root=battleRoot();if(!root)return;const k=e.key.toLowerCase();
  const end=root.querySelector('.story-end-screen');
  if(end){
   if(k==='r'){if(click(end.querySelector('[data-story-level],[data-raid-level],[data-farm-start],[data-infinity-replay]')))e.preventDefault();}
   else if(k==='n'){const next=[...end.querySelectorAll('[data-story-level],[data-raid-level],[data-infinity-start]')].find(b=>/suivant|continuer|prochain/i.test(b.textContent));if(click(next))e.preventDefault();}
   return;}
  if(k===' '&&document.activeElement?.tagName==='BUTTON')document.activeElement.blur();
  const act=[...root.querySelectorAll('.story-actions [data-story-action],.story-actions [data-infinity-action]')].filter(b=>b.offsetParent!==null);
  if(k===' '||k==='a'){if(click(act.find(b=>/attack$/.test(b.dataset.storyAction||b.dataset.infinityAction))||act[0]))e.preventDefault();}
  else if(/^[1-9]$/.test(k)){if(click(act[Number(k)-1]))e.preventDefault();}
  else if(k==='arrowleft'||k==='arrowright'){const t=[...root.querySelectorAll('[data-story-target],[data-infinity-target]')].filter(b=>!b.disabled&&!b.closest('.is-fainted,.is-dying'));if(!t.length)return;const cur=t.findIndex(b=>b.closest('.combat-target-selected'));const n=(cur<0?0:cur+(k==='arrowright'?1:-1)+t.length)%t.length;e.preventDefault();t[n].click();}
 });
 function shortcutHint(){const root=battleRoot();if(!root||root.querySelector('.qol-keys')||root.querySelector('.story-end-screen')||matchMedia('(hover:none)').matches)return;const acts=root.querySelector('.story-actions');if(!acts)return;
  acts.insertAdjacentHTML('afterend','<p class="qol-keys" aria-hidden="true"><kbd>Espace</kbd> attaquer · <kbd>1</kbd>–<kbd>5</kbd> actions · <kbd>←</kbd><kbd>→</kbd> cible · fin du combat : <kbd>R</kbd> rejouer, <kbd>N</kbd> suivant · <kbd>?</kbd> tous les raccourcis</p>');}

  
  
 const series={active:false,wins:0,losses:0,ki:0,hadEnd:false};
 const fightKi=root=>{const n=v=>Number.isSafeInteger(v)&&v>0?v:0;if(root?.closest?.('.infinity-shared-battle')||typeof storyMode!=='undefined'&&storyMode==='infinity')return n(typeof infinityUI!=='undefined'?infinityUI?.data?.milestoneKi:0);const b=state.story?.battle;return b?.result?n(b.farmReward?.ki)+n(b.reward?.ki):0;};
 const autoOn=()=>(typeof combatAutoNext!=='undefined'&&!!combatAutoNext)||(typeof castleAutoNext!=='undefined'&&castleAutoNext);
 function trackSeries(){const root=battleRoot();if(!autoOn()){series.active=false;series.wins=series.losses=0;series.html='';document.querySelectorAll('.qol-series').forEach(x=>x.remove());return;}
  if(!series.active){series.active=true;series.wins=series.losses=0;series.html='';series.ki=0;}
  const end=root?.querySelector('.story-end-screen');if(end&&!series.hadEnd){if(end.classList.contains('won')){series.wins++;series.ki+=fightKi(root);}else if(end.classList.contains('lost'))series.losses++;}series.hadEnd=!!end||!root;
  const head=root?.querySelector(':scope>header');if(!head||series.wins+series.losses===0)return;
  const ki=series.ki,html=`<span class="qol-series" title="Série automatique en cours"><b>Série</b><span>${series.wins} V</span><i>·</i><span>${series.losses} D</span>${ki?`<i>·</i><span>+${ki.toLocaleString('fr-FR')} ki</span>`:''}</span>`;
  series.html=html;const old=head.querySelector('.qol-series');if(old){if(old.outerHTML!==html)old.outerHTML=html;}else head.querySelector('.combat-auto-group')?.insertAdjacentHTML('beforebegin',html);}
  
 function paintSeries(){if(!series.html||!series.active||!autoOn())return;const head=battleRoot()?.querySelector(':scope>header');if(!head||head.querySelector('.qol-series'))return;head.querySelector('.combat-auto-group')?.insertAdjacentHTML('beforebegin',series.html);}

  
 function packRecap(){if(typeof packFlow==='undefined'||packFlow.phase!=='summary'||!Array.isArray(currentPull)||!currentPull.length)return;const hint=document.getElementById('revealHint');if(!hint||hint.querySelector('.qol-pack-recap'))return;
  const order=['Transcendant','Exclusive','Secret','Mythique','Légendaire','Épique','Rare','Commun'],count={};currentPull.forEach(id=>{const c=cardById(id);if(c)count[c.rarity]=(count[c.rarity]||0)+1;});
  const fresh=(packFlow.fresh||[]).filter(Boolean).length,tier=r=>typeof packVisualTiers!=='undefined'&&packVisualTiers[r]||{color:'#aaa',short:r};
  hint.insertAdjacentHTML('beforeend',`<span class="qol-pack-recap">${order.filter(r=>count[r]).map(r=>`<i style="--r:${tier(r).color}"><b>${tier(r).short}</b>×${count[r]}</i>`).join('')}${fresh?`<i class="qol-new"><b>NEW</b>×${fresh}</i>`:''}</span>`);}
 document.addEventListener('keydown',e=>{if(typing(e)||e.ctrlKey||e.metaKey||e.altKey)return;const d=document.getElementById('packDialog');if(!d?.open||typeof packFlow==='undefined')return;
  if((e.key===' '||e.key==='Enter')&&d.classList.contains('staged')&&!d.classList.contains('tearing')&&typeof startPackScene==='function'){e.preventDefault();startPackScene();return;}
  if(packFlow.phase==='review'&&!packFlow.busy&&(e.key===' '||e.key==='Enter')){e.preventDefault();if(typeof interactWithPull==='function')interactWithPull(packFlow.index);}
  else if(e.key.toLowerCase()==='s'){const skip=document.getElementById('skipPackReview');if(skip&&!skip.closest('[hidden]')){e.preventDefault();skip.click();}}});

  
 const SEEN='yuro-guild-seen-at';
 function guildBadge(n){document.querySelectorAll('.primary-nav [data-view="guilds"]').forEach(b=>{let dot=b.querySelector('.qol-dot');if(!n){dot?.remove();return;}if(!dot){dot=document.createElement('em');dot.className='qol-dot';dot.setAttribute('aria-hidden','true');b.append(dot);}dot.textContent=n>9?'9+':String(n);b.setAttribute('aria-label','Guildes · '+n+' nouveauté'+(n>1?'s':''));});}
 function guildCount(d){if(!d?.guild)return 0;const seen=Number(ls.get(SEEN))||0,inc=(d.offers||[]).filter(o=>o.incoming&&o.status==='pending').length,msg=(d.messages||[]).filter(m=>!m.mine&&Date.parse(m.at)>seen).length;return inc+msg;}
 let guildCheckAt=0;
 async function guildCheck(){if(document.hidden||typeof view==='undefined'||view==='guilds'||ls.get('yuro-in-guild')!=='1'||(typeof cloudIsLive==='function'&&!cloudIsLive()))return;if(typeof yuroPlayerIdle==='function'&&yuroPlayerIdle())return;if(Date.now()-guildCheckAt<300000)return;guildCheckAt=Date.now();
  try{const r=await fetch('/api/guilds',{credentials:'same-origin',signal:AbortSignal.timeout(15000)});if(!r.ok)return;const d=await r.json();if(!d.guild){ls.set('yuro-in-guild','0');guildBadge(0);return;}guildBadge(guildCount(d));}catch{}}
 function guildSync(){const d=typeof guildUI!=='undefined'?guildUI.data:null;if(d)ls.set('yuro-in-guild',d.guild?'1':'0');if(typeof view!=='undefined'&&view==='guilds'&&d?.guild){const last=Math.max(0,...(d.messages||[]).map(m=>Date.parse(m.at)||0));ls.set(SEEN,String(Math.max(Date.now(),last)));guildBadge((d.offers||[]).filter(o=>o.incoming&&o.status==='pending').length);}}
 setInterval(()=>{guildSync();guildCheck();},20000);setTimeout(guildCheck,8000);

  
 const root=document.getElementById('viewRoot');let q=0;
 

const tick=()=>{q=0;try{trackSeries();}catch{}if(document.hidden)return;try{shortcutHint();}catch{}try{guildSync();}catch{}};
  if(root)new MutationObserver(()=>{try{shortcutHint();}catch{}try{paintSeries();}catch{}if(!q)q=setTimeout(tick,60);}).observe(root,{childList:true,subtree:true});
 const pack=document.getElementById('packDialog');if(pack)new MutationObserver(()=>{try{packRecap();}catch{}}).observe(pack,{childList:true,subtree:true,characterData:true});
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-combat-auto]'))setTimeout(tick,50);});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"qol.js");}
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const ls={get(k){try{return localStorage.getItem(k);}catch{return null;}},set(k,v){try{localStorage.setItem(k,v);}catch{}}};
 let confirmed=false;
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-sell-duplicates]');if(!b||b.disabled||confirmed||ls.get('yuro-sell-no-confirm')==='1')return;if(typeof dupSaleCards!=='function'||typeof collectionScope!=='function')return;
  const scope=collectionScope(),list=dupSaleCards(scope),value=duplicateSaleValue(scope);if(!value)return;e.preventDefault();e.stopImmediatePropagation();
  const order=['Secret','Mythique','Légendaire','Épique','Rare','Commun'],by={};let total=0;for(const c of list){const n=Math.max(0,state.qty[c.id]-1);if(!n)continue;by[c.rarity]=(by[c.rarity]||0)+n;total+=n;}
  const label=r=>typeof rarityLabel==='function'?rarityLabel(r):r,high=(by.Secret||0)+(by.Mythique||0)+(by['Légendaire']||0);
  let d=document.getElementById('qolSellDialog');if(!d){d=document.createElement('dialog');d.id='qolSellDialog';d.className='qol-sell-dialog';document.body.append(d);}
  d.innerHTML=`<h2>Vendre ${total} doublon${total>1?'s':''} ?</h2><p>Tu gardes un exemplaire de chaque carte.</p><ul>${order.filter(r=>by[r]).map(r=>`<li style="--r:${(typeof rarityColors!=='undefined'&&rarityColors[r])||'#aaa'}"><b>${label(r)}</b><span>×${by[r]}</span></li>`).join('')}</ul>${high?`<p class="qol-sell-warn">⚠ ${high} doublon${high>1?'s':''} SSR ou plus : ils servent aussi à ajouter des étoiles à tes cartes. Choisis une rareté dans le filtre de vente pour les garder.</p>`:''}<strong class="qol-sell-total">+${value.toLocaleString('fr-FR')} ki</strong><label class="qol-sell-skip"><input type="checkbox" data-qol-sell-skip> Ne plus me demander</label><div class="qol-sell-actions"><button type="button" class="btn ghost" data-qol-sell="no">Annuler</button><button type="button" class="btn primary" data-qol-sell="yes">Vendre</button></div>`;
  d.onclick=ev=>{const a=ev.target.closest?.('[data-qol-sell]');if(ev.target===d){d.close();return;}if(!a)return;if(d.querySelector('[data-qol-sell-skip]')?.checked)ls.set('yuro-sell-no-confirm','1');d.close();if(a.dataset.qolSell==='yes'){confirmed=true;try{document.querySelector('[data-sell-duplicates]')?.click();}finally{confirmed=false;}}};
  d.showModal();},true);
 const baseTitle=document.title.replace(/^\(\d+\)\s*/,'');
 function titleBadge(){let n=0;try{if(typeof state!=='undefined'&&Number(state.freeBoosters)>0)n++;}catch{}try{if(typeof studioQuestReady==='function'&&studioQuestReady())n++;}catch{}const dot=document.querySelector('.primary-nav [data-view="guilds"] .qol-dot');if(dot)n++;const t=n?`(${n}) ${baseTitle}`:baseTitle;if(document.title!==t)document.title=t;}
 setInterval(titleBadge,10000);setTimeout(titleBadge,4000);
 document.addEventListener('keydown',e=>{if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;if(document.querySelector('dialog[open]'))return;const s=document.getElementById('cardSearch');if(s){e.preventDefault();s.focus();s.select?.();}});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"qol.js");}
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const typing=t=>t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
 const visible=el=>el&&el.offsetParent!==null&&!el.disabled;
 document.addEventListener('keydown',e=>{if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||typing(e.target)||document.querySelector('dialog[open]'))return;if(document.getElementById('cardSearch'))return;
  const s=[...document.querySelectorAll('#viewRoot input[type="search"],#viewRoot input[placeholder*="echerch"]')].find(visible);if(s){e.preventDefault();s.focus();s.select?.();}});
 
 const wrap=()=>{if(typeof notify!=='function'||notify.qol)return;const base=notify;const fn=function(text){base.apply(this,arguments);try{const t=document.getElementById('toast');const ms=Math.min(7000,Math.max(3000,String(text||'').length*55));clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('visible'),ms);}catch{}};fn.qol=true;notify=fn;};
 setTimeout(wrap,0);
 document.addEventListener('click',e=>{const t=e.target.closest?.('#toast');if(t){t.classList.remove('visible');try{clearTimeout(toastTimer);}catch{}}});
 
 const bar=document.createElement('div');bar.className='qol-offline';bar.setAttribute('role','status');bar.textContent='⚠ Connexion perdue : tes actions seront enregistrées dès le retour du réseau.';bar.hidden=navigator.onLine!==false;
 const mountBar=()=>document.body.append(bar);document.body?mountBar():addEventListener('DOMContentLoaded',mountBar);
 addEventListener('offline',()=>{bar.hidden=false;});addEventListener('online',()=>{if(!bar.hidden){bar.hidden=true;if(typeof notify==='function')notify('Connexion rétablie ✓');}});
 
 const keys=[['Partout',[['/','Rechercher dans la page'],['?','Afficher cette aide'],['Échap','Fermer une fenêtre']]],['Combat',[['Espace','Attaquer'],['1 – 5','Actions (technique, garde…)'],['← →','Changer de cible'],['R','Rejouer (fin du combat)'],['N','Niveau suivant (fin du combat)']]],['Boosters',[['Espace / Entrée','Ouvrir et révéler'],['S','Tout passer']]],['Squad',[['Glisser','Placer ou échanger une carte'],['Clic sur un rôle','Filtrer les cartes de ce rôle']]]];
 document.addEventListener('keydown',e=>{if(e.key!=='?'||e.ctrlKey||e.metaKey||e.altKey||typing(e.target))return;if(document.querySelector('dialog[open]:not(#qolKeysDialog)'))return;e.preventDefault();
  let d=document.getElementById('qolKeysDialog');if(d?.open){d.close();return;}if(!d){d=document.createElement('dialog');d.id='qolKeysDialog';d.className='qol-keys-dialog';d.setAttribute('aria-labelledby','qolKeysTitle');
   d.innerHTML=`<button class="dialog-close" type="button" aria-label="Fermer">×</button><h2 id="qolKeysTitle">Raccourcis clavier</h2>${keys.map(([h,list])=>`<section><h3>${h}</h3><dl>${list.map(([k,v])=>`<div><dt>${k.split(' / ').map(x=>`<kbd>${x}</kbd>`).join(' / ')}</dt><dd>${v}</dd></div>`).join('')}</dl></section>`).join('')}`;
   d.addEventListener('click',ev=>{if(ev.target===d||ev.target.closest('.dialog-close'))d.close();});document.body.append(d);}
  d.showModal();});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"qol.js");}
if(!globalThis.__yuroSkip)try{(function(){let last=null;const tick=()=>{const on=typeof storyAuto!=='undefined'&&!!storyAuto||typeof combatAutoNext!=='undefined'&&!!combatAutoNext;if(on!==last){last=on;document.documentElement.classList.toggle('story-auto-on',on);}};setInterval(tick,400);tick();})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"qol.js");}
/* nav-icons.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const W=(body)=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
 const F='fill="currentColor" fill-opacity=".2" stroke="none"';
 const ICONS={
  boosters:W(`<path ${F} d="M6.5 4.5h11l1 15.5h-13z"/><path d="M6.5 4.5h11l1 15.5h-13z"/><path d="M6 8.2c2 .9 4 .9 6 0s4-.9 6 0"/><path d="m12 11.2 1.1 2.2 2.4.3-1.8 1.6.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.6 2.4-.3z"/>`),
  collection:W(`<rect ${F} x="7.5" y="5" width="10" height="14.5" rx="1.8"/><rect x="7.5" y="5" width="10" height="14.5" rx="1.8"/><path d="M5.3 7.3 4 8.1a1.6 1.6 0 0 0-.6 2.1l4.1 8.6"/><path d="M19.7 7.3l1.3.8a1.6 1.6 0 0 1 .6 2.1l-4.1 8.6"/><path d="M10.5 9.5h4M10.5 12h4"/>`),
  combat:W(`<path ${F} d="M14.5 17.5 3 6V3h3l11.5 11.5z"/><path ${F} d="M9.5 17.5 21 6V3h-3L6.5 14.5z"/><path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6M16 16l4 4M19 21l2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"/><path d="m5 14 4 4M7 17l-3 3M3 19l2 2"/>`),
  market:W(`<path ${F} d="M3.5 12.6V4.4c0-.5.4-.9.9-.9h8.2l8 8a1.3 1.3 0 0 1 0 1.8l-7.3 7.3a1.3 1.3 0 0 1-1.8 0z"/><path d="M3.5 12.6V4.4c0-.5.4-.9.9-.9h8.2l8 8a1.3 1.3 0 0 1 0 1.8l-7.3 7.3a1.3 1.3 0 0 1-1.8 0z"/><circle cx="8" cy="8" r="1.4"/><path d="M11.5 13.5l3-3M12 10.5h2.5V13"/>`),
  evolution:W(`<path ${F} d="M12 3 15 8.5 12 21 9 8.5z"/><path d="M12 3 15 8.5 12 21 9 8.5z"/><path d="M9 8.5h6"/><path d="M5 14.5 3.5 13M19 14.5l1.5-1.5M5.5 8 4 7.2M18.5 8l1.5-.8"/>`),
  guilds:W(`<path ${F} d="M12 3 19 6v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z"/><path d="M12 3 19 6v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z"/><path d="M9 9.5h6v3.3l-3 1.7-3-1.7z"/>`),
  contest:W(`<path ${F} d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5v1.5A3 3 0 0 0 7.6 10.5M16.5 6h3v1.5a3 3 0 0 1-3.1 3"/><path d="M12 13.5V17M8.5 20.5h7M9.5 17h5l.5 3.5h-6z"/>`),
  cagnotte:W(`<path ${F} d="M12 20.5s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.6-7.5 10-7.5 10z"/><path d="M12 20.5s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.6-7.5 10-7.5 10z"/><path d="M12 10.5v5M10.5 11.8c0-.8.7-1.3 1.5-1.3s1.5.4 1.5 1.1c0 1.4-3 1-3 2.4 0 .7.7 1.1 1.5 1.1s1.5-.5 1.5-1.3"/>`),
  discord:W(`<path ${F} d="M4.5 6.5c0-1.1.9-2 2-2h11c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H11l-4 3.5v-3.5h-.5c-1.1 0-2-.9-2-2z"/><path d="M4.5 6.5c0-1.1.9-2 2-2h11c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H11l-4 3.5v-3.5h-.5c-1.1 0-2-.9-2-2z"/><circle cx="9.5" cy="10.5" r=".9" fill="currentColor"/><circle cx="14.5" cy="10.5" r=".9" fill="currentColor"/>`),
  import:W(`<path ${F} d="M4 14.5h16v4a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z"/><path d="M4 14.5v4A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-4"/><path d="M12 3.5v10M8 9.5l4 4 4-4"/>`),
  admin:W(`<circle ${F} cx="12" cy="12" r="6.5"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="2.4"/>`)
 };
 function paint(){document.querySelectorAll('.primary-nav .nav-item[data-view]').forEach(b=>{const svg=ICONS[b.dataset.view],slot=b.querySelector('.nav-icon');if(!svg||!slot||slot.dataset.iconSet==='v2')return;
  
  const keep=[...slot.children].filter(n=>n.tagName!=='svg'&&n.nodeType===1);slot.innerHTML=svg;keep.forEach(n=>slot.append(n));slot.dataset.iconSet='v2';});}
 paint();
 const nav=document.querySelector('.primary-nav');if(nav)new MutationObserver(paint).observe(nav,{childList:true});
 [400,1500,4000].forEach(t=>setTimeout(paint,t));
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"nav-icons.js");}
/* collection-v2.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof renderCollection!=='function')return;
 function decorate(){const root=document.querySelector('.collection-layout');if(!root||root.dataset.cv2)return;root.dataset.cv2='1';
  root.querySelectorAll('.rarity-stat').forEach(b=>{const strong=b.querySelector('strong');if(!strong||b.querySelector('.rs-bar'))return;const owned=parseInt(strong.firstChild?.textContent||'0',10)||0,total=parseInt((strong.querySelector('small')?.textContent||'').replace(/\D/g,''),10)||0,p=total?Math.round(owned/total*100):0;
   b.style.setProperty('--p',p+'%');b.classList.toggle('is-complete',total>0&&owned>=total);b.insertAdjacentHTML('beforeend',`<i class="rs-bar" aria-hidden="true"><b style="width:${p}%"></b></i>`);b.title=`${owned} / ${total} cartes (${p} %)`;});
   }
 const base=renderCollection;renderCollection=function(){const r=base.apply(this,arguments);try{decorate();}catch{}return r;};
 if(typeof view!=='undefined'&&view==='collection')try{decorate();}catch{}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"collection-v2.js");}
/* header-v2.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 const ICONS={
  news:svg('<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>'),
  announce:svg('<path d="M4 6.5h12.5v12a1.5 1.5 0 0 0 1.5 1.5H6a2 2 0 0 1-2-2z"/><path d="M16.5 9.5H20V18.5a1.5 1.5 0 0 1-3 0"/><path d="M7.5 10h5.5M7.5 13.5h5.5M7.5 17h3"/>'),
  quests:svg('<path d="M9 5h10M9 12h10M9 19h10"/><path d="m3.5 5 1.2 1.2L7 4M3.5 12l1.2 1.2L7 11M3.5 19l1.2 1.2L7 18"/>'),
  mail:svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'),
  more:svg('<circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/>')
 };
 const ico=k=>`<span class="hv2-ico">${ICONS[k]}</span>`;
 function relabel(btn,kind,label,keep){
  if(!btn)return;if(btn.dataset.hv2!==kind)btn.dataset.hv2=kind;
  if(!btn.querySelector(':scope>.hv2-ico')){
   
   for(const n of [...btn.childNodes]){if(n.nodeType===3)n.remove();else if(n.nodeType===1&&!keep(n))n.remove();}
   btn.insertAdjacentHTML('afterbegin',ico(kind)+`<span class="hv2-label">${label}</span>`);
  }
  if(!btn.title)btn.title=label; const cur=btn.getAttribute('aria-label')||''; if(!cur||(kind!=='mail'&&!cur.startsWith(label)&&!cur.startsWith((globalThis.yuroT||String)(label))))btn.setAttribute('aria-label',label);
 }
 function decorate(){
  const bar=document.querySelector('.topbar .profile');if(!bar)return;if(!bar.classList.contains('hv2'))bar.classList.add('hv2');
  relabel(bar.querySelector('.header-update-log'),'news','Nouveautés',()=>false);
  relabel(bar.querySelector('.header-quest-tab'),'quests','Quêtes',n=>n.classList?.contains('extras-quest-alert'));
  relabel(bar.querySelector('#newsButton'),'announce','News',n=>n.classList?.contains('news-count'));
  const mail=bar.querySelector('#mailboxButton');
  relabel(mail,'mail','Messages',n=>n.classList?.contains('mailbox-count'));
  if(mail){const c=mail.querySelector('.mailbox-count'),n=Number(c?.textContent)||0;if(mail.classList.contains('has-unread')!==n>0)mail.classList.toggle('has-unread',n>0);const ml=n?`Messages : ${n} non lu${n>1?'s':''}`:'Messages';{const cur=mail.getAttribute('aria-label');if(cur!==ml&&cur!==(globalThis.yuroT||String)(ml))mail.setAttribute('aria-label',ml);}}
  const more=bar.querySelector('#headerExtrasTrigger');
  if(more){const open=more.getAttribute('aria-expanded')==='true';relabel(more,'more','Plus',()=>false);if(more.classList.contains('is-open')!==open)more.classList.toggle('is-open',open);}
 }
 let q=0;const run=()=>{q=0;try{decorate();}catch{}};
 const start=()=>{run();const bar=document.querySelector('.topbar');if(bar)new MutationObserver(()=>{if(!q)q=setTimeout(run,30);}).observe(bar,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-expanded']});};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(start,0));else setTimeout(start,0);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"header-v2.js");}
/* halloween-pumpkin-v3.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const INK='#160b07';
 
 const lobe=(cx,cy,rx,ry,hi)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#f27c1c"/>`+
  `<path d="M${cx} ${cy-ry}A${rx} ${ry} 0 0 1 ${cx} ${cy+ry}A${(rx*.5).toFixed(1)} ${ry} 0 0 0 ${cx} ${cy-ry}Z" fill="#c4500f"/>`+
  (hi?`<path d="M${cx-rx*.52} ${cy-ry*.62}Q${cx-rx*.74} ${cy} ${cx-rx*.5} ${cy+ry*.42}Q${cx-rx*.56} ${cy-ry*.02} ${cx-rx*.36} ${cy-ry*.6}Z" fill="#ffb25e"/>`:'')+
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="5"/>`;
 const FACE=['M76 128L106 121L97 150Z','M164 128L134 121L143 150Z','M113 162H127L120 149Z',
  'M66 167L84 174L91 164L100 178L120 181L140 178L149 164L156 174L174 167Q166 206 133 209L128 197L120 210L112 197L107 209Q74 206 66 167Z'];
 
 const LID='M86 104Q120 64 154 104L148 111L141 103L134 112L127 103L120 112L113 103L106 112L99 103L92 111Z';
 window.hw3PumpkinSVG=function(opts){const o=opts||{},seal=o.seal!==false;
  const face=FACE.map(d=>`<path d="${d}" fill="#ffc93a" stroke="#a63a08" stroke-width="10" stroke-linejoin="round"/>`).join('')+
   `<g class="hw3pk-hot">${FACE.map(d=>`<path d="${d}" fill="#fff3b0"/>`).join('')}</g>`+
   FACE.map(d=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`).join('');
  return `<svg class="hw3pk" viewBox="0 0 240 240" aria-hidden="true" focusable="false">`+
   `<ellipse cx="120" cy="226" rx="88" ry="9" fill="#000" opacity=".45"/>`+
   `<g class="hw3pk-body">${lobe(70,154,50,62,true)}${lobe(170,154,50,62,false)}${lobe(97,152,42,68,true)}${lobe(143,152,42,68,false)}${lobe(120,152,37,71,true)}`+
   `<ellipse cx="106" cy="104" rx="3" ry="7" fill="#fff4dc" transform="rotate(14 106 104)"/>`+
   `<g class="hw3pk-hole"><ellipse cx="120" cy="104" rx="30" ry="9" fill="#2a0d05" stroke="${INK}" stroke-width="3.5"/><ellipse class="hw3pk-hole-hot" cx="120" cy="105" rx="21" ry="5" fill="#ffc93a"/></g>`+
   `<path d="M92 111L99 103L106 112L113 103L120 112L127 103L134 112L141 103L148 111" class="hw3pk-cut" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" opacity=".55"/>`+
   face+
   (seal?`<g transform="translate(182 196) rotate(-9)"><rect x="-14" y="-14" width="28" height="28" rx="4" fill="#e8433a" stroke="${INK}" stroke-width="3"/><text y="7" text-anchor="middle" font-size="19" font-weight="900" fill="#fff8ec" font-family="'Noto Sans JP','Yu Gothic','Hiragino Sans',sans-serif">祭</text></g>`:'')+
   `</g>`+
   `<g class="hw3pk-lid"><path d="${LID}" fill="#f27c1c" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M134 80Q146 88 150 100L144 106Q140 92 130 84Z" fill="#c4500f"/><path d="M98 92Q106 82 116 79" fill="none" stroke="#ffb25e" stroke-width="4" stroke-linecap="round"/>`+
   `<path d="M108 72C94 66 90 50 101 46C110 43 113 55 105 57" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`+
   `<path d="M126 70C140 52 162 50 174 58C162 74 142 78 126 70Z" fill="#78a83c" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M130 69C142 63 154 60 166 59" fill="none" stroke="#3f5a1c" stroke-width="2.4" stroke-linecap="round"/>`+
   `<path d="M113 84C112 70 109 61 103 53L114 47C121 57 126 70 127 84Z" fill="#6b8a2e" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M120 54C123 63 125 72 125 82L127 84C126 70 121 57 114 47Z" fill="#45601d"/></g>`+
   `</svg>`;};
 
 window.hw3LanternHTML=function(kanji,label,cls){const k=String(kanji||'祭').replace(/[<>&"']/g,'');const l=label?`<span class="hw3-lantern-tag">${String(label).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</span>`:'';
  return `<span class="hw3-lantern ${cls||''}" aria-hidden="true"><i class="hw3-lantern-cord"></i><i class="hw3-lantern-cap"></i><span class="hw3-lantern-body"><b lang="ja">${k}</b></span><i class="hw3-lantern-cap is-low"></i><i class="hw3-lantern-tassel"></i>${l}</span>`;};

 
 const BAT='M0 6C3 2 6 2 8 5C9 3 10 3 11 5C12 3 13 3 14 5C16 2 19 2 22 6C19 5 17 7 16 9C14 8 12 9 11 11C10 9 8 8 6 9C5 7 3 5 0 6Z';
 const SPIRIT=`<svg viewBox="-20 -32 40 54" aria-hidden="true"><path d="M0 -30C6 -18 17 -9 17 6C17 15 9 21 0 21C-9 21 -17 15 -17 6C-17 -5 -8 -10 -4 -19C-3 -13 0 -11 2 -13C3 -19 2 -24 0 -30Z" fill="#c9b8ff" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="-2" cy="7" rx="10" ry="9" fill="#f3efff"/><ellipse cx="-6" cy="5" rx="2" ry="3" fill="${INK}"/><ellipse cx="3" cy="5" rx="2" ry="3" fill="${INK}"/><path d="M-4 12Q-1.5 14 1 12" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
 
 const LINES=(()=>{let s='';for(let i=0;i<44;i++){const a=i/44*Math.PI*2+((i*37)%7)*.012,w=.012+((i*13)%5)*.004,r1=46+((i*29)%30),R=150;
   const p=(ang,r)=>(Math.cos(ang)*r).toFixed(1)+' '+(Math.sin(ang)*r).toFixed(1);s+=`<path d="M${p(a-w,R)}L${p(a+w,R)}L${p(a,r1)}Z"/>`;}
  return `<svg class="hwp-lines" viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="#f2ece0">${s}</g></svg>`;})();
 const T={pop:1250,spirits:1450,out:2700,cards:3050};
 let sc=null,arriving=false;
 const $d=()=>document.getElementById('packDialog');
 function sceneHTML(count,cards,terror){
  const smoke=[[-60,-10,1.1,0],[52,-18,1,.05],[-20,-40,1.35,.1],[30,-58,1.2,.16],[-48,-80,.95,.22],[64,-92,.9,.26],[0,-110,1.25,.3],[-80,-48,.8,.12]]
   .map(([x,y,s,d])=>`<i style="--x:${x}px;--y:${y}px;--s:${s};--d:${d}s"></i>`).join('');
  const spirits=[[-150,-210,-20,0],[130,-230,18,.12],[-60,-280,-8,.22],[70,-180,10,.3],[-200,-120,-26,.4],[190,-120,24,.46]].slice(0,terror?6:5)
   .map(([x,y,r,d],i)=>`<i style="--x:${x}px;--y:${y}px;--r:${r}deg;--d:${d}s;--k:${(.8+((i*29)%40)/100).toFixed(2)}">${SPIRIT}</i>`).join('');
  const bats=[[-46,-38,.9,0],[40,-44,1,.08],[-30,-30,.7,.16],[28,-26,.8,.2],[-60,-20,.6,.28],[56,-16,.65,.32],[10,-48,.75,.12]]
   .map(([x,y,s,d])=>`<i style="--x:${x}vw;--y:${y}vh;--s:${s};--d:${d}s"><svg viewBox="0 0 22 12"><path d="${BAT}"/></svg></i>`).join('');
  return `<div class="hwp-bg" aria-hidden="true"></div>${LINES}<i class="hwp-moon" aria-hidden="true"></i>
  <div class="hwp-bats" aria-hidden="true">${bats}</div>
  <div class="hwp-stage" aria-hidden="true"><i class="hwp-glow"></i><div class="hwp-smoke">${smoke}</div><div class="hwp-spirits">${spirits}</div><div class="hwp-cards"><i style="--x:-70px;--r:-14deg;--d:0s"></i><i style="--x:0px;--r:2deg;--d:.07s"></i><i style="--x:70px;--r:14deg;--d:.14s"></i></div>
   <div class="hwp-pk"><div class="hwp-pk-shake">${window.hw3PumpkinSVG()}</div></div>
   ${window.hw3LanternHTML('灯','Citrouille d’Halloween','hwp-lantern')}
   <b class="hwp-ono is-gogo" lang="ja">ゴゴゴ</b><b class="hwp-ono is-pon" lang="ja">ポンッ</b><b class="hwp-ono is-hyu" lang="ja">ヒュ〜</b></div>
  <p class="hwp-cap"><b lang="ja">祭</b>${count>1?count+' citrouilles · '+cards+' cartes':'1 citrouille · '+cards+' cartes'}</p>
  <button type="button" class="hwp-skip">Passer <span aria-hidden="true">⏭</span></button>
  <i class="hwp-flash" aria-hidden="true"></i><p class="hwp-sr" aria-live="polite">La citrouille s’ouvre…</p>`;}
 function setPhase(p){if(!sc)return;sc.phase=p;sc.seen.push(p);sc.el.dataset.phase=p;sc.el.classList.add('is-'+p);
  const sr=sc.el.querySelector('.hwp-sr');if(sr)sr.textContent=p==='pop'?'Le couvercle saute !':p==='spirits'?'Des esprits s’échappent de la citrouille.':p==='out'?'Tes cartes sortent de la citrouille.':sr.textContent;}
 function later(fn,ms){sc.timers.push(setTimeout(()=>{if(sc)fn();},ms));}
 function stop(){if(!sc)return;sc.timers.forEach(clearTimeout);sc.el.remove();sc=null;$d()?.classList.remove('hwp-on','hwp-leaving');}
 function start(opts){stop();const d=$d();if(!d?.open||!d.classList.contains('staged')||typeof currentPull==='undefined'||!Array.isArray(currentPull)||!currentPull.length)return false;
  const o=opts||{},el=document.createElement('section');el.className='hwp'+(o.terror?' is-terror':'');el.id='hwPumpkinScene';el.setAttribute('aria-label','Ouverture de la citrouille d’Halloween');el.dataset.phase='shake';
  el.innerHTML=sceneHTML(Math.max(1,o.count|0),currentPull.length,!!o.terror);d.append(el);d.classList.add('hwp-on');
  sc={el,phase:'shake',seen:[],timers:[],leaving:false,skipped:false,started:performance.now()};setPhase('shake');
  el.querySelector('.hwp-skip').addEventListener('click',e=>{e.preventDefault();skip();});
  el.querySelector('.hwp-pk').addEventListener('click',()=>{ if(sc&&sc.phase==='shake'){sc.timers.forEach(clearTimeout);sc.timers=[];run(0);}});
  run(T.pop);requestAnimationFrame(()=>{if(sc?.el===el)el.querySelector('.hwp-skip')?.focus({preventScroll:true});});return true;}
 
 function run(popAt){const base=popAt;later(()=>{setPhase('pop');sfxPop();},base);later(()=>setPhase('spirits'),base+(T.spirits-T.pop));later(()=>setPhase('out'),base+(T.out-T.pop));later(toCards,base+(T.cards-T.pop));}
 function sfxPop(){try{if(typeof uiSound==='function')uiSound('reward');}catch{}}
 function skip(){if(!sc)return;sc.skipped=true;toCards();}
 
 function toCards(){if(!sc||sc.leaving)return;const d=$d();if(!d?.open){stop();return;}
  const pk=sc.el.querySelector('.hwp-pk'),r=pk?pk.getBoundingClientRect():null;
  if(!d.classList.contains('staged')||d.classList.contains('tearing')){leave();return;}
  document.getElementById('packStage')?.classList.add('hidden');d.classList.remove('staged','tearing');
  arriving=true;try{if(typeof beginPackReview==='function')beginPackReview();}finally{arriving=false;}
  leave();
  const card=d.querySelector('#packCards .reveal-card');
  if(card&&r?.width&&card.animate){card.style.animation='none';card.style.transition='none';const to=card.getBoundingClientRect(),dx=r.left+r.width/2-to.left-to.width/2,dy=r.top+r.height*.62-to.top-to.height/2,s=Math.max(.18,Math.min(.5,r.width/to.width*.32));
   if(typeof packFlow!=='undefined')packFlow.busy=true;const an=card.animate([{transform:`translate(${dx}px,${dy}px) scale(${s}) rotate(6deg)`,opacity:0},{offset:.22,opacity:1},{transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1}],{duration:680,easing:'cubic-bezier(.16,.8,.2,1)',fill:'both'});
   if(typeof packFlow!=='undefined')packFlow.animation=an;
   an.finished.then(()=>{if(typeof packFlow!=='undefined'&&packFlow.animation===an){packFlow.animation=null;packFlow.busy=false;}an.cancel();card.style.removeProperty('animation');card.style.removeProperty('transition');card.classList.add('pack-arrived');}).catch(()=>{});}}
 function leave(){if(!sc||sc.leaving)return;sc.leaving=true;sc.timers.forEach(clearTimeout);sc.timers=[];const el=sc.el,d=$d();el.classList.add('is-leaving');el.setAttribute('aria-hidden','true');el.inert=true;d?.classList.add('hwp-leaving');
  last={seen:sc.seen.slice(),skipped:sc.skipped,ms:Math.round(performance.now()-sc.started)};setTimeout(()=>{if(sc?.el===el)stop();},460);}
 let last=null;
 
 function onKey(e){if(!sc||sc.leaving||!$d()?.open||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;
  if(k==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(e.type==='keydown')skip();return;}
  if(k==='Enter'||k===' '||k==='Spacebar'){e.stopImmediatePropagation();if(e.target?.closest?.('.hwp-skip'))return;e.preventDefault();if(e.type==='keydown'&&!e.repeat)skip();}}
 addEventListener('keydown',onKey,true);addEventListener('keyup',onKey,true);
 document.addEventListener('DOMContentLoaded',bindDialog);if(document.readyState!=='loading')bindDialog();
 function bindDialog(){const d=$d();if(!d||d.dataset.hwpBound)return;d.dataset.hwpBound='1';
  d.addEventListener('cancel',e=>{if(sc&&!sc.leaving){e.preventDefault();skip();}});
  d.addEventListener('close',()=>{if(!d.open)stop();});}
 window.hw3PumpkinScene={start,skip,stop,active:()=>!!sc&&!sc.leaving,state:()=>sc?{phase:sc.phase,seen:sc.seen.slice(),leaving:sc.leaving}:{phase:'none',last}};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween-pumpkin-v3.js");}
/* halloween26.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof HW26==='undefined')return;
 let hwBusy=false,hwLastCount=1,hwStarting=false;
 const N=v=>(Number(v)||0).toLocaleString('fr-FR');
 
 const C=v=>{const n=Math.max(0,Math.floor(Number(v)||0)),f=(x)=>(Math.floor(x*10)/10).toLocaleString('fr-FR',{maximumFractionDigits:1});return n<1000?String(n):n<1000000?f(n/1000)+'K':f(n/1000000)+'M';};
 const live=()=>typeof cloudIsLive==='function'&&cloudIsLive();
 
 let svgN=0;const pumpkinSVG=(tier)=>{const u='hp'+(++svgN),night=tier==='night'||tier==='cursed';
  return `<svg class="hw-pumpkin-svg${night?' is-night':''}" viewBox="0 0 220 200" aria-hidden="true"><defs><radialGradient id="${u}g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff2b0" stop-opacity=".9"/><stop offset=".45" stop-color="#ffb43a" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a00" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="110" cy="196" rx="80" ry="6" fill="#000" opacity=".45"/>
  <image href="assets/hw26-pumpkin.webp" x="0" y="4" width="220" height="193" preserveAspectRatio="xMidYMid meet"/>
  <ellipse class="hw-pumpkin-glow" cx="110" cy="140" rx="62" ry="38" fill="url(#${u}g)" style="mix-blend-mode:screen"/>
  <g class="hw-cracks" stroke="#4a1802" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M110 92l-6 16 9 10-7 14"/><path d="M42 130l14 4 6 14 12 2"/><path d="M180 122l-12 10 4 14-10 8"/><path d="M80 186l8-12 12 4 6-12"/><path d="M150 184l-6-14 10-8"/></g></svg>`;};
 
 const CANDY='<img class="hw-candy-ico" src="assets/hw26-candy.png" alt="" aria-hidden="true" draggable="false">';
 const candy='<span class="hw-candy" aria-hidden="true">'+CANDY+'</span>';
 const CHAPTERS=HW26.chapters.map(([title],i)=>({i,n:i+1,title,levels:HW26.levels.filter(l=>l.lv===i+1)}));
 let selLevel=null;
 const ongoing=()=>state.story?.battle?.mode==='hw26'&&!state.story.battle.result;
 function nextLevel(){const h=hw26State();return HW26.levels.find(l=>!h.cleared.includes(l.id))||HW26.levels.at(-1);}
 const chapterOf=l=>CHAPTERS[l.lv-1];
 function foesFor(level){const team=typeof storyAvailableTeam==='function'?storyAvailableTeam():[];const plan=team.length?hw26EnemyPlan(level,team):null;
  if(plan)return plan.map(u=>({card:cardById(u.cardId),hp:u.maxHp,atk:u.attack}));
  return hw26Foes(level).map(card=>({card,hp:null,atk:null}));}
 const gainOf=(l,done)=>done?hw26ReplayCandies(l):l.candies;
 function eventArt(){const s=state.halloween?.settings||{};return s.background||s.image||'';}
 const heroCard=(name,pref)=>{const list=cards.filter(c=>String(c.name).trim().toLowerCase()===name);return list.find(pref||(()=>true))||list[0]||null;};
 const COVER='assets/hw26-cover.webp',COMBAT_BG='assets/hw26-combat.webp';
 function bannerHTML(){const h=hw26State(),done=h.cleared.length,total=HW26.levels.length,nl=nextLevel(),col=r=>(typeof rarityColors!=='undefined'&&rarityColors[r])||'#ff8a2a';
  const cast=[heroCard('ryuk',c=>c.rarity==='Transcendant'),heroCard('alucard',c=>c.rarity==='Secret'),heroCard('hidan',c=>c.halloweenOnly===true)].filter(Boolean);
  return `<section class="latest-story secret-story hw26-story" aria-labelledby="hw26Title"><div class="story-japanese" aria-hidden="true"><span>南瓜</span><span>夜</span><span>魔</span></div><div class="latest-story-background hw26-story-bg" aria-hidden="true" style="background-image:url('${COVER}')"></div>
  <div class="latest-story-copy"><span class="ls-kicker"><b aria-hidden="true">夜</b>ÉVÉNEMENT HALLOWEEN · LA NUIT DES CITROUILLES</span><h2 id="hw26Title">Oseras-tu traverser<br><em>la nuit</em><span>?</span></h2>
  <p><b>Sous la lune écarlate, Alucard t’attend.</b> Ta première victoire contre le Comte de minuit rapporte ${N(HW26.levels[0].candies)} bonbons (${N(HW26.levels[1]?.candies||0)} en Cauchemar), puis ${N(gainOf(HW26.levels[0],true))} (${N(HW26.levels[1]?gainOf(HW26.levels[1],true):0)} en Cauchemar) à chaque victoire en rejouant : ouvre ensuite des citrouilles remplies de cartes.</p>
  <div><button type="button" class="story-primary" data-hw26-play="${nl.id}">${ongoing()?'Reprendre le combat':'Affronter Alucard'} <span>↗</span></button><button type="button" class="story-secondary" data-hw26-shop>🎃 Ouvrir une citrouille</button></div>
  <ul class="ls-chips" aria-label="À savoir"><li><b>${N(h.wins)}</b> victoire${h.wins>1?'s':''}</li><li class="is-candy"><b>${CANDY}${C(h.candies)}</b> bonbons</li>${(()=>{const nx=HW26.milestones.find((m,i)=>!h.claimed.includes(i));return nx?`<li><b>${Math.min(h.wins,nx.need)}/${nx.need}</b> prochain palier</li>`:'<li><b>+'+N(gainOf(HW26.levels[0],h.cleared.includes(HW26.levels[0].id)))+'</b> bonbons par victoire</li>';})()}</ul></div>
  <div class="ls-art" aria-hidden="true"><i class="ls-ring r1"></i><i class="ls-ring r2"></i><i class="ls-glow"></i><span class="ls-kanji">南瓜</span></div>
  <div class="latest-story-fan" aria-label="Ryuk, Alucard et Hidan">${cast.map((c,i)=>`<button type="button" class="story-card story-card-${i} story-spotlight-card" data-card="${c.id}" style="--r:${col(c.rarity)};border-color:${i===1?'#ff8a2a':col(c.rarity)}" aria-label="Voir la carte ${escapeHTML(c.name)}"><img src="${escapeHTML(c.image)}" alt="" loading="lazy" draggable="false"><span>${escapeHTML(c.name)}</span></button>`).join('')}</div><span class="story-new-label">RYUK · ALUCARD · HIDAN — LES MAÎTRES DE LA NUIT</span></section>`;}
 function chaptersHTML(cur){const h=hw26State();return `<div class="mission-world-carousel"><nav class="mission-world-tabs hw26-chapters" aria-label="Niveaux de la nuit">${CHAPTERS.map(ch=>{const done=ch.levels.filter(l=>h.cleared.includes(l.id)).length,open=hw26Unlocked(ch.levels[0].id),img=COVER;
  return `<button type="button" data-hw26-ch="${ch.i}" class="${done===3?'world-completed':'world-incomplete'} ${open?'':'is-locked'}" aria-pressed="${ch.i===cur.i}">${done===3?'<b class="mission-world-complete" aria-label="Niveau terminé">✓</b>':''}<img src="${img}" alt="" loading="lazy" style="object-position:${['50% 40%','20% 55%','85% 30%'][ch.i]||'center'}"><span><small>NIVEAU ${ch.n}${open?'':' · 🔒'}</small><strong>${escapeHTML(ch.title)}</strong><em>${done}/3 actes terminés</em></span><i style="width:${done/3*100}%"></i></button>`;}).join('')}</nav></div>`;}
 function stageHTML(level){const h=hw26State(),open=hw26Unlocked(level.id),done=h.cleared.includes(level.id),foes=foesFor(level),team=typeof storyAvailableTeam==='function'?storyAvailableTeam():[],boss=level.boss,known=foes.length&&foes[0].hp!=null;
  return `<section class="mission-stage hw26-stage"><img class="mission-stage-art hw26-cover" src="${COVER}" alt=""><div class="mission-stage-copy"><span class="eyebrow">ÉVÉNEMENT HALLOWEEN · BOSS</span><h2>${escapeHTML(level.title)}</h2><span class="mission-normal">${h.wins?'✓ '+N(h.wins)+' victoire'+(h.wins>1?'s':'')+' contre le Comte':'Le combat t’attend'}</span>
  <h3>◈ Le Comte de minuit</h3><div class="mission-enemies">${foes.map((f,i)=>`<figure style="--enemy-rim:#ff8a2a"><div class="mission-enemy-art"><img src="${escapeHTML(f.card?.image||'')}" alt=""><span>${boss?'Boss':'Créature'}</span><b>0${i+1}</b></div><figcaption>${escapeHTML(f.card?.name||'?')}</figcaption><div class="mission-enemy-values"><span>♥ <b>${f.hp??'?'}</b></span><span>⚔ <b>${f.atk??'?'}</b></span></div></figure>`).join('')}</div>
  <h3>⚔ Informations du combat</h3><div class="encounter-summary"><div><span>♥</span><p><small>VITALITÉ ENNEMIE</small><strong>${known?N(foes.reduce((n,f)=>n+f.hp,0)):'?'} <em>PV</em></strong></p></div><div><span>⚔</span><p><small>ATTAQUE MAXIMALE</small><strong>${known?N(Math.max(...foes.map(f=>f.atk))):'?'} <em>ATQ</em></strong></p></div><div><span>♟</span><p><small>TA SQUAD</small><strong>${team.length}<em> / 3 cartes</em></strong></p></div></div>
  <section class="mission-rewards hw26-rewards ${done?'is-claimed':''}"><div class="mission-reward-heading"><span>✦ RÉCOMPENSE EN BONBONS</span><small>À CHAQUE VICTOIRE</small></div><div class="mission-reward-body"><span class="mission-coin hw26-coin" aria-hidden="true">${CANDY}</span><div><b>${N(gainOf(level,done))} <small>BONBONS</small></b><p>Première victoire : ${N(level.candies)} bonbons. Ensuite, chaque victoire en rejouant : ${N(Math.max(1,Math.round(level.candies*HW26.replayShare)))} bonbons.</p></div><span class="mission-reward-badge">Rejouable</span></div></section></div></section>
  <div class="mission-entry-buttons hw26-entry">${(()=>{const on=typeof combatAutoNext!=='undefined'&&combatAutoNext==='replay';return `<button type="button" class="hw26-auto ${on?'is-on':''}" data-combat-auto="replay" aria-pressed="${on}" title="Alucard se relance tout seul après chaque combat">⟳ Replay auto <em>${on?'ON':'OFF'}</em></button>`;})()}<button type="button" data-hw26-play="${level.id}" ${open&&team.length&&foes.length?'':'disabled'}>${ongoing()?'Reprendre le combat':!team.length?'Compose ta Squad':done?'Affronter Alucard à nouveau':'Affronter Alucard'} →</button></div>`;}
 function milestonesHTML(){const h=hw26State(),done=h.wins,code=r=>typeof rarityLabel==='function'?rarityLabel(r):r;
  return `<section class="hw26-miles"><header><span>✦ PALIERS DE VICTOIRES</span><b>${N(done)}<small> victoire${done>1?'s':''}</small></b></header><ol>${HW26.milestones.map((m,i)=>{const claimed=h.claimed.includes(i),ready=!claimed&&done>=m.need,pct=Math.min(100,Math.round(done/m.need*100));
   const gifts=[m.candies?`<span class="is-candy">${CANDY}${C(m.candies)}</span>`:'',m.ki?`<span><b class="ki-text">KI</b>${N(m.ki)}</span>`:'',m.boosters?`<span>🎁 ${m.boosters} booster${m.boosters>1?'s':''}</span>`:'',m.card?`<span class="is-card">🃏 1 carte ${escapeHTML(code(m.card))} Halloween</span>`:''].join('');
   return `<li class="${claimed?'is-claimed':ready?'is-ready':'is-locked'}"><div class="hw26-mile-top"><span class="hw26-mile-n">${m.need}</span><div><strong>${escapeHTML(m.title)}</strong><small>${claimed?'✓ Récompense récupérée':ready?'Récompense prête !':Math.min(done,m.need)+' / '+m.need+' victoire'+(m.need>1?'s':'')}</small></div></div><i class="hw26-mile-bar"><em style="width:${claimed?100:pct}%"></em></i><div class="hw26-mile-gifts">${gifts}</div>${ready?`<button type="button" class="hw26-mile-claim" data-hw26-claim="${i}">Récupérer la récompense</button>`:''}</li>`;}).join('')}</ol></section>`;}
 function asideHTML(level){const h=hw26State(),done=h.cleared.length,team=typeof storyAvailableTeam==='function'?storyAvailableTeam():[],target=HW26.pumpkins.pumpkin,ready=Math.floor(h.candies/target.cost);
  return `<aside class="mission-aside hw-combat-aside hw26-aside">${milestonesHTML()}
  <section class="hw-squad-panel"><header><div><small>TES GARDIENS</small><h3>La Squad de minuit</h3></div><b>${team.length}<small>/3</small></b></header>${team.map((c,i)=>{const u=storyUnit(c);return `<article><div class="hw-squad-portrait" style="--r:${c.color}"><img src="${escapeHTML(c.image)}" alt=""><b>0${i+1}</b></div><div><strong>${escapeHTML(c.name)}</strong><small style="color:${c.color}">${escapeHTML(c.rarity)}</small><span>♥ ${u.maxHp}<i>⚔ ${u.attack}</i></span></div></article>`;}).join('')||'<p>Compose ta Squad pour affronter la nuit.</p>'}<footer><button type="button" class="hw26-squad-edit" data-story-squad-hw>Modifier ma Squad</button></footer></section>
</aside>`;}
 function shopHTML(){const h=hw26State(),p=HW26.pumpkins.pumpkin,can=h.candies>=p.cost,can5=h.candies>=p.cost*5,code=r=>{const c=typeof rarityLabel==='function'?rarityLabel(r):r;return c==='Transcendant'?'TRS':c;},col=r=>(typeof rarityColors!=='undefined'&&rarityColors[r])||'#aaa';
  const pct=w=>(w>=1?Math.round(w*100)/100:w>=.01?Math.round(w*1000)/1000:w).toLocaleString('fr-FR',{maximumFractionDigits:5})+' %';
  const rows=Object.entries(p.weights).map(([r,w])=>({r,w,list:hw26PumpkinPool(p,r),hw:p.halloweenOnly.includes(r)})),max=Math.max(...rows.map(x=>x.w));
  const row=({r,w,list})=>`<li class="${list.length?'':'is-empty'}" style="--r:${col(r)};--w:${Math.max(2,Math.sqrt(w/max)*100)}%"><span class="hw26-code">${escapeHTML(code(r))}</span><i class="hw26-odd-bar"><b></b></i><span class="hw26-odd-pct">${pct(w)}</span><small>${list.length?N(list.length)+' carte'+(list.length>1?'s':''):'bientôt'}</small></li>`;
  const rank=['Commun','Rare','Épique','Légendaire','Mythique','Secret','Transcendant'],themed=cards.filter(c=>hw26IsExclusive(c)&&!c.retired&&!c.adminArchived&&!c.enemyOnly).sort((a,b)=>rank.indexOf(b.rarity)-rank.indexOf(a.rarity)||a.id-b.id);
  return `<section class="hw26-shop" id="hw26Shop"><header class="hw26-shop-head"><div><span class="eyebrow">LE CHAUDRON · カボチャ</span><h2>La Citrouille d’Halloween</h2><p>5 cartes par citrouille, ajoutées directement à ta collection.</p></div><div class="hw26-shop-purse"><span>${CANDY}</span><b>${C(h.candies)}</b><small>bonbons disponibles</small></div></header>
  <div class="hw26-shop-grid"><article class="hw26-big-pk ${can?'is-ready':''}"><span class="hw26-big-pk-tag">5 CARTES · ${CANDY} ${N(p.cost)}</span><div class="hw26-big-pk-art"><span class="hw26-pk-glow" aria-hidden="true"></span>${pumpkinSVG('pumpkin')}</div><h3>${escapeHTML(p.name)}</h3>
  <div class="hw26-big-pk-actions"><button type="button" class="hw26-pk-open" data-hw26-open="pumpkin" data-hw26-count="1" ${can?'':'disabled'}><span>Ouvrir</span><b>${CANDY} ${N(p.cost)}</b></button><button type="button" class="hw26-pk-open is-x5" data-hw26-open="pumpkin" data-hw26-count="5" ${can5?'':'disabled'}><span>Ouvrir ×5</span><b>${CANDY} ${N(p.cost*5)}</b></button><button type="button" class="hw26-pk-open is-x5 is-x10" data-hw26-open="pumpkin" data-hw26-count="10" ${h.candies>=p.cost*10?'':'disabled'}><span>Ouvrir ×10</span><b>${CANDY} ${N(p.cost*10)}</b></button><button type="button" class="hw26-pk-open is-x5 is-x10 is-x25" data-hw26-open="pumpkin" data-hw26-count="25" ${h.candies>=p.cost*25?'':'disabled'}><span>Ouvrir ×25</span><b>${CANDY} ${N(p.cost*25)}</b></button></div>
  <p class="hw26-pk-need">${can?`Tu peux en ouvrir <b>${N(Math.floor(h.candies/p.cost))}</b> · ${N(h.opened.pumpkin)} déjà ouverte${h.opened.pumpkin>1?'s':''}`:`Encore <b>${N(p.cost-h.candies)}</b> bonbons · ≈ ${Math.ceil((p.cost-h.candies)/gainOf(HW26.levels[0],h.cleared.includes(HW26.levels[0].id)))} victoire${Math.ceil((p.cost-h.candies)/gainOf(HW26.levels[0],h.cleared.includes(HW26.levels[0].id)))>1?'s':''} contre Alucard`}</p></article>
  <div class="hw26-odds-box"><header><span class="eyebrow">CHANCES PAR CARTE</span><small>Chaque carte est tirée séparément</small></header>
  <div class="hw26-odds-group"><h4>Tout le catalogue</h4><ul class="hw26-odds">${rows.filter(x=>!x.hw).map(row).join('')}</ul></div>
  <div class="hw26-odds-group is-hw"><h4>🎃 Exclusivités Halloween</h4><ul class="hw26-odds">${rows.filter(x=>x.hw).map(row).join('')}</ul></div></div></div></section>`;}
 
 function extraHTML(){const h=hw26State(),p=HW26.pumpkins.pumpkin,code=r=>{const c=typeof rarityLabel==='function'?rarityLabel(r):r;return c==='Transcendant'?'TRS':c;},col=r=>(typeof rarityColors!=='undefined'&&rarityColors[r])||'#aaa';
  const replay=typeof combatAutoNext!=='undefined'&&combatAutoNext==='replay',next=HW26.milestones.find((m,i)=>!h.claimed.includes(i)),order=['Commun','Rare','Épique','Légendaire','Mythique','Secret','Transcendant'];
  const last=(h.last?.cards||[]).map(g=>cardById(g.id)?{c:cardById(g.id),fresh:g.fresh}:null).filter(Boolean).sort((a,b)=>order.indexOf(b.c.rarity)-order.indexOf(a.c.rarity)).slice(0,5);
  return `<div class="hw26-extra">
  <section class="hw26-box hw26-quick"><header><span>⚡ RACCOURCIS</span></header>
   <button type="button" class="hw26-toggle ${replay?'is-on':''}" data-combat-auto="replay" aria-pressed="${replay}"><span><b>⟳ Replay auto</b><small>Alucard se relance tout seul après chaque combat</small></span><em>${replay?'ON':'OFF'}</em></button>
   <div class="hw26-quick-row"><button type="button" class="hw26-mini" data-hw26-open="pumpkin" data-hw26-count="1" ${h.candies>=p.cost?'':'disabled'}>Ouvrir ×1</button><button type="button" class="hw26-mini" data-hw26-open="pumpkin" data-hw26-count="5" ${h.candies>=p.cost*5?'':'disabled'}>Ouvrir ×5</button><button type="button" class="hw26-mini" data-hw26-open="pumpkin" data-hw26-count="10" ${h.candies>=p.cost*10?'':'disabled'}>Ouvrir ×10</button><button type="button" class="hw26-mini" data-hw26-open="pumpkin" data-hw26-count="25" ${h.candies>=p.cost*25?'':'disabled'}>Ouvrir ×25</button><button type="button" class="hw26-mini" data-story-squad-hw>Ma Squad</button></div></section>
  <section class="hw26-box hw26-lastpull"><header><span>🃏 TA DERNIÈRE CITROUILLE</span>${last.length?`<small>${last.length} cartes</small>`:''}</header>
   ${last.length?`<div class="hw26-last-cards">${last.map(x=>`<button type="button" data-card="${x.c.id}" style="--r:${col(x.c.rarity)}" title="${escapeHTML(x.c.name)}"><img src="${escapeHTML(x.c.image)}" alt="${escapeHTML(x.c.name)}" loading="lazy"><span>${escapeHTML(code(x.c.rarity))}</span>${x.fresh?'<i>NEW</i>':''}</button>`).join('')}</div>`:'<p class="hw26-empty">Ouvre ta première citrouille : tes cartes apparaîtront ici.</p>'}</section>
  <section class="hw26-box hw26-numbers"><header><span>📊 TA NUIT EN CHIFFRES</span></header><div class="hw26-num-grid">
   <div><b>${N(h.wins)}</b><small>victoires</small></div><div><b>${C(h.earned)}</b><small>bonbons gagnés</small></div><div><b>${N(h.opened.pumpkin)}</b><small>citrouilles</small></div><div><b>${next?Math.min(h.wins,next.need)+'<em>/'+next.need+'</em>':'✓'}</b><small>${next?'prochain palier':'paliers finis'}</small></div></div></section></div>`;}
 
 let hwMode=(()=>{try{return sessionStorage.getItem('yuro-hw26-mode')==='night'?'night':'normal';}catch{return 'normal';}})();
 const nightLevel=()=>HW26.levels.find(l=>l.nightmare)||null;
 function modeLevel(){const n=nightLevel();return hwMode==='night'&&n&&hw26Unlocked(n.id)?n:HW26.levels[0];}
 const WING='M50 13C52 10 53.5 7 53.5 3.5L56 9.5C57.6 9.6 58.8 10.6 59.6 12.2C67 5.5 81 2.5 99 5.5C93 8.8 90.6 13 90.8 18.6C86.6 15.4 81.2 15.6 78 19.8C74.8 16.6 69.6 16.8 66.8 21.8C63.6 18.8 59.8 19.6 57.8 24C56 27.6 53.4 31 50 34Z';
 const BAT=`<svg viewBox="0 0 100 40" aria-hidden="true"><g class="w r"><path d="${WING}"/></g><g class="w l"><path d="${WING}" transform="matrix(-1 0 0 1 100 0)"/></g><ellipse cx="50" cy="20" rx="3.6" ry="9"/><path d="M47.4 12.5 46.8 8.2 49 11.2ZM52.6 12.5 53.2 8.2 51 11.2Z"/></svg>`;
 const MOON=`<svg class="hwm-moon-svg" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="hwmMg" cx="38%" cy="34%" r="72%"><stop offset="0" stop-color="#ffe3cf"/><stop offset=".28" stop-color="#ff9a6a"/><stop offset=".62" stop-color="#d0322f"/><stop offset="1" stop-color="#5e0a14"/></radialGradient>
  <filter id="hwmMt" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="11"/><feColorMatrix values="0 0 0 0 .28  0 0 0 0 .03  0 0 0 0 .05  0 0 0 1.4 -.55"/></filter>
  <filter id="hwmMf" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".22" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .85  0 0 0 0 .75  0 0 0 .5 -.18"/></filter>
  <radialGradient id="hwmMs" cx="32%" cy="30%" r="80%"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0004" stop-opacity=".7"/></radialGradient>
  <filter id="hwmMm" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="23"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .02  0 0 0 0 .06  0 0 0 3.2 -1.3"/><feGaussianBlur stdDeviation="1.2"/></filter><clipPath id="hwmMk"><circle cx="100" cy="100" r="96"/></clipPath></defs>
  <circle cx="100" cy="100" r="96" fill="url(#hwmMg)"/><g clip-path="url(#hwmMk)"><rect width="200" height="200" filter="url(#hwmMt)"/><rect width="200" height="200" filter="url(#hwmMf)" opacity=".35"/>
  <rect width="200" height="200" filter="url(#hwmMm)" opacity=".75"/></g>
  <circle cx="100" cy="100" r="96" fill="url(#hwmMs)"/><circle cx="100" cy="100" r="95.5" fill="none" stroke="#ffd0b8" stroke-opacity=".25" stroke-width="1"/></svg>`;
 const candle=(i,x,h,d)=>`<span class="hwm-candle" style="--x:${x}%;--h:${h}px;--d:${d}s"><i></i></span>`;
 function sceneHTML(){const h=hw26State(),normal=HW26.levels[0],night=nightLevel(),nightOpen=!!night&&hw26Unlocked(night.id),level=modeLevel(),isNight=!!level.nightmare;
  const foes=foesFor(level),f=foes[0],team=typeof storyAvailableTeam==='function'?storyAvailableTeam():[],known=f&&f.hp!=null,replay=typeof combatAutoNext!=='undefined'&&combatAutoNext==='replay';
  const p=HW26.pumpkins.pumpkin,ready=h.candies>=p.cost,col=r=>(typeof rarityColors!=='undefined'&&rarityColors[r])||'#ff8a2a';
  const miles=HW26.milestones.map((m,i)=>{const claimed=h.claimed.includes(i),ok=!claimed&&h.wins>=m.need,pct=Math.min(100,Math.round(h.wins/m.need*100));
   return `<li class="${claimed?'is-claimed':ok?'is-ready':''}"><span class="hwm-mile-n">${m.need}</span><div><i class="hwm-bar"><em style="width:${claimed?100:pct}%"></em></i><small>${claimed?'✓ Récupéré':ok?'Prêt !':Math.min(h.wins,m.need)+' / '+m.need+' victoire'+(m.need>1?'s':'')}</small></div>${ok?`<button type="button" data-hw26-claim="${i}">${CANDY}+${C(m.candies)}</button>`:`<b>${CANDY}${C(m.candies)}</b>`}</li>`;}).join('');
  const fightLabel=ongoing()?'Reprendre le combat':!team.length?'Compose ta Squad':isNight?'Affronter le Cauchemar':'Affronter Alucard';
  return `<section class="hwm ${isNight?'is-night':''}" aria-labelledby="hwmTitle">
  <div class="hwm-sky" aria-hidden="true"><div class="hwm-bg" style="background-image:url('${COVER}')"></div><i class="hwm-fog f1"></i><i class="hwm-fog f2"></i></div>
  <div class="hwm-hero"><div class="hwm-moon" aria-hidden="true"><i class="hwm-halo"></i>${MOON}<i class="hwm-cloud c1"></i><i class="hwm-cloud c2"></i></div>
   <span class="hwm-bats" aria-hidden="true">${[[0,18,1,14],[1,30,.7,19],[2,10,.55,23],[3,42,.85,17],[4,24,.45,27]].map(([i,y,z,d])=>`<i style="--y:${y}%;--z:${z};--d:${d}s;--o:${-i*4.3}s"><b class="hwm-bat-bob">${BAT}</b></i>`).join('')}</span>
   ${f?.card?`<div class="hwm-card-wrap"><button type="button" class="card-open collectible-card portrait-card anime-card-frame shiny-v hwm-card" data-tilt data-card="${f.card.id}" aria-label="Voir la carte ${escapeHTML(f.card.name)}">${typeof cardFrontHTML==='function'?cardFrontHTML(f.card):`<img src="${escapeHTML(f.card.image)}" alt="">`}</button><p class="hwm-plate">${isNight?'Cauchemar : le Roi sans vie':'Alucard, le Comte de minuit'}</p></div>`:''}</div>
  <div class="hwm-copy">
   <p class="hwm-meta">Événement d’Halloween</p>
   <h2 id="hwmTitle">La Nuit des<br>Citrouilles</h2>
   <p>Sous la lune écarlate, Alucard t’attend. Chaque victoire rapporte des bonbons : ouvre-les en citrouilles remplies de cartes.</p>
   <div class="hwm-modes" role="group" aria-label="Difficulté">
    <button type="button" data-hw26-mode="normal" aria-pressed="${!isNight}"><b>Normal</b><small>${CANDY}${N(gainOf(normal,hw26State().cleared.includes(normal.id)))} par victoire</small></button>
    <button type="button" data-hw26-mode="night" class="is-night" aria-pressed="${isNight}" ${nightOpen?'':'disabled'} title="${nightOpen?'PV × 3, bonbons × 3':'Bats Alucard une fois en Normal pour débloquer'}"><b>${nightOpen?'':'<svg class="hwm-lock" viewBox="0 0 12 14" aria-hidden="true"><path d="M2.5 6V4.2a3.5 3.5 0 0 1 7 0V6H11v8H1V6zm1.8 0h3.4V4.2a1.7 1.7 0 0 0-3.4 0z"/></svg>'}Cauchemar</b><small>${nightOpen?`PV ×3 · ${CANDY}${N(night?gainOf(night,hw26State().cleared.includes(night.id)):0)}`:'1 victoire en Normal'}</small></button>
   </div>
   <dl class="hwm-foe" aria-label="Fiche du boss"><div><dt>PV</dt><dd>${known?N(f.hp):'?'}</dd></div><div><dt>Attaque</dt><dd>${known?N(f.atk):'?'}</dd></div><div class="is-candy"><dt>Par victoire</dt><dd>${CANDY}${N(gainOf(level,hw26State().cleared.includes(level.id)))}</dd></div></dl>
   <div class="hwm-cta"><button type="button" class="hwm-fight" data-hw26-play="${level.id}" ${hw26Unlocked(level.id)&&team.length&&foes.length?'':'disabled'}>${fightLabel}</button>
    <button type="button" class="hwm-auto hw26-auto ${replay?'is-on':''}" data-combat-auto="replay" aria-pressed="${replay}" title="Alucard se relance tout seul après chaque combat"><i class="hwm-switch" aria-hidden="true"></i>Replay auto</button></div>
   <div class="hwm-squad"><span>Ta Squad</span>${team.map(c=>`<img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.name)}" title="${escapeHTML(c.name)}" style="--r:${col(c.rarity)}">`).join('')||'<em>aucune carte</em>'}<button type="button" data-story-squad-hw>Modifier</button></div>
  </div>
  </section>`;}
 function checkoutHTML(){const h=hw26State(),p=HW26.pumpkins.pumpkin,can=Math.floor(h.candies/p.cost),n=hwQty,cost=p.cost*n,ok=h.candies>=cost;
   
  return `<div class="boutique-quantity-line"><div class="batch-presets boutique-quantity" role="group" aria-label="Nombre de citrouilles">${[1,5,10,25].map(v=>`<button type="button" data-hw26-qty="${v}" aria-pressed="${v===n}">×${v}</button>`).join('')}</div><div class="boutique-stepper"><button type="button" data-hw26-step="-1" ${n===1?'disabled':''} aria-label="Retirer une citrouille">−</button><output aria-live="polite">${n}</output><button type="button" data-hw26-step="1" ${n===25?'disabled':''} aria-label="Ajouter une citrouille">+</button></div></div><button type="button" class="boutique-open-free hw26-open-main" data-hw26-open="pumpkin" data-hw26-count="${n}" ${ok?'':'disabled'}><strong>Ouvrir${n>1?' ×'+n:''}</strong><span>${N(cost)} bonbons</span></button><p class="boutique-availability hw26-availability" role="status">${ok?(can>1?'Tu peux ouvrir jusqu’à '+N(Math.min(can,25))+' citrouille'+(Math.min(can,25)>1?'s':'')+' d’un coup.':'De quoi ouvrir 1 citrouille.'):'Il te manque '+N(cost-h.candies)+' bonbons'+(can>=1?' : choisis moins de citrouilles.':'. Bats Alucard pour en gagner.')}</p>`;}
 
 function pumpkinPanel(){const h=hw26State(),p=HW26.pumpkins.pumpkin,ready=h.candies>=p.cost,can=Math.floor(h.candies/p.cost),col=r=>(typeof rarityColors!=='undefined'&&rarityColors[r])||'#aaa';
  const total=Object.values(p.weights).reduce((x,y)=>x+y,0),lab=w=>{const v=w/total*100;return (v>=1?Math.round(v*100)/100:v>=.01?Math.round(v*1000)/1000:v).toLocaleString('fr-FR',{maximumFractionDigits:5})+' %';};
  const rates=Object.entries(p.weights).map(([r,w])=>{const n=hw26PumpkinPool(p,r).length;return `<div class="boutique-rate-row" data-rarity="${r}" style="--r:${col(r)}"><span class="boutique-rate-name"><i aria-hidden="true"></i>${r}${p.halloweenOnly.includes(r)?'<em class="hw26-rate-hw" title="Exclusivité Halloween">🎃</em>':''}</span><span class="boutique-rate-bar" aria-hidden="true"><i style="width:${Math.max(n?1:0,Math.sqrt(w/total)*100)}%"></i></span><b>${lab(w)}</b>${n?'':'<small>Indisponible pour le moment</small>'}</div>`;}).join('');
  const checkout=checkoutHTML();
  return `<section class="pack-boutique booster-hub hw26-boutique" id="hw26Shop" aria-label="Citrouille d’Halloween"><div class="boutique-opening"><header class="boutique-pack-heading"><span aria-hidden="true">南</span><div><h2>Citrouille d’Halloween</h2><p>5 cartes · exclusivités Halloween en UR, LR et TRS</p></div><span class="boutique-edition">HALLOWEEN</span></header>
   <div class="boutique-pack-stage"><span class="boutique-orbit boutique-orbit-one" aria-hidden="true"></span><span class="boutique-orbit boutique-orbit-two" aria-hidden="true"></span><div class="hub-pack-float"><button type="button" class="hw26-stage-pk hw3-pk ${ready?'is-ready':''}" data-hw26-open="pumpkin" data-hw26-count="1" ${ready?'':'disabled'} aria-label="Ouvrir une citrouille pour ${N(p.cost)} bonbons"><span class="hw3-pk-wob">${hw3PumpkinSVG()}</span><b class="hw3-pk-ono" lang="ja" aria-hidden="true">ゴロッ</b></button></div><span class="boutique-pack-shadow" aria-hidden="true"></span></div>
   <p class="boutique-stage-hint">${ready?'Clique sur la citrouille pour en ouvrir une, ou choisis combien en ouvrir d’un coup.':'Bats Alucard pour gagner des bonbons : '+N(p.cost)+' bonbons = 1 citrouille.'}</p>
   <section class="boutique-checkout hw26-checkout" aria-label="Choisis le nombre de citrouilles à ouvrir">${checkout}</section></div>
  <aside class="boutique-pack-info booster-info-studio" aria-labelledby="hw26PkInfo"><header><span class="boutique-pack-icon" aria-hidden="true">🎃</span><div><h3 id="hw26PkInfo">Citrouille d’Halloween</h3><p>Commun à SSR : tout le catalogue · UR, LR, TRS : Halloween uniquement</p></div></header>
   <div class="boutique-info-grid"><div><strong>5</strong><span>cartes par citrouille</span></div><div class="boutique-stat-blue"><strong>🎃</strong><span>UR, LR et TRS exclusives Halloween</span></div><div class="boutique-stat-orange"><strong>${N(p.cost)} <small>🍬</small></strong><span>le prix d’une citrouille</span></div><div class="boutique-stat-gold"><strong>${N(can)}</strong><span>citrouille${can>1?'s':''} à ouvrir</span></div></div>
   <section class="boutique-odds" aria-labelledby="hw26OddsTitle"><div class="boutique-odds-heading"><h4 id="hw26OddsTitle">CHANCE PAR CARTE</h4></div><p class="boutique-odds-caption">Probabilité pour chaque carte tirée.</p><div class="rarity-probabilities boutique-rate-list">${rates}</div><p class="boutique-odds-note">Tirages indépendants · doublons possibles. 🎃 = cartes exclusives à Halloween.</p></section>
   <div class="boutique-wallet hw26-wallet"><span>Ton solde</span><b>${CANDY}${N(h.candies)} bonbons</b></div></aside></section>`;}
 function milesPanel(){const h=hw26State();return `<section class="hwm-panel hwm-miles2"><header><h3>Paliers de victoires</h3><small>${N(h.wins)} victoire${h.wins>1?'s':''} contre Alucard (Normal et Cauchemar)</small></header><ol>${HW26.milestones.map((m,i)=>{const claimed=h.claimed.includes(i),ok=!claimed&&h.wins>=m.need,pct=Math.min(100,Math.round(h.wins/m.need*100));return `<li class="${claimed?'is-claimed':ok?'is-ready':''}"><span class="hwm-mile-n">${m.need}</span><div><strong>${escapeHTML(m.title)}</strong><i class="hwm-bar"><em style="width:${claimed?100:pct}%"></em></i><small>${claimed?'✓ Récupéré':ok?'Récompense prête !':Math.min(h.wins,m.need)+' / '+m.need}</small></div>${ok?`<button type="button" data-hw26-claim="${i}">${CANDY}+${C(m.candies)}</button>`:`<b>${CANDY}${C(m.candies)}</b>`}</li>`;}).join('')}</ol></section>`;}
 function oddsHTML(){const p=HW26.pumpkins.pumpkin,code=r=>{const c=typeof rarityLabel==='function'?rarityLabel(r):r;return c==='Transcendant'?'TRS':c;},col=r=>(typeof rarityColors!=='undefined'&&rarityColors[r])||'#aaa';
  const pct=w=>(w>=1?Math.round(w*100)/100:w>=.01?Math.round(w*1000)/1000:w).toLocaleString('fr-FR',{maximumFractionDigits:5})+' %';
  const rows=Object.entries(p.weights).map(([r,w])=>({r,w,list:hw26PumpkinPool(p,r),hw:p.halloweenOnly.includes(r)})),max=Math.max(...rows.map(x=>x.w));
  const row=({r,w,list})=>`<li class="${list.length?'':'is-empty'}" style="--r:${col(r)};--w:${Math.max(2,Math.sqrt(w/max)*100)}%"><span class="hw26-code">${escapeHTML(code(r))}</span><i class="hw26-odd-bar"><b></b></i><span class="hw26-odd-pct">${pct(w)}</span><small>${list.length?N(list.length)+' carte'+(list.length>1?'s':''):'bientôt'}</small></li>`;
  return `<details class="hwm-odds" id="hw26Odds" ${oddsOpen?'open':''}><summary><span>🎃 Chances de la citrouille</span><small>Chaque carte est tirée séparément</small></summary><div class="hwm-odds-body"><div class="hw26-odds-group"><h4>Tout le catalogue</h4><ul class="hw26-odds">${rows.filter(x=>!x.hw).map(row).join('')}</ul></div><div class="hw26-odds-group is-hw"><h4>🎃 Exclusivités Halloween (UR, LR, TRS)</h4><ul class="hw26-odds">${rows.filter(x=>x.hw).map(row).join('')}</ul></div></div></details>`;}
 let hwQty=1;
 let oddsOpen=false;document.addEventListener('toggle',e=>{if(e.target?.id==='hw26Odds')oddsOpen=e.target.open;},true);
 function pageHTML(){return `<section class="combat-page hw26-page hw26-manor">${sceneHTML()}${pumpkinPanel()}<div class="hwm-lower is-solo">${milesPanel()}</div></section>`;}
 
 let hwSyncing=false;async function syncOnce(){if(hwSyncing||typeof cloudIdentity!=='function'||!cloudIdentity())return;let key;try{key='yuro-hw26-sync-1:'+(typeof cloudIdentity==='function'?cloudIdentity():'');if(localStorage.getItem(key))return;}catch{return;}hwSyncing=true;
  try{const r=await fetch('/api/save',{credentials:'same-origin'});const d=await r.json();const g=d?.save?.game;if(r.ok&&g&&typeof cloudSaveState!=='undefined'&&d.revision===cloudSaveState.revision){if(g.hw26&&typeof g.hw26==='object')state.hw26=g.hw26;else delete state.hw26;hw26State();if(typeof writeLocalSave==='function')writeLocalSave();updateStats();if(view==='hw26')renderHw(true);}try{localStorage.setItem(key,'1');}catch{}}catch{}finally{hwSyncing=false;}}
 function renderHw(keep){setTimeout(syncOnce,0); const rail=keep?document.querySelector('.hw26-chapters'):null,top=keep?window.scrollY:0,left=rail?rail.scrollLeft:0;document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');$('viewRoot').innerHTML=pageHTML();if(keep){const r=document.querySelector('.hw26-chapters');if(r)r.scrollLeft=left;window.scrollTo(window.scrollX,top);}}
 
 window.hw26EndHTML=function(b){const won=b.result==='won',r=b.hw26Reward||{},level=hw26Level(b.level),next=level&&hw26Level(level.id+1),canNext=won&&next&&hw26Unlocked(next.id);
   
  if(typeof combatAutoNext!=='undefined'&&combatAutoNext){ const sb=document.querySelector('.story-battle'),hd=sb?.querySelector(':scope>header'),keep=sb&&!sb.querySelector('.hw-end-compact')?Math.max(0,sb.offsetHeight-(hd?.offsetHeight||0)-18):(window.hwCompactHeight||0);if(keep>120)window.hwCompactHeight=keep;return `<section class="story-end-screen hw-end hw-end-compact ${won?'won':'lost'}" aria-live="polite" style="min-height:${Math.round(window.hwCompactHeight||480)}px"><div class="hw-end-strip"><b id="storyResultTitle">${won?'VICTOIRE':'DÉFAITE'}</b>${won?`<span class="hw-end-strip-gain">${candy} +${N(r.candies)}</span>`:''}<small>Combat suivant…</small>${typeof combatAutoButtons==='function'?combatAutoButtons(b):''}</div></section>`;}
  return `<section class="story-end-screen hw-end ${won?'won':'lost'}" aria-labelledby="storyResultTitle"><div class="story-end-panel hw-end-panel"><button type="button" class="story-result-close" data-hw26-back aria-label="Revenir à l’événement">×</button>
  <div class="hw-end-art" aria-hidden="true">${pumpkinSVG(won?'pumpkin':'night')}</div><span class="hw-kicker">ハロウィン · ${level?.nightmare?'MODE CAUCHEMAR':'LE COMTE DE MINUIT'}</span><h2 id="storyResultTitle" tabindex="-1">${won?'VICTOIRE':'DÉFAITE'}</h2><p class="hw-end-msg">${won?'Alucard est tombé… pour cette nuit.':'Les ombres t’ont repoussé. Renforce ta Squad et retente.'}</p>
  ${won?`<div class="hw-end-gain">${candy}<b>+${N(r.candies)}</b><small>bonbons</small></div>`:''}
  <div class="hw-end-actions">${typeof combatAutoButtons==='function'?combatAutoButtons(b):''}${canNext?`<button type="button" class="hw-btn is-main" data-hw26-play="${next.id}">${next.nightmare?'🩸 Mode Cauchemar ▶':'Niveau suivant ▶'}</button>`:''}<button type="button" class="hw-btn ${canNext?'':'is-main'}" data-hw26-play="${b.level}">↻ Affronter à nouveau</button>${hw26State().candies>=HW26.pumpkins.pumpkin.cost?`<button type="button" class="hw-btn" data-hw26-open="pumpkin" data-hw26-count="1">🎃 Ouvrir une citrouille · ${C(hw26State().candies)}</button>`:''}<button type="button" class="hw-btn" data-hw26-back>↩ Retour à l’événement</button></div></div></section>`;};
 
 function revealHTML(last){const order=['Commun','Rare','Épique','Légendaire','Mythique','Secret','Transcendant'],sorted=[...last.cards].sort((a,b)=>order.indexOf(a.rarity)-order.indexOf(b.rarity)),left=hw26State().candies,p=HW26.pumpkins[last.tier]||HW26.pumpkins.pumpkin,col=r=>(typeof rarityColors!=='undefined'&&rarityColors[r])||'#aaa',code=r=>typeof rarityLabel==='function'?rarityLabel(r):r;
  return `<div class="hw-reveal is-${last.tier}"><div class="hw-reveal-burst" aria-hidden="true">${pumpkinSVG(last.tier)}</div><h2>${escapeHTML(last.title||p.name)}</h2><div class="hw-reveal-cards">${sorted.map((g,i)=>{const c=cardById(g.id);return c?`<figure style="--r:${col(c.rarity)};--i:${i}"><img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.name)}"><figcaption>${escapeHTML(c.name)}</figcaption><span class="hw-rar">${escapeHTML(code(c.rarity))}</span>${g.fresh?'<span class="hw-new">NOUVELLE</span>':''}</figure>`:'';}).join('')}</div>
  <div class="hw-reveal-extra" ${last.ki||last.booster?'':'hidden'}>${last.ki?`<span><b>+${N(last.ki)}</b> ki</span>`:''}${last.booster?`<span><b>+${last.booster}</b> booster${last.booster>1?'s':''}</span>`:''}</div><div class="hw-reveal-actions">${last.title?'':`<button type="button" class="hw-btn is-main" data-hw26-again="${last.tier}" ${left>=p.cost?'':'disabled'}>${(()=>{const n=Math.max(1,Math.min(hwLastCount||1,Math.floor(left/p.cost)));return n>1?'🎃 En ouvrir encore ×'+n+' · '+N(p.cost*n):'🎃 En ouvrir une autre · '+N(p.cost);})()}</button>`}<span class="hw-reveal-left">${CANDY} ${C(left)} bonbons restants</span><button type="button" class="hw-btn" data-hw26-close>Fermer</button></div></div>`;}
 function showReveal(last){let d=document.getElementById('hwRevealDialog');if(!d){d=document.createElement('dialog');d.id='hwRevealDialog';d.className='hw-reveal-dialog';d.setAttribute('aria-label','Contenu de la citrouille');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d)d.close();});}
  d.innerHTML=revealHTML(last);if(!d.open)d.showModal();if(typeof uiSound==='function')try{uiSound('reward');}catch{}}
 
 let packLabel=null,hwOpenToken=0;
 function boosterReveal(last,count=1){const dialog=document.getElementById('packDialog');if(!dialog||typeof preparePackScene!=='function'||typeof showDialog!=='function')return false;
  const order=['Commun','Rare','Épique','Légendaire','Mythique','Secret','Transcendant'],ids=[...last.cards].sort((a,b)=>order.indexOf(a.rarity)-order.indexOf(b.rarity)).map(g=>g.id).filter(id=>cardById(id));if(!ids.length)return false;
  const fresh=ids.map(id=>!!last.cards.find(g=>g.id===id)?.fresh);
  const token=++hwOpenToken;try{if(dialog.open)dialog.close();}catch{}
  packBatchCount=count;packOpeningId='hw26';currentPull=ids;if(typeof rememberTranscendentPull==='function')try{rememberTranscendentPull(ids.map(cardById),{transcendentEditions:state.transcendentEditions||{}});}catch{}if(typeof preloadCardArt==='function')preloadCardArt(ids.map(cardById));
  $('packTitle').textContent=count>1?count+' citrouilles d’Halloween · '+ids.length+' cartes':'Citrouille d’Halloween · 5 cartes';
  $('revealHint').textContent=ids.some(id=>['Mythique','Secret','Transcendant'].includes(cardById(id)?.rarity))?'Les cartes UR et supérieures attendent ton clic.':(ids.length>5?'Tes '+ids.length+' cartes sont révélées et ajoutées à ta collection.':'Tes 5 cartes sont révélées et ajoutées à ta collection.');
  if($('revealAll')){$('revealAll').hidden=true;$('revealAll').disabled=true;}
  if(typeof initializePackReview==='function')initializePackReview(fresh);
  preparePackScene('',false);
  const stage=$('packStage'),pack=$('tearPack');
  stage?.querySelector('.pack-batch-label')&&(stage.querySelector('.pack-batch-label').textContent=count>1?count+' CITROUILLES · '+ids.length+' CARTES':'1 CITROUILLE · 5 CARTES');
  if(pack){pack.classList.add('hw26-pack');pack.setAttribute('aria-label','Ouvrir la citrouille : glisse ou clique');const gesture=pack.querySelector('.tear-gesture');[...pack.childNodes].forEach(n=>{if(n!==gesture)n.remove();});pack.insertAdjacentHTML('afterbegin',`<span class="hw26-pack-art">${pumpkinSVG('pumpkin')}<span class="hw26-pack-glow" aria-hidden="true"></span></span>`);gesture?.querySelector('.tear-gesture-label')&&(gesture.querySelector('.tear-gesture-label').textContent='OUVRE !');}
  stage?.querySelector('.pack-tear-guide')&&(stage.querySelector('.pack-tear-guide').innerHTML='<span>🎃</span> Glisse sur la citrouille ou clique dessus');stage?.querySelector('.pack-tear-caption')&&(stage.querySelector('.pack-tear-caption').textContent='Les deux gestes ouvrent la citrouille · Entrée fonctionne aussi');
  const again=$('openAnotherPack');if(again){if(packLabel===null)packLabel=again.textContent;{const n=hwAgainCount();again.textContent=n>1?'🎃 Ouvrir encore ×'+n:'🎃 Ouvrir une autre citrouille';}}
  dialog.addEventListener('close',function onClose(){if(dialog.open)return;dialog.removeEventListener('close',onClose);if(token!==hwOpenToken)return;if(packOpeningId==='hw26'){packOpeningId='multivers';const a=$('openAnotherPack');if(a&&packLabel!==null)a.textContent=packLabel;if(view==='hw26')renderHw(true);}});
  showDialog('packDialog');$('tearPack')?.focus({preventScroll:true});if(typeof uiSound==='function')try{uiSound('reward');}catch{}
   
  try{window.hw3PumpkinScene?.start({count,terror:dialog.dataset.hwTerror==='1'});}catch(e){window.hw3PumpkinScene?.stop();}
  return true;}
 
 if(typeof activeBooster==='function'){const prevActive=activeBooster;activeBooster=function(){if(typeof packOpeningId!=='undefined'&&packOpeningId==='hw26')return {id:'hw26',name:'Citrouille d’Halloween'};return prevActive.apply(this,arguments);};}
 {const hint=document.getElementById('revealHint');if(hint)new MutationObserver(()=>{if(typeof packOpeningId!=='undefined'&&packOpeningId==='hw26'&&/booster/.test(hint.textContent))hint.textContent=hint.textContent.replace(/(\d+) boosters?/,(m,n)=>n+' citrouille'+(n>1?'s':''));}).observe(hint,{childList:true,characterData:true,subtree:true});}
 
 function pumpkinSfx(){const audio=typeof gameAudio==='function'?gameAudio():null;if(!audio)return;try{const t0=audio.currentTime,out=audio.createGain();out.gain.value=.9;out.connect(audio.destination);
  const noise=(len)=>{const b=audio.createBuffer(1,Math.ceil(audio.sampleRate*len),audio.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=audio.createBufferSource();s.buffer=b;return s;};
  const burst=(at,len,type,freq,q,vol,decay,endFreq)=>{const s=noise(len),f=audio.createBiquadFilter(),g=audio.createGain();f.type=type;f.frequency.setValueAtTime(freq,t0+at);if(endFreq)f.frequency.exponentialRampToValueAtTime(endFreq,t0+at+len);f.Q.value=q;g.gain.setValueAtTime(.0001,t0+at);g.gain.exponentialRampToValueAtTime(vol,t0+at+.006);g.gain.exponentialRampToValueAtTime(.0001,t0+at+decay);s.connect(f).connect(g).connect(out);s.start(t0+at);s.stop(t0+at+len);};
  
  [.05,.17,.26,.33,.39].forEach((at,i)=>burst(at,.05,'highpass',2200+i*300,1,.12+i*.03,.045));
  
  const o=audio.createOscillator(),og=audio.createGain();o.type='sine';o.frequency.setValueAtTime(130,t0+.45);o.frequency.exponentialRampToValueAtTime(38,t0+.85);og.gain.setValueAtTime(.0001,t0+.45);og.gain.exponentialRampToValueAtTime(.8,t0+.46);og.gain.exponentialRampToValueAtTime(.0001,t0+.95);o.connect(og).connect(out);o.start(t0+.45);o.stop(t0+1);
  
  burst(.45,.6,'lowpass',1400,.8,.75,.55,260);burst(.45,.14,'bandpass',1900,1.4,.45,.12);
  
  for(let i=0;i<9;i++){const at=.62+Math.random()*.6;burst(at,.09,'lowpass',500+Math.random()*700,1.2,.08+Math.random()*.1,.08);}
 }catch{}}
 
 function cardsArrive(dlg){if(typeof reducedMotion==='function'&&reducedMotion())return; if(document.getElementById('hwPumpkinScene'))return;const veil=document.createElement('div');veil.className='hw26-veil';dlg.append(veil);veil.animate([{opacity:1},{opacity:0}],{duration:650,easing:'ease-out',fill:'forwards'}).onfinish=()=>veil.remove();
  const target=dlg.querySelector('#packCards')||dlg.querySelector('.pack-review');target?.animate?.([{opacity:0,transform:'scale(.86) translateY(14px)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.3,1)'});}
 function explodePumpkin(){const dialog=document.getElementById('packDialog'),pack=document.getElementById('tearPack');if(!dialog||!pack||!pack.classList.contains('hw26-pack'))return;const art=pack.querySelector('.hw26-pack-art');if(!art||art.dataset.boom)return;art.dataset.boom='1';pumpkinSfx();
  if(typeof reducedMotion==='function'&&reducedMotion()){art.style.opacity='0';return;}
  art.classList.add('is-shaking');
  setTimeout(()=>{const host=dialog,hr=host.getBoundingClientRect(),r=art.getBoundingClientRect(),cx=r.left+r.width/2-hr.left,cy=r.top+r.height*.55-hr.top,layer=document.createElement('div');layer.className='hw26-boom';layer.style.cssText=`left:${cx}px;top:${cy}px`;
   layer.innerHTML='<span class="hw26-boom-flash"></span><span class="hw26-boom-ring"></span><span class="hw26-boom-smoke"></span>';host.append(layer);{const m=layer.getBoundingClientRect(),wantX=r.left+r.width/2,wantY=r.top+r.height*.55;layer.style.left=(cx+wantX-m.left)+'px';layer.style.top=(cy+wantY-m.top)+'px';}art.classList.remove('is-shaking');art.classList.add('is-gone');
   
   const terror=dialog.dataset.hwTerror==='1',bats=terror?26:12;for(let i=0;i<bats;i++){const bat=document.createElement('i');bat.className='hw26-bat'+(terror?' is-terror':'');const ang=-Math.PI/2+(Math.random()-.5)*Math.PI*1.5,dist=r.width*(1.1+Math.random()*1.6),dx=Math.cos(ang)*dist,dy=Math.sin(ang)*dist-r.width*.4,sz=(terror?44:36)+Math.random()*26;bat.style.cssText=`width:${sz}px;height:${sz*.5}px;--flap:${.12+Math.random()*.1}s`;layer.append(bat);
    bat.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:0},{transform:`translate(calc(-50% + ${dx*.3}px),calc(-50% + ${dy*.3}px)) scale(1)`,opacity:1,offset:.15},{transform:`translate(calc(-50% + ${dx*.7}px),calc(-50% + ${dy*.7+Math.sin(i)*30}px)) scale(1.05)`,opacity:1,offset:.6},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.8)`,opacity:0}],{duration:(terror?1600:1300)+Math.random()*600,delay:Math.random()*160,easing:'cubic-bezier(.25,.6,.35,1)',fill:'forwards'});}
   
   const W=r.width,img=art.querySelector('image'),ir=img?img.getBoundingClientRect():r,lr=layer.getBoundingClientRect(),ox=ir.left-lr.left,oy=ir.top-lr.top,IW=ir.width,IH=ir.height,src='assets/hw26-pumpkin.webp';
   const piece=(clip,kf,o)=>{const p=document.createElement('i');p.className='hw26-shard';p.style.cssText=`left:${ox}px;top:${oy}px;width:${IW}px;height:${IH}px;background-image:url(${src});clip-path:${clip}`;layer.append(p);p.animate(kf,{fill:'forwards',...o});};
   piece('polygon(0 0,100% 0,100% 40%,0 40%)',[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${(Math.random()-.5)*W*.4}px,${-W*.9}px) rotate(${Math.random()<.5?-1:1}${200+Math.random()*120}deg)`,opacity:1,offset:.5},{transform:`translate(${(Math.random()-.5)*W*.8}px,${-W*.25}px) rotate(${Math.random()<.5?-1:1}${420}deg) scale(.85)`,opacity:0}],{duration:1500,easing:'cubic-bezier(.2,.7,.4,1)'});
   const cx0=50,cy0=68,N=16,edge=a=>{const dx=Math.cos(a),dy=Math.sin(a);let t=Infinity;if(dx>0)t=Math.min(t,(100-cx0)/dx);if(dx<0)t=Math.min(t,(0-cx0)/dx);if(dy>0)t=Math.min(t,(100-cy0)/dy);if(dy<0)t=Math.min(t,(40-cy0)/dy);return [cx0+dx*t,cy0+dy*t];};
   for(let i=0;i<N;i++){const a1=i/N*Math.PI*2+.1,a2=(i+1)/N*Math.PI*2+.1,am=(a1+a2)/2,p1=edge(a1),p2=edge(a2),pm=edge(am),d=W*(.55+Math.random()*.7),dx=Math.cos(am)*d,dy=Math.sin(am)*d*.75-W*.25,rot=(Math.random()*2-1)*(260+Math.random()*360);
    piece(`polygon(${cx0}% ${cy0}%,${p1[0].toFixed(1)}% ${p1[1].toFixed(1)}%,${pm[0].toFixed(1)}% ${pm[1].toFixed(1)}%,${p2[0].toFixed(1)}% ${p2[1].toFixed(1)}%)`,[{transform:'translate(0,0) rotate(0) scale(1)',opacity:1},{transform:`translate(${dx*.75}px,${dy*.75}px) rotate(${rot*.6}deg) scale(1.02)`,opacity:1,offset:.45},{transform:`translate(${dx}px,${dy+W*.75}px) rotate(${rot}deg) scale(.9)`,opacity:0}],{duration:1150+Math.random()*450,easing:'cubic-bezier(.12,.75,.4,1)'});}
   
   const fire=document.createElement('i');fire.className='hw26-fireball';layer.append(fire);
   const parts=[];for(let i=0;i<22;i++)parts.push(['seed',i]);for(let i=0;i<10;i++)parts.push(['goo',i]);for(let i=0;i<26;i++)parts.push(['ember',i]);
   for(const [kind,i] of parts){const el=document.createElement('i');el.className='hw26-bit is-'+kind;const ang=Math.random()*Math.PI*2,sp=(kind==='seed'?1.25:kind==='ember'?1.5:.85)*W*(.45+Math.random()*.75),dx=Math.cos(ang)*sp,dy=Math.sin(ang)*sp*.8-W*.25,rot=(Math.random()*2-1)*900,size=kind==='seed'?9+Math.random()*6:kind==='ember'?3+Math.random()*4:12+Math.random()*16;
    el.style.cssText=`width:${size}px;height:${kind==='seed'?size*.6:size}px`;layer.append(el);
    el.animate([{transform:'translate(-50%,-50%) rotate(0deg) scale(.6)',opacity:1},{transform:`translate(calc(-50% + ${dx*.7}px),calc(-50% + ${dy*.7-30}px)) rotate(${rot*.6}deg) scale(1)`,opacity:1,offset:.45},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy+(kind==='ember'?-W*.3:W*.55)}px)) rotate(${rot}deg) scale(.7)`,opacity:0}],{duration:(kind==='ember'?1500:1000)+Math.random()*500,easing:'cubic-bezier(.15,.75,.35,1)',fill:'forwards'});}
   for(let i=0;i<7;i++){const c=document.createElement('img');c.className='hw26-bit is-candy';c.src='assets/hw26-candy.png';c.alt='';const ang=-Math.PI/2+(Math.random()-.5)*2.4,sp=W*(.7+Math.random()*.6),dx=Math.cos(ang)*sp,dy=Math.sin(ang)*sp;layer.append(c);
    c.animate([{transform:'translate(-50%,-50%) scale(.3) rotate(0)',opacity:0},{transform:`translate(calc(-50% + ${dx*.8}px),calc(-50% + ${dy*.8}px)) scale(1) rotate(${(Math.random()-.5)*400}deg)`,opacity:1,offset:.4},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy+W*.9}px)) scale(.9) rotate(${(Math.random()-.5)*800}deg)`,opacity:0}],{duration:1500+Math.random()*400,easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'});}
   (pack.parentElement||pack).animate?.([{transform:'translate(0,0)'},{transform:'translate(-14px,9px)'},{transform:'translate(12px,-10px)'},{transform:'translate(-9px,6px)'},{transform:'translate(6px,-4px)'},{transform:'translate(-3px,2px)'},{transform:'translate(0,0)'}],{duration:480});
   setTimeout(()=>layer.remove(),2800);},560);}
 {const dlg=document.getElementById('packDialog');let wasStaged=false;if(dlg)new MutationObserver(()=>{const staged=dlg.classList.contains('staged');if(wasStaged&&!staged&&packOpeningId==='hw26'&&dlg.open)cardsArrive(dlg);wasStaged=staged;if(typeof packOpeningId!=='undefined'&&packOpeningId==='hw26'&&dlg.classList.contains('tearing')){explodePumpkin();}}).observe(dlg,{attributes:true,attributeFilter:['class']});}
 
 if(typeof playPackTearSound==='function'){const prevTear=playPackTearSound;playPackTearSound=function(){if(typeof packOpeningId!=='undefined'&&packOpeningId==='hw26')return;return prevTear.apply(this,arguments);};}
 
 const isRyukTrs=c=>!!c&&c.rarity==='Transcendant'&&/^ryuk$/i.test(String(c.name||'').trim());
 function ryukCinematic(card,done){const dialog=document.getElementById('packDialog');if(!dialog?.open){done();return;}
  const sound=state.sound!==false,edition=(typeof transcendentNumbers==='function'?transcendentNumbers(card):[]).at(-1);
  const el=document.createElement('dialog');el.className='ryuk-cine';el.setAttribute('aria-label','Révélation : Ryuk, Transcendant. Clique pour passer.');
  el.innerHTML=`<video class="ryuk-cine-video" src="assets/ryuk-meeting.mp4" playsinline preload="auto" ${sound?'':'muted'}></video>
   <div class="ryuk-cine-reveal" aria-hidden="true"><div class="ryuk-cine-bg"></div><div class="ryuk-cine-fog"></div><div class="ryuk-cine-fog is-2"></div><div class="ryuk-cine-crows">${Array.from({length:9},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div><div class="ryuk-cine-moon"></div><div class="ryuk-cine-kanji">死神</div><div class="ryuk-cine-feathers">${Array.from({length:14},(_,i)=>`<i style="--i:${i};--x:${(i*53)%100}%;--r:${(i*37)%60-30}deg"></i>`).join('')}</div><div class="ryuk-cine-apples">${Array.from({length:3},(_,i)=>`<i style="--i:${i}">🍎</i>`).join('')}</div>
   <i class="ryuk-cine-flash"></i><i class="ryuk-cine-wave"></i><div class="ryuk-cine-card"><span class="ryuk-cine-frame"></span><span class="ryuk-cine-clip"><img src="${escapeHTML(card.image)}" alt=""><span class="ryuk-cine-shine"></span></span>${edition?`<span class="ryuk-cine-stamp"><small>N°</small>${edition}</span>`:''}</div>
   <div class="ryuk-cine-copy"><small>LE DIEU DE LA MORT S’EST ÉCHAPPÉ DE LA CITROUILLE</small><strong>${'RYUK'.split('').map((ch,i)=>`<b style="--i:${i}">${ch}</b>`).join('')}</strong><span class="ryuk-cine-tags"><i class="is-trs">✧ TRS</i><i>死神 · Death Note</i><i class="is-hw">🎃 Halloween</i></span></div><p class="ryuk-cine-hint">Touche pour continuer</p></div>
   <button type="button" class="ryuk-cine-skip">Passer ⏭</button>`;
  document.body.append(el);try{el.showModal();}catch{el.setAttribute('open','');}el.addEventListener('cancel',e=>{e.preventDefault();close();});const video=el.querySelector('video'),music=new Audio('assets/ryuk-theme.mp3');music.volume=.85;music.preload='auto';
  let phase='black',closed=false,timers=[];const later=(fn,ms)=>timers.push(setTimeout(fn,ms));
  const fadeMusic=()=>{const v0=music.volume,t0=performance.now();const step=()=>{const k=Math.min(1,(performance.now()-t0)/700);music.volume=Math.max(0,v0*(1-k));if(k<1)requestAnimationFrame(step);else{music.pause();}};step();};
  const close=()=>{if(closed)return;closed=true;timers.forEach(clearTimeout);try{video.pause();}catch{}fadeMusic();el.classList.add('is-leaving');setTimeout(()=>{try{el.close();}catch{}el.remove();},600);done();};
  const reveal=()=>{if(phase==='reveal'||closed)return;phase='reveal';try{video.pause();}catch{}el.classList.add('is-reveal');later(()=>{if(closed)return;el.classList.add('is-bump');el.animate?.([{transform:'translate(0,0)'},{transform:'translate(-10px,6px)'},{transform:'translate(9px,-7px)'},{transform:'translate(-6px,4px)'},{transform:'translate(3px,-2px)'},{transform:'translate(0,0)'}],{duration:420,easing:'ease-out'});},380);if(sound)music.play().catch(()=>{});
   later(close,20000-Math.min(11000,performance.now()-startedAt));};
  const startedAt=performance.now();
  
  later(()=>{if(closed)return;phase='video';el.classList.add('is-video');video.play().catch(()=>{video.muted=true;video.play().catch(()=>reveal());});},700);
  video.addEventListener('ended',reveal);later(()=>{if(phase!=='reveal')reveal();},12500);
  
  later(close,20000);
  el.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('.ryuk-cine-skip')){close();return;}if(phase==='reveal')close();else reveal();});
  el.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(phase==='reveal')close();else reveal();}});
 }
 if(typeof playTranscendentReveal==='function'){const prevTrs=playTranscendentReveal;playTranscendentReveal=function(button,card){if(isRyukTrs(card)&&typeof packOpeningId!=='undefined'&&packOpeningId==='hw26'){const args=arguments,self=this;button?.style&&(button.style.visibility='hidden');ryukCinematic(card,()=>{if(button?.style)button.style.visibility='';prevTrs.apply(self,args); try{if(typeof packFlow!=='undefined'&&packFlow.busy&&typeof packReviewRevealReady==='function'){clearTimeout(packFlow.timer);packFlow.timer=setTimeout(packReviewRevealReady,typeof transcendentRevealDuration==='function'?transcendentRevealDuration():2600);}}catch{}});return;}return prevTrs.apply(this,arguments);};}
 if(typeof highRarityRevealDuration==='function'){const prevDur=highRarityRevealDuration;highRarityRevealDuration=function(card){if(isRyukTrs(card)&&typeof packOpeningId!=='undefined'&&packOpeningId==='hw26')return 26000;return prevDur.apply(this,arguments);};}
 
 window.addEventListener('click',e=>{if(!e.target.closest?.('#returnBoosterTab')||packOpeningId!=='hw26')return;e.preventDefault();e.stopImmediatePropagation();try{closeDialog('packDialog');}catch{}if(view!=='hw26')switchView('hw26');else renderHw(true);},true);
 
 window.addEventListener('click',e=>{if(!e.target.closest?.('#openAnotherPack')||packOpeningId!=='hw26')return;e.preventDefault();e.stopImmediatePropagation();try{closeDialog('packDialog');}catch{}const p=HW26.pumpkins.pumpkin;if(hw26State().candies>=p.cost)setTimeout(()=>openPumpkin('pumpkin',hwAgainCount()),120);else{notify('Il te faut '+p.cost+' bonbons pour une autre citrouille.');if(view!=='hw26')switchView('hw26');}},true);
  
 function hwAgainCount(){const p=HW26.pumpkins.pumpkin;return Math.max(1,Math.min(hwLastCount||1,Math.floor(hw26State().candies/p.cost)));}
 async function openPumpkin(tier,count=1){if(hwBusy)return;const p=HW26.pumpkins[tier],h=hw26State();if(!p)return;count=Math.max(1,Math.min(25,count|0));hwLastCount=count;if(h.candies<p.cost*count){notify('Il te faut '+N(p.cost*count)+' bonbons pour '+(count>1?count+' citrouilles':'cette citrouille')+'.');return;}
  hwBusy=true;document.querySelectorAll('[data-hw26-open],[data-hw26-again]').forEach(b=>b.disabled=true);const before=h.opened[tier];
  const all=[];try{if(live()){ const before=hw26State().opened[tier];if(typeof authorityImmediate==='function'&&await authorityImmediate({kind:'hw26-pumpkin',tier,count})){const after=hw26State();if(after.opened[tier]>before&&after.last)all.push(...after.last.cards);}}else for(let i=0;i<count;i++){const before=hw26State().opened[tier];openHw26Pumpkin(tier); 
    const after=hw26State();if(after.opened[tier]<=before||!after.last)break;all.push(...after.last.cards);}if(!live()&&all.length)save();
   if(!all.length){ if(!(typeof serverAuthorityPending==='function'&&serverAuthorityPending().some(c=>c.kind==='hw26-pumpkin')))notify('La citrouille n’a pas pu être ouverte.');return;}updateStats();if(view==='hw26')renderHw(true);const last={tier,cards:all,ki:0,booster:0};if(!boosterReveal(last,Math.ceil(all.length/5)))showReveal(last);}
  catch(e){notify(e.message||'La citrouille n’a pas pu être ouverte.');}finally{hwBusy=false;if(view==='hw26')renderHw(true);}}
 async function claim(index){if(hwBusy)return;const h=hw26State();if(h.claimed.includes(index))return;hwBusy=true;document.querySelectorAll('[data-hw26-claim]').forEach(b=>b.disabled=true);
  try{if(live()){if(typeof authorityImmediate!=='function'||!await authorityImmediate({kind:'hw26-claim',index}))return;}else{claimHw26Milestone(index);save();}
   const after=hw26State();if(!after.claimed.includes(index)){notify('La récompense n’a pas pu être récupérée.');return;}updateStats(); const g=after.lastClaim&&after.lastClaim.index===index?after.lastClaim:HW26.milestones[index]||{};notify('🎃 Palier récupéré : +'+C(g.candies||0)+' bonbons');
}
  catch(e){notify(e.message||'La récompense n’a pas pu être récupérée.');}finally{hwBusy=false;if(view==='hw26')renderHw(true);}}
 async function play(id){const level=hw26Level(id);if(!level)return;if(!hw26Unlocked(id)){notify(level.nightmare?'Bats Alucard une fois en Normal pour débloquer le Cauchemar.':'Termine le niveau précédent pour débloquer celui-ci.');return;}document.getElementById('hwRevealDialog')?.close();
  if(ongoing()){storyMode='story';if(view!=='combat')await switchView('combat');return;}const other=state.story?.battle;if(other&&!other.result&&other.mode!=='hw26'){notify('Termine ou quitte ton combat en cours avant d’affronter Alucard.');return;}
  

  if(hwStarting)return;hwStarting=true;const from=view;document.querySelectorAll('[data-hw26-play]').forEach(b=>{b.disabled=true;b.setAttribute('aria-busy','true');});
  let ok=false;try{ok=typeof authorityStart==='function'?await authorityStart('hw26',id):startHw26Battle(id);}catch(e){notify(e?.message||'Le combat n’a pas pu démarrer.');}finally{hwStarting=false;}
  if(ok&&ongoing()&&(view===from||view==='combat')){storyMode='hw26';if(view!=='combat')await switchView('combat');}
  else{ if(view==='hw26')renderHw(true);else if(view==='combat'&&typeof renderCombat==='function')renderCombat();document.querySelectorAll('[data-hw26-play][aria-busy]').forEach(b=>{b.disabled=false;b.removeAttribute('aria-busy');});if(ok&&ongoing())notify('Ton combat contre Alucard est prêt : « Reprendre le combat » dans l’onglet Halloween.');}}
 async function back(){const b=state.story.battle;document.getElementById('hwRevealDialog')?.close();if(b&&b.mode==='hw26'){if(live()&&typeof authorityImmediate==='function'&&!b.result)await authorityImmediate({kind:'story-leave'});state.story.battle=null;if(typeof resetStoryPlayback==='function')resetStoryPlayback();}storyMode='story';switchView('hw26');}
 document.addEventListener('click',e=>{const t=e.target.closest?.('[data-hw26-odds],[data-hw26-mode],[data-hw26-claim],[data-hw26-play],[data-hw26-open],[data-hw26-again],[data-hw26-back],[data-hw26-tab],[data-hw26-close],[data-hw26-lv],[data-hw26-ch],[data-hw26-shop],[data-story-squad-hw],[data-hw26-qty],[data-hw26-step]');if(!t||t.disabled)return;e.preventDefault();e.stopPropagation();
  if(t.dataset.hw26Qty||t.dataset.hw26Step){const next=t.dataset.hw26Qty?Number(t.dataset.hw26Qty):hwQty+Number(t.dataset.hw26Step);if(Number.isInteger(next)&&next>=1&&next<=25){hwQty=next; const box=document.querySelector('.hw26-checkout');if(box)box.innerHTML=checkoutHTML();else renderHw(true);
   const q=s=>document.querySelector('.hw26-checkout '+s);(q(t.dataset.hw26Qty?'[data-hw26-qty="'+next+'"]':'[data-hw26-step="'+t.dataset.hw26Step+'"]:not(:disabled)')||q('[data-hw26-step]:not(:disabled)'))?.focus({preventScroll:true});}}
  else if(t.hasAttribute('data-hw26-odds')){const d=document.getElementById('hw26Odds');if(d){d.open=true;oddsOpen=true;d.scrollIntoView({behavior:typeof reducedMotion==='function'&&reducedMotion()?'auto':'smooth',block:'start'});}}
  else if(t.dataset.hw26Mode){hwMode=t.dataset.hw26Mode==='night'?'night':'normal';try{sessionStorage.setItem('yuro-hw26-mode',hwMode);}catch{}renderHw(true);}
  else if(t.dataset.hw26Claim!==undefined)claim(Number(t.dataset.hw26Claim));else if(t.dataset.hw26Play)play(Number(t.dataset.hw26Play));else if(t.dataset.hw26Open)openPumpkin(t.dataset.hw26Open,Number(t.dataset.hw26Count)||1);else if(t.dataset.hw26Again){document.getElementById('hwRevealDialog')?.close();openPumpkin(t.dataset.hw26Again,hwAgainCount());}
  else if(t.hasAttribute('data-hw26-back'))back();else if(t.hasAttribute('data-hw26-close'))document.getElementById('hwRevealDialog')?.close();
  else if(t.dataset.hw26Lv){const l=hw26Level(Number(t.dataset.hw26Lv));if(l){selLevel=l.id;renderHw(true);}}
  else if(t.dataset.hw26Ch){const ch=CHAPTERS[Number(t.dataset.hw26Ch)],h=hw26State();if(ch){selLevel=(ch.levels.find(l=>hw26Unlocked(l.id)&&!h.cleared.includes(l.id))||ch.levels.find(l=>hw26Unlocked(l.id))||ch.levels[0]).id;renderHw(true);}}
  else if(t.hasAttribute('data-story-squad-hw')){storyMode='squad';try{sessionStorage.setItem('yuro-combat-mode','squad');}catch{}switchView('combat');}
  else if(t.hasAttribute('data-hw26-shop')||t.dataset.hw26Tab){if(view!=='hw26'){switchView('hw26');setTimeout(()=>document.getElementById('hw26Shop')?.scrollIntoView({block:'center'}),60);}else document.getElementById('hw26Shop')?.scrollIntoView({behavior:typeof reducedMotion==='function'&&reducedMotion()?'auto':'smooth',block:'center'});}},true);
 
 window.addEventListener('click',e=>{const t=e.target.closest?.('[data-story-map]');if(!t||state.story.battle?.mode!=='hw26')return;e.preventDefault();e.stopImmediatePropagation();back();},true);
 
 if(typeof headings!=='undefined')headings.hw26=['ÉVÉNEMENT','Halloween','La Nuit des Citrouilles.'];
 const nav=document.createElement('button');nav.className='nav-item hw-nav';nav.dataset.view='hw26';
 nav.innerHTML='<span class="nav-icon" aria-hidden="true" data-icon-set="v2"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="currentColor" fill-opacity=".2" stroke="none" d="M12 7.5c-4.4 0-8 2.8-8 6.5s3.6 6.5 8 6.5 8-2.8 8-6.5-3.6-6.5-8-6.5z"/><path d="M12 7.5c-4.4 0-8 2.8-8 6.5s3.6 6.5 8 6.5 8-2.8 8-6.5-3.6-6.5-8-6.5z"/><path d="M12 7.5c-1.9 0-3.2 2.9-3.2 6.5s1.3 6.5 3.2 6.5 3.2-2.9 3.2-6.5-1.3-6.5-3.2-6.5z"/><path d="M12 7.5V5a1.6 1.6 0 0 1 1.6-1.6"/><path d="M13.2 5.2c1.4-.9 3-.6 3.8.5"/></svg></span><span class="nav-copy"><b>Halloween</b><em>Alucard & citrouilles</em></span>';
 const list=document.querySelector('.sidebar .primary-nav'),combatNav=list?.querySelector('[data-view="combat"]');if(combatNav)combatNav.after(nav);else if(list)list.append(nav);
 function topCandy(){const ki=document.querySelector('.topbar .ki-wallet');if(!ki)return;let el=document.getElementById('hw26TopCandy');if(!el){el=document.createElement('button');el.type='button';el.id='hw26TopCandy';el.className='hw26-top-candy';el.setAttribute('data-hw26-shop','');ki.before(el);}const h=hw26State();const W=globalThis.yuroWallet;el.innerHTML=(W?W.candyToken():CANDY)+'<strong>'+(W?W.short(h.candies):C(h.candies))+'</strong>';el.setAttribute('aria-label','Bonbons : '+N(h.candies)+'. Ouvrir une citrouille');el.title=N(h.candies)+' bonbons';}
 function badge(){try{topCandy();}catch{}const el=document.getElementById('hwNavBadge');if(!el)return;const h=hw26State(),can=h.candies>=HW26.pumpkins.pumpkin.cost;el.innerHTML=C(h.candies)+' '+CANDY;el.classList.toggle('is-ready',can);nav.setAttribute('aria-label','Halloween : '+C(h.candies)+' bonbons'+(can?', une citrouille peut être ouverte':''));}
 if(typeof updateStats==='function'){const prev=updateStats;updateStats=function(){const r=prev.apply(this,arguments);try{badge();}catch{}return r;};}
 const prevRender=renderView;renderView=function(){if(view==='hw26'){renderHw();return;}return prevRender.apply(this,arguments);};
 
 if(typeof positionStoryEffects==='function'){const prevFx=positionStoryEffects;positionStoryEffects=function(){const r=prevFx.apply(this,arguments);try{const arena=document.querySelector('.story-arena');if(arena&&state.story.battle?.mode==='hw26'){arena.style.setProperty('background','linear-gradient(0deg,#0d0818d0,#0d081833 55%,#0d0818aa),url('+JSON.stringify(COMBAT_BG)+') center/cover no-repeat','important');}}catch{}return r;};}
 document.addEventListener('click',e=>{if(view==='hw26'&&e.target.closest?.('.hw26-toggle,.hw26-auto'))setTimeout(()=>renderHw(true),0);});
 
 if(typeof combatAutoKind==='function'){const prevKind=combatAutoKind;combatAutoKind=function(b){if(b?.mode==='hw26')return 'farm';return prevKind.apply(this,arguments);};}
 
 if(typeof combatAutoTarget==='function'){const prevTarget=combatAutoTarget;combatAutoTarget=function(b){if(b?.mode==='hw26'&&b.result){if(combatAutoNext==='replay')return {id:b.level,hw26:true};if(combatAutoNext==='next'&&b.result==='won'){const n=hw26Level(b.level+1);return n&&hw26Unlocked(n.id)?{id:n.id,hw26:true}:{id:b.level,hw26:true};}return null;}return prevTarget.apply(this,arguments);};}
 if(typeof startStoryBattle==='function'){const prevStory=startStoryBattle;startStoryBattle=function(id){if(hw26Level(id))return typeof authorityStart==='function'?authorityStart('hw26',id):startHw26Battle(id);return prevStory.apply(this,arguments);};}
 badge();if(location.hash==='#hw26')switchView('hw26',{scroll:false});else if(typeof view!=='undefined'&&view==='hw26')renderHw();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween26.js");}
/* site-qol.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const typing=el=>!!el&&(el.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
 const visible=el=>!!el&&el.offsetParent!==null&&!el.disabled;
 
 document.addEventListener('keydown',e=>{if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||typing(document.activeElement)||document.querySelector('dialog[open]'))return;
  const input=[...document.querySelectorAll('#viewRoot input[type="search"],#viewRoot input[placeholder*="echerch"]')].find(visible);if(!input)return;e.preventDefault();input.focus();input.select?.();});
 
 const syncCombatMenu=()=>{const menu=document.getElementById('sidebarCombatModes'),nav=document.querySelector('.primary-nav [data-view="combat"]');if(!menu||!nav||typeof view==='undefined')return;if(view==='combat'&&menu.hidden){menu.hidden=false;nav.setAttribute('aria-expanded','true');}};
 
 
 if(typeof parseRoute==='function'){const prevRoute=parseRoute;parseRoute=function(){return location.hash==='#quiz'?{view:'boosters',series:''}:prevRoute.apply(this,arguments);};}
 if(typeof switchView==='function'){const prev=switchView;switchView=async function(next){if(next==='quiz')next=arguments[0]='boosters';const before=typeof view!=='undefined'?view:'';const r=await prev.apply(this,arguments);try{if(before!=='combat')syncCombatMenu();hwDot();}catch{}return r;};}
 
 function hwDot(){const nav=document.querySelector('.hw-nav');if(!nav||typeof hw26State!=='function'||typeof HW26==='undefined')return;const h=hw26State(),claim=HW26.milestones.some((m,i)=>!h.claimed.includes(i)&&h.wins>=m.need),open=h.candies>=HW26.pumpkins.pumpkin.cost;
  nav.classList.toggle('has-qol-dot',claim||open);nav.dataset.qolDot=claim?'claim':open?'open':'';nav.title=claim?'Un palier Halloween est prêt à être récupéré':open?'Tu peux ouvrir une citrouille':'';}
 if(typeof updateStats==='function'){const prev=updateStats;updateStats=function(){const r=prev.apply(this,arguments);try{hwDot();}catch{}return r;};}
 setTimeout(()=>{try{syncCombatMenu();hwDot();if(location.hash==='#quiz'||(typeof view!=='undefined'&&view==='quiz'))switchView('boosters');}catch{}},0);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"site-qol.js");}
/* janemba-dimension.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const played=new WeakSet(),COLORS=['#e8442e','#ffd23a','#3fd1c4','#2d4bd8','#ff6fae','#c8b8ef','#ff9a2e'];
 let tpAudio=null;
 function tp(){try{if(typeof state!=='undefined'&&state.sound===false)return;tpAudio=tpAudio||new Audio('assets/janemba-bunkai.mp3');const a=tpAudio.cloneNode();a.volume=.85;a.play().catch(()=>{});}catch{}}
 const reduced=()=>typeof reducedMotion==='function'&&reducedMotion();
  
  
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
  
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('jbDimLayer')||document.createElement('div');L.id='jbDimLayer';L.className='jb-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 function rectOf(el){const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};}
 
 function blocks(from,to,count,delay,dur,inward){const l=layer(),out=[];for(let i=0;i<count;i++){const b=document.createElement('i'),s=10+Math.random()*20,c=COLORS[i%COLORS.length];
   const sx=from.x+Math.random()*from.w,sy=from.y+Math.random()*from.h,ex=to.cx+(Math.random()-.5)*to.w*.7,ey=to.cy+(Math.random()-.5)*to.h*.7,mx=(sx+ex)/2+(Math.random()-.5)*160,my=Math.min(sy,ey)-40-Math.random()*120;
   b.className='jb-block';b.style.cssText=`--c:${c};width:${s}px;height:${s}px;left:0;top:0`;l.append(b);
   const rot=(Math.random()-.5)*720,burst=[sx+(Math.random()-.5)*90,sy+(Math.random()-.5)*90];
   const kf=inward?[{transform:`translate(${sx}px,${sy}px) rotate(0) scale(.2)`,opacity:0},{transform:`translate(${mx}px,${my}px) rotate(${rot/2}deg) scale(1)`,opacity:1,offset:.45},{transform:`translate(${ex}px,${ey}px) rotate(${rot}deg) scale(.6)`,opacity:1,offset:.9},{transform:`translate(${ex}px,${ey}px) rotate(${rot}deg) scale(0)`,opacity:0}]
    :[{transform:`translate(${sx}px,${sy}px) rotate(0) scale(1)`,opacity:1},{transform:`translate(${burst[0]}px,${burst[1]}px) rotate(${rot/3}deg) scale(1.1)`,opacity:1,offset:.25},{transform:`translate(${mx}px,${my}px) rotate(${rot*.7}deg) scale(.9)`,opacity:1,offset:.6},{transform:`translate(${ex}px,${ey}px) rotate(${rot}deg) scale(.3)`,opacity:0}];
   b.animate(kf,{duration:dur*(.8+Math.random()*.4),delay:delay+Math.random()*120,easing:'cubic-bezier(.3,.6,.3,1)',fill:'forwards'}).onfinish=()=>b.remove();out.push(b);}return out;}
 function orb(at,delay,dur){const l=layer(),o=document.createElement('b');o.className='jb-orb';o.style.cssText=`left:${at.cx}px;top:${at.cy}px`;l.append(o);o.animate([{transform:'translate(-50%,-50%) scale(.1)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.4},{transform:'translate(-50%,-50%) scale(1.5)',opacity:0}],{duration:dur,delay,easing:'ease-out',fill:'both'}).onfinish=()=>o.remove();}
 function slash(at,delay,dur){const l=layer(),s=document.createElement('b');s.className='jb-slash';s.style.cssText=`left:${at.cx}px;top:${at.cy}px;width:${Math.max(at.w,at.h)*1.7}px`;l.append(s);s.animate([{transform:'translate(-50%,-50%) rotate(-32deg) scaleX(0)',opacity:1},{transform:'translate(-50%,-50%) rotate(-32deg) scaleX(1)',opacity:1,offset:.35},{transform:'translate(-50%,-50%) rotate(-32deg) scaleX(1.08)',opacity:0}],{duration:dur,delay,easing:'cubic-bezier(.2,.9,.2,1)',fill:'both'}).onfinish=()=>s.remove();}
 function run(actor,target){const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),A=rectOf(actor),T=rectOf(target),T2={...T,cx:T.cx-T.w*.5,cy:T.cy+T.h*.12,x:T.x-T.w*.5,y:T.y+T.h*.12};
  const dx=T2.cx-A.cx,dy=T2.cy-A.cy,place=`translate(${dx}px,${dy}px)`;
  actor.classList.add('jb-actor');
  
  const anim=actor.animate([
   {transform:'none',opacity:1,filter:'none',offset:0},
   {transform:'translateX(-3px)',opacity:1,filter:'drop-shadow(0 0 14px #ff5fc8)',offset:.06},
   {transform:'translateX(3px) scale(1.04)',opacity:1,filter:'drop-shadow(0 0 22px #ff5fc8)',offset:.12},
   {transform:'scale(1.08)',opacity:0,filter:'drop-shadow(0 0 22px #ff5fc8)',offset:.14},
   {transform:place+' scale(.9)',opacity:0,filter:'none',offset:.40},
   {transform:place+' scale(1)',opacity:1,filter:'drop-shadow(0 0 18px #ff5fc8)',offset:.47},
   {transform:place+' translateX(26px) rotate(6deg) scale(1.05)',opacity:1,filter:'drop-shadow(0 0 12px #ff5fc8)',offset:.55},
   {transform:place+' translateX(6px)',opacity:1,filter:'none',offset:.68},
   {transform:place+' scale(1.06)',opacity:0,filter:'drop-shadow(0 0 18px #ff5fc8)',offset:.74},
   {transform:'scale(.92)',opacity:0,filter:'none',offset:.88},
   {transform:'none',opacity:1,filter:'none',offset:1}],{duration:3000*k,easing:'linear'});
  anim.onfinish=anim.oncancel=()=>actor.classList.remove('jb-actor');
  setTimeout(tp,120*k);
  blocks(A,T2,64,360*k,820*k,false);
  orb(T2,1050*k,700*k);blocks({x:T2.cx-160,y:T2.cy-140,w:320,h:280},T2,40,950*k,420*k,true);
  slash(T,1560*k,520*k);setTimeout(()=>{target.classList.add('jb-struck');setTimeout(()=>target.classList.remove('jb-struck'),420*k);},1600*k);
  blocks({x:T2.cx-A.w/2,y:T2.cy-A.h/2,w:A.w,h:A.h},A,44,2220*k,520*k,false);}
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||storyImpact.action!=='dimension'||played.has(storyImpact)||typeof storyAnimating==='undefined'||!storyAnimating)return;if(window.pkMs?.(storyImpact)){played.add(storyImpact);return;}const actor=document.querySelector('.uses-dimension');if(!actor)return;
   const target=document.querySelector('.dimension-hit')||[...document.querySelectorAll('.story-battle [data-story-target],.story-battle [data-infinity-target],.story-battle [data-duel-target]')].find(e=>e.offsetParent)||null;if(!target)return;played.add(storyImpact);if(reduced()){tp();return;}run(actor,target);}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"janemba-dimension.js");}
/* aizen-ultrafragor.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
  const fxN=n=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760?Math.ceil(n*.55):n;}catch{return n;}};
 if(typeof document==='undefined')return;
 const played=new WeakSet();let audio=null;
 function sfx(){try{if(typeof state!=='undefined'&&state.sound===false)return;audio=audio||new Audio('assets/aizen-ultrafragor.mp3');const a=audio.cloneNode();a.volume=.55;a.play().catch(()=>{});}catch{}}
  
  
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
  
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('afLayer')||document.createElement('div');L.id='afLayer';L.className='af-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 function el(cls,css,tag='i'){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;layer().append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 function run(actor,target,others){const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),A=rect(actor),T=rect(target),arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena'),R=Math.max(T.w,T.h),HIT=1100*k;
  const dx=T.cx-A.cx,dy=(T.cy+T.h*.55)-A.cy;
   
  {const art=actor.querySelector('button img')?.getAttribute('src')||'',tr=s=>typeof yuroT==='function'?yuroT(s):s;if(art&&window.pkBanner)window.pkBanner({over:layer(),dur:.95,col:'#a274ff',imgs:[{src:art,pos:'50% 24%',z:1},{src:art,pos:'50% 58%',z:1}],title:'ULTRAFRAGOR',sub:tr('ULTI · SŌSUKE AIZEN')});}
  
  const dark=el('af-dark',`--tx:${T.cx}px;--ty:${T.cy}px`);go(dark,[{opacity:0},{opacity:1,offset:.14},{opacity:1,offset:.62},{opacity:0}],{duration:3300*k,easing:'ease-out'});
  
  const aura=el('af-aura',`left:${A.cx}px;top:${A.cy}px;width:${A.w*1.9}px;height:${A.h*1.5}px`);go(aura,[{transform:'translate(-50%,-50%) scale(.6)',opacity:0},{transform:'translate(-50%,-50%) scale(1.05)',opacity:1,offset:.5},{transform:'translate(-50%,-50%) scale(1.25)',opacity:0}],{duration:620*k,easing:'ease-out'});
  for(let i=0;i<fxN(14);i++){const p=el('af-rise',`left:${A.x+Math.random()*A.w}px;top:${A.y+A.h*rnd(.4,1)}px`);go(p,[{transform:'translateY(0) scaleY(.4)',opacity:0},{transform:`translateY(-${rnd(40,110)}px) scaleY(1)`,opacity:1,offset:.5},{transform:`translateY(-${rnd(120,190)}px) scaleY(.6)`,opacity:0}],{duration:rnd(420,620)*k,delay:rnd(0,260)*k,easing:'ease-out'});}
  
  actor.classList.add('af-actor');
  const an=actor.animate([
   {transform:'none',filter:'none',offset:0},
   {transform:'translateY(4px) scale(.97)',filter:'drop-shadow(0 0 20px #8f62ff) brightness(1.15)',offset:.12},
   {transform:'translateY(8px) scale(.95)',filter:'drop-shadow(0 0 30px #b89bff) brightness(1.3)',offset:.22},
   {transform:`translate(${dx*.9}px,${dy*.9}px) scale(1.12)`,filter:'drop-shadow(0 0 34px #fff) brightness(1.5)',offset:.30},
   {transform:`translate(${dx*.9}px,${dy*.9}px) scale(1.12)`,filter:'drop-shadow(0 0 34px #fff) brightness(1.6)',offset:.34},
   {transform:`translate(${dx*.78}px,${dy*.78}px) scale(1.05)`,filter:'drop-shadow(0 0 22px #8f62ff)',offset:.44},
   {transform:`translate(${dx*.74}px,${dy*.74}px) scale(1.04)`,filter:'drop-shadow(0 0 16px #8f62ff)',offset:.78},
   {transform:'none',filter:'none',offset:1}],{duration:3300*k,easing:'linear'});
  an.onfinish=an.oncancel=()=>actor.classList.remove('af-actor');
  sfx();
  
  const ang=Math.atan2(dy,dx)*180/Math.PI,len=Math.hypot(dx,dy);
  for(let i=0;i<fxN(7);i++){const s=el('af-streak',`left:${A.cx+rnd(-A.w*.4,A.w*.4)}px;top:${A.cy+rnd(-A.h*.3,A.h*.3)}px;width:${len*rnd(.6,1)}px`);go(s,[{transform:`rotate(${ang}deg) scaleX(0)`,opacity:0},{transform:`rotate(${ang}deg) scaleX(1)`,opacity:1,offset:.4},{transform:`rotate(${ang}deg) translateX(${len*.4}px) scaleX(.2)`,opacity:0}],{duration:320*k,delay:(720+i*12)*k,easing:'cubic-bezier(.2,.9,.3,1)'});}
  
  for(let i=0;i<fxN(26);i++){const a=rnd(0,Math.PI*2),d=R*rnd(1.1,1.9),o=el('af-spark',`left:${T.cx}px;top:${T.cy}px;--a:${a*180/Math.PI+90}deg`);
   go(o,[{transform:`translate(-50%,-50%) translate(${Math.cos(a)*d}px,${Math.sin(a)*d*.55}px) rotate(var(--a)) scaleY(.2)`,opacity:0},{transform:`translate(-50%,-50%) translate(${Math.cos(a)*d*.7}px,${Math.sin(a)*d*.4}px) rotate(var(--a)) scaleY(1)`,opacity:1,offset:.3},{transform:`translate(-50%,-50%) translate(${Math.cos(a+.9)*R*.12}px,${Math.sin(a+.9)*R*.05}px) rotate(var(--a)) scaleY(.4)`,opacity:0}],{duration:rnd(380,620)*k,delay:rnd(220,820)*k,easing:'cubic-bezier(.6,0,.9,.6)'});}
  const ring=el('af-ring',`left:${T.cx}px;top:${T.cy}px;width:${R*1.5}px;height:${R*1.5}px`);
  go(ring,[{transform:'translate(-50%,-50%) scaleY(.3) rotate(0) scale(1.3)',opacity:0},{transform:'translate(-50%,-50%) scaleY(.3) rotate(240deg) scale(1)',opacity:1,offset:.45},{transform:'translate(-50%,-50%) scaleY(.3) rotate(520deg) scale(.5)',opacity:1,offset:.92},{transform:'translate(-50%,-50%) scaleY(.3) rotate(560deg) scale(.15)',opacity:0}],{duration:640*k,delay:HIT-640*k,easing:'cubic-bezier(.6,0,.9,.5)'});
  
  const flash=el('af-white');go(flash,[{opacity:0},{opacity:.95,offset:.08},{opacity:0}],{duration:320*k,delay:HIT-20*k,easing:'ease-out'});
  go(el('af-core',`left:${T.cx}px;top:${T.cy}px;width:${R*1.5}px;height:${R*1.5}px`),[{transform:'translate(-50%,-50%) scale(.1)',opacity:1},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.18},{transform:'translate(-50%,-50%) scale(1.6)',opacity:0}],{duration:640*k,delay:HIT,easing:'cubic-bezier(.1,.9,.3,1)'});
  go(el('af-pillar',`left:${T.cx}px;top:${T.cy+T.h*.5}px;width:${T.w*.62}px;height:${window.innerHeight*1.2}px`),[{transform:'translate(-50%,-100%) scaleX(.05)',opacity:0},{transform:'translate(-50%,-100%) scaleX(1.15)',opacity:1,offset:.12},{transform:'translate(-50%,-100%) scaleX(.7)',opacity:.85,offset:.5},{transform:'translate(-50%,-100%) scaleX(0)',opacity:0}],{duration:1100*k,delay:HIT,easing:'ease-out'});
  
  for(let i=0;i<fxN(26);i++){const a=rnd(0,Math.PI*2),d=rnd(R*.8,R*2.6),s=el('af-shard',`left:${T.cx}px;top:${T.cy}px;width:${rnd(5,13)}px;height:${rnd(9,22)}px`);
   go(s,[{transform:`translate(-50%,-50%) rotate(0) scale(1)`,opacity:1},{transform:`translate(-50%,-50%) translate(${Math.cos(a)*d}px,${Math.sin(a)*d*.7-rnd(20,90)}px) rotate(${rnd(-540,540)}deg) scale(.6)`,opacity:0}],{duration:rnd(650,1000)*k,delay:HIT+rnd(0,60)*k,easing:'cubic-bezier(.1,.8,.3,1)'});}
  
  go(el('af-wave thick',`left:${T.cx}px;top:${T.cy}px;width:${R}px;height:${R}px`),[{transform:'translate(-50%,-50%) scaleY(.34) scale(.2)',opacity:1},{transform:'translate(-50%,-50%) scaleY(.34) scale(5.5)',opacity:0}],{duration:760*k,delay:HIT+30*k,easing:'cubic-bezier(.05,.75,.25,1)'});
  go(el('af-wave',`left:${T.cx}px;top:${T.cy}px;width:${R}px;height:${R}px`),[{transform:'translate(-50%,-50%) scaleY(.34) scale(.2)',opacity:1},{transform:'translate(-50%,-50%) scaleY(.34) scale(8)',opacity:0}],{duration:1000*k,delay:HIT+170*k,easing:'cubic-bezier(.05,.75,.25,1)'});
  go(el('af-blast',`left:${T.cx}px;top:${T.cy}px;width:${R*3}px;height:${R*3}px`),[{transform:'translate(-50%,-50%) scale(.2)',opacity:.9},{transform:'translate(-50%,-50%) scale(1.3)',opacity:0}],{duration:700*k,delay:HIT,easing:'ease-out'});
  
  {const nd=fxN(14);for(let i=0;i<nd;i++){const a=i/nd*Math.PI*2+rnd(-.2,.2),d=R*rnd(1.1,2.2),sz=R*rnd(.5,.95),pf=el('af-dust',`left:${T.cx}px;top:${T.cy+T.h*.3}px;width:${sz}px;height:${sz*.7}px`);
   go(pf,[{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:`translate(-50%,-50%) translate(${Math.cos(a)*d*.55}px,${Math.sin(a)*d*.18}px) scale(1)`,opacity:.85,offset:.25},{transform:`translate(-50%,-50%) translate(${Math.cos(a)*d}px,${Math.sin(a)*d*.25-R*.35}px) scale(1.6)`,opacity:0}],{duration:rnd(1500,2100)*k,delay:HIT+rnd(40,160)*k,easing:'cubic-bezier(.1,.7,.3,1)'});}}
  for(let i=0;i<fxN(16);i++){const a=rnd(-Math.PI,0),d=rnd(R*.6,R*1.8),sz=rnd(6,18),rk=el('af-rock',`left:${T.cx}px;top:${T.cy+T.h*.2}px;width:${sz}px;height:${sz*rnd(.7,1)}px`),vx=Math.cos(a)*d,up=Math.abs(Math.sin(a))*d*rnd(.7,1.2);
   go(rk,[{transform:'translate(-50%,-50%) rotate(0)',opacity:1},{transform:`translate(-50%,-50%) translate(${vx*.5}px,${-up}px) rotate(${rnd(-300,300)}deg)`,opacity:1,offset:.45},{transform:`translate(-50%,-50%) translate(${vx}px,${R*rnd(.2,.6)}px) rotate(${rnd(-600,600)}deg)`,opacity:0}],{duration:rnd(1000,1400)*k,delay:HIT+rnd(0,80)*k,easing:'cubic-bezier(.25,.4,.6,1)'});}
  
  for(let i=0;i<4;i++)go(el('af-ripple',`left:${T.cx}px;top:${T.cy+T.h*.15}px;width:${R*.8}px;height:${R*.8}px`),[{transform:'translate(-50%,-50%) scaleY(.32) scale(.3)',opacity:0},{transform:'translate(-50%,-50%) scaleY(.32) scale(1.3)',opacity:1,offset:.25},{transform:'translate(-50%,-50%) scaleY(.32) scale(3)',opacity:0}],{duration:900*k,delay:HIT+(520+i*150)*k,easing:'ease-out'});
  for(let i=0;i<fxN(18);i++){const e=el('af-ember',`left:${T.cx+rnd(-R*.8,R*.8)}px;top:${T.cy+rnd(-R*.2,R*.4)}px`);go(e,[{transform:'translateY(0) scale(1)',opacity:0},{transform:`translate(${rnd(-20,20)}px,-${rnd(30,70)}px) scale(1)`,opacity:1,offset:.3},{transform:`translate(${rnd(-40,40)}px,-${rnd(110,200)}px) scale(.3)`,opacity:0}],{duration:rnd(900,1400)*k,delay:HIT+rnd(300,700)*k,easing:'ease-out'});}
  
  setTimeout(()=>{arena?.animate([{transform:'scale(1)'},{transform:'scale(1.035)',offset:.15},{transform:'scale(1)'}],{duration:520*k,easing:'ease-out',composite:'add'});arena?.classList.add('af-shake');target.classList.add('af-struck');document.body.classList.add('af-hitstop');setTimeout(()=>document.body.classList.remove('af-hitstop'),110*k);setTimeout(()=>{arena?.classList.remove('af-shake');target.classList.remove('af-struck');},620*k);},HIT);
  setTimeout(()=>{for(const o of others){o.classList.add('af-struck','is-wave');setTimeout(()=>o.classList.remove('af-struck','is-wave'),520*k);}},HIT+200*k);}
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||storyImpact.action!=='ultrafragor'||played.has(storyImpact)||typeof storyAnimating==='undefined'||!storyAnimating)return;const actor=document.querySelector('.uses-ultrafragor');if(!actor)return;
   const hits=[...document.querySelectorAll('.ultrafragor-hit')],main=document.querySelector('.story-battle [data-story-target="'+storyImpact.ultraTarget+'"],.story-battle [data-infinity-target="'+storyImpact.ultraTarget+'"],.story-battle [data-duel-target="'+storyImpact.ultraTarget+'"]'),target=(main&&(main.closest('.ultrafragor-hit')||main.parentElement))||hits[0]||null;if(!target)return;played.add(storyImpact);
   if(typeof reducedMotion==='function'&&reducedMotion()){sfx();return;}run(actor,target,hits.filter(h=>h!==target));}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"aizen-ultrafragor.js");}
/* garp-galaxy.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
  const fxN=n=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760?Math.ceil(n*.55):n;}catch{return n;}};
 if(typeof document==='undefined')return;
 const played=new WeakSet();let audio=null;
 function sfx(){try{if(typeof state!=='undefined'&&state.sound===false)return;audio=audio||new Audio('assets/garp-galaxy-impact-v3.mp3');const a=audio.cloneNode();a.volume=.5;a.play().catch(()=>{});}catch{}}
  
  
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
  
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('ggLayer')||document.createElement('div');L.id='ggLayer';L.className='gg-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 function el(cls,css,tag='i'){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;layer().append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 
 function starfield(W,H){const s=[];for(let i=0;i<fxN(150);i++){const c=Math.random()<.12?['#ffd27a','#9fc6ff','#ff9fd0'][i%3]:'#fff';s.push(`${Math.round(rnd(0,W))}px ${Math.round(rnd(0,H))}px 0 ${Math.random()<.15?1:0}px ${c}`);}return s.join(',');}
 function run(actor,target){const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),A=rect(actor),T=rect(target),arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena'),R=Math.max(T.w,T.h),W=innerWidth,H=innerHeight,HIT=4980*k,END=6650*k;
  const dx=T.cx-A.cx,dy=(T.cy+T.h*.5)-A.cy;
  
  go(el('gg-dark'),[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.5},{opacity:0}],{duration:END,easing:'ease-out'});
  go(el('gg-aura',`left:${A.cx}px;top:${A.cy}px;width:${A.w*2}px;height:${A.h*1.6}px`),[{transform:'translate(-50%,-50%) scale(.5)',opacity:0},{transform:'translate(-50%,-50%) scale(1.05)',opacity:1,offset:.55},{transform:'translate(-50%,-50%) scale(1.3)',opacity:0}],{duration:900*k,easing:'ease-out'});
  for(let i=0;i<fxN(12);i++){go(el('gg-rise',`left:${A.x+Math.random()*A.w}px;top:${A.y+A.h*rnd(.35,1)}px`),[{transform:'translateY(0) scaleY(.4)',opacity:0},{transform:`translateY(-${rnd(40,100)}px) scaleY(1)`,opacity:1,offset:.5},{transform:`translateY(-${rnd(120,180)}px) scaleY(.5)`,opacity:0}],{duration:rnd(420,640)*k,delay:rnd(0,380)*k,easing:'ease-out'});}
  
  const space=el('gg-space');go(space,[{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.78},{opacity:0}],{duration:1750*k,delay:200*k,easing:'ease-in-out'});
  const stars=el('gg-stars',`box-shadow:${starfield(W,H)}`);go(stars,[{transform:'scale(1)',opacity:0},{transform:'scale(1.04)',opacity:1,offset:.15},{transform:'scale(1.18)',opacity:1,offset:.8},{transform:'scale(1.25)',opacity:0}],{duration:1750*k,delay:200*k,easing:'linear'});
  for(let i=0;i<3;i++){const gx=W*[.2,.72,.5][i],gy=H*[.3,.62,.18][i],sz=Math.min(W,H)*rnd(.18,.3);go(el('gg-galaxy',`left:${gx}px;top:${gy}px;width:${sz}px;height:${sz*.45}px;--rot:${rnd(-40,40)}deg`),[{transform:`translate(-50%,-50%) rotate(var(--rot)) scale(.6)`,opacity:0},{transform:`translate(-50%,-50%) rotate(calc(var(--rot) + 8deg)) scale(1)`,opacity:.9,offset:.3},{transform:`translate(-50%,-50%) rotate(calc(var(--rot) + 20deg)) scale(1.2)`,opacity:0}],{duration:1550*k,delay:(250+i*90)*k,easing:'ease-out'});}
  for(let i=0;i<5;i++){const fx=i===0?W/2:rnd(W*.1,W*.9),fy=i===0?H/2:rnd(H*.15,H*.85),sz=i===0?Math.min(W,H)*.55:rnd(60,150);go(el('gg-flare',`left:${fx}px;top:${fy}px;width:${sz}px;height:${sz}px`),[{transform:'translate(-50%,-50%) scale(0) rotate(0)',opacity:0},{transform:'translate(-50%,-50%) scale(1) rotate(8deg)',opacity:1,offset:.35},{transform:'translate(-50%,-50%) scale(.4) rotate(18deg)',opacity:0}],{duration:rnd(600,800)*k,delay:(300+i*260)*k,easing:'cubic-bezier(.2,.8,.3,1)'});}
  for(let i=0;i<fxN(9);i++){const ang=rnd(-60,-25)+(i%2?180:0),thick=rnd(3,i<3?26:9),y=rnd(-H*.2,H*1.2);go(el('gg-beam'+(i%3===0?' is-red':''),`left:${-W*.2}px;top:${y}px;width:${W*1.6}px;height:${thick}px;--a:${ang}deg`),[{transform:'rotate(var(--a)) scaleX(0)',opacity:0},{transform:'rotate(var(--a)) scaleX(1)',opacity:1,offset:.3},{transform:'rotate(var(--a)) scaleX(1) translateY(10px)',opacity:0}],{duration:rnd(380,560)*k,delay:(1150+i*80)*k,easing:'cubic-bezier(.2,.8,.3,1)'});}
  const word=(text,cls,delay,dur)=>go(el('gg-word '+cls,'', 'b'),[{transform:'translate(-50%,-50%) scale(1.25)',opacity:0,letterSpacing:'.5em'},{transform:'translate(-50%,-50%) scale(1)',opacity:1,letterSpacing:'.18em',offset:.2},{transform:'translate(-50%,-50%) scale(.98)',opacity:1,offset:.75},{transform:'translate(-50%,-50%) scale(1.06)',opacity:0}],{duration:dur*k,delay:delay*k,easing:'ease-out'}).effect.target.textContent=text;
  word('GALAXY…','is-galaxy',150,1600);word('…IMPACT !','is-impact',1750,3200);
  
  const art=(actor.querySelector('img')?.currentSrc||actor.querySelector('img')?.src||'').replace(/"/g,'%22');
  if(art){const ci=el('gg-cutin',`--art:url("${art}")`);go(ci,[{transform:'translateX(-110%) skewX(-12deg)',opacity:1},{transform:'translateX(0) skewX(-12deg)',opacity:1,offset:.18},{transform:'translateX(3%) skewX(-12deg)',opacity:1,offset:.78},{transform:'translateX(110%) skewX(-12deg)',opacity:0}],{duration:1150*k,delay:60*k,easing:'cubic-bezier(.2,.8,.3,1)'});
   const ci2=el('gg-cutin2',`--art:url("${art}")`);go(ci2,[{transform:'translate(-50%,-50%) scale(.55)',opacity:0,filter:'brightness(1)'},{transform:'translate(-50%,-50%) scale(1)',opacity:1,filter:'brightness(1.15)',offset:.2},{transform:'translate(-50%,-50%) scale(1.5)',opacity:1,filter:'brightness(1.8)',offset:.85},{transform:'translate(-50%,-50%) scale(2.4)',opacity:0,filter:'brightness(3)'}],{duration:(HIT-1800*k)+60*k,delay:1800*k,easing:'cubic-bezier(.5,0,.9,.6)'});}
  
  go(el('gg-speed'),[{transform:'translate(-50%,-50%) rotate(0deg) scale(1.1)',opacity:0},{transform:'translate(-50%,-50%) rotate(4deg) scale(1)',opacity:.9,offset:.15},{transform:'translate(-50%,-50%) rotate(9deg) scale(.92)',opacity:.9,offset:.85},{transform:'translate(-50%,-50%) rotate(12deg) scale(.85)',opacity:0}],{duration:(HIT-1750*k),delay:1750*k,easing:'linear'});
  go(el('gg-speed is-gold'),[{transform:'translate(-50%,-50%) rotate(3deg) scale(1.2)',opacity:0},{transform:'translate(-50%,-50%) rotate(-3deg) scale(1)',opacity:.7,offset:.2},{transform:'translate(-50%,-50%) rotate(-8deg) scale(.9)',opacity:0}],{duration:(HIT-3000*k),delay:3000*k,easing:'linear'});
  
  go(el('gg-nebula',`left:${W/2}px;top:${H/2}px;width:${Math.max(W,H)*1.1}px;height:${Math.max(W,H)*1.1}px`),[{transform:'translate(-50%,-50%) rotate(0) scale(.9)',opacity:0},{transform:'translate(-50%,-50%) rotate(25deg) scale(1)',opacity:.75,offset:.3},{transform:'translate(-50%,-50%) rotate(60deg) scale(1.1)',opacity:0}],{duration:1750*k,delay:200*k,easing:'ease-in-out'});
  for(let i=0;i<3;i++){const sx=rnd(-W*.1,W*.3),sy=rnd(-H*.1,H*.3),ex=T.cx,ey=T.cy,cang=Math.atan2(ey-sy,ex-sx)*180/Math.PI,cl=Math.hypot(ex-sx,ey-sy);go(el('gg-comet',`left:${sx}px;top:${sy}px;width:${cl}px;--a:${cang}deg`),[{transform:'rotate(var(--a)) scaleX(0)',opacity:0},{transform:'rotate(var(--a)) scaleX(1)',opacity:1,offset:.5},{transform:'rotate(var(--a)) scaleX(1) translateX(30%)',opacity:0}],{duration:520*k,delay:(900+i*220)*k,easing:'cubic-bezier(.4,0,.6,1)'});}
  
  actor.classList.add('gg-actor');
  const an=actor.animate([
   {transform:'none',filter:'none',offset:0},
   {transform:'translateY(6px) scale(.96)',filter:'drop-shadow(0 0 18px #ffb12e) brightness(1.15)',offset:0.075},
   {transform:'translateY(10px) scale(.94) rotate(-2deg)',filter:'drop-shadow(0 0 30px #ffd66b) brightness(1.3)',offset:0.681},
   {transform:`translate(${dx*.9}px,${dy*.9}px) scale(1.16) rotate(2deg)`,filter:'drop-shadow(0 0 40px #fff6d0) brightness(1.8)',offset:0.74},
   {transform:`translate(${dx*.9}px,${dy*.9}px) scale(1.16) rotate(2deg)`,filter:'drop-shadow(0 0 40px #fff) brightness(2)',offset:0.767},
   {transform:`translate(${dx*.72}px,${dy*.72}px) scale(1.06)`,filter:'drop-shadow(0 0 24px #ffb12e)',offset:0.827},
   {transform:`translate(${dx*.68}px,${dy*.68}px) scale(1.05)`,filter:'drop-shadow(0 0 16px #ff8a1e)',offset:0.902},
   {transform:'none',filter:'none',offset:1}],{duration:END,easing:'linear'});
  an.onfinish=an.oncancel=()=>actor.classList.remove('gg-actor');
  

  {const img=actor.querySelector('img');if(img&&img.currentSrc||img?.src){const ghost=el('gg-ghost',`left:${A.x}px;top:${A.y}px;width:${A.w}px;height:${A.h}px;background-image:url("${String(img.currentSrc||img.src).replace(/"/g,'%22')}")`);const fr=an.effect.getKeyframes().map(f=>({transform:f.transform,filter:f.filter,offset:f.offset,opacity:1}));fr[0].opacity=0;fr.splice(1,0,{opacity:1,offset:.02,transform:fr[0].transform,filter:fr[0].filter});fr[fr.length-1].opacity=0;go(ghost,fr,{duration:END,easing:'linear'});}}
  sfx();
  
  const ang=Math.atan2(dy,dx)*180/Math.PI,len=Math.hypot(dx,dy);
  for(let i=0;i<fxN(8);i++)go(el('gg-streak',`left:${A.cx+rnd(-A.w*.4,A.w*.4)}px;top:${A.cy+rnd(-A.h*.3,A.h*.3)}px;width:${len*rnd(.6,1)}px`),[{transform:`rotate(${ang}deg) scaleX(0)`,opacity:0},{transform:`rotate(${ang}deg) scaleX(1)`,opacity:1,offset:.45},{transform:`rotate(${ang}deg) scaleX(1) translateX(${len*.3}px)`,opacity:0}],{duration:420*k,delay:(HIT-500*k)+rnd(0,140)*k,easing:'ease-out'});
  
  go(el('gg-glow'),[{opacity:0},{opacity:.35,offset:.45},{opacity:.9,offset:.92},{opacity:0}],{duration:HIT-1750*k+120*k,delay:1750*k,easing:'ease-in'});
  for(let i=0;i<fxN(8);i++){const a2=rnd(-60,-25)+(i%2?180:0);go(el('gg-beam'+(i%3===1?' is-red':''),`left:${-W*.2}px;top:${rnd(-H*.2,H*1.2)}px;width:${W*1.6}px;height:${rnd(3,14)}px;--a:${a2}deg`),[{transform:'rotate(var(--a)) scaleX(0)',opacity:0},{transform:'rotate(var(--a)) scaleX(1)',opacity:1,offset:.3},{transform:'rotate(var(--a)) scaleX(1) translateY(10px)',opacity:0}],{duration:rnd(380,520)*k,delay:(2000+i*350)*k,easing:'cubic-bezier(.2,.8,.3,1)'});}
  
  go(el('gg-white'),[{opacity:0},{opacity:1,offset:.08},{opacity:.9,offset:.3},{opacity:0}],{duration:620*k,delay:HIT,easing:'ease-out'});
  go(el('gg-sun',`left:${T.cx}px;top:${T.cy}px;width:${R*1.5}px;height:${R*1.5}px`),[{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.18},{transform:'translate(-50%,-50%) scale(1.15)',opacity:.9,offset:.55},{transform:'translate(-50%,-50%) scale(1.5)',opacity:0}],{duration:1400*k,delay:HIT+60*k,easing:'cubic-bezier(.1,.8,.3,1)'});
  go(el('gg-saturn',`left:${T.cx}px;top:${T.cy}px;width:${R*3.2}px;height:${R*3.2}px`),[{transform:'translate(-50%,-50%) rotate(-14deg) scaleY(.22) scale(.2)',opacity:0},{transform:'translate(-50%,-50%) rotate(-14deg) scaleY(.22) scale(1)',opacity:1,offset:.25},{transform:'translate(-50%,-50%) rotate(-14deg) scaleY(.22) scale(1.6)',opacity:0}],{duration:1300*k,delay:HIT+120*k,easing:'cubic-bezier(.1,.8,.3,1)'});
  go(el('gg-pillar',`left:${T.cx}px;bottom:${H-T.cy-T.h*.45}px;width:${T.w*.55}px;height:${H*1.1}px`),[{transform:'translateX(-50%) scaleX(.15) scaleY(0)',opacity:0},{transform:'translateX(-50%) scaleX(1) scaleY(1)',opacity:1,offset:.18},{transform:'translateX(-50%) scaleX(.7) scaleY(1)',opacity:.9,offset:.55},{transform:'translateX(-50%) scaleX(.1) scaleY(1)',opacity:0}],{duration:1500*k,delay:HIT+80*k,easing:'ease-out'});
  for(let i=0;i<3;i++)go(el('gg-ring'+(i===1?' thick':''),`left:${T.cx}px;top:${T.cy+T.h*.25}px;width:${R*2}px;height:${R*2}px`),[{transform:'translate(-50%,-50%) scaleY(.3) scale(.15)',opacity:0},{transform:'translate(-50%,-50%) scaleY(.3) scale(1)',opacity:1,offset:.2},{transform:`translate(-50%,-50%) scaleY(.3) scale(${3.4+i})`,opacity:0}],{duration:(1100+i*200)*k,delay:HIT+(140+i*170)*k,easing:'cubic-bezier(.15,.7,.3,1)'});
  go(el('gg-dome',`left:${T.cx}px;top:${T.cy+T.h*.35}px;width:${R*2.4}px;height:${R*1.6}px`),[{transform:'translate(-50%,-100%) scale(.2)',opacity:0},{transform:'translate(-50%,-100%) scale(1)',opacity:1,offset:.25},{transform:'translate(-50%,-100%) scale(1.25)',opacity:0}],{duration:1300*k,delay:HIT+260*k,easing:'ease-out'});
  for(let i=0;i<fxN(10);i++){const a=rnd(-Math.PI,Math.PI),d=rnd(R*.7,R*1.8);go(el('gg-dust',`left:${T.cx}px;top:${T.cy+T.h*.3}px;width:${rnd(R*.4,R*.8)}px;height:${rnd(R*.25,R*.45)}px`),[{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:`translate(-50%,-50%) translate(${Math.cos(a)*d*.5}px,${Math.sin(a)*d*.15}px) scale(1)`,opacity:.85,offset:.25},{transform:`translate(-50%,-50%) translate(${Math.cos(a)*d}px,${Math.sin(a)*d*.25-R*.3}px) scale(1.6)`,opacity:0}],{duration:rnd(1400,2000)*k,delay:HIT+rnd(80,200)*k,easing:'cubic-bezier(.1,.7,.3,1)'});}
  for(let i=0;i<fxN(18);i++){const a=rnd(-Math.PI,0),d=rnd(R*.6,R*2),sz=rnd(6,18),vx=Math.cos(a)*d,up=Math.abs(Math.sin(a))*d*rnd(.8,1.3);go(el('gg-rock',`left:${T.cx}px;top:${T.cy+T.h*.2}px;width:${sz}px;height:${sz*rnd(.7,1)}px`),[{transform:'translate(-50%,-50%) rotate(0)',opacity:1},{transform:`translate(-50%,-50%) translate(${vx*.5}px,${-up}px) rotate(${rnd(-300,300)}deg)`,opacity:1,offset:.45},{transform:`translate(-50%,-50%) translate(${vx}px,${R*rnd(.2,.6)}px) rotate(${rnd(-600,600)}deg)`,opacity:0}],{duration:rnd(1000,1500)*k,delay:HIT+rnd(0,100)*k,easing:'cubic-bezier(.25,.4,.6,1)'});}
  for(let i=0;i<fxN(22);i++)go(el('gg-ember',`left:${T.cx+rnd(-R,R)}px;top:${T.cy+rnd(-R*.3,R*.4)}px`),[{transform:'translateY(0) scale(1)',opacity:0},{transform:`translate(${rnd(-20,20)}px,-${rnd(30,80)}px) scale(1)`,opacity:1,offset:.3},{transform:`translate(${rnd(-40,40)}px,-${rnd(120,220)}px) scale(.3)`,opacity:0}],{duration:rnd(900,1500)*k,delay:HIT+rnd(250,750)*k,easing:'ease-out'});
  
  for(let i=0;i<4;i++){const h=H*rnd(.55,.95),pts=[];let x=0;for(let y=0;y<=h;y+=h/9){pts.push(x.toFixed(1)+','+(-y).toFixed(1));x+=rnd(-T.w*.18,T.w*.18);}const bolt=el('gg-bolt',`left:${T.cx+rnd(-T.w*.2,T.w*.2)}px;top:${T.cy+T.h*.3}px`);bolt.innerHTML=`<svg width="1" height="1"><polyline points="${pts.join(' ')}"/></svg>`;go(bolt,[{opacity:0},{opacity:1,offset:.1},{opacity:.2,offset:.25},{opacity:1,offset:.4},{opacity:0,offset:.55},{opacity:.8,offset:.7},{opacity:0}],{duration:rnd(520,760)*k,delay:HIT+rnd(120,500)*k,easing:'steps(1,end)'});}
  go(el('gg-bands',`top:${T.cy+T.h*.15}px;height:${R*.7}px`),[{transform:'translateY(-50%) scaleX(.05) scaleY(.4)',opacity:0},{transform:'translateY(-50%) scaleX(1) scaleY(1)',opacity:1,offset:.25},{transform:'translateY(-50%) scaleX(1.1) scaleY(.15)',opacity:0}],{duration:1100*k,delay:HIT+420*k,easing:'cubic-bezier(.15,.7,.3,1)'});
  go(el('gg-ring huge',`left:${T.cx}px;top:${T.cy+T.h*.25}px;width:${Math.max(W,H)}px;height:${Math.max(W,H)}px`),[{transform:'translate(-50%,-50%) scaleY(.32) scale(.1)',opacity:0},{transform:'translate(-50%,-50%) scaleY(.32) scale(.6)',opacity:1,offset:.25},{transform:'translate(-50%,-50%) scaleY(.32) scale(2.2)',opacity:0}],{duration:1500*k,delay:HIT+380*k,easing:'cubic-bezier(.15,.7,.3,1)'});
  go(el('gg-tint'),[{opacity:0},{opacity:.55,offset:.15},{opacity:0}],{duration:1500*k,delay:HIT+300*k,easing:'ease-out'});
  
  for(let i=0;i<fxN(6);i++)go(el('gg-smoke',`left:${T.cx+rnd(-R*.8,R*.8)}px;top:${T.cy+T.h*.3}px;width:${rnd(R*.6,R*1.1)}px;height:${rnd(R*.5,R*.8)}px`),[{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:`translate(-50%,-70%) translate(${rnd(-30,30)}px,-${rnd(20,50)}px) scale(1)`,opacity:.7,offset:.3},{transform:`translate(-50%,-90%) translate(${rnd(-60,60)}px,-${rnd(80,140)}px) scale(1.5)`,opacity:0}],{duration:rnd(1400,1700)*k,delay:HIT+rnd(300,600)*k,easing:'ease-out'});
  
  setTimeout(()=>{arena?.animate([{transform:'scale(1)'},{transform:'scale(1.05)',offset:.12},{transform:'scale(1)'}],{duration:600*k,easing:'ease-out',composite:'add'});arena?.classList.add('gg-shake');target.classList.add('gg-struck');document.body.classList.add('gg-hitstop');setTimeout(()=>document.body.classList.remove('gg-hitstop'),140*k);setTimeout(()=>{arena?.classList.remove('gg-shake');target.classList.remove('gg-struck');},760*k);},HIT);}
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||storyImpact.action!=='galaxy'||played.has(storyImpact)||typeof storyAnimating==='undefined'||!storyAnimating)return;const actor=document.querySelector('.uses-galaxy');if(!actor)return;
   const main=document.querySelector('.story-battle [data-story-target="'+storyImpact.galaxyTarget+'"],.story-battle [data-infinity-target="'+storyImpact.galaxyTarget+'"],.story-battle [data-duel-target="'+storyImpact.galaxyTarget+'"]'),target=(main&&(main.closest('.galaxy-hit')||main.parentElement))||document.querySelector('.galaxy-hit');if(!target)return;played.add(storyImpact);
   if(typeof reducedMotion==='function'&&reducedMotion()){sfx();return;}run(actor,target);}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"garp-galaxy.js");}
/* boros-cannon.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const fxN=n=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760?Math.ceil(n*.55):n;}catch{return n;}};
 const played=new WeakSet();
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('bcLayer')||document.createElement('div');L.id='bcLayer';L.className='bc-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 function el(cls,css,tag='i'){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;layer().append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 
 const SFX={};function sfx(name){try{if(typeof state!=='undefined'&&state.sound===false)return;SFX[name]=SFX[name]||new Audio('assets/boros-meteoric-'+name+'.mp3');const a=SFX[name].cloneNode();a.volume=.5;a.play().catch(()=>{});}catch{}}
 function speed(){return 1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1);}
 function shake(arena,k,ms=700){if(!arena)return;arena.classList.add('bc-shake');setTimeout(()=>arena.classList.remove('bc-shake'),ms*k);}

 
 
 function energyBeam(ox,oy,len,width,ang,dur){const dpr=Math.min(2,devicePixelRatio||1),pad=width*.35,H=width+pad*2,cv=document.createElement('canvas');cv.className='bc-energy-beam';const PX=width*.7;cv.width=Math.ceil((len+PX)*dpr);cv.height=Math.ceil(H*dpr);
  cv.style.cssText=`left:${ox}px;top:${oy}px;width:${len+PX}px;height:${H}px;margin:${-H/2}px 0 0 ${-PX}px;transform-origin:${PX}px 50%;transform:rotate(${ang}deg);opacity:1`;layer().append(cv);
  const g=cv.getContext('2d');g.scale(dpr,dpr);g.translate(PX,0);const mid=H/2,t0=performance.now(),ph0=Math.random()*100;
  const streaks=Array.from({length:fxN(46)},()=>({v:Math.random()*2-1,sp:rnd(1.4,3.2),off:Math.random(),l:rnd(.06,.2),w:rnd(1,3)})),rings=Array.from({length:5},(_,i)=>({off:i/5}));
  let bolts=[],boltAt=0;
  
  const half=(x,side,ph,scale)=>{const u=x/len,flare=1-Math.pow(1-Math.min(1,u/.14),2.2);return (width/2)*scale*flare*(1+.05*Math.sin(x*.045-ph*1.7+side*1.3)+.035*Math.sin(x*.11-ph*2.9+side*4)+.02*Math.sin(x*.27-ph*4.1));};
  const shape=(vis,ph,scale)=>{g.beginPath();g.moveTo(0,mid);for(let x=0;x<=vis;x+=6)g.lineTo(x,mid-half(x,1,ph,scale));for(let x=vis;x>=0;x-=6)g.lineTo(x,mid+half(x,-1,ph,scale));g.closePath();};
  function frame(now){const t=(now-t0)/dur;if(t>=1||!cv.isConnected){cv.remove();return;}
   const grow=Math.min(1,t/.13),vis=len*(1-Math.pow(1-grow,3)),thin=t<.72?1:Math.max(0,1-(t-.72)/.28),sc=(.55+.45*Math.min(1,t/.2))*(.25+.75*thin),ph=ph0+now/90;g.clearRect(-PX,0,len+PX,H);g.globalAlpha=Math.min(1,thin*1.6);g.globalCompositeOperation='lighter';
   
   g.save();g.shadowColor='#1e6bff';g.shadowBlur=34;shape(vis,ph,1.08*sc);g.fillStyle='rgba(30,90,255,.55)';g.fill();g.restore();
   shape(vis,ph+3,sc);let gr=g.createLinearGradient(0,mid-width/2*sc,0,mid+width/2*sc);gr.addColorStop(0,'rgba(40,120,255,.0)');gr.addColorStop(.12,'rgba(60,170,255,.85)');gr.addColorStop(.3,'rgba(120,235,255,.95)');gr.addColorStop(.5,'#ffffff');gr.addColorStop(.7,'rgba(120,235,255,.95)');gr.addColorStop(.88,'rgba(60,170,255,.85)');gr.addColorStop(1,'rgba(40,120,255,0)');g.fillStyle=gr;g.fill();
   shape(vis,ph*1.6+7,.42*sc);g.fillStyle='rgba(255,255,255,.95)';g.fill();
   
   g.save();shape(vis,ph,sc);g.clip();for(const s of streaks){const x=((s.off+(now-t0)/1000*s.sp)%1)*len,y=mid+s.v*half(Math.max(20,x),1,ph,sc)*.92;if(x>vis)continue;g.strokeStyle=Math.abs(s.v)<.45?'rgba(255,255,255,.9)':'rgba(170,240,255,.8)';g.lineWidth=s.w;g.beginPath();g.moveTo(x,y);g.lineTo(Math.max(0,x-len*s.l),y);g.stroke();}g.restore();
   
   for(const r of rings){const u=(r.off+(now-t0)/1000*1.1)%1,x=u*len;if(x>vis||u<.04)continue;const ry=half(x,1,ph,sc)*1.22,rx=Math.max(4,ry*.16);g.strokeStyle='rgba(190,245,255,'+(.75*(1-u))+')';g.lineWidth=3*(1-u)+1;g.beginPath();g.ellipse(x,mid,rx,ry,0,0,7);g.stroke();}
   
   if(now>boltAt){boltAt=now+70;bolts=Array.from({length:fxN(6)},()=>{const side=Math.random()<.5?1:-1,x0=rnd(.05,.85)*vis,n=7,pts=[];for(let j=0;j<=n;j++){const x=x0+j*rnd(14,34);pts.push([x,mid-side*(half(Math.min(len,x),side,ph,sc)*rnd(.95,1.35))+rnd(-8,8)]);}return pts;});}
   g.strokeStyle='rgba(220,250,255,.95)';g.lineWidth=1.8;g.shadowColor='#5fd0ff';g.shadowBlur=10;for(const b of bolts){g.beginPath();b.forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();}g.shadowBlur=0;
   
   const mz=g.createRadialGradient(0,mid,0,0,mid,width*.55*sc);mz.addColorStop(0,'#fff');mz.addColorStop(.35,'rgba(150,235,255,.9)');mz.addColorStop(1,'rgba(40,120,255,0)');g.fillStyle=mz;g.beginPath();g.arc(0,mid,width*.55*sc,0,7);g.fill();
   g.globalCompositeOperation='source-over';requestAnimationFrame(frame);}
  requestAnimationFrame(frame);}

 function cannon(actor,targets,burst){sfx('cannon');const k=speed(),A=rect(actor),W=innerWidth,H=innerHeight,HIT=2600*k,arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena');
  const rs=targets.map(rect),row=rs.length?{cx:rs.reduce((n,r)=>n+r.cx,0)/rs.length,cy:rs.reduce((n,r)=>n+r.cy,0)/rs.length,w:Math.max(...rs.map(r=>r.x+r.w))-Math.min(...rs.map(r=>r.x)),h:Math.max(...rs.map(r=>r.h))}:{cx:W/2,cy:H*.25,w:W*.6,h:H*.2};
  const ox=A.cx,oy=A.cy-A.h*.1,ang=Math.atan2(row.cy-oy,row.cx-ox)*180/Math.PI,len=Math.hypot(W,H)*1.4,R=Math.min(A.w,A.h),thick=Math.max(row.w*.95,row.h*(burst?1.3:1.1),R*1.2);
  layer().classList.toggle('is-burst',!!burst);
  go(el('bc-dark'),[{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.8},{opacity:0}],{duration:4400*k,easing:'ease-in-out'});
  
  const t=el('bc-title','','div');t.innerHTML='<small>崩星咆哮砲</small><b>COLLAPSING STAR</b><b class="bc-t2">ROARING CANNON</b>'+(burst?'<em>METEORIC BURST · 200 % / 90 %</em>':'');go(t,[{opacity:0,transform:'translate(-50%,-50%) scale(1.3)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.12},{opacity:1,transform:'translate(-50%,-50%) scale(1.02)',offset:.7},{opacity:0,transform:'translate(-50%,-50%) scale(1.1)'}],{duration:2300*k,delay:150*k,easing:'ease-out'});
  
  const orb=el('bc-orb',`left:${ox}px;top:${oy}px;width:${R*1.6}px;height:${R*1.6}px`);go(orb,[{transform:'translate(-50%,-50%) scale(.05)',opacity:0},{transform:'translate(-50%,-50%) scale(.6)',opacity:1,offset:.3},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.85},{transform:'translate(-50%,-50%) scale(1.25)',opacity:1,offset:.93},{transform:'translate(-50%,-50%) scale(.4)',opacity:0}],{duration:HIT+500*k,delay:200*k,easing:'ease-in'});
  for(let i=0;i<4;i++)go(el('bc-ring',`left:${ox}px;top:${oy}px;width:${R*3}px;height:${R*3}px`),[{transform:'translate(-50%,-50%) scale(1.2)',opacity:0},{transform:'translate(-50%,-50%) scale(.9)',opacity:.9,offset:.3},{transform:'translate(-50%,-50%) scale(.1)',opacity:0}],{duration:620*k,delay:(450+i*430)*k,easing:'ease-in'});
  for(let i=0;i<fxN(36);i++){const a=rnd(0,Math.PI*2),d=rnd(R*1.4,R*3.2);go(el('bc-mote',`left:${ox}px;top:${oy}px`),[{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(1)`,opacity:0},{opacity:1,offset:.3},{transform:'translate(0,0) scale(.2)',opacity:0}],{duration:rnd(500,800)*k,delay:rnd(300,HIT/k-500)*k,easing:'ease-in'});}
  for(let i=0;i<fxN(6);i++){const a=rnd(0,360);go(el('bc-arc',`left:${ox}px;top:${oy}px;width:${R*rnd(1.2,2)}px;--a:${a}deg`),[{opacity:0},{opacity:1,offset:.1},{opacity:0,offset:.3},{opacity:1,offset:.5},{opacity:0}],{duration:rnd(300,500)*k,delay:rnd(900,HIT/k-300)*k,easing:'steps(1,end)'});}
  
  setTimeout(()=>energyBeam(ox,oy,Math.hypot(W,H),thick,ang,1650*k),HIT-220*k);
  go(el('bc-muzzle',`left:${ox}px;top:${oy}px;width:${R*2.4}px;height:${R*2.4}px`),[{transform:'translate(-50%,-50%) scale(.3)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.15},{transform:'translate(-50%,-50%) scale(1.3)',opacity:0}],{duration:1300*k,delay:HIT-200*k,easing:'ease-out'});
  
  go(el('bc-flash'),[{opacity:0},{opacity:.7,offset:.08},{opacity:0}],{duration:700*k,delay:HIT,easing:'ease-out'});
  rs.forEach((r,i)=>{go(el('bc-blast',`left:${r.cx}px;top:${r.cy}px;width:${Math.max(r.w,r.h)*1.6}px;height:${Math.max(r.w,r.h)*1.6}px`),[{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.2},{transform:'translate(-50%,-50%) scale(1.5)',opacity:0}],{duration:1100*k,delay:HIT+i*60*k,easing:'ease-out'});
   for(let j=0;j<fxN(4);j++)go(el('bc-smoke',`left:${r.cx+rnd(-r.w*.4,r.w*.4)}px;top:${r.cy+rnd(-r.h*.2,r.h*.3)}px;width:${r.w*rnd(.6,1)}px;height:${r.w*rnd(.5,.8)}px`),[{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:`translate(-50%,-60%) translate(${rnd(-20,20)}px,-${rnd(10,30)}px) scale(1)`,opacity:.7,offset:.3},{transform:`translate(-50%,-80%) translate(${rnd(-40,40)}px,-${rnd(50,90)}px) scale(1.4)`,opacity:0}],{duration:rnd(1200,1500)*k,delay:HIT+rnd(200,500)*k,easing:'ease-out'});});
  setTimeout(()=>{shake(arena,k,800);targets.forEach(t=>t.classList.add('bc-struck'));setTimeout(()=>targets.forEach(t=>t.classList.remove('bc-struck')),800*k);},HIT);
  setTimeout(()=>layer().classList.remove('is-burst'),4600*k);}

 
 
 
 
 let holdStyle=null;
 function holdOldImage(actor){const id=actor.dataset.fighterId||actor.closest('[data-fighter-id]')?.dataset.fighterId;if(id===undefined)return;let old='';try{let c=typeof cardById==='function'?cardById(Number(id)):null; if(!/boros/i.test(String(c?.name||''))&&typeof cards!=='undefined')c=cards.find(x=>/^boros second form$/i.test(String(x.name||'').trim()))||null;old=c?.image||'';}catch{}
  if(!holdStyle){holdStyle=document.createElement('style');document.head.append(holdStyle);}const sel='.story-battle [data-fighter-id="'+CSS.escape(String(id))+'"]';
  holdStyle.textContent=(old?sel+' img{content:url("'+old.replace(/["\\]/g,'')+'")}':sel+' img{opacity:0}')+sel+' img{filter:brightness(.45) saturate(.4)}';}
 function showNewImage(){if(holdStyle)holdStyle.textContent='';}
 function meteoric(actor,heal,delay=0){if(delay>0){actor.classList.add('bc-rising');holdOldImage(actor);setTimeout(()=>{if(actor.isConnected)meteoric(actor,heal);else{actor.classList.remove('bc-rising');showNewImage(actor);}},delay);return;}
  sfx('rise');
  const k=speed(),A=rect(actor),R=Math.max(A.w,A.h),FLASH=1500*k,arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena');actor.classList.add('bc-rising');
  go(el('bc-dark is-violet'),[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.8},{opacity:0}],{duration:3400*k,easing:'ease-in-out'});
  
  const domeW=R*1.35,ball=el('bc-ball',`left:${A.cx}px;top:${A.cy}px;width:${domeW}px;height:${domeW}px`);
  go(ball,[{transform:'translate(-50%,-50%) scale(.15)',opacity:0},{transform:'translate(-50%,-50%) scale(.75)',opacity:1,offset:.25},{transform:'translate(-50%,-50%) scale(.95)',opacity:1,offset:.5},{transform:'translate(-50%,-50%) scale(.88)',opacity:1,offset:.62},{transform:'translate(-50%,-50%) scale(1.02)',opacity:1,offset:.78},{transform:'translate(-50%,-50%) scale(.96)',opacity:1,offset:.9},{transform:'translate(-50%,-50%) scale(1.25)',opacity:0}],{duration:FLASH+250*k,easing:'ease-out'});
  go(el('bc-ball-rim',`left:${A.cx}px;top:${A.cy}px;width:${domeW}px;height:${domeW}px`),[{transform:'translate(-50%,-50%) scale(.15)',opacity:0},{transform:'translate(-50%,-50%) scale(.75)',opacity:1,offset:.25},{transform:'translate(-50%,-50%) scale(.95)',opacity:1,offset:.5},{transform:'translate(-50%,-50%) scale(.88)',opacity:1,offset:.62},{transform:'translate(-50%,-50%) scale(1.02)',opacity:1,offset:.78},{transform:'translate(-50%,-50%) scale(.96)',opacity:1,offset:.9},{transform:'translate(-50%,-50%) scale(1.25)',opacity:0}],{duration:FLASH+250*k,easing:'ease-out'});
  for(let i=0;i<fxN(24);i++){const a=rnd(0,Math.PI*2),d=domeW*rnd(.7,1.2);go(el('bc-mote is-pink',`left:${A.cx}px;top:${A.cy}px`),[{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px)`,opacity:0},{opacity:1,offset:.3},{transform:`translate(${Math.cos(a)*domeW*.45}px,${Math.sin(a)*domeW*.45}px) scale(.3)`,opacity:0}],{duration:rnd(450,700)*k,delay:rnd(200,FLASH/k-400)*k,easing:'ease-in'});}
  
  for(let i=0;i<fxN(5);i++){const x0=A.cx+rnd(-domeW*.6,domeW*.6),y0=A.y-R*rnd(.3,.7),x1=A.cx+rnd(-domeW*.3,domeW*.3),y1=A.cy-domeW*.45;let pts=`${x0},${y0}`;for(let j=1;j<=6;j++){const t=j/6;pts+=` ${x0+(x1-x0)*t+rnd(-R*.12,R*.12)},${y0+(y1-y0)*t}`;}
   const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('class','bc-bolt');sv.setAttribute('width',innerWidth);sv.setAttribute('height',innerHeight);sv.innerHTML=`<polyline points="${pts}"/>`;layer().append(sv);
   go(sv,[{opacity:0},{opacity:1,offset:.05},{opacity:.2,offset:.3},{opacity:1,offset:.45},{opacity:0}],{duration:rnd(380,600)*k,delay:rnd(450,FLASH/k-200)*k,easing:'steps(1,end)'});}
  
  go(el('bc-flash is-violet'),[{opacity:0},{opacity:1,offset:.12},{opacity:0}],{duration:900*k,delay:FLASH-80*k,easing:'ease-out'});
  holdOldImage(actor);setTimeout(()=>{showNewImage(actor);actor.classList.remove('bc-rising');actor.classList.add('bc-risen');setTimeout(()=>actor.classList.remove('bc-risen'),1700*k);shake(arena,k,600);},FLASH);
  
  const spikes=fxN(26);for(let i=0;i<spikes;i++){const ang=(i/spikes)*360+rnd(-6,6),len=R*rnd(.55,1.05),w=R*rnd(.09,.16);
   go(el('bc-spike',`left:${A.cx}px;top:${A.cy}px;width:${w}px;height:${len}px;margin:${-len}px 0 0 ${-w/2}px;--a:${ang}deg`),[{transform:'rotate(var(--a)) scaleY(.1)',opacity:0},{transform:'rotate(var(--a)) scaleY(1.1)',opacity:1,offset:.18},{transform:'rotate(var(--a)) scaleY(.85)',opacity:.9,offset:.5},{transform:'rotate(var(--a)) scaleY(1)',opacity:1,offset:.75},{transform:'rotate(var(--a)) scaleY(.3)',opacity:0}],{duration:rnd(1300,1700)*k,delay:FLASH+rnd(0,160)*k,easing:'ease-out'});}
  go(el('bc-aura is-violet',`left:${A.cx}px;top:${A.cy}px;width:${R*1.5}px;height:${R*1.6}px`),[{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:'translate(-50%,-50%) scale(1.1)',opacity:1,offset:.2},{transform:'translate(-50%,-50%) scale(1)',opacity:.9,offset:.7},{transform:'translate(-50%,-50%) scale(1.3)',opacity:0}],{duration:1800*k,delay:FLASH,easing:'ease-out'});
  go(el('bc-shock is-violet',`left:${A.cx}px;top:${A.cy}px;width:${R*3.2}px;height:${R*3.2}px`),[{transform:'translate(-50%,-50%) scale(.1)',opacity:1},{transform:'translate(-50%,-50%) scale(1.3)',opacity:0}],{duration:900*k,delay:FLASH,easing:'ease-out'});
  const t=el('bc-title is-violet','','div');t.innerHTML='<small>流星の如き爆発</small><b>METEORIC</b><b class="bc-t2">BURST</b><em>Revient à la vie avec 40 % de ses PV</em>';go(t,[{opacity:0,transform:'translate(-50%,-50%) scale(1.3)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.15},{opacity:1,offset:.8},{opacity:0,transform:'translate(-50%,-50%) scale(1.08)'}],{duration:1900*k,delay:FLASH+100*k,easing:'ease-out'});}

 
 
 function flameCone(ox,oy,len,spread,ang,dur){const dpr=Math.min(2,devicePixelRatio||1),pad=spread*.4,H=spread+pad*2,PX=spread*.5,cv=document.createElement('canvas');cv.className='bc-flame-cone';cv.width=Math.ceil((len+PX)*dpr);cv.height=Math.ceil(H*dpr);
  cv.style.cssText=`left:${ox}px;top:${oy}px;width:${len+PX}px;height:${H}px;margin:${-H/2}px 0 0 ${-PX}px;transform-origin:${PX}px 50%;transform:rotate(${ang}deg);opacity:1`;layer().append(cv);
  const g=cv.getContext('2d');g.scale(dpr,dpr);g.translate(PX,0);const mid=H/2,t0=performance.now(),sd=Array.from({length:40},()=>Math.random());
  const streaks=Array.from({length:fxN(40)},()=>({v:Math.random()*2-1,sp:rnd(1.2,2.8),off:Math.random(),l:rnd(.05,.16),w:rnd(1,2.6)})),grains=Array.from({length:fxN(320)},()=>({u:Math.random(),v:Math.random()*2-1,s:rnd(.8,2.4),c:Math.random(),sp:rnd(.2,.7)})),embers=Array.from({length:fxN(60)},()=>({u:Math.random(),side:Math.random()<.5?1:-1,d:rnd(1,1.5),s:rnd(1,2.6),sp:rnd(.15,.5)}));
  let bolts=[],boltAt=0;
  
  const half=(x,side,ph,scale,flame)=>{const u=Math.max(0,x/len),base=Math.pow(u,.9)*spread/2*scale;if(!flame||u<.12)return base;const k=(u-.12)/.88,n1=9,n2=17,f1=((u*n1-ph*.55+(side>0?.0:.47))%1+1)%1,f2=((u*n2-ph*.9+(side>0?.31:.83))%1+1)%1,i1=Math.floor(u*n1-ph*.55+(side>0?0:.47)),a1=spread*.17*k*(.45+sd[((i1%40)+40)%40]);return base+flame*(a1*Math.pow(f1,2.4)+spread*.06*k*Math.pow(f2,2))-flame*a1*.25;};
  const shape=(vis,ph,scale,flame)=>{g.beginPath();g.moveTo(0,mid);for(let x=0;x<=vis;x+=3)g.lineTo(x,mid-half(x,1,ph,scale,flame));for(let x=vis;x>=0;x-=3)g.lineTo(x,mid+half(x,-1,ph,scale,flame));g.closePath();};
  function frame(now){const t=(now-t0)/dur;if(t>=1||!cv.isConnected){cv.remove();return;}
   const el=(now-t0)/1000,grow=Math.min(1,t/.16),vis=len*(1-Math.pow(1-grow,3)),thin=t<.72?1:Math.max(0,1-(t-.72)/.28),sc=(.5+.5*Math.min(1,t/.22))*(.3+.7*thin),ph=now/110;g.clearRect(-PX,0,len+PX,H);g.globalAlpha=Math.min(1,thin*1.6);g.globalCompositeOperation='lighter';
   
   g.save();g.shadowColor='#ff7a00';g.shadowBlur=30;shape(vis,ph,sc*1.04,1.15);g.fillStyle='rgba(255,120,0,.5)';g.fill();g.restore();
   g.globalCompositeOperation='source-over';shape(vis,ph,sc,1);let gr=g.createLinearGradient(0,0,len,0);gr.addColorStop(0,'rgba(255,225,160,.9)');gr.addColorStop(.35,'rgba(255,180,40,.85)');gr.addColorStop(1,'rgba(255,120,10,.85)');g.fillStyle=gr;g.fill();
   shape(vis,ph+.06,sc*.95,.86);gr=g.createLinearGradient(0,mid-spread/2*sc,0,mid+spread/2*sc);gr.addColorStop(0,'#ff86d6');gr.addColorStop(.22,'#ffc4ec');gr.addColorStop(.5,'#fff6fc');gr.addColorStop(.78,'#ffc4ec');gr.addColorStop(1,'#ff86d6');g.fillStyle=gr;g.fill();
   shape(vis,ph*1.4+2,sc*.5,.2);g.fillStyle='rgba(255,255,255,.92)';g.fill();g.globalCompositeOperation='lighter';
   
   g.save();shape(vis,ph,sc*.97,.6);g.clip();
   for(const s of streaks){const x=((s.off+el*s.sp)%1)*len;if(x>vis)continue;const y=mid+s.v*half(Math.max(12,x),1,ph,sc,0)*.9;g.strokeStyle=Math.abs(s.v)<.4?'rgba(255,255,255,.9)':'rgba(255,190,235,.75)';g.lineWidth=s.w;g.beginPath();g.moveTo(x,y);g.lineTo(Math.max(0,x-len*s.l),y);g.stroke();}
   g.globalCompositeOperation='source-over';for(const d of grains){const x=((d.u+el*d.sp)%1)*len;if(x>vis||x<len*.1)continue;const y=mid+d.v*half(x,1,ph,sc,0)*.96;g.fillStyle=d.c<.45?'rgba(255,70,180,.7)':d.c<.8?'rgba(255,140,40,.7)':'rgba(255,255,255,.95)';g.fillRect(x,y,d.s,d.s);}g.restore();g.globalCompositeOperation='lighter';
   
   shape(vis,ph,sc,1);g.lineWidth=1.6;g.strokeStyle='rgba(255,246,200,.9)';g.shadowColor='#ffb52a';g.shadowBlur=12;g.stroke();g.shadowBlur=0;
   
   for(let i=0;i<4;i++){const u=(i/4+el*1.0)%1,x=u*len;if(x>vis||u<.08)continue;const ry=half(x,1,ph,sc,0)*1.3,rx=Math.max(3,ry*.14);g.strokeStyle='rgba(255,200,240,'+(.7*(1-u))+')';g.lineWidth=2.5*(1-u)+1;g.beginPath();g.ellipse(x,mid,rx,ry,0,0,7);g.stroke();}
   
   if(now>boltAt){boltAt=now+70;bolts=Array.from({length:fxN(5)},()=>{const side=Math.random()<.5?1:-1,x0=rnd(.15,.8)*vis,pts=[];for(let j=0;j<=6;j++){const x=x0+j*rnd(12,30);pts.push([x,mid-side*(half(Math.min(len,x),side,ph,sc,1)*rnd(1,1.3))+rnd(-7,7)]);}return pts;});}
   g.strokeStyle='rgba(255,215,245,.95)';g.lineWidth=1.7;g.shadowColor='#ff4fd8';g.shadowBlur=10;for(const b of bolts){g.beginPath();b.forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();}g.shadowBlur=0;
   
   for(const e of embers){const u=(e.u+el*e.sp)%1,x=u*len;if(x>vis||u<.15)continue;const y=mid-e.side*half(x,e.side,ph,sc,1)*(e.d+((el*e.sp*3+e.u*7)%1)*.35);g.fillStyle='rgba(255,205,110,'+(.9*(1-u*.6))+')';g.fillRect(x,y,e.s,e.s);}
   
   const R0=spread*.2*(.6+.4*sc),tp=g.createRadialGradient(0,mid,0,0,mid,R0);tp.addColorStop(0,'#fff');tp.addColorStop(.3,'rgba(255,130,225,.95)');tp.addColorStop(1,'rgba(255,79,216,0)');g.fillStyle=tp;g.beginPath();g.arc(0,mid,R0,0,7);g.fill();
   g.globalCompositeOperation='source-over';requestAnimationFrame(frame);}
  requestAnimationFrame(frame);}

 
 
 function comet(actor,targets,main){const k=speed(),A=rect(actor),HIT=2600*k,W=innerWidth,arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena');
  const R=Math.max(A.w,A.h),rs=targets.map(rect).sort((p,q)=>p.cx-q.cx);if(!rs.length)return;
  sfx('burst');
  layer().classList.add('is-burst');
  go(el('bc-dark is-violet'),[{opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.85},{opacity:0}],{duration:4400*k,easing:'ease-in-out'});
  const t=el('bc-title is-violet','','div');t.innerHTML='<small>流星の如き爆発</small><b>METEORIC</b><b class="bc-t2">BURST</b><em>200 % sur la cible · 90 % sur les autres</em>';go(t,[{opacity:0,transform:'translate(-50%,-50%) scale(1.3)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.15},{opacity:1,offset:.7},{opacity:0,transform:'translate(-50%,-50%) scale(1.1)'}],{duration:1300*k,delay:0,easing:'ease-out'});
  
  const rowY=rs.reduce((n,r)=>n+r.cy,0)/rs.length,post={cx:Math.max(R*.55,rs[0].x-R*.7),cy:rowY},side={cx:Math.max(R*.6,rs[0].x-R*.9),cy:(A.cy+rs[0].cy)/2},far={cx:Math.min(W-R*.6,rs[rs.length-1].x+rs[rs.length-1].w+R*.8),cy:rowY+R*.1};
  
  const T0=300*k,DASH=120*k,STOP=110*k,steps=[];let tt=T0+150*k;steps.push({q:side,at:tt,hold:0});rs.forEach(r=>{tt+=DASH;steps.push({q:{cx:r.cx-r.w*.18,cy:r.cy+r.h*.05},at:tt,hold:STOP,hit:r});tt+=STOP;});tt+=DASH;steps.push({q:far,at:tt,hold:0});tt+=170*k;steps.push({q:post,at:tt,hold:0});const END=tt;
  
  const CONE=1150*k,FIRE=HIT-380*k,BACK=FIRE+CONE,TOT=BACK+320*k,P=(q,s=.9,r=0)=>`translate(${q.cx-A.cx}px,${q.cy-A.cy}px) scale(${s}) rotate(${r}deg)`,glow='brightness(1.5) drop-shadow(0 0 22px #ff4fd8)',kf=[{transform:'none',filter:'none',offset:0},{transform:'scale(1.08)',filter:'brightness(1.8) drop-shadow(0 0 24px #ff4fd8)',offset:T0/TOT}];
  steps.forEach(s=>{kf.push({transform:P(s.q,s.hit?1.02:.9,s.hit?8:0),filter:glow,offset:s.at/TOT,easing:s.hold?'linear':'cubic-bezier(.7,0,.9,.4)'});if(s.hold)kf.push({transform:P({cx:s.q.cx+R*.06,cy:s.q.cy},1.02,-4),filter:glow,offset:(s.at+s.hold)/TOT,easing:'cubic-bezier(.7,0,.9,.4)'});});
  kf.push({transform:P(post,1),filter:glow,offset:BACK/TOT,easing:'cubic-bezier(.3,0,.2,1)'},{transform:'none',filter:'none',offset:1});
  try{actor.animate(kf,{duration:TOT,easing:'linear'});}catch{}
  
  const src=actor.querySelector('img')?.currentSrc||actor.querySelector('img')?.src||'',pts=[{q:{cx:A.cx,cy:A.cy},at:T0,hold:0},...steps];
  for(let i=0;i<pts.length-1;i++){const p0=pts[i].q,p1=pts[i+1].q,t0=pts[i].at+(pts[i].hold||0),dur=pts[i+1].at-t0,dx=p1.cx-p0.cx,dy=p1.cy-p0.cy,len=Math.hypot(dx,dy);if(len<4)continue;const a=Math.atan2(dy,dx)*180/Math.PI;
   go(el('bc-trail',`left:${p0.cx}px;top:${p0.cy}px;width:${len}px;height:${R*.5}px;--ang:${a}deg`),[{transform:'rotate(var(--ang)) translateY(-50%) scaleX(0)',opacity:1},{transform:'rotate(var(--ang)) translateY(-50%) scaleX(1)',opacity:1,offset:.3},{transform:'rotate(var(--ang)) translateY(-50%) scaleX(1) scaleY(.5)',opacity:.7,offset:.6},{transform:'rotate(var(--ang)) translateY(-50%) scaleX(1) scaleY(.05)',opacity:0}],{duration:dur*3.4,delay:t0,easing:'ease-out'});
   go(el('bc-trail-core',`left:${p0.cx}px;top:${p0.cy}px;width:${len}px;--ang:${a}deg`),[{transform:'rotate(var(--ang)) translateY(-50%) scaleX(0)',opacity:1},{transform:'rotate(var(--ang)) translateY(-50%) scaleX(1)',opacity:1,offset:.35},{transform:'rotate(var(--ang)) translateY(-50%) scaleX(1)',opacity:0}],{duration:dur*2.4,delay:t0,easing:'ease-out'});
   if(src)for(let j=1;j<=3;j++){const u=j/4;go(el('bc-ghost',`left:${p0.cx+dx*u}px;top:${p0.cy+dy*u}px;width:${A.w*.9}px;height:${A.h*.9}px;background-image:url("${src}")`),[{transform:'translate(-50%,-50%) scale(.95)',opacity:0},{transform:'translate(-50%,-50%) scale(.95)',opacity:.55,offset:.1},{transform:'translate(-50%,-50%) scale(.9)',opacity:0}],{duration:330*k,delay:t0+dur*u,easing:'ease-out'});}}
  
  steps.filter(s=>s.hit).forEach((s,i)=>{const r=s.hit,at=s.at,S=Math.max(r.w,r.h),e=targets.find(x=>Math.abs(rect(x).cx-r.cx)<2);
   go(el('bc-blast is-pink',`left:${r.cx}px;top:${r.cy}px;width:${S*1.5}px;height:${S*1.5}px`),[{transform:'translate(-50%,-50%) scale(.15)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.2},{transform:'translate(-50%,-50%) scale(1.35)',opacity:0}],{duration:520*k,delay:at,easing:'ease-out'});
   go(el('bc-shock is-violet',`left:${r.cx}px;top:${r.cy}px;width:${S*1.9}px;height:${S*1.9}px`),[{transform:'translate(-50%,-50%) scale(.1)',opacity:1},{transform:'translate(-50%,-50%) scale(1)',opacity:0}],{duration:420*k,delay:at,easing:'ease-out'});
   for(let j=0;j<10;j++){const an=j*36+rnd(-8,8),ln=S*rnd(.45,.85),w=S*rnd(.05,.09);go(el('bc-spike is-pink',`left:${r.cx}px;top:${r.cy}px;width:${w}px;height:${ln}px;margin:${-ln}px 0 0 ${-w/2}px;--a:${an}deg`),[{transform:'rotate(var(--a)) scaleY(.1)',opacity:1},{transform:'rotate(var(--a)) scaleY(1.15)',opacity:1,offset:.3},{transform:'rotate(var(--a)) scaleY(.2) translateY(-60%)',opacity:0}],{duration:300*k,delay:at,easing:'ease-out'});}
   [[-38,0],[42,50*k]].forEach(([an,d])=>go(el('bc-slash',`left:${r.cx}px;top:${r.cy}px;width:${S*1.7}px;--a:${an+rnd(-8,8)}deg`),[{transform:'translate(-50%,-50%) rotate(var(--a)) scaleX(0)',opacity:1},{transform:'translate(-50%,-50%) rotate(var(--a)) scaleX(1)',opacity:1,offset:.3},{transform:'translate(-50%,-50%) rotate(var(--a)) scaleX(1.1) scaleY(.15)',opacity:0}],{duration:360*k,delay:at+d,easing:'ease-out'}));
   for(let j=0;j<fxN(14);j++){const an=rnd(-70,70)*Math.PI/180,d=S*rnd(.5,1.3);go(el('bc-mote is-pink',`left:${r.cx}px;top:${r.cy}px`),[{transform:'translate(0,0) scale(1.4)',opacity:1},{transform:`translate(${Math.cos(an)*d}px,${Math.sin(an)*d-S*.15}px) scale(.2)`,opacity:0}],{duration:rnd(320,560)*k,delay:at,easing:'cubic-bezier(.1,.7,.3,1)'});}
   const word=el('bc-hitword',`left:${r.cx+r.w*.2}px;top:${r.y+r.h*.05}px`,'b');word.textContent=['ドッ','バキ','ドン'][i%3];go(word,[{transform:'translate(-50%,-50%) scale(.5) rotate(-12deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1.25) rotate(-12deg)',opacity:1,offset:.25},{transform:'translate(-50%,-80%) scale(1) rotate(-12deg)',opacity:0}],{duration:480*k,delay:at,easing:'ease-out'});
   if(e)try{e.animate([{transform:'none',filter:'none'},{transform:`translate(${S*.16}px,${-S*.06}px) rotate(7deg)`,filter:'brightness(2.6) saturate(.4)',offset:.25},{transform:`translate(${S*.1}px,${-S*.03}px) rotate(4deg)`,filter:'brightness(1.4)',offset:.6},{transform:'none',filter:'none'}],{duration:420*k,delay:at,easing:'ease-out'});}catch{}
   setTimeout(()=>shake(arena,k,150),at);});
  
  const left=Math.min(...rs.map(r=>r.x)),right=Math.max(...rs.map(r=>r.x+r.w)),row={cx:(left+right)/2,cy:rs.reduce((n,r)=>n+r.cy,0)/rs.length},ox=post.cx+R*.3,oy=post.cy,spread=Math.max(...rs.map(r=>r.h))*1.35,len=Math.max(right-ox+R*.9,spread*2.2),ang=0;
  go(el('bc-core',`left:${ox}px;top:${oy}px;width:${R*1.2}px;height:${R*1.2}px`),[{transform:'translate(-50%,-50%) scale(.1)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.6},{transform:'translate(-50%,-50%) scale(.5)',opacity:0}],{duration:FIRE-END+500*k,delay:END-150*k,easing:'ease-in'});
  setTimeout(()=>flameCone(ox,oy,len,spread,ang,CONE),FIRE);
  for(let i=0;i<fxN(40);i++){const u=rnd(.1,1),off=rnd(-.5,.5)*spread*u,a=ang*Math.PI/180,x=ox+Math.cos(a)*len*u*.8-Math.sin(a)*off,y=oy+Math.sin(a)*len*u*.8+Math.cos(a)*off;go(el('bc-mote is-gold',`left:${x}px;top:${y}px`),[{transform:'scale(.4)',opacity:0},{transform:'scale(1.2)',opacity:1,offset:.2},{transform:`translate(${Math.cos(a)*rnd(20,60)}px,${Math.sin(a)*rnd(20,60)}px) scale(.2)`,opacity:0}],{duration:rnd(500,900)*k,delay:FIRE+rnd(150,900)*k,easing:'ease-out'});}
  
  go(el('bc-flash is-pink'),[{opacity:0},{opacity:.85,offset:.08},{opacity:0}],{duration:800*k,delay:HIT,easing:'ease-out'});
  rs.forEach((r,i)=>{const S=Math.max(r.w,r.h)*1.8;go(el('bc-blast is-pink',`left:${r.cx}px;top:${r.cy}px;width:${S}px;height:${S}px`),[{transform:'translate(-50%,-50%) scale(.15)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.2},{transform:'translate(-50%,-50%) scale(1.5)',opacity:0}],{duration:1100*k,delay:HIT+i*60*k,easing:'ease-out'});});
  setTimeout(()=>{shake(arena,k,900);targets.forEach(t=>t.classList.add('bc-struck'));setTimeout(()=>targets.forEach(t=>t.classList.remove('bc-struck')),800*k);},HIT);
  setTimeout(()=>layer().classList.remove('is-burst'),4600*k);}

 
 function moment(name){try{const b=document.querySelector('.story-battle');if(!b)return 600;const p=document.createElement('i');p.style.cssText='position:absolute;animation-delay:var('+name+',.6s)';b.append(p);const v=getComputedStyle(p).animationDelay;p.remove();return parseFloat(v)*(/ms/.test(v)?1:1000)||600;}catch{return 600;}}
 const playedRise=new WeakSet();
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||typeof storyAnimating==='undefined'||!storyAnimating)return;
   
   if(storyImpact.borosRise!==undefined&&!playedRise.has(storyImpact)){const card=document.querySelector('.story-battle [data-fighter-id="'+storyImpact.borosRise+'"]');if(card){playedRise.add(storyImpact);if(!(typeof reducedMotion==='function'&&reducedMotion()))meteoric(card,0,moment(storyImpact.borosRiseAt==='hit'?'--hit-moment':'--counter-moment')+250);}}
   if(storyImpact.action!=='cannon'||played.has(storyImpact))return;
   const actor=document.querySelector('.uses-cannon');if(!actor)return;
   const targets=[...document.querySelectorAll('.story-battle .cannon-hit')];if(!targets.length)return;played.add(storyImpact);if(typeof reducedMotion==='function'&&reducedMotion())return;
   const burst=actor.closest('.story-fighter')?.classList.contains('is-meteoric')||actor.classList.contains('is-meteoric');
   if(burst){const id=storyImpact.cannonTarget,m=id===undefined?null:document.querySelector('.story-battle [data-story-target="'+id+'"],.story-battle [data-infinity-target="'+id+'"],.story-battle [data-duel-target="'+id+'"]');comet(actor,targets,(m&&(m.closest('.cannon-hit')||m.parentElement))||targets[0]);}else cannon(actor,targets,false);}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"boros-cannon.js");}
/* axel-tornado.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const light=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}};
 const played=new WeakSet();
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('axLayer')||document.createElement('div');L.id='axLayer';L.className='ax-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 function el(cls,css,tag='i'){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;layer().append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 
 const glow=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.6)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c;})();
 const tint={};function sprite(col){if(tint[col])return tint[col];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.drawImage(glow,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,64,64);return tint[col]=c;}

 
 const SOCCER=(()=>{const S=128,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),R=S/2-3,C=S/2;
  const poly=(cx,cy,rad,rot)=>{g.beginPath();for(let i=0;i<5;i++){const a=rot+i*Math.PI*2/5;g[i?'lineTo':'moveTo'](cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);}g.closePath();};
  g.save();g.beginPath();g.arc(C,C,R,0,Math.PI*2);g.clip();
  const sh=g.createRadialGradient(C-R*.35,C-R*.4,R*.1,C,C,R*1.05);sh.addColorStop(0,'#ffffff');sh.addColorStop(.6,'#eceff2');sh.addColorStop(1,'#9aa3ad');g.fillStyle=sh;g.fillRect(0,0,S,S);
  const pr=R*.3,rot=-Math.PI/2;g.fillStyle='#16181c';poly(C,C,pr,rot);g.fill();
  g.strokeStyle='#3a3f47';g.lineWidth=2;
  for(let i=0;i<5;i++){const a=rot+i*Math.PI*2/5,vx=C+Math.cos(a)*pr,vy=C+Math.sin(a)*pr,ox=C+Math.cos(a)*R*.62,oy=C+Math.sin(a)*R*.62;g.beginPath();g.moveTo(vx,vy);g.lineTo(ox,oy);g.stroke();
   const b=a+Math.PI/5,px=C+Math.cos(b)*R*.98,py=C+Math.sin(b)*R*.98;g.fillStyle='#16181c';poly(px,py,pr*.95,b+Math.PI);g.fill();
   const ex=C+Math.cos(b)*R*.66,ey=C+Math.sin(b)*R*.66;g.beginPath();g.moveTo(ox,oy);g.lineTo(ex,ey);g.stroke();g.beginPath();g.moveTo(C+Math.cos(a+Math.PI*2/5)*R*.62,C+Math.sin(a+Math.PI*2/5)*R*.62);g.lineTo(ex,ey);g.stroke();}
  const hl=g.createRadialGradient(C-R*.4,C-R*.45,0,C-R*.4,C-R*.45,R*.55);hl.addColorStop(0,'rgba(255,255,255,.75)');hl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hl;g.fillRect(0,0,S,S);
  g.restore();g.strokeStyle='#2a2e34';g.lineWidth=3;g.beginPath();g.arc(C,C,R,0,Math.PI*2);g.stroke();return c;})();
 const heat=t=>t<.15?'#fff6d0':t<.35?'#ffd04a':t<.6?'#ff8a1a':t<.85?'#ff4a0a':'#b31800';
 function run(actor,target){
  const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),A=rect(actor),T=rect(target),arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena'),W=innerWidth,H=innerHeight,few=light();
  
  
  const BALL=0,CROUCH=300*k,RISE=600*k,FLIP=1650*k,KICK=1900*k,HIT=2400*k,END=3900*k;
  const lift=Math.min(110,A.h*.55),apexX=A.cx,apexY=A.y-lift-Math.min(70,A.h*.3);
  
  go(el('ax-dark'),[{opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.62},{opacity:0}],{duration:END,easing:'ease-out'});
  go(el('ax-heat',`left:${A.cx}px;top:${A.y+A.h}px;width:${A.w*3}px;height:${A.h*2.4}px`),[{transform:'translate(-50%,-70%) scale(.4)',opacity:0},{transform:'translate(-50%,-70%) scale(1)',opacity:1,offset:.3},{transform:'translate(-50%,-70%) scale(1.15)',opacity:.8,offset:.8},{transform:'translate(-50%,-70%) scale(1.3)',opacity:0}],{duration:KICK,easing:'ease-out'});
  
  actor.classList.add('ax-actor');
  actor.animate([{transform:'translateY(0) rotateY(0) rotate(0) scaleY(1)',filter:'brightness(1)'},
   {transform:'translateY(6px) rotateY(0) rotate(0) scaleY(.88)',filter:'brightness(1.2) sepia(.2)',offset:.25},
   {transform:`translateY(-${lift*.5}px) rotateY(540deg) rotate(0) scaleY(1.02)`,filter:'brightness(1.4) sepia(.35)',offset:.5},
   {transform:`translateY(-${lift}px) rotateY(1080deg) rotate(0) scaleY(1)`,filter:'brightness(1.6) sepia(.4)',offset:.72},
   {transform:`translateY(-${lift}px) rotateY(1080deg) rotate(-200deg) scaleY(1)`,filter:'brightness(1.9) sepia(.4)',offset:.84},
   {transform:`translateY(-${lift*.8}px) rotateY(1080deg) rotate(-360deg) scaleY(1)`,filter:'brightness(1.3)',offset:.92},
   {transform:'translateY(0) rotateY(1080deg) rotate(-360deg) scaleY(1)',filter:'brightness(1)'}],{duration:HIT+200*k,easing:'cubic-bezier(.4,0,.4,1)'});
  setTimeout(()=>actor.classList.remove('ax-actor'),HIT+260*k);
  
  const cv=el('ax-canvas','', 'canvas'),dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.cssText=`left:0;top:0;width:${W}px;height:${H}px;opacity:1`;const g=cv.getContext('2d');g.scale(dpr,dpr);
  const parts=[],t0=performance.now(),base=A.y+A.h*.95,col=(base-apexY)*1.05,R0=A.w*.55,R1=A.w*1.05,bx1=T.cx,by1=T.cy;let last=t0,exploded=false,ringDone=false,ballNow=null;
  const ease=p=>p<0?0:p>1?1:p*p*(3-2*p);
  function ballAt(t){if(t<RISE){const p=ease((t-BALL)/(RISE-BALL));return {x:A.cx+(apexX-A.cx)*p,y:A.cy+(apexY-A.cy)*p-Math.sin(p*Math.PI)*30,fire:0};}
   if(t<KICK)return {x:apexX+Math.sin(t/120)*3,y:apexY+Math.sin(t/180)*4,fire:ease((t-FLIP)/(KICK-FLIP))*.6};
   const p=Math.min(1,(t-KICK)/(HIT-KICK)),e=p*p;return {x:apexX+(bx1-apexX)*e,y:apexY+(by1-apexY)*e,fire:1};}
  function drawBall(b,t){const r=Math.max(16,Math.min(28,A.w*.22));
   
   if(b.fire>0){g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,b.fire+.2);const fl=r*(2.1+Math.sin(t/40)*.2);g.drawImage(sprite('#ff4a0a'),b.x-fl*1.5,b.y-fl*1.5,fl*3,fl*3);g.drawImage(sprite('#ffb02e'),b.x-fl,b.y-fl,fl*2,fl*2);}
   g.globalCompositeOperation='source-over';g.globalAlpha=1;g.save();g.translate(b.x,b.y);g.rotate(t/110);g.drawImage(SOCCER,-r,-r,r*2,r*2);g.restore();
   if(b.fire>0){g.globalCompositeOperation='source-atop';g.globalAlpha=b.fire*.35;g.fillStyle='#ff8a1a';g.beginPath();g.arc(b.x,b.y,r,0,7);g.fill();g.globalCompositeOperation='lighter';g.globalAlpha=b.fire*.5;g.drawImage(sprite('#ffd04a'),b.x-r*1.4,b.y-r*1.4,r*2.8,r*2.8);}}
  
  function ribbon(h0,h1,phase,spin,alpha,widthK){const n=26,pts=[];for(let q=0;q<=n;q++){const h=h0+(h1-h0)*q/n,ang=phase+h*Math.PI*2*1.5+spin,r=(R0+(R1-R0)*Math.min(1,Math.max(0,h)))*(1+Math.sin(ang*3+spin)*.04);pts.push({x:A.cx+Math.cos(ang)*r,y:base-h*col+Math.sin(ang)*r*.3,front:Math.sin(ang),taper:Math.sin(Math.PI*q/n)});}
   g.globalCompositeOperation='lighter';g.lineCap='round';
   for(const [w,c,al] of [[58,'#a81400',.22],[36,'#e8400a',.38],[20,'#ff9a1e',.6],[8,'#fff1b0',.95]]){g.strokeStyle=c;for(let q=0;q<n;q++){const a=pts[q],b=pts[q+1],vis=a.front>0?1:.35;g.globalAlpha=alpha*al*vis*(.3+.7*a.taper);g.lineWidth=Math.max(1,w*widthK*a.taper*(few?.8:1));g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}}
   for(let m=0;m<(few?2:4);m++){const q=pts[Math.floor(Math.random()*pts.length)];if(q.front<0&&Math.random()<.6)continue;const out=(q.x-A.cx)/Math.max(1,R1);parts.push({kind:'f',x:q.x,y:q.y,vx:out*rnd(.02,.08),vy:rnd(-.22,-.08),life:0,max:rnd(260,520)*k,size:rnd(10,22)*q.taper+6});}}
  function frame(now){const t=now-t0,dt=Math.min(50,now-last);last=now;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
   
   if(t>=CROUCH&&!ringDone){ringDone=true;for(let q=0;q<(few?40:80);q++){const a=rnd(0,Math.PI*2);parts.push({kind:'f',x:A.cx+Math.cos(a)*R0*1.1,y:base+Math.sin(a)*R0*.3,vx:Math.cos(a)*rnd(.02,.08),vy:rnd(-.32,-.12),life:0,max:rnd(400,800)*k,size:rnd(10,22)});}}
   if(t>=CROUCH&&t<RISE+500*k){const p=(t-CROUCH)/(RISE+500*k-CROUCH),r=R0*(.6+p*1.1);g.globalCompositeOperation='lighter';g.lineCap='round';for(const [w,c,al] of [[20,'#c41a00',.4],[10,'#ff7a1a',.7],[4,'#fff1b0',.95]]){g.globalAlpha=al*(1-p);g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(A.cx,base,r,r*.28,0,0,Math.PI*2);g.stroke();}}
   
   if(t>=RISE-100*k&&t<FLIP+250*k){const p=ease((t-RISE+100*k)/(FLIP-RISE)),fade=t>FLIP?Math.max(0,1-(t-FLIP)/(250*k)):1,spin=t/1000/k*7.5,top=Math.min(1.05,.15+p*.95),bot=Math.max(0,top-.85);
    for(let r=0;r<2;r++)ribbon(bot,top,r*Math.PI,spin,fade,1);}
   
   if(t>=FLIP-80*k&&t<KICK+350*k){const p=(t-FLIP+80*k)/(KICK+350*k-FLIP+80*k),R=A.w*.95,sweep=Math.min(1,p*1.6)*Math.PI*1.9,a0=-Math.PI/2-p*Math.PI*1.2,fade=p>.7?(1-p)/.3:1,cy=A.y-lift+A.h*.35;g.globalCompositeOperation='lighter';g.lineCap='round';
    for(const [w,c,al] of [[60,'#a81400',.25],[38,'#e8400a',.4],[20,'#ff9a1e',.65],[8,'#fff1b0',.95]]){g.globalAlpha=al*fade;g.strokeStyle=c;g.lineWidth=w*(few?.8:1);g.beginPath();g.ellipse(A.cx,cy,R*.62,R,0,a0,a0+sweep);g.stroke();}}
   
   if(t<HIT){const b=ballAt(t);if(t>=KICK){for(let q=0;q<(few?5:11);q++)parts.push({kind:'f',x:b.x+rnd(-7,7),y:b.y+rnd(-7,7),vx:rnd(-.04,.04),vy:rnd(-.08,0),life:0,max:rnd(300,560)*k,size:rnd(14,30)});}ballNow=b;}else ballNow=null;
   if(t>=HIT&&!exploded){exploded=true;for(let q=0;q<(few?70:150);q++){const a=rnd(0,Math.PI*2),sp=rnd(.15,.75);parts.push({kind:'f',x:bx1,y:by1,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-.15,life:0,max:rnd(500,1100)*k,size:rnd(14,40)});}for(let q=0;q<(few?20:45);q++){const a=rnd(-Math.PI,0),sp=rnd(.3,.9);parts.push({kind:'e',x:bx1,y:by1,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:0,max:rnd(900,1600)*k,size:rnd(2,4)});}}
   g.globalCompositeOperation='lighter';
   for(let q=parts.length-1;q>=0;q--){const o=parts[q];o.life+=dt;const life=o.life/o.max;if(life>=1){parts.splice(q,1);continue;}let s,c;
    if(o.kind==='f'){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy-=.0002*dt;s=o.size*(1+life*.6);c=heat(life);}else{o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=.0009*dt;s=o.size*3;c='#ffd27a';}
    g.globalAlpha=Math.max(0,1-life);g.drawImage(sprite(c),o.x-s,o.y-s,s*2,s*2);}
   if(ballNow)drawBall(ballNow,t);
   if(t<END||parts.length)requestAnimationFrame(frame);else cv.remove();}
  requestAnimationFrame(frame);
  
  const banner=el('ax-banner','','b');banner.innerHTML='TORNADE DE FEU';
  go(banner,[{transform:'translate(-50%,-50%) scale(1.4) skewX(-10deg)',opacity:0,letterSpacing:'.4em'},{transform:'translate(-50%,-50%) scale(1) skewX(-10deg)',opacity:1,letterSpacing:'.08em',offset:.18},{transform:'translate(-50%,-50%) scale(1.02) skewX(-10deg)',opacity:1,offset:.78},{transform:'translate(-50%,-50%) scale(1.1) skewX(-10deg)',opacity:0}],{duration:1500*k,delay:900*k,easing:'cubic-bezier(.2,.8,.3,1)'});
  
  go(el('ax-flash is-kick'),[{opacity:0},{opacity:.6,offset:.15},{opacity:0}],{duration:260*k,delay:KICK,easing:'ease-out'});
  const ang=Math.atan2(by1-apexY,bx1-apexX)*180/Math.PI;
  for(let q=0;q<(few?5:10);q++){const off=rnd(-60,60),len=Math.hypot(bx1-apexX,by1-apexY)*rnd(.6,1.1);go(el('ax-streak',`left:${apexX+off}px;top:${apexY+rnd(-40,40)}px;width:${len}px;--a:${ang}deg`),[{transform:'rotate(var(--a)) scaleX(0)',opacity:0},{transform:'rotate(var(--a)) scaleX(1)',opacity:1,offset:.5},{transform:'rotate(var(--a)) scaleX(1) translateX(30%)',opacity:0}],{duration:420*k,delay:KICK+rnd(0,200)*k,easing:'ease-out'});}
  
  go(el('ax-flash'),[{opacity:0},{opacity:.85,offset:.08},{opacity:0}],{duration:420*k,delay:HIT,easing:'ease-out'});
  go(el('ax-ring',`left:${bx1}px;top:${by1}px;width:${T.w*2.4}px;height:${T.w*2.4}px`),[{transform:'translate(-50%,-50%) scale(.1)',opacity:1},{transform:'translate(-50%,-50%) scale(1)',opacity:.9,offset:.4},{transform:'translate(-50%,-50%) scale(1.5)',opacity:0}],{duration:700*k,delay:HIT,easing:'cubic-bezier(.15,.7,.3,1)'});
  go(el('ax-burst',`left:${bx1}px;top:${by1}px;width:${T.w*3}px;height:${T.w*3}px`),[{transform:'translate(-50%,-50%) scale(.2) rotate(0)',opacity:0},{transform:'translate(-50%,-50%) scale(1) rotate(10deg)',opacity:1,offset:.25},{transform:'translate(-50%,-50%) scale(1.3) rotate(18deg)',opacity:0}],{duration:600*k,delay:HIT,easing:'cubic-bezier(.15,.7,.3,1)'});
  go(el('ax-pillar',`left:${bx1}px;top:${T.y+T.h}px;width:${T.w*1.1}px;height:${T.h*1.8}px`),[{transform:'translate(-50%,-100%) scaleY(0)',opacity:0},{transform:'translate(-50%,-100%) scaleY(1)',opacity:1,offset:.2},{transform:'translate(-50%,-100%) scaleY(1.1)',opacity:0}],{duration:1100*k,delay:HIT+40*k,easing:'ease-out'});
  setTimeout(()=>{arena?.classList.add('ax-shake');target.classList.add('ax-struck');setTimeout(()=>{arena?.classList.remove('ax-shake');target.classList.remove('ax-struck');},700*k);},HIT);}
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||storyImpact.action!=='tornado'||played.has(storyImpact)||typeof storyAnimating==='undefined'||!storyAnimating)return;const actor=document.querySelector('.uses-tornado');if(!actor)return;
   const main=document.querySelector('.story-battle [data-story-target="'+storyImpact.tornadoTarget+'"],.story-battle [data-infinity-target="'+storyImpact.tornadoTarget+'"],.story-battle [data-duel-target="'+storyImpact.tornadoTarget+'"]'),target=(main&&(main.closest('.tornado-hit')||main.parentElement))||document.querySelector('.tornado-hit');if(!target)return;played.add(storyImpact);
   if(typeof reducedMotion==='function'&&reducedMotion())return;run(actor,target);}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"axel-tornado.js");}
/* yami-dslash.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const light=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}};
 const played=new WeakSet();
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('dsLayer')||document.createElement('div');L.id='dsLayer';L.className='ds-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 function el(cls,css,tag='i'){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;layer().append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const ease=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3);
 const glow=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c;})();
 const tint={};function sprite(col){if(tint[col])return tint[col];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.drawImage(glow,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,64,64);return tint[col]=c;}

 
 function split(main,cut,k,dies,find){
  const parent=main.parentElement;if(!parent)return;
  const ps=getComputedStyle(parent).position,fixPos=ps==='static';if(fixPos)parent.style.position='relative';
  const pr=parent.getBoundingClientRect(),mr=main.getBoundingClientRect();
  const left=main.offsetParent===parent?main.offsetLeft:mr.left-pr.left-parent.clientLeft,top=main.offsetParent===parent?main.offsetTop:mr.top-pr.top-parent.clientTop;
  const w=main.offsetWidth,h=main.offsetHeight;
  const [a,b]=cut; 
  const polys=[`polygon(0 0,${a*100}% 0,${b*100}% 100%,0 100%)`,`polygon(${a*100}% 0,100% 0,100% 100%,${b*100}% 100%)`];
  
  const dx=(b-a)*w,dy=h,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,nx=uy,ny=-ux;
  const halves=polys.map((clip,i)=>{const c=main.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
   c.classList.add('ds-half');c.setAttribute('aria-hidden','true');c.tabIndex=-1;
   c.style.cssText+=`;left:${left}px;top:${top}px;width:${w}px;height:${h}px;clip-path:${clip};-webkit-clip-path:${clip};transform-origin:50% 50%`;c.style.setProperty('animation','none','important');c.style.setProperty('clip-path',clip,'important');c.style.setProperty('-webkit-clip-path',clip,'important');c.style.setProperty('opacity','1','important');c.style.setProperty('visibility','visible','important');
   c.querySelectorAll('*').forEach(n=>{n.style.animationPlayState='paused';});parent.append(c);return c;});
  main.classList.add('ds-hidden');
  
  let cur=main,scar=null,done=false;const moved=()=>[...halves,voidEl,scar].filter(Boolean);
  const follow=setInterval(()=>{if(done)return;if(cur.isConnected&&halves[0].parentElement===cur.parentElement)return;const nm=find&&find();if(!nm||!nm.parentElement)return;cur=nm;const np=nm.parentElement;if(getComputedStyle(np).position==='static')np.style.position='relative';nm.classList.add('ds-hidden');for(const n of moved())np.append(n);},16);
  setTimeout(()=>clearInterval(follow),2600*k);
  const gap=Math.max(18,w*.3),slide=h*.14;
  
  const voidEl=document.createElement('i');voidEl.className='ds-half ds-void';const pad=w*.35;
  voidEl.style.cssText=`left:${left-pad}px;top:${top-pad*.3}px;width:${w+pad*2}px;height:${h+pad*.6}px;z-index:30!important;clip-path:polygon(${(a*w+pad)}px ${-0}px,${(a*w+pad)}px 0,${(b*w+pad)}px 100%,${(b*w+pad)}px 100%)`;
  parent.append(voidEl);
  const band=f=>{const o=gap*1.15*f+1,x0=a*w+pad,x1=b*w+pad,y0=pad*.3,y1=h+pad*.3,ox=nx*o,oy=ny*o,ext=.12;const X0=x0-(x1-x0)*ext,Y0=y0-(y1-y0)*ext,X1=x1+(x1-x0)*ext,Y1=y1+(y1-y0)*ext;return `polygon(${X0-ox}px ${Y0-oy}px,${X0+ox}px ${Y0+oy}px,${X1+ox}px ${Y1+oy}px,${X1-ox}px ${Y1-oy}px)`;};
  
  const pose=(i,f,rot,drop=0)=>{const s=i?1:-1;return `translate(${(-nx*s*gap+ux*s*slide)*f}px,${(-ny*s*gap+uy*s*slide)*f+drop}px) rotate(${s*rot}deg)`;};
  if(dies){
   halves.forEach((c,i)=>c.animate([{easing:'cubic-bezier(.2,.7,.4,1)',transform:pose(i,0,0),opacity:1,filter:'brightness(1)'},{easing:'cubic-bezier(.2,.7,.4,1)',transform:pose(i,1,3),opacity:1,filter:'brightness(1.5)',offset:.1},{easing:'cubic-bezier(.2,.7,.4,1)',transform:pose(i,1.25,5,h*.03),opacity:1,filter:'brightness(.9)',offset:.5},{easing:'cubic-bezier(.2,.7,.4,1)',transform:pose(i,2.2,14,h*.45),opacity:0,filter:'brightness(.4) grayscale(1)'}],{duration:1800*k,easing:'linear',fill:'forwards'}));
   voidEl.animate([{easing:'cubic-bezier(.2,.7,.4,1)',clipPath:band(0),opacity:1},{easing:'cubic-bezier(.2,.7,.4,1)',clipPath:band(1),opacity:1,offset:.1},{easing:'cubic-bezier(.2,.7,.4,1)',clipPath:band(1.25),opacity:1,offset:.5},{easing:'cubic-bezier(.2,.7,.4,1)',clipPath:band(.2),opacity:0}],{duration:1800*k,easing:'linear',fill:'forwards'});
   setTimeout(()=>{done=true;halves.forEach(c=>c.remove());voidEl.remove();if(fixPos)parent.style.position='';},1850*k);
  }else{
   const sep=[{transform:pose(0,0,0)},{offset:.16},{offset:.62},{offset:.8},{}];
   halves.forEach((c,i)=>c.animate([{easing:'cubic-bezier(.3,.7,.4,1)',transform:pose(i,0,0),filter:'brightness(1)'},{easing:'cubic-bezier(.3,.7,.4,1)',transform:pose(i,1,2.5),filter:'brightness(1.5)',offset:.1},{easing:'cubic-bezier(.3,.7,.4,1)',transform:pose(i,1.1,3),filter:'brightness(1)',offset:.7},{easing:'cubic-bezier(.3,.7,.4,1)',transform:pose(i,0,0),filter:'brightness(1.4)',offset:.82},{easing:'cubic-bezier(.3,.7,.4,1)',transform:pose(i,0,0),filter:'brightness(1)'}],{duration:2000*k,easing:'linear',fill:'forwards'}));
   voidEl.animate([{easing:'cubic-bezier(.3,.7,.4,1)',clipPath:band(0),opacity:1},{easing:'cubic-bezier(.3,.7,.4,1)',clipPath:band(1),opacity:1,offset:.1},{easing:'cubic-bezier(.3,.7,.4,1)',clipPath:band(1.1),opacity:1,offset:.7},{easing:'cubic-bezier(.3,.7,.4,1)',clipPath:band(0),opacity:1,offset:.82},{easing:'cubic-bezier(.3,.7,.4,1)',clipPath:band(0),opacity:0}],{duration:2000*k,easing:'linear',fill:'forwards'});
   
   scar=document.createElement('i');scar.className='ds-half';const ang=Math.atan2(dy,dx)*180/Math.PI;
   scar.style.cssText=`left:${left+a*w}px;top:${top}px;width:${len}px;height:3px;transform-origin:0 50%;transform:rotate(${ang}deg);background:linear-gradient(90deg,transparent,#fff 12%,#ffd0dc 50%,#fff 88%,transparent);box-shadow:0 0 8px #ff3d6e,0 0 18px #c21a42;opacity:0`;
   parent.append(scar);scar.animate([{opacity:0},{opacity:0,offset:.68},{opacity:1,offset:.73},{opacity:0}],{duration:2400*k,fill:'forwards'});
   setTimeout(()=>{done=true;halves.forEach(c=>c.remove());voidEl.remove();cur.classList.remove('ds-hidden');},2010*k);
   setTimeout(()=>{scar.remove();if(fixPos)parent.style.position='';},2450*k);
  }
  return {ux,uy};
 }

 function run(actor,target,main,dies,find){
  const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),A=rect(actor),T=rect(main||target),arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena'),W=innerWidth,H=innerHeight,few=light();
  const AURA=0,CROUCH=300*k,SWING=2300*k,ARRIVE=2620*k,HIT=2720*k,SPLIT=2740*k,END=4600*k;
  const CUT=[.74,.26];
  
  const cx0=T.x+CUT[0]*T.w,cy0=T.y,cx1=T.x+CUT[1]*T.w,cy1=T.y+T.h,cdx=cx1-cx0,cdy=cy1-cy0,clen=Math.hypot(cdx,cdy),cux=cdx/clen,cuy=cdy/clen,cnx=cuy,cny=-cux;
  
  go(el('ds-dark'),[{opacity:0},{opacity:1,offset:.07},{opacity:1,offset:HIT/END},{opacity:.35,offset:(HIT+250*k)/END},{opacity:.3,offset:.85},{opacity:0}],{duration:END,easing:'linear'});
  
  const tx=(T.cx-A.cx)*.22,ty=(T.cy-A.cy)*.22;
  actor.classList.add('ds-actor');
  actor.animate([{easing:'cubic-bezier(.3,.7,.3,1)',transform:'translate(0,0) scale(1) rotate(0)',filter:'brightness(1) drop-shadow(0 0 0 #000)'},
   {easing:'cubic-bezier(.3,.7,.3,1)',transform:'translate(0,5px) scale(.96) rotate(0)',filter:'brightness(.85) drop-shadow(0 0 14px #000) drop-shadow(0 0 22px #9a0f2e)',offset:CROUCH/END+.05},
   {easing:'cubic-bezier(.3,.7,.3,1)',transform:'translate(0,5px) scale(.96) rotate(0)',filter:'brightness(.85) drop-shadow(0 0 14px #000) drop-shadow(0 0 22px #9a0f2e)',offset:(SWING-130*k)/END},
   {easing:'cubic-bezier(.3,.7,.3,1)',transform:`translate(${-tx*.25}px,${-ty*.25+4}px) scale(.97) rotate(-4deg)`,filter:'brightness(.9) drop-shadow(0 0 16px #000) drop-shadow(0 0 30px #c21a42)',offset:(SWING-40*k)/END},
   {easing:'cubic-bezier(.3,.7,.3,1)',transform:`translate(${tx}px,${ty}px) scale(1.06) rotate(6deg)`,filter:'brightness(1.5) drop-shadow(0 0 10px #000) drop-shadow(0 0 26px #ff2a55)',offset:(SWING+70*k)/END},
   {easing:'cubic-bezier(.3,.7,.3,1)',transform:`translate(${tx*.9}px,${ty*.9}px) scale(1.04) rotate(5deg)`,filter:'brightness(1.1) drop-shadow(0 0 12px #000)',offset:(HIT+250*k)/END},
   {easing:'cubic-bezier(.3,.7,.3,1)',transform:'translate(0,0) scale(1) rotate(0)',filter:'brightness(1) drop-shadow(0 0 0 #000)',offset:.92},
   {easing:'cubic-bezier(.3,.7,.3,1)',transform:'translate(0,0) scale(1) rotate(0)',filter:'none'}],{duration:END,easing:'linear'}).onfinish=()=>actor.classList.remove('ds-actor');
  
  const cv=document.createElement('canvas');cv.className='ds-canvas';const dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.cssText=`left:0;top:0;width:${W}px;height:${H}px`;layer().append(cv);
  const g=cv.getContext('2d');g.scale(dpr,dpr);const parts=[];const t0=performance.now();let last=t0;
  const smoke=sprite('rgba(0,0,0,1)'),crimson=sprite('#ff1f4f'),pink=sprite('#ffb0c4');
  
  const riftN=26,riftL=Math.min(Math.hypot(W,H)*1.1,clen*2.6),riftJag=Array.from({length:riftN+1},()=>[rnd(.4,1),rnd(.4,1)]);
  function crescent(px,py,ang,R,th,alpha){g.save();g.translate(px,py);g.rotate(ang);g.globalAlpha=alpha;
   const a=1.45,d=(2*R*th-th*th)/(2*(R*(1-Math.cos(a))-th)),ia=Math.atan2(R*Math.sin(a),R*Math.cos(a)+d);g.beginPath();g.arc(0,0,R,-a,a);g.arc(-d,0,R+d-th,ia,-ia,true);g.closePath();
   g.shadowColor='#c21a42';g.shadowBlur=30;g.fillStyle='#050003';g.fill();g.shadowBlur=0;
   g.lineWidth=Math.max(2,th*.12);const lg=g.createLinearGradient(0,-R,0,R);lg.addColorStop(0,'rgba(255,170,195,0)');lg.addColorStop(.5,'#fff2f6');lg.addColorStop(1,'rgba(255,170,195,0)');g.strokeStyle=lg;
   g.beginPath();g.arc(0,0,R,-1.2,1.2);g.stroke();g.restore();}
  function frame(now){const dt=Math.min(40,now-last);last=now;const t=now-t0;g.clearRect(0,0,W,H);
   
   if(t<SWING+200*k){const n=few?1:2;for(let q=0;q<n;q++){parts.push({kind:'s',x:A.x+rnd(-.1,1.1)*A.w,y:A.y+A.h*rnd(.5,1.05),vx:rnd(-.02,.02),vy:-rnd(.04,.11),life:0,max:rnd(900,1500)*k,size:rnd(14,30)});}
    if(Math.random()<(few?.3:.6))parts.push({kind:'e',x:A.x+rnd(0,1)*A.w,y:A.y+A.h*rnd(.3,1),vx:rnd(-.03,.03),vy:-rnd(.06,.15),life:0,max:rnd(600,1100)*k,size:rnd(2,4)});}
   for(let q=parts.length-1;q>=0;q--){const o=parts[q];o.life+=dt;const life=o.life/o.max;if(life>=1){parts.splice(q,1);continue;}o.x+=o.vx*dt;o.y+=o.vy*dt;
    if(o.kind==='s'){g.globalCompositeOperation='source-over';g.globalAlpha=Math.sin(life*Math.PI)*.55;const s=o.size*(1+life*1.2);g.drawImage(smoke,o.x-s,o.y-s,s*2,s*2);}
    else{g.globalCompositeOperation='lighter';g.globalAlpha=1-life;const s=o.size*3;g.drawImage(o.kind==='p'?pink:crimson,o.x-s,o.y-s,s*2,s*2);}}
   g.globalCompositeOperation='source-over';g.globalAlpha=1;
   
   if(t>=SWING+50*k&&t<HIT+260*k){const p=.22+.78*ease((t-SWING-50*k)/(ARRIVE-SWING-50*k));const px=A.cx+(T.cx-A.cx)*Math.min(1,p)+(t>ARRIVE?(t-ARRIVE)/k*.5*cux:0),py=A.cy+(T.cy-A.cy)*Math.min(1,p)+(t>ARRIVE?(t-ARRIVE)/k*.5*cuy:0);
    const ang=Math.atan2(T.cy-A.cy,T.cx-A.cx),R=T.h*(.4+.45*p),fade=t>ARRIVE?Math.max(0,1-(t-ARRIVE)/(380*k)):1;
    for(let q=6;q>=1;q--){const b=Math.max(0,p-q*.03);crescent(A.cx+(T.cx-A.cx)*b,A.cy+(T.cy-A.cy)*b,ang,R,R*.16,fade*.08*(7-q));}
    crescent(px,py,ang,R,R*.2,fade);
    if(Math.random()<.9)for(let q=0;q<(few?2:4);q++)parts.push({kind:'s',x:px+rnd(-R,R)*.4,y:py+rnd(-R,R)*.6,vx:rnd(-.03,.03),vy:rnd(-.03,.03),life:0,max:rnd(500,900)*k,size:rnd(16,30)});}
   
   if(t>=ARRIVE-40*k&&t<SPLIT+260*k){const p=ease((t-ARRIVE+40*k)/(120*k)),fade=t>SPLIT?Math.max(0,1-(t-SPLIT)/(260*k)):1,ext=clen*.35;
    const sx=cx0-cux*ext,sy=cy0-cuy*ext,L2=(clen+ext*2)*p;g.globalAlpha=fade;g.lineCap='round';g.shadowColor='#ff2a55';g.shadowBlur=22;g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+cux*L2,sy+cuy*L2);g.stroke();g.shadowBlur=0;g.globalAlpha=1;}
   
   if(t>=HIT&&t<HIT+1400*k){const u=(t-HIT)/(1400*k),open=u<.18?ease(u/.18):u<.55?1:Math.max(0,1-ease((u-.55)/.45)),wd=Math.max(T.w*.16,26)*open;
    const mx=T.x+T.w*(CUT[0]+CUT[1])/2,my=T.cy;g.save();g.translate(mx,my);
    const pts=(side)=>riftJag.map(([j1,j2],i)=>{const s=-riftL/2+riftL*i/riftN,taper=Math.max(0,1-Math.abs(s)/(riftL/2))**.6,o=wd*(side?j1:j2)*taper*(.35+.65*Math.min(1,Math.abs(s)<clen*.6?1:.6));return [cux*s+(side?1:-1)*cnx*o,cuy*s+(side?1:-1)*cny*o];});
    g.save();g.beginPath();g.rect(-W*2,-H*2,W*4,H*4);g.rect(T.x-mx-3,T.y-my-3,T.w+6,T.h+6);g.clip('evenodd');
    const p1=pts(1),p2=pts(0).reverse();g.beginPath();[...p1,...p2].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
    g.shadowColor='#ff1f4f';g.shadowBlur=26;g.fillStyle='#000';g.fill();g.shadowBlur=0;g.lineWidth=1.5;g.strokeStyle='rgba(255,120,150,.85)';g.stroke();g.restore();
    
    if(open>.3&&Math.random()<.8){const s=rnd(-clen,clen);parts.push({kind:'p',x:mx+cux*s,y:my+cuy*s,vx:cnx*rnd(-.15,.15),vy:cny*rnd(-.15,.15),life:0,max:rnd(300,600)*k,size:rnd(2,3.5)});}
    g.restore();}
   if(t<END||parts.length)requestAnimationFrame(frame);else cv.remove();}
  requestAnimationFrame(frame);
  
  const banner=el('ds-banner','','b');banner.innerHTML='DIMENSION SLASH';
  go(banner,[{transform:'translate(-50%,-50%) scale(1.35) skewX(-8deg)',opacity:0,letterSpacing:'.4em'},{transform:'translate(-50%,-50%) scale(1) skewX(-8deg)',opacity:1,letterSpacing:'.06em',offset:.15},{transform:'translate(-50%,-50%) scale(1.02) skewX(-8deg)',opacity:1,offset:.8},{transform:'translate(-50%,-50%) scale(1.08) skewX(-8deg)',opacity:0}],{duration:1650*k,delay:480*k,easing:'cubic-bezier(.2,.8,.3,1)'});
  
  go(el('ds-flash'),[{opacity:0},{opacity:.95,offset:.15},{opacity:0}],{duration:200*k,delay:HIT,easing:'ease-out'});
  go(el('ds-mono'),[{opacity:1},{opacity:1,offset:.6},{opacity:0}],{duration:260*k,delay:HIT+60*k,easing:'linear'});
  setTimeout(()=>{arena?.classList.add('ds-shake');setTimeout(()=>arena?.classList.remove('ds-shake'),600*k);},HIT);
  setTimeout(()=>{try{if(main&&main.isConnected)split(main,CUT,k,dies,find);}catch{}},SPLIT);}
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||storyImpact.action!=='dslash'||played.has(storyImpact)||typeof storyAnimating==='undefined'||!storyAnimating)return;const actor=document.querySelector('.uses-dslash');if(!actor)return;
   const ti=storyImpact.dslashTarget,main=document.querySelector('.story-battle [data-story-target="'+ti+'"],.story-battle [data-infinity-target="'+ti+'"],.story-battle [data-duel-target="'+ti+'"]'),target=(main&&(main.closest('.dslash-hit')||main.parentElement))||document.querySelector('.dslash-hit');if(!target)return;played.add(storyImpact);
   const hit=Array.isArray(storyImpact.atomicHits)?storyImpact.atomicHits[ti]:null,dies=!!(hit&&hit.damage>0&&Number(hit.oldHp)-Number(hit.damage)<=0);
   if(typeof reducedMotion==='function'&&reducedMotion())return;const find=()=>document.querySelector('.story-battle [data-story-target="'+ti+'"],.story-battle [data-infinity-target="'+ti+'"],.story-battle [data-duel-target="'+ti+'"]');run(actor,target,main||target.querySelector('button')||target,dies,find);}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"yami-dslash.js");}
/* higuruma-domaine.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const light=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}};
 const reduced=()=>{try{return typeof reducedMotion==='function'?reducedMotion():matchMedia('(prefers-reduced-motion: reduce)').matches;}catch{return false;}};
 const T=11.3,K=.5; 
 const later=(f,ms)=>setTimeout(f,ms*K);
 
 const voice={file:'assets/higuruma-domaine.mp3',buffer:null,loading:null};
 const ctxOf=()=>typeof gameAudio==='function'?gameAudio():null;
 function prepare(){if(voice.buffer||voice.loading)return voice.loading;const ctx=ctxOf();if(!ctx?.decodeAudioData)return null;voice.loading=fetch(voice.file).then(r=>{if(!r.ok)throw Error('higuruma audio');return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>voice.buffer=b).catch(()=>{voice.loading=null;});return voice.loading;}
 const soundOn=()=>{try{return typeof state!=='undefined'&&state.sound&&!document.hidden;}catch{return false;}};
 function playVoice(){const ctx=ctxOf();if(!ctx?.createBufferSource||!soundOn())return;const t0=ctx.currentTime;
  const go=buf=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);const lag=Math.max(0,ctx.currentTime-t0);if(lag>buf.duration-1)return;s.start(ctx.currentTime,lag);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
  const run=()=>{if(voice.buffer)go(voice.buffer);else{const p=prepare();if(p)p.then(b=>{if(b&&ctx.currentTime<t0+2)go(b);});}};
  if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
 
 function gavelSound(){const ctx=ctxOf();if(!ctx?.createOscillator||!soundOn())return;try{
  const knock=(at,vol)=>{const o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();o.type='triangle';o.frequency.setValueAtTime(210,at);o.frequency.exponentialRampToValueAtTime(70,at+.12);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.004);g.gain.exponentialRampToValueAtTime(.001,at+.22);f.type='lowpass';f.frequency.value=1400;o.connect(f);f.connect(g);g.connect(ctx.destination);o.start(at);o.stop(at+.25);
   const n=ctx.createBufferSource(),nb=ctx.createBuffer(1,Math.round(ctx.sampleRate*.05),ctx.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);n.buffer=nb;const ng=ctx.createGain(),bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1800;bp.Q.value=.9;ng.gain.value=vol*.7;n.connect(bp);bp.connect(ng);ng.connect(ctx.destination);n.start(at);
   if(typeof trackTechniqueAudio==='function'){trackTechniqueAudio(o,g);trackTechniqueAudio(n,ng);}};
  const t=ctx.currentTime+.01;knock(t,.55);knock(t+.16,.4);}catch{}}
 
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('higLayer')||document.createElement('div');L.id='higLayer';L.className='hig-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 
 const rect=e=>{const r=e.getBoundingClientRect(),l=layer(),o=l.getBoundingClientRect(),sx=(o.width/(l.offsetWidth||o.width))||1,sy=(o.height/(l.offsetHeight||o.height))||1,x=(r.left-o.left)/sx,y=(r.top-o.top)/sy,w=r.width/sx,h=r.height/sy;return {x,y,w,h,cx:x+w/2,cy:y+h/2};};
 const size=()=>{const l=layer();return {W:l.offsetWidth||innerWidth,H:l.offsetHeight||innerHeight};};
 function el(cls,css,tag='i'){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;layer().append(e);return e;}
 const go=(e,kf,o)=>{o={...o};if(o.duration)o.duration*=K;if(o.delay)o.delay*=K;const a=e.animate(kf,{fill:'forwards',easing:'linear',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 
 
 
 const A=n=>'assets/higuruma/'+n+'.webp';
 const IMGS=['balance-teal','cercle-teal','cercle-rouge','pilier-teal','pilier-blanc','anneau','laser-rouge','sceau-rouge','sang-1','sang-2','domaine-carte',...[1,2,3,4,5,6].flatMap(i=>['fumee-rouge-'+i,'fumee-teal-'+i])];
 const cache={};function img(n){if(!cache[n]){const i=new Image();i.decoding='async';i.src=A(n);cache[n]=i;}return cache[n];}
 let warmed=false;function warm(){if(warmed)return;warmed=true;IMGS.forEach(img);['slash_p1_1','slash1_1','hit1_1'].forEach(k=>{const i=new Image();i.decoding='async';i.src='assets/ga/'+k+'.webp?v=2911';cache['ga-'+k]=i;});}
 function pic(cls,name,css){const e=el(cls,css,'img');e.src=A(name);e.alt='';e.draggable=false;return e;}
 let running=false;
 const sideEls=side=>[...document.querySelectorAll('.story-battle .story-fighter[data-fighter-side="'+side+'"]')];
 
 function domain(imp){const hd=imp.higDomain,caster=sideEls(hd.side)[hd.index];if(!caster)return;
  const fside=hd.side==='enemy'?'player':'enemy',foes=sideEls(fside).map((f,i)=>f.classList.contains('is-fainted')?-1:i).filter(i=>i>=0);
  if(reduced())return;
  warm();
  running=true;later(()=>running=false,T*1000+400);
  setTimeout(()=>stage(caster,foes,fside),60);
  
  
  const cs=caster.getAttribute('data-fighter-side'),cid=caster.getAttribute('data-fighter-id'),tIdx=Number.isInteger(imp.enemy)&&imp.enemy>=0?imp.enemy:null;
  setTimeout(()=>cutFrom(cs,cid,fside,tIdx),CUT_AT-FLY);}
 const CUT_AT=4100,FLY=300;
 const go2=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',easing:'linear',...o});a.onfinish=()=>e.remove();return a;};
 function slashSound(){const ctx=ctxOf();if(!ctx?.createBufferSource||!soundOn())return;try{const t=ctx.currentTime+.01,len=Math.round(ctx.sampleRate*.42),nb=ctx.createBuffer(1,len,ctx.sampleRate),d=nb.getChannelData(0);
  for(let i=0;i<len;i++){const k=i/len;d[i]=(Math.random()*2-1)*(k<.7?Math.pow(k/.7,2):Math.pow((1-k)/.3,3));}
  const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=nb;bp.type='bandpass';bp.frequency.setValueAtTime(900,t);bp.frequency.exponentialRampToValueAtTime(5200,t+.3);bp.Q.value=1.2;g.gain.value=.5;n.connect(bp);bp.connect(g);g.connect(ctx.destination);n.start(t);
  const o=ctx.createOscillator(),og=ctx.createGain();o.type='sawtooth';o.frequency.setValueAtTime(2400,t+.3);o.frequency.exponentialRampToValueAtTime(600,t+.5);og.gain.setValueAtTime(0,t+.3);og.gain.linearRampToValueAtTime(.12,t+.305);og.gain.exponentialRampToValueAtTime(.001,t+.55);o.connect(og);og.connect(ctx.destination);o.start(t+.3);o.stop(t+.6);
  if(typeof trackTechniqueAudio==='function'){trackTechniqueAudio(n,g);trackTechniqueAudio(o,og);}}catch{}}
 function cutFrom(cs,cid,fside,tIdx){try{const c=document.querySelector('.story-battle .story-fighter[data-fighter-side="'+cs+'"][data-fighter-id="'+cid+'"]');
  const foes=sideEls(fside);const t=foes.find(f=>f.classList.contains('impact-hit'))||(tIdx!=null?foes[tIdx]:null);if(!c||!t)return;
  const A0=rect(c.querySelector(':scope>button')||c),B=rect(t.querySelector(':scope>button')||t),dx=B.cx-A0.cx,dy=B.cy-A0.cy,ang=Math.atan2(dy,dx)*180/Math.PI;
  slashSound();
  
  const gl=el('hig-cast','left:'+A0.cx+'px;top:'+A0.cy+'px;width:'+(A0.w*1.6)+'px;height:'+(A0.w*1.6)+'px');go2(gl,[{opacity:0,transform:'translate(-50%,-50%) scale(.4)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.35},{opacity:0,transform:'translate(-50%,-50%) scale(1.3)'}],{duration:420});
  
  const sw=A0.w*1.25;const cr=el('hig-crescent','left:0;top:0;width:'+sw+'px;height:'+(sw*343/281)+'px','img');cr.src='assets/ga/slash_p1_1.webp?v=2911';cr.alt='';
  const pos=k=>'translate('+(A0.cx+dx*k)+'px,'+(A0.cy+dy*k)+'px) translate(-50%,-50%) rotate('+(ang+180)+'deg)';
  go2(cr,[{opacity:0,transform:pos(0)+' scale(.5)'},{opacity:1,transform:pos(.12)+' scale(1)',offset:.15},{opacity:1,transform:pos(1)+' scale(1.15)',offset:.92},{opacity:0,transform:pos(1.08)+' scale(1.3)'}],{duration:FLY+40,easing:'ease-in'});
  for(let i=1;i<=3;i++){const tr=el('hig-crescent is-trail','left:0;top:0;width:'+sw+'px;height:'+(sw*343/281)+'px','img');tr.src=cr.src;tr.alt='';go2(tr,[{opacity:0,transform:pos(0)},{opacity:.5/i,transform:pos(.1)+' scale(.95)',offset:.2},{opacity:.35/i,transform:pos(.96)},{opacity:0,transform:pos(1)}],{duration:FLY+40,delay:i*35,easing:'ease-in'});}
  
  setTimeout(()=>{if(!t.isConnected)return;const R=rect(t.querySelector(':scope>button')||t),L2=Math.hypot(R.w,R.h)*1.25,cut=-(Math.atan2(R.h,R.w)*180/Math.PI);
   const fl=el('hig-cutflash','left:'+R.x+'px;top:'+R.y+'px;width:'+R.w+'px;height:'+R.h+'px');go2(fl,[{opacity:.95},{opacity:0}],{duration:260,easing:'ease-out'});
   const scar=el('hig-scar','left:'+R.cx+'px;top:'+R.cy+'px;width:'+L2+'px');go2(scar,[{opacity:1,transform:'translate(-50%,-50%) rotate('+cut+'deg) scaleX(.05)'},{opacity:1,transform:'translate(-50%,-50%) rotate('+cut+'deg) scaleX(1)',offset:.08},{opacity:.9,transform:'translate(-50%,-50%) rotate('+cut+'deg) scaleX(1)',offset:.6},{opacity:0,transform:'translate(-50%,-50%) rotate('+cut+'deg) scaleX(1.04)'}],{duration:900});
   const ln=el('hig-cutline','left:'+R.cx+'px;top:'+R.cy+'px;width:'+(L2*1.15)+'px;height:'+(L2*1.15*49/364)+'px','img');ln.src='assets/ga/slash1_1.webp?v=2911';ln.alt='';go2(ln,[{opacity:0,transform:'translate(-50%,-50%) rotate('+cut+'deg) translateX(-40%) scaleX(.2)'},{opacity:1,transform:'translate(-50%,-50%) rotate('+cut+'deg) translateX(0) scaleX(1)',offset:.3},{opacity:0,transform:'translate(-50%,-50%) rotate('+cut+'deg) translateX(18%) scaleX(1.1)'}],{duration:340,easing:'ease-out'});
   const st=el('hig-cutstar','left:'+R.cx+'px;top:'+R.cy+'px;width:'+(R.w*.9)+'px;height:'+(R.w*.9*113/66)+'px','img');st.src='assets/ga/hit1_1.webp?v=2911';st.alt='';go2(st,[{opacity:0,transform:'translate(-50%,-50%) scale(.3) rotate(0)'},{opacity:1,transform:'translate(-50%,-50%) scale(1.1) rotate(20deg)',offset:.25},{opacity:0,transform:'translate(-50%,-50%) scale(1.4) rotate(35deg)'}],{duration:380});
   
   const b=t.querySelector(':scope>button');if(b&&b.animate){const ox=Math.cos(cut*Math.PI/180)*7,oy=Math.sin(cut*Math.PI/180)*7;
    b.animate([{translate:'0 0'},{translate:ox+'px '+oy+'px',offset:.25},{translate:'0 0'}],{duration:420,easing:'ease-out'});}
  },FLY);}catch{}}
 function stage(caster,foes,fside){if(!caster.isConnected)return;
  playVoice();
  const lt=light(),{W,H}=size(),C=rect(caster),side=caster.getAttribute('data-fighter-side'),fid=caster.getAttribute('data-fighter-id');
  const findCaster=()=>document.querySelector('.story-battle .story-fighter[data-fighter-side="'+side+'"][data-fighter-id="'+fid+'"]');
  
  const wash=el('hig-wash');go(wash,[{opacity:0},{opacity:1,offset:.06},{opacity:1,offset:.82},{opacity:.55,offset:.9},{opacity:0}],{duration:T*1000});
  const teal=el('hig-teal');go(teal,[{opacity:0},{opacity:0,offset:.83},{opacity:1,offset:.87},{opacity:.85,offset:.95},{opacity:0}],{duration:T*1000});
  
  const art=pic('hig-art','domaine-carte','');go(art,[{opacity:0,filter:'brightness(3)'},{opacity:1,filter:'brightness(1.6)',offset:.04},{opacity:1,filter:'brightness(1)',offset:.1},{opacity:1,offset:.9},{opacity:0}],{duration:T*1000});
  const follow=()=>{if(!art.isConnected)return;const c=findCaster();const b=c&&(c.querySelector(':scope>button')||c);if(b){const r=rect(b);const st=art.style;st.left=r.x+'px';st.top=r.y+'px';st.width=r.w+'px';st.height=r.h+'px';}requestAnimationFrame(follow);};follow();
  
  const pw=C.w*1.5;pic('hig-pillar','pilier-teal','left:'+(C.cx-pw/2)+'px;top:'+(-C.h*.2)+'px;width:'+pw+'px;height:'+(C.y+C.h*1.25)+'px');
  go(layer().lastChild,[{opacity:0,transform:'scaleX(.2)'},{opacity:.9,transform:'scaleX(1)',offset:.05},{opacity:.7,offset:.3},{opacity:.35,offset:.6},{opacity:.7,offset:.86},{opacity:0}],{duration:T*1000});
  const cw=C.w*1.9;const circ=pic('hig-circle','cercle-teal','left:'+(C.cx-cw/2)+'px;top:'+(C.y+C.h-cw*.3)+'px;width:'+cw+'px;height:'+cw+'px');
  go(circ,[{opacity:0,transform:'rotateX(68deg) rotate(0deg) scale(.4)'},{opacity:1,transform:'rotateX(68deg) rotate(40deg) scale(1)',offset:.08},{opacity:.85,transform:'rotateX(68deg) rotate(300deg) scale(1)',offset:.85},{opacity:0,transform:'rotateX(68deg) rotate(360deg) scale(1.1)'}],{duration:T*1000});
  
  const banner=el('hig-banner','','b');banner.innerHTML='<small>領域展開 · DOMAINE</small>TRIBUNAL D’EXÉCUTION<em>誅伏賜死</em>';
  go(banner,[{transform:'translate(-50%,-50%) scale(1.25)',opacity:0,letterSpacing:'.3em'},{transform:'translate(-50%,-50%) scale(1)',opacity:1,letterSpacing:'.05em',offset:.14},{transform:'translate(-50%,-50%) scale(1.02)',opacity:1,offset:.82},{transform:'translate(-50%,-50%) scale(1.06)',opacity:0}],{duration:2800,delay:600});
  
  go(el('hig-flash'),[{opacity:0},{opacity:.5,offset:.2},{opacity:0}],{duration:420,delay:4350});
  const NL=lt?6:10;for(let i=0;i<NL;i++){const x=W*(i+.5)/NL,len=Math.hypot(W,H)*1.1,a0=(i%2?1:-1)*rnd(14,34);const lz=pic('hig-laser','laser-rouge','left:'+(x-9)+'px;top:-20px;width:18px;height:'+len+'px');
   go(lz,[{opacity:0,transform:'rotate('+a0+'deg)'},{opacity:.95,transform:'rotate('+(a0*.4)+'deg)',offset:.2},{opacity:.8,transform:'rotate('+(-a0*.5)+'deg)',offset:.6},{opacity:0,transform:'rotate('+(-a0*.8)+'deg)'}],{duration:3600,delay:4400+i*60,easing:'ease-in-out'});}
  
  foes.forEach((fi,i)=>{const at=6600+i*260;later(()=>{const f=sideEls(fside)[fi];if(!f)return;const r=rect(f);
   const p=pic('hig-pillar','pilier-blanc','left:'+(r.cx-r.w*.6)+'px;top:'+(-r.h*.2)+'px;width:'+(r.w*1.2)+'px;height:'+(r.y+r.h*1.2)+'px');go(p,[{opacity:0,transform:'scaleX(.1)'},{opacity:.85,transform:'scaleX(1)',offset:.1},{opacity:.6,offset:.6},{opacity:0,transform:'scaleX(.6)'}],{duration:2400});
   const an=pic('hig-ring2','anneau','left:'+(r.cx-r.w*.75)+'px;top:'+(r.y+r.h-r.w*.25)+'px;width:'+(r.w*1.5)+'px;height:'+(r.w*.5)+'px');go(an,[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1)',offset:.15},{opacity:0,transform:'scale(1.3)'}],{duration:1600});
   slam(f,0,'JUGÉ',i===0);},at);});
  
  const cv=el('hig-canvas','','canvas');const dpr=Math.min(lt?1:1.5,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.cssText='left:0;top:0;width:'+W+'px;height:'+H+'px;opacity:1';const g=cv.getContext('2d');g.scale(dpr,dpr);
  const t0=performance.now(),NS=lt?10:18,smoke=[];for(let i=0;i<NS;i++)smoke.push({n:1+i%6,x:rnd(-.1,1.1)*W,y:H*rnd(.72,1.02),s:rnd(.9,1.8)*(lt?150:240),vx:rnd(-.012,.012),rot:rnd(0,6.3),vr:rnd(-.0002,.0002),born:rnd(0,1800)});
  const parts=[],N=lt?40:90;for(let i=0;i<N;i++)parts.push({x:rnd(0,W),y:rnd(H*.3,H*1.1),vy:rnd(.02,.07),vx:rnd(-.015,.015),s:rnd(1,3),born:rnd(0,8000),life:rnd(2500,4500)});
  function frame(now){const t=(now-t0)/K;g.clearRect(0,0,W,H);const tealMix=Math.min(1,Math.max(0,(t-9300)/600)),fade=t<600?t/600:t>T*1000-900?Math.max(0,(T*1000-t)/900):1,fire=t>7900&&t<10100?Math.sin(Math.PI*(t-7900)/2200):0;
   for(const s of smoke){const a=t-s.born;if(a<0)continue;const k=Math.min(1,a/1200),x=s.x+a*s.vx,ang=s.rot+a*s.vr,sz=s.s*(1+a/30000);
    for(const [n,al] of [['fumee-rouge-'+s.n,(1-tealMix)*(.55+fire*.35)],['fumee-teal-'+s.n,tealMix*.6]]){if(al<=.01)continue;const im=img(n);if(!im.complete||!im.naturalWidth)continue;g.globalAlpha=al*k*fade;g.save();g.translate(x,s.y);g.rotate(ang);g.drawImage(im,-sz/2,-sz/2,sz,sz*im.naturalHeight/im.naturalWidth);g.restore();}}
   g.globalCompositeOperation='lighter';for(const p of parts){const a=t-p.born;if(a<0||a>p.life)continue;const k=a/p.life,al=Math.sin(Math.PI*k)*.85*fade,y=p.y-a*p.vy,x=p.x+a*p.vx;g.globalAlpha=al;g.fillStyle=tealMix>.5?'#7af5dc':(k<.5?'#ffb25a':'#ff3a3a');g.beginPath();g.arc(x,y,p.s,0,Math.PI*2);g.fill();}
   g.globalCompositeOperation='source-over';g.globalAlpha=1;if(t<T*1000)requestAnimationFrame(frame);else cv.remove();}
  requestAnimationFrame(frame);
  later(()=>{if(L&&!L.childElementCount)L.remove();},T*1000+200);}
 
 function slam(f,at,word,sound){const r=rect(f),red=word==='CONDAMNÉ';
  if(red){const ss=r.w*1.15;const seal=pic('hig-seal','sceau-rouge','left:'+(r.cx-ss/2)+'px;top:'+(r.cy-ss/2)+'px;width:'+ss+'px;height:'+ss+'px');
   go(seal,[{opacity:0,transform:'rotate(-20deg) scale(2)'},{opacity:0,offset:.18},{opacity:.85,transform:'rotate(-8deg) scale(.95)',offset:.26},{opacity:.75,transform:'rotate(-8deg) scale(1)',offset:.8},{opacity:0,transform:'rotate(-8deg) scale(1.05)'}],{duration:1900,delay:at});
   [['sang-1',-1],['sang-2',1]].forEach(([n,sd],j)=>{const s=r.w*.9;const b=pic('hig-blood',n,'left:'+(r.cx-s/2+sd*r.w*.35)+'px;top:'+(r.cy-s/2-r.h*.1)+'px;width:'+s+'px;height:'+s+'px');go(b,[{opacity:0,transform:'scale(.2) rotate('+(sd*20)+'deg)'},{opacity:0,offset:.24},{opacity:1,transform:'scale(1) rotate('+(sd*20)+'deg)',offset:.32},{opacity:0,transform:'scale(1.25) translateY(12%) rotate('+(sd*20)+'deg)'}],{duration:1500,delay:at+j*60});});}
  else{const bs=r.w*.55;const b=pic('hig-mini','balance-teal','left:'+(r.cx-bs/2)+'px;top:'+(r.y-bs*.75)+'px;width:'+bs+'px;height:'+(bs*312/305)+'px');go(b,[{opacity:0,transform:'translateY(-40%)'},{opacity:0,offset:.15},{opacity:1,transform:'translateY(0) rotate(-6deg)',offset:.3},{opacity:1,transform:'rotate(5deg)',offset:.6},{opacity:0,transform:'rotate(0deg)'}],{duration:1900,delay:at});}
  const st=el('hig-stamp'+(red?' is-red':''),'left:'+r.cx+'px;top:'+r.cy+'px','b');st.innerHTML='<small>⚖</small>'+word;
  go(st,[{opacity:0,transform:'translate(-50%,-50%) rotate(-12deg) scale(2.2)'},{opacity:0,transform:'translate(-50%,-50%) rotate(-12deg) scale(2.2)',offset:.2},{opacity:1,transform:'translate(-50%,-50%) rotate(-12deg) scale(.95)',offset:.27},{opacity:1,transform:'translate(-50%,-50%) rotate(-12deg) scale(1)',offset:.8},{opacity:0,transform:'translate(-50%,-50%) rotate(-12deg) scale(1.05)'}],{duration:1900,delay:at});
  later(()=>{f.classList.add('hig-shake');setTimeout(()=>f.classList.remove('hig-shake'),380);if(sound)gavelSound();},at+480);}
 function sword(f,at){const r=rect(f);const s=el('hig-sword','left:'+r.cx+'px;top:'+r.cy+'px;width:'+(r.w*1.5)+'px');go(s,[{opacity:0,transform:'translate(-50%,-50%) rotate(-40deg) scaleX(.2)'},{opacity:1,transform:'translate(-50%,-50%) rotate(-40deg) scaleX(1)',offset:.25},{opacity:1,offset:.7},{opacity:0,transform:'translate(-50%,-50%) rotate(-40deg) scaleX(1.1)'}],{duration:1300,delay:at});}
 
 const done=new Set(),shown=new WeakSet();
 function scan(){try{
  if(typeof storyImpact!=='undefined'&&storyImpact&&storyImpact.higDomain&&typeof storyAnimating!=='undefined'&&storyAnimating&&!shown.has(storyImpact)&&!running){shown.add(storyImpact);domain(storyImpact);}
  
  {const bt=document.querySelector('.story-battle');if(bt){const on=typeof storyImpact!=='undefined'&&!!storyImpact?.higDomain&&typeof storyAnimating!=='undefined'&&storyAnimating&&!reduced();if(on!==bt.hasAttribute('data-hig-cut'))bt.toggleAttribute('data-hig-cut',on);}}
  document.querySelectorAll('.story-battle .px-src[data-px-key]').forEach(p=>{const k=p.getAttribute('data-px-key');if(!k||done.has(k))return;const cond=k.includes('CONDAMNÉ='),sw=k.includes('ÉPÉE DU BOURREAU=');if(!cond&&!sw)return;done.add(k);if(done.size>200)done.delete(done.values().next().value);if(reduced())return;const f=p.closest('.story-fighter');if(!f)return;
   const at=Math.round((typeof window.combatPxAt==='function'?window.combatPxAt():.35)*1000);if(cond)slam(f,at,'CONDAMNÉ',true);if(sw)sword(f,at+200);});
 }catch{}}
 
 
 window.higMarkImpact=function(imp,unit,side,index){try{if(!imp||imp.action!=='skill'||!unit||!(Number.isInteger(index)&&index>=0))return;const card=typeof cardById==='function'&&Number.isInteger(unit.cardId)?cardById(unit.cardId):null;
  const k=unit.rw||(typeof rwIdentify==='function'?rwIdentify(unit,card||unit):'');if(k==='higuruma')imp.higDomain={side,index};}catch{}};
 
 function hookMs(){const prev=window.pkMs;if(prev&&prev.__hig)return;const f=imp=>imp&&imp.higDomain&&!reduced()?Math.round(T*1000*K)+500:(typeof prev==='function'?prev(imp):0);f.__hig=true;window.pkMs=f;}
 hookMs();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hookMs);window.addEventListener?.('load',hookMs);
 window.higurumaFighterHTML=function(unit,index,enemy,battle,card){try{if(!unit)return '';let out='';const alive=unit.hp>0;
  if(alive&&unit.judged>0)out+='<span class="hig-tag is-judged" title="Sous jugement de Higuruma : utiliser sa technique = condamnation">⚖ JUGÉ · '+unit.judged+'</span>';
  else if(alive&&unit.convicted===true)out+='<span class="hig-tag is-convicted" title="Condamné : −50 % d’ATK jusqu’à sa prochaine attaque">⚖ CONDAMNÉ −50 %</span>';
  if(alive&&unit.confiscated===true)out+='<span class="hig-tag is-confiscated" title="Technique confisquée par l’Épée du bourreau">🔒 CONFISQUÉ</span>';
  const isHig=unit.rw==='higuruma'||(typeof rwIdentify==='function'&&rwIdentify(unit,card)==='higuruma');if(!isHig||!alive)return out;
  if(unit.sword===true)out+='<span class="hig-tag is-sword" title="Épée du bourreau : sa prochaine attaque confisque la technique de la cible">🗡 ÉPÉE DU BOURREAU</span>';
  return out;}catch{return '';}};
 document.addEventListener('pointerdown',e=>{if(e.target?.closest?.('.story-battle, .story-panel, [data-story-start], [data-tower-start]')){prepare();warm();}},{capture:true,passive:true});
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);scan();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();scan();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"higuruma-domaine.js");}
/* frieren-bh.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const light=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}};
 const played=new WeakSet(),playedReflect=new WeakSet();
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 

 let LR=null;function layerR(){const h=host();if(!LR){LR=document.getElementById('fbhReflect')||document.createElement('div');LR.id='fbhReflect';LR.className='fbh-rlayer';LR.setAttribute('aria-hidden','true');}if(LR.parentNode!==h)h.append(LR);return LR;}
 let L=null,useR=false;function layer(){if(useR)return layerR();const h=host();if(!L){L=document.getElementById('fbhLayer')||document.createElement('div');L.id='fbhLayer';L.className='fbh-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 function el(cls,css,tag='i'){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;layer().append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const speedK=()=>1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1);
 function moment(name){try{const b=document.querySelector('.story-battle');if(!b)return 600;const p=document.createElement('i');p.style.cssText='position:absolute;animation-delay:var('+name+',.6s)';b.append(p);const v=getComputedStyle(p).animationDelay;p.remove();return parseFloat(v)*(/ms/.test(v)?1:1000)||600;}catch{return 600;}}
 const NS='http://www.w3.org/2000/svg';
 const RUNES='ZOLTRAAK · VOLLZANBEL · JUDRADJIM · ÄUSSERE MAGIE · SCHWARZES LOCH · ';
 
 let uid=0;
 function sigil(size){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','-200 -200 400 400');s.setAttribute('width',size);s.setAttribute('height',size);const id='fbhR'+(++uid);
  const C=(r,w,dash,cls='')=>`<circle r="${r}" fill="none" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:''} class="fbh-stroke ${cls}" pathLength="1000"/>`;
  const star=[];for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5,b=-Math.PI/2+((i+2)%5)*Math.PI*2/5;const x1=Math.cos(a)*150,y1=Math.sin(a)*150,x2=Math.cos(b)*150,y2=Math.sin(b)*150;star.push(`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}" class="fbh-stroke" fill="none" stroke-width="3" pathLength="1000"/>`);}
  const small=[];for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5+Math.PI/5,x=Math.cos(a)*112,y=Math.sin(a)*112;small.push(`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${C(30,3)}${C(21,1.6,'40 14')}${C(10,2.4)}</g>`);}
  s.innerHTML=`<defs><path id="${id}" d="M0,-178 a178,178 0 1,1 -0.1,0"/><path id="${id}b" d="M0,-80 a80,80 0 1,1 -0.1,0"/></defs>
   <g class="fbh-spin">${C(194,3)}${C(184,1.4)}<text class="fbh-runes"><textPath href="#${id}">${RUNES.repeat(3)}</textPath></text>${C(166,2.6)}</g>
   <g class="fbh-spin-r">${star.join('')}${small.join('')}${C(150,1.6,'6 10')}</g>
   <g class="fbh-spin">${C(92,2.6)}<text class="fbh-runes fbh-runes-s"><textPath href="#${id}b">${RUNES.repeat(2)}</textPath></text>${C(70,2)}</g>`;
  return s;}
 
 function circleAt(cx,cy,size,{draw=1200,hold=1000,fade=500,delay=0,k=1,flat=false}={}){
   const w=document.createElement('div');w.className='fbh-circle'+(flat?' is-flat':'');w.style.cssText=`left:${cx}px;top:${cy}px;width:${size}px;height:${size}px`;const s=sigil(size);w.append(s);layer().append(w);
  const strokes=[...s.querySelectorAll('.fbh-stroke')],runes=[...s.querySelectorAll('.fbh-runes')];
  strokes.forEach((p,i)=>{p.style.strokeDasharray=p.getAttribute('stroke-dasharray')||'1000';p.animate([{strokeDashoffset:1000},{strokeDashoffset:0}],{duration:draw*k*rnd(.6,1),delay:delay+i*18*k,easing:'cubic-bezier(.3,.6,.3,1)',fill:'both'});});
  runes.forEach(t=>t.animate([{opacity:0},{opacity:1}],{duration:500*k,delay:delay+draw*k*.55,fill:'both'}));
  const total=delay+(draw+hold+fade)*k;
  w.animate([{opacity:0,transform:'translate(-50%,-50%) scale(.7) rotate(-20deg)'},{opacity:1,transform:'translate(-50%,-50%) scale(1) rotate(0)',offset:Math.min(.95,(delay+draw*k*.4)/total)},{opacity:1,transform:'translate(-50%,-50%) scale(1.02) rotate(14deg)',offset:Math.min(.97,(delay+(draw+hold)*k)/total)},{opacity:0,transform:'translate(-50%,-50%) scale(1.06) rotate(20deg)'}],{duration:total,easing:'linear',fill:'forwards'}).onfinish=()=>w.remove();
  return w;}
 function sketch(card,at,k){if(!card)return;setTimeout(()=>{const face=card.querySelector('button')||card;  const r=rect(face);const sk=el('fbh-sketch',`left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`);go(sk,[{opacity:0},{opacity:.9,offset:.1},{opacity:.6,offset:.6},{opacity:0}],{duration:1100*k,easing:'linear'});},at);}

 
 function canvas(){const W=innerWidth,H=innerHeight,cv=document.createElement('canvas');cv.className='fbh-canvas';const dpr=1;cv.width=W*dpr;cv.height=H*dpr;cv.style.cssText=`left:0;top:0;width:${W}px;height:${H}px`;layer().append(cv);const g=cv.getContext('2d');g.scale(dpr,dpr);return {cv,g,W,H};}

 function beam(g,A,T,p,fade,thick){
  const x2=A.cx+(T.cx-A.cx)*p,y2=A.cy+(T.cy-A.cy)*p;g.save();g.globalAlpha=fade;g.lineCap='round';
  for(const [w,c] of [[thick*3.4,'rgba(125,92,255,.16)'],[thick*2.4,'rgba(150,120,255,.3)'],[thick*1.5,'rgba(205,195,255,.75)'],[thick,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(A.cx,A.cy);g.lineTo(x2,y2);g.stroke();}
  g.restore();}

 
 function run(actor){
  const k=speedK(),A=rect(actor),few=light(),arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena');
  const PILLARS=900*k,CIRCLE=1350*k,FLASH=2750*k,FOLD=3450*k,END=4400*k;
  go(el('fbh-dark'),[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.78},{opacity:0}],{duration:END,easing:'linear'});
  const banner=el('fbh-banner','','b');banner.innerHTML='BLACK HOLE';
  go(banner,[{transform:'translate(-50%,-50%) scale(1.2)',opacity:0,letterSpacing:'.5em'},{transform:'translate(-50%,-50%) scale(1)',opacity:1,letterSpacing:'.12em',offset:.18},{transform:'translate(-50%,-50%) scale(1.02)',opacity:1,offset:.82},{transform:'translate(-50%,-50%) scale(1.06)',opacity:0}],{duration:1700*k,delay:150*k,easing:'cubic-bezier(.2,.8,.3,1)'});
  const aura=el('fbh-aura',`left:${A.cx}px;top:${A.cy}px;width:${A.w*2}px;height:${A.h*1.7}px`);go(aura,[{opacity:0},{opacity:.7,offset:.25},{opacity:1,offset:.62},{opacity:.4,offset:.85},{opacity:0}],{duration:END,easing:'linear'});
  
  const size=Math.min(innerWidth*.92,innerHeight*.8,Math.max(A.h*2.1,240)),ccy=Math.max(size/2,Math.min(innerHeight-size/2,A.cy)),ccx=Math.max(size/2,Math.min(innerWidth-size/2,A.cx));
  circleAt(ccx,ccy,size,{draw:1250,hold:(FOLD-CIRCLE)/k-1250,fade:450,delay:CIRCLE,k});
  
  setTimeout(()=>{go(el('fbh-flash'),[{opacity:0},{opacity:.92,offset:.12},{opacity:0}],{duration:420*k,easing:'ease-out'});arena?.classList.add('fbh-shake');setTimeout(()=>arena?.classList.remove('fbh-shake'),500*k);},FLASH);
  const core=el('fbh-core',`left:${ccx}px;top:${ccy}px;width:${A.h*.9}px;height:${A.h*.9}px`);
  go(core,[{opacity:0,transform:'translate(-50%,-50%) scale(.1)'},{opacity:0,transform:'translate(-50%,-50%) scale(.1)',offset:FLASH/END},{opacity:1,transform:'translate(-50%,-50%) scale(1.15)',offset:(FLASH+250*k)/END},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:FOLD/END},{opacity:0,transform:'translate(-50%,-50%) scale(.35)'}],{duration:END,easing:'linear'});
  
  const {cv,g,W,H}=canvas();const parts=[];const t0=performance.now();let last=t0;
  const cols=Array.from({length:few?5:9},()=>({x:A.cx+rnd(-1.6,1.6)*A.w,w:rnd(6,22),d:rnd(0,500)*k}));
  function frame(now){const dt=Math.min(40,now-last);last=now;const t=now-t0;g.clearRect(0,0,W,H);
   if(t>PILLARS*.4&&t<FLASH+200*k){for(const c of cols){const u=(t-PILLARS*.4-c.d)/(1300*k);if(u<=0||u>=1)continue;const a=Math.sin(u*Math.PI)*.55;const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,`rgba(235,230,255,${a})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(c.x-c.w/2,0,c.w,H);}}
   if(t>FLASH&&t<FOLD+300*k&&Math.random()<(few?.5:.9)){const ang=rnd(0,Math.PI*2),R=size*rnd(.3,.5);parts.push({x:ccx+Math.cos(ang)*R,y:ccy+Math.sin(ang)*R,life:0,max:rnd(380,650)*k});}
   for(let q=parts.length-1;q>=0;q--){const o=parts[q];o.life+=dt;const u=o.life/o.max;if(u>=1){parts.splice(q,1);continue;}const x=o.x+(ccx-o.x)*u*u,y=o.y+(ccy-o.y)*u*u;g.globalAlpha=1-u;g.fillStyle=u<.5?'#fff':'#c7b6ff';g.beginPath();g.arc(x,y,2.2*(1-u)+.6,0,Math.PI*2);g.fill();}
   g.globalAlpha=1;if(t<END||parts.length)requestAnimationFrame(frame);else cv.remove();}
  requestAnimationFrame(frame);}

 
 function reflect(fromEl,toEl,at,withSound){
  const k=speedK();setTimeout(()=>{if(!fromEl.isConnected||!toEl.isConnected)return;useR=true;try{const A=rect(fromEl.querySelector('button')||fromEl),T=rect(toEl.querySelector('button')||toEl),few=light();
   if(withSound&&typeof playTransformVoice==='function'&&typeof state!=='undefined'&&state.sound){try{if(typeof prepareTransformVoice==='function')prepareTransformVoice('bhreflect');playTransformVoice('bhreflect');}catch{}}
    
   {const lab=document.createElement('b');lab.className='fbh-renvoi';lab.style.cssText=`left:${A.cx}px;top:${A.y}px`;layerR().append(lab);lab.textContent='RENVOYÉ !';go(lab,[{opacity:0,transform:'translate(-50%,-60%) scale(1.8) rotate(-6deg)'},{opacity:1,transform:'translate(-50%,-100%) scale(1) rotate(-6deg)',offset:.14},{opacity:1,transform:'translate(-50%,-112%) scale(1) rotate(-6deg)',offset:.78},{opacity:0,transform:'translate(-50%,-130%) scale(.96) rotate(-6deg)'}],{duration:1500*k,easing:'ease-out'});}
    
   const PR=window.FRIEREN_REFLECT;if(PR&&PR.ready()){if(PR.play(layerR(),fromEl,toEl,k,few))return;}
   

   if(PR&&!fromEl.__fbhWait){fromEl.__fbhWait=1;const t=performance.now();Promise.race([PR.load(),new Promise(ok=>setTimeout(ok,8000))]) .then(()=>{delete fromEl.__fbhWait;if(PR.ready()&&fromEl.isConnected&&toEl.isConnected){useR=true;try{PR.play(layerR(),fromEl,toEl,k,few);}finally{useR=false;}}});return;}
   if(false){ }
   const size=Math.min(innerWidth*.6,Math.max(A.h*1.5,170));
   circleAt(A.cx,A.cy,size,{draw:260,hold:700,fade:350,k});
   const core=el('fbh-core',`left:${A.cx}px;top:${A.cy}px;width:${A.h*.6}px;height:${A.h*.6}px`);go(core,[{opacity:0,transform:'translate(-50%,-50%) scale(.2)'},{opacity:1,transform:'translate(-50%,-50%) scale(1.1)',offset:.2},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.55},{opacity:0,transform:'translate(-50%,-50%) scale(.3)'}],{duration:1100*k,easing:'ease-out'});
   const {cv,g,W,H}=canvas();const t0=performance.now(),FIRE=300*k,ARRIVE=470*k,END=1250*k,thick=Math.max(10,Math.min(A.w,T.w)*.32);
   const orb=el('fbh-orb',`left:${T.cx}px;top:${T.cy}px;width:${T.h*1.5}px;height:${T.h*1.5}px`);go(orb,[{opacity:0,transform:'translate(-50%,-50%) scale(.2)'},{opacity:0,transform:'translate(-50%,-50%) scale(.2)',offset:ARRIVE/END},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:(ARRIVE+120*k)/END},{opacity:.8,transform:'translate(-50%,-50%) scale(1.15)',offset:.75},{opacity:0,transform:'translate(-50%,-50%) scale(1.3)'}],{duration:END,easing:'linear'});
   function frame(now){const t=now-t0;g.clearRect(0,0,W,H);
    if(t>=FIRE&&t<END){const p=Math.min(1,(t-FIRE)/(ARRIVE-FIRE)),fade=t>END-300*k?Math.max(0,(END-t)/(300*k)):1;beam(g,A,T,p,fade,thick*(t>ARRIVE?1+Math.sin((t-ARRIVE)/40)*.06:1));
     if(!few&&t>ARRIVE)for(let q=0;q<3;q++){const s=rnd(0,1),x=A.cx+(T.cx-A.cx)*s,y=A.cy+(T.cy-A.cy)*s;g.globalAlpha=fade*.8;g.fillStyle='#fff';g.fillRect(x+rnd(-thick,thick),y+rnd(-thick,thick),rnd(1,3),rnd(6,16));}g.globalAlpha=1;}
    if(t<END)requestAnimationFrame(frame);else cv.remove();}
   requestAnimationFrame(frame);
   setTimeout(()=>go(el('fbh-flash'),[{opacity:0},{opacity:.7,offset:.15},{opacity:0}],{duration:300*k,easing:'ease-out'}),ARRIVE);
   sketch(toEl,ARRIVE,k);
  }finally{useR=false;}},at);}

 const find=(side,id)=>document.querySelector('.story-battle .story-team-row.'+side+' [data-fighter-id="'+id+'"]');
 const lead=()=>(window.FRIEREN_REFLECT?.ready()?610:470)*speedK();
 function check(){try{ if(window.FRIEREN_REFLECT&&!window.FRIEREN_REFLECT.ready()&&(document.querySelector('.story-battle .bh-idle')||[...document.querySelectorAll('.story-battle .story-fighter strong')].some(e=>/black hole/i.test(e.textContent))))window.FRIEREN_REFLECT.load();
  if(typeof storyImpact==='undefined'||!storyImpact||typeof storyAnimating==='undefined'||!storyAnimating)return;if(typeof reducedMotion==='function'&&reducedMotion())return;
  const I=storyImpact;
  if(I.action==='blackhole'&&window.FRIEREN_REFLECT&&!window.FRIEREN_REFLECT.ready())window.FRIEREN_REFLECT.load(); 
  if(I.action==='blackhole'&&!played.has(I)){const actor=document.querySelector('.story-battle .uses-blackhole');if(actor){played.add(I);run(actor);}}
  if(playedReflect.has(I))return;
  
  const rs=(I.reflects||[]).filter(r=>r.bh);
  if(rs.length){const pairs=rs.map(r=>[find('players',r.player),find('enemies',r.enemy)]);if(pairs.some(([a,b])=>!a||!b))return;playedReflect.add(I); requestAnimationFrame(()=>{const ca=typeof window.combatCounterAt==='function'?window.combatCounterAt():null,pk=I.action==='blackhole'&&typeof window.pkMs==='function'?window.pkMs(I)/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1)+350:0 ,at=Math.max(moment('--counter-moment'),ca!=null?ca*1000:0,pk+lead());pairs.forEach(([a,b],i)=>reflect(a,b,Math.max(0,at-lead())+i*140,i===0 ));});return;}
  
  const ds=I.bhReflects||[];
  if(ds.length){const pairs=ds.map(r=>[find('enemies',r.from),find('players',r.to)]);if(pairs.some(([a,b])=>!a||!b))return;playedReflect.add(I);const at=moment('--hit-moment');pairs.forEach(([a,b],i)=>reflect(a,b,Math.max(0,at-lead())+i*140,i===0));}
 }catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"frieren-bh.js");}
/* seiichi-fx.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const light=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}};
 const played=new WeakSet();
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('szLayer')||document.createElement('div');L.id='szLayer';L.className='sz-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 
 function ended(){return !!document.querySelector('.story-end-screen')||!document.querySelector('.story-battle');}
 function el(cls,css,tag='i'){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;layer().append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
 const glow=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.6)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c;})();
 const tint={};function sprite(col){if(tint[col])return tint[col];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.drawImage(glow,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,64,64);return tint[col]=c;}
 const fire=t=>t<.12?'#fff4d6':t<.3?'#ffd25a':t<.55?'#ff7a2a':t<.8?'#e8361a':'#8a1206';
 
 function feather(g,len,burn){const w=len*.24;g.beginPath();g.moveTo(0,-len/2);g.bezierCurveTo(w,-len*.25,w*.9,len*.25,0,len/2);g.bezierCurveTo(-w*.9,len*.25,-w,-len*.25,0,-len/2);
  const gr=g.createLinearGradient(0,-len/2,0,len/2);
  if(burn<=0){gr.addColorStop(0,'#2a2f45');gr.addColorStop(.5,'#0b0c14');gr.addColorStop(1,'#000');}
  else{gr.addColorStop(0,burn>.5?'#fff2c0':'#3a1a12');gr.addColorStop(.45,burn>.3?'#ff6a1a':'#2a0d08');gr.addColorStop(1,burn>.6?'#c21a06':'#0b0404');}
  g.fillStyle=gr;g.fill();g.strokeStyle=burn>0?'rgba(255,190,90,'+(.4+.6*burn)+')':'rgba(120,140,200,.45)';g.lineWidth=1;g.beginPath();g.moveTo(0,-len/2);g.lineTo(0,len/2);g.stroke();
  g.strokeStyle=burn>0?'rgba(255,120,40,.5)':'rgba(70,80,120,.5)';for(let i=-3;i<=3;i++){const y=i*len/8;g.beginPath();g.moveTo(0,y);g.lineTo(w*.8,y-len/10);g.moveTo(0,y);g.lineTo(-w*.8,y-len/10);g.stroke();}}
 
 
 const WING_IMG={};function wingImg(){if(!WING_IMG.c){const i=new Image();i.decoding='async';i.src='assets/seiichi-wing.webp';WING_IMG.c=i;}return WING_IMG.c;}
 try{wingImg();}catch{}
 const WX=170,WY=600,WW=1280;
 
 const ARM=[{x:0,y:600},{x:170,y:600},{x:225,y:118},{x:520,y:60},{x:800,y:70},{x:1250,y:140},{x:1400,y:170}];
 function armAt(x){for(let i=1;i<ARM.length;i++)if(ARM[i].x>=x){const p=ARM[i-1],q=ARM[i],f=(x-p.x)/(q.x-p.x||1);return {x,y:p.y+(q.y-p.y)*f};}return ARM[ARM.length-1];}
 
 
 function runWings(card,mode,healed=[],delay=0){
  const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),few=light(),W=innerWidth,H=innerHeight,suz=mode==='suzaku';
  const SW=suz?1750*k:0,GROW=450*k,BURST=suz?SW:650*k,OPEN=BURST+260*k,HEAL=2100*k,FADE=suz?2900*k:(270+2*1100+400+1500)*k,END=suz?3600*k:(270+2*1100+400+1500+600)*k;
  const dpr=Math.min(2,devicePixelRatio||1),cv=el('sz-canvas','left:0;top:0;width:'+W+'px;height:'+H+'px','canvas');cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);
  const embers=[],feathers=[],lines=[];const sp=(x,y,vx,vy,life,size,col)=>embers.push({x,y,vx,vy,life,age:0,size,col});
  let A=null,targets=[],start=0,last=0,burst=false,rained=false;
  const NSW=suz?(few?28:56):0,swirl=Array.from({length:NSW},(_,i)=>({a:i/NSW*Math.PI*2,r0:0,len:rnd(14,28),delay:rnd(0,.35),ign:rnd(.45,.8)}));
  
  
  
  
  
  const CYC=1100*k,NF=2,T0=GROW*.6,SETTLE=400*k,HOLDP=.65;
  function stroke(t){if(t<0)return 0;if(t<NF*CYC){const u=t/CYC%1;return u<.4?ease(u/.4):1-ease((u-.4)/.6);}const e=ease(clamp((t-NF*CYC)/SETTLE));return HOLDP*e+Math.sin((t-NF*CYC)/1000/k*2.4)*.03*e;}
  function pose(t){const o=ease(clamp(t/(GROW*1.3))),p=stroke(t-T0)*o,pl=stroke(t-T0-110*k)*o;
   const ang=p=>.85-1.15*p;return {o,F:ang(p)+(1-o)*.3,lag:ang(pl)+(1-o)*.3,sx:(.3+.7*o)*(.42+.58*p),sy:.35+.65*o};}
  function frame(now){if(ended()){cv.remove();card.classList.remove('sz-actor','sz-gaibu');return;}if(!start){start=now;last=now;A=rect(card);targets=(healed.length?healed:[]).map(rect);for(const f of swirl)f.r0=rnd(.9,1.6)*Math.max(A.w,A.h)*.8;}const t=now-start,dt=Math.min(50,now-last)/1000;last=now;g.clearRect(0,0,W,H);
   const S=A.h*1.05,y0=A.y+A.h*.28,fade=1-clamp((t-FADE)/(END-FADE-200*k));
   
   if(t<(suz?FADE:BURST+1500*k)&&Math.random()<(few?.7:1))for(let i=0;i<(few?1:2);i++)sp(A.x+rnd(.05,.95)*A.w,A.y+A.h*rnd(.75,1),rnd(-15,15),rnd(-170,-70),rnd(.4,.8),rnd(12,26)*(suz&&t>SW*.5&&t<OPEN?1.4:1),suz?fire(rnd(0,.7)):(Math.random()<.6?'#3a3f55':'#ff7a2a'));
   
   if(suz&&t<SW+120*k){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.25+.5*clamp(t/SW);g.drawImage(sprite('#ff5a1a'),A.cx-S*.8,A.cy-S*.7,S*1.6,S*1.4);g.restore();
    for(const f of swirl){const lt=t/SW-f.delay*.4;if(lt<0)continue;const p=clamp(lt/(1-f.delay*.4)),burn=clamp((p-f.ign)/.2),spin=f.a+p*Math.PI*3.2,rr=f.r0*(1-ease(p)*.85),x=A.cx+Math.cos(spin)*rr,y=A.cy+Math.sin(spin)*rr*.72,al=clamp(lt*6)*(1-clamp((t-SW)/(120*k)));
     g.save();g.translate(x,y);g.rotate(spin+Math.PI/2);g.globalAlpha=al;feather(g,f.len*(1+burn*.3),burn);g.restore();if(burn>.5&&Math.random()<(few?.15:.3))sp(x,y,rnd(-20,20),rnd(-80,-20),rnd(.25,.45),rnd(8,16),fire(rnd(0,.5)));}}
   
   if(!suz&&fade>0){const img=wingImg();if(img.complete&&img.naturalWidth){const P=pose(t),D=A.h*1.05,N=few?6:10,bend=(P.F-P.lag)*2.4;g.save();g.globalAlpha=fade*clamp(P.o*1.5);
     g.beginPath();g.rect(0,0,W,H);g.rect(A.x+A.w,A.y,-A.w,A.h);g.clip('evenodd');
     for(const side of [1,-1]){g.save();g.translate(A.cx+side*A.w*.3,y0);g.scale(side*P.sx,P.sy);g.rotate(-P.F);g.scale(D/1024,D/1024);g.translate(-WX,-WY);g.shadowColor='rgba(185,195,255,.75)';g.shadowBlur=4;
      for(let i=0;i<N;i++){const x0=i?WX+(WW-WX)*i/N:-10,x1=WX+(WW-WX)*(i+1)/N;g.save();g.beginPath();g.rect(x0-2,-10,x1-x0+4,1044);g.clip();g.drawImage(img,0,0,WW,1024);g.restore();
       const j=armAt(x1),w=(i+1)/N;g.translate(j.x,j.y);g.rotate(bend*w*2/N);g.translate(-j.x,-j.y);}
      g.restore();}
     g.restore();}}
   
   if(!burst&&t>=BURST){burst=true;go(el('sz-negative'),[{opacity:1},{opacity:1,offset:.6},{opacity:0}],{duration:170*k,easing:'steps(2,end)'});
    go(el('sz-flash',`left:${A.cx}px;top:${A.cy}px;width:${A.h*3}px;height:${A.h*3}px`),[{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:'translate(-50%,-50%) scale(1.4)',opacity:0}],{duration:600*k,delay:150*k,easing:'ease-out'});
    for(let i=0;i<(few?14:28);i++){const a=-Math.PI/2+rnd(-1.4,1.4);lines.push({a,r:rnd(.2,.5)*S,len:rnd(.5,1.1)*S,age:0,life:rnd(.25,.45)});}
    for(let i=0;i<(few?30:70);i++){const a=rnd(-Math.PI,0),v=rnd(120,380);sp(A.cx,A.cy-A.h*.1,Math.cos(a)*v,Math.sin(a)*v,rnd(.5,1),rnd(10,22),suz?fire(rnd(0,.7)):(Math.random()<.5?'#ff7a2a':'#3a3f55'));}
    for(let i=0;i<(few?20:(suz?30:60));i++){const a=rnd(-Math.PI,0),v=rnd(80,300);feathers.push({x:A.cx+rnd(-A.w,A.w)*.6,y:A.y+rnd(0,A.h*.5),vx:Math.cos(a)*v,vy:Math.sin(a)*v,rot:rnd(0,6),vr:rnd(-5,5),len:rnd(12,24),age:0,life:rnd(1.3,2.2),burn:suz&&Math.random()<.6});}
    if(!suz)go(el('sz-banner gaibu',`left:${A.cx}px;top:${Math.max(30,A.y-A.h*.5)}px`),[{transform:'translate(-50%,0) scale(.8)',opacity:0},{transform:'translate(-50%,0) scale(1)',opacity:1,offset:.15},{transform:'translate(-50%,0) scale(1)',opacity:1,offset:.8},{transform:'translate(-50%,-8px) scale(1.02)',opacity:0}],{duration:1600*k,easing:'ease-out'}).effect.target.innerHTML='GAIBU SUZAKU';}
   
   g.save();g.strokeStyle='rgba(255,240,220,.85)';g.lineCap='round';for(let i=lines.length-1;i>=0;i--){const l=lines[i];l.age+=dt/k;if(l.age>l.life){lines.splice(i,1);continue;}const p=l.age/l.life,r=l.r+p*S*1.2;g.globalAlpha=1-p;g.lineWidth=2.2*(1-p)+.5;g.beginPath();g.moveTo(A.cx+Math.cos(l.a)*r,A.cy+Math.sin(l.a)*r);g.lineTo(A.cx+Math.cos(l.a)*(r+l.len),A.cy+Math.sin(l.a)*(r+l.len));g.stroke();}g.restore();
   
   if(suz&&t>HEAL-200*k&&t<HEAL+500*k)for(const r of targets)for(let i=0;i<(few?1:3);i++)sp(r.x+rnd(.1,.9)*r.w,r.y-rnd(0,40),rnd(-15,15),rnd(180,340),rnd(.35,.6),rnd(8,16),Math.random()<.35?'#8affc0':fire(rnd(.05,.5)));
   if(suz&&!rained&&t>HEAL+250*k){rained=true;for(const r of targets)go(el('sz-heal',`left:${r.cx}px;top:${r.cy}px;width:${r.w*1.5}px;height:${r.h*1.2}px`),[{transform:'translate(-50%,-50%) scale(.6)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.3},{transform:'translate(-50%,-55%) scale(1.15)',opacity:0}],{duration:900*k,easing:'ease-out'});}
   
   for(let i=feathers.length-1;i>=0;i--){const f=feathers[i];f.age+=dt/k;if(f.age>f.life){feathers.splice(i,1);continue;}f.vy+=110*dt/k;f.vx*=.985;f.x+=f.vx*dt/k+Math.sin(f.age*4+f.rot)*.6;f.y+=f.vy*dt/k;f.rot+=f.vr*dt/k;g.save();g.translate(f.x,f.y);g.rotate(f.rot);g.globalAlpha=1-f.age/f.life;feather(g,f.len,f.burn?clamp(f.age*1.5):0);g.restore();}
   
   g.save();g.globalCompositeOperation='lighter';for(let i=embers.length-1;i>=0;i--){const e=embers[i];e.age+=dt/k;if(e.age>e.life){embers.splice(i,1);continue;}e.x+=e.vx*dt/k;e.y+=e.vy*dt/k;const a=1-e.age/e.life,s=e.size*(.5+a*.5);g.globalAlpha=a;g.drawImage(sprite(e.col),e.x-s/2,e.y-s/2,s,s);}g.restore();
   if(t<END||feathers.length||embers.length)requestAnimationFrame(frame);else cv.remove();}
  setTimeout(()=>{if(ended()){cv.remove();return;}card.classList.add(suz?'sz-actor':'sz-gaibu');setTimeout(()=>card.classList.remove('sz-actor','sz-gaibu'),END);if(suz)go(el('sz-dark'),[{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.75},{opacity:0}],{duration:END,easing:'ease-out'});requestAnimationFrame(frame);},delay);}
 
 
 function runIai(actor,target,at){
  const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),few=light(),W=innerWidth,H=innerHeight,PRE=170*k,END=PRE+750*k;
  setTimeout(()=>{const A=rect(actor),T=rect(target),dpr=Math.min(2,devicePixelRatio||1),cv=el('sz-canvas','left:0;top:0;width:'+W+'px;height:'+H+'px','canvas');cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);
   actor.classList.add('sz-iai');setTimeout(()=>actor.classList.remove('sz-iai'),PRE+260*k);
   const sparks=[],bits=[],len=Math.hypot(T.w,T.h)*.75,ang=-Math.PI/4+rnd(-.15,.15),cx=T.cx,cy=T.cy,dx=Math.cos(ang),dy=Math.sin(ang);let start=0,last=0,hit=false;
   function frame(now){if(ended()){cv.remove();return;}if(!start){start=now;last=now;}const t=now-start,dt=Math.min(50,now-last)/1000;last=now;g.clearRect(0,0,W,H);
    
    if(t<PRE+180*k){const p=clamp(t/PRE),f=1-clamp((t-PRE)/(180*k));g.save();g.lineCap='round';
     for(let i=-2;i<=2;i++){const off=i*Math.min(A.w,T.w)*.12,nx=-(T.cy-A.cy),ny=T.cx-A.cx,nl=Math.hypot(nx,ny)||1,ox=nx/nl*off,oy=ny/nl*off,x0=A.cx+ox,y0=A.cy+oy,x1=A.cx+(T.cx-A.cx)*p+ox,y1=A.cy+(T.cy-A.cy)*p+oy;
      const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,'+(.9-Math.abs(i)*.25)*f+')');g.strokeStyle=gr;g.lineWidth=(i?1.5:3.5);g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();}
     g.restore();}
    if(!hit&&t>=PRE){hit=true;
     go(el('sz-iai-flash',`left:${T.cx}px;top:${T.cy}px;width:${T.w*2.6}px;height:${T.w*2.6}px`),[{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:'translate(-50%,-50%) scale(1.2)',opacity:0}],{duration:380*k,easing:'ease-out'});
     go(el('sz-iai-word',`left:${T.cx+T.w*.55}px;top:${T.y+T.h*.1}px`),[{transform:'translate(-50%,0) scale(1.25)',opacity:0},{transform:'translate(-50%,0) scale(1)',opacity:1,offset:.12},{transform:'translate(-50%,0) scale(1)',opacity:1,offset:.7},{transform:'translate(-50%,-6px) scale(1)',opacity:0}],{duration:700*k,easing:'ease-out'}).effect.target.textContent='居合';
     for(let i=0;i<(few?14:30);i++){const u=rnd(-1,1),v=rnd(80,420),a=ang+(Math.random()<.5?-1:1)*Math.PI/2+rnd(-.5,.5);sparks.push({x:cx+dx*len*u*.5,y:cy+dy*len*u*.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:0,life:rnd(.15,.4),s:rnd(5,11)});}
     for(let i=0;i<(few?3:6);i++)bits.push({x:cx+rnd(-.3,.3)*T.w,y:cy+rnd(-.3,.3)*T.h,vx:rnd(-60,60),vy:rnd(-140,-40),rot:rnd(0,6),vr:rnd(-6,6),len:rnd(12,20),age:0,life:rnd(.8,1.2)});}
    
    if(t>=PRE){const p=clamp((t-PRE)/(70*k)),q=clamp((t-PRE-110*k)/(420*k)),a=1-q,half=len*(.5+.15*q);g.save();g.lineCap='round';g.globalCompositeOperation='lighter';
     const sx=cx-dx*half,sy=cy-dy*half,ex=sx+dx*half*2*p,ey=sy+dy*half*2*p,gap=q*Math.min(T.w,T.h)*.06,nx=-dy*gap,ny=dx*gap;
     for(const sgn of q>0?[1,-1]:[0]){g.shadowColor='rgba(220,235,255,1)';g.shadowBlur=18;g.strokeStyle='rgba(255,255,255,'+a+')';g.lineWidth=(q>0?2.4:4)*(1-q*.5);g.beginPath();g.moveTo(sx+nx*sgn,sy+ny*sgn);g.lineTo(ex+nx*sgn,ey+ny*sgn);g.stroke();}
     g.shadowBlur=0;g.strokeStyle='rgba(190,215,255,'+(.5*a)+')';g.lineWidth=10*(1-q);g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.stroke();g.restore();}
    g.save();g.globalCompositeOperation='lighter';for(let i=sparks.length-1;i>=0;i--){const e=sparks[i];e.age+=dt/k;if(e.age>e.life){sparks.splice(i,1);continue;}e.x+=e.vx*dt/k;e.y+=e.vy*dt/k;const a=1-e.age/e.life;g.globalAlpha=a;g.drawImage(sprite('#eef4ff'),e.x-e.s/2,e.y-e.s/2,e.s,e.s);}g.restore();
    for(let i=bits.length-1;i>=0;i--){const f=bits[i];f.age+=dt/k;if(f.age>f.life){bits.splice(i,1);continue;}f.vy+=260*dt/k;f.x+=f.vx*dt/k;f.y+=f.vy*dt/k;f.rot+=f.vr*dt/k;g.save();g.translate(f.x,f.y);g.rotate(f.rot);g.globalAlpha=1-f.age/f.life;feather(g,f.len,0);g.restore();}
    if(t<END||sparks.length||bits.length)requestAnimationFrame(frame);else cv.remove();}
   requestAnimationFrame(frame);},Math.max(0,at-PRE));}
 function runSuzaku(actor,healed){ 
  {const art=actor.querySelector('button img')?.getAttribute('src')||'',tr=s=>typeof yuroT==='function'?yuroT(s):s;if(art&&window.pkBanner)window.pkBanner({over:layer(),dur:1.05,col:'#ff6a2a',imgs:[{src:art,pos:'50% 24%',z:1},{src:art,pos:'50% 58%',z:1}],title:'SUZAKU',sub:tr('ULTI · SEIICHI SAMURA')});}
  runWings(actor,'suzaku',healed);}
 function runGaibu(card,delay){runWings(card,'gaibu',[],delay);}
 
 function moment(name){try{const b=document.querySelector('.story-battle');if(!b)return 600;const p=document.createElement('i');p.style.cssText='position:absolute;animation-delay:var('+name+',.6s)';b.append(p);const v=getComputedStyle(p).animationDelay;p.remove();return parseFloat(v)*(/ms/.test(v)?1:1000)||600;}catch{return 600;}}
 const playedIai=new WeakSet();
 const seiichiCardId=id=>{try{const c=(typeof cards!=='undefined'?cards:[]).find(x=>String(x.id)===String(id));return !!c&&typeof isSeiichiName==='function'&&isSeiichiName(c);}catch{return false;}};
 function checkIai(){if(playedIai.has(storyImpact))return;const I=storyImpact,base=!I.action||I.action==='attack';
   const lunge=document.querySelector('.story-battle .story-fighter.attack-lunge');
   if(base&&lunge&&seiichiCardId(lunge.dataset.fighterId)){const target=document.querySelector('.story-battle .story-fighter.impact-hit')||document.querySelector('.story-battle [data-fighter-id="'+I.enemy+'"]');if(!target)return;playedIai.add(I);if(typeof reducedMotion==='function'&&reducedMotion())return;runIai(lunge,target,moment('--hit-moment'));return;}
   const cl=document.querySelector('.story-battle .story-fighter.counter-lunge');
   if(cl&&seiichiCardId(cl.dataset.fighterId)){const target=document.querySelector('.story-battle .story-fighter.counter-hit')||document.querySelector('.story-battle .players [data-fighter-id="'+I.player+'"]');if(!target)return;playedIai.add(I);if(typeof reducedMotion==='function'&&reducedMotion())return;runIai(cl,target,moment('--counter-moment'));}}
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||typeof storyAnimating==='undefined'||!storyAnimating)return;checkIai();if(played.has(storyImpact))return;
   if(storyImpact.action==='guerison'){const actor=document.querySelector('.story-battle .uses-guerison');if(!actor)return;played.add(storyImpact);if(typeof reducedMotion==='function'&&reducedMotion())return;runSuzaku(actor,[...document.querySelectorAll('.story-battle .guerison-healed')]);}
   if(storyImpact.seiichiRise!==undefined){const card=document.querySelector('.story-battle [data-fighter-id="'+storyImpact.seiichiRise+'"]');if(!card)return;played.add(storyImpact);if(typeof reducedMotion==='function'&&reducedMotion())return;runGaibu(card,moment(storyImpact.seiichiRiseAt==='hit'?'--hit-moment':'--counter-moment'));}}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&ended()){L.replaceChildren();for(const c of document.querySelectorAll('.sz-actor,.sz-gaibu'))c.classList.remove('sz-actor','sz-gaibu');return;}if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"seiichi-fx.js");}
/* hashirama-senpo.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const fxN=n=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760?Math.ceil(n*.55):n;}catch{return n;}};
 const played=new WeakSet();
 const muted=()=>typeof state!=='undefined'&&state.sound===false;
  
 function fadeOut(a,ms=900){if(!a||a.paused||a.__fading)return;a.__fading=true;const v0=a.volume,t0=performance.now();const step=()=>{const p=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,v0*(1-p)*(1-p));if(p<1&&!a.paused)requestAnimationFrame(step);else{a.pause();}};requestAnimationFrame(step);}
 let voice=null;function sfx(endMs){try{if(muted())return null;voice=voice||new Audio('assets/hashirama-senpo-mokuton.mp3');const a=voice.cloneNode();a.volume=.6;a.play().catch(()=>{});
   a.addEventListener('timeupdate',()=>{if(a.duration&&a.duration-a.currentTime<=.9)fadeOut(a,Math.max(200,(a.duration-a.currentTime)*1000));});
   if(endMs)setTimeout(()=>fadeOut(a,700),Math.max(0,endMs-700));return a;}catch{return null;}}
  
 let ac=null;function thud(strength=1){try{if(muted())return;ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const t=ac.currentTime,out=ac.createGain();out.gain.value=.55*strength;out.connect(ac.destination);
   const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.22);g.gain.setValueAtTime(1,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(out);o.start(t);o.stop(t+.32);
   const len=Math.floor(ac.sampleRate*.12),b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);
   const n=ac.createBufferSource(),f=ac.createBiquadFilter(),ng=ac.createGain();n.buffer=b;f.type='bandpass';f.frequency.value=900;f.Q.value=.9;ng.gain.value=.8;n.connect(f).connect(ng).connect(out);n.start(t);}catch{}}
  
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('hsLayer')||document.createElement('div');L.id='hsLayer';L.className='hs-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 function el(cls,css,tag='i',parent){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;(parent||layer()).append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const HITS=[2750,3250,3750,4300]; 
 function run(actor,target){
  const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),A=rect(actor),T=rect(target),W=innerWidth,H=innerHeight,END=5600*k;
  const arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena');
  sfx(END+400);
  go(el('hs-veil'),[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.86},{opacity:0}],{duration:END});
  const t=el('hs-title','','div');t.innerHTML='<b lang="ja">仙法・木遁</b><span>SENPO MOKUTON</span>';
  go(t,[{opacity:0,transform:'translate(-50%,-50%) scale(1.3)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.07},{opacity:1,offset:.36},{opacity:0,transform:'translate(-50%,-50%) scale(.96)',offset:.46},{opacity:0}],{duration:END});
  for(let i=0;i<fxN(36);i++){const leaf=el('hs-leaf',`left:${rnd(0,W)}px;top:${H+10}px;--h:${Math.round(rnd(95,135))}`);go(leaf,[{transform:'translate(0,0) rotate(0)',opacity:0},{opacity:.9,offset:.15},{transform:`translate(${rnd(-120,120)}px,-${rnd(H*.5,H*1.05)}px) rotate(${rnd(-540,540)}deg)`,opacity:0}],{duration:rnd(2400,3800)*k,delay:rnd(0,1600)*k,easing:'cubic-bezier(.2,.6,.3,1)'});}
  
  const size=Math.min(H*.6,W*.5,470),lean=Math.round(Math.max(-W*.3,Math.min(W*.3,(T.cx-A.cx)*.5))),rise=-size*.92;
  const wrap=el('hs-statue-wrap',`width:${size}px;height:${size}px;left:${A.cx}px;top:${A.y+A.h}px`,'div');
  const st=el('hs-statue','','img',wrap);st.src='assets/hashirama-statue.webp';st.alt='';
  wrap.animate([
   {transform:'translate(-50%,0) scale(.55)',opacity:0,filter:'brightness(.4)',easing:'cubic-bezier(.2,.8,.3,1)'},
   {transform:`translate(-50%,${rise}px) scale(1)`,opacity:1,filter:'brightness(1)',offset:.3,easing:'cubic-bezier(.5,0,.3,1)'},
   {transform:`translate(-50%,${rise*.9}px) translateX(${lean}px) scale(1.04)`,opacity:1,filter:'brightness(1)',offset:.42},
   {transform:`translate(-50%,${rise*.9}px) translateX(${lean}px) scale(1.04)`,opacity:1,filter:'brightness(1)',offset:.84,easing:'cubic-bezier(.5,0,.8,.4)'},
   {transform:'translate(-50%,0) scale(.7)',opacity:0,filter:'brightness(.4)'}
  ],{duration:END,fill:'forwards'}).onfinish=()=>wrap.remove(); 
  for(let i=0;i<fxN(14);i++){const p=el('hs-dust',`left:${A.cx+rnd(-size*.4,size*.4)}px;top:${A.y+A.h}px`);go(p,[{transform:'translate(-50%,-50%) scale(.3)',opacity:.8},{transform:`translate(-50%,-50%) translate(${rnd(-80,80)}px,-${rnd(20,70)}px) scale(${rnd(1.6,2.6)})`,opacity:0}],{duration:1300*k,delay:rnd(150,700)*k,easing:'ease-out'});}
  
  const sx=A.cx+lean,sy=A.y+A.h+rise*.9+size/2,dx=(T.cx-sx)*.72,dy=(T.cy-sy)*.72;
  HITS.forEach((ms,n)=>{const at=ms*k,tilt=(n%2?1:-1)*5,last=n===HITS.length-1;
   st.animate([{transform:'translate(0,0) scale(1) rotate(0)'},{transform:`translate(${dx}px,${dy}px) scale(${last?1.2:1.12}) rotate(${tilt}deg)`,offset:.35,easing:'cubic-bezier(.2,.9,.3,1)'},{transform:'translate(0,0) scale(1) rotate(0)'}],{duration:(last?520:420)*k,delay:at-150*k,easing:'ease-in'});
   setTimeout(()=>{thud(last?1.25:1);
    const ring=el('hs-ring',`left:${T.cx}px;top:${T.cy}px`);go(ring,[{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:`translate(-50%,-50%) scale(${2.2+n*.35})`,opacity:0}],{duration:520*k,easing:'ease-out'});
    for(let i=0;i<fxN(last?16:10);i++){const s=el('hs-splinter',`left:${T.cx}px;top:${T.cy}px;rotate:${rnd(0,360)}deg`);go(s,[{transform:'translate(-50%,-50%) translate(0,0)',opacity:1},{transform:`translate(-50%,-50%) translate(${rnd(-170,170)}px,${rnd(-150,100)}px)`,opacity:0}],{duration:rnd(500,850)*k,easing:'cubic-bezier(.1,.7,.3,1)'});}
    target.classList.remove('hs-struck');void target.offsetWidth;target.classList.add('hs-struck');
    arena?.classList.remove('hs-shake');void arena?.offsetWidth;arena?.classList.add('hs-shake');
   },at);
  });
  setTimeout(()=>{target.classList.remove('hs-struck');arena?.classList.remove('hs-shake');},(HITS[HITS.length-1]+700)*k);
 }
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||storyImpact.action!=='senpo'||played.has(storyImpact)||typeof storyAnimating==='undefined'||!storyAnimating)return;const actor=document.querySelector('.uses-senpo');if(!actor)return;
   const main=document.querySelector('.story-battle [data-story-target="'+storyImpact.senpoTarget+'"],.story-battle [data-infinity-target="'+storyImpact.senpoTarget+'"],.story-battle [data-duel-target="'+storyImpact.senpoTarget+'"]'),target=(main&&(main.closest('.senpo-hit')||main.parentElement))||document.querySelector('.senpo-hit');if(!target)return;played.add(storyImpact);
   if(typeof reducedMotion==='function'&&reducedMotion()){sfx();return;}run(actor,target);}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"hashirama-senpo.js");}
/* black-freezer-orb.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const fxN=n=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760?Math.ceil(n*.55):n;}catch{return n;}};
 const played=new WeakSet();
 const muted=()=>typeof state!=='undefined'&&state.sound===false;
  
 function fadeOut(a,ms=800){if(!a||a.paused||a.__fading)return;a.__fading=true;const v0=a.volume,t0=performance.now();const step=()=>{const p=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,v0*(1-p)*(1-p));if(p<1&&!a.paused)requestAnimationFrame(step);else a.pause();};requestAnimationFrame(step);}
 let laugh=null;function sfx(endMs){try{if(muted())return;laugh=laugh||new Audio('assets/black-freezer-orb.mp3');const a=laugh.cloneNode();a.volume=1;a.play().catch(()=>{});
   a.addEventListener('timeupdate',()=>{if(a.duration&&a.duration-a.currentTime<=.8)fadeOut(a,Math.max(200,(a.duration-a.currentTime)*1000));});
   if(endMs)setTimeout(()=>fadeOut(a,700),Math.max(0,endMs-700));}catch{}}
 

 let ac=null;const bufs={};
 function decoded(file){ac=ac||new (window.AudioContext||window.webkitAudioContext)();return bufs[file]||(bufs[file]=fetch('assets/'+file).then(r=>r.arrayBuffer()).then(x=>ac.decodeAudioData(x)).catch(()=>null));}
 function clip(file,start,dur,vol){try{if(muted())return;const p=decoded(file);if(ac.state==='suspended')ac.resume();p.then(buf=>{if(!buf)return;const t=ac.currentTime,s=dur/1000,fo=Math.min(.5,s*.4),src=ac.createBufferSource(),g=ac.createGain();src.buffer=buf;
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.08);g.gain.setValueAtTime(vol,t+s-fo);g.gain.exponentialRampToValueAtTime(.0001,t+s);src.connect(g).connect(ac.destination);src.start(t,start,s+.05);}).catch(()=>{});}catch{}}
 const boom=()=>clip('cid-atomic.mp3',4.9,2300,.95);
  
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('bfLayer')||document.createElement('div');L.id='bfLayer';L.className='bf-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 function el(cls,css,tag='i',parent){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;(parent||layer()).append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 function run(actor,target){
  const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),A=rect(actor),T=rect(target),W=innerWidth,H=innerHeight,END=4000*k,THROW=1900*k,HIT=2100*k,APPEAR=300*k,FULL=950*k;  
  const arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena');
  decoded('cid-atomic.mp3'); 
  sfx(END+300);
  go(el('bf-veil'),[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.82},{opacity:0}],{duration:END});
   
  
  const art=actor.querySelector('.tcg-card-portrait,.portrait-card,img')||actor,C=rect(art),right=T.cx>=C.cx;
  const R=Math.min(84,Math.max(56,C.w*.5)),ox=right?C.x+C.w:C.x, oy=T.cy>C.cy+C.h/2?C.y+C.h:Math.max(R*.5,C.y),D=HIT+120*k;
   
  const orb=el('bf-orb',`left:${ox}px;top:${oy}px;width:${R*1.8}px;height:${R*1.8}px`,'div');el('bf-orb-img','','i',orb);
  orb.animate([
   {transform:'translate(-50%,-50%) scale(.2)',opacity:0,offset:0},
   {transform:'translate(-50%,-50%) scale(.2)',opacity:0,offset:APPEAR/D},
   {transform:'translate(-50%,-50%) scale(.4)',opacity:1,offset:(APPEAR+120*k)/D,easing:'cubic-bezier(.2,.7,.3,1)'},
   {transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:FULL/D},
   {transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:THROW/D,easing:'cubic-bezier(.7,0,1,.6)'},
   {transform:`translate(-50%,-50%) translate(${T.cx-ox}px,${T.cy-oy}px) scale(1)`,opacity:1,offset:HIT/D},
   {transform:`translate(-50%,-50%) translate(${T.cx-ox}px,${T.cy-oy}px) scale(.55)`,opacity:0}
  ],{duration:D,fill:'forwards'}).onfinish=()=>orb.remove();
  
  setTimeout(()=>{const len=Math.hypot(T.cx-ox,T.cy-oy),ang=Math.atan2(T.cy-oy,T.cx-ox)*180/Math.PI;const tr=el('bf-trail',`left:${ox}px;top:${oy}px;width:${len}px;height:${R*.55}px;rotate:${ang}deg`);go(tr,[{transform:'translateY(-50%) scaleX(0)',opacity:.9},{transform:'translateY(-50%) scaleX(1)',opacity:.8,offset:.45},{transform:'translateY(-50%) scaleX(1)',opacity:0}],{duration:(HIT-THROW)+350*k,easing:'ease-out'});},THROW);
  
  const big=Math.max(300,Math.min(W,H)*.62);
  setTimeout(()=>{boom();
   const dome=el('bf-dome',`left:${T.cx}px;top:${T.cy}px;width:${big}px;height:${big}px`,'div');el('bf-orb-img','','i',dome);
   go(dome,[{transform:'translate(-50%,-50%) scale(.18)',opacity:1},{transform:'translate(-50%,-50%) scale(.85)',opacity:1,offset:.28},{transform:'translate(-50%,-50%) scale(1.15)',opacity:0}],{duration:1150*k,easing:'cubic-bezier(.12,.8,.3,1)'});
   const glow=el('bf-glow',`left:${T.cx}px;top:${T.cy}px;width:${big*.5}px;height:${big*.5}px`);go(glow,[{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:'translate(-50%,-50%) scale(1.2)',opacity:0}],{duration:520*k,easing:'ease-out'});
   for(let n=0;n<2;n++){const ring=el('bf-ring',`left:${T.cx}px;top:${T.cy}px;width:${big*.4}px;height:${big*.4}px`);go(ring,[{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(-50%,-50%) scale(${2.6+n*.9})`,opacity:0}],{duration:(650+n*220)*k,delay:n*90*k,easing:'cubic-bezier(.1,.7,.3,1)'});}
   target.classList.add('bf-struck');arena?.classList.add('bf-shake');
   setTimeout(()=>{target.classList.remove('bf-struck');arena?.classList.remove('bf-shake');},700*k);
  },HIT);
 }
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||storyImpact.action!=='orb'||played.has(storyImpact)||typeof storyAnimating==='undefined'||!storyAnimating)return;const actor=document.querySelector('.uses-orb');if(!actor)return;
   const main=document.querySelector('.story-battle [data-story-target="'+storyImpact.orbTarget+'"],.story-battle [data-infinity-target="'+storyImpact.orbTarget+'"],.story-battle [data-duel-target="'+storyImpact.orbTarget+'"]'),target=(main&&(main.closest('.orb-hit')||main.parentElement))||document.querySelector('.orb-hit');if(!target)return;played.add(storyImpact);
   if(typeof reducedMotion==='function'&&reducedMotion()){sfx(2500);return;}run(actor,target);}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"black-freezer-orb.js");}
/* shanks-kamusari.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const played=new WeakSet();
 const muted=()=>typeof state!=='undefined'&&state.sound===false;
 const low=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}};
 function fadeOut(a,ms=800){if(!a||a.paused||a.__fading)return;a.__fading=true;const v0=a.volume,t0=performance.now();const step=()=>{const p=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,v0*(1-p)*(1-p));if(p<1&&!a.paused)requestAnimationFrame(step);else a.pause();};requestAnimationFrame(step);}
 let snd=null;function sfx(endMs){try{if(muted()||window.PK_KM_SFX)return;snd=snd||new Audio('assets/shanks-kamusari.mp3');const a=snd.cloneNode();a.volume=1;a.play().catch(()=>{});
   if(endMs)setTimeout(()=>fadeOut(a,700),Math.max(0,endMs-700));}catch{}}
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('kmLayer')||document.createElement('div');L.id='kmLayer';L.className='km-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 function el(cls,css,tag='i',parent){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;(parent||layer()).append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'both',...o}); a.onfinish=()=>e.remove();return a;};

  
 const FRAG=`precision mediump float;
uniform vec2 R;uniform float T;uniform vec2 C;uniform vec2 K;uniform vec2 P;uniform vec2 S0;uniform vec2 S1;uniform vec2 S2;uniform float N;uniform float D;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
float win(float t,float a,float b,float f){return smoothstep(a,a+f,t)*(1.-smoothstep(b-f,b,t));}
vec4 over(vec4 top,vec4 base){return top+base*(1.-top.a);}
float zz(float x,float s){float i=floor(x),f=fract(x);return mix(hash(vec2(i,s)),hash(vec2(i+1.,s)),f)-.5;}
/* distance à un éclair A→B : zigzag anguleux (3 octaves), nul aux extrémités */
float bolt(vec2 p,vec2 A,vec2 B,float sd,float amp){vec2 ba=B-A;float Ln=max(length(ba),1e-4);vec2 dr=ba/Ln,nr=vec2(-dr.y,dr.x);vec2 pa=p-A;float t=dot(pa,dr)/Ln;float tc=clamp(t,0.,1.);
 float j=(zz(tc*6.,sd)+.5*zz(tc*15.,sd+3.)+.22*zz(tc*34.,sd+7.))*sin(3.1416*tc);float off=dot(pa,nr)-j*amp*1.4;float de=(t<0.?-t:t>1.?t-1.:0.)*Ln;return length(vec2(off,de));}
vec4 boltCol(vec2 p,vec2 A,vec2 B,float sd,float amp,float a,vec3 red){float d=bolt(p,A,B,sd,amp);float fl=.75+.25*hash(vec2(sd,floor(T*40.)));vec4 o=vec4(0.);
 float g=exp(-d/.022)*.6*fl;o=over(vec4(red*g,g*a),o);float body=smoothstep(.0075,.004,d);o=over(vec4(vec3(.01,0.,0.)*body*a,body*a),o);float hot=smoothstep(.0016,.0004,d)*fl;o=over(vec4(vec3(1.,.84,.88)*hot*a,hot*a),o);return o;}
void main(){vec2 p=(gl_FragCoord.xy-.5*R)/R.y;vec4 o=vec4(0.);vec3 red=vec3(1.,.08,.12),deep=vec3(.075,0.,.006);
 float vig=smoothstep(.25,1.,length(p*vec2(.8,1.)));
 // fond : assombrissement, puis ciel rouge sombre pendant le Haki des rois
 float dk=win(T,0.,D,.35);float boom=win(T,1.62,3.3,.3);
 o=vec4(mix(vec3(.02,0.,.01),deep,boom*(1.-vig*.5)),(.4+.25*vig+.1*boom)*dk);
 // 1) aura de Haki autour de Shanks : flammes noires qui montent, liseré rouge
 {float aw=win(T,.1,2.0,.3);vec2 q=p-C;float dOut=length(max(abs(q)-K,0.));float inside=step(dOut,0.)*step(max(abs(q.x)-K.x,abs(q.y)-K.y),0.);
  float an=atan(q.x,q.y);float n=fbm(vec2(an*3.2,dOut/K.y*3.-T*2.8))*fbm(vec2(an*6.+3.,dOut/K.y*5.-T*4.));
  float reach=K.y*(.06+.5*n+max(q.y/K.y,0.)*.12);float wisp=smoothstep(reach,reach*.15,dOut)*(1.-inside)*aw;
  o=over(vec4(vec3(.025,0.,.008)*wisp,wisp*.7),o);float rim=smoothstep(reach*.55,reach*.35,dOut)*(1.-smoothstep(reach*.35,reach*.15,dOut))*(1.-inside)*aw;o=over(vec4(red*rim*.9,rim*.55),o);
  float edge=exp(-dOut/(K.y*.025))*(1.-inside)*aw;o=over(vec4(red*edge,edge*.8),o);}
 // 2) les fissures de Haki autour de Shanks sont des textures (voir cracks)
 // 3) l'entaille elle-même est dessinée avec les textures (calque DOM, voir run)
 // flash blanc à l'impact
 {float fl=exp(-pow((T-1.56)/.045,2.));o=over(vec4(vec3(1.,.93,.94)*fl*.22,fl*.22),o);}
 // 4) Haki des rois : rayons rouges et noirs en éventail depuis Shanks
 {float tr=T-1.62;if(tr>0.&&tr<1.6){vec2 d=p-C;float r=length(d),an=atan(d.y,d.x);float wedge=step(.5,fract(an*12./6.2832+tr*.15));float rays=smoothstep(.12,.55,r)*(1.-smoothstep(.85,1.55,tr));
  vec3 rc=mix(vec3(.01,0.,0.),red*.7,wedge);float ra=rays*(.07+.09*wedge)*smoothstep(0.,.08,tr);o=over(vec4(rc*ra,ra),o);}}
 // ondes de choc : anneau noir épais + liseré rouge (depuis Shanks et depuis la cible)
 for(int i=0;i<3;i++){float ts=T-1.62-float(i)*.13;if(ts>0.&&ts<1.3){float R0=ts*(1.05-float(i)*.18);float w=.012+ts*.035;float r=length(p-C);float k=1.-smoothstep(.35,1.3,ts);
   float ring=exp(-pow((r-R0)/w,2.))*k;float rr=exp(-pow((r-R0-w*1.2)/(w*.35),2.))*k;o=over(vec4(vec3(0.)*ring,ring*.8),o);o=over(vec4(red*rr,rr*.9),o);}}
 {float ts=T-1.52;if(ts>0.&&ts<.8){float r=length(p-P);float R0=ts*.6;float w=.008+ts*.03;float k=1.-smoothstep(.2,.8,ts);float rr=exp(-pow((r-R0)/w,2.))*k;o=over(vec4(red*rr,rr*.8),o);}}
 // halo rouge sur chaque adversaire paralysé (les fissures de Haki sont des textures, voir cracks)
 for(int i=0;i<3;i++){if(float(i)>=N)break;vec2 S=i==0?S0:i==1?S1:S2;float aw=win(T,1.7,2.75,.15);float land=exp(-length(p-S)/(K.y*.6))*aw*.45;o=over(vec4(red*land,land*.45),o);}
 gl_FragColor=o;}`;
 const G={};
 function gl(){if(G.gl||G.failed)return G.gl;try{const cv=document.createElement('canvas');cv.className='km-canvas';const g=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});if(!g)throw 0;
   const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x;};
   const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FRAG));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));
   const buf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const v=g.getAttribLocation(pr,'v');g.useProgram(pr);g.enableVertexAttribArray(v);g.vertexAttribPointer(v,2,g.FLOAT,false,0,0);
   const loc={};for(const u of ['R','T','C','K','P','S0','S1','S2','N','D'])loc[u]=g.getUniformLocation(pr,u);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();G.failed=true;G.gl=null;});Object.assign(G,{gl:g,cv,loc});}catch(e){G.failed=true;G.err=String(e);}return G.gl;}

  
 const SWORD=`<svg viewBox="0 0 360 90" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="kmSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".45" stop-color="#b9c0c8"/><stop offset=".55" stop-color="#8d949d"/><stop offset="1" stop-color="#dfe3e8"/></linearGradient>
<linearGradient id="kmHaki" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#050203"/><stop offset=".7" stop-color="#140306"/><stop offset="1" stop-color="#2a0409"/></linearGradient>
<linearGradient id="kmSheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3a46" stop-opacity=".0"/><stop offset=".35" stop-color="#ff5a64" stop-opacity=".85"/><stop offset=".55" stop-color="#ffd0d4" stop-opacity=".9"/><stop offset="1" stop-color="#ff3a46" stop-opacity="0"/></linearGradient>
<linearGradient id="kmGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#d9a92a"/><stop offset="1" stop-color="#8a6312"/></linearGradient>
<pattern id="kmWrap" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="7" height="7" fill="#17575b"/><rect width="3.2" height="7" fill="#0d3f43"/></pattern></defs>
<path class="km-blade" d="M98 41 Q230 36 352 20 Q240 50 98 51 Z" fill="url(#kmSteel)"/>
<path class="km-blade-haki" d="M98 41 Q230 36 352 20 Q240 50 98 51 Z" fill="url(#kmHaki)"/>
<path class="km-blade-sheen" d="M110 44 Q232 39 340 24" stroke="url(#kmSheen)" stroke-width="2.4" fill="none"/>
<rect x="88" y="37" width="12" height="18" rx="2" fill="url(#kmGold)"/>
<ellipse cx="92" cy="46" rx="5" ry="17" fill="url(#kmGold)" stroke="#6b4a0c" stroke-width="1"/>
<path d="M90 30 C70 6 34 6 22 30" stroke="url(#kmGold)" stroke-width="5" fill="none" stroke-linecap="round"/>
<rect x="24" y="38" width="64" height="16" rx="7" fill="url(#kmWrap)"/>
<rect x="12" y="38" width="14" height="16" rx="4" fill="url(#kmGold)"/>
<path d="M76 39 l9 -16" stroke="url(#kmGold)" stroke-width="4" stroke-linecap="round"/></svg>`;

  
 const TEX=n=>'url(assets/kamusari/km-'+n+'.png)';
 function tex(name,cls,css,parent){const e=el('km-tex '+cls,css,'i',parent);e.style.setProperty('--m',TEX(name));return e;}
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const fxN=n=>low()?Math.ceil(n*.55):n;
 const artOf=f=>f&&(f.querySelector(':scope>button img')||f.querySelector(':scope>button')||f.querySelector('img')||f);
  
 function aura(A,k){
  const n=fxN(26),per=2*(A.w+A.h);
  for(let i=0;i<n;i++){let d=Math.random()*per,x,y,nx,ny;
   if(d<A.w){x=A.x+d;y=A.y;nx=0;ny=-1;}else if((d-=A.w)<A.h){x=A.x+A.w;y=A.y+d;nx=1;ny=0;}else if((d-=A.h)<A.w){x=A.x+A.w-d;y=A.y+A.h;nx=0;ny=1;}else{d-=A.w;x=A.x;y=A.y+A.h-d;nx=-1;ny=0;}
   const red=Math.random()<.32,sz=A.w*rnd(.32,.58),dx=nx*sz*rnd(.35,.7)+rnd(-8,8),dy=ny*sz*rnd(.35,.7)-A.h*rnd(.12,.3),dur=rnd(650,1050)*k,del=rnd(60,1350)*k,rot=rnd(-60,60);
   const sm=tex(Math.random()<.5?'smoke':'smoke4',red?'is-red':'is-dark',`left:${x}px;top:${y}px;width:${sz}px;height:${sz}px`);
   go(sm,[{transform:`translate(-50%,-50%) rotate(${rot}deg) scale(.35)`,opacity:0},{transform:`translate(-50%,-50%) translate(${dx*.35}px,${dy*.35}px) rotate(${rot+25}deg) scale(.85)`,opacity:red?.75:.9,offset:.3},{transform:`translate(-50%,-50%) translate(${dx}px,${dy}px) rotate(${rot+60}deg) scale(1.35)`,opacity:0}],{duration:dur,delay:del,easing:'ease-out'});}
  for(let i=0;i<fxN(10);i++){const t=Math.random(),side=Math.random()<.5;const x=side?(Math.random()<.5?A.x:A.x+A.w):A.x+t*A.w,y=side?A.y+t*A.h:(Math.random()<.5?A.y:A.y+A.h),sz=rnd(18,34);
   const sp=tex('flare','is-red',`left:${x}px;top:${y}px;width:${sz}px;height:${sz}px`);go(sp,[{transform:'translate(-50%,-50%) scale(.2) rotate(0deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1) rotate(20deg)',opacity:1,offset:.25},{transform:'translate(-50%,-50%) scale(.4) rotate(45deg)',opacity:0}],{duration:rnd(260,420)*k,delay:rnd(300,1400)*k});}
 }
  
 function crack(x,y,size,ang,k,delay,dur){const six=Math.random()<.6,cell=six?[Math.floor(Math.random()*2),Math.floor(Math.random()*3)]:[0,Math.floor(Math.random()*4)];
  size*=1.35;const e=tex(six?'crack6':'crack4','is-dark is-crack',`left:${x}px;top:${y}px;width:${size}px;height:${size*(six?.5:.4)}px`);
  const ms=six?'200% 300%':'100% 400%',mp=six?`${cell[0]*100}% ${cell[1]*50}%`:`0% ${cell[1]*33.333}%`;e.style.maskSize=e.style.webkitMaskSize=ms;e.style.maskPosition=e.style.webkitMaskPosition=mp;
  go(e,[{transform:`translate(-50%,-50%) rotate(${ang}deg) scale(.55)`,opacity:0},{transform:`translate(-50%,-50%) rotate(${ang}deg) scale(1)`,opacity:1,offset:.15},{opacity:.35,offset:.35},{opacity:1,offset:.5},{transform:`translate(-50%,-50%) rotate(${ang}deg) scale(1.08)`,opacity:0}],{duration:dur*k,delay:delay*k,easing:'steps(6,end)'});}
 function edgePoint(R){const per=2*(R.w+R.h);let d=Math.random()*per;if(d<R.w)return [R.x+d,R.y,-90];if((d-=R.w)<R.h)return [R.x+R.w,R.y+d,0];if((d-=R.h)<R.w)return [R.x+R.w-d,R.y+R.h,90];d-=R.w;return [R.x,R.y+R.h-d,180];}
 function cracks(A,stunned,k){
  for(let i=0;i<fxN(14);i++){const [x,y,n]=edgePoint(A);crack(x,y,A.w*rnd(.42,.7),n+rnd(-35,35),k,rnd(450,1400),rnd(150,260));} 
  for(let i=0;i<fxN(12);i++){const a=rnd(0,360),r=A.h*rnd(.62,1.5);crack(A.cx+Math.cos(a*Math.PI/180)*r,A.cy+Math.sin(a*Math.PI/180)*r,A.w*rnd(.7,1.15),a+rnd(-20,20),k,1660+rnd(0,850),rnd(170,300));} 
  for(const R of stunned)for(let j=0;j<fxN(5);j++){const [x,y,n]=edgePoint(R);crack(x,y,R.w*rnd(.45,.75),n+rnd(-40,40),k,1720+rnd(0,800),rnd(160,280));} 
 }
  
 function slash(T,flip,k,W,H){
  const h=Math.max(T.h*2.5,220),w=h/2,ang=flip*-32;
  const cut=el('km-cut',`left:${T.cx}px;top:${T.cy}px;width:${w}px;height:${h}px`,'div');cut.style.transform=`translate(-50%,-50%) rotate(${ang}deg) scaleX(${-flip})`;
  tex('slash','is-red is-glow','inset:-12%',cut);tex('slash','is-dark','inset:0',cut);tex('slash','is-white is-core','inset:14% 10% 14% 30%',cut);
  go(cut,[{clipPath:'inset(0 0 100% 0)',opacity:1,filter:'brightness(1.6)'},{clipPath:'inset(0 0 0% 0)',opacity:1,filter:'brightness(1.2)',offset:.12},{clipPath:'inset(0 0 0% 0)',opacity:1,filter:'none',offset:.45},{clipPath:'inset(0 0 0% 0)',opacity:0,filter:'none'}],{duration:900*k,easing:'cubic-bezier(.2,.8,.3,1)'});
  const big=Math.min(W,H);
  const sp=tex('speed','is-red',`left:${T.cx}px;top:${T.cy}px;width:${big*1.1}px;height:${big*1.1}px`);go(sp,[{transform:`translate(-50%,-50%) rotate(${ang+90}deg) scale(.6)`,opacity:.9},{transform:`translate(-50%,-50%) rotate(${ang+90}deg) scale(1.3)`,opacity:0}],{duration:380*k,easing:'ease-out'});
  const st=tex('streak','is-white',`left:${T.cx}px;top:${T.cy}px;width:${big*1.05}px;height:${big*.28}px`);go(st,[{transform:`translate(-50%,-50%) rotate(${ang+18}deg) scaleX(.2)`,opacity:1},{transform:`translate(-50%,-50%) rotate(${ang+18}deg) scaleX(1)`,opacity:.9,offset:.35},{transform:`translate(-50%,-50%) rotate(${ang+18}deg) scaleX(1.1)`,opacity:0}],{duration:420*k});
  const fl=tex('flare','is-white',`left:${T.cx}px;top:${T.cy}px;width:${T.h*1.6}px;height:${T.h*1.6}px`);go(fl,[{transform:'translate(-50%,-50%) scale(.3) rotate(0deg)',opacity:1},{transform:'translate(-50%,-50%) scale(1.3) rotate(25deg)',opacity:.9,offset:.3},{transform:'translate(-50%,-50%) scale(1.6) rotate(40deg)',opacity:0}],{duration:420*k});
  const bd=tex('burst','is-dark',`left:${T.cx}px;top:${T.cy}px;width:${T.h*1.3}px;height:${T.h*1.3}px`);go(bd,[{transform:'translate(-50%,-50%) scale(.4) rotate(0deg)',opacity:.95},{transform:'translate(-50%,-50%) scale(1.25) rotate(18deg)',opacity:0}],{duration:480*k,delay:40*k,easing:'ease-out'});
  const br=tex('burst','is-red',`left:${T.cx}px;top:${T.cy}px;width:${T.h*1.5}px;height:${T.h*1.5}px`);go(br,[{transform:'translate(-50%,-50%) scale(.3) rotate(10deg)',opacity:1},{transform:'translate(-50%,-50%) scale(1.3) rotate(-8deg)',opacity:0}],{duration:420*k,easing:'ease-out'});
  const rg=tex('ring','is-red',`left:${T.cx}px;top:${T.cy}px;width:${T.h}px;height:${T.h}px`);go(rg,[{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:'translate(-50%,-50%) scale(2.8)',opacity:0}],{duration:620*k,delay:60*k,easing:'cubic-bezier(.1,.7,.3,1)'});
  const sk=tex('spikes','is-dark',`left:${T.cx}px;top:${T.cy}px;width:${T.h}px;height:${T.h}px`);go(sk,[{transform:'translate(-50%,-50%) scale(.5) rotate(0deg)',opacity:.9},{transform:'translate(-50%,-50%) scale(2.3) rotate(30deg)',opacity:0}],{duration:560*k,delay:20*k,easing:'cubic-bezier(.1,.7,.3,1)'});
   
  const imp=el('km-impact','inset:0');go(imp,[{opacity:0,background:'#c0001070'},{opacity:1,background:'#c0001070',offset:.05},{opacity:1,background:'#fff3',offset:.35},{opacity:0,background:'#fff0'}],{duration:220*k});
 }

 function run(actor,target,stunnedEls){
  const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),W=innerWidth,H=innerHeight,D=3.9,END=D*1000*k;
  const A=rect(artOf(actor)),T=rect(artOf(target)); 
  const arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena');
  sfx(0); 
  actor.classList.add('km-caster');setTimeout(()=>actor.classList.remove('km-caster'),2100*k);
  
  const g=gl();
  if(g){const cv=G.cv,sc=Math.min(1,(low()?520:900)/W)*Math.min(devicePixelRatio||1,1.25),cw=Math.max(2,Math.round(W*sc)),ch=Math.max(2,Math.round(H*sc));cv.width=cw;cv.height=ch;g.viewport(0,0,cw,ch);layer().append(cv);
   const N=(x,y)=>[(x-W/2)/H,(H/2-y)/H],c=N(A.cx,A.cy),pt=N(T.cx,T.cy),ss=stunnedEls.slice(0,3).map(e=>{const r=rect(artOf(e));return N(r.cx,r.cy);});
   g.uniform2f(G.loc.R,cw,ch);g.uniform2f(G.loc.C,c[0],c[1]);g.uniform2f(G.loc.K,A.w/2/H,A.h/2/H);g.uniform2f(G.loc.P,pt[0],pt[1]);g.uniform1f(G.loc.N,ss.length);g.uniform1f(G.loc.D,D);
   [G.loc.S0,G.loc.S1,G.loc.S2].forEach((l,i)=>{const s=ss[i]||pt;g.uniform2f(l,s[0],s[1]);});
   const t0=performance.now();const frame=()=>{const t=(performance.now()-t0)/1000/k;if(t>D||!cv.isConnected){cv.remove();return;}g.uniform1f(G.loc.T,t);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3);requestAnimationFrame(frame);};requestAnimationFrame(frame);
  }else{go(el('km-veil'),[{opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.85},{opacity:0}],{duration:END});}
  aura(A,k);cracks(A,stunnedEls.map(e=>rect(artOf(e))),k);
  
  const SW=Math.min(380,Math.max(230,A.w*2.3)),SH=SW/4,right=T.cx>=A.cx,flip=right?1:-1;
  const ox=A.cx,oy=A.y+A.h*.12,hx=T.cx-ox-flip*SW*.32,hy=T.cy-oy+T.h*.28,Dsw=1950*k;
  const kf=[
   {transform:`translate(-28%,-50%) scaleX(${flip}) rotate(-35deg) scale(.4)`,opacity:0,offset:0},
   {transform:`translate(-28%,-50%) scaleX(${flip}) rotate(-62deg) scale(1)`,opacity:1,offset:.2,easing:'cubic-bezier(.2,.8,.3,1)'},
   {transform:`translate(-28%,-50%) scaleX(${flip}) rotate(-72deg) scale(1.04)`,opacity:1,offset:.69,easing:'cubic-bezier(.7,0,1,.5)'},
   {transform:`translate(-28%,-50%) translate(${hx}px,${hy}px) scaleX(${flip}) rotate(-95deg) scale(1.1)`,opacity:1,offset:.75,easing:'cubic-bezier(.3,0,.2,1)'},
   {transform:`translate(-28%,-50%) translate(${hx}px,${hy}px) scaleX(${flip}) rotate(28deg) scale(1.1)`,opacity:1,offset:.79,easing:'cubic-bezier(.2,.9,.3,1)'},
   {transform:`translate(-28%,-50%) translate(${hx}px,${hy}px) scaleX(${flip}) rotate(36deg) scale(1.1)`,opacity:0}];
  const mk=(cls,delay,opa)=>{const s=el('km-sword'+cls,`left:${ox}px;top:${oy}px;width:${SW}px;height:${SH}px`,'div');s.innerHTML=SWORD;
   s.animate(opa===1?kf:kf.map(f=>({...f,opacity:f.opacity*opa})),{duration:Dsw,delay:delay*k,fill:'both'}).onfinish=()=>s.remove();
   s.querySelector('.km-blade-haki').animate([{opacity:0},{opacity:0,offset:.2},{opacity:1,offset:.55},{opacity:1}],{duration:Dsw,delay:delay*k,fill:'both'});return s;};
  for(const [i,o] of [[3,.16],[2,.28],[1,.45]])mk(' km-ghost',i*22,o); 
  const sw=mk('',0,1);
  sw.querySelector('.km-blade-sheen').animate([{opacity:0,strokeDashoffset:240},{opacity:0,offset:.4},{opacity:1,offset:.6},{opacity:.9,offset:.75},{opacity:0}],{duration:Dsw,fill:'forwards'});
  setTimeout(()=>{slash(T,flip,k,W,H);target.classList.add('km-struck');arena?.classList.add('km-shake');
   setTimeout(()=>{target.classList.remove('km-struck');arena?.classList.remove('km-shake');},650*k);},1520*k);
  setTimeout(()=>{for(const s of stunnedEls)s.classList.add('km-cowed');arena?.classList.add('km-quake');setTimeout(()=>{for(const s of stunnedEls)s.classList.remove('km-cowed');arena?.classList.remove('km-quake');},1100*k);},1680*k);
 }
 const sel=i=>'.story-battle [data-story-target="'+i+'"],.story-battle [data-infinity-target="'+i+'"],.story-battle [data-duel-target="'+i+'"]';
 const card=e=>e&&(e.closest('.story-fighter')||e.parentElement);
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||storyImpact.action!=='kamusari'||played.has(storyImpact)||typeof storyAnimating==='undefined'||!storyAnimating)return;const actor=document.querySelector('.uses-kamusari');if(!actor)return;
   const main=document.querySelector(sel(storyImpact.kamusariTarget)),target=(main&&(main.closest('.kamusari-hit')||card(main)))||document.querySelector('.kamusari-hit');if(!target)return;played.add(storyImpact);
   const stunned=(Array.isArray(storyImpact.kamusariStunned)?storyImpact.kamusariStunned:[]).map(i=>card(document.querySelector(sel(i)))).filter(Boolean);
   if(typeof reducedMotion==='function'&&reducedMotion()){sfx(2500);return;}run(actor,target,stunned);}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"shanks-kamusari.js");}
/* pucci-heaven.js */
globalThis.__yuroSkip=0;
const HEAVEN_VOICE_SKIP=.3;
let heavenVoice,heavenVoiced,heavenPunched;
if(!globalThis.__yuroSkip)try{heavenVoice={file:'assets/pucci-made-in-heaven.mp3'};
heavenVoiced=new WeakSet();
heavenPunched=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pucci-heaven.js");}
const HEAVEN_T={stop:1.6,dash:.28,rush:1.0,back:.32};
function heavenSpeed(){return typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;}
function heavenStageHTML(){
 const hs=1/heavenSpeed();
 const numerals=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].map((n,i)=>`<i style="--a:${i*30}deg">${n}</i>`).join('');
 const lines=Array.from({length:18},(_,i)=>`<i style="--r:${i*20+(i%3)*4}deg;--d:${(i*97)%600}ms"></i>`).join('');
 const tongues=Array.from({length:9},(_,i)=>`<i style="--x:${8+(i*11)%84}%;--d:${(i*137)%700}ms;--s:${.7+(i*7)%5/10};--c:${i%3===0?'#3fd0ff':i%3===1?'#8a5cff':'#c26bff'}"></i>`).join('');
 
 return `<div class="mih-stage mih-back" aria-hidden="true" style="--hs:${hs.toFixed(3)}"><b class="mih-tint"></b><b class="mih-daynight"></b><div class="mih-sky"><i class="mih-sun"></i><i class="mih-moon"></i></div><div class="mih-speed">${lines}</div></div><div class="mih-stage mih-front" aria-hidden="true" style="--hs:${hs.toFixed(3)}"><b class="mih-wave"></b><b class="mih-wave is-2"></b>
  <div class="mih-clock"><span class="mih-dial">${numerals}</span><b class="mih-hand is-h"></b><b class="mih-hand is-m"></b><b class="mih-pin"></b></div>
  <div class="mih-aura"><span class="mih-tongues">${tongues}</span><span class="mih-ghosts"><i></i><i></i><i></i></span><b class="mih-skin"></b></div>
  <div class="mih-rushes"></div><b class="mih-neg"></b>
  <div class="mih-title"><small lang="ja">メイド・イン・ヘブン</small><strong>MADE IN HEAVEN</strong><em lang="ja">時 の 加 速</em></div></div>`;}
function prepareHeavenVoice(){if(heavenVoice.loading)return heavenVoice.loading;const audio=typeof gameAudio==='function'?gameAudio():null;if(!audio?.decodeAudioData||typeof fetch!=='function')return null;
 heavenVoice.loading=fetch(heavenVoice.file).then(r=>{if(!r.ok)throw Error('heaven audio');return r.arrayBuffer();}).then(d=>audio.decodeAudioData(d)).then(b=>heavenVoice.buffer=b).catch(()=>{heavenVoice.loading=null;return null;});return heavenVoice.loading;}
function playHeavenVoice(impact){if(!impact||heavenVoiced.has(impact)||!state.sound||document.hidden)return;heavenVoiced.add(impact);const audio=typeof gameAudio==='function'?gameAudio():null;
 const go=buf=>{try{const s=audio.createBufferSource(),g=audio.createGain();s.buffer=buf;g.gain.value=.9;s.connect(g);g.connect(audio.destination);s.onended=()=>{s.disconnect();g.disconnect();};s.start(0,HEAVEN_VOICE_SKIP);if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 if(audio?.createBufferSource&&heavenVoice.buffer){if(audio.state==='suspended')audio.resume().then(()=>go(heavenVoice.buffer)).catch(()=>{});else go(heavenVoice.buffer);return;}
 const p=prepareHeavenVoice();if(p)p.then(b=>{if(b&&storyImpact===impact&&storyAnimating)go(b);});}
function playHeavenPunches(impact,targets){if(!impact||heavenPunched.has(impact)||!state.sound||document.hidden)return;heavenPunched.add(impact);
 const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource)return;const hs=1/heavenSpeed();
 const noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.09),ctx.sampleRate),d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.4);
 const bus=ctx.createGain();bus.gain.value=.55;bus.connect(ctx.destination);
 const punch=(at,strong)=>{try{const n=ctx.createBufferSource();n.buffer=noise;const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=strong?900:1400+Math.random()*700;bp.Q.value=.9;const ng=ctx.createGain();ng.gain.setValueAtTime(strong?.9:.6,at);ng.gain.exponentialRampToValueAtTime(.001,at+.08);n.connect(bp);bp.connect(ng);ng.connect(bus);n.start(at);n.stop(at+.09);
  const o=ctx.createOscillator(),og=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(strong?120:150,at);o.frequency.exponentialRampToValueAtTime(42,at+.12);og.gain.setValueAtTime(strong?.95:.55,at);og.gain.exponentialRampToValueAtTime(.001,at+.13);o.connect(og);og.connect(bus);o.start(at);o.stop(at+.14);}catch{}};
 const start=()=>{const t0=ctx.currentTime+.02;let t=HEAVEN_T.stop+HEAVEN_T.dash;for(let k=0;k<targets;k++){ for(let i=0;i<9;i++){const hit=t+(i+.45)*HEAVEN_T.rush/9;punch(t0+hit*hs,i===8);if(i<8)punch(t0+(hit+HEAVEN_T.rush/18)*hs,false);}t+=HEAVEN_T.rush+HEAVEN_T.dash;}setTimeout(()=>{try{bus.disconnect();}catch{}},(t+1)*hs*1000);};
 if(ctx.state==='suspended')ctx.resume().then(start).catch(()=>{});else start();}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',e=>{const b=e.target?.closest?.('.heaven-skill');if(b&&!b.disabled){if(typeof gameAudio==='function')gameAudio();prepareHeavenVoice();}},{capture:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pucci-heaven.js");}
if(!globalThis.__yuroSkip)try{(function(){if(typeof positionStoryEffects!=='function')return;const base=positionStoryEffects;
 positionStoryEffects=function(){const result=base.apply(this,arguments);try{if(!(storyAnimating&&storyImpact?.action==='heaven')){if(document.querySelector('.heaven-skill'))prepareHeavenVoice();return result;}
  const arena=document.querySelector('.story-arena'),stage=arena?.querySelector('.mih-front'),stages=[...(arena?.querySelectorAll('.mih-stage')||[])];if(!arena||!stage)return result;const a=arena.getBoundingClientRect(),hs=1/heavenSpeed();
  playHeavenVoice(storyImpact);
  const casterBox=arena.querySelector('.uses-heaven'),caster=casterBox?.querySelector(':scope>button')||casterBox;
  const foes=[...arena.querySelectorAll('[data-fighter-side="enemy"]')];
  const picks=(Array.isArray(storyImpact.heavenPicks)?storyImpact.heavenPicks:[]).map(i=>foes[i]).filter(Boolean);
  const targets=(picks.length?picks:[...arena.querySelectorAll('.heaven-hit')]).slice(0,2).map(t=>t.querySelector(':scope>button')||t);
  playHeavenPunches(storyImpact,targets.length);
  if(caster){const c=caster.getBoundingClientRect(),cx=c.left+c.width/2,cy=c.top+c.height/2;
   for(const st of stages){st.style.setProperty('--cx',(cx-a.left)+'px');st.style.setProperty('--cy',(cy-a.top)+'px');st.style.setProperty('--cw',c.width+'px');st.style.setProperty('--ch',c.height+'px');}
   const img=caster.querySelector('img')?.getAttribute('src');if(img&&stage.dataset.ghost!==img){stage.dataset.ghost=img;const u='url("'+img.replace(/"/g,'%22')+'")';stage.querySelectorAll('.mih-ghosts i,.mih-skin').forEach(g=>g.style.backgroundImage=u);}
   
   const off=t=>{if(!t)return [0,0];const q=t.getBoundingClientRect();return [Math.round(q.left+q.width/2-cx),Math.round(q.top+q.height*.72-cy)];};
   const [x1,y1]=off(targets[0]),[x2,y2]=targets[1]?off(targets[1]):[x1,y1];
   caster.style.setProperty('--h1x',x1+'px');caster.style.setProperty('--h1y',y1+'px');caster.style.setProperty('--h2x',x2+'px');caster.style.setProperty('--h2y',y2+'px');caster.style.setProperty('--hs',hs.toFixed(3));caster.classList.add('mih-dasher');}
  
  const box=stage.querySelector('.mih-rushes');
  if(box&&box.childElementCount!==targets.length)box.innerHTML=targets.map((_,k)=>`<span class="mih-rush" style="--k:${k}">${Array.from({length:14},(__,i)=>`<i style="--o:${-38+(i*29)%76}deg;--d:${i*68}ms;--l:${34+(i*13)%42}%"></i>`).join('')}<b></b><b></b><b></b><em>ドドド</em></span>`).join('');
  const home=caster?caster.getBoundingClientRect():null;
  [...(box?.children||[])].forEach((r,k)=>{const t=targets[k];if(!t)return;const q=t.getBoundingClientRect(),qx=q.left+q.width/2,qy=q.top+q.height/2;r.style.setProperty('--tx',(qx-a.left)+'px');r.style.setProperty('--ty',(qy-a.top)+'px');r.style.setProperty('--tw',q.width+'px');
   
   if(home){const ang=Math.atan2(home.top+home.height/2-qy,home.left+home.width/2-qx)*180/Math.PI;r.style.setProperty('--base',ang.toFixed(1)+'deg');}
   const at=HEAVEN_T.stop+HEAVEN_T.dash+k*(HEAVEN_T.rush+HEAVEN_T.dash);r.style.setProperty('--at',at+'s');t.style.setProperty('--hat',at+'s');t.style.setProperty('--hs',hs.toFixed(3));t.classList.add('mih-pummeled');
   
   const fighter=t.closest('.story-fighter');if(fighter){fighter.style.setProperty('--hat',at+'s');fighter.style.setProperty('--hs',hs.toFixed(3));}});
 }catch{}return result;};})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pucci-heaven.js");}
if(!globalThis.__yuroSkip)try{(function(){if(typeof finishStoryAnimation!=='function')return;const base=finishStoryAnimation;finishStoryAnimation=function(){try{document.querySelectorAll('.mih-dasher,.mih-pummeled').forEach(e=>{e.classList.remove('mih-dasher','mih-pummeled');});}catch{}return base.apply(this,arguments);};})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pucci-heaven.js");}
if(!globalThis.__yuroSkip)try{setTimeout(()=>{try{prepareHeavenVoice();}catch{}},2500);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pucci-heaven.js");}
/* itachi-genjutsu.js */
globalThis.__yuroSkip=0;
const GENJUTSU_T={morph:1.5};
let genjutsuSounds,genjutsuPlayed;
if(!globalThis.__yuroSkip)try{genjutsuSounds={voice:{file:'assets/itachi-genjutsu-voice.mp3'},illusion:{file:'assets/itachi-genjutsu-illusion.mp3'}};
genjutsuPlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"itachi-genjutsu.js");}
function genjutsuSpeed(){return typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;}
function genjutsuStageHTML(){const hs=1/genjutsuSpeed();
 const crows=Array.from({length:9},(_,i)=>`<i style="--y:${8+(i*23)%62}%;--d:${(i*173)%900}ms;--s:${.55+(i*7)%5/10};--dir:${i%2?1:-1}"></i>`).join('');
 const rings=Array.from({length:3},(_,i)=>`<i style="--d:${i*180}ms"></i>`).join('');
 return `<div class="gj-stage gj-back" aria-hidden="true" style="--hs:${hs.toFixed(3)}"><b class="gj-sky"></b><b class="gj-moon"></b><span class="gj-crows">${crows}</span></div>
 <div class="gj-stage gj-front" aria-hidden="true" style="--hs:${hs.toFixed(3)}"><b class="gj-dark"></b>
  <div class="gj-eye"><span class="gj-rings">${rings}</span><img class="gj-mangekyo" src="assets/itachi-sharingan.png" alt="" draggable="false"></div>
  <b class="gj-flash"></b></div>`;}
function loadGenjutsu(k){const snd=genjutsuSounds[k];if(snd.loading)return snd.loading;const audio=typeof gameAudio==='function'?gameAudio():null;if(!audio?.decodeAudioData||typeof fetch!=='function')return null;
 snd.loading=fetch(snd.file).then(r=>{if(!r.ok)throw Error('genjutsu audio');return r.arrayBuffer();}).then(d=>audio.decodeAudioData(d)).then(b=>snd.buffer=b).catch(()=>{snd.loading=null;return null;});return snd.loading;}
function prepareGenjutsu(){loadGenjutsu('voice');loadGenjutsu('illusion');}
function playGenjutsu(impact){if(!impact||genjutsuPlayed.has(impact)||!state.sound||document.hidden)return;genjutsuPlayed.add(impact);
 const audio=typeof gameAudio==='function'?gameAudio():null;if(!audio?.createBufferSource)return;const hs=1/genjutsuSpeed();
 const play=(buf,delay,vol)=>{try{const s=audio.createBufferSource(),g=audio.createGain();s.buffer=buf;g.gain.value=vol;s.connect(g);g.connect(audio.destination);s.onended=()=>{s.disconnect();g.disconnect();};s.start(audio.currentTime+delay);if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const go=()=>{const t0=performance.now();
  for(const [k,at,vol] of [['voice',0,.95],['illusion',GENJUTSU_T.morph*hs,.85]]){const snd=genjutsuSounds[k];
   if(snd.buffer)play(snd.buffer,at,vol);else{const p=loadGenjutsu(k);if(p)p.then(b=>{if(!b||storyImpact!==impact||!storyAnimating)return;const late=(performance.now()-t0)/1000;if(late<at+.4)play(b,Math.max(0,at-late),vol);});}}};
 if(audio.state==='suspended')audio.resume().then(go).catch(()=>{});else go();}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',e=>{const b=e.target?.closest?.('.genjutsu-skill');if(b&&!b.disabled){if(typeof gameAudio==='function')gameAudio();prepareGenjutsu();}},{capture:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"itachi-genjutsu.js");}
if(!globalThis.__yuroSkip)try{(function(){if(typeof positionStoryEffects!=='function')return;const base=positionStoryEffects;
 positionStoryEffects=function(){const result=base.apply(this,arguments);try{
  if(!(storyAnimating&&storyImpact?.action==='genjutsu')){if(document.querySelector('.genjutsu-skill'))prepareGenjutsu();return result;}
  const arena=document.querySelector('.story-arena'),stages=[...(arena?.querySelectorAll('.gj-stage')||[])];if(!arena||!stages.length)return result;
  const a=arena.getBoundingClientRect(),hs=1/genjutsuSpeed();playGenjutsu(storyImpact);
  
  const casterBox=arena.querySelector('.uses-genjutsu'),caster=casterBox?.querySelector(':scope>button')||casterBox;
  if(caster){const c=caster.getBoundingClientRect();const dx=c.left+c.width/2-(a.left+a.width/2),dy=c.top+c.height*.32-(a.top+a.height/2);
   for(const st of stages){st.style.setProperty('--ex',Math.round(dx)+'px');st.style.setProperty('--ey',Math.round(dy)+'px');}
   caster.style.setProperty('--hs',hs.toFixed(3));caster.classList.add('gj-caster');}
  
  for(const f of arena.querySelectorAll('.genjutsu-hit')){f.style.setProperty('--hs',hs.toFixed(3));const btn=f.querySelector(':scope>button');
   if(btn&&!btn.querySelector('.gj-mark')){const m=document.createElement('i');m.className='gj-mark';m.setAttribute('aria-hidden','true');btn.append(m);}}
 }catch{}return result;};})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"itachi-genjutsu.js");}
if(!globalThis.__yuroSkip)try{(function(){if(typeof finishStoryAnimation!=='function')return;const base=finishStoryAnimation;finishStoryAnimation=function(){try{document.querySelectorAll('.gj-caster').forEach(e=>e.classList.remove('gj-caster'));document.querySelectorAll('.gj-mark').forEach(e=>e.remove());}catch{}return base.apply(this,arguments);};})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"itachi-genjutsu.js");}
/* vegeta-sacrifice.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
  const fxN=n=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760?Math.ceil(n*.55):n;}catch{return n;}};
 if(typeof document==='undefined')return;
 const played=new WeakSet();let audio=null;
 function sfx(){try{if(typeof state!=='undefined'&&state.sound===false)return;audio=audio||new Audio('assets/majin-vegeta-explosion-v4.mp3');const a=audio.cloneNode();a.volume=.5;a.play().catch(()=>{});}catch{}}
  
  
 function host(){const b=document.querySelector('dialog[open] .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
  
 let L=null;function layer(){const h=host();if(!L){L=document.getElementById('mvLayer')||document.createElement('div');L.id='mvLayer';L.className='mv-layer';L.setAttribute('aria-hidden','true');}if(L.parentNode!==h)h.append(L);return L;}
 const rect=el=>{const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2};};
 function el(cls,css,tag='i'){const e=document.createElement(tag);e.className=cls;if(css)e.style.cssText=css;layer().append(e);return e;}
 const go=(e,kf,o)=>{const a=e.animate(kf,{fill:'forwards',...o});a.onfinish=()=>e.remove();return a;};
 const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>1-Math.pow(1-clamp(t),3);
 
 function fireColor(t,a){const s=[[0,255,255,245],[.12,255,244,170],[.3,255,196,70],[.5,255,120,24],[.7,190,52,14],[.85,70,40,34],[1,40,34,32]];let i=0;while(i<s.length-2&&t>s[i+1][0])i++;const [t0,r0,g0,b0]=s[i],[t1,r1,g1,b1]=s[i+1],k=clamp((t-t0)/(t1-t0));return `rgba(${r0+(r1-r0)*k|0},${g0+(g1-g0)*k|0},${b0+(b1-b0)*k|0},${a})`;}
 
 let SPR=null;function sprites(){if(SPR)return SPR;const mk=(stops)=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);for(const [o,col] of stops)g.addColorStop(o,col);x.fillStyle=g;x.fillRect(0,0,64,64);return c;};
  const fire=[];for(let i=0;i<16;i++){const t=i/15; fire.push(mk([[0,fireColor(t,1)],[.55,fireColor(Math.min(1,t+.08),.55)],[1,fireColor(Math.min(1,t+.15),0)]]));}
  SPR={fire,aura:mk([[0,'rgba(255,250,215,1)'],[.5,'rgba(255,206,70,.6)'],[1,'rgba(255,160,0,0)']]),smoke:mk([[0,'rgba(70,60,56,1)'],[.6,'rgba(52,44,42,.5)'],[1,'rgba(40,34,32,0)']])};return SPR;}
 function lightning(ctx,x1,y1,x2,y2,spread,depth){if(depth<=0||Math.hypot(x2-x1,y2-y1)<6){ctx.lineTo(x2,y2);return;}const mx=(x1+x2)/2+rnd(-spread,spread),my=(y1+y2)/2+rnd(-spread,spread);lightning(ctx,x1,y1,mx,my,spread/2,depth-1);lightning(ctx,mx,my,x2,y2,spread/2,depth-1);}
 function run(actor,targets){
  const k=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),HIT=4150*k,END=7800*k,W=innerWidth,H=innerHeight,A=rect(actor),T=targets.map(rect),R=Math.max(W,H);
  const arena=actor.closest('.story-battle')?.querySelector('.story-arena')||document.querySelector('.story-arena');
  const gx=A.cx,gy=Math.max(A.y+A.h,...T.map(r=>r.y+r.h))+6; 
  const cv=el('mv-canvas','','canvas'),S=sprites(); const dpr=(W*H>1.2e6?.5:.65);cv.width=Math.ceil(W*dpr);cv.height=Math.ceil(H*dpr);cv.style.opacity=1;const ctx=cv.getContext('2d');ctx.scale(dpr,dpr);
  const img=actor.querySelector('img');
  
  const art=(img?.currentSrc||img?.src||'').replace(/"/g,'%22');
  if(art)go(el('mv-cutin',`--art:url("${art}")`),[{transform:'translateX(-110%) skewX(-12deg)',opacity:1},{transform:'translateX(0) skewX(-12deg)',opacity:1,offset:.15},{transform:'translateX(2%) skewX(-12deg)',opacity:1,offset:.8},{transform:'translateX(110%) skewX(-12deg)',opacity:0}],{duration:1300*k,delay:60*k,easing:'cubic-bezier(.2,.8,.3,1)'});
  const title=el('mv-title','','b');title.innerHTML='EXPLOSION FINALE';go(title,[{transform:'translate(-50%,-50%) scale(1.3)',opacity:0,letterSpacing:'.5em'},{transform:'translate(-50%,-50%) scale(1)',opacity:1,letterSpacing:'.14em',offset:.15},{transform:'translate(-50%,-50%) scale(1.02)',opacity:1,offset:.8},{transform:'translate(-50%,-50%) scale(1.15)',opacity:0}],{duration:1900*k,delay:1400*k,easing:'ease-out'});
  
  actor.classList.add('mv-actor');const shake=[];for(let i=0;i<=44;i++){const t=i/44,a=t*t*8;shake.push({transform:`translate(${rnd(-a,a)}px,${rnd(-a,a)}px) scale(${1+t*.05})`,filter:`brightness(${1+t*1.8}) saturate(${1-t*.5}) drop-shadow(0 0 ${6+t*30}px rgba(255,214,90,${.4+t*.6}))`,offset:t*(HIT/END)*.98});}
  shake.push({transform:'scale(1.06)',filter:'brightness(4)',offset:HIT/END},{transform:'none',filter:'grayscale(1) brightness(.7) contrast(1.15)',offset:(HIT+1400*k)/END},{transform:'none',filter:'grayscale(1) brightness(.6)',offset:1});
  const an=actor.animate(shake,{duration:END,fill:'forwards'});an.onfinish=an.oncancel=()=>{actor.classList.remove('mv-actor');an.cancel();};
  sfx();
  
  const P=[];const add=o=>P.push(Object.assign({age:0,life:1,vx:0,vy:0,ax:0,ay:0,drag:0,size:4,grow:0,alpha:1,kind:'fire'},o));
  const edge=()=>{const s=Math.random()*4|0,u=Math.random();return s===0?[A.x+u*A.w,A.y]:s===1?[A.x+A.w,A.y+u*A.h]:s===2?[A.x+u*A.w,A.y+A.h]:[A.x,A.y+u*A.h];};
  const rocks=[];for(let i=0;i<0;i++)rocks.push({x:A.cx+rnd(-A.w*2.4,A.w*2.4),y:gy-rnd(0,10),s:rnd(3,9),r:rnd(0,6),vr:rnd(-2,2),lift:rnd(.25,1),t0:rnd(.15,.55)});
  let fragments=null;let bolts=[],nextBolt=0,last=performance.now(),t0=last,boomDone=false;
  const struck=()=>{arena?.animate([{transform:'scale(1)'},{transform:'scale(1.05)',offset:.1},{transform:'scale(1)'}],{duration:700*k,easing:'ease-out',composite:'add'});arena?.classList.add('mv-shake');document.body.classList.add('mv-hitstop');targets.forEach(t=>t.classList.add('mv-struck','mv-lit'));setTimeout(()=>document.body.classList.remove('mv-hitstop'),140*k);setTimeout(()=>{arena?.classList.remove('mv-shake');targets.forEach(t=>t.classList.remove('mv-struck'));},950*k);setTimeout(()=>targets.forEach(t=>t.classList.remove('mv-lit')),2200*k);};
  function boom(){boomDone=true;struck();const fx=(gx+(T.length?T.reduce((n,r)=>n+r.cx,0)/T.length:gx))/2;
   
   for(let i=0;i<fxN(160);i++){const a=rnd(0,Math.PI*2),sp=rnd(.3,1.2)*R*.7;add({kind:'spark',x:A.cx,y:A.cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,ay:R*.35,drag:1.2,size:rnd(1,2.4),life:rnd(.6,1.4)*k});}
   
   if(img&&img.complete&&img.naturalWidth){const cols=14,rows=20;fragments=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)fragments.push({c,r,cols,rows,x:A.x+c*A.w/cols,y:A.y+r*A.h/rows,vx:rnd(-30,60),vy:-rnd(20,90),rot:0,vr:rnd(-3,3),delay:(1.5+(r/rows)*.6+rnd(0,.35))*k,alpha:1});}
  }
  function frame(now){try{frameInner(now);}catch(e){console.error('[mv]',e&&e.stack||e);cv.remove();actor.style.visibility='';}}
  function frameInner(now){const dt=Math.min(.05,(now-last)/1000),t=now-t0;last=now;ctx.clearRect(0,0,W,H);
   const pre=clamp(t/HIT),post=t>HIT?clamp((t-HIT)/(END-HIT)):0;
   
   ctx.globalCompositeOperation='source-over';
   const darkA=t<HIT?.62*ease(pre/.25):.62*(1-ease((t-HIT-2200*k)/(1200*k)));
   if(darkA>0){const g=ctx.createRadialGradient(A.cx,A.cy,A.w*.4,A.cx,A.cy,R*.9);g.addColorStop(0,`rgba(6,8,20,${darkA*.2})`);g.addColorStop(1,`rgba(4,6,16,${darkA})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
    
   ctx.globalCompositeOperation='lighter';
   if(t<HIT){
    
    const ra=ease((pre-.45)/.5);if(ra>0){ctx.save();ctx.translate(A.cx,A.cy);ctx.rotate(t/1800);for(let i=0;i<18;i++){ctx.rotate(Math.PI*2/18);const g=ctx.createLinearGradient(0,0,R,0);g.addColorStop(0,`rgba(255,240,180,${.22*ra})`);g.addColorStop(1,'rgba(255,200,80,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(R,-R*.04);ctx.lineTo(R,R*.04);ctx.closePath();ctx.fill();}ctx.restore();}
    
    ctx.save();ctx.translate(A.cx,A.cy);ctx.scale(1,1.35);const glow=ctx.createRadialGradient(0,0,A.w*.15,0,0,A.w*(1.1+pre*1.5));glow.addColorStop(0,`rgba(255,246,200,${.25+pre*.5})`);glow.addColorStop(.5,`rgba(255,200,60,${.12+pre*.3})`);glow.addColorStop(1,'rgba(255,160,0,0)');ctx.fillStyle=glow;ctx.fillRect(-W,-H,W*2,H*2);ctx.restore();
     const n=Math.round((5+pre*20)*dt*60);for(let i=0;i<n;i++){const a=rnd(0,Math.PI*2),rx=A.w*(.62+pre*.35),ry=A.h*(.52+pre*.2);add({kind:'aura',x:A.cx+Math.cos(a)*rx*rnd(.7,1),y:A.cy+Math.sin(a)*ry*rnd(.7,1)+A.h*.08,vx:Math.cos(a)*rnd(10,40),vy:-rnd(80,200)*(1+pre),ay:-80,drag:.5,size:rnd(9,20)*(1+pre*.7),grow:-10,life:rnd(.4,.75),alpha:rnd(.3,.6)});}
    
    if(pre>.2&&Math.random()<.5)add({kind:'aura',x:A.cx+rnd(-A.w*2,A.w*2),y:gy,vx:rnd(-10,10),vy:-rnd(40,90),drag:.4,size:rnd(2,4),life:rnd(.8,1.4),alpha:.5});
    
    if(t>nextBolt&&pre>.12){nextBolt=t+rnd(50,130)*k;bolts.push({born:t,life:rnd(70,140)*k,seed:Math.random(),x1:A.cx+rnd(-A.w*.3,A.w*.3),y1:A.cy+rnd(-A.h*.3,A.h*.3),x2:A.cx+rnd(-1,1)*A.w*(1+pre*1.4),y2:A.cy+rnd(-1,1)*A.h*(.8+pre)});}
    
    if(pre>.8){const ip=clamp((pre-.8)/.2);for(let j=0;j<12;j++){const a=rnd(0,Math.PI*2),d=rnd(R*.3,R*.7);add({kind:'aura',x:A.cx+Math.cos(a)*d,y:A.cy+Math.sin(a)*d,vx:-Math.cos(a)*d*2.8,vy:-Math.sin(a)*d*2.8,size:rnd(3,7),life:.36,alpha:.85});}
     
     ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(0,0,0,${.35*ip})`;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
     for(let j=0;j<3;j++){const rr=Math.max(2,R*(1-ease(clamp(ip*1.15-j*.12)))*.9);ctx.strokeStyle=`rgba(255,236,150,${.65*ip})`;ctx.lineWidth=3+6*ip;ctx.shadowColor='rgba(255,210,80,.9)';ctx.shadowBlur=18;ctx.beginPath();ctx.ellipse(A.cx,A.cy,rr,rr*.9,0,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;}}
    
    const cr=A.w*(.15+Math.pow(pre,6)*1.4);const cg=ctx.createRadialGradient(A.cx,A.cy,0,A.cx,A.cy,cr);cg.addColorStop(0,`rgba(255,255,255,${.3+pre*.7})`);cg.addColorStop(.5,`rgba(255,240,170,${.2+pre*.5})`);cg.addColorStop(1,'rgba(255,200,80,0)');ctx.fillStyle=cg;ctx.beginPath();ctx.arc(A.cx,A.cy,cr,0,Math.PI*2);ctx.fill();
   } else if(!boomDone)boom();
   
   ctx.globalCompositeOperation='source-over';
   for(const r of rocks){let y=r.y,x=r.x;if(t<HIT){const p=clamp((pre-r.t0)/(1-r.t0));y=r.y-ease(p)*r.lift*A.h*1.6+Math.sin(t/300+r.r)*3;r.vr*=1;r.r+=r.vr*dt;}else{if(!r.fly){r.fly=true;const a=Math.atan2(r.y-60-A.cy,r.x-A.cx);r.fx=r.x;r.fy=r.y-r.lift*A.h*1.6;r.fvx=Math.cos(a)*R*rnd(.4,.9);r.fvy=Math.sin(a)*R*.6-R*.3;}const s=(t-HIT)/1000;x=r.fx+r.fvx*s;y=r.fy+r.fvy*s+R*.9*s*s/2;r.r+=r.vr*dt*6;}
    if(x<-50||x>W+50||y>H+50)continue;ctx.save();ctx.translate(x,y);ctx.rotate(r.r);ctx.fillStyle='#3a2f26';ctx.strokeStyle='#120d0a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-r.s,-r.s*.6);ctx.lineTo(r.s*.7,-r.s);ctx.lineTo(r.s,r.s*.4);ctx.lineTo(-r.s*.3,r.s);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
   ctx.globalCompositeOperation='lighter';
   
   ctx.lineCap='round';ctx.lineJoin='round';bolts=bolts.filter(b=>t-b.born<b.life);for(const b of bolts){const a=1-(t-b.born)/b.life;for(const [w,c] of [[7,`rgba(255,210,80,${.25*a})`],[3,`rgba(255,240,170,${.8*a})`],[1.2,`rgba(255,255,255,${a})`]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(b.x1,b.y1);const st=Math.random;lightning(ctx,b.x1,b.y1,b.x2,b.y2,A.w*.35,5);ctx.stroke();}}
   
   
   if(t>HIT){const e=(t-HIT)/1000;ctx.globalCompositeOperation='source-over';
    const spread=ease(e/.35),hold=1-clamp((e-1.35)/.85),pulse=1+.04*Math.sin(e*18);
    if(hold>0){const rad=Math.hypot(W,H)*1.05*spread;const g=ctx.createRadialGradient(A.cx,A.cy,0,A.cx,A.cy,Math.max(1,rad));
     g.addColorStop(0,`rgba(255,255,250,${hold})`);g.addColorStop(.25*pulse>1?1:.25*pulse,`rgba(255,250,200,${hold})`);g.addColorStop(.7,`rgba(255,228,90,${hold})`);g.addColorStop(.97,`rgba(255,196,40,${hold})`);g.addColorStop(1,'rgba(255,196,40,0)');
     ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
     
     ctx.globalCompositeOperation='lighter';for(let j=0;j<5;j++){const rr=(e*1.4+j*.25)%1.2*Math.hypot(W,H)*.6;ctx.strokeStyle=`rgba(255,255,230,${.18*hold*(1-rr/(Math.hypot(W,H)*.72))})`;ctx.lineWidth=18;ctx.beginPath();ctx.arc(A.cx,A.cy,rr,0,Math.PI*2);ctx.stroke();}}
    
    const flash=Math.max(0,1-e/.25);if(flash>0){ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(255,255,255,${flash})`;ctx.fillRect(0,0,W,H);}
    if(e>1.4&&e<3&&Math.random()<.5)add({kind:'spark',x:rnd(0,W),y:rnd(H*.3,H),vx:rnd(-20,20),vy:-rnd(40,120),drag:.5,size:rnd(1,2),life:rnd(.8,1.6)*k});}
   
   for(let i=P.length-1;i>=0;i--){const p=P[i];if(p.delay){p.delay-=dt;if(p.delay>0)continue;p.delay=0;}p.age+=dt;const a=p.age/p.life;if(a>=1){P.splice(i,1);continue;}
    const d=Math.exp(-p.drag*dt);p.vx=p.vx*d+p.ax*dt;p.vy=p.vy*d+p.ay*dt;const px=p.x,py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;p.size=Math.min(p.kind==='fire'?170:150,Math.max(.5,p.size+p.grow*dt));
    if(p.kind==='fire'){ctx.globalCompositeOperation=a<.5?'lighter':'source-over';ctx.globalAlpha=clamp(p.alpha*(1-a*a));ctx.drawImage(S.fire[Math.min(15,a*16|0)],p.x-p.size,p.y-p.size,p.size*2,p.size*2);ctx.globalAlpha=1;}
    else if(p.kind==='aura'){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=clamp(p.alpha*(1-a));ctx.drawImage(S.aura,p.x-p.size,p.y-p.size,p.size*2,p.size*2);ctx.globalAlpha=1;}
    else if(p.kind==='smoke'){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=clamp(p.alpha*Math.sin(Math.PI*a));ctx.drawImage(S.smoke,p.x-p.size,p.y-p.size,p.size*2,p.size*2);ctx.globalAlpha=1;}
    else if(p.kind==='debris'){ctx.globalCompositeOperation='source-over';ctx.strokeStyle=`rgba(255,170,70,${.5*(1-a)})`;ctx.lineWidth=p.size*.7;ctx.beginPath();ctx.moveTo(px-(p.x-px)*3,py-(p.y-py)*3);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.fillStyle=`rgba(30,22,16,${1-a*.5})`;ctx.fillRect(p.x-p.size/2,p.y-p.size/2,p.size,p.size);}
    else if(p.kind==='spark'){ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,230,150,${1-a})`;ctx.lineWidth=p.size;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(p.x+(p.x-px)*1.5,p.y+(p.y-py)*1.5);ctx.stroke();}}
   
   if(fragments){ctx.globalCompositeOperation='source-over';const s=(t-HIT)/1000;const iw=img.naturalWidth,ih=img.naturalHeight,sc=Math.max(A.w/iw,A.h/ih),ox=(iw*sc-A.w)/2,oy=(ih*sc-A.h)/2;
    if(s>1.45&&!fragments.hidden){fragments.hidden=true;actor.style.visibility='hidden';setTimeout(()=>{actor.style.visibility='';},Math.max(0,END-t)+50);}
    if(fragments.hidden)for(const f of fragments){const fs=s-1.6-(f.delay/k-1.5);let fx=f.x,fy=f.y,al=1;if(fs>0){fx+=f.vx*fs+18*fs*fs;fy+=f.vy*fs-40*fs*fs;f.rot+=f.vr*dt;al=clamp(1-fs/.9);}al*=clamp((s-1.45)/.55);if(al<=0)continue;ctx.save();ctx.globalAlpha=al;ctx.translate(fx+A.w/f.cols/2,fy+A.h/f.rows/2);ctx.rotate(fs>0?f.rot:0);ctx.filter='grayscale(1) brightness(.75)';const sw=A.w/f.cols,sh=A.h/f.rows;try{ctx.drawImage(img,(f.c*sw+ox)/sc,(f.r*sh+oy)/sc,sw/sc,sh/sc,-sw/2,-sh/2,sw+.6,sh+.6);}catch{}ctx.restore();ctx.filter='none';}}
   if(t<END)requestAnimationFrame(frame);else{cv.remove();actor.style.visibility='';}}
  requestAnimationFrame(frame);
 }
 function check(){try{if(typeof storyImpact==='undefined'||!storyImpact||storyImpact.action!=='sacrifice'||played.has(storyImpact)||typeof storyAnimating==='undefined'||!storyAnimating)return;const actor=document.querySelector('.uses-sacrifice');if(!actor)return;
   played.add(storyImpact);const targets=[...document.querySelectorAll('.sacrifice-hit')];
   if(typeof reducedMotion==='function'&&reducedMotion()){sfx();return;}run(actor,targets);}catch{}}
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{if(L&&L.childElementCount&&!L.isConnected)layer();check();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"vegeta-sacrifice.js");}
/* update-log-v9.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 const esc=v=>typeof escapeHTML==='function'?escapeHTML(String(v??'')):String(v??'');
 const list=()=>typeof cards!=='undefined'&&Array.isArray(cards)?cards:[];
 const thumb=c=>esc(typeof cardThumb==='function'?cardThumb(c.image):c.image);
 const full=c=>esc(typeof cardArtSource==='function'?cardArtSource(c.image):c.image);
 const rcol=r=>(typeof rarityColors!=='undefined'&&rarityColors[r])||'#c282ff';
 const rlab=r=>esc(typeof rarityLabel==='function'?rarityLabel(r):r);
 const fmt=n=>Number(n||0).toLocaleString('fr-FR');
 
 const LOT_FIRST_ID=2674+65;
 const RANK={Transcendant:0,Secret:1,Mythique:2,'Légendaire':3,'Épique':4,Rare:5,Commun:6};
 let memo=null;
 function lot(){const all=list();if(memo&&memo.n===all.length)return memo;
  const fresh=all.filter(c=>c&&c.id>=LOT_FIRST_ID&&c.image&&!c.adminArchived&&!(typeof isRetiredCatalogCard==='function'&&isRetiredCatalogCard(c)));
  const before=new Set(all.filter(c=>c&&c.id<LOT_FIRST_ID).map(c=>c.series));
  const bySeries=new Map();for(const c of fresh){if(before.has(c.series))continue;if(!bySeries.has(c.series))bySeries.set(c.series,[]);bySeries.get(c.series).push(c);}
  const best=[...fresh].sort((a,b)=>(RANK[a.rarity]??9)-(RANK[b.rarity]??9)||(b.popularity||0)-(a.popularity||0));
  const anime=[...bySeries.entries()].map(([name,l])=>({name,n:l.length,cover:l[0].seriesImage,pop:Math.max(...l.map(c=>c.popularity||0))})).sort((a,b)=>b.pop-a.pop);
  return memo={n:all.length,fresh,best,anime,existing:new Set(fresh.filter(c=>before.has(c.series)).map(c=>c.series)).size};}
 const P=()=>typeof prestigeConfig==='function'?prestigeConfig():(typeof PRESTIGE!=='undefined'?PRESTIGE:null);
 const seal=(k,cls='')=>`<i class="u9-seal${cls?' '+cls:''}" lang="ja" aria-hidden="true">${k}</i>`;
 const chapter=(n,k,eyebrow,title,text)=>`<header class="u9-ch"><span class="u9-ch-n" aria-hidden="true"><i lang="ja">${k}</i><small>${n}</small></span><div><small class="u9-eyebrow">${eyebrow}</small><h3>${title}</h3>${text?`<p>${text}</p>`:''}</div></header>`;
 const miniCard=(c,gold=false,i=0)=>`<button class="u9-card${gold?' is-gold':''}" style="--r:${rcol(c.rarity)};--i:${i}" data-u9-card="${c.id}" aria-label="${esc(c.name)}, ${rlab(c.rarity)}"><img src="${thumb(c)}" alt="" decoding="async">${gold?'<i class="u9-gold-mark" lang="ja" aria-hidden="true">極</i>':''}<span><small>${rlab(c.rarity)}</small>${esc(c.name)}</span></button>`;

 globalThis.update20HTML=function(){
  const L=lot(),pr=P(),boosterPrice=pr?.booster?.price||15,boosterCards=pr?.booster?.cards||3,weekly=pr?.booster?.weekly||2;
  const hero=L.best.filter(c=>c.rarity==='Mythique').slice(0,3);
  const plaque=typeof yuroHonorPlaque==='function'?yuroHonorPlaque:null;
  const hw=typeof HW26!=='undefined'&&document.querySelector('[data-view="hw26"]')?HW26:null;
  const ways=[['討','Boss de guilde'],['位','Ranked'],['界','Univers complet'],['輪','Recyclage'],['蔵','Collection'],['冠','Château']];
  const mg=(()=>{const pool=L.best.slice(0,40),q=pool[Math.floor(Math.random()*pool.length)];if(!q)return '';const others=pool.filter(c=>c!==q&&c.name!==q.name).sort(()=>Math.random()-.5).slice(0,3),opts=[q,...others].sort(()=>Math.random()-.5);
   return `<div class="u9-mg" aria-hidden="true"><span class="u9-mg-pic"><canvas width="14" height="20" data-u9-pix="${thumb(q)}"></canvas><i>?</i></span><span class="u9-mg-opts">${opts.map((c,i)=>`<span><kbd>${i+1}</kbd>${esc(c.name)}</span>`).join('')}</span></div>`;})();
  return `<div class="u9">
  <section class="u9-hero">
   <div class="u9-hero-bg" aria-hidden="true"><i class="u9-kanji-wall" lang="ja">極</i><i class="u9-rays"></i><i class="u9-dust"></i></div>
   <button class="u9-close" data-close="updateLogDialog" aria-label="Fermer le journal">×</button>
   <div class="u9-hero-copy">
    <p class="u9-meta">${seal('新','is-sm')}<span>Mise à jour 2.0</span><i aria-hidden="true"></i><span>12 novembre</span></p>
    <h2><span>L’Ère du</span> Prestige</h2>
    <p class="u9-lede">Une monnaie rare, des cartes dorées introuvables ailleurs${L.fresh.length?`, <b>${fmt(L.fresh.length)} nouveaux personnages</b>`:''} et des titres pour les trois meilleurs.</p>
    <div class="u9-cta"><button class="u9-primary" data-view="prestige"><span>Découvrir le Prestige</span><i aria-hidden="true">→</i></button><button class="u9-ghost" data-close="updateLogDialog">Plus tard</button></div>
   </div>
   <div class="u9-hero-art" aria-hidden="true">${hero.map((c,i)=>`<figure class="u9-hero-card c${i}"><img src="${full(c)}" alt="" decoding="async"><i class="u9-gold-mark" lang="ja">極</i><figcaption>${esc(c.name)}<small>${esc(c.series)}</small></figcaption></figure>`).join('')}</div>
  </section>
  <div class="u9-stats" role="list">
   ${L.fresh.length?`<div role="listitem"><b>+${fmt(L.fresh.length)}</b><span>cartes</span></div>`:''}
   ${L.anime.length?`<div role="listitem"><b>+${fmt(L.anime.length)}</b><span>nouveaux animés</span></div>`:''}
   <div role="listitem"><b>★</b><span>monnaie Prestige</span></div>
   <div role="listitem"><b>${boosterCards}</b><span>cartes UR+ dorées par booster</span></div>
  </div>
  <div class="u9-body">
   <section class="u9-block">
    ${chapter('01','壱','Nouvelle monnaie','Les ★ Prestige','On ne les achète pas, on les mérite :')}
    <div class="u9-ways">${ways.map(([k,t])=>`<span>${seal(k,'is-sm')}${t}</span>`).join('')}</div>
    <div class="u9-shop">
     <article class="u9-pack"><div class="u9-pack-art" aria-hidden="true"><i lang="ja">極</i><span>PRESTIGE</span></div><div><small class="u9-eyebrow">Booster Prestige</small><b>${boosterCards} cartes UR ou mieux, en version dorée</b><p><b class="u9-gold">${boosterPrice} ★</b> · ${weekly} par semaine. Les dorées ne sortent que d’ici, et s’affichent dans ta vitrine.</p><button class="u9-link" data-view="prestige">Cadres et titres ★ en boutique</button></div></article>
     ${L.best.length?`<div class="u9-fan">${L.best.slice(0,5).map((c,i)=>miniCard(c,true,i)).join('')}</div>`:''}
    </div>
   </section>
   ${L.fresh.length?`<section class="u9-block">
    ${chapter('02','弐','Catalogue',`${fmt(L.fresh.length)} nouveaux personnages`,`${L.existing?`${fmt(L.existing)} univers s’agrandissent`:'Des univers s’agrandissent'}${L.anime.length?`, <b>${fmt(L.anime.length)} animés</b> arrivent`:''}.`)}
    ${L.anime.length?`<div class="u9-anime">${L.anime.slice(0,8).map(a=>`<article>${a.cover?`<img src="${esc(typeof cardThumb==='function'?cardThumb(a.cover):a.cover)}" alt="" loading="lazy" decoding="async">`:''}<div><b>${esc(a.name)}</b><small>${a.n} cartes</small></div></article>`).join('')}</div>${L.anime.length>8?`<button class="u9-link" data-view="collection">et ${L.anime.length-8} autres animés dans la collection</button>`:''}`:''}
   </section>`:''}
   <section class="u9-duo">
    <article class="u9-panel">
     ${chapter('03','参','Classements','Honneurs du top 3','Une plaque sur ton profil tant que tu tiens ta place.')}
     ${plaque?`<div class="u9-plaques"><div><small class="u9-eyebrow">Ranked</small>${[1,2,3].map(n=>plaque('ranked',n,'sm')).join('')}</div><div><small class="u9-eyebrow">Château</small>${[1,2,3].map(n=>plaque('tower',n,'sm')).join('')}</div></div>`:''}
    </article>
    <article class="u9-panel">
     ${chapter('04','肆','Mini-jeu','« Qui est-ce ? »','Trouve le personnage caché derrière les pixels.')}
     ${mg}
     <button class="u9-link" data-view="minigames">Jouer</button>
    </article>
   </section>
   ${hw?`<section class="u9-event"><div class="u9-event-art" aria-hidden="true"><img src="assets/hw26-pumpkin.webp" alt="" loading="lazy"></div><div><small class="u9-eyebrow">Toujours en cours</small><b>La Nuit des Citrouilles</b></div><button class="u9-secondary" data-view="hw26">Entrer dans le manoir</button></section>`:''}
   <section class="u9-block">
    <ul class="u9-notes">
     <li>${seal('速','is-sm')}<div><b>Boosters plus fluides</b><span>Révélations UR / LR jusqu’à 5× plus rapides.</span></div></li>
     <li>${seal('超','is-sm')}<div><b>Transcendant</b><span>Un écrin aux couleurs uniques pour chaque carte.</span></div></li>
     <li>${seal('城','is-sm')}<div><b>Château et profil refaits</b><span>Trésors, trônes de saison, titres et bannières.</span></div></li>
     <li>${seal('団','is-sm')}<div><b>Boss de guilde</b><span>Récompenses relevées.</span></div></li>
    </ul>
   </section>
   <div class="u05-content u9-prefs-slot"></div>
  </div></div>`;};
 if(typeof updateLogHTML==='function')updateLogHTML=function(){return update20HTML();};
 if(typeof yuroUpdateEntries!=='undefined')yuroUpdateEntries.splice(0,yuroUpdateEntries.length,{version:'2.0',title:'L’ÈRE DU PRESTIGE'});
 
 function paintPix(root){for(const cv of root.querySelectorAll('canvas[data-u9-pix]')){const img=new Image();img.decoding='async';img.onload=()=>{try{const x=cv.getContext('2d');const r=img.naturalWidth/img.naturalHeight,cr=cv.width/cv.height;let sw=img.naturalWidth,sh=img.naturalHeight,sx=0,sy=0;if(r>cr){sw=sh*cr;sx=(img.naturalWidth-sw)/2;}else{sh=sw/cr;}x.drawImage(img,sx,sy,sw,sh,0,0,cv.width,cv.height);cv.classList.add('is-ready');}catch{}};img.src=cv.dataset.u9Pix;cv.removeAttribute('data-u9-pix');}}
 if(typeof openUpdateLog==='function'){const base=openUpdateLog;openUpdateLog=function(){const r=base.apply(this,arguments);try{const d=document.getElementById('updateLogDialog');if(d)paintPix(d);}catch{}return r;};}
 document.addEventListener('click',e=>{const b=e.target.closest('#updateLogDialog [data-u9-card]');if(!b)return;const id=Number(b.dataset.u9Card);if(typeof closeDialog==='function')closeDialog('updateLogDialog');if(typeof openDetail==='function')setTimeout(()=>openDetail(id),60);});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"update-log-v9.js");}
/* update-log-v10.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 const esc=v=>typeof escapeHTML==='function'?escapeHTML(String(v??'')):String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
 const list=()=>typeof cards!=='undefined'&&Array.isArray(cards)?cards:[];
 const art=c=>esc(typeof cardArtSource==='function'?cardArtSource(c.image):c.image);
 
 const NEW_LR=[
  ['Kokushibo','Demon Slayer','Ombre','#8f6bff'],['Roy Mustang','Fullmetal','Feu','#ff5a36'],['Ishtar','Fate','Lumière','#ffd76a'],
  ['Hisoka','Hunter','Plante','#57d98a'],['Benimaru','Fire Force','Feu','#ff5a36'],['Higuruma','Jujutsu','Plante','#57d98a'],
  ['Kirito','Sword Art','Passe','#7fe0ff'],['Asuna','Sword Art','Passe','#7fe0ff']];
 const TYPE_ICON={Feu:'炎',Ombre:'影',Lumière:'光',Plante:'木',Passe:'券'};
 let memo=null;
 function lrs(){const all=list();if(memo&&memo.n===all.length)return memo.v;
  const v=NEW_LR.map(([name,series,type,color])=>{const c=all.filter(x=>x&&x.rarity==='Secret'&&x.image&&String(x.name||'').toLowerCase().startsWith(name.toLowerCase())&&String(x.series||'').toLowerCase().includes(series.toLowerCase().split(' ')[0])).sort((a,b)=>(b.id||0)-(a.id||0))[0];return c?{c,type,color}:null;}).filter(Boolean);
  memo={n:all.length,v};return v;}
 const lrCard=({c,type,color},i)=>`<button class="u10-lr" style="--c:${color};--i:${i}" data-u10-card="${c.id}" aria-label="${esc(c.name)}, LR ${esc(type)}"><span class="u10-lr-img"><img src="${art(c)}" alt="" loading="lazy" decoding="async" onerror="this.closest('.u10-lr').classList.add('no-art');this.remove()"></span><i class="u10-lr-fb" aria-hidden="true"><b>${esc(c.name)}</b></i><i class="u10-lr-shine" aria-hidden="true"></i><span class="u10-lr-txt"><small>${type==='Passe'?'Exclusif passe':'LR · '+esc(type)}</small><b>${esc(c.name)}</b></span></button>`;
 const head=(n,eyebrow,title)=>`<header class="u10-h"><span class="u10-h-n" aria-hidden="true">${n}</span><div><small>${eyebrow}</small><h3>${title}</h3></div></header>`;
 const sparks=n=>Array.from({length:n},(_,k)=>`<i style="--k:${k}"></i>`).join('');

 
 const U30_TXT={fr:{t:['REFONTE','DE','YURO'],c:['Codes',' et ',' : ',' et un titre exclusif chacun.']},
  en:{t:['OVERHAUL','OF','YURO'],c:['Codes',' and ',': ',' and an exclusive title each.']},
  es:{t:['RENACER','DE','YURO'],c:['Códigos',' y ',': ',' y un título exclusivo cada uno.']},
  de:{t:['NEUSTART','VON','YURO'],c:['Codes',' und ',': ',' und je einen exklusiven Titel.']},
  zh:{t:['全面','焕新','YURO'],c:['兑换码',' 和 ','：',' 以及各自的专属称号。']}};
 globalThis.update30HTML=function(){
  const T=U30_TXT[globalThis.yuroLang]||U30_TXT.fr;
  const L=lrs(),hero=L.slice(0,5);
  const title=typeof yuroTitleBadge==='function'?yuroTitleBadge('t-x-mino','l'):'',title2=typeof yuroTitleBadge==='function'?yuroTitleBadge('t-x-meer','l'):'';
  return `<div class="u10">
  <section class="u10-hero">
   <div class="u10-bg" aria-hidden="true"><i class="u10-rays"></i><i class="u10-grid"></i><span class="u10-sparks">${sparks(22)}</span><i class="u10-burst"></i><i class="u10-slash"></i></div>
   <button class="u10-close" data-close="updateLogDialog" aria-label="Fermer le journal">×</button>
   <div class="u10-fan" aria-hidden="true">${hero.map(({c,color},i)=>`<figure class="u10-fan-c f${i}" style="--c:${color}"><img src="${art(c)}" alt="" decoding="async" onerror="this.parentNode.remove()"></figure>`).join('')}</div>
   <div class="u10-copy">
    <p class="u10-meta"><span class="u10-chip">Mise à jour 3.0</span><span>Saison 1 · 1er décembre</span></p>
    <h2 class="u10-title" data-no-i18n><span class="u10-t1">${T.t[0]}</span><span class="u10-t2"><i>${T.t[1]}</i><b>${T.t[2]}</b></span></h2>
    <p class="u10-lede">Nouvelles LR, un événement Yuro avec MINO et MEER, le mode Abysse, les modules, la poudre et les éclats d’étoile, et un passe de combat. YURO change de dimension.</p>
    <div class="u10-cta"><button class="u10-primary" data-close="updateLogDialog" data-u10-go="combat"><span>Jouer maintenant</span><i aria-hidden="true">→</i></button><button class="u10-ghost" data-close="updateLogDialog">Plus tard</button></div>
   </div>
  </section>
  <div class="u10-marquee" aria-hidden="true"><div>${[0,1].map(()=>`<span>${['REFONTE DE YURO','8 NOUVELLES LR','ÉVÉNEMENT MINO & MEER','MODE ABYSSE','MODULES','ÉCLATS D’ÉTOILE','PASSE DE COMBAT'].map(t=>`<b>${t}</b><i>✦</i>`).join('')}</span>`).join('')}</div></div>
  <nav class="u10-pills" aria-label="Nouveautés">
   <span><b>${L.length||8}</b>nouvelles LR</span><span><b>MINO · MEER</b>événement</span><span><b>Abysse</b>nouveau mode</span><span><b>2</b>modules</span><span><b>★</b>éclats d’étoile</span>
  </nav>
  <div class="u10-body">
   ${L.length?`<section class="u10-block">
    ${head('01','Collection','Les nouvelles LR')}
    <p class="u10-p">Six personnages passent en LR avec leur type de combat. Kirito et Asuna sont exclusifs au passe de combat.</p>
    <div class="u10-lrs">${L.map(lrCard).join('')}</div>
   </section>`:''}
   <section class="u10-block u10-mino">
    <div class="u10-mino-pics" aria-hidden="true"><div class="u10-mino-pic"><img src="assets/partners/mino.webp" alt="" loading="lazy" decoding="async"><i></i></div><div class="u10-mino-pic is-meer"><img src="assets/partners/meer.webp" alt="" loading="lazy" decoding="async"><i></i></div></div>
    <div class="u10-mino-copy">
     ${head('02','Événement Yuro (durée limitée)','MINO et MEER')}
     <p class="u10-p" data-no-i18n>${T.c[0]} <b class="u10-code">MINO</b>${T.c[1]}<b class="u10-code is-meer">MEER</b>${T.c[2]}<b class="u10-ki">+100 000 KI</b>${T.c[3]}</p>
     <div class="u10-mino-title u10-mino-titles">${title}${title2}</div>
     <button class="u10-link" data-close="updateLogDialog" data-u10-go="contest">Entrer les codes</button>
    </div>
   </section>
   <section class="u10-block u10-abyss">
    <div class="u10-abyss-bg" aria-hidden="true"><img src="assets/abyss/ulquiorra-splash.webp" alt="" loading="lazy" decoding="async"></div>
    <div class="u10-abyss-copy">
     ${head('03','Nouveau mode','L’Abysse')}
     <p class="u10-p">Affronte des boss surpuissants. Ulquiorra ouvre le bal, deux boss restent secrets. Chaque essai coûte un ticket d’Abysse, gagné dans les Raids ou à la boutique du Château.</p>
     <div class="u10-abyss-row"><span class="u10-abyss-ticket"><img src="assets/abyss/ticket-abysse.webp" alt="" loading="lazy">1 ticket = 1 essai</span><span class="u10-boss" aria-hidden="true"><img src="assets/abyss/ulquiorra-v2.webp" alt="" loading="lazy"><i>?</i><i>?</i></span></div>
    </div>
   </section>
   <section class="u10-duo">
    <article class="u10-panel u10-mod"><img class="u10-chipimg" src="assets/module-chip.webp" alt="" aria-hidden="true" loading="lazy">
     ${head('04','Build','Les modules')}
     <p class="u10-p">50 poudres fabriquent un module. Deux modules par perso, jamais deux fois la même stat.</p>
     <div class="u10-stats"><span style="--s:#ff5a6e"><b>+13 %</b>PV</span><span style="--s:#ffb347"><b>+13 %</b>ATQ</span><span style="--s:#57d9ff"><b>+25 %</b>Vitesse</span><span style="--s:#d77bff"><b>+25 %</b>Crit</span></div>
    </article>
    <article class="u10-panel u10-dust">
     ${head('05','Ressources','Poudre et éclats d’étoile')}
     <div class="u10-res"><span><img src="assets/ui/story-map/poudre.webp" alt="" loading="lazy"><b>Poudre</b><small>1 par Raid chaque semaine</small></span><span><img src="assets/ui/story-map/eclat-etoile.webp" alt="" loading="lazy"><b>Éclats d’étoile</b><small>10 éclats = 1 étoile d’éveil</small></span></div>
    </article>
   </section>
   <section class="u10-block u10-bp">
    <div class="u10-bp-em" aria-hidden="true"><img src="assets/battle-pass/emblem-premium.webp" alt="" loading="lazy"></div>
    <div>${head('06','Passe de combat','Ascension Virtuelle')}
     <p class="u10-p">Saison 1 du 1er décembre au 1er janvier. Voie libre et Voie premium, missions du jour, de la semaine et de la saison, Kirito et Asuna LR à débloquer.</p></div>
   </section>
   <section class="u10-block">
    ${head('07','Et aussi','Tout le jeu refait')}
    <ul class="u10-notes">
     <li><b>Story et Raids</b><span>Carte de chapitre, difficultés Normal, Difficile et Cauchemar.</span></li>
     <li><b>Vitesse et Crit</b><span>Sur chaque carte : l’ordre des tours suit la vitesse.</span></li>
     <li><b>Types de combat</b><span>Les LR ont un type : +30 % contre un type faible.</span></li>
     <li><b>Château infini</b><span>Plus de dernier étage, une monnaie et une boutique de saison.</span></li>
     <li><b>Ranked refait</b><span>Nouvel écran, assist de la Squad jouable en combat classé.</span></li>
     <li><b>Révélation LR</b><span>Nouvelle animation « Brisure » à l’ouverture des boosters.</span></li>
    </ul>
   </section>
   <section class="u10-block u10-qol">
    ${head('08','Qualité de vie','Optimisations et retouches')}
    <div class="u10-qol-cols">
     <div><h4>Optimisations</h4><ul class="u10-notes">
      <li><b>Combats plus fluides</b><span>L’illustration du perso qui joue ne se redessine plus à chaque coup, dans tous les modes.</span></li>
      <li><b>Coups jamais coupés</b><span>Ripostes, élans et K.O. vont jusqu’au bout avant le coup suivant.</span></li>
      <li><b>Ranked plus fiable</b><span>Une seule frappe par attaque, dégâts calés sur l’impact, chrono du choix simultané corrigé, abandon qui ne rate plus.</span></li>
      <li><b>Plus de rechargement en combat</b><span>Une mise à jour du site attend la fin de ton combat.</span></li>
     </ul></div>
     <div><h4>Retouches</h4><ul class="u10-notes">
      <li><b>Spés retouchées</b><span>Mihawk, Shinra et Frieren : bandeaux, flammes et laser ne sont plus découpés.</span></li>
      <li><b>Filtres lisibles</b><span>Collection et fenêtre « Remplacer » de la Squad : menus déroulants expliqués, filtres actifs en étiquettes.</span></li>
      <li><b>Boutique du Château</b><span>Choisis la quantité et achète plusieurs objets d’un coup.</span></li>
      <li><b>Salle du temps et profil</b><span>Accueil de la Salle du temps refait, profil sur un seul écran, écran de victoire unifié.</span></li>
     </ul></div>
    </div>
   </section>
   <div class="u10-foot"><button class="u10-link" data-u10-history>Toutes les versions</button></div>
   <div class="u05-content u10-prefs-slot"></div>
  </div></div>`;};
 if(typeof updateLogHTML==='function')updateLogHTML=function(){return update30HTML();};
 
 function reveal(){const d=document.getElementById('updateLogDialog'),root=d?.querySelector('.u10');if(!root||root.dataset.rv)return;root.dataset.rv='1';const items=root.querySelectorAll('.u10-block,.u10-panel');
  if(typeof IntersectionObserver!=='function'){items.forEach(e=>e.classList.add('is-in'));return;}
  root.classList.add('u10-rv');const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}},{root:d,threshold:.12});items.forEach(e=>io.observe(e));}
 if(typeof openUpdateLog==='function'){const base=openUpdateLog;openUpdateLog=function(){const r=base.apply(this,arguments);try{reveal();}catch{}return r;};}
 if(typeof yuroUpdateEntries!=='undefined')yuroUpdateEntries.splice(0,yuroUpdateEntries.length,{version:'3.0',title:'REFONTE DE YURO'});
 
 addEventListener('click',e=>{const pb=e.target.closest?.('#patchNotesButton');if(!pb||typeof openUpdateLog!=='function')return;e.preventDefault();e.stopImmediatePropagation();
  try{localStorage.setItem('yuro-patch-seen',typeof PATCH_NOTES!=='undefined'?PATCH_NOTES[0].v:'3.0');}catch{}pb.classList.remove('has-new');openUpdateLog();},true);
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('#updateLogDialog [data-u10-card]');
  if(b){const id=Number(b.dataset.u10Card);if(typeof closeDialog==='function')closeDialog('updateLogDialog');if(typeof openDetail==='function')setTimeout(()=>openDetail(id),60);return;}
  if(e.target.closest?.('#updateLogDialog [data-u10-history]')){if(typeof closeDialog==='function')closeDialog('updateLogDialog');if(typeof openPatchNotes==='function')setTimeout(()=>openPatchNotes(0),60);return;}
  const g=e.target.closest?.('#updateLogDialog [data-u10-go]');
  if(g&&typeof switchView==='function'){const v=g.dataset.u10Go;setTimeout(()=>{try{switchView(v);if(v==='contest')setTimeout(()=>document.querySelector('[data-creator-tab="partenaire"]')?.click(),250);}catch{}},60);}
 });
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"update-log-v10.js");}
/* card-detail-v3.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 const dlg=document.getElementById('cardDialog');
 if(!dlg||typeof openDetail!=='function')return;
 dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.tabIndex=-1;
 let opener=null,openerCard=null,lastPress=null,lastPressAt=0;
 
 document.addEventListener('pointerdown',e=>{const t=e.target.closest?.('[data-card],button,a,[tabindex]');if(t&&!dlg.contains(t)){lastPress=t;lastPressAt=Date.now();}},true);
 const base=openDetail;
 openDetail=function(id,...rest){
  const wasOpen=dlg.open;
  if(!wasOpen){const a=document.activeElement;opener=lastPress&&Date.now()-lastPressAt<1500&&lastPress.isConnected?lastPress:(a&&a!==document.body&&!dlg.contains(a)?a:null);openerCard=id;}
  const r=base.call(this,id,...rest);
  if(dlg.open&&!wasOpen){dlg.scrollTop=0;dlg.focus({preventScroll:true});}
  return r;
 };
 dlg.addEventListener('close',()=>{
  const el=opener,id=openerCard;opener=null;openerCard=null;
  setTimeout(()=>{if(document.querySelector('dialog[open]'))return;
   let target=el&&el.isConnected?el:null;
   if(!target&&id!=null)target=document.querySelector(`#viewRoot [data-card="${CSS.escape(String(id))}"]`);
   if(target&&typeof target.focus==='function')target.focus({preventScroll:true});},0);
 });
 
 const KEEP='#flipCard,.cdx-id,.cdx-actions,.cdx-panel,.dialog-close,.card-video-controls,button,a,input,select,textarea,label,[role="tab"]';
 dlg.addEventListener('click',e=>{if(!dlg.open||dlg.classList.contains('closing'))return;if(e.target.closest(KEEP))return;if(typeof closeDialog==='function')closeDialog('cardDialog');});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"card-detail-v3.js");}
/* card-back-v3.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const SECRET='<em class="cp-secret">Secret</em>';
 function profileOf(c){try{return typeof cachedCharacterProfile==='function'&&Number.isInteger(c.anilistCharacterId)?cachedCharacterProfile(c)||null:null;}catch{return null;}}
 function birthText(b){if(!b||!Number.isInteger(b.month))return '';try{const d=new Date(2000,b.month-1,Number.isInteger(b.day)?b.day:1);return Number.isInteger(b.day)?d.toLocaleDateString('fr-FR',{day:'numeric',month:'long'}):d.toLocaleDateString('fr-FR',{month:'long'});}catch{return '';}}
 function ageText(a){const v=String(a||'').trim();if(!v)return '';return /^\d+$/.test(v)?v+' ans':v;}
 function lastPull(id){try{const list=typeof normalizeRecentPulls==='function'?normalizeRecentPulls(state.recentPulls):(Array.isArray(state.recentPulls)?state.recentPulls:[]);let at=0;for(const p of list)if(p.id===id&&p.at>at)at=p.at;return at||0;}catch{return 0;}}
 function dateText(at){try{const d=new Date(at);return d.toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});}catch{return '';}}
 function row(key,value,cls=''){return `<div class="cp-row ${cls}"><dt>${key}</dt><dd>${value||SECRET}</dd></div>`;}
 function characterSheetHTML(c){
  if(!c)return '';
  const p=profileOf(c),native=typeof cardNativeName==='function'?cardNativeName(c):(c.nativeName||''),owned=Number(state?.qty?.[c.id])||0;
  const fans=Number.isFinite(c.popularity)&&c.popularity>0?Math.round(c.popularity).toLocaleString('fr-FR'):'';
  const height=p?.height||(typeof characterHeightFromText==='function'?characterHeightFromText(c.description):'');
  const at=owned?lastPull(c.id):0,stars=typeof cardStarCount==='function'?Math.max(0,Math.min(5,cardStarCount(c)|0)):null;
  const art=c.image?(c.rarity==='Transcendant'||typeof cardArtSource!=='function'?c.image:cardArtSource(c.image)):'';
  const paint=typeof cardRarityPaint==='function'?cardRarityPaint(c.rarity):'#a6a4b8',kanji=(typeof cardRarityKanji!=='undefined'&&cardRarityKanji[c.rarity])||'◆',code=typeof cardRarityCode==='function'?cardRarityCode(c.rarity):'';
  return `<span class="cp-frame" style="--cp-paint:${paint}" aria-hidden="true"></span><div class="cp-paper" id="cpSheet" data-rarity="${escapeHTML(c.rarity)}" data-rarity-plain data-kanji="${escapeHTML(kanji)}">`
   +`<header class="cp-head"><span>FICHE PERSONNAGE</span><b>${escapeHTML(String(serial(c.id)))}</b></header><i class="cp-band" aria-hidden="true"></i>`
   +`<div class="cp-id"><span class="cp-thumb">${art?`<img src="${escapeHTML(art)}" alt="" draggable="false" decoding="async">`:`<span aria-hidden="true">${escapeHTML(String(c.name||'?').charAt(0))}</span>`}</span>`
   +`<div class="cp-names"><strong>${escapeHTML(c.name)}</strong>${native?`<span class="cp-native" lang="ja">${escapeHTML(native)}</span>`:''}<small>${escapeHTML(c.series)}</small></div></div>`
   +`<dl class="cp-facts">${row('Fans',fans?`<span class="cp-heart" aria-hidden="true">♥</span> ${fans}`:'','cp-fans')}${row('Anniversaire',escapeHTML(birthText(p?.birth)))}${row('Taille',escapeHTML(height))}${row('Âge',escapeHTML(ageText(p?.age)))}</dl>`
   +`<footer class="cp-foot"><div class="cp-copy"><small>${owned?'TON EXEMPLAIRE':'PAS ENCORE À TOI'}</small><p class="cp-qty"><span>×</span><b>${owned}</b><em>${owned>1?'exemplaires possédés':owned===1?'exemplaire possédé':'exemplaire'}</em></p><i class="cp-line" aria-hidden="true"></i>`
   +`${stars!==null&&owned?`<small class="cp-stars" aria-label="${stars} étoile${stars>1?'s':''} sur 5">${'★'.repeat(stars)}<span>${'★'.repeat(5-stars)}</span> · niveau ${stars}/5</small>`:''}${at?`<small class="cp-date">Obtenue le ${escapeHTML(dateText(at))}</small>`:''}</div>`
   +`<span class="cp-seal" style="--cp-paint:${paint}" role="img" aria-label="Sceau de rareté ${escapeHTML(c.rarity)}"><b lang="ja">${kanji}</b><i>${escapeHTML(code)}</i></span></footer></div>`;
 }
 function sync(card,flipped){
  const front=card.querySelector('.detail-front'),back=card.querySelector('.detail-back');
  card.classList.toggle('flipped',flipped);card.setAttribute('aria-pressed',String(flipped));
  card.setAttribute('aria-label',flipped?'Fiche personnage affichée. Retourner la carte pour revoir l’illustration':'Retourner la carte pour lire la fiche personnage');
  if(flipped&&back?.querySelector('#cpSheet'))card.setAttribute('aria-describedby','cpSheet');else card.removeAttribute('aria-describedby');
  front?.setAttribute('aria-hidden',String(flipped));back?.setAttribute('aria-hidden',String(!flipped));
  const btn=document.querySelector('#cardDialog [data-action="flip"]');if(btn){btn.setAttribute('aria-pressed',String(flipped));btn.textContent=flipped?'⟳ Voir la face':'⟳ Retourner';btn.title=flipped?'Revenir à la face de la carte':'Retourner la carte pour lire la fiche personnage';}
 }
 function toggleDetailFlip(force,instant){
  const card=document.getElementById('flipCard');if(!card)return false;
  const next=typeof force==='boolean'?force:!card.classList.contains('flipped');
  const inner=card.querySelector('.detail-card-inner');
  if(instant&&inner){inner.style.transition='none';sync(card,next);void inner.offsetWidth;inner.style.transition='';}else sync(card,next);
  return next;
 }
 function repaintBack(c){const back=document.querySelector('#cardDialog[open] #flipCard .detail-back.cp-back');if(!back||!c||typeof detailId==='undefined'||detailId!==c.id)return;back.innerHTML=characterSheetHTML(c);const card=document.getElementById('flipCard');if(card)sync(card,card.classList.contains('flipped'));}
 globalThis.characterSheetHTML=characterSheetHTML;globalThis.toggleDetailFlip=toggleDetailFlip;globalThis.repaintCharacterSheet=repaintBack;
 
 if(typeof paintCharacterProfile==='function'){const base=paintCharacterProfile;paintCharacterProfile=function(card,...rest){const r=base.call(this,card,...rest);try{repaintBack(card);}catch{}return r;};}
 document.addEventListener('click',e=>{const card=e.target.closest?.('#cardDialog #flipCard');if(!card||e.target.closest('a,button:not(#flipCard),input,select,textarea,video'))return;toggleDetailFlip();});
 document.addEventListener('keydown',e=>{if(e.target?.id!=='flipCard'||e.repeat||!(e.key==='Enter'||e.key===' '||e.key==='Spacebar'))return;e.preventDefault();toggleDetailFlip();});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"card-back-v3.js");}
/* combat-lock.js */
globalThis.__yuroSkip=0;
const combatLockState={held:false,kind:'',busyNotified:0,timer:null};
function combatLockCurrent(){
 try{
  const b=state.story?.battle;
  if(b&&!b.result){const m=b.mode==='hw26'?'hw26':b.mode==='abyss'?'abyss':b.mode==='farm'?'farm':b.mode==='raid'?'raid':'story';return m;}
  if(typeof view!=='undefined'&&view==='combat'&&typeof storyMode!=='undefined'){
   if(storyMode==='infinity'&&typeof infinityUI!=='undefined'){const t=infinityUI.data?.me?.battle;if(t&&!t.result)return 'tower';}
   if(storyMode==='ranked'&&typeof rankedUI!=='undefined'&&(rankedUI.data?.match?.status==='active'||rankedUI.data?.queue))return 'ranked';
  }
 }catch{}
 return '';
}
function combatLockSend(op,kind,keepalive=false){
 return fetch('/api/save/combat',{method:'POST',credentials:'same-origin',cache:'no-store',keepalive,headers:{'Content-Type':'application/json'},body:JSON.stringify({op,kind})}).then(r=>r.ok?r.json():null).catch(()=>null);
}
async function combatLockLeaveHere(){
 try{if(typeof stopStoryAuto==='function')stopStoryAuto();}catch{}
 const b=state.story?.battle;if(!b||b.result)return;
 let ok=false;try{ok=typeof authorityImmediate==='function'&&await authorityImmediate({kind:'story-leave'});}catch{}
 if(!ok&&state.story?.battle){try{if(typeof authorityCommands!=='undefined'&&typeof authorityQueue==='function'&&!authorityCommands.some(c=>c.kind==='story-leave'))authorityQueue({kind:'story-leave'});}catch{}state.story.battle=null;try{if(typeof save==='function')save();}catch{}}
 try{if(typeof resetStoryPlayback==='function')resetStoryPlayback();}catch{}
 try{if(typeof view!=='undefined'&&view==='combat'&&typeof renderCombat==='function')renderCombat();}catch{}
}
async function combatLockTick(){
 if(globalThis.yuroTabInactive||typeof cloudIsLive!=='function'||!cloudIsLive())return;
 const kind=combatLockCurrent();
 if(!kind){if(combatLockState.held){combatLockState.held=false;combatLockState.kind='';combatLockSend('release','');}return;}
 const r=await combatLockSend('hold',kind);
 if(r?.busy){
  combatLockState.held=false;
  if(Date.now()-combatLockState.busyNotified>20000){combatLockState.busyNotified=Date.now();try{notify(r.error||'Un combat est déjà en cours sur un autre appareil.');}catch{}}
  if(['story','raid','farm','hw26'].includes(kind))await combatLockLeaveHere();
  return;
 }
 if(r?.ok){combatLockState.held=true;combatLockState.kind=kind;}
}
if(!globalThis.__yuroSkip)try{combatLockState.timer=setInterval(combatLockTick,15000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-lock.js");}
if(!globalThis.__yuroSkip)try{setTimeout(combatLockTick,4000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-lock.js");}
if(!globalThis.__yuroSkip)try{window.addEventListener('pagehide',()=>{if(combatLockState.held&&!globalThis.yuroTabInactive){combatLockState.held=false;combatLockSend('release','',true);}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-lock.js");}
/* late-render.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){try{if(typeof renderView!=='function')return;if(typeof storyAnimating!=='undefined'&&storyAnimating)return;if(typeof renderHeading==='function')renderHeading();renderView();}catch(e){console.error('[late-render]',e);}})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"late-render.js");}
/* booster-v4.js */
globalThis.__yuroSkip=0;
let bv4GiftN=-1,bv4Pay='auto',bv4RatesOpen=false,bv4FavOpen=false;
if(!globalThis.__yuroSkip)try{(function(){
 const esc=v=>typeof escapeHTML==='function'?escapeHTML(String(v??'')):String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const safeArt=u=>{const s=String(u||'');return /^(https:\/\/[^\s"'<>()]+|\/[^\s"'<>()]+)$/.test(s)?s:'';};
 const fr=n=>(Number(n)||0).toLocaleString('fr-FR');

 
 
 
 
 
 
 
 const PRESTIGE=Object.freeze({id:'prestige',name:'Prestige',symbol:'極',color:'#d8b25e',soon:true});
 const kindOf=p=>p?.id==='prestige'?'prestige':p?.devOnly?'cosmic':p?.id==='eclipse'?'eclipse':p?.id==='multivers'?'multivers':p?.category&&['shonen','shojo','isekai'].includes(p.id)?p.id:'event';
 const promiseOf=p=>p?.devOnly?'1 Transcendant garanti · test local':p?.minRarity>=2?'SR ou mieux garantie':p?.category?'100 % '+p.label+' · toutes les raretés':p?.free?'Gratuit toutes les 10 min':'Tous les personnages';
 function coverOf(p){try{if(typeof openingPackCovers!=='function')return '';const c=openingPackCovers(p.id).find(x=>x&&x.image);if(!c)return '';const full=safeArt(c.image);return full?(safeArt(typeof cardArtSource==='function'?cardArtSource(full):full)||full):'';}catch{return '';}}
 
 
 
 
 
 function prestigeSachetHTML(){return `<span class="sch sch-prestige" style="--sch-acc:${PRESTIGE.color};--sch-len:8" aria-hidden="true"><span class="sch-crimp is-top"><b>YURO</b><span class="sch-tear">Prestige</span></span><span class="sch-face"><span class="sch-bg"></span><span class="spr-rule"><i></i><i></i><i></i><i></i></span><img class="sch-mark" src="assets/yuro-mark.svg" alt="" draggable="false"><span class="spr-ed">N°<b>01</b></span><span class="spr-medal"><span class="spr-rays"></span><span class="spr-ring"></span><b lang="ja">極</b></span><span class="sch-kicker">Édition · Yuro</span><span class="sch-name" data-n="Prestige">Prestige</span><span class="sch-meta"><b class="sch-count">3 cartes</b><span>UR ou mieux</span></span><span class="sch-band"></span><span class="sch-bulge"></span><span class="sch-gloss"></span></span><span class="sch-crimp is-bottom"></span></span>`;}
 function yuroSachetHTML(p,opts={}){if(p?.id==='prestige')return prestigeSachetHTML();const kind=kindOf(p),kanji=String(p?.symbol||(kind==='eclipse'?'月':kind==='cosmic'?'神':'混')).slice(0,2),art=opts.art===false?'':coverOf(p);
  const name=String(p?.name||'Yuro').replace(/\s*·\s*DEV$/,''),len=Math.max(6,[...name].length);
  return `<span class="sch sch-${kind}" style="--sch-acc:${esc(p?.color||'#e8433a')};--sch-len:${len}" aria-hidden="true"><span class="sch-crimp is-top"><b>YURO</b><span class="sch-tear">Ouvrir ici</span></span><span class="sch-face"><span class="sch-bg"></span><span class="sch-frame"><span class="sch-art"><i class="sch-emblem" lang="ja">${esc(kanji)}</i>${art?`<img src="${esc(art)}" alt="" decoding="async" draggable="false">`:''}</span></span><img class="sch-mark" src="assets/yuro-mark.svg" alt="" draggable="false"><span class="sch-seal" lang="ja">${esc(kanji)}</span><span class="sch-kicker">Booster · Yuro</span><span class="sch-name" data-n="${esc(name)}">${esc(name)}</span><span class="sch-meta"><b class="sch-count">5 cartes</b><span>${esc(kind==='eclipse'?'SR ou mieux':kind==='shonen'||kind==='shojo'||kind==='isekai'?'6 raretés':kind==='cosmic'?'Test local':'6 raretés')}</span></span><span class="sch-band"></span><span class="sch-bulge"></span><span class="sch-gloss"></span></span><span class="sch-crimp is-bottom"></span></span>`;}
 globalThis.yuroSachetHTML=yuroSachetHTML;globalThis.yuroSachetPromise=promiseOf;

 if(typeof renderBoosters!=='function')return;
 const baseRenderBoosters=renderBoosters,baseRefresh=typeof refreshBoosterPurchase==='function'?refreshBoosterPurchase:null,baseAvailability=typeof updateBatchAvailability==='function'?updateBatchAvailability:null;
 const onPage=()=>typeof view!=='undefined'&&view==='boosters'&&!!document.querySelector('#viewRoot .bv4');
 const localDev=()=>typeof developerMode!=='undefined'&&developerMode&&['localhost','127.0.0.1','[::1]'].includes(location.hostname);
 function offers(){const list=boosterOffers().filter(p=>p&&p.id!=='halloween'&&(!p.devOnly||localDev()));return list.length?list:[getBoosterDefinition('multivers')].filter(Boolean);}

 
 
 
 
 function paySources(offer,freeCount){const list=[],won=Math.max(0,Number(state.questBoosters)||0),ref=Math.max(0,Number(state.referralBoosters)||0);
  if(offer.free){const extra=offer.id==='multivers'?won:0;list.push({id:'free',label:'Gratuit',stock:freeCount+extra,reserve:freeCount,won:extra,attr:'data-free-booster'});}
  if(offer.id==='eclipse')list.push({id:'reward',label:'Gratuit',stock:ref,reserve:0,won:ref,attr:'data-referral-booster',what:'Gratuit'});
  list.push({id:'ki',label:'Ki',stock:Number(state.ki)||0,attr:'data-buy-booster'});return list;}
 
 function giftHTML(offer,list){const g=list.find(s=>s.id!=='ki');if(!g||!g.stock)return '';
  const from=g.reserve&&g.won?`<small>${fr(g.reserve)} en réserve · ${fr(g.won)} gagné${g.won>1?'s':''}</small>`:'';
  return `<p class="bv4-gift"><span><b>${fr(g.stock)}</b> booster${g.stock>1?'s':''} gratuit${g.stock>1?'s':''}</span>${from}</p>`;}
 function pickSource(list){return (bv4Pay!=='auto'&&list.find(s=>s.id===bv4Pay))||list.find(s=>s.id!=='ki'&&s.stock>0)||list.at(-1);}
 globalThis.bv4PickSource=(offer=activeBooster())=>pickSource(paySources(offer,syncFreeBoosters().count)).id;

 
 function freeText(r){const full=r.count>=freeBoosterLimit;
  return full?`<span class="bv4-free-k" lang="ja" aria-hidden="true">無</span><span>Réserve pleine · <b>${r.count}</b> boosters gratuits</span>`
   :`<span class="bv4-free-k" lang="ja" aria-hidden="true">無</span><span>Booster gratuit dans <b class="bv4-time">${esc(freeBoosterTime(r.remaining))}</b>${r.count?` · <b>${r.count}</b> en réserve`:''}</span>`;}
 function freeHTML(r){return `<p class="bv4-free" id="bv4Free" role="timer" aria-live="off">${freeText(r)}</p>`;}
 function dailyHTML(){return state.lastDaily===today()?'':`<button type="button" class="bv4-daily" data-claim-ki><b lang="ja" aria-hidden="true">日</b>Bonus du jour <small>+1 000 ki</small></button>`;}

 
 function slotHTML(p,on){return `<figure class="bv4-slot${on?' is-on':''}" style="--acc:${esc(p.color||'#e8433a')}" data-slot="${esc(p.id)}"><button type="button" class="bv4-pack" data-booster-type="${esc(p.id)}" aria-pressed="${on}" aria-label="Booster ${esc(p.name)} · ${fr(p.price)} ki · ${esc(promiseOf(p))}${on?' · choisi':''}"><span class="bv4-lift">${yuroSachetHTML(p)}</span></button><figcaption class="bv4-cap"><b class="bv4-sr">${esc(p.name.replace(/\s*·\s*DEV$/,''))}</b><span class="bv4-price">${p.price?fr(p.price)+' <small>ki</small>':'Gratuit'}</span><small title="${esc(promiseOf(p))}">${esc(promiseOf(p))}</small></figcaption></figure>`;}
 
 function soonSlotHTML(on){return `<figure class="bv4-slot bv4-slot-soon${on?' is-on':''}" style="--acc:${PRESTIGE.color}" data-slot="prestige"><button type="button" class="bv4-pack" data-bv4-soon="prestige" aria-pressed="${on}" aria-label="Booster Prestige · ${prestigePrice()} Prestige Tokens · 3 cartes UR ou mieux${on?' · affiché':''}"><span class="bv4-lift">${prestigeSachetHTML()}</span></button><figcaption class="bv4-cap"><b class="bv4-sr">Prestige</b><span class="bv4-price bv4-soon-tag">${prestigePrice()} <small>★ tokens</small></span><small>${prCfg()?prCfg().cards+' cartes UR ou mieux · '+prCfg().weekly+' / semaine':''}</small></figcaption></figure>`;}
 function packsHTML(offer){const list=offers(),n=list.length+1;
  return `<div class="bv4-packs" role="group" aria-label="Choisis ton booster" data-count="${n}">${list.map(p=>slotHTML(p,p.id===offer.id)).join('')}${soonSlotHTML(false)}</div><button type="button" class="bv4-arrow is-prev" data-bv4-step="-1" aria-label="Booster précédent"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg></button><button type="button" class="bv4-arrow is-next" data-bv4-step="1" aria-label="Booster suivant"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button><div class="bv4-dots" aria-hidden="true">${list.map(p=>`<i class="${p.id===offer.id?'is-on':''}"></i>`).join('')}<i class="is-soon"></i></div>`;}

 
 
 
 const HALO={prestige:'#c99a3c',multivers:'#2f6bff',eclipse:'#7b45e6',shonen:'#ff4a12',shojo:'#ff5fa2',isekai:'#14d6b4',cosmic:'#21c4d6'};
 const haloOf=p=>HALO[kindOf(p)]||p?.color||'#e8433a';
 
 
 
 const KANJI=[['運',4,14,26,0,23,-3],['夢',93,10,22,1,27,-11],['札',13,70,30,0,25,-7],['魂',86,72,28,1,29,-19],['星',24,30,16,0,19,-5],['力',75,26,20,0,22,-14],
  ['秘',6,44,18,1,31,-23],['炎',95,42,24,1,26,-9],['光',35,8,15,0,21,-16],['縁',64,86,20,0,28,-4],['戦',30,88,22,1,24,-21],['宝',58,6,17,0,30,-12],
  ['月',16,4,14,0,20,-8],['熱',82,4,19,1,25,-2],['集',2,86,21,0,27,-17],['開',97,88,17,0,23,-25],['気',44,94,14,0,19,-13],['技',70,50,15,1,33,-6],
  ['神',22,52,14,0,26,-28],['龍',90,58,32,0,30,-10],['勝',10,30,15,1,22,-20],['志',53,96,16,0,28,-15],['絆',38,58,14,0,24,-1],['覇',66,34,15,0,31,-26],['極',47,18,14,1,21,-18],['輝',78,92,18,1,26,-22]];
 const SHARDS=[[7,22,34,-14,38,-4],[18,64,22,10,44,-19],[29,12,18,24,52,-31],[71,16,26,-8,41,-12],[80,58,30,16,47,-27],[86,30,20,-22,56,-8],[61,74,16,8,49,-36],[40,80,24,-18,58,-22],[52,8,14,30,63,-45]];
 
 function ambFill(){const sky=document.querySelector('#viewRoot .bv4-amb-sky');if(!sky||sky.childElementCount)return;sky.innerHTML=KANJI.map(([k,x,y,s,t,d,dl])=>`<em class="bv4-amb-k${t?' is-acc':''}" style="left:${x}%;top:${y}%;--s:${s}px;animation-duration:${d}s;animation-delay:${dl}s">${k}</em>`).join('');sky.insertAdjacentHTML('afterend',SHARDS.map(([x,y,w,r,d,dl])=>`<i class="bv4-amb-shard" style="left:${x}%;top:${y}%;--w:${w}px;--r:${r}deg;animation-duration:${d}s;animation-delay:${dl}s"></i>`).join(''));}
 function ambHTML(offer,lite){const list=offers();
  return `<div class="bv4-amb" aria-hidden="true">${[...list,PRESTIGE].map(p=>`<i class="bv4-amb-halo${p.id===offer.id?' is-on':''}" data-for="${esc(p.id)}" style="--c:${esc(haloOf(p))}"></i>`).join('')}<i class="bv4-amb-speed"></i><i class="bv4-amb-tone"></i><b class="bv4-amb-kanji" lang="ja">開</b><span class="bv4-amb-sky" lang="ja">${lite?'':KANJI.map(([k,x,y,s,t,d,dl])=>`<em class="bv4-amb-k${t?' is-acc':''}" style="left:${x}%;top:${y}%;--s:${s}px;animation-duration:${d}s;animation-delay:${dl}s">${k}</em>`).join('')}</span>${lite?'':SHARDS.map(([x,y,w,r,d,dl])=>`<i class="bv4-amb-shard" style="left:${x}%;top:${y}%;--w:${w}px;--r:${r}deg;animation-duration:${d}s;animation-delay:${dl}s"></i>`).join('')}<i class="bv4-amb-floor"></i></div>`;}
 function ambSelect(root,offer){root.querySelectorAll('.bv4-amb-halo').forEach(h=>h.classList.toggle('is-on',h.dataset.for===offer.id));}

 
 function checkoutHTML(offer,r){const q=boosterQuantity,pool=activeBoosterPool(),hasCards=pool.length>0&&(!offer.guaranteedSecret||pool.some(c=>c.rarity==='Secret'));
  const list=paySources(offer,r.count),src=pickSource(list);
  let n=q,pay='',ok=hasCards,note='';
  if(src.id==='ki'){const cost=q*offer.price;pay=cost?fr(cost)+' ki':'Gratuit';ok=ok&&state.ki>=cost;if(hasCards&&state.ki<cost)note='Il te manque '+fr(cost-state.ki)+' ki pour ce lot.';}
  else{n=boosterStockQuantity(src.stock,q);pay='Gratuit';ok=ok&&src.stock>0;
   if(hasCards&&src.stock<1)note='Plus de booster gratuit.';else if(hasCards&&n<q)note='Lot ajusté à tes boosters gratuits : '+n+' booster'+(n>1?'s':'')+'.';}
  if(!hasCards)note=boosterAvailabilityText(r.count);
  const sub=src.id==='ki'?(offer.price?'Solde '+fr(state.ki)+' ki':''):fr(src.stock)+' gratuit'+(src.stock>1?'s':'');
  
  const usable=list.filter(s=>s.id==='ki'?state.ki>=offer.price&&offer.price>0:s.stock>0);
  const chooser=usable.length>1||(usable.length===1&&usable[0].id!==src.id)?`<div class="bv4-pay" role="radiogroup" aria-label="Payer avec"><span>Payer avec</span>${list.filter(s=>usable.includes(s)||s.id===src.id).map(s=>`<button type="button" role="radio" class="bv4-chip is-${s.id==='ki'?'ki':'gift'}" data-bv4-pay="${s.id}" aria-checked="${s.id===src.id}">${s.id==='ki'?`${esc(s.label)} <b>${fr(offer.price)} ki / booster</b>`:`Gratuit <b>${fr(s.stock)}</b>`}</button>`).join('')}</div>`:'';
  return `<h2 class="bv4-sr" id="purchaseTitle" tabindex="-1">Ouvrir ${esc(offer.name)}</h2><div class="batch-presets bv4-seg" role="group" aria-label="Nombre de boosters">${[1,5,10,25].map(v=>`<button type="button" data-batch-count="${v}" aria-pressed="${v===q}">×${v}</button>`).join('')}</div>${giftHTML(offer,list)}<button type="button" class="bv4-open is-${src.id}${src.id==='reward'?' is-free':''}" id="bv4Open" ${src.attr} data-source="${src.id}" ${ok?'':'disabled'}><span class="bv4-open-main">Ouvrir${n>1?' ×'+n:''}</span> <span class="bv4-open-pay">${esc(pay)}</span></button><p class="bv4-meta">${n*5} cartes${sub?' · '+esc(sub):''}</p>${pityHTML(offer)}${chooser}<p id="batchAvailability" class="bv4-note" role="status">${esc(note)}</p>`;}
 
 
 const ECLIPSE_PITY_KI=500000;
 function pityHTML(offer){if(offer?.id!=='eclipse')return '';const spent=Math.max(0,Math.min(ECLIPSE_PITY_KI,Number(state.eclipsePity)||0)),pct=spent/ECLIPSE_PITY_KI*100;
  return `<div class="bv4-pity" style="--p:${pct.toFixed(2)}%" title="${esc('LR garantie au plus tard à '+fr(ECLIPSE_PITY_KI)+' ki dépensés en Éclipse')}"><span class="bv4-pity-t">Garantie LR</span><span class="bv4-pity-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${ECLIPSE_PITY_KI}" aria-valuenow="${spent}"><i></i></span><span class="bv4-pity-n">${fr(spent)} / ${fr(ECLIPSE_PITY_KI)} ki</span></div>`;}
 function ratesHTML(offer){const eclipse=offer.id==='eclipse';return `<details class="bv4-fold bv4-rates" ${bv4RatesOpen?'open':''}><summary><span>Chances par rareté</span><small>${esc(offer.devOnly?'1 Transcendant garanti':eclipse?'SR ou mieux garantie · LR garantie à '+fr(ECLIPSE_PITY_KI)+' ki':offer.minRarity>=2?'SR ou mieux garantie':'aucune rareté garantie')}</small><i aria-hidden="true"></i></summary><div id="boosterOdds">${boosterRatesHTML()}</div>${eclipse?`<p class="bv4-pity-rule"><b>Garantie LR</b> <span>${esc('Si tu dépenses '+fr(ECLIPSE_PITY_KI)+' ki en boosters Éclipse sans tirer de LR, le dernier booster de ces '+fr(ECLIPSE_PITY_KI)+' ki en contient une.')}</span> <span>${esc('Le compteur repart à zéro à chaque LR tirée.')}</span> <span>${esc('En moyenne : une LR tous les '+fr(200000)+' ki environ.')}</span></p>`:''}</details>`;}
 function moreHTML(offer){const pool=activeBoosterPool();
  return `<details class="bv4-fold bv4-favs" ${bv4FavOpen?'open':''}><summary><span>Tes coups de cœur</span><i aria-hidden="true"></i></summary><div id="boosterFavorites">${boosterFavoriteHTML()}</div></details><button type="button" class="bv4-link" data-pack-catalog>${offer.free?'Voir les '+fr(pool.length)+' personnages':'Voir ma collection · '+fr(pool.length)+' éligibles'} <span aria-hidden="true">↗</span></button>`;}
 
 
 
 let prQty=1;
 const prCfg=()=>typeof prestigeConfig==='function'?prestigeConfig().booster:null;
 function prestigePrice(){const c=prCfg();return c?c.price:'—';}
 
 function soonHTML(){const c=prCfg();if(!c||typeof normalizePrestige!=='function')return `<section class="bv4-act bv4-soon"><p class="bv4-soon-s">Booster Prestige indisponible.</p></section>`;
  const p=normalizePrestige(state.prestige),left=prestigeBoosterLeft(p),used=c.weekly-left,q=Math.max(1,Math.min(prQty,Math.max(1,left))),cost=c.price*q,ok=left>=q&&p.tokens>=cost;
  const note=!left?'Tes '+c.weekly+' boosters Prestige de la semaine sont ouverts. Reviens lundi !':p.tokens<cost?'Il te manque '+(cost-p.tokens)+' ★ pour '+(q>1?'ce lot':'ce booster')+'.':'';
  const tot=Object.values(c.weights).reduce((n,x)=>n+x,0),rates=Object.entries(c.weights).filter(([,x])=>x>0).map(([r,x])=>{const v=x/tot*100;return `<li style="--w:${v.toFixed(1)}%;--rc:${(typeof rarityColors!=='undefined'&&rarityColors[r])||'#d8b25e'}"><span>${esc(typeof rarityLabel==='function'?rarityLabel(r):r)}</span><i></i><b>${v.toLocaleString('fr-FR',{maximumFractionDigits:1})} %</b></li>`;}).join('');
  const tiles=Array.from({length:c.weekly},(_,i)=>i+1).map(v=>{const off=v>left||p.tokens<c.price*v;return `<button type="button" class="bv4-prq${v===q?' is-on':''}" data-bv4-prq="${v}" aria-pressed="${v===q}" ${off?'disabled':''}><b>×${v}</b><small>${c.price*v} ★</small></button>`;}).join('');
  return `<section class="bv4-act bv4-soon bv4-prestige" aria-labelledby="bv4SoonTitle"><span class="bv4-pm" aria-hidden="true"><i class="bv4-pm-rays"></i><i class="bv4-pm-ring"></i><b lang="ja">極</b></span>
   <h2 class="bv4-soon-t" id="bv4SoonTitle" tabindex="-1">Prestige</h2><p class="bv4-pp"><span>${c.cards} cartes</span><span>UR ou LR uniquement</span><span>Bord doré 極</span></p>
   <div class="bv4-prq-row" role="group" aria-label="Nombre de boosters Prestige">${tiles}</div>
   <button type="button" class="bv4-soon-btn is-live" data-bv4-prestige-open="${q}" ${ok?'':'disabled'}>${!left?'<span>Limite de la semaine atteinte</span><span class="bv4-pcost">lundi</span>':p.tokens<cost?'<span>Il manque '+(cost-p.tokens)+' ★</span><span class="bv4-pcost">'+cost+' ★</span>':'<span>Ouvrir'+(q>1?' ×'+q:'')+'</span><span class="bv4-pcost">'+cost+' ★</span>'}</button>
   <div class="bv4-pfoot"><span>Solde <b>${p.tokens} ★</b></span><span class="bv4-pweek" aria-label="${used} sur ${c.weekly} cette semaine">Cette semaine ${Array.from({length:c.weekly},(_,i)=>`<i class="${i<used?'is-used':''}"></i>`).join('')}</span></div>
   ${note?`<p class="bv4-note bv4-pnote" role="status">${esc(note)}</p>`:''}
   <ul class="bv4-prates2" aria-label="Chances par carte">${rates}</ul>
   <button type="button" class="bv4-link" data-bv4-prestige-tab>Gagner des Prestige Tokens <span aria-hidden="true">↗</span></button></section>`;}
 globalThis.bv4PrestigeRefresh=()=>{if(soon&&onPage()){const below=document.querySelector('#viewRoot .bv4 .bv4-below');if(below)below.innerHTML=soonHTML();}};
 document.addEventListener('click',e=>{if(!onPage())return;const qb=e.target.closest?.('[data-bv4-prq]');if(qb&&!qb.disabled){prQty=Number(qb.dataset.bv4Prq)||1;globalThis.bv4PrestigeRefresh();return;}
  const ob=e.target.closest?.('[data-bv4-prestige-open]');if(ob&&!ob.disabled){if(typeof globalThis.yuroPrestigeOpen==='function')globalThis.yuroPrestigeOpen(Number(ob.dataset.bv4PrestigeOpen)||1);return;}
  if(e.target.closest?.('[data-bv4-prestige-tab]'))switchView('prestige');});
 function belowHTML(offer,r){return `<section id="boosterPurchase" class="bv4-act" aria-labelledby="purchaseTitle">${checkoutHTML(offer,r)}</section><div class="bv4-folds">${ratesHTML(offer)}${moreHTML(offer)}</div>`;}
 
 function lrHTML(){if(typeof boosterSpotlightCards!=='function')return '';const list=boosterSpotlightCards().filter(c=>c&&c.rarity==='Secret').slice(0,3);if(!list.length)return '';
  return `<aside class="bv4-lr" aria-labelledby="bv4LrTitle"><p class="bv4-lr-t" id="bv4LrTitle"><b>LR</b> à gagner</p><ul>${list.map(c=>{const a=safeArt(c.image);const nm=String(c.name).replace(/\s*\(.*\)\s*$/,'');return `<li><button type="button" data-card="${Number(c.id)}" aria-label="Voir la carte ${esc(c.name)}"><span class="bv4-lr-img">${a?`<img src="${esc(typeof cardArtSource==='function'?safeArt(cardArtSource(a))||a:a)}" alt="" loading="lazy" draggable="false">`:''}<i>${esc(nm.slice(0,1))}</i></span><span class="bv4-lr-n">${esc(nm)}</span></button></li>`;}).join('')}</ul></aside>`;}

 
 let lastKey='';
 
 
 let hold=0,pending=false;const packOpen=()=>!!document.getElementById('packDialog')?.open;
 if(typeof openPack==='function'){const baseOpen=openPack;openPack=function(...a){hold++;try{return baseOpen.apply(this,a);}finally{hold--;if(!hold&&pending&&!packOpen()){pending=false;try{renderBoosters();}catch{}}}};}
 const bindClose=()=>{const d=document.getElementById('packDialog');if(!d||d.dataset.bv4Close)return;d.dataset.bv4Close='1';d.addEventListener('close',()=>{if(pending&&!hold)requestAnimationFrame(()=>setTimeout(()=>{if(pending&&!hold&&!packOpen()){pending=false;if(view==='boosters')try{renderBoosters();}catch{}}},0));});};
 bindClose();document.addEventListener('DOMContentLoaded',bindClose);
 renderBoosters=function(){
  if(view!=='boosters')return baseRenderBoosters();
  if((hold||packOpen())&&document.querySelector('#viewRoot .bv4')){pending=true;return;}
  boosterSelected=true;
  const r=syncFreeBoosters(),offer=activeBooster(),key=offers().map(p=>p.id).join(','),root=document.querySelector('#viewRoot .bv4');
  
  if(soon&&root&&key===lastKey){const head=root.querySelector('.bv4-head-side');if(head)head.innerHTML=freeHTML(r)+dailyHTML();return;}
  
  if(root&&key===lastKey&&root.dataset.sel!==offer.id){softSelect(root,offer,r);return;}
  lastKey=key;if(!root)soon=false;
  const community=typeof boosterCommunityHTML==='function'?boosterCommunityHTML().replace(/<section class="booster-how">[\s\S]*?<\/section>/,''):'';
  $('viewRoot').innerHTML=`<div class="bv4-page"><section class="bv4" id="boosterShop" aria-labelledby="bv4Title" data-sel="${esc(offer.id)}" style="--acc:${esc(offer.color||'#e8433a')}"><header class="bv4-head"><h1 class="bv4-title" id="bv4Title">Boosters</h1><div class="bv4-head-side">${freeHTML(r)}${dailyHTML()}</div></header><div class="bv4-stage">${ambHTML(offer,true)}${packsHTML(offer)}</div><div class="bv4-below">${belowHTML(offer,r)}</div>${lrHTML()}</section><div class="bv4-later" id="bv4Later"></div></div>`;
   {const later=()=>{if(view!=='boosters')return;const box=document.getElementById('bv4Later');if(box&&!box.childElementCount)box.outerHTML=(typeof personalBestPullsHTML==='function'?personalBestPullsHTML():'')+community;ambFill();};(window.requestIdleCallback||((f)=>setTimeout(f,120)))(later,{timeout:700});}
  
  if(typeof loadFeaturedArtwork==='function')(window.requestIdleCallback||setTimeout)(()=>{try{loadFeaturedArtwork();}catch{}},{timeout:2000});
  bindStage();watchOffscreen();if(soon)showSoon(document.querySelector('#viewRoot .bv4'),false);
 };
 let soon=false;
 function showSoon(root,smooth){if(!root)return;root.dataset.sel='prestige';root.style.setProperty('--acc',PRESTIGE.color);
  root.querySelectorAll('.bv4-slot').forEach(s=>{const on=s.dataset.slot==='prestige',b=s.querySelector('.bv4-pack');s.classList.toggle('is-on',on);b.setAttribute('aria-pressed',String(on));});
  ambSelect(root,PRESTIGE);root.querySelectorAll('.bv4-dots>i').forEach(d=>d.classList.toggle('is-on',d.classList.contains('is-soon')));
  const below=root.querySelector('.bv4-below');if(below)below.innerHTML=soonHTML();centerChosen(smooth);}
 
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-bv4-soon]');if(!b||!onPage())return;soon=true;showSoon(document.querySelector('#viewRoot .bv4'),true);});
 
 document.addEventListener('click',e=>{if(soon&&e.target.closest?.('.bv4-packs [data-booster-type]'))soon=false;},true);
 function softSelect(root,offer,r){root.dataset.sel=offer.id;root.style.setProperty('--acc',offer.color||'#e8433a');
  root.querySelectorAll('.bv4-slot').forEach(s=>{const on=s.dataset.slot===offer.id,b=s.querySelector('.bv4-pack');s.classList.toggle('is-on',on);b.setAttribute('aria-pressed',String(on));const p=getBoosterDefinition(s.dataset.slot);if(p)b.setAttribute('aria-label',`Booster ${p.name} · ${fr(p.price)} ki · ${promiseOf(p)}${on?' · choisi':''}`);});
  ambSelect(root,offer);root.querySelectorAll('.bv4-dots>i').forEach((d,i)=>d.classList.toggle('is-on',offers()[i]?.id===offer.id));
  const below=root.querySelector('.bv4-below');if(below)below.innerHTML=belowHTML(offer,r);
  const head=root.querySelector('.bv4-head-side');if(head)head.innerHTML=freeHTML(r)+dailyHTML();
  centerChosen(true);}
 
 let settle=0,programmatic=0;
 const scroller=()=>document.querySelector('#viewRoot .bv4-packs');
 const isCarousel=sc=>!!sc&&sc.scrollWidth>sc.clientWidth+4;
 function centerChosen(smooth){const sc=scroller();if(!isCarousel(sc))return;const s=sc.querySelector('.bv4-slot.is-on');if(!s)return;const left=s.offsetLeft-(sc.clientWidth-s.offsetWidth)/2;if(Math.abs(sc.scrollLeft-left)<2)return;programmatic=Date.now();sc.scrollTo({left,behavior:smooth?'smooth':'auto'});}
 function bindStage(){const sc=scroller();if(!sc)return;requestAnimationFrame(()=>centerChosen(false));
  sc.addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(()=>{if(Date.now()-programmatic<700||!isCarousel(sc))return;const mid=sc.scrollLeft+sc.clientWidth/2;let best=null,d=1e9;for(const s of sc.querySelectorAll('.bv4-slot')){const c=s.offsetLeft+s.offsetWidth/2,k=Math.abs(c-mid);if(k<d){d=k;best=s;}}
   if(best&&!best.classList.contains('is-on'))best.querySelector('.bv4-pack')?.click();},140);},{passive:true});
  
  const edges=()=>{const st=sc.parentElement;if(!st)return;const max=sc.scrollWidth-sc.clientWidth,on=sc.querySelector('.bv4-slot.is-on'),slots=[...sc.querySelectorAll('.bv4-slot')],i=slots.indexOf(on);
   st.dataset.bv4Start=String(sc.scrollLeft<=2);st.dataset.bv4End=String(sc.scrollLeft>=max-2);
   st.querySelectorAll('[data-bv4-step]').forEach(a=>{a.disabled=a.dataset.bv4Step==='-1'?i<=0:i>=slots.length-1;});};
  sc.addEventListener('scroll',()=>requestAnimationFrame(edges),{passive:true});requestAnimationFrame(edges);
  new MutationObserver(edges).observe(sc,{subtree:true,attributes:true,attributeFilter:['class']});}
 
 document.addEventListener('click',e=>{const a=e.target.closest?.('[data-bv4-step]');if(!a||!onPage())return;const sc=scroller();if(!sc)return;const slots=[...sc.querySelectorAll('.bv4-slot')],i=slots.findIndex(s=>s.classList.contains('is-on')),next=slots[Math.max(0,Math.min(slots.length-1,(i<0?0:i)+Number(a.dataset.bv4Step)))];if(next&&next!==slots[i])next.querySelector('.bv4-pack')?.click();});
 
 function refreshCheckout(){const box=$('boosterPurchase');if(!box)return;const html=checkoutHTML(activeBooster(),calculateFreeBoosters(state.freeBoosters,state.freeBoosterAt));if(box.dataset.html!==html){const f=document.activeElement,key=f&&box.contains(f)?(f.dataset.batchCount?'[data-batch-count="'+f.dataset.batchCount+'"]':f.dataset.bv4Pay?'[data-bv4-pay="'+f.dataset.bv4Pay+'"]':f.id==='bv4Open'?'#bv4Open':''):'';box.innerHTML=html;box.dataset.html=html;if(key)box.querySelector(key)?.focus({preventScroll:true});}}
 
 if(typeof boosterRatesHTML==='function'){const baseRates=boosterRatesHTML;boosterRatesHTML=function(...a){const html=baseRates.apply(this,a);return typeof view!=='undefined'&&view==='boosters'?html.replace(/<div class="boutique-rate-row" data-rarity="Exclusive"[\s\S]*?<\/div>/g,''):html;};}
 if(baseRefresh)refreshBoosterPurchase=function(...a){if(!onPage())return baseRefresh.apply(this,a);refreshCheckout();const odds=$('boosterOdds');if(odds)odds.innerHTML=boosterRatesHTML();const fav=$('boosterFavorites');if(fav)fav.innerHTML=boosterFavoriteHTML();};
 if(baseAvailability)updateBatchAvailability=function(...a){if(!onPage())return baseAvailability.apply(this,a);refreshCheckout();};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-bv4-pay]');if(!b||b.disabled||!onPage())return;bv4Pay=b.dataset.bv4Pay;refreshCheckout();(document.querySelector(`#boosterPurchase [data-bv4-pay="${bv4Pay}"]`)||$('bv4Open'))?.focus({preventScroll:true});});
 document.addEventListener('toggle',e=>{const t=e.target;if(t?.classList?.contains('bv4-rates'))bv4RatesOpen=t.open;else if(t?.classList?.contains('bv4-favs'))bv4FavOpen=t.open;},true);
 
 if(typeof updateFreeBoosterDisplay==='function'){const baseUpdate=updateFreeBoosterDisplay;
  updateFreeBoosterDisplay=function(...a){const out=baseUpdate.apply(this,a);try{if(onPage()){const p=document.getElementById('bv4Free');if(p){const html=freeText(calculateFreeBoosters(state.freeBoosters,state.freeBoosterAt));if(p.dataset.html!==html){p.innerHTML=html;p.dataset.html=html;}}{const n=calculateFreeBoosters(state.freeBoosters,state.freeBoosterAt).count;if(n!==bv4GiftN){bv4GiftN=n;refreshCheckout();}}}}catch{}return out;};}
 
 let io=null;
 function watchOffscreen(){if(typeof IntersectionObserver!=='function')return;io?.disconnect();io=new IntersectionObserver(list=>{for(const e of list)e.target.classList.toggle('bv4-off',!e.isIntersecting);},{rootMargin:'80px 0px'});document.querySelectorAll('#viewRoot .bv4-stage').forEach(n=>io.observe(n));}
 if(typeof view!=='undefined'&&view==='boosters'){try{renderBoosters();}catch{}}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"booster-v4.js");}
globalThis.__yuroSkip=0;
