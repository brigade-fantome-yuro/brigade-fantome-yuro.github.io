'use strict';
globalThis.__yuroBundleError||=function(e,f){try{if(typeof reportError==='function')reportError(e);else console.error('['+f+']',e);}catch(_){}};
/* collection-universe-picker.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof renderCollection!=='function')return;
 const RANK=['Commun','Rare','Épique','Légendaire','Mythique','Secret','Exclusive','Transcendant'];
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
 const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
 const art=u=>{try{return typeof cardThumb==='function'?cardThumb(u):u;}catch{return u;}};
 let memoKey='',memo=[];
 
 function universes(){let owned=0;for(const c of cards)if(state.qty[c.id]>0)owned++;const key=owned+'|'+cards.length;if(key===memoKey)return memo;
  const by=new Map();for(const c of cards){const n=c.series;if(!n)continue;let u=by.get(n);if(!u){u={name:n,total:0,owned:0,best:null};by.set(n,u);}u.total++;const q=state.qty[c.id]>0;if(q)u.owned++;
   const better=!u.best||(q&&!u.bestOwned)||(q===u.bestOwned&&RANK.indexOf(c.rarity)>RANK.indexOf(u.best.rarity));if(better&&c.image){u.best=c;u.bestOwned=q;}}
  memo=[...by.values()].sort((a,b)=>a.name.localeCompare(b.name,'fr'));memoKey=key;return memo;}
 function rowHTML(u,current){const p=u.total?Math.round(u.owned/u.total*100):0;
  return `<button type="button" class="cxu-row ${u.name===current?'is-on':''} ${p===100?'is-full':''}" data-cxu="${esc(u.name)}" role="option" aria-selected="${u.name===current}">
   <span class="cxu-thumb">${u.best?`<img src="${esc(art(u.best.image))}" alt="" loading="lazy" decoding="async">`:''}</span>
   <span class="cxu-txt"><b>${esc(u.name)}</b><small>${u.owned} / ${u.total} cartes</small><i style="--p:${p}%"></i></span>${p===100?'<em>✓</em>':''}</button>`;}
 function open(btn,sel){close();const list=universes(),cur=sel.value;const all=list.reduce((n,u)=>n+u.owned,0),tot=list.reduce((n,u)=>n+u.total,0);
  const pop=document.createElement('div');pop.className='cxu-pop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Choisir un univers');
  pop.innerHTML=`<div class="cxu-head"><label class="cxu-search"><span aria-hidden="true">⌕</span><input type="search" placeholder="Chercher un univers…" aria-label="Chercher un univers"></label><small>${list.length} univers</small></div>
   <div class="cxu-list" role="listbox"><button type="button" class="cxu-row cxu-all ${cur?'':'is-on'}" data-cxu="" role="option" aria-selected="${!cur}"><span class="cxu-thumb cxu-all-ico" aria-hidden="true">全</span><span class="cxu-txt"><b>Tous les univers</b><small>${all} / ${tot} cartes</small></span></button>${list.map(u=>rowHTML(u,cur)).join('')}</div>`;
  btn.after(pop);btn.setAttribute('aria-expanded','true');
  const input=pop.querySelector('input'),rows=[...pop.querySelectorAll('.cxu-row:not(.cxu-all)')];
  input.addEventListener('input',()=>{const q=norm(input.value);for(const r of rows)r.hidden=!!q&&!norm(r.dataset.cxu).includes(q);});
  pop.addEventListener('click',e=>{const r=e.target.closest('[data-cxu]');if(!r)return;close();if(sel.value!==r.dataset.cxu){sel.value=r.dataset.cxu;sel.dispatchEvent(new Event('change',{bubbles:true}));}});
  setTimeout(()=>input.focus({preventScroll:true}),0);
  pop.querySelector('.cxu-row.is-on:not(.cxu-all)')?.scrollIntoView({block:'center'});}
  function close(){document.querySelectorAll('.cxu-pop').forEach(p=>{if(!p.closest('[data-react-island]'))p.remove();});document.querySelectorAll('.cxu-btn[aria-expanded="true"]').forEach(b=>{if(!b.closest('[data-react-island]'))b.setAttribute('aria-expanded','false');});}
 function mount(){const sel=document.getElementById('seriesSelect');if(!sel||sel.dataset.cxu)return;sel.dataset.cxu='1';
  const label=sel.value||'Tous les univers';
  sel.insertAdjacentHTML('afterend',`<button type="button" class="cxu-btn" aria-haspopup="dialog" aria-expanded="false"><small>UNIVERS</small><b>${esc(label)}</b><i aria-hidden="true"></i></button>`);
  const btn=sel.nextElementSibling;btn.addEventListener('click',()=>{if(document.querySelector('.cxu-pop'))close();else open(btn,sel);});}
 document.addEventListener('click',e=>{if(!e.target.closest?.('.cxu-pop,.cxu-btn'))close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.cxu-pop')){close();document.querySelector('.cxu-btn')?.focus();}});
 const base=renderCollection;renderCollection=function(){const r=base.apply(this,arguments);try{mount();}catch(e){console.warn('[univers]',e);}return r;};
 globalThis.yuroUniversePicker={open:()=>{const s=document.getElementById('seriesSelect'),b=document.querySelector('.cxu-btn');if(s&&b)open(b,s);},close,universes};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"collection-universe-picker.js");}
/* collection-tri.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof renderCollection!=='function'||typeof filteredCards!=='function')return;
 const KEY='yuro-cx-tri';
 const st={role:'all',type:'all'};
 try{const s=JSON.parse(sessionStorage.getItem(KEY)||'null');if(s){if(typeof s.role==='string')st.role=s.role;if(typeof s.type==='string')st.type=s.type;}}catch{}
 const keep=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(st));}catch{}};
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
 const roleOf=c=>{try{return typeof squadRole==='function'?squadRole(c)||'':'';}catch{return '';}};
 const typesOf=c=>{try{return typeof cardTypes==='function'?cardTypes(c)||[]:[];}catch{return [];}};
 const ROLES=()=>typeof SQUAD_ROLE_ORDER!=='undefined'?SQUAD_ROLE_ORDER:['tank','stunner','healer','degats','polyvalence'];
 const TYPES=()=>typeof CARD_TYPES!=='undefined'?Object.keys(CARD_TYPES):[];
 const roleMeta=k=>{try{return typeof squadRoleMeta==='function'?squadRoleMeta(k):null;}catch{return null;}};
 const roleIcon=k=>typeof SQUAD_ASSIST_ICONS!=='undefined'&&SQUAD_ASSIST_ICONS[k]?SQUAD_ASSIST_ICONS[k]:'assets/assist/'+k+'.webp';
 const SORTS=[['spd','Tri : vitesse'],['crit','Tri : crit %'],['role','Tri : rôle'],['type','Tri : type']];
 const isMine=s=>SORTS.some(([k])=>k===s);
 
 let memoKey='',memo=new Map();
 function stats(c){const k=(state.qty?Object.keys(state.qty).length:0)+'|'+JSON.stringify(state.levels||{}).length+'|'+JSON.stringify(state.story?.eco?.mods||{}).length;if(k!==memoKey){memoKey=k;memo=new Map();}
  let u=memo.get(c.id);if(!u){let x={};try{x=storyUnit(c)||{};}catch{}u={spd:Number(x.spd)||0,crit:Number(x.crit)||0,attack:Number(x.attack)||0};memo.set(c.id,u);}return u;}

 const base=filteredCards;
 filteredCards=function(){let list=base.apply(this,arguments);
  try{
   if(st.role!=='all')list=list.filter(c=>st.role==='none'?!roleOf(c):roleOf(c)===st.role);
   if(st.type!=='all')list=list.filter(c=>typesOf(c).includes(st.type));
   if(typeof sort!=='undefined'&&isMine(sort)){
    const name=(a,b)=>a.name.localeCompare(b.name,'fr');
    if(sort==='spd'||sort==='crit')list=list.slice().sort((a,b)=>stats(b)[sort]-stats(a)[sort]||stats(b).attack-stats(a).attack||name(a,b));
    else if(sort==='role'){const R=ROLES(),ix=c=>{const i=R.indexOf(roleOf(c));return i<0?99:i;};list=list.slice().sort((a,b)=>ix(a)-ix(b)||stats(b).attack-stats(a).attack||name(a,b));}
    else if(sort==='type'){const T=TYPES(),ix=c=>{const t=typesOf(c);const i=t.length?T.indexOf(t[0]):-1;return i<0?99:i;};list=list.slice().sort((a,b)=>ix(a)-ix(b)||stats(b).attack-stats(a).attack||name(a,b));}
   }
  }catch(e){console.warn('[tri collection]',e);}
  return list;};

 function chip(group,k,label,icon,color,on){
  return `<button type="button" class="cxt-chip ${on?'is-on':''}" data-cxt-${group}="${k}" aria-pressed="${on}" style="--cc:${color||'#e8234a'}">${icon?`<img src="${esc(icon)}" alt="" draggable="false">`:''}<span>${esc(label)}</span></button>`;}
 function rowHTML(){
  const roles=ROLES().map(k=>{const m=roleMeta(k);return chip('role',k,m?.label||k,roleIcon(k),m?.color,st.role===k);}).join('');
  const types=TYPES().map(k=>chip('type',k,CARD_TYPES[k].label,'assets/types/'+k+'.webp',CARD_TYPES[k].color,st.type===k)).join('');
  return `<div class="cxt-row" data-cxt-row><div class="cxt-group" role="group" aria-label="Filtrer par rôle"><small class="cxt-label">Rôle</small>${chip('role','all','Tous les rôles','', '#f1ece0',st.role==='all')}${roles}</div>${types?`<div class="cxt-group" role="group" aria-label="Filtrer par type"><small class="cxt-label">Type</small>${chip('type','all','Tous les types','','#f1ece0',st.type==='all')}${types}</div>`:''}</div>`;}

 function translate(root){try{if(typeof yuroI18n!=='undefined'&&typeof yuroI18n.apply==='function')yuroI18n.apply(root);}catch{}}
 function mount(){
  const sel=document.getElementById('sortSelect');
  if(sel&&!sel.dataset.cxt){sel.dataset.cxt='1';
   const anchor=sel.querySelector('option[value="attack"]');
   for(const [k,l] of SORTS){if(sel.querySelector(`option[value="${k}"]`))continue;const o=document.createElement('option');o.value=k;o.textContent=l;sel.appendChild(o);}
   if(typeof sort!=='undefined'&&isMine(sort))sel.value=sort;void anchor;}
  const tools=document.querySelector('.collection-layout .cxb-tools');
  if(tools&&!tools.querySelector('[data-cxt-row]')){tools.insertAdjacentHTML('beforeend',rowHTML());translate(tools.lastElementChild);}
  markCards();}
 function refresh(){const row=document.querySelector('[data-cxt-row]'); if(row&&!row.closest('[data-react-island]')){row.outerHTML=rowHTML();translate(document.querySelector('[data-cxt-row]'));}
  if(typeof cardPageLimit!=='undefined')cardPageLimit=24;
  if(typeof renderCardResults==='function')renderCardResults();else renderCollection();
  const tools=document.querySelector('.collection-layout .cxb-tools');if(tools)tools.dispatchEvent(new Event('change',{bubbles:false}));}

 
 function markCards(){const s=typeof sort!=='undefined'?sort:'';const on=s==='spd'||s==='crit';
  const grid=document.querySelector('.collection-layout');if(!grid)return;grid.dataset.cxtSort=on?s:'';
  for(const hp of grid.querySelectorAll('.cf3-hp:not([data-react-island] *)')){const card=hp.closest('[data-card-id],[data-id],[data-card]');
   if(!on){if(hp.dataset.cxtHp){hp.innerHTML=hp.dataset.cxtHp;delete hp.dataset.cxtHp;hp.classList.remove('cxt-stat','is-spd','is-crit');}continue;}
   const id=Number(card?.dataset.cardId||card?.dataset.id||card?.dataset.card);const c=Number.isFinite(id)&&typeof cardById==='function'?cardById(id):null;if(!c)continue;
   const v=stats(c)[s];if(!hp.dataset.cxtHp)hp.dataset.cxtHp=hp.innerHTML;
   hp.classList.add('cxt-stat');hp.classList.toggle('is-spd',s==='spd');hp.classList.toggle('is-crit',s==='crit');
   hp.innerHTML=v?`<i class="cxt-sic" style="--ic:url(assets/ui/fiche/${s}.webp)" aria-hidden="true"></i><b>${v}${s==='crit'?'%':''}</b>`:'<b>—</b>';}}

 document.addEventListener('click',e=>{
  const r=e.target.closest?.('[data-cxt-role]'),t=e.target.closest?.('[data-cxt-type]');
  if(r){st.role=r.dataset.cxtRole;keep();refresh();return;}
  if(t){st.type=t.dataset.cxtType;keep();refresh();return;}
  if(e.target.closest?.('.collection-layout [data-action="reset-filters"]')){st.role='all';st.type='all';keep();}
 },true);
 document.addEventListener('change',e=>{if(e.target?.id==='sortSelect')setTimeout(markCards,0);});

 const baseRender=renderCollection;renderCollection=function(){const r=baseRender.apply(this,arguments);try{mount();}catch(e){console.warn('[tri collection]',e);}return r;};
 if(typeof renderCardResults==='function'){const b=renderCardResults;renderCardResults=function(){const r=b.apply(this,arguments);try{markCards();}catch{}return r;};}
 const root=document.getElementById('viewRoot');
 if(root)new MutationObserver(()=>{if(document.querySelector('.collection-layout .cxb-tools:not(:has([data-cxt-row]))'))mount();else if(document.querySelector('.collection-layout[data-cxt-sort="spd"],.collection-layout[data-cxt-sort="crit"]')&&document.querySelector('.collection-layout .cf3-hp:not([data-cxt-hp])'))markCards();}).observe(root,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"collection-tri.js");}
/* card-videos.js */
globalThis.__yuroSkip=0;
const yuroCardVideos={
 "key:manual-524a9e0b-da0a-4b31-82ec-39f5a6f367cf":"/card-art/fb6724d4cad7b1dd.mp4",
 "key:manual-634d8f9b-ed0f-46a0-80b0-1f857dc100bb":"/card-art/f32da0119b6d7451.mp4",
 "key:manual-9b4cabaf-0789-4704-9f4a-5a77efd3ef04":"/card-art/980ab17b1ba68deb.mp4",
};
if(!globalThis.__yuroSkip)try{(function(){
 const identity=c=>c.catalogKey?'key:'+c.catalogKey:Number.isInteger(c.anilistCharacterId)?'anilist:'+c.anilistCharacterId+'|'+c.series:'name:'+String(c.name||'').toLowerCase()+'|'+c.series;
 const origin=()=>typeof location!=='undefined'&&/^https?:$/.test(location.protocol)?location.origin:'';
 function videoFor(c){if(!c)return '';if(c.videoUrl)return c.videoUrl;const f=yuroCardVideos[identity(c)];return f?origin()+f:'';}
 globalThis.yuroCardVideoFor=videoFor;
 
 const withVideo=c=>{const v=videoFor(c);return v&&v!==c?.videoUrl?{...c,videoUrl:v}:c;};
 
 const own=c=>{const v=videoFor(c);return v&&!c?.videoUrl&&yuroCardVideos[identity(c)]?{...c,videoUrl:v.replace(/^http:/,'https:')}:null;};
 const ownURL=c=>videoFor(c);
 if(typeof cardDetailVideoHTML==='function'){const base=cardDetailVideoHTML;cardDetailVideoHTML=c=>{const o=own(c);if(!o)return base(withVideo(c));return base(o).replace(/src="https:\/\/[^"]*"/,()=>'src="'+ownURL(c).replace(/"/g,'%22')+'"');};}
 if(typeof cardVideoControlsHTML==='function'){const base=cardVideoControlsHTML;cardVideoControlsHTML=c=>{const o=own(c),h=base(o||withVideo(c));return o?h.replace(/<button[^>]*data-card-video-sound[^>]*>[\s\S]*?<\/button>/,''):h;};}
 if(typeof document==='undefined'||typeof document.addEventListener!=='function')return;
 const calm=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 let current=null;
 function stop(){if(!current)return;const {video,tile}=current;current=null;tile.classList.remove('has-live-art');video.pause();video.removeAttribute('src');video.load();video.remove();}
 function start(tile){const id=Number(tile.dataset.card);const c=typeof cardById==='function'?cardById(id):null;const src=videoFor(c);if(!src)return;
  const art=tile.querySelector('img[data-card-art]');const box=art?.parentElement;if(!box)return;
  stop();const video=document.createElement('video');video.className='card-live-art';video.muted=true;video.loop=true;video.playsInline=true;video.setAttribute('playsinline','');video.setAttribute('aria-hidden','true');video.preload='auto';video.disablePictureInPicture=true;
  video.addEventListener('playing',()=>{if(current?.video===video)tile.classList.add('has-live-art');},{once:true});
  const st=getComputedStyle(art);video.style.objectPosition=st.objectPosition;video.style.objectFit=st.objectFit==='fill'?'cover':st.objectFit;
  
  Object.assign(video.style,{inset:'auto',left:art.offsetLeft+'px',top:art.offsetTop+'px',width:art.offsetWidth+'px',height:art.offsetHeight+'px',transform:st.transform==='none'?'':st.transform,filter:st.filter==='none'?'':st.filter});
  video.style.transformOrigin=st.transformOrigin;
  video.src=src;box.append(video);current={video,tile};video.play().catch(()=>{});
  
  const sync=()=>{if(current?.video!==video)return;const t=getComputedStyle(art).transform;video.style.transform=t==='none'?'':t;requestAnimationFrame(sync);};requestAnimationFrame(sync);}
 document.addEventListener('pointerover',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;const tile=e.target.closest?.('[data-card]');if(!tile||tile===current?.tile)return;if(calm())return;start(tile);},{passive:true});
 document.addEventListener('pointerout',e=>{if(!current)return;const to=e.relatedTarget;if(to&&current.tile.contains(to))return;if(e.target.closest?.('[data-card]')===current.tile)stop();},{passive:true});
 
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 setInterval(()=>{if(current&&!current.tile.isConnected)stop();},1000);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"card-videos.js");}
/* collection-universes.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof renderCollection!=='function')return;
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
 const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
 const art=u=>{try{return typeof cardThumb==='function'?cardThumb(u):u;}catch{return u;}};
 const fr=n=>Number(n||0).toLocaleString('fr-FR');
 let filter='all',search='';
 function list(){const stats=globalThis.yuroUniversePicker?.universes?.()||[];const by=new Map(stats.map(u=>[u.name,u]));
  return (typeof series!=='undefined'?series:[]).map(s=>{const u=by.get(s.name)||{total:0,owned:0,best:null};return {name:s.name,kind:s.kind,media:+(/^anilist-(\d+)$/.exec(s.id||'')?.[1]||0)||u.best?.anilistMediaId||0,image:s.image||u.best?.image||'',total:u.total,owned:u.owned};})
   .filter(u=>u.total>0).sort((a,b)=>b.total-a.total||a.name.localeCompare(b.name,'fr'));}
 
 function size(i){if(i<2)return 'is-xl';if(i<8)return i%3===0?'is-tall':'is-wide';return i%7===0?'is-wide':i%11===0?'is-tall':'';}
 
 
 let covers=null,coversAsked=false;
 function loadCovers(){if(coversAsked)return;coversAsked=true;fetch('/series-covers.json').then(r=>r.ok?r.json():null).then(j=>{if(!j)return;covers=j;const root=document.querySelector('#viewRoot .cun');if(root&&view==='universes')draw(root);}).catch(()=>{});}
 function cover(u){const url=covers&&u.media&&covers[u.media];return typeof url==='string'&&/^https:\/\/s\d+\.anilist\.co\/.+\/cover\/large\//.test(url)?url:'';}
 function imgHTML(u,i){const big=cover(u),sz=size(i);
  if(big){const mid=big.replace('/cover/large/','/cover/medium/');const sizes=sz==='is-xl'?'(max-width:760px) 100vw, 420px':sz?'(max-width:760px) 50vw, 340px':'(max-width:760px) 50vw, 200px';
   return `<img src="${esc(mid)}" srcset="${esc(mid)} 230w, ${esc(big)} 460w" sizes="${sizes}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;}
  return u.image?`<img src="${esc(sz?u.image:art(u.image))}" alt="" loading="lazy" decoding="async">`:'<span class="cun-noimg" aria-hidden="true">界</span>';}
 function tile(u,i){const p=u.total?Math.round(u.owned/u.total*100):0;const kind=u.kind==='Univers jeu vidéo'?'JEU VIDÉO':u.kind==='Anime'||!u.kind?'ANIME':'SPÉCIAL';
  return `<button type="button" class="cun-tile ${size(i)} ${p===100?'is-full':''} ${u.owned?'':'is-new'}" data-album="${esc(u.name)}" data-cun="${esc(norm(u.name))}" data-p="${p}" aria-label="${esc(u.name)}, ${u.owned} / ${u.total} cartes">
   ${imgHTML(u,i)}
   <span class="cun-shade" aria-hidden="true"></span><span class="cun-kind">${kind}</span>${p===100?'<span class="cun-done" aria-hidden="true">✓</span>':''}
   <span class="cun-txt"><b>${esc(u.name)}</b><small>${u.owned} / ${u.total} cartes<em>${p}%</em></small><i style="--p:${p}%"></i></span></button>`;}
 
 const PER=18;let page=0,all=[];
 function shown(){const q=norm(search);return all.filter(u=>{const p=u.total?Math.round(u.owned/u.total*100):0;return (!q||norm(u.name).includes(q))&&(filter==='all'||(filter==='started'&&p>0)||(filter==='complete'&&p===100));});}
 function pagerHTML(cur,pages){if(pages<2)return '';const nums=[];for(let i=0;i<pages;i++)if(i===0||i===pages-1||Math.abs(i-cur)<=1)nums.push(i);else if(nums[nums.length-1]!=='…')nums.push('…');
  return `<nav class="cun-pager" aria-label="Pages des univers"><button type="button" data-cun-page="${cur-1}" ${cur?'':'disabled'} aria-label="Page précédente">‹</button>${nums.map(n=>n==='…'?'<span aria-hidden="true">…</span>':`<button type="button" data-cun-page="${n}" class="${n===cur?'active':''}" ${n===cur?'aria-current="page"':''}>${n+1}</button>`).join('')}<button type="button" data-cun-page="${cur+1}" ${cur<pages-1?'':'disabled'} aria-label="Page suivante">›</button></nav>`;}
 function draw(root){const list=shown(),pages=Math.max(1,Math.ceil(list.length/PER));page=Math.min(Math.max(0,page),pages-1);
  root.querySelector('.cun-grid').innerHTML=list.slice(page*PER,page*PER+PER).map(tile).join('');
  root.querySelector('.cun-pages').innerHTML=pagerHTML(page,pages);
  root.querySelector('.cun-count').textContent=pages>1?`${fr(list.length)} univers · page ${page+1} / ${pages}`:`${fr(list.length)} univers`;root.querySelector('.cun-empty').hidden=list.length>0;}
 function render(){loadCovers();all=list();const started=all.filter(u=>u.owned).length,done=all.filter(u=>u.total&&u.owned===u.total).length;
  const seg=[['all','Tous',all.length],['started','Commencés',started],['complete','Complets',done]];
  $('viewRoot').innerHTML=`<section class="cun" aria-label="Univers">
   <div class="cun-bar"><label class="search-wrap cun-search"><span aria-hidden="true">⌕</span><input class="search" type="search" placeholder="Chercher un univers…" aria-label="Chercher un univers" value="${esc(search)}"></label>
    <div class="cun-seg" role="group" aria-label="Filtrer les univers">${seg.map(([v,l,n])=>`<button type="button" data-cun-filter="${v}" class="${filter===v?'active':''}" aria-pressed="${filter===v}">${l}<small>${fr(n)}</small></button>`).join('')}</div>
    <span class="cun-count" aria-live="polite"></span></div>
   <div class="cun-grid"></div><div class="cun-pages"></div>
   <div class="cun-empty" hidden><b>Aucun univers trouvé.</b><button type="button" class="btn ghost" data-cun-reset>Afficher tous les univers</button></div></section>`;
  const root=$('viewRoot').querySelector('.cun');draw(root);
  root.querySelector('input').addEventListener('input',e=>{search=e.target.value;page=0;draw(root);});
  root.addEventListener('click',e=>{const f=e.target.closest('[data-cun-filter]');if(f){filter=f.dataset.cunFilter;page=0;root.querySelectorAll('[data-cun-filter]').forEach(b=>{const on=b===f;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});draw(root);return;}
   const pg=e.target.closest('[data-cun-page]');if(pg){page=+pg.dataset.cunPage;draw(root);root.scrollIntoView({block:'start'});return;}
   if(e.target.closest('[data-cun-reset]')){filter='all';search='';page=0;render();}});}
 
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-cx-index]');if(!b||typeof switchView!=='function')return;e.preventDefault();e.stopImmediatePropagation();switchView('universes');},true);
 const base=renderCollection;renderCollection=function(){if(typeof view!=='undefined'&&view==='universes'){try{return render();}catch(e){console.warn('[univers]',e);}}return base.apply(this,arguments);};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"collection-universes.js");}
/* catalog-enrichment.js */
globalThis.__yuroSkip=0;
async function enrichCatalogAdditions(){for(const card of cards.filter(c=>c.catalogKey==='kokushibo-demon-slayer'&&!Number.isInteger(c.anilistCharacterId))){try{const result=await aniRequest('query($search:String!){Page(page:1,perPage:5){characters(search:$search){id name{full} favourites media(type:ANIME,perPage:8){nodes{id title{english romaji}}}}}}',{search:'Kokushibou'});const found=result.Page?.characters?.find(c=>catalogAdditionMatches(card,c.name?.full));if(!found)continue;const media=found.media?.nodes?.find(m=>/kimetsu|demon slayer/i.test((m.title?.english||'')+' '+(m.title?.romaji||'')));if(!media)continue;const saved=state.customCards[card.id-65];for(const target of [card,saved])Object.assign(target,{anilistCharacterId:found.id,anilistMediaId:media.id,popularity:found.favourites||0});save();}catch{ }}}
if(!globalThis.__yuroSkip)try{setTimeout(enrichCatalogAdditions,2600);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"catalog-enrichment.js");}
async function enrichMissingAnimeCovers(){
 const pending=new Map();for(const card of cards)if(Number.isInteger(card.anilistMediaId)&&(!card.seriesImage||card.seriesImage===card.image))pending.set(card.anilistMediaId,card.series);
 for(const [id,title] of pending){try{const data=await aniRequest('query($id:Int!){Media(id:$id,type:ANIME){id coverImage{medium large}}}',{id}),image=anilistImage(data.Media?.coverImage?.large||data.Media?.coverImage?.medium);if(data.Media?.id!==id||!image)continue;for(const card of cards.filter(c=>c.series===title&&c.anilistMediaId===id)){card.seriesImage=image;const saved=state.customCards[card.id-65];if(saved)saved.seriesImage=image;}const album=series.find(s=>s.name===title);if(album)album.image=image;save();const opened=cardById(detailId);if(opened?.series===title)paintCharacterProfile(opened);}catch{ }}
}
if(!globalThis.__yuroSkip)try{setTimeout(enrichMissingAnimeCovers,2800);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"catalog-enrichment.js");}
/* popularity.js */
globalThis.__yuroSkip=0;
async function refreshPopularities(){const pending=cards.filter(c=>!Number.isFinite(c.popularity)&&Number.isInteger(c.anilistCharacterId));if(!pending.length){applyPopularityRarities();return;}try{const ids=[...new Set(pending.map(c=>c.anilistCharacterId))];for(let i=0;i<ids.length;i+=50){const data=await aniRequest('query ($ids:[Int]){Page(page:1,perPage:50){characters(id_in:$ids){id favourites}}}',{ids:ids.slice(i,i+50)});for(const node of data.Page?.characters||[])for(const c of cards)if(c.anilistCharacterId===node.id)c.popularity=node.favourites||0;}applyPopularityRarities();updateStats();if(view!=='admin')renderView();}catch{if(view==='boosters')notify('Popularités AniList indisponibles. Les raretés seront actualisées à la prochaine visite.');}}
if(!globalThis.__yuroSkip)try{applyPopularityRarities();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"popularity.js");}
if(!globalThis.__yuroSkip)try{updateStats();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"popularity.js");}
if(!globalThis.__yuroSkip)try{if(view!=='admin')renderView();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"popularity.js");}
if(!globalThis.__yuroSkip)try{setTimeout(refreshPopularities,1200);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"popularity.js");}
/* community.js */
globalThis.__yuroSkip=0;
var livePulls=[],feedState='loading',feedBusy=false;
function boosterCommunityHTML(){if(livePulls===undefined)return '';return `<section class="booster-how"><article><b>01</b><h3>Ouvre tes boosters</h3><p>Un booster gratuit toutes les 10 minutes, ou une ouverture pour 100 ki. Cinq cartes surprises parmi tous tes animés.</p></article><article><b>02</b><h3>Complète tes séries</h3><p>Chaque personnage rejoint son index des univers. Revends tes doublons contre des ki pour préparer ta prochaine ouverture.</p></article><article><b>03</b><h3>Découvre tes héros</h3><p>Ouvre la fiche d’une carte puis son lien AniList pour explorer la biographie et les apparitions de ton personnage.</p></article></section><section class="big-pulls"><div class="pull-heading"><div><span class="eyebrow"><i class="live-dot"></i> LÉGENDAIRES, MYTHIQUES ET SECRETS</span><h2>Gros tirages<span>.</span></h2><p id="feedStatus" role="status">${feedStatusText()}</p></div><div class="pull-arrows"><button class="round-button" data-feed-scroll="-1" aria-label="Tirages précédents">←</button><button class="round-button" data-feed-scroll="1" aria-label="Tirages suivants">→</button></div></div><p class="pull-profile-note">Joueurs anonymes · tirages vérifiés par le serveur.</p><div class="pull-track" id="pullTrack">${pullCardsHTML()}</div></section>`;}
function feedStatusText(){return feedState==='error'?'Connexion interrompue · nouvelle tentative automatique':feedState==='loading'?'Connexion au fil partagé…':livePulls.length?'En direct · les plus beaux tirages des joueurs':'Le prochain gros tirage pourrait être le tien.';}
function pullAge(timestamp){const minutes=Math.max(0,Math.floor((Date.now()-timestamp)/60000));return minutes<1?'À l’instant':minutes<60?`Il y a ${minutes} min`:minutes<1440?`Il y a ${Math.floor(minutes/60)} h`:`Il y a ${Math.floor(minutes/1440)} j`;}
function pullCardsHTML(){return livePulls.length?livePulls.slice(0,10).map(p=>`<article class="pull-item" style="--r:${rarityColors[p.rarity]||'#ddd'}"><div class="pull-card"><img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" loading="lazy"><span class="pull-tier">${escapeHTML(p.rarity)}</span><div><small>${escapeHTML(p.anime)}</small><strong>${escapeHTML(p.name)}</strong></div></div><div class="pull-player"><span>${escapeHTML(p.player_name.slice(0,1).toUpperCase())}</span><div><b>${escapeHTML(p.player_name)}</b><small>${pullAge(p.created_at)}</small></div></div></article>`).join(''):`<div class="pull-empty">✦<strong>${feedState==='loading'?'Chargement des tirages…':'Les grandes découvertes arrivent ici.'}</strong><p>Les cartes SSR, UR et LR obtenues en booster apparaissent pour tous les joueurs. Aucune ouverture simulée.</p></div>`;}
function updatePullFeed(){const track=$('pullTrack');if(track){const left=track.scrollLeft;const html=pullCardsHTML();if(track.yuroFeedHTML!==html){track.yuroFeedHTML=html; if(typeof yuroPatchKeepingImages==='function'?yuroPatchKeepingImages(track,html):(track.innerHTML=html,true))track.scrollLeft=left;}}if($('feedStatus'))$('feedStatus').textContent=feedStatusText();}
async function refreshPullFeed(){if(feedBusy)return;feedBusy=true;try{const response=await fetch('/api/draws',{cache:'no-store'});if(!response.ok)throw Error();const data=await response.json();const pullRank=r=>['Légendaire','Mythique','Secret','Transcendant'].indexOf(r);livePulls=Array.isArray(data.draws)?data.draws.filter(p=>p&&typeof p.player_name==='string'&&typeof p.name==='string'&&typeof p.image==='string').sort((a,b)=>pullRank(b.rarity)-pullRank(a.rarity)||(b.created_at||0)-(a.created_at||0)).slice(0,10):[];feedState='live';}catch{feedState='error';}finally{feedBusy=false;updatePullFeed();}}
function recordBigPulls(){
 if(typeof cloudIsLive==='function'&&cloudIsLive()&&Date.now()-(globalThis.yuroFeedAt||0)>20000){globalThis.yuroFeedAt=Date.now();setTimeout(()=>void refreshPullFeed(),1500);}}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const b=event.target.closest('[data-feed-scroll]');if(b)$('pullTrack')?.scrollBy({left:Number(b.dataset.feedScroll)*440,behavior:reducedMotion()?'auto':'smooth'});});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"community.js");}
if(!globalThis.__yuroSkip)try{setInterval(()=>{if(document.hidden||(typeof yuroPlayerIdle==='function'&&yuroPlayerIdle()))return;if(view==='boosters')refreshPullFeed();},90000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"community.js");}
if(!globalThis.__yuroSkip)try{window.addEventListener('online',()=>{refreshPullFeed();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"community.js");}
if(!globalThis.__yuroSkip)try{if(view==='boosters')renderBoosters();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"community.js");}
if(!globalThis.__yuroSkip)try{refreshPullFeed();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"community.js");}
/* secret-reveal.js */
globalThis.__yuroSkip=0;
let secretRevealTimer=null;
function clearSecretRevealEffects(){if(typeof clearReferenceRarityReveal==='function')clearReferenceRarityReveal();if(typeof clearRarityEmblemIntro==='function')clearRarityEmblemIntro();document.querySelectorAll('.cosmic-reveal-scene').forEach(n=>n._cosmicFinish?n._cosmicFinish():n.remove());document.querySelectorAll('.transcendent-reveal').forEach(n=>n.remove());document.querySelectorAll('.transcendent-awakening').forEach(n=>n.classList.remove('transcendent-awakening'));document.querySelectorAll('.rarity-burst-card').forEach(node=>{node._rarityBurstAnimation?.cancel();node.classList.remove('rarity-burst-card');});clearTimeout(secretRevealTimer);secretRevealTimer=null;document.querySelectorAll('.reveal-card:not(.summary-energy)>.card-energy-border').forEach(node=>node.remove());document.querySelectorAll('.energy-charging,.energy-revealed').forEach(node=>{node._chargeAnimation?.cancel();node._floatAnimation?.cancel();node.classList.remove('energy-charging','energy-revealed');});document.querySelectorAll('.secret-reveal-scene').forEach(node=>node.remove());document.querySelectorAll('.reveal-side-copy').forEach(node=>node.remove());$('packDialog')?.classList?.remove('rare-reveal-active','rare-suspense-active','secret-suspense-active','energy-info-pending','energy-name-active');document.querySelectorAll('.rare-suspense-card,.secret-suspense-card').forEach(node=>node.classList.remove('rare-suspense-card','secret-suspense-card'));document.querySelectorAll('.secret-revealing').forEach(node=>node.classList.remove('secret-revealing','turn-in-progress'));}
function highRarityRevealDuration(card){if(typeof isCosmicGarou==='function'&&isCosmicGarou(card))return reducedMotion()?0:10400;if(card?.rarity==='Transcendant')return transcendentRevealDuration();if(reducedMotion())return 0;if(card?.rarity==='Secret')return 5700;if(card?.rarity==='Mythique')return 4100;return card?.rarity==='Légendaire'?1450:680;}
function playHighRarityRevealEffect(button,card){if(typeof isCosmicGarou==='function'&&isCosmicGarou(card)){playCosmicGarouReveal(button,card);return;}if(card?.rarity==='Transcendant'){playTranscendentReveal(button,card);return;}if(['Mythique','Secret'].includes(card?.rarity)&&!reducedMotion()){playReferenceRarityReveal(button,card);return;}
 if(['Légendaire','Mythique'].includes(card?.rarity)){playRarityColorBurst(button,card);return;}
 if(card?.rarity==='Secret'&&!reducedMotion()){playEnergyCardReveal(button,card);return;}
 if(!['Légendaire','Mythique','Secret'].includes(card?.rarity))return;clearSecretRevealEffects();if(card.rarity==='Secret'&&typeof playSecretRevealSound==='function')playSecretRevealSound();if(reducedMotion()){notify('✦ Carte '+(typeof rarityLabel==='function'?rarityLabel(card.rarity):card.rarity)+' : '+card.name);return;}
 const dialog=$('packDialog');if(!dialog?.open)return;button.classList.add('secret-revealing','turn-in-progress');const scene=document.createElement('div');scene.className='secret-reveal-scene high-rarity-reveal-scene';scene.setAttribute('aria-hidden','true');scene.setAttribute('data-rarity',card.rarity);
 const color=({'Légendaire':'#ffd46e',Mythique:'#c59bff',Secret:'#ff526b'})[card.rarity];scene.style?.setProperty('--celebration-color',color);button.style?.setProperty('--celebration-color',color);
 const glyphs=card.rarity==='Légendaire'?'伝説覚醒光運命':card.rarity==='Mythique'?'神話覚醒魂極光':'秘密禁断極限魂';
 scene.innerHTML=`<div class="secret-reveal-vignette"></div><div class="high-reveal-kanji">${Array.from({length:26},(_,i)=>`<span style="--rain-x:${2+i*3.8}%;--rain-drift:${i%2?-20:20}px;--rain-size:${28+i%4*10}px;--rain-duration:${7+i%6}s;--rain-delay:${-i*.67}s">${glyphs[i%glyphs.length]}${glyphs[(i+2)%glyphs.length]}</span>`).join('')}</div>`;
 const copy=document.createElement('aside');copy.className='secret-reveal-announcement reveal-side-copy';copy.setAttribute('data-rarity',card.rarity);copy.setAttribute('aria-hidden','true');copy.style?.setProperty('--celebration-color',color);copy.innerHTML=`<span>${card.rarity==='Secret'?'UNE DÉCOUVERTE EXCEPTIONNELLE':'LE DESTIN A CHOISI'}</span><strong>${escapeHTML(card.name)}</strong><small>${card.rarity.toUpperCase()}${card.series?' · '+escapeHTML(card.series):''}</small><em>Touche la carte pour continuer</em>`;
 dialog.classList?.add('rare-reveal-active');const host=dialog.classList?.contains('summary-active')?dialog.querySelector?.('.pack-result-heading'):$('packCards');(host||dialog).append(copy);if(typeof resetPointerTilt==='function')resetPointerTilt(button);
 dialog.append(scene);secretRevealTimer=null;
}
function playSecretRevealEffect(button,card){playHighRarityRevealEffect(button,{...card,rarity:'Secret'});}
function playRareSuspenseEffect(button,card){clearSecretRevealEffects();if(reducedMotion()){playRareCardRevealSound();return;}const dialog=$('packDialog');if(!dialog?.open)return;button.classList.add('rare-suspense-card');dialog.classList.add('rare-suspense-active');const scene=document.createElement('div');scene.className='secret-reveal-scene rare-suspense-scene';scene.setAttribute('aria-hidden','true');scene.innerHTML='<div class="rare-suspense-rays"></div><div class="rare-suspense-orbit"></div><div class="rare-suspense-label"><span>UNE ÉNERGIE SE RÉVEILLE</span><strong><i>???</i><b>RARE</b></strong><small>✦ UNE NOUVELLE DÉCOUVERTE ✦</small></div>';dialog.append(scene);try{const audio=gameAudio();if(audio)gameNoise(audio,.85,900,.055);}catch{}secretRevealTimer=setTimeout(()=>{secretRevealTimer=null;if(scene.isConnected&&dialog.open)playRareCardRevealSound();},1050);}
function playSecretSuspenseEffect(button,card,previous=null){if(!button)return;clearSecretRevealEffects();const dialog=$('packDialog');if(!dialog?.open)return;button.classList.add('secret-suspense-card','energy-charging');attachCardEnergy(button,card);animateCardCharge(button);dialog.classList.add('secret-suspense-active');const scene=document.createElement('div');scene.className='secret-reveal-scene secret-suspense-scene';scene.dataset.rarity=card.rarity;dialog.dataset.suspenseRarity=card.rarity;scene.style.setProperty('--reveal-energy',rarityColors[card.rarity]||card.color);scene.setAttribute('aria-hidden','true');scene.innerHTML='<div class="secret-suspense-aura"></div><div class="secret-suspense-ring ring-one"></div><div class="secret-suspense-ring ring-two"></div><div class="secret-suspense-dust">'+Array.from({length:18},(_,i)=>`<i style="--spark:${i}"></i>`).join('')+'</div><div class="secret-suspense-copy"><span>UNE PRÉSENCE EXCEPTIONNELLE</span><strong>Le secret s’éveille.</strong><small>CLIQUE SUR LA CARTE POUR LE RÉVÉLER</small></div>';dialog.append(scene);if(card.rarity==='Mythique'){scene.querySelector('strong').textContent='Une légende mythique s’éveille.';scene.querySelector('small').textContent='CLIQUE SUR LA CARTE POUR LA RÉVÉLER';} const heading=scene.querySelector('.secret-suspense-copy');heading.classList.add('reveal-side-copy');$('packCards').insertAdjacentElement('beforebegin',heading); $('packTitle').textContent='Une présence exceptionnelle…';$('revealHint').textContent='Clique à nouveau sur la carte pour révéler '+(card.rarity==='Mythique'?'la Mythique.':'la Secrète.');if($('packReviewHint'))$('packReviewHint').textContent='À toi de révéler le secret';if(previous){const previousColor=rarityColors[previous.rarity]||previous.color||'#a6a4b8';button.style.setProperty('--reveal-energy',previousColor);scene.style.setProperty('--reveal-energy',previousColor);dialog.style.setProperty('--pack-reveal-tint',previousColor);heading.querySelector('strong').textContent='Une énergie se réveille.';heading.querySelector('small').textContent='CLIQUE POUR LIBÉRER SON ÉNERGIE';}if(typeof playSecretRevealSound==='function')playSecretRevealSound();}
function attachCardEnergy(button,card){button.querySelector('.card-energy-border')?.remove();if(card?.rarity==='Secret')return;const color=rarityColors[card.rarity]||card.color||'#b892ff';button.style.setProperty('--reveal-energy',color);const rim=document.createElement('span');rim.className='card-energy-border';rim.setAttribute('aria-hidden','true');rim.innerHTML=`<svg viewBox="0 0 330 460" preserveAspectRatio="none"><g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path class="bolt bolt-a" d="M5 85 11 98 3 115 10 129 4 151 9 170 3 185 7 210 3 225 8 242"/><path class="bolt bolt-b" d="M324 205 329 221 321 237 329 250 323 268 330 285 321 305 327 320 322 340"/><path class="bolt bolt-c" d="M80 5 98 10 112 3 132 9 147 3 167 8 185 2 202 7 220 4"/><path class="bolt bolt-d" d="M115 455 132 450 150 459 170 452 187 458 202 452 222 458 241 452"/><path class="bolt branch" d="M8 129 -9 117 -5 103 -20 96 M324 268 343 258 337 245 351 235 M167 8 177 -7 190 -4 202 -19"/></g></svg><span class="energy-particles">${Array.from({length:12},(_,i)=>`<i style="--n:${i};--angle:${i*30}deg"></i>`).join('')}</span>`;button.append(rim);}
function playEnergyCardReveal(button,card){clearSecretRevealEffects();const dialog=$('packDialog');if(!dialog?.open)return;attachCardEnergy(button,card);button.classList.add('energy-revealed');dialog.style.setProperty('--pack-reveal-tint',rarityColors[card.rarity]||card.color);dialog.classList.add('energy-info-pending','rarity-tinted');const scene=document.createElement('div');scene.className='secret-reveal-scene energy-release-scene';scene.style.setProperty('--reveal-energy',rarityColors[card.rarity]||card.color);scene.setAttribute('aria-hidden','true');scene.innerHTML='<div class="energy-release-aura"></div><div class="energy-release-flash"></div>';const name=document.createElement('div');name.className='reveal-side-copy energy-name-announcement';name.setAttribute('role','status');name.style.setProperty('--reveal-energy',rarityColors[card.rarity]||card.color);name.innerHTML='<span>✦ '+escapeHTML(card.rarity.toUpperCase())+' ✦</span><strong>'+escapeHTML(card.name)+'</strong><i></i>';$('packCards').insertAdjacentElement('beforebegin',name);dialog.classList.add('energy-name-active');dialog.append(scene);if(typeof resetPointerTilt==='function')resetPointerTilt(button);if(typeof playSuppliedRevealSound==='function')playSuppliedRevealSound();}
function restorePackEnergy(){if(typeof packFlow==='undefined'||packFlow.phase!=='summary')return;document.querySelectorAll('#packCards [data-reveal]').forEach(button=>{const index=Number(button.dataset.reveal),card=cardById(currentPull[index]);if(!packFlow.revealed.has(index)||!['Mythique','Secret'].includes(card?.rarity))return;button.classList.add('summary-energy');attachCardEnergy(button,card);});}
function animateCardCharge(button){if(reducedMotion()||!button.animate)return;button._chargeAnimation=button.animate([{transform:'translateY(0) rotate(0deg) scale(1)'},{transform:'translate(-5px,-3px) rotate(-1.3deg) scale(1.02)',offset:.12},{transform:'translate(5px,-5px) rotate(1.3deg) scale(1.035)',offset:.24},{transform:'translate(-4px,-7px) rotate(-1deg) scale(1.045)',offset:.36},{transform:'translate(4px,-8px) rotate(1deg) scale(1.05)',offset:.48},{transform:'translate(-3px,-9px) rotate(-.6deg) scale(1.05)',offset:.6},{transform:'translate(2px,-10px) rotate(.4deg) scale(1.05)',offset:.73},{transform:'translateY(-10px) rotate(0deg) scale(1.05)'}],{duration:1100,easing:'ease-out',fill:'forwards'});button._chargeAnimation.finished.then(()=>{if(!button.classList.contains('energy-charging'))return;button._floatAnimation=button.animate([{transform:'translateY(-10px) rotate(-.35deg) scale(1.05)'},{transform:'translateY(-19px) rotate(.35deg) scale(1.065)'},{transform:'translateY(-10px) rotate(-.35deg) scale(1.05)'}],{duration:3200,iterations:Infinity,easing:'ease-in-out'});}).catch(()=>{});}
function playCardRarityUpgrade(button,card){if(!button)return;const dialog=$('packDialog'),color=rarityColors[card.rarity]||card.color;button.style.setProperty('--reveal-energy',color);button.classList.add('energy-rarity-upgrade');dialog.style.setProperty('--pack-reveal-tint',color);dialog.classList.add('rarity-tinted');dialog.dataset.suspenseRarity=card.rarity;document.querySelector('.secret-suspense-scene')?.style.setProperty('--reveal-energy',color);const heading=document.querySelector('.secret-suspense-copy');if(heading){heading.querySelector('strong').textContent=card.rarity==='Secret'?'Une LR se révèle.':'Une UR se révèle.';heading.querySelector('small').textContent='CLIQUE POUR RETOURNER LA CARTE';}const burst=document.createElement('span');burst.className='energy-upgrade-burst';burst.setAttribute('aria-hidden','true');burst.innerHTML='<i></i>'+Array.from({length:14},(_,i)=>`<b style="--shard:${i};--shard-angle:${i*360/14}deg"></b>`).join('');button.append(burst);setTimeout(()=>{burst.remove();button.classList.remove('energy-rarity-upgrade');},850);try{const audio=gameAudio();if(audio)gameNoise(audio,.25,2100,.09);}catch{}}
function playRarityColorBurst(button,card){
 clearSecretRevealEffects();
 if(typeof playPrestigeRevealSound==='function')playPrestigeRevealSound(card.rarity);
 if(reducedMotion())return;
 const dialog=$('packDialog');if(!dialog?.open||!button)return;
 const color=rarityColors[card.rarity]||card.color,mythic=card.rarity==='Mythique';
 const rect=button.getBoundingClientRect(),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
 const scene=document.createElement('div');scene.className='secret-reveal-scene rarity-color-scene';scene.dataset.rarity=card.rarity;scene.setAttribute('aria-hidden','true');
 scene.style.setProperty('--burst-color',color);scene.style.setProperty('--burst-x',cx+'px');scene.style.setProperty('--burst-y',cy+'px');scene.style.setProperty('--burst-size',Math.min(540,rect.height*1.35)+'px');
 scene.innerHTML='<div class="rarity-burst-wash"></div><div class="rarity-burst-core"><i class="rarity-burst-halo"></i><i class="rarity-burst-flash"></i><i class="rarity-shockwave wave-one"></i><i class="rarity-shockwave wave-two"></i><span class="rarity-burst-rays"></span>'+Array.from({length:mythic?36:28},(_,i)=>{const angle=i*2.399963,reach=145+(i%7)*25,dx=Math.cos(angle)*reach,dy=Math.sin(angle)*reach;return `<i class="rarity-burst-shard" style="--dx:${dx.toFixed(1)}px;--dy:${dy.toFixed(1)}px;--spin:${i*47}deg;--delay:${260+i%5*28}ms;--spark-size:${3+i%4*2}px;--spark-color:${mythic?['#d299ff','#a770ff','#f0c4ff','#b4bdff'][i%4]:['#ffe7a1','#f5ce65','#fff6cf'][i%3]}"></i>`;}).join('')+'</div>';
 dialog.append(scene);button.classList.add('rarity-burst-card');button.style.setProperty('--burst-color',color);
 if(typeof clearCardTilt==='function')clearCardTilt(button);
 if(button.animate)button._rarityBurstAnimation=button.animate([{scale:1,translate:'0 0',filter:'brightness(1)'},{offset:.16,scale:.97,translate:'0 3px',filter:'brightness(1.12)'},{offset:.36,scale:1.045,translate:'0 -8px',filter:'brightness(1.25)'},{offset:.68,scale:1.018,translate:'0 -3px',filter:'brightness(1.05)'},{scale:1,translate:'0 0',filter:'brightness(1)'}],{duration:mythic?1600:1450,easing:'cubic-bezier(.2,.65,.25,1)'});
}
/* rarity-emblem.js */
globalThis.__yuroSkip=0;
let rarityEmblemRun=null;
function clearRarityEmblemIntro(){const r=rarityEmblemRun;if(!r)return;rarityEmblemRun=null;clearTimeout(r.timer);r.scene.remove();r.button.classList.remove('rarity-emblem-waiting');}
function rarityEmblemHTML(card){const color=card.rarity==='Secret'?'#ff4468':'#c18aff',code=card.rarity==='Secret'?'LR':'UR',svg='<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 7 104 32v56l-44 25L16 88V32z" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="3"/><path d="m60 18 34 20v44l-34 20-34-20V38z" fill="none" stroke="currentColor" stroke-opacity=".4"/><path d="m60 30 8 21 22 9-22 9-8 21-8-21-22-9 22-9z" fill="currentColor"/><path d="m60 43 4 13 13 4-13 4-4 13-4-13-13-4 13-4z" fill="#fff"/></svg>';return '<div class="rarity-emblem-stage" style="--emblem-color:'+color+'"><div class="rarity-emblem-wave"></div><div class="rarity-emblem-logo">'+Array.from({length:8},(_,i)=>{const a=(i*45-90)*Math.PI/180,b=((i+1)*45-90)*Math.PI/180,mid=(a+b)/2;return '<i class="rarity-emblem-shard" style="clip-path:polygon(50% 50%,'+(50+Math.cos(a)*85)+'% '+(50+Math.sin(a)*85)+'%,'+(50+Math.cos(b)*85)+'% '+(50+Math.sin(b)*85)+'%);--dx:'+(Math.cos(mid)*220)+'px;--dy:'+(Math.sin(mid)*220)+'px;--spin:'+((i%2?1:-1)*80)+'deg">'+svg+'</i>';}).join('')+'</div><div class="rarity-emblem-copy"><strong>'+code+'</strong><span>'+escapeHTML(card.rarity==='Secret'?'SECRÈTE':'MYTHIQUE')+'</span></div><span class="rarity-emblem-flash"></span></div>';}
function playRarityEmblemIntro(button,card,continueReveal){clearSecretRevealEffects();const dialog=$('packDialog');if(!dialog?.open||!button?.isConnected)return;const scene=document.createElement('div');scene.className='rarity-emblem-scene';scene.setAttribute('aria-hidden','true');scene.setAttribute('data-rarity-plain','');scene.style.setProperty('--emblem-color',card.rarity==='Secret'?'#ff4468':'#c18aff');scene.innerHTML=rarityEmblemHTML(card);dialog.append(scene);button.classList.add('rarity-emblem-waiting');if(typeof playPackFortuneSound==='function')playPackFortuneSound(card.rarity==='Secret'?'royal':'lucky');const run={scene,button,timer:null};rarityEmblemRun=run;run.timer=setTimeout(()=>{if(rarityEmblemRun!==run)return;rarityEmblemRun=null;scene.remove();button.classList.remove('rarity-emblem-waiting');if(dialog.open&&button.isConnected)continueReveal();},850);}
/* reference-reveal.js */
globalThis.__yuroSkip=0;
let referenceRevealRun=null,secretBlackoutRun=null;
function clearReferenceRarityReveal(){if(secretBlackoutRun){secretBlackoutRun.sound?.();secretBlackoutRun.scene.remove();secretBlackoutRun=null;}const r=referenceRevealRun;if(!r)return;referenceRevealRun=null;clearTimeout(r.timer);clearTimeout(r.endTimer);r.sound?.();r.flip?.cancel();r.motion?.cancel();r.inner.style.transition=r.transition;r.button.classList.remove('reference-reveal-card');r.dialog.classList.remove('reference-reveal-active');r.scene.remove();}
function playRevealDrumroll(impactSeconds=2.1,rarity='Secret'){if(typeof state==='undefined'||!state.sound||typeof yuroSfx!=='function')return null;return yuroSfx.drumroll(impactSeconds,rarity);}
function playSecretBlackout(){clearSecretRevealEffects();const d=$('packDialog');if(!d?.open)return;const scene=document.createElement('div');scene.className='secret-blackout-scene';scene.setAttribute('aria-hidden','true');scene.innerHTML='<div class="blackout-rift"></div><p>UNE PRÉSENCE SE RÉVEILLE</p>';d.append(scene);secretBlackoutRun={scene,sound:playRevealDrumroll(1.55)};}
function referenceRaritySceneHTML(card){const secret=card.rarity==='Secret',colors=secret?['#ff3458','#ff8e9e','#ffe4cc','#fff4f6']:['#bd7fff','#e1baff','#8ab9ff','#ffe4a5'];const universe=typeof series!=='undefined'?series.find(s=>s.name===card.series):null;const intro=secret?'<div class="secret-cinematic-dark"></div><div class="secret-universe-intro">'+(universe?.image?'<img src="'+escapeHTML(universe.image)+'" alt="">':'')+'<div><span>UN UNIVERS SE RÉVÈLE</span><strong>'+escapeHTML(card.series||'YURO')+'</strong></div></div>':'';return intro+'<div class="reference-reveal-wash"></div><div class="reference-suspense"><span>UNE PRÉSENCE EXCEPTIONNELLE</span><strong>???</strong><i></i></div><div class="reference-reveal-title">'+(secret?'SECRÈTE':'MYTHIQUE')+'</div><div class="reference-reveal-seal">'+(secret?'秘':'神')+'</div><div class="reference-burst"><i class="reference-core"></i><i class="reference-ring"></i>'+Array.from({length:48},(_,i)=>{const a=i*2.399963,r=110+(i%9)*22;return '<i class="reference-confetti" style="--dx:'+Math.cos(a)*r+'px;--dy:'+(Math.sin(a)*r-40)+'px;--spin:'+((i%2?1:-1)*(180+i*17))+'deg;--delay:'+((secret?3500:2100)+i%5*24)+'ms;--spark:'+colors[i%colors.length]+';--size:'+(3+i%4)+'px"></i>';}).join('')+'</div><div class="reference-screen-flash"></div>';}
function playReferenceRarityReveal(button,card){clearSecretRevealEffects();const dialog=$('packDialog'),inner=button?.querySelector('.reveal-inner');if(!dialog?.open||!inner)return;if(typeof resetPointerTilt==='function')resetPointerTilt(button);const r=button.getBoundingClientRect(),scene=document.createElement('div');const secret=card.rarity==='Secret',duration=secret?5600:4000,impact=secret?3500:2100,face=impact+160;scene.className='reference-rarity-scene'+(secret?' secret-cinematic-reveal':'');scene.setAttribute('aria-hidden','true');scene.setAttribute('data-rarity-plain','');scene.style.setProperty('--ref-color',card.rarity==='Secret'?'#ff3458':'#bf89ff');scene.style.setProperty('--ref-x',(r.left+r.width/2)+'px');scene.style.setProperty('--ref-top',r.top+'px');scene.style.setProperty('--ref-width',r.width+'px');scene.style.setProperty('--ref-height',r.height+'px');scene.innerHTML=referenceRaritySceneHTML(card);const run={scene,dialog,button,inner,transition:inner.style.transition,timer:null,endTimer:null,flip:null,motion:null,sound:playRevealDrumroll(impact/1000,card.rarity)};referenceRevealRun=run;dialog.classList.add('reference-reveal-active');button.classList.add('reference-reveal-card');inner.style.transition='none';run.flip=inner.animate([{transform:'rotateY(0deg)',offset:0},{transform:'rotateY(0deg)',offset:(impact-180)/duration},{transform:'rotateY(75deg)',offset:impact/duration},{transform:'rotateY(180deg)',offset:face/duration},{transform:'rotateY(180deg)',offset:1}],{duration,easing:'linear',fill:'forwards'});run.motion=button.animate([{opacity:1,transform:'translate(0,0) scale(1)'},{opacity:1,transform:'translate(0,-5px) scale(1.02)',offset:(impact-900)/duration},{opacity:1,transform:'translate(-3px,-5px) rotate(-1deg) scale(1.03)',offset:(impact-380)/duration},{opacity:1,transform:'translate(4px,-4px) rotate(1deg) scale(1.03)',offset:(impact-240)/duration},{opacity:0,transform:'scale(.8)',offset:impact/duration},{opacity:1,transform:'translate(0,-10px) scale(1.12)',offset:(face+20)/duration},{opacity:1,transform:'translate(0,-4px) scale(1.025)',offset:(face+600)/duration},{opacity:1,transform:'translate(0,0) scale(1)'}],{duration,easing:'linear'});dialog.append(scene);run.timer=setTimeout(()=>{if(referenceRevealRun!==run)return;if(card.rarity==='Secret'){if(typeof attachCardEnergy==='function')attachCardEnergy(button,card);dialog.style.setProperty('--pack-reveal-tint','#ff3458');dialog.classList.add('rarity-tinted');}},face);run.endTimer=setTimeout(()=>{if(referenceRevealRun===run)clearReferenceRarityReveal();},duration);}
/* lr-brisure.js */
globalThis.__yuroSkip=0;
let lrbRun=null;
let LRB_LITE;
if(!globalThis.__yuroSkip)try{LRB_LITE=(()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<760||(navigator.deviceMemory>0&&navigator.deviceMemory<=4);}catch{return false;}})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"lr-brisure.js");}
const LRB_DUR=5600,LRB_HITS=[[700,-.5,-.34,.55],[1500,.5,.06,.7],[2300,-.42,.44,.85],[2950,.3,-.5,1]];
const lrbF=v=>v.toFixed(1);
function lrbEsc(v){return typeof escapeHTML==='function'?escapeHTML(v):String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function lrbRand(seed){let s=seed>>>0;return ()=>{s=(Math.imul(s^(s>>>15),2246822507)+0x6D2B79F5)>>>0;return (s>>>8)/16777216;};}
const LRB_FX={glass:'assets/ui-fx/bg_effect_break_glassbreak_f/',hit:'assets/pk/fx/hit_blunt_normal_b_01/',elec:'assets/ui-fx/screen_fx_electricity_target_02_f/',burst:'assets/ui-fx/secred_destructure_death_01/'};
const lrbSp={raw:{},loading:null,ready:false,failed:false,gl:null};
let LRB_HUE,LRB_RED;
if(!globalThis.__yuroSkip)try{LRB_HUE={elec:150};
LRB_RED=new Set(['hit','elec','burst']);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"lr-brisure.js");}
function lrbRedJson(o){if(Array.isArray(o)){o.forEach(lrbRedJson);return o;}if(!o||typeof o!=='object')return o;
 for(const k in o){const v=o[k];if((k==='color'||k==='light'||k==='dark')&&typeof v==='string'&&/^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(v)){const r=parseInt(v.slice(0,2),16)/255,g=parseInt(v.slice(2,4),16)/255,b=parseInt(v.slice(4,6),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),sat=mx?(mx-mn)/mx:0;
   if(sat>.12){const S=Math.min(1,sat*1.15),V=mx,h=352/60,i=Math.floor(h),f=h-i,P=V*(1-S),Q=V*(1-S*f),T=V*(1-S*(1-f)),rgb=[[V,T,P],[Q,V,P],[P,V,T],[P,Q,V],[T,P,V],[V,P,Q]][i%6];o[k]=rgb.map(c=>Math.round(c*255).toString(16).padStart(2,'0')).join('')+v.slice(6);}}
  else lrbRedJson(v);}return o;}
function lrbRecolor(im,deg){try{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);
 const d=x.getImageData(0,0,c.width,c.height),p=d.data,a=Math.cos(deg*Math.PI/180),b=Math.sin(deg*Math.PI/180),S=1.5,L=1.1;
 const m=[.213+.787*a-.213*b,.715-.715*a-.715*b,.072-.072*a+.928*b,.213-.213*a+.143*b,.715+.285*a+.14*b,.072-.072*a-.283*b,.213-.213*a-.787*b,.715-.715*a+.715*b,.072+.928*a+.072*b];
 for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const r=p[i],g=p[i+1],bl=p[i+2];let R=m[0]*r+m[1]*g+m[2]*bl,G=m[3]*r+m[4]*g+m[5]*bl,B=m[6]*r+m[7]*g+m[8]*bl;const Y=.2126*R+.7152*G+.0722*B;
  p[i]=Math.min(255,Math.max(0,(Y+(R-Y)*S)*L));p[i+1]=Math.min(255,Math.max(0,(Y+(G-Y)*S)*L));p[i+2]=Math.min(255,Math.max(0,(Y+(B-Y)*S)*L));}
 x.putImageData(d,0,0);return c;}catch{return im;}}
function lrbImg(src){return new Promise((ok,ko)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=ko;i.src=src;});}
function lrbLoad(){if(lrbSp.ready||lrbSp.failed)return Promise.resolve(lrbSp.ready);if(lrbSp.loading)return lrbSp.loading;
 const rt=window.spine?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src='assets/vfx/spine-webgl-3.8.js';s.onload=ok;s.onerror=ko;document.head.appendChild(s);});
 return lrbSp.loading=rt.then(()=>Promise.all(Object.entries(LRB_FX).map(async([k,dir])=>{const n=dir.split('/').at(-2);
  const [at,js]=await Promise.all([fetch(dir+n+'.atlas').then(r=>r.text()),fetch(dir+n+'.json').then(r=>r.json())]);
  const pages=at.split(/\r?\n/).map(s=>s.trim()).filter(s=>/\.(png|webp)$/i.test(s)),imgs={};await Promise.all(pages.map(async p=>{const im=await lrbImg(dir+p);imgs[p]=LRB_HUE[k]?lrbRecolor(im,LRB_HUE[k]):im;}));lrbSp.raw[k]={at,js:LRB_RED.has(k)?lrbRedJson(js):js,imgs};})))
  .then(()=>{lrbSp.ready=true;return true;}).catch(e=>{console.warn('[lr-brisure]',e);lrbSp.failed=true;return false;}).finally(()=>{lrbSp.loading=null;});}
if(!globalThis.__yuroSkip)try{window.lrbReady=lrbLoad;
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"lr-brisure.js");}
const lrbAudio={raw:null,buf:null,loading:null};
function lrbAudioLoad(){if(lrbAudio.raw||lrbAudio.loading)return lrbAudio.loading;return lrbAudio.loading=fetch('assets/lr-brisure.mp3').then(r=>r.ok?r.arrayBuffer():null).then(b=>{lrbAudio.raw=b;}).catch(()=>{}).finally(()=>{lrbAudio.loading=null;});}
async function lrbAudioBuffer(ctx){if(lrbAudio.buf&&lrbAudio.buf.sampleRate===ctx.sampleRate)return lrbAudio.buf;if(!lrbAudio.raw)await lrbAudioLoad();if(!lrbAudio.raw)return null;try{lrbAudio.buf=await ctx.decodeAudioData(lrbAudio.raw.slice(0));}catch{lrbAudio.buf=null;}return lrbAudio.buf;}
function lrbPlayAudio(ctx){let src=null,dead=false,synth=null;const g=ctx.createGain();g.gain.value=.95;g.connect(ctx.destination);const t0=ctx.currentTime;
 lrbAudioBuffer(ctx).then(buf=>{if(dead)return;if(!buf){synth=lrbSound(ctx,ctx.destination,ctx.currentTime+.02);return;}const late=Math.max(0,ctx.currentTime-t0);src=ctx.createBufferSource();src.buffer=buf;src.connect(g);src.start(ctx.currentTime+.01,late);});
 return ()=>{dead=true;try{src?.stop();}catch{}synth?.stop();try{g.disconnect();}catch{}};}
function lrbRenderer(keys,cls){const sp=window.spine,c=document.createElement('canvas');c.className='lrB-gl '+cls;c.addEventListener('webglcontextlost',e=>{try{e.preventDefault();}catch{}lrbSp.gl=null;lrbSp.ready=false;lrbSp.failed=true;try{c.remove();}catch{}},{once:true});
 const ctx=new sp.webgl.ManagedWebGLRenderingContext(c,{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:false}),gl=ctx.gl,R=new sp.webgl.SceneRenderer(c,ctx);
 const blend=b=>{if(b.dstBlend===gl.ONE)gl.blendFuncSeparate(b.srcBlend,gl.ONE,gl.ZERO,gl.ONE);else gl.blendFuncSeparate(b.srcBlend,b.dstBlend,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);};
 const B=R.batcher,ob=B.begin.bind(B);B.begin=function(s){ob(s);blend(this);};B.setBlendMode=function(s,d){this.srcBlend=s;this.dstBlend=d;if(this.isDrawing){this.flush();blend(this);}};
 const fx={};for(const k of keys){const q=lrbSp.raw[k];const atlas=new sp.TextureAtlas(q.at,p=>new sp.webgl.GLTexture(ctx,q.imgs[p]));const sd=new sp.SkeletonJson(new sp.AtlasAttachmentLoader(atlas)).readSkeletonData(q.js);
  const sk=new sp.Skeleton(sd),st=new sp.AnimationState(new sp.AnimationStateData(sd)),anim=sd.animations[0];
  
  sk.setToSetupPose();st.setAnimation(0,anim.name,false);st.update(anim.duration*.3);st.apply(sk);sk.updateWorldTransform();const o=new sp.Vector2(),z=new sp.Vector2();sk.getBounds(o,z,[]);
  fx[k]={sk,st,anim:anim.name,dur:anim.duration,cx:o.x+z.x/2,cy:o.y+z.y/2,size:Math.max(z.x,z.y)||400};}
 return {cv:c,gl,R,fx,list:[]};}
function lrbDraw(r,t,W,H){const {gl,R}=r,dpr=Math.min(innerWidth<700?1:1.5,devicePixelRatio||1),w=Math.round(W*dpr),h=Math.round(H*dpr);if(r.cv.width!==w||r.cv.height!==h){r.cv.width=w;r.cv.height=h;}
 gl.viewport(0,0,w,h);const c=R.camera;c.position.x=W/2;c.position.y=H/2;c.viewportWidth=W;c.viewportHeight=H;c.update();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 let on=false;for(const e of r.list){const lt=t-e.t0,f=r.fx[e.k],at=lt*e.speed;if(lt<0||at>f.dur)continue;if(!on){R.begin();on=true;}
  const sk=f.sk;sk.setToSetupPose();f.st.clearTracks();f.st.setAnimation(0,f.anim,false);f.st.update(at);f.st.apply(sk);
  const k=e.size/f.size,rad=(e.rot||0)*Math.PI/180,fl=e.flip?-1:1,ox=f.cx*k*fl,oy=f.cy*k;sk.scaleX=k*fl;sk.scaleY=k;
  sk.x=e.x-(ox*Math.cos(rad)-oy*Math.sin(rad));sk.y=(H-e.y)-(ox*Math.sin(rad)+oy*Math.cos(rad));sk.getRootBone().rotation=(e.rot||0)*fl;
  const tn=e.tint||[1,1,1];sk.color.set(tn[0],tn[1],tn[2],e.alpha??1);sk.updateWorldTransform();R.drawSkeleton(sk,false);}
 if(on)R.end();}
let lrbNoiseCache;
if(!globalThis.__yuroSkip)try{lrbNoiseCache=new WeakMap();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"lr-brisure.js");}
function lrbNoise(ctx){let b=lrbNoiseCache.get(ctx);if(b)return b;const n=Math.ceil(ctx.sampleRate*2);b=ctx.createBuffer(1,n,ctx.sampleRate);const d=b.getChannelData(0);let s=0x1234567;for(let i=0;i<n;i++){s=(Math.imul(s,1103515245)+12345)>>>0;d[i]=(s/4294967296)*2-1;}lrbNoiseCache.set(ctx,b);return b;}
function lrbSound(ctx,out,T){const nodes=[],rnd=lrbRand(99),noise=lrbNoise(ctx);
 const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=10;comp.ratio.value=5;comp.attack.value=.002;comp.release.value=.22;
 const master=ctx.createGain();master.gain.value=.85;comp.connect(master);master.connect(out);
 const chain=(...ns)=>{for(let i=0;i<ns.length-1;i++)ns[i].connect(ns[i+1]);};
 const nz=(at,dur)=>{const s=ctx.createBufferSource();s.buffer=noise;s.loop=true;s.start(at,rnd()*1.5);s.stop(at+dur);nodes.push(s);return s;};
 const osc=(type,f0,f1,at,dur)=>{const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,at);if(f1)o.frequency.exponentialRampToValueAtTime(f1,at+dur);o.start(at);o.stop(at+dur+.05);nodes.push(o);return o;};
 const env=(at,peak,a,d)=>{const g=ctx.createGain();g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(peak,at+a);g.gain.exponentialRampToValueAtTime(.0001,at+a+d);return g;};
 const filt=(type,f,q=1)=>{const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b;};
 const pan=v=>{if(!ctx.createStereoPanner)return null;const p=ctx.createStereoPanner();p.pan.value=v;return p;};
 const to=(...ns)=>chain(...ns.filter(Boolean),comp);
 
 {const s=nz(T+.05,3.45),f=filt('lowpass',90);f.frequency.setValueAtTime(90,T);f.frequency.exponentialRampToValueAtTime(480,T+3.38);const g=ctx.createGain();g.gain.setValueAtTime(.0001,T+.05);g.gain.exponentialRampToValueAtTime(.26,T+3.36);g.gain.linearRampToValueAtTime(.0001,T+3.44);to(s,f,g);}
 {const o=osc('sine',40,62,T+.2,3.24),g=ctx.createGain();g.gain.setValueAtTime(.0001,T+.2);g.gain.exponentialRampToValueAtTime(.24,T+3.36);g.gain.linearRampToValueAtTime(.0001,T+3.44);to(o,g);}
 
 {const s=nz(T+2.1,1.36),f=filt('bandpass',500,3.5);f.frequency.setValueAtTime(500,T+2.1);f.frequency.exponentialRampToValueAtTime(7500,T+3.42);const g=ctx.createGain();g.gain.setValueAtTime(.0001,T+2.1);g.gain.exponentialRampToValueAtTime(.17,T+3.4);g.gain.linearRampToValueAtTime(.0001,T+3.45);to(s,f,g);}
 
 LRB_HITS.forEach(([ms,dx,,p])=>{const at=T+ms/1000;
  to(osc('sine',170,34,at,.34),env(at,.95*p,.003,.4));
  to(osc('triangle',90,40,at,.18),env(at,.35*p,.003,.2));
  to(nz(at,.3),filt('highpass',1500),env(at,.6*p,.002,.17),pan(dx*.9));
  for(let k=0;k<7;k++){const ct=at+.015+k*.017+rnd()*.02;to(nz(ct,.04),filt('bandpass',2400+rnd()*4500,2.2),env(ct,.28*p,.001,.028),pan(dx*.9+(rnd()-.5)*.4));}
  for(let k=0;k<3;k++){const ct=at+.01+rnd()*.05,fq=2600+rnd()*3600;to(osc('sine',fq,fq*.993,ct,.55),env(ct,.045*p,.002,.5),pan((rnd()-.5)*1.2));}
 });
 
 for(let k=0;k<18;k++){const ct=T+3.27+k*.0095+rnd()*.006;to(nz(ct,.03),filt('bandpass',1800+rnd()*6000,2),env(ct,.3,.001,.02),pan((rnd()-.5)*1.6));}
 
 {const at=T+3.5;
  to(osc('sine',105,27,at,1.4),env(at,1,.004,1.4));
  to(osc('triangle',62,30,at,.8),env(at,.45,.004,.8));
  {const s=nz(at,1.4),f=filt('lowpass',15000);f.frequency.setValueAtTime(15000,at);f.frequency.exponentialRampToValueAtTime(1500,at+1.1);to(s,f,env(at,.95,.002,1.1));}
  to(nz(at,.6),filt('highpass',4200),env(at,.55,.001,.4));
  for(let k=0;k<56;k++){const ct=at+.02+Math.pow(k/56,1.7)*1.8,fq=2000+rnd()*5800,a=(.05+rnd()*.07)*(1-k/75);to(osc(k%3?'sine':'triangle',fq,fq*(.99+rnd()*.01),ct,.6),env(ct,a,.0015,.1+rnd()*.42),pan((rnd()-.5)*1.7));
   if(k%4===0)to(nz(ct,.05),filt('bandpass',fq*.8,3),env(ct,a*2.2,.001,.035),pan((rnd()-.5)*1.7));}
 }
 
 {const at=T+3.68;
  [587.33,880,1174.66,1479.98].forEach(fq=>{for(const det of [-5,5]){const o=osc('triangle',fq,0,at,2.4);o.detune.value=det;to(o,env(at,.06,.02,2.3));}});
  [1174.66,1318.51,1479.98,1760,1975.53,2349.32,2959.96].forEach((fq,i)=>{const ct=at+.06+i*.045;to(osc('sine',fq,0,ct,.6),env(ct,.055,.003,.55),pan(-.6+i*.2));});
  for(const [fq,det] of [[146.83,-7],[146.83,7],[220,-5],[220,5]]){const o=osc('sawtooth',fq,0,at,1.9);o.detune.value=det;const g=ctx.createGain();g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.05,at+.25);g.gain.setValueAtTime(.05,at+1.4);g.gain.exponentialRampToValueAtTime(.0001,at+1.9);to(o,filt('lowpass',1300),g);}
 }
 return {stop(){for(const n of nodes){try{n.stop();}catch{}}try{master.disconnect();}catch{}}};}
if(!globalThis.__yuroSkip)try{window.lrbRenderAudio=async(seconds=7.4,offset=.5)=>{const sr=44100,oc=new OfflineAudioContext(2,Math.ceil(sr*seconds),sr);lrbSound(oc,oc.destination,offset);const buf=await oc.startRendering();
 const n=buf.length,L=buf.getChannelData(0),R=buf.getChannelData(1),dv=new DataView(new ArrayBuffer(44+n*4));const w=(o,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(o+i,s.charCodeAt(i));};
 w(0,'RIFF');dv.setUint32(4,36+n*4,true);w(8,'WAVE');w(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,2,true);dv.setUint32(24,sr,true);dv.setUint32(28,sr*4,true);dv.setUint16(32,4,true);dv.setUint16(34,16,true);w(36,'data');dv.setUint32(40,n*4,true);
 for(let i=0;i<n;i++){dv.setInt16(44+i*4,Math.max(-1,Math.min(1,L[i]))*32767,true);dv.setInt16(46+i*4,Math.max(-1,Math.min(1,R[i]))*32767,true);}
 const u=new Uint8Array(dv.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"lr-brisure.js");}
function lrbFly(tx,ty,rz,rx,ry,ox,oy){const R=Math.PI/180;return [[.06,.03,0,50,.08],[.78,.7,60,240,.75],[1,1,240,320,1]].map(([fx,fy,ay,z,f],i)=>{const p=1000/(1000-z),k=i+1;
  return `--x${k}:${lrbF(tx*fx*p+ox*(p-1))}px;--y${k}:${lrbF((ty*fy+ay)*p+oy*(p-1))}px;--a${k}:${(Math.cos(ry*f*R)*p).toFixed(3)};--b${k}:${(Math.cos(rx*f*R)*p).toFixed(3)};--r${k}:${lrbF(rz*f)}deg;`;}).join('');}
function lrbBuild(card,geo){const r=lrbRand(11),W=innerWidth,H=innerHeight,{cx,cy,w,h}=geo;
 
 const cols=LRB_LITE?(W<700?4:5):W<700?4:7,rows=LRB_LITE?4:W<700?6:5,pts=[];for(let j=0;j<=rows;j++){pts[j]=[];for(let i=0;i<=cols;i++){const ex=i===0||i===cols,ey=j===0||j===rows;pts[j][i]=[i/cols*W+(ex?0:(r()-.5)*W/cols*.75),j/rows*H+(ey?0:(r()-.5)*H/rows*.75)];}}
 let shards='';const edgeSet=new Map();for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=pts[j][i],b=pts[j][i+1],c=pts[j+1][i+1],d=pts[j+1][i];
  for(const t of ((i+j)%2?[[a,b,c],[a,c,d]]:[[a,b,d],[b,c,d]])){const mx=(t[0][0]+t[1][0]+t[2][0])/3,my=(t[0][1]+t[1][1]+t[2][1])/3,dx=mx-cx,dy=my-cy,dist=Math.hypot(dx,dy)||1,push=420+r()*480;const tx=dx/dist*push,ty=dy/dist*push+140,rz=(r()-.5)*200,rx=(r()-.5)*150,ry=(r()-.5)*150;
   for(let e=0;e<3;e++){const A=t[e],B=t[(e+1)%3],key=[A,B].map(v=>lrbF(v[0])+','+lrbF(v[1])).sort().join('|');if(!edgeSet.has(key))edgeSet.set(key,[A,B]);}
   const bx=Math.floor(Math.min(t[0][0],t[1][0],t[2][0]))-1,by=Math.floor(Math.min(t[0][1],t[1][1],t[2][1]))-1,bw=Math.ceil(Math.max(t[0][0],t[1][0],t[2][0]))+1-bx,bh=Math.ceil(Math.max(t[0][1],t[1][1],t[2][1]))+1-by;
   shards+=`<i style="left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;--bx:${-bx}px;--by:${-by}px;clip-path:polygon(${t.map(p=>`${lrbF(p[0]-bx)}px ${lrbF(p[1]-by)}px`).join(',')});transform-origin:${lrbF(mx-bx)}px ${lrbF(my-by)}px;--tx:${lrbF(tx)}px;--ty:${lrbF(ty)}px;--rz:${lrbF(rz)}deg;${lrbFly(tx,ty,rz,rx,ry,mx-W/2,my-H/2)}--dl:${Math.round(Math.min(200,dist/8))}ms;--sb:${(.03+r()*.13).toFixed(3)};--ga:${Math.round(r()*360)}deg;--ci:polygon(${t.map(p=>{const vx=p[0]-mx,vy=p[1]-my,l=Math.hypot(vx,vy)||1,k=Math.max(0,l-1.8)/l;return `${lrbF(mx+vx*k-bx)}px ${lrbF(my+vy*k-by)}px`;}).join(',')})"></i>`;}}
 
 
 
 const maxD=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy)),eq=lrbRand(77),cv={hits:[],edges:[]};
 for(const [A,B] of edgeSet.values()){const onBorder=(A[0]<=.5&&B[0]<=.5)||(A[0]>=W-.5&&B[0]>=W-.5)||(A[1]<=.5&&B[1]<=.5)||(A[1]>=H-.5&&B[1]>=H-.5);if(onBorder)continue;
  const [P0,P1]=Math.hypot(A[0]-cx,A[1]-cy)<=Math.hypot(B[0]-cx,B[1]-cy)?[A,B]:[B,A],dx=P1[0]-P0[0],dy=P1[1]-P0[1],len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
  const ep=[P0];for(const f of [.2,.4,.6,.8]){const j=(eq()-.5)*Math.min(18,len*.1);ep.push([P0[0]+dx*f+nx*j,P0[1]+dy*f+ny*j]);}ep.push(P1);
  cv.edges.push({t0:Math.round(3000+Math.hypot(P0[0]-cx,P0[1]-cy)/maxD*330),pts:ep});}
 let leaks='';LRB_HITS.forEach(([ms,hx,hy,p],si)=>{const q=lrbRand(40+si),P=[cx+hx*w,cy+hy*h],n=5+si+Math.round(q()*2),reach=Math.hypot(W,H)*[.16,.26,.38,.55][si]*(.85+p*.3),tracks=[];
  const grow=(x,y,a,len,depth)=>{const pts=[[x,y]];let d=0;while(d<len){const sl=Math.min(len-d,(18+q()*46)*(depth?.8:1));a+=(q()-.5)*(q()<.25?.55:.16);x+=Math.cos(a)*sl;y+=Math.sin(a)*sl;d+=sl;pts.push([x,y]);
    if(depth<1&&d>len*.25&&d<len*.8&&q()<.2)grow(x,y,a+(q()<.5?-1:1)*(.35+q()*.4),(len-d)*(.35+q()*.4),depth+1);}tracks.push({pts,depth});};
  for(let j=0;j<n;j++){const a=(j+(q()-.5)*.8)/n*Math.PI*2;grow(P[0]+Math.cos(a)*5,P[1]+Math.sin(a)*5,a,reach*(.35+q()*.9),0);}
  for(let j=0;j<12;j++){const a=q()*Math.PI*2,l=5+q()*16;tracks.push({pts:[[P[0]+Math.cos(a)*2,P[1]+Math.sin(a)*2],[P[0]+Math.cos(a+.2)*l*.5,P[1]+Math.sin(a+.2)*l*.5],[P[0]+Math.cos(a)*l,P[1]+Math.sin(a)*l]],depth:2});}
  cv.hits.push({t0:ms,tracks});
  leaks+=`<i class="lrB-leak lrB-leak${si}" style="left:${lrbF(P[0])}px;top:${lrbF(P[1])}px;--p:${p}"></i><i class="lrB-crush lrB-crush${si}" style="left:${lrbF(P[0])}px;top:${lrbF(P[1])}px"></i>`;});
 const svg='<canvas class="lrB-cracks lrB-cv" aria-hidden="true"></canvas>';
 const sparks=Array.from({length:LRB_LITE?18:44},(_,i)=>{const a=i*2.399963,rr=160+(i%8)*45;return `<i style="--dx:${lrbF(Math.cos(a)*rr)}px;--dy:${lrbF(Math.sin(a)*rr)}px;--rz:${(i*53)%360}deg;--sz:${6+i%5*4}px;--dl:${3500+i%6*22}ms"></i>`;}).join('');
 const dust=Array.from({length:LRB_LITE?10:30},(_,i)=>`<i style="left:${lrbF(r()*100)}%;top:${lrbF(r()*90)}%;--s:${lrbF(3+r()*5)}px;--dl:${3650+Math.round(r()*900)}ms;--dy:${lrbF(40+r()*90)}px"></i>`).join('');
 return {under:`<div class="lrB-void"></div><div class="lrB-rays"></div><div class="lrB-ghost" aria-hidden="true">LR</div><div class="lrB-dust">${dust}</div>
<div class="lrB-world"><div class="lrB-glass"></div><div class="lrB-pane" style="--bw:${W}px;--bh:${H}px">${shards}</div><i class="lrB-pulse"></i>${leaks}${svg}<div class="lrB-sheen"></div></div>`,
 over:`<div class="lrB-hit"></div><div class="lrB-black"></div><div class="lrB-flash"></div><div class="lrB-sparks">${sparks}</div><i class="lrB-shock"></i>
<div class="lrB-foil"><i></i></div>
<p class="lrB-name"><span>${lrbEsc(card.name)}</span><i></i></p>
<div class="lrB-tag"><span>SECRET</span><b>LR</b></div>
<button type="button" class="lrp-skip" data-lrb-skip>Passer <span aria-hidden="true">»</span></button>`,cv};}
function lrbCracksCanvas(c,data,W,H){const k=Math.min(1.5,Math.max(1,(devicePixelRatio||1)*(window.visualViewport?.scale||1)));c.width=Math.round(W*k);c.height=Math.round(H*k);c.style.width=W+'px';c.style.height=H+'px';
 const x=c.getContext('2d');if(!x)return ()=>{};
 const prep=pts=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return L;};
 for(const h of data.hits)for(const t of h.tracks)t.L=prep(t.pts);for(const e of data.edges)e.L=prep(e.pts);
 const seg=(t,f,each)=>{const P=t.pts,L=t.L,end=L[L.length-1]*f;for(let i=1;i<P.length&&L[i-1]<end;i++){const a=P[i-1],b=P[i],g=L[i]>end?(end-L[i-1])/((L[i]-L[i-1])||1):1;each(a,[a[0]+(b[0]-a[0])*g,a[1]+(b[1]-a[1])*g],i,P.length);}};
 const path=(t,f)=>{x.beginPath();let first=true;seg(t,f,(a,b)=>{if(first){x.moveTo(a[0],a[1]);first=false;}x.lineTo(b[0],b[1]);});};
 const D=LRB_DUR*.021;let last='';
 return ms=>{const fh=data.hits.map(h=>Math.max(0,Math.min(1,(ms-h.t0)/D))),fe=data.edges.map(e=>Math.max(0,Math.min(1,(ms-e.t0)/130)));
  const key=fh.map(v=>v.toFixed(3)).join()+'|'+fe.map(v=>v.toFixed(2)).join();if(key===last)return;last=key;
  x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,W,H);x.lineCap='round';x.lineJoin='round';
  const draw=(t,f,w)=>{if(f<=0)return;x.save();x.translate(1.3,1.3);x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=1.6;path(t,f);x.stroke();x.restore();
   x.strokeStyle='rgba(255,52,88,.3)';x.lineWidth=3;path(t,f);x.stroke();
   x.strokeStyle='#fff';seg(t,f,(a,b,i,n)=>{x.lineWidth=Math.max(.8,w*(1-(i-1)/(n-1||1))+.24);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();});};
  data.hits.forEach((h,i)=>{for(const t of h.tracks)draw(t,fh[i],t.depth===0?2.6:t.depth===1?1.5:1);});
  data.edges.forEach((e,i)=>draw(e,fe[i],.75));};}
function lrbMotion(d){const k=[{transform:'translate(0,0) rotate(0) scale(1)',offset:0}],at=(ms,t)=>k.push({transform:t,offset:ms/d});
 LRB_HITS.forEach(([t,hx,,p])=>{const s=hx<0?1:-1;at(t-1,'translate(0,0) rotate(0) scale(1)');at(t+35,`translate(${lrbF(s*8*p)}px,${lrbF(-3*p)}px) rotate(${lrbF(s*2*p)}deg) scale(${(1-.02*p).toFixed(3)})`);at(t+110,`translate(${lrbF(-s*4*p)}px,${lrbF(p)}px) rotate(${lrbF(-s*.9*p)}deg) scale(${(1+.01*p).toFixed(3)})`);at(t+260,`translate(${lrbF(s*.8*p)}px,0) rotate(${lrbF(s*.2*p)}deg) scale(1)`);at(t+420,'translate(0,0) rotate(0) scale(1)');});
 for(let t=3390,i=0;t<3460;t+=14,i++)at(t,`translate(${i%2?2.5:-2.5}px,${i%3-1}px) rotate(0) scale(.97)`);
 at(3500,'translate(0,-4px) rotate(0) scale(1.03)');at(3740,'translate(0,-12px) rotate(0) scale(1.14)');at(4400,'translate(0,-4px) rotate(0) scale(1.04)');at(5000,'translate(0,-2px) rotate(0) scale(1.02)');k.push({transform:'translate(0,0) rotate(0) scale(1)',offset:1});return k;}
function lrbSchedule(gl,geo){const {cx,cy,w,h}=geo,S=Math.max(.5,Math.min(1.3,w/280)),W=innerWidth,H=innerHeight;for(const k in gl)gl[k].list.length=0;
 LRB_HITS.forEach(([ms,hx,hy,p],i)=>{const x=cx+hx*w,y=cy+hy*h;gl.back.list.push({k:'hit',t0:ms/1000,x,y,size:(240+i*50)*S,rot:i*67,speed:.9});
  if(i>=2)gl.front.list.push({k:'elec',t0:ms/1000+.03,x,y,size:320*S,rot:i*90+20,speed:1,flip:i===3});});
 gl.front.list.push({k:'elec',t0:3.28,x:cx-w*.3,y:cy,size:520*S,rot:-30,speed:1.1},{k:'elec',t0:3.31,x:cx+w*.3,y:cy+h*.1,size:520*S,rot:150,speed:1.1,flip:true});
 gl.front.list.push({k:'glass',t0:3.5,x:cx,y:cy,size:Math.max(W,H)*1.25,rot:0,speed:.8,tint:[1,.62,.7],alpha:.85},{k:'glass',t0:3.56,x:cx,y:cy,size:Math.max(W,H)*.8,rot:110,speed:.85,flip:true,tint:[1,.45,.55],alpha:.8});
 gl.back.list.push({k:'burst',t0:3.48,x:cx,y:cy,size:Math.max(w,h)*3.6,rot:0,speed:.85});}
function lrbRect(button){const p=button.offsetParent,b=button.getBoundingClientRect();if(!p)return b;const q=p.getBoundingClientRect(),w=button.offsetWidth,h=button.offsetHeight;
 return {left:q.left+button.offsetLeft-p.scrollLeft+p.clientLeft,top:q.top+button.offsetTop-p.scrollTop+p.clientTop,width:w||b.width,height:h||b.height};}
function lrbClear(){const r=lrbRun;if(!r)return;lrbRun=null;cancelAnimationFrame(r.raf);cancelAnimationFrame(r.craf);for(const t of r.trim||[])clearTimeout(t);r.under.remove();for(const c of r.canvases)c.remove();r.dialog?.classList.remove('lrp-active','lr4-active');}
function lrbSkip(){const r=lrbRun,run=typeof referenceRevealRun!=='undefined'?referenceRevealRun:null;if(!r||!run)return false;const {dialog,inner}=run;
 clearReferenceRarityReveal();
 if(inner){inner.style.transition='none';void inner.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>{inner.style.transition='';}));}
 dialog.style.setProperty('--pack-reveal-tint','#ff3458');dialog.classList.add('rarity-tinted');
 if(typeof packFlow!=='undefined'&&packFlow.busy&&typeof packReviewRevealReady==='function'){clearTimeout(packFlow.timer);packReviewRevealReady();}
 document.querySelector(`#packCards [data-reveal="${typeof packFlow!=='undefined'?packFlow.index:0}"]`)?.focus({preventScroll:true});return true;}
if(!globalThis.__yuroSkip)try{if(typeof playReferenceRarityReveal==='function'&&typeof clearReferenceRarityReveal==='function'){
 const basePlay=playReferenceRarityReveal,baseClear=clearReferenceRarityReveal;
 clearReferenceRarityReveal=function(){lrbClear();return baseClear.apply(this,arguments);};
 playReferenceRarityReveal=function(button,card){basePlay.apply(this,arguments);const run=referenceRevealRun;if(card?.rarity!=='Secret'||!run||run.button!==button)return;
  const {scene,dialog}=run,r=lrbRect(button),under=document.createElement('div'),geo={cx:r.left+r.width/2,cy:r.top+r.height/2,w:r.width,h:r.height},built=lrbBuild(card,geo);
  scene.className='reference-rarity-scene lrp-scene lrb-scene'+(LRB_LITE?' lrb-lite':'');scene.innerHTML=built.over;under.className='lrp-under lrb-under'+(LRB_LITE?' lrb-lite':'');under.setAttribute('aria-hidden','true');under.innerHTML=built.under;
  for(const s of [scene,under]){s.style.setProperty('--ref-x',geo.cx+'px');s.style.setProperty('--ref-top',r.top+'px');s.style.setProperty('--ref-width',r.width+'px');s.style.setProperty('--ref-height',r.height+'px');s.style.setProperty('--ref-cy',geo.cy+'px');}
  scene.removeAttribute('aria-hidden');scene.setAttribute('role','presentation');
  dialog.insertBefore(under,dialog.firstChild);dialog.classList.add('lrp-active','lr4-active');
  run.motion?.cancel();run.motion=button.animate(lrbMotion(LRB_DUR),{duration:LRB_DUR,easing:'linear'});
  
  run.sound?.();run.sound=null;try{const ctx=typeof state!=='undefined'&&state.sound&&typeof gameAudio==='function'?gameAudio():null;if(ctx)run.sound=lrbPlayAudio(ctx);}catch{}
  const live={under,dialog,canvases:[],raf:0,craf:0,trim:[]};lrbRun=live;
  
  
  const drop=(ms,q)=>live.trim.push(setTimeout(()=>{if(lrbRun!==live)return;for(const e of [...under.querySelectorAll(q),...scene.querySelectorAll(q)])e.remove();},ms));
  drop(3650,'.lrB-cracks');drop(4800,'.lrB-pane,.lrB-sparks,.lrB-shock');
  const cc=built.cv&&under.querySelector('.lrB-cv');if(cc){try{const paint=lrbCracksCanvas(cc,built.cv,innerWidth,innerHeight),anim=cc.getAnimations?.()[0],t0=performance.now();
   const step=()=>{if(lrbRun!==live)return;const ms=anim&&anim.currentTime!=null?+anim.currentTime:performance.now()-t0;paint(ms);if(ms<LRB_DUR*.63||anim?.playState==='paused')live.craf=requestAnimationFrame(step);};step();}catch(e){console.warn('[lr-brisure]',e);}}
  if(lrbSp.ready&&!LRB_LITE){try{if(!lrbSp.gl)lrbSp.gl={back:lrbRenderer(['burst','hit'],'lrB-gl-back'),front:lrbRenderer(['glass','elec'],'lrB-gl-front')};
   const gl=lrbSp.gl;lrbSchedule(gl,geo);under.querySelector('.lrB-world').before(gl.back.cv);scene.prepend(gl.front.cv);live.canvases=[gl.back.cv,gl.front.cv];
   const t0=performance.now();const tick=()=>{if(lrbRun!==live)return;const t=(performance.now()-t0)/1000,W=innerWidth,H=innerHeight;for(const k in gl)lrbDraw(gl[k],t,W,H);if(t<LRB_DUR/1000)live.raf=requestAnimationFrame(tick);};live.raf=requestAnimationFrame(tick);
  }catch(e){console.warn('[lr-brisure]',e);}}
 };
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-lrb-skip]')){e.preventDefault();e.stopPropagation();lrbSkip();}},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lrbRun&&$('packDialog')?.open){e.preventDefault();e.stopImmediatePropagation();lrbSkip();}},true);
 
 const hookPreload=()=>{if(typeof initializePackReview!=='function'||initializePackReview.__lrb)return;const base=initializePackReview;initializePackReview=function(){const out=base.apply(this,arguments);try{if(Array.isArray(currentPull)&&currentPull.some(id=>cardById(id)?.rarity==='Secret')&&!LRB_LITE){lrbLoad();lrbAudioLoad();}}catch{}return out;};initializePackReview.__lrb=true;};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hookPreload);else hookPreload();
}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"lr-brisure.js");}
/* effects.js */
globalThis.__yuroSkip=0;
let packSceneTimer=null,packSceneVersion=0;
function applyMotionPreference(){document.documentElement.dataset.motion=reducedMotion()?'off':'on';const b=$('motionToggle');if(!b)return;b.setAttribute('aria-pressed',String(state.motion));b.setAttribute('aria-label',state.motion?'Désactiver les animations décoratives':'Activer les animations décoratives');b.querySelector('.motion-label').textContent=state.motion?'Effets activés':'Effets désactivés';}
if(!globalThis.__yuroSkip)try{$('motionToggle')?.remove();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
if(!globalThis.__yuroSkip)try{applyMotionPreference();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
let tiltFrame=0,tiltTarget=null,tiltPoint=null,tiltBounds=null;
let cardTiltSprings;
if(!globalThis.__yuroSkip)try{cardTiltSprings=new Map();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
let cardSpringFrame=0,cardSpringTime=0;
function writeCardTilt(target,s){const x=s.x,y=s.y;target.style.setProperty('--rx',(-y*28.57)+'deg');target.style.setProperty('--ry',(x*28.57)+'deg');target.style.setProperty('--background-x',(50+x*26)+'%');target.style.setProperty('--background-y',(50+y*34)+'%');target.style.setProperty('--mx',((x+.5)*88+6)+'%');target.style.setProperty('--my',((y+.5)*88+6)+'%');target.style.setProperty('--foil-pointer-x',String(x+.5));target.style.setProperty('--foil-pointer-y',String(y+.5));target.style.setProperty('--pointer-from-center',String(Math.min(1,Math.hypot(x,y)*1.414)));}
function clearCardTilt(target){if(typeof archiveCardSprings!=='undefined'){const archived=archiveCardSprings.get(target);if(archived)clearTimeout(archived.timer);archiveCardSprings.delete(target);}target.classList.remove('is-spring-tilt','is-tilt-active');for(const property of ['--rx','--ry','--mx','--my','--pointer-from-center','--foil-pointer-x','--foil-pointer-y'])target.style.removeProperty(property);cardTiltSprings.delete(target);}
function stepCardSprings(now){cardSpringFrame=0;const dt=cardSpringTime?Math.min(.032,Math.max(.001,(now-cardSpringTime)/1000)):1/60;cardSpringTime=now;for(const [target,s] of cardTiltSprings){if(!target.isConnected||reducedMotion()){clearCardTilt(target);continue;}const steps=Math.ceil(dt/(1/120)),h=dt/steps,k=s.returning?130:260,damping=s.returning?21:27;for(let i=0;i<steps;i++)for(const axis of ['x','y']){const velocity=axis==='x'?'vx':'vy',goal=axis==='x'?s.tx:s.ty;s[velocity]+=(k*(goal-s[axis])-damping*s[velocity])*h;s[axis]+=s[velocity]*h;}writeCardTilt(target,s);const settled=Math.abs(s.x-s.tx)+Math.abs(s.y-s.ty)<.0003&&Math.abs(s.vx)+Math.abs(s.vy)<.002;if(settled){if(s.returning)clearCardTilt(target);else{s.x=s.tx;s.y=s.ty;s.vx=s.vy=0;writeCardTilt(target,s);s.sleeping=true;}}}if([...cardTiltSprings.values()].some(s=>!s.sleeping||s.returning))cardSpringFrame=requestAnimationFrame(stepCardSprings);else cardSpringTime=0;}
function queueCardTilt(target,x,y,returning=false){let s=cardTiltSprings.get(target);if(!s){s={x:0,y:0,vx:0,vy:0};cardTiltSprings.set(target,s);}Object.assign(s,{tx:x,ty:y,returning,sleeping:false});target.classList.add('is-spring-tilt');if(!returning)target.classList.add('is-tilt-active');if(!cardSpringFrame){cardSpringTime=0;cardSpringFrame=requestAnimationFrame(stepCardSprings);}}
function applyPointerTilt(target,clientX,clientY,rect=target.getBoundingClientRect()){if(target.classList?.contains('reference-reveal-card'))return;if(reducedMotion()||!rect.width||!rect.height)return;const x=Math.min(1,Math.max(0,(clientX-rect.left)/rect.width)),y=Math.min(1,Math.max(0,(clientY-rect.top)/rect.height));const pack=target.classList?.contains('blue-booster-pack');const card=target.matches('.portrait-card,.detail-card,.reveal-card,.admin-preview-card,.yuro-material-surface,.wishlist-art');if(card){queueArchiveCardMotion(target,x,y);return;}target.style.setProperty('--rx',`${(.5-y)*(pack?42:card?26:8)}deg`);target.style.setProperty('--ry',`${(x-.5)*(pack?58:card?32:10)}deg`);target.style.setProperty('--pointer-from-center',String(Math.min(1,Math.hypot(x-.5,y-.5)*1.414)));target.style.setProperty('--foil-pointer-x',String(x));target.style.setProperty('--foil-pointer-y',String(y));target.style.setProperty('--mx',`${Math.max(6,Math.min(94,x*100))}%`);target.style.setProperty('--my',`${Math.max(6,Math.min(94,y*100))}%`);if(pack){target.style.setProperty('--tx',`${(x-.5)*24}px`);target.style.setProperty('--ty',`${(y-.5)*16}px`);target.style.setProperty('--rz',`${(x-.5)*7}deg`);}}
function insideTiltBounds(x,y,rect){return !!rect&&x>=rect.left&&x<=rect.left+rect.width&&y>=rect.top&&y<=rect.top+rect.height;}
function resetPointerTilt(target){if(!target)return;if(archiveCardSprings.has(target)){releaseArchiveCardMotion(target);if(tiltTarget===target){tiltTarget=null;tiltPoint=null;tiltBounds=null;}return;}if(cardTiltSprings.has(target)&&!reducedMotion()){queueCardTilt(target,0,0,true);if(tiltTarget===target){tiltTarget=null;tiltPoint=null;tiltBounds=null;}return;}clearCardTilt(target);target.classList.remove('is-tilt-active');for(const property of ['--rx','--ry','--mx','--my','--pointer-from-center','--foil-pointer-x','--foil-pointer-y','--tx','--ty','--rz'])target.style.removeProperty(property);if(tiltTarget===target){tiltTarget=null;tiltPoint=null;tiltBounds=null;}}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointermove',event=>{if(event.pointerType==='touch'||reducedMotion())return;let target=event.target.closest?.('[data-tilt]');if(!target&&tiltTarget?.isConnected&&insideTiltBounds(event.clientX,event.clientY,tiltBounds))target=tiltTarget;if(!target||target.disabled){resetPointerTilt(tiltTarget);return;}if(target!==tiltTarget){resetPointerTilt(tiltTarget);tiltBounds=target.getBoundingClientRect();}tiltTarget=target;target.classList.add('is-tilt-active');tiltPoint={x:event.clientX,y:event.clientY};if(tiltFrame)return;tiltFrame=requestAnimationFrame(()=>{tiltFrame=0;if(tiltTarget?.isConnected&&tiltPoint)applyPointerTilt(tiltTarget,tiltPoint.x,tiltPoint.y,tiltBounds);});},{passive:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerout',event=>{const target=event.target.closest?.('[data-tilt]');if(!target||target.contains(event.relatedTarget))return;if(event.relatedTarget&&target===tiltTarget&&insideTiltBounds(event.clientX,event.clientY,tiltBounds))return;resetPointerTilt(target);},{passive:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
if(!globalThis.__yuroSkip)try{window.addEventListener('blur',()=>resetPointerTilt(tiltTarget));
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('scroll',()=>resetPointerTilt(tiltTarget),{passive:true,capture:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const button=event.target.closest('.btn,.chip,.nav-item,.round-button');if(!button||button.disabled||reducedMotion())return;const r=button.getBoundingClientRect(),dot=document.createElement('span');dot.className='press-ripple';dot.setAttribute('aria-hidden','true');dot.style.setProperty('--x',`${event.detail?event.clientX-r.left:r.width/2}px`);dot.style.setProperty('--y',`${event.detail?event.clientY-r.top:r.height/2}px`);button.append(dot);setTimeout(()=>dot.remove(),650);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
if(!globalThis.__yuroSkip)try{if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px 35px 0px'});function observeNewTiles(){for(const tile of document.querySelectorAll('.anime-tile:not([data-observed]),.booster-panel:not([data-observed])')){tile.dataset.observed='1';if(reducedMotion())continue;tile.classList.add('scroll-reveal');observer.observe(tile);}}const mutation=new MutationObserver(observeNewTiles);mutation.observe($('viewRoot'),{childList:true,subtree:true});observeNewTiles();}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
function preparePackScene(){cancelPackScene();const dialog=$('packDialog');dialog.classList.add('staged');dialog.classList.remove('tearing');$('packStage').classList.remove('hidden');$('packStage').innerHTML=`<div class="pack-immersive-glow" aria-hidden="true"></div><div class="pack-tear-scene"><span class="pack-batch-label">${typeof packBatchCount!=='undefined'&&packBatchCount>1?`${packBatchCount} BOOSTERS · ${packBatchCount*5} CARTES`:'1 BOOSTER · 5 CARTES'}</span>${typeof openingPreviewHTML==='function'?openingPreviewHTML():''}<button id="tearPack" class="blue-booster-pack pack-to-open legendary-card ${typeof packOpeningId!=='undefined'&&packOpeningId==='halloween'?'halloween-multivers-pack':typeof packOpeningId!=='undefined'&&packOpeningId==='secret-dev'?'dev-secret-pack':typeof packOpeningId!=='undefined'&&packOpeningId==='eclipse'?'eclipse-pack':''}" data-tilt aria-label="Déchirer le booster : glisse sur la ligne ou clique pour ouvrir">${typeof openingPackHTML==='function'?openingPackHTML(typeof packOpeningId!=='undefined'?packOpeningId:'multivers'):'<span>YURO</span>'}<span class="tear-gesture" aria-hidden="true"><span class="tear-gesture-label">DÉCHIRE !</span><span class="tear-gesture-track"></span><span class="tear-gesture-hand">☝</span></span></button><p class="pack-tear-guide"><span>✂</span> Glisse sur la ligne ou clique sur le booster</p><span class="pack-tear-caption">Les deux gestes lancent la déchirure · Entrée fonctionne aussi</span></div>`;const pack=$('tearPack');let down=null,ignoreClick=false;pack.addEventListener('click',()=>{if(!ignoreClick)startPackScene();});pack.addEventListener('dragstart',event=>event.preventDefault());pack.addEventListener('pointerdown',event=>{event.preventDefault();const rect=pack.getBoundingClientRect();down={x:event.clientX,y:event.clientY,rect,seam:event.clientY<=rect.top+rect.height*.23};pack.setPointerCapture?.(event.pointerId);});pack.addEventListener('pointermove',event=>{if(!down||pack.disabled)return;if(!reducedMotion())applyPointerTilt(pack,event.clientX,event.clientY,down.rect);const dx=event.clientX-down.x,dy=event.clientY-down.y;if(Math.hypot(dx,dy)>12)ignoreClick=true;if(down.seam){pack.style.setProperty('--tear-direction',dx<0?-1:1);pack.style.setProperty('--rip-progress',Math.min(1,Math.abs(dx)/100));if(Math.abs(dx)>90){down=null;startPackScene();}}});const release=()=>{down=null;if(!pack.disabled)pack.style.setProperty('--rip-progress',0);setTimeout(()=>{ignoreClick=false;},0);};pack.addEventListener('pointerup',release);pack.addEventListener('pointercancel',release);}
function packOpeningCelebration(ids){const rarities=ids.map(id=>cardById(id)?.rarity);return rarities.some(r=>r==='Secret'||r==='Transcendant')?'royal':rarities.some(r=>['Légendaire','Mythique','Exclusive'].includes(r))?'lucky':'';}
function playPackOpeningCelebration(){const kind=packOpeningCelebration(currentPull);
 
 const pumpkin=typeof packOpeningId!=='undefined'&&packOpeningId==='hw26',dialog=$('packDialog');
 if(pumpkin){const terror=currentPull.some(id=>['Mythique','Secret','Transcendant'].includes(cardById(id)?.rarity));if(dialog)dialog.dataset.hwTerror=terror?'1':'';return terror;}
 if(!kind)return false;
 
 const stage=$('packStage'),pack=$('tearPack'),burst=document.createElement('div');burst.className='pf3 pf3-'+kind;burst.setAttribute('aria-hidden','true');
 burst.innerHTML='<i class="pf3-bloom"></i><i class="pf3-seam"></i>';setTimeout(()=>burst.remove(),1500);
 stage.append(burst);
 if(pack){const sr=stage.getBoundingClientRect(),pr=pack.getBoundingClientRect();burst.style.setProperty('--px',(pr.left+pr.width/2-sr.left)+'px');burst.style.setProperty('--py',(pr.top+pr.height*.45-sr.top)+'px');burst.style.setProperty('--pw',pr.width+'px');burst.style.setProperty('--ph',pr.height+'px');pack.classList.add('pf3-pack','pf3-pack-'+kind);setTimeout(()=>pack.classList.remove('pf3-pack','pf3-pack-'+kind),1500);}
 
 if(typeof playPackFortuneSound==='function')try{playPackFortuneSound(kind);}catch{}
 return false;}
function startPackScene(){const dialog=$('packDialog');if(dialog.classList.contains('tearing')||!dialog.classList.contains('staged'))return;dialog.classList.add('tearing');const fortune=playPackOpeningCelebration();if(fortune&&typeof playPackFortuneSound==='function')playPackFortuneSound(packOpeningCelebration(currentPull));if(typeof playPackTearSound==='function')playPackTearSound();$('tearPack').disabled=true;$('tearPack').style.setProperty('--rip-progress',1);const version=packSceneVersion;packSceneTimer=setTimeout(()=>{if(version!==packSceneVersion||!dialog.open)return;const emerging=dialog.querySelector?.('.pack-emerging-card'),from=emerging?.getBoundingClientRect();$('packStage').classList.add('hidden');dialog.classList.remove('staged','tearing');if(typeof beginPackReview==='function'){beginPackReview();const card=dialog.querySelector?.('#packCards .reveal-card');if(card&&from?.width&&!reducedMotion()&&card.animate){card.style.animation='none';card.style.transition='none';const to=card.getBoundingClientRect(),dx=from.left+from.width/2-to.left-to.width/2,dy=from.top+from.height/2-to.top-to.height/2;packFlow.busy=true;const animation=card.animate([{transform:`translate(${dx}px,${dy}px) scale(${from.width/to.width}) rotate(-5deg)`,opacity:1},{transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1}],{duration:850,easing:'cubic-bezier(.16,.8,.2,1)',fill:'both'});packFlow.animation=animation;animation.finished.then(()=>{if(packFlow.animation===animation){packFlow.animation=null;packFlow.busy=false;animation.cancel();card.style.removeProperty('animation');card.style.removeProperty('transition');card.classList.add('pack-arrived');}}).catch(()=>{});}}else $('keepCards').focus({preventScroll:true});},reducedMotion()?350:fortune?2600:1350);}
function cancelPackScene(){document.querySelectorAll('.pack-fortune').forEach(n=>n.remove());packSceneVersion++;clearTimeout(packSceneTimer);packSceneTimer=null;if(typeof cancelPackReview==='function')cancelPackReview();}
function cardRevealEffect(button,index){const card=cardById(currentPull[index]);if(['Commun','Rare','Épique'].includes(card?.rarity)&&typeof playRarityRevealSound==='function')playRarityRevealSound(card.rarity);if(['Légendaire','Mythique','Secret','Transcendant'].includes(card?.rarity)&&typeof playHighRarityRevealEffect==='function'){playHighRarityRevealEffect(button,card);return;}if(reducedMotion())return;if(typeof currentPull!=='undefined'&&index===currentPull.length-1){const burst=document.createElement('span');burst.className='final-card-burst';burst.setAttribute('aria-hidden','true');burst.innerHTML='<i></i><b>✦</b>';button.append(burst);button.animate?.([{scale:1},{scale:1.055,offset:.55},{scale:1}],{duration:650,easing:'cubic-bezier(.2,.8,.2,1)'});setTimeout(()=>burst.remove(),900);}const particle=document.createElement('span');particle.className='reveal-particles';particle.setAttribute('aria-hidden','true');particle.innerHTML=Array.from({length:12},(_,i)=>{const angle=i/12*Math.PI*2,radius=50+(i%3)*14;return `<i style="--px:${Math.cos(angle)*radius}px;--py:${Math.sin(angle)*radius}px"></i>`}).join('');button.append(particle);setTimeout(()=>particle.remove(),950);}
let statObserver;
if(!globalThis.__yuroSkip)try{statObserver=new MutationObserver(entries=>{for(const entry of entries){const el=entry.target.nodeType===3?entry.target.parentElement:entry.target;if(!el?.matches?.('.stat strong')||reducedMotion())continue;el.classList.remove('counter-bump');requestAnimationFrame(()=>el.classList.add('counter-bump'));}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
if(!globalThis.__yuroSkip)try{document.querySelectorAll('.stat strong').forEach(el=>statObserver.observe(el,{childList:true,characterData:true,subtree:true}));
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('dragstart',event=>{if(event.target.closest('.blue-booster-pack,.reveal-card'))event.preventDefault();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
let archiveCardSprings;
if(!globalThis.__yuroSkip)try{archiveCardSprings=new Map();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
let archiveCardFrame=0,archiveCardTime=0;
function queueArchiveCardMotion(target,x,y){let s=archiveCardSprings.get(target);if(!s){s={x:.5,y:.5,vx:0,vy:0,tx:x,ty:y,returning:false,timer:null};archiveCardSprings.set(target,s);}clearTimeout(s.timer);Object.assign(s,{tx:x,ty:y,returning:false});target.classList.add('archive-card-motion','is-tilt-active');if(!archiveCardFrame){archiveCardTime=0;archiveCardFrame=requestAnimationFrame(stepArchiveCardMotion);}}
function releaseArchiveCardMotion(target){const s=archiveCardSprings.get(target);if(!s)return;clearTimeout(s.timer);s.timer=setTimeout(()=>{s.returning=true;s.tx=.5;s.ty=.5;target.classList.remove('is-tilt-active');if(!archiveCardFrame){archiveCardTime=0;archiveCardFrame=requestAnimationFrame(stepArchiveCardMotion);}},500);}
function stepArchiveCardMotion(now){archiveCardFrame=0;const dt=archiveCardTime?Math.min(2,Math.max(.1,(now-archiveCardTime)/(1000/60))):1;archiveCardTime=now;let moving=false;for(const [target,s]of archiveCardSprings){if(!target.isConnected||reducedMotion()){clearTimeout(s.timer);archiveCardSprings.delete(target);target.classList.remove('archive-card-motion');continue;}const stiffness=s.returning?.01:.066,damping=s.returning?.06:.25;for(const axis of ['x','y']){const velocity=axis==='x'?'vx':'vy',goal=axis==='x'?s.tx:s.ty,delta=goal-s[axis];s[velocity]+=(stiffness*delta-damping*s[velocity])*dt;s[axis]+=s[velocity]*dt;}const x=Math.max(0,Math.min(1,s.x)),y=Math.max(0,Math.min(1,s.y));target.style.setProperty('--rx',((y*100-50)/3.5)+'deg');target.style.setProperty('--ry',(-(x*100-50)/3.5)+'deg');target.style.setProperty('--mx',(x*100)+'%');target.style.setProperty('--my',(y*100)+'%');target.style.setProperty('--background-x',(37+x*26)+'%');target.style.setProperty('--background-y',(33+y*34)+'%');target.style.setProperty('--pointer-from-center',String(Math.min(1,Math.hypot(x-.5,y-.5)*2)));target.style.setProperty('--foil-pointer-x',String(x));target.style.setProperty('--foil-pointer-y',String(y));const settled=Math.abs(s.x-s.tx)+Math.abs(s.y-s.ty)+Math.abs(s.vx)+Math.abs(s.vy)<.0003;if(!settled)moving=true;else if(s.returning){clearTimeout(s.timer);archiveCardSprings.delete(target);target.classList.remove('archive-card-motion');for(const key of ['--rx','--ry','--mx','--my','--background-x','--background-y','--pointer-from-center','--foil-pointer-x','--foil-pointer-y'])target.style.removeProperty(key);}}if(moving)archiveCardFrame=requestAnimationFrame(stepArchiveCardMotion);}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',()=>{document.documentElement.dataset.cardsPaused=document.hidden?'true':'false';if(!document.hidden)return;for(const target of [...archiveCardSprings.keys()]){clearCardTilt(target);target.classList.remove('archive-card-motion');for(const key of ['--background-x','--background-y'])target.style.removeProperty(key);}for(const target of [...cardTiltSprings.keys()])clearCardTilt(target);if(archiveCardFrame){cancelAnimationFrame(archiveCardFrame);archiveCardFrame=0;}if(cardSpringFrame){cancelAnimationFrame(cardSpringFrame);cardSpringFrame=0;}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"effects.js");}
/* sfx-palette.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(root){
 const UI_GAP=65;
 
 const N={D3:146.83,A3:220,D4:293.66,E4:329.63,Fs4:369.99,A4:440,B4:493.88,D5:587.33,E5:659.25,Fs5:739.99,A5:880,B5:987.77,D6:1174.66,E6:1318.51,Fs6:1479.98,A6:1760,B6:1975.53,D7:2349.32};
 let unlockedByGesture=false,lastUi=-1e9;const lastKind=Object.create(null);
 
 
 let warmed=false;
 const warm=()=>{if(warmed)return;warmed=true;const run=()=>{try{const ctx=audio();if(ctx)buffers(ctx);else warmed=false;}catch{}};if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:3000});else setTimeout(run,400);};
 const markUnlocked=()=>{unlockedByGesture=true;warm();};
 if(typeof document!=='undefined'&&document.addEventListener)['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,markUnlocked,{capture:true,passive:true}));
 function audioUnlocked(){if(unlockedByGesture)return true;const nav=typeof navigator!=='undefined'?navigator:null;if(!nav)return true; if(nav.userActivation)return !!nav.userActivation.hasBeenActive;return false;}

 
 const bufferCache=new WeakMap();
 function seeded(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296*2-1;};}
 function buffers(ctx){let b=bufferCache.get(ctx);if(b)return b;const sr=ctx.sampleRate,len=Math.floor(sr*1.5),make=fill=>{const buf=ctx.createBuffer(1,len,sr);fill(buf.getChannelData(0));return buf;};
  b={
   white:make(d=>{const r=seeded(11);for(let i=0;i<d.length;i++)d[i]=r();}),
   
   pink:make(d=>{const r=seeded(23);let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;for(let i=0;i<d.length;i++){const w=r();b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;b3=.8665*b3+w*.3104856;b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;d[i]=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.11;b6=w*.115926;}}),
   
   grain:make(d=>{const r=seeded(37);let env=0;for(let i=0;i<d.length;i++){if(r()>.9965)env=.6+.4*Math.abs(r());env*=.9935;d[i]=r()*(env+.04);}}),
   
   tear:make(d=>{const r=seeded(51);for(let i=0;i<d.length;i++){const t=i/sr;d[i]=r()*(.35+.65*Math.abs(Math.sin(t*137)*Math.sin(t*53)));}}),
  };bufferCache.set(ctx,b);return b;}

 
 const busCache=new WeakMap();
 function bus(ctx,dest){const key=dest||ctx.destination;let m=busCache.get(ctx);if(!m){m=new Map();busCache.set(ctx,m);}let input=m.get(key);if(input)return input;
  input=ctx.createGain();input.gain.value=.9;const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=8500;lp.Q.value=.5;
  input.connect(lp);lp.connect(key);
  m.set(key,input);return input;}

 
 function voice(ctx,out,t){const v={ctx,out,t,nodes:[],sources:[],tail:null,end:t};return v;}
 function keep(v,n){v.nodes.push(n);return n;}
 function run(v,src,start,stop,offset){src.start(start,offset||0);src.stop(stop);v.sources.push(src);if(stop>=v.end){v.end=stop;v.tail=src;}}
 function finish(v){const nodes=v.nodes;if(v.tail)v.tail.onended=()=>{for(const n of nodes){try{n.disconnect();}catch{}}nodes.length=0;};return Math.max(0,v.end-v.t);}
 function env(param,at,peak,attack,dur){param.setValueAtTime(.0001,at);param.exponentialRampToValueAtTime(Math.max(.0002,peak),at+attack);param.exponentialRampToValueAtTime(.0001,at+dur);}
 
 function noise(v,{at=0,dur,peak,attack=.004,buf='pink',type='bandpass',f0,f1,q=.9,offset}){const c=v.ctx,s=v.t+at,src=keep(v,c.createBufferSource()),f=keep(v,c.createBiquadFilter()),g=keep(v,c.createGain()),b=buffers(c)[buf];src.buffer=b;src.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,s);if(f1&&f1!==f0)f.frequency.exponentialRampToValueAtTime(f1,s+dur);env(g.gain,s,peak,Math.min(attack,dur*.6),dur);src.connect(f);f.connect(g);g.connect(v.out);const off=offset!=null?offset:((v.sources.length*0.137+at*3.1)%1);run(v,src,s,s+dur+.01,off);}
 
 function tone(v,{at=0,hz,to,dur,peak,attack=.004,type='sine',lp}){const c=v.ctx,s=v.t+at,o=keep(v,c.createOscillator()),g=keep(v,c.createGain());o.type=type;o.frequency.setValueAtTime(hz,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+dur);env(g.gain,s,peak,Math.min(attack,dur*.5),dur);let last=g;o.connect(g);if(lp){const f=keep(v,c.createBiquadFilter());f.type='lowpass';f.frequency.setValueAtTime(lp[0],s);f.frequency.exponentialRampToValueAtTime(lp[1]||lp[0],s+dur);g.connect(f);last=f;}last.connect(v.out);run(v,o,s,s+dur+.01);}
 
 function bell(v,at,hz,peak,dur){tone(v,{at,hz,dur,peak,attack:.003});tone(v,{at,hz:hz*2.76,dur:dur*.42,peak:peak*.2,attack:.002});tone(v,{at,hz:hz*5.4,dur:dur*.18,peak:peak*.07,attack:.001});}
 
 function pluck(v,at,hz,peak,dur){tone(v,{at,hz,dur,peak,attack:.002,type:'triangle',lp:[hz*7,hz*1.4]});tone(v,{at,hz:hz*2,dur:dur*.35,peak:peak*.25,attack:.002,type:'sine'});}
 
 function thump(v,at,hz,peak,dur){tone(v,{at,hz,to:hz*.48,dur,peak,attack:.003});noise(v,{at,dur:Math.min(.05,dur*.6),peak:peak*.55,type:'lowpass',f0:900,f1:300,q:.7,attack:.002});}
 
 function taiko(v,at,peak,dur=.42){tone(v,{at,hz:92,to:48,dur,peak,attack:.004});tone(v,{at,hz:184,to:90,dur:dur*.35,peak:peak*.28,attack:.003});noise(v,{at,dur:.09,peak:peak*.5,type:'lowpass',f0:700,f1:180,q:.6,attack:.002,buf:'white'});}
 
 function shimmer(v,at,dur,peak,from=5000,to=9000){noise(v,{at,dur,peak,attack:dur*.45,buf:'grain',type:'highpass',f0:from,f1:to,q:.5});}

 
 
 const DEFS={
  
  tab:{ui:true,label:'Onglet',play(v){noise(v,{dur:.018,peak:.16,type:'bandpass',f0:2600,q:1.4,attack:.001,buf:'white'});noise(v,{at:.024,dur:.022,peak:.11,type:'bandpass',f0:4200,f1:3000,q:1.2,attack:.001,buf:'white'});tone(v,{at:.022,hz:420,to:300,dur:.045,peak:.07,attack:.002});}},
  
  tap:{ui:true,label:'Bouton',play(v){noise(v,{dur:.022,peak:.11,type:'bandpass',f0:3200,f1:2400,q:1.1,attack:.001,buf:'white'});tone(v,{hz:1650,to:1400,dur:.03,peak:.018,attack:.001});}},
  
  tick:{ui:true,label:'Case / choix',play(v){noise(v,{dur:.014,peak:.08,type:'bandpass',f0:3800,q:1.6,attack:.001,buf:'white'});}},
  
  stamp:{ui:true,label:'Bouton principal',play(v){thump(v,0,165,.26,.1);noise(v,{at:.004,dur:.03,peak:.07,type:'bandpass',f0:1500,f1:900,q:1,attack:.002});}},
  
  'menu-open':{ui:true,label:'Ouverture de fenêtre',play(v){noise(v,{dur:.2,peak:.09,attack:.11,type:'bandpass',f0:650,f1:2400,q:.8});noise(v,{at:.17,dur:.02,peak:.05,type:'bandpass',f0:3000,q:1.4,attack:.001,buf:'white'});}},
  
  'menu-close':{ui:true,label:'Fermeture',play(v){noise(v,{dur:.12,peak:.06,attack:.03,type:'bandpass',f0:2000,f1:700,q:.8});}},
  
  success:{ui:true,label:'Succès',play(v){bell(v,0,N.A5,.085,.42);bell(v,.075,N.D6,.08,.5);}},
  
  error:{ui:true,label:'Erreur',play(v){tone(v,{hz:196,to:170,dur:.13,peak:.17,attack:.004,lp:[900,400]});tone(v,{at:.085,hz:147,to:128,dur:.16,peak:.15,attack:.004,lp:[800,350]});noise(v,{dur:.04,peak:.05,type:'lowpass',f0:600,q:.7,attack:.002});}},
  
  favorite:{ui:true,label:'Favori',play(v,o={}){const off=o.off;tone(v,{hz:off?900:480,to:off?430:1050,dur:.075,peak:.14,attack:.003});noise(v,{dur:.012,peak:.05,type:'highpass',f0:3000,q:.7,attack:.001,buf:'white'});if(!off)bell(v,.05,N.D6,.022,.18);}},
  
  coins:{ui:true,label:'Pièces (ki, vente)',play(v){[[0,N.E6*2,.05],[.05,N.B6,.045],[.095,N.D7,.04]].forEach(([at,hz,p])=>{tone(v,{at,hz,dur:.09,peak:p,attack:.001});tone(v,{at,hz:hz*1.51,dur:.05,peak:p*.4,attack:.001});noise(v,{at,dur:.012,peak:.04,type:'highpass',f0:6000,q:.7,attack:.001,buf:'white'});});}},
  
  purchase:{ui:true,label:'Achat',play(v){[[0,N.B6,.045],[.045,N.E6*2,.04]].forEach(([at,hz,p])=>{tone(v,{at,hz,dur:.08,peak:p,attack:.001});noise(v,{at,dur:.012,peak:.035,type:'highpass',f0:6000,q:.7,attack:.001,buf:'white'});});thump(v,.1,160,.22,.1);}},
  
  reward:{ui:true,label:'Récompense',play(v){[[0,N.B6,.04],[.045,N.D7,.035]].forEach(([at,hz,p])=>tone(v,{at,hz,dur:.08,peak:p,attack:.001}));bell(v,.08,N.D6,.07,.38);bell(v,.15,N.A6,.05,.36);}},
  
  upgrade:{ui:true,label:'Amélioration',play(v){[N.D5,N.E5,N.Fs5,N.A5,N.B5,N.D6].forEach((hz,i)=>bell(v,i*.045,hz,.05+i*.004,.26));shimmer(v,.05,.3,.035,4500,9000);}},
  
   
  'market-alert':{label:'Alerte marché',play(v){bell(v,0,N.E6,.06,.28);bell(v,.11,N.A6,.07,.5);}},
  notify:{ui:true,label:'Notification',play(v){noise(v,{dur:.06,peak:.04,attack:.03,type:'bandpass',f0:1200,f1:2200,q:.8});bell(v,.03,N.A5,.045,.34);}},
  
  'hover-pack':{label:'Survol de booster',play(v){shimmer(v,0,.2,.018,5500,8500);bell(v,.06,N.A6,.008,.2);}},
  
  'hover-tile':{label:'Survol du récapitulatif',play(v){noise(v,{dur:.012,peak:.025,type:'bandpass',f0:4200,q:1.4,attack:.001,buf:'white'});}},
  
  'card-pick':{ui:true,label:'Choix du booster',play(v){noise(v,{dur:.08,peak:.08,attack:.02,type:'bandpass',f0:1400,f1:2600,q:.9});noise(v,{at:.07,dur:.018,peak:.07,type:'bandpass',f0:3400,q:1.4,attack:.001,buf:'white'});}},
  
  'pack-open':{ui:true,label:'Ouvrir un booster',play(v){noise(v,{dur:.24,peak:.16,attack:.02,buf:'grain',type:'bandpass',f0:2800,f1:4200,q:.8});thump(v,0,150,.16,.09);}},
  
  tear:{label:'Déchirure',play(v){noise(v,{dur:.46,peak:.18,attack:.05,buf:'tear',type:'bandpass',f0:2300,f1:5200,q:.75});noise(v,{at:.02,dur:.4,peak:.08,attack:.05,buf:'grain',type:'highpass',f0:3500,f1:6000,q:.6});noise(v,{at:.42,dur:.08,peak:.07,type:'bandpass',f0:1200,f1:600,q:.8});}},
  
  'card-slide':{label:'Carte qui glisse',play(v){noise(v,{dur:.1,peak:.14,attack:.012,type:'bandpass',f0:1800,f1:600,q:.65});}},
  
  page:{label:'Page tournée',play(v){noise(v,{dur:.13,peak:.08,attack:.05,type:'bandpass',f0:1100,f1:3000,q:.8});noise(v,{at:.11,dur:.02,peak:.04,type:'bandpass',f0:2600,q:1.3,attack:.001,buf:'white'});}},
  
  'pack-summary':{label:'Récapitulatif du booster',play(v){[N.D5,N.Fs5,N.A5,N.D6].forEach((hz,i)=>bell(v,i*.08,hz,.05,i===3?.55:.32));}},
  
  'fortune-lucky':{label:'Annonce SSR / UR',play(v){shimmer(v,0,.5,.05,3500,8000);[N.A5,N.D6,N.Fs6].forEach((hz,i)=>bell(v,.18+i*.07,hz,.045,.4));}},
  'fortune-royal':{label:'Annonce LR / TRS',play(v){taiko(v,0,.24,.5);shimmer(v,.05,.6,.06,3000,8500);[N.D5,N.A5,N.D6,N.A6].forEach((hz,i)=>bell(v,.25+i*.08,hz,.05,.5));}},
  
  'reveal-c':{label:'Révélation C',play(v){noise(v,{dur:.02,peak:.06,type:'bandpass',f0:2400,q:1.2,attack:.001,buf:'white'});tone(v,{hz:N.D5,dur:.12,peak:.025,attack:.003});}},
  'reveal-r':{label:'Révélation R',play(v){bell(v,0,N.A5,.06,.42);}},
  'reveal-sr':{label:'Révélation SR',play(v){bell(v,0,N.A5,.06,.4);bell(v,.07,N.D6,.06,.5);}},
  'reveal-ssr':{label:'Révélation SSR',play(v){pluck(v,0,N.D4,.09,.6);[N.D6,N.Fs6,N.A6].forEach((hz,i)=>bell(v,.04+i*.06,hz,.055,.75));shimmer(v,.05,.55,.035);}},
  'reveal-ur':{label:'Révélation UR',play(v){pluck(v,0,N.D4,.11,.8);pluck(v,.05,N.A4,.07,.7);[N.D5,N.A5,N.D6,N.Fs6,N.A6].forEach((hz,i)=>bell(v,.06+i*.055,hz,.05,.85));shimmer(v,.05,.7,.045);}},
  'reveal-lr':{label:'Révélation LR',play(v){taiko(v,0,.32,.55);tone(v,{hz:N.D3,dur:1.1,peak:.05,attack:.02});tone(v,{hz:N.D3*2.76,dur:.6,peak:.015,attack:.01});[N.D5,N.E5,N.Fs5,N.A5,N.B5,N.D6,N.Fs6,N.A6].forEach((hz,i)=>bell(v,.08+i*.045,hz,.045,.7));shimmer(v,.1,.8,.05);}},
  'reveal-trs':{label:'Révélation TRS',play(v){shimmer(v,0,.32,.05,2500,9000);taiko(v,.3,.32,.55);tone(v,{at:.3,hz:N.D4,dur:1.3,peak:.035,attack:.08});tone(v,{at:.3,hz:N.A4,dur:1.3,peak:.028,attack:.08});[N.A5,N.B5,N.D6,N.E6,N.Fs6,N.A6,N.B6,N.D7].forEach((hz,i)=>bell(v,.36+i*.04,hz,.042,.75));shimmer(v,.38,.9,.05);}},
  
  'pack-light':{label:'Sachet · lumière',play(v,o={}){const t=Math.max(0,Math.min(4,Number(o.tier)||0));noise(v,{dur:.5+t*.06,peak:.12+t*.012,attack:.16,type:'bandpass',f0:700,f1:3600+t*500,q:.7});shimmer(v,.08,.42+t*.08,.026+t*.006,4200,9200);if(t>=3)tone(v,{hz:t>=4?N.D3:N.D4,dur:.9,peak:.04,attack:.08});}},
  
  'pack-chime':{label:'Sachet · carillon',play(v,o={}){const t=Math.max(0,Math.min(4,Number(o.tier)||0)),sets=[[N.A5],[N.A5,N.D6],[N.Fs5,N.A5,N.D6],[N.D5,N.A5,N.D6,N.Fs6],[N.D5,N.Fs5,N.A5,N.D6,N.A6]];
   if(t>=4)taiko(v,0,.22,.45);sets[t].forEach((hz,i)=>bell(v,(t>=4?.06:0)+i*.06,hz,.05-i*.003,.55+t*.08));}},
  
  'pack-cards':{label:'Sachet · cartes qui sortent',play(v,o={}){const n=Math.max(1,Math.min(5,Number(o.n)||4));for(let i=0;i<n;i++)noise(v,{at:i*.045,dur:.11,peak:.11-i*.012,attack:.02,type:'bandpass',f0:900+i*160,f1:2600+i*220,q:.8});noise(v,{at:.02,dur:.3,peak:.035,attack:.08,buf:'grain',type:'highpass',f0:3000,f1:5200,q:.6});}},
  
  'tear-snap':{label:'Sachet · arrachage',play(v){noise(v,{dur:.07,peak:.2,attack:.002,buf:'tear',type:'bandpass',f0:3400,f1:1500,q:.9});noise(v,{at:.004,dur:.035,peak:.1,type:'highpass',f0:5200,f1:6500,q:.7,attack:.001,buf:'white'});thump(v,.01,170,.11,.07);}},
  'pack-settle':{label:'Sachet · paquet posé',play(v){thump(v,0,190,.2,.07);noise(v,{dur:.035,peak:.08,type:'bandpass',f0:1700,f1:1100,q:1,attack:.002});noise(v,{at:.012,dur:.02,peak:.04,type:'bandpass',f0:3600,q:1.3,attack:.001,buf:'white'});}},
  
  win:{label:'Victoire',play(v){[N.D5,N.E5,N.A5,N.B5].forEach((hz,i)=>pluck(v,i*.085,hz,.09,.32));bell(v,.36,N.D6,.08,.7);bell(v,.36,N.A6,.04,.6);}},
  loss:{label:'Défaite',play(v){pluck(v,0,N.A4,.1,.4);pluck(v,.16,N.Fs4,.09,.45);pluck(v,.34,N.D4,.09,.55);}},
 };
 
 
 const LEVEL={'tab':1.21,'tap':1.65,'tick':2.33,'stamp':0.74,'menu-open':3.93,'menu-close':4.67,'success':0.66,'error':0.71,'favorite':0.66,'coins':1.06,'purchase':0.86,'reward':0.82,'upgrade':0.86,'notify':0.86,'market-alert':0.9,'hover-pack':1.45,'hover-tile':3.12,'card-pick':4.55,'pack-open':1.34,'tear':1.17,'card-slide':3.38,'page':4.00,'pack-summary':0.95,'fortune-lucky':1.08,'fortune-royal':1.12,'reveal-c':1.44,'reveal-r':0.74,'reveal-sr':0.79,'reveal-ssr':0.78,'reveal-ur':0.75,'reveal-lr':1.24,'reveal-trs':1.23,'pack-light':1.10,'pack-chime':0.85,'pack-cards':1.6,'tear-snap':1.1,'pack-settle':1.3,'win':0.72,'loss':0.63};
 
 const ORDER=['tab','tap','tick','stamp','menu-open','menu-close','success','error','favorite','coins','purchase','reward','upgrade','notify','hover-pack','hover-tile','card-pick','pack-open','tear','card-slide','page','pack-summary','fortune-lucky','fortune-royal','reveal-c','reveal-r','reveal-sr','reveal-ssr','reveal-ur','reveal-lr','reveal-trs','pack-light','pack-chime','pack-cards','tear-snap','pack-settle','win','loss'];
 const REVEAL={Commun:'reveal-c',Rare:'reveal-r','Épique':'reveal-sr','Légendaire':'reveal-ssr',Mythique:'reveal-ur',Exclusive:'reveal-ur',Secret:'reveal-lr',Transcendant:'reveal-trs'};

 function leveled(ctx,dest,kind,at){const g=ctx.createGain();g.gain.value=LEVEL[kind]||1;g.connect(bus(ctx,dest));const v=voice(ctx,g,at);keep(v,g);return v;}
 function render(ctx,dest,kind,opts={},at){const def=DEFS[kind];if(!def)return 0;const v=leveled(ctx,dest,kind,at!=null?at:ctx.currentTime+.005);def.play(v,opts);return finish(v);}
 function now(){return Date.now();}
 function audio(){return typeof gameAudio==='function'?gameAudio():null;}
 function play(kind,opts={}){const def=DEFS[kind];if(!def)return false;const t=now();if(def.ui){if(t-lastUi<UI_GAP)return false;}else if(t-(lastKind[kind]||-1e9)<UI_GAP)return false;const ctx=audio();if(!ctx)return false;if(def.ui)lastUi=t;else lastKind[kind]=t;try{render(ctx,null,kind,opts,ctx.currentTime+.005+(opts.delay||0));return true;}catch{return false;}}
 
 
 function start(kind,opts={}){const def=DEFS[kind];if(!def)return null;const t=now();if(t-(lastKind[kind]||-1e9)<UI_GAP)return null;const ctx=audio();if(!ctx)return null;lastKind[kind]=t;
  try{const v=leveled(ctx,null,kind,ctx.currentTime+.005+(opts.delay||0));def.play(v,opts);finish(v);let off=false;
   return {stop(){if(off)return;off=true;try{const n=ctx.currentTime,g=v.out.gain;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(0,n+.03);for(const s of v.sources){try{s.stop(n+.04);}catch{}}}catch{}}};}catch{return null;}}
 
 function renderDrumroll(ctx,dest,impact,rarity,at){const start=at!=null?at:ctx.currentTime,v=leveled(ctx,dest,'fortune-royal',start);for(let p=0;p<impact-.09;){const k=p/impact;taiko(v,p,.04+k*.1,.16);p+=.16-k*.1;}const d=finish(v),kind=REVEAL[rarity]||'reveal-lr',r=leveled(ctx,dest,kind,start+impact);DEFS[kind].play(r);const d2=finish(r);const all=[...v.sources,...r.sources];return{duration:Math.max(d,impact+d2),stop(){for(const s of all){try{s.stop();}catch{}}}};}
 function drumroll(impact=2.1,rarity='Secret'){const ctx=audio();if(!ctx)return null;try{return renderDrumroll(ctx,null,impact,rarity).stop;}catch{return null;}}
 function revealKind(rarity){return REVEAL[rarity]||'reveal-c';}
 
 function noiseBuffer(ctx,name='white'){return buffers(ctx)[name];}

 
 
 function tearLoop(){const ctx=audio();if(!ctx)return null;try{const v=leveled(ctx,null,'tear',ctx.currentTime+.005),c=ctx,src=keep(v,c.createBufferSource()),f=keep(v,c.createBiquadFilter()),g=keep(v,c.createGain()),f2=keep(v,c.createBiquadFilter()),g2=keep(v,c.createGain());
  src.buffer=buffers(c).tear;src.loop=true;f.type='bandpass';f.Q.value=.75;f.frequency.value=2200;g.gain.value=.0001;src.connect(f);f.connect(g);g.connect(v.out);
  const gr=c.createBufferSource();keep(v,gr);gr.buffer=buffers(c).grain;gr.loop=true;f2.type='highpass';f2.frequency.value=3600;f2.Q.value=.6;g2.gain.value=.0001;gr.connect(f2);f2.connect(g2);g2.connect(v.out);
  const t0=c.currentTime+.005;src.start(t0,Math.random());gr.start(t0,Math.random());let off=false;
  return {set(speed){if(off)return;const s=Math.max(0,Math.min(2.5,Number(speed)||0)),n=c.currentTime;g.gain.setTargetAtTime(Math.max(.0001,Math.min(.2,s*.13)),n,.03);g2.gain.setTargetAtTime(Math.max(.0001,Math.min(.07,s*.045)),n,.03);f.frequency.setTargetAtTime(1700+s*1500,n,.04);},
   stop(){if(off)return;off=true;try{const n=c.currentTime;for(const x of [g.gain,g2.gain]){x.cancelScheduledValues(n);x.setValueAtTime(x.value,n);x.linearRampToValueAtTime(0,n+.04);}src.stop(n+.05);gr.stop(n+.05);src.onended=()=>{for(const x of v.nodes){try{x.disconnect();}catch{}}v.nodes.length=0;};}catch{}}};}catch{return null;}}
 play.tearLoop=tearLoop;play.render=render;play.start=start;play.renderDrumroll=renderDrumroll;play.drumroll=drumroll;play.revealKind=revealKind;play.noiseBuffer=noiseBuffer;play.unlocked=audioUnlocked;
 play.kinds=ORDER.slice();play.isUi=kind=>!!DEFS[kind]?.ui;play.label=kind=>DEFS[kind]?.label||kind;play.gap=UI_GAP;play._reset=()=>{lastUi=-1e9;for(const k in lastKind)delete lastKind[k];};
 root.yuroSfx=play;root.yuroAudioUnlocked=audioUnlocked;
})(typeof globalThis!=='undefined'?globalThis:window);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"sfx-palette.js");}
/* audio.js */
globalThis.__yuroSkip=0;
let cardAudioContext=null;
function playCardSwitchSound(){if(typeof yuroSfx==='function')yuroSfx('card-slide');}
function updateSoundButton(){const button=$('soundToggle');if(!button)return;button.setAttribute('aria-pressed',String(state.sound));button.setAttribute('aria-label',state.sound?'Couper les sons de cartes':'Activer les sons de cartes');button.innerHTML=`<span aria-hidden="true">${state.sound?'♪':'♩'}</span><span>${state.sound?'Son activé':'Son coupé'}</span>`;}
if(!globalThis.__yuroSkip)try{$('soundToggle')?.addEventListener('click',()=>{state.sound=!state.sound;save();updateSoundButton();if(state.sound)playCardSwitchSound();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"audio.js");}
if(!globalThis.__yuroSkip)try{updateSoundButton();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"audio.js");}
function playSecretRevealSound(){if(typeof yuroSfx==='function')yuroSfx('reveal-lr');}
function gameAudio(){if(!state.sound||document.hidden)return null; if(typeof yuroAudioUnlocked==='function'&&!yuroAudioUnlocked())return null;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return null;cardAudioContext||=new Audio();if(cardAudioContext.state==='suspended')cardAudioContext.resume().catch(()=>{});return cardAudioContext;}catch{return null;}}
function gameNoise(audio,seconds,frequency,volume,tear=false){const at=audio.currentTime,shared=typeof yuroSfx==='function'?yuroSfx.noiseBuffer(audio,tear?'tear':'white'):null,buffer=shared||audio.createBuffer(1,Math.ceil(audio.sampleRate*seconds),audio.sampleRate);if(!shared){const data=buffer.getChannelData(0);for(let i=0;i<data.length;i++){const t=i/audio.sampleRate;data[i]=(Math.random()*2-1)*(tear?(.35+.65*Math.abs(Math.sin(t*137)*Math.sin(t*53))):1);}}const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();source.buffer=buffer;source.loop=!!shared;filter.type='bandpass';filter.frequency.setValueAtTime(frequency,at);filter.frequency.exponentialRampToValueAtTime(frequency*.45,at+seconds);filter.Q.value=.65;gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(volume,at+.012);gain.gain.exponentialRampToValueAtTime(.0001,at+seconds);source.connect(filter);filter.connect(gain);gain.connect(audio.destination);source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();};source.start();source.stop(at+seconds+.01);}
function playBattleHitSound(skill=false){const audio=gameAudio();if(!audio)return;try{gameNoise(audio,skill?.22:.12,skill?1900:1050,skill?.16:.12);const osc=audio.createOscillator(),gain=audio.createGain(),at=audio.currentTime;osc.type='triangle';osc.frequency.setValueAtTime(skill?145:110,at);osc.frequency.exponentialRampToValueAtTime(45,at+.16);gain.gain.setValueAtTime(.1,at);gain.gain.exponentialRampToValueAtTime(.0001,at+.2);osc.connect(gain);gain.connect(audio.destination);osc.onended=()=>{osc.disconnect();gain.disconnect();};osc.start();osc.stop(at+.21);}catch{}}
function playPackTearSound(){if(typeof yuroSfx==='function')yuroSfx('tear');}
function playRareCardRevealSound(){if(typeof yuroSfx==='function')yuroSfx('reveal-sr');}
let soundedBattleImpacts;
if(!globalThis.__yuroSkip)try{soundedBattleImpacts=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"audio.js");}
function cueBattleImpactSound(impact){if(!impact||soundedBattleImpacts.has(impact))return;soundedBattleImpacts.add(impact);const skill=impact.action==='skill',delay=reducedMotion()?0:(skill?990:420)/(storySpeed||1); const ownSfx=skill&&(!!impact.higDomain||(typeof pkHas==='function'&&(()=>{try{return pkHas(impact);}catch{return false;}})()));if(impact.damage>0&&!ownSfx)setTimeout(()=>{if(view==='combat'&&storyImpact===impact)playBattleHitSound(skill);},delay);if(impact.counter>0||impact.counters?.length)setTimeout(()=>{if(view==='combat'&&storyImpact===impact)playBattleHitSound(false);},reducedMotion()?0:(skill?1580:1020)/(storySpeed||1));}
function playRarityRevealSound(rarity,delay=0){if(typeof yuroSfx==='function')yuroSfx(yuroSfx.revealKind(rarity),{delay});}
function playPrestigeRevealSound(rarity){if(!['Légendaire','Mythique'].includes(rarity))return;playRarityRevealSound(rarity,typeof reducedMotion==='function'&&reducedMotion()?0:.28);}
function playSuppliedRevealSound(){playRarityRevealSound('Rare');}
let ariseVoiceAudio=null,ariseVoiceBuffer=null,ariseVoiceLoading=null,ariseVoiceSource=null;
let voicedAriseImpacts;
if(!globalThis.__yuroSkip)try{voicedAriseImpacts=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"audio.js");}
function prepareAriseVoice(){if(ariseVoiceLoading)return ariseVoiceLoading;const audio=gameAudio();if(!audio?.decodeAudioData||typeof fetch!=='function')return Promise.resolve(null);ariseVoiceLoading=fetch('assets/jinwoo-arise-vo.mp3').then(r=>{if(!r.ok)throw Error('Arise audio');return r.arrayBuffer();}).then(data=>audio.decodeAudioData(data)).then(buffer=>ariseVoiceBuffer=buffer).catch(()=>{ariseVoiceLoading=null;return null;});return ariseVoiceLoading;}
function stopAriseVoice(){try{ariseVoiceSource?.stop();}catch{}ariseVoiceSource=null;ariseVoiceAudio?.pause();}
function playAriseVoice(impact){if(!impact||voicedAriseImpacts.has(impact)||!state.sound||document.hidden)return;voicedAriseImpacts.add(impact);const audio=gameAudio();stopAriseVoice();if(audio?.createBufferSource&&ariseVoiceBuffer){const start=()=>{if(!state.sound||document.hidden)return;try{const source=audio.createBufferSource(),gain=audio.createGain();source.buffer=ariseVoiceBuffer;gain.gain.value=1;source.connect(gain);gain.connect(audio.destination);source.onended=()=>{source.disconnect();gain.disconnect();};ariseVoiceSource=source;source.start();if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(source,gain);}catch{}};if(audio.state==='suspended')audio.resume().then(start).catch(()=>{});else start();return;}try{const Player=window.Audio||globalThis.Audio;ariseVoiceAudio??=new Player('assets/jinwoo-arise-vo.mp3');ariseVoiceAudio.preload='auto';ariseVoiceAudio.currentTime=0;ariseVoiceAudio.volume=1;ariseVoiceAudio.play().catch(()=>{voicedAriseImpacts.delete(impact);});}catch{voicedAriseImpacts.delete(impact);}}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAriseVoice();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"audio.js");}
function unlockAriseVoice(event){const b=event.target?.closest?.('[data-story-action="skill"],[data-infinity-action="skill"]');if(b&&!b.disabled){gameAudio();prepareAriseVoice();}}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',unlockAriseVoice,{capture:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"audio.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' ')unlockAriseVoice(event);},{capture:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"audio.js");}
function playPackFortuneSound(kind){if(typeof yuroSfx==='function')yuroSfx(kind==='royal'?'fortune-royal':'fortune-lucky');}
/* sound-volume.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 const KEY='yuro-volume';let vol=1;try{const v=parseFloat(localStorage.getItem(KEY));if(v>=0&&v<=1)vol=v;}catch{}
 let master=null;
 const hook=ctx=>{if(!ctx||ctx.__yv)return ctx;try{const real=ctx.destination;master=ctx.createGain();master.__yvMaster=true;master.gain.value=vol;master.connect(real);Object.defineProperty(ctx,'destination',{configurable:true,get:()=>master});ctx.__yv=true;}catch{}return ctx;};
 
 const masters=new Set();
 try{const AD=window.AudioDestinationNode,oc=AudioNode.prototype.connect;if(AD&&oc)AudioNode.prototype.connect=function(dest,...rest){if(dest instanceof AD&&!this.__yvMaster){const ctx=dest.context;let m=ctx.__yvGain;if(!m){m=ctx.__yvGain=ctx.createGain();m.__yvMaster=true;m.gain.value=vol;oc.call(m,dest);masters.add(new WeakRef(m));}return oc.call(this,m,...rest);}return oc.call(this,dest,...rest);};}catch{}
 if(typeof gameAudio==='function'){const og=gameAudio;gameAudio=function(){return hook(og.apply(this,arguments));};}
 
 const d=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'volume'),els=new Set();
 if(d&&d.set){Object.defineProperty(HTMLMediaElement.prototype,'volume',{configurable:true,get(){return this.__yvWant??d.get.call(this);},set(v){this.__yvWant=v;els.add(new WeakRef(this));d.set.call(this,Math.max(0,Math.min(1,v*vol)));}});
  const op=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(this.__yvWant===undefined)this.volume=d.get.call(this);return op.apply(this,arguments);};}
 function set(v){vol=Math.max(0,Math.min(1,v));try{localStorage.setItem(KEY,String(vol));}catch{}for(const g of [master,...[...masters].map(r=>r.deref())]){if(!g)continue;try{g.gain.setTargetAtTime(vol,g.context.currentTime,.03);}catch{g.gain.value=vol;}}
  for(const r of els){const e=r.deref();if(!e){els.delete(r);continue;}try{d.set.call(e,Math.max(0,Math.min(1,(e.__yvWant??1)*vol)));}catch{}}
  document.querySelectorAll('.yv-wrap').forEach(paint);}
 window.yuroVolume={get:()=>vol,set};
 const ICO=v=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>${v>0?'<path d="M16 9a4 4 0 0 1 0 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>':''}${v>.5?'<path d="M18.5 6.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>':''}${v===0?'<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>':''}</svg>`;
 function paint(w){const b=w.querySelector('.yv-btn'),r=w.querySelector('input');const pct=Math.round(vol*100);if(b){b.innerHTML=ICO(vol)+'<span>'+pct+' %</span>';b.title='Volume : '+pct+' %';}if(r&&document.activeElement!==r)r.value=pct;}
 const css=document.createElement('style');css.textContent=`.yv-wrap{position:relative;display:inline-flex;align-items:center}.yv-btn{display:inline-flex;align-items:center;gap:6px}.yv-btn svg{width:16px;height:16px}
.yv-pop{position:fixed;z-index:2147483000;display:none;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(10,12,20,.96);box-shadow:0 0 0 1px rgba(255,255,255,.18),0 10px 30px rgba(0,0,0,.6);white-space:nowrap;font:700 12px Arial,sans-serif;color:#dfe6f2}
.yv-wrap.open .yv-pop{display:flex}.yv-pop svg{width:18px;height:18px;display:block}.yv-pop input{width:150px;accent-color:#b98cff}.yv-pop button{all:unset;cursor:pointer;opacity:.8}.yv-pop button:hover{opacity:1}`;document.head.appendChild(css);
 function mount(){document.querySelectorAll('#viewRoot .story-battle>header').forEach(h=>{if(h.querySelector('.yv-wrap'))return;const w=document.createElement('div');w.className='yv-wrap';
  w.innerHTML='<button type="button" class="btn ghost small yv-btn" aria-label="Volume du son"></button><div class="yv-pop" role="dialog" aria-label="Volume"><button type="button" data-yv="0" aria-label="Couper le son">'+ICO(0)+'</button><input type="range" min="0" max="100" step="5" aria-label="Volume"><button type="button" data-yv="1" aria-label="Volume maximum">100 %</button></div>';
  const fs=h.querySelector('[data-combat-fullscreen]');if(fs)fs.after(w);else h.prepend(w);paint(w);
  w.querySelector('.yv-btn').addEventListener('click',e=>{e.stopPropagation();const r=e.currentTarget.getBoundingClientRect(),pop=w.querySelector('.yv-pop');pop.style.left=Math.max(6,r.left)+'px';pop.style.top=(r.bottom+6)+'px';w.classList.toggle('open');});
  w.querySelector('input').addEventListener('input',e=>{if(!state.sound&&+e.target.value>0){state.sound=true;try{save();}catch{}}set(+e.target.value/100);});
  w.querySelectorAll('[data-yv]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();set(+b.dataset.yv);}));
  w.querySelector('.yv-pop').addEventListener('click',e=>e.stopPropagation());});}
 document.addEventListener('click',e=>{if(!e.target.closest?.('.yv-wrap'))document.querySelectorAll('.yv-wrap.open').forEach(w=>w.classList.remove('open'));});
 new MutationObserver(mount).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});mount();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"sound-volume.js");}
/* pack-flow.js */
globalThis.__yuroSkip=0;
const packSummaryPageSize=10;
let packSummaryPage=0;
function packSummaryPageIndices(){return packSummaryOrder().slice(packSummaryPage*packSummaryPageSize,(packSummaryPage+1)*packSummaryPageSize);}
let packFlow;
if(!globalThis.__yuroSkip)try{packFlow={phase:'sealed',index:0,revealed:new Set(),fresh:[],busy:false,timer:null};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
function mysteryRarity(card){return ['Mythique','Secret','Transcendant'].includes(card.rarity);}
function initializePackReview(fresh){if($("openAnotherPack"))$("openAnotherPack").hidden=true;if($('packSummaryPager'))$('packSummaryPager').hidden=true;packSummaryPage=0;cancelPackReview();packFlow={phase:'sealed',index:0,revealed:new Set(currentPull.map((id,i)=>mysteryRarity(cardById(id))?-1:i).filter(i=>i>=0)),fresh:[...fresh],busy:false,timer:null};$('packDialog').classList.remove('review-active','summary-active');$('packReviewControls').hidden=true;$('packCards').innerHTML='';}
function cancelPackReview(){ $('packDialog').classList.remove('rarity-tinted');$('packDialog').style.removeProperty('--pack-reveal-tint');if(typeof clearSecretRevealEffects==='function')clearSecretRevealEffects();packFlow.animation?.cancel();packFlow.animation=null;clearTimeout(packFlow.timer);packFlow.timer=null;packFlow.busy=false;}
function pullPresentationHTML(index,position=index){const base=cardById(currentPull[index]),actual=base?.rarity==='Transcendant'?{...base,transcendentEdition:typeof transcendentPullNumbers!=='undefined'?transcendentPullNumbers.get(index):null}:base,decoy=packDecoyCard(index),c=decoy||actual,shown=!!decoy||packFlow.revealed.has(index);return `<button class="reveal-card ${shown?'revealed':'big-pull-hidden'} ${mysteryRarity(c)?'high-rarity':''} ${index===currentPull.length-1?'final-pull':''}" data-reveal="${index}" data-tilt style="--r:${c.color};--card-border-paint:${cardRarityPaint(c.rarity)};--i:${position%5}" aria-label="${shown?escapeHTML(c.name)+', '+c.rarity:'Carte mystère '+c.rarity+' : touche pour révéler'}" aria-pressed="${shown}"><span class="reveal-inner"><span class="reveal-back" aria-hidden="${shown}"><span class="yuro-card-back-art"><img src="assets/card-back-yuro-v5.svg" alt="Dos de carte YURO" decoding="async" draggable="false"></span></span><span class="reveal-front anime-card-frame shiny-v" aria-hidden="${!shown}">${cardFrontHTML(c)}${!decoy&&packFlow.fresh[index]?'<span class="new-label">NOUVEAU</span>':''}</span></span></button>`;}
function openingPreviewHTML(){const c=cardById(currentPull[0]);if(!c)return '';return `<div class="pack-emerging-card" style="--r:${c.color}" aria-hidden="true"><img draggable="false" src="${mysteryRarity(c)?'assets/card-back-yuro-v5.svg':escapeHTML(c.image)}" class="${mysteryRarity(c)?'emerging-yuro-back':''}" alt=""></div>`;}
function beginPackReview(){packFlow.phase='review';packFlow.index=0;renderPackReview();}
function updatePackReviewLabels(){const summary=packFlow.phase==='summary';if(summary){$('packTitle').textContent='Ton tirage · les plus rares en premier.';const hidden=currentPull.filter((_,i)=>!packFlow.revealed.has(i)).length;$('revealHint').textContent=hidden?`${hidden} carte${hidden>1?'s':''} mystère${hidden>1?'s':''} : clique dessus pour ${hidden>1?'les révéler':'la révéler'}.`:`Tes ${currentPull.length} cartes sont enregistrées dans ta collection.`;return;}const decoy=packDecoyCard(packFlow.index),c=decoy||cardById(currentPull[packFlow.index]),shown=!!decoy||packFlow.revealed.has(packFlow.index);if(['Mythique','Secret'].includes(c.rarity)&&packFlow.busy&&!reducedMotion()){$('packTitle').textContent='Une énergie se réveille…';$('revealHint').textContent='La rareté se dévoile';if($('packReviewHint'))$('packReviewHint').textContent='Révélation en cours…';return;}$('packTitle').textContent=shown?c.name:packFlow.index===currentPull.length-1?'Le meilleur pour la fin… touche pour révéler':'Carte mystère… touche pour la révéler';$('revealHint').innerHTML=shown?`<span class="review-rarity-chip" data-rarity="${c.rarity}" style="--r:${c.color}">${c.rarity}</span><span>${escapeHTML(c.series)}</span>`:packFlow.index===currentPull.length-1?'<span>La meilleure carte de cette ouverture.</span>':'<span>Une carte attend d’être révélée.</span>';if($('packReviewHint'))$('packReviewHint').textContent=shown?'Touche ou glisse pour continuer':'Touche la carte pour la révéler';}
let packSummaryOrderKey='',packSummaryOrderMemo=[],packSummaryRenderToken=0;
function packSummaryOrder(){const key=currentPull.join(',');if(key!==packSummaryOrderKey){const ranks=['Commun','Rare','Épique','Légendaire','Mythique','Secret','Exclusive','Transcendant'],rank=currentPull.map(id=>ranks.indexOf(cardById(id)?.rarity));packSummaryOrderMemo=currentPull.map((_,i)=>i).sort((a,b)=>rank[b]-rank[a]||a-b);packSummaryOrderKey=key;}return packSummaryOrderMemo.slice();}
function renderPackReview(){const dialog=$('packDialog'),summary=packFlow.phase==='summary';if($('openAnotherPack'))$('openAnotherPack').hidden=!summary;if(!summary&&typeof preloadCardArt==='function')preloadCardArt(currentPull.slice(packFlow.index,packFlow.index+3).map(cardById));dialog.classList.remove('staged','tearing');dialog.classList.toggle('even-pull',currentPull.length%2===0);dialog.classList.toggle('review-active',!summary);dialog.classList.toggle('summary-active',summary);$('packStage').classList.add('hidden');$('packReviewControls').hidden=summary;const renderToken=++packSummaryRenderToken;if(summary){
const list=packSummaryPageIndices(),first=list.length>6?4:list.length;$('packCards').innerHTML=list.slice(0,first).map((i,position)=>pullPresentationHTML(i,position)).join('');const addSummaryChunk=from=>requestAnimationFrame(()=>setTimeout(()=>{if(renderToken!==packSummaryRenderToken||packFlow.phase!=='summary'||!$('packDialog').open)return;const to=Math.min(list.length,from+3);$('packCards').insertAdjacentHTML('beforeend',list.slice(from,to).map((i,k)=>pullPresentationHTML(i,from+k)).join(''));if(to<list.length)addSummaryChunk(to);else if(typeof updatePackPresentation==='function')updatePackPresentation();},0));if(first<list.length)addSummaryChunk(first);}else $('packCards').innerHTML=pullPresentationHTML(packFlow.index);const progressStart=Math.floor(packFlow.index/5)*5;$('packProgress').innerHTML=currentPull.slice(progressStart,progressStart+5).map((_,offset)=>{const i=progressStart+offset;return`<span class="${i===packFlow.index?'current':i<packFlow.index?'seen':''}" ${i===packFlow.index?'aria-current="step"':''}></span>`;}).join('');$('packProgress').setAttribute('aria-label',`Carte ${packFlow.index+1} sur ${currentPull.length}`);if($('packCounter'))$('packCounter').textContent=`${packFlow.index+1} / ${currentPull.length}`;updatePackReviewLabels();renderPackSummaryPager(summary);if(typeof restorePackEnergy==='function')restorePackEnergy();if(!summary)document.querySelector(`[data-reveal="${packFlow.index}"]`)?.focus({preventScroll:true});else{dialog.scrollTop=0;$('returnBoosterTab').focus({preventScroll:true});}}
function showPackSummary(){packSummaryPage=0;cancelPackReview();currentPull.forEach((id,i)=>{if(!mysteryRarity(cardById(id)))packFlow.revealed.add(i);});packFlow.phase='summary';renderPackReview();}
function packReviewRevealReady(){if($('packDialog').querySelector('.cosmic-reveal-scene')){packFlow.timer=setTimeout(packReviewRevealReady,120);return;}packFlow.busy=false;packFlow.timer=null;$('packDialog').classList.remove('energy-info-pending');updatePackReviewLabels();if(typeof restorePackEnergy==='function')restorePackEnergy();}
function interactWithPull(index){if(packFlow.phase==='sealed'||packFlow.busy||!$('packDialog').open)return; const now=performance.now();if(now-(packFlow.lastAct||0)<350)return;packFlow.lastAct=now;if(!packFlow.revealed.has(index)){const candidate=cardById(currentPull[index]);packFlow.secretSuspenseIndex=null;packFlow.rarityUpgradeIndex=null;if(typeof playCardSwitchSound==='function')playCardSwitchSound();packFlow.revealed.add(index);packFlow.busy=true;reveal(index);updatePackReviewLabels();packFlow.timer=setTimeout(packReviewRevealReady,typeof highRarityRevealDuration==='function'?highRarityRevealDuration(cardById(currentPull[index])):reducedMotion()?0:680);return;}if(typeof clearSecretRevealEffects==='function')clearSecretRevealEffects();if(packFlow.phase==='review')advancePackReview(1);}
async function advancePackReview(direction=1){if(packFlow.busy||packFlow.phase!=='review')return;if(typeof clearSecretRevealEffects==='function')clearSecretRevealEffects();const flow=packFlow;const target=flow.index+direction;if(target<0)return;if(typeof playCardSwitchSound==='function')playCardSwitchSound();const card=document.querySelector(`[data-reveal="${flow.index}"]`);if(!reducedMotion()&&card?.animate){flow.busy=true;const animation=card.animate([{opacity:1,translate:'0 0',rotate:'0deg',scale:1},{opacity:0,translate:`${-direction*110}px -22px`,rotate:`${-direction*14}deg`,scale:.88}],{duration:230,easing:'cubic-bezier(.4,0,.7,.3)',fill:'forwards'});flow.animation=animation;try{await animation.finished;}catch{return;}if(packFlow!==flow||flow.phase!=='review'||!$('packDialog').open)return;flow.animation=null;flow.busy=false;}if(target>=currentPull.length){showPackSummary();return;}flow.index=target;$('packCards').setAttribute('data-direction',String(direction));renderPackReview();}
let packSwipe=null,suppressPackClick=false;
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const card=event.target.closest('[data-reveal]');if(!card||!$('packDialog').open)return;event.preventDefault();event.stopImmediatePropagation();if(suppressPackClick)return;interactWithPull(Number(card.dataset.reveal));},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
if(!globalThis.__yuroSkip)try{$('skipPackReview').addEventListener('click',showPackSummary);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
if(!globalThis.__yuroSkip)try{$('packCards').addEventListener('pointerdown',event=>{if(packFlow.phase!=='review')return;packSwipe={x:event.clientX,y:event.clientY,index:packFlow.index};});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
if(!globalThis.__yuroSkip)try{$('packCards').addEventListener('pointerup',event=>{if(!packSwipe)return;const swipe=packSwipe;packSwipe=null;if(Math.abs(event.clientX-swipe.x)<55||Math.abs(event.clientX-swipe.x)<Math.abs(event.clientY-swipe.y))return;suppressPackClick=true;interactWithPull(swipe.index);setTimeout(()=>{suppressPackClick=false;},250);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
if(!globalThis.__yuroSkip)try{$('packCards').addEventListener('pointercancel',()=>{packSwipe=null;});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
if(!globalThis.__yuroSkip)try{$('packDialog').addEventListener('keydown',event=>{if(packFlow.phase!=='review'||packFlow.busy)return;if(event.key==='ArrowRight'){event.preventDefault();interactWithPull(packFlow.index);}else if(event.key==='ArrowLeft'&&packFlow.index>0){event.preventDefault();advancePackReview(-1);}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
function packDecoyCard(){return null;}
function renderPackSummaryPager(summary){let p=$('packSummaryPager');if(!p){p=document.createElement('nav');p.id='packSummaryPager';p.setAttribute('aria-label','Pages du récapitulatif');$('packCards').after(p);}p.hidden=!summary||currentPull.length<=packSummaryPageSize;if(p.hidden){p.innerHTML='';return;}const pages=Math.ceil(currentPull.length/packSummaryPageSize);p.innerHTML='<button class="btn ghost small" data-summary-page="-1" '+(packSummaryPage===0?'disabled':'')+'>← Précédentes</button><span>'+(packSummaryPage*packSummaryPageSize+1)+'–'+Math.min(currentPull.length,(packSummaryPage+1)*packSummaryPageSize)+' / '+currentPull.length+' cartes</span><button class="btn ghost small" data-summary-page="1" '+(packSummaryPage===pages-1?'disabled':'')+'>Suivantes →</button>';}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest('[data-summary-page]');if(!b||b.disabled||packFlow.phase!=='summary')return;packSummaryPage=Math.max(0,Math.min(Math.ceil(currentPull.length/packSummaryPageSize)-1,packSummaryPage+Number(b.dataset.summaryPage)));cancelPackReview();renderPackReview();$('packSummaryPager').scrollIntoView({block:'nearest'});});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
if(!globalThis.__yuroSkip)try{$('openAnotherPack')?.addEventListener('click',async()=>{if(packFlow.phase!=='summary')return;const id=packOpeningId;closeDialog('packDialog');if(typeof getBoosterDefinition==='function'&&getBoosterDefinition(id))selectedBoosterId=id;boosterSelected=true;await switchView('boosters');if(typeof focusBoosterCheckout==='function')focusBoosterCheckout();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof document.getElementById!=='function'||typeof document.addEventListener!=='function')return;
 const warm=new Map();
 function warmUrl(url){if(!url||warm.has(url))return;const im=new Image();im.decoding='async';im.src=url;warm.set(url,im);if(im.decode)im.decode().catch(()=>{});while(warm.size>40)warm.delete(warm.keys().next().value);}
 function warmPull(){try{for(const id of (Array.isArray(currentPull)?currentPull:[])){const c=cardById(id);if(c&&c.image)warmUrl(typeof cardArtSource==='function'?cardArtSource(c.image):c.image);}}catch{}}
 if(typeof initializePackReview==='function'){const base=initializePackReview;initializePackReview=function(){const r=base.apply(this,arguments);warmPull();return r;};}
 const decodeFaces=root=>{for(const img of root.querySelectorAll('.reveal-front img:not([data-pv-dec])')){img.setAttribute('data-pv-dec',''); if(img.closest('.summary-card-art'))continue;img.decoding='async';if(img.decode)img.decode().catch(()=>{});}};
 const bind=()=>{const box=document.getElementById('packCards');if(!box||box.dataset.pvDecode)return;box.dataset.pvDecode='1';new MutationObserver(()=>decodeFaces(box)).observe(box,{childList:true,subtree:true});};
 bind();document.addEventListener('DOMContentLoaded',bind);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
const PACK_HIGH_RANKS=['Mythique','Secret','Exclusive','Transcendant'];
function packNextHighIndex(from){for(let i=from+1;i<currentPull.length;i++)if(PACK_HIGH_RANKS.includes(cardById(currentPull[i])?.rarity))return i;return -1;}
function skipToNextHighPull(){if(packFlow.phase!=='review'||packFlow.busy||!$('packDialog').open||typeof packOpeningId!=='undefined'&&packOpeningId==='prestige')return;if(typeof clearSecretRevealEffects==='function')clearSecretRevealEffects();
 const next=packNextHighIndex(packFlow.index);if(next<0){showPackSummary();return;}
 for(let i=packFlow.index;i<next;i++)if(!mysteryRarity(cardById(currentPull[i])))packFlow.revealed.add(i);
 if(typeof playCardSwitchSound==='function')playCardSwitchSound();packFlow.index=next;$('packCards').setAttribute('data-direction','1');renderPackReview();}
if(!globalThis.__yuroSkip)try{(function(){const skip=$('skipPackReview');if(!skip||$('skipToHighPull'))return;const b=document.createElement('button');b.id='skipToHighPull';b.type='button';b.hidden=true;b.className='btn ghost small';b.textContent='» Prochaine UR+';b.title='Passe directement à la prochaine carte UR ou plus rare';skip.before(b);b.addEventListener('click',skipToNextHighPull);})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
function syncSkipToHighPull(){const b=$('skipToHighPull');if(b)b.hidden=!(packFlow.phase==='review'&&!(typeof packOpeningId!=='undefined'&&packOpeningId==='prestige')&&packNextHighIndex(packFlow.index)>=0);}
if(!globalThis.__yuroSkip)try{{const base=renderPackReview;renderPackReview=function(){const r=base.apply(this,arguments);syncSkipToHighPull();return r;};}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
if(!globalThis.__yuroSkip)try{{const base=initializePackReview;initializePackReview=function(){const r=base.apply(this,arguments);syncSkipToHighPull();return r;};}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
if(!globalThis.__yuroSkip)try{if(typeof MutationObserver!=='undefined'&&$('packCards'))new MutationObserver(syncSkipToHighPull).observe($('packCards'),{childList:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-flow.js");}
/* global-adapted.js */
globalThis.__yuroSkip=0;
let topButton;
if(!globalThis.__yuroSkip)try{topButton=document.getElementById('backToTop');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"global-adapted.js");}
if(!globalThis.__yuroSkip)try{if(topButton){let topFrame=0;const updateTopButton=()=>{topFrame=0;const h=window.scrollY<600;if(topButton.hidden!==h)topButton.hidden=h;};window.addEventListener('scroll',()=>{if(!topFrame)topFrame=requestAnimationFrame(updateTopButton);},{passive:true});topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:reducedMotion()?'auto':'smooth'}));requestAnimationFrame(updateTopButton);}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"global-adapted.js");}
/* discord-account.js */
globalThis.__yuroSkip=0;
let discordAccount={configured:false,user:null,loaded:false,failed:false};
function renderDiscordButton(){const b=$('discordAccountButton');if(!b)return;const user=discordAccount.user;const p=readPlayerProfile(),name=user?(String(p.name||'').trim()||String(user.name||'').trim()||'Joueur'):'Mon profil',avatar=p.avatar||user?.avatar;b.innerHTML=`<span class="header-avatar">${avatar?`<img src="${escapeHTML(avatar)}" alt="" draggable="false">`:escapeHTML(name.slice(0,1).toUpperCase())}</span><span class="account-label"><small>${developerMode?'ATELIER · DÉVELOPPEUR':user?.isAdmin?'ADMINISTRATEUR':'COLLECTIONNEUR'}</small><strong>${escapeHTML(name)}</strong></span><span class="profile-chevron" aria-hidden="true">⌄</span>`;b.setAttribute('aria-label',user?'Ouvrir mon profil : '+name:'Se connecter avec Discord');}
function renderDiscordDialog(message=''){const root=$('discordAccountContent');if(!root)return;const user=discordAccount.user;root.innerHTML=user?`${user.avatar?`<img class="account-avatar" src="${escapeHTML(user.avatar)}" alt="" draggable="false">`:''}<span class="eyebrow">COMPTE DISCORD CONNECTÉ</span><h2 id="discordAccountHeading">${escapeHTML(user.name)}</h2><p>Ton profil Discord est connecté à YURO.</p><p class="account-status-note">Retrouve les options de sauvegarde en ligne dans Mon profil. Ta progression locale reste disponible.</p><button class="btn ghost account-logout" id="discordLogout">Déconnecter Discord</button>`:`<span class="eyebrow">TON PROFIL · TON UNIVERS</span><h2 id="discordAccountHeading">Entre avec Discord<span>.</span></h2><p>Connecte ton profil pour afficher ton nom et ton avatar Discord. Seule ton identité publique est demandée.</p>${message?`<p role="status">${escapeHTML(message)}</p>`:''}${!discordAccount.loaded?'<p role="status">Vérification de la connexion…</p>':discordAccount.failed?'<p role="status">Connexion indisponible. Réessaie dans un instant.</p>':discordAccount.configured?'<a class="discord-primary" href="/api/auth/discord/start" target="_top">Continuer avec Discord →</a>':'<p role="status">La connexion Discord attend l’activation par le propriétaire du site.</p>'}<p class="account-status-note">La progression reste sauvegardée sur cet appareil. Aucun accès à tes messages ou serveurs n’est demandé.</p>`;}
function syncDiscordAvatar(){try{const avatar=discordAccount.user?.avatar;if(!avatar||typeof readPlayerProfile!=='function'||typeof playerProfileKey!=='function')return;const p=readPlayerProfile();const automatic=!p.avatar||(typeof discordAvatarURL==='function'&&discordAvatarURL(p.avatar));if(!automatic||p.avatar===avatar)return;p.avatar=avatar;localStorage.setItem(playerProfileKey(),JSON.stringify(p));if(typeof queueCloudSave==='function')queueCloudSave();}catch{}}
async function loadDiscordAccount(){try{const response=await fetch('/api/auth/discord/status',{cache:'no-store',credentials:'same-origin'});if(!response.ok)throw Error();const result=await response.json();discordAccount={configured:!!result.configured,user:result.user||null,loaded:true,failed:false};}catch{discordAccount={configured:false,user:null,loaded:true,failed:true};}syncDiscordAvatar();renderDiscordButton();if(typeof loadCloudSaveStatus==='function')loadCloudSaveStatus();if(view==='profile')renderProfile();if($('discordAccountDialog').open)renderDiscordDialog();}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async event=>{const b=event.target.closest('button');if(!b)return;if(b.id==='discordAccountButton'){ if(!discordAccount.user&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){location.assign('/connexion');return;} requestAnimationFrame(()=>setTimeout(()=>switchView('profile'),0));}else if(b.id==='discordLogout'){b.disabled=true;try{if(typeof flushCloudSave==='function')await flushCloudSave();const response=await fetch('/api/auth/discord/logout',{method:'POST',credentials:'same-origin'});if(!response.ok)throw Error();discordAccount.user=null;renderDiscordButton();renderDiscordDialog();location.assign('/connexion');}catch{b.disabled=false;notify('Déconnexion impossible, réessaie.');}}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"discord-account.js");}
if(!globalThis.__yuroSkip)try{$('discordAccountDialog').addEventListener('cancel',event=>{event.preventDefault();closeDialog('discordAccountDialog');});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"discord-account.js");}
if(!globalThis.__yuroSkip)try{loadDiscordAccount().then(()=>{const url=new URL(location.href),result=url.searchParams.get('discord');if(!result)return;url.searchParams.delete('discord');history.replaceState(null,'',url.pathname+url.search+url.hash);if(result==='connected'&&discordAccount.user)notify('Bienvenue '+discordAccount.user.name+' !');else{const messages={'not-configured':'La connexion Discord doit être activée par le propriétaire.','cancelled':'Connexion annulée. Tu peux réessayer quand tu veux.','invalid-state':'Cette demande a expiré. Recommence la connexion.','failed':'Discord n’a pas pu être connecté. Réessaie dans un instant.'};renderDiscordDialog(messages[result]||'Connexion non terminée.');showDialog('discordAccountDialog');}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"discord-account.js");}
/* economy.js */
globalThis.__yuroSkip=0;
let economySettings={prices:{},minRatio:.5,maxRatio:1.5,drops:{}},economyLoaded=false,economyFlight=null,economyError='';
const MARKET_PRICE_FACTOR=1.5,MARKET_PRICE_MAX=1000000;
let economyBase;
if(!globalThis.__yuroSkip)try{economyBase=Object.fromEntries(Object.entries({Commun:20,Rare:100,'Épique':500,'Légendaire':2000,Mythique:8000,Secret:32000}).map(([k,v])=>[k,Math.round(v*MARKET_PRICE_FACTOR)]));
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"economy.js");}
if(!globalThis.__yuroSkip)try{economyBase.Transcendant=50000000;
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"economy.js");}
const PRESTIGE_MARKET_FACTOR=2,PRESTIGE_MARKET_MIN={Secret:100000};
function prestigeMarketBounds(b,card){ if(b.min===b.max)return b;return {recommended:Math.min(b.max,Math.round(b.recommended*PRESTIGE_MARKET_FACTOR)),min:b.min,max:b.max};}
function cardMarketBounds(c){if(c.catalogKey==='infinity-black-freezer'||c.key==='key:infinity-black-freezer')return {recommended:300000,min:300000,max:300000};const key=marketCardKey(c),base=economyBase[c.rarity]||128000,floor=Math.ceil(base*.4),ceiling=Math.floor(base*3),recommended=Math.max(floor,Math.min(ceiling,(economySettings.prices[key]?Math.round(economySettings.prices[key]*MARKET_PRICE_FACTOR):0)||economySettings.dynamic?.[key]||base)); return {recommended,min:1,max:MARKET_PRICE_MAX};}
function marketDemandInfo(){return null;}
function marketDemandTag(c){const d=marketDemandInfo(c);return d?`<span class="mk-demand is-${d.cls}">${d.label}</span>`:'';}
function applyEconomy(s){for(const id of ['multivers','eclipse']){const w=s.drops?.[id];if(w&&w.Transcendant===undefined){const r=id==='multivers'?'Commun':'Épique';w[r]=Math.max(0,(w[r]||0)-.00001);w.Transcendant=.00001;}}economySettings=s;for(const p of packs)if(s.drops[p.id])Object.assign(p.weights,s.drops[p.id]);Object.assign(rarityWeights,packs[0].weights);marketPriceCache.clear();economyLoaded=true;if(typeof economyLoadedAt!=='undefined')economyLoadedAt=Date.now();}
async function loadEconomy(){if(economyFlight)return economyFlight;economyFlight=(async()=>{try{const r=await fetch('/api/economy',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(12000)}),data=await r.json();if(!r.ok)throw Error(data.error||'Réglages indisponibles');applyEconomy(data.settings);economyError='';return true;}catch(e){economyError=e.message;return false;}finally{economyFlight=null;}})();return economyFlight;}
function adminEconomyHTML(){return `<section class="admin-settings"><span class="eyebrow">ÉCONOMIE PARTAGÉE</span><h3>Prix du marché & taux des boosters</h3><p>Ces réglages s’appliquent à tous les joueurs après enregistrement. La revente immédiate reste volontairement faible.</p><p role="status">${escapeHTML(economyError||(!economyLoaded?'Chargement des réglages…':''))}</p>${!economyLoaded?'<button class="btn ghost" data-economy-refresh>Réessayer</button>':`<form id="economyForm" class="admin-form"><!-- 20/11 · plus de prix minimum / maximum : réglages gardés tels quels mais sans effet --><input type="hidden" name="minRatio" value="${economySettings.minRatio*100}"><input type="hidden" name="maxRatio" value="${economySettings.maxRatio*100}"><h3>Prix recommandé par carte</h3><p>Laisse vide pour la cote de la rareté (la même pour toutes les cartes de cette rareté). Un prix rempli ici la remplace.</p><label>Rechercher une carte<input id="economySearch" type="search" placeholder="Nom ou animé…"></label><div class="economy-cards">${(typeof releasedCatalog!=='undefined'?releasedCatalog:cards).map(c=>`<label data-economy-name="${escapeHTML(normalize(c.name+' '+c.series))}"><span>${escapeHTML(c.name)} <small>${escapeHTML(c.series)} · ${c.rarity}</small></span><input aria-label="Prix recommandé de ${escapeHTML(c.name)}" data-economy-price="${escapeHTML(marketCardKey(c))}" type="number" min="10" max="1000000" step="1" value="${economySettings.prices[marketCardKey(c)]||''}" placeholder="auto · ${cardMarketBounds(c).recommended}"><span>ki</span></label>`).join('')}</div><h3>Probabilités par carte tirée</h3><p>Total obligatoire : 100 % pour chaque booster. Si une rareté manque au catalogue, sa probabilité rejoint la plus basse rareté disponible.</p>${packs.map(p=>`<fieldset class="economy-drops"><legend>${p.name}</legend>${Object.keys(rarityColors).filter(r=>r!=='Exclusive').map(r=>`<label>${r}<input type="number" min="0" max="100" step="0.00001" required data-economy-pack="${p.id}" data-economy-rarity="${r}" value="${p.weights[r]}" ${r==='Transcendant'||p.id==='eclipse'&&['Commun','Rare'].includes(r)?'readonly':''}></label>`).join('')}<output data-economy-total="${p.id}">Total : ${Object.values(p.weights).reduce((n,v)=>n+v,0)} %</output></fieldset>`).join('')}<button class="btn primary" type="submit">Enregistrer pour tous les joueurs</button><p id="economyStatus" role="status"></p></form>`}</section>`;}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(e.target.id==='economySearch'){document.querySelectorAll('[data-economy-name]').forEach(row=>row.hidden=!row.dataset.economyName.includes(normalize(e.target.value)));}if(e.target.dataset.economyPack){const id=e.target.dataset.economyPack,total=[...document.querySelectorAll(`[data-economy-pack="${id}"]`)].reduce((n,i)=>n+Number(i.value),0);document.querySelector(`[data-economy-total="${id}"]`).textContent='Total : '+Number(total.toFixed(5))+' %';}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"economy.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{if(e.target.closest('[data-economy-refresh]')){await loadEconomy();if(view==='admin')renderAdmin();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"economy.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('submit',async e=>{if(e.target.id!=='economyForm')return;e.preventDefault();const button=e.target.querySelector('[type=submit]');button.disabled=true;const status=$('economyStatus');try{const s=structuredClone(economySettings),form=new FormData(e.target);s.minRatio=Number(form.get('minRatio'))/100;s.maxRatio=Number(form.get('maxRatio'))/100;for(const i of e.target.querySelectorAll('[data-economy-price]')){ if(String(i.value).trim()==='')delete s.prices[i.dataset.economyPrice];else s.prices[i.dataset.economyPrice]=Number(i.value);}delete s.dynamic;for(const p of packs){s.drops[p.id]={};for(const i of e.target.querySelectorAll(`[data-economy-pack="${p.id}"]`))s.drops[p.id][i.dataset.economyRarity]=Number(i.value);if(Math.abs(Object.values(s.drops[p.id]).reduce((n,v)=>n+v,0)-100)>.00001)throw Error(p.name+' : le total doit être égal à 100 %.');}const r=await fetch('/api/economy',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({settings:s})}),data=await r.json();if(!r.ok)throw Error(data.error);applyEconomy(data.settings);status.textContent='✓ Prix, bornes et taux enregistrés.';}catch(error){status.textContent=error.message;}finally{button.disabled=false;}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"economy.js");}
const openBoosterWithSettings=openPack;
let openingSettings=false;
let economyLoadedAt=0;
if(!globalThis.__yuroSkip)try{openPack=async function(...args){if(openingSettings||$('packDialog').open)return;openingSettings=true;try{if(!economyLoaded&&!await loadEconomy()){notify('Impossible de vérifier les taux des boosters. Réessaie dans un instant.');return;}if(Date.now()-economyLoadedAt>=300000)loadEconomy();openBoosterWithSettings(...args);}finally{openingSettings=false;}};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"economy.js");}
if(!globalThis.__yuroSkip)try{loadEconomy().then(()=>{if(view==='admin'&&adminUI.tab==='economy')renderAdmin();if(view==='boosters')renderBoosters();if(view==='market'&&marketUI.data)renderMarket();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"economy.js");}
let liveEconomySignature='';
let liveEconomyAt=0;
async function refreshLiveEconomy(force=false){if(document.hidden||!['boosters','market','admin'].includes(typeof view==='string'?view:''))return;if(!force&&Date.now()-Math.max(liveEconomyAt,typeof economyLoadedAt==='number'?economyLoadedAt:0)<120000)return;liveEconomyAt=Date.now();const before=JSON.stringify(economySettings);if(!await loadEconomy())return;const after=JSON.stringify(economySettings);if(before===after)return;if(view==='boosters'&&!$('packDialog').open)renderBoosters();if(view==='market'&&marketUI.data){const field=$('marketSellPrice'),card=marketCatalog().find(c=>c.index===marketUI.sell);if(field&&card){const b=cardMarketBounds(card);field.min=b.min;field.max=b.max;const note=document.querySelector('[data-market-bounds]');if(note)note.textContent='';}else if(!['INPUT','SELECT','TEXTAREA'].includes(document.activeElement?.tagName))renderMarket();}}
if(!globalThis.__yuroSkip)try{setInterval(refreshLiveEconomy,15000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"economy.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshLiveEconomy();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"economy.js");}
/* tower.js */
globalThis.__yuroSkip=0;
let infinityPre=null;
let infinityMirror=null,infinityMirrorPost=null,infinityHold=null;
const infinityUI={data:null,loading:false,busy:false,error:'',confirmClose:false,query:'',limit:24,showLobby:false,loadedAt:0,draft:null,slot:0,rarity:'Toutes'};
async function infinityRequest(body){const r=await fetch('/api/tower',{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(15000)}),data=await r.json();if(!r.ok||data.error)throw Error(data.error||'Le château est indisponible.');return data;}
async function loadInfinity(force=false){if(infinityUI.loading||infinityUI.busy)return;if(typeof infinityPending!=='undefined'&&infinityPending.actions.length){await infinityFlush();if(infinityPending.actions.length)return;}if(!force&&infinityUI.data&&Date.now()-infinityUI.loadedAt<30000)return;infinityUI.loading=true;infinityUI.error='';if(view==='admin'&&adminUI.tab==='infinity')renderAdmin();else if(view==='combat'&&storyMode==='infinity')renderInfinity();try{const snapshot=await infinityRequest();applyInfinitySnapshot(snapshot);infinityUI.error=''; if(Array.isArray(snapshot?.lrCards)&&snapshot.lrCards.length){infinityLrNotify(snapshot.lrCards);if(snapshot.saveChanged&&!developerMode){try{sessionStorage.setItem('yuro-combat-mode','infinity');}catch{}try{await cloudReplaceAndReload(await cloudApi('/api/save'),{explicit:true});}catch{}}}}catch(e){infinityUI.error=e.message;}finally{infinityUI.loading=false;if(view==='combat'&&storyMode==='infinity')renderInfinity();if(view==='admin'&&adminUI.tab==='infinity')renderAdmin();}}
function infinityRewardHTML(){const R=towerRewardCard,card=cards.find(c=>c.catalogKey===R.catalogKey||(c.rarity==='Exclusive'&&String(c.name||'').trim().toLowerCase()===R.name.toLowerCase())),name=escapeHTML(card?.name||R.name);return `<article class="infinity-reward">${card?`<button class="infinity-reward-card portrait-card anime-card-frame" data-card="${card.id}" aria-label="Voir la fiche de ${name}">${cardFrontHTML(card)}</button>`:`<span class="infinity-reward-card portrait-card anime-card-frame">${cardFrontHTML(R)}</span>`}<div><span class="eyebrow">TROPHÉE DE SAISON · TOP 3</span><h3>${name}</h3><p>Trois places au sommet. Une carte exclusive à rareté verte.</p>${card?`<button class="btn ghost small" data-card="${card.id}">Découvrir la carte ↗</button>`:'<small>Carte attribuée à la clôture de la saison.</small>'}</div></article>`;}
function infinityLadderHTML(){const d=infinityUI.data;return `<aside class="infinity-panel infinity-ladder" id="infinity-ladder"><header><div><h2>Classement de saison</h2></div><button class="btn ghost small" data-infinity-refresh aria-label="Actualiser le classement" ${infinityUI.loading?'disabled':''}>↻</button></header><p>La plus haute chambre vaincue compte. À égalité, le premier à l’avoir atteinte passe devant.</p>${d?.players?.length?d.players.slice(0,10).map(p=>`<article class="infinity-rank ${p.mine?'mine':''} ${p.rank<=3?'top top-'+p.rank:''}"><b>${p.rank}</b>${infinityPlayerAvatarHTML(p)}<strong>${escapeHTML(infinityPlayerProfile(p).name)}</strong><span><small>chambre</small> ${p.best}</span></article>`).join(''):`<p class="infinity-empty">${infinityUI.loading?'Chargement du classement…':'Gravis la première chambre pour entrer dans le classement.'}</p>`}${infinityRewardHTML()}${d?.awards?.length?`<h3>Récompenses distribuées</h3>${d.awards.map(w=>`<p>${escapeHTML(w.name)}, ${w.rank}<sup>e</sup></p>`).join('')}`:''}</aside>`;}
function infinityUnitHTML(u,enemy=false){return `<article class="infinity-unit ${u.hp===0?'defeated':''}" style="--unit-color:${rarityColors[u.rarity]||'#b993ff'}"><img src="${escapeHTML(u.image)}" alt="${escapeHTML(u.name)}"><strong>${escapeHTML(u.name)}</strong><small>${escapeHTML(u.rarity)} · ⚔ ${u.attack}</small><div class="infinity-hp" role="progressbar" aria-label="PV de ${escapeHTML(u.name)}" aria-valuemin="0" aria-valuemax="${u.maxHp}" aria-valuenow="${u.hp}"><i style="width:${u.hp/u.maxHp*100}%"></i></div><span>${u.hp} / ${u.maxHp} PV</span></article>`;}
const infinityPlayback={active:0,auto:false,timer:null,animationTimer:null,animating:false,target:0};
function infinityResultHTML(b){const won=b.result==='won';return `<section class="story-end-screen ${won?'won':'lost'}"><div class="story-result-rays" aria-hidden="true"></div><div class="story-end-panel"><div class="story-result-trophy" aria-hidden="true">${storyResultEmblem(won)}</div><h2 id="storyResultTitle">${won?'VICTOIRE':'DÉFAITE'}</h2><p class="combat-result-message">${won?'Une nouvelle porte s’ouvre. Poursuis ton ascension.':'Le château ne t’a pas vaincu pour toujours. Reviens plus fort.'}</p><span class="story-result-chapter">CHÂTEAU DE L’INFINI · CHAMBRE ${b.room}</span><div class="story-result-stars">${[1,2,3].map(n=>`<span class="${won&&n<=b.players.filter(u=>u.hp>0).length?'lit':''}">★</span>`).join('')}</div><div class="story-result-numbers"><div><strong>${b.players.filter(u=>u.hp>0).length}/${b.players.length}</strong><span>cartes debout</span></div><div><strong>${Math.max(1,b.turn-1)}</strong><span>tour${Math.max(1,b.turn-1)>1?'s':''}</span></div><div><strong>${Math.max(infinityUI.data?.me?.best||0,won&&Number.isInteger(b.room)?b.room:0)}</strong><span>record</span></div></div><div class="story-result-progress"><div><strong>${won?'Chambre conquise !':'Ton record reste acquis.'}</strong><small>${won&&b.rewardKi?'Palier atteint · +'+b.rewardKi+' ki':'Ton équipe récupère tous ses PV au prochain combat.'}</small></div></div><div class="story-result-buttons"><button class="btn primary" data-infinity-replay>↻ Rejouer</button><button class="btn ghost" data-infinity-start ${won?'':'disabled'}>Suivant →</button><button class="btn ghost" data-infinity-lobby>Retour au château</button></div></div></section>`;}
function infinityBattleHTML(raw){if(infinityMirror&&raw===infinityMirror.real)return infinityMirrorHTML(raw);if(infinityPre&&raw===infinityPre.real)raw=infinityPre.battle;else if(infinityHold&&raw===infinityHold.real)raw=infinityHold.battle;const map=(u,i,enemy)=>({...u,cardId:enemy?-i-1:i+1}),b={...raw,mode:'infinity',active:raw.alt===1&&typeof speedNextIndex==='function'&&!raw.result?speedNextIndex(raw.players):raw.players[infinityPlayback.active]?.hp>0&&!raw.players[infinityPlayback.active]?.acted?infinityPlayback.active:raw.players.findIndex(p=>p.hp>0&&!p.acted),target:infinityPlayback.target,players:raw.players.map((u,i)=>map(u,i,false)),enemies:raw.enemies.map((u,i)=>map(u,i,true)),result:raw.result==='win'?'won':raw.result==='loss'?'lost':null};infinityPlayback.active=b.active;return infinityShellHTML(b,raw,{});}
function infinityShellHTML(b,raw,extra){const html=storyBattleHTML(b,{...extra,level:{id:'infinity',worldId:'infinity',act:raw.room,title:'Chambre '+raw.room,series:'Château de l’infini',color:'#b6b0ed'},fighter:(u,i,enemy,battle)=>storyFighterHTML(u,i,enemy,battle,{...u,color:rarityColors[u.rarity]||'#bd9df1'}),end:infinityResultHTML});return html.replace('class="story-battle ', 'class="story-battle infinity-shared-battle ').replaceAll('data-story-map','data-infinity-lobby').replaceAll('data-story-action','data-infinity-action').replaceAll('data-story-active','data-infinity-active').replaceAll('data-story-target','data-infinity-target').replaceAll('data-story-speed','data-infinity-speed').replaceAll('data-story-autoplay','data-infinity-autoplay').replace(/MONDE [^<·]*· ACTE \d+/,'CHAMBRE '+raw.room);}
function infinityMirrorHTML(raw){const m=infinityMirror,src=m.battle,b={...src,mode:'infinity',active:m.i,target:m.ti,players:src.enemies.map((u,i)=>({...u,cardId:i+1,acted:i===m.i?true:u.acted})),enemies:src.players.map((u,i)=>({...u,cardId:-i-1})),result:null};return infinityShellHTML(b,raw,{reverseTeams:true});}
function infinityFinishAnimation(){if(infinityMirrorPost){const post=infinityMirrorPost;infinityMirrorPost=null;if(infinityPlayback.animating&&storyAnimating&&view==='combat'&&storyMode==='infinity'&&infinityUI.data?.me?.battle===post.next){infinityPre=null;infinityHold=null;clearTimeout(infinityPlayback.animationTimer);infinityMirrorRun(post.list,post.next,()=>infinityFinishAnimation(),true);return;}}infinityMirror=null;infinityHold=null;infinityPre=null;clearTimeout(infinityPlayback.animationTimer);infinityPlayback.animationTimer=null;infinityPlayback.animating=false;storyAnimating=false;storyEntering=false;storyImpact=null;try{if(view==='combat'&&storyMode==='infinity'){renderInfinity();if(!infinityUI.data?.me?.battle?.result&&!infinityUI.data?.me?.battle?.players.some(p=>p.acted))combatTurnBanner(infinityUI.data?.me?.battle?.turn);if(infinityUI.data?.me?.battle?.result)document.getElementById('storyResultTitle')?.focus?.({preventScroll:true});}}finally{infinityScheduleAuto();}}
if(!globalThis.__yuroSkip)try{setInterval(()=>{const b=infinityUI.data?.me?.battle;if(view!=='combat'||storyMode!=='infinity'||!b||b.result||infinityUI.busy||infinityUI.loading||infinityPlayback.animating||infinityPlayback.timer)return;if(document.querySelector('[data-infinity-action]:disabled')&&b.players.some(u=>u.hp>0&&!u.acted)){try{renderInfinity();}catch{}}if(infinityPlayback.auto)infinityScheduleAuto();},4000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
function infinityScheduleAuto(){clearTimeout(infinityPlayback.timer);infinityPlayback.timer=null;const b=infinityUI.data?.me?.battle;if(infinityPlayback.aiAssisting||!infinityPlayback.auto||!b||infinityPlayback.animating||infinityUI.busy||b.result||view!=='combat'||storyMode!=='infinity')return;const valid=unit=>unit&&unit.hp>0&&!unit.acted;if(!valid(b.players[infinityPlayback.active]))infinityPlayback.active=b.players.findIndex(valid);if(b.alt===1&&typeof speedNextIndex==='function')infinityPlayback.active=speedNextIndex(b.players);if(infinityPlayback.active<0)return;infinityPlayback.timer=setTimeout(()=>{infinityPlayback.timer=null;const battle=infinityUI.data?.me?.battle;if(!infinityPlayback.auto||infinityPlayback.animating||infinityUI.busy||battle?.result||view!=='combat'||storyMode!=='infinity')return;if(battle?.alt===1&&typeof speedNextIndex==='function')infinityPlayback.active=speedNextIndex(battle.players);let actor=battle?.players[infinityPlayback.active];if(!valid(actor)){infinityPlayback.active=battle?.players.findIndex(valid)??-1;actor=battle?.players[infinityPlayback.active];}if(!actor)return;const aiCard=(typeof cardById==='function'&&cardById(actor.cardId))||actor;let aiAction= typeof canFullPower==='function'&&canFullPower(actor,(typeof cardById==='function'&&cardById(actor.cardId))||actor)?'ultimate': canHollowPurple(actor,(typeof cardById==='function'&&cardById(actor.cardId))||actor)?'purple':canRage(actor,(typeof cardById==='function'&&cardById(actor.cardId))||actor)?'rage':actor.cooldown===0&&!combatSpentSpecial(actor)&&!atomicLocked(actor,actor,battle)&&!(actor.alter&&atomicLocked(actor,{name:actor.alter.name},battle)) &&!futureBlocked(actor,actor,battle.players)&&!(typeof muzanDoorBlocked==='function'&&muzanDoorBlocked(actor,battle.enemies))?'skill':'attack'; let aiPlan=null;if(typeof combatAiPlan==='function'){try{aiPlan=combatAiPlan(battle,infinityPlayback.active,aiAction,aiCard);}catch{aiPlan=null;}}if(aiPlan){aiAction=aiPlan.action||aiAction;if(Number.isInteger(aiPlan.target)&&battle.enemies[aiPlan.target]?.hp>0&&!battle.enemies[aiPlan.target].banished)infinityPlayback.target=aiPlan.target;if(Number.isInteger(aiPlan.assist)&&!infinityPlayback.aiNoAssist&&typeof performInfinityAssist==='function'){infinityPlayback.aiAssisting=true;let left=false;const go=()=>{if(left)return;left=true;infinityPlayback.aiAssisting=false;infinityPlayback.animating=false;try{if(view==='combat'&&storyMode==='infinity')renderInfinity();}catch{}infinityScheduleAuto();};setTimeout(go,9000);(async()=>{let r=null;try{r=await performInfinityAssist(aiPlan.assist);}catch{r=null;} if(!r)infinityPlayback.aiNoAssist=true;if(r&&typeof yuroAssistAutoPlay==='function'&&!document.hidden&&!globalThis.yuroTabInactive){infinityPlayback.animating=true;try{await yuroAssistAutoPlay(r);}catch{}}})().finally(go);return;}}infinityPlayback.aiNoAssist=false;performInfinityAction(aiAction);},400/storySpeed);}
function infinityTeamHTML(){const team=storyAvailableTeam();return `<section class="infinity-squad"><header><div><span class="eyebrow">LA GARDE DU CHÂTEAU</span><h2>Ta force d’ascension</h2></div><button class="btn ghost small" data-infinity-team>Gérer dans Squad ↗</button></header><div class="infinity-slots">${[0,1,2].map(i=>team[i]?`<article style="--guard:${rarityColors[team[i].rarity]||'#73d7b4'}"><span class="infinity-guard-number">${i===0?'♛':'0'+(i+1)}</span><img src="${escapeHTML(team[i].image)}" alt=""><div><small>${i===0?'LEADER':'GARDIEN'}</small><strong>${escapeHTML(team[i].name)}</strong><span>${escapeHTML(team[i].rarity)}</span></div></article>`:`<button data-infinity-team><b>＋</b><span>Recruter un gardien</span></button>`).join('')}</div></section>`;}
function infinityPickerCardsHTML(){const draft=infinityUI.draft||state.story.team,list=cards.filter(c=>state.qty[c.id]>0&&(infinityUI.rarity==='Toutes'||c.rarity===infinityUI.rarity)&&normalize(c.name+' '+c.series).includes(normalize(infinityUI.query))).sort((a,b)=>Number(draft.includes(b.id))-Number(draft.includes(a.id)));return list.slice(0,infinityUI.limit).map(c=>`<button data-infinity-pick="${c.id}" class="${draft.includes(c.id)?'chosen':''}" aria-pressed="${draft.includes(c.id)}"><img src="${escapeHTML(c.image)}" alt="" loading="lazy"><span>${escapeHTML(c.name)}${typeof techCategoryChip==='function'?' '+techCategoryChip(c,true):''}${typeof typeIconsHTML==='function'?typeIconsHTML(c):''}</span><small>${escapeHTML(c.rarity)} · ♥ ${towerUnit(c).maxHp} · ⚔ ${towerUnit(c).attack}</small>${draft.includes(c.id)?'<b>✓</b>':''}</button>`).join('')||'<p>Aucune carte trouvée.</p>';}
function infinityPickerHTML(){const draft=infinityUI.draft||state.story.team;return `<header><div><span class="eyebrow">ARSENAL / CHÂTEAU DE L’INFINI</span><h2>Prépare ton ascension.</h2></div><button class="btn ghost" data-infinity-picker-close aria-label="Annuler et fermer">✕</button></header><p>Choisis un emplacement, puis une carte pour le remplacer. Le leader attaque en premier.</p><div class="infinity-draft">${[0,1,2].map(i=>{const c=cardById(draft[i]);return `<button data-infinity-slot="${i}" class="${infinityUI.slot===i?'active':''}"><small>${i===0?'♛ LEADER':'GARDE 0'+(i+1)}</small>${c?`<img src="${escapeHTML(c.image)}" alt=""><strong>${escapeHTML(c.name)}</strong><span>${escapeHTML(c.rarity)}</span>`:'<b>＋</b><span>Emplacement libre</span>'}</button>`;}).join('')}</div><div class="infinity-picker-toolbar"><label class="infinity-search">Ta collection<input id="infinityTeamSearch" type="search" placeholder="Rechercher un personnage ou animé…" value="${escapeHTML(infinityUI.query)}"></label><label>Rareté<select id="infinityRarity">${['Toutes',...Object.keys(rarityColors)].map(r=>`<option ${r===infinityUI.rarity?'selected':''}>${r}</option>`).join('')}</select></label></div><div class="infinity-team-choice">${infinityPickerCardsHTML()}</div><footer><button class="btn ghost" data-infinity-more>Afficher plus</button><button class="infinity-primary" data-infinity-validate ${!draft.filter(Boolean).length?'disabled':''}>Enregistrer l’équipe →</button></footer>`;}
function infinityPickerUpdate(){let dialog=document.getElementById('infinityTeamDialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='infinityTeamDialog';dialog.setAttribute('aria-label','Choisir mon équipe');dialog.className='infinity-picker';document.body.append(dialog);}dialog.innerHTML=infinityPickerHTML();return dialog;}
function infinityAscensionHTML(){const d=infinityUI.data,best=d?.me?.best||0,room=best+1,team=storyAvailableTeam(),milestone=Math.ceil(room/5)*5;return `<div class="infinity-main"><section class="infinity-fortress"><nav class="infinity-local-nav" aria-label="Explorer le château"><button data-infinity-scroll="entry" class="active">Entrée</button><button data-infinity-scroll="rewards">Récompenses</button><button data-infinity-scroll="ladder">Classement</button></nav><div class="infinity-castle-scene" id="infinity-entry"><div class="infinity-castle-fog" aria-hidden="true"></div><img class="infinity-castle-building" src="assets/infinity-castle.svg" alt="Forteresse de pierre sombre aux ornements dorés"><div class="infinity-floor-seal"><span>Chambre</span><strong>${room}</strong><small>la prochaine à vaincre</small></div><div class="infinity-floor-details"><span>3 gardiens</span><span>${towerRoomStats(room).hp} PV et ${towerRoomStats(room).attack} ATQ chacun</span><span>Palier ${milestone} : ${towerMilestoneKi(milestone)} ki</span></div><div class="infinity-floor-enter"><p>Ennemis tirés au hasard parmi les persos du type du jour</p><button class="infinity-primary" ${d?.me?.battle&&!d.me.battle.result?'data-infinity-resume':'data-infinity-start'} ${infinityUI.busy||!d?.season?.active||!team.length?'disabled':''}>${infinityUI.busy?'Ouverture…':d?.me?.battle&&!d.me.battle.result?'Reprendre le combat':'Défier la chambre '+room}</button><small>${team.length?'Ton équipe récupère tous ses PV au début du combat.':'Compose ta Squad pour entrer dans le château.'}</small></div></div></section>${infinityTeamHTML()}${infinityMilestoneHTML(best,room,milestone)}<p class="infinity-note">Les stats sont fixes pour chaque chambre, les personnages changent, et ton record reste acquis même après une défaite.</p></div>`;}
function renderInfinity(){storyAuto=infinityPlayback.auto;storyAnimating=infinityPlayback.animating;const d=infinityUI.data,best=d?.me?.best||0;$('viewRoot').innerHTML=`<section class="combat-page infinity-page">${infinityNavHTML()}<header class="infinity-hero"><div><p class="inf3-season">Saison ${d?.season?.id||'1'}<span aria-hidden="true">無限城</span></p><h1>Château de l’infini</h1><p>Chaque victoire ouvre une nouvelle chambre. Monte le plus haut possible avant la fin de la saison.</p></div><div class="infinity-metrics"><span><small>Ton record</small><b>${best}</b><em>chambre${best>1?'s':''} vaincue${best>1?'s':''}</em></span><span><small>Ta position</small><b>${d?.me?.rank?'#'+d.me.rank:'—'}</b><em>au classement de saison</em></span></div></header>${d?.preview?'<p class="infinity-preview">● APERÇU DEV · Progression et saison locales</p>':''}${infinityUI.error?`<p class="infinity-error" role="alert">${escapeHTML(infinityUI.error)} <button class="btn ghost small" data-infinity-refresh>Réessayer</button></p>`:''}${d?.season&&!d.season.active?'<p class="infinity-season-ended">Saison terminée · Les récompenses du top 3 ont été distribuées. La prochaine saison sera ouverte depuis Admin.</p>':''}<div class="infinity-layout ${d?.me?.battle&&!infinityUI.showLobby?'is-fighting':''}">${d?.me?.battle&&!infinityUI.showLobby?infinityBattleHTML(d.me.battle):infinityAscensionHTML()}${d?.me?.battle&&!infinityUI.showLobby?'':infinityLadderHTML()}</div></section>`;if(d?.me?.battle&&!infinityUI.showLobby){positionStoryEffects();infinityRefreshControls();}
if((!d||Date.now()-infinityUI.loadedAt>30000)&&!(d?.me?.battle&&!d.me.battle.result)&&!infinityUI.loading&&!infinityUI.busy&&!infinityUI.error)loadInfinity();}
function adminInfinityHTML(){const d=infinityUI.data;return `<section class="admin-settings"><span class="eyebrow">CHÂTEAU DE L’INFINI · SAISONS</span><h3>Saison ${d?.season?.id||'…'}</h3><p>La clôture fige le classement et remet une carte Black Freezer exclusive à chacun des trois premiers ayant vaincu au moins une chambre. Une récompense maximum par joueur et par saison.</p>${infinityUI.error?`<p role="alert">${escapeHTML(infinityUI.error)}</p>`:''}<button class="btn ghost" data-infinity-refresh ${infinityUI.loading||infinityUI.busy?'disabled':''}>${infinityUI.loading?'Actualisation en cours…':'Actualiser le classement'}</button>${d?.season?.active?`<button class="btn primary" data-infinity-close ${infinityUI.busy?'disabled':''}>${infinityUI.confirmClose?'Confirmer la clôture et distribuer les 3 cartes':'Terminer la saison'}</button>${infinityUI.confirmClose?'<button class="btn ghost" data-infinity-close-cancel>Annuler</button>':''}`:d?.season?'<button class="btn primary" data-infinity-new>Ouvrir une nouvelle saison</button>':''}${infinityLadderHTML()}</section>`;}
async function performInfinityAction(action){if(['start','replay'].includes(action)){const clash=teamCategoryError(storyAvailableTeam());if(clash){notify(clash);return;}}if(['attack','skill','guard','ultimate','purple','rage','page'].includes(action)&&infinityLocalReady()){infinityLocalPlay(action);return;}if(infinityUI.loading||infinityUI.busy||infinityPlayback.animating||!infinityUI.data)return;infinityUI.busy=true;infinityRefreshControls();infinityUI.error='';try{if(!developerMode&&['start','replay'].includes(action)){await flushCloudSave();if(cloudSaveState.blocked||cloudSaveState.error)throw Error('Attends que ta progression soit sauvegardée.');}if(['start','replay','abandon'].includes(action)&&infinityFlushing)await infinityFlushing;const previous=infinityUI.data.me?.battle;const d=infinityUI.data,body={action,active:infinityPlayback.active,target:(d.me?.battle?.enemies[infinityPlayback.target]?.hp>0&&!d.me.battle.enemies[infinityPlayback.target].banished?infinityPlayback.target:(i=>i<0?undefined:i)(d.me?.battle?.enemies.findIndex(u=>u.hp>0&&!u.banished))), seasonId:d.season.id,revision:d.me?.revision||0,...((w=>{window.towerWheelPick=undefined;return action==='skill'&&[0,1,2].includes(w)?{weapon:w}:{};})(window.towerWheelPick)),...(['start','replay'].includes(action)?{team:storyAvailableTeam().map(marketCardKey),assist:infinityAssistKey()}:{}),...(['start','replay'].includes(action)&&infinityPendingFor(d)?{actions:infinityPendingFor(d)}:{})};if(['start','replay','abandon'].includes(action))clearTimeout(infinityFlushTimer);{const prev=infinityUI.data||{},next=await infinityRequest(body);if(['start','replay','abandon'].includes(action))infinityPendingClear();infinityUI.data={...prev,...next,me:{...(prev.me||{}),...(next.me||{})}};if(next.ladder||next.top||next.players||['start','replay'].includes(body.action)||next.me?.battle?.result)infinityUI.loadedAt=Date.now();};if(['start','replay'].includes(action)||['attack','skill','guard','ultimate'].includes(action))infinityAnimate(action,previous);infinityUI.confirmClose=false;infinityUI.showLobby=false;if(developerMode&&infinityUI.data.milestoneKi){state.ki=Math.min(999999999,state.ki+infinityUI.data.milestoneKi);save();updateStats();}if(infinityUI.data.lrCards?.length)infinityLrNotify(infinityUI.data.lrCards);else if(infinityUI.data.milestoneCard)notify('Palier franchi ! '+infinityUI.data.milestoneCard.name+' (LR) rejoint ta collection.');if(!developerMode&&infinityUI.data.saveChanged){try{sessionStorage.setItem('yuro-combat-mode','infinity');}catch{}await cloudReplaceAndReload(await cloudApi('/api/save'),{explicit:true});}}catch(error){infinityUI.error=error.message;if(action!=='close-season'&&action!=='new-season'){try{infinityUI.data=await infinityRequest();}catch{}}}finally{infinityUI.busy=false;if(infinityUI.leaveRequested){infinityUI.leaveRequested=false;await infinityLeaveBattle();return;}if(!infinityPlayback.animating)infinityScheduleAuto();if(view==='combat'&&storyMode==='infinity')renderInfinity();if(view==='admin')renderAdmin();}}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.hasAttribute('data-infinity-target')){if(infinityPlayback.animating||infinityUI.busy||infinityPlayback.auto)return;const n=Number(b.dataset.infinityTarget);if(infinityUI.data?.me?.battle?.enemies[n]?.hp>0&&!infinityUI.data.me.battle.enemies[n].banished){infinityPlayback.target=n;renderInfinity();}}else if(b.hasAttribute('data-infinity-active')){if(infinityPlayback.animating||infinityUI.busy||infinityPlayback.auto)return;const i=Number(b.dataset.infinityActive);const tb=infinityUI.data?.me?.battle; if(tb?.alt===1&&typeof speedNextIndex==='function'&&i!==speedNextIndex(tb.players))return;if(tb?.players[i]?.hp>0&&!tb.players[i].acted){infinityPlayback.active=i;renderInfinity();}}else if(b.hasAttribute('data-infinity-speed')){storySpeed=storySpeed===1?2:1;state.story.preferences.speed=storySpeed;save();infinityRefreshControls();}else if(b.hasAttribute('data-infinity-autoplay')){infinityPlayback.auto=!infinityPlayback.auto;storyAuto=infinityPlayback.auto;infinityRefreshControls();infinityScheduleAuto();}else if(b.dataset.infinityScroll){document.getElementById('infinity-'+b.dataset.infinityScroll)?.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'});document.querySelectorAll('.infinity-local-nav button').forEach(n=>n.classList.toggle('active',n===b));}else if(b.hasAttribute('data-infinity-more')){infinityUI.limit+=24;infinityPickerUpdate();}else if(b.hasAttribute('data-infinity-lobby')){infinityLeaveBattle();}else if(b.hasAttribute('data-infinity-refresh'))loadInfinity(true);else if(b.hasAttribute('data-infinity-resume')){infinityUI.showLobby=false;renderInfinity();}else if(b.hasAttribute('data-infinity-replay'))performInfinityAction('replay');else if(b.hasAttribute('data-infinity-start'))performInfinityAction('start');else if(b.dataset.infinityAction){performInfinityAction(b.dataset.infinityAction);}else if(b.hasAttribute('data-infinity-close')){if(infinityUI.confirmClose)performInfinityAction('close-season');else{infinityUI.confirmClose=true;renderAdmin();}}else if(b.hasAttribute('data-infinity-close-cancel')){infinityUI.confirmClose=false;renderAdmin();}else if(b.hasAttribute('data-infinity-new'))performInfinityAction('new-season');else if(b.hasAttribute('data-infinity-team')){storyMode='squad';try{sessionStorage.setItem('yuro-combat-mode','squad');}catch{}renderCombat();}else if(b.hasAttribute('data-infinity-picker-close')){document.getElementById('infinityTeamDialog')?.close();}else if(b.hasAttribute('data-infinity-slot')){infinityUI.slot=Number(b.dataset.infinitySlot);infinityPickerUpdate();}else if(b.hasAttribute('data-infinity-validate')){{const clash=teamCategoryError((infinityUI.draft||[]).filter(Boolean).map(cardById).filter(Boolean));if(clash){notify(clash);return;}}state.story.team=(infinityUI.draft||[]).filter(Boolean);save();document.getElementById('infinityTeamDialog')?.close();renderInfinity();}else if(b.dataset.infinityPick){const id=Number(b.dataset.infinityPick);if(!cardById(id)||state.qty[id]<1)return;const draft=infinityUI.draft||[...state.story.team],existing=draft.indexOf(id),slot=infinityUI.slot;if(existing>=0){[draft[slot],draft[existing]]=[draft[existing],draft[slot]];}else{const next=[...draft];next[slot]=id;const clash=teamCategoryError(next.map(cardById).filter(Boolean));if(clash){notify(clash);return;}draft[slot]=id;}infinityUI.draft=draft;infinityUI.slot=(slot+1)%3;infinityPickerUpdate();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(e.target.id==='infinityTeamSearch'){infinityUI.query=e.target.value;infinityUI.limit=24;document.querySelector('#infinityTeamDialog .infinity-team-choice').innerHTML=infinityPickerCardsHTML();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('change',e=>{if(e.target.id==='infinityRarity'){infinityUI.rarity=e.target.value;infinityUI.limit=24;infinityPickerUpdate();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{setTimeout(()=>{try{if(location.hash==='#combat'&&sessionStorage.getItem('yuro-combat-mode')==='infinity'&&(!state.story.battle||state.story.battle.result)){storyMode='infinity';renderCombat();}}catch{}},0);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{try{if(location.hash==='#combat'&&sessionStorage.getItem('yuro-combat-mode')==='squad'){storyMode='squad';renderCombat();}}catch{}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
let combatTransitionPending=null;
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const button=event.target.closest('button');if(!button||button.disabled||view!=='combat'||reducedMotion())return;const encounter=button.hasAttribute('data-infinity-start');const navigation=button.matches('[data-story-level],[data-raid-level],[data-story-map],[data-combat-mode],[data-story-squad],[data-infinity-lobby],[data-infinity-team]');if(!encounter&&!navigation)return;combatTransitionPending={castle:encounter,at:Date.now()};if(encounter){const d=infinityUI.data;if(!d?.season?.active||infinityUI.busy)return;document.querySelector('.combat-passage')?.remove();const passage=document.createElement('div');passage.className='combat-passage';passage.setAttribute('aria-hidden','true');const room=(d.me?.best||0)+1;passage.innerHTML='<div><small>CHÂTEAU DE L’INFINI</small><strong>Chambre '+room+'</strong></div>';document.body.append(passage);passage.addEventListener('animationend',()=>passage.remove(),{once:true});}},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
let combatTransitionObserver;
if(!globalThis.__yuroSkip)try{combatTransitionObserver=new MutationObserver(()=>{const pending=combatTransitionPending;if(!pending)return;if(Date.now()-pending.at>20000){combatTransitionPending=null;return;}combatTransitionPending=null;if(reducedMotion())return;const page=document.querySelector('#viewRoot .combat-page');if(!page)return; if(page.querySelector('.story-battle')){page.animate?.([{opacity:0},{opacity:1}],{duration:pending.castle?650:320,easing:'ease-out'});return;}page.animate?.(pending.castle?[{opacity:0,transform:'translateY(35px) scale(.975)',filter:'blur(5px)'},{opacity:1,transform:'translateY(0) scale(1)',filter:'blur(0)'}]:[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:pending.castle?650:320,easing:'cubic-bezier(.2,.75,.25,1)'});});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{combatTransitionObserver.observe(document.getElementById('viewRoot'),{childList:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
let resultTransitionClicks;
if(!globalThis.__yuroSkip)try{resultTransitionClicks=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async event=>{const b=event.target.closest('button');if(!b||b.disabled||reducedMotion()||!b.closest('.story-end-screen')||b.closest('.hw-end'))return;if(resultTransitionClicks.has(b)){resultTransitionClicks.delete(b);return;}event.preventDefault();event.stopImmediatePropagation();if(document.querySelector('.combat-result-curtain'))return;const curtain=document.createElement('div');curtain.className='combat-result-curtain';curtain.setAttribute('aria-hidden','true');document.body.append(curtain);const safety=setTimeout(()=>curtain.remove(),4500);try{await curtain.animate([{opacity:0},{opacity:1}],{duration:200,fill:'forwards',easing:'ease-in'}).finished;const oldScreen=b.closest('.story-end-screen');const ready=new Promise(resolve=>{let timer;const observer=new MutationObserver(()=>{if(!oldScreen.isConnected){observer.disconnect();clearTimeout(timer);resolve();}});observer.observe(document.getElementById('viewRoot'),{childList:true,subtree:true});timer=setTimeout(()=>{observer.disconnect();resolve();},2500);});resultTransitionClicks.add(b);b.click();await ready;await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));await curtain.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards',easing:'ease-out'}).finished;}catch{resultTransitionClicks.delete(b);}finally{clearTimeout(safety);curtain.remove();}},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
function infinityRefreshControls(){const auto=document.querySelector('[data-infinity-autoplay]'),speed=document.querySelector('[data-infinity-speed]');if(auto){auto.setAttribute('aria-pressed',String(infinityPlayback.auto));auto.textContent=infinityPlayback.auto?'Ⅱ Pause Auto':'▷ Auto Play';}if(speed){speed.classList.toggle('active',storySpeed===2);speed.setAttribute('aria-pressed',String(storySpeed===2));speed.innerHTML='×2 <small>'+(storySpeed===2?'ACTIVÉ':'VITESSE')+'</small>';}document.querySelectorAll('[data-infinity-active]').forEach(button=>{const unit=infinityUI.data?.me?.battle?.players[Number(button.dataset.infinityActive)];button.disabled=infinityUI.busy||infinityPlayback.animating||(typeof infinityMirror!=='undefined'&&!!infinityMirror)||infinityPlayback.auto||!unit||unit.hp<=0||unit.acted||!!infinityUI.data?.me?.battle?.result;});document.querySelectorAll('[data-infinity-action]').forEach(button=>{const actor=infinityUI.data?.me?.battle?.players[infinityPlayback.active];button.disabled=infinityUI.busy||(typeof infinityMirror!=='undefined'&&!!infinityMirror)||infinityPlayback.auto||!!infinityUI.data?.me?.battle?.result||(button.dataset.infinityAction==='skill'&&actor?.cooldown>0);});}
async function infinityLeaveBattle(){infinityPlayback.auto=false;storyAuto=false;clearTimeout(infinityPlayback.timer);if(infinityUI.busy){infinityUI.leaveRequested=true;infinityRefreshControls();return;}clearTimeout(infinityPlayback.timer);clearTimeout(infinityPlayback.animationTimer);infinityPlayback.animating=false;infinityMirror=null;infinityMirrorPost=null;infinityHold=null;storyAnimating=false;storyEntering=false;storyImpact=null;const battle=infinityUI.data?.me?.battle;if(battle&&!battle.result){await performInfinityAction('abandon');if(infinityUI.error)return;}else if(typeof infinityPending!=='undefined'&&infinityPending.actions.length)await infinityFlush();infinityUI.showLobby=true;resetStoryPlayback();renderInfinity();}
function infinityFoeTechWait(b){if(reducedMotion())return infinityFoeTechBanner(b); const secs=v=>{v=String(v||'').trim();if(!v)return null;try{const p=document.createElement('i');p.style.transitionDelay=v;if(!p.style.transitionDelay)return null;p.style.position='absolute';document.body.append(p);const r=getComputedStyle(p).transitionDelay;p.remove();const m=/^(-?[\d.]+)(m?s)$/.exec(r.trim());return m?Number(m[1])/(m[2]==='ms'?1000:1):null;}catch{return null;}};
  const busyLeft=()=>{const now=document.timeline.currentTime;let E=0;for(const a of document.getAnimations()){const tg=a.effect?.target;if(!tg?.closest||a.playState!=='running')continue;if(tg.closest('.story-damage,.story-health,.story-hit-spark,.story-hp-after,.story-hp-before'))continue;const f=tg.closest('.story-fighter');if(!((f&&f.dataset.fighterSide!=='enemy'&&/\buses-/.test(f.className))||tg.closest('.tb-cutin,.pk-cutin')))continue;const ct=a.effect.getComputedTiming();if(!isFinite(ct.endTime)||ct.endTime>12000)continue;E=Math.max(E,(a.startTime??now)+ct.endTime/(a.playbackRate||1)-now);}try{E=Math.max(E,window.PK?.left?.()||0);}catch{}return E;};
 for(const i of (b.lastFoeTech||[]).filter(i=>!(Array.isArray(b.lastFoeKit)&&b.lastFoeKit.some(k=>k&&k.i===i&&k.h1)))){const id=-i-1,first=Array.isArray(b.lastFirst)&&b.lastFirst.includes(i),t0=performance.now();let shown=false,since=null;const tick=()=>{if(shown||performance.now()-t0>16000)return;try{if(view!=='combat'||storyMode!=='infinity'||infinityUI.data.me?.battle!==b)return;
   const phase=first?!!infinityPre&&storyImpact===infinityPre.impact:!infinityPre;
  if(phase){since??=document.timeline.currentTime;const el=document.querySelector('#viewRoot .story-battle'),f=el?.querySelector('.story-fighter[data-fighter-side="enemy"][data-fighter-id="'+id+'"]'),ctr=el?.querySelector('.story-fighter .story-damage.is-counter'),hit=Array.isArray(storyImpact?.counters)&&storyImpact.counters.some(h=>h&&h.enemy===id);
    let at=since+300;if(el){const a=ctr?.getAnimations().find(x=>x.startTime!=null),cs=getComputedStyle(el),cm=secs(cs.getPropertyValue('--counter-moment'))??((secs(cs.getPropertyValue('--hit-moment'))??.42)+.6),sp=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;at=(a?a.startTime:since)+(cm+(hit?(Number(f?.dataset.ck)||0)*.75/sp:0)-.45)*1000;}
    if(document.timeline.currentTime>=at&&performance.now()>=(window.__foeTechUntil||0)&&busyLeft()<=40){shown=true;window.__foeTechUntil=performance.now()+1300/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1);infinityFoeTechBanner({enemies:b.enemies,lastFoeTech:[i]});return;}}}catch{return;}setTimeout(tick,80);};setTimeout(tick,60);}}
function infinityFoeTechBanner(b){try{ const fs=document.fullscreenElement||document.webkitFullscreenElement,arena=fs||document.body;for(const i of b.lastFoeTech){const e=b.enemies[i];if(!e)continue;const info=typeof cardSpecialTechniques==='function'?cardSpecialTechniques({name:e.name,rarity:e.rarity,series:e.series}):null,t=info?.list?.[0],color=t?.color||'#ff4d6d';document.querySelector('.foe-tech-banner')?.remove();const el=document.createElement('div');el.className='foe-tech-banner';el.setAttribute('role','status');el.style.setProperty('--ft',color);el.innerHTML=`<img src="${escapeHTML(e.image||'')}" alt="" draggable="false"><span><small>${escapeHTML(e.name)} · technique ennemie</small><b>${escapeHTML(t?.name||'TECHNIQUE')}</b>${t?.kanji?`<i>${escapeHTML(t.kanji)}</i>`:''}</span>`;arena.append(el);setTimeout(()=>el.remove(),reducedMotion()?1200:1900);}}catch{}}
function combatTurnBanner(turn){if(!turn||reducedMotion()||!document.querySelector('.story-arena'))return;document.querySelector('.combat-turn-banner')?.remove();const banner=document.createElement('div');banner.className='combat-turn-banner';banner.setAttribute('role','status');banner.textContent='TOUR '+turn;document.querySelector('.story-arena').append(banner);banner.addEventListener('animationend',()=>banner.remove(),{once:true});}
function infinitySpecialRewardsHTML(best){if(typeof towerMilestoneCards==='undefined'||typeof cards==='undefined')return '';return `<div class="castle-special-rewards"><span class="eyebrow">PALIERS LÉGENDAIRES · UNE CARTE LR PAR SAISON</span><div>${Object.entries(towerMilestoneCards).map(([room,name])=>{const c=cards.find(x=>x.name===name),done=best>=Number(room);return `<article class="${done?'done':''}">${c?.image?`<img src="${escapeHTML(c.image)}" alt="" loading="lazy" decoding="async">`:''}<div><small>CHAMBRE ${room}</small><strong>${escapeHTML(name)}</strong><span>${done?'✓ Obtenue cette saison':'Carte LR offerte'}</span></div></article>`;}).join('')}</div></div>`;}
function infinityMilestoneHTML(best,room,milestone){const remaining=milestone-best,progress=(5-remaining)/5*100;return `<section class="castle-reward-track" id="infinity-rewards"><header><span class="eyebrow">LES TRÉSORS DE L’ASCENSION</span><span class="castle-reward-count">${remaining} chambre${remaining>1?'s':''} avant le trésor</span></header><div class="castle-reward-main"><div><h3>Chaque étage te rapproche<br><em>du prochain trésor.</em></h3><p>1 550 Ki au premier palier, puis de plus en plus à chaque palier : 18 200 Ki à l’étage 100, soit 150 000 Ki au total. Une fois par palier.</p></div><div class="castle-reward-prize"><span aria-hidden="true">◈</span><div><small>CHAMBRE ${milestone}</small><strong>+${towerMilestoneKi(milestone)} <b>KI</b></strong></div></div></div><div class="castle-reward-path" style="--progress:${progress}%">${Array.from({length:5},(_,i)=>milestone-4+i).map(n=>`<div class="${n<=best?'done':n===room?'current':''} ${n===milestone?'treasure':''}"><b>${n<=best?'✓':n===milestone?'✦':n}</b><small>${n===milestone?'TRÉSOR':'CHAMBRE '+n}</small></div>`).join('')}</div>`+infinitySpecialRewardsHTML(best)+`</section>`;}
function infinityPlayerProfile(player){if(player.mine&&typeof readPlayerProfile==='function'){const profile=readPlayerProfile(),user=typeof discordAccount!=='undefined'?discordAccount.user:null;return {name:profile.name||user?.name||player.name||'Collectionneur',avatar:profile.avatar||user?.avatar||player.avatar||''};}return {name:player.name||'Collectionneur',avatar:player.avatar||''};}
function infinityPlayerAvatarHTML(player){const profile=infinityPlayerProfile(player),safe=/^\/api\/avatar\?p=[a-f0-9-]{36}$/i.test(String(profile.avatar||''))||(typeof validProfileImage==='function'?validProfileImage(profile.avatar):/^(https:\/\/|data:image\/(png|jpeg|webp);base64,)/.test(profile.avatar));return safe?`<img class="infinity-rank-avatar" src="${escapeHTML(profile.avatar)}" alt="Avatar de ${escapeHTML(profile.name)}" loading="lazy">`:`<span class="infinity-rank-avatar infinity-avatar-initial">${escapeHTML(profile.name.slice(0,1).toUpperCase())}</span>`;}
function infinityLrNotify(list){const names=(list||[]).map(c=>c&&c.name).filter(Boolean);if(names.length)notify('Palier'+(names.length>1?'s':'')+' du Château : '+names.join(' et ')+' (LR) rejoin'+(names.length>1?'nent':'t')+' ta collection !');}
function applyInfinitySnapshot(snapshot){infinityUI.loadedAt=Date.now();infinityUI.data=snapshot;if(typeof infinityRestorePending==='function')infinityRestorePending();if(snapshot?.me?.battle?.result)infinityUI.showLobby=true;}
function warmInfinity(){if(!infinityUI.data&&!infinityUI.loading&&!infinityUI.busy)loadInfinity();}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerover',e=>{if(e.target.closest('[data-combat-mode="infinity"],.primary-nav [data-story-nav]'))warmInfinity();},{passive:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('focusin',e=>{if(e.target.closest('[data-combat-mode="infinity"]'))warmInfinity();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{setTimeout(()=>{if(document.visibilityState==='visible'&&typeof cloudIsLive==='function'&&cloudIsLive()&&typeof cloudSaveState!=='undefined'&&cloudSaveState.configured)warmInfinity();},1800);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
function infinityAfter(previous,next,i){const p=previous?.players?.[i],n=next?.players?.[i];if(!p)return null;if(n&&(!p.summon||n.summon===p.summon)&&(p.summon||!n.summon))return n;return next.players.find(u=>p.summon?u.summon===p.summon:(u.key===p.key&&!u.summon))||null;}
function infinityHoldCopy(next,h){let c;try{c=structuredClone(next);}catch{try{c=JSON.parse(JSON.stringify(next));}catch{return null;}}c.players.forEach((u,j)=>{if(u&&Number.isFinite(h?.p?.[j]))u.hp=h.p[j];});c.enemies.forEach((u,j)=>{if(u&&Number.isFinite(h?.e?.[j]))u.hp=h.e[j];});return c;}
function infinityMirrorRun(list,next,done,renderFirst){let k=0;const alive=()=>view==='combat'&&storyMode==='infinity'&&infinityUI.data?.me?.battle===next&&infinityPlayback.animating;
 const step=render=>{if(!alive()){infinityMirror=null;return done(false);}if(k>=list.length){infinityMirror=null;return done(true);}const kit=list[k++],mk=h=>{const c=infinityHoldCopy(next,h);if(c)for(const key of Object.keys(c))if(/^last/.test(key))delete c[key];return c;},b0=mk(kit.h0),b1=mk(kit.h1);if(!b0||!b1)return step(render);
  const prevM={...b0,players:b0.enemies,enemies:b0.players},nextM={...b1,lastTarget:kit.ti,...(kit.last||{}),players:b1.enemies,enemies:b1.players};delete nextM.lastCounters;let imp=null;try{imp=infinityImpactOf(prevM,nextM,kit.i,kit.act==='ultimate'?'ultimate':'skill');}catch{}if(!imp)return step(render);imp.counters=[];imp.counter=0;
  try{if(typeof higMarkImpact==='function')higMarkImpact(imp,prevM.players[kit.i],'player',kit.i);}catch{}
  infinityMirror={real:next,battle:b1,i:kit.i,ti:kit.ti};storyImpact=imp;if(render)renderInfinity();
  const ms=((typeof combatReadPause==='function'?combatReadPause([...b1.players,...b1.enemies],imp):0)+infinityActionMs(imp,'skill'))/storySpeed,t0=Date.now();
  const wait=()=>{if(!alive()){infinityMirror=null;return done(false);}let left=0;try{left=Math.max(window.PK?.left?.()||0,window.PK?.running?.()?400:0);}catch{}if(left>90&&Date.now()-t0<ms+8000){infinityPlayback.animationTimer=setTimeout(wait,Math.min(left,1000));return;}step(true);};
  clearTimeout(infinityPlayback.animationTimer);infinityPlayback.animationTimer=setTimeout(wait,ms);};
 step(!!renderFirst);}
function infinityImpactOf(previous,next,i,action){const p=previous.players[i],enemyIndex=Number.isInteger(next.lastTarget)?next.lastTarget:previous.enemies.findIndex(u=>u.hp>0),enemy=previous.enemies[enemyIndex],counterIndex=next.enemies.findIndex(u=>u.hp>0);return {player:i+1,hisokaReveal:Array.isArray(next.lastReveal)?next.lastReveal.filter(h=>h.player===i).map(h=>({player:h.player+1,index:h.index,damage:h.damage,dodged:h.dodged})):undefined,crit:Number.isInteger(next.lastCrit)?i+1:undefined,enemy:-enemyIndex-1,armorBurst:next.lastArmorBurst?.map(h=>-h.index-1),armorHits:next.lastArmorBurst?.reduce((a,h)=>{a[h.index]={damage:h.damage,oldHp:h.oldHp};return a;},[]),action:next.lastXebec?'xebec':next.lastBerserk?'berserk':next.lastOverlord?'overlord':next.lastNeant?'neant':next.lastDomination?'domination':next.lastArsenal?'arsenal':next.lastMugetsu?'mugetsu':next.lastFuture?(next.lastFuture.genjutsu?'genjutsu':next.lastFuture.cosmic?'cosmic':next.lastFuture.heaven?'heaven':next.lastFuture.dimension?'dimension':next.lastFuture.cannon?'cannon':next.lastFuture.galaxy?'galaxy':next.lastFuture.tornado?'tornado':next.lastFuture.dslash?'dslash':next.lastFuture.senpo?'senpo':next.lastFuture.kamusari?'kamusari':next.lastFuture.orb?'orb':next.lastFuture.sacrifice?'sacrifice':next.lastFuture.ultrafragor?'ultrafragor':'future'):next.lastMui?'mui':next.lastSwap?'swap':next.lastZanka?'zanka':next.lastSlime?(next.lastSlime.seiichi?'guerison':'slime'):next.lastHunt?'hunt':next.lastAlter?'alter':next.lastBlade?'darkblade':next.lastArmor?'armor':next.lastVampiric?'vampiric':next.lastTitan?'titan':next.lastSun?'sun':next.lastAlmighty?'almighty':next.lastDoor?'door':next.lastMoon?'moon':next.lastEnuma?'enuma':next.lastBlackHole?'blackhole':next.lastGeass?'geass':next.lastHaki?'haki':next.lastFire?'firearrow':next.lastRage?'rage':next.lastPurple?'hollowpurple':next.lastVoid?'infinityvoid':next.lastLegend?'legendary':next.lastVampire?'vampire':next.lastAtomic?'atomic':next.lastAkaza?'akaza':next.lastFullPower?'fullpower':next.lastRinnegan?'rinnegan':next.lastArise?'arise':next.lastRika?'rika':next.lastTimeStop?(next.lastTimeStop.world?'zawarudo':'timestop'):next.lastSkipped!==undefined?'wait':action,counters:next.lastCounters?.map(h=>({...h,enemy:-h.enemy-1,player:h.player+1})),cosmicStunned:next.lastFuture?.cosmic?next.lastFuture.stunned:undefined,atomicHits:(next.lastAtomic||next.lastVampire||next.lastPurple||next.lastFire||next.lastEnuma||next.lastAnGal||next.lastUlq||next.lastSun||next.lastBlade||next.lastMui||next.lastMugetsu||next.lastDomination||next.lastArsenal||next.lastNeant||next.lastZanka||next.lastFuture||next.lastDecay)?.hits,swapPct:next.lastSwap?.swapped?[next.lastSwap.mePct,next.lastSwap.foePct]:undefined,huntStolen:next.lastHunt?.stolen||undefined,huntPower:next.lastHunt?.power||undefined,bleedHits:next.lastBleed,akazaEnd:next.lastAkazaEnd?.map(n=>n+1),shadowTargets:next.lastArise?.targets.map(n=>n+1),freezeTargets:next.lastTimeStop?.targets.map(n=>-n-1),hakiTargets:next.lastHaki?.targets.map(n=>-n-1),geassTarget:Number.isInteger(next.lastGeass?.target)?-next.lastGeass.target-1:undefined,doorTarget:Number.isInteger(next.lastDoor?.target)?-next.lastDoor.target-1:undefined,shiga:next.lastDecay?true:undefined,ulq:next.lastUlq?{mode:next.lastUlq.mode,target:next.lastUlq.target,guarded:!!next.lastUlq.guarded}:undefined,ishtar:next.lastAnGal?{mode:'A',garden:!!next.lastAnGal.garden,heals:(next.lastAnGal.heals||[]).map(h=>({i:h.index,amount:h.amount,self:!!h.self})),power:!!next.lastAnGal.power}:next.lastTir?{mode:'V',kill:!!next.lastTir.kill,heal:next.lastTir.heal||0,garden:!!next.lastTir.garden}:undefined,seaFirra:next.lastSea?{i:next.lastSea.index,amount:next.lastSea.amount,spd:!!next.lastSea.spd,hp0:next.lastSea.hp0,max:next.lastSea.max}:undefined,heals:next.lastAnGal?.heals?.length?next.lastAnGal.heals.filter(h=>h.amount>0).map(h=>({id:h.index+1,amount:h.amount})):next.lastSea&&next.lastSea.amount>0?[{id:next.lastSea.index+1,amount:next.lastSea.amount}]:next.lastSlime?next.lastSlime.heals.map(h=>({id:h.index+1,amount:h.amount})):next.lastVampHeal?[{id:next.lastVampHeal.actor+1,amount:next.lastVampHeal.amount}]:undefined,vampSip:next.lastVampHeal?next.lastVampHeal.actor+1:undefined,reflects:next.lastReflects?.map(h=>({...h,enemy:-h.enemy-1,player:h.player+1})),thawed:previous.enemies.map((u,n)=>u.frozen>0&&!(next.enemies[n]?.frozen>0)&&next.enemies[n]?.hp>0?-n-1:null).filter(n=>n!==null),dodges:next.lastDodges?.map(n=>n+1),hakiBlocks:next.lastHakiBlocks?.map(n=>n+1),xebecTargets:next.lastXebec?.targets?.map(n=>n+1),overlordTarget:next.lastOverlord?(next.lastOverlord.target>=0?next.lastOverlord.target+1:next.lastOverlord.actor+1):undefined,overlordGuard:!!next.lastOverlord?.guard,dominationCtl:Number.isInteger(next.lastDomination?.ctl)&&next.lastDomination.ctl>=0?-next.lastDomination.ctl-1:undefined,dominationVictim:Number.isInteger(next.lastDomination?.victim)&&next.lastDomination.victim>=0?-next.lastDomination.victim-1:undefined,tojiWeapon:next.lastArsenal?(next.lastArsenal.weapon||'spear'):next.lastToji?.weapon,futureTarget:Number.isInteger(next.lastFuture?.target)&&next.lastFuture.target>=0?next.lastFuture.target+1:undefined,orbTarget:next.lastFuture?.orb&&Number.isInteger(next.lastFuture.pick)?next.lastFuture.pick:undefined,kamusariTarget:next.lastFuture?.kamusari&&Number.isInteger(next.lastFuture.pick)?next.lastFuture.pick:undefined,kamusariStunned:next.lastFuture?.kamusari?next.lastFuture.stunned:undefined,senpoTarget:next.lastFuture?.senpo&&Number.isInteger(next.lastFuture.pick)?next.lastFuture.pick:undefined,cannonTarget:next.lastFuture?.cannon&&Number.isInteger(next.lastFuture.pick)?next.lastFuture.pick:undefined,galaxyTarget:next.lastFuture?.galaxy&&Number.isInteger(next.lastFuture.pick)?next.lastFuture.pick:undefined,tornadoTarget:next.lastFuture?.tornado&&Number.isInteger(next.lastFuture.pick)?next.lastFuture.pick:undefined,dslashTarget:next.lastFuture?.dslash&&Number.isInteger(next.lastFuture.pick)?next.lastFuture.pick:undefined,ultraTarget:next.lastFuture?.ultrafragor&&Number.isInteger(next.lastFuture.pick)?next.lastFuture.pick:undefined,rikaTarget:next.lastRika?next.lastRika.target+1:next.lastMoon?next.lastMoon.target+1:undefined,moon:next.lastMoon?.moon,departed:next.lastRikaGone?previous.players.filter(u=>u.summon&&!next.players.some(n=>n.summon===u.summon)).map((u,n)=>({...u,cardId:90+n})):undefined,thawedWorld:previous.enemies.map((u,n)=>u.frozen>0&&u.frozenWorld&&!(next.enemies[n]?.frozen>0)&&next.enemies[n]?.hp>0?-n-1:null).filter(n=>n!==null),damage:enemy&&next.enemies[enemyIndex]?Math.max(0,enemy.hp-next.enemies[enemyIndex].hp):0,counter:p&&infinityAfter(previous,next,i)?Math.max(0,p.hp+(action==='guard'?Math.min(8,p.maxHp-p.hp):0)-infinityAfter(previous,next,i).hp):0,oldPlayerHp:p?.hp||0,oldEnemyHp:enemy?.hp||0,counterEnemy:-counterIndex-1};}
function infinityActionMs(storyImpact,action){return (['start','replay'].includes(action)?1100:storyImpact?.akazaEnd?.length&&!['atomic','zawarudo','rika','arise','akaza'].includes(storyImpact.action)?2000:storyImpact?.departed?.length&&!['arise','rika','timestop','zawarudo'].includes(storyImpact.action)?1500:storyImpact?.action==='arise'?3400:storyImpact?.action==='atomic'?7600*storySpeed:storyImpact?.action==='hollowpurple'?7400:storyImpact?.action==='infinityvoid'?(window.pkMs?.(storyImpact)||11400):storyImpact?.action==='legendary'?6000:storyImpact?.action==='rage'?(window.pkMs?.(storyImpact)||3600):storyImpact?.action==='firearrow'?9000:storyImpact?.action==='haki'?(window.pkMs?.(storyImpact)||6000):storyImpact?.action==='enuma'?7600:storyImpact?.action==='moon'?2800:storyImpact?.action==='door'?4300:storyImpact?.action==='sun'?3400:storyImpact?.action==='almighty'?5600:storyImpact?.action==='vampiric'?3400:storyImpact?.action==='titan'?4800:storyImpact?.action==='armor'?(window.pkMs?.(storyImpact)||4900):storyImpact?.action==='darkblade'?(window.pkMs?.(storyImpact)||3100):storyImpact?.action==='alter'?3600:storyImpact?.action==='hunt'?3600:storyImpact?.action==='slime'?3400:storyImpact?.action==='guerison'?3800:storyImpact?.action==='zanka'?3800:storyImpact?.action==='swap'?2600:storyImpact?.action==='mui'?3800:storyImpact?.action==='ultrafragor'?3400:storyImpact?.action==='dimension'?(window.pkMs?.(storyImpact)||3000):storyImpact?.action==='genjutsu'?4800:storyImpact?.action==='cosmic'?(typeof garouCosmicMs==='function'?garouCosmicMs():5200):storyImpact?.action==='heaven'?6200:storyImpact?.action==='cannon'?4600:storyImpact?.action==='galaxy'?6800:storyImpact?.action==='tornado'?4000:storyImpact?.action==='dslash'?5200:storyImpact?.action==='senpo'?5800:storyImpact?.action==='kamusari'?(window.pkMs?.(storyImpact)||7200):storyImpact?.action==='orb'?4200:storyImpact?.action==='sacrifice'?7900:storyImpact?.action==='future'?(window.pkMs?.(storyImpact)||3800):storyImpact?.action==='mugetsu'?3600:storyImpact?.action==='domination'?3600:storyImpact?.action==='neant'?3400:storyImpact?.action==='overlord'?3600:storyImpact?.action==='xebec'?4200:storyImpact?.action==='berserk'?2800:storyImpact?.action==='arsenal'?5400:storyImpact?.action==='geass'?(window.pkMs?.(storyImpact)||8000):storyImpact?.action==='blackhole'?(window.pkMs?.(storyImpact)||4400):storyImpact?.action==='vampire'?3800:storyImpact?.action==='akaza'?4600:storyImpact?.action==='rinnegan'?2600:storyImpact?.action==='fullpower'?2800:storyImpact?.action==='rika'?3800:storyImpact?.action==='zawarudo'?5200:storyImpact?.action==='timestop'?(window.pkMs?.(storyImpact)||3200):action==='skill'?(window.pkMs?.(storyImpact)||1800):action==='guard'?1000:(window.pkMs?.(storyImpact)||1400));}
function infinityAnimate(action,previous){clearTimeout(infinityPlayback.timer);const next=infinityUI.data.me?.battle; if(next?.lastFoeTech?.length&&!['start','replay'].includes(action))infinityFoeTechWait(next);storySpeed=state.story.preferences?.speed===2?2:1;storyAuto=infinityPlayback.auto;storyEntering=['start','replay'].includes(action)&&!reducedMotion();storyAnimating=!reducedMotion();infinityPlayback.animating=storyAnimating;if(['start','replay'].includes(action)){infinityPlayback.active=0;storyImpact=null;}else if(previous&&next){storyImpact=infinityImpactOf(previous,next,infinityPlayback.active,action);}infinityPre=null;infinityMirror=null;infinityMirrorPost=null;infinityHold=null;const kits=storyImpact&&storyAnimating&&previous&&next&&!['start','replay'].includes(action)&&next.lastSkipped===undefined&&Array.isArray(next.lastFoeKit)?next.lastFoeKit.filter(k=>k&&Number.isInteger(k.i)&&k.h0&&k.h1):[],kitIds=new Set(kits.map(k=>k.i)),preKits=kits.filter(k=>Array.isArray(next.lastFirst)&&next.lastFirst.includes(k.i)),postKits=kits.filter(k=>!preKits.includes(k));if(kits.length){storyImpact.counters=(storyImpact.counters||[]).filter(h=>!kitIds.has(-h.enemy-1));const ai=infinityPlayback.active,lost=postKits.reduce((n,k)=>n+Math.max(0,(Number(k.h0.p?.[ai])||0)-(Number(k.h1.p?.[ai])||0)),0);if(lost)storyImpact.counter=Math.max(0,(Number(storyImpact.counter)||0)-lost);if(postKits.length){const h=infinityHoldCopy(next,postKits[0].h0);if(h){infinityHold={real:next,battle:h};infinityMirrorPost={list:postKits,next};}}} {const first=storyImpact&&storyAnimating&&previous&&next&&!['start','replay'].includes(action)&&Array.isArray(next.lastFirst)&&next.lastFirst.length&&next.lastSkipped===undefined?(next.lastCounters||[]).filter(h=>next.lastFirst.includes(h.enemy)):[];if(first.length){let pre=null;try{pre=structuredClone(previous);}catch{}if(pre){const lp=next.lastPre;for(const u of [...pre.players,...pre.enemies])if(u)delete u.px;for(const h of first){const u=pre.players[h.player];if(u)u.hp=Math.max(0,h.oldHp-h.damage);} if(lp){pre.players.forEach((u,k)=>{if(u&&Number.isFinite(lp.p?.[k]))u.hp=lp.p[k];});pre.enemies.forEach((u,k)=>{if(u&&Number.isFinite(lp.e?.[k]))u.hp=lp.e[k];});const ti=-storyImpact.enemy-1;if(Number.isFinite(lp.e?.[ti])&&next.enemies[ti]){storyImpact.oldEnemyHp=lp.e[ti];storyImpact.damage=Math.max(0,lp.e[ti]-next.enemies[ti].hp);}}const ids=new Set(first.map(h=>-h.enemy-1)),ai=infinityPlayback.active,onActive=first.filter(h=>h.player===ai);storyImpact.counters=(storyImpact.counters||[]).filter(h=>!ids.has(h.enemy));if(lp&&Number.isFinite(lp.p?.[ai])){const was=Number(storyImpact.oldPlayerHp)||0;storyImpact.oldPlayerHp=lp.p[ai];storyImpact.counter=Math.max(0,(Number(storyImpact.counter)||0)-Math.max(0,was-lp.p[ai]));}else if(onActive.length){const l=onActive[onActive.length-1];storyImpact.oldPlayerHp=Math.max(0,l.oldHp-l.damage);storyImpact.counter=Math.max(0,(Number(storyImpact.counter)||0)-onActive.reduce((n,h)=>n+h.damage,0));}infinityPre={real:next,battle:pre,after:storyImpact,impact:{action:'wait',player:null,enemy:null,targetIndex:-1,damage:0,counter:0,counters:first.filter(h=>!kitIds.has(h.enemy)).map(h=>({...h,enemy:-h.enemy-1,player:h.player+1}))}};storyImpact=infinityPre.impact;}}}if(previous&&next&&typeof higMarkImpact==='function'){const hi=infinityPlayback.active,hu=previous.players?.[hi];higMarkImpact(infinityPre?.after||storyImpact,hu,'player',hi);}const infinityGo=()=>{if(storyAnimating)infinityPlayback.animationTimer=setTimeout(infinityFinishAnimation,(['start','replay'].includes(action)||typeof combatReadPause!=='function'?0:combatReadPause([...(next?.players||[]),...(next?.enemies||[])],storyImpact))+infinityActionMs(storyImpact,action)/storySpeed);else infinityScheduleAuto();};const goMain=()=>{if(infinityPre){const pre=infinityPre;infinityPlayback.animationTimer=setTimeout(()=>{if(infinityPre!==pre)return;storyImpact=pre.after;infinityPre=null;if(view==='combat'&&storyMode==='infinity')renderInfinity();infinityGo();},pre.impact.counters.length?(1650+Math.max(0,new Set(pre.impact.counters.map(h=>h.enemy)).size-1)*750)/storySpeed:0);}else infinityGo();};if(preKits.length){const sv={imp:storyImpact,pre:infinityPre};infinityMirrorRun(preKits,next,ok=>{if(!ok)return;storyImpact=sv.imp;infinityPre=sv.pre;if(view==='combat'&&storyMode==='infinity')renderInfinity();goMain();},false);}else goMain();}
const infinityPending={key:'',actions:[]};
let infinityFlushTimer=null,infinityFlushing=null;
function infinityPendingKey(d){return d?.season?.id+':'+(d?.me?.revision||0);}
function infinityPendingSave(){try{if(infinityPending.actions.length)sessionStorage.setItem('yuro-tower-pending',JSON.stringify(infinityPending));else sessionStorage.removeItem('yuro-tower-pending');}catch{}}
function infinityPendingClear(){infinityPending.key='';infinityPending.actions=[];infinityPendingSave();}
function infinityPendingFor(d){return infinityPending.actions.length&&infinityPending.key===infinityPendingKey(d)?infinityPending.actions.slice():null;}
function infinityLocalReady(){const d=infinityUI.data,b=d?.me?.battle;return !developerMode&&!!b&&!b.result&&Number.isSafeInteger(b.rngState)&&typeof towerAdvanceBattle==='function'&&!infinityPlayback.animating&&!infinityUI.loading&&!infinityUI.busy&&(!infinityPending.actions.length||infinityPending.key===infinityPendingKey(d));}
function infinityAssistKey(){try{const id=state.story.assist,c=Number.isInteger(id)&&state.qty[id]>0?cardById(id):null;return c&&!storyAvailableTeam().some(t=>t.id===c.id)?marketCardKey(c):undefined;}catch{return undefined;}}
async function performInfinityAssist(index){const d=infinityUI.data,previous=d?.me?.battle;if(!previous||previous.result||!Number.isInteger(index))return null;
 if(infinityLocalReady()){let next;try{next=towerAdvanceBattle(previous,'assist',undefined,index);}catch(e){notify(e.message);return null;}
  if(!infinityPending.actions.length)infinityPending.key=infinityPendingKey(d);infinityPending.actions.push([towerActionCode('assist'),null,index]);infinityPendingSave();d.me={...d.me,battle:next};return next.lastAssist||null;}
 if(infinityUI.loading||infinityUI.busy||infinityPlayback.animating)return null;infinityUI.busy=true;
 try{const pending=infinityPendingFor(d),next=await infinityRequest({action:'assist',target:index,seasonId:d.season.id,revision:d.me?.revision||0,...(pending?{actions:pending}:{})});if(pending)infinityPendingClear();infinityUI.data={...d,...next,me:{...(d.me||{}),...(next.me||{})}};return infinityUI.data.me?.battle?.lastAssist||null;}
 catch(e){notify(e.message);return null;}finally{infinityUI.busy=false;}}
function infinityLocalPlay(action){
 const d=infinityUI.data,previous=d.me.battle,target=previous.enemies[infinityPlayback.target]?.hp>0&&!previous.enemies[infinityPlayback.target].banished?infinityPlayback.target:(i=>i<0?undefined:i)(previous.enemies.findIndex(u=>u.hp>0&&!u.banished)),active=infinityPlayback.active;let next;
  const pick=action==='skill'&&[0,1,2].includes(window.towerWheelPick)?window.towerWheelPick:undefined;window.towerWheelPick=undefined;const base=pick!==undefined&&typeof towerApplyPick==='function'?towerApplyPick(previous,active,pick):previous;
 try{next=towerAdvanceBattle(base,action,active,target);}catch(e){  if(!(infinityPlayback.auto&&action!=='attack')){notify(e.message);if(infinityPlayback.auto)setTimeout(infinityScheduleAuto,1200);return;}try{next=towerAdvanceBattle(previous,'attack',active,target);action='attack';}catch(e2){notify(e2.message);setTimeout(infinityScheduleAuto,1200);return;}}
 if(!infinityPending.actions.length)infinityPending.key=infinityPendingKey(d);infinityPending.actions.push(action==='skill'&&pick!==undefined?[towerActionCode(action),active,target,pick]:[towerActionCode(action),active,target]);infinityPendingSave();
 
 if(next.result==='win'&&next.room>(d.me.best||0)){const ki=towerMilestoneKi(next.room);if(ki)next.rewardKi=ki;const name=towerMilestoneCards[next.room];if(name){const c=(typeof cards!=='undefined'?cards:[]).find(x=>x.name===name);next.rewardCard=c?{name:c.name,image:c.image,rarity:c.rarity}:{name};}}
 d.me={...d.me,battle:next};infinityUI.error='';infinityUI.confirmClose=false;infinityUI.showLobby=false;
 infinityAnimate(action,previous);
 if(view==='combat'&&storyMode==='infinity')renderInfinity();
 clearTimeout(infinityFlushTimer);
 
 if(next.result)infinityFlushTimer=setTimeout(()=>void infinityFlush(),12000);else if(infinityPending.actions.length>=150)void infinityFlush();
}
async function infinityFlush(){
 if(infinityFlushing)return infinityFlushing;if(!infinityPending.actions.length)return;clearTimeout(infinityFlushTimer);
 infinityFlushing=(async()=>{const d=infinityUI.data;if(!d?.season||infinityPending.key!==infinityPendingKey(d)){infinityPendingClear();return;}
  const sent=infinityPending.actions.length,local=d.me?.battle;
  try{const next=await infinityRequest({action:'finish',actions:infinityPending.actions.slice(),seasonId:d.season.id,revision:d.me?.revision||0});
   infinityPending.actions=infinityPending.actions.slice(sent);
   
   const cur=infinityUI.data||{};infinityUI.data={...cur,...next,me:{...(cur.me||{}),...(next.me||{}),battle:infinityPending.actions.length?cur.me?.battle:(next.me?.battle||cur.me?.battle)}};infinityPending.key=infinityPendingKey(infinityUI.data);infinityPendingSave();
   if(next.ladder||next.top||next.players)infinityUI.loadedAt=Date.now();
   if(next.lrCards?.length)infinityLrNotify(next.lrCards);else if(next.milestoneCard)notify('Palier franchi ! '+next.milestoneCard.name+' (LR) rejoint ta collection.');
   if(next.saveChanged){try{sessionStorage.setItem('yuro-combat-mode','infinity');}catch{}try{await cloudReplaceAndReload(await cloudApi('/api/save'),{explicit:true});}catch{}}
    {const won=next.me?.battle||local;if(won?.result==='win'&&[50,75,100].includes(won.room)&&typeof yuroTowerTitleAuto==='function')yuroTowerTitleAuto(won.room);}
  }catch(e){
   
   if(/vérifié|changé|Aucun combat/i.test(e.message)){infinityPendingClear();try{applyInfinitySnapshot(await infinityRequest());}catch{}notify(e.message);if(view==='combat'&&storyMode==='infinity')renderInfinity();}
  }finally{infinityFlushing=null;}})();
 return infinityFlushing;
}
function infinityRestorePending(){let saved=null;try{saved=JSON.parse(sessionStorage.getItem('yuro-tower-pending')||'null');}catch{}const d=infinityUI.data,b=d?.me?.battle;
 if(!saved||!Array.isArray(saved.actions)||!saved.actions.length||saved.key!==infinityPendingKey(d)||!b||b.result||!Number.isSafeInteger(b.rngState)){if(saved&&saved.key!==infinityPendingKey(d))infinityPendingClear();return;}
 try{const played=towerReplayBattle(b,saved.actions);infinityPending.key=saved.key;infinityPending.actions=saved.actions;d.me={...d.me,battle:played};if(played.result){infinityUI.showLobby=false;clearTimeout(infinityFlushTimer);infinityFlushTimer=setTimeout(()=>void infinityFlush(),3000);}}catch{infinityPendingClear();}}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&infinityPending.actions.length)void infinityFlush();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{window.addEventListener('pagehide',()=>{ if(!infinityPending.actions.length)return;const d=infinityUI.data;if(!d?.season||infinityPending.key!==infinityPendingKey(d))return;
 try{fetch('/api/tower',{method:'POST',keepalive:true,credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'finish',actions:infinityPending.actions,seasonId:d.season.id,revision:d.me?.revision||0})}); infinityPending.key='';infinityPending.actions=[];}catch{}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{(()=>{if(typeof setInterval!=='function'||typeof document==='undefined')return;let sig='',since=0;setInterval(()=>{try{const b=infinityUI?.data?.me?.battle;if(!infinityPlayback.auto||!b||b.result||view!=='combat'||storyMode!=='infinity'||globalThis.yuroTabInactive||infinityUI.busy||infinityUI.loading){sig='';since=0;return;}const s=JSON.stringify([b.turn,b.players.map(u=>[u.hp,u.acted?1:0,u.frozen||0]),b.enemies.map(u=>u.hp),b.log?.length,b.log?.[b.log.length-1],infinityPlayback.animating,b.assistArmed?1:0]),now=Date.now();if(s!==sig){sig=s;since=now;return;}if(now-since<20000)return;since=now;console.warn('[auto] Château immobile depuis 20 s : relance');infinityPlayback.aiAssisting=false;if(infinityPlayback.animating)try{infinityFinishAnimation();}catch{infinityPlayback.animating=false;}clearTimeout(infinityPlayback.timer);infinityPlayback.timer=null;infinityScheduleAuto();}catch{}},2000);})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
if(!globalThis.__yuroSkip)try{(()=>{if(typeof setInterval!=='function'||typeof document==='undefined')return;let idle=0;setInterval(()=>{try{const b=infinityUI?.data?.me?.battle;if(!infinityPlayback.auto||!b||b.result||infinityPlayback.animating||infinityUI.busy||infinityPlayback.timer||view!=='combat'||storyMode!=='infinity'||globalThis.yuroTabInactive){idle=0;return;}if(++idle>=3){idle=0;infinityScheduleAuto();}}catch{}},1000);})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower.js");}
/* tower-ascent.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof infinityAscensionHTML!=='function'||typeof renderInfinity!=='function')return;
 const SEASON_LABEL='SAISON 2';            
 const TILE_W=502,TILE_H=516,STEP=258;     
 const ANCHOR_Y=120,LEFT_X=66,RIGHT_X=474; 
 

 let MAX_ROOM=220;const GAUGE_MAX=120,CENTER=.55;
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(s):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const gp=n=>(Math.min(GAUGE_MAX,Math.max(1,n))-1)/(GAUGE_MAX-1); 
 const fr=n=>Number(n||0).toLocaleString('fr-FR');
 const S={pos:1,target:1,raf:0,drag:null,wheel:0,wheelTimer:0,nodes:new Map(),focus:0,stage:null,last:0};
 const data=()=>{const d=infinityUI.data,best=Math.max(0,d?.me?.best||0);MAX_ROOM=Math.max(GAUGE_MAX+100,best+101);return {d,best,room:best+1};};

 
 function dayLabel(){try{const t=CARD_TYPES[towerDayType()];return t?' '+t.label:'';}catch{return '';}}
 function roomInfo(n){
  const {best,room}=data(),state=n<=best?'done':n===room?'now':'lock';
  let stats=null;try{stats=towerRoomStats(n);}catch{}
  const card=typeof towerMilestoneCards!=='undefined'?towerMilestoneCards[n]:null;
  const ki=n%5===0&&typeof towerMilestoneKi==='function'?towerMilestoneKi(n):0;
  const sub=state==='lock'?(n===room+1?`S’ouvre après la victoire à la chambre ${room}`:`Encore ${fr(n-room)} chambres à gravir`):stats?`3 gardiens${dayLabel()} · ${stats.hp} PV · ${stats.attack} ATQ`:`3 gardiens${dayLabel()}`;
  return {n,state,sub,ki,card,treasure:!!(ki||card)};
 }
 const towerTitleAt=n=>typeof yuroTowerTitles!=='undefined'?yuroTowerTitles.find(t=>t.room===n)||null:null;
 function nodeHTML(r){
  const rewards=[r.ki?`+${fr(r.ki)} KI`:'',r.card?`CARTE LR · ${r.card}`:''].filter(Boolean);
   
  const coins=10+Math.floor(r.n/5),coinTag=`<u class="tw-rw-coin" title="${fr(coins)} pièces de la Tour">+${fr(coins)}<img src="assets/tour/piece-tour.webp" alt="pièces de la Tour" draggable="false"></u>`;
   
  const tt=towerTitleAt(r.n),titleTag=tt?`<u class="tw-rw-title" style="--tc:${tt.color}" title="Titre ${esc(tt.name)} · Château, chambre ${tt.room}"><img src="${esc(tt.image)}" alt="" draggable="false"><span>${esc(tt.name)}</span></u>`:'';
  return `<span class="tw-wire" aria-hidden="true"></span><span class="tw-star" aria-hidden="true"><i class="tw-ping"></i>${r.state==='lock'?'<i class="tw-lock"></i>':r.state==='done'?'<i class="tw-seal">✓</i>':''}</span>
   <span class="tw-tx"><b><span>CHAMBRE</span>${r.n}</b><span class="tw-more"><small>${esc(r.sub)}</small>${r.state==='done'?'<em class="tw-badge">VAINCUE</em>':''}<span class="tw-rw">${r.state==='done'?'Obtenu':'Récompense'} ${rewards.map(x=>`<u>${esc(x)}</u>`).join('')}${coinTag}${titleTag}</span></span></span>`;
 }

 
  
 function dayTypeHTML(){if(typeof towerDayType!=='function'||typeof CARD_TYPES==='undefined')return '';const k=towerDayType(),t=CARD_TYPES[k];if(!t)return '';return `<div class="tw-day" style="--tc:${t.color}" title="Aujourd’hui, les 3 gardiens de chaque chambre sont de type ${t.label}"><img src="assets/types/${k}.webp" alt="" draggable="false"><span><small>TYPE DU JOUR</small><b>${t.label}</b></span><em>3 gardiens ${t.label} · change chaque jour</em></div>`;}
 function stageHTML(){
  const {d,best,room}=data(),team=typeof storyAvailableTeam==='function'?storyAvailableTeam():[];
  const fighting=d?.me?.battle&&!d.me.battle.result,can=!infinityUI.busy&&d?.season?.active&&team.length;
  const marks=[25,50,75,100].filter(n=>n<GAUGE_MAX).map(n=>{const tt=towerTitleAt(n); 
   return tt?`<i class="is-title${best>=n?' is-got':''}" style="--p:${gp(n)};--tc:${tt.color}" data-tw-jump="${n}" title="Titre ${esc(tt.name)} · Château, chambre ${n}"><span>${n}</span><em class="tw-gauge-title"><img src="${esc(tt.image)}" alt="" draggable="false"><b>${esc(tt.name)}</b></em></i>`:`<i style="--p:${gp(n)}" data-tw-jump="${n}" title="Chambre ${n}"><span>${n}</span></i>`;}).join('');
  return `<section class="tw-stage" id="infinity-entry" aria-label="Ascension du château" tabindex="-1">
   <div class="tw-bg" aria-hidden="true"></div><div class="tw-veil" aria-hidden="true"></div>
   <div class="tw-ghost" aria-hidden="true"></div>
   <div class="tw-motes" aria-hidden="true">${Array.from({length:30},(_,i)=>`<i style="--l:${(i*37)%100}%;--t:${55+(i*29)%45}%;--d:${9+(i*7)%12}s;--w:${-(i*3)%20}s"></i>`).join('')}</div>
   <div class="tw-view"><div class="tw-tower" aria-hidden="true"></div><div class="tw-beam" aria-hidden="true"></div><div class="tw-nodes"></div></div>
   <header class="tw-top">
    <button type="button" class="tw-back" data-cv-home aria-label="Tous les modes de combat">←</button>
    <div class="tw-title"><small>${SEASON_LABEL}</small><b>L’ASCENSION</b></div>
    ${dayTypeHTML()}
    <div class="tw-count"><span>RECORD<b>${best||'—'}</b></span><span>POSITION<b>${d?.me?.rank?'#'+d.me.rank:'—'}</b></span></div></header>
   <div class="tw-gauge" aria-label="Hauteur dans la tour"><small>${GAUGE_MAX}+</small><div class="tw-gauge-track" data-tw-track><i class="tw-gauge-best" style="--p:${gp(best)}" title="Ton record"></i>${marks}<b class="tw-gauge-thumb"><span>1</span></b></div><small>1</small></div>
   <button type="button" class="tw-home" data-tw-jump="${room}" hidden>↓ Ma chambre · ${room}</button>
   <footer class="tw-foot">
    <nav class="tw-nav" aria-label="Explorer le château"><button type="button" data-infinity-scroll="entry" class="active">Ascension</button><button type="button" data-infinity-scroll="ladder">Classement</button></nav>
    <p class="tw-hint">Molette, glisser ou ↑ ↓ pour parcourir la tour</p>
    <button type="button" class="tw-go" ${fighting?'data-infinity-resume':'data-infinity-start'} ${fighting?(infinityUI.busy?'disabled':''):(can?'':'disabled')}>${infinityUI.busy?'OUVERTURE…':fighting?'REPRENDRE LE COMBAT':'GRAVIR · CHAMBRE '+room}</button>
   </footer></section>`;
 }

 
  
 function metrics(){const v=S.stage.querySelector('.tw-view'),h=v.clientHeight,w=v.clientWidth,narrow=w<620,s=narrow?Math.min(h*.44/TILE_H,w*.38/TILE_W):h*.44/TILE_H;return {v,h,w,s,narrow,colW:TILE_W*s,colL:narrow?Math.max(4,w*.02):(w-TILE_W*s)/2};}
 function paint(){
  const st=S.stage;if(!st||!st.isConnected){stop();return;}
  const m=metrics(),{best,room}=data(),pos=S.pos,cy=m.h*CENTER;
  
  const tower=st.querySelector('.tw-tower'),off=((cy+pos*STEP*m.s-ANCHOR_Y*m.s)%(TILE_H*m.s)+TILE_H*m.s)%(TILE_H*m.s);
   
  let strip=tower.firstElementChild;if(!strip||!strip.classList.contains('tw-strip')){strip=document.createElement('i');strip.className='tw-strip';tower.prepend(strip);}
  const geo=m.colL.toFixed(1)+'|'+m.colW.toFixed(1);if(tower.dataset.geo!==geo){tower.dataset.geo=geo;tower.style.cssText=`left:${m.colL}px;width:${m.colW}px`;strip.style.cssText=`height:calc(100% + ${Math.ceil(TILE_H*m.s)+2}px);background-size:${m.colW}px ${TILE_H*m.s}px`;}
  strip.style.transform=`translate3d(0,${(off-TILE_H*m.s).toFixed(2)}px,0)`;
  st.style.setProperty('--par',`${(pos*6)%400}px`);
  
  const lo=Math.max(1,Math.floor(pos-3)),hi=Math.min(MAX_ROOM,Math.ceil(pos+3)),wrap=st.querySelector('.tw-nodes'),keep=new Set();
  for(let n=lo;n<=hi;n++){keep.add(n);let el=S.nodes.get(n);const r=roomInfo(n),right=m.narrow||n%2,cls=`tw-node ${right?'':'is-l'} is-${r.state}${r.treasure?' is-treasure':''}${r.card?' is-ur':''}`;
   if(!el||el.dataset.state!==r.state){el?.remove();el=document.createElement('button');el.type='button';el.dataset.twRoom=n;el.dataset.state=r.state;el.className=cls;el.innerHTML=nodeHTML(r);el.setAttribute('aria-label',`Chambre ${n}${r.state==='done'?', vaincue':r.state==='now'?', la prochaine à vaincre':', verrouillée'}`);wrap.appendChild(el);S.nodes.set(n,el);}
   const dist=Math.abs(n-pos),y=cy-(n-pos)*STEP*m.s,x=right?m.colL+RIGHT_X*m.s:m.colL+LEFT_X*m.s,k=Math.max(0,1-dist);
   el.style.transform=`translate3d(${x}px,${y}px,0) translate(${right?0:-100}%,-50%) scale(${.86+.22*k})`;
   el.style.opacity=String(Math.max(0,1-Math.max(0,dist-.35)*.42));
   el.classList.toggle('is-focus',dist<.5);el.tabIndex=dist<.5?0:-1;}
  for(const [n,el] of S.nodes)if(!keep.has(n)){el.remove();S.nodes.delete(n);}
  
  const f=Math.min(MAX_ROOM,Math.max(1,Math.round(pos)));
  if(f!==S.focus){S.focus=f;st.querySelector('.tw-ghost').textContent=f;const el=S.nodes.get(f);if(el&&S.last){el.classList.remove('is-pinged');void el.offsetWidth;el.classList.add('is-pinged');}
   const th=st.querySelector('.tw-gauge-thumb');th.style.setProperty('--p',gp(f));th.firstChild.textContent=f;
   const home=st.querySelector('.tw-home');home.hidden=Math.abs(f-room)<2;home.textContent=f>room?`↓ Ma chambre · ${room}`:`↑ Ma chambre · ${room}`;}
  st.classList.toggle('is-moving',Math.abs(S.target-S.pos)>.02);
  S.last=1;
 }
 function loop(){S.raf=0;const d=S.target-S.pos;S.pos+=Math.abs(d)<.001?d:d*(S.drag?.6:Math.abs(d)>8?.2:.12);paint();if(Math.abs(S.target-S.pos)>.0005||S.drag)S.raf=requestAnimationFrame(loop);}
 const kick=()=>{if(!S.raf)S.raf=requestAnimationFrame(loop);};
 const clamp=n=>Math.max(1,Math.min(MAX_ROOM,n));
 function goTo(n,instant){S.target=clamp(n);if(instant){S.pos=S.target;paint();}else kick();}
 function stop(){document.documentElement.classList.remove('tw-on');if(S.raf)cancelAnimationFrame(S.raf);S.raf=0;S.nodes.clear();S.stage=null;}

 
 const previous=infinityAscensionHTML;
 infinityAscensionHTML=function(){return previous.apply(this,arguments).replace(/<section class="infinity-fortress">[\s\S]*?<\/section>(?=<section class="infinity-squad")/,'');};
 const prevRender=renderInfinity;
 renderInfinity=function(){prevRender.apply(this,arguments);
  const page=document.querySelector('#viewRoot .infinity-page'),layout=page?.querySelector('.infinity-layout');
  if(!page||!layout||layout.classList.contains('is-fighting')||!layout.querySelector('.infinity-main')){stop();return;}
  const keepPos=S.stage?S.target:null;S.nodes.clear();
  page.insertAdjacentHTML('afterbegin',stageHTML());S.stage=page.querySelector('.tw-stage');document.documentElement.classList.add('tw-on');S.last=0;S.focus=0;
  const bar=document.querySelector('body>.topbar');if(bar)S.stage.style.setProperty('--gx-top',Math.max(0,Math.round(bar.getBoundingClientRect().bottom))+'px');
  const {room}=data();goTo(keepPos??room,true);};

 
 {const root=document.getElementById('viewRoot');if(root)new MutationObserver(()=>{if(S.stage&&!root.contains(S.stage))stop();}).observe(root,{childList:true});}

 
 document.addEventListener('click',e=>{const st=e.target.closest?.('.tw-stage');if(!st)return;
  const node=e.target.closest('[data-tw-room]');if(node){goTo(Number(node.dataset.twRoom));return;}
  const jump=e.target.closest('[data-tw-jump]');if(jump){goTo(Number(jump.dataset.twJump));return;}
  const track=e.target.closest('[data-tw-track]');if(track){const b=track.getBoundingClientRect();{const p=Math.max(0,Math.min(1,1-(e.clientY-b.top)/b.height));goTo(Math.round(1+p*(GAUGE_MAX-1)));};}});
 document.addEventListener('wheel',e=>{if(!e.target.closest?.('.tw-view,.tw-gauge')||e.ctrlKey)return;e.preventDefault();
  S.wheel+=e.deltaY*(e.deltaMode===1?40:1);const steps=Math.trunc(S.wheel/80);if(steps){S.wheel-=steps*80;goTo(Math.round(S.target)-steps);}
  clearTimeout(S.wheelTimer);S.wheelTimer=setTimeout(()=>{S.wheel=0;},200);},{passive:false});
 document.addEventListener('pointerdown',e=>{const v=e.target.closest?.('.tw-view');if(!v||e.button!==0||e.target.closest('[data-tw-room]'))return;
  const m=metrics();S.drag={y:e.clientY,from:S.target,px:STEP*m.s,id:e.pointerId,moved:false};v.setPointerCapture?.(e.pointerId);});
 document.addEventListener('pointermove',e=>{if(!S.drag||e.pointerId!==S.drag.id)return;const dy=e.clientY-S.drag.y;if(Math.abs(dy)>4)S.drag.moved=true;S.target=clamp(S.drag.from+dy/S.drag.px);kick();});
 const endDrag=e=>{if(!S.drag||e.pointerId!==S.drag.id)return;S.drag=null;goTo(Math.round(S.target));};
 document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
 document.addEventListener('keydown',e=>{if(!S.stage?.isConnected||document.querySelector('dialog[open]')||e.target.closest?.('input,textarea,select'))return;
  const r=S.stage.getBoundingClientRect();if(r.bottom<innerHeight*.4||r.top>innerHeight*.6)return;
  const step={ArrowUp:1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];
  if(step){e.preventDefault();goTo(Math.round(S.target)+step);}else if(e.key==='Home'&&!e.target.closest('button')){e.preventDefault();goTo(data().room);}});
 addEventListener('resize',()=>{if(S.stage?.isConnected)paint();},{passive:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower-ascent.js");}
/* tower-shop.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof renderInfinity!=='function'||typeof ECO==='undefined')return;
 const COIN='assets/tour/piece-tour.webp';
  
 const ART={ticket:{img:'assets/ui/story-map/ticket-abysse.webp',c:'#e8433a',tag:'Abysse'},shard:{img:'assets/ui/story-map/eclat-etoile.webp',c:'#ffcf5a',tag:'Éveil'},reset:{img:'assets/module-chip.webp',c:'#79b8ff',tag:'Modules',badge:'assets/ui/ico-reset-module.webp'}};
  
 const DESC={ticket:['Mode Abysse','Donne 1 entrée en plus dans l’Abysse, le mode de boss difficiles aux récompenses rares. Chaque entrée coûte 1 ticket.'],shard:['Éveil des cartes','Rassemble 10 éclats pour ajouter 1 étoile à une carte. Chaque étoile augmente ses PV et son attaque (jusqu’à +10 % à 5 étoiles).'],reset:['Modules','Supprime les 2 modules posés sur une carte. Ils sont perdus : il faut en fabriquer d’autres avec de la poudre pour en reposer. Pratique pour retenter de meilleurs bonus (PV, ATK, Vitesse, Crit).']};
 const INFO={ticket:'Une entrée de plus dans l’Abysse.',shard:'10 éclats = 1 étoile sur une carte.',reset:'Supprime les 2 modules d’une carte.'};
 const T={data:null,loading:false,busy:false,error:'',tip:'',qty:{}};
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
 const fr=n=>Number(n||0).toLocaleString('fr-FR');
 const coin=(cls='')=>`<img class="tws-coin ${cls}" src="${COIN}" alt="" aria-hidden="true">`;
 const left=()=>T.data?Math.max(0,(T.data.coins||0)-(T.data.spent||0)):0;
 globalThis.towerCoinIcon=coin;
  
 const capOf=(key,it)=>{const b=T.data?.bought?.[key]||0;return Math.max(0,Math.min(it.max-b,Math.floor(left()/it.p)));};
 const qtyOf=(key,it)=>Math.max(1,Math.min(T.qty[key]||1,Math.max(1,capOf(key,it))));
 function stepHTML(key,it){const q=qtyOf(key,it),cap=capOf(key,it);return `<div class="tws-step" role="group" aria-label="Quantité"><button type="button" data-tower-step="${esc(key)}" data-d="-1" ${q<=1?'disabled':''} aria-label="Moins"><img src="assets/ui/ico-minus-czn.webp" alt="" draggable="false"></button><b class="tws-step-n" aria-live="polite">${q}</b><button type="button" data-tower-step="${esc(key)}" data-d="1" ${q>=cap?'disabled':''} aria-label="Plus"><img src="assets/ui/ico-plus-czn.webp" alt="" draggable="false"></button><button type="button" class="tws-step-max" data-tower-step="${esc(key)}" data-d="max" ${q>=cap?'disabled':''}>MAX</button></div>`;}

 function itemHTML(key,it){const d=T.data,bought=d?.bought?.[key]||0,soldOut=bought>=it.max,poor=left()<it.p,off=!d||soldOut||poor||T.busy,a=ART[key]||{c:'#d9def0'};
  return `<article class="tws-item ${T.tip===key?'is-tip ':''}${soldOut?'is-out':''}${poor&&!soldOut?' is-poor':''}" style="--ic:${a.c}"><span class="tws-tag">${esc(a.tag||'')}</span><div class="tws-art" role="button" tabindex="0" data-tower-info="${esc(key)}" aria-expanded="${T.tip===key}" aria-label="${esc(it.label)} : à quoi ça sert ?"><i class="tws-halo"></i>${a.img?`<img src="${a.img}" alt="" draggable="false">`:''}${a.badge?`<img class="tws-badge" src="${a.badge}" alt="" draggable="false">`:''}<span class="tws-qty">×${soldOut?1:qtyOf(key,it)}</span><img class="tws-info" src="assets/ui/ico-info-czn.webp" alt="" draggable="false"></div>${T.tip===key?tipHTML(key):''}<div class="tws-txt"><b>${esc(it.label)}</b><small>${esc(INFO[key]||'')}</small></div>
   <div class="tws-stock"><span>${soldOut?'Épuisé pour cette saison':'Achetés cette saison'}</span><b class="tws-count"><strong>${bought}</strong><i>/</i>${it.max}</b><div class="tws-pips" style="--p:${Math.round(bought/it.max*100)}%"><i></i></div></div>
   ${d&&!soldOut?stepHTML(key,it):''}<button type="button" class="tws-buy" data-tower-buy="${esc(key)}" ${off?'disabled':''} aria-label="Acheter ${esc(it.label)} pour ${it.p*(soldOut?1:qtyOf(key,it))} pièces de la Tour"><span class="tws-buy-in">${soldOut?'ÉPUISÉ':`${coin()}<span class="tws-price">${fr(it.p*qtyOf(key,it))}</span>`}</span><i class="tws-buy-shine" aria-hidden="true"></i></button></article>`;}
 function panelHTML(){const d=T.data,shop=d?.shop||ECO.shop;
  const body=!d?(T.loading?'<p class="tws-msg">Ouverture de la boutique…</p>':`<p class="tws-msg">${esc(T.error||'Connecte-toi avec Discord pour utiliser la boutique de la Tour.')} ${T.error?'<button type="button" class="tws-retry" data-tower-shop-retry>Réessayer</button>':''}</p>`)
   :`<div class="tws-items">${Object.entries(shop).map(([k,it])=>itemHTML(k,it)).join('')}</div>`;
  return `<section class="tws-panel" id="infinity-shop" aria-label="Boutique de la Tour"><header class="tws-head"><small class="tws-season">BOUTIQUE DE SAISON${d?.season?' · SAISON '+esc(d.season):''}</small>
   <div class="tws-purse" aria-label="${fr(left())} pièces de la Tour">${coin('big')}<span><b>${d?fr(left()):'—'}</b><small>pièces de la Tour</small></span></div></header>
   ${body}
</section>`;}

  
 function tipHTML(key){return DESC[key]?`<div class="tws-tip" role="note"><small>${esc(DESC[key][0])}</small><p>${esc(DESC[key][1])}</p></div>`:'';}
 function setTip(k){T.tip=k;const p=document.querySelector('#infinity-shop');if(!p)return;p.querySelectorAll('.tws-tip').forEach(x=>x.remove());p.querySelectorAll('.tws-item.is-tip').forEach(x=>x.classList.remove('is-tip'));p.querySelectorAll('[data-tower-info]').forEach(x=>x.setAttribute('aria-expanded',String(x.dataset.towerInfo===k)));
  if(!k)return;const art=p.querySelector(`[data-tower-info="${k}"]`);if(!art)return;art.closest('.tws-item')?.classList.add('is-tip');art.insertAdjacentHTML('afterend',tipHTML(k));}
 function updateItem(key){const p=document.querySelector('#infinity-shop'),it=(T.data?.shop||ECO.shop)[key];if(!p||!it)return true;const btn=p.querySelector(`[data-tower-buy="${key}"]`),art=btn?.closest('.tws-item');if(!art)return true;
  const bought=T.data?.bought?.[key]||0,soldOut=bought>=it.max;if(soldOut!==art.classList.contains('is-out'))return false;if(soldOut)return true;
  const q=qtyOf(key,it),cap=capOf(key,it),poor=left()<it.p;art.classList.toggle('is-poor',poor);
  const set=(sel,v)=>{const el=art.querySelector(sel);if(el&&el.textContent!==String(v))el.textContent=v;};
  set('.tws-qty','×'+q);set('.tws-step-n',q);set('.tws-price',fr(it.p*q));set('.tws-count strong',bought);art.querySelector('.tws-pips')?.style.setProperty('--p',Math.round(bought/it.max*100)+'%');
  art.querySelectorAll('[data-tower-step]').forEach(b=>{b.disabled=T.busy||(b.dataset.d==='-1'?q<=1:q>=cap);});
  btn.disabled=!T.data||poor||T.busy;btn.setAttribute('aria-label',`Acheter ${q} × ${it.label} pour ${it.p*q} pièces de la Tour`);return true;}
 function updateAll(){const p=document.querySelector('#infinity-shop');if(!p)return;const b=p.querySelector('.tws-purse b');if(b)b.textContent=T.data?fr(left()):'—';
  for(const k of Object.keys(T.data?.shop||ECO.shop))if(!updateItem(k)){paint();return;}}
 function stage(){return document.querySelector('#viewRoot .tw-stage');}
 function paint(){const st=stage();if(!st)return;const on=infinityUI.tab==='shop';st.classList.toggle('tws-on',on);
  const nav=st.querySelector('.tw-nav');if(nav&&!nav.querySelector('[data-tower-tab]'))nav.insertAdjacentHTML('beforeend','<button type="button" data-tower-tab="shop">Boutique</button>');
  nav?.querySelectorAll('button').forEach(b=>{const act=on?b.dataset.towerTab==='shop':b.dataset.infinityScroll==='entry';b.classList.toggle('active',act);b.setAttribute('aria-pressed',String(act));});
  const old=st.querySelector('.tws-panel');if(!on){old?.remove();return;}
  const html=panelHTML();if(old)old.outerHTML=html;else st.querySelector('.tw-foot')?.insertAdjacentHTML('beforebegin',html);}
 async function load(force=false){if(T.loading||(!force&&T.data&&Date.now()-(T.at||0)<20000))return;T.loading=true;T.error='';paint();
  try{const r=await fetch('/api/tower-shop',{credentials:'same-origin',cache:'no-store'});const data=await r.json().catch(()=>({}));if(r.status===401){T.data=null;T.error='';}else if(!r.ok)throw Error(data.error||'Boutique indisponible.');else{T.data=data;T.at=Date.now();}}
  catch(e){T.error=e.message||'Boutique indisponible.';}finally{T.loading=false;paint();}}
 async function buy(item){const it=(T.data?.shop||ECO.shop)[item];if(T.busy||!it)return;const qty=qtyOf(item,it);T.busy=true;updateAll();
  try{if(typeof flushCloudSave==='function')await flushCloudSave();globalThis.yuroMarketBusy=true;
   const r=await fetch('/api/tower-shop',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({item,qty,revision:cloudSaveState.revision})});
   const data=await r.json().catch(()=>({}));if(!r.ok)throw Error(data.error||'Achat impossible.');
   if(typeof questApplyServerSave==='function')await questApplyServerSave(data);else if(typeof cloudReplaceAndReload==='function')await cloudReplaceAndReload(data,{explicit:true});
   T.data={...T.data,...data,shop:T.data?.shop||data.shop};T.at=Date.now();T.qty[item]=1;notify((qty>1?qty+' × ':'')+it.label+(qty>1?' achetés !':' acheté !'));}
  catch(e){notify(e.message||'Achat impossible.');}finally{globalThis.yuroMarketBusy=false;T.busy=false;updateAll();}}
 function setTab(tab){infinityUI.tab=tab;paint();if(tab==='shop'){stage()?.scrollIntoView({block:'start',behavior:'auto'});load();}}

 const prev=renderInfinity;
 renderInfinity=function(){prev.apply(this,arguments);if(stage()){paint();if(infinityUI.tab==='shop')load();}};
 document.addEventListener('click',e=>{if(!document.querySelector('#infinity-shop'))return;const a=e.target.closest?.('[data-tower-info]'),k=a?a.dataset.towerInfo:'';const nxt=a?(T.tip===k?'':k):(e.target.closest?.('.tws-tip')?T.tip:'');if(nxt!==T.tip)setTip(nxt);});
 document.addEventListener('keydown',e=>{const a=e.target.closest?.('[data-tower-info]');if(a&&(e.key==='Enter'||e.key===' ')){e.preventDefault();a.click();}else if(e.key==='Escape'&&T.tip)setTip('');});
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-tower-tab],[data-tower-buy],[data-tower-step],[data-tower-shop-retry],.tw-nav [data-infinity-scroll]');if(!b||b.disabled)return;
  if(b.dataset.towerTab){setTab('shop');return;}
  if(b.dataset.towerBuy){buy(b.dataset.towerBuy);return;}
  if(b.dataset.towerStep){const k=b.dataset.towerStep,it=(T.data?.shop||ECO.shop)[k];if(!it)return;const cap=Math.max(1,capOf(k,it)),q=qtyOf(k,it);T.qty[k]=b.dataset.d==='max'?cap:Math.max(1,Math.min(cap,q+Number(b.dataset.d)));updateItem(k);return;}
  if(b.hasAttribute('data-tower-shop-retry')){load(true);return;}
  if(infinityUI.tab==='shop'){infinityUI.tab=null;paint();}},true);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower-shop.js");}
/* tower-ladder.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof renderInfinity!=='function'||typeof infinityUI==='undefined')return;
 const TABS={ladder:'infinity-ladder',rewards:'infinity-rewards'};
 const stage=()=>document.querySelector('#viewRoot .tw-stage');

 
 function fit(st){const p=st.querySelector('.twl-panel');if(!p)return;const box=st.getBoundingClientRect(),top=st.querySelector('.tw-top')?.getBoundingClientRect(),foot=st.querySelector('.tw-foot')?.getBoundingClientRect();
  if(top)p.style.top=Math.round(top.bottom-box.top+14)+'px';if(foot)p.style.bottom=Math.round(box.bottom-foot.top+12)+'px';
  
  
  const sp=p.querySelector('#infinity-rewards .castle-special-rewards'),row=sp?.querySelector(':scope>div');
  if(row){row.style.zoom='';if(getComputedStyle(p).overflowY==='hidden'){const avail=sp.clientHeight-(sp.firstElementChild!==row?sp.firstElementChild.offsetHeight+8:0),h=row.scrollHeight,w=row.scrollWidth;if(h&&w)row.style.zoom=Math.min(1,avail/h,(p.clientWidth*.62)/w).toFixed(3);}}
  const lad=p.querySelector('#infinity-ladder'),pod=lad?.querySelector('.bz-podium');if(!pod)return;pod.style.zoom='';
  if(getComputedStyle(lad).display!=='grid')return;const sign=lad.querySelector('.bz-sign'),cs=getComputedStyle(lad),gap=parseFloat(cs.columnGap)||0;
  const col1=parseFloat(cs.gridTemplateColumns)||0,colW=col1>0?col1:(lad.clientWidth-2*gap)*1.15/3.05,colH=lad.clientHeight-(sign?.offsetHeight||0)-(parseFloat(cs.rowGap)||0),w=pod.scrollWidth,h=pod.scrollHeight;
  if(w&&h)pod.style.zoom=Math.min(1,colW/w,colH/h).toFixed(3);}
 function store(st){let s=st.querySelector('.twl-store');if(!s){s=document.createElement('div');s.className='twl-store';s.hidden=true;st.appendChild(s);}
  for(const id of Object.values(TABS)){const el=document.getElementById(id);if(el&&!st.contains(el))s.appendChild(el);}return s;}
 function paint(){const st=stage();if(!st)return;const tab=TABS[infinityUI.tab]?infinityUI.tab:null;st.classList.toggle('twl-on',!!tab);
  const nav=st.querySelector('.tw-nav');
  if(nav&&!nav.querySelector('[data-infinity-scroll="rewards"]'))nav.querySelector('[data-infinity-scroll="ladder"]')?.insertAdjacentHTML('afterend','<button type="button" data-infinity-scroll="rewards">Récompenses</button>');
  if(tab||!infinityUI.tab)nav?.querySelectorAll('button').forEach(b=>{const act=b.dataset.infinityScroll===(tab||'entry');b.classList.toggle('active',act);b.setAttribute('aria-pressed',String(act));});
  
  const title=st.querySelector('.tw-title b');if(title){title.dataset.twlBase??=title.textContent;title.textContent={ladder:'CLASSEMENT',rewards:'RÉCOMPENSES',shop:'BOUTIQUE'}[infinityUI.tab]||title.dataset.twlBase;}
  const s=store(st);let p=st.querySelector('.twl-panel');
  if(!tab){if(p){[...p.children].forEach(el=>s.appendChild(el));p.remove();}return;}
  if(!p){st.querySelector('.tw-foot')?.insertAdjacentHTML('beforebegin','<section class="twl-panel"></section>');p=st.querySelector('.twl-panel');}
  p.setAttribute('aria-label',tab==='ladder'?'Classement de saison':'Paliers et trésors de l’Ascension');
  const want=document.getElementById(TABS[tab]);[...p.children].forEach(el=>{if(el!==want)s.appendChild(el);});
  if(want&&want.parentElement!==p){p.appendChild(want);p.scrollTop=0;want.querySelector('details.rank-rewards')?.removeAttribute('open');p.classList.remove('is-full');}
  
  const led=p.querySelector('.bz-ledger');if(led&&!led.querySelector('.twl-more')){const n=led.querySelectorAll('.bz-row').length;
   if(n>=1)led.insertAdjacentHTML('beforeend',`<button type="button" class="twl-more" data-twl-full>Voir tout le classement</button>`);}
  fit(st);}
 function setTab(tab){infinityUI.tab=tab;const st=stage();if(st){st.classList.remove('tws-on');st.querySelector('.tws-panel')?.remove();st.scrollIntoView({block:'start',behavior:'auto'});}paint();}

 const prev=renderInfinity;
 renderInfinity=function(){prev.apply(this,arguments);if(stage())paint();};
 addEventListener('resize',()=>{const st=stage();if(st&&TABS[infinityUI.tab])fit(st);},{passive:true});
 
 
 const B={data:null,at:0,loading:false,error:''};
 const esc=v=>typeof escapeHTML==='function'?escapeHTML(String(v??'')):String(v??'');
 const fr=n=>Number(n||0).toLocaleString('fr-FR');
 function fullRow(p){const av=(()=>{try{return typeof yuroAvatarHTML==='function'?yuroAvatarHTML(p.name,p.avatar,'yav',p.frame):'';}catch{return '';}})();
  return `<li class="bz-row${p.mine?' is-me':''}${p.rank<=3?' is-top is-'+p.rank:''}"><span class="bz-rank">${String(p.rank).padStart(2,'0')}</span><span class="bz-av">${av}</span><span class="bz-who"><strong><span>${esc(p.name)}</span>${p.mine?'<em class="bz-me">Toi</em>':''}</strong><small>Chambre ${fr(p.best)}</small></span><span class="bz-val"><b>${fr(p.best)}</b><small>ch.</small></span></li>`;}
 function fullHTML(){const list=B.data||[];
  const body=list.length?`<ol class="bz-list twl-full-list">${list.map(fullRow).join('')}</ol>`:`<p class="twl-full-msg">${B.loading?'Chargement du top 100…':esc(B.error||'Personne n’a encore gravi de chambre cette saison.')}</p>`;
  return `<header class="bz-ledger-head"><h2 class="bz-h">Top 100 de la saison</h2><span class="bz-fine">${list.length?fr(list.length)+' joueurs classés':''}</span></header>${body}<button type="button" class="twl-more" data-twl-full>Réduire</button>`;}
 function paintFull(){const p=stage()?.querySelector('.twl-panel');if(!p)return;let o=p.querySelector('.twl-full');
  if(!p.classList.contains('is-full')){o?.remove();return;}
  if(!o){p.insertAdjacentHTML('beforeend','<section class="bz-ledger twl-full" aria-label="Top 100 de la saison"></section>');o=p.querySelector('.twl-full');}
  const keep=o.querySelector('.twl-full-list')?.scrollTop||0;o.innerHTML=fullHTML();const l=o.querySelector('.twl-full-list');if(l)l.scrollTop=keep;}
 async function loadFull(){if(B.loading||(B.data&&Date.now()-B.at<30000))return;B.loading=true;B.error='';paintFull();
  try{const r=await fetch('/api/tower?board=100',{credentials:'same-origin',cache:'no-store'}),d=await r.json().catch(()=>({}));if(!r.ok||!Array.isArray(d.players))throw Error(d.error||'Classement indisponible.');B.data=d.players;B.at=Date.now();}
  catch(e){const top=infinityUI.data?.players;if(Array.isArray(top)&&top.length)B.data=top;else B.error=e.message||'Classement indisponible.';}
  finally{B.loading=false;paintFull();const me=stage()?.querySelector('.twl-full .bz-row.is-me');if(me)me.scrollIntoView({block:'center'});}}
 document.addEventListener('click',e=>{const f=e.target.closest?.('[data-twl-full]');if(!f)return;const p=f.closest('.twl-panel');if(!p)return;
  p.classList.toggle('is-full');p.scrollTop=0;p.querySelector('details.rank-rewards')?.removeAttribute('open');paintFull();if(p.classList.contains('is-full'))loadFull();},false);
 document.addEventListener('click',e=>{const b=e.target.closest?.('.tw-nav [data-infinity-scroll],.tw-nav [data-tower-tab]');if(!b||b.disabled)return;
  const tab=b.dataset.infinityScroll;
  if(TABS[tab]){e.preventDefault();e.stopImmediatePropagation();setTab(tab);return;}
  if(b.dataset.towerTab){paint();return;}
  if(TABS[infinityUI.tab]){infinityUI.tab=null;paint();}},true);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tower-ladder.js");}
/* ranked-rules.js */
globalThis.__yuroSkip=0;
const rankedRanks=[{name:'GIVRE',color:'#bd7865',loss:5,icon:'▰'},{name:'JADE',color:'#c89763',loss:8,icon:'◆'},{name:'BRAISE',color:'#c4cfdd',loss:10,icon:'◇'},{name:"GARDIEN D'AZUR",color:'#f0ce70',loss:12,icon:'✧'},{name:'GARDIEN DE JADE',color:'#80d8f5',loss:15,icon:'◈'},{name:'GARDIEN ÉCARLATE',color:'#6ce3ad',loss:18,icon:'❖'},{name:'CALAMITÉ',color:'#c899fa',loss:20,icon:'♛'}];
function rankedRank(elo){elo=Math.max(0,Math.floor(Number(elo)||0));const step=Math.min(20,Math.floor(elo/100)),rank=rankedRanks[Math.floor(step/3)],division=step%3+1;return {...rank,division,label:rank.name+' '+division,elo,floor:step*100,next:step===20?null:(step+1)*100,progress:step===20?100:elo%100};}
const RK_SIM_MS={attack:1400,guard:1000,skill:1800,zawarudo:5200,timestop:3200,atomic:7600,vampire:3800,infinityvoid:11400,legendary:6000,rage:3600,firearrow:9000,haki:6000,enuma:7600,geass:8000,sacrifice:7900,hollowpurple:7400,kamusari:7200,galaxy:6800,heaven:6200,senpo:5800,arsenal:5400,dslash:5200,cosmic:5200,armor:4900,titan:4800,genjutsu:4800,cannon:4600,akaza:4600,door:4300,orb:4200,blackhole:4400};
function rkSimDelay(action){return Math.min(14000,(RK_SIM_MS[action]||(action?4200:1400))+2600);}
function rkSimNeed(b,eng){return [0,1].filter(s=>(b.teams[s]||[]).some(u=>u&&eng.ready(u)));}
function rkSimName(u){return u?.shadowName||u?.name||'?';}
function rkSimOpen(b,eng,prevTurn){b.sim={picks:[null,null],pending:null,ex:(Number(b.sim?.ex)||0)+1};delete b.next;const need=rkSimNeed(b,eng);b.turn=need.length===1?need[0]:1-(prevTurn===1?1:0);return b;}
function rkSimRun(b,side,p,eng){const go=(action,target,assist)=>{const c=structuredClone(b);c.turn=side;c.next=p.active;return eng.advance(c,side,action,p.active,target,assist,p.weapon);};
 const as=Number.isInteger(p.assist)?p.assist:undefined,alt=(b.teams[1-side]||[]).findIndex(v=>v&&v.hp>0&&!v.banished);
 for(const [a,t,x] of [[p.action,p.target,as],[p.action,alt,as],[p.action,p.target,undefined],[p.action,alt,undefined],['attack',alt,undefined]]){if(a!=='guard'&&!(t>=0))continue;try{return go(a,t,x);}catch{}}
 return null;}
function rkSimPick(cur,side,pick,eng){const b0=cur;if(!b0?.sim||b0.winner!==null&&b0.winner!==undefined)throw Error('Ce duel est terminé.');
 if(b0.sim.pending)throw Error('Attends la fin de l’échange en cours.');if(b0.sim.picks?.[side])throw Error('Attends ton tour : ton choix est déjà fait.');
 const need=rkSimNeed(b0,eng);if(!need.includes(side))throw Error('Attends ton tour : tu n’as plus de carte prête cette manche.');
 const p={active:pick.active,action:pick.action,target:pick.target,...(Number.isInteger(pick.assist)?{assist:pick.assist}:{}),...(pick.action==='skill'&&[0,1,2].includes(pick.weapon)?{weapon:pick.weapon}:{})};
 {const c=structuredClone(b0);c.turn=side;c.next=p.active;eng.advance(c,side,p.action,p.active,p.target,p.assist,p.weapon);} 
 const b=structuredClone(b0);b.sim.picks[side]=p;
 if(need.every(s=>b.sim.picks[s]))return rkSimResolve(b,need,eng);
 b.turn=need.find(s=>!b.sim.picks[s]);return b;}
function rkSimAssistOnly(nb,side,pick){if(!Number.isInteger(pick?.assist)||typeof assistCast!=='function')return nb;const as=nb.assists?.[side];if(!as)return nb;try{const r=assistCast(as,nb.teams[side],nb.teams[1-side],pick.assist);nb.soloAssist={...r,side,key:as.key,name:as.name,image:as.image,at:Date.now()};if(typeof assistLogText==='function')nb.log=[...nb.log,assistLogText(r,(r.side==='foe'?nb.teams[1-side]:nb.teams[side])[pick.assist]?.name)].slice(-30);}catch{}return nb;}
function rkSimResolve(b,need,eng,rand=Math.random){const pk=b.sim.picks,sp=s=>eng.speed(b.teams[s][pk[s].active]);let order=need.slice(),flip=false;
 if(order.length===2){const a=sp(0),c=sp(1);if(a===c){flip=true;order=rand()<.5?[0,1]:[1,0];}else order=a>c?[0,1]:[1,0];}
 const first=order[0],second=order[1],u1=b.teams[first][pk[first].active],u2=Number.isInteger(second)?b.teams[second][pk[second].active]:null;
 const pre=structuredClone(b);if(u2)pre.log=[...pre.log,flip?'Même vitesse ('+sp(first)+') : pile ou face, '+rkSimName(u1)+' joue en premier.':rkSimName(u1)+' (vitesse '+sp(first)+') est plus rapide que '+rkSimName(u2)+' (vitesse '+sp(second)+') : '+rkSimName(u1)+' joue en premier.'].slice(-30);
 let nb=rkSimRun(pre,first,pk[first],eng);if(!nb){nb=pre; nb.last=null;nb.log=[...nb.log,rkSimName(u1)+' ne peut pas jouer.'].slice(-30);rkSimAssistOnly(nb,first,pk[first]);}
 nb.sim={...structuredClone(b.sim),order,flip};delete nb.next;if(nb.last){nb.last.at=Date.now();nb.last.reveal={order,flip};}
 if(nb.winner!==null&&nb.winner!==undefined)return nb;
 if(u2){nb.sim.pending={side:second,pick:pk[second],round:b.round,at:Date.now()+rkSimDelay(nb.last?.action)};nb.turn=second;return nb;}
 return rkSimOpen(nb,eng,b.turn);}
function rkSimDue(b,now=Date.now()){return !!(b?.sim?.pending&&(b.winner===null||b.winner===undefined)&&now>=Number(b.sim.pending.at));}
function rkSimPending(b,eng){const pd=b.sim.pending,u=b.teams[pd.side]?.[pd.pick.active];let nb=null;
 if(b.round===pd.round&&u&&eng.ready(u))nb=rkSimRun(b,pd.side,pd.pick,eng);
 if(!nb){nb=structuredClone(b);nb.log=[...nb.log,rkSimName(u)+(u&&u.hp>0?' est étourdi : il ne joue pas cet échange.':' est hors combat : il ne joue pas.')].slice(-30);rkSimAssistOnly(nb,pd.side,pd.pick);}
 else if(nb.last)nb.last.at=Date.now();
 nb.sim=structuredClone(b.sim);nb.sim.pending=null;delete nb.next;
 if(nb.winner!==null&&nb.winner!==undefined)return nb;return rkSimOpen(nb,eng,b.turn);}
function rkSimPublic(battle,side){if(!battle?.sim||battle.sim.pending)return battle;const other=1-side,pk=battle.sim.picks||[];if(!pk[other])return battle;const picks=pk.slice();picks[other]={hidden:true};return {...battle,sim:{...battle.sim,picks}};}
/* ranked-emblems.js */
globalThis.__yuroSkip=0;
function rankedBadgeHTML(r,small=false){
 const tier=rankedRanks.findIndex(x=>x.name===r.name),id='rank-metal-'+tier+'-'+r.division+'-'+(small?'s':'l');
 const symbols=[
 '<g transform="translate(12 0) scale(.85)" stroke="#58362d" stroke-width="2.5"><path d="M50 81h38v17H50zm42 0h20v17H92zM45 102h24v17H45zm28 0h42v17H73zM51 123h38v16H51zm42 0h16v16H93z" fill="url(#METAL)"/><path d="M53 84h31M77 105h34M55 126h30" stroke="#ffe3bb" opacity=".5"/></g>',
 '<circle cx="80" cy="105" r="31" fill="url(#METAL)" stroke="#f4d1a3" stroke-width="2"/><circle cx="80" cy="105" r="23" fill="#3d2a1e" stroke="#f0c58a"/><path d="m80 87 16 18-16 18-16-18z" fill="url(#METAL)"/><path d="m80 91 0 28-11-14z" fill="#fff0cf" opacity=".4"/>',
 '<path d="m80 69 31 16-5 37-26 23-26-23-5-37z" fill="url(#METAL)" stroke="#f2f7ff" stroke-width="2"/><path d="m80 79 21 11-5 27-16 15-16-15-5-27z" fill="#2a3544"/><path d="m64 99 16-13 16 13-16 13zm0 18 16-12 16 12-16 13z" fill="url(#METAL)"/>',
 '<path d="m80 69 11 23 25 4-18 18 4 26-22-12-22 12 4-26-18-18 25-4z" fill="url(#METAL)" stroke="#fff1b4" stroke-width="2"/><path d="m80 77 0 43-16 10 5-21-14-10 20-1z" fill="#fff3ba" opacity=".45"/><circle cx="80" cy="108" r="8" fill="#6b4a18" stroke="#fff1b0"/>',
 '<path d="m55 82 50 0 12 20-37 44-37-44z" fill="url(#METAL)" stroke="#c1f6ff" stroke-width="2"/><path d="m55 82 11 20 14-20 14 20 11-20M43 102h74M66 102l14 44 14-44" fill="none" stroke="#234b65" stroke-width="2"/><path d="m55 82 11 20-23 0zm25 0 14 20-28 0z" fill="#d3ffff" opacity=".55"/>',
 '<path d="m80 68 27 17 7 34-34 30-34-30 7-34z" fill="url(#METAL)" stroke="#bbffe2" stroke-width="2"/><path d="m80 81 17 10 5 23-22 22-22-22 5-23z" fill="#164b3c" stroke="#94f4cb"/><path d="m80 81 12 23-12 32-12-32z" fill="url(#METAL)"/><path d="m80 81 0 55-12-32z" fill="#b5ffe0" opacity=".55"/>',
 '<path d="m45 93 12 37h46l12-37-23 15-12-27-12 27z" fill="url(#METAL)" stroke="#ffe9c8" stroke-width="2"/><path d="M56 135h48v9H56z" fill="url(#METAL)" stroke="#f7d4a2"/><path d="m80 102 8 13-8 13-8-13z" fill="#754cb3" stroke="#e6ccff"/><circle cx="44" cy="89" r="4" fill="#f8dfb6"/><circle cx="80" cy="77" r="5" fill="#e7c5ff"/><circle cx="116" cy="89" r="4" fill="#f8dfb6"/>'
 ];
 const ornament=tier<2?'':'<g stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".65"><path d="M36 139Q12 112 27 77M124 139Q148 112 133 77"/><path d="m25 91-8-8m7 20-10-6m13 18-11-3m17 16-10-1m112-36 8-8m-7 20 10-6m-13 18 11-3m-17 16 10-1"/></g>';
 const jewel=tier<4?'':'<path d="m80 16 7 10-7 10-7-10z" fill="url(#METAL)" stroke="#fff" stroke-opacity=".8"/><path d="M80 8v5m-12 7 4 3m20-3-4 3" stroke="currentColor" stroke-linecap="round"/>';
 const wings=tier<1?'':tier<3?'<path d="m39 88-21-7 7 22 17 14m79-29 21-7-7 22-17 14" fill="url(#METAL)" stroke="currentColor"/>':'<path d="m43 92-31-18 9 27 24 22-26-10 14 22 24 9m60-52 31-18-9 27-24 22 26-10-14 22-24 9" fill="url(#METAL)" stroke="currentColor" stroke-width="1.5"/>';
 const svg=('<svg viewBox="0 0 160 180" fill="none" aria-hidden="true"><defs><linearGradient id="METAL" x1="35" y1="45" x2="125" y2="155" gradientUnits="userSpaceOnUse"><stop stop-color="#fff0cf"/><stop offset=".28" stop-color="'+r.color+'"/><stop offset=".53" stop-color="'+r.color+'"/><stop offset=".58" stop-color="#f5e9d9"/><stop offset=".68" stop-color="'+r.color+'"/><stop offset="1" stop-color="#30253b"/></linearGradient><radialGradient id="CORE"><stop stop-color="'+r.color+'" stop-opacity=".28"/><stop offset="1" stop-color="#08090d"/></radialGradient></defs><path d="m80 13 44 22 17 49-13 49-48 36-48-36-13-49 17-49z" stroke="currentColor" stroke-opacity=".15"/><path d="m80 31 35 19 9 39-8 42-36 27-36-27-8-42 9-39z" fill="url(#CORE)" stroke="url(#METAL)" stroke-width="2.5"/><path d="m80 38 28 15 9 36-9 39-28 21-28-21-9-39 9-36z" fill="currentColor" opacity=".07"/>'+ornament+wings+jewel+'<path d="m80 38 4 9-4 9-4-9z" fill="currentColor"/>'+symbols[Math.max(0,tier)]+'<path d="M66 155h28" stroke="currentColor" stroke-opacity=".45"/><path d="m29 52 3 6-3 6-3-6zm102 0 3 6-3 6-3-6z" fill="currentColor" opacity=".65"/></svg>').replaceAll('METAL',id).replaceAll('CORE',id+'-core');
 return '<div class="ranked-emblem '+(small?'small':'')+' tier-'+tier+'" style="--rank-color:'+r.color+'" role="img" aria-label="'+r.label+'">'+svg+'<div>'+[1,2,3].map(n=>'<i class="'+(n<=r.division?'lit':'')+'"></i>').join('')+'</div></div>';
}
/* interface-refresh.js */
globalThis.__yuroSkip=0;
const missionSelection={story:{world:null,act:null},raid:{world:null,act:null}};
function missionHubHTML(mode){const raid=mode==='raid',selection=missionSelection[mode],worlds=raid?raidWorlds:storyWorlds,world=worlds.find(w=>w.id===selection.world)||worlds[0];if(!world)return '<section class="mission-shell"><h2>Aucun monde disponible</h2></section>';const levels=(raid?raidLevels:storyLevels).filter(l=>raid?l.raidWorld===world.id:l.worldId===world.id),cleared=raid?state.story.raidCleared:storyVisibleCleared(),canStart=l=>raid?raidCanStart(l.id):storyCanStart(l.id),level=levels.find(l=>l.id===selection.act)||levels.find(l=>canStart(l)&&!cleared.includes(l.id))||levels[0];if(!level)return '';const enemies=raid?raidEnemyPlan(level).map(u=>{const fx=typeof raidFixedStats==='function'&&raidFixedStats(level);return fx?{...u,hp:fx.hp,attack:fx.attack,final:true}:u;}):storyEnemyPlan(level).map(u=>typeof storyEase==='function'?storyEase(u,level):u),enemyCards=enemies.map(u=>{const c=combatEnemyById(u.cardId);return c&&{...c,actImage:actEnemyArt(u).image};}).filter(Boolean),art=world.background||world.image||enemyCards[0]?.actImage||enemyCards[0]?.image||'',team=storyAvailableTeam(),open=canStart(level),done=cleared.includes(level.id),rewardClaimed=state.story.rewardClaims.includes((raid?'raid:':'story:')+level.id);return `<section class="mission-shell ${raid?'mission-raid':'mission-story'}"><header class="mission-topbar"><h1><span>✥</span> ${raid?'Raid':'Story'}</h1><span>${escapeHTML(world.title||world.series)} · ${levels.length} ACTES</span></header><div class="mission-world-carousel"><button class="mission-world-arrow previous" data-world-scroll="-1" aria-label="Mondes précédents">‹</button><nav class="mission-world-tabs" aria-label="Mondes ${mode}">${worlds.map(w=>`<button data-mission-world="${w.id}" data-mission-mode="${mode}" class="${(raid?raidLevels:storyLevels).filter(l=>raid?l.raidWorld===w.id:l.worldId===w.id).every(l=>cleared.includes(l.id))?'world-completed':'world-incomplete'}" aria-pressed="${w.id===world.id}">${missionWorldCardHTML(w,raid,cleared)}</button>`).join('')}</nav><button class="mission-world-arrow next" data-world-scroll="1" aria-label="Mondes suivants">›</button></div><div class="mission-layout"><nav class="mission-act-rail ${levels.length<=5?'fill-act-rail':'many-act-rail'}" aria-label="Actes">${levels.map(l=>`<button data-mission-act="${l.id}" data-mission-mode="${mode}" aria-pressed="${l.id===level.id}" class="${cleared.includes(l.id)?'completed':'incomplete'} ${canStart(l)?'':'locked'}"><strong>${l.act}</strong><small>${cleared.includes(l.id)?'✓ TERMINÉ':canStart(l)?'DISPONIBLE':'🔒'}</small></button>`).join('')}</nav><div class="mission-center"><section class="mission-stage"><img class="mission-stage-art" src="${escapeHTML(art)}" alt=""><div class="mission-stage-copy"><span class="eyebrow">${raid?'RAID · BOSS':'STORY · AVENTURE'}</span><h2>${escapeHTML(level.title)}</h2><span class="mission-normal">${done?'✓ Acte remporté':open?'Acte disponible':'🔒 Termine l’acte précédent'}</span><h3>◈ Adversaires</h3><div class="mission-enemies">${enemyCards.map((c,i)=>`<figure style="--enemy-rim:#ef4b60"><div class="mission-enemy-art yuro-material-surface" data-tilt><img src="${escapeHTML(c.actImage||storyEnemyImage(c))}" alt=""><span>Ennemies</span><b>${raid?'BOSS':'0'+(i+1)}</b></div><figcaption>${escapeHTML(combatEnemyName(c))}</figcaption><div class="mission-enemy-values"><span>♥ <b>${enemies[i]?.final?enemies[i].hp:hardEnemyHp(enemies[i]?.hp||0)}</b></span><span>⚔ <b>${enemies[i]?.final?enemies[i].attack:hardEnemyAtk(enemies[i]?.attack||0)}</b></span></div></figure>`).join('')}</div><h3>⚔ Informations du combat</h3><div class="mission-effects"><span>♥ ${enemies.reduce((n,u)=>n+(u.hp||0),0)} PV</span><span>⚔ ${Math.max(0,...enemies.map(u=>u.attack||0))} ATQ max.</span><span>${team.length}/3 cartes prêtes</span></div><section class="mission-rewards ${rewardClaimed?'is-claimed':''}"><div class="mission-reward-heading"><span>✦ RÉCOMPENSE DE PROGRESSION</span><small>${rewardClaimed?'✓ OBTENUE':'PREMIÈRE COMPLÉTION'}</small></div><div class="mission-reward-body"><span class="mission-coin" aria-hidden="true"><span class="ki-text" aria-hidden="true">KI</span></span><div><b>${raid?200:100} <small>KI</small></b><p>Remporte cet acte pour la première fois.${raid?' +1 000 ki en terminant le raid.':''}</p></div><span class="mission-reward-badge">${rewardClaimed?'Récupérée':'Une seule fois'}</span></div></section></div></section><div class="mission-entry-buttons"><button ${raid?'data-raid-level':'data-story-level'}="${level.id}" ${open&&team.length&&enemyCards.length?'':'disabled'}>${!open?'Acte verrouillé':!team.length?'Compose ta Squad':done?'Rejouer l’acte':'Entrer au combat'} →</button></div></div><aside class="mission-aside"><h3>Progression du monde</h3><div class="mission-objective"><span>Remporter cet acte</span><b>${done?'★':'☆'}</b></div><div class="mission-objective"><span>Actes terminés</span><b>${levels.filter(l=>cleared.includes(l.id)).length}/${levels.length}</b></div><div class="mission-objective"><span>Squad prête</span><b>${team.length}/3</b></div><section class="mission-squad"><h3>Ton équipe</h3>${team.map(c=>`<article><img src="${escapeHTML(c.image)}" alt=""><span>${escapeHTML(c.name)}</span></article>`).join('')||'<p>Aucune carte sélectionnée.</p>'}</section><div class="mission-reward-note"><span>✦ PREMIÈRE VICTOIRE</span><strong><span class="ki-text" aria-hidden="true">KI</span> 100 Ki</strong><small>Une seule fois par acte.</small></div><p class="mission-help">Les actes se débloquent dans l’ordre. Les PV de ta Squad sont restaurés à chaque combat.</p></aside></div></section>`;}
if(!globalThis.__yuroSkip)try{storyMapHTML=()=>missionHubHTML('story');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{storyRaidHTML=()=>missionHubHTML('raid');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
function missionRenderKeepingPlace(worldChanged){const rail=document.querySelector('.mission-world-tabs'),left=rail?rail.scrollLeft:0,top=window.scrollY;renderCombat();const next=document.querySelector('.mission-world-tabs');if(next)next.scrollLeft=left;window.scrollTo(window.scrollX,top);requestAnimationFrame(()=>{const r=document.querySelector('.mission-world-tabs');if(r){r.scrollLeft=left;const active=worldChanged&&r.querySelector('.active,[aria-pressed="true"],[aria-current]');if(active){const a=active.getBoundingClientRect(),box=r.getBoundingClientRect();if(a.left<box.left||a.right>box.right)r.scrollLeft+=a.left<box.left?a.left-box.left-12:a.right-box.right+12;}}window.scrollTo(window.scrollX,top);});}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;if(b.dataset.missionWorld){const mode=b.dataset.missionMode;missionSelection[mode]={world:mode==='raid'?b.dataset.missionWorld:Number(b.dataset.missionWorld),act:null};missionRenderKeepingPlace(true);}else if(b.dataset.missionAct){missionSelection[b.dataset.missionMode].act=Number(b.dataset.missionAct);missionRenderKeepingPlace();}else if(b.hasAttribute('data-update-log'))openUpdateLog();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
const yuroUpdateEntries=[{version:'HALLOWEEN',title:'LES INVITÉS DE MINUIT'}];
function updateLogHTML(){return halloweenUpdateLogHTML();}
function updateLogPreferenceKey(){const id=typeof cloudIdentity==='function'?cloudIdentity():null;return 'yuro-update-preference:'+String(id||'local');}
function updateLogPreference(){try{return JSON.parse(localStorage.getItem(updateLogPreferenceKey()))||{};}catch{return {};}}
function updateLogDay(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
const updateLogVersion='3.1-la-meteo-de-yuro';
function updateLogShouldAutoOpen(){const p=updateLogPreference();return p.version!==updateLogVersion||(!p.disabled&&p.lastShown!==updateLogDay());}
function updateLogRememberToday(disabled=updateLogPreference().disabled===true){try{localStorage.setItem(updateLogPreferenceKey(),JSON.stringify({disabled,lastShown:updateLogDay(),version:updateLogVersion}));}catch{}}
if(!globalThis.__yuroSkip)try{document.addEventListener('change',e=>{if(e.target.id==='updateLogNever')updateLogRememberToday(e.target.checked);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
function openUpdateLog(){let dialog=document.getElementById('updateLogDialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='updateLogDialog';dialog.className='update-log-dialog';dialog.setAttribute('aria-label','Journal des mises à jour');document.body.append(dialog);}dialog.innerHTML=updateLogHTML();const preferences=document.createElement('div');preferences.className='update-log-preferences';preferences.innerHTML='<label><input type="checkbox" id="updateLogNever"> Ne plus afficher automatiquement</label><span>Le journal reste accessible depuis « Update Log ».</span>';(dialog.querySelector('.u05-content')||dialog.querySelector('.hl-header'))?.append(preferences);preferences.querySelector('input').checked=updateLogPreference().disabled;if(!dialog.open)showDialog('updateLogDialog');updateLogRememberToday();if(yuroUpdateEntries[0])localStorage.setItem('yuro-last-update',yuroUpdateEntries[0].version);}
if(!globalThis.__yuroSkip)try{document.addEventListener('change',event=>{if(event.target.id==='updateLogLogin')localStorage.setItem('yuro-update-on-login',event.target.checked?'on':'off');if(event.target.id==='updateLogVersion')document.getElementById('updateLogDialog').innerHTML=updateLogHTML(Number(event.target.value));});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
let updateNav;
if(!globalThis.__yuroSkip)try{updateNav=document.createElement('button');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{updateNav.className='header-community-button header-update-log';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{updateNav.setAttribute('data-update-log','');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{updateNav.innerHTML='✧ Update Log';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{document.querySelector('.topbar [data-view="quests"]')?.after(updateNav);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{{const autoLog=()=>{if(yuroUpdateEntries[0]&&updateLogShouldAutoOpen())openUpdateLog();};if(document.readyState==='complete')setTimeout(autoLog,0);else window.addEventListener('load',()=>setTimeout(autoLog,0),{once:true});}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{if(view==='combat'&&['story','raid'].includes(storyMode)&&!state.story.battle)renderCombat();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
function missionWorldCardHTML(world,raid,cleared){const levels=(raid?raidLevels:storyLevels).filter(l=>raid?l.raidWorld===world.id:l.worldId===world.id),enemy=raid?raidBoss(levels[0]):storyWorldCards(world.id)[0],image=world.image||world.background||(enemy?levelEnemyImage(levels[0],enemy):''),done=levels.filter(l=>cleared.includes(l.id)).length;return `${levels.length&&done===levels.length?'<b class="mission-world-complete" aria-label="Monde terminé">✓</b>':''}${image?`<img src="${escapeHTML(image)}" alt="" loading="lazy">`:''}<span><small>${escapeHTML(world.series||'MONDE')}</small><strong>${escapeHTML(world.title||world.series)}</strong><em>${done}/${levels.length} actes terminés</em></span><i style="width:${levels.length?done/levels.length*100:0}%"></i>`;}
let headerExtras;
if(!globalThis.__yuroSkip)try{headerExtras=document.createElement('div');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{headerExtras.className='header-extras';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{headerExtras.innerHTML='<button type="button" class="header-community-button extras-trigger" id="headerExtrasTrigger" aria-expanded="false" aria-controls="headerExtrasPanel">Autres <span aria-hidden="true">⌄</span></button><div id="headerExtrasPanel" class="header-extras-panel" hidden aria-label="Autres options"></div>';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
let extrasAnchor;
if(!globalThis.__yuroSkip)try{extrasAnchor=document.querySelector('.header-update-log')||document.getElementById('discordAccountButton');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{extrasAnchor?.before(headerExtras);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
let extrasPanel,extrasTrigger;
if(!globalThis.__yuroSkip)try{extrasPanel=headerExtras.querySelector('.header-extras-panel');
extrasTrigger=headerExtras.querySelector('button');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{for(const [selector,description,icon] of [['.topbar [data-view="friends"]','Tes amis et tes messages','友'],['.topbar [data-view="quests"]','Tes défis et récompenses','☷']]){const button=document.querySelector(selector);if(button){button.dataset.extrasDescription=description;button.dataset.extrasIcon=icon;extrasPanel.append(button);}}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
function setHeaderExtras(open,returnFocus=false){ if(extrasPanel.hidden!==!open)extrasPanel.hidden=!open;if(extrasTrigger.getAttribute('aria-expanded')!==String(open))extrasTrigger.setAttribute('aria-expanded',String(open));if(open)extrasPanel.querySelector('button')?.focus();else if(returnFocus)extrasTrigger.focus();}
if(!globalThis.__yuroSkip)try{extrasTrigger.addEventListener('click',()=>setHeaderExtras(extrasPanel.hidden));
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{if(!event.target.closest?.('.header-extras'))setHeaderExtras(false);else if(event.target.closest('[data-view]'))setHeaderExtras(false);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!extrasPanel.hidden){event.preventDefault();setHeaderExtras(false,true);}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const button=event.target.closest('[data-world-scroll]');if(!button)return; if(matchMedia('(max-width:760px)').matches){const tabs=[...(button.closest('.mission-world-carousel')?.querySelectorAll('.mission-world-tabs>button[data-mission-world]')||[])].filter(t=>!t.disabled),cur=tabs.findIndex(t=>t.getAttribute('aria-pressed')==='true'),next=tabs[cur+Number(button.dataset.worldScroll)];if(next){next.click();requestAnimationFrame(()=>{const r=document.querySelector('.mission-world-tabs'),a=r?.querySelector('[aria-pressed="true"]');if(r&&a)r.scrollTo({left:a.offsetLeft-(r.clientWidth-a.clientWidth)/2,behavior:'auto'});});}return;}const rail=button.closest('.mission-world-carousel')?.querySelector('.mission-world-tabs');rail?.scrollBy({left:Number(button.dataset.worldScroll)*Math.max(240,rail.clientWidth*.7),behavior:reducedMotion()?'auto':'smooth'});});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async event=>{const b=event.target.closest('[data-log-world],[data-log-collection]');if(!b||b.disabled)return;if(b.hasAttribute('data-log-world')){const id=Number(b.dataset.logWorld);if(!storyWorlds.some(w=>w.id===id))return;if(state.story.battle&&!state.story.battle.result||infinityUI.data?.me?.battle&&!infinityUI.data.me.battle.result){notify('Termine ton combat en cours pour explorer ce monde.');return;}closeDialog('updateLogDialog');storyMode='story';storySelectedWorld=id;missionSelection.story={world:id,act:null};try{sessionStorage.setItem('yuro-combat-mode','story');}catch{}await switchView('combat');}else{closeDialog('updateLogDialog');await switchView('collection');const search=document.getElementById('cardSearch');if(search){search.value='Berserk';query='Berserk';renderCardResults();}}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"interface-refresh.js");}
/* studio.js */
globalThis.__yuroSkip=0;
let combatNav,combatMenu;
if(!globalThis.__yuroSkip)try{combatNav=document.querySelector('.primary-nav [data-view="combat"]');
combatMenu=document.createElement('div');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{combatMenu.className='sidebar-combat-menu';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{combatMenu.id='sidebarCombatModes';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{combatMenu.hidden=true;
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
const combatIcons={squad:'<path d="M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11z"/><path d="M3.5 19.5c.6-3.3 2.8-5.3 5.5-5.3s4.9 2 5.5 5.3"/><path d="M16 4.8a3 3 0 0 1 0 5.9M17.6 14.4c1.7.6 2.8 2.4 3.1 5.1"/>',story:'<path d="M4 5.5c2.6-1.3 5.3-1.3 8 0v14c-2.7-1.3-5.4-1.3-8 0z"/><path d="M12 5.5c2.7-1.3 5.4-1.3 8 0v14c-2.6-1.3-5.3-1.3-8 0"/><path d="M7 9.5h2.4M15 9.5h2.4M15 13h2.4"/>',raid:'<path d="M12 3.5c-4.4 0-7.5 3-7.5 7 0 2.4 1.1 4.3 2.9 5.4V19a1 1 0 0 0 1 1h7.2a1 1 0 0 0 1-1v-3.1c1.8-1.1 2.9-3 2.9-5.4 0-4-3.1-7-7.5-7z"/><circle cx="9" cy="11.5" r="1.6"/><circle cx="15" cy="11.5" r="1.6"/><path d="M12 14.5l-1 1.6h2zM10.5 20v-2M13.5 20v-2"/>',ranked:'<path d="M4 8l4 3.5L12 5l4 6.5L20 8l-1.6 10H5.6z"/><path d="M6 21h12"/>',infinity:'<path d="M6 21V9l-1.5-1.5V4h3v2h3V4h3v2h3V4h3v3.5L18 9v12z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4M9.5 11.5h1M13.5 11.5h1"/>',farm:'<path d="M7 3h10M7 21h10M8 3v3.2c0 1.8 1.2 3.4 2.9 4.2L12 11l1.1-.6C14.8 9.6 16 8 16 6.2V3M8 21v-3.2c0-1.8 1.2-3.4 2.9-4.2L12 13l1.1.6c1.7.8 2.9 2.4 2.9 4.2V21"/><path d="M10 18.5h4"/>'};
if(!globalThis.__yuroSkip)try{combatMenu.innerHTML=[['squad','Squad','Compose ton équipe'],['story','Story','Explore les mondes'],['raid','Raid','Affronte les boss'],['ranked','Ranked','Affronte de vrais joueurs'],['infinity','Château de l’infini','Gravis les chambres'],['farm','Farm','Salle du temps · à l’infini']].map(([mode,name,description])=>`<button type="button" data-sidebar-combat="${mode}" class="mode-${mode}" title="${description}"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${combatIcons[mode]}</svg></span><div><strong>${name}</strong><small>${description}</small></div><b aria-hidden="true">›</b></button>`).join('');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{combatNav?.after(combatMenu);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{combatNav?.setAttribute('aria-controls','sidebarCombatModes');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{combatNav?.setAttribute('aria-expanded','false');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{combatNav?.addEventListener('click',()=>{combatMenu.hidden=!combatMenu.hidden;combatNav.setAttribute('aria-expanded',String(!combatMenu.hidden));});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
const originalRenderCombat=renderCombat;
if(!globalThis.__yuroSkip)try{renderCombat=function(){originalRenderCombat();document.querySelectorAll('[data-sidebar-combat]').forEach(b=>{b.classList.toggle('selected',b.dataset.sidebarCombat===storyMode);b.setAttribute('aria-pressed',String(b.dataset.sidebarCombat===storyMode));});};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async event=>{const b=event.target.closest('[data-sidebar-combat]');if(!b)return;const mode=b.dataset.sidebarCombat;if(mode==='infinity'&&state.story.battle&&!state.story.battle.result){notify('Termine ou quitte ton combat actuel.');return;}if(mode!=='infinity'&&mode!=='ranked'&&infinityUI.data?.me?.battle&&!infinityUI.data.me.battle.result){notify('Termine ou abandonne ton combat du château.');return;}storyMode=mode;try{sessionStorage.setItem('yuro-combat-mode',mode);}catch{}if(view==='combat')renderCombat();else await switchView('combat');});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
let studioAudioAt=0;
const studioPaletteSound={tap:'tap',open:'tab',close:'menu-close',reward:'reward',win:'win',loss:'loss'};
function uiSound(kind='tap'){if(!state.sound||document.hidden)return;if(studioPaletteSound[kind]){if(typeof yuroSfx==='function')yuroSfx(studioPaletteSound[kind]);return;}try{if(Date.now()-studioAudioAt<65)return;studioAudioAt=Date.now();const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx)return;const t=ctx.currentTime,out=ctx.createGain();out.gain.value=1;out.connect(ctx.destination);setTimeout(()=>{try{out.disconnect();}catch{}},2600);
 const tone=(type,hz,at,dur,vol,{to,detune}={})=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(hz,at);if(to)o.frequency.exponentialRampToValueAtTime(to,at+dur);if(detune)o.detune.value=detune;g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol,at+Math.min(.015,dur/4));g.gain.exponentialRampToValueAtTime(.0001,at+dur);o.connect(g);g.connect(out);o.start(at);o.stop(at+dur+.02);o.onended=()=>{try{o.disconnect();g.disconnect();}catch{}};};
 
 const noise=(at,dur,vol,type,from,to,q=.8)=>{const shared=typeof yuroSfx==='function'?yuroSfx.noiseBuffer(ctx,'white'):null;if(!shared)return;const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=shared;src.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(from,at);f.frequency.exponentialRampToValueAtTime(to,at+dur);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol,at+dur*.25);g.gain.exponentialRampToValueAtTime(.0001,at+dur);src.connect(f);f.connect(g);g.connect(out);src.start(at);src.stop(at+dur+.02);src.onended=()=>{try{src.disconnect();f.disconnect();g.disconnect();}catch{}};};
 if(kind==='attack'){noise(t,.09,.09,'lowpass',2500,300);tone('sine',150,t,.16,.07,{to:48});} 
 else if(kind==='skill'){tone('sine',520,t,.42,.03,{to:1560});tone('sine',780,t+.05,.38,.016,{to:2340,detune:9});noise(t+.08,.32,.018,'highpass',3500,9000);} 
}catch{}}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const b=event.target.closest('button');if(!b||b.disabled||!b.matches('[data-story-action],[data-infinity-action]'))return;uiSound(b.matches('[data-story-action="skill"],[data-infinity-action="skill"]')?'skill':'attack');},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
let lastResultKey='';
if(!globalThis.__yuroSkip)try{new MutationObserver(()=>{const result=document.querySelector('.story-end-screen');if(!result){lastResultKey='';return;}const battle=storyMode==='infinity'?infinityUI.data?.me?.battle:state.story.battle,key=storyMode+':'+(battle?.room||battle?.level)+':'+battle?.turn+':'+battle?.result;if(key===lastResultKey)return;lastResultKey=key;const won=result.classList.contains('won');uiSound(won?'win':'loss');if(!reducedMotion()){const particles=document.createElement('div');particles.className='result-particles';particles.setAttribute('aria-hidden','true');particles.innerHTML=Array.from({length:14},(_,i)=>`<i style="--n:${i};--spark:${won?'#a4f6bd':'#ef9aa9'}"></i>`).join('');result.append(particles);}}).observe(document.getElementById('viewRoot'),{childList:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{renderQuests=function(){const progress=currentQuestProgress(),period=questSelectedPeriod,list=questDefinitions.filter(q=>q.period===period),earned=list.filter(q=>progress[period].claimed.includes(q.id)),total=list.reduce((n,q)=>n+q.ki,0);$('viewRoot').innerHTML=`<section class="quest-page quest-studio"><header class="studio-page-hero"><div><span class="eyebrow">LE TABLEAU DES AVENTURES</span><h1>Petits défis.<br><em>Grandes découvertes.</em></h1><p>Chaque action fait avancer ton aventure. Récolte tes ki avant le renouvellement.</p></div><div class="quest-studio-total"><span>RÉCOMPENSES DE LA PÉRIODE</span><strong>${total}<small> KI</small></strong><b>${earned.length}/${list.length} récupérées</b></div></header>${claimAllQuestsHTML()}<nav class="quest-studio-tabs" aria-label="Période des quêtes">${[['halfhour','⚡','30 minutes','Les défis express'],['daily','☀','Aujourd’hui','Le rendez-vous du jour'],['weekly','✦','Cette semaine','Les grands objectifs']].map(([key,icon,title,sub])=>`<button data-quest-period="${key}" aria-pressed="${period===key}" class="${period===key?'active':''}"><b>${icon}</b><span><strong>${title}</strong><small>${sub}</small></span></button>`).join('')}</nav><div class="quest-studio-line"><span>${period==='halfhour'?'<span id="questCountdown"></span>':period==='daily'?'Renouvellement à minuit · Paris':'Renouvellement le lundi · Paris'}</span><strong>${list.filter(q=>progress[period].counts[q.event]>=q.goal).length} objectifs terminés</strong></div><div class="quest-grid">${list.map((q,i)=>{const count=Math.min(q.goal,progress[period].counts[q.event]),received=progress[period].claimed.includes(q.id),done=count===q.goal;return `<article class="quest-card ${received?'claimed':done?'complete':''}" style="--quest-accent:${['#65d9be','#b59aff','#ffcb73'][i%3]};--card-i:${i}"><header><span class="quest-card-icon">${q.icon}</span><b>0${i+1}</b></header><span class="eyebrow">${received?'✓ RÉCUPÉRÉE':done?'✦ PRÊTE À RÉCUPÉRER':'UNE ÉTAPE À LA FOIS'}</span><h2>${q.title}</h2><p>${q.description}</p><div class="quest-meter" role="progressbar" aria-label="${q.title}" aria-valuemin="0" aria-valuemax="${q.goal}" aria-valuenow="${count}"><i style="width:${count/q.goal*100}%"></i></div><div class="quest-progress"><span>${count} / ${q.goal}</span><strong>+${q.ki}<small> KI</small></strong></div><button class="btn ${done?'primary':'ghost'}" data-claim-quest="${q.id}" ${!done||received?'disabled':''}>${received?'✓ Récompense reçue':done?'Récupérer la récompense →':'Objectif en cours'}</button></article>`;}).join('')}</div></section>`;updateQuestCountdown();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
let friendsFilter='all';
if(!globalThis.__yuroSkip)try{renderFriends=function(){const d=friendsUI.data,all=d?.friends||[],peer=all.find(f=>f.id===friendsUI.peer&&f.status==='accepted'),friends=all.filter(f=>friendsFilter==='all'||(friendsFilter==='accepted'?f.status==='accepted':f.status!=='accepted'));$('viewRoot').innerHTML=`<section class="friends-page friends-studio"><header class="studio-page-hero"><div><span class="eyebrow">COLLECTIONNER, ENSEMBLE</span><h1>Tes alliés<br><em>du multivers.</em></h1><p>Retrouve tes amis, partage tes découvertes et prépare vos prochaines aventures.</p></div><div class="friends-studio-count"><strong>${all.filter(f=>f.status==='accepted').length}</strong><span>AMIS</span></div></header><div class="friends-status-line"><p id="friendsStatus" role="status">${escapeHTML(friendsUI.error||(!d?'Connexion au service…':''))}</p><button class="btn ghost small" data-friends-refresh>↻ Actualiser</button></div><section class="friends-invite"><div><span class="eyebrow">NOUVEAU COMPAGNON</span><h2>Ajoute un ami.</h2>${d?`<small>Ton code : <b>${escapeHTML(d.accountId)}</b></small>`:'<small>Connecte ton compte pour retrouver tes liens.</small>'}</div><form id="friendAddForm" class="friend-add"><label class="sr-only" for="studioFriendCode">Code ami</label><input id="studioFriendCode" name="target" pattern="[a-fA-F0-9-]{36}" minlength="36" maxlength="36" required placeholder="Colle le code ami du joueur"><button class="btn primary">＋ Ajouter</button></form></section><div class="friends-layout"><aside><nav class="friends-studio-tabs" aria-label="Filtrer les amis">${[['all','Tous'],['accepted','Amis'],['requests','Demandes']].map(([key,label])=>`<button data-friends-filter="${key}" aria-pressed="${friendsFilter===key}">${label}</button>`).join('')}</nav>${friends.length?friends.map(f=>`<article class="friend-row ${f.id===friendsUI.peer?'selected':''}"><span class="friend-initial">${escapeHTML(f.name.slice(0,1).toUpperCase())}</span><div><strong>${escapeHTML(f.name)}</strong><small>${f.status==='accepted'?'Ami · conversation privée':f.incoming?'Demande reçue':'Demande envoyée'}</small></div><div class="friend-row-actions">${f.status==='accepted'?`<button class="btn ghost small" data-friend-chat="${f.id}">Ouvrir ↗</button><button class="btn primary small" data-friend-duel="${f.id}">⚔ Défier</button>`:f.incoming?`<button class="btn primary small" data-friend-action="accept" data-friend-target="${f.id}">Accepter</button>`:''}<button class="btn ghost small" data-friend-action="${f.status==='accepted'?'remove':f.incoming?'decline':'cancel'}" data-friend-target="${f.id}">${f.status==='accepted'?'Retirer':f.incoming?'Refuser':'Annuler'}</button></div></article>`).join(''):'<div class="friends-empty friends-studio-empty"><b>♧</b><h3>Une aventure à partager.</h3><p>Tes amis et tes demandes apparaîtront ici.</p></div>'}</aside><section class="friend-conversation">${peer?`<header><span class="friend-initial">${escapeHTML(peer.name.slice(0,1))}</span><div><h3>${escapeHTML(peer.name)}</h3><small>Conversation privée</small></div></header><div id="friendMessages" class="friend-messages" role="log" aria-label="Conversation avec ${escapeHTML(peer.name)}"></div><form id="friendMessageForm"><label class="sr-only" for="friendText">Ton message</label><textarea id="friendText" name="text" maxlength="1000" rows="2" required placeholder="Partage ta dernière découverte…">${escapeHTML(friendsUI.draft)}</textarea><button class="btn primary">Envoyer ↗</button></form>`:'<div class="friends-studio-empty"><b>✉</b><h3>Votre prochain échange commence ici.</h3><p>Sélectionne un ami pour ouvrir votre conversation.</p><small>Seuls les amis acceptés peuvent échanger des messages.</small></div>'}</section></div></section>`;renderFriendMessages();if(!d&&!friendsUI.error&&!friendsUI.busy)loadFriends();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest('[data-friends-filter]');if(b){friendsFilter=b.dataset.friendsFilter;renderFriends();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
let profileStudioPanel='home',profileStudioQuery='',profileBannerPreview=null;
function studioBanners(){return [{id:'none',name:'Sans bannière',description:'Un fond noir, tout simplement.',image:'',unlocked:true},...storyWorlds.map(w=>({id:'world-'+w.id,name:w.title||w.series,description:'Termine tous les actes de '+(w.title||w.series)+'.',image:w.background||w.image||storyWorldCards(w.id)[0]?.image||'',unlocked:storyLevels.filter(l=>l.worldId===w.id).every(l=>state.story.cleared.includes(l.id))}))];}
function studioBanner(p){return profileBannerPreview!==null?profileBannerPreview:p.banner||studioBanners().find(b=>b.id===p.bannerPreset)?.image||'';}
function saveStudioProfile(p){localStorage.setItem(playerProfileKey(),JSON.stringify(normalizePlayerProfile(p)));if(typeof queueCloudSave==='function')queueCloudSave();}
function profileStudioList(){const p=readPlayerProfile(),m=playerProfileMetrics(),goals=playerMilestones(m,syncPlayerProgress()),q=normalize(profileStudioQuery);if(profileStudioPanel==='titles')return (typeof myCosmetics==='function'&&typeof yuroTitleById==='function'?(()=>{const c=myCosmetics();return (typeof yuroHonorTitles!=='undefined'?yuroHonorTitles.filter(t=>!c.titles.includes(t.id)&&normalize(t.name).includes(q)).map(t=>{const held=(typeof yuroHonorsOf==='function'?yuroHonorsOf({mine:true}):[]).some(h=>h[0]==='ranked'&&h[1]===t.rank);return `<article class="profile-studio-option title-bought title-honor${held?'':' is-locked'}"><div>${yuroTitleBadge(t,'m')}<p>${held?'Tu es Top '+t.rank+' du Ranked : récupère ce titre.':'Réservé au Top '+t.rank+' du classement Ranked.'}</p></div><button ${held?'data-honor-claim="'+t.id+'"':'disabled'}>${held?'Récupérer':'Top '+t.rank}</button></article>`;}).join(''):'')+ (typeof yuroTowerTitles!=='undefined'?yuroTowerTitles.filter(t=>!c.titles.includes(t.id)&&normalize(t.name).includes(q)).map(t=>{const best=typeof yuroTowerBestKnown==='function'?yuroTowerBestKnown():null,can=best===null||best>=t.room;return `<article class="profile-studio-option title-bought title-honor${can?'':' is-locked'}"><div>${yuroTitleBadge(t,'m')}<p>Franchis la chambre ${t.room} du Château pour l’obtenir, gratuitement.</p></div><button ${can?'data-tower-title="'+t.id+'"':'disabled'}>${can?'Récupérer':'Chambre '+t.room}</button></article>`;}).join(''):'')+ c.titles.map(yuroTitleById).filter(t=>t&&(t.image||t.currency==='partner')&&normalize(t.name).includes(q)).map(t=>`<article class="profile-studio-option title-bought${t.image?' title-plate':''}"><div>${yuroTitleBadge(t,t.image?'m':'s')}${t.bare?`<strong class="pm-title-name">${escapeHTML(t.name)}</strong>`:''}<p>${t.pass?'Titre premium du passe de combat.':t.tower?'Obtenu au Château : il reste à toi.':t.image?'Titre d’honneur du Top '+t.rank+' Ranked.':'Titre de l’événement Yuro.'}</p></div><button data-cosmetic-title="${t.id}" ${c.title===t.id?'disabled':''} class="${c.title===t.id?'equipped':''}">${c.title===t.id?'Équipé':'Équiper'}</button></article>`).join('');})():'');return studioBanners().filter(b=>normalize(b.name).includes(q)).map(b=>`<article class="profile-studio-option banner-option" style="--banner:url('${escapeHTML(b.image)}')"><div><strong>${escapeHTML(b.name)}</strong><p>${escapeHTML(b.description)}</p></div><button data-studio-banner-preview="${b.id}" aria-label="Aperçu de ${escapeHTML(b.name)}">◎</button><button data-studio-banner="${b.id}" ${!b.unlocked||(p.bannerPreset===b.id&&!p.banner)?'disabled':''}>${p.bannerPreset===b.id&&!p.banner?'Équipée':b.unlocked?'Équiper':'Verrouillée'}</button></article>`).join('');}
if(!globalThis.__yuroSkip)try{renderProfile=function(){const p=readPlayerProfile(),m=playerProfileMetrics(),progress=syncPlayerProgress(),level=playerLevel(progress),user=typeof discordAccount!=='undefined'?discordAccount.user:null,name=p.name||user?.name||'Collectionneur',vitrine=profileVitrine(m,p),featured=vitrine.find(Boolean)||m.owned[0],avatar=p.avatar||user?.avatar,title=playerMilestones(m,progress).find(g=>g.id===p.title&&g.current>=g.target)?.title||'Collectionneur',banner=studioBanner(p),editing=profileStudioPanel!=='home';$('viewRoot').innerHTML=`<section class="profile-studio ${editing?'is-editor':''} ${editing?'banner-library-only':''} ${banner?'has-banner':'no-banner'}" style="--profile-banner:${banner?`url('${escapeHTML(banner)}')`:'none'}"><header class="profile-studio-top"><h1>✥ ${editing?profileStudioPanel==='titles'?'Titres':'Bannières':'Profil'}</h1><button data-studio-directory>⌕ Rechercher un joueur</button><button data-studio-panel="home" class="studio-close" aria-label="${editing?'Retour au profil':'Fermer le profil'}">✕</button></header><div class="profile-studio-directory" hidden>${profileDirectoryHTML()}</div>${editing?`<div class="profile-studio-editor"><section class="studio-editor-library"><label class="studio-search">⌕ <input id="profileStudioSearch" type="search" placeholder="Rechercher…" aria-label="Rechercher une personnalisation" value="${escapeHTML(profileStudioQuery)}"></label><div id="profileStudioList">${profileStudioList()}</div></section></div><footer class="profile-studio-footer"><button data-studio-panel="home">← Retour au profil</button></footer>`:`<div class="profile-studio-scene"><div class="studio-identity"><div class="studio-identity-avatar">${avatar?`<img src="${escapeHTML(avatar)}" alt="Avatar">`:escapeHTML(name.charAt(0))}</div><div><span class="studio-title-badge">✦ ${escapeHTML(title)}</span><h2>${escapeHTML(name)}</h2><p>${escapeHTML(p.bio||'Une carte, une histoire. La tienne commence ici.')}</p></div></div><div class="studio-profile-content"><section class="studio-vitrine" aria-label="Mes quatre cartes en vitrine">${Array.from({length:4},(_,i)=>profileSlotHTML(vitrine[i],i)).join('')}</section><section class="studio-stats"><header>${avatar?`<img src="${escapeHTML(avatar)}" alt="">`:'<b>✦</b>'}<div><strong>Niveau ${level.level}</strong><span>${escapeHTML(name)}</span></div></header><div class="studio-xp"><span>Niv. ${level.level}</span><strong>${level.current} / ${level.next} XP</strong><i style="width:${level.current}%"></i></div>${[['Collection',m.owned.length+' / '+m.total],['Complétion',m.percent+' %'],['Boosters ouverts',progress.opened],['Exemplaires',m.copies],['Mondes terminés',storyWorlds.filter(w=>storyLevels.filter(l=>l.worldId===w.id).every(l=>state.story.cleared.includes(l.id))).length],['Victoires Story',state.story.wins],['Victoires Raid',state.story.raidWins],['Record Château',infinityUI.data?.me?.best??'—'],['Ki gagnés en revente',progress.earned.toLocaleString('fr-FR')]].map(([label,value])=>`<div class="studio-stat-row"><span>${label}</span><strong>${value}</strong></div>`).join('')}</section></div></div>${profileWishlistHTML(p)}<footer class="profile-studio-footer"><button data-studio-panel="titles">✦ Titres</button><button data-studio-panel="banners">▧ Bannières</button><button data-studio-avatar>✎ Éditer mon avatar</button></footer>`}</section><div class="profile-studio-settings" ${editing?'hidden':''}>${profileSettingsHTML(user,p,m)}</div>`;if(typeof loadProfileDirectoryStatus==='function')loadProfileDirectoryStatus();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',event=>{if(event.target.id==='profileStudioSearch'){profileStudioQuery=event.target.value;$('profileStudioList').innerHTML=profileStudioList();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;if(b.dataset.studioPanel){if(b.dataset.studioPanel==='home'&&profileStudioPanel==='home'){switchView('collection');return;}profileStudioPanel=b.dataset.studioPanel;profileStudioQuery='';profileBannerPreview=null;renderProfile();}else if(b.hasAttribute('data-studio-title')){const id=b.dataset.studioTitle,m=playerProfileMetrics(),g=playerMilestones(m,syncPlayerProgress()).find(g=>g.id===id);if(id&&(!g||g.current<g.target))return;const setTitle=()=>{const p=readPlayerProfile();p.title=id;saveStudioProfile(p);renderProfile();uiSound('reward');}; if(typeof myBoughtTitle==='function'&&myBoughtTitle()&&typeof cosmeticRun==='function')cosmeticRun({kind:'cosmetic-title',item:null},()=>equipTitle(null)).then(ok=>{if(!ok)return;setTitle();if(typeof syncPublishedWishlist==='function')syncPublishedWishlist();});else setTitle();}else if(b.dataset.studioBanner){const banner=studioBanners().find(x=>x.id===b.dataset.studioBanner);if(!banner?.unlocked)return;const p=readPlayerProfile();p.bannerPreset=banner.id;p.banner='';profileBannerPreview=null;saveStudioProfile(p);renderProfile();uiSound('reward');}else if(b.dataset.studioBannerPreview){const banner=studioBanners().find(x=>x.id===b.dataset.studioBannerPreview);if(banner){profileBannerPreview=banner.image;renderProfile();}}else if(b.hasAttribute('data-studio-avatar')){document.querySelector('.profile-studio-settings')?.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'});document.querySelector('#playerProfileForm input[name="playerName"]')?.focus({preventScroll:true});}else if(b.hasAttribute('data-studio-directory')){const section=document.querySelector('.profile-studio-directory');section.hidden=!section.hidden;if(!section.hidden)document.getElementById('profileSearchInput')?.focus();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{if(view==='profile')renderProfile();else if(view==='quests')renderQuests();else if(view==='friends')renderFriends();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
function studioQuestReady(){const progress=currentQuestProgress();return questDefinitions.some(q=>progress[q.period].counts[q.event]>=q.goal&&!progress[q.period].claimed.includes(q.id));}
function updateExtrasQuestAlert(){const extras=document.getElementById('headerExtrasTrigger');const stale=extras?.querySelector('.extras-quest-alert');if(stale){stale.remove();extras.setAttribute('aria-label','Autres');}const trigger=document.querySelector('[data-view="quests"]');if(!trigger)return;let badge=trigger.querySelector('.extras-quest-alert');if(!badge){badge=document.createElement('span');badge.className='extras-quest-alert';badge.textContent='!';badge.setAttribute('aria-hidden','true');badge.hidden=true;trigger.append(badge);}const ready=studioQuestReady(),label=ready?'Quêtes · récompense disponible':'Quêtes';if(badge.hidden!==!ready)badge.hidden=!ready;if(trigger.getAttribute('aria-label')!==label)trigger.setAttribute('aria-label',label);}
const studioRecordQuest=recordQuestActivity;
if(!globalThis.__yuroSkip)try{recordQuestActivity=function(...args){const result=studioRecordQuest(...args);updateExtrasQuestAlert();return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
const studioClaimQuest=claimQuest;
if(!globalThis.__yuroSkip)try{claimQuest=function(...args){const result=studioClaimQuest(...args);updateExtrasQuestAlert();return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{updateExtrasQuestAlert();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{setInterval(()=>{if(!document.hidden)updateExtrasQuestAlert();},5000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
let rankingNav,rankingMenu;
if(!globalThis.__yuroSkip)try{rankingNav=document.querySelector('.primary-nav [data-view="ranking"]');
rankingMenu=document.createElement('div');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{rankingMenu.className='sidebar-combat-menu sidebar-ranking-menu';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{rankingMenu.id='sidebarRankingModes';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{rankingMenu.hidden=true;
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{rankingMenu.innerHTML='<button data-sidebar-ranking="ki" class="mode-ki"><span>◈</span><div><strong>Fortune en ki</strong><small>Les plus grandes fortunes</small></div><b>›</b></button><button data-sidebar-ranking="collection" class="mode-story"><span>▦</span><div><strong>Collection</strong><small>Les albums les plus complets</small></div><b>›</b></button>';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{rankingNav?.after(rankingMenu);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{rankingNav?.setAttribute('aria-controls',rankingMenu.id);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{rankingNav?.setAttribute('aria-expanded','false');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{rankingNav?.addEventListener('click',()=>{rankingMenu.hidden=!rankingMenu.hidden;rankingNav.setAttribute('aria-expanded',String(!rankingMenu.hidden));});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
const studioRenderRanking=renderLeaderboard;
if(!globalThis.__yuroSkip)try{renderLeaderboard=function(){studioRenderRanking();rankingMenu.querySelectorAll('button').forEach(b=>{const selected=b.dataset.sidebarRanking===rankingMode;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));});};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const b=event.target.closest('[data-sidebar-ranking]');if(!b)return;rankingMode=b.dataset.sidebarRanking;collectionRankingExpanded=false;if(view==='ranking')renderLeaderboard();else switchView('ranking');});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
let headerQuestTab,headerLogTab;
if(!globalThis.__yuroSkip)try{headerQuestTab=document.querySelector('[data-view="quests"]');
headerLogTab=document.querySelector('.header-update-log');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
if(!globalThis.__yuroSkip)try{if(headerQuestTab&&headerLogTab){headerQuestTab.classList.add('header-quest-tab');headerLogTab.after(headerQuestTab);}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"studio.js");}
/* profile-collections.js */
globalThis.__yuroSkip=0;
let yuroCollectionSkip;
if(!globalThis.__yuroSkip)try{yuroCollectionSkip=new Set(['Exclusive','Transcendant']);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"profile-collections.js");}
function yuroCollectionCountable(c){return !!c&&!c.retired&&!c.adminArchived&&!yuroCollectionSkip.has(c.rarity)&&!c.halloweenOnly&&!c.halloweenExclusive&&!(typeof isRankedRoyalCard==='function'&&isRankedRoyalCard(c))&&String(c.series||'').trim()&&c.series!=='Créations originales';}
const yuroCollectionRank=['Commun','Rare','Épique','Légendaire','Mythique','Secret'];
function yuroCollectionCover(series){let best=null;for(const c of (typeof cards!=='undefined'?cards:[]))if(c.series===series&&c.image&&yuroCollectionCountable(c)){const r=yuroCollectionRank.indexOf(c.rarity),b=best?yuroCollectionRank.indexOf(best.rarity):-1;if(!best||r>b||(r===b&&(c.popularity||0)>(best.popularity||0)))best=c;}return best;}
function yuroCollections(qty=typeof state!=='undefined'?state.qty:[]){const by=new Map();
 for(const c of (typeof cards!=='undefined'?cards:[])){if(!yuroCollectionCountable(c))continue;const s=c.series;let e=by.get(s);if(!e){e={series:s,owned:0,total:0};by.set(s,e);}e.total++;if(Number(qty?.[c.id])>0)e.owned++;}
 const list=[...by.values()].filter(e=>e.total>=2).map(e=>({...e,done:e.owned>=e.total,pct:Math.round(e.owned/e.total*100)}));
 list.sort((a,b)=>b.done-a.done||b.pct-a.pct||b.total-a.total||a.series.localeCompare(b.series,'fr'));
 return {list,done:list.filter(e=>e.done),total:list.length};}
function yuroCollectionChip(e){const cover=yuroCollectionCover(e.series),esc=typeof escapeHTML==='function'?escapeHTML:String;
 return `<li class="pcol-chip ${e.done?'is-done':''}" title="${esc(e.series)} · ${e.done?e.total+' cartes, complète':e.owned+'/'+e.total}">${cover?`<img src="${esc(cover.image)}" alt="" loading="lazy" draggable="false">`:'<span class="pcol-noart" aria-hidden="true">◎</span>'}<b>${esc(e.series)}</b>${e.done?'':`<small>${e.owned}/${e.total}</small>`}</li>`;}
function profileCollectionsHTML(opts={}){const c=yuroCollections(),limit=Number.isInteger(opts.limit)?opts.limit:Infinity,shown=c.done.slice(0,limit),rest=c.done.length-shown.length,near=opts.near?c.list.filter(e=>!e.done&&e.owned>0).slice(0,6):[];
 return `<section class="pm-panel pcol" aria-labelledby="pcolTitle"><header class="pm-head"><span class="pm-label" id="pcolTitle">Collections d’anime</span><b class="pm-count">${c.done.length}<small>/${c.total}</small></b></header>
  ${c.done.length?`<ul class="pcol-chips">${shown.map(yuroCollectionChip).join('')}${rest>0&&opts.more?`<li><button type="button" class="pcol-more" data-pm-tab="collections">+${rest} · voir tout</button></li>`:''}</ul>`:'<p class="pcol-empty">Aucune série complète pour l’instant. Possède toutes les cartes d’un anime pour l’afficher ici.</p>'}
  ${near.length?`<h3 class="pcol-sub">Presque complètes</h3><ul class="pcol-chips is-near">${near.map(yuroCollectionChip).join('')}</ul>`:''}</section>`;}
function sharedCollectionsHTML(col,opts={}){if(!col||!Array.isArray(col.done))return '';const known=new Map(yuroCollections([]).list.map(e=>[e.series,e]));const done=[...new Set(col.done)].filter(s=>typeof s==='string'&&known.has(s)).map(s=>({...known.get(s),owned:known.get(s).total,done:true,pct:100}));
 const lim=Number.isInteger(opts.limit)?opts.limit:12,first=done.slice(0,lim),rest=done.slice(lim);
 return `<section class="pm-panel pcol" aria-labelledby="pcolShared"><header class="pm-head"><span class="pm-label" id="pcolShared">Collections d’anime</span><b class="pm-count">${done.length}<small>/${known.size}</small></b></header>${done.length?`<ul class="pcol-chips">${first.map(yuroCollectionChip).join('')}</ul>${rest.length&&opts.more?`<ul class="pcol-chips pcol-more-row"><li><button type="button" class="pcol-more" data-pc-tab="collections">+${rest.length} · voir tout</button></li></ul>`:rest.length?`<details class="pcol-rest"><summary>+${rest.length} autres séries</summary><ul class="pcol-chips">${rest.map(yuroCollectionChip).join('')}</ul></details>`:''}`:'<p class="pcol-empty">Aucune série complète pour l’instant.</p>'}</section>`;}
function publicCollectionsSnapshot(){const c=yuroCollections();return {done:c.done.map(e=>e.series).slice(0,80),total:c.total};}
/* profile-v2.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof renderProfile!=='function')return;
 const studioRender=renderProfile;
 const N=v=>(Number(v)||0).toLocaleString('fr-FR');
 let pmEditOpen=false,pmTab='';
 
 function ledgerHTML(m,progress,rar,colDone,level){
  const worlds=typeof storyWorlds!=='undefined'?storyWorlds.filter(w=>storyLevels.filter(l=>l.worldId===w.id).every(l=>state.story.cleared.includes(l.id))).length:0;
  const castle=typeof infinityUI!=='undefined'?infinityUI.data?.me?.best:null,num=v=>v!=null?N(v):'—',toNext=Math.max(0,(level.next||0)-(level.current||0));
  return `<dl class="pm5-ledger">${pm5Row('Niveau',`${level.level}${level.next?`<small> · ${N(toNext)} XP avant le niveau ${level.level+1}</small>`:''}`)}${pm5Row('Cartes uniques',`${N(m.owned.length)}<small>/${N(m.total)}</small>`)}${pm5Row('Complétion',`${N(m.percent)}<small>%</small>`)}${pm5RarRow(rar)}
   ${pm5Row('Animes complets',N(colDone))}${pm5Row('Boosters ouverts',num(progress.opened))}${pm5Row('Exemplaires',num(m.copies))}${pm5Row('Mondes finis',num(worlds))}
   ${pm5Row('Victoires Story · Raid',`${num(state.story?.wins)}<small> · </small>${num(state.story?.raidWins)}`)}${pm5Row('Record Château',num(castle))}${pm5Row('Ki de revente',num(progress.earned))}</dl>`;}
 
 function pmTitlesHTML(){if(typeof profileStudioList!=='function'||typeof profileStudioPanel==='undefined')return '';const panel=profileStudioPanel,q=typeof profileStudioQuery!=='undefined'?profileStudioQuery:'';
  try{profileStudioPanel='titles';if(typeof profileStudioQuery!=='undefined')profileStudioQuery='';return `<div class="pm-titles-inline" aria-label="Mes titres">${profileStudioList()}</div>`;}catch{return '';}finally{profileStudioPanel=panel;if(typeof profileStudioQuery!=='undefined')profileStudioQuery=q;}}
  
 function pmFramesHTML(){if(typeof myCosmetics!=='function'||typeof yuroFrameById!=='function')return '';const c=myCosmetics(),own=c.owned.map(yuroFrameById).filter(f=>f&&f.image&&!f.variantOf);if(!own.length&&!c.frame)return '';
   let ph='';try{const pp=typeof readPlayerProfile==='function'?readPlayerProfile():{},u=typeof discordAccount!=='undefined'?discordAccount.user:null,src=pp.avatar||u?.avatar;ph=src?`<img src="${escapeHTML(src)}" alt="" draggable="false">`:'';}catch{}
  const cur=c.frame,vars=f=>typeof yuroPassFrames!=='undefined'?yuroPassFrames.filter(v=>v.variantOf===f.id):[];
  const items=own.map(f=>{const vs=vars(f),all=[f,...vs],on=all.some(x=>x.id===cur),shown=all.find(x=>x.id===cur)||f;
    
   const prevs=all.map(x=>`<span class="pm-frame-prev${x===shown?' is-shown':''}" data-shape-id="${x.id}">${yuroFramed('<span class="pm-frame-av">'+ph+'</span>',x.id,'m')}</span>`).join('');
   const seg=vs.length?`<span class="pm-shape-seg" role="group" aria-label="Forme du cadre">${all.map(x=>`<button type="button" data-frame-shape="${x.id}" aria-pressed="${x===shown}">${x.shape==='round'?'Rond':'Carré'}</button>`).join('')}</span>`:'';
   const btn=shown.id===cur?`<button data-cosmetic-equip="" class="equipped">Retirer</button>`:`<button data-cosmetic-equip="${shown.id}">Équiper</button>`;
   return `<article class="profile-studio-option frame-plate${on?' is-on':''}" data-cur="${on?cur:''}"><div><span class="pm-frame-stage">${prevs}</span>${seg}<strong>${escapeHTML(f.name)}</strong><p>${escapeHTML(f.hint||'')}</p></div>${btn}</article>`;}).join('');
  return `<h4 class="pm-titles-h">Choisir mon cadre</h4><div class="pm-titles-inline pm-frames-inline">${items}${cur&&!own.some(f=>f.id===cur||vars(f).some(v=>v.id===cur))?`<article class="profile-studio-option frame-plate"><div><strong>Cadre actuel</strong><p>Ancien cadre.</p></div><button data-cosmetic-equip="">Retirer</button></article>`:''}</div>`;}
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-frame-shape]');if(!b||b.closest('[data-react-island]'))return;e.preventDefault();const art=b.closest('.frame-plate');if(!art)return;const id=b.dataset.frameShape;
  art.querySelectorAll('[data-frame-shape]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));art.querySelectorAll('[data-shape-id]').forEach(x=>x.classList.toggle('is-shown',x.dataset.shapeId===id));
  const eq=art.querySelector(':scope>button[data-cosmetic-equip]');if(eq){const worn=art.dataset.cur===id;eq.dataset.cosmeticEquip=worn?'':id;eq.classList.toggle('equipped',worn);eq.textContent=worn?'Retirer':'Équiper';}});
 function goalsHTML(goals,p){return goals.map(g=>{const ok=g.current>=g.target,pct=Math.min(100,Math.round(Math.min(g.current,g.target)/g.target*100));
  return `<li class="pm-goal ${ok?'is-done':''} ${p.title===g.id&&!(typeof myBoughtTitle==='function'&&myBoughtTitle())?'is-equipped':''}"><span class="pm-goal-ico" aria-hidden="true">${escapeHTML(g.icon)}</span><div><b>${escapeHTML(g.name)}</b><small>${ok?(p.title===g.id&&!(typeof myBoughtTitle==='function'&&myBoughtTitle())?'Titre équipé · ':'Titre : ')+escapeHTML(g.title):escapeHTML(g.description)}</small>${ok?'':`<i class="pm-goal-bar"><em style="width:${pct}%"></em></i>`}</div>${ok?'<span class="pm-stamp-ok" aria-label="réussi">済</span>':`<span class="pm-goal-n">${N(Math.min(g.current,g.target))}/${N(g.target)}</span>`}</li>`;}).join('');}
 
 renderProfile=function(){
  if(typeof profileStudioPanel!=='undefined'&&profileStudioPanel!=='home'){studioRender();document.querySelector('.profile-studio')?.classList.add('pm-editor');return;}
  const p=readPlayerProfile(),m=playerProfileMetrics(),progress=syncPlayerProgress(),level=playerLevel(progress),user=typeof discordAccount!=='undefined'?discordAccount.user:null,
   name=p.name||user?.name||'Collectionneur',vitrine=profileVitrine(m,p),avatar=p.avatar||user?.avatar,goals=playerMilestones(m,progress),title=goals.find(g=>g.id===p.title&&g.current>=g.target)?.title||'Collectionneur',
   banner=typeof studioBanner==='function'?studioBanner(p):'',bought=typeof myBoughtTitle==='function'?myBoughtTitle():null,colDone=typeof yuroCollections==='function'?yuroCollections().done.length:0,
   done=goals.filter(g=>g.current>=g.target).length,wishN=typeof profileWishlistCards==='function'?(profileWishlistCards(p)||[]).filter(Boolean).length:0,
    
   pmTabs=[['souhaits','Souhaits',wishN+'/24'],['releve','Relevé'],['collections','Collections',colDone],['succes','Titre'],['boutique','Cadres & titres'],['perso','Personnaliser']],
   xpPct=level.next?Math.min(100,Math.round(level.current/level.next*100)):0,rar=m.owned.reduce((o,c)=>(o[c.rarity]=(o[c.rarity]||0)+1,o),{});
  const entering=!document.querySelector('#viewRoot .pm5'),frame=typeof myFrame==='function'?myFrame():null,frameInfo=frame&&typeof yuroFrameById==='function'?yuroFrameById(frame):null,
   guild=typeof guildUI!=='undefined'&&guildUI.data?.guild?.name?String(guildUI.data.guild.name):'';
  const titleBtn=`<button type="button" class="pm-title ${bought?'is-bought':'is-achv'}" data-studio-panel="titles" title="Changer de titre">${bought&&typeof yuroTitleBadge==='function'?yuroTitleBadge(bought,'l'):typeof yuroAchievementTitleBadge==='function'?yuroAchievementTitleBadge(title,'l'):'✦ '+escapeHTML(title)} <span aria-hidden="true">✎</span></button>`;
  const meta=titleBtn+`<button type="button" class="pm6-chip" data-pm-tab="boutique" title="Changer de cadre">▣ ${frameInfo?'Cadre '+escapeHTML(frameInfo.name):'Choisir un cadre'}</button>`
   +(guild?`<button type="button" class="pm6-chip" data-pm-guild title="Ouvrir ma guilde">${escapeHTML(guild)}</button>`:'');
  const actions=`<button type="button" class="pm5-btn is-main" data-pm-edit>Modifier le profil</button><button type="button" class="pm5-btn" data-pm-share>Partager</button>`;
  
  const starAt=vitrine.filter(Boolean).length>1&&typeof pm6StarIndex==='function'?pm6StarIndex(vitrine):-1;
  const fanItems=Array.from({length:4},(_,i)=>pm5SlotHTML(vitrine[i],i,{mine:true,star:i===starAt})).join('');
  const full=m.total>0&&m.owned.length>=m.total&&m.percent>=100?'is-gold':'';
  const stats=pm6StatsHTML([['札','Cartes uniques',pm5Num(m.owned.length),`/${N(m.total)}`,full],['集','Collection',pm5Num(m.percent),'%',full],['神','Mythiques et +',pm5Num(pm6TopRare(rar))],['完','Animes complets',pm5Num(colDone)]]);
  const tab=pmTab;
  $('viewRoot').innerHTML=`<section class="pm pm5 pm6 pm-one ${tab?'has-sheet':''} ${entering?'is-entering':''}">
  <div class="pm-page">
   <header class="pm5-top"><h1 class="pm5-pagetitle">Mon profil</h1><div class="pm5-top-actions"><button type="button" class="pm5-ghost" data-pv2-preview>Voir comme les autres</button><button type="button" class="pm5-ghost" data-studio-directory>Chercher un joueur</button><button type="button" class="pm5-ghost" data-pm-friends>Amis</button></div></header>
   <div class="profile-studio-directory pm-panel" hidden>${typeof profileDirectoryHTML==='function'?profileDirectoryHTML():''}</div>
   ${pm6HeroHTML({label:'Mon profil',banner,coverExtra:`<button type="button" class="pm-cover-edit" data-studio-panel="banners">${banner?'Changer la bannière':'Ajouter une bannière'}</button>`,
    photo:pm5PhotoHTML(avatar,name,frame,level.level,xpPct,'Ton avatar'),name:`<h2 class="pm5-name pm6-name" style="--nl:${pm5Nl(name)}">${escapeHTML(name)}</h2>`,meta,bio:p.bio,actions})}
   ${pm5FanHTML(fanItems,'','Les 4 cartes que les autres voient en premier.')}
   ${stats}
   <section class="pm6-more">${pm6MoreHead()}
   <nav class="pm-tabs pm5-tabs pm6-tabs" role="tablist" aria-label="Plus d’informations et réglages du profil">${pmTabs.map(([id,label,count])=>`<button type="button" role="tab" data-pm-tab="${id}" aria-selected="${tab===id}">${label}${count!=null?` <small>${count}</small>`:''}</button>`).join('')}</nav></section>
   ${tab?`<div class="pm5-sheet pm6-sheet" role="tabpanel"><button type="button" class="pm6-sheet-x" data-pm-close aria-label="Fermer">✕</button><div class="pm5-pane" data-pane="${tab}">
   ${tab==='souhaits'&&typeof profileWishlistCards==='function'?pm6WishHTML(profileWishlistCards(p),{mine:true}):''}
   ${tab==='releve'?`<section class="pm-panel">${ledgerHTML(m,progress,rar,colDone,level)}</section>`:''}
   ${tab==='collections'&&typeof profileCollectionsHTML==='function'?profileCollectionsHTML({near:true}):''}
   ${tab==='succes'?`<section class="pm-panel pm-goals-panel pm-titre-only"><h4 class="pm-titles-h">Choisir mon titre</h4>${pmTitlesHTML()}${pmFramesHTML()}</section>`:''}
   ${tab==='boutique'&&typeof cosmeticShopHTML==='function'?(cosmeticShopOpen=true,cosmeticShopHTML(`<span class="cs-avatar">${avatar?`<img src="${escapeHTML(avatar)}" alt="" draggable="false" loading="lazy">`:`<b>${escapeHTML(name.charAt(0).toUpperCase())}</b>`}</span>`)):''}
   ${tab==='perso'?`<section class="pm-panel pm-edit is-tab"><header class="pm-head"><span class="pm-label">Personnaliser</span><small>Pseudo, bio, avatar, bannière et titre</small></header>
    <div class="pm-look"><button type="button" class="pm-look-btn" data-studio-panel="titles"><b>✦ Titre</b><small>${escapeHTML(bought?bought.name:title)}</small></button><button type="button" class="pm-look-btn" data-studio-panel="banners"><b>▧ Bannière</b><small>${banner?'Personnalisée':'Aucune'}</small></button></div>
    <div class="profile-studio-settings pm-settings">${profileSettingsHTML(user,p,m)}</div>
    ${typeof accountDeleteHTML==='function'?accountDeleteHTML(name):''}
   </section>`:''}
   </div></div>`:''}
  </div>
 </section>`;
  if(typeof loadProfileDirectoryStatus==='function')loadProfileDirectoryStatus();};
 document.addEventListener('toggle',e=>{if(e.target.classList?.contains('pm-edit'))pmEditOpen=e.target.open;},true);
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-pm-edit]');if(!b)return;pmTab='perso';renderProfile();setTimeout(()=>document.querySelector('#playerProfileForm input[name="playerName"]')?.focus({preventScroll:true}),350);});
 
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-pm-friends]')&&typeof switchView==='function')switchView('friends');});
 document.addEventListener('click',async e=>{const b=e.target.closest?.('[data-pm-share]');if(!b)return;const p=readPlayerProfile(),user=typeof discordAccount!=='undefined'?discordAccount.user:null,name=p.name||user?.name||'Collectionneur';
  const url=location.origin+'/',text=`Viens voir ma collection sur Yuro ! Cherche « ${name} » dans Profil, puis « Chercher un joueur ».`;
  try{if(navigator.share&&matchMedia('(pointer:coarse)').matches){await navigator.share({title:'Mon profil Yuro',text,url});return;}await navigator.clipboard.writeText(text+' '+url);notify('Message copié : colle-le à tes amis.');}
  catch(err){if(err?.name!=='AbortError')notify('Copie impossible sur cet appareil.');}});
 
 
 
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-pm-tab]');if(!b||typeof view==='undefined'||view!=='profile')return;const t=b.dataset.pmTab;if(!['apercu','releve','collections','succes','boutique','souhaits','perso'].includes(t))return;
  const inBar=!!b.closest('.pm-tabs');let next=t==='apercu'?'':t;if(inBar&&next&&pmTab===next)next='';pmTab=next;renderProfile();
  document.querySelector('.pm-tabs [data-pm-tab="'+(next||t)+'"]')?.focus({preventScroll:true});});
 document.addEventListener('click',e=>{if(!e.target.closest?.('[data-pm-close]')||typeof view==='undefined'||view!=='profile')return;pmTab='';renderProfile();});
 document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!pmTab||typeof view==='undefined'||view!=='profile'||document.querySelector('dialog[open]'))return;pmTab='';renderProfile();});
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-pm-guild]')&&typeof switchView==='function')switchView('guilds');});
 document.addEventListener('keydown',e=>{const b=e.target.closest?.('.pm-tabs [data-pm-tab]');if(!b||!['ArrowLeft','ArrowRight'].includes(e.key))return;const all=[...document.querySelectorAll('.pm-tabs [data-pm-tab]')],i=all.indexOf(b),n=all[(i+(e.key==='ArrowRight'?1:-1)+all.length)%all.length];n?.click();});
 
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-pv2-preview]');if(!b||typeof playerCardHTML!=='function'||typeof publicProfileSnapshot!=='function')return;
  const snap=publicProfileSnapshot();const d=$('sharedPlayerDialog');d.classList.add('is-player-card');$('sharedPlayerContent').innerHTML=playerCardHTML({...snap,mine:true,live:{online:true},frame:typeof myFrame==='function'?myFrame():null,updatedAt:Date.now()},String(typeof discordAccount!=='undefined'&&discordAccount.user?.id||'moi'));showDialog('sharedPlayerDialog');});
 if(typeof view!=='undefined'&&view==='profile')renderProfile();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"profile-v2.js");}
/* ui-motion.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof document.addEventListener!=='function'||typeof requestAnimationFrame!=='function')return;
 const TABS='.pm-tabs,.collection-tabs,.cs-tabs,.gv5-tabs,.guild-room-tabs,.friends-studio-tabs,.quests-new-tabs,.market-tabs,.dv2-tabs,.ranking-mode-tabs,.ranked-page-tabs,.event-tabs,.segmented,.topbar .primary-nav';
 const ACTIVE='[aria-selected="true"],[aria-pressed="true"],.active,.is-active';
 const memo=new Map();
 const keyOf=l=>(String(l.className).split(/\s+/).find(c=>c&&!c.startsWith('ym-'))||'')+'|'+(l.getAttribute('aria-label')||'');
 const tf=(x,w)=>`translate3d(${x}px,0,0) scaleX(${Math.max(.01,w/100)})`;
 function place(list){
  
  
  if(list.dataset.ymInk==='off'){for(const c of [...list.children])if(c.classList.contains('ym-ink'))c.remove();return;}
  if(!list.isConnected||!list.offsetParent)return;
  let ink=null,a=null;for(const c of list.children){if(c.classList.contains('ym-ink'))ink=c;else if(!a&&c.matches(ACTIVE))a=c;}
  if(!a){if(ink)ink.style.opacity='0';return;}
  if(!list.classList.contains('ym-tabs')){list.classList.add('ym-tabs');if(getComputedStyle(list).position==='static')list.classList.add('ym-rel');}
  if(a.offsetParent!==list)return;
  const x=a.offsetLeft,w=a.offsetWidth,k=keyOf(list),prev=memo.get(k);
  if(!ink){ink=document.createElement('ym-ink');ink.className='ym-ink';ink.setAttribute('aria-hidden','true');ink.style.transition='none';ink.style.transform=prev?tf(prev.x,prev.w):tf(x,w);list.appendChild(ink);void ink.offsetWidth;ink.style.transition='';}
  
  if(prev&&prev.x!==x&&list.scrollWidth>list.clientWidth+2&&(x<list.scrollLeft||x+w>list.scrollLeft+list.clientWidth))list.scrollTo({left:Math.max(0,x-24),behavior:'smooth'});
  memo.set(k,{x,w});const t=tf(x,w);if(ink.style.transform!==t)ink.style.transform=t;if(ink.style.opacity!=='1')ink.style.opacity='1';
 }
 let timer=0,last=0;
 
 
 function scan(){timer=0;last=performance.now();if(document.hidden)return;const fight=!!document.querySelector('#viewRoot .story-battle');
  document.querySelectorAll(TABS).forEach(l=>{if(fight&&!l.closest('#viewRoot .story-battle'))return;place(l);});}
 
 function schedule(){if(timer)return;timer=setTimeout(()=>requestAnimationFrame(scan),Math.max(0,120-(performance.now()-last)));}
 function countUp(root){const els=[...root.querySelectorAll('[data-ym-count]')].map(e=>[e,Math.max(0,Number(e.dataset.ymCount)||0)]).filter(([,v])=>v>0);if(!els.length)return;
  for(const [e] of els)e.textContent='0';const t0=performance.now(),D=950;
  const step=t=>{const k=Math.min(1,(t-t0)/D),f=1-Math.pow(1-k,3);for(const [e,v] of els)e.textContent=Math.round(v*f).toLocaleString('fr-FR');if(k<1)requestAnimationFrame(step);};requestAnimationFrame(step);}
 function onMutations(records){for(const r of records)for(const n of r.addedNodes)if(n.nodeType===1&&n.classList.contains('pm5')&&n.classList.contains('is-entering')&&!n.dataset.ymCounted){n.dataset.ymCounted='1';countUp(n);}schedule();}
 function start(){if(typeof MutationObserver!=='function')return;const mo=new MutationObserver(onMutations),roots=[document.getElementById('viewRoot'),...document.querySelectorAll('dialog')].filter(Boolean);
  for(const r of roots)mo.observe(r,{childList:true,subtree:true});schedule();document.fonts?.ready?.then(schedule);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
 

 document.addEventListener('click',()=>requestAnimationFrame(()=>setTimeout(scan,0)));
 addEventListener('resize',schedule,{passive:true});
 document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('.ym-tabs>button,.ym-tabs>a,.pm5-btn,.pm5-ghost,.pm5-more,.pm5-slots button,.pm-btn,.pm-cover-edit,.cxb-seg>button,.cx-chip,.cxb-btn');if(!b||b.disabled)return;b.classList.remove('ym-tap');void b.offsetWidth;b.classList.add('ym-tap');},{passive:true});
 document.addEventListener('animationend',e=>{if(e.animationName==='ymTap')e.target.classList.remove('ym-tap');});
 
 
 let soon=0;function scanSoon(){if(soon)return;soon=requestAnimationFrame(()=>{soon=0;scan();});}
 globalThis.yuroMotion={scan,scanSoon,countUp};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ui-motion.js");}
/* account-delete.js */
globalThis.__yuroSkip=0;
let accountDeleteBusy=false,accountDeleteError='';
function accountDeleteKey(s){return String(s||'').normalize('NFKC').replace(/\s+/g,' ').trim().toLowerCase();}
function accountDeleteHTML(name){
 return `<details class="acd" data-acd-name="${escapeHTML(name)}"${accountDeleteError?' open':''}>
  <summary><span class="acd-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg></span><span><b>Supprimer mon compte</b><small>Effacer définitivement toutes tes données</small></span></summary>
  <div class="acd-body">
   <p class="acd-warn"><b>C’est définitif.</b> Tes cartes, ton ki, tes boosters, ta progression, tes amis, tes messages, tes annonces du marché et ton classement seront effacés pour toujours. Personne ne pourra les récupérer, pas même l’équipe du site.</p>
   <ul class="acd-list"><li>Si tu es chef de guilde, la guilde passe au membre le plus ancien.</li><li>Les cartes que d’autres joueurs t’avaient proposées en échange leur sont rendues.</li><li>Tu pourras revenir avec Discord, mais tu repartiras de zéro.</li></ul>
   <label class="acd-field"><span>Écris <b>SUPPRIMER</b></span><input id="acdWord" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="SUPPRIMER"></label>
   <label class="acd-field"><span>Écris ton pseudo : <b>${escapeHTML(name)}</b></span><input id="acdName" autocomplete="off" spellcheck="false" maxlength="80" placeholder="${escapeHTML(name)}"></label>
   <p class="acd-error" role="alert"${accountDeleteError?'':' hidden'}>${escapeHTML(accountDeleteError)}</p>
   <button type="button" class="acd-go" data-acd-go disabled>${accountDeleteBusy?'Suppression…':'Supprimer définitivement mon compte'}</button>
  </div>
 </details>`;
}
function accountDeleteReady(){const box=document.querySelector('.acd');if(!box)return false;const word=$('acdWord')?.value.trim(),typed=accountDeleteKey($('acdName')?.value);return word==='SUPPRIMER'&&!!typed&&typed===accountDeleteKey(box.dataset.acdName);}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(!e.target.closest?.('.acd'))return;const go=document.querySelector('[data-acd-go]');if(go)go.disabled=accountDeleteBusy||!accountDeleteReady();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"account-delete.js");}
function accountDeleteStopSaving(){
 globalThis.yuroAccountDeleted=true;
 for(const fn of ['save','queueCloudSave','flushCloudSave','cloudBackgroundSave','writeLocalSave'])try{if(typeof globalThis[fn]==='function')globalThis[fn]=function(){};}catch{}
 try{localStorage.clear();}catch{}try{sessionStorage.clear();}catch{}
}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{
 const go=e.target.closest?.('[data-acd-go]');if(!go||accountDeleteBusy||!accountDeleteReady())return;
 accountDeleteBusy=true;accountDeleteError='';go.disabled=true;go.textContent='Suppression…';const err=document.querySelector('.acd-error');if(err)err.hidden=true;
 try{
  const r=await fetch('/api/account/delete',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({confirm:'SUPPRIMER',name:$('acdName').value})});
  const data=await r.json().catch(()=>({}));
  if(data.code==='reauth'){accountDeleteBusy=false;accountDeleteError='';go.textContent='Supprimer définitivement mon compte';go.disabled=!accountDeleteReady();accountDeleteShowReauth();return;}
  if(!r.ok||!data.ok)throw Error(data.error||'La suppression n’a pas pu se faire. Réessaie dans un instant.');
  accountDeleteStopSaving();
  location.replace('/connexion?compte=supprime');
 }catch(error){
  accountDeleteBusy=false;accountDeleteError=String(error?.message||error);go.textContent='Supprimer définitivement mon compte';go.disabled=!accountDeleteReady();
  if(err){err.textContent=accountDeleteError;err.hidden=false;}
 }
});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"account-delete.js");}
function accountDeleteShowReauth(){const err=document.querySelector('.acd-error');if(!err)return;err.innerHTML='Par sécurité, reconnecte-toi avec Discord juste avant de supprimer ton compte. <a class="acd-reauth" href="/api/auth/discord/start" data-acd-reauth>Se reconnecter avec Discord</a>';err.hidden=false;}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{if(!e.target.closest?.('[data-acd-reauth]'))return;try{sessionStorage.setItem('yuro-acd-return',String(Date.now()));}catch{}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"account-delete.js");}
if(!globalThis.__yuroSkip)try{(function accountDeleteReturn(){let at=0;try{at=Number(sessionStorage.getItem('yuro-acd-return'))||0;sessionStorage.removeItem('yuro-acd-return');}catch{}if(!at||Date.now()-at>600000)return;
 const open=()=>{try{pmTab='perso';}catch{}if(location.hash!=='#profile')location.hash='#profile';else if(typeof renderProfile==='function')renderProfile();setTimeout(()=>{const box=document.querySelector('.acd');if(box){box.open=true;box.scrollIntoView({block:'center'});}},300);};
 if(document.readyState==='complete')setTimeout(open,400);else addEventListener('load',()=>setTimeout(open,400),{once:true});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"account-delete.js");}
/* halloween-components.js */
globalThis.__yuroSkip=0;
let halloweenGalleryFilter='all',halloweenGalleryQuery='',halloweenGalleryLimit=18;
function halloweenCombatBannerHTML(s){const cleared=state.halloween.cleared.length,total=halloweenLevels.length,percent=Math.round(cleared/total*100);return `<header class="hw-event-banner"><img src="${escapeHTML(s.background||s.image)}" alt="" class="hw-event-banner-art"><div class="hw-event-banner-copy"><span class="hw-event-kicker"><i></i> ÉVÉNEMENT SAISONNIER · HALLOWEEN</span><h1>${escapeHTML(s.title)}<em>La nuit t’appartient.</em></h1><p>${escapeHTML(s.description)}</p><div class="hw-event-tags"><span>⚔ ${total} actes à conquérir</span><span>🍬 ${halloweenLevels.map(l=>l.candies).join(' / ')} Bonbons</span><span>↻ Récompenses rejouables</span></div></div><div class="hw-banner-progress"><span>TON EXPÉDITION</span><strong>${cleared}<small> / ${total} actes</small></strong><div role="progressbar" aria-label="Progression Halloween" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${cleared}"><i style="width:${percent}%"></i></div><small>${cleared===total?'Toutes les ombres sont vaincues.':'Chaque victoire ouvre une nouvelle porte.'}</small></div></header>`;}
function halloweenCombatWalletHTML(s){const candies=state.halloween.candies,ready=Math.floor(candies/s.price),remaining=Math.max(0,s.price-candies);return `<section class="hw-combat-wallet"><header><span>🍬</span><div><small>TON TRÉSOR D’HALLOWEEN</small><strong>${candies.toLocaleString('fr-FR')}<em>Bonbons</em></strong></div></header><div class="hw-wallet-meter"><span>${ready?ready+' booster'+(ready>1?'s':'')+' disponible'+(ready>1?'s':''):remaining+' Bonbons avant ton booster'}</span><b>${Math.min(100,Math.round(candies/s.price*100))}%</b><i><em style="width:${Math.min(100,candies/s.price*100)}%"></em></i></div><button data-halloween-shop><span>Ouvrir la boutique</span><b>↗</b></button><small>Un booster · ${s.price} Bonbons · 5 cartes</small></section>`;}
function halloweenCombatAsideHTML(s,level,team,done){const cleared=state.halloween.cleared.length,total=halloweenLevels.length;return `<aside class="mission-aside hw-combat-aside"><section class="hw-expedition"><header><span>✦ TON EXPÉDITION</span><b>${Math.round(cleared/total*100)}%</b></header><div class="hw-progress-count"><strong>${cleared}<small>/${total}</small></strong><span>actes<br>remportés</span></div><div class="hw-expedition-steps">${halloweenLevels.map(l=>`<span class="${state.halloween.cleared.includes(l.id)?'complete':halloweenCanStart(l)?'available':'locked'}" title="${escapeHTML(l.title)}">${state.halloween.cleared.includes(l.id)?'✓':l.act}</span>`).join('')}</div><p>${done?'✓ Cet acte est conquis. Tu peux le rejouer.':'Acte '+level.act+' · '+(halloweenCanStart(level)?'La prochaine victoire est à toi.':'Une porte reste à ouvrir.')}</p></section><section class="hw-squad-panel"><header><div><small>TES GARDIENS</small><h3>La Squad de minuit</h3></div><b>${team.length}<small>/3</small></b></header>${team.map((c,i)=>{const u=storyUnit(c);return `<article><div class="hw-squad-portrait" style="--r:${c.color}"><img src="${escapeHTML(c.image)}" alt=""><b>0${i+1}</b></div><div><strong>${escapeHTML(c.name)}</strong><small style="color:${c.color}">${escapeHTML(c.rarity)}</small><span>♥ ${u.maxHp} <i>⚔ ${u.attack}</i></span></div></article>`;}).join('')||'<p>Compose ta Squad pour affronter les ombres.</p>'}<footer><span>⚔ Puissance totale</span><b>${team.reduce((sum,c)=>sum+storyUnit(c).attack,0)}</b></footer></section>${halloweenCombatWalletHTML(s)}</aside>`;}
function halloweenCatalogCardHTML(c,featured=false){return `<article class="hw-gallery-tile ${c.rarity==='Secret'?'secret-tile':c.rarity==='Mythique'?'mythic-tile':''}" style="--r:${rarityColors[c.rarity]||c.color}"><button type="button" data-card="${c.id}" data-tilt aria-label="Voir la fiche de ${escapeHTML(c.name)}" class="card-open collectible-card portrait-card anime-card-frame shiny-v">${cardFrontHTML(c,{collection:true})}</button><div class="hw-gallery-caption"><strong>${escapeHTML(c.name)}</strong><span>${escapeHTML(c.series)}</span></div></article>`;}
function halloweenSharedGalleryCards(){return halloweenPool().filter(c=>halloweenLowRarity(c)&&(halloweenGalleryFilter==='all'||c.rarity===halloweenGalleryFilter)&&normalize(c.name+' '+c.series).includes(normalize(halloweenGalleryQuery)));}
function halloweenCatalogHTML(){const pool=halloweenPool(),featured=halloweenFeaturedCards(pool),shared=halloweenSharedGalleryCards();return `<section class="halloween-catalog hw-gallery"><header><div><span class="eyebrow">LE RENDEZ-VOUS DES OMBRES</span><h2>Les invités de minuit.</h2><p>Des visages uniques. Une seule nuit pour les rencontrer.</p></div><span>${featured.length} exclusivités <b>·</b> ${pool.length} cartes au total</span></header><div class="hw-featured-intro"><span>🎃 LA COLLECTION HALLOWEEN</span><small>Uniquement dans ce booster et l’événement Halloween</small></div><div class="hw-featured-grid">${featured.map(c=>halloweenCatalogCardHTML(c,true)).join('')}</div></section>`;}
function refreshHalloweenSharedGallery(){const list=halloweenSharedGalleryCards(),grid=$('halloweenSharedGrid');if(!grid)return;grid.innerHTML=list.slice(0,halloweenGalleryLimit).map(c=>halloweenCatalogCardHTML(c)).join('')||'<p class="hw-gallery-empty">Aucun invité ne correspond à cette recherche.</p>';$('halloweenGalleryCount').textContent=list.length+' carte'+(list.length>1?'s':'');document.querySelector('[data-hw-gallery-more]').hidden=list.length<=halloweenGalleryLimit;document.querySelectorAll('[data-hw-gallery-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.hwGalleryFilter===halloweenGalleryFilter)));}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',event=>{if(event.target.id!=='halloweenGallerySearch')return;halloweenGalleryQuery=event.target.value;halloweenGalleryLimit=18;refreshHalloweenSharedGallery();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween-components.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const b=event.target.closest('[data-hw-gallery-filter],[data-hw-gallery-more]');if(!b||b.disabled)return;if(b.hasAttribute('data-hw-gallery-filter')){halloweenGalleryFilter=b.dataset.hwGalleryFilter;halloweenGalleryLimit=18;}else halloweenGalleryLimit+=18;refreshHalloweenSharedGallery();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween-components.js");}
function campaignCombatAsideHTML(mode,world,levels,level){const raid=mode==='raid',cleared=raid?state.story.raidCleared:storyVisibleCleared(),done=levels.filter(l=>cleared.includes(l.id)).length,team=storyAvailableTeam(),open=l=>raid?raidCanStart(l.id):storyCanStart(l.id);return `<aside class="mission-aside hw-combat-aside campaign-combat-aside"><section class="hw-expedition"><header><span>✦ TON EXPÉDITION</span><b>${Math.round(done/levels.length*100)}%</b></header><div class="hw-progress-count"><strong>${done}<small>/${levels.length}</small></strong><span>actes<br>remportés</span></div><div class="hw-expedition-steps">${levels.map(l=>`<span class="${cleared.includes(l.id)?'complete':open(l)?'available':'locked'}" title="${escapeHTML(l.title)}">${cleared.includes(l.id)?'✓':l.act}</span>`).join('')}</div><p>${escapeHTML(world.title||world.series)} · ${cleared.includes(level.id)?'Cet acte est conquis.':open(level)?'Une nouvelle victoire t’attend.':'Termine les actes précédents.'}</p></section><section class="hw-squad-panel"><header><div><small>TES GARDIENS</small><h3>Ta Squad</h3></div><b>${team.length}<small>/3</small></b></header>${team.map((c,i)=>{const u=storyUnit(c);return `<article><div class="hw-squad-portrait" style="--r:${c.color}"><img src="${escapeHTML(c.image)}" alt=""><b>0${i+1}</b></div><div><strong>${escapeHTML(c.name)}</strong><small style="color:${c.color}">${escapeHTML(c.rarity)}</small><span>♥ ${u.maxHp}<i>⚔ ${u.attack}</i></span></div></article>`;}).join('')||'<p>Compose ta Squad pour partir au combat.</p>'}<footer><span>⚔ Puissance totale</span><b>${team.reduce((sum,c)=>sum+storyUnit(c).attack,0)}</b></footer></section><section class="hw-combat-wallet campaign-wallet"><header><span><span class="ki-text" aria-hidden="true">KI</span></span><div><small>TON PORTEFEUILLE</small><strong>${state.ki.toLocaleString('fr-FR')}<em>Ki</em></strong></div></header><div class="campaign-wallet-reward"><span>Première victoire de cet acte</span><b>${state.story.rewardClaims.includes((raid?'raid:':'story:')+level.id)?'✓ Récompense obtenue':'+'+(raid?200:100)+' Ki'}</b></div><button data-go="boosters"><span>Découvrir les boosters</span><b>↗</b></button><small>Les PV de ta Squad sont restaurés à chaque combat.</small></section></aside>`;}
const missionHubBeforeRefresh=missionHubHTML;
if(!globalThis.__yuroSkip)try{missionHubHTML=function(mode){const html=missionHubBeforeRefresh(mode),raid=mode==='raid',worlds=raid?raidWorlds:storyWorlds,selected=missionSelection[mode],world=worlds.find(w=>w.id===selected.world)||worlds[0];if(!world)return html;const levels=(raid?raidLevels:storyLevels).filter(l=>raid?l.raidWorld===world.id:l.worldId===world.id);if(!levels.length)return html;const cleared=raid?state.story.raidCleared:storyVisibleCleared(),open=l=>raid?raidCanStart(l.id):storyCanStart(l.id),level=levels.find(l=>l.id===selected.act)||levels.find(l=>open(l)&&!cleared.includes(l.id))||levels[0];return html.replace(/<header class="mission-topbar">[\s\S]*?<\/header>/,'').replace('<div class="mission-layout">','<div class="mission-layout"><div class="mission-play-area">').replace(/<aside class="mission-aside">[\s\S]*?<\/aside>/,'</div>'+campaignCombatAsideHTML(mode,world,levels,level));};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween-components.js");}
if(!globalThis.__yuroSkip)try{if(view==='combat'&&['story','raid'].includes(storyMode)&&!state.story.battle)renderCombat();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween-components.js");}
function combatEncounterSummaryHTML(plan,team){const hp=plan.reduce((sum,u)=>sum+(u.final?u.maxHp||u.hp||0:hardEnemyHp(u.hp||0)),0),attack=Math.max(0,...plan.map(u=>u.final?u.attack||0:hardEnemyAtk(u.attack||0)));return `<div class="encounter-summary"><div><span>♥</span><p><small>VITALITÉ ENNEMIE</small><strong>${hp.toLocaleString('fr-FR')} <em>PV</em></strong></p></div><div><span>⚔</span><p><small>ATTAQUE MAXIMALE</small><strong>${attack.toLocaleString('fr-FR')} <em>ATQ</em></strong></p></div><div><span>♟</span><p><small>TA SQUAD</small><strong>${team.length}<em> / 3 cartes</em></strong></p></div></div>`;}
const missionHubBeforeEncounter=missionHubHTML;
if(!globalThis.__yuroSkip)try{missionHubHTML=function(mode){let html=missionHubBeforeEncounter(mode);const raid=mode==='raid',world=(raid?raidWorlds:storyWorlds).find(w=>w.id===missionSelection[mode].world)||(raid?raidWorlds:storyWorlds)[0],levels=(raid?raidLevels:storyLevels).filter(l=>raid?l.raidWorld===world?.id:l.worldId===world?.id),cleared=raid?state.story.raidCleared:storyVisibleCleared(),level=levels.find(l=>l.id===missionSelection[mode].act)||levels.find(l=>(raid?raidCanStart(l.id):storyCanStart(l.id))&&!cleared.includes(l.id))||levels[0];if(!level)return html;return html.replace(/<div class="mission-effects">[\s\S]*?<\/div>/,combatEncounterSummaryHTML(raid?raidEnemyPlan(level).map(u=>typeof raidMobPower==='function'?raidMobPower(raidEase(u,level),level):u):typeof storyMobUnits==='function'?storyMobUnits(level).map(u=>({...u,final:true})):storyEnemyPlan(level).map(u=>storyEase(u,level)),storyAvailableTeam()) );};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween-components.js");}
if(!globalThis.__yuroSkip)try{if(view==='combat'&&['story','raid'].includes(storyMode)&&!state.story.battle)renderCombat();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween-components.js");}
function halloweenFeaturedCards(pool){const list=pool.filter(halloweenExclusiveCard),white=list.findIndex(c=>/white ichigo/i.test(c.name)),kurumi=list.findIndex(c=>/kurumi/i.test(c.name));if(white>=0&&kurumi>=0)[list[white],list[kurumi]]=[list[kurumi],list[white]];return list;}
/* halloween.js */
globalThis.__yuroSkip=0;
function halloweenOffer(){const s=state.halloween.settings;return {id:'halloween',name:s.title,symbol:'🎃',price:s.price,free:false,minRarity:0,weights:s.weights,color:s.color};}
const regularBoosterDefinition=getBoosterDefinition;
if(!globalThis.__yuroSkip)try{getBoosterDefinition=function(id){return id==='halloween'?halloweenOffer():regularBoosterDefinition(id);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
const regularBoosterPool=boosterPool;
if(!globalThis.__yuroSkip)try{boosterPool=function(id){return id==='halloween'?halloweenPool():regularBoosterPool(id);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
const regularOpeningPackCovers=openingPackCovers;
if(!globalThis.__yuroSkip)try{openingPackCovers=function(id){if(id!=='halloween')return regularOpeningPackCovers(id);const s=state.halloween.settings;return s.image?[{image:s.image,name:s.title}]:halloweenPool().filter(isHalloweenAlucard).slice(0,1);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
const regularOpeningPackHTML=openingPackHTML;
if(!globalThis.__yuroSkip)try{openingPackHTML=function(id){if(id!=='halloween')return regularOpeningPackHTML(id);return regularOpeningPackHTML(id).replace(/<span class="pack-portrait-window">[\s\S]*?<\/span>/,'<span class="pack-halloween-cover"><img src="assets/halloween-alucard-cover.png" alt="Alucard" draggable="false"></span>').replace('<span class="pack-blue-body">','<span class="pack-blue-body"><span class="hw-pack-engraving" aria-hidden="true"></span><span class="hw-pack-moon" aria-hidden="true"></span><span class="hw-pack-edition">ÉDITION LIMITÉE · HALLOWEEN</span>').replace('無限の世界','百鬼夜行').replace('LA COLLECTION PREND VIE',escapeHTML(state.halloween.settings.subtitle)).replace('6 RARETÉS','ÉDITION EVENT');};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
function candyWalletHTML(){return `<span class="candy-wallet"><span aria-hidden="true">🍬</span><b>${state.halloween.candies.toLocaleString('fr-FR')}</b><small>Bonbons</small></span>`;}
function halloweenPackHTML(){return `<button type="button" class="blue-booster-pack legendary-card halloween-multivers-pack" data-halloween-focus aria-label="Choisir le booster Halloween">${openingPackHTML('halloween')}</button>`;}
function halloweenRatesHTML(){return rarityRates(halloweenPool(),state.halloween.settings.weights).map(r=>`<div style="--r:${rarityColors[r.rarity]}"><span><i></i>${r.rarity}</span><b>${(r.chance*100).toLocaleString('fr-FR',{maximumFractionDigits:3})} %</b></div>`).join('');}
function halloweenHeroHTML(combat=false){const s=state.halloween.settings;return `<header class="halloween-v2-hero" style="--event-color:${s.color}"><div class="halloween-orb" aria-hidden="true">☾</div><span class="halloween-v2-tag">🎃 ÉVÉNEMENT DU MULTIVERS</span><div class="halloween-v2-title"><div><h1>${escapeHTML(s.title)}<em>${combat?'La chasse commence.':escapeHTML(s.subtitle)}</em></h1><p>${escapeHTML(s.description)}</p></div>${candyWalletHTML()}</div><div class="halloween-hero-footer"><span><i></i>${s.enabled?'Événement ouvert':'Événement en pause'}</span><span>${combat?halloweenLevels.length+' actes à explorer':'5 cartes par booster'}</span><span>🎃 Exclusivités Halloween</span></div></header>`;}
function renderHalloween(){const s=state.halloween.settings,pool=halloweenPool(),shop=boosterStoreHTML().replace(/<nav class="booster-types"[\s\S]*?<\/nav>/,'').replace('</div><aside class="boutique-pack-info','${GALLERY}</div><aside class="boutique-pack-info').replace('${GALLERY}',halloweenCatalogHTML());$('viewRoot').innerHTML=`<section class="halloween-page halloween-v2" style="--event-color:${s.color}">${halloweenNewsHTML()}${shop}<button class="halloween-secondary halloween-event-link" data-halloween-event>🎃 Gagner des Bonbons · Combats Event →</button></section>`;}
let halloweenSelectedAct=null;
function renderHalloweenCombat(){const b=state.story.battle,s=state.halloween.settings;if(b&&b.mode==='event'){$('viewRoot').innerHTML=storyBattleHTML(b);positionStoryEffects();const arena=document.querySelector('.story-arena');if(arena&&(s.combatBackground||s.background)){arena.style.setProperty('background',`linear-gradient(0deg,#110c1bb8,#110c1b33),url(${JSON.stringify(s.combatBackground||s.background)}) center/cover no-repeat`,'important');}if(!storyAnimating)scheduleStoryAuto();return;}if(b&&!b.result){$('viewRoot').innerHTML='<section class="halloween-page"><h1>Un combat est en cours.</h1><button class="btn primary" data-halloween-resume>Reprendre le combat</button></section>';return;}const level=halloweenLevels.find(l=>l.id===halloweenSelectedAct)||halloweenLevels.find(l=>halloweenCanStart(l)&&!state.halloween.cleared.includes(l.id))||halloweenLevels[0],plan=halloweenEnemyPlan(level),done=state.halloween.cleared.includes(level.id),open=halloweenCanStart(level),team=storyAvailableTeam(),art=s.background||s.image||plan[0]?.card.image||'';$('viewRoot').innerHTML=`<section class="mission-shell halloween-missions" style="--event-color:${s.color}">${halloweenCombatBannerHTML(s)}<div class="mission-layout"><div class="mission-play-area"><nav class="mission-act-rail ${halloweenLevels.length<=5?'fill-act-rail':'many-act-rail'}" aria-label="Actes Halloween">${halloweenLevels.map(l=>`<button data-halloween-select="${l.id}" aria-pressed="${l.id===level.id}" class="${state.halloween.cleared.includes(l.id)?'completed':'incomplete'} ${halloweenCanStart(l)?'':'locked'}"><strong>${l.act}</strong><small>${state.halloween.cleared.includes(l.id)?'✓ TERMINÉ':halloweenCanStart(l)?'DISPONIBLE':'🔒'}</small></button>`).join('')}</nav><div class="mission-center"><section class="mission-stage"><img class="mission-stage-art" src="${escapeHTML(art)}" alt=""><div class="mission-stage-copy"><span class="eyebrow">EVENT · HALLOWEEN</span><h2>${escapeHTML(level.title)}</h2><span class="mission-normal">${done?'✓ Acte remporté':open?'Acte disponible':'🔒 Termine l’acte précédent'}</span><h3>◈ Adversaires</h3><div class="mission-enemies">${plan.map((u,i)=>`<figure style="--enemy-rim:#ef4b60"><div class="mission-enemy-art yuro-material-surface" data-tilt><img src="${escapeHTML(u.image||storyEnemyImage(u.card))}" alt="">${cardReflectionHTML(u.card)}<span>Ennemies</span><b>0${i+1}</b></div><figcaption>${escapeHTML(u.name||combatEnemyName(u.card))}</figcaption><div class="mission-enemy-values"><span>♥ <b>${hardEnemyHp(u.hp)}</b></span><span>⚔ <b>${hardEnemyAtk(u.attack)}</b></span></div></figure>`).join('')}</div><h3>⚔ Informations du combat</h3>${combatEncounterSummaryHTML(plan,team)}<section class="mission-rewards"><div class="mission-reward-heading"><span>🍬 BUTIN DE L’ACTE</span><small>À CHAQUE VICTOIRE</small></div><div class="mission-reward-body"><span class="mission-candy" aria-hidden="true">🍬</span><div><b>${level.candies} <small>BONBONS</small></b><p>Rejoue cet acte pour en gagner à nouveau.</p></div><span class="mission-reward-badge">Rejouable</span></div></section></div></section><div class="mission-entry-buttons"><button data-halloween-level="${level.id}" ${open&&team.length&&plan.length?'':'disabled'}>${!s.enabled?'Événement en pause':!open?'Acte verrouillé':!team.length?'Compose ta Squad':done?'Rejouer l’acte':'Entrer au combat'} →</button></div></div></div>${halloweenCombatAsideHTML(s,level,team,done)}</div></section>`;}
function halloweenEndHTML(b){const won=b.result==='won',level=battleLevel(b),next=halloweenLevels.find(l=>l.act===level.act+1),survivors=b.players.filter(u=>u.hp>0).length;return `<section class="story-end-screen halloween-end ${won?'won':'lost'}"><div class="halloween-result-atmosphere" aria-hidden="true"></div><div class="story-end-panel hw-result-panel"><span class="hw-result-edition">🎃 HALLOWEEN · ACTE ${level.act}</span><div class="hw-result-medal">${storyResultEmblem(won)}</div><p class="hw-result-kicker">${won?'LES OMBRES S’INCLINENT':'LA NUIT N’EST PAS TERMINÉE'}</p><h2>${won?'VICTOIRE':'DÉFAITE'}</h2><p class="hw-result-level">${escapeHTML(level.title)}</p><div class="hw-result-team">${b.players.map(u=>{const c=cardById(u.cardId);return c?`<div class="${u.hp?'':'is-ko'}"><img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.name)}"><span>${u.hp?'✓':'K.O.'}</span></div>`:'';}).join('')}</div><div class="hw-result-summary"><span><b>${survivors}/${b.players.length}</b> cartes debout</span><i></i><span><b>${Math.max(1,b.turn-1)}</b> tours</span></div>${won?`<section class="hw-result-loot"><span class="hw-result-loot-icon">🍬</span><div><small>TON BUTIN DE LA NUIT</small><strong>+${b.eventCandies||level.candies}<em>Bonbons</em></strong><p>Ajoutés à ta réserve · ${state.halloween.candies.toLocaleString('fr-FR')} Bonbons au total</p></div><b>✓</b></section>`:'<section class="hw-result-retry"><strong>Les ombres te laissent une autre chance.</strong><p>Ta Squad récupère ses PV. Prépare ta revanche.</p></section>'}<div class="story-result-buttons"><button class="btn primary" data-halloween-level="${level.id}">↻ Rejouer</button><button class="btn ghost hw-auto-replay" data-halloween-auto-replay="${level.id}" aria-pressed="${halloweenAutoReplayEnabled}">${halloweenAutoReplayEnabled?'⏸ Replay Auto · ON':'⟳ Replay Auto'}</button><button class="btn ghost" data-halloween-level="${next?.id||''}" ${won&&next?'':'disabled'}>Acte suivant →</button><button class="btn ghost" data-story-map>Retour à Event</button></div><small class="hw-result-footnote">${won?'Chaque victoire peut te rapporter à nouveau des Bonbons.':'Tes cartes sont conservées. Une nouvelle stratégie peut tout changer.'}</small></div></section>`;}
let boosterNav,boosterMenu;
if(!globalThis.__yuroSkip)try{boosterNav=document.querySelector('.primary-nav [data-view="boosters"]');
boosterMenu=document.createElement('div');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
if(!globalThis.__yuroSkip)try{boosterMenu.className='sidebar-combat-menu sidebar-booster-menu';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
if(!globalThis.__yuroSkip)try{boosterMenu.hidden=true;
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
if(!globalThis.__yuroSkip)try{boosterMenu.id='sidebarBoosterModes';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
if(!globalThis.__yuroSkip)try{boosterMenu.innerHTML='<button data-booster-home><span>✦</span><div><strong>Boosters</strong><small>Multivers & Éclipse</small></div><b>›</b></button><button data-halloween-shop class="mode-event"><span>🎃</span><div><strong>Halloween</strong><small>Le booster événement</small></div><b>›</b></button>';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
if(!globalThis.__yuroSkip)try{boosterNav?.addEventListener('click',()=>{boosterMenu.hidden=!boosterMenu.hidden;boosterNav.setAttribute('aria-expanded',String(!boosterMenu.hidden));});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async event=>{const b=event.target.closest('[data-halloween-open],[data-halloween-event],[data-halloween-shop],[data-halloween-level],[data-booster-home],[data-halloween-resume],[data-halloween-select],[data-halloween-focus],[data-halloween-auto-replay]');if(!b||b.disabled)return;if(b.hasAttribute('data-halloween-focus')){$('halloweenBuy')?.focus();return;}if(b.hasAttribute('data-halloween-select')){halloweenSelectedAct=Number(b.dataset.halloweenSelect);renderCombat();return;}if(b.hasAttribute('data-halloween-auto-replay')){halloweenAutoReplayEnabled=!halloweenAutoReplayEnabled;b.setAttribute('aria-pressed',String(halloweenAutoReplayEnabled));b.textContent=halloweenAutoReplayEnabled?'⏸ Replay Auto · ON':'⟳ Replay Auto';clearTimeout(halloweenAutoReplayTimer);if(halloweenAutoReplayEnabled&&state.story.battle?.result){halloweenAutoReplayTimer=setTimeout(()=>{if(state.story.battle?.result&&halloweenAutoReplayEnabled){const levelId=Number(b.dataset.halloweenAutoReplay);resetStoryPlayback();state.story.battle=null;startHalloweenBattle(levelId);}},2400);}return;}if(b.hasAttribute('data-halloween-open')){if(!state.halloween.settings.enabled)return;await openPack('candy',boosterQuantity,'halloween');if(packOpeningId==='halloween'&&$('packDialog').open)$('tearPack')?.classList.add('halloween-multivers-pack');}else if(b.hasAttribute('data-halloween-shop'))await switchView('halloween');else if(b.hasAttribute('data-booster-home'))await switchView('boosters');else if(b.hasAttribute('data-halloween-resume')){storyMode=state.story.battle?.mode==='raid'?'raid':'story';renderCombat();}else if(b.hasAttribute('data-halloween-event')){storyMode='event';halloweenAutoReplayEnabled=false;clearTimeout(halloweenAutoReplayTimer);sessionStorage.setItem('yuro-combat-mode','event');await switchView('combat');}else if(b.hasAttribute('data-halloween-level')){const id=Number(b.dataset.halloweenLevel);if(state.story.battle?.result){resetStoryPlayback();state.story.battle=null;halloweenAutoReplayEnabled=false;clearTimeout(halloweenAutoReplayTimer);}startHalloweenBattle(id);}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
if(!globalThis.__yuroSkip)try{if(view==='halloween')renderHalloween();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
if(!globalThis.__yuroSkip)try{try{if(view==='combat'&&(state.story.battle?.mode==='event'||sessionStorage.getItem('yuro-combat-mode')==='event')){storyMode='event';renderCombat();}}catch{}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween.js");}
function halloweenNewsHTML(){const settings=state.halloween.settings,guests=halloweenPool().filter(halloweenExclusiveCard),display=[guests.find(isHalloweenAlucard),guests.find(c=>/kurumi/i.test(c.name)),guests.find(c=>/perona/i.test(c.name))].filter(Boolean);return `<header class="hw26-hero"><div class="hw26-copy"><span class="hw26-kicker">YURO · ÉDITION HALLOWEEN</span><h1>Les invités<br><em>de minuit.</em></h1><p>Un booster, des rencontres exclusives. Gagne tes Bonbons au combat et révèle les trésors de la nuit.</p><div class="hw26-facts"><span>🍬 ${settings.price} Bonbons</span><span>5 cartes par pack</span><span>${guests.length} exclusivités</span></div><button class="hw26-link" data-event-tab="battles">Gagner des Bonbons au combat ↗</button></div><div class="hw26-fan" aria-label="Cartes Halloween">${display.map((c,i)=>`<button class="hw26-card collectible-card portrait-card anime-card-frame shiny-v" data-card="${c.id}" data-tilt style="--i:${i};--r:${rarityColors[c.rarity]}" aria-label="Voir ${escapeHTML(c.name)}">${cardFrontHTML(c)}</button>`).join('')}</div></header>`;}
/* event-tab.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 return; 
 const combatNav=document.querySelector('.primary-nav [data-view="combat"]');if(!combatNav)return;
 const nav=document.createElement('button');nav.className='nav-item event-nav';nav.dataset.view='halloween';nav.dataset.eventNav='';
 nav.innerHTML='<span class="nav-icon" aria-hidden="true">🎃</span><span class="nav-copy"><b>Halloween</b><em>Boutique & combats</em></span><span class="nav-chevron" aria-hidden="true">›</span>';
 const menu=document.createElement('div');menu.className='sidebar-combat-menu sidebar-event-menu';menu.id='sidebarEventModes';menu.hidden=true;
 menu.innerHTML='<button data-event-tab="shop" class="mode-event"><span>🎃</span><div><strong>Halloween</strong><small>Boutique & nouveautés</small></div><b>›</b></button><button data-event-tab="battles" class="mode-event"><span>⚔</span><div><strong>Combats Halloween</strong><small>Récolte des Bonbons</small></div><b>›</b></button>';
 const anchor=document.getElementById('sidebarCombatModes')||combatNav;anchor.after(nav);nav.after(menu);
 nav.setAttribute('aria-controls',menu.id);nav.setAttribute('aria-expanded','false');
 nav.addEventListener('click',()=>{menu.hidden=!menu.hidden;nav.setAttribute('aria-expanded',String(!menu.hidden));});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"event-tab.js");}
function eventSection(){return view==='halloween'?'shop':view==='combat'&&storyMode==='event'?'battles':'';}
function eventTabsHTML(){const at=eventSection();return `<nav class="event-tabs" aria-label="Event Halloween"><button type="button" data-event-tab="shop" class="${at==='shop'?'active':''}" aria-pressed="${at==='shop'}"><span>🎃</span><div><b>Le booster</b><small>Les invités de minuit</small></div></button><button type="button" data-event-tab="battles" class="${at==='battles'?'active':''}" aria-pressed="${at==='battles'}"><span>⚔</span><div><b>Les combats</b><small>Récolte des Bonbons</small></div></button></nav>`;}
function syncEventNav(){const at=eventSection();document.querySelectorAll('[data-event-nav]').forEach(b=>b.classList.toggle('active',!!at));if(at==='battles')document.querySelectorAll('.primary-nav [data-view="combat"]').forEach(b=>b.classList.remove('active'));document.querySelectorAll('.sidebar-event-menu [data-event-tab]').forEach(b=>b.classList.toggle('selected',b.dataset.eventTab===at));}
function addEventTabs(){const root=document.getElementById('viewRoot');if(!root||!eventSection())return;root.querySelector(':scope>.event-tabs')?.remove();root.insertAdjacentHTML('afterbegin',eventTabsHTML());syncEventNav();}
const renderHalloweenBeforeEvent=renderHalloween;
if(!globalThis.__yuroSkip)try{renderHalloween=function(){const r=renderHalloweenBeforeEvent.apply(this,arguments);addEventTabs();return r;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"event-tab.js");}
const renderHalloweenCombatBeforeEvent=renderHalloweenCombat;
if(!globalThis.__yuroSkip)try{renderHalloweenCombat=function(){const r=renderHalloweenCombatBeforeEvent.apply(this,arguments);if(!state.story.battle||state.story.battle.mode!=='event'||state.story.battle.result)addEventTabs();else syncEventNav();return r;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"event-tab.js");}
const renderCombatBeforeEvent=renderCombat;
if(!globalThis.__yuroSkip)try{renderCombat=function(){const r=renderCombatBeforeEvent.apply(this,arguments);syncEventNav();return r;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"event-tab.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async event=>{
 const tab=event.target.closest('[data-event-tab]');
 if(tab){if(tab.dataset.eventTab==='battles'){storyMode='event';try{sessionStorage.setItem('yuro-combat-mode','event');}catch{}if(typeof halloweenAutoReplayEnabled!=='undefined'){halloweenAutoReplayEnabled=false;clearTimeout(halloweenAutoReplayTimer);}if(view==='combat')renderCombat();else await switchView('combat');}else await switchView('halloween');syncEventNav();return;}
 
 const combat=event.target.closest('.primary-nav [data-view="combat"]');
 if(combat&&storyMode==='event'&&!(state.story.battle?.mode==='event'&&!state.story.battle.result)){storyMode='story';try{sessionStorage.removeItem('yuro-combat-mode');}catch{}}
},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"event-tab.js");}
if(!globalThis.__yuroSkip)try{setTimeout(()=>{if(view==='halloween')addEventTabs();syncEventNav();},0);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"event-tab.js");}
/* evolution.js */
globalThis.__yuroSkip=0;
let evoSelected=null,evoFilter='all',evoSearch='',evoBusy=false,evoBagOpen=false;
if(!globalThis.__yuroSkip)try{headings.evolution=['L’AUTEL DES ÉVEILS','Évolution','Récolte des objets en Story, en Raid et en Event pour éveiller la vraie forme de tes cartes.'];
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
if(!globalThis.__yuroSkip)try{(function(){
 const anchor=document.querySelector('.primary-nav [data-event-nav]')||document.querySelector('.primary-nav [data-view="combat"]');if(!anchor)return;
 const nav=document.createElement('button');nav.className='nav-item evo-nav';nav.dataset.view='evolution';
 nav.innerHTML='<span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2.5 14.2 8l5.8.4-4.5 3.7 1.5 5.7L12 14.6l-5 3.2 1.5-5.7L4 8.4 9.8 8Z"/><path d="M12 18.5v3M8.5 20.5h7"/></svg></span><span class="nav-copy"><b>Évolution</b><em>Éveille tes cartes</em></span><span class="nav-chevron" aria-hidden="true">›</span><i class="evo-nav-dot" hidden></i>';
 const menu=document.getElementById('sidebarEventModes');(menu&&anchor.hasAttribute('data-event-nav')?menu:anchor).after(nav);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
function evoSyncNav(){const ready=state.evolution?(state.evolution.settings.evolutions.filter(r=>evolutionStatus(r).ready).length):0;document.querySelectorAll('.evo-nav-dot').forEach(d=>{d.hidden=!ready;d.textContent=ready;});document.querySelectorAll('.primary-nav [data-view="evolution"]').forEach(b=>b.classList.toggle('active',view==='evolution'));}
function evoItemPaint(r){if(r==='Secret')return '#ff4b68';return typeof cardRarityPaint==='function'?cardRarityPaint(r):rarityColors[r]||'#79b8ff';}
function evoItemIcon(item,size=''){if(!item)return '<span class="evo-ico">?</span>';return `<span class="evo-ico ${size}" style="--ir:${rarityColors[item.rarity]||'#79b8ff'};--ip:${evoItemPaint(item.rarity)}">${item.image?`<img src="${escapeHTML(item.image)}" alt="" loading="lazy" draggable="false">`:`<b>${escapeHTML(item.icon)}</b>`}</span>`;}
function evoSources(itemId){const s=state.evolution.settings,out=[];const scopes={story:'Tous les actes Story',raid:'Tous les raids',event:'Combats Event',all:'Tous les combats'};for(const g of s.globalDrops)if(g.item===itemId)out.push({label:scopes[g.scope],chance:g.chance,min:g.min,max:g.max});
 for(const [key,list] of Object.entries(s.drops))for(const d of list){if(d.item!==itemId)continue;const [mode,id]=key.split(':'),n=Number(id);let label=key;if(mode==='story'){const l=storyLevels.find(x=>x.id===n),w=l&&storyWorlds.find(x=>x.id===l.worldId);if(l)label=(w?.title||'Story')+' · Acte '+l.act;}else if(mode==='raid'){const l=raidLevels.find(x=>x.id===n);if(l)label='Raid · '+l.title;}else{const l=typeof halloweenLevels!=='undefined'&&halloweenLevels.find(x=>x.id===n);if(l)label='Event · '+l.title;}out.push({label:label+(d.first?' (1re victoire)':''),chance:d.chance,min:d.min,max:d.max});}
 return out;}
function evoQty(d){return d.min===d.max?'×'+d.min:'×'+d.min+'–'+d.max;}
function evoCardHTML(c,cls=''){return c?`<div class="evo-card ${cls}" style="--r:${rarityColors[c.rarity]}"><button type="button" class="portrait-card anime-card-frame shiny-v" data-card="${c.id}" data-tilt aria-label="Voir ${escapeHTML(c.name)}">${cardFrontHTML(c)}</button></div>`:'<div class="evo-card is-missing"><span>Carte introuvable</span></div>';}
const EVO_BAG_ICON='<i class="evp-sac-ico"></i>';
function renderEvolution(){
 const ev=state.evolution,s=ev.settings,rules=s.evolutions,stats=rules.map(r=>({rule:r,st:evolutionStatus(r)}));
 
 const evoRank=r=>['Commun','Rare','Épique','Légendaire','Mythique','Secret','Exclusive','Transcendant'].indexOf(r);stats.sort((a,b)=>evoRank(b.st.to?.rarity)-evoRank(a.st.to?.rarity)||String(a.st.to?.name||'').localeCompare(String(b.st.to?.name||''),'fr'));
 const q=normalize(evoSearch||''),list=stats.filter(x=>(evoFilter==='ready'?x.st.ready:evoFilter==='done'?x.st.done:true)&&(!q||normalize((x.rule.title||'')+' '+(x.st.from?.name||'')+' '+(x.st.to?.name||'')).includes(q)));
 if(!stats.some(x=>x.rule.id===evoSelected))evoSelected=(stats.find(x=>x.st.ready)||stats[0])?.rule.id||null;
 const sel=stats.find(x=>x.rule.id===evoSelected),ready=stats.filter(x=>x.st.ready).length,owned=s.items.filter(i=>evolutionItemCount(i.id)>0);
 

 const nf=n=>Number(n||0).toLocaleString('fr-FR').replace(/ /g,' ');
 const bag=owned.map(i=>{const n=evolutionItemCount(i.id);return `<button type="button" class="ev4-item" data-evo-item="${i.id}" style="--ir:${rarityColors[i.rarity]||'#79b8ff'}" aria-label="${escapeHTML(i.name+' ×'+n)}">${evoItemIcon(i)}<b>${escapeHTML(i.name)}</b><em>×${n>999?'999+':nf(n)}</em></button>`;}).join('');
 const stateOf=st=>st.ready?['is-ready','Prête']:st.done?['is-done','Éveillée']:!st.owned?['is-missing','Carte manquante']:['',st.progress+' %'];
 const rows=list.map(x=>{const {rule,st}=x,[cls,label]=stateOf(st);return `<button type="button" class="ev4-row ${rule.id===evoSelected?'is-selected':''} ${cls}" data-evo-select="${rule.id}" style="--r:${st.to?rarityColors[st.to.rarity]:'#c9b6ff'}" aria-pressed="${rule.id===evoSelected}"><span class="ev4-row-pair" aria-hidden="true"><img src="${escapeHTML(st.from?cardThumb(st.from.image):'')}" alt="" loading="lazy"><img src="${escapeHTML(st.to?cardThumb(st.to.image):'')}" alt="" loading="lazy"></span><span class="ev4-row-copy"><b>${escapeHTML(rule.title)}</b><small>${escapeHTML((st.from?.name||'?')+' → '+(st.to?.name||'?'))}</small><span class="ev4-bar" aria-hidden="true"><i style="width:${st.done?100:st.progress}%"></i></span></span><em class="ev4-state ${cls}">${label}</em></button>`;}).join('')||`<p class="ev4-empty">${evoFilter==='ready'?'Aucune évolution prête pour l’instant : récolte encore quelques objets.':evoFilter==='done'?'Tu n’as encore éveillé aucune carte.':q?'Aucune évolution ne correspond à ta recherche.':'Aucune évolution.'}</p>`;
 let altar='';
 if(sel){const {rule,st}=sel,[cls,label]=stateOf(st),pct=(a,b)=>Math.max(0,Math.min(100,b?a/b*100:0));
  const req=(ok,ico,name,detail,count,p)=>`<li class="ev4-req ${ok?'is-ok':''}">${ico}<span class="ev4-req-copy"><b>${name}</b><small>${detail}</small></span><em>${count}</em><span class="ev4-bar" aria-hidden="true"><i style="width:${p}%"></i></span></li>`;
  const thumb=c=>`<span class="ev4-req-ico">${c?`<img src="${escapeHTML(cardThumb(c.image))}" alt="">`:'?'}</span>`;
  const reqs=[req(st.owned>=rule.copies,thumb(st.from),escapeHTML(st.from?.name||'Carte de base'),rule.copies>1?rule.copies+' exemplaires consommés':'1 exemplaire consommé',Math.min(st.owned,99)+'/'+rule.copies,pct(st.owned,rule.copies)),
   ...st.items.map(i=>{const src=evoSources(i.item);return req(i.have>=i.qty,evoItemIcon(i.def),escapeHTML(i.def?.name||i.item),src.length?escapeHTML(src.slice(0,2).map(x=>x.label+' · '+String(x.chance).replace('.',',')+' %').join(' / ')):'Introuvable pour le moment',nf(i.have)+'/'+i.qty,pct(i.have,i.qty));}),
   ...(st.sacrifices||[]).map(c=>req(c.have>=c.qty,thumb(c.def),escapeHTML(c.def?.name||'Carte introuvable'),'Carte sacrifiée'+(c.def?' · '+escapeHTML(typeof rarityLabel==='function'?rarityLabel(c.def.rarity):c.def.rarity):''),Math.min(c.have,99)+'/'+c.qty,pct(c.have,c.qty))),
   ...(rule.ki?[req(st.ki,'<span class="ev4-req-ico is-ki">ki</span>','Ki','Offrande à l’autel',nf(rule.ki),pct(state.ki,rule.ki))]:[])].join('');
  const total=1+st.items.length+(st.sacrifices||[]).length+(rule.ki?1:0),okCount=(st.owned>=rule.copies?1:0)+st.items.filter(i=>i.have>=i.qty).length+(st.sacrifices||[]).filter(c=>c.have>=c.qty).length+(rule.ki&&st.ki?1:0);
  const tier=c=>c?escapeHTML((typeof rarityLabel==='function'?rarityLabel(c.rarity)+' · ':'')+c.rarity):'';
  const veiled=st.owned||st.done||state.qty[st.to?.id]>0?'':'is-veiled';
  altar=`<section class="ev4-altar ev5-bench ${cls}" style="--r:${st.to?rarityColors[st.to.rarity]:'#c9b6ff'};--rb:${st.from?rarityColors[st.from.rarity]:'#79b8ff'}" aria-labelledby="ev4AltarTitle"><header class="ev4-altar-head ev5-bench-head"><div><span class="ev5-kicker">RECETTE D’ÉVEIL</span><h2 id="ev4AltarTitle">${escapeHTML(rule.title)}</h2>${rule.description?`<p>${escapeHTML(rule.description)}</p>`:''}</div><em class="ev4-state ev5-stamp ${cls}">${label}</em></header>
   <div class="ev5-formula">
    <figure class="ev5-slot is-from"><figcaption class="ev5-slot-k"><span class="ev5-lg">Carte de départ</span><span class="ev5-sm">Départ</span></figcaption>${evoCardHTML(st.from,'is-base')}<span class="ev5-slot-name"><small>${tier(st.from)}</small><b>${escapeHTML(st.from?.name||'?')}</b><em>${rule.copies>1?rule.copies+' exemplaires consommés':'Consommée à l’éveil'}</em></span></figure>
    <span class="ev5-op is-plus" aria-hidden="true">+</span>
    <div class="ev5-mix"><h3 class="ev5-slot-k ev4-sub">Ingrédients<span class="ev5-tally">${okCount}/${total}</span></h3><ul class="ev4-reqs">${reqs}</ul></div>
    <span class="ev5-op is-eq is-arrow" aria-hidden="true"><img src="assets/evo-arrow.webp" alt="" draggable="false"></span>
    <figure class="ev5-slot is-to"><figcaption class="ev5-slot-k"><span class="ev5-lg">Carte obtenue</span><span class="ev5-sm">Obtenue</span></figcaption>${evoCardHTML(st.to,'is-target '+veiled)}<span class="ev5-slot-name"><small>${tier(st.to)}</small><b>${escapeHTML(st.to?.name||'?')}</b><em>Rejoint ta collection</em></span></figure>
   </div>
   <footer class="ev5-bench-foot">${st.ready&&st.canGold?`<div class="ev5-go-pair">${st.canNormal?`<button type="button" class="ev4-go ev5-go evb-go evb-n" data-evo-go="${rule.id}" data-evo-prestige="0"><span class="evb-seal" aria-hidden="true"></span><span class="evb-t">Éveiller une copie normale<small>Forme évoluée · standard</small></span><span class="evb-arw" aria-hidden="true">»</span></button>`:''}<button type="button" class="ev4-go ev5-go evb-go evb-p is-prestige" data-evo-go="${rule.id}" data-evo-prestige="1"><span class="evb-bg" aria-hidden="true"><i class="evb-rays"></i></span><span class="evb-seal" aria-hidden="true"></span><span class="evb-t">Éveiller ${st.canNormal?'la':'ta'} copie Prestige<small>Forme évoluée · dorée</small></span><span class="evb-arw" aria-hidden="true">»</span><i class="evb-c evb-tl" aria-hidden="true"></i><i class="evb-c evb-tr" aria-hidden="true"></i><i class="evb-c evb-bl" aria-hidden="true"></i><i class="evb-c evb-br" aria-hidden="true"></i><i class="evb-star evb-s1" aria-hidden="true"></i><i class="evb-star evb-s2" aria-hidden="true"></i></button></div><p class="ev5-hint ev5-gold-hint">Une copie Prestige qui évolue donne une forme évoluée <b>Prestige</b> (dorée).</p>`:(st.ready?`<div class="ev5-go-pair"><button type="button" class="ev4-go ev5-go evb-go evb-n" data-evo-go="${rule.id}" data-evo-prestige="0"><span class="evb-seal" aria-hidden="true"></span><span class="evb-t">Éveiller la carte<small>Forme évoluée</small></span><span class="evb-arw" aria-hidden="true">»</span></button></div>`:`<div class="ev5-go-pair"><button type="button" class="ev4-go ev5-go evb-go evb-off" data-evo-go="${rule.id}" disabled><span class="evb-seal" aria-hidden="true"></span><span class="evb-t">${!s.enabled?'Évolutions fermées pour le moment':'Pas encore prête'}<small>${!s.enabled?'Reviens plus tard':'Ingrédients manquants'}</small></span></button></div>`)}
   ${!st.ready&&s.enabled&&st.missing.length?`<p class="ev4-missing"><b>Il manque encore</b>${st.missing.slice(0,4).map(m=>`<span>${escapeHTML(String(m).replace(/ /g,' '))}</span>`).join('')}${st.missing.length>4?'<span>…</span>':''}</p>`:st.ready?'<p class="ev5-hint">Tout est réuni. La carte de départ et les ingrédients seront consommés.</p>':''}</footer></section>`;}
 const bagBtn=s.items.length?`<button type="button" class="evp-bag-btn evh-btn" data-evo-bag-open aria-haspopup="dialog" aria-controls="evoBagModal" aria-expanded="${evoBagOpen}" aria-label="Ouvrir le sac (${owned.length} objet${owned.length>1?'s':''})"><span class="evp-bag-slot" aria-hidden="true">${EVO_BAG_ICON}</span><span class="evh-t"><span class="evh-row">Sac${owned.length?`<em class="evh-n">${owned.length>99?'99+':owned.length}</em>`:''}</span><small>Objets d’évolution</small></span><i class="evh-arw" aria-hidden="true"></i><i class="evb-c evb-tl" aria-hidden="true"></i><i class="evb-c evb-br" aria-hidden="true"></i></button>`:'';
 const pity=typeof EVOLUTION_PITY!=='undefined'?EVOLUTION_PITY:100;
 const evoHTML=`<section class="evo-page ev4 ev5">
  <header class="ev4-hero ev5-sign"><div class="ev5-id"><span class="ev5-kicker">ÉVOLUTION · L’ATELIER DES ÉVEILS</span><h1 class="ev5-title">Éveille tes cartes</h1><p>Réunis les objets gagnés en Story, Raid et Event pour révéler la forme éveillée de tes cartes.</p></div>
   <div class="ev5-side"><dl class="ev4-stats ev5-count"><div><dt>Recettes</dt><dd>${rules.length}</dd></div><div class="${ready?'is-hot':''}"><dt>Prête${ready>1?'s':''}</dt><dd>${ready}</dd></div><div><dt>Éveillée${ev.log.length>1?'s':''}</dt><dd>${ev.log.length}</dd></div></dl><button type="button" class="ev4-btn ev5-btn evh-btn ${ready?'is-primary':''}" ${ready?'data-evo-filter="ready"':''} data-evo-jump><span class="evh-bg" aria-hidden="true"></span><span class="evh-t">${ready?(ready>1?'Voir les '+ready+' prêtes':'Voir l’évolution prête'):'Toutes les recettes'}<small>${ready?'Prêtes à éveiller':'Parcourir les évolutions'}</small></span><i class="evh-arw" aria-hidden="true"></i><i class="evb-c evb-tl" aria-hidden="true"></i><i class="evb-c evb-br" aria-hidden="true"></i></button>${bagBtn}</div></header>
  <ol class="ev4-steps ev5-steps"><li><div><strong>Récolte</strong><span>Chaque victoire en Story, Raid ou Event peut rapporter des objets. Un objet Mythique est garanti au bout de ${pity} victoires sans en trouver.</span></div></li><li><div><strong>Réunis</strong><span>La carte de départ, les ingrédients, et parfois du ki ou une carte à sacrifier.</span></div></li><li><div><strong>Éveille</strong><span>La carte de départ est consommée ; sa forme éveillée rejoint ta collection.</span></div></li></ol>
  ${rules.length?`<div class="ev4-work ev5-work"><aside class="ev4-list ev5-book" aria-label="Liste des évolutions"><header class="ev4-panel-head ev5-book-head"><h2>Recettes</h2><small>${list.length} sur ${rules.length}</small></header><label class="ev4-search ev5-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" data-evo-search placeholder="Chercher une carte" aria-label="Chercher une évolution" value="${escapeHTML(evoSearch||'')}" autocomplete="off"></label><nav class="ev4-filters ev5-filters" aria-label="Filtrer">${[['all','Toutes'],['ready','Prêtes'+(ready?' · '+ready:'')],['done','Éveillées']].map(([k,l])=>`<button type="button" data-evo-filter="${k}" aria-pressed="${evoFilter===k}" class="${evoFilter===k?'active':''}">${l}</button>`).join('')}</nav><div class="ev4-rows">${rows}</div></aside>${altar}</div>`:`<section class="ev4-none ev5-none"><h2>Aucune évolution pour le moment</h2><p>Les premières évolutions arrivent bientôt. Continue de récolter des objets en Story et en Raid : ils te serviront.</p></section>`}
 </section>${s.items.length?`<div class="ev4-bag evp-bag" id="evoBagModal" data-evo-bag role="dialog" aria-modal="true" aria-labelledby="evoBagTitle" ${evoBagOpen?'':'hidden'}><div class="evp-bag-back" data-evo-bag-close></div><div class="evp-bag-panel"><header class="evp-bag-head"><span class="evp-bag-ico is-sm" aria-hidden="true">${EVO_BAG_ICON}</span><div><h2 id="evoBagTitle">Ta besace</h2><small>${owned.length} objet${owned.length>1?'s':''} sur ${s.items.length}</small></div><button type="button" class="evp-bag-x" data-evo-bag-close aria-label="Fermer la besace">×</button></header><div id="evoBagContents" class="ev4-bag-grid">${bag||'<p class="ev4-empty">Ta besace est vide. Gagne des objets en Story, Raid et Event.</p>'}</div></div></div>`:''}`;
 const mode=evoPatchMode;evoPatchMode='';if(mode&&evoPatch(evoHTML,mode)){evoSyncNav();return;}
 $('viewRoot').innerHTML=evoHTML;
 document.querySelector('.page-heading')?.classList.add('hidden');
 evoSyncNav();
}
let evoPatchMode='';
function evoAura(root){const t=['Secret','Transcendant','Exclusive'].map(r=>String(rarityColors[r]||'').toLowerCase()).filter(Boolean);root.querySelectorAll('.ev4-row').forEach(r=>{const c=(r.style.getPropertyValue('--r')||'').trim().toLowerCase(),lr=t.includes(c);r.classList.toggle('evx-lr',lr);r.classList.toggle('evx-ur',!lr);});}
function evoPatch(html,mode){
 const page=document.querySelector('#viewRoot>section.evo-page.ev5'),work=page?.querySelector(':scope>.ev4-work');if(!work)return false;
 const tp=document.createElement('template');tp.innerHTML=html;const nw=tp.content.querySelector('.ev4-work');if(!nw)return false;
 const oldList=work.querySelector(':scope>.ev4-list'),newList=nw.querySelector(':scope>.ev4-list'),oldAlt=work.lastElementChild,newAlt=nw.lastElementChild;
 if(!oldList||!newList||oldAlt===oldList||newAlt===newList)return false;
 if(mode==='select'){for(const r of oldList.querySelectorAll('.ev4-row[data-evo-select]')){const on=r.dataset.evoSelect===String(evoSelected);r.classList.toggle('is-selected',on);r.setAttribute('aria-pressed',String(on));}}
 else{const oh=oldList.querySelector(':scope>.ev4-panel-head'),nh=newList.querySelector(':scope>.ev4-panel-head');if(oh&&nh)oh.replaceWith(nh);
  const of=oldList.querySelector('.ev4-filters'),nf=newList.querySelector('.ev4-filters');if(of&&nf)of.replaceWith(nf);
  const orows=oldList.querySelector('.ev4-rows,.ev4-none'),nrows=newList.querySelector('.ev4-rows,.ev4-none');if(!orows||!nrows)return false;evoAura(nrows);orows.replaceWith(nrows);}
 evoAura(newAlt);oldAlt.replaceWith(newAlt);return true;}
function evoItemUsesHTML(item){if(item.rarity!=='Mythique')return '';const uses=state.evolution.settings.evolutions.filter(r=>r.cost.some(c=>c.item===item.id));if(!uses.length)return '';
 return `<h4>Sert à faire évoluer</h4><div class="evo-pop-uses">${uses.slice(0,4).map(r=>{const a=evolutionCard(r.from),b=evolutionCard(r.to),q=r.cost.find(c=>c.item===item.id).qty;return `<button type="button" class="evo-pop-use" data-evo-goto="${r.id}" style="--r:${b?rarityColors[b.rarity]:'#c282ff'}"><span class="evo-pop-pair"><img src="${escapeHTML(a?cardThumb(a.image):'')}" alt=""><i class="evo-arrow-ico"><img src="assets/evo-arrow.webp" alt="" draggable="false"></i><img src="${escapeHTML(b?cardThumb(b.image):'')}" alt=""></span><span class="evo-pop-use-copy"><b>${escapeHTML(b?.name||r.title)}</b><small>${escapeHTML(a?.name||'?')} · ${q} demandé${q>1?'s':''}</small></span><em>›</em></button>`;}).join('')}${uses.length>4?`<small class="evo-pop-more">+${uses.length-4} autre${uses.length-4>1?'s':''} évolution${uses.length-4>1?'s':''}</small>`:''}</div>`;}
function evoItemPopover(itemId,anchor){document.querySelector('.evo-pop')?.remove();const item=evolutionItem(itemId);if(!item)return;const src=evoSources(itemId),r=anchor.getBoundingClientRect();
 const pop=document.createElement('div');pop.className='evo-pop';pop.style.setProperty('--ir',rarityColors[item.rarity]);pop.innerHTML=`<header>${evoItemIcon(item,'lg')}<div><b>${escapeHTML(item.name)}</b><small>${escapeHTML(item.rarity)} · ×${evolutionItemCount(item.id).toLocaleString('fr-FR')} en ta possession</small></div></header>${item.description?`<p>${escapeHTML(item.description)}</p>`:''}<h4>Où le trouver</h4><ul>${src.map(x=>`<li><span>${escapeHTML(x.label)}</span><em>${String(x.chance).replace('.',',')} % · ${evoQty(x)}</em></li>`).join('')||'<li><span>Pas encore disponible en combat</span></li>'}</ul>${evoItemUsesHTML(item)}`;
 document.body.append(pop);const w=pop.offsetWidth,left=Math.max(10,Math.min(innerWidth-w-10,r.left+r.width/2-w/2));pop.style.left=left+'px';pop.style.top=(r.bottom+8+scrollY)+'px';}
function evoCinematic(result){return new Promise(resolve=>{let done=false;const settle=()=>{if(done)return;done=true;resolve();};let el=null;
 try{const {rule,from,to}=result,prestige=result.prestige===true,reduce=reducedMotion();
 const items=rule.cost.flatMap(c=>Array.from({length:Math.min(4,c.qty)},()=>evolutionItem(c.item))).filter(Boolean).slice(0,12);
 el=document.createElement('div');el.className='evo-cine'+(reduce?' is-reduced':'');el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Évolution de '+from.name);
 el.style.setProperty('--rb',rarityColors[from.rarity]||'#8b6cff');el.style.setProperty('--r',rarityColors[to.rarity]||'#b98cff');
 const motes=Array.from({length:16},(_,i)=>`<i style="--x:${(i*37+11)%100}%;--s:${2+i%3*1.5}px;--dur:${5+i%5}s;--d:${-(i*0.7).toFixed(1)}s;--dx:${(i%2?1:-1)*(10+i*3%40)}px"></i>`).join('');
 el.innerHTML=`<div class="evo-cine-bg"></div><div class="evo-cine-bg2"></div><div class="evo-cine-rays"><i></i></div><div class="evo-cine-motes">${motes}</div>
  <div class="evo-cine-stage"><div class="evo-cine-halo"></div><div class="evo-cine-rings"><i></i><i></i><i></i></div>
   <div class="evo-cine-items">${items.map((it,i)=>`<span style="--a:${Math.round(i/items.length*360)}deg;--d:${(i*.08).toFixed(2)}s">${evoItemIcon(it,'sm')}</span>`).join('')}</div>
   <div class="evo-cine-card base"><div class="portrait-card anime-card-frame">${cardFrontHTML(from)}${prestige?'<span class="pv-gild is-live" aria-hidden="true"></span><span class="pv-mark" title="Édition Prestige"><b lang="ja">極</b>Prestige</span>':''}</div><span class="evo-cine-charge"></span><span class="evo-cracks"></span></div>
   <div class="evo-cine-shock"></div>
   <div class="evo-cine-burst">${Array.from({length:22},(_,i)=>`<i style="--a:${(i*360/22).toFixed(1)}deg;--l:${110+(i*41)%130}px;--d:${(i%4)*.025}s"></i>`).join('')}</div>
   <div class="evo-cine-card target"><div class="portrait-card anime-card-frame shiny-v">${cardFrontHTML(to)}${prestige?'<span class="pv-gild is-live" aria-hidden="true"></span><span class="pv-mark" title="Édition Prestige"><b lang="ja">極</b>Prestige</span>':''}</div><span class="evo-cine-sheen"></span></div></div>
  <div class="evo-cine-flash"></div>
  <div class="evo-cine-text"><span>ÉVEIL RÉUSSI${prestige?' · PRESTIGE':''}</span><h2>${escapeHTML(to.name)}</h2><p>${escapeHTML(from.name)} a révélé sa véritable forme.</p><div><button type="button" class="evo-go" data-cine-view="${to.id}">Voir la carte</button><button type="button" class="evo-ghost" data-cine-close>Continuer</button></div></div>
  <button type="button" class="evo-cine-skip" data-cine-skip>Passer ›</button>`;
 document.body.append(el);document.body.classList.add('evo-cine-open');
 const timers=[],finish=()=>{if(!el.classList.contains('is-end')){el.classList.add('is-end');el.querySelector('[data-cine-view]')?.focus({preventScroll:true});}};
 const skip=()=>{timers.forEach(clearTimeout);el.classList.add('is-play','is-skip');finish();};
 const close=()=>{timers.forEach(clearTimeout);document.removeEventListener('keydown',onKey);document.removeEventListener('visibilitychange',onHide);el.classList.add('is-leaving');setTimeout(()=>{el.remove();document.body.classList.remove('evo-cine-open');settle();},reduce?0:320);};
 const onKey=e=>{if(e.key==='Escape')close();else if((e.key==='Enter'||e.key===' ')&&!el.classList.contains('is-end')){e.preventDefault();skip();}};
 const onHide=()=>{if(document.hidden&&!el.classList.contains('is-end'))skip();};
 document.addEventListener('keydown',onKey);document.addEventListener('visibilitychange',onHide);
 el.addEventListener('click',e=>{if(e.target.closest('[data-cine-skip]')){skip();return;}if(e.target.closest('[data-cine-close]')){close();return;}const v=e.target.closest('[data-cine-view]');if(v){close();setTimeout(()=>{try{openDetail(Number(v.dataset.cineView));}catch{}},360);}});
 const play=()=>{if(el.classList.contains('is-play')||!el.isConnected)return;el.classList.add('is-play');if(reduce){finish();return;}
  [[350,'tap'],[750,'tap'],[1150,'tap'],[1600,'skill'],[2600,'win']].forEach(([t,k])=>timers.push(setTimeout(()=>{try{uiSound(k);}catch{}},t)));timers.push(setTimeout(finish,4400));};
 
 const imgs=[...el.querySelectorAll('img')];const ready=Promise.all(imgs.map(img=>img.decode?img.decode().catch(()=>{}):Promise.resolve()));
 Promise.race([ready,new Promise(r=>setTimeout(r,1500))]).then(()=>requestAnimationFrame(()=>requestAnimationFrame(play)));
 timers.push(setTimeout(play,2500));
 }catch(error){try{el?.remove();document.body.classList.remove('evo-cine-open');}catch{}settle();}
});}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async event=>{
 const it=event.target.closest('[data-evo-item]');if(it){event.stopPropagation();const open=document.querySelector('.evo-pop');if(open&&open.dataset.for===it.dataset.evoItem){open.remove();return;}evoItemPopover(it.dataset.evoItem,it);const p=document.querySelector('.evo-pop');if(p)p.dataset.for=it.dataset.evoItem;return;}
 if(!event.target.closest('.evo-pop'))document.querySelector('.evo-pop')?.remove();
 const f=event.target.closest('[data-evo-filter],[data-evo-jump]');if(f){if(f.dataset.evoFilter)evoFilter=f.dataset.evoFilter;evoPatchMode='filter';renderEvolution(); if(f.dataset.evoFilter&&!f.hasAttribute('data-evo-jump'))document.querySelector('.ev4-filters [data-evo-filter="'+evoFilter+'"]')?.focus({preventScroll:true});if(f.hasAttribute('data-evo-jump'))document.querySelector('.ev4-work')?.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'});return;}
 const r=event.target.closest('[data-evo-select]');if(r){evoSelected=r.dataset.evoSelect;const top=document.querySelector('.ev4-rows')?.scrollTop||0,rowsLeft=document.querySelector('.ev4-rows')?.scrollLeft||0,pageY=window.scrollY;evoPatchMode='select';renderEvolution();const rows=document.querySelector('.ev4-rows');if(rows){rows.scrollTop=top;rows.scrollLeft=rowsLeft;} document.querySelector('.ev4-rows [data-evo-select="'+evoSelected+'"]')?.focus({preventScroll:true}); window.scrollTo(window.scrollX,pageY);return;}
 const go=event.target.closest('[data-evo-go]');if(go&&!go.disabled&&!evoBusy){evoBusy=true;try{const result=performEvolution(go.dataset.evoGo,go.dataset.evoPrestige==='1'?true:go.dataset.evoPrestige==='0'?false:undefined);if(typeof updateStats==='function')updateStats();await evoCinematic(result);}catch(error){notify(error.message);}finally{evoBusy=false;if(view==='evolution')renderEvolution();}}
});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
const renderViewBeforeEvolution=renderView;
if(!globalThis.__yuroSkip)try{renderView=function(){if(view==='evolution'){renderEvolution();return;}const r=renderViewBeforeEvolution.apply(this,arguments);evoSyncNav();return r;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
const completeStoryBattleBeforeEvolution=completeStoryBattle;
if(!globalThis.__yuroSkip)try{completeStoryBattle=function(b,won){const had=!!b?.result,list=b?.mode==='event'?state.halloween?.cleared:b?.mode==='raid'?state.story.raidCleared:state.story.cleared,first=!(list||[]).includes(b?.level);const r=completeStoryBattleBeforeEvolution.apply(this,arguments);if(!had&&won&&b?.result==='won')grantEvolutionLoot(b,first);return r;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
const boosterPoolBeforeEvolution=boosterPool;
if(!globalThis.__yuroSkip)try{boosterPool=function(){const list=boosterPoolBeforeEvolution.apply(this,arguments),locked=evolutionTargetKeys();return locked.size?list.filter(c=>!locked.has(evolutionCardKey(c))):list;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
function evolutionLootHTML(b){if(!b?.loot?.length)return '';return `<div class="evo-loot"><span>✦ BUTIN RÉCOLTÉ</span><div>${b.loot.map((l,i)=>{const it=evolutionItem(l.item);return `<figure style="--i:${i};--ir:${rarityColors[it?.rarity]||'#79b8ff'}">${evoItemIcon(it)}<figcaption><b>+${l.qty}</b>${escapeHTML(it?.name||l.item)}${l.pity?'<small class="evo-loot-pity-won">Garanti · '+EVOLUTION_PITY+' victoires</small>':''}</figcaption></figure>`;}).join('')}</div><button type="button" class="evo-loot-link" data-view-evolution>Voir mes évolutions ›</button></div>`;}
function evoActLootHTML(mode,levelId){const drops=evolutionDropsFor(mode,levelId);if(!drops.length)return '';const merged=new Map();for(const d of drops){const id=d.item+(d.first?':1':''),m=merged.get(id);merged.set(id,m?{...m,chance:Math.min(100,m.chance+d.chance),max:m.max+d.max}:{...d});}
 
 const pityRows=typeof evolutionPityLeft==='function'?[...new Set([...merged.values()].filter(d=>evolutionItem(d.item)?.rarity==='Mythique'&&d.chance<100).map(d=>d.item))].map(id=>{const it=evolutionItem(id),left=evolutionPityLeft(id),done=EVOLUTION_PITY-left;return `<div class="evo-pity-row" style="--ir:${rarityColors.Mythique||'#c282ff'};--pp:${Math.round(done/EVOLUTION_PITY*100)}%"><span class="evo-pity-name">🎯 ${escapeHTML(it?.name||id)}</span><span class="evo-pity-bar" aria-hidden="true"><i></i></span><span class="evo-pity-count"><b>${done}</b> / ${EVOLUTION_PITY} · garanti dans <b>${left}</b> victoire${left>1?'s':''}</span></div>`;}).join(''):'';
 return `<section class="evo-act-loot"><h3 class="evo-act-loot-title">✦ Récompenses possibles <small>à chaque victoire</small></h3>${pityRows?`<div class="evo-pity" title="Un objet Mythique est garanti au plus tard à la ${EVOLUTION_PITY}e victoire sans l’avoir obtenu"><span class="evo-pity-title">PITY · OBJETS MYTHIQUES</span>${pityRows}</div>`:''}<div class="evo-loot-tiles">${[...merged.values()].map((d,k)=>{const it=evolutionItem(d.item),chance=+d.chance.toFixed(1),label=chance>=100?'Garanti':chance>=50?'Fréquent':chance>=15?'Peu courant':chance>=5?'Rare':'Très rare';return `<button type="button" class="evo-loot-tile ${chance>=100?'is-sure':''}" data-evo-item="${d.item}" style="--ir:${rarityColors[it?.rarity]||'#79b8ff'};--ip:${evoItemPaint(it?.rarity)};--d:${k*70}ms;--p:${Math.min(100,chance)}%"><span class="evo-loot-shine" aria-hidden="true"></span><em class="evo-loot-qty">${evoQty(d)}</em>${evoItemIcon(it,'lg')}<b>${escapeHTML(it?.name||d.item)}</b><span class="evo-loot-bar" aria-hidden="true"><i></i></span><small><strong>${String(chance).replace('.',',')} %</strong> · ${label}</small>${d.first?'<span class="evo-loot-first">1re victoire</span>':''}${it?.rarity==='Mythique'&&typeof evolutionPityLeft==='function'&&chance<100?`<span class="evo-loot-pity" title="Garanti au plus tard après ${EVOLUTION_PITY} victoires sans l’obtenir">Garanti dans ${evolutionPityLeft(d.item)} victoire${evolutionPityLeft(d.item)>1?'s':''}</span>`:''}</button>`;}).join('')}</div></section>`;}
const renderCombatBeforeEvolution=renderCombat;
if(!globalThis.__yuroSkip)try{renderCombat=function(){const r=renderCombatBeforeEvolution.apply(this,arguments);try{const b=state.story.battle;if((!b||b.result&&!storyAnimating)&&['story','raid'].includes(storyMode)){const pressed=document.querySelector(`[data-mission-act][data-mission-mode="${storyMode}"][aria-pressed="true"]`),act=Number(pressed?.dataset.missionAct)||missionSelection?.[storyMode]?.act,anchor=document.querySelector('.mission-enemies')||document.querySelector('.mission-rewards');document.querySelector('.evo-act-loot')?.remove();if(act&&anchor)anchor.insertAdjacentHTML('afterend',evoActLootHTML(storyMode,act));}}catch{}evoSyncNav();return r;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{if(event.target.closest('[data-view-evolution]'))switchView('evolution');});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
if(!globalThis.__yuroSkip)try{if(location.hash==='#evolution'&&view!=='evolution')setTimeout(()=>switchView('evolution'),0);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
if(!globalThis.__yuroSkip)try{setTimeout(evoSyncNav,0);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
let evoCollectionList=[];
let evoLinksCache=null,evoLinksSig='';
function evoLinks(){const list=state.evolution?.settings.evolutions||[],sig=cards.length+'|'+list.length+'|'+(list[0]?.id||'')+(list.at(-1)?.to||'');if(evoLinksCache&&evoLinksSig===sig&&evoLinksCache.ref===list)return evoLinksCache;evoLinksCache=evoLinksBuild();evoLinksCache.ref=list;evoLinksSig=sig;return evoLinksCache;}
function evoLinksBuild(){const map=new Map(),base=new Map();for(const r of state.evolution?.settings.evolutions||[]){const a=evolutionCard(r.from),b=evolutionCard(r.to);if(!a||!b)continue;if(!map.has(a.id))map.set(a.id,[]);if(!map.get(a.id).includes(b.id))map.get(a.id).push(b.id);if(!base.has(b.id))base.set(b.id,a.id);}return {next:map,base};}
const filteredCardsBeforeEvolution=filteredCards;
if(!globalThis.__yuroSkip)try{filteredCards=function(){let list=filteredCardsBeforeEvolution.apply(this,arguments);try{const {next,base}=evoLinks();if(ownership==='evolution')list=list.filter(c=>next.has(c.id)||base.has(c.id));if(!base.size){evoCollectionList=list;return list;}
 const shown=new Set(list.map(c=>c.id)),byId=new Map(list.map(c=>[c.id,c])),out=[],done=new Set();
 
 const waits=id=>{let b=base.get(id),guard=0;while(b!==undefined&&guard++<10){if(shown.has(b))return true;b=base.get(b);}return false;};
 const push=c=>{if(done.has(c.id))return;done.add(c.id);out.push(c);for(const t of next.get(c.id)||[])if(shown.has(t))push(byId.get(t));};
 for(const c of list)if(!waits(c.id))push(c);for(const c of list)if(!done.has(c.id))push(c);evoCollectionList=out;return out;}catch{evoCollectionList=list;return list;}};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
function evoMarkTile(node,c,index){if(!node)return node;node.querySelector(':scope>.evo-link')?.remove();node.classList.remove('evo-evolved','evo-after-base');try{const {base}=evoLinks(),b=base.get(c.id);if(b===undefined)return node;const prev=evoCollectionList[index-1],from=cardById(b);node.classList.add('evo-evolved');if(prev&&prev.id===b){node.classList.add('evo-after-base');evoFixRowsSoon();}node.insertAdjacentHTML('afterbegin',`<span class="evo-link" title="Évolution de ${escapeHTML(from?.name||'')}" aria-label="Évolution de ${escapeHTML(from?.name||'')}"><i aria-hidden="true"><img src="assets/evo-arrow-round.webp" alt="" draggable="false"></i><b>ÉVOLUTION</b></span>`);}catch{}return node;}
const cardElementBeforeEvolution=cardElement;
if(!globalThis.__yuroSkip)try{cardElement=function(c,index){return evoMarkTile(cardElementBeforeEvolution.apply(this,arguments),c,index);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
const tileHTMLBeforeEvolution=tileHTML;
if(!globalThis.__yuroSkip)try{tileHTML=function(c,index){const html=tileHTMLBeforeEvolution.apply(this,arguments);try{const t=document.createElement('template');t.innerHTML=html;evoMarkTile(t.content.firstElementChild,c,index);return t.innerHTML;}catch{return html;}};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
let evoRowsTimer=0;
function evoFixRowsSoon(){cancelAnimationFrame(evoRowsTimer);evoRowsTimer=requestAnimationFrame(()=>setTimeout(evoFixRows,30));}
function evoFixRows(){document.querySelectorAll('#cardGrid:not([data-react-island]) .card-tile.evo-evolved').forEach(t=>{const prev=t.previousElementSibling,id=Number(t.querySelector('[data-card]')?.dataset.card),b=evoLinks().base.get(id),linked=prev&&Number(prev.querySelector('[data-card]')?.dataset.card)===b;t.classList.toggle('evo-after-base',!!linked&&Math.abs(prev.offsetTop-t.offsetTop)<20);});}
if(!globalThis.__yuroSkip)try{addEventListener('resize',evoFixRowsSoon);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
if(!globalThis.__yuroSkip)try{if(['collection','album','favorites'].includes(view))try{renderView();}catch{}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
function evoRulesForCard(c){const key=evolutionCardKey(c);return (state.evolution?.settings.evolutions||[]).filter(r=>r.from===key||r.to===key);}
function evoDecorateDetail(id){try{const c=cardById(id),root=document.querySelector('#detailContent');if(!c||!root||!state.evolution?.settings.enabled)return;const rules=evoRulesForCard(c),old=root.querySelector('.evo-detail');if(!rules.length){old?.remove();return;}if(old&&old.dataset.card===String(id))return;old?.remove();const anchor=root.querySelector('.detail-description')||root.querySelector('.detail-callout')||root.querySelector('.detail-actions');if(!anchor)return;const key=evolutionCardKey(c);
 anchor.insertAdjacentHTML(anchor.classList.contains('detail-actions')?'afterbegin':'beforebegin',`<div class="evo-detail" data-card="${id}">${rules.slice(0,3).map(rule=>{const base=rule.from===key,other=evolutionCard(base?rule.to:rule.from),st=evolutionStatus(rule);return `<button type="button" class="evo-detail-btn ${st.ready?'is-ready':''}" data-evo-goto="${rule.id}" style="--r:${other?rarityColors[other.rarity]:'#c282ff'}">${other?`<img src="${escapeHTML(cardThumb(other.image))}" alt="">`:''}<span><small>${base?'✦ ÉVOLUTION DISPONIBLE':'✦ FORME ÉVOLUÉE'}</small><b>${escapeHTML(base?'Évolue en '+(other?.name||'?'):'Évolution de '+(other?.name||'?'))}</b></span><em>${base&&st.ready?'Prête ›':'Voir ›'}</em></button>`;}).join('')}</div>`);}catch{}}
const renderDetailBeforeEvolution=renderDetail;
if(!globalThis.__yuroSkip)try{renderDetail=function(id){const r=renderDetailBeforeEvolution.apply(this,arguments);evoDecorateDetail(id);return r;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
if(!globalThis.__yuroSkip)try{(function(){const root=document.querySelector('#detailContent');if(!root||typeof MutationObserver==='undefined')return;new MutationObserver(()=>{if(document.getElementById('cardDialog')?.open&&typeof detailId!=='undefined'&&detailId!=null&&!root.querySelector('.evo-detail'))evoDecorateDetail(detailId);}).observe(root,{childList:true,subtree:true});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{const b=e.target.closest('[data-evo-goto]');if(!b)return;document.querySelector('.evo-pop')?.remove();evoSelected=b.dataset.evoGoto;evoFilter='all';try{if(typeof closeDialog==='function')closeDialog('cardDialog');else document.getElementById('cardDialog')?.close();}catch{}await switchView('evolution');setTimeout(()=>document.querySelector('.ev4-altar')?.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'}),120);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
function evoBagSet(open){evoBagOpen=!!open;const m=document.getElementById('evoBagModal');if(m)m.hidden=!evoBagOpen;document.querySelectorAll('[data-evo-bag-open]').forEach(b=>b.setAttribute('aria-expanded',String(evoBagOpen)));document.documentElement.classList.toggle('evp-bag-on',evoBagOpen);if(!evoBagOpen)document.querySelector('.evo-pop')?.remove();if(evoBagOpen)m?.querySelector('.evp-bag-x')?.focus({preventScroll:true});}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{if(e.target.closest?.('[data-evo-bag-open]')){e.preventDefault();evoBagSet(true);}else if(e.target.closest?.('[data-evo-bag-close]')){e.preventDefault();evoBagSet(false);document.querySelector('[data-evo-bag-open]')?.focus({preventScroll:true});}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('keydown',e=>{if(e.key==='Escape'&&evoBagOpen&&document.getElementById('evoBagModal')&&!document.querySelector('.evo-pop')){evoBagSet(false);}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{const input=e.target.closest?.('[data-evo-search]');if(!input)return;evoSearch=input.value;const q=normalize(evoSearch);let shown=0;document.querySelectorAll('.ev4-rows .ev4-row').forEach(row=>{row.hidden=!!q&&!normalize(row.textContent).includes(q);if(!row.hidden)shown++;});const n=document.querySelector('.ev4-list .ev4-panel-head small');if(n)n.textContent=shown+' sur '+state.evolution.settings.evolutions.length;});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution.js");}
/* mission-polish.js */
globalThis.__yuroSkip=0;
function missionPolish(){const shell=document.querySelector('.mission-shell:not(.halloween-missions):not(.farm-missions)');if(!shell||shell.dataset.mp)return;shell.dataset.mp='1';const raid=shell.classList.contains('mission-raid'),all=raid?raidLevels:storyLevels,cleared=raid?state.story.raidCleared:storyVisibleCleared();
 const art=l=>{try{const plan=raid?raidEnemyPlan(l):storyEnemyPlan(l),u=plan[0],c=u&&combatEnemyById(u.cardId);return c?(actEnemyArt(u).image||storyEnemyImage(c)):'';}catch{return '';}};
 const rail=[...shell.querySelectorAll('.mission-act-rail [data-mission-act]')];
 rail.forEach(b=>{const l=all.find(x=>x.id===Number(b.dataset.missionAct));if(!l)return;const img=art(l);b.title='Acte '+l.act+' · '+l.title;if(img)b.style.setProperty('--mp-art',`url("${img.replace(/"/g,'%22')}")`);b.insertAdjacentHTML('afterbegin','<i class="mp-act-art" aria-hidden="true"></i>');const done=b.classList.contains('completed'),locked=b.classList.contains('locked');b.insertAdjacentHTML('beforeend',`<em class="mp-act-state ${done?'done':locked?'locked':'open'}" aria-hidden="true">${done?'✓':locked?'🔒':'▶'}</em>`);});
 shell.querySelectorAll('[data-mission-world]').forEach(b=>{const id=raid?b.dataset.missionWorld:Number(b.dataset.missionWorld),lv=all.filter(l=>raid?l.raidWorld===id:l.worldId===id),d=lv.filter(l=>cleared.includes(l.id)).length;const open=raid?lv.some(l=>raidCanStart(l.id)):storyWorldOpen(id),complete=lv.length&&d===lv.length;b.classList.add(complete?'mp-world-done':open?'mp-world-todo':'mp-world-locked');if(!open&&!complete){b.insertAdjacentHTML('beforeend','<b class="mp-world-lock" aria-hidden="true">🔒</b>');b.title='Monde verrouillé : termine le monde précédent';}b.insertAdjacentHTML('beforeend',`<i class="mp-world-progress" style="--p:${lv.length?Math.round(d/lv.length*100):0}%" aria-hidden="true"></i>`);});
 const pressed=rail.find(b=>b.getAttribute('aria-pressed')==='true'),level=pressed&&all.find(x=>x.id===Number(pressed.dataset.missionAct)),eyebrow=shell.querySelector('.mission-stage-copy .eyebrow');
 if(level&&eyebrow){const count=rail.length;eyebrow.insertAdjacentHTML('afterend',`<div class="mp-act-head"><span class="mp-act-chip">ACTE ${level.act}<small>/${count}</small></span><span class="mp-act-dots">${rail.map(b=>`<i class="${b.classList.contains('completed')?'done':''} ${b===pressed?'here':''}"></i>`).join('')}</span></div>`);}
 
 const custom=level&&typeof evolutionKiReward==='function'?evolutionKiReward(raid?'raid':'story',level.id):null;
 if(custom!==null&&custom!==undefined){const def=raid?'200':'100',walk=document.createTreeWalker(shell,NodeFilter.SHOW_TEXT);const re=new RegExp('^(\\s*\\+?)'+def+'(\\s*(ki|Ki|KI)?\\s*)$');for(let n=walk.nextNode();n;n=walk.nextNode())if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(def,custom.toLocaleString('fr-FR'));}
}
const renderCombatBeforePolish=renderCombat;
if(!globalThis.__yuroSkip)try{renderCombat=function(){const r=renderCombatBeforePolish.apply(this,arguments);try{missionPolish();}catch{}return r;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mission-polish.js");}
if(!globalThis.__yuroSkip)try{if(typeof view!=='undefined'&&view==='combat')try{missionPolish();}catch{}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mission-polish.js");}
/* wishlist.js */
globalThis.__yuroSkip=0;
let wishlistPicker={query:'',rarity:'',limit:24},wishlistSyncRunning=false,wishlistSyncAgain=false;
function profileWishlistCards(p=readPlayerProfile()){return (p.wishlist||[]).map(id=>cardById(id)).filter(Boolean);}
function wishlistToggleHTML(id){const selected=readPlayerProfile().wishlist.includes(id);return `<button class="btn ghost wishlist-toggle" data-wishlist-toggle="${id}" aria-pressed="${selected}">${selected?'✦ Dans mes souhaits':'☆ Ajouter à mes souhaits'}</button>`;}
function profileWishlistHTML(p){const list=profileWishlistCards(p);return `<section class="profile-wishlist" aria-labelledby="wishlistTitle"><header><div><span class="eyebrow">MES CARTES DE RÊVE</span><h2 id="wishlistTitle">Ma liste de souhaits <small>${list.length}/24</small></h2><p>Les cartes que tu rêves d’obtenir, visibles sur ton profil publié.</p></div><button class="btn primary" data-wishlist-edit>＋ Choisir mes cartes</button></header><div class="wishlist-grid">${list.map(c=>`<article style="--r:${rarityColors[c.rarity]}"><button class="wishlist-art portrait-card anime-card-frame shiny-v" data-card="${c.id}" data-tilt aria-label="Voir ${escapeHTML(c.name)}">${cardFrontHTML(c)}</button><div><strong>${escapeHTML(c.name)}</strong><small>${escapeHTML(c.series)}</small></div><button class="wishlist-remove" data-wishlist-toggle="${c.id}" aria-label="Retirer ${escapeHTML(c.name)} des souhaits">×</button></article>`).join('')||'<div class="wishlist-empty"><span>✧</span><strong>Quelle sera ta prochaine pépite ?</strong><p>Choisis tes cartes de rêve dans tout le catalogue.</p></div>'}</div><p class="wishlist-status" id="wishlistStatus" role="status">Publie ou actualise ton profil depuis « Rechercher un joueur » pour partager tes souhaits.</p></section>`;}
function sharedWishlistHTML(list){const entries=Array.isArray(list)?list.slice(0,24):[];return `<section class="profile-wishlist shared-wishlist"><header><div><span class="eyebrow">SES CARTES DE RÊVE</span><h3>Liste de souhaits</h3></div></header><div class="shared-player-cards">${entries.map(c=>`<div style="--r:${rarityColors[c.rarity]||'#aaa'}"><img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.name)}" loading="lazy"><strong>${escapeHTML(c.name)}</strong><small>${escapeHTML(c.rarity)} · ${escapeHTML(c.series)}</small></div>`).join('')||'<p>Ce joueur n’a pas encore ajouté de souhait.</p>'}</div></section>`;}
function toggleWishlist(id){if(!cards.some(c=>c.id===id))return false;const p=readPlayerProfile(),has=p.wishlist.includes(id);if(!has&&p.wishlist.length>=24){notify('Ta liste contient déjà 24 cartes. Retire un souhait pour en ajouter un autre.');return false;}p.wishlist=has?p.wishlist.filter(value=>value!==id):[...p.wishlist,id];try{localStorage.setItem(playerProfileKey(),JSON.stringify(normalizePlayerProfile(p)));}catch{notify('Impossible d’enregistrer tes souhaits. Réessaie.');return false;}if(typeof queueCloudSave==='function')queueCloudSave();syncPublishedWishlist();return true;}
async function syncPublishedWishlist(){if(developerMode)return;if(wishlistSyncRunning){wishlistSyncAgain=true;return;}wishlistSyncRunning=true;try{do{wishlistSyncAgain=false;const existing=await fetch('/api/players/me',{credentials:'same-origin',cache:'no-store'});if(existing.status===404)break;if(!existing.ok)throw Error();const response=await fetch('/api/players/me',{method:'PUT',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(publicProfileSnapshot())});if(!response.ok)throw Error();if($('wishlistStatus'))$('wishlistStatus').textContent='✓ Tes souhaits sont à jour sur ton profil public.';}while(wishlistSyncAgain);}catch{if($('wishlistStatus'))$('wishlistStatus').textContent='Souhaits enregistrés. Actualise ton profil public depuis « Rechercher un joueur » pour les partager.';}finally{wishlistSyncRunning=false;}}
function openWishlistPicker(){wishlistPicker={query:'',rarity:'',limit:24};$('profilePickerContent').innerHTML=`<span class="eyebrow">MES CARTES DE RÊVE</span><h2 id="profileCardPickerTitle">Ma liste de souhaits.</h2><p>Choisis jusqu’à 24 cartes, même celles que tu ne possèdes pas.</p><label class="profile-picker-search">Rechercher une carte<input id="wishlistSearch" type="search" placeholder="Personnage ou animé…" autocomplete="off"></label><label class="wishlist-filter">Rareté<select id="wishlistRarity"><option value="">Toutes les raretés</option>${Object.keys(rarityColors).map(r=>`<option>${r}</option>`).join('')}</select></label><small id="wishlistCount" role="status"></small><div id="wishlistResults" class="profile-picker-grid"></div><button class="btn ghost small" id="wishlistMore">Afficher plus</button><button class="btn primary" data-close="profileCardsDialog">Terminé</button>`;renderWishlistPicker();showDialog('profileCardsDialog');$('wishlistSearch').focus({preventScroll:true});}
function renderWishlistPicker(){const selected=readPlayerProfile().wishlist,q=normalize(wishlistPicker.query),found=cards.filter(c=>(!wishlistPicker.rarity||c.rarity===wishlistPicker.rarity)&&normalize(c.name+' '+c.series).includes(q));$('wishlistResults').innerHTML=found.slice(0,wishlistPicker.limit).map(c=>{const has=selected.includes(c.id);return `<button class="profile-picker-card ${has?'wishlist-selected':''}" data-wishlist-toggle="${c.id}" aria-pressed="${has}" ${!has&&selected.length>=24?'disabled':''}><img src="${escapeHTML(c.image)}" alt="" loading="lazy"><span><strong>${escapeHTML(c.name)}</strong><small style="color:${rarityColors[c.rarity]}">${escapeHTML(c.rarity)} · ${escapeHTML(c.series)}</small><em>${has?'✓ Dans mes souhaits':'＋ Ajouter'}</em></span></button>`;}).join('')||'<p>Aucune carte ne correspond à ta recherche.</p>';$('wishlistCount').textContent=`${selected.length}/24 souhaits · ${found.length} carte${found.length>1?'s':''} trouvée${found.length>1?'s':''}`;$('wishlistMore').hidden=found.length<=wishlistPicker.limit;}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;if(b.hasAttribute('data-wishlist-edit'))openWishlistPicker();else if(b.id==='wishlistMore'){wishlistPicker.limit+=24;renderWishlistPicker();}else if(b.dataset.wishlistToggle!==undefined){const id=Number(b.dataset.wishlistToggle);if(!toggleWishlist(id))return;if($('wishlistResults')&&$('profileCardsDialog').open)renderWishlistPicker();if(typeof view!=='undefined'&&view==='profile')renderProfile();document.querySelectorAll(`[data-wishlist-toggle="${id}"].wishlist-toggle`).forEach(button=>{const has=readPlayerProfile().wishlist.includes(id);button.setAttribute('aria-pressed',String(has));button.textContent=has?'✦ Dans mes souhaits':'☆ Ajouter à mes souhaits';});}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"wishlist.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',event=>{if(event.target.id==='wishlistSearch'){wishlistPicker.query=event.target.value;wishlistPicker.limit=24;renderWishlistPicker();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"wishlist.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('change',event=>{if(event.target.id==='wishlistRarity'){wishlistPicker.rarity=event.target.value;wishlistPicker.limit=24;renderWishlistPicker();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"wishlist.js");}
/* card-zoom.js */
globalThis.__yuroSkip=0;
let cardZoomClosing=false;
function openCardZoom(){if(document.querySelector('#cardZoomDialog'))return;if(document.querySelector('#flipCard.flipped')&&typeof toggleDetailFlip==='function')toggleDetailFlip(false,true);const origin=document.querySelector('#flipCard'),front=origin?.querySelector('.detail-front');if(!front)return;if(typeof clearCardTilt==='function')clearCardTilt(origin);const rect=front.getBoundingClientRect(),home=front.parentNode,next=front.nextSibling,homeRect=home.getBoundingClientRect(),offsetX=rect.left-homeRect.left,offsetY=rect.top-homeRect.top,oldStyle=front.getAttribute('style'),oldVisibility=origin.style.visibility,dialog=document.createElement('dialog');dialog.id='cardZoomDialog';dialog.dataset.rarity=document.querySelector('#cardDialog')?.dataset.rarity||'';dialog.className='card-zoom-dialog';dialog.setAttribute('aria-label','Carte en grand');dialog.innerHTML='<button class="card-zoom-close" aria-label="Revenir à la fiche">✕</button><button class="card-zoom-object" aria-label="Réduire la carte"></button><p>Clique sur la carte pour revenir à sa fiche</p>';const object=dialog.querySelector('.card-zoom-object');object.style.setProperty('width',rect.width+'px','important');object.style.setProperty('height',rect.height+'px','important');object.style.setProperty('aspect-ratio','auto','important');front.style.setProperty('--r',document.querySelector('.detail-layout')?.style.getPropertyValue('--r')||'#a78bfa');origin.style.visibility='hidden';front.style.setProperty('width',front.offsetWidth+'px','important');front.style.setProperty('height',front.offsetHeight+'px','important');front.classList.add('zoom-front-surface');object.append(front);document.body.append(dialog);dialog.showModal();const box=object.getBoundingClientRect(),zoom=Math.min((innerWidth-70)/rect.width,(innerHeight-110)/rect.height,1.65),dx=rect.left+rect.width/2-box.left-box.width/2,dy=rect.top+rect.height/2-box.top-box.height/2,base=`translate(${dx}px,${dy}px) rotateY(-360deg) scale(1)`,enlarged=`translate(0,0) rotateY(0deg) scale(${zoom})`;object.style.transform=enlarged;let entry=object.animate([{transform:base},{transform:enlarged}],{duration:reducedMotion()?0:620,easing:'cubic-bezier(.2,.75,.2,1)'});object.addEventListener('pointermove',event=>{if(cardZoomClosing||reducedMotion())return;const r=object.getBoundingClientRect(),x=Math.max(-.5,Math.min(.5,(event.clientX-r.left)/r.width-.5)),y=Math.max(-.5,Math.min(.5,(event.clientY-r.top)/r.height-.5));if(typeof queueCardTilt==='function')queueCardTilt(front,x,y);});object.addEventListener('pointerleave',()=>{if(typeof queueCardTilt==='function')queueCardTilt(front,0,0,true);});async function close(){if(cardZoomClosing)return;cardZoomClosing=true;if(typeof clearCardTilt==='function')clearCardTilt(front);const current=getComputedStyle(object).transform;entry.cancel();front.style.setProperty('--zoom-x','0deg');front.style.setProperty('--zoom-y','0deg');front.style.setProperty('transition','none');const h=home.getBoundingClientRect(),tx=h.left+offsetX+rect.width/2-innerWidth/2,ty=h.top+offsetY+rect.height/2-innerHeight/2;try{await object.animate([{transform:current},{transform:`translate(${tx}px,${ty}px) rotateY(-360deg) scale(1)`}],{duration:reducedMotion()?0:520,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).finished;}finally{front.classList.remove('zoom-front-surface');home.insertBefore(front,next);if(oldStyle===null)front.removeAttribute('style');else front.setAttribute('style',oldStyle);origin.style.visibility=oldVisibility;dialog.close();dialog.remove();cardZoomClosing=false;origin.focus({preventScroll:true});}}dialog.addEventListener('click',event=>{if(event.target===dialog||event.target.closest('.card-zoom-object,.card-zoom-close'))close();});dialog.addEventListener('cancel',event=>{event.preventDefault();close();});dialog.querySelector('.card-zoom-close').focus();}
/* technique-audio.js */
globalThis.__yuroSkip=0;
let techniqueAudioPlaying;
if(!globalThis.__yuroSkip)try{techniqueAudioPlaying=new Set();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"technique-audio.js");}
let techniqueBufferURL,techniqueArrayURL;
if(!globalThis.__yuroSkip)try{techniqueBufferURL=new WeakMap();
techniqueArrayURL=new WeakMap();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"technique-audio.js");}
if(!globalThis.__yuroSkip)try{(function(){const f=window.fetch;if(typeof f!=='function')return;window.fetch=function(input){const url=typeof input==='string'?input:input?.url||'';const p=f.apply(this,arguments);if(!/\.(mp3|ogg|wav|m4a)(\?|$)/i.test(url))return p;return p.then(r=>{const ab=r.arrayBuffer.bind(r);try{r.arrayBuffer=()=>ab().then(buf=>{techniqueArrayURL.set(buf,url);return buf;});}catch{}return r;});};
 const proto=(window.AudioContext||window.webkitAudioContext)?.prototype;const dec=proto?.decodeAudioData;if(!dec)return;proto.decodeAudioData=function(buf,...rest){const url=techniqueArrayURL.get(buf);const p=dec.call(this,buf,...rest);if(url&&p?.then)p.then(b=>{if(b)techniqueBufferURL.set(b,url);}).catch(()=>{});return p;};})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"technique-audio.js");}
function techniqueSpeed(){return typeof storySpeed==='number'&&storySpeed>0&&typeof storyAnimating!=='undefined'&&storyAnimating?storySpeed:1;}
function fadeTechniqueAudio(olderThan=-1){const audio=typeof gameAudio==='function'?gameAudio():null,now=audio?.currentTime||0,wall=performance.now()/1000;
 for(const entry of techniqueAudioPlaying){if(olderThan>=0&&wall-entry.wall<olderThan)continue;
  if(entry.el){const el=entry.el,v0=el.volume,t0=performance.now();const step=()=>{const k=Math.min(1,(performance.now()-t0)/350);try{el.volume=v0*(1-k);}catch{}if(k<1)requestAnimationFrame(step);else{try{el.pause();el.removeAttribute('src');el.load();}catch{}}};step();}
  else{try{entry.gain.gain.cancelScheduledValues(now);entry.gain.gain.setValueAtTime(entry.gain.gain.value,now);entry.gain.gain.linearRampToValueAtTime(0,now+.35);entry.source.stop(now+.4);}catch{}}
  techniqueAudioPlaying.delete(entry);}}
function trackTechniqueAudio(source,gain){if(!source||!gain)return;fadeTechniqueAudio(.6);const audio=typeof gameAudio==='function'?gameAudio():null,speed=techniqueSpeed(),url=source.buffer&&techniqueBufferURL.get(source.buffer);
 if(speed!==1&&url&&audio){
  const startAt=audio.currentTime;let el;try{el=new Audio(url);el.loop=false;el.preservesPitch=true;setTimeout(()=>{try{if(!el.paused){el.pause();el.removeAttribute('src');el.load();}}catch{}},Math.min(20000,((source.buffer?.duration||8)/speed+1)*1000));el.mozPreservesPitch=true;el.webkitPreservesPitch=true;el.playbackRate=speed;el.volume=Math.max(0,Math.min(1,gain.gain.value||1));}catch{el=null;}
  if(el){try{gain.gain.cancelScheduledValues(audio.currentTime);gain.gain.setValueAtTime(0,audio.currentTime);source.stop(audio.currentTime+.05);}catch{}
   const entry={el,wall:performance.now()/1000};techniqueAudioPlaying.add(entry);el.addEventListener('ended',()=>techniqueAudioPlaying.delete(entry));
   const go=()=>{try{el.currentTime=Math.max(0,(source._offset||0)+(audio.currentTime-startAt)*speed);}catch{}el.play().catch(()=>{});};if(el.readyState>=1)go();else el.addEventListener('loadedmetadata',go,{once:true});return;}}
 const entry={source,gain,wall:performance.now()/1000};techniqueAudioPlaying.add(entry);source.addEventListener?.('ended',()=>techniqueAudioPlaying.delete(entry));}
if(!globalThis.__yuroSkip)try{for(const name of ['finishStoryAnimation','infinityFinishAnimation']){const original=globalThis[name];if(typeof original!=='function')continue;globalThis[name]=function(){fadeTechniqueAudio();return original.apply(this,arguments);};}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"technique-audio.js");}
/* zawarudo.js */
globalThis.__yuroSkip=0;
let zaWarudoBuffer=null,zaWarudoLoading=null,zaWarudoSource=null,zaWarudoAudio=null;
let voicedZaWarudo,zaWarudoFile;
if(!globalThis.__yuroSkip)try{voicedZaWarudo=new WeakSet();
zaWarudoFile='assets/dio-zawarudo.mp3';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"zawarudo.js");}
function prepareZaWarudoVoice(){if(zaWarudoLoading)return zaWarudoLoading;const audio=typeof gameAudio==='function'?gameAudio():null;if(!audio?.decodeAudioData||typeof fetch!=='function')return Promise.resolve(null);zaWarudoLoading=fetch(zaWarudoFile).then(r=>{if(!r.ok)throw Error('ZA WARUDO audio');return r.arrayBuffer();}).then(data=>audio.decodeAudioData(data)).then(buffer=>zaWarudoBuffer=buffer).catch(()=>{zaWarudoLoading=null;return null;});return zaWarudoLoading;}
function stopZaWarudoVoice(){try{zaWarudoSource?.stop();}catch{}zaWarudoSource=null;zaWarudoAudio?.pause();}
function playZaWarudoVoice(impact){if(!impact||voicedZaWarudo.has(impact)||!state.sound||document.hidden)return;voicedZaWarudo.add(impact);const audio=typeof gameAudio==='function'?gameAudio():null;stopZaWarudoVoice();if(audio?.createBufferSource&&zaWarudoBuffer){const start=()=>{if(!state.sound||document.hidden)return;try{const source=audio.createBufferSource(),gain=audio.createGain();source.buffer=zaWarudoBuffer;gain.gain.value=1;source.connect(gain);gain.connect(audio.destination);source.onended=()=>{source.disconnect();gain.disconnect();};zaWarudoSource=source;source.start();try{const end=audio.currentTime+4.3/(storySpeed||1);gain.gain.setValueAtTime(1,Math.max(audio.currentTime,end-.3));gain.gain.linearRampToValueAtTime(0,end);source.stop(end+.05);}catch{}if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(source,gain);}catch{}};if(audio.state==='suspended')audio.resume().then(start).catch(()=>{});else start();return;}try{const Player=window.Audio||globalThis.Audio;zaWarudoAudio??=new Player(zaWarudoFile);zaWarudoAudio.preload='auto';zaWarudoAudio.currentTime=0;zaWarudoAudio.volume=1;zaWarudoAudio.play().catch(()=>{voicedZaWarudo.delete(impact);});}catch{voicedZaWarudo.delete(impact);}}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',()=>{if(document.hidden)stopZaWarudoVoice();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"zawarudo.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',event=>{const b=event.target?.closest?.('.zawarudo-skill');if(b&&!b.disabled){if(typeof gameAudio==='function')gameAudio();prepareZaWarudoVoice();}},{capture:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"zawarudo.js");}
const positionStoryEffectsBeforeZaWarudo=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeZaWarudo.apply(this,arguments);try{if(storyAnimating&&storyImpact?.action==='zawarudo'){const arena=document.querySelector('.story-arena'),caster=arena?.querySelector('.uses-zawarudo'),dome=arena?.querySelector('.zw-dome');if(arena&&caster&&dome){const a=arena.getBoundingClientRect(),c=caster.getBoundingClientRect();dome.style.left=(c.left+c.width/2-a.left)+'px';dome.style.top=(c.top+c.height*.42-a.top)+'px';}playZaWarudoVoice(storyImpact);}}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"zawarudo.js");}
/* rika.js */
globalThis.__yuroSkip=0;
let rikaBuffer=null,rikaLoading=null,rikaSource=null,rikaAudio=null;
let voicedRika,rikaVoiceFile;
if(!globalThis.__yuroSkip)try{voicedRika=new WeakSet();
rikaVoiceFile='assets/yuta-rika.mp3';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rika.js");}
function prepareRikaVoice(){if(rikaLoading)return rikaLoading;const audio=typeof gameAudio==='function'?gameAudio():null;if(!audio?.decodeAudioData||typeof fetch!=='function')return Promise.resolve(null);rikaLoading=fetch(rikaVoiceFile).then(r=>{if(!r.ok)throw Error('Rika audio');return r.arrayBuffer();}).then(data=>audio.decodeAudioData(data)).then(buffer=>rikaBuffer=buffer).catch(()=>{rikaLoading=null;return null;});return rikaLoading;}
function playRikaVoice(impact){if(!impact||voicedRika.has(impact)||!state.sound||document.hidden)return;voicedRika.add(impact);const audio=typeof gameAudio==='function'?gameAudio():null;try{rikaSource?.stop();}catch{}if(audio?.createBufferSource&&rikaBuffer){const start=()=>{if(!state.sound||document.hidden)return;try{const source=audio.createBufferSource(),gain=audio.createGain();source.buffer=rikaBuffer;gain.gain.value=1;source.connect(gain);gain.connect(audio.destination);source.onended=()=>{source.disconnect();gain.disconnect();};rikaSource=source;source.start();if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(source,gain);}catch{}};if(audio.state==='suspended')audio.resume().then(start).catch(()=>{});else start();return;}try{const Player=window.Audio||globalThis.Audio;rikaAudio??=new Player(rikaVoiceFile);rikaAudio.currentTime=0;rikaAudio.play().catch(()=>{voicedRika.delete(impact);});}catch{voicedRika.delete(impact);}}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',event=>{const b=event.target?.closest?.('.rika-skill');if(b&&!b.disabled){if(typeof gameAudio==='function')gameAudio();prepareRikaVoice();}},{capture:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rika.js");}
const positionStoryEffectsBeforeRika=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeRika.apply(this,arguments);try{if(storyAnimating&&storyImpact?.action==='rika')playRikaVoice(storyImpact);else if(document.querySelector('.rika-skill'))prepareRikaVoice();}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rika.js");}
function rikaRingSVG(cls){return '<g class="rika-ring '+cls+'"><ellipse rx="34" ry="13" fill="none" stroke="url(#rikaSilver)" stroke-width="7"/><ellipse rx="34" ry="13" fill="none" stroke="#ffffffcc" stroke-width="1.6" transform="translate(0 -2.6) scale(.92)"/><circle cx="-6" cy="12.4" r="3.6" fill="#fff" stroke="#c9ced8" stroke-width="1"/><circle cx="-7" cy="11.4" r="1.1" fill="#bfe6ff"/></g>';}
function rikaLayoutBox(el,arena){let x=0,y=0,n=el;while(n&&n!==arena){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent;if(n&&!arena.contains(n)&&n!==arena){const r=el.getBoundingClientRect(),a=arena.getBoundingClientRect();return {left:r.left-a.left,top:r.top-a.top,width:r.width,height:r.height};}}return {left:x,top:y,width:el.offsetWidth,height:el.offsetHeight};}
function drawRikaBond(){const arena=document.querySelector('.story-arena');if(!arena)return;arena.querySelector('.rika-bond')?.remove(); const row=arena.querySelector('.story-fighter[data-fighter-side=player]')?.closest('.story-team-row')||arena.querySelector('.story-team-row.players');if(!row)return;const fighters=[...row.querySelectorAll('.story-fighter')],yuta=fighters.find(f=>/^yuu?ta\b/i.test((f.querySelector('strong')?.textContent||'').trim())&&!f.classList.contains('is-rika')),ghost=row.querySelector('.rika-departing .story-fighter'),rika=ghost||fighters.find(f=>f.classList.contains('is-rika')&&!f.classList.contains('is-fainted'));if(!yuta||!rika)return;const mode=ghost?'is-breaking':storyAnimating&&storyImpact?.action==='rika'?'is-forming':'is-bound';const a=arena.getBoundingClientRect(),yb=rikaLayoutBox(yuta.querySelector('button')||yuta,arena),rb=rikaLayoutBox(rika.querySelector('button')||rika,arena);const top=Math.min(yb.top,rb.top),x1=yb.left+yb.width/2,y1=yb.top+4,x2=rb.left+rb.width/2,y2=rb.top+4,cx=(x1+x2)/2,cy=Math.max(26,top-Math.max(70,Math.abs(x2-x1)*.3)),mx=(x1+2*cx+x2)/4,my=Math.min((y1+2*cy+y2)/4,top-30);const svg='<svg class="rika-bond '+mode+'" width="'+a.width+'" height="'+a.height+'" viewBox="0 0 '+a.width+' '+a.height+'" aria-hidden="true"><defs><linearGradient id="rikaSilver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#c9ced8"/><stop offset=".55" stop-color="#f7f8fb"/><stop offset=".8" stop-color="#8e95a3"/><stop offset="1" stop-color="#e9ecf2"/></linearGradient><clipPath id="rikaHalfL"><rect x="-60" y="-40" width="58" height="80"/></clipPath><clipPath id="rikaHalfR"><rect x="2" y="-40" width="58" height="80"/></clipPath></defs><path class="rika-thread" pathLength="1" d="M'+x1+' '+y1+' Q'+cx+' '+cy+' '+x2+' '+y2+'"/><g transform="translate('+mx+' '+my+')"><circle class="rika-ring-glow" r="46"/>'+(mode==='is-breaking'?'<g class="rika-half l" clip-path="url(#rikaHalfL)">'+rikaRingSVG('')+'</g><g class="rika-half r" clip-path="url(#rikaHalfR)">'+rikaRingSVG('')+'</g><g class="rika-crack"><path d="M-4 -22 L2 -6 L-3 2 L4 22"/></g>':rikaRingSVG('whole'))+'</g></svg>';arena.insertAdjacentHTML('beforeend',svg);}
const positionStoryEffectsBeforeRikaBond=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeRikaBond.apply(this,arguments);try{drawRikaBond();}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rika.js");}
if(!globalThis.__yuroSkip)try{addEventListener('resize',()=>{try{if(document.querySelector('.rika-bond'))drawRikaBond();}catch{}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rika.js");}
/* madara.js */
globalThis.__yuroSkip=0;
let madaraVoices,voicedMadara;
if(!globalThis.__yuroSkip)try{madaraVoices={rinnegan:{file:'assets/madara-rinnegan.mp3'},fullpower:{file:'assets/madara-fullpower.mp3'}};
voicedMadara=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"madara.js");}
function prepareMadaraVoice(kind){const v=madaraVoices[kind];if(!v||v.loading)return v?.loading;const audio=typeof gameAudio==='function'?gameAudio():null;if(!audio?.decodeAudioData||typeof fetch!=='function')return null;v.loading=fetch(v.file).then(r=>{if(!r.ok)throw Error('Madara audio');return r.arrayBuffer();}).then(d=>audio.decodeAudioData(d)).then(b=>v.buffer=b).catch(()=>{v.loading=null;return null;});return v.loading;}
function playMadaraVoice(kind,impact){const v=madaraVoices[kind];if(!v||!impact||voicedMadara.has(impact)||!state.sound||document.hidden)return;voicedMadara.add(impact);const audio=typeof gameAudio==='function'?gameAudio():null;try{v.source?.stop();}catch{}if(audio?.createBufferSource&&v.buffer){const start=()=>{if(!state.sound||document.hidden)return;try{const s=audio.createBufferSource(),g=audio.createGain();s.buffer=v.buffer;g.gain.value=1;s.connect(g);g.connect(audio.destination);s.onended=()=>{s.disconnect();g.disconnect();};v.source=s;s.start();if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};if(audio.state==='suspended')audio.resume().then(start).catch(()=>{});else start();return;}try{const Player=window.Audio||globalThis.Audio;v.audio??=new Player(v.file);v.audio.currentTime=0;v.audio.play().catch(()=>voicedMadara.delete(impact));}catch{voicedMadara.delete(impact);}}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',event=>{const b=event.target?.closest?.('.rinnegan-skill,.fullpower-skill');if(b&&!b.disabled){if(typeof gameAudio==='function')gameAudio();prepareMadaraVoice(b.classList.contains('rinnegan-skill')?'rinnegan':'fullpower');}},{capture:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"madara.js");}
const positionStoryEffectsBeforeMadara=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeMadara.apply(this,arguments);try{if(storyAnimating&&['rinnegan','fullpower'].includes(storyImpact?.action))playMadaraVoice(storyImpact.action,storyImpact);if(document.querySelector('.rinnegan-skill'))prepareMadaraVoice('rinnegan');if(document.querySelector('.fullpower-skill'))prepareMadaraVoice('fullpower');}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"madara.js");}
/* akaza.js */
globalThis.__yuroSkip=0;
const akazaFlakeCache={};
function akazaFlakeSVG(cls='ak'){if(akazaFlakeCache[cls])return akazaFlakeCache[cls];const hex=(x,y,r)=>'<polygon points="'+Array.from({length:6},(_,i)=>{const a=Math.PI/3*i+Math.PI/6;return (x+r*Math.cos(a)).toFixed(1)+','+(y+r*Math.sin(a)).toFixed(1);}).join(' ')+'"/>';const br=(y,len,side)=>{const a=(side*60-90)*Math.PI/180,x2=len*Math.cos(a+Math.PI/2*0)*0+Math.sin(side*Math.PI/3)*len,y2=y-Math.cos(Math.PI/3)*len;return '<path d="M0 '+y+' L'+x2.toFixed(1)+' '+y2.toFixed(1)+'"/>'+hex(x2,y2,len>16?4.6:3.4);};let arm='<path d="M0 -14 L0 -88"/>'+hex(0,-93,6.5)+hex(0,-50,4.2);for(const [y,l] of [[-28,24],[-48,19],[-68,14]])for(const s of [-1,1])arm+=br(y,l,s);arm+='<path d="M-6 -80 L0 -74 L6 -80"/>';let g='';for(let k=0;k<6;k++)g+='<g transform="rotate('+k*60+')">'+arm+'</g>';const svg='<svg class="'+cls+'-svg" viewBox="-104 -104 208 208" aria-hidden="true"><g class="'+cls+'-glow">'+g+hex(0,0,13)+hex(0,0,7)+'<circle r="3"/></g><g class="'+cls+'-line">'+g+hex(0,0,13)+hex(0,0,7)+'<circle r="3"/></g></svg>';return akazaFlakeCache[cls]=svg;}
const positionStoryEffectsBeforeAkaza=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeAkaza.apply(this,arguments);try{if(storyAnimating&&storyImpact?.action==='akaza'){const arena=document.querySelector('.story-arena'),stage=arena?.querySelector('.ak-stage'),caster=arena?.querySelector('.uses-akaza>button');if(stage&&caster){const a=arena.getBoundingClientRect(),c=caster.getBoundingClientRect();stage.style.setProperty('--ax',(c.left+c.width/2-a.left)+'px');stage.style.setProperty('--ay',(c.top+c.height/2-a.top)+'px');}}}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"akaza.js");}
/* cid.js */
globalThis.__yuroSkip=0;
const ATOMIC_LEN=7.6;
let atomicVoice,voicedAtomic;
if(!globalThis.__yuroSkip)try{atomicVoice={file:'assets/cid-atomic.mp3'};
voicedAtomic=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"cid.js");}
function atomicStageHTML(){
  const streaks=Array.from({length:16},(_,i)=>'<i style="--x:'+((i*61)%100)+'%;--d:'+((i*137)%900)+'ms;--h:'+(40+(i*53)%55)+'%"></i>').join('');
  const rocks=Array.from({length:12},(_,i)=>{const a=(i/12)*Math.PI*2+.3,r=90+(i*37)%70;return '<i style="--dx:'+Math.round(Math.cos(a)*r)+'px;--dy:'+Math.round(Math.sin(a)*r*.7-40)+'px;--rot:'+((i*97)%360)+'deg;--s:'+(7+(i*5)%9)+'px"></i>';}).join('');
  return '<div class="atom-stage" aria-hidden="true"><b class="atom-tint"></b><div class="atom-charge"><div class="atom-streaks">'+streaks+'</div><div class="atom-halo"><i></i><i></i></div><div class="atom-ribbons"><span style="--a:-18deg"><i></i></span><span style="--a:24deg"><i></i></span><span style="--a:72deg"><i></i></span></div></div><b class="atom-speed"></b><b class="atom-white"></b><div class="atom-blast"><b class="atom-dome"></b><b class="atom-core"></b><i class="atom-col c1"></i><i class="atom-col c2"></i><i class="atom-col c3"></i><span class="atom-rocks">'+rocks+'</span></div></div>';
}
function prepareAtomicVoice(){if(atomicVoice.loading)return atomicVoice.loading;const audio=typeof gameAudio==='function'?gameAudio():null;if(!audio?.decodeAudioData||typeof fetch!=='function')return null;atomicVoice.loading=fetch(atomicVoice.file).then(r=>{if(!r.ok)throw Error('Atomic audio');return r.arrayBuffer();}).then(d=>audio.decodeAudioData(d)).then(b=>atomicVoice.buffer=b).catch(()=>{atomicVoice.loading=null;return null;});return atomicVoice.loading;}
function playAtomicVoice(impact){if(!impact||voicedAtomic.has(impact)||!state.sound||document.hidden)return;voicedAtomic.add(impact);const audio=typeof gameAudio==='function'?gameAudio():null,offset=0;try{atomicVoice.source?.stop();}catch{}
  if(audio?.createBufferSource&&atomicVoice.buffer){const start=()=>{if(!state.sound||document.hidden)return;try{const s=audio.createBufferSource(),g=audio.createGain();s.buffer=atomicVoice.buffer;g.gain.value=1;s.connect(g);g.connect(audio.destination);s.onended=()=>{s.disconnect();g.disconnect();};atomicVoice.source=s;s.start(0,offset);const end=audio.currentTime+ATOMIC_LEN;g.gain.setValueAtTime(1,Math.max(audio.currentTime,end-.35));g.gain.linearRampToValueAtTime(0,end);s.stop(end+.05);if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};if(audio.state==='suspended')audio.resume().then(start).catch(()=>{});else start();return;}
  try{const Player=window.Audio||globalThis.Audio;atomicVoice.audio??=new Player(atomicVoice.file);atomicVoice.audio.currentTime=offset;atomicVoice.audio.play().catch(()=>voicedAtomic.delete(impact));}catch{voicedAtomic.delete(impact);}}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',()=>{if(document.hidden){try{atomicVoice.source?.stop();}catch{}atomicVoice.audio?.pause();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"cid.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',event=>{const b=event.target?.closest?.('.atomic-skill');if(b&&!b.disabled){if(typeof gameAudio==='function')gameAudio();prepareAtomicVoice();}},{capture:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"cid.js");}
const positionStoryEffectsBeforeAtomic=positionStoryEffects;
function placeAtomicStage(){const arena=document.querySelector('.story-arena'),stage=arena?.querySelector('.atom-stage');if(!stage)return false;const caster=arena.querySelector('.uses-atomic>button'),foes=[...arena.querySelectorAll('[data-fighter-side="enemy"]>button')];const a=stage.getBoundingClientRect();
 const set=(k,v)=>{v=Math.round(v)+'px';if(stage.style.getPropertyValue(k)!==v)stage.style.setProperty(k,v);};
 if(caster){const c=caster.getBoundingClientRect();set('--cx',c.left+c.width/2-a.left);set('--cy',c.top+c.height/2-a.top);}
 if(foes.length){const r=foes.map(f=>f.getBoundingClientRect()),l=Math.min(...r.map(x=>x.left)),rt=Math.max(...r.map(x=>x.right)),t=Math.min(...r.map(x=>x.top)),bt=Math.max(...r.map(x=>x.bottom));set('--ex',(l+rt)/2-a.left);set('--ey',(t+bt)/2-a.top);set('--ew',Math.max(160,rt-l+60));}return true;}
let atomicLoop=0;
function followAtomicStage(){if(atomicLoop)return;const step=()=>{atomicLoop=0;try{if(!(storyAnimating&&storyImpact?.action==='atomic'))return;placeAtomicStage();}catch{return;}atomicLoop=requestAnimationFrame(step);};atomicLoop=requestAnimationFrame(step);}
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeAtomic.apply(this,arguments);try{if(storyAnimating&&storyImpact?.action==='atomic'){playAtomicVoice(storyImpact);placeAtomicStage();followAtomicStage();}else if(document.querySelector('.atomic-skill'))prepareAtomicVoice();}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"cid.js");}
/* cid-fx.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(typeof document==='undefined')return;
 const P='assets/pk/img/',RB='assets/raid-boss/fx/',V='?v=0412';
 const TX={pillar:P+'broly/pillar.webp'+V,dome:P+'broly/dome1.webp'+V,dome2:P+'broly/dome2.webp'+V,flash:P+'broly/flash.webp'+V,glow:P+'broly/glow.webp'+V,shock1:P+'escanor/shock_my_1.webp'+V,shock2:P+'escanor/shock_my_2.webp'+V,wave:P+'escanor/wave.webp'+V,debri:P+'broly/debri.webp'+V,smoke:P+'broly/smoke1.webp'+V,ring:P+'escanor/sw2_3.webp'+V,
  purple_smoke:RB+'purple_smoke.webp',white_burst:RB+'white_burst.webp'};
 const SH={purple_smoke:{w:200,h:157,n:18,c:18},white_burst:{w:175,h:85,n:20,c:20}};
 const IM={};let loaded=false;
 const ok=i=>i&&i.complete&&i.naturalWidth>0;
 const TC=new Map();
 function tint(k,col){const key=k+col;let c=TC.get(key);if(c)return c;const im=IM[k];if(!ok(im))return null;const z=Math.min(1,256/Math.max(im.naturalWidth,im.naturalHeight));c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*z));c.height=Math.max(1,Math.round(im.naturalHeight*z));const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(key,c);return c;}
 const WARM=[['pillar','#e6dcff'],['pillar','#ffffff'],['dome','#ffffff'],['dome2','#9b7bff'],['glow','#8f6bff'],['shock1','#ffffff'],['shock2','#c9b6ff'],['wave','#e6dcff'],['debri','#3a2470'],['smoke','#2a1a4a'],['ring','#d9ccff']];
  
 function release(){for(const k in IM){try{IM[k].src='';}catch{}delete IM[k];}for(const c of TC.values())c.width=c.height=0;TC.clear();loaded=false;}
 function preload(){if(loaded)return;loaded=true;for(const k in TX){const i=new Image();i.decoding='async';i.src=TX[k];IM[k]=i;i.decode?.().catch(()=>{});}const warm=()=>{if(!loaded)return;let left=0;for(const [k,c] of WARM)if(!tint(k,c))left++;if(left)setTimeout(warm,400);};setTimeout(warm,300);}
 const c01=v=>v<0?0:v>1?1:v,eo=v=>1-Math.pow(1-c01(v),3),bell=(u,a,b)=>c01(u/a)*(1-c01((u-b)/(1-b)));
 let G=null;
 function spr(img,x,y,w,h,a=1,rot=0,mode='lighter'){if(!img||a<=0)return;h=h||w*img.height/img.width;G.globalCompositeOperation=mode;G.globalAlpha=c01(a);if(rot){G.save();G.translate(x,y);G.rotate(rot);G.drawImage(img,-w/2,-h/2,w,h);G.restore();}else G.drawImage(img,x-w/2,y-h/2,w,h);}
 function sheet(n,u,x,y,size,a=1,mode='lighter'){const m=SH[n],im=IM[n];if(!m||!ok(im)||u<0||u>=1||a<=0)return;const f=Math.min(m.n-1,Math.floor(u*m.n)),s=size/Math.max(m.w,m.h);G.globalCompositeOperation=mode;G.globalAlpha=c01(a);G.drawImage(im,(f%m.c)*m.w,Math.floor(f/m.c)*m.h,m.w,m.h,x-m.w*s/2,y-m.h*s/2,m.w*s,m.h*s);}
 const LEN=7600,EX=4900;
 let run=null;
 const COARSE=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
 function start(stage){if(run&&run.stage===stage)return;preload();let t0=performance.now();try{const a=stage.querySelector('.atom-white')?.getAnimations?.()[0];if(a&&a.currentTime!=null)t0-=+a.currentTime;}catch{}run={stage,cv:null,t0,foes:null,fAt:0,seeds:Array.from({length:3},()=>({rot:Math.random()*6,d:Math.random()*.15}))};requestAnimationFrame(loop);}
 
 
 function readFoes(r){r.fAt=performance.now();r.sr=r.stage.getBoundingClientRect();r.foes=[...document.querySelectorAll('.story-arena [data-fighter-side="enemy"]>button')].map(b=>b.getBoundingClientRect()).filter(q=>q.width>0);}
 function loop(now){const r=run;if(!r)return;const t=now-r.t0;if(t>LEN||!r.stage.isConnected){if(r.cv){r.cv.width=r.cv.height=0;r.cv.remove();}run=null;release();return;}
  if(t<EX-160){requestAnimationFrame(loop);return;}
  if(!r.cv){r.cv=document.createElement('canvas');r.cv.className='atom-fx';r.stage.append(r.cv);G=r.cv.getContext('2d');}
  
  if(!r.primed){{r.primed=1;G.globalAlpha=.002;G.globalCompositeOperation='source-over';for(const [k,c] of WARM){const x=tint(k,c);if(x)G.drawImage(x,0,0,4,4);}for(const k of ['flash','purple_smoke','white_burst'])if(ok(IM[k]))G.drawImage(IM[k],0,0,4,4);G.clearRect(0,0,8,8);}readFoes(r);requestAnimationFrame(loop);return;}
  if(!r.foes||!r.foes.length&&now-r.fAt>500)readFoes(r);
  const sr=r.sr,d=Math.min(COARSE?1:1.5,devicePixelRatio||1),W=Math.round(sr.width*d),H=Math.round(sr.height*d);
  if(r.cv.width!==W||r.cv.height!==H){r.cv.width=W;r.cv.height=H;}
  G.setTransform(1,0,0,1,0,0);G.clearRect(0,0,W,H);
  {G.setTransform(d,0,0,d,-sr.left*d,-sr.top*d);
   r.foes.forEach((q,i)=>{const s=r.seeds[i%3],u0=(t-EX-i*70-s.d*200)/2500;if(u0<-.06)return;const u=c01(u0),cx=q.left+q.width/2,cy=q.top+q.height/2,S=Math.max(q.width,q.height);
    
    const pc=bell(u,.04,.35),ph=S*2.6*eo(u/.12);spr(tint('pillar','#e6dcff'),cx,cy-ph/2+S*.35,q.width*.75,ph,pc);spr(tint('pillar','#ffffff'),cx,cy-ph/2+S*.35,q.width*.35,ph,pc);
    
    spr(IM.flash,cx,cy,S*(.6+.6*eo(u/.1)),0,c01(1-u/.15)*.85);
    const dm=S*(.35+.8*eo(u/.3)),da=c01(u/.04)*(1-c01((u-.55)/.4));spr(tint('dome2','#9b7bff'),cx,cy+S*.08,dm*1.25,dm*.97,da*.8);spr(tint('dome','#ffffff'),cx,cy+S*.1,dm*.7,dm*.54,da*.3);spr(tint('glow','#8f6bff'),cx,cy,dm*1.5,0,da*.45);
    
    spr(tint('shock1','#ffffff'),cx,cy,S*(.3+1.5*eo(u/.25)),0,c01(1-u/.3),s.rot);spr(tint('shock2','#c9b6ff'),cx,cy,S*(.2+2*eo((u-.05)/.35)),0,c01(1-(u-.05)/.35),-s.rot);
    spr(tint('ring','#d9ccff'),cx,cy,S*(.4+2.4*eo(u/.4)),0,c01(1-u/.4)*.9);spr(tint('wave','#e6dcff'),cx,q.bottom-S*.05,S*(.6+1.4*eo(u/.3)),0,c01(1-u/.35));
    
    sheet('white_burst',u/.3,cx,q.bottom-S*.12,S*1.3,1);
    sheet('purple_smoke',(u-.12)/.6,cx,cy-S*.1,S*1.25,.65);
    spr(tint('debri','#3a2470'),cx,cy,S*(.5+1.3*eo((u-.08)/.5)),0,bell(c01((u-.08)/.6),.15,.5)*.85,s.rot,'source-over');
    spr(tint('smoke','#2a1a4a'),cx,cy-S*.4*eo(u),S*(.8+.9*u),0,bell(c01((u-.25)/.7),.3,.5)*.5,0,'source-over');});}
  requestAnimationFrame(loop);}
 function check(){try{if(typeof storyAnimating==='undefined'||!storyAnimating||storyImpact?.action!=='atomic')return;const st=document.querySelector('.story-arena .atom-stage');if(st)start(st);}catch{}}
 document.addEventListener('pointerdown',e=>{if(e.target?.closest?.('.atomic-skill'))preload();},{capture:true});
 if(typeof positionStoryEffects==='function'){const prev=positionStoryEffects;positionStoryEffects=function(){const r=prev.apply(this,arguments);check();return r;};}
 new MutationObserver(()=>{check();if(!loaded&&document.querySelector('.atomic-skill'))preload();}).observe(document.getElementById('viewRoot')||document.body,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"cid-fx.js");}
/* vampire.js */
globalThis.__yuroSkip=0;
const vampireBatPath='M0 6C3 2 6 2 8 5C9 3 10 3 11 5C12 3 13 3 14 5C16 2 19 2 22 6C19 5 17 7 16 9C14 8 12 9 11 11C10 9 8 8 6 9C5 7 3 5 0 6Z';
function vampireBatsHTML(){return Array.from({length:18},(_,i)=>{const a=-170+i*(160/17)+((i*37)%11-5),r=170+(i*53)%150,x=Math.round(Math.cos(a*Math.PI/180)*r),y=Math.round(Math.sin(a*Math.PI/180)*r*.9);return `<i style="--x:${x}px;--y:${y}px;--d:${(i*47)%260}ms;--s:${(.7+((i*29)%50)/100).toFixed(2)};--f:${180+(i*31)%120}ms"><svg viewBox="0 0 22 12"><path d="${vampireBatPath}"/></svg></i>`;}).join('');}
function vampireSealHTML(){const runes='CROMWELL · RESTRICTION LEVEL ZERO · RELEASE · CROMWELL · APPROVED · ';const hex=[0,1,2,3,4,5].map(k=>{const a=(k*60-90)*Math.PI/180;return [50+38*Math.cos(a),50+38*Math.sin(a)];});const tri=i=>[0,2,4].map(k=>hex[(k+i)%6].map(v=>v.toFixed(1)).join(',')).join(' ');return `<span class="vp-seal" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><path id="vpRunes" d="M50 50 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs><circle cx="50" cy="50" r="48" class="o"/><circle cx="50" cy="50" r="40" class="o"/><text><textPath href="#vpRunes">${runes}</textPath></text><polygon points="${tri(0)}"/><polygon points="${tri(1)}"/><circle cx="50" cy="50" r="12" class="o"/></svg></span>`;}
function vampireCasterHTML(){return `${vampireSealHTML()}<span class="vp-eye" aria-hidden="true"><svg viewBox="0 0 120 50"><defs><radialGradient id="vpIris" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe08a"/><stop offset=".35" stop-color="#ff2d45"/><stop offset=".8" stop-color="#7a0010"/><stop offset="1" stop-color="#2a0005"/></radialGradient><clipPath id="vpLid"><path d="M4 25 Q60 -10 116 25 Q60 60 4 25Z"/></clipPath></defs><g clip-path="url(#vpLid)"><rect width="120" height="50" fill="#1a0003"/><circle cx="60" cy="25" r="19" fill="url(#vpIris)"/><ellipse cx="60" cy="25" rx="3.2" ry="15" fill="#000"/><circle cx="54" cy="18" r="3" fill="#fff" opacity=".8"/></g><path d="M4 25 Q60 -10 116 25 Q60 60 4 25Z" fill="none" stroke="#ff6b7a" stroke-width="2"/></svg></span><span class="vp-aura" aria-hidden="true"><i></i><b></b></span><span class="vp-bats" aria-hidden="true">${vampireBatsHTML()}</span><span class="arise-manga-bubble vampire-bubble" role="status"><small>吸血鬼</small><b>VAMPIRE</b></span>`;}
function vampireGunSVG(kind){const silver=kind==='casull',body=silver?'url(#vpSilver)':'url(#vpBlack)',ink=silver?'#2b2b31':'#cfd3da';return `<svg viewBox="0 0 160 52" class="vp-gun-svg"><defs><linearGradient id="vpSilver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6fa"/><stop offset=".45" stop-color="#b9bfca"/><stop offset=".55" stop-color="#8e95a2"/><stop offset="1" stop-color="#d9dde4"/></linearGradient><linearGradient id="vpBlack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f47"/><stop offset=".5" stop-color="#15181d"/><stop offset="1" stop-color="#2a2e35"/></linearGradient></defs><path d="M6 30 L18 26 L22 50 L8 52 Z" fill="#3b1f1a" stroke="#120806" stroke-width="1.2"/><path d="M14 8 H150 a4 4 0 0 1 4 4 V24 H14 Z" fill="${body}" stroke="#0d0e12" stroke-width="1.4"/><path d="M14 24 H96 V30 H14 Z" fill="${body}" stroke="#0d0e12" stroke-width="1.2"/><path d="M40 30 q4 10 14 10 h6 v-4 h-4 q-8 0 -10 -6 Z" fill="none" stroke="#0d0e12" stroke-width="2"/><rect x="150" y="13" width="6" height="6" rx="1" fill="#c47a3a"/><path d="M20 11 h22" stroke="${silver?'#fff':'#5b6270'}" stroke-width="1.4" opacity=".8"/><text x="60" y="20" font-family="Georgia,serif" font-style="italic" font-size="${silver?9:6.6}" fill="${ink}">${silver?'454 Casull AUTO':'Jesus Christ is in Heaven now'}</text><text x="60" y="28.5" font-family="Arial,sans-serif" font-size="3.4" fill="${ink}" opacity=".8">HELLSING ARMS WEAPON INDUSTRIALS</text></svg>`;}
function vampireStageHTML(){return `<div class="vp-stage" aria-hidden="true"><b class="vp-tint"></b><b class="vp-moon"></b><b class="vp-bars"></b><span class="vp-swarm">${Array.from({length:12},(_,i)=>{const ang=i/12*Math.PI*2,r=34+(i*17)%30;return `<i style="--ox:${Math.round(Math.cos(ang)*r)}px;--oy:${Math.round(Math.sin(ang)*r*.7)}px;--d:${(i*53)%300}ms;--f:${150+(i*29)%110}ms"><svg viewBox="0 0 22 12"><path d="${vampireBatPath}"/></svg></i>`;}).join('')}</span><span class="vp-ring r1"></span><span class="vp-ring r2"></span><span class="vp-claw"><i></i><i></i><i></i></span><div class="vp-gun casull">${vampireGunSVG('casull')}<b class="vp-flash"></b><b class="vp-smoke"></b><b class="vp-casing"></b></div><div class="vp-gun jackal">${vampireGunSVG('jackal')}<b class="vp-flash"></b><b class="vp-smoke"></b><b class="vp-casing"></b></div><i class="vp-tracer t1"></i><i class="vp-tracer t2"></i><span class="vp-splat">${Array.from({length:14},(_,i)=>{const a=(i*137.5)%360*Math.PI/180,r=34+(i*23)%46;return `<i style="--sx:${Math.round(Math.cos(a)*r)}px;--sy:${Math.round(Math.sin(a)*r)}px;--z:${(.6+(i%5)*.18).toFixed(2)}"></i>`;}).join('')}<b></b><em></em></span></div>`;}
const positionStoryEffectsBeforeVampire=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeVampire.apply(this,arguments);try{if(storyAnimating&&storyImpact?.action==='vampire'){const arena=document.querySelector('.story-arena'),stage=arena?.querySelector('.vp-stage'),caster=arena?.querySelector('.uses-vampire>button'),target=arena?.querySelector('.vampire-target>button');if(arena&&stage&&caster){const a=arena.getBoundingClientRect(),c=caster.getBoundingClientRect(),t=(target||caster).getBoundingClientRect(),cx=c.left+c.width/2-a.left,cy=c.top+c.height*.38-a.top,tx=t.left+t.width/2-a.left,ty=t.top+t.height*.45-a.top,gap=Math.min(150,c.width*1.05),W=a.width,clamp=x=>Math.max(70,Math.min(W-70,x));stage.style.setProperty('--tx',tx+'px');stage.style.setProperty('--cx',cx+'px');stage.style.setProperty('--cy',cy+'px');stage.style.setProperty('--ty',ty+'px');[['1',clamp(cx-gap),cy+c.height*.05],['2',clamp(cx+gap),cy+c.height*.18]].forEach(([n,gx,gy])=>{const ang=Math.atan2(ty-gy,tx-gx),dist=Math.hypot(tx-gx,ty-gy);stage.style.setProperty('--g'+n+'x',gx+'px');stage.style.setProperty('--g'+n+'y',gy+'px');stage.style.setProperty('--a'+n,ang+'rad');stage.style.setProperty('--d'+n,Math.max(0,dist-40)+'px');});}}}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"vampire.js");}
/* battle-transition.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 const selector='[data-story-map],[data-story-level],[data-raid-level],[data-farm-start],[data-halloween-level],[data-infinity-lobby],[data-infinity-replay],[data-infinity-start],[data-infinity-resume]';
 let busy=false,overlay=null;
 function getOverlay(){
  if(overlay)return overlay;
  overlay=document.createElement('div');overlay.className='battle-transition';overlay.setAttribute('aria-hidden','true');
  overlay.innerHTML='<i class="bt-panel top"></i><i class="bt-panel bottom"></i><i class="bt-slash"></i><b class="bt-mark"><span>YURO</span><small></small></b>';
  document.body.appendChild(overlay);return overlay;
 }
 function label(b){
  if(b.matches('[data-story-map],[data-infinity-lobby]'))return 'RETOUR';
  if(/rejouer/i.test(b.textContent))return 'NOUVEL ESSAI';
  if(/suivant/i.test(b.textContent))return 'COMBAT SUIVANT';
  return 'AU COMBAT';
 }
 function findAgain(key,text){const list=[...document.querySelectorAll('.story-battle button'+key)];return list.find(x=>x.textContent.trim()===text)||list[0]||null;}
 function reduced(){return false;}
 window.addEventListener('click',event=>{
  const b=event.target.closest?.(selector);
  if(!b||b.disabled||b.dataset.btPass==='1'||!b.closest('.story-battle'))return;
  event.preventDefault();event.stopImmediatePropagation();
  if(busy)return;busy=true;
  const leaving=b.matches('[data-story-map],[data-infinity-lobby]'),oldBattle=b.closest('.story-battle');
  const key=b.getAttributeNames().filter(n=>n.startsWith('data-')).map(n=>`[${n}="${CSS.escape(b.getAttribute(n))}"]`).join(''),text=b.textContent.trim();
  const o=getOverlay(),color=getComputedStyle(b.closest('.story-arena,.story-battle')||document.body).getPropertyValue('--story-color').trim();
  o.style.setProperty('--bt-color',color||'#b98cff');o.querySelector('small').textContent=label(b);
  const fast=reduced(),inMs=fast?120:330,hold=fast?40:140;
  o.classList.remove('is-out');o.classList.toggle('is-fast',fast);void o.offsetWidth;o.classList.add('is-in');
  setTimeout(()=>{
   const target=b.isConnected?b:findAgain(key,text);
   if(target&&!target.disabled){target.dataset.btPass='1';if(typeof resultTransitionClicks!=='undefined')resultTransitionClicks.add(target);try{target.click();}finally{delete target.dataset.btPass;}}
   
   
   
   const started=Date.now(),open=()=>{o.classList.add('is-out');setTimeout(()=>{o.classList.remove('is-in','is-out');busy=false;},fast?150:480);};
   
   
   (function wait(){if((document.querySelector('.story-battle .story-end-screen')||leaving&&oldBattle?.isConnected)&&Date.now()-started<5000)return setTimeout(wait,40);if(typeof focusBattleScreen==='function')focusBattleScreen();setTimeout(open,hold);})();
  },inMs);
 },true);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"battle-transition.js");}
if(!globalThis.__yuroSkip)try{(function keepBattleScroll(){
  function wrap(name){const original=globalThis[name];if(typeof original!=='function'||original.__keepScroll)return;const wrapped=function(){const root=document.getElementById('viewRoot');if(!root||!root.querySelector('.story-battle'))return original.apply(this,arguments);const y=window.scrollY,h=root.offsetHeight;root.style.minHeight=h+'px';try{return original.apply(this,arguments);}finally{ if(y>0&&Math.abs(window.scrollY-y)>1)window.scrollTo(0,y);requestAnimationFrame(()=>{root.style.minHeight='';if(y>0&&root.querySelector('.story-battle')&&Math.abs(window.scrollY-y)>1)window.scrollTo(0,y);});}};wrapped.__keepScroll=true;globalThis[name]=wrapped;}
  ['renderCombat','renderHalloweenCombat','renderInfinity'].forEach(wrap);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"battle-transition.js");}
if(!globalThis.__yuroSkip)try{(function keepBattleFrameScroll(){
  const root=document.getElementById('viewRoot');if(!root)return;
  const frame=()=>root.querySelector(':scope>.combat-page');
  const fighting=()=>!!root.querySelector(':scope>.combat-page>.story-battle .story-actions')&&!root.querySelector('.story-end-screen');
  let last={on:false,top:0,height:0};
   
  const remember=()=>{const f=frame(),on=!!f&&fighting();last=on?{on,top:f.scrollTop,height:f.scrollHeight}:{on:false,top:0,height:0};};
  let soon=false;const rememberSoon=()=>{if(soon)return;soon=true;requestAnimationFrame(()=>setTimeout(()=>{soon=false;remember();},0));};
  document.addEventListener('scroll',e=>{if(e.target===frame())remember();},{capture:true,passive:true});
  new MutationObserver(()=>{const f=frame();
    if(f&&last.on&&fighting()&&last.top>0){
      const gap=last.height-f.scrollHeight;
      if(gap>0&&!f.querySelector(':scope>.battle-scroll-keep')){const pad=document.createElement('div');pad.className='battle-scroll-keep';pad.setAttribute('aria-hidden','true');pad.style.cssText='height:'+gap+'px;pointer-events:none;flex:none';f.append(pad);}
      if(Math.abs(f.scrollTop-last.top)>1)f.scrollTop=last.top;
    }
     
    rememberSoon();
  }).observe(root,{childList:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"battle-transition.js");}
function focusBattleScreen(){requestAnimationFrame(()=>{const el=document.querySelector('.story-battle');if(!el||el.querySelector('.story-end-screen'))return;const pad=matchMedia('(max-width: 900px)').matches?64:12;window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+window.scrollY-pad),behavior:'instant'});});}
if(!globalThis.__yuroSkip)try{(function(){const root=document.getElementById('viewRoot');if(!root)return;let had=!!root.querySelector('.story-battle');new MutationObserver(()=>{const has=!!root.querySelector('.story-battle');document.documentElement.classList.toggle('yuro-farm-battle',has&&state.story?.battle?.mode==='farm');yuroPageFlags(root);if(has&&!had)focusBattleScreen();had=has;}).observe(root,{childList:true});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"battle-transition.js");}
function yuroPageFlags(root=document.getElementById('viewRoot')){if(!root)return;const h=document.documentElement.classList,set=(c,on)=>{if(h.contains(c)!==on)h.toggle(c,on);};set('yuro-has-arena',!!root.querySelector('.story-arena'));set('yuro-has-creator-event',!!root.querySelector('.creator-event'));set('yuro-has-friends',!!root.querySelector('.friends-refresh'));set('yuro-has-quests',!!root.querySelector('.quests-refresh'));}
if(!globalThis.__yuroSkip)try{yuroPageFlags();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"battle-transition.js");}
if(!globalThis.__yuroSkip)try{(function(){const root=document.getElementById('viewRoot');if(!root||typeof MutationObserver==='undefined')return;let lastBg='';
 const urlOf=el=>{if(!el)return '';const cs=getComputedStyle(el),src=cs.backgroundImage+' '+(cs.getPropertyValue('--ranked-arena-bg')||'');const m=[...src.matchAll(/url\((['"]?)(.*?)\1\)/g)].map(x=>x[2]).filter(u=>!/^data:image\/svg/.test(u));return m.length?m[m.length-1]:'';};
 
 const seen=new WeakSet();let idleQ=0;const grab=a=>{if(!a||seen.has(a))return '';seen.add(a);const u=urlOf(a);if(u)lastBg=u;return u;};
 const paint=()=>{const arena=root.querySelector('.story-arena');const panels=[...root.querySelectorAll('.story-end-screen:not(.farm-end) .story-end-panel')].filter(p=>!p.querySelector(':scope>.end-bg'));if(!panels.length){if(arena&&!seen.has(arena)&&!idleQ){const ric=globalThis.requestIdleCallback||(f=>setTimeout(f,300));idleQ=ric(()=>{idleQ=0;try{grab(root.querySelector('.story-arena'));}catch{}},{timeout:2000});}return;}const u=grab(arena)||lastBg;panels.forEach(p=>{const bg=u||lastBg;p.insertAdjacentHTML('afterbegin','<span class="end-bg" aria-hidden="true"></span>');p.classList.add('end-v2');if(bg)p.style.setProperty('--end-bg','url("'+bg.replace(/"/g,'%22')+'")');});};
 let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;try{paint();}catch{}});}).observe(root,{childList:true,subtree:true});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"battle-transition.js");}
/* test-sandbox-cards.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof yuroTestSandbox==='undefined'||!yuroTestSandbox)return;
 function ownAll(){let added=0;for(const c of (typeof cards!=='undefined'?cards:[])){if(!(state.qty[c.id]>0)){state.qty[c.id]=1;added++;}}return added;}
 function refresh(){if(ownAll()){try{save();}catch{}try{if(typeof updateStats==='function')updateStats();if(typeof renderView==='function'&&!document.querySelector('.story-battle'))renderView();}catch{}}}
 refresh();
 
 let n=0;const timer=setInterval(()=>{refresh();if(++n>20)clearInterval(timer);},1500);
 const pill=document.createElement('div');pill.className='test-sandbox-pill';pill.setAttribute('role','status');
 pill.innerHTML='<b>MODE TEST</b><span>Toutes les cartes · enregistré sur cet appareil seulement</span>';
 document.body.appendChild(pill);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"test-sandbox-cards.js");}
/* tutorial.js */
globalThis.__yuroSkip=0;
const tutorialBaseSave=save;
const tutorialSteps=[
 {id:'daily',label:'Tes ki du jour'},{id:'pack',label:'Ton premier booster'},{id:'collection',label:'Ta collection'},
 {id:'squad',label:'Ta Squad'},{id:'story',label:'Ton premier combat'},{id:'quests',label:'Tes quêtes'},
 {id:'pass',label:'Le passe de combat'},{id:'market',label:'Le marché'},{id:'end',label:'Prêt !'}];
const tutorialUI={ready:false,key:'',beat:null,root:null,timer:0,raf:0,flags:{},missingSince:0,confirm:false,scrolled:'',place:'',top:false};
function tutorialData(){const t=normalizePlayerTutorial(state.playerProgress?.tutorial);return t?.version===2?t:null;}
function tutorialSet(patch){state.playerProgress.tutorial={...tutorialData(),...patch};tutorialBaseSave();tutorialQueue();}
function tutorialComplete(id){const t=tutorialData();if(!t||t.completed.includes(id))return;tutorialUI.flags={};tutorialSet({completed:[...t.completed,id]});tutorialToast(id);}
function tutorialInit(){if(tutorialUI.ready)return true;if(!(typeof developerMode!=='undefined'&&developerMode)&&!(typeof cloudIdentity==='function'&&cloudIdentity()))return false;
 state.playerProgress=normalizePlayerProgress(state.playerProgress);state.playerProgress.tutorial=tutorialStart(state);tutorialUI.ready=true;tutorialBaseSave();return true;}
function tutorialTrack(id){const t=tutorialData();if(t&&t.status==='active'&&!t.replay&&tutorialStepIds.includes(id))tutorialComplete(id);}
if(!globalThis.__yuroSkip)try{save=function(){if(tutorialUI.ready)mergeTutorialObservations(state,cards);tutorialBaseSave();tutorialQueue();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tutorial.js");}
function queueTutorial(){tutorialQueue();}
function tutorialQueue(){clearTimeout(tutorialUI.timer);tutorialUI.timer=setTimeout(tutorialTick,60);}
const ytEsc=s=>typeof escapeHTML==='function'?escapeHTML(String(s)):String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ytT=s=>(globalThis.yuroT||String)(s);
function ytVisible(n){if(!n||!n.isConnected)return false;const r=ytRect(n);return r&&r.width>4&&r.height>4&&getComputedStyle(n).visibility!=='hidden';}
function ytRect(n){let r=n.getBoundingClientRect();if(r.width>1&&r.height>1)return r;let l=1e9,t=1e9,R=-1e9,b=-1e9;for(const c of n.querySelectorAll('*')){const q=c.getBoundingClientRect();if(q.width<2||q.height<2)continue;l=Math.min(l,q.left);t=Math.min(t,q.top);R=Math.max(R,q.right);b=Math.max(b,q.bottom);}return R>l?{left:l,top:t,right:R,bottom:b,width:R-l,height:b-t}:null;}
function ytFind(sel){if(!sel)return [];if(typeof sel==='function'){const n=sel();return (Array.isArray(n)?n:[n]).filter(ytVisible);}
 const list=[];for(const s of Array.isArray(sel)?sel:[sel]){const n=[...document.querySelectorAll(s)].find(ytVisible);if(n)list.push(n);}return list;}
const ytHas=sel=>ytFind(sel).length>0;
function ytOtherDialog(){return [...document.querySelectorAll('dialog[open]')].find(d=>d.id!=='packDialog'&&getComputedStyle(d).display!=='none');}
function ytBattle(){return !!(state.story?.battle&&!state.story.battle.result);}
function ytRoute(where,tile,intro){if(view===where)return null;
 
 const res=state.story?.battle?.result;if(view==='combat'&&res){const exit=()=>[...document.querySelectorAll('[data-story-map]')].filter(ytVisible).pop();if(exit())
  return {key:'battle-end-'+tile,target:exit,text:res==='won'?'Ouais ! Ton premier combat est gagné ! Touche ici pour continuer.':'Pas grave ! Moi non plus, j’abandonne jamais ! Ouvre d’autres boosters pour renforcer ta Squad, et on retente. Touche ici pour continuer.',action:'click'};}
 if(view==='home'&&ytHas(`[data-gx-go="${tile}"]`))return {key:'tile-'+tile,target:`[data-gx-go="${tile}"]`,text:intro,action:'click'};
 if(!ytHas('.topbar .brand')&&ytHas('[data-bp-back]'))return {key:'back-'+tile,target:'[data-bp-back]',text:'Touche la flèche pour revenir !',action:'click'};
 if(ytHas('.topbar .brand'))return {key:'home-'+tile,target:'.topbar .brand',text:'On retourne à l’accueil ! Touche le logo YURO en haut à gauche.',action:'click'};
 return {key:'wait-home',text:'Quand t’as fini ici, reviens à l’accueil avec le logo YURO en haut à gauche !',action:'none',soft:true};}
const tutorialBeats={
 daily(t){const r=ytRoute('boosters','boosters','Yosh ! On commence par tes premières cartes. Touche la tuile Boosters !');if(r)return r;
  if(ytHas('[data-claim-ki]'))return {key:'daily',target:'[data-claim-ki]',text:'Les ki, c’est la monnaie de YURO. Chaque jour, 1 000 ki t’attendent ici. Touche pour les récupérer !',action:'click'};
  return {key:'daily-done',target:'.ki-wallet,.wv3',text:'Ton solde de ki est toujours affiché en haut. Ton bonus revient chaque jour, oublie pas !',action:'next'};},
 pack(t){const r=ytRoute('boosters','boosters','Retourne dans Boosters, on va ouvrir ton premier booster !');if(r)return r;
  if(t.replay)return {key:'pack-replay',target:'#bv4Open',text:'Choisis un booster en haut, puis touche Ouvrir. Un booster gratuit revient toutes les 10 minutes !',action:'next'};
  if(typeof selectedBoosterId!=='undefined'&&selectedBoosterId!=='multivers'&&ytHas('[data-booster-type="multivers"]'))return {key:'pack-pick',target:'[data-booster-type="multivers"]',text:'Prends Multivers : il mélange tous les animés !',action:'click'};
  return {key:'pack-open',target:'#bv4Open',text:'5 cartes au hasard t’attendent dedans… Touche Ouvrir !',action:'click'};},
 collection(){const r=ytRoute('collection','collection','Tes nouvelles cartes t’attendent ! Touche la tuile Collection.');if(r)return r;
  if(ytHas('[data-ownership="owned"]')&&!document.querySelector('[data-ownership="owned"].active'))return {key:'collection-owned',target:'[data-ownership="owned"]',text:'Il y a plus de 3 000 cartes à collectionner ! Touche Possédées pour voir seulement les tiennes.',action:'click'};
  const mine=()=>[...document.querySelectorAll('#cardGrid .card-tile:not(.unowned)')].filter(ytVisible).slice(0,5);
  return {key:'collection',target:mine,text:'Les voilà ! Touche une carte pour voir ses stats et sa technique. Tes doublons serviront à l’améliorer.',action:'next'};},
 squad(){if(view==='combat'&&typeof storyMode!=='undefined'&&storyMode!=='squad'&&!ytBattle()){const b=['[data-combat-mode="squad"]','[data-ss="squad"]','[data-cv-squad]'].find(ytHas);if(b)return {key:'squad-open',target:b,text:'Touche ici pour composer ta Squad !',action:'click'};}
  if(!(view==='combat'&&storyMode==='squad')){const r=ytRoute('combat','squad','Ta Squad, c’est les 3 cartes qui se battent pour toi. Touche la tuile Squad !');if(r)return r;}
  return {key:'squad-fill',target:'[data-team-best]',text:'Touche Remplissage auto : tes 3 meilleures cartes se placent toutes seules. Tu pourras les changer quand tu veux !',action:'click'};},
 story(){if(ytBattle())return tutorialBattleBeat();
  if(view!=='combat'){const r=ytRoute('combat','combat','Ta Squad est prête ? Alors au combat ! Touche la tuile Combat.');if(r)return r;}
  if(storyMode==='squad'&&ytHas('[data-cv-home]'))return {key:'story-back',target:'[data-cv-home]',text:'Ta Squad est prête ! Reviens aux modes de combat.',action:'click'};
  if(storyMode!=='story'&&ytHas('[data-ca-mode="story"]'))return {key:'story-mode',target:'[data-ca-mode="story"]',text:'Le mode Story, c’est l’aventure : des mondes en 3 actes, de plus en plus durs. Chaque premier acte gagné rapporte des ki !',action:'click'};
  if(ytHas('[data-ss="go"]'))return {key:'story-go',target:'[data-ss="go"]',text:'Touche Combattre ! Montre-leur de quoi t’es capable !',action:'click'};
  if(ytHas('.sm-node.is-on'))return {key:'story-act',target:'.sm-node.is-on',text:'Touche l’acte 01-1 pour voir ton adversaire !',action:'click'};
  return {key:'story-wait',text:'Choisis l’acte disponible, puis lance le combat !',action:'none',soft:true};},
 quests(){const r=ytRoute('quests','quests','Les quêtes te donnent des ki et des boosters juste en jouant. Touche la tuile Quêtes !');if(r)return r;
  if(!document.querySelector('.qh-tab.is-on[data-qh="guide"]')&&ytHas('[data-qh="guide"]'))return {key:'quests-guide',target:'[data-qh="guide"]',text:'Touche le Guide du débutant, c’est ta liste de départ !',action:'click'};
  return {key:'quests-info',target:'.qv-group.qh-on',text:'12 quêtes à faire à ton rythme : des ki, des boosters et une carte LR tout au bout ! Reviens réclamer tes récompenses ici.',action:'next'};},
 pass(){const r=ytRoute('battlepass','battlepass','Le passe de combat : tu montes de niveau en jouant, et chaque niveau a sa récompense. Touche-le !');if(r)return r;
  if(ytHas('[data-bp-claim]'))return {key:'pass-claim',target:'[data-bp-claim]',text:'Le niveau 1 est déjà prêt ! Touche Récupérer.',action:'click',done:true};
  return {key:'pass-info',target:'.bp-cell',text:'Joue pour gagner de l’XP de passe : chaque niveau débloque une récompense à récupérer ici !',action:'next'};},
 market(){const r=ytRoute('market','market','Le marché ! Achète, vends et échange des cartes avec les autres joueurs. Touche la tuile Marché.');if(r)return r;
  return {key:'market',target:['[data-market-tab="buy"]','[data-market-tab="sell"]','[data-market-tab="trades"]'],text:'Achète les cartes des autres avec tes ki, vends tes doublons, ou propose des échanges !',action:'next'};},
 end(){return {key:'end',final:true,title:'Tu es prêt !',text:'Tu connais l’essentiel ! Ouvre des boosters, renforce ta Squad et grimpe en combat. Je compte sur toi ! Tu peux me rappeler quand tu veux depuis le Menu, avec Revoir le tuto.',action:'finish'};}};
function tutorialBattleBeat(){const f=tutorialUI.flags;
 if(!f.attack&&ytHas('[data-story-action="attack"]'))return {key:'battle-attack',target:'[data-story-action="attack"]',text:'Chaque carte joue à son tour. Touche Attaquer pour frapper l’ennemi ciblé !',action:'click',flag:'attack'};
 if(f.attack&&!f.skill&&ytHas('[data-story-action="skill"]'))return {key:'battle-skill',target:'[data-story-action="skill"]',text:'Chaque carte a aussi une technique, encore plus puissante. Utilise-la au bon moment et gagne ce combat !',action:'next',flag:'skill'};
 return null;}
function tutorialPackBeat(){const d=document.getElementById('packDialog');if(!d?.open)return null;
 if(ytHas('#packDialog .psh-pack'))return {key:'pack-tear',target:'#packDialog .psh-pack',text:'Touche le sachet (ou glisse sur la bande du haut) pour l’ouvrir !',action:'click',light:true,pin:'pack'};
 const card=[...d.querySelectorAll('.reveal-card')].find(n=>ytVisible(n)&&!n.classList.contains('po5-under'));
 if(card&&d.classList.contains('review-active'))return {key:'pack-reveal',target:()=>card,text:'Touche la carte pour découvrir la suivante !',action:'click',light:true,pin:'pack'};
 const close=['#keepCards','#packDialog [data-close="packDialog"]'].find(ytHas);
 return close?{key:'pack-close',target:close,text:'Bravo, 5 cartes ! Elles sont déjà dans ta collection. Touche Voir ma collection !',action:'click',light:true}:null;}
function tutorialCurrent(t){return tutorialSteps.find(s=>!t.completed.includes(s.id));}
function tutorialTick(){clearTimeout(tutorialUI.timer);if(!tutorialInit()){tutorialUI.timer=setTimeout(tutorialTick,1000);return;}ytMenuButton();const t=tutorialData();
 if(!t||t.status==='done'){tutorialRender(null);return;}
 tutorialUI.timer=setTimeout(tutorialTick,250);
 if(!t.welcome){tutorialRender(ytOtherDialog()||ytBattle()?null:{key:'welcome',welcome:true});return;}
 const step=tutorialCurrent(t);if(!step){tutorialSet({status:'done'});return;}
 let beat=null;const packOpen=document.getElementById('packDialog')?.open;
 if(packOpen){beat=['daily','pack','collection'].includes(step.id)?tutorialPackBeat():null;
  
  if(!beat&&tutorialUI.beat?.key?.startsWith('pack-')&&['daily','pack','collection'].includes(step.id))beat=tutorialUI.beat;
  if(beat){beat.step=tutorialSteps[1];tutorialRender(beat);return;}}
 else if(ytOtherDialog())beat=null;
 else if(ytBattle())beat=step.id==='story'?tutorialBattleBeat():null;
 else beat=tutorialBeats[step.id](t);
 
 if(beat?.flag&&tutorialUI.flags[beat.flag])beat=step.id==='story'?tutorialBattleBeat():null;
 if(beat)beat.step=step;tutorialRender(beat);}
const YT_ARROW='<svg viewBox="0 0 48 64" aria-hidden="true"><path d="M24 62 4 36h12V2h16v34h12Z"/></svg>';
const YT_POSES={main:'assets/tuto/asta.webp',combat:'assets/tuto/asta-combat.webp'};
let YT_ASTA;
if(!globalThis.__yuroSkip)try{YT_ASTA=YT_POSES.main;
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tutorial.js");}
function ytPose(beat){if(beat.welcome)return 'main';if(beat.final)return 'combat';return ['pack','squad','story','pass'].includes(beat.step?.id)?'combat':'main';}
function ytRoot(){let r=tutorialUI.root;if(r&&r.isConnected)return r;r=document.getElementById('yuroTutorialRoot');if(!r){r=document.createElement('div');r.id='yuroTutorialRoot';}
 r.className='yt-root';if(typeof r.showPopover==='function')r.setAttribute('popover','manual');document.body.append(r);
 r.innerHTML='<svg class="yt-dim" aria-hidden="true"><defs><mask id="ytMask"><rect width="100%" height="100%" fill="#fff"/><path class="yt-hole" fill="#000"/></mask></defs><rect class="yt-shade" width="100%" height="100%" mask="url(#ytMask)"/><path class="yt-ring"/><path class="yt-ring yt-ring2"/></svg><div class="yt-arrow">'+YT_ARROW+'</div>'
  +'<div class="yt-guide"><div class="yt-char" aria-hidden="true"><img class="yt-asta" data-pose="main" src="'+YT_ASTA+'" alt="" decoding="async" draggable="false"></div><section class="yt-bubble" role="dialog" aria-live="polite"></section></div>';
 tutorialUI.root=r;
 
 for(const src of Object.values(YT_POSES)){const i=new Image();i.src=src;}
 return r;}
function ytTop(r,on){if(!r||typeof r.showPopover!=='function'||!r.hasAttribute('popover'))return;const n=document.querySelectorAll('dialog[open]').length;
 try{if(!on){if(r.matches(':popover-open'))r.hidePopover();return;}if(!r.matches(':popover-open')){r.showPopover();tutorialUI.topFor=n;}else if(tutorialUI.topFor!==n){r.hidePopover();r.showPopover();tutorialUI.topFor=n;}}catch{}}
function tutorialRender(beat){tutorialUI.beat=beat;
 if(!beat){if(tutorialUI.root){ytCls(tutorialUI.root,'is-on',false);if(!tutorialUI.root.hidden)tutorialUI.root.hidden=true;}cancelAnimationFrame(tutorialUI.raf);tutorialUI.raf=0;tutorialUI.key='';ytTop(tutorialUI.root,false);return;}
 const r=ytRoot();if(r.hidden)r.hidden=false;ytTop(r,true);
 if(beat.key!==tutorialUI.key){tutorialUI.key=beat.key;tutorialUI.missingSince=0;tutorialUI.scrolled='';tutorialUI.measured='';tutorialUI.frameSig='';r.classList.remove('is-on');void r.offsetWidth;r.classList.add('is-on');ytFill(r,beat);}
 ytCls(r,'is-light',beat.light);ytCls(r,'is-center',!beat.target);ytCls(r,'is-soft',beat.soft);
 if(!tutorialUI.raf)tutorialUI.raf=requestAnimationFrame(tutorialFrame);}
function ytFill(r,beat){const img=r.querySelector('.yt-asta'),pose=ytPose(beat);if(img&&img.dataset.pose!==pose){img.dataset.pose=pose;img.src=YT_POSES[pose];}
 const t=tutorialData(),b=r.querySelector('.yt-bubble'),total=tutorialSteps.length-1,name='<span class="yt-name">Asta</span>';
 if(beat.welcome){b.innerHTML=`${name}<span class="yt-kicker"><i></i>Bienvenue dans YURO</span><h2>Yo ! Moi, c’est <em>Asta</em></h2><p>Ici, tu ouvres des boosters de cartes anime, tu formes ta Squad et tu affrontes l’ordi ou de vrais joueurs. Suis-moi, je te montre tout : touche juste là où la flèche pointe !</p><ol class="yt-path">${tutorialSteps.slice(0,-1).map((s,i)=>`<li style="--i:${i}"><b>${i+1}</b><span>${ytEsc(s.label)}</span></li>`).join('')}</ol><div class="yt-actions"><button type="button" class="yt-go" data-yt-start>C’est parti</button><button type="button" class="yt-skip" data-yt-skip-now>Passer le tuto</button></div>`;b.className='yt-bubble is-welcome';return;}
 const n=tutorialSteps.indexOf(beat.step)+1,done=t.completed.filter(id=>id!=='end').length;
 const btn=beat.action==='next'?'<button type="button" class="yt-go" data-yt-next>Compris</button>':beat.action==='finish'?'<button type="button" class="yt-go" data-yt-finish>Terminer le tuto</button>':'';
 const hint=beat.action==='click'?'<small class="yt-hint"><i></i>Touche l’élément en surbrillance</small>':'';
 const foot=beat.final?'':`<div class="yt-foot"><div class="yt-prog" aria-label="Progression du tuto"><span style="--p:${done/total}"></span></div>${tutorialUI.confirm?'<span class="yt-ask">Quitter le tuto ?</span><button type="button" data-yt-skip-yes>Oui</button><button type="button" data-yt-skip-no>Non</button>':'<button type="button" class="yt-skip" data-yt-skip>Passer le tuto</button>'}</div>`;
 b.className='yt-bubble'+(beat.final?' is-final':'');
 b.innerHTML=`${name}<span class="yt-kicker"><i></i>${beat.final?'Tuto terminé':`<b>Étape ${Math.min(n,total)} / ${total}</b><span>${ytEsc(beat.step.label)}</span>`}</span>${beat.title?`<h2>${ytEsc(beat.title)}</h2>`:''}<p>${ytEsc(beat.text)}</p>${hint}${btn?`<div class="yt-actions">${btn}</div>`:''}<button type="button" class="yt-stuck" data-yt-stuck hidden>Je ne trouve pas, étape suivante</button>${foot}`;}
const ytCut=(l,t,r,b,c)=>`M${l+c} ${t}H${r}V${b-c}L${r-c} ${b}H${l}V${t+c}Z`;
const ytOver=(a,b)=>Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t));
function ytAttr(n,k,v){if(n&&n.getAttribute(k)!==String(v))n.setAttribute(k,v);}
function ytCls(n,c,on){if(n&&n.classList.contains(c)!==!!on)n.classList.toggle(c,!!on);}
function ytCss(n,k,v){if(n&&n.style.getPropertyValue(k)!==v)n.style.setProperty(k,v);}
function ytPlace(r,beat,box,W,H){const g=r.querySelector('.yt-guide'),stuck=r.querySelector('[data-yt-stuck]');
 const cands=beat.welcome||beat.final?[['mid','']]:box?[['bl',''],['br',''],['bl','bust'],['br','bust'],['tl','bust'],['tr','bust']]:[['bl','']];
 const msig=[beat.pin||beat.key,W,H,stuck?.hidden,tutorialUI.confirm].join('|');
 if(tutorialUI.measured!==msig){tutorialUI.measured=msig;tutorialUI.sizes={};const keep=g.className;
  for(const [pos,size] of cands){g.className='yt-guide is-'+pos+(size?' is-'+size:'');const gr=g.getBoundingClientRect(),br=g.querySelector('.yt-bubble').getBoundingClientRect();
   tutorialUI.sizes[pos+size]={w:gr.width,h:gr.height,bx:br.left-gr.left,by:br.top-gr.top,bw:br.width,bh:br.height};}
  g.className=keep;tutorialUI.current='';}
 const zone=box&&{l:box.l-60,t:box.t-60,r:box.r+60,b:box.b+60},m=8;
 const at=(pos,size)=>{const z=tutorialUI.sizes[pos+size];if(!z)return null;let x=pos==='bl'||pos==='tl'?m:pos==='mid'?(W-z.w)/2:W-z.w-m,y=pos==='tl'||pos==='tr'?m:pos==='mid'?Math.max(m,(H-z.h)/2):H-z.h;x=Math.max(0,x);
  const over=zone?ytOver({l:x,t:y,r:x+z.w,b:y+z.h},zone)+ytOver({l:x+z.bx,t:y+z.by,r:x+z.bx+z.bw,b:y+z.by+z.bh},zone)*2:0;return {pos,size,x,y,over};};
 let best=null;const cur=tutorialUI.current&&cands.find(c=>c[0]+c[1]===tutorialUI.current),now=performance.now();
 
 if(beat.pin==='pack'&&tutorialUI.sizes.blbust){best=at('bl','bust');tutorialUI.pinned=true;}
 else if(cur){const c=at(cur[0],cur[1]);
  
  if(c&&(c.over===0||!tutorialUI.overSince||now-tutorialUI.overSince<500)){if(c.over===0)tutorialUI.overSince=0;else{tutorialUI.overSince||=now;tutorialUI.frameSig='';}best=c;}}
 if(!best){tutorialUI.overSince=0;for(const [pos,size] of cands){const c=at(pos,size);if(c&&(!best||c.over<best.over))best=c;if(c&&c.over===0)break;}}
 if(!best)return;tutorialUI.current=best.pos+best.size;
 const cls='yt-guide is-'+best.pos+(best.size?' is-'+best.size:'');if(g.className!==cls)g.className=cls;
 ytCss(g,'transform',`translate(${Math.round(best.x)}px, ${Math.round(best.y)}px)`);
 const z=tutorialUI.sizes[tutorialUI.current];return {l:best.x+z.bx,t:best.y+z.by,r:best.x+z.bx+z.bw,b:best.y+z.by+z.bh};}
function tutorialFrame(){tutorialUI.raf=0;const beat=tutorialUI.beat,r=tutorialUI.root;if(!beat||!r)return;
 const W=innerWidth,H=innerHeight,svg=r.querySelector('.yt-dim'),hole=r.querySelector('.yt-hole'),rings=r.querySelectorAll('.yt-ring'),arrow=r.querySelector('.yt-arrow');
 const nodes=beat.target?ytFind(beat.target):[];let box=null;
 if(nodes.length){let l=1e9,t=1e9,R=-1e9,b=-1e9;for(const n of nodes){const q=ytRect(n);if(!q)continue;l=Math.min(l,q.left);t=Math.min(t,q.top);R=Math.max(R,q.right);b=Math.max(b,q.bottom);}
  if(R>l){
   if((t<0||b>H)&&tutorialUI.scrolled!==beat.key){tutorialUI.scrolled=beat.key;nodes[0].scrollIntoView({block:'center',behavior:'instant'});tutorialUI.raf=requestAnimationFrame(tutorialFrame);return;}
   const pad=Math.max(6,Math.min(12,Math.min(R-l,b-t)*.08));box={l:Math.round(Math.max(2,l-pad)),t:Math.round(Math.max(2,t-pad)),r:Math.round(Math.min(W-2,R+pad)),b:Math.round(Math.min(H-2,b+pad))};}}
 const stuck=r.querySelector('[data-yt-stuck]');
 if(beat.target&&!box){tutorialUI.missingSince||=performance.now();const hide=performance.now()-tutorialUI.missingSince<3500;if(stuck&&stuck.hidden!==hide)stuck.hidden=hide;}else{tutorialUI.missingSince=0;if(stuck&&!stuck.hidden)stuck.hidden=true;}
 
 const sig=[beat.key,W,H,box?[box.l,box.t,box.r,box.b].join(','):'',stuck?.hidden,tutorialUI.confirm].join('|');
 if(sig!==tutorialUI.frameSig){tutorialUI.frameSig=sig;
  ytAttr(svg,'viewBox',`0 0 ${W} ${H}`);ytAttr(svg,'width',W);ytAttr(svg,'height',H);
  const d=box?ytCut(box.l,box.t,box.r,box.b,Math.min(14,(box.r-box.l)/5,(box.b-box.t)/5)):'';ytAttr(hole,'d',d);rings.forEach(p=>ytAttr(p,'d',d));ytCls(r,'has-target',!!box);
  const q=ytPlace(r,beat,box,W,H);
  
  if(box&&q){const cx=(box.l+box.r)/2,cy=(box.t+box.b)/2,dx=(q.l+q.r)/2-cx,dy=(q.t+q.b)/2-cy,room={bottom:H-box.b,top:box.t,right:W-box.r,left:box.l};
   let side=Math.abs(dy)>=Math.abs(dx)*.6?(dy>0?'bottom':'top'):(dx>0?'right':'left');
   if(room[side]<60)side=['top','bottom','left','right'].filter(s=>room[s]>=60).sort((a,b)=>room[b]-room[a])[0]||side;
   let ax,ay,rot;if(side==='bottom'||side==='top'){ax=Math.max(box.l+14,Math.min(box.r-14,cx));ay=side==='bottom'?box.b+4:box.t-4;rot=side==='bottom'?180:0;}
   else{ay=Math.max(box.t+14,Math.min(box.b-14,cy));ax=side==='right'?box.r+4:box.l-4;rot=side==='right'?90:-90;}
   ytCss(arrow,'left',Math.round(ax)+'px');ytCss(arrow,'top',Math.round(ay)+'px');ytCss(arrow,'--rot',rot+'deg');if(arrow.hidden)arrow.hidden=false;}
  else if(!arrow.hidden)arrow.hidden=true;}
 tutorialUI.raf=requestAnimationFrame(tutorialFrame);}
function tutorialToast(id){const s=tutorialSteps.find(x=>x.id===id);if(!s||id==='end')return;const r=ytRoot();let t=r.querySelector('.yt-toast');if(!t){t=document.createElement('div');t.className='yt-toast';r.append(t);}
 t.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>Étape réussie</span><b>'+ytEsc(ytT(s.label))+'</b>';t.classList.remove('is-on');void t.offsetWidth;t.classList.add('is-on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('is-on'),2200);}
function tutorialResume(){if(!tutorialInit())return;tutorialUI.flags={};tutorialUI.base=ytSnap();tutorialUI.confirm=false;state.playerProgress.tutorial={version:2,status:'active',welcome:false,replay:true,completed:[],skipped:false};tutorialBaseSave();
 if(document.documentElement.classList.contains('gx-nav-open'))document.querySelector('.gx-menu-btn')?.click();if(typeof setHeaderExtras==='function')setHeaderExtras(false);
 if(view!=='home'&&typeof switchView==='function')switchView('home');tutorialQueue();}
function ytMenuButton(){const nav=document.querySelector('.sidebar .primary-nav')||document.querySelector('.sidebar nav');if(!nav||nav.querySelector('.yt-nav'))return;
 const b=document.createElement('button');b.type='button';b.className='nav-item yt-nav tn-fold';b.dataset.tutorialResume='';b.dataset.mnavItem='tuto';
 b.innerHTML='<span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 1c0 1.8-2.5 2.2-2.5 3.8M12 17.2v.1"/></svg></span><span class="nav-copy"><b>Revoir le tuto</b><em>Les bases de YURO</em></span><span class="nav-chevron" aria-hidden="true">›</span>';
 const after=nav.querySelector('.gx-mail-nav,.cagnotte-nav');if(after)after.after(b);else nav.append(b);}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const t=tutorialData(),beat=tutorialUI.beat;
 const b=e.target.closest?.('button');
 if(b?.hasAttribute('data-tutorial-resume')){tutorialResume();return;}
 if(!t||t.status!=='active')return;
 if(b?.closest('#yuroTutorialRoot')){
  if(b.hasAttribute('data-yt-start')){tutorialSet({welcome:true});if(view!=='home'&&typeof switchView==='function')switchView('home');}
  else if(b.hasAttribute('data-yt-skip-now')||b.hasAttribute('data-yt-skip-yes')){tutorialUI.confirm=false;tutorialSet({status:'done',welcome:true,skipped:true});if(typeof notify==='function')notify('Tuto passé. Tu peux le revoir à tout moment depuis le Menu.');}
  else if(b.hasAttribute('data-yt-skip')){tutorialUI.confirm=true;tutorialUI.key='';tutorialTick();}
  else if(b.hasAttribute('data-yt-skip-no')){tutorialUI.confirm=false;tutorialUI.key='';tutorialTick();}
  else if(b.hasAttribute('data-yt-next')){if(beat?.flag){tutorialUI.flags[beat.flag]=true;tutorialUI.key='';tutorialTick();}else if(beat?.step)tutorialComplete(beat.step.id);}
  else if(b.hasAttribute('data-yt-stuck')){if(beat?.step)tutorialComplete(beat.step.id);}
  else if(b.hasAttribute('data-yt-finish')){tutorialComplete('end');tutorialSet({status:'done'});if(view!=='home'&&typeof switchView==='function')switchView('home');}
  return;}
 
 if(beat?.target&&beat.action==='click'&&ytFind(beat.target).some(n=>n.contains(e.target))){
  if(beat.flag)tutorialUI.flags[beat.flag]=true;
  if(beat.done&&beat.step)setTimeout(()=>tutorialComplete(beat.step.id),400);
  if(beat.key==='squad-fill')setTimeout(()=>{mergeTutorialObservations(state,cards);const s=tutorialData();if(s?.replay&&!s.completed.includes('squad'))tutorialComplete('squad');tutorialQueue();},300);
  if(beat.key==='daily'&&t.replay)setTimeout(()=>tutorialComplete('daily'),300);
  tutorialQueue();setTimeout(tutorialQueue,350);}},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tutorial.js");}
function ytSnap(){const s=state.story||{};return {daily:state.lastDaily||'',opened:state.playerProgress?.opened||0,wins:s.wins||0,team:(s.team||[]).join(','),battle:s.battle?.mode==='story'&&s.battle.result?s.battle.result+':'+(s.attempts||0):''};}
let ytReplayWatch;
if(!globalThis.__yuroSkip)try{ytReplayWatch=setInterval(()=>{const t=tutorialData();if(!t||t.status!=='active'||!t.replay)return;tutorialUI.base||=ytSnap();const b=tutorialUI.base,n=ytSnap(),done=id=>t.completed.includes(id);
 if(!done('daily')&&n.daily!==b.daily)return tutorialComplete('daily');
 if(!done('pack')&&n.opened>b.opened&&!document.getElementById('packDialog')?.open)return tutorialComplete('pack');
 if(!done('squad')&&n.team!==b.team){const owned=cards.filter(c=>(state.qty?.[c.id]||0)>0).length;if((state.story?.team||[]).filter(Boolean).length>=Math.min(3,owned))return tutorialComplete('squad');}
 if(!done('story')&&(n.wins>b.wins||(n.battle&&n.battle!==b.battle)))return tutorialComplete('story');},500);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tutorial.js");}
if(!globalThis.__yuroSkip)try{addEventListener('resize',()=>{if(tutorialUI.beat&&!tutorialUI.raf)tutorialUI.raf=requestAnimationFrame(tutorialFrame);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tutorial.js");}
if(!globalThis.__yuroSkip)try{setInterval(ytMenuButton,4000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tutorial.js");}
if(!globalThis.__yuroSkip)try{tutorialQueue();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tutorial.js");}
if(!globalThis.__yuroSkip)try{if(/[?&]tuto(=|&|$)/.test(location.search)){const go=()=>{if(!tutorialInit()){setTimeout(go,800);return;}tutorialResume();
 try{const u=new URL(location.href);u.searchParams.delete('tuto');history.replaceState(history.state,'',u.pathname+u.search+u.hash);}catch{}};setTimeout(go,1200);}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tutorial.js");}
/* duels.js */
globalThis.__yuroSkip=0;
const duelUI={list:[],id:null,busy:false,loading:false,error:'',active:0,target:0,signature:'',readVersion:0,seen:{},animating:false,animationSide:null,animationTimer:null,nextPollAt:0,pollFailures:0, mode:'friends',queue:null,queueBeat:0};
async function duelApi(body,query=''){const r=await fetch('/api/duels'+query,{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(10000)}),d=await r.json();if(!r.ok||d.error)throw Error(d.error||'Duels indisponibles.');return d;}
function duelSelected(){return duelUI.list.find(d=>d.id===duelUI.id);}
function duelSquad(){return storyAvailableTeam().map(c=>marketCardKey(c));}
function duelLive(d){const age=Date.now()-Date.parse(d.status==='pending'?d.createdAt:d.updatedAt);return (d.status==='pending'&&age<5*60000)||(d.status==='active'&&age<10*60000);}
async function loadDuels(){if(duelUI.loading||duelUI.busy||duelUI.animating||document.hidden)return;duelUI.loading=true;const version=++duelUI.readVersion;

const cur=duelSelected(),lite=cur&&cur.status==='active'&&!duelUI.queue&&Number.isSafeInteger(cur.revision)&&Date.now()-(duelUI.fullAt||0)<30000;try{const d=await duelApi(undefined,lite?'?id='+encodeURIComponent(cur.id)+'&rev='+cur.revision:'');if(version!==duelUI.readVersion||duelUI.busy)return;if(!d.unchanged){duelUI.fullAt=Date.now();duelUI.list=Array.isArray(d.duels)?d.duels:[];duelUnrankedSync(d.queue);}duelUI.error='';duelUI.pollFailures=0;duelUI.nextPollAt=Date.now()+($('duelDialog')?.open?(duelUI.queue?3000:2000):duelUI.list.some(duelLive)?15000:(typeof view!=='undefined'&&['combat','friends'].includes(view))?120000:300000) ; if(d.unchanged)return 'unchanged';renderDuelBadge();if($('duelDialog')?.open)renderDuel();}catch(e){duelUI.pollFailures=Math.min(5,duelUI.pollFailures+1);duelUI.nextPollAt=Date.now()+Math.min(60000,5000*2**(duelUI.pollFailures-1));if($('duelDialog')?.open){duelUI.error=e.message;renderDuel();}}finally{duelUI.loading=false;}}
function renderDuelBadge(){const n=duelUI.list.filter(d=>d.status==='active'||d.status==='pending'&&d.side===1&&Date.now()-Date.parse(d.createdAt)<300000).length;const b=$('duelInbox');if(b)b.textContent='⚔ Duels'+(n?' · '+n:'');}
async function duelSend(action,extra={}){if(duelUI.busy||duelUI.animating)return;const d=duelSelected();duelUI.readVersion++;duelUI.busy=true;duelUI.error='';renderDuel();try{ if(action==='skill'&&[0,1,2].includes(window.tojiPvpPick))extra={...extra,weapon:window.tojiPvpPick};window.tojiPvpPick=undefined;const r=await duelApi({id:d?.id,revision:d?.revision,action,...extra});if('queue' in r)duelUI.queue=r.queue;if(r.duel){duelUI.id=r.duel.id;duelUI.list=[r.duel,...duelUI.list.filter(x=>x.id!==r.duel.id)];if(r.duel.unranked)duelUI.queue=null;}if(!r.duel?.battle?.teams?.[r.duel.side]?.[duelUI.active]||!duelReadyClient(r.duel.battle.teams[r.duel.side][duelUI.active]))duelUI.active=0;}catch(e){duelUI.error=e.message;}finally{duelUI.busy=false;renderDuel();loadDuels();}}
function openDuels(id=null,mode='friends'){duelUI.mode=mode;if(typeof rankedUI!=='undefined'&&(rankedUI.data?.queue||rankedUI.data?.match?.status==='active')){notify('Termine ton combat Ranked ou annule ta recherche avant d’ouvrir un duel.');return;}if(state.story?.battle&&!state.story.battle.result||typeof infinityUI!=='undefined'&&infinityUI.data?.me?.battle&&!infinityUI.data.me.battle.result){notify('Termine ton combat en cours avant d’ouvrir un duel.');return;}duelUI.id=id;duelUI.signature='';let dialog=$('duelDialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='duelDialog';dialog.className='duel-dialog';dialog.addEventListener('close',duelFinishVisual);document.body.append(dialog);}renderDuel();if(!dialog.open)dialog.showModal();loadDuels();}
function duelCard(u,index,side,d){const own=side===d.side,picked=own?duelUI.active===index:duelUI.target===index;return '<button class="duel-card '+(picked?'selected ':'')+(u.hp<=0?'is-ko':'')+'" data-duel-'+(own?'unit':'target')+'="'+index+'" '+(u.hp<=0||d.status!=='active'?'disabled':'')+' style="--r:'+rarityCodeColors[rarityLabel(u.rarity)]+'"><img src="'+escapeHTML(u.image)+'" alt="" draggable="false"><b>'+escapeHTML(u.name)+'</b><small>'+rarityLabel(u.rarity)+' · ⚔ '+u.attack+'</small><meter min="0" max="'+u.maxHp+'" value="'+u.hp+'"></meter><span>'+u.hp+' / '+u.maxHp+' PV'+(u.guard?' · Défense':'')+'</span></button>';}
function renderDuel(){const root=$('duelDialog');if(!root)return;const d=duelSelected(),ur=d?!!d.unranked:duelUI.mode==='unranked';root.classList.toggle('is-unranked',ur);let html='<header><div><span class="eyebrow">'+(ur?'CONTRE UN JOUEUR · SANS ELO':'JOUEZ ENSEMBLE')+'</span><h2>'+(ur?'Non classé':'Duel entre amis')+'</h2></div><button class="btn ghost" data-duel-close aria-label="Fermer les duels">×</button></header><p class="duel-note">'+(ur?'Alternance stricte : une action chacun, même après un K.O. · techniques spéciales activées':'Combat au tour par tour · chaque carte joue une fois · techniques spéciales activées')+'</p><p class="duel-error" role="status">'+escapeHTML(duelUI.error)+'</p>';
 if(!d&&ur)html+=duelUnrankedHTML();
 else if(!d){html+='<div class="duel-list">'+(duelUI.list.length?duelUI.list.map(x=>'<button class="btn ghost" data-duel-open="'+x.id+'">'+escapeHTML(x.names[1-x.side])+' <small>'+({pending:'Invitation',active:'En cours',finished:'Terminé',declined:'Refusé',cancelled:'Annulé'}[x.status]||x.status)+'</small></button>').join(''):'<p>Choisis « Défier » à côté d’un ami pour lui proposer un duel.</p>')+'</div>';}
 else if(d.status==='pending'){const expired=Date.now()-Date.parse(d.createdAt)>300000;html+='<div class="duel-wait"><span>⚔</span><h3>'+escapeHTML(d.names[1-d.side])+'</h3><p>'+(expired?'Cette invitation a expiré.':d.side===0?'Invitation envoyée. En attente de ton ami…':'Te propose un duel. Ta Squad actuelle sera utilisée.')+'</p>'+(d.side===1&&!expired?'<button class="btn primary" data-duel-action="accept">Accepter avec ma Squad</button><button class="btn ghost" data-duel-action="decline">Refuser</button>':d.side===0?'<button class="btn ghost" data-duel-action="cancel">Annuler l’invitation</button>':'')+'</div>';}
 else if(['active','finished'].includes(d.status)){html+=duelBattleHTML(d); }else html+='<p>Invitation '+(d.status==='declined'?'refusée.':'annulée.')+'</p>';
 if(d&&!d.unranked)html+='<button class="btn ghost small" data-duel-back>Tous mes duels</button>';else if(d&&d.status!=='active')html+='<button class="btn ghost small" data-unranked-again>Nouveau combat non classé</button>';if(html!==duelUI.signature){duelUI.signature=html;root.innerHTML=html;duelBindBattle(root,d);}root.querySelectorAll('[data-duel-action]').forEach(b=>{if(duelUI.busy)b.disabled=true;});}
let duelExtras;
if(!globalThis.__yuroSkip)try{duelExtras=$('headerExtrasPanel');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duels.js");}
if(!globalThis.__yuroSkip)try{if(duelExtras){const b=document.createElement('button');b.id='duelInbox';b.dataset.duelInbox='';b.dataset.extrasIcon='⚔';b.dataset.extrasDescription='Défis et combats entre amis';b.textContent='⚔ Duels';duelExtras.append(b);}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duels.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.friendDuel){openDuels();duelSend('invite',{peer:b.dataset.friendDuel,team:duelSquad()});}else if(b.hasAttribute('data-duel-inbox'))openDuels();else if(b.dataset.duelOpen)openDuels(b.dataset.duelOpen);else if(b.hasAttribute('data-duel-close')){$('duelDialog').close();duelFinishVisual();}else if(b.hasAttribute('data-duel-back')){duelUI.id=null;duelFinishVisual();renderDuel();}else if(b.hasAttribute('data-duel-unit')){duelUI.active=Number(b.dataset.duelUnit);renderDuel();}else if(b.hasAttribute('data-duel-target')){duelUI.target=Number(b.dataset.duelTarget);renderDuel();}else if(b.hasAttribute('data-duel-surrender')){if(confirm('Abandonner ce duel ?'))duelSend('abandon');}else if(b.dataset.duelAction){duelSend(b.dataset.duelAction,{team:b.dataset.duelAction==='accept'?duelSquad():undefined,active:duelUI.active,target:duelUI.target});}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duels.js");}
if(!globalThis.__yuroSkip)try{setInterval(()=>{if((typeof cloudIdentity==='function'&&cloudIdentity())||typeof developerMode!=='undefined'&&developerMode){if(Date.now()>=duelUI.nextPollAt&&!((typeof yuroPlayerIdle==='function'&&yuroPlayerIdle())&&!$('duelDialog')?.open&&!duelUI.list.some(duelLive)))loadDuels();}const d=duelSelected(),clock=document.querySelector('[data-duel-clock]');if(clock&&d?.status==='active'){const left=Math.max(0,120-Math.floor((Date.now()-Date.parse(d.updatedAt))/1000));clock.textContent='Délai du tour : '+left+' s';if(!left&&d.battle.turn!==d.side&&!duelUI.animating)renderDuel();}},2000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duels.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest?.('[data-view="combat"],[data-view="friends"],[data-go="combat"],[data-go="friends"]');if(b&&typeof duelUI!=='undefined')duelUI.nextPollAt=Math.min(duelUI.nextPollAt,Date.now()+1500);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duels.js");}
function duelUnrankedSync(queue){duelUI.queue=queue||null;
  
 if(!duelUI.queue&&duelUI.mode==='unranked'&&!duelUI.id&&$('duelDialog')?.open){const m=duelUI.list.find(x=>x.unranked&&x.status==='active');if(m){duelUI.id=m.id;duelUI.urError='';duelUI.signature='';}}}
function duelUnrankedHTML(){const live=duelUI.list.find(x=>x.unranked&&x.status==='active');
 if(live)return '<div class="duel-wait"><span>⚔</span><h3>Combat en cours</h3><p>Contre '+escapeHTML(live.names[1-live.side])+'.</p><button class="btn primary" data-duel-open="'+live.id+'">Reprendre le combat</button></div>';
 if(duelUI.queue)return '<div class="duel-wait unranked-search"><span class="unranked-spin" aria-hidden="true">⚔</span><h3>Recherche d’un adversaire…</h3><p>Ta Squad actuelle sera utilisée. Garde cette fenêtre ouverte.</p><button class="btn ghost" data-unranked="unqueue">Annuler la recherche</button></div>';
 const t=storyAvailableTeam();return '<div class="duel-wait"><span>⚔</span><h3>Combat non classé</h3>'+(duelUI.urError?'<p class="unranked-error" role="alert">'+escapeHTML(duelUI.urError)+'</p>':'')+'<p>Affronte un vrai joueur avec ta Squad. Pas d’Elo ni de ki en jeu : juste pour l’honneur.</p><ul class="unranked-rules"><li>Une action chacun, chacun son tour, même après un K.O.</li><li>Si l’adversaire n’a plus de carte prête, sa carte jouée le plus tôt rejoue.</li><li>Les cartes étourdies restent bloquées.</li></ul>'+(t.length===3?'<button class="btn primary" data-unranked="queue">Chercher un adversaire</button>':'<p class="duel-error">Compose une Squad de trois cartes pour jouer.</p>')+'</div>';}
async function duelUnrankedSend(action){if(duelUI.busy)return;duelUI.busy=true;duelUI.error='';try{const r=await duelApi(action==='queue'?{action,team:duelSquad()}:{action});duelUI.urError='';duelUI.queue=r.queue||null;duelUI.queueBeat=Date.now();if(r.duel){duelUI.list=[r.duel,...duelUI.list.filter(x=>x.id!==r.duel.id)];duelUI.id=r.duel.id;}}catch(e){duelUI.error=e.message;duelUI.urError=e.message;duelUI.queue=null;}finally{duelUI.busy=false;duelUI.signature='';renderDuel();duelUI.nextPollAt=Date.now()+2000;}}
function openUnranked(){const live=duelUI.list.find(x=>x.unranked&&x.status==='active');openDuels(live?live.id:null,'unranked');}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||b.disabled)return;if(b.dataset.unranked){e.preventDefault();duelUnrankedSend(b.dataset.unranked);}else if(b.hasAttribute('data-unranked-again')){e.preventDefault();duelUI.id=null;duelUI.mode='unranked';duelFinishVisual();duelUI.signature='';renderDuel();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duels.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('close',e=>{if(e.target?.id==='duelDialog'&&duelUI.queue){duelUI.queue=null;duelApi({action:'unqueue'}).catch(()=>{});}},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duels.js");}
if(!globalThis.__yuroSkip)try{setInterval(()=>{if(duelUI.queue&&$('duelDialog')?.open&&!duelUI.busy&&Date.now()-duelUI.queueBeat>=15000+(duelUI.queueJitter??=Math.random()*3000))duelUnrankedSend('queue');},1000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duels.js");}
if(!globalThis.__yuroSkip)try{globalThis.openUnranked=openUnranked;
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duels.js");}
/* duel-combat.js */
globalThis.__yuroSkip=0;
function duelReadyClient(u){return u&&u.hp>0&&!u.acted&&(!(u.frozen>0)||rimuruSelfCleanse(u));}
function duelFinishVisual(){clearTimeout(duelUI.animationTimer);duelUI.animationTimer=null;duelUI.animating=false;duelUI.animationSide=null;storyAnimating=false;storyImpact=null;storyEntering=false;storySpeed=state.story.preferences?.speed===2?2:1;storyAuto=state.story.preferences?.auto===true;duelUI.signature='';if($('duelDialog')?.open)renderDuel();}
function duelPrepareVisual(d,ui=duelUI){const previous=ui.seen[d.id];ui.seen[d.id]=d.revision; const lastAt=d.battle?.last?.at,seenAt=(ui.seenAt||={})[d.id];if(lastAt)ui.seenAt[d.id]=lastAt;if(!previous||previous===d.revision||!d.battle.last)return;if(lastAt&&seenAt===lastAt)return;const l=d.battle.last;ui.animating=true;ui.animationSide=l.side;storySpeed=1;storyAuto=false;storyEntering=false;storyAnimating=!reducedMotion();storyImpact={action: l.action==='roar'?'titan': l.action==='seafirra'||l.action==='angal'|| l.action==='weather'?'skill':l.action,player:l.active+1,hisokaReveal:Array.isArray(l.reveal)?l.reveal.filter(h=>h.side===l.side&&h.player===l.active).map(h=>({player:h.player+1,index:h.index,damage:h.damage,dodged:h.dodged})):undefined,crit:l.crit?l.active+1:undefined, dodgedFoes:l.dodged&&Number.isInteger(l.target)&&l.target>=0?[-l.target-1]:undefined,enemy:-l.target-1,damage:l.damage||0,counter:0,oldEnemyHp:l.oldHp||0,oldPlayerHp:l.oldTeams?.[l.side]?.[l.active]?.hp||0,armorBurst:l.armorBursts?.filter(h=>h.side!==l.side).map(h=>-h.index-1),lostTurns:l.lostTurns?.map(h=>h.side===l.side?h.index+1:-h.index-1),armorHits:l.armorBursts?.reduce((a,h)=>{if(h.side!==l.side)a[h.index]={damage:h.damage,oldHp:h.oldHp};return a;},[]),ownArmorHits:l.armorBursts?.reduce((a,h)=>{if(h.side===l.side)a[h.index]={damage:h.damage,oldHp:h.oldHp};return a;},[]),shadowTargets:l.shadowTargets?.map(i=>i+1),rikaTarget:Number.isInteger(l.rikaTarget)?l.rikaTarget+1:undefined,moon:l.moon,geassTarget:Number.isInteger(l.geassTarget)?-l.geassTarget-1:undefined, bhReflects:(()=>{const out=[];if(l.reflect?.bh&&Number.isInteger(l.target))out.push({from:-l.target-1,to:l.active+1,damage:l.reflect.damage});(l.atomicHits||[]).forEach((h,i)=>{if(h?.reflect?.bh&&!out.some(r=>r.from===-i-1))out.push({from:-i-1,to:l.active+1,damage:h.reflect.damage});});return out.length?out:undefined;})(),doorTarget:Number.isInteger(l.doorTarget)?-l.doorTarget-1:undefined,hakiBlocks:l.hakiBlocks?.filter(x=>x.side===l.side).map(x=>x.index+1),overlordTarget:l.action==='overlord'?(l.overlordTarget>=0?l.overlordTarget+1:l.active+1):undefined,overlordGuard:!!l.overlordGuard,dominationCtl:Number.isInteger(l.domination?.ctl)&&l.domination.ctl>=0?-l.domination.ctl-1:undefined,dominationVictim:Number.isInteger(l.domination?.victim)&&l.domination.victim>=0?-l.domination.victim-1:undefined,tojiWeapon:l.toji?.weapon,huntStolen:l.hunt?.stolen||undefined,huntPower:l.hunt?.power||undefined, chrolloCopied:Array.isArray(l.copied)&&l.copied.length?l.copied.map(c=>({id:-c.index-1,name:String(c.name||'').slice(0,40)})):undefined,swapPct:l.swap?.swapped?[l.swap.mePct,l.swap.foePct]:undefined,seiichiRise:l.seiichiRise?(l.seiichiRise.side===l.side?l.seiichiRise.index+1:-l.seiichiRise.index-1):undefined,seiichiRiseAt:'hit',borosRise:l.borosRise?(l.borosRise.side===l.side?l.borosRise.index+1:-l.borosRise.index-1):undefined,borosRiseAt:'hit',heals:l.slime?l.slime.heals.map(h=>({id:h.index+1,amount:h.amount})):l.ishtar?.mode==='A'&&l.ishtar.heals?.some(h=>h.amount>0)?l.ishtar.heals.filter(h=>h.amount>0).map(h=>({id:h.index+1,amount:h.amount})):l.seaFirra&&l.seaFirra.amount>0?[{id:l.seaFirra.index+1,amount:l.seaFirra.amount}]:undefined,shiga:l.decay?true:undefined,ulq:l.ulq?{mode:l.ulq.mode,target:l.ulq.target,guarded:!!l.ulq.guarded}:undefined,ishtar:l.ishtar?(l.ishtar.mode==='A'?{mode:'A',garden:!!l.ishtar.garden,heals:(l.ishtar.heals||[]).map(h=>({i:h.index,amount:h.amount,self:!!h.self})),power:!!l.ishtar.power}:{mode:'V',kill:!!l.ishtar.kill,heal:l.ishtar.heal||0,garden:!!l.ishtar.garden}):undefined,seaFirra:l.seaFirra?{i:l.seaFirra.index,amount:l.seaFirra.amount,spd:!!l.seaFirra.spd}:undefined,futureTarget:Number.isInteger(l.futureTarget)&&l.futureTarget>=0?l.futureTarget+1:undefined,atomicHits:l.atomicHits,ultraTarget:Number.isInteger(l.target)?l.target:undefined,galaxyTarget:Number.isInteger(l.target)?l.target:undefined,tornadoTarget:Number.isInteger(l.target)?l.target:undefined,dslashTarget:Number.isInteger(l.target)?l.target:undefined,senpoTarget:Number.isInteger(l.target)?l.target:undefined,orbTarget:Number.isInteger(l.target)?l.target:undefined,kamusariTarget:Number.isInteger(l.target)?l.target:undefined,kamusariStunned:l.kamusariStunned,cosmicStunned:l.cosmicStunned,turn:d.battle.round};if(typeof higMarkImpact==='function') higMarkImpact(storyImpact,d.battle?.teams?.[l.side]?.[l.active],'player',l.active);
 const duration=reducedMotion()?50:({arise:3400,zawarudo:5200,timestop:(window.pkMs?.(storyImpact)||3200),atomic:7600,vampire:3800,infinityvoid:(window.pkMs?.(storyImpact)||11400),legendary:6000,rage:(window.pkMs?.(storyImpact)||3600),firearrow:9000,haki:(window.pkMs?.(storyImpact)||6000),enuma:7600,moon:2800,door:4300,sun:3400,almighty:5600,vampiric:3400,titan:4800,armor:(window.pkMs?.(storyImpact)||4900),darkblade:(window.pkMs?.(storyImpact)||3100),alter:3600,hunt:3600,slime:3400,guerison:3800,zanka:3800,swap:2600,mui:3800,future:(window.pkMs?.(storyImpact)||3800),ultrafragor:3400,dimension:(window.pkMs?.(storyImpact)||3000),genjutsu:4800,cosmic:(typeof garouCosmicMs==='function'?garouCosmicMs():5200),heaven:6200,galaxy:6800,cannon:4600,tornado:4000,dslash:5200,senpo:5800,orb:4200,kamusari:(window.pkMs?.(storyImpact)||7200),sacrifice:7900,mugetsu:3600,domination:3600,neant:3400,overlord:3600,xebec:4200,berserk:2800,arsenal:5400,geass:(window.pkMs?.(storyImpact)||8000),blackhole:(window.pkMs?.(storyImpact)||4400),hollowpurple:7400,akaza:4600,rinnegan:2600,fullpower:2800,rika:3800,skill:(window.pkMs?.(storyImpact)||1800),weather:(window.pkMs?.(storyImpact)||4200), angal:(window.pkMs?.(storyImpact)||4200),seafirra:(window.pkMs?.(storyImpact)||4200),roar:4800,jammed:2300,attack:(window.pkMs?.(storyImpact)||1400),guard:1000}[l.action]||1400)+(reducedMotion()||typeof combatReadPause!=='function'?0:combatReadPause((d.battle?.teams||[]).flat(),storyImpact));ui.animationDeadline=Date.now()+duration;clearTimeout(ui.animationTimer); {const imp=storyImpact,t0=Date.now(),fin=ui.finishVisual||duelFinishVisual;const left=()=>{if(!ui.animating||storyImpact!==imp)return 0;let ms=0;try{if(window.PK?.running?.())ms=Math.max(ms,Number(PK.left())||0,120);}catch{}try{if(imp&&imp._pkWait&&!imp._pk&&Date.now()-t0<7000)ms=Math.max(ms,250);}catch{}try{if(window.GA?.running?.())ms=Math.max(ms,120);}catch{}return ms;};const end=()=>{const ms=Date.now()-t0<duration+15000?left():0;if(ms>0){const wait=ms+(ms>200?600:150);ui.animationDeadline=Date.now()+wait;ui.animationTimer=setTimeout(end,wait);return;}fin();};ui.animationTimer=setTimeout(end,duration);}
}
function duelBattleHTML(d,ui=duelUI){duelPrepareVisual(d,ui);storySpeed=1;storyAuto=false;storyEntering=false;const raw=d.battle,perspective=ui.animating?ui.animationSide:d.side,own=raw.teams[perspective],enemy=raw.teams[1-perspective];if(!enemy[ui.target]||enemy[ui.target].hp<=0)ui.target=Math.max(0,enemy.findIndex(u=>u.hp>0));if(!duelReadyClient(own[ui.active]))ui.active=Math.max(0,own.findIndex(duelReadyClient)); if(!ui.animating&&raw.turn===d.side&&Number.isInteger(raw.next)&&duelReadyClient(own[raw.next]))ui.active=raw.next;const active=ui.animating?raw.last.active:ui.active;
 const b={alt:1,speedNext:Number.isInteger(raw.next)?{side:raw.turn===perspective?0:1,index:raw.next}:null,perspective,turnSide:raw.turn===perspective?0:1,simPanelHTML:raw.sim?duelSimPanelHTML(d):'', players:own.map((u,i)=>({...u,cardId:i+1,pvTeam:perspective})),enemies:enemy.map((u,i)=>({...u,cardId:-i-1,struck:u.acted,pvTeam:1-perspective})),active, target:ui.animating&&Number.isInteger(raw.last?.target)&&raw.last.target>=0?raw.last.target:ui.target,mode:'duel',turn:raw.round,log:raw.log.map(l=>typeof l==='string'?l:'Tour '+l.round), result:d.status==='finished'&&!ui.animating?(raw.winner===d.side?'won':'lost'):null};
 const fighter=(u,i,isEnemy,battle)=>{const card=ariseShadowCard(u,{...u,color:rarityColors[u.rarity]||'#ad65ff'},cards);let html=storyFighterHTML(u,i,isEnemy,battle,card);if(isEnemy&&i===ui.target)html=html.replace('story-fighter ','story-fighter duel-target-selected ');if(isEnemy)html=html.replace('data-story-target="'+i+'"','data-duel-target="'+i+'"');return html;};
 let html=storyBattleHTML(b,{reverseTeams:ui.animating&&ui.animationSide!==d.side,level:{id:'duel',worldId:'duel',act:1,title:ui.animating?d.names[perspective]+' passe à l’action':d.names[d.side]+' VS '+d.names[1-d.side],series:d.kind==='ranked'?'Combat Ranked':d.unranked?'Non classé':'Duel entre amis',color:'#b297f5'},fighter,end:()=>duelResultHTML(d)});
 html=html.replaceAll('data-story-active','data-duel-unit').replaceAll('data-story-action','data-duel-action').replaceAll('data-story-map','data-duel-back').replace('MONDE '+storyWorldDisplayNumber('duel')+' · ACTE 1',d.kind==='ranked'?'RANKED EN DIRECT':'DUEL EN DIRECT');
 return '<section class="duel-shared-battle">'+html+'</section>'+(d.status==='active'?'<div class="duel-live-status"><p data-duel-clock></p><button class="btn ghost small" data-duel-action="timeout" '+(raw.turn===d.side||Date.now()-Date.parse(d.updatedAt)<120000?'hidden':'')+'>Adversaire absent : terminer le duel</button><button class="btn ghost small" data-duel-surrender>Abandonner</button></div>':'');
}
function duelBindOff(b,off){if(b.hasAttribute?.('data-bind-off')){b.removeAttribute('data-bind-off');b.disabled=false;}if(off&&!b.disabled){b.disabled=true;b.setAttribute?.('data-bind-off','');}}
function duelBindBattle(root,d,ui=duelUI,prefix='duel'){const active=d&&['active','finished'].includes(d.status);root.classList.toggle('is-combat',!!active);if(!active)return;{const arena=root.querySelector('.story-arena'),world=typeof storyWorlds!=='undefined'?storyWorlds.find(w=>/ragnarok/i.test(w.title||w.series||'')):null;const image=typeof rankedArenaImage==='function'?rankedArenaImage():(world?.background||'https://yurocollection.fr/card-art/39bf0ebd97948441.webp');if(arena){if(arena.getAttribute('data-ranked-arena')!=='true')arena.setAttribute('data-ranked-arena','true');const v='url('+JSON.stringify(image)+')';if(arena.style.getPropertyValue('--ranked-arena-bg')!==v)arena.style.setProperty('--ranked-arena-bg',v);}}root.querySelector('.story-playback>div')?.remove();const playback=root.querySelector('.story-playback>span');if(playback)playback.textContent=ui.animating?'ACTION DE '+d.names[ui.animationSide]:d.battle.sim?duelSimLabel(d):(d.battle.turn===d.side?'À TOI DE JOUER':'AU TOUR DE '+d.names[1-d.side]);
 const playable=d.status==='active'&&duelMyTurn(d)&&!ui.animating&&!ui.busy;
  root.querySelectorAll('[data-'+prefix+'-target]').forEach(b=>duelBindOff(b,!playable));
 {const me=d.battle?.teams?.[d.side]?.[ui.active];root.querySelectorAll('.story-actions [data-'+prefix+'-action]').forEach(b=>duelBindOff(b,!playable||(me?.frozen>0&&b.getAttribute('data-'+prefix+'-action')!=='skill')));}root.querySelectorAll('[data-'+prefix+'-unit]').forEach(b=>duelBindOff(b,!playable||!duelReadyClient(d.battle.teams[d.side][Number(b.getAttribute('data-'+prefix+'-unit'))])));
 const note=root.querySelector('.story-note');if(note)note.textContent=d?.unranked?'Alternance stricte : une action chacun. Si une équipe n’a plus de carte prête, sa carte jouée le plus tôt rejoue.':(d?.battle?.sim?'À chaque échange, les deux joueurs choisissent en secret une carte et son action. La carte la plus rapide joue en premier, pile ou face si même vitesse.':'Chaque carte joue à son tour, de la plus rapide à la plus lente, les deux équipes mélangées. La frise à gauche montre l’ordre : TOI = ta carte, ADV = carte adverse.');
 requestAnimationFrame(()=>{if(ui.animating){positionStoryEffects();extendCombatVisual(root,ui);}});
}
function duelResultHTML(d){if(d.kind==='ranked'&&typeof rankedResultHTML==='function')return rankedResultHTML(d);const win=d.battle.winner===d.side,draw=d.battle.winner==='draw';return '<section class="story-end-screen '+(win?'won':'lost')+'"><div class="story-end-panel"><div class="story-result-trophy">'+storyResultEmblem(win)+'</div><h2>'+(draw?'ÉGALITÉ':win?'VICTOIRE':'DÉFAITE')+'</h2><p>Un duel contre '+escapeHTML(d.names[1-d.side])+'.</p><p>Vos cartes sont conservées. Aucun ki n’est mis en jeu.</p><button class="btn primary" data-duel-back>Retour aux duels</button></div></section>';}
function duelSimCanPick(d){const b=d?.battle,s=b?.sim;return !!(d&&d.status==='active'&&s&&!s.pending&&!s.picks?.[d.side]&&(b.teams[d.side]||[]).some(duelReadyClient));}
function duelMyTurn(d){return d?.battle?.sim?duelSimCanPick(d):d?.battle?.turn===d?.side;}
function duelSimLabel(d){const s=d.battle.sim,foe=d.names[1-d.side];if(duelSimCanPick(d))return 'À TOI DE CHOISIR';if(s.pending)return 'ÉCHANGE EN COURS';if(s.picks?.[d.side])return 'CHOIX ENVOYÉ · '+foe+' CHOISIT';return 'AU TOUR DE '+foe;}
function duelSimPanelHTML(d){const b=d.battle,s=b.sim,pk=s.picks||[],order=s.pending||s.order&&pk[0]&&pk[1]?s.order||[]:[],act={attack:'Attaque',guard:'Garde',skill:'Technique'};
 const row=side=>{const me=side===d.side,p=pk[side],u=p&&Number.isInteger(p.active)?b.teams[side][p.active]:null,can=(b.teams[side]||[]).some(duelReadyClient),pos=order.indexOf(side);
  let state;if(u){const sp=typeof unitSpeed==='function'?unitSpeed(u):u.spd;state=(pos>=0?(pos===0?'Joue en 1er':'Joue en 2e'):'Choisi')+' · vitesse '+(sp||'—')+(pos===0&&s.flip?' · pile ou face':'')+'<br>'+escapeHTML(u.name||'')+' · '+(act[p.action]||'Technique');}
  else if(p?.hidden)state='Choix fait, secret jusqu’à la révélation';else if(!can&&!p)state='Plus de carte prête cette manche';else state=me?'À toi de choisir':'Choisit sa carte…';
  return '<li class="so-sim-row '+(me?'is-ally':'is-foe')+(p?' is-set':'')+'">'+(u?'<img src="'+escapeHTML(u.image||'')+'" alt="">':'<span class="so-sim-q">'+(p?.hidden?'PRÊT':'')+'</span>')+'<span class="so-tag" aria-hidden="true">'+(pos>=0?'<b>'+(pos+1)+'</b>':'')+(me?'TOI':'ADV')+'</span><span class="so-sim-state">'+state+'</span></li>';};
 return '<aside class="speed-order so-sim" aria-label="Échange en cours"><p class="so-sim-head">Échange '+(s.ex||1)+' · manche '+(b.round||1)+'</p><ol>'+row(1-d.side)+'<li class="so-sim-vs" aria-hidden="true">VS</li>'+row(d.side)+'</ol><p class="so-sim-help">La carte la plus rapide joue en premier.</p></aside>';}
globalThis.__yuroSkip=0;
