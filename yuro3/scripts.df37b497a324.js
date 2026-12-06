'use strict';
globalThis.__yuroBundleError||=function(e,f){try{if(typeof reportError==='function')reportError(e);else console.error('['+f+']',e);}catch(_){}};
/* booster-sounds.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){const alias={shimmer:'hover-pack',chime:'success',power:'pack-open'};
 function play(kind){if(typeof yuroSfx==='function')yuroSfx(alias[kind]||kind);}
 globalThis.yuroBoosterSound=play;let hoverAt=0;
 document.addEventListener('pointerover',e=>{if(typeof view==='undefined'||view!=='boosters')return;const p=e.target.closest?.('.boutique-pack-stage .blue-booster-pack,.bv4-pack');if(!p||Date.now()-hoverAt<1500)return;hoverAt=Date.now();play('shimmer');},{passive:true});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"booster-sounds.js");}
/* pulls-v2.js */
globalThis.__yuroSkip=0;
function yuroSafeAvatar(raw){raw=String(raw||'');try{if(/^\/api\/avatar\?p=[a-f0-9-]{36}$/i.test(raw))return raw;if(raw.startsWith('https://')){const u=new URL(raw);if(!u.username&&!u.password)return raw;}if(/^data:image\/(png|jpeg|webp|gif);base64,/i.test(raw)&&raw.length<400000)return raw;}catch{}return '';}
function yuroAvatarHTML(name,avatar,cls='yav',frame){const src=yuroSafeAvatar(avatar),initial=escapeHTML(String(name||'?').trim().slice(0,1).toUpperCase()||'?');let hue=0;for(const ch of String(name||''))hue=(hue*31+ch.charCodeAt(0))%360;const html=`<span class="${cls}" style="--yav-h:${hue}"><span aria-hidden="true">${initial}</span>${src?`<img src="${escapeHTML(src)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:''}</span>`;return frame&&typeof yuroFramed==='function'?yuroFramed(html,frame):html;}
if(!globalThis.__yuroSkip)try{document.addEventListener('error',e=>{if(e.target.matches?.('.yav img,.pv2-me img'))e.target.remove();},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pulls-v2.js");}
function yuroMyIdentity(){let name='',avatar='';try{const p=typeof readPlayerProfile==='function'?readPlayerProfile():{};name=p.name||'';avatar=p.avatar||'';}catch{}const u=typeof discordAccount!=='undefined'?discordAccount.user:null;return {name:name||u?.name||u?.username||'Toi',avatar:avatar||u?.avatar||''};}
if(!globalThis.__yuroSkip)try{pullCardsHTML=function(){if(!livePulls.length)return `<div class="pull-empty">✦<strong>${feedState==='loading'?'Chargement des tirages…':'Les grandes découvertes arrivent ici.'}</strong><p>Les cartes SSR, UR, LR et Transcendantes obtenues en booster apparaissent ici pour tous les joueurs.</p></div>`;
 return livePulls.slice(0,10).map((p,i)=>{const color=rarityColors[p.rarity]||'#ddd';return `<article class="pull-item pv2" style="--r:${color};--i:${i}"><div class="pull-card"><img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" loading="lazy"><span class="pull-tier">${escapeHTML(p.rarity)}</span><div><small>${escapeHTML(p.anime||'')}</small><strong>${escapeHTML(p.name)}</strong></div></div><div class="pull-player pv2-player">${yuroAvatarHTML('?',p.player_avatar)}<div><b>Joueur ***</b><small>${pullAge(p.created_at)}</small></div></div></article>`;}).join('');};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pulls-v2.js");}
const basePersonalBestPullsHTML=personalBestPullsHTML;
if(!globalThis.__yuroSkip)try{personalBestPullsHTML=function(){const me=yuroMyIdentity(),html=basePersonalBestPullsHTML();return html.replace('<span class="personal-best-period">2 H</span>',`<div class="pv2-me">${yuroAvatarHTML(me.name,me.avatar)}<span><b>${escapeHTML(me.name)}</b><small>Dernières 2 h</small></span></div>`);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pulls-v2.js");}
if(!globalThis.__yuroSkip)try{if(typeof view!=='undefined'&&view==='boosters'&&typeof renderBoosters==='function'){try{renderBoosters();}catch{}}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pulls-v2.js");}
/* friends-v2.js */
globalThis.__yuroSkip=0;
const friendsFind={mode:'name',q:'',results:[],loading:false,error:'',ctrl:null,timer:0};
let friendsTab='friends';
function fv2Avatar(f,cls='yav'){return typeof yuroAvatarHTML==='function'?yuroAvatarHTML(f.name,f.avatar,cls,f.frame):(typeof yuroFramed==='function'?yuroFramed(friendAvatarHTML(f),f.frame):friendAvatarHTML(f));}
const tcPid=f=>escapeHTML(String(f.id||'').replace(/-/g,''));
const tcId=f=>escapeHTML(String(f.id||''));
function tcAv(f,big){return '<span class="tc-av'+(big?' is-big':'')+'">'+fv2Avatar(f)+'</span>';}
function fv2ResultsHTML(){const s=friendsFind;if(s.q.trim().length<2)return '<p class="tc-hint"><b aria-hidden="true">探</b>Tape au moins 2 lettres du pseudo du joueur.</p>';if(s.loading&&!s.results.length)return '<p class="tc-hint"><span class="tc-spin" aria-hidden="true"></span>Recherche…</p>';if(s.error)return '<p class="tc-hint is-error" role="alert">'+escapeHTML(s.error)+'</p>';if(!s.results.length)return '<p class="tc-hint"><b aria-hidden="true">無</b>Aucun joueur ne correspond à « '+escapeHTML(s.q.trim())+' ».</p>';
 return '<ul class="tc-results">'+s.results.map((r,i)=>{const rel=r.relation;const action=rel==='accepted'?'<span class="tc-tag is-ok">✓ Déjà ami</span>':rel==='outgoing'?'<span class="tc-tag">Invitation envoyée</span>':rel==='incoming'?'<button type="button" class="tc-btn is-primary is-sm" data-friend-action="accept" data-friend-target="'+tcId(r)+'">Accepter</button>':'<button type="button" class="tc-btn is-primary is-sm" data-friend-action="request" data-friend-target="'+tcId(r)+'" data-fv2-request>＋ Ajouter</button>';return '<li class="tc-result" style="--i:'+Math.min(i,10)+'"><span class="tc-who" data-player-pid="'+tcPid(r)+'" role="button" tabindex="0" title="Voir le profil">'+tcAv(r)+'<strong>'+escapeHTML(r.name)+'</strong></span>'+action+'</li>';}).join('')+'</ul>';}
function fv2PaintResults(){const box=document.getElementById('fv2Results');if(box)box.innerHTML=fv2ResultsHTML();}
async function fv2Search(){const s=friendsFind,q=s.q.trim();s.ctrl?.abort();if(q.length<2){s.results=[];s.loading=false;s.error='';fv2PaintResults();return;}const ctrl=new AbortController();s.ctrl=ctrl;s.loading=true;s.error='';fv2PaintResults();try{const r=await fetch('/api/friends?q='+encodeURIComponent(q),{credentials:'same-origin',cache:'no-store',signal:ctrl.signal}),d=await r.json();if(!r.ok||d.error)throw Error(d.error||'Recherche indisponible.');if(ctrl!==s.ctrl)return;s.results=Array.isArray(d.results)?d.results:[];}catch(e){if(e.name==='AbortError')return;s.error=e.message;s.results=[];}finally{if(ctrl===s.ctrl){s.loading=false;s.ctrl=null;fv2PaintResults();}}}
function fv2RowHTML(f,i){const ok=f.status==='accepted',name=escapeHTML(f.name);
 const status=ok?'<i class="tc-dot" aria-hidden="true"></i>Ami · prêt pour un duel':f.incoming?'Souhaite devenir ton ami':'Invitation envoyée';
 const acts=ok?'<button type="button" class="tc-btn is-primary is-sm" data-friend-chat="'+tcId(f)+'" aria-label="Écrire à '+name+'">✉ Message</button><button type="button" class="tc-btn is-sm" data-friend-duel="'+tcId(f)+'" aria-label="Défier '+name+' en duel">⚔ Duel</button><button type="button" class="tc-btn is-sm" data-friend-bt="'+tcId(f)+'" data-friend-name="'+name+'" aria-label="Défier '+name+' au blind test">♪ Blind test</button>'
  :f.incoming?'<button type="button" class="tc-btn is-primary is-sm" data-friend-action="accept" data-friend-target="'+tcId(f)+'">✓ Accepter</button><button type="button" class="tc-btn is-sm" data-friend-action="decline" data-friend-target="'+tcId(f)+'">Refuser</button>'
  :'<button type="button" class="tc-btn is-sm" data-friend-action="cancel" data-friend-target="'+tcId(f)+'">Annuler l’invitation</button>';
 const more=ok?'<details class="tc-more"><summary aria-label="Plus d’options pour '+name+'">⋯</summary><div class="tc-menu"><button type="button" data-player-pid="'+tcPid(f)+'">◎ Voir le profil</button><button type="button" class="is-danger" data-friend-action="remove" data-friend-target="'+tcId(f)+'">✕ Retirer cet ami</button></div></details>':'';
 return '<li class="tc-card'+(f.id===friendsUI.peer?' is-open':'')+(ok?'':f.incoming?' is-incoming':' is-outgoing')+'" style="--i:'+Math.min(i,10)+'"'+(ok?' data-friend-search="'+escapeHTML(normalize(f.name))+'"':'')+'><span class="tc-who" data-player-pid="'+tcPid(f)+'" role="button" tabindex="0" title="Voir le profil de '+name+'">'+tcAv(f)+'</span><div class="tc-id"><strong title="'+name+'">'+name+'</strong><small>'+status+'</small></div><div class="tc-acts">'+acts+more+'</div></li>';}
function tcSection(title,k,list,empty){return '<section class="tc-group"><h3 class="tc-h"><b aria-hidden="true">'+k+'</b>'+title+'<small>'+list.length+'</small></h3>'+(list.length?'<ul class="tc-cards">'+list.map(fv2RowHTML).join('')+'</ul>':'<p class="tc-none">'+empty+'</p>')+'</section>';}
if(!globalThis.__yuroSkip)try{renderFriends=function(){const d=friendsUI.data,all=d?.friends||[],peer=all.find(f=>f.id===friendsUI.peer&&f.status==='accepted'),accepted=all.filter(f=>f.status==='accepted'),incoming=all.filter(f=>f.incoming&&f.status==='pending'),outgoing=all.filter(f=>!f.incoming&&f.status==='pending'),s=friendsFind,tab=friendsTab;
 const tabs=[['friends','友','Amis',accepted.length,false],['requests','請','Demandes',incoming.length+outgoing.length,incoming.length>0],['add','探','Ajouter','',false]].map(([t,k,l,n,hot])=>'<button type="button" class="tc-tab'+(tab===t?' is-on':'')+'" data-tc-tab="'+t+'" aria-pressed="'+(tab===t)+'"><b aria-hidden="true">'+k+'</b><span>'+l+'</span>'+(n!==''?'<small>'+n+'</small>':'')+(hot?'<i class="tc-ping" aria-label="'+incoming.length+' demande'+(incoming.length>1?'s':'')+' reçue'+(incoming.length>1?'s':'')+'"></i>':'')+'</button>').join('');
 let pane;
 if(!d&&!friendsUI.error)pane='<ul class="tc-cards is-loading" aria-hidden="true">'+'<li class="tc-card"><span class="tc-av"><span class="yav"></span></span><i class="tc-ghost"></i></li>'.repeat(3)+'</ul>';
 else if(!d)pane='<div class="tc-empty is-error" role="alert"><b aria-hidden="true">友</b><h3>Ton carnet n’a pas pu être ouvert.</h3><p>'+escapeHTML(friendsUI.error)+'</p><button type="button" class="tc-btn is-primary" data-friends-refresh>Réessayer</button></div>';
 else if(tab==='requests')pane=tcSection('Reçues','受',incoming,'Aucune demande reçue pour le moment.')+tcSection('Envoyées','送',outgoing,'Aucune invitation en attente.');
 else if(tab==='add')pane='<section class="tc-group tc-add"><h3 class="tc-h"><b aria-hidden="true">探</b>Ajouter un ami</h3><p class="tc-sub">Trouve un joueur par son pseudo YURO, ou colle son code ami.</p><nav class="tc-seg" aria-label="Mode d’ajout"><button type="button" data-fv2-mode="name" aria-pressed="'+(s.mode==='name')+'">Par pseudo</button><button type="button" data-fv2-mode="code" aria-pressed="'+(s.mode==='code')+'">Par code</button></nav>'
  +(s.mode==='name'?'<label class="tc-search"><span aria-hidden="true">⌕</span><span class="sr-only">Pseudo du joueur</span><input id="fv2Search" type="search" autocomplete="off" maxlength="32" placeholder="Pseudo du joueur…" value="'+escapeHTML(s.q)+'"></label><div id="fv2Results" class="tc-found" aria-live="polite">'+fv2ResultsHTML()+'</div>'
   :'<form id="friendAddForm" class="friend-add tc-code-form"><label class="sr-only" for="friendCode">Code ami</label><input id="friendCode" name="target" pattern="[a-fA-F0-9-]{36}" minlength="36" maxlength="36" required placeholder="Code ami (36 caractères)" autocomplete="off"><button class="tc-btn is-primary">＋ Ajouter</button></form>')
  +'<div class="tc-mycode"><small>Mon code ami</small><code>'+escapeHTML(d.accountId||'—')+'</code><button type="button" class="tc-btn is-sm" data-copy-friend-code '+(!d.accountId?'disabled':'')+'>Copier</button></div></section>';
 else pane='<section class="tc-group"><label class="tc-search is-sm"><span aria-hidden="true">⌕</span><span class="sr-only">Rechercher dans tes amis</span><input id="friendsSearch" type="search" placeholder="Rechercher dans tes amis…" value="'+escapeHTML(friendsSearch)+'"></label>'+(incoming.length?'<button type="button" class="tc-notice" data-tc-tab="requests"><b aria-hidden="true">請</b><span>'+incoming.length+' demande'+(incoming.length>1?'s':'')+' d’ami en attente</span><i aria-hidden="true">→</i></button>':'')
  +(accepted.length?'<ul class="tc-cards">'+accepted.map(fv2RowHTML).join('')+'</ul><p class="friends-search-empty tc-none" hidden>Aucun ami ne correspond.</p>':'<div class="tc-empty"><b aria-hidden="true">友</b><h3>Ton carnet est encore vierge.</h3><p>Cherche un joueur par son pseudo pour écrire ta première fiche.</p><button type="button" class="tc-btn is-primary" data-tc-tab="add">Ajouter un ami</button></div>')+'</section>';
 const convo=peer?'<header class="tc-convo-head"><button type="button" class="tc-back" data-tc-close aria-label="Fermer la conversation">←</button><span class="tc-who" data-player-pid="'+tcPid(peer)+'" role="button" tabindex="0" title="Voir le profil de '+escapeHTML(peer.name)+'">'+tcAv(peer)+'</span><div class="tc-id"><h3 title="'+escapeHTML(peer.name)+'">'+escapeHTML(peer.name)+'</h3><small>Conversation privée</small></div><button type="button" class="tc-btn is-sm" data-friend-duel="'+tcId(peer)+'">⚔ Défier</button><button type="button" class="tc-btn is-sm" data-friend-bt="'+tcId(peer)+'" data-friend-name="'+escapeHTML(peer.name)+'" aria-label="Défier '+escapeHTML(peer.name)+' au blind test">♪ Blind test</button></header><div id="friendMessages" class="tc-log" role="log" aria-label="Conversation avec '+escapeHTML(peer.name)+'"></div><form id="friendMessageForm" class="tc-compose"><label class="sr-only" for="friendText">Ton message</label><textarea id="friendText" name="text" maxlength="1000" rows="2" required placeholder="Écris à '+escapeHTML(peer.name)+'…">'+escapeHTML(friendsUI.draft)+'</textarea><button class="tc-btn is-primary">Envoyer</button></form><p class="tc-fine">100 derniers messages · actualisés toutes les 6 secondes</p>'
  :'<div class="tc-convo-empty"><b aria-hidden="true">文</b><h3>Une lettre à écrire ?</h3><p>Touche « Message » sur la fiche d’un ami pour ouvrir votre correspondance, ou « Duel » pour le défier avec ta Squad.</p></div>';
 $('viewRoot').innerHTML='<section class="tc'+(peer?' has-peer':'')+'"><header class="tc-sign"><span class="tc-seal" aria-hidden="true">友</span><div class="tc-sign-id"><h1 class="tc-title">Mes amis</h1><p>Ton carnet d’adresses : écris, défie, collectionne ensemble.</p></div><div class="tc-side"><ul class="tc-stock"><li><b>'+accepted.length+'</b><span>ami'+(accepted.length>1?'s':'')+'</span></li><li class="'+(incoming.length?'is-hot':'')+'"><b>'+incoming.length+'</b><span>reçue'+(incoming.length>1?'s':'')+'</span></li></ul><button type="button" class="tc-btn is-sm tc-refresh" data-friends-refresh aria-label="Actualiser">↻</button></div></header>'
  +'<p id="friendsStatus" class="tc-status" role="status">'+escapeHTML(d?friendsUI.error:'')+'</p>'
  +'<div class="tc-layout"><div class="tc-book"><nav class="tc-tabs" aria-label="Carnet">'+tabs+'</nav><div class="tc-leaf">'+pane+'</div></div><section class="tc-convo friend-conversation-v3" aria-label="Conversation">'+convo+'</section></div></section>';
  document.querySelector('.page-heading')?.classList.add('hidden');renderFriendMessages();filterFriendsList();if(!d&&!friendsUI.error&&!friendsUI.busy)loadFriends();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-v2.js");}
if(!globalThis.__yuroSkip)try{renderFriendMessages=function(){const box=$('friendMessages');if(!box)return;const messages=friendsUI.data?.messages||[],nearBottom=box.scrollHeight-box.scrollTop-box.clientHeight<60;const signature=messages.map(m=>m.id+':'+!!m.pending+':'+m.body).join(',');if(box.dataset.signature===signature)return;box.dataset.signature=signature;
 let lastDay='';box.innerHTML=messages.length?messages.map(m=>{const mine=m.sender===friendsUI.data.accountId,dt=new Date(m.created_at),day=m.pending?'':dt.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});const sep=day&&day!==lastDay?(lastDay=day,'<p class="tc-day"><span>'+escapeHTML(day)+'</span></p>'):'';
  return sep+'<article class="tc-msg'+(mine?' mine':'')+(m.pending?' is-pending':'')+'"><p>'+escapeHTML(m.body)+'</p><time>'+(m.pending?'Envoi en cours…':escapeHTML(dt.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})))+'</time></article>';}).join(''):'<p class="tc-none tc-first">Commencez votre correspondance.</p>';if(nearBottom)box.scrollTop=box.scrollHeight;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-v2.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(e.target.id!=='fv2Search')return;friendsFind.q=e.target.value;clearTimeout(friendsFind.timer);friendsFind.timer=setTimeout(fv2Search,280);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-v2.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{if(view!=='friends')return;const m=e.target.closest('[data-fv2-mode]');if(m){friendsFind.mode=m.dataset.fv2Mode;renderFriends();(document.getElementById(friendsFind.mode==='name'?'fv2Search':'friendCode'))?.focus();return;}
 const t=e.target.closest('[data-tc-tab]');if(t){friendsTab=t.dataset.tcTab;renderFriends();if(friendsTab==='add'&&friendsFind.mode==='name')document.getElementById('fv2Search')?.focus({preventScroll:true});return;}
 
 if(e.target.closest('[data-tc-close]')){friendsUI.controller?.abort();friendsUI.readVersion++;friendsUI.loading=false;friendsUI.peer='';friendsUI.draft='';friendsUI.messageId=null;renderFriends();return;}
 if(e.target.closest('[data-player-pid]'))e.target.closest('details.tc-more')?.removeAttribute('open');
 const add=e.target.closest('[data-fv2-request]');if(add){const r=friendsFind.results.find(x=>x.id===add.dataset.friendTarget);if(r)r.relation='outgoing';if(typeof yuroBoosterSound==='function')yuroBoosterSound('chime');}},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-v2.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('toggle',e=>{if(e.target.matches?.('details.tc-more')&&e.target.open)document.querySelectorAll('details.tc-more[open]').forEach(x=>{if(x!==e.target)x.removeAttribute('open');});},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-v2.js");}
if(!globalThis.__yuroSkip)try{if(view==='friends')renderFriends();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-v2.js");}
/* leaderboard-v2.js */
globalThis.__yuroSkip=0;
const lbCacheKey=()=>'yuro-ranking-cache-v3:'+String(globalThis.yuroCloudBootstrap?.accountId||'local');
function lbPreloadAvatars(data){const seen=new Set();for(const p of [...(data?.wealth||[]).slice(0,8),...(data?.players||[]).slice(0,8)]){const src=typeof yuroSafeAvatar==='function'?yuroSafeAvatar(p.avatar):'';if(src&&!seen.has(src)){seen.add(src);const img=new Image();img.decoding='async';img.referrerPolicy='no-referrer';img.src=src;}}}
if(!globalThis.__yuroSkip)try{try{const cached=JSON.parse(sessionStorage.getItem(lbCacheKey())||'null');if(cached&&Date.now()-cached.at<30*60000&&Array.isArray(cached.data?.players)){collectionRanking=cached.data;collectionRanking.__at=cached.at;lbPreloadAvatars(cached.data);}}catch{}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"leaderboard-v2.js");}
const lbBaseLoad=loadCollectionRanking;
let lbLoadStartedAt=0;
if(!globalThis.__yuroSkip)try{loadCollectionRanking=async function(){lbLoadStartedAt=Date.now();await lbBaseLoad();if(collectionRanking&&!collectionRankingError){collectionRanking.__at=Date.now();lbPreloadAvatars(collectionRanking);try{sessionStorage.setItem(lbCacheKey(),JSON.stringify({at:Date.now(),data:collectionRanking}));}catch{}}};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"leaderboard-v2.js");}
function lbStale(){return !collectionRanking||Date.now()-Math.max(collectionRanking.__at||0,lbLoadStartedAt)>60000;}
let lbPrefetchAt=0;
function lbPrefetch(){if(Date.now()-lbPrefetchAt<15000||collectionRankingLoading||!lbStale())return;lbPrefetchAt=Date.now();if(typeof developerMode!=='undefined'&&developerMode)return;loadCollectionRanking();}
if(!globalThis.__yuroSkip)try{['pointerover','touchstart','focusin'].forEach(t=>document.addEventListener(t,e=>{if(e.target.closest?.('[data-view="ranking"],#headerExtrasTrigger'))lbPrefetch();},{passive:true}));
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"leaderboard-v2.js");}
function lbAvatar(p){return '<span class="bz-av">'+(typeof yuroAvatarHTML==='function'?yuroAvatarHTML(p.name,p.avatar,'yav',p.frame):wealthAvatarHTML(p))+'</span>';}
function lbPct(p){return Math.round((p.owned||0)/Math.max(1,p.total||0)*100);}
function lbValue(p,wealth){return wealth?`<span class="bz-val"><b>${(p.ki||0).toLocaleString('fr-FR')}</b><small>ki</small></span>`:`<span class="bz-val"><b>${lbPct(p)}</b><small>%</small></span>`;}
function lbMyName(){try{if(typeof developerMode!=='undefined'&&developerMode)return '\u0000dev';const p=typeof readPlayerProfile==='function'?readPlayerProfile():null;return String(p?.name||'').trim();}catch{return '';}}
function lbMine(players){const n=lbMyName();if(!n)return null;if(n==='\u0000dev')return players[0]||null;return players.find(p=>String(p.name||'').trim()===n)||null;}
function lbLink(p){return p.id?` data-lb-player="${escapeHTML(p.id)}" role="button" tabindex="0" aria-label="Voir le profil de ${escapeHTML(p.name)}"`:'';}
function lbShort(n){n=Number(n)||0;const a=Math.abs(n),f=(v,u)=>(Math.floor(v*10)/10).toLocaleString('fr-FR',{maximumFractionDigits:1})+u;return a>=1e9?f(n/1e9,'Md'):a>=1e6?f(n/1e6,'M'):a>=1e4?f(n/1e3,'k'):n.toLocaleString('fr-FR');}
if(!globalThis.__yuroSkip)try{globalThis.yuroShortNumber=lbShort;
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"leaderboard-v2.js");}
const lbMetal={1:['金','Or'],2:['銀','Argent'],3:['銅','Bronze']};
function lbPodiumHTML(players,wealth,me){const slot=rank=>{const p=players.find(x=>x.rank===rank),[k,metal]=lbMetal[rank];
  if(!p)return `<li class="bz-banner is-${rank} is-empty"><span class="bz-stamp" aria-hidden="true">${k}</span><span class="bz-av"><span class="yav"><span>?</span></span></span><strong class="bz-name">Place libre</strong><span class="bz-val"><b>—</b></span><span class="bz-place">${rank}</span></li>`;
  return `<li class="bz-banner is-${rank}${p===me?' is-me':''}${p.id?' is-link':''}"${lbLink(p)}><span class="bz-stamp" title="${metal}" aria-hidden="true">${k}</span>${lbAvatar(p)}<strong class="bz-name" title="${escapeHTML(p.name)}">${escapeHTML(p.name)}</strong>${p===me?'<em class="bz-me">Toi</em>':''}${wealth?`<span class="bz-val" title="${(p.ki||0).toLocaleString('fr-FR')} ki"><b>${lbShort(p.ki)}</b><small>ki</small></span>`:lbValue(p,wealth)}<small class="bz-sub">${wealth?escapeHTML(p.title||'Collectionneur'):(p.owned||0)+' / '+(p.total||0)+' cartes'}</small><span class="bz-place" aria-label="${rank}${rank===1?'re':'e'} place">${rank}</span></li>`;};
 return `<ol class="bz-podium" aria-label="Podium">${slot(2)}${slot(1)}${slot(3)}</ol>`;}
function lbListHTML(players,wealth,me){const rest=players.filter(p=>p.rank>3);if(!rest.length)return '';
 return `<section class="bz-ledger" aria-label="Le registre"><header class="bz-ledger-head"><h2 class="bz-h"><b aria-hidden="true">録</b>Le registre</h2><span class="bz-fine">${wealth?'Ki disponibles':'Cartes uniques du catalogue'}</span></header><ol class="bz-list">${rest.map((p,i)=>`<li class="bz-row${p===me?' is-me':''}${p.id?' is-link':''}" style="--i:${Math.min(i,12)}"${lbLink(p)}><span class="bz-rank">${String(p.rank).padStart(2,'0')}</span>${lbAvatar(p)}<span class="bz-who"><strong title="${escapeHTML(p.name)}"><span>${escapeHTML(p.name)}</span>${p===me?'<em class="bz-me">Toi</em>':''}</strong>${wealth?`<small>${escapeHTML(p.title||'Collectionneur')}</small>`:`<i class="bz-bar" aria-hidden="true"><i style="width:${lbPct(p)}%"></i></i><small>${p.owned||0} / ${p.total||0} · ${(p.copies||0).toLocaleString('fr-FR')} ex.</small>`}</span>${lbValue(p,wealth)}</li>`).join('')}</ol></section>`;}
function lbYouHTML(players,wealth,me){if(me||!players.length||!lbMyName())return '';return `<p class="bz-you"><b aria-hidden="true">己</b><span>${wealth?`Ton solde : <strong>${(typeof state!=='undefined'?state.ki||0:0).toLocaleString('fr-FR')} ki</strong>. Encore un effort pour entrer au tableau.`:'Tu n’es pas encore dans le top 20 : chaque nouvelle carte unique te rapproche du tableau.'}</span></p>`;}
function lbSkeletonHTML(){return `<ol class="bz-podium is-loading" aria-hidden="true">${[2,1,3].map(r=>`<li class="bz-banner is-${r} is-empty"><span class="bz-stamp">${lbMetal[r][0]}</span><span class="bz-av"><span class="yav"></span></span><i class="bz-ghost"></i><i class="bz-ghost is-short"></i></li>`).join('')}</ol><ol class="bz-list is-loading" aria-hidden="true">${'<li class="bz-row"><i class="bz-ghost"></i></li>'.repeat(4)}</ol>`;}
if(!globalThis.__yuroSkip)try{renderLeaderboard=function(){const wealth=rankingMode==='ki',players=wealth?(collectionRanking?.wealth||[]):(collectionRanking?.players||[]),me=lbMine(players),dev=typeof developerMode!=='undefined'&&developerMode;
 const status=collectionRankingLoading&&!players.length?'Chargement…':collectionRankingError?'Classement indisponible':dev?'Aperçu local':(collectionRanking?.participants||0).toLocaleString('fr-FR')+' joueurs classés';
 const at=collectionRanking?.__at?new Date(collectionRanking.__at).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'';
 const tabs=[['ki','財','Fortune'],['collection','集','Collection']].map(([m,k,l])=>`<button type="button" class="bz-tab${rankingMode===m?' is-on':''}" data-ranking-mode="${m}" aria-pressed="${rankingMode===m}"><b aria-hidden="true">${k}</b><span>${l}</span></button>`).join('')+`<button type="button" class="bz-tab is-out" data-bz-ranked title="Classement Elo de l’arène Ranked"><b aria-hidden="true">戦</b><span>Ranked</span><i aria-hidden="true">↗</i></button>`;
 let body;
 if(collectionRankingError&&!players.length)body=`<div class="bz-empty is-error" role="alert"><b aria-hidden="true">番</b><h3>Le tableau n’a pas pu être affiché.</h3><p>${escapeHTML(collectionRankingError)}</p><button type="button" class="bz-btn is-primary" data-ranking-refresh ${collectionRankingLoading?'disabled':''}>Réessayer</button></div>`;
 else if(!players.length&&collectionRankingLoading)body=lbSkeletonHTML();
 else if(!players.length)body='<div class="bz-empty"><b aria-hidden="true">番</b><h3>Le tableau attend ses premiers noms.</h3><p>Ouvre des boosters et complète ta collection pour y graver le tien.</p></div>';
 else body=lbPodiumHTML(players,wealth,me)+lbYouHTML(players,wealth,me)+lbListHTML(players,wealth,me);
 $('viewRoot').innerHTML=`<section class="bz ${wealth?'is-ki':'is-col'}"><header class="bz-sign"><span class="bz-seal" aria-hidden="true">番</span><div class="bz-id"><h1 class="bz-title">Classement</h1><p>${wealth?'Les plus grandes fortunes en ki du Multivers.':'Les collections les plus complètes. Les exemplaires départagent les égalités.'}</p></div><div class="bz-side"><span class="bz-pill${collectionRankingLoading&&players.length?' is-busy':''}" role="status">${escapeHTML(status)}</span><button type="button" class="bz-btn is-ghost is-sm" data-ranking-refresh ${collectionRankingLoading?'disabled aria-busy="true"':''}>↻ Actualiser</button></div></header><nav class="bz-tabs" aria-label="Choisir le classement">${tabs}</nav>${collectionRankingError&&players.length?`<p class="bz-warn" role="alert">${escapeHTML(collectionRankingError)}</p>`:''}${body}${players.length?`<p class="bz-fine bz-foot">${wealth?'Tri par ki disponibles.':'Tri par cartes uniques possédées, puis par exemplaires.'} Top 20${at?' · mis à jour à '+at:''}.</p>`:''}</section>`;
 if((!collectionRanking||lbStale())&&!collectionRankingLoading&&!collectionRankingError)loadCollectionRanking();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"leaderboard-v2.js");}
if(!globalThis.__yuroSkip)try{if(typeof view!=='undefined'&&view==='ranking')renderLeaderboard();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"leaderboard-v2.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const a=e.target.closest?.('.bz [data-lb-player]');if(a&&typeof openSharedPlayerProfile==='function')openSharedPlayerProfile(a.dataset.lbPlayer);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"leaderboard-v2.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const a=e.target.closest?.('.bz [data-lb-player]');if(a&&typeof openSharedPlayerProfile==='function'){e.preventDefault();openSharedPlayerProfile(a.dataset.lbPlayer);}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"leaderboard-v2.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{if(!e.target.closest?.('.bz [data-bz-ranked]'))return;if(typeof state!=='undefined'&&state.story?.battle&&!state.story.battle.result){notify('Termine ou quitte ton combat actuel avant de changer de mode.');return;}
 storyMode='ranked';if(typeof rankedUI!=='undefined'){rankedUI.tab=rankedUI.data?.match?.status==='active'?'arena':'leaderboard';rankedUI.signature='';}try{sessionStorage.setItem('yuro-combat-mode','ranked');}catch{}await switchView('combat');});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"leaderboard-v2.js");}
/* vampire-sfx.js */
globalThis.__yuroSkip=0;
let vampireSfxPlayed,vampireRelease;
if(!globalThis.__yuroSkip)try{vampireSfxPlayed=new WeakSet();
vampireRelease={file:'assets/alucard-laugh.mp3',buffer:null,loading:null};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"vampire-sfx.js");}
function prepareVampireRelease(){if(vampireRelease.buffer||vampireRelease.loading)return vampireRelease.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;vampireRelease.loading=fetch(vampireRelease.file).then(r=>{if(!r.ok)throw Error('alucard audio');return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>vampireRelease.buffer=b).catch(()=>{vampireRelease.loading=null;});return vampireRelease.loading;}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',e=>{if(e.target?.closest?.('.story-battle')&&document.querySelector('.story-battle .vampire-skill'))prepareVampireRelease();},{capture:true,passive:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"vampire-sfx.js");}
function playVampireRelease(ctx,at,T){const go=buf=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.playbackRate.value=1;g.gain.value=.95;s.connect(g);g.connect(ctx.destination);const startAt=Math.max(ctx.currentTime,at),end=startAt+Math.min(buf.duration/s.playbackRate.value,T);g.gain.setValueAtTime(.95,Math.max(startAt,end-.4));g.gain.linearRampToValueAtTime(0,end);s.start(startAt);s.stop(end+.05);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};if(vampireRelease.buffer)go(vampireRelease.buffer);else{const p=prepareVampireRelease();if(p)p.then(b=>{if(b&&ctx.currentTime<at+.6)go(b);});}}
let vampireNoise=null,vampireVerb=null;
function vampireSfxBus(ctx){const comp=ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.knee.value=8;comp.ratio.value=6;comp.attack.value=.002;comp.release.value=.18;const master=ctx.createGain();master.gain.value=.9;master.connect(comp);comp.connect(ctx.destination);
 if(!vampireVerb||vampireVerb.context!==ctx){const len=Math.floor(ctx.sampleRate*1.6),ir=ctx.createBuffer(2,len,ctx.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2);}vampireVerb={context:ctx,buffer:ir};}
 const verb=ctx.createConvolver();verb.buffer=vampireVerb.buffer;const wet=ctx.createGain();wet.gain.value=.32;verb.connect(wet);wet.connect(master);return {ctx,master,verb,nodes:[comp,master,verb,wet]};}
function vampireNoiseBuffer(ctx){if(vampireNoise&&vampireNoise.sampleRate===ctx.sampleRate)return vampireNoise;const n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return vampireNoise=b;}
function vampireNoiseHit(bus,at,{dur=.2,vol=.5,type='lowpass',f0=2000,f1=400,q=.7,send=.6,attack=.002}={}){const {ctx,master,verb}=bus,src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=vampireNoiseBuffer(ctx);f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,at);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),at+dur);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol,at+attack);g.gain.exponentialRampToValueAtTime(.0001,at+dur);src.connect(f);f.connect(g);g.connect(master);if(send){const s=ctx.createGain();s.gain.value=send;g.connect(s);s.connect(verb);}src.start(at,Math.random()*1.5);src.stop(at+dur+.05);if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(src,g);}
function vampireTone(bus,at,{type='sine',f0=120,f1=40,dur=.2,vol=.6,send=.2,attack=.004}={}){const {ctx,master,verb}=bus,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f0,at);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),at+dur);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol,at+attack);g.gain.exponentialRampToValueAtTime(.0001,at+dur);o.connect(g);g.connect(master);if(send){const s=ctx.createGain();s.gain.value=send;g.connect(s);s.connect(verb);}o.start(at);o.stop(at+dur+.05);if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(o,g);}
function vampireBats(bus,at,dur){const {ctx,master}=bus,src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain(),lfo=ctx.createOscillator(),depth=ctx.createGain();src.buffer=vampireNoiseBuffer(ctx);f.type='bandpass';f.frequency.value=1400;f.Q.value=.9;g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.16,at+.15);g.gain.exponentialRampToValueAtTime(.0001,at+dur);lfo.frequency.value=17;depth.gain.setValueAtTime(.0001,at);depth.gain.exponentialRampToValueAtTime(.12,at+.15);depth.gain.exponentialRampToValueAtTime(.0001,at+dur);lfo.connect(depth);depth.connect(g.gain);src.connect(f);f.connect(g);g.connect(master);src.start(at);src.stop(at+dur+.05);lfo.start(at);lfo.stop(at+dur+.05);if(typeof trackTechniqueAudio==='function'){trackTechniqueAudio(src,g);}}
function playVampireSfx(impact){if(!impact||vampireSfxPlayed.has(impact)||!state.sound||document.hidden)return;vampireSfxPlayed.add(impact);const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource)return;
 const go=()=>{try{const bus=vampireSfxBus(ctx),bt=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),TT=3.8*bt,t0=ctx.currentTime+.02,at=sec=>t0+sec*bt;
  playVampireRelease(ctx,t0,TT);bus.master.gain.value=.7;
  vampireBats(bus,t0,Math.min(1.2,1.2*bt));vampireTone(bus,at(.05),{type:'sawtooth',f0:48,f1:36,dur:1.2*bt,vol:.07,send:.6});
  
  vampireNoiseHit(bus,at(.55),{dur:.75*bt,vol:.28,type:'bandpass',f0:300,f1:2200,q:1.4,send:1,attack:.6*bt});
  
  vampireTone(bus,at(1.45),{f0:70,f1:30,dur:1.6*bt,vol:.75,send:.6,attack:.09*bt});vampireNoiseHit(bus,at(1.4),{dur:1.1*bt,vol:.45,type:'lowpass',f0:900,f1:140,q:.6,send:1.3,attack:.12*bt});
  
  vampireNoiseHit(bus,at(1.55),{dur:1.9*bt,vol:.24,type:'bandpass',f0:420,f1:1300,q:2.4,send:1.1,attack:.3*bt});vampireTone(bus,at(1.55),{type:'sawtooth',f0:36,f1:58,dur:1.8*bt,vol:.08,send:.7});
  vampireNoiseHit(bus,at(3.05),{dur:.8*bt,vol:.2,type:'lowpass',f0:1200,f1:100,send:1,attack:.15*bt});
  setTimeout(()=>{for(const n of bus.nodes){try{n.disconnect();}catch{}}},(TT+2.5)*1000);}catch{}};
 if(ctx.state==='suspended')ctx.resume().then(go).catch(()=>{});else go();}
const positionStoryEffectsBeforeVampireSfx=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeVampireSfx.apply(this,arguments);try{if(storyAnimating&&storyImpact?.action==='vampire'){playVampireSfx(storyImpact);const arena=document.querySelector('.story-arena'),stage=arena?.querySelector('.vp-stage'),foes=[...(arena?.querySelectorAll('[data-fighter-side="enemy"]>button')||[])].map(b=>b.getBoundingClientRect()).filter(r=>r.width>0);if(arena&&stage&&foes.length){const a=arena.getBoundingClientRect(),l=Math.min(...foes.map(r=>r.left)),r=Math.max(...foes.map(r=>r.right)),t=Math.min(...foes.map(r=>r.top)),b=Math.max(...foes.map(r=>r.bottom)),w=Math.max(240,Math.min(a.width-20,r-l+90));stage.style.setProperty('--ex',(l+r)/2-a.left+'px');stage.style.setProperty('--ey',t+(b-t)*.62-a.top+'px');stage.style.setProperty('--ew',w+'px');const caster=arena.querySelector('.uses-vampire>button');if(caster){const c=caster.getBoundingClientRect(),cx=c.left+c.width/2-a.left,cy=c.top+c.height*.3-a.top,ex=(l+r)/2-a.left,ey=t+(b-t)*.62-a.top;stage.style.setProperty('--cx',cx+'px');stage.style.setProperty('--cy',cy+'px');stage.style.setProperty('--rang',(Math.atan2(ey-cy,ex-cx)+Math.PI/2)+'rad');stage.style.setProperty('--rlen',Math.max(60,Math.hypot(ex-cx,ey-cy))+'px');}}}}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"vampire-sfx.js");}
if(!globalThis.__yuroSkip)try{if(typeof vampireStageHTML==='function'){vampireStageHTML=function(){const bats=Array.from({length:22},(_,i)=>`<i style="--k:${i};--ox:${((i*67)%120)-60}px;--oy:${((i*41)%90)-45}px;--ar:${((i*29)%70)-35}px;--dl:${(i*37)%420}ms;--s:${(.6+((i*13)%50)/100).toFixed(2)}"><svg viewBox="0 0 22 12"><path d="${vampireBatPath}"/></svg></i>`).join('');
 const ribbons=[-1,-.45,.1,.6,1.1].map((k,i)=>`<path class="vd-rib r${i}" pathLength="100" d="M0 0 C ${-150*k} -90, ${130*k} -190, 0 -260"/>`).join('');
 const moon=`<svg viewBox="0 0 200 200"><defs><radialGradient id="vdMoon" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#ffd9d0"/><stop offset=".35" stop-color="#ff5a52"/><stop offset=".75" stop-color="#9c0b1a"/><stop offset="1" stop-color="#3c0008"/></radialGradient><radialGradient id="vdCrater" cx="40%" cy="40%" r="60%"><stop offset="0" stop-color="#5c0610" stop-opacity=".55"/><stop offset="1" stop-color="#5c0610" stop-opacity="0"/></radialGradient><radialGradient id="vdHalo"><stop offset=".45" stop-color="#ff2d45" stop-opacity=".55"/><stop offset=".7" stop-color="#ff2d45" stop-opacity=".12"/><stop offset="1" stop-color="#ff2d45" stop-opacity="0"/></radialGradient><clipPath id="vdMoonClip"><circle cx="100" cy="100" r="54"/></clipPath></defs><circle cx="100" cy="100" r="98" fill="url(#vdHalo)"/><circle cx="100" cy="100" r="54" fill="url(#vdMoon)"/><g clip-path="url(#vdMoonClip)"><circle cx="78" cy="82" r="13" fill="url(#vdCrater)"/><circle cx="118" cy="70" r="8" fill="url(#vdCrater)"/><circle cx="122" cy="118" r="16" fill="url(#vdCrater)"/><circle cx="86" cy="126" r="7" fill="url(#vdCrater)"/><circle cx="104" cy="98" r="5" fill="url(#vdCrater)"/><circle cx="126" cy="96" r="58" fill="#1a0004" opacity=".55" transform="translate(30 -6)"/></g><circle cx="100" cy="100" r="54" fill="none" stroke="#ffb3a8" stroke-opacity=".35" stroke-width="1.2"/><circle cx="100" cy="100" r="62" fill="none" stroke="#ff2d45" stroke-opacity=".25" stroke-width="1" stroke-dasharray="2 5"/><path d="M60 70 Q72 58 86 62" stroke="#ffe3dc" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
 const star=[0,1,2,3,4].map(k=>{const t=(k*144-90)*Math.PI/180;return (100+70*Math.cos(t)).toFixed(1)+','+(100+70*Math.sin(t)).toFixed(1);}).join(' ');
 const runes=Array.from({length:30},(_,k)=>{const t=k/30*Math.PI*2,x=100+93*Math.cos(t),y=100+93*Math.sin(t),r=(t*180/Math.PI+90).toFixed(1),v=k%4;return `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})" d="${['M-3 -4 L0 4 L3 -4','M-3 -4 H3 M0 -4 V4','M-3 4 Q0 -6 3 4','M-3 0 H3 M-2 -4 L2 4'][v]}"/>`;}).join('');
 const glyph=(x,y,d)=>`<path transform="translate(${x} ${y})" d="${d}"/>`;
 const sigil=`<svg viewBox="0 0 200 200"><defs><path id="vdRunes" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs><g class="o">${runes}</g><circle cx="100" cy="100" r="86" class="o"/><circle cx="100" cy="100" r="72" class="o"/><text><textPath href="#vdRunes">· RESTRICTION LEVEL ZERO · CROMWELL APPROVED · RELEASE ·</textPath></text><polygon points="${star}" class="o"/><circle cx="100" cy="100" r="70" class="o" stroke-dasharray="1 3"/><g class="o">${glyph(70,72,'M-5 -5 H5 M0 -5 V5 M-4 5 H4')}${glyph(130,72,'M-5 5 L0 -5 L5 5 M-3 1 H3')}${glyph(66,118,'M0 -6 V6 M-5 -2 H5 M-4 6 H4')}${glyph(134,118,'M-5 -5 V5 M0 -5 V5 M5 -5 V5 M-6 0 H6')}${glyph(100,132,'M-4 6 L0 -2 L4 6 M0 -2 V-6')}</g></svg>`;
 return `<div class="vp-stage vd" aria-hidden="true"><b class="vd-tint"></b><span class="vd-moon">${moon}<i class="vd-mist m1"></i><i class="vd-mist m2"></i></span><span class="vd-bats">${bats}</span><span class="vd-ribwrap"><svg viewBox="-200 -265 400 270" preserveAspectRatio="none" class="vd-ribsvg">${ribbons}</svg></span><span class="vd-sigil">${sigil}</span>${vampireAoeHTML()}<b class="vd-flash"></b></div>`;};}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"vampire-sfx.js");}
function vampireAoeHTML(){
 
 const eye=(i)=>`<svg viewBox="0 0 64 32"><defs><radialGradient id="vdIris${i}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff6b5a"/><stop offset=".55" stop-color="#e0001f"/><stop offset=".85" stop-color="#8a0012"/><stop offset="1" stop-color="#3a0006"/></radialGradient></defs><g class="vd-lid"><path d="M3 16 Q32 -5 61 16 Q32 37 3 16Z" fill="#fff6f2" stroke="#160003" stroke-width="2.4" stroke-linejoin="round"/><circle cx="32" cy="16" r="9.5" fill="url(#vdIris${i})" stroke="#3a0006" stroke-width="1.2"/><circle cx="32" cy="16" r="3.4" fill="#0a0002"/><circle cx="29.2" cy="13.2" r="1.6" fill="#fff" opacity=".9"/></g></svg>`;
 const eyes=Array.from({length:10},(_,i)=>`<i style="--a0:${i*36}deg;--dl:${i*60}ms;--bl:${(i*197)%900}ms">${eye(i)}</i>`).join('');
 const shards=Array.from({length:18},(_,i)=>`<i style="--rot:${Math.round(i*20+((i*53)%14)-7)}deg;--len:${60+(i*41)%80}px;--dl:${(i*61)%300}ms;--dark:${i%3?0:1}"></i>`).join('');
 const specks=Array.from({length:22},(_,i)=>`<i style="--sx:${(i*53)%100}%;--h:${50+(i*37)%110}px;--dl:${(i*83)%800}ms"></i>`).join('');
 const arcs=[[100,0,1.1,0],[80,14,.85,1],[56,30,1.3,0],[32,44,1,1]].map(([w,y,sp,rev],i)=>`<i class="aoe-arc" style="--w:${w}%;--y:${y}%;--sp:${sp};--i:${i}"><b style="animation-direction:${rev?'reverse':'normal'}"></b></i>`).join('');
 const ink=Array.from({length:9},(_,i)=>`<i style="--rot:${i*40+((i*29)%20)}deg;--d:${70+(i*37)%60}px;--dl:${(i*47)%200}ms;--s:${(.6+((i*31)%50)/100).toFixed(2)}"></i>`).join('');
 return `<div class="vp-aoe" aria-hidden="true"><b class="aoe-dark"></b><div class="aoe-core"><i class="aoe-ground g1"></i><i class="aoe-ground g2"></i><i class="aoe-dome"></i><span class="aoe-arcs">${arcs}</span><i class="aoe-swirl"></i><i class="aoe-swirl s2"></i><span class="aoe-shards">${shards}</span><i class="aoe-pillar"></i></div><b class="aoe-flash"></b></div>`;}
if(!globalThis.__yuroSkip)try{if(typeof vampireCasterHTML==='function'){vampireCasterHTML=function(){const eye=(i)=>`<svg viewBox="0 0 64 32"><defs><radialGradient id="vcIris${i}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff6b5a"/><stop offset=".55" stop-color="#e0001f"/><stop offset=".85" stop-color="#8a0012"/><stop offset="1" stop-color="#3a0006"/></radialGradient></defs><g class="vd-lid"><path d="M3 16 Q32 -5 61 16 Q32 37 3 16Z" fill="#fff6f2" stroke="#160003" stroke-width="2.4" stroke-linejoin="round"/><circle cx="32" cy="16" r="9.5" fill="url(#vcIris${i})" stroke="#3a0006" stroke-width="1.2"/><circle cx="32" cy="16" r="3.4" fill="#0a0002"/><circle cx="29.2" cy="13.2" r="1.6" fill="#fff" opacity=".9"/></g></svg>`;
 
 const spots=[[-96,-74,1,-8],[88,-104,.85,10],[-118,26,.9,6],[110,8,1.05,-6],[-64,112,.8,12],[74,96,.9,-10]];
 const eyes=spots.map(([x,y,z,r],i)=>`<i style="--x:${x}px;--y:${y}px;--z:${z};--r:${r}deg;--dl:${[0,260,120,380,200,460][i]}ms;--bl:${(i*197)%900}ms">${eye(i)}</i>`).join('');
 return `<span class="vd-aura" aria-hidden="true"><i></i><b></b></span><span class="vd-eyes" aria-hidden="true">${eyes}</span><span class="arise-manga-bubble vampire-bubble" role="status"><small>吸血鬼</small><b>VAMPIRE</b></span>`;};}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"vampire-sfx.js");}
/* cagnotte-objectif.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{globalThis.YURO_CAGNOTTE={objectif:200,recolte:0};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"cagnotte-objectif.js");}
if(!globalThis.__yuroSkip)try{globalThis.yuroCagnotteGoalHTML=function(){const c=globalThis.YURO_CAGNOTTE||{},goal=Math.max(1,Number(c.objectif)||200),got=Math.max(0,Number(c.recolte)||0);
 const pct=Math.min(100,got/goal*100),eur=v=>v.toLocaleString('fr-FR',{maximumFractionDigits:2})+' €';
 return `<div class="cgo" role="group" aria-label="Objectif de la cagnotte"><p class="cgo-top"><span class="cgo-k">Objectif</span><b class="cgo-got">${eur(got)}</b><span class="cgo-of">sur ${eur(goal)}</span><em class="cgo-pct">${Math.floor(pct)} %</em></p>
  <div class="cgo-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${got}" aria-valuetext="${eur(got)} réunis sur ${eur(goal)}"><b style="width:${pct}%"></b><i style="left:25%"></i><i style="left:50%"></i><i style="left:75%"></i></div>
  <p class="cgo-foot">${got>=goal?'Objectif atteint, merci à tous !':got>0?`Encore ${eur(goal-got)} pour atteindre l’objectif.`:'On part de zéro : chaque euro fait avancer la barre.'}</p></div>`;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"cagnotte-objectif.js");}
/* cagnotte-tab.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){const LINK='https://www.leetchi.com/fr/c/developpement-de-yuro-1716238494?u=b73060cc-409d-4aa9-a8b7-01a18edd4882&utm_source=copylink&utm_medium=social_sharing&utm_id=post_creation';
 if(typeof headings!=='undefined')headings.cagnotte=['SOUTIEN','Cagnotte','Soutenir le développement de YURO.'];
 const heart='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.1 5.2 3 1.6-1.9 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21Z"/></svg>';
 
 const navBtn=document.createElement('button');navBtn.type='button';navBtn.className='nav-item cagnotte-nav';navBtn.dataset.view='cagnotte';navBtn.innerHTML='<span class="nav-icon" aria-hidden="true">'+heart+'</span><span class="nav-copy"><b>Cagnotte</b><em>Soutenir YURO</em></span><span class="nav-chevron" aria-hidden="true">›</span>';
 const placeNav=()=>{const nav=document.querySelector('.primary-nav');if(!nav)return;const ev=nav.querySelector('.creator-event-nav');const anchor=ev?(ev.nextElementSibling?.matches('.creator-event-menu')?ev.nextElementSibling:ev):null;if(anchor){if(anchor.nextElementSibling!==navBtn)anchor.after(navBtn);}else if(!navBtn.isConnected)nav.append(navBtn);};
 placeNav();const primary=document.querySelector('.primary-nav');if(primary)new MutationObserver(placeNav).observe(primary,{childList:true});
 document.getElementById('headerExtrasPanel')?.querySelector('[data-view="cagnotte"]')?.remove();
 
 
 

  
 const sv=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
 const PICTO={all:sv('<circle cx="7" cy="7" r="2.6"/><circle cx="17" cy="17" r="2.6"/><path d="M19 5 5 19"/>'),free:sv('<path d="M12 20s-6.5-4-8.3-8C2.4 9 4.2 5.6 7.4 5.6c1.9 0 3.2 1 4.6 2.7 1.4-1.7 2.7-2.7 4.6-2.7 3.2 0 5 3.4 3.7 6.4C18.5 16 12 20 12 20Z"/>'),fair:sv('<path d="M12 4v16M7 20h10M5 7h14"/><path d="m5 7-3 6a3 3 0 0 0 6 0Z"/><path d="m19 7-3 6a3 3 0 0 0 6 0Z"/>'),clear:sv('<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),oath:sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>')};
 const promises=[['all','100 % pour le site','L’argent sert uniquement aux services qui font tourner YURO et aux outils de développement.'],['free','Jamais obligatoire','Personne n’est obligé de participer. Ta présence et ton soutien comptent déjà énormément.'],['fair','Pas de Pay-to-Win','Pas de skins payants ni d’avantages à acheter : tout le monde joue à armes égales.'],['clear','Transparence','On vous dit clairement où va chaque euro : dans le site, rien d’autre.']];
 const letter=['On voulait prendre quelques minutes pour vous parler d’un petit projet qui nous tient énormément à cœur.','Derrière ce projet, nous sommes simplement deux étudiants : <b>Ismail, 20 ans</b>, et <b>Matteo, 18 ans</b>. On a commencé cette aventure avec une idée, et aujourd’hui, on aimerait vraiment pouvoir la pousser le plus loin possible, avec vous.','On passe énormément de temps à développer le site, à corriger les bugs, à ajouter des fonctionnalités et à essayer de vous proposer la meilleure expérience possible. Mais tout cela a aussi un coût, notamment pour les services qu’on utilise afin de faire fonctionner le site et pour les outils qui nous aident à résoudre certains bugs parfois très compliqués.','C’est pour cette raison qu’on a décidé de lancer une petite cagnotte Leetchi. <b>L’argent récolté servira exclusivement au site et à son développement.</b> On tient vraiment à être transparents avec vous là-dessus.','Mais surtout, on veut que vous compreniez une chose : <b>personne n’est obligé de participer.</b> Chacun est libre de faire ce qu’il veut, et on ne veut absolument pas que quelqu’un se sente obligé de donner quoi que ce soit. Votre présence sur le serveur et votre soutien au projet sont déjà énormément appréciés.','Notre objectif, c’est aussi de garder un site accessible à tout le monde. On aimerait vraiment éviter au maximum de mettre des fonctionnalités payantes, que ce soit des skins, des avantages ou n’importe quoi d’autre.','<b>On ne veut pas d’un système Pay-to-Win.</b> On veut que tout le monde puisse profiter du site sans devoir sortir sa carte bancaire pour être avantagé.','On est deux étudiants qui essaient de faire grandir un projet qui nous passionne, et on aimerait sincèrement le pousser au maximum pour vous.','Merci à tous ceux qui nous soutiennent, de près ou de loin. Vous êtes la raison pour laquelle on continue à avancer.'];
 const ext='target="_blank" rel="noopener noreferrer"';
 function html(){return `<section class="cg3" aria-labelledby="cg3Title">
  <header class="cg3-sign"><span class="cg3-seal" aria-hidden="true">${heart}</span><div class="cg3-id"><span class="cg3-kicker">SOUTIEN · CAGNOTTE</span><h1 id="cg3Title" class="cg3-title">Aider YURO à grandir</h1><p>Deux étudiants, un projet qui les passionne, et une petite cagnotte pour faire tourner le site. Sans aucune obligation.</p></div><ul class="cg3-pills" aria-label="En bref"><li>Montant libre</li><li>Sans obligation</li></ul></header>
  <div class="cg3-desk">
   <article class="cg3-letter" aria-labelledby="cg3LetterTitle"><span class="cg3-letter-k">UN MOT DE L’ÉQUIPE</span><h2 id="cg3LetterTitle">Salut tout le monde !</h2>${letter.map(p=>`<p>${p}</p>`).join('')}<p class="cg3-thanks">Merci à vous, vraiment.</p>
    <footer class="cg3-signs"><div><span class="cg3-hanko" aria-hidden="true">I</span><span><b>Ismail</b><small>20 ans · co-créateur</small></span></div><div><span class="cg3-hanko" aria-hidden="true">M</span><span><b>Matteo</b><small>18 ans · co-créateur</small></span></div></footer></article>
   <aside class="cg3-side">
    ${typeof globalThis.yuroCagnotteGoalHTML==='function'?`<section class="cg3-goal">${globalThis.yuroCagnotteGoalHTML()}</section>`:''}
    <section class="cg3-ticket" aria-labelledby="cg3TicketTitle"><div class="cg3-ticket-main"><span class="cg3-ticket-k">BILLET DE SOUTIEN</span><h2 id="cg3TicketTitle">Montant libre</h2>
     <ul class="cg3-facts"><li><b>Leetchi</b>Paiement sécurisé</li><li><b>100 %</b>pour le site</li><li><b>0</b>obligation</li></ul>
     <a class="cg3-main" href="${LINK}" ${ext}>${heart}<span>Participer à la cagnotte</span></a><button type="button" class="cg3-btn" data-cagnotte-copy>Copier le lien Leetchi</button></div>
     <div class="cg3-stub" aria-hidden="true"><span class="cg3-stub-jp">MERCI</span><small>YURO</small></div></section>
    <section class="cg3-promises" aria-labelledby="cg3PromTitle"><h2 id="cg3PromTitle" class="cg3-h"><b aria-hidden="true">${PICTO.oath}</b>Nos engagements</h2><ol>${promises.map(([k,t,d])=>`<li><span class="cg3-stamp" aria-hidden="true">${PICTO[k]}</span><div><strong>${t}</strong><p>${d}</p></div></li>`).join('')}</ol></section>
   </aside>
  </div>
  <footer class="cg3-ps"><p><b>P.-S.</b> Un coup de pouce, seulement si tu le souhaites. Paiement sur Leetchi, montant libre, 100 % pour le site.</p><a class="cg3-btn is-dark" href="${LINK}" ${ext}>Ouvrir la cagnotte</a></footer>
 </section>`;}
 const prev=renderView;renderView=function(){if(view==='cagnotte'){document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');$('viewRoot').innerHTML=html();}else prev();};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-cagnotte-copy]');if(!b)return;navigator.clipboard?.writeText(LINK).then(()=>notify('Lien de la cagnotte copié ✓')).catch(()=>notify(LINK));});
 if(location.hash==='#cagnotte')switchView('cagnotte',{scroll:false});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"cagnotte-tab.js");}
/* minigames.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 if(typeof headings!=='undefined')headings.minigames=['DÉTENTE','Mini jeux','Deux défis rapides pour gagner du ki.'];
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fr=n=>(Number(n)||0).toLocaleString('fr-FR');
 const thumb=u=>typeof cardThumb==='function'?cardThumb(u):u;
 const sfx=(k,o)=>{try{if(typeof yuroSfx==='function')yuroSfx(k,o);}catch{}};
 const GAMES={
  blindtest:{kanji:'音',title:'Blind test anime',pitch:'Un extrait d’opening, d’ending ou de bande-son, quatre animés : trouve le bon avant la fin du temps. 8 extraits.',color:'#5cc8ff',perAnswer:200,questions:8},
  
  silhouette:{kanji:'誰',title:'Qui est-ce ?',pitch:'Un personnage caché sous les pixels, quatre noms : reconnais-le avant qu’il ne se dévoile. 8 personnages.',color:'#b78cff',perAnswer:150,questions:8}
 };
 
 const SIL_SECONDS=15,SIL_LEVELS=[12,18,26,38,56];    
 const DAILY_CAP=10000,BLIND_SECONDS=20,HURRY=5;   
 const ui={screen:'hub',game:null,round:null,i:0,answers:[],results:[],reveal:null,busy:false,practice:false,result:null,error:'',timer:0,deadline:0,audio:null,anim:'',confirm:false,paused:0,lastTick:0};

 
 const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1" fill="currentColor"/><circle cx="17.8" cy="13.8" r="1" fill="currentColor"/></svg>';
 const navBtn=document.createElement('button');navBtn.type='button';navBtn.className='nav-item minigames-nav';navBtn.dataset.view='minigames';
 navBtn.innerHTML='<span class="nav-icon" aria-hidden="true">'+icon+'</span><span class="nav-copy"><b>Mini jeux</b><em>Défis & blind test</em></span><span class="nav-chevron" aria-hidden="true">›</span>';
 const placeNav=()=>{const nav=document.querySelector('.primary-nav');if(!nav||nav.contains(navBtn))return;const after=nav.querySelector('.discord-nav')||nav.querySelector('.cagnotte-nav');if(after)after.after(navBtn);else nav.append(navBtn);};
 placeNav();

 
 const today=()=>{try{return new Intl.DateTimeFormat('fr-CA',{timeZone:'Europe/Paris'}).format(new Date());}catch{return new Date().toISOString().slice(0,10);}};
 const earnedToday=()=>{const m=typeof state!=='undefined'?state.minigames:null;return m&&m.day===today()?Math.max(0,Number(m.earned)||0):0;};
 const live=()=>typeof cloudIsLive==='function'&&cloudIsLive()&&typeof cloudIdentity==='function'&&!!cloudIdentity();
 
 const localPreview=()=>['localhost','127.0.0.1'].includes(location.hostname);
 const useApi=()=>live()||localPreview();
 const VOL_KEY='yuro-mg-volume',HIST_KEY='yuro-mg-blindtest-history';
 let volume=(()=>{try{const v=Number(localStorage.getItem(VOL_KEY));return Number.isFinite(v)&&v>=0&&v<=1&&localStorage.getItem(VOL_KEY)!==null?v:0.35;}catch{return 0.35;}})();
 function setVolume(v){volume=Math.max(0,Math.min(1,v));if(player)player.volume=volume;try{localStorage.setItem(VOL_KEY,String(volume));}catch{}}

 
 async function api(body){const r=await fetch('/api/minigames',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(15000)});const d=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(Error(d.error||'Mini-jeux momentanément indisponibles.'),{code:d.code,data:d});return d;}
 async function start(game){
  if(ui.busy)return;ui.busy=true;const gen=ui.gen=(ui.gen||0)+1;ui.error='';ui.game=game;stopAudio();
  
  document.querySelectorAll('[data-mg-start]').forEach(b=>{b.disabled=true;if(b.dataset.mgStart===game)b.textContent='Préparation…';});
  try{
   let round=null;
   if(useApi()){
    
    let h='';if(game==='blindtest')try{h=localStorage.getItem(HIST_KEY)||'';}catch{}
    try{const r=await fetch('/api/minigames?game='+game+(h?'&h='+encodeURIComponent(h):''),{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(15000)});const d=await r.json().catch(()=>({}));
     if(!r.ok)throw Error(d.error||'Mini-jeu momentanément indisponible.');round=d;
     if(game==='blindtest'&&typeof d.history==='string'&&d.history)try{localStorage.setItem(HIST_KEY,d.history);}catch{}}
    catch(e){throw e;}
   }else throw Error((game==='silhouette'?'« Qui est-ce ? »':'Le blind test')+' a besoin de ta connexion Discord : connecte-toi pour jouer.');
   
   if(game==='blindtest'&&round?.questions?.length){await preloadPosters(round.questions[0].choices.map(c=>c.series));preloadPosters(round.questions.slice(1).flatMap(q=>q.choices.map(c=>c.series)),20000);}
   if(gen!==ui.gen)return;Object.assign(ui,{screen:'play',game,round,i:0,answers:[],results:[],reveal:null,practice:!!round.practice||!live(),result:null,anim:'enter',confirm:false,streak:0,bestStreak:0});
  }catch(e){ui.error=e.message;ui.screen='hub';sfx('error');}
  finally{if(gen!==ui.gen)return;ui.busy=false;ui.silStep=-1;ui.silImg=null;render();if(ui.screen==='play'&&game==='blindtest')playQuestion();else if(ui.screen==='play'&&game==='silhouette')silQuestion();}
 }
 async function answer(choice){
  if(ui.busy||ui.reveal||ui.screen!=='play'||ui.confirm)return;const gen=ui.gen;ui.busy=true;clearInterval(ui.timer);
  const i=ui.i;ui.answers[i]=choice;
  
  try{const root=document.getElementById('viewRoot');root?.querySelector('.mg-choices')?.classList.add('is-wait');root?.querySelectorAll('[data-mg-answer]').forEach(b=>{b.disabled=true;if(Number(b.dataset.mgAnswer)===choice)b.classList.add('is-picked');});const left=root?.querySelector('.mg-left');if(left)left.classList.add('is-check');sfx('click');}catch{}
  try{
   if(!ui.round.token)throw Error('Cette partie a expiré. Lance une nouvelle partie.');
   {const rv=await api({action:'check',token:ui.round.token,i,choice});if(gen!==ui.gen)return;ui.reveal=rv;
    
    if(Number.isInteger(ui.reveal.choice))ui.answers[i]=ui.reveal.choice;}
   ui.results[i]=!!ui.reveal.correct;
   
   if(ui.reveal.correct){ui.streak=(ui.streak||0)+1;ui.bestStreak=Math.max(ui.bestStreak||0,ui.streak);sfx(ui.streak>=5?'reveal-ssr':ui.streak>=3?'reveal-sr':'success');}
   else{ui.streak=0;sfx('error');}
  }catch(e){if(e.code==='round-expired'){ui.error=e.message;ui.screen='hub';stopAudio();}else{ui.reveal={correct:false,answer:-1,error:e.message};ui.results[i]=false;}}
  finally{if(gen===ui.gen){ui.busy=false;ui.anim='reveal';render();}}
 }
 async function next(){
  
  if(ui.busy||!ui.reveal||ui.screen!=='play')return;stopAudio();
  if(ui.i+1<ui.round.questions.length){ui.i++;ui.reveal=null;ui.anim='enter';sfx('card-slide');render();if(ui.game==='blindtest')playQuestion();else if(ui.game==='silhouette')silQuestion();return;}
  await finish();
 }
 
 const BEST_KEY='yuro-mg-best';
 const bests=()=>{try{const b=JSON.parse(localStorage.getItem(BEST_KEY)||'{}');return b&&typeof b==='object'?b:{};}catch{return {};}};
 function keepRecord(r){if(!r||!Number.isFinite(Number(r.score)))return;const b=bests(),old=Number(b[ui.game])||0;r.bestStreak=ui.bestStreak||0;
  if(r.score>old&&r.score>0){r.newRecord=old>0;b[ui.game]=r.score;try{localStorage.setItem(BEST_KEY,JSON.stringify(b));}catch{}}}
 async function finish(){
  const total=ui.round.questions.length; 
  if(!ui.round.token){const right=ui.results.filter(Boolean).length;ui.result={score:right,total,reward:0,practice:true};keepRecord(ui.result);ui.screen='result';ui.anim='result';render();return;}
  const gen=ui.gen;ui.busy=true;render();
  try{
   if(live()&&typeof flushCloudSave==='function')await flushCloudSave();
   globalThis.yuroMarketBusy=true;
   
   const d=await api({action:'claim',token:ui.round.token,answers:ui.answers.map(a=>Number.isInteger(a)?a:-1)});
   if(live()&&d.save?.game&&typeof cloudReplaceAndReload==='function')await cloudReplaceAndReload(d,{explicit:true,quiet:true});
   ui.result=ui.practice?{...d,practice:true}:d;
   if(typeof updateStats==='function')try{updateStats();}catch{}
  }catch(e){ui.result={score:e.data?.score??ui.results.filter(Boolean).length,total,reward:0,error:e.message};}
  finally{globalThis.yuroMarketBusy=false;if(gen!==ui.gen)return;ui.busy=false;keepRecord(ui.result);ui.screen='result';ui.anim='result';render();}
 }
 
 function quit(){ui.gen=(ui.gen||0)+1;clearInterval(ui.timer);stopAudio();Object.assign(ui,{screen:'hub',round:null,reveal:null,result:null,error:'',confirm:false,anim:'enter',busy:false,paused:0});render();}

 
 
 
 const SILENCE='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
 let player=null;
 function unlockAudio(){try{if(!player){player=new Audio();player.preload='auto';}player.volume=volume;player.src=SILENCE;const p=player.play();if(p&&p.catch)p.catch(()=>{});}catch{}}
 function stopAudio(){clearInterval(ui.timer);ui.timer=0;ui.deadline=0;ui.paused=0;ui.playId=(ui.playId||0)+1;if(player){try{player.pause();}catch{}}ui.audio=null;ui.silImg=null;ui.silStep=-1;}
 
 function tryPlay(){const id=ui.playId,q=ui.round?.questions?.[ui.i];if(!player||!q)return;const p=player.play();const ok=()=>{if(id!==ui.playId||ui.reveal||ui.deadline||ui.confirm||player.src!==q.audio)return;const b=document.querySelector('[data-mg-play]');if(b)b.hidden=true;startTimer(BLIND_SECONDS*1000);};
  const blocked=()=>{if(id!==ui.playId||ui.reveal)return;const b=document.querySelector('[data-mg-play]');if(b)b.hidden=false;const t=document.querySelector('[data-mg-left]');if(t)t.textContent='en attente';};
  if(p&&p.then)p.then(ok,blocked);else ok();}
 const timerTotal=()=>ui.game==='silhouette'?SIL_SECONDS:BLIND_SECONDS;
 function paintTimer(){
  const total=timerTotal()*1000,left=Math.max(0,ui.deadline-Date.now()),sec=Math.ceil(left/1000),bar=document.querySelector('.mg-timer>i'),t=document.querySelector('[data-mg-left]'),box=document.querySelector('.mg-listen,.mg-sil-box');
  if(bar)bar.style.transform='scaleX('+(left/total)+')';if(t)t.textContent=sec+' s';
  if(sec<=HURRY&&sec>0){box?.classList.add('is-hurry');if(sec!==ui.lastTick){ui.lastTick=sec;sfx('tick');}}
  
  if(ui.game==='silhouette'){const step=Math.min(SIL_LEVELS.length-1,Math.floor((total-left)/total*SIL_LEVELS.length));if(step!==ui.silStep){ui.silStep=step;silDraw(SIL_LEVELS[step]);if(step>0)sfx('tick',{soft:true});}
   if(left<=total/2)document.querySelector('.mg-sil-hint')?.classList.add('is-on');}
  if(!left){clearInterval(ui.timer);answer(-1);}
 }
 
 let silSmall=null;
 function silDraw(level){
  const cv=document.querySelector('.mg-sil canvas'),img=ui.silImg;if(!cv||!img||!img.complete||!img.naturalWidth)return;
  const W=cv.width,H=cv.height,ctx=cv.getContext('2d');
  if(level>=999){ctx.imageSmoothingEnabled=true;ctx.drawImage(img,0,0,W,H);return;}
  const w=Math.max(2,level),h=Math.max(2,Math.round(level*H/W));silSmall=silSmall||document.createElement('canvas');silSmall.width=w;silSmall.height=h;
  const s=silSmall.getContext('2d');s.imageSmoothingEnabled=true;s.drawImage(img,0,0,w,h);ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,W,H);ctx.drawImage(silSmall,0,0,w,h,0,0,W,H);
 }
 
 function silMount(){
  const img=ui.silImg,cv=document.querySelector('.mg-sil canvas');if(!cv||!img?.naturalWidth||ui.silStep<0)return;
  const ratio=img.naturalHeight/img.naturalWidth||1.4;cv.width=240;cv.height=Math.round(240*Math.min(1.6,Math.max(1,ratio)));
  cv.closest('.mg-sil').classList.add('is-ready');silDraw(SIL_LEVELS[ui.silStep]);
  if(ui.deadline&&ui.deadline-Date.now()<=SIL_SECONDS*500)document.querySelector('.mg-sil-hint')?.classList.add('is-on');
 }
 function silQuestion(){
  clearInterval(ui.timer);ui.deadline=0;ui.paused=0;ui.silStep=-1;const q=ui.round?.questions?.[ui.i];if(!q?.img)return;
  const img=new Image();img.decoding='async';ui.silImg=img;const id=ui.i;
  img.onload=()=>{if(ui.silImg!==img||ui.i!==id||ui.screen!=='play'||ui.reveal)return;ui.silStep=0;silMount();
   if(!ui.confirm&&!document.hidden)startTimer(SIL_SECONDS*1000);else ui.paused=SIL_SECONDS*1000;};
  img.onerror=()=>{if(ui.silImg===img){const t=document.querySelector('[data-mg-left]');if(t)t.textContent='image indisponible';}};
  img.src=q.img;
  
  const nq=ui.round?.questions?.[ui.i+1];if(nq?.img){const p=new Image();p.decoding='async';p.src=nq.img;ui.silNext=p;}
 }
 function startTimer(ms){ui.deadline=Date.now()+ms;ui.lastTick=0;clearInterval(ui.timer);ui.timer=setInterval(paintTimer,200);paintTimer();}
 function playQuestion(){
  stopAudio();const q=ui.round?.questions?.[ui.i];if(!q?.audio)return;
  if(!player)unlockAudio();
  player.volume=volume;player.src=q.audio;ui.audio=player;
  tryPlay();
  
  const nq=ui.round?.questions?.[ui.i+1];if(nq?.audio)setTimeout(()=>{try{if(!ui.round||ui.round.questions[ui.i+1]!==nq)return;const pre=ui.preAudio||(ui.preAudio=new Audio());pre.muted=true;pre.preload='auto';if(pre.src!==nq.audio){pre.src=nq.audio;pre.load();}}catch{}},1200);
 }
 
 const timedRound=()=>!!ui.audio||(ui.game==='silhouette'&&ui.screen==='play');
 function pauseRound(){if(!timedRound()||ui.reveal||ui.paused)return;ui.paused=ui.deadline?Math.max(1,ui.deadline-Date.now()):-1;clearInterval(ui.timer);ui.deadline=0;if(ui.audio)try{ui.audio.pause();}catch{}}
 function resumeRound(){if(!timedRound()||ui.reveal||!ui.paused||ui.confirm||document.hidden)return;const left=ui.paused;ui.paused=0;
  if(ui.game==='silhouette'){if(left>0){startTimer(left);silDraw(SIL_LEVELS[Math.max(0,ui.silStep)]);}const box=document.querySelector('.mg-sil-box.is-paused');if(box){box.classList.remove('is-paused');const l=box.querySelector('.mg-left');if(l?.firstChild)l.firstChild.nodeValue='Ça se précise… ';}return;}
  if(left>0){const p=ui.audio.play();if(p&&p.catch)p.catch(()=>{});startTimer(left);}else tryPlay();}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseRound();else{resumeRound();const box=document.querySelector('.mg-listen.is-paused');if(box&&!ui.paused){box.classList.remove('is-paused');const l=box.querySelector('.mg-left');if(l&&l.childNodes[1])l.childNodes[1].nodeValue=' Écoute… ';}}});

 
 const capLine=()=>{if(!live())return '<p class="mg-cap is-off">Mode entraînement : connecte-toi avec Discord pour gagner du ki.</p>';const e=earnedToday(),pct=Math.min(100,Math.round(e/DAILY_CAP*100));return `<div class="mg-cap"><span>Ki gagné aujourd’hui</span><b>${fr(e)} / ${fr(DAILY_CAP)} ki</b><i style="--p:${pct}%"></i>${e>=DAILY_CAP?'<small>Plafond du jour atteint : tu peux continuer à jouer pour le plaisir.</small>':''}</div>`;};
 function hubHTML(){
  const rec=bests();
  return `<section class="mg mg-hub" aria-labelledby="mgTitle"><header class="mg-head"><span class="mg-seal" aria-hidden="true" lang="ja">遊</span><div><span class="mg-kicker">DÉTENTE · MINI JEUX</span><h1 id="mgTitle">Mini jeux</h1><p>Deux défis rapides. Chaque bonne réponse rapporte du ki, jusqu’à ${fr(DAILY_CAP)} ki par jour.</p></div></header>
  ${capLine()}${ui.error?`<p class="mg-error" role="alert">${esc(ui.error)}</p>`:''}
  <div class="mg-games">${Object.entries(GAMES).map(([id,g],k)=>`<article class="mg-game" style="--c:${g.color};--d:${k*90}ms"><span class="mg-game-k" aria-hidden="true" lang="ja">${g.kanji}</span><h2>${esc(g.title)}</h2><p>${esc(g.pitch)}</p><ul class="mg-game-facts"><li>${g.questions} questions</li><li>${live()?'+'+g.perAnswer+' ki par bonne réponse':'Sans ki (entraînement)'}</li>${id==='blindtest'?'<li>Extraits officiels Apple Music</li>':''}${Number(rec[id])>0?`<li class="is-rec">Record ${fr(rec[id])} / ${g.questions}</li>`:''}</ul><button type="button" class="mg-btn is-primary" data-mg-start="${id}" ${ui.busy?'disabled':''}>${ui.busy&&ui.game===id?'Préparation…':'Jouer'}</button></article>`).join('')}${typeof btrHubCard==='function'?btrHubCard(Object.keys(GAMES).length):''}${typeof dvHubCard==='function'?dvHubCard(Object.keys(GAMES).length+1):''}</div></section>`;
 }
 
 const flyKi=k=>{const r=ui.reveal;return r&&r.correct&&ui.answers[ui.i]===k?`<i class="mg-fly" aria-hidden="true">${ui.practice?'✓':'+'+GAMES[ui.game].perAnswer+' ki'}</i>`:'';};
 const keyHint=n=>`<p class="mg-keys" aria-hidden="true">Touches <kbd>1</kbd>${n>2?' à <kbd>'+n+'</kbd>':' ou <kbd>2</kbd>'} pour répondre · <kbd>Entrée</kbd> pour continuer</p>`;
 function progressHTML(){const n=ui.round.questions.length;return `<ol class="mg-steps" aria-label="Progression">${Array.from({length:n},(_,k)=>{const res=ui.results[k],cls=res===true?'is-ok':res===false?'is-ko':k===ui.i?'is-now':'';return `<li class="${cls}"></li>`;}).join('')}</ol>`;}
 
 
 
 let covers=null,coversAsked=false,coversP=null;
 function loadCovers(){if(coversAsked)return coversP;coversAsked=true;return coversP=fetch('/series-covers.json').then(r=>r.ok?r.json():null).then(j=>{if(!j){coversAsked=false;return;}covers=j;document.querySelectorAll('#viewRoot .mg-choices.is-posters img[data-series]').forEach(img=>{const u=coverFor(img.dataset.series);if(u){img.src=u;img.hidden=false;}});}).catch(()=>{coversAsked=false;});}
 const posterSeen=new Set();
 
 function preloadPosters(names,ms=2500){
  const until=new Promise(res=>setTimeout(res,ms));
  const work=(async()=>{await Promise.race([loadCovers()||Promise.resolve(),until]);
   await Promise.all(names.map(n=>{const u=coverFor(n);if(!u||posterSeen.has(u))return null;return new Promise(res=>{const im=new Image();im.referrerPolicy='no-referrer';im.decoding='async';im.onload=()=>{posterSeen.add(u);(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(res);};im.onerror=res;im.src=u;});}));})();
  return Promise.race([work,until]);
 }
 globalThis.mgPreloadPosters=preloadPosters;
 function coverFor(name){try{if(!covers||typeof series==='undefined')return '';const s=series.find(x=>x.name===name);const id=/^anilist-(\d+)$/.exec(s?.id||'')?.[1];const u=id&&covers[id];return typeof u==='string'&&/^https:\/\/s\d+\.anilist\.co\//.test(u)?u:'';}catch{return '';}}
 
 const WAVE='<span class="mg-wave" aria-hidden="true">'+Array.from({length:32},(_,k)=>`<i style="--k:${k}"></i>`).join('')+'</span>';
 function blindtestHTML(){loadCovers();
  const q=ui.round.questions[ui.i],r=ui.reveal;
  
  const reveal=r?.track?`<div class="mg-track">${r.track.cover?`<span class="mg-cover"><img src="${esc(thumb(r.track.cover))}" data-full="${esc(r.track.cover)}" alt="${esc(r.track.series)}"></span>`:''}<div><span class="mg-track-series">${esc(r.track.series)}</span><strong>${esc(r.track.title)}</strong><span>${esc(r.track.artist)}</span>${r.track.url?`<a href="${esc(r.track.url)}" target="_blank" rel="noopener noreferrer">Écouter sur Apple Music ↗</a>`:''}</div></div>`:'';
  const vol=`<label class="mg-vol"><span aria-hidden="true">${volume===0?'🔇':'🔈'}</span><span class="mg-sr">Volume des extraits</span><input type="range" min="0" max="100" step="5" value="${Math.round(volume*100)}" data-mg-volume aria-label="Volume des extraits"></label>`;
  const leftMs=ui.paused>0?ui.paused:ui.deadline?Math.max(0,ui.deadline-Date.now()):BLIND_SECONDS*1000;
  return `<div class="mg-listen ${ui.paused?'is-paused':''}">${r?'':`<div class="mg-timer" aria-hidden="true"><i style="transform:scaleX(${(leftMs/(BLIND_SECONDS*1000)).toFixed(3)})"></i></div>${WAVE}<p class="mg-left"><span class="mg-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span> ${ui.paused?'En pause':'Écoute…'} <b data-mg-left>${Math.ceil(leftMs/1000)} s</b></p><button type="button" class="mg-btn" data-mg-play hidden>▶ Lancer l’extrait</button>`}${reveal}${vol}</div>
  <div class="mg-choices is-posters">${q.choices.map((c,k)=>{const cls=r?(k===r.answer?'is-win':ui.answers[ui.i]===k?'is-lose is-shake':'is-dim'):'';return `<button type="button" class="mg-choice ${cls}" data-mg-answer="${k}" ${r||ui.busy?'disabled':''} style="--d:${k*60}ms"><span class="mg-poster">${coverFor(c.series)?`<img draggable="false" src="${esc(coverFor(c.series))}" data-series="${esc(c.series)}" alt="" loading="eager" decoding="async" referrerpolicy="no-referrer">`:`<img draggable="false" data-series="${esc(c.series)}" alt="" hidden referrerpolicy="no-referrer">`}</span><span>${esc(c.series)}</span>${flyKi(k)}</button>`;}).join('')}</div>`;
 }
 function silhouetteHTML(){
  const q=ui.round.questions[ui.i],r=ui.reveal,c=r?.card;
  const leftMs=ui.paused>0?ui.paused:ui.deadline?Math.max(0,ui.deadline-Date.now()):SIL_SECONDS*1000;
  
  const art=c?`<span class="mg-sil is-ready is-done" style="--r:${(typeof rarityColors!=='undefined'&&rarityColors[c.rarity])||'#a6a4b8'}"><img src="${esc(thumb(c.image))}" data-full="${esc(c.image)}" alt="${esc(c.name)}" draggable="false"></span><div class="mg-sil-card"><strong>${esc(c.name)}</strong><span>${esc(c.series)}</span><small>${esc(c.rarity||'')}</small></div>`
   :`<span class="mg-sil"><canvas width="240" height="336" aria-label="Personnage pixelisé"></canvas></span><p class="mg-sil-hint">Indice : <b>${esc(q.hint||'?')}</b></p>`;
  return `<div class="mg-sil-box ${ui.paused?'is-paused':''}">${r?'':`<div class="mg-timer" aria-hidden="true"><i style="transform:scaleX(${(leftMs/(SIL_SECONDS*1000)).toFixed(3)})"></i></div><p class="mg-left">${ui.paused?'En pause':'Ça se précise…'} <b data-mg-left>${Math.ceil(leftMs/1000)} s</b></p>`}${art}</div>
  <div class="mg-choices is-names">${q.choices.map((ch,k)=>{const cls=r?(k===r.answer?'is-win':ui.answers[ui.i]===k?'is-lose is-shake':'is-dim'):'';return `<button type="button" class="mg-choice ${cls}" data-mg-answer="${k}" ${r||ui.busy?'disabled':''} style="--d:${k*60}ms"><span>${esc(ch.name)}</span>${flyKi(k)}</button>`;}).join('')}</div>`;
 }
 function confirmHTML(){return ui.confirm?`<div class="mg-confirm" role="dialog" aria-modal="true" aria-labelledby="mgQuitTitle"><div class="mg-confirm-box"><span class="mg-seal" aria-hidden="true" lang="ja">退</span><h2 id="mgQuitTitle">Quitter la partie ?</h2><p>La partie en cours sera perdue${ui.practice?'':' et ne rapportera aucun ki'}.</p><div class="mg-next"><button type="button" class="mg-btn is-primary" data-mg-quit-cancel autofocus>Continuer</button><button type="button" class="mg-btn is-ghost" data-mg-quit>Quitter</button></div></div></div>`:'';}
 function playHTML(){
  const g=GAMES[ui.game],r=ui.reveal,n=ui.round.questions.length,last=ui.i+1>=n;
  const verdict=r?`<p class="mg-verdict ${r.correct?'is-ok':'is-ko'}" role="status">${r.error?esc(r.error):r.correct?'Bonne réponse !':ui.answers[ui.i]===-1?'Temps écoulé.':'Raté.'}${!r.error&&r.correct&&!ui.practice?` <b>+${g.perAnswer} ki</b>`:''}${r.correct&&ui.streak>=2?` <span class="mg-streak${ui.streak>=5?' is-hot':''}"><i aria-hidden="true">${ui.streak>=5?'炎':'連'}</i> Série ×${ui.streak}</span>`:''}</p>`:'';
  return `<section class="mg mg-play ${ui.anim?'is-'+ui.anim:''}" style="--c:${g.color}" aria-labelledby="mgPlayTitle"><header class="mg-play-head"><button type="button" class="mg-btn is-ghost is-sm mg-quit" data-mg-quit-ask aria-label="Quitter la partie">✕ Quitter</button><h1 id="mgPlayTitle"><span lang="ja" aria-hidden="true">${g.kanji}</span> ${esc(g.title)}</h1><span class="mg-count"><b>${ui.i+1}</b> / ${n}</span></header>${ui.practice?'<p class="mg-cap is-off">Entraînement : aucune récompense.</p>':''}${progressHTML()}
  ${ui.game==='silhouette'?'<p class="mg-ask">Qui se cache derrière les pixels ?</p>'+silhouetteHTML():'<p class="mg-ask">De quel animé vient cette musique ?</p>'+blindtestHTML()}
  ${r?'':keyHint(4)}${verdict}${r?`<div class="mg-next"><button type="button" class="mg-btn is-primary" data-mg-next ${ui.busy?'disabled':''}>${last?(ui.busy?'Calcul du score…':'Voir mon score'):'Question suivante →'}</button></div>`:''}${confirmHTML()}</section>`;
 }
 function resultHTML(){
  const g=GAMES[ui.game],d=ui.result||{},pct=d.total?d.score/d.total:0,title=pct===1?'Parfait !':pct>=0.7?'Très fort !':pct>=0.4?'Pas mal !':'À retenter !';
  const burst=pct>=0.4?`<span class="mg-burst" aria-hidden="true">${Array.from({length:14},(_,k)=>`<i style="--a:${k*360/14}deg;--k:${k%3}"></i>`).join('')}</span>`:'';
  return `<section class="mg mg-result is-result" style="--c:${g.color}" aria-labelledby="mgResTitle"><span class="mg-result-seal">${burst}<span class="mg-seal is-big" aria-hidden="true" lang="ja">${g.kanji}</span></span><h1 id="mgResTitle">${title}</h1>${d.newRecord?'<p class="mg-record" role="status"><i aria-hidden="true" lang="ja">新</i> Nouveau record !</p>':''}<p class="mg-score"><b data-mg-count="${Number(d.score)||0}">0</b> / ${fr(d.total)} bonnes réponses</p>${d.bestStreak>=2?`<p class="mg-best">Meilleure série : <b>×${d.bestStreak}</b></p>`:''}
  ${d.practice?'':d.error?`<p class="mg-error" role="alert">${esc(d.error)}</p>`:d.reward>0?`<p class="mg-reward">+<b data-mg-count="${d.reward}">0</b> ki</p>`:d.capReached?'<p class="mg-cap is-off">Plafond du jour atteint : reviens demain pour gagner du ki.</p>':'<p class="mg-cap is-off">Aucun ki cette fois.</p>'}
  ${capLine()}<div class="mg-next"><button type="button" class="mg-btn is-primary" data-mg-start="${ui.game}" ${ui.busy?'disabled':''}>Rejouer</button><button type="button" class="mg-btn is-ghost" data-mg-home>Autres mini-jeux</button></div></section>`;
 }
 
 function html(){if(typeof dvOpen==='function'&&dvOpen())return dvHTML(); if(typeof btrOpen==='function'&&btrOpen())return btrHTML();return ui.screen==='play'&&ui.round?playHTML():ui.screen==='result'?resultHTML():hubHTML();}
 
 function countUp(root){const els=root.querySelectorAll('[data-mg-count]');if(!els.length)return;const t0=performance.now(),dur=650;
  const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);for(const el of els)el.textContent=fr(Math.round(Number(el.dataset.mgCount)*e));if(p<1&&root.isConnected)requestAnimationFrame(step);};requestAnimationFrame(step);}
 function render(){
  if(typeof view==='undefined'||view!=='minigames')return;const root=document.getElementById('viewRoot');if(!root)return;
  if(typeof dvOpen==='function'&&dvOpen()&&typeof dvRender==='function'){dvRender(root);return;} const anim=ui.anim;root.innerHTML=html();ui.anim='';
  if(ui.screen==='play'&&ui.game==='silhouette'&&!ui.reveal)silMount();
  if(anim==='reveal'||anim==='result')countUp(root);
  
  if(anim==='result'&&ui.result){const d=ui.result,pct=d.total?d.score/d.total:0;sfx(pct===1?'reveal-lr':pct>=0.7?'win':pct>=0.4?'pack-chime':'loss');
   if(d.reward>0)setTimeout(()=>{if(view==='minigames')sfx('reward');},520);if(d.newRecord)setTimeout(()=>{if(view==='minigames')sfx('upgrade');},900);}
  if(ui.confirm)root.querySelector('[data-mg-quit-cancel]')?.focus();
 }
 globalThis.mgRender=render;globalThis.mgCover=n=>{loadCovers();return coverFor(n);};
 function askQuit(){if(ui.screen!=='play'||ui.busy)return quit();ui.confirm=true;pauseRound();sfx('menu-open');render();}
 function cancelQuit(){ui.confirm=false;resumeRound();render();} 

 const prev=renderView;renderView=function(){if(view==='minigames'){document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');render();return;}stopAudio();ui.confirm=false;return prev.apply(this,arguments);};
 document.addEventListener('click',e=>{
  if(typeof view==='undefined'||view!=='minigames')return;
  const s=e.target.closest('[data-mg-start]');if(s&&!s.disabled){if(s.dataset.mgStart==='blindtest')unlockAudio();sfx('stamp');start(s.dataset.mgStart);return;}
  const a=e.target.closest('[data-mg-answer]');if(a&&!a.disabled){answer(Number(a.dataset.mgAnswer));return;}
  if(e.target.closest('[data-mg-next]')){next();return;}
  if(e.target.closest('[data-mg-play]')){if(ui.audio)tryPlay();return;}
  if(e.target.closest('[data-mg-quit-ask]')){askQuit();return;}
  if(e.target.closest('[data-mg-quit-cancel]')){cancelQuit();return;}
  if(e.target.closest('[data-mg-quit],[data-mg-home]')){quit();return;}
  if(e.target.classList?.contains('mg-confirm')){cancelQuit();}
 });
 document.addEventListener('input',e=>{const v=e.target.closest?.('[data-mg-volume]');if(!v)return;setVolume(Number(v.value)/100);const ico=v.parentElement?.querySelector('span');if(ico)ico.textContent=volume===0?'🔇':'🔈';});
 
 document.addEventListener('keydown',e=>{if(e.key!=='Escape'||view!=='minigames'||ui.screen!=='play'||document.querySelector('dialog[open]'))return;e.preventDefault();ui.confirm?cancelQuit():askQuit();});
 
 document.addEventListener('keydown',e=>{if(typeof view==='undefined'||view!=='minigames'||ui.screen!=='play'||ui.confirm||e.repeat||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
  if(e.target.closest?.('input,textarea,select,[contenteditable="true"]'))return;
  const n=Number(e.key);if(!ui.reveal&&n>=1&&n<=4){const b=document.querySelector('[data-mg-answer="'+(n-1)+'"]');if(b&&!b.disabled){e.preventDefault();b.click();}return;}
  if(ui.reveal&&(e.key==='Enter'||e.key===' ')){const b=document.querySelector('[data-mg-next]');if(b&&!b.disabled){e.preventDefault();b.click();}}});
 
 let hoverAt=0;document.addEventListener('pointerover',e=>{if(view!=='minigames'||e.pointerType==='touch')return;const b=e.target.closest?.('.mg-pick:not(:disabled),.mg-choice:not(:disabled)');if(!b||b.contains(e.relatedTarget))return;const now=performance.now();if(now-hoverAt<160)return;hoverAt=now;sfx('hover-tile');});
 if(location.hash==='#minigames')switchView('minigames',{scroll:false});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"minigames.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',e=>{if(typeof view==='undefined'||view!=='minigames'||e.button!==0||e.pointerType==='touch')return;const b=e.target.closest?.('[data-mg-answer],[data-btr-answer]');if(!b||b.disabled)return;e.preventDefault();b.click();},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"minigames.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('dragstart',e=>{if(e.target.closest?.('.mg-choice'))e.preventDefault();},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"minigames.js");}
/* blindtest-ranked.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fr=n=>(Number(n)||0).toLocaleString('fr-FR');
 const thumb=u=>typeof cardThumb==='function'?cardThumb(u):u;
 const sfx=(k,o)=>{try{if(typeof yuroSfx==='function')yuroSfx(k,o);}catch{}};
 const API='/api/bt-ranked',ROUNDS=7,COLOR='#ff4d6d';
 const SILENCE='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
 const S={open:false,st:null,since:-1,boot:'',polling:false,offset:0,rtt:1e9,board:null,boardAt:0,error:'',busy:false,picked:null,seenRound:'',loadedAudio:'',readySent:'',playTimer:0,tick:0,lastPhase:'',interrupted:''};
 let player=null;
 const rank=elo=>typeof rankedRank==='function'?rankedRank(elo):{label:'',name:'',color:'#c8c8c8',progress:0,next:null,elo};
 const badge=(r,small)=>typeof rankedBadgeHTML==='function'?rankedBadgeHTML(r,small):'';
 const serverNow=()=>Date.now()+S.offset;
 const inGame=()=>S.st&&(S.st.status==='lobby'||S.st.status==='queue'||S.st.status==='invite'||(S.st.status==='match'&&!S.st.match?.result));
 globalThis.btrOpen=()=>S.open&&typeof view!=='undefined'&&view==='minigames';
 const redraw=()=>{if(typeof mgRender==='function')mgRender();};

 
 function apply(d,t0,t1,timed){
  if(!d||typeof d!=='object')return;
  
  if(timed&&Number.isFinite(d.now)){const rtt=t1-t0;if(rtt<S.rtt*1.25||rtt<120){S.rtt=Math.min(S.rtt,rtt);S.offset=d.now-(t0+t1)/2;}}
  if(S.boot&&d.boot&&d.boot!==S.boot&&S.st?.status==='match'&&!S.st.match?.result)S.interrupted='Le serveur vient d’être mis à jour : match interrompu, aucun Elo perdu.';
  if(d.boot)S.boot=d.boot;if(Number.isFinite(d.rev))S.since=d.rev;
  const before=S.st;S.st=d;if(d.profile)S.profile=d.profile;
  if(Array.isArray(d.invites))setInvites(d.invites);
  if(d.note&&d.note.k&&S.noteSeen!==d.note.k+d.note.name+d.rev&&before?.status==='invite'&&d.status!=='invite'){S.noteSeen=d.note.k+d.note.name+d.rev;S.notice=d.note.k==='declined'?d.note.name+' a refusé ton défi.':d.note.name+' n’a pas répondu à ton défi.';}
  if(d.status==='match')S.interrupted='';
  onState(before,d);
 }
 async function poll(){
  if(S.polling)return;S.polling=true;let fails=0;
  while(globalThis.btrOpen()||inGame()){
   try{const r=await fetch(API+'?since='+S.since+'&boot='+encodeURIComponent(S.boot),{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(32000)});
    const d=await r.json().catch(()=>null);if(!r.ok)throw Error(d?.error||'');fails=0;S.error='';apply(d,0,0,false);}
   catch(e){fails++;if(fails>=3&&!S.error){S.error='Connexion instable… on se reconnecte.';redraw();}await new Promise(res=>setTimeout(res,Math.min(4000,500*fails)));}
  }
  S.polling=false;
 }
 async function post(body){
  const t0=Date.now();
  const r=await fetch(API,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(10000)});
  const d=await r.json().catch(()=>({}));const t1=Date.now();
  if(d&&d.rev!==undefined)apply(d,t0,t1,true);
  if(!r.ok)throw Error(d.error||'Blind test classé momentanément indisponible.');return d;
 }
 async function loadBoard(force){
  if(!force&&S.board&&Date.now()-S.boardAt<60000)return;S.boardAt=Date.now();
  try{const r=await fetch(API+'?board=1',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(10000)});const d=await r.json();if(!r.ok)throw Error(d.error||'');S.board=d.board||[];if(d.profile)S.profile=d.profile;S.error='';}
  catch(e){S.board=S.board||[];if(e.message)S.error=e.message;}
  if(globalThis.btrOpen())redraw();
 }

 
 function unlock(){try{if(!player){player=new Audio();player.preload='auto';}player.volume=vol();player.src=SILENCE;const p=player.play();if(p&&p.catch)p.catch(()=>{});}catch{}}
 function vol(){try{const v=Number(localStorage.getItem('yuro-mg-volume'));return localStorage.getItem('yuro-mg-volume')!==null&&v>=0&&v<=1?v:0.35;}catch{return 0.35;}}
 function stopAudio(){clearTimeout(S.playTimer);S.playTimer=0;try{player?.pause();}catch{}}
 
 
 function preloadNext(m){
  if(!m||m.i+1>=m.n)return;const key=m.id+':'+(m.i+1);if(S.pre?.key===key)return;
  const old=S.pre;S.pre={key,url:''};if(old?.url&&old.key!==S.loadedAudio)try{URL.revokeObjectURL(old.url);}catch{}
  fetch(API+'?audio=1&m='+encodeURIComponent(m.id)+'&r='+(m.i+1),{credentials:'same-origin'}).then(r=>r.ok?r.blob():null).then(b=>{if(b&&b.size>40&&S.pre?.key===key)S.pre.url=URL.createObjectURL(b);}).catch(()=>{});
 }
 
 
 function prepare(round,key){
  if(S.loadedAudio===key)return;S.loadedAudio=key;stopAudio();if(!player)unlock();
  let sent=false,audioOk=false,postersOk=!round.preload?.length||typeof mgPreloadPosters!=='function';
  const send=()=>{if(sent||S.readySent===key)return;sent=true;S.readySent=key;post({action:'ready',r:S.st.match.i}).catch(()=>{});};
  const ready=()=>{audioOk=true;if(postersOk)send();};
  if(!postersOk)mgPreloadPosters(round.preload,2400).then(()=>{postersOk=true;if(audioOk)send();});
  const src=S.pre?.key===key&&S.pre.url?S.pre.url:round.audio;
  try{player.oncanplaythrough=ready;player.oncanplay=ready;player.onloadeddata=ready;player.onerror=ready;player.src=src;player.volume=vol();player.load();}catch{ready();}
  if(src!==round.audio)setTimeout(ready,150);   
  setTimeout(send,2500);   
 }
 function schedule(round){
  clearTimeout(S.playTimer);const wait=round.startAt-serverNow();
  const go=()=>{try{const late=Math.max(0,(serverNow()-round.startAt)/1000);if(late>0.25&&late<14)player.currentTime=late;const p=player.play();if(p&&p.catch)p.catch(()=>{});}catch{}};
  if(wait>0)S.playTimer=setTimeout(go,wait);else go();
 }

 
 function onState(prev,d){
  const m=d.match,pm=prev?.match;
  if(d.status==='match'&&m){
   const key=m.id+':'+m.i;
   if(prev?.status!=='match'){sfx('stamp');S.picked=null;try{scrollTo({top:0});}catch{}}
   if(m.round&&m.phase==='prep'){if(S.seenRound!==key){S.seenRound=key;S.picked=null;if(m.i>0)sfx('card-slide');}prepare(m.round,key);}
   if((m.phase==='play'&&m.round?.you!=null)||m.phase==='reveal')preloadNext(m);
   if(m.round&&m.phase==='play'){if(S.loadedAudio!==key)prepare(m.round,key);if(pm?.phase!=='play'||pm?.i!==m.i)schedule(m.round);S.picked=m.round.you??S.picked;}
   if(m.round?.mine&&!pm?.round?.mine)sfx(m.round.mine.points>0?'success':'error');
   if(m.phase==='reveal'&&(pm?.phase!=='reveal'||pm?.i!==m.i)){const r=m.round?.reveal;if(r&&r.points>r.oppPoints)sfx('reveal-sr');}
   if(m.result&&!pm?.result){stopAudio();if(S.pre?.url)try{URL.revokeObjectURL(S.pre.url);}catch{}S.pre=null;try{scrollTo({top:0});}catch{}const o=m.result.outcome;setTimeout(()=>sfx(o==='win'?'win':o==='loss'?'loss':'pack-chime'),200);}
   
   
   if(m.result&&(m.result.saved||m.result.error||m.result.cancelled)&&S.boardFor!==m.id){S.boardFor=m.id;loadBoard(true);}
   if(m.round&&m.phase==='play'&&m.round.oppAnswered&&!pm?.round?.oppAnswered)sfx('tick',{soft:true});
  }
  if(prev?.status==='queue'&&d.status==='match')sfx('reveal-ssr');
  
  if(prev?.status==='invite'&&d.status==='match'){sfx('reveal-ssr');if(!globalThis.btrOpen())goMinigames();}
  if(globalThis.btrOpen())redraw();
  ticker();
 }
 
 function ticker(){
  clearInterval(S.tick);S.tick=0;const m=S.st?.match;
  if(!globalThis.btrOpen()||!(S.st?.status==='queue'||S.st?.status==='invite'||(m&&(m.phase==='play'||m.phase==='prep'))))return;
  S.tick=setInterval(paint,100);paint();
 }
 function paint(){
  if(!globalThis.btrOpen()){clearInterval(S.tick);S.tick=0;return;}
  const st=S.st,root=document.getElementById('viewRoot');if(!root)return;
  if(st?.status==='invite'){const t=root.querySelector('[data-btr-expire]');if(t){const s=Math.max(0,Math.ceil((st.invite.expires-serverNow())/1000));t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}return;}
  if(st?.status==='queue'){const t=root.querySelector('[data-btr-wait]');if(t){const s=Math.max(0,Math.floor((serverNow()-st.queue.since)/1000));t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}return;}
  const m=st?.match,r=m?.round;if(!r||m.phase!=='play')return;
  const now=serverNow(),lead=r.startAt-now,box=root.querySelector('.btr-stage');if(!box)return;
  if(lead>0){box.classList.add('is-count');const n=Math.min(3,Math.ceil(lead/800)),c=box.querySelector('[data-btr-count]');if(c&&c.textContent!==String(n)){c.textContent=n;c.classList.remove('is-pop');void c.offsetWidth;c.classList.add('is-pop');sfx('tick');}return;}
  if(box.classList.contains('is-count')){box.classList.remove('is-count');root.querySelectorAll('.btr-choices .mg-choice').forEach(b=>{if(S.picked===null&&m.round.you===null)b.disabled=false;});}
  const left=Math.max(0,r.endAt-now),bar=box.querySelector('.mg-timer>i'),t=box.querySelector('[data-btr-left]');
  if(bar)bar.style.transform='scaleX('+(left/m.answerMs).toFixed(3)+')';if(t)t.textContent=Math.ceil(left/1000)+' s';
  box.classList.toggle('is-hurry',left<=5000&&left>0);
 }

 
 async function act(fn){if(S.busy)return;S.busy=true;S.error='';redraw();try{await fn();}catch(e){S.error=e.message;sfx('error');}finally{S.busy=false;redraw();poll();}}
 function openRanked(){if(typeof mgCover==='function')mgCover('');S.open=true;try{scrollTo({top:0});}catch{}S.error='';redraw();loadBoard();poll();sfx('menu-open');}
 function closeRanked(){if(inGame())return;S.open=false;stopAudio();clearInterval(S.tick);redraw();}
 function queue(){unlock();S.notice='';act(()=>post({action:'queue'}));}
 
 const goMinigames=async()=>{if(typeof mgCover==='function')mgCover('');S.open=true;S.error='';try{if(typeof switchView==='function'&&(typeof view==='undefined'||view!=='minigames'))await switchView('minigames');}catch{}try{scrollTo({top:0});}catch{}redraw();loadBoard();};
 globalThis.btrInviteFriend=async(pid,name)=>{
  if(!pid)return;if(S.st?.status==='match'&&!S.st.match?.result){if(typeof notify==='function')notify('Termine ton blind test en cours avant de défier un ami.');return;}
  unlock();S.notice='';await goMinigames();act(()=>post({action:'invite',peer:pid}));sfx('menu-open');
 };
 function setInvites(list){
  const now=serverNow(),fresh=list.filter(x=>x&&x.id&&x.expires>now&&!S.declined?.has(x.id));
  const ids=fresh.map(x=>x.id).join(',');if(ids===S.invKey)return;
  if(fresh.some(x=>!(S.invites||[]).some(y=>y.id===x.id)))sfx('pack-chime');
  S.invKey=ids;S.invites=fresh;paintInvites();
 }
 function paintInvites(){
  let box=document.getElementById('btrInvites');const list=S.invites||[];
  if(!list.length){box?.remove();return;}
  if(!box){box=document.createElement('div');box.id='btrInvites';box.className='btr-invites';box.setAttribute('role','status');document.body.append(box);}
  box.innerHTML=list.slice(0,3).map(x=>`<div class="btr-invite" data-btr-inv="${esc(x.id)}"><span class="btr-invite-k" aria-hidden="true" lang="ja">友</span><div><b>${esc(x.from)} te défie au blind test !</b><small>Entre amis : aucun Elo en jeu</small></div><button type="button" class="btr-invite-btn is-ok" data-btr-inv-accept="${esc(x.id)}">Accepter</button><button type="button" class="btr-invite-btn" data-btr-inv-decline="${esc(x.id)}">Refuser</button></div>`).join('');
 }
 async function answerInvite(id,yes){
  (S.declined||(S.declined=new Set())).add(id);setInvites(S.invites||[]);
  if(!yes){post({action:'decline',invite:id}).catch(()=>{});return;}
  unlock();S.notice='';await goMinigames();act(()=>post({action:'accept',invite:id}));
 }
 
 
 let invAt=0;
 setInterval(()=>{
  if(document.hidden||S.polling||S.invBusy)return;
  if(!(typeof cloudIdentity==='function'&&cloudIdentity())&&!['localhost','127.0.0.1'].includes(location.hostname))return;
  if(typeof yuroPlayerIdle==='function'&&yuroPlayerIdle())return;
  const v=typeof view!=='undefined'?view:'',gap=['friends','minigames'].includes(v)?5000:20000;if(Date.now()-invAt<gap)return;
  invAt=Date.now();S.invBusy=true;
  fetch(API+'?inv=1',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(8000)}).then(r=>r.ok?r.json():null).then(d=>{if(d&&Array.isArray(d.invites))setInvites(d.invites);}).catch(()=>{}).finally(()=>{S.invBusy=false;});
 },1000);
 document.addEventListener('click',e=>{
  const a=e.target.closest?.('[data-btr-inv-accept]');if(a){answerInvite(a.dataset.btrInvAccept,true);return;}
  const d=e.target.closest?.('[data-btr-inv-decline]');if(d){answerInvite(d.dataset.btrInvDecline,false);return;}
  const f=e.target.closest?.('[data-friend-bt]');if(f){e.preventDefault();if(typeof closeDialog==='function')try{closeDialog('sharedPlayerDialog');}catch{}globalThis.btrInviteFriend(f.dataset.friendBt,f.dataset.friendName||'');}
 });
 function cancel(){act(()=>post({action:'cancel'}));}
 function answer(k){
  const m=S.st?.match,r=m?.round;if(!r||m.phase!=='play'||S.picked!==null||r.you!==null||serverNow()<r.startAt-50)return;
  S.picked=k;sfx('click');
  document.querySelectorAll('#viewRoot .btr-choices .mg-choice').forEach(b=>{b.disabled=true;if(Number(b.dataset.btrAnswer)===k)b.classList.add('is-picked');});
  post({action:'answer',r:m.i,choice:k,lag:Math.round(Math.min(S.rtt,400)/2)}).catch(e=>{S.error=e.message;});
 }
 function forfeit(){if(!S.confirm){S.confirm=true;redraw();return;}S.confirm=false;act(()=>post({action:'forfeit'}));}

 
 globalThis.btrHubCard=k=>{const p=S.profile,r=rank(p?.elo||0);
  return `<article class="mg-game btr-card" style="--c:${COLOR};--d:${k*90}ms"><span class="mg-game-k" aria-hidden="true" lang="ja">競</span><span class="btr-new">CLASSÉ</span><h2>Blind test classé</h2><p>Un adversaire en direct, le même extrait à la même seconde : le plus rapide marque le plus. Grimpe de Givre à Calamité.</p><ul class="mg-game-facts"><li>1 contre 1 en direct</li><li>${ROUNDS} manches</li><li>Lobby multi amical</li>${p?`<li class="is-rec">${esc(r.label)} · ${fr(p.elo)} Elo</li>`:'<li>Classement Elo</li>'}</ul><button type="button" class="mg-btn is-primary" data-btr-open>Entrer dans l’arène</button></article>`;};
 const plate=(p,side,extra='')=>{const r=rank(p.elo);return `<div class="btr-plate is-${side}" style="--rk:${r.color}"><span class="btr-plate-rk">${badge(r,true)}</span><div><b class="btr-plate-name">${esc(p.name)}</b><small>${esc(r.label)} · ${fr(p.elo)}</small>${extra}</div><strong class="btr-plate-score" data-btr-score>${fr(p.score)}</strong></div>`;};
 function lobbyHTML(){
  const p=S.profile||{elo:0,wins:0,losses:0,draws:0},r=rank(p.elo),q=S.st?.status==='queue',games=p.wins+p.losses+p.draws;
  const board=S.board===null?'<p class="btr-muted">Chargement du classement…</p>':!S.board.length?'<p class="btr-muted">Personne n’est encore classé : la première place t’attend.</p>':`<ol class="btr-board">${S.board.map((x,k)=>{const xr=rank(x.elo);return `<li class="${k<3?'is-top is-'+(k+1):''}"><span class="btr-pos">${k+1}</span><span class="btr-board-rk">${badge(xr,true)}</span><b>${esc(x.name)}</b><small>${x.wins} V · ${x.losses} D</small><strong>${fr(x.elo)}</strong></li>`;}).join('')}</ol>`;
  const inv=S.st?.status==='invite'?S.st.invite:null,lob=S.st?.status==='lobby'?S.st.lobby:null;
  if(lob)return lobbyRoomHTML(lob);
  const center=inv?`<div class="btr-search btr-wait-friend"><span class="btr-radar" aria-hidden="true"><i></i><i></i><i></i>${badge(r)}</span><span class="btr-kicker">ENTRE AMIS</span><h2>Défi envoyé à ${esc(inv.to)}</h2><p><b data-btr-expire>2:00</b></p><p class="btr-muted">En attente de sa réponse. Partie amicale : aucun Elo en jeu.</p><button type="button" class="mg-btn is-ghost" data-btr-cancel ${S.busy?'disabled':''}>Annuler le défi</button></div>`
   :q?`<div class="btr-search"><span class="btr-radar" aria-hidden="true"><i></i><i></i><i></i>${badge(r)}</span><h2>Recherche d’un adversaire…</h2><p><b data-btr-wait>0:00</b> · ${fr(S.st.queue.players)} joueur${S.st.queue.players>1?'s':''} en file</p><p class="btr-muted">Adversaire de niveau proche, la fourchette s’élargit avec l’attente.</p><button type="button" class="mg-btn is-ghost" data-btr-cancel ${S.busy?'disabled':''}>Annuler</button></div>`
   :`<div class="btr-me"><span class="btr-me-rk">${badge(r)}</span><span class="btr-kicker">TON RANG</span><h2 style="color:${r.color}">${esc(r.label)}</h2><p class="btr-elo"><b>${fr(p.elo)}</b> Elo</p><div class="btr-bar" style="--p:${r.next?r.progress:100}%"><i></i></div><p class="btr-muted">${r.next?`${fr(r.next-p.elo)} Elo avant le palier suivant`:'Rang maximal atteint'}</p><ul class="btr-record"><li><b>${fr(p.wins)}</b>Victoires</li><li><b>${fr(p.losses)}</b>Défaites</li><li><b>${games?Math.round(p.wins/games*100):0}%</b>Réussite</li></ul><button type="button" class="mg-btn is-primary btr-go" data-btr-queue ${S.busy?'disabled':''}>${S.busy?'Connexion…':'Chercher un adversaire'}</button></div>`;
  return `<section class="mg btr btr-lobby" style="--c:${COLOR}" aria-labelledby="btrTitle"><header class="mg-head"><span class="mg-seal" aria-hidden="true" lang="ja">${inv?'友':'競'}</span><div><span class="mg-kicker">${inv?'MINI JEUX · ENTRE AMIS':'MINI JEUX · CLASSÉ'}</span><h1 id="btrTitle">${inv?'Blind test entre amis':'Blind test classé'}</h1><p>1 contre 1 en direct : même extrait, même seconde. ${ROUNDS} manches de 15 s, la vitesse compte.</p></div>${q||inv?'':'<button type="button" class="mg-btn is-ghost is-sm btr-back" data-btr-close>← Mini jeux</button>'}</header>
  ${S.interrupted?`<p class="mg-cap is-off">${esc(S.interrupted)}</p>`:''}${S.notice&&!inv?`<p class="mg-cap is-off">${esc(S.notice)}</p>`:''}${S.error?`<p class="mg-error" role="alert">${esc(S.error)}</p>`:''}
  ${q||inv?'':multiPanelHTML()}<div class="btr-lobby-grid"><div class="btr-panel btr-panel-main">${center}</div><div class="btr-side"><div class="btr-panel"><h3>Règles</h3><ul class="btr-rules"><li><b>500 à 1 000</b> points par bonne réponse, selon ta vitesse</li><li><b>0</b> point si c’est faux ou trop tard</li><li>Victoire : <b>+20 Elo</b> (±10 selon l’adversaire)</li><li>Défaite : <b>−5 à −20</b> selon ton rang</li><li>Quitter un match = défaite</li><li><b>Entre amis</b> : bouton « ♪ Blind test » sur la fiche d’un ami (page Amis), sans Elo</li></ul></div><div class="btr-panel"><h3>Top 10</h3>${board}</div></div></div></section>`;
 }
 
 const MULTI_TAG='<span class="btr-multi-tag">Amical · ne compte pas en classé · aucun Elo</span>';
 function multiPanelHTML(){
  return `<div class="btr-panel btr-multi"><span class="btr-multi-k" aria-hidden="true" lang="ja">宴</span><div class="btr-multi-copy"><span class="btr-kicker">BLIND TEST MULTI</span>${MULTI_TAG}<h2>Joue avec toute ta bande</h2><p class="btr-muted">Crée un lobby, partage le code : autant de joueurs que vous voulez, l’hôte lance quand il veut. Même extrait pour tout le monde, le plus rapide marque le plus.</p></div>
  <div class="btr-multi-actions"><button type="button" class="mg-btn is-primary" data-btr-lobby-create ${S.busy?'disabled':''}>Créer un lobby</button><form class="btr-multi-join" data-btr-lobby-form><label class="mg-sr" for="btrLobbyCode">Code du lobby</label><input id="btrLobbyCode" name="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE" value="${esc(S.codeDraft||'')}"><button type="submit" class="mg-btn is-ghost" ${S.busy?'disabled':''}>Rejoindre</button></form></div></div>`;
 }
 function lobbyRoomHTML(lob){
  const n=lob.players.length,can=lob.host&&!lob.playing&&n>=2;
  const list=`<ul class="btr-lobby-list">${lob.players.map(p=>`<li class="${p.you?'is-you':''}"><span class="btr-lobby-av" aria-hidden="true">${esc((p.name||'?').trim().charAt(0).toUpperCase())}</span><b>${esc(p.name)}</b>${p.host?'<em class="btr-host">Hôte</em>':''}${p.you?'<small>toi</small>':''}</li>`).join('')}</ul>`;
  const action=lob.playing?`<p class="btr-muted">Partie en cours : tu joueras la suivante.</p>`
   :lob.host?`<button type="button" class="mg-btn is-primary btr-go" data-btr-lobby-start ${can&&!S.busy?'':'disabled'}>${n>=2?`Lancer la partie (${n} joueurs)`:'En attente de joueurs…'}</button>${n<2?'<p class="btr-muted">Il faut au moins 2 joueurs pour lancer.</p>':''}`
   :`<p class="btr-wait-host"><span class="mg-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span> En attente que ${esc(lob.hostName)} lance la partie…</p>`;
  return `<section class="mg btr btr-lobby btr-room" style="--c:${COLOR}" aria-labelledby="btrTitle"><header class="mg-head"><span class="mg-seal" aria-hidden="true" lang="ja">宴</span><div><span class="mg-kicker">MINI JEUX · MULTI AMICAL</span><h1 id="btrTitle">Blind test multi</h1>${MULTI_TAG}</div><button type="button" class="mg-btn is-ghost is-sm btr-back" data-btr-lobby-leave ${S.busy?'disabled':''}>Quitter le lobby</button></header>
  ${S.error?`<p class="mg-error" role="alert">${esc(S.error)}</p>`:''}
  <div class="btr-lobby-grid"><div class="btr-panel btr-panel-main"><div class="btr-me btr-room-main"><span class="btr-kicker">CODE DU LOBBY</span><button type="button" class="btr-code" data-btr-lobby-copy="${esc(lob.code)}" title="Copier le code"><b>${esc(lob.code)}</b><small>${S.copied===lob.code?'Code copié ✓':'Copier le code'}</small></button><p class="btr-muted">Donne ce code à tes amis : ils le tapent dans « Blind test multi » (Mini jeux › Blind test classé).</p>${action}</div></div>
  <div class="btr-side"><div class="btr-panel"><h3>Joueurs · ${n}</h3>${list}</div><div class="btr-panel"><h3>Règles</h3><ul class="btr-rules"><li><b>Partie amicale</b> : ne compte pas en classé, aucun Elo gagné ni perdu</li><li>${ROUNDS} manches de 15 s, même extrait pour tous à la même seconde</li><li><b>500 à 1 000</b> points par bonne réponse, selon ta vitesse</li><li>Pas de limite de joueurs : l’hôte lance quand il veut</li><li>Après la partie, tout le monde revient au lobby</li></ul></div></div></div></section>`;
 }
 function stepsHTML(m){return `<ol class="mg-steps btr-steps" aria-label="Manches">${Array.from({length:m.n},(_,k)=>{const cls=k<m.i||(k===m.i&&m.phase==='reveal')?(S.history?.[m.id]?.[k]||''):k===m.i?'is-now':'';return `<li class="${cls}"></li>`;}).join('')}</ol>`;}
 function matchHTML(){
  const m=S.st.match,r=m.round,me=m.you,op=m.opp;
  if(m.result)return resultHTML(m);
  
  if(m.phase==='reveal'&&r?.reveal){const h=(S.history||(S.history={}))[m.id]||(S.history[m.id]=[]);h[m.i]=r.reveal.points>r.reveal.oppPoints?'is-ok':r.reveal.points<r.reveal.oppPoints?'is-ko':'is-draw';}
  const opStatus=m.multi?'':m.phase==='prep'?'':m.phase==='play'?(r?.oppAnswered?'A répondu ✓':'Réfléchit…'):'';
  let stage='';
  if(!r||m.phase==='starting')stage=`<div class="mg-listen btr-stage is-load"><p class="mg-left">Préparation du match…</p></div>`;
  else if(m.phase==='prep')stage=`<div class="mg-listen btr-stage is-count is-next"><span class="btr-count is-pop btr-round-no">Manche ${m.i+1}</span></div>`;
  
  const volHTML=`<label class="mg-vol"><span aria-hidden="true">${vol()===0?'🔇':'🔈'}</span><span class="mg-sr">Volume des extraits</span><input type="range" min="0" max="100" step="5" value="${Math.round(vol()*100)}" data-mg-volume aria-label="Volume des extraits"></label>`;
  const WAVE=`<span class="mg-wave" aria-hidden="true">${Array.from({length:32},(_,k)=>`<i style="--k:${k}"></i>`).join('')}</span>`;
  const rv=r?.reveal,mine=r?.mine,known=rv||mine,answer=known?.answer;
  const trackHTML=t=>{const cv=(typeof mgCover==='function'&&mgCover(t.series))||'';return `<div class="mg-track">${cv||t.cover?`<span class="mg-cover"><img src="${esc(cv||thumb(t.cover))}" alt="${esc(t.series)}" referrerpolicy="no-referrer"></span>`:''}<div><span class="mg-track-series">${esc(t.series)}</span><strong>${esc(t.title)}</strong><span>${esc(t.artist)}</span>${t.url?`<a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Écouter sur Apple Music ↗</a>`:''}</div></div>`;};
  const waitTxt=m.multi?(r?.oppAnswered?'Tout le monde a répondu…':`${r?.answered||0} / ${r?.active||0} ont répondu… `):r?.oppAnswered?'Les deux ont répondu…':esc(op.name)+' réfléchit… ';
  if(m.phase==='play'&&mine)stage=`<div class="mg-listen btr-stage is-mine"><div class="mg-timer" aria-hidden="true"><i></i></div>${trackHTML(mine.track)}<p class="mg-left">${waitTxt}<b data-btr-left>15 s</b></p>${volHTML}</div>`;
  else if(m.phase==='play'){const lead=r.startAt-serverNow();stage=`<div class="mg-listen btr-stage ${lead>0?'is-count':''}"><span class="btr-count" data-btr-count aria-live="polite">${Math.max(1,Math.min(3,Math.ceil(lead/800)))}</span><div class="mg-timer" aria-hidden="true"><i></i></div>${WAVE}<p class="mg-left"><span class="mg-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span> Écoute… <b data-btr-left>15 s</b></p>${volHTML}</div>`;}
  else if(m.phase==='reveal'&&rv)stage=`<div class="mg-listen btr-stage is-reveal">${trackHTML(rv.track)}${volHTML}</div>`;
  else if(stage)stage=stage.replace(/<\/div>$/,volHTML+'</div>');
  const myPick=r?.you??S.picked,dis=m.phase!=='play'||S.picked!==null||r?.you!==null||(r&&r.startAt>serverNow());
  const tag=(who,pts,ms)=>`<em class="btr-tag is-${who}">${who==='you'?'TOI':'ADV'}${pts>0?` +${pts}`:''}${ms!=null&&pts>0?` · ${(ms/1000).toFixed(1)} s`:''}</em>`;
  const cards=choices=>choices.length?`<div class="mg-choices is-posters btr-choices">${choices.map((c,k)=>{const cls=known?(k===answer?'is-win':myPick===k?'is-lose is-shake':'is-dim'):myPick===k?'is-picked':'';
   const tags=m.multi?multiTags(m,k,rv,mine,myPick):(myPick===k&&known?tag('you',rv?rv.points:mine.points,rv?rv.youMs:mine.ms):'')+(rv&&rv.opp===k?tag('opp',rv.oppPoints,rv.oppMs):'');
   return `<button type="button" class="mg-choice ${cls}" data-btr-answer="${k}" ${dis?'disabled':''} style="--d:${k*60}ms"><span class="mg-poster">${(()=>{const cv=typeof mgCover==='function'?mgCover(c.series):'';return cv?`<img draggable="false" src="${esc(cv)}" data-series="${esc(c.series)}" alt="" loading="eager" decoding="async" referrerpolicy="no-referrer">`:`<img draggable="false" data-series="${esc(c.series)}" alt="" hidden referrerpolicy="no-referrer">`;})()}${tags?`<span class="btr-tags">${tags}</span>`:''}</span><span>${esc(c.series)}</span>${known&&myPick===k&&k===answer?`<i class="mg-fly" aria-hidden="true">+${rv?rv.points:mine.points}</i>`:''}</button>`;}).join('')}</div>`:`<div class="mg-choices is-posters btr-choices is-ghost">${'<span class="mg-choice"><span class="mg-poster"></span><span>?</span></span>'.repeat(4)}</div>`;
  const choicesList=m.phase==='prep'?[]:r?.choices||[];
  const verdict=m.multi&&rv?`<p class="mg-verdict ${rv.points>0&&rv.points>=rv.oppPoints?'is-ok':rv.points>0?'':'is-ko'}" role="status">${rv.points>0&&rv.points>=rv.oppPoints?'Le plus rapide de la manche !':rv.points>0?`Juste ! <b>+${rv.points}</b>`:'Raté.'}</p>`
   :rv?`<p class="mg-verdict ${rv.points>rv.oppPoints?'is-ok':rv.points<rv.oppPoints?'is-ko':''}" role="status">${rv.points>rv.oppPoints?'Manche gagnée !':rv.points<rv.oppPoints?(rv.points>0?'Juste, mais plus lent.':'Manche perdue.'):rv.points>0?'Égalité parfaite !':'Personne n’a trouvé.'}</p>`
   :mine?`<p class="mg-verdict ${mine.points>0?'is-ok':'is-ko'}" role="status">${mine.points>0?`Bonne réponse ! <b>+${mine.points}</b>`:'Raté.'}</p>`:'';
  return `<section class="mg mg-play btr btr-match" style="--c:${COLOR}" aria-labelledby="btrMatchTitle"><header class="mg-play-head"><button type="button" class="mg-btn is-ghost is-sm mg-quit" data-btr-forfeit>${m.multi?'✕ Quitter':'✕ Abandonner'}</button><h1 id="btrMatchTitle"><span lang="ja" aria-hidden="true">${m.multi?'宴':m.friendly?'友':'競'}</span> ${m.multi?'Blind test multi':m.friendly?'Blind test entre amis':'Blind test classé'}</h1><span class="mg-count"><b>${Math.max(1,m.i+1)}</b> / ${m.n}</span></header>
  ${m.multi?boardHTML(m):`<div class="btr-versus">${plate(me,'you')}<span class="btr-vs" aria-hidden="true">VS</span>${plate(op,'opp',opStatus?`<span class="btr-status ${/✓|Prêt/.test(opStatus)?'is-on':''}">${opStatus}</span>`:'')}</div>`}
  ${stepsHTML(m)}${S.error?`<p class="mg-error" role="alert">${esc(S.error)}</p>`:''}<p class="mg-ask">De quel animé vient cette musique ?</p>${stage}${cards(choicesList)}${verdict}
  ${S.confirm?`<div class="mg-confirm" role="dialog" aria-modal="true" aria-labelledby="btrQuit"><div class="mg-confirm-box"><span class="mg-seal" aria-hidden="true" lang="ja">退</span><h2 id="btrQuit">${m.multi?'Quitter la partie ?':'Abandonner le match ?'}</h2><p>${m.multi?'Les autres continuent sans toi. Partie amicale : aucun Elo en jeu.':'Un abandon compte comme une défaite.'}</p><div class="mg-next"><button type="button" class="mg-btn is-primary" data-btr-stay autofocus>Continuer</button><button type="button" class="mg-btn is-ghost" data-btr-forfeit>${m.multi?'Quitter':'Abandonner'}</button></div></div></div>`:''}</section>`;
 }
 
 
 const secs=ms=>ms==null?'':` · ${(ms/1000).toFixed(1)} s`;
 function multiTags(m,k,rv,mine,myPick){
  if(rv?.picks)return rv.picks.filter(x=>x.c===k).map(x=>`<em class="btr-tag btr-tag-n ${x.you?'is-you':''}">${x.n}${secs(x.ms)}</em>`).join('');
  return mine&&myPick===k?`<em class="btr-tag btr-tag-n is-you">${m.me}${secs(mine.ms)}</em>`:'';
 }
 function boardHTML(m){
  return `<ol class="btr-live">${m.players.map(p=>`<li class="${p.you?'is-you':''} ${p.left?'is-left':''}"><span class="btr-num">${p.n}</span><b>${esc(p.name)}</b>${p.left?'<small>parti</small>':''}<strong data-btr-score>${fr(p.score)}</strong></li>`).join('')}</ol>`;
 }
 function multiResultHTML(m){
  const res=m.result,first=res.place===1,k=first?'勝':'宴';
  const burst=first?`<span class="mg-burst" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i style="--a:${i*360/14}deg;--k:${i%3}"></i>`).join('')}</span>`:'';
  return `<section class="mg mg-result btr btr-result is-${first?'win':'draw'}" style="--c:${COLOR}" aria-labelledby="btrResTitle"><span class="mg-result-seal">${burst}<span class="mg-seal is-big" aria-hidden="true" lang="ja">${k}</span></span><h1 id="btrResTitle">${first?'Victoire':res.place===2?'2e place':res.place===3?'3e place':`${res.place}e place`}</h1>
  <ol class="btr-live btr-podium">${res.ranking.map(x=>`<li class="${x.you?'is-you':''} ${x.place<=3?'is-top is-'+x.place:''}"><span class="btr-pos">${x.place}</span><b>${esc(x.name)}</b><small>${x.left?'parti':''}</small><strong>${fr(x.score)}</strong></li>`).join('')}</ol>
  <p class="btr-muted btr-friendly-note">Partie amicale : ne compte pas en classé, aucun Elo en jeu.</p>
  <div class="mg-next">${res.lobby?'<button type="button" class="mg-btn is-primary" data-btr-leave>Retour au lobby</button><button type="button" class="mg-btn is-ghost" data-btr-lobby-leave>Quitter le lobby</button>':'<button type="button" class="mg-btn is-ghost" data-btr-leave>Retour</button>'}</div></section>`;
 }
 function resultHTML(m){
  const res=m.result;if(m.multi&&!res.cancelled)return multiResultHTML(m);
  const again=m.multi?'':m.friendly&&m.opp.pid?`<button type="button" class="mg-btn is-primary" data-friend-bt="${esc(m.opp.pid)}" ${S.busy?'disabled':''}>Revanche</button>`:`<button type="button" class="mg-btn is-primary" data-btr-queue ${S.busy?'disabled':''}>Rejouer</button>`;
  if(res.cancelled)return `<section class="mg mg-result btr btr-result" style="--c:${COLOR}"><span class="mg-seal is-big" aria-hidden="true" lang="ja">止</span><h1>Match annulé</h1><p class="btr-muted">${esc(res.cancelled)}</p><div class="mg-next">${again}<button type="button" class="mg-btn is-ghost" data-btr-leave>Retour</button></div></section>`;
  const o=res.outcome,before=rank(m.you.elo),after=rank(res.elo),up=after.name!==before.name||after.division!==before.division;
  const title=o==='win'?'Victoire':o==='loss'?'Défaite':'Égalité',k=o==='win'?'勝':o==='loss'?'敗':'分';
  const burst=o==='win'?`<span class="mg-burst" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i style="--a:${i*360/14}deg;--k:${i%3}"></i>`).join('')}</span>`:'';
  return `<section class="mg mg-result btr btr-result is-${o}" style="--c:${o==='loss'?'#8d8f9c':COLOR}" aria-labelledby="btrResTitle"><span class="mg-result-seal">${burst}<span class="mg-seal is-big" aria-hidden="true" lang="ja">${k}</span></span><h1 id="btrResTitle">${title}</h1>${res.forfeit==='opp'?'<p class="btr-muted">Ton adversaire a abandonné.</p>':res.forfeit==='you'?'<p class="btr-muted">Abandon.</p>':''}
  <div class="btr-final"><div><small>${esc(m.you.name)}</small><b>${fr(m.you.score)}</b></div><span>–</span><div><small>${esc(m.opp.name)}</small><b>${fr(m.opp.score)}</b></div></div>
  ${m.friendly?'<p class="btr-muted btr-friendly-note">Partie entre amis : aucun Elo en jeu.</p>':`<div class="btr-elo-change"><span class="btr-me-rk">${badge(after)}</span><div><strong style="color:${after.color}">${esc(after.label)}</strong><p class="btr-elo"><b>${fr(res.elo)}</b> Elo <em class="${res.delta>0?'is-up':res.delta<0?'is-down':''}">${res.delta>0?'+':''}${res.delta}</em></p>${up?`<p class="mg-record"><i aria-hidden="true" lang="ja">${o==='win'?'昇':'降'}</i> ${o==='win'?'Nouveau palier !':'Palier perdu'}</p>`:''}</div></div>`}
  ${res.error?`<p class="mg-error" role="alert">${esc(res.error)}</p>`:''}<div class="mg-next">${again}<button type="button" class="mg-btn is-ghost" data-btr-leave>${m.friendly?'Retour':'Retour au classement'}</button></div></section>`;
 }
 globalThis.btrHTML=()=>S.st?.status==='match'&&S.st.match?matchHTML():lobbyHTML();

 document.addEventListener('click',e=>{
  if(typeof view==='undefined'||view!=='minigames')return;
  if(e.target.closest('[data-btr-open]')){openRanked();return;}
  if(!S.open)return;
  if(e.target.closest('[data-btr-close]')){closeRanked();return;}
  if(e.target.closest('[data-btr-queue]')){queue();return;}
  if(e.target.closest('[data-btr-lobby-create]')){unlock();S.notice='';act(()=>post({action:'lobbyCreate'}));sfx('menu-open');return;}
  if(e.target.closest('[data-btr-lobby-start]')){unlock();act(()=>post({action:'lobbyStart'}));return;}
  if(e.target.closest('[data-btr-lobby-leave]')){act(()=>post({action:'lobbyLeave'})).then(()=>loadBoard(true));return;}
  const cp=e.target.closest('[data-btr-lobby-copy]');if(cp){const code=cp.dataset.btrLobbyCopy;try{navigator.clipboard?.writeText(code);}catch{}S.copied=code;sfx('click');redraw();setTimeout(()=>{if(S.copied===code){S.copied='';redraw();}},2000);return;}
  if(e.target.closest('[data-btr-cancel]')){cancel();return;}
  if(e.target.closest('[data-btr-leave]')){act(()=>post({action:'cancel'})).then(()=>loadBoard(true));return;}
  if(e.target.closest('[data-btr-stay]')){S.confirm=false;redraw();return;}
  if(e.target.closest('[data-btr-forfeit]')){forfeit();return;}
  const a=e.target.closest('[data-btr-answer]');if(a&&!a.disabled){answer(Number(a.dataset.btrAnswer));}
 });
 
 document.addEventListener('submit',e=>{const f=e.target.closest?.('[data-btr-lobby-form]');if(!f||!globalThis.btrOpen())return;e.preventDefault();
  const code=String(f.elements.code?.value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');S.codeDraft=code;if(code.length!==5){S.error='Le code d’un lobby fait 5 caractères.';sfx('error');redraw();return;}
  unlock();S.notice='';act(()=>post({action:'lobbyJoin',code}));});
 document.addEventListener('input',e=>{const i=e.target.closest?.('#btrLobbyCode');if(i){const v=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);if(v!==i.value)i.value=v;S.codeDraft=v;}});
 
 document.addEventListener('input',e=>{if(!globalThis.btrOpen())return;const v=e.target.closest?.('[data-mg-volume]');if(!v)return;const x=Math.max(0,Math.min(1,Number(v.value)/100));try{localStorage.setItem('yuro-mg-volume',String(x));}catch{}if(player)player.volume=x;const ico=v.parentElement?.querySelector('span');if(ico)ico.textContent=x===0?'🔇':'🔈';});
 
 
 
 document.addEventListener('keydown',e=>{if(!globalThis.btrOpen()||e.repeat||e.ctrlKey||e.metaKey||e.altKey||S.confirm)return;if(e.target.closest?.('input,textarea,select,[contenteditable="true"]'))return;
  const n=Number(e.key);if(n>=1&&n<=4&&S.st?.match?.phase==='play'){e.preventDefault();answer(n-1);}});
 
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(inGame()||globalThis.btrOpen()))poll();});
 globalThis.btrDebugState=()=>S;   
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"blindtest-ranked.js");}
/* devinette.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fr=n=>(Number(n)||0).toLocaleString('fr-FR');
 const sfx=(k,o)=>{try{if(typeof yuroSfx==='function')yuroSfx(k,o);}catch{}};
 const live=()=>typeof cloudIsLive==='function'&&cloudIsLive()&&typeof cloudIdentity==='function'&&!!cloudIdentity();
 const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const S={open:false,screen:'pick',hub:null,u:null,mode:'daily',g:null,query:'',sel:0,busy:false,error:'',fresh:-1};
 globalThis.dvOpen=()=>S.open&&typeof view!=='undefined'&&view==='minigames';
 const redraw=()=>{if(typeof mgRender==='function')mgRender();};
 const $=q=>document.querySelector('#viewRoot .dvx '+q);
 const UNIVERSES=[['naruto','Naruto'],['dragonball','Dragon Ball'],['onepiece','One Piece'],['demonslayer','Demon Slayer'],['chainsawman','Chainsaw Man'],['bleach','Bleach']];
 
 const COVER={naruto:'Naruto Uzumaki',dragonball:'Gokuu Son',onepiece:'Luffy Monkey',demonslayer:'Tanjirou Kamado',chainsawman:'Denji',bleach:'Ichigo Kurosaki'};
 const coverOf=u=>{try{const c=(typeof cards!=='undefined'?cards:[]).find(x=>x&&x.name===COVER[u]);return c?.image?(typeof cardThumb==='function'?cardThumb(c.image):c.image):'';}catch{return '';}};
 
 const kiFor=tries=>Math.max(300,1000-Math.max(0,tries-3)*100);
 const plural=(n,w)=>`${fr(n)} ${w}${n>1?'s':''}`;

 async function getJSON(q){const r=await fetch('/api/devinette'+q,{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(15000)});const d=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(Error(d.error||'Mini-jeu momentanément indisponible.'),{code:d.code});return d;}
 async function post(body){const r=await fetch('/api/devinette',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(15000)});const d=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(Error(d.error||'Essai impossible pour le moment.'),{code:d.code});return d;}

 
 function setBusy(on){S.busy=on;const root=document.querySelector('#viewRoot .dvx');if(!root)return;root.setAttribute('aria-busy',on?'true':'false');
  root.querySelectorAll('[data-dv-world],[data-dv-mode],[data-dv-giveup]').forEach(b=>{b.disabled=on;});const i=root.querySelector('[data-dv-input]');if(i)i.readOnly=on;}
 function showError(){const m=$('[data-dv-msg]');if(m)m.innerHTML=S.error?`<p class="dvx-err" role="alert">${esc(S.error)}</p>`:'';}

 async function openPicker(){S.open=true;S.screen='pick';S.error='';S.g=null;redraw();try{S.hub=await getJSON('');}catch(e){S.error=e.message;}redraw();}
 async function startGame(u,mode){
  if(S.busy)return;S.error='';showError();setBusy(true);
  try{const g=await getJSON('?u='+encodeURIComponent(u)+'&mode='+mode);S.u=u;S.mode=mode;S.g=g;if(g.save?.game&&live()&&typeof cloudReplaceAndReload==='function')try{await cloudReplaceAndReload(g,{explicit:true,quiet:true});}catch{}S.screen='game';S.query='';S.sel=0;S.fresh=-1;}
  catch(e){S.error=e.message;}
  finally{S.busy=false;redraw();focusInput();}
 }
 function focusInput(){if(window.matchMedia?.('(pointer:coarse)').matches)return;setTimeout(()=>document.querySelector('[data-dv-input]')?.focus({preventScroll:true}),30);}
 const tried=()=>new Set((S.g?.guesses||[]).map(r=>r.id));
 function matches(){
  const q=norm(S.query);if(!q||!S.g)return [];const t=tried();
  return S.g.roster.filter(c=>!t.has(c.id)).map(c=>{const n=norm(c.name),w=n.split(' ');return {c,score:n.startsWith(q)?0:w.some(x=>x.startsWith(q))?1:n.includes(q)?2:9};}).filter(x=>x.score<9).sort((a,b)=>a.score-b.score||a.c.name.localeCompare(b.c.name)).slice(0,8).map(x=>x.c);
 }
 async function guess(id){
  if(S.busy||!S.g||S.g.won)return;S.error='';showError();setBusy(true);sfx('click');
  const g=S.g;
  try{
   const daily=g.mode==='daily'&&!g.practice&&live();
   
   if(daily&&typeof flushCloudSave==='function')await flushCloudSave();
   if(daily)globalThis.yuroMarketBusy=true;
   const d=await post({action:'guess',u:g.u,mode:g.mode,token:g.token,id});
   if(S.g!==g)return;   
   if(d.token)g.token=d.token;
   g.guesses=[d.row,...g.guesses];S.fresh=d.row.id;S.query='';S.sel=0;
   if(d.won){g.won=true;g.reveal=d.reveal;g.reward=d.reward||0;g.found=d.found||g.found;g.tooFast=!!d.tooFast;
    if(daily&&d.save?.game&&typeof cloudReplaceAndReload==='function')try{await cloudReplaceAndReload(d,{explicit:true,quiet:true});if(typeof updateStats==='function')updateStats();}catch{}
    setTimeout(()=>{sfx('reveal-ssr');if(g.reward)setTimeout(()=>sfx('reward'),500);},d.row.cells.length*140+200);}
   else sfx(d.row.cells.some(c=>c.s==='ok')?'success':'error');
   addRow(d.row);
  }catch(e){S.error=e.message;if(e.code==='round-expired'){S.g=null;S.screen='pick';redraw();}else showError();}
  finally{globalThis.yuroMarketBusy=false;setBusy(false);if(S.g&&!S.g.won)focusInput();}
 }
 async function giveUp(){const g=S.g;if(!g||g.mode!=='free'||g.won||S.busy)return;setBusy(true);
  try{const d=await post({action:'giveup',token:g.token});g.won=true;g.gaveUp=true;g.reveal=d.reveal;showEnd();}catch(e){S.error=e.message;showError();}finally{setBusy(false);}}

 
 const MOTIF='<span class="dv-motif" aria-hidden="true">'+['ok','ko','part','ok','part','ko','ok','ok','ko','part','ok','ok'].map((s,k)=>`<i class="is-${s}" style="--k:${k}"></i>`).join('')+'</span>';
 globalThis.dvHubCard=k=>`<article class="mg-game dv-card" style="--c:#ff5f8f;--d:${k*90}ms">${MOTIF}<span class="dv-new">NOUVEAU</span><h2>Perso mystère</h2><p>Choisis un univers, tape un nom : chaque case t’indique si tu chauffes. Trouve le perso caché en un minimum d’essais.</p><ul class="mg-game-facts"><li>6 univers</li><li>Un perso du jour par univers</li><li>Jusqu’à 1 000 ki par perso du jour</li></ul><button type="button" class="mg-btn is-primary" data-dv-open>Choisir un univers</button></article>`;

 
 const BACK='<span class="dvx-back-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></span>';
 const ARROW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 9h-5v9H9v-9H4z"/></svg>';
 const face=(img,name)=>img?`<img src="${esc(img)}" alt="" loading="lazy" decoding="async">`:`<i>${esc(String(name||'?').slice(0,1))}</i>`;
 const bg=img=>`<div class="dvx-bg" aria-hidden="true">${img?`<img src="${esc(img)}" alt="" decoding="async">`:''}<i></i></div>`;

 
 function pickHTML(){
  const hub=S.hub,by=Object.fromEntries((hub?.universes||[]).map(x=>[x.u,x]));
  const worlds=UNIVERSES.map(([u,label],k)=>{const x=by[u]||{},t=x.today,img=coverOf(u);
   const tag=t?.won?`<span class="dvx-tag is-ok">Trouvé · ${plural(t.tries,'essai')}</span>`:t?.tries?`<span class="dvx-tag is-part">En cours · ${plural(t.tries,'essai')}</span>`:'<span class="dvx-tag">À trouver</span>';
   return `<button type="button" class="dvx-uni${t?.won?' is-done':''}" data-dv-world="${u}" style="--a:${esc(x.accent||'#e8433a')};--d:${k*55}ms" ${S.busy?'disabled':''}><span class="dvx-uni-art">${img?`<img src="${esc(img)}" alt="" loading="lazy" decoding="async">`:''}</span>${tag}<span class="dvx-uni-foot"><b>${esc(label)}</b><small>${x.count?`<span>${plural(x.count,'perso')}</span>`:''}${x.found?`<span>${plural(x.found,'joueur')} l’ont trouvé</span>`:''}</small></span></button>`;}).join('');
  return `<section class="dvx dvx-pick" data-dv-key="${esc(keyOf())}" aria-labelledby="dvTitle" aria-busy="${S.busy}">${bg(coverOf('naruto'))}
  <header class="dvx-head"><button type="button" class="dvx-back" data-dv-close>${BACK}<span>Mini jeux</span></button><div class="dvx-ttl"><small>Mini jeu · 6 univers</small><h1 id="dvTitle">Perso mystère</h1></div>
   <ol class="dvx-how"><li><b>1</b><span>Choisis un univers</span></li><li><b>2</b><span>Tape un nom</span></li><li><b>3</b><span>Lis les cases</span></li></ol></header>
  <div data-dv-msg>${S.error?`<p class="dvx-err" role="alert">${esc(S.error)}</p>`:''}</div>
  <p class="dvx-k">Choisis ton univers <em>Un perso du jour par univers, le même pour tous. Moins d’essais = plus de ki.</em></p>
  <div class="dvx-unis">${worlds}</div>
  <p class="dvx-k dvx-k-end">Jusqu’à <b>1 000 ki</b> par perso du jour · nouveau perso à minuit (heure de Paris)</p></section>`;
 }

 
 function cellHTML(c,k,isNew){const dir=c.dir?` is-${c.dir}`:'';const label=c.s==='ok'?'identique':c.s==='part'?'en partie':'faux';
  const vals=String(c.v).split(', ');
  return `<td class="dvx-cell is-${c.s}${dir}${isNew?' is-new':''}" style="--k:${k}" aria-label="${esc(c.v)} : ${label}${c.dir?c.dir==='up'?', plus tard ou plus haut':', plus tôt ou plus bas':''}">${c.dir?`<span class="dvx-arrow">${ARROW}</span>`:''}<span class="dvx-val${vals.length>1?' is-multi':''}">${vals.map(v=>`<span>${esc(v)}</span>`).join('')}</span></td>`;}
 const rowHTML=r=>`<tr class="${r.id===S.fresh?'is-new':''}"><th class="dvx-who" scope="row"><span class="dvx-face">${face(r.img,r.name)}</span><b>${esc(r.name)}</b></th>${r.cells.map((c,k)=>cellHTML(c,k,r.id===S.fresh)).join('')}</tr>`;
 function boardHTML(){const g=S.g;
  if(!g.guesses.length)return `<div class="dvx-empty"><b>?</b><p>${g.mode==='daily'?'Le perso du jour t’attend.':'Un perso tiré au hasard t’attend.'} Commence par n’importe quel nom : chaque case te guide.</p></div>`;
  return `<div class="dvx-board"><table class="dvx-grid" style="--cols:${g.cols.length}"><thead><tr><th class="dvx-th-who">Perso</th>${g.cols.map(c=>`<th>${esc(c.label)}</th>`).join('')}</tr></thead><tbody data-dv-rows>${g.guesses.map(rowHTML).join('')}</tbody></table></div>`;}
 function statsHTML(){const g=S.g,n=g.guesses.length,daily=g.mode==='daily';
  const ki=g.won?(g.reward>0?`+${fr(g.reward)}`:'0'):daily&&!g.practice?fr(kiFor(n+1)):'—';
  return `<div class="dvx-st"><dt>Essais</dt><dd>${fr(n)}</dd></div><div class="dvx-st is-ki"><dt>${g.won?'Ki gagné':'Ki en jeu'}</dt><dd>${ki}</dd></div>${daily?`<div class="dvx-st"><dt>Trouvé par</dt><dd>${fr(g.found)}</dd></div>`:''}`;}
 function cardHTML(){const g=S.g,r=g.won?g.reveal:null,img=r?.img?(typeof cardThumb==='function'?cardThumb(r.img):r.img):'';
  if(!r)return `<div class="dvx-card is-hidden"><span class="dvx-card-art"><b>?</b></span><span class="dvx-card-name">Perso mystère</span></div>`;
  return `<div class="dvx-card is-shown${g.gaveUp?' is-giveup':''}"><span class="dvx-card-art">${img?`<img src="${esc(img)}" alt="${esc(r.name)}">`:`<b>${esc(r.name.slice(0,1))}</b>`}</span><span class="dvx-card-name">${esc(r.name)}</span></div>`;}
 function searchHTML(){const g=S.g,U=UNIVERSES.find(x=>x[0]===g.u);
  return `<div class="dvx-search"><label class="mg-sr" for="dvInput">Nom d’un personnage</label><span class="dvx-search-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></span><input id="dvInput" data-dv-input type="text" autocomplete="off" spellcheck="false" enterkeyhint="go" placeholder="Tape le nom d’un perso de ${esc(U?.[1]||'')}…" value="${esc(S.query)}" ${S.busy?'readonly':''} aria-autocomplete="list" aria-controls="dvList"><kbd class="dvx-kbd">Entrée ↵</kbd><ul class="dvx-list" id="dvList" role="listbox" data-dv-list>${listHTML(matches())}</ul></div>`;}
 function winHTML(){const g=S.g,r=g.reveal,n=g.guesses.length;
  const kick=g.gaveUp?'C’ÉTAIT…':g.mode==='daily'?'PERSO DU JOUR TROUVÉ':'TROUVÉ';
  const ki=g.reward>0?`<span class="dvx-win-ki">+${fr(g.reward)} ki</span>`:g.mode==='daily'&&!g.practice&&!g.gaveUp?'<span class="dvx-win-note">Ki déjà gagné pour ce perso aujourd’hui.</span>':'';
  return `<div class="dvx-win${g.gaveUp?' is-giveup':''}" role="status"><div class="dvx-win-copy"><small>${kick}</small><h2>${esc(r.name)}</h2><p>${g.gaveUp?`Abandon après ${plural(n,'essai')}.`:`En ${plural(n,'essai')}.`}${g.mode==='daily'&&g.found?` <span>${plural(g.found,'joueur')} l’ont trouvé aujourd’hui.</span>`:''}</p>${ki}</div><div class="dvx-win-actions"><button type="button" class="dvx-go" data-dv-mode="free" data-dv-again>${g.mode==='free'?'Nouvelle partie':'Partie libre'}</button><button type="button" class="dvx-sq" data-dv-back>Autre univers</button></div>${g.mode==='daily'?'<p class="dvx-win-note">Nouveau perso du jour à minuit (heure de Paris).</p>':''}</div>`;}
 const giveUpHTML=()=>{const g=S.g;return g.mode==='free'&&!g.won&&g.guesses.length?'<button type="button" class="dvx-sq dvx-giveup" data-dv-giveup>Abandonner et voir le perso</button>':'';};
 function gameHTML(){
  const g=S.g,U=UNIVERSES.find(x=>x[0]===g.u);
  const tabs=`<div class="dvx-tabs" role="tablist"><button type="button" role="tab" aria-selected="${g.mode==='daily'}" class="${g.mode==='daily'?'is-on':''}" data-dv-mode="daily">Perso du jour</button><button type="button" role="tab" aria-selected="${g.mode==='free'}" class="${g.mode==='free'?'is-on':''}" data-dv-mode="free">Partie libre</button></div>`;
  return `<section class="dvx dvx-game" data-dv-key="${esc(keyOf())}" style="--a:${esc(g.accent||'#e8433a')}" aria-labelledby="dvGameTitle" aria-busy="${S.busy}">${bg(coverOf(g.u))}
  <header class="dvx-head"><button type="button" class="dvx-back" data-dv-back>${BACK}<span>Univers</span></button><div class="dvx-ttl"><small>Perso mystère · ${g.mode==='daily'?'Perso du jour':'Partie libre'}</small><h1 id="dvGameTitle">${esc(U?.[1]||'')}</h1></div>${tabs}</header>
  <aside class="dvx-side"><div class="dvx-cardslot" data-dv-card>${cardHTML()}</div><dl class="dvx-sts" data-dv-stats>${statsHTML()}</dl><ul class="dvx-legend" aria-label="Légende"><li><i class="is-ok"></i>Identique</li><li><i class="is-part"></i>En partie</li><li><i class="is-ko"></i>Différent</li><li><i class="is-arrow">${ARROW}</i>Plus loin / plus haut</li></ul><div data-dv-giveup-slot>${giveUpHTML()}</div></aside>
  <div class="dvx-main">${g.practice&&g.mode==='daily'?'<p class="dvx-note">Entraînement : connecte-toi avec Discord pour gagner du ki.</p>':''}<div data-dv-msg>${S.error?`<p class="dvx-err" role="alert">${esc(S.error)}</p>`:''}</div><div class="dvx-stage" data-dv-stage>${g.won&&g.reveal?winHTML():searchHTML()}</div><div data-dv-boardwrap>${boardHTML()}</div></div></section>`;
 }
 function listHTML(list){if(!S.query)return '';if(!list.length)return '<li class="dvx-none">Aucun perso trouvé (ou déjà essayé).</li>';
  return list.map((c,k)=>`<li role="option" aria-selected="${k===S.sel}" class="${k===S.sel?'is-sel':''}" data-dv-pick="${c.id}"><span class="dvx-face">${face(c.img,c.name)}</span><span>${esc(c.name)}</span></li>`).join('');}

 
 
 function keyOf(){if(S.screen==='game'&&S.g)return ['game',S.g.u,S.g.mode,S.g.won?1:0,S.g.guesses.length].join('|');return ['pick',S.hub?1:0,S.error?1:0].join('|');}
 const syncKey=()=>{const root=document.querySelector('#viewRoot .dvx');if(root)root.dataset.dvKey=keyOf();};
 function addRow(row){
  const wrap=$('[data-dv-boardwrap]');if(!wrap){redraw();return;}
  const body=wrap.querySelector('[data-dv-rows]');
  if(body){body.querySelectorAll('.is-new').forEach(x=>x.classList.remove('is-new'));body.insertAdjacentHTML('afterbegin',rowHTML(row));}
  else wrap.innerHTML=boardHTML();
  const st=$('[data-dv-stats]');if(st)st.innerHTML=statsHTML();
  const gs=$('[data-dv-giveup-slot]');if(gs)gs.innerHTML=giveUpHTML();
  if(S.g.won)setTimeout(showEnd,row.cells.length*140+120);
  else{const i=$('[data-dv-input]');if(i)i.value='';refreshList();}
  syncKey();
 }
 function showEnd(){
  if(!S.g?.won||!document.querySelector('#viewRoot .dvx-game'))return;
  const c=$('[data-dv-card]');if(c)c.innerHTML=cardHTML();
  const st=$('[data-dv-stats]');if(st)st.innerHTML=statsHTML();
  const gs=$('[data-dv-giveup-slot]');if(gs)gs.innerHTML='';
  const sg=$('[data-dv-stage]');if(sg){sg.innerHTML=winHTML();if(!window.matchMedia?.('(pointer:coarse)').matches)sg.querySelector('[data-dv-again]')?.focus({preventScroll:true});}
  syncKey();
 }

 
 globalThis.dvHTML=()=>S.screen==='game'&&S.g?gameHTML():pickHTML();
 globalThis.dvRender=root=>{
  const cur=root.querySelector(':scope>.dvx');
  if(cur&&cur.dataset.dvKey===keyOf())return;   
  root.innerHTML=globalThis.dvHTML();
 };

 
 function refreshList(){const ul=document.querySelector('[data-dv-list]');if(ul)ul.innerHTML=listHTML(matches());}
 document.addEventListener('input',e=>{const i=e.target.closest?.('[data-dv-input]');if(!i)return;S.query=i.value;S.sel=0;refreshList();});
 document.addEventListener('keydown',e=>{const i=e.target.closest?.('[data-dv-input]');if(!i)return;const list=matches();
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!list.length)return;e.preventDefault();S.sel=(S.sel+(e.key==='ArrowDown'?1:-1)+list.length)%list.length;refreshList();return;}
  if(e.key==='Enter'){e.preventDefault();const c=list[S.sel]||list[0];if(c)guess(c.id);}
  if(e.key==='Escape'){S.query='';i.value='';refreshList();}});
 document.addEventListener('click',e=>{
  if(typeof view==='undefined'||view!=='minigames')return;
  if(e.target.closest('[data-dv-open]')){sfx('stamp');openPicker();return;}
  if(!globalThis.dvOpen())return;
  const w=e.target.closest('[data-dv-world]');if(w&&!w.disabled){sfx('stamp');startGame(w.dataset.dvWorld,'daily');return;}
  const p=e.target.closest('[data-dv-pick]');if(p){guess(Number(p.dataset.dvPick));return;}
  const m=e.target.closest('[data-dv-mode]');if(m&&!m.disabled&&S.g&&(m.dataset.dvMode!==S.g.mode||m.hasAttribute('data-dv-again'))){startGame(S.g.u,m.dataset.dvMode);return;}
  if(e.target.closest('[data-dv-giveup]')){giveUp();return;}
  if(e.target.closest('[data-dv-back]')){if(S.busy)return;S.g=null;openPicker();return;}
  if(e.target.closest('[data-dv-close]')){S.open=false;S.g=null;redraw();}
 });
 
 const root=document.getElementById('viewRoot');
 if(root)new MutationObserver(()=>{const on=!!root.querySelector(':scope>.dvx');if(document.documentElement.classList.contains('dv-on')!==on)document.documentElement.classList.toggle('dv-on',on);}).observe(root,{childList:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"devinette.js");}
/* prestige.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 if(typeof headings!=='undefined')headings.prestige=['PRESTIGE','Prestige','Une monnaie rare, qui se mérite.'];
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
 const fr=n=>(Number(n)||0).toLocaleString('fr-FR');
 const thumb=u=>typeof cardThumb==='function'?cardThumb(u):u;
 const sfx=(k,o)=>{try{if(typeof yuroSfx==='function')yuroSfx(k,o);}catch{}};
 const live=()=>typeof cloudIsLive==='function'&&cloudIsLive()&&typeof cloudIdentity==='function'&&!!cloudIdentity();
 const ui={busy:false,confirm:null,confirmTimer:0,allSeries:false,ranked:null,rankedAt:0,rankedLoading:false,flash:''};
 const TOKEN='<i class="pr-tk" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2l2.6 5.6L20 8.6l-4 4.1.9 5.8L12 15.8 7.1 18.5 8 12.7 4 8.6l5.4-1z" fill="currentColor"/></svg></i>';

 
 const navBtn=document.createElement('button');navBtn.type='button';navBtn.className='nav-item prestige-nav';navBtn.dataset.view='prestige';
 navBtn.innerHTML='<span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.4 5 5.6.8-4 3.9.9 5.5L12 15.6 7.1 18.2 8 12.7 4 8.8l5.6-.8z"/></svg></span><span class="nav-copy"><b>Prestige</b><em>Tokens & objets exclusifs</em></span><span class="nav-chevron" aria-hidden="true">›</span>';
 const placeNav=()=>{const nav=document.querySelector('.primary-nav');if(!nav||nav.contains(navBtn))return;const after=nav.querySelector('.minigames-nav')||nav.querySelector('.discord-nav');if(after)after.after(navBtn);else nav.append(navBtn);};
 placeNav();setTimeout(placeNav,0);

 
 const P=()=>typeof normalizePrestige==='function'?normalizePrestige(typeof state!=='undefined'?state.prestige:null):{tokens:0,earned:0,series:[],rankedMonth:'',log:[]};
 const cardList=()=>typeof cards!=='undefined'&&Array.isArray(cards)?cards:[];
 function seriesRows(){const p=P(),names=[...new Set(cardList().map(c=>c&&c.series).filter(Boolean))];
  return names.map(s=>({name:s,...prestigeSeriesProgress(s),claimed:p.series.includes(s)})).filter(r=>r.total>=PRESTIGE.seriesMin)
   .sort((a,b)=>(b.complete&&!b.claimed)-(a.complete&&!a.claimed)||a.claimed-b.claimed||b.owned/b.total-a.owned/a.total||a.name.localeCompare(b.name,'fr'));}
 function recycleRows(){ return cardList().filter(c=>c&&prestigeRecycleRate(c)&&prestigeSpareCopies(state,c.id)>0).map(c=>({card:c,extra:prestigeSpareCopies(state,c.id),rate:prestigeRecycleRate(c)})).sort((a,b)=>b.extra*b.rate.tokens/b.rate.copies-a.extra*a.rate.tokens/a.rate.copies);}
 async function loadRanked(force){ if(!live()||ui.rankedLoading||(!force&&ui.ranked&&(Date.now()-ui.rankedAt<300000||P().rankedMonth===prestigeMonthKey())))return;ui.rankedLoading=true;
  try{const r=await fetch('/api/ranked',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(12000)});const d=await r.json().catch(()=>({}));if(r.ok&&d.profile){const pr=d.profile;ui.ranked={elo:Number(pr.elo)||0,games:(Number(pr.wins)||0)+(Number(pr.losses)||0)+(Number(pr.draws)||0)};ui.rankedAt=Date.now();}}catch{}
  finally{ui.rankedLoading=false;if(typeof view!=='undefined'&&view==='prestige')render();}}

 
 async function run(command,local,okText){
  if(ui.busy)return false;ui.busy=true;render();const before=P().tokens;
  try{if(live()&&typeof authorityImmediate==='function'){if(!await authorityImmediate(command))return false;}
   else{local();if(typeof save==='function')save();}
   const gained=P().tokens-before;if(gained>0){ui.flash='+'+gained;sfx('reward');}else sfx('purchase');
   if(okText)notify(okText(gained));if(typeof updateStats==='function')try{updateStats();}catch{}return true;}
  catch(e){notify(e.message||'Action impossible pour le moment.');sfx('error');return false;}
  finally{ui.busy=false;render();try{paintChip();}catch{}if(typeof view!=='undefined'&&view==='profile'&&typeof renderProfile==='function'&&!document.querySelector('dialog[open]'))renderProfile();}}
 function ask(id){if(ui.confirm===id)return true;ui.confirm=id;clearTimeout(ui.confirmTimer);ui.confirmTimer=setTimeout(()=>{ui.confirm=null;render();if(view==='profile'&&typeof renderProfile==='function')renderProfile();},5000);sfx('tap');render();if(view==='profile'&&typeof renderProfile==='function')renderProfile();return false;}

 
 const avatar=()=>{const p=typeof state!=='undefined'?state.profile||{}:{},img=p.avatar&&/^(https:|data:image\/)/.test(p.avatar)?p.avatar:'';return `<span class="cs-avatar">${img?`<img src="${esc(img)}" alt="">`:`<b>${esc(String(p.name||'Y').trim().charAt(0).toUpperCase()||'Y')}</b>`}</span>`;};
 
 const medal=k=>`<span class="pr-medal" aria-hidden="true"><i class="pr-medal-rays"></i><i class="pr-medal-ring"></i><b lang="ja">${k}</b></span>`;
 function headHTML(p){const B=prestigeConfig().booster;return `<header class="pr-hero">${medal('栄')}<div class="pr-hero-id"><span class="pr-kicker">ÉDITION · YURO · MONNAIE RARE</span><h1 class="pr-gold">Prestige</h1><p>Les Prestige Tokens ne s’achètent jamais. Ils récompensent les meilleurs : Ranked, guilde, collection. Rares par nature, ils ouvrent le booster Prestige et la boutique d’objets exclusifs.</p></div>
  <div class="pr-plaque"><span>Ton trésor</span><b class="pr-bal">${TOKEN}<span>${fr(p.tokens)}</span>${ui.flash?`<em class="pr-flash">${esc(ui.flash)}</em>`:''}</b><small>${fr(p.earned)} gagnés au total</small><button type="button" class="pr-btn is-gold" data-pr-booster>Booster Prestige · ${B.price} ★</button></div></header>`;}
 function sourcesHTML(p){const R=PRESTIGE.ranked,C=PRESTIGE.collector;
  const month=prestigeMonthKey(),done=p.rankedMonth===month,r=ui.ranked,n=r?prestigeRankedReward(r.elo,r.games):0;
  const rankedAct=done?'<span class="pr-done">✓ Récupérée ce mois-ci</span>':!live()?'<span class="pr-note">Connecte-toi avec Discord</span>':!r?`<span class="pr-note">${ui.rankedLoading?'Lecture du rang…':'Rang indisponible'}</span>`:r.games<R.minGames?`<span class="pr-note">Encore ${R.minGames-r.games} match${R.minGames-r.games>1?'s':''}</span>`:n?`<button type="button" class="pr-btn is-gold" data-pr-ranked ${ui.busy?'disabled':''}>Récupérer +${n}</button>`:'<span class="pr-note">Atteins le rang Bronze</span>';
  const rankLine=r?`Ton rang : <b>${esc(prestigeRankedGroup(r.elo))}</b> · ${fr(r.elo)} Elo · ${fr(r.games)} matchs.`:`De 0 (Givre) à ${R.byGroup[6]} (Calamité).`;
  const owned=prestigeDistinctOwned(),reached=Math.floor(owned/C.step),claim=Array.from({length:Math.min(reached,100)},(_,i)=>i+1).find(l=>!p.collector.includes(l)),next=(reached+1)*C.step,pct=Math.min(100,Math.round((owned-reached*C.step)/C.step*100));
  const collAct=claim?`<button type="button" class="pr-btn is-gold" data-pr-collector="${claim}" ${ui.busy?'disabled':''}>Palier ${claim*C.step} · +${C.tokens}</button>`:`<span class="pr-note">${fr(owned)} / ${fr(next)} cartes</span>`;
  const rec=PRESTIGE.recycle;
  const tile=(k,title,gain,freq,how,act,extra='',cls='')=>`<article class="pr-way ${cls}"><header><span class="pr-way-k" aria-hidden="true" lang="ja">${k}</span><h3>${title}</h3></header><div class="pr-way-gain"><b>${gain}</b><span>★</span><small>${freq}</small></div><p class="pr-how"><b>Comment :</b> ${how}</p>${extra}<footer>${act}</footer></article>`;
  return `<section class="pr-panel pr-ways-panel"><h2 class="pr-h"><i lang="ja" aria-hidden="true">道</i>Comment gagner des ★ ?</h2>
   <div class="pr-intro"><p><b>Les ★ ne s’achètent jamais.</b> Il existe trois façons d’en gagner, chacune limitée dans le temps.</p><p>Un joueur actif en gagne environ <b>2 à 4 par semaine</b>. Un booster Prestige coûte <b>${prestigeConfig().booster.price} ★</b>.</p></div><div class="pr-ways">
   ${tile('闘','Saison Ranked',`0 – ${R.byGroup[6]}`,'par mois',`joue au moins ${R.minGames} matchs Ranked dans le mois, puis récupère ici. Jade 1 · Braise 2 · Gardien d'Azur 3 · Gardien de Jade 4 · Gardien Écarlate 6 · Calamité ${R.byGroup[6]}.`+(r?` <span class="pr-me">${rankLine}</span>`:''),rankedAct,'',done?'is-done':'')}
   ${tile('還','Recyclage','+'+rec.Secret.tokens,`pour ${rec.Secret.copies} LR · ${rec.Transcendant.tokens} par TRS`,'échange tes doublons LR (par 3) ou TRS (un par un) dans « Recyclage » plus bas. Ta dernière copie est toujours gardée.','<a class="pr-btn" href="#pr-recycle">Recycler</a>')}
   ${tile('集','Grand collectionneur','+'+C.tokens,`tous les ${C.step} persos`,`possède ${C.step}, ${C.step*2}, ${C.step*3}… personnages différents. Tu en as <b>${fr(owned)}</b>.`,collAct,`<i class="pr-bar" style="--p:${pct}%"></i>`,claim?'is-ready':'')}
  </div></section>`;}
 function recycleHTML(){const rows=recycleRows(),gain=rows.reduce((n,r)=>n+Math.floor(r.extra/r.rate.copies)*r.rate.tokens,0);
  return `<section class="pr-panel" id="pr-recycle"><h2 class="pr-h"><i lang="ja" aria-hidden="true">還</i>Recyclage LR / TRS <small>${gain?'jusqu’à +'+gain+' ★':'rien à recycler'}</small></h2>
  ${rows.length?`<div class="pr-recycle">${rows.slice(0,24).map(({card:c,extra,rate})=>{const groups=Math.floor(extra/rate.copies),one=rate.copies,all=groups*rate.copies,rc=(typeof rarityColors!=='undefined'&&rarityColors[c.rarityOverride||c.rarity])||'#ff414e';
   const b=(n,label,key)=>`<button type="button" class="pr-btn ${ui.confirm===key?'is-confirm':''}" data-pr-recycle="${c.id}" data-n="${n}" data-k="${key}" ${ui.busy||!groups?'disabled':''}>${ui.confirm===key?'Confirmer':label} · +${n/rate.copies*rate.tokens} ★</button>`;
   return `<div class="pr-rc" data-mk="${c.id}" style="--r:${rc}"><span class="pr-rc-art"><img src="${esc(thumb(c.image))}" alt="" loading="lazy" draggable="false"></span><div class="pr-rc-copy"><b>${esc(c.name)}</b><small>${esc(c.series)} · ${esc(typeof rarityLabel==='function'?rarityLabel(c.rarityOverride||c.rarity):c.rarity)}</small><span>${extra} doublon${extra>1?'s':''}${rate.copies>1&&!groups?' · encore '+(rate.copies-extra)+' pour 1 ★':''}</span></div>
    <div class="pr-rc-act">${b(one,'Recycler '+one,'r'+c.id)}${groups>1?b(all,'Tout ('+all+')','a'+c.id):''}</div></div>`;}).join('')}</div>`
   :'<p class="pr-note">Aucun doublon LR ou TRS pour l’instant.</p>'}</section>`;}
 function shopHTML(p){const c=typeof myCosmetics==='function'?myCosmetics():{owned:[],frame:null,titles:[],title:null},av=avatar();
  const item=(it,isTitle)=>{const owned=isTitle?c.titles.includes(it.id):c.owned.includes(it.id),eq=isTitle?c.title===it.id:c.frame===it.id,afford=p.tokens>=it.price,asking=ui.confirm==='b'+it.id;
   const act=eq?`<button type="button" class="pr-btn" data-pr-equip="${isTitle?'t':'f'}" data-id="">Retirer</button>`:owned?`<button type="button" class="pr-btn" data-pr-equip="${isTitle?'t':'f'}" data-id="${it.id}">Équiper</button>`
    :`<button type="button" class="pr-btn ${asking?'is-confirm':'is-gold'}" data-pr-buy="${it.id}" ${afford||asking?'':'disabled'} ${ui.busy?'disabled':''}>${asking?'Confirmer · '+it.price+' ★':afford?'Obtenir · '+it.price+' ★':'Il manque '+(it.price-p.tokens)+' ★'}</button>`;
   return `<article data-mk="${isTitle?'t':'f'}${esc(it.id)}" class="pr-item ${owned?'is-owned':''} ${eq?'is-eq':''}" style="--c:${it.color}"><i class="pr-orn is-tl" aria-hidden="true"></i><i class="pr-orn is-br" aria-hidden="true"></i><div class="pr-stage"><i class="pr-stage-rays" aria-hidden="true"></i><i class="pr-stage-plinth" aria-hidden="true"></i>${isTitle?yuroTitleBadge(it,'m'):yuroFramed(av,it.id,'m')}${eq?'<span class="pr-tag is-on">✓ Équipé</span>':owned?'<span class="pr-tag">Possédé</span>':''}</div><div class="pr-item-copy"><span class="pr-kind"><i lang="ja" aria-hidden="true">極</i>${isTitle?'Titre':'Cadre'} · Édition Prestige</span><b class="pr-item-name">${esc(it.name)}</b>${owned?'':`<span class="pr-price">${it.price} ★</span>`}<p>${esc(isTitle?yuroTitleHint(it):it.hint)}</p></div><div class="pr-item-foot">${act}</div></article>`;};
  return `<section class="pr-panel"><h2 class="pr-h"><i lang="ja" aria-hidden="true">宝</i>Boutique Prestige <small>introuvable avec du ki</small></h2>
  <div class="pr-shop">${yuroPrestigeFrames.map(f=>item(f,false)).join('')}${yuroPrestigeTitles.map(t=>item(t,true)).join('')}</div></section>`;}
 function logHTML(p){if(!p.log.length)return '';const d=t=>{try{return new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});}catch{return '';}};
  return `<section class="pr-panel"><h2 class="pr-h"><i lang="ja" aria-hidden="true">記</i>Derniers gains</h2><ol class="pr-log">${p.log.slice().reverse().map(e=>`<li><span>${esc(e.why)}</span><b>+${fr(e.n)} ★</b><small>${d(e.at)}</small></li>`).join('')}</ol></section>`;}
 function html(){const p=P();return `<section class="pr">${headHTML(p)}${sourcesHTML(p)}${shopHTML(p)}${recycleHTML()}${logHTML(p)}</section>`;}
 
 
 
 function morph(a,b){
  if(a.nodeType===1){for(const at of [...a.attributes])if(!b.hasAttribute(at.name))a.removeAttribute(at.name);for(const at of [...b.attributes])if(a.getAttribute(at.name)!==at.value)a.setAttribute(at.name,at.value);}
  const keyed=new Map();for(const x of a.childNodes)if(x.nodeType===1&&x.hasAttribute('data-mk'))keyed.set(x.nodeName+'|'+x.getAttribute('data-mk'),x);
  const bc=[...b.childNodes];let cur=a.firstChild;
  for(const y of bc){const k=y.nodeType===1&&y.hasAttribute('data-mk')?y.nodeName+'|'+y.getAttribute('data-mk'):null;
   let x=k?keyed.get(k):cur;if(k&&x)keyed.delete(k);
   if(!k&&x&&x.nodeType===1&&x.hasAttribute('data-mk'))x=null;
   if(!x||x.nodeType!==y.nodeType||x.nodeName!==y.nodeName){a.insertBefore(y,cur);continue;}
   if(x!==cur)a.insertBefore(x,cur);else cur=cur.nextSibling;
   if(x.nodeType===1)morph(x,y);else if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue;}
  while(cur){const n=cur.nextSibling;a.removeChild(cur);cur=n;}}
 function render(){if(typeof view==='undefined'||view!=='prestige')return;const root=document.getElementById('viewRoot');if(!root)return;const y=window.scrollY,next=html(),old=root.firstElementChild;
  if(old&&old.classList.contains('pr')&&root.childElementCount===1){const tp=document.createElement('template');tp.innerHTML=next;const nx=tp.content.firstElementChild;if(nx)morph(old,nx);}
  else{root.innerHTML=next;window.scrollTo(0,y);}
  if(ui.flash){const f=ui.flash;setTimeout(()=>{if(ui.flash===f){ui.flash='';root.querySelector('.pr-flash')?.remove();}},1600);}}

 
 
 
 const COINS={candy:{rim:['#ffe0c2','#f07a2a','#7a2f08','#ffb37a'],face:['#ffae6a','#c2501a'],ink:'#3a1404',k:'飴'},ki:{rim:['#fff6d0','#f5c84b','#7a5208','#ffe08a'],face:['#fadb7a','#c4921f'],ink:'#3a2606',k:'気'},
  pr:{rim:['#fff6d6','#e9c36a','#6a4706','#f6dc8e'],face:['#2e2110','#070605'],ink:'#f3d27a',k:'極'}};
 function coinSVG(kind){const c=COINS[kind],id='yc'+kind;let teeth='';for(let i=0;i<24;i++){const a=i*15*Math.PI/180,x=(r)=>(16+Math.sin(a)*r).toFixed(2),y=(r)=>(16-Math.cos(a)*r).toFixed(2);teeth+='<path d="M'+x(14.2)+','+y(14.2)+'L'+x(15.6)+','+y(15.6)+'" stroke="'+c.rim[2]+'" stroke-width="1.1" stroke-opacity=".55"/>';}
  return '<svg viewBox="0 0 32 32" focusable="false" aria-hidden="true" data-yc="'+kind+'"><defs><linearGradient id="'+id+'R" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c.rim[0]+'"/><stop offset=".45" stop-color="'+c.rim[1]+'"/><stop offset=".78" stop-color="'+c.rim[2]+'"/><stop offset="1" stop-color="'+c.rim[3]+'"/></linearGradient><radialGradient id="'+id+'F" cx=".38" cy=".32" r=".78"><stop offset="0" stop-color="'+c.face[0]+'"/><stop offset="1" stop-color="'+c.face[1]+'"/></radialGradient></defs>'
   +'<circle cx="16" cy="16.6" r="15.4" fill="#000" fill-opacity=".55"/><circle cx="16" cy="16" r="15.4" fill="url(#'+id+'R)"/>'+teeth+'<circle cx="16" cy="16" r="12.2" fill="url(#'+id+'F)" stroke="'+c.rim[2]+'" stroke-width=".8"/><circle cx="16" cy="16" r="10.7" fill="none" stroke="'+c.rim[0]+'" stroke-opacity=".5" stroke-width=".7" stroke-dasharray=".9 1.3"/>'
   +'<text x="16" y="16.9" text-anchor="middle" dominant-baseline="middle" font-family="Noto Sans JP,Yu Gothic,sans-serif" font-weight="900" font-size="12.5" fill="'+c.ink+'">'+c.k+'</text><path d="M7.4 10.6A10.2 10.2 0 0 1 13.4 6.2" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/></svg>';}
 function paintCoins(){for(const [sel,kind] of [['.profile.hv2>.wv3-candy','candy'],['.profile.hv2>.wv3-ki','ki'],['.profile.hv2>.wv3-pr','pr']]){const tk=document.querySelector(sel+' .wv3-token');if(tk&&tk.firstElementChild?.getAttribute('data-yc')!==kind)tk.innerHTML=kind==='ki'?'<img data-yc="ki" src="assets/ki-orb.webp" alt="" draggable="false">':coinSVG(kind);}}
 
 {let mo=null;const watch=()=>{const box=document.querySelector('.profile.hv2');if(!box||mo)return;mo=new MutationObserver(()=>paintCoins());mo.observe(box,{childList:true,subtree:true});};setTimeout(watch,0);setTimeout(watch,2000);}
 function paintChip(){const ki=document.querySelector('.wv3-ki');if(!ki)return;let c=ki.parentElement.querySelector('.wv3-pr');
  if(!c){c=document.createElement('button');c.type='button';c.className='wv3 wv3-pr';c.setAttribute('aria-label','Prestige Tokens : ouvrir l’onglet Prestige');ki.after(c);}
  const n=P().tokens,t=fr(n)+' Prestige Token'+(n>1?'s':'');if(c.dataset.n!==String(n)){c.dataset.n=String(n);c.title=t;c.innerHTML='<span class="wv3-token is-pr" aria-hidden="true"></span><strong>'+fr(n)+'</strong>';}
  paintCoins();} globalThis.yuroPrestigeChip=paintChip;
 if(typeof updateStats==='function'){const up=updateStats;updateStats=function(){const r=up.apply(this,arguments);try{paintChip();}catch{}return r;};}
 setTimeout(paintChip,0);setTimeout(paintChip,1500);
 document.addEventListener('click',e=>{if(e.target.closest?.('.wv3-pr')){sfx('tab');switchView('prestige');}});
 
 
 
 
 const B=()=>prestigeConfig().booster;
 const PACK=()=>({id:'prestige',name:'Prestige',symbol:'極',color:'#d8b25e',price:B().price,currency:'prestige',free:false,minRarity:B().minRarity,weights:{...B().weights}});
 let opening=false;
 if(typeof getBoosterDefinition==='function'){const gbd=getBoosterDefinition;getBoosterDefinition=function(id){if(id==='prestige'&&(opening||(typeof packOpeningId!=='undefined'&&packOpeningId==='prestige')))return PACK();return gbd.apply(this,arguments);};}
 
 if(typeof openPack==='function'){const op=openPack;openPack=function(payment,quantity,packId,serverPull){if(packId==='prestige'&&!serverPull){openPrestige(quantity);return;}return op.apply(this,arguments);};}
 const cloudReady=()=>live()&&typeof cloudSaveState!=='undefined'&&cloudSaveState.configured&&!cloudSaveState.blocked&&typeof openPackFromServer==='function';
 async function openPrestige(q=1){q=Math.max(1,Math.min(B().weekly,Math.floor(Number(q)||1)));
  const p=P(),left=prestigeBoosterLeft(p);if(left<q){notify(left?'Il te reste '+left+' booster'+(left>1?'s':'')+' Prestige cette semaine.':'Tu as déjà ouvert tes '+B().weekly+' boosters Prestige cette semaine. Reviens lundi !');return;}
  if(p.tokens<B().price*q){notify('Il te faut '+B().price*q+' Prestige Tokens. Gagne-les dans l’onglet Prestige.');return;}
  if(live()&&!cloudReady()){notify('La sauvegarde en ligne se reconnecte. Patiente un instant puis réessaie.');return;}
  opening=true;
  try{
   if(cloudReady()){await openPackFromServer('prestige',q,'prestige');return;}
   
   let next;try{next=prestigeBoosterPayOn(state.prestige,q);}catch(e){notify(e.message);return;}
   const ranks=['Commun','Rare','Épique','Légendaire','Mythique','Secret'],pool=(typeof boosterPool==='function'?boosterPool('prestige'):[]).filter(c=>ranks.indexOf(c.rarity)>=B().minRarity);
   if(!pool.length||typeof drawCard!=='function'){notify('Aucune carte disponible pour ce booster.');return;}
   const ids=[];for(let i=0;i<q*B().cards;i++)ids.push(drawCard(pool,B().weights).id);
   state.prestigeCards=normalizePrestigeCards(state.prestigeCards);for(const id of ids)state.prestigeCards[id]=(state.prestigeCards[id]||0)+1;
   const qty={};for(const id of ids)qty[id]=(qty[id]??(Number(state.qty[id])||0))+1;
   openPack('prestige',q,'prestige',{ids,qty,ki:state.ki,freeBoosters:state.freeBoosters,freeBoosterAt:state.freeBoosterAt,questBoosters:state.questBoosters||0,referralBoosters:state.referralBoosters||0,prestige:next,
    revision:typeof cloudSaveState!=='undefined'?cloudSaveState.revision:0,updatedAt:typeof cloudSaveState!=='undefined'?cloudSaveState.updatedAt:''});
   if(typeof save==='function')save();
  }finally{opening=false;try{paintChip();}catch{}if(typeof globalThis.bv4PrestigeRefresh==='function')globalThis.bv4PrestigeRefresh();}}
 globalThis.yuroPrestigeOpen=openPrestige;
 
 
 
 
 
 
 
 if(typeof save==='function'&&typeof prestigeClampCards==='function'){const sv=save;save=function(){try{if(state&&state.prestigeCards)prestigeClampCards(state);}catch{}return sv.apply(this,arguments);};}
 const NKEY='yuro-pv-normal';
 const normalIds=(()=>{try{const v=JSON.parse(localStorage.getItem(NKEY)||'[]');return new Set(Array.isArray(v)?v.filter(Number.isSafeInteger):[]);}catch{return new Set();}})();
 const saveNormal=()=>{try{localStorage.setItem(NKEY,JSON.stringify([...normalIds].slice(-2000)));}catch{}};
 const goldShown=id=>!normalIds.has(id);
 
 
 let revealIds=new Set();
 {const bindClose=()=>{const d=document.getElementById('packDialog');if(!d||d.dataset.pvClose)return;d.dataset.pvClose='1';d.addEventListener('close',()=>{revealIds=new Set();d.classList.remove('pv-opening');});};bindClose();document.addEventListener('DOMContentLoaded',bindClose);
  if(typeof openPack==='function'){const op2=openPack;openPack=function(payment,quantity,packId,serverPull){revealIds=packId==='prestige'&&serverPull&&Array.isArray(serverPull.ids)?new Set(serverPull.ids):new Set();bindClose(); document.getElementById('packDialog')?.classList.toggle('pv-opening',revealIds.size>0);return op2.apply(this,arguments);};}}
 if(typeof cardFrontHTML==='function'){const cfh=cardFrontHTML;cardFrontHTML=function(c,options={}){const html=cfh.apply(this,arguments);try{
   if(!c||!Number.isSafeInteger(c.id)||c.rarity==='Transcendant')return html;
   const reveal=!options.collection&&!options.detail&&revealIds.has(c.id);
   const n=typeof prestigeCopiesOf==='function'&&typeof state!=='undefined'?prestigeCopiesOf(state,c.id):0;
   const mine=n>0&&(goldShown(c.id)||(options.collection&&typeof ownership!=='undefined'&&ownership==='prestige'))&&((options.collection&&options.qty!==undefined)||options.detail);
   if(!reveal&&!mine)return html;
   return html+`<span class="pv-gild${reveal||options.detail?' is-live':''}" aria-hidden="true"></span><span class="pv-mark" title="Édition Prestige · exclusive au booster Prestige${n>1?' · '+n+' exemplaires':''}"><b lang="ja">極</b>Prestige${mine&&n>1&&!options.detail?'<i>×'+n+'</i>':''}</span>`;
  }catch{return html;}};}
 
 const goldCount=()=>{const pc=typeof normalizePrestigeCards==='function'?normalizePrestigeCards(state.prestigeCards):{};return Object.keys(pc).filter(id=>prestigeCopiesOf(state,Number(id))>0).length;};
 if(typeof filteredCards==='function'){const fc=filteredCards;filteredCards=function(){const list=fc.apply(this,arguments);try{if(typeof ownership!=='undefined'&&ownership==='prestige')return list.filter(c=>prestigeCopiesOf(state,c.id)>0);}catch{}return list;};}
 if(typeof renderCollection==='function'){const rc=renderCollection;renderCollection=function(){const r=rc.apply(this,arguments);try{const seg=document.querySelector('#viewRoot .cxb-seg');
   if(seg&&!seg.querySelector('[data-ownership="prestige"]')){const on=typeof ownership!=='undefined'&&ownership==='prestige';seg.insertAdjacentHTML('beforeend',`<button class="cxb-own cxb-gold ${on?'active':''}" data-ownership="prestige" aria-pressed="${on}" title="Tes cartes dorées, exclusives au booster Prestige"><b lang="ja" aria-hidden="true">極</b>Dorées<small>${fr(goldCount())}</small></button>`);
    if(on){const grid=document.querySelector('#viewRoot .cxb-seg')?.closest('section');const n=goldCount();const banner=`<div class="pv-banner"><span class="pv-banner-k" lang="ja" aria-hidden="true">極</span><div><b>Édition Prestige · ${fr(n)} carte${n>1?'s':''} dorée${n>1?'s':''}</b><p>Les cartes dorées sont <b>exclusives au booster Prestige</b> : chaque carte qui en sort devient dorée. C’est une apparence de collection (mêmes stats en combat). Sur la fiche d’une carte, choisis « Dorée » ou « Normale ».</p></div><button type="button" class="pv-banner-go" data-pv-go-booster>Booster Prestige</button></div>`;
     const tools=seg.parentElement;if(tools&&!document.querySelector('#viewRoot .pv-banner'))tools.insertAdjacentHTML('afterend',banner);}}}catch{}return r;};}
 document.addEventListener('click',async e=>{if(!e.target.closest?.('[data-pv-go-booster]'))return;await switchView('boosters');setTimeout(()=>document.querySelector('#viewRoot [data-bv4-soon="prestige"]')?.click(),120);});
 
 
 
 globalThis.yuroPrestigeShown=id=>Number.isSafeInteger(id)&&prestigeCopiesOf(state,id)>0&&goldShown(id);
 const gildHTML='<span class="pv-gild is-live" aria-hidden="true"></span><span class="pv-mark" title="Édition Prestige · exclusive au booster Prestige"><b lang="ja">極</b>Prestige</span>';
 if(typeof pm5SlotHTML==='function'){const ps=pm5SlotHTML;pm5SlotHTML=function(c,i,o={}){const html=ps.apply(this,arguments);try{if(!c)return html;
   const gold=o.mine?globalThis.yuroPrestigeShown(Number(c.id)):c.prestige===true;if(!gold)return html;
   return html.replace('<span class="pm6-glare"',gildHTML+'<span class="pm6-glare"').replace('class="pm5-fancard pm5-slot pm6-vslot','class="pm5-fancard pm5-slot pm6-vslot is-prestige');}catch{return html;}};}
 
 let detailId=null;
 if(typeof renderDetail==='function'){const rd=renderDetail;renderDetail=function(id){const r=rd.apply(this,arguments);try{detailId=id;const n=prestigeCopiesOf(state,id),col=document.querySelector('#detailContent .detail-card-column');
   if(n>0&&col&&!col.querySelector('.pv-switch')){const g=goldShown(id);col.insertAdjacentHTML('beforeend',`<div class="pv-switch" role="group" aria-label="Apparence de la carte"><span class="pv-switch-t"><b lang="ja">極</b>${n} copie${n>1?'s':''} Prestige</span><div class="pv-switch-seg"><button type="button" data-pv-mode="gold" aria-pressed="${g}">Dorée</button><button type="button" data-pv-mode="normal" aria-pressed="${!g}">Normale</button></div></div>`);}}catch{}return r;};}
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-pv-mode]');if(!b||detailId===null)return;e.preventDefault();e.stopPropagation();
  const id=detailId,toGold=b.dataset.pvMode!=='normal';if(goldShown(id)===toGold)return;
  if(toGold)normalIds.delete(id);else normalIds.add(id);saveNormal();sfx('tap');
   
  try{const front=document.querySelector('#detailContent .detail-front');
   if(front){front.querySelectorAll(':scope>.pv-gild,:scope>.pv-mark').forEach(x=>x.remove());if(toGold){const n=prestigeCopiesOf(state,id);front.insertAdjacentHTML('beforeend',`<span class="pv-gild is-live" aria-hidden="true"></span><span class="pv-mark" title="Édition Prestige · exclusive au booster Prestige${n>1?' · '+n+' exemplaires':''}"><b lang="ja">極</b>Prestige</span>`);}}
   else renderDetail(id);
   b.closest('.pv-switch')?.querySelectorAll('[data-pv-mode]').forEach(x=>x.setAttribute('aria-pressed',String((x.dataset.pvMode!=='normal')===toGold)));}catch{try{renderDetail(id);}catch{}}
  try{dispatchEvent(new Event('yuro:state'));}catch{} 
  if(typeof view!=='undefined'&&view==='collection')document.querySelectorAll('#viewRoot .card-tile:not([data-react-island] *)').forEach(t=>{if(Number(t.querySelector('button[data-card]')?.dataset.card)===id)dressTile(t);});
  else if(typeof view!=='undefined'&&view==='profile'&&typeof renderView==='function')try{renderView();}catch{}
  syncIfShowcased(id);},true);
  
 let syncT=0;function syncIfShowcased(id){if(typeof syncPublishedWishlist!=='function')return;
  try{if(typeof profileVitrine==='function'&&typeof readPlayerProfile==='function'&&typeof playerProfileMetrics==='function'&&!profileVitrine(playerProfileMetrics(),readPlayerProfile()).some(c=>c&&Number(c.id)===id))return;}catch{}
  clearTimeout(syncT);syncT=setTimeout(()=>{try{syncPublishedWishlist();}catch{}},1500);} 
 globalThis.yuroPrestigeShopHTML=()=>shopHTML(P());
 
 
 
 function dressTile(tile){const btn=tile.querySelector('button[data-card]');if(!btn)return;const id=Number(btn.dataset.card),n=Number.isSafeInteger(id)?prestigeCopiesOf(state,id):0;
  const old=tile.querySelector('.pv-tile-switch');if(!n){old?.remove();btn.querySelectorAll(':scope>.pv-gild,:scope>.pv-mark').forEach(x=>x.remove());return;}
  const g=goldShown(id),has=btn.querySelector(':scope>.pv-gild');
  if(g&&!has)btn.insertAdjacentHTML('beforeend',`<span class="pv-gild" aria-hidden="true"></span><span class="pv-mark" title="Édition Prestige"><b lang="ja">極</b>Prestige${n>1?'<i>×'+n+'</i>':''}</span>`);
  if(!g)btn.querySelectorAll(':scope>.pv-gild,:scope>.pv-mark').forEach(x=>x.remove());
  const sw=`<div class="pv-tile-switch" role="group" aria-label="Apparence de la carte"><button type="button" data-pv-tile="${id}" data-pv-to="gold" aria-pressed="${g}"><b lang="ja" aria-hidden="true">極</b>Dorée</button><button type="button" data-pv-tile="${id}" data-pv-to="normal" aria-pressed="${!g}">Normale</button></div>`;
  if(old)old.outerHTML=sw;else tile.insertAdjacentHTML('beforeend',sw);}
 function dressGrid(root=document){if(typeof view==='undefined'||view!=='collection')return;root.querySelectorAll?.('#viewRoot .card-tile:not([data-react-island] *)').forEach(dressTile);}
 globalThis.yuroPrestigeGoldShown=goldShown;
 globalThis.yuroPrestigeDressGrid=dressGrid;
 if(typeof renderCollection==='function'){const rc2=renderCollection;renderCollection=function(){const r=rc2.apply(this,arguments);try{dressGrid();}catch{}return r;};}
 {let mo=null;const watch=()=>{const vr=document.getElementById('viewRoot');if(!vr||mo)return;mo=new MutationObserver(rs=>{if(typeof view==='undefined'||view!=='collection')return;for(const r of rs)for(const nd of r.addedNodes){if(nd.nodeType!==1||nd.closest?.('[data-react-island]'))continue;if(nd.classList?.contains('card-tile'))dressTile(nd);else if(!nd.closest?.('.card-tile'))nd.querySelectorAll?.('.card-tile').forEach(dressTile);}});mo.observe(vr,{childList:true,subtree:true});};watch();document.addEventListener('DOMContentLoaded',watch);}
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-pv-tile]');if(!b)return;e.preventDefault();e.stopPropagation();const id=Number(b.dataset.pvTile);if(!Number.isSafeInteger(id))return;
  if(b.dataset.pvTo==='normal')normalIds.add(id);else normalIds.delete(id);saveNormal();try{sfx('tap');}catch{}const tile=b.closest('.card-tile'); if(tile?.closest('[data-react-island]'))dispatchEvent(new Event('yuro:state'));else if(tile)dressTile(tile);syncIfShowcased(id);},true);

 const prev=renderView;renderView=function(){if(view==='prestige'){document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');render();loadRanked(false);return;}return prev.apply(this,arguments);};
 document.addEventListener('click',async e=>{
  if(typeof view==='undefined'||(view!=='prestige'&&!(view==='profile'&&e.target.closest?.('.cs-prestige'))))return;
  const go=e.target.closest('[data-pr-go]');if(go){switchView(go.dataset.prGo);return;}
  if(e.target.closest('[data-pr-allseries]')){ui.allSeries=!ui.allSeries;render();return;}
  if(e.target.closest('[data-pr-booster]')){await switchView('boosters');setTimeout(()=>document.querySelector('#viewRoot [data-bv4-soon="prestige"]')?.click(),120);return;}
  const cl=e.target.closest('[data-pr-collector]');if(cl&&!cl.disabled){const lv=Number(cl.dataset.prCollector);await run({kind:'prestige-collector',level:lv},()=>claimPrestigeCollector(lv),n=>'✦ Grand collectionneur : +'+n+' Prestige Tokens.');return;}
  if(e.target.closest('[data-pr-ranked]')){await run({kind:'prestige-ranked'},()=>claimPrestigeRanked(ui.ranked),n=>'✦ Saison Ranked : +'+n+' Prestige Tokens.');return;}
  const s=e.target.closest('[data-pr-series]');if(s&&!s.disabled){const name=s.dataset.prSeries;await run({kind:'prestige-series',series:name},()=>claimPrestigeSeries(name),n=>'✦ Univers « '+name+' » complété : +'+n+' Prestige Tokens.');return;}
  const r=e.target.closest('[data-pr-recycle]');if(r&&!r.disabled){const id=Number(r.dataset.prRecycle),n=Number(r.dataset.n),key=r.dataset.k||('r'+id);if(!ask(key))return;ui.confirm=null;
   await run({kind:'prestige-recycle',cardId:id,count:n},()=>recyclePrestige(id,n),g=>'✦ Recyclage : +'+g+' Prestige Token'+(g>1?'s':'')+'.');return;}
  const b=e.target.closest('[data-pr-buy]');if(b&&!b.disabled){const id=b.dataset.prBuy,it=yuroFrameById(id)||yuroTitleById(id);if(!it||it.currency!=='prestige')return;if(!ask('b'+id))return;ui.confirm=null;
   await run({kind:'cosmetic-buy',item:id},()=>buyCosmetic(id),()=>'✦ '+it.name+' obtenu et équipé !');if(yuroTitleById(id)&&typeof syncPublishedWishlist==='function')syncPublishedWishlist();return;}
  const q=e.target.closest('[data-pr-equip]');if(q){const id=q.dataset.id||null,isT=q.dataset.prEquip==='t';
   await run({kind:isT?'cosmetic-title':'cosmetic-equip',item:id},()=>isT?equipTitle(id):equipCosmetic(id),()=>id?'✦ Équipé.':'Retiré.');if(isT&&typeof syncPublishedWishlist==='function')syncPublishedWishlist();return;}
 });
 if(location.hash==='#prestige')setTimeout(()=>{if(typeof switchView==='function')switchView('prestige',{scroll:false});},0);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"prestige.js");}
/* honors.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
 const HONORS={
  ranked:{1:{k:'帝',name:'Empereur de l’Arène'},2:{k:'将',name:'Général de l’Arène'},3:{k:'剣',name:'Lame de l’Arène'},label:'Ranked'},
  tower:{1:{k:'主',name:'Seigneur du Château'},2:{k:'守',name:'Gardien d’argent'},3:{k:'衛',name:'Sentinelle de bronze'},label:'Château de l’infini'}
 };
 const metal=r=>r===1?'gold':r===2?'silver':'bronze';
 function plaque(kind,rank,size='',season=0){const h=HONORS[kind]?.[rank];if(!h)return '';const past=Number.isSafeInteger(season)&&season>0?' · Saison '+season:'';
  return `<span class="hn hn-${metal(rank)} hn-${kind}${size?' is-'+size:''}${past?' is-past':''}" title="${esc(h.name)} · top ${rank} ${esc(HONORS[kind].label)}${past?esc(past)+' (titre permanent)':' (saison en cours)'}"><i class="hn-k" lang="ja" aria-hidden="true">${h.k}</i><span class="hn-copy"><b>${esc(h.name)}</b><small>Top ${rank} · ${esc(HONORS[kind].label)}${esc(past)}</small></span><i class="hn-sheen" aria-hidden="true"></i></span>`;}
 globalThis.yuroHonorPlaque=plaque;

 
 
 const wrapRanked=()=>{if(typeof rankedStandingsHTML!=='function'||rankedStandingsHTML.__hn)return;const base=rankedStandingsHTML;rankedStandingsHTML=function(){let html=base.apply(this,arguments);try{
   for(const n of [1,2,3]){let at=html.indexOf('rv-pod place-'+n);if(at<0)at=html.indexOf('ranked-podium-player place-'+n);if(at<0)continue;const ends=['</h2>','</h3>'].map(s=>html.indexOf(s,at)).filter(i=>i>0);if(!ends.length)continue;const end=Math.min(...ends)+5;html=html.slice(0,end)+plaque('ranked',n,'sm')+html.slice(end);}}catch{}return html;};rankedStandingsHTML.__hn=true;};
 wrapRanked();document.addEventListener('DOMContentLoaded',wrapRanked);
 
 if(typeof infinityLadderHTML==='function'){const base=infinityLadderHTML;infinityLadderHTML=function(){let html=base.apply(this,arguments);try{
   const d=typeof infinityUI!=='undefined'?infinityUI.data:null,top=(d?.players||[]).filter(p=>p.rank>=1&&p.rank<=3).sort((a,b)=>a.rank-b.rank);
   if(top.length){const name=p=>typeof infinityPlayerProfile==='function'?infinityPlayerProfile(p).name:p.name,av=p=>typeof infinityPlayerAvatarHTML==='function'?infinityPlayerAvatarHTML(p):'';
    const order=[top.find(p=>p.rank===2),top.find(p=>p.rank===1),top.find(p=>p.rank===3)].filter(Boolean);
    const podium=`<div class="hn-thrones" aria-label="Trônes de la saison"><span class="hn-thrones-t"><i lang="ja" aria-hidden="true">玉座</i>Trônes de la saison</span><div class="hn-thrones-row">${order.map(p=>`<div class="hn-throne is-${metal(p.rank)} ${p.mine?'is-me':''}"><span class="hn-throne-av">${av(p)}</span><b>${esc(name(p))}${p.mine?' <small>toi</small>':''}</b><span class="hn-throne-best">Chambre ${Number(p.best)||0}</span>${plaque('tower',p.rank,'sm')}<i class="hn-step" aria-hidden="true">${p.rank}</i></div>`).join('')}</div></div>`;
    html=html.replace(/(<\/header><p>[^<]*<\/p>)/,'$1'+podium);}
   for(const n of [1,2,3]){const re=new RegExp('(<article class="infinity-rank [^"]*top-'+n+'"[\\s\\S]*?<strong>[\\s\\S]*?</strong>)');html=html.replace(re,'$1'+'<span class="hn-inline">'+plaque('tower',n,'xs')+'</span>');}
  }catch{}return html;};}
 
 if(typeof infinityRewardHTML==='function'){const base=infinityRewardHTML;infinityRewardHTML=function(){const html=base.apply(this,arguments);return html+`<article class="hn-reward"><span class="eyebrow">TITRES D’HONNEUR · TOP 3</span><div class="hn-reward-list">${[1,2,3].map(n=>plaque('tower',n)).join('')}</div><p>Portés sur ton profil et dans les classements tant que tu tiens ta place cette saison.</p></article>`;};}

 
 const cache={ranked:null,at:0,loading:false};
 const live=()=>typeof cloudIsLive==='function'&&cloudIsLive();
 async function loadRanked(){if(cache.loading||!live()||Date.now()-cache.at<120000)return;cache.loading=true;
  try{const r=await fetch('/api/ranked?leaderboard=1',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(12000)});const d=await r.json().catch(()=>null);if(r.ok&&d)cache.ranked=d;cache.at=Date.now();}catch{cache.at=Date.now();}
  finally{cache.loading=false;if(typeof view!=='undefined'&&view==='profile'&&typeof renderProfile==='function'&&!document.querySelector('dialog[open]'))renderProfile();}}
 function honorsOf(who){const out=[];
  const rk=(typeof rankedStandingsUI!=='undefined'&&rankedStandingsUI.data)||cache.ranked;for(const p of (rk?.players||[]).slice(0,3)){const pos=Number(p.position)||0;if(pos>=1&&pos<=3&&((who.mine&&p.mine)||(who.pid&&p.pid&&p.pid===who.pid)))out.push(['ranked',pos]);}
  
  for(const h of (rk?.seasonHonors||[])){const pos=Number(h.rank)||0,season=Number(h.season)||0;if(pos>=1&&pos<=3&&season>0&&((who.mine&&h.mine)||(who.pid&&h.pid&&h.pid===who.pid)))out.push(['ranked',pos,season]);}
  const tw=typeof infinityUI!=='undefined'?infinityUI.data:null;for(const p of (tw?.players||[])){if(p.rank>=1&&p.rank<=3&&((who.mine&&p.mine)||(who.pid&&p.pid&&p.pid===who.pid)))out.push(['tower',p.rank]);}
  return out;}
 globalThis.yuroHonorsOf=honorsOf;
 const honorsHTML=list=>list.length?`<div class="hn-row" aria-label="Titres d’honneur">${list.map(([k,r,season])=>plaque(k,r,'',season)).join('')}</div>`:'';
 if(typeof renderProfile==='function'){const base=renderProfile;renderProfile=function(){const r=base.apply(this,arguments);try{loadRanked();const meta=document.querySelector('#viewRoot .pm6-meta, #viewRoot .pm6-hero');if(meta&&!meta.querySelector('.hn-row'))meta.insertAdjacentHTML('beforeend',honorsHTML(honorsOf({mine:true})));}catch{}return r;};}
 
 if(typeof openSharedPlayerProfile==='function'){const base=openSharedPlayerProfile;openSharedPlayerProfile=async function(pid){const r=await base.apply(this,arguments);try{loadRanked();const d=document.getElementById('sharedPlayerDialog'),meta=d?.querySelector('.pm6-meta, .pm6-hero');if(meta&&!meta.querySelector('.hn-row'))meta.insertAdjacentHTML('beforeend',honorsHTML(honorsOf({pid:String(pid||'')})));}catch{}return r;};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"honors.js");}
/* trs-v2.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof transcendentCardFaceHTML!=='function')return;
 const PALETTES={
  
  cosmic:{k:'宙',c:['#b48cff','#7df0ff','#ff7ad9','#ffffff','#5b3cff']},
  
  ash:{k:'崩',c:['#ece9e3','#6f6b66','#ffffff','#2a2928','#bfbab2']},
  
  ryuk:{k:'死',c:['#ff2a3a','#2a0006','#f2e6d0','#8a0010','#ffffff']},
  
  sun:{k:'陽',c:['#fff3b0','#ffb000','#ff6a1a','#ffffff','#c97a00']},
  jade:{k:'翠',c:['#9dffc0','#2fbf80','#e9fff5','#0b6a44','#7df0ff']},
  ocean:{k:'海',c:['#8fe8ff','#2a5bff','#ffffff','#0b2a8a','#9dffe9']},
  sakura:{k:'桜',c:['#ffd6e6','#ff7fb0','#ffffff','#c2477c','#fff3c4']},
  storm:{k:'雷',c:['#fffbe0','#ffe14a','#9fb4ff','#ffffff','#5b6bff']},
  void:{k:'虚',c:['#e6e6ff','#7a7aa8','#ffffff','#1a1a2e','#b9a0ff']}
 };
 const SPARE=['sun','jade','ocean','sakura','storm','void'];
 function paletteOf(c){const key=String(c?.catalogKey||''),name=String(c?.name||'');
  if(key==='manual-9b4cabaf-0789-4704-9f4a-5a77efd3ef04'||/cosmic/i.test(name))return 'cosmic';
  if(key==='manual-634d8f9b-ed0f-46a0-80b0-1f857dc100bb'||/ryuk/i.test(name))return 'ryuk';
  if(/shigaraki/i.test(name))return 'ash';
  let h=0;for(const ch of key||name)h=(h*31+ch.charCodeAt(0))>>>0;return SPARE[h%SPARE.length];}
 globalThis.yuroTrsPalette=c=>PALETTES[paletteOf(c)];
 const corner=(pos,g)=>`<i class="trs2-corner is-${pos}" aria-hidden="true"><svg viewBox="0 0 40 40" focusable="false"><path d="M3 3h15M3 3v15" stroke="url(#${g})" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M3 3l9 9" stroke="var(--t4)" stroke-opacity=".6" stroke-width="1"/><path d="M14 9.5l1.4 3.1 3.1 1.4-3.1 1.4L14 18.5l-1.4-3.1-3.1-1.4 3.1-1.4z" fill="var(--t4)"/><circle cx="22" cy="3" r="1.4" fill="var(--t1)"/><circle cx="3" cy="22" r="1.4" fill="var(--t1)"/></svg></i>`;
 const stars=[[8,22,.0],[92,30,.8],[6,64,1.6],[94,72,2.2],[50,4,1.1],[30,96,2.8],[72,95,.4]].map(([x,y,d])=>`<i class="trs2-star" style="left:${x}%;top:${y}%;animation-delay:-${d}s" aria-hidden="true"></i>`).join('');
 function overlay(c){const id=paletteOf(c),p=PALETTES[id],g='trs2g-'+id,v=p.c.map((col,i)=>'--t'+(i+1)+':'+col).join(';');
  return `<span class="trs2 is-${id}" style="${v}" aria-hidden="true"><svg width="0" height="0" style="position:absolute" focusable="false"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.c[0]}"/><stop offset=".4" stop-color="${p.c[1]}"/><stop offset=".75" stop-color="${p.c[2]}"/><stop offset="1" stop-color="${p.c[0]}"/></linearGradient></defs></svg><span class="trs2-frame"><i></i></span><span class="trs2-line"></span><span class="trs2-holo"><i></i></span>${corner('tl',g)}${corner('tr',g)}${corner('bl',g)}${corner('br',g)}${stars}</span>`;}
 const base=transcendentCardFaceHTML;transcendentCardFaceHTML=function(c){return base.apply(this,arguments)+overlay(c);};
 globalThis.yuroTrsOverlay=overlay;
 
 if(typeof lockedCardHTML==='function'){const lk=lockedCardHTML;lockedCardHTML=function(c){const html=lk.apply(this,arguments);return c&&c.rarity==='Transcendant'?html+overlay(c).replace('class="trs2 ','class="trs2 is-locked '):html;};}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"trs-v2.js");}
/* technique-art.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){let queued=false;
 function paint(){queued=false;if(!document.querySelector('.story-battle .story-actions'))return; 
 document.querySelectorAll(['skill','purple','rage','ultimate' ].flatMap(a=>['story','infinity','duel'].map(k=>'.story-battle [data-'+k+'-action="'+a+'"]')).join(',')).forEach(paintOne);}
 function paintOne(btn){const special=[...btn.classList].some(c=>/-skill$/.test(c));
 
 const of=btn.dataset.skillOf,own=of!=null&&/^\d+$/.test(of)?document.querySelector(['data-story-active','data-infinity-active','data-duel-unit'].map(a=>'.story-battle ['+a+'="'+of+'"] img').join(',')):null;
 const img=own||document.querySelector('.story-battle .story-fighter.is-active>button img')||document.querySelector('.story-battle :is([data-story-active],[data-infinity-active],[data-duel-unit])[aria-pressed="true"] img');const src=special&&(btn.dataset.art||img?.getAttribute('src'))||'';
  let art=btn.querySelector(':scope>.skill-art');if(!src){art?.remove();if(btn.classList.contains('has-skill-art'))btn.classList.remove('has-skill-art');return;}
  if(!art){art=document.createElement('span');art.className='skill-art';art.setAttribute('aria-hidden','true');art.innerHTML='<img alt="" decoding="async">';btn.append(art);}
  const im=art.firstChild;if(im.getAttribute('src')!==src)im.setAttribute('src',src); if(!btn.classList.contains('has-skill-art'))btn.classList.add('has-skill-art');}
 const root=document.getElementById('viewRoot');if(root)new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(paint);}}).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['class','aria-pressed']});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"technique-art.js");}
/* gojo-void.js */
globalThis.__yuroSkip=0;
let gojoVoice,gojoPlayed,GOJO_T;
if(!globalThis.__yuroSkip)try{gojoVoice={file:'assets/gojo-domaine-v5.mp3',buffer:null,loading:null};
gojoPlayed=new WeakSet();
GOJO_T=11.4;
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"gojo-void.js");}
function prepareGojoVoice(){if(gojoVoice.buffer||gojoVoice.loading)return gojoVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;gojoVoice.loading=fetch(gojoVoice.file).then(r=>{if(!r.ok)throw Error('gojo audio');return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>gojoVoice.buffer=b).catch(()=>{gojoVoice.loading=null;});return gojoVoice.loading;}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',e=>{if(e.target?.closest?.('.story-battle')&&document.querySelector('.story-battle .void-skill'))prepareGojoVoice();},{capture:true,passive:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"gojo-void.js");}
function gojoSpeed(){return typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;}
function playGojoVoice(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;const t0=ctx.currentTime,sp=1;
 const go=buf=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.playbackRate.value=1;g.gain.value=1;s.connect(g);g.connect(ctx.destination);const lag=Math.max(0,ctx.currentTime-t0);s.start(ctx.currentTime,lag*sp);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const run=()=>{if(gojoVoice.buffer)go(gojoVoice.buffer);else{const p=prepareGojoVoice();if(p)p.then(b=>{if(b&&ctx.currentTime<t0+1.5)go(b);});}};if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
function voidStageHTML(){
 const clouds=Array.from({length:9},(_,i)=>`<i style="--y:${12+(i*29)%76}%;--s:${(.7+((i*31)%70)/100).toFixed(2)};--dl:${(i*53)%260}ms"></i>`).join('');
 const ink=Array.from({length:16},(_,i)=>`<i style="--x:${(i*61)%100}%;--y:${(i*37)%40-20}px;--s:${(.5+((i*29)%80)/100).toFixed(2)};--dl:${(i*43)%380}ms"></i>`).join('');
 const inkRing=Array.from({length:14},(_,i)=>`<i style="--rot:${i*25.7+((i*17)%12)}deg;--d:${60+(i*41)%70}%;--s:${(.6+((i*23)%60)/100).toFixed(2)}"></i>`).join('');
 const streaks=Array.from({length:26},(_,i)=>`<i style="--rot:${(i*137.5)%360}deg;--dl:${-(i*97)%1000}ms;--len:${30+(i*29)%60}px"></i>`).join('');
 const orbit=Array.from({length:12},(_,i)=>`<i style="--a:${i*30}deg;--dl:${-(i*170)}ms"></i>`).join('');
 return `<div class="gv-stage" aria-hidden="true"><b class="gv-dim"></b><b class="gv-void"></b><span class="gv-ink">${inkRing}</span><span class="gv-warp"><i class="gvw-1"></i><i class="gvw-2"></i><i class="gvw-3"></i></span><span class="gv-streaks">${streaks}</span><b class="gv-core"></b><span class="gv-clouds">${clouds}</span><b class="gv-pop"></b><span class="gv-space"><i class="gvs-neb gvs-n1"></i><i class="gvs-neb gvs-n2"></i><i class="gvs-neb gvs-n3"></i></span><span class="gv-hole"><i class="gvh-halo"></i><i class="gvh-swirl"></i><i class="gvh-ring"></i><i class="gvh-ring gvh-r2"></i><i class="gvh-arc"></i><i class="gvh-core"></i><span class="gvh-orbit">${orbit}</span></span><span class="gv-band"><i class="gvb-band"></i>${ink}</span><b class="gv-flash f1"></b><b class="gv-flash f2"></b></div>`;}
const positionStoryEffectsBeforeGojo=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeGojo.apply(this,arguments);try{if(storyAnimating&&storyImpact?.action==='infinityvoid'){if(!gojoPlayed.has(storyImpact)){gojoPlayed.add(storyImpact); if(state.sound&&!window.pkMs?.(storyImpact))playGojoVoice();}
 const arena=document.querySelector('.story-arena'),stage=arena?.querySelector('.gv-stage');if(arena&&stage){const a=arena.getBoundingClientRect(),caster=arena.querySelector('.uses-void>button'),foes=[...arena.querySelectorAll('[data-fighter-side="enemy"]>button')].map(b=>b.getBoundingClientRect()).filter(r=>r.width>0);
  if(caster){const c=caster.getBoundingClientRect();stage.style.setProperty('--ox',c.left+c.width/2-a.left+'px');stage.style.setProperty('--oy',c.top+c.height/2-a.top+'px');}
  if(foes.length){const l=Math.min(...foes.map(r=>r.left)),r=Math.max(...foes.map(r=>r.right)),t=Math.min(...foes.map(r=>r.top)),b=Math.max(...foes.map(r=>r.bottom));stage.style.setProperty('--ex',(l+r)/2-a.left+'px');stage.style.setProperty('--ey',(t+b)/2-a.top+'px');stage.style.setProperty('--ew',Math.max(260,Math.min(a.width*.9,r-l+120))+'px');}}}}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"gojo-void.js");}
/* technique-flow.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 const TECH=new Set(['arise','timestop','zawarudo','rika','vampire','atomic','akaza','rinnegan','fullpower','infinityvoid','hollowpurple','legendary','rage','firearrow','cannon','haki','geass','enuma','moon','door','sun','almighty','vampiric','mui','future','mugetsu','domination','arsenal','neant','overlord','xebec','berserk','hunt','slime','zanka','swap','alter','darkblade','armor','titan']);
 let queued=null;
 function inTechnique(){return typeof storyAnimating!=='undefined'&&storyAnimating&&!(typeof storyAuto!=='undefined'&&storyAuto);}
 document.addEventListener('click',e=>{const b=e.target.closest?.('.story-battle [data-story-action],.story-battle [data-story-active],.story-battle [data-story-target]');if(!b||!inTechnique())return;
  e.preventDefault();e.stopImmediatePropagation();
  const attr=b.hasAttribute('data-story-action')?'data-story-action':b.hasAttribute('data-story-active')?'data-story-active':'data-story-target';queued={attr,value:b.getAttribute(attr)};
  document.querySelectorAll('.story-battle .is-queued').forEach(x=>x.classList.remove('is-queued'));b.classList.add('is-queued');
  if(typeof notify==='function'&&attr==='data-story-action'&&TECH.has(storyImpact?.action))notify('Action enregistrée : elle part à la fin de l’animation.');},true);
 const original=globalThis.finishStoryAnimation;
 if(typeof original==='function')globalThis.finishStoryAnimation=function(){const r=original.apply(this,arguments);const q=queued;queued=null;if(q)setTimeout(()=>{document.querySelector('.story-battle ['+q.attr+'="'+CSS.escape(q.value)+'"]')?.click();},60);return r;};
 
 let towerQueued=null;
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-infinity-action]');if(!b||typeof infinityPlayback==='undefined'||!infinityPlayback.animating||infinityPlayback.auto)return;e.preventDefault();e.stopImmediatePropagation();towerQueued=b.dataset.infinityAction;document.querySelectorAll('.is-queued').forEach(x=>x.classList.remove('is-queued'));b.classList.add('is-queued');},true);
 const towerFinish=globalThis.infinityFinishAnimation;
 if(typeof towerFinish==='function')globalThis.infinityFinishAnimation=function(){const r=towerFinish.apply(this,arguments);const q=towerQueued;towerQueued=null;if(q)setTimeout(()=>{if(!infinityPlayback.animating)document.querySelector('[data-infinity-action="'+CSS.escape(q)+'"]')?.click();},60);return r;};
 
 function stopIfLeft(){if(document.querySelector('.story-battle'))return;queued=null;if(typeof fadeTechniqueAudio==='function')fadeTechniqueAudio();}
 const root=document.getElementById('viewRoot');if(root){let t=0;new MutationObserver(()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;stopIfLeft();});}).observe(root,{childList:true});}
 if(typeof switchView==='function'){const base=switchView;switchView=async function(...a){const r=await base.apply(this,a);stopIfLeft();return r;};}
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&typeof fadeTechniqueAudio==='function')fadeTechniqueAudio();});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"technique-flow.js");}
/* purple.js */
globalThis.__yuroSkip=0;
let purpleVoice,purplePlayed;
if(!globalThis.__yuroSkip)try{purpleVoice={file:'assets/gojo-hollow-purple-v1.mp3',buffer:null,loading:null};
purplePlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"purple.js");}
function preparePurpleVoice(){if(purpleVoice.buffer||purpleVoice.loading)return purpleVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;purpleVoice.loading=fetch(purpleVoice.file).then(r=>{if(!r.ok)throw Error('purple audio');return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>purpleVoice.buffer=b).catch(()=>{purpleVoice.loading=null;});return purpleVoice.loading;}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',e=>{if(e.target?.closest?.('.story-battle')&&document.querySelector('.story-battle .purple-skill'))preparePurpleVoice();},{capture:true,passive:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"purple.js");}
function playPurpleVoice(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;const t0=ctx.currentTime,sp=1;
 const go=buf=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.playbackRate.value=1;s.connect(g);g.connect(ctx.destination);s.start(ctx.currentTime,Math.max(0,ctx.currentTime-t0)*sp);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const run=()=>{if(purpleVoice.buffer)go(purpleVoice.buffer);else{const p=preparePurpleVoice();if(p)p.then(b=>{if(b&&ctx.currentTime<t0+1.2)go(b);});}};if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
function purpleBolt(seed,len=120,steps=8){let x=0,y=0,d='M0 0',mid='';const st=len/steps;for(let i=1;i<=steps;i++){x+=st*(.7+((seed*7+i*13)%7)/10);y+=((seed*11+i*17)%25)-12;d+=` L${x.toFixed(1)} ${y}`;if(i===Math.ceil(steps/2))mid=`M${x.toFixed(1)} ${y}`;}const sign=seed%2?1:-1;let bx=0,by=0,b=mid;for(let i=1;i<=3;i++){bx+=st*.8;by+=sign*(6+((seed*5+i*7)%8));b+=` l${(st*.8).toFixed(1)} ${sign*(6+((seed*5+i*7)%8))}`;}return {d,b};}
function boltSVG(cls,i,len,style){const p=purpleBolt(i+1,len),q=purpleBolt(i+5,len);return `<svg class="${cls}" style="${style}" viewBox="0 -40 ${len+10} 80"><g class="bk1"><path class="g" d="${p.d} ${p.b}"/><path class="c" d="${p.d} ${p.b}"/></g><g class="bk2"><path class="g" d="${q.d} ${q.b}"/><path class="c" d="${q.d} ${q.b}"/></g></svg>`;}
function purpleStageHTML(){
 const bolts=Array.from({length:10},(_,i)=>boltSVG('hp-bolt',i,110+(i%3)*25,`--rot:${i*36+((i*23)%18)}deg;--dl:${(i*53)%300}ms;--fl:${(.26+(i%4)*.05).toFixed(2)}s;--w:${110+(i%3)*25}px`)).join('');
 const arcs=Array.from({length:7},(_,i)=>boltSVG('hp-arc',i+3,70+(i%2)*20,`--rot:${i*51}deg;--dl:${(i*41)%240}ms;--fl:${(.2+(i%3)*.05).toFixed(2)}s;--w:${70+(i%2)*20}px`)).join('');
 const tailSparks=Array.from({length:16},(_,i)=>`<i style="--y:${((i*37)%60)-30}px;--dl:${(i*67)%600}ms;--s:${(.5+((i*29)%60)/100).toFixed(2)}"></i>`).join('');
 const dust=Array.from({length:22},(_,i)=>`<i style="--a:${(i*137.5)%360}deg;--r:${40+(i*23)%70}px;--s:${(.5+((i*29)%70)/100).toFixed(2)};--dl:${(i*41)%400}ms"></i>`).join('');
 const shards=Array.from({length:14},(_,i)=>`<i style="--rot:${i*25.7}deg;--d:${80+(i*37)%90}px;--dl:${(i*29)%160}ms"></i>`).join('');
 const sparks=Array.from({length:8},(_,i)=>`<i class="${i%2?'sr':'sb'}" style="--a:${i*45}deg;--o:${58+(i%3)*12}px;--sp:${(.55+(i%4)*.12).toFixed(2)}"></i>`).join('');
 const sparks2=Array.from({length:26},(_,i)=>`<i style="--a:${(i*137.5)%360}deg;--d:${110+(i*41)%140}px;--dl:${(i*13)%90}ms"></i>`).join('');
 const smoke=Array.from({length:7},(_,i)=>`<i style="--x:${((i-3)*.26).toFixed(2)};--y:${((((i*37)%30)-15)/100).toFixed(2)};--s:${(.8+((i*53)%50)/100).toFixed(2)};--dl:${(i*23)%120}ms"></i>`).join('');
 return `<div class="hp-stage" aria-hidden="true"><b class="hp-dim"></b><span class="hp-anchor"><i class="hp-orb hp-blue"><b></b></i><i class="hp-orb hp-red"><b></b></i><b class="hp-implode"></b><b class="hp-merge"></b><b class="hp-shock"></b><b class="hp-shock s2"></b><span class="hp-purple"><i class="hp-glow"></i><i class="hp-core"></i><i class="hp-band hb-blue"></i><i class="hp-band hb-red"></i><i class="hp-swirl"></i><i class="hp-rim"></i></span><span class="hp-orbit">${sparks}</span><span class="hp-bolts">${bolts}</span><span class="hp-dust">${dust}</span></span><span class="hp-shot"><span class="hp-tail"><i class="ht-glow"></i><i class="ht-plasma"></i><i class="ht-blue"></i><i class="ht-red"></i><i class="ht-core"></i><span class="ht-sparks">${tailSparks}</span></span><i class="hp-ball"></i><span class="hp-arcs">${arcs}</span></span><i class="hp-scar"></i><b class="hp-flash"></b><b class="hp-invert"></b><span class="hp-boom"><i class="hp-crater"></i><i class="hp-rays"></i><i class="hp-dome"></i><i class="hp-blast"></i><i class="hp-core2"></i><i class="hp-ripple"></i><i class="hp-ripple r2"></i><i class="hp-ripple r3"></i><span class="hp-sparks">${sparks2}</span><span class="hp-smoke">${smoke}</span><i class="hp-wave"></i><i class="hp-wave w2"></i><i class="hp-wave w3"></i><span class="hp-shards">${shards}</span></span></div>`;}
const positionStoryEffectsBeforePurple=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforePurple.apply(this,arguments);try{if(storyAnimating&&storyImpact?.action==='hollowpurple'){if(!purplePlayed.has(storyImpact)){purplePlayed.add(storyImpact);if(state.sound)playPurpleVoice();}
 const arena=document.querySelector('.story-arena'),stage=arena?.querySelector('.hp-stage');if(arena&&stage){const a=arena.getBoundingClientRect(),caster=arena.querySelector('.uses-purple>button'),foes=[...arena.querySelectorAll('[data-fighter-side="enemy"]>button')].map(b=>b.getBoundingClientRect()).filter(r=>r.width>0);
  let gx=a.width/2,gy=a.height*.7,ex=a.width/2,ey=a.height*.25,ew=300;if(caster){const c=caster.getBoundingClientRect();gx=c.left+c.width/2-a.left;gy=c.top-a.top-Math.min(70,c.height*.35);}
  if(foes.length){const l=Math.min(...foes.map(r=>r.left)),r=Math.max(...foes.map(r=>r.right)),t=Math.min(...foes.map(r=>r.top)),b=Math.max(...foes.map(r=>r.bottom));ex=(l+r)/2-a.left;ey=(t+b)/2-a.top;ew=r-l;}
  const s=(k,v)=>stage.style.setProperty(k,v);s('--gx',gx+'px');s('--gy',gy+'px');s('--ex',ex+'px');s('--ey',ey+'px');s('--ew',Math.max(220,ew)+'px');s('--dx',ex-gx+'px');s('--dy',ey-gy+'px');s('--ang',Math.atan2(ey-gy,ex-gx)+'rad');s('--dist',Math.hypot(ex-gx,ey-gy)+'px');}}}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"purple.js");}
/* broly.js */
globalThis.__yuroSkip=0;
const LEGEND_ART='assets/broly-legendaire-v2.webp';
let legendVoice,legendPlayed;
if(!globalThis.__yuroSkip)try{legendVoice={file:'assets/broly-legendaire-v1.mp3',buffer:null,loading:null};
legendPlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"broly.js");}
function prepareLegendVoice(){if(legendVoice.buffer||legendVoice.loading)return legendVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;legendVoice.loading=fetch(legendVoice.file).then(r=>{if(!r.ok)throw Error('broly audio');return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>legendVoice.buffer=b).catch(()=>{legendVoice.loading=null;});return legendVoice.loading;}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',e=>{if(e.target?.closest?.('.story-battle')&&document.querySelector('.story-battle .legend-skill'))prepareLegendVoice();},{capture:true,passive:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"broly.js");}
function playLegendVoice(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;const t0=ctx.currentTime;
 const go=buf=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);s.start(ctx.currentTime,Math.max(0,ctx.currentTime-t0));s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const run=()=>{if(legendVoice.buffer)go(legendVoice.buffer);else{const p=prepareLegendVoice();if(p)p.then(b=>{if(b&&ctx.currentTime<t0+1)go(b);});}};if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
function legendBolt(seed){let x=0,y=0,d='M0 0';for(let i=1;i<=6;i++){y-=9+((seed*7+i*5)%7);x+=((seed*13+i*11)%17)-8;d+=` L${x} ${y}`;}return d;}
function legendAuraPath(seed){const rnd=i=>((Math.sin(seed*91.7+i*12.9898)*43758.5453)%1+1)%1;const W=y=>{const t=(300-y)/270;return 34+52*Math.sin(Math.min(1,t*1.15)*Math.PI*.82)+(t>.7?-(t-.7)*130:0);};
 const L=[],R=[];for(let i=0;i<=18;i++){const y=292-i*14.5,w=Math.max(16,W(y));const tip=18+rnd(i)*22,up=16+rnd(i+40)*14;L.push(`${(100-w).toFixed(1)} ${y.toFixed(1)}`,`${(100-w-tip).toFixed(1)} ${(y-up).toFixed(1)}`);R.unshift(`${(100+w+tip*(0.8+rnd(i+80)*.4)).toFixed(1)} ${(y-up).toFixed(1)}`,`${(100+w).toFixed(1)} ${y.toFixed(1)}`);}
 const C=[];for(let k=0;k<7;k++){const x=74+k*8.7,h=20+rnd(k+120)*28+(k===3?18:0);C.push(`${x.toFixed(1)} ${(30-h).toFixed(1)}`,`${(x+4.3).toFixed(1)} 26`);}
 return 'M100 300 L'+[...L,...C,...R].join(' L')+' Z';}
function legendAuraHTML(){return `<span class="lg-ssj" aria-hidden="true"><svg viewBox="0 -20 200 330" preserveAspectRatio="none"><defs><radialGradient id="lgAuraFill" cx="50%" cy="58%" r="60%"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".6" stop-color="#f4ffec" stop-opacity=".85"/><stop offset=".86" stop-color="#c6ffa8" stop-opacity=".6"/><stop offset="1" stop-color="#86ff52" stop-opacity=".45"/></radialGradient></defs><path class="a1" d="${legendAuraPath(1)}"/><path class="a2" d="${legendAuraPath(2)}"/><path class="a3" d="${legendAuraPath(3)}"/></svg></span><span class="lg-pebbles" aria-hidden="true">${Array.from({length:8},(_,i)=>`<i style="--px:${[-62,58,-70,66,-48,44,-30,30][i]}%;--py:${[18,26,52,60,82,88,96,4][i]}%;--ps:${(.55+((i*37)%50)/100).toFixed(2)};--pd:${(1.6+(i%3)*.5).toFixed(1)}s;--pdl:-${(i*.37).toFixed(2)}s;--pr:${(i*47)%360}deg"></i>`).join('')}</span>`;}
function legendStageHTML(){return '<div class="lg-stage" aria-hidden="true"><b class="lg-dim"></b><b class="lg-flash"></b></div>';}
function legendFighterFX(){
 const beams=Array.from({length:7},(_,i)=>`<i style="--x:${-48+i*16}%;--w:${8+((i*7)%4)*5}%;--dl:${(i*110)%500}ms;--fl:${(.18+(i%3)*.05).toFixed(2)}s"></i>`).join('');
 const rocks=Array.from({length:12},(_,i)=>`<i style="--x:${-60+((i*37)%120)};--s:${(.6+((i*29)%70)/100).toFixed(2)};--r:${(i*47)%360}deg;--dl:${(i*170)%1600}ms;--up:${160+(i*31)%140}px"></i>`).join('');
 const bolts=Array.from({length:6},(_,i)=>`<svg style="--x:${-55+i*22}%;--dl:${(i*90)%400}ms;--fl:${(.16+(i%3)*.06).toFixed(2)}s" viewBox="-30 -70 60 75"><path d="${legendBolt(i+1)}"/></svg>`).join('');
 return `<span class="arise-manga-bubble legend-bubble" role="status"><small>伝説の超サイヤ人</small><b>LÉGENDAIRE</b></span><span class="lg-fx" aria-hidden="true"><span class="lg-aura"></span><span class="lg-beams">${beams}</span><span class="lg-bolts">${bolts}</span><span class="lg-rocks">${rocks}</span><b class="lg-wave"></b><b class="lg-wave w2"></b></span><img class="legend-reveal" src="${LEGEND_ART}" alt="" aria-hidden="true" decoding="async"><span class="legend-buff-pop" aria-hidden="true"><b>+40 % ATQ</b><b>+20 % PV</b></span>`;}
if(!globalThis.__yuroSkip)try{(function(){let q=false;const paint=()=>{q=false;if(!document.querySelector('.story-battle .has-legend-aura,.story-battle .uses-legend'))return;document.querySelectorAll('.story-battle .story-fighter.has-legend-aura:not(.uses-legend)>button>img').forEach(img=>{if(img.getAttribute('src')!==LEGEND_ART){img.dataset.baseSrc=img.getAttribute('src')||'';img.setAttribute('src',LEGEND_ART);}});
 document.querySelectorAll('.story-battle .story-fighter.has-legend-aura,.story-battle .story-fighter.uses-legend').forEach(f=>{if(!f.querySelector(':scope>.lg-ssj'))f.insertAdjacentHTML('afterbegin',legendAuraHTML());});
 document.querySelectorAll('.story-battle .story-fighter.uses-legend').forEach(f=>{const r=f.querySelector(':scope>.legend-reveal'),btn=f.querySelector(':scope>button');if(r&&btn)btn.append(r);});};
 const root=document.getElementById('viewRoot');if(root)new MutationObserver(()=>{if(!q){q=true;requestAnimationFrame(paint);}}).observe(root,{childList:true,subtree:true});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"broly.js");}
const positionStoryEffectsBeforeLegend=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeLegend.apply(this,arguments);try{if(storyAnimating&&storyImpact?.action==='legendary'&&!legendPlayed.has(storyImpact)){legendPlayed.add(storyImpact);if(state.sound)playLegendVoice();}}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"broly.js");}
/* rage.js */
globalThis.__yuroSkip=0;
const RAGE_HITS=[0.8,1.03,1.26,1.49,1.72,1.95,2.18,2.65];
let rageVoice,ragePlayed;
if(!globalThis.__yuroSkip)try{rageVoice={file:'assets/broly-rage-v2.mp3',buffer:null,loading:null};
ragePlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rage.js");}
function prepareRageVoice(){if(rageVoice.buffer||rageVoice.loading)return rageVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;rageVoice.loading=fetch(rageVoice.file).then(r=>{if(!r.ok)throw Error('rage audio');return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>rageVoice.buffer=b).catch(()=>{rageVoice.loading=null;});return rageVoice.loading;}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',e=>{if(e.target?.closest?.('.story-battle')&&document.querySelector('.story-battle .rage-skill'))prepareRageVoice();},{capture:true,passive:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rage.js");}
let rageNoise=null;
function rageNoiseBuffer(ctx){if(rageNoise&&rageNoise.sampleRate===ctx.sampleRate)return rageNoise;const len=Math.floor(ctx.sampleRate*.6),b=ctx.createBuffer(1,len,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;return rageNoise=b;}
function rageTrack(src,g){if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(src,g);}
function ragePunch(ctx,out,at,heavy){const n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=rageNoiseBuffer(ctx);f.type='lowpass';f.frequency.setValueAtTime(heavy?2600:3600,at);f.frequency.exponentialRampToValueAtTime(heavy?180:400,at+(heavy?.35:.12));g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(heavy?1:.75,at+.004);g.gain.exponentialRampToValueAtTime(.001,at+(heavy?.45:.14));n.connect(f);f.connect(g);g.connect(out);n.start(at);n.stop(at+.5);rageTrack(n,g);
 const o=ctx.createOscillator(),og=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(heavy?150:170,at);o.frequency.exponentialRampToValueAtTime(heavy?32:55,at+(heavy?.5:.13));og.gain.setValueAtTime(0,at);og.gain.linearRampToValueAtTime(heavy?1.1:.8,at+.005);og.gain.exponentialRampToValueAtTime(.001,at+(heavy?.6:.16));o.connect(og);og.connect(out);o.start(at);o.stop(at+.65);rageTrack(o,og);}
function rageWhoosh(ctx,out,at,dur){const n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=rageNoiseBuffer(ctx);f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(500,at);f.frequency.exponentialRampToValueAtTime(2800,at+dur*.7);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.45,at+dur*.4);g.gain.exponentialRampToValueAtTime(.001,at+dur);n.connect(f);f.connect(g);g.connect(out);n.start(at);n.stop(at+dur+.05);rageTrack(n,g);}
function playRageSfx(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;
 const run=()=>{const bt=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),t0=ctx.currentTime+.02,at=s=>t0+s*bt;const bus=ctx.createGain();bus.gain.value=.85;bus.connect(ctx.destination);
  const shout=buf=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;g.gain.value=.9;s.connect(g);g.connect(ctx.destination);s.start(t0);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};rageTrack(s,g);}catch{}};
  if(rageVoice.buffer)shout(rageVoice.buffer);else{const p=prepareRageVoice();if(p)p.then(b=>{if(b&&ctx.currentTime<t0+.5)shout(b);});}
  rageWhoosh(ctx,bus,at(.3),.42*bt);rageWhoosh(ctx,bus,at(2.8),.38*bt);};
 if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
function rageTargetFX(){const words=['DOM!','BAM!','ドッ','GOH!','ドド','BAM!','ゴッ!'];
 const hits=RAGE_HITS.map((t,i)=>{const last=i===RAGE_HITS.length-1,x=last?50:18+((i*41)%64),y=last?45:16+((i*29)%62);return `<i class="rg-hit${last?' rg-final':''}" style="--t:${t}s;--x:${x}%;--y:${y}%;--r:${(i*53)%360}deg"><b></b></i>${last?'':`<em class="rg-word" style="--t:${t}s;--x:${x>50?x-26:x+18}%;--y:${y>50?y-20:y+14}%;--rot:${((i*17)%30)-15}deg">${words[i]}</em>`}`;}).join('');
 return `<span class="rg-fx" aria-hidden="true"><i class="rg-lines"></i>${hits}<b class="rg-wave"></b><b class="rg-wave w2"></b><em class="rg-word rg-big" style="--t:2.65s;--x:50%;--y:8%;--rot:-8deg">ドゴォッ!!</em></span>`;}
const positionStoryEffectsBeforeRage=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeRage.apply(this,arguments);try{if(storyAnimating&&storyImpact?.action==='rage'&&!ragePlayed.has(storyImpact)&&!window.pkMs?.(storyImpact)){ragePlayed.add(storyImpact);if(state.sound)playRageSfx();}}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rage.js");}
/* sukuna.js */
globalThis.__yuroSkip=0;
let fireVoice,firePlayed;
if(!globalThis.__yuroSkip)try{fireVoice={file:'assets/sukuna-fire-arrow-v4.mp3',buffer:null,loading:null,missing:false};
firePlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"sukuna.js");}
function prefetchFireVoice(){if(fireVoice.missing||fireVoice.bytes)return fireVoice.bytes;fireVoice.bytes=fetch(fireVoice.file).then(r=>{if(!r.ok){fireVoice.missing=true;throw Error('fire audio');}return r.arrayBuffer();}).catch(()=>{fireVoice.bytes=null;return null;});
 try{const i=new Image();i.src='assets/fire-cloud.webp';i.decode?.().catch(()=>{});fireVoice.img=i;}catch{}try{faHeatSprites();}catch{}return fireVoice.bytes;}
function prepareFireVoice(){if(fireVoice.missing||fireVoice.buffer||fireVoice.loading)return fireVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;const bytes=prefetchFireVoice();if(!ctx?.decodeAudioData||!bytes)return null;fireVoice.loading=bytes.then(d=>{if(!d)throw Error('fire audio');return ctx.decodeAudioData(d.slice(0));}).then(b=>fireVoice.buffer=b).catch(()=>{fireVoice.loading=null;});return fireVoice.loading;}
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerdown',e=>{if(e.target?.closest?.('.story-battle')&&document.querySelector('.story-battle .fire-skill'))prepareFireVoice();},{capture:true,passive:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"sukuna.js");}
let fireNoise=null;
function fireNoiseBuffer(ctx){if(fireNoise&&fireNoise.sampleRate===ctx.sampleRate)return fireNoise;const len=Math.floor(ctx.sampleRate*2.5),b=ctx.createBuffer(1,len,ctx.sampleRate),d=b.getChannelData(0);let last=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.04*w)/1.04;d[i]=w*.55+last*3.2+(Math.random()<.0009?(Math.random()*2-1)*2.2:0);}return fireNoise=b;}
function fireTrack(s,g){if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}
function fireLayer(ctx,out,at,dur,{type='lowpass',f0=500,f1=1500,q=.7,vol=.5,attack=.3,release=.4}={}){const n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=fireNoiseBuffer(ctx);n.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,at);f.frequency.exponentialRampToValueAtTime(f1,at+dur);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+attack);g.gain.setValueAtTime(vol,at+Math.max(attack,dur-release));g.gain.exponentialRampToValueAtTime(.001,at+dur);n.connect(f);f.connect(g);g.connect(out);n.start(at,Math.random()*1.5);n.stop(at+dur+.05);fireTrack(n,g);}
function fireBoom(ctx,out,at,bt){fireLayer(ctx,out,at,1.7*bt,{f0:4200,f1:160,vol:1,attack:.01,release:1.2*bt});const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(90,at);o.frequency.exponentialRampToValueAtTime(28,at+1.1*bt);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(1.2,at+.01);g.gain.exponentialRampToValueAtTime(.001,at+1.3*bt);o.connect(g);g.connect(out);o.start(at);o.stop(at+1.4*bt);fireTrack(o,g);}
function playFireSynth(ctx,t0,bt){const bus=ctx.createGain();bus.gain.value=.8;bus.connect(ctx.destination);const at=s=>t0+s*bt;
 fireLayer(ctx,bus,at(.5),3.2*bt,{f0:300,f1:1600,vol:.55,attack:2.2*bt,release:.25*bt});fireLayer(ctx,bus,at(.9),2.8*bt,{type:'highpass',f0:2500,f1:4200,vol:.18,attack:1.6*bt,release:.2*bt});
 fireLayer(ctx,bus,at(3.72),.38*bt,{type:'bandpass',f0:700,f1:5200,q:1.4,vol:.7,attack:.05*bt,release:.2*bt});fireBoom(ctx,bus,at(4.05),bt);fireLayer(ctx,bus,at(4.3),2.1*bt,{f0:900,f1:420,vol:.35,attack:.2*bt,release:1.2*bt});}
function playFireArrowSound(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;const cast=performance.now();
 const run=()=>{const bt=1/(typeof storySpeed==='number'&&storySpeed>0?storySpeed:1),t0=ctx.currentTime+.02-(performance.now()-cast)/1000;
  const file=(buf,offset=0)=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);s._offset=offset;s.start(ctx.currentTime+.02,offset);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};fireTrack(s,g);}catch{}};
  if(fireVoice.buffer){const lag=Math.max(0,(performance.now()-cast)/1000-.03)/bt;file(fireVoice.buffer,lag<fireVoice.buffer.duration-.5?lag:0);return;}
  
  const impact=storyImpact,p=prepareFireVoice();let done=false;
  const late=setTimeout(()=>{if(done)return;done=true;playFireSynth(ctx,ctx.currentTime+.02,bt);},2200);
  if(p)p.then(()=>{if(done||!fireVoice.buffer)return;done=true;clearTimeout(late);if(storyImpact!==impact||!storyAnimating)return;const off=Math.max(0,(ctx.currentTime-t0)/bt);if(off<fireVoice.buffer.duration-.5)file(fireVoice.buffer,off);});};
 if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
const FA_T=9;
function faHeatSprites(){if(faHeatSprites.c)return faHeatSprites.c;const cols=[[255,250,230],[255,226,140],[255,184,64],[255,128,30],[230,72,8],[160,30,0],[90,16,0]];
 faHeatSprites.c=cols.map(([r,g,b],i)=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,`rgba(${r},${g},${b},1)`);gr.addColorStop(.35,`rgba(${r},${g},${b},${i<2?.75:.55})`);gr.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=gr;x.fillRect(0,0,64,64);return c;});return faHeatSprites.c;}
function startFireCanvas(stage){if(stage._faRun)return;stage._faRun=true;const cv=stage.querySelector('.fa-canvas');if(!cv)return;const ctx=cv.getContext('2d');const spr=faHeatSprites();
  const faLow=(()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}})();const dpr=faLow?1:Math.min(1.5,window.devicePixelRatio||1);let W=0,H=0;const resize=()=>{const r=stage.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);};resize();
 const P=[];const MAX=faLow?850:1600;const rnd=(a,b)=>a+Math.random()*(b-a);
 const add=(x,y,vx,vy,o={})=>{if(P.length>=MAX)P.shift();P.push({x,y,vx,vy,age:0,life:o.life||rnd(.35,.7),size:(o.size||rnd(6,12))*(faLow?1.25:1),grow:o.grow??1.8,heat:o.heat??1,cool:o.cool??1,drag:o.drag??1.6,rise:o.rise??60,turb:o.turb??40,spark:o.spark||false,alpha:o.alpha??1,seed:Math.random()*99});};
 const geo=()=>stage._fa||{gx:W/2,gy:H*.7,ex:W/2,ey:H*.25,ew:300,foes:[]};
 let last=performance.now(),acc={};const emit=(key,rate,dt,fn)=>{acc[key]=(acc[key]||0)+rate*(faLow?.55:1)*dt;while(acc[key]>=1){acc[key]--;fn();}};
 const once={};const at=(key,cond,fn)=>{if(cond&&!once[key]){once[key]=1;fn();}};
 const tend=Array.from({length:7},(_,i)=>({a:i*51.4*Math.PI/180+rnd(-.2,.2),spin:rnd(-.9,.9),ph:rnd(0,6),on:rnd(.25,.6)}));
 const start=performance.now()-(stage._faSkip||0)*1000;
 function frame(now){if(!stage.isConnected){stage._faRun=false;return;}const dt=Math.min(.05,(now-last)/1000);last=now;const sp=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;const t=(now-start)/1000*sp,sdt=dt*sp;
  const g=geo();const ux=Math.cos(g.ang??-1.57),uy=Math.sin(g.ang??-1.57),vx=-uy,vy=ux;const gx=g.gx,gy=g.gy;
  
  if(t>1&&t<2.5)emit('ign',(t-1)*90,sdt,()=>{const a=rnd(0,6.28),r=rnd(0,18);add(gx+Math.cos(a)*r,gy+Math.sin(a)*r,rnd(-30,30),rnd(-60,-10),{size:rnd(4,9),life:rnd(.3,.6),heat:rnd(.75,1),rise:80});});
  if(t>1&&t<4.6)emit('spk',40,sdt,()=>{const a=rnd(0,6.28),s=rnd(120,260);add(gx,gy,Math.cos(a)*s,Math.sin(a)*s,{spark:true,life:rnd(.15,.35),size:rnd(1,2),heat:1,drag:3,rise:0,turb:0});});
  
  if(t>2.1&&t<4.65){const pulse=1+.25*Math.sin(t*(t>3.9?22:9));emit('orb',260,sdt,()=>{const a=rnd(0,6.28),r=rnd(0,14*pulse);add(gx+Math.cos(a)*r,gy+Math.sin(a)*r,rnd(-25,25),rnd(-25,25),{size:rnd(10,20)*pulse,life:rnd(.18,.35),heat:rnd(.85,1),grow:1.2,rise:20,turb:20});});}
  
  if(t>2.3&&t<3.95)tend.forEach((d,i)=>{const live=Math.sin(t*2.6+d.ph)>-d.on;if(!live)return;d.a+=d.spin*sdt;const wob=Math.sin(t*7+d.ph)*.55;const a=d.a+wob;emit('t'+i,190,sdt,()=>{const s=rnd(230,340),perp=Math.sin(t*11+d.ph)*120;add(gx+Math.cos(a)*12,gy+Math.sin(a)*12,Math.cos(a)*s-Math.sin(a)*perp,Math.sin(a)*s+Math.cos(a)*perp,{size:rnd(7,13),life:rnd(.4,.65),heat:rnd(.8,1),grow:2.2,drag:1.3,rise:30,turb:80,cool:1.15});});});
  
  if(t>3.85&&t<4.6)emit('conv',220,sdt,()=>{const a=rnd(0,6.28),r=rnd(90,150);const x=gx+Math.cos(a)*r,y=gy+Math.sin(a)*r;add(x,y,(gx-x)*2.6,(gy-y)*2.6,{size:rnd(7,13),life:rnd(.32,.4),heat:rnd(.55,.85),grow:.4,drag:0,rise:0,turb:15,cool:-.9});});
  
  at('burst',t>=4.6,()=>{for(let i=0;i<240;i++){const a=rnd(0,6.28),s=rnd(120,520);add(gx,gy,Math.cos(a)*s,Math.sin(a)*s,{size:rnd(10,22),life:rnd(.35,.8),heat:rnd(.75,1),grow:2.2,drag:2.6,rise:40,turb:60});}});
  
  let arrow=null;
  if(t>=4.62&&t<6.45){const grow=Math.min(1,(t-4.62)/.35),pull=t>5?Math.min(1,(t-5)/1.4)*34:0,shake=t>5.8?Math.sin(t*90)*1.5:0;arrow={x:gx-ux*pull+vx*shake,y:gy-uy*pull+vy*shake,len:grow,charge:Math.max(0,Math.min(1,(t-4.95)/1.45))};}
  if(t>=6.45&&t<6.77){const p=Math.min(1,(t-6.45)/.3),e=p*p*.6+p*.4;arrow={x:gx+(g.ex-gx)*e,y:gy+(g.ey-gy)*e,len:1,charge:1,fly:true};}
  if(arrow){const L1=74,L2=150,tipx=arrow.x+ux*L1,tipy=arrow.y+uy*L1;const n=arrow.fly?520:360*arrow.len;
   emit('ah',n*1.5,sdt,()=>{
    const k=Math.random(),side=rnd(-1,1),w=k*26*side,back=k*L1*.7;const x=tipx-ux*back+vx*w,y=tipy-uy*back+vy*w;const s=rnd(90,arrow.fly?360:210),fl=side*k*rnd(90,230);add(x,y,-ux*s+vx*fl,-uy*s+vy*fl,{size:rnd(6,12),life:rnd(.25,.5),heat:rnd(.55,.9),grow:2.3,drag:1.1,rise:arrow.fly?0:30,turb:45,alpha:.55});});
   emit('as',(arrow.fly?420:300)*arrow.len,sdt,()=>{
    const k=Math.random()*arrow.len,x=arrow.x+ux*(L1*.3-k*L2),y=arrow.y+uy*(L1*.3-k*L2);const s=rnd(100,arrow.fly?420:240);add(x+vx*rnd(-6,6),y+vy*rnd(-6,6),-ux*s+vx*rnd(-55,55),-uy*s+vy*rnd(-55,55),{size:rnd(6,12),life:rnd(.3,.6),heat:rnd(.5,.85),grow:2.4,drag:1.1,rise:arrow.fly?0:40,turb:65,cool:1.15,alpha:.6});});
   emit('aedge',arrow.len*(arrow.fly?420:300),sdt,()=>{const k=Math.random(),side=Math.random()<.5?-1:1;const bx=tipx-ux*k*L1*.78,by=tipy-uy*k*L1*.78,w=k*26*side;const s=rnd(70,arrow.fly?300:170);add(bx+vx*w,by+vy*w,-ux*s+vx*side*rnd(60,180),-uy*s+vy*side*rnd(60,180),{size:rnd(7,14),life:rnd(.22,.45),heat:rnd(.75,1),grow:2.2,drag:1.5,rise:arrow.fly?0:60,turb:140});});
   emit('aout',arrow.len*(arrow.fly?320:280),sdt,()=>{const k=Math.random()*arrow.len;const x=arrow.x+ux*(L1*.8-k*(L1+L2)),y=arrow.y+uy*(L1*.8-k*(L1+L2));const s=rnd(50,arrow.fly?280:140);add(x+vx*rnd(-14,14),y+vy*rnd(-14,14),-ux*s+vx*rnd(-70,70),-uy*s+vy*rnd(-70,70),{size:rnd(14,26),life:rnd(.35,.7),heat:rnd(.5,.75),grow:2.2,drag:1.3,rise:arrow.fly?0:70,turb:120,alpha:.75});});
   if(arrow.charge>0)emit('ach',arrow.charge*60,sdt,()=>{const a=rnd(0,6.28),r=rnd(40,70);const x=tipx+Math.cos(a)*r,y=tipy+Math.sin(a)*r;add(x,y,(tipx-x)*3,(tipy-y)*3,{size:rnd(3,6),life:.3,heat:1,grow:.3,drag:0,rise:0,turb:0});});}
  
  at('impact',t>=6.75,()=>{for(let i=0;i<320;i++){const a=rnd(0,6.28),s=rnd(80,600);add(g.ex,g.ey,Math.cos(a)*s,Math.sin(a)*s*.7,{size:rnd(12,26),life:rnd(.4,1),heat:rnd(.7,1),grow:2.4,drag:2.8,rise:50,turb:80});}
   (g.foes||[]).forEach(f=>{for(let i=0;i<90;i++){const a=rnd(0,6.28),s=rnd(60,300);add(f.x,f.y,Math.cos(a)*s,Math.sin(a)*s,{size:rnd(10,20),life:rnd(.35,.8),heat:rnd(.75,1),grow:2,drag:2.6,rise:60,turb:60});}});});
  if(t>6.85&&t<8.75)(g.foes||[]).forEach((f,i)=>emit('burn'+i,170*Math.max(0,1-(t-6.85)/1.9),sdt,()=>{add(f.x+rnd(-.42,.42)*f.w,f.y+f.h*rnd(.15,.48),rnd(-15,15),rnd(-140,-60),{size:rnd(9,17),life:rnd(.4,.75),heat:rnd(.6,.95),grow:1.6,drag:.8,rise:120,turb:60,cool:1.1});}));
  if(t>6.8&&t<8.8)emit('emb',60,sdt,()=>{add(g.ex+rnd(-.5,.5)*g.ew,g.ey+rnd(-40,40),rnd(-40,40),rnd(-120,-40),{spark:true,size:rnd(1.2,2.4),life:rnd(.6,1.2),heat:1,drag:.4,rise:40,turb:50});});
  
  ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
  for(let i=P.length-1;i>=0;i--){const q=P[i];q.age+=sdt/q.life;if(q.age>=1){P.splice(i,1);continue;}const dr=Math.exp(-q.drag*sdt);q.vx*=dr;q.vy*=dr;q.vy-=q.rise*sdt;q.vx+=Math.sin(q.y*.045+t*5+q.seed)*q.turb*sdt;q.vy+=Math.cos(q.x*.04+t*4+q.seed)*q.turb*.5*sdt;q.x+=q.vx*sdt;q.y+=q.vy*sdt;
   const life=1-q.age;if(q.spark){ctx.globalAlpha=Math.min(1,life*1.4);ctx.strokeStyle='rgba(255,236,170,1)';ctx.lineWidth=q.size;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.x-q.vx*.035,q.y-q.vy*.035);ctx.stroke();continue;}
   const h=Math.max(0,Math.min(1,q.heat-q.age*.85*q.cool)),idx=Math.min(spr.length-1,Math.floor((1-h)*spr.length)),sz=q.size*(1+q.age*q.grow);ctx.globalAlpha=Math.pow(life,1.3)*q.alpha*(.55+.45*h);ctx.drawImage(spr[idx],q.x-sz,q.y-sz,sz*2,sz*2);}
  
  if(arrow){const L1=74,L2=150,len=arrow.len;ctx.save();{const hx=arrow.x+ux*L1*.55,hy=arrow.y+uy*L1*.55,hr=46+arrow.charge*26;ctx.globalAlpha=.55+.35*arrow.charge;ctx.globalAlpha*=.6;ctx.drawImage(spr[3],hx-hr,hy-hr,hr*2,hr*2);}ctx.globalAlpha=1;ctx.translate(arrow.x,arrow.y);ctx.rotate(Math.atan2(uy,ux));ctx.shadowColor='rgba(255,140,30,1)';ctx.shadowBlur=18+arrow.charge*14;
   const J=()=>rnd(-1,1);
   
   for(let pass=0;pass<3;pass++){ctx.strokeStyle=pass===2?'rgba(255,250,225,.95)':pass===1?'rgba(255,190,70,.75)':'rgba(255,100,10,.55)';ctx.lineWidth=pass===2?2.2:pass===1?5:9;ctx.beginPath();const x0=L1*.35-L2*len,x1=L1*.42,steps=12;for(let i=0;i<=steps;i++){const x=x0+(x1-x0)*i/steps,amp=(1-i/steps)*(pass===2?2.5:5);const y=J()*amp;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
   if(len>.55){const hk=(len-.55)/.45;
    
    const edge=(sgn)=>{const pts=[];for(let i=0;i<=8;i++){const u=i/8,x=L1*1.1*hk-(L1*1.1*hk-L1*.24)*u,base=24*hk*Math.pow(u,.8);pts.push([x+J()*3,sgn*(base+(i%2?rnd(3,9):rnd(-2,2))*hk)]);}return pts;};
    const up=edge(-1),dn=edge(1);ctx.beginPath();ctx.moveTo(L1*1.14*hk,0);up.forEach(([x,y])=>ctx.lineTo(x,y));ctx.lineTo(L1*.46+J()*3,0);dn.reverse().forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();
    const hg=ctx.createLinearGradient(L1*.24,0,L1*1.12,0);hg.addColorStop(0,'rgba(220,50,0,'+(.7*hk)+')');hg.addColorStop(.45,'rgba(255,140,30,'+(.9*hk)+')');hg.addColorStop(.8,'rgba(255,220,120,1)');hg.addColorStop(1,'rgba(255,252,235,1)');ctx.fillStyle=hg;ctx.fill();
    ctx.shadowBlur=0;ctx.globalAlpha=.85;ctx.strokeStyle='rgba(255,236,170,.9)';ctx.lineWidth=1.2;ctx.stroke();ctx.globalAlpha=1;
    
    ctx.fillStyle='rgba(255,255,240,.9)';ctx.beginPath();ctx.moveTo(L1*1.02*hk,0);ctx.lineTo(L1*.6,-7*hk);ctx.lineTo(L1*.5,0);ctx.lineTo(L1*.6,7*hk);ctx.closePath();ctx.fill();}
   ctx.restore();}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  if(t<FA_T+.3)requestAnimationFrame(frame);else stage._faRun=false;}
 requestAnimationFrame(frame);}
function fireStageHTML(){
 const burn='<b class="fa-burn-glow"></b>';
 return `<div class="fa-stage" aria-hidden="true"><b class="fa-dim"></b>
<span class="fa-anchor"><i class="fa-heat"></i><b class="fa-pop"></b></span><canvas class="fa-canvas"></canvas><b class="fa-flash"></b>
<span class="fa-boom"><img class="fa-cloud c1" src="assets/fire-cloud.webp" alt=""><img class="fa-cloud c2" src="assets/fire-cloud.webp" alt=""><i class="fa-core"></i><i class="fa-wave"></i></span>
${[0,1,2].map(n=>`<span class="fa-ex" data-fa-ex="${n}" style="--n:${n}"><i class="fa-hit"></i><span class="fa-burn">${burn}</span></span>`).join('')}</div>`;}
const positionStoryEffectsBeforeFire=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeFire.apply(this,arguments);try{if(!fireVoice.buffer&&document.querySelector('.story-battle .fire-skill')){prefetchFireVoice();prepareFireVoice();}if(storyAnimating&&storyImpact?.action==='firearrow'){if(!firePlayed.has(storyImpact)){firePlayed.add(storyImpact);if(state.sound)playFireArrowSound();}
 const arena=document.querySelector('.story-arena'),stage=arena?.querySelector('.fa-stage');if(arena&&stage){const a=arena.getBoundingClientRect(),caster=arena.querySelector('.uses-fire>button'),foes=[...arena.querySelectorAll('[data-fighter-side="enemy"]>button')].map(b=>b.getBoundingClientRect()).filter(r=>r.width>0);
  let gx=a.width/2,gy=a.height*.7,ex=a.width/2,ey=a.height*.25,ew=300;if(caster){const c=caster.getBoundingClientRect(),up=!foes.length||Math.min(...foes.map(r=>r.top+r.height/2))<c.top+c.height/2; gx=c.left+c.width/2-a.left;gy=up?c.top-a.top-Math.min(60,c.height*.3):c.bottom-a.top+Math.min(60,c.height*.3);}
  if(foes.length){const l=Math.min(...foes.map(r=>r.left)),r=Math.max(...foes.map(r=>r.right)),t=Math.min(...foes.map(r=>r.top)),bt=Math.max(...foes.map(r=>r.bottom));ex=(l+r)/2-a.left;ey=(t+bt)/2-a.top;ew=r-l;}
  const s=(k,v)=>stage.style.setProperty(k,v);s('--gx',gx+'px');s('--gy',gy+'px');s('--ex',ex+'px');s('--ey',ey+'px');s('--ew',Math.max(220,ew)+'px');s('--dx',ex-gx+'px');s('--dy',ey-gy+'px');s('--ang',Math.atan2(ey-gy,ex-gx)+'rad');s('--dist',Math.hypot(ex-gx,ey-gy)+'px');
  stage.querySelectorAll('[data-fa-ex]').forEach((el,i)=>{const f=foes[i];if(!f){el.hidden=true;return;}el.hidden=false;el.style.left=(f.left+f.width/2-a.left)+'px';el.style.top=(f.top+f.height/2-a.top)+'px';el.style.setProperty('--fw',f.width+'px');});arena.style.setProperty('--fa-cx',gx+'px');arena.style.setProperty('--fa-cy',gy+'px');arena.style.setProperty('--fa-dx',(ex-gx)+'px');arena.style.setProperty('--fa-dy',(ey-gy)+'px');stage._fa={gx,gy,ex,ey,ew:Math.max(220,ew),ang:Math.atan2(ey-gy,ex-gx),foes:foes.map(f=>({x:f.left+f.width/2-a.left,y:f.top+f.height/2-a.top,w:f.width,h:f.height}))};startFireCanvas(stage);}}}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"sukuna.js");}
/* burn-fx.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const reduce=()=>false;
 const freshAt=new WeakMap();let pending=false,cv=null,ctx=null,raf=0,last=0,parts=[],seen=new WeakSet(),bursts=[],targets=[],scanAt=0,dpr=1;
 const sprite=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.75)');r.addColorStop(.6,'rgba(255,255,255,.22)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c;})();
 
 const tongue=(()=>{const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');g.globalCompositeOperation='lighter';for(let i=0;i<=40;i++){const k=i/40,y=104-k*96,r=26*(1-k)**1.35+2;const gr=g.createRadialGradient(32,y,0,32,y,r);gr.addColorStop(0,`rgba(255,255,255,${.16*(1-k*.6)})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(32,y,r,0,7);g.fill();}return c;})();
 const tongues=[[255,246,200],[255,206,96],[255,150,40],[240,90,16],[190,44,8]].map(([r,g,b])=>{const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.drawImage(tongue,0,0);x.globalCompositeOperation='source-in';x.fillStyle=`rgb(${r},${g},${b})`;x.fillRect(0,0,64,128);return c;});
 
 const tints=[[255,250,220],[255,226,140],[255,178,60],[255,120,24],[230,64,10],[150,28,6]].map(([r,g,b])=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(sprite,0,0);x.globalCompositeOperation='source-in';x.fillStyle=`rgb(${r},${g},${b})`;x.fillRect(0,0,64,64);return c;});
 const smoke=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(sprite,0,0);x.globalCompositeOperation='source-in';x.fillStyle='rgb(40,30,28)';x.fillRect(0,0,64,64);return c;})();
 const rnd=(a,b)=>a+Math.random()*(b-a);
 function ensure(){if(cv&&cv.isConnected)return;cv=document.createElement('canvas');cv.className='burn-fx-layer';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);ctx=cv.getContext('2d');size();}
 function size(){if(!cv)return;dpr=Math.min(1,window.devicePixelRatio||1);cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr);}
 window.addEventListener('resize',size,{passive:true});
 function speed(){return typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;}
 function scan(now){scanAt=now;pending=false;targets=[...document.querySelectorAll('.story-battle .story-fighter.is-burning>button')].filter(btn=>{const m=btn.parentElement?.querySelector(':scope>.burn-start');if(!m)return true;if(!freshAt.has(m)){const ad=getComputedStyle(m).animationDelay.split(',')[0];let d=parseFloat(ad);if(/ms/.test(ad))d/=1000;freshAt.set(m,now+(d>=0?d:.5)*1000);}if(now<freshAt.get(m)){pending=true;return false;}return true;});
  document.querySelectorAll('.story-battle .burn-flames').forEach(el=>{if(seen.has(el))return;seen.add(el);const btn=el.closest('.story-fighter')?.querySelector(':scope>button');if(!btn)return;
   const probe=el.querySelector('i'),ad=probe?getComputedStyle(probe).animationDelay.split(',')[0]:'';let d=parseFloat(ad);if(/ms/.test(ad))d/=1000;if(!(d>=0))d=.4/speed();bursts.push({btn,at:now+d*1000,until:now+d*1000+1050/speed()});});}
 function spawn(r,kind){const w=r.width,h=r.height;
  if(kind==='flame'){const x=r.left+w*(.08+Math.random()*.84),edge=Math.abs((x-r.left)/w-.5)*2;parts.push({k:0,x,y:r.bottom-h*rnd(-.02,.08),vx:rnd(-10,10),vy:-rnd(60,120)*(1.15-edge*.45),life:rnd(.5,.95),t:0,s:w*rnd(.16,.28)*(1-edge*.4),wob:rnd(0,6.28)});}
  else if(kind==='burst'){const x=r.left+w*rnd(.05,.95);parts.push({k:0,x,y:r.bottom-h*rnd(0,.5),vx:rnd(-30,30),vy:-rnd(120,240),life:rnd(.5,.9),t:0,s:w*rnd(.22,.4),wob:rnd(0,6.28)});}
  else if(kind==='ember'){parts.push({k:1,x:r.left+w*rnd(.1,.9),y:r.bottom-h*rnd(0,.3),vx:rnd(-25,25),vy:-rnd(60,160),life:rnd(.8,1.6),t:0,s:rnd(1.4,2.8),wob:rnd(0,6.28)});}
  else parts.push({k:2,x:r.left+w*rnd(.2,.8),y:r.bottom-h*rnd(.25,.5),vx:rnd(-8,8),vy:-rnd(25,55),life:rnd(1.2,2),t:0,s:w*rnd(.18,.3),wob:0});}
 function frame(now){raf=0;if(!document.querySelector('.story-battle')){parts=[];bursts=[];if(cv)ctx.clearRect(0,0,cv.width,cv.height);return;}
  if(now-scanAt>250)scan(now);const dt=Math.min(.05,(now-(last||now))/1000)*speed();last=now;
  const arena=document.querySelector('.story-battle .story-arena')?.getBoundingClientRect();
  const glows=[];const live=document.querySelector('.story-end-screen')?[]:targets.filter(b=>b.isConnected);
  for(const b of live){const r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const n=dt*(live.length>2?34:46);for(let i=0;i<n||Math.random()<n-i;i++){spawn(r,'flame');if(i>8)break;}glows.push(r);if(Math.random()<dt*7)spawn(r,'ember');if(Math.random()<dt*2.5)spawn(r,'smoke');}
  bursts=bursts.filter(x=>now<x.until&&x.btn.isConnected);for(const x of bursts){if(now<x.at)continue;const r=x.btn.getBoundingClientRect(),k=1-(now-x.at)/(x.until-x.at),n=dt*120*k;glows.push({left:r.left,width:r.width,bottom:r.bottom-r.height*.15*k,height:r.height,boost:k});for(let i=0;i<n||Math.random()<n-i;i++){spawn(r,'burst');if(i>14)break;}if(Math.random()<dt*30*k)spawn(r,'ember');}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,innerWidth,innerHeight);
  if(arena){ctx.save();ctx.beginPath();ctx.rect(arena.left,arena.top,arena.width,arena.height);ctx.clip();}
  const next=[];
  
  ctx.globalCompositeOperation='source-over';
  for(const p of parts){p.t+=dt;if(p.t>=p.life)continue;next.push(p);if(p.k!==2)continue;const a=p.t/p.life;p.x+=p.vx*dt;p.y+=p.vy*dt;const s=p.s*(1+a*1.6);ctx.globalAlpha=.28*Math.sin(Math.PI*a);ctx.drawImage(smoke,p.x-s/2,p.y-s/2,s,s);}
  ctx.globalCompositeOperation='lighter';
  for(const r of glows){const fl=.75+Math.sin(now/90+r.left)*.12+Math.random()*.13,cx=r.left+r.width/2,cy=r.bottom-r.height*.04,rw=r.width*.62,g=ctx.createRadialGradient(cx,cy,0,cx,cy,rw);g.addColorStop(0,`rgba(255,140,40,${.42*fl*(1+(r.boost||0))})`);g.addColorStop(.5,`rgba(255,70,10,${.18*fl})`);g.addColorStop(1,'rgba(255,40,0,0)');ctx.globalAlpha=1;ctx.fillStyle=g;ctx.save();ctx.translate(cx,cy);ctx.scale(1,.55);ctx.translate(-cx,-cy);ctx.fillRect(cx-rw,cy-rw,rw*2,rw*2);ctx.restore();}
  for(const p of next){if(p.k===2)continue;const a=p.t/p.life;p.wob+=dt*9;p.vx+=Math.sin(p.wob)*40*dt;p.vy*=1-dt*.9;p.x+=p.vx*dt;p.y+=p.vy*dt;
   if(p.k===1){ctx.globalAlpha=(1-a)*.95;ctx.drawImage(tints[a<.4?1:2],p.x-p.s*2,p.y-p.s*2,p.s*4,p.s*4);continue;}
   const s=p.s*(1-a*.55),ti=Math.min(4,Math.floor(a*5.4));ctx.globalAlpha=(a<.15?a/.15:1-(a-.15)/.85)*.9;
   
   const lean=Math.max(-.5,Math.min(.5,p.vx/160));ctx.setTransform(dpr,0,0,dpr,0,0);ctx.translate(p.x,p.y);ctx.rotate(lean);ctx.drawImage(tongues[ti],-s/2,-s*1.75,s,s*2);ctx.setTransform(dpr,0,0,dpr,0,0);}
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;if(arena)ctx.restore();
  parts=next.length>700?next.slice(-700):next;
  if(parts.length||live.length||bursts.length||pending)raf=requestAnimationFrame(frame);else{last=0;ctx.clearRect(0,0,innerWidth,innerHeight);}}
 function kick(){ return;if(reduce()||raf||document.hidden)return;if(!document.querySelector('.story-battle .is-burning, .story-battle .burn-flames'))return;ensure();last=0;scanAt=0;raf=requestAnimationFrame(frame);}
 const root=document.getElementById('viewRoot');if(root){let q=0;new MutationObserver(()=>{if(q)return;q=setTimeout(()=>{q=0;kick();},30);}).observe(root,{childList:true,subtree:true});}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick();});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"burn-fx.js");}
/* haki.js */
globalThis.__yuroSkip=0;
let hakiVoice,hakiPlayed;
if(!globalThis.__yuroSkip)try{hakiVoice={file:'assets/roger-haki-v2.mp3',buffer:null,loading:null,missing:false};
hakiPlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"haki.js");}
function prepareHakiVoice(){if(hakiVoice.missing||hakiVoice.buffer||hakiVoice.loading)return hakiVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;
 hakiVoice.loading=fetch(hakiVoice.file).then(r=>{if(!r.ok){hakiVoice.missing=true;throw Error('haki audio');}return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>hakiVoice.buffer=b).catch(()=>{hakiVoice.loading=null;});return hakiVoice.loading;}
function playHakiVoice(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;const t0=ctx.currentTime,impact=storyImpact;
 const go=(buf,offset=0)=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);s._offset=offset;s.start(ctx.currentTime+.01,offset);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const run=()=>{if(hakiVoice.buffer){go(hakiVoice.buffer);return;}const p=prepareHakiVoice();if(p)p.then(()=>{if(!hakiVoice.buffer||storyImpact!==impact||!storyAnimating)return;const speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,off=(ctx.currentTime-t0)*speed;if(off<hakiVoice.buffer.duration-.4)go(hakiVoice.buffer,off);});};
 if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
function hakiBoltPath(seed,L=120,amp=26,branches=3){let s=(seed*7919+13)%233280;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
 const split=(a,b,d,depth,out)=>{if(!depth){out.push(b);return;}const m=[(a[0]+b[0])/2+(rnd()-.5)*d*.35,(a[1]+b[1])/2+(rnd()-.5)*d];split(a,m,d*.62,depth-1,out);split(m,b,d*.62,depth-1,out);};
 const line=(a,b,d,depth)=>{const pts=[a];split(a,b,d,depth,pts);return pts;};const fmt=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
 const main=line([0,0],[L,(rnd()-.5)*amp*.6],amp,5);let br='';
 for(let i=0;i<branches;i++){const k=Math.floor((.2+.55*rnd())*(main.length-1)),o=main[k],ang=(rnd()<.5?-1:1)*(.35+.5*rnd()),len=L*(.22+.25*rnd());br+=fmt(line(o,[o[0]+Math.cos(ang)*len,o[1]+Math.sin(ang)*len],amp*.5,4))+' ';}
 return {main:fmt(main),branch:br.trim()};}
function hakiBoltSVG(seed,L,amp,branches){const b=hakiBoltPath(seed,L,amp,branches);return `<path class="hk-bolt-glow" d="${b.main} ${b.branch}"/><path class="hk-bolt-body" d="${b.main}"/><path class="hk-bolt-body hk-br" d="${b.branch}"/><path class="hk-bolt-core" d="${b.main}"/><path class="hk-bolt-core hk-br" d="${b.branch}"/>`;}
function hakiStageHTML(){
 const spokes=Array.from({length:18},(_,i)=>`<i style="--a:${i*20+((i*7)%9)}deg;--w:${2+(i%4)}px;--dl:${(i%5)*18}ms"></i>`).join('');
 const bolts=Array.from({length:9},(_,i)=>`<svg style="--a:${i*40+10}deg;--dl:${(i*70)%420}ms;--s:${(.7+((i*37)%50)/100).toFixed(2)}" viewBox="0 -40 120 80" preserveAspectRatio="none">${hakiBoltSVG(i+1,120,46,3)}</svg>`).join('');
 const shards=Array.from({length:16},(_,i)=>`<i style="--a:${i*22.5+((i*13)%11)}deg;--d:${(30+((i*41)%45))}vmax;--s:${(4+((i*7)%7))}px;--r:${(i*97)%360}deg;--dl:${(i%4)*25}ms"></i>`).join('');
 return `<div class="hk-stage" aria-hidden="true"><b class="hk-dim"></b><b class="hk-flash"></b><span class="hk-burst"><span class="hk-spokes">${spokes}</span><i class="hk-ring r1"></i><i class="hk-ring r2"></i><i class="hk-ring r3"></i><i class="hk-core"></i><span class="hk-shards">${shards}</span></span><span class="hk-bolts">${bolts}</span><b class="hk-split"></b><b class="hk-flash2"></b></div><div class="hk-back" aria-hidden="true"><b class="hk-red"></b><b class="hk-speed"></b><b class="hk-kanji">覇</b></div>`;}
function hakiFighterFX(){const crackle=Array.from({length:6},(_,i)=>`<svg style="--a:${i*60+15}deg;--dl:${i*55}ms" viewBox="0 -20 60 40">${hakiBoltSVG(i+11,60,22,1)}</svg>`).join('');
 return `<span class="arise-manga-bubble haki-bubble" role="status"><small>覇王色の覇気</small><b>HAKI</b></span><span class="haki-laugh" aria-hidden="true"><b>わははははは！</b><small>WAHAHAHAHA</small></span><span class="hk-fx" aria-hidden="true"><i class="hk-aura"></i><span class="hk-crackle">${crackle}</span><i class="hk-eye"></i></span>`;}
function hakiParryHTML(){const bolts=Array.from({length:4},(_,i)=>`<svg style="--a:${i*90+30}deg;--dl:${i*40}ms" viewBox="0 -20 60 40">${hakiBoltSVG(i+21,60,22,1)}</svg>`).join('');
 return `<span class="hk-parry-fx" aria-hidden="true"><i class="hk-parry-ring"></i><i class="hk-parry-ring r2"></i><span class="hk-parry-bolts">${bolts}</span></span><span class="hk-parry-text" aria-hidden="true">BLOQUÉ !</span>`;}
const positionStoryEffectsBeforeHaki=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeHaki.apply(this,arguments);try{
 if(!hakiVoice.buffer&&document.querySelector('.story-battle .haki-skill'))prepareHakiVoice();
 if(storyAnimating&&storyImpact?.action==='haki'){const arena=document.querySelector('.story-battle .story-arena'),stage=arena?.querySelector('.hk-stage'),caster=arena?.querySelector('.story-fighter.uses-haki>button');
  if(arena&&stage&&caster){const a=arena.getBoundingClientRect(),c=caster.getBoundingClientRect();stage.style.setProperty('--hk-x',((c.left+c.width/2-a.left)/a.width*100).toFixed(2)+'%');stage.style.setProperty('--hk-y',((c.top+c.height*.35-a.top)/a.height*100).toFixed(2)+'%');stage.style.setProperty('--hk-r',Math.hypot(a.width,a.height).toFixed(0)+'px');}
  if(!hakiPlayed.has(storyImpact)){hakiPlayed.add(storyImpact);if(state.sound&&!(window.PK_HAKI_SFX&&window.pkMs?.(storyImpact)))playHakiVoice();}}
}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"haki.js");}
/* geass.js */
globalThis.__yuroSkip=0;
let geassVoice,geassPlayed;
if(!globalThis.__yuroSkip)try{geassVoice={file:'assets/lelouch-geass-v2.mp3',buffer:null,loading:null,missing:false};
geassPlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"geass.js");}
function prepareGeassVoice(){if(geassVoice.missing||geassVoice.buffer||geassVoice.loading)return geassVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;
 geassVoice.loading=fetch(geassVoice.file).then(r=>{if(!r.ok){geassVoice.missing=true;throw Error('geass audio');}return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>geassVoice.buffer=b).catch(()=>{geassVoice.loading=null;});return geassVoice.loading;}
function playGeassVoice(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;const t0=ctx.currentTime,impact=storyImpact;
 const go=(buf,offset=0)=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);s._offset=offset;s.start(ctx.currentTime+.01,offset);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const run=()=>{if(geassVoice.buffer){go(geassVoice.buffer);return;}const p=prepareGeassVoice();if(p)p.then(()=>{if(!geassVoice.buffer||storyImpact!==impact||!storyAnimating)return;const speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,off=(ctx.currentTime-t0)*speed;if(off<geassVoice.buffer.duration-.5)go(geassVoice.buffer,off);});};
 if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
function geassDefs(){if(typeof document==='undefined'||document.getElementById('geassDefs'))return;const d=document.createElement('div');d.id='geassDefs';d.setAttribute('aria-hidden','true');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
 d.innerHTML='<svg width="0" height="0"><defs><linearGradient id="gsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b86"/><stop offset=".5" stop-color="#ff1f4b"/><stop offset="1" stop-color="#b3001f"/></linearGradient><filter id="gsGlow" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/><feFlood flood-color="#ff1f4b"/><feComposite in2="b" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg>';
 (document.body||document.documentElement).appendChild(d);}
const GEASS_SIGIL='<svg class="gs-sigil-svg" viewBox="-20 -20 240 160"><g filter="url(#gsGlow)"><path d="M100 114 L92 87 Q60 79 31 51 Q14 35 8 7 Q27 34 51 53 Q77 71 96 70 L100 56 L104 70 Q123 71 149 53 Q173 34 192 7 Q186 35 169 51 Q140 79 108 87 Z" fill="url(#gsFill)" stroke="#ffd5dd" stroke-width="1.6"/><path d="M100 104 L96 90 L100 80 L104 90 Z" fill="#ffd5dd" opacity=".75"/></g></svg>';
function geassRng(seed){let s=seed;return ()=>{s=(s*16807)%2147483647;return s/2147483647;};}
const geassNetCache={};
function geassNetSVG(seed){if(geassNetCache[seed])return geassNetCache[seed];const rnd=geassRng(seed),W=400,H=260,pts=Array.from({length:58},()=>[rnd()*W,rnd()*H]);let d='',spark='';
 for(let i=0;i<pts.length;i++){const [px,py]=pts[i];let poly=[[-10,-10],[W+10,-10],[W+10,H+10],[-10,H+10]];
  for(let j=0;j<pts.length&&poly.length;j++){if(j===i)continue;const [qx,qy]=pts[j],mx=(px+qx)/2,my=(py+qy)/2,nx=qx-px,ny=qy-py,side=p=>(p[0]-mx)*nx+(p[1]-my)*ny,out=[];
   for(let k=0;k<poly.length;k++){const a=poly[k],b=poly[(k+1)%poly.length],sa=side(a),sb=side(b);if(sa<=0)out.push(a);if((sa<=0)!==(sb<=0)){const t=sa/(sa-sb);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}}poly=out;}
  if(poly.length<3)continue;const sh=poly.map(p=>[px+(p[0]-px)*.9,py+(p[1]-py)*.9]),mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],f=v=>v.toFixed(1);let m=mid(sh[0],sh[1]);d+=`M${f(m[0])} ${f(m[1])}`;
  for(let k=1;k<=sh.length;k++){const v=sh[k%sh.length],n=mid(v,sh[(k+1)%sh.length]);d+=`Q${f(v[0])} ${f(v[1])} ${f(n[0])} ${f(n[1])}`;}d+='Z';
  if(rnd()<.35){const v=sh[Math.floor(rnd()*sh.length)];spark+=`<circle cx="${f(v[0])}" cy="${f(v[1])}" r="${(1+rnd()*1.6).toFixed(1)}"/>`;}}
 return geassNetCache[seed]=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><path class="gn-halo" d="${d}"/><path class="gn-glow" d="${d}"/><path class="gn-line" d="${d}"/><g class="gn-spark">${spark}</g></svg>`;}
let geassVeinCache='';
function geassVeinSVG(){if(geassVeinCache)return geassVeinCache;const rnd=geassRng(11),cx=200,cy=130;let main='',thin='';
 const branch=(x,y,ang,len,depth)=>{let d=`M${x.toFixed(0)} ${y.toFixed(0)}`;const steps=6;for(let s=1;s<=steps;s++){ang+=(rnd()-.5)*.5;const l=len/steps;x+=Math.cos(ang)*l;y+=Math.sin(ang)*l;d+=`L${x.toFixed(0)} ${y.toFixed(0)}`;
  if(depth<2&&s>1&&s<steps&&rnd()<.45)branch(x,y,ang+(rnd()<.5?-1:1)*(.4+rnd()*.5),len*(.35+rnd()*.25),depth+1);}if(depth)thin+=d;else main+=d;};
 for(let i=0;i<15;i++)branch(cx,cy,i/15*Math.PI*2+rnd()*.3,230+rnd()*90,0);
 return geassVeinCache=`<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><path class="gv-halo" d="${main}"/><path class="gv-glow" d="${main}"/><path class="gv-glow thin" d="${thin}"/><path class="gv-core" d="${main}"/><path class="gv-core thin" d="${thin}"/></svg>`;}
let geassBoltCache='';
function geassBoltSVG(){if(geassBoltCache)return geassBoltCache;const rnd=geassRng(23),cx=200,cy=130;let d='';
 for(let i=0;i<11;i++){let a=i/11*Math.PI*2+rnd()*.4,r=8,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;d+=`M${x.toFixed(0)} ${y.toFixed(0)}`;while(r<280){r+=14+rnd()*20;a+=(rnd()-.5)*.35;x=cx+Math.cos(a)*r;y=cy+Math.sin(a)*r*.75;d+=`L${x.toFixed(0)} ${y.toFixed(0)}`;}}
 return geassBoltCache=`<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><path class="gb-halo" d="${d}"/><path class="gb-glow" d="${d}"/><path class="gb-core" d="${d}"/></svg>`;}
let geassNoiseURL='';
function geassNoise(){if(geassNoiseURL||typeof document==='undefined')return geassNoiseURL;try{const c=document.createElement('canvas'),S=256;c.width=c.height=S;const g=c.getContext('2d'),rnd=geassRng(5);g.fillStyle='#d0102f';g.fillRect(0,0,S,S);
  for(let i=0;i<420;i++){const x=rnd()*S,y=rnd()*S,r=2+rnd()*rnd()*22,light=rnd()<.42,col=light?'255,140,150':'90,0,18',a=light?.18+rnd()*.25:.2+rnd()*.3;
   const xs=[0,...(x<r?[S]:x>S-r?[-S]:[])],ys=[0,...(y<r?[S]:y>S-r?[-S]:[])];for(const ox of xs)for(const oy of ys){const gr=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x+ox-r,y+oy-r,r*2,r*2);}}
  geassNoiseURL=c.toDataURL('image/png');const im=new Image();im.src=geassNoiseURL;im.decode?.().catch(()=>{});geassNoise.img=im;}catch{}return geassNoiseURL;}
function geassStageHTML(){geassDefs();const noise=geassNoise();
 const sparks=Array.from({length:10},(_,i)=>`<i style="--x:${(i*37)%100}%;--y:${(i*53)%100}%;--dl:${(i*120)%1200}ms"></i>`).join('');
 return `<div class="gs-stage" aria-hidden="true"><b class="gs-dim"></b><span class="gs-feathers">${sparks}</span><span class="gs-zoom">${GEASS_SIGIL}</span>`
 +`<span class="gs-red"><b class="gs-red-base"></b><b class="gs-red-grain" style="${noise?`background-image:url(${noise})`:''}"></b><b class="gs-red-tint"></b></span>`
 +`<span class="gs-veins">${geassVeinSVG()}</span>`
 +`<span class="gs-tunnel"><b class="gs-tun-base"></b><b class="gs-tun-streaks"></b><span class="gs-bolts">${geassBoltSVG()}</span><span class="gs-bolts b2">${geassBoltSVG()}</span><b class="gs-tun-pale"></b></span>`
 +`<b class="gs-flash"></b><span class="gs-net"><span class="gs-net-a">${geassNetSVG(7)}</span><span class="gs-net-b">${geassNetSVG(19)}</span></span><b class="gs-flash2"></b></div>`;}
function geassFighterFX(){geassDefs();return `<span class="arise-manga-bubble geass-bubble" role="status"><small>ギアス</small><b>GEASS</b></span><span class="gs-fx" aria-hidden="true"><i class="gs-glow"></i><span class="gs-sigil">${GEASS_SIGIL}</span><i class="gs-ring"></i><i class="gs-ring r2"></i></span>`;}
if(!globalThis.__yuroSkip)try{(function(){let q=false;const paint=()=>{q=false;const nodes=document.querySelectorAll('.story-battle .geass-sigil-idle:empty,.story-battle .geass-reflect-fx>i:empty,.story-battle .geass-control>i:empty');if(!nodes.length)return;geassDefs();nodes.forEach(n=>{n.innerHTML=GEASS_SIGIL;});};
 const root=typeof document!=='undefined'&&document.getElementById('viewRoot');if(root)new MutationObserver(()=>{if(!q){q=true;requestAnimationFrame(paint);}}).observe(root,{childList:true,subtree:true});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"geass.js");}
const positionStoryEffectsBeforeGeass=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeGeass.apply(this,arguments);try{
 if(document.querySelector('.story-battle .geass-skill')){if(!geassVoice.buffer)prepareGeassVoice();geassDefs();if(!geassNoiseURL){const warm=()=>{geassNoise();geassNetSVG(7);geassNetSVG(19);geassVeinSVG();geassBoltSVG();};if(typeof requestIdleCallback==='function')requestIdleCallback(warm,{timeout:1500});else setTimeout(warm,300);}}
 if(storyAnimating&&storyImpact?.action==='geass'){const arena=document.querySelector('.story-battle .story-arena'),stage=arena?.querySelector('.gs-stage'),caster=arena?.querySelector('.story-fighter.uses-geass>button');
  if(arena&&stage&&caster&&!stage.dataset.placed){stage.dataset.placed='1';const a=arena.getBoundingClientRect(),c=caster.getBoundingClientRect();stage.style.setProperty('--gx',((c.left+c.width/2-a.left)/a.width*100).toFixed(2)+'%');stage.style.setProperty('--gy',((c.top+c.height*.3-a.top)/a.height*100).toFixed(2)+'%');stage.style.setProperty('--gw',(c.width*1.15).toFixed(0)+'px');stage.style.setProperty('--gz',(Math.hypot(a.width,a.height)/(c.width*1.15)*2.4).toFixed(2));}
  if(!geassPlayed.has(storyImpact)){geassPlayed.add(storyImpact);if(state.sound)playGeassVoice();}}
}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"geass.js");}
/* enuma.js */
globalThis.__yuroSkip=0;
let enumaVoice,enumaPlayed;
if(!globalThis.__yuroSkip)try{enumaVoice={file:'assets/gilgamesh-enuma-v1.mp3',buffer:null,loading:null,missing:false};
enumaPlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"enuma.js");}
function prepareEnumaVoice(){if(enumaVoice.missing||enumaVoice.buffer||enumaVoice.loading)return enumaVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;
 enumaVoice.loading=fetch(enumaVoice.file).then(r=>{if(!r.ok){enumaVoice.missing=true;throw Error('enuma audio');}return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>enumaVoice.buffer=b).catch(()=>{enumaVoice.loading=null;});return enumaVoice.loading;}
function playEnumaVoice(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;const t0=ctx.currentTime,impact=storyImpact;
 const go=(buf,offset=0)=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);s._offset=offset;s.start(ctx.currentTime+.01,offset);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const run=()=>{if(enumaVoice.buffer){go(enumaVoice.buffer);return;}const p=prepareEnumaVoice();if(p)p.then(()=>{if(!enumaVoice.buffer||storyImpact!==impact||!storyAnimating)return;const speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,off=(ctx.currentTime-t0)*speed;if(off<enumaVoice.buffer.duration-.5)go(enumaVoice.buffer,off);});};
 if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
const ENUMA_SWORD='<span class="ea-sword"><i class="ea-spear-glow"></i></span>';
function enumaStageHTML(){
 const flames=Array.from({length:14},(_,i)=>`<i style="--x:${(i*7.3+((i*37)%5))%100}%;--w:${8+((i*13)%9)}%;--h:${38+((i*29)%34)}%;--dl:${(i*97)%600}ms;--d:${900+((i*53)%500)}ms"></i>`).join('');
 const cols=Array.from({length:9},(_,i)=>`<i style="--x:${4+i*11.5+((i*7)%5)}%;--w:${7+((i*11)%6)}%;--dl:${(i*83)%420}ms"></i>`).join('');
 const rays=Array.from({length:12},(_,i)=>`<i style="--a:${i*30+((i*7)%11)}deg"></i>`).join('');
 const embers=Array.from({length:16},(_,i)=>`<i style="--x:${(i*23)%100}%;--dl:${(i*170)%2400}ms;--s:${3+(i%4)}px"></i>`).join('');
 return `<div class="ea-stage" aria-hidden="true"><b class="ea-dim"></b><span class="ea-wind"></span><span class="ea-swing"><b></b></span>`
 +`<span class="ea-red"><b class="ea-red-base"></b><span class="ea-flames">${flames}</span><b class="ea-sun"></b></span>`
 +`<span class="ea-orb"><span class="ea-orb-rays">${rays}</span><b class="ea-orb-core"></b><b class="ea-orb-cross"></b></span>`
 +`<b class="ea-flash"></b><b class="ea-dome"></b><span class="ea-cols">${cols}</span><b class="ea-vortex"></b>`
 +`<span class="ea-beams"><b class="ea-beam b1"></b><b class="ea-beam b2"></b><b class="ea-beam-core"></b></span><span class="ea-embers">${embers}</span><b class="ea-smoke"></b></div>`;}
function enumaFighterFX(){return `<span class="arise-manga-bubble enuma-bubble" role="status"><small>乖離剣エア</small><b>ENUMA ELISH</b></span><span class="ea-fx" aria-hidden="true"><i class="ea-aura"></i><span class="ea-gates"><i></i><i></i><i></i><i></i><i></i></span>${ENUMA_SWORD}</span>`;}
const positionStoryEffectsBeforeEnuma=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeEnuma.apply(this,arguments);try{
 if(!enumaVoice.buffer&&document.querySelector('.story-battle .enuma-skill'))prepareEnumaVoice();
 if(storyAnimating&&storyImpact?.action==='enuma'){const arena=document.querySelector('.story-battle .story-arena'),stage=arena?.querySelector('.ea-stage');
  if(arena&&stage&&!stage.dataset.placed){stage.dataset.placed='1';const a=arena.getBoundingClientRect(),caster=arena.querySelector('.story-fighter.uses-enuma>button'),hit=[...arena.querySelectorAll('.story-fighter.enuma-hit>button')],foes=hit.length?hit:[...arena.querySelectorAll('.story-fighter[data-fighter-side=enemy]>button')];
   if(caster){const c=caster.getBoundingClientRect();stage.style.setProperty('--ex',((c.left+c.width/2-a.left)/a.width*100).toFixed(2)+'%');stage.style.setProperty('--ey',((c.top+c.height*.4-a.top)/a.height*100).toFixed(2)+'%'); stage.style.setProperty('--sx',stage.style.getPropertyValue('--ex'));stage.style.setProperty('--sy',((c.top-c.height*.52-a.top)/a.height*100).toFixed(2)+'%');}
   if(foes.length){const r=foes.map(f=>f.getBoundingClientRect()),cy=r.reduce((n,x)=>n+x.top+x.height/2,0)/r.length,cx=r.reduce((n,x)=>n+x.left+x.width/2,0)/r.length;stage.style.setProperty('--tx',((cx-a.left)/a.width*100).toFixed(2)+'%');stage.style.setProperty('--ty',((cy-a.top)/a.height*100).toFixed(2)+'%');const xs=r.map(x=>x.left+x.width/2);stage.style.setProperty('--tw',((Math.max(...xs)-Math.min(...xs))/2/a.width*100).toFixed(2)+'%');}}
  if(!enumaPlayed.has(storyImpact)){enumaPlayed.add(storyImpact);if(state.sound)playEnumaVoice();}}
}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"enuma.js");}
/* enuma-gl.js */
globalThis.__yuroSkip=0;
const yuroGLLow_enumagl=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}},yuroGLScale_enumagl=(a,s)=>{const px=a.width*a.height*s*s,cap=120000;return yuroGLLow_enumagl()&&px>cap?s*Math.sqrt(cap/px):s;};
const ENUMA_FRAG=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float T;uniform vec2 C;uniform vec2 G;uniform vec2 S;uniform float W;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
float fbm3(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<3;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
vec3 fire(float x){x=clamp(x,0.,1.);vec3 c=mix(vec3(0.),vec3(.55,.02,0.),smoothstep(0.,.28,x));c=mix(c,vec3(1.,.22,.02),smoothstep(.22,.5,x));c=mix(c,vec3(1.,.62,.16),smoothstep(.48,.75,x));return mix(c,vec3(1.,.96,.78),smoothstep(.74,1.,x));}
float win(float t,float a,float b,float f){return smoothstep(a,a+f,t)*(1.-smoothstep(b-f,b,t));}
float flare(vec2 d,float k){return exp(-abs(d.y)*90.)*exp(-abs(d.x)*2.2)*k+exp(-length(d)*14.)*k*.6;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec4 over(vec4 top,vec4 base){return top+base*(1.-top.a);}
void main(){
 vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.);vec2 c=(C-.5)*vec2(asp,1.);vec2 g=(G-.5)*vec2(asp,1.);vec2 s=(S-.5)*vec2(asp,1.);
 vec4 o=vec4(0.);
 // fond : léger voile sombre et rougeâtre, l'arène reste visible
 float veil=win(T,0.,7.45,.35);
 {float vg=length(p-mix(s,g,.5*smoothstep(1.9,3.2,T)));vec3 vc=mix(vec3(.08,.01,0.),vec3(.18,.03,.01),fbm3(p*2.+T*.15));float va=(.32+.25*smoothstep(.2,1.2,vg))*veil;o=over(vec4(vc,1.)*va,o);}
 // 1) « Enuma Elish ! » : Gilgamesh brandit Ea, le vent rouge s'enroule et remonte vers la pointe
 float w1=win(T,0.,3.2,.3);
 if(w1>0.){vec2 d=p-s;float r=length(d),a=atan(d.y,d.x);float a2=a<0.?a+6.2832:a,wb=smoothstep(.35,.65,abs(a)/3.1416);
  float k=smoothstep(0.,1.6,T);float st=mix(fbm(vec2((a+T*2.6+5.*r)*2.,r*9.+T*6.)),fbm(vec2((a2+T*2.6+5.*r)*2.,r*9.+T*6.)),wb);st=pow(smoothstep(.45,.9,st),1.8);
  float m=smoothstep(.02,.08,r)*smoothstep(.55,.08,r)*(.3+.9*k);
  vec3 col=vec3(1.,.16,.04)*st*m*1.6+vec3(1.,.72,.3)*pow(st,3.)*m;
  float mote=smoothstep(.986,1.,noise(p*70.+vec2(0.,-T*4.)))*smoothstep(.5,.05,length(p-c));col+=vec3(1.,.8,.4)*mote*2.;
  o=over(vec4(col,clamp(max(col.r,col.g)*.9,0.,1.))*w1,o);}
 // 2) le coup d'épée : traînée dorée en arc
 float w2=win(T,1.58,2.0,.05);
 if(w2>0.){vec2 d=p-c;float r=length(d),a=atan(d.x,d.y);float sweep=mix(-1.4,1.1,smoothstep(1.58,1.9,T));
  float arc=exp(-pow((r-.3)/.05,2.))*smoothstep(.35,0.,abs(a-sweep+.25)-.2)*smoothstep(-.6,0.,a-sweep+.9);
  vec3 col=vec3(1.,.8,.3)*arc*1.6+vec3(1.,.97,.85)*pow(arc,4.);o=over(vec4(col,clamp(arc,0.,1.))*w2,o);}
 // 3) charge : une sphère d'énergie grossit au bout d'Ea, éclairs, particules aspirées
 float w3=win(T,1.9,3.3,.12);
 if(w3>0.){vec2 d=p-s;float r=length(d),a=atan(d.y,d.x);float RR=mix(.015,.085,smoothstep(1.95,3.1,T))*(1.+.06*sin(T*40.));
  vec3 col=vec3(0.);float al=0.;
  if(r<RR){float z=sqrt(1.-r*r/(RR*RR));float sw=fbm(rot(T*3.)*(d/(RR*(z+.4)))*2.5+T*2.);col=fire(.6+sw*.45+z*.25);al=1.;}
  else{float h=exp(-(r-RR)*22.);col=vec3(1.,.3,.08)*h*1.4+vec3(1.,.8,.5)*exp(-(r-RR)*60.);al=clamp(h,0.,1.);}
  float in1=fbm(vec2(a*3.+log(r+.02)*4.+T*5.,log(r+.02)*3.+T*9.));float suck=pow(smoothstep(.55,.9,in1),2.)*smoothstep(.45,RR,r)*smoothstep(RR,RR+.05,r);
  col+=vec3(1.,.35,.1)*suck*1.6;al=max(al,suck*.9);
  float bolt=smoothstep(.93,1.,1.-abs(fbm3(vec2(a*2.2+T*8.,r*14.))-.5)*2.)*smoothstep(.3,RR,r)*step(RR,r)*step(.5,fract(T*7.));col+=vec3(1.,.9,.8)*bolt*1.5;al=max(al,bolt);
  float glow=exp(-length(p-c)*5.)*.35*smoothstep(1.95,3.,T);col+=vec3(1.,.4,.1)*glow;al=max(al,glow);
  float fk=flare(p-s,.55*smoothstep(2.2,3.1,T));col+=vec3(1.,.45,.25)*fk;al=max(al,clamp(fk,0.,1.));
  o=over(vec4(col,clamp(al,0.,1.))*w3,o);}
 // 4) le laser : de la pointe d'Ea jusqu'à l'équipe adverse, vent rouge en spirale autour
 float w4=win(T,3.1,5.05,.06);
 if(w4>0.){vec2 dir=normalize(g-s+vec2(1e-4));vec2 nrm=vec2(-dir.y,dir.x);vec2 d=p-s;float along=dot(d,dir),acr=dot(d,nrm);float L=length(g-s);
  float head=mix(0.,L+2.,smoothstep(3.1,3.3,T));float span=smoothstep(-.02,.02,along)*smoothstep(head+.05,head-.05,along);
  float wd=.07*smoothstep(3.1,3.35,T)*(1.+.12*sin(T*55.))*(1.-.5*smoothstep(4.75,5.05,T));
  float tb=(noise(vec2(along*14.-T*40.,1.))-.5)*.012;float x=abs(acr+tb)/max(wd,1e-3);
  float core=exp(-x*x*2.5),outer=exp(-x*.9);
  float spiral=.5+.5*sin((along*26.-T*48.)+atan(acr,wd*.8)*3.);float wind=smoothstep(2.6,.6,x)*smoothstep(.2,.95,spiral)*fbm3(vec2(along*8.-T*30.,acr*30.));
  vec3 col=vec3(1.,.06,.03)*outer*1.7+vec3(1.,.5,.35)*core*1.5+vec3(1.,.97,.92)*pow(core,3.)*1.2+vec3(1.,.2,.05)*wind*1.4;
  float rings=pow(.5+.5*sin(along*34.-T*70.),10.)*smoothstep(2.4,.8,x);col+=vec3(1.,.75,.6)*rings*1.2;
  float sp=smoothstep(.975,1.,noise(vec2(along*28.,acr*55.-sign(acr)*T*30.)))*exp(-abs(acr)*9.)*smoothstep(1.2,3.,x);col+=vec3(1.,.8,.5)*sp*2.;
  float al=clamp(outer*1.1+wind+rings*.5+sp,0.,1.)*span;
  float imp=smoothstep(3.25,3.35,T);float rg=length(p-g);float bloom=exp(-rg*7.)*(1.2+.3*sin(T*37.))*imp;float spark=smoothstep(.985,1.,noise((p-g)*90.+T*20.))*exp(-rg*5.)*imp;
  col=col*span+vec3(1.,.55,.2)*bloom+vec3(1.,.9,.6)*spark*2.;al=max(al,clamp(bloom+spark,0.,1.));
  float tipf=flare(p-s,.9*smoothstep(3.1,3.2,T)*(1.+.25*sin(T*47.)));col+=vec3(1.,.5,.35)*tipf;al=max(al,clamp(tipf,0.,1.));
  o=over(vec4(col,al)*w4,o);}
 // 5) l'explosion sur la ligne ennemie : boule de feu, onde de choc, puis fumée
 float w5=win(T,4.78,7.45,.08);
 if(w5>0.){float te=T-4.8;vec2 d=p-g;float r=length(d),a=atan(d.y,d.x);
  float RR=.44*(1.-exp(-max(te,0.)*5.));float turb=fbm(d*4.-vec2(0.,te*1.2)+fbm3(d*3.+te)*1.4);
  float edge=r/(RR+1e-3)+(turb-.5)*.55;float ball=smoothstep(1.05,.75,edge);
  float heat=clamp(1.15-edge*.75-te*.33+turb*.35,0.,1.);float smoke=smoothstep(.4,1.8,te)*smoothstep(1.,.3,edge);
  vec3 col=mix(fire(heat),mix(vec3(.12,.07,.06),vec3(.3,.12,.06),turb),smoke*(1.-heat*.8));float al=ball*(1.-smoothstep(1.6,2.6,te)*.7);
  for(int k=0;k<2;k++){float sgn=k==0?-1.:1.;float tk=te-.1-.08*float(k);vec2 dk=p-(g+vec2(sgn*W*asp,0.));float rk=length(dk);float Rk=.26*(1.-exp(-max(tk,0.)*6.));float tbk=fbm(dk*5.+float(k)*7.-vec2(0.,tk));float ek=rk/(Rk+1e-3)+(tbk-.5)*.6;float bk=smoothstep(1.05,.75,ek)*step(0.,tk)*(1.-smoothstep(1.4,2.4,tk)*.75);vec3 ck=mix(fire(clamp(1.1-ek*.8-tk*.4+tbk*.35,0.,1.)),vec3(.14,.08,.06),smoothstep(.5,1.7,tk)*.8);col=mix(col,ck,bk*(1.-al*.5));al=max(al,bk);}
  float deb=pow(noise(vec2(cos(a),sin(a))*14.),7.)*smoothstep(RR*.6,RR,r)*smoothstep(RR+.35*smoothstep(0.,.8,te),RR,r)*(1.-smoothstep(.4,1.2,te));col+=vec3(1.,.6,.25)*deb*3.;al=max(al,clamp(deb*2.,0.,1.));
  float xf=flare(d,1.2*exp(-te*3.5));col+=vec3(1.,.6,.4)*xf;al=max(al,clamp(xf,0.,1.));
  float ring=exp(-abs(r-te*1.6-(noise(vec2(cos(a),sin(a))*3.+te*3.)-.5)*.06)*30.)*(1.-smoothstep(.1,.9,te));col+=vec3(1.,.8,.5)*ring*1.5;al=max(al,clamp(ring,0.,1.));
  float fl=exp(-te*9.)*smoothstep(-.02,0.,te)*exp(-r*2.2);col+=vec3(1.,.95,.85)*fl;al=max(al,fl*.9);
  float ember=smoothstep(.99,1.,noise(p*85.+vec2(te*5.,-te*16.)))*smoothstep(1.3,.2,r)*smoothstep(.1,.4,te);col+=vec3(1.,.75,.35)*ember*2.;al=max(al,ember);
  o=over(vec4(col,clamp(al,0.,1.))*w5,o);}
 gl_FragColor=o;}`;
let enumaGL;
if(!globalThis.__yuroSkip)try{enumaGL={canvas:null,gl:null,loc:null,failed:false,started:new WeakMap(),raf:0};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"enuma-gl.js");}
function enumaStartGL(){if(enumaGL.gl||enumaGL.failed||enumaGL.pend)return;try{const cv=document.createElement('canvas');cv.className='ea-canvas';const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});if(!gl)throw Error('no webgl');gl.getExtension('KHR_parallel_shader_compile');
  const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;};const fs=sh(gl.FRAGMENT_SHADER,ENUMA_FRAG);const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'));gl.attachShader(pr,fs);gl.linkProgram(pr);enumaGL.pend={cv,gl,pr,fs};}catch(e){enumaGL.failed=true;}}
function enumaPrime(tries=0){const pd=enumaGL.pend;if(enumaGL.primed||enumaGL.failed)return;if(pd){const ext=pd.gl.getExtension('KHR_parallel_shader_compile');if(ext&&!pd.gl.getProgramParameter(pd.pr,ext.COMPLETION_STATUS_KHR)&&tries<60){setTimeout(()=>enumaPrime(tries+1),250);return;}}
 const go=()=>{if(storyAnimating){setTimeout(go,400);return;}try{const gl=enumaInitGL();if(!gl||enumaGL.canvas.isConnected)return;enumaGL.canvas.width=enumaGL.canvas.height=1;gl.viewport(0,0,1,1);gl.uniform2f(enumaGL.loc.R,1,1);gl.uniform1f(enumaGL.loc.T,1.5);gl.drawArrays(gl.TRIANGLES,0,3);enumaGL.primed=true;}catch{}};
 if(typeof requestIdleCallback==='function')requestIdleCallback(go,{timeout:2500});else setTimeout(go,300);}
function enumaInitGL(){if(enumaGL.gl||enumaGL.failed)return enumaGL.gl;if(!enumaGL.pend)enumaStartGL();const pd=enumaGL.pend;if(!pd)return null;delete enumaGL.pend;try{const {cv,gl,pr,fs}=pd;if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getShaderInfoLog(fs)||gl.getProgramInfoLog(pr));gl.useProgram(pr);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const v=gl.getAttribLocation(pr,'v');gl.enableVertexAttribArray(v);gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();enumaGL.failed=true;enumaGL.gl=null;});
  Object.assign(enumaGL,{canvas:cv,gl,loc:{R:gl.getUniformLocation(pr,'R'),T:gl.getUniformLocation(pr,'T'),C:gl.getUniformLocation(pr,'C'),G:gl.getUniformLocation(pr,'G'),S:gl.getUniformLocation(pr,'S'),W:gl.getUniformLocation(pr,'W')}});}catch(e){enumaGL.failed=true;enumaGL.err=String(e);}return enumaGL.gl;}
function enumaRunGL(stage,arena,impact){const gl=enumaInitGL();if(!gl)return false;const cv=enumaGL.canvas,a=arena.getBoundingClientRect();if(!a.width||!a.height)return false;
 const scale=yuroGLScale_enumagl(a,Math.min(1,760/a.width)*Math.min(window.devicePixelRatio||1,1.5)*.72),W=Math.max(2,Math.round(a.width*scale)),H=Math.max(2,Math.round(a.height*scale));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}gl.viewport(0,0,W,H);
 const pt=(name,fallback)=>{const v=getComputedStyle(stage).getPropertyValue(name).trim();const n=parseFloat(v);return Number.isFinite(n)?n/100:fallback;};
 const cx=pt('--ex',.5),cy=1-pt('--ey',.72),tx=pt('--tx',.5),ty=1-pt('--ty',.24),sx=pt('--sx',cx),sy=1-pt('--sy',1-cy+.2),tw=pt('--tw',.2);
 stage.prepend(cv);stage.classList.add('ea-gl');
 if(!enumaGL.started.has(impact))enumaGL.started.set(impact,performance.now());const t0=enumaGL.started.get(impact),speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1;
 cancelAnimationFrame(enumaGL.raf);
 const _low=yuroGLLow_enumagl();let _sk=true;const frame=now=>{if(!cv.isConnected||!stage.isConnected||enumaGL.failed)return; if(_low&&(_sk=!_sk)){enumaGL.raf=requestAnimationFrame(frame);return;}const t=(now-t0)/1000*speed;gl.uniform2f(enumaGL.loc.R,W,H);gl.uniform1f(enumaGL.loc.T,t);gl.uniform2f(enumaGL.loc.C,cx,cy);gl.uniform2f(enumaGL.loc.G,tx,ty);gl.uniform2f(enumaGL.loc.S,sx,sy);gl.uniform1f(enumaGL.loc.W,tw);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);if(t<7.5)enumaGL.raf=requestAnimationFrame(frame);else{gl.clear(gl.COLOR_BUFFER_BIT);}};
 enumaGL.raf=requestAnimationFrame(frame);return true;}
const positionStoryEffectsBeforeEnumaGL=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeEnumaGL.apply(this,arguments);try{
 if(!enumaGL.gl&&!enumaGL.failed&&!enumaGL.pend&&document.querySelector('.story-battle .enuma-skill')){const warm=()=>{enumaStartGL();enumaPrime();};if(typeof requestIdleCallback==='function')requestIdleCallback(warm,{timeout:2000});else setTimeout(warm,400);}
 if(storyAnimating&&storyImpact?.action==='enuma'){const arena=document.querySelector('.story-battle .story-arena'),stage=arena?.querySelector('.ea-stage');if(stage&&!stage.querySelector('.ea-canvas'))enumaRunGL(stage,arena,storyImpact);}
}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"enuma-gl.js");}
/* muzan.js */
globalThis.__yuroSkip=0;
const MOON_ORDER=['kokushibo','doma','akaza','daki'];
const MOON_ROLES={tank:{icon:'🛡',label:'TANK',text:'Attire toutes les attaques ennemies et encaisse 30 % de dégâts en moins.'},damage:{icon:'⚔',label:'DÉGÂTS',text:'Frappe très fort : attaque ×1,8 celle de Muzan.'},stun:{icon:'❄',label:'GEL',text:'Chaque coup qui touche gèle la cible pendant 1 tour.'},heal:{icon:'✚',label:'SOINS',text:'Soigne toute l’équipe de 12 % de ses PV max à chaque fin de tour.'}};
function moonPanelHTML(b){if(typeof MOONS==='undefined'||!b||b.result)return '';const active=b.players?.[b.active];if(!active||active.hp<=0||active.acted)return '';const card=active.name?active:(typeof cardById==='function'?cardById(active.cardId):null);
 if(!isMuzanName(active,card)||active.muzanUsed)return '';const busy=(typeof storyAuto!=='undefined'&&storyAuto)||(typeof storyAnimating!=='undefined'&&storyAnimating),occupied=b.players.some(u=>u.summon&&u.hp>0);
 const items=MOON_ORDER.map(k=>{const m=MOONS[k],r=MOON_ROLES[m.role],hp=Math.round(active.maxHp*m.hp),atk=Math.round(active.attack*m.atk);
  return `<button type="button" class="moon-choice moon-${k}" style="--mc:${m.color}" data-story-action="moon-${k}" ${busy||occupied?'disabled':''} aria-label="Invoquer ${m.name}, ${m.title}, ${r.label}"><span class="moon-art"><img src="${typeof escapeHTML==='function'?escapeHTML(MOON_IMAGES[k]):MOON_IMAGES[k]}" alt="" loading="lazy" draggable="false"><i class="moon-rank" lang="ja">${m.rank}</i></span><span class="moon-copy"><span class="moon-role">${r.icon} ${r.label}</span><b>${m.name}</b><small>${m.title}</small><em>${r.text}</em><span class="moon-stats"><span>❤ ${hp}</span><span>⚔ ${atk}</span><span>⌛ 3 tours</span></span></span></button>`;}).join('');
 return `<aside class="moon-panel" aria-label="Lunes supérieures de Muzan"><header><span class="moon-panel-mark" aria-hidden="true">鬼</span><div><b>LUNES SUPÉRIEURES</b><small>${occupied?'Une invocation est déjà sur le terrain':'Choisis une lune · une seule fois par combat'}</small></div></header><div class="moon-list">${items}</div></aside>`;}
/* door.js */
globalThis.__yuroSkip=0;
let doorVoice,doorPlayed;
if(!globalThis.__yuroSkip)try{doorVoice={file:'assets/muzan-door-v1.mp3',buffer:null,loading:null,missing:false};
doorPlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"door.js");}
function prepareDoorVoice(){if(doorVoice.missing||doorVoice.buffer||doorVoice.loading)return doorVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;
 doorVoice.loading=fetch(doorVoice.file).then(r=>{if(!r.ok){doorVoice.missing=true;throw Error('door audio');}return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>doorVoice.buffer=b).catch(()=>{doorVoice.loading=null;});return doorVoice.loading;}
function playDoorVoice(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;const t0=ctx.currentTime,impact=storyImpact;
 const go=(buf,offset=0)=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);s._offset=offset;s.start(ctx.currentTime+.01,offset);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const run=()=>{if(doorVoice.buffer){go(doorVoice.buffer);return;}const p=prepareDoorVoice();if(p)p.then(()=>{if(!doorVoice.buffer||storyImpact!==impact||!storyAnimating)return;const speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,off=(ctx.currentTime-t0)*speed;if(off<doorVoice.buffer.duration-.4)go(doorVoice.buffer,off);});};
 if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
const positionStoryEffectsBeforeDoor=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeDoor.apply(this,arguments);try{
 if(!doorVoice.buffer&&document.querySelector('.story-battle .door-skill'))prepareDoorVoice();
 if(storyAnimating&&storyImpact?.action==='door'&&!doorPlayed.has(storyImpact)){doorPlayed.add(storyImpact);if(state.sound)playDoorVoice();}
}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"door.js");}
/* almighty.js */
globalThis.__yuroSkip=0;
let almightyVoice,almightyPlayed;
if(!globalThis.__yuroSkip)try{almightyVoice={file:'assets/yhwach-almighty-v1.mp3',buffer:null,loading:null,missing:false};
almightyPlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"almighty.js");}
function prepareAlmightyVoice(){if(almightyVoice.missing||almightyVoice.buffer||almightyVoice.loading)return almightyVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;
 almightyVoice.loading=fetch(almightyVoice.file).then(r=>{if(!r.ok){almightyVoice.missing=true;throw Error('almighty audio');}return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>almightyVoice.buffer=b).catch(()=>{almightyVoice.loading=null;});return almightyVoice.loading;}
function playAlmightyVoice(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;const t0=ctx.currentTime,impact=storyImpact;
 const go=(buf,offset=0)=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);s._offset=offset;s.start(ctx.currentTime+.01,offset);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const run=()=>{if(almightyVoice.buffer){go(almightyVoice.buffer);return;}const p=prepareAlmightyVoice();if(p)p.then(()=>{if(!almightyVoice.buffer||storyImpact!==impact||!storyAnimating)return;const speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,off=(ctx.currentTime-t0)*speed;if(off<almightyVoice.buffer.duration-.5)go(almightyVoice.buffer,off);});};
 if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
let ALMIGHTY_W,ALMIGHTY_H,ALMIGHTY_CARD;
if(!globalThis.__yuroSkip)try{ALMIGHTY_W=300;
ALMIGHTY_H=360;
ALMIGHTY_CARD={x0:responsiveX0(),x1:300-responsiveX0(),y0:125,y1:327};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"almighty.js");}
function responsiveX0(){return 300*.34/1.68;}
function almightyRng(seed){let s=seed;return ()=>{s=(s*16807)%2147483647;return s/2147483647;};}
let almightyMassCache='';
function almightyMassSVG(){if(almightyMassCache)return almightyMassCache;const rnd=almightyRng(19),blobs=[];
 const inside=(x,y)=>Math.abs((x-150)/146)**2.4+Math.abs((y-200)/196)**(y<200?3.2:2)<=1;
 for(let n=0;n<900&&blobs.length<95;n++){const x=rnd()*ALMIGHTY_W,y=rnd()*ALMIGHTY_H,r=14+rnd()*26;if(!inside(x,y))continue;blobs.push([x,y,r]);}
 const circ=blobs.map(([x,y,r])=>`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}"/>`).join('');
 const rims=blobs.filter((b,i)=>i%2===0).map(([x,y,r])=>`<path d="M${(x-r*.7).toFixed(0)} ${(y-r*.55).toFixed(0)} A${r.toFixed(0)} ${r.toFixed(0)} 0 0 1 ${(x+r*.6).toFixed(0)} ${(y-r*.6).toFixed(0)}"/>`).join('');
 return almightyMassCache=`<svg class="aa-mass" viewBox="0 0 ${ALMIGHTY_W} ${ALMIGHTY_H}" preserveAspectRatio="none"><defs><filter id="aaGlow" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feGaussianBlur in="d" stdDeviation="5" result="b"/><feFlood flood-color="#9a1428"/><feComposite in2="b" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#aaGlow)"><path d="M18 360 C8 250 10 120 40 60 C70 14 230 14 260 60 C290 120 292 250 282 360Z" fill="#050103"/><g fill="#070205" stroke="#2a0710" stroke-width="2">${circ}</g></g><g fill="none" stroke="#5a1220" stroke-width="2.2" stroke-linecap="round" opacity=".85">${rims}</g></svg>`;}
let ALMIGHTY_EYES;
if(!globalThis.__yuroSkip)try{ALMIGHTY_EYES=(()=>{const rnd=almightyRng(7),out=[],cx=150,cy=205;let k=0;
 const big=[[104,60,54,-14],[196,58,56,14],[150,34,40,0],[56,110,40,-24],[244,108,42,24],[150,92,30,0]];for(const [x,y,w,rt] of big)out.push([x,y,w,rt,k++]);
 for(let n=0;n<600&&out.length<20;n++){const x=rnd()*ALMIGHTY_W,y=rnd()*ALMIGHTY_H;if(Math.abs((x-150)/136)**2.4+Math.abs((y-200)/186)**(y<200?3.2:2)>1)continue;const c=ALMIGHTY_CARD;if(x>c.x0-6&&x<c.x1+6&&y>c.y0-10)continue;if(out.some(e=>Math.hypot(e[0]-x,e[1]-y)<e[2]*.9))continue;out.push([x,y,18+rnd()*20,(rnd()-.5)*50,k++]);}
 return out.map(([x,y,w,rt,i])=>[6+x/ALMIGHTY_W*88,5+y/ALMIGHTY_H*90,w/ALMIGHTY_W*100,rt,i]);})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"almighty.js");}
const ALMIGHTY_EYE='<svg viewBox="0 0 40 56"><path d="M20 3 C35 15 37 36 20 53 C3 36 5 15 20 3Z" fill="#ead2d8" stroke="#0a0204" stroke-width="3.4"/><path d="M20 3 C35 15 37 36 20 53" fill="none" stroke="#b6909a" stroke-width="4" opacity=".55"/><ellipse cx="20" cy="29" rx="5.6" ry="9.6" fill="#5a0612" stroke="#1a0206" stroke-width="1.4"/><ellipse cx="20" cy="29" rx="2.2" ry="5" fill="#2a0207"/></svg>';
function almightyAuraHTML(live){const eyes=(live?ALMIGHTY_EYES:ALMIGHTY_EYES.slice(0,14)).map(([x,y,w,r,i])=>`<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${w.toFixed(1)}%;--r:${r.toFixed(0)}deg;--k:${i}">${ALMIGHTY_EYE}</i>`).join('');return `<span class="aa-glow"></span><span class="aa-smoke">${'<i></i>'.repeat(11)}</span><span class="aa-eyes">${eyes}</span>`;}
if(!globalThis.__yuroSkip)try{(function(){let q=false;const paint=()=>{q=false;document.querySelectorAll('.story-battle .almighty-aura:empty').forEach(n=>{n.innerHTML=almightyAuraHTML(!!n.closest('.uses-almighty'));});};
 const root=typeof document!=='undefined'&&document.getElementById('viewRoot');if(root)new MutationObserver(()=>{if(!q){q=true;requestAnimationFrame(paint);}}).observe(root,{childList:true,subtree:true});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"almighty.js");}
const positionStoryEffectsBeforeAlmighty=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeAlmighty.apply(this,arguments);try{
 if(!almightyVoice.buffer&&document.querySelector('.story-battle .almighty-skill'))prepareAlmightyVoice();
 if(storyAnimating&&storyImpact?.action==='almighty'&&!almightyPlayed.has(storyImpact)){almightyPlayed.add(storyImpact);if(state.sound)playAlmightyVoice();}
}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"almighty.js");}
/* sun-gl.js */
globalThis.__yuroSkip=0;
const yuroGLLow_sungl=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}},yuroGLScale_sungl=(a,s)=>{const px=a.width*a.height*s*s,cap=120000;return yuroGLLow_sungl()&&px>cap?s*Math.sqrt(cap/px):s;};
const SUN_FRAG=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float T;uniform vec2 C;uniform vec2 G;uniform float W;uniform vec2 K;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
float win(float t,float a,float b,float f){return smoothstep(a,a+f,t)*(1.-smoothstep(b-f,b,t));}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec4 over(vec4 top,vec4 base){return top+base*(1.-top.a);}
/* DA de la flamme de référence : base rouge vif, taches bordeaux, coulées orange, traînées jaunes étirées dans le sens du mouvement, éclats crème, bords rouges dentelés */
vec3 pal(float h,float dk){vec3 c=vec3(.8,.07,.02);c=mix(c,vec3(.38,.01,.02),smoothstep(.56,.74,dk)*(1.-smoothstep(.45,.62,h)));
 c=mix(c,vec3(1.,.34,.04),smoothstep(.44,.52,h));c=mix(c,vec3(1.,.7,.15),smoothstep(.6,.68,h));return mix(c,vec3(1.,.95,.72),smoothstep(.76,.84,h));}
// x : le long du flux ; y : en travers (bord à ±1) ; amp : épaisseur/vie ; cool : refroidissement
vec4 artFire(float x,float y,float t,float amp,float cool){
 vec2 w=vec2(fbm(vec2(x*1.1-t*.7,y*1.8)),fbm(vec2(x*1.1+3.7,y*1.8+t*.6)));float body=max(0.,1.-y*y);float core=body*amp;if(core<=.001)return vec4(0.);
 float n=fbm(vec2(x*2.3-t*1.7+w.x*1.6,y*4.6+w.y*2.2));float D=core+(n-.5)*1.15*smoothstep(0.,.35,core);
 float glow=smoothstep(-.15,.2,D)*.22;if(D<.12)return vec4(vec3(1.,.22,.04)*glow,glow*.55);
 float st=fbm(vec2(x*2.1-t*2.3+w.y*1.4,y*5.2+w.x*2.4));float dk=fbm(vec2(x*2.6-t*1.3+w.x,y*3.8+4.));
 float h=st*.82+body*.28*min(amp,1.2)+(D-.2)*.22-cool*.55;vec3 col=pal(h,dk);
 float rim=1.-smoothstep(.13,.27,D);col=mix(col,vec3(.98,.16,.03),rim*.75);float a=smoothstep(.12,.17,D);
 return over(vec4(col*a,a),vec4(vec3(1.,.22,.04)*glow,glow*.55));}
/* flammèche en goutte : cœur jaune, bord rouge */
vec4 fleck(vec2 f,float sz,float cool){vec2 q=f/sz;q.y+=.25;float d=length(vec2(q.x*(1.+max(q.y,0.)*1.4),q.y*.75));if(d>1.)return vec4(0.);vec3 c=pal(1.-d*.85-cool*.5,0.);float a=smoothstep(1.,.85,d);return vec4(c*a,a);}
void main(){
 vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.),g=(G-.5)*vec2(asp,1.);vec2 kk=max(K,vec2(.04,.06));
 float RR=max(.17,W*asp*1.55);vec4 o=vec4(0.);
 {float v=win(T,.0,3.3,.3);o=vec4(vec3(.09,.02,.0),1.)*(.28*v);}
 // 1) garde : un anneau de feu tourne autour de Yoriichi puis se resserre
 float w1=win(T,0.,.66,.12);if(w1>0.){vec2 d=(p-c)*vec2(1.,.82);float r=length(d),an=atan(d.y,d.x);float gr=smoothstep(0.,.28,T),sh=1.-smoothstep(.46,.64,T);float Rc=kk.y*1.15*mix(.75,1.,gr)*mix(.5,1.,sh);
  float spin=an-T*9.;float arc=.5+.5*cos(spin);float y=(r-Rc)/(Rc*(.16+.14*arc))+sin(an*3.+T*6.)*.25;o=over(artFire(an*2.4-T*9.,y,T,max(0.,arc*1.5-.2)*gr*sh,0.)*w1,o);}
 // 2) charge : sillage de feu entre sa place et la cible
 float w2=win(T,.58,1.,.07);if(w2>0.){float k=smoothstep(.6,.82,T);vec2 h=mix(c,g,k);vec2 sd=h-c;float L=max(length(sd),1e-3);vec2 dir=sd/L,nr=vec2(-dir.y,dir.x);vec2 d=p-c;float al=dot(d,dir),ac=dot(d,nr);
  float u=clamp(al/L,0.,1.);float on=smoothstep(-.01,.03,al)*smoothstep(L+.02,L-.01,al);float wid=.008+.03*u;o=over(artFire(al*9.,ac/wid,T,(.35+.8*u)*on*(1.-smoothstep(.8,1.,T)),smoothstep(.85,1.,T))*w2,o);}
 // 3) l'entaille : croissant de feu sur la cible + trait dentelé
 float te=T-.84;
 if(te>0.&&te<1.15){vec2 d=rot(.35)*(p-g-vec2(RR*.12,-RR*.32));float r=length(d),an=atan(d.y,d.x);
  float a0=-1.75,a1=2.2;float sweep=smoothstep(0.,.12,te)*1.08;float u=(an-a0)/(a1-a0);float head=smoothstep(sweep,sweep-.07,u)*step(0.,u);
  float taper=pow(sin(3.1416*clamp(u,0.,1.)),.7)*(.8+.45*smoothstep(.25,0.,abs(u-.35)));float th=RR*.34*taper+.004;
  float y=(r-RR)/th+sin(an*2.6+te*4.)*.28;float life=1.3*(1.-smoothstep(.28,1.05,te));float cool=smoothstep(.15,.7,te);
  vec4 k=artFire(an*3.2-te*6.,y,T,(life+.15)*head*taper,cool);float hot=exp(-pow((u-sweep+.03)/.05,2.))*(1.-smoothstep(.1,.2,te));k.rgb+=vec3(1.,.8,.45)*hot*k.a*.6;o=over(k,o);
  // traînées de feu qui débordent du croissant vers l'extérieur
  float y2=(r-RR*1.18)/(th*.55);o=over(artFire(an*5.-te*9.+7.,y2,T+3.,(life*.75)*head*taper*step(.3,u),cool+.1)*.9,o);
  vec2 q=rot(.75)*(p-g+vec2(RR*.45,-RR*.05));float L=RR*2.4;float al=q.x/L;float grow=smoothstep(0.,.08,te);
  if(abs(al)<grow){float hh=hash(vec2(floor(q.x*70.),5.));float spk=.007+.034*hh*hh*max(0.,1.-abs(fract(q.x*70.)-.5)*2.);float sw=spk*(1.-abs(al))*mix(1.,.3,smoothstep(.1,.4,te));float sf=1.-abs(q.y)/sw;
   float hs=step(smoothstep(.2,.55,te),noise(vec2(q.x*60.,te*6.)));float sa=smoothstep(0.,.15,sf)*hs*(1.-smoothstep(.45,.7,te));o=over(vec4(pal(.55+sf*.4-smoothstep(.05,.35,te)*.4,0.)*sa,sa),o);}
  float fl=exp(-te*14.)*exp(-length(p-g)*7.)*smoothstep(0.,.02,te);o=over(vec4(vec3(1.,.93,.7)*fl,fl*.9),o);}
 // 4) flammèches qui se détachent
 float w4=win(T,.95,2.4,.15);if(w4>0.){float tf=T-.95;vec2 q=(p-g)/RR+vec2(0.,tf*tf*.5);float an=atan(q.y,q.x);vec2 cell=vec2(an*4.5,length(q)*4.-tf*1.3);vec2 id=floor(cell);vec2 f=fract(cell)-.5;float h=hash(id);
  if(h>.86&&length(q)<1.7)o=over(fleck(f+vec2(sin(tf*4.+h*20.)*.12,0.),.2+.12*h,tf*.5)*w4,o);}
 // 6) impact : onde de chaleur, gerbe d'étincelles projetées, éclat solaire bref
 {float ti=T-.86;if(ti>0.&&ti<.9){vec2 d=p-g;float r=length(d),an=atan(d.y,d.x);
  float ring=exp(-pow((r-ti*RR*2.6)/(.006+ti*.03),2.))*(1.-smoothstep(.1,.6,ti));o=over(vec4(vec3(1.,.72,.3)*ring,ring*.8),o);
  float sun=exp(-ti*9.)*pow(max(0.,cos(an*4.+.4)),30.)*exp(-r/(RR*1.4));o=over(vec4(vec3(1.,.9,.6)*sun,sun*.8),o);
  vec2 cell=vec2(an*6.,r*14.-ti*16.);vec2 id=floor(cell),f=fract(cell)-.5;float h=hash(id);float sp=step(.86,h)*smoothstep(.13,.0,length(f*vec2(1.,.3)))*(1.-smoothstep(.2,.8,ti))*step(r,RR*2.2);o=over(vec4(mix(vec3(1.,.5,.1),vec3(1.,.95,.7),h)*sp,sp),o);}}
 gl_FragColor=o;}`;
let sunGL;
if(!globalThis.__yuroSkip)try{sunGL={canvas:null,gl:null,loc:null,failed:false,started:new WeakMap(),raf:0};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"sun-gl.js");}
function sunStartGL(){if(sunGL.gl||sunGL.failed||sunGL.pend)return;try{const cv=document.createElement('canvas');cv.className='sn-canvas';const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});if(!gl)throw Error('no webgl');gl.getExtension('KHR_parallel_shader_compile');
  const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;};const fs=sh(gl.FRAGMENT_SHADER,SUN_FRAG);const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'));gl.attachShader(pr,fs);gl.linkProgram(pr);sunGL.pend={cv,gl,pr,fs};}catch(e){sunGL.failed=true;}}
function sunPrime(tries=0){const pd=sunGL.pend;if(sunGL.primed||sunGL.failed)return;if(pd){const ext=pd.gl.getExtension('KHR_parallel_shader_compile');if(ext&&!pd.gl.getProgramParameter(pd.pr,ext.COMPLETION_STATUS_KHR)&&tries<60){setTimeout(()=>sunPrime(tries+1),250);return;}}
 const go=()=>{if(storyAnimating){setTimeout(go,400);return;}try{const gl=sunInitGL();if(!gl||sunGL.canvas.isConnected)return;sunGL.canvas.width=sunGL.canvas.height=1;gl.viewport(0,0,1,1);gl.uniform2f(sunGL.loc.R,1,1);gl.uniform1f(sunGL.loc.T,1.5);gl.drawArrays(gl.TRIANGLES,0,3);sunGL.primed=true;}catch{}};
 if(typeof requestIdleCallback==='function')requestIdleCallback(go,{timeout:2500});else setTimeout(go,300);}
function sunInitGL(){if(sunGL.gl||sunGL.failed)return sunGL.gl;if(!sunGL.pend)sunStartGL();const pd=sunGL.pend;if(!pd)return null;delete sunGL.pend;try{const {cv,gl,pr,fs}=pd;if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getShaderInfoLog(fs)||gl.getProgramInfoLog(pr));gl.useProgram(pr);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const v=gl.getAttribLocation(pr,'v');gl.enableVertexAttribArray(v);gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();sunGL.failed=true;sunGL.gl=null;});
  Object.assign(sunGL,{canvas:cv,gl,loc:{K:gl.getUniformLocation(pr,'K'),R:gl.getUniformLocation(pr,'R'),T:gl.getUniformLocation(pr,'T'),C:gl.getUniformLocation(pr,'C'),G:gl.getUniformLocation(pr,'G'),W:gl.getUniformLocation(pr,'W')}});}catch(e){sunGL.failed=true;sunGL.err=String(e);}return sunGL.gl;}
function sunStageHTML(){return '<div class="sn-stage" aria-hidden="true"></div>';}
let sunVoice,sunPlayed;
if(!globalThis.__yuroSkip)try{sunVoice={file:'assets/yoriichi-sun-v4.mp3',buffer:null,loading:null,missing:false};
sunPlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"sun-gl.js");}
function prepareSunVoice(){if(sunVoice.missing||sunVoice.buffer||sunVoice.loading)return sunVoice.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;
 sunVoice.loading=fetch(sunVoice.file).then(r=>{if(!r.ok){sunVoice.missing=true;throw Error('sun audio');}return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>sunVoice.buffer=b).catch(()=>{sunVoice.loading=null;});return sunVoice.loading;}
function playSunVoice(){const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.createBufferSource||!state.sound||document.hidden)return;const t0=ctx.currentTime,impact=storyImpact;
 const go=(buf,offset=0)=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);s._offset=offset;s.start(ctx.currentTime+.01,offset);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const run=()=>{if(sunVoice.buffer){go(sunVoice.buffer);return;}const p=prepareSunVoice();if(p)p.then(()=>{if(!sunVoice.buffer||storyImpact!==impact||!storyAnimating)return;const speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,off=(ctx.currentTime-t0)*speed;if(off<sunVoice.buffer.duration-.4)go(sunVoice.buffer,off);});};
 if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
const positionStoryEffectsBeforeSun=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeSun.apply(this,arguments);try{
 if(document.querySelector('.story-battle .sun-skill')){if(!sunVoice.buffer)prepareSunVoice();if(!sunGL.gl&&!sunGL.failed&&!sunGL.pend){const warm=()=>{sunStartGL();sunPrime();};if(typeof requestIdleCallback==='function')requestIdleCallback(warm,{timeout:2000});else setTimeout(warm,400);}}
 if(storyAnimating&&storyImpact?.action==='sun'){const arena=document.querySelector('.story-battle .story-arena'),stage=arena?.querySelector('.sn-stage'),fighter=arena?.querySelector('.story-fighter.uses-sun'),caster=fighter?.querySelector(':scope>button');
  if(arena&&stage&&caster&&!stage.dataset.placed){stage.dataset.placed='1';const a=arena.getBoundingClientRect(),c=caster.getBoundingClientRect(),hit=[...arena.querySelectorAll('.story-fighter.sun-hit>button')],foes=hit.length?hit:[...arena.querySelectorAll('.story-fighter[data-fighter-side=enemy]>button')];
   const rs=foes.map(f=>f.getBoundingClientRect()),gx=rs.length?rs.reduce((n,x)=>n+x.left+x.width/2,0)/rs.length:a.left+a.width/2,gy=rs.length?rs.reduce((n,x)=>n+x.top+x.height/2,0)/rs.length:a.top+a.height*.25,xs=rs.map(x=>x.left+x.width/2),spread=rs.length?(Math.max(...xs)-Math.min(...xs))/2+Math.max(...rs.map(x=>x.width))*.55:a.width*.2;
   const cx=c.left+c.width/2,cy=c.top+c.height/2;fighter.style.setProperty('--sdx',(gx+(rs[0]?.width||80)*.75-cx).toFixed(0)+'px');fighter.style.setProperty('--sdy',(gy+(rs[0]?.height||100)*.8-cy).toFixed(0)+'px');
   const gl=sunInitGL();if(gl){const cv=sunGL.canvas,scale=yuroGLScale_sungl(a,Math.min(1,760/a.width)*Math.min(window.devicePixelRatio||1,1.25)),W=Math.max(2,Math.round(a.width*scale)),H=Math.max(2,Math.round(a.height*scale));cv.width=W;cv.height=H;gl.viewport(0,0,W,H);stage.append(cv);
    if(!sunGL.started.has(storyImpact))sunGL.started.set(storyImpact,performance.now());const t0=sunGL.started.get(storyImpact),speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,
     u=[(cx-a.left)/a.width,1-(cy-a.top)/a.height,(gx-a.left)/a.width,1-(gy-a.top)/a.height,spread/a.width,(rs[0]?.width||a.width*.15)/2/a.height,(rs[0]?.height||a.height*.3)/2/a.height];cancelAnimationFrame(sunGL.raf);
    const _low=yuroGLLow_sungl();let _sk=true;const frame=now=>{if(!cv.isConnected||sunGL.failed)return; if(_low&&(_sk=!_sk)){sunGL.raf=requestAnimationFrame(frame);return;}const t=(now-t0)/1000*speed;gl.uniform2f(sunGL.loc.R,W,H);gl.uniform1f(sunGL.loc.T,t);gl.uniform2f(sunGL.loc.C,u[0],u[1]);gl.uniform2f(sunGL.loc.G,u[2],u[3]);gl.uniform1f(sunGL.loc.W,u[4]);gl.uniform2f(sunGL.loc.K,u[5],u[6]);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);if(t<3.45)sunGL.raf=requestAnimationFrame(frame);else gl.clear(gl.COLOR_BUFFER_BIT);};sunGL.raf=requestAnimationFrame(frame);}}
  if(!sunPlayed.has(storyImpact)){sunPlayed.add(storyImpact);if(state.sound)playSunVoice();}}
}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"sun-gl.js");}
/* transform-fx.js */
globalThis.__yuroSkip=0;
let transformVoices,transformPlayed;
if(!globalThis.__yuroSkip)try{transformVoices={tornado:{file:'assets/axel-tornado.mp3',skill:'.tornado-skill'},dslash:{file:'assets/yami-dimension-slash.mp3',skill:'.dslash-skill'},blackhole:{file:'assets/frieren-black-hole.mp3',skill:'.blackhole-skill'},bhreflect:{file:'assets/frieren-zoltraak.mp3',skill:'.has-blackhole'},swap:{file:'assets/ayanokoji-swap.mp3',skill:'.swap-skill'},zanka:{file:'assets/yamamoto-zanka-v2.mp3',skill:'.zanka-skill'},slime:{file:'assets/rimuru-slime.mp3',skill:'.slime-skill'},hunt:{file:'assets/chrollo-hunt-v2.mp3',skill:'.hunt-skill'},xebec:{file:'assets/xebec-haki-v2.mp3',skill:'.xebec-skill'},berserk:{file:'assets/guts-berserker-v2.mp3',skill:'.berserk-skill'},overlord:{file:'assets/ainz-overlord.mp3',skill:'.overlord-skill'},neant:{file:'assets/zeno-neant.mp3',skill:'.neant-skill'},domination:{file:'assets/makima-domination-v3.mp3',skill:'.domination-skill'},arsenal:{file:'assets/toji-arsenal-v5.mp3',skill:'.arsenal-skill'},mugetsu:{file:'assets/ichigo-mugetsu.mp3',skill:'.mugetsu-skill'},future:{file:'assets/shinra-future.mp3',skill:'.future-skill'},mui:{file:'assets/goku-mui-v4.mp3',skill:'.mui-skill'},alter:{file:'assets/afo-alter-v3.mp3',skill:'.alter-skill'},darkblade:{file:'assets/mihawk-darkblade-v3.mp3',skill:'.blade-skill'},armor:{file:'assets/escanor-armor-v2.mp3',skill:'.armor-skill'},vampiric:{file:'assets/alucard-vampiric-v1.mp3',skill:'.vampiric-skill'},titan:{file:'assets/eren-titan-v1.mp3',skill:'.titan-skill'}};
transformPlayed=new WeakSet();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"transform-fx.js");}
function prepareTransformVoice(key){const v=transformVoices[key];if(!v||v.missing||v.buffer||v.loading)return v?.loading;const ctx=typeof gameAudio==='function'?gameAudio():null;if(!ctx?.decodeAudioData)return null;
 v.loading=fetch(v.file).then(r=>{if(!r.ok){v.missing=true;throw Error('audio');}return r.arrayBuffer();}).then(d=>ctx.decodeAudioData(d)).then(b=>v.buffer=b).catch(()=>{v.loading=null;});return v.loading;}
function playTransformVoice(key){const v=transformVoices[key],ctx=typeof gameAudio==='function'?gameAudio():null;if(!v||!ctx?.createBufferSource||!state.sound||document.hidden)return;const t0=ctx.currentTime,impact=storyImpact;
 const go=(buf,offset=0)=>{try{const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.connect(g);g.connect(ctx.destination);s._offset=offset;s.start(ctx.currentTime+.01,offset);s.onended=()=>{try{s.disconnect();g.disconnect();}catch{}};if(typeof trackTechniqueAudio==='function')trackTechniqueAudio(s,g);}catch{}};
 const run=()=>{if(v.buffer){go(v.buffer);return;}const p=prepareTransformVoice(key);if(p)p.then(()=>{if(!v.buffer||storyImpact!==impact||!storyAnimating)return;const speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,off=(ctx.currentTime-t0)*speed;if(off<v.buffer.duration-.4)go(v.buffer,off);});};
 if(ctx.state==='suspended')ctx.resume().then(run).catch(()=>{});else run();}
let transformRecent;
if(!globalThis.__yuroSkip)try{transformRecent=new Map();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"transform-fx.js");}
const positionStoryEffectsBeforeTransform=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeTransform.apply(this,arguments);try{
 for(const k in transformVoices){if(!transformVoices[k].buffer&&document.querySelector('.story-battle '+transformVoices[k].skill))prepareTransformVoice(k);}
 const a=storyImpact?.action; const tk=a+':'+(storyImpact?.player??'')+':'+(storyImpact?.enemy??'')+':'+(storyImpact?.damage??'');if(storyAnimating&&transformVoices[a]&&!transformPlayed.has(storyImpact)&&!(transformRecent.has(tk)&&Date.now()-transformRecent.get(tk)<5000)){transformPlayed.add(storyImpact);transformRecent.set(tk,Date.now());if(transformRecent.size>40)transformRecent.delete(transformRecent.keys().next().value);if(state.sound)playTransformVoice(a);}
}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"transform-fx.js");}
/* transform-gl.js */
globalThis.__yuroSkip=0;
const yuroGLLow_transformgl=()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=760;}catch{return false;}},yuroGLScale_transformgl=(a,s,cap=120000)=>{const px=a.width*a.height*s*s;return yuroGLLow_transformgl()&&px>cap?s*Math.sqrt(cap/px):s;};
const TF_HEAD=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float T;uniform vec2 C;uniform vec2 K;uniform vec2 S0;uniform vec2 S1;uniform vec2 S2;uniform float N;uniform float L;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
float win(float t,float a,float b,float f){return smoothstep(a,a+f,t)*(1.-smoothstep(b-f,b,t));}
vec4 over(vec4 top,vec4 base){return top+base*(1.-top.a);}
`;
const VAMP_FRAG=TF_HEAD+`
vec2 bz(vec2 a,vec2 b,vec2 c,float t){float u=1.-t;return u*u*a+2.*u*t*b+t*t*c;}
vec3 rib(vec2 p,vec2 a,vec2 c,float sd){vec2 m=(a+c)*.5+vec2((sd-.5)*.7,.08+.3*sd);float best=1e9,bt=0.,side=1.;vec2 pr=a;
 for(int i=1;i<=12;i++){float t=float(i)/12.;vec2 q=bz(a,m,c,t)+vec2(sin(t*8.+T*5.+sd*11.),cos(t*6.-T*4.+sd*7.)*.4)*.022*sin(t*3.1416);vec2 e=q-pr;float h=clamp(dot(p-pr,e)/max(dot(e,e),1e-6),0.,1.);vec2 d=p-pr-e*h;float dd=length(d);if(dd<best){best=dd;bt=(float(i-1)+h)/12.;side=sign(e.x*d.y-e.y*d.x);}pr=q;}
 return vec3(best*side,bt,0.);}
vec4 blood(vec3 r,float T,float sd){float head=smoothstep(.42,1.35,T+sd*.12),tail=smoothstep(1.55,2.45,T+sd*.1);float bt=r.y;
 if(bt>head||bt<tail)return vec4(0.);float bol=smoothstep(.7,1.,sin(bt*16.-T*19.+sd*9.));float pulse=.9+.12*sin(bt*22.-T*12.+sd*6.)+.35*bol;float taper=smoothstep(0.,.07,head-bt)*smoothstep(0.,.05,bt-tail);
 float w=mix(.016,.007,bt)*pulse*mix(.3,1.,taper)+.0015;float x=r.x/w;if(abs(x)>1.)return vec4(0.);
 float z=sqrt(1.-x*x);vec3 col=mix(vec3(.12,0.,.01),vec3(.62,.0,.03),z);col=mix(col,vec3(.9,.06,.08),z*z*z*(.5+.5*bol));
 col+=vec3(1.,.8,.8)*pow(clamp(1.-abs(x+.42)*5.,0.,1.),2.)*(.65+.35*bol);col+=vec3(.6,.1,.1)*pow(clamp(1.-abs(x-.6)*6.,0.,1.),2.)*.3;
 float a=smoothstep(1.,.75,abs(x));return vec4(col*a,a);}
vec4 splash(vec2 p,vec2 s,float T,float sd){float te=T-.32-sd*.08;if(te<0.||te>1.)return vec4(0.);vec4 o=vec4(0.);vec2 d=p-s;
 for(int i=0;i<9;i++){float fi=float(i);float an=1.0+fi*.27+hash(vec2(fi,sd))*.5-.25;float sp=.25+hash(vec2(sd,fi))*.35;vec2 q=s+vec2(cos(an),sin(an))*sp*te*vec2(1.6,1.)-vec2(0.,1.1*te*te);
  float rr=.011*(1.-te*.7)*(.6+hash(vec2(fi+3.,sd)));float k=length(p-q)/rr;if(k<1.){float z=sqrt(1.-k*k);vec3 c=mix(vec3(.2,0.,.01),vec3(.8,.03,.05),z)+vec3(1.,.6,.6)*pow(max(0.,1.-length((p-q)/rr+vec2(.35,-.35))*1.6),3.);float a=smoothstep(1.,.8,k);o=over(vec4(c*a,a),o);}}
 float mist=fbm(d*14.+vec2(0.,te*2.))*1.3-length(d*vec2(1.,1.3))*(9.-te*5.);float ma=clamp(mist,0.,1.)*(1.-smoothstep(.3,1.,te))*.8;o=over(o,vec4(vec3(.35,0.,.02)*ma,ma));return o;}
/* chauve-souris : corps + ailes festonnées qui battent */
float bat(vec2 q,float flap){float ax=abs(q.x);if(ax>1.)return 0.;float body=step(length(q*vec2(3.2,1.6)),.42);float top=.12+ax*flap*.55-ax*ax*.15;float bot=top-.42*(1.-ax)-.1+.09*abs(sin(ax*9.42));
 float wing=step(bot,q.y)*step(q.y,top)*step(.08,ax);float ears=step(abs(abs(q.x)-.07),.03)*step(.18,q.y)*step(q.y,.32);return max(max(body,wing),ears);}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.);vec4 o=vec4(0.);
 float dk=win(T,0.,3.4,.35);float rc=length((p-c)*vec2(1.,.8));
 o=vec4(vec3(.05,0.,.01),1.)*(.5*dk)+vec4(vec3(.5,0.,.04),1.)*(.28*dk*exp(-rc*3.));o.a=min(o.a,1.);
 // vignette pourpre
 float vg=smoothstep(.35,1.05,length(uv-.5)*1.5)*dk;o=over(vec4(vec3(.12,0.,.02)*vg,vg*.6),o);
 // lune de sang au-dessus de l'arène
 {vec2 mc=vec2(asp*.32,.3);float r=length(p-mc),mr=.11;float disk=smoothstep(mr,mr-.004,r);float cr=fbm((p-mc)*28.)*.5+fbm((p-mc)*9.)*.5;vec3 mcol=mix(vec3(.55,.03,.05),vec3(.95,.2,.15),cr)*(1.-.35*smoothstep(.0,mr,length(p-mc-vec2(-.03,.03))));
  float halo=exp(-max(r-mr,0.)*18.)*.35*(1.-disk);float ma=(disk*.85+halo)*dk;o=over(vec4(mix(vec3(.8,.08,.06),mcol,disk)*ma,ma),o);}
 // tourbillon de sang autour d'Alucard
 float sw=win(T,.9,2.75,.3);if(sw>0.){vec2 d=(p-c)*vec2(1.,1.25);float r=length(d),an=atan(d.y,d.x);float rr=mix(.2,.06,smoothstep(1.,2.6,T));
  float spi=fbm(vec2(an*2.+log(r+.01)*5.-T*7.,r*8.));float band=exp(-pow((r-rr)/(.05+.03*spi),2.));float a=clamp(band*(spi*1.6-.25),0.,1.)*sw*.85;o=over(vec4(mix(vec3(.25,0.,.02),vec3(.85,.05,.08),spi)*a,a),o);}
 vec2 ss[3];ss[0]=(S0-.5)*vec2(asp,1.);ss[1]=(S1-.5)*vec2(asp,1.);ss[2]=(S2-.5)*vec2(asp,1.);
 for(int i=0;i<3;i++){if(float(i)>=N)break;float sd=float(i)/3.+.15;o=over(splash(p,ss[i],T,sd),o);
  for(int j=0;j<3;j++){float s2=sd+float(j)*.37;vec2 off=vec2((float(j)-1.)*.028,0.);o=over(blood(rib(p,ss[i]+off,c+vec2((float(j)-1.)*.012,K.y*.3),fract(s2*1.7)),T,fract(s2*2.3)),o);}}
 // nuée de chauves-souris qui jaillit d'Alucard quand il a bu
 float bw=win(T,2.25,3.4,.15);if(bw>0.){for(int i=0;i<12;i++){float fi=float(i);float t0=2.25+fi*.04;float tt=T-t0;if(tt<0.)continue;float an=fi*2.4+.3;vec2 dir=vec2(cos(an),sin(an)*.7+.35);
  vec2 bp=c+dir*tt*(.55+.3*hash(vec2(fi,1.)))+vec2(sin(tt*9.+fi)*.02,cos(tt*7.+fi)*.015);float sz=.05+.035*hash(vec2(fi,2.));vec2 q=(p-bp)/sz;q.x*=sign(dir.x+.001);
  float b=bat(q,sin(tt*28.+fi*3.));if(b>0.){float fa=bw*(1.-smoothstep(.7,1.1,tt));o=over(vec4(vec3(.05,0.,.01),1.)*fa,o);}else{float g=bat(q*.86,sin(tt*28.+fi*3.));o=over(vec4(vec3(.9,.05,.08),1.)*g*.55*bw*(1.-smoothstep(.7,1.1,tt)),o);}}}
 // absorption : pulsation rouge + anneau
 float te=T-2.35;if(te>0.&&te<1.){float ring=exp(-pow((rc-.04-te*.32)/(.006+te*.014),2.))*(1.-te);float fl=exp(-te*6.)*exp(-rc*6.);o=over(vec4(vec3(1.,.2,.25)*ring,ring*.7),o);o=over(vec4(vec3(1.,.25,.25)*fl,fl*.8),o);}
 gl_FragColor=o;}`;
const TITAN_FRAG=TF_HEAD+`
vec3 fire(float x){x=clamp(x,0.,1.);vec3 c=mix(vec3(.25,.04,0.),vec3(.9,.25,.02),smoothstep(0.,.3,x));c=mix(c,vec3(1.,.6,.12),smoothstep(.25,.6,x));c=mix(c,vec3(1.,.88,.5),smoothstep(.55,.85,x));return mix(c,vec3(1.,.99,.94),smoothstep(.85,1.,x));}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.);vec4 o=vec4(0.);
 float dk=win(T,0.,4.8,.3);o=vec4(vec3(.01,.02,.02),1.)*(.45*dk);
 // nuages d'orage en haut, éclairés par la foudre
 float cw=win(T,0.,2.6,.35);if(cw>0.){vec2 q=(p-vec2(c.x,.62))*vec2(1.,1.8);float r=length(q),an=atan(q.y,q.x);float n=fbm(vec2(an*1.5-T*.6,r*3.-T*.4)+fbm(q*3.+T*.3));
  float d=clamp(n*1.7-.55+smoothstep(.0,.45,uv.y-.45)*.6,0.,1.)*smoothstep(.35,.7,uv.y);vec3 col=mix(vec3(.04,.05,.06),vec3(.16,.16,.18),n)+vec3(1.,.82,.45)*L*pow(n,2.)*1.4;o=over(vec4(col*d,d)*cw,o);}
 o.rgb+=vec3(1.,.85,.5)*L*.12*dk;
 // explosion : flash de feu au cœur puis vapeur en volutes qui s'élève et s'éclaircit
 float te=T-.48;if(te>0.&&te<3.6){float Rr=.06+.36*(1.-exp(-te*3.2));vec2 cc=c+vec2(0.,.08*te+.03);vec2 q=(p-cc)/Rr;q.y*=.85;
  vec2 w=vec2(fbm(q*1.3+vec2(te*.35,0.)),fbm(q*1.3+vec2(5.,-te*.35)));vec2 qq=q*1.5+w*.9+vec2(0.,-te*.7);
  float n=fbm(qq);float bl=1.-abs(noise(qq*2.3)*2.-1.);float rq=length(q);
  float dens=n*1.45+bl*.3-rq*.95+.12;float a=smoothstep(0.,.55,dens)*(1.-smoothstep(1.6,3.6,te))*.9;
  float heat=clamp(1.25-te*2.4-rq*.7+n*.55,0.,1.);float glow=exp(-rq*rq*2.5)*smoothstep(1.4,.2,te)*.75;
  float shade=clamp(.62+n*.55+bl*.18-q.y*.08,0.,1.2);vec3 smoke=mix(vec3(.42,.36,.32),vec3(.93,.91,.88),smoothstep(.25,1.6,te))*shade;
  vec3 col=mix(smoke,fire(heat),smoothstep(.1,.6,heat));col+=vec3(1.,.62,.25)*glow*(1.-heat);
  vec2 kd=abs(p-c)/K;float card=1.-smoothstep(.5,1.2,length(kd*vec2(.85,.75)));a*=1.-card*smoothstep(.6,1.2,te)*.88;
  o=over(vec4(col*a,a),o);
  float emb=smoothstep(.975,1.,noise(q*20.+vec2(te*2.,-te*9.)))*smoothstep(1.8,.4,rq)*win(te,.05,1.8,.3);o=over(vec4(vec3(1.,.72,.3)*emb,emb),o);}
 // ondes de choc : l'éclair puis le rugissement
 float rc=length((p-c)*vec2(1.,1.15));
 for(int i=0;i<4;i++){float t0=i==0?.5:1.75+float(i-1)*.55;float tt=T-t0;if(tt>0.&&tt<1.2){float ring=exp(-pow((rc-tt*(i==0?1.1:.8))/(.006+tt*.018),2.))*(1.-tt/1.2);vec3 rcol=i==0?vec3(1.,.9,.6):vec3(1.,.97,.9);o=over(vec4(rcol*ring,ring)*(i==0?1.:.45),o);}}
 // flash de transformation
 float fl=T>.48?exp(-(T-.48)*6.5):0.;fl=fl*(.55+.45*exp(-rc*2.5));o=over(vec4(vec3(1.,.95,.8)*fl,fl*.92),o);
 gl_FragColor=o;}`;
const ARMOR_FRAG=TF_HEAD+`
uniform float M;uniform float P;
/* feu solaire d'Escanor : même DA que le feu de Yoriichi (coulées étirées, taches sombres, bords dentelés) mais doré */
vec3 spal(float h,float dk){vec3 c=vec3(.86,.22,.02);c=mix(c,vec3(.45,.06,.01),smoothstep(.56,.74,dk)*(1.-smoothstep(.45,.62,h)));
 c=mix(c,vec3(1.,.5,.06),smoothstep(.42,.5,h));c=mix(c,vec3(1.,.8,.25),smoothstep(.58,.66,h));return mix(c,vec3(1.,.98,.85),smoothstep(.74,.82,h));}
vec4 sFire(float x,float y,float t,float amp){float body=max(0.,1.-y*y);float core=body*amp;if(core<=.001)return vec4(0.);
 vec2 w=vec2(fbm(vec2(x*1.1-t*.7,y*1.8)),fbm(vec2(x*1.1+3.7,y*1.8+t*.6)));float n=fbm(vec2(x*2.3-t*1.9+w.x*1.6,y*4.6+w.y*2.2));float D=core+(n-.5)*1.15*smoothstep(0.,.35,core);
 float glow=smoothstep(-.15,.2,D)*.25;if(D<.12)return vec4(vec3(1.,.4,.05)*glow,glow*.55);
 float st=fbm(vec2(x*2.1-t*2.4+w.y*1.4,y*5.2+w.x*2.4));float dk=fbm(vec2(x*2.6-t*1.3+w.x,y*3.8+4.));float h=st*.85+body*.3*min(amp,1.2)+(D-.2)*.24;
 vec3 col=spal(h,dk);float rim=1.-smoothstep(.13,.27,D);col=mix(col,vec3(1.,.35,.04),rim*.7);float a=smoothstep(.12,.17,D);return over(vec4(col*a,a),vec4(vec3(1.,.4,.05)*glow,glow*.55));}
/* flammes qui montent tout autour d'une carte (demi-taille k), sens du flux vers le haut */
vec4 cardFire(vec2 p,vec2 c,vec2 k,float t,float amp){vec2 q=(p-c)/k.y;float rc=.14;vec2 h=vec2(k.x/k.y,1.)-rc;vec2 e=abs(q)-h;float d=length(max(e,0.))+min(max(e.x,e.y),0.)-rc;d+=(fbm(vec2(atan(q.y,q.x)*2.,t*.4))-.5)*.12;if(d<-.02||amp<=0.)return vec4(0.);
 vec2 w=vec2(fbm(q*2.+vec2(0.,-t*1.3)),fbm(q*2.+vec2(5.,-t*1.1)));float n=fbm(vec2(q.x*3.4+w.x*.8,q.y*1.7-t*2.6+w.y*.9));float st=fbm(vec2(q.x*5.+w.y,q.y*2.2-t*3.2));
 float reach=(.08+.26*smoothstep(-1.,1.15,q.y)+.08*smoothstep(.85,1.25,q.y))*amp;float D=n*1.35-d/max(reach,.01)*.75-.12;if(D<.0){float g=smoothstep(-.35,0.,D)*.3*amp;return vec4(vec3(1.,.4,.05)*g,g*.5);}
 float hh=st*.72+D*.5+.06*exp(-d*14.);vec3 col=spal(hh,fbm(q*4.+vec2(0.,-t*2.)));float rim=1.-smoothstep(0.,.12,D);col=mix(col,vec3(1.,.3,.03),rim*.7);float a=smoothstep(0.,.05,D);
 return over(vec4(col*a,a),vec4(vec3(1.,.4,.05)*.3*amp,.15*amp));}
/* aura de flammes qui enveloppe toute la carte : halo doré régulier + langues de feu qui montent, tout autour */
vec4 auraFire(vec2 p,vec2 c,vec2 k,float t,float amp){vec2 q=(p-c)/k.y;float rc=.16;vec2 h=vec2(k.x/k.y,1.)-rc;vec2 e=abs(q)-h;float d=length(max(e,0.))+min(max(e.x,e.y),0.)-rc;if(d<-.04||amp<=0.)return vec4(0.);
 float halo=exp(-max(d,0.)/.22)*.5*amp*(.85+.15*sin(t*7.+q.y*3.));vec4 o=vec4(vec3(1.,.55,.12)*halo,halo*.75);
 vec2 w=vec2(fbm(q*2.2+vec2(0.,-t*1.4)),fbm(q*2.2+vec2(5.,-t*1.2)));float n=fbm(vec2(q.x*4.+w.x,q.y*2.2-t*2.8+w.y));
 float reach=(.17+.13*smoothstep(-1.,1.2,q.y))*amp;float D=n*1.3-max(d,0.)/max(reach,.01)*.6-.16;
 if(D>0.){float hh=.28+n*.32+D*.35+.1*exp(-max(d,0.)*16.);vec3 col=spal(hh,fbm(q*5.-t));float a=smoothstep(0.,.08,D)*.85;col=mix(col,vec3(1.,.4,.05),(1.-smoothstep(0.,.12,D))*.6);o=over(vec4(col*a,a),o);}
 return o;}
/* brasier derrière la carte (silhouette de flammes en capuche, comme l'aura de Yhwach) */
vec4 bigFire(vec2 p,vec2 c,vec2 k,float t,float amp){vec2 q=(p-c)/k.y;float ax=k.x/k.y*1.95;float sh=1.-length(vec2(q.x/ax,(q.y-.3)/(q.y>.3?1.75:1.12)));if(sh<-.5||amp<=0.)return vec4(0.);
 vec2 w=vec2(fbm(q*1.6+vec2(0.,-t*1.2)),fbm(q*1.6+vec2(4.,-t*1.)));float n=fbm(vec2(q.x*2.6+w.x,q.y*1.5-t*2.6+w.y));float D=sh*1.3*amp+(n-.55)*1.1;
 float glow=smoothstep(-.4,.1,D)*.35*amp;vec4 o=vec4(vec3(1.,.45,.08)*glow,glow*.6);if(D<0.)return o;
 float hh=.3+n*.4+D*.45;vec3 col=spal(hh,fbm(q*3.-vec2(0.,t*1.5)));float a=smoothstep(0.,.08,D);col=mix(col,vec3(1.,.32,.04),(1.-smoothstep(0.,.15,D))*.6);return over(vec4(col*a,a),o);}
/* bouclier en écu : or martelé, soleil gravé, liseré de feu */
float shieldIn(vec2 q){float w=q.y>-.1?.78:.78*sqrt(max(0.,1.-pow((q.y+.1)/1.,2.)));return step(abs(q.x),w)*step(q.y,.82-.12*q.x*q.x)*step(-1.08,q.y);}
vec4 shield(vec2 q,float t,float lit){float a=shieldIn(q);if(a<=0.){float rim=shieldIn(q*.86);float g=rim*(.5+.5*fbm(q*5.+vec2(0.,-t*4.)));return vec4(vec3(1.,.45,.06)*g,g*.8);}
 float inner=shieldIn(q*1.18);vec3 gold=mix(vec3(.62,.32,.05),vec3(1.,.82,.36),clamp(.55+q.y*.35-q.x*.25+.2*noise(q*9.),0.,1.));
 float sun=length(q-vec2(0.,.1));float rays=smoothstep(.06,.0,abs(fract(atan(q.y-.1,q.x)*1.91)-.5)-.38)*step(.2,sun)*step(sun,.42);vec3 col=mix(vec3(.75,.38,.05),gold,inner);
 col=mix(col,vec3(1.,.95,.7),smoothstep(.2,.14,sun)+rays*.6);col*=lit;return vec4(col,1.);}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.);vec4 o=vec4(0.);vec2 k=K;
 if(M>1.5){o=shield((p)/vec2(.42,.42),T,1.);gl_FragColor=o;return;}
 if(M>.5){// image de boucle : deux couches décalées d'une période, fondu enchaîné = boucle sans couture
  float L=1.6,t1=P*L,t2=t1-L;vec4 a1=bigFire(p,c,k,t1+10.,.95),a2=bigFire(p,c,k,t2+10.,.95);gl_FragColor=mix(a2,a1,P);return;}
 float dk=win(T,0.,4.85,.4);vec2 kd=abs(p-c)/k;float card=1.-smoothstep(.9,1.05,max(kd.x,kd.y));o=vec4(vec3(.05,.02,0.),1.)*(.55*dk)*(1.-card);
 // rayons de lumière du soleil qui balaient l'arène
 float rise=smoothstep(.1,2.2,T),fall=smoothstep(2.6,3.42,T);vec2 sc=c+vec2(0.,mix(k.y*.4,k.y*2.,rise)*(1.-fall)*(1.-fall));float rs=mix(.006,k.x*.62,smoothstep(.1,2.,T))*(1.-fall*.5);
 float sw=win(T,.1,3.6,.3);
 if(sw>0.){float an0=atan(p.y-sc.y,p.x-sc.x);float rr=length(p-sc);float rays=pow(max(0.,sin(an0*9.+T*.8))*max(0.,sin(an0*5.-T*.5+1.)),3.)*exp(-rr*2.2)*smoothstep(rs,rs*2.,rr)*.55*smoothstep(.5,2.,T)*sw;o=over(vec4(vec3(1.,.75,.3)*rays,rays*.6),o);}
 // 1) le Soleil cruel : petite étoile éblouissante — cœur blanc, halo doré, couronne de rayons en étoile qui tourne, protubérances, reflet horizontal
 if(sw>0.){vec2 d=p-sc;float r=length(d);float an=atan(d.y,d.x);float rr=r/max(rs,.001);float pulse=1.+.06*sin(T*14.)+.04*sin(T*31.);
  float core=smoothstep(1.,.55,rr);float glow=exp(-rr*rr*.9)*1.1+exp(-rr*1.6)*.55;
  float spikes=pow(max(0.,cos(an*6.+T*.9)),24.)*exp(-rr*.55)+pow(max(0.,cos(an*6.-T*.6+.26)),40.)*exp(-rr*.4)*.8+pow(max(0.,cos(an*16.+T*2.)),8.)*exp(-rr*1.4)*.5;
  float flare=exp(-pow(d.y/(rs*.07),2.))*exp(-abs(d.x)/(rs*3.2))*.9;
  float prom=0.;{float ring=exp(-pow((rr-1.15-.25*fbm(vec2(an*3.,T*1.5)))/.12,2.));prom=ring*smoothstep(.45,.75,fbm(vec2(an*2.5-T*.8,T*.3)))*.9;}
  vec3 col=vec3(1.,.97,.9)*core+vec3(1.,.78,.32)*glow+vec3(1.,.85,.5)*spikes*pulse+vec3(1.,.9,.7)*flare+vec3(1.,.45,.08)*prom;
  float a=clamp(core+glow*.75+spikes*.8+flare*.7+prom*.8,0.,1.)*sw*step(.003,rs);o=over(vec4(min(col,vec3(1.))*a,a),o);
  float hz=exp(-pow(length((p-c)/vec2(k.x*2.,k.y*1.6)),2.))*.22*smoothstep(.3,2.,T)*sw;o=over(vec4(vec3(1.,.55,.15)*hz,hz*.5),o);}
 // 2) braises qui montent
 {vec2 q=(p-c)/k;vec2 cell=vec2(q.x*3.,q.y*2.-T*1.6);vec2 id=floor(cell),f=fract(cell)-.5;float h=hash(id);float e=step(.86,h)*smoothstep(.1,0.,length(f))*smoothstep(2.5,.8,abs(q.x))*dk;o=over(vec4(vec3(1.,.75,.3)*e,e),o);}
 float te=T-3.5;
 // 3) le soleil s'écrase sur lui : colonne de feu qui jaillit vers le ciel
 if(te>-.05&&te<.9){float y=p.y-c.y+k.y;float cw=k.x*(1.05-.35*clamp(y*1.5,0.,1.))*(1.-smoothstep(.25,.9,te));float x=(p.x-c.x+(fbm(vec2(y*4.,T*5.))-.5)*k.x*.9)/max(cw,.001);o=over((1.-card*.9)*sFire(y*5.-T*7.,x,T,.85*smoothstep(-.05,.05,te)*smoothstep(-k.y*.4,0.,y)*(1.-smoothstep(.25,.9,te))),o);}
 // 4) l'armure s'embrase : flash, ondes, flammes autour de la carte, étincelles projetées
 if(te>-.05){float fl=exp(-max(te,0.)*7.)*smoothstep(-.05,0.,te)*(1.-card);float r=length((p-c)*vec2(1.,.8));o=over(vec4(vec3(1.,.8,.45)*fl*exp(-r*2.5),fl*exp(-r*2.5)*.45),o);
  for(int i=0;i<2;i++){float tt=te-float(i)*.18;if(tt>0.){float ring=exp(-pow((r-tt*1.)/(.008+tt*.025),2.))*(1.-smoothstep(.2,.9,tt));o=over(vec4(vec3(1.,.8,.35)*ring,ring*(i==0?1.:.6)),o);}}
  float amp=smoothstep(0.,.2,te)*(1.15+.7*exp(-te*3.))*(1.-smoothstep(1.,1.35,te));o=over(bigFire(p,c,k,T,amp)*(1.-card),o);
  if(te>0.&&te<1.){vec2 q=(p-c);float an=atan(q.y,q.x);float rr=length(q);vec2 cell=vec2(an*7.,rr*9.-te*9.);vec2 id=floor(cell);vec2 f=fract(cell)-.5;float h=hash(id);float sp=step(.82,h)*smoothstep(.12,0.,length(f*vec2(1.,.35)))*(1.-te);o=over(vec4(vec3(1.,.85,.45)*sp,sp),o);}}
 // 5) boucliers en orbite, avec traînée de feu
 if(te>0.){float fo=1.-smoothstep(1.,1.35,te);float rad=mix(.2,1.,1.-exp(-te*6.));
  for(int i=0;i<4;i++){float a=T*2.4+float(i)*1.5708;float z=-sin(a);vec2 sp=c+vec2(cos(a)*k.x*2.25*rad,(z*.24-.05)*k.y*rad);float sz=k.y*.52*mix(.72,1.05,(z+1.)*.5)*smoothstep(0.,.25,te);
   for(int j=1;j<3;j++){float aj=a-float(j)*.16;float zj=-sin(aj);vec2 tp=c+vec2(cos(aj)*k.x*2.25*rad,(zj*.24-.05)*k.y*rad);float g=exp(-pow(length(p-tp)/(sz*(.55-.1*float(j))),2.))*(.5-.12*float(j))*fo;o=over(vec4(vec3(1.,.5,.08)*g,g*.8),o);}
   vec2 q=(p-sp)/vec2(sz*mix(.3,1.,abs(z)),sz);if(abs(q.x)<1.4&&abs(q.y)<1.4){vec4 sh=shield(q,T,mix(.55,1.1,(z+1.)*.5));float spec=smoothstep(.15,0.,abs(q.x+q.y*.6-fract(T*.9+float(i)*.25)*3.+1.5))*sh.a*.6;sh.rgb+=vec3(1.,.95,.8)*spec;o=over(sh*fo*(z<0.?.45:1.),o);}}}
 gl_FragColor=o;}`;
const BLADE_FRAG=TF_HEAD+`
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
/* Yoru d'après l'image : lame noire légèrement courbe aux reflets bleu-vert en bandes, pointe en biseau, grande garde en croix crème ornée de joyaux bleus et verts, poignée blanche bandée, pommeau bleu */
float yoruIn(vec2 q,float L,out int part){float u=q.y/L;part=0;
 float cx=.06*L*u*u,vr=q.x-cx,w=.072*L*(.75+.35*u);if(u>=0.&&u<=1.&&abs(vr)<w&&u<1.-(vr/w+1.)*.07){part=1;return 1.;}
 float ax=abs(q.x);if(abs(q.y)<.028*L*(1.-smoothstep(.3*L,.42*L,ax))+.006*L&&ax<.42*L){part=2;return 1.;}
 if(abs(q.x)<.075*L&&abs(q.y)<.075*L&&abs(q.x)+abs(q.y)<.09*L){part=2;return 1.;}
 if(u<-.02&&u>-.34&&abs(q.x)<.024*L){part=3;return 1.;}
 if(length(q-vec2(0.,-.37*L))<.04*L){part=4;return 1.;}return 0.;}
vec4 yoru(vec2 q,float L){int part;float in1=yoruIn(q,L,part);int pe;float inE=yoruIn(q*1.06,L,pe);
 if(in1<.5){int pp;float rim=yoruIn(q*.93,L,pp);return vec4(vec3(.25,1.,.55)*rim*.75,rim*.6);}
 float u=q.y/L;vec3 col;
 if(part==1){float vr=(q.x-.06*L*u*u)/(.072*L*(.75+.35*u));float band=step(.5,fract(u*4.3+.15));col=mix(vec3(.02,.05,.07),vec3(.14,.42,.48),smoothstep(-.6,.9,vr)*(.45+.55*band));col=mix(col,vec3(.55,.85,.9),smoothstep(.75,.95,vr)*.6);}
 else if(part==2){col=vec3(.9,.85,.66);float gem=0.;vec2 g1=vec2(.33*L,0.),g2=vec2(-.33*L,0.);gem=step(length(q-g1),.02*L)+step(length(q+g1),.02*L);float gc=step(length(q),.03*L);
  col=mix(col,vec3(.6,.55,.38),step(abs(q.y),.008*L)*step(abs(q.x),.38*L)*.6);col=mix(col,vec3(.16,.28,.78),gem);col=mix(col,vec3(.15,.6,.35),gc);}
 else if(part==3){float st=step(.55,fract(q.y/(.035*L)));col=mix(vec3(.94,.94,.9),vec3(.35,.33,.3),st*.8);}
 else col=vec3(.2,.35,.9)+vec3(.4)*smoothstep(.02*L,0.,length(q-vec2(-.012*L,-.36*L)));
 if(pe!=part||inE<.5)col*=.35;return vec4(col,1.);}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.);vec4 o=vec4(0.);vec2 k=K;
 vec2 l0=(S0-.5)*vec2(asp,1.),l1=(S1-.5)*vec2(asp,1.);float ly=(l0.y+l1.y)*.5,xm=(l0.x+l1.x)*.5,hw=abs(l1.x-l0.x)*.5+k.x*1.1;
 float dk=win(T,0.,3.1,.3);vec2 kd=abs(p-c)/k;float card=1.-smoothstep(.9,1.05,max(kd.x,kd.y));o=vec4(vec3(0.,.02,.01),1.)*(.5*dk)*(1.-card);
 // aura verte autour de Mihawk : volutes qui montent le long des bords de la carte
 {vec2 q=(p-c)/k;vec2 e=abs(q)-vec2(1.);float d=length(max(e,0.))+min(max(e.x,e.y),0.);float n=fbm(vec2(q.x*2.5,q.y*1.5-T*2.2));float a=smoothstep(.0,.05,d)*exp(-max(d,0.)*5.)*(n*1.4-.35)*win(T,0.,1.05,.2);a=clamp(a,0.,1.)*.7;o=over(vec4(vec3(.15,.9,.45)*a,a*.8),o);}
 // 0) les yeux de faucon s'allument (or) avec un reflet horizontal
 {float ew=win(T,.08,.85,.12);if(ew>0.){for(int i=0;i<2;i++){vec2 ec=c+vec2((float(i)*2.-1.)*k.x*.24,k.y*.42);vec2 d=(p-ec)/vec2(k.x*.2,k.x*.07);float e=exp(-dot(d,d)*1.4);float st=exp(-pow((p.y-ec.y)/(k.x*.012),2.))*exp(-abs(p.x-ec.x)/(k.x*.9))*.8;
  float a=clamp(e+st,0.,1.)*ew*(.8+.2*sin(T*30.));o=over(vec4(mix(vec3(1.,.7,.1),vec3(1.,.97,.8),e)*a,a),o);}}}
 // 1) il dégaine Yoru (la lame sort vers le haut), l'arme en arrière (anticipation), puis l'abat d'un coup sec avec traînée et léger rebond
 float sw=win(T,.05,1.05,.1);if(sw>0.){float draw=smoothstep(.05,.4,T);float wind=smoothstep(.45,.7,T);float strike=smoothstep(.72,.86,T);float settle=smoothstep(.86,1.,T);
  float ang=.42*wind*(1.-strike)-2.75*strike+.15*settle*(1.-settle)*4.;vec2 base=c+vec2(k.x*.42,-k.y*.08)+vec2(-.01,.015)*wind*(1.-strike)+vec2(.015,-.01)*strike;float L=k.y*1.85;
  vec2 q=rot(ang)*(p-base)-vec2(0.,-L*(1.-draw)*.6);float vis=smoothstep(0.,.25,draw);
  // images rémanentes pendant le coup
  if(strike>0.&&strike<1.){for(int g=1;g<=3;g++){float sp=smoothstep(.72,.86,T-float(g)*.018);float ag=.42*wind*(1.-sp)-2.75*sp;vec4 gh=yoru(rot(ag)*(p-base),L);o=over(vec4(vec3(.2,.9,.5)*gh.a,gh.a)*(.28/float(g))*(1.-strike*.3),o);}}
  o=over(yoru(q,L)*sw*vis,o);
  float te=T-.73;if(te>0.&&te<.4){float r=length(p-base),an=atan(p.y-base.y,p.x-base.x);float a1=1.57-smoothstep(0.,.13,te)*4.4;float on=smoothstep(a1,a1+.3,an)*step(an,1.9);float band=exp(-pow((r-L*.72)/(L*.24),2.))*on*(1.-te/.4)*(.6+.4*fbm(vec2(an*5.,r*20.)));o=over(vec4(mix(vec3(.02,.05,.03),vec3(.6,1.,.75),smoothstep(.5,1.,band)),1.)*band,o);}}
 // 2) l'entaille file en ligne droite : croissant noir massif, veines vertes, deux images rémanentes, traînée de fumée
 for(int g=1;g<=2;g++){float tw=T-.92-float(g)*.045;if(tw>0.&&tw<1.){float yw=tw<.34?mix(c.y+k.y*.6,ly,pow(tw/.34,1.7)):ly+(tw-.34)*1.6;float dx=(p.x-xm)/(hw*(1.+.15*smoothstep(0.,.4,tw)));float bow=1.-dx*dx;
  float e=abs(p.y-yw-.075*bow)/(.04*sqrt(max(bow,0.))+.002);float a=step(e,1.)*step(abs(dx),1.)*(1.-smoothstep(.55,1.,tw))*.32/float(g);o=over(vec4(mix(vec3(.01,.03,.02),vec3(.5,.9,.65),smoothstep(.5,.95,e))*a,a),o);}}
 {float tw=T-.92;if(tw>0.&&tw<1.){float yw=tw<.34?mix(c.y+k.y*.6,ly,pow(tw/.34,1.7)):ly+(tw-.34)*1.6;float dx=(p.x-xm)/(hw*(1.+.15*smoothstep(0.,.4,tw)));float bow=1.-dx*dx;
  if(abs(dx)<1.){float arcY=yw+.075*bow;float dy=p.y-arcY;float th=.052*sqrt(max(bow,0.))+.002;float e=abs(dy)/th;float fade=1.-smoothstep(.55,1.,tw);
   if(e<1.){float fil=pow(1.-abs(fbm(vec2(p.x*14.-tw*22.,dy/th*1.2+3.))*2.-1.),10.)*1.6;vec3 col=mix(vec3(.01,.03,.02),vec3(.75,1.,.85),smoothstep(.5,.95,e));col+=vec3(.2,1.,.5)*fil*(1.-e)*.8;o=over(vec4(col,1.)*fade,o);}
   float glow=exp(-pow(max(e-1.,0.)*.7,2.))*(1.-step(e,1.))*.65*fade;o=over(vec4(vec3(.2,1.,.5)*glow,glow*.8),o);
   if(dy<0.&&dy>-.34){float sm=noise(vec2(p.x*9.,dy*14.-tw*9.));float tr=smoothstep(.0,.6,(1.+dy/.34)*sqrt(max(bow,0.))*(.55+.7*sm)-.25)*fade*.9;o=over(vec4(mix(vec3(0.,.02,.01),vec3(.05,.35,.18),sm*sm*sm*1.5)*tr,tr),o);}
   float ck=step(.7,noise(vec2(p.x*60.,tw*30.)))*exp(-pow((abs(dy)-th*1.15)/.004,2.))*fade*step(abs(dx),.95);o=over(vec4(vec3(.7,1.,.8)*ck,ck),o);
   float ring=exp(-pow((length((p-vec2(xm,arcY))*vec2(.6,1.))-tw*.5)/.01,2.))*(1.-smoothstep(.05,.35,tw))*.5;o=over(vec4(vec3(.6,1.,.75)*ring,ring*.5),o);}}}
 // flash au lâcher + lignes de vitesse
 {float tf=T-.92;if(tf>0.&&tf<.5){vec2 d=p-(c+vec2(0.,k.y*.6));float r=length(d),an=atan(d.y,d.x);float fl=exp(-tf*12.)*exp(-r*3.);o=over(vec4(vec3(.85,1.,.9)*fl,fl*.8),o);
  float ln=step(.86,hash(vec2(floor(an*48.),3.)))*smoothstep(.08,.2,r)*exp(-r*4.)*(1.-tf/.5);o=over(vec4(vec3(.6,1.,.75)*ln*.35,ln*.28),o);}}
 // 3) le sillage : une entaille droite reste gravée entre Mihawk et la ligne adverse
 {float tg=T-.92;if(tg>0.&&tg<2.){float y0=c.y+k.y*.6;float head=tg<.38?mix(y0,ly,smoothstep(0.,.38,tg)):ly;float jx=(noise(vec2(p.y*40.,1.))-.5)*.006;float dx=abs(p.x-xm-jx);float on=step(y0,p.y)*step(p.y,head)*(1.-smoothstep(1.2,2.,tg));
  float gash=exp(-pow(dx/.0025,2.))*on;float gl=exp(-pow(dx/.018,2.))*on*.5;o=over(vec4(vec3(.85,1.,.9)*gash,gash),o);o=over(vec4(vec3(.2,1.,.5)*gl,gl*.6),o);}}
 // 4) trait de coupe sur la ligne adverse, puis l'espace se fend : une faille noire bordée de vert s'ouvre et se referme, poussière et éclats
 float tc=T-1.3;if(tc>0.&&tc<1.8){float dy=p.y-ly;float x0=l0.x-k.x*1.2,x1=l1.x+k.x*1.2;float grow=smoothstep(0.,.12,tc);float on=smoothstep(x0,x0+.06,p.x)*smoothstep(mix(x0,x1,grow)+.001,mix(x0,x1,grow)-.06,p.x);float ends=smoothstep(x0,x0+.1,p.x)*smoothstep(x1,x1-.1,p.x);
  float line=exp(-pow(dy/.0035,2.))*on*(1.-smoothstep(.15,.35,tc));o=over(vec4(vec3(.9,1.,.92)*line,line),o);
  float tb=tc-.18;if(tb>0.){float open=.022*smoothstep(0.,.12,tb)*(1.-smoothstep(.5,1.1,tb))+.001;float wob=(fbm(vec2(p.x*7.,tb*2.))-.5)*open*1.2;float dd=abs(dy+wob);
   float rift=smoothstep(open,open*.6,dd)*ends;float edge=exp(-pow((dd-open)/.004,2.))*ends*(1.-smoothstep(.8,1.2,tb));
   o=over(vec4(vec3(.0,.015,.01),1.)*rift,o);o=over(vec4(vec3(.7,1.,.8)*edge,edge),o);float eg=exp(-pow((dd-open)/.03,2.))*ends*.45*(1.-smoothstep(.7,1.3,tb));o=over(vec4(vec3(.15,.9,.45)*eg,eg*.6),o);
   float dust=fbm(vec2(p.x*6.,dy*9.-sign(dy)*tb*1.5))*smoothstep(.16+tb*.08,.0,abs(dy))*smoothstep(.05,.3,tb)*(1.-smoothstep(.8,1.6,tb))*ends;float da=clamp(dust*1.4-.45,0.,1.)*.75;o=over(vec4(mix(vec3(.12,.16,.14),vec3(.3,.45,.38),dust)*da,da),o);
   vec2 cell=vec2(p.x*14.,dy*10.-sign(dy)*tb*6.);vec2 id=floor(cell),f=fract(cell)-.5;float hh=hash(id);float sh=step(.88,hh)*smoothstep(.15,.0,length(f*vec2(1.,2.5)))*ends*step(abs(dy),.22)*(1.-smoothstep(.3,1.2,tb));o=over(vec4(vec3(.15,.6,.35)*sh,sh),o);}
  float fl=exp(-tc*10.)*exp(-pow(dy/.09,2.))*ends*.55;o=over(vec4(vec3(.85,1.,.9)*fl,fl),o);}
 // 5) chaque carte de la ligne prend le coup : éclat vert, gerbe d'éclats noirs et verts
 {float th=T-1.32;if(th>0.&&th<.8){for(int i=0;i<3;i++){vec2 tp=mix(l0,l1,float(i)*.5);if(i==1&&abs(l1.x-l0.x)<.01)continue;vec2 d=p-tp;float r=length(d),an=atan(d.y,d.x);
   float fl=exp(-th*12.)*exp(-r*r/(k.x*k.x*.5));o=over(vec4(vec3(.8,1.,.88)*fl,fl*.8),o);
   vec2 cell=vec2(an*5.,r*20.-th*14.);vec2 id=floor(cell)+float(i)*7.;vec2 f=fract(cell)-.5;float h=hash(id);float sp=step(.84,h)*smoothstep(.14,.0,length(f*vec2(1.,.35)))*(1.-smoothstep(.15,.7,th))*step(r,k.x*2.2);o=over(vec4(mix(vec3(.01,.05,.03),vec3(.4,1.,.6),step(.93,h))*sp,sp),o);}}}
 gl_FragColor=o;}`;
const ALTER_FRAG=TF_HEAD+`
/* All For One · ALTER (3,6 s) : aura noire aux reflets cramoisis, tentacules qui jaillissent vers la cible, arrachent un orbe de pouvoir et le ramènent à AFO */
vec2 bz(vec2 a,vec2 b,vec2 c,float t){float u=1.-t;return u*u*a+2.*u*t*b+t*t*c;}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.),tg=(S0-.5)*vec2(asp,1.);vec4 o=vec4(0.);vec2 k=K;
 float dk=win(T,0.,3.6,.35);vec2 kd=abs(p-c)/k;float card=1.-smoothstep(.92,1.05,max(kd.x,kd.y));vec2 kt=abs(p-tg)/k;float tcard=1.-smoothstep(.92,1.05,max(kt.x,kt.y));o=vec4(vec3(.03,0.,.01),1.)*(.32*dk*(1.-card)*(1.-tcard));
 // aura d'ombre autour d'AFO : fine, collée à la carte
 {vec2 q=(p-c)/k.y;vec2 e=abs(q)-vec2(k.x/k.y,1.)*.92;float dd=length(max(e,0.));float n=fbm(vec2(q.x*3.,q.y*2.-T*1.8));float sh=.32+.22*n-dd*2.2;float a=smoothstep(0.,.25,sh)*win(T,0.,3.5,.4)*(1.-card)*.85;
  vec3 col=mix(vec3(.02,0.,.01),vec3(.75,.05,.1),smoothstep(.0,.25,sh)*(1.-smoothstep(.25,.6,sh))*.9);o=over(vec4(col*a*.92,a*.92),o);}
 // tentacules : sortent (0,45 → 1,25 s), agrippent (→ 1,9 s), se rétractent en ramenant l'orbe (→ 2,9 s)
 float ext=smoothstep(.45,1.25,T)*(1.-smoothstep(1.95,2.85,T));
 float back=smoothstep(1.85,2.85,T);
 for(int i=0;i<5;i++){float fi=float(i);float sd=hash(vec2(fi,4.));vec2 a0=c+vec2((fi-2.)*k.x*.3,k.y*.62);vec2 mid=(a0+tg)*.5+vec2((sd-.5)*.55+(fi-2.)*.07,.14+.14*sd);vec2 a1=tg+vec2((fi-2.)*k.x*.18,-k.y*.1+abs(fi-2.)*.012);
  float L=ext;if(L<=.001)continue;float best=1e9,bt=0.,sgn=1.;vec2 pr=a0,dir=vec2(0.,1.);for(int j=1;j<=12;j++){float t=float(j)/12.*L;vec2 q=bz(a0,mid,a1,t)+vec2(sin(t*8.+T*5.+fi),cos(t*6.-T*4.+fi*2.))*.014*sin(t*3.1416);vec2 e=q-pr;float h=clamp(dot(p-pr,e)/max(dot(e,e),1e-6),0.,1.);vec2 dv=p-pr-e*h;float dd=length(dv);if(dd<best){best=dd;bt=(float(j-1)+h)/12.;sgn=sign(e.x*dv.y-e.y*dv.x);dir=normalize(e);}pr=q;}
  float tipT=1.-smoothstep(.86,1.,bt/max(L,.01)*L);float w=(mix(.021,.009,bt)+.003)*mix(.35,1.,tipT);float x=best/w;
  if(x<1.){float z=sqrt(1.-x*x);float ridge=.55+.45*smoothstep(.2,.8,abs(fract(bt*44.-T*3.)-.5)*2.);vec3 col=mix(vec3(.015,.008,.012),vec3(.16,.09,.12),z*z)*ridge;col+=vec3(.75,.06,.12)*pow(max(0.,1.-abs(x*sgn+.15)*4.5),3.)*(.5+.5*sin(bt*30.-T*14.));col+=vec3(.6,.5,.55)*pow(clamp(1.-abs(x*sgn-.55)*4.,0.,1.),4.)*.35;
   float a=smoothstep(1.,.82,x);o=over(vec4(col*a,a),o);}
  float glow=exp(-pow(best/(w*2.6),2.))*(1.-step(x,1.))*.4;o=over(vec4(vec3(.85,.08,.15)*glow,glow*.6),o);
  float arc=step(.84,noise(vec2(bt*26.-T*22.,fi*3.+floor(T*14.))))*exp(-pow(best/(w*1.6),2.))*step(1.,x);o=over(vec4(vec3(1.,.55,.6)*arc,arc*.85),o);
  // griffe au bout du câble (se referme sur la cible)
  if(L>.95){vec2 tip=bz(a0,mid,a1,L);float cl=smoothstep(1.25,1.4,T);for(int f2=0;f2<3;f2++){float an=atan(dir.y,dir.x)+(float(f2)-1.)*mix(.8,.35,cl);vec2 cd=vec2(cos(an),sin(an));vec2 pq=p-tip;float along=dot(pq,cd),across=abs(dot(pq,vec2(-cd.y,cd.x)));float len=.026;float cw=max(.005*(1.-clamp(along/len,0.,1.)),.0002);float claw=step(0.,along)*step(along,len)*smoothstep(cw,cw*.4,across);o=over(vec4(vec3(.08,.02,.03)+vec3(.5,.05,.08)*(1.-along/len),1.)*claw,o);}}}
 // yeux rouges d'AFO + fumée noire qui s'élève autour de lui
 {float ew=win(T,.15,3.3,.25);if(ew>0.)for(int e=0;e<2;e++){vec2 ep=c+vec2((float(e)*2.-1.)*k.x*.22,k.y*.38);vec2 d=(p-ep)/vec2(k.x*.16,k.x*.035);float g=exp(-dot(d,d))*ew*(.8+.2*sin(T*20.));o=over(vec4(vec3(1.,.15,.2)*g,g),o);}
  vec2 q=(p-c)/k;vec2 cell=vec2(q.x*2.5,q.y*1.4-T*.9);vec2 id=floor(cell),f=fract(cell)-.5;float h=hash(id);float sm=step(.9,h)*smoothstep(.3,.05,length(f))*smoothstep(1.6,.9,abs(q.x))*ew*.4;o=over(vec4(vec3(.02,0.,.01)*sm,sm),o);}
 // l'emprise : ondes sombres qui aspirent la cible
 {float tw=T-1.3;if(tw>0.&&tw<1.){float r=length((p-tg)*vec2(1.,.85));for(int i=0;i<3;i++){float rr=k.y*1.6*(1.-fract(tw*1.6+float(i)/3.));float ring=exp(-pow((r-rr)/.008,2.))*(1.-tw)*.7;o=over(vec4(vec3(.8,.05,.12)*ring,ring),o);}}}
 // l'orbe arraché à la cible, ramené le long des tentacules
 if(T>1.45&&T<3.){float t=back;vec2 op=bz(tg,(c+tg)*.5+vec2(0.,.12),c+vec2(0.,k.y*.4),t*t*(3.-2.*t));float r=length(p-op);float s=max(.035*(1.+.25*sin(T*25.))*smoothstep(1.45,1.7,T),.0001);
  float core=smoothstep(s,s*.3,r);float halo=exp(-r*r/(s*s*6.))*.8;o=over(vec4(vec3(1.,.85,.5)*halo,halo*.8),o);o=over(vec4(vec3(1.,.97,.85)*core,core),o);
  float g=exp(-pow(length(p-tg)/(k.y*.9),2.))*smoothstep(1.4,1.6,T)*(1.-smoothstep(1.7,2.2,T))*.45;o=over(vec4(vec3(.9,.1,.15)*g,g*.6),o);}
 // absorption : anneau cramoisi et éclat
 {float te=T-2.85;if(te>0.&&te<.7){float r=length((p-c)*vec2(1.,.85));float ring=exp(-pow((r-te*.55)/(.006+te*.02),2.))*(1.-te/.7);o=over(vec4(vec3(1.,.2,.25)*ring,ring*.85),o);float fl=exp(-te*8.)*exp(-r*6.)*(1.-card*.7);o=over(vec4(vec3(1.,.6,.6)*fl,fl*.6),o);}}
 gl_FragColor=o;}`;
const MUI_FRAG=TF_HEAD+`
/* Goku · MUI (3,8 s) : aura argentée, disparition (transmission instantanée), réapparition sur la cible, coup de poing destructeur (onde, éclats, lignes de vitesse) */
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.),tg=(S0-.5)*vec2(asp,1.);vec4 o=vec4(0.);vec2 k=K;
 float dk=win(T,0.,3.7,.3);o=vec4(vec3(.01,.02,.05),1.)*(.42*dk);
 // aura argentée d'Ultra Instinct (flammes fines qui montent, bord bleu-violet), sur Goku chez lui puis sur la cible pendant le coup
 for(int s=0;s<2;s++){vec2 ac=s==0?c:tg+vec2(0.,-k.y*2.02);float aw=s==0?win(T,0.,1.02,.15)+win(T,1.98,3.4,.3):win(T,1.12,1.88,.06);if(aw<=0.)continue;
  vec2 q=(p-ac)/k.y;float r=length(q*vec2(1./max(k.x/k.y*1.45,.1),.72));float n=fbm(vec2(q.x*4.,q.y*2.4-T*3.6));float sh=.84+.36*n-r+max(q.y,0.)*.16;vec2 kd=abs(p-ac)/k;float inCard=1.-smoothstep(.88,1.02,max(kd.x,kd.y));float a=smoothstep(0.,.3,sh)*(1.-smoothstep(.5,1.1,sh))*aw*.6*(1.-inCard*.95);
  vec3 col=mix(vec3(.55,.62,1.),vec3(.97,.98,1.),smoothstep(.15,.45,sh));o=over(vec4(col*a,a),o);
  vec2 cell=vec2(q.x*5.,q.y*3.-T*3.);vec2 id=floor(cell),f=fract(cell)-.5;float h=hash(id);float sp=step(.92,h)*smoothstep(.1,0.,length(f*vec2(1.,.4)))*aw*step(r,1.25)*(1.-inCard*.85)*.8;o=over(vec4(vec3(.85,.9,1.)*sp,sp),o);}
 // disparition : éclat + son « shunk » (traits de lumière verticaux)
 {float tv=T-1.02;if(tv>-.02&&tv<.25){float a=exp(-abs(tv-.03)*30.)*exp(-pow((p.x-c.x)/(k.x*.6),2.))*smoothstep(k.y*1.4,0.,abs(p.y-c.y));o=over(vec4(vec3(.9,.95,1.)*a,a),o);}}
 // réapparition + coup (1,15 → 1,3 s), impact à 1,3 s
 float ti=T-1.28;
 if(ti>-.15&&ti<.15){float a=exp(-abs(ti+.1)*30.)*exp(-pow((p.x-tg.x)/(k.x*.6),2.))*smoothstep(k.y*1.4,0.,abs(p.y-tg.y+k.y*2.02));o=over(vec4(vec3(.9,.95,1.)*a,a),o);}
 // lignes de vitesse qui convergent juste avant le coup
 if(ti>-.14&&ti<.02){vec2 d=p-tg;float r=length(d),an=atan(d.y,d.x);float ln=step(.8,hash(vec2(floor(an*60.),7.)))*smoothstep(.06,.3,r)*smoothstep(1.2,.4,r)*smoothstep(-.14,-.04,ti);o=over(vec4(vec3(.9,.95,1.)*ln*.6,ln*.5),o);}
 // nuage de poussière et rochers projetés
 if(ti>0.&&ti<2.2){vec2 d=p-tg;float r=length(d);float R0=k.y*(.6+1.6*(1.-exp(-ti*3.)));float n=fbm(d*6./k.y+vec2(ti*.6,-ti*.4));float dust=smoothstep(R0,R0*.35,r+(n-.5)*k.y*.6)*(1.-smoothstep(.6,2.1,ti))*.55;o=over(vec4(mix(vec3(.45,.5,.62),vec3(.8,.84,.95),n)*dust,dust),o);
  for(int i=0;i<12;i++){float fi=float(i);float an2=fi*.52+hash(vec2(fi,9.))*.4;float sp=.5+.6*hash(vec2(fi,3.));vec2 rp=tg+vec2(cos(an2),sin(an2)*.8+.3)*sp*ti*.55-vec2(0.,.55*ti*ti);float sz=.008+.01*hash(vec2(fi,5.));vec2 q=(p-rp)/sz;float rk=step(abs(q.x)+abs(q.y)*1.3,1.)*(1.-smoothstep(1.2,1.8,ti));o=over(vec4(vec3(.18,.2,.26)+vec3(.3)*step(.3,q.y),1.)*rk,o);}}
 if(ti>0.&&ti<1.6){vec2 d=p-tg;float r=length(d),an=atan(d.y,d.x);
  float fl=exp(-ti*9.)*exp(-r*r/(k.y*k.y*.8));o=over(vec4(vec3(1.,1.,1.)*fl,fl*.7),o);
  for(int i=0;i<3;i++){float tt=ti-float(i)*.08;if(tt>0.){float ring=exp(-pow((r-tt*(1.1-float(i)*.25))/(.006+tt*.02),2.))*(1.-smoothstep(.15,.9,tt));o=over(vec4(mix(vec3(.75,.85,1.),vec3(1.),float(i==0))*ring,ring*(1.-float(i)*.25)),o);}}
  float rays=pow(max(0.,cos(an*7.+1.)),18.)*exp(-r*2.2)*smoothstep(.05,.2,r)*exp(-ti*4.);o=over(vec4(vec3(.85,.92,1.)*rays,rays*.8),o);
  float ln=step(.84,hash(vec2(floor(an*56.),2.)))*smoothstep(.1,.25,r)*exp(-r*2.)*exp(-ti*5.);o=over(vec4(vec3(1.)*ln*.5,ln*.4),o);
  vec2 cell=vec2(an*6.,r*16.-ti*18.);vec2 id=floor(cell),f=fract(cell)-.5;float h=hash(id);float sp=step(.86,h)*smoothstep(.13,.0,length(f*vec2(1.,.3)))*(1.-smoothstep(.15,.9,ti))*step(r,k.y*3.);o=over(vec4(mix(vec3(.6,.75,1.),vec3(1.),h)*sp,sp),o);
  float crack=step(.6,fbm(vec2(an*3.,r*12.)))*exp(-pow((r-k.y*.75)/(k.y*.5),2.))*smoothstep(0.,.05,ti)*(1.-smoothstep(.6,1.4,ti))*.35;o=over(vec4(vec3(.7,.8,1.)*crack,crack),o);}
 // retour : traits de transmission instantanée
 {float tr=T-1.86;if(tr>-.02&&tr<.2){float a=exp(-abs(tr-.03)*30.)*exp(-pow((p.x-tg.x)/(k.x*.6),2.))*smoothstep(k.y*1.4,0.,abs(p.y-tg.y+k.y*2.02));o=over(vec4(vec3(.9,.95,1.)*a,a),o);}}
 gl_FragColor=o;}`;
let tfGL;
if(!globalThis.__yuroSkip)try{tfGL={canvas:null,lcanvas:null,gl:null,progs:{},failed:false,started:new WeakMap(),impactAt:new WeakMap(),raf:0};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"transform-gl.js");}
const FUTURE_FRAG=TF_HEAD+`
/* Shinra · THE FUTURE (3,75 s) : Adolla Burst (pieds-réacteurs, flammes blanches/dorées, halo ardent), comète de feu vers l'allié tombé,
   braises aspirées à rebours, horloge d'Adolla qui remonte le temps, colonne de lumière, éclat de résurrection et étoile d'Adolla */
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float zz(float x,float s){float i=floor(x),f=fract(x);return mix(hash(vec2(i,s)),hash(vec2(i+1.,s)),f)-.5;}
/* distance à un éclair A→B : déplacement latéral anguleux (3 octaves de bruit linéaire par morceaux), nul aux extrémités */
float bolt(vec2 p,vec2 A,vec2 B,float sd,float amp){vec2 ba=B-A;float L=max(length(ba),1e-4);vec2 dr=ba/L,nr=vec2(-dr.y,dr.x);vec2 pa=p-A;float t=dot(pa,dr)/L;float tc=clamp(t,0.,1.);
 float t2=min(tc+.004,1.);float j=(zz(tc*6.,sd)+.5*zz(tc*15.,sd+3.)+.22*zz(tc*34.,sd+7.))*sin(3.1416*tc),j2=(zz(t2*6.,sd)+.5*zz(t2*15.,sd+3.)+.22*zz(t2*34.,sd+7.))*sin(3.1416*t2);
 float sl=(j2-j)/.004*amp*1.4/L;float off=(dot(pa,nr)-j*amp*1.4)/sqrt(1.+sl*sl);float de=(t<0.?-t:t>1.?t-1.:0.)*L;return length(vec2(off,de));}
vec2 bz(vec2 a,vec2 b,vec2 c,float t){float u=1.-t;return u*u*a+2.*u*t*b+t*t*c;}
vec3 fireCol(float x){return mix(mix(vec3(.55,.08,.02),vec3(1.,.45,.08),smoothstep(0.,.45,x)),mix(vec3(1.,.82,.4),vec3(1.,.98,.92),smoothstep(.7,1.,x)),smoothstep(.4,.8,x));}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.),tg=(S0-.5)*vec2(asp,1.);vec2 k=K;vec4 o=vec4(0.);
 vec3 gold=vec3(1.,.8,.4),white=vec3(1.,.97,.9);
 // étalonnage global : voile chaud + vignette, plus sombre pendant la réécriture
 float dk=win(T,0.,3.62,.35);float vig=smoothstep(.35,1.05,length((uv-.5)*vec2(asp*.8,1.)));o=vec4(mix(vec3(.05,.025,.0),vec3(.0),vig)*1.,1.)*((.3+.25*vig+.12*win(T,1.4,2.2,.3))*dk);
 // 1) Adolla Burst sur Shinra
 {float aw=win(T,.02,1.7,.18)+win(T,2.85,3.6,.3)*.45;if(aw>0.){vec2 q=(p-c)/k.y;vec2 kd=abs(p-c)/k;float m=max(kd.x,kd.y);float inCard=1.-smoothstep(.9,1.02,m);
  // aura de feu ovale (pas de cadre carré) : plus haute au-dessus, flammes qui s'étirent vers le haut
  vec2 e=q*vec2(k.y/max(k.x,.001)*.93,.8);e.y-=.05;float r=length(e);float n1=fbm(vec2(atan(e.x,e.y)*3.,r*2.4-T*6.)),n2=fbm(vec2(q.x*10.,q.y*6.-T*10.));float sh=1.02+.32*n1+.16*n2-r+max(q.y,0.)*.2;float tongue=smoothstep(0.,.2,sh)*(1.-smoothstep(.28,.62,sh));float fA=tongue*aw*.72*(1.-inCard*.97);
  o=over(vec4(fireCol(clamp(.3+sh*.9,0.,1.))*fA,fA*.92),o);
  // pieds-réacteurs : jets de feu sous la carte (les pas du diable) + onde de départ
  vec2 f=p-(c-vec2(0.,k.y*1.02));for(int s=0;s<2;s++){float sx=(float(s)-.5)*k.x*.9;float jx=f.x-sx;float jet=smoothstep(k.x*.28,0.,abs(jx)*(1.+max(-f.y,0.)/k.y*1.6))*smoothstep(.0,-.004,f.y)*smoothstep(-k.y*(.7+.25*sin(T*40.+float(s)*2.)),0.,f.y);float jn=fbm(vec2(jx*30./k.y*.1,f.y*20./k.y*.1+T*12.));jet*=.55+.6*jn;jet*=aw;o=over(vec4(fireCol(clamp(.6+jn*.5-(-f.y/k.y)*.4,0.,1.))*jet,jet),o);}
  float t0=T-.12;if(t0>0.&&t0<.7){float rr=length((p-(c-vec2(0.,k.y)))*vec2(1.,2.6));float sw=exp(-pow((rr-t0*.55)/(.006+t0*.03),2.))*(1.-t0/.7);o=over(vec4(gold*sw,sw*.8),o);}
  // halo d'Adolla ardent + rayons
  vec2 h=(p-(c+vec2(0.,k.y*1.16)));float hr=length(h*vec2(1.,3.));float hn=fbm(vec2(atan(h.y*3.,h.x)*3.,T*3.));float halo=exp(-pow((hr-k.x*.6)/(k.y*(.03+.03*hn)),2.))*aw;o=over(vec4(mix(gold,white,.6)*halo,halo),o);
  float flick=exp(-pow((hr-k.x*.6)/(k.y*.12),2.))*smoothstep(0.,k.y*.25,h.y+k.y*.02)*hn*aw*.5;o=over(vec4(fireCol(.75)*flick,flick*.7),o);}}
 // 2) comète de feu de Shinra vers l'allié tombé
 {float tb=T-1.0;if(tb>0.&&tb<.85){float head=clamp(tb/.42,0.,1.);head=1.-pow(1.-head,2.);vec2 mid=(c+tg)*.5+vec2(0.,max(k.y*1.5,abs(c.x-tg.x)*.42));float d=1e5,along=0.;vec2 hp=c;for(int i=0;i<20;i++){float t1=float(i)/20.,t2=float(i+1)/20.;if(t1>head)break;float te=min(t2,head);vec2 a1=bz(c,mid,tg,t1),a2=bz(c,mid,tg,te);float dd=seg(p,a1,a2);if(dd<d){d=dd;along=te;}hp=a2;}
  float fade=1.-smoothstep(.45,.85,tb);float tail=smoothstep(head-.55,head,along);float wid=k.y*(.012+.05*tail);float n=fbm(vec2(along*14.-T*8.,d/k.y*6.));float body=smoothstep(wid*(1.6+n),0.,d)*tail*fade;o=over(vec4(fireCol(clamp(.45+.6*tail-d/wid*.25,0.,1.))*body,body*.95),o);
  float core=exp(-d*d/(k.y*k.y*.0006))*tail*fade;o=over(vec4(white*core,core),o);
  float hd=exp(-dot(p-hp,p-hp)/(k.y*k.y*.03))*fade;o=over(vec4(white*hd,hd),o);
  vec2 cell=(p-hp)/k.y*vec2(8.,8.);vec2 id=floor(cell+T*vec2(3.,5.));float sp=step(.9,hash(id))*smoothstep(.25,.0,length(fract(cell+T*vec2(3.,5.))-.5))*exp(-length(p-hp)/(k.y*.6))*fade;o=over(vec4(fireCol(.8)*sp,sp),o);}}
 // 3) braises aspirées vers l'allié (le temps remonte)
 {float aw=win(T,1.2,2.15,.15);if(aw>0.){vec2 d=p-tg;float r=length(d),an=atan(d.y,d.x);float lanes=an/6.2832*28.;float sg=floor(lanes);float h=hash(vec2(sg,4.));float tt=fract(T*1.5+h);float rad=k.y*(.35+2.*(1.-tt));float lane=1.-abs(fract(lanes)-.5)*2.;float e=smoothstep(.75,1.,lane)*exp(-pow((r-rad)/(k.y*(.02+.09*(1.-tt))),2.))*step(.45,h)*aw*tt;o=over(vec4(fireCol(.85)*e,e*.9),o);}}
 // 4) horloge d'Adolla qui tourne à l'envers autour de l'allié, puis se fige
 {float aw=win(T,1.3,3.25,.25);if(aw>0.){vec2 d=p-tg;float r=length(d),an=atan(d.y,d.x);float R0=k.y*.86*(.75+.25*smoothstep(1.3,1.7,T));
  float spin=T<2.05?-(T-1.3)*(3.+(T-1.3)*9.):-(.75*(3.+.75*9.));
  float ring=exp(-pow((r-R0)/(k.y*.016),2.))+exp(-pow((r-R0*.88)/(k.y*.008),2.))*.7+exp(-pow((r-R0*1.1)/(k.y*.006),2.))*.5;
  float a12=an+spin*.15;float tickB=smoothstep(.992,1.,cos(a12*12.))*step(R0*.9,r)*step(r,R0*.99);float tickS=smoothstep(.998,1.,cos(a12*60.))*step(R0*.94,r)*step(r,R0*.99)*.6;
  float teeth=step(.5,fract((an-spin*.08)*36./6.2832))*step(R0*1.1,r)*step(r,R0*1.16)*.55;
  float h1=spin*2.6+1.57,h2=spin*.6+1.57;vec2 v1=vec2(cos(h1),sin(h1)),v2=vec2(cos(h2),sin(h2));float hand=exp(-pow(seg(d,vec2(0.),v1*R0*.8)/(k.y*.01),2.))+exp(-pow(seg(d,vec2(0.),v2*R0*.52)/(k.y*.02),2.));
  float hub=exp(-r*r/(k.y*k.y*.002));float fl=fbm(vec2(an*4.,r/k.y*3.-T*3.));
  float a=(ring*.75+tickB+tickS+teeth*.8+hand*.8+hub)*aw*(.75+.25*fl);o=over(vec4(mix(gold,white,.35+.3*fl)*a,a*.72),o);}}
 // 5) colonne de lumière + éclat de résurrection + étoile d'Adolla
 {float tp=T-1.55;if(tp>0.&&tp<2.){vec2 d=p-tg;float colw=k.x*(.78+.1*sin(T*9.));float colA=smoothstep(colw,colw*.15,abs(d.x))*smoothstep(-.1,.25,tp)*(1.-smoothstep(1.,1.9,tp))*(.3+.7*smoothstep(-k.y*1.3,k.y*.6,d.y));float shaft=colA*(.4+.45*fbm(vec2(d.x*22.,d.y*3.+T*7.)));o=over(vec4(mix(gold,white,.65)*shaft,shaft*.5),o);
  float tr=tp-.5;if(tr>0.){float fl=exp(-tr*6.)*exp(-dot(d,d)/(k.y*k.y*1.2));o=over(vec4(white*fl,fl*.85),o);
   float an=atan(d.y,d.x),r=length(d);float star=pow(max(0.,cos(an*4.)),40.)+pow(max(0.,cos(an*4.+.785)),60.)*.5;float sA=star*smoothstep(k.y*(.2+tr*3.),0.,r)*exp(-tr*3.)*1.2;o=over(vec4(mix(gold,white,.7)*sA,sA),o);
   for(int i=0;i<3;i++){float tt=tr-float(i)*.1;if(tt>0.){float rr=length(d*vec2(1.,1.2));float ring=exp(-pow((rr-k.y*.85-tt*(.34-float(i)*.08))/(.005+tt*.012),2.))*(1.-smoothstep(.12,.7,tt));o=over(vec4(gold*ring,ring*.75),o);}}}
  vec2 kd=abs(d)/k;float m=max(kd.x,kd.y);float band=step(.8,hash(vec2(floor(d.y/(k.y*.06)+T*30.),floor(T*24.))));float scan=band*smoothstep(1.25,1.02,m)*step(1.,m)*(1.-smoothstep(.3,.9,tp))*.6;o=over(vec4(white*scan,scan),o);}}
 // 6) braises et cendres qui montent partout
 {vec2 cell=vec2(p.x*14.,p.y*9.-T*1.7);vec2 id=floor(cell),f=fract(cell)-.5;float h=hash(id);float sp=step(.92,h)*smoothstep(.08,0.,length(f+vec2(sin(T*3.+h*20.)*.2,0.)))*win(T,.25,3.5,.4);o=over(vec4(fireCol(.55+h*.45)*sp,sp*.9),o);}
 gl_FragColor=o;}`;
const MUGETSU_FRAG=TF_HEAD+`
/* Ichigo · MUGETSU (3,6 s) : flammes noires du Getsuga, les ténèbres envahissent l'écran, une lame noire part tout droit et tranche l'adversaire en deux,
   rideau de traînées verticales et fumée blanche au front de la vague, puis les piliers noirs se retirent vers le ciel */
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.),tg=(S0-.5)*vec2(asp,1.);vec2 k=K;vec4 o=vec4(0.);
 vec2 dir=normalize(tg-c+vec2(0.,.0001));vec2 nrm=vec2(-dir.y,dir.x);float along=dot(p-c,dir),across=dot(p-c,nrm);float dist=length(tg-c);
 // 0) l'écran s'assombrit pendant la charge
 float dim=.18+.3*smoothstep(.1,1.,T);dim*=1.-smoothstep(2.9,3.55,T);o=vec4(0.,0.,0.,dim);
 // 1) flammes noires du Getsuga autour d'Ichigo (bord rouge sombre), qui montent
 {float aw=win(T,.05,1.35,.2);if(aw>0.){vec2 q=(p-c)/k.y;vec2 kd=abs(p-c)/k;float inCard=1.-smoothstep(.9,1.02,max(kd.x,kd.y));vec2 e=q*vec2(k.y/max(k.x,.001)*.9,.78);float r=length(e);float n=fbm(vec2(atan(e.x,e.y)*3.,r*2.2-T*5.))*.9+fbm(vec2(q.x*8.,q.y*4.-T*8.))*.4;float sh=.98+.4*n-r+max(q.y,0.)*.3;float body=smoothstep(0.,.3,sh)*aw*(1.-inCard*.97);float rim=smoothstep(.0,.16,sh)*(1.-smoothstep(.16,.5,sh))*aw*(1.-inCard);
  float smk=fbm(vec2(q.x*6.,q.y*4.-T*3.));o=over(vec4(mix(vec3(.0),vec3(.16,.02,.02),smk*smoothstep(.1,.6,sh))*body,body*.8),o);o=over(vec4(vec3(.5,.03,.03)*rim,rim*.32),o);
  // vrilles noires qui s'élèvent
  for(int i=0;i<5;i++){float fi=float(i);float x0=(fi-2.)*k.x*.55+sin(T*2.+fi)*k.x*.15;float yy=(p.y-c.y)/k.y;float wv=x0+sin(yy*3.-T*4.+fi*1.7)*k.x*.25*(yy+1.);float tw=k.x*max(.13-.03*yy,.02);float v=(1.-smoothstep(.6,2.6,yy))*smoothstep(tw,tw*.3,abs(p.x-c.x-wv))*step(-1.,yy)*smoothstep(-1.,-.6,yy)*(1.-smoothstep(1.6,2.6,yy-(T-.2)*1.5+1.))*aw*(1.-inCard*.85);o=over(vec4(vec3(.01)*v,v*.9),o);}}}
 // 2) la vague de ténèbres qui part de la lame et envahit l'écran
 float wt=T-1.38;float front=0.;
 if(wt>0.){float W=wt*1.9+.01;float rec=1.-smoothstep(2.35,3.2,T);float edgeN=fbm(vec2(along*6.,T*2.))*.12;float inW=smoothstep(W+.04,W-.06,abs(across)+edgeN)*rec;vec2 kt=abs(p-tg)/k;float spot=1.-.62*smoothstep(1.35,.95,max(kt.x,kt.y));inW*=spot;
  float curtain=fbm(vec2(across*34.,T*.4+uv.y*.6))*.5+fbm(vec2(across*90.,uv.y*2.))*.25;vec3 dc=vec3(.012)+vec3(.22)*smoothstep(.5,.95,curtain)*smoothstep(.15,1.,uv.y);o=over(vec4(dc*inW,inW*.96),o);
  front=exp(-pow((abs(across)-W)/(.03+wt*.02),2.))*rec*step(.0,1.);
  // fumée blanche au front de la vague (surtout en bas, comme dans l'animé)
  float sm=fbm(vec2(across*7.+T,uv.y*5.-T*.8))*1.2;float smoke=front*smoothstep(.62,.0,uv.y)*smoothstep(.35,.75,sm)*1.1+smoothstep(W+.15,W-.02,abs(across))*smoothstep(.22,.0,uv.y)*smoothstep(.5,.85,sm)*rec*.8;o=over(vec4(vec3(.92,.93,.95)*smoke,clamp(smoke,0.,1.)),o);}
 // 3) la lame noire : une ligne droite qui part d'Ichigo et traverse l'adversaire jusqu'au bord de l'écran
 {float tl=T-.98;if(tl>0.&&tl<2.3){float L=mix(0.,dist+2.,smoothstep(0.,.16,tl));float on=step(0.,along)*step(along,L);float th=k.y*(.012+.03*exp(-tl*5.));float d=abs(across);float core=smoothstep(th,th*.4,d)*on;float halo=exp(-d/(k.y*.05))*on*(1.-smoothstep(.2,1.4,tl))*.8;float fade=1.-smoothstep(1.4,2.3,tl);
  o=over(vec4(vec3(.85,.88,.95)*halo,halo*fade),o);o=over(vec4(vec3(0.)*core,core*fade),o);
  float tip=exp(-pow((along-L)/(k.y*.08),2.))*exp(-d*d/(k.y*k.y*.004))*(1.-smoothstep(.12,.22,tl));o=over(vec4(vec3(1.)*tip,tip),o);}}
 // 4) l'impact : fente blanche verticale sur l'adversaire, éclats
 {float ti=T-1.16;if(ti>0.&&ti<1.2){vec2 d=p-tg;float ac=dot(d,nrm),al=dot(d,dir);float slit=exp(-ac*ac/(k.y*k.y*(.00015+ti*.0012)))*smoothstep(k.y*1.5,k.y*.3,abs(al))*exp(-ti*3.5);o=over(vec4(vec3(1.)*slit,slit),o);
  float fl=exp(-ti*10.)*exp(-dot(d,d)/(k.y*k.y*.6));o=over(vec4(vec3(1.)*fl,fl*.7),o);
  for(int i=0;i<14;i++){float fi=float(i);float an=hash(vec2(fi,3.))*6.2832;float sp=.25+.5*hash(vec2(fi,8.));vec2 sp2=tg+vec2(cos(an),sin(an))*sp*ti*.6;float sz=k.y*(.012+.012*hash(vec2(fi,1.)));float pt=smoothstep(sz,0.,length(p-sp2))*(1.-smoothstep(.3,1.,ti));o=over(vec4(vec3(1.)*pt,pt),o);}}}
 {float tl2=T-1.2;if(tl2>0.&&tl2<1.9){vec2 kt=abs(p-tg)/k;float m=max(kt.x,kt.y);float rimL=exp(-pow((m-1.01)/.035,2.))*(1.-smoothstep(1.2,1.9,tl2))*smoothstep(0.,.15,tl2)*.75;o=over(vec4(vec3(.95)*rimL,rimL),o);}}
 // 5) les piliers noirs se retirent vers le ciel
 {float tr=T-2.15;if(tr>0.){float rec=1.-smoothstep(.9,1.4,tr);vec2 top=vec2(p.x*.6,.95);float an=atan(p.x-top.x*0.,(.9-p.y));float ray=smoothstep(.55,.95,fbm(vec2(an*9.,tr*.6)))*smoothstep(-.6,.5,p.y-(.5-tr*.9))*rec;o=over(vec4(vec3(.02)*ray,ray*.75),o);}}
 gl_FragColor=o;}`;
const DOMINATION_FRAG=TF_HEAD+`
/* Makima · DOMINATION (3,6 s) : ondes hypnotiques aux anneaux dorés autour de Makima, deux lourdes chaînes de fer rougeoyant
   qui fondent sur la cible et l'enserrent, fils de marionnette qui la tiennent depuis le ciel, puis entaille forcée vers son allié */
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float zz(float x,float s){float i=floor(x),f=fract(x);return mix(hash(vec2(i,s)),hash(vec2(i+1.,s)),f)-.5;}
/* distance à un éclair A→B : déplacement latéral anguleux (3 octaves de bruit linéaire par morceaux), nul aux extrémités */
float bolt(vec2 p,vec2 A,vec2 B,float sd,float amp){vec2 ba=B-A;float L=max(length(ba),1e-4);vec2 dr=ba/L,nr=vec2(-dr.y,dr.x);vec2 pa=p-A;float t=dot(pa,dr)/L;float tc=clamp(t,0.,1.);
 float t2=min(tc+.004,1.);float j=(zz(tc*6.,sd)+.5*zz(tc*15.,sd+3.)+.22*zz(tc*34.,sd+7.))*sin(3.1416*tc),j2=(zz(t2*6.,sd)+.5*zz(t2*15.,sd+3.)+.22*zz(t2*34.,sd+7.))*sin(3.1416*t2);
 float sl=(j2-j)/.004*amp*1.4/L;float off=(dot(pa,nr)-j*amp*1.4)/sqrt(1.+sl*sl);float de=(t<0.?-t:t>1.?t-1.:0.)*L;return length(vec2(off,de));}
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
vec2 bz(vec2 a,vec2 b,vec2 c,float t){float u=1.-t;return u*u*a+2.*u*t*b+t*t*c;}
// une chaîne le long d'une courbe de Bézier : maillons alternés de face / de profil, fer sombre, reflets, lueur rouge
vec4 chain(vec2 p,vec2 a,vec2 m,vec2 b,float ext,float LL,float fade){vec4 o=vec4(0.);float best=1e5,bt=0.;vec2 bn=vec2(0.);for(int i=0;i<24;i++){float t1=float(i)/24.,t2=float(i+1)/24.;if(t1>ext)break;vec2 a1=bz(a,m,b,t1),b1=bz(a,m,b,min(t2,ext));vec2 pa=p-a1,ba=b1-a1;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float d=length(pa-ba*h);if(d<best){best=d;bt=mix(t1,min(t2,ext),h);bn=normalize(vec2(-ba.y,ba.x));}}
 if(best>LL*.9)return o;float along=bt*length(b-a)*1.25;float sd=dot(p-bz(a,m,b,bt),bn);float k=floor(along/LL);float f=fract(along/LL)-.5;vec2 q=vec2(f*LL,sd);float face=1.-mod(k,2.);
 float dl=face>.5?abs(sdRB(q,vec2(LL*.62,LL*.34),LL*.3))-LL*.085:sdRB(q,vec2(LL*.62,LL*.07),LL*.06);float m2=smoothstep(LL*.04,0.,dl);
 float sh=face>.5?.55+.45*smoothstep(LL*.3,-LL*.3,q.y):.4+.3*smoothstep(LL*.07,-LL*.07,q.y);vec3 iron=mix(vec3(.04,.035,.04),vec3(.46,.42,.44),sh);float glint=pow(max(0.,sin(along/LL*1.7-T*9.)),24.);iron+=vec3(1.,.35,.18)*glint*.6+vec3(.8,.12,.08)*exp(-abs(dl)/(LL*.06))*.18;
 o=vec4(iron*m2,m2)*fade;float gl=exp(-max(dl,0.)/(LL*.35))*.22*fade;o=over(o,vec4(vec3(.7,.05,.05)*gl,gl));return o;}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.),ct=(S0-.5)*vec2(asp,1.),vt=(S1-.5)*vec2(asp,1.);vec2 k=K;vec4 o=vec4(0.);
 vec3 gold=vec3(1.,.8,.36),crim=vec3(.8,.06,.08);
 // voile cramoisi + vignette
 float dk=win(T,0.,3.5,.35);float vig=smoothstep(.3,1.,length((uv-.5)*vec2(asp*.8,1.)));o=vec4(mix(vec3(.09,0.,.015),vec3(.01,0.,0.),vig),(.34+.3*vig)*dk);
 // 1) ondes hypnotiques : anneaux dorés concentriques qui partent de Makima (comme les anneaux de ses yeux)
 {float aw=win(T,.0,2.2,.3);if(aw>0.){vec2 d=p-c;float r=length(d*vec2(1.,1.1));float w=0.;for(int i=0;i<5;i++){float tt=T*1.15-float(i)*.22;if(tt>0.){float R0=tt*.62;w+=exp(-pow((r-R0)/(.004+.006*tt),2.))*(1.-smoothstep(.2,1.,tt))*(.9-float(i)*.12);}}float a=w*aw;o=over(vec4(gold*a,a*.85),o);
  float halo=exp(-r/(k.y*.9))*aw*.35;o=over(vec4(crim*halo,halo),o);
  // petit œil aux anneaux au-dessus de la tête de Makima
  vec2 e=p-(c+vec2(0.,k.y*1.25));float er=length(e*vec2(1.,1.));float eo=smoothstep(.0,.35,T)*(1.-smoothstep(1.7,2.2,T));float lid=abs(e.y)-k.y*.16*eo*(1.-pow(min(abs(e.x)/(k.x*.75),1.),2.));float inE=smoothstep(.003,-.003,lid)*step(abs(e.x),k.x*.75);float rg=smoothstep(.6,.95,.5+.5*cos(er/k.y*120.));vec3 iris=mix(vec3(1.,.78,.3),vec3(.45,.16,.05),rg);iris=mix(iris,vec3(.1,0.,0.),smoothstep(k.y*.035,k.y*.025,er));float ia=inE*smoothstep(k.y*.17,k.y*.15,er)*aw;o=over(vec4(iris*ia,ia),o);float lr=exp(-pow(lid/(k.y*.008),2.))*step(abs(e.x),k.x*.75)*aw*eo;o=over(vec4(vec3(.05,0.,0.)*lr+gold*lr*.3,lr*.9),o);}}
 // sceau de contrôle qui tourne sous Makima (cercle à graduations et anneaux)
 {float aw=win(T,.05,2.6,.3);if(aw>0.){vec2 d=(p-c-vec2(0.,-k.y*.95))*vec2(1.,2.6);float r=length(d),an=atan(d.y,d.x);float R0=k.x*1.5*smoothstep(.0,.45,T);float ring=exp(-pow((r-R0)/(k.y*.012),2.))+exp(-pow((r-R0*.82)/(k.y*.008),2.))*.8;float tick=smoothstep(.97,1.,cos(an*24.+T*1.5))*step(R0*.84,r)*step(r,R0*.98);float runes=step(.55,hash(vec2(floor((an+T*.8)*7.),2.)))*exp(-pow((r-R0*.91)/(k.y*.01),2.))*.8;float a=(ring+tick+runes)*aw;o=over(vec4(vec3(1.,.78,.35)*a,a*.8),o);float g=exp(-r/(R0+.001)*2.)*aw*.18;o=over(vec4(vec3(.8,.05,.08)*g,g),o);}}
 // 2) deux lourdes chaînes de Makima vers la cible
 {float tc=T-.62;if(tc>0.&&tc<1.95){float ext=smoothstep(0.,.34,tc);float fade=1.-smoothstep(1.4,1.95,tc);float LL=k.y*.15;
  for(int j=0;j<2;j++){float sgn=float(j)*2.-1.;vec2 a=c+vec2(sgn*k.x*.5,k.y*.3);vec2 b=ct+vec2(sgn*k.x*.55,-k.y*.15);vec2 m=(a+b)*.5+vec2(sgn*k.x*1.2,-k.y*.25*(1.-ext)+k.y*.15);m+=vec2(sin(T*5.+sgn)*k.x*.12,cos(T*4.)*k.y*.05)*(1.-smoothstep(.2,.5,tc));o=over(chain(p,a,m,b,ext,LL,fade),o);
   vec2 tipP=bz(a,m,b,ext),tipD=normalize(bz(a,m,b,ext)-bz(a,m,b,max(ext-.05,0.)));vec2 tn=vec2(-tipD.y,tipD.x);float al2=dot(p-tipP,tipD),ac2=abs(dot(p-tipP,tn));float bl=step(-LL*1.1,al2)*step(al2,LL*.9)*smoothstep(0.,LL*.03,(LL*.38)*(1.-clamp((al2+LL*.2)/(LL*1.1),0.,1.))*step(-LL*.2,al2)+LL*.12*step(al2,-LL*.2)-ac2);vec3 bc2=mix(vec3(.25,.22,.24),vec3(.95,.9,.92),smoothstep(LL*.3,0.,ac2))+vec3(1.,.3,.2)*.15;o=over(vec4(bc2*bl*fade,bl*fade),o);}
  // la chaîne s'enroule autour de la carte ciblée
  float wr=smoothstep(.3,.55,tc);if(wr>0.){vec2 q=(p-ct)/k;float an=atan(q.y,q.x);float r=length(q*vec2(1.,.82));float band=abs(r-1.08-.05*sin(an*2.+T*3.));float kk=floor((an+3.1416)/6.2832*26.);float f=fract((an+3.1416)/6.2832*26.)-.5;float face=1.-mod(kk,2.);float dl=face>.5?abs(length(vec2(f*1.6,band/.07)))-.55:abs(band)/.03-1.;float m2=smoothstep(.25,0.,dl)*step(band,.11)*step((an+3.1416)/6.2832,wr)*fade;o=over(vec4(mix(vec3(.12,.08,.08),vec3(.7,.6,.55),.5+.5*sin(an*26.))*m2,m2),o);}}}
 // 3) fils de marionnette tirés depuis le ciel jusqu'à la cible
 {float tf=T-1.2;if(tf>0.&&tf<1.25){float fade=smoothstep(0.,.12,tf)*(1.-smoothstep(.9,1.25,tf));for(int i=0;i<4;i++){float fi=float(i);vec2 a=vec2(ct.x+(fi-1.5)*k.x*.55+sin(T*3.+fi)*k.x*.08,.62);vec2 b=ct+vec2((fi-1.5)*k.x*.5,k.y*(.55-abs(fi-1.5)*.15))+vec2(sin(T*14.+fi)*k.x*.03,0.);float d=seg(p,a,b);float th=smoothstep(k.y*.006,0.,d)*fade;o=over(vec4(mix(gold,vec3(1.),.4)*th,th*.85),o);float g=exp(-d/(k.y*.02))*.25*fade;o=over(vec4(crim*g,g),o);}}}
 // 4) la frappe forcée : entaille rouge en arc vers l'allié (ou implosion sur elle-même)
 {float ts=T-1.95;float selfHit=step(length(vt-ct),.001);if(ts>0.&&ts<1.1){if(selfHit<.5){float head=smoothstep(0.,.18,ts);vec2 mid=(ct+vt)*.5+vec2(0.,k.y*.6);float d=1e5;for(int i=0;i<12;i++){float t1=float(i)/12.,t2=float(i+1)/12.;if(t1>head)break;d=min(d,seg(p,bz(ct,mid,vt,t1),bz(ct,mid,vt,min(t2,head))));}float w=k.y*(.03+.06*exp(-ts*6.));float sl=smoothstep(w,0.,d)*(1.-smoothstep(.25,.7,ts));o=over(vec4(mix(crim,vec3(1.,.85,.85),smoothstep(w,0.,d*2.))*sl,sl),o);float gl=exp(-d/(k.y*.1))*(1.-smoothstep(.2,.7,ts))*.5;o=over(vec4(crim*gl,gl),o);}
  float ti=ts-(selfHit>.5?.05:.18);if(ti>0.){vec2 d=p-vt;float r=length(d);float fl=exp(-ti*8.)*exp(-r*r/(k.y*k.y*.5));o=over(vec4(vec3(1.,.75,.75)*fl,fl*.8),o);float ring=exp(-pow((r-ti*.5)/(.006+ti*.02),2.))*(1.-smoothstep(.2,.8,ti));o=over(vec4(crim*ring,ring),o);
   for(int i=0;i<12;i++){float fi=float(i);float an=hash(vec2(fi,7.))*6.2832;vec2 sp=vt+vec2(cos(an),sin(an))*(.2+.5*hash(vec2(fi,2.)))*ti*.7;float pt=smoothstep(k.y*.02,0.,length(p-sp))*(1.-smoothstep(.25,.9,ti));o=over(vec4(vec3(.9,.05,.05)*pt,pt),o);}}}}
 gl_FragColor=o;}`;
const ARSENAL_FRAG=TF_HEAD+`
uniform float M;
/* Toji · ARSENAL (3,3 s) : le fléau-ver de l'inventaire (gros ver annelé violacé) s'enroule autour de Toji et recrache ses trois outils maudits
   vers la droite de la carte ; Toji fond sur la cible (traînées directionnelles, image rémanente) et frappe en croix avec la lance céleste inversée */
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float zz(float x,float s){float i=floor(x),f=fract(x);return mix(hash(vec2(i,s)),hash(vec2(i+1.,s)),f)-.5;}
/* distance à un éclair A→B : déplacement latéral anguleux (3 octaves de bruit linéaire par morceaux), nul aux extrémités */
float bolt(vec2 p,vec2 A,vec2 B,float sd,float amp){vec2 ba=B-A;float L=max(length(ba),1e-4);vec2 dr=ba/L,nr=vec2(-dr.y,dr.x);vec2 pa=p-A;float t=dot(pa,dr)/L;float tc=clamp(t,0.,1.);
 float t2=min(tc+.004,1.);float j=(zz(tc*6.,sd)+.5*zz(tc*15.,sd+3.)+.22*zz(tc*34.,sd+7.))*sin(3.1416*tc),j2=(zz(t2*6.,sd)+.5*zz(t2*15.,sd+3.)+.22*zz(t2*34.,sd+7.))*sin(3.1416*t2);
 float sl=(j2-j)/.004*amp*1.4/L;float off=(dot(pa,nr)-j*amp*1.4)/sqrt(1.+sl*sl);float de=(t<0.?-t:t>1.?t-1.:0.)*L;return length(vec2(off,de));}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.),tg=(S0-.5)*vec2(asp,1.);vec2 k=K;vec4 o=vec4(0.);
 float dk=win(T,0.,3.2,.3);float vig=smoothstep(.35,1.,length((uv-.5)*vec2(asp*.8,1.)));o=vec4(vec3(.0,.01,.008),(.26+.3*vig)*dk);
 // 1) le fléau-ver est l'image découpée (CSS .toji-worm) : ici seulement une ombre violacée derrière la carte
 {float aw=win(T,.05,1.6,.25);vec2 q=(p-c-vec2(k.x*.6,k.y*1.25))/k.y;float g=exp(-dot(q,q)*3.)*aw*.25;o=over(vec4(vec3(.25,.08,.3)*g,g),o);}
 // 2) les trois outils sortent de la bouche et filent se ranger à droite de la carte
 {float te=T-.85;if(te>0.&&te<1.){for(int i=0;i<3;i++){float fi=float(i);vec2 from=c+vec2(k.x*.68,k.y*1.4);vec2 to=c+vec2(k.x*1.22,k.y*(.78-fi*.78));float h=smoothstep(fi*.15,fi*.15+.28,te);vec2 mid=(from+to)*.5+vec2(k.x*.4,k.y*.25);vec2 cur=mix(mix(from,mid,h),mix(mid,to,h),h);float d=1e5;for(int s2=0;s2<8;s2++){float t1=float(s2)/8.*h,t2=float(s2+1)/8.*h;d=min(d,seg(p,mix(mix(from,mid,t1),mix(mid,to,t1),t1),mix(mix(from,mid,t2),mix(mid,to,t2),t2)));}
  vec3 col=i==0?vec3(.7,1.,.82):i==1?vec3(.95,.95,1.):vec3(1.,.42,.32);float fade=step(.01,h)*(1.-smoothstep(.55,1.,te));float tr=smoothstep(k.y*.035,0.,d)*fade*.8;o=over(vec4(col*tr,tr),o);float hd=exp(-dot(p-cur,p-cur)/(k.y*k.y*.006))*fade;o=over(vec4(col*hd,hd),o);
  float land=te-(fi*.15+.28);if(land>0.&&land<.3){float rr=length(p-to);float ring=exp(-pow((rr-land*.25)/(.004+land*.01),2.))*(1.-land/.3);o=over(vec4(col*ring,ring),o);}}}}
 // 3) ruée : traînées dans l'axe de la course, puis impact en croix avec la lance
 {float tr=T-1.3;vec2 dir=normalize(tg-c+vec2(0.,.0001)),nrm=vec2(-dir.y,dir.x);if(tr>0.&&tr<.4){float al=dot(p-c,dir),ac=dot(p-c,nrm);float L=length(tg-c);float lane=floor(ac/(k.x*.12));float h=hash(vec2(lane,5.));float st=step(.55,h)*smoothstep(k.x*.05,0.,abs(fract(ac/(k.x*.12))-.5)*k.x*.12)*step(0.,al)*step(al,L)*smoothstep(k.x*1.3,0.,abs(ac));float head=smoothstep(0.,.22,tr)*L;st*=smoothstep(head-L*.6,head,al)*step(al,head)*(1.-smoothstep(.3,.4,tr));o=over(vec4(vec3(.9,.95,1.)*st,st*.7),o);}
  float ti=T-1.55;vec3 wc=M<1.5?vec3(.6,1.,.75):M<2.5?vec3(1.,.32,.3):vec3(1.,.8,.35);if(ti>0.&&ti<1.3){vec2 d=p-tg;float r=length(d);float fl=exp(-ti*9.)*exp(-r*r/(k.y*k.y*.55));o=over(vec4(mix(vec3(1.),wc,.35)*fl,fl*.85),o);
   for(int s2=0;s2<2;s2++){if(M>2.5||(M>1.5&&s2==1))continue;vec2 ax=normalize(s2==0?vec2(1.,.85):vec2(1.,-.85));float x=abs(dot(d,vec2(-ax.y,ax.x))),along=abs(dot(d,ax));float w=k.y*(.01+.03*exp(-ti*7.));float cut=smoothstep(w,0.,x)*smoothstep(k.y*1.35,k.y*.2,along)*(1.-smoothstep(.12,.55,ti))*step(float(s2)*.06,ti);o=over(vec4(vec3(1.)*cut,cut),o);float g=exp(-x/(k.y*.05))*smoothstep(k.y*1.4,0.,along)*(1.-smoothstep(.1,.5,ti))*.5*step(float(s2)*.06,ti);o=over(vec4(wc*g,g),o);}if(M>2.5){float sw=exp(-pow((r-ti*.7)/(.01+ti*.05),2.))*(1.-smoothstep(.15,.6,ti));o=over(vec4(wc*sw,sw),o);float cr=step(.62,fbm(vec2(atan(d.y,d.x)*4.,r*14.)))*smoothstep(k.y*1.1,k.y*.3,r)*smoothstep(0.,.05,ti)*(1.-smoothstep(.5,1.2,ti))*.5;o=over(vec4(wc*cr,cr),o);}
   float ring=exp(-pow((r-ti*.45)/(.005+ti*.016),2.))*(1.-smoothstep(.2,.7,ti));o=over(vec4(wc*ring,ring*.8),o);
   for(int i=0;i<14;i++){float fi=float(i);float an=hash(vec2(fi,4.))*6.2832;vec2 sp=tg+vec2(cos(an),sin(an))*(.15+.45*hash(vec2(fi,6.)))*ti*.8-vec2(0.,.3*ti*ti);float pt=smoothstep(k.y*.022,0.,length(p-sp))*(1.-smoothstep(.3,1.,ti));o=over(vec4(vec3(.85,.9,.95)*pt,pt),o);}}
  // soin de la lance céleste : volutes vertes qui remontent sur Toji
  float th=T-1.7;if(M<1.5&&th>0.&&th<1.2){vec2 q=p-c;vec2 cell=vec2(q.x*15.,q.y*9.-th*5.);vec2 id=floor(cell);float hh=hash(id);float sp=step(.82,hh)*smoothstep(.14,0.,length(fract(cell)-.5))*smoothstep(k.x*1.25,k.x*.4,abs(q.x))*smoothstep(k.y*1.4,k.y*.1,abs(q.y))*(1.-smoothstep(.7,1.2,th));o=over(vec4(vec3(.45,1.,.62)*sp,sp),o);float gl=exp(-dot(q,q)/(k.y*k.y*1.4))*win(th,0.,1.1,.3)*.22;o=over(vec4(vec3(.3,1.,.5)*gl,gl),o);}}
 gl_FragColor=o;}`;
const NEANT_FRAG=TF_HEAD+`
/* Zeno · NÉANT (3,4 s) : claquement de doigts (étincelle, rayons, ondes), un dôme d'effacement blanc à franges irisées engloutit la ligne adverse,
   éclair blanc total, puis chaque carte se fissure de lumière et part en éclats lumineux qui s'élèvent */
vec2 h2(vec2 p){return vec2(hash(p),hash(p+17.3));}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.);vec2 k=K;vec4 o=vec4(0.);
 vec3 wb=vec3(.9,.95,1.),cy=vec3(.5,.85,1.),mg=vec3(1.,.6,.95);
 vec2 f0=(S0-.5)*vec2(asp,1.),f1=(S1-.5)*vec2(asp,1.),f2=(S2-.5)*vec2(asp,1.);vec2 ctr=N>2.5?(f0+f1+f2)/3.:N>1.5?(f0+f1)*.5:f0;
 // voile qui pâlit tout l'écran, plus fort à l'effacement
 float flash=exp(-pow((T-1.2)/.1,2.));float veil=win(T,.3,3.1,.4)*.14+flash*.55;o=vec4(wb*veil,veil);
 // 1) claquement : étincelle + rayons + deux ondes qui plissent l'espace
 {vec2 hp=c+vec2(k.x*.35,k.y*1.12);float ts=T-.32;if(ts>-.05&&ts<.55){float d=length(p-hp);float sp=exp(-d*d/(k.y*k.y*.008))*exp(-abs(ts)*12.);float an=atan(p.y-hp.y,p.x-hp.x);float rays=(pow(max(0.,cos(an*3.)),40.)+pow(max(0.,cos(an*3.+1.05)),60.))*exp(-d/(k.y*.6))*exp(-abs(ts)*8.);o=over(vec4(vec3(1.)*(sp+rays),clamp(sp+rays,0.,1.)),o);}
  if(ts>0.&&ts<1.5){float r=length(p-hp);for(int i=0;i<3;i++){float tt=ts-float(i)*.09;if(tt>0.){float R0=tt*1.3;float ring=exp(-pow((r-R0)/(.003+tt*.012),2.))*(1.-smoothstep(.4,1.4,tt))*(1.-float(i)*.25);vec3 col=i==0?wb:i==1?cy:mg;o=over(vec4(col*ring,ring*.7),o);}}}}
 // 2) le dôme d'effacement : sphère blanche à franges irisées qui grossit sur la ligne adverse
 {float td=T-.5;if(td>0.&&td<1.1){float grow=smoothstep(0.,.7,td);float span=max(max(length(f0-ctr),length(f1-ctr)),length(f2-ctr))+k.x*1.6;float R0=mix(k.y*.2,span,grow);vec2 d=(p-ctr)*vec2(1.,1.25);float r=length(d);float an=atan(d.y,d.x);float wob=.012*sin(an*7.+T*9.)+.01*fbm(vec2(an*3.,T*3.));float fade=1.-smoothstep(.62,1.05,td);
   float inside=smoothstep(R0+wob,R0-.02+wob,r)*(.18+.25*grow)*fade;float edgeW=exp(-pow((r-R0-wob)/.012,2.))*fade;float edgeC=exp(-pow((r-R0-wob-.018)/.012,2.))*fade;float edgeM=exp(-pow((r-R0-wob+.018)/.012,2.))*fade;
   o=over(vec4(wb*inside,inside),o);o=over(vec4(cy*edgeC*.8,edgeC*.6),o);o=over(vec4(mg*edgeM*.6,edgeM*.45),o);o=over(vec4(vec3(1.)*edgeW,edgeW),o);
   float lines=smoothstep(.75,1.,sin((r-T*.4)*140.))*smoothstep(R0,R0*.3,r)*.12*fade;o=over(vec4(wb*lines,lines),o);}}
 // éclair d'effacement total
 o=over(vec4(vec3(1.)*flash*.6,flash*.6),o);
 // 3) chaque carte se fissure de lumière puis part en éclats qui montent
 for(int i=0;i<3;i++){if(float(i)>=N)break;vec2 f=i==0?f0:i==1?f1:f2;vec2 q=(p-f)/k;float te=T-1.2-float(i)*.05;
  if(te>-.25&&te<2.){float inCard=step(abs(q.x),1.)*step(abs(q.y),1.);
   // fissures (diagramme de Voronoï) qui s'allument juste avant l'effacement
   vec2 g=q*vec2(2.,3.)+float(i)*7.;vec2 gi=floor(g),gf=fract(g);float d1=8.,d2=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o2=vec2(float(x),float(y));vec2 pt=o2+h2(gi+o2)*.8+.1;float dd=length(pt-gf);if(dd<d1){d2=d1;d1=dd;}else if(dd<d2)d2=dd;}
   float crack=smoothstep(.07,.0,d2-d1)*inCard*smoothstep(-.25,.0,te)*(1.-smoothstep(.15,.6,te));o=over(vec4(mix(cy,vec3(1.),.6)*crack,crack),o);
   float glow=inCard*exp(-pow(te/.12,2.))*.55;o=over(vec4(vec3(1.)*glow,glow),o);
   // éclats lumineux
   for(int sI=0;sI<14;sI++){float fs=float(sI)+float(i)*20.;vec2 st=vec2(hash(vec2(fs,1.))*2.-1.,hash(vec2(fs,2.))*2.-1.)*.85;float tt=max(te-.02,0.);vec2 vel=vec2((st.x)*.4+(hash(vec2(fs,4.))-.5)*.5,1.+hash(vec2(fs,3.))*1.4);vec2 cpos=st+vel*tt*1.1;vec2 lq=q-cpos;float ang=tt*(hash(vec2(fs,5.))-.5)*8.;lq=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*lq;vec2 sz=vec2(.09+.08*hash(vec2(fs,6.)),.07+.06*hash(vec2(fs,7.)))*(1.-smoothstep(.3,1.6,tt));float sh=step(abs(lq.x),sz.x)*step(abs(lq.y),sz.y)*step(0.,te)*(1.-smoothstep(1.,1.7,tt));float rimS=sh*(1.-step(abs(lq.x),sz.x*.6)*step(abs(lq.y),sz.y*.6));o=over(vec4(mix(wb,cy,hash(vec2(fs,9.)))*sh*.85+vec3(1.)*rimS*.3,sh*.9),o);}
   // halo cyan résiduel
   float res=exp(-dot(q*vec2(1.,.75),q*vec2(1.,.75))*.9)*win(te,0.,1.6,.4)*.22;o=over(vec4(cy*res,res),o);}}
 gl_FragColor=o;}`;
const OVERLORD_FRAG=TF_HEAD+`
uniform float M;
/* Ainz · OVERLORD (3,6 s) : aura de mort violette, cercles magiques runiques sous Ainz, les sept joyaux du sceptre s'allument,
   un flot d'âmes vert-violet file vers l'allié tombé qui se relève (M=1) ; ou un bouclier de mort se referme sur Ainz (M=2) */
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float zz(float x,float s){float i=floor(x),f=fract(x);return mix(hash(vec2(i,s)),hash(vec2(i+1.,s)),f)-.5;}
/* distance à un éclair A→B : déplacement latéral anguleux (3 octaves de bruit linéaire par morceaux), nul aux extrémités */
float bolt(vec2 p,vec2 A,vec2 B,float sd,float amp){vec2 ba=B-A;float L=max(length(ba),1e-4);vec2 dr=ba/L,nr=vec2(-dr.y,dr.x);vec2 pa=p-A;float t=dot(pa,dr)/L;float tc=clamp(t,0.,1.);
 float t2=min(tc+.004,1.);float j=(zz(tc*6.,sd)+.5*zz(tc*15.,sd+3.)+.22*zz(tc*34.,sd+7.))*sin(3.1416*tc),j2=(zz(t2*6.,sd)+.5*zz(t2*15.,sd+3.)+.22*zz(t2*34.,sd+7.))*sin(3.1416*t2);
 float sl=(j2-j)/.004*amp*1.4/L;float off=(dot(pa,nr)-j*amp*1.4)/sqrt(1.+sl*sl);float de=(t<0.?-t:t>1.?t-1.:0.)*L;return length(vec2(off,de));}
vec2 bz(vec2 a,vec2 b,vec2 c,float t){float u=1.-t;return u*u*a+2.*u*t*b+t*t*c;}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.),tg=(S0-.5)*vec2(asp,1.);vec2 k=K;vec4 o=vec4(0.);
 vec3 vio=vec3(.62,.32,1.),soul=vec3(.45,1.,.7),gold=vec3(1.,.82,.4);
 float dk=win(T,0.,3.5,.35);float vig=smoothstep(.3,1.,length((uv-.5)*vec2(asp*.8,1.)));vec2 stv=(p-(c+vec2(-k.x*1.02,k.y*.35)))/k.y;float clear=1.-.85*exp(-length(stv*vec2(2.,.7))*1.6);o=vec4(mix(vec3(.04,.0,.07),vec3(.0),vig),(.32+.3*vig)*dk*clear);
 // 1) aura de mort discrète : volutes sombres à liseré violet qui montent surtout côté droit et au-dessus, jamais sur le sceptre (à gauche)
 {float aw=win(T,.05,2.9,.3);vec2 q=(p-c)/k.y;vec2 kd=abs(p-c)/k;float inCard=1.-smoothstep(.9,1.02,max(kd.x,kd.y));vec2 e=q*vec2(k.y/max(k.x,.001)*.95,.85);float r=length(e);float n=fbm(vec2(atan(e.x,e.y)*3.,r*2.3-T*3.))+.4*fbm(vec2(q.x*8.,q.y*4.-T*5.));float sh=.9+.3*n-r+max(q.y,0.)*.22;
  vec2 st=(p-(c+vec2(-k.x*1.02,k.y*.35)))/k.y;float staffMask=1.-smoothstep(.12,.32,abs(st.x))*0.-(1.-smoothstep(.1,.3,abs(st.x)))*smoothstep(-1.,-.6,st.y)*(1.-smoothstep(1.,1.3,st.y));
  float body=smoothstep(0.,.22,sh)*aw*(1.-inCard*.97)*max(staffMask,0.);float rim=smoothstep(0.,.04,sh)*(1.-smoothstep(.04,.13,sh))*aw*(1.-inCard)*max(staffMask,0.);o=over(vec4(vec3(.02,0.,.04)*body,body*.4),o);o=over(vec4(vio*rim,rim*.22),o);
  // volutes qui s'élèvent
  for(int i=0;i<4;i++){float fi=float(i);float x0=(fi-1.)*k.x*.55+k.x*.15;float yy=(p.y-c.y)/k.y;float wv=x0+sin(yy*3.-T*3.+fi*1.9)*k.x*.18;float tw=k.x*max(.07-.015*yy,.02);float v=smoothstep(tw,tw*.2,abs(p.x-c.x-wv))*(1.-smoothstep(.8,2.2,yy))*smoothstep(.85,1.05,yy)*(1.-smoothstep(1.6,2.2,yy-(T-.3)*1.2+.8))*aw;o=over(vec4(mix(vec3(.05,0.,.08),vio,.35)*v,v*.55),o);}
  // halo doré autour du sceptre pour le mettre en valeur
  float sg=exp(-length(st*vec2(2.2,.55))*2.2)*aw*.35;o=over(vec4(mix(vec3(1.,.82,.4),vio,.3)*sg,sg),o);}
 // 2) cercles magiques runiques sous Ainz (deux anneaux qui tournent en sens inverse)
 {float aw=win(T,.1,3.2,.35);vec2 d=(p-c-vec2(0.,-k.y*.98))*vec2(1.,2.7);float r=length(d),an=atan(d.y,d.x);float R0=k.x*1.75*smoothstep(.1,.6,T);float a=0.;a+=exp(-pow((r-R0)/(k.y*.012),2.));a+=exp(-pow((r-R0*.86)/(k.y*.008),2.))*.8;a+=exp(-pow((r-R0*.55)/(k.y*.008),2.))*.7;
  float runeA=step(.5,hash(vec2(floor((an+T*.6)*9.),3.)))*smoothstep(R0*.88,R0*.9,r)*smoothstep(R0*.98,R0*.96,r);float runeB=step(.45,hash(vec2(floor((an-T*.9)*6.),7.)))*smoothstep(R0*.57,R0*.59,r)*smoothstep(R0*.84,R0*.82,r)*.6;float star=0.;for(int i=0;i<5;i++){float a1=T*.4+float(i)*1.2566,a2=a1+2.5133;star=max(star,exp(-pow(seg(d,vec2(cos(a1),sin(a1))*R0*.55,vec2(cos(a2),sin(a2))*R0*.55)/(k.y*.006),2.)));}
  float tot=(a+runeA*.8+runeB+star*.7)*aw;o=over(vec4(mix(vio,vec3(.9,.8,1.),.3)*tot,tot*.85),o);float g=exp(-r/(R0+.001)*1.6)*aw*.2;o=over(vec4(vio*g,g),o);}
 // 3) les sept joyaux du sceptre (au-dessus d'Ainz) s'allument un par un, puis lancent des rayons
 vec2 sp=c+vec2(-k.x*.98,k.y*1.04);
 {for(int i=0;i<7;i++){float fi=float(i);float ton=.75+fi*.07;float on=smoothstep(ton,ton+.08,T)*(1.-smoothstep(2.6,3.2,T));vec2 gp=sp+vec2((fi-3.)*k.x*.07,abs(fi-3.)*-k.y*.02);vec3 gc=i==0?vec3(.3,.6,1.):i==1?vec3(1.,.3,.25):i==2?vec3(1.,.85,.3):i==3?vec3(.9,.9,1.):i==4?vec3(.35,1.,.5):i==5?vec3(.75,.4,1.):vec3(.3,.9,1.);float gl=exp(-dot(p-gp,p-gp)/(k.y*k.y*.0025))*on;o=over(vec4(gc*gl,gl),o);float halo=exp(-length(p-gp)/(k.y*.12))*on*.35;o=over(vec4(gc*halo,halo),o);}
  float tr=T-1.3;if(tr>0.&&tr<.9){float an=atan(p.y-sp.y,p.x-sp.x);float rays=pow(max(0.,cos(an*7.+T*2.)),30.)*exp(-length(p-sp)/(k.y*.9))*win(tr,0.,.9,.25);o=over(vec4(mix(gold,vio,.4)*rays,rays*.8),o);}}
 // 4a) M=1 : flot d'âmes du sceptre vers l'allié tombé, puis il se relève dans une colonne verte-violette
 if(M<1.5){float ts=T-1.35;if(ts>0.&&ts<1.){float head=smoothstep(0.,.55,ts);vec2 mid=(sp+tg)*.5+vec2(0.,k.y*1.1);float d=1e5,al=0.;for(int i=0;i<16;i++){float t1=float(i)/16.,t2=float(i+1)/16.;if(t1>head)break;float dd=seg(p,bz(sp,mid,tg,t1),bz(sp,mid,tg,min(t2,head)));if(dd<d){d=dd;al=t1;}}float fade=1.-smoothstep(.65,1.,ts);float n=fbm(vec2(al*12.-T*6.,d/k.y*8.));float w=k.y*(.03+.04*n);float st=smoothstep(w,0.,d)*fade;o=over(vec4(mix(soul,vio,n)*st,st*.9),o);float core=exp(-d*d/(k.y*k.y*.0008))*fade;o=over(vec4(vec3(.9,1.,.95)*core,core),o);
   for(int i=0;i<10;i++){float fi=float(i);float t1=fract(ts*1.6+hash(vec2(fi,1.)))*head;vec2 pp=bz(sp,mid,tg,t1)+vec2(sin(fi*7.+T*5.),cos(fi*5.+T*4.))*k.y*.06;float sk=exp(-dot(p-pp,p-pp)/(k.y*k.y*.003))*fade;o=over(vec4(soul*sk,sk),o);}}
  float tp=T-1.95;if(tp>0.&&tp<1.6){vec2 d=p-tg;float colw=k.x*(.85+.1*sin(T*8.));float colA=smoothstep(colw,colw*.15,abs(d.x))*win(tp,0.,1.5,.3)*(.3+.7*smoothstep(-k.y*1.3,k.y*.6,d.y));float sh2=colA*(.4+.5*fbm(vec2(d.x*20.,d.y*3.-T*5.)));o=over(vec4(mix(soul,vio,.5)*sh2,sh2*.55),o);
   float fl=exp(-tp*6.)*exp(-dot(d,d)/(k.y*k.y*1.2));o=over(vec4(vec3(.85,1.,.95)*fl,fl*.8),o);float ring=exp(-pow((length(d*vec2(1.,1.2))-k.y*.8-tp*.3)/(.005+tp*.012),2.))*(1.-smoothstep(.15,.7,tp));o=over(vec4(soul*ring,ring*.8),o);
   vec2 cell=vec2(d.x/k.y*8.,d.y/k.y*6.-tp*3.);vec2 id=floor(cell);float h=hash(id);float mote=step(.84,h)*smoothstep(.2,.05,length(fract(cell)-.5))*smoothstep(k.x*1.3,k.x*.3,abs(d.x))*smoothstep(-k.y*1.2,0.,d.y)*smoothstep(k.y*2.2,k.y*.6,d.y)*win(tp,.1,1.5,.3);o=over(vec4(mix(soul,vio,h)*mote,mote),o);}}
 // 4b) M=2 : bouclier de mort qui se referme sur Ainz (hexagones violets) et crâne-sceau
 else{float ts=T-1.4;if(ts>0.&&ts<2.){vec2 d=(p-c)/k.y;float r=length(d*vec2(k.y/k.x*.7,.78));float R0=1.25;float close=smoothstep(0.,.5,ts);float fade=1.-smoothstep(1.4,2.,ts);float shell=exp(-pow((r-R0)/.025,2.))*close*fade;vec2 hx=d*6.;vec2 hq=vec2(hx.x+hx.y*.577,hx.y*1.155);vec2 hf=fract(hq)-.5;float hexA=smoothstep(.45,.5,max(abs(hf.x),abs(hf.y)))*smoothstep(R0+.05,R0-.25,r)*smoothstep(R0-.5,R0-.1,r)*close*fade*.5;o=over(vec4(vio*(shell+hexA),(shell+hexA)*.8),o);float fl=exp(-pow((ts-.5)/.08,2.))*smoothstep(R0,0.,r)*.6;o=over(vec4(vec3(.85,.7,1.)*fl,fl),o);}}
 gl_FragColor=o;}`;
const XEBEC_FRAG=TF_HEAD+`
/* Xebec · HAKI (3,2 s) : son œil s'allume, flash blanc, explosion de Haki des rois (rayons rouges et noirs en éventail, ondes de choc à bord noir,
   éclairs noirs à liseré rouge), le ciel vire au rouge sombre, puis chaque allié garde un liseré de Haki crépitant */
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float zz(float x,float s){float i=floor(x),f=fract(x);return mix(hash(vec2(i,s)),hash(vec2(i+1.,s)),f)-.5;}
/* distance à un éclair A→B : déplacement latéral anguleux (3 octaves de bruit linéaire par morceaux), nul aux extrémités */
float bolt(vec2 p,vec2 A,vec2 B,float sd,float amp){vec2 ba=B-A;float L=max(length(ba),1e-4);vec2 dr=ba/L,nr=vec2(-dr.y,dr.x);vec2 pa=p-A;float t=dot(pa,dr)/L;float tc=clamp(t,0.,1.);
 float t2=min(tc+.004,1.);float j=(zz(tc*6.,sd)+.5*zz(tc*15.,sd+3.)+.22*zz(tc*34.,sd+7.))*sin(3.1416*tc),j2=(zz(t2*6.,sd)+.5*zz(t2*15.,sd+3.)+.22*zz(t2*34.,sd+7.))*sin(3.1416*t2);
 float sl=(j2-j)/.004*amp*1.4/L;float off=(dot(pa,nr)-j*amp*1.4)/sqrt(1.+sl*sl);float de=(t<0.?-t:t>1.?t-1.:0.)*L;return length(vec2(off,de));}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;/* 30/11 (Kasugi : Xebec « horrible » sur mobile) · arène en hauteur (téléphone) : les tailles se mesurent sur la largeur, pas sur la hauteur (avant : ondes et rayons 2 à 3× trop grands, tout l'écran rouge) */float sc=min(1.,asp);vec2 p=(uv-.5)*vec2(asp,1.)/sc,c=(C-.5)*vec2(asp,1.)/sc;vec2 k=K/sc;vec4 o=vec4(0.);
 vec3 red=vec3(1.,.1,.14),deep=vec3(.35,0.,.03),blk=vec3(.01,0.,.0);
 vec2 d=p-c;float r=length(d),an=atan(d.y,d.x);
 // fond : assombrissement puis ciel rouge sombre pendant l'explosion
 float dk=win(T,0.,3.1,.3);float boom=win(T,.52,1.9,.25);float vig=smoothstep(.3,1.05,length((uv-.5)*vec2(asp*.8,1.)));o=vec4(mix(mix(vec3(.03,0.,.01),deep,boom*(1.-vig*.6)),vec3(0.),vig*.6),(.35+.25*vig+.22*boom)*dk);
 // 1) l'œil de Xebec s'illumine
 {float te=T-.15;if(te>-.05&&te<.5){vec2 ep=c+vec2(k.x*.18,k.y*.55);vec2 q=(p-ep)/vec2(k.x*.5,k.y*.05);float gl=exp(-dot(q,q))*exp(-abs(te)*7.)*1.4;float st=exp(-abs(p.y-ep.y)/(k.y*.01))*smoothstep(k.x*2.,0.,abs(p.x-ep.x))*exp(-abs(te)*9.);o=over(vec4(red*(gl+st),clamp(gl+st,0.,1.)),o);}}
 // 2) flash blanc puis éventail de rayons rouges et noirs
 {float fl=exp(-pow((T-.46)/.05,2.));o=over(vec4(vec3(1.)*fl*.8,fl*.8),o);
  float tr=T-.55;if(tr>0.&&tr<1.5){float wedge=step(.5,fract(an*12./6.2832+tr*.15));float rays=smoothstep(.15,.6,r)*(1.-smoothstep(.8,1.4,tr));vec3 rc=mix(blk,red*.7,wedge);float ra=rays*(.22+.16*wedge)*smoothstep(0.,.08,tr);o=over(vec4(rc*ra,ra),o);}}
 // 3) ondes de choc : anneau épais noir + liseré rouge
 for(int i=0;i<3;i++){float ts=T-.55-float(i)*.14;if(ts>0.&&ts<1.3){float R0=ts*(1.25-float(i)*.2);float w=.012+ts*.035;float ring=exp(-pow((r*1.0-R0)/w,2.))*(1.-smoothstep(.35,1.3,ts));float rr=exp(-pow((r-R0-w*1.2)/(w*.35),2.))*(1.-smoothstep(.35,1.3,ts));o=over(vec4(blk*ring,ring*.85),o);o=over(vec4(red*rr,rr*.9),o);}}
 // 4) éclairs du Haki des rois : tracés fractals (zigzags anguleux sur 3 octaves) avec ramifications ; halo rouge large, corps noir, filament blanc-rose qui scintille
 {float aw=win(T,.52,1.75,.18);if(aw>0.){float ft=floor(T*12.);for(int i=0;i<7;i++){float fi=float(i);float on=step(.22,hash(vec2(fi,ft+9.)));if(on<.5)continue;float a0=fi*.8976+hash(vec2(fi,ft))*.5;vec2 dir=vec2(cos(a0),sin(a0));vec2 A=c+dir*k.y*.5;float len=(.38+.5*hash(vec2(fi,ft+3.)))*smoothstep(.5,.72,T);vec2 B=A+dir*len;float sd=fi*17.+ft;
   float dm=bolt(p,A,B,sd,len*.13);vec2 bo=A+(B-A)*(.35+.3*hash(vec2(fi,ft+5.)));float ba=a0+(hash(vec2(fi,ft+6.))<.5?-1.:1.)*(.45+.4*hash(vec2(fi,ft+7.)));float db=bolt(p,bo,bo+vec2(cos(ba),sin(ba))*len*.45,sd+40.,len*.07);
   float fl=.75+.25*hash(vec2(fi,floor(T*40.)));float glow=(exp(-dm/.028)*.55+exp(-db/.02)*.35)*fl;o=over(vec4(red*glow,glow*aw),o);
   float body=smoothstep(.0085,.0045,dm)+smoothstep(.0048,.0022,db);o=over(vec4(blk*clamp(body,0.,1.)*aw,clamp(body,0.,1.)*aw),o);
   float hot=(smoothstep(.0016,.0004,dm)+.6*smoothstep(.001,.0002,db))*fl;o=over(vec4(vec3(1.,.82,.86)*hot,clamp(hot,0.,1.)*aw),o);}}}
 // 5) liseré de Haki autour de chaque allié protégé, parcouru de petits arcs électriques noirs et rouges
 for(int i=0;i<3;i++){if(float(i)>=N)break;vec2 f=((i==0?S0:i==1?S1:S2)-.5)*vec2(asp,1.)/sc;float aw=win(T,1.05+float(i)*.08,3.1,.3);vec2 q=abs(p-f)/k;float m=max(q.x,q.y);float band=exp(-pow((m-1.05)/.035,2.))*aw;o=over(vec4(blk*band,band*.6),o);o=over(vec4(red*band*.55,band*.4),o);
  float ft=floor(T*10.+float(i)*3.);for(int j=0;j<2;j++){float fj=float(j);float a1=hash(vec2(fj+float(i)*5.,ft))*6.2832,a2=a1+.5+.6*hash(vec2(fj,ft+2.));vec2 v1=vec2(cos(a1),sin(a1)),v2=vec2(cos(a2),sin(a2));v1*=1.07/max(abs(v1.x)/k.x,abs(v1.y)/k.y);v2*=1.07/max(abs(v2.x)/k.x,abs(v2.y)/k.y);
   float da=bolt(p,f+v1,f+v2,ft*3.+fj+float(i)*11.,length(v2-v1)*.12);float g=exp(-da/.012)*.6*aw;o=over(vec4(red*g,g),o);float bd=smoothstep(.0035,.0015,da)*aw;o=over(vec4(blk*bd,bd),o);float ht=smoothstep(.0012,.0003,da)*aw;o=over(vec4(vec3(1.,.8,.85)*ht,ht),o);}
  float land=exp(-pow((T-1.05-float(i)*.08)/.06,2.))*smoothstep(1.4,.9,m);o=over(vec4(red*land,land*.6),o);}
 gl_FragColor=o;}`;
const BERSERK_FRAG=TF_HEAD+`
/* Guts · BERSERKER (2,8 s) : aura noire de l'armure (fumée sombre, pas de feu), yeux rouges du casque, explosion de rage sombre ; la jauge de rage s'allume au-dessus de lui */
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.);vec2 k=K;vec4 o=vec4(0.);
 float dk=win(T,0.,2.7,.3);float vig=smoothstep(.3,1.,length((uv-.5)*vec2(asp*.8,1.)));o=vec4(vec3(.02,0.,0.),(.34+.3*vig)*dk);
 // 1) aura noire qui monte : fumée épaisse à reflets gris, liseré rouge sombre très fin
 {float aw=win(T,.05,2.5,.3);vec2 q=(p-c)/k.y;vec2 kd=abs(p-c)/k;float inCard=1.-smoothstep(.9,1.02,max(kd.x,kd.y));vec2 e=q*vec2(k.y/max(k.x,.001)*.92,.8);float r=length(e);float n=fbm(vec2(atan(e.x,e.y)*3.,r*2.2-T*3.2))+.5*fbm(vec2(q.x*7.,q.y*4.-T*4.5));float sh=.62+.26*n-r+max(q.y,0.)*.2;float body=smoothstep(0.,.3,sh)*aw*(1.-inCard*.97);float tone=fbm(q*5.+T*.5);
  o=over(vec4(mix(vec3(.0),vec3(.16,.15,.17),tone*smoothstep(.1,.6,sh))*body,body*.88),o);float rim=smoothstep(0.,.05,sh)*(1.-smoothstep(.05,.14,sh))*aw*(1.-inCard);o=over(vec4(vec3(.45,0.,.02)*rim,rim*.4),o);
  for(int i=0;i<5;i++){float fi=float(i);float x0=(fi-2.)*k.x*.32;float yy=(p.y-c.y)/k.y;float wv=x0+sin(yy*2.6-T*2.6+fi*1.7)*k.x*.12*(yy+1.);float tw=k.x*max(.08-.02*yy,.015);float v=smoothstep(tw,tw*.25,abs(p.x-c.x-wv))*(1.-smoothstep(.8,1.6,yy))*smoothstep(-1.,-.6,yy)*aw*(1.-inCard*.9);o=over(vec4(vec3(.01)*v,v*.85),o);}}
 // 2) yeux rouges du casque
 {float aw=win(T,.4,2.4,.2);vec2 ey=c+vec2(0.,k.y*1.2);for(int i=0;i<2;i++){vec2 e2=ey+vec2((float(i)-.5)*k.x*.42,0.);vec2 d=(p-e2)/vec2(k.x*.16,k.y*.035);float slit=smoothstep(1.,.5,length(d))*aw;float gl=exp(-length((p-e2)/vec2(k.x*.4,k.y*.12)))*aw*.6;o=over(vec4(vec3(1.,.1,.08)*gl,gl),o);o=over(vec4(vec3(1.,.75,.7)*slit,slit),o);}}
 // 3) explosion de rage : onde noire, fissures rouges au sol
 {float ts=T-.75;if(ts>0.&&ts<1.4){vec2 d=(p-c-vec2(0.,-k.y*.9))*vec2(1.,2.2);float r=length(d);float ring=exp(-pow((r-ts*.9)/(.012+ts*.03),2.))*(1.-smoothstep(.3,1.2,ts));o=over(vec4(vec3(.0)*ring,ring*.9),o);float rr=exp(-pow((r-ts*.9-.02)/(.005+ts*.01),2.))*(1.-smoothstep(.3,1.2,ts));o=over(vec4(vec3(.8,0.,.05)*rr,rr*.8),o);float an=atan(d.y,d.x);float crack=step(.62,fbm(vec2(an*4.,r*16.)))*smoothstep(k.x*2.,k.x*.3,r)*smoothstep(0.,.08,ts)*(1.-smoothstep(.8,1.4,ts))*.6;o=over(vec4(vec3(.7,0.,.04)*crack,crack),o);}}
 gl_FragColor=o;}`;
const HUNT_FRAG=TF_HEAD+`
/* Chrollo · SKILL HUNTER (3,6 s) : le Bandit's Secret s'ouvre au-dessus de sa carte (lueur violette et or, rayons de pages),
   un sceau runique se referme sur la cible, sa technique s'en échappe en un flot de glyphes lumineux aspiré par le livre, éclair d'absorption.
   Sans technique à voler (M = 0) : le flot est orangé (il vole de la force). */
uniform float M;
float sg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
vec2 bz(vec2 a,vec2 m,vec2 b,float t){return mix(mix(a,m,t),mix(m,b,t),t);}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.),f=(S0-.5)*vec2(asp,1.);vec2 k=K;vec4 o=vec4(0.);
 vec3 vio=vec3(1.,.2,.28),gold=vec3(1.,.82,.45),ink=vec3(.08,.01,.03);if(M<.5)vio=vec3(1.,.45,.2);
 float dk=win(T,0.,3.5,.3);float vig=smoothstep(.3,1.05,length((uv-.5)*vec2(asp*.8,1.)));o=vec4(ink*(1.-vig*.5),(.36+.28*vig)*dk);
 vec2 bp=c+vec2(0.,k.y*.92);
 // 1) le livre s'ouvre : halo violet et or, rayons de pages qui montent
 {float aw=win(T,.25,3.25,.3);vec2 d=(p-bp)/vec2(k.x*1.3,k.y*.75);float h=exp(-dot(d,d)*1.4)*aw;o=over(vec4(mix(vio,gold,.35)*h*.9,h*.7),o);
  float an=atan(p.x-bp.x,p.y-bp.y);float up=smoothstep(-.1,.4,p.y-bp.y);float rays=pow(max(0.,sin(an*9.+T*.6)),6.)*up*exp(-length(p-bp)*5.)*win(T,.55,2.9,.3);o=over(vec4(gold*rays*.55,rays*.3),o);
  for(int i=0;i<14;i++){float fi=float(i);float lt=fract(hash(vec2(fi,3.))+T*.35);vec2 q=bp+vec2((hash(vec2(fi,1.))-.5)*k.x*2.4,lt*k.y*1.4);float dd=length((p-q)/vec2(1.,1.4));float sp=smoothstep(.008,.0,dd)*(1.-lt)*aw;o=over(vec4(mix(gold,vio,hash(vec2(fi,5.)))*sp,sp),o);}}
 {
  // 2) la main se plaque sur la cible : onde de choc rouge au moment de l'impact
  {float ts=T-1.04;if(ts>0.&&ts<.6){float r=length((p-f)/vec2(1.,1.25));float ring=exp(-pow((r-ts*.5)/(.008+ts*.03),2.))*(1.-smoothstep(.1,.6,ts));o=over(vec4(vio*ring,ring*.8),o);float fl=exp(-pow(ts/.05,2.))*exp(-r/.12);o=over(vec4(vec3(1.,.9,.85)*fl,fl*.7),o);}}
  // 3) la technique s'échappe : ruban de lumière + glyphes aspirés vers le livre
  {vec2 mid=(f+bp)*.5+vec2((f.x<bp.x?-1.:1.)*.18+.0,.22);float aw=win(T,1.65,2.42,.1);
   float dm=1e5;vec2 pr=f;for(int j=1;j<=16;j++){vec2 q=bz(f,mid,bp,float(j)/16.);dm=min(dm,sg(p,pr,q));pr=q;}
   float rib=exp(-dm/.03)*.35*aw;o=over(vec4(mix(vio,gold,.4)*rib,clamp(rib,0.,1.)),o);
   for(int i=0;i<26;i++){float fi=float(i);float tt=fract(hash(vec2(fi,7.))+(T-1.6)*1.5);vec2 q=bz(f,mid,bp,tt)+vec2(hash(vec2(fi,8.))-.5,hash(vec2(fi,9.))-.5)*.05*(1.-tt);vec2 g=abs(p-q);float gl=max(g.x*1.6,g.y);float sp=(smoothstep(.007,.003,gl)+exp(-gl/.012)*.4)*aw;o=over(vec4(mix(gold,vec3(1.),tt*.5)*sp,clamp(sp,0.,1.)),o);}}
  // 4) absorption : éclair d'or dans le livre, onde
  {float ts=T-2.38;if(ts>-.05&&ts<.9){float fl=exp(-pow(ts/.06,2.));float r=length(p-bp);float burst=exp(-r/(.05+ts*.2))*fl*1.4;o=over(vec4(gold*burst,clamp(burst,0.,1.)),o);float ring=exp(-pow((r-ts*.55)/(.01+ts*.02),2.))*(1.-smoothstep(.2,.9,ts))*step(0.,ts);o=over(vec4(mix(gold,vio,.4)*ring,ring*.8),o);}}
 }
gl_FragColor=o;}`;
const SLIME_FRAG=TF_HEAD+`
/* Rimuru · SLIME (3,4 s) : lumière aquatique, bulles qui montent, la carte fond en flaque ; au 2e rebond (≈1,77 s) une vague d'eau de soin
   part du slime et enveloppe chaque allié soigné (S0..S2, N) : halo turquoise, croix de soin, gouttes qui remontent. */
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.);vec2 k=K;vec4 o=vec4(0.);
 vec3 aq=vec3(.42,.86,1.),deep=vec3(.02,.12,.22),wh=vec3(.9,1.,1.);
 float dk=win(T,0.,3.3,.3);float vig=smoothstep(.3,1.05,length((uv-.5)*vec2(asp*.8,1.)));
 // caustiques d'eau en fond
 float cau=pow(abs(sin(fbm(p*6.+vec2(T*.4,-T*.3))*6.2832)),8.);o=vec4(deep*(1.-vig*.5)+aq*cau*.12,(.3+.22*vig)*dk);
 // 1) la carte fond : lueur bleue et éclaboussure au sol
 {float ts=T-.62;if(ts>0.&&ts<.9){vec2 d=(p-c-vec2(0.,-k.y*.75))*vec2(1.,3.);float r=length(d);float ring=exp(-pow((r-ts*.55)/(.01+ts*.03),2.))*(1.-smoothstep(.2,.9,ts));o=over(vec4(aq*ring,ring*.7),o);}}
 {float aw=win(T,.2,2.9,.3);vec2 d=(p-c)/vec2(k.x*1.5,k.y*1.1);float h=exp(-dot(d,d)*1.3)*aw*.55;o=over(vec4(aq*h,h*.6),o);}
 // 2) bulles qui montent autour du slime
 for(int i=0;i<18;i++){float fi=float(i);float lt=fract(hash(vec2(fi,2.))+T*(.35+.25*hash(vec2(fi,4.))));vec2 q=c+vec2((hash(vec2(fi,1.))-.5)*k.x*3.2+sin(T*3.+fi)*.01,-k.y*.8+lt*k.y*2.6);float rr=.004+.007*hash(vec2(fi,6.));float d=length(p-q);float ring=smoothstep(rr,rr*.6,abs(d-rr))*(1.-lt)*win(T,.3,2.9,.3);float hl=smoothstep(rr*.5,0.,length(p-q-vec2(-rr*.4,rr*.4)))*(1.-lt)*win(T,.3,2.9,.3);o=over(vec4(wh*(ring*.8+hl),clamp(ring*.7+hl,0.,1.)),o);}
 // 3) vague de soin : grande onde turquoise depuis le slime au rebond
 {float ts=T-1.77;if(ts>0.&&ts<1.2){float r=length(p-c-vec2(0.,-k.y*.3));float w=.02+ts*.05;float wave=exp(-pow((r-ts*.9)/w,2.))*(1.-smoothstep(.3,1.2,ts));float wob=.5+.5*sin(atan(p.y-c.y,p.x-c.x)*14.-ts*10.);o=over(vec4(mix(aq,wh,.3*wob)*wave,wave*.7),o);float fl=exp(-pow(ts/.06,2.))*exp(-r/.2);o=over(vec4(wh*fl,fl*.6),o);}}
 // 4) sur chaque allié soigné : halo, croix de soin, gouttes qui remontent
 for(int i=0;i<3;i++){if(float(i)>=N)break;vec2 f=((i==0?S0:i==1?S1:S2)-.5)*vec2(asp,1.);float aw=win(T,1.85+float(i)*.06,3.1,.25);vec2 q=(p-f)/k;float m=max(abs(q.x),abs(q.y));
  float halo=exp(-pow((m-1.02)/.07,2.))*aw;o=over(vec4(aq*halo,halo*.75),o);
  vec2 cq=(p-f-vec2(0.,k.y*.15+(T-1.9)*.05))/k.y;float cr=(step(abs(cq.x),.07)*step(abs(cq.y),.24)+step(abs(cq.y),.07)*step(abs(cq.x),.24));cr=min(cr,1.)*win(T,1.95+float(i)*.06,2.75,.15);o=over(vec4(mix(wh,aq,.35)*cr,cr*.85),o);
  for(int j=0;j<7;j++){float fj=float(j);float lt=fract(hash(vec2(fj,float(i)+3.))+(T-1.9)*.9);vec2 dq=f+vec2((hash(vec2(fj,float(i)))-.5)*k.x*1.8,-k.y*.9+lt*k.y*2.);float dd=length((p-dq)/vec2(1.,1.5));float sp=smoothstep(.009,.003,dd)*(1.-lt)*aw;o=over(vec4(mix(wh,aq,.5)*sp,sp),o);}}
 gl_FragColor=o;}`;
const ZANKA_FRAG=TF_HEAD+`
/* Yamamoto · ZANPAKUTŌ / Zanka no Tachi (3,8 s) — la lame elle-même (image + flammes) est en CSS ;
   ici : chaleur qui monte, braises qui convergent vers la lame (S2), puis à 2,0 s le jet de feu part de la pointe (S1) droit vers la cible (S0) :
   des bouffées de flammes turbulentes sont accumulées en densité puis colorées (blanc → jaune → orange → rouge), flash, onde de choc, braises. */
vec3 fire(float x){x=clamp(x,0.,1.);vec3 a=mix(vec3(.25,.01,0.),vec3(.95,.18,.02),smoothstep(0.,.3,x));a=mix(a,vec3(1.,.55,.07),smoothstep(.28,.6,x));return mix(a,vec3(1.,.96,.8),smoothstep(.62,1.,x));}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=(uv-.5)*vec2(asp,1.),c=(C-.5)*vec2(asp,1.),f=(S0-.5)*vec2(asp,1.),tip=(S1-.5)*vec2(asp,1.),mid=(S2-.5)*vec2(asp,1.);vec2 k=K;vec4 o=vec4(0.);
 float dk=win(T,0.,3.7,.3);float vig=smoothstep(.3,1.05,length((uv-.5)*vec2(asp*.8,1.)));float charge=smoothstep(.3,1.9,T);
 float heat=fbm(vec2(p.x*3.,p.y*2.-T*1.2));o=vec4(mix(vec3(.035,.008,0.),vec3(.17,.03,0.),charge*.55+heat*.3)*(1.-vig*.4),(.36+.26*vig)*dk);
 // 1) halo de chaleur autour de la lame et lueur au sol
 {vec2 d=(p-mid)/vec2(k.x*.9,k.y*1.4);float g=exp(-dot(d,d)*1.6)*win(T,.2,2.3,.3)*(.25+.75*charge);o=over(vec4(vec3(1.,.4,.06)*g*.5,g*.4),o);
  vec2 d2=(p-c-vec2(k.x*.6,-k.y*.95))*vec2(1.,3.2);float g2=exp(-dot(d2,d2)*16.)*win(T,.2,2.3,.3)*(.3+.7*charge);o=over(vec4(fire(.6)*g2*.8,g2*.6),o);}
 // 2) braises qui convergent en spirale vers la lame
 {float aw=win(T,.3,1.95,.2);if(aw>0.)for(int i=0;i<30;i++){float fi=float(i);float pr=fract(hash(vec2(fi,1.))+T*(.55+.3*hash(vec2(fi,2.))));float a0=hash(vec2(fi,3.))*6.2832+pr*4.;float R0=.16+.24*hash(vec2(fi,4.));vec2 q=mid+vec2(cos(a0),sin(a0))*R0*(1.-pr)*vec2(1.,1.4);float d=length(p-q);float sp=(smoothstep(.006,.0015,d)+exp(-d/.012)*.35)*pr*aw;o=over(vec4(fire(.6+.4*pr)*sp,clamp(sp,0.,1.)),o);}}
 // 3) le jet de feu : bouffées turbulentes de la pointe vers la cible et au-delà
 vec2 dir=normalize(f-tip+vec2(1e-4)),nr=vec2(-dir.y,dir.x);float L=length(f-tip);
 {float aw=win(T,1.97,3.6,.3);if(aw>0.){vec2 pw=p+(vec2(fbm(p*8.+vec2(0.,-T*4.)),fbm(p*8.+vec2(5.,T*3.)))-.5)*.05;float dens=0.;
  for(int i=0;i<72;i++){float fi=float(i);float t0=1.97+pow(hash(vec2(fi,21.)),1.6)*1.0;float life=.38+.3*hash(vec2(fi,22.));float age=(T-t0)/life;if(age<0.||age>1.)continue;
   float reach=L*(1.15+.5*hash(vec2(fi,23.)));float sdist=reach*(1.-pow(1.-age,2.2));vec2 q=tip+dir*sdist+nr*(hash(vec2(fi,24.))-.5)*(.015+.12*age)+vec2(0.,.09*age*age);
   float r=.018+.05*age+.016*hash(vec2(fi,25.));vec2 dq=pw-q;float dd=dot(dq,dq)/(r*r);dens+=exp(-dd)*pow(1.-age,1.6)*(.7+.5*hash(vec2(fi,26.)));}
  // tracé initial : le coup lui-même, une lame de feu droite qui file en 0,15 s
  vec2 ps=pw-tip;float tt=dot(ps,dir),q=dot(ps,nr);float grow=smoothstep(1.97,2.12,T)*L*1.6;float line=exp(-pow(q/(.018+.01*smoothstep(1.97,2.4,T)),2.))*smoothstep(grow,grow-.1,tt)*smoothstep(-.02,.03,tt)*(1.-smoothstep(2.15,2.7,T));
  dens+=line*1.1;float brk=fbm(pw*15.-dir*T*9.)*1.1+fbm(pw*34.+vec2(0.,-T*6.))*.5;dens*=aw*clamp(brk+.05,0.,1.5);float h=1.-exp(-dens*1.1);h=h*h*(1.6-.6*h);
  o=over(vec4(fire(h)*smoothstep(.03,.3,h),smoothstep(.03,.25,h)),o);
  float glow=exp(-abs(q)/.09)*smoothstep(grow,grow-.3,tt)*step(0.,tt)*.18*(1.-smoothstep(2.3,3.3,T))*aw;o=over(vec4(vec3(1.,.42,.06)*glow,glow*.5),o);}}
 // 4) flash du coup, puis onde de choc à l'impact (sans flammes qui restent sur la cible)
 {float fl=exp(-pow((T-2.02)/.05,2.))*exp(-length(p-tip)*1.8);o=over(vec4(vec3(1.,.8,.5)*fl*.7,fl*.5),o);}
 // 4b) la cible EXPLOSE : boule de feu (bouffées accumulées puis colorées) qui vire à la fumée, onde de choc, éclats incandescents
 {float ts=T-2.08;if(ts>0.&&ts<1.65){vec2 pw=p+(vec2(fbm(p*10.+vec2(0.,-T*2.)),fbm(p*10.+vec2(4.,T*2.)))-.5)*.035;float dens=0.,smoke=0.;
  for(int i=0;i<26;i++){float fi=float(i);float a0=hash(vec2(fi,31.))*6.2832;float sp=.09+.15*hash(vec2(fi,32.));float age=ts/(.9+.5*hash(vec2(fi,33.)));if(age>1.)continue;
   vec2 q=f+vec2(cos(a0),sin(a0)*.85)*sp*(1.-pow(1.-min(age*1.6,1.),2.5))+vec2(0.,.12*age*age);float r=.026+.06*sqrt(age)+.018*hash(vec2(fi,34.));vec2 dq=pw-q;float g=exp(-dot(dq,dq)/(r*r));
   dens+=g*pow(1.-age,1.4)*1.3;smoke+=g*smoothstep(.25,.7,age)*(1.-age);}
  float core=exp(-pow(length(p-f)/(.05+ts*.25),2.))*exp(-ts*7.);dens+=core*2.5;
  float brk=.75+.6*fbm(pw*18.-vec2(0.,T*3.));float h=1.-exp(-dens*brk);
  o=over(vec4(vec3(.06,.04,.04)*clamp(smoke*.9,0.,1.),clamp(smoke*.55,0.,1.)*(1.-smoothstep(1.1,1.65,ts))),o);
  o=over(vec4(fire(h*1.1)*smoothstep(.03,.3,h),smoothstep(.03,.25,h)),o);
  float r=length((p-f)/vec2(1.,1.15));float ring=exp(-pow((r-ts*.75)/(.01+ts*.04),2.))*(1.-smoothstep(.1,.6,ts));o=over(vec4(vec3(1.,.85,.6)*ring,ring*.8),o);
  float fl=exp(-pow(ts/.05,2.))*exp(-r/.15);o=over(vec4(vec3(1.,.95,.8)*fl,fl*.85),o);
  for(int i=0;i<18;i++){float fi=float(i);float a0=hash(vec2(fi,41.))*6.2832;float v=.35+.45*hash(vec2(fi,42.));vec2 q=f+vec2(cos(a0),sin(a0))*v*ts+vec2(0.,-.35*ts*ts);vec2 vd=normalize(vec2(cos(a0),sin(a0)-.7*ts)+1e-4);vec2 pq=p-q;float al=dot(pq,vd),pe=dot(pq,vec2(-vd.y,vd.x));float sp=smoothstep(.003,.0008,abs(pe))*smoothstep(-.04,0.,al)*smoothstep(.006,0.,al)*(1.-smoothstep(.4,.9,ts));o=over(vec4(fire(.9)*sp,sp),o);}}}
 // 5) braises soufflées le long du jet
 {float aw=win(T,2.0,3.75,.3);if(aw>0.)for(int i=0;i<30;i++){float fi=float(i);float lt=fract(hash(vec2(fi,7.))+T*(.45+.4*hash(vec2(fi,8.))));vec2 o0=tip+dir*hash(vec2(fi,9.))*L*1.2;vec2 q=o0+nr*(hash(vec2(fi,10.))-.5)*.08+vec2(sin(lt*9.+fi)*.02,lt*(.2+.2*hash(vec2(fi,11.))));float d=length((p-q)/vec2(1.,1.6));float sp=(smoothstep(.0045,.001,d)+exp(-d/.01)*.3)*(1.-lt)*aw;o=over(vec4(fire(.7+.3*(1.-lt))*sp,clamp(sp,0.,1.)),o);}}
 gl_FragColor=o;}`;
const TF_SRC={vampiric:()=>VAMP_FRAG,titan:()=>TITAN_FRAG,armor:()=>ARMOR_FRAG,darkblade:()=>BLADE_FRAG,alter:()=>ALTER_FRAG,mui:()=>MUI_FRAG,future:()=>FUTURE_FRAG,mugetsu:()=>MUGETSU_FRAG,domination:()=>DOMINATION_FRAG,arsenal:()=>ARSENAL_FRAG,neant:()=>NEANT_FRAG,overlord:()=>OVERLORD_FRAG,xebec:()=>XEBEC_FRAG,berserk:()=>BERSERK_FRAG,hunt:()=>HUNT_FRAG,slime:()=>SLIME_FRAG,zanka:()=>yuroGLLow_transformgl()?ZANKA_FRAG.replace('for(int i=0;i<72;i++)','for(int i=0;i<40;i++)').replace('dens+=exp(-dd)*pow(1.-age,1.6)','dens+=1.8*exp(-dd)*pow(1.-age,1.6)'):ZANKA_FRAG},TF_SKILL={zanka:'.zanka-skill',slime:'.slime-skill',hunt:'.hunt-skill',xebec:'.xebec-skill',berserk:'.berserk-skill',overlord:'.overlord-skill',neant:'.neant-skill',domination:'.domination-skill',arsenal:'.arsenal-skill',mugetsu:'.mugetsu-skill',future:'.future-skill',mui:'.mui-skill',alter:'.alter-skill',vampiric:'.vampiric-skill',titan:'.titan-skill',armor:'.armor-skill',darkblade:'.blade-skill'};
function tfInit(){if(tfGL.gl||tfGL.failed)return tfGL.gl;try{const cv=document.createElement('canvas');cv.className='tf-canvas';const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});if(!gl)throw Error('no webgl');
  tfGL.par=gl.getExtension('KHR_parallel_shader_compile');const vs=gl.createShader(gl.VERTEX_SHADER);gl.shaderSource(vs,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}');gl.compileShader(vs);tfGL.vs=vs;
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);tfGL.pending={};
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();tfGL.failed=true;tfGL.gl=null;});tfGL.canvas=cv;tfGL.gl=gl;tfGL.lcanvas=document.createElement('canvas');tfGL.lcanvas.className='tf-canvas tf-bolts';}catch(e){tfGL.failed=true;tfGL.err=String(e);}return tfGL.gl;}
function tfStartProg(key){const gl=tfInit();if(!gl||tfGL.progs[key]||tfGL.pending[key]||!TF_SRC[key])return;const fs=gl.createShader(gl.FRAGMENT_SHADER);gl.shaderSource(fs,TF_SRC[key]());gl.compileShader(fs);const pr=gl.createProgram();gl.attachShader(pr,tfGL.vs);gl.attachShader(pr,fs);gl.linkProgram(pr);tfGL.pending[key]={pr,fs};}
function tfProg(key,wait){const gl=tfInit();if(!gl)return null;if(tfGL.progs[key])return tfGL.progs[key];if(!tfGL.pending[key]){if(!wait)return null;tfStartProg(key);}const pd=tfGL.pending[key];if(!pd)return null;
 if(!wait&&tfGL.par&&!gl.getProgramParameter(pd.pr,tfGL.par.COMPLETION_STATUS_KHR))return null;delete tfGL.pending[key];
 if(!gl.getProgramParameter(pd.pr,gl.LINK_STATUS)){tfGL.err=String(gl.getShaderInfoLog(pd.fs)||gl.getProgramInfoLog(pd.pr));tfGL.progs[key]=null;return null;}
 const loc={};for(const u of ['R','T','C','K','S0','S1','S2','N','L','M','P'])loc[u]=gl.getUniformLocation(pd.pr,u);return tfGL.progs[key]={pr:pd.pr,loc,v:gl.getAttribLocation(pd.pr,'v')};}
function tfPrime(key,tries=0){const gl=tfGL.gl;if(!gl||tfGL.primed?.[key])return;const P=tfProg(key,false);if(!P){if(tfGL.progs[key]===null||tries>60)return;setTimeout(()=>tfPrime(key,tries+1),250);return;}
 const go=()=>{if(storyAnimating){setTimeout(go,400);return;}try{const cv=tfGL.canvas;if(cv.isConnected)return;cv.width=cv.height=1;gl.viewport(0,0,1,1);gl.useProgram(P.pr);gl.enableVertexAttribArray(P.v);gl.vertexAttribPointer(P.v,2,gl.FLOAT,false,0,0);gl.uniform2f(P.loc.R,1,1);gl.uniform1f(P.loc.T,1.5);gl.drawArrays(gl.TRIANGLES,0,3);(tfGL.primed||={})[key]=true;}catch{}};
 if(typeof requestIdleCallback==='function')requestIdleCallback(go,{timeout:2500});else setTimeout(go,300);}
function tfWarm(){const keys=Object.keys(TF_SKILL).filter(k=>tfGL.progs[k]===undefined&&!tfGL.pending?.[k]&&document.querySelector('.story-battle '+TF_SKILL[k]));if(!keys.length||tfGL.warming)return;tfGL.warming=true;
 const step=()=>{const k=keys.shift();if(k)try{tfStartProg(k);tfPrime(k);}catch{}if(keys.length){if(typeof requestIdleCallback==='function')requestIdleCallback(step,{timeout:3000});else setTimeout(step,500);}else tfGL.warming=false;};
 if(typeof requestIdleCallback==='function')requestIdleCallback(step,{timeout:3000});else setTimeout(step,800);}
function tfBolt(x0,y0,x1,y1,disp,width,out,depth=0){const segs=[[x0,y0,x1,y1]];let d=disp;for(let it=0;it<6;it++){const next=[];for(const [a,b,c,e] of segs){const mx=(a+c)/2+(Math.random()-.5)*d,my=(b+e)/2+(Math.random()-.5)*d*.35;next.push([a,b,mx,my],[mx,my,c,e]);
  if(depth<2&&it>=2&&Math.random()<(depth?.12:.22)){const len=Math.hypot(c-a,e-b)*(2+Math.random()*2.5),an=Math.atan2(e-b,c-a)+(Math.random()<.5?-1:1)*(.4+Math.random()*.6);tfBolt(mx,my,mx+Math.cos(an)*len,my+Math.sin(an)*len,len*.45,width*.45,out,depth+1);}}segs.length=0;segs.push(...next);d*=.55;}
 out.push({segs,width});}
function tfDrawBolts(ctx,bolts,alpha,unit){ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
 for(const [mul,col] of [[16,'rgba(255,150,30,0.07)'],[7,'rgba(255,190,70,0.22)'],[2.6,'rgba(255,236,190,0.85)'],[1,'rgba(255,255,255,1)']])for(const b of bolts){ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=Math.max(.6,b.width*mul*unit);ctx.beginPath();for(const [a,c,e,f] of b.segs){ctx.moveTo(a,c);ctx.lineTo(e,f);}ctx.stroke();}ctx.globalAlpha=1;}
const TF_STRIKE=[[.36,1],[.41,.35],[.46,1],[.53,.5],[.58,.95],[.66,.3],[.72,.75],[.8,.25],[.86,.5],[.95,0]];
function tfStrikeLevel(t){if(t<.36||t>.95)return 0;let v=0;for(const [k,a] of TF_STRIKE){if(t>=k)v=a;}return v;}
function tfStage(arena){let st=arena.querySelector(':scope>.tf-stage');if(!st){st=document.createElement('div');st.className='tf-stage';st.setAttribute('aria-hidden','true');arena.append(st);}return st;}
const positionStoryEffectsBeforeTransformGL=positionStoryEffects;
if(!globalThis.__yuroSkip)try{positionStoryEffects=function(){const result=positionStoryEffectsBeforeTransformGL.apply(this,arguments);try{
 if(!tfGL.failed&&!storyAnimating)tfWarm();
 const act=storyImpact?.action;if((act!=='mui'||!storyAnimating)&&document.body.classList.contains('mui-go'))document.body.classList.remove('mui-go');if(!storyAnimating||(act!=='vampiric'&&act!=='titan'&&act!=='armor'&&act!=='darkblade'&&(act!=='alter'||typeof afoLevOn==='function'&&afoLevOn())&&act!=='mui'&&act!=='future'&&act!=='mugetsu'&&act!=='domination'&&act!=='arsenal'&&act!=='neant'&&act!=='overlord'&&act!=='xebec'&&act!=='berserk'&&act!=='hunt'&&act!=='slime'&&act!=='zanka'))return result;
 const arena=document.querySelector('.story-battle .story-arena'),fighter=arena?.querySelector('.story-fighter.uses-'+act),caster=fighter?.querySelector(':scope>button');if(!arena||!caster)return result;
 const stage=tfStage(arena);if(stage.dataset.placed===act)return result;
 if(act==='titan'){const img=caster.querySelector('img'),orig=typeof cardById==='function'?cardById(storyImpact.player)?.image:null;if(img&&orig&&!caster.querySelector('.tt-before')){const b=document.createElement('img');b.className='tt-before';b.src=orig;b.alt='';b.style.cssText=`left:${img.offsetLeft}px;top:${img.offsetTop}px;width:${img.offsetWidth}px;height:${img.offsetHeight}px`;img.after(b);}}
 if(act==='mui'&&!tfGL.impactAt.has(storyImpact)){tfGL.impactAt.set(storyImpact,performance.now());document.body.classList.remove('mui-go');}
 if(act==='mui'&&!fighter.style.getPropertyValue('--mdx')){const tb=arena.querySelector('.story-fighter.mui-hit>button')||arena.querySelector('.story-fighter[data-fighter-id="'+storyImpact.enemy+'"]>button');if(tb){const r=tb.getBoundingClientRect(),c0=caster.getBoundingClientRect();fighter.style.setProperty('--mdx',(r.left+r.width/2-(c0.left+c0.width/2)).toFixed(0)+'px');fighter.style.setProperty('--mdy',(r.bottom+c0.height*.48-(c0.top+c0.height/2)).toFixed(0)+'px');}}
 const gl=tfInit();const P=gl&&tfProg(act,true);if(!gl||!P){if(act==='mui')document.body.classList.add('mui-go');return result;}stage.dataset.placed=act;stage.dataset.fx=act;arena.classList.add('tf-gl');
 const a=arena.getBoundingClientRect(),c=caster.getBoundingClientRect(),cx=c.left+c.width/2,cy=c.top+c.height/2,scale=yuroGLScale_transformgl(a,Math.min(1,(act==='armor'||act==='titan'?640:760)/a.width)*Math.min(window.devicePixelRatio||1,1.25),{zanka:55000,vampiric:90000,alter:90000,armor:90000,darkblade:95000,hunt:95000,future:95000,xebec:95000,overlord:100000}[act]||120000),W=Math.max(2,Math.round(a.width*scale)),H=Math.max(2,Math.round(a.height*scale));
 const cv=tfGL.canvas,lc=tfGL.lcanvas;cv.width=lc.width=W;cv.height=lc.height=H;gl.viewport(0,0,W,H);stage.replaceChildren(cv);if(act==='titan')stage.append(lc);
 gl.useProgram(P.pr);gl.enableVertexAttribArray(P.v);gl.vertexAttribPointer(P.v,2,gl.FLOAT,false,0,0);
 const foes=[...arena.querySelectorAll(act==='slime'?'.story-fighter[data-fighter-side=player]:is(.slime-healed,.uses-slime)>button':'.story-fighter[data-fighter-side=enemy]>button')].filter(f=>!f.closest('.story-fighter')?.classList.contains('is-defeated')).slice(0,3).map(f=>f.getBoundingClientRect()).map(r=>[(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height*.4-a.top)/a.height]);
 if(!tfGL.started.has(storyImpact))tfGL.started.set(storyImpact,performance.now());let muiSync=act==='mui'&&!document.body.classList.contains('mui-go');let t0=tfGL.started.get(storyImpact),speed=typeof storySpeed==='number'&&storySpeed>0?storySpeed:1,dur=act==='titan'?4.85:act==='armor'?4.9:act==='darkblade'?3.15:act==='alter'?3.65:act==='mui'?3.85:act==='future'?3.75:act==='mugetsu'?3.6:act==='domination'?3.6:act==='arsenal'?3.3:act==='neant'?3.4:act==='overlord'?3.6:act==='xebec'?3.2:act==='berserk'?2.8:act==='hunt'?3.6:act==='slime'?3.4:act==='zanka'?3.8:3.45;
 const U=[(cx-a.left)/a.width,1-(cy-a.top)/a.height],KK=[c.width/2/a.height,c.height/2/a.height];
 gl.uniform2f(P.loc.R,W,H);gl.uniform2f(P.loc.C,U[0],U[1]);gl.uniform2f(P.loc.K,KK[0],KK[1]);gl.uniform1f(P.loc.N,foes.length);gl.uniform1f(P.loc.M,0);[P.loc.S0,P.loc.S1,P.loc.S2].forEach((l,i)=>{const f=foes[i]||[U[0],1];gl.uniform2f(l,f[0],f[1]);});if(act==='mui'){const tb=arena.querySelector('.story-fighter.mui-hit>button')||arena.querySelector('.story-fighter[data-fighter-id="'+storyImpact.enemy+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height*.45-a.top)/a.height);}}if(act==='xebec'){const xs=[...arena.querySelectorAll('.story-fighter[data-fighter-side=player].has-haki-ward>button')].slice(0,3).map(e=>e.getBoundingClientRect());[P.loc.S0,P.loc.S1,P.loc.S2].forEach((l,i)=>{const r=xs[i];if(r)gl.uniform2f(l,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);});gl.uniform1f(P.loc.N,xs.length);}if(act==='berserk'){const tb=arena.querySelector('.story-fighter.berserk-hit>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}}if(act==='overlord'){gl.uniform1f(P.loc.M,storyImpact.overlordGuard?2:1);const tb=arena.querySelector('.story-fighter[data-fighter-side=player][data-fighter-id="'+storyImpact.overlordTarget+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}}if(act==='domination'){const cen=el=>{const r=el.getBoundingClientRect();return [(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height];};const ce=arena.querySelector('.story-fighter.makima-ctl>button'),ve=arena.querySelector('.story-fighter.domination-hit>button')||ce;if(ce){const q=cen(ce);gl.uniform2f(P.loc.S0,q[0],q[1]);}if(ve){const q=cen(ve);gl.uniform2f(P.loc.S1,q[0],q[1]);}if(ce&&ve&&ve!==ce){const r1=ce.getBoundingClientRect(),r2=ve.getBoundingClientRect(),f=ce.closest('.story-fighter');if(f){f.style.setProperty('--dvx',((r2.left-r1.left)*.78).toFixed(0)+'px');f.style.setProperty('--dvy',((r2.top-r1.top)*.78).toFixed(0)+'px');}}}if(act==='arsenal'){gl.uniform1f(P.loc.M,storyImpact.tojiWeapon==='katana'?2:storyImpact.tojiWeapon==='cloud'?3:1);const tb=arena.querySelector('.story-fighter.arsenal-hit>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}}if(act==='mugetsu'){const tb=arena.querySelector('.story-fighter.mugetsu-hit>button')||arena.querySelector('.story-fighter[data-fighter-side=enemy][data-fighter-id="'+storyImpact.enemy+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}}if(act==='future'&&storyImpact.futureTarget!==undefined){const tb=arena.querySelector('.story-fighter[data-fighter-side=player][data-fighter-id="'+storyImpact.futureTarget+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}}if(act==='hunt'){gl.uniform1f(P.loc.M,storyImpact.huntStolen?1:0);const tb=arena.querySelector('.story-fighter.hunt-target>button')||arena.querySelector('.story-fighter[data-fighter-id="'+storyImpact.enemy+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);const page=tb.parentElement.querySelector('.hunt-page-fly'),book=fighter.querySelector('.hunt-book');if(page&&book){const pr=page.getBoundingClientRect(),br=book.getBoundingClientRect();page.style.setProperty('--fx',Math.round(br.left+br.width*.75-(pr.left+pr.width/2))+'px');page.style.setProperty('--fy',Math.round(br.top+br.height/2-(pr.top+pr.height/2))+'px');}}}if(act==='zanka'){const tb=arena.querySelector('.story-fighter.zanka-hit>button')||arena.querySelector('.story-fighter[data-fighter-id="'+storyImpact.enemy+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}const kt=fighter.querySelector('.zanka-katana');if(kt&&tb){ const fr=fighter.getBoundingClientRect(),r=tb.getBoundingClientRect(),bx=fr.left+kt.offsetLeft+kt.offsetWidth/2,by=fr.top+kt.offsetTop+kt.offsetHeight*.92,dx=r.left+r.width/2-bx,dy=r.top+r.height/2-by,dist=Math.hypot(dx,dy)||1,th=Math.atan2(dx,-dy),lunge=Math.min(120,dist*.3),lx=dx/dist*lunge,ly=dy/dist*lunge,Lk=kt.offsetHeight*.9,tx=bx+lx+Math.sin(th)*Lk,ty=by+ly-Math.cos(th)*Lk;kt.style.setProperty('--ang',(th*180/Math.PI).toFixed(1)+'deg');kt.style.setProperty('--tx',lx.toFixed(0)+'px');kt.style.setProperty('--ty',ly.toFixed(0)+'px');gl.uniform2f(P.loc.S1,(tx-a.left)/a.width,1-(ty-a.top)/a.height);gl.uniform2f(P.loc.S2,(bx-a.left)/a.width,1-(by-kt.offsetHeight*.55-a.top)/a.height);}}if(act==='slime'){const hs=[...arena.querySelectorAll('.story-fighter.slime-healed>button')].slice(0,3).map(f=>f.getBoundingClientRect());hs.forEach((r,i)=>gl.uniform2f([P.loc.S0,P.loc.S1,P.loc.S2][i],(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height));gl.uniform1f(P.loc.N,hs.length);}if(act==='alter'){const tb=arena.querySelector('.story-fighter[data-fighter-id="'+storyImpact.enemy+'"]>button')||arena.querySelector('.story-fighter.alter-target>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height*.45-a.top)/a.height);}}if(act==='darkblade'){const hb=[...arena.querySelectorAll('.story-fighter.blade-hit>button')].map(f=>f.getBoundingClientRect());const rr=hb.length?hb:[...arena.querySelectorAll('.story-fighter[data-fighter-side=enemy]>button')].map(f=>f.getBoundingClientRect());if(rr.length){const xs=rr.map(r=>r.left+r.width/2),y=rr.reduce((n,r)=>n+r.top+r.height*.45,0)/rr.length;gl.uniform2f(P.loc.S0,(Math.min(...xs)-a.left)/a.width,1-(y-a.top)/a.height);gl.uniform2f(P.loc.S1,(Math.max(...xs)-a.left)/a.width,1-(y-a.top)/a.height);}}
  
 const place=()=>{if(act==='domination'||act==='hunt'||act==='mui')return; const ar=arena.isConnected?arena:document.querySelector('.story-battle .story-arena');if(!ar)return;const fe=ar.querySelector('.story-fighter.uses-'+act)?.querySelector(':scope>button')||caster;if(!fe.isConnected)return;const a=ar.getBoundingClientRect(),c=fe.getBoundingClientRect();if(!a.width||!c.width)return;const arena_=ar;{const arena=arena_;const cx=c.left+c.width/2,cy=c.top+c.height/2,U=[(cx-a.left)/a.width,1-(cy-a.top)/a.height],KK=[c.width/2/a.height,c.height/2/a.height];const foes=[...arena.querySelectorAll(act==='slime'?'.story-fighter[data-fighter-side=player]:is(.slime-healed,.uses-slime)>button':'.story-fighter[data-fighter-side=enemy]>button')].filter(f=>!f.closest('.story-fighter')?.classList.contains('is-defeated')).slice(0,3).map(f=>f.getBoundingClientRect()).map(r=>[(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height*.4-a.top)/a.height]);gl.uniform2f(P.loc.R,W,H);gl.uniform2f(P.loc.C,U[0],U[1]);gl.uniform2f(P.loc.K,KK[0],KK[1]);gl.uniform1f(P.loc.N,foes.length);gl.uniform1f(P.loc.M,0);[P.loc.S0,P.loc.S1,P.loc.S2].forEach((l,i)=>{const f=foes[i]||[U[0],1];gl.uniform2f(l,f[0],f[1]);});if(act==='mui'){const tb=arena.querySelector('.story-fighter.mui-hit>button')||arena.querySelector('.story-fighter[data-fighter-id="'+storyImpact.enemy+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height*.45-a.top)/a.height);}}if(act==='xebec'){const xs=[...arena.querySelectorAll('.story-fighter[data-fighter-side=player].has-haki-ward>button')].slice(0,3).map(e=>e.getBoundingClientRect());[P.loc.S0,P.loc.S1,P.loc.S2].forEach((l,i)=>{const r=xs[i];if(r)gl.uniform2f(l,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);});gl.uniform1f(P.loc.N,xs.length);}if(act==='berserk'){const tb=arena.querySelector('.story-fighter.berserk-hit>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}}if(act==='overlord'){gl.uniform1f(P.loc.M,storyImpact.overlordGuard?2:1);const tb=arena.querySelector('.story-fighter[data-fighter-side=player][data-fighter-id="'+storyImpact.overlordTarget+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}}if(act==='domination'){const cen=el=>{const r=el.getBoundingClientRect();return [(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height];};const ce=arena.querySelector('.story-fighter.makima-ctl>button'),ve=arena.querySelector('.story-fighter.domination-hit>button')||ce;if(ce){const q=cen(ce);gl.uniform2f(P.loc.S0,q[0],q[1]);}if(ve){const q=cen(ve);gl.uniform2f(P.loc.S1,q[0],q[1]);}if(ce&&ve&&ve!==ce){const r1=ce.getBoundingClientRect(),r2=ve.getBoundingClientRect(),f=ce.closest('.story-fighter');if(f){f.style.setProperty('--dvx',((r2.left-r1.left)*.78).toFixed(0)+'px');f.style.setProperty('--dvy',((r2.top-r1.top)*.78).toFixed(0)+'px');}}}if(act==='arsenal'){gl.uniform1f(P.loc.M,storyImpact.tojiWeapon==='katana'?2:storyImpact.tojiWeapon==='cloud'?3:1);const tb=arena.querySelector('.story-fighter.arsenal-hit>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}}if(act==='mugetsu'){const tb=arena.querySelector('.story-fighter.mugetsu-hit>button')||arena.querySelector('.story-fighter[data-fighter-side=enemy][data-fighter-id="'+storyImpact.enemy+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}}if(act==='future'&&storyImpact.futureTarget!==undefined){const tb=arena.querySelector('.story-fighter[data-fighter-side=player][data-fighter-id="'+storyImpact.futureTarget+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}}if(act==='hunt'){gl.uniform1f(P.loc.M,storyImpact.huntStolen?1:0);const tb=arena.querySelector('.story-fighter.hunt-target>button')||arena.querySelector('.story-fighter[data-fighter-id="'+storyImpact.enemy+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);const page=tb.parentElement.querySelector('.hunt-page-fly'),book=fighter.querySelector('.hunt-book');if(page&&book){const pr=page.getBoundingClientRect(),br=book.getBoundingClientRect();page.style.setProperty('--fx',Math.round(br.left+br.width*.75-(pr.left+pr.width/2))+'px');page.style.setProperty('--fy',Math.round(br.top+br.height/2-(pr.top+pr.height/2))+'px');}}}if(act==='zanka'){const tb=arena.querySelector('.story-fighter.zanka-hit>button')||arena.querySelector('.story-fighter[data-fighter-id="'+storyImpact.enemy+'"]>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height);}const kt=fighter.querySelector('.zanka-katana');if(kt&&tb){ const fr=fighter.getBoundingClientRect(),r=tb.getBoundingClientRect(),bx=fr.left+kt.offsetLeft+kt.offsetWidth/2,by=fr.top+kt.offsetTop+kt.offsetHeight*.92,dx=r.left+r.width/2-bx,dy=r.top+r.height/2-by,dist=Math.hypot(dx,dy)||1,th=Math.atan2(dx,-dy),lunge=Math.min(120,dist*.3),lx=dx/dist*lunge,ly=dy/dist*lunge,Lk=kt.offsetHeight*.9,tx=bx+lx+Math.sin(th)*Lk,ty=by+ly-Math.cos(th)*Lk;kt.style.setProperty('--ang',(th*180/Math.PI).toFixed(1)+'deg');kt.style.setProperty('--tx',lx.toFixed(0)+'px');kt.style.setProperty('--ty',ly.toFixed(0)+'px');gl.uniform2f(P.loc.S1,(tx-a.left)/a.width,1-(ty-a.top)/a.height);gl.uniform2f(P.loc.S2,(bx-a.left)/a.width,1-(by-kt.offsetHeight*.55-a.top)/a.height);}}if(act==='slime'){const hs=[...arena.querySelectorAll('.story-fighter.slime-healed>button')].slice(0,3).map(f=>f.getBoundingClientRect());hs.forEach((r,i)=>gl.uniform2f([P.loc.S0,P.loc.S1,P.loc.S2][i],(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height/2-a.top)/a.height));gl.uniform1f(P.loc.N,hs.length);}if(act==='alter'){const tb=arena.querySelector('.story-fighter[data-fighter-id="'+storyImpact.enemy+'"]>button')||arena.querySelector('.story-fighter.alter-target>button');if(tb){const r=tb.getBoundingClientRect();gl.uniform2f(P.loc.S0,(r.left+r.width/2-a.left)/a.width,1-(r.top+r.height*.45-a.top)/a.height);}}if(act==='darkblade'){const hb=[...arena.querySelectorAll('.story-fighter.blade-hit>button')].map(f=>f.getBoundingClientRect());const rr=hb.length?hb:[...arena.querySelectorAll('.story-fighter[data-fighter-side=enemy]>button')].map(f=>f.getBoundingClientRect());if(rr.length){const xs=rr.map(r=>r.left+r.width/2),y=rr.reduce((n,r)=>n+r.top+r.height*.45,0)/rr.length;gl.uniform2f(P.loc.S0,(Math.min(...xs)-a.left)/a.width,1-(y-a.top)/a.height);gl.uniform2f(P.loc.S1,(Math.max(...xs)-a.left)/a.width,1-(y-a.top)/a.height);}}}};
 const lx=lc.getContext('2d'),unit=H/600,px=(cx-a.left)*scale,py=(cy-a.top)*scale,ch=c.height*scale,cw=c.width*scale;let bolts=[],boltAt=-1,arcs=[],arcAt=-1;
 cancelAnimationFrame(tfGL.raf);
 const _low=yuroGLLow_transformgl();let _sk=true,_pl=0;const frame=now=>{if(!cv.isConnected||tfGL.failed)return;if(++_pl%6===0)try{place();}catch{} if(_low&&(_sk=!_sk)){tfGL.raf=requestAnimationFrame(frame);return;}if(muiSync){muiSync=false;gl.uniform1f(P.loc.T,0);gl.uniform1f(P.loc.L,0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);try{gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));}catch{}t0=performance.now();tfGL.started.set(storyImpact,t0);document.body.classList.add('mui-go');const lag=t0-(tfGL.impactAt.get(storyImpact)||t0);if(lag>40&&typeof storyPending!=='undefined'&&storyPending&&typeof storyDelay==='function'){const cb=storyPending.callback,rem=Math.max(0,storyPending.deadline-Date.now());storyDelay((rem+lag)*(storySpeed||1),cb);}tfGL.raf=requestAnimationFrame(frame);return;}let t=(now-t0)/1000*speed;if(act==='mui'){const fe=fighter.isConnected?fighter:arena.querySelector('.story-fighter.uses-mui'),ca=fe?.getAnimations().find(x=>x.animationName==='mui-caster');if(ca&&ca.currentTime!=null)t=ca.playState==='finished'?dur:ca.currentTime/1000*speed;}let L=0;
  if(act==='titan'){lx.clearRect(0,0,W,H);const s=tfStrikeLevel(t);L=s;
   if(t>.08&&t<.3){const f=(t>.1&&t<.13)||(t>.2&&t<.24)?.5:0;if(f){if(boltAt<0||t-boltAt>.05){bolts=[];tfBolt(px+(Math.random()-.5)*W*.5,0,px+(Math.random()-.5)*W*.3,H*.18,H*.12,1.2,bolts);boltAt=t;}tfDrawBolts(lx,bolts,f,unit);L=f*.6;}}
   if(s>0){if(boltAt<.3||t-boltAt>.06){bolts=[];tfBolt(px+(Math.random()-.5)*cw*.6,-10,px,py-ch*.35,H*.22,3.2,bolts);boltAt=t;}tfDrawBolts(lx,bolts,s,unit);
    const g=lx.createRadialGradient(px,py-ch*.3,0,px,py-ch*.3,ch*.9);g.addColorStop(0,`rgba(255,240,190,${.7*s})`);g.addColorStop(1,'rgba(255,160,40,0)');lx.globalCompositeOperation='lighter';lx.fillStyle=g;lx.fillRect(0,0,W,H);}
   if(t>.55&&t<2.4){const fade=1-Math.max(0,(t-1.4)/1);if(arcAt<0||t-arcAt>.07){arcs=[];const n=2+(Math.random()*2|0);for(let i=0;i<n;i++){const an=Math.random()*6.283,r1=.55+Math.random()*.25,an2=an+(Math.random()-.5)*1.6;tfBolt(px+Math.cos(an)*cw*r1,py+Math.sin(an)*ch*r1*.6,px+Math.cos(an2)*cw*(r1+.25),py+Math.sin(an2)*ch*(r1+.2)*.6,ch*.12,1,arcs,2);}arcAt=t;}if(Math.random()<.75)tfDrawBolts(lx,arcs,.85*fade,unit);}}
  gl.uniform1f(P.loc.T,t);gl.uniform1f(P.loc.L,L);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);
  if(t<dur)tfGL.raf=requestAnimationFrame(frame);else{gl.clear(gl.COLOR_BUFFER_BIT);lx.clearRect(0,0,W,H);}};
 tfGL.raf=requestAnimationFrame(frame);
}catch{}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"transform-gl.js");}
/* technique-info.js */
globalThis.__yuroSkip=0;
const SPECIAL_TECHNIQUES=[
  {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='weatherreport',list:[{icon:'',name:'CONTRÔLE MÉTÉOROLOGIQUE',kanji:'',color:'#38bdf8',text:'Change le climat au hasard (jamais le même deux fois de suite). Utilisable à chaque tour.',tag:'Ulti · sans recharge'},{icon:'',name:'MAÎTRISE MÉTÉOROLOGIQUE',kanji:'',color:'#60a5fa',text:'Passif : le climat reste en place et applique son malus aux ennemis jusqu’à ce que Weather Report relance sa capacité (le nouveau climat remplace l’ancien) ou qu’il tombe. Brouillard : les attaques ennemies ont 15 % de chances de rater. Pluie torrentielle : ennemis −10 % de vitesse. Vent violent : ennemis −15 % de dégâts infligés. Blizzard : ennemis −15 % de vitesse et 10 % de chances de perdre leur tour. Orage électrique : 15 % de chances que leur ulti soit annulée.',tag:'Passif'}]}, {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='sasukems',list:[{icon:'',name:'AMATERASU',kanji:'',color:'#ff3b3b',text:'Inflige 140 % de son attaque à un ennemi et lui applique les flammes noires. La cible brûle pendant tout le combat et perd 10 % de ses PV max à chaque tour, sauf si elle est soignée, purifiée ou si Sasuke meurt.',tag:'Ulti · recharge 3 tours'},{icon:'',name:'SUSANOO',kanji:'',color:'#a855f7',text:'Passif : lorsque Sasuke tombe sous 60 % de ses PV, il active automatiquement son Susanoo. Il réduit les dégâts directs reçus de 30 % jusqu’à la fin du combat. Une seule fois par combat.',tag:'Passif · une fois par combat'}]},
 {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='benimaru',list:[{icon:'',name:'LUNE ROUGE',kanji:'紅月',color:'#ff5a2c',text:'Benimaru concentre ses flammes en une puissante attaque contre un adversaire : 160 % de son attaque, puis la cible brûle (7 % de son attaque pendant 2 tours). Ses charges de brûlure repartent de 0.',tag:'Recharge 3 tours'},{icon:'',name:'CLAIR DE LUNE',kanji:'月光',color:'#ffb35a',text:'Évolution : quand Benimaru atteint 3 charges de brûlure, sa prochaine technique devient Clair de Lune : 220 % de son attaque sur la cible, puis 50 % des dégâts subis par la cible sont renvoyés à l’adversaire qui a le moins de PV, et la cible brûle (5 % de sa propre attaque pendant 2 tours). Elle remplace Lune Rouge pour cette utilisation.',tag:'Évolution · automatique'},{icon:'',name:'KATA DES FLAMMES',kanji:'炎の型',color:'#ff7a3a',text:'Passif : chaque attaque de Benimaru brûle l’adversaire touché pendant 1 tour (5 % de son attaque) et lui donne une charge de brûlure. Chaque adversaire brûlé par Benimaru lui donne +5 % d’attaque et +2 % de vitesse (au plus +15 % d’attaque et +6 % de vitesse).',tag:'Passif · toujours actif'}]},
  {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='hisoka',list:[{icon:'',name:'TEXTURE TROMPEUSE',kanji:'薄っぺらな嘘',color:'#ff5ca8',text:'Hisoka utilise son Bungee Gum et sa Texture trompeuse pour créer une illusion et tromper ses adversaires. Il devient invisible pendant 1 tour : les adversaires ne peuvent pas le cibler avec leurs attaques directes. À la fin du tour, il révèle sa véritable position et inflige 200 % de son ATK à l’adversaire choisi (ce bonus d’attaque ne vaut que pour ce coup).',tag:'Recharge 3 tours'},{icon:'',name:'BUNGEE GUM',kanji:'伸縮自在の愛',color:'#ff8fc4',text:'Passif : chaque adversaire que Hisoka attaque reçoit une marque de Bungee Gum. Quand un adversaire marqué attaque Hisoka, il subit un retour de 10 % des dégâts infligés (une fois par tour pour chaque adversaire).',tag:'Passif · à chaque attaque'}]},
   {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='shiga',list:[{icon:'',name:'DÉSAGRÉGATION ABSOLUE',kanji:'崩壊',color:'#bfbab2',text:'Shigaraki attaque un adversaire en lui infligeant 150 % de son ATK en dégâts directs, puis lui applique l’effet de Désagrégation.\n- Cible principale : perd 12,5 % de ses PV maximum à chaque fin de tour pendant 3 tours.\n- Propagation : la Désagrégation se propage aux alliés de la cible et leur inflige 8 % de leurs PV maximum à chaque fin de tour pendant 3 tours.',tag:'Ulti · recharge 3 tours'},{icon:'',name:'RÉGÉNÉRATION ULTIME',kanji:'',color:'#ece9e3',text:'Grâce à sa régénération exceptionnelle, Shigaraki récupère automatiquement 10 % de ses PV maximum à chaque début de tour.\nSi Shigaraki passe sous les 30 % de ses PV maximum, sa régénération augmente à 15 % jusqu’à ce qu’il repasse au-dessus de ce seuil.',tag:'Passif'}]},{test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='ulqui',list:[{icon:'',name:'CERO OSCURAS',kanji:'',color:'#2fd6b5',text:'Ulquiorra libère un puissant Cero noir qui inflige 150 % de son ATK à tous les adversaires.',tag:'Ulti · recharge 3 tours'},{icon:'',name:'RÉGÉNÉRATION',kanji:'',color:'#7dffcf',text:'Ulquiorra récupère 5 % de ses PV maximum au début de chaque tour.',tag:'Passif'},{icon:'',name:'TRANSFORMATION – SEGUNDA ETAPA',kanji:'',color:'#3dffb0',text:'Lorsque Ulquiorra passe sous les 50 % de PV, il libère sa Segunda Etapa. Cette transformation est permanente et ne restaure aucun PV.\n- Régénération augmentée à 7 % des PV maximum par tour.\n- Sa capacité spéciale est remplacée par Lanza del Relámpago.',tag:'Passif'},{icon:'',name:'LANZA DEL RELÁMPAGO',kanji:'',color:'#c9fff0',text:'Ulquiorra projette une immense lance d’énergie sur un adversaire, infligeant 250 % de son ATK. L’attaque est annoncée un tour à l’avance. Si la cible est protégée par une garde, les dégâts sont réduits de moitié.',tag:'Ulti · Segunda Etapa · recharge 3 tours'}]}, {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='koku',list:[{icon:'',name:'LUNE SANGLANTE',kanji:'月の呼吸',color:'#e0364f',text:'- inflige 160 % de son ATK à une cible unique.\n- Applique un saignement pendant 3 tours.\n- Le saignement inflige 5 % de l’ATK de Kokushibo et réduit de 5 % les dégâts infligés par les ennemis sous son effet à chaque tour.\n- Kokushibo récupère immédiatement 25 % des dégâts infligés par cette ultime en PV.',tag:'Ulti · recharge 3 tours'},{icon:'',name:'RÉGÉNÉRATION DÉMONIAQUE',kanji:'上弦の壱',color:'#a66bff',text:'À chaque attaque effectuée, Kokushibo récupère 5 % des dégâts infligés en PV.\nLorsqu’un adversaire est sous l’effet du saignement, Kokushibo récupère également 3 % de ses PV maximum à la fin de son tour.',tag:'Passif'}]}, {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='roy',list:[{icon:'',name:'CLAQUEMENT DE FLAMMES',kanji:'焔の錬金術',color:'#ff6a1a',text:'Inflige 130 % de l’ATK de Roy Mustang à une cible. Possède 25 % de chances d’appliquer Brûlure pendant 2 tours. Si la cible est sous Embrasement, l’application est garantie et la Brûlure dure 3 tours.',tag:'Ulti · recharge 3 tours'},{icon:'',name:'RÉACTION EN CHAÎNE',kanji:'連鎖反応',color:'#ffb347',text:'À chaque attaque, 35 % de chances d’appliquer Embrasement à la cible. Une cible embrasée subissant une attaque de feu est automatiquement brûlée, même si l’attaque possède un taux de réussite aléatoire. Si la Brûlure appliquée dure moins de 3 tours, sa durée passe à 3 tours. La Brûlure inflige 10 % de l’ATK du personnage brûlé par tour. Lorsqu’un ennemi atteint 3 tours de Brûlure, il déclenche une explosion infligeant 50 % de l’ATK de Roy Mustang à tous les ennemis. La cible initiale perd sa Brûlure. Les ennemis touchés ne déclenchent pas d’explosion à leur tour.',tag:'Passif'}]},  {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='ishtar',list:[ {icon:'',name:'AN GAL TĀ KIGAL SHĒ',kanji:'',color:'#ffd45a',text:'Ishtar libère plusieurs faisceaux lumineux sur tous les adversaires, infligeant 130 % de son ATK à chacun. Après l’attaque, elle active le Jardin de Vénus pendant 6 tours, permettant à tous les alliés de récupérer 3 % de leurs PV maximum par tour, tandis qu’Ishtar en récupère 5 %.',tag:'Ulti · recharge 3 tours'},{icon:'',name:'TIR DE VÉNUS',kanji:'',color:'#b560ff',text:'Ishtar concentre l’énergie de Vénus dans son arc et tire un puissant projectile violet sur un adversaire, infligeant 250 % de son ATK. Si le Jardin de Vénus est actif, les dégâts passent à 300 %.',tag:'Ulti · recharge 3 tours'},{icon:'',name:'COURONNE DIVINE',kanji:'',color:'#e6c6ff',text:'Ishtar commence le combat avec 1 charge divine. Chaque fois qu’un allié est soigné par le Jardin de Vénus, elle gagne 1 charge supplémentaire. À 5 charges, sa prochaine capacité spéciale ignore 20 % de la réduction de dégâts adverse. Les charges sont ensuite réinitialisées. Si Ishtar est étourdie, elle perd toutes ses charges de Couronne divine.',tag:'Passif'}]},
  {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='asuna',list:[{icon:'',name:'SEA FIRRA',kanji:'シーフィラ',color:'#ff4a1e',text:'Ulti : Asuna soigne l’allié le plus blessé (elle comprise) de 20 % de ses PV max. Au premier ulti du combat, cet allié gagne aussi +10 % de vitesse jusqu’à la fin du combat.',tag:'Recharge 3 tours'},{icon:'',name:'MAÎTRISE DE LA RAPIÈRE',kanji:'細剣',color:'#ffd27a',text:'Attaque de base : trois estocs de rapière, chacun à 33 % de l’ATK d’Asuna (100 % au total). Chaque estoc prolonge de 1 tour les malus de la cible (brûlure, saignement), soit +3 tours par attaque.',tag:'Passif · tout le combat'},{icon:'',name:'DÉPASSEMENT DES LIMITES DU SYSTÈME',kanji:'限界突破',color:'#b8a0ff',text:'Passif : Asuna est insensible à tous les malus et effets négatifs. Ceux qu’on tente de lui infliger sont bloqués aussitôt.',tag:'Passif · tout le combat'}]},
  {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='kirito',list:[{icon:'',name:'STARDUST BURST STREAM',kanji:'スターバースト・ストリーム',color:'#4fd2ff',text:'Ulti : Kirito fonce sur un adversaire et enchaîne 16 coups avec ses deux épées, chacun à 15 % de son ATK (240 % au total). Chaque coup déclenche son passif.',tag:'Recharge 3 tours'},{icon:'',name:'ÉVOLUTION DES DOUBLES LAMES',kanji:'二刀流',color:'#bff0ff',text:'Passif : chaque coup porté par Kirito lui donne +2 % d’ATK et +1,48 de vitesse, jusqu’à 30 coups (+60 % d’ATK et +44,4 de vitesse). Les coups de l’ulti le déclenchent aussi.',tag:'Passif · tout le combat'},{icon:'',name:'DOUBLES ÉPÉES',kanji:'双剣',color:'#9fb4ff',text:'Attaque de base : deux coups d’épée, chacun à 50 % de l’ATK de Kirito (100 % au total). Chaque coup déclenche son passif.',tag:'Attaque de base'}]},
 {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='higuruma',list:[{icon:'',name:'TRIBUNAL D’EXÉCUTION',kanji:'誅伏賜死',color:'#f2c35a',text:'Technique (DOMAINE : TRIBUNAL D’EXÉCUTION, recharge 3) : 180 % sur la cible, Higuruma invoque Judgeman et place tous les adversaires sous jugement pendant 2 tours. Si un adversaire utilise son ultime pendant le jugement, il est condamné : il perd 50 % de son attaque jusqu’à sa prochaine attaque, et Higuruma reçoit l’Épée du bourreau.',tag:'Technique · domaine'},{icon:'',name:'ÉPÉE DU BOURREAU',kanji:'処刑人の剣',color:'#e8e8e8',text:'Disponible seulement sur la prochaine attaque de Higuruma après une condamnation ; elle disparaît même si l’attaque est esquivée ou si l’adversaire est protégé. Si elle touche, la technique de l’adversaire est confisquée : il ne peut plus l’utiliser (sauf purification ou résurrection).',tag:'Après une condamnation'}]},
 {test:c=>typeof rwIdentify==='function'&&rwIdentify({},c)==='julius',list:[{icon:'',name:'CHRONO STASIS GRIGORA',kanji:'時間魔法',color:'#ffd56b',text:'Julius fige les adversaires pendant 1 tour. Même s’ils ont déjà joué ce tour-ci, ils perdent leur prochain tour. Utilisable une 2e fois 4 tours plus tard.',tag:'2 fois par combat · recharge 4 tours'},{icon:'',name:'CHRONO ANASTASIS',kanji:'時間回帰',color:'#fff1b8',text:'Passif : une fois par combat, Julius revient à la vie avec les PV qu’il avait au début du tour où il a été vaincu, grâce à son sort Chrono Anastasis.',tag:'Passif · une fois par combat'}]},
 {test:c=>isAriseCaster({},c),list:[{icon:'✦',name:'ARISE',kanji:'起きろ',color:'#a547ff',text:'Sung invoque l’ombre de ton choix (Igris, Beru ou Tank), qui combat à ses côtés jusqu’à son élimination ou son remplacement (une seule à la fois). Leurs PV dépendent des PV max de Sung. Si Sung meurt, ses ombres disparaissent.',tag:'Recharge 3 tours'},{icon:'',name:'IGRIS · CHEVALIER FIDÈLE',kanji:'イグリス',color:'#8f6bff',text:'DPS (240 ATK, 50 % des PV max de Sung). À chaque attaque réussie, Igris gagne +5 % de dégâts, jusqu’à 3 fois. Les bonus disparaissent quand il quitte le terrain.',tag:'Ombre · Dégâts'},{icon:'',name:'BERU · RÉGÉNÉRATION ROYALE',kanji:'ベル',color:'#5fd0ff',text:'Polyvalent (190 ATK, 65 % des PV max de Sung). À chaque élimination, Beru récupère 15 % de ses PV max et gagne +5 % d’attaque, jusqu’à 3 fois.',tag:'Ombre · Polyvalent'},{icon:'',name:'TANK · REMPART DES OMBRES',kanji:'タンク',color:'#9aa4b8',text:'Tank (120 ATK, 75 % des PV max de Sung). Quand un allié est attaqué, le Tank a 25 % de chances d’intercepter l’attaque et d’en subir les dégâts à sa place.',tag:'Ombre · Tank'}]},
 {test:c=>isRikaCaster({},c),list:[{icon:'♥',name:'RIKAAA',kanji:'里香',color:'#ff5c8a',text:'Invoque Rika (70 % des stats de Yuta), qui se bat à ses côtés pendant 2 tours.',tag:'Une fois par combat'}]},
 {test:c=>isCidCaster({},c),list:[{icon:'☢',name:'I AM ATOMIC',kanji:'アイ・アム・アトミック',color:'#8f6bff',text:'Explosion atomique : Cid inflige 200 % de son attaque à tous les adversaires (plus la puissance accumulée par PUISSANCE DISSIMULÉE). Chaque adversaire touché perd 5 % d’attaque pendant 2 tours.',tag:'Une fois par combat'},{icon:'',name:'PUISSANCE DISSIMULÉE',kanji:'陰の実力者',color:'#a58bff',text:'Passif : Cid subit 10 % de dégâts en moins, mais inflige aussi 10 % de dégâts en moins. À chaque tour, il accumule de l’attaque pour sa prochaine capacité spéciale : +12,5 % par tour pendant les 5 premiers tours, puis +7,5 % par tour à partir du 6e. L’accumulation est illimitée.',tag:'Passif · à chaque tour'}]},
 {test:c=>isGojoCaster({},c),list:[{icon:'∞',name:'INFINITY VOID',kanji:'無量空処',color:'#5b8bff',text:'Extension du territoire : Gojo gagne +25 % de PV max et d’attaque et +10 % de vitesse jusqu’à la fin du combat. Tous les adversaires perdent 10 % de vitesse pendant 2 tours.',tag:'Une fois par combat'},{icon:'',name:'L’INFINI',kanji:'無下限',color:'#8fb0ff',text:'Passif : grâce à l’Infini, Gojo subit 20 % de dégâts en moins.',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isGarouCosmicName==='function'&&isGarouCosmicName({},c),list:[{icon:'✦',name:'COUPE COSMIQUE',kanji:'宇宙斬',color:'#b48cff',text:'Garou fige le temps, file à travers le cosmos et tranche l’univers en deux : 120 % de son attaque sur chaque adversaire. PEUR COSMIQUE : chaque adversaire encore debout est paralysé pendant 1 tour (la garde ou un renvoi l’en protège).',tag:'Une fois par combat'}]},  {test:c=>typeof isItachiGenjutsuName==='function'&&isItachiGenjutsuName({},c),list:[{icon:'👁',name:'GENJUTSU',kanji:'幻術',color:'#e8433a',text:'Le Sharingan d’Itachi s’éveille : toute l’équipe adverse tombe dans une illusion. Chaque adversaire piégé est paralysé pendant 1 tour et encaisse 60 % de l’attaque d’Itachi. Ceux qui esquivent ou résistent n’y sont pas pris.',tag:'Une fois par combat · Itachi LR'},{icon:'',name:'AMATERASU',kanji:'天照',color:'#6b2bd1',text:'Passif : au moment de son Genjutsu, Itachi embrase un adversaire au hasard de flammes noires : la cible brûle pendant tout le combat et perd 10 % de ses PV max à chaque tour, sauf si elle est soignée, purifiée ou si Itachi meurt.',tag:'Passif · au Genjutsu'}]},
 {test:c=>typeof isPucciHeavenName==='function'&&isPucciHeavenName({},c),list:[{icon:'⏩',name:'MADE IN HEAVEN',kanji:'メイド・イン・ヘブン',color:'#8f6bff',text:'Pucci accélère le temps : toute l’équipe adverse est paralysée pendant 1 tour, puis il lâche une rafale de coups sur 2 adversaires (la cible et celui qui a le plus de PV), à 90 % de son attaque chacun.',tag:'Une fois par combat'},{icon:'⏬',name:'TEMPS ACCÉLÉRÉ',kanji:'加速',color:'#b9a6ff',text:'Passif : après avoir accéléré le temps, Pucci réduit l’attaque de chaque adversaire de 10 % pendant 1 tour (sur sa prochaine attaque, une fois la paralysie passée). Le voile de Haki de Xebec le bloque.',tag:'Passif · après Made in Heaven'}]},
 {test:c=>isAkazaCaster({},c),list:[{icon:'❄',name:'MORT DESTRUCTIVE',kanji:'破壊殺',color:'#ff6b7a',text:'Akaza attire les 2 prochaines attaques et subit 50 % de dégâts en moins.',tag:'Une fois par combat'}]},
 {test:c=>isMadaraCaster({},c),list:[{icon:'⚡',name:'FULL POWER',kanji:'完全体',color:'#e9e6f2',text:'Madara libère toute sa puissance : PV max +25 %, soin de 10 % et attaque +30 % jusqu’à la fin du combat.',tag:'Une fois par combat'},{icon:'👁',name:'RINNEGAN',kanji:'輪廻眼',color:'#c7a8ff',text:'Esquive la prochaine attaque, quelle qu’elle soit (même de zone ou une paralysie), puis dégâts ×1,5 au tour suivant.',tag:'Après Full Power · une fois'}]},
 {test:c=>isTimeStopCaster({},c)&&/^dio/.test(String(c.name||'').toLowerCase().replace(/[^a-z]/g,'')),list:[{icon:'⏳',name:'ZA WARUDO',kanji:'ザ・ワールド',color:'#ffd56b',text:'Dio arrête le temps : les adversaires sont figés pendant 1 tour. Même s’ils ont déjà joué ce tour-ci, ils perdent leur prochain tour. Utilisable une 2e fois 4 tours plus tard.',tag:'2 fois par combat · recharge 4 tours'},{icon:'',name:'VAMPIRE',kanji:'吸血鬼',color:'#c4142a',text:'Passif : lorsque Dio attaque un adversaire, il récupère 5 % de ses PV maximum. Si l’adversaire est affecté par un contrôle, cette récupération passe à 8 %.',tag:'Passif · à chaque attaque'}]},
 {test:c=>isTimeStopCaster({},c),list:[{icon:'⏱',name:'ARRÊT DU TEMPS',kanji:'時間停止',color:'#7fd6ff',text:'Fige les adversaires pendant 1 tour. Même s’ils ont déjà joué ce tour-ci, ils perdent leur prochain tour. Utilisable une 2e fois 4 tours plus tard.',tag:'2 fois par combat · recharge 4 tours'}]},
 {test:c=>isBrolyName({},c)&&!TECHNIQUE_LOW_TIERS.has(c.rarity),art:'assets/broly-legendaire-v2.webp',list:[{icon:'💢',name:'RAGE',kanji:'怒り',color:'#ff4b4b',text:'Broly déchaîne une série dévastatrice de 8 coups sur un adversaire : 18 % de son attaque par coup, 23 % par coup s’il est transformé.',tag:'Recharge 3 tours'},{icon:'⚡',name:'SAIYAN LÉGENDAIRE',kanji:'伝説の超サイヤ人',color:'#2bff6a',text:'Passif : quand Broly tombe à 50 % de ses PV ou moins, il se transforme automatiquement en Super Saiyan légendaire : il récupère 10 % de ses PV max et gagne +15 % d’attaque. Chaque attaque ennemie qu’il subit lui donne +10 % d’attaque (jusqu’à +30 %).',tag:'Passif · automatique'}]},
 {test:c=>typeof isLelouchName==='function'&&isLelouchName({},c),list:[{icon:'👁',name:'MIROIR',kanji:'ギアス',color:'#ff1f4b',text:'Lelouch active un Geass miroir : pendant 2 tours, la prochaine attaque ou capacité qui le vise est renvoyée à 100 % sur son lanceur (même une paralysie).',tag:'Recharge 3 tours'},{icon:'',name:'ZERO',kanji:'ゼロ',color:'#ff5a72',text:'Passif : tant que Lelouch est en vie, ses alliés gagnent 10 % d’ATK. La première fois qu’un adversaire attaque Lelouch, il s’attaque lui-même à hauteur de 50 % de son ATK (une fois par adversaire).',tag:'Passif · tout le combat'}]},
 {test:c=>typeof isXebecName==='function'&&isXebecName({},c),list:[{icon:'⚡',name:'HAKI',kanji:'覇王色',color:'#ff4a5a',text:'Xebec libère son Haki des rois : chaque allié est enveloppé d’un voile qui annule complètement la prochaine attaque adverse qui le touche, paralysies et contrôles compris (Makima, Pucci, Dio…). L’attaque n’est pas renvoyée. Le voile tombe au tour suivant de son équipe.',tag:'Recharge 3 tours'},{icon:'',name:'CAPITAINE DES ROCKS PIRATES',kanji:'ロックス海賊団',color:'#ff8a6a',text:'Passif : Xebec commande l’équipage le plus puissant de l’histoire. Tant qu’il est en vie, ses alliés gagnent 10 % de PV max.',tag:'Passif · tant qu’il est en vie'}]},
 {test:c=>typeof isGutsName==='function'&&isGutsName({},c),list:[{icon:'🗡',name:'DRAGON SLAYER',kanji:'ドラゴンころし',color:'#c4142a',text:'Guts abat son immense épée sur l’adversaire visé : 120 % de son attaque (bonus de rage compris).',tag:'Recharge 3 tours'},{icon:'',name:'BERSERKER',kanji:'狂戦士',color:'#ff4a5a',text:'Passif : au début du combat, Guts revêt l’armure du Berserker. Une jauge de rage s’allume au-dessus de lui : elle monte d’un niveau à chaque coup qu’il donne ou reçoit (6 niveaux), +10 % de dégâts par niveau.',tag:'Passif · dès le début du combat'}]},
 {test:c=>typeof isAinzName==='function'&&isAinzName({},c),list:[{icon:'☠',name:'CRÉATION DE MORT-VIVANT',kanji:'アンデッド作成',color:'#b98cff',text:'Ainz relève l’allié tombé au combat le plus fort en Chevalier de la mort : une nouvelle carte avec 70 % des stats d’Ainz (PV, attaque, vitesse, critique), qui revient avec tous ses PV et joue au tour suivant. Le chevalier n’a plus les techniques de la carte d’origine. Impossible si aucun allié n’est tombé.',tag:'Recharge 4 tours'},{icon:'💀',name:'PERTE D’HUMANITÉ',kanji:'人間性の喪失',color:'#8f5bff',text:'Passif : son corps de mort-vivant étouffe toutes les émotions fortes (peur, colère, tristesse…). Ainz est insensible aux étourdissements, paralysies et contrôles (Haki des Rois, Genjutsu, Made in Heaven, Kamusari, Coupe cosmique, DOMINATION, gel de Douma…) et à la provocation : ses attaques ne sont jamais détournées vers la carte qui provoque. L’arrêt du temps et la porte de Muzan le touchent toujours.',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isZenoName==='function'&&isZenoName({},c),list:[{icon:'✦',name:'ARBITRE DU TOURNOI',kanji:'全王',color:'#dfe9ff',text:'Dans le Tournoi du pouvoir, il est interdit de tuer : pendant les 3 tours qui suivent, si un allié est mis K.O., Zeno renvoie 150 % des dégâts du coup à l’attaquant (l’allié tombe quand même).',tag:'Une fois par combat'},{icon:'',name:'ROI DES UNIVERS',kanji:'全宇宙の王',color:'#b8c8ff',text:'Passif : chaque tour où Zeno n’est pas diverti (aucune carte mise K.O., peu importe le camp), il s’impatiente et gagne 10 % d’attaque (jusqu’à +50 %). Il donne aussi 5 % d’attaque à chaque combattant de Dragon Ball de son équipe, par combattant de Dragon Ball présent (même après sa mort).',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isMakimaName==='function'&&isMakimaName({},c),list:[{icon:'⛓',name:'CONTRAT SACRIFICIEL',kanji:'契約',color:'#f2c35a',text:'Makima sacrifie un citoyen japonais à travers un rituel : elle retourne la puissance de sa cible contre elle-même, qui encaisse 150 % de sa propre attaque, et la force à passer son prochain tour. Makima se soigne de la moitié des dégâts infligés.',tag:'Recharge 3 tours'},{icon:'',name:'DOMINATION ABSOLUE',kanji:'支配',color:'#f7d98a',text:'Passif : après avoir utilisé son ultime, Makima domine le champ de bataille et ne peut plus être ciblée directement pendant 1 tour. Les effets qui ne la visent pas directement (attaques de zone, étourdissements de zone) la touchent toujours.',tag:'Passif · après Contrat sacrificiel'}]},
 {test:c=>typeof isTojiName==='function'&&isTojiName({},c),list:[{icon:'🗡',name:'ARSENAL',kanji:'天与呪縛',color:'#d8dde2',text:'Toji sort un outil maudit du fléau-ver et frappe aussitôt (130 % de son attaque). Tu choisis l’outil toi-même : un appui sur ARSENAL ouvre une roue de trois armes à côté du bouton, puis un appui sur l’arme lance la technique. Lance céleste inversée (soin de 100 % des dégâts infligés), Sabre fendeur d’âme (saignement 3 tours à 30 % de son attaque), Nuage joueur (étourdit la cible 1 tour). Chaque arme ne sert qu’une fois tant que les trois n’ont pas été utilisées ; ensuite, tout l’arsenal revient.',tag:'Recharge 3 tours'},{icon:'',name:'CORPS RÉINCARNÉ',kanji:'天与の肉体',color:'#b8c2cc',text:'Passif : grâce à sa Restriction Céleste, une fois par combat, un coup fatal laisse Toji à 1 PV. Il récupère aussitôt 20 % de ses PV max et ignore les effets de contrôle pendant 1 tour.',tag:'Passif · une fois par combat'}]},
 {test:c=>typeof isMugetsuName==='function'&&isMugetsuName({},c),list:[{icon:'🌑',name:'MUGETSU',kanji:'無月',color:'#e8e8e8',text:'Ichigo concentre toute son énergie spirituelle dans sa lame avant de disparaître : en un instant, il traverse son adversaire et inflige 160 % de son attaque. Pendant 1 tour, la cible ne peut plus utiliser sa technique ni esquiver les attaques d’Ichigo.',tag:'Recharge 3 tours'},{icon:'',name:'SACRIFICE',kanji:'犠牲',color:'#bdbdbd',text:'Passif : à chaque utilisation de Mugetsu, Ichigo sacrifie 15 % de ses PV maximum pour gagner 20 % d’attaque pour le reste du combat.',tag:'Passif · à chaque Mugetsu'}]},
 {test:c=>typeof isMajinVegetaName==='function'&&isMajinVegetaName({},c),list:[{icon:'💥',name:'EXPLOSION FINALE',kanji:'自爆',color:'#ffcf3a',text:'Majin Vegeta concentre toute son énergie et explose sur l’équipe adverse : 240 % de son attaque sur chaque adversaire, impossible à esquiver. Il ne survit pas à ses blessures et quitte le combat.',tag:'Une fois · sacrifice'},{icon:'',name:'FIERTÉ SAIYAN',kanji:'サイヤ人の誇り',color:'#ffe27a',text:'Passif : quand les PV de Majin Vegeta passent sous 50 %, son attaque augmente de 30 %.',tag:'Passif · sous 50 % de PV'}]},
 {test:c=>typeof isShanksName==='function'&&isShanksName({},c),list:[{icon:'⚔',name:'KAMUSARI',kanji:'神避',color:'#e0242f',text:'Shanks enveloppe Gryphon de Haki des rois et tranche l’adversaire visé (150 % de son attaque). Le Haki déborde ensuite sur toute l’équipe adverse : chaque adversaire qui a moins de PV que Shanks est paralysé et passe son prochain tour.',tag:'Recharge 3 tours'},{icon:'',name:'HAKI DE L’OBSERVATION AVANCÉ',kanji:'見聞色',color:'#ff7a7a',text:'Passif : chaque attaque que Shanks subit d’un adversaire qui a moins de PV que lui a 15 % de chances d’être esquivée, grâce à son Haki de l’observation et à la pression qu’il impose.',tag:'Passif · toujours actif'}]},{test:c=>typeof isBlackFreezerName==='function'&&isBlackFreezerName({},c),list:[{icon:'🟣',name:'ORBE DE DESTRUCTION',kanji:'破壊',color:'#c04dff',text:'Black Freezer charge une sphère d’énergie pourpre et la lance sur l’adversaire visé (160 % de son attaque).',tag:'Recharge 3 tours'}]},
 {test:c=>typeof isHashiramaSenpoName==='function'&&isHashiramaSenpoName({},c),list:[{icon:'🌳',name:'SENPO MOKUTON',kanji:'仙法・木遁',color:'#7fc95a',text:'Hashirama fait surgir une statue de bois aux mille mains qui martèle l’adversaire visé : 4 coups de 40 % de son attaque (160 % au total). Si la cible meurt avant le 4e coup, les coups restants passent sur un autre adversaire.',tag:'Recharge 3 tours'},{icon:'',name:'MOKUTON SHINJU',kanji:'木遁・真数千手',color:'#a6e07a',text:'Passif : à chaque technique, Hashirama vole à sa cible 10 % de son attaque (pendant 2 tours) et 10 % de ses PV max (pour tout le combat).',tag:'Passif · à chaque technique'}]},
 {test:c=>typeof isFrierenBHName==='function'&&isFrierenBHName({},c),list:[{icon:'◉',name:'BLACK HOLE',kanji:'黒い穴',color:'#a98bff',text:'Frieren ouvre un cercle magique autour d’un trou noir : jusqu’à son prochain tour, toutes les attaques et capacités qui la visent sont absorbées puis renvoyées sur leur lanceur par un rayon Zoltraak (dégâts et paralysies compris).',tag:'Recharge 3 tours'},{icon:'⬡',name:'MAGIE DÉFENSIVE',kanji:'防御魔法',color:'#7fd8ff',text:'Passif : au début de chaque combat, un bouclier de mana protège Frieren. Les 2 premiers coups qu’elle reçoit (attaques ou capacités) ne lui font que 50 % des dégâts.',tag:'Passif · 2 premiers coups'}]},
 {test:c=>typeof isYamiName==='function'&&isYamiName({},c),list:[{icon:'⚔',name:'DIMENSION SLASH',kanji:'次元斬り',color:'#b0183a',text:'Au bout de 2 tours, Yami tire son katana et tranche la dimension elle-même : la carte visée est coupée en deux et subit 180 % de son attaque.',tag:'Dès le tour 3 · recharge 3 tours'},{icon:'',name:'PERCEPTION DU KI',kanji:'気の感知',color:'#d0405a',text:'Passif : Yami contrôle le mana environnant. Son premier Dimension Slash frappe aussi les autres adversaires à 60 % de son attaque. Ensuite, jusqu’à la fin du combat, ses attaques et ses Dimension Slash touchent aussi les autres adversaires à 30 % de son attaque.',tag:'Passif · après le 1er Dimension Slash'}]},
 {test:c=>typeof isAxelName==='function'&&isAxelName({},c),list:[{icon:'🌪',name:'TORNADE DE FEU',kanji:'ファイアトルネード',color:'#ff6a1f',text:'Axel s’élance en tournoyant et frappe l’adversaire visé avec une colonne de flammes : 150 % de son attaque, 225 % si la cible brûle déjà.',tag:'Recharge 3 tours'},{icon:'🔥',name:'BRÛLURE',kanji:'炎',color:'#ff9a3c',text:'Passif : chaque attaque normale a 30 % de chances d’enflammer la cible, qui perd 5 % de ses PV max par tour pendant 2 tours (au plus 50 % de l’attaque d’Axel par tour).',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isBorosSecondFormName==='function'&&isBorosSecondFormName({},c),list:[{icon:'☄',name:'COLLAPSING STAR ROARING CANNON',kanji:'崩星咆哮砲',color:'#7f8cff',text:'Boros concentre toute son énergie et la libère en un rayon géant qui balaie toute l’équipe adverse : 130 % de son attaque sur chaque adversaire. Après Meteoric Burst, il devient une charge en comète : 200 % sur la cible et 90 % sur les autres.',tag:'Recharge 4 tours'},{icon:'💜',name:'METEORIC BURST',kanji:'流星の如き爆発',color:'#b47dff',text:'Passif : la première fois que Boros tombe à 0 PV, il se transforme et revient à la vie avec 40 % de ses PV max. Son canon devient alors une charge en comète : 200 % sur la cible et 90 % sur les autres adversaires.',tag:'Automatique · une fois par combat'},{icon:'♻',name:'RÉGÉNÉRATION',kanji:'再生',color:'#5fe0b0',text:'Passif : au début de chacun de ses tours, Boros récupère 7 % de ses PV max.',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isGarpName==='function'&&isGarpName({},c),list:[{icon:'✴',name:'GALAXY IMPACT',kanji:'銀河',color:'#ffb12e',text:'Garp concentre toute sa force dans un seul poing et l’abat sur l’adversaire visé (200 % de son attaque).',tag:'Recharge 3 tours'}]},
 {test:c=>typeof isAizenHogyokuName==='function'&&isAizenHogyokuName({},c),list:[{icon:'◉',name:'ULTRAFRAGOR',kanji:'破道',color:'#a77bff',text:'Aizen frappe l’adversaire visé (150 % de son attaque) : l’impact libère une onde de choc qui touche tous les autres adversaires (70 % de son attaque chacun).',tag:'Recharge 3 tours'},{icon:'',name:'HOGYOKU',kanji:'崩玉',color:'#c9a7ff',text:'Passif : Aizen se régénère à hauteur de 50 % des dégâts infligés par son attaque.',tag:'Passif · à chaque attaque'},{icon:'',name:'PRISON SPIRITUELLE',kanji:'霊圧の牢獄',color:'#8f6bff',text:'Passif : à chaque attaque, Aizen a 15 % de chances d’étourdir l’adversaire touché (une fois par combat au maximum).',tag:'Passif · une fois par combat'}]},
 {test:c=>typeof isJanembaName==='function'&&isJanembaName({},c),list:[{icon:'✦',name:'DIMENSION',kanji:'次元',color:'#ff5fc8',text:'Janemba se désagrège en blocs de couleur, se reforme juste devant l’adversaire visé et le tranche avec son épée (160 % de son attaque). La première fois, il gagne aussi 2 esquives : les 2 prochaines attaques qui le visent sont évitées (une seule fois par combat).',tag:'Recharge 3 tours'},{icon:'',name:'MANIPULATION DIMENSIONNELLE',kanji:'次元操作',color:'#ff8ad8',text:'Passif : à chaque attaque qu’il fait, Janemba a 20 % de chances de recharger une esquive (2 esquives au plus).',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isShinraName==='function'&&isShinraName({},c),list:[{icon:'🔥',name:'EMPREINTES DU DIABLE',kanji:'悪魔の足跡',color:'#ffd27a',text:'Shinra s’élance sur la cible en concentrant ses flammes dans ses pieds : 150 % de son attaque, puis brûlure pendant 2 tours (30 % de son attaque par tour). Il gagne +10 % de vitesse pour son prochain tour.',tag:'Recharge 3 tours'},{icon:'',name:'ADORA BURST',kanji:'アドラバースト',color:'#ffb35a',text:'Passif : au début de chaque tour, Shinra gagne +2 % de vitesse, cumulable 5 fois (+10 % au plus), jusqu’à la fin du combat.',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isGokuMuiName==='function'&&isGokuMuiName({},c),list:[{icon:'🌀',name:'MUI',kanji:'身勝手の極意',color:'#c9d6ff',text:'Goku passe en Ultra Instinct : il se téléporte sur l’adversaire visé et lui assène un coup de poing destructeur (170 % de son attaque). Au premier ulti du combat seulement, il esquive ensuite toutes les attaques pendant 3 tours.',tag:'Recharge 3 tours'},{icon:'',name:'CONTRE-ATTAQUE',kanji:'反撃',color:'#a9bcff',text:'Passif : à chaque attaque, Goku a 20 % de chances de gagner une esquive (2 au plus). Chaque fois qu’il esquive une attaque, il contre-attaque avec 100 % de son attaque.',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isAyanokojiName==='function'&&isAyanokojiName({},c),list:[{icon:'⇄',name:'ÉCHANGE',kanji:'交換',color:'#7fd4ff',text:'Ayanokōji échange son pourcentage de PV avec celui de l’adversaire visé : à 20 % face à un ennemi à 90 %, il remonte à 90 % et l’ennemi tombe à 20 %. L’adversaire peut l’esquiver ou le renvoyer avec un Miroir. Ne fonctionne que sur une cible qui a plus de 30 % de PV.',tag:'Dès le tour 4 · recharge 3 tours'},{icon:'',name:'MANIPULATION',kanji:'操作',color:'#9fdcff',text:'Passif : une fois par combat, la première attaque qui vise Ayanokōji est redirigée vers l’allié qui a le plus de PV max : cet allié subit l’attaque à sa place.',tag:'Passif · une fois par combat'}]},
 {test:c=>typeof isYamamotoName==='function'&&isYamamotoName({},c),list:[{icon:'🔥',name:'BANKAI · ZANKA NO TACHI',kanji:'残火の太刀',color:'#ff7a1a',text:'Yamamoto condense toutes ses flammes dans sa lame et se fend droit devant : une ligne de feu frappe la cible, qui explose (140 % de son attaque) puis brûle pendant 4 tours (30 % de son attaque par tour). Kyokujitsujin ignore les boucliers et toute réduction de dégâts : aucune défense possible.',tag:'Recharge 3 tours'},{icon:'',name:'KAKA JŪMAN’OKUSHI DAISŌJIN',kanji:'火火十万億死大葬陣',color:'#c8743a',text:'Passif : chaque fois qu’une carte, alliée ou ennemie, est mise K.O., son squelette calciné se relève du côté de Yamamoto (2 au plus). À chaque attaque de Yamamoto, ses squelettes frappent la même cible, à 40 % de son attaque chacun. Si Yamamoto est étourdi ou K.O., ils n’agissent pas.',tag:'Passif · 2 squelettes au plus'}]},
 {test:c=>typeof isSeiichiName==='function'&&isSeiichiName({},c),list:[{icon:'✚',name:'SUZAKU',kanji:'朱雀',color:'#45e89a',text:'Seiichi invoque Suzaku et soigne toute son équipe encore en vie, lui compris : chacun récupère 25 % des PV max de Seiichi.',tag:'Recharge 3 tours'},{icon:'⚔',name:'IAI WHITE PURITY STYLE',kanji:'居合・白浄',color:'#ffd34d',text:'Passif : son iai est si pur que ses attaques ne peuvent pas être esquivées (Rinnegan, DIMENSION, Ultra Instinct…). Le blocage de Xebec, le Miroir du Geass et les armures restent actifs.',tag:'Passif · toujours actif'},{icon:'🔥',name:'GAIBU SUZAKU',kanji:'外部・朱雀',color:'#ff7a45',text:'Passif : la première fois que Seiichi tombe au combat, les flammes de Suzaku le ramènent à la vie avec 30 % de ses PV max (une seule fois par combat).',tag:'Passif · une fois par combat'}]},
 {test:c=>typeof isRimuruName==='function'&&isRimuruName({},c),list:[{icon:'💧',name:'SLIME',kanji:'スライム',color:'#5fc8ff',text:'Rimuru reprend sa forme de slime : il purifie toute son équipe, lui compris (brûlures, saignements, paralysies, marques…) et soigne chacun de ses alliés de 30 % de ses PV max, lui compris. Même étourdi, il peut lancer SLIME pour libérer toute son équipe.',tag:'Recharge 3 tours'},{icon:'',name:'PRÉDATEUR ULTIME',kanji:'暴食之王',color:'#7fd8ff',text:'Passif : à chaque élimination d’un adversaire, Rimuru absorbe son énergie : il récupère 30 % de ses PV maximum et gagne 30 % d’attaque.',tag:'Passif · à chaque élimination'}]},
 {test:c=>typeof isChrolloName==='function'&&isChrolloName({},c),list:[{icon:'📖',name:'SKILL HUNTER',kanji:'盗賊の極意',color:'#9b6bff',text:'Chrollo ouvre le Bandit’s Secret et vole la technique de l’adversaire visé : elle s’inscrit sur une page de son livre. L’adversaire ne peut plus s’en servir pendant 2 tours puis la récupère, et Chrollo peut l’utiliser une fois à partir de son tour suivant. Comme All For One, il ne frappe pas : si la cible n’a pas de technique, il lui vole 25 % de son attaque.',tag:'Une fois par combat'},{icon:'',name:'SKILL HUNTER · COPIE',kanji:'盗賊の極意',color:'#b89bff',text:'Passif : Chrollo copie les techniques spéciales des adversaires uniquement lorsqu’il en subit les effets, et les enregistre dans son livre. Au plus 2 copies à la fois (pas de troisième tant que les deux emplacements sont occupés) ; chacune ne sert qu’une fois par combat et reste dans le livre jusqu’à son utilisation. Il doit respecter 3 tours entre chaque ultime, même avec une technique copiée.',tag:'Passif · combats entre joueurs'}]},
 {test:c=>typeof isAfoName==='function'&&isAfoName({},c),list:[{icon:'🜲',name:'ALTER',kanji:'オール・フォー・ワン',color:'#c4142a',text:'All For One arrache la technique et le passif de l’adversaire visé : il peut utiliser la technique une fois au tour suivant et garde le passif tout le combat (l’adversaire garde sa technique). Si l’adversaire n’a pas de technique, il lui vole 25 % de son attaque.',tag:'Une fois par combat'},{icon:'💥',name:'ACTIVATION TOTALE',kanji:'全開',color:'#ff2d4a',text:'Débloquée à 10 % de ses PV max : All For One fusionne tous ses Alters et frappe l’ennemi qui a le plus de PV (150 % de son attaque). Ses alliés perdent 10 % de leurs PV max, puis All For One meurt.',tag:'Une fois par combat'},{icon:'',name:'REWIND',kanji:'巻き戻し',color:'#8a1020',text:'Passif : son corps se détériore, il perd 3 % de ses PV max à la fin de chacun de ses tours (sans pouvoir en mourir).',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isMihawkName==='function'&&isMihawkName({},c),list:[{icon:'🗡',name:'DARK BLADE',kanji:'黒刀 夜',color:'#3dff9a',text:'Mihawk abat Yoru : une entaille noire traverse toute la ligne adverse (80 % sur la cible, 50 % sur les autres). Les cibles touchées sont marquées et subissent 20 % de dégâts en plus des attaques pendant 2 tours. Ses alliés gagnent 20 % de vitesse pendant 2 tours.',tag:'Recharge 3 tours'},{icon:'',name:'HÉRITIER DE YORU',kanji:'夜の継承',color:'#9dffc9',text:'Passif : à sa mort, Mihawk donne 50 d’attaque à chacun de ses deux alliés encore en vie, ou 75 s’il n’en reste qu’un (pendant 2 tours).',tag:'Passif · à sa mort'}]},
 {test:c=>typeof isEscanorName==='function'&&isEscanorName({},c),list:[{icon:'🔥',name:'ARMURE DE FEU',kanji:'傲慢の罪',color:'#ff9a1a',text:'Escanor s’enveloppe de flammes : pendant 2 tours il n’encaisse que 50 % des dégâts et attire sur lui toutes les attaques visant son équipe ; ceux qui le frappent prennent feu (brûlure 2 tours) ; quand l’armure tombe, toute la part absorbée est renvoyée en flammes à l’équipe adverse.',tag:'Recharge 4 tours'},{icon:'',name:'SUNSHINE',kanji:'',color:'#ffd27a',text:'Passif : tant que ses PV sont à 50 % ou plus (plein jour), Escanor subit 15 % de dégâts en moins et ne peut pas être brûlé. Sous 50 % (coucher du soleil), il perd cette réduction mais son Armure de feu se recharge en 3 tours. Les dégâts de brûlure de toute son équipe augmentent de 10 %.',tag:'Passif · tout le combat'}]},
 {test:c=>typeof isYoriichiName==='function'&&isYoriichiName({},c),list:[{icon:'☀️',name:'SOUFFLE DU SOLEIL',kanji:'日の呼吸',color:'#ff8a1a',text:'Yoriichi trace une grande entaille de feu solaire sur sa cible : 170 % de son attaque, puis brûlure pendant 5 tours (20 % de son attaque par tour).',tag:'Recharge 3 tours'},{icon:'',name:'DANSE DU DIEU DU FEU',kanji:'ヒノカミ神楽',color:'#ffae4a',text:'Passif : chaque attaque de Yoriichi brûle la cible pendant 1 tour. Chaque fois qu’un adversaire est brûlé, Yoriichi gagne +5 % d’attaque et +4 % de vitesse (au plus +40 % d’attaque et +20 % de vitesse), jusqu’à la fin du combat.',tag:'Passif · toujours actif'},{icon:'',name:'LAME ROUGE',kanji:'',color:'#ff5a3a',text:'Passif : une cible brûlée par Yoriichi reçoit 50 % de soins en moins tant qu’elle brûle.',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isAlucardName==='function'&&isAlucardName({},c),list:[{icon:'🩸',name:'VAMPIRIQUE',kanji:'吸血鬼',color:'#c4142a',text:'Alucard s’abreuve de sang : jusqu’à sa mort, chacune de ses attaques le soigne de 12 % de ses PV max.',tag:'Une fois par combat'},{icon:'',name:'NO LIFE KING',kanji:'不死の王',color:'#e0283e',text:'Passif : chaque fois que VAMPIRIQUE le soigne, les PV max d’Alucard augmentent de 5 % de ses PV max de départ (5 fois au plus, +25 %).',tag:'Passif · à chaque soin'}]},
 {test:c=>typeof isErenName==='function'&&isErenName({},c),list:[{icon:'',name:'MORSURE DE LA MAIN',kanji:'自傷',color:'#4bff9a',text:'Passif : au début du combat, Eren se mord la main (−10 % de ses PV actuels) et se transforme en Titan Assaillant jusqu’à sa mort. Tant qu’il est transformé, il récupère 3 % de ses PV max à chaque tour, subit 15 % de dégâts en moins, et ses attaques infligent en plus des dégâts égaux à 5 % de ses PV max (poings durcis). S’il est étourdi au moment du rugissement, celui-ci est repoussé d’un tour.',tag:'Passif · dès le début du combat'},{icon:'⚡',name:'RUGISSEMENT DU TITAN ASSAILLANT',kanji:'進撃の巨人',color:'#2fd17a',text:'Juste après sa morsure, Eren rugit automatiquement : tous les adversaires perdent 20 % d’attaque pendant 2 tours, et pendant 1 tour toutes leurs attaques et techniques doivent viser Eren. Pendant ce tour, il subit 20 % de dégâts en moins et riposte à chaque attaque ou technique reçue à hauteur de 60 % de l’attaque de l’attaquant (sauf étourdissements).',tag:'Recharge 4 tours'}]},
 {test:c=>typeof isYhwachName==='function'&&isYhwachName({},c),list:[{icon:'👁',name:'THE ALMIGHTY',kanji:'全知全能',color:'#b31a2a',text:'Yhwach active The Almighty et réécrit les possibilités du futur afin d’empêcher sa propre défaite. Pendant 2 tours : il subit 25 % de dégâts en moins, 20 % des dégâts subis par ses alliés sont redirigés vers lui, et s’il tombe à 0 PV il réécrit son destin et revient avec 40 % de ses PV max (résurrection une seule fois par combat).',tag:'Recharge 3 tours'},{icon:'◎',name:'VISION DU FUTUR',kanji:'未来視',color:'#e3c7cf',text:'Passif : grâce à The Almighty, Yhwach anticipe les attaques adverses et subit 15 % de dégâts en moins. Quand un allié passe sous 30 % de ses PV, Yhwach lui accorde un bouclier égal à 10 % de ses propres PV max (une fois par allié et par combat).',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isMuzanName==='function'&&isMuzanName({},c),list:[{icon:'🚪',name:'CHÂTEAU INFINI',kanji:'無限城',color:'#ffb84a',text:'Une porte du Château Infini s’ouvre sous l’adversaire ciblé : il quitte le combat jusqu’à son prochain tour (impossible de le viser, il ne joue pas). Impossible sur le dernier adversaire.',tag:'Recharge 3 tours'}]},
 {test:c=>typeof isGilgameshName==='function'&&isGilgameshName({},c),list:[{icon:'🗡',name:'ENUMA ELISH',kanji:'天地乖離す開闢の星',color:'#ff3d1f',text:'Gilgamesh libère Ea, l’épée qui a séparé le ciel et la terre : 160 % de son attaque sur toutes les cartes adverses (bonus d’ENKIDU compris).',tag:'Une fois par combat'},{icon:'',name:'ENKIDU',kanji:'天の鎖',color:'#ffc94a',text:'Passif : au début du combat, Gilgamesh obtient 25 % d’attaque en plus. Chaque fois qu’un adversaire utilise sa capacité spéciale, il gagne 5 % d’attaque en plus (jusqu’à +25 %). Au-dessus de 30 % de ses PV, il subit 10 % de dégâts en moins ; lorsqu’il tombe sous 30 % de ses PV, il devient insensible aux contrôles pendant 2 tours.',tag:'Passif · toujours actif'}]},
 {test:c=>typeof isRogerName==='function'&&isRogerName({},c),list:[{icon:'👑',name:'HAKI DES ROIS',kanji:'覇王色の覇気',color:'#ff2a40',text:'Roger libère son Haki des rois : toute l’équipe adverse est paralysée pendant 1 tour. Même si elle a déjà joué ce tour-ci, elle perd son prochain tour. Utilisable une 2e fois 4 tours plus tard.',tag:'2 fois par combat · recharge 4 tours'},{icon:'',name:'ÈRE DE LA PIRATERIE',kanji:'大海賊時代',color:'#ff6a3a',text:'Passif : si Roger tombe K.O., ses alliés gagnent +10 % d’attaque et les adversaires perdent 20 % de vitesse, jusqu’à la fin du combat.',tag:'Passif · à sa mort'}]},
 {test:c=>typeof isSukunaCaster==='function'&&isSukunaCaster({},c),list:[{icon:'🏹',name:'SHRINE',kanji:'「開」',color:'#ff7a1a',text:'Flèche de feu qui embrase toute l’équipe adverse : 100 % des dégâts de Sukuna sur chaque adversaire, puis brûlure 2 tours (20 % par tour).',tag:'Recharge 3 tours'},{icon:'',name:'ÉNERGIE OCCULTE ET RELIQUES',kanji:'十五本の指',color:'#c0262f',text:'Passif : chaque interaction reçue (coup, étourdissement, brûlure…) ou faite par Sukuna lui donne +3 % de PV max et d’attaque, +1 % de vitesse et +1 % de taux critique. Cumulable 15 fois pendant le combat.',tag:'Passif · 15 cumuls'}]},
];
function cardSpecialTechniques(card){if(!card||typeof isGojoCaster!=='function')return null;for(const t of SPECIAL_TECHNIQUES){try{if(t.test(card))return t;}catch{}}return null;}
function techCategoryChip(card,small=false){const k=typeof techniqueCategory==='function'?techniqueCategory(card):null;if(!k)return '';const c=TECH_CATEGORIES[k];return `<span class="tech-cat${small?' is-small':''}" style="--cc:${c.color}" title="Catégorie ${escapeHTML(c.label)} : une seule par équipe"><i aria-hidden="true">${c.icon}</i>${escapeHTML(c.label)}</span>`;}
function techCategoryNote(card){const k=typeof techniqueCategory==='function'?techniqueCategory(card):null;if(!k)return '';return `<p class="tech-cat-note">Catégorie <b style="color:${TECH_CATEGORIES[k].color}">${escapeHTML(TECH_CATEGORIES[k].label)}</b> · une seule carte de cette catégorie par équipe.</p>`;}
function cardSpecialHTML(card){const t=cardSpecialTechniques(card);if(!t)return '';const art=t.art||card.image||'';
 return `<section class="card-special" aria-label="Technique spéciale"><header><span>✦ TECHNIQUE${t.list.length>1?'S':''} SPÉCIALE${t.list.length>1?'S':''}</span>${techCategoryChip(card)}</header>${techCategoryNote(card)}${t.list.map(x=>`<article class="card-special-item" style="--sp:${x.color}">${art?`<span class="card-special-art" aria-hidden="true"><img src="${escapeHTML(art)}" alt="" loading="lazy" decoding="async"></span>`:''}<div><small>${escapeHTML(x.kanji)}</small><b>${x.icon} ${escapeHTML(x.name)}</b><p>${ escapeHTML(x.text).replace(/\n/g,'<br>')}</p><em>${escapeHTML(x.tag)}</em></div></article>`).join('')}</section>`;}
if(!globalThis.__yuroSkip)try{if(typeof combatCardInfoHTML==='function'){const combatCardInfoBeforeSpecial=combatCardInfoHTML;combatCardInfoHTML=function(card){return cardSpecialHTML(card)+combatCardInfoBeforeSpecial.apply(this,arguments);};}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"technique-info.js");}
globalThis.__yuroSkip=0;
