'use strict';
globalThis.__yuroBundleError||=function(e,f){try{if(typeof reportError==='function')reportError(e);else console.error('['+f+']',e);}catch(_){}};
/* guild-skin.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const CREST={shield:1,star:3,flame:5,crown:6,c1:1,c2:2,c3:3,c4:4,c5:5,c6:6};
 const crest=type=>'<img class="gk-crest" src="assets/ui/crest-'+(CREST[type]||1)+'.webp" alt="" draggable="false" decoding="async">';
 function patch(){
  if(typeof guildEmblemHTML!=='function'||guildEmblemHTML.gk)return false;
  const base=guildEmblemHTML;
  guildEmblemHTML=function(type){return CREST[type]?crest(type):base.apply(this,arguments);};
  guildEmblemHTML.gk=true;globalThis.guildEmblemHTML=guildEmblemHTML;
  if(typeof view!=='undefined'&&view==='guilds'&&typeof renderGuilds==='function')renderGuilds();
  return true;
 }
 if(!patch())addEventListener('DOMContentLoaded',patch,{once:true});
 
 document.addEventListener('change',e=>{if(e.target.name!=='emblem'||!e.target.closest?.('#guildCreateDialog'))return;const m=document.getElementById('guildCreateEmblem');if(m)m.innerHTML=crest(e.target.value);});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-skin.js");}
/* bag-skin.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const ORDER=['Transcendant','Secret','Mythique','Exclusive','Légendaire','Épique','Rare','Commun'];
 let sel=null;
 const esc=v=>typeof escapeHTML==='function'?escapeHTML(String(v??'')):String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 const item=id=>typeof evolutionItem==='function'?evolutionItem(id):null;
 const count=id=>typeof evolutionItemCount==='function'?evolutionItemCount(id):0;
 const color=r=>(typeof rarityColors==='object'&&rarityColors&&rarityColors[r])||'#79b8ff';
 const nf=n=>Number(n||0).toLocaleString('fr-FR');
 const short=n=>n>=1e6?(n/1e6).toFixed(n>=1e7?0:1).replace('.',',')+' M':n>=1e4?Math.floor(n/1e3)+' k':nf(n);
 
 
 const done=new Map();
 const art=(it,cls)=>it?.image&&done.has(it.image)&&done.get(it.image)!==it.image?'<img class="'+cls+' is-cut" data-cl="1" src="'+esc(done.get(it.image))+'" alt="" draggable="false">':it?.image?'<img class="'+cls+'" src="'+esc(it.image)+'" alt="" loading="lazy" draggable="false">':'<b class="'+cls+' is-glyph">'+esc(it?.icon||'?')+'</b>';
 function detailHTML(it){if(!it)return '';const n=count(it.id);
  let src=[];try{src=typeof evoSources==='function'?evoSources(it.id):[];}catch(_){}
  let uses='';try{uses=typeof evoItemUsesHTML==='function'?evoItemUsesHTML(it):'';}catch(_){}
  const qty=x=>{try{return typeof evoQty==='function'?evoQty(x):'';}catch(_){return '';}};
  return '<div class="bx2-d-art">'+art(it,'bx2-d-img')+'</div>'
   +'<div class="bx2-d-body"><span class="bx2-rar">'+esc(it.rarity||'')+'</span><h3>'+esc(it.name)+'</h3>'
   +'<p class="bx2-own"><b>×'+nf(n)+'</b> dans ta besace</p>'
   +(it.description?'<p class="bx2-desc">'+esc(it.description)+'</p>':'')
   +'<h4>Où le trouver</h4><ul class="bx2-src">'+(src.length?src.map(x=>'<li><span>'+esc(x.label)+'</span><em>'+String(x.chance).replace('.',',')+' %'+(qty(x)?' · '+qty(x):'')+'</em></li>').join(''):'<li><span>Pas encore disponible en combat</span></li>')+'</ul>'
   +(uses?'<div class="bx2-uses">'+uses+'</div>':'')+'</div>';}
 function build(grid){
  const ids=[...grid.querySelectorAll(':scope>.ev4-item[data-evo-item]')].map(b=>b.dataset.evoItem);
  const sig=ids.map(id=>id+':'+count(id)).join('|');
  let box=grid.querySelector(':scope>.bx2');
  if(!ids.length){box?.remove();grid.classList.remove('bx2-on');return;}
  grid.classList.add('bx2-on');
  const items=ids.map(item).filter(Boolean);
  if(!sel||!ids.includes(sel)){const first=[...items].sort((a,b)=>ORDER.indexOf(a.rarity)-ORDER.indexOf(b.rarity))[0];sel=first?.id||ids[0];}
  if(box&&box.dataset.sig===sig&&box.dataset.sel===sel)return;
  const groups=ORDER.map(r=>[r,items.filter(i=>i.rarity===r)]).concat([['Autres',items.filter(i=>!ORDER.includes(i.rarity))]]).filter(g=>g[1].length);
  const list=groups.map(([r,list])=>'<section class="bx2-group" style="--rc:'+color(r)+'"><h4><i aria-hidden="true"></i>'+esc(r)+'<small>'+list.length+'</small></h4><div class="bx2-tiles">'
   +list.sort((a,b)=>a.name.localeCompare(b.name,'fr')).map(it=>{const n=count(it.id);return '<button type="button" class="bx2-tile'+(it.id===sel?' is-sel':'')+'" data-bx2="'+esc(it.id)+'" style="--rc:'+color(it.rarity)+'" aria-pressed="'+(it.id===sel)+'" aria-label="'+esc(it.name+' ×'+n)+'"><span class="bx2-pic">'+art(it,'bx2-img')+'<em>×'+short(n)+'</em></span><b>'+esc(it.name)+'</b></button>';}).join('')
   +'</div></section>').join('');
  const it=item(sel);
  const html='<div class="bx2-list">'+list+'</div><aside class="bx2-detail" aria-live="polite" style="--rc:'+color(it?.rarity)+'">'+detailHTML(it)+'</aside>';
  const keepScroll=box?.querySelector('.bx2-list')?.scrollTop||0;
  if(!box){box=document.createElement('div');box.className='bx2';grid.append(box);}
  box.innerHTML=html;box.dataset.sig=sig;box.dataset.sel=sel;
  const l=box.querySelector('.bx2-list');if(l)l.scrollTop=keepScroll;
 }
 
 
 const cleaned=new Map();
 
 
 const sameOrigin=src=>src.replace(/^https?:\/\/[^/]+(\/card-art\/|\/api\/media)/,location.origin+'$1');
 async function bitmap(src){const urls=[...new Set([sameOrigin(src),src])];for(const u of urls){try{const r=await fetch(u,{credentials:'same-origin',mode:u.startsWith(location.origin)||u.startsWith('/')?'same-origin':'cors'});if(!r.ok)continue;return await createImageBitmap(await r.blob());}catch(_){}}
  return await new Promise(res=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>res(im);im.onerror=()=>res(null);im.src=sameOrigin(src);});}
 function clean(src){if(cleaned.has(src))return cleaned.get(src);const pr=bitmap(src).then(im=>{if(!im)return src;try{
   const nw=im.naturalWidth||im.width,nh=im.naturalHeight||im.height;const W=Math.min(320,nw||256),H=Math.round(W*(nh||W)/(nw||W));const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,W,H);
   const d=x.getImageData(0,0,W,H),a=d.data,bg=i=>{const r=a[i],g=a[i+1],b=a[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);return a[i+3]>8&&mx-mn<30&&mn>150;};
   let edge=0,edgeBg=0;const seen=new Uint8Array(W*H),st=[];
   const push=(px,py)=>{const k=py*W+px;if(seen[k])return;seen[k]=1;if(bg(k*4))st.push(k);};
   for(let i=0;i<W;i++){edge+=2;if(bg(i*4))edgeBg++;if(bg(((H-1)*W+i)*4))edgeBg++;push(i,0);push(i,H-1);}
   for(let j=0;j<H;j++){edge+=2;if(bg(j*W*4))edgeBg++;if(bg((j*W+W-1)*4))edgeBg++;push(0,j);push(W-1,j);}
   if(edgeBg/edge<.3)return src;
   while(st.length){const k=st.pop();a[k*4+3]=0;const px=k%W,py=(k/W)|0;if(px>0)push(px-1,py);if(px<W-1)push(px+1,py);if(py>0)push(px,py-1);if(py<H-1)push(px,py+1);}
   x.putImageData(d,0,0);return c.toDataURL('image/png');}catch(e){console.debug('[besace] détourage impossible',src,e);return src;}});pr.then(u=>done.set(src,u));cleaned.set(src,pr);return pr;}
 
 function itemSrcs(){try{return new Set((state.evolution?.settings?.items||[]).map(i=>i.image).filter(Boolean));}catch(_){return new Set();}}
 function cleanAll(){const set=itemSrcs();if(!set.size)return;document.querySelectorAll('img:not([data-cl])').forEach(img=>{const s=img.getAttribute('src');if(s&&set.has(s)){img.dataset.cl='1';clean(s).then(u=>{if(u!==s&&img.isConnected){img.src=u;img.classList.add('is-cut');}});}});}
 function cleanImgs(root){cleanAll();root.querySelectorAll('.bx2-img:not(.is-glyph),.bx2-d-img:not(.is-glyph)').forEach(img=>{if(img.dataset.cl)return;img.dataset.cl='1';const src=img.getAttribute('src');if(!src)return;clean(src).then(u=>{if(u!==src&&img.isConnected){img.src=u;img.classList.add('is-cut');}});});}
 function scan(){cleanAll();document.querySelectorAll('#viewRoot .ev4-bag-grid').forEach(g=>{build(g);cleanImgs(g);});}
 addEventListener('click',e=>{const b=e.target.closest?.('.bx2 [data-bx2]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  document.querySelector('.evo-pop')?.remove();sel=b.dataset.bx2;const g=b.closest('.ev4-bag-grid');build(g);
  const nb=g.querySelector('[data-bx2="'+CSS.escape(sel)+'"]');nb?.focus({preventScroll:true});
   },true);
 let q=false;
 function boot(){const r=document.getElementById('viewRoot');if(!r)return;scan();new MutationObserver(ms=>{if(ms.every(m=>m.target.closest?.('.bx2')))return;if(q)return;q=true;requestAnimationFrame(()=>{q=false;scan();});}).observe(r,{childList:true,subtree:true});
  let q2=false;new MutationObserver(()=>{if(q2)return;q2=true;setTimeout(()=>{q2=false;cleanAll();},120);}).observe(document.body,{childList:true,subtree:true});}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"bag-skin.js");}
/* arena-glass.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const CREST={shield:1,star:3,flame:5,crown:6};
 const safe=u=>String(u||'').replace(/["\\()]/g,'');
 function rankedImg(){try{const list=rankedBackgroundChoices(),id=rankedBackgroundId();return (list.find(c=>c.id===id)||list[0]||{}).image||'';}catch(_){return '';}}
 function guildInfo(){const g=(typeof guildUI!=='undefined'&&guildUI.data&&guildUI.data.guild)||null;
  let color='#ff4d6d';try{if(g&&typeof guildHubSafeColor==='function')color=guildHubSafeColor(g.color);}catch(_){}
  return {color,crest:g?'assets/ui/crest-'+(CREST[g.emblem]||1)+'.webp':'assets/ui/crest-6.webp'};}
 function layer(sec,img,extra){let bg=sec.querySelector(':scope>.ag-bg');
  if(!bg){bg=document.createElement('div');bg.className='ag-bg';bg.setAttribute('aria-hidden','true');bg.innerHTML='<i class="ag-img"></i><i class="ag-crest"></i><i class="ag-fx"></i>';sec.prepend(bg);}
  const url=img?'url("'+safe(img)+'")':'none';if(bg.dataset.img!==url){bg.dataset.img=url;bg.querySelector('.ag-img').style.backgroundImage=url;}
  if(extra)extra(bg);sec.classList.add('ag-on');}
 function apply(){const root=document.getElementById('viewRoot');if(!root)return;
  const rk=root.querySelector(':scope>section.ranked-page');if(rk)layer(rk,rankedImg());
  const gd=root.querySelector(':scope>section.gd');
  if(gd){const i=guildInfo();layer(gd,'assets/infinity-room-background.webp',bg=>{gd.style.setProperty('--ag-tint',i.color);const c=bg.querySelector('.ag-crest'),u='url("'+i.crest+'")';if(c.dataset.u!==u){c.dataset.u=u;c.style.backgroundImage=u;}});}}
 let q=false;
 function boot(){const root=document.getElementById('viewRoot');if(!root)return;apply();
  
  
  new MutationObserver(()=>{if(q)return;q=true;try{apply();}finally{q=false;}}).observe(root,{childList:true,subtree:true});}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"arena-glass.js");}
/* next-update.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 
 const ROGUE='[data-ca-mode="rogue"],[data-combat-mode="rogue"],[data-mode-go="rogue"]';
 function lockRogue(root){root.querySelectorAll(ROGUE).forEach(b=>{if(b.dataset.soon)return;b.dataset.soon='1';b.classList.add('nu-soon');b.setAttribute('aria-disabled','true');
  const l=b.getAttribute('aria-label');if(l)b.setAttribute('aria-label',l.split(':')[0].trim()+' : bientôt disponible');
  const t=document.createElement('span');t.className='nu-soon-tag';t.setAttribute('aria-hidden','true');t.innerHTML='<b>Bientôt</b><small>Prochaine mise à jour</small>';b.append(t);});}
 addEventListener('click',e=>{const b=e.target.closest?.(ROGUE);if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  b.classList.remove('nu-shake');void b.offsetWidth;b.classList.add('nu-shake');},true);

 let q=false;
 function scan(){const r=document.getElementById('viewRoot');if(!r)return;lockRogue(r);}
 function boot(){scan();
  const r=document.getElementById('viewRoot');if(r)new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;scan();});}).observe(r,{childList:true,subtree:true});}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"next-update.js");}
/* hp-sync.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const last=new Map();let battleKey='';
 const clamp=v=>Math.max(0,Math.min(100,v));
 
 
 function pvpView(){try{if(typeof storyMode==='undefined'||storyMode!=='ranked'||typeof rankedCurrent!=='function')return null;const d=rankedCurrent();if(!d||!d.battle)return null;return {id:String(d.id||''),flipped:!!(rankedUI.animating&&rankedUI.animationSide!==d.side)};}catch(_){return null;}}
 function key(f,i,flipped){let side=f.dataset.fighterSide||'x',id=f.dataset.fighterId||'';if(flipped){side=side==='player'?'enemy':side==='enemy'?'player':side;id=id?String(-Number(id)):id;}return side+':'+i+':'+id;}
 function sync(){
  const root=document.getElementById('viewRoot');if(!root)return;
  const box=root.querySelector('.story-battle');
  if(!box){if(last.size)last.clear();battleKey='';return;}
  let b=null;try{b=state.story.battle;}catch(_){}
  const pvp=pvpView();
  const k=pvp?'pvp|'+pvp.id:b?String(b.levelId??'')+'|'+String(b.startedAt??b.id??'')+'|'+(b.enemies||[]).map(u=>u.cardId).join(','):'';
  if(k!==battleKey){battleKey=k;last.clear();}
  const counters={};
  box.querySelectorAll('.story-fighter').forEach(f=>{
   const side=f.dataset.fighterSide||'x';const i=counters[side]=(counters[side]||0)+1;
   const h=f.querySelector(':scope .story-health');if(!h)return;
   const now=Number(h.getAttribute('aria-valuenow')),max=Number(h.getAttribute('aria-valuemax'));if(!(max>0)||!Number.isFinite(now))return;
   const pct=clamp(now/max*100),id=key(f,i,!!pvp?.flipped);
   const fill=h.querySelector(':scope>i');if(fill&&parseFloat(fill.style.width)>100)fill.style.width='100%';
   if(h.dataset.hpSeen===String(pct))return;h.dataset.hpSeen=String(pct);
   const prev=last.get(id);last.set(id,pct);
   h.style.setProperty('--hp-after',pct+'%');h.style.setProperty('--hp-a',String(pct/100));
   if(prev===undefined||Math.abs(prev-pct)<.01){if(!h.classList.contains('hp-changing'))return;h.style.setProperty('--hp-before',pct+'%');h.style.setProperty('--hp-b',String(pct/100));return;}
   
   h.style.setProperty('--hp-before',prev+'%');h.style.setProperty('--hp-b',String(prev/100));
   h.classList.toggle('hp-heal',pct>prev);
   if(!h.classList.contains('hp-changing'))h.classList.add('hp-changing','hp-synced');
   else{const i2=h.querySelector(':scope>i');if(i2){i2.style.animation='none';void i2.offsetWidth;i2.style.animation='';}}
  });
 }
 function boot(){const r=document.getElementById('viewRoot');if(!r)return;sync();
  
  new MutationObserver(sync).observe(r,{childList:true,subtree:true});}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"hp-sync.js");}
/* victory-skin.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 let lastKey='';
 function key(){try{const b=state.story.battle;if(!b?.result)return '';return [b.mode,b.level,b.result,b.turn,b.serverStartedAt||b.startedAt||''].join('|');}catch(_){return '';}}
 
 let lastAt=0;
 function check(){document.querySelectorAll('#viewRoot .story-end-screen').forEach(s=>{
  if(s.dataset.vx)return;const k=key()||('t:'+(s.className.replace(/\bvx-still\b/,'')+s.textContent).replace(/\s+/g,' ').slice(0,240));s.dataset.vx='1';
  if(k===lastKey&&Date.now()-lastAt<60000)s.classList.add('vx-still');else lastKey=k;lastAt=Date.now();});}
 function boot(){const r=document.getElementById('viewRoot');if(!r)return;check();new MutationObserver(check).observe(r,{childList:true,subtree:true});}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"victory-skin.js");}
/* ranked-emblems-img.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const GLOW=['#6fb6ff','#4fe0c0','#ff5a4a','#5aa8ff','#3fe0a0','#ff4a3d','#ff7a2a'];
 function patch(){
  if(typeof rankedBadgeHTML!=='function'||rankedBadgeHTML.img)return false;
  const base=rankedBadgeHTML;
  rankedBadgeHTML=function(r,small=false){
   const tier=typeof rankedRanks!=='undefined'?rankedRanks.findIndex(x=>x.name===r.name):-1;
   if(tier<0||tier>6)return base.apply(this,arguments);
   return '<div class="ranked-emblem rk-img '+(small?'small':'')+' tier-'+tier+'" style="--rank-color:'+r.color+';--rank-glow:'+GLOW[tier]+'" role="img" aria-label="'+r.label+'"><img src="assets/ranks/rank-'+(tier+1)+'.webp" alt="" draggable="false" decoding="async"><div>'+[1,2,3].map(n=>'<i class="'+(n<=r.division?'lit':'')+'"></i>').join('')+'</div></div>';
  };
  rankedBadgeHTML.img=true;globalThis.rankedBadgeHTML=rankedBadgeHTML;return true;
 }
 if(!patch())addEventListener('DOMContentLoaded',()=>{if(patch()&&typeof view!=='undefined'&&view==='ranked'&&typeof renderRanked==='function')renderRanked();},{once:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-emblems-img.js");}
/* quests-pvp.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 let at=0,busy=false;
 async function pull(){
  if(busy||Date.now()-at<60000)return;if(typeof cloudIsLive==='function'&&!cloudIsLive())return;
  busy=true;at=Date.now();
  try{const r=await fetch('/api/ranked',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(12000)});if(!r.ok)return;const d=await r.json();
   if(d?.questWins){globalThis.yuroPvpQuestWins=d.questWins;if(typeof view!=='undefined'&&view==='quests'&&typeof renderQuests==='function')renderQuests();}}
  catch(_){}finally{busy=false;}
 }
 setInterval(()=>{if(typeof view!=='undefined'&&view==='quests'&&!document.hidden)pull();},2000);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"quests-pvp.js");}
if(!globalThis.__yuroSkip)try{(()=>{
 if(typeof renderQuests!=='function')return;
 const draw=renderQuests;let last='',claimAt=0;
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-claim-quest],[data-claim-all-quests],[data-ot-claim]'))claimAt=Date.now();},true);
 const sig=()=>{try{return JSON.stringify([typeof currentQuestProgress==='function'?currentQuestProgress():null,globalThis.yuroPvpQuestWins||null,typeof questPeriodKeys==='function'?questPeriodKeys():null,typeof questSelectedPeriod!=='undefined'?questSelectedPeriod:null,document.documentElement.lang]);}catch{return '';}};
 renderQuests=function(...a){
  const host=document.getElementById('viewRoot'),s=sig();
  if(s&&s===last&&host&&host.querySelector('.qv,.quest-page')&&Date.now()-claimAt>30000)return;
  last=s;return draw.apply(this,a);};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"quests-pvp.js");}
/* guild-skin2.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const DB={c1:'shield',c2:'shield',c3:'star',c4:'star',c5:'flame',c6:'crown'};
 const FROM_DB={shield:'1',star:'3',flame:'5',crown:'6'};
 const KANJI=()=>(typeof GUILD_STYLE!=='undefined'?GUILD_STYLE.kanji:[]);
 const sealSrc=k=>{const i=KANJI().indexOf(k);return 'assets/guild/seal-'+String(Math.max(0,i)).padStart(2,'0')+'.webp';};
 const seal=(k,cls='gk-seal')=>'<i class="'+cls+'" style="--seal:url('+sealSrc(k)+')" aria-hidden="true"></i>';
 const crestImg=n=>'<img class="gk-crest" src="assets/ui/crest-'+n+'.webp" alt="" draggable="false" decoding="async">';
 const PAT_LABEL={seigaiha:'Verre',asanoha:'Givre'};

 
 function dress(o,seen=new Set()){if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);
  if(Array.isArray(o)){o.forEach(x=>dress(x,seen));return;}
  if(typeof o.emblem==='string'&&o.style&&typeof o.style==='object'&&/^[1-6]$/.test(o.style.crest||''))o.emblem='c'+o.style.crest;
  for(const k of Object.keys(o))if(o[k]&&typeof o[k]==='object')dress(o[k],seen);}
 function patchRender(){if(typeof renderGuilds!=='function'||renderGuilds.gk2)return false;const base=renderGuilds;
  renderGuilds=function(){try{if(typeof guildUI!=='undefined')dress(guildUI.data);}catch(_){}return base.apply(this,arguments);};renderGuilds.gk2=true;return true;}

 
 const PENDING='yuro-guild-crest';
 function patchAction(){if(typeof guildAction!=='function'||guildAction.gk2)return false;const base=guildAction;
  guildAction=async function(payload,...rest){
   if(payload&&payload.action==='create'&&typeof payload.emblem==='string'&&DB[payload.emblem]){try{sessionStorage.setItem(PENDING,payload.emblem.slice(1));}catch(_){}payload={...payload,emblem:DB[payload.emblem]};}
   const r=await base.call(this,payload,...rest);
   try{const want=sessionStorage.getItem(PENDING),g=guildUI.data?.guild;
    if(want&&g?.owner&&payload?.action==='create'){sessionStorage.removeItem(PENDING);const style=normalizeGuildStyle({...(g.style||{}),crest:want});
     const res=await fetch('/api/guilds',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'style',style})}).then(x=>x.json()).catch(()=>null);
     g.style=res?.style||style;g.emblem='c'+want;if(typeof view!=='undefined'&&view==='guilds')renderGuilds();}}catch(_){}
   return r;};guildAction.gk2=true;return true;}
 function createDialog(){const d=document.getElementById('guildCreateDialog');if(!d)return;const box=d.querySelector('.gd-emblems');
  if(box&&!box.dataset.gk2){box.dataset.gk2='1';box.innerHTML=[1,2,3,4,5,6].map(n=>'<label title="Blason '+n+'"><input type="radio" name="emblem" value="c'+n+'" aria-label="Blason '+n+'"'+(n===1?' checked':'')+'><span>'+crestImg(n)+'</span></label>').join('');
   const m=document.getElementById('guildCreateEmblem');if(m)m.innerHTML=crestImg(1);}}

 
 function editor(root){const ed=root.querySelector('.gs-editor');if(!ed)return;const form=ed.querySelector('[data-gs-form]');if(!form)return;
  const g=guildUI.data?.guild,cur=(form.querySelector('input[name=crest]:checked')?.value)||g?.style?.crest||FROM_DB[String(g?.emblem||'').replace(/^c/,'')]||String(g?.emblem||'').replace(/^c/,'')||'1';
  if(!form.querySelector('.gk-crests')){const fs=document.createElement('fieldset');fs.innerHTML='<legend>Blason</legend><div class="gk-crests">'+[1,2,3,4,5,6].map(n=>'<label class="gk-crest-opt'+(String(n)===cur?' is-on':'')+'"><input type="radio" name="crest" value="'+n+'"'+(String(n)===cur?' checked':'')+' aria-label="Blason '+n+'"><span>'+crestImg(n)+'</span></label>').join('')+'</div>';form.prepend(fs);}
  form.querySelectorAll('.gs-k').forEach(l=>{const sp=l.querySelector('span');const v=l.querySelector('input')?.value;if(sp&&v&&!sp.dataset.gk){sp.dataset.gk='1';sp.innerHTML=seal(v);}});
  form.querySelectorAll('.is-patterns .gs-opt').forEach(l=>{const v=l.querySelector('input')?.value,sm=l.querySelector('small');if(PAT_LABEL[v]&&sm)sm.textContent=PAT_LABEL[v];});
  const lg=[...form.querySelectorAll('legend')].find(x=>/Sceau/.test(x.textContent));if(lg)lg.textContent='Emblème du clan';
  const p=ed.querySelector('.gs-preview');if(p){const k=form.querySelector('input[name=kanji]:checked')?.value,c=form.querySelector('input[name=crest]:checked')?.value||cur;
   const pk=p.querySelector('.gs-preview-k');if(pk&&(pk.dataset.c!==c||!pk.querySelector('.gk-crest'))){pk.dataset.c=c;pk.innerHTML=crestImg(c);}
   let big=p.querySelector('.gk-preview-seal');if(!big){big=document.createElement('i');big.className='gk-preview-seal';big.setAttribute('aria-hidden','true');p.append(big);}if(k)big.style.setProperty('--seal','url('+sealSrc(k)+')');}
 }
 document.addEventListener('change',e=>{if(e.target.closest?.('[data-gs-form]'))requestAnimationFrame(()=>{const r=document.getElementById('viewRoot');if(r)editor(r);r?.querySelectorAll('.gk-crest-opt').forEach(l=>l.classList.toggle('is-on',!!l.querySelector('input')?.checked));});});

 
 function camp(root){const hd=root.querySelector('section.gd .gd-camp');const g=guildUI?.data?.guild;const st=g?.style&&typeof normalizeGuildStyle==='function'?normalizeGuildStyle(g.style):null;
  if(hd&&st){let band=hd.querySelector(':scope>.gk-camp-band');const key=[st.banner,st.pattern,st.accent,st.kanji].join('|');if(!band){band=document.createElement('div');band.className='gk-camp-band';band.setAttribute('aria-hidden','true');hd.append(band);}if(band.dataset.k!==key){band.dataset.k=key;band.dataset.gsBanner=st.banner;band.dataset.gsPattern=st.pattern;band.style.setProperty('--gs',st.accent);band.innerHTML=seal(st.kanji,'gk-band-seal');}}
 root.querySelectorAll('.gs-nobori-k').forEach(k=>{if(k.dataset.gk)return;k.dataset.gk='1';const v=k.textContent.trim();k.textContent='';k.style.setProperty('--seal','url('+sealSrc(v)+')');k.classList.add('gk-seal-badge');});}

 
 function podium(root){root.querySelectorAll('.gd-ranks').forEach(ol=>ol.classList.add('gk-podium-on'));}

 document.addEventListener('click',e=>{const b=e.target.closest?.('#viewRoot [data-gv5-tab="home"]');if(!b||b.closest('.gv5-tabs'))return;e.preventDefault();e.stopImmediatePropagation();if(typeof gv5!=='undefined'){gv5.tab='home';gv5.kick='';}if(typeof renderGuilds==='function')renderGuilds();window.scrollTo?.({top:0,behavior:'smooth'});},true);
 let q=false;
 function scan(){patchRender();patchAction();createDialog();const r=document.getElementById('viewRoot');if(!r)return;editor(r);camp(r);podium(r);}
 
 
 function preload(){['nuit','sakura','volcan','abysses','tempete','jade','aube','neon','lune','neige'].forEach(b=>{const i=new Image();i.decoding='async';i.src='assets/guild/band-'+b+'.webp';});}
 let lastG=null;function recheck(){[150,500,1200,2500].forEach(t=>setTimeout(()=>{const r=document.getElementById('viewRoot');if(r)camp(r);},t));}
 function boot(){scan();setTimeout(preload,1500);
  setInterval(()=>{let g=null;try{g=guildUI?.data?.guild;}catch(_){}const k=g?(g.id||g.name)+'|'+JSON.stringify(g.style||{}):'';const on=!!document.querySelector('#viewRoot section.gd .gd-camp');if(on&&(k!==lastG||!document.querySelector('#viewRoot .gd-camp>.gk-camp-band'))){lastG=k;recheck();}if(!on)lastG=null;},400);if(typeof view!=='undefined'&&view==='guilds'&&typeof renderGuilds==='function')renderGuilds();
  new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;scan();});}).observe(document.body,{childList:true,subtree:true});}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-skin2.js");}
/* evo-aura.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const TOP=['Secret','Transcendant','Exclusive'];
 const plain=t=>t.replace(/[ōŌūŪāĀēĒīĪ]/g,c=>({ō:'o',Ō:'O',ū:'u',Ū:'U',ā:'a',Ā:'A',ē:'e',Ē:'E',ī:'i',Ī:'I'}[c]));
 function tops(){try{return TOP.map(r=>String(rarityColors[r]||'').toLowerCase()).filter(Boolean);}catch(_){return [];}}
 function fixText(el){for(const n of el.childNodes){if(n.nodeType===3){if(/[ōŌūŪāĀēĒīĪ]/.test(n.nodeValue))n.nodeValue=plain(n.nodeValue);}else if(n.nodeType===1&&!/^(INPUT|TEXTAREA)$/.test(n.tagName))fixText(n);}}
 function scan(){const p=document.querySelector('#viewRoot section.evo-page');if(!p)return;const t=tops();
  p.querySelectorAll('.ev4-row').forEach(r=>{const c=(r.style.getPropertyValue('--r')||'').trim().toLowerCase();const lr=t.includes(c);r.classList.toggle('evx-lr',lr);r.classList.toggle('evx-ur',!lr);});
  p.querySelectorAll('.ev4-row-copy b,.ev4-row-copy small,h1,h2,h3,.ev5-slot figcaption,.ev5-slot b,.ev5-slot strong').forEach(fixText);}
 let q=false;
 function boot(){const r=document.getElementById('viewRoot');if(!r)return;scan();new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;scan();});}).observe(r,{childList:true,subtree:true,characterData:true});}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evo-aura.js");}
/* duel-skin.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const art=c=>{try{return typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image;}catch{return c?.image;}};
 const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
 function paint(){const d=document.getElementById('duelDialog');if(!d?.open)return;
  d.querySelectorAll('.duel-wait').forEach(w=>{const ico=w.firstElementChild;if(ico&&ico.tagName==='SPAN'&&!ico.classList.contains('dk-ico')){ico.classList.add('dk-ico');ico.innerHTML='<img src="assets/ui/ico-swords.webp" alt="" draggable="false">';}
   if(w.querySelector('.dk-squad')||w.classList.contains('unranked-search'))return;
   let t=[];try{t=typeof storyAvailableTeam==='function'?storyAvailableTeam():[];}catch{}
   if(!t.length)return;const h=w.querySelector('h3');if(!h)return;
   const s=document.createElement('div');s.className='dk-squad';s.setAttribute('aria-hidden','true');
   s.innerHTML=t.slice(0,3).map((c,i)=>'<span style="--i:'+i+'"><img src="'+esc(art(c))+'" alt="" loading="lazy" draggable="false"><b>'+esc(String(c.name||'').split(/[\s(]/)[0])+'</b></span>').join('');
   w.querySelector('.unranked-rules')?.after(s);});}
 let q=false;function boot(){new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;paint();});}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duel-skin.js");}
/* patch-notes.js */
globalThis.__yuroSkip=0;
const PATCH_NOTES=[
 {v:'3.0',date:'Décembre 2026',title:'Refonte de YURO',sub:'Nouvelles LR, événement Yuro avec MINO, mode Abysse, modules, poudre et éclats d’étoile, passe de combat',cards:['Kokushibo','Roy Mustang','Ishtar'],sections:[
  {t:'Nouvelles LR',ico:'ico-star-gold',items:[
   'Kokushibo (Ombre), Roy Mustang (Feu), Ishtar (Lumière), Hisoka (Plante), Benimaru (Feu) et Higuruma (Plante) passent en LR.',
   'Kirito et Asuna arrivent en LR, exclusifs au passe de combat.']},
  {t:'Événement Yuro : MINO',ico:'ico-friend',items:[
   'Événement Yuro à durée limitée avec MINO : entre le code MINO dans Événement · Événement Yuro pour gagner 100 000 KI et son titre exclusif (une fois par compte).']},
  {t:'Mode Abysse',ico:'ico-atk3',items:[
   'Nouveau mode de boss : Ulquiorra ouvre l’Abysse, deux boss restent secrets.',
   '1 ticket d’Abysse = 1 essai. Les tickets se gagnent dans les Raids et à la boutique du Château.']},
  {t:'Modules, poudre et éclats d’étoile',ico:'ico-copies',items:[
   '50 poudres fabriquent un module : PV +13 %, ATQ +13 %, Vitesse +25 % ou Crit +25 %, deux par perso.',
   '10 éclats d’étoile = 1 étoile d’éveil. Éclats en Story Difficile et Cauchemar, poudre dans les Raids.']},
  {t:'Passe de combat',ico:'ico-quest',items:[
   'Saison 1 « Ascension Virtuelle » du 1er décembre au 1er janvier, Voie libre et Voie premium, missions du jour, de la semaine et de la saison.']},
  {t:'Et aussi',ico:'ico-refresh',items:[
   'Story et Raids en carte de chapitre, avec les difficultés Normal, Difficile et Cauchemar.',
   'Vitesse et Crit sur chaque carte : l’ordre des tours suit la vitesse.',
   'Types de combat des LR : +30 % contre un type faible.',
   'Château de nouveau infini, avec sa monnaie et sa boutique de saison.',
   'Ranked refait, et l’assist de la Squad jouable en combat classé.',
   'Nouvelle révélation des LR « Brisure ».']}]},
 {v:'2.1',date:'15 novembre 2026',title:'Nouvelle DA',sub:'Nouvelle interface, plus de 2 000 nouvelles cartes et de nouveaux personnages',cards:['Shigaraki','Itachi','Shanks'],sections:[
  {t:'Nouvelle interface',ico:'ico-star-gold',items:[
   'Tout le site passe en verre dépoli : accueil, Histoire, Raid, Salle du temps, Château, Ranked, Guildes, Amis, Profil, Classements, Marché, Évolution et Quêtes.',
   'Histoire, Raid et Squad en plein écran, avec toutes les infos visibles.',
   'Nouveaux emblèmes pour les 7 rangs de Ranked.',
   'Nouvel écran de victoire, et des barres de vie toujours à jour.',
   'Nouvelle révélation des LR façon planche de manga.',
   'Raretés en couleur dans la Collection et le Marché.',
   'Le jeu est disponible en anglais, en espagnol et en allemand.']},
  {t:'Nouvelles cartes',ico:'ico-copies',items:[
   'Plus de 2 000 nouvelles cartes et plus de 300 nouvelles séries : Kaguya-sama, Assassination Classroom, Bakemonogatari, Danganronpa, Soul Eater…',
   'Plus de 80 raretés revues.']},
  {t:'Nouveaux personnages et techniques',ico:'ico-atk3',items:[
   'Shigaraki (Transcendant) : une carte gris cendre qui se désagrège.',
   'Itachi (LR) · GENJUTSU : paralyse toute l’équipe adverse 1 tour et inflige 60 % de son attaque.',
   'Hashirama (LR) · SENPO MOKUTON : une statue de bois frappe 4 fois à 40 %.',
   'Pucci (Made In Heaven) (LR) · MADE IN HEAVEN : paralyse tous les adversaires puis frappe 2 cibles à 110 %. Pucci (C-MOON) arrive en UR.',
   'Shanks (LR) · KAMUSARI : 150 % de son attaque, et le Haki des rois paralyse les adversaires qui ont moins de PV que lui.',
   'Yami Sukehiro (LR) · DIMENSION SLASH : dès le tour 3, 180 % sur la cible.',
   'Frieren (Black Hole) (LR) : les 2 premiers coups qu’elle reçoit font 50 %, et BLACK HOLE renvoie toutes les attaques jusqu’à son prochain tour.',
   'Seiichi Samura passe LR (Healer) : SUZAKU soigne toute l’équipe de 30 %, ses attaques sont inesquivables et il revient une fois par combat avec 50 % de ses PV.',
   'Axel Blaze · TORNADE DE FEU : 150 %, 225 % sur une cible qui brûle, et passif Brûlure.',
   'Black Freezer · ORBE DE DESTRUCTION : 160 % de son attaque.',
   'Boros (LR) et son évolution Boros Second Form : Canon sur toute l’équipe, régénération et résurrection METEORIC BURST.']},
  {t:'Raid 10 « Vaisseau Spatial »',ico:'ico-star',items:[
   'Nouveau raid One-Punch Man.',
   'Il peut faire tomber l’Œil de Boros, l’objet qui fait évoluer Boros en Boros Second Form.']},
  {t:'Combat',ico:'ico-swords',items:[
   'Nouveau mode Non classé : affronte un vrai joueur au hasard, sans Elo ni ki en jeu.',
   '×2 et Auto Play se débloquent après ta première victoire sur un niveau d’Histoire ou de Raid.',
   'Les techniques sont réservées aux cartes UR et plus.']},
  {t:'Équilibrage',ico:'ico-shield',items:[
   'Garp : GALAXY IMPACT passe de 150 % à 200 % de l’attaque.',
   'Eren (Titan) : le malus de dégâts infligés passe de −15 % à −5 %, et il garde son look Titan jusqu’à la fin du combat.']},
  {t:'Prestige',ico:'ico-star-gold',items:[
   'Une nouvelle monnaie rare, qui se mérite et ne s’achète pas.',
   'Tu en gagnes avec ton rang Ranked du mois, en complétant un univers, en recyclant tes doublons LR et Transcendant, ou en passant des paliers de collection.',
   'Le booster Prestige donne 3 cartes UR ou LR au bord doré.']},
  {t:'Quêtes',ico:'ico-quest',items:[
   'Guide du débutant pas à pas, avec une LR au bout : Guts.',
   'Histoire, Raid, Salle du temps et Ranked comptent chacun pour leurs propres quêtes ; la revente ne compte plus.',
   'Quêtes express, du jour et de la semaine revues, avec des boosters Multivers et Éclipse à gagner.',
   'Paliers légendaires : une LR à gagner au bout de chaque mode (Histoire, Raid, Salle du temps, Château, Boosters, Revente).']},
  {t:'Social',ico:'ico-friend',items:[
   'Échanges entre amis : propose un échange depuis ta liste d’amis (toujours une carte contre une carte).',
   'Guildes : 6 blasons, décors, bandeaux de clan et devise à choisir.',
   'Le top 3 du Ranked et du Château gagne un titre d’honneur.']},
  {t:'Et aussi',ico:'ico-refresh',items:[
   'Boosters Shōnen, Shōjo et Isekai.',
   'Mini-jeu Blind test openings, qui rapporte du ki.',
   'Squad : enregistre plusieurs équipes.',
   'Bouton « Rouvrir » à la fin d’un booster.',
   'Une annonce expirée te rend ta carte avec ses étoiles.',
   'Tu peux supprimer ton compte depuis ton profil.']},
  {t:'Bientôt',ico:'ico-lock2',items:[
   'Le Labyrinthe arrive à la prochaine mise à jour !']}]},
 {v:'2.0.1',date:'10 novembre 2026',title:'Stabilité',sub:'Corrections et confort',cards:['Alucard'],sections:[
  {t:'Corrections',ico:'ico-shield',items:[
   'Un seul combat à la fois par compte, tous appareils confondus.',
   'Le Marché affiche toutes les annonces actives.',
   'Un échange annulé rend la carte avec ses étoiles.',
   'Alucard ne vole plus de PV quand son attaque est esquivée.']},
  {t:'Halloween',ico:'ico-star-gold',items:[
   'Rejouer rapporte 50 bonbons en Normal et 120 en Cauchemar.']}]},
 {v:'2.0',date:'Novembre 2026',title:'L’ère du Prestige',sub:'Le Prestige arrive sur YURO',cards:[],sections:[
  {t:'Nouveautés',ico:'ico-star-gold',items:[
   'Le Prestige et son booster au bord doré.',
   'Mini-jeux et cagnotte.']}]},
 {v:'Halloween',date:'21 octobre 2026',title:'Les invités de minuit',sub:'L’événement d’Halloween',cards:[],sections:[
  {t:'Événement',ico:'ico-star-gold',items:[
   'Événement Halloween avec Alucard en Normal et en Cauchemar.',
   'Souhaits, révélations et thème noir.']}]}];
if(!globalThis.__yuroSkip)try{(()=>{
 const KEY='yuro-patch-seen';
 const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
 const seen=()=>{try{return localStorage.getItem(KEY);}catch(_){return null;}};
 const markSeen=()=>{try{localStorage.setItem(KEY,PATCH_NOTES[0].v);}catch(_){}document.getElementById('patchNotesButton')?.classList.remove('has-new');};
 function cardArt(name){try{const list=(typeof cards!=='undefined'?cards:[]).filter(c=>String(c.name||'').toLowerCase().startsWith(name.toLowerCase()));if(!list.length)return '';const R=['Commun','Rare','Épique','Légendaire','Mythique','Secret','Exclusive','Transcendant'];const c=list.sort((a,b)=>R.indexOf(b.rarity)-R.indexOf(a.rarity))[0];return typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image;}catch(_){return '';}}
 let sel=0;
 function html(){const n=PATCH_NOTES[sel],isNew=sel===0;
  const arts=(n.cards||[]).map(cardArt).filter(Boolean).slice(0,3);
  return `<header class="pn-top"><img class="pn-top-logo" src="/assets/yuro-mark.svg" alt="" aria-hidden="true"><h2 id="pnTitle">Patch notes</h2><button type="button" class="pn-x" data-pn-close aria-label="Fermer les patch notes">×</button></header>
  <div class="pn-body">
   <nav class="pn-list" aria-label="Versions">${PATCH_NOTES.map((p,i)=>`<button type="button" data-pn="${i}" aria-current="${i===sel?'true':'false'}" class="${i===0?'is-latest':''}"><b>${esc(p.v)}</b><span>${esc(p.title)}</span><small>${esc(p.date)}</small>${i===0?'<em>Nouveau</em>':''}</button>`).join('')}</nav>
   <article class="pn-main${isNew?' is-new':''}" aria-labelledby="pnV">
    <div class="pn-hero">${arts.length?`<div class="pn-arts">${arts.map((a,i)=>`<img src="${esc(a)}" alt="" style="--i:${i}" loading="lazy" draggable="false" onerror="this.remove()">`).join('')}</div>`:''}
     <div class="pn-hero-txt">${isNew?'<span class="pn-badge">Dernière version</span>':''}<p class="pn-ver">Version ${esc(n.v)} · ${esc(n.date)}</p><h3 id="pnV">${esc(n.title)}</h3><p class="pn-sub">${esc(n.sub||'')}</p></div></div>
    <div class="pn-sections">${n.sections.map((s,si)=>`<section class="pn-sec"><h4><em aria-hidden="true">${String(si+1).padStart(2,"0")}</em>${esc(s.t)}</h4><ul>${s.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div>
   </article>
  </div>`;}
 function render(){const d=document.getElementById('patchNotesDialog');if(d)d.innerHTML=html();}
 function open(i=0){sel=i;let d=document.getElementById('patchNotesDialog');if(!d){d=document.createElement('dialog');d.id='patchNotesDialog';d.className='pn-dialog';d.setAttribute('aria-labelledby','pnTitle');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d)d.close();});}
  render();if(!d.open)d.showModal();markSeen();}
 globalThis.openPatchNotes=open;
 document.addEventListener('click',e=>{
  if(e.target.closest?.('#patchNotesButton')){e.preventDefault();open(0);return;}
  const d=document.getElementById('patchNotesDialog');if(!d?.open)return;
  if(e.target.closest('[data-pn-close]')){d.close();return;}
  const b=e.target.closest('[data-pn]');if(b){sel=Number(b.dataset.pn)||0;render();d.querySelector('.pn-main')?.scrollTo?.(0,0);d.querySelector(`[data-pn="${sel}"]`)?.focus();}});
 function mount(){const profile=document.querySelector('.topbar .profile');if(!profile||document.getElementById('patchNotesButton'))return;
  const b=document.createElement('button');b.type='button';b.id='patchNotesButton';b.className='pn-button'+(seen()!==PATCH_NOTES[0].v?' has-new':'');b.setAttribute('aria-label','Update log, version '+PATCH_NOTES[0].v);
  b.title='Update log';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.3 6.2 6.2 2.3-6.2 2.3L12 19.5l-2.3-6.2L3.5 11l6.2-2.3z" fill="currentColor"/><path d="M19 15.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z" fill="currentColor" opacity=".7"/></svg><span>v'+PATCH_NOTES[0].v+'</span><i aria-hidden="true"></i>';profile.before(b);}
 function boot(){mount();new MutationObserver(()=>mount()).observe(document.body,{childList:true,subtree:false});setTimeout(mount,800);setTimeout(mount,2500);}
 if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"patch-notes.js");}
/* boards-unified.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 const fmt=n=>Number(n||0).toLocaleString('fr-FR');
 const METAL={1:['金','Or'],2:['銀','Argent'],3:['銅','Bronze']};
 const plaque=(kind,rank)=>{try{return typeof globalThis.yuroHonorPlaque==='function'?globalThis.yuroHonorPlaque(kind,rank,'sm'):'';}catch{return '';}};
 const place=r=>r+(r===1?'re':'e')+' place';
 
 
 const shortVal=v=>String(v||'').replace(/<b>([0-9\s  .,]+)<\/b>/,(m,x)=>{const n=Number(x.replace(/[^0-9]/g,''));return n>=1e4&&typeof globalThis.yuroShortNumber==='function'?`<b title="${x.trim()}">${globalThis.yuroShortNumber(n)}</b>`:m;});
 function podiumHTML(list,kind){
  const slot=rank=>{const p=list.find(x=>x.rank===rank),[k,metal]=METAL[rank];
   if(!p)return `<li class="bz-banner is-${rank} is-empty"><span class="bz-stamp" aria-hidden="true">${k}</span><span class="bz-av"><span class="yav"><span>?</span></span></span><strong class="bz-name">Place libre</strong><span class="bz-val"><b>—</b></span><span class="bz-place">${rank}</span></li>`;
   return `<li class="bz-banner is-${rank}${p.mine?' is-me':''}${p.link?' is-link':''}"${p.link||''}><span class="bz-stamp" title="${metal}" aria-hidden="true">${k}</span><span class="bz-av">${p.av}</span><strong class="bz-name" title="${esc(p.name)}">${esc(p.name)}</strong>${p.mine?'<em class="bz-me">Toi</em>':''}${kind==='tower'||kind==='ranked'?'':plaque(kind,rank) }${shortVal(p.val)}<small class="bz-sub">${p.sub}</small><span class="bz-place" aria-label="${place(rank)}">${rank}</span></li>`;};
  return `<ol class="bz-podium" aria-label="Podium">${slot(2)}${slot(1)}${slot(3)}</ol>`;}
 function rowHTML(p,i){return `<li class="bz-row${p.mine?' is-me':''}${p.link?' is-link':''}" style="--i:${Math.min(i,12)}"${p.link||''}><span class="bz-rank">${String(p.rank).padStart(2,'0')}</span><span class="bz-av">${p.av}</span><span class="bz-who"><strong title="${esc(p.name)}"><span>${esc(p.name)}</span>${p.mine?'<em class="bz-me">Toi</em>':''}</strong><small>${p.sub}</small></span>${p.val}</li>`;}
 function ledgerHTML(list,fine){const rest=list.filter(p=>p.rank>3);if(!rest.length)return '';
  return `<section class="bz-ledger" aria-label="Le registre"><header class="bz-ledger-head"><h2 class="bz-h"><b aria-hidden="true">録</b>Le registre</h2><span class="bz-fine">${fine}</span></header><ol class="bz-list">${rest.map(rowHTML).join('')}</ol></section>`;}
 function mineHTML(me,list,label){if(!me||list.some(p=>p.mine))return '';
  return `<section class="bz-ledger bz-mine" aria-label="Ta place"><header class="bz-ledger-head"><h2 class="bz-h"><b aria-hidden="true">己</b>Ta place</h2><span class="bz-fine">${label}</span></header><ol class="bz-list">${rowHTML(me,0)}</ol></section>`;}

 
 function rankedEntry(p){const r=typeof rankedRank==='function'?rankedRank(p.elo):{label:''},link=p.pid&&!p.mine?` data-lb-player="${esc(p.pid)}" role="button" tabindex="0" aria-label="Voir le profil de ${esc(p.name)}"`:'';
  const av=typeof rankedAvatarHTML==='function'?rankedAvatarHTML(p):'<span class="yav"><span>'+esc(String(p.name||'?').charAt(0))+'</span></span>';
  return {rank:p.position,name:p.name,mine:!!p.mine,link,av,val:`<span class="bz-val"><b>${fmt(p.elo)}</b><small>Elo</small></span>`,sub:`${esc(r.label||'')} · ${fmt(p.wins)} V`};}
 function rankedBoardHTML(){const s=rankedStandingsUI,d=s.data,players=(d?.players||[]).map(rankedEntry),me=d?.me?rankedEntry(d.me):null;
  const status=s.loading&&!players.length?'Chargement…':s.error?'Classement indisponible':d?.preview?'Aperçu local':(d?fmt(d.total):'—')+' joueurs classés';
  let body;
  if(s.error&&!players.length)body=`<div class="bz-empty is-error" role="alert"><b aria-hidden="true">番</b><h3>Le classement n’a pas pu être affiché.</h3><p>${esc(s.error)}</p><button type="button" class="bz-btn is-primary" data-ranked-board-refresh ${s.loading?'disabled':''}>Réessayer</button></div>`;
  else if(!players.length)body=`<div class="bz-empty"><b aria-hidden="true">戦</b><h3>${s.loading?'Chargement des champions…':'Le premier nom peut être le tien.'}</h3><p>Termine un combat Ranked pour entrer dans le classement.</p><button type="button" class="bz-btn is-primary" data-ranked-tab="arena">Entrer dans l’arène →</button></div>`;
  else body=podiumHTML(players,'ranked')+mineHTML(me,players,me&&me.rank<=50?'Tu es dans le top 50':'Le top 50 n’est plus loin')+ledgerHTML(players,'Elo, puis victoires');
  return `<section class="bz is-ranked"><header class="bz-sign"><span class="bz-seal" aria-hidden="true">番</span><div class="bz-id"><h1 class="bz-title">Classement Ranked</h1><p>Les meilleurs joueurs de l’arène, classés par Elo puis par victoires.</p></div><div class="bz-side"><span class="bz-pill${s.loading&&players.length?' is-busy':''}" role="status">${esc(status)}</span><button type="button" class="bz-btn is-ghost is-sm" data-ranked-board-refresh ${s.loading?'disabled aria-busy="true"':''}>↻ Actualiser</button></div></header>${s.error&&players.length?`<p class="bz-warn" role="alert">${esc(s.error)}</p>`:''}${body}${players.length?'<p class="bz-fine bz-foot">Seuls les joueurs ayant terminé au moins un match apparaissent. Top 50, statistiques validées par le serveur.</p>':''}</section>`;}
 function installRanked(){if(typeof rankedStandingsHTML!=='function'||rankedStandingsHTML.__bz)return;rankedStandingsHTML=rankedBoardHTML;rankedStandingsHTML.__bz=true;rankedStandingsHTML.__hn=true;}

 
 function towerBoardHTML(){const d=typeof infinityUI!=='undefined'?infinityUI.data:null,raw=(d?.players||[]).slice(0,10);
  const name=p=>{try{return typeof infinityPlayerProfile==='function'?infinityPlayerProfile(p).name:p.name;}catch{return p.name;}};
  
  const av=p=>{try{const pr=typeof infinityPlayerProfile==='function'?infinityPlayerProfile(p):p;if(typeof yuroAvatarHTML==='function')return yuroAvatarHTML(pr.name,pr.avatar,'yav',p.frame);return typeof infinityPlayerAvatarHTML==='function'?infinityPlayerAvatarHTML(p):'';}catch{return '';}};
  const list=raw.map(p=>({rank:p.rank,name:name(p),mine:!!p.mine,link:'',av:av(p),val:`<span class="bz-val"><b>${fmt(p.best)}</b><small>ch.</small></span>`,sub:'Chambre '+fmt(p.best)}));
  const loading=typeof infinityUI!=='undefined'&&infinityUI.loading;
  const body=list.length?podiumHTML(list,'tower')+ledgerHTML(list,'Plus haute chambre vaincue'):`<div class="bz-empty"><b aria-hidden="true">塔</b><h3>${loading?'Chargement du classement…':'Le trône est encore libre.'}</h3><p>Gravis la première chambre pour entrer dans le classement.</p></div>`;
  let reward='';try{reward=typeof infinityRewardHTML==='function'?infinityRewardHTML():'';}catch{}
  return `<aside class="infinity-panel infinity-ladder bz-host" id="infinity-ladder"><section class="bz is-tower"><header class="bz-sign"><span class="bz-seal" aria-hidden="true">塔</span><div class="bz-id"><h1 class="bz-title">Classement de saison</h1><p>La plus haute chambre vaincue compte. À égalité, le premier à l’avoir atteinte passe devant.</p></div><div class="bz-side"><button type="button" class="bz-btn is-ghost is-sm" data-infinity-refresh aria-label="Actualiser le classement" ${loading?'disabled':''}>↻ Actualiser</button></div></header>${body}</section>${reward}${d?.awards?.length?`<h3>Récompenses distribuées</h3>${d.awards.map(w=>`<p>${esc(w.name)}, ${w.rank}<sup>e</sup></p>`).join('')}`:''}</aside>`;}
 function installTower(){if(typeof infinityLadderHTML!=='function'||infinityLadderHTML.__bz)return;infinityLadderHTML=towerBoardHTML;infinityLadderHTML.__bz=true;}

 const install=()=>{installRanked();installTower();};
 install();document.addEventListener('DOMContentLoaded',()=>{install();try{if(typeof view!=='undefined'&&view==='combat'&&typeof renderRanked==='function'&&typeof storyMode!=='undefined'&&storyMode==='ranked'){rankedUI.signature='';renderRanked();}}catch{}});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"boards-unified.js");}
/* rank-rewards-rules.js */
globalThis.__yuroSkip=0;
const rankRewardTiers={
 tower:[
  {from:1,to:1,ki:100000,multivers:25,eclipse:8,title:''},
  {from:2,to:2,ki:85000,multivers:20,eclipse:6,title:''},
  {from:3,to:3,ki:75000,multivers:16,eclipse:5,title:''},
  {from:4,to:5,ki:65000,multivers:12,eclipse:4,title:''},
  {from:6,to:10,ki:55000,multivers:10,eclipse:3,title:''},
  {from:11,to:20,ki:45000,multivers:8,eclipse:2,title:''},
  {from:21,to:35,ki:37000,multivers:6,eclipse:1,title:''},
  {from:36,to:50,ki:30000,multivers:4,eclipse:1,title:''},
  {from:51,to:75,ki:24000,multivers:3,eclipse:0,title:''},
  {from:76,to:100,ki:20000,multivers:2,eclipse:0,title:''}],
 ranked:[ 
  {from:1,to:1,ki:50000,multivers:25,eclipse:8,title:''},
  {from:2,to:2,ki:40000,multivers:20,eclipse:6,title:''},
  {from:3,to:3,ki:32000,multivers:16,eclipse:5,title:''},
  {from:4,to:5,ki:25000,multivers:12,eclipse:4,title:''},
  {from:6,to:10,ki:18000,multivers:10,eclipse:3,title:''},
  {from:11,to:20,ki:12000,multivers:8,eclipse:2,title:''},
  {from:21,to:30,ki:8000,multivers:6,eclipse:1,title:''}]};
const rankRewardLast=100;
function rankRewardEnd(board){const t=rankRewardTiers[board]||[];return t.length?t[t.length-1].to:0;}
function rankRewardTier(board,rank){return Number.isSafeInteger(rank)&&rank>=1&&rank<=rankRewardLast?(rankRewardTiers[board]||[]).find(t=>rank>=t.from&&rank<=t.to)||null:null;}
function rankRewardPlace(t){return t.from===t.to?(t.from===1?'1er':t.from+'e'):t.from+'e – '+t.to+'e';}
function rankRewardParts(t){if(!t)return [];const p=[];if(t.ki)p.push(t.ki.toLocaleString('fr-FR')+' ki');if(t.multivers)p.push(t.multivers+' booster'+(t.multivers>1?'s':'')+' Multivers');if(t.eclipse)p.push(t.eclipse+' booster'+(t.eclipse>1?'s':'')+' Éclipse');if(t.title)p.push('titre « '+t.title+' »');return p;}
/* rank-rewards.js */
globalThis.__yuroSkip=0;
function rankRewardsHTML(board,myRank){const tiers=rankRewardTiers[board]||[];if(!tiers.length)return '';const mine=rankRewardTier(board,myRank),end=rankRewardEnd(board),hasTitle=tiers.some(t=>t.title),n=v=>Number(v).toLocaleString('fr-FR');
 const val=(v,unit,cls)=>v?`<span class="rr-val ${cls}"><b>${n(v)}</b><small>${unit}</small></span>`:`<span class="rr-val ${cls} is-none"><b>—</b></span>`;
 const now=mine?`<p class="rr-now"><i aria-hidden="true">今</i><span><b>Si la saison finissait maintenant</b> · ${myRank===1?'1re':myRank+'e'} place<br>${escapeHTML(rankRewardParts(mine).join(' · '))}</span></p>`:Number.isSafeInteger(myRank)&&myRank>end?`<p class="rr-now is-out"><i aria-hidden="true">今</i><span>Tu es ${myRank}<sup>e</sup>. Entre dans le top ${end} pour gagner une récompense.</span></p>`:'';
 return `<details class="rank-rewards rr-${board}"${(board in rankRewardsOpen?rankRewardsOpen[board]:!!mine)?' open':''}><summary><span class="rr-seal" aria-hidden="true">賞</span><span class="rr-id"><b class="rr-title">Récompenses de fin de saison</b><small>Du 1er au ${end}e · ki et boosters dans ta boîte mail</small></span><span class="rr-pill">TOP ${end}</span></summary>${now}<div class="rr-head" aria-hidden="true"><span>Place</span><span>Ki</span><span>Multivers</span><span>Éclipse</span></div><ol class="rr-list">${tiers.map(t=>`<li class="rr-row${t===mine?' is-me':''}${t.to<=3?' is-top is-'+t.to:''}"><span class="rr-rank">${t.from===t.to?rankRewardPlace(t):t.from+'–'+t.to+'e'}</span>${val(t.ki,'ki','is-ki')}${val(t.multivers,'MV','is-mv')}${val(t.eclipse,'ÉC','is-ec')}${hasTitle&&t.title?`<span class="rr-tt">« ${escapeHTML(t.title)} »</span>`:''}</li>`).join('')}</ol><p class="rr-note">${board==='tower'?'Le top 3 reçoit aussi le trophée de saison.':'Le top 3 reçoit aussi sa plaque de saison.'} La récompense arrive dans la boîte mail dès la fin de la saison.</p></details>`;}
const rankRewardsOpen={};
if(!globalThis.__yuroSkip)try{document.addEventListener('toggle',e=>{const d=e.target;if(!d?.matches?.('details.rank-rewards'))return;const b=[...d.classList].find(c=>c.startsWith('rr-')&&c!=='rank-rewards');if(b)rankRewardsOpen[b.slice(3)]=d.open;},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rank-rewards.js");}
function rankRewardsWrap(base,add){const f=function(){const html=base.apply(this,arguments);try{return add(html);}catch{return html;}};f.__bz=base.__bz;f.__hn=base.__hn;f.__rr=true;return f;}
function rankRewardsInstall(){
 if(typeof infinityLadderHTML==='function'&&!infinityLadderHTML.__rr)infinityLadderHTML=rankRewardsWrap(infinityLadderHTML,html=>{const me=infinityUI.data?.me,rank=me?.best>0&&Number.isSafeInteger(me.rank)?me.rank:null;const table=rankRewardsHTML('tower',rank),bz=html.indexOf('<section class="bz is-tower"'),end=bz>=0?html.lastIndexOf('</section>'):-1; return end>bz&&bz>=0?html.slice(0,end)+table+html.slice(end):html.replace(/<\/aside>\s*$/,table+'</aside>');});
 if(typeof rankedStandingsHTML==='function'&&!rankedStandingsHTML.__rr)rankedStandingsHTML=rankRewardsWrap(rankedStandingsHTML,html=>{const me=rankedStandingsUI.data?.me,pos=Number.isSafeInteger(me?.position)?me.position:Number.isSafeInteger(me?.rank)?me.rank:null,table=rankRewardsHTML('ranked',pos);return html.includes('<p class="bz-fine bz-foot">')?html.replace('<p class="bz-fine bz-foot">',table+'<p class="bz-fine bz-foot">'):html.includes('<p class="ranked-standings-note">')?html.replace('<p class="ranked-standings-note">',table+'<p class="ranked-standings-note">'):html.replace(/<\/section>\s*$/,table+'</section>');});
}
if(!globalThis.__yuroSkip)try{rankRewardsInstall();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rank-rewards.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('DOMContentLoaded',()=>setTimeout(rankRewardsInstall,0));
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rank-rewards.js");}
/* duel-arena.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
if(typeof duelUI==='undefined'||typeof renderCombat!=='function'||typeof duelBattleHTML!=='function')return;
const MODE='friendduel',KEY='yuro-friend-duel',INVITE_MS=300000;
const A={opening:false,id:null,peer:null,peerName:'',sending:false,error:'',sig:'',intro:new Set(),cancelled:new Set(),notified:new Set(),booted:false};
const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const on=()=>typeof view!=='undefined'&&view==='combat'&&typeof storyMode!=='undefined'&&storyMode===MODE;
const current=()=>A.id?duelUI.list.find(d=>d.id===A.id)||null:null;
const friendly=d=>d&&!d.unranked&&d.kind!=='ranked';
const foeName=d=>d?d.names[1-d.side]:A.peerName||'ton ami';
const inviteLeft=d=>Math.max(0,INVITE_MS-(Date.now()-Date.parse(d.createdAt)));
const mmss=ms=>{const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
const remember=id=>{try{id?sessionStorage.setItem(KEY,id):sessionStorage.removeItem(KEY);}catch{}};
function friendByName(name){try{return (friendsUI.data?.friends||[]).find(f=>f.status==='accepted'&&f.name===name)||null;}catch{return null;}}
function peerId(d){return A.peer&&(!d||foeName(d)===A.peerName)?A.peer:friendByName(foeName(d))?.id||null;}


function busyReason(){
 try{if(typeof rankedUI!=='undefined'&&(rankedUI.data?.queue||rankedUI.data?.match?.status==='active'))return 'Termine ton combat Ranked ou annule ta recherche avant de lancer un duel.';}catch{}
 try{if(state.story?.battle&&!state.story.battle.result)return 'Termine ton combat en cours avant de lancer un duel.';}catch{}
 try{if(typeof infinityUI!=='undefined'&&infinityUI.data?.me?.battle&&!infinityUI.data.me.battle.result)return 'Termine ton combat du Château avant de lancer un duel.';}catch{}
 if(duelUI.queue)return 'Annule ta recherche Non classé avant de lancer un duel.';
 return '';}


async function open(id){
 const why=busyReason();if(why){notify(why);return false;}
 const dlg=document.getElementById('duelDialog');if(dlg?.open)dlg.close();
 if(A.id!==id){duelUI.active=0;duelUI.target=0;}
 A.id=id;A.sig='';A.error='';duelUI.id=id;duelUI.mode='friends';duelUI.signature='';remember(id);
 storyMode=MODE;try{sessionStorage.removeItem('yuro-combat-mode');}catch{}
 A.opening=true;try{if(view!=='combat')await switchView('combat');else renderCombat();}finally{A.opening=false;}
 scrollTo({top:0});duelUI.nextPollAt=0;return true;}
function cancelInvite(d,keepalive=false){if(!d||d.side!==0||d.status!=='pending'||A.cancelled.has(d.id))return Promise.resolve();A.cancelled.add(d.id);
 return fetch('/api/duels',{method:'POST',credentials:'same-origin',cache:'no-store',keepalive,headers:{'Content-Type':'application/json'},body:JSON.stringify({id:d.id,revision:d.revision,action:'cancel'})}).then(r=>r.json()).then(r=>{if(r.duel)duelUI.list=[r.duel,...duelUI.list.filter(x=>x.id!==r.duel.id)];}).catch(()=>{A.cancelled.delete(d.id);});}

function left(){const d=current();if(!A.id&&!A.sending)return;
 if(d?.status==='pending'&&d.side===0)cancelInvite(d);
 else if(d?.status==='active')notify('Ton duel contre '+foeName(d)+' continue : reprends-le depuis Amis ou ⚔ Duels.');
 if(duelUI.animating)duelFinishVisual();A.id=null;A.sending=false;duelUI.id=null;remember(null);if(storyMode===MODE)storyMode='home';}
async function leave(){left();storyMode='home';await switchView('friends');}


async function invite(peer){
 if(duelUI.busy||A.sending)return;
 const why=busyReason();if(why){notify(why);return;}
 if(storyAvailableTeam().length!==3){notify('Compose une Squad de 3 cartes pour défier un ami.');return;}
 const f=(()=>{try{return (friendsUI.data?.friends||[]).find(x=>x.id===peer);}catch{return null;}})();
 const name=f?.name||'ton ami';
  
 const live=duelUI.list.find(d=>friendly(d)&&duelLive(d)&&['pending','active'].includes(d.status)&&foeName(d)===name&&!(d.status==='pending'&&d.side===0&&!inviteLeft(d)));
 A.peer=peer;A.peerName=name;
 if(live){open(live.id);return;}
  
 await Promise.all(duelUI.list.filter(d=>friendly(d)&&d.status==='pending'&&d.side===0).map(d=>cancelInvite(d)));
 A.sending=true;A.error='';if(!await open(null)){A.sending=false;return;}
 duelUI.readVersion++;duelUI.busy=true;
 try{if(typeof flushCloudSave==='function')await flushCloudSave().catch(()=>{});
  const r=await duelApi({action:'invite',peer,team:duelSquad()});
  if(r.duel){duelUI.list=[r.duel,...duelUI.list.filter(x=>x.id!==r.duel.id)];if(on()&&A.sending){A.id=duelUI.id=r.duel.id;remember(r.duel.id);}else cancelInvite(r.duel);}}
 catch(e){A.error=e.message||'Défi impossible pour le moment.';}
 finally{duelUI.busy=false;A.sending=false;A.sig='';duelUI.nextPollAt=Date.now()+2000;paint();}}


function myName(){const d=current();if(d)return d.names[d.side];try{return discordAccount.user?.name||'Ta Squad';}catch{return 'Ta Squad';}}
const seal=(k,cls='')=>'<span class="da-seal '+cls+'" lang="ja" aria-hidden="true">'+k+'</span>';
function squadHTML(){return typeof rankedTeamHTML==='function'?rankedTeamHTML():'';}
function stage(kind,title,text,body,eyebrow){return '<section class="da-stage da-'+kind+'" aria-live="polite">'
 +'<p class="da-eyebrow">'+seal('友')+(eyebrow||'Duel entre amis')+'</p>'
 +'<div class="da-versus"><div class="da-side is-me"><span>Toi</span><b>'+esc(myName())+'</b></div>'
 +'<div class="da-radar'+(kind==='wait'||kind==='sending'?' is-live':'')+'" aria-hidden="true"><i></i><i></i><i></i><span lang="ja">対</span></div>'
 +'<div class="da-side is-foe"><span>Ton ami</span><b>'+esc(A.peerName||'…')+'</b></div></div>'
 +'<h1 class="da-title">'+title+'</h1><p class="da-text">'+text+'</p>'+body+'</section>';}
function waitHTML(d){
 if(A.error)return stage('error','Défi impossible',esc(A.error),'<div class="da-actions">'+(A.peer?'<button type="button" class="da-go" data-da-again>Réessayer</button>':'')+'<button type="button" class="da-ghost" data-da-leave>Retour aux amis</button></div>');
 if(!d)return stage('sending','Envoi du défi…','On prépare l’arène et on prévient '+esc(A.peerName)+'.','<div class="da-squad">'+squadHTML()+'</div>');
 A.peerName=foeName(d);
 if(d.side===1){const left=inviteLeft(d),ready=storyAvailableTeam().length===3;
  if(!left)return stage('end','Invitation expirée','Le défi de '+esc(foeName(d))+' n’est plus valable.',endButtons(d));
  return stage('incoming',esc(foeName(d))+' te défie !','Accepte pour entrer dans l’arène avec ta Squad actuelle. <small class="da-clock" data-da-clock>Expire dans '+mmss(left)+'</small>',
   '<div class="da-squad">'+squadHTML()+'</div><div class="da-actions">'+(ready?'<button type="button" class="da-go" data-duel-action="accept" '+(duelUI.busy?'disabled':'')+'>'+(duelUI.busy?'Entrée dans l’arène…':'Accepter avec ma Squad')+'</button>':'<button type="button" class="da-go" data-combat-mode="squad">Compléter ma Squad (3 cartes)</button>')+'<button type="button" class="da-ghost" data-da-decline '+(duelUI.busy?'disabled':'')+'>Refuser</button></div>'+(duelUI.error?'<p class="da-error" role="alert">'+esc(duelUI.error)+'</p>':''));}
 const left=inviteLeft(d);
 if(!left)return stage('end',esc(foeName(d))+' n’a pas répondu','L’invitation a expiré et a été annulée.',endButtons(d));
 return stage('wait','En attente de '+esc(foeName(d))+'…','Ton défi est envoyé. Le combat commence dès que ton ami accepte. Garde cet écran ouvert. <small class="da-clock" data-da-clock>L’invitation expire dans '+mmss(left)+'</small>',
  '<div class="da-squad">'+squadHTML()+'</div><div class="da-actions"><button type="button" class="da-cancel" data-da-cancel '+(duelUI.busy?'disabled':'')+'>Annuler le défi</button></div>');}
function endButtons(d){return '<div class="da-actions">'+(peerId(d)?'<button type="button" class="da-go" data-da-again>Défier à nouveau</button>':'')+'<button type="button" class="da-ghost" data-da-leave>Retour aux amis</button></div>';}
function closedHTML(d){const mine=(d.status==='cancelled'&&d.side===0)||(d.status==='declined'&&d.side===1);
 return stage('end',d.status==='declined'?(mine?'Défi refusé':esc(foeName(d))+' a refusé ton défi'):(mine?'Défi annulé':esc(foeName(d))+' a annulé son défi'),d.status==='declined'&&!mine?'Ce sera pour une prochaine fois.':'Aucun combat n’a été joué.',endButtons(d));}
function resultHTML(d){const b=d.battle,draw=b.winner==='draw',win=b.winner===d.side,quit=!b.last&&/Abandon/.test(String(b.log?.[b.log.length-1]||''));
 const why=quit?(win?esc(foeName(d))+' a abandonné le duel.':'Tu as abandonné le duel.'):'Un duel contre '+esc(foeName(d))+'.';
 return '<section class="story-end-screen '+(win?'won':'lost')+'"><div class="story-end-panel"><span class="ranked-eyebrow">DUEL ENTRE AMIS TERMINÉ</span><div class="story-result-trophy">'+storyResultEmblem(win)+'</div><h2>'+(draw?'ÉGALITÉ':win?'VICTOIRE':'DÉFAITE')+'</h2><p>'+why+'</p><p>Vos cartes sont conservées. Aucun ki n’est mis en jeu.</p><div class="story-result-buttons">'+(peerId(d)?'<button class="btn primary" data-da-again>Revanche</button>':'')+'<button class="btn '+(peerId(d)?'ghost':'primary')+'" data-da-leave>Retour aux amis</button></div></div></section>';}
const prevResult=duelResultHTML;duelResultHTML=function(d){return friendly(d)&&on()?resultHTML(d):prevResult.apply(this,arguments);};

function battleHTML(d){return '<div id="duelArenaRoot" class="ranked-battle-root duel-arena-root"><header class="ranked-live-heading"><span class="ranked-eyebrow">DUEL ENTRE AMIS · COMBAT EN DIRECT</span><b>'+esc(d.names[d.side])+' <em>VS</em> '+esc(foeName(d))+'</b><span>Pour l’honneur · ni ki ni Elo</span></header>'
 +duelBattleHTML(d,duelUI).replace('← Quitter le combat','← Quitter le duel')+'</div>';}

function paint(){if(!on())return;const root=document.getElementById('viewRoot');if(!root)return;const d=current();
 const fight=d&&['active','finished'].includes(d.status);
 const content=fight?battleHTML(d):d&&['declined','cancelled'].includes(d.status)?closedHTML(d):(d||A.sending||A.error)?waitHTML(d):stage('end','Duel introuvable','Ce duel n’existe plus.',endButtons(null));
 const html='<section class="combat-page ranked-page duel-page'+(fight?' is-fight':'')+'">'+(typeof infinityNavHTML==='function'?infinityNavHTML():'')+content+'</section>';
 if(html!==A.sig||!root.querySelector(':scope>.duel-page')){A.sig=html;root.innerHTML=html;if(fight){const r=document.getElementById('duelArenaRoot');duelBindBattle(r,d,duelUI,'duel');}}
 clocks();
  
 if(d?.status==='active'&&!A.intro.has(d.id)){A.intro.add(d.id);const fresh=Date.now()-Date.parse(d.updatedAt)<60000&&(d.battle?.round||1)<=1&&!d.battle?.last;if(fresh&&typeof globalThis.yuroRankedIntro==='function')try{globalThis.yuroRankedIntro({...d,kind:'friend'});}catch{}}}
function clocks(){const d=current(),c=document.querySelector('[data-da-clock]');if(!c||!d||d.status!=='pending')return;const left=inviteLeft(d);
 c.textContent=(d.side===0?'L’invitation expire dans ':'Expire dans ')+mmss(left);
 if(!left){if(d.side===0)cancelInvite(d);A.sig='';paint();}}


const prevRenderCombat=renderCombat;renderCombat=function(){if(storyMode===MODE){paint();return;}return prevRenderCombat.apply(this,arguments);};
const prevRenderDuel=renderDuel;renderDuel=function(){if(on())paint();if(document.getElementById('duelDialog')?.open)return prevRenderDuel.apply(this,arguments);};
duelUI.finishVisual=function(){duelFinishVisual();if(on()){A.sig='';paint();}};
const prevLoad=loadDuels;loadDuels=async function(){const r=await prevLoad.apply(this,arguments);
 try{if(on()&&A.id){const d=current();duelUI.nextPollAt=Math.min(duelUI.nextPollAt,Date.now()+(d&&['pending','active'].includes(d.status)?2000:15000)); if(r!=='unchanged')paint();}
   
  for(const d of duelUI.list)if(friendly(d)&&d.status==='pending'&&d.side===1&&inviteLeft(d)>0&&!A.notified.has(d.id)){A.notified.add(d.id);if(!(on()&&A.id===d.id))toast(d);}
   
  if(!A.booted){A.booted=true;let id=null;try{id=sessionStorage.getItem(KEY);}catch{}const d=id&&duelUI.list.find(x=>x.id===id);if(d?.status==='active'&&!on())open(d.id);else if(!d||d.status!=='active')remember(null);}}catch(e){console.warn('[duel-arena]',e);}
 return r;};
function toast(d){document.querySelector('.da-toast')?.remove();const t=document.createElement('div');t.className='da-toast';t.setAttribute('role','status');
 t.innerHTML=seal('友','is-small')+'<p><b>'+esc(foeName(d))+'</b> te défie en duel !</p><button type="button" class="da-go is-small" data-da-open="'+esc(d.id)+'">Voir</button><button type="button" class="da-x" aria-label="Fermer">×</button>';
 document.body.append(t);try{uiSound?.('skill');}catch{}setTimeout(()=>t.remove(),20000);}


function confirmQuit(){const d=current();if(!d||d.status!=='active')return leave();
 let dlg=document.getElementById('duelQuitDialog');if(!dlg){dlg=document.createElement('dialog');dlg.id='duelQuitDialog';dlg.className='ranked-confirm-dialog';dlg.setAttribute('aria-labelledby','duelQuitTitle');
  dlg.addEventListener('close',async()=>{if(dlg.returnValue!=='abandon')return;const x=current();if(!x||x.status!=='active')return;duelFinishVisual();duelUI.id=x.id;await duelSend('abandon');});document.body.append(dlg);}
 dlg.innerHTML='<form method="dialog"><span class="ranked-eyebrow">DUEL ENTRE AMIS</span><h2 id="duelQuitTitle">Quitter le duel ?</h2><p>Le duel se termine tout de suite : défaite pour toi, victoire pour '+esc(foeName(d))+'. Tes cartes sont conservées.</p><div><button class="btn ghost" value="cancel" autofocus>Continuer le combat</button><button class="btn primary" value="abandon">Abandonner et quitter</button></div></form>';
 dlg.returnValue='cancel';dlg.showModal();}

document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||b.disabled)return;
 if(b.dataset.friendDuel){e.preventDefault();e.stopImmediatePropagation();invite(b.dataset.friendDuel);return;}
 if(b.dataset.daOpen){e.preventDefault();b.closest('.da-toast')?.remove();open(b.dataset.daOpen);return;}
 if(b.classList.contains('da-x')){b.closest('.da-toast')?.remove();return;}
 if(b.dataset.duelOpen){const d=duelUI.list.find(x=>x.id===b.dataset.duelOpen);if(friendly(d)){e.preventDefault();e.stopImmediatePropagation();A.peer=null;A.peerName=foeName(d);open(d.id);}return;}
 if(!b.closest('#viewRoot>.duel-page'))return;
 const d=current();
 if(b.hasAttribute('data-da-leave')){e.preventDefault();leave();}
 else if(b.hasAttribute('data-da-again')){e.preventDefault();const p=peerId(d);if(p){A.id=null;A.error='';duelUI.id=null;invite(p);}}
 else if(b.hasAttribute('data-da-cancel')){e.preventDefault();if(d)cancelInvite(d).then(leave);else leave();}
 else if(b.hasAttribute('data-da-decline')){e.preventDefault();if(d){duelUI.id=d.id;duelSend('decline').then(leave);}}
 else if(b.hasAttribute('data-duel-surrender')||b.hasAttribute('data-duel-back')){e.preventDefault();e.stopImmediatePropagation();confirmQuit();}
},true);

setInterval(()=>{if(A.opening)return;if((A.id||A.sending)&&!on())left();else if(on())clocks();},1000);

addEventListener('pagehide',()=>{const d=current();if(d?.status==='pending'&&d.side===0)cancelInvite(d,true);});
globalThis.yuroFriendDuel={open,invite,leave};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duel-arena.js");}
/* ranked-v4.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
if(typeof rankedLobbyHTML!=='function'||typeof rankedRank!=='function')return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n||0).toLocaleString('fr-FR');
const tierTitle=n=>n.toLowerCase().replace(/(^|[\s'’])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/ D(?=['’])/g,' d').replace(/ De /g,' de '),roman=d=>['I','II','III'][d-1]||'',rankTitle=x=>tierTitle(x.name)+' '+roman(x.division);
const tierIndex=r=>Math.max(0,rankedRanks.findIndex(x=>x.name===r.name));
const emblem=r=>`assets/ranks/rank-${tierIndex(r)+1}.webp`;
const art=src=>typeof hostedArtUrl==='function'?hostedArtUrl(src):src;
const stars=c=>typeof cardStarCount==='function'?cardStarCount(c):0;
const live=()=>(typeof cloudIsLive==='function'&&cloudIsLive())||globalThis.yuroRankedPreview===true;


function bgImage(){return 'assets/combat-bg/common-chaos-ruin-city.webp';}

function progressHTML(r){const next=r.next===null?null:rankedRank(r.next),left=next?r.next-r.elo:0,wins=Math.ceil(left/20);
 return `<div class="rk4-prog${next?'':' is-max'}"><div class="rk4-bar" role="progressbar" aria-label="Progression vers le rang suivant" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r.progress}"><i style="--p:${r.progress/100}"></i></div>
  <p>${next?`<b>${left}</b> Elo avant <b>${esc(rankTitle(next))}</b> · environ ${wins} victoire${wins>1?'s':''}`:'Division la plus haute : garde ta place.'}</p></div>`;}
function statsHTML(p){const games=p.wins+p.losses+p.draws,rate=games?Math.round(p.wins/games*100):0;
 return `<dl class="rk4-stats"><div><dt>Victoires</dt><dd>${fmt(p.wins)}</dd></div><div><dt>Défaites</dt><dd>${fmt(p.losses)}</dd></div><div><dt>Égalités</dt><dd>${fmt(p.draws)}</dd></div><div class="is-rate"><dt>Réussite</dt><dd>${rate}<small>%</small></dd></div></dl>`;}

function squadHTML(locked){const team=storyAvailableTeam();
 const tile=i=>{const c=team[i];if(!c)return `<li><button type="button" class="rk4-tile is-empty" data-combat-mode="squad" ${locked?'disabled':''} aria-label="Compléter la Squad"><span>+</span></button></li>`;
  const n=stars(c),col=(typeof rarityColors!=='undefined'&&rarityColors[c.rarity])||'#e8433a';
  return `<li style="--r:${col}"><button type="button" class="rk4-tile card-open" data-card="${c.id}" aria-label="Voir ${esc(c.name)}"><img src="${esc(art(c.image))}" alt="" decoding="async"><b>${esc(String(c.name).replace(/\s*\(.*$/,''))}</b>${n?`<em aria-label="${n} étoile${n>1?'s':''}">${'<i></i>'.repeat(n)}</em>`:''}</button></li>`;};
 const id=state.story?.assist,a=Number.isInteger(id)&&state.qty?.[id]>0&&!(state.story.team||[]).includes(id)&&typeof cardById==='function'?cardById(id):null;
 const role=a&&typeof assistRoleOf==='function'?assistRoleOf(a):null,m=role&&typeof TECH_CATEGORIES!=='undefined'?TECH_CATEGORIES[role]:null;
 return `<section class="rk4-box rk4-squad" aria-labelledby="rk4SquadT"><header class="rk4-box-t"><h2 class="rk4-h" id="rk4SquadT"><span>Ta Squad</span><small>${team.length}/3 prêtes</small></h2><button type="button" class="rk4-mini" data-combat-mode="squad" ${locked?'disabled':''}>Modifier ›</button></header>
  <div class="rk4-squad-row"><ul class="rk4-team">${[0,1,2].map(tile).join('')}</ul>
  <button type="button" class="rk4-assist${a&&role?'':' is-empty'}" data-combat-mode="squad" style="--ac:${m?.color||'#ffd36a'}" ${locked?'disabled':''} aria-label="Assist">${a&&role?`<img class="rk4-assist-art" src="${esc(art(a.image))}" alt=""><span><small>Assist</small><b>${esc(String(a.name).replace(/\s*\(.*$/,''))}</b></span><img class="rk4-assist-role" src="assets/assist/${role}.webp" alt="${esc(m?.label||role)}">`:'<span><small>Assist</small><b>Aucun</b></span>'}</button></div></section>`;}

function topHTML(){const s=typeof rankedStandingsUI!=='undefined'?rankedStandingsUI:null,d=s?.data,players=(d?.players||[]).slice(0,5),me=d?.me;
 const row=p=>{const r=rankedRank(p.elo);return `<li class="${p.mine?'is-me ':''}${p.position<=3?'is-pod place-'+p.position:''}"><span class="rk4-pos">${p.position}</span><img src="${emblem(r)}" alt="${esc(rankTitle(r))}"><b>${esc(p.name)}</b><span class="rk4-elo">${fmt(p.elo)}<small> Elo</small></span></li>`;};
 return `<section class="rk4-top" aria-labelledby="rk4TopT"><h2 class="rk4-h" id="rk4TopT"><span>Haut du classement</span>${d?.total?`<small>${fmt(d.total)} classés</small>`:''}</h2>
  ${players.length?`<ol class="rk4-list">${players.map(row).join('')}${me&&!players.some(p=>p.mine)?row(me):''}</ol>`:`<p class="rk4-empty">${s?.loading||!d?'Chargement du classement…':'Personne n’est encore classé : la première place est libre.'}</p>`}
  <button type="button" class="rk4-link" data-ranked-tab="leaderboard">Classement complet ›</button></section>`;}

function historyHTML(data){const list=(data?.history||[]).slice(0,4);
 return `<section class="rk4-hist" aria-labelledby="rk4HistT"><h2 class="rk4-h" id="rk4HistT"><span>Derniers duels</span></h2>
  ${list.length?`<ul class="rk4-hlist">${list.map(m=>{const delta=m.eloDelta?.[m.side]||0,draw=m.battle?.winner==='draw',win=m.battle?.winner===m.side;
   return `<li><div class="rk4-hrow ${win?'is-won':draw?'is-draw':'is-lost'}"><span class="rk4-res">${draw?'N':win?'V':'D'}</span><span class="rk4-hname">${esc(m.names?.[1-m.side]||'')}</span><strong>${delta>0?'+':''}${delta}</strong></div></li>`;}).join('')}</ul>`
   :'<p class="rk4-empty">Ton premier combat classé ouvrira ton historique.</p>'}</section>`;}

function goHTML(data,r){const queued=!!data?.queue,active=data?.match?.status==='active',ready=storyAvailableTeam().length===3,busy=rankedUI.busy,ok=live();
 let btn;
 if(active)btn=`<button type="button" class="rk4-go is-live" data-ranked-resume><span>Reprendre</span><small>Ton combat t’attend</small></button>`;
 else if(queued)btn=`<button type="button" class="rk4-go is-queue" disabled><span>Recherche…</span></button><button type="button" class="rk4-cancel" data-ranked-cancel ${busy?'disabled':''}>Annuler la recherche</button>`;
 else btn=`<button type="button" class="rk4-go" data-ranked-join ${!ok||!ready||busy||rankedUI.loading||!data?'disabled':''}><span>${busy?'Connexion…':'Combattre'}</span><small>${!ok?'Connexion Discord requise':!ready?'Compose une Squad de 3 cartes':'Chercher un adversaire'}</small></button>`;
 return `<div class="rk4-go-wrap"><p class="rk4-rules"><span><b class="is-win">+20</b>victoire</span><i></i><span><b class="is-loss">−${r.loss}</b>défaite</span><i></i><span><b>120 s</b>par tour</span></p>${btn}
  <p class="rk4-note">${globalThis.yuroRankedPreview===true?'Entraînement local contre des bots : aucun Elo.':!ok?'Aperçu local : les vrais combats Ranked sont sur le site en ligne.':'Sans auto-play ni vitesse ×2. Abandon = défaite.'}</p></div>`;}

function roadSheet(r){const cur=tierIndex(r);
 return `<div class="rk4-modal" data-rk4-sheet="road" hidden><div class="rk4-sheet" role="dialog" aria-modal="true" aria-labelledby="rk4RoadT"><button type="button" class="rk4-x" data-rk4-close aria-label="Fermer">×</button>
  <p class="rk4-sheet-k">21 divisions de 100 Elo</p><h2 id="rk4RoadT">Route des rangs</h2>
  <ol class="rk4-road">${rankedRanks.map((t,i)=>`<li class="${i<cur?'is-done':i===cur?'is-here':'is-next'}" style="--c:${t.color}"><img src="assets/ranks/rank-${i+1}.webp" alt=""><b>${esc(tierTitle(t.name))}</b><small>${i*300}${i===6?'+':''} Elo</small><span>défaite −${t.loss}</span>${i===cur?'<em>Tu es ici</em>':''}</li>`).join('')}</ol>
  <p class="rk4-sheet-n"><b>Fin de saison</b> · Aucune récompense de fin de saison n’est annoncée pour l’instant. Ton emblème et ta place restent visibles de tous.</p></div></div>`;}
function bgSheet(){return typeof rankedBackgroundPickerHTML==='function'?`<div class="rk4-modal" data-rk4-sheet="bg" hidden><div class="rk4-sheet is-wide" role="dialog" aria-modal="true" aria-label="Fond de combat"><button type="button" class="rk4-x" data-rk4-close aria-label="Fermer">×</button>${rankedBackgroundPickerHTML()}</div></div>`:'';}


function squadSlotsHTML(locked){const team=storyAvailableTeam(),order=[1,0,2];
 const slot=i=>{const c=team[i],lead=i===0;
  if(!c)return `<div class="sqv-slot${lead?' is-lead':''}"><button type="button" class="sqv-slot-card" data-combat-mode="squad" ${locked?'disabled':''} aria-label="Compléter la Squad"><span class="sqv-empty"><b>＋</b><span>Choisir une carte</span></span></button><span class="sqv-slot-tag">Slot ${i+1}</span></div>`;
  const face=typeof sqvFaceHTML==='function'?sqvFaceHTML(c,false,true)+(typeof squadRibbonHTML==='function'?squadRibbonHTML(c):''):`<img src="${esc(art(c.image))}" alt="">`;
  return `<div class="sqv-slot is-filled${lead?' is-lead':''}" style="--i:${i}"><button type="button" class="sqv-slot-card card-open" data-card="${c.id}" aria-label="Voir ${esc(c.name)}">${face}</button><span class="sqv-slot-tag">Slot ${i+1}</span></div>`;};
 return `<div class="rk4-sqv sqv-slots">${order.map(slot).join('')}</div>`;}
function assistHTML(locked){const id=state.story?.assist,a=Number.isInteger(id)&&state.qty?.[id]>0&&!(state.story.team||[]).includes(id)&&typeof cardById==='function'?cardById(id):null;
 const role=a&&typeof assistRoleOf==='function'?assistRoleOf(a):null,m=role&&typeof TECH_CATEGORIES!=='undefined'?TECH_CATEGORIES[role]:null;
 return `<button type="button" class="rk4-assist2${a&&role?'':' is-empty'}" data-combat-mode="squad" style="--ac:${m?.color||'#ffd36a'}" ${locked?'disabled':''}>${a&&role?`<img class="rk4-assist2-art" src="${esc(art(a.image))}" alt=""><span><small>Assist</small><b>${esc(String(a.name).replace(/\s*\(.*$/,''))}</b></span><img class="rk4-assist2-role" src="assets/assist/${role}.webp" alt="${esc(m?.label||role)}">`:'<span><small>Assist</small><b>Aucun assist</b></span><em>+</em>'}</button>`;}
function histSheet(data){return `<div class="rk4-modal" data-rk4-sheet="hist" hidden><div class="rk4-sheet" role="dialog" aria-modal="true" aria-label="Historique"><button type="button" class="rk4-x" data-rk4-close aria-label="Fermer">×</button><h2>Historique</h2>${historyHTML(data).replace(/<h2[\s\S]*?<\/h2>/,'')}</div></div>`;}
rankedLobbyHTML=function(){const data=rankedUI.data,p=data?.profile||{elo:0,wins:0,losses:0,draws:0},r=rankedRank(p.elo),locked=!!data?.queue||data?.match?.status==='active',bg=bgImage();
 const games=p.wins+p.losses+p.draws,rate=games?Math.round(p.wins/games*100):0,nHist=(data?.history||[]).length;
 const next=r.next===null?null:rankedRank(r.next),left=next?r.next-r.elo:0;
 const btns=[['Classement','Top 50 des joueurs','crest-1','data-ranked-tab="leaderboard"'],['Historique',nHist?nHist+' duel'+(nHist>1?'s':'')+' récent'+(nHist>1?'s':''):'Aucun duel pour l’instant','ico-refresh','data-rk4-open="hist"'],['Route des rangs','7 rangs · 21 divisions','','data-rk4-open="road"']];
 return `<div class="rk4 rk4-v4" data-rv-lobby style="--rc:${r.color}">
  <div class="rk4-bg rk4-bg2" aria-hidden="true">
   <img class="rk4-slash" src="assets/ui/rk-slash-bg.webp" alt="" decoding="async">
   <div class="rk4-glow"><i></i><i></i><i></i><i></i><i></i></div>
   <svg class="rk4-panes" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
    <defs><linearGradient id="rk4RunL" gradientUnits="userSpaceOnUse" x1="0" y1="-30" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/><animate attributeName="y1" values="-30;100" dur="4.5s" repeatCount="indefinite"/><animate attributeName="y2" values="0;130" dur="4.5s" repeatCount="indefinite"/></linearGradient>
    <linearGradient id="rk4RunR" gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="0" y2="130"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/><animate attributeName="y1" values="100;-30" dur="4.5s" begin="-2s" repeatCount="indefinite"/><animate attributeName="y2" values="130;0" dur="4.5s" begin="-2s" repeatCount="indefinite"/></linearGradient></defs>
    <path class="rk4-pane is-l" d="M0,0 L38,0 C33,16 25,28 27,46 C29,64 30,82 22,100 L0,100Z"/><path class="rk4-pane is-r" d="M80,0 C75,16 74,34 75,50 C76,66 72,84 68,100 L100,100 L100,0Z"/>
    <path class="rk4-sep is-halo" d="M38,0 C33,16 25,28 27,46 C29,64 30,82 22,100"/><path class="rk4-sep" d="M38,0 C33,16 25,28 27,46 C29,64 30,82 22,100"/><path class="rk4-sep is-thin" d="M38.9,0 C33.9,16 25.9,28 27.9,46 C29.9,64 30.9,82 22.9,100"/><path class="rk4-sep is-run" stroke="url(#rk4RunL)" d="M38,0 C33,16 25,28 27,46 C29,64 30,82 22,100"/>
    <path class="rk4-sep is-halo" d="M80,0 C75,16 74,34 75,50 C76,66 72,84 68,100"/><path class="rk4-sep" d="M80,0 C75,16 74,34 75,50 C76,66 72,84 68,100"/><path class="rk4-sep is-thin" d="M79.1,0 C74.1,16 73.1,34 74.1,50 C75.1,66 71.1,84 67.1,100"/><path class="rk4-sep is-run" stroke="url(#rk4RunR)" d="M80,0 C75,16 74,34 75,50 C76,66 72,84 68,100"/>
   </svg>
   <div class="rk4-corners"><svg class="rk4-corner is-bl" viewBox="0 0 800 500" preserveAspectRatio="xMinYMax meet" focusable="false"><defs><pattern id="rk4DotR" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><circle cx="7" cy="7" r="3.6" fill="#e0202b"/></pattern><pattern id="rk4DotG" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><circle cx="5.5" cy="5.5" r="2.6" fill="#9a97a3"/></pattern>
<linearGradient id="rk4FadeA" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".75" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="rk4FadeM"><rect width="800" height="500" fill="url(#rk4FadeA)"/></mask>
<linearGradient id="rk4RedG" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ff2e3a"/><stop offset="1" stop-color="#9e0f18"/></linearGradient></defs>
<g id="rk4CornerArt"><g class="c-dots" mask="url(#rk4FadeM)"><polygon fill="url(#rk4DotG)" points="0,150 640,-20 0,330"/><polygon fill="url(#rk4DotR)" points="80,500 800,180 800,300 380,500"/></g>
<polygon class="c-slab" points="0,230 560,20 460,130 760,40 520,250 800,170 800,250 300,500 0,500"/>
<polygon class="c-red" points="0,380 470,170 390,260 690,150 210,500 0,500"/>
<polygon class="c-red2" points="0,300 430,120 0,322"/>
<polygon class="c-grey" points="160,500 790,262 360,500"/>
<polygon class="c-lt" points="0,455 520,262 0,470"/>
<g class="c-bars"><polygon points="596,118 624,118 586,150 558,150"/><polygon points="636,118 664,118 626,150 598,150"/><polygon points="676,118 704,118 666,150 638,150"/></g></g></svg><svg class="rk4-corner is-tr" viewBox="0 0 800 500" preserveAspectRatio="xMinYMax meet" focusable="false"><g><g class="c-dots" mask="url(#rk4FadeM)"><polygon fill="url(#rk4DotG)" points="0,150 640,-20 0,330"/><polygon fill="url(#rk4DotR)" points="80,500 800,180 800,300 380,500"/></g>
<polygon class="c-slab" points="0,230 560,20 460,130 760,40 520,250 800,170 800,250 300,500 0,500"/>
<polygon class="c-red" points="0,380 470,170 390,260 690,150 210,500 0,500"/>
<polygon class="c-red2" points="0,300 430,120 0,322"/>
<polygon class="c-grey" points="160,500 790,262 360,500"/>
<polygon class="c-lt" points="0,455 520,262 0,470"/>
<g class="c-bars"><polygon points="596,118 624,118 586,150 558,150"/><polygon points="636,118 664,118 626,150 598,150"/><polygon points="676,118 704,118 666,150 638,150"/></g></g></svg></div>
  </div>
  <i class="rk4-decal is-head" aria-hidden="true"><b></b><b></b><b></b><b></b></i><header class="rk4-head"><button type="button" class="rk4-back" data-cv-home>← Combat</button><div class="rk4-title"><small><span class="rk4-live" aria-hidden="true"></span>Arène classée · duels en direct</small><h1>Ranked</h1></div></header>
  <section class="rk4-me" aria-labelledby="rk4RankT">
   <div class="rk4-me-top"><img class="rk4-me-emb" src="${emblem(r)}" alt=""><div><p class="rk4-k">Ton rang</p><p class="rk4-me-rank${r.name.length>7?' is-long':''}" id="rk4RankT">${esc(tierTitle(r.name))}&nbsp;${roman(r.division)}</p><p class="rk4-me-elo"><b>${fmt(p.elo)}</b> Elo</p></div></div>
   <div class="rk4-me-bar" role="progressbar" aria-label="Progression vers le rang suivant" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r.progress}"><i style="--p:${r.progress/100}"></i></div>
   <p class="rk4-me-next">${next?`<b>${left}</b> Elo avant <b>${esc(rankTitle(next))}</b>`:'Division la plus haute : garde ta place.'}</p>
   <dl class="rk4-me-stats"><div><dt>Victoires</dt><dd class="is-w">${fmt(p.wins)}</dd></div><div><dt>Défaites</dt><dd class="is-l">${fmt(p.losses)}</dd></div><div><dt>Égalités</dt><dd>${fmt(p.draws)}</dd></div><div><dt>Réussite</dt><dd class="is-r">${rate}<small>%</small></dd></div></dl>
  </section>
  <section class="rk4-sz" aria-label="Ta Squad"><p class="rk4-sz-h"><span>Ta Squad</span><button type="button" class="rk4-mini" data-combat-mode="squad" ${locked?'disabled':''}>Modifier ›</button></p>${squadSlotsHTML(locked)}${assistHTML(locked)}</section>
  <nav class="rk4-btns" aria-label="Espace Ranked">${btns.map(([t,s,ico,attr],i)=>`<button type="button" class="rk4-btn" style="--i:${i}" ${attr} ${attr.includes('leaderboard')&&data?.match?.status==='active'?'disabled':''}><img src="${ico?'assets/ui/'+ico+'.webp':emblem(r)}" alt=""><span><b>${t}</b><small>${s}</small></span><i aria-hidden="true">›</i></button>`).join('')}</nav>
  <div class="rk4-cta"><i class="rk4-decal is-cta" aria-hidden="true"><b></b><b></b><b></b></i>${goHTML(data,r)}</div>
  ${roadSheet(r)}${histSheet(data)}</div>`;};


function installBoard(){if(typeof rankedStandingsHTML!=='function'||rankedStandingsHTML.__rk4)return;const base=rankedStandingsHTML;
 rankedStandingsHTML=function(){const inner=base.apply(this,arguments),bg=bgImage();
  return `<div class="rk4 rk4-board" style="--rc:#e8433a"><div class="rk4-bg" aria-hidden="true">${bg?`<img src="${esc(bg)}" alt="" decoding="async">`:''}<i></i></div>
   <header class="rk4-head"><button type="button" class="rk4-back" data-ranked-tab="arena">← Arène</button><div class="rk4-title"><small><span class="rk4-live" aria-hidden="true"></span>Tableau d’honneur · Top 50</small><h1>Classement</h1></div></header>
   <nav class="rk4-tabs" aria-label="Espace Ranked"><button type="button" data-ranked-tab="arena" aria-pressed="false"><b>L’arène</b><small>Duels classés</small></button><button type="button" data-ranked-tab="leaderboard" aria-pressed="true"><b>Classement</b><small>Top 50</small></button></nav>
   <div class="rk4-board-body">${inner}</div></div>`;};
 rankedStandingsHTML.__rk4=rankedStandingsHTML.__bz=rankedStandingsHTML.__hn=rankedStandingsHTML.__rr=true;}
installBoard();document.addEventListener('DOMContentLoaded',()=>setTimeout(installBoard));addEventListener('load',installBoard);


document.addEventListener('click',e=>{const o=e.target.closest?.('[data-rk4-open]');if(o){const m=document.querySelector(`.rk4 [data-rk4-sheet="${o.dataset.rk4Open}"]`);if(m)m.hidden=false;return;}
 const c=e.target.closest?.('[data-rk4-close]')||(e.target.classList?.contains('rk4-modal')?e.target:null);if(c)c.closest('.rk4-modal').hidden=true;});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.rk4 .rk4-modal:not([hidden])').forEach(m=>m.hidden=true);});


const root=document.getElementById('viewRoot');
const syncOn=()=>{const el=document.querySelector('#viewRoot .rk4'),h=document.documentElement,on=!!el,fit=on&&!el.classList.contains('rk4-board');
 if(h.classList.contains('rk-on')!==on)h.classList.toggle('rk-on',on);if(h.classList.contains('rk-fit')!==fit)h.classList.toggle('rk-fit',fit);};
if(root)new MutationObserver(syncOn).observe(root,{childList:true});
if(typeof view!=='undefined'&&view==='combat'&&typeof storyMode!=='undefined'&&storyMode==='ranked'&&typeof renderRanked==='function'){rankedUI.signature='';rankedUI.paintKey=null;renderRanked();}
syncOn();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-v4.js");}
if(!globalThis.__yuroSkip)try{(()=>{if(typeof renderRanked!=='function'||typeof loadRanked!=='function'||typeof rankedUI==='undefined')return;
const live=()=>{try{return typeof cloudIsLive==='function'&&cloudIsLive();}catch{return false;}};
const board=()=>typeof rankedStandingsUI!=='undefined'?rankedStandingsUI:null;
const needData=()=>live()&&!rankedUI.data&&!rankedUI.error;
const needBoard=()=>{const s=board();return rankedUI.tab==='leaderboard'&&live()&&!!s&&!s.data&&!s.error;};
const waiting=()=>needData()||needBoard();
function warm(){if(needData()&&!rankedUI.loading&&!rankedUI.busy)loadRanked();const s=board();if(needBoard()&&!s.loading&&typeof loadRankedStandings==='function')loadRankedStandings();}
function ready(ms){return new Promise(res=>{const end=Date.now()+ms;const tick=()=>{if(!waiting()||Date.now()>=end)return res();setTimeout(tick,30);};tick();});}
const RANKED_ENTRY='[data-gx-go="ranked"],[data-sidebar-combat="ranked"],[data-combat-mode="ranked"],[data-view="ranked"],[data-go="ranked"],[data-mnav="ranked"]';
const prefetch=e=>{if(e.target.closest?.(RANKED_ENTRY))warm();};
document.addEventListener('pointerover',prefetch,{passive:true});document.addEventListener('pointerdown',prefetch,{passive:true});

let seq=0;
if(typeof switchView==='function'){const sv=switchView;switchView=async function(next,...rest){const my=++seq;
 const toRanked=next==='ranked'||(next==='combat'&&typeof storyMode!=='undefined'&&storyMode==='ranked'&&view!=='combat');
 if(toRanked&&waiting()){warm();await ready(1200);if(my!==seq)return;}
 return sv.call(this,next,...rest);};}
const rr=renderRanked;let deferred=false,patched=false;
renderRanked=function(){
 if(typeof view==='undefined'||view!=='combat'||storyMode!=='ranked')return rr.apply(this,arguments);
 const root=document.getElementById('viewRoot'),page=root?.querySelector('.ranked-page');
 
 if(!page&&waiting()&&root?.querySelector(':scope>.combat-page')){warm();if(!deferred){deferred=true;ready(1200).then(()=>{deferred=false;if(view==='combat'&&storyMode==='ranked')renderRanked();});}return;}
 
 const lobby=page&&!page.querySelector('#rankedBattleRoot')&&page.querySelector('[data-ranked-join],[data-ranked-cancel]');
 if(rankedUI.busy&&lobby&&rankedUI.boundBusy===false){
  for(const b of page.querySelectorAll('[data-ranked-join],[data-ranked-cancel],[data-ranked-refresh]'))b.disabled=true;
  const label=page.querySelector('[data-ranked-join]>span');if(label)label.textContent='Connexion…';
  
  if(!rankedUI.data?.queue&&page.querySelector('[data-rv-lobby] [data-ranked-join]')&&!document.querySelector('body>.pvs')&&typeof pvpVersusHTML==='function')try{
   const d=rankedUI.data||{},scope=typeof rankedQueueScopeHTML==='function'?rankedQueueScopeHTML(d,0):'',bg=typeof rankedArenaBackground==='function'?rankedArenaBackground():'';
   document.body.insertAdjacentHTML('beforeend',pvpVersusHTML({mode:'search',waiting:0,me:typeof pvpVersusMe==='function'?pvpVersusMe():{},scope,bg}));
   const el=document.querySelector('body>.pvs');el.setAttribute('data-pvs-pending','');
   el.querySelector('.pvs-cancel')?.addEventListener('click',e=>{e.preventDefault();document.querySelector('[data-rv-lobby] [data-ranked-cancel]')?.click();});}catch(e){console.error(e);}
  patched=true;return;}
 if(patched&&!rankedUI.busy){patched=false;rankedUI.signature='';rankedUI.paintKey=null;{const pend=document.querySelector('body>.pvs[data-pvs-pending]');if(pend){if(rankedUI.data?.queue){pend.removeAttribute('data-pvs-pending');}else pend.remove();}}}
 return rr.apply(this,arguments);};

document.addEventListener('pointerover',e=>{const b=e.target.closest?.('[data-ranked-tab="leaderboard"]');const s=board();if(b&&s&&!s.data&&!s.loading&&live()&&typeof loadRankedStandings==='function')loadRankedStandings();},{passive:true});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-ranked-tab="leaderboard"]');const s=board();if(!b||b.disabled||b.__go||!s||s.data||s.error||!live())return;
 e.stopImmediatePropagation();e.preventDefault();if(!s.loading&&typeof loadRankedStandings==='function')loadRankedStandings();
 const end=Date.now()+1200;const tick=()=>{if(s.loading&&Date.now()<end)return setTimeout(tick,30);b.__go=true;try{b.click();}finally{b.__go=false;}};tick();},true);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-v4.js");}
/* pvp-versus.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n||0).toLocaleString('fr-FR');
const art=u=>typeof hostedArtUrl==='function'?hostedArtUrl(u):u;
const thumb=u=>typeof cardThumb==='function'?cardThumb(art(u)):art(u);
const tierTitle=n=>n.toLowerCase().replace(/(^|[\s'’])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/ D(?=['’])/g,' d').replace(/ De /g,' de '),roman=d=>['I','II','III'][d-1]||'';
const rankTitle=r=>r?tierTitle(r.name)+' '+roman(r.division):'';
const starsHTML=n=>{n=Math.max(0,Math.min(5,Number(n)||0));return n?`<span class="pvs-stars" role="img" aria-label="${n} étoile${n>1?'s':''}">${'<i></i>'.repeat(n)}</span>`:'<span class="pvs-stars is-none"></span>';};
const starsOf=c=>typeof cardStarCount==='function'&&c?cardStarCount(c):0;
const rankIcon=r=>{const t=r&&typeof rankedRanks!=='undefined'?rankedRanks.findIndex(x=>x.name===r.name):-1;return t>=0?`<img class="pvs-rank-ico" src="assets/ranks/rank-${t+1}.webp" alt="${esc(rankTitle(r))}" decoding="async">`:'';};

 
function meData(){let name='',avatar='';try{const pr=readPlayerProfile();name=pr?.name||'';avatar=pr?.avatar||'';}catch{}
 if(!name)try{name=discordAccount?.user?.name||'';}catch{}if(!avatar)try{avatar=discordAccount?.user?.avatar||'';}catch{}
 const team=(typeof storyAvailableTeam==='function'?storyAvailableTeam():[]).map(c=>({name:c.name,image:c.image,rarity:c.rarity,stars:starsOf(c)}));
 const elo=Number((typeof rankedUI!=='undefined'?rankedUI:null)?.data?.profile?.elo)||0;
  let cos={};try{const c=typeof normalizeCosmetics==='function'?normalizeCosmetics(state.cosmetics):state.cosmetics||{};cos={frame:c.frame||'',title:c.title||''};}catch{}
 return {name:name||'Toi',avatar,elo,team,cos};}
 
function cosOf(team){const u=(team||[]).find(x=>x&&x.cos),c=u?u.cos:null,id=v=>typeof v==='string'&&/^[a-z0-9-]{1,40}$/.test(v)?v:'';return c?{frame:id(c.frame),title:id(c.title),avatar:typeof c.avatar==='string'&&/^https:\/\/cdn\.discordapp\.com\/avatars\//.test(c.avatar)?c.avatar:''}:{};}
function cosAva(p,found,initial){const img=found&&p.avatar?`<img src="${esc(p.avatar)}" alt="" decoding="async">`:`<span class="pvs-unknown${found?' is-initial':''}" aria-hidden="true">${initial}</span>`;
 let fr='';try{if(found&&p.cos?.frame&&typeof yuroFrameById==='function'&&yuroFrameById(p.cos.frame)&&typeof yuroFramed==='function')fr=yuroFramed(`<span class="pvs-cav-in">${img}</span>`,p.cos.frame,'m');}catch{}
 return fr?`<span class="pvs-cav">${fr}</span>`:`<span class="pvs-ava-frame">${img}</span>`;}
function cosTitle(p,found){try{const t=found&&p.cos?.title;if(t&&typeof yuroTitleById==='function'&&yuroTitleById(t)&&typeof yuroTitleBadge==='function')return `<span class="pvs-title">${yuroTitleBadge(t,'s')}</span>`;}catch{}return '';}

function sideHTML(p,pos,noRank){const foe=pos==='foe',found=!!p,r=found&&!noRank&&typeof rankedRank==='function'?rankedRank(p.elo):null,main=found?p.team[0]:null;
 const initial=found?esc(String(p.name||'?').trim().charAt(0).toUpperCase()):'?';
 const team=[0,1,2].map(i=>{const u=found?p.team[i]:null,rc=(u&&typeof rarityColors!=='undefined'&&rarityColors[u.rarity])||'#ffffff55';
  return `<li style="--i:${i};--r:${rc}"><figure class="pvs-tile">${u?.image?`<img src="${esc(thumb(u.image))}" alt="${esc(u.name)}" decoding="async">`:'<span class="pvs-unknown" aria-hidden="true">?</span>'}</figure>${starsHTML(u?.stars)}</li>`;}).join('');
 return `<section class="pvs-side is-${pos}${found?'':' is-empty'}" style="--rank-color:${r?.color||(foe?'#3d8bff':'#e8433a')}" aria-label="${foe?'Adversaire':'Toi'}">
  <figure class="pvs-art" aria-hidden="true">${main?.image?`<img src="${esc(art(main.image))}" alt="" decoding="async">`:'<span class="pvs-ghost">?</span>'}</figure>
  <header class="pvs-id">
   <div class="pvs-ava${found&&p.cos?.frame?' has-cframe':''}">${cosAva(p,found,initial)}${starsHTML(main?.stars||0)}</div>
   <div class="pvs-copy"><strong>${found?esc(p.name):'Recherche…'}</strong>
    <p class="pvs-rank">${r?`${rankIcon(r)}<b>${esc(rankTitle(r))}</b><i>${fmt(p.elo)}</i>`:found&&noRank?'<span class="pvs-rank-q">Non classé</span>':'<span class="pvs-rank-q">???</span>'}</p>${cosTitle(p,found)}</div>
  </header>
  <div class="pvs-squad"><div class="pvs-frame"><ul class="pvs-team">${team}</ul></div></div></section>`;}

 
function pvpVersusHTML(o){const found=o.mode==='found';
 return `<div class="pvs is-${found?'found':'search'}" role="dialog" aria-modal="true" aria-label="${found?'Adversaire trouvé':'Recherche d’un adversaire'}">
  <div class="pvs-bg" aria-hidden="true">${o.bg?`<img class="pvs-decor" src="${esc(art(o.bg))}" alt="">`:''}
   <svg class="pvs-cut" viewBox="0 0 1365 768" preserveAspectRatio="none"><defs>
     <linearGradient id="pvsGreyT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9c3d4"/><stop offset="1" stop-color="#e4e0ea" stop-opacity=".5"/></linearGradient><linearGradient id="pvsGreyB" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c4bed0"/><stop offset="1" stop-color="#e4e0ea" stop-opacity=".5"/></linearGradient><linearGradient id="pvsIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f6f2fc"/></linearGradient><linearGradient id="pvsMid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4c6e4"/><stop offset=".45" stop-color="#b3a0d6"/><stop offset="1" stop-color="#7a64bc"/></linearGradient><linearGradient id="pvsRim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf8ff"/><stop offset=".5" stop-color="#efe8f8"/><stop offset="1" stop-color="#d6caee"/></linearGradient><linearGradient id="pvsSideL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2c2de"/><stop offset=".4" stop-color="#b49ccc"/><stop offset="1" stop-color="#6a3f92"/></linearGradient><linearGradient id="pvsSideR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdc6e6"/><stop offset=".4" stop-color="#a7a2dc"/><stop offset="1" stop-color="#4a56c4"/></linearGradient><linearGradient id="pvsLowIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9aee2"/><stop offset="1" stop-color="#9a8dd6"/></linearGradient>
     
     <linearGradient id="pvsBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fefcff"/><stop offset=".45" stop-color="#f0e9f8"/><stop offset=".75" stop-color="#cbbde8"/><stop offset="1" stop-color="#9c88cc"/></linearGradient>
     <linearGradient id="pvsTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2e2ef"/><stop offset="1" stop-color="#e6d2ea"/></linearGradient>
     <linearGradient id="pvsLow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d6cc0"/><stop offset="1" stop-color="#4c3f98"/></linearGradient>
     <linearGradient id="pvsMe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a1150"/><stop offset=".6" stop-color="#4a1352"/><stop offset="1" stop-color="#6a1546"/></linearGradient>
     <linearGradient id="pvsFoe" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22196a"/><stop offset=".6" stop-color="#262c8c"/><stop offset="1" stop-color="#2e4cb0"/></linearGradient>
     <linearGradient id="pvsMeEdge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3204e" stop-opacity="0"/><stop offset="1" stop-color="#c3204e" stop-opacity=".85"/></linearGradient>
     <linearGradient id="pvsFoeEdge" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#2f4be0" stop-opacity="0"/><stop offset="1" stop-color="#2f4be0" stop-opacity=".85"/></linearGradient>
     <radialGradient id="pvsMeGlow" cx=".35" cy="1" r=".6"><stop offset="0" stop-color="#ff3a4a" stop-opacity=".32"/><stop offset="1" stop-color="#ff3a4a" stop-opacity="0"/></radialGradient>
     <radialGradient id="pvsFoeGlow" cx=".65" cy=".95" r=".6"><stop offset="0" stop-color="#3a8cff" stop-opacity=".32"/><stop offset="1" stop-color="#3a8cff" stop-opacity="0"/></radialGradient></defs>
    <rect width="1365" height="768" fill="url(#pvsMid)"/>
    <polygon fill="url(#pvsIn)" points="542,0 823,0 692,278 925,768 440,768 673,278"/>
    <polygon fill="url(#pvsGreyT)" points="600,0 765,0 682.5,112"/><polygon fill="url(#pvsGreyB)" points="682.5,570 795,768 570,768"/>
    <polygon fill="url(#pvsBand)" points="492,0 547,0 678,278 445,768 390,768 623,278"/><polygon fill="url(#pvsBand)" points="818,0 873,0 742,278 975,768 920,768 687,278"/>
    <polygon fill="url(#pvsRim)" points="392,0 452,0 583,278 350,768 290,768 523,278"/><polygon fill="url(#pvsRim)" points="913,0 973,0 842,278 1075,768 1015,768 782,278"/>
    <g class="pvs-slab pvs-slab-me"><polygon fill="url(#pvsMe)" points="0,0 392,0 523,278 290,768 0,768"/><polygon fill="url(#pvsMeGlow)" points="0,0 392,0 523,278 290,768 0,768"/>
    <polygon fill="url(#pvsMeEdge)" points="352,0 392,0 523,278 290,768 250,768 481,278"/>
    <polygon fill="#1c0628" opacity=".6" points="0,0 392,0 445,112 0,112"/><polyline class="pvs-edge-me" points="392,0 523,278 290,768"/></g>
    <g class="pvs-slab pvs-slab-foe"><polygon fill="url(#pvsFoe)" points="973,0 1365,0 1365,768 1075,768 842,278"/><polygon fill="url(#pvsFoeGlow)" points="973,0 1365,0 1365,768 1075,768 842,278"/>
    <polygon fill="url(#pvsFoeEdge)" points="973,0 1013,0 884,278 1115,768 1075,768 842,278"/>
    <polygon fill="#0e0a3a" opacity=".6" points="973,0 1365,0 1365,112 920,112"/><polyline class="pvs-edge-foe" points="973,0 842,278 1075,768"/></g>
    <polygon class="pvs-flash" fill="#fff" points="392,0 973,0 842,278 1075,768 290,768 523,278"/></svg>
   </div>
  ${sideHTML(o.me,'me',o.noRank)}${sideHTML(found?o.foe:null,'foe',o.noRank)}
  <div class="pvs-center">
   <p class="pvs-tip">${o.scope||'<span>Adversaires recherchés</span> <b>Ton rang</b>'}</p>
   <svg class="pvs-vs" viewBox="0 0 180 200" aria-hidden="true"><defs>
     <linearGradient id="pvsVg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff86a4"/><stop offset=".45" stop-color="#f21d4e"/><stop offset="1" stop-color="#c40c36"/></linearGradient>
     <linearGradient id="pvsSg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f9bff"/><stop offset=".5" stop-color="#5a5cff"/><stop offset="1" stop-color="#8f3cff"/></linearGradient>
     <path id="pvsVp" d="M14 34 L56 34 L62 96 L112 10 L128 10 L66 124 L38 124 Z"/>
     <path id="pvsSp" transform="skewX(-14)" d="M16 0 H70 V22 H55 V14 H24 V27 H54 L66 39 V59 L53 72 H-2 V50 H13 V58 H44 V45 H12 L0 33 V16 Z"/></defs>
    <g transform="translate(-4 6)"><use href="#pvsVp" fill="#7a0b24"/></g>
    <use href="#pvsVp" fill="url(#pvsVg)" stroke="#fff" stroke-width="4.5" stroke-linejoin="miter" paint-order="stroke"/>
    <path d="M22 40 L50 40 L54 80" fill="none" stroke="#ffd0dc" stroke-width="1.6" opacity=".9"/>
    <line x1="164" y1="4" x2="58" y2="192" stroke="#fff" stroke-width="5"/><line x1="174" y1="10" x2="70" y2="194" stroke="#5f6bff" stroke-width="3.5"/><line x1="152" y1="2" x2="50" y2="182" stroke="#ff4d7a" stroke-width="2"/>
    <g transform="translate(92 108) scale(1.12)"><g transform="translate(-4 5)"><use href="#pvsSp" fill="#1d1670"/></g><use href="#pvsSp" fill="url(#pvsSg)" stroke="#fff" stroke-width="3.8" stroke-linejoin="miter" paint-order="stroke"/><path d="M14 5 L60 5" transform="skewX(-14)" stroke="#cfe0ff" stroke-width="1.4" opacity=".9"/></g></svg>
   ${found?`<p class="pvs-clock is-found" role="status"><span>Adversaire trouvé</span><b data-pvs-count>${o.countdown??5}</b><small>s</small></p>`
     :`<p class="pvs-clock" role="status" aria-live="polite"><span>Recherche<span class="pvs-dots"><i>.</i><i>.</i><i>.</i></span></span><b data-pvs-clock>${o.waiting||0}</b><small>s</small></p>`}
   ${found?'':`<button type="button" class="pvs-cancel" data-ranked-cancel>Annuler la recherche</button>`}
  </div></div>`;}
globalThis.pvpVersusHTML=pvpVersusHTML;globalThis.pvpVersusMe=meData;globalThis.pvpVersusCosOf=cosOf;



function syncVersus(){const d=typeof rankedUI!=='undefined'?rankedUI.data:null,on=typeof view!=='undefined'&&view==='combat'&&typeof storyMode!=='undefined'&&storyMode==='ranked'&&!!d?.queue&&!!document.querySelector('[data-rv-lobby]');
 let el=document.querySelector('body>.pvs:not(.ua-pvs)') ;if(el?.classList.contains('is-arrive'))return; if(!on){if(!(el?.hasAttribute('data-pvs-pending')&&rankedUI.busy))el?.remove();return;}if(el){el.removeAttribute('data-pvs-pending');return;}
 const waiting=Math.max(0,Math.floor((Date.now()-Date.parse(d.queue.joinedAt))/1000));
 const scope=typeof rankedQueueScopeHTML==='function'?rankedQueueScopeHTML(d,waiting):'';
 const bg=typeof rankedArenaBackground==='function'?rankedArenaBackground():'';
 document.body.insertAdjacentHTML('beforeend',pvpVersusHTML({mode:'search',waiting,me:meData(),scope,bg}));el=document.querySelector('body>.pvs');
 el.querySelector('.pvs-cancel')?.addEventListener('click',e=>{e.preventDefault();document.querySelector('[data-rv-lobby] [data-ranked-cancel]')?.click();});}


const arrived=new Set();try{for(const id of JSON.parse(sessionStorage.getItem('yuro-pvs-arrive')||'[]'))arrived.add(id);}catch{}
function foeData(m){const s=1-m.side,team=(m.battle?.teams?.[s]||[]).slice(0,3).map(u=>({name:u.shadowName||u.name,image:u.image,rarity:u.rarity,stars:Number(u.stars||u.towerStars)||0})),cos=cosOf(m.battle?.teams?.[s]);
 return {name:m.names?.[s]||'Adversaire',avatar:cos.avatar||'',cos,elo:Array.isArray(m.eloBefore)?Number(m.eloBefore[s])||0:0,team};}
function arrive(){const m=typeof rankedUI!=='undefined'?rankedUI.data?.match:null;
 if(!m||m.status!=='active'||m.kind!=='ranked'||!m.id||arrived.has(m.id)||typeof view==='undefined'||view!=='combat'||storyMode!=='ranked'||rankedUI.historyId)return;
 arrived.add(m.id);try{sessionStorage.setItem('yuro-pvs-arrive',JSON.stringify([...arrived].slice(-20)));}catch{}
 if(m.createdAt&&Date.now()-Date.parse(m.createdAt)>120000)return;
 const me=meData();if(Array.isArray(m.eloBefore))me.elo=Number(m.eloBefore[m.side])||me.elo;
 play({me,foe:foeData(m),stillOn:()=>{const cur=typeof rankedUI!=='undefined'?rankedUI.data?.match:null;return view==='combat'&&storyMode==='ranked'&&cur?.id===m.id&&cur.status==='active';}});}
 
function play(o){const reduce=typeof reducedMotion==='function'&&reducedMotion(),bg=typeof rankedArenaBackground==='function'?rankedArenaBackground():'';
 document.querySelector('body>.pvs')?.remove();
 document.body.insertAdjacentHTML('beforeend',pvpVersusHTML({mode:'found',me:o.me,foe:o.foe,noRank:o.noRank,scope:o.scope||'<b>Adversaire trouvé</b>',bg}));
 const el=document.querySelector('body>.pvs');el.classList.add('is-arrive');if(reduce)el.classList.add('is-reduced');el.setAttribute('aria-label','Adversaire trouvé, le combat commence');
 el.querySelector('.pvs-go')?.remove();el.querySelector('.pvs-cancel')?.remove();
 el.querySelector('.pvs-clock')?.insertAdjacentHTML('afterend','<p class="pvs-count" role="status" aria-live="assertive"><span>Le combat commence</span><b data-pvs-n></b></p>');el.querySelector('.pvs-clock')?.remove();
 const n=el.querySelector('[data-pvs-n]'),count=el.querySelector('.pvs-count');let left=3,timer=null;
 const done=()=>{clearTimeout(timer);if(!el.isConnected)return;el.classList.add('is-out');setTimeout(()=>el.remove(),reduce?0:420);};
 const tick=()=>{if(!el.isConnected)return;if(left<=0){done();return;}n.textContent=left;count.classList.remove('is-tick');void count.offsetWidth;count.classList.add('is-on','is-tick');try{uiSound?.(left===1?'skill':'click');}catch{}left--;timer=setTimeout(tick,reduce?600:1000);};
 setTimeout(()=>{try{uiSound?.('skill');}catch{}},reduce?0:480);timer=setTimeout(tick,reduce?200:1300);
  
 const guard=setInterval(()=>{if(!el.isConnected){clearInterval(guard);return;}if(o.stillOn&&!o.stillOn()){clearInterval(guard);clearTimeout(timer);el.remove();}},500);
 return el;}
globalThis.pvpVersusPlay=play;
globalThis.pvpVersusArrive=arrive;
if(typeof renderRanked==='function'){const base=renderRanked;renderRanked=function(){const out=base.apply(this,arguments);try{arrive();syncVersus();}catch(e){console.error(e);}return out;};}
if(typeof updateRankedClocks==='function'){const base=updateRankedClocks;
 updateRankedClocks=function(){base.apply(this,arguments);syncVersus();const el=document.querySelector('[data-pvs-clock]'),q=(typeof rankedUI!=='undefined'?rankedUI:null)?.data?.queue;if(el&&q)el.textContent=Math.max(0,Math.floor((Date.now()-Date.parse(q.joinedAt))/1000));};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pvp-versus.js");}
/* unranked-arena.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
if(typeof duelUI==='undefined'||typeof renderCombat!=='function'||typeof duelBattleHTML!=='function'||typeof duelUnrankedSend!=='function')return;
const MODE='unranked',KEY='yuro-unranked',SEEN='yuro-unranked-intro';
const U={on:false,id:null,sig:'',opening:false,pending:false,since:0,intro:new Set()};
try{for(const id of JSON.parse(sessionStorage.getItem(SEEN)||'[]'))U.intro.add(id);}catch{}
const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const on=()=>typeof view!=='undefined'&&view==='combat'&&typeof storyMode!=='undefined'&&storyMode===MODE;
const current=()=>U.id?duelUI.list.find(d=>d.id===U.id)||null:null;
const liveMatch=()=>duelUI.list.find(x=>x.unranked&&x.status==='active'&&(typeof duelLive!=='function'||duelLive(x)))||null;
const foeName=d=>d?.names?.[1-d.side]||'Adversaire';
const remember=id=>{try{id?sessionStorage.setItem(KEY,id):sessionStorage.removeItem(KEY);}catch{}};
const searching=()=>!!duelUI.queue||U.pending;

function busyReason(){
 try{if(typeof rankedUI!=='undefined'&&(rankedUI.data?.queue||rankedUI.data?.match?.status==='active'))return 'Termine ton combat Ranked ou annule ta recherche avant de lancer un Non classé.';}catch{}
 try{if(state.story?.battle&&!state.story.battle.result)return 'Termine ton combat en cours avant de lancer un Non classé.';}catch{}
 try{if(typeof infinityUI!=='undefined'&&infinityUI.data?.me?.battle&&!infinityUI.data.me.battle.result)return 'Termine ton combat du Château avant de lancer un Non classé.';}catch{}
 return '';}


async function open(){
 const why=busyReason();if(why){notify(why);return false;}
 const dlg=document.getElementById('duelDialog');if(dlg?.open)dlg.close();
 const live=liveMatch();
 if((live?.id||null)!==U.id){duelUI.active=0;duelUI.target=0;}
 U.on=true;U.id=live?.id||null;U.sig='';duelUI.id=U.id;duelUI.mode='unranked';duelUI.urError='';duelUI.signature='';remember(U.id);
 storyMode=MODE;try{sessionStorage.removeItem('yuro-combat-mode');}catch{}
 U.opening=true;try{if(view!=='combat')await switchView('combat');else renderCombat();}finally{U.opening=false;}
 scrollTo({top:0});duelUI.nextPollAt=0;return true;}
function unqueue(keepalive=false){if(!duelUI.queue&&!U.pending)return;duelUI.queue=null;U.pending=false;
 fetch('/api/duels',{method:'POST',credentials:'same-origin',cache:'no-store',keepalive,headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'unqueue'})}).catch(()=>{});}

function left(){if(!U.on)return;U.on=false;
 if(searching())unqueue();
 const d=current();if(d?.status==='active')notify('Ton combat non classé contre '+foeName(d)+' continue : reprends-le depuis Combat › Non classé.');
 document.querySelector('body>.pvs.ua-pvs')?.remove();
 if(duelUI.animating)duelFinishVisual();U.id=null;duelUI.id=null;duelUI.mode='friends';remember(null);if(storyMode===MODE)storyMode='home';}
function leave(){left();storyMode='home';try{sessionStorage.removeItem('yuro-combat-mode');}catch{}if(view==='combat')renderCombat();scrollTo({top:0});}


async function search(){
 if(duelUI.busy||searching())return;
 const why=busyReason();if(why){notify(why);return;}
 if(storyAvailableTeam().length!==3){notify('Compose une Squad de trois cartes pour jouer en Non classé.');leave();return;}
 U.pending=true;U.since=Date.now();duelUI.urError='';U.id=null;duelUI.id=null;sync();
 try{if(typeof flushCloudSave==='function')await flushCloudSave().catch(()=>{});}catch{}
 await duelUnrankedSend('queue');U.pending=false;
 if(!duelUI.queue&&!duelUI.id){U.since=0;notify(duelUI.urError||'Recherche impossible pour le moment.');leave();return;}
 if(duelUI.id){U.id=duelUI.id;remember(U.id);}
 U.sig='';paint();}


const seal=(k,cls='')=>'<span class="da-seal '+cls+'" lang="ja" aria-hidden="true">'+k+'</span>';
function myName(){try{return readPlayerProfile()?.name||discordAccount.user?.name||'Toi';}catch{return 'Toi';}}
function lobbyHTML(){const ready=storyAvailableTeam().length===3,err=duelUI.urError||'';
 return '<section class="da-stage da-'+(searching()?'wait':'lobby')+' ua-lobby" aria-live="polite">'
 +'<p class="da-eyebrow">'+seal('決')+'Non classé · sans Elo</p>'
 +'<div class="da-versus"><div class="da-side is-me"><span>Toi</span><b>'+esc(myName())+'</b></div>'
 +'<div class="da-radar'+(searching()?' is-live':'')+'" aria-hidden="true"><i></i><i></i><i></i><span lang="ja">対</span></div>'
 +'<div class="da-side is-foe"><span>Adversaire</span><b>Au hasard</b></div></div>'
 +'<h1 class="da-title">Combat non classé</h1><p class="da-text">Affronte un vrai joueur avec ta Squad. Pas d’Elo ni de ki en jeu : juste pour l’honneur.</p>'
 +'<ul class="ua-rules"><li>Une action chacun, chacun son tour, même après un K.O.</li><li>Si l’adversaire n’a plus de carte prête, sa carte jouée le plus tôt rejoue.</li><li>Les cartes étourdies restent bloquées.</li></ul>'
 +'<div class="da-squad">'+(typeof rankedTeamHTML==='function'?rankedTeamHTML():'')+'</div>'
 +(err?'<p class="da-error" role="alert">'+esc(err)+'</p>':'')
 +'<div class="da-actions">'+(ready?'<button type="button" class="da-go" data-ua-search '+(searching()||duelUI.busy?'disabled':'')+'>Chercher un adversaire</button>':'<button type="button" class="da-go" data-combat-mode="squad">Compléter ma Squad (3 cartes)</button>')
 +'<button type="button" class="da-ghost" data-ua-leave>Retour aux combats</button></div></section>';}
function battleHTML(d){return '<div id="unrankedArenaRoot" class="ranked-battle-root duel-arena-root ua-root"><header class="ranked-live-heading"><span class="ranked-eyebrow">NON CLASSÉ · COMBAT EN DIRECT</span><b>'+esc(d.names[d.side])+' <em>VS</em> '+esc(foeName(d))+'</b><span>Pour l’honneur · ni ki ni Elo</span></header>'
 +duelBattleHTML(d,duelUI)+'</div>';}
function resultHTML(d){const b=d.battle,draw=b.winner==='draw',win=b.winner===d.side,quit=/Abandon/.test(String(b.log?.[b.log.length-1]||''));
 const why=quit?(win?esc(foeName(d))+' a abandonné le combat.':'Tu as abandonné le combat.'):'Un combat non classé contre '+esc(foeName(d))+'.';
 return '<section class="story-end-screen '+(win?'won':'lost')+'"><div class="story-end-panel"><span class="ranked-eyebrow">NON CLASSÉ TERMINÉ</span><div class="story-result-trophy">'+storyResultEmblem(win)+'</div><h2>'+(draw?'ÉGALITÉ':win?'VICTOIRE':'DÉFAITE')+'</h2><p>'+why+'</p><p>Vos cartes sont conservées. Ni Elo ni ki en jeu.</p><div class="story-result-buttons"><button class="btn primary" data-ua-again>Nouveau combat</button><button class="btn ghost" data-ua-leave>Retour aux combats</button></div></div></section>';}
const prevResult=duelResultHTML;duelResultHTML=function(d){return d?.unranked&&on()?resultHTML(d):prevResult.apply(this,arguments);};


const unit=u=>({name:u.shadowName||u.name,image:u.image,rarity:u.rarity,stars:Number(u.stars||u.towerStars)||0});
function sync(){let el=document.querySelector('body>.pvs');
 if(!(on()&&searching()&&!current())){if(el?.classList.contains('ua-pvs')&&!el.classList.contains('is-arrive'))el.remove();return;}
 if(el?.classList.contains('is-arrive'))return;
 if(!el&&typeof pvpVersusHTML==='function'){const bg=typeof rankedArenaBackground==='function'?rankedArenaBackground():'';
  document.body.insertAdjacentHTML('beforeend',pvpVersusHTML({mode:'search',waiting:0,noRank:true,me:typeof pvpVersusMe==='function'?pvpVersusMe():{name:myName(),team:[]},scope:'<span>Non classé</span> <b>Tous les joueurs</b>',bg}));
  el=document.querySelector('body>.pvs');el.classList.add('ua-pvs');
  el.querySelector('.pvs-cancel')?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(duelUI.busy)return;duelUnrankedSend('unqueue').then(()=>{U.since=0;if(duelUI.id){U.id=duelUI.id;remember(U.id);U.sig='';paint();}else leave();});});}
 const c=el?.querySelector('[data-pvs-clock]');if(c)c.textContent=Math.max(0,Math.floor((Date.now()-(U.since||Date.now()))/1000));}
function intro(d){if(!d||d.status!=='active'||U.intro.has(d.id))return;U.intro.add(d.id);try{sessionStorage.setItem(SEEN,JSON.stringify([...U.intro].slice(-20)));}catch{}
 document.querySelector('body>.pvs.ua-pvs:not(.is-arrive)')?.remove();
 const fresh=Date.now()-Date.parse(d.createdAt||d.updatedAt)<120000&&!(d.battle?.round>1);
 if(!fresh||typeof pvpVersusPlay!=='function')return;
 let me={name:myName(),avatar:'',team:[]};try{if(typeof pvpVersusMe==='function')me=pvpVersusMe();}catch{}
 me={...me,name:d.names[d.side]||me.name,team:(d.battle.teams[d.side]||[]).slice(0,3).map(unit)};
 const fc=typeof pvpVersusCosOf==='function'?pvpVersusCosOf(d.battle.teams[1-d.side]):{},foe={name:foeName(d),avatar:fc.avatar||'',cos:fc,elo:0,team:(d.battle.teams[1-d.side]||[]).slice(0,3).map(unit)};
 const el=pvpVersusPlay({me,foe,noRank:true,scope:'<b>Adversaire trouvé</b>',stillOn:()=>on()&&current()?.id===d.id&&current()?.status==='active'});
 el?.classList.add('ua-pvs');}

function paint(){if(!on())return;const root=document.getElementById('viewRoot');if(!root)return;
  
 if(!U.id){const m=(duelUI.id&&duelUI.list.find(x=>x.id===duelUI.id&&x.unranked&&['active','finished'].includes(x.status)))||liveMatch();if(m){U.id=m.id;remember(m.id);duelUI.queue=null;U.pending=false;U.since=0;}}
 const d=current();if(d)duelUI.id=d.id;
 const fight=d&&['active','finished'].includes(d.status);
 const html='<section class="combat-page ranked-page unranked-page'+(fight?' is-fight':'')+'">'+(typeof infinityNavHTML==='function'?infinityNavHTML():'')+(fight?battleHTML(d):searching()?'<div class="ua-hold" aria-hidden="true"></div>':lobbyHTML())+'</section>';
 if(html!==U.sig||!root.querySelector(':scope>.unranked-page')){U.sig=html;root.innerHTML=html;if(fight)duelBindBattle(document.getElementById('unrankedArenaRoot'),d,duelUI,'duel');}
 root.querySelectorAll('.unranked-page [data-duel-action]').forEach(b=>{if(duelUI.busy)b.disabled=true;});
 if(fight)intro(d);
 sync();}


const prevRenderCombat=renderCombat;renderCombat=function(){if(storyMode===MODE){paint();return;}return prevRenderCombat.apply(this,arguments);};
const prevRenderDuel=renderDuel;renderDuel=function(){if(on())paint();const r=prevRenderDuel.apply(this,arguments);try{fromDialog();}catch(e){console.warn('[unranked-arena]',e);}return r;};
const prevFinish=duelUI.finishVisual;duelUI.finishVisual=function(){if(typeof prevFinish==='function')prevFinish.apply(this,arguments);else duelFinishVisual();if(on()){U.sig='';paint();}};
const prevLoad=loadDuels;loadDuels=async function(){const r=await prevLoad.apply(this,arguments);
 try{if(on()){const d=current();duelUI.nextPollAt=Math.min(duelUI.nextPollAt,Date.now()+(searching()?3000:d?.status==='active'?2000:15000)); if(r!=='unchanged')paint();}
   
  if(!U.booted){U.booted=true;let id=null;try{id=sessionStorage.getItem(KEY);}catch{}const d=id&&duelUI.list.find(x=>x.id===id);if(d?.status==='active'&&!on())open();else if(!d||d.status!=='active')remember(null);}}catch(e){console.warn('[unranked-arena]',e);}
 return r;};


const prevOpenUnranked=openUnranked;
globalThis.openUnranked=openUnranked=function(){if(liveMatch())open();else prevOpenUnranked();};
function fromDialog(){const dlg=document.getElementById('duelDialog');if(!dlg?.open)return;const d=duelSelected();
 if(d?.unranked&&d.status==='active'){dlg.close();open();}}

function confirmQuit(){const d=current();if(!d||d.status!=='active')return leave();
 let dlg=document.getElementById('unrankedQuitDialog');if(!dlg){dlg=document.createElement('dialog');dlg.id='unrankedQuitDialog';dlg.className='ranked-confirm-dialog';dlg.setAttribute('aria-labelledby','unrankedQuitTitle');
  dlg.addEventListener('close',async()=>{if(dlg.returnValue!=='abandon')return;const x=current();if(!x||x.status!=='active')return;duelFinishVisual();duelUI.id=x.id;await duelSend('abandon');});document.body.append(dlg);}
 dlg.innerHTML='<form method="dialog"><span class="ranked-eyebrow">NON CLASSÉ</span><h2 id="unrankedQuitTitle">Quitter le combat ?</h2><p>Le combat se termine tout de suite : défaite pour toi, victoire pour '+esc(foeName(d))+'. Tes cartes sont conservées, ni Elo ni ki en jeu.</p><div><button class="btn ghost" value="cancel" autofocus>Continuer le combat</button><button class="btn primary" value="abandon">Abandonner et quitter</button></div></form>';
 dlg.returnValue='cancel';dlg.showModal();}

document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||b.disabled||!b.closest('#viewRoot>.unranked-page'))return;
 if(b.hasAttribute('data-ua-leave')){e.preventDefault();e.stopImmediatePropagation();leave();}
 else if(b.hasAttribute('data-ua-search')){e.preventDefault();e.stopImmediatePropagation();search();}
 else if(b.hasAttribute('data-ua-again')){e.preventDefault();e.stopImmediatePropagation();leave();prevOpenUnranked();}
 else if(b.hasAttribute('data-duel-surrender')||b.hasAttribute('data-duel-back')){e.preventDefault();e.stopImmediatePropagation();confirmQuit();}
},true);

setInterval(()=>{if(U.opening)return;if(U.on&&!on()){left();return;}if(!on())return;
 if(duelUI.queue&&!duelUI.busy&&Date.now()-duelUI.queueBeat>=15000+(duelUI.queueJitter??=Math.random()*3000))duelUnrankedSend('queue');
 sync();},1000);
addEventListener('pagehide',()=>{if(on()&&searching())unqueue(true);});
globalThis.yuroUnranked={open,leave,search};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"unranked-arena.js");}
/* duel-ident.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
if(typeof duelBattleHTML!=='function')return;
const base=duelBattleHTML,DUEL_STARS_OFF=true;
function starsHTML(n){n=Number.isInteger(n)&&n>0?Math.min(5,n):0;let s='';for(let i=0;i<5;i++)s+='<i class="'+(i<n?'on':'')+'"></i>';return '<span class="dl-stars" role="img" aria-label="'+n+' / 5">'+s+'</span>';}
duelBattleHTML=function(d,ui){let html=base.apply(this,arguments);
 

 if(DUEL_STARS_OFF)return html;
 try{if(!d?.battle?.teams||!/story-fighter/.test(html))return html;ui=ui||(typeof duelUI!=='undefined'?duelUI:{});
  const persp=ui.animating?ui.animationSide:d.side,own=d.battle.teams[persp]||[],foe=d.battle.teams[1-persp]||[];
   
  html=html.replace(/(<div class="story-fighter[^"]*" data-fighter-id="(-?\d+)"[\s\S]*?<div class="story-health[\s\S]*?<\/div>)/g,(m,all,id)=>{const k=Number(id),u=k>0?own[k-1]:foe[-k-1];return all+starsHTML(u?.stars);});
  

  html=html.replace(/(<span class="dl-stars"[^>]*>(?:<i[^>]*><\/i>)*<\/span>)((?:(?!<div class="story-fighter)[\s\S])*?)(<div class="pz-row"[^>]*>)/g,'$2$3$1');
 }catch(e){}
 return html;};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"duel-ident.js");}
/* story-map.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=v=>Number(v||0).toLocaleString('fr-FR');
 const num=s=>{const m=String(s||'').replace(/[\s  ]/g,'').match(/\d+/);return m?+m[0]:0;};
 const A='assets/ui/story-map/';
 const DIFF=[{k:'Normal',c:'#7fd6ff'},{k:'Difficile',c:'#f2c46b'},{k:'Cauchemar',c:'#ff3b4f'}];
 const g=(n,f)=>{try{return f();}catch{return null;}};
 const ecoOn=()=>typeof ECO!=='undefined'&&typeof ecoDiffOpen==='function';

 function levelOf(d,id){return g('lv',()=>(d.raid?raidLevels:storyLevels).find(l=>String(l.id)===String(id)))||null;}
 function clearedList(d){return g('cl',()=>d.raid?(state.story.raidCleared||[]):storyVisibleCleared())||[];}
 function diffDone(id,k){if(!k)return null;return (g('dd',()=>state.story.eco?.['d'+k])||[]).includes(id);}
 function foesOf(d,level,k){if(!level)return [];return g('foes',()=>{
   if(d.raid){const plan=raidEnemyPlan(level); let ty=[];try{ty=typeof raidMobTypes==='function'?raidMobTypes(level,plan.map(u=>u.cardId))||[]:[];}catch{}return plan.map((u,i)=>{const p=raidMobPower(typeof raidEase==='function'?raidEase(u,level):u,level);return {...u,hp:p.hp,attack:p.attack,...(ty[i]?{types:[ty[i]]}:{})};});}
   const list=storyMobUnits(level,k);return k&&typeof ecoScaleFoes==='function'?ecoScaleFoes(list,level,k):list;})||[];}
 function foeView(u){const c=g('c',()=>combatEnemyById(u.cardId)||cardById(u.cardId));
  const img=g('img',()=>actEnemyArt(u).image)||g('img2',()=>storyEnemyImage(c))||c?.image||'';
  const type=(u.types&&u.types[0])||g('t',()=>cardTypes(c)[0])||'';
  return {img,name:c?.name||'',type,rar:c?.rarity||'',hp:u.maxHp||u.hp||0,atk:u.attack||0};}
 
 const IC={hp:'assets/ui/ico-hp2.webp',atk:'assets/ui/ico-atk3.webp'};
 function rarCol(r){return g('rc',()=>rarityColors[r])||'#a6a4b8';}
 function rarCode(r){return r==='Transcendant'?'TRS':(g('rl',()=>rarityLabel(r))||r);}
 function miniFace(f,foe){return `<span class="sqv-mini sm-mini${foe?' sm-foe':''}"><span class="sqv-face" style="--rc:${foe?'#7a121b':rarCol(f.rar)}">${f.img?`<img class="sqv-art" src="${esc(f.img)}" alt="" loading="lazy" draggable="false">`:''}${f.rar&&!foe?`<span class="sqv-rar">${esc(rarCode(f.rar))}</span>`:''}${f.type?`<span class="sqv-badges"><span class="ty-icons"><img class="ty-ico" src="assets/types/${esc(f.type)}.webp" alt=""></span></span>`:''}<span class="sqv-plate"><b class="sqv-name">${esc(f.name)}</b></span><span class="sqv-stats"><span><img src="${IC.atk}" alt="Attaque">${fmt(f.atk)}</span><span><img src="${IC.hp}" alt="PV">${fmt(f.hp)}</span></span></span></span>`;}
 function teamFaces(d){const team=g('team',()=>storyAvailableTeam())||[];
  if(team.length&&typeof sqvFaceHTML==='function')return team.map(c=>`<button type="button" class="sqv-mini sm-mini" data-ss="squad" aria-label="${esc(c.name)} : modifier la Squad">${sqvFaceHTML(c)}</button>`).join('');
  return d.slots.filter(x=>!x.empty).map(x=>miniFace({img:x.art,name:x.name,rar:'',hp:0,atk:0})).join('');}

 function diffState(d,level){const out=[0,1,2].map(k=>({k,open:k===0,done:0,total:0}));if(d.raid||!level||!ecoOn())return out;
  const list=g('wl',()=>ecoWorldLevels(level.worldId))||[];
  out.forEach(o=>{o.total=list.length;o.done=list.filter(l=>o.k?diffDone(l.id,o.k):clearedList(d).includes(l.id)).length;o.open=o.k===0||!!g('wo',()=>ecoWorldDone(level.worldId,o.k-1));});
  return out;}

 function rewards(d,level,k){const out=[];const id=level?.id,e=g('e',()=>state.story.eco)||{};
  const base=num(d.ki)||(d.raid?300:150);
  if(d.raid){
   const first=!clearedList(d).includes(id);
   out.push({ico:'<img src="assets/ki-orb.webp" alt="">',q:fmt(base),n:'Ki',tag:first?'1re fois':'',done:!first,c:'#c9b6ff',sure:1});
   if(ecoOn()){out.push({ico:'<img src="assets/ui/story-map/poudre.webp" alt="">',q:'1',n:'Poudre',tag:'1×/sem.',done:(e.wr||[]).includes(id),c:'#9fe3ff',sure:1});
     out.push({ico:'<img src="assets/ui/story-map/ticket-abysse.webp" alt="">',q:'1',n:"Ticket d'Abysse",tag:'1×/sem.',done:(e.wr||[]).includes(id),c:'#ff8fa3',sure:1});}
  }else if(!k){
   const first=!clearedList(d).includes(id);
   out.push({ico:'<img src="assets/ki-orb.webp" alt="">',q:fmt(base),n:'Ki',tag:first?'1re fois':'',done:!first,c:'#c9b6ff',sure:1});
  }else{
   const key='d'+k+':'+id,ki=Math.round(base*(g('sk',()=>ECO.storyKi[k])||1)),sh=g('ss',()=>ECO.storyShards[k])||k;
   out.push({ico:'<img src="assets/ki-orb.webp" alt="">',q:fmt(ki),n:'Ki',tag:'1re fois',done:(e.dk||[]).includes(key),c:'#c9b6ff',sure:1});
   out.push({ico:'<img src="assets/ui/story-map/eclat-etoile.webp" alt="">',q:String(sh),n:"Éclat"+(sh>1?'s':'')+" d'étoile",tag:'1×/sem.',done:(e.ws||[]).includes(key),c:'#f5c84b',sure:1});
  }
  const boost=!d.raid&&k?(g('lb',()=>ECO.lootBoost[k])||1):1;
   
  const LBL=['Garanti','Fréquent','Peu courant','Rare','Très rare'],lbl=c=>c>=100?'Garanti':c>=50?'Fréquent':c>=15?'Peu courant':c>=5?'Rare':'Très rare';
  const up=t=>{const p=parseFloat(String(t.rate||'').replace(',','.'));if(boost<=1||!Number.isFinite(p)||p>=100)return {rate:t.rate,note:t.note};const c=Math.min(100,p*boost);return {rate:String(+c.toFixed(1)).replace('.',',')+' %',note:LBL.includes(String(t.note||'').trim())?lbl(c):t.note};};
  d.loot.forEach(t=>{const u=up(t);out.push({art:/card-art|\.webp|\.png|\.jpe?g/.test(t.ico)&&!/ki-orb/.test(t.ico),ico:t.ico,q:t.qty,n:t.name,tag:boost>1?'×'+String(boost).replace('.',',')+' taux':'',rate:u.rate,note:u.note,pity:t.pity,pityMax:t.pityMax,sure:/^100\b/.test(u.rate),c:t.col});});
  return out;}

 
 function spots(n){const ys=[62,36,60,36,58];if(n<=1)return [{x:46,y:50}];const a=n>3?20:22,z=n>3?82:80;return Array.from({length:n},(_,i)=>({x:a+i*((z-a)/(n-1)),y:ys[i%ys.length]}));}
 function pathD(p){if(!p.length)return '';let s=`M ${p[0].x} ${p[0].y}`;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],m=(a.x+b.x)/2;s+=` C ${m} ${a.y}, ${m} ${b.y}, ${b.x} ${b.y}`;}return s;}

 
 let open=false;
 function html(d,enter){
  const w=d.worlds.find(x=>x.on)||d.worlds[0]||{},act=d.acts.find(a=>a.on)||d.acts[0]||{},ai=Math.max(0,d.acts.indexOf(act));
  const level=levelOf(d,act.id),wi=Math.max(0,d.worlds.indexOf(w));
  const ds=diffState(d,level);
  let k=d.raid?0:(typeof storyDiff==='number'?storyDiff:0);
  if(!ds[k]?.open){k=0;try{storyDiff=0;}catch{}}
  const kOpen=!level||d.raid||!k||!!g('do',()=>ecoDiffOpen(level.id,k));
  const cl=clearedList(d);
  const nodes=d.acts.map((a,i)=>{const l=levelOf(d,a.id),id=l?.id;
   const done=k?diffDone(id,k):(a.done||cl.includes(id)||/remport|won|✓/i.test(a.state));
   const locked=k?!(g('o',()=>ecoDiffOpen(id,k))):a.locked;
   const pips=d.raid?'':[0,1,2].map(x=>`<i class="p${x}${(x?diffDone(id,x):cl.includes(id))?' is-on':''}" title="${DIFF[x].k}"></i>`).join('');
   return {a,i,id,done,locked,boss:i===d.acts.length-1&&d.acts.length>1,pips};});
  const P=spots(nodes.length);
  const foes=foesOf(d,level,k).map(foeView);
  const hp=foes.reduce((s,f)=>s+f.hp,0),atk=foes.reduce((m,f)=>Math.max(m,f.atk),0);
  const rw=rewards(d,level,k);
  const kind=d.raid?'Raid':'Story';
  const lockWhy=!kOpen?(k?`Termine l’acte précédent en ${DIFF[k].k}.`:'Termine les actes précédents.'):'';
  const here=nodes[ai]||{},goLabel=!kOpen?'Verrouillé':here.done?'Rejouer':'Combattre';
  const status=here.done?'✓ Remporté'+(k?' en '+DIFF[k].k:''):lockWhy||(k?'Disponible en '+DIFF[k].k:d.status);
  const worldNo=String(wi+1).padStart(2,'0');
  const scene=d.art||w.img||'';
  return `<section data-no-icons class="sm sm-d${k}${d.raid?' sm-raid':''}${open?' sm-open':''}${enter?' is-enter':''}" style="--dc:${d.raid?'var(--gx,#ff4d6d)':DIFF[k].c}" aria-label="${kind}">
  <div class="sm-bg" aria-hidden="true">${w.img?`<img class="sm-scene" src="${esc(w.img)}" alt="" draggable="false">`:''}<i class="sm-veil"></i><i class="sm-smoke"></i><i class="sm-grid"></i></div>
  <header class="sm-top">
   <button type="button" class="sm-back" data-ss="back"><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/></svg></span>Tous les modes</button>
   <div class="sm-title"><small>${kind} · Monde ${worldNo}</small><h1>${esc(w.name||d.title)}</h1><p>${esc(w.anime)}<b>${nodes.filter(n=>n.done).length}/${nodes.length} actes${k?' en '+DIFF[k].k:''}</b></p></div>
   ${d.raid?`<div class="sm-raidtag"><img src="${A}sm-boss.webp" alt=""><span><b>Raid de boss</b><small>Boss renforcés · chaque semaine : 1 poudre et 1 ticket d’Abysse par acte</small></span></div>`
   :`<div class="sm-diff" role="radiogroup" aria-label="Difficulté">${ds.map(o=>`<button type="button" role="radio" class="sm-dt t${o.k}${o.k===k?' is-on':''}" data-ss="diff" data-id="${o.k}" aria-checked="${o.k===k}"${o.open?'':` disabled title="Termine ce monde en ${DIFF[Math.max(0,o.k-1)].k}"`} style="--tc:${DIFF[o.k].c}">
     <span class="sm-dt-emb"><img src="${A}${['sm-battle','sm-boss','sm-hardcore'][o.k]}.webp" alt=""></span><span class="sm-dt-txt"><b>${DIFF[o.k].k}</b>${o.open?`<span class="sm-dt-bar" aria-label="${o.done} sur ${o.total||nodes.length}">${Array.from({length:o.total||nodes.length},(_,i)=>`<i${i<o.done?' class="on"':''}></i>`).join('')}<em>${o.done}/${o.total||nodes.length}</em></span>`:`<small><img src="${A}sm-lock.webp" alt="">${o.k===1?'Finis le Normal':'Finis le Difficile'}</small>`}</span></button>`).join('')}</div>`}
  </header>
  <main class="sm-map" style="--n:${nodes.length}">
   <svg class="sm-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="sm-path-bg" d="${pathD(P)}"/><path class="sm-path-on" d="${pathD(P.slice(0,Math.max(1,nodes.findIndex(n=>!n.done)+1||nodes.length)))}"/></svg>
   <ol class="sm-nodes">${nodes.map((n,i)=>`<li class="sm-spot" style="--x:${P[i].x}%;--y:${P[i].y}%;--d:${i*70}ms">
    <button type="button" class="sm-node${n.a.on?' is-on':''}${n.done?' is-done':''}${n.locked?' is-locked':''}${n.boss?' is-boss':''}" data-ss="act" data-id="${esc(n.a.id)}" aria-pressed="${!!n.a.on}" aria-label="Acte ${i+1} : ${esc(n.a.name)}">
     <span class="sm-card">${n.a.art?`<img src="${esc(n.a.art)}" alt="" loading="lazy" draggable="false">`:''}
      <span class="sm-card-ico"><img src="${A}${n.locked?'sm-lock':n.done?'sm-check':n.boss?'sm-boss':'sm-battle'}.webp" alt=""></span>
      <span class="sm-card-txt"><small>${n.boss?(d.raid?'Boss final':'Boss'):'Acte'} ${worldNo}-${i+1}</small><b>${esc(n.a.name||'Acte '+(i+1))}</b>${n.pips?`<span class="sm-pips">${n.pips}</span>`:''}</span></span>
     <span class="sm-ring" aria-hidden="true"><i></i></span>
    </button></li>`).join('')}</ol>
   <p class="sm-hint" aria-hidden="true"><img src="${A}sm-battle.webp" alt="">Touche un acte pour voir les adversaires et les récompenses</p>
  </main>
  <nav class="sm-worlds" aria-label="Mondes"><div class="sm-worlds-in">${d.worlds.map((x,i)=>`<button type="button" class="sm-w${x.on?' is-on':''}${x.locked?' is-locked':''}${x.done?' is-done':''}" data-ss="world" data-id="${esc(x.id)}" aria-pressed="${x.on}" title="${esc(x.anime+' · '+x.name)}">
   <img src="${esc(x.img)}" alt="" loading="lazy" draggable="false"><span class="sm-w-no">${String(i+1).padStart(2,'0')}</span><span class="sm-w-txt"><small>${esc(x.anime)}</small><b>${esc(x.name)}</b></span>${x.locked?`<img class="sm-w-lock" src="${A}sm-lock.webp" alt="">`:x.done?`<img class="sm-w-lock" src="${A}sm-check.webp" alt="">`:''}</button>`).join('')}</div></nav>
  <i class="sm-edge" aria-hidden="true"><i></i><i></i><i></i></i>
  <aside class="sm-panel"><div class="sm-p-body">
   <header class="sm-p-head"><small>${esc(w.name)} · ${nodes[ai]?.boss?'Boss':'Acte'} ${ai+1}/${nodes.length}</small>
    <h2>${esc(d.title||act.name)}</h2>
    <p class="sm-chips"><span class="sm-chip is-diff">${d.raid?'Raid':DIFF[k].k}</span><span class="sm-chip">${worldNo}-${ai+1}</span><span class="sm-chip${here.done?' is-done':''}">${esc(status)}</span></p></header>
   <section class="sm-sec sm-sec-foes"><h3>Adversaires<span class="sm-count"><img src="${IC.hp}" alt="PV">${fmt(hp)}<img src="${IC.atk}" alt="ATQ">${fmt(atk)} max</span></h3>
    <div class="sm-cards">${foes.map(f=>miniFace(f,true)).join('')||'<p class="sm-empty">Aucun adversaire.</p>'}</div></section>
   <section class="sm-sec sm-sec-rew"><h3>Récompenses possibles</h3>${!d.raid&&k&&(g('lb',()=>ECO.lootBoost[k])||1)>1?`<p class="sm-boost">${k===1?'Difficile : objets d’évolution 2 fois plus fréquents qu’en Normal':'Cauchemar : objets d’évolution 4 fois plus fréquents qu’en Normal (2 fois plus qu’en Difficile)'}</p>`:''}
    <div class="sm-cards">${rw.map(r=>{const pct=num(r.rate);const odds=r.sure||pct>=100?'<b class="is-sure">Garanti</b>':r.rate?`<b>${esc(r.rate)}</b><span>${esc(r.note||'de chance')}</span>`:'';
     const pity=r.pity!=null&&r.pityMax?`<span class="sm-pity" style="--pp:${Math.round((r.pityMax-r.pity)/r.pityMax*100)}%"><span class="sm-pity-bar"><i></i></span><span class="sm-pity-txt">Pity <b>${r.pityMax-r.pity}</b>/${r.pityMax}</span></span>`:'';
     return `<span class="sm-rw"><span class="sm-drop${r.done?' is-done':''}${r.art?' is-art':''}" style="--rc:${esc(r.c||'#a6a4b8')}" title="${esc(r.hint||(r.n+(r.rate?' · '+r.rate:'')+(r.pity!=null?' · garanti dans '+r.pity+' victoire(s)':'')))}">${r.tag?`<em>${esc(r.tag)}</em>`:''}${r.done?'<i class="sm-drop-ok">✓</i>':''}<span class="sm-drop-ico">${r.ico}</span><span class="sm-drop-plate">${r.q?`<b>${esc(r.q)}</b>`:''}<small>${esc(r.n)}</small></span></span><span class="sm-odds" style="--rc:${esc(r.c||'#a6a4b8')}">${odds}${pity}</span></span>`;}).join('')}</div></section>
   <section class="sm-sec sm-sec-team sm-team"><h3>Ta Squad<span class="sm-count"><img src="${IC.atk}" alt="ATQ">${fmt(d.power)}<img src="${IC.hp}" alt="PV">${fmt(d.hp)}</span></h3>
    <div class="sm-cards">${teamFaces(d)}<button type="button" class="sm-edit" data-ss="squad"><b>✎</b><span>Modifier<br>la Squad</span></button></div></section>
   </div>
   ${d.go?`<button type="button" class="sm-go" data-ss="go"${d.go.off||!kOpen?' disabled':''}><span>${esc(goLabel)}</span><small>${d.raid?'Raid':DIFF[k].k} · ${worldNo}-${ai+1}</small></button>`:''}
  </aside></section>`;
 }
 globalThis.yuroStoryMap={html,isOpen:()=>open,setOpen(v){open=!!v;const sm=document.querySelector('.sm');sm?.classList.toggle('sm-open',open);if(open&&sm&&matchMedia('(max-width:760px)').matches)requestAnimationFrame(()=>sm.querySelector('.sm-panel')?.scrollIntoView({behavior:'smooth',block:'start'}));}};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"story-map.js");}
/* story-stage.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const txt=e=>(e?.textContent||'').replace(/\s+/g,' ').trim();
 const num=s=>{const m=String(s||'').replace(/[\s  ]/g,'').match(/\d+/);return m?+m[0]:0;};
 const root=()=>document.getElementById('viewRoot');
 const shell=()=>root()?.querySelector('.mission-shell.mission-story:not(.ss-clone),.mission-shell.mission-raid:not(.ss-clone)');
 let last='',railScroll=0,railScrollX=0,bootDone=false,host=null,force=false;
 
 function morph(a,b){
  if(a.nodeType===1){for(const at of [...a.attributes])if(!b.hasAttribute(at.name))a.removeAttribute(at.name);for(const at of [...b.attributes])if(a.getAttribute(at.name)!==at.value)a.setAttribute(at.name,at.value);}
  const ac=[...a.childNodes],bc=[...b.childNodes];
  for(let i=0;i<bc.length;i++){const x=ac[i],y=bc[i];
   if(!x){a.appendChild(y);continue;}
   if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName){a.replaceChild(y,x);continue;}
   if(x.nodeType!==1){if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue;continue;}
   morph(x,y);}
  for(let i=ac.length-1;i>=bc.length;i--)a.removeChild(ac[i]);}

 function read(sh){
  const q=s=>sh.querySelector(s),qa=s=>[...sh.querySelectorAll(s)];
  const worlds=qa('.mission-world-tabs>button').map(b=>({id:b.dataset.missionWorld,img:b.querySelector('img')?.src||'',
   anime:txt(b.querySelector('small')),name:txt(b.querySelector('strong')),prog:txt(b.querySelector('em')),
   on:b.getAttribute('aria-pressed')==='true',locked:b.classList.contains('mp-world-locked'),done:b.classList.contains('world-complete')}));
  const acts=qa('.mission-act-rail>button').map(b=>{const t=(b.title||'').split('·');return {id:b.dataset.missionAct,
   on:b.getAttribute('aria-pressed')==='true',locked:b.classList.contains('locked'),done:/\b(complete|cleared|done)\b/.test(b.className)&&!b.classList.contains('incomplete'),
   name:(t[1]||t[0]||'').trim(),state:txt(b.querySelector('small')),art:(b.getAttribute('style')||'').match(/url\(["']?([^"')]+)/)?.[1]||''};});
  const enc=qa('.encounter-summary>div').map(d=>({k:txt(d.querySelector('small')),v:num(txt(d.querySelector('strong')))}));
  const foes=qa('.mission-enemies figure').map(f=>({img:f.querySelector('img')?.src||'',name:txt(f.querySelector('figcaption'))}));
  const loot=qa('.evo-loot-tiles>.evo-loot-tile').map((t,i)=>({i,name:txt(t.querySelector(':scope>b')),qty:txt(t.querySelector('.evo-loot-qty')),
   rate:txt(t.querySelector('small strong')),note:(txt(t.querySelector('small')).split('·')[1]||'').trim(),pity:t.querySelector('.evo-loot-pity')?num(txt(t.querySelector('.evo-loot-pity'))):null,pityMax:(()=>{try{return EVOLUTION_PITY;}catch{return 0;}})(),ico:t.querySelector('.evo-ico')?.innerHTML||'',col:t.style.getPropertyValue('--ir')||'#a6a4b8'}));
  const slots=qa('.mv5-slots>.cv-slot').map(s=>({name:txt(s.querySelector('.cv-slot-name')),rar:txt(s.querySelector('.cv-slot-rar')),
   art:(s.querySelector('.cv-slot-art')?.getAttribute('style')||'').match(/url\(["']?([^"')]+)/)?.[1]||s.querySelector('.cv-slot-art img')?.src||'',empty:!txt(s.querySelector('.cv-slot-name'))}));
  const sq=qa('.mv5-squad-stats b').map(b=>num(txt(b)));
  const go=q('button[data-story-level],button[data-raid-level],button[data-farm-start]');
  const clean=e=>e?e.outerHTML.replace(/\sid="[^"]*"/g,''):'';
  return {worlds,acts,enc,foes,loot,slots,power:sq[0]||0,hp:sq[1]||0,
   title:txt(q('.mission-stage-copy h2')),status:txt(q('.mission-stage-copy .mission-normal')),art:q('.mission-stage-art')?.src||foes[0]?.img||'',
   ki:txt(q('.mission-reward-body b')),kiNote:txt(q('.mission-reward-badge')),duo:q('.mv5-duo')?clean(q('.mv5-duo')):(q('.mission-enemies')||q('.evo-act-loot'))?'<div class="mv5-duo">'+(q('.mission-enemies')?'<section class="mv5-col mv5-foes"><h3>◈ Adversaires</h3>'+clean(q('.mission-enemies'))+'</section>':'')+(q('.evo-act-loot')?clean(q('.evo-act-loot')).replace('class="evo-act-loot','class="mv5-col evo-act-loot'):'')+'</div>':'',
   farm:sh.classList.contains('farm-missions')?{img:q('.farm-banner img')?.src||'',kicker:txt(q('.farm-banner-copy small')),name:txt(q('.farm-banner-copy strong')),tag:txt(q('.farm-banner-copy em')),
    chips:qa('.farm-banner-loot>span').map(x=>({b:txt(x.querySelector('b')),t:txt(x).replace(txt(x.querySelector('b')),'').trim()})),
    stats:qa('.farm-progress-grid>div').map(x=>({v:txt(x.querySelector('strong')),k:txt(x.querySelector('span'))})),pity:clean(q('.farm-pity'))}:null,rew:q('.mission-rewards')?clean(q('.mission-rewards')):q('.campaign-wallet-reward')?'<div class="ss-first"><small>'+esc(txt(q('.campaign-wallet-reward span')))+'</small><b>'+esc(txt(q('.campaign-wallet-reward b')))+'</b></div>':'',raid:sh.classList.contains('mission-raid'),eyebrow:txt(q('.mission-stage-copy .eyebrow')),
   go:go?{label:txt(go).replace(/[→›]/g,'').replace(/^[^\p{L}\d]+/u,'').trim(),off:go.disabled}:null};
 }

 function sig(d){return JSON.stringify([typeof storyDiff==='number'?storyDiff:0,(()=>{try{const e=state.story.eco||{};return [(e.d1||[]).length,(e.d2||[]).length,(e.ws||[]).length,(e.wr||[]).length];}catch{return 0;}})(),d.duo.length,d.rew.length,d.farm&&d.farm.stats,d.worlds.map(w=>w.id+(w.on?'*':'')+(w.locked?'L':'')+w.prog),d.acts.map(a=>a.id+(a.on?'*':'')+(a.locked?'L':'')+a.state),d.title,d.status,d.slots.map(s=>s.name),d.power,d.hp,d.go]);}

 const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V8a5 5 0 0 1 10 0v2h1.5v11h-13V10Zm2.6 0h4.8V8a2.4 2.4 0 0 0-4.8 0Z" fill="currentColor"/></svg>';
 const ICONS=['<path d="M12 2 4 6v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6Z"/>','<path d="m4 20 9-9m-2-6 8 8M14 3l7 7-3 3-7-7Z"/>','<path d="M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5m-5-1v2"/>','<path d="M4 12h4l2-6 4 12 2-6h4"/>'];
 const ico=i=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${ICONS[i%ICONS.length]}</svg>`;

 function html(d,enter){
  
  if(!d.farm&&globalThis.yuroStoryMap)return globalThis.yuroStoryMap.html(d,enter);
   
  if(d.farm&&typeof globalThis.yuroFarmStage==='function')return globalThis.yuroFarmStage(d,enter);
  const w=d.worlds.find(x=>x.on)||d.worlds[0]||{},act=d.acts.find(a=>a.on)||d.acts[0]||{},ai=Math.max(0,d.acts.indexOf(act));
  const won=d.acts.filter(a=>a.done||/remport|won|✓/i.test(a.state)).length;
  const motes=Array.from({length:16},(_,i)=>{const r=(n)=>((Math.sin((i+1)*n)*10000)%1+1)%1;return `<i style="--x:${(r(12.9)*100).toFixed(1)}%;--y:${(r(78.2)*100).toFixed(1)}%;--s:${(3+r(3.7)*8).toFixed(0)}px;--d:${(6+r(9.1)*7).toFixed(1)}s;--o:-${(r(5.3)*8).toFixed(1)}s"></i>`;}).join('');
  const fmt=v=>Number(v||0).toLocaleString('fr-FR');
  return `<section class="ss${enter?' is-enter':''}" aria-label="Mode Histoire">
  <div class="ss-bg" aria-hidden="true">${d.art?`<img class="ss-scene" src="${esc(d.art)}" alt="" draggable="false">`:''}<div class="ss-slash"></div><div class="ss-motes">${motes}</div></div>
  <button type="button" class="ss-back" data-ss="back"><span class="ss-back-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/></svg></span>Tous les modes</button>
  ${d.farm?`<aside class="ss-farm"><img src="${esc(d.farm.img||d.art)}" alt="" draggable="false"><div class="ss-farm-copy"><small>${esc(d.farm.kicker)}</small><b>${esc(d.farm.name)}</b><p>${esc(d.farm.tag)}</p>
   <ul>${d.farm.chips.map((c,i)=>`<li class="ss-chip-${i}"><b>${esc(c.b)}</b><small>${esc(c.t||['ki par victoire','chance de booster','victoires possibles'][i]||'')}</small></li>`).join('')}</ul></div></aside>`:`<nav class="ss-rail" aria-label="Mondes"><div class="ss-rail-in">${d.worlds.map((x,i)=>`<button type="button" class="ss-w${x.on?' is-on':''}${x.locked?' is-locked':''}" data-ss="world" data-id="${esc(x.id)}" aria-pressed="${x.on}" title="${esc(x.anime+' · '+x.name)}" style="--d:${i*45}ms">
   <span class="ss-w-art"><img src="${esc(x.img)}" alt="" loading="lazy" draggable="false"></span><span class="ss-w-tag"><small>${esc(x.anime)}</small><b>${esc(x.name)}</b><em>${esc(x.prog)}</em></span>${x.locked?`<span class="ss-w-lock">${LOCK}</span>`:''}</button>`).join('')}</div></nav>`}
  <main class="ss-main">
   ${d.acts.length?`<div class="ss-acts" role="tablist" style="--n:${d.acts.length}">${d.acts.map((a,i)=>`<button type="button" class="ss-act${a.on?' is-on':''}${a.locked?' is-locked':''}" data-ss="act" data-id="${esc(a.id)}" aria-pressed="${a.on}"${a.art?` style="--art:url('${esc(a.art)}')"`:''}><b>${i+1}</b><span><strong>${esc(a.name||'Acte '+(i+1))}</strong><small>${a.locked&&!/🔒/.test(a.state)?LOCK:''}${esc(a.state)}</small></span></button>`).join('')}</div>`:''}
   <header class="ss-head"><small>${esc(d.eyebrow||'Histoire')}</small><h1>${esc(d.title)}</h1><p>${esc(d.status)}</p></header>
   <div class="mission-shell mv5 ss-clone">${d.duo}</div>
   <ul class="ss-info">${d.enc.map((e,i)=>`<li class="ss-info-${i}"><span>${i===0?'<i class="ss-ico-img" style="--u:url(assets/ui/ico-hp2.webp)"></i>':i===1?'<i class="ss-ico-img" style="--u:url(assets/ui/ico-atk3.webp)"></i>':ico(i)}</span><small>${esc(e.k)}</small><b>${fmt(e.v)}</b></li>`).join('')}</ul>
   <div class="mission-shell mv5 ss-clone ss-rew">${d.rew}</div>
  </main>
  <aside class="ss-panel"><div class="ss-panel-deco" aria-hidden="true"><i></i><i></i></div>
   ${d.farm?`<header class="ss-id"><h2>${esc(d.farm.name)}</h2><p>Niveau infini</p></header>
   <div class="ss-fstats"><small>Ta progression</small><div>${d.farm.stats.map(x=>`<span><b>${esc(x.v)}</b><small>${esc(x.k)}</small></span>`).join('')}</div>${d.farm.pity?`<div class="mission-shell mv5 ss-clone ss-pity">${d.farm.pity}</div>`:''}</div>`:`<header class="ss-id"><h2>${esc(w.name)}</h2><p>${esc(w.anime)}<span>Acte ${ai+1}/${d.acts.length||3}</span></p></header>
   <div class="ss-prog"><small>Progression du monde</small><div class="ss-prog-steps">${d.acts.map((a,i)=>`<i class="${a.locked?'is-locked':a.on?'is-on':''}${(a.done||/remport|won|✓/i.test(a.state))?' is-done':''}">${i+1}</i>`).join('')}</div><b>${won}<small>/${d.acts.length||3} actes</small></b></div>`}
   <section class="ss-team"><header><small>Ta squad</small><button type="button" data-ss="squad">Modifier</button></header>
    <div class="ss-team-slots">${d.slots.map((s,i)=>`<span class="ss-sl${s.empty?' is-empty':''}${i===0?' is-lead':''}">${s.art?`<img src="${esc(s.art)}" alt="" loading="lazy" draggable="false">`:''}<em>${esc(s.rar)}</em><b>${esc(s.name||'Vide')}</b></span>`).join('')}</div>
    <p><span>⚔ ${fmt(d.power)} <small>puissance</small></span><span>♥ ${fmt(d.hp)} <small>PV</small></span></p></section>
   ${d.go?`<button type="button" class="ss-go" data-ss="go"${d.go.off?' disabled':''}><span>${esc(d.go.label||'Entrer au combat')}</span></button>`:''}
  </aside></section>`;
 }

 function relay(t){const sh=shell();if(!sh)return;const k=t.dataset.ss,id=t.dataset.id;
  const SM=globalThis.yuroStoryMap;
  if(k==='act'&&SM){SM.setOpen(true);if(t.classList.contains('is-on'))return;}
  if(k==='world'&&t.classList.contains('is-on'))return;
  if(k==='diff'){if(t.disabled)return;const nk=Number(id)||0;try{storyDiff=nk;}catch{}
    
   try{const cur=sh.querySelector('.mission-act-rail>button[aria-pressed="true"]')?.dataset.missionAct;const lv=storyLevels.find(l=>String(l.id)===String(cur));
    if(nk&&lv&&!ecoDiffOpen(lv.id,nk)){const list=ecoWorldLevels(lv.worldId).filter(l=>ecoDiffOpen(l.id,nk));const tg=list.find(l=>!(state.story.eco?.['d'+nk]||[]).includes(l.id))||list[list.length-1];
     const b=tg&&sh.querySelector(`.mission-act-rail>button[data-mission-act="${CSS.escape(String(tg.id))}"]`);if(b){b.click();try{storyDiff=nk;}catch{}}}}catch(e){console.warn('[story-map]',e);}
   force=true;sync();return;}
  const pick={back:()=>sh.closest('.combat-page')?.querySelector('[data-cv-home]'),squad:()=>sh.querySelector('[data-combat-mode="squad"]'),
   world:()=>sh.querySelector(`.mission-world-tabs>button[data-mission-world="${CSS.escape(id)}"]`),act:()=>sh.querySelector(`.mission-act-rail>button[data-mission-act="${CSS.escape(id)}"]`),
   go:()=>sh.querySelector('button[data-story-level],button[data-raid-level],button[data-farm-start]'),loot:()=>sh.querySelectorAll('.evo-loot-tiles>.evo-loot-tile')[+t.dataset.i]}[k];
  const b=pick&&pick();if(b&&!b.disabled)b.click();}

 function sync(){const r=root(),sh=shell(),on=!!sh&&!document.documentElement.classList.contains('in-battle');
  

  const mapMode=!!globalThis.yuroStoryMap&&!!sh&&!sh.classList.contains('farm-missions');
  let st=host&&host.isConnected?host:null;
  if(st&&mapMode!==(st.parentNode!==r)){st.remove();st=null;last='';}
  if(!st&&host&&on&&r){if(mapMode)r.after(host);else r.prepend(host);st=host;}
  if(!on){if(st)st.remove();globalThis.yuroStoryMap?.setOpen(false);if(document.documentElement.classList.contains('ss-on'))document.documentElement.classList.remove('ss-on');last='';return;}
  let d;try{d=read(sh);}catch(e){console.warn('[story-stage]',e);return;}
  const s=sig(d);if(st&&s===last&&!force)return;force=false;
  const enter=!last;
  if(!st){st=host=document.createElement('div');st.className='ss-host';if(mapMode)r.after(st);else r.prepend(st);}
  const out=html(d,enter),cur=st.firstElementChild;
  if(!enter&&cur){const tp=document.createElement('template');tp.innerHTML=out;const nx=tp.content.firstElementChild;if(nx&&nx.nodeName===cur.nodeName&&nx.className.split(' ')[0]===cur.className.split(' ')[0])morph(cur,nx);else st.innerHTML=out;}else st.innerHTML=out;last=s;document.documentElement.classList.add('ss-on');
   
  const nn=st.querySelector('.sm-nodes'),non=nn?.querySelector('.sm-node.is-on')?.parentElement;if(nn&&non&&nn.scrollWidth>nn.clientWidth+4)nn.scrollLeft=Math.max(0,non.offsetLeft-nn.clientWidth/2+non.clientWidth/2);
  const nr=st.querySelector('.ss-rail-in,.sm-worlds-in');if(nr){if(enter){const on=nr.querySelector('.ss-w.is-on');if(on){nr.scrollTop=Math.max(0,on.offsetTop-nr.clientHeight/2+on.clientHeight/2);if(nr.scrollWidth>nr.clientWidth+4)nr.scrollLeft=Math.max(0,on.offsetLeft-nr.clientWidth/2+on.clientWidth/2);railScrollX=nr.scrollLeft;}}else{nr.scrollTop=railScroll; nr.scrollLeft=railScrollX;}}
 }

 function boot(){if(bootDone)return;const r=root();if(!r)return;bootDone=true;
   
  new MutationObserver(m=>{if(m.every(x=>x.target.closest?.('.ss-host')))return;sync();}).observe(r,{childList:true,subtree:true});
  document.addEventListener('scroll',e=>{if(!e.target.closest?.('.ss-host'))return;if(e.target.classList?.contains('ss-rail-in')||e.target.classList?.contains('sm-worlds-in')){railScroll=e.target.scrollTop;railScrollX=e.target.scrollLeft;}},true);
  document.addEventListener('click',e=>{if(!e.target.closest?.('.ss-host'))return;const t=e.target.closest('.ss [data-ss],.sm [data-ss]');
   if(!t){const sm=e.target.closest('.sm');if(sm&&sm.classList.contains('sm-open')&&!e.target.closest('.sm-panel,button,a,input,select'))globalThis.yuroStoryMap?.setOpen(false);return;}
   e.preventDefault();relay(t);});
   
  let drag=null,dragged=false;
  document.addEventListener('pointerdown',e=>{const w=e.pointerType==='mouse'&&e.button===0&&e.target.closest?.('.ss-host .sm-worlds-in');if(!w)return;drag={w,x:e.clientX,l:w.scrollLeft};dragged=false;});
  document.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!dragged&&Math.abs(dx)>6){dragged=true;drag.w.classList.add('is-drag');}if(dragged){drag.w.scrollLeft=drag.l-dx;railScrollX=drag.w.scrollLeft;}});
  const endDrag=()=>{if(!drag)return;drag.w.classList.remove('is-drag');drag=null;};
  document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
  document.addEventListener('click',e=>{if(dragged&&e.target.closest?.('.ss-host .sm-worlds-in')){e.stopPropagation();e.preventDefault();}dragged=false;},true);
  document.addEventListener('wheel',e=>{const w=e.target.closest?.('.ss-host .sm-worlds-in');if(!w||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;w.scrollLeft+=e.deltaY;railScrollX=w.scrollLeft;e.preventDefault();},{passive:false});
  sync();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
 globalThis.yuroStoryStage={sync};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"story-stage.js");}
/* icon-swap.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const MAP={'♥':'hp','❤':'hp','⚔':'atk','⌕':'search','🔒':'lock','🛡':'shield','✉':'chat','↻':'refresh','⟳':'refresh'};
 const RE=/(♥|❤|⚔|⌕|🔒|🛡|✉|↻|⟳)️?/g;
 
 const KI_NUM=/(\d)([\s\u202f\u00a0]?)(Ki|KI|ki)(?![\p{L}\d])/gu, KI_ALONE=/^\s*(Ki|KI|ki)\s*$/;
 const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','SELECT','OPTION','TITLE','svg','SVG','CODE','PRE']);
 function kiSpan(txt){const e=document.createElement('span');e.className='yi yi-ki';e.setAttribute('aria-hidden','true');e.textContent=txt;return e;}
 
 let boxDisplay=new Map();
 function swapKi(t){const s=t.nodeValue,p=t.parentNode;if(!s||!p||SKIP.has(p.nodeName)||p.closest?.('.yi,[contenteditable],[data-no-icons],input,textarea'))return false;
  if(KI_ALONE.test(s)&&!p.closest('.evo-loot-tile,.ss-item,.evo-loot')){const m=s.match(KI_ALONE);const f=document.createDocumentFragment();const i=s.indexOf(m[1]);if(i)f.append(s.slice(0,i));const k=kiSpan(m[1]);k.classList.add('yi-ki-solo');f.append(k);if(i+m[1].length<s.length)f.append(s.slice(i+m[1].length));p.replaceChild(f,t);return true;}
  KI_NUM.lastIndex=0;if(!KI_NUM.test(s))return false;KI_NUM.lastIndex=0;
  if(p.nodeType===1&&p.childNodes.length===1){const d=boxDisplay.has(p)?boxDisplay.get(p):getComputedStyle(p).display;if(/flex|grid/.test(d))return false;}
  const f=document.createDocumentFragment();let i=0,m;while((m=KI_NUM.exec(s))){const k=m.index+m[1].length+m[2].length;f.append(s.slice(i,k));f.append(kiSpan(m[3]));i=k+m[3].length;}
  if(i<s.length)f.append(s.slice(i));p.replaceChild(f,t);return true;}
 const numTail=(box,e)=>{try{const r=document.createRange();r.setStart(box,0);r.setEndBefore(e);return /\d\s*$/.test(r.toString());}catch(_){return false;}};
 function dedupeKi(root){(root&&root.querySelectorAll?root:document).querySelectorAll('.yi-ki-solo:not(.yi-ki-seen)').forEach(e=>{if(e.classList.contains('yi-ki-seen'))return;let a=e.parentElement,box=null;
  for(let k=0;k<4&&a;k++,a=a.parentElement){if(a.textContent.length>220)break;if(a.querySelectorAll('.yi-ki').length>1){box=a;break;}}
  e.classList.add('yi-ki-seen');if(!box)return;const all=[...box.querySelectorAll('.yi-ki')];all.forEach(x=>x.classList.add('yi-ki-seen'));
  const num=all.filter(x=>numTail(box,x));const keep=num.length?num:[all[0]];all.forEach(x=>{if(!keep.includes(x)&&x.classList.contains('yi-ki-solo'))x.classList.add('yi-ki-dup');else if(num.includes(x))x.classList.add('yi-ki-num');});});}
 function swapText(t){if(swapKi(t))return;const s=t.nodeValue;if(!s||!RE.test(s))return;RE.lastIndex=0;
  const p=t.parentNode;if(!p||SKIP.has(p.nodeName)||p.closest?.('.yi,[contenteditable],[data-no-icons]'))return;
  const f=document.createDocumentFragment();let i=0,m;
  while((m=RE.exec(s))){if(m.index>i)f.append(s.slice(i,m.index));const e=document.createElement('span');e.className='yi yi-'+MAP[m[1]];e.setAttribute('aria-hidden','true');e.textContent=m[0];f.append(e);i=m.index+m[0].length;}
  if(i<s.length)f.append(s.slice(i));p.replaceChild(f,t);}
 function scan(n){if(n.nodeType===3){swapText(n);return;}if(n.nodeType!==1||SKIP.has(n.nodeName)||n.classList?.contains('yi'))return;
  const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);const list=[];let t;while((t=w.nextNode())){const v=t.nodeValue;RE.lastIndex=0;KI_NUM.lastIndex=0;if(RE.test(v)||KI_ALONE.test(v)||KI_NUM.test(v))list.push(t);}RE.lastIndex=0;
  boxDisplay=new Map();for(const t of list){const p=t.parentNode;KI_NUM.lastIndex=0;if(p&&p.nodeType===1&&p.childNodes.length===1&&!boxDisplay.has(p)&&KI_NUM.test(t.nodeValue))boxDisplay.set(p,getComputedStyle(p).display);}KI_NUM.lastIndex=0;
  list.forEach(swapText);boxDisplay=new Map();dedupeKi(n);}
 let pending=new Set(),q=false;
 const flush=()=>{q=false;const ns=[...pending];pending.clear();for(const n of ns)if(n.isConnected){scan(n);if(n.nodeType===3&&n.parentElement)dedupeKi(n.parentElement.parentElement||n.parentElement);}};
 function boot(){scan(document.body);
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')pending.add(m.target);else m.addedNodes.forEach(n=>pending.add(n));}
   if(pending.size&&!q){q=true;requestAnimationFrame(flush);}}).observe(document.body,{childList:true,subtree:true,characterData:true});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"icon-swap.js");}
/* topbar-extras.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const NEWS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h13v14H6a2 2 0 0 1-2-2Z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M7.5 9h6M7.5 12.5h6M7.5 16h4"/></svg>';
 const MAIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>';
 const count=n=>n>9?'9+':String(n);
 function news(){const pro=document.querySelector('body>.topbar .profile');if(!pro||document.getElementById('gxNewsButton'))return;
  const b=document.createElement('button');b.type='button';b.id='gxNewsButton';b.className='gx-news-btn';b.dataset.mnavItem='news';b.setAttribute('aria-label','News et annonces');
  b.innerHTML=NEWS+'<span>News</span><span class="gx-dot">0</span>';
  b.addEventListener('click',()=>{if(typeof newsUI==='undefined')return;if(newsUI.open)closeNews();else{if(typeof mailUI!=='undefined'&&mailUI.open){mailUI.open=false;renderMailPanel();}openNews();}});
  pro.prepend(b);}
 function mail(){const nav=document.querySelector('.sidebar .primary-nav')||document.querySelector('.sidebar nav');if(!nav||nav.querySelector('.gx-mail-nav'))return;
  const b=document.createElement('button');b.type='button';b.className='nav-item gx-mail-nav tn-fold';b.dataset.mnavItem='mail';
  b.innerHTML='<span class="nav-icon" aria-hidden="true">'+MAIL+'</span><span class="nav-copy"><b>Boîte mail</b><em>Cadeaux et messages</em></span><span class="gx-dot">0</span><span class="nav-chevron" aria-hidden="true">›</span>';
  b.addEventListener('click',()=>{if(typeof mailUI==='undefined')return;mailUI.open=!mailUI.open;if(mailUI.open&&typeof newsUI!=='undefined'&&newsUI.open)closeNews();renderMailPanel();if(mailUI.open&&typeof loadMail==='function')loadMail(true);
   if(document.documentElement.classList.contains('gx-nav-open'))document.querySelector('.gx-menu-btn')?.click();});
  const after=nav.querySelector('.cagnotte-nav');if(after)after.before(b);else nav.append(b);}
 function badges(){try{const n=typeof newsUnread==='function'?newsUnread():0,b=document.getElementById('gxNewsButton');if(b){if(b.classList.contains('has-unread')!==n>0)b.classList.toggle('has-unread',n>0);setDot(b,count(n));}}catch(e){}
  try{const m=typeof mailUnclaimed==='function'?mailUnclaimed():0,b=document.querySelector('.gx-mail-nav');if(b){if(b.classList.contains('has-unread')!==m>0)b.classList.toggle('has-unread',m>0);setDot(b,count(m));}}catch(e){}}
  
 function setDot(b,t){const d=b.querySelector('.gx-dot');if(d&&d.textContent!==String(t))d.textContent=t;}
 function boot(){news();mail();badges();setInterval(()=>{news();mail();badges();},4000);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else setTimeout(boot,0);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"topbar-extras.js");}
/* quests-handbook.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 let pick=null,last='',guideDay=0,legendTrack='farm',busy=false,afterClaim=null;
 const txt=e=>(e?.textContent||'').replace(/\s+/g,' ').trim();
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const num=n=>(Number(n)||0).toLocaleString('fr-FR');
 
 const TRACKS={farm:['Salle du temps','時','combat'],story:['Histoire','物','combat'],raid:['Raid','襲','combat'],booster:['Boosters','開','boosters'],tower:['Château','塔','combat'],trade:['Revente','売','market']};
 const hasOT=()=>typeof questOneTime!=='undefined'&&Array.isArray(questOneTime);
 const towerBest=()=>{const b=typeof infinityUI!=='undefined'?infinityUI?.data?.me?.best:undefined;return Number.isFinite(b)?b:null;};
 
 let mSold=null,mAt=0;
 function loadSold(){if(Date.now()-mAt<30000)return;mAt=Date.now();fetch('/api/market?mysales=1',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(10000)}).then(r=>r.ok?r.json():null).then(d=>{if(Number.isFinite(d?.sold)&&d.sold!==mSold){mSold=d.sold;last='';sync();}}).catch(()=>{});}
 
 const towerSeason=()=>{const id=typeof infinityUI!=='undefined'?Number(infinityUI?.data?.season?.id):0;return Number.isSafeInteger(id)?id:0;};
 const stat=q=>{if(q.stat==='towerBest'){const b=towerBest();if(b===null)return null;if(q.track==='guide')return b;return typeof questOneTimeProgress==='function'?questOneTimeProgress(state,q,{towerSeason:towerSeason(),towerSeasonBest:b}):b;}
  if(q.stat==='marketSold')return mSold;return typeof questOneTimeProgress==='function'?questOneTimeProgress(state,q):(typeof questOneTimeStat==='function'?questOneTimeStat(state,q.stat):0);};
 const claimed=()=>new Set(Array.isArray(state?.questOneTimeClaims)?state.questOneTimeClaims:[]);
 function status(q,cl=claimed()){if(cl.has(q.id))return 'done';if(q.track==='guide'&&!questOneTime.every(x=>x.track!=='guide'||!(x.day<q.day)||cl.has(x.id)))return 'locked';const v=stat(q);if(v===null)return 'unknown';return v>=q.goal?'ready':'todo';}
 const card=id=>{try{return typeof cardById==='function'?cardById(id):cards.find(c=>c.id===id);}catch(_){return null;}};
 const art=c=>c?(typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image):'';
 function tiles(q){const t=[];if(q.ki)t.push(`<span class="qh-tile is-ki"><img src="assets/ki-orb.webp" alt=""><b>${num(q.ki)}</b></span>`);
  if(q.boosters)t.push(`<span class="qh-tile is-pack" title="Booster Multivers"><img src="assets/ui/pack-multivers.webp" alt="Booster Multivers"><b>×${q.boosters}</b></span>`);
  if(q.eclipse)t.push(`<span class="qh-tile is-pack is-eclipse" title="Booster Éclipse"><img src="assets/ui/pack-eclipse.webp" alt="Booster Éclipse"><b>×${q.eclipse}</b></span>`);
  if(Number.isSafeInteger(q.card)){const c=card(q.card);t.push(`<span class="qh-tile is-lr" title="${esc(c?.name||'Carte LR')}"><img src="${esc(art(c))}" alt=""><b>LR</b></span>`);}return t.join('');}
 function row(q,cl){const st=status(q,cl),v=stat(q),pct=v===null?0:Math.min(100,Math.round(v/q.goal*100)),go=TRACKS[q.track]?.[2]||({opened:'boosters',sold:'collection'}[q.stat]||'combat');
  const act=st==='ready'?`<button type="button" class="qh-claim" data-ot-claim="${q.id}">Réclamer</button>`:st==='done'?`<span class="qh-state is-done">Réclamé</span>`:
   st==='locked'?`<span class="qh-state is-locked">Bloquée</span>`:st==='unknown'?(q.stat==='marketSold'?`<button type="button" class="qh-go" data-quest-go="market">Voir le marché</button>`:`<button type="button" class="qh-go" data-ot-tower>Voir le Château</button>`):`<button type="button" class="qh-go" data-quest-go="${go}">En cours</button>`;
  return `<li class="qh-row is-${st}"><div class="qh-row-main"><div class="qh-band">${esc(q.title)}</div><p>${esc(q.description)}</p>
   <div class="qh-prog"><span><i style="width:${pct}%"></i></span><em>${v===null?'?':num(Math.min(v,q.goal))} / ${num(q.goal)}</em></div></div><div class="qh-rewards">${tiles(q)}</div><div class="qh-act">${act}</div></li>`;}
 function guideHTML(){const cl=claimed(),list=questOneTime.filter(q=>q.track==='guide'),days=[...new Set(list.map(q=>q.day))],done=list.filter(q=>cl.has(q.id)).length;
  
  const open=d=>list.every(q=>!(q.day<d)||cl.has(q.id));
  if(!guideDay||!open(guideDay)){guideDay=(days.find(d=>open(d)&&list.some(q=>q.day===d&&!cl.has(q.id)))||[...days].reverse().find(open)||days[0]);}
  const ready=d=>list.filter(q=>q.day===d&&status(q,cl)==='ready').length;
  return `<section class="qv-group qh-extra" data-period="guide"><header class="qv-head"><span class="qv-k" lang="ja" aria-hidden="true">初</span><h2>Guide du débutant</h2><p class="qv-info">Les premiers pas dans YURO, étape par étape</p><span class="qv-score">${done} / ${list.length}</span></header>
   <nav class="qh-days" aria-label="Étapes du guide">${days.map(d=>open(d)?`<button type="button" class="${d===guideDay?'is-on':''}${list.filter(q=>q.day===d).every(q=>cl.has(q.id))?' is-done':''}" data-ot-day="${d}" aria-pressed="${d===guideDay}">Étape ${d}${ready(d)?'<i></i>':''}</button>`:`<button type="button" class="is-locked" disabled aria-disabled="true" title="Termine l’étape ${d-1} pour débloquer"><img src="assets/ui/ico-lock2.webp" alt="" aria-hidden="true">Étape ${d}</button>`).join('')}</nav>
   <ol class="qh-list">${list.filter(q=>q.day===guideDay).map(q=>row(q,cl)).join('')}</ol>
   <div class="qh-guide-total"><b>${done}</b><small>objectifs<br>terminés</small><span><i style="width:${Math.round(done/list.length*100)}%"></i></span><em>${list.length}</em></div></section>`;}
 function legendHTML(){const cl=claimed(),tracks=Object.keys(TRACKS),list=questOneTime.filter(q=>q.track===legendTrack);
  return `<section class="qv-group qh-extra" data-period="legend"><header class="qv-head"><span class="qv-k" lang="ja" aria-hidden="true">伝</span><h2>Paliers légendaires</h2><p class="qv-info">Une carte LR au bout de chaque chemin · une seule fois par compte</p><span class="qv-score">${questOneTime.filter(q=>q.track!=='guide'&&Number.isSafeInteger(q.card)&&cl.has(q.id)).length} / ${tracks.length} LR</span></header>
   <nav class="qh-tracks" aria-label="Chemins">${tracks.map(t=>{const r=questOneTime.filter(q=>q.track===t&&status(q,cl)==='ready').length;return `<button type="button" class="${t===legendTrack?'is-on':''}" data-ot-track="${t}" aria-pressed="${t===legendTrack}"><span lang="ja" aria-hidden="true">${TRACKS[t][1]}</span>${TRACKS[t][0]}${r?'<i></i>':''}</button>`;}).join('')}</nav>
   <ol class="qh-list is-legend">${list.map(q=>row(q,cl)).join('')}</ol></section>`;}
 function featureHTML(){if(!hasOT())return '';const cl=claimed();let q=null;
  if(pick==='legend')q=questOneTime.find(x=>x.track===legendTrack&&Number.isSafeInteger(x.card));
  else if(pick==='guide')q=questOneTime.find(x=>x.track==='guide'&&Number.isSafeInteger(x.card));
  else{const lr=questOneTime.filter(x=>Number.isSafeInteger(x.card)&&!cl.has(x.id));q=lr.sort((a,b)=>((stat(b)??0)/b.goal)-((stat(a)??0)/a.goal))[0]||questOneTime.find(x=>Number.isSafeInteger(x.card));}
  if(!q)return '';const c=card(q.card),v=stat(q),pct=v===null?0:Math.min(100,Math.round(v/q.goal*100)),st=status(q,cl);
  return `<aside class="qh-feature" aria-label="Carte LR à gagner"><p class="qh-feature-k">${st==='done'?'Déjà gagnée':'Récompense légendaire'}</p>
   <div class="qh-frame${st==='done'?' is-won':''}"><img class="qh-frame-art" src="${esc(art(c))}" alt=""><img class="qh-frame-ring" src="assets/ui/lr-frame.webp" alt="" aria-hidden="true"><span class="qh-frame-tag">LR</span><i class="qh-rays" aria-hidden="true"></i></div>
   <h3>${esc(c?.name||'Carte LR')}</h3><small>${esc(c?.series||'')}</small><p>${esc(q.description)}</p>
   <div class="qh-prog"><span><i style="width:${pct}%"></i></span><em>${v===null?'?':num(Math.min(v,q.goal))} / ${num(q.goal)}</em></div>
   ${pick!=='legend'?`<button type="button" class="qh-go" data-qh-goto="legend" data-ot-track-go="${q.track}">Voir les paliers</button>`:''}</aside>`;}
 
 function fitName(qv){const h=qv.querySelector('.qh-feature h3');if(!h)return;requestAnimationFrame(()=>{const cs=getComputedStyle(h),room=h.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),rg=document.createRange();rg.selectNodeContents(h);if(rg.getBoundingClientRect().width>room*.86||h.textContent.trim().length>12){const first=h.textContent.trim().split(/\s+/)[0];if(first)h.textContent=first;}});}
 function sync(){const qv=document.querySelector('#viewRoot section.qv');if(!qv)return;
  const groups=[...qv.querySelectorAll(':scope>.qv-group:not(.qh-extra)')];if(!groups.length)return;
  if(hasOT())loadSold();
  groups.forEach((g,gi)=>{if(!g.dataset.period)g.dataset.period=g.classList.contains('is-ready')?'ready':g.querySelector('.qv-q.is-done')&&!g.querySelector('.qv-q:not(.is-done)')?'claimed':'g'+gi;
   g.querySelectorAll('.qv-q[data-quest-id]').forEach(li=>{if(li.querySelector('.qh-band'))return;const d=typeof questDefinitions!=='undefined'&&questDefinitions.find(x=>x.id===li.dataset.questId);if(d)li.querySelector('.qv-main')?.insertAdjacentHTML('afterbegin',`<div class="qh-band">${esc(d.title)}</div>`);});
   g.querySelectorAll('.qv-pack:not([data-qh])').forEach(p=>{const n=(p.textContent.match(/\d+/)||['1'])[0];p.dataset.qh='1';const ec=p.classList.contains('is-eclipse');p.title=ec?'Booster Éclipse':'Booster Multivers';p.innerHTML=`<img src="assets/ui/pack-${ec?'eclipse':'multivers'}.webp" alt=""><b>×${n}</b>`;});});
  const info=groups.map(g=>({p:g.dataset.period,k:txt(g.querySelector('.qv-k')),n:txt(g.querySelector('h2')).replace(/\s*\d+$/,''),s:(g.querySelector('.qv-score')?.firstChild?.textContent||'').trim(),ready:g.querySelectorAll('.qv-q.is-ready').length,all:g.querySelectorAll('.qv-q').length}));
  const cl=hasOT()?claimed():new Set(),gReady=hasOT()?questOneTime.filter(q=>q.track==='guide'&&status(q,cl)==='ready').length:0,lReady=hasOT()?questOneTime.filter(q=>q.track!=='guide'&&status(q,cl)==='ready').length:0;
  const extras=hasOT()?['guide','legend']:[];const all=[...info.map(i=>i.p),...extras];
   
  if(pick&&!all.includes(pick)&&afterClaim&&all.includes(afterClaim))pick=afterClaim;
  if(!pick||!all.includes(pick))pick=(info.find(i=>i.ready)||(gReady?{p:'guide'}:null)||info[0]).p;
  const sig=JSON.stringify([pick,guideDay,legendTrack,info,gReady,lReady,[...cl],towerBest(),hasOT()&&questOneTime.map(q=>stat(q))]);let nav=qv.querySelector(':scope>.qh-tabs');
  if(nav&&sig===last&&qv.dataset.qtab===pick)return;last=sig;qv.dataset.qtab=pick;qv.classList.add('qh');
  

  const exHTML=hasOT()?guideHTML()+legendHTML()+featureHTML():'';
  if(exHTML!==qv.__qhEx||(exHTML&&!qv.querySelector(':scope>.qh-feature,:scope>.qh-extra'))){qv.__qhEx=exHTML;
   qv.querySelectorAll(':scope>.qh-extra,:scope>.qh-feature').forEach(e=>e.remove());
   if(exHTML){qv.insertAdjacentHTML('beforeend',exHTML);fitName(qv);const fa=qv.querySelector('.qh-frame-art')?.getAttribute('src');qv.style.setProperty('--qh-bg',fa?`url("${fa.replace(/"/g,'')}")`:'none');}}
  if(!nav){nav=document.createElement('nav');nav.className='qh-tabs';nav.setAttribute('aria-label','Sections du carnet');(qv.querySelector(':scope>.qv-sign')||qv.firstElementChild).after(nav);}
  const tab=(p,k,n,small,r)=>`<button type="button" class="qh-tab${p===pick?' is-on':''}${r?' has-ready':''}" data-qh="${p}" aria-pressed="${p===pick}"><span class="qh-k" lang="ja" aria-hidden="true">${k}</span><span class="qh-n"><b>${esc(n)}</b><small>${esc(small)}</small></span>${r?`<em>${r}</em>`:''}</button>`;
  const navHTML=`<p class="qh-sec">Quêtes <small>se renouvellent</small></p>`+info.map(i=>tab(i.p,i.k,i.n,i.p==='ready'?i.all+' à réclamer':i.s?i.s.replace(/\s+/g,'')+' faites':i.all+' quêtes',i.ready)).join('')+
   (hasOT()?`<p class="qh-sec">Progression <small>une seule fois</small></p>`+tab('guide','初','Guide du débutant',questOneTime.filter(q=>q.track==='guide'&&cl.has(q.id)).length+'/'+questOneTime.filter(q=>q.track==='guide').length+' étapes',gReady)+tab('legend','伝','Paliers légendaires','6 cartes LR à gagner',lReady):'');
  if(nav.__qhNav!==navHTML){nav.__qhNav=navHTML;nav.innerHTML=navHTML;}
  [...qv.querySelectorAll(':scope>.qv-group')].forEach(g=>g.classList.toggle('qh-on',g.dataset.period===pick));}
 async function claim(id,btn){if(busy||typeof questClaimServer!=='function')return;busy=true;btn&&(btn.disabled=true);
  try{const r=await questClaimServer('ot:'+id);const c=Number.isSafeInteger(r?.card)?card(r.card):null;
   typeof notify==='function'&&notify((c?'Carte LR obtenue : '+c.name+' · ':'')+(r?.ki?'+'+num(r.ki)+' ki':'')+(r?.boosters?' · +'+r.boosters+' booster'+(r.boosters>1?'s':''):''));}
  catch(e){typeof notify==='function'&&notify(e.message||'Récupération impossible.');}finally{busy=false;last='';sync();}}
 function boot(){const r=document.getElementById('viewRoot');if(!r)return;
  let q=false;new MutationObserver(m=>{if(m.every(x=>x.target.closest?.('.qh-tabs,.qh-extra,.qh-feature')||x.target.id==='questCountdown'||x.target.parentElement?.id==='questCountdown'))return;if(!q){q=true;requestAnimationFrame(()=>{q=false;sync();});}}).observe(r,{childList:true,subtree:true});
  r.addEventListener('click',e=>{const c=e.target.closest?.('[data-claim-quest],[data-claim-all-quests]');if(c){const id=c.dataset.claimQuest||c.closest('.qv-group')?.querySelector('[data-claim-quest]')?.dataset.claimQuest,d=typeof questDefinitions!=='undefined'&&questDefinitions.find(x=>x.id===id);if(d?.period)afterClaim=d.period;}},true);
  r.addEventListener('click',e=>{const t=e.target.closest('.qh-tab,[data-ot-day],[data-ot-track],[data-ot-claim],[data-qh-goto],[data-ot-tower]');if(!t)return;
   if(t.dataset.otClaim){claim(t.dataset.otClaim,t);return;}
   if(t.hasAttribute('data-ot-tower')){if(typeof storyMode!=='undefined')storyMode='infinity';typeof switchView==='function'&&switchView('combat');return;}
   if(t.dataset.otDay)guideDay=+t.dataset.otDay;else if(t.dataset.otTrack)legendTrack=t.dataset.otTrack;else if(t.dataset.qhGoto){pick=t.dataset.qhGoto;if(t.dataset.otTrackGo)legendTrack=t.dataset.otTrackGo;}else pick=t.dataset.qh;
   last='';sync();});sync();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"quests-handbook.js");}
/* quests-soft.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 if(typeof renderQuests!=='function')return;
 const draw=renderQuests;
 const FOREIGN=/(^|\s)(qh-tabs|qh-extra|qh-feature|qh-band)(\s|$)/;
 const KEEP_ATTR=new Set(['data-period','data-qtab','data-qh','title','style']);
 const KEEP_CLASS=/^(qh|yuro-)/;
 const foreign=n=>n.nodeType===1&&FOREIGN.test(n.getAttribute('class')||'');
 const key=n=>{if(n.nodeType!==1)return '#'+n.nodeType;const c=(n.getAttribute('class')||'').trim().split(/\s+/)[0]||'';
  return n.tagName+'|'+(n.id||(n.dataset.questId?'q:'+n.dataset.questId:'')||n.getAttribute('aria-labelledby')||(n.dataset.period&&!/^(ready|claimed|g\d+)$/.test(n.dataset.period)?'p:'+n.dataset.period:'')||c);};
 function attrs(live,fresh){
  for(const a of [...fresh.attributes]){let v=a.value;
   if(a.name==='class'){const keep=(live.getAttribute('class')||'').split(/\s+/).filter(t=>KEEP_CLASS.test(t)&&!v.split(/\s+/).includes(t));if(keep.length)v=(v+' '+keep.join(' ')).trim();}
   if(live.getAttribute(a.name)!==v)live.setAttribute(a.name,v);}
  for(const a of [...live.attributes])if(!fresh.hasAttribute(a.name)){if(a.name==='class'){const k=a.value.split(/\s+/).filter(t=>KEEP_CLASS.test(t)).join(' ');if(k!==a.value)k?live.setAttribute('class',k):live.removeAttribute('class');}else if(!KEEP_ATTR.has(a.name))live.removeAttribute(a.name);}
  if(fresh.tagName==='BUTTON'&&live.disabled!==fresh.disabled)live.disabled=fresh.disabled;}
  
 const samePack=(live,fresh)=>live.dataset.qh&&((fresh.textContent.match(/\d+/)||['1'])[0]===(live.textContent.match(/\d+/)||['1'])[0]);
 function morph(live,fresh){
  if(live.nodeType===3){if(live.data!==fresh.data)live.data=fresh.data;return live;}
  if(live.classList.contains('qv-pack')&&live.dataset.qh){if(samePack(live,fresh))return live;return fresh.cloneNode(true);}
  attrs(live,fresh);
   
  if(live.querySelector(':scope>.yi')){if(live.textContent!==fresh.textContent)live.replaceChildren(...[...fresh.childNodes].map(n=>n.cloneNode(true)));return live;}
  kids(live,fresh);return live;}
 function kids(lp,fp){
  const pool=new Map();for(const n of [...lp.childNodes]){if(foreign(n))continue;if(n.nodeType===8)continue;const k=key(n);if(!pool.has(k))pool.set(k,[]);pool.get(k).push(n);}
  let prev=null;
  for(const f of [...fp.childNodes]){if(f.nodeType===8)continue;
   const list=pool.get(key(f));let node=list&&list.shift();
   if(node){const m=morph(node,f);if(m!==node){node.remove();node=m;}}else node=f.cloneNode(true);
   let t=prev?prev.nextSibling:lp.firstChild;while(t&&foreign(t))t=t.nextSibling;
   if(t!==node)lp.insertBefore(node,t);
   prev=node;}
  for(const list of pool.values())for(const n of list)n.remove();}
 renderQuests=function(...a){
  const host=document.getElementById('viewRoot'),qv=host&&host.querySelector(':scope>section.qv');
  if(!qv||typeof view==='undefined'||view!=='quests')return draw.apply(this,a);
  const tmp=document.createElement('div'),own=Object.prototype.hasOwnProperty.call(document,'getElementById'),get=document.getElementById;
  document.getElementById=function(id){return id==='viewRoot'?tmp:get.call(document,id);};
  let r;try{r=draw.apply(this,a);}finally{if(own)document.getElementById=get;else delete document.getElementById;}
  const fresh=tmp.querySelector(':scope>section.qv');
  if(!fresh){if(tmp.childNodes.length)host.replaceChildren(...tmp.childNodes);return r;} 
  if(!host.isConnected||host.querySelector(':scope>section.qv')!==qv){host.replaceChildren(...tmp.childNodes);return r;}
  try{morph(qv,fresh);}catch(e){host.replaceChildren(...tmp.childNodes);}
  if(typeof updateQuestCountdown==='function')updateQuestCountdown();
  return r;};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"quests-soft.js");}
/* squad-presets.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const KEY='yuro-squad-presets',MAX=6;let editing=-1;
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 

 const local=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(p=>p&&Array.isArray(p.team)).slice(0,MAX):[];}catch(_){return [];}};
 const migrate=()=>{const st=state?.story;if(!st)return;if(!Array.isArray(st.squadPresets))st.squadPresets=[];let done=false;try{done=localStorage.getItem(KEY+'-cloud')==='1';}catch(_){}if(done)return;const old=local();if(old.length){const have=new Set(st.squadPresets.map(p=>JSON.stringify([p.team,p.assist??null])));for(const p of old){const k=JSON.stringify([p.team,p.assist??null]);if(st.squadPresets.length<MAX&&!have.has(k)){st.squadPresets.push({name:String(p.name||'Équipe').slice(0,18),team:p.team.slice(0,3),assist:Number.isInteger(p.assist)?p.assist:null});have.add(k);}}try{if(typeof save==='function')save();}catch(_){}}try{localStorage.setItem(KEY+'-cloud','1');}catch(_){}};
 const load=()=>{migrate();const a=state?.story?.squadPresets;return Array.isArray(a)?a.filter(p=>p&&Array.isArray(p.team)).slice(0,MAX):[];};
 const store=a=>{if(!state?.story)return;state.story.squadPresets=a.slice(0,MAX).map(p=>({name:String(p.name||'').slice(0,18),team:p.team.slice(0,3),assist:Number.isInteger(p.assist)?p.assist:null}));try{if(typeof save==='function')save();}catch(_){}try{if(typeof queueCloudSave==='function')queueCloudSave();}catch(_){}};
 
 const team=()=>Array.isArray(state?.story?.team)?state.story.team.slice(0,3):[];
 const owned=id=>Number(state?.qty?.[id])>0;
 const name=id=>{try{return (typeof cardById==='function'?cardById(id):cards.find(c=>c.id===id))?.name||'?';}catch(_){return '?';}};
 const art=id=>{try{const c=typeof cardById==='function'?cardById(id):cards.find(c=>c.id===id);return c?(typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image):'';}catch(_){return '';}};
 const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
  const curAssist=()=>Number.isInteger(state?.story?.assist)?state.story.assist:null;const sameP=p=>same(p.team,team())&&(p.assist??null)===curAssist();
 function html(){const list=load(),cur=team();return `<div class="sp-bar" role="group" aria-label="Équipes enregistrées"><span class="sp-label">Équipes</span>${list.map((p,i)=>editing===i?
  `<form class="sp-chip is-edit" data-sp-form="${i}"><input name="n" maxlength="18" value="${esc(p.name)}" aria-label="Nom de l’équipe" autocomplete="off"><button type="submit" title="Enregistrer le nom et l’équipe actuelle">✓</button><button type="button" data-sp-cancel title="Annuler">×</button></form>`:
  `<span class="sp-chip${sameP(p)?' is-on':''}"><button type="button" class="sp-apply" data-sp-apply="${i}" title="${esc(p.team.map(name).join(' · ')+(Number.isInteger(p.assist)?' · Assist : '+name(p.assist):''))}"><span class="sp-faces">${p.team.map(id=>`<i style="background-image:url('${esc(art(id))}')"${owned(id)?'':' class="is-miss"'}></i>`).join('')}${Number.isInteger(p.assist)?`<i class="sp-assist${owned(p.assist)?'':' is-miss'}" style="background-image:url('${esc(art(p.assist))}')" title="Assist"></i>`:''}</span><b>${esc(p.name)}</b></button><button type="button" class="sp-ic" data-sp-edit="${i}" aria-label="Modifier ${esc(p.name)}" title="Renommer / remplacer par l’équipe actuelle">✎</button><button type="button" class="sp-ic" data-sp-del="${i}" aria-label="Supprimer ${esc(p.name)}" title="Supprimer">×</button></span>`).join('')}
  ${list.length<MAX?`<button type="button" class="sp-add" data-sp-add ${cur.length?'':'disabled'} title="Enregistrer l’équipe actuelle">+ Enregistrer</button>`:''}</div>`;}
  
 function mount(){const host=document.querySelector('#viewRoot [data-sp-host]'),clear=host?null:document.querySelector('#viewRoot [data-team-clear]');if(!host&&!clear)return;const box=host||clear.parentElement.parentElement;let bar=box.querySelector(':scope>.sp-bar');
  const h=html();if(bar){if(bar.dataset.h!==h){bar.outerHTML=h;bar=box.querySelector(':scope>.sp-bar');}}else{if(host)host.insertAdjacentHTML('beforeend',h);else clear.parentElement.insertAdjacentHTML('afterend',h);bar=box.querySelector(':scope>.sp-bar');}
  if(bar){bar.dataset.h=h;}}
 function apply(i){const p=load()[i];if(!p)return;const ids=[...new Set(p.team)].filter(owned).slice(0,3);if(!ids.length){typeof notify==='function'&&notify('Tu ne possèdes plus les cartes de cette équipe.');return;}
  if(typeof teamBuilder!=='undefined')teamBuilder.undo=[...state.story.team];state.story.team=ids;state.story.assist=Number.isInteger(p.assist)&&owned(p.assist)&&!ids.includes(p.assist)?p.assist:null;if(typeof save==='function')save();if(typeof refreshTeamBuilder==='function')refreshTeamBuilder();else if(typeof renderCombat==='function')renderCombat();
  if(ids.length<p.team.length&&typeof notify==='function')notify('Certaines cartes de cette équipe ne sont plus dans ta collection.');}
 document.addEventListener('click',e=>{const t=e.target.closest('.sp-bar [data-sp-apply],.sp-bar [data-sp-edit],.sp-bar [data-sp-del],.sp-bar [data-sp-add],.sp-bar [data-sp-cancel]');if(!t)return;e.preventDefault();
  const list=load();
  if(t.dataset.spApply!==undefined)apply(+t.dataset.spApply);
  else if(t.dataset.spEdit!==undefined){editing=+t.dataset.spEdit;mount();document.querySelector('.sp-bar input')?.select();return;}
  else if(t.dataset.spDel!==undefined){list.splice(+t.dataset.spDel,1);store(list);editing=-1;}
  else if(t.hasAttribute('data-sp-add')){const cur=team();if(!cur.length)return;list.push({name:'Équipe '+(list.length+1),team:cur,assist:curAssist()});store(list);editing=list.length-1;mount();document.querySelector('.sp-bar input')?.select();return;}
  else if(t.hasAttribute('data-sp-cancel'))editing=-1;
  mount();});
 document.addEventListener('submit',e=>{const f=e.target.closest('[data-sp-form]');if(!f)return;e.preventDefault();const list=load(),i=+f.dataset.spForm;if(list[i]){list[i].name=(f.elements.n.value||'').trim().slice(0,18)||list[i].name;const cur=team();if(cur.length){list[i].team=cur;list[i].assist=curAssist();}store(list);}editing=-1;mount();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&editing>=0&&e.target.closest?.('.sp-bar')){editing=-1;mount();}});
 function boot(){const r=document.getElementById('viewRoot');if(!r)return;let q=false;new MutationObserver(m=>{if(m.every(x=>x.target.closest?.('.sp-bar')))return;if(!q){q=true;requestAnimationFrame(()=>{q=false;mount();});}}).observe(r,{childList:true,subtree:true});mount();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"squad-presets.js");}
/* card-types.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
const ok=()=>typeof CARD_TYPES!=='undefined'&&typeof cardTypes==='function';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const src=k=>'assets/types/'+k+'.webp';
const label=k=>CARD_TYPES[k]?.label||k;
const beatsOf=k=>TYPE_BEATS[k],beatenBy=k=>Object.keys(TYPE_BEATS).find(x=>TYPE_BEATS[x]===k);
function icon(k,cls='ty-ico'){return `<img class="${cls}" src="${src(k)}" alt="${esc(label(k))}" title="Type ${esc(label(k))} : fort contre ${esc(label(beatsOf(k)))}, faible contre ${esc(label(beatenBy(k)))}" draggable="false" loading="lazy">`;}
function typeHelpButton(extra=''){return `<button type="button" class="ty-help ${extra}" data-types-help aria-label="Voir le schéma des types" title="Schéma des types">!</button>`;}
 
function typeIconsHTML(card){if(!ok())return '';const t=cardTypes(card);return t.length?`<span class="ty-icons">${t.map(k=>icon(k)).join('')}</span>`:'';}
 
function typeChipsHTML(card){if(!ok())return '';const t=cardTypes(card);if(!t.length)return '';return `<span class="ty-chips">${t.map(k=>`<span class="ty-chip" style="--tc:${CARD_TYPES[k].color}">${icon(k)}<b>${esc(label(k))}</b></span>`).join('')}${typeHelpButton('is-chip')}</span>`;}
 
function typeNoteHTML(card){if(!ok())return '';const t=cardTypes(card);if(!t.length)return '';const s=t.map((k,i)=>`<b style="color:${CARD_TYPES[k].color}">${esc(label(k))}</b>${t.length>1?(i?' (secondaire, ±15&nbsp;%)':' (principal)'):''} : fort contre ${esc(label(beatsOf(k)))}, faible contre ${esc(label(beatenBy(k)))}`).join('<br>');return `<p class="ty-note">${s}</p>`;}
 
function typeBadgesHTML(unit,attacker){if(!ok())return '';const t=cardTypes(unit);if(!t.length)return '';const m=attacker&&attacker.hp>0?typeMultiplier(attacker,unit):1,p=Math.round((m-1)*100),arr=p?`<img class="ty-arr ${p>0?'up':'down'}" src="assets/types/arrow-${p>0?'up':'down'}.webp" alt="${p>0?'Avantage':'Désavantage'} de type" title="${p>0?'Avantage':'Désavantage'} de type : ${p>0?'+':'−'}${Math.abs(p)}&nbsp;% de dégâts" draggable="false">`:'';return `<span class="ty-badges${t.length>1?' is-dual':''}">${t.map(k=>icon(k,'ty-ico')).join('')}${arr}</span>`;}

function node(k,x,y){return `<div class="ty-node" style="left:${x}%;top:${y}%;--tc:${CARD_TYPES[k].color}"><img src="${src(k)}" alt="" draggable="false"><b>${esc(label(k))}</b></div>`;}
function arrow(x1,y1,x2,y2){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#tyArrow)"/>`;}
function helpHTML(){
  
 const c1=`<div class="ty-cycle is-four"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="tyArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>${arrow(62,20,80,38)}${arrow(80,62,62,80)}${arrow(38,80,20,62)}${arrow(20,38,38,20)}</svg>${node('feu',50,12)}${node('plante',88,50)}${node('eau',50,88)}${node('roche',12,50)}</div>`;
 const c2=`<div class="ty-cycle is-three"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${arrow(62,30,78,62)}${arrow(68,82,32,82)}${arrow(22,62,38,30)}</svg>${node('ombre',50,14)}${node('sang',84,80)}${node('lumiere',16,80)}</div>`;
 return `<dialog class="ty-modal" aria-labelledby="tyTitle"><div class="ty-panel"><button type="button" class="ty-close" data-types-close aria-label="Fermer">×</button><header><small>CARTES LR · EX · TRS</small><h2 id="tyTitle">Les types</h2></header><div class="ty-cycles"><section><h3>Éléments</h3>${c1}</section><div class="ty-sep" aria-hidden="true"><i></i><span>NEUTRES ENTRE EUX</span><i></i></div><section><h3>Essences</h3>${c2}</section></div><div class="ty-rules"><p class="ty-big">Un type <b class="up">fort</b> face à la cible inflige <b class="up">+30&nbsp;%</b> de dégâts. Un type <b class="down">faible</b> face à la cible inflige <b class="down">−30&nbsp;%</b>.</p><ul><li><span class="ty-arrow-demo">A → B</span> : A est fort contre B. Feu brûle Plante, Plante boit l’Eau, l’Eau use la Roche, la Roche étouffe le Feu. Ombre dévore le Sang, le Sang souille la Lumière, la Lumière chasse l’Ombre.</li><li>Les Éléments et les Essences ne se touchent pas : un Feu contre une Ombre, c’est neutre.</li><li>Seules les cartes LR, EX et TRS ont un type. Contre une carte sans type, rien ne change.</li><li>En combat, une flèche sur l’icône de type de chaque ennemi indique, face à ta carte active : <img class="ty-arr is-inline up" src="assets/types/arrow-up.webp" alt=""> avantage (+30&nbsp;%) ou <img class="ty-arr is-inline down" src="assets/types/arrow-down.webp" alt=""> désavantage (−30&nbsp;%).</li></ul></div></div></dialog>`;}
function open(){close();const w=document.createElement('div');w.innerHTML=helpHTML();const m=w.firstElementChild;document.body.appendChild(m);m.addEventListener('close',()=>m.remove()); try{m.showModal();}catch{m.setAttribute('open','');}requestAnimationFrame(()=>m.classList.add('is-open'));m.querySelector('.ty-close')?.focus();}
function close(){document.querySelectorAll('.ty-modal').forEach(m=>{try{m.open&&m.close();}catch{}m.remove();});}
document.addEventListener('click',e=>{const h=e.target.closest?.('[data-types-help]');if(h){e.preventDefault();e.stopPropagation();open();return;}if(e.target.closest?.('[data-types-close]')||e.target.classList?.contains('ty-modal')){e.preventDefault();close();}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.ty-modal')){e.preventDefault();e.stopPropagation();close();}},true);
Object.assign(globalThis,{typeIconsHTML,typeChipsHTML,typeNoteHTML,typeBadgesHTML,typeHelpButton,openTypesHelp:open});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"card-types.js");}
/* assist.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
const ICON={tank:'assets/assist/tank.webp',stunner:'assets/assist/stunner.webp',healer:'assets/assist/healer.webp',degats:'assets/assist/degats.webp',polyvalence:'assets/assist/polyvalence.webp'};
const LONG={tank:'La carte ciblée prend 20 % de dégâts en moins sur la prochaine attaque reçue. Jusqu’à 2 boucliers cumulés (losanges bleus sur la carte).',stunner:'Vise un adversaire : 30 % de chances de l’étourdir pendant 1 tour complet. Une roue de suspense montre si ça passe.',healer:'Rend tout de suite 20 % des PV max à la carte ciblée.',degats:'+20 % de l’attaque de base de la carte ciblée pour sa prochaine action.',polyvalence:'Choisis une de tes cartes : 30 % de chances d’esquiver la prochaine attaque qu’elle reçoit, quel que soit l’ennemi qui attaque.'};
globalThis.YURO_ASSIST_LONG=LONG;
const SHORT={tank:'Bouclier',stunner:'Étourdir',healer:'Soin',degats:'Attaque +20 %',polyvalence:'Esquive'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduced=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.dataset.motion==='off';}catch{return false;}};
const wait=ms=>new Promise(ok=>setTimeout(ok,ms));
const ui={info:false,aim:false,target:null,busy:false,bypass:false,battle:null,hover:null};
 
let rk=null;
function rankedB(){if(typeof rankedCurrent!=='function'||typeof rankedUI==='undefined')return null;const d=rankedCurrent();if(!d||d.status!=='active'||rankedUI.showLobby||rankedUI.animating||!d.battle?.teams)return null;const raw=d.battle,a=raw.assists?.[d.side]||null;
 if(!rk||rk.id!==d.id)rk={ranked:true,id:d.id};const card=a?((typeof cards!=='undefined'&&cards.find(c=>c.name===a.name&&c.image===a.image))||{name:a.name,image:a.image}):null;
 return Object.assign(rk,{assist:a?{...a,card}:null,assistArmed:false,players:raw.teams[d.side],enemies:raw.teams[1-d.side],active:rankedUI.active,target:rankedUI.target,myTurn:raw.sim?(typeof duelSimCanPick==='function'&&duelSimCanPick(d)):raw.turn===d.side});}


let du=null;
function duelB(){if(typeof duelUI==='undefined'||typeof duelSelected!=='function')return null;const d=duelSelected();if(!d||d.status!=='active'||duelUI.animating||!d.battle?.teams)return null;const raw=d.battle,a=raw.assists?.[d.side]||null;
 if(!du||du.id!==d.id)du={ranked:true,duel:true,id:d.id};const card=a?((typeof cards!=='undefined'&&cards.find(c=>c.name===a.name&&c.image===a.image))||{name:a.name,image:a.image}):null;
 return Object.assign(du,{assist:a?{...a,card}:null,assistArmed:false,players:raw.teams[d.side],enemies:raw.teams[1-d.side],active:duelUI.active,target:duelUI.target,myTurn:typeof duelMyTurn==='function'?duelMyTurn(d):raw.turn===d.side});}
 
let tw=null;
function towerB(){if(typeof infinityUI==='undefined'||typeof infinityPlayback==='undefined')return null;const d=infinityUI.data,raw=d?.me?.battle;if(!raw||raw.result||infinityUI.showLobby||!Array.isArray(raw.players))return null;
 const id=(d.season?.id||0)+':'+raw.room+':'+raw.enemies.map(u=>u.name).join('|');if(!tw||tw.id!==id)tw={tower:true,id};const a=raw.assist||null;
 const card=a?((typeof cardById==='function'&&cardById(a.cardId))||(typeof cards!=='undefined'&&cards.find(c=>c.name===a.name&&c.image===a.image))||{name:a.name,image:a.image}):null;
 return Object.assign(tw,{assist:a?{...a,card}:null,assistArmed:!!raw.assistArmed,players:raw.players,enemies:raw.enemies,active:infinityPlayback.active,target:infinityPlayback.target});}
const B=()=>{try{if(view==='combat'&&storyMode==='infinity')return towerB();if(view==='combat'&&storyMode==='ranked')return rankedB();if(view==='combat'&&(storyMode==='unranked'||storyMode==='friendduel'))return duelB();const b=state.story.battle;return b&&!b.result&&view==='combat'&&storyMode!=='squad'?b:null;}catch{return null;}};
const cardOf=a=>a?.card||(typeof cardById==='function'?cardById(a?.cardId):null);
const meta=k=>(typeof TECH_CATEGORIES!=='undefined'&&TECH_CATEGORIES[k])||{label:k,color:'#ffd36a'};
const art=c=>{try{return typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image;}catch{return c?.image||'';}};
const foeSide=b=>typeof assistTargetsFoes==='function'&&assistTargetsFoes(b.assist?.role);
const rowOf=(root,foe)=>root.querySelector(foe?'.story-team-row.enemies':'.story-team-row.players')||root.querySelectorAll('.story-team-row')[foe?0:1];
const fighters=(root,foe)=>{const r=rowOf(root,foe);return r?[...r.querySelectorAll(':scope>.story-fighter')]:[];};
const pickable=(b,u,foe)=>!!u&&u.hp>0&&!(foe&&u.banished);
function busyNow(){try{if(view==='combat'&&storyMode==='infinity')return ui.busy||!!infinityUI.busy||!!infinityUI.loading||!!infinityPlayback.animating||!!infinityPlayback.auto;if(view==='combat'&&storyMode==='ranked')return ui.busy||!!rankedUI.busy||!!rankedUI.animating;if(view==='combat'&&(storyMode==='unranked'||storyMode==='friendduel'))return ui.busy||!!duelUI.busy||!!duelUI.animating;return storyAnimating||storyAuto||ui.busy;}catch{return ui.busy;}}
function reset(){ui.aim=false;ui.target=null;ui.hover=null;}
function canUse(b){return !!b?.assist&&b.assist.left>0&&!b.assistArmed&&(!b.ranked||b.myTurn)&&b.players.some(u=>u.hp>0&&!u.acted)&&!busyNow();}


function buttonHTML(b){const a=b.assist,c=cardOf(a),m=meta(a.role),dis=!canUse(b)&&!ui.busy,tgtU=ui.target!=null?(foeSide(b)?b.enemies:b.players)[ui.target]:null;
 const tName=tgtU?(b.ranked||b.tower?(tgtU.shadowName||tgtU.name||''):foeSide(b)?(tgtU.name||combatEnemyById(tgtU.cardId)?.name):(typeof ariseShadowCard==='function'?ariseShadowCard(tgtU,cardById(tgtU.cardId),cards)?.name:cardById(tgtU.cardId)?.name)):'';
 const sub=ui.aim?(foeSide(b)?'Vise un adversaire':'Vise une de tes cartes'):tgtU?'→ '+tName+' · choisis ton action':a.left>0?(b.assistArmed?'Déjà joué avant cette action':SHORT[a.role]+' · '+m.label):'Épuisé pour ce combat';
 return `<button type="button" class="cb-assist-btn ${ui.aim?'is-aiming':''} ${tgtU?'is-set':''} ${a.left>0?'':'is-empty'}" data-assist-btn style="--ac:${m.color}" ${dis?'disabled':''} aria-pressed="${ui.aim||!!tgtU}" aria-label="Assist ${esc(c?.name||'')}, ${esc(m.label)}. ${a.left} utilisation${a.left>1?'s':''} restante${a.left>1?'s':''}. ${esc(sub)}"><i class="cb-band l" aria-hidden="true"></i><span class="cb-art" aria-hidden="true">${c?`<img src="${esc(art(c))}" alt="" draggable="false">`:''}</span><span class="cb-txt"><b>ASSIST</b><small>${esc(sub)}</small></span><img class="cb-ico" src="${ICON[a.role]}" alt="" aria-hidden="true" draggable="false"><span class="cb-uses" aria-hidden="true">${[0,1].map(i=>`<i class="${i<a.left?'on':''}"></i>`).join('')}</span><i class="cb-band r" aria-hidden="true"></i></button>`;}


function marksHTML(u){if(!u||!(u.hp>0))return '';const s=Math.max(0,Number(u.assistShield)||0),d=Math.max(0,Number(u.assistDodge)||0),k=Number(u.assistAtk)>0;if(!s&&!d&&!k)return '';
 return `${Array.from({length:s},(_,i)=>`<i class="cb-dia" style="--i:${i}" title="Bouclier d’assist : −20 % sur la prochaine attaque"></i>`).join('')}${d?`<span class="cb-dodge-up" title="Assist Polyvalence : 30 % d’esquiver la prochaine attaque"><img src="${ICON.polyvalence}" alt=""><b>30 %</b>${d>1?'<em>×'+d+'</em>':''}</span>`:''}${k?`<img class="cb-mk" src="${ICON.degats}" alt="" title="Assist Dégâts : +20 % d’attaque pour la prochaine action">`:''}`;}

const dodgeSeen=new Map();let dodgeBattle=null;
function dodgeWatch(root,b){if(dodgeBattle!==b){dodgeBattle=b;dodgeSeen.clear();}
 for(const [foe,list] of [[false,b.players],[true,b.enemies]])list.forEach((u,i)=>{const key=(foe?'e':'p')+i,n=Math.max(0,Number(u?.assistDodge)||0),was=dodgeSeen.get(key);dodgeSeen.set(key,n);
  if(was==null||n>=was)return;const ok=!!u?.assistDodged,sp=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
  setTimeout(()=>{const r2=document.querySelector('#viewRoot .story-battle');const f=r2?fighters(r2,foe)[i]:null;if(!f)return;
   if(ok){f.classList.add('cb-dodged');fx.play('3000280_normal_fatal_wind',f,{k:1.9,dy:.5,speed:2});fx.play('rossweisse_30134_attack_play2_target_wind',f,{k:1.8,dy:.45,loops:2,speed:.8});pop(f,{role:'polyvalence'},'ESQUIVÉ !','is-good');setTimeout(()=>f.classList.remove('cb-dodged'),1300);}
   else{const e=document.createElement('span');e.className='cb-dodge-miss';e.setAttribute('aria-hidden','true');e.innerHTML=`<img src="${ICON.polyvalence}" alt=""><b>ESQUIVE RATÉE</b>`;f.appendChild(e);setTimeout(()=>e.remove(),1500);}
  },reduced()?0:Math.round(420/sp));});}
function marks(root,b){try{dodgeWatch(root,b);}catch{}for(const [foe,list] of [[false,b.players],[true,b.enemies]])fighters(root,foe).forEach((f,i)=>{const h=marksHTML(list[i]);let m=f.querySelector(':scope>.cb-marks');
 if(!h){m?.remove();return;}if(!m){m=document.createElement('span');m.className='cb-marks';m.setAttribute('aria-hidden','true');f.appendChild(m);}if(m.dataset.h!==h){m.dataset.h=h;m.innerHTML=h;}});}




function layTop(el){let y=0;for(let e=el;e;e=e.offsetParent)y+=e.offsetTop;return y;}
function centerVersus(root){const v=root?.querySelector('.story-arena .story-versus');if(!v)return;const en=fighters(root,true),pl=fighters(root,false);if(!en.length||!pl.length)return;
 const bot=Math.max(...en.map(f=>layTop(f)+f.offsetHeight)),top=Math.min(...pl.map(f=>{const b=f.querySelector(':scope>button')||f;return layTop(b);}));if(!(top>bot))return;
 const cur=parseFloat(v.style.getPropertyValue('--vs-y'))||0,dy=Math.round((bot+top)/2-(layTop(v)+v.offsetHeight/2));if(Math.abs(dy-cur)>1||!v.style.getPropertyValue('--vs-y'))v.style.setProperty('--vs-y',dy+'px');}
function mount(){const root=document.querySelector('#viewRoot .story-battle'),b=B();try{centerVersus(root);}catch{}
 if(!root||!b){document.querySelectorAll('#viewRoot .cb-assist-wrap').forEach(e=>e.remove());if(!b)reset();return;}
 if(ui.battle!==b){ui.battle=b;reset();}
 marks(root,b);
 const acts=root.querySelector(':scope>.story-actions');let wrap=acts?.querySelector(':scope>.cb-assist-wrap');
 if(!b.assist||!acts){wrap?.remove();return;}
 const foe=foeSide(b),list=foe?b.enemies:b.players;
 if(ui.target!=null&&!pickable(b,list[ui.target],foe))ui.target=null;
 if((ui.aim||ui.target!=null)&&!canUse(b)&&!ui.busy)reset();
 const m0=meta(b.assist.role),h=buttonHTML(b)+`<span class="cb-info" role="button" tabindex="0" data-assist-info aria-expanded="${ui.info}" aria-label="Voir l’effet de l’assist"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`+(ui.info?`<div class="cb-desc" role="tooltip" style="--ac:${m0.color}"><b><img src="${ICON[b.assist.role]}" alt="">ASSIST · ${esc(m0.label)}</b><p>${esc(LONG[b.assist.role]||'')}</p><small>${b.assist.left}/2 utilisations restantes · ne compte pas comme une action</small></div>`:'');if(!wrap){wrap=document.createElement('div');wrap.className='cb-assist-wrap';acts.appendChild(wrap);}
 if(wrap.dataset.h!==h){wrap.dataset.h=h;wrap.innerHTML=h;}
 fitWrap(acts,wrap);
 root.classList.toggle('assist-aiming',ui.aim);root.dataset.assistSide=foe?'foe':'ally';
 for(const [side,units] of [[false,b.players],[true,b.enemies]])fighters(root,side).forEach((f,i)=>{const mine=side===foe;f.classList.toggle('assist-pick',ui.aim&&mine&&pickable(b,units[i],side));f.classList.toggle('assist-target',!ui.aim&&mine&&ui.target===i);f.classList.toggle('assist-hover',ui.aim&&mine&&ui.hover===i&&pickable(b,units[i],side));});}


function fitWrap(acts,wrap){const btn=wrap.querySelector('.cb-assist-btn');if(!btn)return;const list=[...acts.children].filter(e=>e.matches('button.btn')&&e.offsetParent&&e.offsetWidth>0);const lb=list[list.length-1];
 let pr='',w='';if(lb&&lb.offsetParent===wrap.offsetParent&&lb.offsetWidth>=200&&list.every(e=>Math.abs(e.offsetLeft-lb.offsetLeft)<80)){ 
  const gap=Math.round(wrap.offsetLeft+wrap.offsetWidth-(lb.offsetLeft+lb.offsetWidth));if(gap>=0&&gap<wrap.offsetWidth/2){pr=gap+'px';}}
 if(wrap.style.paddingRight!==pr){wrap.style.boxSizing='border-box';wrap.style.paddingRight=pr;}if(btn.style.width!==w){btn.style.width=w;btn.style.maxWidth=w?'none':'';}}
let queued=false;const later=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;try{mount();}catch(e){console.error(e);}});};


const ACT='[data-story-action],.story-actions [data-ranked-action],.story-actions [data-infinity-action],.story-actions [data-duel-action]';
function fighterIndex(el,foe){const f=el.closest('.story-fighter');if(!f)return -1;const root=f.closest('.story-battle');return root?fighters(root,foe).indexOf(f):-1;}
document.addEventListener('click',e=>{const b=B();if(!b?.assist)return;const root=e.target.closest?.('#viewRoot .story-battle');if(!root)return;
 const inf=e.target.closest('[data-assist-info]');if(inf){e.preventDefault();e.stopImmediatePropagation();ui.info=!ui.info;mount();return;}
 if(ui.info&&!e.target.closest('.cb-desc')){ui.info=false;later();}
 const btn=e.target.closest('[data-assist-btn]');
 if(btn){e.preventDefault();e.stopImmediatePropagation();if(btn.disabled||ui.busy)return;if(ui.aim||ui.target!=null)reset();else if(canUse(b)){ui.aim=true; const foe=foeSide(b),list=foe?b.enemies:b.players,pref=foe?b.target:b.active;ui.hover=Number.isInteger(pref)&&pickable(b,list[pref],foe)?pref:list.findIndex(u=>pickable(b,u,foe));if(ui.hover<0)ui.hover=null;}mount();return;}
 if(ui.aim){const foe=foeSide(b),f=e.target.closest('.story-fighter');
  if(f){e.preventDefault();e.stopImmediatePropagation();const i=fighterIndex(f,foe),list=foe?b.enemies:b.players;if(i>=0&&pickable(b,list[i],foe)){ui.target=i;ui.aim=false;ui.hover=null;mount();}return;}
  if(e.target.closest(ACT)){reset();mount();return;}
  return;}
 if(ui.target!=null&&!ui.bypass){const act=e.target.closest(ACT);if(act&&!act.disabled&&!busyNow()){e.preventDefault();e.stopImmediatePropagation();run(act);}}
},true);
document.addEventListener('pointerover',e=>{if(!ui.aim)return;const b=B();if(!b)return;const f=e.target.closest?.('#viewRoot .story-battle .story-fighter');const foe=foeSide(b),i=f?fighterIndex(f,foe):-1,list=foe?b.enemies:b.players; if(i>=0&&i!==ui.hover&&pickable(b,list[i],foe)){ui.hover=i;later();}},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(ui.aim||ui.target!=null)&&!ui.busy){reset();later();}});

async function run(actBtn){const b=B();if(!b)return;
 if(b.tower){const action=actBtn.dataset.infinityAction,target=ui.target;if(!action||typeof performInfinityAssist!=='function')return;ui.busy=true;reset();mount();let r=null;
  try{r=await performInfinityAssist(target);}catch(e){console.error(e);}const nb=B();if(r&&nb){try{await play(nb,r);}catch(e){console.error(e);}}
  ui.busy=false;try{renderInfinity();}catch{}await wait(30);const again=document.querySelector(`#viewRoot .story-battle [data-infinity-action="${action}"]`);
  if(r&&again&&!again.disabled){ui.bypass=true;try{again.click();}finally{ui.bypass=false;}}else later();return;}
 if(b.duel){const action=actBtn.dataset.duelAction,target=ui.target;if(!action||typeof duelSend!=='function')return;ui.busy=true;reset();mount(); try{if(b.assist&&!reduced())await banner(b);}catch{}try{await duelSend(action,{active:duelUI.active,target:duelUI.target,assist:target});}catch(e){console.error(e);}finally{ui.busy=false;later();}return;}
 if(b.ranked){const action=actBtn.dataset.rankedAction,target=ui.target;if(!action||typeof rankedSend!=='function')return;ui.busy=true;reset();mount();rankedUI.assistTarget=target;try{await rankedSend(action);}catch(e){console.error(e);}finally{rankedUI.assistTarget=null;ui.busy=false;later();}return;}const action=actBtn.dataset.storyAction,skillOf=actBtn.dataset.skillOf,target=ui.target;
 ui.busy=true;reset();mount();let r=null;
 try{r=performStoryAssist(target);}catch(e){console.error(e);}
 if(r){try{await play(b,r);}catch(e){console.error(e);}}
 ui.busy=false;try{renderCombat();}catch{}
 await wait(30);
 const root=document.querySelector('#viewRoot .story-battle');const again=root&&[...root.querySelectorAll('[data-story-action]')].find(x=>x.dataset.storyAction===action&&(skillOf===undefined||x.dataset.skillOf===skillOf))||root?.querySelector(`[data-story-action="${action}"]`);
 if(again&&!again.disabled){ui.bypass=true;try{again.click();}finally{ui.bypass=false;}}else later();}


const fx=(()=>{const RUNTIME='assets/vfx/spine-webgl-3.8.js',BASE='assets/ui-fx/';const raw={},loading={};let rt=null,r=null,events=[],running=false;
 const runtime=()=>rt||(rt=window.spine?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src=RUNTIME;s.async=true;s.onload=ok;s.onerror=ko;document.head.appendChild(s);}));
 
 const HUE={warm:1,dark:1,wind:1};
 
 function recolor(img,vr){try{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const g=c.getContext('2d');g.drawImage(img,0,0);const d=g.getImageData(0,0,c.width,c.height),p=d.data;if(vr==='wind'){for(let i=0;i<p.length;i+=4){const m=Math.max(p[i],p[i+1],p[i+2]);p[i]=Math.min(255,Math.round(m*.8+50));p[i+1]=Math.min(255,Math.round(m*.9+50));p[i+2]=255;p[i+3]=Math.round(p[i+3]*.42);}}else if(vr==='dark'){for(let i=0;i<p.length;i+=4){const m=Math.max(p[i],p[i+1],p[i+2]);p[i]=Math.round(m*.9);p[i+1]=Math.round(m*m/255*.35);p[i+2]=Math.min(255,Math.round(m*1.05));}}else for(let i=0;i<p.length;i+=4){const r=p[i],gr=p[i+1],b=p[i+2];p[i]=Math.max(b,gr);p[i+1]=Math.round(gr*.5+r*.2);p[i+2]=Math.round(r*.35);}g.putImageData(d,0,0);return c;}catch{return img;}}
 function load(n){const [bn,vr]=n.split('@');return loading[n]||(loading[n]=runtime().then(()=>Promise.all([fetch(BASE+bn+'/'+bn+'.atlas').then(x=>{if(!x.ok)throw 0;return x.text();}),fetch(BASE+bn+'/'+bn+'.json').then(x=>{if(!x.ok)throw 0;return x.json();})])).then(async([at,js])=>{const pages=at.split(/\r?\n/).map(s=>s.trim()).filter(s=>/\.(png|webp)$/i.test(s)),imgs={};
  await Promise.all(pages.map(p=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>{imgs[p]=vr&&HUE[vr]?recolor(i,vr):i;ok();};i.onerror=ko;i.src=BASE+bn+'/'+p;})));raw[n]={at,js,imgs};}).catch(()=>{delete loading[n];}));}
 function ensure(){if(r)return r;const cv=document.createElement('canvas');cv.className='cb-fx';const sp=window.spine,ctx=new sp.webgl.ManagedWebGLRenderingContext(cv,{alpha:true,premultipliedAlpha:true,antialias:false}),gl=ctx.gl,R=new sp.webgl.SceneRenderer(cv,ctx);
  const blend=b=>{if(b.dstBlend===gl.ONE)gl.blendFuncSeparate(b.srcBlend,gl.ONE,gl.ZERO,gl.ONE);else gl.blendFuncSeparate(b.srcBlend,b.dstBlend,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);};
  const BB=R.batcher,ob=BB.begin.bind(BB);BB.begin=function(s){ob(s);blend(this);};BB.setBlendMode=function(s,d){this.srcBlend=s;this.dstBlend=d;if(this.isDrawing){this.flush();blend(this);}};
  document.body.appendChild(cv);return r={cv,sp,gl,R,ctx,data:{},W:0,H:0};}
 function data(n){if(r.data[n])return r.data[n];const q=raw[n];if(!q)return null;const sp=r.sp,atlas=new sp.TextureAtlas(q.at,p=>new sp.webgl.GLTexture(r.ctx,q.imgs[p])),sd=new sp.SkeletonJson(new sp.AtlasAttachmentLoader(atlas)).readSkeletonData(q.js);return r.data[n]={sd,sk:new sp.Skeleton(sd),st:new sp.AnimationState(new sp.AnimationStateData(sd)),m:{}};}
 function box(d,anim){if(d.m[anim])return d.m[anim];const a=d.sd.findAnimation(anim),sk=d.sk,st=d.st;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const f of [.25,.45,.65]){sk.setToSetupPose();st.clearTracks();st.setAnimation(0,anim,false);st.update(a.duration*f);st.apply(sk);sk.x=sk.y=0;sk.scaleX=sk.scaleY=1;sk.updateWorldTransform();const o=new r.sp.Vector2(),z=new r.sp.Vector2();sk.getBounds(o,z,[]);if(z.x>0&&isFinite(o.x)&&z.x<1e5){x0=Math.min(x0,o.x);y0=Math.min(y0,o.y);x1=Math.max(x1,o.x+z.x);y1=Math.max(y1,o.y+z.y);}}
  return d.m[anim]=x0<x1?{cx:(x0+x1)/2,cy:(y0+y1)/2,w:x1-x0}:{cx:0,cy:0,w:200};}
 function frame(){if(!events.length){running=false;if(r){r.gl.clearColor(0,0,0,0);r.gl.clear(r.gl.COLOR_BUFFER_BIT);r.cv.style.display='none';}return;}requestAnimationFrame(frame);
  const W=innerWidth,H=innerHeight;if(r.W!==W||r.H!==H){r.W=W;r.H=H;r.cv.width=W;r.cv.height=H;}r.cv.style.display='';const {gl,R}=r;gl.viewport(0,0,W,H);const c=R.camera;c.position.x=W/2;c.position.y=H/2;c.viewportWidth=W;c.viewportHeight=H;c.update();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);R.begin();
  const t=performance.now()/1000;for(let i=events.length-1;i>=0;i--){const e=events[i],d=data(e.n);const a=d?(e.a&&d.sd.findAnimation(e.a))||d.sd.animations[0]:null;const lt=(t-e.t0)*(e.speed||1);if(!a||lt>a.duration*(e.loops||1)){events.splice(i,1);continue;}if(lt<0)continue;
   if(e.el?.isConnected){const b=e.el.getBoundingClientRect();e.box={x:b.left+b.width/2,y:b.top+b.height*(e.dy??.5),w:b.width*(e.k||1)};}if(!e.box)continue;
   const sk=d.sk,st=d.st,m=box(d,a.name),k=e.box.w/m.w;sk.setToSetupPose();st.clearTracks();st.setAnimation(0,a.name,false);st.update(lt%a.duration);st.apply(sk);sk.scaleX=sk.scaleY=k;sk.x=e.box.x-m.cx*k;sk.y=(H-e.box.y)-m.cy*k;const tn=e.tint||[1,1,1];sk.color.set(tn[0],tn[1],tn[2],e.alpha??1);sk.updateWorldTransform();R.drawSkeleton(sk,false);}
  R.end();}
 async function play(n,el,o={}){if(reduced())return;try{await load(n);if(!raw[n]||!window.spine)return;ensure(); const fs=document.fullscreenElement||document.webkitFullscreenElement,h=fs||document.body;if(r?.cv&&r.cv.parentNode!==h)h.appendChild(r.cv);}catch{return;}events.push({n,el,a:o.anim,k:o.k,dy:o.dy,tint:o.tint,alpha:o.alpha,loops:o.loops,speed:o.speed,t0:performance.now()/1000+(o.delay||0)});if(!running){running=true;requestAnimationFrame(frame);}}
 return {play,load};})();
const FX={tank:['ischulen_unique_defense_play_target','20025_unique_buff_play_target_blue'],healer:['system_eff_buff_in','30136_u3_cure_play_self'],degats:['corps_coorte_aura_f_target','haru_1062_unique_strong_defense_target_elec_f@dark','screen_fx_electricity_target_02_f@dark','system_eff_buff_in'],polyvalence:['20025_unique_buff_play_target_blue@dark','system_eff_buff_in','30136_u3_cure_play_self','heidemarie_30093_eff_u3_attack_target_wind_b','rossweisse_30134_attack_play2_target_wind','3000280_normal_fatal_wind'],stunner:['system_stun_top_f','20025_unique_buff_play_target_yellow']};
function preload(b){if(!b?.assist||reduced())return;for(const n of FX[b.assist.role]||[])fx.load(n);}


function fighterEl(r){const root=document.querySelector('#viewRoot .story-battle');return root?fighters(root,r.side==='foe')[r.index]||null:null;}
async function banner(b){const a=b.assist,c=cardOf(a),m=meta(a.role);const el=document.createElement('div');el.className='cb-banner is-blade';el.style.setProperty('--ac',m.color);el.setAttribute('aria-hidden','true');
 el.innerHTML=`<div class="cb-banner-band"><i class="cb-banner-line t"></i><i class="cb-banner-line b"></i><span class="cb-banner-art">${c?`<img src="${esc(art(c))}" alt="">`:''}</span><span class="cb-banner-txt"><b>ASSIST</b><small><img src="${ICON[a.role]}" alt="">${esc(c?.name||'')} · ${esc(m.label)}</small></span></div>`;
  
 {const bt=document.querySelector('#viewRoot .story-battle')||document.querySelector('.story-battle'),fs=document.fullscreenElement||document.webkitFullscreenElement;(bt?.closest('dialog[open]')||(fs&&(!bt||fs.contains(bt))?fs:null)||document.body).appendChild(el);}await wait(reduced()?500:1600);el.remove();}
function pop(f,r,text,cls=''){if(!f)return null;const el=document.createElement('span');el.className='cb-pop '+cls;el.style.setProperty('--ac',meta(r.role).color);el.innerHTML=`<img src="${ICON[r.role]}" alt=""><b>${esc(text)}</b>`;el.setAttribute('aria-hidden','true');f.appendChild(el);setTimeout(()=>el.remove(),1700);return el;}
async function suspense(f,r){if(!f)return;const el=document.createElement('span');el.className='cb-roll';el.setAttribute('aria-hidden','true');
 
 const zone=108,land=r.stunned||r.resisted?(Math.random()*2-1)*(zone/2-12):(zone/2+14)+Math.random()*(360-zone-28),turns=3*360,final=turns+land;
 el.innerHTML=`<svg viewBox="-60 -60 120 120"><circle class="bg" r="46"/><path class="zone" d="${(()=>{const a0=(-90-zone/2)*Math.PI/180,a1=(-90+zone/2)*Math.PI/180;return `M${46*Math.cos(a0)} ${46*Math.sin(a0)}A46 46 0 0 1 ${46*Math.cos(a1)} ${46*Math.sin(a1)}`;})()}"/><g class="needle" style="--end:${final}deg"><path d="M0 6L-4 0L0-40L4 0Z"/></g><circle class="hub" r="7"/></svg><img src="${ICON.stunner}" alt=""><b>30 %</b>`;
 f.appendChild(el);await wait(reduced()?300:2050);el.classList.add(r.stunned?'is-hit':'is-miss');await wait(reduced()?200:520);setTimeout(()=>el.remove(),500);}

function sparks(f,kind,n,src){if(!f||reduced())return;const box=document.createElement('span');box.className='cb-sparks';box.setAttribute('aria-hidden','true');
 for(let i=0;i<n;i++){const e=document.createElement(kind==='icon'?'img':'i');if(kind==='icon'){e.src=src;e.alt='';}e.className='cb-spark '+kind;e.style.cssText=`--x:${(8+Math.random()*84).toFixed(1)}%;--d:${(Math.random()*.7).toFixed(2)}s;--s:${(.7+Math.random()*.7).toFixed(2)};--y:${(25+Math.random()*60).toFixed(0)}%`;box.appendChild(e);}
 f.appendChild(box);setTimeout(()=>box.remove(),2300);}
async function play(b,r){preload(b);const m=meta(r.role);
 await banner(b);
 let f=fighterEl(r);f?.classList.add('cb-buffed');f?.style.setProperty('--ac',m.color);
 if(r.role==='stunner'){await suspense(f,r);f=fighterEl(r)||f;
  if(r.stunned){fx.play('system_stun_top_f',f,{k:1.6,dy:.12,loops:1,speed:1.4});fx.play('20025_unique_buff_play_target_yellow',f,{k:1.3,dy:.45});pop(f,r,'ÉTOURDI !','is-good');f?.classList.add('cb-stun-hit');}
  else{pop(f,r,r.resisted?'RÉSISTE':'RATÉ','is-miss');f?.classList.add('cb-stun-miss');}
  await wait(reduced()?400:1150);}
 else{f?.classList.add('cb-glow');
  if(r.role==='tank'){fx.play('ischulen_unique_defense_play_target',f,{anim:'f',k:2.1,dy:.7});fx.play('20025_unique_buff_play_target_blue',f,{k:1.5,dy:.45,delay:.18});}
  else if(r.role==='healer'){fx.play('system_eff_buff_in',f,{k:1.9,dy:.5,tint:[.35,1,.45]});fx.play('30136_u3_cure_play_self',f,{k:1.6,dy:.62,delay:.1,tint:[.45,1,.55]});sparks(f,'cross',16);}
  else if(r.role==='degats'){f?.classList.add('cb-dark');fx.play('corps_coorte_aura_f_target',f,{anim:'animation',k:1.7,dy:.55,speed:2});fx.play('haru_1062_unique_strong_defense_target_elec_f@dark',f,{k:2.1,dy:.5,delay:.1,loops:2});fx.play('haru_1062_unique_strong_defense_target_elec_f@dark',f,{k:1.7,dy:.35,delay:.5,loops:1,speed:1.2});fx.play('screen_fx_electricity_target_02_f@dark',f,{k:1.9,dy:.5,delay:.3});fx.play('screen_fx_electricity_target_02_f@dark',f,{k:1.6,dy:.3,delay:.75});fx.play('system_eff_buff_in',f,{k:1.8,dy:.5,delay:.05,tint:[.8,.2,.9]});}
  else{fx.play('20025_unique_buff_play_target_blue@dark',f,{k:2.1,dy:.45});fx.play('system_eff_buff_in',f,{k:2.3,dy:.5,tint:[.8,.55,1]});fx.play('30136_u3_cure_play_self',f,{k:1.7,dy:.6,delay:.08,tint:[.85,.6,1]});fx.play('3000280_normal_fatal_wind',f,{k:2.8,dy:.5,delay:.2,speed:1.5});fx.play('heidemarie_30093_eff_u3_attack_target_wind_b',f,{anim:'u5_attack_play2',k:2,dy:.92,delay:.1});}
  pop(f,r,r.role==='tank'?'BOUCLIER −20 %':r.role==='healer'?(r.heal>0?'+'+r.heal+' PV':'PV AU MAX'):r.role==='degats'?'+'+r.bonus+' ATQ':'ESQUIVE 30 %','is-good');
  if(r.role==='tank'||r.role==='polyvalence'||r.role==='degats'){const root=document.querySelector('#viewRoot .story-battle');if(root)marks(root,b);}
  await wait(reduced()?400:1600);}
 f?.classList.remove('cb-buffed','cb-glow','cb-dark','cb-stun-hit','cb-stun-miss');}

 
globalThis.yuroAssistAutoPlay=async r=>{const b=B();if(!b||!r||reduced())return;try{await play(b,r);}catch(e){console.error(e);}try{const root=document.querySelector('#viewRoot .story-battle');if(root)marks(root,b);}catch{}};




const rkSeen=new Set();
globalThis.yuroRankedAssistHold=data=>{try{const d=data?.match,bt=d?.battle;if(!bt?.teams||view!=='combat'||storyMode!=='ranked')return false;
 const prev=rankedUI.data?.match,fresh=prev&&prev.id===d.id&&Number(prev.revision)<Number(d.revision);
  
 const list=[];const l=bt.last;if(l?.assist){const key=d.id+':'+(l.at||'r'+d.revision);if(!rkSeen.has(key)){rkSeen.add(key);if(fresh&&!(l.at&&prev.battle?.last?.at===l.at))list.push({...l.assist,side:l.side});}}
 const so=bt.soloAssist;if(so){const key=d.id+':s'+so.at;if(!rkSeen.has(key)){rkSeen.add(key);if(fresh&&prev.battle?.soloAssist?.at!==so.at)list.push(so);}}
 const cur=list.length?rankedB():null;if(!cur)return false;
 const steps=list.map(a=>{const mine=a.side===d.side;
   
  return {b:mine?cur:{assist:{...a,card:{name:a.name,image:a.image}},players:cur.players,enemies:cur.enemies},r:{...a,side:assistTargetsFoes(a.role)===mine?'foe':'ally'}};});
 rankedUI.assistHold=data;
 (async()=>{try{for(const x of steps)await play(x.b,x.r);}catch(e){console.error(e);}finally{const held=rankedUI.assistHold;rankedUI.assistHold=null;if(held){applyRankedSnapshot(held);rankedUI.signature='';rankedUI.nextPollAt=0;renderRanked(); if(!rankedUI.animating&&!rankedUI.assistHold&&rankedUI.pendingSnapshot){const p=rankedUI.pendingSnapshot;rankedUI.pendingSnapshot=null;applyRankedSnapshot(p);renderRanked();}}}})();
 return true;}catch(e){console.error(e);return false;}};
function boot(){const v=document.getElementById('viewRoot');if(!v)return;new MutationObserver(m=>{if(m.every(x=>x.target.closest?.('.cb-assist-wrap,.cb-marks,.cb-pop,.cb-roll')))return;later();const b=B();if(b?.assist&&!preload.done){preload.done=b;preload(b);}if(preload.done&&preload.done!==b)preload.done=null;}).observe(v,{childList:true,subtree:true});later();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
addEventListener('keydown',e=>{if(e.target?.matches?.('[data-assist-info]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.click();}else if(e.key==='Escape'&&ui.info){ui.info=false;later();}});

document.addEventListener('click',e=>{const t=e.target.closest?.('[data-sq-assist-info]');document.querySelectorAll('.sq-assist.info-open').forEach(x=>{if(!t||x!==t.closest('.sq-assist'))x.classList.remove('info-open');});if(!t)return;e.preventDefault();e.stopPropagation();const s=t.closest('.sq-assist');const o=s.classList.toggle('info-open');t.setAttribute('aria-expanded',String(o));},true);
addEventListener('resize',()=>later());
globalThis.yuroAssistUI=ui;
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"assist.js");}
/* combat-ai.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
const num=v=>Number(v)||0;
const alive=u=>!!u&&num(u.hp)>0;
const ratio=u=>num(u.hp)/Math.max(1,num(u.maxHp)||num(u.hp));
const safe=(f,d)=>{try{const r=f();return r===undefined||r===null||Number.isNaN(r)?d:r;}catch{return d;}};
const has=n=>typeof globalThis[n]==='function'||(typeof window!=='undefined'&&typeof window[n]==='function');
const call=(n,...a)=>{try{const f=globalThis[n]||(typeof window!=='undefined'?window[n]:undefined);return typeof f==='function'?f(...a):undefined;}catch{return undefined;}};
const BIG=['ultimate','purple','rage'];

function atkMult(u){const m=num(call('attackMultiplier',u));return m>0?m:1;}
function attackMult(u){const m=num(call('rwAttackMult',u));return m>0?m:1;}
function skillMult(u){const m=num(call('rwSkillMult',u));return m>0?m:1.8;}
function typeMult(a,d){const m=num(call('typeMultiplier',a,d));return m>0?m:1;}
function vsMult(a,d){const m=num(call('rwVsMult',a,d));return m>0?m:1;}
 
function guardFactor(t){if(num(t.xebecWard)>0||num(t.mui)>0||num(t.janembaDodges)>0)return .05;let m=1;if(num(t.shieldTurns)>0)m*=.5;else if(t.moonTaunt)m*=.7;if(t.titan)m*=.85;if(num(t.markTurns)>0)m*=1.2;if(num(t.assistShield)>0)m*=.8;if(num(t.assistDodge)>0)m*=.7;return m;}
function estimate(actor,t,mult){return num(actor.attack)*mult*atkMult(actor)*typeMult(actor,t)*vsMult(actor,t)*guardFactor(t);}
 
function threat(e){if(!alive(e))return 0;return Math.max(1,num(e.attack)*atkMult(e))*(num(e.frozen)>0?.6:1);}
function foesOf(list){const live=(list||[]).map((u,i)=>({u,i})).filter(({u})=>alive(u)&&!u.banished);const ok=live.filter(({u})=>!(num(u.rwHidden)>0)&&u.geass!==true);return ok.length?ok:live;}

 
function pickTarget(actor,foes,mult){let best=null,bestScore=-Infinity;
 for(const x of foesOf(foes)){const d=Math.max(1,estimate(actor,x.u,mult)),hp=num(x.u.hp),th=threat(x.u);
   
  const score=d>=hp?1e9+th*1e3*(1-.3*Math.min(1,(d-hp)/d)):th/Math.ceil(hp/d)*(1+.05*(1-ratio(x.u)));
  if(score>bestScore){bestScore=score;best=x;}}
 return best?{index:best.i,kill:estimate(actor,best.u,mult)>=num(best.u.hp)}:null;}
function canKill(actor,foes,mult){return foesOf(foes).some(({u})=>estimate(actor,u,mult)>=num(u.hp));}

function who(actor,card){return actor&&!actor.name&&card?{...actor,name:card.name,rarity:card.rarity}:actor;}
function category(card){return safe(()=>card&&has('techniqueCategory')?call('techniqueCategory',card)||null:null,null);}
function pureHeal(u,card){return !!(call('isSeiichiName',u,card)||call('isRimuruName',u,card)||call('rwOf',u)==='asuna');}

 
function plan(b,actorIndex,base,card){const actor=b?.players?.[actorIndex];if(!actor||!Array.isArray(b.enemies))return null;
 const u=who(actor,card),foes=b.enemies,allies=b.players,cat=category(card||u);let action=base,target=null;
 if(BIG.includes(base)){target=pickTarget(u,foes,base==='rage'?2:3);}
 else if(base==='skill'){
  if(pureHeal(u,card||u)){const hurt=allies.some(a=>alive(a)&&!a.banished&&(ratio(a)<.85||(call('isRimuruName',u,card||u)&&num(a.frozen)>0)));if(!hurt)action='attack';}
  else if(!cat&&canKill(u,foes,attackMult(u)))action='attack'; 
  if(action==='skill'&&cat==='stunner'){const s=foesOf(foes).filter(({u:e})=>!(num(e.frozen)>0)&&!(num(e.stunGuard)>0)).sort((x,y)=>threat(y.u)-threat(x.u))[0];if(s)target={index:s.i};}
 }
 if(!target)target=pickTarget(u,foes,action==='skill'?skillMult(u):action==='attack'?attackMult(u):3);
 return {action,target:target?target.index:null,assist:planAssist(b,actorIndex,action,target?target.index:null,card)};}

 
function planAssist(b,actorIndex,action,targetIndex,card){const a=b?.assist;if(!a)return null;
 const ready=has('assistReady')?!!call('assistReady',a,b.assistArmed):num(a.left)>0&&!b.assistArmed;if(!ready)return null;
 const allies=b.players||[],foes=b.enemies||[],actor=allies[actorIndex],live=allies.map((u,i)=>({u,i})).filter(({u})=>alive(u)&&!u.banished);
 const liveFoes=foesOf(foes);if(!live.length||!liveFoes.length)return null;
 const maxHit=Math.max(...liveFoes.map(({u})=>threat(u))),turn=num(b.turn);
 const lethal=u=>num(u.hp)<=maxHit*1.1;
 const byRatio=list=>list.sort((x,y)=>ratio(x.u)-ratio(y.u)||num(x.u.hp)-num(y.u.hp));
 switch(a.role){
  case 'healer':{const c=byRatio(live.filter(({u})=>num(u.maxHp)-num(u.hp)>=num(u.maxHp)*.2&&(ratio(u)<=.5||lethal(u))));return c[0]?c[0].i:null;}
  case 'tank':case 'polyvalence':{const key=a.role==='tank'?'assistShield':'assistDodge';const c=byRatio(live.filter(({u})=>num(u[key])<2&&(ratio(u)<=.6||lethal(u))));return c[0]?c[0].i:null;}
  case 'degats':{if(!actor||!alive(actor)||num(actor.assistAtk)>0)return null;const u=who(actor,card);
   if(BIG.includes(action))return actorIndex;
   if(action==='skill'&&!['healer','tank'].includes(category(card||u)))return actorIndex;
   const t=foes[targetIndex];if(action==='attack'&&t&&alive(t)){const d=estimate(u,t,attackMult(u));if(d<num(t.hp)&&d*(1+.2/atkMult(u))>=num(t.hp))return actorIndex;}
   return turn>=5&&action==='attack'?actorIndex:null;}
  case 'stunner':{const s=liveFoes.filter(({u})=>!(num(u.frozen)>0)&&!(num(u.stunGuard)>0)).sort((x,y)=>threat(y.u)-threat(x.u))[0];if(!s)return null;
   const avgHp=live.reduce((n,{u})=>n+num(u.maxHp),0)/live.length;
   return liveFoes.length===1||threat(s.u)>=avgHp*.15||turn>=2?s.i:null;}
 }
 return null;}

globalThis.combatAiPlan=plan;
globalThis.combatAiAssist=planAssist;
globalThis.combatAiTarget=(actor,foes,mult=1)=>pickTarget(actor,foes,mult)?.index??null;
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-ai.js");}
/* evolution-skin.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{let last='',railTop=null;document.addEventListener('pointerdown',e=>{const r=e.target.closest?.('#viewRoot .evx .ev4-rows');if(r)railTop=r.scrollTop;},true);function sync(){const p=document.querySelector('#viewRoot section.evo-page.ev5');if(!p)return;p.classList.add('evx');
 const img=p.querySelector('.ev5-slot.is-to img[data-card-art]'),src=img?.getAttribute('data-full')||img?.getAttribute('src')||'';
 let h=p.querySelector(':scope>.evx-hero');if(!h){h=document.createElement('div');h.className='evx-hero';h.setAttribute('aria-hidden','true');h.innerHTML='<img alt="" draggable="false">';p.querySelector('.ev5-work')?.after(h)||p.append(h);}
 if(src!==last){last=src;const i=h.querySelector('img');i.src=src;h.classList.remove('is-in');void h.offsetWidth;h.classList.add('is-in');}
 const rows=p.querySelector('.ev4-rows');if(rows&&!rows.dataset.evxWired){rows.dataset.evxWired='1';if(railTop!=null)rows.scrollTop=railTop;else{const sel=rows.querySelector('.ev4-row.is-selected');if(sel)rows.scrollTop=Math.max(0,sel.offsetTop-rows.clientHeight/2+sel.offsetHeight/2);}rows.addEventListener('scroll',()=>{railTop=rows.scrollTop;},{passive:true});}}
 function boot(){const r=document.getElementById('viewRoot');if(!r)return;let q=false;new MutationObserver(m=>{if(m.every(x=>x.target.closest?.('.evx-hero,.evx-bagbar,.ev4-bag-grid,.evp-bag')))return;if(!q){q=true;requestAnimationFrame(()=>{q=false;sync();});}}).observe(r,{childList:true,subtree:true});sync();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution-skin.js");}
/* evolution-boutons.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 let raf=0;
 function align(){raf=0;
  const root=document.getElementById('viewRoot');if(!root)return;
  for(const foot of root.querySelectorAll('.ev5-bench-foot')){
   const bench=foot.closest('.ev5-bench')||foot.parentElement,mix=bench&&bench.querySelector('.ev5-mix');
   
   if(matchMedia('(min-width:640px) and (max-height:540px) and (orientation:landscape)').matches){foot.style.removeProperty('padding-left');foot.style.removeProperty('padding-right');continue;}
   if(!mix||!mix.offsetWidth){foot.style.removeProperty('padding-left');foot.style.removeProperty('padding-right');continue;}
   const f=foot.getBoundingClientRect(),m=mix.getBoundingClientRect();
   const l=Math.max(0,Math.round(m.left-f.left)),r=Math.max(0,Math.round(f.right-m.right));
   foot.style.setProperty('padding-left',l+'px','important');foot.style.setProperty('padding-right',r+'px','important');
  }}
 const queue=()=>{if(!raf)raf=requestAnimationFrame(align);};
 function start(){const root=document.getElementById('viewRoot');if(!root)return;
  new MutationObserver(m=>{if(m.some(x=>x.type==='childList'))queue();}).observe(root,{childList:true,subtree:true});
  addEventListener('resize',queue);queue();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"evolution-boutons.js");}
/* mobile-fixes-1711.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{let on=null;const f=()=>{const v=scrollY>8;if(v!==on){on=v;document.documentElement.classList.toggle('y-scrolled',v);}};addEventListener('scroll',f,{passive:true});f();})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mobile-fixes-1711.js");}
/* arena-tcg.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
const BG_KEY='yuro-combat-bg';
const EXTRA_BG=[['zip:chaos-city','Ville en ruine','assets/combat-bg/common-chaos-ruin-city.webp'],['zip:ruin-inside','Souterrain','assets/combat-bg/common-ruin-inside.webp'],['zip:ruin-outside','Avenue détruite','assets/combat-bg/common-ruin-outside.webp'],
 ['zip:freya','Manoir','assets/combat-bg/freya-building.webp'],['zip:freya-ruin','Manoir enneigé','assets/combat-bg/freya-building-ruin.webp'],['zip:cityhall','Hôtel de ville','assets/combat-bg/frontnova-cityhall-ruin.webp'],
 ['zip:karsis','Bibliothèque gelée','assets/combat-bg/karsisroom-ruin.webp'],['zip:factory','Usine','assets/combat-bg/peltion-factory-ruin.webp']];
const desk=()=>{try{return matchMedia('(min-width:901px)').matches;}catch{return true;}};
const reduced=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.dataset.motion==='off';}catch{return false;}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=t=>{const m=String(t||'').replace(/\s/g,'').match(/\d+/);return m?+m[0]:null;};


function bgChoices(){const out=[];const seen=new Set();const add=(id,label,image,tag)=>{if(!image||seen.has(image))return;seen.add(image);out.push({id,label,image,tag});};
 try{if(typeof rankedBackgroundChoices==='function')for(const c of rankedBackgroundChoices())add(c.id,c.label,c.image,c.tag);}catch{}
 for(const [id,label,img] of EXTRA_BG)add(id,label,img,'Nouveau');return out;}

function bgLocked(){let m='',bm='';try{m=storyMode;}catch{}try{bm=state.story.battle?.mode||'';}catch{}
  if(bm==='abyss')return true;
 if(m)return m==='story'||m==='raid';return bm==='story'||bm==='raid';}
function bgId(){try{return localStorage.getItem(BG_KEY)||'auto';}catch{return 'auto';}}
function applyBg(arena){const id=bgId();const c=id==='auto'?null:bgChoices().find(x=>x.id===id);
 const url=c?'url("'+String(c.image).replace(/["\\()]/g,'')+'")':'';const prev=arena.dataset.tcgBgUrl||'';if(prev===url&&arena.dataset.tcgBgUrl!==undefined)return;arena.dataset.tcgBgUrl=url;
  
 if(url)arena.style.setProperty('background-image',url,'important');else if(prev)arena.style.removeProperty('background-image');}
function panelHTML(){const cur=bgId(),list=bgChoices();
 return `<div class="tcg-bgpanel" role="dialog" aria-label="Fond de combat"><h3>Fond de combat</h3><p>Le décor ne change que sur ton écran. Il reste choisi pour tes prochains combats.</p><div class="tcg-bglist" role="radiogroup">`+
 `<button type="button" role="radio" class="tcg-bg-auto" data-tcg-bg="auto" aria-checked="${cur==='auto'}"><b>Décor du mode</b></button>`+
 list.map(c=>`<button type="button" role="radio" data-tcg-bg="${esc(c.id)}" aria-checked="${c.id===cur}" style="--bg:url(&quot;${esc(c.image)}&quot;)"><b>${esc(c.label)}</b><small>${esc(c.tag||'')}</small></button>`).join('')+`</div></div>`;}
let panelOpen=false,descOpen='';



function liftFx(e){if(!(e instanceof HTMLElement)||e.closest('#viewRoot'))return;if(!document.querySelector('#viewRoot .story-battle.tcg'))return;const cs=getComputedStyle(e);if(cs.position!=='fixed'||cs.pointerEvents!=='none')return;const z=parseInt(cs.zIndex,10);if(!(z>=880))e.style.setProperty('z-index','890','important');}


const liftQ=new Set();let liftEvery=false;
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n instanceof HTMLElement)liftQ.add(n);if(liftQ.size)measureSoon();}).observe(document.body,{childList:true});

const EMO=/[\p{Extended_Pictographic}\u2600-\u27BF\uFE0F\u200D]\s*/gu;
function noEmoji(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const v=n.nodeValue;if(v&&EMO.test(v)){EMO.lastIndex=0;const c=v.replace(EMO,'');if(c!==v)n.nodeValue=c;}EMO.lastIndex=0;}}
function infoArrows(acts){const btns=[...acts.querySelectorAll(':scope>button:is([data-story-action],[data-infinity-action],[data-duel-action],[data-ranked-action]):not(.primary)')];
 acts.querySelectorAll(':scope>.tcg-info').forEach(a=>{if(!btns.some(b=>b.dataset.tcgKey===a.dataset.for))a.remove();});
 btns.forEach((b,i)=>{const key=(b.dataset.storyAction||b.dataset.infinityAction||b.dataset.duelAction||b.dataset.rankedAction||'x')+':'+i;b.dataset.tcgKey=key;let a=acts.querySelector(`:scope>.tcg-info[data-for="${key}"]`);
  if(!a){a=document.createElement('span');a.setAttribute('role','button');a.tabIndex=0;a.className='tcg-info';a.dataset.for=key;a.setAttribute('aria-label','Voir la description de la technique');a.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';acts.appendChild(a);}
  const ex=String(descOpen===key);if(a.getAttribute('aria-expanded')!==ex)a.setAttribute('aria-expanded',ex);});
 let d=acts.querySelector(':scope>.tcg-desc');const b=btns.find(x=>x.dataset.tcgKey===descOpen);
 if(!b){d?.remove();if(descOpen&&!btns.length)descOpen='';return;}
 if(!d){d=document.createElement('div');d.className='tcg-desc';d.setAttribute('role','tooltip');acts.appendChild(d);}
 const name=(b.querySelector(':scope>b')?.textContent||'').trim(),txt=(b.querySelector(':scope>small')?.textContent||'').trim(),html='<b>'+esc(name)+'</b><p>'+esc(txt)+'</p>';if(d.innerHTML!==html)d.innerHTML=html;}

function infoPlace(acts){const W=acts.offsetWidth,out=[];
 acts.querySelectorAll(':scope>.tcg-info').forEach(a=>{const b=acts.querySelector(`:scope>button[data-tcg-key="${a.dataset.for}"]`);if(b)out.push([a,'top',(b.offsetTop+b.offsetHeight/2)+'px'],[a,'right',(W-b.offsetLeft-b.offsetWidth+12)+'px']);});
 const d=acts.querySelector(':scope>.tcg-desc'),b=d&&acts.querySelector(`:scope>button[data-tcg-key="${descOpen}"]`);
 if(b)out.push([d,'top',b.offsetTop+'px'],[d,'minHeight',b.offsetHeight+'px'],[d,'right',(W-b.offsetLeft+16)+'px']);
 return ()=>{for(const [el,k,v] of out)if(el.style[k]!==v)el.style[k]=v;};}


const ICO=(()=>{const g='<defs><linearGradient id="tcgIg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d6"/><stop offset=".55" stop-color="#f3c96a"/><stop offset="1" stop-color="#b9822e"/></linearGradient></defs>',
 w=(p,extra='')=>'<svg viewBox="0 0 64 64" aria-hidden="true">'+g+'<g fill="url(#tcgIg)" stroke="#2a1606" stroke-width="1.6" stroke-linejoin="round">'+p+'</g>'+extra+'</svg>';
 return {
  attack:w('<path d="M8 6 L15 6 L45 36 L38 43 L8 13 Z M33 47 L47 33 L51 37 L37 51 Z M43 49 L49 43 L57 51 L51 57 Z"/><path d="M56 6 L49 6 L19 36 L26 43 L56 13 Z M31 47 L17 33 L13 37 L27 51 Z M21 49 L15 43 L7 51 L13 57 Z"/><circle cx="56" cy="56" r="3.5"/><circle cx="8" cy="56" r="3.5"/>'),
  flame:w('<path d="M33 4c3 10 15 15 15 30a16 16 0 0 1-32 0c0-8 5-13 8-17 0 6 3 9 6 10-2-9 1-17 3-23z"/><path d="M32 30c2 5 8 7 8 14a8 8 0 0 1-16 0c0-5 4-7 5-10 1 3 2 4 3 4z" fill="#fff3c4"/>'),
  shield:w('<path d="M32 4l22 8v16c0 15-10 26-22 32C20 54 10 43 10 28V12z"/><path d="M32 18l10 6v12l-10 6-10-6V24z" fill="#fff3c4"/>'),
  void:w('<circle cx="32" cy="32" r="24"/><path d="M32 16a16 16 0 1 1-15 21 10 10 0 1 0 15-11 5 5 0 1 1-4 7" fill="none" stroke="#2a1606" stroke-width="3.2" stroke-linecap="round"/>'),
  shadow:w('<path d="M4 32c8-12 17-18 28-18s20 6 28 18c-8 12-17 18-28 18S12 44 4 32z"/><circle cx="32" cy="32" r="9" fill="#b3122a"/><path d="M32 25c-2 4-2 10 0 14 2-4 2-10 0-14z" fill="#10040a"/>'),
  thunder:w('<path d="M38 4L14 36h14l-6 24 28-34H35z"/>'),
  aura:w('<path d="M32 4l6 20 20 8-20 8-6 20-6-20-20-8 20-8z"/><circle cx="32" cy="32" r="5" fill="#fff6d6"/>'),
  bow:w('<path d="M14 6c22 6 34 24 34 50l-5 2C42 34 32 18 12 11z"/><path d="M14 8L46 57" fill="none" stroke="#2a1606" stroke-width="1.6"/><path d="M6 34L50 18l-4 8 10-2-14 6 2 6z"/><path d="M8 33l-4 6 7-2z" fill="#fff3c4"/>'),
  blade:w('<path d="M44 4c6 2 10 6 12 12L26 46l-8-8z"/><path d="M48 8L24 40" fill="none" stroke="#fff3c4" stroke-width="2" stroke-linecap="round"/><path d="M14 34l16 16-4 4-16-16z"/><path d="M18 46L8 56l4 4 10-10z"/>'),
  infinity:w('<path d="M32 32c-6-8-11-12-17-12a12 12 0 0 0 0 24c6 0 11-4 17-12 6-8 11-12 17-12a12 12 0 0 1 0 24c-6 0-11-4-17-12z" fill="none" stroke="url(#tcgIg)" stroke-width="8"/><path d="M32 32c-6-8-11-12-17-12a12 12 0 0 0 0 24c6 0 11-4 17-12 6-8 11-12 17-12a12 12 0 0 1 0 24c-6 0-11-4-17-12z" fill="none" stroke="#2a1606" stroke-width="1.4"/>'),
  orb:w('<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="12" fill="#fff3c4"/><path d="M10 32h8M46 32h8M32 10v8M32 46v8" stroke="#2a1606" stroke-width="2.4"/>')};})();


const THEMES=[['shield',/frieren|fern|himmel|reinhardt|vegapunk/i],['flame',/megumin|sukuna|escanor|\bace\b|portgas|rengoku|endeavor|dabi|yamamoto|natsu|roy mustang|kyojuro|sabo/i],
 ['void',/garou|gojo|gojou|aizen|rimuru|frieza|beerus|whis|zeno|ainz/i],['shadow',/all for one|madara|jin.?woo|sung|itachi|muzan|alucard|kaido|blackbeard|teach|meruem|janemba|anos/i],
 ['thunder',/killua|zenitsu|kakashi|raikage|enel|laxus|sasuke|minato|kaminari/i]];
const themeOf=n=>{for(const [k,re] of THEMES)if(re.test(n))return k;return 'aura';};


let heroKeep=null;
function hero(battle,act){const arena=battle.querySelector(':scope>.story-arena');if(!arena)return;let h=arena.querySelector(':scope>.tcg-hero');
 if(!h&&heroKeep&&!heroKeep.isConnected){arena.prepend(heroKeep);h=heroKeep; if(h.classList.contains('in')){const t=performance.now()-(Number(h.dataset.inAt)||0);try{for(const a of h.getAnimations({subtree:true}))a.currentTime=Math.max(0,t);}catch{}}}
 if(!h){arena.insertAdjacentHTML('afterbegin','<div class="tcg-hero" aria-hidden="true"><div class="sl s1"></div><div class="sl s2"></div><div class="sl s3"></div><i class="cut c1"></i><i class="cut c2"></i><canvas></canvas><div class="nm"><small></small><span></span></div></div>');h=arena.querySelector(':scope>.tcg-hero');}heroKeep=h;
 if(!act){h.style.display='none';return;}h.style.display='';
 const img=act.querySelector(':scope>button img')?.getAttribute('src')||'',name=(act.querySelector(':scope>button strong')?.textContent||'').trim();
 const key=img+'|'+name;if(h.dataset.key===key)return;h.dataset.key=key;
  
 h.classList.remove('in');h.classList.add('wait');
 const th=themeOf(name),col0={shield:'#8fe9ff',flame:'#ffb057',void:'#b99bff',shadow:'#ff4d62',thunder:'#ffe45c'}[th];
 if(col0)h.style.setProperty('--hc',col0);
 h.dataset.theme=th;h.style.setProperty('--img','url("'+img.replace(/["\\()]/g,'')+'")');
 h.querySelector('.nm span').textContent=name;h.querySelector('.nm small').textContent=(act.querySelector('.tcg-atk')?'⚔ '+act.querySelector('.tcg-atk').textContent+'  ·  ':'')+'À TOI DE JOUER';
 
 heroQ={h,act,th,col0};measureSoon();}
let heroQ=null;
function heroPlace(){const q=heroQ;heroQ=null;if(!q||!q.h.isConnected)return null;
 const col=q.col0||(q.act.isConnected?getComputedStyle(q.act).getPropertyValue('--r').trim():'')||'#f3dca0';
 return ()=>{const h=q.h;if(!q.col0)h.style.setProperty('--hc',col);h.classList.remove('in','wait');void h.offsetWidth;if(!reduced()){h.classList.add('in');h.dataset.inAt=String(performance.now());}heroFx.reset(h,q.th,col);};}

const heroFx=(()=>{let H=null,th='aura',col='#f3dca0',P=[],t0=0,lastT=0,spr=null;
 
 const blob=(c0,c1)=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,c0);gr.addColorStop(.5,c1);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return c;};
 const rgb=c=>{const m=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})/i.exec(c||'');return m?[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)]:[243,220,160];};
 
 let size=null,ro=null;
 function watch(h){if(typeof ResizeObserver!=='function'){size=null;return;}if(!ro)ro=new ResizeObserver(es=>{for(const e of es)if(e.target===H){const b=e.borderBoxSize?.[0];size=b?{w:Math.round(b.inlineSize),h:Math.round(b.blockSize)}:{w:H.clientWidth,h:H.clientHeight};}});
  if(ro.__h!==h){ro.disconnect();ro.__h=h;size=null;ro.observe(h);}}
 function reset(h,t,c){H=h;watch(h);th=t;col=c;P=[];t0=performance.now()/1000;spr={hot:blob('rgba(255,235,150,1)','rgba(255,90,20,.55)'),red:blob('rgba(255,120,40,1)','rgba(160,20,0,.4)'),smoke:blob('rgba(20,0,6,.9)','rgba(140,10,30,.3)')};}
 function draw(t){if(!H||!H.isConnected)return;if(t-lastT<1/31)return;const dt=Math.min(.1,t-lastT);lastT=t;const cv=H.querySelector('canvas');const w=size?size.w:H.clientWidth,h=size?size.h:H.clientHeight;if(!w||!h)return;
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}const g=cv.getContext('2d');g.clearRect(0,0,w,h);const [r,gg,b]=rgb(col);const lt=t-t0;
  
  const bx=w*.62,by=h*.52;g.save();g.globalCompositeOperation='lighter';
  if(th==='flame'){ }
  else if(th==='shield'){const R=Math.min(h*.42,w*.42),cx=bx,cy=by;const a=Math.min(1,lt/.6);
   g.strokeStyle=`rgba(${r},${gg},${b},${.55*a})`;g.lineWidth=2;g.beginPath();g.arc(cx,cy,R,0,6.283);g.stroke();
   g.setLineDash([4,10]);g.lineDashOffset=-t*30;g.beginPath();g.arc(cx,cy,R*1.07,0,6.283);g.stroke();g.setLineDash([]);
   const hs=R/6;for(let q=-7;q<=7;q++)for(let rr=-7;rr<=7;rr++){const x=cx+hs*1.5*q,y=cy+hs*Math.sqrt(3)*(rr+(q&1?.5:0));const d=Math.hypot(x-cx,y-cy);if(d>R-hs*.6)continue;
     const wave=.5+.5*Math.sin(t*2.2-d/R*6);g.strokeStyle=`rgba(${r},${gg},${b},${(.08+.28*wave*wave)*a})`;g.beginPath();for(let k=0;k<6;k++){const an=k*Math.PI/3;g[k?'lineTo':'moveTo'](x+Math.cos(an)*hs*.92,y+Math.sin(an)*hs*.92);}g.closePath();g.stroke();}
   const gr=g.createRadialGradient(cx,cy,R*.6,cx,cy,R*1.1);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.85,`rgba(${r},${gg},${b},${.18*a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R*1.1,0,6.283);g.fill();}
  else if(th==='void'){for(let i=0;i<2;i++){const an=t*1.4+i*Math.PI,x=bx+Math.cos(an)*w*.16,y=by+Math.sin(an)*h*.12,c=i?[90,140,255]:[255,70,90];const gr=g.createRadialGradient(x,y,0,x,y,70);gr.addColorStop(0,`rgba(${c},.7)`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,70,0,6.283);g.fill();}
   g.strokeStyle=`rgba(${r},${gg},${b},.35)`;g.lineWidth=1.5;for(let k=0;k<3;k++){g.beginPath();g.ellipse(bx,by,w*(.18+k*.05),h*(.07+k*.03),t*.3+k,0,6.283);g.stroke();}
   if(P.length<50)P.push({a:Math.random()*6.283,d:40+Math.random()*w*.3,s:1+Math.random()*2});for(const p of P){p.a+=dt*.6;g.fillStyle='rgba(220,210,255,.7)';g.beginPath();g.arc(bx+Math.cos(p.a)*p.d,by+Math.sin(p.a)*p.d*.6,p.s,0,6.283);g.fill();}}
  else if(th==='shadow'){g.globalCompositeOperation='source-over';if(P.length<22)P.push({x:w*(.3+Math.random()*.6),y:h*(.5+Math.random()*.6),s:60+Math.random()*90,v:20+Math.random()*30,l:Math.random()*4});
   for(const p of P){p.l+=dt;if(p.l>4)p.l=0;const y=p.y-p.v*p.l,k=p.l/4;g.globalAlpha=.6*Math.sin(k*Math.PI);g.drawImage(spr.smoke,p.x-p.s,y-p.s,p.s*2,p.s*2);}g.globalAlpha=1;}
  else if(th==='thunder'){const ph=Math.floor(t*6);if(ph%2===0){let x=w*(.4+((ph*37)%30)/100),y=0;g.strokeStyle=`rgba(${r},${gg},${b},.85)`;g.lineWidth=2.5;g.shadowColor=col;g.shadowBlur=14;g.beginPath();g.moveTo(x,y);while(y<h){x+=((ph*13+y)%40)-20;y+=30+((ph+y)%25);g.lineTo(x,y);}g.stroke();g.shadowBlur=0;}
   const gr=g.createRadialGradient(bx,by,0,bx,by,w*.4);gr.addColorStop(0,`rgba(${r},${gg},${b},.12)`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);}
  else{
   g.translate(bx,h*1.05);for(let k=0;k<9;k++){const an=-Math.PI/2+(k-4)*.17+Math.sin(t*.5+k)*.03;const L=h*(.9+.15*Math.sin(t*1.3+k));g.fillStyle=`rgba(${r},${gg},${b},${.05+.03*Math.sin(t*2+k)})`;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(an-.035)*L,Math.sin(an-.035)*L);g.lineTo(Math.cos(an+.035)*L,Math.sin(an+.035)*L);g.fill();}g.setTransform(1,0,0,1,0,0);
   if(P.length<60)P.push({x:w*(.3+Math.random()*.7),y:h*(.6+Math.random()*.5),v:30+Math.random()*60,s:1+Math.random()*2.4,l:Math.random()*3});
   for(const p of P){p.l+=dt;if(p.l>3)p.l=0;const y=p.y-p.v*p.l,a=Math.sin(p.l/3*Math.PI);g.fillStyle=`rgba(${r},${gg},${b},${.8*a})`;g.beginPath();g.arc(p.x+Math.sin(t+p.y)*8,y,p.s,0,6.283);g.fill();}}
  g.restore();}
 return {reset,draw};})();





let measureQ=false;
function measureSoon(){if(measureQ)return;measureQ=true;requestAnimationFrame(measure);}
function measure(){measureQ=false;const battle=document.querySelector('#viewRoot .story-battle.tcg');
 const lift=liftEvery?[...document.body.children]:[...liftQ];liftEvery=false;liftQ.clear();
 if(!battle)return;
 const pbEl=battle.querySelector(':scope>.story-playback'),pbw=pbEl&&pbEl.querySelector(':scope>div')?Math.ceil(pbEl.getBoundingClientRect().width)+34:null;
 const acts=battle.querySelector(':scope>.story-actions'),info=acts?infoPlace(acts):null,hp=heroPlace();
 lift.forEach(liftFx);
 if(pbw!=null){const v=pbw+'px';if(battle.style.getPropertyValue('--tcg-right')!==v)battle.style.setProperty('--tcg-right',v);}
 info?.();hp?.();}


function decorate(battle){
 if(!desk()){battle.classList.remove('tcg');document.documentElement.classList.remove('tcg-lock');return false;}
 battle.classList.add('tcg');document.documentElement.classList.add('tcg-lock');
 const locked=bgLocked();if(locked)panelOpen=false;
 const arena=battle.querySelector(':scope>.story-arena');if(arena){if(locked){if(arena.dataset.tcgBgUrl){arena.dataset.tcgBgUrl='';arena.style.removeProperty('background-image');}}else applyBg(arena);
  arena.querySelector(':scope>.tcg-thread')?.remove();}
 if(!battle.querySelector(':scope>.tcg-aim'))battle.insertAdjacentHTML('beforeend','<svg class="tcg-aim" aria-hidden="true"><defs><linearGradient id="tcgAimGrad" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff3c4" stop-opacity=".25"/><stop offset=".5" stop-color="#ffd36a"/><stop offset="1" stop-color="#fff6d6"/></linearGradient></defs><path class="g"/><path class="l"/><path class="d"/><circle class="xr"/><path class="x"/></svg>');
 battle.querySelectorAll('.story-fighter').forEach(f=>{const btn=f.querySelector(':scope>button');if(!btn)return;
  const pw=f.querySelector(':scope>.story-fighter-power'),atk=num(pw?.textContent);
  let a=btn.querySelector(':scope>.tcg-atk');if(atk!=null){if(!a){a=document.createElement('span');a.className='tcg-atk';a.setAttribute('aria-hidden','true');btn.appendChild(a);}if(a.textContent!==String(atk))a.textContent=String(atk); const up=pw.classList.contains('is-up'),dn=pw.classList.contains('is-down');if(a.classList.contains('is-up')!==up)a.classList.toggle('is-up',up);if(a.classList.contains('is-down')!==dn)a.classList.toggle('is-down',dn);}
  if(!f.querySelector(':scope>.tcg-shadow')){const s=document.createElement('i');s.className='tcg-shadow';s.setAttribute('aria-hidden','true');f.appendChild(s);}
  const tgt=f.classList.contains('combat-target-selected')&&!!f.closest('.enemies');let c=f.querySelector(':scope>.tcg-chev');
  if(tgt&&!c){c=document.createElement('i');c.className='tcg-chev';c.setAttribute('aria-hidden','true');f.appendChild(c);}else if(!tgt&&c)c.remove();});
 noEmoji(battle);if(!battle.__tcgLift){battle.__tcgLift=1;liftEvery=true;}
 const acts=battle.querySelector(':scope>.story-actions');
 if(acts){acts.querySelectorAll(':scope>button').forEach(bt=>{const lb=bt.querySelector(':scope>b');if(lb&&lb.childNodes.length===1&&lb.firstChild.nodeType===3){const cl=lb.textContent.replace(/^[^\p{L}\p{N}]+/u,'');if(cl!==lb.textContent)lb.textContent=cl;}if(bt.querySelector(':scope>.tcg-ico'))return;const txt=(bt.querySelector('b')?.textContent||'').trim();
   const em=txt.match(/\p{Extended_Pictographic}/u),ic=document.createElement('span');ic.className='tcg-ico';ic.setAttribute('aria-hidden','true');bt.prepend(ic);});
  const thAct=themeOf((battle.querySelector('.story-fighter[data-fighter-side=player].is-active>button strong')?.textContent||'').trim());
  acts.querySelectorAll(':scope>button').forEach(bt=>{const ic=bt.querySelector(':scope>.tcg-ico');const k=bt.classList.contains('primary')?'attack':bt.classList.contains('fire-skill')?'bow':bt.classList.contains('arsenal-skill')?'blade':bt.classList.contains('void-skill')?'infinity':bt.classList.contains('purple-skill')?'orb':thAct;if(ic&&ic.dataset.k!==k){ic.dataset.k=k;ic.innerHTML=ICO[k]||ICO.aura;}});
  infoArrows(acts);
  const arm=acts.querySelector(':scope>button.tcg-armed:not(:disabled)');if(!arm){const pick=(armedKey&&[...acts.querySelectorAll(':scope>button')].find(b=>(b.dataset.storyAction||b.dataset.infinityAction||b.dataset.duelAction||b.dataset.rankedAction)===armedKey&&!b.disabled))||acts.querySelector(':scope>button.primary:not(:disabled)');acts.querySelectorAll(':scope>button.tcg-armed').forEach(b=>b.classList.remove('tcg-armed'));pick?.classList.add('tcg-armed');}
   

  const act=battle.querySelector('.story-fighter[data-fighter-side=player][class*="uses-"]')||battle.querySelector('.story-fighter[data-fighter-side=player].attack-lunge')||battle.querySelector('.story-fighter[data-fighter-side=player].is-active')||battle.querySelector('.story-fighter[data-fighter-side=player]');hero(battle,act);
  acts.querySelector(':scope>.tcg-now')?.remove();let now=battle.querySelector(':scope>.tcg-now');if(!now){now=document.createElement('div');now.className='tcg-now';now.innerHTML='<img alt=""><div><small></small><b></b></div>';battle.appendChild(now);}
  if(act){const img=act.querySelector('img')?.getAttribute('src')||'',name=act.querySelector('strong')?.textContent||'',im=now.querySelector('img');
   if(im.getAttribute('src')!==img)im.setAttribute('src',img);const nb=now.querySelector('b');if(nb.textContent!==name)nb.textContent=name;
   const st=(battle.querySelector('.story-playback>span')?.textContent||'').trim(),ns=now.querySelector('small');if(ns.textContent!==st)ns.textContent=st;}}
 
 const pb=battle.querySelector(':scope>.story-playback>div');
 if(pb&&locked)pb.querySelector('.tcg-custom')?.remove();
 if(pb&&!locked&&!pb.querySelector('.tcg-custom')){const b=document.createElement('button');b.type='button';b.className='tcg-custom';b.innerHTML='🎨 Personnaliser';b.setAttribute('aria-haspopup','dialog');pb.appendChild(b);}
 measureSoon();
 let panel=battle.querySelector(':scope>.tcg-bgpanel');
 if(panelOpen&&!panel){battle.insertAdjacentHTML('beforeend',panelHTML());}else if(!panelOpen&&panel)panel.remove();
 return true;}
addEventListener('click',e=>{
 const pick=e.target.closest?.('.tcg-bgpanel [data-tcg-bg]');
 if(pick){e.preventDefault();e.stopPropagation();try{localStorage.setItem(BG_KEY,pick.dataset.tcgBg);}catch{}const b=pick.closest('.story-battle');b.querySelector('.tcg-bgpanel')?.remove();panelOpen=true;apply();return;}
 if(e.target.closest?.('.story-battle.tcg .tcg-custom')){e.preventDefault();e.stopPropagation();panelOpen=!panelOpen;apply();return;}
 const ia=e.target.closest?.('.story-battle.tcg .tcg-info');if(ia){e.preventDefault();e.stopPropagation();descOpen=descOpen===ia.dataset.for?'':ia.dataset.for;apply();return;}
 if(descOpen&&!e.target.closest?.('.tcg-desc')){descOpen='';queueMicrotask(apply);}
 if(panelOpen&&!e.target.closest?.('.tcg-bgpanel')){panelOpen=false;apply();}
},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&(panelOpen||descOpen)){panelOpen=false;descOpen='';apply();}if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('tcg-info')){e.preventDefault();e.target.click();}});
let armedKey='';
const armFrom=e=>{const bt=e.target.closest?.('.story-battle.tcg>.story-actions>button');if(!bt||bt.disabled)return;armedKey=bt.dataset.storyAction||bt.dataset.infinityAction||'';bt.parentElement.querySelectorAll(':scope>button.tcg-armed').forEach(b=>b.classList.remove('tcg-armed'));bt.classList.add('tcg-armed');};
addEventListener('pointerover',armFrom,{passive:true});addEventListener('focusin',armFrom);


let lastArena=null;
function openingBanner(battle){const arena=battle.querySelector(':scope>.story-arena');if(!arena||arena===lastArena)return;const first=!lastArena||!document.body.contains(lastArena);lastArena=arena;
 if(!first||!battle.classList.contains('is-entering'))return;
 const el=document.createElement('div');el.className='tcg-banner';el.innerHTML='COMBAT<small>'+esc((battle.querySelector('header h2')?.textContent||'').toUpperCase())+'</small>';
 el.addEventListener('animationend',()=>el.remove(),{once:true});arena.appendChild(el);fx.wings();}


const KO_BURST='secred_destructure_death_01',KO_GLASS='bg_effect_break_glassbreak_f';
const fx=(()=>{
 const RUNTIME='assets/vfx/spine-webgl-3.8.js',BASE='assets/ui-fx/',FX=['arena_ui_eff_wing','ui_targeting_maker','ui_card_awake_eff_f',KO_BURST,KO_GLASS];
 let loading=null,ready=false,raw={},r=null,running=false,events=[],seen=new WeakSet(),wingsT=-9;const t0=performance.now(),now=()=>(performance.now()-t0)/1000;
 function load(){if(loading)return loading;loading=(window.spine?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src=RUNTIME;s.async=true;s.onload=ok;s.onerror=ko;document.head.appendChild(s);}))
  .then(()=>Promise.all(FX.map(n=>Promise.all([fetch(BASE+n+'/'+n+'.atlas').then(x=>{if(!x.ok)throw 0;return x.text();}),fetch(BASE+n+'/'+n+'.json').then(x=>{if(!x.ok)throw 0;return x.json();})]).then(async([at,js])=>{
   const pages=at.split(/\r?\n/).map(s=>s.trim()).filter(s=>/\.(png|webp)$/i.test(s)),imgs={};await Promise.all(pages.map(p=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>{imgs[p]=i;ok();};i.onerror=ko;i.src=BASE+n+'/'+p;})));raw[n]={at,js,imgs};}))))
  .then(()=>{ready=true;}).catch(()=>{loading=null;});return loading;}
 function make(){const cv=document.createElement('canvas');cv.className='tcg-fx';const sp=window.spine,ctx=new sp.webgl.ManagedWebGLRenderingContext(cv,{alpha:true,premultipliedAlpha:true,antialias:false}),gl=ctx.gl,R=new sp.webgl.SceneRenderer(cv,ctx);
  const blend=b=>{if(b.dstBlend===gl.ONE)gl.blendFuncSeparate(b.srcBlend,gl.ONE,gl.ZERO,gl.ONE);else gl.blendFuncSeparate(b.srcBlend,b.dstBlend,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);};
  const B=R.batcher,ob=B.begin.bind(B);B.begin=function(s){ob(s);blend(this);};B.setBlendMode=function(s,d){this.srcBlend=s;this.dstBlend=d;if(this.isDrawing){this.flush();blend(this);}};
  const data={};for(const n of FX){const q=raw[n];if(!q)continue;try{const atlas=new sp.TextureAtlas(q.at,p=>new sp.webgl.GLTexture(ctx,q.imgs[p]));const sd=new sp.SkeletonJson(new sp.AtlasAttachmentLoader(atlas)).readSkeletonData(q.js);data[n]={sd,sk:new sp.Skeleton(sd),st:new sp.AnimationState(new sp.AnimationStateData(sd)),m:{}};}catch{}}
  document.body.appendChild(cv);return {cv,sp,gl,R,data,W:0,H:0};}
 
 function box(n,anim){const d=r.data[n];if(d.m[anim])return d.m[anim];const a=d.sd.findAnimation(anim),sk=d.sk,st=d.st;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const f of [.3,.5,.7]){sk.setToSetupPose();st.clearTracks();st.setAnimation(0,anim,false);st.update(a.duration*f);st.apply(sk);sk.x=sk.y=0;sk.scaleX=sk.scaleY=1;sk.updateWorldTransform();const o=new r.sp.Vector2(),z=new r.sp.Vector2();sk.getBounds(o,z,[]);if(z.x>0&&isFinite(o.x)){x0=Math.min(x0,o.x);y0=Math.min(y0,o.y);x1=Math.max(x1,o.x+z.x);y1=Math.max(y1,o.y+z.y);}}
  return d.m[anim]=x0<x1?{cx:(x0+x1)/2,cy:(y0+y1)/2,w:x1-x0}:{cx:0,cy:0,w:200};}
 function draw(n,anim,t,x,y,w,loop,alpha=1,tint){const d=r.data[n];if(!d)return;const a=d.sd.findAnimation(anim);if(!a)return;let at=t;if(loop)at%=a.duration;else if(at>a.duration)return;
  const sk=d.sk,st=d.st,m=box(n,anim),k=w/m.w;sk.setToSetupPose();st.clearTracks();st.setAnimation(0,anim,false);st.update(at);st.apply(sk);sk.scaleX=sk.scaleY=k;sk.x=x-m.cx*k;sk.y=(r.H-y)-m.cy*k;sk.color.set(tint?tint[0]:1,tint?tint[1]:1,tint?tint[2]:1,alpha);sk.updateWorldTransform();r.R.drawSkeleton(sk,false);}
 function frame(){const battle=document.querySelector('#viewRoot .story-battle.tcg');
  if(!battle){running=false;if(r)r.cv.style.display='none';return;}requestAnimationFrame(frame);if(document.hidden)return;
  const t=now(),still=reduced();
  
  
  thread(battle);if(!still)heroFx.draw(t);
  
  battle.querySelectorAll('.story-fighter').forEach((f,i)=>{const ph=(f.closest('.enemies')?1.7:0)+i*1.13;const y=still||f.classList.contains('is-fainted')?0:(Math.sin(t*1.9+ph)*.5+.5)*-7-(f.classList.contains('is-active')?10:0);
   f.style.translate='0 '+y.toFixed(2)+'px';const s=f.querySelector(':scope>.tcg-shadow');if(s){s.style.transform=`translateY(${(-y).toFixed(2)}px) scale(${(1+y/40).toFixed(3)})`;s.style.opacity=(1+y/30).toFixed(3);}
   
    });
  if(!ready||still)return;
  if(!r){try{r=make();}catch{r=null;return;}}
  const W=innerWidth,H=innerHeight,dpr=1;const vsOn=t-wingsT<2.2;if(!aimT.on&&!events.length&&!vsOn){if(r.dirty){r.dirty=false;r.gl.clearColor(0,0,0,0);r.gl.clear(r.gl.COLOR_BUFFER_BIT);}return;}r.dirty=true;if(r.W!==W||r.H!==H){r.W=W;r.H=H;r.cv.width=Math.round(W*dpr);r.cv.height=Math.round(H*dpr);r.cv.style.width=W+'px';r.cv.style.height=H+'px';}
  r.cv.style.display='';const {gl,R}=r;gl.viewport(0,0,r.cv.width,r.cv.height);const c=R.camera;c.position.x=W/2;c.position.y=H/2;c.viewportWidth=W;c.viewportHeight=H;c.update();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);R.begin();
  const vs=battle.querySelector('.story-versus span');if(vs&&t-wingsT<2.2){const b=vs.getBoundingClientRect(),wt=t-wingsT;draw('arena_ui_eff_wing',wt<1?'intro':'loop',wt<1?wt:wt-1,b.left+b.width/2,b.top+b.height/2,280,wt>=1,Math.min(1,(2.2-wt)/.5));}
  if(aimT.on)draw('ui_targeting_maker','silver_target_loop',t,aimT.x,aimT.y,aimT.w*1.15,true,.85,[1,.82,.42]);
  for(let i=events.length-1;i>=0;i--){const e=events[i],lt=t-e.t0;if(lt<0)continue;const a=r.data[e.n]?.sd.findAnimation(e.a);if(!a||lt>a.duration){events.splice(i,1);continue;}
   if(!e.box&&e.el?.isConnected){const b=e.el.getBoundingClientRect();e.box=e.big?{x:b.left+b.width*.62,y:b.top+b.height*.5,w:b.width*.9}:{x:b.left+b.width/2,y:b.top+b.height/2,w:b.width*(e.k||2)};}if(!e.box){events.splice(i,1);continue;}
   draw(e.n,e.a,lt,e.box.x,e.box.y,e.box.w,false,1,e.tint);}
  R.end();}
 
 let aimT={x:0,y:0,w:0,on:false};
 function thread(battle){const svg=battle.querySelector(':scope>.tcg-aim');if(!svg)return;let busy=false;try{busy=storyAnimating||storyAuto;}catch{}
   const asg=battle.querySelector('.cb-assist-btn.is-aiming');const src=asg||battle.querySelector(':scope>.story-actions>button.tcg-armed:not(:disabled)'),g=asg?battle.querySelector('.story-fighter.assist-hover>button'):battle.querySelector('.story-team-row.enemies .story-fighter.combat-target-selected:not(.is-fainted)>button');
  const on=!!(src&&g&&!busy&&!battle.querySelector(':scope>.story-end-screen'));svg.classList.toggle('on',on);aimT.on=on;if(!on)return;
  const o=svg.getBoundingClientRect(),A=src.getBoundingClientRect(),G=g.getBoundingClientRect();
  const x1=A.left+18-o.left,y1=A.top+A.height/2-o.top,x2=G.left+G.width/2-o.left,y2=G.top+G.height*.45-o.top;aimT={x:G.left+G.width/2,y:G.top+G.height*.45,w:G.width,on:true};
  const cx=(x1+x2)/2+(x2-x1)*.1,cy=Math.min(y1,y2)-Math.max(60,Math.abs(x2-x1)*.28);
  const d=`M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  for(const p of svg.querySelectorAll('.g,.l,.d'))if(p.getAttribute('d')!==d)p.setAttribute('d',d);
  const gr=svg.querySelector('#tcgAimGrad');gr.setAttribute('x1',x1);gr.setAttribute('y1',y1);gr.setAttribute('x2',x2);gr.setAttribute('y2',y2);
  const R=G.width*.3,xr=svg.querySelector('.xr');xr.setAttribute('cx',x2.toFixed(1));xr.setAttribute('cy',y2.toFixed(1));xr.setAttribute('r',(R*1.25).toFixed(1));
  
  let p=`M${(x2+R).toFixed(1)} ${y2.toFixed(1)}A${R} ${R} 0 1 0 ${(x2-R).toFixed(1)} ${y2.toFixed(1)}A${R} ${R} 0 1 0 ${(x2+R).toFixed(1)} ${y2.toFixed(1)}`;
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]])p+=`M${(x2+u*R*.62).toFixed(1)} ${(y2+v*R*.62).toFixed(1)}L${(x2+u*R*1.12).toFixed(1)} ${(y2+v*R*1.12).toFixed(1)}`;
  svg.querySelector('.x').setAttribute('d',p);}
 function start(){if(!running){running=true;requestAnimationFrame(frame);}if(!reduced())load();}
 

 function ko(btn){if(reduced()||!btn?.isConnected||seen.has(btn))return;seen.add(btn);const t=now();
   events.push({n:KO_BURST,a:'animation',t0:t,el:btn,k:2.6},{n:KO_GLASS,a:'animation',t0:t+.04,el:btn,k:3.2},{n:KO_GLASS,a:'animation',t0:t+.04,el:btn,k:3.2});if(!running)start();}
 document.addEventListener('animationstart',e=>{if(e.animationName!=='cardDefeat')return;const b=e.target;if(!(b instanceof HTMLElement)||!b.matches('.story-fighter.is-dying>button'))return;if(!b.closest('#viewRoot .story-battle.tcg'))return;ko(b);},true);
 return {start,wings(){wingsT=now();},burst(h){if(reduced())return;events.push({n:'ui_card_awake_eff_f',a:'animation',t0:now(),el:h,big:true});}};
})();


let q=false;
function apply(){const battle=document.querySelector('#viewRoot .story-battle');
 if(!battle){if(document.documentElement.classList.contains('tcg-lock'))document.documentElement.classList.remove('tcg-lock');lastArena=null;panelOpen=false;return;}
 if(decorate(battle)){openingBanner(battle);fx.start();}}
function boot(){const root=document.getElementById('viewRoot');if(!root)return;apply();
 new MutationObserver(()=>{if(q)return;q=true;queueMicrotask(()=>{q=false;try{apply();}catch(e){}});}).observe(root,{childList:true,subtree:true});}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();
addEventListener('resize',()=>{try{apply();}catch(e){}},{passive:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"arena-tcg.js");}
/* afo-leviathan.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
const BASE='assets/afo-lev/',RUNTIME='assets/vfx/spine-webgl-3.8.js';
const P={UP:.1,BUB:.45,LAUNCH:1.42,DIVE:1.84,RISE:2.34,OPEN:2.6,CHOMP:2.78,SINK:3.1,RIP:3.5,ABS:4.32,END:6.0},HS=.11,HK=.12,TOTAL=P.END+HS*(1-HK);
const FX_NAMES=['chaos_exploration_core_07_black_lightning','narzya_1052_ug_all_attack_eff_hand_intro','deforsa_stance1_blackhole_b','deforsa_stance1_blackhole_b_loop','narzya_1052_ug_all_attack_eff_body_shadow_1','deforsa_stance1_blackhole','ivy_1025_unique_debuff_play_target_f','fx_story_shock1','narzya_1052_ug_all_attack_whale_eff3_0','ivy_1025_unique_debuff_play','chaos_core_beam_target'];

const LAYERS={rB:['narzya_1052_ug_all_attack_eff_body_shadow_1'],rF:['narzya_1052_ug_all_attack_eff_hand_intro','narzya_1052_ug_all_attack_whale_eff3_0'],
 nB:['chaos_exploration_core_07_black_lightning','deforsa_stance1_blackhole_b','deforsa_stance1_blackhole_b_loop'],
 nF:['deforsa_stance1_blackhole','chaos_exploration_core_07_black_lightning','ivy_1025_unique_debuff_play','ivy_1025_unique_debuff_play_target_f','fx_story_shock1','chaos_core_beam_target']};
const INK_KEYS=['3_1_liquid6','3_3_liquid5','3_1_liquid1','3_4_last_wave','3_3_liquid6','3_1_liquid5','3_1_liquid2'];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=x=>1-Math.pow(1-clamp(x),3),easeIn=x=>Math.pow(clamp(x),3),easeIO=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;},
 backOut=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);},lerp=(a,b,t)=>a+(b-a)*t,Vv=(v,t)=>typeof v==='function'?v(t):v;
const low=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}};
const reduced=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.dataset.motion==='off';}catch{return false;}};


const A={ready:false,loading:null,failed:false,meas:{},raw:{},shadow:[],jaw:null,ink:{},man:{},sfx:null,sfxLoading:null};
const img=src=>new Promise((ok,ko)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=ko;i.src=src;});
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};

function prepShadow(src,sx,sy,w,h){const c=cv(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(src,sx,sy,w,h,0,0,w,h);const p=x.getImageData(0,0,w,h).data;const dk=x.createImageData(w,h),gl=x.createImageData(w,h),q=dk.data,r=gl.data;
 for(let i=0;i<p.length;i+=4){const a=p[i+3]/255,L=(p[i]+p[i+1]+p[i+2])/765,ln=clamp((L-.62)/.33),k=ln*ln;q[i]=16+30*L;q[i+1]=1;q[i+2]=8+14*L;q[i+3]=255*clamp(a*3.4);r[i]=255;r[i+1]=40+200*k*k;r[i+2]=60+180*k*k;r[i+3]=255*clamp(a*ln*1.15);}
 const D=cv(w,h),G=cv(w,h);D.getContext('2d').putImageData(dk,0,0);G.getContext('2d').putImageData(gl,0,0);const H=cv(w,h),hx=H.getContext('2d');hx.drawImage(D,0,0);hx.globalCompositeOperation='source-in';hx.fillStyle='rgb(210,18,44)';hx.fillRect(0,0,w,h);return {D,G,H,w,h};}
function prepInk(im){const w=im.width,h=im.height,c=cv(w,h),x=c.getContext('2d');x.drawImage(im,0,0);const D=cv(w,h),R=cv(w,h);
 for(const [k,col] of [[D,'rgb(12,0,6)'],[R,'rgb(255,36,58)']]){const g=k.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,w,h);}return {D,R,w,h};}
function preload(){if(A.ready||A.loading||A.failed)return A.loading;
 const rt=window.spine?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src=RUNTIME;s.async=true;s.onload=ok;s.onerror=ko;document.head.appendChild(s);});
 A.loading=Promise.all([rt,fetch(BASE+'meas.json').then(r=>r.json()).then(m=>A.meas=m),fetch(BASE+'ink/man.json').then(r=>r.json()).then(m=>A.man=m),
  ...FX_NAMES.map(n=>{const dir=BASE+'fx/'+n+'/';return Promise.all([fetch(dir+n+'.atlas').then(x=>x.text()),fetch(dir+n+'.json').then(x=>x.json())]).then(async([at,js])=>{const pages=at.split(/\r?\n/).map(s=>s.trim()).filter(s=>/\.(png|webp)$/i.test(s)),imgs={};await Promise.all(pages.map(async p=>{imgs[p]=await img(dir+p);}));A.raw[n]={at,js,imgs};});}),
  img(BASE+'shadow.webp').then(s=>{const w=s.width/3,h=s.height/3;for(let i=0;i<9;i++)A.shadow.push(prepShadow(s,(i%3)*w,Math.floor(i/3)*h,w,h));}),
  img(BASE+'jaw.webp').then(j=>A.jaw=prepShadow(j,0,0,j.width,j.height)),
  ...INK_KEYS.map(k=>img(BASE+'ink/'+k+'.webp').then(i=>A.ink[k]=prepInk(i)))])
 .then(()=>{A.ready=true;}).catch(e=>{console.warn('[afo-lev]',e);A.failed=true;}).finally(()=>{A.loading=null;});return A.loading;}
function prepareSfx(){if(A.sfx||A.sfxLoading)return;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return;A.sfxLoading=fetch(BASE+'sfx.mp3').then(r=>r.arrayBuffer()).then(d=>ctx.decodeAudioData(d)).then(b=>A.sfx=b).catch(()=>{}).finally(()=>{A.sfxLoading=null;});}
function playSfx(speed){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx||!A.sfx||!state?.sound)return;try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=A.sfx;s.playbackRate.value=speed;g.gain.value=.9;s.connect(g);g.connect(ctx.destination);s.start(ctx.currentTime+.01);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}}


const GL={};
function mkR(name){const c=document.createElement('canvas');c.className='afl-gl afl-'+name;const sp=window.spine,ctx=new sp.webgl.ManagedWebGLRenderingContext(c,{alpha:true,premultipliedAlpha:true,antialias:false}),gl=ctx.gl,R=new sp.webgl.SceneRenderer(c,ctx);
 const blend=b=>{if(b.dstBlend===gl.ONE)gl.blendFuncSeparate(b.srcBlend,gl.ONE,gl.ZERO,gl.ONE);else gl.blendFuncSeparate(b.srcBlend,b.dstBlend,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);};
 const B=R.batcher,ob=B.begin.bind(B);B.begin=function(s){ob(s);blend(this);};B.setBlendMode=function(s,d){this.srcBlend=s;this.dstBlend=d;if(this.isDrawing){this.flush();blend(this);}};
 const r={cv:c,sp,ctx,gl,R,data:{},list:[]};for(const n of LAYERS[name]){const q=A.raw[n];if(!q)continue;try{const atlas=new sp.TextureAtlas(q.at,p=>new sp.webgl.GLTexture(ctx,q.imgs[p]));r.data[n]=new sp.SkeletonJson(new sp.AtlasAttachmentLoader(atlas)).readSkeletonData(q.js);}catch(e){console.warn('[afo-lev]',n,e);}}return r;}
function renderers(){if(!GL.rB)for(const k of Object.keys(LAYERS))GL[k]=mkR(k);return GL;}
function fx(layer,name,o){const r=GL[layer],sd=r?.data[name];if(!sd)return;const anim=o.anim&&sd.findAnimation(o.anim)?o.anim:sd.animations[0].name,off=o.off||0;const m=A.meas[name+'|'+anim+'|'+off];if(!m)return;
 const e=Object.assign({off:0,speed:1,sx:1,sy:1,alpha:1,loop:false,tint:null},o,{anim,m,ad:sd.findAnimation(anim).duration,sk:new r.sp.Skeleton(sd)});e.st=new r.sp.AnimationState(new r.sp.AnimationStateData(sd));if(e.t1==null)e.t1=e.loop?1e9:e.t0+(e.ad-e.off)/e.speed;r.list.push(e);}
function drawGL(r,t,W,H,dpr){const {gl,R}=r;const w=Math.round(W*dpr),h=Math.round(H*dpr);if(r.cv.width!==w||r.cv.height!==h){r.cv.width=w;r.cv.height=h;}gl.viewport(0,0,w,h);const c=R.camera;c.position.x=W/2;c.position.y=H/2;c.viewportWidth=W;c.viewportHeight=H;c.update();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 let any=false;for(const e of r.list){if(t<e.t0||t>e.t1)continue;let at=e.off+(t-e.t0)*e.speed;if(e.loop)at%=e.ad;else if(at>e.ad)continue;if(!any){R.begin();any=true;}const sk=e.sk;sk.setToSetupPose();e.st.clearTracks();e.st.setAnimation(0,e.anim,false);e.st.update(at);e.st.apply(sk);
  const k=Vv(e.size,t)/e.m.size,kx=k*e.sx,ky=k*e.sy;sk.scaleX=kx;sk.scaleY=ky;sk.x=Vv(e.x,t)-e.m.cx*kx;sk.y=(H-Vv(e.y,t))-e.m.cy*ky;const tn=e.tint||[1,1,1];sk.color.set(tn[0],tn[1],tn[2],clamp(Vv(e.alpha,t)));sk.updateWorldTransform();R.drawSkeleton(sk,false);}
 if(any)R.end();}


let run=null;
function start(impact){if(!A.ready||run||reduced())return false;const arena=document.querySelector('#viewRoot .story-battle .story-arena');if(!arena)return false;
 try{renderers();}catch(e){console.warn('[afo-lev]',e);A.failed=true;return false;}for(const k in GL)GL[k].list.length=0;
 const back=document.createElement('div');back.className='afl-stage afl-back';back.innerHTML='<b class="afl-dark"></b><canvas class="afl-2d afl-B"></canvas>';back.append(GL.rB.cv,GL.nB.cv);
 const front=document.createElement('div');front.className='afl-stage afl-front';front.innerHTML='<canvas class="afl-2d afl-F"></canvas>';front.append(GL.rF.cv,GL.nF.cv);
  
  
  if(document.querySelector('#viewRoot .story-battle.tcg'))front.prepend(GL.nB.cv);
 front.insertAdjacentHTML('beforeend','<div class="afl-souls"><i class="g2"><img alt=""></i><i class="g1"><img alt=""></i><i class="s0"><img alt=""><em>奪</em></i></div><canvas class="afl-2d afl-T"></canvas><b class="afl-white"></b>');
 const hp=arena.querySelector(':scope>.tcg-hero');if(hp)hp.after(back);else arena.prepend(back);arena.append(front);
 const speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
 run={impact,arena,back,front,t0:performance.now(),speed,splashes:[],drops:[],lastDrop:0,seed:7,last:{},setup:false,dpr:low()?1:Math.min(1.25,devicePixelRatio||1)};
 document.body.classList.add('afl-on');playSfx(speed);requestAnimationFrame(frame);return true;}
function stop(){if(!run)return;const r=run;run=null;try{r.arena.style.scale='';r.arena.style.transformOrigin='';}catch{}{const tb=r.arena.querySelector(TARGET);if(tb)tb.style.removeProperty('filter');}r.back.remove();r.front.remove();r.arena.style.translate='';r.arena.style.filter='';document.body.classList.remove('afl-on');for(const k in GL)GL[k].list.length=0;}

function box(sel){const st=run.back.getBoundingClientRect(),el=run.arena.querySelector(sel);if(el){const b=el.getBoundingClientRect();if(b.width)run.last[sel]={x:b.left+b.width/2-st.left,y:b.top+b.height/2-st.top,w:b.width,h:b.height,img:el.querySelector('img')?.getAttribute('src')};}return run.last[sel];}
const CASTER='.story-fighter.uses-alter>button',TARGET='.story-fighter.alter-target>button';
const rnd=()=>(run.seed=(run.seed*16807)%2147483647)/2147483647;
function remap(r){return r<P.CHOMP?r:r<P.CHOMP+HS?P.CHOMP+(r-P.CHOMP)*HK:r-HS*(1-HK);}

function setup(A0,T0,K){const S=v=>v*K,cA=()=>box(CASTER)||A0,cT=()=>box(TARGET)||T0,RED=[.95,.12,.18],BITE=P.CHOMP;
 fx('nB','chaos_exploration_core_07_black_lightning',{t0:P.UP,t1:P.ABS+.6,loop:true,off:3,speed:1.4,x:()=>cA().x,y:()=>cA().y,size:S(420),alpha:t=>clamp((P.ABS+.6-t)/.3)});
 fx('rF','narzya_1052_ug_all_attack_eff_hand_intro',{t0:P.UP+.05,speed:.8,x:()=>cA().x,y:()=>cA().y-S(10),size:S(320)});
 fx('rF','narzya_1052_ug_all_attack_eff_hand_intro',{t0:P.UP+.62,speed:.75,x:()=>cA().x,y:()=>cA().y-S(10),size:S(360),alpha:.9});
 fx('nB','deforsa_stance1_blackhole_b',{anim:'end',t0:P.UP+.2,x:()=>cA().x,y:()=>cA().y+cA().h/2+S(8),size:S(330),sy:.36,alpha:.9});
 fx('nB','deforsa_stance1_blackhole_b_loop',{t0:P.UP+1.1,t1:P.LAUNCH+.4,loop:true,speed:1.6,x:()=>cA().x,y:()=>cA().y+cA().h/2+S(8),size:S(330),sy:.36,alpha:t=>clamp((t-P.UP-1.1)/.2)*clamp((P.LAUNCH+.4-t)/.3)});
 fx('rB','narzya_1052_ug_all_attack_eff_body_shadow_1',{t0:P.UP+.1,speed:.42,x:()=>cA().x+S(10),y:()=>cA().y-S(95),size:S(340),alpha:.8});
 fx('nF','deforsa_stance1_blackhole',{anim:'end',t0:P.LAUNCH-.3,x:()=>cA().x,y:()=>cA().y-S(70),size:S(170),alpha:.95});
 fx('nB','deforsa_stance1_blackhole_b',{anim:'end',t0:P.DIVE-.04,speed:1.2,x:T0.x,y:T0.y+T0.h/2+S(12),size:S(430),sy:.36,alpha:.95});
 fx('nB','deforsa_stance1_blackhole_b_loop',{t0:P.DIVE+.6,t1:P.ABS+.3,loop:true,speed:1.6,x:T0.x,y:T0.y+T0.h/2+S(12),size:S(430),sy:.36,alpha:t=>clamp((t-P.DIVE-.6)/.2)*clamp((P.ABS+.3-t)/.4)});
 fx('nF','ivy_1025_unique_debuff_play_target_f',{t0:BITE-.14,off:.56,speed:1.25,x:()=>cT().x,y:()=>cT().y-S(10),size:S(330),tint:RED});
 fx('nF','fx_story_shock1',{t0:BITE,x:()=>cT().x,y:()=>cT().y,size:S(420),tint:[1,.15,.18]});
 fx('rF','narzya_1052_ug_all_attack_whale_eff3_0',{t0:BITE+.04,off:1.6,speed:.9,x:()=>cT().x,y:()=>cT().y+S(20),size:S(560),alpha:.9});
 fx('nF','chaos_exploration_core_07_black_lightning',{t0:BITE,t1:BITE+.7,off:11,speed:2,x:()=>cT().x,y:()=>cT().y,size:S(380),alpha:t=>clamp((BITE+.7-t)/.25)});
 fx('nF','deforsa_stance1_blackhole',{anim:'end',t0:P.ABS-.14,speed:1.1,x:()=>cA().x,y:()=>cA().y-S(10),size:S(250)});
 fx('nF','ivy_1025_unique_debuff_play',{anim:'attack2',t0:P.ABS-.02,x:()=>cA().x,y:()=>cA().y-S(20),size:S(280),tint:RED});
 fx('rF','narzya_1052_ug_all_attack_eff_hand_intro',{t0:P.ABS-.25,speed:1.2,x:()=>cA().x,y:()=>cA().y-S(10),size:S(250),alpha:.85});
 fx('nF','chaos_core_beam_target',{t0:P.RIP-.02,x:T0.x,y:T0.y,size:S(300),tint:[1,.55,.5]});
 fx('nF','ivy_1025_unique_debuff_play_target_f',{t0:P.RIP-.3,off:.56,speed:1.1,x:T0.x,y:T0.y,size:S(240),tint:RED,alpha:.8});
 fx('nF','chaos_core_beam_target',{t0:P.ABS-.04,x:()=>cA().x,y:()=>cA().y-S(10),size:S(380),tint:[1,.42,.42]});
 const sp=(key,t0,x,y,o)=>run.splashes.push(Object.assign({key,t0,x,y,rot:0,size:160,fps:22,layer:'F',flip:1},o,{size:S(o?.size||160)}));
 const T=T0,Ac=A0;
 sp('3_1_liquid6',P.LAUNCH,Ac.x,Ac.y-S(70),{size:230,rot:-.5,layer:'T'});sp('3_3_liquid5',P.LAUNCH+.03,Ac.x+S(60),Ac.y-S(40),{size:150,rot:.9,flip:-1,layer:'T'});
 sp('3_1_liquid6',P.DIVE,T.x,T.y+S(80),{size:240,rot:.2});
 sp('3_3_liquid5',P.DIVE+.04,T.x-S(80),T.y+S(90),{size:160,rot:-.6,layer:'B'});sp('3_3_liquid5',P.DIVE+.06,T.x+S(80),T.y+S(90),{size:160,rot:.6,flip:-1,layer:'B'});
 sp('3_1_liquid1',P.RISE,T.x-S(50),T.y+S(50),{size:250,rot:-1});sp('3_1_liquid1',P.RISE+.02,T.x+S(50),T.y+S(50),{size:250,rot:1,flip:-1});
 sp('3_4_last_wave',P.RISE+.02,T.x,T.y+S(90),{size:330,fps:30,layer:'B'});
 [[-1.25,250],[-.45,280],[.45,280],[1.25,250],[2.3,220],[-2.3,220],[3.14,200]].forEach(([a,s2],k)=>sp(k%2?'3_1_liquid5':'3_3_liquid6',BITE+.01+k*.012,T.x+Math.cos(a-1.57)*S(62),T.y+Math.sin(a-1.57)*S(62),{size:s2,rot:a,layer:'T',fps:26}));
 sp('3_4_last_wave',P.SINK+.12,T.x,T.y+S(80),{size:300,fps:28,layer:'B'});
 sp('3_1_liquid2',P.RIP-.02,T.x,T.y+S(40),{size:220,rot:-1.6,layer:'T'});
 sp('3_1_liquid6',P.ABS,Ac.x,Ac.y-S(30),{size:250,rot:.2,layer:'T'});sp('3_3_liquid5',P.ABS+.03,Ac.x-S(55),Ac.y,{size:160,rot:-1.1,layer:'T'});sp('3_3_liquid5',P.ABS+.03,Ac.x+S(55),Ac.y,{size:160,rot:1.1,flip:-1,layer:'T'});
 for(const im of run.front.querySelectorAll('.afl-souls img'))im.src=T0.img||'';}


const MOUTH={x:335/2,y:300/2},JAW={x:285,y:285};
function whale(g,o){const f=A.shadow[Math.floor(o.t*o.fps+(o.seed||0))%A.shadow.length];if(!f)return;const s=o.w/f.w;g.save();g.translate(o.x,o.y);const a=o.ang;if(Math.cos(a)<0)g.rotate(a-Math.PI);else{g.rotate(a);g.scale(-1,1);}
 g.globalAlpha=o.alpha==null?1:o.alpha;const ox=-MOUTH.x*s,oy=-MOUTH.y*s,W=f.w*s,H=f.h*s;g.filter='blur('+Math.max(4,20*s)+'px)';g.globalAlpha*=.85;g.drawImage(f.H,ox,oy,W,H);g.globalAlpha=o.alpha==null?1:o.alpha;g.filter='none';g.drawImage(f.D,ox,oy,W,H);
 g.globalCompositeOperation='lighter';g.filter='blur('+Math.max(2,4*s)+'px)';g.drawImage(f.G,ox,oy,W,H);g.filter='none';g.globalAlpha*=.75;g.drawImage(f.G,ox,oy,W,H);g.restore();}
function jaw(g,o){const f=A.jaw;if(!f)return;const s=o.w/f.w;g.save();g.translate(o.x,o.y);g.rotate(o.rot||0);g.scale(1,o.sy||1);g.globalAlpha=o.alpha==null?1:o.alpha;const ox=-JAW.x*s,oy=-JAW.y*s,W=f.w*s,H=f.h*s;
 if(o.part!=='glow'){if(o.halo!==false){g.filter='blur(14px)';g.drawImage(f.H,ox,oy,W,H);g.filter='none';}g.drawImage(f.D,ox,oy,W,H);}
 if(o.part!=='body'){g.globalCompositeOperation='lighter';g.filter='blur(6px)';g.drawImage(f.G,ox,oy,W,H);g.filter='none';g.drawImage(f.G,ox,oy,W,H);}g.restore();}
function splash(g,s,t){const k=A.ink[s.key],m=A.man[s.key];if(!k||!m)return;const lt=t-s.t0;if(lt<0)return;const n=m[0],fi=Math.floor(lt*s.fps);if(fi>=n)return;const w=k.w/n,h=k.h,sc=s.size/w;
 g.save();g.translate(s.x,s.y);g.rotate(s.rot);g.scale(sc*s.flip,sc);g.filter='blur(3px)';g.drawImage(k.R,fi*w,0,w,h,-w/2*1.08,-h/2*1.08,w*1.08,h*1.08);g.filter='none';g.drawImage(k.D,fi*w,0,w,h,-w/2,-h/2,w,h);g.restore();}
function pool(g,x,y,r,a,t){if(r<=1||a<=0)return;g.save();g.translate(x,y);g.scale(1,.32);const gr=g.createRadialGradient(0,0,r*.1,0,0,r);gr.addColorStop(0,`rgba(0,0,0,${.78*a})`);gr.addColorStop(.72,`rgba(14,0,6,${.74*a})`);gr.addColorStop(.92,`rgba(120,8,26,${.56*a})`);gr.addColorStop(1,'rgba(120,8,26,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,6.283);g.fill();
 g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const q=(t*.9+k/3)%1;g.strokeStyle=`rgba(255,50,70,${.45*a*(1-q)})`;g.lineWidth=3;g.beginPath();g.arc(0,0,r*(.55+q*.5),0,6.283);g.stroke();}g.restore();}
function speedLines(g,x,y,ang,n,len,a){g.save();g.translate(x,y);g.rotate(ang);for(let k=0;k<n;k++){const o=(k-n/2)*9+Math.sin(k*7.3)*4,l=len*(.5+.5*Math.abs(Math.sin(k*3.1)));g.strokeStyle=k%3?`rgba(12,0,6,${.8*a})`:`rgba(255,50,70,${.7*a})`;g.lineWidth=k%3?3:1.5;g.beginPath();g.moveTo(-60-l,o);g.lineTo(-60,o*.6);g.stroke();}g.restore();}
function emit(x,y,t,ang,n){if(t-run.lastDrop<1/40)return;run.lastDrop=t;for(let k=0;k<n;k++)run.drops.push({x:x+(rnd()-.5)*20,y:y+(rnd()-.5)*14,t,vx:-Math.cos(ang)*70+(rnd()-.5)*60,vy:-Math.sin(ang)*70-20-rnd()*40,r:2+rnd()*3.5});if(run.drops.length>160)run.drops.splice(0,run.drops.length-160);}
const curve=(A,B,C,u)=>{const v=1-u;return {x:v*v*A.x+2*v*u*B.x+u*u*C.x,y:v*v*A.y+2*v*u*B.y+u*u*C.y};};

function frame(){if(!run)return;let alive=false;try{alive=storyAnimating&&storyImpact===run.impact&&storyImpact?.action==='alter';}catch{}
 const rt=(performance.now()-run.t0)/1000*run.speed;if(!alive||rt>TOTAL+.2||!run.arena.isConnected&&!document.querySelector('#viewRoot .story-battle .story-arena')){stop();return;}
 
 const ar=document.querySelector('#viewRoot .story-battle .story-arena');if(ar&&ar!==run.arena){run.arena=ar;const hp=ar.querySelector(':scope>.tcg-hero');if(hp)hp.after(run.back);else ar.prepend(run.back);ar.append(run.front);}
 requestAnimationFrame(frame);if(document.hidden)return;
 const t=remap(rt),st=run.back.getBoundingClientRect(),W=st.width,H=st.height,dpr=run.dpr;if(!W||!H)return;
 const Am=box(CASTER),Tm=box(TARGET);if(!Am||!Tm)return;const K=Tm.w/120;
 if(!run.setup){run.setup=true;run.A0={...Am};run.T0={...Tm};setup(run.A0,run.T0,K);}
 const S=v=>v*K,T=Tm,Ac=Am;
 const cvs=[...run.back.querySelectorAll('.afl-2d'),...run.front.querySelectorAll('.afl-2d')];for(const c of cvs){const w=Math.round(W*dpr),h=Math.round(H*dpr);if(c.width!==w||c.height!==h){c.width=w;c.height=h;}}
 const B=run.back.querySelector('.afl-B').getContext('2d'),F=run.front.querySelector('.afl-F').getContext('2d'),Tg=run.front.querySelector('.afl-T').getContext('2d');
 for(const g of [B,F,Tg]){g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);}
 
 const dk=ease((t-P.UP)/.5)*(1-ease((t-P.END+.9)/.7)),dc=t>P.RIP?Ac:(t>P.LAUNCH?T:Ac);const dEl=run.back.querySelector('.afl-dark');dEl.style.opacity=(dk*.72).toFixed(3);dEl.style.setProperty('--dx',dc.x+'px');dEl.style.setProperty('--dy',dc.y+'px');
 
 const T0=run.T0;
 if(t>P.LAUNCH&&t<P.DIVE+.06){const u0=clamp((t-P.LAUNCH)/(P.DIVE-P.LAUNCH)),u=easeIn(u0)*.85+.15*u0,Sx={x:Ac.x,y:Ac.y-S(80)},C={x:T0.x,y:T0.y+T0.h/2+S(12)},M={x:(Ac.x+T0.x)/2-S(300),y:(Ac.y+T0.y)/2-S(90)};
  const q=curve(Sx,M,C,u),q2=curve(Sx,M,C,Math.max(0,u-.04)),ang=Math.atan2(q.y-q2.y,q.x-q2.x),sz=S(lerp(170,330,Math.sin(Math.min(u,.75)/.75*Math.PI/2))*(1-.7*clamp((u-.88)/.12)));
  speedLines(F,q.x,q.y,ang,9,S(140),clamp((t-P.LAUNCH)/.08));whale(F,{t,fps:16,x:q.x,y:q.y,w:sz,ang});emit(q.x,q.y,t,ang,2);}
 
 const pr=t<P.DIVE?0:S(165)*backOut((t-P.DIVE)/.22)*(1-ease((t-P.ABS-.05)/.45)),pa=clamp((t-P.DIVE)/.06)*(1-clamp((t-P.ABS-.2)/.4));pool(B,T0.x,T0.y+T0.h/2+S(12),pr,pa,t);
 
 if(t>P.DIVE+.1&&t<P.SINK+.6){let y,w,sy=1,al=1;
  if(t<P.RISE){const q=clamp((t-P.DIVE-.1)/(P.RISE-P.DIVE-.1));y=T0.y+S(250)-S(40)*q;w=S(330);jaw(B,{x:T0.x,y,w,alpha:.35*q,part:'glow'});}
  else{if(t<P.CHOMP){const r=backOut((t-P.RISE)/.26);y=lerp(T0.y+S(250),T0.y+S(14),r);w=S(lerp(330,520,clamp(r)));const op=clamp((t-P.OPEN)/(P.CHOMP-P.OPEN));w*=1+.14*easeIO(op)+.02*Math.sin(t*40);}
   else{const c=clamp((t-P.CHOMP)/.06);w=S(520)*1.14*(1-.42*ease(c));sy=1-.25*ease(c);y=T0.y+S(14)-S(18)*ease(c);const s2=clamp((t-P.SINK)/.46);y+=S(380)*easeIn(s2);al=1-clamp((t-P.SINK-.22)/.2);}
   const rot=Math.sin(t*3)*.04;jaw(B,{x:T0.x,y,w,sy,rot,alpha:al,part:'body'});jaw(F,{x:T0.x,y,w,sy,rot,alpha:al,part:'glow'});
    if(t>P.OPEN-.08&&t<=P.CHOMP)jaw(F,{x:T0.x,y,w,sy,rot,alpha:al*.92*clamp((t-P.OPEN+.08)/.14),part:'body',halo:false});
   if(t>P.CHOMP)jaw(F,{x:T0.x,y,w,sy,rot,alpha:al*clamp(1-(t-P.CHOMP-.24)/.25),part:'body',halo:false});}}
  
 if(t>P.CHOMP-.04&&t<P.RIP+.45){const a=clamp((t-P.CHOMP+.04)/.06)*(1-clamp((t-P.RIP-.05)/.4)),r=S(150)*(1+.18*Math.sin(t*38))*(1+.35*clamp((t-P.CHOMP)/.12)),cy=T0.y+S(6);F.save();F.globalCompositeOperation='lighter';
  let gr=F.createRadialGradient(T0.x,cy,0,T0.x,cy,r*1.9);gr.addColorStop(0,`rgba(255,90,200,${.55*a})`);gr.addColorStop(.35,`rgba(255,30,120,${.32*a})`);gr.addColorStop(1,'rgba(255,0,80,0)');F.fillStyle=gr;F.fillRect(T0.x-r*2,cy-r*2,r*4,r*4);
  gr=F.createRadialGradient(T0.x,cy,0,T0.x,cy,r*.55);gr.addColorStop(0,`rgba(255,255,255,${.95*a})`);gr.addColorStop(.4,`rgba(255,160,230,${.7*a})`);gr.addColorStop(1,'rgba(255,60,160,0)');F.fillStyle=gr;F.fillRect(T0.x-r,cy-r,r*2,r*2);F.restore();}
 
 const orb=tt=>{const a=clamp((tt-P.RIP-.22)/(P.ABS-P.RIP-.22)),e=easeIO(a);return {x:lerp(T0.x,Ac.x,e)-Math.sin(a*Math.PI)*S(240),y:lerp(T0.y-S(6),Ac.y-S(10),e)-Math.sin(a*Math.PI)*S(30)};};
 if(t>P.RIP+.15&&t<P.ABS+.08){const o=orb(t),o2=orb(t-.025),ang=Math.atan2(o.y-o2.y,o.x-o2.x);speedLines(Tg,o.x,o.y,ang,7,S(90),.8);
  whale(Tg,{t,fps:16,x:o.x+Math.cos(ang)*S(42),y:o.y+Math.sin(ang)*S(42),w:S(210)*(1-.5*clamp((t-P.ABS+.18)/.25)),ang,alpha:Math.min(clamp((t-P.RIP-.15)/.08),clamp((P.ABS+.08-t)/.08))});emit(o.x,o.y,t,ang,2);
  Tg.save();Tg.globalCompositeOperation='lighter';for(let k=0;k<26;k++){const lt=((t*1.4+k/26)%1),p=orb(t-lt*.32),a=(1-lt)*.85;Tg.fillStyle=`rgba(255,${120-90*lt|0},${70-50*lt|0},${a})`;Tg.beginPath();Tg.arc(p.x+Math.sin(k*12.9+t*9)*S(16)*lt,p.y+Math.cos(k*7.7+t*7)*S(16)*lt+S(8),(1-lt)*4.5+.8,0,6.283);Tg.fill();}Tg.restore();}
 const souls=[...run.front.querySelectorAll('.afl-souls i')];souls.forEach((el,k)=>{const lag=[.08,.04,0][k],tt=t-lag;if(tt<P.RIP||tt>P.ABS+.06){el.style.opacity=0;return;}
  const tear=clamp((tt-P.RIP)/.22),p=tt<P.RIP+.22?{x:T0.x,y:T0.y-S(6)-S(26)*easeIO(tear)}:orb(tt),sc=(tt<P.RIP+.22?lerp(1.72,1,easeIO(tear)):1-.75*easeIn(clamp((tt-P.ABS+.22)/.24)))*K;
  const ry=tt<P.RIP+.22?0:(tt-P.RIP-.22)*620,rz=Math.sin(tt*7)*8,op=(k===2?1:[.35,.55][k])*Math.min(clamp((tt-P.RIP)/.06),clamp((P.ABS+.06-tt)/.08));
  el.style.opacity=op.toFixed(3);el.style.transform=`translate(${(p.x-35).toFixed(1)}px,${(p.y-49).toFixed(1)}px) perspective(500px) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
  if(k===2)el.querySelector('em').style.opacity=(clamp((tt-P.RIP)/.08)*(1-clamp((tt-P.RIP-.35)/.2))).toFixed(3);});
 
 for(const d of run.drops){const lt=t-d.t;if(lt<0||lt>.7)continue;const k=1-lt/.7,x=d.x+d.vx*lt,y=d.y+d.vy*lt+90*lt*lt;Tg.fillStyle=`rgba(255,40,60,${.55*k})`;Tg.beginPath();Tg.arc(x,y,d.r*k+1.6,0,6.283);Tg.fill();Tg.fillStyle=`rgba(10,0,5,${.95*k})`;Tg.beginPath();Tg.arc(x,y,d.r*k,0,6.283);Tg.fill();}
 for(const s of run.splashes)splash(s.layer==='B'?B:s.layer==='T'?Tg:F,s,t);
 
 for(const k in GL)drawGL(GL[k],t,W,H,dpr);
 
 run.arena.style.filter=(rt>=P.CHOMP-.02&&rt<P.CHOMP+.035)?'invert(1) hue-rotate(180deg) contrast(1.4)':'';
 run.front.querySelector('.afl-white').style.opacity=(rt>P.CHOMP+.035&&rt<P.CHOMP+.12)?(.3*(1-(rt-P.CHOMP-.035)/.085)).toFixed(3):'0';
 let sh=0;if(t>P.CHOMP&&t<P.CHOMP+.55)sh=16*(1-(t-P.CHOMP)/.55);if(t>P.RISE&&t<P.RISE+.15)sh=Math.max(sh,8*(1-(t-P.RISE)/.15));if(t>P.DIVE&&t<P.DIVE+.12)sh=Math.max(sh,5);if(t>P.DIVE&&t<P.RISE)sh=Math.max(sh,1.5);if(t>P.ABS&&t<P.ABS+.25)sh=Math.max(sh,6*(1-(t-P.ABS)/.25));
  {const tb=run.arena.querySelector(TARGET);if(tb&&run.impact?.alterStolen){const g=Math.max(0,Math.min(1,(t-P.RIP)/.5));tb.style.setProperty('filter',t<P.RIP?'none':`grayscale(${g.toFixed(2)}) brightness(${(1-.45*g).toFixed(2)}) contrast(${(1+.1*g).toFixed(2)})`,'important');}} {const zm=ease(clamp((t-P.RISE)/.35))*(1-ease(clamp((t-P.SINK)/.5)));if(zm>0){run.arena.style.transformOrigin=`${T0.x.toFixed(0)}px ${T0.y.toFixed(0)}px`;run.arena.style.scale=(1+.07*zm).toFixed(4);}else run.arena.style.scale='';}run.arena.style.translate=sh?`${(Math.sin(t*97)*sh*K*.8).toFixed(1)}px ${(Math.cos(t*71)*sh*K*.8).toFixed(1)}px`:'';}


window.afoLevOn=()=>A.ready&&!A.failed&&!reduced();
window.afoLevMs=()=>afoLevOn()?Math.round(TOTAL*1000):3600;
const before=positionStoryEffects;
positionStoryEffects=function(){const res=before.apply(this,arguments);try{
 if(!A.ready&&!A.failed&&document.querySelector('#viewRoot .story-battle .alter-skill'))preload();
 if(document.querySelector('#viewRoot .story-battle .alter-skill'))prepareSfx();
 if(storyAnimating&&storyImpact?.action==='alter'&&!run&&storyImpact._afl!==true){storyImpact._afl=true;if(A.ready)start(storyImpact);}
}catch(e){console.warn('[afo-lev]',e);}return res;};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"afo-leviathan.js");}
/* garou-cosmic.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
const BASE='assets/garou-cos/',RUNTIME='assets/vfx/spine-webgl-3.8.js';
const T_STOP=.4,T_WARP=1.0,T_CINE=1.35,CINE_D=2.55,T_BACK=4.0,T_SPH=4.1,T_SLASH=4.65,T_FLASH=4.9,T_AFTER=5.45,T_DOM1=6.2,TOTAL=6.9;
const cg=lt=>lt<.42?lt:lt<.78?.42+(lt-.42)*1.9:1.1+(lt-.78),CUT0=1.28,CUT1=1.72;
const CINE=['kayron_1064_skill_x_eff_b_ph1','kayron_1064_skill_x_eff_b_ph2','kayron_1064_skill_x_eff_b_ph3_2','kayron_1064_skill_x_eff_b_ph3_7','kayron_1064_skill_x_eff_b_ph3_8','kayron_1064_skill_x_eff_b_ph4_2','kayron_1064_skill_x_eff_b_ph4_3','kayron_1064_skill_x_eff_f1','kayron_1064_skill_x_screen_ph1','kayron_1064_skill_x_self_eff_b','kayron_1064_skill_x_self_eff_f1','kayron_1064_skill_x_self_eff_f3','kayron_1064_skill_x_self_eff_f4'];
const EARTH=/ph3_|screen_ph1/,HOLE=/ph4_/;
const LAYERS={F:['kayron_1064_ug_self2','kayron_1064_strong_attack_ready','kayron_1064_ug_f_2','kayron_1064_ug_target_4','kayron_1064_unique_all_attack_ready_target_f','kayron_1064_unique_debuff_ready_target_f','kayron_1064_attack_play2_target_f','kayron_1064_strong_attack_play_target_f','kayron_1064_unique_all_attack_play_screen'],
 B:['kayron_1064_strong_attack_play_target_b_ground'],C:CINE.filter(n=>!HOLE.test(n)),C2:CINE.filter(n=>HOLE.test(n))};
const ALL=[...new Set(Object.values(LAYERS).flat())];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=x=>1-Math.pow(1-clamp(x),3),easeIn=x=>Math.pow(clamp(x),3),backOut=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);},Vv=(v,t)=>typeof v==='function'?v(t):v;
const reduced=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.dataset.motion==='off';}catch{return false;}};
const low=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}};

const A={ready:false,loading:null,failed:false,meas:{},raw:{},sfx:null,sfxLoading:null};
const img=src=>new Promise((ok,ko)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=ko;i.src=src;});
function preload(){if(A.ready||A.loading||A.failed)return A.loading;
 const rt=window.spine?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src=RUNTIME;s.async=true;s.onload=ok;s.onerror=ko;document.head.appendChild(s);});
 A.loading=Promise.all([rt,fetch(BASE+'meas.json').then(r=>r.json()).then(m=>A.meas=m),...ALL.map(n=>{const dir=BASE+'fx/'+n+'/';return Promise.all([fetch(dir+n+'.atlas').then(x=>x.text()),fetch(dir+n+'.json').then(x=>x.json())]).then(async([at,js])=>{const pages=at.split(/\r?\n/).map(s=>s.trim()).filter(s=>/\.(png|webp)$/i.test(s)),imgs={};await Promise.all(pages.map(async p=>{imgs[p]=await img(dir+p);}));A.raw[n]={at,js,imgs};});})])
 .then(()=>{A.ready=true;}).catch(e=>{console.warn('[garou-cos]',e);A.failed=true;}).finally(()=>{A.loading=null;});return A.loading;}
function prepareSfx(){if(A.sfx||A.sfxLoading)return;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return;A.sfxLoading=fetch(BASE+'sfx.mp3').then(r=>r.arrayBuffer()).then(d=>ctx.decodeAudioData(d)).then(b=>A.sfx=b).catch(()=>{}).finally(()=>{A.sfxLoading=null;});}
function playSfx(speed){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx||!A.sfx||!state?.sound)return;try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=A.sfx;s.playbackRate.value=speed;g.gain.value=.9;s.connect(g);g.connect(ctx.destination);s.start(ctx.currentTime+.01);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}}


const GL={};
function mkR(name){const c=document.createElement('canvas');c.className='gco-gl gco-'+name;const sp=window.spine,ctx=new sp.webgl.ManagedWebGLRenderingContext(c,{alpha:true,premultipliedAlpha:true,antialias:false}),gl=ctx.gl,R=new sp.webgl.SceneRenderer(c,ctx);
 const blend=b=>{if(b.dstBlend===gl.ONE)gl.blendFuncSeparate(b.srcBlend,gl.ONE,gl.ZERO,gl.ONE);else gl.blendFuncSeparate(b.srcBlend,b.dstBlend,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);};
 const B=R.batcher,ob=B.begin.bind(B);B.begin=function(s){ob(s);blend(this);};B.setBlendMode=function(s,d){this.srcBlend=s;this.dstBlend=d;if(this.isDrawing){this.flush();blend(this);}};
 const r={cv:c,sp,ctx,gl,R,data:{},list:[]};for(const n of LAYERS[name]){const q=A.raw[n];if(!q)continue;try{const atlas=new sp.TextureAtlas(q.at,p=>new sp.webgl.GLTexture(ctx,q.imgs[p]));r.data[n]=new sp.SkeletonJson(new sp.AtlasAttachmentLoader(atlas)).readSkeletonData(q.js);}catch(e){console.warn('[garou-cos]',n,e);}}return r;}
function fx(layer,name,o){const r=GL[layer],sd=r?.data[name];if(!sd)return;const anim=sd.animations[0].name;const m=o.raw?null:A.meas[name+'|'+anim+'|0'];if(!o.raw&&!m)return;
 const e=Object.assign({speed:1,alpha:1,loop:false,rot:0},o,{anim,m,ad:sd.findAnimation(anim).duration,sk:new r.sp.Skeleton(sd)});e.st=new r.sp.AnimationState(new r.sp.AnimationStateData(sd));if(e.t1==null)e.t1=e.loop?1e9:e.t0+e.ad/e.speed;r.list.push(e);}
function drawGL(r,t,W,H,dpr){const {gl,R}=r;const w=Math.round(W*dpr),h=Math.round(H*dpr);if(r.cv.width!==w||r.cv.height!==h){r.cv.width=w;r.cv.height=h;}gl.viewport(0,0,w,h);const c=R.camera;c.position.x=W/2;c.position.y=H/2;c.viewportWidth=W;c.viewportHeight=H;c.update();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 let any=false;for(const e of r.list){if(t<e.t0||t>e.t1)continue;const lt=t-e.t0;let at=e.tmap?e.tmap(lt):lt*e.speed;if(e.loop)at%=e.ad;else if(at>e.ad)continue;if(!any){R.begin();any=true;}const sk=e.sk;sk.setToSetupPose();e.st.clearTracks();e.st.setAnimation(0,e.anim,false);e.st.update(at);e.st.apply(sk);
  const k=e.raw?Vv(e.k,t):Vv(e.size,t)/e.m.size,rot=Vv(e.rot,t),rad=rot*Math.PI/180;sk.scaleX=sk.scaleY=k;const ox=e.raw?0:e.m.cx*k,oy=e.raw?0:e.m.cy*k;sk.x=Vv(e.x,t)-(ox*Math.cos(rad)-oy*Math.sin(rad));sk.y=(H-Vv(e.y,t))-(ox*Math.sin(rad)+oy*Math.cos(rad));
  sk.getRootBone().rotation=rot;sk.color.set(1,1,1,clamp(Vv(e.alpha,t)));sk.updateWorldTransform();R.drawSkeleton(sk,false);}
 if(any)R.end();}


let run=null;const CASTER='.story-fighter.uses-cosmic>button',FOES='.story-fighter[data-fighter-side=enemy]>button';
function start(impact){if(!A.ready||run||reduced())return false;const arena=document.querySelector('#viewRoot .story-battle .story-arena');if(!arena)return false;
 try{if(!GL.F)for(const k of Object.keys(LAYERS))GL[k]=mkR(k);}catch(e){console.warn('[garou-cos]',e);A.failed=true;return false;}for(const k in GL)GL[k].list.length=0;
 const back=document.createElement('div');back.className='gco-stage gco-back';back.innerHTML='<canvas class="gco-space"></canvas>';back.append(GL.B.cv);
 const front=document.createElement('div');front.className='gco-stage gco-front';front.append(GL.F.cv);
 front.insertAdjacentHTML('beforeend','<div class="gco-cine"></div><div class="gco-bubble"><small>宇宙的恐怖</small><b>COSMIC</b><b>FEAR</b></div><div class="gco-cut"><div class="strip s1"><img alt=""></div><div class="strip s2"><img alt=""></div><div class="jp">宇宙斬</div><div class="ti">COUPE COSMIQUE</div></div><b class="gco-white"></b><div class="gco-tags"></div>');
 const cine=front.querySelector('.gco-cine');cine.append(GL.C.cv,GL.C2.cv);cine.insertAdjacentHTML('beforeend','<b class="gco-warp"></b>');
 const hp=arena.querySelector(':scope>.tcg-hero');if(hp)hp.after(back);else arena.prepend(back);arena.append(front);
 const speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
 run={impact,arena,back,front,t0:performance.now(),speed,setup:false,last:{},dpr:low()?1:Math.min(1.25,devicePixelRatio||1),seed:11};
 run.stars=[...Array(320)].map(()=>({x:rnd(),y:rnd(),r:rnd()*1.5+.2,tw:rnd()*6,c:rnd()<.2?'#d9b8ff':'#fff'}));
 document.body.classList.add('gco-on');playSfx(speed);requestAnimationFrame(frame);return true;}
const rnd=()=>(run.seed=(run.seed*16807)%2147483647)/2147483647;
function stop(){if(!run)return;const r=run;run=null;r.back.remove();r.front.remove();Object.assign(r.arena.style,{translate:'',filter:'',scale:'',transformOrigin:''});
 for(const b of r.arena.querySelectorAll('.story-fighter>button')){b.style.translate='';b.style.filter='';b.style.scale='';}document.body.classList.remove('gco-on','gco-cine');for(const k in GL)GL[k].list.length=0;}
function rect(el,st){const b=el.getBoundingClientRect();return {x:b.left+b.width/2-st.left,y:b.top+b.height/2-st.top,w:b.width,h:b.height,bottom:b.bottom-st.top};}

function setup(G,F,K,W,H){const S=v=>v*K,gp=()=>run.gp||G,fp=i=>run.fp?.[i]||F[i],CK=1.12*Math.max(W/1920,H/1080),cu=lt=>clamp((cg(lt)-CUT0)/(CUT1-CUT0)),fade=t=>clamp((T_CINE+CINE_D-t)/.12);
 run.cu=cu;
 fx('F','kayron_1064_ug_self2',{t0:T_STOP+.1,t1:T_CINE+.1,loop:true,x:()=>gp().x+S(10),y:()=>gp().y-S(20),size:S(300)});
 fx('F','kayron_1064_strong_attack_ready',{t0:T_STOP+.3,x:()=>gp().x+S(60),y:()=>gp().y-S(40),size:S(260)});
 fx('F','kayron_1064_ug_f_2',{t0:T_WARP-.45,raw:true,x:W/2,y:H/2,k:CK});
 fx('F','kayron_1064_ug_target_4',{t0:T_WARP,x:()=>gp().x,y:()=>gp().y,size:S(900)});
 for(const n of CINE){if(EARTH.test(n))fx('C',n,{t0:T_CINE,t1:T_CINE+CINE_D,raw:true,x:W/2,y:H/2,tmap:lt=>Math.min(cg(lt),1.38),k:CK,alpha:t=>fade(t)*(1-clamp((cu(t-T_CINE)-.45)/.4))});
  else if(HOLE.test(n))fx('C2',n,{t0:T_CINE,t1:T_CINE+CINE_D,raw:true,x:W/2,y:H/2,tmap:lt=>Math.max(cg(lt)+.2,1.7),k:CK,alpha:t=>fade(t)*clamp((cu(t-T_CINE)-.3)/.3)});
  else fx('C',n,{t0:T_CINE,t1:T_CINE+CINE_D,raw:true,x:W/2,y:H/2,tmap:cg,k:CK,alpha:fade});}
 const s=S(.8);
 F.forEach((_,i)=>{const d=i*.07;
  fx('F','kayron_1064_unique_all_attack_ready_target_f',{t0:T_SPH+d,t1:T_FLASH+.05,x:()=>fp(i).x,y:()=>fp(i).y+S(10),size:380*s,alpha:t=>clamp((T_FLASH+.05-t)/.08)});
  fx('F','kayron_1064_unique_debuff_ready_target_f',{t0:T_SPH+.1+d,x:()=>fp(i).x,y:()=>fp(i).bottom,size:260*s});
  fx('F','kayron_1064_attack_play2_target_f',{t0:T_SLASH+d*.6,x:()=>fp(i).x,y:()=>fp(i).y,size:380*s,rot:-25+i*20});
  fx('F','kayron_1064_strong_attack_play_target_f',{t0:T_SLASH+.05+d,x:()=>fp(i).x,y:()=>fp(i).y,size:520*s,rot:i*35});
  fx('F','kayron_1064_ug_target_4',{t0:T_FLASH+.15+d,x:()=>fp(i).x,y:()=>fp(i).y,size:420*s});
  fx('B','kayron_1064_strong_attack_play_target_b_ground',{t0:T_SLASH+d,x:()=>fp(i).x,y:()=>fp(i).bottom,size:380*s});});
 fx('F','kayron_1064_unique_all_attack_play_screen',{t0:T_FLASH-1.55,raw:true,x:W/2,y:H/2,k:CK,alpha:t=>clamp((T_AFTER+.5-t)/.4)});
 
 const src=run.arena.querySelector(CASTER+' img')?.getAttribute('src')||'';for(const im of run.front.querySelectorAll('.gco-cut img'))im.src=src;
 const st=run.impact?.cosmicStunned||[];const tags=run.front.querySelector('.gco-tags');run.tags=F.map((_,i)=>{const e=document.createElement('i');e.textContent='✦ PEUR COSMIQUE · 1T';e.hidden=!st.includes(i);tags.appendChild(e);return e;});}

function frame(){if(!run)return;let alive=false;try{alive=storyAnimating&&storyImpact===run.impact&&storyImpact?.action==='cosmic';}catch{}
 const t=(performance.now()-run.t0)/1000*run.speed;if(!alive||t>TOTAL+.2){stop();return;}
 const ar=document.querySelector('#viewRoot .story-battle .story-arena');if(ar&&ar!==run.arena){run.arena=ar;const hp=ar.querySelector(':scope>.tcg-hero');if(hp)hp.after(run.back);else ar.prepend(run.back);ar.append(run.front);}
 requestAnimationFrame(frame);if(document.hidden)return;
 const st=run.back.getBoundingClientRect(),W=st.width,H=st.height,dpr=run.dpr;if(!W||!H)return;
 const gb=run.arena.querySelector(CASTER),fb=[...run.arena.querySelectorAll(FOES)];if(gb)run.gp=rect(gb,st);if(fb.length)run.fp=fb.map(b=>rect(b,st));if(!run.gp||!run.fp)return;
 const K=run.gp.w/120;if(!run.setup){run.setup=true;setup({...run.gp},run.fp.map(p=>({...p})),K,W,H);}
 const cu=run.cu,S=v=>v*K;
 
 const stopK=clamp((t-T_STOP)/.25)*(1-clamp((t-T_DOM1)/.5));
 for(const b of fb){b.style.filter=stopK>0?`grayscale(${(stopK*.85).toFixed(3)}) brightness(${(1-.25*stopK).toFixed(3)})`:'';}
 const sp=run.back.querySelector('.gco-space');if(sp.width!==Math.round(W*dpr)||sp.height!==Math.round(H*dpr)){sp.width=Math.round(W*dpr);sp.height=Math.round(H*dpr);}const g=sp.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
 const open=ease((t-T_STOP)/.7)*(1-ease((t-T_DOM1)/.6));if(open>0){g.save();g.beginPath();g.arc(run.gp.x,run.gp.y,open*Math.hypot(W,H),0,6.283);g.clip();const gr=g.createRadialGradient(W/2,H/2,50,W/2,H/2,Math.max(W,H)*.7);gr.addColorStop(0,'#1b0b33');gr.addColorStop(1,'#05020b');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.globalCompositeOperation='lighter';for(const s of run.stars){g.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+s.tw));g.fillStyle=s.c;g.beginPath();g.arc(s.x*W,s.y*H,s.r,0,6.283);g.fill();}g.restore();}
 
 if(gb){const r=ease((t-T_STOP)/.5)*(1-ease((t-T_DOM1)/.6)),a=clamp((t-T_SLASH+.25)/.2),bk=clamp((t-T_FLASH-.2)/.35),go=t>T_SLASH-.25&&t<T_FLASH+.6?easeIn(a)*(1-ease(bk)):0;gb.style.translate=`0 ${(-S(26)*r-S(70)*go).toFixed(1)}px`;gb.style.scale=(1+.1*r+.06*go).toFixed(3);}
 
 fb.forEach((b,i)=>{const h=t-T_SLASH-i*.05;const k2=h>0&&h<1.2?Math.exp(-h*3.5)*Math.sin(h*50):0;b.style.translate=k2?`${(k2*S(20)).toFixed(1)}px 0`:'';});
 
 {const b=run.front.querySelector('.gco-bubble'),q=t-T_STOP-.1;if(q>0&&q<.95){b.style.opacity=Math.min(clamp(q/.06),clamp((.95-q)/.12)).toFixed(3);b.style.transform=`translate(${(run.gp.x-10).toFixed(0)}px,${(run.gp.y-run.gp.h*.5-150).toFixed(0)}px) scale(${backOut(q/.22).toFixed(3)}) rotate(${(3+Math.sin(q*45)*1.5*(1-clamp(q/.3))).toFixed(2)}deg)`;}else b.style.opacity=0;}
 
 {const c=run.front.querySelector('.gco-cut'),q=t-T_CINE-1.83,d=.85;if(q>0&&q<d){c.style.opacity=Math.min(clamp(q/.06),clamp((d-q)/.12)).toFixed(3);const sl=ease(q/.2);
   c.querySelector('.s1').style.transform=`rotate(-4deg) translateX(${((1-sl)*-W*1.2+q*-30).toFixed(0)}px)`;c.querySelector('.s2').style.transform=`rotate(-4deg) translateX(${((1-sl)*W*1.2+q*30).toFixed(0)}px)`;
   c.querySelector('.ti').style.transform=`scale(${(1+.5*(1-backOut((q-.12)/.25))).toFixed(3)})`;c.querySelector('.ti').style.opacity=clamp((q-.12)/.08);c.querySelector('.jp').style.opacity=clamp((q-.08)/.1);}else c.style.opacity=0;}
 
 const inCine=t>=T_CINE&&t<T_BACK,cine=run.front.querySelector('.gco-cine');cine.classList.toggle('on',inCine);document.body.classList.toggle('gco-cine',inCine);
 {const u0=t>T_CINE&&t<T_CINE+CINE_D?cu(t-T_CINE):0,v=ease(clamp((u0-.3)/.7));GL.C.cv.style.transform=u0>0&&u0<1?`scale(${(1+.9*easeIn(u0)).toFixed(3)}) rotate(${(14*easeIn(u0)).toFixed(1)}deg)`:'';GL.C2.cv.style.transform=`scale(${(.25+.75*v).toFixed(3)}) rotate(${(-60*(1-v)).toFixed(1)}deg)`;
  const w=cine.querySelector('.gco-warp'),a=Math.sin(Math.PI*clamp((u0-.15)/.7));w.style.opacity=(a*.9).toFixed(3);w.style.transform=`scale(${(1.6-.7*u0).toFixed(3)}) rotate(${(u0*-40).toFixed(1)}deg)`;}
 run.front.querySelector('.gco-white').style.opacity=Math.max(t>T_BACK-.06&&t<T_BACK+.3?1-clamp((t-T_BACK)/.3):0,t>T_FLASH&&t<T_FLASH+.35?.85*(1-clamp((t-T_FLASH)/.35)):0).toFixed(3);
 run.tags.forEach((e,i)=>{const lt=t-T_AFTER-.45-i*.08,p=run.fp[i];if(!p||lt<0){e.style.opacity=0;return;}e.style.opacity=clamp(lt/.2).toFixed(3);e.style.transform=`translate(${(p.x).toFixed(0)}px,${(p.bottom+S(26)).toFixed(0)}px) translateX(-50%)`;});
 
 let sh=0;if(t>T_SLASH&&t<T_AFTER+.3)sh=12*(1-clamp((t-T_SLASH)/1.1));run.arena.style.translate=sh?`${(Math.sin(t*97)*sh*K*.8).toFixed(1)}px ${(Math.cos(t*71)*sh*K*.8).toFixed(1)}px`:'';
 const push=ease((t-T_SPH)/.5)*(1-ease((t-T_AFTER)/.8)),row=run.fp.reduce((a,p)=>({x:a.x+p.x/run.fp.length,y:a.y+p.y/run.fp.length}),{x:0,y:0});
 run.arena.style.transformOrigin=`${row.x.toFixed(0)}px ${row.y.toFixed(0)}px`;run.arena.style.scale=push>0?(1+.06*push).toFixed(4):'';
 run.arena.style.filter=((t>=T_SLASH&&t<T_SLASH+.07)||(t>=T_FLASH+.35&&t<T_FLASH+.42))?'invert(1) hue-rotate(180deg) contrast(1.4)':'';
 for(const k in GL)drawGL(GL[k],t,W,H,dpr);}

window.garouCosmicOn=()=>A.ready&&!A.failed&&!reduced();
window.garouCosmicMs=()=>garouCosmicOn()?Math.round(TOTAL*1000):5200;
const before=positionStoryEffects;
positionStoryEffects=function(){const res=before.apply(this,arguments);try{
  const has=document.querySelector('#viewRoot .story-battle .cosmic-skill')||[...document.querySelectorAll('#viewRoot .story-battle .story-fighter strong')].some(e=>/garou/i.test(e.textContent||'')&&/cosmi/i.test(e.textContent||''))||storyImpact?.action==='cosmic';
 if(has&&!A.ready&&!A.failed)preload();if(has)prepareSfx();
 if(storyAnimating&&storyImpact?.action==='cosmic'&&!run&&storyImpact._gco!==true){storyImpact._gco=true;const imp=storyImpact;if(A.ready)start(imp);else if(!A.failed)Promise.resolve(preload()).then(()=>{if(A.ready&&!run&&storyAnimating&&storyImpact===imp)start(imp);}).catch(()=>{});}
}catch(e){console.warn('[garou-cos]',e);}return res;};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"garou-cosmic.js");}
/* pk-kit.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{


{const P=globalThis.CanvasRenderingContext2D?.prototype,draw=P?.drawImage;if(draw&&!draw.__yuroSafe){P.drawImage=function(im){if(im&&im instanceof HTMLImageElement&&im.complete&&!im.naturalWidth)return;return draw.apply(this,arguments);};P.drawImage.__yuroSafe=true;}}
const RUNTIME='assets/vfx/spine-webgl-3.8.js',BASE='assets/pk/fx/';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=x=>1-Math.pow(1-clamp(x),3),easeIn=x=>Math.pow(clamp(x),3),easeIO=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;},
 backOut=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);},lerp=(a,b,t)=>a+(b-a)*t,win=(t,a,b)=>clamp((t-a)/(b-a)),bump=(t,a,b,c,d)=>Math.min(win(t,a,b),1-win(t,c,d)),V=(v,t)=>typeof v==='function'?v(t):v;
const RAW={},LOAD={};
const img=src=>new Promise((ok,ko)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=ko;i.src=src;});
function runtime(){return window.spine?Promise.resolve():(LOAD.__rt||(LOAD.__rt=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=RUNTIME;s.onload=ok;s.onerror=ko;document.head.appendChild(s);})));}
function loadFx(n){if(RAW[n])return Promise.resolve();if(LOAD[n])return LOAD[n];const dir=BASE+n+'/';
 return LOAD[n]=Promise.all([fetch(dir+n+'.atlas?v=2311').then(r=>r.text()),fetch(dir+n+'.json?v=2311').then(r=>r.json())]).then(async([at,js])=>{const pages=at.split(/\r?\n/).map(s=>s.trim()).filter(s=>/\.(png|webp)$/i.test(s)),imgs={};await Promise.all(pages.map(async p=>{imgs[p]=await img(dir+p+'?v=2311');}));RAW[n]={at,js,imgs};});}
const DEFS={};


function loadSfx(d){if(!d.sfx)return null;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;
 const get=url=>fetch(url).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b));
 if(typeof d.sfx==='string'){if(d.sfxBuf)return Promise.resolve(d.sfxBuf);return d.sfxP||(d.sfxP=get(d.sfx).then(b=>d.sfxBuf=b).catch(()=>null).finally(()=>{d.sfxP=null;}));}
 d.sfxBufs=d.sfxBufs||{};d.sfxPs=d.sfxPs||{};const ps=[];for(const [key,url] of Object.entries(d.sfx)){if(d.sfxBufs[key])continue;ps.push(d.sfxPs[key]||(d.sfxPs[key]=get(url).then(b=>d.sfxBufs[key]=b).catch(()=>null).finally(()=>{delete d.sfxPs[key];})));}return Promise.all(ps);}
function preload(d){loadSfx(d);if(d.ready||d.loading||d.failed)return;
 d.loading=runtime().then(()=>Promise.all([...d.fx.map(loadFx),...(d.images||[]).map(async s=>{d.img=d.img||{};d.img[s]=await img(s);})])).then(()=>{d.ready=true;warm(d);try{tryStart();}catch{}}).catch(e=>{console.warn('[pk]',e);d.failed=true;}).finally(()=>{d.loading=null;});}




const LAYERS=['F','B','H','G'],idle=f=>(window.requestIdleCallback||(g=>setTimeout(g,200)))(f,{timeout:800});
function glOk(g){return !!g&&LAYERS.every(L=>g[L]&&(g[L].stub||(g[L].pool===POOL[L]&&!(g[L].gl.isContextLost&&g[L].gl.isContextLost()))));}
function warm(d){const g={};let i=0;const go=()=>{if(glOk(d.GL)||d.failed)return;if(run){setTimeout(()=>idle(go),300);return;}try{g[LAYERS[i]]=mkR(d,LAYERS[i]);}catch(e){return;}if(++i<LAYERS.length){idle(go);return;}d.GL=g;const R=d.GL.F,jobs=[];
 for(const n in R.data)for(const a of R.data[n].animations)jobs.push([n,a.name]);
  
 const step=()=>{if(run){setTimeout(step,200);return;}const t0=performance.now();while(jobs.length&&performance.now()-t0<6){const [n,a]=jobs.shift();try{measure(R,n,a);}catch(e){}}if(jobs.length)setTimeout(step,24);};setTimeout(step,40);};
 idle(go);}
 
const ACT={};const pick=imp=>{const L=imp&&ACT[imp.action];if(!L)return null;return L.find(d=>d.when&&d.when(imp))||L.find(d=>!d.when)||null;};
 
 window.pkHas=imp=>{const d=pick(imp);return !!(d&&(!d.when||d.when(imp)));};
window.pkCounterInside=imp=>{const d=pick(imp);return !!(d&&d.counterInside&&V(d.counterInside,imp));};
 
window.pkMs=imp=>{const d=pick(imp);return d&&!d.failed&&(!d.when||d.when(imp))?Math.round((V(d.total,imp))*1000):0;};
window.pkWaiting=imp=>{if(run)return false;const d=pick(imp);return !!(d&&!d.failed&&!d.ready&&(!d.when||d.when(imp)));};



const POOL={};
function poolLayer(L){const p=POOL[L];if(p&&!(p.gl.isContextLost&&p.gl.isContextLost()))return p;
 const c=document.createElement('canvas');c.className='pk-gl';const sp=window.spine,ctx=new sp.webgl.ManagedWebGLRenderingContext(c,{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true}),gl=ctx.gl,R=new sp.webgl.SceneRenderer(c,ctx);
 const blend=b=>{if(b.dstBlend===gl.ONE)gl.blendFuncSeparate(b.srcBlend,gl.ONE,gl.ZERO,gl.ONE);else gl.blendFuncSeparate(b.srcBlend,b.dstBlend,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);};
 const B=R.batcher,ob=B.begin.bind(B);B.begin=function(s){ob(s);blend(this);};B.setBlendMode=function(s,dd){this.srcBlend=s;this.dstBlend=dd;if(this.isDrawing){this.flush();blend(this);}};
 return POOL[L]={cv:c,sp,ctx,gl,R,data:{}};}
function mkR(d,L='F'){ if(!d.fx||!d.fx.length){const c=document.createElement('canvas');c.className='pk-gl';c.style.display='none';return {cv:c,stub:true,data:{},meas:d.meas||(d.meas={}),list:[]};}
 const P=poolLayer(L),{sp,ctx}=P,r={cv:P.cv,sp,ctx,gl:P.gl,R:P.R,pool:P,data:{},meas:d.meas||(d.meas={}),list:[]};
 for(const n of d.fx){if(!P.data[n]){const q=RAW[n];if(!q)continue;try{const atlas=new sp.TextureAtlas(q.at,p=>new sp.webgl.GLTexture(ctx,q.imgs[p]));P.data[n]=new sp.SkeletonJson(new sp.AtlasAttachmentLoader(atlas)).readSkeletonData(q.js);}catch(e){console.warn('[pk]',n,e);}}if(P.data[n])r.data[n]=P.data[n];}return r;}
function measure(r,name,anim){const key=name+'|'+anim;if(r.meas[key])return r.meas[key];const {sp,gl,R}=r,sd=r.data[name],sk=new sp.Skeleton(sd),st=new sp.AnimationState(new sp.AnimationStateData(sd)),a=sd.findAnimation(anim),ad=a?a.duration:1;
 const ts=[0,1,2,3,4,5,6,7].map(i=>ad*(i+.5)/8),pose=t=>{sk.setToSetupPose();st.clearTracks();st.setAnimation(0,anim,false);st.update(t);st.apply(sk);sk.x=sk.y=0;sk.scaleX=sk.scaleY=1;sk.updateWorldTransform();};
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const t of ts){pose(t);const o=new sp.Vector2(),z=new sp.Vector2();sk.getBounds(o,z,[]);if(z.x>0&&isFinite(o.x)){x0=Math.min(x0,o.x);y0=Math.min(y0,o.y);x1=Math.max(x1,o.x+z.x);y1=Math.max(y1,o.y+z.y);}}
 if(x0>x1){x0=y0=-100;x1=y1=100;}const S=Math.max(x1-x0,y1-y0)*1.02,cx=(x0+x1)/2,cy=(y0+y1)/2,N=96,acc=new Float32Array(N*N),px=new Uint8Array(N*N*4);
 gl.viewport(0,0,N,N);const c=R.camera;c.position.x=cx;c.position.y=cy;c.viewportWidth=c.viewportHeight=S;c.update();
 for(const t of ts){pose(t);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);R.begin();R.drawSkeleton(sk,false);R.end();gl.readPixels(0,0,N,N,gl.RGBA,gl.UNSIGNED_BYTE,px);for(let i=0;i<N*N;i++)acc[i]+=px[i*4]+px[i*4+1]+px[i*4+2];}
 let tot=0,sx=0,sy=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=acc[y*N+x];tot+=v;sx+=v*x;sy+=v*y;}if(!tot)return r.meas[key]={cx,cy,size:S,ad};
 const mx=sx/tot,my=sy/tot,ds=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=acc[y*N+x];if(v)ds.push([Math.hypot(x-mx,y-my),v]);}ds.sort((p,q)=>p[0]-q[0]);let s=0,rad=1;for(const [dd,v] of ds){s+=v;if(s>=tot*.9){rad=dd;break;}}
 const k=S/N;return r.meas[key]={cx:cx-S/2+mx*k,cy:cy-S/2+my*k,size:Math.max(8,rad*2*k),ad};}


function drawGL(r,t,W,H,dpr){if(r.stub)return;if(r.gl.isContextLost&&r.gl.isContextLost()){r.cv.style.display='none';return;}
 if(!r.list.some(e=>t>=e.t0&&t<=e.t1)){if(r.cv.style.display!=='none')r.cv.style.display='none';return;}if(r.cv.style.display)r.cv.style.display='';const {gl,R}=r;const w=Math.round(W*dpr),h=Math.round(H*dpr);if(r.cv.width!==w||r.cv.height!==h){r.cv.width=w;r.cv.height=h;}gl.viewport(0,0,w,h);const c=R.camera;c.position.x=W/2;c.position.y=H/2;c.viewportWidth=W;c.viewportHeight=H;c.update();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 let any=false;for(const e of r.list){if(t<e.t0||t>e.t1)continue;const lt=t-e.t0;let at=e.tmap?e.tmap(lt):lt*e.speed+e.off;if(e.loop)at%=e.ad;else if(at>e.ad&&!e.hold)continue;else if(at>e.ad)at=e.ad-.001;if(!any){R.begin();any=true;}
  const sk=e.sk;sk.setToSetupPose();e.st.clearTracks();e.st.setAnimation(0,e.anim,false);e.st.update(Math.max(0,at));e.st.apply(sk);
  const k=V(e.size,t)/e.m.size,rot=V(e.rot,t)||0,rad=rot*Math.PI/180,fx=e.flip?-1:1,sy=V(e.sy,t)||1;sk.scaleX=k*fx;sk.scaleY=k*sy;const ox=e.m.cx*k*fx,oy=e.m.cy*k*sy;
  sk.x=V(e.x,t)-(ox*Math.cos(rad)-oy*Math.sin(rad));sk.y=(H-V(e.y,t))-(ox*Math.sin(rad)+oy*Math.cos(rad));sk.getRootBone().rotation=rot*fx;
  const a=clamp(V(e.alpha,t)*clamp(e.fi?lt/e.fi:1)*clamp(e.fo?(e.t1-t)/e.fo:1));if(e.tint){const c2=e.tint;sk.color.set(c2[0],c2[1],c2[2],a);}else sk.color.set(1,1,1,a);sk.updateWorldTransform();R.drawSkeleton(sk,false);}
 if(any)R.end();}

let run=null;
const noKanji=s=>String(s||'').replace(/[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef「」『』・]+(\s*[·:]\s*)?/g,'').replace(/^\s*[—·-]\s*|\s*[—·-]\s*$/g,'').replace(/\s{3,}/g,'  ').trim();
function rect(el,st){const b=el.getBoundingClientRect();return {el,x:b.left+b.width/2-st.left,y:b.top+b.height/2-st.top,w:b.width,h:b.height,top:b.top-st.top,bottom:b.bottom-st.top};}
function start(d,imp){const arena=document.querySelector('#viewRoot .story-battle .story-arena');if(!arena)return;
 try{if(!glOk(d.GL))d.GL={B:mkR(d,'B'),H:mkR(d,'H'),F:mkR(d,'F'),G:mkR(d,'G')};}catch(e){console.warn('[pk]',e);d.failed=true;return;}for(const k in d.GL)d.GL[k].list.length=0;
 const back=document.createElement('div');back.className='pk-stage pk-back';back.innerHTML='<canvas class="pk-2d pk-b2"></canvas>';back.append(d.GL.H.cv,d.GL.B.cv);d.GL.H.cv.style.filter='';
 const front=document.createElement('div');front.className='pk-stage pk-front';front.append(d.GL.F.cv,d.GL.G.cv);d.GL.G.cv.style.filter='';front.insertAdjacentHTML('beforeend','<canvas class="pk-2d pk-f2"></canvas><div class="pk-dom"></div><b class="pk-flash"></b>');
 const hp=arena.querySelector(':scope>.tcg-hero');if(hp)hp.after(back);else arena.prepend(back);arena.append(front);
  const speed=d.realtime?1:typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
 run={d,imp,arena,back,front,t0:performance.now(),speed,setup:false,flashes:[],shakes:[],inverts:[],upd:[],cuts:[],dpr:Math.min(1.25,devicePixelRatio||1),seed:7};
 document.body.classList.add('pk-on','pk-on-'+d.action);run.warm=0;requestAnimationFrame(frame);}
function playSfx(d,speed,imp){if(!(typeof state!=='undefined'&&state?.sound))return;const t0=performance.now(),pick=()=>d.sfxBufs?d.sfxBufs[d.sfxKey?d.sfxKey(imp):'']:d.sfxBuf;
 const go=(buf,late)=>{const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx||!buf)return;try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.playbackRate.value=speed;g.gain.value=d.sfxGain||.9;s.connect(g);g.connect(ctx.destination); const at=(d.sfxAt||0)/speed-late;if(at>=0)s.start(ctx.currentTime+.01+at);else{s.start(ctx.currentTime+.01,-at*speed);s._offset=-at*speed;}s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const buf=pick();if(buf)return go(buf,0);const p=loadSfx(d);if(p)p.then(()=>{const late=(performance.now()-t0)/1000;if(run&&run.d===d&&run.imp===imp&&late<1.5)go(pick(),late);});}
function stop(){if(!run)return;const r=run;run=null;r.back.remove();r.front.remove();Object.assign(r.arena.style,{translate:'',filter:'',scale:'',transformOrigin:''});
 for(const b of r.arena.querySelectorAll('.story-fighter>button')){b.style.translate='';b.style.filter='';b.style.scale='';b.style.opacity='';b.style.rotate='';}for(const e of r.arena.querySelectorAll('.story-fighter>.spd-badge')){e.style.translate='';e.style.scale='';e.style.rotate='';e.style.opacity='';e.style.transformOrigin='';e.__pkO=null;}document.body.classList.remove('pk-on');lingerOld(r);for(const k in r.d.GL)r.d.GL[k].list.length=0;}


function lingerOld(r){const cls='pk-on-'+r.d.action,b=document.body;clearInterval(r.d.lingerT);
 const alive=()=>{try{return !!(storyAnimating&&storyImpact===r.imp);}catch{return false;}};
 if(!alive()){if(!(run&&run.d===r.d))b.classList.remove(cls);return;}
 r.d.lingerT=setInterval(()=>{if(alive())return;clearInterval(r.d.lingerT);if(!(run&&run.d===r.d))b.classList.remove(cls);},150);}
function frame(){if(!run)return;let alive=false;try{alive=storyAnimating&&storyImpact===run.imp;}catch{}
 

 if(run.warm<2){run.warm++;run.t0=performance.now();if(run.warm===2)playSfx(run.d,run.speed,run.imp);}
 const d=run.d,t=(performance.now()-run.t0)/1000*run.speed;if(!alive||t>V(d.total,run.imp)+.15){stop();return;}
 const ar=document.querySelector('#viewRoot .story-battle .story-arena');if(ar&&ar!==run.arena){run.arena=ar;const hp=ar.querySelector(':scope>.tcg-hero');if(hp)hp.after(run.back);else ar.prepend(run.back);ar.append(run.front);}
 requestAnimationFrame(frame);
 const st=run.back.getBoundingClientRect(),W=st.width,H=st.height,dpr=run.dpr;if(!W||!H)return;
 

 const cb=run.arena.querySelector('.story-fighter.'+d.cls+'>button'),mir=!!cb?.closest('.story-team-row.enemies'),fb=[...run.arena.querySelectorAll('.story-team-row.'+(mir?'players':'enemies')+' .story-fighter>button')],ab=[...run.arena.querySelectorAll('.story-team-row.'+(mir?'enemies':'players')+' .story-fighter>button')];run.mir=mir;
 for(const b of [...fb,...ab]){b.style.translate='';b.style.filter='';b.style.scale='';b.style.opacity='';b.style.rotate='';const e=b.parentElement?.querySelector(':scope>.spd-badge');if(e){e.style.translate='';e.style.scale='';e.style.rotate='';e.style.opacity='';}}
 if(cb)run.C=rect(cb,st);if(fb.length)run.F=fb.map(b=>rect(b,st));run.A=ab.map(b=>rect(b,st));if(!run.C||!run.F)return;
 if(!run.C0){run.C0={...run.C};run.F0=run.F.map(p=>({...p}));}
 const k=K();k.t=t;k.W=W;k.H=H;
 if(!run.setup){run.setup=true;try{d.setup&&d.setup(k);}catch(e){console.warn('[pk] setup',e.stack);}}
 for(const c of ['b2','f2']){const cv=run[c]||(run[c]=(c==='b2'?run.back:run.front).querySelector('.pk-'+c));if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);k[c]=g;}
 run.zoom=1;run.zo=null;run.arenaFilter='';run.zf=null;
 d.frame&&d.frame(k,t);for(const u of run.upd)u(k,t);let cutOn=false;for(const c of run.cuts)if(t>c.t0&&t<c.t0+c.dur)cutOn=true;run.front.style.setProperty('z-index',cutOn?'60':(run.zf||'7'),'important');
 
 let fa=0,fc='#fff';for(const f of run.flashes){const q=t-f.t0;if(q<0||q>f.dur)continue;const a=f.a*(1-q/f.dur);if(a>fa){fa=a;fc=f.col;}}const fl=run.front.querySelector('.pk-flash');fl.style.opacity=fa.toFixed(3);fl.style.background=fc;
 let sx=0,sy=0;for(const s of run.shakes){const q=t-s.t0;if(q<0||q>s.dur)continue;const a=s.amp*(1-q/s.dur)*run.S;sx+=Math.sin(t*97+s.t0)*a;sy+=Math.cos(t*83+s.t0*3)*a;}
 run.arena.style.translate=sx||sy?`${sx.toFixed(1)}px ${sy.toFixed(1)}px`:'';
 const inv=run.inverts.some(v=>t>=v.t0&&t<v.t0+v.dur);run.arena.style.filter=(inv?'invert(1) hue-rotate(180deg) contrast(1.3) ':'')+run.arenaFilter;
 if(run.zoom!==1){run.arena.style.transformOrigin=run.zo||'50% 50%';run.arena.style.scale=run.zoom.toFixed(4);}else{run.arena.style.scale='';}
 const gd=d.glDpr?Math.min(dpr,d.glDpr):dpr;for(const L of ['H','B','F','G'])drawGL(d.GL[L],t,W,H,gd);}


function pkTarget(r){const imp=r.imp||{},F=r.F||[],ok=i=>Number.isInteger(i)&&i>=0&&i<F.length;
 for(const key of ['kamusariTarget','ultraTarget','galaxyTarget','tornadoTarget','dslashTarget','senpoTarget','orbTarget','cannonTarget'])if(ok(imp[key]))return imp[key];
 const aim=ok(imp.targetIndex)?imp.targetIndex:Number.isInteger(imp.enemy)&&imp.enemy<0&&ok(-imp.enemy-1)?-imp.enemy-1:-1;
  
 if(Array.isArray(imp.atomicHits)&&imp.atomicHits.some(Boolean)){if(aim>=0&&imp.atomicHits[aim])return aim;const i=imp.atomicHits.findIndex(Boolean);if(ok(i))return i;}
 if(aim>=0)return aim;
 const hit=F.findIndex(p=>p.el?.closest('.story-fighter')?.matches('.is-hit,.is-targeted,.duel-target-selected,.combat-target-selected'));if(hit>=0)return hit;
 return Math.max(0,F.findIndex(p=>!p.el?.closest('.story-fighter')?.classList.contains('is-fainted')));}
 
function mkCutin(r,o){const c=document.createElement('div');c.className='pk-cutin';c.style.setProperty('--wc',o.col||'#fff');const n=o.imgs.length;
  c.innerHTML=o.imgs.map((m,i)=>`<div class="st"><img src="${m.src}" alt="" style="object-position:${m.pos||'50% 50%'}"></div>`).join('')+(o.bar?`<div class="bar"></div>`:'')+`<div class="jp"></div><div class="ti">${o.title||''}</div><div class="su">${noKanji(o.sub)}</div>`;r.front.querySelector('.pk-dom').append(c);r.cuts.push(o);
  r.upd.push((k,t)=>{const q=t-o.t0,dd=o.dur;if(q<0||q>dd){c.style.opacity=0;return;}c.style.opacity=clamp((dd-q)/.14).toFixed(3);const W=k.W,H=k.H,sts=c.querySelectorAll('.st'),ims=c.querySelectorAll('.st img');const hs=o.hs||[.26,.3,.26],tops=o.tops||[.06,.36,.7],rot=o.rot??-6;
   sts.forEach((s,i)=>{const p=ease((q-i*.06)/.26),dir=i%2?1:-1,out=easeIn((q-(dd-.22))/.22);s.style.top=(tops[i]*H)+'px';s.style.height=(hs[i]*H)+'px';s.style.transform=`rotate(${rot}deg) translateX(${(dir*(1-p)*W*1.3-dir*out*W*1.3+dir*q*-30).toFixed(0)}px)`;ims[i].style.transform=`scale(${((o.imgs[i].z||1)*(1.08+q*.07)).toFixed(3)}) translateX(${(dir*q*12).toFixed(1)}px)`;ims[i].style.transformOrigin=o.imgs[i].pos||'50% 50%';});
   const jp=c.querySelector('.jp'),ti=c.querySelector('.ti'),su=c.querySelector('.su');const bar=c.querySelector('.bar');if(bar){bar.style.top=(o.bar*H)+'px';bar.style.height=(.2*H)+'px';bar.style.transform=`translateY(-50%) rotate(${rot}deg) scaleX(${ease(q/.25).toFixed(3)})`;}const ty=(o.ty??.41),jy=(o.jy??.38);jp.style.left=(.05*W)+'px';jp.style.top=(jy*H)+'px';jp.style.fontSize=Math.round(.11*H)+'px';jp.style.opacity=clamp((q-.12)/.08);jp.style.transform=`scale(${lerp(2,1,backOut((q-.12)/.25)).toFixed(3)}) rotate(${rot}deg)`;
   ti.style.left=(.42*W)+'px';ti.style.top=(ty*H)+'px'; const fs0=Math.round(.08*H);if(c._fh!==H||c._fw!==W){c._fh=H;c._fw=W;ti.style.fontSize=fs0+'px';const tw=ti.scrollWidth;c._fs=tw>W*.55?Math.max(.45,W*.55/tw):1;}ti.style.fontSize=Math.round(fs0*c._fs)+'px';ti.style.opacity=clamp((q-.2)/.08);ti.style.transform=`translateX(${((1-ease((q-.2)/.25))*200).toFixed(0)}px)${o.tilt!==false?` rotate(${rot}deg)`:''} skewX(-8deg)`;if(o.tilt!==false){ti.style.transformOrigin='0 50%';su.style.transform=`rotate(${rot}deg)`;su.style.transformOrigin='0 50%';}su.style.left=(.425*W)+'px';su.style.top=((ty+.095)*H)+'px';su.style.opacity=clamp((q-.3)/.15);});}


window.pkBanner=function(o){const arena=document.querySelector('#viewRoot .story-battle .story-arena');if(!arena||!o||!o.imgs?.length)return;
 const front=document.createElement('div');front.className='pk-stage pk-front pk-solo';front.innerHTML='<div class="pk-dom"></div>';const over=o.over||null; if(over){front.style.cssText='position:fixed;z-index:61;pointer-events:none;overflow:hidden';over.after(front);}else{front.style.setProperty('z-index','60','important');arena.append(front);}
 const r={front,cuts:[],upd:[]},speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,t0=performance.now(),end=(o.t0||0)+(o.dur||1.2),imp=(()=>{try{return storyImpact;}catch{return null;}})();o={t0:0,dur:1.2,rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,...o};mkCutin(r,o);
 const tick=()=>{let alive=false;try{alive=storyImpact===imp;}catch{}const t=(performance.now()-t0)/1000*speed;if(!alive||t>end+.05||!document.querySelector('#viewRoot .story-battle .story-arena')){front.remove();return;}
  const ar=document.querySelector('#viewRoot .story-battle .story-arena');if(over){const q=ar?.getBoundingClientRect();if(q)Object.assign(front.style,{left:q.left+'px',top:q.top+'px',width:q.width+'px',height:q.height+'px'});}else if(ar&&front.parentNode!==ar)ar.append(front);const st=front.getBoundingClientRect();if(st.width&&st.height)for(const u of r.upd)u({W:st.width,H:st.height},t);requestAnimationFrame(tick);};requestAnimationFrame(tick);};
function K(){const r=run,d=r.d;r.S=r.C.w/150;return {
 imp:r.imp,C:r.C,F:r.F,A:r.A,C0:r.C0,F0:r.F0,S:r.S,mir:!!r.mir,ti:pkTarget(r),dom:r.front.querySelector('.pk-dom'),front:r.front,back:r.back,arena:r.arena,img:d.img||{},
 fx(layer,name,o){const R=d.GL[layer],sd=R?.data[name];if(!sd){console.warn('[pk] fx manquant',name);return null;}const anim=o.anim&&sd.findAnimation(o.anim)?o.anim:sd.animations[0].name;const m=measure(R,name,anim);
  const e=Object.assign({speed:1,alpha:1,loop:false,rot:0,off:0},o,{anim,m,ad:sd.findAnimation(anim).duration,sk:new R.sp.Skeleton(sd)});e.st=new R.sp.AnimationState(new R.sp.AnimationStateData(sd));if(e.t1==null)e.t1=e.loop||e.hold?1e9:e.t0+(e.ad-e.off)/e.speed;R.list.push(e);return e;},
 dur(name){const R=d.GL.F,sd=R.data[name];return sd?sd.animations[0].duration:0;},
 flash(t0,dur,col='#fff',a=.8){r.flashes.push({t0,dur,col,a});},shake(t0,dur,amp){r.shakes.push({t0,dur,amp});},invert(t0,dur){r.inverts.push({t0,dur});},
  cutin(o){mkCutin(r,o);},
 
 say(o){const c=document.createElement('div');c.className='pk-say';c.style.setProperty('--wc',o.col||'#fff');c.innerHTML=`<div class="nm">${o.name||''}${o.jp?`<i>${o.jp}</i>`:''}</div><div class="tx"><span></span><b></b></div>`;r.front.querySelector('.pk-dom').append(c);const sp=c.querySelector('.tx span'),gh=c.querySelector('.tx b'),txt=o.text||'';gh.textContent=txt;
  r.upd.push((k,t)=>{const q=t-o.t0,dd=o.dur;if(q<0||q>dd){c.style.opacity=0;return;}const a=Math.min(clamp(q/.12),clamp((dd-q)/.2));c.style.opacity=a.toFixed(3);c.style.transform=`translate(-50%,${((1-ease(q/.2))*14).toFixed(1)}px)`;const n=Math.floor(clamp((q-.08)/(o.type||Math.max(.25,txt.length*.032)))*txt.length);if(sp.textContent.length!==n){sp.textContent=txt.slice(0,n);gh.textContent=txt.slice(n);}});},
 gFilter(f){d.GL.G.cv.style.filter=f;},hFilter(f){d.GL.H.cv.style.filter=f;},
 zoom(z,origin){r.zoom=z;r.zo=origin;},top(z=40){r.zf=String(z);},filter(f){r.arenaFilter=f;},
 mv(p,o){const b=p.el;if(!b)return;const tl=o.x||o.y?`${(o.x||0).toFixed(1)}px ${(o.y||0).toFixed(1)}px`:'',sc=o.s&&o.s!==1?o.s.toFixed(4):'',ro=o.r?o.r.toFixed(2)+'deg':'';if(tl)b.style.translate=tl;if(sc)b.style.scale=sc;if(o.f)b.style.filter=o.f;if(o.o!=null)b.style.opacity=o.o.toFixed(3);if(ro)b.style.rotate=ro;
   
  const e=b.parentElement?.querySelector(':scope>.spd-badge');if(e){if(!e.__pkO||e.__pkB!==b){e.__pkB=b;e.__pkO=e.offsetParent===b.offsetParent?`${(b.offsetLeft+b.offsetWidth/2-e.offsetLeft).toFixed(1)}px ${(b.offsetTop+b.offsetHeight/2-e.offsetTop).toFixed(1)}px`:'50% 50%';}e.style.transformOrigin=e.__pkO;if(tl)e.style.translate=tl;if(sc)e.style.scale=sc;if(ro)e.style.rotate=ro;if(o.o!=null)e.style.opacity=o.o.toFixed(3);}},
 rnd(){return (r.seed=(r.seed*16807)%2147483647)/2147483647;}};}




function wants(d,list){if(typeof d.who!=='function')return false;for(const c of list){try{if(c&&d.who(c))return true;}catch{}}return false;}


function pvpOn(el){try{if(el?.closest?.('.duel-shared-battle,.ranked-battle-root,.infinity-shared-battle'))return true; return typeof storyMode!=='undefined'&&['ranked','unranked','friendduel','duel','infinity'].includes(storyMode);}catch{return false;}}
window.pkFighterCard=el=>{if(!el)return null;const id=el.getAttribute('data-fighter-id');
 if(!pvpOn(el)){const c=id!=null&&typeof cardById==='function'?cardById(Number(id)):null;if(c)return c;}
 const name=(el.querySelector(':scope>button strong')||el.querySelector('strong'))?.textContent?.trim()||'';if(!name)return null;
 return pvpCards().find(u=>(u.shadowName||u.name)===name)||{name};};


window.pkSlots=test=>{const out=[];try{for(const el of document.querySelectorAll('#viewRoot .story-battle .story-fighter[data-fighter-id]')){let c=null;try{c=window.pkFighterCard(el);}catch{}
 if(c&&test(c))out.push(`[data-fighter-side="${CSS.escape(el.getAttribute('data-fighter-side')||'')}"][data-fighter-id="${CSS.escape(el.getAttribute('data-fighter-id')||'')}"]`);}}catch{}return out;};
function battleCards(){try{const b=state.story?.battle;return [...(b?.players||[]).map(u=>{const c=typeof cardById==='function'?cardById(u.cardId):null;return c||u;}),...pvpCards()];}catch{return pvpCards();}}


function pvpCards(){const out=[];try{const add=m=>{for(const t of m?.battle?.teams||[])for(const u of t||[])if(u)out.push(u);};
 if(typeof rankedUI!=='undefined'&&storyMode==='ranked')add(rankedUI.data?.match);
 if(typeof duelUI!=='undefined'&&typeof duelSelected==='function')add(duelSelected());
  if(typeof infinityUI!=='undefined'&&storyMode==='infinity'){const tb=infinityUI.data?.me?.battle;for(const u of [...(tb?.players||[]),...(tb?.enemies||[])])if(u)out.push(u);}}catch{}return out;}
function teamCards(){try{return (state.story?.team||[]).map(id=>typeof cardById==='function'?cardById(id):null).filter(Boolean);}catch{return [];}}
function preloadTeam(){const team=[...teamCards(),...battleCards()];if(!team.length)return;for(const a in DEFS){const d=DEFS[a];if(!d.ready&&!d.loading&&!d.failed&&wants(d,team))preload(d);}}
setTimeout(()=>{(window.requestIdleCallback||(f=>setTimeout(f,300)))(preloadTeam,{timeout:4000});},2500);


setInterval(()=>{try{if(document.hidden||typeof view==='undefined'||view!=='combat'||run)return;if(!pvpCards().length)return;preloadTeam();}catch{}},1500);
document.addEventListener('click',e=>{if(e.target.closest?.('[data-story-start],[data-mission],[data-raid],.mission-entry-buttons button,.story-start,[data-view="combat"]'))setTimeout(preloadTeam,50);},true);
function tryStart(){let imp=null;try{imp=storyAnimating&&storyImpact;}catch{}const d=pick(imp);if(!d||run||imp._pk===true||(d.when&&!d.when(imp)))return;
 const now=performance.now();if(imp._pkSeen==null)imp._pkSeen=now;if(!d.ready){imp._pkWait=true;if(!d.loading&&!d.failed)preload(d);return;}const late=now-imp._pkSeen; if(late>(imp._pkWait?6000:1500))return;
 imp._pk=true;start(d,imp);
 if(late>40)try{if(typeof storyPending!=='undefined'&&storyPending&&typeof storyDelay==='function'){const rem=storyPending.deadline-Date.now()+late,sp=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;storyDelay(rem*sp,storyPending.callback);}}catch{}}


let shownB=null,shownN=-1,shownT=0,shownL=[];
function shownCards(bt){const fs=bt.querySelectorAll('.story-fighter[data-fighter-id]'),now=performance.now();
 if(bt!==shownB||fs.length!==shownN||now-shownT>1000){const out=[...battleCards()];try{for(const u of state.story?.battle?.enemies||[]){const c=u&&typeof cardById==='function'?cardById(u.cardId):null;if(c||u)out.push(c||u);}}catch{}
  for(const el of fs){let c=null;try{c=window.pkFighterCard(el);}catch{}if(c)out.push(c);}shownB=bt;shownN=fs.length;shownT=now;shownL=out;}return shownL;}
const before=positionStoryEffects;
positionStoryEffects=function(){const res=before.apply(this,arguments);try{
 const bt=document.querySelector('#viewRoot .story-battle');
 if(bt){const team=shownCards(bt);for(const a in DEFS){const d=DEFS[a];const want=(d.btn&&bt.querySelector(d.btn))||wants(d,team);if(!d.ready&&!d.loading&&!d.failed&&want)preload(d);else if(want&&d.ready&&(d.sfxTries=(d.sfxTries||0)+1)<40)loadSfx(d);}}
 tryStart();
}catch(e){console.warn('[pk]',e);}return res;};
window.PK={define(d){const L=ACT[d.action]||(ACT[d.action]=[]);const i=L.findIndex(x=>x.who===d.who&&x.cls===d.cls);if(i>=0)L[i]=d;else L.push(d);DEFS[d.action+(L.length>1?'#'+L.indexOf(d):'')]=d;},clamp,ease,easeIn,easeIO,backOut,lerp,win,bump,running:()=>!!run, left:()=>{if(!run)return 0;try{return Math.max(0,V(run.d.total,run.imp)*1000/(run.speed||1)-(performance.now()-run.t0));}catch{return 0;}}};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-kit.js");}
/* generic-attack.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const BASE='assets/ga/',VER='?v=2911';
 const KEYS=['flash','hit1_1','hit1_2','hit1_3','hit1_4','hit1_5','hit2_1','hit2_2','hit2_3','shock_my_1','shock_my_2','shock_my_3','slash1_1','slash_p1_1','slash_p1_2','slash_p1_3','slash_p1_4','slash_weak_1','slash_weak_2','slash_weak_3','slash_weak_4','slash_weak_5','sw2_3'];
 const ACC='#ffe2a6',ACC2='#fff6e2',WHITE='#ffffff';
 const N_HIT=.46,HITSTOP=.06,DUR=1.5;
 const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
 const IM={},TC=new Map();let ready=false,loading=null;
 function load(){if(ready||loading)return loading;loading=Promise.all(KEYS.map(k=>new Promise(ok=>{const i=new Image();i.decoding='async';i.onload=()=>{IM[k]=i;ok();};i.onerror=ok;i.src=BASE+k+'.webp'+VER;})))
  .then(()=>{ for(const k of KEYS)for(const c of [ACC,ACC2,WHITE])tint(k,c);ready=true;document.documentElement.classList.add('ga-ready');});return loading;}
 function tint(k,col){const key=k+col;if(TC.has(key))return TC.get(key);const im=IM[k];if(!im)return null;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(key,c);return c;}
 
 function spr(g,k,x,y,w,h,rot,a,col){const im=IM[k];if(a<=0||!im||w<=0)return;if(h<0)h=w*im.height/im.width;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(col?tint(k,col):im,-w/2,-h/2,w,h);g.restore();}
 function seq(g,p,n,x,y,w,rot,u,col,a=1){if(u<0||u>=1)return;spr(g,p+'_'+(1+Math.min(n-1,Math.floor(u*n))),x,y,w,-1,rot,a,col);}
 function hitFx(g,x,y,u,s,rot){if(u<0||u>.5)return;seq(g,'hit1',5,x,y,190*s,rot,u/.2,WHITE);seq(g,'hit2',3,x,y,250*s,rot*2,u/.26,ACC);seq(g,'shock_my',3,x,y,260*s,rot,u/.3,ACC2);
  const k=eo(u/.32);spr(g,'sw2_3',x,y,(50+230*k)*s,(50+230*k)*s,0,(1-k)*.9,ACC2);spr(g,'flash',x,y,300*s,300*s,0,(1-sm(u/.1))*.8,WHITE);}
 
 function secs(v){v=String(v||'').replace(/calc/g,'').trim();if(!v)return null;let i=0;const sp=()=>{while(v[i]===' ')i++;};
  const num=()=>{sp();if(v[i]==='('){i++;const r=sum();sp();i++;return r;}const m=/^-?[\d.]+(ms|s)?/.exec(v.slice(i));if(!m)throw 0;i+=m[0].length;return parseFloat(m[0])/(m[1]==='ms'?1000:1);};
  const prod=()=>{let r=num();for(;;){sp();if(v[i]==='*'){i++;r*=num();}else if(v[i]==='/'){i++;r/=num();}else return r;}};
  const sum=()=>{let r=prod();for(;;){sp();if(v[i]==='+'){i++;r+=prod();}else if(v[i]==='-'){i++;r-=prod();}else return r;}};
  try{const r=sum();return isFinite(r)?r:null;}catch{return null;}}
 const speedNow=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
 let run=null;
 function arenaEl(){return document.querySelector('#viewRoot .story-battle .story-arena');}
 function stage(arena){const back=document.createElement('div');back.className='ga-stage ga-back';const mid=document.createElement('div');mid.className='ga-stage ga-mid';mid.innerHTML='<canvas></canvas>';const front=document.createElement('div');front.className='ga-stage ga-front';front.innerHTML='<canvas></canvas>';
  const hp=arena.querySelector(':scope>.tcg-hero');if(hp)hp.after(back,mid);else arena.prepend(back,mid);arena.append(front);return {back,mid,front,fc:front.firstChild,mc:mid.firstChild};}
 const fighters=(arena,side)=>[...arena.querySelectorAll('.story-fighter[data-fighter-side='+side+']')];
 const btn=f=>f&&f.querySelector(':scope>button');
 
 function aimOf(imp,arena,atkF){const side=atkF.dataset.fighterSide==='player'?'enemy':'player',F=fighters(arena,side),ok=i=>Number.isInteger(i)&&i>=0&&i<F.length;
  if(ok(imp.targetIndex)&&side==='enemy')return F[imp.targetIndex];
  if(Number.isInteger(imp.enemy)&&imp.enemy<0&&ok(-imp.enemy-1))return F[-imp.enemy-1];
  return F.find(f=>f.matches('.impact-hit,.is-hit,.is-targeted,.duel-target-selected,.combat-target-selected'))||F.find(f=>imp.enemy!=null&&String(f.dataset.fighterId)===String(side==='enemy'?imp.enemy:imp.player))||null;}
 function rectOf(el,st){const b=el.getBoundingClientRect();return {x:b.left+b.width/2-st.left,y:b.top+b.height/2-st.top,w:b.width,h:b.height};}
 
 function plan(imp,arena){const out=[];const bt=arena.closest('.story-battle');
   
  if(imp.action==='attack'&&!(window.pkMs&&window.pkMs(imp))){const a=arena.querySelector('.story-fighter.attack-lunge');const d=a&&aimOf(imp,arena,a);if(a&&d)out.push({a,d,start:0,ctr:false,aid:a.dataset.fighterId,did:d.dataset.fighterId,aside:a.dataset.fighterSide,dside:d.dataset.fighterSide});}
  const C=arena.querySelectorAll('.story-fighter.counter-lunge');
  const abxNoRush=im=>{const ev=(Array.isArray(im.abyss)?im.abyss:[]).find(e=>e&&['B','C','L','O','LZ','LT'].includes(e.k));return !!ev&&ev.k!=='B';};
  if(C.length){const list=Array.isArray(imp.counters)?imp.counters:[],used=new Map();
    const ca=typeof window.combatCounterAt==='function'?window.combatCounterAt():null,start=ca!=null?ca-N_HIT/speedNow():counterStart(bt);
   for(const a of C){const id=a.dataset.fighterId,n=used.get(id)||0;used.set(id,n+1);const hs=list.filter(h=>String(h.enemy)===String(id));const h=hs[n]||hs[0];
    if(h&&h.abyss&&abxNoRush(imp))continue; const pid=h?h.player:(imp.counter>0&&String(imp.counterEnemy)===String(id)?imp.player:null);if(pid==null)continue;const side=a.dataset.fighterSide==='enemy'?'player':'enemy';
    const d=fighters(arena,side).find(f=>String(f.dataset.fighterId)===String(pid)); const ck=Number(a.dataset.ck)||0; const X=h&&h.abyss&&globalThis.__abxCm&&globalThis.__abxCm.imp===imp&&globalThis.__abxCm.hitAt;if(d)out.push({a,d,start:X?(X-performance.now())/1000-N_HIT/speedNow():start+ck*.75/speedNow(),abx:!!X,ck,ctr:true,aid:id,did:d.dataset.fighterId,aside:a.dataset.fighterSide,dside:side});}}
  return out;}
 
 function counterStart(bt){const cm=secs(getComputedStyle(bt).getPropertyValue('--counter-moment'));return (cm==null?1.02/speedNow():cm)-N_HIT/speedNow();}
 function begin(imp){const arena=arenaEl();if(!arena)return;const strikes=plan(imp,arena);if(!strikes.length)return;
  const bt=arena.closest('.story-battle');if(imp.action==='attack')bt.dataset.ga='1';if(strikes.some(s=>s.ctr))bt.dataset.gac='1';
  const S=stage(arena),st=S.front.getBoundingClientRect() ;for(const s of strikes){s.A=rectOf(btn(s.a)||s.a,st);s.D=rectOf(btn(s.d)||s.d,st);s.art=(btn(s.a)||s.a).querySelector('img')?.src||'';s.done=false;}
  const ar0=arena.getBoundingClientRect();run={off:{x:st.left-ar0.left,y:st.top-ar0.top},imp,arena,strikes,t0:performance.now(),speed:speedNow(),dpr:Math.min(1.5,devicePixelRatio||1),...S,img:new Map(),moved:new Set()};
  for(const s of strikes)if(s.art&&!run.img.has(s.art)){const i=new Image();i.src=s.art;run.img.set(s.art,i);}
  requestAnimationFrame(frame);}
 function cleanup(keep){if(!run)return;const r=run;run=null;r.back.remove();r.mid.remove();r.front.remove();Object.assign(r.arena.style,{translate:'',scale:'',transformOrigin:''});for(const b of r.moved){b.style.translate='';b.style.scale='';b.style.rotate='';}
  

  if(keep){kept={imp:r.imp,ga:r.imp.action==='attack',gac:r.strikes.some(x=>x.ctr)};return;}
  const bt=r.arena.closest('.story-battle');if(bt){delete bt.dataset.ga;delete bt.dataset.gac;}document.querySelectorAll('.story-battle[data-ga],.story-battle[data-gac]').forEach(b=>{delete b.dataset.ga;delete b.dataset.gac;});}
 const pkOn=()=>{try{return !!window.PK?.running?.();}catch{return false;}};
 function frame(){if(!run)return;let alive=false;try{alive=storyAnimating&&storyImpact===run.imp;}catch{}
  const T=(performance.now()-run.t0)/1000,end=Math.max(...run.strikes.map(s=>s.start+DUR/run.speed));if(!alive||T>end+.05){cleanup(alive);return;}
   
  const ar=arenaEl();if(ar&&ar!==run.arena){run.arena=ar;const hp=ar.querySelector(':scope>.tcg-hero');if(hp)hp.after(run.back,run.mid);else ar.prepend(run.back,run.mid);ar.append(run.front);const bt=ar.closest('.story-battle');if(run.imp.action==='attack')bt.dataset.ga='1';if(run.strikes.some(s=>s.ctr))bt.dataset.gac='1';}
  requestAnimationFrame(frame);
   
  const X=window.yuroCombatSfx;if(X)for(const s of run.strikes){const u=(T-s.start)*run.speed;if(u>=.3&&!s.sw){s.sw=1;if(u<.5)X.whoosh(s.ctr?.8:1);}if(u>=N_HIT&&!s.snd){s.snd=1;if(u<N_HIT+.25)X.impact({crit:!s.ctr&&!!run.imp.crit,power:s.ctr?.85:1});}}
  const W=run.front.clientWidth,H=run.front.clientHeight,dpr=run.dpr;if(!W||!H)return;
  const prep=c=>{const w=Math.round(W*dpr),h=Math.round(H*dpr);if(c.width!==w||c.height!==h){c.width=w;c.height=h;}const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);return g;};
   
   
  if(run.cmFixed&&(run.fr=(run.fr||0)+1)%12===0&&run.strikes.some(s=>s.ctr&&!s.abx&&T<s.start)){const bt=run.arena.closest('.story-battle');if(bt){const st=counterStart(bt);for(const s of run.strikes)if(s.ctr&&!s.abx&&T<s.start){const ns=st+(s.ck||0)*.75/run.speed;if(ns>s.start+.05)s.start=Math.max(ns,T);}}}
  if(!run.cmFixed&&T>=.06){run.cmFixed=true;const bt=run.arena.closest('.story-battle');if(bt){const st=counterStart(bt);for(const s of run.strikes)if(s.ctr&&!s.abx)s.start=st+(s.ck||0)*.75/run.speed;}}
  

  if(T<.25||!run.measured){run.measured=true;const st=run.front.getBoundingClientRect();for(const s of run.strikes){const ab=btn(s.a),db=btn(s.d);if(ab&&ab.isConnected){const r=rectOf(ab,st);s.A={...r,x:r.x-(s.ox||0),y:r.y-(s.oy||0)};}if(db&&db.isConnected&&!(s.kx||s.ky))s.D=rectOf(db,st);}}
  const gf=prep(run.fc),gm=prep(run.mc);
  let shake=0,zoom=0,zx=0,zy=0,dim=0;
  for(const s of run.strikes){const u0=(T-s.start)*run.speed;if(u0<0||u0>DUR)continue;const r=strike(s,u0,gf,gm);if(r.shake>shake)shake=r.shake;if(r.zoom>zoom){zoom=r.zoom;zx=s.D.x;zy=s.D.y;}dim=Math.max(dim,r.dim);}
  
  run.back.style.opacity=(.45*dim).toFixed(3);
  
  if(!pkOn()){const k=W/1280;run.arena.style.translate=shake?`${((Math.random()*2-1)*shake*k).toFixed(1)}px ${((Math.random()*2-1)*shake*k).toFixed(1)}px`:'';
   if(zoom>0){run.arena.style.transformOrigin=`${(zx+run.off.x).toFixed(0)}px ${(zy+run.off.y).toFixed(0)}px`;run.arena.style.scale=(1+zoom).toFixed(4);}else run.arena.style.scale='';}}
 

  

 function stick(f,b){if(!f||!b)return;for(const e of f.querySelectorAll(':scope>.frieren-ward,:scope>.frieren-ward-pip,:scope>.almighty-aura,:scope>.armor-aura'))for(const x of e.classList.contains('armor-aura')?e.children:[e]){x.style.translate=b.style.translate;x.style.rotate=b.style.rotate;run.moved.add(x);}}
 const fresh=(f,side,id)=>f.isConnected?f:(run.arena.querySelector(`.story-fighter[data-fighter-side="${side}"][data-fighter-id="${id}"]`)||f);
 
 function strike(s,u,g,gm){const A=s.A,D=s.D,k=(A.w+D.w)/2/136,dir=A.y>=D.y-1?1:-1 ;
  s.a=fresh(s.a,s.aside,s.aid);s.d=fresh(s.d,s.dside,s.did);const ab=btn(s.a),db=btn(s.d);
  
  const ant=sm(u/.22)*(1-sm((u-.26)/.06)),go=eo((u-.3)/.16),ret=sm((u-.82)/.38),p=go*(1-ret);
  const destY=D.y+dir*D.h*.64,ty=lerp(A.y+dir*14*k*ant,destY,p),tx=lerp(A.x,D.x,p);
  const sq=1+.06*ant,stt=1-.05*ant+.08*(go>0&&go<1?1:0);
  if(ab){s.ox=tx-A.x;s.oy=ty-A.y;ab.style.translate=`${s.ox.toFixed(1)}px ${s.oy.toFixed(1)}px`;ab.style.scale=`${sq.toFixed(3)} ${stt.toFixed(3)}`;run.moved.add(ab);stick(s.a,ab);}
  
  const im=run.img.get(s.art);if(go>0&&go<1&&ret===0&&im&&im.complete&&im.naturalWidth)for(let n=1;n<=3;n++){const gy=lerp(A.y,destY,Math.max(0,go-n*.14)),gx=lerp(A.x,D.x,Math.max(0,go-n*.14));ghost(gm,im,gx,gy,A.w,A.h,.28/n);}
  if(go>.05&&u<N_HIT+.15)seq(gm,'slash_weak',5,tx,ty+dir*90*k,40*k,dir>0?0:Math.PI,(u-.3)/.2,ACC2,.8);
  
  const v=u-N_HIT-HITSTOP,kn=v>0?Math.sin(Math.PI*cl(v/.32))*(1-cl(v/.32)):0,fl=u>=N_HIT?Math.max(0,1-(u-N_HIT)/.18):0,jx=fl?(Math.random()*10-5)*k:0,ky=-dir*20*k*kn;
  s.kx=jx;s.ky=ky;if(db){db.style.translate=(jx||ky)?`${jx.toFixed(1)}px ${ky.toFixed(1)}px`:'';db.style.rotate=kn?(dir*.05*kn*57.3).toFixed(2)+'deg':'';run.moved.add(db);stick(s.d,db);}
  if(fl>0){g.save();g.globalAlpha=.85*fl;g.fillStyle='#fff';g.translate(D.x+jx,D.y+ky);g.rotate(dir*.05*kn);g.beginPath();g.roundRect?g.roundRect(-D.w/2,-D.h/2,D.w,D.h,12):g.rect(-D.w/2,-D.h/2,D.w,D.h);g.fill();g.restore();}
  
  const h=u-N_HIT,oy=dir*14*k,R=a=>dir>0?a:-a;
  seq(g,'slash_p1',4,D.x,D.y+oy,280*k,R(-.45),(h+.03)/.2,ACC2);
  if(h>=0&&h<.25)spr(g,'slash1_1',D.x,D.y+oy,420*k*eo(h/.06),34*k,R(-.55),1-sm(h/.25),WHITE);
  hitFx(g,D.x+4*k,D.y+dir*22*k,h,k,R(.4));
  const shake=h>=0?Math.max(0,1-h/.28)*8:0,zoom=h>=0?.04*Math.max(0,1-h/.22):0;
  const dim=sm(u/.15)*(1-sm((u-(DUR-.35))/.3))*.5;
  return {shake,zoom,dim};}
 function ghost(g,im,x,y,w,h,a){const iw=im.naturalWidth,ih=im.naturalHeight,sc=Math.max(w/iw,h/ih),sw=w/sc,sh=h/sc;g.save();g.globalAlpha=a;g.beginPath();g.roundRect?g.roundRect(x-w/2,y-h/2,w,h,12):g.rect(x-w/2,y-h/2,w,h);g.clip();g.drawImage(im,(iw-sw)/2,(ih-sh)/2,sw,sh,x-w/2,y-h/2,w,h);g.restore();}
 
 let kept=null;
 function tryStart(){let imp=null;try{imp=storyAnimating&&storyImpact;}catch{}
   
  if(kept&&kept.imp!==imp){kept=null;document.querySelectorAll('.story-battle[data-ga],.story-battle[data-gac]').forEach(b=>{delete b.dataset.ga;delete b.dataset.gac;});}
  if(kept&&imp===kept.imp){const bt=document.querySelector('#viewRoot .story-battle');if(bt){if(kept.ga)bt.dataset.ga='1';if(kept.gac)bt.dataset.gac='1';}return;}
  if(!imp||imp._ga)return;if(typeof reducedMotion==='function'&&reducedMotion())return;
  if(!ready){load();return;}imp._ga=true;if(run)cleanup();try{begin(imp);}catch(e){console.warn('[ga]',e);cleanup();}}
 if(typeof positionStoryEffects==='function'){const before=positionStoryEffects;positionStoryEffects=function(){const res=before.apply(this,arguments);try{if(document.querySelector('#viewRoot .story-battle'))load();tryStart();}catch(e){console.warn('[ga]',e);}return res;};}
 setTimeout(()=>{(window.requestIdleCallback||(f=>setTimeout(f,400)))(load,{timeout:5000});},3000);
 window.GA={running:()=>!!run,ready:()=>ready};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"generic-attack.js");}
/* pk-sukuna.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{const {clamp,ease,easeIn,easeIO,backOut,lerp,win,bump}=PK;
const FX=['sys_fire_att','deforsa_stance1_blackhole_b_loop','lenoa_unique_debuff_target_act','lenoa_unique_debuff_ready_target_f',
 'fei_30048_u4_attack_ready_target','30048_bangsang_eff_fire','fx_story_explosion1','beamshooter_attack_target','fei_30048_u4_attack_play_target_f1','fei_30048_u4_attack_play_target_b','blazebell_30136_ux_all_attack_1_f2'];
const T={aura:.05,cut:.08,cutD:1.7,dom:2.2,rain:2.55,rainE:5.25,kai:5.35,bow:5.55,fire:6.45,hit:6.8,dfade:7.9,end:9.0};
const IMG='assets/pk/img/suk_fire.webp';
if(typeof fireStageHTML==='function'){const o=fireStageHTML;window.fireStageHTML=function(){return window.pkMs?.({action:'firearrow'})?'':o.apply(this,arguments);};}
PK.define({who:c=>typeof isSukunaCaster==='function'&&isSukunaCaster(c,c),action:'firearrow',cls:'uses-fire',btn:'.fire-skill',total:T.end,fx:FX,sfx:'assets/pk/sukuna-sfx.mp3',images:['assets/pk/img/shrine.webp'],
 setup(k){const S=k.S,C=k.C0,F=k.F0,H={x:C.x+12*S,y:C.top-36*S};
  const hits=(k.imp.atomicHits||[]).map((h,i)=>h?i:-1).filter(i=>i>=0&&F[i]),tg=hits.length?hits:F.map((_,i)=>i);
  const FC={x:tg.reduce((a,i)=>a+F[i].x,0)/tg.length,y:tg.reduce((a,i)=>a+F[i].y,0)/tg.length},ang=Math.atan2(FC.y-H.y,FC.x-H.x);
  
  const salvos=[],cuts=[];for(let i=0;i<34;i++){const u=i/34,t0=T.rain+(T.rainE-T.rain-.5)*Math.pow(u,.75);const fi=i%F.length,f=F[(fi+Math.floor(k.rnd()*2))%F.length];salvos.push({t0,f,x:f.x+(k.rnd()-.5)*f.w*.9,y:f.y+(k.rnd()-.5)*f.h*.8,r:k.rnd()*360,fl:k.rnd()<.5,s:.85+k.rnd()*.5});}
  for(let i=0;i<38;i++){const u=i/38,t0=T.rain+.1+(T.rainE-T.rain-.4)*Math.pow(u,.7),fi=Math.floor(k.rnd()*F.length),f=F[fi];cuts.push({t0,fi,x:f.x+(k.rnd()-.5)*f.w,y:f.y+(k.rnd()-.5)*f.h*.9,a:(k.rnd()-.5)*Math.PI*.9+(k.rnd()<.5?0:Math.PI/2),L:(k.rnd()*.6+.7)*f.h});}
  this._g={H,FC,tg,ang,cuts,salvos};
  
  k.fx('B','deforsa_stance1_blackhole_b_loop',{t0:T.aura,t1:T.fire,loop:true,x:C.x,y:C.y,size:t=>lerp(220,380,ease((t-T.aura)/2))*S,alpha:.9,fi:.4,fo:.4});
  salvos.forEach((v,i)=>{k.fx('F','lenoa_unique_debuff_target_act',{t0:v.t0,x:v.x,y:v.y,size:330*S*v.s,rot:v.r,flip:v.fl,speed:1.15,tint:[1,.2,.16]});if(i%5===0)k.fx('F','lenoa_unique_debuff_ready_target_f',{t0:v.t0+.05,x:v.x,y:v.y,size:220*S,speed:1.6,tint:[1,.25,.18]});});
  
  k.fx('F','lenoa_unique_debuff_target_act',{t0:T.rainE-.45,x:FC.x,y:FC.y,size:820*S,rot:-20,speed:1,tint:[1,.2,.16]});k.fx('F','lenoa_unique_debuff_ready_target_f',{t0:T.rainE-.35,x:FC.x,y:FC.y,size:620*S,speed:1.2,tint:[1,.25,.18]});
  k.shake(T.rain,T.rainE-T.rain,3.5);k.shake(T.rainE-.4,.5,9);k.flash(T.rainE-.4,.18,'#ff2a2a',.3);
  
  k.fx('F','fei_30048_u4_attack_ready_target',{t0:T.kai,x:H.x,y:H.y,size:240*S,speed:1.2,rot:20});k.fx('F','fei_30048_u4_attack_ready_target',{t0:T.kai+.55,x:H.x,y:H.y,size:200*S,speed:1.3,rot:-30,flip:true});
  k.fx('F','30048_bangsang_eff_fire',{t0:T.bow,t1:T.fire+.02,loop:true,x:H.x,y:H.y,size:t=>lerp(90,200,backOut((t-T.bow)/.5))*S,rot:-ang*180/Math.PI-180,fi:.1,fo:0});
  
  const P=u=>({x:lerp(H.x,FC.x,u),y:lerp(H.y,FC.y,u)}),FD=T.hit-T.fire,rot=-ang*180/Math.PI-180;
  k.fx('F','30048_bangsang_eff_fire',{t0:T.fire,t1:T.hit+.02,loop:true,x:t=>P(easeIn((t-T.fire)/FD)).x,y:t=>P(easeIn((t-T.fire)/FD)).y,size:190*S,rot,fo:0});
  
  k.fx('F','beamshooter_attack_target',{t0:T.hit,x:FC.x,y:FC.y,size:760*S});k.fx('F','fx_story_explosion1',{t0:T.hit+.03,x:FC.x,y:FC.y,size:820*S});
  tg.forEach((i,n)=>{const f=F[i],t0=T.hit+.06+n*.07;k.fx('F','fei_30048_u4_attack_play_target_f1',{t0,x:f.x,y:f.y-10*S,size:300*S,flip:n%2===1});k.fx('B','fei_30048_u4_attack_play_target_b',{t0,x:f.x,y:f.bottom-6*S,size:330*S});
   k.fx('F','blazebell_30136_ux_all_attack_1_f2',{t0:t0+.45,t1:T.end,loop:true,off:n*.3,x:f.x,y:f.bottom-10*S,size:230*S,alpha:.9,fi:.35,fo:.45});});
  for(let i=1;i<7;i++){const u=easeIn(i/7),p=P(u);k.fx('F','30048_bangsang_eff_fire',{t0:T.fire+i/7*FD,t1:T.fire+i/7*FD+.28,loop:true,off:i*.07,x:p.x,y:p.y,size:(180-i*12)*S,rot,alpha:.7,fo:.25});}
  k.flash(T.fire,.15,'#ff8a2a',.25);k.flash(T.hit,.32,'#fff',.85);k.flash(T.hit+.28,.7,'#ff5a12',.28);k.invert(T.hit,.05);k.shake(T.hit,1.1,14);
  k.cutin({t0:T.cut,dur:T.cutD,col:'#ff3a1a',rot:-7,tops:[.0,.6],hs:[.38,.4],bar:.49,jy:.43,ty:.445,imgs:[{src:IMG,pos:'42% 22%',z:1.6},{src:IMG,pos:'72% 70%',z:1.35}],jp:'伏魔御廚子',title:'SHRINE',sub:'解 · DÉCOUPE  —  開 · SANCTUAIRE'});
 },
 frame(k,t){const S=k.S,C=k.C,{H,FC,tg,ang,cuts}=this._g,g=k.b2,f2=k.f2,W=k.W,Hh=k.H;
  const dk=.4*bump(t,.05,.6,T.dfade,T.end-.2)+.25*bump(t,T.kai,T.kai+.2,T.hit,T.hit+.3);if(dk>0){g.fillStyle=`rgba(10,0,0,${Math.min(.8,dk)})`;g.fillRect(0,0,W,Hh);}
  
  const d=bump(t,T.dom,T.dom+.5,T.dfade,T.end-.15),img=k.img['assets/pk/img/shrine.webp'];if(d>0&&img){g.save();g.globalAlpha=d*.85;const sc=Math.max(W/img.width,Hh/img.height)*(1.04+.03*win(t,T.dom,T.end));g.drawImage(img,W/2-img.width*sc/2,Hh/2-img.height*sc/2-20*S,img.width*sc,img.height*sc);
   g.globalAlpha=d*.45;g.globalCompositeOperation='multiply';g.fillStyle='#7a0010';g.fillRect(0,0,W,Hh);g.globalCompositeOperation='source-over';const gr=g.createRadialGradient(W/2,Hh*.45,Hh*.2,W/2,Hh*.45,Math.max(W,Hh)*.75);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.85)');g.globalAlpha=d;g.fillStyle=gr;g.fillRect(0,0,W,Hh);g.restore();}
  
  const kj=bump(t,T.kai,T.kai+.12,T.fire,T.fire+.3);if(kj>0){g.save();g.globalAlpha=kj*.32;g.font=`900 ${Math.round(320*S)}px "Noto Serif CJK JP","Yu Mincho",serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ff3a14';g.shadowColor='#ff3a14';g.shadowBlur=50*S;g.fillText('開',C.x,C.y-70*S);g.restore();}
  
  const lift=bump(t,.05,.5,T.fire,T.fire+.5),rec=bump(t,T.fire,T.fire+.04,T.fire+.1,T.fire+.6);
  k.mv(C,{y:-14*S*ease(lift)+10*S*rec,s:1+.04*lift,f:lift>0?`brightness(${(1+.18*lift).toFixed(3)}) saturate(${(1+.3*lift).toFixed(3)}) drop-shadow(0 0 ${(18*S*lift).toFixed(0)}px #ff2020)`:''});
  k.F.forEach((f,i)=>{let kb=0;for(const c of cuts){if(c.fi!==i)continue;const q=t-c.t0;if(q>=0&&q<.12)kb=Math.max(kb,1-q/.12);}const q=t-T.hit,kh=q>0&&q<.4?(1-q/.4):0,b=tg.includes(i)?win(t,T.hit+.4,T.hit+.9):0;
   k.mv(f,{x:Math.sin(t*90+i)*(kb*4+kh*10)*S,y:-kh*8*S,f:((b>0?`sepia(${(.4*b).toFixed(2)}) saturate(${(1+.7*b).toFixed(2)}) hue-rotate(${(-12*b).toFixed(0)}deg) `:'')+(kb>0?`brightness(${(1+.45*kb).toFixed(2)})`:'')).trim()});});
  k.zoom(1+.03*easeIO(bump(t,T.rain,T.rain+.6,T.rainE,T.kai+.2))+.04*easeIO(bump(t,T.bow,T.fire,T.hit,T.hit+.6)),t<T.kai?`${FC.x.toFixed(0)}px ${FC.y.toFixed(0)}px`:`${((H.x+FC.x)/2).toFixed(0)}px ${((H.y+FC.y)/2).toFixed(0)}px`);
 }});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-sukuna.js");}
/* pk-toji.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{const {clamp,ease,easeIn,easeIO,backOut,lerp,win,bump}=PK;
const FX=['system_stun_top_f','hit_slash_normal_01','hit_pierce','bg_effect_break_glassbreak_f','hit_blunt_normal_b_01','ruchet_30036_attack_play2_dust','ui_secred_heal_ground_end_b','chizuru_1060_u1_attack_ready_smoke_f','khalipe_all_attack_play_slash'];
const D='assets/pk/img/toji/',I=n=>D+n+'.webp';
const WAVE=['wave_b_08','wave_b_10','wave_b_11','wave_b_12','wave_b_13'].map(I);
const NAMES=['worm2','spear2','sss','fly','fly_dark','cloud_rod','chain','counter','pierce','ring','burst','blood','bstroke','spark','streak','glow','splash','arcs','lines','smoke','splat','iring','rings4','cut'];
const IMGS=[...NAMES.map(I),...WAVE];
const T={cut:.05,cutD:1.05,worm:1.1,end:5.1};
const SUB={spear:'天逆鉾 · LANCE CÉLESTE INVERSÉE  —  SOIN',katana:'釈魂刀 · SABRE FENDEUR D’ÂME  —  SAIGNEMENT',cloud:'蠅頭 · ESSAIM  —  游雲 · NUAGE JOUEUR  —  ÉTOURDIT'};
const LINE={spear:'Ta technique ? Je vais te l’arracher.',katana:'Ton corps, je m’en fiche. C’est ton âme que je coupe.',cloud:'Allez, les mouches… À table.'};
const TC=new Map();function tint(img,col){if(!img)return null;const key=img.src+col;let c=TC.get(key);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);TC.set(key,c);return c;}

function spr(g,img,o){if(!img||!(o.a>0))return;const cols=o.cols||1,rows=o.rows||1,i=Math.max(0,Math.min(cols*rows-1,o.i|0)),sw=img.width/cols,sh=img.height/rows;
 g.save();g.globalAlpha=Math.min(1,o.a);g.globalCompositeOperation=o.comp||'lighter';g.translate(o.x,o.y);if(o.rot)g.rotate(o.rot);if(o.fx)g.scale(-1,1);g.drawImage(img,(i%cols)*sw,Math.floor(i/cols)*sh,sw,sh,-o.w/2,-o.h/2,o.w,o.h);g.restore();}

function pic(g,img,x,y,w,h,rot=0,a=1,fx=false){if(!img||!(a>0))return;g.save();g.globalAlpha=Math.min(1,a);g.translate(x,y);if(rot)g.rotate(rot);if(fx)g.scale(-1,1);g.drawImage(img,-w/2,-h/2,w,h);g.restore();}
const wave=(G,im,t0,t,x,y,s,rot,col,fl,sp=28)=>{const q=t-t0,fi=Math.floor(q*sp);if(q<0||fi>=WAVE.length+2)return;spr(G,tint(im[WAVE[Math.min(fi,WAVE.length-1)]],col||'#fff'),{x,y,w:s,h:s,rot,fx:fl,a:fi<WAVE.length?1:1-(q*sp-WAVE.length)/2});};
if(!document.getElementById('pk-toji-css')){const s=document.createElement('style');s.id='pk-toji-css';s.textContent='body.pk-on-arsenal .tf-stage,body.pk-on-arsenal .tf-canvas,body.pk-on-arsenal .toji-worm,body.pk-on-arsenal .toji-swing,body.pk-on-arsenal .story-fighter[class*=toji-hit]>button::after{display:none!important}html body.pk-on-arsenal .story-fighter.arsenal-hit:not(#_a)>button,html body.pk-on-arsenal .story-fighter.uses-arsenal:not(#_a)>button{animation:none!important}';document.head.append(s);}

function chain(G,Gb,im,pts,S){const CH=im[I('chain')];if(!CH||pts.length<2)return;const L=20*S,w=7*S,cum=[0];
 for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y));const tot=cum[cum.length-1];let j=1;
 const at=d=>{while(j<cum.length-1&&cum[j]<d)j++;while(j>1&&cum[j-1]>d)j--;const a=pts[j-1],b=pts[j],q=(d-cum[j-1])/Math.max(1e-6,cum[j]-cum[j-1]);return {x:lerp(a.x,b.x,q),y:lerp(a.y,b.y,q),b:a.b||b.b};};
 const src=CH.height*.45;for(let d=0;d<tot;d+=L){const d1=Math.min(tot,d+L),p=at(d),q=at(d1),len=Math.hypot(q.x-p.x,q.y-p.y);if(len<.5)continue;const g=p.b?Gb:G;
  g.save();g.translate((p.x+q.x)/2,(p.y+q.y)/2);g.rotate(Math.atan2(q.y-p.y,q.x-p.x)+Math.PI/2);g.globalAlpha=p.b?.7:1;g.drawImage(CH,0,0,CH.width,Math.max(1,src*(d1-d)/L),-w/2,-len/2-.4,w,len+.8);g.restore();}}

function cloud(G,im,x,y,L,a,sw){const R=im[I('cloud_rod')],CH=im[I('chain')];if(!R)return;const w=L*56/186;
 const rod=(cx,cy,ang)=>{G.save();G.translate(cx,cy);G.rotate(ang+Math.PI/2);G.drawImage(R,-w/2,-L/2,w,L);G.restore();};
 const link=(x1,y1,x2,y2)=>{if(!CH)return;const d=Math.hypot(x2-x1,y2-y1),an=Math.atan2(y2-y1,x2-x1);G.save();G.translate((x1+x2)/2,(y1+y2)/2);G.rotate(an+Math.PI/2);G.drawImage(CH,-L*.05,-d/2,L*.1,d);G.restore();};
 const ex=Math.cos(a)*L/2,ey=Math.sin(a)*L/2,ch=L*.22;
 [[1,sw],[-1,-sw]].forEach(([sg,o])=>{const px=x+sg*ex,py=y+sg*ey,b=a+(sg>0?0:Math.PI)+o,qx=px+Math.cos(b)*ch,qy=py+Math.sin(b)*ch;link(px,py,qx,qy);rod(qx+Math.cos(b)*L/2,qy+Math.sin(b)*L/2,b);});
 rod(x,y,a);}
PK.define({who:c=>typeof isTojiName==='function'&&isTojiName(c,c),action:'arsenal',cls:'uses-arsenal',btn:'.arsenal-skill',total:T.end,fx:FX,sfx:{spear:'assets/pk/toji-spear.mp3',katana:'assets/pk/toji-katana.mp3',cloud:'assets/pk/toji-cloud.mp3'},sfxKey:imp=>['spear','katana','cloud'].includes(imp?.tojiWeapon)?imp.tojiWeapon:'spear',images:IMGS,
 setup(k){const S=k.S,C=k.C0,F=k.F0,w=k.imp.tojiWeapon||'spear';
  const ti=F[k.ti]?k.ti:0,f=F[ti];
  
  const WW=150*S,WH=WW*552/420,B={x:C.x+C.w*.42,y:C.top+C.h*.42},M={x:B.x-WW/2+WW*.45,y:B.y-WH+WH*.2};
  const G0={w,ti,f,B,WW,WH,M,P:{x:f.x,y:f.y}};this._g=G0;
  k.fx('B','chizuru_1060_u1_attack_ready_smoke_f',{t0:T.worm-.05,x:B.x,y:B.y-20*S,size:240*S,speed:1.1,alpha:.55});
  k.fx('F','ruchet_30036_attack_play2_dust',{t0:T.worm,x:B.x,y:C.top+6*S,size:240*S,speed:1.2,alpha:.75});
  k.cutin({t0:T.cut,dur:T.cutD,col:'#c9d2c4',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,imgs:[{src:I('cut'),pos:'38% 30%',z:1.55},{src:I('cut'),pos:'22% 86%',z:1.5}],jp:'天与呪縛',title:'ARSENAL',sub:SUB[w]||SUB.spear});
  this['s_'+w]?.(k,G0);},
 
 s_spear(k,g){const S=k.S,f=g.f;Object.assign(g,{spit:1.55,orb:2.0,tight:2.62,stab:2.82,yank:3.4,home:3.72,heal:3.78,back:4.1});
  g.R0=Math.max(f.w,f.h)*.78;g.ph0=Math.atan2(g.M.y-f.y,g.M.x-f.x)+.35;
  k.shake(g.spit,.15,4);k.shake(g.tight,.25,6);
    k.fx('F','bg_effect_break_glassbreak_f',{t0:g.stab+.08,x:f.x,y:f.y,size:500*S,speed:.85});
  k.fx('F','hit_slash_normal_01',{t0:g.yank+.02,x:f.x,y:f.y,size:320*S,rot:-30,speed:1,tint:[1,.3,.25]});
  k.fx('B','ui_secred_heal_ground_end_b',{t0:g.heal,x:k.C0.x,y:k.C0.bottom-8*S,size:280*S,speed:.9});
  k.flash(g.stab,.16,'#fff',.85);k.invert(g.stab+.03,.1);k.shake(g.stab,.6,13);k.flash(g.stab+.14,.4,'#b0121a',.14);k.shake(g.yank,.3,8);k.flash(g.heal,.5,'#5dff9a',.12);
  k.fx('B','chizuru_1060_u1_attack_ready_smoke_f',{t0:g.back,x:g.B.x,y:g.B.y-10*S,size:220*S,speed:1.3,alpha:.55,flip:true});},
 s_katana(k,g){const S=k.S,f=g.f;Object.assign(g,{spit:1.5,hang:1.86,stop:2.08,drop:2.2,soul:2.32,cut:2.95,pull:3.55,home:3.95,back:4.25});
  k.shake(g.spit,.15,4);k.flash(g.stop,.1,'#fff',.6);k.invert(g.stop,.07);
  k.fx('F','ruchet_30036_attack_play2_dust',{t0:g.drop,x:f.x,y:f.bottom+30*S,size:260*S,speed:1.2,alpha:.8});k.shake(g.drop+.06,.25,7);
  k.fx('F','khalipe_all_attack_play_slash',{t0:g.cut,x:f.x,y:f.y,size:330*S,rot:90,speed:1,tint:[1,.15,.12]});
  k.fx('F','hit_blunt_normal_b_01',{t0:g.cut+.02,x:f.x,y:f.y,size:380*S,speed:.8,tint:[1,.25,.2]});
  k.flash(g.cut,.16,'#fff',.55);k.flash(g.cut+.1,.7,'#9a0010',.24);k.shake(g.cut,.75,16);
  k.fx('B','chizuru_1060_u1_attack_ready_smoke_f',{t0:g.back,x:g.B.x,y:g.B.y-10*S,size:220*S,speed:1.3,alpha:.55,flip:true});},
 s_cloud(k,g){const S=k.S,f=g.f;Object.assign(g,{swarm:1.42,dark:2.1,cl:2.7,peak:3.08,smash:3.28,ret:3.75,home:4.1,back:4.3});
  const fl=[];for(let i=0;i<78;i++){const near=i%5===0;fl.push({d:k.rnd()*.95,lane:(k.rnd()-.5)*2,ph:k.rnd()*Math.PI*2,rf:.55+k.rnd()*.65,spd:(2.2+k.rnd()*2.2)*(k.rnd()<.5?-1:1),sz:near?(30+k.rnd()*16):(12+k.rnd()*16),near,wob:k.rnd()*9,bl:k.rnd()*Math.PI*2,bv:.9+k.rnd()*1.4});}g.flies=fl;
  const sm=[];for(let i=0;i<14;i++)sm.push({a:k.rnd()*Math.PI*2,r:.2+k.rnd()*.6,s:.7+k.rnd()*.7,d:k.rnd()*.6,rot:k.rnd()*6});g.puffs=sm;
  k.fx('F','hit_blunt_normal_b_01',{t0:g.smash,x:f.x,y:f.y-10*S,size:560*S,speed:.8,tint:[1,.96,.85]});
  k.fx('F','ruchet_30036_attack_play2_dust',{t0:g.smash+.03,x:f.x,y:f.bottom-10*S,size:420*S,speed:1,alpha:.95});
  k.fx('F','bg_effect_break_glassbreak_f',{t0:g.smash+.05,x:f.x,y:f.y,size:560*S,speed:.85});
  k.fx('F','system_stun_top_f',{t0:g.smash+.35,t1:T.end-.1,loop:true,x:f.x,y:f.top+4*S,size:190*S,fi:.2,fo:.3});
  k.flash(g.smash,.14,'#fff',.8);k.shake(g.smash,.8,20);k.shake(g.swarm+.2,1.2,2.5);
  k.fx('B','chizuru_1060_u1_attack_ready_smoke_f',{t0:g.back,x:g.B.x,y:g.B.y-10*S,size:220*S,speed:1.3,alpha:.55,flip:true});},
 
 frame(k,t){if(t>T.worm-.1&&t<T.end-.3)k.top();const S=k.S,g=this._g,G=k.f2,Gb=k.b2,W=k.W,H=k.H,im=k.img,{w,f,B,WW,WH,M}=g;
  const dk=.42*bump(t,0,.35,g.back||4,T.end-.2);if(dk>0){Gb.fillStyle=`rgba(4,6,8,${dk.toFixed(3)})`;Gb.fillRect(0,0,W,H);}
  
  const out=t>=T.worm?backOut((t-T.worm)/.42):0,gone=easeIn((t-g.back)/.3),wv=out*(1-gone);
  const pre=bump(t,g.spit-.3,g.spit-.08,g.spit-.04,g.spit),spit=bump(t,g.spit-.04,g.spit,g.spit+.05,g.spit+.3),gulp=bump(t,g.home-.05,g.home,g.home+.05,g.home+.25);
  const swarmK=w==='cloud'?bump(t,g.swarm-.1,g.swarm+.05,g.swarm+.9,g.swarm+1.1):0;
  if(wv>.01){const ww=WW*(.65+.35*wv),wh=ww*552/420,sx=1+.12*pre-.08*spit+.1*gulp+.05*swarmK,sy=1-.1*pre+.16*spit-.08*gulp+.06*swarmK;
   G.save();G.filter=`drop-shadow(0 ${(5*S).toFixed(0)}px ${(9*S).toFixed(0)}px rgba(0,0,0,.7))`;G.translate(B.x,B.y+(1-wv)*46*S);G.rotate(Math.sin(t*5)*.04+swarmK*Math.sin(t*40)*.02);G.scale(sx,sy);G.globalAlpha=Math.min(1,wv*1.6);G.drawImage(im[I('worm2')],-ww/2,-wh,ww,wh);G.restore();
   if(spit>0){spr(G,tint(im[I('splat')],'#1a0f18'),{x:M.x+10*S,y:M.y-12*S,w:150*S*(1+spit*.4),h:150*S*(1+spit*.4),rot:-.9,a:spit*.9,comp:'source-over'});spr(G,im[I('burst')],{x:M.x,y:M.y,w:180*S,h:90*S,rot:-1.2,a:spit,rows:2,i:0});}}
  const lift=bump(t,.05,.45,g.back||4,(g.back||4)+.5);k.mv(k.C,{y:-10*S*ease(lift),s:1+.025*lift,f:lift>0?`brightness(${(1+.1*lift).toFixed(3)}) contrast(${(1+.08*lift).toFixed(3)})`:''});
  const tp=k.F[g.ti];this['f_'+w]?.(k,t,{S,G,Gb,im,f,M,tp});},
 
 f_spear(k,t,{S,G,Gb,im,f,M,tp}){const g=this._g,L=150*S,SP=im[I('spear2')],SH=L*56/520;
  const R=tt=>g.R0*(1-.38*easeIO(win(tt,g.tight,g.tight+.18)));
  
  const pos=(s,tt)=>{if(s<g.orb){const u=easeIn(win(s,g.spit,g.orb))*.7+win(s,g.spit,g.orb)*.3,e={x:f.x+Math.cos(g.ph0)*R(tt),y:f.y+Math.sin(g.ph0)*R(tt)*.62},c={x:lerp(M.x,e.x,.5)-90*S,y:Math.min(M.y,e.y)-120*S};
    return {x:(1-u)*(1-u)*M.x+2*(1-u)*u*c.x+u*u*e.x,y:(1-u)*(1-u)*M.y+2*(1-u)*u*c.y+u*u*e.y,b:false};}
   const a=g.ph0+win(s,g.orb,g.tight)*Math.PI*2.6;return {x:f.x+Math.cos(a)*R(tt),y:f.y+Math.sin(a)*R(tt)*.62,b:Math.sin(a)<-.15,a};};
  const head=Math.min(t,g.tight);const tip=t<g.tight?pos(t,t):pos(g.tight,t);
  let spX=tip.x,spY=tip.y,spA=0;
  if(t>=g.spit&&t<g.tight){const p2=pos(Math.max(g.spit,t-.02),t);spA=Math.atan2(tip.y-p2.y,tip.x-p2.x);}
  
  const stK=easeIn(win(t,g.stab-.12,g.stab));if(t>=g.tight){const e=pos(g.tight,t);spX=lerp(e.x,f.x,stK);spY=lerp(e.y,f.y-L*.18,stK);spA=lerp(Math.atan2(f.y-e.y,f.x-e.x),Math.PI/2+.25,ease(win(t,g.tight,g.stab-.12)));if(t<g.stab-.12){spX+=Math.cos(t*40)*3*S;}}
  
  const yk=easeIO(win(t,g.yank,g.home));if(t>=g.yank){spX=lerp(f.x,M.x,yk);spY=lerp(f.y-L*.18,M.y,yk);spA=Math.atan2(f.y-M.y,f.x-M.x)+Math.PI*yk*0;}
  
  if(t>=g.spit&&t<g.home+.02){const pts=[];const n=60;for(let i=0;i<=n;i++){const s=lerp(g.spit,head,i/n);pts.push(pos(s,t));}
   if(t>=g.tight)pts.push({x:spX,y:spY,b:false});
   if(t>=g.yank){const u=easeIO(win(t,g.yank,g.yank+.22));for(let i=0;i<pts.length;i++){const q=i/(pts.length-1),lx=lerp(M.x,spX,q),ly=lerp(M.y,spY,q);pts[i]={x:lerp(pts[i].x,lx,u),y:lerp(pts[i].y,ly,u),b:pts[i].b&&u<.5};}}
   const tail=t>=g.yank?pts.slice(0,Math.max(2,Math.round(pts.length*(1-.0*yk)))):pts;chain(G,Gb,im,tail,S);}
  
  if(t>=g.spit&&t<g.home+.02&&SP){const sc=t<g.orb?.6+.4*ease(win(t,g.spit,g.orb)):1-.4*yk,bk=t<g.tight&&tip.b;const gg=bk?Gb:G;
   const ox=Math.cos(spA)*L*.32*sc,oy=Math.sin(spA)*L*.32*sc;gg.save();gg.translate(spX-ox,spY-oy);gg.rotate(spA);gg.drawImage(SP,-L*sc/2,-SH*sc/2,L*sc,SH*sc);gg.restore();
   if(t<g.tight)spr(G,tint(im[I('streak')],'#e8eeff'),{x:spX-Math.cos(spA)*50*S,y:spY-Math.sin(spA)*50*S,w:140*S,h:40*S,rot:spA+Math.PI,a:.55});}
  
  const sq=bump(t,g.tight,g.tight+.12,g.stab,g.stab+.1);
  
  const q=t-g.stab;if(q>=0&&q<1.3){
   if(q<.35)spr(G,im[I('glow')],{x:f.x,y:f.y,w:lerp(140,360,ease(q/.15))*S,h:lerp(140,360,ease(q/.15))*S,a:(1-q/.35)*.55});
   const ir=ease(q/.7);if(q<.9)spr(G,im[I('iring')],{x:f.x,y:f.y,w:lerp(100,330,ir)*S,h:lerp(100,330,ir)*S,rot:q*7,a:(1-win(q,.35,.9))*.95});
   if(q<.6)spr(G,tint(im[I('iring')],'#ff3a3a'),{x:f.x,y:f.y,w:lerp(80,250,ir)*S,h:lerp(80,250,ir)*S,rot:-q*9,a:(1-win(q,.2,.6))*.7});
   const pi=Math.floor(q*22);if(pi<6)spr(G,im[I('pierce')],{x:f.x,y:f.y+60*S,w:300*S,h:300*S,rot:Math.PI,a:1,cols:3,rows:2,i:pi});
   const bi=Math.floor((q-.03)*28);if(bi>=0&&bi<16)spr(G,tint(im[I('blood')],'#9a0c16'),{x:f.x,y:f.y+20*S,w:200*S,h:200*S,a:1-bi/22,comp:'source-over',cols:4,rows:4,i:bi});}
  const yq=t-g.yank;if(yq>=0&&yq<.6){spr(G,im[I('bstroke')],{x:f.x,y:f.y,w:300*S,h:300*S,rot:-.6,a:1-yq/.6,cols:2,rows:2,i:Math.floor(yq*14)%4});const si=Math.floor(yq*12);if(si<4)spr(G,tint(im[I('splash')],'#7a0810'),{x:f.x-30*S,y:f.y+20*S,w:220*S,h:220*S,rot:-2.3,a:1-si/5,comp:'source-over',cols:2,rows:2,i:si});}
  const kh=q>0&&q<.45?1-q/.45:0,yh=yq>0&&yq<.3?1-yq/.3:0,ivr=bump(t,g.stab,g.stab+.05,g.yank-.2,g.yank);
  if(tp)k.mv(tp,{x:Math.sin(t*95)*(kh*12+yh*8+sq*3)*S,y:kh*8*S,s:1-sq*.07,r:kh*3-yh*5,f:(kh>0?`brightness(${(1+.6*kh).toFixed(2)}) `:'')+(ivr>0?`grayscale(${(.75*ivr).toFixed(2)}) contrast(${(1+.2*ivr).toFixed(2)})`:'')});
  const hl=bump(t,g.heal,g.heal+.2,T.end-.6,T.end-.2);if(hl>0){k.mv(k.C,{f:`brightness(${(1+.2*hl).toFixed(2)}) drop-shadow(0 0 ${(16*S*hl).toFixed(0)}px #5dff9a)`});
   for(let j=0;j<10;j++){const qq=((t-g.heal)*.8+j*.1)%1;spr(G,tint(im[I('spark')],'#7dffb0'),{x:k.C.x+Math.sin(j*2.4)*k.C.w*.42,y:k.C.bottom-qq*k.C.h*1.05,w:36*S,h:36*S,rot:j,a:hl*(1-qq)*.8});}}
  k.zoom(1+.03*easeIO(bump(t,g.orb,g.stab,g.yank+.2,g.home+.4)),`${f.x.toFixed(0)}px ${f.y.toFixed(0)}px`);},
 
 f_katana(k,t,{S,G,Gb,im,f,M,tp}){const g=this._g,SW=im[I('sss')],Hs=175*S,Ws=Hs*131/620;
  const sword=(x,y,rot,a=1,sc=1,gg=G)=>{if(SW)pic(gg,SW,x,y,Ws*sc,Hs*sc,rot,a);};
  const hx=f.x,hy=f.bottom+Hs*.42,gy=Math.max(Hs*.3,f.top-Hs*.25);   
  const stopK=bump(t,g.stop,g.stop+.04,g.cut-.03,g.cut+.02);
  if(stopK>0)k.filter(`grayscale(${stopK.toFixed(2)}) contrast(${(1+.25*stopK).toFixed(2)}) brightness(${(1-.12*stopK).toFixed(2)})`);
  
  if(t>=g.spit&&t<g.hang){const u=easeIO(win(t,g.spit,g.hang)),x=lerp(M.x,hx,u),y=lerp(M.y,hy,u)-Math.sin(u*Math.PI)*120*S,r=u*Math.PI*5-Math.PI;
   for(let j=3;j>=1;j--)sword(x-(hx-M.x)*.02*j,y+12*S*j,r-j*.35,.18,.6+.4*u);sword(x,y,r,1,.6+.4*u);}
  
  if(t>=g.hang&&t<g.drop){const u=ease(win(t,g.hang,g.hang+.15)),r=lerp(Math.PI*4,Math.PI*4,u);sword(hx,hy+(1-u)*14*S+Math.sin(t*30)*1.5*S,r);
   const gl=bump(t,g.stop-.05,g.stop,g.stop+.03,g.stop+.2);if(gl>0)spr(G,im[I('spark')],{x:hx+4*S,y:hy-Hs*.4,w:150*S,h:150*S,rot:t*3,a:gl});}
  
  if(t>=g.drop&&t<g.pull){const u=easeIn(win(t,g.drop,g.drop+.07)),y=lerp(hy,gy,u);sword(hx,y,0,1-.0*u);
   if(t<g.drop+.2){spr(G,tint(im[I('streak')],'#ffffff'),{x:hx,y:lerp(hy,gy,.5),w:f.h*1.6,h:70*S,rot:Math.PI/2,a:(1-win(t,g.drop+.05,g.drop+.2))*.9});spr(G,im[I('counter')],{x:hx,y:f.y,w:340*S,h:340*S,rot:Math.PI/2-.1,a:1-win(t,g.drop+.04,g.drop+.3)});}}
  
  const art=tp&&tp.el&&tp.el.querySelector('img');const sq=t-g.soul;
  if(art&&art.complete&&sq>=0&&t<g.cut+.7){const rise=ease(win(sq,0,.45)),open=easeIO(win(t,g.cut-.25,g.cut+.15)),fade=1-win(t,g.cut+.1,g.cut+.65),cw=f.w*(.95+.16*rise),ch=f.h*(.95+.16*rise),ox=f.x-cw/2+rise*10*S,oy=f.y-ch/2+rise*12*S;
   [-1,1].forEach(sd=>{G.save();G.globalAlpha=(.55+.25*Math.sin(t*20))*fade*Math.min(1,rise*2);G.globalCompositeOperation='screen';G.translate(f.x+sd*open*cw*.32,oy+ch/2+open*10*S);G.rotate(sd*open*.18);G.translate(-f.x,-(oy+ch/2));
    G.beginPath();if(sd<0)G.rect(ox-20*S,oy-20*S,cw/2+20*S,ch+40*S);else G.rect(f.x,oy-20*S,cw/2+20*S,ch+40*S);G.clip();G.filter=`grayscale(1) brightness(2) contrast(.8) drop-shadow(0 0 ${(10*S).toFixed(0)}px #cfe8ff)`;G.drawImage(art,ox,oy,cw,ch);G.filter='none';G.restore();});
   if(open>0&&open<1)spr(G,tint(im[I('streak')],'#ff2b2b'),{x:f.x,y:f.y,w:ch*1.3,h:40*S,rot:Math.PI/2,a:Math.sin(open*Math.PI)});}
  
  const cq=t-g.cut;wave(G,im,g.cut,t,f.x,f.y,460*S,Math.PI/2+.08,'#ffffff',false);wave(G,im,g.cut+.06,t,f.x,f.y,380*S,Math.PI/2-.12,'#ffd2cc',true);
  if(cq>=0&&cq<.35)spr(G,im[I('arcs')],{x:f.x,y:f.y,w:440*S,h:440*S,rot:1.5,a:1-cq/.35});
  const bi=Math.floor((cq-.04)*26);if(bi>=0&&bi<16)spr(G,tint(im[I('blood')],'#9a0c16'),{x:f.x,y:f.y,w:260*S,h:260*S,a:1-bi/22,comp:'source-over',cols:4,rows:4,i:bi});
  if(t>=g.pull&&t<g.home+.02){const u=easeIO(win(t,g.pull,g.home)),x=lerp(hx,M.x,u),y=lerp(gy,M.y,u)-Math.sin(u*Math.PI)*90*S;sword(x,y,u*Math.PI*4,1,1-.4*u);}
  
  if(t>g.cut+.4){for(let j=0;j<3;j++){const qq=((t-g.cut-.4)+j*.33)%1,si=Math.floor(qq*6);if(si<4)spr(G,tint(im[I('splash')],'#8a0a14'),{x:f.x+(j-1)*f.w*.26,y:f.y+f.h*(.02+qq*.35),w:100*S,h:100*S,a:.9*(1-qq),comp:'source-over',cols:2,rows:2,i:si});}}
  const kh=cq>0&&cq<.5?1-cq/.5:0,bl=win(t,g.cut+.3,g.cut+.8),dq=t-g.drop-.06,dh=dq>0&&dq<.2?1-dq/.2:0;
  if(tp)k.mv(tp,{x:Math.sin(t*95)*kh*15*S,y:dh*4*S,r:kh*5,f:(kh>0?`brightness(${(1+.7*kh).toFixed(2)}) `:'')+(bl>0?`sepia(${(.5*bl).toFixed(2)}) saturate(${(1+1.2*bl).toFixed(2)}) hue-rotate(-25deg) brightness(${(1-.12*bl*(1+Math.sin(t*6))*.5).toFixed(2)})`:'')});
  k.zoom(1+.05*easeIO(bump(t,g.stop-.1,g.stop+.1,g.cut+.25,g.cut+.7)),`${f.x.toFixed(0)}px ${f.y.toFixed(0)}px`);},
 
 f_cloud(k,t,{S,G,Gb,im,f,M,tp}){const g=this._g,FL=im[I('fly')],FD=im[I('fly_dark')],rx=f.w*.95,ry=f.h*.62;
  
  const haze=bump(t,g.dark-.4,g.dark+.3,g.smash,g.smash+.35);
  g.puffs.forEach(p=>{const a=p.a+t*.6,r=p.r,x=f.x+Math.cos(a)*rx*r,y=f.y+Math.sin(a)*ry*r,bl=t>g.smash?ease(win(t,g.smash,g.smash+.5)):0;
   spr(Math.sin(a)<0?Gb:G,tint(im[I('smoke')],'#07050a'),{x:x+Math.cos(a)*bl*200*S,y:y+Math.sin(a)*bl*140*S,w:150*S*p.s*(1+bl),h:150*S*p.s*(1+bl),rot:p.rot+t*.4,a:haze*.85*clamp((t-g.dark+.4-p.d*.4)/.3),comp:'source-over'});});
  
  const ar=g.swarm+.55;
  for(const p of g.flies){const t0=g.swarm+p.d;if(t<t0)continue;const u=(t-t0)/.55;let x,y,vx,vy,back=false;
   if(u<1){const e=ease(u),cx=lerp(M.x,f.x,.5)+p.lane*90*S,cy=Math.min(M.y,f.y)-60*S+p.lane*40*S,ex=f.x+Math.cos(p.ph)*rx*p.rf,ey=f.y+Math.sin(p.ph)*ry*p.rf;
    x=(1-e)*(1-e)*M.x+2*(1-e)*e*cx+e*e*ex;y=(1-e)*(1-e)*M.y+2*(1-e)*e*cy+e*e*ey;vx=ex-M.x;vy=ey-M.y;}
   else{const a=p.ph+(t-t0-.55)*p.spd;x=f.x+Math.cos(a)*rx*p.rf+Math.sin(t*p.wob)*4*S;y=f.y+Math.sin(a)*ry*p.rf+Math.cos(t*p.wob*1.3)*4*S;vx=-Math.sin(a)*p.spd;vy=0;back=Math.sin(a)<-.1;}
   let al=Math.min(1,u*4);if(t>g.smash){const q=t-g.smash,dx=x-f.x,dy=y-f.y,dd=Math.hypot(dx,dy)||1,v=(380+p.bv*260)*S*(1-Math.exp(-q*4))/4;x+=dx/dd*v;y+=dy/dd*v-q*q*40*S;al*=1-win(q,.25,.8);back=false;}
   if(al<=0)continue;const sz=p.sz*S*(1+.12*Math.sin(t*30+p.bl)),img=p.near?FL:FD;pic(back?Gb:G,img,x,y,sz,sz*173/150,Math.sin(t*14+p.bl)*.25,al*(p.near?1:.95),vx>0);}
  
  const bd=bump(t,g.dark,g.dark+.3,g.smash,g.smash+.2);
  
  const L=82*S;
  if(t>=g.cl&&t<g.smash){const u=win(t,g.cl,g.peak),d=win(t,g.peak,g.smash),px=f.x-f.w*1.45,py=f.y+f.h*.1,x=u<1?lerp(M.x,px,ease(u)):lerp(px,f.x-f.w*.15,easeIn(d)),y=u<1?lerp(M.y,py,ease(u))-Math.sin(u*Math.PI)*90*S:lerp(py,f.y,easeIn(d));
   cloud(G,im,x,y,L*(u<1?.6+.4*u:1),u<1?t*18:t*18*(1-d)+d*Math.PI/2,u<1?.9:lerp(1.1,.25,d));
   if(d>0)spr(G,tint(im[I('streak')],'#ffe6c8'),{x:x-60*S,y,w:170*S,h:50*S,rot:0,a:d*.8});}
  else if(t>=g.smash&&t<g.ret){const q=t-g.smash;cloud(G,im,f.x-f.w*.15-Math.min(1,q*3)*30*S,f.y+Math.sin(q*30)*3*S*(1-q),L,Math.PI/2,.25+q*.5);}
  else if(t>=g.ret&&t<g.home+.02){const u=easeIO(win(t,g.ret,g.home));cloud(G,im,lerp(f.x,M.x,u),lerp(f.y-40*S,M.y,u)-Math.sin(u*Math.PI)*70*S,L*(1-.4*u),t*20,.8);}
  const q=t-g.smash;if(q>=0&&q<.8){spr(G,im[I('glow')],{x:f.x,y:f.y,w:lerp(160,560,ease(q/.15))*S,h:lerp(160,560,ease(q/.15))*S,a:(1-q/.45)*.6});
   if(q<.25)spr(G,im[I('burst')],{x:f.x,y:f.y,w:700*S,h:350*S,rot:Math.PI,a:q<.08?1:1-(q-.08)/.17,rows:2,i:q<.06?0:1});
   const ri=Math.floor(q*14);if(ri<4)spr(G,im[I('rings4')],{x:f.x,y:f.bottom-6*S,w:520*S,h:520*S*.5,rot:0,a:1-ri/5,cols:4,rows:1,i:ri});
   const rr=ease(q/.45);if(q<.45)spr(G,im[I('ring')],{x:f.x,y:f.y+f.h*.3,w:lerp(80,760,rr)*S,h:lerp(80,760,rr)*S*.42,a:(1-rr)*.85});
   const si=Math.floor(q*12);if(si<4)spr(G,tint(im[I('splash')],'#3b2f3a'),{x:f.x,y:f.y+20*S,w:380*S,h:380*S,a:1-si/5,comp:'source-over',cols:2,rows:2,i:si});}
  const e=q>0&&q<.4?1-q/.4:0,st=win(t,g.smash+.3,g.smash+.5);
  if(tp)k.mv(tp,{x:Math.sin(t*7)*4*S*st,y:e*16*S,s:1-e*.12,r:Math.sin(t*5)*3*st,f:bd>0?`brightness(${(1-.65*bd).toFixed(2)}) saturate(${(1-.5*bd).toFixed(2)})`:(st>0?`grayscale(${(.6*st).toFixed(2)}) brightness(${(1-.15*st).toFixed(2)})`:(e>0?`brightness(${(1+e*.6).toFixed(2)})`:''))});
  k.zoom(1+.035*easeIO(bump(t,g.swarm+.3,g.dark+.3,g.smash+.3,g.home+.3)),`${f.x.toFixed(0)}px ${f.y.toFixed(0)}px`);}
});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-toji.js");}
/* pk-shanks.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const D='assets/pk/img/shanks/km_',FXN=['blade_0','blade_1','blade_2','spike_2','spike_3','line_1','burst_red','burst_black'],U=n=>D+n+'.webp';
const SLOW=1.65; 
const OFF=1.0; 
const T={hit:.4,full:.85,close:1.5,shut:1.8,slash:2.0,fin:2.32,end:3.4};
window.PK_KM_SFX=1; 
(()=>{const id='pk-shanks-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;s.textContent='body.pk-on-kamusari .km-layer{display:none!important}html body.pk-on-kamusari .story-fighter:not(#_a)>button,html body.pk-on-kamusari .story-fighter.km-cowed:not(#_a),body.pk-on-kamusari .story-arena,body.pk-on-kamusari .km-quake{animation:none!important}.km-half{pointer-events:none!important}';document.head.append(s);})();
const art=k=>k.C0.el?.querySelector('img')?.getAttribute('src')||'';
const rnd=(a,b)=>a+Math.random()*(b-a),c01=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=c01(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-c01(v),3),ei=v=>Math.pow(c01(v),3);
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}


let KBUF=null,kload=null;function loadK(ac){if(KBUF||kload||!ac)return;kload=fetch('assets/shanks-kamusari.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>{KBUF=b;}).catch(()=>{kload=null;});}
function kmSound(ac,dest,t0,speed,buf,keep){const at=s=>t0+s*SLOW/speed;let nb=null;const noise=()=>{if(nb)return nb;const n=ac.sampleRate*.5|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return nb=b;};
 const shing=(t,vol)=>{const s=keep(ac.createBufferSource());s.buffer=noise();const f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=2.5;f.frequency.setValueAtTime(2500,t);f.frequency.exponentialRampToValueAtTime(7000,t+.09);const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+.16);s.connect(f);f.connect(g);g.connect(dest);s.start(t);s.stop(t+.2);
  for(const fr of [2600,3900]){const o=keep(ac.createOscillator()),og=ac.createGain();o.frequency.value=fr*(.97+Math.random()*.06);og.gain.setValueAtTime(vol*.12,t);og.gain.exponentialRampToValueAtTime(.0005,t+.35);o.connect(og);og.connect(dest);o.start(t);o.stop(t+.4);}};
 const thump=(t,f0,f1,dur,vol)=>{const o=keep(ac.createOscillator()),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.05);};
 if(buf){const a=keep(ac.createBufferSource());a.buffer=buf;a.playbackRate.value=speed;a.connect(dest);a.start(at(Math.max(0,T.hit-.3)),0,1.15);const b=keep(ac.createBufferSource());b.buffer=buf;b.playbackRate.value=speed;b.connect(dest);b.start(at(T.fin-.1),1.2);}
 thump(at(T.hit),80,28,.9,.7);thump(at(T.shut),120,40,.35,.35);for(let i=0;i<5;i++)shing(at(T.slash+i*.055),.45);shing(at(T.fin),.7);thump(at(T.fin),95,26,1.2,.9);}
window.kmSound=kmSound;window.kmOFF=OFF; 
function playSound(speed){try{const ac=typeof gameAudio==='function'?gameAudio():null;if(!ac)return;loadK(ac);if(!(typeof state!=='undefined'&&state?.sound))return;const g=ac.createGain();g.gain.value=.9;g.connect(ac.destination);
 kmSound(ac,g,ac.currentTime+.03+OFF/(speed||1),speed||1,KBUF,n=>{if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(n,g);return n;});}catch{}}
setTimeout(()=>{try{loadK(typeof gameAudio==='function'?gameAudio():null);}catch{}},1500);


function boltPts(ax,ay,bx,by,jag=.3,depth=5){let pts=[[ax,ay],[bx,by]],amp=Math.hypot(bx-ax,by-ay)*jag;for(let d=0;d<depth;d++){const out=[pts[0]];for(let i=0;i<pts.length-1;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,o=rnd(-amp,amp);out.push([(x1+x2)/2-dy/L*o,(y1+y2)/2+dx/L*o],pts[i+1]);}pts=out;amp*=.55;}return pts;}
function drawBolt(g,pts,w,a){if(a<=0)return;const path=()=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);};g.save();g.lineJoin='round';g.lineCap='round';g.globalCompositeOperation='lighter';
 path();g.strokeStyle=`rgba(255,20,40,${.3*a})`;g.lineWidth=w*6;g.shadowColor='#ff001e';g.shadowBlur=16;g.stroke();g.shadowBlur=0;path();g.strokeStyle=`rgba(255,55,70,${a})`;g.lineWidth=w*2.8;g.stroke();
 g.globalCompositeOperation='source-over';path();g.strokeStyle=`rgba(5,0,2,${a})`;g.lineWidth=w*1.4;g.stroke();g.restore();}
class Spark{constructor(x,y,ang,len,t0,life,w){Object.assign(this,{x,y,ang,len,t0,life,w});this.next=0;this.regen();}
 regen(){const bx=this.x+Math.cos(this.ang)*this.len,by=this.y+Math.sin(this.ang)*this.len;this.pts=boltPts(this.x,this.y,bx,by);
  this.fork=Math.random()<.5?(()=>{const k=this.pts[Math.floor(this.pts.length*rnd(.3,.7))],a=this.ang+rnd(-1.2,1.2),L=this.len*rnd(.3,.6);return boltPts(k[0],k[1],k[0]+Math.cos(a)*L,k[1]+Math.sin(a)*L,.35,3);})():null;}
 draw(g,t){const u=(t-this.t0)/this.life;if(u>1)return false;if(u<0)return true;if(t>this.next){this.regen();this.next=t+rnd(.03,.055);}
  const a=(u<.2?u/.2:1-sm((u-.5)/.5))*(Math.random()<.18?.3:1);drawBolt(g,this.pts,this.w,a);if(this.fork)drawBolt(g,this.fork,this.w*.6,a);return true;}}


function edgeLayer(src,dw,dh,S){const a=document.createElement('canvas');a.width=dw;a.height=dh;const ga=a.getContext('2d');ga.drawImage(src,0,0,dw,dh);ga.globalCompositeOperation='difference';const o=Math.max(1,1.3*S);ga.drawImage(src,o,o,dw,dh);
 const b=document.createElement('canvas');b.width=dw;b.height=dh;const gb=b.getContext('2d');gb.filter='grayscale(1) brightness(.22)';gb.drawImage(src,0,0,dw,dh);gb.filter='grayscale(1) brightness(5) contrast(1.3)';gb.globalCompositeOperation='lighter';gb.drawImage(a,0,0);gb.filter='none';
 gb.globalCompositeOperation='multiply';gb.fillStyle='#ff1c2c';gb.fillRect(0,0,dw,dh);return b;}
function bgOf(el){for(let e=el;e&&e!==document.documentElement;e=e.parentElement){const bi=getComputedStyle(e).backgroundImage;const m=bi&&bi.match(/url\(["']?([^"')]+)["']?\)/);if(m)return {el:e,url:m[1]};}return null;}
function buildNeg(k,W,H,S,skip){const c=document.createElement('canvas');c.width=Math.round(W);c.height=Math.round(H);const g=c.getContext('2d');g.fillStyle='#080204';g.fillRect(0,0,W,H);
 const st=k.back.getBoundingClientRect();let ok=true;const bg=bgOf(k.arena);
 if(bg){const im=bgImg(bg.url);if(im.complete&&im.naturalWidth){const r=bg.el.getBoundingClientRect(),sc=Math.max(r.width/im.naturalWidth,r.height/im.naturalHeight),w=im.naturalWidth*sc,h=im.naturalHeight*sc,x=r.left-st.left+(r.width-w)/2,y=r.top-st.top+(r.height-h)/2;
   const ex=x<0?-x:0,ey=y<0?-y:0;g.globalCompositeOperation='lighter';g.drawImage(edgeLayer(im,Math.round(w),Math.round(h),S),x,y);} else ok=false;}
 for(const b of k.arena.querySelectorAll('.story-fighter>button')){if(b===skip)continue;const r=b.getBoundingClientRect(),x=r.left-st.left,y=r.top-st.top;const im=b.querySelector('img');
  g.save();g.globalCompositeOperation='source-over';g.fillStyle='#080204';g.fillRect(x,y,r.width,r.height);g.restore();
  if(im&&im.complete&&im.naturalWidth){const ir=im.getBoundingClientRect();g.save();g.beginPath();g.rect(x,y,r.width,r.height);g.clip();g.globalCompositeOperation='lighter';g.drawImage(edgeLayer(im,Math.round(ir.width),Math.round(ir.height),S),ir.left-st.left,ir.top-st.top);g.restore();}
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,40,55,.9)';g.lineWidth=1.6*S;g.strokeRect(x+1,y+1,r.width-2,r.height-2);g.restore();}
 return {c,ok};}
const BGI=new Map();function bgImg(u){let i=BGI.get(u);if(!i){i=new Image();i.src=u;BGI.set(u,i);}return i;}


function drawCut(g,c,t,im){const u=(t-c.t0)/c.life;if(u<0||u>1)return;const img=im[U(c.img)];if(!img||!img.width)return;const grow=eo(u/.12),a=u<.12?1:1-sm((u-.25)/.75),L=c.len*grow,w=c.w*(1-.35*sm((u-.2)/.8));
 g.save();g.translate(c.x,c.y);g.rotate(c.ang+Math.PI/2);g.globalCompositeOperation='lighter';g.globalAlpha=.75*a;g.shadowColor='#ff001e';g.shadowBlur=26;g.drawImage(tint(img,'#ff1a2e'),-w*1.2,-L/2,w*2.4,L);
 g.shadowBlur=0;g.globalCompositeOperation='source-over';g.globalAlpha=a;g.drawImage(tint(img,'#050002'),-w*.75,-L/2,w*1.5,L);g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(tint(img,'#fff2f2'),-w*.28,-L*.47,w*.56,L*.94);g.restore();}

PK.define({who:c=>typeof isShanksName==='function'&&isShanksName(c,c),action:'kamusari',cls:'uses-kamusari',btn:'.kamusari-skill',total:OFF+T.end*SLOW+.6,fx:[],images:FXN.map(U),
 setup(k){const imp=k.imp||{},F=k.F0;let ti=k.ti;if(!F[ti])ti=F.findIndex(Boolean);
  const top=document.createElement('canvas');top.className='km-top';top.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';k.dom.append(top);
  this._g={ti,top,sparks:[],cuts:[],acc:0,last:0,struck:false,flurry:false,neg:null,clone:null,FA:-.42};
  k.cutin({t0:.05,dur:OFF,col:'#e0141e',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:art(k),pos:'50% 30%',z:1.05},{src:art(k),pos:'50% 50%',z:1.05}],title:'KAMUSARI',sub:'HAKI DES ROIS'});
  k.shake(OFF+T.hit*SLOW,.6*SLOW,12);k.shake(OFF+T.fin*SLOW,.7*SLOW,16);k.shake(OFF+T.slash*SLOW,(T.fin-T.slash)*SLOW,4);
  playSound(k.speed||1);},
 frame(k,t){t=(t-OFF)/SLOW;if(t<0)return;const G=k.f2,W=k.W,H=k.H,im=k.img,s=this._g,C=k.C0,f=k.F0[s.ti]||k.F0.find(Boolean);if(!C||!f)return;
  const S=C.h/198,dpr=Math.min(1.25,devicePixelRatio||1),dt=Math.max(0,t-s.last);s.last=t;
  
  const tc=s.top;if(tc.width!==Math.round(W*dpr)||tc.height!==Math.round(H*dpr)){tc.width=Math.round(W*dpr);tc.height=Math.round(H*dpr);}const g=tc.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
  const cx=C.x,cy=C.y,cl=C.x-C.w/2,ct=C.y-C.h/2,RMAX=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy))+60*S;
  const hole=(gg)=>{gg.rect(0,0,W,H);gg.rect(cl+C.w,ct,-C.w,C.h);}; 
  if(!s.neg||(!s.neg.ok&&t<T.close))s.neg=buildNeg(k,W,H,S,C.el);
  
  const pre=sm(t/.3)*(1-sm((t-T.hit)/.1));if(pre>0){G.save();G.beginPath();hole(G);G.clip('evenodd');G.fillStyle=`rgba(0,0,0,${.45*pre})`;G.fillRect(0,0,W,H);G.restore();}
  
  const R=t<T.hit?0:t<T.full?30*S+(RMAX-30*S)*eo((t-T.hit)/(T.full-T.hit)):t<T.close?RMAX:t<T.shut?RMAX*(1-ei((t-T.close)/(T.shut-T.close))):0;
  if(R>1){G.save();G.beginPath();G.arc(cx,cy,R,0,Math.PI*2);G.clip();G.beginPath();hole(G);G.clip('evenodd');G.drawImage(s.neg.c,0,0,W,H);const pul=.5+.5*Math.sin(t*12);G.fillStyle=`rgba(80,0,8,${.12*pul})`;G.fillRect(0,0,W,H);G.restore();
   if(R<RMAX-5){G.save();G.beginPath();G.arc(cx,cy,R+22*S,0,Math.PI*2);G.arc(cx,cy,R,0,Math.PI*2);G.clip('evenodd');G.fillStyle='rgba(0,0,0,.35)';G.fillRect(0,0,W,H);G.restore();
    G.save();G.beginPath();G.arc(cx,cy,R,0,Math.PI*2);G.strokeStyle='rgba(0,0,0,.9)';G.lineWidth=10*S;G.stroke();G.globalCompositeOperation='lighter';G.beginPath();G.arc(cx,cy,R+6*S,0,Math.PI*2);G.strokeStyle='rgba(255,30,50,.95)';G.lineWidth=3*S;G.shadowColor='#ff001e';G.shadowBlur=24;G.stroke();G.restore();}}
  
  const aura=sm((t-.1)/.3)*(1-sm((t-T.fin-.2)/.5)),vib=t<T.hit?Math.sin(t*95)*2.5*S*sm(t/.4):0;
  k.mv(C,{x:vib,f:aura>0?`drop-shadow(0 0 ${((14+7*Math.sin(t*18))*S*aura).toFixed(1)}px rgba(255,0,30,${(.9*aura).toFixed(2)}))`:''});
  if(aura>0){g.save();g.globalCompositeOperation='lighter';g.shadowColor='#ff001e';g.shadowBlur=20+10*Math.sin(t*18);g.strokeStyle=`rgba(255,40,55,${.85*aura})`;g.lineWidth=3*S;g.strokeRect(cl+vib,ct,C.w,C.h);g.restore();}
  
  const SP=s.sparks;
  if(t>.1&&t<T.shut){const rate=t<T.hit?30:t<T.close?75:45;s.acc+=dt*rate;while(s.acc>=1){s.acc--;let x,y;
    if(t<T.hit||Math.random()<.25){const per=2*(C.w+C.h);let d=Math.random()*per;if(d<C.w){x=cl+d;y=ct;}else if((d-=C.w)<C.h){x=cl+C.w;y=ct+d;}else if((d-=C.h)<C.w){x=cl+C.w-d;y=ct+C.h;}else{d-=C.w;x=cl;y=ct+C.h-d;}}
    else{const a=rnd(0,Math.PI*2),r=Math.sqrt(Math.random())*Math.min(R,RMAX)*.95;x=cx+Math.cos(a)*r;y=cy+Math.sin(a)*r;}
    const big=t>=T.hit&&Math.random()<.2;SP.push(new Spark(x,y,rnd(0,Math.PI*2),(big?rnd(90,180):rnd(25,70))*S,t,rnd(.1,.22),(big?rnd(1.4,2.2):rnd(.8,1.3))*S));}}
  if(!s.struck&&t>=T.hit){s.struck=true;for(let i=0;i<10;i++){const a=rnd(0,Math.PI*2);SP.push(new Spark(cx+Math.cos(a)*50*S,cy+Math.sin(a)*60*S,a,rnd(220,480)*S,t+rnd(0,.15),rnd(.18,.3),rnd(1.8,2.6)*S));}}
  
  if(t>=T.shut&&t<T.slash){s.acc+=dt*60;while(s.acc>=1){s.acc--;const a=rnd(0,Math.PI*2),r=rnd(90,150)*S;SP.push(new Spark(cx+Math.cos(a)*r,cy+Math.sin(a)*r*1.1,a+Math.PI+rnd(-.4,.4),r*rnd(.4,.7),t,rnd(.07,.13),rnd(.9,1.4)*S));}
   const q=sm((t-T.shut)/(T.slash-T.shut)),ey=cy-40*S;g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(cx,ey,0,cx,ey,(40+50*q)*S);gl.addColorStop(0,`rgba(255,235,235,${.9*q})`);gl.addColorStop(.3,`rgba(255,40,60,${.6*q})`);gl.addColorStop(1,'rgba(255,0,20,0)');
   g.fillStyle=gl;g.fillRect(cx-120*S,ey-120*S,240*S,240*S);g.strokeStyle=`rgba(255,240,240,${q})`;g.lineWidth=1.5*S;g.beginPath();g.moveTo(cx-70*S*q,ey);g.lineTo(cx+70*S*q,ey);g.moveTo(cx,ey-60*S*q);g.lineTo(cx,ey+60*S*q);g.stroke();g.restore();}
  
  const tx=f.x,ty=f.y,FA=s.FA;
  if(!s.flurry&&t>=T.slash){s.flurry=true;[-.95,.75,-.25,1.25,-1.35].forEach((ang,i)=>{const t0=T.slash+i*.055,x=tx+rnd(-28,28)*S,y=ty+rnd(-34,34)*S;s.cuts.push({x,y,ang,len:rnd(300,380)*S,w:rnd(26,34)*S,t0,life:.38,img:['blade_0','blade_1','blade_2','spike_2'][i%4]});
     for(let q=0;q<3;q++){const d=rnd(-.5,.5)*300*S;SP.push(new Spark(x+Math.cos(ang)*d,y+Math.sin(ang)*d,ang+Math.PI/2+rnd(-.6,.6),rnd(30,90)*S,t0+.02,rnd(.1,.18),rnd(1,1.5)*S));}});
   s.cuts.push({x:tx,y:ty,ang:FA,len:Math.hypot(W,H)*1.1,w:30*S,t0:T.fin,life:.55,img:'spike_2'});
   for(let q=0;q<14;q++){const d=rnd(-.5,.5)*900*S;SP.push(new Spark(tx+Math.cos(FA)*d,ty+Math.sin(FA)*d,FA+Math.PI/2*(Math.random()<.5?1:-1)+rnd(-.5,.5),rnd(40,140)*S,T.fin+rnd(0,.2),rnd(.12,.22),rnd(1.2,2)*S));}}
  const fz=t-T.slash,ff=t-T.fin,b=f.el;
  
  if(b){if(fz>=0&&fz<1.2){const jit=fz<.3?Math.sin(fz*120)*4*S:0,open=ff>=0?Math.sin(Math.min(1,ff/.5)*Math.PI)*9*S:0,nx=-Math.sin(FA),ny=Math.cos(FA);
     if(open>0&&!s.clone){const cl2=b.cloneNode(true);cl2.classList.add('km-half');cl2.removeAttribute('id');cl2.style.cssText+=`;position:absolute;left:${b.offsetLeft}px;top:${b.offsetTop}px;width:${b.offsetWidth}px;height:${b.offsetHeight}px;margin:0;z-index:2`;b.after(cl2);s.clone=cl2;
      setTimeout(()=>{try{cl2.remove();b.style.clipPath='';}catch{}},(OFF+T.end*SLOW+1.5)*1000/(k.speed||1));}
     const poly=side=>{const w=b.offsetWidth,h=b.offsetHeight,ex=Math.cos(FA)*3000,ey=Math.sin(FA)*3000,ox=nx*side*3000,oy=ny*side*3000,P=[[w/2-ex,h/2-ey],[w/2+ex,h/2+ey],[w/2+ex+ox,h/2+ey+oy],[w/2-ex+ox,h/2-ey+oy]];return 'polygon('+P.map(p=>p[0].toFixed(0)+'px '+p[1].toFixed(0)+'px').join(',')+')';};
     if(s.clone&&open>.05){b.style.clipPath=poly(-1);s.clone.style.clipPath=poly(1);s.clone.style.translate=`${(jit+nx*open).toFixed(1)}px ${(ny*open).toFixed(1)}px`;k.mv(f,{x:jit-nx*open,y:-ny*open});}
     else{if(s.clone){s.clone.style.display='none';}b.style.clipPath='';k.mv(f,{x:jit});}
     const fl=fz<.3?.35*Math.abs(Math.sin(fz*60)):(ff>=0?.6*Math.exp(-ff*10):0);if(fl>.01){g.fillStyle=`rgba(255,255,255,${fl})`;g.fillRect(f.x-f.w/2-4,f.y-f.h/2-4,f.w+8,f.h+8);}}
   else if(fz>=1.2&&s.clone){s.clone.remove();s.clone=null;b.style.clipPath='';}}
  for(const c of s.cuts)drawCut(g,c,t,im);
  
  const bb=im[U('burst_black')],br=im[U('burst_red')];if(ff>=0&&ff<.05&&bb){g.globalAlpha=.9;g.drawImage(bb,0,0,W,H);g.globalAlpha=1;}else if(ff>=.05&&ff<.12&&br){g.globalAlpha=.85;g.drawImage(br,0,0,W,H);g.globalAlpha=1;}
  s.sparks=SP.filter(p=>p.draw(g,t));
  
  const a1=t-T.hit,a2=t-T.shut;if(a1>=0&&a1<.05){g.fillStyle='rgba(255,255,255,.6)';g.fillRect(0,0,W,H);}else if(a1>=.05&&a1<.1){g.fillStyle='rgba(120,0,10,.55)';g.fillRect(0,0,W,H);}
  if(a2>=0&&a2<.06){g.fillStyle='rgba(255,40,55,.35)';g.fillRect(0,0,W,H);}
  {const cf=ff>=0&&ff<.04?'invert(1) grayscale(1) contrast(1.8)':ff>=.04&&ff<.09?'grayscale(1) contrast(2) brightness(.55)':'';
   if(cf){for(const r of [...k.F0,...(k.A||[])])if(r&&r.el&&r.el!==C.el)k.mv(r,{f:cf});if(s.clone)s.clone.style.filter=cf;G.fillStyle=ff<.04?'rgba(255,255,255,.3)':'rgba(0,0,0,.45)';G.fillRect(0,0,W,H);}else if(s.clone)s.clone.style.filter='';
   if(ff>=0&&ff<.04){g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,0,W,H);}else if(ff>=.04&&ff<.09){g.fillStyle='rgba(150,0,15,.4)';g.fillRect(0,0,W,H);}}
  if(t>T.end-.08&&s.clone){s.clone.remove();s.clone=null;if(b)b.style.clipPath='';}}
});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-shanks.js");}
/* pk-roger.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const D='assets/pk/img/roger/',FXN=['ring','ring_soft','radial','starburst','crack','slash_red','arcbolt'],U=n=>D+n+'.webp?v=2811',ART=D+'roger.webp?v=2811';
const INTRO=1.0,T_REL=.66,AB=3.3,WAVE_V=1500;
window.PK_HAKI_SFX=1; 
(()=>{const id='pk-roger-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;
 s.textContent='body.pk-on-haki .hk-stage,body.pk-on-haki .hk-back,body.pk-on-haki .haki-bubble,body.pk-on-haki .haki-laugh,body.pk-on-haki .hk-fx{display:none!important}'
 +'html body.pk-on-haki .story-fighter.haki-hit:not(#_a)>button,html body.pk-on-haki .story-fighter.uses-haki:not(#_a)>button,html body.pk-on-haki .story-arena .players .story-fighter>button,html body.pk-on-haki .story-arena{animation:none!important}'
 +'body.pk-on-haki .story-fighter.haki-hit>small,body.pk-on-haki .story-fighter.haki-hit>.story-health,body.pk-on-haki .story-fighter.haki-hit .haki-stun,body.pk-on-haki .story-fighter.haki-hit .haki-badge{animation:none!important}'
 +'html body.pk-on-haki .story-battle:has(.uses-haki){--hit-moment:calc(1.9s * var(--battle-time,1))!important;--enemy-fall:calc(2.4s * var(--battle-time,1))!important;--counter-moment:calc(3.9s * var(--battle-time,1))!important;--player-fall:calc(4.1s * var(--battle-time,1))!important}'
 +'.rg-top{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}body.rg-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';document.head.append(s);})();
const rnd=(a,b)=>a+Math.random()*(b-a),c01=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=c01(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-c01(v),3);
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}

function spr(g,img,col,x,y,w,h,rot=0,a=1,mode='lighter'){if(a<=0||!img||!img.width)return;g.save();g.globalCompositeOperation=mode;g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(tint(img,col),-w/2,-h/2,w,h);g.restore();}


function boltPts(ax,ay,bx,by,jag=.3,depth=5){let pts=[[ax,ay],[bx,by]],amp=Math.hypot(bx-ax,by-ay)*jag;for(let d=0;d<depth;d++){const out=[pts[0]];for(let i=0;i<pts.length-1;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,o=rnd(-amp,amp);out.push([(x1+x2)/2-dy/L*o,(y1+y2)/2+dx/L*o],pts[i+1]);}pts=out;amp*=.55;}return pts;}
function drawBolt(g,pts,w,a){if(a<=0)return;const path=()=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);};g.save();g.lineJoin='round';g.lineCap='round';g.globalCompositeOperation='lighter';
 path();g.strokeStyle=`rgba(255,20,40,${.3*a})`;g.lineWidth=w*6;g.shadowColor='#ff001e';g.shadowBlur=14;g.stroke();g.shadowBlur=0;path();g.strokeStyle=`rgba(255,60,75,${a})`;g.lineWidth=w*2.6;g.stroke();
 g.globalCompositeOperation='source-over';path();g.strokeStyle=`rgba(5,0,2,${a})`;g.lineWidth=w*1.3;g.stroke();g.restore();}
class Spark{constructor(x,y,ang,len,t0,life,w){Object.assign(this,{x,y,ang,len,t0,life,w});this.next=-1;}
 draw(g,t){const u=(t-this.t0)/this.life;if(u>1)return false;if(u<0)return true;if(t>this.next){this.pts=boltPts(this.x,this.y,this.x+Math.cos(this.ang)*this.len,this.y+Math.sin(this.ang)*this.len);this.next=t+rnd(.03,.055);}
  drawBolt(g,this.pts,this.w,(u<.2?u/.2:1-sm((u-.5)/.5))*(Math.random()<.18?.3:1));return true;}}
function burst(s,t,x,y,n,r0,len,w){for(let i=0;i<n;i++){const an=rnd(0,6.283);s.sparks.push(new Spark(x+Math.cos(an)*r0,y+Math.sin(an)*r0*1.2,an,rnd(len*.5,len),t+rnd(0,.12),rnd(.16,.3),rnd(w*.7,w)));}}


const BAND_ANG=-.13,BAND_H=160,BC={x:640,y:392};
function titleBands(g,s,T,art){const end=INTRO+.02,tin=eo(T/.16),tout=sm((T-(end-.2))/.2);if(T<0||T>end+.02)return;const W=1280,H=720;
 if(!s.embers){let q=99;const r=()=>((q=(q*16807)%2147483647)/2147483647);s.embers=Array.from({length:46},()=>({x:r()*W,y:r()*H,v:30+r()*80,r:1.5+r()*3,ph:r()*6}));}
 g.save();g.globalAlpha=1-tout;g.fillStyle='#000';g.fillRect(-400,-300,W+800,H+600);
 if(art&&art.width){const sc=2.0*(1+.05*T),fx=430-30*T,fy=175;g.globalAlpha=(1-tout)*tin;g.drawImage(art,fx-460*sc,fy-260*sc,art.width*sc,art.height*sc);}
 const vg=g.createRadialGradient(W*.4,H*.35,200,W/2,H/2,900);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,0,4,.75)');g.fillStyle=vg;g.fillRect(-400,-300,W+800,H+600);
 g.globalCompositeOperation='lighter';for(const e of s.embers){const y=((e.y-e.v*T)%H+H)%H,x=e.x+Math.sin(T*3+e.ph)*10,al=.5+.5*Math.sin(T*9+e.ph);const gr=g.createRadialGradient(x,y,0,x,y,e.r*4);gr.addColorStop(0,`rgba(255,120,90,${.8*al})`);gr.addColorStop(1,'rgba(255,20,30,0)');g.fillStyle=gr;g.fillRect(x-e.r*4,y-e.r*4,e.r*8,e.r*8);}
 g.globalCompositeOperation='source-over';g.globalAlpha=1-tout;
 const wipe=eo(T/.2),L=2400;
 const stripe=(cx,cy,h,inner)=>{g.save();g.translate(cx,cy);g.rotate(BAND_ANG);g.beginPath();g.rect(-L/2,-h/2-20,L*wipe,h+40);g.clip();
  if(inner){
   g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fillRect(-L/2,-h/2,L,h);g.restore();
   const gr=g.createLinearGradient(0,-h/2,0,h/2);gr.addColorStop(0,'rgba(0,0,0,.82)');gr.addColorStop(.5,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=gr;g.fillRect(-L/2,-h/2,L,h);}
  g.shadowColor='#ff2a1a';g.shadowBlur=14;g.fillStyle='#ff4a2a';g.fillRect(-L/2,-h/2-2,L,3);g.fillRect(-L/2,h/2-1,L,3);g.shadowBlur=0;g.fillStyle='rgba(255,230,210,.9)';g.fillRect(-L/2,-h/2-1,L,1);g.fillRect(-L/2,h/2,L,1);g.restore();};
 stripe(BC.x,BC.y,BAND_H,true);
 const ta=(T-.1)/.22;if(ta>0){g.save();g.translate(BC.x+70*(1-eo(ta))-40*tout,BC.y);g.rotate(BAND_ANG);g.globalAlpha=(1-tout)*sm(ta/.4);
  g.font='italic 900 84px "Arial Black", Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(255,40,20,.8)';g.shadowBlur=24;g.fillStyle='#fff';g.fillText('ONDE DES ROIS',0,-10);g.shadowBlur=0;g.fillText('ONDE DES ROIS',0,-10);
  g.font='700 15px Arial, sans-serif';g.fillStyle='#ffd2c4';g.fillText('HAKI DES ROIS  ·  GOL D. ROGER'.split('').join('  '),0,52);g.restore();}
 g.restore();
 const f=T-.1;if(f>=0&&f<.05){g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-400,-300,W+800,H+600);}if(T<.05){g.fillStyle=`rgba(255,255,255,${.6*(1-T/.05)})`;g.fillRect(-400,-300,W+800,H+600);}}

PK.define({who:c=>typeof isRogerName==='function'&&isRogerName(c,c),action:'haki',cls:'uses-haki',btn:'.haki-skill',total:INTRO+AB+.1,fx:[],images:[...FXN.map(U),ART],
 sfx:'assets/pk/roger-onde.mp3?v=2811',sfxGain:.95,
 setup(k){const top=document.createElement('canvas');top.className='rg-top';k.dom.append(top);
  this._g={top,sparks:[],done:new Set(),nextSpark:0,nextEmber:0,embers:null};
  k.cutin({t0:.05,dur:INTRO,col:'#e0141e',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:ART,pos:'40% 28%',z:1.15},{src:ART,pos:'50% 75%',z:1.1}],title:'ONDE DES ROIS',sub:'HAKI DES ROIS · GOL D. ROGER'});
  document.body.classList.add('rg-intro');setTimeout(()=>document.body.classList.remove('rg-intro'),(INTRO+.4)*1000/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1));
  k.shake(INTRO+T_REL,.34,9);},
 frame(k,t){const s=this._g,C=k.C0,im=k.img,I=n=>im[U(n)];if(!C)return;const W=k.W,H=k.H,dpr=Math.min(1.25,devicePixelRatio||1),S=C.h/198;
  const tc=s.top;if(tc.width!==Math.round(W*dpr)||tc.height!==Math.round(H*dpr)){tc.width=Math.round(W*dpr);tc.height=Math.round(H*dpr);}const g=tc.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
  const once=(key,f)=>{if(!s.done.has(key)){s.done.add(key);f();}};
if(t>INTRO-.15)document.body.classList.remove('rg-intro');
  const a=t-INTRO,B=k.b2,G=g,cx=C.x,cy=C.y;
  
  const dim=sm(t/.25)*(1-sm((a-(AB-.55))/.45));if(dim>0){B.fillStyle=`rgba(0,0,0,${.45*dim})`;B.fillRect(0,0,W,H);B.fillStyle=`rgba(40,0,6,${.25*dim})`;B.fillRect(0,0,W,H);}
  if(a>-.2){const u=c01(a/T_REL);
   
   const lift=sm(a/T_REL)*(1-sm((a-AB+.6)/.5)),ly=-14*S*lift,ls=1+.06*lift;
   k.mv(C,{y:ly,s:ls,f:lift>0?`drop-shadow(0 0 ${(18*S*lift).toFixed(1)}px rgba(255,0,32,${(.85*lift).toFixed(2)}))`:''});
   const glow=(al,sc,yy)=>{if(al<=0)return;G.save();G.translate(cx,cy+yy);G.scale(sc,sc);G.globalCompositeOperation='lighter';G.shadowColor='#ff0020';G.shadowBlur=30;G.strokeStyle=`rgba(255,40,60,${al})`;G.lineWidth=4*S;G.strokeRect(-C.w/2,-C.h/2,C.w,C.h);G.shadowBlur=0;G.strokeStyle=`rgba(255,220,220,${al*.8})`;G.lineWidth=1.5*S;G.strokeRect(-C.w/2,-C.h/2,C.w,C.h);G.restore();};
   
   if(a>=0&&a<T_REL+.2){glow(sm(u)*(.6+.4*Math.sin(a*40)),1+.05*sm(u),ly);
    for(let i=0;i<2;i++){const v=c01((a-i*.18)/(T_REL-.1));if(v<=0||v>=1)continue;const r=(520*(1-eo(v))+120)*S;spr(B,I('ring'),'#ff2a3a',cx,cy,r,r,0,sm(v/.3)*(1-sm((v-.8)/.2))*.75);}
    if(a<T_REL){spr(B,I('radial'),'#ff2035',cx,cy,(300+40*Math.sin(a*30))*S,300*S,a*2,sm(u)*.22);spr(B,I('arcbolt'),'#ff3040',cx,cy,300*S,300*S,-a*6,sm(u)*.7);}
    if(a>s.nextSpark&&a<T_REL){s.nextSpark=a+.05;const an=rnd(0,6.283);s.sparks.push(new Spark(cx+Math.cos(an)*70*S,cy+Math.sin(an)*95*S,an+rnd(-.5,.5),rnd(40,110)*S,a,rnd(.1,.2),rnd(1,1.6)*S));}}
   glow(lift*.9,ls,ly);
   
   const ur=a-T_REL;
   if(ur>=0){once('rel',()=>burst(s,a,cx,cy,16,60*S,420*S,2.4*S));const R=ur*WAVE_V*S,RM=1700*S;
    if(R<RM){const al=1-sm(R/RM);spr(B,I('ring_soft'),'#ff1a30',cx,cy,R*2.2,R*2.2,0,al*.35);spr(B,I('ring'),'#ffffff',cx,cy,R*2,R*2,0,al*.8);spr(B,I('radial'),'#ff2a3a',cx,cy,R*2.4+200*S,R*2.4+200*S,ur*2,al*.25);spr(B,I('ring'),'#050002',cx,cy,R*1.9,R*1.9,0,al*.5,'source-over');}
    spr(B,I('starburst'),'#ff4050',cx,cy,380*S,380*S,0,(1-sm(ur/.3))*.9);
    
    const F=k.F0||[];let far=-1,farD=0;F.forEach((f,i)=>{if(f){const d=Math.hypot(f.x-cx,f.y-cy);if(d>farD){farD=d;far=i;}}});
    F.forEach((f,i)=>{if(!f)return;const h=T_REL+Math.hypot(f.x-cx,f.y-cy)/(WAVE_V*S),v=a-h;if(v<0)return;
     once('h'+i,()=>{burst(s,a,f.x,f.y,7,20*S,220*S,1.8*S);if(i===far)k.shake(t,.32,12);});
     spr(G,I('starburst'),'#ff2a3a',f.x,f.y,240*S,240*S,i,(1-sm(v/.3))*.85);
     spr(B,I('crack'),'#ff1a2e',f.x,f.y+10*S,260*S,260*S,i*1.3,sm(v/.1)*(1-sm((v-.9)/.6))*.85);
     spr(G,I('slash_red'),'#ff3045',f.x,f.y,260*S,260*S,-.5+i*.4,(1-sm(v/.4))*.9);
     const hit=Math.max(0,1-v/.35);if(hit>0){const j=hit*9*S;k.mv(f,{x:rnd(-j,j),y:rnd(-j,j),f:`sepia(${hit.toFixed(2)}) saturate(${(1+5*hit).toFixed(2)}) hue-rotate(${(-45*hit).toFixed(0)}deg) brightness(${(1-.15*hit).toFixed(2)}) drop-shadow(0 0 ${(14*S*hit).toFixed(1)}px rgba(255,20,40,${hit.toFixed(2)}))`});}});
    
    if(ur<.04){G.fillStyle='rgba(255,255,255,.55)';G.fillRect(0,0,W,H);}else if(ur<.09){G.fillStyle='rgba(150,0,15,.35)';G.fillRect(0,0,W,H);}}
   
   const au=sm((a-T_REL-.2)/.3)*(1-sm((a-(AB-.6))/.45));
   if(au>0){const px=cx,py=cy+ly,hw=C.w*.53*ls,hh=C.h*.53*ls;spr(B,I('ring_soft'),'#ff1022',px,py,330*S,370*S,0,.3*au);
    if(a>s.nextEmber){s.nextEmber=a+.022;const n=au>.5?2:1;for(let q=0;q<n;q++){const an=rnd(0,6.283),ex=Math.cos(an),ey=Math.sin(an),m=1/Math.max(Math.abs(ex)/hw,Math.abs(ey)/hh),lg=Math.random()<.18;
      s.sparks.push(new Spark(px+ex*m,py+ey*m,an+rnd(-.5,.5),(lg?rnd(200,340):rnd(50,140))*S,a,lg?rnd(.14,.22):rnd(.08,.16),(lg?rnd(2,2.8):rnd(1.2,2.2))*S));}}}
   s.sparks=s.sparks.filter(p=>p.draw(G,a));}
  
}
});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-roger.js");}
/* pk-shinra.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=2811',D='assets/pk/img/shinra/',U=n=>D+n+'.webp'+V,ART=D+'shinra.webp'+V;
const FXN=['ground1','ground2','fs_blob','fs_tongue1','fs_tongue2','fs_tongue3','fs_tongue4','fs2_1','fs2_2','fs2_3','fs2_4','fs2_5','blast4','ex2_2','ex2_3','candle1','candle2','pati1','sl0','sl1','sl2','sb2','booster_hs','booster1','booster2','booster3','energy2','smoke1','smoke2','flash','wave','ring','part1','part2','part3'];
const SHOW_EYES=false,T_IGN=1.18,T_EYES=2.85,T_EYES_END=3.5,T_HIT=4.28,DUR=5.16;

const PC={x:469,y:468},PT={x:470,y:175.5};
const SEGS0=[{t:1.40,d:.13,a:[469,545],b:[170,470]},{t:1.70,d:.13,a:[210,330],b:[590,322]},{t:2.00,d:.13,a:[930,420],b:[650,345]},{t:2.30,d:.12,a:[300,650],b:[110,390]},
 {t:2.58,d:.13,a:[910,250],b:[700,330]},{t:3.58,d:.13,a:[140,240],b:[360,330]},{t:3.86,d:.12,a:[940,380],b:[720,320]},{t:4.12,d:.16,a:[1000,190],b:null}];
const killVoice=()=>{try{if(typeof transformVoices==='object'&&transformVoices)delete transformVoices.future;}catch{}};
document.addEventListener('DOMContentLoaded',killVoice);setTimeout(killVoice,0);
(()=>{const id='pk-shinra-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;
 s.textContent='body.pk-on-future .future-bubble,body.pk-on-future .tf-stage,body.pk-on-future .tf-canvas{display:none!important}html body.pk-on-future .story-fighter.uses-future:not(#_a)>button{animation:none!important}'
 +'html body .story-battle:has(.uses-future):not(#_a){--hit-moment:calc(4.3s * var(--battle-time,1))!important;--counter-moment:calc(5s * var(--battle-time,1))!important;--player-fall:calc(5.2s * var(--battle-time,1))!important}'
 +'body.sh-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';document.head.append(s);})();
const rnd=(a,b)=>a+Math.random()*(b-a),c01=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=c01(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-c01(v),3);
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const FLAMES=['fs2_1','fs2_2','fs2_3','fs2_4','fs2_5'],TONGUES=['fs_tongue1','fs_tongue2','fs_tongue3','fs_tongue4'],PARTS=['part1','part2','part3','pati1'];

PK.define({who:c=>typeof isShinraName==='function'&&isShinraName(c,c),action:'future',cls:'uses-future',btn:'.future-skill',total:DUR+.1,fx:[],images:[...FXN.map(U),ART],
 when(imp){try{const c=typeof cardById==='function'?cardById(imp.player):null;return !c||typeof isShinraName!=='function'||isShinraName(c,c);}catch{return true;}},
 sfx:'assets/pk/shinra-empreintes.mp3'+V,sfxGain:.95,
 setup(k){killVoice();const imp=k.imp||{},F=k.F0;let ti=k.ti;if(!F[ti])ti=F.findIndex(Boolean);
  this._g={ti,parts:[],done:new Set(),nextP:0,last:0,segs:null,steps:null};
  const CA=k.C0?.el?.querySelector('img')?.getAttribute('src')||ART; 
  k.cutin({t0:.05,dur:T_IGN,col:'#ff5a14',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:CA,pos:'50% 42%',z:1},{src:CA,pos:'50% 72%',z:1}],title:'EMPREINTES DU DIABLE',sub:'ULTI · SHINRA KUSAKABE'});
  document.body.classList.add('sh-intro');setTimeout(()=>document.body.classList.remove('sh-intro'),(T_IGN+.3)*1000/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1));
  k.shake(T_IGN,.35,9);k.shake(T_HIT,.45,26);k.top(60);},
 frame(k,T){const s=this._g,C=k.C0,f=k.F0[s.ti]||k.F0.find(Boolean),im=k.img;if(!C||!f)return;k.top(60);const g=k.f2,B=k.b2,W=k.W,H=k.H,S=C.h/198,dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;
   const MY=k.mir?-1:1,P=(x,y)=>({x:Math.max(20,Math.min(W-20,C.x+(x-PC.x)*S)),y:Math.max(20,Math.min(H-20,C.y+MY*(y-PC.y)*S))});
  const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=n==='art'?im[ART]:im[U(n)];if(a<=0||!img||!img.width)return;if(h<0)h=w*img.height/img.width;const G=o.g||g;G.save();G.globalCompositeOperation=o.mode||'lighter';G.globalAlpha=Math.min(1,a);G.translate(x,y);G.rotate(rot);if(o.flip)G.scale(-1,1);G.drawImage(o.col?tint(img,o.col):img,-w*(o.ax??.5),-h*(o.ay??.5),w,h);G.restore();};
  const flame=(x,y,w,a=1,ph=0,set=TONGUES)=>{const i=Math.floor(T*14+ph*7)%set.length;spr(set[i],x,y,w,-1,0,a,{ay:.92,flip:Math.floor(T*7+ph*3)%2===1});};
  const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
  const emit=(x,y,n,sp,up=1)=>{for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(sp*.3,sp)*S;s.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up*rnd(40,160)*S,sz:rnd(10,26)*S,life:rnd(.35,.8),age:0,k:PARTS[Math.floor(rnd(0,4))],r:rnd(0,6)});}};
  
  if(!s.segs){s.segs=SEGS0.map(q=>{const a=P(q.a[0],q.a[1]),b=q.b?P(q.b[0],q.b[1]):{x:f.x,y:f.y};return {t:q.t,d:q.d,a,b,ang:Math.atan2(b.y-a.y,b.x-a.x),len:Math.hypot(b.x-a.x,b.y-a.y)};});
   s.steps=[];for(const q of s.segs){const n=Math.max(3,Math.floor(q.len/(30*S))),nx=-Math.sin(q.ang),ny=Math.cos(q.ang);for(let i=0;i<n;i++){const kk=(i+.5)/n,side=i%2?1:-1;s.steps.push({x:q.a.x+(q.b.x-q.a.x)*kk+nx*10*S*side,y:q.a.y+(q.b.y-q.a.y)*kk+ny*10*S*side,ang:q.ang,t:q.t+q.d*kk,i:s.steps.length,ripple:i%3===1});}}}
  const SG=s.segs,T_RUN=SG[0].t,cb=C.y+C.h/2,fb=f.y+f.h/2;
  
  if(T>T_IGN-.18){const dim=(1-sm((T-(DUR-.45))/.45))*sm((T-(T_IGN-.18))/.18);g.save();g.beginPath();g.rect(0,0,W,H);for(const r of [C,f])g.rect(r.x+r.w/2,r.y-r.h/2,-r.w,r.h);g.fillStyle=`rgba(0,0,0,${.5*dim})`;g.fill('evenodd');g.restore();} 
  if(T<T_IGN-.18)return;
  
  const hu=T-T_HIT;
  if(hu>=0){const hit=Math.max(0,1-hu/.5),j=hit*12*S,glow=Math.max(hit,.2+.1*Math.sin(T*20));k.mv(f,{x:j?rnd(-j,j):0,y:j?rnd(-j,j):0,f:`sepia(${(.8*glow).toFixed(2)}) saturate(${(1+3*glow).toFixed(2)}) hue-rotate(${(-15*glow).toFixed(0)}deg) brightness(${(1+.25*hit).toFixed(2)})`});}
  
  const iu=T-T_IGN;
  if(iu>=0){once('ign',()=>emit(C.x,cb,24,320));const kk=eo(iu/.3),fa=1-sm((iu-.15)/.4);
   spr('booster_hs',C.x,cb+4*S,360*S*kk,-1,0,fa,{ay:.78,g:B});spr('wave',C.x,cb+4*S,(80+380*kk)*S,(30+120*kk)*S,0,fa*.8,{col:'#ff9a30',g:B});spr('sl1',C.x,cb-20*S,160*S,-1,0,1-sm(iu/.2),{g:B});}
  
  const running=T>=T_RUN&&T<T_HIT+.02,back=sm((T-(T_HIT+.2))/.5);
  if(running||(T>=T_HIT&&back<1))k.mv(C,{f:`brightness(${(.35+.65*back).toFixed(2)})`,o:.55+.45*back});
  if(iu>=0&&T<T_RUN+.02){const kk=sm(iu/.1);flame(C.x-35*S,cb+6*S,70*S*kk,kk,0);flame(C.x+35*S,cb+6*S,70*S*kk,kk,.5);spr('energy2',C.x,cb-10*S,170*S*kk,-1,0,.8*kk,{ay:.8});}
  
  for(const st of s.steps){const u=T-st.t;if(u<0||u>1.1)continue;once('st'+st.i,()=>emit(st.x,st.y,2,110));const life=1-sm((u-.7)/.4);
   spr('ground1',st.x,st.y,46*S,20*S,st.ang,(u<.04?u/.04:1)*life*.95);spr('ground2',st.x,st.y,30*S,13*S,st.ang,(.6+.4*Math.sin(T*25+st.i))*life*.8);
   if(u<.4)flame(st.x,st.y+2*S,50*S*(1-.4*u/.4),(1-sm((u-.2)/.2))*life,st.i,FLAMES);
   spr(st.i%2?'candle1':'candle2',st.x,st.y+2*S,(16+3*Math.sin(T*30+st.i))*S,-1,0,sm((u-.15)/.2)*life*.9,{ay:.9});
   if(st.ripple&&u<.6){const q=eo(u/.6);spr('wave',st.x,st.y,(40+140*q)*S,(16+56*q)*S,0,(1-q)*.85*life,{col:'#ff9a30'});}}
  
  const cimg=C.el?.querySelector('img');
  const mini=(x,y,rot,a)=>{if(!cimg||!cimg.complete||!cimg.naturalWidth)return;g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(rot);g.drawImage(cimg,-C.w/4,-C.h/4,C.w/2,C.h/2);g.restore();};
  const tp=(x,y,u,big=1)=>{if(u<0||u>.3)return;const q=eo(u/.3),fa=1-sm(u/.3);spr('sl1',x,y,150*big*S,-1,u*3,fa*1.1);spr('fs_blob',x,y,130*big*S*(.6+.6*q),-1,u*2,fa);spr('wave',x,y+20*S,(60+200*q)*big*S,(24+80*q)*big*S,0,fa*.9,{col:'#ffb040'});spr('flash',x,y,260*big*S,260*big*S,0,fa*.8,{col:'#ffa040'});};
  SG.forEach((q,gi)=>{tp(q.a.x,q.a.y,T-q.t,gi===0?1.3:1);if(gi<SG.length-1)tp(q.b.x,q.b.y,T-(q.t+q.d),1);const kk=(T-q.t)/q.d;if(kk<0||kk>1)return;
   const at=v=>({x:q.a.x+(q.b.x-q.a.x)*v,y:q.a.y+(q.b.y-q.a.y)*v}),p=at(kk),ang=q.ang,ca=Math.cos(ang),sa=Math.sin(ang);
   if(T>s.nextP){s.nextP=T+.015;emit(p.x,p.y+20*S,3,180);}
   for(let j=3;j>=1;j--){const o=at(Math.max(0,kk-j*.09));mini(o.x,o.y-26*S,ca*.22,.55/j);}
   spr('booster1',p.x-ca*20*S,p.y-sa*20*S,70*S,190*S,ang+Math.PI/2,1,{ay:.08});spr('booster3',p.x-ca*16*S,p.y-sa*16*S,30*S,220*S,ang+Math.PI/2,.9,{ay:.05});spr('booster2',p.x-ca*10*S,p.y-sa*10*S+14*S,22*S,260*S,ang+Math.PI/2,.8,{ay:.03});
   mini(p.x,p.y-26*S,ca*.22,1);flame(p.x-14*S,p.y+24*S,46*S,1,0);flame(p.x+14*S,p.y+24*S,46*S,1,.5);});
  
  

  if(hu>=0){const X=f.x,Y=f.y,Z=Math.min(1,Math.max(.4,(Y+40*S)/(480*S))),dY=(1-Z)*150*S;g.save();B.save();for(const G of [g,B]){G.translate(X,Y+dY);G.scale(Z,Z);G.translate(-X,-Y);}once('hit',()=>emit(X,Y,70,800));const kk=eo(hu/.4),fa=1-sm((hu-.15)/.6);
   spr('flash',X,Y,1700*S*kk,1700*S*kk,0,fa*.9,{col:'#ff9a40'});spr('sb2',X,Y,1000*S*kk,-1,hu,1-sm(hu/.3),{col:'#fff2c0'});spr('ex2_2',X,Y+20*S,900*S*kk,-1,0,fa);spr('ex2_3',X+40*S,Y-40*S,760*S*kk,-1,.6,fa*.95);
   spr('blast4',X-60*S,Y+40*S,600*S*kk,-1,-.4,fa*.9);spr('booster_hs',X,fb+40*S,1000*S*kk,-1,0,fa,{ay:.78});spr('fs_blob',X-120*S,Y+40*S,560*S*kk,-1,.3,fa*.9);spr('energy2',X,fb+30*S,700*S*kk,-1,0,fa*.9,{ay:.9});
   spr('sl0',X,Y,900*S*kk,-1,0,fa);spr('sl2',X,Y,300*S,-1,.4,1-sm(hu/.2));spr('wave',X,fb,(160+1300*kk)*S,(60+480*kk)*S,0,(1-kk)*.95,{col:'#ffae40'});spr('ring',X,Y,(200+1100*kk)*S,(200+1100*kk)*S,0,(1-kk)*.7,{col:'#ffd080'});
   [[0,-190,.4,.07],[210,60,.9,.13],[-230,120,-.6,.19],[120,-170,.3,.25]].forEach(([dx,dy,r,d],j)=>{const v=hu-d;if(v<0)return;const q=eo(v/.3),ff=1-sm((v-.1)/.4),x=X+dx*S,y=Y+dy*S;
    once('sec'+j,()=>emit(x,y,14,380));spr(j%2?'ex2_3':'ex2_2',x,y,420*S*q,-1,r,ff);spr('sb2',x,y,300*S*q,-1,r,(1-sm(v/.2))*.9,{col:'#fff0c0'});});
   spr('smoke1',X-60*S,Y-90*S*kk,700*S*kk,-1,hu*.4,sm((hu-.25)/.3)*(1-sm((hu-.6)/.3))*.7,{col:'#2a1408',mode:'source-over'});spr('smoke2',X+90*S,Y-50*S*kk,600*S*kk,-1,-hu*.4,sm((hu-.3)/.3)*(1-sm((hu-.65)/.25))*.6,{col:'#2a1408',mode:'source-over'});g.restore();B.restore();}
  
  if(hu>.15){const b=sm((hu-.15)/.2)*(1-sm((T-(DUR-.3))/.3)),fl=f.x-f.w/2,fr=f.x+f.w/2;spr('ground1',f.x,fb-8*S,190*S,70*S,0,b*.9);flame(fl+26*S,fb-4*S,80*S,b,.2);flame(f.x,fb-8*S,100*S,b,.7);flame(fr-26*S,fb-4*S,80*S,b,1.1);
   if(T>s.nextP){s.nextP=T+.05;emit(f.x+rnd(-60,60)*S,fb-20*S,1,60);}}
  
  s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*S*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;spr(p.k,p.x,p.y,p.sz,-1,p.r,1-p.age/p.life,{col:p.age/p.life<.4?'#ffe7a0':'#ff8a1a'});return true;});
  
  for(const h of [T_IGN,T_HIT]){const q=T-h;if(q>=0&&q<.1)spr('flash',W/2,H/2,2800*S,2800*S,0,(1-q/.1)*.7,{col:h===T_HIT?'#ffffff':'#ffc080'});}
  
  const eu=(T-T_EYES)/(T_EYES_END-T_EYES);
  if(SHOW_EYES&&eu>=0&&eu<=1){const ci=C.el?.querySelector('img'),art=ci&&ci.complete&&ci.naturalWidth?ci:null;const tin=eo(eu/.15),tout=sm((eu-.82)/.18),h=150*S,ang=-.13,L=Math.hypot(W,H)*1.2,cx=W/2,cy=Math.max(h,Math.min(H-h,C.y-(k.mir?-1:1)*(PC.y-330)*S));
   g.save();g.fillStyle=`rgba(0,0,0,${.5*(1-tout)*tin})`;g.fillRect(0,0,W,H);g.globalAlpha=1-tout;g.translate(cx,cy);g.rotate(ang);g.beginPath();g.rect(-L/2,-h/2-20*S,L*tin,h+40*S);g.clip();
   if(art){g.save();g.beginPath();g.rect(-L/2,-h/2,L,h);g.clip();g.rotate(-ang);const nw=art.naturalWidth,nh=art.naturalHeight,sc=3243*S/nw*(1+.075*eu);g.drawImage(art,-nw*.5*sc-60*S*eu,-nh*.42*sc+10*S,nw*sc,nh*sc);g.restore();}
   g.shadowColor='#ff5a10';g.shadowBlur=14;g.fillStyle='#ff6a2a';g.fillRect(-L/2,-h/2-2,L,3);g.fillRect(-L/2,h/2-1,L,3);g.shadowBlur=0;g.fillStyle='rgba(255,235,210,.9)';g.fillRect(-L/2,-h/2-1,L,1);g.fillRect(-L/2,h/2,L,1);g.restore();}}
});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-shinra.js");}
/* pk-janemba.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=2811',D='assets/pk/img/janemba/',U=n=>D+n+'.webp'+V,CUT=U('janemba_card');
const FXN=['cube0','box','portal_in','portal_line','skrew','crack','crack_glow','line_light','pierce','blade3','flash2','flash','sl0','sl1','wave','part1','part2','part3','pati1'];
const T_IGN=1.05,T_BREAK=1.05,T_RESP=3.3,T_SLASH=5.2,T_BACK=5.55,DUR=6.8,RS=.84,GX=6,GY=9,SL_ANG=-.72;
const PAL=[['#e3262e','#ff7a7e','#8e1015'],['#ffd200','#fff07a','#a88400'],['#2b4fd6','#7f9cff','#152a7a'],['#39d3c3','#a2fff4','#167a70'],['#b98cff','#e3d0ff','#5e3c9a']];
(()=>{const id='pk-janemba-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;
 s.textContent='body.pk-on-dimension .jb-layer,body.pk-on-dimension .tf-stage,body.pk-on-dimension .tf-canvas{display:none!important}html body.pk-on-dimension .story-fighter:not(#_a)>button,html body.pk-on-dimension .story-fighter.dimension-hit:not(#_a){animation:none!important}'
 +'html body .story-battle:has(.uses-dimension):not(#_a):not(#_b){--hit-moment:calc(5.2s * var(--battle-time,1))!important;--enemy-fall:calc(5.9s * var(--battle-time,1))!important;--counter-moment:calc(6.4s * var(--battle-time,1))!important;--player-fall:calc(6.6s * var(--battle-time,1))!important}'
 +'body.jb-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}.jb-half{pointer-events:none!important}';document.head.append(s);})();

function rng(sd){let seed=sd;return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const R91=rng(91),rb=(a,b)=>a+R91()*(b-a);
const BL=[];for(let j=0;j<GY;j++)for(let i=0;i<GX;i++)BL.push({i,j,pal:PAL[(i*2+j*3)%PAL.length],dB:rb(0,.5)+(GY-1-j)*.015,slide:(R91()<.5?-1:1)*rb(14,70),rise:rb(50,170),vanish:rb(.55,1.15),
 dR:rb(0,.55),px:(R91()<.5?-1:1)*rb(20,110),py:(R91()<.5?-1:1)*rb(20,110),xFirst:R91()<.5,dK:rb(0,.15),dH:rb(0,.15),hx2:(R91()<.5?-1:1)*rb(15,60),hy2:rb(20,70)});
const T_FORMED=T_RESP+Math.max(...BL.map(b=>b.dR))+.63,T_HOME=T_BACK+.2+Math.max(...BL.map(b=>b.dH))+.33;
const R17=rng(17);const FG=[[-90,-60],[1370,-70],[-110,780],[1390,790],[-120,330],[1400,300],[300,-120],[980,840]].map((c,n)=>({c,pal:PAL[n%PAL.length],i:n%GX,j:(n*3)%GY,d0:n*.045+R17()*.05,d1:n*.05+R17()*.06,sz:200+R17()*120}));
const rnd=(a,b)=>a+Math.random()*(b-a),c01=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=c01(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-c01(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const ell=(ax,ay,bx,by,u,xFirst)=>{const p=sm(u/.5),q=sm((u-.5)/.5);return xFirst?[lerp(ax,bx,p),lerp(ay,by,q)]:[lerp(ax,bx,q),lerp(ay,by,p)];};
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const PARTS=['part1','part2','part3','pati1'];

PK.define({who:c=>typeof isJanembaName==='function'&&isJanembaName(c,c),action:'dimension',cls:'uses-dimension',btn:'.dimension-skill',total:DUR+.1,fx:[],images:FXN.map(U).concat(CUT),
 sfx:'assets/pk/janemba-dimension.mp3'+V,sfxGain:.95,
 setup(k){const imp=k.imp||{},F=k.F0;let ti=k.ti;if(!F[ti])ti=F.findIndex(Boolean);
  const C=k.C0,fighter=C.el?.closest('.story-fighter'),st=k.back.getBoundingClientRect(),fr=fighter?.getBoundingClientRect();
  
  const x0=C.x-C.w/2,y0=C.y-C.h/2,h=fr?Math.max(C.h,Math.min(C.h*1.12,fr.bottom-st.top-y0)):C.h*212/198;
  this._g={ti,fighter,parts:[],done:new Set(),nextP:0,last:0,FULL:{x:x0,y:y0,w:C.w,h},clone:null};
  const CA=C.el?.querySelector('img')?.getAttribute('src')||CUT;
  k.cutin({t0:.05,dur:T_IGN,col:'#c94bff',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:CA,pos:'50% 30%',z:1},{src:CA,pos:'50% 62%',z:1}],title:'DIMENSION',sub:'ULTI · JANEMBA'});
  document.body.classList.add('jb-intro');const sp=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;setTimeout(()=>document.body.classList.remove('jb-intro'),(T_IGN+.3)*1000/sp);
  
  setTimeout(()=>{try{if(fighter)fighter.style.visibility='';}catch{}},(DUR+.6)*1000/sp);
  k.shake(T_BREAK,.35,8);k.shake(T_SLASH,.35,18);},
 frame(k,T){const s=this._g,C=k.C0,f=k.F0[s.ti]||k.F0.find(Boolean),im=k.img;if(!C||!f)return;k.top(60);
  const g=k.f2,W=k.W,H=k.H,S=C.h/198,dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const FULL=s.FULL,FC={x:FULL.x+FULL.w/2,y:FULL.y+FULL.h/2},TW=FULL.w/GX,TH=FULL.h/GY;
  const cut=im[CUT],cw=cut?cut.width/GX:0,ch=cut?cut.height/GY:0;
  const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=im[U(n)];if(a<=0||!img||!img.width)return;if(h<0)h=w*img.height/img.width;g.save();g.globalCompositeOperation=o.mode||'lighter';g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(o.col?tint(img,o.col):img,-w/2,-h/2,w,h);g.restore();};
  const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
  const emit=(x,y,n,sp,up=1,col=null)=>{for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(sp*.3,sp)*S;s.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up*rnd(40,160)*S,sz:rnd(10,26)*S,life:rnd(.35,.8),age:0,k:PARTS[Math.floor(rnd(0,4))],r:rnd(0,6),col});}};
  
  if(!s.RP){let rx=f.x-f.w/2-92*S+(FULL.w*RS/2-FULL.w/2)*0;if(rx-FULL.w*RS/2<8)rx=f.x+f.w/2+92*S;s.RP={x:rx,y:f.y+4*S};}
  const RP=s.RP,away=T>=T_BREAK&&T<T_HOME;
  if(s.fighter)s.fighter.style.visibility=away?'hidden':'';
  if(T<T_IGN-.18)return;
  
  {const dim=1-sm((T-(DUR-.45))/.45)*.4,a=.5*dim*sm((T-(T_IGN-.18))/.18);g.save();g.beginPath();g.rect(0,0,W,H);g.rect(f.x+f.w/2,f.y-f.h/2,-f.w,f.h);if(!away)g.rect(FULL.x+FULL.w,FULL.y,-FULL.w,FULL.h);g.fillStyle=`rgba(0,0,0,${a})`;g.fill('evenodd');g.restore();}
  const block3d=(b,x,y,sz,kk,a=1)=>{if(sz<=.5||a<=0||!cut)return;const d=sz*.32*kk,h=sz/2,box=im[U('box')];g.save();g.globalAlpha=a;
   if(kk>0&&box){g.save();g.transform(sz,0,d,-d,x-h,y-h);g.drawImage(tint(box,b.pal[1]),0,0,1,1);g.restore();g.save();g.transform(d,-d,0,sz,x+h,y-h);g.drawImage(tint(box,b.pal[2]),0,0,1,1);g.restore();}
   g.drawImage(cut,b.i*cw,b.j*ch,cw,ch,x-h,y-h,sz,sz*TH/TW);if(kk>0&&box){g.globalAlpha=a*kk;g.drawImage(tint(box,b.pal[0]),x-h,y-h,sz,sz*TH/TW);}g.restore();};
  const st=b=>{const hx=FULL.x+(b.i+.5)*TW,hy=FULL.y+(b.j+.5)*TH,fx=RP.x+(hx-FC.x)*RS,fy=RP.y+(hy-FC.y)*RS;
   if(T<T_BREAK+b.dB)return {x:hx,y:hy,s:TW,k:0,a:1,whole:T<T_BREAK};
   if(T<T_RESP){const u=(T-T_BREAK-b.dB)/.4,[x,y]=ell(hx,hy,hx+b.slide*S,hy-b.rise*S*.4,u,true),v=(T-T_BREAK-b.dB-b.vanish)/.22,drift=Math.max(0,T-T_BREAK-b.dB-.4)*b.rise*S*.6;return {x,y:y-drift,s:TW*(1.1-.9*sm(v)),k:sm(u/.5),a:1-sm(v),gone:v>=1};}
   if(T<T_BACK){const t0=T_RESP+b.dR;if(T<t0)return {hidden:true};const pop=sm((T-t0)/.12),u=(T-t0-.1)/.38,kk=(T-t0-.48)/.15,[x,y]=ell(fx+b.px*S,fy+b.py*S,fx,fy,u,b.xFirst);return {x,y,s:TW*RS*(1.15-.15*sm(u))*pop,k:1-sm(kk),a:pop,formed:kk>=1,fx,fy};}
   const v=(T-T_BACK-b.dK)/.14;if(v<1)return {x:fx,y:fy-20*S*sm(v),s:TW*RS*(1-sm(v)),k:sm(v*3),a:1-sm(v),fx,fy};
   const t1=T_BACK+.2+b.dH;if(T<t1)return {hidden:true};const u=(T-t1)/.26,kk=(T-t1-.2)/.12,[x,y]=ell(hx+b.hx2*S,hy-b.hy2*S,hx,hy,u,true);return {x,y,s:TW*sm((T-t1)/.1),k:1-sm(kk),a:1,home:kk>=1};};
  
  if(T<T_BREAK){const u=(T-(T_BREAK-.25))/.25;if(u>0)spr('flash2',FC.x,FC.y,300*S*u,300*S*u,0,u*.5,{col:'#d070ff'});}
  if(T>=T_BREAK)once('break',()=>{emit(FC.x,FC.y,24,320);PAL.forEach(p=>emit(FC.x,FC.y,6,380,.5,p[0]));});
  
  const pa=sm((T-(T_RESP-.35))/.25)*(1-sm((T-(T_FORMED+.3))/.4));
  if(pa>0){const x=RP.x,y=RP.y;spr('portal_in',x,y,340*S,340*S,0,pa,{col:'#7a2cff'});spr('skrew',x,y,290*S,290*S,T*6,pa*.9,{col:'#e070ff'});const pr=(240+16*Math.sin(T*20))*S;spr('portal_line',x,y,pr,pr,-T*3,pa,{col:'#ffb0ff'});
   spr('crack_glow',x-40*S,y,90*S,-1,.3,pa,{col:'#ff60e0'});spr('crack',x-40*S,y,70*S,-1,.3,pa*.9,{col:'#ffe0ff'});spr('crack_glow',x+50*S,y+10*S,80*S,-1,-2.5,pa,{col:'#ff60e0'});spr('crack',x+50*S,y+10*S,62*S,-1,-2.5,pa*.9,{col:'#ffe0ff'});}
  if(T>=T_RESP-.35)once('portal',()=>emit(RP.x,RP.y,16,260));
  if(pa>.2&&T>s.nextP){s.nextP=T+.025;const an=rnd(0,6.283),pl=PAL[Math.floor(rnd(0,PAL.length))];emit(RP.x+Math.cos(an)*120*S,RP.y+Math.sin(an)*120*S,1,90,.3,pl[0]);}
  
  const sts=BL.map(b=>[b,st(b)]);let allFormed=false;
  if(!sts.some(([,q])=>q.whole)&&!(T>=T_BACK&&sts.every(([,q])=>q.home))){
   if(T>=T_RESP&&T<T_BACK&&sts.every(([,q])=>q.formed))allFormed=true;
   else{sts.forEach(([b,q],n)=>{const hx=FULL.x+(b.i+.5)*TW,hy=FULL.y+(b.j+.5)*TH;
     if(T>=T_BREAK+b.dB&&T<T_RESP)once('d'+n,()=>emit(hx,hy,3,160,1,b.pal[0]));
     if(T<T_RESP&&q.a!==undefined&&q.a<.35&&!q.gone)once('v'+n,()=>{emit(q.x,q.y,5,200,.6,b.pal[0]);emit(q.x,q.y,2,120,.6,b.pal[1]);});
     if(T>=T_RESP+b.dR&&T<T_BACK&&!q.hidden)once('r'+n,()=>emit(q.x,q.y,4,180,.5,b.pal[0]));
     if(T>=T_BACK+b.dK&&T<T_BACK+.4&&q.fx!=null)once('k'+n,()=>emit(q.fx,q.fy,3,160,.8,b.pal[0]));
     if(q.home&&T>=T_BACK)once('h'+n,()=>emit(hx,hy,2,120,1,b.pal[1]));});
    const vis=sts.filter(([,q])=>!q.hidden&&!q.gone);vis.sort((p,q)=>(q[1].y-p[1].y)||(p[1].x-q[1].x));for(const [b,q] of vis)block3d(b,q.x,q.y,q.s,q.k,q.a);}}
  if(allFormed&&cut){const wind=sm((T-(T_SLASH-.45))/.4),strike=sm((T-T_SLASH)/.08),lean=-.16*wind*(1-strike)+.1*strike*(1-sm((T-T_SLASH-.2)/.3)),sc=RS*(1+.05*wind);
   g.save();g.translate(RP.x+(34*strike-18*wind*(1-strike))*S,RP.y);g.rotate(lean);g.scale(sc,sc);g.drawImage(cut,-FULL.w/2,-FULL.h/2,FULL.w,FULL.h);g.restore();
   once('formed',()=>{k.shake(T,.35,6);emit(RP.x,RP.y,14,240);PAL.forEach(p=>emit(RP.x,RP.y,6,300,.4,p[0]));});
   const q=(T-(T_SLASH-.3))/.25;if(q>0&&q<1)spr('line_light',RP.x+30*S,RP.y-50*S,180*S*eo(q),14*S,-.9,1-q,{col:'#ffd0ff'});}
  const fu=T-T_FORMED;if(fu>=0&&fu<.25){spr('flash2',RP.x,RP.y,380*S*eo(fu/.25),380*S*eo(fu/.25),0,1-fu/.25,{col:'#ffffff'});spr('sl1',RP.x,RP.y,180*S,-1,0,1-fu/.25,{col:'#ffe0ff'});}
  
  const hu=T-T_SLASH,b=f.el;
  if(b){if(hu>=0&&hu<.7){const d=16*S*eo(hu/.08)*(1-sm((hu-.3)/.3)),nx=-Math.sin(SL_ANG),ny=Math.cos(SL_ANG),tintA=Math.max(0,1-hu/.55);
     if(!s.clone){const c2=b.cloneNode(true);c2.classList.add('jb-half');c2.removeAttribute('id');c2.style.cssText+=`;position:absolute;left:${b.offsetLeft}px;top:${b.offsetTop}px;width:${b.offsetWidth}px;height:${b.offsetHeight}px;margin:0;z-index:2`;b.after(c2);s.clone=c2;
      setTimeout(()=>{try{c2.remove();b.style.clipPath='';}catch{}},(DUR+.6)*1000/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1));}
     const poly=side=>{const w=b.offsetWidth,h=b.offsetHeight,ex=Math.cos(SL_ANG)*3000,ey=Math.sin(SL_ANG)*3000,ox=nx*side*3000,oy=ny*side*3000,P=[[w/2-ex,h/2-ey],[w/2+ex,h/2+ey],[w/2+ex+ox,h/2+ey+oy],[w/2-ex+ox,h/2-ey+oy]];return 'polygon('+P.map(p=>p[0].toFixed(0)+'px '+p[1].toFixed(0)+'px').join(',')+')';};
     const fl=tintA>0?`sepia(${(.6*tintA).toFixed(2)}) saturate(${(1+3*tintA).toFixed(2)}) hue-rotate(${(260*tintA).toFixed(0)}deg) brightness(${(1+.3*tintA).toFixed(2)})`:'';
     b.style.clipPath=poly(-1);s.clone.style.clipPath=poly(1);s.clone.style.display='';s.clone.style.translate=`${(nx*d).toFixed(1)}px ${(ny*d).toFixed(1)}px`;s.clone.style.filter=fl;k.mv(f,{x:-nx*d,y:-ny*d,f:fl||undefined});}
   else if(s.clone){s.clone.remove();s.clone=null;b.style.clipPath='';}}
  
  {const u=(T-T_SLASH)/.45;if(u>=0&&u<=1){const dr=eo(u/.12),fa=1-sm((u-.3)/.7),L=1100*S*dr,cx=f.x-Math.cos(SL_ANG)*550*S*(1-dr),cy=f.y-Math.sin(SL_ANG)*550*S*(1-dr);
   spr('blade3',f.x+20*S,f.y-10*S,470*S,-1,SL_ANG+1.2,fa*.55*dr,{col:'#ff2fc0'});spr('line_light',cx,cy,L,70*S,SL_ANG,fa*.9,{col:'#ff3cd0'});spr('line_light',cx,cy,L,22*S,SL_ANG,fa,{col:'#ffffff'});spr('pierce',cx,cy,L*.7,30*S,SL_ANG,fa*.8,{col:'#ffe0ff'});}}
  if(hu>=0){once('hit',()=>{emit(f.x,f.y,40,560);PAL.forEach(p=>emit(f.x,f.y,10,520,.5,p[0]));});const kk=eo(hu/.35),fa=1-sm((hu-.1)/.45);
   spr('flash',f.x,f.y,900*S*kk,900*S*kk,0,fa*.6,{col:'#ff70e0'});spr('sl0',f.x,f.y,520*S*kk,-1,SL_ANG,fa*.9,{col:'#ff9af0'});spr('wave',f.x,f.y+60*S,(160+700*kk)*S,(60+260*kk)*S,0,(1-kk)*.8,{col:'#ff70e0'});}
  
  s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*S*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const r=p.age/p.life;spr(p.k,p.x,p.y,p.sz,-1,p.r,1-r,{col:p.col?(r<.3?'#ffffff':p.col):(r<.4?'#ffe0ff':'#c070ff')});return true;});
  
  const fg=(q,x,y,sz,a,blur)=>{g.save();g.filter=`blur(${blur.toFixed(1)}px)`;block3d({i:q.i,j:q.j,pal:q.pal},x,y,sz,1,a);g.restore();};
  for(const q of FG){const cx=q.c[0]*W/1280,cy=q.c[1]*H/720,sz=q.sz*S;
   let u=(T-T_BREAK-.08-q.d0)/.6;if(u>0&&u<1){const kk=u*u;fg(q,lerp(FC.x,cx,kk),lerp(FC.y,cy,kk),lerp(24*S,sz,kk),1-sm((u-.75)/.25),6*kk);}
   u=(T-T_RESP+.05-q.d1)/.55;if(u>0&&u<1){const kk=1-(1-u)*(1-u);fg(q,lerp(cx,RP.x,kk),lerp(cy,RP.y,kk),lerp(sz,18*S,kk),sm(u/.15)*(1-sm((u-.85)/.15)),6*(1-kk));}}}
});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-janemba.js");}
/* pk-mihawk.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=2911',D='assets/pk/img/mihawk/',U=n=>D+n+'.webp'+V,ART=U('mihawk');
const FXN=['arcs','burst','crack','fbb_1','fbb_2','fbb_3','fbb_4','fbg_1','fbg_2','fbg_3','fbg_4','fbs_1','fbs_2','fbs_3','fbs_4','fbw_1','fbw_2','fbw_3','fbw_4','hline','hstreak','streak_1','streak_2','streak_3','streak_4','yoru'];
const DUR=5.2,T_IGN=1.05,GREEN='#59ffb4',GREEN2='#c8ffe6',BLACK='#06080a',YSC=.52,GXR=.71,GYR=.5,HOLD=.07;
const T_RISE=T_IGN+.05,T_PATH=T_IGN+.72,T_SW=T_IGN+1.0,SW_D=.32,T_DB=T_SW+SW_D+.02;
const killVoice=()=>{try{if(typeof transformVoices==='object'&&transformVoices)delete transformVoices.darkblade;}catch{}};
document.addEventListener('DOMContentLoaded',killVoice);setTimeout(killVoice,0);
(()=>{const id='pk-mihawk-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;
 s.textContent='.story-battle .blade-bubble,body.pk-on-darkblade .tf-stage,body.pk-on-darkblade .tf-canvas{display:none!important}html body.pk-on-darkblade .story-fighter:not(#_a)>button,html body.pk-on-darkblade .story-fighter.blade-hit:not(#_a)>button{animation:none!important}'
 +'html body .story-battle:has(.uses-darkblade):not(#_a):not(#_b){--hit-moment:calc(2.15s * var(--battle-time,1))!important;--enemy-fall:calc(3s * var(--battle-time,1))!important;--counter-moment:calc(4.9s * var(--battle-time,1))!important;--player-fall:calc(5.1s * var(--battle-time,1))!important}'
 +'body.mh-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}.mh-half{pointer-events:none!important}.mh-dim{position:absolute;inset:0;pointer-events:none}';document.head.append(s);})();
function rng(sd){let seed=sd;return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const eio=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;};
const eoBack=v=>{v=cl(v);const c=1.6;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2);};
const swingE=v=>{v=cl(v);return v<.35?2.2*v*v:1-Math.pow(1-v,3)*(1-.27)/Math.pow(.65,3);};
const bez=(a,c,b,t)=>(1-t)*(1-t)*a+2*(1-t)*t*c+t*t*b;
const remap=T=>T<T_DB?T:T<T_DB+HOLD?T_DB:T-HOLD;
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const tr=s=>typeof yuroT==='function'?yuroT(s):s;
const sp=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;

PK.define({who:c=>typeof isMihawkName==='function'&&isMihawkName(c,c),action:'darkblade',cls:'uses-darkblade',btn:'.blade-skill',total:DUR+.1,fx:[],images:[...FXN.map(U),ART],
 sfx:'assets/pk/mihawk-darkblade.mp3'+V,sfxGain:.95,
 setup(k){const imp=k.imp||{},H=k.H,mir=k.mir,F=k.F0;let ti=k.ti;if(!F[ti])ti=F.findIndex(Boolean);
  const C=k.C0,fighter=C.el?.closest('.story-fighter'),st=k.back.getBoundingClientRect(),fr=fighter?.getBoundingClientRect();
  
  const Y=(y,h=0)=>mir?H-y-h:y,R=p=>({x:p.x-p.w/2,y:Y(p.y-p.h/2,p.h),w:p.w,h:p.h,el:p.el});
  const S=C.h/198,x0=C.x-C.w/2,y0=C.y-C.h/2,fh=fr?Math.max(C.h,Math.min(C.h*1.12,fr.bottom-st.top-y0)):C.h*212/198;
  const FULL={x:x0,y:Y(y0,fh),w:C.w,h:fh},EN=F.map(R),hitsImp=Array.isArray(imp.atomicHits)?imp.atomicHits:null;
  const ALLY=(k.A||[]).filter(p=>p.el!==C.el&&!p.el?.closest('.story-fighter')?.classList.contains('is-fainted')).slice(0,2).map(R);
  const LINE_Y=EN.reduce((n,r)=>n+r.y+r.h*.5,0)/Math.max(1,EN.length),LX0=Math.min(...EN.map(r=>r.x))-100*S,LX1=Math.max(...EN.map(r=>r.x+r.w))+100*S;
  const FC={x:FULL.x+FULL.w/2,y:FULL.y+FULL.h/2};let px=FC.x-160*S;if(px-140*S<0)px=FC.x+160*S;
  const hit=EN.map((r,i)=>hitsImp?!!hitsImp[i]:true),dmg=EN.map((r,i)=>{const h=hitsImp?.[i];return h&&Number.isFinite(h.damage)?'-'+h.damage:'';});
  const dim=document.createElement('div');dim.className='mh-dim';k.back.prepend(dim);
  this._g={S,mir,ti,FULL,FC,EN,ALLY,LINE_Y,LX0,LX1,hit,dmg,dim,fighter,P_SPAWN:{x:px,y:FC.y-30*S},P_START:{x:LX0-40*S,y:LINE_Y+6*S},P_END:{x:LX1+150*S,y:LINE_Y-4*S},
   HIT_:null,clones:[],done:new Set(),parts:[],nextW:0,last:0,R:rng(3)};
  document.body.classList.add('mh-intro');setTimeout(()=>document.body.classList.remove('mh-intro'),(T_IGN+.2)*1000/sp());
  const clean=()=>{try{dim.remove();}catch{}for(const c of this._g.clones){try{c.c.remove();c.b.style.clipPath='';}catch{}}this._g.clones=[];};this._g.clean=clean;
  setTimeout(clean,(DUR+.6)*1000/sp());},
 frame(k,T){const s=this._g;if(!s)return;k.top(60);
  const g=k.f2,im=k.img,W=k.W,H=k.H,S=s.S,dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const t=remap(T),Y=y=>s.mir?H-y:y;
  const yoru=im[U('yoru')];if(!yoru)return;
  const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=im[U(n)];if(a<=0||!img||!img.width)return;if(h<0)h=w*img.height/img.width;g.save();g.globalCompositeOperation=o.mode||'lighter';g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(o.col?tint(img,o.col):img,-w*(o.ax??.5),-h*(o.ay??.5),w,h);g.restore();};
  const fb=(pre,n,f,x,y,w,h,rot=0,a=1,mode='lighter',col=null)=>{if(a<=0)return;const img=im[U(pre+'_'+(1+(((Math.floor(f)%n)+n)%n)))];if(!img)return;g.save();g.globalCompositeOperation=mode;g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(col?tint(img,col):img,-w/2,-h/2,w,h);g.restore();};
  const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
  const {FULL,FC,EN,ALLY,LINE_Y,LX0,LX1,P_SPAWN,P_START,P_END}=s,MAIN=s.ti;
  
  const yoruState=t=>{if(t<T_RISE)return null;
   if(t<T_PATH){const u=(t-T_RISE)/(T_PATH-T_RISE),r=eoBack(u/.8);return {x:P_SPAWN.x,y:lerp(P_SPAWN.y+70*S,P_SPAWN.y,r)-5*S*Math.sin((t-T_RISE)*6)*sm(u/.6),rot:Math.PI/2+.05*Math.sin((t-T_RISE)*3),sc:lerp(.85,1,r),a:sm(u/.25),rev:eio(u/.85)};}
   if(t<T_SW){const u=eio((t-T_PATH)/(T_SW-T_PATH)),back=Math.sin(Math.PI*cl(((t-T_PATH)/(T_SW-T_PATH)-.7)/.3))*26*S;
    return {x:bez(P_SPAWN.x,P_SPAWN.x-120*S,P_START.x,u)-back,y:bez(P_SPAWN.y,LINE_Y-120*S,P_START.y,u),rot:lerp(Math.PI/2+.05*Math.sin((T_PATH-T_RISE)*3),Math.PI+.22,u),sc:lerp(1,1.08,u),a:1,rev:1};}
   const kk=cl((t-T_SW)/SW_D),e=swingE(kk);
   if(kk<1)return {x:lerp(P_START.x,P_END.x,e),y:LINE_Y+6*S-26*S*Math.sin(Math.PI*e),rot:lerp(Math.PI+.22,Math.PI-.12,e),sc:1.08,a:1,rev:1};
   const v=(t-T_SW-SW_D)/.55;if(v>1)return null;
   return {x:P_END.x+24*S*eo(v),y:LINE_Y-4*S-40*S*eio(v),rot:lerp(Math.PI-.12,Math.PI*1.35,eio(v)),sc:1.08-.1*v,a:1-sm((v-.25)/.75),rev:1,dissolve:v};};
  const tipOf=q=>{const L=yoru.width*YSC*GXR*q.sc*S;return {x:q.x-Math.cos(q.rot)*L,y:q.y-Math.sin(q.rot)*L};};
  const hits=()=>s.HIT_||(s.HIT_=EN.map(r=>{const cx=r.x+r.w/2;for(let tt=T_SW;tt<T_SW+SW_D;tt+=.002){const q=yoruState(tt);if(tipOf(q).x>=cx)return tt;}return T_SW+SW_D;}));
  const drawYoru=q=>{if(!q||q.a<=0)return;const w=yoru.width*YSC*S,h=yoru.height*YSC*S,ox=-w*GXR,oy=-h*GYR;g.save();g.translate(q.x,q.y);g.rotate(q.rot);g.scale(q.sc,q.sc);
   if(q.rev<1){g.beginPath();g.rect(ox+w*(1-q.rev),oy-12*S,w*q.rev+12*S,h+24*S);g.clip();}
   g.globalAlpha=q.a*.35;g.drawImage(tint(yoru,'#ffffff'),ox-2*S,oy-2*S,w+4*S,h+4*S);g.globalAlpha=q.a;g.drawImage(yoru,ox,oy,w,h);g.restore();};
  
  const upright=(x,y,fn)=>{g.save();g.translate(x,y);if(s.mir)g.scale(1,-1);fn();g.restore();};
  const dmgM=(p,txt,u,big=1,col='#fff')=>{if(!txt||u<0||u>1)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.9-.9*eo(u/.1):1;
   upright(p.x,p.y-28*S*eo(u)*(s.mir?-1:1),()=>{g.scale(big*pop*S,big*pop*S);g.rotate(-.06);g.globalAlpha=a;g.font='italic 900 38px Impact, "Arial Black", sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=9;g.strokeStyle='#000';g.strokeText(txt,0,0);g.fillStyle=col;g.fillText(txt,0,0);});};
  const badgeS=(p,u,txt,iconK)=>{if(u<0)return;const a=sm(u/.25)*(1-sm((T-(DUR-.5))/.4)),dy=10*S*(1-eo(u/.3));
   upright(p.x,p.y+dy,()=>{g.scale(S,S);g.globalAlpha=a;g.font='800 13px system-ui, sans-serif';const w=g.measureText(txt).width+40;g.fillStyle='rgba(6,10,10,.88)';g.strokeStyle=GREEN;g.lineWidth=2;
    g.beginPath();g.roundRect(-w/2,-14,w,28,14);g.fill();g.stroke();const ic=im[U(iconK)];if(ic){g.save();g.globalCompositeOperation='lighter';g.drawImage(tint(ic,GREEN),-w/2+6,-9,18,18);g.restore();}
    g.fillStyle='#eafff5';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,-w/2+28,1);});};
  
  {const dm=sm((T-T_IGN+.25)/.45)*(1-sm((T-(DUR-.6))/.55));s.dim.style.backdropFilter=s.dim.style.webkitBackdropFilter=dm>0?`saturate(${(1-.6*dm).toFixed(3)})`:'';s.dim.style.background=`rgba(2,8,6,${(.5*dm).toFixed(3)})`;}
  
  {const drift=.025*sm((t-T_RISE)/1.0)*(1-sm((t-T_DB)/.8)),zt=s.zoomT??-9,z=1+drift+.05*Math.pow(cl(1-(T-zt)/.4)*(T>=zt?1:0),2);if(z>1.0005)k.zoom(z,`${(LINE_Y/H*0+50).toFixed(0)}% 44%`);}
  
  {const up=sm((t-T_RISE)/.5)*(1-sm((t-T_DB-.3)/.6)),push=Math.sin(Math.PI*cl((t-T_SW)/.5))*.9,th=(-.025*up+.04*push)*(s.mir?-1:1),L=100*S;
   if(up>0||push>0)k.mv(k.C0,{x:L*Math.sin(th),y:-6*S*up*(s.mir?-1:1),r:th*180/Math.PI});}
  
  EN.forEach((r,i)=>{const b=r.el;if(!b||!s.hit[i])return;const u=t-hits()[i];let c=s.clones.find(q=>q.b===b);
   if(u<0||u>.8){if(c){c.c.remove();b.style.clipPath='';s.clones.splice(s.clones.indexOf(c),1);}return;}
   if(!c){const c2=b.cloneNode(true);c2.classList.add('mh-half');c2.removeAttribute('id');c2.style.cssText+=`;position:absolute;left:${b.offsetLeft}px;top:${b.offsetTop}px;width:${b.offsetWidth}px;height:${b.offsetHeight}px;margin:0;z-index:2;animation:none`;b.after(c2);c={b,c:c2};s.clones.push(c);}
   const d=(i===MAIN?15:10)*S*eo(u/.07)*(1-eio((u-.25)/.5)),fl=Math.max(0,1-u/.2),bh=b.offsetHeight,ly=Math.max(0,Math.min(bh,(Y(LINE_Y)-(s.mir?H-r.y-r.h:r.y))/r.h*bh));
   const f=fl>0?`brightness(${(1+2.2*fl).toFixed(2)}) saturate(${(1-.5*fl).toFixed(2)})`:'';
   c.c.style.clipPath=`inset(-40px -40px ${(bh-ly).toFixed(1)}px -40px)`;b.style.clipPath=`inset(${ly.toFixed(1)}px -40px -40px -40px)`;
   c.c.style.translate=`${d.toFixed(1)}px ${(-d*.3).toFixed(1)}px`;c.c.style.filter=f;k.mv(k.F0[i],{x:-d*.4,y:d*.2+.001,f:f||undefined});});
  
  g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  
  {const aa=sm((t-T_RISE)/.3)*(1-sm((t-T_PATH)/.25));if(aa>0){spr('burst',P_SPAWN.x,P_SPAWN.y,320*S,320*S,t*.6,.4*aa,{col:'#0a1511',mode:'source-over'});spr('arcs',P_SPAWN.x,P_SPAWN.y,260*S,260*S,t*1.4,.35*aa,{col:'#ffffff'});}}
  
  if(t>=T_SW&&t<T_SW+SW_D+.25){const t1=Math.min(t,T_SW+SW_D),t0=Math.max(T_SW,t1-.12),fade=1-sm((t-T_SW-SW_D)/.25),pts=[];
   for(let n=0;n<=18;n++){const q=yoruState(lerp(t0,t1,n/18));if(q)pts.push(tipOf(q));}
   for(const [w,col,mode,a] of [[22,GREEN,'lighter',.18],[16,BLACK,'source-over',.95],[2.5,'#ffffff','lighter',.9]]){g.save();g.globalCompositeOperation=mode;g.strokeStyle=col;g.lineCap='round';
    for(let n=1;n<pts.length;n++){g.globalAlpha=a*fade*(n/pts.length);g.lineWidth=w*S*(n/pts.length);g.beginPath();g.moveTo(pts[n-1].x,pts[n-1].y);g.lineTo(pts[n].x,pts[n].y);g.stroke();}g.restore();}}
  if(t>=T_SW&&t<T_SW+SW_D)for(let n=6;n>=1;n--){const q=yoruState(t-n*.012);if(q)drawYoru({...q,a:.12*(1-n/7)});}
  drawYoru(yoruState(t));
  
  if(t>=T_SW){const q=yoruState(Math.min(t,T_SW+SW_D-.001)),xr=Math.min(LX1,Math.max(LX0,tipOf(q).x)),len=xr-LX0,life=1-sm((t-(T_DB+1.3))/.7),pulse=1-.4*sm((t-T_DB)/.5),hl=im[U('hline')];
   if(len>1&&life>0&&hl){g.save();g.translate(LX0,LINE_Y);g.globalCompositeOperation='lighter';g.globalAlpha=.5*life;g.drawImage(tint(hl,GREEN),0,-22*S*pulse,len,44*S*pulse);
    g.globalCompositeOperation='source-over';g.globalAlpha=life;g.drawImage(tint(hl,BLACK),0,-8*S*pulse,len,16*S*pulse);g.globalCompositeOperation='lighter';g.globalAlpha=.85*life;g.drawImage(tint(hl,GREEN2),0,-1.5*S,len,3*S);g.restore();}}
  
  EN.forEach((r,i)=>{if(!s.hit[i])return;const p={x:r.x+r.w/2,y:r.y+r.h/2},u=t-hits()[i],main=i===MAIN;
   if(u>=0)once('h'+i,()=>k.shake(T,.32,main?12:7));
   if(u>=0&&u<.55){const kk=eo(u/.35),fa=1-sm(u/.5),sz=main?1.25:1;if(u<.28)fb('fbb',4,u/.28*4,p.x,LINE_Y,230*sz*S,230*sz*S,(i%2?.35:-.25),1,'lighter');spr('burst',p.x,LINE_Y,(60+200*kk)*sz*S,(60+200*kk)*sz*S,i,fa*.5,{col:'#ffffff'});}
   const m=sm((u-.45)/.4)*(1-sm((T-(DUR-.55))/.45));if(m>0){spr('crack',p.x+28*S,r.y+46*S,46*S,46*S,.3+i,m,{col:GREEN,mode:'lighter'});spr('crack',p.x+28*S,r.y+46*S,40*S,40*S,.3+i,m,{col:BLACK,mode:'source-over'});}
   dmgM({x:p.x+(i%2?38:-38)*S,y:r.y+54*S},s.dmg[i],(u-.04)/1.2,main?1.15:.9,main?'#9dffd2':'#ffffff');
   badgeS({x:p.x,y:r.y+r.h+20*S},t-(T_DB+.5+i*.08),tr('MARQUÉ · +20 % · 2T'),'crack');});
  
  {const wu=(t-T_DB)/.42;if(wu>-.02&&wu<1.1){const p=1-Math.pow(1-cl(wu),2.2),x=lerp(-380*S,W+420*S,p),v=2.2*Math.pow(1-cl(wu),1.2)*(W+800*S)/.42/S;
    const st=1+Math.min(1.4,v/3600),hh=820*S,ww=520*st*S,fr=t*30,cy=LINE_Y+40*S,fade=1-sm((wu-.85)/.25);
    for(let n=0;n<5;n++){const yy=cy+((n-2)*110+20*Math.sin(n*2.1))*S,len=(360+v*.16)*S;fb('fbs',4,fr+n,x-len*.55,yy,len,(70-Math.abs(n-2)*12)*S,0,.85*fade);}
    fb('fbg',4,fr,x-30*S,cy,ww*1.02,hh*1.02,0,.95*fade,'source-over',BLACK);fb('fbg',4,fr,x,cy,ww,hh,0,fade,'source-over');fb('fbg',4,fr+2,x+10*S,cy,ww*.98,hh*.98,0,.35*fade,'lighter');
    if(t>s.nextW){s.nextW=t+.012;for(let j=0;j<2;j++){const yy=cy+(s.R()*640-320)*S,spd=(400+s.R()*500)*S;s.parts.push({x:x+60*S,y:yy,vx:spd,vy:(s.R()*80-40)*S,sz:(10+s.R()*12)*S,life:.25+s.R()*.25,age:0,col:s.R()<.6?'#bfffe6':GREEN});}}
    if(wu>=0)once('db',()=>{k.shake(T,.32,16);s.zoomT=T;});}}
  
  {const bu=(t-T_DB-.12)/.45;if(bu>0&&bu<1)EN.forEach((r,i)=>{if(!s.hit[i])return;fb('fbw',4,bu*4,r.x+r.w/2,r.y+r.h*.35,r.w*2.1,r.w*2.1,0,(1-sm((bu-.5)/.5))*.85,'lighter');});}
  
  ALLY.forEach((r,i)=>{const p={x:r.x+r.w/2,y:r.y+r.h/2},u=t-(T_DB+.75+i*.1);if(u<0)return;const a=sm(u/.3)*(1-sm((T-(DUR-.55))/.45));
   for(let j=0;j<3;j++){const v=((t*1.4+j/3)%1);spr('streak_'+(1+j),p.x+(j-1)*34*S,r.y+r.h-v*r.h,90*S,18*S,-Math.PI/2,Math.sin(Math.PI*v)*.8*a,{col:GREEN});}
   if(u<.4)spr('arcs',p.x,p.y,(120+200*eo(u/.4))*S,(120+200*eo(u/.4))*S,0,(1-u/.4)*.9,{col:GREEN2});
   badgeS({x:p.x,y:r.y+r.h+20*S},u-.1,tr('+20 % VITESSE · 2T'),'arcs');});
  
  s.parts=s.parts.filter(q=>{q.age+=dt;if(q.age>q.life)return false;q.vy-=110*S*dt;q.vx*=.97;q.x+=q.vx*dt;q.y+=q.vy*dt;const r=q.age/q.life,vv=Math.hypot(q.vx,q.vy)/S;spr('hstreak',q.x,q.y,q.sz*(1+vv*.045),q.sz*.45,Math.atan2(q.vy,q.vx),1-r,{col:r<.3?'#ffffff':q.col});return true;});
  g.restore();
  if(T>DUR)s.clean();
  this.title(k,T);},
 
 title(k,T){if(T>T_IGN)return;const g=k.f2,im=k.img,art=im[ART],W=k.W,H=k.H;if(!art)return;
  const tin=eo(T/.16),tout=sm((T-(T_IGN-.18))/.18),A=1-tout,sc=Math.max(W/1280,H/720);
  g.save();g.translate((W-1280*sc)/2,(H-720*sc)/2);g.scale(sc,sc);
  const topL=72,topR=0,slide=40*(1-tin),yAt=x=>topL+(topR-topL)*x/1280-slide;
  g.save();g.globalAlpha=A;g.beginPath();g.moveTo(-800,yAt(-800));g.lineTo(2080,yAt(2080));g.lineTo(2080,1400);g.lineTo(-800,1400);g.closePath();g.clip();
  g.fillStyle='#000';g.fillRect(-800,-400,2880,1800);
  const ex=560-20*T,ey=190,s=Math.max(1.9*(1+.04*T),(1320-ex)/(art.width*.48),(ex+40)/(art.width*.52),(760-ey)/(art.height*.58),(ey+40)/(art.height*.42)) ;g.globalAlpha=A*tin;g.drawImage(art,ex-art.width*.52*s,ey-art.height*.42*s,art.width*s,art.height*s);
  const vg=g.createRadialGradient(640,288,260,640,360,900);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.globalAlpha=A;g.fillStyle=vg;g.fillRect(-800,-400,2880,1800);g.restore();
  g.save();g.globalAlpha=A;g.shadowColor='#ff3a10';g.shadowBlur=16;g.strokeStyle='#ff4a1e';g.lineWidth=5;g.beginPath();g.moveTo(-800,yAt(-800));g.lineTo(2080,yAt(2080));g.stroke();
  g.shadowBlur=0;g.strokeStyle='rgba(255,235,220,.9)';g.lineWidth=1.2;g.beginPath();g.moveTo(-800,yAt(-800)-1);g.lineTo(2080,yAt(2080)-1);g.stroke();g.restore();
  
  const ang=-.104,bc={x:640,y:362},bh=118,L=2400,wipe=eo(T/.2);
  g.save();g.globalAlpha=A;g.translate(bc.x,bc.y);g.rotate(ang);g.beginPath();g.rect(-L/2,-bh/2-12,L*wipe,bh+24);g.clip();
  g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fillRect(-L/2,-bh/2,L,bh);g.restore();
  const gr=g.createLinearGradient(0,-bh/2,0,bh/2);gr.addColorStop(0,'rgba(0,0,0,.88)');gr.addColorStop(.55,'rgba(0,0,0,.76)');gr.addColorStop(1,'rgba(0,0,0,.91)');g.fillStyle=gr;g.fillRect(-L/2,-bh/2,L,bh);
  g.shadowColor='#ff3a10';g.shadowBlur=10;g.fillStyle='rgba(255,90,60,.9)';g.fillRect(-L/2,-bh/2-1,L,2);g.fillStyle='#ff3a1a';g.shadowBlur=16;g.fillRect(-L/2,bh/2-2,L,4);
  g.shadowBlur=0;g.fillStyle='rgba(255,240,230,.85)';g.fillRect(-L/2,-bh/2-1,L,1);g.restore();
  const ta=(T-.1)/.22;if(ta>0){g.save();g.translate(bc.x+50+70*(1-eo(ta))-40*tout,bc.y-8);g.rotate(ang);g.globalAlpha=A*sm(ta/.4);
   g.font='italic 900 64px "Arial Black", Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=18;g.fillStyle='#fff';g.fillText('DARK BLADE',0,-6);
   g.shadowColor='rgba(255,80,30,.6)';g.shadowBlur=10;g.fillText('DARK BLADE',0,-6);g.shadowBlur=0;g.font='700 15px system-ui, sans-serif';g.fillStyle='rgba(215,205,200,.85)';
   g.fillText('ULTI · DRACULE MIHAWK'.split('').join('   '),-40,42);g.restore();}
  g.restore();}
});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-mihawk.js");}
/* pk-hisoka.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=2911',D='assets/pk/img/hisoka/',U=n=>D+n+'.webp'+V,ART=U('his');
const FXN=['aura1','aura2','aura3','burst','glow','hit1_1','hit1_2','hit1_3','hit1_4','hit1_5','hstreak','pati1','pbb_1','pbb_2','pbb_3','pbb_4','pbs_1','pbs_2','pbs_3','pbs_4','pbw_1','pbw_2','pbw_3','pbw_4','shock_my_1','shock_my_2','shock_my_3','streak_2','sw2_3'];
const PK_='#ff4fb8',PK2='#ffc2e8',T_IGN=1.05,U_DUR=4.9,P_DUR=3.7,P_SPLIT=2.0;
const isHisoka=c=>{try{return typeof rwIdentify==='function'?rwIdentify(c,c)==='hisoka':/^hisoka(morow)?$/.test(String(c?.name||'').toLowerCase().replace(/[^a-z]/g,''));}catch{return false;}};
(()=>{const id='pk-hisoka-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;
 s.textContent='html body.pk-on-skill .story-fighter.uses-skill:not(#_a)>button,html body.pk-on-bungee .story-fighter:not(#_a)>button,html body.pk-on-skill .story-fighter.is-hit:not(#_a)>button{animation:none!important}'
 +'html body.hk-unhide .story-fighter.is-rw-hidden:not(#_a)>button{filter:none!important;animation:none!important}html body.hk-unhide .story-fighter.is-rw-hidden:not(#_a)>button img{opacity:1!important;filter:none!important}html body.hk-unhide .story-fighter.is-rw-hidden>button::after,body.hk-unhide .rw-hidden-tag{display:none!important}'
 +'html body .story-battle:has(.uses-texture):not(#_a):not(#_b){--hit-moment:calc(3.45s * var(--battle-time,1))!important;--enemy-fall:calc(4s * var(--battle-time,1))!important;--counter-moment:calc(2s * var(--battle-time,1))!important;--player-fall:calc(2.4s * var(--battle-time,1))!important}html body.pk-on-hisokareveal .story-battle:not(#_a):not(#_b){--hit-moment:calc(.55s * var(--battle-time,1))!important;--enemy-fall:calc(1.1s * var(--battle-time,1))!important}'
 +'html body .story-fighter.uses-texture:not(#_a),html body .story-fighter.uses-skill.is-rw-hidden:not(#_a){animation:none!important}' 
 +'body.hk-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';document.head.append(s);})();
function rng(sd){let seed=sd;return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const eio=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;};
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const tr=s=>typeof yuroT==='function'?yuroT(s):s;
const sp=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
const SUITS=['♠','♥','♦','♣'];


function geo(k,ti){const H=k.H,mir=k.mir,C=k.C0,Y=(y,h=0)=>mir?H-y-h:y,R=p=>({x:p.x-p.w/2,y:Y(p.y-p.h/2,p.h),w:p.w,h:p.h,el:p.el});
 const S=C.h/198,HIS=R(C),HC={x:HIS.x+HIS.w/2,y:HIS.y+HIS.h/2},EN=k.F0.map(R);return {S,mir,H,HIS,HC,HAND:{x:HC.x+46*S,y:HC.y-50*S},EN,ti,Y};}

function tools(k,s){const g=k.f2,im=k.img,S=s.S;
 const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=im[U(n)];if(a<=0||!img||!img.width)return;if(h<0)h=w*img.height/img.width;g.save();g.globalCompositeOperation=o.mode||'lighter';g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(o.col?tint(img,o.col):img,-w*(o.ax??.5),-h*(o.ay??.5),w,h);g.restore();};
 const fb=(pre,n,f,x,y,w,h,rot=0,a=1,mode='lighter')=>{if(a<=0)return;const img=im[U(pre+'_'+(1+(((Math.floor(f)%n)+n)%n)))];if(!img)return;g.save();g.globalCompositeOperation=mode;g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(img,-w/2,-h/2,w,h);g.restore();};
 const seq=(pre,n,x,y,w,rot,u,o={})=>{if(u<0||u>=1)return;spr(pre+'_'+(1+Math.min(n-1,Math.floor(u*n))),x,y,w,-1,rot,o.a??1,o);};
 const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
 const upright=(x,y,fn)=>{g.save();g.translate(x,y);if(s.mir)g.scale(1,-1);fn();g.restore();};
 const txtPop=(p,u,txt,size=32,col='#fff',rise=26)=>{if(!txt||u<0||u>1)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.8-.8*eo(u/.1):1;
  upright(p.x,p.y-rise*S*eo(u)*(s.mir?-1:1),()=>{g.scale(pop*S,pop*S);g.rotate(-.05);g.globalAlpha=a;g.font=`italic 900 ${size}px Impact, "Arial Black", sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*.22;g.strokeStyle='#000';g.strokeText(txt,0,0);g.fillStyle=col;g.fillText(txt,0,0);});};
 const chip=(p,u,txt,col=PK_,end=99)=>{if(u<0||u>end)return;const a=sm(u/.2)*(1-sm((u-end+.3)/.3))*(1-sm((s.T-(s.DUR-.45))/.4)),dy=8*S*(1-eo(u/.25));
  upright(p.x,p.y+dy*(s.mir?-1:1),()=>{g.scale(S,S);g.globalAlpha=a;g.font='800 12px system-ui, sans-serif';const w=g.measureText(txt).width+26;g.fillStyle='rgba(14,4,10,.9)';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.roundRect(-w/2,-13,w,26,13);g.fill();g.stroke();g.fillStyle='#ffeef8';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,1);});};
 const banner=(u,title,sub,dur=1.1)=>{if(u<0||u>dur)return;const W=k.W,tin=eio(u/.2),a=1-sm((u-dur+.25)/.25),bh=70,L=2600,sc=Math.max(W/1280,k.H/720);
  g.save(); g.setTransform(g.canvas.width/W,0,0,g.canvas.height/k.H,0,0);g.globalAlpha=a;g.translate(W/2,k.H*362/720);g.scale(sc,sc);g.rotate(-.104);g.beginPath();g.rect(-L/2,-bh/2,L*tin,bh);g.clip();
  g.fillStyle='rgba(14,3,10,.9)';g.fillRect(-L/2,-bh/2,L,bh);g.fillStyle=PK_;g.fillRect(-L/2,bh/2-3,L,3);g.fillStyle='rgba(255,235,245,.9)';g.fillRect(-L/2,-bh/2,L,1.5);
  g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(255,80,190,.75)';g.shadowBlur=16;g.font='italic 900 34px "Arial Black", Impact, sans-serif';g.fillStyle='#fff';g.fillText(title,0,-7);
  g.shadowBlur=0;g.font='700 11px system-ui, sans-serif';g.fillStyle='#ffc2e8';g.fillText(sub.split('').join(' '),0,20);g.restore();};
 const playCard=(x,y,rot,sc,a,suit=0)=>{if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(rot);g.scale(sc*S,sc*S);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=6;
  g.fillStyle='#fbf7f2';g.beginPath();g.roundRect(-15,-21,30,42,4);g.fill();g.shadowBlur=0;g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.stroke();
  g.fillStyle=suit%2?'#d61f43':'#14121a';g.textAlign='center';g.textBaseline='middle';g.font='bold 18px "Segoe UI Symbol", serif';g.fillText(SUITS[suit],0,2);
  g.font='bold 8px system-ui, sans-serif';g.fillText('A',-9,-14);g.save();g.rotate(Math.PI);g.fillText('A',-9,-14);g.restore();g.restore();};
 const nenCard=(x,y,ang,t,a=1,sc=1,suit=0,spin=0)=>{if(a<=0)return;const fl=1+.08*Math.sin(t*40),q=sc*S;
  fb('pbs',4,t*30,x-Math.cos(ang)*70*q,y-Math.sin(ang)*70*q,200*q,60*q*fl,ang,.9*a);
  spr(['aura1','aura2','aura3'][Math.floor(t*20)%3],x-Math.cos(ang)*10*S,y-Math.sin(ang)*10*S,110*q,90*q,ang-Math.PI/2,.85*a,{col:PK_});
  spr('glow',x,y,140*q,100*q,ang,.7*a,{col:PK_});playCard(x,y,ang+Math.PI/2+spin,sc,a,suit);spr('glow',x,y,60*q,60*q,0,.5*a,{col:PK2});};
 const gum=(x0,y0,x1,y1,w,a,t,sag=30,wob=0)=>{if(a<=0)return;w*=S;sag*=S;wob*=S;const N=22,L=Math.hypot(x1-x0,y1-y0),nx=-(y1-y0)/(L||1),ny=(x1-x0)/(L||1);
  const P=q=>{const sn=Math.sin(Math.PI*q),off=sag*sn+wob*Math.sin(q*18-t*30)*sn;return {x:lerp(x0,x1,q)+nx*off,y:lerp(y0,y1,q)+ny*off+sag*.3*sn};};
  for(const [mul,col,mode,al] of [[2.6,PK_,'lighter',.35],[1,PK_,'source-over',.9],[.35,PK2,'lighter',.95]])for(let i=1;i<=N;i++){const p0=P((i-1)/N),p1=P(i/N),d=Math.hypot(p1.x-p0.x,p1.y-p0.y),thin=1-.45*Math.sin(Math.PI*i/N);
   spr('streak_2',(p0.x+p1.x)/2,(p0.y+p1.y)/2,d*1.6,w*mul*thin,Math.atan2(p1.y-p0.y,p1.x-p0.x),al*a,{col,mode});}
  for(const [px,py] of [[x0,y0],[x1,y1]]){spr('glow',px,py,w*5,w*5,0,.6*a,{col:PK_});fb('pbw',4,t*10,px,py-w,w*4,w*4,0,.7*a);}};
 const gumMark=(p,a,t)=>{if(a<=0)return;fb('pbw',4,t*10,p.x,p.y,70*S,70*S,0,.8*a);spr('glow',p.x,p.y,90*S,90*S,0,.55*a,{col:PK_});spr('burst',p.x,p.y,54*S,54*S,t,.7*a,{col:PK2});};
 
 const emit=(x,y,n,v0,up=1,col=null)=>{for(let i=0;i<n;i++){const an=s.R()*6.283,v=(v0*.3+s.R()*v0*.7)*S,vy=Math.sin(an)*v-up*(40+s.R()*120)*S,sz=(10+s.R()*16)*S,life=.35+s.R()*.45,kk=Math.floor(s.R()*4),r=s.R()*6;if(kk===3)s.parts.push({x,y,vx:Math.cos(an)*v,vy,sz,life,age:0,r,col});}};
 const drawParts=dt=>{s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*S*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const q=p.age/p.life;spr('pati1',p.x,p.y,p.sz,-1,p.r,1-q,{col:p.col?(q<.3?'#ffffff':p.col):(q<.4?'#ffe0ff':'#c070ff')});return true;});};
 return {g,spr,fb,seq,once,txtPop,chip,banner,playCard,nenCard,gum,gumMark,emit,drawParts};}

function dimLayer(k){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none';k.back.prepend(d);return d;}
function setDim(d,v){if(!d)return;d.style.backdropFilter=d.style.webkitBackdropFilter=v>0?`saturate(${(1-.45*v).toFixed(3)}) brightness(${(1-.35*v).toFixed(3)})`:'';d.style.background=`rgba(20,0,14,${(.3*v).toFixed(3)})`;}
const kick=u=>u>=0?Math.sin(Math.PI*cl(u/.35))*(1-cl(u/.35)):0;
const flashF=f=>f>0?`brightness(${(1+1.6*f).toFixed(2)}) saturate(${(1-.3*f).toFixed(2)}) sepia(${(.25*f).toFixed(2)})`:undefined;




const T_REV=T_IGN+1.85,revOf=imp=>Array.isArray(imp?.hisokaReveal)&&imp.hisokaReveal.length?imp.hisokaReveal[0]:null;
const ULTI={fx:[],images:[...FXN.map(U),ART],sfxGain:.95,
 setup(k){const imp=k.imp||{},rev=this.action==='hisokareveal'?imp:revOf(imp),off=this.action==='hisokareveal'?T_REV:0,end=this.action==='hisokareveal'||rev?U_DUR:T_REV+.05;
  let ti=rev&&Number.isInteger(rev.index)&&k.F0[rev.index]?rev.index:k.ti;if(!k.F0[ti])ti=k.F0.findIndex(Boolean);const G=geo(k,ti),S=G.S,tg=G.EN[ti]||G.EN[0];
  
  const ex=Math.max(...G.EN.map(r=>r.x+r.w/2)),ey=G.EN.reduce((n,r)=>n+r.y+r.h/2,0)/Math.max(1,G.EN.length);let rx=ex+20*S;if(rx+80*S>k.W)rx=Math.min(...G.EN.map(r=>r.x+r.w/2))-20*S;
  const dmg=rev&&!rev.dodged&&Number.isFinite(rev.damage)&&rev.damage>0?'-'+rev.damage:'';
  this._g={...G,tg,tp:{x:tg.x+tg.w/2,y:tg.y+tg.h/2},RP:{x:rx,y:lerp(ey,G.HC.y,.45)},RS:.78,dmg,off,DUR:end,T:0,done:new Set(),parts:[],last:0,R:rng(3),dim:dimLayer(k)};
   
  if(!off)k.cutin({t0:.05,dur:T_IGN,col:PK_,rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:ART,pos:'50% 22%',z:1},{src:ART,pos:'50% 60%',z:1}],title:tr('TEXTURE TROMPEUSE'),sub:tr('ULTI · HISOKA MOROW')});
  if(!off){document.body.classList.add('hk-intro');setTimeout(()=>document.body.classList.remove('hk-intro'),(T_IGN+.2)*1000/sp());}
   
  document.body.classList.add('hk-unhide');clearTimeout(window.__hkUnhideT);window.__hkUnhideT=setTimeout(()=>document.body.classList.remove('hk-unhide'),(end-off)*1000/sp());
  const d=this._g.dim;setTimeout(()=>{try{d.remove();}catch{}},(U_DUR+.6)*1000/sp());},
 frame(k,Tk){const s=this._g;if(!s)return;k.top(60); const T=Math.min(Tk+s.off,s.DUR<U_DUR?T_REV-.01:99);s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const t=T,S=s.S,H=s.H;
  const {g,spr,fb,seq,once,txtPop,chip,nenCard,gum,playCard,emit,drawParts}=tools(k,s);
  const {HIS,HC,EN,tg,tp,RP,RS}=s,T0=T_IGN,TINV=T0+.1,TRY=T0+.95,TREV=T0+1.85,TTH=TREV+.35,TIMP=TTH+.2,TBACK=TIMP+.45,real=y=>s.mir?H-y:y;
  setDim(s.dim,(s.off?1:sm((T-(T_IGN-.25))/.4))*(1-sm((T-(s.DUR-.5))/.45)));
  if(T<T_IGN-.18)return;
  const iu=(t-TINV)/.55,inv=sm(iu),reveal=t>=TREV,ru=t-TREV,back=sm((t-TBACK)/.45),xu=t-TIMP;
  
  if(!reveal){const a=1-.88*inv,rip=inv*(1-.5*inv);k.mv(k.C0,{x:Math.sin(t*9+1)*6*S*rip,y:.001,o:Math.max(.05,a),f:inv>.05?`saturate(${(1-.6*inv).toFixed(2)}) drop-shadow(0 0 ${(10*inv).toFixed(1)}px ${PK_})`:undefined});}
  else{const pos=back>0?{x:lerp(RP.x,HC.x,back),y:lerp(RP.y,HC.y,back)}:RP,sc=lerp(RS,1,back),ap=sm(ru/.15);k.mv(k.C0,{x:pos.x-HC.x,y:real(pos.y)-real(HC.y)+.001,s:sc,o:Math.max(.02,ap),f:`drop-shadow(0 0 ${(28*(1-back)*S).toFixed(1)}px ${PK_})`});}
  
  {const f=k.F0[s.ti];if(f&&xu>=0){const kb=kick(xu);k.mv(f,{y:-16*S*kb*(s.mir?-1:1)+.001,r:.04*kb*57.3,f:flashF(Math.max(0,1-xu/.18))});}}
  g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  if(!reveal){if(iu>=0&&iu<1.2){const sw=eio(iu/.7);fb('pbw',4,t*12,HC.x,lerp(HIS.y+HIS.h,HIS.y-40*S,sw),240*S,160*S,Math.PI,(1-sm((iu-.7)/.5))*.9);}
   if(inv>.5){g.save();g.globalAlpha=.55*inv*(.6+.4*Math.sin(t*6));g.strokeStyle=PK_;g.lineWidth=2*S;g.setLineDash([6*S,8*S]);g.lineDashOffset=-t*40*S;g.strokeRect(HIS.x,HIS.y,HIS.w,HIS.h);g.restore();}
   chip({x:HC.x,y:HIS.y+HIS.h+22*S},iu-.6,tr('INVISIBLE · 1 TOUR'),PK_);}
  
  const att=EN.map((r,i)=>i).filter(i=>i!==s.ti).concat(s.ti).slice(0,2).reverse();
  [[TRY,att[0]],[TRY+.3,att[1]??att[0]]].forEach(([h,i],j)=>{const r=EN[i];if(!r)return;const src={x:r.x+r.w/2,y:r.y+r.h/2},u=(t-h)/.25;
   if(u>=0&&u<1.6){const kk=eio(Math.min(1,u)),x=lerp(src.x,HC.x+60*S,kk),y=lerp(src.y,HC.y+120*S,kk);
    spr('streak_2',(src.x+x)/2,(src.y+y)/2,Math.hypot(x-src.x,y-src.y),18*S,Math.atan2(HC.y-src.y,HC.x-src.x),(1-sm((u-1)/.5))*.7,{col:'#ffffff'});
    if(u>=1)txtPop({x:HC.x+(j?-40:40)*S,y:HIS.y+80*S},(u-1)/1.2,tr('RATÉ'),28,'#ffc2e8');}});
  chip({x:(EN[EN.length-1].x+EN[EN.length-1].w/2+HC.x)/2+150*S,y:lerp(tp.y,HC.y,.5)},t-TRY-.2,tr('CIBLE INTROUVABLE'),'#ffffff',1.0);
  if(reveal){if(ru<.5){const p=ru/.5;fb('pbb',4,p*4,HC.x,HC.y,230*S,260*S,-.4,1-sm((p-.6)/.4));fb('pbw',4,t*12,HC.x,HC.y+20*S,200*S,200*S,0,.7*(1-p));}
   if(ru<.3){spr('glow',RP.x,RP.y,300*S*eo(ru/.3),340*S*eo(ru/.3),0,1-ru/.3,{col:PK_});seq('shock_my',3,RP.x,RP.y,300*S,ru,ru/.3,{col:PK2});}
   once('rev',()=>{k.shake(Tk,.3,8);emit(RP.x,RP.y,20,420,.3,PK_);});
   chip({x:RP.x,y:RP.y-112*S},ru-.1,tr('VÉRITABLE POSITION'),PK_,1.0);
   const HP={x:RP.x-50*S,y:RP.y-40*S};
   [-.18,0,.18].forEach((da,j)=>{const u=(t-TTH-j*.05)/.2,ang=Math.atan2(tp.y-HP.y,tp.x-HP.x)+da*(1-cl(u));if(u>=0&&u<1){const kk=u*u;nenCard(lerp(HP.x,tp.x+(j-1)*20*S,kk),lerp(HP.y,tp.y+(j-1)*30*S,kk),ang,t,1,1.25,j+1,u*8);}});
   const gu=t-TTH;if(gu>.05&&gu<1.1){const pull=Math.sin(Math.PI*cl((gu-.15)/.5));gum(HP.x,HP.y,tp.x+40*S*pull,tp.y+26*S*pull,7,1-sm((gu-.7)/.4),t,-10+30*(1-pull),4);}}
  if(xu>=0){once('imp',()=>{k.shake(Tk,.3,16);emit(tp.x,tp.y,34,600,.3,PK_);emit(tp.x,tp.y,12,460,.3,'#ffffff');});
   const kk=eo(xu/.45),fa=1-sm((xu-.12)/.55);spr('glow',tp.x,tp.y,420*S*kk,420*S*kk,0,.45*fa,{col:PK_});fb('pbw',4,xu/.45*4,tp.x,tp.y-20*S,320*S,320*S,0,fa);seq('hit1',5,tp.x,tp.y,240*S,1,xu/.22,{col:PK2});
   spr('sw2_3',tp.x,tp.y,(120+520*kk)*S,(120+520*kk)*S,0,(1-kk)*.9,{col:PK_});
   for(let j=0;j<6;j++){const an=j*1.047+.3,d=(40+180*kk)*S;playCard(tp.x+Math.cos(an)*d,tp.y+Math.sin(an)*d+(-60*xu+160*xu*xu)*S,an*3+xu*9,.9,fa,j%4);}
   txtPop({x:tp.x,y:tg.y+50*S},(xu-.05)/1.15,s.dmg,46,'#ff7fd0');chip({x:tp.x,y:tg.y+tg.h+22*S},xu-.25,'200 % ATK',PK_);
   chip({x:lerp(RP.x,HC.x,back),y:lerp(RP.y,HC.y,back)+128*S*lerp(RS,1,back)},xu-.45,tr('+ATK · 1 TOUR'),'#ffd36a');}
  drawParts(dt);g.restore();
  },
 
 title(k,T){if(T>T_IGN)return;const g=k.f2,art=k.img[ART],W=k.W,H=k.H;if(!art)return;const tin=eo(T/.16),tout=sm((T-(T_IGN-.18))/.18),A=1-tout,sc=Math.max(W/1280,H/720);
  g.save();g.translate((W-1280*sc)/2,(H-720*sc)/2);g.scale(sc,sc);const topL=72,topR=0,slide=40*(1-tin),yAt=x=>topL+(topR-topL)*x/1280-slide;
  g.save();g.globalAlpha=A;g.beginPath();g.moveTo(-800,yAt(-800));g.lineTo(2080,yAt(2080));g.lineTo(2080,1400);g.lineTo(-800,1400);g.closePath();g.clip();g.fillStyle='#000';g.fillRect(-800,-400,2880,1800);
  const s=1.6*(1+.04*T),ex=640-20*T,ey=210;g.globalAlpha=A*tin;g.drawImage(art,ex-art.width*.55*s,ey-art.height*.26*s,art.width*s,art.height*s);
  const vg=g.createRadialGradient(640,288,260,640,360,900);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.globalAlpha=A;g.fillStyle=vg;g.fillRect(-800,-400,2880,1800);g.restore();
  g.save();g.globalAlpha=A;g.shadowColor='#ff3a10';g.shadowBlur=16;g.strokeStyle='#ff4a1e';g.lineWidth=5;g.beginPath();g.moveTo(-800,yAt(-800));g.lineTo(2080,yAt(2080));g.stroke();
  g.shadowBlur=0;g.strokeStyle='rgba(255,235,220,.9)';g.lineWidth=1.2;g.beginPath();g.moveTo(-800,yAt(-800)-1);g.lineTo(2080,yAt(2080)-1);g.stroke();g.restore();
  const ang=-.104,bc={x:640,y:362},bh=118,L=2400,wipe=eo(T/.2);
  g.save();g.globalAlpha=A;g.translate(bc.x,bc.y);g.rotate(ang);g.beginPath();g.rect(-L/2,-bh/2-12,L*wipe,bh+24);g.clip();
  g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fillRect(-L/2,-bh/2,L,bh);g.restore();
  const gr=g.createLinearGradient(0,-bh/2,0,bh/2);gr.addColorStop(0,'rgba(0,0,0,.88)');gr.addColorStop(.55,'rgba(0,0,0,.76)');gr.addColorStop(1,'rgba(0,0,0,.91)');g.fillStyle=gr;g.fillRect(-L/2,-bh/2,L,bh);
  g.shadowColor='#ff3a10';g.shadowBlur=10;g.fillStyle='rgba(255,90,60,.9)';g.fillRect(-L/2,-bh/2-1,L,2);g.fillStyle='#ff3a1a';g.shadowBlur=16;g.fillRect(-L/2,bh/2-2,L,4);
  g.shadowBlur=0;g.fillStyle='rgba(255,240,230,.85)';g.fillRect(-L/2,-bh/2-1,L,1);g.restore();
  const ta=(T-.1)/.22;if(ta>0){g.save();g.translate(bc.x+50+70*(1-eo(ta))-40*tout,bc.y-8);g.rotate(ang);g.globalAlpha=A*sm(ta/.4);
   g.font='italic 900 58px "Arial Black", Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';const ttl=tr('TEXTURE TROMPEUSE');g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=18;g.fillStyle='#fff';g.fillText(ttl,0,-6);
   g.shadowColor='rgba(255,80,30,.6)';g.shadowBlur=10;g.fillText(ttl,0,-6);g.shadowBlur=0;g.font='700 15px system-ui, sans-serif';g.fillStyle='rgba(215,205,200,.85)';g.fillText('ULTI · HISOKA MOROW'.split('').join('   '),-40,42);g.restore();}
  if(T<.08){g.globalCompositeOperation='lighter';g.globalAlpha=1-T/.08;g.fillStyle='#fff';g.fillRect(-800,-400,2880,1800);}
  g.restore();}
};
PK.define({...ULTI,who:isHisoka,action:'skill',cls:'uses-skill',total:imp=>(revOf(imp)?U_DUR:T_REV+.05)+.1,
  
 when(imp){try{const b=typeof view!=='undefined'&&view==='combat'?state?.story?.battle:null,u=b?.players?.find(x=>x.cardId===imp.player);if(u&&isHisoka(cardById(u.cardId)))return true;
  const el=document.querySelector('#viewRoot .story-battle .story-fighter.uses-skill'),id=el?.getAttribute('data-fighter-id');const c=window.pkFighterCard?pkFighterCard(el):id!=null&&typeof cardById==='function'?cardById(Number(id)):null;return !!c&&isHisoka(c);}catch{return false;}},
 sfx:{full:'assets/pk/hisoka-texture.mp3?v=2911b',a:'assets/pk/hisoka-texture-a.mp3?v=2911b'},sfxKey:imp=>revOf(imp)?'full':'a'});

PK.define({...ULTI,who:isHisoka,action:'hisokareveal',cls:'attack-lunge',total:U_DUR-T_REV+.1,sfx:'assets/pk/hisoka-texture.mp3?v=2911b',sfxAt:-T_REV});



const P0=imp=>imp&&imp.part==='riposte'?P_SPLIT:0,P1=imp=>imp&&imp.part==='mark'?P_SPLIT:P_DUR;
PK.define({who:isHisoka,action:'bungee',cls:'attack-lunge',total:imp=>P1(imp)-P0(imp)+.1,fx:[],images:FXN.map(U),
 sfx:'assets/pk/hisoka-bungee.mp3'+V,sfxGain:.95,
 setup(k){const imp=k.imp||{};let ti=Number.isInteger(imp.bt)&&k.F0[imp.bt]?imp.bt:k.ti;const G=geo(k,ti),S=G.S,tg=G.EN[ti]||G.EN[0],tp={x:tg.x+tg.w/2,y:tg.y+tg.h/2};
  this._g={...G,tg,tp,MARK:{x:tp.x+30*S,y:tg.y+120*S},off:P0(imp),DUR:P1(imp),T:0,done:new Set(),parts:[],last:0,R:rng(5),dim:dimLayer(k),
   hit:imp.hitDmg>0?'-'+imp.hitDmg:'',inc:imp.inDmg>0?'-'+imp.inDmg:'',back:imp.back>0?'-'+imp.back:''};
  if(this._g.off>0)this._g.done.add('hit1');const d=this._g.dim;setTimeout(()=>{try{d.remove();}catch{}},(P_DUR+.6)*1000/sp());},
 frame(k,T0){const s=this._g;if(!s)return;k.top(60);const T=T0+s.off,t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const S=s.S,H=s.H;
  const {g,spr,fb,seq,once,txtPop,chip,banner,nenCard,gum,gumMark,emit,drawParts}=tools(k,s);const {HIS,HC,HAND,tg,tp,MARK}=s;
  setDim(s.dim,sm((T0)/.4)*(1-sm((T-(s.DUR-.5))/.45)));
  const T1=1.05,TH=1.32,TA=2.0,TI=2.25,hu=t-TH,iu=t-TI,su=iu-.08,ru=su-.1;
  
  {const f=k.F0[s.ti];if(f){let dx=0,dy=0,fl=0,rot=0;if(hu>=0&&s.off===0){const kb=kick(hu);dy=-16*S*kb;fl=Math.max(0,1-hu/.18);rot=.04*kb;}
    if(ru>=0){const u=ru,kb=Math.sin(Math.PI*cl(u/.3))*(1-cl(u/.3));dx-=26*S*kb;dy+=40*S*kb;fl=Math.max(fl,Math.max(0,1-u/.18));}
    if(dx||dy||fl)k.mv(f,{x:dx,y:(s.mir?-dy:dy)+.001,r:rot*57.3,f:flashF(fl)});}
   if(iu>=0){const kb=Math.sin(Math.PI*cl(iu/.3))*(1-cl(iu/.3));k.mv(k.C0,{y:14*S*kb*(s.mir?-1:1)+.001,f:flashF(Math.max(0,1-iu/.18))});}}
  g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  if(s.off===0){banner(t-.05,'BUNGEE GUM',tr('PASSIF · HISOKA MOROW · LE NEN A LES PROPRIÉTÉS DU CAOUTCHOUC ET DU CHEWING-GUM'),1.0);
   const ang=Math.atan2(tp.y-HAND.y,tp.x-HAND.x),fu=(t-T1)/(TH-T1);
   if(fu>=0&&fu<1){const kk=fu*fu*(3-2*fu);nenCard(lerp(HAND.x,MARK.x,kk),lerp(HAND.y,MARK.y,kk),ang,t,1,1,0,fu*10);}
   if(t>T1-.2&&t<T1+.1)spr('glow',HAND.x,HAND.y,120*S,120*S,0,sm((t-T1+.2)/.2),{col:PK_});}
  if(hu>=0){if(s.off===0){once('hit1',()=>{k.shake(T0,.3,8);emit(MARK.x,MARK.y,16,380,.3,PK_);});
    if(hu<.4){seq('hit1',5,MARK.x,MARK.y,170*S,.5,hu/.2,{col:PK2});spr('sw2_3',MARK.x,MARK.y,(80+220*eo(hu/.3))*S,(80+220*eo(hu/.3))*S,0,1-hu/.4,{col:PK_});}
    txtPop({x:tp.x-40*S,y:tg.y+60*S},(hu-.03)/.95,s.hit);}
   gumMark(MARK,s.off===0?sm(hu/.15):1,t);chip({x:tp.x,y:tg.y+tg.h+22*S},s.off===0?hu-.2:9,tr('MARQUE · BUNGEE GUM'),PK_);
   const la=s.off===0?sm((hu-.25)/.3):sm((t-P_SPLIT)/.2);if(t<2.25)gum(HAND.x,HAND.y,MARK.x,MARK.y,3,la*.8,t,26,4);}
  if(s.DUR>P_SPLIT){const au=(t-TA)/(TI-TA);if(au>=0&&au<1){const kk=eio(au);spr('streak_2',lerp(tp.x,HC.x,kk*.5),lerp(tp.y,HC.y,kk*.5),300*S*kk,26*S,Math.atan2(HC.y-tp.y,HC.x-tp.x),.9,{col:'#ffffff'});}
   if(iu>=0){once('hit2',()=>{k.shake(T0,.3,9);emit(HC.x,HC.y,12,360,.3,'#ffffff');});if(iu<.4)seq('hit1',5,HC.x,HC.y-20*S,170*S,2,iu/.2,{col:'#ffffff'});
    txtPop({x:HC.x+40*S,y:HIS.y+60*S},(iu-.03)/.95,s.inc);
    if(su>=0&&su<.9){const snap=su<.12?eo(su/.12):1,osc=Math.exp(-su*7)*Math.sin(su*38),w=6+10*(1-sm((su-.3)/.5));gum(HAND.x,HAND.y,MARK.x-osc*14*S,MARK.y+osc*8*S,w,1-sm((su-.55)/.35),t,-14*snap+osc*22,3);}
    if(ru>=0){once('recoil',()=>{k.shake(T0,.3,12);emit(MARK.x,MARK.y,22,460,.3,PK_);});
     if(ru<.45){fb('pbb',4,ru/.3*4,MARK.x,MARK.y,200*S,200*S,-.6,ru<.3?1:0);spr('shock_my_2',MARK.x,MARK.y,260*S*eo(ru/.3),260*S*eo(ru/.3),ru,1-ru/.45,{col:PK_});}
     txtPop({x:tp.x+34*S,y:tg.y+92*S},(ru-.02)/1.0,s.back,30,'#ff7fd0');chip({x:tp.x,y:tg.y-18*S},ru,tr('RETOUR 10 % · 1×/TOUR'),PK_);}}}
  drawParts(dt);g.restore();}
});



const story=()=>{try{return state?.story?.battle||null;}catch{return null;}};let inReveal=false;
if(typeof rwHisokaReveal==='function'){const base=rwHisokaReveal;rwHisokaReveal=function(){inReveal=true;try{return base.apply(this,arguments);}finally{inReveal=false;}};}
if(typeof rwAfterStrike==='function'){const base=rwAfterStrike;rwAfterStrike=function(actor,target,damage){const r=base.apply(this,arguments);
 try{const b=story();if(r&&r.mark&&b&&b.players?.includes(actor)&&typeof storyImpact!=='undefined'&&storyImpact&&storyImpact.action!=='skill'&&!inReveal){const bt=b.enemies.indexOf(target);if(bt>=0)storyImpact.bungeeNext={...(storyImpact.bungeeNext||{}),id:actor.cardId,bt,mark:true,hitDmg:Math.round(Number(damage)||0)};}}catch{}return r;};}
if(typeof rwOnHit==='function'){const base=rwOnHit;rwOnHit=function(target,attacker,raw){const r=base.apply(this,arguments);
 try{const b=story();if(r&&r.bungee>0&&b&&b.players?.includes(target)&&typeof storyImpact!=='undefined'&&storyImpact){const bt=b.enemies.indexOf(attacker);const prev=storyImpact.bungeeNext||{};if(bt>=0)storyImpact.bungeeNext={...prev,id:target.cardId,bt:prev.mark&&prev.bt!==bt?bt:bt,mark:prev.mark&&prev.bt===bt,riposte:true,inDmg:Math.round(Number(raw)||0),back:r.bungee};}}catch{}return r;};}
if(typeof finishStoryAnimation==='function'){const base=finishStoryAnimation;finishStoryAnimation=function(){try{const imp=typeof storyImpact!=='undefined'?storyImpact:null,RV=imp&&imp.hisokaReveal;
  
 if(Array.isArray(RV)&&RV.length){delete imp.hisokaReveal;const h=RV.find(x=>!(imp.action==='skill'&&imp.player===x.id));if(h&&!state.story.battle?.result&&!(typeof reducedMotion==='function'&&reducedMotion())){const nxt={action:'hisokareveal',player:h.id,index:h.index,damage:h.damage,dodged:h.dodged,targetIndex:h.index,oldPlayerHp:state.story.battle?.players?.find(x=>x.cardId===h.id)?.hp,oldEnemyHp:(state.story.battle?.enemies?.[h.index]?.hp??0)+(Number(h.damage)||0)};const ms=window.pkMs?.(nxt);
  if(ms){for(const key of ['legendNext','juliusNext','bungeeNext','lelouchNext','escQ','escNext','asuQ','asuNext','royQ','royNext','ishQ','ishNext'])if(imp[key])nxt[key]=imp[key];storyImpact=nxt;storyAnimating=true;storyFlash='';if(view==='combat')renderCombat();(typeof storyActDelay==='function'?storyActDelay:storyDelay)(ms,finishStoryAnimation);return;}}}
 const B=imp&&imp.bungeeNext;
 if(B){delete imp.bungeeNext;if(!state.story.battle?.result&&!(typeof reducedMotion==='function'&&reducedMotion())){const nxt={action:'bungee',player:B.id,part:B.mark&&B.riposte?'both':B.riposte?'riposte':'mark',bt:B.bt,hitDmg:B.hitDmg,inDmg:B.inDmg,back:B.back,targetIndex:B.bt,oldPlayerHp:state.story.battle?.players?.find(x=>x.cardId===B.id)?.hp,oldEnemyHp:state.story.battle?.enemies?.[B.bt]?.hp};const ms=window.pkMs?.(nxt);
  if(ms){for(const key of ['legendNext','juliusNext','lelouchNext','escQ','escNext','asuQ','asuNext','royQ','royNext','ishQ','ishNext'])if(imp[key])nxt[key]=imp[key];storyImpact=nxt;storyAnimating=true;storyFlash='';if(view==='combat')renderCombat();(typeof storyActDelay==='function'?storyActDelay:storyDelay)(ms,finishStoryAnimation);return;}}}}catch(e){console.warn('[pk] hisoka',e);}
 return base.apply(this,arguments);};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-hisoka.js");}
/* pk-lelouch.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=3011',D='assets/pk/img/lelouch/',U=n=>D+n+'.webp'+V,ART=U('lel');
const FXN=['arcs','aura1','aura2','aura3','burst','circle1','crack','debri','flash','glow','hit1_1','hit1_2','hit1_3','hit1_4','hit1_5','hit2_1','hit2_2','hit2_3','hstreak','part1','part2','part3','pati1',
 'rbb_1','rbb_2','rbb_3','rbb_4','rbs_1','rbs_2','rbs_3','rbs_4','rbw_1','rbw_2','rbw_3','rbw_4','shock_my_1','shock_my_2','shock_my_3','shock_spiky','streak_1','streak_2','streak_3','sw2_3','up_ring1'];
const EYES=[11,12,13,14,15,16,17,18,19,20].map(i=>'eye_'+i);
const RD='#ff2a4a',RD2='#ffb3c0',GOLD='#ffd36a',T_IGN=1.05,U_DUR=5.2,U_SPLIT=2.6,P_DUR=4.4;
const isLelouch=c=>{try{if(typeof rwIdentify==='function'&&rwIdentify(c,c)==='lelouch')return true;return /^lelouch/.test(String(c?.name||'').toLowerCase().replace(/[^a-z]/g,''));}catch{return false;}};
(()=>{const id='pk-lelouch-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;
 s.textContent='html body.pk-on-geass .story-fighter.uses-geass:not(#_a)>button,html body.pk-on-zero .story-fighter:not(#_a)>button,html body.pk-on-mirrorback .story-fighter:not(#_a)>button,html body.pk-on-zero .story-fighter:not(#_a),html body.pk-on-mirrorback .story-fighter:not(#_a){animation:none!important}'
  
 +'body.pk-on-geass .story-battle .gs-stage,body.pk-on-geass .story-battle .geass-bubble,body.pk-on-geass .story-battle .gs-fx{display:none!important}'
 +'html body .story-battle:has(.uses-geass):not(#_a):not(#_b){--counter-moment:calc(2.5s * var(--battle-time,1))!important;--player-fall:calc(3s * var(--battle-time,1))!important}'
 +'body.ll-full .story-battle .story-damage.geass-extra,body.ll-full .story-battle .geass-reflect-fx,body.ll-full .story-battle .story-fighter.geass-reflected .story-damage,body.ll-wait .story-battle .story-damage.geass-extra,body.ll-wait .story-battle .geass-reflect-fx,body.ll-wait .story-battle .story-fighter.geass-reflected .story-damage{opacity:0!important;animation:none!important}' 
 +'body.ll-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';document.head.append(s);})();
function rng(sd){let seed=sd;return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const eio=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;};
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const tr=s=>typeof yuroT==='function'?yuroT(s):s;
const PIECES=['♞','♜'];
const sp=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;

const EC=new Map();function softEye(img){let c=EC.get(img.src);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='destination-in';
 let g=x.createLinearGradient(0,0,c.width,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.3,'#000');g.addColorStop(.62,'#000');g.addColorStop(.88,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);
 g=x.createLinearGradient(0,0,0,c.height);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.22,'#000');g.addColorStop(.8,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);EC.set(img.src,c);return c;}
let bandCv=null;


function geo(k,ti){const H=k.H,mir=k.mir,C=k.C0,Y=(y,h=0)=>mir?H-y-h:y,R=p=>({x:p.x-p.w/2,y:Y(p.y-p.h/2,p.h),w:p.w,h:p.h,el:p.el});
 const S=C.h/198,LEL=R(C),LC={x:LEL.x+LEL.w/2,y:LEL.y+LEL.h/2},EN=k.F0.map(R),ALLY=(k.A||[]).filter(a=>a.el!==C.el).map(R);return {S,mir,H,LEL,LC,EN,ALLY,ti,Y};}
const ctr=r=>({x:r.x+r.w/2,y:r.y+r.h/2});
function tools(k,s){const g=k.f2,im=k.img,S=s.S;
 const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=im[U(n)];if(a<=0||!img||!img.width)return;if(h<0)h=w*img.height/img.width;g.save();g.globalCompositeOperation=o.mode||'lighter';g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(o.col?tint(img,o.col):img,-w*(o.ax??.5),-h*(o.ay??.5),w,h);g.restore();};
 const fb=(pre,n,f,x,y,w,h,rot=0,a=1,mode='lighter')=>{if(a<=0)return;const img=im[U(pre+'_'+(1+(((Math.floor(f)%n)+n)%n)))];if(!img)return;g.save();g.globalCompositeOperation=mode;g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(img,-w/2,-h/2,w,h);g.restore();};
 const seq=(pre,n,x,y,w,rot,u,o={})=>{if(u<0||u>=1)return;spr(pre+'_'+(1+Math.min(n-1,Math.floor(u*n))),x,y,w,-1,rot,o.a??1,o);};
 const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
 const upright=(x,y,fn)=>{g.save();g.translate(x,y);if(s.mir)g.scale(1,-1);fn();g.restore();};
 const txtPop=(p,u,txt,size=32,col='#fff',rise=26)=>{if(!txt||u<0||u>1)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.8-.8*eo(u/.1):1;
  upright(p.x,p.y-rise*S*eo(u)*(s.mir?-1:1),()=>{g.scale(pop*S,pop*S);g.rotate(-.05);g.globalAlpha=a;g.font=`italic 900 ${size}px Impact, "Arial Black", sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*.22;g.strokeStyle='#000';g.strokeText(txt,0,0);g.fillStyle=col;g.fillText(txt,0,0);});};
 const chip=(p,u,txt,col=RD,end=99)=>{if(u<0||u>end)return;const a=sm(u/.2)*(1-sm((u-end+.3)/.3))*(1-sm((s.T-(s.DUR-.45))/.4)),dy=8*S*(1-eo(u/.25));
  upright(p.x,p.y+dy*(s.mir?-1:1),()=>{g.scale(S,S);g.globalAlpha=a;g.font='800 12px system-ui, sans-serif';const w=g.measureText(txt).width+26;g.fillStyle='rgba(14,4,6,.9)';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.roundRect(-w/2,-13,w,26,13);g.fill();g.stroke();g.fillStyle='#fff0f2';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,1);});};
 
 const banner=(u,title,sub,dur=1.1)=>{if(u<0||u>dur)return;const W=k.W,tin=eio(u/.2),a=1-sm((u-dur+.25)/.25),bh=70,L=2600,sc=Math.max(W/1280,k.H/720);
  g.save(); g.setTransform(g.canvas.width/W,0,0,g.canvas.height/k.H,0,0);g.globalAlpha=a;g.translate(W/2,k.H*362/720);g.scale(sc,sc);g.rotate(-.104);g.beginPath();g.rect(-L/2,-bh/2,L*tin,bh);g.clip();
  g.fillStyle='rgba(12,3,5,.9)';g.fillRect(-L/2,-bh/2,L,bh);g.fillStyle=RD;g.fillRect(-L/2,bh/2-3,L,3);g.fillStyle='rgba(255,235,238,.9)';g.fillRect(-L/2,-bh/2,L,1.5);
  g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(255,40,70,.75)';g.shadowBlur=16;g.font='italic 900 34px "Arial Black", Impact, sans-serif';g.fillStyle='#fff';g.fillText(title,0,-7);
  g.shadowBlur=0;g.font='700 11px system-ui, sans-serif';g.fillStyle=RD2;g.fillText(sub.split('').join(' '),0,20);g.restore();};
  
 const eyeBand=(u,dur,y=360,bh=176)=>{if(u<0||u>dur)return;const W=k.W,sc=Math.max(W/1280,k.H/720),tin=eio(u/.16),a=1-sm((u-dur+.16)/.16),ang=-.104;
  const f=Math.min(EYES.length-1,Math.floor(cl(u/(dur-.12))*EYES.length)),img=im[U(EYES[f])];if(!img||!img.width)return;
  const s2=(bh*1.3)/img.height*(1+.06*u),iw=img.width*s2,ih=img.height*s2,L=Math.round(iw*1.02),BH=bh+12;
  if(!bandCv)bandCv=document.createElement('canvas');const cw=L+4,chh=BH+8;if(bandCv.width!==cw||bandCv.height!==chh){bandCv.width=cw;bandCv.height=chh;}
  const x=bandCv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,cw,chh);x.translate(cw/2,chh/2);
  x.save();x.beginPath();x.rect(-L/2,-bh/2-6,L*tin,bh+12);x.clip();x.fillStyle='#07020a';x.fillRect(-L/2,-bh/2,L,bh);
  x.globalAlpha=sm(u/.18)*(1-sm((u-dur+.3)/.25));x.drawImage(softEye(img),-iw/2,-ih/2+6,iw,ih);x.globalAlpha=1;
  x.shadowColor=RD;x.shadowBlur=16;x.fillStyle=RD;x.fillRect(-L/2,bh/2-3,L,4);x.fillStyle='rgba(255,90,110,.9)';x.fillRect(-L/2,-bh/2-1,L,2);x.shadowBlur=0;x.fillStyle='rgba(255,240,242,.9)';x.fillRect(-L/2,-bh/2-1,L,1);x.restore();
  
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';const gr=x.createLinearGradient(2,0,cw-2,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.2,'#000');gr.addColorStop(.8,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,cw,chh);
  g.save();g.globalAlpha=a;g.translate(W/2+(40+60*(1-tin))*sc,k.H*y/720);g.scale(sc,sc);g.rotate(ang);g.drawImage(bandCv,-cw/2,-chh/2);g.restore();};
 const geassRings=(c,rx,a,t,spin=1)=>{if(a<=0)return;rx*=S;[[.38,.5,1],[.32,-.6,-1.3]].forEach(([sq,tilt,v])=>{g.save();g.translate(c.x,c.y);g.rotate(tilt);g.scale(1,sq);
   spr('circle1',0,0,rx*2,rx*2,t*2.2*v*spin,.9*a,{col:RD});spr('circle1',0,0,rx*1.86,rx*1.86,-t*1.4*v*spin,.5*a,{col:RD2});g.restore();});fb('rbw',4,t*12,c.x,c.y+rx*.55,rx*1.6,rx*1.1,0,.3*a);};
 const mirror=(r,a,t,crack=0)=>{if(a<=0)return;const c=ctr(r),pad=8*S;g.save();g.globalAlpha=a;g.beginPath();g.roundRect(r.x-pad,r.y-pad,r.w+pad*2,r.h+pad*2,10*S);g.save();g.clip();
  g.globalCompositeOperation='lighter';g.fillStyle='rgba(120,10,30,.14)';g.fillRect(r.x-pad,r.y-pad,r.w+2*pad,r.h+2*pad);const sw=((t*.9)%1.4)-.2;
  spr('streak_2',r.x+r.w*sw,c.y,420*S,40*S,-1.15,.5*a,{col:'#ffe4ea'});spr('streak_3',r.x+r.w*(sw-.25),c.y,420*S,16*S,-1.15,.5*a,{col:RD2});
  if(crack>0){spr('crack',c.x-10*S,c.y-30*S,150*S,150*S,.4,crack,{col:'#ffffff'});spr('crack',c.x+22*S,c.y+40*S,120*S,120*S,2.2,crack*.8,{col:RD2});}g.restore();
  g.shadowColor=RD;g.shadowBlur=18*S;g.strokeStyle=`rgba(255,70,95,${.9*a})`;g.lineWidth=2.5*S;g.stroke();g.shadowBlur=0;g.strokeStyle=`rgba(255,235,240,${.8*a})`;g.lineWidth=1*S;g.stroke();g.restore();};
 const beamPath=(p0,p1,u,w,col,a=1)=>{if(u<0||u>1||a<=0)return;w*=S;const kk=eio(u),x=lerp(p0.x,p1.x,kk),y=lerp(p0.y,p1.y,kk),ang=Math.atan2(p1.y-p0.y,p1.x-p0.x),len=Math.min(320*S,Math.hypot(x-p0.x,y-p0.y));
  spr('streak_2',x-Math.cos(ang)*len/2,y-Math.sin(ang)*len/2,len,w,ang,a,{col});spr('streak_1',x-Math.cos(ang)*len/2,y-Math.sin(ang)*len/2,len,w*.35,ang,a,{col:'#ffffff'});
  fb('rbs',4,u*12,x-Math.cos(ang)*60*S,y-Math.sin(ang)*60*S,190*S,50*S,ang,.8*a);spr('glow',x,y,120*S,90*S,ang,.8*a,{col});};
 const emit=(x,y,n,v0,up=1,col=null)=>{for(let i=0;i<n;i++){const an=s.R()*6.283,v=(v0*.3+s.R()*v0*.7)*S;s.parts.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v-up*(40+s.R()*120)*S,sz:(10+s.R()*16)*S,life:.35+s.R()*.45,age:0,kk:['part1','part2','part3','pati1'][Math.floor(s.R()*4)],r:s.R()*6,col});}};
 const drawParts=dt=>{s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*S*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const q=p.age/p.life,pc=p.col?(q<.3?'#ffffff':p.col):(q<.4?'#ffe0ff':'#c070ff');
  spr(p.kk,p.x,p.y,p.sz,-1,p.r,1-q,{col:pc});return true;});};
 return {g,spr,fb,seq,once,txtPop,chip,banner,eyeBand,geassRings,mirror,beamPath,emit,drawParts};}
function dimLayer(k){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none';k.back.prepend(d);return d;}
function setDim(d,v){if(!d)return;d.style.backdropFilter=d.style.webkitBackdropFilter=v>0?`saturate(${(1-.45*v).toFixed(3)}) brightness(${(1-.35*v).toFixed(3)})`:'';d.style.background=`rgba(22,0,6,${(.3*v).toFixed(3)})`;}
const kick=u=>u>=0?Math.sin(Math.PI*cl(u/.35))*(1-cl(u/.35)):0;
const flashF=(f,c)=>f>0?(c?`sepia(${(.9*f).toFixed(2)}) saturate(${(1+3*f).toFixed(2)}) hue-rotate(-30deg) brightness(${(1+.3*f).toFixed(2)})`:`brightness(${(1+1.6*f).toFixed(2)}) saturate(${(1-.3*f).toFixed(2)})`):undefined;



 
const revOf=imp=>Array.isArray(imp?.lelouchNext)?imp.lelouchNext.find(x=>x.kind==='mirror')||null:null;
const TEYE=T_IGN,TACT=TEYE+.78,TATK=TACT+.85,THIT=TATK+.3,TBACK=THIT+.08,TRET=TBACK+.28;
const ULTI={fx:[],images:[...FXN.map(U),...EYES.map(U),ART],sfxGain:.95,
 setup(k){const imp0=k.imp||{},back=this.action==='mirrorback',rv=back?null:revOf(imp0),imp=rv||imp0,ret=back||!!rv,off=back?U_SPLIT:0,end=ret?U_DUR:U_SPLIT;let ti=ret&&Number.isInteger(imp.att)&&k.F0[imp.att]?imp.att:k.ti;if(!k.F0[ti])ti=k.F0.findIndex(Boolean);
  const G=geo(k,ti),S=G.S,tg=G.EN[ti]||G.EN[0];
  this._g={...G,tg,tp:ctr(tg),dmg:ret&&(imp.shown??imp.damage)>0?'-'+(imp.shown??imp.damage):'',off,ret,DUR:end,T:0,done:new Set(),parts:[],last:0,R:rng(3),dim:dimLayer(k)};
  if(back)['act'].forEach(x=>this._g.done.add(x));
  if(!off){ 
   k.cutin({t0:.05,dur:T_IGN,col:RD,rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:ART,pos:'50% 18%',z:1},{src:ART,pos:'50% 55%',z:1}],title:tr('MIROIR'),sub:tr('ULTI · LELOUCH LAMPEROUGE')});
   document.body.classList.add('ll-intro');setTimeout(()=>document.body.classList.remove('ll-intro'),(T_IGN+.2)*1000/sp());}
  if(ret&&!back){document.body.classList.add('ll-full');clearTimeout(window.__llFullT);window.__llFullT=setTimeout(()=>document.body.classList.remove('ll-full'),(U_DUR+.3)*1000/sp());}
  const d=this._g.dim;setTimeout(()=>{try{d.remove();}catch{}},(U_DUR+.6)*1000/sp());},
 frame(k,Tk){const s=this._g;if(!s)return;k.top(60);const T=Math.min(Tk+s.off,s.DUR),t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const S=s.S,H=s.H;
  const {g,spr,fb,seq,once,txtPop,chip,eyeBand,geassRings,mirror,beamPath,emit,drawParts}=tools(k,s);const {LEL,LC,tg,tp}=s;
  setDim(s.dim,(s.off?1:sm((T-(T_IGN-.25))/.4))*(1-sm((T-(U_DUR-.5))/.45)));
  if(T<T_IGN-.18)return;
  
  if(s.ret){const f=k.F0[s.ti];if(f){const lu=(t-(TATK-.2))/.2,bk=sm((t-(THIT))/.25);let dy=0,fl=0,rot=0;if(lu>=0)dy=26*S*eo(cl(lu))*(1-bk);const xu=t-TRET;if(xu>=0){const kb=kick(xu);dy-=18*S*kb;fl=Math.max(0,1-xu/.18);rot=-.05*kb;}
    if(dy||fl)k.mv(f,{y:(s.mir?-dy:dy)+.001,r:rot*57.3,f:flashF(fl)});}
   const hu=t-THIT;if(hu>=0){const kb=Math.sin(Math.PI*cl(hu/.25))*(1-cl(hu/.25));if(kb>0)k.mv(k.C0,{y:8*S*kb*(s.mir?-1:1)+.001});}}
  g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  g.restore();eyeBand(t-TEYE,.82);g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  const au=t-TACT;
  if(au>=0){once('act',()=>{k.shake(Tk,.3,7);emit(LC.x,LC.y,18,380,.4,RD);});
   if(au<.5){spr('flash',LC.x,LC.y,700*S*eo(au/.4),700*S*eo(au/.4),0,(1-au/.5)*.8,{col:RD});spr('sw2_3',LC.x,LC.y,(120+520*eo(au/.45))*S,(120+520*eo(au/.45))*S,0,1-au/.5,{col:RD2});fb('rbb',4,au/.35*4,LC.x,LC.y,300*S,300*S,.4,au<.35?1:0);}
   const ra=sm(au/.25)*(s.ret?1-sm((t-TRET-.35)/.5):1);geassRings({x:LC.x,y:LC.y+8*S},130,ra,t);}
  const ma=s.off?1:sm((au-.1)/.25),shat=t-(TRET+.02),crack=sm((t-THIT)/.06);
  if(!s.ret||shat<0)mirror(LEL,ma,t,s.ret?crack:0);
  if(!s.off)chip({x:LC.x,y:LEL.y+LEL.h+22*S},au-.3,tr('MIROIR · 2 TOURS'),RD,s.ret?TRET-TACT-.1:99);else chip({x:LC.x,y:LEL.y+LEL.h+22*S},t-s.off+.5,tr('MIROIR · 2 TOURS'),RD,TRET-s.off+.5);
  if(s.ret){const MP={x:LC.x+6*S,y:LEL.y+40*S};beamPath(tp,MP,(t-TATK)/.3,34,'#bfe0ff');
   const hu=t-THIT;if(hu>=0){once('hit',()=>{k.shake(Tk,.3,10);emit(MP.x,MP.y,16,400,.3,'#ffffff');});seq('hit2',3,MP.x,MP.y,200*S,0,hu/.18,{col:'#ffffff'});if(hu<.3)spr('glow',MP.x,MP.y,260*S,260*S,0,1-hu/.3,{col:RD2});}
   beamPath(MP,tp,(t-TBACK)/.28,40,RD);
   const xu=t-TRET;if(xu>=0){once('ret',()=>{k.shake(Tk,.3,16);emit(tp.x,tp.y,30,600,.3,RD);emit(tp.x,tp.y,10,460,.3,'#ffffff');});
    const kk=eo(xu/.45),fa=1-sm((xu-.12)/.55);spr('glow',tp.x,tp.y,440*S*kk,440*S*kk,0,.5*fa,{col:RD});fb('rbw',4,xu/.45*4,tp.x,tp.y-10*S,320*S,320*S,0,fa);seq('hit1',5,tp.x,tp.y,250*S,-.6,xu/.22,{col:RD2});
    spr('shock_spiky',tp.x,tp.y,(150+520*kk)*S,(150+520*kk)*S,0,(1-kk)*.8,{col:RD});txtPop({x:tp.x,y:tg.y+50*S},(xu-.05)/1.15,s.dmg,46,'#ff6a80');chip({x:tp.x,y:tg.y+tg.h+22*S},xu-.25,tr('RENVOYÉ · 100 %'),RD);}
   if(shat>=0){once('shat',()=>{for(let i=0;i<26;i++){const an=s.R()*6.283,v=(160+s.R()*360)*S;s.parts.push({x:LC.x+(s.R()*120-60)*S,y:LC.y+(s.R()*180-90)*S,vx:Math.cos(an)*v,vy:Math.sin(an)*v-120*S,sz:(14+s.R()*16)*S,life:.5+s.R()*.4,age:0,kk:'debri',r:s.R()*6,col:RD2});}});
    if(shat<.4){spr('crack',LC.x,LC.y,220*S,220*S,.4,1-shat/.4,{col:'#ffffff'});spr('flash',LC.x,LC.y,380*S,380*S,0,(1-shat/.4)*.6,{col:RD2});}
    chip({x:LC.x,y:LEL.y+LEL.h+22*S},shat-.2,tr('MIROIR CONSOMMÉ'),'#ffffff');}}
  drawParts(dt);g.restore();}
};
const lelWhen=(cls)=>imp=>{try{const b=typeof view!=='undefined'&&view==='combat'?state?.story?.battle:null,u=b?.players?.find(x=>x.cardId===imp.player);if(u&&isLelouch(cardById(u.cardId)))return true;
 const el=document.querySelector('#viewRoot .story-battle .story-fighter.'+cls),id=el?.getAttribute('data-fighter-id');const c=window.pkFighterCard?pkFighterCard(el):id!=null&&typeof cardById==='function'?cardById(Number(id)):null;return !!c&&isLelouch(c);}catch{return false;}};
PK.define({...ULTI,who:isLelouch,action:'geass',cls:'uses-geass',btn:'.geass-skill',total:imp=>(revOf(imp)?U_DUR:U_SPLIT)+.1,when:lelWhen('uses-geass'),sfx:{full:'assets/pk/lelouch-miroir.mp3?v=3011b',a:'assets/pk/lelouch-miroir-a.mp3?v=3011b'},sfxKey:imp=>revOf(imp)?'full':'a'});
PK.define({...ULTI,who:isLelouch,action:'mirrorback',cls:'attack-lunge',total:U_DUR-U_SPLIT+.1,sfx:'assets/pk/lelouch-miroir-b.mp3'+V});



PK.define({who:isLelouch,action:'zero',cls:'attack-lunge',total:P_DUR+.1,fx:[],images:[...FXN.map(U),...EYES.map(U)],sfx:'assets/pk/lelouch-zero.mp3'+V,sfxGain:.95,
 setup(k){const imp=k.imp||{};let ti=Number.isInteger(imp.att)&&k.F0[imp.att]?imp.att:k.ti;const G=geo(k,ti),tg=G.EN[ti]||G.EN[0];
  this._g={...G,tg,tp:ctr(tg),dmg:(imp.shown??imp.damage)>0?'-'+(imp.shown??imp.damage):'',off:0,DUR:P_DUR,T:0,done:new Set(),parts:[],last:0,R:rng(5),dim:dimLayer(k)};
  const d=this._g.dim;setTimeout(()=>{try{d.remove();}catch{}},(P_DUR+.6)*1000/sp());},
 frame(k,T0){const s=this._g;if(!s)return;k.top(60);const T=T0,t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const S=s.S,H=s.H;
  const {g,spr,fb,seq,once,txtPop,chip,banner,eyeBand,geassRings,emit,drawParts}=tools(k,s);const {LEL,LC,ALLY,tg,tp}=s;
  setDim(s.dim,sm(T/.4)*(1-sm((T-(P_DUR-.5))/.45)));
  const TA=2.25,TE=2.45,gu=t-(TE+.5),su=t-(TE+.95);
  
  {const f=k.F0[s.ti];if(f){const c=ctr(tg),u=(t-TA)/.2;let p=eo(cl(u))*.32;if(gu>=0)p*=1-sm((gu-.3)/.4);let dx=(LC.x-c.x)*p,dy=(LC.y-c.y)*p,rot=0,fl=0,red=false;
    if(gu>=0){rot=Math.sin(t*40)*.015*(1-sm((gu-.5)/.3));fl=.35*Math.max(0,1-gu/.5);red=true;}
    if(su>=0){const kb=kick(su);dy-=18*S*kb;rot+=.06*kb;fl=Math.max(fl,1-su/.18);red=false;}
    if(u>=0)k.mv(f,{x:dx,y:(s.mir?-dy:dy)+.001,r:rot*57.3,f:flashF(fl,red)});}}
  banner(t-.05,'ZERO',tr('PASSIF · COMMANDANT DES CHEVALIERS NOIRS · SES ALLIÉS GAGNENT 10 % D’ATK'),1.05);
  g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  const ou=t-1.0;
  if(ou>=0){if(ou<.6){spr('glow',LC.x,LC.y,260*S,300*S,0,(1-ou/.6)*.7,{col:RD});seq('shock_my',3,LC.x,LC.y,260*S,0,ou/.35,{col:RD2});}
   once('order',()=>emit(LC.x,LC.y,14,300,.5,RD));
   ALLY.slice(0,2).forEach((r,j)=>{const c=ctr(r),u=(ou-.1-j*.1)/.28;
    if(u>=0&&u<1.4){const p=cl(u);spr('streak_2',lerp(LC.x,c.x,p/2),lerp(LC.y,c.y,p/2)-30*S*Math.sin(Math.PI*p),Math.hypot(c.x-LC.x,c.y-LC.y)*p,10*S,Math.atan2(c.y-LC.y,c.x-LC.x),(1-sm((u-1)/.4))*.9,{col:RD});}
    const hu=ou-.38-j*.1;
    if(hu>=0){if(hu<.6){[0,.33,.66].forEach(o=>{const v=cl(hu/.6+o);spr('up_ring1',c.x,r.y+r.h-v*150*S,170*S,44*S,0,(1-v)*.8,{col:GOLD});});spr('glow',c.x,c.y,220*S,260*S,0,.5*(1-hu/.6),{col:GOLD});}
     const pa=sm(hu/.15)*(1-sm((t-2.9)/.3));if(pa>0){g.save();g.globalAlpha=pa;g.translate(c.x,r.y-6*S-10*S*eo(hu/.3));if(s.mir)g.scale(1,-1);g.scale(S,S);g.font='bold 46px "Segoe UI Symbol", serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor=RD;g.shadowBlur=14;g.fillStyle='#fff';g.fillText(PIECES[j],0,0);g.restore();}
     chip({x:c.x,y:r.y+r.h+22*S},hu-.1,'+10 % ATK',GOLD);}});}
  g.restore();eyeBand(t-TE,.62,330,150);g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  if(gu>=0){once('geass',()=>{k.shake(T0,.3,6);emit(tp.x,tp.y,12,300,.4,RD);});
   if(gu<.35)spr('flash',tp.x,tp.y,500*S*eo(gu/.35),500*S*eo(gu/.35),0,1-gu/.35,{col:RD});
   geassRings(tp,110,sm(gu/.2)*(1-sm((gu-1.05)/.35)),t);chip({x:tp.x,y:tg.y-18*S},gu-.05,'GEASS',RD,1.4);}
  if(su>=0){once('self',()=>{k.shake(T0,.3,12);emit(tp.x,tp.y,22,460,.3,RD);emit(tp.x,tp.y,8,380,.3,'#ffffff');});
   seq('hit1',5,tp.x,tp.y,230*S,2.4,su/.22,{col:RD2});
   if(su<.45){spr('shock_my_2',tp.x,tp.y,300*S*eo(su/.3),300*S*eo(su/.3),su,1-su/.45,{col:RD});spr('streak_2',tp.x,tp.y,260*S*eo(su/.12),30*S,2.4,(1-su/.45),{col:'#ffffff'});}
   txtPop({x:tp.x,y:tg.y+60*S},(su-.03)/1.0,s.dmg,40,'#ff6a80');chip({x:tp.x,y:tg.y+tg.h+22*S},su-.15,tr('S’ATTAQUE LUI-MÊME · 100 %'),RD);}
  drawParts(dt);g.restore();}
});


if(typeof playGeassVoice==='function'){const base=playGeassVoice;playGeassVoice=function(){try{if(typeof storyImpact!=='undefined'&&storyImpact?.action==='geass'&&window.pkMs?.(storyImpact))return;}catch{}return base.apply(this,arguments);};}


const story=()=>{try{return state?.story?.battle||null;}catch{return null;}};
if(typeof geassReflect==='function'){const base=geassReflect;geassReflect=function(target,attacker){const r=base.apply(this,arguments);
 try{const b=story();if(r&&!r.bh&&b&&b.players?.includes(target)&&typeof storyImpact!=='undefined'&&storyImpact&&isLelouch(cardById(target.cardId))){const att=b.enemies.indexOf(attacker);
  const kind=r.zero?'zero':'mirror',q=storyImpact.lelouchNext||(storyImpact.lelouchNext=[]); if(att>=0&&!q.some(x=>x.kind===kind)){q.push({kind,id:target.cardId,att,damage:Math.round(Number(r.damage)||0)}); document.body.classList.add('ll-wait');}}}catch{}return r;};}
if(typeof finishStoryAnimation==='function'){const base=finishStoryAnimation;finishStoryAnimation=function(){try{const imp=typeof storyImpact!=='undefined'?storyImpact:null,Q=imp&&Array.isArray(imp.lelouchNext)?imp.lelouchNext.filter(x=>!(x.kind==='mirror'&&imp.action==='geass'&&window.pkMs?.(imp)>U_SPLIT*1000+500)):null,L=Q?Q[0]:null;if(imp&&imp.lelouchNext&&!L)delete imp.lelouchNext;
 if(L){delete imp.lelouchNext;if(!state.story.battle?.result&&!(typeof reducedMotion==='function'&&reducedMotion())){const B=state.story.battle,nxt={action:L.kind==='zero'?'zero':'mirrorback',player:L.id,att:L.att,shown:L.damage,damage:0,counter:0,targetIndex:L.att,oldPlayerHp:B?.players?.find(x=>x.cardId===L.id)?.hp,oldEnemyHp:B?.enemies?.[L.att]?.hp};const ms=window.pkMs?.(nxt);
  if(ms){for(const key of ['legendNext','juliusNext','bungeeNext','hisokaReveal','escQ','escNext','asuQ','asuNext','royQ','royNext','ishQ','ishNext'])if(imp[key])nxt[key]=imp[key];if(Q.length>1)nxt.lelouchNext=Q.slice(1);storyImpact=nxt;storyAnimating=true;storyFlash='';if(view==='combat')renderCombat();(typeof storyActDelay==='function'?storyActDelay:storyDelay)(ms,finishStoryAnimation);return;}}}}catch(e){console.warn('[pk] lelouch',e);}
 if(!(typeof storyImpact!=='undefined'&&storyImpact&&['zero','mirrorback'].includes(storyImpact.action)&&storyImpact.lelouchNext))document.body.classList.remove('ll-wait');
 return base.apply(this,arguments);};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-lelouch.js");}
/* pk-escanor.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=3011',D='assets/pk/img/escanor/',U=n=>D+n+'.webp'+V,ART=U('esc');
const FXN=[...Array.from({length:24},(_,i)=>'blz_'+(i+1)),'circle1','crack','expbase1','expbase2','expbase3','flash','fs2_1','fs2_2','fs2_3','fs2_4','fs2_5','fs_blob','fs_tongue1','fs_tongue2','fs_tongue3','fs_tongue4','glow','glow_sphere',
 'hit1_1','hit1_2','hit1_3','hit1_4','hit1_5','hstreak','obb_1','obb_2','obb_3','obb_4','obs_1','obs_2','obs_3','obs_4','obw_1','obw_2','obw_3','obw_4','part1','part2','part3','pati0','pati1','ring','shock_my_1','shock_my_2','shock_my_3','shock_spiky','smoke1',
 'streak_1','streak_2','streak_3','streak_4','sw2_3','up_ring1','wave'];
const OR='#ff8a1e',OR2='#ffd27a',SUN='#ffe9a8',T_IGN=1.05,U_A=2.3,U_HIT=3.9, U_FALL=3.6,U_DUR=5.9,P_SPLIT=2.9,P_DUR=4.8;
const FLAMES=['fs2_1','fs2_2','fs2_3','fs2_4','fs2_5'],TONGUES=['fs_tongue1','fs_tongue2','fs_tongue3','fs_tongue4'];
const isEscanor=c=>{try{return /^escanor/.test(String(c?.name||'').toLowerCase().replace(/[^a-z]/g,''));}catch{return false;}};
const isSun=u=>{try{if(typeof rwOf==='function'&&rwOf(u)==='escanor')return true;const c=typeof cardById==='function'?cardById(u?.cardId):null;return typeof rwIdentify==='function'&&rwIdentify(u,c||u)==='escanor';}catch{return false;}};
(()=>{const id='pk-escanor-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;
 s.textContent='html body.pk-on-armor .story-fighter.uses-armor:not(#_a)>button,html body.pk-on-armorhit .story-fighter:not(#_a)>button,html body.pk-on-armorfall .story-fighter:not(#_a)>button,html body.pk-on-sunshine .story-fighter:not(#_a)>button,html body.pk-on-armorhit .story-fighter:not(#_a),html body.pk-on-armorfall .story-fighter:not(#_a),html body.pk-on-sunshine .story-fighter:not(#_a){animation:none!important}'
  
 +'body.pk-on-armor .story-battle .armor-bubble,body.pk-on-armor .tf-stage,body.pk-on-armor .tf-canvas,body.pk-on.pk-on-armor .story-fighter.uses-armor .armor-aura,body.pk-on.pk-on-armorfall .story-fighter .armor-aura{display:none!important}'
  
 +'html body.pk-on.esc-full .story-fighter:not(#_a)>button{animation:none!important}'
 +'html body .story-battle:has(.uses-armor):not(#_a):not(#_b){--counter-moment:calc(2.2s * var(--battle-time,1))!important;--player-fall:calc(2.5s * var(--battle-time,1))!important}'
  
 +'body.esc-wait .story-battle .story-damage.armor-return,body.esc-wait .story-battle .story-fighter.armor-burn .burn-card,body.esc-wait .story-battle .story-fighter.armor-burn .burn-flames{opacity:0!important;animation:none!important}body.esc-wait .story-battle .story-fighter.armor-burn>button{animation:none!important}'
 +'body.esc-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';document.head.append(s);})();
 
const waitCss=id=>{let s=document.getElementById('pk-escanor-wait');if(!s){s=document.createElement('style');s.id='pk-escanor-wait';document.head.append(s);}s.textContent=id==null?'':`body.esc-wait .story-battle .story-team-row.players .story-fighter[data-fighter-id="${String(id).replace(/[^0-9a-z_-]/gi,'')}"] .story-damage{opacity:0!important;animation:none!important}`;};
function rng(sd){let seed=sd;return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const eio=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;};


const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;const z=Math.min(1,512/Math.max(img.width,img.height));c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*z));c.height=Math.max(1,Math.round(img.height*z));const x=c.getContext('2d');x.drawImage(img,0,0,c.width,c.height);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const tr=s=>typeof yuroT==='function'?yuroT(s):s;
const sp=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
const ctr=r=>({x:r.x+r.w/2,y:r.y+r.h/2});


function geo(k){const H=k.H,mir=k.mir,C=k.C0,Y=(y,h=0)=>mir?H-y-h:y,R=p=>({x:p.x-p.w/2,y:Y(p.y-p.h/2,p.h),w:p.w,h:p.h,el:p.el});
 const S=C.h/212,ESC=R(C),EC=ctr(ESC),EN=k.F0.map(R),ALLY=(k.A||[]).filter(a=>a.el!==C.el).map(R);return {S,mir,H,ESC,EC,EN,ALLY};}
function tools(k,s){const g=k.f2,im=k.img,S=s.S;
 const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=im[U(n)];if(a<=0||!img||!img.width)return;if(h<0)h=w*img.height/img.width;g.save();g.globalCompositeOperation=o.mode||'lighter';g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);if(o.flip)g.scale(-1,1);g.drawImage(o.col?tint(img,o.col):img,-w*(o.ax??.5),-h*(o.ay??.5),w,h);g.restore();};
 const fb=(pre,n,f,x,y,w,h,rot=0,a=1,mode='lighter')=>{if(a<=0)return;const img=im[U(pre+'_'+(1+(((Math.floor(f)%n)+n)%n)))];if(!img||!img.width)return;g.save();g.globalCompositeOperation=mode;g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(img,-w/2,-h/2,w,h);g.restore();};
 const seq=(pre,n,x,y,w,rot,u,o={})=>{if(u<0||u>=1)return;spr(pre+'_'+(1+Math.min(n-1,Math.floor(u*n))),x,y,w,-1,rot,o.a??1,o);};
 const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
 const upright=(x,y,fn)=>{g.save();g.translate(x,y);if(s.mir)g.scale(1,-1);fn();g.restore();};
 const flame=(x,y,w,T,a=1,ph=0,set=TONGUES)=>{const i=Math.floor(T*14+ph*7)%set.length;spr(set[i],x,y,w,-1,0,a,{ay:.92,flip:Math.floor(T*7+ph*3)%2===1});};
 const txtPop=(p,u,txt,size=32,col='#fff',rise=26)=>{if(!txt||u<0||u>1)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.8-.8*eo(u/.1):1;
  upright(p.x,p.y-rise*S*eo(u)*(s.mir?-1:1),()=>{g.scale(pop*S,pop*S);g.rotate(-.05);g.globalAlpha=a;g.font=`italic 900 ${size}px Impact, "Arial Black", sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*.22;g.strokeStyle='#000';g.strokeText(txt,0,0);g.fillStyle=col;g.fillText(txt,0,0);});};
 const chip=(p,u,txt,col=OR,end=99)=>{if(u<0||u>end)return;const a=sm(u/.2)*(1-sm((u-end+.3)/.3))*(1-sm((s.T-(s.DUR-.45))/.4)),dy=8*S*(1-eo(u/.25));
  upright(p.x,p.y+dy*(s.mir?-1:1),()=>{g.scale(S,S);g.globalAlpha=a;g.font='800 12px system-ui, sans-serif';const w=g.measureText(txt).width+26;g.fillStyle='rgba(16,7,2,.9)';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.roundRect(-w/2,-13,w,26,13);g.fill();g.stroke();g.fillStyle='#fff6ea';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,1);});};
 
 const banner=(u,title,sub,dur=1.1)=>{if(u<0||u>dur)return;const W=k.W,tin=eio(u/.2),a=1-sm((u-dur+.25)/.25),bh=70,L=2600,sc=Math.max(W/1280,k.H/720);
  g.save(); g.setTransform(g.canvas.width/W,0,0,g.canvas.height/k.H,0,0);g.globalAlpha=a;g.translate(W/2,k.H*362/720);g.scale(sc,sc);g.rotate(-.104);g.beginPath();g.rect(-L/2,-bh/2,L*tin,bh);g.clip();
  g.fillStyle='rgba(16,6,2,.9)';g.fillRect(-L/2,-bh/2,L,bh);g.fillStyle=OR;g.fillRect(-L/2,bh/2-3,L,3);g.fillStyle='rgba(255,240,225,.9)';g.fillRect(-L/2,-bh/2,L,1.5);
  g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(255,140,30,.8)';g.shadowBlur=16;g.font='italic 900 34px "Arial Black", Impact, sans-serif';g.fillStyle='#fff';g.fillText(title,0,-7);
  g.shadowBlur=0;g.font='700 11px system-ui, sans-serif';g.fillStyle=OR2;g.fillText(sub.split('').join(' '),0,20);g.restore();};
 
 const blaze=(r,t,a=1,sc=1,ph=0)=>{if(a<=0)return;const c=ctr(r);fb('blz',24,t*30+ph*7,c.x,r.y+r.h-70*sc*S,170*sc*S,212*sc*S,0,Math.min(1,a*1.6),'source-over');};
 
 const fireCrown=(r,t,a=1,h=120)=>{if(a<=0)return;for(let j=0;j<7;j++){const x=r.x+6*S+(r.w-12*S)*j/6,edge=(j===0||j===6)?1.25:.8;flame(x,r.y+r.h+8*S,h*S*.36*edge*(.85+.25*Math.sin(j*2.1+t*5)),t,a*.7,j*.37);}
  spr('glow',r.x+r.w/2,r.y+r.h*.95,r.w*2.2,r.h*1.1,0,.32*a,{col:OR});};
 
 const armor=(r,t,a,crack=0)=>{if(a<=0)return;const c=ctr(r);
   
  if(s.act==='armorhit'){if(crack>0){spr('crack',c.x-10*S,c.y-20*S,160*S,160*S,.4,crack,{col:SUN});spr('crack',c.x+20*S,c.y+40*S,120*S,120*S,2.3,crack*.8,{col:OR2});}return;}
  fb('obw',4,t*12,c.x,r.y+r.h*.85,r.w*1.6,r.h*.9,0,.22*a);fireCrown(r,t,a,150);blaze(r,t,.55*a,.75,1);
  g.save();g.translate(c.x,c.y+10*S);g.scale(1,.38);spr('circle1',0,0,r.w*2.1,r.w*2.1,t*1.6,.8*a,{col:OR});spr('ring',0,0,r.w*2.4,r.w*2.4,-t,.6*a,{col:OR2});g.restore();
  g.save();g.globalAlpha=Math.min(1,a);g.beginPath();g.roundRect(r.x-6*S,r.y-6*S,r.w+12*S,r.h+12*S,10*S);g.shadowColor=OR;g.shadowBlur=22*S;g.strokeStyle='rgba(255,170,60,.9)';g.lineWidth=3*S;g.stroke();g.restore();
  if(crack>0){spr('crack',c.x-10*S,c.y-20*S,160*S,160*S,.4,crack,{col:SUN});spr('crack',c.x+20*S,c.y+40*S,120*S,120*S,2.3,crack*.8,{col:OR2});}};
 const fireBolt=(p0,p1,u,w=40,a=1)=>{if(u<0||u>1||a<=0)return;w*=S;const kk=eio(u),x=lerp(p0.x,p1.x,kk),y=lerp(p0.y,p1.y,kk),ang=Math.atan2(p1.y-p0.y,p1.x-p0.x);
  fb('obs',4,u*14,x-Math.cos(ang)*80*S,y-Math.sin(ang)*80*S,240*S,w*1.5,ang,.9*a);spr('streak_2',x-Math.cos(ang)*70*S,y-Math.sin(ang)*70*S,200*S,w*.7,ang,a,{col:OR});
  spr('fs_blob',x,y,w*2.2,w*2.2,ang+u*9,a);spr('glow',x,y,w*4,w*3,ang,.8*a,{col:OR});};
 const sun=(p,r,t,a,dusk=0)=>{if(a<=0)return;const col=dusk>0?`rgb(255,${Math.round(150-90*dusk)},${Math.round(60-40*dusk)})`:OR2;
  for(let j=0;j<12;j++){const an=j*.5236+t*.35,L=r*(2.4+.35*Math.sin(t*6+j*1.7));spr('streak_'+(1+j%4),p.x+Math.cos(an)*L/2,p.y+Math.sin(an)*L/2,L,r*.32,an,.55*a*(1-.6*dusk),{col});}
  spr('glow',p.x,p.y,r*5,r*5,0,.6*a,{col:dusk>0?'#ff5a1e':OR});spr('glow_sphere',p.x,p.y,r*2.2,r*2.2,0,a,{col});fb('obw',4,t*12,p.x,p.y,r*2.8,r*2.8,0,.6*a);spr('glow',p.x,p.y,r*1.2,r*1.2,0,a*(1-dusk),{col:'#ffffff'});};
 const emit=(x,y,n,v0,up=1,col=null)=>{for(let i=0;i<n;i++){const an=s.R()*6.283,v=(v0*.3+s.R()*v0*.7)*S;s.parts.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v-up*(40+s.R()*120)*S,sz:(10+s.R()*16)*S,life:.35+s.R()*.45,age:0,kk:['part1','part2','part3','pati1'][Math.floor(s.R()*4)],r:s.R()*6,col});}};
 const drawParts=dt=>{s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*S*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const q=p.age/p.life,pc=p.col?(q<.3?'#ffffff':p.col):(q<.4?'#ffe0ff':'#c070ff');
  spr(p.kk,p.x,p.y,p.sz,-1,p.r,1-q,{col:pc});return true;});};
 return {g,spr,fb,seq,once,flame,txtPop,chip,banner,blaze,fireCrown,armor,fireBolt,sun,emit,drawParts};}
function dimLayer(k){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none';k.back.prepend(d);return d;}
function setDim(d,v){if(!d)return;d.style.backdropFilter=d.style.webkitBackdropFilter=v>0?`saturate(${(1-.4*v).toFixed(3)}) brightness(${(1-.35*v).toFixed(3)})`:'';d.style.background=`rgba(26,8,0,${(.3*v).toFixed(3)})`;}
 
function duskLayer(k){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply;background:#c0502a;opacity:0;z-index:50';k.arena.insertBefore(d,k.front);return d;}
const kickU=(u,w=.35)=>u>=0?Math.sin(Math.PI*cl(u/w))*(1-cl(u/w)):0;
const flashF=f=>f>0?`sepia(${(.6*f).toFixed(2)}) brightness(${(1+1.4*f).toFixed(2)}) saturate(${(1+.6*f).toFixed(2)})`:undefined;
const cleanup=(s,ms)=>setTimeout(()=>{try{s.dim?.remove();s.dusk?.remove();}catch{}},ms);


const TA=T_IGN+.05,TT=TA+.7,TH1=TT+.75,TH2=TH1+.38,TBR=TH2+.75,TREL=TBR+.5;
 
const fullHit=imp=>{const Q=Array.isArray(imp?.escQ)?imp.escQ:null;if(!Q)return null;const n=Q.findIndex(e=>e.kind==='hit'&&e.armored);if(n<0)return null;const e=Q[n],nx=Q.slice(n+1).find(x=>x.kind==='hit'&&x.u===e.u),d=Math.max(0,Math.round(e.hp0-(nx?nx.hp0:e.u.hp)));return d>0?{e,d}:null;};
const U_A2=3.0; 
const ULTI={fx:[],images:[...FXN.map(U),ART],sfxGain:.95,
 setup(k){const imp=k.imp||{},act=this.action,fh=act==='armor'?fullHit(imp):null,off=act==='armorhit'?U_A:act==='armorfall'?U_FALL:0,end=act==='armorhit'||fh?U_HIT:act==='armorfall'?U_DUR:U_A2;
  if(fh){fh.e.shown=true;document.body.classList.add('esc-full');clearTimeout(window.__escFullT);window.__escFullT=setTimeout(()=>document.body.classList.remove('esc-full'),(U_HIT+.3)*1000/sp());}
  const G=geo(k);let ai=fh&&k.F0[fh.e.att]?fh.e.att:Number.isInteger(imp.att)&&k.F0[imp.att]?imp.att:-1;
  const hits=Array.isArray(imp.escHits)?imp.escHits.filter(h=>h&&Number.isInteger(h.i)&&k.F0[h.i]):[];
  this._g={...G,act,ai,hits,hit:act==='armorhit'||!!fh,dmg:fh?'-'+fh.d:(imp.shown??0)>0?'-'+imp.shown:'',off,DUR:end,T:0,done:new Set(),parts:[],last:0,R:rng(3),dim:dimLayer(k)};
  if(!off){ 
   k.cutin({t0:.05,dur:T_IGN,col:'#ff6a2a',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:ART,pos:'50% 28%',z:1},{src:ART,pos:'50% 68%',z:1}],title:tr('ARMURE DE FEU'),sub:tr('ULTI · ESCANOR (SUN)')});
   document.body.classList.add('esc-intro');setTimeout(()=>document.body.classList.remove('esc-intro'),(T_IGN+.2)*1000/sp());}
  cleanup(this._g,(end-off+.6)*1000/sp());},
 frame(k,Tk){const s=this._g;if(!s)return;k.top(60);const T=Math.min(Tk+s.off,s.DUR),t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const S=s.S,H=s.H;
  const {g,spr,fb,seq,once,flame,txtPop,chip,blaze,fireCrown,armor,fireBolt,sun,emit,drawParts}=tools(k,s);const {ESC,EC,EN}=s;
  const endA=1-sm((T-(s.DUR-.3))/.3); 
  setDim(s.dim,(s.off?1:sm((T-(T_IGN-.25))/.4))*(1-sm((T-(s.DUR-.5))/.45)));
  if(T<T_IGN-.18)return;
  
  if(s.hit&&s.ai>=0){const f=k.F0[s.ai],lu=(t-TH1+.45)/.2,back=sm((t-TH1)/.25);if(f&&lu>=0){const dy=22*S*eo(cl(lu))*(1-back);if(dy)k.mv(f,{y:(s.mir?-dy:dy)+.001});}
   const hu=t-TH1;if(hu>=0){const kb=kickU(hu,.25);if(kb>0)k.mv(k.C0,{y:8*S*kb*(s.mir?-1:1)+.001});}}
  if(s.act==='armorfall')s.hits.forEach((h,j)=>{const f=k.F0[h.i],u=t-TREL-.08-j*.07;if(f&&u>=0){const kb=Math.sin(Math.PI*cl(u/.35))*(1-cl(u/.35)),dy=-18*S*kb,fl=Math.max(0,1-u/.18),rot=(j-1)*.04*kb;k.mv(f,{y:(s.mir?-dy:dy)+.001,r:rot*57.3,f:flashF(fl)});}});
  g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  
  const au=t-TA;
  if(au>=0&&!s.off){once('ign',()=>{k.shake(Tk,.3,10);emit(EC.x,EC.y,22,440,.6,OR);});
   if(au<.55){spr('flash',EC.x,EC.y,650*S*eo(au/.4),650*S*eo(au/.4),0,(1-au/.55)*.55,{col:OR});fb('obb',4,au/.35*4,EC.x,EC.y,320*S,320*S,.4,au<.35?1:0);spr('sw2_3',EC.x,EC.y,(120+560*eo(au/.45))*S,(120+560*eo(au/.45))*S,0,1-au/.55,{col:OR2});seq('shock_my',3,EC.x,EC.y,320*S,0,au/.4,{col:OR2});}
   if(au<.9){const c=sm(au/.15)*(1-sm((au-.5)/.4));for(let j=-2;j<=2;j++)flame(EC.x+j*28*S,ESC.y+ESC.h,(90+20*Math.cos(j))*S,t,.7*c,j+3,FLAMES);}}
  const aa=s.off?1:sm((au-.15)/.3),bu=t-TBR;
  const crack=s.hit?sm((t-TH1)/.06)*.6:s.act==='armorfall'?.6+sm((bu+.25)/.25)*.4:0;
  if(bu<0)armor(ESC,t,aa*(s.act==='armorfall'?1:endA),au>=0||s.off?crack:0);
  chip({x:EC.x,y:ESC.y+ESC.h+22*S},au-.35,tr('ARMURE DE FEU · 2 TOURS · −50 %'),OR,TBR-TA-.25);
  
  if(!s.off)EN.forEach((r,j)=>{const c=ctr(r),u=(t-TT-j*.08)/.3;
   if(u>=0&&u<1.9){const p=cl(u),a=1-sm((u-1.3)/.6);spr('streak_2',lerp(EC.x,c.x,p/2),lerp(EC.y,c.y,p/2),Math.hypot(c.x-EC.x,c.y-EC.y)*p,8*S,Math.atan2(c.y-EC.y,c.x-EC.x),.8*a,{col:OR});if(u>=1)spr('glow',c.x,c.y,200*S,220*S,0,.4*a,{col:OR});}
   chip({x:c.x,y:r.y-16*S},(t-TT-j*.08)-.3,tr('CIBLE FORCÉE'),OR,.9);});
  
  if(s.hit&&s.ai>=0){const r=EN[s.ai],c=ctr(r),HP={x:EC.x-30*S,y:ESC.y+40*S};
   fireBolt(c,HP,(t-TH1+.26)/.26,26,1);const hu=t-TH1;
   if(hu>=0){once('h0',()=>{k.shake(Tk,.3,9);emit(HP.x,HP.y,14,360,.3,OR2);});
    seq('hit1',5,HP.x,HP.y,180*S,0,hu/.2,{col:SUN});
    txtPop({x:HP.x-46*S,y:HP.y+10*S},(hu-.03)/1.0,s.dmg,30,'#ffffff');txtPop({x:HP.x-46*S,y:HP.y+40*S},(hu-.1)/.9,tr('50 % ABSORBÉS'),15,OR2,18);
    const bu2=hu-.12;if(bu2>=0){const ba=sm(bu2/.2)*endA; 
const c2=ctr(r);spr('glow',c2.x,r.y+r.h-4*S,r.w*1.5,r.h*.55,0,.55*ba,{col:'#ff5a10'});
for(let q=0;q<7;q++){const x=r.x+r.w*(.08+q*.14),hh=r.w*(.42+.1*Math.sin(q*1.9+t*6))*(.6+.4*sm(bu2/.25));flame(x,r.y+r.h+3*S,hh,t,.95*ba,q*.61,q%2?TONGUES:FLAMES);}chip({x:c.x,y:r.y+r.h+22*S},bu2-.1,tr('BRÛLURE · 2 TOURS'),'#ff5a1e');}}}
  
  const SP={x:EC.x+110*S,y:ESC.y-68*S};
  if(s.act==='armorfall'&&bu>=0){once('br',()=>{k.shake(Tk,.3,8);for(let i=0;i<18;i++){const an=s.R()*6.283,v=(140+s.R()*280)*S;s.parts.push({x:EC.x+(s.R()*120-60)*S,y:EC.y+(s.R()*180-90)*S,vx:Math.cos(an)*v,vy:Math.sin(an)*v-100*S,sz:(14+s.R()*14)*S,life:.4+s.R()*.4,age:0,kk:'pati0',r:s.R()*6,col:OR});}});
   if(bu<.35){spr('crack',EC.x,EC.y,220*S,220*S,.4,1-bu/.35,{col:SUN});spr('flash',EC.x,EC.y,420*S,420*S,0,(1-bu/.35)*.6,{col:OR});}
   const gg=sm(bu/.45),pull=t<TREL?1:1-sm((t-TREL)/.15);
   for(let j=0;j<8;j++){const u=cl((bu-j*.03)/.4),s0={x:EC.x+Math.cos(j*.785)*80*S,y:EC.y+Math.sin(j*.785)*110*S};if(u>0&&u<1)spr('hstreak',lerp(s0.x,SP.x,eio(u)),lerp(s0.y,SP.y,eio(u)),60*S,14*S,Math.atan2(SP.y-s0.y,SP.x-s0.x),(1-u)*.9,{col:OR2});}
   sun(SP,(18+22*gg)*S,t,gg*pull,0);chip({x:EC.x,y:ESC.y+ESC.h+22*S},bu-.1,tr('L’ARMURE TOMBE'),'#ffffff',.8);}
  
  const xu=t-TREL;
  if(s.act==='armorfall'&&xu>=0){once('rel',()=>{k.shake(Tk,.3,18);emit(SP.x,SP.y,30,600,.3,OR);emit(SP.x,SP.y,10,460,.3,'#ffffff');});
   if(xu<.09){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(255,220,160,${.6*(1-xu/.09)})`;g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore();}
   if(xu<.5){spr('shock_spiky',SP.x,SP.y,(200+700*eo(xu/.45))*S,(200+700*eo(xu/.45))*S,0,1-xu/.5,{col:OR});spr('wave',SP.x,SP.y,(300+900*eo(xu/.5))*S,(300+900*eo(xu/.5))*S,0,(1-xu/.5)*.35,{col:OR2});}
   s.hits.forEach((h,j)=>{const r=EN[h.i];if(!r)return;const c=ctr(r),u=xu-.08-j*.07;fireBolt(SP,c,(u+.2)/.2,36);
    if(u>=0){once('x'+j,()=>emit(c.x,c.y,16,420,.3,OR));const kk=eo(u/.45),fa=1-sm((u-.06)/.4);
     spr('glow',c.x,c.y,300*S*kk,300*S*kk,0,.28*fa,{col:OR});seq('expbase',3,c.x,c.y-10*S,230*S,j,u/.4,{a:.55});fb('obw',4,u/.45*4,c.x,c.y-10*S,240*S,240*S,0,.35*fa);
     for(let q=-2;q<=2;q++)flame(c.x+q*24*S,r.y+r.h,70*fa*S,t,.6*fa,q+j*2,FLAMES);
     txtPop({x:c.x,y:r.y+50*S},(u-.04)/1.1,h.d>0?'-'+h.d:'',38,'#ffb04a');}});
   const mid=s.hits.length?EN[s.hits[Math.floor((s.hits.length-1)/2)].i]:null;if(mid)chip({x:ctr(mid).x,y:mid.y+mid.h+56*S},xu-.4,tr('DÉGÂTS ABSORBÉS RENVOYÉS EN FLAMMES'),OR);}
  drawParts(dt);g.restore();}
};
const escWhen=cls=>imp=>{try{const b=typeof view!=='undefined'&&view==='combat'?state?.story?.battle:null,u=b?.players?.find(x=>x.cardId===imp.player);if(u&&isEscanor(cardById(u.cardId)||u))return true;
 const el=document.querySelector('#viewRoot .story-battle .story-fighter.'+cls),id=el?.getAttribute('data-fighter-id');const c=window.pkFighterCard?pkFighterCard(el):id!=null&&typeof cardById==='function'?cardById(Number(id)):null;return !!c&&isEscanor(c);}catch{return false;}};
PK.define({...ULTI,who:isEscanor,action:'armor',cls:'uses-armor',btn:'.armor-skill',total:imp=>(fullHit(imp)?U_HIT:U_A2)+.1,when:escWhen('uses-armor'),counterInside:imp=>!!fullHit(imp),sfx:{a:'assets/pk/escanor-armure-a.mp3?v=3011c',full:'assets/pk/escanor-armure-ahit.mp3?v=3011c'},sfxKey:imp=>fullHit(imp)?'full':'a'});
PK.define({...ULTI,who:isEscanor,action:'armorhit',cls:'attack-lunge',total:U_HIT-U_A+.1,sfx:'assets/pk/escanor-armure-hit.mp3?v=3011c'});
PK.define({...ULTI,who:isEscanor,action:'armorfall',cls:'attack-lunge',total:U_DUR-U_FALL+.1,sfx:'assets/pk/escanor-armure-fall.mp3?v=3011c'});
 
(()=>{const P=[['flash',OR],['sw2_3',OR2],['shock_my_1',OR2],['shock_my_2',OR2],['shock_my_3',OR2],['glow',OR],['streak_2',OR],['circle1',OR],['ring',OR2],['hit1_1',SUN],['hit1_2',SUN],['hit1_3',SUN],['hit1_4',SUN],['hit1_5',SUN],['crack',SUN],['crack',OR2],['hstreak',OR2],['shock_spiky',OR],['wave',OR2],
  ...['part1','part2','part3','pati1'].flatMap(n=>[[n,OR],[n,OR2],[n,'#ffffff']])];
 const IM={};let i=0,busy=false;const idle=window.requestIdleCallback||(f=>setTimeout(f,60));
 const step=()=>{let n=0;while(i<P.length){const [k,col]=P[i],src=U(k);let im=IM[src];if(!im){im=IM[src]=new Image();im.src=src;}if(!im.complete){setTimeout(()=>idle(step),400);return;}if(im.naturalWidth)tint(im,col);i++;if(++n>=3){idle(step);return;}}busy=false;};
 const chk=()=>{if(i>=P.length)return clearInterval(tm);if(busy)return;try{if(!document.querySelector('#viewRoot .story-battle .armor-skill'))return;}catch{return;}busy=true;idle(step);};const tm=setInterval(chk,1500);})();



const TSET=3.15,TH=2.25,T2=TSET-.1;
const partOf=imp=>imp?.part==='dusk'||imp?.part==='full'?imp.part:'day';
PK.define({who:isEscanor,action:'sunshine',cls:'attack-lunge',total:imp=>{const p=partOf(imp);return (p==='day'?P_SPLIT:p==='dusk'?P_DUR-P_SPLIT:P_DUR)+.1;},fx:[],images:FXN.map(U),
 sfx:{day:'assets/pk/escanor-sunshine-a.mp3'+V,dusk:'assets/pk/escanor-sunshine-b.mp3'+V,full:'assets/pk/escanor-sunshine.mp3'+V},sfxKey:partOf,sfxGain:.95,
 setup(k){const imp=k.imp||{},part=partOf(imp),G=geo(k),hit=h=>h&&Number.isInteger(h.att)&&k.F0[h.att]?{i:h.att,d:h.d>0?'-'+h.d:'',burn:!!h.burn}:null;
  this._g={...G,part,h1:part==='dusk'?null:hit(imp.h1),h2:part==='day'?null:hit(imp.h2),off:part==='dusk'?P_SPLIT:0,DUR:part==='day'?P_SPLIT:P_DUR,T:0,done:new Set(),parts:[],last:0,R:rng(5),dim:dimLayer(k),dusk:part==='day'?null:duskLayer(k)};
  cleanup(this._g,(this._g.DUR-this._g.off+.6)*1000/sp());},
 frame(k,T0){const s=this._g;if(!s)return;k.top(60);const T=Math.min(T0+s.off,s.DUR),t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const S=s.S,H=s.H;
  const {g,spr,seq,once,flame,txtPop,chip,banner,blaze,fireCrown,fireBolt,sun,emit,drawParts}=tools(k,s);const {ESC,EC,EN,ALLY,h1,h2}=s;
  const endA=s.part==='day'?1-sm((T-(s.DUR-.3))/.3):1;
  setDim(s.dim,(s.off?1:sm(T/.4))*(1-sm((T-(s.DUR-.5))/.45)));
  const su2=t-TSET,dusk=s.part==='day'?0:sm(su2/.7);
  if(s.dusk)s.dusk.style.opacity=(.35*dusk*(1-sm((T-(s.DUR-.4))/.4))).toFixed(3);
  
  {const hu=h1?t-TH:-1,h2u=h2?t-T2:-1,kk=u=>u>=0?Math.sin(Math.PI*cl(u/.3))*(1-cl(u/.3)):0,dy=12*S*(kk(hu)+kk(h2u)),fl=Math.max(hu>=0?1-hu/.18:0,h2u>=0?1-h2u/.18:0,0);if(dy||fl>0)k.mv(k.C0,{y:(s.mir?-dy:dy)+.001,f:flashF(fl)});}
  if(!s.off)banner(t-.05,'SUNSHINE',tr('PASSIF · ESCANOR · PLEIN JOUR : −15 % DE DÉGÂTS · INSENSIBLE AUX BRÛLURES'),1.05);
  g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  const SP={x:EC.x,y:ESC.y-34*S};
  
  const ru=t-.95;
  if(ru>=0){const rise=eo(ru/.6),a=sm(ru/.3)*endA,p={x:SP.x,y:lerp(ESC.y+60*S,SP.y,rise)+26*S*dusk};
   if(ru<.5&&!s.off){spr('sw2_3',EC.x,EC.y,(120+400*eo(ru/.45))*S,(120+400*eo(ru/.45))*S,0,1-ru/.5,{col:OR2});spr('flash',EC.x,EC.y,500*S*eo(ru/.4),500*S*eo(ru/.4),0,(1-ru/.5)*.7,{col:OR});}
   if(!s.off)once('rise',()=>emit(EC.x,EC.y,16,320,.6,OR));
   sun(p,(34-8*dusk)*S,t,a*(1-.25*dusk),dusk);fireCrown(ESC,t,a*(1-.7*dusk),90);
   chip({x:EC.x,y:ESC.y+ESC.h+22*S},ru-.3,tr('PLEIN JOUR · −15 % DÉGÂTS'),OR2,TSET-.95-.3);
   
   ALLY.slice(0,2).forEach((r,j)=>{const c=ctr(r),u=ru-.45-j*.1;
    if(u>=0){if(u<.7){[0,.33,.66].forEach(o=>{const v=cl(u/.7+o);spr('up_ring1',c.x,r.y+r.h-v*150*S,170*S,44*S,0,(1-v)*.8,{col:OR});});}flame(c.x,r.y+r.h+4*S,40*S,t,.55*sm(u/.2)*(1-sm((t-2.6)/.4)),j);chip({x:c.x,y:r.y+r.h+22*S},u-.1,tr('+10 % BRÛLURE'),OR,2.6-.95-.45-j*.1);}});}
  
  if(h1){const tg=EN[h1.i],tp=ctr(tg);fireBolt(tp,{x:EC.x,y:EC.y-30*S},(t-TH+.25)/.25,30);const hu=t-TH;
   if(hu>=0){once('hit',()=>{k.shake(T0,.3,9);emit(EC.x,EC.y,12,360,.3,OR);});seq('hit1',5,EC.x,EC.y-20*S,190*S,1.2,hu/.2,{col:OR2});
    txtPop({x:EC.x+40*S,y:ESC.y+60*S},(hu-.03)/.95,h1.d,32,'#ffffff');
    if(h1.burn){if(hu>.15&&hu<.85){const u=(hu-.15)/.7;blaze(ESC,t,.7*(1-sm((u-.3)/.5)),.8);spr('smoke1',EC.x,ESC.y+60*S-40*S*u,160*S,160*S,u,.5*sm(u/.3)*(1-u),{col:'#9a8a80',mode:'source-over'});}
     chip({x:EC.x+235*S,y:ESC.y+60*S},hu-.25,tr('BRÛLURE : INSENSIBLE'),OR2,1.0);}}}
  
  if(h2){fireBolt(ctr(EN[h2.i]),{x:EC.x,y:EC.y},(t-T2+.25)/.25,30);const hv=t-T2;
   if(hv>=0){once('hit2',()=>{k.shake(T0,.3,11);emit(EC.x,EC.y,14,380,.3,OR);});seq('hit1',5,EC.x,EC.y,200*S,2.2,hv/.2,{col:OR2});txtPop({x:EC.x-40*S,y:ESC.y+90*S},(hv-.03)/.95,h2.d,34,'#ffffff');}}
  if(s.part!=='day'&&su2>=.15){chip({x:EC.x,y:ESC.y+ESC.h+22*S},su2-.15,tr('COUCHER DU SOLEIL · PV < 50 %'),'#ff5a1e');chip({x:EC.x+235*S,y:ESC.y+60*S},su2-.4,tr('ARMURE DE FEU : RECHARGE 3 TOURS'),OR2);}
  drawParts(dt);g.restore();}
});


if(typeof playTransformVoice==='function'){const base=playTransformVoice;playTransformVoice=function(key){try{if(key==='armor'&&typeof storyImpact!=='undefined'&&storyImpact?.action==='armor'&&window.pkMs?.(storyImpact))return;}catch{}return base.apply(this,arguments);};}



const story=()=>{try{return state?.story?.battle||null;}catch{return null;}};
const seen=new WeakMap(); 
const flags=u=>{let f=seen.get(u);if(!f){f={};seen.set(u,f);}return f;};
const note=e=>{try{if(typeof storyImpact==='undefined'||!storyImpact)return;(storyImpact.escQ||(storyImpact.escQ=[])).push(e);if(e.kind==='fall')document.body.classList.add('esc-wait');}catch{}};
if(typeof damageTaken==='function'){const base=damageTaken;damageTaken=function(target,raw,attacker){try{const b=story();if(b&&target&&target.hp>0&&b.players?.includes(target)&&isEscanor(cardById(target.cardId)||target)){const att=b.enemies.indexOf(attacker);
  if(att>=0)note({kind:'hit',u:target,att,hp0:target.hp,armored:target.fireArmor>0});}}catch{}return base.apply(this,arguments);};}
if(typeof tickFireArmor==='function'){const base=tickFireArmor;tickFireArmor=function(team,foes){const out=base.apply(this,arguments);try{const b=story();if(b&&team===b.players&&Array.isArray(out)&&out.length){const u=team[out[0].from];
  if(u&&isEscanor(cardById(u.cardId)||u))note({kind:'fall',u,hits:out.filter(h=>h.from===out[0].from).map(h=>({i:h.index,d:Math.round(h.damage)||0}))});}}catch{}return out;};}

function resolve(Q){const out=[];Q.forEach((e,n)=>{if(e.kind==='fall'){out.push({action:'armorfall',player:e.u.cardId,escHits:e.hits});return;}
 const u=e.u,nx=Q.slice(n+1).find(x=>x.kind==='hit'&&x.u===u),hp1=nx?nx.hp0:u.hp,d=Math.max(0,Math.round(e.hp0-hp1));if(!(d>0))return;const max=Number(u.maxHp)||e.hp0,half=max*.5,f=flags(u);
 if(e.armored&&!e.shown)out.push({action:'armorhit',player:u.cardId,att:e.att,shown:d,targetIndex:e.att});
 if(!isSun(u)||!(u.hp>0)){delete u.sunBurnBlock;return;}
 const cross=e.hp0>=half&&hp1<half&&!f.dusk;
 if(!e.armored&&!f.day){f.day=true;if(cross){f.dusk=true;out.push({action:'sunshine',part:'full',player:u.cardId,h2:{att:e.att,d},targetIndex:e.att});}
  else if(hp1>=half)out.push({action:'sunshine',part:'day',player:u.cardId,h1:{att:e.att,d,burn:u.sunBurnBlock===true},targetIndex:e.att});delete u.sunBurnBlock;return;}
 delete u.sunBurnBlock;
 if(cross){f.day=f.dusk=true;out.push({action:'sunshine',part:'dusk',player:u.cardId,h2:e.armored?null:{att:e.att,d},targetIndex:e.att});}});
  
 const di=out.findIndex(x=>x.action==='sunshine'&&x.part==='day');if(di>=0){const ki=out.findIndex((x,i)=>i>di&&x.action==='sunshine'&&x.part==='dusk'&&x.player===out[di].player);if(ki>=0){out[di]={...out[di],part:'full',h2:out[ki].h2};out.splice(ki,1);}}
 return out;}
const CHAIN=['legendNext','juliusNext','bungeeNext','hisokaReveal','lelouchNext','asuQ','asuNext','royQ','royNext','ishQ','ishNext'];
if(typeof finishStoryAnimation==='function'){const base=finishStoryAnimation;finishStoryAnimation=function(){try{const imp=typeof storyImpact!=='undefined'?storyImpact:null;
 if(imp&&Array.isArray(imp.escQ)){const Q=resolve(imp.escQ);delete imp.escQ;if(Q.length)imp.escNext=Q;}
 const L=imp&&Array.isArray(imp.escNext)?imp.escNext[0]:null;
 if(L){const rest=imp.escNext.slice(1);delete imp.escNext;if(!state.story.battle?.result&&!(typeof reducedMotion==='function'&&reducedMotion())){const B=state.story.battle,nxt={...L,damage:0,counter:0,oldPlayerHp:B?.players?.find(x=>x.cardId===L.player)?.hp,oldEnemyHp:Number.isInteger(L.targetIndex)?B?.enemies?.[L.targetIndex]?.hp:undefined}; const ms=window.pkMs?.(nxt);
  if(ms){for(const key of CHAIN)if(imp[key])nxt[key]=imp[key];if(rest.length)nxt.escNext=rest;storyImpact=nxt;storyAnimating=true;storyFlash='';if(view==='combat')renderCombat();(typeof storyActDelay==='function'?storyActDelay:storyDelay)(ms,finishStoryAnimation);return;}}}}catch(e){console.warn('[pk] escanor',e);}
 if(!(typeof storyImpact!=='undefined'&&storyImpact&&storyImpact.escNext)){document.body.classList.remove('esc-wait');waitCss(null);}
 return base.apply(this,arguments);};}
 
if(typeof positionStoryEffects==='function'){const base=positionStoryEffects;positionStoryEffects=function(){const r=base.apply(this,arguments);try{const imp=typeof storyImpact!=='undefined'?storyImpact:null,q=imp&&imp.escQ;
 if(q&&q.length&&storyAnimating){const h=q.find(e=>e.kind==='hit'&&(e.armored||isSun(e.u)&&!flags(e.u).day||isSun(e.u)&&!flags(e.u).dusk&&e.u.hp<(Number(e.u.maxHp)||1)*.5));if(h&&!document.body.classList.contains('esc-wait')){document.body.classList.add('esc-wait');waitCss(h.u.cardId);}}}catch{}return r;};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-escanor.js");}
/* pk-kirito.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=3011',D='assets/pk/img/kirito/',U=n=>D+n+'.webp'+V,ART=U('card');
const FXN=['bigcres_1','bigcres_2','bigcres_3','bigcres_4','bigcres_5','bigcres_6','cres_1','cres_2','cres_3','cres_4','cres_5','flash','glow','hit2_1','hit2_2','hit2_3','hstreak',
 'kbb_1','kbb_2','kbb_3','kbb_4','kbs_1','kbs_2','kbs_3','kbs_4','part1','part2','part3','pati1','shock_my_1','shock_my_2','shock_my_3','shock_spiky','slash1_1','slash1_2','slash1_3',
 'streak_1','streak_2','streak_3','sw2_3','sword_dr','sword_el','trail4_1','trail4_2','trail4_3','trail4_4','xslash'];
const BL='#4fd2ff',BL2='#bff0ff',WH='#f2f8ff',SH='#ff6a4a',T_IGN=1.05;
const isKirito=c=>{try{return /^kirito/.test(String(c?.name||'').toLowerCase().replace(/[^a-z]/g,''));}catch{return false;}};
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const eio=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;};
function rng(sd){let seed=sd;return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const tr=s=>typeof yuroT==='function'?yuroT(s):s;
const sp=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
const ctr=r=>({x:r.x+r.w/2,y:r.y+r.h/2});
const dec=v=>{try{return Number(v).toLocaleString(typeof yuroLocale==='function'?yuroLocale():'fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});}catch{return v.toFixed(2);}};


function timing(A){const T_DASH=A?1.0:T_IGN+.12,T_ARR=T_DASH+.22,T0=T_ARR+.08;
 const HITS=A?[T0,T0+.26]:(()=>{const a=[];let t=T0;for(let i=0;i<16;i++){a.push(t);t+=i<15?lerp(.135,.068,i/14):0;}a[15]+=.2;return a;})();
 const T_FIN=HITS[HITS.length-1];return {A,DUR:A?3.5:5.4,T_DASH,T_ARR,T0,HITS,NH:HITS.length,T_FIN,T_BACK:T_FIN+(A?.42:.8)};}
const TS=timing(false),TA=timing(true);
const ANG=[-.6,2.5,.3,-2.4,-1.2,1.9,.9,-2.9,-.2,2.8,-.9,1.4,.6,-1.9,2.2,0];



let cssDone=false;
 
function own(sels){if(!sels.length)return '';const has=(cls)=>sels.map(a=>`html body .story-battle:has(.story-fighter.${cls}${a}):not(#_a):not(#_b)`).join(',');
 return sels.map(a=>`html body .story-battle .story-fighter.attack-lunge${a}:not(#_a)`).join(',')+'{animation:none!important}' 
  +has('uses-skill')+`{--hit-moment:calc(${TS.T_FIN.toFixed(2)}s * var(--battle-time,1))!important;--enemy-fall:calc(${(TS.T_FIN+.6).toFixed(2)}s * var(--battle-time,1))!important}`
  +has('attack-lunge')+`{--hit-moment:calc(${TA.T_FIN.toFixed(2)}s * var(--battle-time,1))!important;--enemy-fall:calc(${(TA.T_FIN+.6).toFixed(2)}s * var(--battle-time,1))!important}`;}
function css(){if(cssDone)return;let ids=[];try{ids=(typeof cards!=='undefined'?cards:[]).filter(isKirito).map(c=>String(c.id).replace(/[^0-9a-z_-]/gi,''));}catch{}if(!ids.length)return;cssDone=true;
 const s=document.createElement('style');s.id='pk-kirito-css';
 s.textContent='html body.kir-on .story-fighter.uses-skill:not(#_a)>button,html body.kir-on .story-fighter.attack-lunge:not(#_a)>button,html body.kir-on .story-fighter.is-hit:not(.counter-lunge):not(#_a)>button{animation:none!important}'
  +own(ids.map(id=>`[data-fighter-id="${id}"]`))
  +'html body.kir-on .story-fighter.impact-hit:not(#_a),html body.kir-on .story-fighter.uses-skill:not(#_a){animation:none!important}'
  +'html body.kir-on .story-battle .story-fighter:not(.uses-skill):not(.attack-lunge) .story-damage:not(.is-counter){opacity:0!important;animation:none!important}'
  +'body.kir-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';
 document.head.append(s);}
 
let slotKey=null;
function slotCss(){try{if(!window.pkSlots)return;const sl=pkSlots(isKirito),key=sl.join('|');if(key===slotKey)return;slotKey=key;
 let st=document.getElementById('pk-kirito-slots');if(!st){st=document.createElement('style');st.id='pk-kirito-slots';document.head.append(st);}st.textContent=own(sl);}catch{}}
css();setTimeout(css,1500);setTimeout(css,5000);


function geo(k){const H=k.H,mir=k.mir,C=k.C0,Y=(y,h=0)=>mir?H-y-h:y,R=p=>({x:p.x-p.w/2,y:Y(p.y-p.h/2,p.h),w:p.w,h:p.h,el:p.el});
 const S=C.h/212,KIR=R(C),KC=ctr(KIR),EN=k.F0.map(R),ti=Math.max(0,Math.min(EN.length-1,k.ti|0)),TG=EN[ti];return {S,mir,H,W:k.W,KIR,KC,EN,ti,TG,TP:ctr(TG)};}
function tools(k,s){const g=k.f2,b2=k.b2,im=k.img,S=s.S;
 const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=im[U(n)];if(a<=0||!img||!img.width)return;if(h<0)h=w*img.height/img.width;const c=o.g||g;c.save();c.globalCompositeOperation=o.mode||'lighter';c.globalAlpha=Math.min(1,a);c.translate(x,y);c.rotate(rot);if(o.flip)c.scale(-1,1);c.drawImage(o.col?tint(img,o.col):img,-w*(o.ax??.5),-h*(o.ay??.5),w,h);c.restore();};
 const fb=(pre,n,f,x,y,w,h,rot=0,a=1,mode='lighter')=>{if(a<=0)return;const img=im[U(pre+'_'+(1+(((Math.floor(f)%n)+n)%n)))];if(!img||!img.width)return;g.save();g.globalCompositeOperation=mode;g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(img,-w/2,-h/2,w,h);g.restore();};
 const seq=(pre,n,x,y,w,rot,u,o={})=>{if(u<0||u>=1)return;spr(pre+'_'+(1+Math.min(n-1,Math.floor(u*n))),x,y,w,-1,rot,o.a??1,o);};
 const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
 const upright=(x,y,fn)=>{g.save();g.translate(x,y);if(s.mir)g.scale(1,-1);fn();g.restore();};
 const txtPop=(p,u,txt,size=32,col='#fff',rise=26)=>{if(!txt||u<0||u>1)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.8-.8*eo(u/.1):1;
  upright(p.x,p.y-rise*S*eo(u)*(s.mir?-1:1),()=>{g.scale(pop*S,pop*S);g.rotate(-.05);g.globalAlpha=a;g.font=`italic 900 ${size}px Impact, "Arial Black", sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*.22;g.strokeStyle='#000';g.strokeText(txt,0,0);g.fillStyle=col;g.fillText(txt,0,0);});};
 const chip=(p,u,txt,col=BL,end=99)=>{if(u<0||u>end)return;const a=sm(u/.2)*(1-sm((u-end+.3)/.3))*(1-sm((s.T-(s.DUR-.45))/.4)),dy=8*S*(1-eo(u/.25));
  upright(p.x,p.y+dy*(s.mir?-1:1),()=>{g.scale(S,S);g.globalAlpha=a;g.font='800 12px system-ui, sans-serif';const w=g.measureText(txt).width+26;g.fillStyle='rgba(3,8,16,.9)';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.roundRect(-w/2,-13,w,26,13);g.fill();g.stroke();g.fillStyle='#eef9ff';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,1);});};
 

 const banner=(u,title,sub,dur=1.1)=>{if(u<0||u>dur)return;const W=k.W,tin=eio(u/.2),a=1-sm((u-dur+.25)/.25),bh=70,L=2600,sc=Math.max(W/1280,k.H/720);
  g.save(); g.setTransform(g.canvas.width/W,0,0,g.canvas.height/k.H,0,0);g.globalAlpha=a;g.translate(W/2,k.H*362/720);g.scale(sc,sc);g.rotate(-.104);g.beginPath();g.rect(-L/2,-bh/2,L*tin,bh);g.clip();
  g.fillStyle='rgba(3,8,16,.9)';g.fillRect(-L/2,-bh/2,L,bh);g.fillStyle=BL;g.fillRect(-L/2,bh/2-3,L,3);g.fillStyle='rgba(235,248,255,.9)';g.fillRect(-L/2,-bh/2,L,1.5);
  const sub2=sub.split('').join(' ');g.font='700 11px system-ui, sans-serif';const sw=g.measureText(sub2).width;g.font='italic 900 34px "Arial Black", Impact, sans-serif';const tw=g.measureText(title).width;
  const fit=Math.min(1,(W*.92/sc)/Math.max(1,sw,tw));g.scale(fit,fit);
  g.textAlign='center';g.textBaseline='middle';g.shadowColor='rgba(80,200,255,.8)';g.shadowBlur=16;g.fillStyle='#fff';g.fillText(title,0,-7);
  g.shadowBlur=0;g.font='700 11px system-ui, sans-serif';g.fillStyle=BL2;g.fillText(sub2,0,20);g.restore();};
 
 const stacks=(n,since,a)=>{if(a<=0)return;const x=Math.max(150*S+6,Math.min(s.W-150*S-6,s.KC.x-254*S)),y=s.KC.y-4*S*(s.mir?-1:1),pop=1+.25*Math.max(0,1-since/.1);
  upright(x,y,()=>{g.scale(S,S);g.globalAlpha=a;g.rotate(-.06);
   g.fillStyle='rgba(3,8,16,.88)';g.strokeStyle=BL;g.lineWidth=2;g.beginPath();g.roundRect(-150,-52,300,104,12);g.fill();g.stroke();
   g.textAlign='center';g.textBaseline='middle';g.font='800 10px system-ui, sans-serif';g.fillStyle=BL2;g.fillText(tr('PASSIF · ÉVOLUTION DES DOUBLES LAMES').split('').join(' '),0,-36);
   g.save();g.scale(pop,pop);g.font='italic 900 24px Impact, "Arial Black", sans-serif';g.shadowColor=BL;g.shadowBlur=12;g.fillStyle='#fff';
   g.fillText('+'+(2*n)+' % ATK   ·   +'+dec(1.48*n)+' '+tr('VIT'),0,-6);g.restore();
   for(let i=0;i<30;i++){const on=i<n,bx=-135+i*9;g.fillStyle=on?(i===n-1&&since<.12?'#ffffff':BL):'rgba(120,170,200,.18)';g.fillRect(bx,20,7,12);}
   g.font='700 10px system-ui, sans-serif';g.fillStyle='rgba(220,240,255,.8)';g.fillText(n+' / 30 '+tr('COUPS'),0,43);});};
 
 const counter=(n,since,a)=>{if(a<=0||n<=0)return;const pop=1+.45*Math.max(0,1-since/.09),x=Math.min(s.W-215*S,s.TP.x+265*S),y=s.TP.y+72*S*(s.mir?-1:1);
  upright(x,y,()=>{g.scale(S,S);g.globalAlpha=a;g.rotate(-.104);g.scale(pop,pop);g.textAlign='left';g.textBaseline='alphabetic';g.lineJoin='round';
   g.font='italic 900 78px Impact, "Arial Black", sans-serif';g.lineWidth=12;g.strokeStyle='#000';g.strokeText(String(n),-60,0);
   g.shadowColor=BL;g.shadowBlur=18;g.fillStyle=n>=16?'#ffffff':BL2;g.fillText(String(n),-60,0);const nw=g.measureText(String(n)).width;
   g.shadowBlur=0;g.lineWidth=6;g.font='italic 900 24px Impact, "Arial Black", sans-serif';const w2=tr('COUPS');g.strokeText(w2,-52+nw,-4);g.fillStyle='#fff';g.fillText(w2,-52+nw,-4);});};
 const emit=(x,y,n,v0,up=1,col=null)=>{for(let i=0;i<n;i++){const an=s.R()*6.283,v=(v0*.3+s.R()*v0*.7)*S;s.parts.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v-up*(40+s.R()*120)*S,sz:(10+s.R()*16)*S,life:.35+s.R()*.45,age:0,kk:['part1','part2','part3','pati1'][Math.floor(s.R()*4)],r:s.R()*6,col});}};
 const drawParts=dt=>{s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*S*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const q=p.age/p.life,pc=p.col?(q<.3?'#ffffff':p.col):(q<.4?'#ffe0ff':'#c070ff');
  if(p.st){const vv=Math.hypot(p.vx,p.vy)/S;spr('hstreak',p.x,p.y,p.sz*(1+vv*.045),p.sz*.45,Math.atan2(p.vy,p.vx),1-q,{col:pc});}else spr(p.kk,p.x,p.y,p.sz,-1,p.r,1-q,{col:pc});return true;});};
 return {g,b2,spr,fb,seq,once,txtPop,chip,banner,stacks,counter,emit,drawParts};}
function dimLayer(k){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none';k.back.prepend(d);return d;}
function setDim(d,v){if(!d)return;d.style.backdropFilter=d.style.webkitBackdropFilter=v>0?`saturate(${(1-.45*v).toFixed(3)}) brightness(${(1-.4*v).toFixed(3)})`:'';d.style.background=`rgba(0,8,20,${(.35*v).toFixed(3)})`;}
const flashF=(f,c=1)=>f>0?`brightness(${(1+1.1*f).toFixed(2)}) saturate(${(1-.5*f).toFixed(2)})${c?` drop-shadow(0 0 ${(14*f).toFixed(1)}px rgba(150,220,255,${(.9*f).toFixed(2)}))`:''}`:undefined;


function unitOf(imp,k){try{const id=Number(k.C0.el?.closest('.story-fighter')?.dataset.fighterId??imp.player),b=state?.story?.battle;const all=[...(b?.players||[]),...(b?.enemies||[])];
  let u=all.find(x=>x&&x.cardId===id);if(!u){for(const m of [typeof rankedUI!=='undefined'?rankedUI.data?.match:null,typeof duelSelected==='function'?duelSelected():null])for(const t of m?.battle?.teams||[])for(const x of t||[])if(x&&x.cardId===id)u=x;}return u||null;}catch{return null;}}
function plan(imp,k,T){const u=unitOf(imp,k),add=T.NH,to=Math.max(0,Math.min(30,Number(u?.kiritoStacks)||0));
 let from=Number.isInteger(imp.kiritoFrom)?imp.kiritoFrom:Math.max(0,to-add);from=Math.max(0,Math.min(30,from));
 const per=T.A?.5:.15,w=T.HITS.map((_,i)=>per*(1+.02*Math.min(30,from+i))),sw=w.reduce((a,b)=>a+b,0),total=Math.max(0,Math.round(Number(imp.damage)||0));
 let acc=0;const dmg=w.map((x,i)=>{if(i===w.length-1)return Math.max(0,total-acc);const d=Math.round(total*x/sw);acc+=d;return d;});
 return {from,dmg,total,stk:i=>Math.min(30,from+i)};}

function mkDef(A){const T=A?TA:TS;return {fx:[],images:[...FXN.map(U),ART],sfxGain:.95,
 setup(k){const imp=k.imp||{},G=geo(k),P=plan(imp,k,T),fighter=k.C0.el?.closest('.story-fighter'),row=fighter?.closest('.story-team-row');
  const keep={row:row?{z:row.style.zIndex,p:row.style.position}:null};if(row){if(getComputedStyle(row).position==='static')row.style.position='relative';row.style.zIndex='6';}
  const tok=window.__kirTok=(window.__kirTok||0)+1;document.body.classList.add('kir-on');
  this._g={...G,T_:T,P,DUR:T.DUR,T:0,done:new Set(),parts:[],last:0,R:rng(3),dim:dimLayer(k),row,keep};
  if(!A){ 
   k.cutin({t0:.05,dur:T_IGN,col:'#ff4a1e',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:ART,pos:'50% 30%',z:1},{src:ART,pos:'50% 62%',z:1}],title:'STARDUST BURST STREAM',sub:tr('ULTI · KIRITO')});
   document.body.classList.add('kir-intro');setTimeout(()=>document.body.classList.remove('kir-intro'),(T_IGN+.2)*1000/sp());}
  const s=this._g;setTimeout(()=>{try{s.dim?.remove();if(s.row){s.row.style.zIndex=s.keep.row.z;s.row.style.position=s.keep.row.p;}}catch{}if(window.__kirTok===tok)document.body.classList.remove('kir-on');},(T.DUR+.4)*1000/sp());},
 frame(k,Tk){const s=this._g;if(!s)return;k.top(60);const T=Math.min(Tk,s.DUR),t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const S=s.S,H=s.H,Q=s.T_,P=s.P;
  const {g,b2,spr,fb,seq,once,txtPop,chip,banner,stacks,counter,emit,drawParts}=tools(k,s);const {KIR,KC,TG,TP}=s;
  setDim(s.dim,sm((T-(A?0:T_IGN-.25))/.4)*(1-sm((T-(s.DUR-.5))/.45)));
  if(!A&&T<T_IGN-.18)return;
  
  let n=0,since=9;Q.HITS.forEach((h,i)=>{if(t>=h){n=i+1;since=t-h;}});const fu=A?-1:t-Q.T_FIN;
  
  const POS={x:TP.x-92*S,y:TP.y+150*S};
  const kpos=tt=>{const du=eio((tt-Q.T_DASH)/(Q.T_ARR-Q.T_DASH)),bu=eio((tt-Q.T_BACK)/.3);let x=lerp(KC.x,POS.x,du),y=lerp(KC.y,POS.y,du),rot=-.12*du,sc=lerp(1,.78,du);
   if(tt>=Q.T_ARR&&tt<Q.T_BACK){let nn=0,ss=9;Q.HITS.forEach((h,i)=>{if(tt>=h){nn=i+1;ss=tt-h;}});const i=Math.max(0,nn-1),kick=Math.max(0,1-ss/.07),side=i%2?1:-1;
    x+=(side*16*kick+Math.sin(tt*40)*2)*S;y+=-10*kick*S;rot+=side*.08*kick;const f2=A?-1:tt-Q.T_FIN;if(f2>=0&&f2<.4){const p=Math.sin(Math.PI*cl(f2/.4));x+=40*p*S;y-=30*p*S;rot+=.1*p;}}
   x=lerp(x,KC.x,bu);y=lerp(y,KC.y,bu);rot*=1-bu;sc=lerp(sc,1,bu);return {x,y,rot,sc};};
  const p=kpos(t),my=s.mir?-1:1;
  k.mv(k.C0,{x:p.x-KC.x+.001,y:(p.y-KC.y)*my+.001,s:p.sc,r:p.rot*57.2958*my||.001});
  
  {const f=k.F0[s.ti];if(f&&n>0){let dx=0,dy=0,fl=0,rot=0;const i2=n-1,kk=Math.max(0,1-since/.08),side=i2%2?-1:1;
   if(fu<0){dx=side*7*kk;dy=-4*kk;rot=side*.03*kk;fl=.6*kk;}else{const kb=Math.sin(Math.PI*cl(fu/.4))*(1-cl(fu/.4));dy=-26*kb;rot=.06*kb;fl=Math.max(0,1-fu/.2);}
   if(dx||dy||fl>0)k.mv(f,{x:dx*S+.001,y:dy*S*my+.001,r:rot*57.2958*my||.001,f:flashF(fl)});}}
  
   
  b2.save();if(s.mir){b2.translate(0,H);b2.scale(1,-1);}
  const moving=(t>Q.T_DASH&&t<Q.T_ARR+.05)||(t>Q.T_BACK&&t<Q.T_BACK+.3);
  if(moving||(t>=Q.T_ARR&&t<Q.T_BACK))for(let j=3;j>=1;j--){const q=kpos(t-j*.025),a=(moving?.28:.12)/j,w=KIR.w*q.sc,h=KIR.h*q.sc;
   b2.save();b2.globalAlpha=a;b2.translate(q.x,q.y);b2.rotate(q.rot);b2.fillStyle='rgb(120,210,255)';b2.shadowColor='rgba(120,210,255,.9)';b2.shadowBlur=14*S;b2.beginPath();b2.roundRect(-w/2,-h/2,w,h+22*S*q.sc,8*S);b2.fill();b2.restore();}
  b2.restore();
  g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  if(t>=Q.T_ARR&&t<Q.T_BACK)spr('glow',p.x,p.y,240*S,300*S,0,.2+.012*n+.12*Math.sin(t*30),{col:BL});
  
  const cu=t-T_IGN;if(!A&&cu>=0&&cu<.4){spr('glow',KC.x,KC.y,260*S,300*S,0,(1-cu/.4)*.8,{col:BL});seq('shock_my',3,KC.x,KC.y,260*S,0,cu/.3,{col:BL2});}
  
  const du=(t-Q.T_DASH)/(Q.T_ARR-Q.T_DASH);
  if(du>=0&&du<1.4){const ang=Math.atan2(POS.y-KC.y,POS.x-KC.x),pp=eio(Math.min(1,du)),x=lerp(KC.x,POS.x,pp),y=lerp(KC.y,POS.y,pp),fa=(1-sm((du-.8)/.6))*.8;
   for(let j=0;j<3;j++)spr('streak_'+(j+1),x-Math.cos(ang)*(60+j*20)*S,y-Math.sin(ang)*(60+j*20)*S+(j-1)*30*S,260*S,18*S,ang,fa,{col:j===1?'#ffffff':BL});
   fb('kbs',4,du*8,x-Math.cos(ang)*90*S,y-Math.sin(ang)*90*S,300*S,120*S,ang,fa);if(du<1)once('dash',()=>emit(KC.x,KC.y,10,300,.3,BL));}
  
  const slash=(i,u,big)=>{if(u<0||u>.32)return;const blue=i%2===0,col=blue?BL:WH,ang=ANG[i],kq=u/.32,ox=Math.cos(ang+1.57)*10*S,oy=Math.sin(ang+1.57)*10*S;
   seq(i%3?'cres':'bigcres',i%3?5:6,TP.x+ox,TP.y+oy,(big?300:230)*S,ang,kq,{col});
   spr('slash1_'+(1+i%3),TP.x,TP.y,300*S*(.6+.6*eo(kq)),34*S,ang,(1-kq)*.95,{col:'#ffffff'});
   if(blue)fb('kbs',4,kq*4,TP.x,TP.y,330*S,70*S,ang,(1-kq)*.9);else spr('trail4_'+(1+i%4),TP.x,TP.y,300*S,60*S,ang+3.14,(1-kq)*.8,{col:BL2});
   if(kq<.5)seq('hit2',3,TP.x+(s.R()*16-8)*S,TP.y+(s.R()*16-8)*S,150*S,ang,kq/.5,{col:blue?BL2:'#ffffff'});};
  Q.HITS.forEach((h,i)=>{const u=t-h;if(i<Q.NH-1||A){slash(i,A?u*.8:u,A);
   if(u>=0){once('h'+i,()=>{k.shake(Tk,.3,A?9:4+i*.35);for(let q=0;q<(A?10:6);q++){const an=ANG[i]+1.57*(q%2?1:-1)+(s.R()-.5),v=(260+s.R()*360)*S;s.parts.push({x:TP.x,y:TP.y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,sz:(8+s.R()*8)*S,life:.25+s.R()*.2,age:0,kk:'pati1',st:true,r:0,col:q%3?BL2:SH});}});
    txtPop({x:TP.x+(A?56:62)*S*(i%2?1:-1),y:TG.y+(36+(i%4)*14)*S},(u-.02)/(A?1:.45),P.dmg[i]>0?'-'+P.dmg[i]:'',A?32:20,'#dff6ff',A?26:16);}}});
  if(A){chip({x:TP.x,y:TG.y+TG.h+22*S},t-Q.HITS[1]-.15,tr('2 ÉPÉES · 50 % + 50 % ATK'),BL);
   banner(t-.05,tr('DOUBLES ÉPÉES'),tr('ATTAQUE DE BASE · KIRITO · 50 % + 50 % ATK · DÉCLENCHE LE PASSIF'),.95);}
  else{
   
   if(fu>-.18&&fu<0)spr('glow',TP.x,TP.y,300*S,300*S,0,.5*sm((fu+.18)/.18),{col:BL});
   swords(t,s,k,{spr,seq,once,emit},TP);
   if(fu>=0){once('fin',()=>{k.shake(Tk,.3,18);emit(TP.x,TP.y,30,640,.3,BL);emit(TP.x,TP.y,12,520,.3,SH);});
    if(fu<.06){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(220,245,255,${.3*(1-fu/.06)})`;g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore();}
    const kq=eo(fu/.45),fa=1-sm((fu-.1)/.5);
    spr('xslash',TP.x,TP.y,360*S*(.8+.3*kq),-1,0,.7*fa,{col:'#ffffff'});spr('xslash',TP.x,TP.y,400*S*(.8+.3*kq),-1,0,.5*fa,{col:BL});
    fb('kbb',4,fu/.3*4,TP.x-40*S,TP.y,300*S,300*S,-.8,fu<.3?1:0);fb('kbb',4,fu/.3*4,TP.x+40*S,TP.y,300*S,300*S,2.3,fu<.3?1:0);
    spr('glow',TP.x,TP.y,520*S*kq,520*S*kq,0,.5*fa,{col:BL});spr('shock_spiky',TP.x,TP.y,(150+640*kq)*S,(150+640*kq)*S,0,(1-kq)*.8,{col:BL2});spr('sw2_3',TP.x,TP.y,(120+560*kq)*S,(120+560*kq)*S,0,(1-kq)*.9,{col:'#ffffff'});
    txtPop({x:TP.x-50*S,y:TG.y+70*S},(fu-.02)/.5,P.dmg[15]>0?'-'+P.dmg[15]:'',20,'#dff6ff',16);
    txtPop({x:TP.x,y:TG.y+40*S},(fu-.1)/1.1,P.total>0?tr('TOTAL')+' -'+P.total:'',40,'#ffffff');
    chip({x:TP.x,y:TG.y+TG.h+22*S},fu-.25,tr('16 COUPS × 15 % ATK'),BL);}
   counter(n,since,(t>=Q.HITS[0]?1:0)*(1-sm((t-(Q.T_FIN+.9))/.35)));}
  stacks(P.stk(n),since,sm((t-Q.HITS[0])/.15)*(1-sm((t-(s.DUR-.45))/.4)));
  drawParts(dt);g.restore();}
};}

const SW_H=300,SW_AY=.84;
function swords(t,s,k,{spr,seq,once,emit},TP){const Q=s.T_,S=s.S,im=k.img;
 const SWD=[{k:'sword_dr',glow:BL,piv:{x:TP.x-42*S,y:TP.y+142*S},r0:-.55,rW:-1.15,r1:.82},{k:'sword_el',glow:'#9fb4ff',piv:{x:TP.x+42*S,y:TP.y+142*S},r0:.55,rW:1.15,r1:-.82}];
 const T_SW=Q.T_FIN-.42,T_SWEEP=Q.T_FIN-.08,SWEEP=.14,T_SWOUT=Q.T_FIN+.5;
 const rotOf=(sw,tt)=>{if(tt<T_SW+.18)return sw.r0;if(tt<T_SWEEP)return lerp(sw.r0,sw.rW,eio((tt-T_SW-.18)/(T_SWEEP-T_SW-.18)));if(tt<T_SWEEP+SWEEP)return lerp(sw.rW,sw.r1,eio((tt-T_SWEEP)/SWEEP));return sw.r1-(sw.r1>0?.12:-.12)*Math.sin(Math.PI*cl((tt-T_SWEEP-SWEEP)/.3));};
 const su=t-T_SW;if(su<0||t>T_SWOUT+.35)return;
 const out=sm((t-T_SWOUT)/.3),a=sm(su/.12)*(1-out),sc=(1+.25*(1-eo(su/.18)))*(1-.15*out);
 SWD.forEach((sw,j)=>{const img=im[U(sw.k)];if(!img||!img.width)return;const ar=img.width/img.height;
  if(su<.3){const c={x:sw.piv.x+Math.sin(sw.r0)*120*S,y:sw.piv.y-Math.cos(sw.r0)*120*S};spr('glow',c.x,c.y,260*S,300*S,sw.r0,(1-su/.3)*.8,{col:sw.glow});seq('shock_my',3,c.x,c.y,220*S,0,su/.25,{col:BL2});}
  once('sw'+j,()=>emit(sw.piv.x,sw.piv.y-120*S,12,360,.2,j?'#cfd8ff':BL));
  if(t>=T_SWEEP&&t<T_SWEEP+SWEEP+.22){for(let q=1;q<=7;q++){const tg=t-q*.014;if(tg<T_SWEEP)break;spr(sw.k,sw.piv.x,sw.piv.y,SW_H*S*ar*1.1,-1,rotOf(sw,tg),.4*(1-q/8)*(1-sm((t-T_SWEEP-SWEEP)/.22)),{ay:SW_AY,col:sw.glow});}
   const kq=cl((t-T_SWEEP)/(SWEEP+.22)),mid=(sw.rW+sw.r1)/2;seq('bigcres',6,sw.piv.x+Math.sin(mid)*170*S,sw.piv.y-Math.cos(mid)*170*S,330*S,mid+(j?1.57:-1.57),kq,{col:j?'#e6ecff':BL,a:.75});}
  const r=rotOf(sw,t),w=SW_H*S*ar*sc,x=sw.piv.x,y=sw.piv.y,fl=Math.max(su<.15?1-su/.15:0,t>=T_SWEEP&&t<T_SWEEP+SWEEP?1:0)*.8;
  if(a>0){spr(sw.k,x,y,w*1.18,-1,r,.55*a,{ay:SW_AY,col:sw.glow});spr(sw.k,x,y,w,-1,r,a,{ay:SW_AY,mode:'source-over'});if(fl>0)spr(sw.k,x,y,w,-1,r,fl*a,{ay:SW_AY,col:'#ffffff'});
   const gq=((t*2.2)%1),L=SW_H*S*sc*SW_AY*.9;spr('glow',x+Math.sin(r)*L*gq,y-Math.cos(r)*L*gq,46*S,46*S,0,.7*a,{col:'#ffffff'});}
  if(out>0)once('so'+j,()=>{for(let q=0;q<14;q++){const d=(30+s.R()*220)*S;s.parts.push({x:x+Math.sin(r)*d,y:y-Math.cos(r)*d,vx:(s.R()*160-80)*S,vy:(-160+s.R()*120)*S,sz:(8+s.R()*8)*S,life:.3+s.R()*.3,age:0,kk:'pati1',r:0,col:j?'#cfd8ff':BL2});}});});}


const kirWhen=cls=>imp=>{try{slotCss();if(!(Number(imp?.damage)>0))return false;const el=document.querySelector('#viewRoot .story-battle .story-fighter.'+cls),id=el?.getAttribute('data-fighter-id');
 const c=window.pkFighterCard?pkFighterCard(el):id!=null&&typeof cardById==='function'?cardById(Number(id)):null;return !!c&&isKirito(c);}catch{return false;}};
PK.define({...mkDef(false),who:isKirito,action:'skill',cls:'uses-skill',total:TS.DUR+.1,when:kirWhen('uses-skill'),sfx:'assets/pk/kirito-stardust.mp3'+V});
PK.define({...mkDef(true),who:isKirito,action:'attack',cls:'attack-lunge',total:TA.DUR+.1,when:kirWhen('attack-lunge'),sfx:'assets/pk/kirito-epees.mp3'+V});

if(typeof rwAfterStrike==='function'){const base=rwAfterStrike;rwAfterStrike=function(actor){try{if(typeof storyImpact!=='undefined'&&storyImpact&&typeof rwOf==='function'&&rwOf(actor)==='kirito'&&storyImpact.kiritoFrom==null)storyImpact.kiritoFrom=Math.max(0,Math.min(30,Math.floor(Number(actor.kiritoStacks)||0)));}catch{}return base.apply(this,arguments);};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-kirito.js");}
/* pk-asuna.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=3011',D='assets/pk/img/asuna/',U=n=>D+n+'.webp'+V,ART=U('card');
const FXN=['burst','cbs_1','cbs_2','cbs_3','cbs_4','cbw_1','cbw_2','cbw_3','cbw_4','circle1','debri','flash','gbw_1','gbw_2','gbw_3','gbw_4','glow','glow_sphere','hit2_1','hit2_2','hit2_3','hline','hstreak',
 'part1','part2','part3','pati1','pillar','pillar_soft','shock_my_1','shock_my_2','shock_my_3','shock_spiky','slash1_1','slash1_2','slash1_3','streak_1','streak_2','streak_3','streak_4','sw2_3','up_ring2',
 'vbb_1','vbb_2','vbb_3','vbb_4','vbw_1','vbw_2','vbw_3','vbw_4','wisp_1','wisp_2','wisp_3','wisp_4'];
const CY='#5fe6ff',CY2='#c8f6ff',GD='#ffd77a',GN='#7dffb0',VI='#b05cff',T_IGN=1.05;
const isAsuna=c=>{try{return /^asuna/.test(String(c?.name||'').toLowerCase().replace(/[^a-z]/g,''));}catch{return false;}};
const isRw=u=>{try{return typeof rwOf==='function'&&rwOf(u)==='asuna';}catch{return false;}};
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const eio=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;};
function rng(sd){let seed=sd;return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const tr=s=>typeof yuroT==='function'?yuroT(s):s;
const sp=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
const ctr=r=>({x:r.x+r.w/2,y:r.y+r.h/2});


const U_TI=T_IGN+.05,U_TW=U_TI+.5,U_TC=U_TW+.35,U_TP=U_TC+.3,U_TH=U_TP+.12,U_TS=U_TH+1.0,U_DUR=5.3,U_SHORT=4.2;
const T_D=1.12,T_ARR=T_D+.16,HITS=[T_ARR+.1,T_ARR+.27,T_ARR+.44],T_LAST=HITS[2],T_RET=T_LAST+.45,P_SPLIT=2.6,P_DUR=5.8;
const STAB=[-1.2,-1.0,-1.42],T_B2=2.7,T_CAST=3.6,T_WRAP=T_CAST+.3,T_GLITCH=T_WRAP+.55;

let cssDone=false;
 
function own(sels){if(!sels.length)return '';const has=cls=>sels.map(a=>`html body .story-battle:has(.story-fighter.${cls}${a}):not(#_a):not(#_b)`).join(',');
 return sels.map(a=>`html body.asu-atk .story-battle .story-fighter.attack-lunge${a}:not(#_a)`).join(',')+'{animation:none!important}'
   
  +has('uses-skill')+`{--hit-moment:calc(${U_TH.toFixed(2)}s * var(--battle-time,1))!important}`
  +has('attack-lunge')+`{--hit-moment:calc(${T_LAST.toFixed(2)}s * var(--battle-time,1))!important;--enemy-fall:calc(${(T_LAST+.6).toFixed(2)}s * var(--battle-time,1))!important}`;}
function css(){if(cssDone)return;let ids=[];try{ids=(typeof cards!=='undefined'?cards:[]).filter(isAsuna).map(c=>String(c.id).replace(/[^0-9a-z_-]/gi,''));}catch{}if(!ids.length)return;cssDone=true;
 const s=document.createElement('style');s.id='pk-asuna-css';
 s.textContent='html body.asu-on .story-fighter.uses-skill:not(#_a)>button,html body.asu-on .story-fighter.attack-lunge:not(#_a)>button,html body.asu-on .story-fighter.is-hit:not(.counter-lunge):not(#_a)>button,html body.pk-on-asunalimit .story-fighter:not(#_a)>button,html body.pk-on-asunalimit .story-fighter:not(#_a){animation:none!important}'
  +own(ids.map(id=>`[data-fighter-id="${id}"]`))
  +'html body.asu-on .story-fighter.impact-hit:not(#_a),html body.asu-on .story-fighter.uses-skill:not(#_a){animation:none!important}'
  +'html body.asu-atk .story-battle .story-fighter:not(.uses-skill):not(.attack-lunge) .story-damage:not(.is-counter){opacity:0!important;animation:none!important}'
  +'body.asu-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';
 document.head.append(s);}
 
let slotKey=null;
function slotCss(){try{if(!window.pkSlots)return;const sl=pkSlots(isAsuna),key=sl.join('|');if(key===slotKey)return;slotKey=key;
 let st=document.getElementById('pk-asuna-slots');if(!st){st=document.createElement('style');st.id='pk-asuna-slots';document.head.append(st);}st.textContent=own(sl);}catch{}}
css();setTimeout(css,1500);setTimeout(css,5000);


function geo(k){const H=k.H,mir=k.mir,C=k.C0,Y=(y,h=0)=>mir?H-y-h:y,R=p=>({x:p.x-p.w/2,y:Y(p.y-p.h/2,p.h),w:p.w,h:p.h,el:p.el});
 const S=C.h/212,ASU=R(C),AC=ctr(ASU),EN=k.F0.map(R),ALL=(k.A||[]).map(R);return {S,mir,H,W:k.W,ASU,AC,EN,ALL};}
function tools(k,s){const g=k.f2,b2=k.b2,im=k.img,S=s.S;
 const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=im[U(n)];if(a<=0||!img||!img.width)return;if(h<0)h=w*img.height/img.width;const c=o.g||g;c.save();c.globalCompositeOperation=o.mode||'lighter';c.globalAlpha=Math.min(1,a);c.translate(x,y);c.rotate(rot);if(o.flip)c.scale(-1,1);c.drawImage(o.col?tint(img,o.col):img,-w*(o.ax??.5),-h*(o.ay??.5),w,h);c.restore();};
 const fb=(pre,n,f,x,y,w,h,rot=0,a=1,mode='lighter')=>{if(a<=0)return;const img=im[U(pre+'_'+(1+(((Math.floor(f)%n)+n)%n)))];if(!img||!img.width)return;g.save();g.globalCompositeOperation=mode;g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(img,-w/2,-h/2,w,h);g.restore();};
 const seq=(pre,n,x,y,w,rot,u,o={})=>{if(u<0||u>=1)return;spr(pre+'_'+(1+Math.min(n-1,Math.floor(u*n))),x,y,w,-1,rot,o.a??1,o);};
 const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
 const upright=(x,y,fn)=>{g.save();g.translate(x,y);if(s.mir)g.scale(1,-1);fn();g.restore();};
 const txtPop=(p,u,txt,size=32,col='#fff',rise=26)=>{if(!txt||u<0||u>1)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.8-.8*eo(u/.1):1;
  upright(p.x,p.y-rise*S*eo(u)*(s.mir?-1:1),()=>{g.scale(pop*S,pop*S);g.rotate(-.05);g.globalAlpha=a;g.font=`italic 900 ${size}px Impact, "Arial Black", sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*.22;g.strokeStyle='#000';g.strokeText(txt,0,0);g.fillStyle=col;g.fillText(txt,0,0);});};
 const chip=(p,u,txt,col=CY,end=99)=>{if(u<0||u>end)return;const a=sm(u/.2)*(1-sm((u-end+.3)/.3))*(1-sm((s.T-(s.DUR-.45))/.4)),dy=8*S*(1-eo(u/.25));
  upright(p.x,p.y+dy*(s.mir?-1:1),()=>{g.scale(S,S);g.globalAlpha=a;g.font='800 12px system-ui, sans-serif';const w=g.measureText(txt).width+26;g.fillStyle='rgba(3,10,16,.9)';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.roundRect(-w/2,-13,w,26,13);g.fill();g.stroke();g.fillStyle='#f0fbff';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,1);});};
  
 const banner=(u,title,sub,dur=1.1,col=CY)=>{if(u<0||u>dur)return;const W=k.W,tin=eio(u/.2),a=1-sm((u-dur+.25)/.25),bh=70,L=2600,sc=Math.max(W/1280,k.H/720);
  g.save(); g.setTransform(g.canvas.width/W,0,0,g.canvas.height/k.H,0,0);g.globalAlpha=a;g.translate(W/2,k.H*362/720);g.scale(sc,sc);g.rotate(-.104);g.beginPath();g.rect(-L/2,-bh/2,L*tin,bh);g.clip();
  g.fillStyle='rgba(3,9,15,.9)';g.fillRect(-L/2,-bh/2,L,bh);g.fillStyle=col;g.fillRect(-L/2,bh/2-3,L,3);g.fillStyle='rgba(240,250,255,.9)';g.fillRect(-L/2,-bh/2,L,1.5);
  const sub2=sub.split('').join(' ');g.font='700 11px system-ui, sans-serif';const sw=g.measureText(sub2).width;g.font='italic 900 34px "Arial Black", Impact, sans-serif';const tw=g.measureText(title).width;
  const fit=Math.min(1,(W*.92/sc)/Math.max(1,sw,tw));g.scale(fit,fit);
  g.textAlign='center';g.textBaseline='middle';g.shadowColor=col;g.shadowBlur=16;g.fillStyle='#fff';g.fillText(title,0,-7);
  g.shadowBlur=0;g.font='700 11px system-ui, sans-serif';g.fillStyle=CY2;g.fillText(sub2,0,20);g.restore();};
 const emit=(x,y,n,v0,up=1,col=null)=>{for(let i=0;i<n;i++){const an=s.R()*6.283,v=(v0*.3+s.R()*v0*.7)*S;s.parts.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v-up*(40+s.R()*120)*S,sz:(10+s.R()*16)*S,life:.35+s.R()*.45,age:0,kk:['part1','part2','part3','pati1'][Math.floor(s.R()*4)],r:s.R()*6,col});}};
 const drawParts=dt=>{s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*S*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const q=p.age/p.life,pc=p.col?(q<.3?'#ffffff':p.col):(q<.4?'#ffe0ff':'#c070ff');
  if(p.st){const vv=Math.hypot(p.vx,p.vy)/S;spr('hstreak',p.x,p.y,p.sz*(1+vv*.045),p.sz*.45,Math.atan2(p.vy,p.vx),1-q,{col:pc});}else spr(p.kk,p.x,p.y,p.sz,-1,p.r,1-q,{col:pc});return true;});};
 return {g,b2,spr,fb,seq,once,upright,txtPop,chip,banner,emit,drawParts};}
function dimLayer(k){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none';k.back.prepend(d);return d;}
function setDim(d,v){if(!d)return;d.style.backdropFilter=d.style.webkitBackdropFilter=v>0?`saturate(${(1-.4*v).toFixed(3)}) brightness(${(1-.38*v).toFixed(3)})`:'';d.style.background=`rgba(0,10,18,${(.32*v).toFixed(3)})`;}
const flashF=(f,rgb='225,250,255')=>f>0?`brightness(${(1+1.1*f).toFixed(2)}) saturate(${(1-.4*f).toFixed(2)}) drop-shadow(0 0 ${(14*f).toFixed(1)}px rgba(${rgb},${(.9*f).toFixed(2)}))`:undefined;
const bodyCls=(cls,ms)=>{const tok=(window.__asuTok=(window.__asuTok||0)+1);document.body.classList.add(...cls);setTimeout(()=>{if(window.__asuTok===tok)document.body.classList.remove(...cls);},ms);};
const fighterOf=r=>r?.el?.closest?.('.story-fighter');


const RUNES='ᛖᚲ ᚹᛁᚾᛞ ᛊᚨ ᚠᛁᚱᚱᚨ ᛟᛞᚨᛚ ᛗᛖᚱ ᛚᛁᚠ'.split(' ');
const ULTI={fx:[],images:[...FXN.map(U),ART],sfxGain:.95,
 setup(k){const imp=k.imp||{},G=geo(k),sf=imp.seaFirra||{};
   
  let ai=-1;if(sf.id!=null)ai=G.ALL.findIndex(r=>String(fighterOf(r)?.dataset.fighterId)===String(sf.id));if(ai<0&&Number.isInteger(sf.i))ai=sf.i<G.ALL.length?sf.i:-1;if(ai<0)ai=Math.max(0,G.ALL.findIndex(r=>r.el===k.C0.el));
  const spd=!!sf.spd;this._g={...G,ai,TA:G.ALL[ai]||G.ASU,amount:Number(sf.amount)||0,hp0:Number.isFinite(sf.hp0)?sf.hp0:null,max:Number(sf.max)||null,spd,DUR:spd?U_DUR:U_SHORT,T:0,done:new Set(),parts:[],last:0,R:rng(3),dim:dimLayer(k)};
  k.cutin({t0:.05,dur:T_IGN,col:'#ff4a1e',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:ART,pos:'50% 29%',z:1},{src:ART,pos:'50% 53%',z:1}],title:'SEA FIRRA',sub:tr('ULTI · ASUNA')});
  bodyCls(['asu-on','asu-intro'],(this._g.DUR+.4)*1000/sp());setTimeout(()=>document.body.classList.remove('asu-intro'),(T_IGN+.2)*1000/sp());
  const s=this._g;setTimeout(()=>{try{s.dim?.remove();}catch{}},(s.DUR+.6)*1000/sp());},
 frame(k,Tk){const s=this._g;if(!s)return;k.top(60);const T=Math.min(Tk,s.DUR),t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const S=s.S,H=s.H,my=s.mir?-1:1;
  const {g,spr,fb,seq,once,upright,txtPop,chip,emit,drawParts}=tools(k,s);const {ASU,AC,TA}=s,ALC=ctr(TA),SKY={x:ALC.x,y:TA.y-70*S};
  setDim(s.dim,sm((T-(T_IGN-.25))/.4)*(1-sm((T-(s.DUR-.5))/.45)));
  if(T<T_IGN-.18)return;
  
  {const zu=t-U_TH,z=1+.055*Math.sin(Math.PI*cl((zu+.12)/1.0))*(zu>-.12?1:0);if(z>1.0001)k.zoom(z,`${ALC.x.toFixed(0)}px ${(s.mir?H-ALC.y:ALC.y).toFixed(0)}px`);}
  
  {const hu=t-U_TP,r=k.A?.[s.ai];if(r&&hu>=0){const fl=.2*Math.max(0,1-hu/.5),sc=1+.05*Math.sin(Math.PI*cl(hu/.4));k.mv(r,{s:sc,f:flashF(fl,'170,255,230')});}}
  g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  
  const iu=t-U_TI,ia=sm(iu/.2)*(1-sm((t-U_TW-.25)/.3));
  if(iu>=0){
   if(iu<.45){spr('glow',AC.x,AC.y,320*S,360*S,0,(1-iu/.45)*.7,{col:CY});seq('shock_my',3,AC.x,AC.y,300*S,0,iu/.35,{col:CY2});}
   if(ia>0){const c={x:AC.x,y:ASU.y+ASU.h-4*S},r=130*S;g.save();g.translate(c.x,c.y);g.scale(1,.36);spr('circle1',0,0,r*2,r*2,t*.8,.9*ia,{col:CY});spr('circle1',0,0,r*1.6,r*1.6,-t*1.3,.6*ia,{col:GD});g.restore();spr('glow',c.x,c.y,r*2.4,r*.9,0,.4*ia,{col:CY});
    const rc={x:AC.x,y:AC.y-20*S},rr0=125*S;for(let i=0;i<16;i++){const rise=(t*.45+i/16)%1,an=i/16*6.283*3+t*2.4,rr=rr0*(.75+.25*(1-rise)),x=rc.x+Math.cos(an)*rr,y=rc.y+(110-rise*230)*S*my,front=(Math.sin(an)>0?1:.6)*Math.sin(Math.PI*rise);
     spr(i%4?'part'+(1+i%3):'pati1',x,y,(i%4?26:38)*front*S,-1,t*3+i,ia*front*(.8+.2*Math.sin(t*9+i)),{col:i%5?GD:'#ffffff'});spr('glow',x,y,60*S,60*S,0,.45*ia*front,{col:i%2?GD:CY});}
    const lc={x:AC.x,y:AC.y-10*S};g.save();g.font='bold 22px "Segoe UI Historic", "Segoe UI Symbol", "Noto Sans Runic", serif';g.textAlign='center';g.textBaseline='middle';
    RUNES.forEach((w,i)=>{const an=i/RUNES.length*6.283+t*.9,x=lc.x+Math.cos(an)*rr0,y=lc.y+Math.sin(an)*rr0*.42-10*S*Math.sin(t*3+i);g.save();g.translate(x,y);if(s.mir)g.scale(1,-1);g.rotate(an+1.57);g.scale(S,S);g.shadowColor='#ffb020';g.shadowBlur=12;g.fillStyle=GD;g.globalAlpha=ia*(.6+.4*Math.sin(an));g.fillText(w,0,0);g.restore();});g.restore();}
   fb('cbw',4,t*10,AC.x,ASU.y+ASU.h*.7,230*S,200*S,0,.32*ia);once('inc',()=>emit(AC.x,AC.y,12,260,.6,GD));}
  
  const wu=(t-U_TW)/.35;
  if(wu>=0&&wu<1.5){const pos=q=>{const p=eio(cl(q));return {x:lerp(AC.x+20*S,ALC.x,p),y:lerp(AC.y-40*S,SKY.y+6*S,p)-70*S*Math.sin(Math.PI*p)};};const fa=1-sm((wu-1)/.5),o=pos(wu);
   for(let q=8;q>=1;q--){const p=pos(wu-q*.06);if(wu-q*.06<0)continue;spr('glow',p.x,p.y,90*S*(1-q/10),90*S*(1-q/10),0,.5*(1-q/9)*fa,{col:CY});spr(q%2?'part2':'pati1',p.x+Math.sin(q*2.3)*10*S,p.y+Math.cos(q*1.7)*10*S,16*S,-1,t*4+q,.8*(1-q/9)*fa,{col:q%3?CY2:GD});}
   fb('cbw',4,wu*8,o.x,o.y,150*S,150*S,0,.45*fa);spr('glow',o.x,o.y,160*S,160*S,0,.8*fa,{col:CY});spr('glow_sphere',o.x,o.y,46*S,46*S,0,fa,{col:CY2});spr('glow',o.x,o.y,34*S,34*S,0,fa,{col:'#ffffff'});}
  
  const cu=t-U_TC,ca=sm(cu/.2)*(1-sm((t-U_TS)/.4));
  if(cu>=0){if(cu<.3)spr('flash',SKY.x,SKY.y,380*S*eo(cu/.3),150*S*eo(cu/.3),0,(1-cu/.3)*.6,{col:CY});
   g.save();g.translate(SKY.x,SKY.y);g.scale(1,.3);const sc=eo(cu/.3);spr('circle1',0,0,270*S*sc,270*S*sc,t*.9,ca,{col:CY});spr('circle1',0,0,200*S*sc,200*S*sc,-t*1.4,.7*ca,{col:GD});g.restore();spr('glow',SKY.x,SKY.y,320*S,90*S,0,.45*ca,{col:CY});}
  
  const pu=t-U_TP,pa=sm(pu/.1)*(1-sm((t-U_TS+.1)/.45));
  if(pu>=0&&pa>0){const grow=eo(pu/.12),bot=lerp(SKY.y,TA.y+TA.h,grow),hgt=bot-SKY.y,fade=1-.55*sm((pu-.25)/.35);
   spr('pillar_soft',ALC.x,bot,300*S,hgt+40*S,0,.3*pa*fade,{col:CY,ay:1});spr('pillar',ALC.x,bot,160*S,hgt+40*S,0,.4*pa*fade,{col:CY,ay:1});spr('pillar',ALC.x,bot,46*S,hgt+40*S,0,.4*pa*fade,{col:'#ffffff',ay:1});
   if(!s.drops){const R=rng(91);s.drops=Array.from({length:22},()=>({x:-.6+R()*1.2,y:R(),v:.25+R()*.2,r:R()*6,s:14+R()*12}));}
   s.drops.forEach((d,i)=>{const y=(d.y+t*d.v)%1;spr('wisp_'+(1+i%4),ALC.x+(d.x*170+Math.sin(t*2+i)*14)*S,SKY.y+y*(TA.h+120*S),d.s*S,-1,d.r+t,.8*pa*Math.sin(Math.PI*y),{col:i%3?'#ffffff':CY2});});
   [0,.33,.66].forEach(o=>{const v=(t*1.2+o)%1;spr('up_ring2',ALC.x,TA.y+TA.h-v*(TA.h+40*S),(200+40*v)*S,50*S,0,(1-v)*.6*pa,{col:GN});});}
  
  const hu=t-U_TH;
  if(hu>=0){once('heal',()=>{k.shake(Tk,.3,5);emit(ALC.x,ALC.y,22,360,.8,CY);emit(ALC.x,ALC.y,10,260,.8,GN);});
   const kq=eo(hu/.5),fa=1-sm((hu-.1)/.55);
   if(hu<.08){g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(200,250,255,${.14*(1-hu/.08)})`;g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore();}
   spr('glow',ALC.x,ALC.y,460*S*kq,460*S*kq,0,.45*fa,{col:CY});spr('shock_spiky',ALC.x,ALC.y,(150+520*kq)*S,(150+520*kq)*S,0,(1-kq)*.45,{col:CY2});
   g.save();g.translate(ALC.x,TA.y+TA.h-4*S);g.scale(1,.3);spr('sw2_3',0,0,(140+460*kq)*S,(140+460*kq)*S,0,(1-kq)*.9,{col:CY2});g.restore();
   const ra=sm(hu/.15)*(1-sm((t-(s.DUR-.6))/.4))*(.75+.25*Math.sin(t*6));g.save();g.globalAlpha=ra;g.beginPath();g.roundRect(TA.x-5*S,TA.y-5*S,TA.w+10*S,TA.h+10*S,10*S);g.shadowColor=GN;g.shadowBlur=20*S;g.strokeStyle='rgba(160,255,200,.95)';g.lineWidth=2.5*S;g.stroke();g.restore();
   txtPop({x:ALC.x,y:TA.y+50*S},(hu-.04)/1.35,s.amount>0?'+'+s.amount+' PV':'',46,GN);
   
   if(s.hp0!=null&&s.max>0){const a=sm(hu/.15)*(1-sm((t-(s.DUR-.45))/.4)),u=cl((hu-.1)/.6),hp=Math.round(s.hp0+s.amount*eo(u)),mx=s.max;
    upright(TA.x+TA.w/2,TA.y+TA.h+(8+11)*S*my,()=>{g.scale(S,S);g.globalAlpha=a;const w=TA.w/S-8,x=-w/2,y=-11;g.fillStyle='rgba(2,10,14,.92)';g.beginPath();g.roundRect(x-4,y-3,w+8,26,7);g.fill();g.strokeStyle='rgba(125,255,176,.6)';g.lineWidth=1.5;g.stroke();
     g.fillStyle='rgba(255,255,255,.08)';g.fillRect(x,y,w,7);g.fillStyle='#2fbf6b';g.fillRect(x,y,w*s.hp0/mx,7);g.shadowColor=GN;g.shadowBlur=10;g.fillStyle=GN;g.fillRect(x+w*s.hp0/mx,y,w*(hp-s.hp0)/mx,7);g.shadowBlur=0;
     if(u>0&&u<1){g.fillStyle='#ffffff';g.fillRect(x+w*hp/mx-2,y-1,3,9);}g.font='800 10px system-ui, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#eafff2';g.fillText(hp+' / '+mx+' PV',0,y+16);});}
   chip({x:ALC.x,y:TA.y+TA.h+52*S*my},hu-.3,tr('SOIN · 20 % DES PV MAX'),GN,U_TS-U_TH-.05);}
  
  const su=t-U_TS;
  if(s.spd&&su>=0){const sa=sm(su/.2)*(1-sm((t-(s.DUR-.5))/.4));
   for(let j=0;j<8;j++){const side=j%2?1:-1,v=((t*1.6+j/8)%1),x=ALC.x+side*(TA.w/2+(6+(j%4)*3)*S);spr('hstreak',x,TA.y+TA.h-v*(TA.h+30*S),(60+30*(1-v))*S,8*S,-Math.PI/2,(1-v)*.9*sa,{col:j%3?CY:'#ffffff'});}
   if(su<.45)spr('glow',ALC.x,ALC.y,260*S,300*S,0,(1-su/.45)*.4,{col:CY});once('spd',()=>emit(ALC.x,TA.y+TA.h,10,240,1.4,CY2));
   chip({x:ALC.x,y:TA.y+TA.h+52*S*my},su-.05,tr('+10 % VITESSE · 1er ULTI'),CY);}
  if(su>=0)chip({x:AC.x,y:ASU.y+ASU.h+22*S*my},su-.3,tr('RECHARGE · 3 TOURS'),GD);
  drawParts(dt);g.restore();}
};


const DOTN=b=>b?'BRÛLURE':'SAIGNEMENT',DOTC=b=>b?'#ff7a3a':'#ff3a5a';
const PASSIF={fx:[],images:FXN.map(U),sfxGain:.95,
 setup(k){const imp=k.imp||{},G=geo(k),limit=this.action==='asunalimit',ti=Math.max(0,Math.min(G.EN.length-1,k.ti|0));
  const st=imp.asunaStab&&Array.isArray(imp.asunaStab.before)?imp.asunaStab:null,deb=st?st.before.map(x=>[tr(DOTN(x.b)),x.t,DOTC(x.b)]):[];
  const tot=Math.max(0,Math.round(Number(imp.damage)||0)),d1=Math.round(tot/3),dmg=[d1,d1,Math.max(0,tot-2*d1)];
  const att=Number.isInteger(imp.att)&&G.EN[imp.att]?imp.att:Math.min(2,G.EN.length-1);
  this._g={...G,limit,ti,TG:G.EN[ti],deb,dmg,att,off:limit?P_SPLIT:0,DUR:limit?P_DUR:P_SPLIT,T:0,done:new Set(),parts:[],last:0,R:rng(5),dim:dimLayer(k)};
  if(!limit)bodyCls(['asu-on','asu-atk'],(P_SPLIT+.4)*1000/sp());
  const s=this._g;setTimeout(()=>{try{s.dim?.remove();}catch{}},(s.DUR-s.off+.6)*1000/sp());},
 frame(k,T0){const s=this._g;if(!s)return;k.top(60);const T=Math.min(T0+s.off,s.DUR),t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const S=s.S,H=s.H,my=s.mir?-1:1;
  const {g,b2,spr,fb,seq,once,upright,txtPop,chip,banner,emit,drawParts}=tools(k,s);const {ASU,AC,TG,EN}=s,TP=ctr(TG);
  setDim(s.dim,(s.off?1:sm(T/.4))*(1-sm((T-(s.DUR-.5))/.45)));
  if(!s.limit){
   
   const POS={x:TP.x+30*S,y:TP.y+178*S};
   const apos=tt=>{let last=-9;HITS.forEach(h=>{if(tt>=h)last=h;});const du=eio((tt-T_D)/(T_ARR-T_D)),bu=eio((tt-T_RET)/.3),hk=last>0?Math.sin(Math.PI*cl((tt-last)/.14)):0;
    let x=lerp(AC.x,POS.x,du),y=lerp(AC.y,POS.y,du)-30*S*hk,rot=.1*du-.05*hk,sc=lerp(1,.8,du);x=lerp(x,AC.x,bu);y=lerp(y,AC.y,bu);rot*=1-bu;sc=lerp(sc,1,bu);return {x,y,rot,sc};};
   const p=apos(t);k.mv(k.C0,{x:p.x-AC.x+.001,y:(p.y-AC.y)*my+.001,s:p.sc,r:p.rot*57.2958*my||.001});
   let hu=-1;HITS.forEach(h=>{if(t>=h)hu=t-h;});
   {const f=k.F0[s.ti];if(f&&hu>=0){const kb=Math.sin(Math.PI*cl(hu/.35))*(1-cl(hu/.35)),fl=Math.max(0,1-hu/.18);k.mv(f,{y:-20*S*kb*my+.001,r:-.05*kb*57.2958*my||.001,f:flashF(fl)});}}
   
   const moving=(t>T_D&&t<T_ARR+.05)||(t>T_RET&&t<T_RET+.3);
   b2.save();if(s.mir){b2.translate(0,H);b2.scale(1,-1);}
   if(moving)for(let j=3;j>=1;j--){const q=apos(t-j*.025),w=ASU.w*q.sc,h=ASU.h*q.sc;b2.save();b2.globalAlpha=.25/j;b2.translate(q.x,q.y);b2.rotate(q.rot);b2.fillStyle='rgb(255,235,200)';b2.shadowColor='rgba(255,225,170,.9)';b2.shadowBlur=14*S;b2.beginPath();b2.roundRect(-w/2,-h/2,w,h+22*S*q.sc,8*S);b2.fill();b2.restore();}
   b2.restore();
   g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
   banner(t-.05,tr('MAÎTRISE DE LA RAPIÈRE'),tr('PASSIF · CHAQUE COUP DE RAPIÈRE PROLONGE DE 1 TOUR LES MALUS DE LA CIBLE'),1.0);
   
   const da=sm((t-.3)/.3)*(1-sm((t-T_B2+.1)/.3));
   if(da>0&&s.deb.length){let n=0,since=9;HITS.forEach(h=>{if(t>=h){n++;since=t-h;}});
    s.deb.forEach(([name,d,col],i)=>{const kq=n?Math.max(0,1-since/.22):0,txt=name+' · '+(d+n)+' T',x=Math.max(60*S,TG.x-78*S),y=TG.y+(40+i*32)*S*(s.mir?1:1),pop=1+.35*kq;
     upright(x,y,()=>{g.scale(S*pop,S*pop);g.globalAlpha=da;g.font='800 12px system-ui, sans-serif';const w=g.measureText(txt).width+24;g.fillStyle='rgba(10,4,6,.9)';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.roundRect(-w/2,-12,w,24,12);g.fill();g.stroke();g.fillStyle=kq>0?'#ffffff':'#ffeef0';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,1);});
     if(n){g.save();g.font='800 12px system-ui, sans-serif';const w=(g.measureText(txt).width+24)*S;g.restore();txtPop({x:x-w/2-26*S,y},since/.5,'+1 T',18,GD,12);}});}
   
   const du=(t-T_D)/(T_ARR-T_D);
   if(du>=0&&du<1.6){const ang=Math.atan2(POS.y-AC.y,POS.x-AC.x),pp=eio(Math.min(1,du)),x=lerp(AC.x,POS.x,pp),y=lerp(AC.y,POS.y,pp),fa=1-sm((du-.9)/.7);
    fb('gbw',4,du*8,x-Math.cos(ang)*70*S,y-Math.sin(ang)*70*S,220*S,120*S,ang-1.57,.5*fa);fb('cbs',4,du*10,x-Math.cos(ang)*110*S,y-Math.sin(ang)*110*S,300*S,90*S,ang,.8*fa);
    spr('streak_2',x-Math.cos(ang)*90*S,y-Math.sin(ang)*90*S,260*S,26*S,ang,.9*fa,{col:'#fff1cc'});spr('glow',x,y,200*S,200*S,0,.6*fa,{col:GD});once('dash',()=>emit(AC.x,AC.y,10,300,.3,GD));}
   
   HITS.forEach((h,i)=>{const u=t-h,ang=STAB[i];
    if(u>=0&&u<.28){const kq=u/.28,tip={x:TP.x-Math.cos(ang+3.14)*10*S,y:TP.y-Math.sin(ang+3.14)*10*S};
     spr('slash1_'+(1+i),tip.x,tip.y+30*S,440*S*(.5+.7*eo(kq)),34*S,ang,1-kq,{col:'#ffffff'});spr('streak_'+(1+i),tip.x,tip.y+30*S,520*S,14*S,ang,(1-kq)*.9,{col:GD});
     spr('burst',TP.x+(i-1)*18*S,TP.y+(-10+i*12)*S,150*S*(.6+.6*eo(kq)),150*S*(.6+.6*eo(kq)),u*6,1-kq,{col:'#fff4d8'});seq('hit2',3,TP.x+(i-1)*18*S,TP.y+(-10+i*12)*S,150*S,ang,kq/.6,{col:'#ffffff'});}
    if(u>=0){once('st'+i,()=>{k.shake(T0,.3,6+i*2);for(let q=0;q<8;q++){const an=ang+3.14+(s.R()-.5)*1.2,v=(260+s.R()*380)*S;s.parts.push({x:TP.x,y:TP.y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,sz:(8+s.R()*8)*S,life:.25+s.R()*.2,age:0,kk:'pati1',st:true,r:0,col:q%3?'#fff4dc':GD});}});
     txtPop({x:TP.x+50*S*(i-1),y:TG.y+(46+i*16)*S},(u-.02)/.8,s.dmg[i]>0?'-'+s.dmg[i]:'',26,'#ffffff',18);}});
   chip({x:TP.x,y:TG.y+TG.h+22*S*my},t-T_LAST-.2,s.deb.length?tr('3 COUPS · MALUS +3 TOURS'):tr('3 ESTOCS · 33 % ATK CHACUN'),GD,T_B2-T_LAST-.2);
   drawParts(dt);g.restore();return;}
  
  const src=EN[s.att],sc0=src?ctr(src):{x:AC.x,y:AC.y-300*S};
  {const f=k.F0[s.att],u=t-T_CAST+.25;if(f&&u>=0&&u<.5)k.mv(f,{y:18*S*Math.sin(Math.PI*u/.5)*my+.001});}
  const gu=t-T_GLITCH;
  if(gu>=0&&gu<.45){const kq=1-gu/.45,R=rng(300+Math.floor(t*30));k.mv(k.C0,{x:(R()<.5?(R()*36-18)*kq:0)+.001,f:`drop-shadow(${(-6*kq).toFixed(1)}px 0 0 rgba(90,230,255,.8)) drop-shadow(${(6*kq).toFixed(1)}px 0 0 rgba(180,90,255,.8)) brightness(${(1+.5*kq).toFixed(2)})`});}
  g.save();if(s.mir){g.translate(0,H);g.scale(1,-1);}
  banner(t-T_B2,tr('DÉPASSEMENT DES LIMITES DU SYSTÈME'),tr('PASSIF · ASUNA EST INSENSIBLE À TOUS LES MALUS ET EFFETS NÉGATIFS'),.95,'#b8a0ff');
  const cu=(t-T_CAST)/.3;
  if(cu>=0&&cu<1){const p=eio(cu),x=lerp(sc0.x,AC.x,p),y=lerp(sc0.y,AC.y-20*S,p),a2=Math.atan2(AC.y-sc0.y,AC.x-sc0.x);fb('vbb',4,cu*8,x-Math.cos(a2)*40*S,y-Math.sin(a2)*40*S,220*S,80*S,a2,.9);spr('glow',x,y,130*S,130*S,0,.9,{col:VI});spr('glow_sphere',x,y,54*S,54*S,0,1,{col:VI});}
  if(src)chip({x:sc0.x,y:src.y+src.h+22*S*my},(t-T_CAST)+.1,tr('MALUS BLOQUÉ'),VI,1.0);
  const wu=t-T_WRAP;
  if(wu>=0&&gu<.15){const wa=sm(wu/.15)*(1-sm(gu/.15));fb('vbw',4,t*12,AC.x,AC.y-10*S,250*S,300*S,0,.42*wa);fb('vbw',4,t*12+2,AC.x,AC.y+30*S,220*S,240*S,3.14,.3*wa);
   g.save();g.translate(AC.x,AC.y);g.scale(1,.45);spr('circle1',0,0,230*S,230*S,t*3,.7*wa,{col:VI});g.restore();g.save();g.translate(AC.x,AC.y+60*S);g.scale(1,.45);spr('circle1',0,0,200*S,200*S,-t*3,.6*wa,{col:VI});g.restore();}
  if(gu>=0){once('glitch',()=>{k.shake(T0,.3,7);for(let q=0;q<22;q++){const an=s.R()*6.283,v=(140+s.R()*300)*S;s.parts.push({x:AC.x+(s.R()*100-50)*S,y:AC.y+(s.R()*140-70)*S,vx:Math.cos(an)*v,vy:Math.sin(an)*v,sz:(10+s.R()*12)*S,life:.35+s.R()*.35,age:0,kk:'debri',r:s.R()*6,col:q%2?VI:'#c8f6ff'});}});
   if(gu<.5)for(let j=0;j<5;j++){const y=ASU.y+((gu*2.6+j*.21)%1)*ASU.h;spr('hline',AC.x,y,260*S,6*S,0,(1-gu/.5)*.9,{col:j%2?CY:'#ffffff'});}
   if(gu<.3)spr('flash',AC.x,AC.y,320*S*eo(gu/.3),320*S*eo(gu/.3),0,(1-gu/.3)*.45,{col:CY2});
   txtPop({x:AC.x,y:ASU.y+60*S},(gu-.08)/1.1,tr('IMMUNISÉE'),32,'#ffffff');chip({x:AC.x,y:ASU.y+ASU.h+22*S*my},gu-.2,tr('INSENSIBLE AUX MALUS'),CY);}
  drawParts(dt);g.restore();}
};
const casterIs=cls=>imp=>{try{slotCss();const el=document.querySelector('#viewRoot .story-battle .story-fighter.'+cls),id=el?.getAttribute('data-fighter-id');const c=window.pkFighterCard?pkFighterCard(el):id!=null&&typeof cardById==='function'?cardById(Number(id)):null;return !!c&&isAsuna(c);}catch{return false;}};
PK.define({...ULTI,who:isAsuna,action:'skill',cls:'uses-skill',total:imp=>(imp?.seaFirra?.spd?U_DUR:U_SHORT)+.1,when:imp=>!!imp?.seaFirra&&casterIs('uses-skill')(imp),sfx:'assets/pk/asuna-seafirra.mp3'+V});
PK.define({...PASSIF,who:isAsuna,action:'attack',cls:'attack-lunge',total:P_SPLIT+.1,when:imp=>Number(imp?.damage)>0&&casterIs('attack-lunge')(imp),sfx:'assets/pk/asuna-passifs.mp3'+V});
PK.define({...PASSIF,who:isAsuna,action:'asunalimit',cls:'attack-lunge',total:P_DUR-P_SPLIT+.1,sfx:'assets/pk/asuna-limites.mp3'+V});


const story=()=>{try{return state?.story?.battle||null;}catch{return null;}};
const lastHit=new WeakMap();
if(typeof damageTaken==='function'){const base=damageTaken;damageTaken=function(target,raw,attacker){try{const b=story();if(b&&target&&b.players?.includes(target)&&isRw(target)){const i=b.enemies.indexOf(attacker);if(i>=0)lastHit.set(target,i);}}catch{}return base.apply(this,arguments);};}
if(typeof rwSweep==='function'){const base=rwSweep;rwSweep=function(teams){const ev=base.apply(this,arguments);try{const b=story();if(b&&Array.isArray(ev)&&typeof storyImpact!=='undefined'&&storyImpact)for(const x of ev)if(x&&x.key==='asuna'&&b.players.includes(x.unit)){const q=storyImpact.asuQ||(storyImpact.asuQ=[]);if(!q.some(e=>e.u===x.unit))q.push({u:x.unit,att:lastHit.get(x.unit)});}}catch{}return ev;};}
const CHAIN=['legendNext','juliusNext','bungeeNext','hisokaReveal','lelouchNext','escQ','escNext','royQ','royNext','ishQ','ishNext'];
if(typeof finishStoryAnimation==='function'){const base=finishStoryAnimation;finishStoryAnimation=function(){try{const imp=typeof storyImpact!=='undefined'?storyImpact:null;
 if(imp&&Array.isArray(imp.asuQ)){const Q=imp.asuQ.filter(e=>e.u&&e.u.hp>0).map(e=>({action:'asunalimit',player:e.u.cardId,att:Number.isInteger(e.att)?e.att:undefined,targetIndex:Number.isInteger(e.att)?e.att:undefined}));delete imp.asuQ;if(Q.length)imp.asuNext=Q;}
 const L=imp&&Array.isArray(imp.asuNext)?imp.asuNext[0]:null;
 if(L){const rest=imp.asuNext.slice(1);delete imp.asuNext;if(!state.story.battle?.result&&!(typeof reducedMotion==='function'&&reducedMotion())){const B=state.story.battle,nxt={...L,damage:0,counter:0,oldPlayerHp:B?.players?.find(x=>x.cardId===L.player)?.hp,oldEnemyHp:Number.isInteger(L.targetIndex)?B?.enemies?.[L.targetIndex]?.hp:undefined};const ms=window.pkMs?.(nxt);
  if(ms){for(const key of CHAIN)if(imp[key])nxt[key]=imp[key];if(rest.length)nxt.asuNext=rest;storyImpact=nxt;storyAnimating=true;storyFlash='';if(view==='combat')renderCombat();(typeof storyActDelay==='function'?storyActDelay:storyDelay)(ms,finishStoryAnimation);return;}}}}catch(e){console.warn('[pk] asuna',e);}
 return base.apply(this,arguments);};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-asuna.js");}
/* pk-roy.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(() => {
  const V = "?v=3011",
    D = "assets/pk/img/roy/",
    U = (n) => D + n + ".webp" + V;
  const isRoyName = (c) => {
    try {
      const n = String(c?.name || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");
      if (n !== "roymustang") return false;
      const r = String(c?.rarityOverride || c?.rarity || "");
      return !r || r === "Secret";
    } catch {
      return false;
    }
  };
  
  window.royFighterHTML = (unit) => (unit && unit.royEmbrase === true && unit.hp > 0 ? '<span class="time-frozen-badge roy-embrase-badge">🔥 EMBRASÉ</span>' : "");
  (() => {
    const id = "pk-roy-css";
    if (document.getElementById(id)) return;
    const s = document.createElement("style");
    s.id = id;
    s.textContent =
      ".roy-embrase-badge{background:linear-gradient(90deg,#3a0d00,#a8320a)!important;border-color:#ffb15a!important;color:#ffe9c8!important;box-shadow:0 0 10px rgba(255,120,30,.55)}" +
      "body.pk-on-royboom .story-fighter.attack-lunge:not(#_a),body.pk-on-royboom .story-fighter.attack-lunge:not(#_a)>button{animation:none!important}" +
      "body.roy-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}";
    document.head.append(s);
  })();
  if (!window.PK) return;
  const FXN = [
    ...Array.from({ length: 14 }, (_, i) => "ex_" + (i + 1)),
    ...Array.from({ length: 8 }, (_, i) => "bo_" + (i + 1)),
    ...Array.from({ length: 8 }, (_, i) => "jg_" + (i + 1)),
    "zz_1", "zz_2", "zz_3", "crack", "fire2", "fire4", "fire8", "fire9", "fire10", "flare", "shine", "flash", "smoke", "boom", "ember", "dot",
  ];
  
  const T_SNAP = 0.9,
    T_RUN = 1.0,
    T_HIT = 1.45,
    DUR = 3.1,
    B_DUR = 2.0,
    T_CH = T_HIT + 0.85;
  const rnd = (a, b) => a + Math.random() * (b - a),
    c01 = (v) => Math.max(0, Math.min(1, v)),
    sm = (v) => {
      v = c01(v);
      return v * v * (3 - 2 * v);
    },
    eo = (v) => 1 - Math.pow(1 - c01(v), 3);
  const TC = new Map();
  function tint(img, col) {
    const k = img.src + col;
    let c = TC.get(k);
    if (c) return c;
    c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const x = c.getContext("2d");
    x.drawImage(img, 0, 0);
    x.globalCompositeOperation = "source-in";
    x.fillStyle = col;
    x.fillRect(0, 0, c.width, c.height);
    TC.set(k, c);
    return c;
  }
  const casterIsRoy = (cls) => (imp) => {
    try {
      const el = document.querySelector("#viewRoot .story-battle .story-fighter." + cls),
        id = el?.getAttribute("data-fighter-id");
      const c = window.pkFighterCard ? pkFighterCard(el) : id != null && typeof cardById === "function" ? cardById(Number(id)) : null;
      if (c) return isRoyName(c);
      const u = imp && typeof imp === "object" ? imp : null;
      return !!(u && u.royCaster);
    } catch {
      return false;
    }
  };
  
  function kit(k, s) {
    const im = k.img,
      S = k.C0 ? k.C0.h / 198 : 1;
    const spr = (n, x, y, w, h, rot = 0, a = 1, o = {}) => {
      const img = im[U(n)];
      if (a <= 0 || !img || !img.width) return;
      if (h < 0) h = (w * img.height) / img.width;
      const G = o.g || k.f2;
      G.save();
      G.globalCompositeOperation = o.mode || "lighter";
      G.globalAlpha = Math.min(1, a);
      G.translate(x, y);
      G.rotate(rot);
      if (o.flip) G.scale(-1, 1);
      G.drawImage(o.col ? tint(img, o.col) : img, -w * (o.ax ?? 0.5), -h * (o.ay ?? 0.5), w, h);
      G.restore();
    };
    const flip = (pre, n, u, len, x, y, w, rot = 0, a = 1, o = {}) => {
      if (u < 0 || u >= len) return;
      const i = Math.min(n - 1, Math.floor((u / len) * n));
      spr(pre + (i + 1), x, y, w, o.h ?? w, rot, a, o);
    };
    const once = (key, fn) => {
      if (!s.done.has(key)) {
        s.done.add(key);
        fn();
      }
    };
    const emit = (x, y, n, sp, up = 1, col) => {
      for (let i = 0; i < n; i++) {
        const a = rnd(0, 6.283),
          v = rnd(sp * 0.3, sp) * S;
        s.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - up * rnd(40, 160) * S, sz: rnd(6, 16) * S, life: rnd(0.35, 0.9), age: 0, k: i % 3 ? "dot" : "ember", r: rnd(0, 6), col });
      }
    };
    const parts = (dt) => {
      s.parts = s.parts.filter((p) => {
        p.age += dt;
        if (p.age > p.life) return false;
        p.vy -= 90 * S * dt;
        p.vx *= 0.97;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const q = p.age / p.life;
        spr(p.k, p.x, p.y, p.k === "ember" ? p.sz * 2 : p.sz, -1, p.k === "ember" ? Math.atan2(p.vy, p.vx) : p.r, 1 - q, { col: p.col || (q < 0.35 ? "#fff1b0" : "#ff8a1a") });
        return true;
      });
    };
    
    const boom = (X, Y, hu, Z, key, big = true) => {
      if (hu < 0) return;
      once("b" + key, () => emit(X, Y, big ? 46 : 22, big ? 620 : 380, 1));
      const kk = eo(hu / 0.35),
        fa = 1 - sm((hu - 0.35) / 0.9);
      const z = Z * S;
      spr("flash", X, Y, z * 4.2 * kk, z * 4.2 * kk, 0, fa * 0.85, { col: "#ffb347" });
      flip("ex_", 14, hu, 0.95, X, Y - z * 0.1, z * 2.6, 0, 1);
      flip("bo_", 8, hu - 0.05, 0.75, X, Y + z * 0.15, z * 2.2, 0, 0.95);
      const blob = (n, dx, dy, w, r, d, col) => {
        const v = hu - d;
        if (v < 0) return;
        const q = eo(v / 0.45),
          ff = 1 - sm((v - 0.3) / 0.8);
        spr(n, X + dx * z, Y + dy * z - v * 40 * S, w * z * (0.4 + 0.8 * q), -1, r + v * 0.6, ff, { col });
      };
      blob("fire9", 0, -0.05, 1.9, 0, 0, "#fff0a0");
      blob("fire8", -0.35, 0.05, 1.5, -0.5, 0.04, "#ffb63a");
      blob("fire9", 0.4, 0.1, 1.5, 2.2, 0.07, "#ff8a1a");
      blob("fire10", 0.1, -0.35, 1.2, 0.2, 0.1, "#ffd060");
      if (big) {
        blob("fire8", 0.55, -0.3, 1.2, 1.4, 0.12, "#ff6a10");
        blob("fire9", -0.6, -0.25, 1.2, -1.8, 0.15, "#ffa030");
      }
      spr("shine", X, Y, z * 3.2 * kk, z * 3.2 * kk, hu * 0.8, (1 - sm(hu / 0.35)) * 0.9, { col: "#ffe6a0" });
      spr("crack", X, Y + z * 0.55, z * 2.4, z * 1.1, 0, sm(hu / 0.1) * (1 - sm((hu - 1.2) / 0.6)) * 0.9, { mode: "source-over" });
      spr("smoke", X - z * 0.3, Y - z * 0.4 - hu * 30 * S, z * 2.4 * kk, -1, hu * 0.3, sm((hu - 0.3) / 0.4) * (1 - sm((hu - 0.9) / 0.6)) * 0.55, { col: "#2b1408", mode: "source-over" });
      spr("boom", X + z * 0.35, Y - z * 0.3 - hu * 26 * S, z * 1.8 * kk, -1, -hu * 0.3, sm((hu - 0.35) / 0.4) * (1 - sm((hu - 1.0) / 0.5)) * 0.5, { col: "#3a1a0a", mode: "source-over" });
    };
    
    const scorch = (f, hu, amp = 12) => {
      if (hu < 0 || !f) return;
      const hit = Math.max(0, 1 - hu / 0.5),
        j = hit * amp * S,
        glow = Math.max(hit, 0.25 + 0.1 * Math.sin(hu * 20));
      k.mv(f, { x: j ? rnd(-j, j) : 0, y: j ? rnd(-j, j) : 0, f: `sepia(${(0.8 * glow).toFixed(2)}) saturate(${(1 + 3 * glow).toFixed(2)}) hue-rotate(${(-15 * glow).toFixed(0)}deg) brightness(${(1 + 0.3 * hit).toFixed(2)})` });
    };
    const burnOn = (f, T, from, to) => {
      const b = sm((T - from) / 0.25) * (1 - sm((T - (to - 0.35)) / 0.35));
      if (b <= 0) return;
      const fb = f.y + f.h / 2;
      [-0.32, 0, 0.32].forEach((dx, i) => {
        const n = ["fire10", "fire4", "fire2"][(Math.floor(T * 12) + i) % 3];
        spr(n, f.x + dx * f.w, fb - f.h * 0.12, f.w * (i === 1 ? 0.6 : 0.45), -1, 0, b * 0.9, { ay: 0.9, col: i === 1 ? "#ffcf55" : "#ff7a1a", flip: (Math.floor(T * 7) + i) % 2 === 1 });
      });
      if (T > s.nextP) {
        s.nextP = T + 0.05;
        emit(f.x + rnd(-0.4, 0.4) * f.w, fb - f.h * 0.2, 1, 60, 1);
      }
    };
    return { S, spr, flip, once, emit, parts, boom, scorch, burnOn };
  }
  const dimAll = (k, keep, T, a0, a1, amt = 0.5) => {
    const dim = (1 - sm((T - a1) / 0.4)) * sm((T - a0) / 0.18);
    if (dim <= 0) return;
    const g = k.f2,
      W = k.W,
      H = k.H;
    g.save();
    g.beginPath();
    g.rect(0, 0, W, H);
    for (const r of keep) if (r) g.rect(r.x + r.w / 2, r.y - r.h / 2, -r.w, r.h);
    g.fillStyle = `rgba(10,3,0,${amt * dim})`;
    g.fill("evenodd");
    g.restore();
  };

  function chainFrame(k, T, s) {
      const
        C = k.C0,
        F = k.F0,
        src = F[s.ti];
      if (!src) return;
      k.top(60);
      const t = kit(k, s),
        S = t.S,
        dt = Math.max(0, Math.min(0.05, T - s.last));
      s.last = T;
      dimAll(k, [C, ...s.hits.map((i) => F[i])], T, 0, B_DUR - 0.45, 0.45);
      
      if (C && T < 0.5) {
        const dir = src.x >= C.x ? 1 : -1,
          up = k.mir ? 1 : -1,
          hx = C.x + dir * C.w * 0.28,
          hy = C.y + up * C.h * 0.36,
          fa = 1 - sm(T / 0.45);
        t.spr("flare", hx, hy, 150 * S * eo(T / 0.1), -1, T * 2, fa, { col: "#fff0c0" });
        t.spr("shine", hx, hy, 180 * S * eo(T / 0.1), -1, T * 3, fa * 0.8, { col: "#ffd27a" });
      }
      
      t.boom(src.x, src.y, T - 0.05, 135, "src", true);
      t.scorch(src, T - 0.05, 14);
      
      let j = 0;
      for (const i of s.hits) {
        if (i === s.ti) continue;
        const f = F[i],
          d = 0.35 + 0.14 * j++;
        const u = (T - (d - 0.25)) / 0.25;
        if (u >= 0 && u <= 1.3) {
          const p = eo(Math.min(1, u)),
            px = src.x + (f.x - src.x) * p,
            py = src.y + (f.y - src.y) * p,
            ang = Math.atan2(f.y - src.y, f.x - src.x),
            L = Math.hypot(f.x - src.x, f.y - src.y) * p,
            fa = 1 - sm((u - 1) / 0.3);
          t.flip("jg_", 8, (T * 2) % 0.4, 0.4, (src.x + px) / 2, (src.y + py) / 2, Math.max(10, L), ang + Math.PI, fa, { h: 40 * S });
          t.spr("flash", px, py, 110 * S, 110 * S, 0, fa, { col: "#ffb347" });
        }
        t.boom(f.x, f.y, T - d, 95, "h" + i, false);
        t.scorch(f, T - d, 10);
      }
      t.parts(dt);
      if (T < 0.16) {
        const g = k.f2;
        g.save();
        g.globalCompositeOperation = "lighter";
        g.fillStyle = `rgba(255,210,120,${(0.5 * (1 - T / 0.16)).toFixed(3)})`;
        g.fillRect(0, 0, k.W, k.H);
        g.restore();
      }
  }
  const chainSetup = (k, ti0, hits0, t0) => {
    const F = k.F0;
    let ti = Number.isInteger(ti0) && F[ti0] ? ti0 : k.ti;
    if (!F[ti]) ti = F.findIndex(Boolean);
    const hits = Array.isArray(hits0) && hits0.length ? hits0.filter((i) => F[i]) : F.map((_, i) => i);
    k.shake(t0 + 0.05, 0.4, 18);
    hits.forEach((i, j) => i !== ti && k.shake(t0 + 0.42 + 0.14 * j, 0.25, 10));
    return { ti, hits, parts: [], done: new Set(), nextP: 0, last: 0 };
  };
  
  PK.define({
    who: isRoyName,
    action: "skill",
    cls: "uses-skill",
    total: (imp) => (Array.isArray(imp?.royQ) && imp.royQ.length ? T_CH + B_DUR : DUR) + 0.1,
    fx: [],
    images: FXN.map(U),
    when: casterIsRoy("uses-skill"),
    sfx: "assets/pk/roy-flammes.mp3" + V,
    sfxAt: T_HIT - 0.12,
    sfxGain: 0.95,
    setup(k) {
      const F = k.F0;
      let ti = k.ti;
      if (!F[ti]) ti = F.findIndex(Boolean);
      this._g = { ti, parts: [], done: new Set(), nextP: 0, last: 0, zz: [] };
       
      const q = Array.isArray(k.imp?.royQ) ? k.imp.royQ[0] : null;
      if (q) {
        this._g.ch = chainSetup(k, q.target, q.hits, T_CH);
        k.imp.royQ = k.imp.royQ.slice(1);
        if (!k.imp.royQ.length) delete k.imp.royQ;
      }
      const CA = k.C0?.el?.querySelector("img")?.getAttribute("src") || "";
      if (CA)
        k.cutin({
          t0: 0.05,
          dur: T_SNAP - 0.05,
          col: "#ff6a1a",
          rot: -6,
          tops: [0.02, 0.58],
          hs: [0.4, 0.4],
          bar: 0.495,
          jy: 0.43,
          ty: 0.447,
          tilt: true,
          imgs: [
            { src: CA, pos: "50% 30%", z: 1.15 },
            { src: CA, pos: "50% 62%", z: 1 },
          ],
          title: "CLAQUEMENT DE FLAMMES",
          sub: "ULTI · ROY MUSTANG",
        });
      document.body.classList.add("roy-intro");
      setTimeout(() => document.body.classList.remove("roy-intro"), ((T_SNAP + 0.3) * 1000) / (typeof storySpeed === "number" && storySpeed > 0 ? storySpeed : 1));
      k.shake(T_SNAP, 0.12, 5);
      k.shake(T_HIT, 0.55, 26);
      k.top(60);
    },
    frame(k, T) {
      const s = this._g,
        C = k.C0,
        f = k.F0[s.ti] || k.F0.find(Boolean);
      if (!C || !f) return;
      k.top(60);
      const t = kit(k, s),
        S = t.S,
        dt = Math.max(0, Math.min(0.05, T - s.last));
      s.last = T;
      dimAll(k, [C, f], T, T_SNAP - 0.12, DUR - 0.45, 0.55);
      if (T < T_SNAP - 0.12) return;
      
      const dir = f.x >= C.x ? 1 : -1,
        up = k.mir ? 1 : -1,
        hx = C.x + dir * C.w * 0.28,
        hy = C.y + up * C.h * 0.36;
      
      const su = T - T_SNAP;
      if (su >= -0.05 && su < 0.7) {
        t.once("snap", () => t.emit(hx, hy, 18, 260, 0.4, "#fff2b8"));
        const q = eo(su / 0.12),
          fa = 1 - sm((su - 0.08) / 0.45);
        t.spr("flare", hx, hy, 220 * S * q, 220 * S * q, 0.3 + su * 1.5, fa * 1.2, { col: "#fff0c0" });
        t.spr("flare", hx, hy, 140 * S * q, 140 * S * q, -0.5, fa, { col: "#ff9a30" });
        t.spr("shine", hx, hy, 260 * S * q, 260 * S * q, su * 2, fa * 0.9, { col: "#ffd27a" });
        t.spr("flash", hx, hy, 300 * S * q, 300 * S * q, 0, fa * 0.6, { col: "#ffb347" });
        if (su >= 0) k.mv(C, { f: `brightness(${(1 + 0.6 * (1 - sm(su / 0.3))).toFixed(2)}) sepia(${(0.35 * (1 - sm(su / 0.6))).toFixed(2)})` });
      }
      
      const ax = hx,
        ay = hy,
        bx = f.x,
        by = f.y,
        ang = Math.atan2(by - ay, bx - ax),
        len = Math.hypot(bx - ax, by - ay);
      const ru = (T - T_RUN) / (T_HIT - T_RUN);
      if (ru >= 0 && T < T_HIT + 0.45) {
        const head = eo(Math.min(1, ru)),
          px = ax + (bx - ax) * head,
          py = ay + (by - ay) * head,
          tail = Math.max(0, head - 0.55 - Math.max(0, ru - 1) * 1.2),
          fade = 1 - sm((T - T_HIT) / 0.4);
        
        const L0 = len * (head - tail);
        if (L0 > 4) {
          const mx = ax + (bx - ax) * (tail + (head - tail) / 2),
            my = ay + (by - ay) * (tail + (head - tail) / 2);
          t.flip("jg_", 8, ((T - T_RUN) % 0.4) * 1.0, 0.4, mx, my, L0 * 1.15, ang + Math.PI, fade, { h: 34 * S });
          t.spr("jg_3", mx, my, L0 * 1.1, 18 * S, ang + Math.PI, fade * 0.8, { col: "#fff0b0" });
        }
        
        if (ru < 1 && T > (s.nz || 0)) {
          s.nz = T + 0.03;
          s.zz.push({ p: head * rnd(0.7, 1), t: T, n: "zz_" + (1 + Math.floor(rnd(0, 3))), w: rnd(70, 130) * S, r: ang + rnd(-0.5, 0.5), fl: Math.random() < 0.5 });
        }
        for (const z of s.zz) {
          const a = 1 - (T - z.t) / 0.35;
          if (a <= 0) continue;
          const zx = ax + (bx - ax) * z.p,
            zy = ay + (by - ay) * z.p;
          t.spr(z.n, zx, zy, z.w, -1, z.r, a, { col: "#ffc451", flip: z.fl });
          t.spr(z.n, zx, zy, z.w * 0.9, -1, z.r, a * 0.8, { col: "#fffbe6", flip: z.fl });
        }
        if (ru < 1) {
          if (T > s.nextP) {
            s.nextP = T + 0.012;
            t.emit(px, py, 3, 150, 0.3);
          }
          t.spr("flash", px, py, 120 * S, 120 * S, 0, fade, { col: "#ffcc66" });
          t.spr("flare", px, py, 80 * S, 80 * S, T * 8, fade, { col: "#fff6d0" });
        }
      }
      
      const hu = T - T_HIT;
      if (hu >= 0) {
        
        const Y = f.y,
          room = Math.min(1, Math.max(0.5, (k.mir ? k.H - Y : Y + 60 * S) / (420 * S)));
        t.boom(f.x, Y, hu, 150 * room, "hit", true);
        t.scorch(f, hu, 14);
        t.burnOn(f, T, T_HIT + 0.35, DUR);
        
        if (hu < 0.22) {
          const g = k.f2;
          g.save();
          g.globalCompositeOperation = "lighter";
          g.fillStyle = `rgba(255,${hu < 0.08 ? 245 : 190},${hu < 0.08 ? 200 : 90},${(0.55 * (1 - hu / 0.22)).toFixed(3)})`;
          g.fillRect(0, 0, k.W, k.H);
          g.restore();
        }
      }
      t.parts(dt);
      if (s.ch && T >= T_CH) chainFrame(k, T - T_CH, s.ch);
    },
  });

  
  PK.define({
    who: isRoyName,
    action: "royboom",
    cls: "attack-lunge",
    total: B_DUR + 0.1,
    fx: [],
    images: FXN.map(U),
    sfx: "assets/pk/roy-flammes.mp3" + V,
    sfxGain: 0.8,
    setup(k) {
      const imp = k.imp || {};
      this._g = chainSetup(k, imp.targetIndex, imp.royHits, 0);
      k.top(60);
    },
    frame(k, T) {
      chainFrame(k, T, this._g);
    },
  });

  
  const story = () => {
    try {
      return state?.story?.battle || null;
    } catch {
      return null;
    }
  };
  if (typeof rwSweep === "function") {
    const base = rwSweep;
    rwSweep = function () {
      const ev = base.apply(this, arguments);
      try {
        const b = story();
        if (b && Array.isArray(ev) && typeof storyImpact !== "undefined" && storyImpact)
          for (const x of ev)
            if (x && x.key === "royBoom" && b.players.includes(x.unit) && b.enemies.includes(x.target)) {
              const q = storyImpact.royQ || (storyImpact.royQ = []);
              q.push({ player: x.unit.cardId, target: b.enemies.indexOf(x.target), hits: (x.hits || []).map((h) => h.index), dmg: (x.hits || []).map((h) => ({ i: h.index, d: h.damage, o: h.oldHp })) });
            }
      } catch {}
      return ev;
    };
  }
  const CHAIN = ["legendNext", "juliusNext", "bungeeNext", "hisokaReveal", "lelouchNext", "escQ", "escNext", "asuQ", "asuNext"];
  if (typeof finishStoryAnimation === "function") {
    const base = finishStoryAnimation;
    finishStoryAnimation = function () {
      try {
        const imp = typeof storyImpact !== "undefined" ? storyImpact : null;
        if (imp && Array.isArray(imp.royQ)) {
          const Q = imp.royQ.map((e) => ({ action: "royboom", player: e.player, targetIndex: e.target, royHits: e.hits, royCaster: true }));
          delete imp.royQ;
          if (Q.length) imp.royNext = Q;
        }
        const L = imp && Array.isArray(imp.royNext) ? imp.royNext[0] : null;
        if (L) {
          const rest = imp.royNext.slice(1);
          delete imp.royNext;
          if (!state.story.battle?.result && !(typeof reducedMotion === "function" && reducedMotion())) {
            const nxt = { ...L, damage: 0, counter: 0 };
            const ms = window.pkMs?.(nxt);
            if (ms) {
              for (const key of CHAIN) if (imp[key]) nxt[key] = imp[key];
              if (rest.length) nxt.royNext = rest;
              storyImpact = nxt;
              storyAnimating = true;
              storyFlash = "";
              if (view === "combat") renderCombat();
              (typeof storyActDelay === "function" ? storyActDelay : storyDelay)(ms, finishStoryAnimation);
              return;
            }
          }
        }
      } catch (e) {
        console.warn("[pk] roy", e);
      }
      return base.apply(this, arguments);
    };
  }
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-roy.js");}
/* pk-koku.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(() => {
  const V = "?v=3011k5",
    D = "assets/pk/img/koku/",
    U = (n) => D + n + ".webp" + V;
  const isKokuName = (c) => {
    try {
      const n = String(c?.name || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");
      if (!/^kokushibou?$/.test(n)) return false;
      const r = String(c?.rarityOverride || c?.rarity || "");
      return r === "Secret";
    } catch {
      return false;
    }
  };
  window.kokuFighterHTML = (unit) => {
    try {
      return unit && unit.hp > 0 && unit.bleed > 0 && Array.isArray(unit.dots) && unit.dots.some((x) => x && x.k && x.t > 0) ? '<span class="time-frozen-badge koku-bleed-badge">🌙 SAIGNE · −5 %</span>' : "";
    } catch {
      return "";
    }
  };
  (() => {
    const id = "pk-koku-css";
    if (document.getElementById(id)) return;
    const s = document.createElement("style");
    s.id = id;
    s.textContent =
      ".koku-bleed-badge{background:linear-gradient(90deg,#2a0612,#8e1230)!important;border-color:#ff5a76!important;color:#ffe2e8!important;box-shadow:0 0 10px rgba(220,30,60,.55)}" +
      "body.koku-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}";
    document.head.append(s);
  })();
   
  let hitCss = false;
  const hitMoment = () => {
    if (hitCss) return;
    let ids = [];
    try {
      ids = (typeof cards !== "undefined" ? cards : []).filter(isKokuName).map((c) => String(c.id).replace(/[^0-9a-z_-]/gi, ""));
    } catch {}
    if (!ids.length) return;
    hitCss = true;
    const has = ids.map((id) => `html body .story-battle:has(.story-fighter.uses-skill[data-fighter-id="${id}"]):not(#_a):not(#_b)`).join(",");
    const st = document.createElement("style");
    st.id = "pk-koku-hit";
    st.textContent = has + `{--hit-moment:calc(${(T_HIT + T_CUT).toFixed(2)}s * var(--battle-time,1))!important;--enemy-fall:calc(${(T_HIT + T_CUT + SPLIT).toFixed(2)}s * var(--battle-time,1))!important}`;
    document.head.append(st);
  };
  if (!window.PK) return;
  const FXN = [
    "flash", "cr1", "cr2",
    "flare_cross2", "shine_03", "dot_03_glow", "speed_line_02",
  ];
   
  const IX = ["z_shockring", "z_impact", "z_rays", "z_ember2", "lense", "glow", "vbs_1", "vbs_2", "vbs_3", "vbs_4", "z_core_1", "z_core_2", "z_core_3", "z_core_4"],
    UI = (n) => "assets/pk/img/ishtar/" + n + ".webp?v=3011";
   
  const T_MOON = 0.8,
    T_S1 = 1.0,
    T_S2 = 1.22,
    T_HIT = 1.5,
    T_CUT = 0.16,
    SPLIT = 1.0,
    DUR = 3.2;
  const VIO = { out: "#6a1fd0", mid: "#a35cff", core: "#f1e4ff", flash: "#9b45ff", glow: "#c48bff" };
  const rnd = (a, b) => a + Math.random() * (b - a),
    c01 = (v) => Math.max(0, Math.min(1, v)),
    sm = (v) => {
      v = c01(v);
      return v * v * (3 - 2 * v);
    },
    eo = (v) => 1 - Math.pow(1 - c01(v), 3);
  const TC = new Map();
  function tint(img, col) {
    const k = img.src + col;
    let c = TC.get(k);
    if (c) return c;
    c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const x = c.getContext("2d");
    x.drawImage(img, 0, 0);
    x.globalCompositeOperation = "source-in";
    x.fillStyle = col;
    x.fillRect(0, 0, c.width, c.height);
    TC.set(k, c);
    return c;
  }
  const casterIsKoku = (imp) => {
    try {
      const el = document.querySelector("#viewRoot .story-battle .story-fighter.uses-skill"),
        id = el?.getAttribute("data-fighter-id");
       
      const c = window.pkFighterCard ? pkFighterCard(el) : id != null && typeof cardById === "function" ? cardById(Number(id)) : null;
      return (!!c && isKokuName(c)) || !!(imp && imp.kokuCaster);
    } catch {
      return false;
    }
  };
  
  const bz = (a, c, b, t) => ({ x: (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * c.x + t * t * b.x, y: (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * c.y + t * t * b.y });

  

  function kokuCurve(u, s, W, cx, cy) {
    const ca = Math.cos(s.ang),
      sa = Math.sin(s.ang),
      d = (u - 0.5) * 1.9 * W * s.dir,
      o = s.bow * W * (1 - (2 * u - 1) * (2 * u - 1));
    return { x: cx + ca * d - sa * o, y: cy + sa * d + ca * o };
  }
  
  function splitCard(el, cut, ms) {
    const ang = cut.ang;
    try {
      const main = el?.matches?.(".story-fighter") ? el.querySelector(":scope>button") || el : el,
        parent = main?.parentElement;
      if (!parent) return;
      if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
      const pr = parent.getBoundingClientRect(),
        mr = main.getBoundingClientRect(),
        left = main.offsetParent === parent ? main.offsetLeft : mr.left - pr.left - parent.clientLeft,
        top = main.offsetParent === parent ? main.offsetTop : mr.top - pr.top - parent.clientTop,
        w = main.offsetWidth,
        h = main.offsetHeight;
      if (!(w > 0 && h > 0)) return;
      
      const pts = [];
      for (let i = 0; i <= 24; i++) pts.push(kokuCurve(i / 24, cut, w, w / 2, h / 2));
      pts.sort((a, b) => a.x - b.x);
      const line = pts.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(","),
        L0 = pts[0],
        L1 = pts[pts.length - 1],
        big = 3 * h;
      const nx = Math.sin(ang),
        ny = -Math.cos(ang),
        dx = Math.cos(ang),
        dy = Math.sin(ang);
      const mk = (clip, sg) => {
        const c = main.cloneNode(true);
        c.removeAttribute("id");
        c.querySelectorAll("[id]").forEach((x) => x.removeAttribute("id"));
        c.setAttribute("aria-hidden", "true");
        c.tabIndex = -1;
        c.classList.add("koku-half");
        c.style.cssText += `;position:absolute;left:${left}px;top:${top}px;width:${w}px;height:${h}px;margin:0;transform-origin:50% 50%;z-index:5;pointer-events:none`;
        for (const [k2, v] of [["animation", "none"], ["clip-path", clip], ["-webkit-clip-path", clip], ["opacity", "1"], ["visibility", "visible"], ["transition", "none"]]) c.style.setProperty(k2, v, "important");
        parent.append(c);
        const gap = 15 * sg,
          slide = 22 * sg,
          T1 = `translate(${(nx * gap + dx * slide).toFixed(1)}px,${(ny * gap + dy * slide).toFixed(1)}px) rotate(${2.5 * sg}deg)`,
          T2 = `translate(${(nx * gap * 1.15 + dx * slide * 1.2).toFixed(1)}px,${(ny * gap * 1.15 + dy * slide * 1.2).toFixed(1)}px) rotate(${3 * sg}deg)`;
        c.animate(
          [
            { transform: "none", filter: "brightness(1.7) saturate(1.3)", easing: "cubic-bezier(.15,.85,.3,1)" },
            { transform: T1, filter: "brightness(1.15) sepia(.3) saturate(1.3) hue-rotate(-15deg)", offset: 0.25, easing: "linear" },
            { transform: T2, filter: "brightness(1.05)", offset: 0.7, easing: "cubic-bezier(.6,0,.3,1)" },
            { transform: "none", filter: "none" },
          ],
          { duration: ms, easing: "linear", fill: "forwards" },
        );
        return c;
      };
      
      const halves = [
        mk(`polygon(${line},${L1.x.toFixed(1)}px ${-big}px,${L0.x.toFixed(1)}px ${-big}px)`, 1),
        mk(`polygon(${line},${L1.x.toFixed(1)}px ${big}px,${L0.x.toFixed(1)}px ${big}px)`, -1),
      ];
      const prevVis = main.style.visibility;
      main.style.visibility = "hidden";
      setTimeout(() => {
        halves.forEach((c) => c.remove());
        main.style.visibility = prevVis;
      }, ms);
    } catch (e) {
      console.warn("[pk] koku split", e);
    }
  }

  PK.define({
    who: isKokuName,
    action: "skill",
    cls: "uses-skill",
    total: DUR + 0.1,
    fx: [],
    images: [...FXN.map(U), ...IX.map(UI)],
    sfx: "assets/pk/koku-lune.mp3" + V,
    sfxGain: 0.95,
    when: casterIsKoku,
    setup(k) {
      hitMoment();
      const F = k.F0;
      let ti = k.ti;
      if (!F[ti]) ti = F.findIndex(Boolean);
      const C = k.C0;
      const s = (this._g = { ti, parts: [], done: new Set(), last: 0, nextP: 0, moons: [], burst: [] });
       
      const side = Math.random() < 0.5 ? 1 : -1;
      const mk = (t0, ang, dir, bow, wide, cres) => {
        const sl = { t0, ang, dir, bow, wide, cres: [] };
        for (let i = 0; i < cres; i++) sl.cres.push({ u: c01((i + rnd(-0.4, 0.4)) / (cres - 1)), off: rnd(-1, 1), sz: rnd(0.55, 1.15), rot: rnd(0, 6.283), spin: rnd(-4, 4), n: Math.random() < 0.5 ? "cr1" : "cr2", fl: Math.random() < 0.5 });
        return sl;
      };
      s.slashes = [mk(T_S1, side * 0.78, 1, 0.32, 1.25, 12), mk(T_S2, -side * 0.78, -1, -0.32, 1.25, 12), mk(T_HIT, side * rnd(0.14, 0.26), side, 0.3, 1.7, 22)];
      s.cut = s.slashes[2];
      
      for (let i = 0; i < 34; i++) {
        const a = rnd(0, 6.283),
          v = rnd(160, 520);
        s.burst.push({ a, v, sz: rnd(0.5, 1.3), rot: rnd(0, 6.283), spin: rnd(-7, 7), n: Math.random() < 0.5 ? "cr1" : "cr2", fl: Math.random() < 0.5, life: rnd(0.7, 1.3) });
      }
      
      for (let i = 0; i < 9; i++) s.moons.push({ a: (i / 9) * 6.283, r: rnd(0.75, 1.05), sz: rnd(0.5, 0.9), n: i % 2 ? "cr1" : "cr2", spin: rnd(1.5, 3) });
      const CA = C?.el?.querySelector("img")?.getAttribute("src") || "";
      if (CA)
        k.cutin({
          t0: 0.05,
          dur: T_MOON - 0.05,
          col: "#8a2be2",
          rot: -6,
          tops: [0.02, 0.58],
          hs: [0.4, 0.4],
          bar: 0.495,
          jy: 0.43,
          ty: 0.447,
          tilt: true,
          imgs: [
            { src: CA, pos: "50% 25%", z: 1.15 },
            { src: CA, pos: "50% 60%", z: 1 },
          ],
          title: "LUNE SANGLANTE",
          sub: "ULTI · KOKUSHIBO · 月の呼吸",
        });
      document.body.classList.add("koku-intro");
      const sp = typeof storySpeed === "number" && storySpeed > 0 ? storySpeed : 1;
      setTimeout(() => document.body.classList.remove("koku-intro"), ((T_MOON + 0.3) * 1000) / sp);
      const tf = F[ti];
       
      s.cy = 0;
      try {
        const el = tf?.el,
          main = el?.matches?.(".story-fighter") ? el.querySelector(":scope>button") || el : el;
        if (el && main && main !== el) {
          const er = el.getBoundingClientRect(),
            mr = main.getBoundingClientRect();
          if (er.height > 0) s.cy = ((mr.top + mr.height / 2 - (er.top + er.height / 2)) / er.height) * tf.h;
        }
      } catch {}
      if (tf?.el) setTimeout(() => splitCard(tf.el, s.cut, (SPLIT * 1000) / sp), ((T_HIT + T_CUT) * 1000) / sp);
      k.shake(T_S1 + 0.1, 0.12, 6);
      k.shake(T_S2 + 0.1, 0.12, 8);
      k.shake(T_HIT + T_CUT, 0.55, 26);
      k.top(60);
    },
    frame(k, T) {
      const s = this._g,
        f = k.F0[s.ti] || k.F0.find(Boolean);
      if (!f) return;
      k.top(60);
      const im = k.img,
        S = k.C0 ? k.C0.h / 198 : f.h / 198,
        g0 = k.f2,
        dt = Math.max(0, Math.min(0.05, T - s.last));
      s.last = T;
      const spr = (n, x, y, w, h, rot = 0, a = 1, o = {}) => {
        const img = im[o.ish ? UI(n) : U(n)];
        if (a <= 0 || !img || !img.width || w <= 0) return;
        if (h < 0) h = (w * img.height) / img.width;
        g0.save();
        g0.globalCompositeOperation = o.mode || "lighter";
        g0.globalAlpha = Math.min(1, a);
        g0.translate(x, y);
        g0.rotate(rot);
        if (o.flip) g0.scale(-1, 1);
        g0.drawImage(o.col ? tint(img, o.col) : img, -w * (o.ax ?? 0.5), -h * (o.ay ?? 0.5), w, h);
        g0.restore();
      };
      const once = (key, fn) => {
        if (!s.done.has(key)) {
          s.done.add(key);
          fn();
        }
      };
      const cx = f.x,
        cy = f.y + (s.cy || 0);
      
      const dim = sm((T - (T_MOON - 0.2)) / 0.25) * (1 - sm((T - (DUR - 0.55)) / 0.5));
      if (dim > 0) {
        g0.save();
        g0.beginPath();
        g0.rect(0, 0, k.W, k.H);
        g0.rect(f.x + f.w / 2, f.y - f.h / 2, -f.w, f.h);
        g0.fillStyle = `rgba(16,3,30,${0.66 * dim})`;
        g0.fill("evenodd");
        g0.restore();
      }
      
      const mu = T - T_MOON;
      if (mu >= 0) {
        const ma = sm(mu / 0.35) * (1 - sm((T - (DUR - 0.6)) / 0.5)),
          R0 = f.w * 1.55;
        spr("glow", cx, cy - f.h * 0.05, R0 * 2.4, R0 * 2.4, 0, 0.55 * ma, { ish: 1, col: VIO.out });
        spr("cr1", cx, cy - f.h * 0.08, R0 * 1.8, R0 * 1.8, -0.5 + mu * 0.25, 0.55 * ma, { col: VIO.mid });
        spr("cr1", cx, cy - f.h * 0.08, R0 * 1.55, R0 * 1.55, -0.5 + mu * 0.25, 0.75 * ma, { col: VIO.core });
        const gather = 1 - sm((T - T_HIT) / 0.12);
        for (const m of s.moons) {
          const a = m.a + mu * m.spin,
            rr = f.w * m.r * (0.6 + 0.4 * eo(mu / 0.4)) * gather,
            x = cx + Math.cos(a) * rr * 1.1,
            y = cy + Math.sin(a) * rr * 0.75,
            w = m.sz * 34 * S;
          spr(m.n, x, y, w * 1.4, w * 1.4, a + 1.57, 0.45 * ma * gather, { col: VIO.out });
          spr(m.n, x, y, w, w, a + 1.57, 0.9 * ma * gather, { col: VIO.core });
        }
      }
      
      for (const sl of s.slashes) {
        const hu = T - sl.t0;
        if (hu < 0) continue;
        const W = f.w * sl.wide,
          head = eo(hu / T_CUT),
          fade = 1 - sm((hu - T_CUT - (sl === s.cut ? 0.55 : 0.3)) / 0.35),
          at = (u) => kokuCurve(u, sl, W, cx, cy);
        if (fade > 0) {
          const segs = 44,
            w = 46 * S * (sl === s.cut ? 1.35 : 1);
          for (let i = 0; i < segs; i++) {
            const u0 = (i / segs) * head,
              u1 = ((i + 1) / segs) * head,
              a0 = at(u0),
              a1 = at(u1),
              L = Math.hypot(a1.x - a0.x, a1.y - a0.y),
              ang = Math.atan2(a1.y - a0.y, a1.x - a0.x),
              mx = (a0.x + a1.x) / 2,
              my = (a0.y + a1.y) / 2,
              k2 = 0.25 + 0.75 * Math.sin(Math.PI * ((u0 + u1) / 2));
            if (L < 0.5) continue;
            spr("flash", mx, my, L * 2.6, w * 1.8 * k2, ang, fade * 0.55, { col: VIO.flash });
            spr("speed_line_02", mx, my, L * 2.6, w * 2.1 * k2, ang, fade * 0.5, { col: VIO.out });
            spr("speed_line_02", mx, my, L * 2.6, w * k2, ang, fade, { col: VIO.mid });
            spr("speed_line_02", mx, my, L * 2.4, w * 0.34 * k2, ang, fade, { col: VIO.core });
          }
          if (hu < T_CUT + 0.05) {
            const a1 = at(head);
            spr("flash", a1.x, a1.y, 110 * S, 110 * S, 0, 0.95, { col: VIO.glow });
            spr("flare_cross2", a1.x, a1.y, 90 * S, 90 * S, T * 8, 0.9, { col: VIO.core });
          }
        }
        
        for (const c of sl.cres) {
          const born = hu - T_CUT * c.u;
          if (born < 0) continue;
          const p = at(c.u),
            q = at(Math.min(1, c.u + 0.01)),
            tl = Math.hypot(q.x - p.x, q.y - p.y) || 1,
            off = c.off * 18 * S + c.off * born * 34 * S,
            px = p.x - ((q.y - p.y) / tl) * off,
            py = p.y + ((q.x - p.x) / tl) * off - born * 12 * S,
            grow = eo(born / 0.14),
            life = 1 - sm((born - 0.6) / 0.4),
            w = c.sz * 30 * S * grow,
            r = c.rot + c.spin * born;
          if (life <= 0) continue;
          spr(c.n, px, py, w * 1.35, w * 1.35, r, life * 0.55, { col: VIO.mid, flip: c.fl });
          spr(c.n, px, py, w, w, r, life, { col: VIO.core, flip: c.fl });
        }
        if (sl !== s.cut && hu >= T_CUT && hu < T_CUT + 0.2) {
          const cu = hu - T_CUT;
          spr("flash", cx, cy, f.w * 1.6 * eo(cu / 0.1), f.w * 0.9 * eo(cu / 0.1), sl.ang, (1 - sm(cu / 0.2)) * 0.6, { col: VIO.glow });
        }
      }
      
      const cu = T - T_HIT - T_CUT;
      if (cu >= 0) {
        const ca = Math.cos(s.cut.ang),
          sa = Math.sin(s.cut.ang),
          at = (u) => kokuCurve(u, s.cut, f.w * s.cut.wide, cx, cy);
        once("cut", () => {
          for (let i = 0; i < 46; i++) {
            const u = rnd(0.15, 0.85),
              p = at(u),
              sd = Math.random() < 0.5 ? 1 : -1,
              v = rnd(120, 420) * S;
            s.parts.push({ x: p.x, y: p.y, vx: ca * s.cut.dir * rnd(-80, 220) * S - sa * sd * v * 0.5, vy: sa * s.cut.dir * rnd(-80, 220) * S + ca * sd * v * 0.5 - rnd(60, 220) * S, sz: rnd(3, 9) * S, life: rnd(0.5, 1.0), age: 0 });
          }
        });
        const e1 = eo(cu / 0.14),
          fo = 1 - sm(cu / 0.5);
        
        if (cu < 0.18) {
          g0.save();
          g0.globalCompositeOperation = "lighter";
          g0.fillStyle = `rgba(170,90,255,${(0.32 * (1 - cu / 0.18)).toFixed(3)})`;
          g0.fillRect(0, 0, k.W, k.H);
          g0.restore();
        }
        const fr = Math.floor(cu * 22);
        if (fr < 12) {
          ["z_core_1", "z_core_2", "z_core_3", "z_core_4"].forEach((n, i) => {
            if (Math.floor(fr / 3) === i) spr(n, cx, cy, f.w * 2.4, f.w * 2.4, s.cut.ang, 0.95, { ish: 1, col: VIO.glow });
          });
        }
        if (cu < 0.5) spr("vbs_" + (1 + (Math.floor(cu * 16) % 4)), cx, cy, f.w * 2.6, f.w * 2.6, 0, fo, { ish: 1 });
        spr("z_impact", cx, cy, f.w * 2.8 * e1, f.w * 2.8 * e1, s.cut.ang, fo * 0.9, { ish: 1, col: VIO.mid });
        spr("z_rays", cx, cy, f.w * 3.6 * e1, f.w * 3.6 * e1, cu * 0.6, fo * 0.75, { ish: 1, col: VIO.glow });
        const sw = eo(cu / 0.6);
        spr("z_shockring", cx, cy, f.w * 4.2 * sw, f.w * 4.2 * sw * 0.55, 0, (1 - sm(cu / 0.6)) * 0.9, { ish: 1, col: VIO.mid });
        spr("lense", cx, cy, f.w * 5 * e1, f.w * 0.5, s.cut.ang, fo * 0.8, { ish: 1, col: VIO.core });
        spr("flash", cx, cy, f.w * 2.6 * e1, f.w * 1.4 * e1, s.cut.ang, fo * 0.9, { col: VIO.glow });
        spr("shine_03", cx, cy, f.w * 2.2, f.w * 2.2, cu, fo * 0.7, { col: VIO.core });
        
        for (const b of s.burst) {
          const q = cu / b.life;
          if (q >= 1) continue;
          const d = b.v * S * eo(q) * 0.9,
            x = cx + Math.cos(b.a) * d,
            y = cy + Math.sin(b.a) * d * 0.8,
            w = b.sz * 30 * S * (0.4 + 0.6 * eo(q / 0.2)),
            a = 1 - sm((q - 0.55) / 0.45);
          spr(b.n, x, y, w * 1.4, w * 1.4, b.rot + b.spin * cu, a * 0.5, { col: VIO.mid, flip: b.fl });
          spr(b.n, x, y, w, w, b.rot + b.spin * cu, a, { col: VIO.core, flip: b.fl });
        }
        
        if (cu > 0.15 && T < DUR - 0.5 && T > s.nextP) {
          s.nextP = T + 0.05;
          const p = at(rnd(0.2, 0.8));
          s.parts.push({ x: p.x + rnd(-20, 20) * S, y: p.y, vx: rnd(-20, 20) * S, vy: -rnd(60, 140) * S, sz: rnd(5, 10) * S, life: rnd(0.6, 1.0), age: 0, ember: true });
          if (Math.random() < 0.5) s.parts.push({ x: p.x, y: p.y, vx: 0, vy: rnd(10, 40) * S, sz: rnd(4, 8) * S, life: rnd(0.4, 0.7), age: 0, red: true });
        }
      }
      s.parts = s.parts.filter((p) => {
        p.age += dt;
        if (p.age > p.life) return false;
        if (!p.ember) p.vy += 700 * S * dt;
        p.vx *= 0.97;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const q = p.age / p.life;
        if (p.red) spr("dot_03_glow", p.x, p.y, p.sz * 1.6, p.sz * 1.6, 0, (1 - q) * 0.9, { col: "#9a0f3a", mode: "source-over" });
        else if (p.ember) spr("z_ember2", p.x, p.y, p.sz * 3, p.sz * 3, p.age * 3, (1 - q) * 0.9, { ish: 1, col: VIO.glow });
        else {
          spr("dot_03_glow", p.x, p.y, p.sz * 2, p.sz * 2, 0, (1 - q) * 0.9, { col: VIO.mid });
          spr("dot_03_glow", p.x, p.y, p.sz, p.sz, 0, 1 - q, { col: VIO.core });
        }
        return true;
      });
    },
  });
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-koku.js");}
/* pk-ulquiorra.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(typeof document==='undefined')return;
const BASE='assets/abyss/ulq/',QV='?v=2911c';
const Tr=s=>{try{return typeof yuroT==='function'?yuroT(s):s;}catch{return s;}};
const W=1280,H=720,G='#3dffb0',G2='#c9fff0',BLACK='#030605',T_IGN=1.05;
const ctr=r=>({x:r.x+r.w/2,y:r.y+r.h/2}),SPAN=ctr;
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const eio=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;};eio.inv=y=>{y=cl(y);return y<.5?Math.cbrt(y/4):1-Math.cbrt(2*(1-y))/2;};
let seed=3;function rand(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;}
const rnd=(a,b)=>a+rand()*(b-a);
const FX=['arcs','aura1','aura2','aura3','bolt1','bolt2','bolt3','burst','crack','debri','dome1','dome2','elec1','elec2','elec3','fbb_1','fbb_2','fbb_3','fbb_4','fbs_1','fbs_2','fbs_3','fbs_4','fbw_1','fbw_2','fbw_3','fbw_4','flash','glow','glow_sphere','hit1_1','hit1_2','hit1_3','hit1_4','hit1_5','hit2_1','hit2_2','hit2_3','hstreak','part1','part2','part3','pati1','pillar','pillar_soft','shock_my_1','shock_my_2','shock_my_3','shock_spiky','slash1_1','smoke1','streak_1','streak_2','streak_3','streak_4','sw2_3','up_ring1'];
const IM={};let loading=null;
const load=(k,src)=>new Promise(res=>{const i=new Image();i.decoding='async';i.onload=()=>{IM[k]=i;res();};i.onerror=res;i.src=src;});
function preload(){return loading||(loading=Promise.all([load('art',BASE+'phase1.webp'+QV),load('art2',BASE+'phase2b.webp'+QV),load('art3',BASE+'phase3b.webp'+QV),...FX.map(k=>load(k,BASE+'fx/'+k+'.webp'+QV))]));}
const SND={},SFX={C:'C',B:null,L:'L',O:'O',T2:'T2',T3:'T3',H:null,E:null,R:null,A:null,LZ:'LZ',LT:'LT',FX:'FX'};
function sfxBuf(k){const ac=typeof gameAudio==='function'?gameAudio():null;if(!ac?.decodeAudioData||!k)return null;if(SND[k])return SND[k];SND[k]=fetch(BASE+'sons/'+k+'.mp3'+QV).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).catch(()=>{delete SND[k];return null;});return SND[k];}
function playSfx(code,speed,from=0){try{if(!(typeof state!=='undefined'&&state?.sound))return;const k=SFX[code];const p=sfxBuf(k);if(!p)return;const t0=performance.now();
 Promise.resolve(p).then(buf=>{const ac=gameAudio();if(!buf||!ac)return;const late=(performance.now()-t0)/1000*speed+from;if(late>buf.duration-.05)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;s.playbackRate.value=speed;g.gain.value=.85;s.connect(g);g.connect(ac.destination);s.start(ac.currentTime+.01,Math.max(0,late));s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);});}catch{}}
let ctx=null;const tc=new Map();
function tint(k,col){const key=k+col;if(tc.has(key))return tc.get(key);const im=IM[k],c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);tc.set(key,c);return c;}
function spr(k,x,y,w,h,rot=0,a=1,{col=null,mode='lighter',ax=.5,ay=.5,flip=false}={}){const im=IM[k];if(a<=0||!im||!(w>0))return;if(h<0)h=w*im.height/im.width;if(!(h>0))return;
 ctx.save();ctx.globalCompositeOperation=mode;ctx.globalAlpha=Math.min(1,a);ctx.translate(x,y);ctx.rotate(rot);if(flip)ctx.scale(-1,1);ctx.drawImage(col?tint(k,col):im,-w*ax,-h*ay,w,h);ctx.restore();}
let parts=[],shakeT=-9,shakeA=0,done=new Set(),nextP=0,nextB=0,bolts=[],lastT=0,ASH=null,rain=null,bgP=null;
const once=(k,f)=>{if(!done.has(k)){done.add(k);f();}};
function reset(){ASH=null;rain=null;nextB=0;bolts=[];seed=3;parts=[];shakeT=-9;shakeA=0;done=new Set();nextP=0;lastT=0;}
function emit(x,y,n,sp,up=1,col=null){for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(sp*.3,sp);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up*rnd(40,160),s:rnd(10,26),life:rnd(.35,.8),age:0,k:['part1','part2','part3','pati1'][Math.floor(rnd(0,4))],r:rnd(0,6),col});}}
function drawParts(dt){parts=parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const pc=p.col?(p.age/p.life<.3?'#ffffff':p.col):(p.age/p.life<.4?'#ffe0ff':'#c070ff');
 if(p.st){const vv=Math.hypot(p.vx,p.vy);spr('hstreak',p.x,p.y,p.s*(1+vv*.045),p.s*.45,Math.atan2(p.vy,p.vx),1-p.age/p.life,{col:pc});}else spr(p.k,p.x,p.y,p.s,-1,p.r,1-p.age/p.life,{col:pc});return true;});}
function fb(prefix,n,f,x,y,w,h,rot=0,a=1,mode='lighter',tintCol=null){if(a<=0)return;const k=prefix+'_'+(1+(((Math.floor(f)%n)+n)%n)),im=IM[k];if(!im)return;ctx.save();ctx.globalCompositeOperation=mode;ctx.globalAlpha=Math.min(1,a);ctx.translate(x,y);ctx.rotate(rot);ctx.drawImage(tintCol?tint(k,tintCol):im,-w/2,-h/2,w,h);ctx.restore();}
function seq(prefix,n,x,y,w,rot,u,opt={}){if(u<0||u>=1)return;spr(prefix+'_'+(1+Math.min(n-1,Math.floor(u*n))),x,y,w,-1,rot,opt.a??1,opt);}
function dmgU(p,txt,u,big=1,col='#ffffff'){if(u<0||u>1||!txt)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.9-.9*eo(u/.1):1;ctx.save();ctx.translate(p.x,p.y-28*eo(u));ctx.scale(big*pop,big*pop);ctx.rotate(-.06);ctx.globalAlpha=a;
 ctx.font='italic 900 38px Impact, "Arial Black", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=9;ctx.strokeStyle='#000';ctx.strokeText(txt,0,0);ctx.fillStyle=col;ctx.fillText(txt,0,0);ctx.restore();}
function txtPop(p,u,txt,size=30,col='#ffffff',rise=26){if(u<0||u>1||!txt)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.8-.8*eo(u/.1):1;ctx.save();ctx.translate(p.x,p.y-rise*eo(u));ctx.scale(pop,pop);ctx.rotate(-.05);ctx.globalAlpha=a;
 ctx.font=`italic 900 ${size}px Impact, "Arial Black", sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=size*.22;ctx.strokeStyle='#000';ctx.strokeText(txt,0,0);ctx.fillStyle=col;ctx.fillText(txt,0,0);ctx.restore();}
function chip(p,u,txt,col=G,end=99){if(u<0||u>end||!txt)return;const a=sm(u/.2)*(1-sm((u-end+.3)/.3)),dy=8*(1-eo(u/.25));ctx.save();ctx.translate(p.x,p.y+dy);ctx.globalAlpha=a;
 ctx.font='800 12px system-ui, sans-serif';const w=ctx.measureText(txt).width+26;ctx.fillStyle='rgba(4,10,8,.9)';ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-w/2,-13,w,26,13);ctx.fill();ctx.stroke();
 ctx.fillStyle='#eafff6';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,1);ctx.restore();}
function banner(u,title,sub,y=362,dur=1.3){if(u<0||u>dur)return;const tin=eio(u/.2),a=1-sm((u-dur+.25)/.25),bh=78,L=1800;ctx.save();ctx.globalAlpha=a;ctx.translate(W/2,y);ctx.rotate(-.104);
 ctx.beginPath();ctx.rect(-L/2,-bh/2,L*tin,bh);ctx.clip();ctx.fillStyle='rgba(2,10,7,.9)';ctx.fillRect(-L/2,-bh/2,L,bh);ctx.fillStyle=G;ctx.fillRect(-L/2,bh/2-3,L,3);ctx.fillStyle='rgba(230,255,245,.9)';ctx.fillRect(-L/2,-bh/2,L,1.5);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(60,255,180,.75)';ctx.shadowBlur=16;ctx.font='italic 900 38px "Arial Black", Impact, sans-serif';ctx.fillStyle='#fff';ctx.fillText(title,0,-8);
 ctx.shadowBlur=0;ctx.font='700 12px system-ui, sans-serif';ctx.fillStyle='#bfffe6';ctx.fillText(sub.split('').join(' '),0,22);ctx.restore();}
function crackle(x,y,t,rate,R,a,col=G2){if(a>0&&t>nextB){nextB=t+rate;bolts.push({x:x+rnd(-R,R),y:y+rnd(-R,R),k:['bolt1','bolt2','bolt3','elec1','elec2','elec3'][Math.floor(rnd(0,6))],r:rnd(0,6.28),s:rnd(40,90),t0:t,life:rnd(.06,.12),a,col});}
 bolts=bolts.filter(b=>{const u=(t-b.t0)/b.life;if(u>1)return false;spr(b.k,b.x,b.y,b.s,-1,b.r,(1-u)*b.a,{col:b.col});return true;});}
function orb(x,y,r,t,a,dark=false){if(a<=0)return;spr('glow',x,y,r*6,r*6,0,.55*a,{col:G});
 if(dark){spr('glow_sphere',x,y,r*2.6,r*2.6,0,a,{col:G});spr('glow_sphere',x,y,r*2.1,r*2.1,0,a,{col:BLACK,mode:'source-over'});spr('arcs',x,y,r*3,r*3,t*4,.8*a,{col:G2});}
 else{spr('glow_sphere',x,y,r*2.4,r*2.4,0,a,{col:G});spr('glow',x,y,r*1.6,r*1.6,0,a,{col:'#ffffff'});spr('arcs',x,y,r*3.2,r*3.2,t*3,.5*a,{col:G2});}}
function beam(x0,y0,x1,y1,w,t,a,dark=false){if(a<=0)return;const L=Math.hypot(x1-x0,y1-y0),ang=Math.atan2(y1-y0,x1-x0),mx=(x0+x1)/2,my=(y0+y1)/2,wob=1+.08*Math.sin(t*60);
 spr('streak_2',mx,my,L*1.08,w*2.6*wob,ang,.55*a,{col:G});fb('fbs',4,t*30,mx,my,L*1.1,w*1.8*wob,ang,.9*a,'lighter');
 if(dark){spr('streak_1',mx,my,L*1.04,w*1.25*wob,ang,a,{col:BLACK,mode:'source-over'});spr('streak_3',mx,my,L*1.02,w*.25,ang,.7*a,{col:G2});}
 else{spr('streak_1',mx,my,L*1.04,w*1.1*wob,ang,a,{col:G2});spr('streak_3',mx,my,L*1.02,w*.45*wob,ang,a,{col:'#ffffff'});}
 if(t>nextP){nextP=t+.015;const q=rand();parts.push({x:lerp(x0,x1,q),y:lerp(y0,y1,q),vx:Math.cos(ang)*500+rnd(-80,80),vy:Math.sin(ang)*500+rnd(-80,80),s:rnd(10,20),life:rnd(.2,.4),age:0,k:'pati1',st:true,r:0,col:G2});}}
function boom(x,y,u,size,dark=false){if(u<0||u>.9)return;const k=eo(u/.4),fa=1-sm((u-.15)/.6);
 spr('glow',x,y,500*size*k,500*size*k,0,.7*fa,{col:G});seq('hit2',3,x,y,300*size,u*2,u/.3,{col:G});fb('fbb',4,u/.3*4,x,y,260*size,260*size,-.6,u<.3?1:0,'lighter');
 if(dark)spr('dome2',x,y+30*size,360*size*k,300*size*k,0,fa*.8,{col:BLACK,mode:'source-over',ay:.85});
 seq('hit1',5,x,y,220*size,u*3,u/.22,{col:'#ffffff'});seq('shock_my',3,x,y,320*size,u,u/.35,{col:G2});
 spr('sw2_3',x,y,(80+380*k)*size,(80+380*k)*size,0,(1-k)*.9,{col:G2});spr('shock_spiky',x,y,(120+600*k)*size,(120+600*k)*size,0,(1-k)*.6,{col:G});
 spr('smoke1',x-30*size,y-40*size*k,300*size*k,-1,u,sm((u-.2)/.3)*(1-sm((u-.55)/.35))*.55,{col:'#0d2a20',mode:'source-over'});}
const fillFull=(c)=>{ctx.save();ctx.fillStyle=c;ctx.fillRect(FULL.x-20,FULL.y-20,FULL.w+40,FULL.h+40);ctx.restore();};
const left=()=>PL.length?PL.reduce((m,r)=>r.x<m.x?r:m,PL[0]):{x:400,y:368,w:140,h:212},right=()=>PL.length?PL.reduce((m,r)=>r.x>m.x?r:m,PL[0]):{x:743,y:358,w:136,h:194},mid=()=>{const l=left(),r=right();return {x:(l.x+r.x)/2,y:(l.y+r.y)/2,w:(l.w+r.w)/2,h:(l.h+r.h)/2};};
const P=i=>PL[i]||PL.find(Boolean)||{x:572,y:358,w:136,h:194};
const sign=n=>n>0?'-'+n:'0';
 const hitTxt=e=>'';const hitTxtBoss=e=>e.dodge?Tr('ESQUIVE'):e.blocked?Tr('ANNULÉ'):e.reflect?Tr('RENVOYÉ'):sign(e.dmg);

const MV=new Map();
function cardSrc(r,dx=0,dy=0,flash=0,rot=0,dim=0){if(!r||!r.el)return;MV.set(r.el,{dx,dy,flash,rot,dim,sc:1});}
function bossMove(dx=0,dy=0,sc=1,flash=0,glow=0,a=1){if(!BOSS.el)return;MV.set(BOSS.el,{dx,dy,flash,rot:0,dim:0,sc,glow,a});}
function applyMoves(){for(const [el,m] of MV){const f=[];if(m.flash>0)f.push(`brightness(${(1+1.6*m.flash).toFixed(2)}) saturate(${(1-.5*m.flash).toFixed(2)})`);if(m.dim>0)f.push(`brightness(${(1-m.dim).toFixed(3)})`);if(m.glow>0)f.push(`drop-shadow(0 0 ${(26*m.glow*S).toFixed(1)}px ${G})`);
 el.style.translate=m.dx||m.dy?`${(m.dx*S).toFixed(1)}px ${(m.dy*S).toFixed(1)}px`:'';el.style.rotate=m.rot?(m.rot*57.3).toFixed(2)+'deg':'';el.style.scale=m.sc&&m.sc!==1?m.sc.toFixed(4):'';el.style.filter=f.join(' ');el.style.opacity=m.a!=null&&m.a<1?m.a.toFixed(3):'';}}
function clearMoves(){for(const el of MV.keys()){el.style.translate='';el.style.rotate='';el.style.scale='';el.style.filter='';el.style.opacity='';}MV.clear();}
function renderOscuras(t){const T0=T_IGN,TF=T0+.6,TE=TF+.6,O=mouth(34),L0=ctr(left()).x-60,R0=ctr(right()).x+60,M=mid();
 const ch=sm((t-T0)/.45)*(1-sm((t-TF-.1)/.15));orb(O.x,O.y,12+26*eo((t-T0)/.6),t,ch,true);crackle(O.x,O.y,t,.02,80,ch);
 for(let j=0;j<4;j++){const a=ch*sm((t-T0-j*.08)/.2);spr('streak_'+(1+j),O.x,O.y,600*a,10,j*.785+.4,.7*a,{col:BLACK,mode:'source-over'});spr('streak_'+(1+j),O.x,O.y,600*a,3,j*.785+.4,.6*a,{col:G});}
 const bu=(t-TF)/(TE-TF);if(bu>=0&&bu<1.25){const sweep=eio(bu),tx=lerp(L0,R0,sweep),ty=M.y+M.h*.55,a=1-sm((bu-.9)/.35);beam(O.x,O.y,tx,ty,70,t,a,true);orb(O.x,O.y,36,t,a,true);spr('glow',tx,ty,360,200,0,.7*a,{col:G});once('fire',()=>{shakeT=t;shakeA=12;});if(bu<1){shakeT=t;shakeA=Math.max(shakeA*.9,8);}}
 const hits=(EV.hits||[]).map((h,j)=>{const r=P(h.i),tc=ctr(r),tm=TF+eio.inv((tc.x-L0)/(R0-L0))*(TE-TF),hu=t-tm;
  if(hu>=0)once('h'+j,()=>{shakeT=t;shakeA=18;emit(tc.x,tc.y,22,560,.3,G);});boom(tc.x,tc.y,hu,1.15,true);dmgU({x:tc.x+(j%2?34:-34),y:r.y+60},hitTxt(h),(hu-.05)/1.1,1.05,'#9dffd8');return [h.i,hu];});
 return {hits};}
function cinematic(t){const u=(t-TR.CUT0)/(TR.CUT1-TR.CUT0);if(u<0||u>1)return;const tin=eio(u/.15),im=IM[TR.art];if(!im)return;const X=FULL.x,Y=FULL.y,WW=FULL.w,HH=FULL.h;
 ctx.save();ctx.fillStyle='#000';ctx.fillRect(X,Y,WW,HH);ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+WW*1.3*tin,Y);ctx.lineTo(X+WW*1.3*tin-300,Y+HH);ctx.lineTo(X,Y+HH);ctx.closePath();ctx.clip();
  const s=Math.max(WW/im.width,HH/im.height*1.05)*(1.12+.1*u),iw=im.width*s,ih=im.height*s;const ix=TR.P===2?X+WW/2-iw*.5-40*u:X+WW/2-iw*.5+30*u,iy=TR.P===2?Y+HH/2-ih*.42:Y+HH/2-ih*.4-30*u;
 ctx.filter=TR.P===2?'contrast(1.15) brightness(.92)':'contrast(1.2) brightness(.95) saturate(1.2)';ctx.drawImage(im,ix,iy,iw,ih);ctx.filter='none';
 ctx.globalCompositeOperation='multiply';ctx.fillStyle=TR.P===2?'rgba(120,220,190,1)':'rgba(70,160,140,1)';ctx.fillRect(X,Y,WW,HH);ctx.globalCompositeOperation='source-over';
 for(let k=0;k<7;k++){const yy=Y+HH*(120+k*75+20*Math.sin(k*1.7))/H,x=X+((t*(1400+k*180)+k*300)%(WW+600))-300;fb('fbs',4,t*30+k,x,yy,420,30,0,.7,'lighter');}ctx.restore();
 const lb=Math.max(78,HH*.108)*tin;ctx.fillStyle='#000';ctx.fillRect(X,Y,WW,lb);ctx.fillRect(X,Y+HH-lb,WW,lb);ctx.fillStyle=G;ctx.fillRect(X,Y+lb-2,WW*tin,2);ctx.fillRect(X+WW*(1-tin),Y+HH-lb,WW,2);
 const ta=sm((u-.18)/.15)*(1-sm((u-.9)/.1)),sc=Math.min(1,WW/900)*(1+.25*(1-eo((u-.18)/.25)));ctx.save();ctx.globalAlpha=ta;ctx.translate(X+WW*(WW<900?.5:.68),Y+HH-150);ctx.rotate(-.06);ctx.scale(sc,sc);ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='800 16px system-ui, sans-serif';ctx.fillStyle='#9dffd8';ctx.fillText(TR.pre.split('').join('  '),0,-50);
 ctx.font='italic 900 62px "Arial Black", Impact, sans-serif';ctx.lineJoin='round';ctx.lineWidth=10;ctx.strokeStyle='#000';ctx.strokeText(TR.title,0,0);ctx.shadowColor='rgba(60,255,180,.8)';ctx.shadowBlur=24;ctx.fillStyle='#fff';ctx.fillText(TR.title,0,0);ctx.restore();
 if(u<.06){ctx.fillStyle=`rgba(230,255,245,${.9*(1-u/.06)})`;ctx.fillRect(X,Y,WW,HH);}if(u>.93){ctx.fillStyle=`rgba(230,255,245,${(u-.93)/.07})`;ctx.fillRect(X,Y,WW,HH);}}
function reticle(p,u,a,col='#ff4d5e',label=''){if(a<=0)return;const lock=eo(u/.5),r=120-50*lock,rot=(1-lock)*2+u*.8;ctx.save();ctx.translate(p.x,p.y);ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=12;ctx.lineWidth=3;
 ctx.rotate(rot);for(const [a0,a1] of [[.3,1.27],[1.87,2.84],[3.44,4.41],[5.01,5.98]]){ctx.beginPath();ctx.arc(0,0,r,a0,a1);ctx.stroke();}
 ctx.rotate(-rot);ctx.lineWidth=2;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ctx.beginPath();ctx.moveTo(dx*(r+18),dy*(r+18));ctx.lineTo(dx*(r-12),dy*(r-12));ctx.stroke();}
 ctx.beginPath();ctx.arc(0,0,5+3*Math.sin(u*20),0,6.283);ctx.fillStyle=col;ctx.fill();ctx.restore();if(label)chip({x:p.x,y:p.y+120},u-.2,label,col);}
function bigLance(x,y,ang,L,a,t,thick=1){if(a<=0)return;const mx=x-Math.cos(ang)*L/2,my=y-Math.sin(ang)*L/2,fl=1+.12*Math.sin(t*55);
 spr('streak_2',mx,my,L*1.12,130*fl*thick,ang,.55*a,{col:G});fb('fbs',4,t*30,mx,my,L*1.05,70*thick,ang,.8*a,'lighter');spr('streak_1',mx,my,L,46*fl*thick,ang,a,{col:G2});spr('streak_3',mx,my,L*.98,16*thick,ang,a,{col:'#ffffff'});
 spr('hstreak',x-Math.cos(ang)*50,y-Math.sin(ang)*50,220*thick,90*fl*thick,ang,a,{col:'#ffffff'});spr('glow',x,y,260*thick,260*thick,0,.8*a,{col:G});}
function pxLanza3(t){const T0=T_IGN,TR0=T0,TC=T0+.55,TT=T0+1.45,TH=TT+.13,tg=P(EV.t),tp=SPAN(tg);bossMove(0,0,1,0,1);
 const ru=t-TR0;if(ru>=0&&t<TH+.05)reticle(tp,ru,sm(ru/.15),'#ff4d5e',ru<.5?Tr('CIBLE VERROUILLÉE'):'');
 const cu=(t-TC)/(TT-TC),Pp={x:BOC.x+30,y:BOSS.y-10},angT=Math.atan2(tp.y-Pp.y,tp.x-Pp.x);
 if(t>=TC&&t<TT){const L=520*eo(cu/.5),ang=lerp(-Math.PI/2,angT,eio((cu-.78)/.22)),back=30*sm((cu-.85)/.15);const tipx=Pp.x+Math.cos(ang)*(L/2-back),tipy=Pp.y+Math.sin(ang)*(L/2-back);bigLance(tipx,tipy,ang,L,sm(cu/.15),t,1);crackle(Pp.x,Pp.y,t,.012,260,sm(cu/.2),G2);
  if(t>nextP){nextP=t+.015;const an=rnd(0,6.283),d=rnd(200,360);parts.push({x:Pp.x+Math.cos(an)*d,y:Pp.y+Math.sin(an)*d,vx:-Math.cos(an)*d*3,vy:-Math.sin(an)*d*3,s:rnd(10,18),life:.33,age:0,k:'pati1',st:true,r:0,col:G2});}if(cu>.1){shakeT=t;shakeA=Math.max(shakeA*.92,2+5*cu);}}
 const ju=(t-TT)/(TH-TT);if(ju>=0&&ju<1){const P0={x:Pp.x+Math.cos(angT)*260,y:Pp.y+Math.sin(angT)*260},k=ju*ju,x=lerp(P0.x,tp.x,k),y=lerp(P0.y,tp.y,k);spr('streak_2',(P0.x+x)/2,(P0.y+y)/2,Math.hypot(x-P0.x,y-P0.y)+200,90,angT,.7,{col:G});bigLance(x,y,angT,520,1,t,1);}
 const hu=t-TH;if(hu>=0){once('hit',()=>{shakeT=t;shakeA=30;emit(tp.x,tp.y,60,900,.3,G);emit(tp.x,tp.y,20,700,.3,'#ffffff');});if(hu<.07)fillFull(`rgba(230,255,245,${.9*(1-hu/.07)})`);
  const k=eo(hu/.5),fa=1-sm((hu-.15)/.6);spr('dome1',tp.x,tg.y+tg.h+20,1100*k,800*k,0,fa*.7,{col:G,ay:.9});spr('dome2',tp.x,tg.y+tg.h+20,900*k,640*k,0,fa*.6,{col:G2,ay:.9});boom(tp.x,tp.y,hu,2.2);
  for(let j=0;j<8;j++){const an=j*.785,d=80+420*k;spr(['bolt1','bolt2','bolt3'][j%3],tp.x+Math.cos(an)*d*.9,tp.y+60+Math.sin(an)*d*.35,120,-1,an,fa,{col:G2});}
  txtPop({x:tp.x,y:tg.y+50},(hu-.05)/1.2,hitTxt(EV),44,'#9dffd8');for(const s of EV.splash||[])txtPop({x:SPAN(P(s.i)).x,y:P(s.i).y+70},(hu-.12)/1.0,sign(s.dmg),28);}
 return {hits:[[EV.t,hu],...(EV.splash||[]).map(s=>[s.i,hu-.08])]};}
function floatParts(t,a){if(!bgP){const sd=seed;seed=77;bgP=Array.from({length:46},()=>({x:rnd(0,W),y:rnd(0,H),v:rnd(40,140),s:rnd(14,34),ph:rnd(0,6),k:['part1','part2','part3','pati1'][Math.floor(rnd(0,4))]}));seed=sd;}
 bgP.forEach(e=>{const y=((e.y-e.v*t)%H+H)%H,x=e.x+Math.sin(t*3+e.ph)*12;spr(e.k,x,y,e.s,-1,e.ph+t,(.55+.45*Math.sin(t*9+e.ph))*a,{col:'#7dffcf'});});}
function titleCut(T){const end=T_IGN,tin=eo(T/.16),tout=sm((T-(end-.18))/.18);if(T>end)return;const A=1-tout,X=FULL.x,Y=FULL.y,WW=FULL.w,HH=FULL.h,im=IM[CUT_ART];
 ctx.save();const topL=Y+72,topR=Y,slide=40*(1-tin);ctx.save();ctx.globalAlpha=A;ctx.beginPath();ctx.moveTo(X,topL-slide);ctx.lineTo(X+WW,topR-slide);ctx.lineTo(X+WW,Y+HH);ctx.lineTo(X,Y+HH);ctx.closePath();ctx.clip();ctx.fillStyle='#000';ctx.fillRect(X,Y,WW,HH);
 if(im){const s=Math.max(1.35,WW/im.width*1.05)*(1+.04*T),ex=X+WW*.47-20*T,ey=Y+HH*.28;ctx.globalAlpha=A*tin;ctx.drawImage(im,ex-im.width*.58*s,ey-im.height*.38*s,im.width*s,im.height*s);}
 const vg=ctx.createRadialGradient(X+WW/2,Y+HH*.4,260,X+WW/2,Y+HH/2,900);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');ctx.globalAlpha=A;ctx.fillStyle=vg;ctx.fillRect(X,Y,WW,HH);ctx.restore();
 ctx.globalAlpha=A;ctx.shadowColor='#ff3a10';ctx.shadowBlur=16;ctx.strokeStyle='#ff4a1e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(X,topL-slide);ctx.lineTo(X+WW,topR-slide);ctx.stroke();
 ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,235,220,.9)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(X,topL-slide-1);ctx.lineTo(X+WW,topR-slide-1);ctx.stroke();ctx.restore();
 floatParts(T,A*.8);
 const ang=-.104,bc={x:W/2,y:362},bh=118,L=Math.max(1800,FULL.w*1.4),wipe=eo(T/.2);ctx.save();ctx.globalAlpha=A;ctx.translate(bc.x,bc.y);ctx.rotate(ang);ctx.beginPath();ctx.rect(-L/2,-bh/2-12,L*wipe,bh+24);ctx.clip();
 const g=ctx.createLinearGradient(0,-bh/2,0,bh/2);g.addColorStop(0,'rgba(0,0,0,.86)');g.addColorStop(.55,'rgba(0,0,0,.66)');g.addColorStop(1,'rgba(0,0,0,.9)');ctx.fillStyle=g;ctx.fillRect(-L/2,-bh/2,L,bh);
 ctx.shadowColor='#ff3a10';ctx.shadowBlur=10;ctx.fillStyle='rgba(255,90,60,.9)';ctx.fillRect(-L/2,-bh/2-1,L,2);ctx.fillStyle='#ff3a1a';ctx.shadowBlur=16;ctx.fillRect(-L/2,bh/2-2,L,4);ctx.shadowBlur=0;ctx.fillStyle='rgba(255,240,230,.85)';ctx.fillRect(-L/2,-bh/2-1,L,1);ctx.restore();
 const ta=(T-.1)/.22;if(ta>0){const name=TITLE[V]||'CERO',fit=Math.min(1,(FULL.w-60)/Math.max(1,name.length*44));ctx.save();ctx.translate(bc.x+50+70*(1-eo(ta))-40*tout,bc.y-8);ctx.rotate(ang);ctx.scale(fit,fit);ctx.globalAlpha=A*sm(ta/.4);
  ctx.font='italic 900 58px "Arial Black", Impact, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.9)';ctx.shadowBlur=18;ctx.fillStyle='#fff';ctx.fillText(name,0,-6);ctx.shadowColor='rgba(255,80,30,.6)';ctx.shadowBlur=10;ctx.fillText(name,0,-6);
  ctx.shadowBlur=0;ctx.font='700 15px system-ui, sans-serif';ctx.fillStyle='rgba(215,205,200,.85)';ctx.fillText(subOf().split('').join('   '),-40,42);ctx.restore();}
 if(T<.08)spr('flash',W/2,H/2,2600,2600,0,1-T/.08,{col:'#ffffff'});}

let EV=null,V='O',DUR=3.5,BOSS={x:572,y:400,w:136,h:192},BOC=ctr(BOSS),PL=[],FULL={x:0,y:0,w:W,h:H},S=1,DIR=-1,CUT_ART='art2',SEG=false;
let TR={P:3,CUT0:1.0,CUT1:2.2,title:'SEGUNDA ETAPA',pre:'ULQUIORRA CIFER',sub:'',art:'art3'};
let bossImg=null;

const mouth=off=>DIR>0?{x:BOC.x,y:BOSS.y+BOSS.h+off}:{x:BOC.x,y:BOSS.y-off};
const TITLE={O:'CERO OSCURAS',LZ:'LANZA DEL RELÁMPAGO'};
function subOf(){return Tr('ULTI · ULQUIORRA CIFER · '+(V==='LZ'||SEG?'SEGUNDA ETAPA':'MURCIÉLAGO'));}

function pxAnnounceCard(t){const tg=P(EV.t),tp=SPAN(tg),fade=1-sm((t-(DUR-.3))/.3),u=t-.05;bossMove(0,0,1,0,.4);if(u<0)return;const a=sm(u/.15)*fade;
 reticle(tp,u,a,'#ff4d5e',Tr('LANZA DEL RELÁMPAGO · AU PROCHAIN ULTI'));const m=mouth(0);
 ctx.save();ctx.globalAlpha=.5*a;ctx.strokeStyle='#ff4d5e';ctx.setLineDash([10,10]);ctx.lineDashOffset=-t*60;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(m.x,m.y);ctx.lineTo(tp.x,tp.y+(DIR>0?-60:60));ctx.stroke();ctx.restore();
 chip({x:BOC.x,y:DIR>0?BOSS.y-18:BOSS.y+BOSS.h+22},u-.1,Tr('COUP ANNONCÉ'),'#ff4d5e',DUR-.2);
 if(EV.guardTip)chip({x:tp.x,y:tp.y+152},u-.45,Tr('GARDE : DÉGÂTS ÷ 2'),'#ffd36a',DUR-.6);once('lock',()=>{shakeT=t;shakeA=5;});}

function pxRegenCard(t){const e=EV,T1=.05;bossMove(0,0,1,0,sm((t-T1)/.2)*(1-sm((t-T1-.8)/.3)));
 const a1=sm((t-T1)/.2)*(1-sm((t-T1-.85)/.3));if(a1>0){spr('glow',BOC.x,BOC.y,320,380,0,.5*a1,{col:G});fb('fbw',4,t*12,BOC.x,BOC.y+40,260,260,0,.5*a1,'lighter');[0,.33,.66].forEach(o=>{const v=(t*1.6+o)%1;spr('up_ring1',BOC.x,BOSS.y+BOSS.h-v*180,170,40,0,(1-v)*.8*a1,{col:G2});});
  if(t>nextP){nextP=t+.03;parts.push({x:BOC.x+rnd(-60,60),y:BOSS.y+BOSS.h,vx:rnd(-10,10),vy:rnd(-220,-120),s:rnd(8,14),life:rnd(.5,.8),age:0,k:'pati1',st:true,r:0,col:G2});}}
 txtPop({x:BOC.x,y:BOSS.y+70},(t-T1-.2)/1.0,'+'+e.heal,34,'#7dffcf');chip({x:BOC.x,y:DIR>0?BOSS.y+BOSS.h+22:BOSS.y-18},t-T1,Tr('RÉGÉNÉRATION · # %').replace('#',e.seg?7:5),G,DUR-.1);}

function phaseBannerCard(u){if(u<0)return;const tin=eio(u/.25),tout=sm((u-1.4)/.3),a=1-tout,bh=96,L=1800,y=362;ctx.save();ctx.globalAlpha=a;ctx.translate(W/2,y);ctx.rotate(-.104);ctx.beginPath();ctx.rect(-L/2,-bh/2,L*tin,bh);ctx.clip();
 ctx.fillStyle='rgba(2,10,7,.9)';ctx.fillRect(-L/2,-bh/2,L,bh);ctx.fillStyle=G;ctx.fillRect(-L/2,bh/2-4,L,4);ctx.fillStyle='rgba(230,255,245,.9)';ctx.fillRect(-L/2,-bh/2,L,1.5);ctx.restore();
 const ta=sm((u-.12)/.2)*a;ctx.save();ctx.globalAlpha=ta;ctx.translate(W/2+60*(1-eo((u-.12)/.3)),y-6);ctx.rotate(-.104);ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='italic 900 52px "Arial Black", Impact, sans-serif';ctx.shadowColor='rgba(60,255,180,.75)';ctx.shadowBlur=20;ctx.fillStyle='#fff';ctx.fillText('SEGUNDA ETAPA',0,0);
 ctx.shadowBlur=0;ctx.font='700 13px system-ui, sans-serif';ctx.fillStyle='#9dffd8';ctx.fillText(Tr('RÉGÉNÉRATION 7 % · ULTI : LANZA DEL RELÁMPAGO').split('').join(' '),0,40);ctx.restore();}
function renderTrCard(t,L){const T_SWAP=TR.CUT1,after=t>=T_SWAP,u=t-T_SWAP;
 const push=after?.12*Math.pow(Math.max(0,1-u/.35),2):.14*eio(t/TR.CUT0),beat=!after?[.35,.72].reduce((m,b)=>m+.05*Math.max(0,1-Math.abs(t-b)/.08),0):0;L.zoom=1+push+beat;
 const black=sm(t/.5)*(1-sm((u-.1)/.6));
 PL.forEach((r,i)=>{const hu=u-.12-i*.04,kb=hu>=0?Math.sin(Math.PI*cl(hu/.4))*(1-cl(hu/.4)):0,fl=hu>=0?Math.max(0,1-hu/.2):0;cardSrc(r,kb?rnd(-5,5)*kb:0,26*kb*DIR,fl*.8,.05*kb*(i-1),.88*black);});
 if(black>0){L.back=`rgba(0,0,0,${.88*black})`;}
 const charge=sm(t/TR.CUT0);
 if(!after){for(let j=0;j<5;j++){const a=sm((t-.2-j*.12)/.25);spr('streak_'+(1+j%4),BOC.x,BOC.y,900*a,10,j*1.257+.5,.85*a,{col:BLACK,mode:'source-over'});spr('streak_'+(1+j%4),BOC.x,BOC.y,900*a,3,j*1.257+.5,.8*a,{col:G});}
  const trem=1+7*charge*charge;bossMove(rnd(-trem,trem),rnd(-trem,trem),1+.04*charge,0,charge);
  spr('crack',BOC.x-30,BOC.y-40,90,90,.4,charge,{col:BLACK,mode:'source-over'});spr('crack',BOC.x+34,BOC.y+30,80,80,2.3,charge,{col:BLACK,mode:'source-over'});spr('crack',BOC.x,BOC.y,110,110,1.2,charge,{col:G,mode:'lighter'});
  crackle(BOC.x,BOC.y,t,.025,100,charge,G);
  if(t>nextP){nextP=t+.02;const an=rnd(0,6.283),d=rnd(140,260);parts.push({x:BOC.x+Math.cos(an)*d,y:BOC.y+Math.sin(an)*d,vx:-Math.cos(an)*d*2.8,vy:-Math.sin(an)*d*2.8,s:rnd(10,18),life:.35,age:0,k:'pati1',st:true,r:0,col:G2});}}
 else{once('swap',()=>{shakeT=t;shakeA=26;emit(BOC.x,BOC.y,60,900,.3,G);emit(BOC.x,BOC.y,20,700,.3,'#ffffff');});
  const k=eo(u/.55),fa=1-sm((u-.15)/.7),base=BOSS.y+BOSS.h/2+144;
  spr('dome2',BOC.x,base,1100*k,800*k,0,fa*.9,{col:BLACK,mode:'source-over',ay:.9});spr('dome1',BOC.x,base,1000*k,720*k,0,fa*.5,{col:G,ay:.9});
  spr('glow',BOC.x,BOC.y,1200*k,1200*k,0,.7*fa,{col:G});seq('shock_my',3,BOC.x,BOC.y,800,u,u/.45,{col:G2});spr('shock_spiky',BOC.x,BOC.y,300+1500*k,300+1500*k,0,(1-k)*.85,{col:G});
  [0,.12].forEach((d,j)=>{const r=eo((u-d)/.6);if(r>0&&r<1)spr('sw2_3',BOC.x,BOC.y,200+1600*r,200+1600*r,0,(1-r)*.9,{col:j?G:G2});});spr('debri',BOC.x,BOC.y,900*k,-1,u,fa*.8,{col:'#d0fff0',mode:'source-over'});
  const aa=sm((u-.15)/.4)*(1-sm((t-(DUR-.5))/.45));
  for(let j=0;j<3;j++){const kk=['aura1','aura2','aura3'][(Math.floor(t*18)+j)%3];spr(kk,BOC.x,BOC.y+40,380-j*40,360-j*40,0,(.8-j*.2)*aa,{col:j?G:BLACK,mode:j?'lighter':'source-over',ay:.65});}crackle(BOC.x,BOC.y,t,.04,120,aa*.8,G);
  const fl=Math.max(0,1-u/.4),pop=1+.15*Math.max(0,1-u/.35);bossMove(0,0,pop,fl,1);}
 L.ui=()=>{if(after&&u<.08){fillFull(`rgba(230,255,245,${.85*(1-u/.08)})`);}if(after)phaseBannerCard(u-.45);cinematic(t);};}

function durOf(k){return {O:3.5,LZ:4.5,A:1.7,T3:5.2,R:1.25}[k]||0;}
const CUT=new Set(['O','LZ']);
const nullCtx=document.createElement('canvas').getContext('2d');
function renderEvent(t,L){const dt=Math.max(0,Math.min(.05,t-lastT));lastT=t;
 if(V==='T3')renderTrCard(t,L);
 else{const cut=CUT.has(V);if(cut&&t<T_IGN-.18){L.ui=()=>titleCut(t);return;}
  const dim=cut?sm((t-T_IGN+.25)/.4)*(1-sm((t-(DUR-.5))/.45)):sm(t/.25)*(1-sm((t-(DUR-.3))/.3))*.6;L.back=`rgba(0,10,7,${((V==='O'?.55:.4)+(V==='LZ'?.1:0))*dim})`;
  const lift=cut?sm((t-T_IGN)/.3)*(1-sm((t-(DUR-.6))/.4)):0;if(cut)bossMove(0,6*lift*DIR,1,0,lift);
  const fn={O:renderOscuras,LZ:pxLanza3}[V];
  if(fn){const keep=ctx;ctx=nullCtx;const snap=[parts.slice(),bolts.slice(),new Set(done),seed,nextP,nextB,shakeT,shakeA];let res;try{res=fn(t);}finally{ctx=keep;[parts,bolts,done,seed,nextP,nextB,shakeT,shakeA]=snap;}
   for(const [i,hu] of res?.hits||[]){const r=PL[i];if(!r)continue;const kb=hu>=0?Math.sin(Math.PI*cl(hu/.35))*(1-cl(hu/.35)):0,fl=hu>=0?Math.max(0,1-hu/.18):0;cardSrc(r,kb?rnd(-6,6)*kb:0,18*kb*DIR,fl,.05*kb*(i%2?1:-1));}
   fn(t);}
  else ({A:pxAnnounceCard,R:pxRegenCard})[V]?.(t,L);
  if(cut){const tt=t;const prevUi=L.ui;L.ui=()=>{prevUi&&prevUi();titleCut(tt);};}}
 drawParts(dt);}

function impactAt(k){return k==='O'?T_IGN+.6+.25:k==='LZ'?T_IGN+1.45+.13:-1;}

function place(aw,ah,caster,foes){S=Math.min(aw/W,ah/H);const ox=(aw-W*S)/2,oy=(ah-H*S)/2;FULL={x:-ox/S,y:-oy/S,w:aw/S,h:ah/S};
 const cv=r=>({el:r.el,x:(r.x-r.w/2-ox)/S,y:(r.y-r.h/2-oy)/S,w:r.w/S,h:r.h/S});BOSS=cv(caster);BOC=ctr(BOSS);PL=foes.map(cv);
 const fy=PL.length?PL.reduce((n,r)=>n+ctr(r).y,0)/PL.length:BOC.y-200;DIR=fy>BOC.y?1:-1;return {ox,oy};}
function begin(k,ev,seg){EV=ev;V=ev.k;DUR=durOf(V);SEG=!!seg;CUT_ART=V==='LZ'||SEG?'art3':'art2';if(V==='T3')TR={P:3,CUT0:1.0,CUT1:2.2,title:'SEGUNDA ETAPA',pre:'ULQUIORRA CIFER',sub:'',art:'art3'};reset();bgP=null;MV.clear();}
const isUlqName=c=>{try{const n=String(c?.name||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z]/g,'');if(!/^ulquiorra(cifer)?murcielago$/.test(n))return false;return String(c?.rarityOverride||c?.rarity||'')==='Secret';}catch{return false;}};
const speed=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;

const casterIsUlq=imp=>{try{const el=document.querySelector('#viewRoot .story-battle .story-fighter.uses-skill'),id=el?.getAttribute('data-fighter-id');const c=window.pkFighterCard?pkFighterCard(el):id!=null&&typeof cardById==='function'?cardById(Number(id)):null;return (!!c&&isUlqName(c))||!!imp?.ulq;}catch{return false;}};
 
function hitMoment(imp,on){const b=document.body;b.classList.remove('ulq-hit-O','ulq-hit-LZ');const m=imp?.ulq?.mode;if(on&&(m==='O'||m==='LZ'))b.classList.add('ulq-hit-'+m);}
if(window.PK){const SKILL={fx:[],images:[],sfx:{O:BASE+'sons/O.mp3'+QV,LZ:BASE+'sons/LZ.mp3'+QV},sfxKey:imp=>imp?.ulq?.mode,sfxGain:.85,
 setup(k){preload();const imp=k.imp||{},q=imp.ulq||{},mode=q.mode==='LZ'?'LZ':q.mode==='A'?'A':'O';
  const ti=Number.isInteger(q.target)&&q.target>=0&&q.target<k.F0.length?q.target:k.ti;
  const hits=(imp.atomicHits||[]).map((h,i)=>h?{i,dmg:h.damage||0,dodge:!!h.dodged,blocked:!!h.blocked,reflect:h.reflect?1:0}:null).filter(Boolean);
  const caster=k.C0||k.C,seg=mode!=='O';const g={mode,ti,hits,last:0,shk:-1,seg};this._g=g;
  const ev=mode==='O'?{k:'O',hits}:mode==='A'?{k:'A',t:ti,guardTip:true}:{k:'LZ',t:ti,dmg:(hits.find(h=>h.i===ti)||{}).dmg||0,dodge:!!(hits.find(h=>h.i===ti)||{}).dodge,splash:[]};
  begin(k,ev,seg);place(k.W,k.H,caster,k.F0);hitMoment(imp,true);document.body.classList.add('ulq-intro');
  setTimeout(()=>{document.body.classList.remove('ulq-intro');},(T_IGN+.3)*1000/speed());setTimeout(()=>hitMoment(imp,false),(DUR+.6)*1000/speed());},
 frame(k,T){const g=this._g;if(!g)return;k.top(60);const t=Math.min(T,DUR);if(!IM.glow)return;
  const caster=k.C0||k.C,o=place(k.W,k.H,caster,k.F0);
  const L={back:null,ui:null,zoom:1};MV.clear();
  const draw=(g2,fn)=>{g2.save();g2.transform(S,0,0,S,o.ox,o.oy);ctx=g2;try{fn();}finally{g2.restore();}};
  draw(k.f2,()=>renderEvent(t,L));
  if(L.back)draw(k.b2,()=>fillFull(L.back));if(L.ui)draw(k.f2,()=>L.ui());
  if(shakeA>0&&shakeT>g.shk+.08&&t-shakeT<.2){g.shk=shakeT;k.shake(T,.3,shakeA*S/(k.S||1));}
  applyMoves();}};
 const total=imp=>{const m=imp?.ulq?.mode;return durOf(m==='LZ'?'LZ':m==='A'?'A':'O')+.1;};
 PK.define({...SKILL,who:isUlqName,action:'skill',cls:'uses-skill',total,when:imp=>!!imp?.ulq&&casterIsUlq(imp)});}

let run=null;const QUEUE=[];
function layers(){const battle=document.querySelector('#viewRoot .story-battle'),arena=battle?.querySelector('.story-arena');if(!arena)return null;
 let back=arena.querySelector(':scope>.ulq-back'),front=arena.querySelector(':scope>.ulq-front');
 if(!back){back=document.createElement('canvas');back.className='ulq-back';const hp=arena.querySelector(':scope>.tcg-hero');if(hp)hp.after(back);else arena.prepend(back);}
 if(!front){front=document.createElement('canvas');front.className='ulq-front';arena.append(front);}
 return {battle,arena,back,front};}
const busy=()=>{try{return !!(storyAnimating||(window.PK&&PK.running())||document.body.classList.contains('abx-on'));}catch{return false;}};
function fighterEl(side,id){return document.querySelector(`#viewRoot .story-battle .story-fighter[data-fighter-side="${side}"][data-fighter-id="${id}"]>button`);}
function rectOf(el,ar){const b=el.getBoundingClientRect();return {el,x:b.left+b.width/2-ar.left,y:b.top+b.height/2-ar.top,w:b.width,h:b.height};}
function playNext(){if(run||!QUEUE.length||busy())return;const job=QUEUE.shift();const Ls=layers();if(!Ls)return;
 if(!fighterEl(job.side,job.id)){QUEUE.length=0;return;}
 run={job,Ls,t0:performance.now(),sp:job.ev.k==='T3'?1:speed()};begin(null,job.ev,job.seg);
 if(job.ev.k==='T3'){document.body.classList.add('ulq-cine');playSfx('T3',1,0);}
 requestAnimationFrame(frameP);}
function stopP(){if(!run)return;const r=run;run=null;clearMoves();document.body.classList.remove('ulq-cine');try{r.Ls.back.remove();r.Ls.front.remove();Object.assign(r.Ls.arena.style,{translate:'',scale:'',transformOrigin:''});}catch{}setTimeout(playNext,120);}
function frameP(){if(!run)return;const t=(performance.now()-run.t0)/1000*run.sp;if(t>DUR+.05){stopP();return;}requestAnimationFrame(frameP);
 const Ls=layers();if(!Ls)return;if(Ls.arena!==run.Ls.arena){try{run.Ls.back.remove();run.Ls.front.remove();}catch{}}run.Ls=Ls;
 const ar=Ls.arena.getBoundingClientRect(),aw=ar.width,ah=ar.height,dpr=Math.min(1.5,devicePixelRatio||1);const me=fighterEl(run.job.side,run.job.id);if(!me||!aw){stopP();return;}
 const foeSide=run.job.side==='player'?'enemy':'player';const foes=[...Ls.arena.querySelectorAll(`.story-fighter[data-fighter-side="${foeSide}"]>button`)];
 for(const el of [me,...foes]){el.style.translate='';el.style.scale='';el.style.rotate='';}
 const o=place(aw,ah,rectOf(me,ar),foes.map(el=>rectOf(el,ar)));
 for(const cv of [Ls.back,Ls.front]){const w=Math.round(aw*dpr),h=Math.round(ah*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(S*dpr,0,0,S*dpr,o.ox*dpr,o.oy*dpr);}
 const L={back:null,ui:null,zoom:1};MV.clear();ctx=Ls.front.getContext('2d');renderEvent(t,L);
 const sh=Math.max(0,1-(t-shakeT)/.3)*shakeA;Ls.arena.style.translate=sh?`${(rnd(-sh,sh)*S).toFixed(1)}px ${(rnd(-sh,sh)*S).toFixed(1)}px`:'';
 if(L.zoom!==1){Ls.arena.style.transformOrigin=`${(o.ox+BOC.x*S).toFixed(0)}px ${(o.oy+BOC.y*S).toFixed(0)}px`;Ls.arena.style.scale=L.zoom.toFixed(4);}else Ls.arena.style.scale='';
 if(L.back){ctx=Ls.back.getContext('2d');fillFull(L.back);}if(L.ui){ctx=Ls.front.getContext('2d');L.ui();}applyMoves();}

window.ulqFighterHTML=unit=>{try{if(!unit||!(unit.hp>0))return '';let h='';
  if(unit.rw==='ulqui'){h+=`<i class="ulq-mark" hidden data-ulq-seg="${unit.ulqSeg===true?1:0}" data-ulq-rg="${Number(unit.ulqRg)||0}" data-ulq-heal="${Number(unit.ulqRgHeal)||0}"></i>`;if(unit.ulqSeg===true)h+=`<span class="time-frozen-badge ulq-seg-badge">${Tr('SEGUNDA ETAPA')}</span>`;}
  if(unit.ulqMark===true)h+=`<span class="time-frozen-badge ulq-lz-badge">⚡ ${Tr('LANZA AU PROCHAIN ULTI')}</span>`;return h;}catch{return '';}};

const SEEN=new Map();let SIG='';
function scan(){const bt=document.querySelector('#viewRoot .story-battle');if(!bt){SEEN.clear();SIG='';QUEUE.length=0;return;}
 const marks=[...bt.querySelectorAll('.story-fighter .ulq-mark')];if(!marks.length)return;
 const sig=[...bt.querySelectorAll('.story-fighter')].map(f=>f.dataset.fighterSide+':'+f.dataset.fighterId).join(',');if(sig!==SIG){SIG=sig;SEEN.clear();}
 for(const m of marks){const f=m.closest('.story-fighter'),side=f?.dataset.fighterSide,id=f?.dataset.fighterId;if(!side||id==null)continue;const key=side+':'+id,seg=m.dataset.ulqSeg==='1',rg=Number(m.dataset.ulqRg)||0,heal=Number(m.dataset.ulqHeal)||0;
  const was=SEEN.get(key);SEEN.set(key,{seg,rg});if(!was)continue;
  if(seg&&!was.seg)QUEUE.push({side,id,seg:true,ev:{k:'T3'}});
  if(rg!==was.rg&&rg>0&&heal>0)QUEUE.push({side,id,seg,ev:{k:'R',heal,seg}});}
 if(QUEUE.length)preload();}
if(typeof positionStoryEffects==='function'){const before=positionStoryEffects;positionStoryEffects=function(){const r=before.apply(this,arguments);try{scan();if(!run&&QUEUE.length)setTimeout(playNext,60);}catch(e){console.warn('[ulq]',e);}return r;};}
setInterval(()=>{try{if(!run&&QUEUE.length)playNext();}catch{}},250);

document.addEventListener('click',e=>{try{if(e.target.closest?.('[data-story-start],[data-mission],[data-raid],.story-start,[data-view="combat"]'))setTimeout(()=>{if(document.querySelector('#viewRoot .story-battle .ulq-mark'))preload();},400);}catch{}},true);
(()=>{const id='pk-ulq-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;s.textContent=
 '.ulq-seg-badge{background:linear-gradient(90deg,#03140e,#0f6b4f)!important;border-color:#3dffb0!important;color:#eafff6!important;box-shadow:0 0 10px rgba(61,255,176,.55)}'+
 '.ulq-lz-badge{background:linear-gradient(90deg,#2a0610,#8e1230)!important;border-color:#ff4d5e!important;color:#ffe2e8!important;box-shadow:0 0 10px rgba(255,77,94,.55)}'+
 '#viewRoot .story-fighter:has(.ulq-seg-badge)>button{box-shadow:0 0 0 2px #3dffb0,0 0 18px rgba(61,255,176,.55)!important}'+
 '#viewRoot .story-arena>canvas.ulq-back,#viewRoot .story-arena>canvas.ulq-front{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;pointer-events:none!important;margin:0!important}'+
 '#viewRoot .story-arena>canvas.ulq-back{z-index:0!important}#viewRoot .story-arena>canvas.ulq-front{z-index:60!important}'+
 ['O','LZ'].map(m=>`html body.ulq-hit-${m} #viewRoot .story-battle:not(#_a):not(#_b){--hit-moment:calc(${impactAt(m).toFixed(2)}s * var(--battle-time,1))!important;--enemy-fall:calc(${(impactAt(m)+.5).toFixed(2)}s * var(--battle-time,1))!important}`).join('')+
 'body.ulq-intro .story-battle .story-actions,body.ulq-cine .story-battle .story-actions{opacity:0!important;pointer-events:none!important;transition:opacity .15s}';document.head.append(s);})();
globalThis.ulqFxPreview=(side,id,ev,seg)=>{preload();QUEUE.push({side,id:String(id),seg:!!seg,ev});return QUEUE.length;};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-ulquiorra.js");}
/* pk-benimaru.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=3011',D='assets/pk/img/benimaru/',U=n=>D+n+'.webp'+V;
const FXN=['arc1','arc2','arc3','bd1','bd2','bd3','bd4','bd5','bd6','bd7','bd8','bolt','bring1','bring2','bring3','bring4','comet1','comet2','comet3','cross','disk','eclipse','eclipse_w','ember',
 'ex1','ex2','ex3','ex4','ex5','ex6','ex7','ex8','ex9','ex10','ex11','ex12','ex13','ex14','ex15','ex16','fb1','fb2','fb3','fb4','flame1','flame2','flame3','flame4','flash','glow','halfc',
 'petal1','petal2','petal3','rays','rays2','shine','smoke','spikes','star','swirl','tongue1','tongue2','tongue3'];
const T_IGN=1.15,T_FLASH=1.82,T_RAYS=1.85,T_RING=2.1,T_SUN=2.55,T_LAUNCH=2.95,T_ARR=3.2,T_HOLLOW=3.85,T_TENSE=4.4,T_HIT=4.7,T_BLUE=5.15,T_SPLASH=5.75,T_SPL_ARR=5.97,DUR_R=5.6,DUR_M=6.6;
const isBeni=c=>{try{if(typeof rwIdentify==='function')return rwIdentify({},c)==='benimaru';return /^benimaru/.test(String(c?.name||'').toLowerCase().replace(/[^a-z]/g,''));}catch{return false;}};
const moonOf=imp=>imp&&imp.beniMoon&&typeof imp.beniMoon==='object'?imp.beniMoon:null;
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),ei=v=>Math.pow(cl(v),3),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const speed=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;



let cssDone=false;
function css(){if(cssDone)return;let ids=[];try{ids=(typeof cards!=='undefined'?cards:[]).filter(isBeni).map(c=>String(c.id).replace(/[^0-9a-z_-]/gi,''));}catch{}if(!ids.length)return;cssDone=true;
 const has=ids.map(id=>`html body .story-battle:has(.story-fighter.uses-skill[data-fighter-id="${id}"]):not(#_a):not(#_b)`).join(',');
 const s=document.createElement('style');s.id='pk-benimaru-css';
 s.textContent='html body.beni-on .story-fighter.uses-skill:not(#_a)>button,html body.beni-on .story-fighter.is-hit:not(.counter-lunge):not(#_a)>button,html body.beni-on .story-fighter.impact-hit:not(#_a),html body.beni-on .story-fighter.uses-skill:not(#_a){animation:none!important}'
  +has+`{--hit-moment:calc(${T_HIT}s * var(--battle-time,1))!important;--enemy-fall:calc(${(T_HIT+.6).toFixed(2)}s * var(--battle-time,1))!important}`
  +'body.beni-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';
 document.head.append(s);}
css();setTimeout(css,1500);setTimeout(css,5000);document.addEventListener('DOMContentLoaded',css);

const casterIs=imp=>{try{if(!(Number(imp?.damage)>0)&&!moonOf(imp))return false;const el=document.querySelector('#viewRoot .story-battle .story-fighter.uses-skill'),id=el?.getAttribute('data-fighter-id');
 const c=window.pkFighterCard?pkFighterCard(el):id!=null&&typeof cardById==='function'?cardById(Number(id)):null;return !!c&&isBeni(c);}catch{return false;}};

PK.define({who:isBeni,action:'skill',cls:'uses-skill',total:imp=>(moonOf(imp)?DUR_M:DUR_R)+.1,fx:[],images:FXN.map(U),when:casterIs,
 sfx:{r:'assets/pk/benimaru-lune-rouge.mp3'+V,m:'assets/pk/benimaru-clair-de-lune.mp3'+V},sfxKey:imp=>moonOf(imp)?'m':'r',sfxGain:.95,
 setup(k){css();const imp=k.imp||{},F=k.F0;let ti=k.ti;if(!F[ti])ti=F.findIndex(Boolean);const mo=moonOf(imp);
  let mi=mo&&Number.isInteger(mo.target)&&F[mo.target]&&mo.target!==ti?mo.target:-1;
  this._g={ti,mi,moon:!!mo,DUR:mo?DUR_M:DUR_R,parts:[],done:new Set(),nextP:0,last:0};
  const CA=k.C0?.el?.querySelector('img')?.getAttribute('src')||'';
  k.cutin({t0:.05,dur:T_IGN,col:mo?'#5ab8ff':'#ff4a1a',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:CA,pos:'50% 30%',z:1},{src:CA,pos:'50% 62%',z:1}],title:mo?'CLAIR DE LUNE':'LUNE ROUGE',sub:'ULTI · BENIMARU SHINMON'});
  const b=document.body;b.classList.add('beni-on','beni-intro');const sp=speed();
  setTimeout(()=>b.classList.remove('beni-intro'),(T_IGN+.3)*1000/sp);clearTimeout(this._off);this._off=setTimeout(()=>{if(!PK.running())b.classList.remove('beni-on');},(this._g.DUR+.6)*1000/sp);
  k.flash(T_IGN,.18,'#ffd9a0',.55);k.shake(T_IGN,.3,7);k.shake(T_LAUNCH,.25,8);k.shake(T_HIT,.55,26);k.flash(T_HIT,.22,'#ffffff',.85);
  if(mo){k.flash(T_BLUE,.2,'#a8dcff',.5);k.shake(T_BLUE,.3,10);if(mi>=0){k.shake(T_SPL_ARR,.35,14);k.flash(T_SPL_ARR,.15,'#bfe6ff',.45);}}
  k.top(60);},
 frame(k,T){const s=this._g,C=k.C0,f=k.F0[s.ti]||k.F0.find(Boolean),im=k.img;if(!C||!f)return;k.top(60);const g=k.f2,B=k.b2,W=k.W,H=k.H,S=C.h/198,dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;
  if(T>=s.DUR-.02)document.body.classList.remove('beni-on');
  const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=im[U(n)];if(a<=0||!img||!img.width||!(w>0))return;if(h<0)h=w*img.height/img.width;const G=o.g||g;G.save();G.globalCompositeOperation=o.mode||'lighter';G.globalAlpha=Math.min(1,a);G.translate(x,y);G.rotate(rot);if(o.flip)G.scale(-1,1);G.drawImage(o.col?tint(img,o.col):img,-w*(o.ax??.5),-h*(o.ay??.5),w,h);G.restore();};
  const seq=(pre,n,x,y,w,u,rot=0,o={})=>{if(u<0||u>=1)return;spr(pre+(1+Math.min(n-1,Math.floor(u*n))),x,y,w,-1,rot,o.a??1,o);};
  const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
  const emit=(x,y,n,sp,up=1,col=null)=>{for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(sp*.3,sp)*S;s.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up*rnd(40,160)*S,sz:rnd(8,22)*S,life:rnd(.4,.9),age:0,r:rnd(0,6),col});}};
  const TONG=['tongue1','tongue2','tongue3','flame1','flame3'];
  
  const fireRing=(cx,cy,R,a,o={})=>{if(a<=0||R<=1)return;const G=o.g||B,n=o.n||Math.max(14,Math.round(R/(9*S)));
   if(!o.noGlow)spr('glow',cx,cy,R*4.6,R*4.6,0,a*.55,{g:G,col:o.glow||'#ff5a14'});
   spr(o.blue?'eclipse_w':'eclipse',cx,cy,R*4.27,R*4.27,T*.4,a*(o.ecl??1),{g:G,col:o.blue?'#7cc8ff':null});
   const arc=o.arc??1,a0=o.a0??0;for(let i=0;i<n;i++){if(i/n>arc)break;const an=a0+i/n*6.283+(o.arc!=null?0:T*.35),x=cx+Math.cos(an)*R*.98,y=cy+Math.sin(an)*R*.98,fl=Math.floor(T*13+i*1.7)%TONG.length,h=(o.fh||.42)*R*(.75+.35*Math.sin(T*9+i*2.1));
    spr(TONG[fl],x,y,h*.62,h,an+Math.PI/2,a*.95,{g:G,ay:.9,flip:(i+Math.floor(T*6))%2===1});}
   if(o.front)spr('eclipse',cx,cy,R*4.27,R*4.27,-T*.3,a*.45,{g:g});};
  const sun=(cx,cy,R,a,core=1,G=B)=>{if(a<=0)return;spr('glow',cx,cy,R*5,R*5,0,a*.8*core,{g:G,col:'#ff9a2a'});spr('disk',cx,cy,R*3.2,R*3.2,0,a*core,{g:G});spr('glow',cx,cy,R*2.4,R*2.4,0,a*.9*core,{g:G,col:'#fff2c0'});};
  const cx=C.x,cy=C.y,cb=C.y+C.h/2,fx=f.x,fy=f.y,fb=f.y+f.h/2,TH=f.h;
  
  if(T>T_IGN-.1){const dim=(1-sm((T-(s.DUR-.45))/.45))*sm((T-(T_IGN-.1))/.2)*(T>T_TENSE&&T<T_HIT?1.15:1);g.save();g.beginPath();g.rect(0,0,W,H); const hr=T>=T_ARR&&T<T_HIT+.3?f.h*1.25:T>=T_RING&&T<T_LAUNCH+.1?C.h*.95:0,hc=hr?(T>=T_ARR?f:C):null;for(const r of [C,f])if(r!==hc)g.rect(r.x+r.w/2,r.y-r.h/2,-r.w,r.h);if(hc){g.moveTo(hc.x+hr,hc.y);g.arc(hc.x,hc.y,hr,0,6.283,true);}g.fillStyle=`rgba(8,0,0,${Math.min(.75,.55*dim)})`;g.fill('evenodd');g.restore();}
  if(T<T_IGN-.1)return;
  const RR=.62*C.h;
  
  
  {const u0=T-T_IGN;if(u0>=0&&u0<.95){once('ign',()=>emit(cx,cy,34,460));
   for(let i=0;i<8;i++){const u=(u0-i*.022)/.68;if(u<0||u>=1)continue;const an=i/8*6.283+.25+(i%2?.12:-.12),grow=eo(u/.45),d=(14+235*eo(u))*S,curl=(1-eo(u))*.95*(i%2?1:-1),
     x=cx+Math.cos(an)*d,y=cy+Math.sin(an)*d,a=sm(u/.07)*(1-sm((u-.5)/.5)),len=lerp(70,330,grow)*(1-.35*sm((u-.55)/.45))*S;
     spr('comet'+(1+(Math.floor(T*20)+i)%3),cx+Math.cos(an)*d*.55,cy+Math.sin(an)*d*.55,(90+300*grow)*S,(50+40*(1-u))*S,an,a*.85,{ax:.8});
     spr('petal'+(1+(Math.floor(u*10)+i)%3),x,y,len,len*.62,an+curl+(i%2?.5:-.5),a,{flip:i%2===1});
     if(u>.45&&u<.9&&Math.random()<.35)emit(x,y,1,120);}
   seq('fb',4,cx,cy,(180+260*eo(u0/.4))*S,u0/.5,u0*3);spr('flash',cx,cy,(260+300*eo(u0/.3))*S,-1,0,(1-sm(u0/.5))*.9,{col:'#ffb050'});
   const r=Math.max(0,1-u0/.25);if(r)k.mv(C,{x:rnd(-1,1)*6*r*S,y:rnd(-1,1)*6*r*S+8*r*S});}}
  
  {const u=T-T_FLASH;if(u>=0&&u<.45){const q=eo(u/.45);spr('cross',cx,cy,lerp(1500,260,q)*S,-1,.1+u*1.5,(1-sm((u-.15)/.3))*1.2);spr('star',cx,cy,lerp(520,140,q)*S,-1,-u*4,1-sm(u/.4));spr('shine',cx,cy,lerp(200,900,q)*S,-1,u,(1-q)*.9);}}
  
  {const u=T-T_RAYS,a=sm(u/.2)*(1-sm((T-(T_LAUNCH-.15))/.3));if(u>=0&&a>0){for(let j=0;j<3;j++){const p=(T*1.7+j/3)%1,sz=lerp(1600,420,p)*S,aa=Math.sin(Math.PI*p);spr(j%2?'rays2':'rays',cx,cy,sz,sz,j*1.3+T*.15*(j%2?-1:1),a*aa*.75);}
   spr('glow',cx,cy,(480+60*Math.sin(T*24))*S,-1,0,a*.4,{g:B,col:'#d8d2ff'});}}
  
  {const lift=sm((T-T_RAYS)/.4)*(1-sm((T-T_ARR)/.5)),push=Math.sin(Math.PI*cl((T-(T_LAUNCH-.08))/.35)),dx=(fx-cx)*.08*push,dy=(fy-cy)*.08*push,vib=T>T_RAYS&&T<T_LAUNCH?1.6*S:0;
   if(T>=T_IGN+.25&&T<s.DUR)k.mv(C,{x:dx+rnd(-vib,vib),y:dy-12*S*lift+rnd(-vib,vib),s:1+.06*lift,f:`brightness(${(1+.25*lift).toFixed(2)}) saturate(${(1+.4*lift).toFixed(2)})`});}
  
  {const u=T-T_RAYS,a=sm(u/.2)*(1-sm((T-T_LAUNCH)/.25));if(u>=0&&a>0){for(let i=0;i<3;i++){const fl=Math.floor(T*14+i*2)%4;spr('flame'+(1+fl),cx+(i-1)*42*S,cb+4*S,(62+14*Math.sin(T*17+i))*S,-1,0,a*.95,{ay:.95,flip:(i+Math.floor(T*5))%2===1});}
   if(T>s.nextP){s.nextP=T+.03;emit(cx+rnd(-50,50)*S,cb-10*S,1,90);}}}
  
  {const u=T-T_RING;if(u>=0&&T<T_LAUNCH+.12){const tr=(()=>{const v=cl(u/.45);return v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2;})(),done=sm((T-T_SUN)/.12),fade=1-sm((T-T_LAUNCH)/.12),R=RR*(1+.05*Math.sin(T*22)*done),a0=-Math.PI/2,th=a0+tr*6.283;
    
    const N=Math.max(2,Math.round(tr*48));for(let i=0;i<=N;i++){const an=a0+tr*6.283*i/N;spr('glow',cx+Math.cos(an)*R,cy+Math.sin(an)*R,46*S,-1,0,fade*.55*(.4+.6*i/N),{col:'#ff7a20'});}
    fireRing(cx,cy,R,fade,{g:g,arc:tr,a0,ecl:done,noGlow:done<.5,fh:.42+.12*done});
    if(tr<1){const hx=cx+Math.cos(th)*R,hy=cy+Math.sin(th)*R;spr('arc'+(1+Math.floor(T*20)%3),hx,hy,170*S,-1,th+Math.PI/2+Math.PI,1);spr('flash',hx,hy,180*S,-1,0,.9,{col:'#ffc060'});spr('flame'+(1+Math.floor(T*16)%4),hx,hy,70*S,-1,th+Math.PI/2,1,{ay:.9});
     if(T>s.nextP){s.nextP=T+.012;emit(hx,hy,2,140);}}
    const su=T-T_SUN;if(su>=0){once('sun',()=>emit(cx,cy,30,380));spr('star',cx,cy,(500-300*eo(su/.3))*S,-1,su*3,(1-sm(su/.3)));spr('flash',cx,cy,700*S*eo(su/.2),-1,0,(1-sm(su/.35))*.8,{col:'#fff0c0'});
     const c2=backOutLite(su/.35)*(1+.06*Math.sin(T*30));sun(cx,cy,RR*.42*c2,fade,1,g);}}}
  
  {const u=(T-T_LAUNCH)/(T_ARR-T_LAUNCH);if(u>=0&&u<1.05){const q=eo(cl(u)),x=lerp(cx,fx,q),y=lerp(cy,fy,q),ang=Math.atan2(fy-cy,fx-cx),R=lerp(RR*.42,TH*.4,q);
   for(let j=0;j<3;j++){const b=Math.max(0,q-.12*(j+1));spr('comet'+(1+(Math.floor(T*18)+j)%3),lerp(cx,fx,b),lerp(cy,fy,b),(260-40*j)*S,-1,ang,.9-.2*j,{ax:.75});}
   sun(x,y,R,1,1,g);fireRing(x,y,R*1.05,.9,{g:g,n:12,fh:.5});if(T>s.nextP){s.nextP=T+.015;emit(x,y,3,160);}}}
  
  const R0=TH*.4,Rmax=Math.max(TH*.7,Math.min(TH*1.05,fy+TH*.35));let R=0;
  {const u=T-T_ARR;if(u>=0&&T<T_HIT+.05){const grow=eo(u/.55),tense=ei((T-T_TENSE)/(T_HIT-T_TENSE));R=lerp(R0,Rmax,grow)*(1-.22*tense)*(1+.015*Math.sin(T*30));
    const hol=sm((T-T_HOLLOW)/.45),core=1-hol;once('arr',()=>{emit(fx,fy,40,520);});
    if(hol>0){B.save();const gr=B.createRadialGradient(fx,fy,0,fx,fy,R*1.02);gr.addColorStop(0,`rgba(40,0,0,${.92*hol})`);gr.addColorStop(.7,`rgba(110,8,0,${.85*hol})`);gr.addColorStop(1,`rgba(200,40,0,${.6*hol})`);B.fillStyle=gr;B.beginPath();B.arc(fx,fy,R*1.02,0,6.283);B.fill();B.restore();
     for(let i=0;i<5;i++){const an=T*.8+i*1.256,rr=R*(.35+.12*Math.sin(T*3+i));spr('ember',fx+Math.cos(an)*rr,fy+Math.sin(an)*rr,40*S,-1,an,hol*.8,{g:B,col:'#ff4010'});}}
    sun(fx,fy,R*.95,1,core,B);fireRing(fx,fy,R,1,{g:B,fh:.5+.15*tense,front:true});
     spr('disk',fx,fy,R*3.2,R*3.2,0,.2*core*sm(u/.25),{col:'#ffcf60'});fireRing(fx,fy,R,.75,{g:g,fh:.42+.15*tense,n:22,noGlow:true});
    
    spr('glow',fx,fy,R*2.2,R*2.2,0,(.16*core+.06)*(1-tense*.5),{col:'#ffb040'});
    const tb=sm(u/.3);k.mv(f,{x:rnd(-1,1)*2*S*tense,y:rnd(-1,1)*2*S*tense,f:`sepia(${(.7*tb).toFixed(2)}) saturate(${(1+2*tb).toFixed(2)}) hue-rotate(${(-18*tb).toFixed(0)}deg) brightness(${(1.1+.2*core*tb).toFixed(2)})`});}}
  
  const hu=T-T_HIT;
  if(hu>=0){const X=fx,Y=fy,Z=Math.min(1,Math.max(.45,(Y+40*S)/(420*S))),dY=(1-Z)*120*S;g.save();B.save();for(const G of [g,B]){G.translate(X,Y+dY);G.scale(Z,Z);G.translate(-X,-Y);}
   once('hit',()=>{emit(X,Y,70,820);});const kk=eo(hu/.45),fa=1-sm((hu-.2)/.6);
   spr('flash',X,Y,1600*S*kk,-1,0,fa*.85,{col:'#ff9a40'});seq('ex',16,X,Y-10*S,760*S,hu/.8,0);seq('bd',8,X,fb-20*S,980*S,hu/.75,0,{g:B});
   spr('spikes',X,Y,(300+900*kk)*S,-1,0,(1-kk)*.95);spr('spikes',X,Y,(260+700*kk)*S,-1,Math.PI,(1-kk)*.8);spr('halfc',X,fb,900*S*kk,-1,0,fa*.9,{ay:.7});spr('swirl',X,Y,700*S*kk,-1,hu*2,fa*.8);
   fireRing(X,Y,Rmax*.78*(1+2.4*eo(hu/.5)),(1-sm(hu/.5)),{g:g,fh:.3});
   [[0,-170,.4,.05],[200,50,.9,.11],[-210,90,-.6,.16],[110,-130,.3,.22]].forEach(([dx,dy,r,d],j)=>{const v=hu-d;if(v<0)return;const q=eo(v/.3),ff=1-sm((v-.1)/.4),x=X+dx*S,y=Y+dy*S;
    once('sec'+j,()=>emit(x,y,12,360));spr('fb'+(1+Math.min(3,Math.floor(v/.09))),x,y,300*S*q,-1,r,ff);spr('flash',x,y,280*S*q,-1,r,(1-sm(v/.2))*.8,{col:'#ffd890'});});
   spr('smoke',X-60*S,Y-80*S*kk,640*S*kk,-1,hu*.4,sm((hu-.25)/.3)*(1-sm((hu-.7)/.35))*.7,{col:'#2a0e06',mode:'source-over'});spr('smoke',X+80*S,Y-40*S*kk,560*S*kk,-1,-hu*.4,sm((hu-.3)/.3)*(1-sm((hu-.75)/.3))*.6,{col:'#2a0e06',mode:'source-over'});
   g.restore();B.restore();
   const hit=Math.max(0,1-hu/.5),glow=Math.max(hit,.2+.1*Math.sin(T*20));k.mv(f,{x:hit?rnd(-12,12)*hit*S:0,y:hit?rnd(-12,12)*hit*S:0,f:`sepia(${(.8*glow).toFixed(2)}) saturate(${(1+3*glow).toFixed(2)}) hue-rotate(${(-15*glow).toFixed(0)}deg) brightness(${(1+.3*hit).toFixed(2)})`});}
  
  if(hu>.18){const b=sm((hu-.18)/.2)*(1-sm((T-(s.DUR-.35))/.35)),fl=f.x-f.w/2,fr=f.x+f.w/2;for(const [x,w,ph] of [[fl+24*S,70,0],[f.x,95,1],[fr-24*S,70,2]]){const n=Math.floor(T*12+ph*3)%4;spr('flame'+(1+n),x,fb-4*S,w*.62*S,w*S,0,b*.95,{ay:.95,flip:(ph+Math.floor(T*6))%2===1});}
   if(T>s.nextP){s.nextP=T+.05;emit(f.x+rnd(-55,55)*S,fb-20*S,1,60);}}
  
  if(s.moon){const bu=T-T_BLUE;if(bu>=0){const end=1-sm((T-(s.DUR-.4))/.4);
    for(let j=0;j<4;j++){const v=bu-j*.09;if(v<0||v>.9)continue;const q=eo(v/.7);spr('bring'+(1+j),fx,fy,(TH*.6+TH*2.6*q)*(j%2?1:.85),-1,j*.7+v*(j%2?2:-2),(1-sm((v-.35)/.55))*end);}
    spr('glow',fx,fy,TH*2.4,-1,0,(1-sm(bu/.6))*.9*end,{col:'#4aa8ff'});const fl=Math.floor(T*16)%2;spr('bolt',fx,fy,TH*1.3,-1,fl*1.7,(1-sm((bu-.3)/.4))*end,{flip:fl===1});
    if(s.mi>=0){const m=k.F0[s.mi];if(m){const u=(T-T_SPLASH)/(T_SPL_ARR-T_SPLASH);if(u>=0&&u<1){const q=eo(u),x=lerp(fx,m.x,q),y=lerp(fy,m.y,q);spr('bring1',x,y,TH*.5,-1,T*6,1);spr('glow',x,y,TH*1.2,-1,0,.9,{col:'#7cc8ff'});spr('bolt',(fx+x)/2,(fy+y)/2,Math.hypot(x-fx,y-fy)+40*S,40*S,Math.atan2(y-fy,x-fx),.8,{col:'#bfe6ff'});}
     const v=T-T_SPL_ARR;if(v>=0){once('spl',()=>emit(m.x,m.y,30,420,1,'#9fd8ff'));const q=eo(v/.5),fa=(1-sm((v-.2)/.4))*end;spr('bring2',m.x,m.y,m.h*(.6+1.8*q),-1,v*3,fa);spr('bring1',m.x,m.y,m.h*(.4+1.2*q),-1,-v*2,fa);spr('bolt',m.x,m.y,m.h*1.1,-1,Math.floor(T*16)%2*1.7,fa);
      spr('glow',m.x,m.y,m.h*2,-1,0,fa*.8,{col:'#4aa8ff'});const hh=Math.max(0,1-v/.4);k.mv(m,{x:hh?rnd(-8,8)*hh*S:0,f:`saturate(${(1+hh).toFixed(2)}) hue-rotate(${(160*hh).toFixed(0)}deg) brightness(${(1+.3*hh).toFixed(2)})`});}}}}}
  
  s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=90*S*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const u=p.age/p.life;spr(u<.5?'ember':'flame'+(1+Math.floor(p.r)%4),p.x,p.y,p.sz*(u<.5?2.2:1),-1,p.r,1-u,{col:p.col||(u<.35?'#ffe7a0':'#ff6a1a')});return true;});
 }
});
function backOutLite(x){x=cl(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-benimaru.js");}
/* pk-ishtar.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=0112',D='assets/pk/img/ishtar/',U=n=>D+n+'.webp'+V,ART=U('card');
const FXN=['bow','circle1','crack','debri','elec1','elec2','elec3','flash','glow','glow_ring','glow_sphere','hit1_1','hit1_2','hit1_3','hit1_4','hit1_5','hit2_1','hit2_2','hit2_3','hstreak','lense',
 'part1','part2','part3','pati1','pillar','pillar_soft','shock_my_1','shock_my_2','shock_my_3','shock_spiky','streak_1','streak_2','streak_3','streak_4','up_ring2',
 'vbs_1','vbs_2','vbs_3','vbs_4','vbw_1','vbw_2','vbw_3','vbw_4','venus','venus_v','weapon','wisp_1','wisp_2','wisp_3','wisp_4','ybs_1','ybs_2','ybs_3','ybs_4','ybw_1','ybw_2','ybw_3','ybw_4',
 'z_burst','z_cloud_1','z_cloud_2','z_cloud_3','z_core3_1','z_core3_2','z_core3_3','z_core3_4','z_core3_5','z_core3_6','z_core_1','z_core_2','z_core_3','z_core_4','z_cross','z_cross2','z_ember1','z_ember2',
 'z_flash','z_gportal','z_impact','z_laser','z_lineglow','z_portal','z_ray','z_rays','z_ring1','z_ring2','z_rock_1','z_rock_3','z_rock_5','z_sboom','z_shockring','z_spark3','z_spike','z_vortex','z_vportal','z_wave2'];
const GD='#ffd45a',GD2='#fff1b8',VI='#b560ff',VI2='#e6c6ff',GN='#8dffb0',PK2='#ffc2e6',T_IGN=1.05;
const isIshtar=c=>{try{return String(c?.name||'').toLowerCase().replace(/[^a-z]/g,'')==='ishtar'&&String(c?.rarity||c?.rarityOverride||'')==='Secret';}catch{return false;}};
const isRw=u=>{try{return typeof rwOf==='function'&&rwOf(u)==='ishtar';}catch{return false;}};
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),ei=v=>Math.pow(cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const eio=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;};
function rng(sd){let seed=sd;return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const SOFT=new Map();function softTex(img,inner=.2,outer=.5){const k=img.src+inner+outer;let c=SOFT.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='destination-in';
 const m=Math.min(c.width,c.height),gr=x.createRadialGradient(c.width/2,c.height/2,m*inner,c.width/2,c.height/2,m*outer);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);SOFT.set(k,c);return c;}
const TX=new Map();function tex(img,n,soft,col){if(!soft&&!col)return img;if(!soft)return tint(img,col);const k=n+soft+(col||'');let c=TX.get(k);if(c)return c;const sc=softTex(img,soft[0],soft[1]);if(!col){TX.set(k,sc);return sc;}c=document.createElement('canvas');c.width=sc.width;c.height=sc.height;const x=c.getContext('2d');x.drawImage(sc,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TX.set(k,c);return c;}
const tr=s=>typeof yuroT==='function'?yuroT(s):s;
const sp=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
const ctr=r=>({x:r.x+r.w/2,y:r.y+r.h/2});


const A_TI=T_IGN+.05,A_TP=A_TI+.35,A_TD=A_TP+.5,A_TF=A_TD+.35,A_TX=A_TF+.5,A_TG=A_TX+1.35,A_DUR=6.2,A_SHORT=A_TG+.25;
const V_TB=T_IGN+.05,V_TP=V_TB+.2,V_TW=V_TP+.5,V_TH=V_TW+.32,V_TU=V_TH+.1,V_TC=V_TU+.5,V_TF=V_TC+.55,V_TI=V_TF+.2,V_DUR=5.6,V_SHORT=V_TI+1.2;
const P_OFF=1.9,P_T1=2.35,P_FULL=3.0,P_DUR=5.0;

let cssDone=false;
function css(){if(cssDone)return;let ids=[];try{ids=(typeof cards!=='undefined'?cards:[]).filter(isIshtar).map(c=>String(c.id).replace(/[^0-9a-z_-]/gi,''));}catch{}if(!ids.length)return;cssDone=true;
 const has=b=>ids.map(id=>`html body.${b} .story-battle:has(.story-fighter.uses-skill[data-fighter-id="${id}"]):not(#_a):not(#_b)`).join(',');
 const s=document.createElement('style');s.id='pk-ishtar-css';
 s.textContent='html body.ish-on .story-fighter.uses-skill:not(#_a)>button,html body.ish-on .story-fighter.is-hit:not(.counter-lunge):not(#_a)>button,html body.ish-on .story-fighter.impact-hit:not(#_a),html body.ish-on .story-fighter.uses-skill:not(#_a),html body.pk-on-ishgarden .story-fighter:not(#_a)>button,html body.pk-on-ishgarden .story-fighter:not(#_a){animation:none!important}'
   
  +'html body.ish-on .story-battle .story-damage:not(.is-counter),html body.ish-on .story-battle .story-heal,html body.pk-on-ishgarden .story-battle .story-heal{opacity:0!important;animation:none!important}'
  +has('ish-a')+`{--hit-moment:calc(${A_TX.toFixed(2)}s * var(--battle-time,1))!important;--enemy-fall:calc(${(A_TX+.9).toFixed(2)}s * var(--battle-time,1))!important}`
  +has('ish-v')+`{--hit-moment:calc(${V_TI.toFixed(2)}s * var(--battle-time,1))!important;--enemy-fall:calc(${(V_TI+.6).toFixed(2)}s * var(--battle-time,1))!important}`
  +'body.ish-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';
 document.head.append(s);}
css();setTimeout(css,1500);setTimeout(css,5000);

 
function geo(k){const H=k.H,mir=k.mir,C=k.C0,Y=(y,h=0)=>mir?H-y-h:y,R=p=>({x:p.x-p.w/2,y:Y(p.y-p.h/2,p.h),w:p.w,h:p.h,el:p.el});
 const S=C.h/212,G=R(C),ox=G.x-398*S,oy=G.y-368*S,P=r=>({x:(r.x-ox)/S,y:(r.y-oy)/S,w:r.w/S,h:r.h/S,el:r.el,src:r});
 const ISH=P(G),EN=k.F0.map(R).map(P),ALLA=(k.A||[]).map(R).map(P),ALLY=ALLA.filter(r=>r.el!==C.el);
 const L=(0-ox)/S,Rt=(k.W-ox)/S,top=(0-oy)/S;
 const ENr=EN.length?EN:[{x:397,y:75,w:146,h:201}],enL=Math.min(...ENr.map(r=>r.x)),enR=Math.max(...ENr.map(r=>r.x+r.w)),enT=Math.min(...ENr.map(r=>r.y));
 const team=[ISH,...ALLY],tL=Math.min(...team.map(r=>r.x)),tR=Math.max(...team.map(r=>r.x+r.w));
 const PO={x:(enL+enR)/2,y:enT-29},IMPACT={x:PO.x,y:enT+115},PL={x:Math.max(L+110,enL-161),y:Math.max(top+70,enT+45)};
 return {S,mir,H,W:k.W,ox,oy,ISH,IC:ctr(ISH),EN,ALLA,ALLY,PO,IMPACT,PL,GC:{x:(tL+tR)/2,y:ISH.y+ISH.h+2,rw:(tR-tL)/2+60},TOP:Math.max(top,ISH.y-44),L,Rt};}
function tools(k,s){const g=k.f2,im=k.img;
 const I=n=>{const i=im[U(n)];return i&&i.width?i:null;};
 const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=I(n);if(a<=0||!img)return;if(h<0)h=w*img.height/img.width;g.save();g.globalCompositeOperation=o.mode||'lighter';g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);if(o.flip)g.scale(-1,1);
  g.drawImage(tex(img,n,o.soft,o.col),-w*(o.ax??.5),-h*(o.ay??.5),w,h);g.restore();};
 const fb=(pre,n,f,x,y,w,h,rot=0,a=1,mode='lighter')=>{if(a<=0)return;const img=I(pre+'_'+(1+(((Math.floor(f)%n)+n)%n)));if(!img)return;g.save();g.globalCompositeOperation=mode;g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);g.drawImage(img,-w/2,-h/2,w,h);g.restore();};
 const seq=(pre,n,x,y,w,rot,u,o={})=>{if(u<0||u>=1)return;spr(pre+'_'+(1+Math.min(n-1,Math.floor(u*n))),x,y,w,-1,rot,o.a??1,o);};
 const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
 const upright=(x,y,fn)=>{g.save();g.translate(x,y);if(s.mir)g.scale(1,-1);fn();g.restore();};
 const txtPop=(p,u,txt,size=32,col='#fff',rise=26)=>{if(!txt||u<0||u>1)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.8-.8*eo(u/.1):1;
  upright(p.x,p.y-rise*eo(u)*(s.mir?-1:1),()=>{g.scale(pop,pop);g.rotate(-.05);g.globalAlpha=a;g.font=`italic 900 ${size}px Impact, "Arial Black", sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*.22;g.strokeStyle='#000';g.strokeText(txt,0,0);g.fillStyle=col;g.fillText(txt,0,0);});};
 const chip=(p,u,txt,col=GD,end=99)=>{if(!txt||u<0||u>end)return;const a=sm(u/.2)*(1-sm((u-end+.3)/.3))*(1-sm((s.T-(s.DUR-.45))/.4)),dy=8*(1-eo(u/.25));
  upright(p.x,p.y+dy*(s.mir?-1:1),()=>{g.globalAlpha=a;g.font='800 12px system-ui, sans-serif';const w=g.measureText(txt).width+26;g.fillStyle='rgba(14,9,2,.9)';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.roundRect(-w/2,-13,w,26,13);g.fill();g.stroke();g.fillStyle='#fffaf0';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,1);});};
  
 const banner=(u,title,sub,dur=1.1,col=GD)=>{if(u<0||u>dur)return;const W=k.W,tin=eio(u/.2),a=1-sm((u-dur+.25)/.25),bh=70,L=2600,sc=Math.max(W/1280,k.H/720);
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;g.translate(W/2,k.H*362/720);g.scale(sc,sc);g.rotate(-.104);g.beginPath();g.rect(-L/2,-bh/2,L*tin,bh);g.clip();
  g.fillStyle='rgba(14,9,2,.9)';g.fillRect(-L/2,-bh/2,L,bh);g.fillStyle=col;g.fillRect(-L/2,bh/2-3,L,3);g.fillStyle='rgba(255,248,230,.9)';g.fillRect(-L/2,-bh/2,L,1.5);
  const sub2=sub.split('').join(' ');g.font='700 11px system-ui, sans-serif';const sw=g.measureText(sub2).width;g.font='italic 900 34px "Arial Black", Impact, sans-serif';const tw=g.measureText(title).width;
  const fit=Math.min(1,(W*.92/sc)/Math.max(1,sw,tw));g.scale(fit,fit);g.textAlign='center';g.textBaseline='middle';g.shadowColor=col;g.shadowBlur=16;g.fillStyle='#fff';g.fillText(title,0,-7);
  g.shadowBlur=0;g.font='700 11px system-ui, sans-serif';g.fillStyle=GD2;g.fillText(sub2,0,20);g.restore();};
 const screenFill=css=>{g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=css;g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore();};
 const emit=(x,y,n,v0,up=1,col=null)=>{for(let i=0;i<n;i++){const an=s.R()*6.283,v=v0*.3+s.R()*v0*.7;s.parts.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v-up*(40+s.R()*120),sz:10+s.R()*16,life:.35+s.R()*.45,age:0,kk:['part1','part2','part3','pati1'][Math.floor(s.R()*4)],r:s.R()*6,col});}};
 const stream=(id,t,rate,fn)=>{const E=s.emitT;if(E[id]===undefined||t<E[id]-.5)E[id]=t;if(!(rate>0)){E[id]=t;return;}let n=0;while(E[id]<=t&&n++<60){fn();E[id]+=1/rate;}};
 const drawParts=dt=>{s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const q=p.age/p.life,pc=p.col?(q<.3?'#ffffff':p.col):(q<.4?'#ffe0ff':'#c070ff');
  if(p.st){const vv=Math.hypot(p.vx,p.vy);spr('hstreak',p.x,p.y,p.sz*(1+vv*.045),p.sz*.45,Math.atan2(p.vy,p.vx),1-q,{col:pc});}else spr(p.kk,p.x,p.y,p.sz,-1,p.r,1-q,{col:pc});return true;});};
 const flare=(p,sz,a,rot=0,col=GD)=>{if(a<=0)return;spr('lense',p.x,p.y,sz*2.4,sz*.5,rot,a,{col});spr('lense',p.x,p.y,sz*1.6,sz*.35,rot+1.57,.8*a,{col});spr('glow',p.x,p.y,sz,sz,0,.8*a,{col});spr('glow',p.x,p.y,sz*.35,sz*.35,0,a,{col:'#ffffff'});};
  
 const begin=()=>{g.save();if(s.mir){g.translate(0,s.H);g.scale(1,-1);}g.translate(s.ox,s.oy);g.scale(s.S,s.S);};
 return {g,spr,fb,seq,once,upright,txtPop,chip,banner,screenFill,emit,stream,drawParts,flare,begin};}
function dimLayer(k){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none';k.back.prepend(d);return d;}
function setDim(d,v){if(!d)return;d.style.backdropFilter=d.style.webkitBackdropFilter=v>0?`saturate(${(1-.4*v).toFixed(3)}) brightness(${(1-.38*v).toFixed(3)})`:'';d.style.background=`rgba(16,10,0,${(.3*v).toFixed(3)})`;}
const flashF=(f,rgb='255,240,200')=>f>0?`brightness(${(1+1.1*f).toFixed(2)}) saturate(${(1-.4*f).toFixed(2)}) drop-shadow(0 0 ${(14*f).toFixed(1)}px rgba(${rgb},${(.9*f).toFixed(2)}))`:undefined;
const bodyCls=(cls,ms)=>{const tok=(window.__ishTok=(window.__ishTok||0)+1);document.body.classList.add(...cls);setTimeout(()=>{if(window.__ishTok===tok)document.body.classList.remove(...cls);},ms);};
const fighterOf=r=>r?.el?.closest?.('.story-fighter');
 
function healRects(s,list){return (list||[]).map(h=>{let r=null;if(h.id!=null)r=s.ALLA.find(x=>String(fighterOf(x)?.dataset.fighterId)===String(h.id));if(!r&&Number.isInteger(h.i))r=s.ALLA[h.i];if(!r&&h.self)r=s.ISH;return r?{r,amount:Number(h.amount)||0,self:!!h.self||r.el===s.ISH.el}:null;}).filter(Boolean);}
function garden(s,T,t,a){if(a<=0)return;const {spr,fb,g}=T,{x:cx,y:cy,rw}=s.GC;
 spr('glow',cx,cy,rw*2.4,160,0,.6*a,{col:GD});fb('ybw',4,t*8,cx,cy-30,rw*2.2,140,0,.3*a);
 g.save();g.translate(cx,cy);g.scale(1,.16);spr('circle1',0,0,rw*2,rw*2,t*.25,.75*a,{col:GD});spr('glow_ring',0,0,rw*2.2,rw*2.2,-t*.3,.5*a,{col:GN});spr('circle1',0,0,rw*1.5,rw*1.5,-t*.4,.5*a,{col:GD2});g.restore();
 if(!s.petals){const R=rng(41);s.petals=Array.from({length:40},()=>({x:-1+R()*2,y:R(),v:.15+R()*.17,r:R()*6,s:12+R()*10}));}
 s.petals.forEach((p,i)=>{const y=(p.y+t*p.v)%1;spr('wisp_'+(1+i%4),cx+p.x*rw+Math.sin(t*1.5+i)*12,cy-y*260,p.s*1.5,-1,p.r+t*1.2,a*Math.sin(Math.PI*y),{col:i%3?PK2:GD2});});}
function healPops(s,T,t0,t,list){list.forEach(({r,amount},i)=>{const c=ctr(r),u=t-t0-i*.06;
 if(u>=0&&u<.6){[0,.5].forEach(o=>{const kq=cl(u/.6+o*.5);T.spr('up_ring2',c.x,r.y+r.h-kq*160,170,44,0,(1-kq)*.7,{col:GN});});}
 if(amount>0)T.txtPop({x:c.x,y:r.y+60},(u-.02)/1.0,'+'+amount+' PV',28,GN,22);});}


function portal(T,c,w,t,a){if(a<=0||w<=2)return;const {g,spr}=T;
 g.save();g.translate(c.x,c.y);g.scale(1,.34);spr('glow',0,0,w*1.3,w*1.3,0,.25*a,{col:'#ffb020'});spr('glow',0,0,w,w,0,.75*a,{col:'#020611',mode:'source-over',soft:[.2,.5]});
 spr('z_portal',0,0,w,w,t*.4,.9*a,{soft:[.15,.5]});spr('z_gportal',0,0,w*.8,w*.8,-t*1.6,.45*a);spr('z_vortex',0,0,w*.9,w*.9,t*2.2,.5*a,{col:'#4fb8ff'});spr('z_ring1',0,0,w*1.08,w*1.08,0,.9*a,{col:'#46c8ff'});spr('z_ring2',0,0,w*1.12,w*1.12,0,.35*a,{col:'#46c8ff'});g.restore();
 for(let j=0;j<14;j++){const an=j/14*6.283+t*1.3,x=c.x+Math.cos(an)*w*.54,y=c.y+Math.sin(an)*w*.54*.34;spr(j%2?'z_spark3':'pati1',x,y,18+8*Math.sin(t*9+j),-1,t*3+j,.9*a,{col:j%3?'#bff2ff':GD2});}}
const ULTI_A={fx:[],images:[...FXN.map(U),ART],sfxGain:.95,
 setup(k){const imp=k.imp||{},G=geo(k),I=imp.ishtar||{},garden=!!I.garden;
  const dmg=G.EN.map((r,i)=>{const h=imp.atomicHits?.[i];return h&&!h.dodged&&h.damage>0?h.damage:0;});
  this._g={...G,garden,dmg,DUR:garden?A_DUR:A_SHORT,T:0,done:new Set(),parts:[],emitT:{},last:0,R:rng(3),dim:dimLayer(k),heals:[]};
  this._g.heals=healRects(this._g,I.heals);
  k.cutin({t0:.05,dur:T_IGN,col:'#ff4a1e',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:ART,pos:'50% 22%',z:1},{src:ART,pos:'50% 44%',z:1}],title:'AN GAL TĀ KIGAL SHĒ',sub:tr('ULTI · ISHTAR')});
  bodyCls(['ish-on','ish-a','ish-intro'],(this._g.DUR+.4)*1000/sp());setTimeout(()=>document.body.classList.remove('ish-intro'),(T_IGN+.2)*1000/sp());
  const s=this._g;setTimeout(()=>{try{s.dim?.remove();}catch{}},(s.DUR+.6)*1000/sp());},
 frame(k,Tk){const s=this._g;if(!s)return;k.top(60);const T=Math.min(Tk,s.DUR),t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;
  const X=tools(k,s),{g,spr,fb,seq,once,txtPop,chip,screenFill,emit,stream,drawParts}=X;const {ISH,IC,EN,PO,IMPACT}=s;
  setDim(s.dim,sm((T-(T_IGN-.25))/.4)*(1-sm((T-(s.DUR-.5))/.45)));
  if(T<T_IGN-.18)return;
  
  {const xu=t-A_TX;EN.forEach((r,i)=>{const u=xu-i*.04;if(u>=0&&u<.4){const kb=Math.sin(Math.PI*cl(u/.3))*(1-cl(u/.3));k.mv(r.src,{y:-12*kb*s.S*(s.mir?-1:1),f:flashF(.45*Math.max(0,1-u/.16),'120,200,255')});}else if(u>=.4&&u<.5)k.mv(r.src,{y:0,f:'none'});});}
  X.begin();
  
  const iu=t-A_TI;
  if(iu>=0&&iu<1.0){const ia=sm(iu/.12)*(1-sm((iu-.6)/.4));spr('glow',IC.x,IC.y,280,320,0,.4*ia,{col:GD});
   [[-60,-70],[70,-40],[-40,60],[55,80]].forEach(([dx,dy],j)=>{const kq=cl((iu-j*.07)/.12);spr('z_cross',IC.x+dx,IC.y+dy,150*kq,150*kq,0,ia*kq,{col:GD2});spr('glow',IC.x+dx,IC.y+dy,60,60,0,.6*ia*kq,{col:GD});});
   spr('z_lineglow',IC.x+120,IC.y-140,420*cl(iu/.3),40,-1.15,.8*ia,{col:GD2});once('star',()=>emit(IC.x,IC.y,14,300,.4,GD));}
  
  const pu=t-A_TP,pa=sm(pu/.2)*(1-sm((t-A_TX-.1)/.45)),pw=600*eo((pu-.12)/.45);
  if(pu>=0&&pu<.45){const kq=eo(pu/.18),f=1-sm((pu-.15)/.3);spr('z_lineglow',PO.x,PO.y,760*kq,34,0,f,{col:'#bff2ff'});spr('z_lineglow',PO.x,PO.y,560*kq,10,0,f,{col:'#ffffff'});spr('z_cross2',PO.x,PO.y,420*kq,420*kq,0,f,{col:'#bff2ff'});}
  if(pu>=0&&t<A_TX+.3){
   for(let j=0;j<4;j++){const ph=Math.floor(t*14+j*3),an=(ph*2.39+j)%6.283,x=PO.x+Math.cos(an)*pw*.5,y=PO.y+Math.sin(an)*pw*.5*.34;if((ph+j)%3)spr('elec'+(1+(ph+j)%3),x,y,120,70,an+1.57,.8*pa,{col:'#9fe6ff'});}
   for(let j=0;j<16;j++){const v=(t*1.4+j/16)%1,an=j/16*6.283+t*.5,d=pw*(.95-.55*v),x=PO.x+Math.cos(an)*d*.62,y=PO.y+Math.sin(an)*d*.2;spr('hstreak',x,y,50+40*v,7,an+Math.PI,.7*pa*(1-v),{col:j%3?'#bff2ff':GD2});}
   stream('drip',t,70*pa,()=>{const an=s.R()*6.283,r=s.R()*.48*pw;s.parts.push({x:PO.x+Math.cos(an)*r,y:PO.y+Math.sin(an)*r*.34+6,vx:-30+s.R()*60,vy:60+s.R()*160,sz:6+s.R()*7,life:.6+s.R()*.5,age:0,kk:'pati1',st:true,r:0,col:s.R()<.6?'#bff2ff':GD2});});}
  if(pu>=0){if(pu<.3)spr('z_flash',PO.x,PO.y,700*eo(pu/.3),260*eo(pu/.3),0,(1-pu/.3)*.35,{col:'#7fd8ff'});portal(X,PO,pw,t,pa);
   EN.forEach((r,i)=>{const c=ctr(r);spr('z_ray',c.x,PO.y+10,120,c.y-PO.y+60,0,.2*pa*sm((pu-.2-i*.06)/.2),{col:GD2,ay:0});});
   chip({x:PO.x+280,y:PO.y+70},pu-.2,tr('PORTAIL DE VÉNUS'),GD,A_TX-A_TP-.2);}
  
  const du=t-A_TD;
  if(du>=0&&t<A_TX+.04){const emerge=eo(du/.35),fall=ei(cl((t-A_TF)/(A_TX-A_TF))),sz=lerp(70,150,emerge)+190*fall,y=lerp(PO.y-10,PO.y+40,emerge)+(IMPACT.y-PO.y-40)*fall,rot=t*.4;
   if(fall>0){for(let j=0;j<6;j++)spr('streak_'+(1+j%4),PO.x+(j-2.5)*sz*.14,y-sz*.5-90*fall,60+260*fall,16,Math.PI/2,.7*fall,{col:j%2?GD:'#ffffff'});fb('ybs',4,t*16,PO.x,y-sz*.55,sz*1.4,sz*.9,-Math.PI/2,.8*fall);spr('z_ember1',PO.x,y-sz*.2,sz*1.6,sz*1.2,rot,.6*fall,{col:GD});}
   spr('glow',PO.x,y,sz*2.2,sz*2.2,0,.35,{col:'#ff9a20'});
   const clipIt=fall<.25;if(clipIt){g.save();g.beginPath();g.ellipse(PO.x,PO.y,pw*.5,pw*.17,0,0,6.283);g.rect(s.L-40,PO.y,s.Rt-s.L+80,3000);g.clip();}
   spr('venus',PO.x,y,sz,sz,rot,1,{mode:'source-over'});spr('venus',PO.x,y,sz,sz,rot,.1+.2*fall,{col:'#ffb040'});spr('z_ring2',PO.x,y,sz*1.12,sz*1.12,0,.6,{col:GD2});if(clipIt)g.restore();
   if(fall>0){stream('shed',t,90,()=>{const an=-2.6+s.R()*2.1,r=sz*.5;s.parts.push({x:PO.x+Math.cos(an)*r,y:y+Math.sin(an)*r*.6,vx:-160+s.R()*320,vy:-260+s.R()*200,sz:8+s.R()*10,life:.35+s.R()*.35,age:0,kk:s.R()<.5?'pati1':'part2',st:s.R()<.6,r:s.R()*6,col:s.R()<.5?'#ffb040':GD2});});
    [0,.5].forEach(o=>{const v=(t*2.2+o)%1;g.save();g.translate(PO.x,y+sz*.35);g.scale(1,.3);spr('z_ring1',0,0,sz*(1+v),sz*(1+v),0,(1-v)*.5*fall,{col:'#ffb040'});g.restore();});}}
  
  const xu=t-A_TX;
  if(xu>=0){once('boom',()=>{k.shake(Tk,.3,24*s.S);emit(IMPACT.x,IMPACT.y,40,760,.4,GD);emit(IMPACT.x,IMPACT.y,16,620,.4,'#ffffff');});
   if(xu<.1)screenFill(`rgba(255,220,150,${.25*(1-xu/.1)})`);
   const kq=eo(xu/.6),fa=1-sm((xu-.2)/.7);
   spr('glow',IMPACT.x,IMPACT.y,1000*kq,600*kq,0,.3*fa,{col:'#ff9a20'});seq('z_core',4,IMPACT.x,IMPACT.y+10,720,0,xu/.6,{col:'#ffb030',a:.65});seq('z_core3',6,IMPACT.x,IMPACT.y,600,.3,xu/.7,{col:'#ffd060',a:.5});
   spr('z_burst',IMPACT.x,IMPACT.y,300+700*kq,300+700*kq,xu,(1-kq)*.55,{col:GD});spr('z_rays',IMPACT.x,IMPACT.y,400+800*kq,400+800*kq,-xu*.5,(1-kq)*.45,{col:GD2});
   g.save();g.translate(IMPACT.x,IMPACT.y+60);g.scale(1,.35);spr('z_shockring',0,0,300+1300*kq,300+1300*kq,0,1-kq,{col:GD2});spr('z_wave2',0,0,200+1100*kq,200+1100*kq,xu,(1-kq)*.7,{col:GD});g.restore();
   [0,1,2].forEach(j=>{const cu=xu-.12-j*.1;if(cu>0&&cu<1.3){const cc={x:IMPACT.x+(j-1)*220,y:IMPACT.y+20-50*cu};spr('z_cloud_'+(1+j),cc.x,cc.y,300+160*cu,260+120*cu,j,.18*(1-cu/1.3),{col:'#ff9a40'});}});
   spr('z_ember2',IMPACT.x,IMPACT.y-40-80*xu,900,700,0,.8*(1-sm((xu-.3)/.8)),{col:'#ffb030'});
   EN.forEach((r,i)=>{const c=ctr(r),u=xu-i*.04;if(u>=0){seq('z_core3',6,c.x,c.y,240,i,u/.5,{col:'#ffcf60',a:.45});if(s.dmg[i]>0)txtPop({x:c.x,y:r.y+50},(u-.1)/1.1,'-'+s.dmg[i],36,GD2);}});
   once('debris',()=>{for(let q=0;q<34;q++){const an=-3+s.R()*2.85,v=260+s.R()*560;s.parts.push({x:IMPACT.x-120+s.R()*240,y:IMPACT.y-20+s.R()*60,vx:Math.cos(an)*v,vy:Math.sin(an)*v,sz:10+s.R()*16,life:.6+s.R()*.6,age:0,kk:s.R()<.5?'debri':'z_rock_'+[1,3,5][q%3],r:s.R()*6,col:s.R()<.5?'#ffcf70':'#fff2c8'});}});
   [[-250,.14],[250,.22],[-120,.32],[130,.4]].forEach(([dx,d],j)=>{const u=xu-d;if(u>=0&&u<.55){const c={x:IMPACT.x+dx,y:IMPACT.y-30+j*25};seq('z_core3',6,c.x,c.y,220,j,u/.55,{col:'#ffc850',a:.6});spr('z_sboom',c.x,c.y,200*eo(u/.3),170*eo(u/.3),j,(1-u/.55)*.6,{col:GD2});once('sec'+j,()=>{k.shake(Tk,.3,9*s.S);emit(c.x,c.y,10,420,.3,'#ffcf70');});}});
   if(xu<.7){const k2=eo(xu/.2),f2=1-sm((xu-.2)/.5);spr('pillar_soft',IMPACT.x,IMPACT.y+80,420*k2,820,0,.35*f2,{col:'#ffb030',ay:1});spr('pillar',IMPACT.x,IMPACT.y+80,160*k2,820,0,.45*f2,{col:GD2,ay:1});}
   stream('rise',t,40*(1-sm((xu-.6)/1.2)),()=>{s.parts.push({x:IMPACT.x-330+s.R()*660,y:IMPACT.y+s.R()*90,vx:-20+s.R()*40,vy:-200+s.R()*120,sz:6+s.R()*6,life:.7+s.R()*.6,age:0,kk:'pati1',r:0,col:s.R()<.6?'#ffb040':GD2});});
   const mid=EN[Math.min(1,EN.length-1)]||ISH;chip({x:ctr(mid).x,y:mid.y+mid.h+22},xu-.45,tr('130 % ATK · TOUS LES ADVERSAIRES'),GD,s.garden?A_TG-A_TX-.3:99);}
  
  const gu=t-A_TG;
  if(s.garden&&gu>=0){once('garden',()=>emit(IC.x+150,ISH.y+ISH.h,20,300,1,GD));
   if(gu<.4)spr('z_flash',s.GC.x,ISH.y+ISH.h,900*eo(gu/.35),220*eo(gu/.35),0,(1-gu/.4)*.55,{col:GD});
   garden(s,X,t,sm(gu/.35)*(1-sm((t-(s.DUR-.45))/.4)));healPops(s,X,A_TG+.45,t,s.heals);
   chip({x:s.GC.x,y:ISH.y-44},gu-.1,tr('JARDIN DE VÉNUS · 6 TOURS'),GD);
   const al=s.ALLY[0];if(al)chip({x:ctr(al).x,y:al.y+al.h+22},gu-.7,tr('+5 % PV/TOUR · +5 % RÉSIST.'),GN);
   chip({x:IC.x,y:ISH.y+ISH.h+22},gu-.8,tr('+8 % PV/TOUR'),GN);}
  drawParts(dt);g.restore();}
};


function venusAt(T,p,sz,t,mauve,a=1){T.spr('glow',p.x,p.y,sz*2.6,sz*2.6,0,.5*a,{col:mauve>.5?VI:GD});if(mauve<1)T.spr('venus',p.x,p.y,sz,sz,t*.5,a,{mode:'source-over'});if(mauve>0)T.spr('venus_v',p.x,p.y,sz,sz,t*.5,a*mauve,{mode:'source-over'});T.spr('z_ring2',p.x,p.y,sz*1.12,sz*1.12,0,.55*a,{col:mauve>.5?VI2:GD2});}
const ULTI_V={fx:[],images:[...FXN.map(U),ART],sfxGain:.95,
 setup(k){const imp=k.imp||{},G=geo(k),I=imp.ishtar||{},ti=Math.max(0,Math.min(G.EN.length-1,k.ti|0)),TG=G.EN[ti]||{x:572,y:82,w:136,h:192};
  const kill=!!I.kill,BOWC={x:G.IC.x+70,y:G.ISH.y-14},TP=ctr(TG),AIM=Math.atan2(TP.y-BOWC.y,TP.x-BOWC.x),NOCK={x:BOWC.x+Math.cos(AIM)*14,y:BOWC.y+Math.sin(AIM)*14};
  this._g={...G,ti,TG,TP,BOWC,AIM,NOCK,kill,heal:Number(I.heal)||0,garden:!!I.garden,dmg:Math.max(0,Math.round(Number(imp.damage)||0)),DUR:kill?V_DUR:V_SHORT,T:0,done:new Set(),parts:[],emitT:{},last:0,R:rng(3),dim:dimLayer(k)};
  k.cutin({t0:.05,dur:T_IGN,col:'#ff4a1e',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:ART,pos:'50% 22%',z:1},{src:ART,pos:'50% 44%',z:1}],title:'TIR DE VÉNUS',sub:tr('ULTI · ISHTAR')});
  bodyCls(['ish-on','ish-v','ish-intro'],(this._g.DUR+.4)*1000/sp());setTimeout(()=>document.body.classList.remove('ish-intro'),(T_IGN+.2)*1000/sp());
  const s=this._g;setTimeout(()=>{try{s.dim?.remove();}catch{}},(s.DUR+.6)*1000/sp());},
 frame(k,Tk){const s=this._g;if(!s)return;k.top(60);const T=Math.min(Tk,s.DUR),t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;
  const X=tools(k,s),{g,spr,fb,seq,once,txtPop,chip,screenFill,emit,stream,drawParts}=X;const {ISH,IC,TG,TP,BOWC,AIM,NOCK,PL}=s;
  setDim(s.dim,sm((T-(T_IGN-.25))/.4)*(1-sm((T-(s.DUR-.5))/.45)));
  if(T<T_IGN-.18)return;
  
  {const iu=t-V_TI;if(iu>=0&&TG.src){const kb=Math.sin(Math.PI*cl(iu/.35))*(1-cl(iu/.35));k.mv(TG.src,{y:-24*kb*s.S*(s.mir?-1:1),r:.05*kb*57.3,f:flashF(.5*Math.max(0,1-iu/.2),'235,200,255'),o:s.kill?1-sm((iu-.5)/.5):undefined});}}
  X.begin();
  
  const bu=t-V_TB,fired=t>=V_TF,recoil=fired?Math.sin(Math.PI*cl((t-V_TF)/.25)):0,ba=sm(bu/.2)*(1-sm((t-V_TI-.9)/.4));
  if(bu>=0){if(bu<.3){spr('z_flash',BOWC.x,BOWC.y,300,300,0,(1-bu/.3)*.7,{col:GD});seq('shock_my',3,BOWC.x,BOWC.y,260,0,bu/.3,{col:GD2});}
   const bx=BOWC.x-Math.cos(AIM)*16*recoil,by=BOWC.y-Math.sin(AIM)*16*recoil,sc=1+.2*(1-eo(bu/.25));
   spr('bow',bx,by,150*sc,-1,AIM,.4*ba,{col:fired||t>V_TC?VI:GD});spr('bow',bx,by,142*sc,-1,AIM,ba,{mode:'source-over'});
   chip({x:IC.x,y:ISH.y+ISH.h+22},bu-.3,tr('250 % · 300 % SI JARDIN ACTIF'),GD,V_TF-V_TB);}
  
  const pu=t-V_TP,uu=cl((t-V_TU)/(V_TC-V_TU)),pull=eio(uu);let vp=PL,vs=150*eo(pu/.35);const mauve=sm((uu-.25)/.6);
  if(pu>=0&&t<V_TC+.02){if(pu<.3){spr('z_flash',PL.x,PL.y,360,360,0,(1-pu/.3)*.6,{col:GD});spr('z_cross2',PL.x,PL.y,300,300,0,1-pu/.3,{col:GD2});}
   vp={x:lerp(PL.x,NOCK.x,pull),y:lerp(PL.y,NOCK.y,pull)-60*Math.sin(Math.PI*pull)};vs=lerp(vs,70,pull);
   if(uu>0)for(let q=1;q<=6;q++){const qq=eio(cl(uu-q*.05)),gx=lerp(PL.x,NOCK.x,qq),gy=lerp(PL.y,NOCK.y,qq)-60*Math.sin(Math.PI*qq);spr('glow',gx,gy,vs*1.4*(1-q/8),vs*1.4*(1-q/8),0,.4*(1-q/7),{col:mauve>.5?VI:GD});}
   venusAt(X,vp,vs,t,mauve);
   if(uu>0&&uu<1)stream('pull',t,90,()=>{const an=s.R()*6.283;s.parts.push({x:vp.x+Math.cos(an)*vs*.45,y:vp.y+Math.sin(an)*vs*.45,vx:-80+s.R()*160,vy:-80+s.R()*160,sz:8+s.R()*7,life:.3+s.R()*.25,age:0,kk:s.R()<.5?'pati1':'part1',r:s.R()*6,col:mauve>.5?(s.R()<.5?VI2:VI):(s.R()<.5?GD2:GD)});});}
  
  const wu=(t-V_TW)/(V_TH-V_TW);
  if(wu>=0&&t<V_TC){const p=Math.min(1,eio(wu)),from={x:IC.x-10,y:ISH.y+40};const wx=wu<1?lerp(from.x,PL.x,p):vp.x+20,wy=wu<1?lerp(from.y,PL.y,p)-90*Math.sin(Math.PI*p):vp.y+10,wa=Math.atan2(PL.y-from.y,PL.x-from.x);
   if(wu<1){spr('streak_2',wx-Math.cos(wa)*60,wy-Math.sin(wa)*60,140,12,wa,.8,{col:GD2});spr('glow',wx,wy,70,70,0,.8,{col:GD});stream('wpn',t,80,()=>s.parts.push({x:wx,y:wy,vx:-60+s.R()*120,vy:-60+s.R()*120,sz:6+s.R()*6,life:.25+s.R()*.2,age:0,kk:'pati1',r:0,col:s.R()<.5?GD2:'#ffffff'}));}
   spr('weapon',wx,wy,110,-1,wu<1?wu*18:wa+2.6,1,{mode:'source-over'});
   if(uu>0){const ang=Math.atan2(wy-NOCK.y,wx-NOCK.x),len=Math.hypot(wx-NOCK.x,wy-NOCK.y);spr('z_lineglow',(wx+NOCK.x)/2,(wy+NOCK.y)/2,len,26,ang,.9,{col:mauve>.5?VI2:GD2});}}
  const hu=t-V_TH;if(hu>=0&&hu<.45){once('wh',()=>{k.shake(Tk,.3,5*s.S);emit(PL.x,PL.y,14,320,.3,GD);});spr('z_cross',PL.x,PL.y,260*eo(hu/.2),260*eo(hu/.2),0,1-hu/.45,{col:'#ffffff'});seq('hit2',3,PL.x,PL.y,180,0,hu/.3,{col:GD2});}
  if(uu>0&&uu<1)chip({x:PL.x,y:PL.y+110},t-V_TU,tr('VÉNUS ATTIRÉE DANS LA FLÈCHE'),VI,.9);
  
  const cu=t-V_TC;
  if(cu>=0&&!fired){const kq=eo(cu/(V_TF-V_TC)),sz=66+56*kq;once('merge',()=>{k.shake(Tk,.3,7*s.S);emit(NOCK.x,NOCK.y,18,380,.3,VI);});
   if(cu<.25)spr('z_flash',NOCK.x,NOCK.y,420,420,0,(1-cu/.25)*.7,{col:VI2});spr('z_vportal',NOCK.x,NOCK.y,sz*2.2,sz*2.2,-t*3,.45*kq);fb('vbw',4,t*14,NOCK.x,NOCK.y,sz*2.3,sz*2.3,0,.35);venusAt(X,NOCK,sz,t,1);
   for(let j=0;j<12;j++){const an=j*.523+t*2.4,d=190*(1-((t*2+j/12)%1));spr('hstreak',NOCK.x+Math.cos(an)*d,NOCK.y+Math.sin(an)*d,46,9,an,.85*(d/190),{col:j%2?VI2:'#ffffff'});}
   [0,.33,.66].forEach(o=>{const v=(t*2.4+o)%1;spr('z_ring1',NOCK.x,NOCK.y,sz*(3.4-2.4*v),sz*(3.4-2.4*v),0,v*.7,{col:VI2});});
   for(let j=0;j<3;j++){const ph=Math.floor(t*16+j*5);if(ph%2)spr('elec'+(1+(ph+j)%3),NOCK.x+Math.cos(ph)*sz*.6,NOCK.y+Math.sin(ph)*sz*.6,110,60,ph,.75,{col:VI2});}
   chip({x:TP.x,y:TG.y+TG.h+22},cu-.1,tr('CIBLE'),VI,V_TF-V_TC);}
  
  const fu=(t-V_TF)/(V_TI-V_TF);
  if(fu>=0&&fu<1.8){once('fire',()=>{k.shake(Tk,.3,10*s.S);emit(NOCK.x,NOCK.y,16,420,.3,VI2);});
   const p=Math.min(1,eio(fu)),x=lerp(NOCK.x,TP.x,p),y=lerp(NOCK.y,TP.y,p),fa=1-sm((fu-1)/.8),len=Math.hypot(x-NOCK.x,y-NOCK.y)+40;
   spr('z_ray',NOCK.x,NOCK.y,300*(.4+.6*p),len,AIM+Math.PI/2,.75*fa,{col:VI,ay:1});spr('z_ray',NOCK.x,NOCK.y,150*(.4+.6*p),len,AIM+Math.PI/2,.8*fa,{col:VI2,ay:1});
   spr('z_laser',(NOCK.x+x)/2,(NOCK.y+y)/2,len,60,AIM,.9*fa,{col:VI2});spr('z_lineglow',(NOCK.x+x)/2,(NOCK.y+y)/2,len,120,AIM,.7*fa,{col:VI});
   if(p>.35)fb('vbs',4,fu*12,x-Math.cos(AIM)*90,y-Math.sin(AIM)*90,320,120,AIM,.9*fa);
   if(fu<1){spr('z_spike',x,y,170,-1,AIM+Math.PI/2,1,{col:VI2});spr('glow',x,y,220,220,0,.9,{col:VI});venusAt(X,{x,y},60,t*3,1);}
   if(fu<.2)screenFill(`rgba(200,150,255,${.12*(1-fu/.2)})`);
   for(let j=0;j<7;j++){const off=(j-3)*26,q=((t*6+j*.37)%1);spr('streak_'+(1+j%4),lerp(NOCK.x,x,q)-Math.sin(AIM)*off,lerp(NOCK.y,y,q)+Math.cos(AIM)*off,120,6,AIM,.7*fa*(1-Math.abs(off)/100),{col:j%2?VI2:'#ffffff'});}
   if(fu<1)stream('arrow',t,120,()=>s.parts.push({x,y,vx:-Math.cos(AIM)*(30+s.R()*80)-90+s.R()*180,vy:-Math.sin(AIM)*(30+s.R()*80)-90+s.R()*180,sz:8+s.R()*6,life:.18+s.R()*.14,age:0,kk:'pati1',st:false,r:0,col:s.R()<.5?VI2:'#ffffff'}));}
  
  const iu=t-V_TI;
  if(iu>=0){once('imp',()=>{k.shake(Tk,.3,22*s.S);emit(TP.x,TP.y,36,680,.3,VI);emit(TP.x,TP.y,12,520,.3,'#ffffff');});
   const kq=eo(iu/.55),fa=1-sm((iu-.15)/.6);if(iu<.08)screenFill(`rgba(220,180,255,${.2*(1-iu/.08)})`);
   spr('glow',TP.x,TP.y,700*kq,600*kq,0,.3*fa,{col:'#8a30ff'});seq('z_core',4,TP.x,TP.y,500,0,iu/.55,{col:'#a050ff',a:.65});seq('z_core3',6,TP.x,TP.y,430,.4,iu/.65,{col:'#c080ff',a:.5});
   spr('z_impact',TP.x,TP.y,200+520*kq,200+520*kq,iu,(1-kq)*.5,{col:VI});spr('z_rays',TP.x,TP.y,300+700*kq,300+700*kq,-iu*.6,(1-kq)*.45,{col:VI2});
   g.save();g.translate(TP.x,TP.y+40);g.scale(1,.4);spr('z_shockring',0,0,250+1100*kq,250+1100*kq,0,1-kq,{col:VI2});g.restore();
   spr('z_ember2',TP.x,TP.y-40-70*iu,720,560,0,.8*(1-sm((iu-.3)/.8)),{col:'#b060ff'});
   once('vdeb',()=>{for(let q=0;q<30;q++){const an=s.R()*6.283,v=220+s.R()*500;s.parts.push({x:TP.x,y:TP.y,vx:Math.cos(an)*v,vy:Math.sin(an)*v-120,sz:10+s.R()*14,life:.5+s.R()*.5,age:0,kk:s.R()<.5?'debri':'z_rock_'+[1,3,5][q%3],r:s.R()*6,col:s.R()<.5?VI2:'#ffffff'});}});
   [[-120,.12],[130,.2],[0,.3]].forEach(([dx,d],j)=>{const u=iu-d;if(u>=0&&u<.5){const c={x:TP.x+dx,y:TP.y-20+j*30};seq('z_core3',6,c.x,c.y,200,j,u/.5,{col:'#c080ff',a:.55});spr('z_sboom',c.x,c.y,180*eo(u/.3),150*eo(u/.3),j,(1-u/.5)*.55,{col:VI2});once('vs'+j,()=>k.shake(Tk,.3,9*s.S));}});
   stream('vrise',t,36*(1-sm((iu-.5)/1.0)),()=>s.parts.push({x:TP.x-120+s.R()*240,y:TP.y-40+s.R()*120,vx:-20+s.R()*40,vy:-200+s.R()*120,sz:6+s.R()*6,life:.6+s.R()*.5,age:0,kk:'pati1',r:0,col:s.R()<.6?VI2:'#ffffff'}));
   if(s.dmg>0)txtPop({x:TP.x,y:TG.y+46},(iu-.05)/1.15,'-'+s.dmg,48,VI2);
   chip({x:TP.x,y:TG.y-16},iu-.25,tr(s.garden?'300 % · JARDIN ACTIF':'250 % ATK'),VI,1.2);
   if(s.kill){if(iu>=.5&&iu<1.1){const u=iu-.5;spr('crack',TP.x,TP.y,220,220,.4,1-u/.6,{col:VI2});once('ko',()=>{for(let q=0;q<26;q++){const an=s.R()*6.283,v=120+s.R()*300;s.parts.push({x:TP.x-50+s.R()*100,y:TP.y-80+s.R()*160,vx:Math.cos(an)*v,vy:Math.sin(an)*v-80,sz:12+s.R()*14,life:.5+s.R()*.4,age:0,kk:'debri',r:s.R()*6,col:q%2?VI2:'#ffffff'});}});}
    chip({x:TP.x,y:TG.y+TG.h+22},iu-.55,tr('ÉLIMINÉ'),'#ff6a6a');}}
  const hu2=t-V_TI-.75;
  if(s.kill&&s.heal>0&&hu2>=0){if(hu2<.6){[0,.5].forEach(o=>{const kq=cl(hu2/.6+o*.5);spr('up_ring2',IC.x,ISH.y+ISH.h-kq*170,180,46,0,(1-kq)*.8,{col:GN});});spr('glow',IC.x,IC.y,280,320,0,(1-hu2/.6)*.45,{col:GN});}
   txtPop({x:IC.x,y:ISH.y+60},(hu2-.02)/1.1,'+'+s.heal+' PV',32,GN);chip({x:IC.x,y:ISH.y+ISH.h+22},hu2-.1,tr('CIBLE ÉLIMINÉE · +10 % PV MAX'),GN);}
  drawParts(dt);g.restore();}
};


function fitText(g,txt,size,x,y){g.font=`italic 900 ${size}px Impact, "Arial Black", sans-serif`;const w=g.measureText(txt).width;if(w>296){size=Math.floor(size*296/w);g.font=`italic 900 ${size}px Impact, "Arial Black", sans-serif`;}g.fillStyle='#fff';g.fillText(txt,x,y);}
function energyPanel(s,X,t,a){ return;const {g}=X,e0=s.e0,e1=s.e1,e=lerp(e0,e1,eo(cl((t-P_T1-.05)/.4))),full=s.power&&t>=P_FULL,x=s.PX,y=s.PY;
 X.upright(x,y,()=>{g.globalAlpha=a;g.rotate(-.05);g.fillStyle='rgba(14,9,2,.9)';g.strokeStyle=full?'#ffffff':GD;g.lineWidth=2;if(full){g.shadowColor=GD;g.shadowBlur=18;}g.beginPath();g.roundRect(-160,-44,320,88,12);g.fill();g.stroke();g.shadowBlur=0;
  g.textAlign='center';g.textBaseline='middle';g.font='800 10px system-ui, sans-serif';g.fillStyle=GD2;{const t2=tr('PASSIF · CŒUR DE LA DÉESSE · ÉNERGIE DIVINE').split('').join(' ');const w=g.measureText(t2).width;if(w>300)g.font=`800 ${Math.floor(10*300/w)}px system-ui, sans-serif`;g.fillText(t2,0,-30);}
  g.fillStyle='rgba(255,255,255,.08)';g.fillRect(-140,-12,280,12);g.shadowColor=GD;g.shadowBlur=10;g.fillStyle=full?'#fff6c8':GD;g.fillRect(-140,-12,280*Math.min(1,(full?30:e)/30),12);g.shadowBlur=0;
  fitText(g,full?tr('PROCHAINE CAPACITÉ : +50 % DE DÉGÂTS'):s.cd>0?tr('RECHARGE · '+s.cd+' TOURS'):tr(Math.round(e)+' % / 30 % DE PV SOIGNÉS'),full?16:20,0,18);});}
function crownPanel(s,X,t,a){if(a<=0)return;const {g,spr}=X;let n=s.c0;for(let i=0;i<s.c1-s.c0;i++)if(t>=P_T1+.1+i*.06)n++;const full=n>=5,x=s.PX,y=s.PY+108;
 X.upright(x,y,()=>{g.globalAlpha=a;g.rotate(-.05);g.fillStyle='rgba(14,9,2,.9)';g.strokeStyle=full?'#ffffff':VI;g.lineWidth=2;if(full){g.shadowColor=VI;g.shadowBlur=18;}g.beginPath();g.roundRect(-160,-44,320,88,12);g.fill();g.stroke();g.shadowBlur=0;
  g.textAlign='center';g.textBaseline='middle';g.font='800 10px system-ui, sans-serif';g.fillStyle=VI2;{const t2=tr('PASSIF · COURONNE DIVINE · CHARGES').split('').join(' ');const w=g.measureText(t2).width;if(w>300)g.font=`800 ${Math.floor(10*300/w)}px system-ui, sans-serif`;g.fillText(t2,0,-30);}
  for(let i=0;i<5;i++){const on=i<n,cx=-96+i*48;g.save();g.translate(cx,-6);g.rotate(Math.PI/4);g.fillStyle=on?VI:'rgba(200,160,255,.15)';if(on){g.shadowColor=VI;g.shadowBlur=12;}g.fillRect(-9,-9,18,18);g.restore();if(on)spr('glow',cx,-6,40,40,0,.5,{col:VI});}
  fitText(g,full?tr('PROCHAINE CAPACITÉ : IGNORE 20 % DE RÉDUCTION'):tr(n+' / 5 CHARGES'),full?14:18,0,24);});}
const PASSIF={fx:[],images:FXN.map(U),sfxGain:.95,
 setup(k){const imp=k.imp||{},G=geo(k),q=imp.ishTick||{};
  this._g={...G,heals:[],e0:Number(q.e0)||0,e1:Number(q.e1)||0,c0:Math.min(5,Number(q.c0)||0),c1:Math.min(5,Number(q.c1)||0),power:!!q.power,cd:Number(q.cd)||0,turns:Number(q.turns)||0,low:!!q.low,
   off:P_OFF,DUR:P_DUR,T:0,done:new Set(),parts:[],emitT:{},last:0,R:rng(7),dim:dimLayer(k)};
  const s=this._g;s.heals=healRects(s,q.heals);s.PX=Math.max(s.L+170,s.ISH.x-200);s.PY=s.ISH.y+72;
  setTimeout(()=>{try{s.dim?.remove();}catch{}},(s.DUR-s.off+.6)*1000/sp());},
 frame(k,T0){const s=this._g;if(!s)return;k.top(60);const T=Math.min(T0+s.off,s.DUR),t=T;s.T=T;const dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;
  const X=tools(k,s),{g,spr,fb,once,chip,banner,emit,drawParts}=X;const {ISH,IC}=s;
  setDim(s.dim,sm((T-s.off)/.3)*.7*(1-sm((T-(s.DUR-.5))/.45)));
  banner(t-s.off,tr('COURONNE DIVINE'),tr('PASSIFS · ISHTAR · LA NATURE DIVINE D’ISHTAR'),1.0);
  X.begin();
  garden(s,X,t,sm((t-s.off)/.35)*(1-sm((t-(s.DUR-.45))/.4))*.8);
  chip({x:s.GC.x,y:ISH.y-44},t-s.off-.05,tr('JARDIN DE VÉNUS ACTIF'),GD,.9);
  const u=t-P_T1;if(u>=0){once('tick',()=>emit(IC.x+170,ISH.y+ISH.h,14,260,1,GN));if(u<.3)spr('flash',s.GC.x,ISH.y+ISH.h,800,160,0,(1-u/.3)*.4,{col:GD});
   chip({x:s.GC.x,y:ISH.y-44},u,s.turns>0?tr('SOINS DU JARDIN · ENCORE '+s.turns+' TOURS'):tr('SOINS DU JARDIN'),GN,1.2);}
  healPops(s,X,P_T1,t,s.heals);
  const pa=sm((t-s.off-.05)/.3)*(1-sm((t-(s.DUR-.4))/.35));energyPanel(s,X,t,pa);crownPanel(s,X,t,pa);
  const fl=t-P_FULL;if((s.power||s.c1>=5)&&fl>=0){once('full',()=>{k.shake(T0,.3,5*s.S);emit(IC.x,IC.y,20,340,.5,GD);emit(IC.x,IC.y,10,300,.5,VI);});
   const fa=sm(fl/.2)*(1-sm((t-(s.DUR-.4))/.35));if(fl<.45){spr('shock_spiky',IC.x,IC.y,150+400*eo(fl/.4),150+400*eo(fl/.4),0,(1-fl/.45)*.6,{col:GD});X.flare({x:IC.x,y:ISH.y+20},200*eo(fl/.3),1-fl/.45);}
   g.save();g.globalAlpha=fa*(.75+.25*Math.sin(t*6));g.beginPath();g.roundRect(ISH.x-6,ISH.y-6,ISH.w+12,ISH.h+12,11);g.shadowColor=GD;g.shadowBlur=22;g.strokeStyle='rgba(255,225,140,.95)';g.lineWidth=2.5;g.stroke();g.shadowColor=VI;g.strokeStyle='rgba(200,150,255,.7)';g.lineWidth=1.5;g.stroke();g.restore();
   fb('ybw',4,t*10,IC.x,ISH.y+ISH.h*.8,230,180,0,.3*fa);}
  drawParts(dt);g.restore();}
};

const casterIs=cls=>imp=>{try{const el=document.querySelector('#viewRoot .story-battle .story-fighter.'+cls),id=el?.getAttribute('data-fighter-id');const c=window.pkFighterCard?pkFighterCard(el):id!=null&&typeof cardById==='function'?cardById(Number(id)):null;return !!c&&isIshtar(c);}catch{return false;}};
PK.define({...ULTI_A,who:c=>isIshtar(c),action:'skill',cls:'uses-skill',total:imp=>(imp?.ishtar?.garden?A_DUR:A_SHORT)+.1,when:imp=>imp?.ishtar?.mode==='A'&&casterIs('uses-skill')(imp),sfx:'assets/pk/ishtar-A.mp3'+V});
PK.define({...ULTI_V,who:c=>isIshtar(c),action:'skill',cls:'uses-skill',total:imp=>(imp?.ishtar?.kill?V_DUR:V_SHORT)+.1,when:imp=>imp?.ishtar?.mode!=='A'&&Number(imp?.damage)>0&&casterIs('uses-skill')(imp),sfx:'assets/pk/ishtar-V.mp3'+V});
PK.define({...PASSIF,who:isIshtar,action:'ishgarden',cls:'attack-lunge',total:P_DUR-P_OFF+.1,sfx:'assets/pk/ishtar-garden.mp3'+V});


const story=()=>{try{return state?.story?.battle||null;}catch{return null;}};
if(typeof ishGardenTick==='function'){const base=ishGardenTick;ishGardenTick=function(team){const b=story(),snap=b&&Array.isArray(team)&&team===b.players?team.filter(isRw).map(u=>({u,g:Number(u.ishGarden)||0,fr:!!u.ishGardenFresh,e:Number(u.ishEnergy)||0,c:Number(u.ishCrown)||0,p:u.ishPower===true,hp:team.map(x=>x?.hp)})):null;
 const out=base.apply(this,arguments);
 try{if(snap&&typeof storyImpact!=='undefined'&&storyImpact)for(const x of snap){if(!(x.g>0)||x.fr||!(x.u.hp>0))continue;const heals=team.map((m,i)=>m&&m.hp>x.hp[i]?{id:m.cardId,amount:m.hp-x.hp[i],self:m===x.u}:null).filter(Boolean);
  storyImpact.ishQ={player:x.u.cardId,heals,e0:x.e,e1:x.u.ishPower===true&&!x.p?30:Number(x.u.ishEnergy)||0,c0:x.c,c1:Number(x.u.ishCrown)||0,power:x.u.ishPower===true,cd:Number(x.u.ishPowerCd)||0,turns:Number(x.u.ishGarden)||0};}}catch{}
 return out;};}
const CHAIN=['legendNext','juliusNext','bungeeNext','hisokaReveal','lelouchNext','escQ','escNext','asuQ','asuNext','royQ','royNext'];
if(typeof finishStoryAnimation==='function'){const base=finishStoryAnimation;finishStoryAnimation=function(){try{const imp=typeof storyImpact!=='undefined'?storyImpact:null;
 if(imp&&imp.ishQ){const q=imp.ishQ;delete imp.ishQ;imp.ishNext=[{action:'ishgarden',player:q.player,ishTick:q}];}
 const L=imp&&Array.isArray(imp.ishNext)?imp.ishNext[0]:null;
 if(L){const rest=imp.ishNext.slice(1);delete imp.ishNext;if(!state.story.battle?.result&&!(typeof reducedMotion==='function'&&reducedMotion())){const B=state.story.battle,nxt={...L,damage:0,counter:0,oldPlayerHp:B?.players?.find(x=>x.cardId===L.player)?.hp};const ms=window.pkMs?.(nxt);
  if(ms){for(const key of CHAIN)if(imp[key])nxt[key]=imp[key];if(rest.length)nxt.ishNext=rest;storyImpact=nxt;storyAnimating=true;storyFlash='';if(view==='combat')renderCombat();(typeof storyActDelay==='function'?storyActDelay:storyDelay)(ms,finishStoryAnimation);return;}}}}catch(e){console.warn('[pk] ishtar',e);}
 return base.apply(this,arguments);};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-ishtar.js");}
/* ishtar-jardin.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const SEEN=new Map(),SHOW=new Map(),DELAY=650,LIFE=2100;
 window.ishGardenFighterHTML=(unit,index,enemy)=>{try{
  if(!unit)return '';
  const n=Number(unit.ishHealN)||0,key=(enemy?'e':'p')+':'+(unit.cardId??unit.name??index),was=SEEN.get(key),now=Date.now();
  SEEN.set(key,n);
  
  if(was!==undefined&&n>0&&n!==was&&Number(unit.ishHealAmt)>0)SHOW.set(key,{n,amt:Math.round(Number(unit.ishHealAmt)),at:now});
  const s=SHOW.get(key);
  if(!s)return '';
  if(s.n!==n||now-s.at>DELAY+LIFE||!(unit.hp>0)){SHOW.delete(key);return '';}
  
  return `<span class="ish-garden-heal" aria-hidden="true" style="animation-delay:${DELAY-(now-s.at)}ms">+${s.amt}</span>`;
 }catch{return '';}};
 const id='ish-garden-css';if(document.getElementById(id))return;
 const st=document.createElement('style');st.id=id;st.textContent=
  '#viewRoot .story-fighter .ish-garden-heal{position:absolute;left:50%;top:30%;z-index:9;transform:translateX(-50%);font:900 20px/1 Outfit,sans-serif;color:#b8ffd0;white-space:nowrap;'+
  'text-shadow:0 0 10px #2dcf74,0 0 18px rgba(255,212,90,.55),0 2px 0 #00331a;pointer-events:none;opacity:0;animation:ish-garden-heal 2.1s ease both}'+
  '@keyframes ish-garden-heal{0%{opacity:0;transform:translate(-50%,12px) scale(.85)}18%,72%{opacity:1;transform:translate(-50%,0) scale(1)}100%{opacity:0;transform:translate(-50%,-18px) scale(1)}}';
 document.head.appendChild(st);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ishtar-jardin.js");}
/* abyss-fx.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(typeof document==='undefined')return;
const BASE='assets/abyss/ulq/',QV='?v=2911c';
const Tr=s=>{try{return typeof yuroT==='function'?yuroT(s):s;}catch{return s;}};
 
let TS=1;const W=1280,H=720,G='#3dffb0',G2='#c9fff0',BLACK='#030605',T_IGN=1.05;
const ctr=r=>({x:r.x+r.w/2,y:r.y+r.h/2}),SPAN=ctr;
const cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const eio=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;};eio.inv=y=>{y=cl(y);return y<.5?Math.cbrt(y/4):1-Math.cbrt(2*(1-y))/2;};
let seed=3;function rand(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;}
const rnd=(a,b)=>a+rand()*(b-a);

const FX=['arcs','aura1','aura2','aura3','bolt1','bolt2','bolt3','burst','crack','debri','dome1','dome2','elec1','elec2','elec3','fbb_1','fbb_2','fbb_3','fbb_4','fbs_1','fbs_2','fbs_3','fbs_4','fbw_1','fbw_2','fbw_3','fbw_4','flash','glow','glow_sphere','hit1_1','hit1_2','hit1_3','hit1_4','hit1_5','hit2_1','hit2_2','hit2_3','hstreak','part1','part2','part3','pati1','pillar','pillar_soft','shock_my_1','shock_my_2','shock_my_3','shock_spiky','slash1_1','smoke1','streak_1','streak_2','streak_3','streak_4','sw2_3','up_ring1'];
const IM={};let loading=null;
const load=(k,src)=>new Promise(res=>{const i=new Image();i.decoding='async';i.onload=()=>{IM[k]=i;res();};i.onerror=res;i.src=src;});
function preload(){return loading||(loading=Promise.all([load('art',BASE+'phase1.webp'+QV),load('art2',BASE+'phase2b.webp'+QV),load('art3',BASE+'phase3b.webp'+QV),...FX.map(k=>load(k,BASE+'fx/'+k+'.webp'+QV))]));}

const SND={},SFX={C:'C',B:null,L:'L',O:'O',T2:'T2',T3:'T3',H:null,E:null,R:null,A:null,LZ:'LZ',LT:'LT',FX:'FX'};
function sfxBuf(k){const ac=typeof gameAudio==='function'?gameAudio():null;if(!ac?.decodeAudioData||!k)return null;if(SND[k])return SND[k];SND[k]=fetch(BASE+'sons/'+k+'.mp3'+QV).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).catch(()=>{delete SND[k];return null;});return SND[k];}
function playSfx(code,speed,from=0){try{if(!(typeof state!=='undefined'&&state?.sound))return;const k=SFX[code];const p=sfxBuf(k);if(!p)return;const t0=performance.now();
 Promise.resolve(p).then(buf=>{const ac=gameAudio();if(!buf||!ac)return;const late=(performance.now()-t0)/1000*speed+from;if(late>buf.duration-.05)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;s.playbackRate.value=speed;g.gain.value=.85;s.connect(g);g.connect(ac.destination);s.start(ac.currentTime+.01,Math.max(0,late));s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);});}catch{}}

let ctx=null;const tc=new Map();
function tint(k,col){const key=k+col;if(tc.has(key))return tc.get(key);const im=IM[k],c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);tc.set(key,c);return c;}
function spr(k,x,y,w,h,rot=0,a=1,{col=null,mode='lighter',ax=.5,ay=.5,flip=false}={}){const im=IM[k];if(a<=0||!im||!(w>0))return;if(h<0)h=w*im.height/im.width;if(!(h>0))return;
 ctx.save();ctx.globalCompositeOperation=mode;ctx.globalAlpha=Math.min(1,a);ctx.translate(x,y);ctx.rotate(rot);if(flip)ctx.scale(-1,1);ctx.drawImage(col?tint(k,col):im,-w*ax,-h*ay,w,h);ctx.restore();}
let parts=[],shakeT=-9,shakeA=0,done=new Set(),nextP=0,nextB=0,bolts=[],lastT=0,ASH=null,rain=null,bgP=null;
const once=(k,f)=>{if(!done.has(k)){done.add(k);f();}};
function reset(){ASH=null;rain=null;nextB=0;bolts=[];seed=3;parts=[];shakeT=-9;shakeA=0;done=new Set();nextP=0;lastT=0;}
function emit(x,y,n,sp,up=1,col=null){for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(sp*.3,sp);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up*rnd(40,160),s:rnd(10,26),life:rnd(.35,.8),age:0,k:['part1','part2','part3','pati1'][Math.floor(rnd(0,4))],r:rnd(0,6),col});}}
function drawParts(dt){parts=parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const pc=p.col?(p.age/p.life<.3?'#ffffff':p.col):(p.age/p.life<.4?'#ffe0ff':'#c070ff');
 if(p.st){const vv=Math.hypot(p.vx,p.vy);spr('hstreak',p.x,p.y,p.s*(1+vv*.045),p.s*.45,Math.atan2(p.vy,p.vx),1-p.age/p.life,{col:pc});}else spr(p.k,p.x,p.y,p.s,-1,p.r,1-p.age/p.life,{col:pc});return true;});}
function fb(prefix,n,f,x,y,w,h,rot=0,a=1,mode='lighter',tintCol=null){if(a<=0)return;const k=prefix+'_'+(1+(((Math.floor(f)%n)+n)%n)),im=IM[k];if(!im)return;ctx.save();ctx.globalCompositeOperation=mode;ctx.globalAlpha=Math.min(1,a);ctx.translate(x,y);ctx.rotate(rot);ctx.drawImage(tintCol?tint(k,tintCol):im,-w/2,-h/2,w,h);ctx.restore();}
function seq(prefix,n,x,y,w,rot,u,opt={}){if(u<0||u>=1)return;spr(prefix+'_'+(1+Math.min(n-1,Math.floor(u*n))),x,y,w,-1,rot,opt.a??1,opt);}
function dmgU(p,txt,u,big=1,col='#ffffff'){if(u<0||u>1||!txt)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.9-.9*eo(u/.1):1;ctx.save();ctx.translate(p.x,p.y-28*eo(u));ctx.scale(big*pop,big*pop);ctx.rotate(-.06);ctx.globalAlpha=a;
 ctx.font='italic 900 38px Impact, "Arial Black", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=9;ctx.strokeStyle='#000';ctx.strokeText(txt,0,0);ctx.fillStyle=col;ctx.fillText(txt,0,0);ctx.restore();}
function txtPop(p,u,txt,size=30,col='#ffffff',rise=26){if(u<0||u>1||!txt)return;const a=1-sm((u-.72)/.28),pop=u<.1?1.8-.8*eo(u/.1):1;ctx.save();ctx.translate(p.x,p.y-rise*eo(u));ctx.scale(pop,pop);ctx.rotate(-.05);ctx.globalAlpha=a;
 ctx.font=`italic 900 ${size}px Impact, "Arial Black", sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=size*.22;ctx.strokeStyle='#000';ctx.strokeText(txt,0,0);ctx.fillStyle=col;ctx.fillText(txt,0,0);ctx.restore();}
 
const BLAB=()=>({x:BOC.x,y:BOSS.y+BOSS.h*.7});
function chip(p,u,txt,col=G,end=99){if(u<0||u>end||!txt)return;const a=sm(u/.2)*(1-sm((u-end+.3)/.3)),dy=8*(1-eo(u/.25));ctx.save();ctx.translate(p.x,p.y+dy);ctx.globalAlpha=a;
 ctx.font='800 12px system-ui, sans-serif';const w=ctx.measureText(txt).width+26;{const k=Math.min(TS,(FULL.w-40)/w);ctx.scale(k,k);}ctx.fillStyle='rgba(4,10,8,.9)';ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-w/2,-13,w,26,13);ctx.fill();ctx.stroke();
 ctx.fillStyle='#eafff6';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,0,1);ctx.restore();}
function banner(u,title,sub,y=362,dur=1.3){if(u<0||u>dur)return;const tin=eio(u/.2),a=1-sm((u-dur+.25)/.25),L=1800,sp=sub.split('').join(' ');ctx.save();
  ctx.font='italic 900 38px "Arial Black", Impact, sans-serif';const tw=ctx.measureText(title).width;ctx.font='700 12px system-ui, sans-serif';const k=Math.max(1,Math.min(TS,(FULL.w-60)/Math.max(tw,ctx.measureText(sp).width,1))),bh=78*k;
 ctx.globalAlpha=a;ctx.translate(W/2,y);ctx.rotate(-.104);
 ctx.beginPath();ctx.rect(-L/2,-bh/2,L*tin,bh);ctx.clip();ctx.fillStyle='rgba(2,10,7,.9)';ctx.fillRect(-L/2,-bh/2,L,bh);ctx.fillStyle=G;ctx.fillRect(-L/2,bh/2-3,L,3);ctx.fillStyle='rgba(230,255,245,.9)';ctx.fillRect(-L/2,-bh/2,L,1.5);ctx.scale(k,k);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(60,255,180,.75)';ctx.shadowBlur=16;ctx.font='italic 900 38px "Arial Black", Impact, sans-serif';ctx.fillStyle='#fff';ctx.fillText(title,0,-8);
 ctx.shadowBlur=0;ctx.font='700 12px system-ui, sans-serif';ctx.fillStyle='#bfffe6';ctx.fillText(sp,0,22);ctx.restore();}
function crackle(x,y,t,rate,R,a,col=G2){if(a>0&&t>nextB){nextB=t+rate;bolts.push({x:x+rnd(-R,R),y:y+rnd(-R,R),k:['bolt1','bolt2','bolt3','elec1','elec2','elec3'][Math.floor(rnd(0,6))],r:rnd(0,6.28),s:rnd(40,90),t0:t,life:rnd(.06,.12),a,col});}
 bolts=bolts.filter(b=>{const u=(t-b.t0)/b.life;if(u>1)return false;spr(b.k,b.x,b.y,b.s,-1,b.r,(1-u)*b.a,{col:b.col});return true;});}
function orb(x,y,r,t,a,dark=false){if(a<=0)return;spr('glow',x,y,r*6,r*6,0,.55*a,{col:G});
 if(dark){spr('glow_sphere',x,y,r*2.6,r*2.6,0,a,{col:G});spr('glow_sphere',x,y,r*2.1,r*2.1,0,a,{col:BLACK,mode:'source-over'});spr('arcs',x,y,r*3,r*3,t*4,.8*a,{col:G2});}
 else{spr('glow_sphere',x,y,r*2.4,r*2.4,0,a,{col:G});spr('glow',x,y,r*1.6,r*1.6,0,a,{col:'#ffffff'});spr('arcs',x,y,r*3.2,r*3.2,t*3,.5*a,{col:G2});}}
function beam(x0,y0,x1,y1,w,t,a,dark=false){if(a<=0)return;const L=Math.hypot(x1-x0,y1-y0),ang=Math.atan2(y1-y0,x1-x0),mx=(x0+x1)/2,my=(y0+y1)/2,wob=1+.08*Math.sin(t*60);
 spr('streak_2',mx,my,L*1.08,w*2.6*wob,ang,.55*a,{col:G});fb('fbs',4,t*30,mx,my,L*1.1,w*1.8*wob,ang,.9*a,'lighter');
 if(dark){spr('streak_1',mx,my,L*1.04,w*1.25*wob,ang,a,{col:BLACK,mode:'source-over'});spr('streak_3',mx,my,L*1.02,w*.25,ang,.7*a,{col:G2});}
 else{spr('streak_1',mx,my,L*1.04,w*1.1*wob,ang,a,{col:G2});spr('streak_3',mx,my,L*1.02,w*.45*wob,ang,a,{col:'#ffffff'});}
 if(t>nextP){nextP=t+.015;const q=rand();parts.push({x:lerp(x0,x1,q),y:lerp(y0,y1,q),vx:Math.cos(ang)*500+rnd(-80,80),vy:Math.sin(ang)*500+rnd(-80,80),s:rnd(10,20),life:rnd(.2,.4),age:0,k:'pati1',st:true,r:0,col:G2});}}
function boom(x,y,u,size,dark=false){if(u<0||u>.9)return;const k=eo(u/.4),fa=1-sm((u-.15)/.6);
 spr('glow',x,y,500*size*k,500*size*k,0,.7*fa,{col:G});seq('hit2',3,x,y,300*size,u*2,u/.3,{col:G});fb('fbb',4,u/.3*4,x,y,260*size,260*size,-.6,u<.3?1:0,'lighter');
 if(dark)spr('dome2',x,y+30*size,360*size*k,300*size*k,0,fa*.8,{col:BLACK,mode:'source-over',ay:.85});
 seq('hit1',5,x,y,220*size,u*3,u/.22,{col:'#ffffff'});seq('shock_my',3,x,y,320*size,u,u/.35,{col:G2});
 spr('sw2_3',x,y,(80+380*k)*size,(80+380*k)*size,0,(1-k)*.9,{col:G2});spr('shock_spiky',x,y,(120+600*k)*size,(120+600*k)*size,0,(1-k)*.6,{col:G});
 spr('smoke1',x-30*size,y-40*size*k,300*size*k,-1,u,sm((u-.2)/.3)*(1-sm((u-.55)/.35))*.55,{col:'#0d2a20',mode:'source-over'});}

let EV=null,V='C',DUR=3.2,BOSS={x:572,y:82,w:136,h:192},BOC=ctr(BOSS),PL=[],FULL={x:0,y:0,w:W,h:H},S=1,CARD_DIM=[],PHASE=1;
let TR={P:2,CUT0:.9,CUT1:2.1,title:'ENCIERRA, MURCIÉLAGO',pre:'RESURRECCIÓN',sub:'PHASE 2 · MURCIÉLAGO',art:'art2'};
const fillFull=(c)=>{ctx.save();ctx.fillStyle=c;ctx.fillRect(FULL.x-20,FULL.y-20,FULL.w+40,FULL.h+40);ctx.restore();};
const left=()=>PL.length?PL.reduce((m,r)=>r.x<m.x?r:m,PL[0]):{x:400,y:368,w:140,h:212},right=()=>PL.length?PL.reduce((m,r)=>r.x>m.x?r:m,PL[0]):{x:743,y:358,w:136,h:194},mid=()=>{const l=left(),r=right();return {x:(l.x+r.x)/2,y:(l.y+r.y)/2,w:(l.w+r.w)/2,h:(l.h+r.h)/2};};
const P=i=>PL[i]||PL.find(Boolean)||{x:572,y:358,w:136,h:194};
const sign=n=>n>0?'-'+n:'0';
const hitTxt=e=>e.dodge?Tr('ESQUIVE'):e.blocked?Tr('ANNULÉ'):e.reflect?Tr('RENVOYÉ'):sign(e.dmg);

const MV=new Map();
function cardSrc(r,dx=0,dy=0,flash=0,rot=0,dim=0){if(!r||!r.el)return;MV.set(r.el,{dx,dy,flash,rot,dim,sc:1});}
function bossMove(dx=0,dy=0,sc=1,flash=0,glow=0,a=1){if(!BOSS.el)return;MV.set(BOSS.el,{dx,dy,flash,rot:0,dim:0,sc,glow,a});}
function applyMoves(){for(const [el,m] of MV){const f=[];if(m.flash>0)f.push(`brightness(${(1+1.6*m.flash).toFixed(2)}) saturate(${(1-.5*m.flash).toFixed(2)})`);if(m.dim>0)f.push(`brightness(${(1-m.dim).toFixed(3)})`);if(m.glow>0)f.push(`drop-shadow(0 0 ${(26*m.glow*S).toFixed(1)}px ${G})`);
 el.style.translate=m.dx||m.dy?`${(m.dx*S).toFixed(1)}px ${(m.dy*S).toFixed(1)}px`:'';el.style.rotate=m.rot?(m.rot*57.3).toFixed(2)+'deg':'';el.style.scale=m.sc&&m.sc!==1?m.sc.toFixed(4):'';el.style.filter=f.join(' ');el.style.opacity=m.a!=null&&m.a<1?m.a.toFixed(3):'';}}
function clearMoves(){for(const el of MV.keys()){el.style.translate='';el.style.rotate='';el.style.scale='';el.style.filter='';el.style.opacity='';}MV.clear();}

let bossImg=null,bossImgSrc='';
function setBossArt(p){const img=bossImg;if(!img)return;const src=BASE+(p>1?'phase'+p+'b':'phase'+p)+'.webp';if(img.dataset.abArt===String(p))return;img.dataset.abArt=String(p);img.src=src;}

function renderCero(t){const T0=T_IGN,TF=T0+.55,TE=TF+.45,tgt=P(EV.t),tc=ctr(tgt),O={x:BOC.x+8,y:BOSS.y+BOSS.h+30};
 const ch=sm((t-T0)/.45)*(1-sm((t-TF-.05)/.1));orb(O.x,O.y,10+22*eo((t-T0)/.55),t,ch);crackle(O.x,O.y,t,.025,60,ch);
 if(ch>0&&t>nextP){nextP=t+.02;const an=rnd(0,6.283),d=rnd(90,160);parts.push({x:O.x+Math.cos(an)*d,y:O.y+Math.sin(an)*d,vx:-Math.cos(an)*d*3,vy:-Math.sin(an)*d*3,s:rnd(8,16),life:.3,age:0,k:'pati1',st:true,r:0,col:G2});}
 const bu=(t-TF)/(TE-TF);if(bu>=0&&bu<1.3){const ext=eo(bu/.18),a=1-sm((bu-.85)/.45),w=34*(1-.5*sm((bu-.6)/.6));beam(O.x,O.y,lerp(O.x,tc.x,ext),lerp(O.y,tc.y,ext),w,t,a);orb(O.x,O.y,26,t,a*.9);once('fire',()=>{shakeT=t;shakeA=9;});}
 const hu=t-(TF+.06);if(hu>=0)once('hit',()=>{shakeT=t;shakeA=16;emit(tc.x,tc.y,26,520,.3,G);});boom(tc.x,tc.y,hu,1);
 dmgU({x:tc.x+30,y:tgt.y+60},hitTxt(EV),(hu-.05)/1.1,1.15,'#9dffd8');const hits=[[EV.t,hu]];
 for(const m of EV.more||[]){const r=P(m.i),c=ctr(r);boom(c.x,c.y,hu-.08,.8);dmgU({x:c.x+30,y:r.y+60},sign(m.dmg),(hu-.13)/1.1,1,'#9dffd8');hits.push([m.i,hu-.08]);}
 if(EV.res)chip({x:tc.x,y:tgt.y+tgt.h+22},hu-.2,Tr('VIDE · +15 % DE DÉGÂTS SUBIS'),'#b48cff');
 return {hits};}

function lance(x,y,ang,L,a,t){if(a<=0)return;const mx=x-Math.cos(ang)*L/2,my=y-Math.sin(ang)*L/2,fl=1+.1*Math.sin(t*50);
 spr('streak_2',mx,my,L*1.1,60*fl,ang,.6*a,{col:G});spr('streak_1',mx,my,L,26*fl,ang,a,{col:G2});spr('streak_3',mx,my,L*.98,9,ang,a,{col:'#ffffff'});spr('hstreak',x-Math.cos(ang)*30,y-Math.sin(ang)*30,120,50*fl,ang,a,{col:'#ffffff'});spr('glow',x,y,140,140,0,.8*a,{col:G});}
function renderLanza(t){const T0=T_IGN,TT=T0+.55,TH=TT+.14,tgt=P(EV.t),tc=ctr(tgt),PC={x:BOC.x-130,y:BOSS.y+BOSS.h+26},LL=240;
 const fu=(t-T0)/.45,ang0=0,angT=Math.atan2(tc.y-PC.y,tc.x-PC.x);
 if(t>=T0&&t<TT){const L=LL*eo(fu),ang=lerp(ang0,angT,eio((t-TT+.18)/.18)),back=20*sm((t-TT+.1)/.1);const tipx=PC.x+Math.cos(ang)*(LL/2-back),tipy=PC.y+Math.sin(ang)*(LL/2-back);lance(tipx,tipy,ang,L,sm(fu/.2),t);crackle(PC.x,PC.y,t,.03,110,sm(fu/.3));}
 const P0={x:PC.x+Math.cos(angT)*LL/2,y:PC.y+Math.sin(angT)*LL/2},tu=(t-TT)/(TH-TT);
 if(tu>=0&&tu<1){const k=tu*tu,x=lerp(P0.x,tc.x,k),y=lerp(P0.y,tc.y,k);spr('streak_2',(P0.x+x)/2,(P0.y+y)/2,Math.hypot(x-P0.x,y-P0.y),40,angT,.7,{col:G});lance(x,y,angT,300,1,t);}
 const hu=t-TH;if(hu>=0)once('hit',()=>{shakeT=t;shakeA=24;emit(tc.x,tc.y,40,700,.3,G);emit(tc.x,tc.y,16,500,.3,'#ffffff');});
 if(hu>=0&&hu<.06)fillFull(`rgba(220,255,240,${.8*(1-hu/.06)})`);boom(tc.x,tc.y,hu,1.6);
 if(hu>=0&&hu<.9){const k=eo(hu/.45);spr('dome1',tc.x,tgt.y+tgt.h,700*k,520*k,0,(1-sm((hu-.1)/.6))*.8,{col:G,ay:.9});spr('debri',tc.x,tc.y,600*k,-1,hu,(1-sm((hu-.2)/.5))*.8,{col:'#d0fff0',mode:'source-over'});}
 dmgU({x:tc.x,y:tgt.y+50},hitTxt(EV),(hu-.05)/1.15,1.3,'#9dffd8');
 if(EV.steal)chip({x:tc.x,y:tgt.y+tgt.h+22},hu-.3,Tr('VITESSE −#').replace('#',EV.steal),'#ff4d5e');
 const hits=[[EV.t,hu]];PL.forEach((r,i)=>{if(i!==EV.t&&Math.abs(ctr(r).x-tc.x)<r.w*1.6)hits.push([i,hu-.08]);});return {hits};}

function renderOscuras(t){const T0=T_IGN,TF=T0+.6,TE=TF+.6,O={x:BOC.x,y:BOSS.y+BOSS.h+34},L0=ctr(left()).x-60,R0=ctr(right()).x+60,M=mid();
 const ch=sm((t-T0)/.45)*(1-sm((t-TF-.1)/.15));orb(O.x,O.y,12+26*eo((t-T0)/.6),t,ch,true);crackle(O.x,O.y,t,.02,80,ch);
 for(let j=0;j<4;j++){const a=ch*sm((t-T0-j*.08)/.2);spr('streak_'+(1+j),O.x,O.y,600*a,10,j*.785+.4,.7*a,{col:BLACK,mode:'source-over'});spr('streak_'+(1+j),O.x,O.y,600*a,3,j*.785+.4,.6*a,{col:G});}
 const bu=(t-TF)/(TE-TF);if(bu>=0&&bu<1.25){const sweep=eio(bu),tx=lerp(L0,R0,sweep),ty=M.y+M.h*.55,a=1-sm((bu-.9)/.35);beam(O.x,O.y,tx,ty,70,t,a,true);orb(O.x,O.y,36,t,a,true);spr('glow',tx,ty,360,200,0,.7*a,{col:G});once('fire',()=>{shakeT=t;shakeA=12;});if(bu<1){shakeT=t;shakeA=Math.max(shakeA*.9,8);}}
 const hits=(EV.hits||[]).map((h,j)=>{const r=P(h.i),tc=ctr(r),tm=TF+eio.inv((tc.x-L0)/(R0-L0))*(TE-TF),hu=t-tm;
  if(hu>=0)once('h'+j,()=>{shakeT=t;shakeA=18;emit(tc.x,tc.y,22,560,.3,G);});boom(tc.x,tc.y,hu,1.15,true);dmgU({x:tc.x+(j%2?34:-34),y:r.y+60},hitTxt(h),(hu-.05)/1.1,1.05,'#9dffd8');return [h.i,hu];});
 return {hits};}

function bossBar(u){if(u<0)return;const a=sm(u/.3)*(1-sm((lastT-(DUR-.45))/.4)),fill=eio((u-.35)/.9),y=30;ctx.save();ctx.globalAlpha=a;
 const g=ctx.createLinearGradient(0,0,0,70);g.addColorStop(0,'rgba(2,8,6,.96)');g.addColorStop(1,'rgba(2,8,6,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,78);
 ctx.font='italic 900 18px "Arial Black", Impact, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#eafff6';ctx.fillText('ULQUIORRA CIFER',W/2,y-14);
 ctx.font='700 10px system-ui, sans-serif';ctx.fillStyle='#7fffd0';ctx.fillText((Tr('BOSS DE L\'ABYSSE')+' · '+(TR.P===2?'MURCIÉLAGO':'SEGUNDA ETAPA')).split('').join(' '),W/2,y+22);
 const bw=520,bx=W/2-bw/2;ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(bx-2,y-2,bw+4,14);ctx.shadowColor=G;ctx.shadowBlur=14;ctx.fillStyle=G;ctx.fillRect(bx,y,bw*fill,10);ctx.shadowBlur=0;ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(bx,y,bw*fill,2);
 if(fill>0&&fill<1)spr('hstreak',bx+bw*fill,y+5,80,30,0,1,{col:'#ffffff'});
 for(let i=1;i<=3;i++){const px=bx+bw+24+(i-1)*22,on=i<=TR.P,pop=i===TR.P?1+.5*Math.max(0,1-(u-.2)/.3)*(u>.2?1:0):1;ctx.save();ctx.translate(px,y+5);ctx.rotate(Math.PI/4);ctx.scale(pop,pop);ctx.fillStyle=on?(i===TR.P?G:'#2a7d63'):'rgba(255,255,255,.15)';if(i===TR.P){ctx.shadowColor=G;ctx.shadowBlur=16;}ctx.fillRect(-6,-6,12,12);ctx.restore();}
 ctx.restore();}
function phaseBanner(u){if(u<0)return;const tin=eio(u/.25),tout=sm((u-1.4)/.3),a=1-tout,bh=96,L=1800,y=362;ctx.save();ctx.globalAlpha=a;ctx.translate(W/2,y);ctx.rotate(-.104);ctx.beginPath();ctx.rect(-L/2,-bh/2,L*tin,bh);ctx.clip();
 ctx.fillStyle='rgba(2,10,7,.9)';ctx.fillRect(-L/2,-bh/2,L,bh);ctx.fillStyle=G;ctx.fillRect(-L/2,bh/2-4,L,4);ctx.fillStyle='rgba(230,255,245,.9)';ctx.fillRect(-L/2,-bh/2,L,1.5);ctx.restore();
 const ta=sm((u-.12)/.2)*a;ctx.save();ctx.globalAlpha=ta;ctx.translate(W/2+60*(1-eo((u-.12)/.3)),y-6);ctx.rotate(-.104);ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='italic 900 52px "Arial Black", Impact, sans-serif';ctx.shadowColor='rgba(60,255,180,.75)';ctx.shadowBlur=20;ctx.fillStyle='#fff';
 const p1=Tr('PHASE #').replace('#',TR.P),p2=TR.P===2?'MURCIÉLAGO':Tr('DERNIÈRE FORME');const w1=ctx.measureText(p1).width;ctx.font='italic 900 34px "Arial Black", Impact, sans-serif';const w2=ctx.measureText(p2).width,gap=34,x0=-(w1+gap+w2)/2;
 ctx.textAlign='left';ctx.font='italic 900 52px "Arial Black", Impact, sans-serif';ctx.fillText(p1,x0,0);ctx.font='italic 900 34px "Arial Black", Impact, sans-serif';ctx.fillStyle='#9dffd8';ctx.fillText(p2,x0+w1+gap,4);ctx.restore();}

function cinematic(t){const u=(t-TR.CUT0)/(TR.CUT1-TR.CUT0);if(u<0||u>1)return;const tin=eio(u/.15),im=IM[TR.art];if(!im)return;const X=FULL.x,Y=FULL.y,WW=FULL.w,HH=FULL.h;
 ctx.save();ctx.fillStyle='#000';ctx.fillRect(X,Y,WW,HH);ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+WW*1.3*tin,Y);ctx.lineTo(X+WW*1.3*tin-300,Y+HH);ctx.lineTo(X,Y+HH);ctx.closePath();ctx.clip();
  const s=Math.max(WW/im.width,HH/im.height*1.05)*(1.12+.1*u),iw=im.width*s,ih=im.height*s;const ix=TR.P===2?X+WW/2-iw*.5-40*u:X+WW/2-iw*.5+30*u,iy=TR.P===2?Y+HH/2-ih*.42:Y+HH/2-ih*.4-30*u;
 ctx.filter=TR.P===2?'contrast(1.15) brightness(.92)':'contrast(1.2) brightness(.95) saturate(1.2)';ctx.drawImage(im,ix,iy,iw,ih);ctx.filter='none';
 ctx.globalCompositeOperation='multiply';ctx.fillStyle=TR.P===2?'rgba(120,220,190,1)':'rgba(70,160,140,1)';ctx.fillRect(X,Y,WW,HH);ctx.globalCompositeOperation='source-over';
 for(let k=0;k<7;k++){const yy=Y+HH*(120+k*75+20*Math.sin(k*1.7))/H,x=X+((t*(1400+k*180)+k*300)%(WW+600))-300;fb('fbs',4,t*30+k,x,yy,420,30,0,.7,'lighter');}ctx.restore();
 const lb=Math.max(78,HH*.108)*tin;ctx.fillStyle='#000';ctx.fillRect(X,Y,WW,lb);ctx.fillRect(X,Y+HH-lb,WW,lb);ctx.fillStyle=G;ctx.fillRect(X,Y+lb-2,WW*tin,2);ctx.fillRect(X+WW*(1-tin),Y+HH-lb,WW,2);
 const ta=sm((u-.18)/.15)*(1-sm((u-.9)/.1)),sc=Math.min(1,WW/900)*(1+.25*(1-eo((u-.18)/.25)));ctx.save();ctx.globalAlpha=ta;ctx.translate(X+WW*(WW<900?.5:.68),Y+HH-150);ctx.rotate(-.06);ctx.scale(sc,sc);ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='800 16px system-ui, sans-serif';ctx.fillStyle='#9dffd8';ctx.fillText(TR.pre.split('').join('  '),0,-50);
 ctx.font='italic 900 62px "Arial Black", Impact, sans-serif';ctx.lineJoin='round';ctx.lineWidth=10;ctx.strokeStyle='#000';ctx.strokeText(TR.title,0,0);ctx.shadowColor='rgba(60,255,180,.8)';ctx.shadowBlur=24;ctx.fillStyle='#fff';ctx.fillText(TR.title,0,0);ctx.restore();
 if(u<.06){ctx.fillStyle=`rgba(230,255,245,${.9*(1-u/.06)})`;ctx.fillRect(X,Y,WW,HH);}if(u>.93){ctx.fillStyle=`rgba(230,255,245,${(u-.93)/.07})`;ctx.fillRect(X,Y,WW,HH);}}
function renderTr(t,L){const Pp=TR.P,prev=Pp-1,T_SWAP=TR.CUT1,after=t>=T_SWAP,u=t-T_SWAP;
 
 const push=after?.12*Math.pow(Math.max(0,1-u/.35),2):.14*eio(t/TR.CUT0),beat=Pp===3&&!after?[.35,.72].reduce((m,b)=>m+.05*Math.max(0,1-Math.abs(t-b)/.08),0):0;L.zoom=1+push+beat;
 const black=Pp===3?sm(t/.5)*(1-sm((u-.1)/.6)):0;
 PL.forEach((r,i)=>{const hu=u-.12-i*.04,kb=hu>=0?Math.sin(Math.PI*cl(hu/.4))*(1-cl(hu/.4)):0,fl=hu>=0?Math.max(0,1-hu/.2):0;cardSrc(r,kb?rnd(-5,5)*kb:0,26*kb,fl*.8,.05*kb*(i-1),.88*black);});
 if(black>0){L.back=`rgba(0,0,0,${.88*black})`;}
 const charge=sm(t/TR.CUT0);
 if(!after){setBossArt(prev);
  if(Pp===2){if(!rain){const sd=seed;seed=55;rain=Array.from({length:120},()=>({x:rnd(-100,W+100),y:rnd(-H,H),v:rnd(900,1500),l:rnd(60,160)}));seed=sd;}
   rain.forEach(d=>{const y=((d.y+d.v*t)%(H+300))-150;spr('streak_'+(1+(Math.floor(d.x)&3)),d.x,y,d.l,5,Math.PI/2+.12,.7*charge+.2,{col:G2});});spr('pillar_soft',BOC.x,BOSS.y+230,260*charge,760,0,.45*charge,{col:G,ay:1});}
  else{for(let j=0;j<5;j++){const a=sm((t-.2-j*.12)/.25);spr('streak_'+(1+j%4),BOC.x,BOC.y,900*a,10,j*1.257+.5,.85*a,{col:BLACK,mode:'source-over'});spr('streak_'+(1+j%4),BOC.x,BOC.y,900*a,3,j*1.257+.5,.8*a,{col:G});}}
  const trem=1+7*charge*charge;bossMove(rnd(-trem,trem),rnd(-trem,trem),1+.04*charge,0,charge);
  if(Pp===3){const ca=charge;spr('crack',BOC.x-30,BOC.y-40,90,90,.4,ca,{col:BLACK,mode:'source-over'});spr('crack',BOC.x+34,BOC.y+30,80,80,2.3,ca,{col:BLACK,mode:'source-over'});spr('crack',BOC.x,BOC.y,110,110,1.2,ca,{col:G,mode:'lighter'});}
  crackle(BOC.x,BOC.y,t,.025,100,charge,Pp===3?G:G2);
  if(t>nextP){nextP=t+.02;const an=rnd(0,6.283),d=rnd(140,260);parts.push({x:BOC.x+Math.cos(an)*d,y:BOC.y+Math.sin(an)*d,vx:-Math.cos(an)*d*2.8,vy:-Math.sin(an)*d*2.8,s:rnd(10,18),life:.35,age:0,k:'pati1',st:true,r:0,col:G2});}}
 else{setBossArt(Pp);if(globalThis.__abxHold)globalThis.__abxHold.done=true;once('swap',()=>{shakeT=t;shakeA=Pp===3?26:22;emit(BOC.x,BOC.y,60,900,.3,G);emit(BOC.x,BOC.y,20,700,.3,'#ffffff');});
  const k=eo(u/.55),fa=1-sm((u-.15)/.7);
  if(Pp===2){const pr=eo(u/.25),pf=1-sm((u-.5)/.7);spr('pillar_soft',BOC.x,BOSS.y+240,420,900*pr,0,.7*pf,{col:G,ay:1});spr('pillar',BOC.x,BOSS.y+240,260,900*pr,0,.95*pf,{col:G2,ay:1});spr('pillar',BOC.x,BOSS.y+240,90,900*pr,0,pf,{col:'#ffffff',ay:1});
   [0,.2,.4].forEach(o=>{const v=cl((u-o)/.6);if(v>0&&v<1)spr('up_ring1',BOC.x,BOSS.y+230-v*300,300+200*v,80,0,(1-v),{col:G2});});}
  else{spr('dome2',BOC.x,BOSS.y+240,1100*k,800*k,0,fa*.9,{col:BLACK,mode:'source-over',ay:.9});spr('dome1',BOC.x,BOSS.y+240,1000*k,720*k,0,fa*.5,{col:G,ay:.9});}
  spr('glow',BOC.x,BOC.y,1200*k,1200*k,0,.7*fa,{col:G});seq('shock_my',3,BOC.x,BOC.y,800,u,u/.45,{col:G2});spr('shock_spiky',BOC.x,BOC.y,300+1500*k,300+1500*k,0,(1-k)*.85,{col:G});
  [0,.12].forEach((d,j)=>{const r=eo((u-d)/.6);if(r>0&&r<1)spr('sw2_3',BOC.x,BOC.y,200+1600*r,200+1600*r,0,(1-r)*.9,{col:j?G:G2});});spr('debri',BOC.x,BOC.y,900*k,-1,u,fa*.8,{col:'#d0fff0',mode:'source-over'});
  const aa=sm((u-.15)/.4)*(1-sm((t-(DUR-.5))/.45));
  if(Pp===2){fb('fbw',4,t*12,BOC.x,BOC.y-40,360,360,0,.7*aa,'lighter');spr('glow',BOC.x,BOC.y,380+30*Math.sin(t*6),420,0,.45*aa,{col:G});}
  else{for(let j=0;j<3;j++){const kk=['aura1','aura2','aura3'][(Math.floor(t*18)+j)%3];spr(kk,BOC.x,BOC.y+40,380-j*40,360-j*40,0,(.8-j*.2)*aa,{col:j?G:BLACK,mode:j?'lighter':'source-over',ay:.65});}crackle(BOC.x,BOC.y,t,.04,120,aa*.8,G);}
  const fl=Math.max(0,1-u/.4),pop=1+.15*Math.max(0,1-u/.35);bossMove(0,0,pop,fl,1);}
 
 L.ui=()=>{if(after&&u<.08){fillFull(`rgba(230,255,245,${.85*(1-u/.08)})`);}if(after){phaseBanner(u-.45);bossBar(u-.3);}cinematic(t);};}

function hierroGauge(n,max,a,flashIdx=-1,fl=0){if(a<=0||!max)return;const y=BOSS.y+BOSS.h+32,w=15,gap=4,x0=BOC.x-(max*(w+gap)-gap)/2;ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(0,0,0,.75)';ctx.fillRect(x0-6,y-7,max*(w+gap)-gap+12,14);
 for(let i=0;i<max;i++){const on=i<n;ctx.fillStyle=on?'#cfe8e0':'rgba(255,255,255,.12)';if(on){ctx.shadowColor=G;ctx.shadowBlur=8;}ctx.fillRect(x0+i*(w+gap),y-4,w,8);ctx.shadowBlur=0;if(i===flashIdx&&fl>0){ctx.fillStyle=`rgba(255,255,255,${fl})`;ctx.fillRect(x0+i*(w+gap)-2,y-6,w+4,12);}}
 ctx.font='800 9px system-ui, sans-serif';ctx.fillStyle='#cfe8e0';ctx.textAlign='right';ctx.textBaseline='middle';ctx.fillText('HIERRO',x0-10,y);ctx.restore();}
function hierroShield(a,t,hit=0){if(a<=0)return;const cx=BOC.x,cy=BOC.y+8;spr('glow',cx,cy,300,340,0,.25*a,{col:'#b8d8cf'});ctx.save();ctx.translate(cx,cy);ctx.scale(1,1.25);ctx.translate(-cx,-cy);
 spr('sw2_3',cx,cy,230+10*hit,230+10*hit,0,(.55+.45*hit)*a,{col:'#dff3ec'});spr('arcs',cx,cy,250,250,t*.6,.5*a,{col:'#cfe8e0'});ctx.restore();}
function eye(x,y,s,a,col=G,glow=0){if(a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=a;if(glow){ctx.shadowColor=col;ctx.shadowBlur=16*glow;}
 ctx.fillStyle='rgba(0,0,0,.85)';ctx.beginPath();ctx.ellipse(0,0,15,9,0,0,6.283);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-15,0);ctx.quadraticCurveTo(0,-12,15,0);ctx.quadraticCurveTo(0,12,-15,0);ctx.stroke();
 ctx.fillStyle=col;ctx.beginPath();ctx.arc(0,0,4.5,0,6.283);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(0,0,1.4,3.6,0,0,6.283);ctx.fill();ctx.restore();}
function reticle(p,u,a,col='#ff4d5e',label=''){if(a<=0)return;const lock=eo(u/.5),r=120-50*lock,rot=(1-lock)*2+u*.8;ctx.save();ctx.translate(p.x,p.y);ctx.globalAlpha=a;ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=12;ctx.lineWidth=3;
 ctx.rotate(rot);for(const [a0,a1] of [[.3,1.27],[1.87,2.84],[3.44,4.41],[5.01,5.98]]){ctx.beginPath();ctx.arc(0,0,r,a0,a1);ctx.stroke();}
 ctx.rotate(-rot);ctx.lineWidth=2;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ctx.beginPath();ctx.moveTo(dx*(r+18),dy*(r+18));ctx.lineTo(dx*(r-12),dy*(r-12));ctx.stroke();}
 ctx.beginPath();ctx.arc(0,0,5+3*Math.sin(u*20),0,6.283);ctx.fillStyle=col;ctx.fill();ctx.restore();if(label)chip({x:p.x,y:p.y+120},u-.2,label,col);}

const H_LAB={n:'NEUTRE · −1',a:'AVANTAGE · −2',t:'TECHNIQUE AVANTAGE · −4',tn:'TECHNIQUE · −2',d:'DÉSAVANTAGE · 0'};
function pxHierro(t){const e=EV;
 if(e.reform){const a=sm(t/.3)*(1-sm((t-(DUR-.3))/.3));hierroShield(a,t,Math.max(0,1-t/.3));hierroGauge(Math.min(e.max,Math.floor(eo(t/.6)*e.max+.001)),e.max,a);chip(BLAB(),t-.05,Tr('HIERRO REFORMÉ'),'#cfe8e0');return;}
 const h=.15,u=t-h,src=e.from>=0?SPAN(P(e.from)):null,broken=e.broke&&u>=0,bu=u,hk=u>=0?Math.max(0,1-u/.25):0;
 const pts=u>=0?e.after:e.before;
 bossMove(hk?rnd(-4,4)*hk:0,0,1,broken?Math.max(0,1-bu/.3):0,0);
 if(!broken)hierroShield(sm(t/.3)*(1-sm((t-(DUR-.3))/.3)),t,hk);
 if(src){if(u>-.12&&u<0){const q=eo((u+.12)/.12);spr('streak_2',lerp(src.x,BOC.x,q/2),lerp(src.y,BOC.y,q/2),300*q,22,Math.atan2(BOC.y-src.y,BOC.x-src.x),.9,{col:e.kind==='t'?G:'#ffffff'});}}
 if(u>=0&&u<.45){once('h',()=>{shakeT=t;shakeA=e.kind==='t'||e.broke?14:6;emit(BOC.x,BOC.y+40,10,360,.3,'#dff3ec');});seq('hit1',5,BOC.x,BOC.y+40,170,1,u/.2,{col:'#ffffff'});if(!e.broke)spr('sw2_3',BOC.x,BOC.y+8,260+120*eo(u/.3),300+140*eo(u/.3),0,(1-u/.45)*.9,{col:'#e8fff7'});}
 chip(BLAB(),u,Tr('−50 % · HIERRO'),'#cfe8e0',e.broke?.35:.6);
 if(src)chip({x:src.x,y:P(e.from).y-18},u-.05,Tr(H_LAB[e.kind]||''),e.kind==='t'?G:'#cfe8e0',.75);
 hierroGauge(pts,e.max,broken?1-sm(bu/.4):sm(t/.2)*(1-sm((t-(DUR-.25))/.25)),pts,hk);
 if(broken){once('break',()=>{shakeT=t;shakeA=20;for(let j=0;j<30;j++){const an=rnd(0,6.283),sp=rnd(250,700);parts.push({x:BOC.x+Math.cos(an)*90,y:BOC.y+Math.sin(an)*110,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,s:rnd(10,22),life:rnd(.4,.8),age:0,k:'pati1',st:true,r:0,col:rand()<.6?'#e8fff7':G});}});
  if(bu<.06)fillFull(`rgba(235,255,250,${.8*(1-bu/.06)})`);const k=eo(bu/.4),fa=1-sm((bu-.1)/.5);
  ctx.save();ctx.translate(BOC.x,BOC.y+8);ctx.scale(1,1.25);ctx.translate(-BOC.x,-BOC.y-8);spr('sw2_3',BOC.x,BOC.y+8,230+400*k,230+400*k,0,fa,{col:'#e8fff7'});ctx.restore();
  seq('shock_my',3,BOC.x,BOC.y,460,bu,bu/.4,{col:'#e8fff7'});
  for(let j=0;j<4;j++)spr('crack',BOC.x+[-36,34,-20,30][j],BOC.y+[-50,-20,40,60][j],70,70,j*1.6,Math.min(1,bu/.1)*(1-sm((t-(DUR-.5))/.4)),{col:'#000',mode:'source-over'});
  for(let j=0;j<3;j++){const an=t*5+j*2.09;spr('hit1_2',BOC.x+Math.cos(an)*50,BOSS.y+6+Math.sin(an)*12,26,-1,an,sm((bu-.3)/.3)*(1-sm((t-(DUR-.45))/.4)),{col:'#fff7b0'});}
  banner(bu-.15,Tr('HIERRO BRISÉ'),Tr('ÉTOURDI 1 TOUR · +25 % DE DÉGÂTS · CONTRÔLES ACTIFS · 2 TOURS'),362,1.4);}}

function pxEye(t){const e=EV,tgt=P(e.t),tp=SPAN(tgt),fade=1-sm((t-(DUR-.3))/.3);
 if(e.clear){const tu=t-.1;once('tech',()=>{shakeT=t;shakeA=8;emit(tp.x,tp.y,20,420,.3,G2);});const k=eo(tu/.4);spr('sw2_3',tp.x,tp.y,120+300*k,120+300*k,0,(1-k),{col:G2});spr('glow',tp.x,tp.y,260,300,0,(1-k)*.6,{col:G2});
  for(let i=0;i<3;i++){const ex=tp.x-34+i*34,ey=tgt.y+22,v=tu-.12;if(v<0)eye(ex,ey,1,fade,G);else if(v<.4){spr('burst',ex,ey,60*(1+v*2),60*(1+v*2),0,1-v/.4,{col:G2});eye(ex,ey,1-v,1-v/.4,G);}}
  chip({x:tp.x,y:tgt.y+tgt.h+22},tu-.15,Tr('MARQUES EFFACÉES'),G2);return;}
 const n=e.n,h=.1,u=t-h;
 if(u>-.1&&u<.05){const q=cl((u+.1)/.1);spr('streak_2',lerp(tp.x,BOC.x,q*.5),lerp(tp.y,BOC.y,q*.5),260*q,18,Math.atan2(BOC.y-tp.y,BOC.x-tp.x),.9,{col:'#ffffff'});}
 if(u>=0)once('e',()=>{shakeT=t;shakeA=4;});
 const big=u;if(n>=3&&big>=0&&big<1.0){const a=sm(big/.12)*(1-sm((big-.7)/.3));ctx.save();ctx.globalAlpha=a*.55;ctx.fillStyle='#000';ctx.fillRect(FULL.x-20,FULL.y-20,FULL.w+40,FULL.h+40);ctx.restore();eye(BOC.x,BOC.y-10,4.2+.5*eo(big/.3),a,G,1.5);spr('glow',BOC.x,BOC.y-10,320,200,0,.6*a,{col:G});once('bigeye',()=>{shakeT=t;shakeA=8;});}
 for(let i=0;i<n;i++){const isNew=i===n-1,uu=isNew?u:1;if(uu<0)continue;const full=n>=3,ex=tp.x-34+i*34,ey=tgt.y+22;eye(ex,ey,1+.6*Math.max(0,1-uu/.2),sm(uu/.1)*fade,full?'#ff4d5e':G,full?1:0);}
 if(n>=3){reticle({x:tp.x,y:tp.y},u-.2,sm((u-.2)/.2)*fade);chip({x:tp.x,y:tgt.y+tgt.h+22},u-.25,Tr('OBSERVÉ ×3 · −40 % · CIBLE PRIORITAIRE'),'#ff4d5e');}
 else chip({x:tp.x,y:tgt.y+tgt.h+22},u,Tr('OBSERVÉ ×#').replace('#',n),G);
 if(e.first)banner(t-.05,Tr('ŒIL DU VIDE'),Tr('CHAQUE ATTAQUE NORMALE SUR LUI = 1 MARQUE · ALTERNE ATTAQUE / TECHNIQUE / GARDE'),362,1.0);}

function hpBar(p,ratio,a,heal=0){const w=130,x=p.x-w/2,y=BOSS.y+BOSS.h+14;ctx.save();ctx.globalAlpha=a;ctx.fillStyle='rgba(0,0,0,.75)';ctx.fillRect(x-2,y-2,w+4,10);ctx.fillStyle='#e8394a';ctx.fillRect(x,y,w*cl(ratio),6);if(heal>0){ctx.shadowColor=G;ctx.shadowBlur=10;ctx.fillStyle=G;ctx.fillRect(x+w*(cl(ratio)-heal),y,w*heal,6);}ctx.restore();}
function pxRegen(t){const e=EV,fade=1-sm((t-(DUR-.3))/.3);
 if(!e.blocked){const T1=.1,h1=eio((t-T1-.2)/.5),r0=e.old/e.max,dr=(e.hp-e.old)/e.max;bossMove(0,0,1,0,sm((t-T1)/.2)*(1-sm((t-T1-1.0)/.3)));
  const a1=sm((t-T1)/.2)*(1-sm((t-T1-1.1)/.3));if(a1>0){spr('glow',BOC.x,BOC.y,320,380,0,.5*a1,{col:G});fb('fbw',4,t*12,BOC.x,BOC.y+40,260,260,0,.5*a1,'lighter');[0,.33,.66].forEach(o=>{const v=(t*1.6+o)%1;spr('up_ring1',BOC.x,BOSS.y+BOSS.h-v*180,170,40,0,(1-v)*.8*a1,{col:G2});});
   if(t>nextP){nextP=t+.03;parts.push({x:BOC.x+rnd(-60,60),y:BOSS.y+BOSS.h,vx:rnd(-10,10),vy:rnd(-220,-120),s:rnd(8,14),life:rnd(.5,.8),age:0,k:'pati1',st:true,r:0,col:G2});}}
  txtPop({x:BOC.x,y:BOSS.y+70},(t-T1-.25)/1.0,'+'+e.heal,34,'#7dffcf');chip(BLAB(),t-T1,Tr('RÉGÉNÉRATION INSTANTANÉE · 5 %'),G,1.2);hpBar(BOC,r0+dr*h1,fade,dr*h1);return;}
 const u=t-.05;spr('slash1_1',BOC.x,BOC.y,160,10,-.7,sm(u/.15)*fade,{col:'#ff4d5e',mode:'source-over'});chip(BLAB(),u,Tr('BLESSURE OUVERTE'),'#ff4d5e');
 const v=u-.3;if(v>=0&&v<.9){const a=sm(v/.12)*(1-sm((v-.6)/.3));spr('glow',BOC.x,BOC.y,300,340,0,.4*a*(1-v),{col:G});ctx.save();ctx.globalAlpha=a;ctx.translate(BOC.x,BOC.y+10);ctx.strokeStyle='#ff4d5e';ctx.lineWidth=12;ctx.lineCap='round';ctx.shadowColor='#ff4d5e';ctx.shadowBlur=18;
  const s=46*eo(v/.2);ctx.beginPath();ctx.moveTo(-s,-s);ctx.lineTo(s,s);ctx.moveTo(s,-s);ctx.lineTo(-s,s);ctx.stroke();ctx.restore();txtPop({x:BOC.x,y:BOSS.y+150},v/.9,Tr('SOIN BLOQUÉ'),26,'#ff6a78',10);}
 hpBar(BOC,e.hp/e.max,fade);}

function pxAnnounce(t){const e=EV,fade=1-sm((t-(DUR-.3))/.3);
 if(e.kind==='osc'){const s=String(e.n),red=e.n===1,u=t-.1;if(u>=0&&u<.7){const k=eo(u/.2),a=sm(u/.08)*(1-sm((u-.5)/.2)),p={x:BOC.x,y:BOC.y};spr('sw2_3',p.x,p.y,110+40*k,110+40*k,0,a,{col:red?'#ff4d5e':G2});spr('glow',p.x,p.y,200,200,0,.5*a,{col:red?'#ff4d5e':G});
   ctx.save();ctx.globalAlpha=a;ctx.translate(p.x,p.y);ctx.scale(1.6-.6*k,1.6-.6*k);ctx.font='italic 900 64px Impact, "Arial Black", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=10;ctx.strokeStyle='#000';ctx.strokeText(s,0,2);ctx.fillStyle=red?'#ff6a78':'#ffffff';ctx.fillText(s,0,2);ctx.restore();once('n',()=>{shakeT=t;shakeA=red?8:3;});}
  chip({x:BOC.x,y:BOSS.y+BOSS.h+30},t-.05,e.last?Tr('DERNIER CERO · AU PROCHAIN TOUR'):e.n===1?Tr('CERO OSCURAS · AU PROCHAIN TOUR'):Tr('CERO OSCURAS · DANS # TOURS').replace('#',e.n),red?'#ff4d5e':G,DUR-.05);
  if(red&&t>.35)PL.forEach((r,i)=>chip({x:SPAN(r).x,y:r.y-18},t-.4-i*.05,Tr('GARDE !'),'#ffd36a',DUR-.45));return;}
 const tg=P(e.t),tp=SPAN(tg),u=t-.05;bossMove(0,0,1,0,.4);if(u>=0){const a=sm(u/.15)*fade;reticle(tp,u,a,'#ff4d5e',e.n===1?Tr('LANZA DEL RELÁMPAGO · AU PROCHAIN TOUR'):Tr('LANZA DEL RELÁMPAGO · # TOURS').replace('#',e.n));
  ctx.save();ctx.globalAlpha=.5*a;ctx.strokeStyle='#ff4d5e';ctx.setLineDash([10,10]);ctx.lineDashOffset=-t*60;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(BOC.x,BOSS.y+BOSS.h);ctx.lineTo(tp.x,tp.y-60);ctx.stroke();ctx.restore();once('lock',()=>{shakeT=t;shakeA=5;});}}

function pxBala(t){const tg=P(EV.t),tp=SPAN(tg),u=t-.12;if(u>-.1&&u<0){const q=eo((u+.1)/.1);spr('streak_2',lerp(BOC.x,tp.x,q*.6),lerp(BOC.y,tp.y,q*.6),260*q,18,Math.atan2(tp.y-BOC.y,tp.x-BOC.x),.9,{col:G});}
 if(u>=0&&u<.4){once('b',()=>{shakeT=t;shakeA=6;emit(tp.x,tp.y,10,360,.3,G);});seq('hit1',5,tp.x,tp.y,170,1,u/.2,{col:'#ffffff'});}txtPop({x:tp.x+26,y:tg.y+60},(u-.03)/.9,hitTxt(EV),30,'#9dffd8');return {hits:[[EV.t,u]]};}

function bigLance(x,y,ang,L,a,t,thick=1){if(a<=0)return;const mx=x-Math.cos(ang)*L/2,my=y-Math.sin(ang)*L/2,fl=1+.12*Math.sin(t*55);
 spr('streak_2',mx,my,L*1.12,130*fl*thick,ang,.55*a,{col:G});fb('fbs',4,t*30,mx,my,L*1.05,70*thick,ang,.8*a,'lighter');spr('streak_1',mx,my,L,46*fl*thick,ang,a,{col:G2});spr('streak_3',mx,my,L*.98,16*thick,ang,a,{col:'#ffffff'});
 spr('hstreak',x-Math.cos(ang)*50,y-Math.sin(ang)*50,220*thick,90*fl*thick,ang,a,{col:'#ffffff'});spr('glow',x,y,260*thick,260*thick,0,.8*a,{col:G});}
function pxLanza3(t){const T0=T_IGN,TR0=T0,TC=T0+.55,TT=T0+1.45,TH=TT+.13,tg=P(EV.t),tp=SPAN(tg);bossMove(0,0,1,0,1);
 const ru=t-TR0;if(ru>=0&&t<TH+.05)reticle(tp,ru,sm(ru/.15),'#ff4d5e',ru<.5?Tr('CIBLE VERROUILLÉE'):'');
 const cu=(t-TC)/(TT-TC),Pp={x:BOC.x+30,y:BOSS.y-10},angT=Math.atan2(tp.y-Pp.y,tp.x-Pp.x);
 if(t>=TC&&t<TT){const L=520*eo(cu/.5),ang=lerp(-Math.PI/2,angT,eio((cu-.78)/.22)),back=30*sm((cu-.85)/.15);const tipx=Pp.x+Math.cos(ang)*(L/2-back),tipy=Pp.y+Math.sin(ang)*(L/2-back);bigLance(tipx,tipy,ang,L,sm(cu/.15),t,1);crackle(Pp.x,Pp.y,t,.012,260,sm(cu/.2),G2);
  if(t>nextP){nextP=t+.015;const an=rnd(0,6.283),d=rnd(200,360);parts.push({x:Pp.x+Math.cos(an)*d,y:Pp.y+Math.sin(an)*d,vx:-Math.cos(an)*d*3,vy:-Math.sin(an)*d*3,s:rnd(10,18),life:.33,age:0,k:'pati1',st:true,r:0,col:G2});}if(cu>.1){shakeT=t;shakeA=Math.max(shakeA*.92,2+5*cu);}}
 const ju=(t-TT)/(TH-TT);if(ju>=0&&ju<1){const P0={x:Pp.x+Math.cos(angT)*260,y:Pp.y+Math.sin(angT)*260},k=ju*ju,x=lerp(P0.x,tp.x,k),y=lerp(P0.y,tp.y,k);spr('streak_2',(P0.x+x)/2,(P0.y+y)/2,Math.hypot(x-P0.x,y-P0.y)+200,90,angT,.7,{col:G});bigLance(x,y,angT,520,1,t,1);}
 const hu=t-TH;if(hu>=0){once('hit',()=>{shakeT=t;shakeA=30;emit(tp.x,tp.y,60,900,.3,G);emit(tp.x,tp.y,20,700,.3,'#ffffff');});if(hu<.07)fillFull(`rgba(230,255,245,${.9*(1-hu/.07)})`);
  const k=eo(hu/.5),fa=1-sm((hu-.15)/.6);spr('dome1',tp.x,tg.y+tg.h+20,1100*k,800*k,0,fa*.7,{col:G,ay:.9});spr('dome2',tp.x,tg.y+tg.h+20,900*k,640*k,0,fa*.6,{col:G2,ay:.9});boom(tp.x,tp.y,hu,2.2);
  for(let j=0;j<8;j++){const an=j*.785,d=80+420*k;spr(['bolt1','bolt2','bolt3'][j%3],tp.x+Math.cos(an)*d*.9,tp.y+60+Math.sin(an)*d*.35,120,-1,an,fa,{col:G2});}
  txtPop({x:tp.x,y:tg.y+50},(hu-.05)/1.2,hitTxt(EV),44,'#9dffd8');for(const s of EV.splash||[])txtPop({x:SPAN(P(s.i)).x,y:P(s.i).y+70},(hu-.12)/1.0,sign(s.dmg),28);}
 return {hits:[[EV.t,hu],...(EV.splash||[]).map(s=>[s.i,hu-.08])]};}
function pxLatigo(t){const T0=T_IGN,TS=T0+.35,SW=.38,L0=left(),R0=right(),M=mid();bossMove(0,0,1,0,.8);
 const su=(t-TS)/SW,ys=M.y+M.h*.5,x0=L0.x-120,x1=R0.x+R0.w+120,sweepX=()=>lerp(x0,x1,eio(su));
 if(su>-.4&&su<1.5){const wind=sm((su+.4)/.4),a=1-sm((su-1.0)/.5),tipx=su<0?lerp(BOC.x-80,L0.x-140,wind):sweepX(),tipy=su<0?lerp(BOSS.y+BOSS.h,ys-60,wind):ys+10*Math.sin(su*9);const cx=BOC.x+(tipx-BOC.x)*.2-160,cy=ys-40;
  for(const [w,col,mode,al] of [[34,G,'lighter',.35],[18,BLACK,'source-over',1],[3,G2,'lighter',.9]]){ctx.save();ctx.globalCompositeOperation=mode;ctx.globalAlpha=al*a;ctx.strokeStyle=col;ctx.lineCap='round';const N=24;
   for(let i=1;i<=N;i++){const q0=(i-1)/N,q1=i/N,bx=(q,A,B,C)=>(1-q)*(1-q)*A+2*(1-q)*q*B+q*q*C;ctx.lineWidth=w*(1-.7*q1);ctx.beginPath();ctx.moveTo(bx(q0,BOC.x,cx,tipx),bx(q0,BOSS.y+BOSS.h-10,cy,tipy));ctx.lineTo(bx(q1,BOC.x,cx,tipx),bx(q1,BOSS.y+BOSS.h-10,cy,tipy));ctx.stroke();}ctx.restore();}
  if(su>=0&&su<1){spr('hstreak',tipx-60,tipy,240,70,0,1,{col:G2});fb('fbs',4,t*30,tipx-200,tipy,400,50,0,.9,'lighter');}}
 const hits=(EV.hits||[]).map((h,j)=>{const r=P(h.i),p=SPAN(r),tm=TS+eio.inv((p.x-x0)/(x1-x0))*SW,hu=t-tm;
  if(hu>=0)once('w'+j,()=>{shakeT=t;shakeA=12;emit(p.x,p.y,14,460,.3,G);});
  if(hu>=0&&hu<.45){seq('hit1',5,p.x,p.y,200,j,hu/.2,{col:'#ffffff'});spr('slash1_1',p.x,p.y,260*eo(hu/.08),22,.1,1-hu/.45,{col:'#ffffff'});seq('shock_my',3,p.x,p.y,260,j,hu/.3,{col:G2});}
  txtPop({x:p.x+(j%2?34:-34),y:r.y+60},(hu-.04)/1.0,hitTxt(h),32);if(h.st)chip({x:p.x,y:r.y+r.h+22},hu-.35,Tr('DÉSESPOIR ×# · −# % ATK').replace('#',h.st).replace('#',h.st*10),'#b48cff');
  const d=sm((hu-.3)/.4)*(1-sm((t-(DUR-.45))/.4));if(d>0&&h.dmg>0)spr('smoke1',p.x,r.y+r.h*.7,180,-1,t*.5+j,.45*d,{col:'#1a0f2a',mode:'source-over'});return [h.i,hu];});
 return {hits};}

function pxDeath(t,L){const T0=.3,TD=1.0,im=bossImg&&bossImg.complete&&bossImg.naturalWidth?bossImg:IM.art3;
 if(!ASH){const sd=seed;seed=21;ASH=[];const GX=14,GY=22,tw=BOSS.w/GX,th=BOSS.h/GY;for(let j=0;j<GY;j++)for(let i=0;i<GX;i++)ASH.push({i,j,x:BOSS.x+(i+.5)*tw,y:BOSS.y+(j+.5)*th,tw,th,d:(1-j/GY)*.9+(i/GX)*.5+rnd(0,.35),vx:rnd(40,140),vy:rnd(-160,-60),rot:rnd(-3,3)});seed=sd;}
 const pre=sm((t-T0)/.5),tr=pre*(1-sm((t-TD)/.2))*3;
 if(t<TD){bossMove(rnd(-tr,tr),rnd(-tr,tr),1,0,1-pre*.5);for(let j=0;j<4;j++)spr('crack',BOC.x+[-30,30,-20,26][j],BOC.y+[-50,-10,40,70][j],60+40*pre,60+40*pre,j*1.5,pre,{col:'#000',mode:'source-over'});}
 else{bossMove(0,0,1,0,0,0);L.hideBoss=true;if(im){ const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,sc=Math.max(BOSS.w/iw,BOSS.h/ih),sw=BOSS.w/sc,sh=BOSS.h/sc,sx0=(iw-sw)/2,sy0=(ih-sh)*.2;
  for(const a of ASH){const u=t-TD-a.d*.9,sx=sx0+a.i*a.tw/sc,sy=sy0+a.j*a.th/sc,sw2=a.tw/sc,sh2=a.th/sc;if(u<0){ctx.drawImage(im,sx,sy,sw2,sh2,a.x-a.tw/2,a.y-a.th/2,a.tw+.6,a.th+.6);continue;}if(u>1.6)continue;
   const k=u,x=a.x+a.vx*k+30*k*k,y=a.y+a.vy*k-40*k*k,s=1-.7*cl(u/1.4),al=1-sm((u-.6)/1.0);ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.rotate(a.rot*u);ctx.scale(s,s);ctx.filter=`grayscale(${cl(u/.4)}) brightness(${1+.3*cl(u/.3)})`;ctx.drawImage(im,sx,sy,sw2,sh2,-a.tw/2,-a.th/2,a.tw,a.th);ctx.filter='none';ctx.restore();
   if(u<.05&&rand()<.3)parts.push({x:a.x,y:a.y,vx:a.vx*1.4,vy:a.vy*1.2,s:rnd(5,9),life:rnd(.8,1.4),age:0,k:'pati1',r:0,col:'#b8c8c2'});}}
  spr('glow',BOC.x,BOC.y,300,360,0,.35*(1-sm((t-TD)/2.2)),{col:G});}
 L.ui=()=>{const q=t-1.6,qa=sm(q/.5)*(1-sm((t-(DUR-.6))/.5));if(qa>0){ctx.save();ctx.globalAlpha=qa;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='italic 600 26px Georgia, "Times New Roman", serif';ctx.fillStyle='#eafff6';ctx.shadowColor='rgba(60,255,180,.6)';ctx.shadowBlur=16;
  const line=Tr('« Ce cœur… est-ce donc là qu\'il se trouvait ? »'),fs=Math.min(1,(FULL.w-40)/Math.max(1,ctx.measureText(line).width));ctx.save();ctx.translate(W/2,340);ctx.scale(fs,fs);ctx.fillText(line,0,0);ctx.restore();ctx.shadowBlur=0;ctx.font='700 12px system-ui, sans-serif';ctx.fillStyle='#7fffd0';ctx.fillText(('ULQUIORRA CIFER · '+Tr('4E ESPADA')).split('').join('  '),W/2,374);ctx.restore();}
  banner(t-3.6,Tr('ABYSSE · PORTE 1 FRANCHIE'),Tr('ULQUIORRA CIFER VAINCU'),470,1.4);};}

const TITLE={C:'CERO',L:'LUZ DE LA LUNA',O:'CERO OSCURAS',LZ:'LANZA DEL RELÁMPAGO',LT:'LÁTIGO'};
function subOf(){const ph=Tr(['','FORME SCELLÉE','MURCIÉLAGO','SEGUNDA ETAPA'][PHASE]||'');if(V==='LZ')return 'BOSS · '+Tr('PHASE #').replace('#',3)+' · '+Tr('COUP ANNONCÉ');if(EV?.res)return 'BOSS · '+Tr('RÉSONANCE DU VIDE');if(EV?.wipe)return 'BOSS · '+Tr('CERO OSCURAS TOTAL');if(EV?.last)return 'BOSS · '+Tr('DERNIER CERO');return 'BOSS · '+Tr('PHASE #').replace('#',PHASE)+' · '+ph;}
function floatParts(t,a){if(!bgP){const sd=seed;seed=77;bgP=Array.from({length:46},()=>({x:rnd(0,W),y:rnd(0,H),v:rnd(40,140),s:rnd(14,34),ph:rnd(0,6),k:['part1','part2','part3','pati1'][Math.floor(rnd(0,4))]}));seed=sd;}
 bgP.forEach(e=>{const y=((e.y-e.v*t)%H+H)%H,x=e.x+Math.sin(t*3+e.ph)*12;spr(e.k,x,y,e.s,-1,e.ph+t,(.55+.45*Math.sin(t*9+e.ph))*a,{col:'#7dffcf'});});}
 
 
const CUT_ART={1:['phase1.webp','57% 34%','55% 66%'],2:['phase2b.webp','50% 30%','50% 62%'],3:['phase3b.webp','50% 30%','50% 62%']};let cutEv=null;
function titleCutKit(T){if(typeof window.pkBanner!=='function')return false;if(cutEv!==EV){cutEv=EV;const a=CUT_ART[PHASE]||CUT_ART[1],src=BASE+a[0]+QV;
  try{window.pkBanner({imgs:[{src,pos:a[1]},{src,pos:a[2]}],title:TITLE[V]||'CERO',sub:subOf(),col:'#ff4a1e',dur:Math.max(.5,T_IGN-.12-T)*(run?.speed||1)*(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1)});}catch(e){console.warn('[abyss-fx] bandeau',e);return false;}}
 if(T<.08)spr('flash',W/2,H/2,2600,2600,0,1-T/.08,{col:'#ffffff'});return true;}
function titleCut(T){if(titleCutKit(T))return;const end=T_IGN,tin=eo(T/.16),tout=sm((T-(end-.18))/.18);if(T>end)return;const A=1-tout,WW=FULL.w,HH=FULL.h,im=IM.art,ang=-.104,bc={x:W/2,y:362},L=Math.max(1800,WW*1.6);
 const name=TITLE[V]||'CERO';ctx.font='italic 900 58px "Arial Black", Impact, sans-serif';const nw=ctx.measureText(name).width,k=Math.max(.6,Math.min(TS,(WW-80)/Math.max(1,nw+40))),gap=Math.max(78,74*k),sh=Math.max(150,Math.min(430,HH*.22));
 ctx.save();ctx.globalAlpha=A*.82;ctx.translate(bc.x,bc.y);ctx.rotate(ang);ctx.fillStyle='rgba(2,3,6,.78)';ctx.fillRect(-L/2,-gap,L*tin,gap*2);ctx.restore();
 for(const [i,dir] of [[0,1],[1,-1]]){const cy=i?gap+sh/2:-(gap+sh/2),slide=(1-tin)*L*.6*dir;ctx.save();ctx.globalAlpha=A;ctx.translate(bc.x,bc.y);ctx.rotate(ang);ctx.translate(slide,cy);
  ctx.beginPath();ctx.rect(-L/2,-sh/2,L,sh);ctx.clip();const g=ctx.createLinearGradient(-L/2,0,L/2,0);g.addColorStop(0,'#05070c');g.addColorStop(.5,'#160a09');g.addColorStop(1,'#05070c');ctx.fillStyle=g;ctx.fillRect(-L/2,-sh/2,L,sh);
  if(im){ const sb=Math.max(L/im.width,sh/im.height);ctx.globalAlpha=A*.1;ctx.drawImage(im,-im.width*sb/2,-im.height*sb*(i?.55:.3),im.width*sb,im.height*sb);
     const frac=i?.6:.24,cyF=i?.5:.41,s=sh/(im.height*frac)*(1+.04*T),iw=im.width*s,ih=im.height*s,pw=Math.min(WW*.5,iw*.8),px=i?WW*.06:-WW*.06-pw;
   ctx.save();ctx.beginPath();ctx.rect(px,-sh/2,pw,sh);ctx.clip();ctx.globalAlpha=A;ctx.drawImage(im,px+pw/2-iw*.57-(i?-14:14)*T,-ih*cyF,iw,ih);
   const m=ctx.createLinearGradient(px,0,px+pw,0);m.addColorStop(0,'rgba(5,7,12,1)');m.addColorStop(.16,'rgba(5,7,12,0)');m.addColorStop(.84,'rgba(5,7,12,0)');m.addColorStop(1,'rgba(5,7,12,1)');ctx.fillStyle=m;ctx.fillRect(px,-sh/2,pw,sh);ctx.restore();}
  ctx.globalAlpha=A;ctx.shadowColor='#ff3a10';ctx.shadowBlur=14;ctx.fillStyle='#ff4a1e';ctx.fillRect(-L/2,-sh/2,L,3);ctx.fillRect(-L/2,sh/2-3,L,3);ctx.shadowBlur=0;ctx.fillStyle='rgba(255,235,220,.8)';ctx.fillRect(-L/2,-sh/2+3,L,1);ctx.restore();}
 floatParts(T,A*.6);
 const ta=(T-.1)/.22;if(ta>0){ctx.save();ctx.translate(bc.x+70*(1-eo(ta))-40*tout,bc.y);ctx.rotate(ang);ctx.scale(k,k);ctx.globalAlpha=A*sm(ta/.4);
  ctx.font='italic 900 58px "Arial Black", Impact, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.9)';ctx.shadowBlur=18;ctx.fillStyle='#fff';ctx.fillText(name,0,-14);ctx.shadowColor='rgba(255,80,30,.6)';ctx.shadowBlur=10;ctx.fillText(name,0,-14);
  ctx.shadowBlur=0;ctx.font='700 15px system-ui, sans-serif';ctx.fillStyle='rgba(225,215,210,.9)';const sub=subOf().split('').join(' ');{const sw=ctx.measureText(sub).width,kk=Math.min(1.6,WW*.78/k/Math.max(1,sw));if(kk<1||k<1.2){ctx.save();ctx.scale(Math.min(1,kk),Math.min(1,kk));ctx.fillText(sub,0,30/Math.min(1,kk));ctx.restore();}else{ctx.save();ctx.scale(kk>1.3?1.3:kk,kk>1.3?1.3:kk);ctx.fillText(sub,0,28);ctx.restore();}}ctx.restore();}
 if(T<.08)spr('flash',W/2,H/2,2600,2600,0,1-T/.08,{col:'#ffffff'});}

function durOf(e){switch(e.k){case 'C':return 3.2;case 'B':return .75;case 'L':return 3.3;case 'O':return 3.5;case 'T2':return 5.0;case 'T3':return 5.2;case 'LZ':return 4.5;case 'LT':return 3.2;case 'FX':return 5.6;
 case 'H':return e.reform?1.0:e.broke?2.4:1.0;case 'E':return e.clear?1.0:e.n>=3?1.7:e.first?1.4:.85;case 'R':return e.blocked?1.5:1.7;case 'A':return e.kind==='osc'?(e.n===1?1.3:.95):1.7;default:return 0;}}
const CUT=new Set(['C','L','O','LZ','LT']);
function renderEvent(t,L){const dt=Math.max(0,Math.min(.05,t-lastT));lastT=t;
 if(V==='T2'||V==='T3'){renderTr(t,L);}
 else{const cut=CUT.has(V);if(cut&&t<T_IGN-.18){L.ui=()=>titleCut(t);return;}
  const dim=cut?sm((t-T_IGN+.25)/.4)*(1-sm((t-(DUR-.5))/.45)):sm(t/.25)*(1-sm((t-(DUR-.3))/.3))*.6;L.back=`rgba(0,10,7,${((V==='O'?.55:.4)+(PHASE===3?.1:0))*dim})`;
  const lift=cut?sm((t-T_IGN)/.3)*(1-sm((t-(DUR-.6))/.4)):0;if(cut)bossMove(0,6*lift,1,0,lift);
  const fn={C:renderCero,L:renderLanza,O:renderOscuras,LZ:pxLanza3,LT:pxLatigo,B:pxBala}[V];
  if(fn){const keep=ctx;ctx=nullCtx;const snap=[parts.slice(),bolts.slice(),new Set(done),seed,nextP,nextB,shakeT,shakeA];let res;try{res=fn(t);}finally{ctx=keep;[parts,bolts,done,seed,nextP,nextB,shakeT,shakeA]=snap;}
   for(const [i,hu] of res?.hits||[]){const r=PL[i];if(!r)continue;const kb=hu>=0?Math.sin(Math.PI*cl(hu/.35))*(1-cl(hu/.35)):0,fl=hu>=0?Math.max(0,1-hu/.18):0;cardSrc(r,kb?rnd(-6,6)*kb:0,18*kb,fl,.05*kb*(i%2?1:-1));}
   fn(t);}
  else ({H:pxHierro,E:pxEye,R:pxRegen,A:pxAnnounce,FX:pxDeath})[V]?.(t,L);
  if(cut){const tt=t;const prevUi=L.ui;L.ui=()=>{prevUi&&prevUi();titleCut(tt);};}}
 drawParts(dt);}
const nullCtx=document.createElement('canvas').getContext('2d');

let run=null;
function layers(){const battle=document.querySelector('#viewRoot .story-battle'),arena=battle?.querySelector('.story-arena');if(!arena)return null;
 let back=arena.querySelector(':scope>.abx-back'),front=arena.querySelector(':scope>.abx-front'),ui=battle.querySelector(':scope>.abx-ui');
 if(!back){back=document.createElement('canvas');back.className='abx-back';const hp=arena.querySelector(':scope>.tcg-hero');if(hp)hp.after(back);else arena.prepend(back);}
 if(!front){front=document.createElement('canvas');front.className='abx-front';arena.append(front);}
 if(!ui){ui=document.createElement('canvas');ui.className='abx-ui';battle.append(ui);}
 return {battle,arena,back,front,ui};}
function measure(Ls){const ar=Ls.arena.getBoundingClientRect();const aw=ar.width,ah=ar.height;S=Math.min(aw/W,ah/H);TS=Math.max(1,Math.min(3,.8/S));const ox=(aw-W*S)/2,oy=(ah-H*S)/2;FULL={x:-ox/S,y:-oy/S,w:aw/S,h:ah/S};
 const conv=el=>{const r=el.getBoundingClientRect();return {el,x:(r.left-ar.left-ox)/S,y:(r.top-ar.top-oy)/S,w:r.width/S,h:r.height/S};};
 const be=Ls.arena.querySelector('.story-team-row.enemies .story-fighter>button');if(be){const keep={translate:be.style.translate,scale:be.style.scale,rotate:be.style.rotate};be.style.translate=be.style.scale=be.style.rotate='';BOSS=conv(be);Object.assign(be.style,keep);BOC=ctr(BOSS);
  const im=be.querySelector('img.tcg-art,img');if(im!==bossImg){bossImg=im;bossImgSrc=im?im.getAttribute('src'):'';}}
 const fs=[...Ls.arena.querySelectorAll('.story-team-row.players .story-fighter[data-fighter-side="player"]>button')];
 PL=fs.map(el=>{const k={translate:el.style.translate,scale:el.style.scale,rotate:el.style.rotate};el.style.translate=el.style.scale=el.style.rotate='';const r=conv(el);Object.assign(el.style,k);return r;});
 return {aw,ah,ox,oy};}
function size(cv,aw,ah,dpr){const w=Math.round(aw*dpr),h=Math.round(ah*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}}
function frame(){if(!run)return;let alive=false;try{alive=storyAnimating&&storyImpact===run.imp;}catch{}
 const now=performance.now(),T=(now-run.t0)/1000*run.speed;if(!alive||T>run.total+.1){stop();return;}
 requestAnimationFrame(frame);if(T<0)return;
  
 if(run.cur===-1&&run.lead!=null&&typeof combatHoldMs==='function'){const sh=combatHoldMs(run.imp,run.held);if(sh){run.held=(run.held||0)+sh;run.t0+=sh;run.lead+=sh*run.sp;markCounter(run.imp,run.list,run.lead,run.sp);combatExtendStory(sh);return;}}
 let acc=0,idx=-1;for(let i=0;i<run.list.length;i++){if(T<acc+run.list[i].d){idx=i;break;}acc+=run.list[i].d;}if(idx<0){stop();return;}
 const item=run.list[idx],t=T-acc;if(run.cur!==idx){run.cur=idx;EV=item.e;V=item.e.k;DUR=item.d;PHASE=item.ph;if(V==='T3')TR={P:3,CUT0:1.0,CUT1:2.2,title:'SEGUNDA ETAPA',pre:'ULQUIORRA CIFER',sub:'',art:'art3'};else if(V==='T2')TR={P:2,CUT0:.9,CUT1:2.1,title:'ENCIERRA, MURCIÉLAGO',pre:'RESURRECCIÓN',sub:'',art:'art2'};
  reset();clearMoves();bgP=null;playSfx(V,run.speed,t);try{globalThis.abyssFxTrace?.(V,t);}catch{}document.body.classList.toggle('abx-tr',V==='T2'||V==='T3');}
 const Ls=layers();if(!Ls)return;run.Ls=Ls;const m=measure(Ls),dpr=Math.min(1.5,devicePixelRatio||1);
 for(const cv of [Ls.back,Ls.front])size(cv,m.aw,m.ah,dpr);const br=Ls.battle.getBoundingClientRect(),ar=Ls.arena.getBoundingClientRect();
 Object.assign(Ls.ui.style,{left:(ar.left-br.left)+'px',top:(ar.top-br.top)+'px',width:m.aw+'px',height:m.ah+'px'});
  {const ur=Ls.ui.getBoundingClientRect(),dx=ar.left-ur.left,dy=ar.top-ur.top;if(Math.abs(dx)>.5||Math.abs(dy)>.5)Object.assign(Ls.ui.style,{left:(ar.left-br.left+dx)+'px',top:(ar.top-br.top+dy)+'px'});}size(Ls.ui,m.aw,m.ah,dpr);
 const L={back:null,ui:null,zoom:1,hideBoss:false};MV.clear();
 for(const cv of [Ls.back,Ls.front,Ls.ui]){const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(S*dpr,0,0,S*dpr,m.ox*dpr,m.oy*dpr);}
 ctx=Ls.front.getContext('2d');
 
 renderEvent(t,L);
 const sh=Math.max(0,1-(t-shakeT)/.3)*shakeA,ox=sh?rnd(-sh,sh):0,oy=sh?rnd(-sh,sh):0;
 Ls.arena.style.translate=sh?`${(ox*S).toFixed(1)}px ${(oy*S).toFixed(1)}px`:'';
 if(L.zoom!==1){Ls.arena.style.transformOrigin=`${(m.ox+BOC.x*S).toFixed(0)}px ${(m.oy+BOC.y*S).toFixed(0)}px`;Ls.arena.style.scale=L.zoom.toFixed(4);}else Ls.arena.style.scale='';
 if(L.back){ctx=Ls.back.getContext('2d');fillFull(L.back);}
 if(L.ui){ctx=Ls.ui.getContext('2d');L.ui();}
 if(BOSS.el)BOSS.el.style.visibility=L.hideBoss?'hidden':'';
 applyMoves();}
function stop(){if(!run)return;const r=run;run=null;clearMoves();document.body.classList.remove('abx-on','abx-tr');
 const Ls=r.Ls||layers();if(Ls){Ls.back.remove();Ls.front.remove();Ls.ui.remove();Ls.arena.style.translate='';Ls.arena.style.scale='';Ls.arena.style.transformOrigin='';}
 if(BOSS.el)BOSS.el.style.visibility='';if(globalThis.__abxHold)globalThis.__abxHold.done=true;if(bossImg&&bossImg.dataset.abArt){delete bossImg.dataset.abArt; const cur=(state.story?.battle?.enemies||[]).find(u=>u?.abyss)?.image||bossImgSrc;if(cur)bossImg.setAttribute('src',cur);}bossImg=null;EV=null;}
function start(imp,list,delayMs,speed){stop();run={imp,list,total:list.reduce((n,x)=>n+x.d,0),t0:performance.now()+delayMs,speed,cur:-1};document.body.classList.add('abx-on');requestAnimationFrame(frame);}

function planOf(imp){const b=state.story?.battle,boss=b?.enemies?.find(u=>u?.abyss);let ph=boss?.abyss?.ph||1;const evs=imp.abyss||[];const nT=evs.filter(e=>e.k==='T2'||e.k==='T3').length;ph=Math.max(1,ph-nT);
 const out=evs.map(e=>{if(e.k==='T2')ph=2;if(e.k==='T3')ph=3;return {e,d:durOf(e),ph};}).filter(x=>x.d>0);
  
 out.forEach((x,i)=>{if(x.e.k==='B'&&out[i+1])x.d=Math.max(x.d,1.3);});return out;}

if(typeof storyActDelay==='function'){const before=storyActDelay;storyActDelay=function(baseMs,callback){try{const imp=storyImpact,b=state.story?.battle;
  if(b?.mode==='abyss'&&imp&&Array.isArray(imp.abyss)&&imp.abyss.length&&!(typeof reducedMotion==='function'&&reducedMotion())){const list=planOf(imp);if(list.length){ try{if(typeof storyPre!=='undefined'&&storyPre&&storyPre.real===b){const pre=storyPre.impact||{};imp.counters=pre.counters||imp.counters||[];for(const k of ['dodges','hakiBlocks','reflects','intimidatedHits'])if(pre[k])imp[k]=pre[k];storyPre=null;if(typeof view!=='undefined'&&view==='combat'&&typeof renderCombat==='function')renderCombat();}}catch{}preload();const total=list.reduce((n,x)=>n+x.d,0),sp=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,lead=typeof combatActLead==='function'?combatActLead(baseMs,imp):Math.max(600,baseMs*.85) ;
    start(imp,list,lead/sp,1);run.lead=lead;run.sp=sp;markCounter(imp,list,lead,sp);return before.call(this,lead+(total*1000+250)*sp,callback);}}}catch(e){console.warn('[abyss-fx]',e);}return before.apply(this,arguments);};}

function impactAt(x){switch(x.e.k){case 'C':return T_IGN+.55+.06;case 'L':return T_IGN+.55+.14;case 'O':return T_IGN+.6+.25;case 'LZ':return T_IGN+1.45+.13;case 'LT':return T_IGN+.35+.15;case 'B':return .12;case 'T2':return 2.2;case 'T3':return 2.3;default:return -1;}}
 
function hitIdx(e){const out=[];if(e.t!=null&&['B','C','L','LZ'].includes(e.k))out.push(e.t);for(const h of [...(e.more||[]),...(e.hits||[]),...(e.splash||[])])if(h&&h.i!=null)out.push(h.i);return out;}
function applyHp(M){try{if(!M||storyImpact!==M.imp)return;const fs=document.querySelectorAll('#viewRoot .story-team-row.players .story-fighter[data-fighter-side="player"]');fs.forEach((f,i)=>{const at=M.per[i];if(at==null){if(f.dataset.abxHp){delete f.dataset.abxHp;f.style.removeProperty('--abx-hp');f.style.removeProperty('--counter-moment');}return;}const v=`calc(${M.lead} * var(--battle-time,1) + ${at.toFixed(2)}s)`;if(f.style.getPropertyValue('--abx-hp')!==v){f.style.setProperty('--abx-hp',v); f.style.setProperty('--counter-moment',v);}f.dataset.abxHp='1';});}catch{}}
globalThis.__abxApplyHp=()=>applyHp(globalThis.__abxCm);
function markCounter(imp,list,lead,sp=1){let acc=0,first=-1,end=0,firstK='';const per={};for(const x of list){const at=impactAt(x);if(at>=0&&first<0){first=acc+at;firstK=x.e.k;}if(at>=0)for(const i of hitIdx(x.e))per[i]=Math.max(per[i]??0,acc+at);acc+=x.d;}end=acc;if(first<0)return;
 const cm=`calc(${(lead/1000).toFixed(2)}s * var(--battle-time,1) + ${first.toFixed(2)}s)`,pf=`calc(${(lead/1000).toFixed(2)}s * var(--battle-time,1) + ${(end-.2).toFixed(2)}s)`;
 globalThis.__abxCm={imp,cm,pf,per,lead:(lead/1000).toFixed(2)+'s', hitAt:(run&&run.imp===imp?run.t0:performance.now()+lead/sp)+first*1000};const set=()=>{const el=document.querySelector('#viewRoot .story-battle');if(!el||storyImpact!==imp)return;applyHp(globalThis.__abxCm);el.style.setProperty('--counter-moment',cm,'important');el.style.setProperty('--player-fall',pf,'important');el.dataset.abxCm='1'; el.dataset.abxLunge=firstK==='B'?'1':'0';};
 queueMicrotask(set);requestAnimationFrame(()=>requestAnimationFrame(set));setTimeout(set,120);}

document.addEventListener('click',e=>{if(e.target.closest?.('[data-ab-go],[data-ab-pick]'))preload();},true);
try{if(typeof positionStoryEffects==='function'){const pBefore=positionStoryEffects;positionStoryEffects=function(){const r=pBefore.apply(this,arguments);try{if(state.story?.battle?.mode==='abyss'){preload(); const ar=document.querySelector('#viewRoot .story-battle>.story-arena');if(ar&&ar.dataset.abxBg!=='1'){ar.dataset.abxBg='1';ar.style.setProperty('background-image','linear-gradient(180deg,#02060a55,#02060a22 45%,#02060a88),url("assets/abyss/hueco-mundo.webp")','important');ar.style.setProperty('background-size','cover','important');ar.style.setProperty('background-position','center 40%','important');}if(state.sound)for(const k of ['C','L','O','T2'])sfxBuf(k);}}catch{}return r;};}}catch{}
globalThis.abyssFxPreview=(events,speed=1)=>{ preload();const imp=storyImpact||{abyss:events};imp.abyss=events;return {imp,list:planOf(imp)};};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"abyss-fx.js");}
if(!globalThis.__yuroSkip)try{(function(){if(typeof storyBattleHTML!=='function')return;const before=storyBattleHTML;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function chips(b){const u=(b.enemies||[]).find(x=>x&&x.abyss);if(!u||b.result)return '';{const H=globalThis.__abxHold;if(H&&!H.done&&storyAnimating&&H.imp===storyImpact)return '';}const A=u.abyss,ty=(u.types||[])[0],T=typeof CARD_TYPES!=='undefined'?CARD_TYPES[ty]:null,out=[];
  out.push(`<span class="abx-chip is-phase" style="--tc:${T?T.color:'#2fd39a'}">${T?`<img src="assets/types/${esc(ty)}.webp" alt="" draggable="false">`:''}<b>Phase ${A.ph}/3</b>${T?`<small>${esc(T.label)}</small>`:''}</span>`);
   
  if(A.ph===2&&A.osc>0)out.push(`<span class="abx-chip is-warn"><b>Cero Oscuras</b><small>${A.osc<=1?'au prochain tour':'dans '+A.osc+' tours'}</small></span>`);
  if(A.ph===3){if(A.last)out.push('<span class="abx-chip is-warn"><b>Dernier Cero</b><small>au prochain tour</small></span>');
   else if(A.lz){const t=b.players.find(p=>p.cardId===A.lz.id),c=t&&typeof cardById==='function'?cardById(t.cardId):null;out.push(`<span class="abx-chip is-warn"><b>Lanza del Relámpago</b><small>${A.lz.n<=1?'au prochain tour':'dans '+A.lz.n+' tours'}${c?' · <em data-no-i18n>'+esc(String(c.name).replace(/\s+/g,' '))+'</em>':''}</small></span>`);}
   out.push(`<span class="abx-chip"><b>Cero total</b><small>tour ${ABYSS.wipeTurn}</small></span>`);}
  return `<div class="abx-status">${out.join('')}</div>`;}
 storyBattleHTML=function(b){let h=before.apply(this,arguments);try{if(b&&b.mode==='abyss'&&typeof ABYSS!=='undefined'){h=h.replace('class="story-battle ','class="story-battle is-abyss '); {const M=globalThis.__abxCm;if(M&&storyAnimating&&M.imp===storyImpact)queueMicrotask(()=>globalThis.__abxApplyHp?.());h=h.replace('style="--battle-time:','data-abx-cm="1" style="--counter-moment:'+M.cm+'!important;--player-fall:'+M.pf+'!important;--battle-time:');}const s=chips(b);if(s){const k=h.indexOf('<span class="story-round">');if(k>0)return h.slice(0,k)+s+h.slice(k);}}}catch(e){console.warn('[abyss-fx] état',e);}return h;};})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"abyss-fx.js");}
if(!globalThis.__yuroSkip)try{(function(){if(typeof storyFighterHTML!=='function')return;const before=storyFighterHTML;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const I={shield:'assets/ui/ico-shield-m.webp',ctl:'assets/ui/fiche/cat-stunner.webp',eye:'assets/ui/ico-search2.webp',vide:'assets/ui/fiche/tech.webp',tank:'assets/ui/fiche/cat-tank.webp',down:'assets/types/arrow-down.webp',up:'assets/types/arrow-up.webp',spd:'assets/ui/fiche/spd.webp',atk:'assets/ui/fiche/atk.webp',hp:'assets/ui/fiche/hp.webp'};
 const tag=(cls,ico,b,s)=>`<span class="abx-tag ${cls}"><img src="${ico}" alt="" draggable="false"><span><b>${b}</b>${s?`<small>${s}</small>`:''}</span></span>`;
 function bossHTML(u){const A=u.abyss,out=[];if(!(u.hp>0))return '';
  if(A.hmax>0){if(A.broke>0)out.push(`<span class="abx-shield is-broke"><img src="${I.shield}" alt="" draggable="false"><span><b>Hierro brisé</b><small>+25 % de dégâts subis</small><small>${A.broke>1?'encore '+A.broke+' tours':'dernier tour'}</small></span></span>`);
   else out.push(`<span class="abx-shield"><img src="${I.shield}" alt="" draggable="false"><span><b>Hierro</b><small>−50 % de dégâts subis</small><i class="abx-pips" aria-label="${A.hierro}/${A.hmax}">${Array.from({length:A.hmax},(_,k)=>`<i class="${k<A.hierro?'on':''}"></i>`).join('')}</i></span><em data-no-i18n>${A.hierro}/${A.hmax}</em></span>`);}
  const side=[];
  if(!(A.broke>0))side.push(tag('is-buff',I.ctl,'Insensible','contrôles'));else side.push(tag('is-debuff',I.ctl,'Sensible','contrôles'));
  if(A.ph===2)side.push(A.wound?tag('is-debuff',I.hp,'Blessure ouverte','pas de régénération'):tag('is-buff',I.hp,'Régénération','+5 % PV par tour'));
  if(A.ph===3&&A.r>0)side.push(tag('is-buff',I.up,'Rage','+'+Math.round(ABYSS.enrage*A.r*100)+' % ATK'));
  return `<span class="abx-ub is-boss">${side.join('')}</span>${out.join('')}`;}
 function playerHTML(u,boss){if(!(u.hp>0))return '';const A=boss.abyss,id=u.cardId,out=[];
  if(A.taunt===id)out.push(tag('is-buff',I.tank,'Provocation','attire ses coups'));
  const eye=A.eye?.[id]||0;if(eye>=3)out.push(tag('is-debuff is-strong',I.eye,'Observé','−40 % sur tes attaques'));else if(eye>0)out.push(tag('is-warn',I.eye,'Œil du Vide',eye+'/3 attaques'));
  if(A.lz&&A.lz.id===id)out.push(tag('is-debuff is-strong',I.down,'Cible de la Lanza',A.lz.n<=1?'au prochain tour':'dans '+A.lz.n+' tours'));
  const d=Math.min(ABYSS.despairMax,u.abDespair||0);if(d>0)out.push(tag('is-debuff',I.atk,'Désespoir ×'+d,'−'+d*10+' % ATK'));
  const v=A.vide?.[id]||0;if(v>0)out.push(tag('is-debuff',I.vide,'Vide ×'+v,'+'+v*15+' % de dégâts subis'));
  const s=A.stolen?.[id]||0;if(s>0)out.push(tag('is-debuff',I.spd,'Vitesse volée','−'+s*ABYSS.steal+' VIT'));
  return out.length?`<span class="abx-ub">${out.join('')}</span>`:'';}
 storyFighterHTML=function(unit,index,enemy,battle){let h=before.apply(this,arguments);try{const b=battle||state.story?.battle;if(!b||b.mode!=='abyss'||b.result||typeof ABYSS==='undefined'||!h)return h;
   const boss=(b.enemies||[]).find(x=>x&&x.abyss);if(!boss)return h;
    
   const imp=typeof storyAnimating!=='undefined'&&storyAnimating?storyImpact:null,nT=imp&&Array.isArray(imp.abyss)?imp.abyss.filter(e=>e&&(e.k==='T2'||e.k==='T3')).length:0;let holding=false;
   if(nT){let H=globalThis.__abxHold;if(!H||H.imp!==imp)H=globalThis.__abxHold={imp,done:false};holding=!H.done;}
   if(holding&&enemy&&unit.abyss&&unit.image){const prev=ABYSS.phases[Math.max(1,unit.abyss.ph-nT)-1];if(prev&&prev.img!==unit.image)h=h.split(unit.image).join(prev.img);}
   if(holding)return h;
   const add=enemy?(unit.abyss?bossHTML(unit):''):playerHTML(unit,boss);if(!add)return h;
   const k=h.lastIndexOf('</div>');return k>0?h.slice(0,k)+add+h.slice(k):h;}catch(e){console.warn('[abyss-fx] badges',e);return h;}};})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"abyss-fx.js");}
/* raid-boss-rules.js */
globalThis.__yuroSkip=0;
const RAID_BOSS={
 
 kinds:[
  ['bigmom',/^big mom|charlotte linlin/,'Extraction d’âme','Tous les 2 tours : vole 20 % des PV restants d’une de tes cartes'],
  ['teach',/teach|barbe ?noire|blackbeard/,'Yami Yami no Mi','Début du combat : supprime la technique d’une de tes cartes 3 tours'],
  ['shanks',/^shanks/,'Haki des Rois','Tous les 3 tours : une de tes cartes est intimidée et ne joue pas'],
  ['kaido',/^kaidou?\b/,'Bolo Breath','Tous les 3 tours : son attaque touche aussi tes 2 autres cartes (50 %)'],
  ['rose',/black goku.*ros/,'Faux d’énergie divine','Tous les 3 tours : son attaque touche aussi tes 2 autres cartes (50 %)'],
  ['blackgoku',/^black goku/,'Zenkai amélioré','+5 % d’ATK pour chaque tranche de 10 % de PV perdus'],
  ['zamasufu',/zamasu.*fusion/,'Foudre divine','Tous les 3 tours : 2 éclairs à 120 % sur 2 de tes cartes'],
  ['zamasu',/^zamasu/,'Soin','Tous les 3 tours : soigne son allié de 10 % de ses PV max'],
  ['tengen',/tengen/,'Ouïe exceptionnelle','10 % de chances d’esquiver chaque attaque ou technique'],
  ['gyutaro',/gyutaro/,'Sang empoisonné','Début du combat : empoisonne une de tes cartes (10 % de ses PV max par tour)'],
  ['daki',/^daki/,'Manipulation des obi','Toutes les 3 attaques reçues : bloque 50 % des dégâts'],
  ['tanjiro',/tanjirou?/,'Marque des Pourfendeurs','Tous les 2 tours : joue en premier'],
  ['ken',/ken takakura|okarun/,'Apeuré','20 % de chances d’esquiver chaque attaque ou technique'],
  ['momo',/momo ayase|^momo\b/,'Psychokinésie','Tous les 3 tours : lance une de tes cartes sur une autre'],
  ['turbo',/turbo/,'Malédiction et possession','Début du combat : possède une de tes cartes pendant 3 tours'],
  ['asta',/^asta\b/,'Anti-Magie','Début du combat : supprime la technique d’une de tes cartes 3 tours'],
  ['noelle',/noelle/,'Magie aquatique','Début du combat puis tous les 2 tours : une de tes cartes est ralentie (−50 % VIT) ce tour'],
  ['mars',/^mars\b/,'Minéraux et flammes','Tous les 3 tours : gèle une de tes cartes 1 tour, puis brûlure de 30 % de ses PV'],
  ['mugetsu',/ichigo.*mugetsu/,'Getsuga Tenshō','Tous les 4 tours : frappe une de tes cartes à 140 %'],
  ['hollow',/ichigo.*hollow/,'Getsuga Tenshō renforcé','Tous les 2 tours : son attaque touche aussi tes 2 autres cartes (50 %)'],
  ['ichigo',/^ichigo/,'Bankai Tensa Zangetsu','À partir du 2e tour : joue toujours en premier'],
  ['rukia',/rukia/,'Zéro absolu','Tous les 2 tours : gèle une de tes cartes pendant 1 tour'],
  ['aizen',/aizen/,'Hōgyoku','À partir du 3e tour : régénère 50 % des dégâts qu’il subit'],
  ['sukuna',/sukuna/,'Relique 15 doigts','Chaque tour : mange un doigt, +5 % d’ATK (15 doigts max)'],
  ['majinvegeta',/majin vegeta/,'Final Explosion','Fin du 5e tour : se sacrifie et emporte une de tes cartes'],
  ['vegeta',/^vegeta/,'Garlick Gun','Tous les 3 tours : frappe une de tes cartes à 140 %'],
  ['babidi',/babidi/,'Contrôle mental','Tous les 3 tours : ensorcelle une de tes cartes qui frappe un allié'],
  ['buu',/\bbuu\b/,'Transformation en bonbon','Tous les 3 tours : une de tes cartes devient un bonbon 2 tours (ATK 50)'],
  ['pucci',/pucci/,'Made in Heaven','Tous les 3 tours : +1 tour d’attente sur les techniques de toute ton équipe'],
  ['saitama',/saitama/,'One Punch','Tous les 5 tours : met K.O. une de tes cartes au hasard']
 ],
 steal:.2,spread:.5,lightning:1.2,heavy:1.4,heal:.1,poison:.1,obi:.5,obiEvery:3,regen:.5,zenkaiStep:.1,zenkaiAtk:.05,
 finger:.05,fingerMax:15,sealTurns:3,possessTurns:3,candyAtk:50,candyTurns:2,burn:.3,slow:.5,first:399,
 dodge:{tengen:.1,ken:.2}
};
function rbNorm(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[()]/g,' ').replace(/\s+/g,' ').trim();}
function rbKindOf(u){if(!u)return null;let n='';try{const c=typeof combatEnemyById==='function'?combatEnemyById(u.cardId):null;n=rbNorm(c&&c.name);}catch{}const alt=rbNorm(u.name);for(const k of RAID_BOSS.kinds){if(k[1].test(n)||(alt&&k[1].test(alt)))return k[0];}return null;}
function rbInfo(k){return RAID_BOSS.kinds.find(x=>x[0]===k)||null;}
function rbOn(b){return !!b&&b.mode==='raid'&&Array.isArray(b.enemies)&&b.enemies.some(u=>u&&u.rb);}
function rbEv(imp,e){if(!imp)return;(imp.rb||=[]).push(e);}
function rbPName(u){try{return ariseShadowCard(u,cardById(u.cardId),cards)?.name||cardById(u.cardId)?.name||'Une carte';}catch{return 'Une carte';}}
function rbEName(u){try{return u.name||combatEnemyById(u.cardId)?.name||'Le boss';}catch{return 'Le boss';}}
function rbLive(b){return b.players.filter(u=>u&&u.hp>0);}
function rbPick(list){return list.length?list[Math.min(list.length-1,Math.floor(Math.random()*list.length))]:null;}
function rbIdx(b,u){return b.players.indexOf(u);}
function rbS(u){return u.rbs||(u.rbs={});}
function rbFree(b){return rbLive(b).filter(u=>!u.acted);}
function rbCanDisable(b,u){return u&&u.hp>0&&!u.acted&&rbFree(b).length>1;}
function rbDisable(b,u,flag){const s=rbS(u);s[flag]=1;u.acted=true;u.guarding=false;}
function rbStart(b){if(!b||b.mode!=='raid')return [];const evs=[];
 for(const u of b.enemies){const k=rbKindOf(u);if(!k)continue;u.rb={k,a0:Math.max(1,Math.round(Number(u.attack)||1)),s0:Number.isInteger(u.spd)?u.spd:0,n:0,z:0,f:0,t:0};}
 if(!rbOn(b))return evs;const imp={rb:evs,counters:[]};
 const byAtk=()=>rbLive(b).slice().sort((x,y)=>(Number(y.attack)||0)-(Number(x.attack)||0)),byHp=()=>rbLive(b).slice().sort((x,y)=>(Number(y.maxHp)||0)-(Number(x.maxHp)||0));
 for(const boss of b.enemies){const k=boss.rb?.k;if(!k)continue;
  if(k==='teach'||k==='asta'){const t=byAtk().find(u=>!(rbS(u).sl>0))||byAtk()[0];if(t){rbS(t).sl=RAID_BOSS.sealTurns;t.cooldown=Math.max(Number(t.cooldown)||0,RAID_BOSS.sealTurns);rbEv(imp,{k,e:'seal',b:b.enemies.indexOf(boss),t:[rbIdx(b,t)]});b.log.push(rbEName(boss)+' · '+rbInfo(k)[2].toUpperCase()+' : la technique de '+rbPName(t)+' est supprimée pour '+RAID_BOSS.sealTurns+' tours.');}}
  if(k==='gyutaro'){const t=byHp().find(u=>!(rbS(u).ps>0));if(t){rbS(t).ps=Math.max(1,Math.round((Number(t.maxHp)||1)*RAID_BOSS.poison));rbEv(imp,{k,e:'poison',b:b.enemies.indexOf(boss),t:[rbIdx(b,t)]});b.log.push(rbEName(boss)+' · SANG EMPOISONNÉ : '+rbPName(t)+' est empoisonné ('+rbS(t).ps+' PV par tour).');}}
  if(k==='turbo'){const t=byAtk().find(u=>rbCanDisable(b,u));if(t){rbS(t).po=RAID_BOSS.possessTurns;rbDisable(b,t,'pz');rbEv(imp,{k,e:'possess',b:b.enemies.indexOf(boss),t:[rbIdx(b,t)]});b.log.push(rbEName(boss)+' · POSSESSION : '+rbPName(t)+' passe sous son contrôle pendant '+RAID_BOSS.possessTurns+' tours.');}}
  if(k==='noelle'){const t=byAtk().slice().sort((x,y)=>(Number(y.spd)||0)-(Number(x.spd)||0))[0];if(t)rbSlow(b,boss,t,imp);}
  if(k==='sukuna')rbFinger(b,boss,imp);
 }
 if(typeof speedNextIndex==='function'){const n=speedNextIndex(b.players);if(n>=0)b.active=n;}
 return evs;}
function rbSlow(b,boss,t,imp){const s=rbS(t);if(s.sw)return;const spd=Number.isInteger(t.spd)?t.spd:0;s.sw=1;s.s0=spd;if(spd>0)t.spd=Math.max(1,Math.floor(spd*(1-RAID_BOSS.slow)));rbEv(imp,{k:'noelle',e:'water',b:b.enemies.indexOf(boss),t:[rbIdx(b,t)]});b.log.push(rbEName(boss)+' · MAGIE AQUATIQUE : '+rbPName(t)+' est ralenti (−50 % de vitesse ce tour).');}
function rbFinger(b,boss,imp){const R=boss.rb;if(R.f>=RAID_BOSS.fingerMax)return;R.f++;boss.attack=Math.max(1,Math.round(R.a0*(1+RAID_BOSS.finger*R.f)));rbEv(imp,{k:'sukuna',e:'finger',b:b.enemies.indexOf(boss),n:R.f});b.log.push(rbEName(boss)+' mange un doigt ('+R.f+'/'+RAID_BOSS.fingerMax+') : +'+Math.round(RAID_BOSS.finger*R.f*100)+' % d’ATK.');}
function rbHit(b,boss,target,pct,imp,o={}){if(!target||!(target.hp>0))return null;const i=rbIdx(b,target),oldHp=target.hp;
 if(!o.sure&&typeof tryDodge==='function'&&tryDodge(target,boss)){(imp.dodges||=[]).push(target.cardId);b.log.push(rbPName(target)+' esquive l’attaque !');return {i,dodge:true,damage:0,oldHp};}
 const atk=o.atk!=null?o.atk:boss.attack*(typeof attackMultiplier==='function'?attackMultiplier(boss):1);
 let hit=Math.max(1,Math.round(atk*pct*(target.guarding?.45:1)));if(typeof damageTaken==='function')hit=damageTaken(target,hit,o.from||boss);
 if(target.xebecBlocked){delete target.xebecBlocked;(imp.hakiBlocks||=[]).push(target.cardId);b.log.push('HAKI ! L’attaque sur '+rbPName(target)+' est annulée.');return {i,blocked:true,damage:0,oldHp};}
  if((!o.noReflect||target.blackHole===true&&!o.from)&&typeof geassReflect==='function'){const r=geassReflect(target,boss,hit);if(r){(imp.reflects||=[]).push({enemy:boss.cardId,player:target.cardId,damage:r.damage,oldHp:r.oldHp,...(r.bh?{bh:true}:{})});b.log.push((r.bh?'BLACK HOLE ! ':'GEASS ! ')+'L’attaque de '+rbEName(boss)+' se retourne contre lui : '+r.damage+' dégâts.');return {i,reflect:r.damage,damage:0,oldHp};}}
 if(typeof yhwachCut==='function')hit=yhwachCut(target,hit);target.hp=Math.max(0,target.hp-hit);
 if(typeof almightyRevive==='function'&&almightyRevive(target)){(imp.revived||=[]).push(target.cardId);b.log.push(rbPName(target)+' revient à la vie !');for(const k of ['juliusRose','overlordRose','borosRose','seiichiRose'])delete target[k];}
 if(typeof brolyHit==='function')brolyHit(target);
 imp.counters.push({enemy:boss.cardId,player:target.cardId,damage:hit,oldHp,rb:true,...(boss.critNow===1&&!o.from?{crit:true}:{})});
 if(typeof absorbShieldHit==='function')absorbShieldHit(target);
 return {i,damage:hit,oldHp};}
function rbStrike(boss,b,imp){const R=boss.rb;if(!R||!imp||b.mode!=='raid')return undefined;imp.counters||=[];const T=b.turn,k=R.k,bi=b.enemies.indexOf(boss);
 if(R.t===T)return undefined;const live=rbLive(b);if(!live.length)return undefined;
 const every=n=>T%n===0,name=rbEName(boss),title=rbInfo(k)[2].toUpperCase(),done=()=>{R.t=T;if(typeof spendIntimidation==='function')spendIntimidation(boss);return !b.players.every(u=>u.hp<=0);};
 const main=()=>typeof chooseCombatAITarget==='function'?chooseCombatAITarget(b.players,b)||live[0]:rbPick(live);
 if(k==='bigmom'&&every(2)){const t=rbPick(live); if(t.blackHole===true&&typeof geassReflect==='function'){const take=Math.max(1,Math.round(t.hp*RAID_BOSS.steal)),r=geassReflect(t,boss,take);if(r){(imp.reflects||=[]).push({enemy:boss.cardId,player:t.cardId,damage:r.damage,oldHp:r.oldHp,bh:true});b.log.push('BLACK HOLE ! '+name+' · '+title+' se retourne contre lui : '+r.damage+' dégâts.');return done();}}const take=Math.max(1,Math.round(t.hp*RAID_BOSS.steal)),oldHp=t.hp;t.hp=Math.max(0,t.hp-take);imp.counters.push({enemy:boss.cardId,player:t.cardId,damage:take,oldHp,rb:true});
  const before=boss.hp;boss.hp=Math.min(boss.maxHp,boss.hp+take);rbEv(imp,{k,e:'soul',b:bi,t:[rbIdx(b,t)],d:take,h:boss.hp-before});b.log.push(name+' · '+title+' : vole '+take+' PV à '+rbPName(t)+' (+'+(boss.hp-before)+' PV).');return done();}
 if((k==='kaido'||k==='rose')&&every(3)||k==='hollow'&&every(2)){const t=main();const r=rbHit(b,boss,t,1,imp);const out=[rbIdx(b,t)],side=[];
  for(const o of rbLive(b))if(o!==t&&boss.hp>0){const s=rbHit(b,boss,o,RAID_BOSS.spread,imp,{noReflect:true});if(s)side.push(rbIdx(b,o));}
  rbEv(imp,{k,e:'spread',b:bi,t:out,s:side});b.log.push(name+' · '+title+' : '+(r?.damage||0)+' dégâts à '+rbPName(t)+', 50 % aux autres cartes.');return done();}
 if(k==='zamasufu'&&every(3)){const pool=live.slice(),hits=[];for(let n=0;n<2&&pool.length&&boss.hp>0;n++){const t=pool.splice(Math.floor(Math.random()*pool.length),1)[0];rbHit(b,boss,t,RAID_BOSS.lightning,imp);hits.push(rbIdx(b,t));}
  rbEv(imp,{k,e:'bolt',b:bi,t:hits});b.log.push(name+' · '+title+' : '+hits.length+' éclairs à 120 %.');return done();}
 if((k==='mugetsu'&&every(4))||(k==='vegeta'&&every(3))){const t=main();const r=rbHit(b,boss,t,RAID_BOSS.heavy,imp);rbEv(imp,{k,e:'heavy',b:bi,t:[rbIdx(b,t)]});b.log.push(name+' · '+title+' : '+(r?.damage||0)+' dégâts à '+rbPName(t)+' (140 %).');return done();}
 if((k==='babidi'||k==='momo')&&every(3)&&live.length>1){const a=rbPick(live),pool=live.filter(u=>u!==a),t=rbPick(pool);const atk=(Number(a.attack)||1)*(typeof attackMultiplier==='function'?attackMultiplier(a):1);
  const r=rbHit(b,boss,t,1,imp,{atk,from:a,noReflect:true,sure:k==='momo'});rbEv(imp,{k,e:k==='momo'?'throw':'control',b:bi,a:rbIdx(b,a),t:[rbIdx(b,t)]});
  b.log.push(k==='momo'?name+' · PSYCHOKINÉSIE : '+rbPName(a)+' est projeté sur '+rbPName(t)+' : '+(r?.damage||0)+' dégâts.':name+' · CONTRÔLE MENTAL : '+rbPName(a)+' frappe '+rbPName(t)+' : '+(r?.damage||0)+' dégâts.');return done();}
 if(k==='saitama'&&every(5)){const t=rbPick(live),oldHp=t.hp;t.hp=0;let back=false;if(typeof almightyRevive==='function'&&almightyRevive(t)){back=true;(imp.revived||=[]).push(t.cardId);}
  imp.counters.push({enemy:boss.cardId,player:t.cardId,damage:oldHp,oldHp,rb:true});rbEv(imp,{k,e:'punch',b:bi,t:[rbIdx(b,t)]});b.log.push(name+' · ONE PUNCH ! '+rbPName(t)+' est mis K.O. d’un seul coup'+(back?', mais revient à la vie.':'.'));return done();}
 return undefined;}
function rbAfterAction(b,imp,hp0){if(!rbOn(b)||!Array.isArray(hp0)||b.result)return;
 b.enemies.forEach((boss,bi)=>{const R=boss.rb;if(!R)return;const lost=(hp0[bi]||0)-boss.hp;if(lost>0){const k=R.k;let back=0,e=null;
   if(RAID_BOSS.dodge[k]&&Math.random()<RAID_BOSS.dodge[k]){back=lost;e='dodge';}
    
   else if(!(boss.hp>0)){}
   else if(k==='daki'){R.n=(R.n||0)+1;if(R.n%RAID_BOSS.obiEvery===0){back=Math.round(lost*RAID_BOSS.obi);e='obi';}}
   else if(k==='aizen'&&b.turn>=3){back=Math.round(lost*RAID_BOSS.regen);e='regen';}
   if(back>0){boss.hp=Math.min(boss.maxHp,boss.hp+back);if(imp&&imp.enemy===boss.cardId&&imp.damage>0)imp.damage=Math.max(0,imp.damage-(e==='regen'?0:back));rbEv(imp,{k,e,b:bi,d:back});
    b.log.push(rbEName(boss)+(e==='dodge'?' esquive le coup !':e==='obi'?' · OBI : ses rubans bloquent '+back+' dégâts.':' · HŌGYOKU : régénère '+back+' PV.'));}}
  rbZenkai(b,boss,imp);});}
function rbZenkai(b,boss,imp){const R=boss.rb;if(!R||R.k!=='blackgoku'||!(boss.hp>0))return;const z=Math.min(9,Math.floor((1-boss.hp/Math.max(1,boss.maxHp))/RAID_BOSS.zenkaiStep+1e-9));if(z>R.z){R.z=z;boss.attack=Math.max(1,Math.round(R.a0*(1+RAID_BOSS.zenkaiAtk*z)));rbEv(imp,{k:'blackgoku',e:'zenkai',b:b.enemies.indexOf(boss),n:z});b.log.push(rbEName(boss)+' · ZENKAI : +'+Math.round(RAID_BOSS.zenkaiAtk*z*100)+' % d’ATK.');}}
function rbRoundEnd(b,imp){if(!rbOn(b)||!imp||b.result)return;imp.counters||=[];const T=b.turn;
 for(const u of b.players){const s=u.rbs;if(!s||!(u.hp>0))continue;
  if(s.po>0){const pool=rbLive(b).filter(o=>o!==u),t=rbPick(pool),boss=b.enemies.find(e=>e.rb?.k==='turbo')||b.enemies[0];if(t&&boss){const atk=(Number(u.attack)||1)*(typeof attackMultiplier==='function'?attackMultiplier(u):1);const r=rbHit(b,boss,t,1,imp,{atk,from:u,noReflect:true});rbEv(imp,{k:'turbo',e:'possessHit',b:b.enemies.indexOf(boss),a:rbIdx(b,u),t:[rbIdx(b,t)]});b.log.push(rbPName(u)+' (possédé) frappe '+rbPName(t)+' : '+(r?.damage||0)+' dégâts.');}s.po--;if(!s.po)delete s.po;}
  if(s.ps>0&&u.hp>0){const boss=b.enemies.find(e=>e.rb?.k==='gyutaro')||b.enemies[0],oldHp=u.hp,d=Math.min(u.hp,s.ps);u.hp=Math.max(0,u.hp-d);if(typeof almightyRevive==='function'&&almightyRevive(u))(imp.revived||=[]).push(u.cardId);imp.counters.push({enemy:boss.cardId,player:u.cardId,damage:d,oldHp,rb:true});rbEv(imp,{k:'gyutaro',e:'poisonTick',b:b.enemies.indexOf(boss),t:[rbIdx(b,u)],d});b.log.push('Poison : '+rbPName(u)+' perd '+d+' PV.');}}
 for(const boss of b.enemies){const R=boss.rb;if(!R||!(boss.hp>0))continue;
  if(R.k==='zamasu'&&T%3===0){const allies=b.enemies.filter(e=>e!==boss&&e.hp>0&&e.hp<e.maxHp),t=allies.sort((x,y)=>x.hp/x.maxHp-y.hp/y.maxHp)[0]||boss;const before=t.hp;t.hp=Math.min(t.maxHp,t.hp+Math.max(1,Math.round(t.maxHp*RAID_BOSS.heal)));rbEv(imp,{k:'zamasu',e:'heal',b:b.enemies.indexOf(boss),h:b.enemies.indexOf(t),d:t.hp-before});b.log.push(rbEName(boss)+' · SOIN : '+rbEName(t)+' récupère '+(t.hp-before)+' PV.');}
  if(R.k==='majinvegeta'&&T===5){const t=rbPick(rbLive(b));const bhp=boss.hp;boss.hp=0;let back=false;if(t){const oldHp=t.hp;t.hp=0;if(typeof almightyRevive==='function'&&almightyRevive(t)){back=true;(imp.revived||=[]).push(t.cardId);}imp.counters.push({enemy:boss.cardId,player:t.cardId,damage:oldHp,oldHp,rb:true});}
   rbEv(imp,{k:'majinvegeta',e:'explode',b:b.enemies.indexOf(boss),t:t?[rbIdx(b,t)]:[],d:bhp});b.log.push(rbEName(boss)+' · FINAL EXPLOSION ! Il se sacrifie'+(t?' et emporte '+rbPName(t)+(back?' (qui revient à la vie)':''):'')+'.');}}
 if(b.players.every(u=>u.hp<=0)){completeStoryBattle(b,false);return;}
 if(b.enemies.every(u=>u.hp<=0))completeStoryBattle(b,true);}
function rbRoundStart(b,imp){if(!rbOn(b)||!imp||b.result)return;const T=b.turn;
 
 for(const u of b.players){const s=u.rbs;if(!s)continue;delete s.fz;delete s.it;delete s.pz;
  if(s.sw){if(Number.isInteger(s.s0)&&s.s0>0)u.spd=s.s0;delete s.sw;delete s.s0;}
  if(s.sl>0){s.sl--;if(!s.sl)delete s.sl;}
  if(s.cd>0){s.cd--;if(!s.cd){if(Number.isInteger(s.a0)&&s.a0>0)u.attack=s.a0;delete s.a0;delete s.cd;rbEv(imp,{k:'buu',e:'candyEnd',t:[rbIdx(b,u)]});}}
  if(s.br>0&&u.hp>0){const boss=b.enemies.find(e=>e.rb?.k==='mars')||b.enemies[0],oldHp=u.hp,d=Math.max(1,Math.round(u.hp*RAID_BOSS.burn));u.hp=Math.max(0,u.hp-d);if(typeof almightyRevive==='function'&&almightyRevive(u))(imp.revived||=[]).push(u.cardId);(imp.counters||=[]).push({enemy:boss.cardId,player:u.cardId,damage:d,oldHp,rb:true});rbEv(imp,{k:'mars',e:'burn',b:b.enemies.indexOf(boss),t:[rbIdx(b,u)],d});b.log.push('Brûlure de Mars : '+rbPName(u)+' perd '+d+' PV.');delete s.br;}
  if(!Object.keys(s).length)delete u.rbs;}
 if(b.players.every(u=>u.hp<=0)){completeStoryBattle(b,false);return;}
 
 for(const u of b.players)if(u.rbs?.po>0&&u.hp>0){u.acted=true;u.rbs.pz=1;}
 
 for(const boss of b.enemies){const R=boss.rb;if(!R||!(boss.hp>0))continue;const k=R.k,bi=b.enemies.indexOf(boss),name=rbEName(boss);
  if(k==='tanjiro'){if(T%2===0){boss.spd=RAID_BOSS.first;rbEv(imp,{k,e:'first',b:bi});b.log.push(name+' · LA MARQUE : il joue en premier ce tour.');}else if(R.s0>0)boss.spd=R.s0;}
  if(k==='ichigo'&&T>=2&&boss.spd!==RAID_BOSS.first){boss.spd=RAID_BOSS.first;rbEv(imp,{k,e:'first',b:bi});b.log.push(name+' · BANKAI TENSA ZANGETSU : il jouera en premier jusqu’à la fin du combat.');}
  if(k==='aizen'&&T===3){rbEv(imp,{k,e:'fuse',b:bi});b.log.push(name+' fusionne avec le Hōgyoku : il régénère 50 % des dégâts subis.');}
  if(k==='sukuna')rbFinger(b,boss,imp);
  if(k==='shanks'&&T%3===0){const t=rbPick(rbLive(b).filter(u=>rbCanDisable(b,u)));if(t){rbDisable(b,t,'it');rbEv(imp,{k,e:'haki',b:bi,t:[rbIdx(b,t)]});b.log.push(name+' · HAKI DES ROIS : '+rbPName(t)+' est intimidé et ne peut pas attaquer ce tour.');}}
  if((k==='rukia'&&T%2===0)||(k==='mars'&&T%3===0)){const t=rbPick(rbLive(b).filter(u=>rbCanDisable(b,u)));if(t){rbDisable(b,t,'fz');if(k==='mars')rbS(t).br=1;rbEv(imp,{k,e:'freeze',b:bi,t:[rbIdx(b,t)]});b.log.push(name+(k==='mars'?' · MINÉRAUX ET FLAMMES : '+rbPName(t)+' est gelé ce tour et brûlera au prochain.':' · ZÉRO ABSOLU : '+rbPName(t)+' est gelé ce tour.'));}}
  if(k==='noelle'&&T%2===1){const t=rbPick(rbLive(b).filter(u=>!u.rbs?.sw));if(t)rbSlow(b,boss,t,imp);}
  if(k==='buu'&&T%3===0){const t=rbPick(rbLive(b).filter(u=>!(u.rbs?.cd>0)));if(t){const s=rbS(t);s.a0=Math.max(1,Math.round(Number(t.attack)||1));s.cd=RAID_BOSS.candyTurns;t.attack=RAID_BOSS.candyAtk;rbEv(imp,{k,e:'candy',b:bi,t:[rbIdx(b,t)]});b.log.push(name+' · TRANSFORMATION EN BONBON : '+rbPName(t)+' devient un bonbon pendant 2 tours (ATK 50).');}}
  if(k==='pucci'&&T%3===0){const t=rbLive(b);for(const u of t)u.cooldown=Math.min(9,(Number(u.cooldown)||0)+1);if(t.length){rbEv(imp,{k,e:'heaven',b:bi,t:t.map(u=>rbIdx(b,u))});b.log.push(name+' · MADE IN HEAVEN : le temps s’accélère, +1 tour d’attente sur toutes tes techniques.');}}}
 if(typeof speedNextIndex==='function'){const n=speedNextIndex(b.players);if(n>=0)b.active=n;}}
function rbSkillLocked(u){return !!(u&&u.rbs&&u.rbs.sl>0);}
function rbNext(b,boss){const R=boss?.rb;if(!R)return null;const T=b.turn,k=R.k,ev=n=>{const r=T%n;return r===0?0:n-r;};
 switch(k){case 'bigmom':case 'tanjiro':case 'rukia':case 'hollow':return ev(2);case 'shanks':case 'kaido':case 'rose':case 'zamasu':case 'zamasufu':case 'momo':case 'mars':case 'vegeta':case 'babidi':case 'buu':case 'pucci':return ev(3);
  case 'mugetsu':return ev(4);case 'saitama':return ev(5);case 'noelle':return T%2===1?0:1;case 'majinvegeta':return T<=5?5-T:null;case 'aizen':return T>=3?null:3-T;case 'ichigo':return T>=2?null:2-T;default:return null;}}
function rbKeep(u,enemy){const n=(x,m)=>Number.isInteger(x)&&x>=0&&x<=m?x:0;
 if(enemy){const R=u&&u.rb;if(!R||typeof R!=='object'||!rbInfo(R.k))return {};return {rb:{k:R.k,a0:Math.max(1,n(R.a0,2000000)),s0:n(R.s0,400),n:n(R.n,9999),z:n(R.z,9),f:n(R.f,RAID_BOSS.fingerMax),t:n(R.t,9999)}};}
 const s=u&&u.rbs;if(!s||typeof s!=='object')return {};const o={};for(const [k,m] of [['sl',9],['ps',1000000],['po',9],['cd',9],['a0',2000000],['sw',1],['s0',400],['br',1],['fz',1],['it',1],['pz',1]]){const v=n(s[k],m);if(v>0)o[k]=v;}return Object.keys(o).length?{rbs:o}:{};}
/* raid-boss-fx.js */
globalThis.__yuroSkip=0;
const RB_FX_META={"soul_vortex":{"w":220,"h":189,"n":24,"c":18},"pink_hit":{"w":141,"h":200,"n":12,"c":12},"pink_crescent":{"w":220,"h":212,"n":8,"c":8},"pink_burst":{"w":197,"h":200,"n":14,"c":14},"pink_shield":{"w":128,"h":186,"n":20,"c":20},"pink_stars":{"w":190,"h":129,"n":17,"c":17},"pink_boom":{"w":200,"h":198,"n":17,"c":17},"dark_swirl":{"w":199,"h":220,"n":15,"c":15},"dark_crescent":{"w":220,"h":153,"n":12,"c":12},"dark_hit":{"w":180,"h":180,"n":10,"c":10},"red_bolt":{"w":190,"h":190,"n":16,"c":16},"red_ring":{"w":240,"h":93,"n":8,"c":8},"fire_beam":{"w":320,"h":101,"n":23,"c":12},"fire_boom":{"w":220,"h":182,"n":22,"c":18},"fire_hit":{"w":170,"h":200,"n":16,"c":16},"fire_crescent":{"w":220,"h":142,"n":9,"c":9},"fire_glyph":{"w":145,"h":180,"n":9,"c":9},"red_crescent":{"w":220,"h":187,"n":12,"c":12},"red_slash":{"w":155,"h":180,"n":9,"c":9},"red_flame":{"w":174,"h":200,"n":16,"c":16},"purple_aura":{"w":207,"h":220,"n":15,"c":15},"black_aura":{"w":207,"h":220,"n":15,"c":15},"purple_orb":{"w":220,"h":155,"n":14,"c":14},"purple_smoke":{"w":200,"h":157,"n":18,"c":18},"purple_flames":{"w":220,"h":190,"n":11,"c":11},"purple_beam":{"w":320,"h":101,"n":23,"c":12},"heal_ring":{"w":184,"h":200,"n":14,"c":14},"blue_bolt":{"w":200,"h":164,"n":24,"c":20},"blue_pillar":{"w":74,"h":200,"n":16,"c":16},"white_streak":{"w":173,"h":195,"n":18,"c":18},"water_shot":{"w":240,"h":91,"n":14,"c":14},"water_boom":{"w":200,"h":193,"n":12,"c":12},"blue_spirit":{"w":200,"h":196,"n":9,"c":9},"snowflake":{"w":220,"h":196,"n":19,"c":18},"ice_burst":{"w":220,"h":194,"n":19,"c":18},"gold_boom":{"w":260,"h":196,"n":31,"c":15},"gold_rings":{"w":240,"h":94,"n":9,"c":9},"clock":{"w":200,"h":200,"n":10,"c":10},"white_burst":{"w":175,"h":85,"n":20,"c":20},"gold_hit":{"w":220,"h":220,"n":18,"c":18}};
if(!globalThis.__yuroSkip)try{(()=>{if(typeof document==='undefined')return;
const BASE='assets/raid-boss/',QV='?v=2911a';
const FB=RB_FX_META;
const PT=['poison1','poison2','soul1','soul2','chain_02','shadow_smoke1','shadow_smoke2','heart_01','feather_01','ice_pati_01','fire_02','fire_08','flash','flare_cross2','speed_line_02','pat_dizzy_02','stars','star','bubble_01','lightning_02','waterball','petal_01','rune3','chaos_ring_01','aura_03','gas_01'];
const IM={};let loading=null;
const load=(k,src)=>new Promise(res=>{const i=new Image();i.decoding='async';i.onload=()=>{IM[k]=i;res();};i.onerror=res;i.src=src;});

const BY_KIND={bigmom:'soul_vortex pink_hit',teach:'dark_swirl',asta:'dark_crescent dark_hit',shanks:'red_ring red_bolt',kaido:'fire_beam fire_boom',rose:'pink_crescent pink_burst',hollow:'red_crescent red_slash',blackgoku:'black_aura purple_aura',zamasu:'heal_ring',zamasufu:'blue_pillar blue_bolt',tengen:'white_streak',ken:'white_streak',gyutaro:'red_slash',daki:'pink_shield',tanjiro:'fire_glyph fire_crescent',ichigo:'black_aura red_crescent',momo:'blue_spirit water_boom',turbo:'purple_flames purple_smoke',noelle:'water_shot water_boom',mars:'snowflake ice_burst fire_hit',rukia:'snowflake ice_burst',mugetsu:'black_aura red_crescent',vegeta:'purple_orb purple_beam purple_smoke',aizen:'purple_orb purple_aura heal_ring',sukuna:'red_flame',babidi:'pink_stars pink_boom',buu:'purple_beam soul_vortex pink_boom',majinvegeta:'purple_aura gold_boom',pucci:'gold_rings clock',saitama:'white_burst gold_hit'};
const asked=new Set();
function preload(kinds){if(!kinds){try{kinds=(state.story?.battle?.enemies||[]).map(u=>u?.rb?.k).filter(Boolean);}catch{kinds=[];}}
 const want=new Set();for(const k of kinds)for(const n of String(BY_KIND[k]||'').split(' '))if(n&&FB[n])want.add(n);
 const jobs=[];for(const n of want)if(!asked.has(n)){asked.add(n);jobs.push(load(n,BASE+'fx/'+n+'.webp'+QV));}
 if(!loading){loading=true;jobs.push(...PT.map(k=>load('p:'+k,BASE+'p/'+k+'.webp'+QV)),load('candy','assets/hw26-candy.png'));}
 return Promise.all(jobs);}

const SND={haki:'assets/shanks-kamusari.mp3',heaven:'assets/pucci-made-in-heaven.mp3',mugetsu:'assets/ichigo-mugetsu.mp3',explode:'assets/majin-vegeta-explosion-v4.mp3',fuse:'assets/aizen-ultrafragor.mp3',zenkai:'assets/broly-rage-v2.mp3',punch:'assets/garp-galaxy-impact-v3.mp3',control:'assets/makima-domination-v3.mp3',sun:'assets/yoriichi-sun-v4.mp3',dark:'assets/yami-dimension-slash.mp3',fire:'assets/sukuna-fire-arrow-v4.mp3',slash:'assets/mihawk-darkblade-v3.mp3',purple:'assets/gojo-hollow-purple-v1.mp3',possess:'assets/lelouch-geass-v2.mp3',ice:'assets/frieren-zoltraak.mp3'};
const sbuf={};
function playSnd(key){try{if(!(typeof state!=='undefined'&&state?.sound)||!SND[key])return;const ac=typeof gameAudio==='function'?gameAudio():null;if(!ac?.decodeAudioData)return;
 sbuf[key]||=fetch(SND[key]).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).catch(()=>{delete sbuf[key];return null;});
 Promise.resolve(sbuf[key]).then(buf=>{if(!buf)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;g.gain.value=.7;s.connect(g);g.connect(ac.destination);s.start();setTimeout(()=>{try{s.stop();}catch{}},3200);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);});}catch{}}

let ctx=null,DPR=1;const tc=new Map();
const cl=v=>Math.max(0,Math.min(1,v)),eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t,bell=(t,a,b)=>t<a?cl(t/a):t>b?cl((1-t)/(1-b)):1;
function tint(k,col){const key=k+col;if(tc.has(key))return tc.get(key);const im=IM[k];if(!im)return null;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);tc.set(key,c);return c;}

function flip(name,x,y,size,t,{rot=0,a=1,mode='lighter',sx=1,ax=.5,ay=.5}={}){const m=FB[name],im=IM[name];if(!m||!im||t<0||t>=1||a<=0)return;const f=Math.min(m.n-1,Math.floor(t*m.n)),cx=(f%m.c)*m.w,cy=Math.floor(f/m.c)*m.h;
 const s=size/Math.max(m.w,m.h);ctx.save();ctx.globalCompositeOperation=mode;ctx.globalAlpha=cl(a);ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sx,1);ctx.drawImage(im,cx,cy,m.w,m.h,-m.w*s*ax,-m.h*s*ay,m.w*s,m.h*s);ctx.restore();}

function beam(name,p,q,t,thick,{a=1,mode='lighter'}={}){const m=FB[name],im=IM[name];if(!m||!im||t<0||t>=1)return;const f=Math.min(m.n-1,Math.floor(t*m.n)),cx=(f%m.c)*m.w,cy=Math.floor(f/m.c)*m.h,dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy);
 ctx.save();ctx.globalCompositeOperation=mode;ctx.globalAlpha=cl(a);ctx.translate(p.x,p.y);ctx.rotate(Math.atan2(dy,dx));ctx.drawImage(im,cx,cy,m.w,m.h,0,-thick/2,len,thick);ctx.restore();}
function spr(k,x,y,w,{rot=0,a=1,col=null,mode='lighter'}={}){const im=col?tint('p:'+k,col):IM['p:'+k];if(!im||a<=0)return;const h=w*im.height/im.width;ctx.save();ctx.globalCompositeOperation=mode;ctx.globalAlpha=cl(a);ctx.translate(x,y);ctx.rotate(rot);ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore();}

function rnd(seed){let s=seed|0;return ()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
function burst(k,c,t,{n=14,seed=1,r0=10,r1=120,s0=18,s1=34,col=null,life=1,up=0,spin=0,mode='lighter'}={}){const R=rnd(seed);for(let i=0;i<n;i++){const ang=R()*Math.PI*2,dl=R()*.35,sp=lerp(r0,r1,R()),sz=lerp(s0,s1,R()),tt=cl((t-dl)/(life*(.6+R()*.4)));if(tt<=0||tt>=1)continue;
  spr(k,c.x+Math.cos(ang)*sp*eo(tt),c.y+Math.sin(ang)*sp*eo(tt)-up*tt,sz*(1-.3*tt),{a:Math.sin(tt*Math.PI),col,rot:spin*tt+ang,mode});}}
function rise(k,c,t,{n=12,seed=1,w=120,h=160,s0=14,s1=30,col=null}={}){const R=rnd(seed);for(let i=0;i<n;i++){const x=(R()-.5)*w,dl=R()*.5,sz=lerp(s0,s1,R()),tt=cl((t-dl)/.5);if(tt<=0||tt>=1)continue;spr(k,c.x+x,c.y+h*.35-h*tt,sz,{a:Math.sin(tt*Math.PI),col});}}
function flash(col,a){if(a<=0)return;ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=cl(a);ctx.fillStyle=col;ctx.fillRect(0,0,G.w,G.h);ctx.restore();}
function dim(a){flash('#05020a',a*.55);}
function banner(title,sub,col,t){const a=bell(t,.08,.85);if(a<=0)return;const y=G.h*.13,fs=Math.max(18,Math.min(42,G.w*.045));ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';ctx.textBaseline='middle';
 const gw=Math.min(G.w*.9,fs*title.length*.62+80);const gr=ctx.createLinearGradient(G.w/2-gw/2,0,G.w/2+gw/2,0);gr.addColorStop(0,'#0000');gr.addColorStop(.2,'#000c');gr.addColorStop(.8,'#000c');gr.addColorStop(1,'#0000');ctx.fillStyle=gr;ctx.fillRect(G.w/2-gw/2,y-fs*.85,gw,fs*(sub?2.3:1.7));
 ctx.font=`900 italic ${fs}px "Saira Condensed",Impact,sans-serif`;ctx.shadowColor=col;ctx.shadowBlur=18;ctx.fillStyle='#fff';ctx.fillText(title,G.w/2+(1-eo(t*4))*-40,y);
 if(sub){ctx.shadowBlur=0;ctx.font=`700 ${Math.round(fs*.38)}px system-ui,sans-serif`;ctx.fillStyle=col;ctx.fillText(sub,G.w/2,y+fs*.8);}ctx.restore();}
function label(text,c,col,t,dy=-60){const a=bell(t,.1,.8);if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';ctx.font=`900 ${Math.max(14,G.w*.022)}px "Saira Condensed",Impact,sans-serif`;ctx.lineWidth=4;ctx.strokeStyle='#000';ctx.fillStyle=col;const y=c.y+dy-18*eo(t);ctx.strokeText(text,c.x,y);ctx.fillText(text,c.x,y);ctx.restore();}

let G={w:0,h:0,boss:[],pl:[]},cv=null,shakeEls=new Set();
function layer(){const arena=document.querySelector('#viewRoot .story-battle .story-arena');if(!arena)return null;let c=arena.querySelector(':scope>canvas.rbx-cv');if(!c){c=document.createElement('canvas');c.className='rbx-cv';arena.append(c);}return {arena,c};}
function measure(L){const ar=L.arena.getBoundingClientRect();G.w=ar.width;G.h=ar.height;DPR=Math.min(2,window.devicePixelRatio||1);const W=Math.round(G.w*DPR),H=Math.round(G.h*DPR);if(L.c.width!==W||L.c.height!==H){L.c.width=W;L.c.height=H;}
 const conv=el=>{const r=el.getBoundingClientRect();return {el,x:r.left-ar.left+r.width/2,y:r.top-ar.top+r.height/2,w:r.width,h:r.height};};
 G.boss=[...L.arena.querySelectorAll('.story-team-row.enemies .story-fighter>button')].map(conv);
 G.pl=[...L.arena.querySelectorAll('.story-team-row.players .story-fighter[data-fighter-side="player"]>button')].map(conv);}
const BOSS=i=>G.boss[i]||G.boss[0]||{x:G.w/2,y:G.h*.25,w:120,h:170},PL=i=>G.pl[i]||{x:G.w/2,y:G.h*.75,w:120,h:170};
function shake(el,amp,t){if(!el)return;shakeEls.add(el);const a=amp*(1-cl(t));el.style.translate=a>0.3?`${(Math.sin(t*90)*a).toFixed(1)}px ${(Math.cos(t*70)*a*.6).toFixed(1)}px`:'';}

const C={pink:'#ff5fc8',dark:'#b46bff',red:'#ff3b3b',fire:'#ff8a2a',gold:'#ffd35a',blue:'#58c8ff',ice:'#bdf3ff',green:'#62ff9a',purple:'#c06bff',white:'#ffffff',black:'#3a0050'};
const TITLE=k=>{try{return (rbInfo(k)||[])[2]||'';}catch{return '';}};
function planOf(e){const k=e.k,B=()=>BOSS(e.b||0),T=(j=0)=>PL((e.t||[])[j]),Ts=()=>(e.t||[]).map(i=>PL(i)),sz=c=>Math.max(c.w,c.h);
 const ttl=(t,col,sub)=>banner(TITLE(k).toUpperCase(),sub,col,t);
 switch(e.e){
 case 'soul':return {d:1.9,snd:'possess',draw(t){const b=B(),p=T();dim(bell(t/1.9,.15,.8));ttl(t/1.9,C.pink,'vole '+(e.d||0)+' PV');flip('soul_vortex',b.x,b.y,sz(b)*1.5,t/1.9,{a:.95});
   for(let i=0;i<7;i++){const tt=cl((t-.35-i*.09)/.8);if(tt>0&&tt<1){const x=lerp(p.x,b.x,eo(tt)),y=lerp(p.y,b.y,eo(tt))-Math.sin(tt*Math.PI)*60;spr('soul2',x,y,48,{col:'#ff7ad6',a:1-tt*.3});spr('soul1',x,y,26,{col:'#fff0fa'});}}
   flip('pink_hit',p.x,p.y,sz(p)*1.1,cl((t-.25)/.7));shake(p.el,7,cl((t-.25)/.7));label('−'+(e.d||0),p,C.pink,cl((t-.4)/1.2));label('+'+(e.h||0)+' PV',b,'#7dffb0',cl((t-1.1)/.8),-70);}};
 case 'seal':return {d:1.8,snd:'dark',draw(t){const b=B(),p=T(),u=t/1.8,col=k==='asta'?'#1a1a1a':C.dark;dim(bell(u,.1,.8));ttl(u,k==='asta'?'#7dff8a':C.dark,'technique supprimée 3 tours');
   if(k==='asta'){flip('dark_crescent',p.x,p.y,sz(p)*1.5,cl((t-.1)/.8),{mode:'source-over'});flip('dark_hit',p.x,p.y,sz(p)*1.1,cl((t-.6)/.6));}
   else{flip('dark_swirl',p.x,p.y,sz(p)*1.4,cl((t-.1)/1.2),{mode:'source-over',a:.9});rise('shadow_smoke1',p,t,{n:10,seed:7,col:'#2a0040',h:sz(p)});}
   for(let i=0;i<4;i++){const tt=cl((t-.7-i*.08)/.5);if(tt>0)spr('chain_02',p.x+(i-1.5)*p.w*.28,p.y+(i%2?-1:1)*p.h*.18,p.w*.5,{rot:(i%2?.6:-.6),a:Math.min(1,tt*2)*(1-cl((t-1.5)/.3)),col:k==='asta'?'#d7ffd0':'#e0c7ff',mode:'source-over'});}
   label('SCELLÉ',p,col==='#1a1a1a'?'#9dff9d':'#e0b5ff',cl((t-.8)/1));shake(p.el,5,cl((t-.6)/.5));}};
 case 'haki':return {d:1.8,snd:'haki',draw(t){const b=B(),p=T(),u=t/1.8;flash('#ff0000',.18*bell(u,.05,.3));dim(bell(u,.1,.8));ttl(u,C.red,'intimidé : ne joue pas ce tour');
   flip('red_ring',b.x,b.y,sz(b)*2.6,cl(t/1.1));flip('red_ring',b.x,b.y,sz(b)*3.6,cl((t-.25)/1.1),{a:.7});for(let i=0;i<3;i++)flip('red_bolt',lerp(b.x,p.x,.3+i*.25),lerp(b.y,p.y,.3+i*.25),110,cl((t-.2-i*.1)/.6),{rot:i});
   shake(b.el,4,cl(t/.6));shake(p.el,9,cl((t-.45)/.9));spr('pat_dizzy_02',p.x,p.y-p.h*.45,p.w*.9,{a:bell(cl((t-.6)/1.2),.2,.8),col:'#ff4545'});label('INTIMIDÉ',p,'#ff8080',cl((t-.6)/1.1));}};
 case 'spread':{const fire=k==='kaido',pink=k==='rose',col=fire?C.fire:pink?C.pink:C.red;return {d:2.0,snd:fire?'fire':pink?'slash':'dark',draw(t){const b=B(),u=t/2,main=T(),side=(e.s||[]).map(i=>PL(i));dim(bell(u,.1,.85));ttl(u,col,'50 % des dégâts aux autres cartes');
   if(fire){beam('fire_beam',b,main,cl((t-.15)/.8),Math.max(60,sz(main)*.55));for(const s of side)beam('fire_beam',main,s,cl((t-.55)/.7),Math.max(40,sz(s)*.35),{a:.85});}
   else{flip(pink?'pink_crescent':'red_crescent',lerp(b.x,main.x,.5),lerp(b.y,main.y,.5),sz(main)*1.7,cl((t-.1)/.6),{rot:Math.atan2(main.y-b.y,main.x-b.x)});for(const s of side)flip(pink?'pink_crescent':'red_crescent',lerp(main.x,s.x,.5),lerp(main.y,s.y,.5),sz(s)*1.2,cl((t-.55)/.55),{rot:Math.atan2(s.y-main.y,s.x-main.x),a:.85});}
   flip(fire?'fire_boom':pink?'pink_burst':'red_slash',main.x,main.y,sz(main)*1.3,cl((t-.45)/.8));shake(main.el,9,cl((t-.45)/.7));
   for(const s of side){flip(fire?'fire_boom':pink?'pink_burst':'red_slash',s.x,s.y,sz(s)*.95,cl((t-.85)/.8),{a:.9});shake(s.el,6,cl((t-.85)/.6));}}};}
 case 'zenkai':return {d:1.5,snd:'zenkai',draw(t){const b=B(),u=t/1.5;ttl(u,C.purple,'+'+((e.n||0)*5)+' % d’ATK');flip('black_aura',b.x,b.y+b.h*.05,sz(b)*1.5,u,{mode:'source-over',a:.85});flip('purple_aura',b.x,b.y,sz(b)*1.3,u);rise('fire_08',b,t,{n:14,seed:3,col:'#b25cff',w:b.w,h:b.h*1.2});shake(b.el,3,u);label('ZENKAI',b,'#e7b8ff',cl((t-.3)/1.1),-80);}};
 case 'heal':{return {d:1.5,draw(t){const b=B(),h=BOSS(e.h??e.b),u=t/1.5;ttl(u,C.green,'+'+(e.d||0)+' PV');if(h!==b)for(let i=0;i<5;i++){const tt=cl((t-.1-i*.08)/.6);if(tt>0&&tt<1)spr('heart_01',lerp(b.x,h.x,eo(tt)),lerp(b.y,h.y,eo(tt))-Math.sin(tt*3.14)*40,26,{col:'#9dffb5'});}
   flip('heal_ring',h.x,h.y+h.h*.25,sz(h)*1.3,cl((t-.3)/1.1));rise('feather_01',h,t-.3,{n:10,seed:5,col:'#c9ffd8',w:h.w,h:h.h});label('+'+(e.d||0)+' PV',h,'#7dffb0',cl((t-.5)/.9));}};}
 case 'bolt':return {d:1.9,snd:'ice',draw(t){const u=t/1.9;flash('#cfe9ff',.25*bell(cl((t-.45)/.3),.1,.4));dim(bell(u,.1,.85));ttl(u,C.blue,'2 éclairs à 120 %');
   Ts().forEach((p,j)=>{const d=.35+j*.25;flip('blue_pillar',p.x,p.y-p.h*.6,p.h*1.9,cl((t-d)/.6),{ay:.5});flip('blue_bolt',p.x,p.y+p.h*.15,sz(p)*1.4,cl((t-d-.1)/.9));spr('lightning_02',p.x,p.y,p.w*1.2,{col:'#8fd6ff',a:bell(cl((t-d)/.5),.1,.6)});shake(p.el,9,cl((t-d-.1)/.7));});}};
 case 'dodge':return {d:1.0,draw(t){const b=B(),u=t;flip('white_streak',b.x,b.y,sz(b)*1.3,u,{a:.9});ctx.save();ctx.globalAlpha=.35*bell(u,.1,.6);ctx.translate((k==='ken'?-1:1)*30*eo(u),0);flip('white_streak',b.x,b.y,sz(b)*1.1,u);ctx.restore();label('ESQUIVE',b,k==='ken'?'#9fd8ff':'#fff2a8',u,-70);if(b.el)b.el.style.translate=`${((k==='ken'?-1:1)*26*Math.sin(Math.PI*cl(u*1.4))).toFixed(1)}px 0`,shakeEls.add(b.el);}};
 case 'poison':return {d:1.7,snd:'slash',draw(t){const b=B(),p=T(),u=t/1.7;dim(bell(u,.1,.8));ttl(u,'#a6ff4d','empoisonné jusqu’à la fin du combat');flip('red_slash',p.x,p.y,sz(p)*1.2,cl((t-.15)/.6),{rot:.4});flip('red_slash',p.x,p.y,sz(p)*1.2,cl((t-.3)/.6),{rot:-1.1});
   burst('poison1',p,t-.5,{n:16,seed:11,col:'#86ff3d',r1:p.w*.7,s0:12,s1:28,life:1.1});rise('bubble_01',p,t-.6,{n:9,seed:4,col:'#9bff5a',w:p.w,h:p.h});shake(p.el,6,cl((t-.15)/.6));label('EMPOISONNÉ',p,'#b6ff7a',cl((t-.6)/1));}};
 case 'poisonTick':return {d:.9,draw(t){const p=T();rise('bubble_01',p,t,{n:8,seed:(e.t?.[0]||0)+3,col:'#9bff5a',w:p.w*.8,h:p.h*.9,s0:10,s1:22});spr('gas_01',p.x,p.y,p.w*1.3,{col:'#5aff2a',a:.35*bell(t/.9,.2,.7)});label('−'+(e.d||0)+' POISON',p,'#b6ff7a',t/.9);}};
 case 'obi':return {d:1.2,draw(t){const b=B(),u=t/1.2;flip('pink_shield',b.x-b.w*.25,b.y,sz(b)*1.1,u,{a:.95});flip('pink_shield',b.x+b.w*.25,b.y,sz(b)*1.1,u,{a:.8,sx:-1});burst('petal_01',b,t,{n:12,seed:9,col:'#ff8fd8',r1:b.w*.9,s0:10,s1:20});label('OBI −'+(e.d||0),b,'#ff9be0',u,-70);}};
 case 'first':{const ich=k==='ichigo';return {d:1.5,snd:ich?'dark':'sun',draw(t){const b=B(),u=t/1.5;ttl(u,ich?C.red:C.fire,ich?'joue en premier jusqu’à la fin':'joue en premier ce tour');
   if(ich){flip('black_aura',b.x,b.y,sz(b)*1.6,u,{mode:'source-over'});flip('red_crescent',b.x,b.y,sz(b)*1.5,cl((t-.3)/.9));}else{flip('fire_glyph',b.x,b.y-b.h*.1,sz(b)*.9,u);flip('fire_crescent',b.x,b.y,sz(b)*1.4,cl((t-.35)/.8));}
   for(let i=0;i<8;i++){const tt=cl((t-.2-i*.05)/.5);if(tt>0&&tt<1)spr('speed_line_02',b.x-b.w*1.6+b.w*3.2*tt,b.y-b.h*.4+i*b.h*.11,b.w*1.4,{col:ich?'#ff6b6b':'#ffb36b',a:1-tt});}label('1er',b,ich?'#ff9a9a':'#ffc47a',cl((t-.4)/1),-80);}};}
 case 'throw':return {d:1.9,snd:'control',draw(t){const a=PL(e.a),p=T(),u=t/1.9;dim(bell(u,.1,.85));ttl(u,C.blue,'une de tes cartes est projetée');flip('blue_spirit',a.x,a.y,sz(a)*1.4,cl(t/1.0));
   if(a.el){const tt=cl((t-.55)/.55),back=cl((t-1.3)/.4);const dx=(p.x-a.x)*(eo(tt)-eo(back)),dy=(p.y-a.y)*(eo(tt)-eo(back))-Math.sin(tt*Math.PI)*80;a.el.style.translate=`${dx.toFixed(1)}px ${dy.toFixed(1)}px`;a.el.style.rotate=`${(tt*540*(1-back)).toFixed(0)}deg`;shakeEls.add(a.el);}
   flip('water_boom',p.x,p.y,sz(p)*1.3,cl((t-1.05)/.7));shake(p.el,10,cl((t-1.05)/.6));}};
 case 'control':return {d:1.8,snd:'control',draw(t){const a=PL(e.a),p=T(),u=t/1.8;dim(bell(u,.1,.85));ttl(u,C.pink,'ensorcelée, elle frappe un allié');flip('pink_stars',a.x,a.y-a.h*.1,sz(a)*1.2,cl(t/1.1));
   ctx.save();ctx.globalAlpha=bell(cl(t/1.4),.15,.8);ctx.font=`900 ${Math.round(a.w*.55)}px "Saira Condensed",Impact,sans-serif`;ctx.textAlign='center';ctx.fillStyle='#ff4fb0';ctx.shadowColor='#ff4fb0';ctx.shadowBlur=20;ctx.fillText('M',a.x,a.y-a.h*.05);ctx.restore();
   if(a.el){const tt=cl((t-.8)/.3),back=cl((t-1.15)/.3);a.el.style.translate=`${((p.x-a.x)*.55*(tt-back)).toFixed(1)}px ${((p.y-a.y)*.55*(tt-back)).toFixed(1)}px`;shakeEls.add(a.el);}flip('pink_boom',p.x,p.y,sz(p)*1.1,cl((t-1.05)/.6));shake(p.el,8,cl((t-1.05)/.5));}};
 case 'possess':return {d:1.9,snd:'possess',draw(t){const b=B(),p=T(),u=t/1.9;dim(bell(u,.1,.85));ttl(u,C.purple,'possédée pendant 3 tours');
   for(let i=0;i<6;i++){const tt=cl((t-.1-i*.08)/.7);if(tt>0&&tt<1)spr('soul2',lerp(b.x,p.x,eo(tt))+Math.sin(tt*9+i)*20,lerp(b.y,p.y,eo(tt)),40,{col:'#b46bff'});}
   flip('purple_flames',p.x,p.y+p.h*.1,sz(p)*1.3,cl((t-.55)/1.2));flip('purple_smoke',p.x,p.y,sz(p)*1.1,cl((t-.6)/.8));shake(p.el,6,cl((t-.6)/.8));label('POSSÉDÉ',p,'#d5a6ff',cl((t-.7)/1.1));}};
 case 'possessHit':return {d:1.0,draw(t){const a=PL(e.a),p=T();flip('purple_smoke',a.x,a.y,sz(a)*.9,t,{a:.7});if(a.el){const tt=cl((t-.1)/.3),back=cl((t-.45)/.3);a.el.style.translate=`${((p.x-a.x)*.5*(tt-back)).toFixed(1)}px ${((p.y-a.y)*.5*(tt-back)).toFixed(1)}px`;shakeEls.add(a.el);}flip('purple_smoke',p.x,p.y,sz(p),cl((t-.35)/.6));shake(p.el,7,cl((t-.35)/.5));}};
 case 'water':return {d:1.5,draw(t){const b=B(),p=T(),u=t/1.5;ttl(u,C.blue,'−50 % de vitesse ce tour');const tt=cl((t-.1)/.6);if(tt<1){const x=lerp(b.x,p.x,eo(tt)),y=lerp(b.y,p.y,eo(tt));flip('water_shot',x,y,sz(p)*.9,cl(t/.7),{rot:Math.atan2(p.y-b.y,p.x-b.x)});spr('waterball',x,y,40,{col:'#7fd6ff'});}
   flip('water_boom',p.x,p.y,sz(p)*1.2,cl((t-.6)/.7));rise('bubble_01',p,t-.7,{n:7,seed:2,col:'#8fe3ff',w:p.w,h:p.h});shake(p.el,6,cl((t-.6)/.5));label('RALENTI',p,'#9fe6ff',cl((t-.7)/.8));}};
 case 'freeze':{const mars=k==='mars';return {d:1.6,snd:'ice',draw(t){const b=B(),p=T(),u=t/1.6;dim(bell(u,.1,.85));ttl(u,C.ice,mars?'gelé 1 tour, puis brûlure 30 %':'gelé pendant 1 tour');
   flip('snowflake',p.x,p.y,sz(p)*1.4,cl((t-.05)/.9));flip('ice_burst',p.x,p.y+p.h*.15,sz(p)*1.3,cl((t-.45)/.9));burst('ice_pati_01',p,t-.4,{n:14,seed:6,col:'#c8f6ff',r1:p.w*.8});
   if(mars)rise('fire_02',p,t-.8,{n:6,seed:8,col:'#ff8a3a',w:p.w*.8,h:p.h*.8});shake(p.el,5,cl((t-.45)/.5));label('GELÉ',p,'#c8f6ff',cl((t-.6)/1));}};}
 case 'burn':return {d:1.1,snd:'fire',draw(t){const p=T();flip('fire_hit',p.x,p.y,sz(p)*1.2,t/1.1);rise('fire_08',p,t,{n:12,seed:12,col:'#ff7a2a',w:p.w,h:p.h});shake(p.el,6,t/1.1);label('BRÛLURE −'+(e.d||0),p,'#ffae6b',t/1.1);}};
 case 'heavy':{const mug=k==='mugetsu';return {d:1.9,snd:mug?'mugetsu':'purple',draw(t){const b=B(),p=T(),u=t/1.9;dim(bell(u,.1,.85)*(mug?1.4:1));ttl(u,mug?'#ff4040':C.purple,'140 % de son attaque');
   if(mug){flip('black_aura',b.x,b.y,sz(b)*1.6,cl(t/1),{mode:'source-over'});flip('red_crescent',lerp(b.x,p.x,.55),lerp(b.y,p.y,.55),sz(p)*2.2,cl((t-.6)/.7),{rot:Math.atan2(p.y-b.y,p.x-b.x),mode:'source-over'});flip('red_crescent',lerp(b.x,p.x,.55),lerp(b.y,p.y,.55),sz(p)*2.0,cl((t-.6)/.7),{rot:Math.atan2(p.y-b.y,p.x-b.x)});flip('black_aura',p.x,p.y,sz(p)*1.4,cl((t-.9)/.9),{mode:'source-over'});}
   else{flip('purple_orb',b.x,b.y,sz(b)*1.2,cl(t/.8));beam('purple_beam',b,p,cl((t-.55)/.8),Math.max(60,sz(p)*.6));flip('purple_smoke',p.x,p.y,sz(p)*1.3,cl((t-.9)/.8));}
   shake(p.el,12,cl((t-.9)/.8));}};}
 case 'fuse':return {d:1.7,snd:'fuse',draw(t){const b=B(),u=t/1.7;dim(bell(u,.1,.85));ttl(u,C.purple,'régénère 50 % des dégâts subis');flip('purple_orb',b.x,b.y-b.h*.05,sz(b)*1.3,u);flip('purple_aura',b.x,b.y,sz(b)*1.5,cl((t-.3)/1.3));burst('flare_cross2',b,t-.4,{n:10,seed:4,col:'#e2b6ff',r1:b.w,s0:20,s1:46});label('HŌGYOKU',b,'#e2b6ff',cl((t-.5)/1.1),-80);}};
 case 'regen':return {d:.9,draw(t){const b=B();flip('heal_ring',b.x,b.y+b.h*.2,sz(b)*1.1,t/.9,{a:.9});rise('soul1',b,t,{n:8,seed:13,col:'#c49bff',w:b.w,h:b.h});label('+'+(e.d||0)+' PV',b,'#c9a6ff',t/.9,-70);}};
 case 'finger':return {d:1.1,draw(t){const b=B(),u=t/1.1;flip('red_flame',b.x,b.y+b.h*.1,sz(b)*1.2,u,{a:.9});burst('fire_08',b,t,{n:8,seed:e.n||1,col:'#ff3030',r1:b.w*.6,up:40});label('DOIGT '+(e.n||0)+'/15',b,'#ff7070',u,-80);}};
 case 'candy':return {d:1.8,draw(t){const b=B(),p=T(),u=t/1.8;dim(bell(u,.1,.85));ttl(u,C.pink,'ATK 50 pendant 2 tours');beam('purple_beam',{x:b.x,y:b.y},p,cl((t-.1)/.6),40,{a:.8});flip('soul_vortex',p.x,p.y,sz(p)*1.3,cl((t-.4)/1.2));flip('pink_boom',p.x,p.y,sz(p)*1.1,cl((t-.6)/.6));
   const im=IM.candy;if(im){const a=bell(cl((t-.7)/1.1),.2,.85),w=p.w*.8;ctx.save();ctx.globalAlpha=a;ctx.translate(p.x,p.y-p.h*.05);ctx.rotate(Math.sin(t*6)*.15);ctx.drawImage(im,-w/2,-w/2*im.height/im.width,w,w*im.height/im.width);ctx.restore();}
   burst('star',p,t-.6,{n:12,seed:14,col:'#ffd1f0',r1:p.w*.8,s0:10,s1:18});label('BONBON',p,'#ffb3e6',cl((t-.7)/1));}};
 case 'candyEnd':return {d:.6,draw(t){const p=T();burst('star',p,t,{n:10,seed:15,col:'#ffd1f0',r1:p.w*.7,s0:8,s1:16,life:.6});}};
 case 'explode':return {d:2.3,snd:'explode',draw(t){const b=B(),p=T(),u=t/2.3;flash('#fff6d0',.85*bell(cl((t-.75)/.5),.05,.3));dim(bell(u,.05,.9));ttl(u,C.gold,'il emporte une de tes cartes');
   flip('purple_aura',b.x,b.y,sz(b)*1.4,cl(t/.9),{a:.9});flip('gold_boom',b.x,b.y,sz(b)*2.6,cl((t-.7)/1.4));if((e.t||[]).length){flip('gold_boom',p.x,p.y,sz(p)*2.2,cl((t-.9)/1.3));shake(p.el,16,cl((t-.9)/1));}shake(b.el,14,cl((t-.7)/1));}};
 case 'heaven':return {d:2.0,snd:'heaven',draw(t){const b=B(),u=t/2;ctx.save();ctx.globalAlpha=.25*bell(u,.1,.8);ctx.globalCompositeOperation='difference';ctx.fillStyle='#fff';ctx.fillRect(0,0,G.w,G.h);ctx.restore();dim(bell(u,.1,.85));ttl(u,C.gold,'+1 tour d’attente sur tes techniques');
   flip('gold_rings',b.x,b.y,sz(b)*2.2,cl(t/1.4));Ts().forEach((p,j)=>{flip('clock',p.x,p.y-p.h*.1,sz(p)*.9,cl((t-.4-j*.12)/1.1));label('+1 TOUR',p,'#ffe08a',cl((t-.6-j*.1)/1.2));});}};
 case 'punch':return {d:1.9,snd:'punch',draw(t){const b=B(),p=T(),u=t/1.9;flash('#ffffff',bell(cl((t-.55)/.35),.05,.3));dim(bell(u,.05,.9));ttl(u,'#ffe25a','K.O. en un seul coup');
   if(b.el){const tt=cl((t-.15)/.4),back=cl((t-1.2)/.4);b.el.style.translate=`${((p.x-b.x)*.7*(eo(tt)-eo(back))).toFixed(1)}px ${((p.y-b.y)*.7*(eo(tt)-eo(back))).toFixed(1)}px`;shakeEls.add(b.el);}
   flip('white_burst',p.x,p.y,sz(p)*2.2,cl((t-.55)/1.1));flip('gold_hit',p.x,p.y,sz(p)*1.4,cl((t-.55)/.8));for(let i=0;i<14;i++){const R=rnd(i+20),a=R()*6.28,tt=cl((t-.55)/.7);if(tt>0&&tt<1)spr('speed_line_02',p.x+Math.cos(a)*p.w*(.6+tt),p.y+Math.sin(a)*p.w*(.6+tt),p.w*1.2,{rot:a,col:'#fff',a:1-tt});}
   shake(p.el,18,cl((t-.55)/1));label('ONE PUNCH',p,'#fff3a0',cl((t-.6)/1.1),-90);}};
 default:return null;}}

let run=null;
function stop(){run=null;for(const el of shakeEls){el.style.translate='';el.style.rotate='';}shakeEls.clear();if(cv&&cv.ctx)cv.ctx.clearRect(0,0,cv.c.width,cv.c.height);document.body.classList.remove('rbx-on');}
function frame(){if(!run)return;let alive=false;try{alive=run.intro?!!state.story?.battle&&!state.story.battle.result:storyAnimating&&storyImpact===run.imp;}catch{}
 const now=performance.now(),T=(now-run.t0)/1000;if(!alive||T>run.total+.05){stop();return;}requestAnimationFrame(frame);if(T<0)return;
  
 if(!run.intro&&!run.cur&&typeof combatHoldMs==='function'){const sh=combatHoldMs(run.imp,run.held);if(sh){run.held=(run.held||0)+sh;run.t0+=sh;combatExtendStory(sh);return;}}
 const L=layer();if(!L){stop();return;}if(!cv||cv.c!==L.c)cv={c:L.c,ctx:L.c.getContext('2d')};if(!run.m||now-run.m>250){measure(L);run.m=now;}
 ctx=cv.ctx;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,L.c.width,L.c.height);ctx.setTransform(DPR,0,0,DPR,0,0);
 let acc=0;for(const x of run.list){if(T<acc+x.d){const t=T-acc;if(x!==run.cur){for(const el of shakeEls){el.style.translate='';el.style.rotate='';}shakeEls.clear();run.cur=x;if(x.snd)playSnd(x.snd);document.body.classList.add('rbx-on');}try{x.draw(t);}catch(e){console.warn('[raid-boss-fx]',e);}return;}acc+=x.d;}}
function plan(evs){return (evs||[]).map(planOf).filter(Boolean);}
function start(evs,delayMs,opt={}){const list=plan(evs);if(!list.length)return 0;stop();preload([...new Set((evs||[]).map(e=>e.k))]);const total=list.reduce((n,x)=>n+x.d,0);run={list,total,t0:performance.now()+delayMs,imp:opt.imp,intro:!!opt.intro};requestAnimationFrame(frame);return total;}

if(typeof storyActDelay==='function'){const before=storyActDelay;storyActDelay=function(baseMs,callback){try{const imp=storyImpact,b=state.story?.battle;
  if(b?.mode==='raid'&&imp&&Array.isArray(imp.rb)&&imp.rb.length&&!(typeof reducedMotion==='function'&&reducedMotion())){const sp=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,lead=(typeof combatActLead==='function'?combatActLead(baseMs,imp):Math.max(600,baseMs*.85))/sp ;
   const total=start(imp.rb,lead,{imp});if(total>0)return before.call(this,(lead+total*1000+200)*sp,callback);}}catch(e){console.warn('[raid-boss-fx]',e);}return before.apply(this,arguments);};}

if(typeof positionStoryEffects==='function'){const pBefore=positionStoryEffects;positionStoryEffects=function(){const r=pBefore.apply(this,arguments);try{const b=state.story?.battle;if(b?.mode==='raid'){preload();const ev=globalThis.rbIntroEvents;if(ev&&!storyEntering&&!run){globalThis.rbIntroEvents=null;if(!(typeof reducedMotion==='function'&&reducedMotion()))start(ev,250,{intro:true});}}}catch{}return r;};}
document.addEventListener('click',e=>{if(e.target.closest?.('[data-raid-start],[data-raid],.story-raid'))preload();},true);
globalThis.raidBossFxPreview=(events,delay=0)=>start(events,delay,{intro:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"raid-boss-fx.js");}
if(!globalThis.__yuroSkip)try{(function(){if(typeof storyFighterHTML!=='function')return;const before=storyFighterHTML;
 const I={tech:'assets/ui/fiche/tech.webp',ctl:'assets/ui/fiche/cat-stunner.webp',atk:'assets/ui/fiche/atk.webp',spd:'assets/ui/fiche/spd.webp',hp:'assets/ui/fiche/hp.webp',burn:'assets/burn-icon.webp',up:'assets/types/arrow-up.webp',down:'assets/types/arrow-down.webp'};
 const tag=(cls,ico,b,s)=>`<span class="abx-tag ${cls}"><img src="${ico}" alt="" draggable="false"><span><b>${b}</b>${s?`<small>${s}</small>`:''}</span></span>`;
 const when=n=>n==null?'':n===0?'ce tour':n===1?'au prochain tour':'dans '+n+' tours';
 function bossHTML(u,b){const R=u.rb,info=typeof rbInfo==='function'?rbInfo(R.k):null;if(!info||!(u.hp>0))return '';const out=[],nx=rbNext(b,u);let sub=nx!=null?when(nx):'actif';
  if(R.k==='sukuna')sub=R.f+'/15 doigts · +'+R.f*5+' % ATK';else if(R.k==='blackgoku')sub=R.z?'+'+R.z*5+' % ATK':'+5 % ATK / 10 % PV perdus';else if(R.k==='daki')sub=((R.n||0)%3)+'/3 coups reçus';else if(R.k==='aizen'&&b.turn>=3)sub='régénère 50 % des dégâts';else if(R.k==='ichigo'&&b.turn>=2)sub='joue toujours en premier';else if(R.k==='tengen'||R.k==='ken')sub=(R.k==='ken'?20:10)+' % d’esquive';else if(['teach','asta','gyutaro','turbo'].includes(R.k))sub='début du combat';
  out.push(tag(nx===0||nx===1?'is-warn is-strong':'is-buff',I.tech,info[2],sub));return `<span class="abx-ub is-boss rbx-ub">${out.join('')}</span>`;}
 function playerHTML(u){const s=u.rbs;if(!s||!(u.hp>0))return '';const out=[];
  if(s.sl>0)out.push(tag('is-debuff is-strong',I.tech,'Technique supprimée',s.sl>1?'encore '+s.sl+' tours':'dernier tour'));
  if(s.po>0)out.push(tag('is-debuff is-strong',I.ctl,'Possédé',s.po>1?'encore '+s.po+' tours':'dernier tour'));
  if(s.fz)out.push(tag('is-debuff',I.ctl,'Gelé','ne joue pas ce tour'));if(s.it)out.push(tag('is-debuff',I.ctl,'Intimidé','ne joue pas ce tour'));
  if(s.ps>0)out.push(tag('is-debuff',I.hp,'Empoisonné','−'+s.ps+' PV / tour'));if(s.br)out.push(tag('is-debuff',I.burn,'Brûlure','−30 % PV au prochain tour'));
  if(s.cd>0)out.push(tag('is-debuff',I.atk,'Bonbon','ATK 50 · '+(s.cd>1?s.cd+' tours':'dernier tour')));if(s.sw)out.push(tag('is-debuff',I.spd,'Ralenti','−50 % VIT ce tour'));
  return out.length?`<span class="abx-ub rbx-ub">${out.slice(0,3).join('')}</span>`:'';}
 storyFighterHTML=function(unit,index,enemy,battle){let h=before.apply(this,arguments);try{const b=battle||state.story?.battle;if(!b||b.mode!=='raid'||b.result||!h||typeof rbInfo!=='function')return h;
   const add=enemy?(unit.rb?bossHTML(unit,b):''):playerHTML(unit);if(!add)return h;const k=h.lastIndexOf('</div>');return k>0?h.slice(0,k)+add+h.slice(k):h;}catch(e){console.warn('[raid-boss-fx] badges',e);return h;}};})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"raid-boss-fx.js");}
/* pk-frieren.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{const {clamp,ease,easeIn,easeIO,backOut,lerp,win,bump}=PK;
const FX=['system_buff_shield_strong_f1','deforsa_stance1_blackhole','chaos_exploration_core_07_black_lightning','system_hit_lightning_2','system_hit_lightning_02','system_hit_lightning_1','screen_fx_electricity_target_02_f','eff_3000281_atk_target_elec2','screen_fx_electricity_screen_02','singularity_transmitter_start_lightning_cross','deforsa_stance1_blackhole_b_loop','heidemarie_30093_eff_u3_attack_target_rock_f','ruchet_30036_attack_play2_dust','chizuru_1060_u1_attack_ready_smoke_f','bg_effect_break_glassbreak_f'];
const IMG='assets/pk/img/frieren/cut.webp',FD='assets/pk/img/frieren/mc_',TX='assets/pk/img/toji/',M=n=>FD+n+'.webp',X=n=>TX+n+'.webp';
const RINGS=['clock1','clock2_1','clock3','clock4','clock4_g','clock5','clock6','clock_add1','clock_add1g','clock_add2','clock_add2_g','zhs_clock2','zhs_clock2_g','clock_add3'];
const BOLT='assets/pk/img/frieren/bolts.webp',ROCK='assets/pk/img/frieren/rocks.webp',COL='assets/pk/img/frieren/col.webp',BEAM='assets/pk/img/frieren/beam.webp';
const IMGS=[IMG,BOLT,ROCK,COL,...['band','line','helix','swirl','wisp','elec','star','ring','pulse','ewave','burst','flare'].map(n=>'assets/pk/img/frieren/b_'+n+'.webp'),...RINGS.map(M),...['glow','streak','rings4','iring'].map(X)];
const END=5.4; 

try{if(typeof transformVoices==='object')delete transformVoices.blackhole;}catch{}
const TC=new Map();function tint(img,col){if(!img)return null;const key=img.src+col;let c=TC.get(key);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);TC.set(key,c);return c;}
const SOFT=new WeakMap();function soft(img,cols){if(!img||!img.width)return img;let c=SOFT.get(img);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='destination-in';const cw=c.width/cols;
 for(let k=0;k<cols;k++){const h=g.createLinearGradient(k*cw,0,(k+1)*cw,0);h.addColorStop(0,'rgba(0,0,0,0)');h.addColorStop(.2,'#000');h.addColorStop(.8,'#000');h.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=h;g.fillRect(k*cw,0,cw,c.height);}
 const v=g.createLinearGradient(0,0,0,c.height);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(.28,'#000');v.addColorStop(.9,'#000');v.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=v;g.fillRect(0,0,c.width,c.height);SOFT.set(img,c);return c;}
function spr(g,img,o){if(!img||!(o.a>0))return;const cols=o.cols||1,rows=o.rows||1,i=Math.max(0,Math.min(cols*rows-1,o.i|0)),sw=img.width/cols,sh=img.height/rows;g.save();g.globalAlpha=Math.min(1,o.a);g.globalCompositeOperation=o.comp||'lighter';g.translate(o.x,o.y);if(o.rot)g.rotate(o.rot);g.drawImage(img,(i%cols)*sw,Math.floor(i/cols)*sh,sw,sh,-o.w/2,-o.h/2,o.w,o.h);g.restore();}
if(!document.getElementById('pk-frieren-css')){const s=document.createElement('style');s.id='pk-frieren-css';s.textContent='body.pk-on-blackhole #fbhLayer,body.pk-on-blackhole .fbh-layer,body.pk-on-blackhole .tf-stage,body.pk-on-blackhole .tf-canvas{display:none!important}html body.pk-on-blackhole .story-fighter.uses-blackhole:not(#_a)>button{animation:none!important}body.pk-on-blackhole .fbh-shake{animation:none!important}';document.head.append(s);}

const CIRCLE=[['clock4',1,.25,0],['clock_add1',.86,-.4,.06],['clock3',1.14,.6,.12],['zhs_clock2',.62,.8,.18],['clock5',1.3,-.18,.22],['clock6',.74,-1,.26],['clock2_1',.44,1.4,.3],['clock1',.26,-2,.34]];
const MINI=[['clock4',1,.9,0],['clock_add1',.8,-1.4,.04],['clock6',.62,2,.08],['clock1',.32,-3,.1]];
function circle(G,im,list,x,y,R,t,t0,a0,col,glow){const q0=t-t0;if(q0<0||a0<=0)return;
 list.forEach(([n,sz,sp,dl],i)=>{const q=q0-dl;if(q<0)return;const p=backOut(q/.4),a=Math.min(1,q/.15)*a0,s=R*2*sz*p,rot=q0*sp+(1-ease(q/.4))*2.5*(i%2?-1:1);
  if(im[M(n+'_g')])spr(G,tint(im[M(n+'_g')],glow),{x,y,w:s*1.04,h:s*1.04,rot,a:a*.8});spr(G,tint(im[M(n)],col),{x,y,w:s*1.02,h:s*1.02,rot,a:a*.55});spr(G,im[M(n)],{x,y,w:s,h:s,rot,a});});}

function pillars(g,G,im,C,S,Hh,t,t0,t1,col){[-.9,-.35,.2,.75,1.25].forEach((o,n)=>{const a=bump(t,t0+n*.07,t0+n*.07+.15,t1,t1+.5)*(.75+.25*Math.sin(t*9+n));if(a<=0)return;const x=C.x+o*C.w*.9,hh=Hh*1.1,w=(n%2?24:40)*S*(1+.3*Math.sin(t*5+n));
 spr(g,tint(im[X('streak')],col),{x,y:hh/2,w:hh,h:w*2.6,rot:Math.PI/2,a:a*.5});spr(G,im[X('streak')],{x,y:hh/2,w:hh,h:w,rot:Math.PI/2,a:a*.5});});}

const BX=n=>'assets/pk/img/frieren/b_'+n+'.webp',BN=['band','line','helix','swirl','wisp','elec','star','ring','pulse','ewave','burst','flare'];
function aura(Gb,G,im,C,S,t,t0,t1){const a=bump(t,t0,t0+.25,t1,t1+.4);if(a<=0)return;const q=t-t0,gx=C.x,gy=C.bottom-8*S,R=C.w*.9;
 
 spr(Gb,tint(im[X('glow')],'#8e5cff'),{x:gx,y:C.y,w:C.w*2.6,h:C.h*1.9,a:a*.45});
 
 [[1,2.2,'#b48cff',.9],[.7,-3.2,'#ffffff',.55]].forEach(([s,sp,c,al])=>{Gb.save();Gb.translate(gx,gy);Gb.scale(1,.3);spr(Gb,tint(im[BX('swirl')],c),{x:0,y:0,w:R*2.6*s*(.6+.4*ease(Math.min(1,q/.4))),h:R*2.6*s*(.6+.4*ease(Math.min(1,q/.4))),rot:q*sp,a:a*al});Gb.restore();});
 
  const W0=im[BX('wisp')],W=W0&&soft(W0,4);if(W)for(let i=0;i<7;i++){const o=(i/6-.5)*1.25,fi=(Math.floor(q*14)+i*3)%4,hh=C.h*1.15*(1.15+.25*Math.sin(i*2.1+q*3)),x=gx+o*C.w,y=C.bottom-hh/2+6*S,ww=C.w*.7*(1-.3*Math.abs(o));
  spr(Gb,soft(tint(W0,i%2?'#c9a6ff':'#8a5cff'),4),{x,y,w:ww,h:hh,a:a,cols:4,rows:1,i:fi});spr(Gb,W,{x,y:y+hh*.08,w:ww*.6,h:hh*.85,a:a*.75,cols:4,rows:1,i:(fi+2)%4});}
 
 const E=im[BX('elec')];if(E)for(let i=0;i<5;i++){const k2=Math.floor(q*16)+i*7,ph=(k2*.618)%1,side=i%2?1:-1,x=gx+side*C.w*(.42+.12*ph),y=C.top+C.h*((k2*.37)%1);
  spr(G,tint(E,'#d2b4ff'),{x,y,w:90*S,h:90*S,rot:k2,a:a*.95,cols:4,rows:4,i:k2%16});}
 
 const P=im[BX('pulse')];[0,.45,.9].forEach(d=>{const u=q-d;if(u<0||u>.5)return;Gb.save();Gb.translate(gx,gy);Gb.scale(1,.32);spr(Gb,tint(P,'#e3d2ff'),{x:0,y:0,w:R*(1.2+2.4*ease(u/.5)),h:R*(1.2+2.4*ease(u/.5)),a:a*(1-u/.5),cols:4,rows:1,i:Math.min(3,Math.floor(u*8))});Gb.restore();});
 
 for(let i=0;i<30;i++){const ph=(i*.6180339)%1,u=((q*.9+ph)%1),an=i*2.39996,d=(1-ease(u))*C.h*1.1+12*S,x=gx+Math.cos(an)*d,y=C.y+Math.sin(an)*d*.7,sz=(4+(i%3)*3)*S,aa=a*Math.sin(u*Math.PI);
  if(aa>0){spr(Math.sin(an)<0?Gb:G,tint(im[X('glow')],i%3?'#cdb4ff':'#ffffff'),{x,y,w:sz*3.4,h:sz*3.4,a:aa*.8});}}
 
 if(q<.5)spr(Gb,tint(im[BX('star')],'#e6d6ff'),{x:gx,y:C.y,w:C.h*1.6*(.5+ease(q/.5)),h:C.h*1.6*(.5+ease(q/.5)),rot:q,a:a*(1-q/.5)});}

function shield(k,C,S,t0,col){k.fx('F','system_buff_shield_strong_f1',{t0:t0-.05,x:C.x,y:C.top+C.h*.25,size:C.h*1.05,rot:90,speed:1,tint:[.35,.7,1],alpha:.9});
 k.flash(t0,.22,'#9fdcff',.28);}

const ZI=[1,5,6,7,8,9,3,2];
function zaps(k,t,g){const G=k.f2,im=k.img[BOLT];if(!im||!g.z)return;g.z.forEach((z,n)=>{const q=t-z.t0;if(q<0||q>z.dur)return;const a=Math.pow(1-q/z.dur,.6),ang=Math.atan2(z.b.y-z.a.y,z.b.x-z.a.x),d=Math.hypot(z.b.x-z.a.x,z.b.y-z.a.y),x=(z.a.x+z.b.x)/2,y=(z.a.y+z.b.y)/2;
 const i=ZI[(n*3+Math.floor(q/.05))%ZI.length],o={x,y,w:d*1.08,h:z.th*1.4,rot:ang,rows:11,cols:1,i};
 spr(G,tint(im,z.glow||'#9a5cff'),{...o,h:z.th*3.6,a:a*.6});spr(G,tint(im,z.col||'#d9b8ff'),{...o,h:z.th*2.1,a:a*.9});spr(G,im,{...o,a});
 spr(G,tint(k.img[X('glow')],'#b98cff'),{x:z.b.x,y:z.b.y,w:z.th*3,h:z.th*3,a:a*.7});});}

function ward(k,t,t0){const el=(k.C&&k.C.el||{}).parentElement;if(!el)return;const f=t>=t0;el.classList.toggle('fw-hold',!f);el.classList.toggle('fw-form',f);}



const RLIST=[COL,X('glow'),X('streak'),X('rings4'),...['band','line','helix','ewave','ring','star','burst','elec'].map(BX),...CIRCLE.map(c=>M(c[0])),...CIRCLE.map(c=>c[0]+'_g').filter(n=>RINGS.includes(n)).map(M)];
let RI=null,RP=null;
function rload(){if(RP)return RP;RP=Promise.all(RLIST.map(src=>new Promise(ok=>{const i=new Image();i.decoding='async';i.onload=()=>ok([src,i]);i.onerror=()=>ok([src,null]);i.src=src;}))).then(a=>{const o={};a.forEach(([s,i])=>{if(i)o[s]=i;});RI=o;return o;});return RP;}
const RB=.55,RE=1.6;
function rplay(layerEl,fromEl,toEl,k,few){const im=RI;if(!im||!layerEl)return 0;const ab=(fromEl.querySelector('button')||fromEl).getBoundingClientRect(),tbtn=toEl.querySelector('button')||toEl,tb=tbtn.getBoundingClientRect();
 const C={x:ab.left+ab.width/2,y:ab.top+ab.height/2,w:ab.width,h:ab.height,top:ab.top,bottom:ab.bottom},f={x:tb.left+tb.width/2,y:tb.top+tb.height/2,w:tb.width,h:tb.height},S=C.w/150;
 const W=innerWidth,H=innerHeight,dpr=Math.min(1.25,devicePixelRatio||1),cv=document.createElement('canvas');cv.className='fbh-canvas';cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.cssText=`position:absolute;left:0;top:0;width:${W}px;height:${H}px`;layerEl.append(cv);const G=cv.getContext('2d');
 const O={x:C.x,y:C.top+C.h*.12},ang=Math.atan2(f.y-O.y,f.x-O.x),Cc={x:O.x+Math.cos(ang)*95*S,y:O.y+Math.sin(ang)*95*S},L=Math.hypot(f.x-Cc.x,f.y-Cc.y)+30*S,bl=RE-.35-RB,np=few?10:22;
 const t0=performance.now();let filt=false;
 function frame(now){const t=(now-t0)/1000/k;G.setTransform(dpr,0,0,dpr,0,0);G.clearRect(0,0,W,H);
  if(t>RE+.05||!cv.isConnected){cv.remove();if(filt)tbtn.style.filter='';return;}requestAnimationFrame(frame);
  
  const ha=bump(t,0,.2,RE-.45,RE);if(ha>0)spr(G,tint(im[X('glow')],'#8e5cff'),{x:C.x,y:C.y,w:C.w*2.8,h:C.h*2,a:ha*.28});
  const cq=t-(RB-.55),bq=t-RB,cA=Math.min(1,Math.max(0,cq)/.15)*(1-win(t,RE-.55,RE-.3)),pre=win(cq,0,.55);
  const along=fn=>{G.save();G.translate(Cc.x,Cc.y);G.rotate(ang);fn();G.restore();};
  if(cq>=0&&cA>0){const cR=(62+22*easeIO(pre))*S*(1+.08*bump(t,RB-.06,RB,RB+.02,RB+.15));
   G.save();G.translate(Cc.x,Cc.y);G.rotate(ang);G.scale(.36,1);G.rotate(-ang);circle(G,im,CIRCLE,0,0,cR,t,RB-.55,cA,'#ffffff','#b48cff');G.restore();
   if(bq<0){for(let i=0;i<np;i++){const u=((cq*1.6+i*.137)%1),an=i*2.4,d=(1-ease(u))*170*S;spr(G,tint(im[X('glow')],i%2?'#d6c2ff':'#fff'),{x:Cc.x+Math.cos(an)*d,y:Cc.y+Math.sin(an)*d,w:14*S,h:14*S,a:Math.sin(u*Math.PI)});}
    spr(G,tint(im[X('glow')],'#c9b0ff'),{x:Cc.x,y:Cc.y,w:(50+90*pre)*S,h:(50+90*pre)*S,a:.25+.35*pre});spr(G,tint(im[BX('star')],'#d9c2ff'),{x:Cc.x,y:Cc.y,w:(80+160*pre)*S,h:(80+160*pre)*S,rot:t*2,a:pre*.6});}}
  if(bq>=0&&bq<bl){const on=easeIO(win(bq,0,.07)),off=1-easeIn(win(bq,bl-.3,bl)),bw=on*off,Lb=L*Math.min(1,bq/.06),w0=(30+5*Math.sin(t*57))*S*bw;
   along(()=>{const sk=im[X('streak')],bd=im[BX('band')],ln=im[BX('line')],hx=im[BX('helix')],ew=im[BX('ewave')];
    spr(G,tint(sk,'#6a2dff'),{x:Lb/2,y:0,w:Lb*1.25,h:w0*4.6,a:.35*bw});
    if(bd){const fl=Math.floor(t*20)%2;G.save();G.translate(Lb/2,0);if(fl)G.scale(1,-1);spr(G,tint(bd,'#9a6bff'),{x:0,y:0,w:Lb,h:w0*2.6,a:.7*bw});G.restore();}
    const cm=im[COL];if(cm){spr(G,tint(cm,'#000'),{x:Lb/2,y:0,w:w0*1.5,h:Lb,rot:-Math.PI/2,a:.55*bw,comp:'source-over'});spr(G,tint(cm,'#b996ff'),{x:Lb/2,y:0,w:w0*1.25,h:Lb,rot:-Math.PI/2,a:.8*bw});spr(G,cm,{x:Lb/2,y:0,w:w0*.7,h:Lb,rot:-Math.PI/2,a:bw,comp:'source-over'});}
    if(ln)spr(G,tint(ln,'#efe6ff'),{x:Lb/2,y:0,w:Lb,h:w0*.9,a:bw*.7});
    if(hx){const seg=w0*3.2,o2=(t*1600*S)%seg;for(let d=-seg+o2;d<Lb;d+=seg){if(d+seg<0)continue;spr(G,tint(hx,'#c7a6ff'),{x:d+seg/2,y:0,w:w0*2.8,h:seg,rot:Math.PI/2,a:.75*bw});}}
    if(ew)spr(G,tint(ew,'#a77bff'),{x:Lb/2,y:0,w:w0*2.2,h:Lb,rot:Math.PI/2,a:.35*bw,cols:1,rows:4,i:Math.floor(t*24)%4});
    for(let n=0;n<6;n++){const u=((bq*1.8+n/6)%1),x=Lb*u,rr=w0*(1.3+.5*(1-u));G.save();G.translate(x,0);G.scale(.3,1);spr(G,tint(im[BX('ring')],'#d9c2ff'),{x:0,y:0,w:rr*2.6,h:rr*2.6,a:bw*(1-u*.6)*.8});G.restore();}
    spr(G,tint(im[X('glow')],'#c7a6ff'),{x:0,y:0,w:w0*3,h:w0*3,a:.6*bw});spr(G,tint(im[BX('star')],'#d9c2ff'),{x:0,y:0,w:w0*4,h:w0*4,rot:t*3,a:.55*bw});});
   const ix=f.x,iy=f.y;spr(G,tint(im[X('glow')],'#b996ff'),{x:ix,y:iy,w:150*S*bw,h:150*S*bw,a:.6});spr(G,tint(im[BX('burst')],'#b48cff'),{x:ix,y:iy,w:(220+20*Math.sin(t*40))*S*bw,h:(220+20*Math.sin(t*40))*S*bw,rot:t*5,a:.6*bw});
   spr(G,tint(im[BX('star')],'#e6d6ff'),{x:ix,y:iy,w:300*S*bw,h:300*S*bw,rot:-t*2,a:.4*bw});
   const E=im[BX('elec')];if(E&&!few)for(let i=0;i<4;i++){const k2=Math.floor(t*18)+i*5;spr(G,tint(E,'#d9c2ff'),{x:ix+Math.cos(k2)*f.w*.45,y:iy+Math.sin(k2*1.3)*f.h*.4,w:110*S,h:110*S,rot:k2,a:bw,cols:4,rows:4,i:k2%16});}
   [0,.35].forEach(d=>{const u=bq-d;if(u<0||u>.45)return;const ri=Math.floor(u*9);if(ri<4)spr(G,tint(im[X('rings4')],'#f0e6ff'),{x:ix,y:iy,w:520*S,h:520*S,rot:ang+Math.PI/2,a:1-ri/5,cols:4,rows:1,i:ri});});}
  
  const gb=bump(t,RB+.04,RB+.1,RE-.5,RE-.15);if(gb>0){filt=true;tbtn.style.filter=`grayscale(${gb.toFixed(2)}) contrast(${(1+2*gb).toFixed(2)}) brightness(${(1+.6*gb).toFixed(2)})`;}else if(filt){filt=false;tbtn.style.filter='';}}
 requestAnimationFrame(frame);return RB+.06;}
window.FRIEREN_REFLECT={load:rload,ready:()=>!!RI,play:rplay};
const CUT={bh:['','BLACK HOLE','TROU NOIR · ÉCLAIRS']},V=()=>'bh';
PK.define({who:c=>typeof isFrierenBHName==='function'&&isFrierenBHName(c,c),action:'blackhole',glDpr:.65,cls:'uses-blackhole',btn:'.blackhole-skill',total:END,fx:FX,sfx:'assets/pk/frieren-sfx.mp3',images:IMGS,
 setup(k){const S=k.S,C=k.C0,F=k.F0,ti=F[k.ti]?k.ti:0,f=F[ti];const v=V();
  const g={v,f,ti,P:{x:f.x,y:f.y},z:[]};this._g=g;
  k.cutin({t0:.05,dur:1.15,col:'#b9a2ff',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,imgs:[{src:IMG,pos:'32% 24%',z:1.25},{src:IMG,pos:'62% 50%',z:1.6}],jp:CUT[v][0],title:CUT[v][1],sub:CUT[v][2]});
  this['s_'+v](k,g,S,C,f);},
 
 s_bh(k,g,S,C,f){
Object.assign(g,{circ:1.3,open:2.2,storm:2.5,pull:3.0,implode:3.9,beam:99,shield:4.35});
  g.H={x:C.x,y:C.top+C.h*.1};g.R=95*S;g.B={x:f.x,y:f.y-f.h*.08};const B=g.B,Pu=[.85,.45,1],Pu2=[.7,.35,1];
  g.rocks=[];for(let i=0;i<34;i++){const far=i%3===0;g.rocks.push({a0:k.rnd()*Math.PI*2,r0:(far?290+k.rnd()*160:130+k.rnd()*160)*S,sp:(far?.6+k.rnd()*.5:1+k.rnd()*.9),sz:(far?20+k.rnd()*22:30+k.rnd()*40)*S,spin:(k.rnd()-.5)*6,i:i%9,d:i*.025});}
  const sh=t=>1-easeIn(win(t,g.implode-.15,g.implode)),grow=(t,a,b)=>lerp(a,b,backOut((t-g.open)/.5));
  k.fx('H','deforsa_stance1_blackhole_b_loop',{t0:g.open,t1:g.implode,loop:true,x:B.x,y:B.y,size:t=>grow(t,40,330)*S*sh(t),tint:[.4,.22,.6],fi:.1});
  k.fx('F','deforsa_stance1_blackhole',{anim:'loop',t0:g.open,t1:g.implode,loop:true,x:B.x,y:B.y,size:t=>grow(t,30,250)*S*sh(t)*(1+.04*Math.sin(t*12)),fi:.1});
  k.fx('F','deforsa_stance1_blackhole',{anim:'end',t0:g.implode-.04,x:B.x,y:B.y,size:280*S});
  k.fx('F','chaos_exploration_core_07_black_lightning',{t0:g.storm,t1:g.implode,x:B.x,y:B.y,size:360*S,speed:1.4,fi:.2,fo:.1});
  
  let tt=g.storm;for(let i=0;i<18;i++){const t0=tt;tt+=lerp(.15,.06,i/17);const a=k.rnd()*Math.PI*2,r=(40+k.rnd()*90)*S,nm=['system_hit_lightning_02','eff_3000281_atk_target_elec2','screen_fx_electricity_target_02_f','system_hit_lightning_1'][i%4];
   k.fx('G',nm,{t0,x:B.x+Math.cos(a)*r,y:B.y+Math.sin(a)*r*.7,size:(260+k.rnd()*200)*S,rot:-a*180/Math.PI,speed:1.2,tint:i%2?Pu:Pu2});if(i%4===0)k.flash(t0,.06,'#b06bff',.16);k.shake(t0,.1,3);}
  
  k.F0.filter((e,i)=>i!==g.ti).concat([{x:B.x-160*S,y:B.y+190*S},{x:B.x+170*S,y:B.y+180*S}]).forEach((e,i)=>{const a=Math.atan2(e.y-B.y,e.x-B.x),d=Math.hypot(e.x-B.x,e.y-B.y);
   g.z.push({t0:g.storm+.25+i*.26,dur:.3,a:B,b:{x:e.x,y:e.y},th:30*S});g.z.push({t0:g.storm+.36+i*.26,dur:.22,a:B,b:{x:e.x+(k.rnd()-.5)*40*S,y:e.y+(k.rnd()-.5)*40*S},th:20*S});});
  k.fx('F','singularity_transmitter_start_lightning_cross',{anim:'purple',t0:g.storm-.4,x:B.x,y:B.y,size:520*S,speed:1.1});
  k.fx('G','screen_fx_electricity_screen_02',{t0:g.pull+.2,x:k.W/2,y:k.H/2,size:k.W*1.1,speed:.9,tint:Pu,alpha:.5});
  k.fx('F','heidemarie_30093_eff_u3_attack_target_rock_f',{t0:g.pull-1.0,x:B.x,y:B.y+30*S,size:380*S,speed:1,tint:[.75,.6,.95]});
  k.fx('F','heidemarie_30093_eff_u3_attack_target_rock_f',{t0:g.pull-.6,x:B.x,y:B.y+20*S,size:320*S,speed:1.2,tint:[.65,.5,.9],flip:true});
  
  k.fx('F','system_hit_lightning_2',{t0:g.implode+.04,x:B.x,y:B.y,size:380*S,speed:.9,tint:[.75,.4,1],alpha:.85});
  
  [[-.12,-.55,.05,.8],[.55,-.15,.35,.65],[-.6,.2,.7,.7],[.35,.45,1.05,.6],[-.3,-.1,1.4,.75]].forEach(([ox,oy,d,sz])=>k.fx('F','singularity_transmitter_start_lightning_cross',{anim:'purple',t0:g.beam-.15+d,x:f.x+ox*f.w*1.6,y:f.y+oy*f.h,size:420*S*sz,speed:.8}));
  
  k.fx('F','system_hit_lightning_2',{t0:g.beam+.02,x:f.x,y:f.y+f.h*.2,size:420*S,speed:.9,tint:[.75,.4,1],alpha:.85});
  k.fx('F','bg_effect_break_glassbreak_f',{t0:g.beam+.05,x:f.x,y:f.y,size:420*S,speed:.8,tint:[.9,.85,1]});
  k.fx('F','ruchet_30036_attack_play2_dust',{t0:g.beam+.1,x:f.x,y:f.bottom,size:440*S,speed:.85,alpha:.85,tint:[.8,.72,.95]});
  k.fx('F','chizuru_1060_u1_attack_ready_smoke_f',{t0:g.beam+.5,x:f.x,y:f.y,size:320*S,speed:.9,alpha:.45,tint:[.45,.35,.6]});
  k.flash(g.open,.2,'#12001f',.4);k.shake(g.open,.4,6);k.shake(g.pull,g.implode-g.pull,3);k.flash(g.implode+.04,.15,'#e8d8ff',.25);k.shake(g.implode+.04,.25,8);
  k.flash(g.beam,.12,'#ffffff',.55);k.invert(g.beam+.02,.08);k.shake(g.beam,.9,18);
  shield(k,C,S,g.shield);},
 
 frame(k,t){const g=this._g;if(t>.9&&t<END-.05)k.top();ward(k,t,g.shield);this['f_'+g.v](k,t,g);zaps(k,t,g);},
 hole(G,im,x,y,rr,op,t,sy){if(op<=0)return;const fire=tint(im[X('iring')],'#ff8a34');
  const sk=im[X('streak')];if(sk){const fl=.85+.15*Math.sin(t*23);spr(G,tint(sk,'#ff3d1a'),{x,y,w:rr*12*fl,h:rr*.9*sy,a:op*.55});spr(G,tint(sk,'#ff9a3a'),{x,y,w:rr*9,h:rr*.42*sy,a:op*.85});spr(G,sk,{x,y,w:rr*6,h:rr*.16*sy,a:op});}
  spr(G,tint(im[X('glow')],'#ff6a1a'),{x,y,w:rr*3.4,h:rr*3.4*sy,a:op*.28});
  spr(G,fire,{x,y,w:rr*4.4,h:rr*1.25*sy,rot:-.2,a:op*(.75+.2*Math.sin(t*17))});spr(G,fire,{x,y,w:rr*2.3,h:rr*2.3*sy,rot:t*4,a:op*.8});
  G.save();G.globalCompositeOperation='source-over';G.translate(x,y);G.scale(1,sy);const gr=G.createRadialGradient(0,0,0,0,0,rr*.95);gr.addColorStop(0,'#000');gr.addColorStop(.8,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');G.globalAlpha=op;G.fillStyle=gr;G.beginPath();G.arc(0,0,rr*.95,0,7);G.fill();G.restore();
  spr(G,tint(im[X('iring')],'#ffd2a0'),{x,y,w:rr*2.05,h:rr*2.05*sy,rot:-t*6,a:op*.55});},
 f_bh(k,t,g){const S=k.S,C=k.C,G=k.f2,Gb=k.b2,W=k.W,Hh=k.H,im=k.img,{H,R,f,B}=g;
  k.gFilter('hue-rotate(48deg) saturate(1.35) brightness(1.1)');
  const nt=bump(t,1,1.4,g.implode+.3,END-.2);if(nt>0){Gb.fillStyle=`rgba(10,4,22,${(.66*nt).toFixed(3)})`;Gb.fillRect(0,0,W,Hh);}
  aura(Gb,G,im,C,S,t,1.0,g.open+.3);
  const mv=easeIO(win(t,g.open-.35,g.open)),cx=lerp(H.x,B.x,mv),cy=lerp(H.y,B.y,mv),cR=R*(1+.35*mv)*(1-.6*easeIn(win(t,g.implode-.3,g.implode)));
  circle(G,im,CIRCLE,cx,cy,cR,t,g.circ,1-win(t,g.implode,g.implode+.15),'#c7a6ff','#9b6bff');
  const op=backOut(win(t,g.open,g.open+.4))*(1-easeIn(win(t,g.implode-.15,g.implode)));this.hole(G,im,B.x,B.y,46*S*op*(1+.05*Math.sin(t*14)),Math.min(1,op),t,1);
  [0,.25,.5,.75].forEach((d,n)=>{const q=t-g.pull-d;if(q<0||q>.6||t>g.implode)return;const u=easeIn(q/.6);spr(G,tint(im[M(n%2?'clock3':'clock5')],'#d6c2ff'),{x:B.x,y:B.y,w:lerp(520,70,u)*S,h:lerp(520,70,u)*S,rot:q*4,a:(1-u)*.7});});
  const iq=t-g.implode-.04;if(iq>=0&&iq<.4){spr(G,tint(im[X('glow')],'#d9c0ff'),{x:B.x,y:B.y,w:lerp(80,340,ease(iq/.12))*S,h:lerp(80,340,ease(iq/.12))*S,a:.8*(1-iq/.4)});const ri=Math.floor(iq*14);if(ri<4)spr(G,tint(im[X('rings4')],'#e0c8ff'),{x:B.x,y:B.y,w:460*S,h:460*S,rot:Math.PI/2,a:1-ri/5,cols:4,rows:1,i:ri});}
  
  const rk=im[ROCK];if(rk)g.rocks.forEach(r=>{const q=t-g.open-.15-r.d;if(q<0||t>g.implode+.05)return;const pull=easeIn(win(t,g.pull-.3,g.implode)),rr=r.r0*lerp(1,.12,pull)*(1-.25*Math.exp(-q*3)),an=r.a0+r.sp*(q*1.6+pull*pull*7),
   x=B.x+Math.cos(an)*rr,y=B.y+Math.sin(an)*rr*.5-(1-pull)*12*S,s=r.sz*(1-.6*pull)*(.85+.15*Math.sin(an)),a=Math.min(1,q/.3)*(1-win(t,g.implode-.12,g.implode+.05));
   const o={x,y,w:s*2,h:s,rot:q*r.spin,cols:9,rows:1,i:r.i},bk=Math.sin(an)<0,L=bk?Gb:G;if(pull>.25){const tr=Math.min(1,pull*1.4);spr(L,tint(im[X('streak')],'#ffb27a'),{x:x-Math.cos(an+Math.PI/2)*s*.9,y:y-Math.sin(an+Math.PI/2)*s*.45,w:s*2.6*tr,h:s*.5,rot:an+Math.PI/2,a:a*.35*tr});}spr(L,rk,{...o,a:a*(bk?.75:1),comp:'source-over'});spr(L,tint(rk,'#8a4dff'),{...o,a:a*.16});spr(L,tint(rk,'#ff8a3a'),{...o,a:a*.18*(1-pull)});});
  
  
  {const O={x:C.x,y:C.top+C.h*.12},ang=Math.atan2(f.y-O.y,f.x-O.x),Cc={x:O.x+Math.cos(ang)*95*S,y:O.y+Math.sin(ang)*95*S},L=Math.hypot(f.x-Cc.x,f.y-Cc.y)+30*S;
   const cq=t-(g.beam-.55),bq=t-g.beam,bl=END-.35-g.beam,cA=Math.min(1,Math.max(0,cq)/.15)*(1-win(t,END-.55,END-.3)),pre=win(cq,0,.55);
   const along=(d,fn)=>{G.save();G.translate(Cc.x,Cc.y);G.rotate(ang);fn(d);G.restore();};
   if(cq>=0&&cA>0){const cR=(62+22*easeIO(pre))*S*(1+.08*bump(t,g.beam-.06,g.beam,g.beam+.02,g.beam+.15));
    G.save();G.translate(Cc.x,Cc.y);G.rotate(ang);G.scale(.36,1);G.rotate(-ang);circle(G,im,CIRCLE,0,0,cR,t,g.beam-.55,cA,'#ffffff','#b48cff');G.restore();
    if(bq<0){for(let i=0;i<22;i++){const u=((cq*1.6+i*.137)%1),an=i*2.4,d=(1-ease(u))*170*S;spr(G,tint(im[X('glow')],i%2?'#d6c2ff':'#fff'),{x:Cc.x+Math.cos(an)*d,y:Cc.y+Math.sin(an)*d,w:14*S,h:14*S,a:Math.sin(u*Math.PI)});}
     spr(G,im[X('glow')],{x:Cc.x,y:Cc.y,w:(60+140*pre)*S,h:(60+140*pre)*S,a:.4+.6*pre});spr(G,tint(im[BX('star')],'#e6d6ff'),{x:Cc.x,y:Cc.y,w:(80+200*pre)*S,h:(80+200*pre)*S,rot:t*2,a:pre*.9});}}
   if(bq>=0&&bq<bl){const on=easeIO(win(bq,0,.07)),off=1-easeIn(win(bq,bl-.3,bl)),bw=on*off,Lb=L*Math.min(1,bq/.06),w0=(30+5*Math.sin(t*57))*S*bw;
    

    {const cv=G.canvas,oc=(this._oc||(this._oc=document.createElement('canvas')));if(oc.width!==cv.width||oc.height!==cv.height){oc.width=cv.width;oc.height=cv.height;}const Q=oc.getContext('2d');Q.setTransform(1,0,0,1,0,0);Q.clearRect(0,0,oc.width,oc.height);Q.setTransform(G.getTransform());
    Q.save();Q.translate(Cc.x,Cc.y);Q.rotate(ang);(()=>{const sk=im[X('streak')],bd=im[BX('band')],ln=im[BX('line')],hx=im[BX('helix')],ew=im[BX('ewave')];
     spr(Q,tint(sk,'#6a2dff'),{x:Lb/2,y:0,w:Lb*1.25,h:w0*4.6,a:.35*bw});
     if(bd){const fl=Math.floor(t*20)%2;Q.save();Q.translate(Lb/2,0);if(fl)Q.scale(1,-1);spr(Q,tint(bd,'#9a6bff'),{x:0,y:0,w:Lb,h:w0*2.6,rot:0,a:.7*bw,comp:'lighter'});Q.restore();}
     
     const cm=im[COL];if(cm){spr(Q,tint(cm,'#000'),{x:Lb/2,y:0,w:w0*1.5,h:Lb,rot:-Math.PI/2,a:.55*bw,comp:'source-over'});spr(Q,tint(cm,'#b996ff'),{x:Lb/2,y:0,w:w0*1.25,h:Lb,rot:-Math.PI/2,a:.8*bw});spr(Q,cm,{x:Lb/2,y:0,w:w0*.7,h:Lb,rot:-Math.PI/2,a:bw,comp:'source-over'});}
     if(ln)spr(Q,tint(ln,'#efe6ff'),{x:Lb/2,y:0,w:Lb,h:w0*.9,a:bw*.7});
     
     if(hx){const seg=w0*3.2,off2=(t*1600*S)%seg;for(let d=-seg+off2;d<Lb;d+=seg){if(d+seg<0)continue;spr(Q,tint(hx,'#c7a6ff'),{x:d+seg/2,y:0,w:w0*2.8,h:seg,rot:Math.PI/2,a:.75*bw});}}
     if(ew)spr(Q,tint(ew,'#a77bff'),{x:Lb/2,y:0,w:w0*2.2,h:Lb,rot:Math.PI/2,a:.35*bw,cols:1,rows:4,i:Math.floor(t*24)%4});
     
     for(let n=0;n<6;n++){const u=((bq*1.8+n/6)%1),x=Lb*u,rr=w0*(1.3+.5*(1-u));Q.save();Q.translate(x,0);Q.scale(.3,1);spr(Q,tint(im[BX('ring')],'#d9c2ff'),{x:0,y:0,w:rr*2.6,h:rr*2.6,a:bw*(1-u*.6)*.8});Q.restore();}
     
     spr(Q,tint(im[X('glow')],'#c7a6ff'),{x:0,y:0,w:w0*3,h:w0*3,a:.6*bw});spr(Q,tint(im[BX('star')],'#d9c2ff'),{x:0,y:0,w:w0*4,h:w0*4,rot:t*3,a:.55*bw});})();
     const fe=Math.max(20*S,Math.min(110*S,Lb*.35)),gr=Q.createLinearGradient(Lb-fe,0,Lb+4*S,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');Q.globalCompositeOperation='destination-out';Q.fillStyle=gr;Q.fillRect(Lb-fe,-w0*4,fe+w0*4,w0*8);Q.globalCompositeOperation='source-over';Q.restore();
     G.save();G.setTransform(1,0,0,1,0,0);G.drawImage(oc,0,0);G.restore();}
    
    const ix=f.x,iy=f.y;spr(G,tint(im[X('glow')],'#b996ff'),{x:ix,y:iy,w:150*S*bw,h:150*S*bw,a:.6});spr(G,tint(im[BX('burst')],'#b48cff'),{x:ix,y:iy,w:(220+20*Math.sin(t*40))*S*bw,h:(220+20*Math.sin(t*40))*S*bw,rot:t*5,a:.6*bw});
    spr(G,tint(im[BX('star')],'#e6d6ff'),{x:ix,y:iy,w:300*S*bw,h:300*S*bw,rot:-t*2,a:.4*bw});
    const E=im[BX('elec')];if(E)for(let i=0;i<4;i++){const k2=Math.floor(t*18)+i*5;spr(G,tint(E,'#d9c2ff'),{x:ix+Math.cos(k2)*f.w*.45,y:iy+Math.sin(k2*1.3)*f.h*.4,w:110*S,h:110*S,rot:k2,a:bw,cols:4,rows:4,i:k2%16});}
    [0,.35,.7].forEach(d=>{const u=bq-d;if(u<0||u>.45)return;const ri=Math.floor(u*9);if(ri<4)spr(G,tint(im[X('rings4')],'#f0e6ff'),{x:ix,y:iy,w:520*S,h:520*S,rot:ang+Math.PI/2,a:1-ri/5,cols:4,rows:1,i:ri});});}}
  const lift=bump(t,.05,.5,g.shield,END-.3);k.mv(C,{y:-8*S*ease(lift),s:1+.025*lift,f:lift>0?`brightness(${(1+.12*lift).toFixed(2)}) drop-shadow(0 0 ${(14*S*lift).toFixed(0)}px #a36bff)`:''});
  const bh=bump(t,g.beam,g.beam+.05,END-.8,END-.4),p=k.F[g.ti],pl=easeIO(bump(t,g.pull,g.implode-.1,g.implode,g.implode+.2)),zap=bump(t,g.storm,g.storm+.1,g.implode,g.implode+.1),kb=(()=>{const q=t-g.implode-.04;return q>0&&q<.5?1-q/.5:0;})();
  if(p)k.mv(p,{x:Math.sin(t*80)*(zap*3+kb*14)*S,y:-pl*8*S-kb*6*S,s:1-.14*pl,r:Math.sin(t*11)*pl*6+kb*4,f:(zap>0?`brightness(${(1-.25*zap+.5*Math.max(0,Math.sin(t*47))*zap).toFixed(2)}) saturate(${(1-.4*zap).toFixed(2)}) hue-rotate(${(-20*zap).toFixed(0)}deg) `:'')+(kb>0?`brightness(${(1+.8*kb).toFixed(2)})`:'')+(bh>0?` grayscale(${bh.toFixed(2)}) contrast(${(1+2*bh).toFixed(2)}) brightness(${(1+.6*bh).toFixed(2)})`:'')});
   },
});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-frieren.js");}
/* pk-broly.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=2811',D='assets/pk/img/broly/',U=n=>D+n+'.webp'+V,ART=U('broly_v2'); 
const FXN=['aura1','aura2','aura3','pillar_soft','pillar','pillar_flash','bolt1','bolt2','bolt3','elec1','elec2','elec3','ground_elec1','ground_elec2','dome1','dome2','circle1','speed_ring','up_ring1','fist','swoosh1','swoosh2','swoosh3','swoosh4','impact_star','shock_spiky','shock_cres1','shock_cres2','impact_shock','smoke1','smoke2','debri','flash','glow','glow_ring','glow_sphere','part1','part2','part3','pati1'];
const T_IGN=1.05,GREEN='#5cff4a',GREEN2='#b6ff9a',GOLD='#e8ff7a',PAL_G=['#5cff4a','#b6ff9a','#e8ff7a','#ffffff'];
const HITS=[2.9,3.15,3.75,3.95,4.15,4.6,5.25,6.85],T_DASH=2.45,T_RET=7.55,BS=.62,R_DUR=8.0;
const SIDES=[[-150,30],[150,-10],[-125,165],[135,160],[-165,-35],[165,45],[0,205],[0,215]];
const T_BURST=2.45,T_PILLAR=5.25,L_DUR=6.4,L_OFF=T_IGN-.18;
(()=>{const id='pk-broly-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;
 s.textContent='body.pk-on-rage .rg-fx,body.pk-on-rage .rage-bubble,body.pk-on-rage .tf-stage,body.pk-on-rage .tf-canvas,body.pk-on-brolylegend .tf-stage,body.pk-on-brolylegend .tf-canvas,body.pk-on-brolylegend .lg-stage,body.pk-on-brolylegend:not(.br-legend-on) .lg-ssj,body.pk-on-brolylegend:not(.br-legend-on) .lg-pebbles,body.pk-on-brolylegend .legend-buff-pop,body.pk-on-rage .lg-ssj,body.pk-on-rage .lg-pebbles{display:none!important}body.pk-on-brolylegend:not(.br-legend-on) .story-fighter.has-legend-aura>button,body.pk-on-rage .story-fighter.has-legend-aura>button{box-shadow:none!important}'
 +'html body.pk-on-rage .story-fighter:not(#_a):not(#_b),html body.pk-on-rage .story-fighter:not(#_a)>button,html body.pk-on-rage .story-arena:not(#_a),html body.pk-on-brolylegend .story-fighter:not(#_a):not(#_b),html body.pk-on-brolylegend .story-fighter:not(#_a)>button{animation:none!important}'
 +'html body.pk-on-rage .story-fighter.uses-rage:not(#_a)>button{box-shadow:none!important}'
 +'html body .story-battle:has(.uses-rage):not(#_a):not(#_b){--hit-moment:calc(6.9s * var(--battle-time,1))!important;--enemy-fall:calc(7.4s * var(--battle-time,1))!important;--counter-moment:calc(7.7s * var(--battle-time,1))!important;--player-fall:calc(7.9s * var(--battle-time,1))!important}'
 +'.story-fighter .lg-ssj,.story-fighter .lg-pebbles{display:none!important}html body .story-fighter.has-legend-aura:not(#_)>button{box-shadow:0 5px 20px #0005!important}'+'body.br-hold .lg-ssj,body.br-hold .lg-pebbles{display:none!important}body.br-hold .story-fighter.has-legend-aura>button{box-shadow:none!important}'+'body.br-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';document.head.append(s);})();
const rnd=(a,b)=>a+Math.random()*(b-a),cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3),lerp=(a,b,t)=>a+(b-a)*t;
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const PARTS=['part1','part2','part3','pati1'];
const sp=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;

function kitTools(k,s){const g=k.f2,im=k.img,S=s.S;
 const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=im[U(n)];if(a<=0||!img||!img.width)return;w*=S;h=h<0?w*img.height/img.width:h*S;g.save();g.globalCompositeOperation=o.mode||'lighter';g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);if(o.flip)g.scale(-1,1);g.drawImage(o.col?tint(img,o.col):img,-w*(o.ax??.5),-h*(o.ay??.5),w,h);g.restore();};
 const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
 const emit=(x,y,n,v0,up=1,col=null)=>{for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(v0*.3,v0)*S;s.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up*rnd(40,160)*S,sz:rnd(10,26),life:rnd(.35,.8),age:0,k:PARTS[Math.floor(rnd(0,4))],r:rnd(0,6),col});}};
 const drawParts=dt=>{s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*S*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const r=p.age/p.life;spr(p.k,p.x,p.y,p.sz,-1,p.r,1-r,{col:p.col?(r<.3?'#ffffff':p.col):(r<.4?'#ffe0ff':'#c070ff')});return true;});};
 const shake=(T,amp)=>k.shake(T,.35,amp*S);
 
 const aura=(x,y,sc,T,a,hole)=>{if(a<=0)return;g.save();if(hole){g.beginPath();g.rect(0,0,k.W,k.H);g.roundRect(hole.x,hole.y,hole.w,hole.h,hole.r||0);g.clip('evenodd');}
  const n1=['aura1','aura2','aura3'][Math.floor(T*18)%3],n2=['aura3','aura1','aura2'][Math.floor(T*18+1)%3];
  spr('glow',x,y,380*sc,440*sc,0,.3*a,{col:GREEN});spr(n1,x,y-40*sc*S,300*sc,260*sc,0,.85*a,{col:GREEN,ay:.6});spr(n2,x,y-30*sc*S,250*sc,210*sc,0,.6*a,{col:GREEN2,ay:.6,flip:true});spr(n1,x,y-20*sc*S,190*sc,160*sc,0,.45*a,{col:'#ffffff',ay:.6});g.restore();};
 const boltsAround=(x,y,T,rate,a,R=110)=>{if(a>0&&T>s.nextBolt){s.nextBolt=T+rate;s.bolts.push({x:x+rnd(-R*.7,R*.7)*S,y:y+rnd(-R,R*.6)*S,k:['bolt1','bolt2','bolt3','elec1','elec2','elec3'][Math.floor(rnd(0,6))],r:rnd(-.6,.6),s:rnd(50,110),t0:T,life:rnd(.08,.16),a});}
  s.bolts=s.bolts.filter(b=>{const u=(T-b.t0)/b.life;if(u>1||u<0)return false;const f=(u<.3?1:1-(u-.3)/.7)*b.a;spr(b.k,b.x,b.y,b.s,-1,b.r,f,{col:GREEN2});spr(b.k,b.x,b.y,b.s*.8,-1,b.r,f*.8,{col:'#ffffff'});return true;});};
 const txt=(x,y,t,u,col,size=40)=>{if(u<0||u>1)return;const a=1-sm((u-.7)/.3),sc=1+.7*(1-eo(u/.14));g.save();g.translate(x,y-30*S*eo(u));g.scale(sc*S,sc*S);g.globalAlpha=a;
  g.font=`900 ${size}px Archivo, "Dela Gothic One", "Arial Black", sans-serif`; g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=8;g.strokeStyle='#000';g.strokeText(t,0,0);g.fillStyle=col;g.fillText(t,0,0);g.restore();};
 const tag=(x,y,u,t,icon,col)=>{if(u<0)return;const a=sm(u/.15),sc=1+.5*(1-eo(u/.2));g.save();g.translate(x,y);g.scale(sc*S,sc*S);g.globalAlpha=a;
  g.fillStyle='rgba(20,6,0,.85)';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.roundRect(-64,-15,128,30,15);g.fill();g.stroke();
  if(icon){const img=im[U(icon)];if(img&&img.width){g.save();g.globalCompositeOperation='lighter';g.drawImage(img,-46-12,4-24*img.height/img.width*.9,24,24*img.height/img.width);g.restore();}}
  g.font='800 14px system-ui, sans-serif';g.fillStyle='#ffe2bd';g.textAlign='left';g.textBaseline='middle';g.fillText(t,-32,1);g.restore();};
 const dim=(T,dur,holes)=>{const d=1-sm((T-(dur-.45))/.45)*.4,a=sm((T-(T_IGN-.18))/.18);if(a<=0)return;g.save();g.beginPath();g.rect(0,0,k.W,k.H);for(const h of holes)if(h)g.roundRect(h.x,h.y,h.w,h.h,h.r||0);g.fillStyle=`rgba(0,0,0,${.5*d*a})`;g.fill('evenodd');g.fillStyle=`rgba(0,30,5,${.2*d*a})`;g.fill('evenodd');g.restore();};
 return {g,spr,once,emit,drawParts,shake,aura,boltsAround,txt,tag,dim};}
 const realRect=(k,el,fb)=>{try{if(!el)return fb;const o=k.f2.canvas.getBoundingClientRect(),r=el.getBoundingClientRect();if(!o.width||!r.width)return fb;const sx=k.W/o.width,cs=getComputedStyle(el);return {x:(r.left-o.left)*sx,y:(r.top-o.top)*sx,w:r.width*sx,h:r.height*sx,r:(parseFloat(cs.borderTopLeftRadius)||0)*sx*(r.width/(el.offsetWidth||r.width))};}catch{return fb;}};
const rectOf=p=>({x:p.x-p.w/2,y:p.y-p.h/2,w:p.w,h:p.h});
function intro(k,C,title,sub){const CA=C.el?.querySelector('img')?.getAttribute('src')||ART;
 k.cutin({t0:.05,dur:T_IGN,col:'#ff4a1e',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:ART,pos:'50% 32%',z:1},{src:ART,pos:'50% 47%',z:1}],title,sub});
 document.body.classList.add('br-intro');setTimeout(()=>document.body.classList.remove('br-intro'),(T_IGN+.3)*1000/sp());}
function newState(k){return {S:k.C0.h/198,parts:[],bolts:[],done:new Set(),nextP:0,nextBolt:0,last:0};}


PK.define({who:c=>typeof isBrolyName==='function'&&isBrolyName(c,c),action:'rage',cls:'uses-rage',btn:'.rage-skill',total:R_DUR+.1,fx:[],images:FXN.map(U),
 sfx:'assets/pk/broly-rage.mp3'+V,sfxGain:.95,
 setup(k){const imp=k.imp||{},F=k.F0;let ti=k.ti;if(!F[ti])ti=F.findIndex(Boolean);
  const s=this._g=newState(k);s.ti=ti;s.hits=Array.isArray(imp.rageHits)?imp.rageHits:[];intro(k,k.C0,'RAGE','ULTI · BROLY');},
 frame(k,T){const s=this._g,C=k.C0,f=k.F0[s.ti]||k.F0.find(Boolean);if(!C||!f)return;k.top(60);
  const S=s.S,dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const {g,spr,once,emit,drawParts,aura,boltsAround,txt,dim}=kitTools(k,s);
  const FC={x:C.x,y:C.y},TCc={x:f.x,y:f.y},TGT=rectOf(f);
  if(!s.SPOT)s.SPOT=SIDES.map(([dx,dy])=>{let x=TCc.x+dx*S;const half=C.w*BS/2;if(x-half<6||x+half>k.W-6)x=TCc.x-dx*S;return {x,y:TCc.y+dy*S};});
  const SPOT=s.SPOT;
  const pos=t=>{if(t<T_DASH)return {x:FC.x,y:FC.y,s:1,home:true};let x,y,sc=BS;
   if(t<HITS[0]-.1){const d=sm((t-T_DASH)/.3);x=lerp(FC.x,SPOT[0].x,d);y=lerp(FC.y,SPOT[0].y,d);sc=lerp(1,BS,d);}
   else{let i=0;for(let n=0;n<HITS.length;n++)if(t>=HITS[n]-.1)i=n;x=SPOT[i].x;y=SPOT[i].y;const v=t-HITS[i]+.04,dx=TCc.x-x,dy=TCc.y-y,L=Math.hypot(dx,dy)||1,lunge=v>0&&v<.22?Math.sin(Math.PI*cl(v/.22)):0;x+=dx/L*46*S*lunge;y+=dy/L*46*S*lunge;
    if(i===HITS.length-1){const c=sm((t-(HITS[7]-.95))/.7)*(1-sm((t-HITS[7]+.05)/.06));y+=30*S*c;sc+=.08*c;}}
   const r=sm((t-T_RET)/.3);return {x:lerp(x,FC.x,r),y:lerp(y,FC.y,r),s:lerp(sc,1,r),home:r>=1};};
  if(T<T_IGN-.18)return;
  const bp=pos(T),charging=T>=T_IGN&&T<T_DASH,ca=charging?sm((T-T_IGN)/.5):(T<T_RET?1:1-sm((T-T_RET)/.3));
  
  k.mv(C,{x:bp.x-FC.x,y:bp.y-FC.y,s:bp.s,f:ca>0&&!bp.home||charging?`brightness(${(1+.12*ca).toFixed(2)}) saturate(${(1+.25*ca).toFixed(2)})`:undefined});
  const bRect=realRect(k,C.el,{x:bp.x-C.w*bp.s/2,y:bp.y-C.h*bp.s/2,w:C.w*bp.s,h:C.h*bp.s});
  let ox=0,oy=0,rot=0,hit=0;HITS.forEach((h,i)=>{const v=T-h;if(v<0||v>.35)return;const p=SPOT[i],dx=TCc.x-p.x,dy=TCc.y-p.y,L=Math.hypot(dx,dy)||1,kk=Math.sin(Math.PI*cl(v/.35))*(1-v/.35),m=i===7?3:1;ox+=dx/L*26*S*m*kk;oy+=dy/L*26*S*m*kk;rot+=(i%2?.08:-.08)*m*kk;hit=Math.max(hit,1-v/.35);});
  k.mv(f,{x:ox,y:oy,r:rot*57.3,f:hit>0?`sepia(${(.5*hit).toFixed(2)}) hue-rotate(${(60*hit).toFixed(0)}deg) saturate(${(1+2*hit).toFixed(2)}) brightness(${(1+.35*hit).toFixed(2)})`:undefined});
  dim(T,R_DUR,[bRect,realRect(k,f.el,{x:TGT.x+ox-4,y:TGT.y+oy-4,w:TGT.w+8,h:TGT.h+8})]);
  
  const CA=C.el?.querySelector('img');
  for(let i=1;i<HITS.length;i++){const u=(T-(HITS[i]-.1))/.12;if(u<0||u>1)continue;const a=SPOT[i-1],b=SPOT[i];
   if(CA&&CA.complete)for(let n=1;n<=4;n++){const q=n/5,w=C.w*BS,h=C.h*BS;g.save();g.globalAlpha=(1-u)*.35;g.drawImage(CA,lerp(a.x,b.x,q)-w/2,lerp(a.y,b.y,q)-h/2,w,h);g.restore();}
   spr('speed_ring',(a.x+b.x)/2,(a.y+b.y)/2,70,Math.hypot(b.x-a.x,b.y-a.y)/S,Math.atan2(b.y-a.y,b.x-a.x)+Math.PI/2,(1-u)*.7,{col:GREEN2});once('tp'+i,()=>emit(b.x,b.y,10,260,.3,GREEN));}
  aura(bp.x,bp.y+14*bp.s*S,bp.s*1.05,T,ca*.85,bRect);
  const du=(T-T_DASH)/.3;if(du>0&&du<1.3){const ang=Math.atan2(SPOT[0].y-FC.y,SPOT[0].x-FC.x);spr('speed_ring',(FC.x+SPOT[0].x)/2,(FC.y+SPOT[0].y)/2,110,Math.hypot(SPOT[0].x-FC.x,SPOT[0].y-FC.y)/S,ang+Math.PI/2,(1-sm((du-.7)/.6))*.8,{col:GREEN2});}
  const cw=(T-(HITS[7]-.95))/.9;if(cw>0&&cw<1){const s2=.4+.9*sm(cw);spr('glow',bp.x,bp.y-20*S,260*s2,260*s2,0,.8,{col:GREEN});spr('glow_ring',bp.x,bp.y-20*S,300*(1-cw)+80,300*(1-cw)+80,0,.8*cw,{col:GREEN2});boltsAround(bp.x,bp.y-20*S,T,.03,1,90);
   if(T>s.nextP){s.nextP=T+.02;const an=rnd(0,6.283);emit(bp.x+Math.cos(an)*160*S,bp.y+Math.sin(an)*160*S,1,40,0,GREEN2);}}
  boltsAround(bp.x,bp.y,T,.07,ca*.8);
  if(!bp.home||charging){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.1*.4*ca;const gi=k.img[U('glow')];if(gi&&gi.width)g.drawImage(tint(gi,GREEN2),bp.x-bRect.w*.7,bp.y-bRect.h*.7,bRect.w*1.4,bRect.h*1.4);g.restore();}
  if(T>s.nextP&&ca>.3){s.nextP=T+.05;emit(bp.x+rnd(-40,40)*S,bp.y+70*bp.s*S,1,80,1.5,GREEN);}
  
  HITS.forEach((h,i)=>{const v=T-h;if(v<0||v>.6)return;const last=i===7,p=SPOT[i],dx=TCc.x-p.x,dy=TCc.y-p.y,L=Math.hypot(dx,dy)||1,ang=Math.atan2(dy,dx),px=TCc.x-dx/L*50*S,py=TCc.y-dy/L*60*S;
   once('h'+i,()=>{k.shake(T,.35,(last?30:(i===2||i===4?16:10))*S);emit(px,py,last?50:14,last?700:380,.4,i%2?GREEN:GOLD);});
   const kk=eo(v/.2),fa=1-sm((v-.05)/.35),big=last?2.4:1;
   spr('swoosh'+(1+i%4),px,py,240*big,-1,ang+(i%2?.8:-.8),fa*.9,{col:GREEN2});spr('impact_star',px,py,200*kk*big,-1,i*1.1,fa,{col:i%2?GOLD:'#ffffff'});
   spr('shock_cres'+(1+i%2),px+dx/L*40*S,py+dy/L*40*S,150*kk*big,-1,ang,fa*.9,{col:GREEN2});spr('impact_shock',px,py,260*kk*big,-1,ang+Math.PI/2,fa*.8,{col:GREEN2});
   spr('flash',px,py,380*big,380*big,0,(1-sm(v/.12))*.7,{col:GREEN2});spr('fist',px-dx/L*10*S,py-dy/L*10*S,90*big*(1.3-.3*kk),-1,ang+Math.PI/2,1-sm(v/.12),{col:'#f2ffe8'});
   if(last){const GY=TGT.y+TGT.h+30*S,k2=eo(v/.5),f2=1-sm((v-.2)/.4);spr('glow',TCc.x,TCc.y+20*S,700*k2,700*k2,0,f2*.8,{col:GREEN});spr('glow',TCc.x,TCc.y+20*S,300*k2,300*k2,0,f2,{col:'#ffffff'});spr('shock_spiky',TCc.x,TCc.y,200+900*k2,200+900*k2,v*.8,(1-k2)*.9,{col:GREEN2});
    [0,.12,.24].forEach((d,j)=>{const r=eo((v-d)/.45);if(r>0&&r<1)spr('circle1',TCc.x,GY,120+620*r,34+150*r,0,(1-r)*.9,{col:j?GREEN2:'#ffffff'});});
    spr('ground_elec1',TCc.x,GY,520*k2,120,0,f2,{col:GREEN2});spr('ground_elec2',TCc.x,GY+6*S,620*k2,110,0,f2*.8,{col:'#ffffff'});}});
  
  {const v=T-HITS[7],X=TCc.x,Y=TCc.y+30*S;if(v>=0&&v<1.3){const grow=eo(v/.32),fade=1-sm((v-.35)/.55),wob=1+.04*Math.sin(T*50);
   spr('glow',X,Y,1300*grow,1100*grow,0,.7*fade,{col:GREEN});spr('glow_sphere',X,Y,620*grow*wob,560*grow*wob,0,.9*fade,{col:GREEN});spr('glow_sphere',X,Y,470*grow*wob,420*grow*wob,0,fade,{col:GREEN2});spr('glow',X,Y,380*grow,340*grow,0,fade,{col:'#ffffff'});spr('dome1',X,Y+140*S,720*grow,500*grow,0,.6*fade,{col:GREEN2,ay:.85});
   for(let j=0;j<8;j++){const an=j*.785+v*.6,R=220*grow*S;spr(['aura1','aura2','aura3'][(j+Math.floor(T*16))%3],X+Math.cos(an)*R,Y+Math.sin(an)*R*.85,230*grow,200*grow,an+Math.PI/2,.75*fade,{col:GREEN2,ay:.7});}
   if(v<.1)spr('flash',X,Y,2400,2400,0,1-v/.1,{col:'#f0fff0'});
   [0,.14].forEach((d,j)=>{const r=eo((v-d)/.55);if(r>0&&r<1){spr('shock_spiky',X,Y,300+1500*r,260+1200*r,j*.4,(1-r)*.9,{col:j?GREEN:GREEN2});spr('speed_ring',X,Y+150*S,260+1300*r,80+380*r,Math.PI/2,(1-r)*.8,{col:'#ffffff'});}});
   const s3=sm((v-.25)/.3)*(1-sm((v-.9)/.4));[[-140,0,'smoke1'],[130,-20,'smoke2'],[0,-110,'smoke1'],[-60,90,'smoke2'],[90,80,'smoke1']].forEach(([dx,dy,n],j)=>spr(n,X+dx*S*(1+v),Y+dy*S*(1+v)-60*S*v,380+260*v,-1,j+v*.5,s3*.75,{col:'#0f3a12',mode:'source-over'}));
   spr('debri',X,Y,1200*grow,-1,v,fade*.9,{col:'#d8ffd0',mode:'source-over'});once('bigboom',()=>{k.shake(T,.35,34*S);PAL_G.forEach(c=>emit(X,Y,25,900,.3,c));});
   if(T>s.nextP&&v>.2&&v<1){s.nextP=T+.02;emit(X+rnd(-200,200)*S,Y+rnd(-120,120)*S,2,160,1.5,Math.random()<.5?GREEN:GREEN2);}boltsAround(X,Y,T,.025,fade,260);}}
  drawParts(dt);
  
  for(const i of [2,4,7]){const v=T-HITS[i];if(v>=0&&v<.07){const dark=v<.035;g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle=dark?'#000':'#f4fff0';g.fillRect(-50,-50,k.W+100,k.H+100);g.fillStyle=dark?'#f4fff0':'#000';
   const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fill();};rr(TGT.x+ox,TGT.y+oy,TGT.w,TGT.h,10*S);rr(bRect.x,bRect.y,bRect.w,bRect.h,10*S*bp.s);g.restore();
   spr('shock_spiky',TCc.x,TCc.y,1400,1400,i,.5,{col:dark?'#5cff4a':'#1a6a10',mode:'source-over'});}}
  
  HITS.forEach((h,i)=>{const d0=s.hits[i],d=typeof d0==='number'?d0:Number(d0?.damage)||0;if(s.hits.length&&!(d>0))return;txt(TCc.x+(i%2?60:-60)*S,TGT.y+(40+(i%4)*34)*S,'-'+(d||(i===7?49:39)),(T-h-.03)/.9,i===7?'#7dff6a':'#ffd23a');});
  const n=HITS.filter(h=>T>=h).length;if(n>0){const since=T-HITS[0],a=sm(since/.15)*(1-sm((since-4.6)/.3)),pop=1+.35*(1-eo((T-HITS[n-1])/.15));let cx=TGT.x+TGT.w+80*S;if(cx+120*S>k.W)cx=TGT.x-200*S;
   g.save();g.globalAlpha=a;g.translate(cx,TCc.y-20*S);g.rotate(-.104);g.scale(pop*S,pop*S);g.font='italic 900 52px Archivo, "Dela Gothic One", "Arial Black", sans-serif';g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';
   g.lineWidth=8;g.strokeStyle='#000';g.strokeText('×'+n,0,0);g.fillStyle=n===8?'#7dff6a':'#fff';g.fillText('×'+n,0,0);g.font='italic 900 18px Archivo, "Dela Gothic One", "Arial Black", sans-serif';g.lineWidth=5;g.strokeText('COUPS',4,34);g.fillStyle='#b6ff9a';g.fillText('COUPS',4,34);g.restore();}}
});


PK.define({who:c=>typeof isBrolyName==='function'&&isBrolyName(c,c),action:'brolylegend',cls:'attack-lunge',total:L_DUR+.1-L_OFF,fx:[],images:FXN.map(U),
 sfx:'assets/pk/broly-transfo-v2.mp3'+V,sfxGain:.95,
 setup(k){const s=this._g=newState(k);s.heal=Number(k.imp?.legendHeal)||0;s.sw=[];document.body.classList.remove('br-legend-on');},
 frame(k,T){const s=this._g,C=k.C0;if(!C)return;k.top(60);
   T+=L_OFF;
   if(T>=T_PILLAR){if(!document.body.classList.contains('br-legend-on')){document.body.classList.add('br-legend-on');brHoldEnd();}}
   
  const S=s.S,dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const {g,spr,once,emit,drawParts,aura,boltsAround,txt,tag,dim}=kitTools(k,s);
  const FULL=rectOf(C),FC={x:C.x,y:C.y};
  if(T<T_IGN-.18)return;
  const u0=T-T_IGN,charge=cl(u0/(T_BURST-T_IGN)),after=T>=T_BURST;
  const tr=(!after?1+5*charge*charge:(T<T_BURST+.5?4*(1-(T-T_BURST)/.5):.8))*S,jx=rnd(-tr,tr),jy=rnd(-tr,tr);
  const gl=after?sm((T-T_BURST)/.2):0,sc=1+.08*gl,glow=gl*(.8+.2*Math.sin(T*14));
  k.mv(C,{x:jx,y:jy-8*S*gl,s:sc,f:gl>0?`sepia(${(.25*glow).toFixed(2)}) hue-rotate(${(40*glow).toFixed(0)}deg) saturate(${(1+.6*glow).toFixed(2)}) brightness(${(1+.12*glow).toFixed(2)})`:undefined});
  const bRect=realRect(k,C.el,{x:FC.x+jx-FULL.w*sc/2,y:FC.y+jy-8*S*gl-FULL.h*sc/2,w:FULL.w*sc,h:FULL.h*sc});
  dim(T,L_DUR,[bRect]);
  spr('ground_elec1',FC.x,FULL.y+FULL.h-4*S,260*(.6+.6*charge),70,0,after?.6:charge,{col:GREEN});spr('ground_elec2',FC.x,FULL.y+FULL.h-2*S,300,60,0,after?.5:charge*.7,{col:GREEN2});
  aura(FC.x,FC.y+20*S,after?1.25+.05*Math.sin(T*9):.7+.3*charge,T,after?1:charge*.55,bRect);
  if(after&&T>T_PILLAR-.3){const p=eo((T-T_PILLAR+.3)/.45),top=FC.y-720*S*p,hh=(FC.y+100*S-top)/S;g.save();g.beginPath();g.rect(0,0,k.W,k.H);g.roundRect(bRect.x,bRect.y,bRect.w,bRect.h,bRect.r||0);g.clip('evenodd');
   spr('pillar_soft',FC.x,FC.y+100*S,260,hh*1.05,0,.55,{col:GREEN,ay:1});spr('pillar',FC.x,FC.y+100*S,170,hh,0,.8,{col:GREEN,ay:1});spr('pillar_flash',FC.x,FC.y+100*S,90,hh,0,.7,{col:'#ffffff',ay:1});g.restore();
   [0,.33,.66].forEach(o=>{const v=(T*1.4+o)%1;spr('up_ring1',FC.x,FC.y+(90-v*300)*S,220+40*v,60,0,(1-v)*.8,{col:GREEN2});});}
  if(gl>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.1*glow;const gi=k.img[U('glow')];if(gi&&gi.width)g.drawImage(tint(gi,GREEN2),bRect.x+bRect.w/2-bRect.w*.7,bRect.y+bRect.h/2-bRect.h*.7,bRect.w*1.4,bRect.h*1.4);g.restore();}
  boltsAround(FC.x,FC.y,T,after?.03:.09-.05*charge,after?1:charge);
  if(T>s.nextP&&(after||charge>.2)){s.nextP=T+(after?.025:.05);emit(FC.x+rnd(-80,80)*S,FULL.y+FULL.h-10*S,1,90,1.6,GREEN);}
  const bu=T-T_BURST;if(bu>=0){once('burst',()=>{k.shake(T,.35,22*S);emit(FC.x,FC.y,50,600,.6,GREEN);emit(FC.x,FC.y,20,400,.6,GOLD);});
   const kk=eo(bu/.45),fa=1-sm((bu-.1)/.6);spr('flash',FC.x,FC.y+20*S,1100*kk,1100*kk,0,fa*.8,{col:GREEN2});spr('dome1',FC.x,FULL.y+FULL.h+20*S,700*kk,420*kk,0,fa*.5,{col:GREEN,ay:.82});spr('dome2',FC.x,FULL.y+FULL.h+20*S,860*kk,500*kk,0,fa,{col:GREEN2,ay:.82});
   spr('shock_spiky',FC.x,FC.y,200+900*kk,200+900*kk,0,(1-kk)*.9,{col:GREEN2});spr('speed_ring',FC.x,FC.y,120+600*kk,320+900*kk,Math.PI/2,(1-kk)*.8,{col:'#ffffff'});spr('debri',FC.x,FC.y,500*kk,-1,bu,fa*.7,{col:'#d8ffd0',mode:'source-over'});}
  drawParts(dt);
  if(after){txt(FC.x,FULL.y+40*S,'+'+(s.heal||Math.round((k.imp?.legendMax||0)*.1)||'10 %')+(s.heal?' PV':''),(T-T_BURST-.35)/1.3,'#7dff6a');
   tag(FC.x,FULL.y-18*S,T-T_BURST-.9,'+15 % ATQ','flash','#7dff6a');tag(FC.x,FULL.y+FULL.h+26*S,T-T_BURST-1.3,'+10 % PV','flash','#7dff6a');
   const u=T-T_BURST-.25;if(u>=0){const a=sm(u/.15)*(1-sm((u-2.4)/.3));g.save();g.font='italic 900 26px "Arial Black", Impact, sans-serif';const hw0=Math.max(170,g.measureText('SUPER SAIYAN LÉGENDAIRE').width/2+26);g.restore();let x=FC.x+(hw0+90-60*(1-eo(u/.25)))*S;if(x+hw0*S>k.W)x=FC.x-(hw0+90-60*(1-eo(u/.25)))*S;
    g.save();g.globalAlpha=a;g.translate(x,FC.y-30*S);g.rotate(-.104);g.scale(S,S);g.font='italic 900 26px "Arial Black", Impact, sans-serif'; const hw=Math.max(170,g.measureText('SUPER SAIYAN LÉGENDAIRE').width/2+26);g.fillStyle='rgba(0,0,0,.7)';g.fillRect(-hw,-26,hw*2,52);g.fillStyle='#5cff4a';g.fillRect(-hw,24,hw*2,3);g.fillStyle='rgba(220,255,210,.8)';g.fillRect(-hw,-27,hw*2,1.5);
    g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.shadowColor='rgba(80,255,60,.7)';g.shadowBlur=12;g.fillText('SUPER SAIYAN LÉGENDAIRE',0,1);g.restore();}}
  else if(T>T_IGN+.1)tag(FC.x,FULL.y+FULL.h+26*S,T-T_IGN-.1,'PV ≤ 30 %',null,'#ff4a4a');}
});



const brHold={base:'',sw:[],obs:null,to:0};
function brSwap(){const B=brHold.base;if(!B)return;for(const im of document.querySelectorAll('.story-battle img[src*="broly-legendaire"]')){brHold.sw.push([im,'src',im.getAttribute('src')]);im.setAttribute('src',B);}
 for(const h of document.querySelectorAll('.story-battle .tcg-hero')){const v=h.style.getPropertyValue('--img');if(/broly-legendaire/.test(v)){brHold.sw.push([h,'--img',v]);h.style.setProperty('--img','url("'+B+'")');}}}
function brHoldStart(B){if(!B)return;document.body.classList.add('br-hold');brHold.base=B;brHold.sw=[];brSwap();brHold.obs||=new MutationObserver(brSwap);brHold.obs.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src','style']});clearTimeout(brHold.to);brHold.to=setTimeout(brHoldEnd,20000);}
function brHoldEnd(){document.body.classList.remove('br-hold');clearTimeout(brHold.to);brHold.obs?.disconnect();brHold.base='';for(const [el,a,v] of brHold.sw)if(el.isConnected)a==='src'?el.setAttribute('src',v):el.style.setProperty('--img',v);brHold.sw=[];}

if(typeof rwSweep==='function'){const base=rwSweep;rwSweep=function(){const ev=base.apply(this,arguments);try{const L=(ev||[]).find(e=>e&&e.key==='legend');
 if(L&&typeof storyImpact!=='undefined'&&storyImpact&&state?.story?.battle?.players?.includes(L.unit))storyImpact.legendNext={id:L.unit.cardId,heal:Number(L.heal)||0,base:document.querySelector('.story-fighter[data-fighter-side=player][data-fighter-id="'+L.unit.cardId+'"] img')?.getAttribute('src')||''};if(!(typeof reducedMotion==='function'&&reducedMotion()))brHoldStart(storyImpact.legendNext.base);}catch{}return ev;};}
if(typeof finishStoryAnimation==='function'){const base=finishStoryAnimation;finishStoryAnimation=function(){try{const imp=typeof storyImpact!=='undefined'?storyImpact:null,L=imp&&imp.legendNext;
 if(L&&!state.story.battle?.result&&!(typeof reducedMotion==='function'&&reducedMotion())){const nxt={action:'brolylegend',player:L.id,legendHeal:L.heal,legendBase:L.base};const ms=window.pkMs?.(nxt);
  if(ms){delete imp.legendNext;storyImpact=nxt;storyAnimating=true;storyFlash='';if(view==='combat')renderCombat();(typeof storyActDelay==='function'?storyActDelay:storyDelay)(ms,finishStoryAnimation);return;}}if(L){delete imp.legendNext;brHoldEnd();}}catch(e){console.warn('[pk] broly',e);brHoldEnd();}
 return base.apply(this,arguments);};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-broly.js");}
/* pk-julius.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=2811',D='assets/pk/img/julius/',U=n=>D+n+'.webp'+V,ART=U('julius');
const FXN=['mc1','mc2','mc3','mc4','mc5','pillar','uplight1','uplight2','glow_edge','circle_blur','glow_big','ring_core','line_light','revive_ring','revive_slide','wing2','flash','heal','tornado','part1','part2','part3','pati1'];
const T_IGN=1.05,BLUE='#7fd8ff',BLUE2='#d6f4ff',GOLDL='#ffe9a8';
const U_DUR=7.1,T_ZONE=1.5,T_STOP=3.6,T_SPH=[4.1,4.4,4.7];
const P_DUR=7.0,T_KO=1.05,T_CLOCK=1.6,T_RAYS=3.5,T_REV=4.3;
(()=>{const id='pk-julius-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;
 s.textContent='body.pk-on-timestop .timestop-caster,body.pk-on-timestop .timestop-bubble,body.pk-on-timestop .time-sphere,body.pk-on-timestop .time-frozen-badge,body.pk-on-timestop .tf-stage,body.pk-on-timestop .tf-canvas,body.pk-on-chronoanastasis .tf-stage,body.pk-on-chronoanastasis .tf-canvas{display:none!important}'
 +'html body.pk-on-timestop .story-arena:not(#_a):before,html body.pk-on-timestop .story-arena:not(#_a):after{content:none!important;display:none!important}'
 +'html body.pk-on-timestop .story-fighter:not(#_a):not(#_b),html body.pk-on-timestop .story-fighter:not(#_a)>button,html body.pk-on-timestop .story-arena:not(#_a),html body.pk-on-timestop .story-team-row:not(#_a),html body.pk-on-chronoanastasis .story-fighter:not(#_a):not(#_b),html body.pk-on-chronoanastasis .story-fighter:not(#_a)>button{animation:none!important}'
 +'html body.pk-on-timestop .story-team-row:not(#_a){transform:none!important;filter:none!important}html body.pk-on-timestop .story-fighter:not(#_a)>button{box-shadow:0 5px 20px #0005!important}'
 +'.jl-zone{position:absolute;inset:0;pointer-events:none;-webkit-backdrop-filter:url(#jl-mana);backdrop-filter:url(#jl-mana)}'
 +'.jl-ko{position:absolute;inset:0;z-index:40;pointer-events:none;-webkit-backdrop-filter:grayscale(1);backdrop-filter:grayscale(1);background:rgba(0,0,0,.35);border-radius:inherit}'
 +'body.jl-zone-on .story-battle .story-actions{filter:url(#jl-mana)}'+'body.jl-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';document.head.append(s);const v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('width','0');v.setAttribute('height','0');v.style.position='absolute';v.innerHTML='<filter id="jl-mana" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.0578 0.1943 0.0196 0 0.04 0.1312 0.4413 0.0446 0 0.11 0.2053 0.6907 0.0697 0 0.2 0 0 0 1 0"/></filter>';(document.body||document.documentElement).append(v);})();
const rnd=(a,b)=>a+Math.random()*(b-a),cl=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=cl(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-cl(v),3);
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const PARTS=['part1','part2','part3','pati1'];
const sp=()=>typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
const isJulius=c=>/julius\s*novachrono/i.test(String(c?.name||''))||(typeof rwOf==='function'&&rwOf(c)==='julius');

const realRect=(k,el,fb)=>{try{if(!el)return fb;const o=k.f2.canvas.getBoundingClientRect(),r=el.getBoundingClientRect();if(!o.width||!r.width)return fb;const sx=k.W/o.width,cs=getComputedStyle(el);return {x:(r.left-o.left)*sx,y:(r.top-o.top)*sx,w:r.width*sx,h:r.height*sx,r:(parseFloat(cs.borderTopLeftRadius)||0)*sx*(r.width/(el.offsetWidth||r.width))};}catch{return fb;}};
const rectOf=p=>({x:p.x-p.w/2,y:p.y-p.h/2,w:p.w,h:p.h,r:0});

function tools(k,s){const g=k.f2,im=k.img,S=s.S;
 const spr=(n,x,y,w,h,rot=0,a=1,o={})=>{const img=im[U(n)];if(a<=0||!img||!img.width)return;w*=S;h=h<0?w*img.height/img.width:h*S;g.save();g.globalCompositeOperation=o.mode||'lighter';g.globalAlpha=Math.min(1,a);g.translate(x,y);g.rotate(rot);if(o.flip)g.scale(-1,1);g.drawImage(o.col?tint(img,o.col):img,-w*(o.ax??.5),-h*(o.ay??.5),w,h);g.restore();};
 const once=(key,fn)=>{if(!s.done.has(key)){s.done.add(key);fn();}};
 const emit=(x,y,n,v0,up=1,col=null)=>{for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(v0*.3,v0)*S;s.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up*rnd(40,160)*S,sz:rnd(10,26),life:rnd(.35,.8),age:0,k:PARTS[Math.floor(rnd(0,4))],r:rnd(0,6),col});}};
 const drawParts=dt=>{s.parts=s.parts.filter(p=>{p.age+=dt;if(p.age>p.life)return false;p.vy-=110*S*dt;p.vx*=.97;p.x+=p.vx*dt;p.y+=p.vy*dt;const r=p.age/p.life;spr(p.k,p.x,p.y,p.sz,-1,p.r,1-r,{col:p.col?(r<.3?'#ffffff':p.col):(r<.4?'#ffe0ff':'#c070ff')});return true;});};
 const shake=(T,amp)=>k.shake(T,.35,amp*S);
 const tag=(x,y,u,t,icon,col)=>{if(u<0)return;const a=sm(u/.15),sc=1+.5*(1-eo(u/.2));g.save();g.translate(x,y);g.scale(sc*S,sc*S);g.globalAlpha=a;
  g.font='800 14px system-ui, sans-serif';const tw=g.measureText(t).width,hw=Math.max(64,tw/2+(icon?40:22));
  g.fillStyle='rgba(20,6,0,.85)';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.roundRect(-hw,-15,hw*2,30,15);g.fill();g.stroke();
  const x0=icon?-hw+40:-tw/2;if(icon){const img=im[U(icon)];if(img&&img.width){g.save();g.globalCompositeOperation='lighter';const iw=24,ih=24*img.height/img.width;g.drawImage(img,x0-14-iw/2,4-ih*.9,iw,ih);g.restore();}}
  g.fillStyle='#ffe2bd';g.textAlign='left';g.textBaseline='middle';g.fillText(t,x0,1);g.restore();};
 const dmg2=(x,y,t,u,col)=>{if(u<0||u>1)return;const a=1-sm((u-.75)/.25),sc=1+.6*(1-eo(u/.14));g.save();g.translate(x,y-30*S*eo(u));g.scale(sc*S,sc*S);g.globalAlpha=a;
  g.font='900 30px Impact, "Arial Black", sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(t,0,0);g.fillStyle=col;g.fillText(t,0,0);g.restore();};
 
 const dim=(T,dur,holes)=>{const d=1-sm((T-(dur-.45))/.45)*.4,a=sm((T-(T_IGN-.18))/.18);if(a<=0)return;g.save();g.beginPath();g.rect(0,0,k.W,k.H);for(const h of holes)if(h)g.roundRect(h.x,h.y,h.w,h.h,h.r||0);g.fillStyle=`rgba(0,0,0,${.5*d*a})`;g.fill('evenodd');g.fillStyle=`rgba(5,15,40,${.2*d*a})`;g.fill('evenodd');g.restore();};
 
 const clock=(x,y,R,rot,hourA,minA,a,sy=1)=>{if(a<=0)return;g.save();g.translate(x,y);g.scale(1,sy);g.translate(-x,-y);
  spr('glow_big',x,y,R*2.6,R*2.6,0,.35*a,{col:BLUE});spr('mc3',x,y,R*2,R*2,rot,a,{col:BLUE2});spr('mc2',x,y,R*1.6,R*1.6,-rot*1.5,.8*a,{col:BLUE});spr('mc1',x,y,R*2.15,R*2.15,0,.7*a,{col:'#ffffff'});
  spr('line_light',x,y,R*1.4,R*.09,minA,a,{col:'#ffffff',ax:0});spr('line_light',x,y,R*.9,R*.14,hourA,a,{col:BLUE2,ax:0});spr('flash',x,y,R*.4,R*.4,0,a,{col:'#ffffff'});g.restore();};
 return {g,spr,once,emit,drawParts,shake,tag,dmg2,dim,clock};}
function intro(k,title,sub){
 k.cutin({t0:.05,dur:T_IGN,col:'#ff4a1e',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:ART,pos:'50% 6%',z:1},{src:ART,pos:'50% 44%',z:1}],title,sub});
 document.body.classList.add('jl-intro');setTimeout(()=>document.body.classList.remove('jl-intro'),(T_IGN+.3)*1000/sp());}
function newState(k){return {S:(k.C0?.h||198)/198,parts:[],done:new Set(),nextP:0,last:0};}
const frontOf=k=>k.f2.canvas.parentNode;


PK.define({who:isJulius,action:'timestop',cls:'uses-timestop',btn:'.timestop-skill',total:U_DUR+.1,fx:[],images:FXN.map(U),
 sfx:'assets/pk/julius-stasis.mp3'+V,sfxGain:.95,
 setup(k){const s=this._g=newState(k);intro(k,'CHRONO STASIS GRIGORA','ULTI · JULIUS NOVACHRONO');
  
  const ids=new Set((k.imp?.freezeTargets||[]).map(Number));s.en=k.F0.map((f,i)=>f&&f.el&&(!ids.size||ids.has(-i-1)||ids.has(Number(f.el.closest('.story-fighter')?.dataset.fighterId)))?f:null);
  if(!s.en.some(Boolean))s.en=k.F0.slice();
  s.sph=[];let n=0;s.en.forEach((f,i)=>{if(f){s.sph[i]=n<3?T_SPH[n]:T_SPH[2]+.3*(n-2);n++;}});},
 frame(k,T){const s=this._g,C=k.C0;if(!C)return;k.top(60);
  const S=s.S,dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const {g,spr,once,emit,drawParts,shake,tag,dim,clock}=tools(k,s);
  if(!s.zone){const z=document.createElement('div');z.className='jl-zone';z.style.opacity='0';frontOf(k).insertBefore(z,k.f2.canvas);s.zone=z;setTimeout(()=>{z.remove();document.body.classList.remove('jl-zone-on');},(U_DUR+1)*1000/sp());}
  const FULL=realRect(k,C.el,rectOf(C)),FC={x:FULL.x+FULL.w/2,y:FULL.y+FULL.h/2};
  const EN=s.en.map(f=>f?realRect(k,f.el,rectOf(f)):null);
  
  s.en.forEach((f,i)=>{if(!f)return;const u=T-s.sph[i],fe=1-sm((T-(U_DUR-.45))/.4),a=u>=0?sm(u/.15)*fe:0;k.mv(f,{f:a>0?`grayscale(${a.toFixed(2)}) brightness(${(1+.05*a).toFixed(3)})`:undefined});});
  if(T<T_IGN-.18){s.zone.style.opacity='0';return;}
  {const zr0=T>=T_ZONE?eo((T-T_ZONE)/.8)*1700*S:0;g.save();if(zr0>0){g.beginPath();g.rect(0,0,k.W,k.H);g.arc(FC.x,FC.y,zr0,0,6.283);g.clip('evenodd');}dim(T,U_DUR,[FULL,...EN]);g.restore();}
  
  const ca=sm((T-T_IGN)/.4)*(1-sm((T-(U_DUR-.5))/.4)),fy=FULL.y+FULL.h-10*S;
  spr('mc4',FC.x,fy,300,110,T*.8,ca*.9,{col:BLUE});spr('mc5',FC.x,fy,220,80,-T*1.2,ca,{col:BLUE2});spr('uplight1',FC.x,fy,200,260,0,ca*.5,{col:BLUE,ay:1});
  
  const zr=eo((T-T_ZONE)/.8)*1700*S,za=1-sm((T-(U_DUR-.45))/.4);
  if(T>=T_ZONE&&za>0){const o=k.f2.canvas.getBoundingClientRect(),q=o.width/k.W,cx=FC.x*q,cy=FC.y*q,r=Math.max(1,zr*q),h={x:FULL.x*q,y:FULL.y*q,w:FULL.w*q,h:FULL.h*q,r:(FULL.r||0)*q};
   const rr=Math.min(h.r,h.w/2,h.h/2),hole=`M${h.x+rr},${h.y}H${h.x+h.w-rr}A${rr},${rr} 0 0 1 ${h.x+h.w},${h.y+rr}V${h.y+h.h-rr}A${rr},${rr} 0 0 1 ${h.x+h.w-rr},${h.y+h.h}H${h.x+rr}A${rr},${rr} 0 0 1 ${h.x},${h.y+h.h-rr}V${h.y+rr}A${rr},${rr} 0 0 1 ${h.x+rr},${h.y}Z`;
   s.zone.style.clipPath=`path(evenodd,"M${cx-r},${cy}a${r},${r} 0 1,0 ${2*r},0a${r},${r} 0 1,0 ${-2*r},0Z${hole}")`;s.zone.style.opacity=za.toFixed(3);document.body.classList.toggle('jl-zone-on',zr>300*S&&za>.5);
   spr('ring_core',FC.x,FC.y,zr*2/S,zr*2/S,0,za*(zr<1650*S?.9:0),{col:BLUE2});
   once('zone',()=>{shake(T,8);emit(FC.x,FC.y,30,400,.2,BLUE2);});}
  else{s.zone.style.opacity='0';document.body.classList.remove('jl-zone-on');}
  
  const ens=EN.filter(Boolean),cx=ens.length?ens.reduce((n,r)=>n+r.x+r.w/2,0)/ens.length:k.W/2,ey=ens.length?Math.max(...ens.map(r=>r.y+r.h)):FULL.y,CK={x:cx,y:(ey+FULL.y)/2};
  const cu=(T-(T_ZONE+.4))/.4,lastS=Math.max(...s.sph.filter(v=>v!=null),T_SPH[2]),cf=sm(cu)*(1-sm((T-(lastS+.6))/.4));
  if(cf>0){const spin=T<T_STOP?(T-T_ZONE)*9:(T_STOP-T_ZONE)*9,jit=T>=T_STOP&&T<T_STOP+.15?Math.sin(T*120)*.06:0;
   clock(CK.x,CK.y,150*S,T*.3,spin*.1-1.6+jit,spin-1.6+jit,cf*.85,.55);
   if(T>=T_STOP)once('stopfx',()=>{shake(T,10);emit(CK.x,CK.y,20,380,.1,'#ffffff');});
   const fu=T-T_STOP;if(fu>=0&&fu<.2)spr('flash',CK.x,CK.y,1400*eo(fu/.2),900*eo(fu/.2),0,1-fu/.2,{col:BLUE2});}
  
  EN.forEach((r,i)=>{if(!r)return;const p={x:r.x+r.w/2,y:r.y+r.h/2},u=T-s.sph[i],fe=1-sm((T-(U_DUR-.45))/.4);if(u<0)return;
   const kk=eo(u/.3),R=Math.max(r.w,r.h)*.72/S;
   g.save();g.globalAlpha=sm(u/.15)*fe;g.fillStyle='rgba(90,170,255,.35)';g.beginPath();g.roundRect(r.x,r.y,r.w,r.h,r.r||0);g.fill();g.restore();
   spr('glow_edge',p.x,p.y,R*2*kk,R*2*kk,0,.07*fe,{col:BLUE});spr('ring_core',p.x,p.y,R*2*kk,R*2*kk,0,.8*fe,{col:BLUE2});spr('circle_blur',p.x,p.y,R*2.1*kk,R*2.1*kk,0,.28*fe,{col:BLUE2});
   g.save();g.translate(p.x,p.y);g.rotate(-.5+i*.5);g.scale(1,.32);g.translate(-p.x,-p.y);spr('mc3',p.x,p.y,R*2.3*kk,R*2.3*kk,T*(i%2?1:-1),.9*fe,{col:BLUE2});g.restore();
   spr('heal',p.x-R*.3*S,p.y-R*.45*S,R*.9,R*.5,-.4,.3*fe,{col:'#ffffff'});
   once('sph'+i,()=>{shake(T,6);emit(p.x,p.y,16,320,.1,BLUE2);});
   if(u<.2)spr('flash',p.x,p.y,500*eo(u/.2),500*eo(u/.2),0,1-u/.2,{col:'#ffffff'});
   if(T>s.nextP&&fe>.5){s.nextP=T+.03;const an=rnd(0,6.283);emit(p.x+Math.cos(an)*R*.7*S,p.y+Math.sin(an)*R*.7*S,1,30,0,'#ffffff');}
   tag(p.x,r.y+r.h+22*S,u-.35,'FIGÉ · 1 TOUR','mc5',BLUE);});
  drawParts(dt);
  if(T>U_DUR-.05){s.zone.remove();document.body.classList.remove('jl-zone-on');}}
});


PK.define({who:isJulius,action:'chronoanastasis',cls:'attack-lunge',total:P_DUR+.1,fx:[],images:FXN.map(U),
 sfx:'assets/pk/julius-anastasis.mp3'+V,sfxGain:.95,
 setup(k){const s=this._g=newState(k);intro(k,'CHRONO ANASTASIS','PASSIF · JULIUS NOVACHRONO');
  
  const b=k.C0?.el;if(b){b.querySelector('.jl-ko')?.remove();const o=document.createElement('i');o.className='jl-ko';b.append(o);s.ko=o;setTimeout(()=>o.remove(),(P_DUR+1)*1000/sp());}},
 frame(k,T){const s=this._g,C=k.C0;if(!C)return;k.top(60);
  const S=s.S,dt=Math.max(0,Math.min(.05,T-s.last));s.last=T;const {g,spr,once,emit,drawParts,shake,tag,dmg2,dim,clock}=tools(k,s);
  const FULL=realRect(k,C.el,rectOf(C)),FC={x:FULL.x+FULL.w/2,y:FULL.y+FULL.h/2};
  const rev=sm((T-T_REV)/.5);if(s.ko){if(rev>=1)s.ko.remove();else s.ko.style.clipPath=`inset(0 0 ${(rev*100).toFixed(2)}% 0)`;}
  if(T<T_IGN-.18)return;
  dim(T,P_DUR,[FULL]);
  if(rev>0&&rev<1)spr('line_light',FC.x,FULL.y+FULL.h*(1-rev),FULL.w*1.6/S,16,0,1-sm((rev-.85)/.15),{col:GOLDL});
  if(T>=T_KO&&T<T_REV+.2)tag(FC.x,FULL.y+FULL.h+24*S,T-T_KO,'K.O.',null,'#ff4a4a');
  
  const ca=sm((T-T_CLOCK)/.5)*(1-sm((T-(T_REV+1.2))/.5)),cy=FULL.y-90*S;
  if(ca>0){const t=T-T_CLOCK,back=-(t*2+t*t*1.6);clock(FC.x,cy,230*S,-t*.4,back*.25,back*3,ca,.38);
   if(t>1.2)for(let n=1;n<=3;n++){const bb=-((t-n*.03)*2+(t-n*.03)**2*1.6);g.save();g.translate(FC.x,cy);g.scale(1,.38);g.translate(-FC.x,-cy);spr('line_light',FC.x,cy,320,18,bb*3,ca*.25/n,{col:BLUE2,ax:0});g.restore();}}
  
  const ra=sm((T-T_RAYS)/.3)*(1-sm((T-(T_REV+1.1))/.5));
  if(ra>0){const hh=FULL.h/S;for(let i=0;i<9;i++){const ox=(i-4)*26*S,fl=.6+.4*Math.sin(T*18+i*1.7);spr(i%2?'uplight1':'uplight2',FC.x+ox,FULL.y+FULL.h,60,hh+200,0,ra*fl*.8,{col:GOLDL,ay:1});}
   spr('pillar',FC.x,FULL.y+FULL.h+10*S,200,hh+260,0,ra*.25,{col:GOLDL,ay:1});
   if(T>s.nextP){s.nextP=T+.03;emit(FC.x+rnd(-110,110)*S,FULL.y-100*S,1,40,-1.2,GOLDL);}}
  
  const u=T-T_REV;
  if(u>=0){once('rev',()=>{shake(T,12);emit(FC.x,FC.y,40,480,.6,GOLDL);emit(FC.x,FC.y,20,360,.6,BLUE2);});
   const kk=eo(u/.5),fa=1-sm((u-.2)/.7);
   spr('flash',FC.x,FC.y,1200*kk,1200*kk,0,fa*.8,{col:GOLDL});spr('revive_ring',FC.x,FULL.y+FULL.h,200+500*kk,60+150*kk,0,1-kk,{col:GOLDL});spr('tornado',FC.x,FULL.y+FULL.h-10*S,260+300*kk,50+70*kk,0,fa,{col:'#ffffff'});
   const wa=sm(u/.4)*(1-sm((u-1.8)/.5));
   spr('wing2',FC.x-110*S,FC.y-10*S,220*(.8+.2*kk),-1,0,wa*.8,{col:GOLDL});spr('wing2',FC.x+110*S,FC.y-10*S,220*(.8+.2*kk),-1,0,wa*.8,{col:GOLDL,flip:true});
   spr('revive_slide',FC.x,FULL.y-20*S,70,-1,0,wa*.5,{col:GOLDL});
   dmg2(FC.x,FULL.y+60*S,'+ PV RESTAURÉS',(u-.3)/1.6,'#ffe28a');
   tag(FC.x,FULL.y+FULL.h+24*S,u-.9,'RETOUR À LA VIE','heal','#ffd36a');}
  drawParts(dt);}
});


if(typeof almightyRevive==='function'){const base=almightyRevive;almightyRevive=function(t){const was=t&&t.juliusRevived===true;const r=base.apply(this,arguments);
 try{if(r&&t&&t.juliusRose&&!was&&typeof storyImpact!=='undefined'&&storyImpact&&state?.story?.battle?.players?.includes(t))storyImpact.juliusNext={id:t.cardId};}catch{}return r;};}
if(typeof finishStoryAnimation==='function'){const base=finishStoryAnimation;finishStoryAnimation=function(){try{const imp=typeof storyImpact!=='undefined'?storyImpact:null,J=imp&&imp.juliusNext;
 if(J){delete imp.juliusNext;if(!state.story.battle?.result&&!(typeof reducedMotion==='function'&&reducedMotion())){const nxt={action:'chronoanastasis',player:J.id};const ms=window.pkMs?.(nxt);
  if(ms){if(imp.legendNext)nxt.legendNext=imp.legendNext;storyImpact=nxt;storyAnimating=true;storyFlash='';if(view==='combat')renderCombat();(typeof storyActDelay==='function'?storyActDelay:storyDelay)(ms,finishStoryAnimation);return;}}}}catch(e){console.warn('[pk] julius',e);}
 return base.apply(this,arguments);};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-julius.js");}
/* pk-gojo.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(!window.PK)return;
const V='?v=2911',D='assets/pk/img/gojo/',U=n=>D+n+'.webp'+V;
const IMG=['hole','radial','sphere','bsphere','ink1','ink2','ink3','ink4'];
const T_CUT=2.1,T_WARP=2.6,T_HYPER=2.8,T_PINK=3.7,T_SPH=3.75,T_BURST=4.45,T_INK=5.6,DUR=8.5;
(()=>{const id='pk-gojo-css';if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;
 s.textContent='body.pk-on-infinityvoid .gv-stage,body.pk-on-infinityvoid .void-bubble,body.pk-on-infinityvoid .tf-stage,body.pk-on-infinityvoid .tf-canvas{display:none!important}'
 +'html body.pk-on-infinityvoid .story-fighter.uses-void:not(#_a)>button,html body.pk-on-infinityvoid .story-fighter.void-freeze-enter:not(#_a)>button{animation:none!important}'
 +'html body.pk-on-infinityvoid .void-buff-pop:not(#_a){animation-duration:calc(8.5s * var(--battle-time,1))!important}'
 +'html body .story-battle:has(.uses-void):not(#_a){--hit-moment:calc(4.5s * var(--battle-time,1))!important;--counter-moment:calc(8.1s * var(--battle-time,1))!important;--player-fall:calc(8.4s * var(--battle-time,1))!important}'
 +'body.gj-intro .story-battle .story-actions{opacity:0!important;transition:opacity .15s}';document.head.append(s);})();
const c01=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=c01(v);return v*v*(3-2*v);},eo=v=>1-Math.pow(1-c01(v),3),ei=v=>Math.pow(c01(v),2);
const TC=new Map();function tint(img,col){const k=img.src+col;let c=TC.get(k);if(c)return c;c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TC.set(k,c);return c;}
const isGojo=c=>typeof isGojoName==='function'?isGojoName(c,c):/gojou?/.test(String(c?.name||'').toLowerCase().replace(/[^a-z]/g,''));


const INKS=[{n:'ink1',x:.24,y:.78,w:.74,r:-4,t:5.6},{n:'ink2',x:.8,y:.62,w:.62,r:6,t:5.85},{n:'ink3',x:.2,y:.24,w:.5,r:172,t:6.1},{n:'ink4',x:.84,y:.2,w:.42,r:-8,t:6.35},{n:'ink2',x:.45,y:.5,w:.55,r:188,t:6.6},{n:'ink1',x:.62,y:.88,w:.6,r:12,t:6.85}];

PK.define({who:c=>isGojo(c),action:'infinityvoid',cls:'uses-void',btn:'.void-skill',total:DUR+.05,realtime:false,
 fx:['card_warp_a','fx_story_shock1'],images:IMG.map(U),
 when(imp){try{const c=typeof cardById==='function'?cardById(imp.player):null;return !c||isGojo(c);}catch{return true;}},
 sfx:'assets/pk/gojo-void.mp3'+V,sfxGain:.95,
 setup(k){const C=k.C0,F=k.F0;const CA=C?.el?.querySelector('img')?.getAttribute('src')||'';
  k.cutin({t0:.05,dur:T_CUT,col:'#5fd2ff',rot:-6,tops:[.02,.58],hs:[.4,.4],bar:.495,jy:.43,ty:.447,tilt:true,imgs:[{src:CA,pos:'50% 30%',z:1.15},{src:CA,pos:'50% 62%',z:1}],title:'INFINITY VOID',sub:'RYOIKI TENKAI · SATORU GOJO'});
  const sp=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;document.body.classList.add('gj-intro');setTimeout(()=>document.body.classList.remove('gj-intro'),(T_CUT+.2)*1000/sp);
  const cyan=[.55,.88,1];
  k.fx('F','card_warp_a',{t0:T_WARP,x:C.x,y:C.y,size:C.h*2.1,tint:cyan,fo:.25});
  k.fx('F','fx_story_shock1',{t0:T_WARP+.06,x:C.x,y:C.y,size:C.h*2.6,tint:cyan,fo:.3});
  F.forEach((f,i)=>{if(!f)return;k.fx('F','fx_story_shock1',{t0:T_BURST+.05+i*.08,x:f.x,y:f.y,size:f.h*2.2,tint:cyan,fo:.3});});
  k.shake(T_WARP,.3,6);k.shake(T_BURST+.05,.45,16);
  this._g={seeds:INKS.map((q,j)=>Array.from({length:7},(_,i)=>({u:((i*37+j*11)%100)/100,v:((i*61+j*29)%100)/100,d:((i*23+j*7)%9)*.03,s:.55+((i*41+j*13)%45)/100})))};},
 frame(k,T){const C=k.C0,F=k.F0.filter(Boolean),A=k.A,im=k.img,W=k.W,H=k.H,b=k.b2,g=k.f2;if(!C||!F.length)return;
  const I=n=>im[U(n)],avg=(a,key)=>a.reduce((s,p)=>s+p[key],0)/a.length;
  const fx=avg(F,'x'),fy=avg(F,'y'),M={x:fx,y:(fy+C.y)/2},diag=Math.hypot(W,H);
  const spr=(G,img,x,y,w,h,rot=0,a=1,mode='source-over')=>{if(!img||!img.width||a<=0)return;if(h==null)h=w*img.height/img.width;G.save();G.globalAlpha=c01(a);G.globalCompositeOperation=mode;G.translate(x,y);if(rot)G.rotate(rot*Math.PI/180);G.drawImage(img,-w/2,-h/2,w,h);G.restore();};
  if(T<T_CUT-.15)return;
  const out=1-sm((T-(DUR-.35))/.35);
  
  const dim=sm((T-(T_CUT-.15))/.5)*out;b.save();b.globalAlpha=dim*(T<T_HYPER?.55:.92);b.fillStyle='#02040b';b.fillRect(0,0,W,H);b.restore();
  
  const ch=sm((T-T_CUT)/.35)*(1-sm((T-T_HYPER-.1)/.3));if(ch>0){const pz=1+.06*Math.sin(T*18);spr(b,I('sphere'),C.x,C.y,C.h*1.55*pz,null,T*40,.75*ch,'lighter');}
  
  const hy=sm((T-T_HYPER)/.25)*(1-sm((T-T_BURST)/.3));
  if(hy>0){const rad=I('radial'),pink=sm((T-T_PINK)/.5);for(let i=0;i<3;i++){const ph=((T-T_HYPER)*1.3+i/3)%1,sz=diag*(.9+ph*.9),a=hy*Math.sin(ph*Math.PI)*(1+.6*sm((T-T_PINK)/.6));
    spr(b,rad,M.x,M.y,sz,sz,i*40+T*8,a*(1-pink*.55),'lighter');if(pink>0&&rad)spr(b,tint(rad,'#e48bff'),M.x,M.y,sz*1.04,sz*1.04,i*40+T*8+9,a*pink*.85,'lighter');}}
  
  if(T>T_SPH&&T<T_BURST+.35){const gr=eo((T-T_SPH)/(T_BURST-T_SPH)),bu=c01((T-T_BURST)/.35),rowH=Math.abs(fy-C.y)+C.h,sz=rowH*(.12+.95*gr)*(1+bu*1.6);
   spr(b,I('sphere'),M.x,M.y,sz,sz,T*90,(.25+.75*gr)*(1-ei(bu)),'source-over');spr(b,I('sphere'),M.x,M.y,sz*1.12,sz*1.12,-T*60,.45*(1-bu),'lighter');}
  
  const vo=sm((T-T_BURST)/.3)*(1-sm((T-7.4)/.5))*out;
  if(vo>0){const hl=I('hole');if(hl){const sc=Math.max(W/hl.width,H/hl.height)*1.25*(1+.07*c01((T-T_BURST)/2));spr(b,hl,W/2+(fx-W/2)*.6,fy,hl.width*sc,hl.height*sc,0,vo);}
   for(const f of F)spr(b,I('bsphere'),f.x,f.y,f.h*1.75,f.h*1.75,0,.95*vo);}
  
  const fr=sm((T-T_BURST-.08)/.25)*(1-sm((T-7.9)/.4));if(fr>0)for(const f of F)k.mv(f,{f:`brightness(${(1-.68*fr).toFixed(3)}) grayscale(${(.75*fr).toFixed(3)}) contrast(${(1+.15*fr).toFixed(3)})`});
  
  if(T>T_INK-.05){const s=this._g,fade=1-sm((T-8.0)/.4);
   if(fade>0){const oc=s.oc||(s.oc=document.createElement('canvas'));if(oc.width!==Math.round(W)||oc.height!==Math.round(H)){oc.width=Math.round(W);oc.height=Math.round(H);}const x=oc.getContext('2d');x.clearRect(0,0,W,H);
    INKS.forEach((q,j)=>{const img=I(q.n);if(!img)return;const w=q.w*W,h=w*img.height/img.width,cx=q.x*W,cy=q.y*H;
     x.save();x.beginPath();for(const sd of s.seeds[j]){const p=eo((T-q.t-sd.d)/.55);if(p<=0)continue;const px=cx+(sd.u-.5)*w*.8,py=cy+(sd.v-.5)*h*.8;x.moveTo(px,py);x.arc(px,py,p*sd.s*w*.42,0,Math.PI*2);}x.clip();
     x.translate(cx,cy);x.rotate(q.r*Math.PI/180);x.drawImage(img,-w/2,-h/2,w,h);x.restore();});
    b.save();b.globalAlpha=fade;b.filter='brightness(1.35) contrast(1.1)';b.drawImage(oc,0,0,W,H);b.restore();}}
 }});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pk-gojo.js");}
/* tech-banner.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{if(typeof document==='undefined')return;
 const ACTIONS=new Set(['zanka','mugetsu','hunt','alter','slime','sun','almighty', 'door','fullpower','overlord',
   
  'vampiric','vampire','titan','enuma','berserk','arise','zawarudo','akaza','domination','neant','atomic','rika','xebec','orb','swap','mui','tornado','genjutsu','senpo','heaven','dslash','cannon','rinnegan']);
  
 const PICK={rinnegan:/RINNEGAN/,vampire:/NO LIFE KING/,berserk:/BERSERK/};
  
 const wants=imp=>!!imp&&(ACTIONS.has(imp.action)||imp.action==='skill'&&(imp.shiga===true||!(typeof pkHas==='function'&&pkHas(imp))&&special(imp)));
 const special=imp=>{try{const c=typeof cardById==='function'?cardById(imp.player):null;return !!(c&&typeof cardSpecialTechniques==='function'&&cardSpecialTechniques(c)?.list?.length);}catch{return false;}}; 
 const seen=new WeakSet();let queued=false;
  
 window.techBannerMs=imp=>wants(imp)&&!(typeof reducedMotion==='function'&&reducedMotion())?1700:0;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function host(b){const fs=document.fullscreenElement||document.webkitFullscreenElement;return b?.closest('dialog[open]')||(b&&fs?.contains(b)?fs:null)||b?.closest('.combat-expanded')||document.body;}
 function show(imp){const b=document.querySelector('#viewRoot .story-battle')||document.querySelector('.story-battle');if(!b)return false;
   const actor=b.querySelector('.uses-'+imp.action)||(Number.isInteger(imp.player)?b.querySelector('.story-fighter[data-fighter-id="'+imp.player+'"]'):null);const f=actor?.closest('.story-fighter')||actor;if(!f)return false;
  if(document.body.classList.contains('pk-on')||document.querySelector('.pk-cutin'))return true; 
  let card=null;try{card=window.pkFighterCard?pkFighterCard(f):null;}catch{}
  

  let cur=null;try{const id=Number(card?.cardId??card?.id??f.getAttribute('data-fighter-id'));cur=(typeof cardById==='function'&&Number.isFinite(id)?cardById(id):null);if(!cur||cur.name!==card?.name)cur=(typeof allCards!=='undefined'&&card?.name?allCards.find(c=>c.name===card.name&&(!card.rarity||c.rarity===card.rarity)):null)||cur;}catch{}
  const img=f.querySelector(':scope>button img')?.getAttribute('src')?.replace('/card-art/t/','/card-art/')||cur?.image||card?.image||f.querySelector('img.tcg-art,img')?.getAttribute('src')||'';
  const name=card?.shadowName||card?.name||f.querySelector('strong')?.textContent?.trim()||'';
  let t=null;try{const L=typeof cardSpecialTechniques==='function'&&card?cardSpecialTechniques(card)?.list:null;t=(PICK[imp.action]&&L?.find(x=>PICK[imp.action].test(x.name||'')))||L?.[0]||null;}catch{}
  if(!t?.name)return true;
  document.querySelector('.tb-cutin')?.remove();
  const el=document.createElement('div');el.className='tb-cutin'+(f.dataset.fighterSide==='enemy'?' is-foe':'');el.setAttribute('aria-hidden','true');el.style.setProperty('--tb',t.color||'#ffd36a');
  const sp=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;el.style.setProperty('--tbT',(1.7/sp).toFixed(2)+'s');
   
  el.innerHTML=`<div class="tb-st"><span class="tb-bg" style="background-image:url('${esc(img)}')"></span><span class="tb-im"><img src="${esc(img)}" alt="" draggable="false" style="object-position:50% 22%"></span></div><div class="tb-st"><span class="tb-bg" style="background-image:url('${esc(img)}')"></span><span class="tb-im"><img src="${esc(img)}" alt="" draggable="false" style="object-position:50% 60%"></span></div><div class="tb-gap"></div><div class="tb-ti${String(t.name||'').length>14?' tb-long':''}"><b data-no-i18n>${esc(t.name)}</b><small data-no-i18n>${esc(name)}</small></div>`;
  el.addEventListener('animationend',e=>{if(e.target===el)el.remove();});host(b).append(el);frame(el,img);
   document.body.classList.add('tb-on');const off=setInterval(()=>{let done=true;try{done=storyImpact!==imp||!storyAnimating;}catch{}if(done){clearInterval(off);document.body.classList.remove('tb-on');}},250);setTimeout(()=>el.remove(),4000);return true;}
 

 const FOCUS={'2d2d793746af7d84':[.40,.66] ,'34114f42ca69ef3c':[.22,.55] ,'d21d9234f9374e0b':[.36,.66] ,'a26dc216eb4f7193':[.39,.57] ,
  'dd46f352fcd4e022':[.27,.57] ,'7ef35e41face01ca':[.24,.49] ,'eab66cf04eaff4c8':[.15,.60] ,'cdbba42e9eb9fe80':[.41,.78] ,'57cb2ed2ebe13020':[.56,.80] ,
   '4820d10f2c6aebae':[.22,.52] ,'be59db22f44ab43f':[.55,.8] ,'5d004e70d9c50ba7':[.27,.6] ,'ac82ea3fa551bef5':[.45,.62] ,
  '7b0b9f93f9d70aba':[.3,.55] ,'737d77061f441a37':[.15,.45] ,'7285606d6e51a30b':[.37,.6] ,'f4f46d5a3e2fc448':[.3,.62] ,'85dc0f5278d53c1d':[.2,.75] ,
  '457130dd97859483':[.31,.55] ,'03d0b9d714defbfd':[.45,.7] ,'0610beed2b21e9bb':[.3,.55] ,'bf116f98a52bce0f':[.32,.62] ,'d31a39f51c2a1f06':[.41,.62] ,
  'effd9b2628929f9f':[.38,.72] ,'6d629c199dcdce1a':[.18,.55] ,'7e421417e99308bd':[.3,.55] ,'2fc93bba1d59560f':[.24,.58] ,'0110dc8a90f21bf7':[.48,.72] ,
  '4b167d3899456a6f':[.27,.5] ,'57ed9b4bc95d4fe3':[.48,.7] ,'5ee9803ac0a1100c':[.3,.55] };
 function frame(el,src){const m=String(src).match(/([0-9a-f]{16})\.webp/i),foc=(m&&FOCUS[m[1].toLowerCase()])||[.3,.62];
  el.querySelectorAll('.tb-st').forEach((st,i)=>{const im=st.querySelector('img');if(!im)return;const go=()=>{const nw=im.naturalWidth,nh=im.naturalHeight,sw=st.offsetWidth,sh=st.offsetHeight;if(!nw||!nh||!sw||!sh)return;
   const v=sh/(sw*nh/nw);if(v>=1)return; const e=foc[i]??.5,p=Math.max(0,Math.min(1,(e-v/2)/(1-v)));im.style.objectPosition='50% '+(p*100).toFixed(1)+'%';};
   if(im.complete)go();else im.addEventListener('load',go,{once:true});});}
 function check(){queued=false;try{if(typeof storyImpact==='undefined'||!storyImpact||typeof storyAnimating==='undefined'||!storyAnimating)return;const imp=storyImpact;
  if(seen.has(imp)||!wants(imp) )return;if(typeof reducedMotion==='function'&&reducedMotion()){seen.add(imp);return;}
   seen.add(imp);setTimeout(()=>{if(storyImpact===imp&&!show(imp))seen.delete(imp);},60);}catch{}}
 const root=document.getElementById('viewRoot')||document.body;
 new MutationObserver(()=>{if(!queued){queued=true;queueMicrotask(check);}}).observe(root,{childList:true,subtree:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"tech-banner.js");}
/* cagnotte-rappel.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 const LINK='https://www.leetchi.com/fr/c/developpement-de-yuro-1716238494?u=b73060cc-409d-4aa9-a8b7-01a18edd4882&utm_source=copylink&utm_medium=social_sharing&utm_id=post_creation';
 const ID='cagnotteRappel';
 let shown=false,lastLogClick=null;
 const DAY_KEY='yuro-cagnotte-rappel-jour',today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
 const seenToday=()=>{try{return localStorage.getItem(DAY_KEY)===today();}catch{return false;}};
 const heart='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.1 5.2 3 1.6-1.9 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21Z"/></svg>';
 const facts=[['100 %','pour le site'],['0','obligation'],['0','Pay-to-Win']];
 function html(){return `<div class="cgr-glow" aria-hidden="true"></div>
  <div class="cgr-card">
   <div class="cgr-sky" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div>
   <div class="cgr-top"><span class="cgr-kicker"><b aria-hidden="true">${heart}</b>Soutien · Cagnotte</span><button type="button" class="cgr-x" data-cgr-close aria-label="Fermer">×</button></div>
   <div class="cgr-hero"><span class="cgr-heart" aria-hidden="true">${heart}<span class="cgr-pulse"></span><span class="cgr-pulse is-late"></span></span>
    <div><h2 id="cgrTitle">Aide YURO <em>à grandir</em></h2>
    <p>On est deux étudiants, <b>Ismail (20 ans)</b> et <b>Matteo (18 ans)</b>. Une petite cagnotte nous aide à payer les serveurs et les outils qui font tourner le site.</p></div></div>
   ${typeof globalThis.yuroCagnotteGoalHTML==='function'?globalThis.yuroCagnotteGoalHTML():''}
   <ul class="cgr-facts">${facts.map(([b,t])=>`<li><b>${b}</b><small>${t}</small></li>`).join('')}</ul>
   <p class="cgr-note">Montant libre, paiement sécurisé sur Leetchi. Personne n’est obligé : ta présence compte déjà énormément.</p>
   <div class="cgr-act"><a class="cgr-go" href="${LINK}" target="_blank" rel="noopener noreferrer">${heart}<span>Soutenir YURO</span><i class="cgr-shine" aria-hidden="true"></i></a>
    <button type="button" class="cgr-later" data-cgr-close>Plus tard</button></div>
  </div>`;}
 function close(d){d.classList.add('is-leaving');setTimeout(()=>{try{d.close();}catch{}d.remove();},220);}
 function hiddenByBlocker(d){const cs=getComputedStyle(d),card=d.querySelector('.cgr-card');return cs.display==='none'||cs.visibility==='hidden'||!d.offsetHeight||!card||!card.offsetHeight||getComputedStyle(card).display==='none';}
 function open(){if(shown||document.getElementById(ID))return;shown=true;
  const d=document.createElement('dialog');d.id=ID;d.className='cgr';d.setAttribute('aria-labelledby','cgrTitle');d.innerHTML=html();document.body.append(d);
  try{d.showModal();}catch{d.remove();return;}
  try{localStorage.setItem(DAY_KEY,today());}catch{}
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(d.isConnected&&hiddenByBlocker(d)){try{d.close();}catch{}d.remove();}}));
  d.addEventListener('cancel',e=>{e.preventDefault();close(d);});
  d.addEventListener('click',e=>{if(e.target.closest('[data-cgr-close]')||e.target===d)close(d);});
  d.addEventListener('close',()=>setTimeout(()=>d.remove(),300));}
 
 document.addEventListener('click',e=>{const b=e.target.closest?.('#updateLogDialog button,#updateLogDialog a');if(b)lastLogClick=b;},true);
 
 const robot=()=>{try{return navigator.webdriver&&localStorage.getItem('yuro-cagnotte-rappel')!=='on';}catch{return !!navigator.webdriver;}};
 document.addEventListener('close',e=>{const t=e.target;if(!t||t.id!=='updateLogDialog'||shown||robot()||seenToday())return;
  const b=lastLogClick;lastLogClick=null;
  if(b&&b.matches('[data-u10-go],[data-u10-card],[data-u10-history],[data-u9-card],[data-view],[data-log-world],[data-log-collection]'))return;
  setTimeout(()=>{if(!document.querySelector('dialog[open]'))open();},260);},true);
 globalThis.openCagnotteRappel=()=>{shown=false;open();};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"cagnotte-rappel.js");}
globalThis.__yuroSkip=0;
