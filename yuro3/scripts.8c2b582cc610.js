'use strict';
globalThis.__yuroBundleError||=function(e,f){try{if(typeof reportError==='function')reportError(e);else console.error('['+f+']',e);}catch(_){}};
/* friends-refresh.js */
globalThis.__yuroSkip=0;
let friendsSearch='';
function friendAvatarHTML(friend){let image='';try{const raw=String(friend.avatar||'');if(/^\/api\/avatar\?p=[a-f0-9-]{36}$/i.test(raw)||raw.startsWith('https://')&&!new URL(raw).username&&!new URL(raw).password||/^data:image\/(png|jpeg|webp|gif);base64,/i.test(raw))image=raw;}catch{}return '<span class="friend-avatar"><span>'+escapeHTML(String(friend.name||'?').trim().slice(0,1).toUpperCase())+'</span>'+(image?'<img src="'+escapeHTML(image)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'')+'</span>';}
function friendRowHTML(f){return '<article class="friend-row '+(f.id===friendsUI.peer?'selected':'')+'" data-friend-search="'+escapeHTML(normalize(f.name))+'">'+friendAvatarHTML(f)+'<div class="friend-person"><strong>'+escapeHTML(f.name)+'</strong><small>'+({accepted:'Ami · prêt pour un duel',pending:f.incoming?'Souhaite te rejoindre':'Invitation envoyée'}[f.status]||'')+'</small></div><div class="friend-row-actions">'+(f.status==='accepted'?'<button class="btn ghost small" data-friend-chat="'+f.id+'">Discuter</button><button class="btn primary small" data-friend-duel="'+f.id+'">⚔ Duel</button>':f.incoming?'<button class="btn primary small" data-friend-action="accept" data-friend-target="'+f.id+'">Accepter</button>':'')+'<details class="friend-options"><summary aria-label="Options pour '+escapeHTML(f.name)+'">⋯</summary><button class="btn ghost small" data-friend-action="'+(f.status==='accepted'?'remove':f.incoming?'decline':'cancel')+'" data-friend-target="'+f.id+'">'+(f.status==='accepted'?'Retirer cet ami':f.incoming?'Refuser':'Annuler')+'</button></details></div></article>';}
if(!globalThis.__yuroSkip)try{renderFriends=function(){const d=friendsUI.data,all=d?.friends||[],peer=all.find(f=>f.id===friendsUI.peer&&f.status==='accepted'),accepted=all.filter(f=>f.status==='accepted'),incoming=all.filter(f=>f.incoming&&f.status==='pending'),list=all.filter(f=>friendsFilter==='all'||(friendsFilter==='accepted'?f.status==='accepted':f.status!=='accepted'));
 $('viewRoot').innerHTML='<section class="friends-page friends-refresh"><header class="friends-new-heading"><div><span class="eyebrow">COLLECTIONNER, ENSEMBLE</span><h1>Les bons alliés<span>.</span></h1><p>Un message, une découverte, un duel. L’aventure se partage.</p></div><div class="friends-new-totals"><span><b>'+accepted.length+'</b> amis</span><span><b>'+incoming.length+'</b> demandes reçues</span></div></header><section class="friends-invite"><div><span class="eyebrow">AGRANDIS TON CERCLE</span><h2>Retrouve un joueur.</h2><p>Échangez vos codes amis pour vous rejoindre.</p></div><form id="friendAddForm" class="friend-add"><label class="sr-only" for="friendCode">Code ami</label><input id="friendCode" name="target" pattern="[a-fA-F0-9-]{36}" minlength="36" maxlength="36" required placeholder="Colle son code ami"><button class="btn primary">＋ Ajouter</button></form><div class="friends-my-code"><small>MON CODE AMI</small><code>'+escapeHTML(d?.accountId||'Chargement…')+'</code><button class="btn ghost small" data-copy-friend-code '+(!d?.accountId?'disabled':'')+'>Copier</button></div></section><div class="friends-status-line"><p id="friendsStatus" role="status">'+escapeHTML(friendsUI.error||(!d?'Chargement de tes amis…':''))+'</p><button class="btn ghost small" data-friends-refresh>↻ Actualiser</button></div><div class="friends-layout"><aside class="friends-directory"><header><h2>Ton cercle</h2><span>'+all.length+'</span></header><label class="friends-search"><span>⌕</span><input id="friendsSearch" type="search" placeholder="Rechercher un ami…" value="'+escapeHTML(friendsSearch)+'"></label><nav class="friends-studio-tabs" aria-label="Filtrer les amis">'+[['all','Tous'],['accepted','Amis'],['requests','Demandes']].map(([key,label])=>'<button data-friends-filter="'+key+'" aria-pressed="'+(friendsFilter===key)+'">'+label+'</button>').join('')+'</nav><div class="friends-new-list">'+(list.length?list.map(friendRowHTML).join(''):'<div class="friends-studio-empty"><b>♧</b><h3>Une place pour tes alliés.</h3><p>Ajoute ton premier ami avec son code.</p></div>')+'</div><p class="friends-search-empty" hidden>Aucun ami ne correspond.</p></aside><section class="friend-conversation">'+(peer?'<header>'+friendAvatarHTML(peer)+'<div><h3>'+escapeHTML(peer.name)+'</h3><small>Votre conversation privée</small></div><button class="btn primary small" data-friend-duel="'+peer.id+'">⚔ Défier</button></header><div id="friendMessages" class="friend-messages" role="log" aria-label="Conversation avec '+escapeHTML(peer.name)+'"></div><form id="friendMessageForm"><label class="sr-only" for="friendText">Ton message</label><textarea id="friendText" name="text" maxlength="1000" rows="2" required placeholder="Quoi de neuf dans ta collection ?">'+escapeHTML(friendsUI.draft)+'</textarea><button class="btn primary">Envoyer ↗</button></form>':'<div class="friends-conversation-empty"><div class="friends-chat-symbol">✉</div><span class="eyebrow">UNE AVENTURE À PARTAGER</span><h2>Ça commence<br>par un message.</h2><p>Choisis un ami pour discuter de vos cartes<br>ou lancez un duel avec vos Squads.</p><div><span>✧ Partage tes trouvailles</span><span>⚔ Défie tes amis</span></div></div>')+'</section></div></section>';renderFriendMessages();filterFriendsList();if(!d&&!friendsUI.error&&!friendsUI.busy)loadFriends();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-refresh.js");}
function filterFriendsList(){const q=normalize(friendsSearch),rows=[...document.querySelectorAll('[data-friend-search]')];for(const r of rows)r.hidden=!r.dataset.friendSearch.includes(q);const empty=document.querySelector('.friends-search-empty');if(empty)empty.hidden=!rows.length||rows.some(r=>!r.hidden);}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(e.target.id==='friendsSearch'){friendsSearch=e.target.value;filterFriendsList();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-refresh.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('error',e=>{if(e.target.matches?.('.friend-avatar img'))e.target.remove();},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-refresh.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{if(!e.target.closest('[data-copy-friend-code]')||!friendsUI.data?.accountId)return;try{await navigator.clipboard.writeText(friendsUI.data.accountId);notify('Code ami copié.');}catch{notify('Tu peux sélectionner ton code ami pour le copier.');}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-refresh.js");}
if(!globalThis.__yuroSkip)try{if(view==='friends')renderFriends();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"friends-refresh.js");}
/* creator-event.js */
globalThis.__yuroSkip=0;
function creatorRewardCard(){return cards.find(c=>c.catalogKey==='tiktok-white-obito');}
function renderCreatorEvent(){const reward=creatorRewardCard();$('viewRoot').innerHTML='<section class="evx evx-tiktok"><article class="evx-poster"><div class="evx-poster-copy"><span class="evx-kicker"><b>催</b>ÉVÉNEMENT · CONCOURS TIKTOK</span><h1 class="evx-title">Fais découvrir YURO.<br><em>Laisse ton empreinte.</em></h1><p>Une ouverture mémorable, un combat spectaculaire ou ta meilleure présentation du site : crée la vidéo qui donnera envie de nous rejoindre.</p><dl class="evx-facts"><div><dt>Dates</dt><dd>En cours · ouvert dès maintenant</dd></div><div><dt>Jury</dt><dd>L’équipe YURO</dd></div><div><dt>Récompense</dt><dd>White Obito · EX</dd></div></dl><div class="evx-handle"><span>LA MENTION À AJOUTER</span><b>@Yuro.fr</b><button type="button" class="evx-btn" data-copy-yuro-handle>Copier</button></div><button type="button" class="evx-main" data-view="boosters">Préparer ma vidéo <span aria-hidden="true">→</span></button><small class="evx-fine">La meilleure vidéo, choisie par l’équipe YURO, remporte la carte exclusive White Obito.</small></div><figure class="evx-prize"><span class="evx-prize-label">LA RÉCOMPENSE DU GAGNANT</span>'+(reward?'<button class="card-open collectible-card portrait-card anime-card-frame shiny-v yuro-material-surface creator-reward-card evx-prize-card" data-card="'+reward.id+'" data-tilt aria-label="Découvrir White Obito">'+cardFrontHTML(reward)+'</button>':'')+'<figcaption><h2>White Obito</h2><p>Obito Jûbi · Naruto</p><ul><li>EXCLUSIVE</li><li>INVENDABLE</li><li>HORS BOOSTERS</li></ul></figcaption></figure></article><section class="evx-rules" aria-label="Comment participer"><h2 class="evx-h"><b>規</b>Comment participer</h2><ol class="evx-steps"><li><b>一</b><div><strong>Crée ton TikTok.</strong><span>Montre ce que tu préfères sur YURO. Fais vivre ton montage avec tes propres idées.</span></div></li><li><b>二</b><div><strong>Mentionne @Yuro.fr.</strong><span>Publie ta vidéo sur TikTok et identifie le compte @Yuro.fr pour que l’équipe puisse la retrouver.</span></div></li><li><b>三</b><div><strong>Marque les esprits.</strong><span>L’équipe choisira sa meilleure vidéo pour récompenser son créateur avec White Obito.</span></div></li></ol></section><p class="evx-note"><b>Une carte à garder dans ta collection.</b> White Obito est attribué au gagnant par l’équipe. Cette récompense ne peut être ni vendue, ni échangée, ni obtenue dans les boosters.</p></section>';}
let creatorNav;
if(!globalThis.__yuroSkip)try{creatorNav=document.createElement('button');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"creator-event.js");}
if(!globalThis.__yuroSkip)try{creatorNav.type='button';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"creator-event.js");}
if(!globalThis.__yuroSkip)try{creatorNav.className='nav-item creator-event-nav';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"creator-event.js");}
if(!globalThis.__yuroSkip)try{creatorNav.dataset.view='contest';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"creator-event.js");}
if(!globalThis.__yuroSkip)try{creatorNav.innerHTML='<span class="nav-icon" aria-hidden="true">♪</span><span class="nav-copy"><b>Événement</b><em>Concours TikTok</em></span><span class="creator-nav-prize">EX</span>';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"creator-event.js");}
let creatorAnchor;
if(!globalThis.__yuroSkip)try{creatorAnchor=document.querySelector('.primary-nav [data-event-nav]')||document.querySelector('.primary-nav [data-view="evolution"]');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"creator-event.js");}
if(!globalThis.__yuroSkip)try{if(creatorAnchor)creatorAnchor.before(creatorNav);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"creator-event.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{if(!e.target.closest('[data-copy-yuro-handle]'))return;try{await navigator.clipboard.writeText('@Yuro.fr');notify('@Yuro.fr copié.');}catch{notify('Mentionne @Yuro.fr dans ta vidéo.');}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"creator-event.js");}
if(!globalThis.__yuroSkip)try{if(location.hash==='#contest'&&view!=='contest')switchView('contest');else if(view==='contest')renderCreatorEvent();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"creator-event.js");}
if(!globalThis.__yuroSkip)try{{const market=document.querySelector('.primary-nav [data-view="market"]');if(market&&creatorNav.parentNode===market.parentNode){const slot=document.createComment('navigation-slot');creatorNav.replaceWith(slot);market.replaceWith(creatorNav);slot.replaceWith(market);}}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"creator-event.js");}
/* referrals.js */
globalThis.__yuroSkip=0;
const referralRankingState={players:[],loaded:false,loading:false,error:''};
const referralEventState={data:null,error:'',loading:false,busy:false,loadedAt:0};
let creatorEventTab='partenaire';
function referralPanelHTML(){
 const s0=referralEventState,s={...s0,loading:s0.loading&&!s0.data},d=s.data,total=d?.total||0,pending=(d?.pending||0)+(d?.welcomePending?1:0),stock=d?.boosters||0,code=d&&!d.preview?String(d.code):'',link=code?'https://yurocollection.fr/invitation/'+code:'',slots=10,N=REFERRAL_BOOSTERS;
 const placeholder=s.loading?'Chargement…':d?.preview?'Sur le site en ligne':s.authRequired?'Connecte-toi':'Indisponible';
 const status=s.loading?'<p class="evx-status" role="status">Chargement de tes parrainages…</p>':s.error?'<div class="evx-status is-error" role="status"><span>'+escapeHTML(s.error)+'</span><button type="button" class="evx-btn" data-referral-refresh>Réessayer ↻</button></div>':d?.preview?'<p class="evx-status">Aperçu local · les invitations et récompenses fonctionnent sur le site en ligne.</p>':'';
 const claimLabel=s.busy?'Récupération…':!pending?'Rien à récupérer':'Tout récupérer';
 const pack=(who,txt)=>`<div class="rf-gift"><img src="assets/ui/pack-eclipse.webp" alt="" draggable="false"><div><small>${who}</small><strong>+${N}</strong><span>boosters Éclipse</span>${txt?`<em>${txt}</em>`:''}</div></div>`;
 return `<section class="referral-event rf">
 <article class="rf-hero">
  <div class="rf-hero-copy">
   <span class="rf-kicker">Parrainage</span>
   <h2 class="rf-title">Invite un ami.<br><em>Vous gagnez tous les deux.</em></h2>
   <p class="rf-lead">Envoie ton lien à un ami qui ne joue pas encore à YURO. Dès qu’il se connecte avec, vous recevez chacun <b>${N} boosters Éclipse</b>. Sans limite d’amis.</p>
   <div class="rf-deal" aria-label="Ce que vous gagnez">${pack('Pour toi','à chaque ami')}<span class="rf-plus" aria-hidden="true">+</span>${pack('Pour ton ami','dès sa 1re connexion')}</div>
  </div>
  <div class="rf-share">
   <span class="rf-share-k">Ton lien d’invitation</span>
   <label class="rf-link" for="referral-link"><input id="referral-link" aria-label="Ton lien de parrainage" readonly value="${escapeHTML(link)}" placeholder="yurocollection.fr/invitation/…"></label>
   <div class="rf-share-actions"><button type="button" class="evx-main" data-referral-copy ${!link?'disabled':''}>Copier le lien</button><button type="button" class="evx-btn" data-referral-share ${!link?'disabled':''}>Partager</button></div>
   <p class="rf-code">Ton code <strong class="${code?'':'is-empty'}">${code?escapeHTML(code.toUpperCase()):escapeHTML(placeholder)}</strong></p>
   ${status}
  </div>
 </article>
 <ol class="rf-steps" aria-label="Comment ça marche">
  <li><i>1</i><div><strong>Copie ton lien</strong><span>Envoie-le sur Discord, par message, sur tes réseaux…</span></div></li>
  <li><i>2</i><div><strong>Ton ami ouvre le lien</strong><span>Puis il se connecte à YURO pour la première fois.</span></div></li>
  <li><i>3</i><div><strong>Récupère tes boosters</strong><span>Ils t’attendent juste en dessous. Ton ami reçoit les siens direct.</span></div></li>
 </ol>
 <section class="rf-board" aria-label="Tes parrainages">
  <div class="rf-tile rf-count"><header><small>Amis parrainés</small><button type="button" class="rf-refresh" data-referral-refresh ${s.loading||s.busy?'disabled':''} aria-label="Actualiser les parrainages">↻</button></header><strong>${d?total:'—'}</strong>
   <ol class="rf-dots" aria-label="${Math.min(total,slots)} sur ${slots}">${Array.from({length:slots},(_,i)=>`<li class="${i<total?'is-on':''}">${i<total?'友':''}</li>`).join('')}</ol>
   <span>${total>slots?'+'+(total-slots)+' au-delà · ':''}${total?'Bravo, continue !':'Ton premier ami t’attend.'}</span></div>
  <div class="rf-tile rf-claim ${pending?'is-ready':''}"><header><small>À récupérer</small></header><strong>${d?pending*N:'—'}<em>boosters Éclipse</em></strong>${d?.welcomePending?'<span>Bonus de bienvenue inclus</span>':'<span>'+(pending?'Prêts pour toi !':'Rien en attente pour l’instant.')+'</span>'}<button type="button" class="evx-main" data-referral-claim ${s.busy||s.loading||!d||d.preview||!pending?'disabled':''}>${claimLabel}</button></div>
  <div class="rf-tile rf-stock"><header><small>En réserve</small></header><strong>${d?stock:'—'}<em>booster${stock>1?'s':''} à ouvrir</em></strong><span>Déjà récupérés, pas encore ouverts.</span><button type="button" class="evx-btn" data-referral-open ${s.busy||!stock||d?.preview?'disabled':''}>Ouvrir ${Math.max(1,Math.min(5,stock))}</button></div>
 </section>
 <p class="rf-fine">Seuls les nouveaux joueurs comptent : ton ami doit ouvrir ton lien avant sa toute première connexion à YURO.</p>
 ${referralRankingHTML()}
</section>`;
}
const REFERRAL_BOOSTERS=5;
let referralFirstWait=0;
function referralStillLoading(){const e=referralEventState,r=typeof referralRankingState!=='undefined'?referralRankingState:{};return (e.loading&&!e.data&&!e.error)||(r.loading&&!r.loaded&&!r.error);}
function paintReferralPanel(){const root=document.getElementById('referralPanel');if(!root||root.hidden)return;
 if(!root.firstElementChild&&referralStillLoading()){if(!referralFirstWait&&typeof setTimeout==='function')referralFirstWait=setTimeout(()=>{referralFirstWait=0;const r=document.getElementById('referralPanel');if(r&&!r.firstElementChild){r.__sig='';const h=referralPanelHTML();r.__sig=h;r.innerHTML=h;}},2000);return;}
 if(referralFirstWait){clearTimeout(referralFirstWait);referralFirstWait=0;}
 const html=referralPanelHTML();if(root.__sig===html&&root.firstElementChild)return;root.__sig=html;root.innerHTML=html;}
async function loadReferralEvent(){const s=referralEventState;if(s.loading)return;s.loading=true;s.error='';s.authRequired=false;paintReferralPanel();try{if(!cloudIsLive()){s.data={preview:true,total:0,pending:0,boosters:0,milestoneClaimed:false};return;}const response=await fetch('/api/referrals',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(15000)});let d;try{d=await response.json();}catch{throw Error('Le service de parrainage ne répond pas correctement. Réessaie dans un instant.');}if(response.status===401){s.authRequired=true;throw Error('Ta session Discord a expiré. Reconnecte-toi pour retrouver tes parrainages.');}if(!response.ok)throw Error(d.error||'Le parrainage est momentanément indisponible.');if(!d||typeof d.code!=='string'||!/^[a-f0-9]{16}$/i.test(d.code))throw Error('Ton lien n’a pas pu être chargé. Réessaie dans un instant.');s.data=d;s.loadedAt=Date.now();}catch(e){s.error=e.name==='TimeoutError'||e.name==='AbortError'?'Le chargement a pris trop de temps. Réessaie.':e.message||'Connexion au parrainage indisponible.';}finally{s.loading=false;paintReferralPanel();}}
if(!globalThis.__yuroSkip)try{creatorNav.querySelector('em').textContent='Codes MINO & MEER · Parrainage';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
if(!globalThis.__yuroSkip)try{creatorNav.querySelector('.nav-icon').textContent='招';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
if(!globalThis.__yuroSkip)try{creatorNav.querySelector('.creator-nav-prize')?.remove();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const t=e.target.closest?.('[data-creator-tab]');if(!t||view!=='contest')return;creatorEventTab=t.dataset.creatorTab==='partenaire'?'partenaire':'parrainage';renderCreatorEvent();if(creatorEventTab==='partenaire')revealPartnerForm();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
function revealPartnerForm(){const go=()=>{const f=document.querySelector('#partnerPanel:not([hidden]) .pt-codebox');if(!f)return;const r=f.getBoundingClientRect(),over=r.bottom-(innerHeight-12);if(over>0)scrollBy({top:Math.min(over,Math.max(0,r.top-80)),behavior:'smooth'});};if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>requestAnimationFrame(go));else go();}
function syncCreatorEventNav(){for(const b of document.querySelectorAll('[data-creator-tab]')){const active=view==='contest'&&b.dataset.creatorTab===creatorEventTab;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));}}
if(!globalThis.__yuroSkip)try{renderCreatorEvent=function(){
  
 const vr=$('viewRoot'),fresh=!vr.querySelector(':scope>section.evx-events');if(fresh)vr.innerHTML='<section class="evx evx-parrainage evx-events"><nav class="evt-tabs" aria-label="Événements"><button type="button" data-creator-tab="parrainage"><span>Parrainage</span></button><button type="button" data-creator-tab="partenaire"><span>Événement Yuro</span><em>Nouveau</em></button></nav><div id="referralPanel"></div><div id="partnerPanel" hidden></div></section>';
 const ref=creatorEventTab!=='partenaire',rp=document.getElementById('referralPanel'),pp=document.getElementById('partnerPanel');if(rp.hidden===ref)rp.hidden=!ref;if(pp.hidden!==ref)pp.hidden=ref;
 if(ref){loadReferralRanking();if(!referralEventState.loading&&!referralEventState.busy&&(!referralEventState.data||Date.now()-(referralEventState.loadedAt||0)>60000))loadReferralEvent();paintReferralPanel();}else if(typeof paintPartnerPanel==='function'){paintPartnerPanel();if(fresh)revealPartnerForm();}
 syncCreatorEventNav();
};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
async function applyReferralSave(data){if(data.accountId!==cloudIdentity()||!data.save?.game)throw Error('La sauvegarde reçue doit être vérifiée. Réessaie.');await cloudReplaceAndReload(data,{explicit:true,preserveCatalog:true});if(cloudSaveState.blocked)throw Error('Clique sur « Synchroniser » dans le bandeau pour charger ton catalogue. Tes récompenses restent conservées en ligne.');}
async function claimReferralRewards(){const s=referralEventState;if(s.busy||s.loading)return;s.busy=true;s.error='';paintReferralPanel();try{
 if(!cloudIsLive())throw Error('Le parrainage nécessite un compte Discord sur le site en ligne.');
 if(!cloudSaveState.blocked&&(cloudSaveState.error||!cloudSaveState.configured))await loadCloudSaveStatus(true);
 if(cloudSaveState.blocked){await applyReferralSave(await cloudApi('/api/save'));}
 await flushCloudSave();if(cloudSaveState.blocked||cloudSaveState.error||!cloudSaveState.configured)throw Error('La sauvegarde se reconnecte. Patiente un instant puis réessaie.');
 globalThis.yuroMarketBusy=true;clearTimeout(cloudSaveTimer);
 const send=async()=>{const response=await fetch('/api/referrals',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision:cloudSaveState.revision}),signal:AbortSignal.timeout(20000)});const data=await response.json();return {response,data};};
 let result=await send();if(result.response.status===409&&result.data.code==='save-conflict'){await applyReferralSave(await cloudApi('/api/save'));result=await send();}
 if(!result.response.ok)throw Error(result.data.error||'Récupération impossible.');const d=result.data;await applyReferralSave(d);await loadReferralEvent();const ki=Number(d.ki)||0,packs=Number(d.boosters)||0;notify(ki||packs?(ki?'+'+ki+' KI · ':'')+'+'+packs+' boosters Éclipse':'Tes récompenses sont déjà dans ta réserve.');
 }catch(e){s.error=e.message;}finally{s.busy=false;globalThis.yuroMarketBusy=false;paintReferralPanel();}}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async event=>{
 const b=event.target.closest('[data-referral-copy],[data-referral-share],[data-referral-refresh],[data-referral-claim],[data-referral-open]');if(!b||b.disabled)return;
 if(b.hasAttribute('data-referral-share')){const url=document.getElementById('referral-link')?.value;if(!url)return;try{if(navigator.share){await navigator.share({title:'Rejoins-moi sur YURO',text:'Collectionne tes personnages préférés sur YURO : on reçoit chacun '+REFERRAL_BOOSTERS+' boosters Éclipse !',url});return;}}catch(e){if(e?.name==='AbortError')return;}try{await navigator.clipboard.writeText(url);notify('Lien copié : colle-le où tu veux le partager.');}catch{notify('Copie ton lien ci-dessus pour le partager.');}return;}
 if(b.hasAttribute('data-referral-copy')){const input=document.getElementById('referral-link');try{await navigator.clipboard.writeText(input.value);notify('Lien de parrainage copié.');}catch{input.focus();input.select();notify('Copie le lien sélectionné.');}return;}
 if(b.hasAttribute('data-referral-refresh')){loadReferralEvent();return;}
 if(b.hasAttribute('data-referral-claim')){await claimReferralRewards();return;}
 const s=referralEventState;if(s.busy||s.loading)return;s.busy=true;s.error='';paintReferralPanel();try{if(!cloudIsLive())throw Error('Le parrainage nécessite un compte Discord sur le site en ligne.');if(cloudSaveState.blocked)await applyReferralSave(await cloudApi('/api/save'));else if(cloudSaveState.error||!cloudSaveState.configured)await loadCloudSaveStatus(true);await openPackFromServer('referral',Math.min(5,s.data.boosters),'eclipse');await loadReferralEvent();}catch(e){s.error=e.message;}finally{s.busy=false;globalThis.yuroMarketBusy=false;paintReferralPanel();}
});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
if(!globalThis.__yuroSkip)try{if(view==='contest')renderCreatorEvent();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
function referralRankingHTML(){const s=referralRankingState,av=p=>'<span class="evx-avatar">'+(p.avatar?'<img src="'+escapeHTML(p.avatar)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':escapeHTML(p.name?.charAt(0)||'Y'))+'</span>';
 const head='<header class="evx-panel-head"><div><small>CLASSEMENT</small><h3>Top des parrains</h3></div><button type="button" class="evx-btn is-small" data-referral-ranking-refresh '+(s.loading&&!s.loaded?'disabled':'')+'>Actualiser ↻</button></header>';
 if(s.loading&&!s.loaded)return '<section class="evx-panel evx-ranking">'+head+'<p class="evx-empty" role="status">Chargement du classement…</p></section>';
 if(s.error)return '<section class="evx-panel evx-ranking">'+head+'<p class="evx-empty" role="status">'+escapeHTML(s.error)+'</p></section>';
 if(!s.players.length)return '<section class="evx-panel evx-ranking">'+head+'<p class="evx-empty">Le classement attend ses premiers parrains.<small>'+(!cloudIsLive()?'Les vrais résultats sont visibles sur le site en ligne.':'Invite tes amis pour y entrer.')+'</small></p></section>';
 const top=s.players.slice(0,3),order=[top[1],top[0],top[2]].filter(Boolean),kanji=['金','銀','銅'];
 const podium='<div class="evx-podium">'+order.map(p=>'<div class="evx-step r'+p.rank+'"><span class="evx-place">'+(kanji[p.rank-1]||p.rank)+'</span>'+av(p)+'<strong>'+escapeHTML(p.name)+'</strong><em>'+p.total+' parrainage'+(p.total>1?'s':'')+'</em></div>').join('')+'</div>';
 const rest=s.players.slice(3);
 return '<section class="evx-panel evx-ranking">'+head+podium+(rest.length?'<ol class="evx-list" start="4">'+rest.map(p=>'<li><b>'+p.rank+'</b>'+av(p)+'<strong>'+escapeHTML(p.name)+'</strong><span><b>'+p.total+'</b> parrainage'+(p.total>1?'s':'')+'</span></li>').join('')+'</ol>':'')+'</section>';}
async function loadReferralRanking(force=false){const s=referralRankingState;if(s.loading||s.loaded&&!force)return;s.loading=true;s.error='';paintReferralPanel();try{if(!cloudIsLive()){s.players=[];s.loaded=true;return;}const r=await fetch('/api/referrals?ranking=1',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(12000)}),d=await r.json();if(!r.ok)throw Error(d.error||'Classement indisponible.');s.players=Array.isArray(d.players)?d.players:[];s.loaded=true;}catch{s.error='Le classement est temporairement indisponible. Réessaie.';}finally{s.loading=false;paintReferralPanel();}}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{if(e.target.closest('[data-referral-ranking-refresh]'))loadReferralRanking(true);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
function refreshReferralWhenVisible(){if(document.hidden||view!=='contest'||creatorEventTab!=='parrainage'||referralEventState.busy||referralEventState.loading)return;void loadReferralEvent();}
if(!globalThis.__yuroSkip)try{setInterval(()=>{if(!(typeof yuroPlayerIdle==='function'&&yuroPlayerIdle()))refreshReferralWhenVisible();},60000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',refreshReferralWhenVisible);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
if(!globalThis.__yuroSkip)try{window.addEventListener('focus',refreshReferralWhenVisible);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"referrals.js");}
/* partner.js */
globalThis.__yuroSkip=0;
let YURO_PARTNER_PAGES;
if(!globalThis.__yuroSkip)try{YURO_PARTNER_PAGES=Object.freeze([
 {code:'MINO',name:'Mino',image:'assets/partners/mino.webp',accent:'#fe2c55',links:[{kind:'tiktok',url:'https://www.tiktok.com/@minotakuu',label:'Sa chaîne TikTok'},{kind:'youtube',url:'https://www.youtube.com/@MinOtaku',label:'Sa chaîne YouTube'}]},
 {code:'MEER',name:'Meer',image:'assets/partners/meer.webp',accent:'#3d8bff',links:[{kind:'twitch',url:'https://www.twitch.tv/windlesscrew',label:'Sa chaîne Twitch'}]}]);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"partner.js");}
const partnerUI={msg:'',err:false,busy:false,fresh:false,last:''};
function partnerActive(code){return Array.isArray(state.partnerClaims)&&state.partnerClaims.includes(code);}
function partnerPanelHTML(){const P=YURO_PARTNER_PAGES,esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s)):String(s),fmt=n=>String(n||0).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
 const rule=c=>typeof yuroPartnerOf==='function'?yuroPartnerOf(c):null,badge=(c,sz)=>{const r=rule(c);return r&&typeof yuroTitleBadge==='function'?yuroTitleBadge(r.title,sz):'';};
 const left=P.filter(p=>!partnerActive(p.code)),names=P.map(p=>esc(p.code)),ki=fmt(rule(P[0].code)?.ki);
 const won=partnerUI.last&&partnerActive(partnerUI.last)?partnerUI.last:!left.length?P[P.length-1].code:'';
 const equipBtn=c=>{const r=rule(c);if(!r)return '';return state.cosmetics?.title===r.title?'<span class="pt-eq is-on">Équipé sur ton profil</span>':`<button type="button" class="pt-link" data-partner-equip="${esc(c)}">L’équiper sur mon profil</button>`;};
 const done=won?`<div class="rf-share pt-codebox pt-done${partnerUI.fresh?' is-fresh':''}" role="status">
    <p class="pt-done-k">CODE ACTIVÉ <span>${esc(won)}</span></p>
    <div class="pt-reward"><span class="pt-ki">+${fmt(rule(won)?.ki)} KI</span><span class="pt-title-win">${badge(won,'l')}</span></div>
    <p class="pt-done-note">Le titre <b>${esc(won)}</b> est dans tes titres. ${equipBtn(won)}</p>
   </div>`:'';
 const form=left.length?`<div class="rf-share pt-codebox">
    <span class="rf-share-k">Code de l’événement</span>
    <form class="pt-form" data-partner-form novalidate><label class="rf-link"><input name="code" aria-label="Code de l’événement" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="16" placeholder="Entre le code ${left.map(p=>esc(p.code)).join(' ou ')}"></label><div class="rf-share-actions"><button type="submit" class="evx-main" ${partnerUI.busy?'disabled':''}>${partnerUI.busy?'Vérification…':'Valider le code'}</button></div></form>
    <p class="pt-gift">Pour chaque code : <b>+${ki} KI</b> et un titre exclusif</p>
    ${partnerUI.msg?`<p class="pt-msg${partnerUI.err?' is-error':''}" role="status">${esc(partnerUI.msg)}</p>`:''}
   </div>`:'';
 const icon=k=>({tiktok:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/></svg>',youtube:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z"/></svg>',twitch:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.3 3 3 6.4v13.1h4.5V22h2.5l2.4-2.5h3.6l4.9-4.9V3zm15.1 10.8-2.8 2.8h-4.5l-2.4 2.4v-2.4H5.9V4.6h13.5zM16.6 7.8h-1.6v4.6h1.6zm-4.4 0h-1.6v4.6h1.6z"/></svg>'})[k]||'';
 const card=p=>{const on=partnerActive(p.code);return `<article class="pt-card" style="--pa:${esc(p.accent)}">
   <header class="pt-card-h"><img src="${esc(p.image)}" alt="" draggable="false"><div><small>ÉVÉNEMENT YURO</small><b>${esc(p.code)}</b></div>${on?'<span class="pt-chip is-on">Code activé</span>':`<span class="pt-chip">Code ${esc(p.code)}</span>`}</header>
   <div class="pt-card-t"><span>Son titre exclusif</span><div class="pt-card-badge">${badge(p.code,'m')}</div>${on?`<p>${equipBtn(p.code)}</p>`:''}</div>
   <div class="pt-card-links">${p.links.map(l=>`<a class="pt-social is-${l.kind}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${icon(l.kind)}<span>${esc(l.label)}</span></a>`).join('')}</div>
  </article>`;};
 return `<section class="rf pt pt-multi">
 <article class="rf-hero pt-hero">
  <div class="rf-hero-copy">
   <span class="rf-kicker">Événement Yuro (durée limitée)</span>
   <h2 class="rf-title">${names.join(' &amp; ')}<br><em>s’invitent sur YURO.</em></h2>
   <p class="rf-lead">${P.map(p=>esc(p.name)).join(' et ')} s’invitent sur YURO pour un événement à durée limitée. Entre leurs codes : chaque code donne <b>+${ki} KI</b> et un titre exclusif à afficher sur ton profil, une seule fois par compte.</p>
   ${done}${form}
  </div>
  <div class="pt-duo">${P.map((p,k)=>`<figure class="pt-photo pt-ph${k}" style="--pa:${esc(p.accent)}"><img src="${esc(p.image)}" alt="${esc(p.name)}" draggable="false"><figcaption><small>ÉVÉNEMENT YURO</small><b>${esc(p.code)}</b></figcaption></figure>`).join('')}</div>
 </article>
 <section class="pt-cards" aria-label="Les invités de l’événement">${P.map(card).join('')}</section>
</section>`;}
function paintPartnerPanel(){const root=document.getElementById('partnerPanel');if(!root||root.hidden)return;const html=partnerPanelHTML();if(root.__sig===html&&root.firstElementChild)return;root.__sig=html;root.innerHTML=html;}
async function partnerRun(command,local){if(typeof cloudIsLive==='function'&&cloudIsLive()&&typeof authorityImmediate==='function')return await authorityImmediate(command);local();if(typeof save==='function')save();return true;}
if(!globalThis.__yuroSkip)try{document.addEventListener('submit',async e=>{const f=e.target.closest?.('[data-partner-form]');if(!f)return;e.preventDefault();if(partnerUI.busy)return;const raw=String(f.elements.code?.value||'').trim();
 if(!raw){partnerUI.msg='Entre un code de l’événement.';partnerUI.err=true;paintPartnerPanel();return;}
 if(typeof yuroPartnerOf!=='function'||!yuroPartnerOf(raw)){partnerUI.msg='Ce code n’existe pas. Vérifie l’orthographe.';partnerUI.err=true;paintPartnerPanel();document.querySelector('#partnerPanel [data-partner-form] input')?.focus();return;}
 const code=yuroPartnerOf(raw).code,before=partnerActive(code);partnerUI.busy=true;partnerUI.msg='';paintPartnerPanel();
 try{const ok=await partnerRun({kind:'partner-code',code},()=>claimPartnerCode(code));if(ok&&partnerActive(code)){partnerUI.fresh=!before;partnerUI.last=code;partnerUI.msg='';partnerUI.err=false;if(typeof updateStats==='function')updateStats();if(typeof uiSound==='function')try{uiSound('win');}catch{}}else if(!ok){partnerUI.msg='Activation impossible pour le moment. Réessaie.';partnerUI.err=true;}}
 catch(err){partnerUI.msg=err?.message||'Activation impossible.';partnerUI.err=true;}finally{partnerUI.busy=false;paintPartnerPanel();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"partner.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{const eb=e.target.closest?.('[data-partner-equip]');if(!eb)return;const id=(typeof yuroPartnerOf==='function'&&yuroPartnerOf(eb.dataset.partnerEquip))?.title||YURO_PARTNERS[0]?.title;if(!id)return;try{await partnerRun({kind:'cosmetic-title',item:id},()=>equipTitle(id));}catch(err){if(typeof notify==='function')notify(err.message);}paintPartnerPanel();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"partner.js");}
/* quests-refresh.js */
globalThis.__yuroSkip=0;
const questPeriodLabels={halfhour:{title:'Express',kanji:'速',short:'30 min',reset:'Nouvelles toutes les 30 min'},daily:{title:'Du jour',kanji:'日',short:'Jour',reset:'Nouvelles à minuit'},weekly:{title:'De la semaine',kanji:'週',short:'Semaine',reset:'Nouvelles le lundi'}};
const questEsc=v=>typeof escapeHTML==='function'?escapeHTML(String(v??'')):String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const questNum=n=>(Number(n)||0).toLocaleString('fr-FR');
const questGo={pack:['boosters','Ouvrir un booster'],win:['combat','Aller au combat'],sale:['collection','Ma collection'],story:['combat','Aller en Histoire'],raid:['combat','Aller en Raid'],farm:['combat','Salle du temps'],pvp:['ranked','Lancer un Ranked']};
function questRewardHTML(q){return '<span class="qv-ki"><b>+'+questNum(q.ki)+'</b> ki</span>'+(q.boosters?'<span class="qv-pack">+'+q.boosters+' booster'+(q.boosters>1?'s':'')+'</span>':'')+(q.eclipse?'<span class="qv-pack is-eclipse">+'+q.eclipse+' booster'+(q.eclipse>1?'s':'')+' Éclipse</span>':'');}
function questTrackHTML(q,count){const label=questEsc(q.description);if(q.goal<=5){let pips='';for(let i=0;i<q.goal;i++)pips+='<i'+(i<count?' class="on"':'')+'></i>';return '<div class="qv-track"><span class="qv-pips" role="progressbar" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="'+q.goal+'" aria-valuenow="'+count+'">'+pips+'</span><span class="qv-count">'+count+' / '+q.goal+'</span></div>';}
 return '<div class="qv-track"><span class="qv-bar" role="progressbar" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="'+q.goal+'" aria-valuenow="'+count+'"><i style="width:'+Math.round(count/q.goal*100)+'%"></i></span><span class="qv-count">'+count+' / '+q.goal+'</span></div>';}
function questRowHTML(q,count,status,withPeriod){const go=questGo[q.event]||questGo.pack,meta=questPeriodLabels[q.period];
 const act=status==='ready'?'<button type="button" class="qv-btn is-primary" data-claim-quest="'+questEsc(q.id)+'">Réclamer</button>':status==='done'?'<span class="qv-stamp" lang="ja" aria-label="Réclamée">済</span>':'<button type="button" class="qv-btn is-go" data-quest-go="'+go[0]+'" aria-label="'+go[1]+'">'+go[1]+' <span aria-hidden="true">→</span></button>';
 return '<li class="qv-q is-'+status+'" data-quest-id="'+questEsc(q.id)+'"><span class="qv-ico" aria-hidden="true">'+questEsc(q.icon)+'</span><div class="qv-main">'+(withPeriod?'<span class="qv-tag">'+meta.short+'</span>':'')+'<h3>'+questEsc(q.description)+'</h3>'+(status==='todo'?questTrackHTML(q,count):'')+'</div><div class="qv-reward">'+questRewardHTML(q)+'</div><div class="qv-act">'+act+'</div></li>';}
if(!globalThis.__yuroSkip)try{renderQuests=function(){const progress=currentQuestProgress(),periods=['halfhour','daily','weekly'],rows=questDefinitions.map(q=>{const p=progress[q.period],count=Math.min(q.goal,p.counts[q.event]||0),claimed=p.claimed.includes(q.id);return {q,count,status:claimed?'done':count>=q.goal?'ready':'todo'};}),ready=rows.filter(r=>r.status==='ready').sort((a,b)=>periods.indexOf(a.q.period)-periods.indexOf(b.q.period)),done=rows.filter(r=>r.status==='done'),readyKi=ready.reduce((n,r)=>n+r.q.ki,0),readyBoosters=ready.reduce((n,r)=>n+(r.q.boosters||0),0),reserve=Number.isSafeInteger(state.questBoosters)?Math.max(0,state.questBoosters):0,hhUsed=typeof questHalfhourLeft==='function'?questHalfhourDailyCap-questHalfhourLeft(progress):0;
 const readyBlock=ready.length?'<section class="qv-group is-ready" aria-labelledby="qvReadyTitle"><header class="qv-head"><span class="qv-k" lang="ja" aria-hidden="true">賞</span><h2 id="qvReadyTitle">À réclamer <span class="qv-n">'+ready.length+'</span></h2>'+(ready.length>1?'<button type="button" class="qv-btn is-primary is-all" data-claim-all-quests>Tout réclamer <span>+'+questNum(readyKi)+' ki'+(readyBoosters?' · +'+readyBoosters+' booster'+(readyBoosters>1?'s':''):'')+'</span></button>':'')+'</header><ol class="qv-list">'+ready.map(r=>questRowHTML(r.q,r.count,'ready',true)).join('')+'</ol></section>':'';
 const groups=periods.map(period=>{const meta=questPeriodLabels[period],mine=rows.filter(r=>r.q.period===period),todo=mine.filter(r=>r.status==='todo').sort((a,b)=>b.count/b.q.goal-a.count/a.q.goal),total=mine.reduce((n,r)=>n+r.q.ki,0),finished=mine.length-todo.length;
  const info=period==='halfhour'?'<span id="questCountdown"></span> · '+hhUsed+' / '+questHalfhourDailyCap+' aujourd’hui':meta.reset;
  return '<section class="qv-group" data-period="'+period+'" aria-labelledby="qvG-'+period+'"><header class="qv-head"><span class="qv-k" lang="ja" aria-hidden="true">'+meta.kanji+'</span><h2 id="qvG-'+period+'">'+meta.title+'</h2><p class="qv-info">'+info+'</p><span class="qv-score" title="Quêtes terminées">'+finished+' / '+mine.length+'<small> · '+questNum(total)+' ki</small></span></header>'+(todo.length?'<ol class="qv-list">'+todo.map(r=>questRowHTML(r.q,r.count,'todo',false)).join('')+'</ol>':'<p class="qv-clear">'+(finished===mine.length&&!mine.some(r=>r.status==='ready')?'Tout est fait. '+meta.reset+'.':'Plus rien en cours : réclame ci-dessus.')+'</p>')+'</section>';}).join('');
 const doneBlock=done.length?'<section class="qv-group is-done" aria-labelledby="qvDoneTitle"><header class="qv-head"><span class="qv-k" lang="ja" aria-hidden="true">済</span><h2 id="qvDoneTitle">Réclamées <span class="qv-n">'+done.length+'</span></h2></header><ol class="qv-list">'+done.map(r=>questRowHTML(r.q,r.count,'done',true)).join('')+'</ol></section>':'';
 $('viewRoot').innerHTML='<section class="qv" aria-labelledby="qvTitle"><header class="qv-sign"><span class="qv-seal" lang="ja" aria-hidden="true">任</span><div class="qv-sign-id"><h1 id="qvTitle" class="qv-title">Quêtes</h1><p>Joue, remplis les cases, réclame tes ki.</p></div><ul class="qv-stock"><li class="'+(ready.length?'is-hot':'')+'"><b>'+questNum(readyKi)+'</b><span>ki à réclamer</span></li><li><b>'+reserve+'</b><span>booster'+(reserve>1?'s':'')+' gagné'+(reserve>1?'s':'')+'</span>'+(reserve?'<button type="button" class="qv-open" data-quest-go="boosters">Ouvrir →</button>':'')+'</li></ul></header>'+(ready.length?'':'<p class="qv-none">Rien à réclamer pour l’instant. Avance une quête ci-dessous.</p>')+readyBlock+groups+doneBlock+'<p class="qv-foot">Heure de Paris · réclame avant le renouvellement.</p></section>';updateQuestCountdown();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"quests-refresh.js");}
if(!globalThis.__yuroSkip)try{updateQuestCountdown=function(){const node=$('questCountdown');if(!node)return;const left=Math.ceil((1800000-Date.now()%1800000)/1000);node.textContent='Nouvelles dans '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"quests-refresh.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest('[data-quest-go]');if(b&&!b.disabled)switchView(b.dataset.questGo);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"quests-refresh.js");}
if(!globalThis.__yuroSkip)try{if(view==='quests')renderQuests();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"quests-refresh.js");}
/* quest-rewards.js */
globalThis.__yuroSkip=0;
let questClaimBusy=false;
function questRewardMessage(r){return '+'+(r.ki||0).toLocaleString('fr-FR')+' ki'+(r.boosters?' · +'+r.boosters+' booster'+(r.boosters>1?'s':'')+' Multivers':'')+(r.eclipse?' · +'+r.eclipse+' booster'+(r.eclipse>1?'s':'')+' Éclipse':'');}
function questApplyServerSave(data){
 if(!data?.save?.partial||!data.save.game)return cloudReplaceAndReload(data,{explicit:true});
 const id=cloudIdentity();if(!id||data.accountId!==id)return;
 const game=data.save.game,story=state.story,keep=story&&game.story?Object.fromEntries(['worlds','deletedWorlds','deletedActs','enemyCards','enemyBalance','enemyNames','enemyIllustrations','raidWorlds','campaignBase','campaignVersion'].filter(k=>Object.hasOwn(story,k)&&!Object.hasOwn(game.story,k)).map(k=>[k,story[k]])):null;
 const preferences=story?.preferences,team=story?.team,favorites=state.favorites;
 Object.assign(state,game);if(keep&&state.story)Object.assign(state.story,keep);if(state.story){if(preferences)state.story.preferences=preferences;if(team)state.story.team=team;}if(favorites)state.favorites=favorites;
 if(typeof authorityReplayPending==='function')authorityReplayPending();if(typeof cloudAcknowledgeLoot==='function')cloudAcknowledgeLoot(state,id);
 Object.assign(cloudSaveState,{revision:data.revision,updatedAt:data.updatedAt,loaded:true,configured:true,blocked:false,error:''});cloudSaveState.fingerprint=JSON.stringify(cloudSnapshot());if(typeof cloudRemember==='function')cloudRemember(false);
 if(typeof updateStats==='function')updateStats();if(typeof renderHeading==='function')renderHeading();
 
 setTimeout(()=>{if(globalThis.yuroTabInactive||cloudIdentity()!==id)return;try{localStorage.setItem(storageKey,typeof yuroLocalEncode==='function'?yuroLocalEncode(state):JSON.stringify(state));}catch{}},0);
}
async function questClaimServer(id){
 if(questClaimBusy)throw Error('Récupération en cours.');questClaimBusy=true;
 try{
  document.querySelectorAll('[data-claim-quest],[data-claim-all-quests]').forEach(b=>b.disabled=true);
  await flushCloudSave();
  if(!cloudSaveState.configured||cloudSaveState.blocked||cloudSaveState.error)throw Error('Synchronise ta progression avant de récupérer tes récompenses.');
  globalThis.yuroMarketBusy=true;clearTimeout(cloudSaveTimer);
  const response=await fetch('/api/quests',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,revision:cloudSaveState.revision,partial:1}),signal:AbortSignal.timeout(20000)}),data=await response.json();
  if(!response.ok)throw Error(data.error||'Récupération impossible. Réessaie dans un instant.');
  await questApplyServerSave(data);return data;
 }finally{globalThis.yuroMarketBusy=false;questClaimBusy=false;if(view==='quests')renderQuests();}
}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest('[data-quest-booster]');if(b&&!b.disabled)openPack('quest',boosterStockQuantity(state.questBoosters),'multivers');});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"quest-rewards.js");}
/* mailbox.js */
globalThis.__yuroSkip=0;
const mailUI={mails:[],loaded:false,busy:false,open:false,error:'',admin:{list:[],loaded:false,draft:{title:'',body:'',ki:0,multivers:0,eclipse:0,days:7,items:[],cards:[]},cardQuery:'',message:''}};
function mailLive(){return typeof cloudIsLive==='function'&&cloudIsLive();}
function mailUnclaimed(){return mailUI.mails.filter(m=>!m.claimed).length;}
function mailRewardText(r){if(!r)return '';const parts=[];if(r.ki)parts.push('+'+Number(r.ki).toLocaleString('fr-FR')+' ki');if(r.multivers)parts.push('+'+r.multivers+' booster'+(r.multivers>1?'s':'')+' Multivers');if(r.eclipse)parts.push('+'+r.eclipse+' booster'+(r.eclipse>1?'s':'')+' Éclipse');for(const [id,n] of Object.entries(r.items||{})){const it=typeof evolutionItem==='function'?evolutionItem(id):null;parts.push('+'+n+' '+(it?.name||id));}for(const c of r.cards||[]){const card=typeof cards!=='undefined'?cards.find(x=>typeof marketCardKey==='function'?marketCardKey(x)===c.key:false):null;parts.push('+'+c.qty+' × '+(card?.name||'carte'));}return parts.join(' · ');}
function mailButtonUpdate(){const b=document.getElementById('mailboxButton');if(!b)return;const n=mailUnclaimed(); const c=b.querySelector('.mailbox-count'),t=n>9?'9+':String(n),al='Boîte mail'+(n?' · '+n+' récompense'+(n>1?'s':'')+' à récupérer':'');if(c&&c.textContent!==t)c.textContent=t;if(b.classList.contains('has-mail')!==(n>0))b.classList.toggle('has-mail',n>0);if(b.getAttribute('aria-label')!==al)b.setAttribute('aria-label',al);}
async function loadMail(force=false){if(mailUI.busy&&!force)return;if(!mailLive()){mailUI.mails=[];mailUI.loaded=true;mailButtonUpdate();return;}try{const r=await fetch('/api/mail',{credentials:'same-origin',cache:'no-store'}),d=await r.json();if(!r.ok)throw Error(d.error||'Boîte mail indisponible.');mailUI.mails=Array.isArray(d.mails)?d.mails:[];mailUI.locked=d.locked&&Array.isArray(d.locked.steps)?d.locked:null;mailUI.error='';}catch(e){mailUI.error=e.message;}mailUI.loaded=true;mailButtonUpdate();if(mailUI.open)renderMailPanel();}
function mailRewardChips(r){return mailRewardText(r).split(' · ').filter(Boolean).map(t=>`<li>${escapeHTML(t)}</li>`).join('');}
function mailPanelHTML(){const list=mailUI.mails,n=mailUnclaimed(),just=mailUI.justClaimed;mailUI.justClaimed='';
 const head=`<div class="ml-head"><span class="ml-seal" aria-hidden="true">郵</span><div><h2>Boîte aux lettres</h2><p>${!mailUI.loaded?'Relève du courrier…':n?`${n} enveloppe${n>1?'s':''} scellée${n>1?'s':''}`:'Tout est ouvert'}</p></div><button type="button" class="mailbox-close ml-close" data-mail-close aria-label="Fermer">×</button></div>`;
 const locked=mailUI.locked?`<div class="mailbox-locked ml-locked" role="note"><b><span aria-hidden="true">封</span> Cadeaux verrouillés : joue d’abord un peu</b><ul>${mailUI.locked.steps.map(x=>`<li class="${x.ok?'done':''}"><i aria-hidden="true">${x.ok?'✓':'○'}</i> ${Math.min(Number(x.have)||0,Number(x.need)||0)}/${Number(x.need)||0} ${escapeHTML(String(x.label||''))}</li>`).join('')}</ul></div>`:'';
 const body=!mailUI.loaded?'<ul class="ml-list is-loading" aria-hidden="true"><li class="ml-env"><i class="ml-ghost"></i></li><li class="ml-env"><i class="ml-ghost"></i></li></ul>'
  :list.length?`${locked}<ul class="ml-list">${list.map(m=>`<li class="ml-env${m.claimed?' is-open':''}${m.id===just?' is-breaking':''}${m.personal?' is-rank':''}"><div class="ml-flap" aria-hidden="true"></div><span class="ml-wax" aria-hidden="true"><i>${m.personal?'冠':'賞'}</i><i>${m.personal?'冠':'賞'}</i></span><div class="ml-paper"><h3>${escapeHTML(m.title)}</h3>${m.body?`<p class="ml-text">${escapeHTML(m.body)}</p>`:''}${m.reward?`<ul class="ml-reward" aria-label="Contenu">${mailRewardChips(m.reward)}</ul>`:''}${m.expiresAt&&!m.claimed?`<small class="ml-exp">À ouvrir avant le ${escapeHTML(new Date(m.expiresAt).toLocaleDateString('fr-FR'))}</small>`:''}</div><div class="ml-foot">${m.claimed?'<span class="ml-done">✓ Récupéré</span>':`<button type="button" class="ml-btn is-primary" data-mail-claim="${escapeHTML(m.id)}" ${mailUI.busy||(mailUI.locked&&!m.personal)?'disabled':''}${mailUI.busy&&mailUI.busyId===m.id?' aria-busy="true"':''}>${mailUI.busy&&mailUI.busyId===m.id?'Ouverture…':'Récupérer'}</button>`}</div></li>`).join('')}</ul>`
  :'<div class="ml-empty"><b aria-hidden="true">郵</b><p>Aucune lettre pour le moment.</p><small>Les cadeaux de l’équipe YURO arriveront ici.</small></div>';
 return head+(mailUI.error?`<p class="mailbox-error ml-error" role="alert">${escapeHTML(mailUI.error)}</p>`:'')+body;}
function renderMailPanel(){let p=document.getElementById('mailboxPanel');if(!mailUI.open){p?.remove();return;}if(!p){p=document.createElement('section');p.id='mailboxPanel';p.className='mailbox-panel';p.setAttribute('role','dialog');p.setAttribute('aria-label','Boîte mail');document.body.append(p);}p.innerHTML=mailPanelHTML();}
async function claimMail(id){if(mailUI.busy)return;mailUI.busy=true;mailUI.busyId=id;renderMailPanel();try{
 if(typeof flushCloudSave==='function')await flushCloudSave();if(!cloudSaveState.configured||cloudSaveState.blocked)throw Error('Ta sauvegarde se synchronise, réessaie dans un instant.');
 globalThis.yuroMarketBusy=true;clearTimeout(cloudSaveTimer);
 const send=()=>fetch('/api/mail',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'claim',id,revision:cloudSaveState.revision})});
 let r=await send(),d=await r.json();
 if(r.status===409&&d.code==='save-conflict'){const st=await fetch('/api/save/status',{credentials:'same-origin',cache:'no-store'}).then(x=>x.json()).catch(()=>null);if(st?.revision>cloudSaveState.revision){cloudSaveState.revision=st.revision;r=await send();d=await r.json();}}
 if(d.code==='mail-locked'&&Array.isArray(d.locked?.steps))mailUI.locked=d.locked;if(!r.ok)throw Error(d.error||'Récupération impossible.');
 globalThis.yuroMarketBusy=false;await cloudReplaceAndReload(d,{explicit:true,preserveCatalog:true});
 const m=mailUI.mails.find(x=>x.id===id);if(m)m.claimed=true;mailUI.justClaimed=id;notify('Récompense récupérée : '+mailRewardText(m?.reward));
}catch(e){notify(e.message);}finally{globalThis.yuroMarketBusy=false;mailUI.busy=false;mailButtonUpdate();renderMailPanel();}}
if(!globalThis.__yuroSkip)try{(()=>{const profile=document.querySelector('.topbar .profile'),anchor=document.getElementById('discordAccountButton');if(!profile||document.getElementById('mailboxButton'))return;const b=document.createElement('button');b.type='button';b.id='mailboxButton';b.className='header-community-button mailbox-button';b.innerHTML='<span aria-hidden="true">✉</span><span class="mailbox-label">Boîte mail</span><span class="mailbox-count">0</span>';profile.insertBefore(b,anchor||null);mailButtonUpdate();})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mailbox.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{
 if(e.target.closest('#mailboxButton')){mailUI.open=!mailUI.open;renderMailPanel();if(mailUI.open)loadMail(true);return;}
 if(e.target.closest('[data-mail-close]')){mailUI.open=false;renderMailPanel();return;}
 const c=e.target.closest('[data-mail-claim]');if(c&&!c.disabled){claimMail(c.dataset.mailClaim);return;}
  if(mailUI.open&&!e.target.closest('#mailboxPanel')&&!e.target.closest('[data-mnav-item]'))
 {mailUI.open=false;renderMailPanel();}
});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mailbox.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mailUI.open){mailUI.open=false;renderMailPanel();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mailbox.js");}
if(!globalThis.__yuroSkip)try{setTimeout(()=>loadMail(),2500);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mailbox.js");}
if(!globalThis.__yuroSkip)try{setInterval(()=>{if(!document.hidden)loadMail();},900000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mailbox.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-(mailUI.lastFocus||0)>600000){mailUI.lastFocus=Date.now();loadMail();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mailbox.js");}
function adminMailHTML(){const a=mailUI.admin,d=a.draft,items=state.evolution?.settings?.items||[],q=normalize(a.cardQuery||''),pick=q.length>=2?cards.filter(c=>normalize(c.name+' '+c.series).includes(q)).slice(0,12):[];
 return `<section class="admin-mail"><form id="adminMailForm" class="admin-form"><h3>✉ Envoyer une récompense à tous les joueurs</h3><p class="evo-admin-hint">Chaque joueur la récupère une seule fois depuis la boîte mail en haut à droite. Les récompenses sont ajoutées par le serveur.</p>
 <div class="admin-form-grid"><label>Titre<input name="title" maxlength="80" required value="${escapeHTML(d.title)}" placeholder="Ex. Cadeau de lancement"></label><label>Disponible pendant (jours)<input name="days" type="number" min="1" max="365" value="${d.days}"></label></div>
 <label>Message (facultatif)<textarea name="body" maxlength="600" rows="2" placeholder="Merci de jouer à YURO !">${escapeHTML(d.body)}</textarea></label>
 <div class="admin-form-grid"><label>Ki<input name="ki" type="number" min="0" max="10000000" value="${d.ki}"></label><label>Boosters Multivers<input name="multivers" type="number" min="0" max="100" value="${d.multivers}"></label><label>Boosters Éclipse<input name="eclipse" type="number" min="0" max="100" value="${d.eclipse}"></label></div>
 <h4>Objets d’évolution</h4>${d.items.map((it,i)=>`<div class="evo-admin-drop"><label class="grow">Objet<select name="mailItem${i}">${items.map(x=>`<option value="${x.id}" ${x.id===it.id?'selected':''}>${escapeHTML(x.name)}</option>`).join('')}</select></label><label>Quantité<input name="mailItemQty${i}" type="number" min="1" max="9999" value="${it.qty}"></label><button type="button" class="btn ghost small" data-mail-item-del="${i}">✕</button></div>`).join('')}<button type="button" class="btn ghost small" data-mail-item-add ${items.length&&d.items.length<12?'':'disabled'}>＋ Objet</button>
 <h4>Cartes</h4>${d.cards.map((c,i)=>{const card=cards.find(x=>marketCardKey(x)===c.key);return `<div class="evo-admin-drop">${card?`<img src="${escapeHTML(cardThumb(card.image))}" alt="" class="evo-admin-sac-img">`:''}<span class="grow">${escapeHTML(card?.name||c.key)} <small>${escapeHTML(card?rarityLabel(card.rarity):'')}</small></span><label>Exemplaires<input name="mailCardQty${i}" type="number" min="1" max="100" value="${c.qty}"></label><button type="button" class="btn ghost small" data-mail-card-del="${i}">✕</button></div>`;}).join('')}
 <label>Ajouter une carte<input type="search" id="adminMailCardSearch" value="${escapeHTML(a.cardQuery||'')}" placeholder="Rechercher une carte…"></label>${pick.length?`<div class="admin-mail-picks">${pick.map(c=>`<button type="button" class="btn ghost small" data-mail-card-add="${escapeHTML(marketCardKey(c))}">${escapeHTML(c.name)} · ${escapeHTML(rarityLabel(c.rarity))}</button>`).join('')}</div>`:''}
 <div class="evo-admin-actions"><button class="btn primary">Envoyer à tous</button></div><p class="admin-message" role="status">${escapeHTML(a.message||'')}</p></form>
 <section class="admin-form"><h3>Messages envoyés</h3>${!a.loaded?'<p class="evo-admin-hint">Chargement…</p>':a.list.length?`<ul class="mailbox-list">${a.list.map(m=>`<li class="${m.active?'':'claimed'}"><div><b>${escapeHTML(m.title)}</b><small class="mailbox-reward">${escapeHTML(mailRewardText(m.reward))}</small><small class="mailbox-exp">${new Date(m.createdAt).toLocaleString('fr-FR')}${m.expiresAt?' → '+new Date(m.expiresAt).toLocaleDateString('fr-FR'):''}${m.active?'':' · retiré'}</small></div>${m.active?`<button type="button" class="btn ghost small" data-mail-delete="${m.id}">Retirer</button>`:''}</li>`).join('')}</ul>`:'<p class="evo-admin-hint">Aucun message envoyé.</p>'}</section></section>`;}
function adminMailSync(){const f=document.getElementById('adminMailForm');if(!f)return;const d=mailUI.admin.draft,g=n=>f.elements[n]?.value;d.title=g('title')??d.title;d.body=g('body')??d.body;for(const k of ['ki','multivers','eclipse','days']){const v=Number(g(k));if(Number.isFinite(v))d[k]=Math.max(0,Math.floor(v));}d.items.forEach((it,i)=>{it.id=g('mailItem'+i)||it.id;const q=Number(g('mailItemQty'+i));if(q>0)it.qty=Math.floor(q);});d.cards.forEach((c,i)=>{const q=Number(g('mailCardQty'+i));if(q>0)c.qty=Math.floor(q);});}
async function adminMailLoad(){try{const r=await fetch('/api/mail?all=1',{credentials:'same-origin',cache:'no-store'}),d=await r.json();if(!r.ok)throw Error(d.error);mailUI.admin.list=d.mails||[];}catch(e){mailUI.admin.message=e.message||'Liste indisponible.';}mailUI.admin.loaded=true;if(view==='admin'&&adminUI.tab==='mail')renderAdmin();}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{const b=e.target.closest('[data-mail-item-add],[data-mail-item-del],[data-mail-card-add],[data-mail-card-del],[data-mail-delete]');if(!b||view!=='admin')return;adminMailSync();const d=mailUI.admin.draft;
 if(b.hasAttribute('data-mail-item-add')){const items=state.evolution?.settings?.items||[];if(items[0])d.items.push({id:items[0].id,qty:1});}
 else if(b.dataset.mailItemDel)d.items.splice(Number(b.dataset.mailItemDel),1);
 else if(b.dataset.mailCardAdd){if(!d.cards.some(c=>c.key===b.dataset.mailCardAdd)&&d.cards.length<10)d.cards.push({key:b.dataset.mailCardAdd,qty:1});mailUI.admin.cardQuery='';}
 else if(b.dataset.mailCardDel)d.cards.splice(Number(b.dataset.mailCardDel),1);
 else if(b.dataset.mailDelete){try{const r=await fetch('/api/mail',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'delete',id:b.dataset.mailDelete})});if(!r.ok)throw Error((await r.json()).error);mailUI.admin.message='Message retiré.';await adminMailLoad();}catch(err){mailUI.admin.message=err.message||'Impossible de retirer.';}}
 renderAdmin();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mailbox.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(e.target.id!=='adminMailCardSearch')return;adminMailSync();mailUI.admin.cardQuery=e.target.value;clearTimeout(mailUI.admin.searchTimer);mailUI.admin.searchTimer=setTimeout(()=>{renderAdmin();const s=document.getElementById('adminMailCardSearch');if(s){s.focus();s.setSelectionRange(s.value.length,s.value.length);}},250);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mailbox.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('submit',async e=>{if(e.target.id!=='adminMailForm')return;e.preventDefault();adminMailSync();const d=mailUI.admin.draft,items={};for(const it of d.items)items[it.id]=(items[it.id]||0)+it.qty;
 try{const r=await fetch('/api/mail',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'create',title:d.title,body:d.body,days:d.days||null,reward:{ki:d.ki,multivers:d.multivers,eclipse:d.eclipse,items,cards:d.cards}})}),res=await r.json();if(!r.ok)throw Error(res.error||'Envoi impossible.');
  mailUI.admin.draft={title:'',body:'',ki:0,multivers:0,eclipse:0,days:7,items:[],cards:[]};mailUI.admin.message='✓ Envoyé à tous les joueurs.';await adminMailLoad();loadMail(true);}
 catch(err){mailUI.admin.message=err.message;renderAdmin();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mailbox.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const t=e.target.closest('[data-admin-tab="mail"]');if(t&&!mailUI.admin.loaded)setTimeout(adminMailLoad,0);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mailbox.js");}
/* card-live.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof cards==='undefined')return;
 const keyOf=c=>c?.catalogKey?'key:'+c.catalogKey:Number.isInteger(c?.anilistCharacterId)?'anilist:'+c.anilistCharacterId+'|'+String(c.series||'').trim():'name:'+String(c?.name||'').trim()+'|'+String(c?.series||'').trim();
 
 const cleanImage=u=>{if(typeof u!=='string'||!u||u.length>500||/["'<>\\`\s]/.test(u))return '';try{const x=new URL(u);return x.protocol==='https:'&&!x.username&&!x.password?x.href:'';}catch{return '';}};
 const admin=()=>globalThis.yuroAdminAccess===true;
 const originals=new Map();let live=new Map();
 const CACHE='yuro-card-live-v1';
 globalThis.yuroCardOverridesStamp='';
 globalThis.cardLiveKey=keyOf;
 
 const publishedKey=c=>{try{const seed=typeof releasedCatalog!=='undefined'&&typeof releasedCatalogMatch==='function'?releasedCatalog.find(s=>releasedCatalogMatch(s,c)):null;return keyOf(seed||c);}catch{return keyOf(c);}};
 globalThis.cardLiveOverride=c=>live.get(publishedKey(c))||live.get(keyOf(c))||null;
 
 globalThis.cardLiveBaseImage=c=>originals.get(keyOf(c))?.image??c?.image;
 function applyAll(){if(admin())return false;let changed=false;
  for(const c of cards){if(!c||c.retired)continue;const k=keyOf(c),o=live.get(k);
   if(o){if(!originals.has(k))originals.set(k,{image:c.image,description:c.description});const base=originals.get(k),img=cleanImage(o.image)||base.image,desc=typeof o.description==='string'?o.description:base.description;
    if(c.image!==img){c.image=img;changed=true;}if(c.description!==desc){c.description=desc;changed=true;}}
   else if(originals.has(k)){const base=originals.get(k);if(c.image!==base.image){c.image=base.image;changed=true;}if(c.description!==base.description){c.description=base.description;changed=true;}originals.delete(k);}}
  return changed;}
  
 function rerender(){if(typeof view==='undefined'||!['collection','favorites'].includes(view)||document.querySelector('dialog[open]'))return;const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;try{if(typeof renderView==='function')renderView();}catch{}}
 function setLive(list){live=new Map(list.filter(o=>o&&typeof o.key==='string').map(o=>[o.key,o]));}
 globalThis.yuroApplyCardOverrides=function(info){if(!info||typeof info.stamp!=='string')return;if(Array.isArray(info.list)){setLive(info.list);try{localStorage.setItem(CACHE,JSON.stringify({stamp:info.stamp,list:info.list}));}catch{}}globalThis.yuroCardOverridesStamp=info.stamp;if(applyAll())rerender();};
 
 try{const saved=JSON.parse(localStorage.getItem(CACHE)||'null');if(saved&&Array.isArray(saved.list)&&typeof saved.stamp==='string'){setLive(saved.list);globalThis.yuroCardOverridesStamp=saved.stamp;applyAll();}}catch{}
 
 if(typeof renderView==='function'){const before=renderView;renderView=function(){applyAll();return before.apply(this,arguments);};}

 
 globalThis.cardLiveAdminHTML=function(c){if(!c)return '';const o=globalThis.cardLiveOverride(c),when=o?.updatedAt?new Date(o.updatedAt).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'}):'',img=o?cleanImage(o.image):'';
  return `<section class="admin-live${o?' is-live':''}" aria-labelledby="adminLiveTitle" data-card-live-box="${c.id}"><header><b id="adminLiveTitle">En direct pour les joueurs</b><small>${o?'Version en direct publiée le '+escapeHTML(when):'Aucune version en direct'}</small></header>${o?`<div class="admin-live-current">${img?`<img src="${escapeHTML(img)}" alt="Illustration en direct">`:''}<span>${img?'Illustration en direct':'Illustration du site'}${typeof o.description==='string'?' · description en direct':''}</span></div>`:''}<p>Publie l’illustration du formulaire (et la description si tu l’as modifiée) : les joueurs connectés les voient en 15 secondes environ, sans mise à jour du site. Le nom, la rareté et les stats ne changent pas. Ta propre collection garde la version du site.</p><div class="admin-live-actions"><button type="button" class="btn primary" data-card-live-push="${c.id}">Publier en direct</button>${o?`<button type="button" class="btn ghost" data-card-live-clear="${c.id}">Retirer la version en direct</button>`:''}</div><p class="admin-live-status" role="status" aria-live="polite"></p></section>`;};
 async function adminRefresh(){try{const r=await fetch('/api/card-overrides',{credentials:'same-origin',cache:'no-store'}),d=await r.json();if(r.ok)globalThis.yuroApplyCardOverrides(d);return d;}catch{return null;}}
 const redrawBox=(c,msg)=>{const old=document.querySelector('[data-card-live-box="'+c.id+'"]');if(!old)return;old.outerHTML=globalThis.cardLiveAdminHTML(c);const st=document.querySelector('[data-card-live-box="'+c.id+'"] .admin-live-status');if(st&&msg)st.textContent=msg;};
 document.addEventListener('click',async e=>{const b=e.target.closest?.('[data-card-live-push],[data-card-live-clear]');if(!b||b.disabled)return;e.preventDefault();
  const c=typeof cardById==='function'?cardById(b.dataset.cardLivePush||b.dataset.cardLiveClear):null;if(!c)return;const box=b.closest('.admin-live'),status=box?.querySelector('.admin-live-status'),say=t=>{if(status)status.textContent=t;};
  const push=b.hasAttribute('data-card-live-push'),form=document.getElementById('adminCardForm'),o=globalThis.cardLiveOverride(c);
  let body;
  if(push){const raw=String(form?.querySelector('[name="image"]')?.value||'').trim(),image=raw?cleanImage(raw):'';if(raw&&!image){say('L’image doit être une adresse https, sans guillemets ni espaces (500 caractères max).');return;}
   const descField=form?.querySelector('[name="description"]'),desc=descField?descField.value.trim():null,changed=desc!==null&&desc!==String(c.description||'').trim();
   if(changed&&desc.length>1200){say('Description trop longue pour le direct (1200 caractères max).');return;}
   body={action:'set',key:publishedKey(c),image,description:changed?desc:(typeof o?.description==='string'?o.description:null)};}
  else body={action:'clear',key:o?.key||publishedKey(c)};
  box?.querySelectorAll('button').forEach(x=>x.disabled=true);say(push?'Publication…':'Retrait…');
  try{const r=await fetch('/api/card-overrides',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||'Échec, réessaie.');
   await adminRefresh();redrawBox(c,push?'Publié : les joueurs connectés le verront en 15 secondes environ.':'Retiré : les joueurs reviennent à la version du site.');}
  catch(err){say(err.message||'Échec, réessaie.');box?.querySelectorAll('button').forEach(x=>x.disabled=false);}});
 if(admin())setTimeout(adminRefresh,2500);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"card-live.js");}
/* news.js */
globalThis.__yuroSkip=0;
const newsCats={update:['Mise à jour','#8ec5ff'],buff:['Buff','#7ff0a8'],nerf:['Nerf','#ff8f9e'],character:['Nouveau perso','#ffd27a'],event:['Événement','#c9a3ff'],fix:['Correctif','#a9b4c4']};
const newsUI={list:[],loaded:false,open:false,error:'',admin:{list:[],loaded:false,editing:null,draft:{title:'',body:'',category:'update',image:'',pinned:false,translations:{}},message:''}};
function newsLive(){return typeof cloudIsLive==='function'&&cloudIsLive();}
function newsSeenKey(){const id=typeof cloudIdentity==='function'?cloudIdentity():null;return 'yuro-news-seen:'+String(id||'local');}
function newsSeen(){try{return localStorage.getItem(newsSeenKey())||'';}catch{return '';}}
function newsMarkSeen(){const last=newsUI.list.reduce((m,n)=>n.createdAt>m?n.createdAt:m,'');if(!last)return;try{localStorage.setItem(newsSeenKey(),last);}catch{}}
function newsUnread(){const seen=newsSeen();return newsUI.list.filter(n=>n.createdAt>seen).length+(typeof pollsUnread==='function'?pollsUnread():0);}
const newsKanji={update:['新','#2f6aa8'],buff:['強','#1f7a4a'],nerf:['弱','#b8322b'],character:['人','#9a6a0c'],event:['祭','#6f45b0'],fix:['直','#56606e'],poll:['票','#1f6f86']};
function newsCatTag(c){const [label]=newsCats[c]||newsCats.update,[k,ink]=newsKanji[c]||newsKanji.update;return `<span class="news-tag" style="--news-ink:${ink}"><b aria-hidden="true">${k}</b>${escapeHTML(label)}</span>`;}
const NEWS_LANGS=[['en','English'],['es','Español'],['de','Deutsch'],['zh','中文']];
function newsLang(){const l=String(globalThis.yuroLang||'fr');return NEWS_LANGS.some(([k])=>k===l)?l:'fr';}
function newsText(n){const t=n&&n.translations&&n.translations[newsLang()];return t&&(t.title||t.body)?{title:t.title||n.title,body:t.body||n.body,tr:true}:{title:n.title,body:n.body,tr:false};}
const NEWS_LOCALE={fr:'fr-FR',en:'en-GB',es:'es-ES',de:'de-DE',zh:'zh-CN'};
function newsDate(d){try{return new Date(d).toLocaleDateString(NEWS_LOCALE[newsLang()]||'fr-FR',{day:'numeric',month:'long',year:'numeric'});}catch{return '';}}
function newsBodyHTML(t){return escapeHTML(String(t||'')).replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').split(/\n{2,}/).map(p=>`<p>${p.replace(/\n/g,'<br>')}</p>`).join('');}
function newsItemHTML(n,unread=false){const x=newsText(n),ink=(newsKanji[n.category]||newsKanji.update)[1];return `<article class="news-item${n.pinned?' pinned':''}${unread?' unread':''}" style="--news-ink:${ink}">${unread?'<span class="news-stamp" aria-label="Nouveau">新</span>':''}${n.image?`<img class="news-img" src="${escapeHTML(n.image)}" alt="" loading="lazy">`:''}<header>${newsCatTag(n.category)}${n.pinned?'<span class="news-pin">留 Épinglée</span>':''}<time data-no-i18n>${escapeHTML(newsDate(n.createdAt))}</time></header><h3${x.tr?' data-no-i18n':''}>${escapeHTML(x.title)}</h3><div class="news-body"${x.tr?' data-no-i18n':''}>${newsBodyHTML(x.body)}</div></article>`;}
function newsButtonUpdate(){const b=document.getElementById('newsButton');if(!b)return;const n=newsUnread(),c=b.querySelector('.news-count');if(c)c.textContent=n>9?'9+':String(n);b.classList.toggle('has-unread',n>0);b.setAttribute('aria-label','News'+(n?' · '+n+' non lue'+(n>1?'s':''):''));}
async function newsJson(r){const t=await r.text();let d=null;try{d=t?JSON.parse(t):{};}catch{}
 if(d&&typeof d==='object')return d;
 const e=Error(d&&d.error||'Serveur en cours de mise à jour, nouvel essai dans quelques secondes…');e.transient=true;e.data=d||{};throw e;}
async function loadNews(force=false){if(!newsLive()){newsUI.list=[];newsUI.loaded=true;newsButtonUpdate();return;}if(newsUI.loading&&!force)return;newsUI.loading=true;try{const r=await fetch('/api/news'+(()=>{ const q=new URLSearchParams();if(!force&&newsUI.stamp)q.set('v',newsUI.stamp);if(globalThis.yuroCardOverridesStamp)q.set('cv',globalThis.yuroCardOverridesStamp);const s=q.toString();return s?'?'+s:'';})(),{credentials:'same-origin',cache:'no-store'}),d=await newsJson(r);if(!r.ok)throw Error(d.error||'News indisponibles.');if(d.cards&&typeof globalThis.yuroApplyCardOverrides==='function')try{globalThis.yuroApplyCardOverrides(d.cards);}catch{}if(!d.same){newsUI.list=Array.isArray(d.news)?d.news:[];}newsUI.stamp=d.stamp||'';if(Number.isFinite(d.online)&&d.online!==newsUI.online){newsUI.online=d.online;try{dispatchEvent(new CustomEvent('yuro-online',{detail:d.online}));}catch{}} if(Number.isFinite(d.players)&&d.players>0&&d.players!==newsUI.players){newsUI.players=d.players;try{dispatchEvent(new CustomEvent('yuro-online',{detail:d.players}));}catch{}}newsUI.error='';newsUI.retries=0;}catch(e){ if(e.transient&&(newsUI.retries||0)<3){newsUI.retries=(newsUI.retries||0)+1;setTimeout(()=>loadNews(true),5000*2**(newsUI.retries-1));newsUI.error=newsUI.list.length?'':e.message;}else newsUI.error=e.transient?'News momentanément indisponibles, réessaie dans un instant.':e.message;}finally{newsUI.loading=false;}newsUI.loaded=true;if(newsUI.open)renderNewsPanel();newsButtonUpdate();}
function newsPanelHTML(){const seen=newsUI.seenAtOpen??newsSeen(),f=newsUI.filter||'';const list=f?newsUI.list.filter(n=>n.category===f):newsUI.list;
 
 const polls=typeof pollUI!=='undefined'?pollUI.list:[],pinnedPolls=polls.some(p=>p.pinned),items=f?list:[...list,...polls.filter(p=>!p.pinned).map(p=>({poll:p,createdAt:p.createdAt}))].sort((a,b)=>(!!b.pinned-!!a.pinned)||String(b.createdAt).localeCompare(String(a.createdAt)));
 
 const chip=(k,label,kanji)=>`<button type="button" data-news-filter="${k}" class="${f===k?'active':''}" aria-pressed="${f===k}"><b aria-hidden="true">${kanji}</b>${escapeHTML(label)}</button>`;
 const unread=newsUI.list.filter(n=>n.createdAt>seen).length;
 return `<div class="news-head"><span class="ml-seal is-news" aria-hidden="true">報</span><div><h2>Bulletin YURO</h2><p>${unread? `${unread} nouveauté${unread>1?'s':''} à lire`:'Annonces, équilibrages et sondages'}</p></div><button type="button" class="mailbox-close ml-close" data-news-close aria-label="Fermer">×</button></div>
 <div class="news-filters" role="group" aria-label="Filtrer">${chip('','Tout','全')}${typeof pollUI!=='undefined'&&pollUI.list.length?chip('poll','Sondages',newsKanji.poll[0]):''}${Object.entries(newsCats).filter(([k])=>newsUI.list.some(n=>n.category===k)).map(([k,[l]])=>chip(k,l,(newsKanji[k]||newsKanji.update)[0])).join('')}</div>
 ${newsUI.error?`<p class="mailbox-error ml-error" role="alert">${escapeHTML(newsUI.error)}</p>`:''}${typeof pollUI!=='undefined'&&pollUI.error?`<p class="mailbox-error ml-error" role="alert">${escapeHTML(pollUI.error)}</p>`:''}${f==='poll'&&typeof pollsSectionHTML==='function'?pollsSectionHTML('all'):''}${!f&&typeof pollsSectionHTML==='function'?pollsSectionHTML('pinned'):''}${f==='poll'?'':!newsUI.loaded?'<div class="news-list is-loading" aria-hidden="true"><article class="news-item"><i class="ml-ghost"></i></article></div>':items.length?`<div class="news-list">${newsPageSlice(items).map(x=>x.poll?pollHTML(x.poll):newsItemHTML(x,x.createdAt>seen)).join('')}</div>${newsPagerHTML(items.length)}`:pinnedPolls?'':'<div class="ml-empty"><b aria-hidden="true">報</b><p>Aucune news pour le moment.</p><small>Les annonces de l’équipe YURO paraîtront ici.</small></div>'}`;}
const NEWS_PER_PAGE=4;
function newsPageSlice(items){const pages=Math.max(1,Math.ceil(items.length/NEWS_PER_PAGE));newsUI.page=Math.min(Math.max(0,newsUI.page||0),pages-1);return items.slice(newsUI.page*NEWS_PER_PAGE,newsUI.page*NEWS_PER_PAGE+NEWS_PER_PAGE);}
function newsPagerHTML(n){const pages=Math.ceil(n/NEWS_PER_PAGE);if(pages<2)return '';const cur=newsUI.page||0,nums=[];for(let i=0;i<pages;i++)if(i===0||i===pages-1||Math.abs(i-cur)<=1)nums.push(i);else if(nums[nums.length-1]!=='…')nums.push('…');return `<nav class="news-pager" aria-label="Pages du bulletin"><button type="button" data-news-page="${cur-1}" ${cur?'':'disabled'} aria-label="Page précédente">‹</button>${nums.map(i=>i==='…'?'<span aria-hidden="true">…</span>':`<button type="button" data-news-page="${i}" class="${i===cur?'active':''}" ${i===cur?'aria-current="page"':''}>${i+1}</button>`).join('')}<button type="button" data-news-page="${cur+1}" ${cur<pages-1?'':'disabled'} aria-label="Page suivante">›</button></nav>`;}
function renderNewsPanel(){let p=document.getElementById('newsPanel');if(!newsUI.open){p?.remove();return;}if(!p){p=document.createElement('section');p.id='newsPanel';p.className='mailbox-panel news-panel';p.setAttribute('role','dialog');p.setAttribute('aria-label','News');document.body.append(p);}p.innerHTML=newsPanelHTML();}
function openNews(){newsUI.open=true;newsUI.page=0;newsUI.seenAtOpen=newsSeen();renderNewsPanel();loadNews(true).then(()=>{newsMarkSeen();newsButtonUpdate();});if(typeof loadPolls==='function')loadPolls(true).then(()=>{if(typeof pollMarkSeen==='function')pollMarkSeen();newsButtonUpdate();});}
function closeNews(){newsUI.open=false;newsUI.seenAtOpen=null;newsUI.filter='';renderNewsPanel();}
if(!globalThis.__yuroSkip)try{(()=>{const profile=document.querySelector('.topbar .profile');if(!profile||document.getElementById('newsButton'))return;const b=document.createElement('button');b.type='button';b.id='newsButton';b.className='header-community-button news-button';b.innerHTML='<span aria-hidden="true">📰</span><span class="news-label">News</span><span class="news-count">0</span>';const after=profile.querySelector('.header-update-log');if(after)after.after(b);else profile.insertBefore(b,document.getElementById('mailboxButton')||document.getElementById('discordAccountButton')||null);newsButtonUpdate();})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{
 if(e.target.closest('#newsButton')){newsUI.open?closeNews():openNews();return;}
 if(e.target.closest('[data-news-close]')){closeNews();return;}
 const f=e.target.closest('[data-news-filter]');if(f&&e.target.closest('#newsPanel')){newsUI.filter=f.dataset.newsFilter;newsUI.page=0;renderNewsPanel();return;}
  const pg=e.target.closest('[data-news-page]');if(pg&&!pg.disabled&&e.target.closest('#newsPanel')){newsUI.page=Number(pg.dataset.newsPage)||0;renderNewsPanel();const p=document.getElementById('newsPanel');if(p)p.scrollTop=0;return;}
 if(newsUI.open&&!e.target.closest('#newsPanel')&&!e.target.closest('[data-mnav-item]'))closeNews();
});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('keydown',e=>{if(e.key==='Escape'&&newsUI.open)closeNews();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
if(!globalThis.__yuroSkip)try{setTimeout(()=>loadNews(),3000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
let newsTick=0;
if(!globalThis.__yuroSkip)try{setInterval(()=>{newsTick++; if(!document.hidden||newsTick%2===0)loadNews();},60000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadNews();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
if(!globalThis.__yuroSkip)try{if(typeof adminSections!=='undefined'){const g=adminSections.find(x=>x.group==='Joueurs');if(g&&!g.items.some(it=>it[0]==='news'))g.items.push(['news','📰','News','Écris les annonces lues par tous les joueurs : mises à jour, buffs, nerfs, nouveaux persos…']);}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
if(!globalThis.__yuroSkip)try{if(typeof adminNavIcons!=='undefined')adminNavIcons.news='<path d="M4 6.5h12.5v12a1.5 1.5 0 0 0 1.5 1.5H6a2 2 0 0 1-2-2z"/><path d="M16.5 9.5H20V18.5a1.5 1.5 0 0 1-3 0"/><path d="M7.5 10h5.5M7.5 13.5h5.5M7.5 17h3"/>';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
function adminNewsHTML(){const a=newsUI.admin,d=a.draft,editing=a.editing;if(!a.loaded&&!a.loading){a.loading=true;setTimeout(adminNewsLoad,0);}
 const preview={...d,createdAt:new Date().toISOString(),title:d.title||'Titre de la news',body:d.body||'Le contenu de ta news s’affichera ici.'};
 return `<section class="admin-mail admin-news"><div class="admin-news-grid"><form id="adminNewsForm" class="admin-form"><h3>${editing?'✎ Modifier la news':'📰 Publier une news'}</h3><p class="evo-admin-hint">Tous les joueurs la voient dans « News » en haut de l’écran, avec une pastille tant qu’ils ne l’ont pas lue.</p>
 <label>Titre<input name="title" maxlength="100" required value="${escapeHTML(d.title)}" placeholder="Ex. Mise à jour 0.9 : Gojo renforcé"></label>
 <div class="admin-form-grid"><label>Catégorie<select name="category">${Object.entries(newsCats).map(([k,[l]])=>`<option value="${k}" ${d.category===k?'selected':''}>${escapeHTML(l)}</option>`).join('')}</select></label><label>Image (lien https, facultatif)<input name="image" type="url" maxlength="500" value="${escapeHTML(d.image)}" placeholder="https://…"></label></div>
 <label>Contenu<textarea name="body" maxlength="4000" rows="10" required placeholder="• Gojo : +30 % PV et ATK&#10;• Escanor : dégâts de l’armure affichés&#10;&#10;Astuce : **texte** pour mettre en gras.">${escapeHTML(d.body)}</textarea></label>
 <details class="admin-news-tr"${NEWS_LANGS.some(([l])=>d.translations?.[l]?.title||d.translations?.[l]?.body)?' open':''}><summary>Traductions (${NEWS_LANGS.filter(([l])=>d.translations?.[l]?.title&&d.translations?.[l]?.body).length}/${NEWS_LANGS.length})</summary><p class="evo-admin-hint">Les joueurs qui ont choisi une autre langue lisent cette version. Une langue laissée vide affiche le texte français.</p>${NEWS_LANGS.map(([l,name])=>`<fieldset class="admin-news-tr-lang"><legend data-no-i18n>${name}</legend><label>Titre<input name="tr-${l}-title" maxlength="100" value="${escapeHTML(d.translations?.[l]?.title||'')}"></label><label>Contenu<textarea name="tr-${l}-body" maxlength="4000" rows="5">${escapeHTML(d.translations?.[l]?.body||'')}</textarea></label></fieldset>`).join('')}</details>
 <label class="admin-news-pin"><input name="pinned" type="checkbox" ${d.pinned?'checked':''}> Épingler en haut de la liste</label>
 <div class="evo-admin-actions"><button class="btn primary">${editing?'Enregistrer les modifications':'Publier pour tous'}</button>${editing?'<button type="button" class="btn ghost" data-news-cancel>Annuler</button>':''}</div><p class="admin-message" role="status">${escapeHTML(a.message||'')}</p></form>
 <aside class="admin-form admin-news-preview"><h3>Aperçu joueur</h3>${newsItemHTML(preview)}</aside></div>
 <section class="admin-form"><h3>News publiées</h3>${!a.loaded?'<p class="evo-admin-hint">Chargement…</p>':a.list.length?`<ul class="mailbox-list">${a.list.map(n=>`<li class="${n.active?'':'claimed'}"><div>${newsCatTag(n.category)} <b>${escapeHTML(n.title)}</b><small class="mailbox-exp">${new Date(n.createdAt).toLocaleString('fr-FR')}${n.updatedAt?' · modifiée':''}${n.pinned?' · 📌':''}${n.active?'':' · retirée'}</small></div>${n.active?`<span class="admin-news-actions"><button type="button" class="btn ghost small" data-news-edit="${n.id}">Modifier</button><button type="button" class="btn ghost small" data-news-delete="${n.id}">Retirer</button></span>`:''}</li>`).join('')}</ul>`:'<p class="evo-admin-hint">Aucune news publiée.</p>'}</section></section>`;}
function adminNewsSync(){const f=document.getElementById('adminNewsForm');if(!f)return;const d=newsUI.admin.draft,g=n=>f.elements[n]?.value;d.title=g('title')??d.title;d.body=g('body')??d.body;d.category=g('category')||d.category;d.image=g('image')??d.image;d.pinned=!!f.elements.pinned?.checked;const t={};for(const [l] of NEWS_LANGS){const title=String(g('tr-'+l+'-title')??d.translations?.[l]?.title??'').trim(),body=String(g('tr-'+l+'-body')??d.translations?.[l]?.body??'').trim();if(title||body)t[l]={title,body};}d.translations=t;}
function adminNewsReset(){newsUI.admin.editing=null;newsUI.admin.draft={title:'',body:'',category:'update',image:'',pinned:false,translations:{}};}
async function adminNewsLoad(){try{const r=await fetch('/api/news?all=1',{credentials:'same-origin',cache:'no-store'}),d=await newsJson(r);if(!r.ok)throw Error(d.error);newsUI.admin.list=d.news||[];}catch(e){newsUI.admin.message=e.message||'Liste indisponible.';}newsUI.admin.loaded=true;if(view==='admin'&&adminUI.tab==='news')renderAdmin();}
const adminNewsPost=async body=>{const r=await fetch('/api/news',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),d=await newsJson(r).catch(e=>{if(e.transient)throw e;return {};});if(!r.ok)throw Error(d.error||'Action impossible.');return d;};
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{const b=e.target.closest('[data-news-edit],[data-news-delete],[data-news-cancel]');if(!b||view!=='admin')return;const a=newsUI.admin;
 if(b.hasAttribute('data-news-cancel')){adminNewsReset();a.message='';}
 else if(b.dataset.newsEdit){const n=a.list.find(x=>x.id===b.dataset.newsEdit);if(n){a.editing=n.id;a.draft={title:n.title,body:n.body,category:n.category,image:n.image||'',pinned:n.pinned,translations:JSON.parse(JSON.stringify(n.translations||{}))};a.message='';}}
 else if(b.dataset.newsDelete){try{await adminNewsPost({action:'delete',id:b.dataset.newsDelete});if(a.editing===b.dataset.newsDelete)adminNewsReset();a.message='News retirée.';await adminNewsLoad();loadNews(true);}catch(err){a.message=err.message;}}
 renderAdmin();if(b.dataset.newsEdit)document.getElementById('adminNewsForm')?.scrollIntoView({behavior:'smooth',block:'start'});});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(!e.target.closest('#adminNewsForm'))return;adminNewsSync();const p=document.querySelector('.admin-news-preview');if(p){const d=newsUI.admin.draft;p.innerHTML='<h3>Aperçu joueur</h3>'+newsItemHTML({...d,createdAt:new Date().toISOString(),title:d.title||'Titre de la news',body:d.body||'Le contenu de ta news s’affichera ici.'});}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('submit',async e=>{if(e.target.id!=='adminNewsForm')return;e.preventDefault();adminNewsSync();const a=newsUI.admin,d=a.draft;
 try{await adminNewsPost({action:a.editing?'update':'create',id:a.editing||undefined,title:d.title,body:d.body,category:d.category,image:d.image,pinned:d.pinned,translations:d.translations});a.message=a.editing?'✓ News modifiée.':'✓ News publiée pour tous les joueurs.';adminNewsReset();await adminNewsLoad();loadNews(true);}
 catch(err){a.message=err.message;renderAdmin();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news.js");}
/* news-toast.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const key=()=>'yuro-news-toasted:'+String((typeof cloudIdentity==='function'&&cloudIdentity())||'local');
 const get=()=>{try{return localStorage.getItem(key())||'';}catch{return '';}};
 const set=v=>{try{localStorage.setItem(key(),v);}catch{}};
 const html=document.documentElement;
 const fighting=()=>html.classList.contains('in-battle')||html.classList.contains('ca-on')||html.classList.contains('ab-on')||(typeof view!=='undefined'&&view==='combat')||!!document.querySelector('.story-battle');
 let el=null,timer=0,waiting=false;
 function pending(){if(typeof newsUI==='undefined'||!newsUI.loaded||newsUI.open)return null;const seen=typeof newsSeen==='function'?newsSeen():'',told=get(),fresh=new Date(Date.now()-3*864e5).toISOString(),list=newsUI.list.filter(n=>n.createdAt>seen&&n.createdAt>told&&n.createdAt>fresh).sort((a,b)=>a.createdAt<b.createdAt?1:-1);return list.length?{n:list[0],more:list.length-1,last:list[0].createdAt}:null;}
 function hide(){if(!el)return;el.classList.remove('is-in');clearTimeout(timer);const e=el;el=null;setTimeout(()=>e.remove(),260);}
 function show(p){
  const x=typeof newsText==='function'?newsText(p.n):p.n,[cat,ink]=(typeof newsCats!=='undefined'&&newsCats[p.n.category])||['News','#8ec5ff'];
  hide();el=document.createElement('button');el.type='button';el.className='ynt';el.style.setProperty('--ynt-ink',ink);
  el.innerHTML=`<small><span>News</span> · <span>${escapeHTML(cat)}</span></small><b>${escapeHTML(x.title||'')}</b>${p.more>0?`<em data-no-i18n>+${p.more}</em>`:''}`;
  el.setAttribute('aria-label','Nouvelle news : '+(x.title||''));
  el.addEventListener('click',()=>{hide();if(typeof openNews==='function')openNews();});
  document.body.append(el);requestAnimationFrame(()=>requestAnimationFrame(()=>el&&el.classList.add('is-in')));
  timer=setTimeout(hide,4500);set(p.last);
 }
 function check(){const p=pending();if(!p)return;if(document.hidden||fighting()){if(!waiting){waiting=true;setTimeout(()=>{waiting=false;check();},5000);}return;}show(p);}
 
 const wrap=()=>{if(typeof loadNews!=='function'||loadNews.__ynt)return false;const orig=loadNews;const f=async function(...a){const r=await orig.apply(this,a);try{check();}catch{}return r;};f.__ynt=true;globalThis.loadNews=f;try{loadNews=f;}catch{}return true;};
 if(!wrap())addEventListener('DOMContentLoaded',wrap,{once:true});
 globalThis.yuroNewsToastTest=n=>show({n:n||{title:'Mise à jour 3.2 : le comptoir du marché est ouvert',category:'update'},more:0,last:get()});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"news-toast.js");}
/* polls.js */
globalThis.__yuroSkip=0;
var pollUI={list:[],loaded:false,loading:false,at:0,busy:'',error:'',admin:{list:[],loaded:false,loading:false,draft:{question:'',options:['',''],days:'7',pinned:false},message:''}};
function pollSeenKey(){const id=typeof cloudIdentity==='function'?cloudIdentity():null;return 'yuro-polls-seen:'+String(id||'local');}
function pollSeen(){try{return localStorage.getItem(pollSeenKey())||'';}catch{return '';}}
function pollMarkSeen(){const last=pollUI.list.reduce((m,p)=>p.createdAt>m?p.createdAt:m,'');if(!last)return;try{localStorage.setItem(pollSeenKey(),last);}catch{}}
function pollsUnread(){if(!pollUI)return 0;const seen=pollSeen();return pollUI.list.filter(p=>!p.closed&&p.myVote===null&&p.createdAt>seen).length;}
function pollEnds(p){if(p.closed)return 'Terminé';if(!p.endsAt)return 'Ouvert';const ms=Date.parse(p.endsAt)-Date.now(),d=Math.floor(ms/86400000),h=Math.max(1,Math.ceil(ms/3600000));return d>=1?'Encore '+d+' jour'+(d>1?'s':''):'Encore '+h+' h';}
function pollHTML(p,preview=false){const show=p.myVote!==null||p.closed||preview==='results',max=Math.max(...p.counts,0);
 return `<article class="poll-item${p.closed?' closed':''}${show?' is-results':''}" data-poll="${escapeHTML(p.id||'')}"><header><span class="news-tag poll-tag"><b aria-hidden="true">票</b>Sondage</span>${p.pinned?'<span class="news-pin">留 Épinglé</span>':''}${!p.closed&&p.myVote===null&&!preview?'<span class="news-new">À voter</span>':''}<span class="poll-ends">${escapeHTML(pollEnds(p))}</span></header><h3>${escapeHTML(p.question)}</h3>
 <div class="poll-options">${p.options.map((o,i)=>{const n=p.counts[i]||0,pct=p.total?Math.round(n*100/p.total):0,mine=p.myVote===i;
  return show?`<button type="button" class="poll-option result${mine?' mine':''}${n===max&&n>0?' lead':''}" ${p.closed||preview?'disabled':''} data-poll-vote="${i}" style="--poll-pct:${pct}%" title="${p.closed?'':'Changer mon vote'}"${mine?' aria-current="true"':''}><span class="poll-bar" aria-hidden="true"></span><span class="poll-box" aria-hidden="true">${mine?'✓':''}</span><span class="poll-label">${escapeHTML(o)}</span><span class="poll-pct">${pct} %</span></button>`
  :`<button type="button" class="poll-option" ${preview?'disabled':''} data-poll-vote="${i}"><span class="poll-box" aria-hidden="true"></span><span class="poll-label">${escapeHTML(o)}</span></button>`;}).join('')}</div>
 <div class="poll-foot">${show?`${p.total.toLocaleString('fr-FR')} vote${p.total>1?'s':''}${p.myVote!==null&&!p.closed?' · touche une autre réponse pour changer d’avis':''}`:'Coche une case : les résultats s’affichent après ton vote'}${pollUI.busy&&pollUI.busy===p.id?' · envoi…':''}</div></article>`;}
function pollsSectionHTML(which='all'){if(!pollUI)return '';const l=which==='pinned'?pollUI.list.filter(p=>p.pinned):pollUI.list.slice().sort((a,b)=>(b.pinned-a.pinned)||String(b.createdAt).localeCompare(String(a.createdAt)));if(!l.length)return '';return `<div class="poll-list">${l.map(p=>pollHTML(p)).join('')}</div>`;}
async function loadPolls(force=false){if(typeof newsLive==='function'&&!newsLive()){pollUI.list=[];pollUI.loaded=true;return;}if(pollUI.loading)return;if(!force&&Date.now()-pollUI.at<60000)return;pollUI.loading=true;
 try{const r=await fetch('/api/polls',{credentials:'same-origin',cache:'no-store'}),d=await (typeof newsJson==='function'?newsJson(r):r.json());if(!r.ok)throw Error(d.error||'Sondages indisponibles.');pollUI.list=Array.isArray(d.polls)?d.polls:[];pollUI.error='';pollUI.at=Date.now();}
 catch{ }finally{pollUI.loading=false;}pollUI.loaded=true;if(typeof newsUI!=='undefined'&&newsUI.open)renderNewsPanel();if(typeof newsButtonUpdate==='function')newsButtonUpdate();}
async function pollVote(id,choice){const p=pollUI.list.find(x=>x.id===id);if(!p||p.closed||pollUI.busy||p.myVote===choice)return;pollUI.busy=id;renderNewsPanel();
 try{const r=await fetch('/api/polls',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'vote',id,choice})}),d=await (typeof newsJson==='function'?newsJson(r):r.json()).catch(e=>{if(e.transient)throw e;return {};});if(!r.ok)throw Error(d.error||'Vote impossible.');Object.assign(p,d.poll);pollUI.error='';}
 catch(e){pollUI.error=e.message;}finally{pollUI.busy='';}renderNewsPanel();newsButtonUpdate();}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest('#newsPanel [data-poll-vote]');if(!b||b.disabled)return;const card=b.closest('[data-poll]');if(card)pollVote(card.dataset.poll,Number(b.dataset.pollVote));});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"polls.js");}
if(!globalThis.__yuroSkip)try{setTimeout(()=>loadPolls(true),3500);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"polls.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadPolls();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"polls.js");}
if(!globalThis.__yuroSkip)try{if(typeof adminSections!=='undefined'){const g=adminSections.find(x=>x.group==='Joueurs');if(g&&!g.items.some(it=>it[0]==='polls'))g.items.push(['polls','📊','Sondages','Pose une question aux joueurs : ils votent depuis « News », tu vois les résultats en direct.']);}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"polls.js");}
if(!globalThis.__yuroSkip)try{if(typeof adminNavIcons!=='undefined')adminNavIcons.polls='<path d="M5 20V10M10 20V4M15 20v-7M20 20v-11"/><path d="M3 20h18"/>';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"polls.js");}
function adminPollPreview(){const d=pollUI.admin.draft,opts=d.options.map(o=>o.trim()).filter(Boolean);return pollHTML({id:'',question:d.question.trim()||'Ta question s’affichera ici',options:opts.length?opts:['Réponse 1','Réponse 2'],counts:[],total:0,myVote:null,closed:false,pinned:!!d.pinned,endsAt:Number(d.days)>0?new Date(Date.now()+Number(d.days)*86400000).toISOString():null,createdAt:''},true);}
function adminPollsHTML(){const a=pollUI.admin,d=a.draft;if(!a.loaded&&!a.loading){a.loading=true;setTimeout(adminPollsLoad,0);}
 return `<section class="admin-mail admin-news admin-polls"><div class="admin-news-grid"><form id="adminPollForm" class="admin-form"><h3>📊 Nouveau sondage</h3><p class="evo-admin-hint">Les joueurs le voient en haut de « News », avec une pastille tant qu’ils n’ont pas voté. Un seul vote par compte, modifiable tant que le sondage est ouvert.</p>
 <label>Question<input name="question" maxlength="160" required value="${escapeHTML(d.question)}" placeholder="Ex. Quel personnage veux-tu dans la prochaine mise à jour ?"></label>
 <div class="poll-admin-options">${d.options.map((o,i)=>`<label>Réponse ${i+1}<span class="poll-admin-row"><input name="option" data-i="${i}" maxlength="80" value="${escapeHTML(o)}" placeholder="${['Ex. Gojo','Ex. Sukuna','Ex. Luffy','Ex. Naruto','Ex. Goku','Ex. Ichigo'][i]}">${d.options.length>2?`<button type="button" class="btn ghost small" data-poll-remove="${i}" aria-label="Retirer la réponse ${i+1}">×</button>`:''}</span></label>`).join('')}</div>
 ${d.options.length<6?'<button type="button" class="btn ghost small" data-poll-add>+ Ajouter une réponse</button>':''}
 <label>Durée<select name="days">${[['1','1 jour'],['3','3 jours'],['7','7 jours'],['14','14 jours'],['0','Sans fin (je le clôture moi-même)']].map(([v,l])=>`<option value="${v}" ${d.days===v?'selected':''}>${l}</option>`).join('')}</select></label>
 <label class="admin-news-pin"><input name="pinned" type="checkbox" ${d.pinned?'checked':''}> Épingler en haut des News</label>
 <div class="evo-admin-actions"><button class="btn primary">Publier le sondage</button></div><p class="admin-message" role="status">${escapeHTML(a.message||'')}</p></form>
 <aside class="admin-form admin-news-preview"><h3>Aperçu joueur</h3><div class="admin-poll-preview">${adminPollPreview()}</div></aside></div>
 <section class="admin-form"><h3>Sondages publiés</h3>${!a.loaded?'<p class="evo-admin-hint">Chargement…</p>':a.list.length?`<div class="admin-poll-list">${a.list.map(p=>`<div class="admin-poll-row${p.active?'':' removed'}">${pollHTML({...p,myVote:null},'results')}<div class="admin-news-actions"><small class="mailbox-exp">${new Date(p.createdAt).toLocaleString('fr-FR')}${p.active?'':' · retiré'}</small>${p.active?`<button type="button" class="btn ghost small" data-poll-pin="${p.id}" data-pinned="${p.pinned?'0':'1'}">${p.pinned?'Désépingler':'📌 Épingler'}</button>`:''}${p.active&&!p.closed?`<button type="button" class="btn ghost small" data-poll-close="${p.id}">Clôturer</button>`:''}${p.active?`<button type="button" class="btn ghost small" data-poll-delete="${p.id}">Retirer</button>`:''}</div></div>`).join('')}</div>`:'<p class="evo-admin-hint">Aucun sondage publié.</p>'}</section></section>`;}
function adminPollSync(){const f=document.getElementById('adminPollForm');if(!f)return;const d=pollUI.admin.draft;d.question=f.elements.question?.value??d.question;d.days=f.elements.days?.value||d.days;d.pinned=!!f.elements.pinned?.checked;f.querySelectorAll('input[name="option"]').forEach(i=>{d.options[Number(i.dataset.i)]=i.value;});}
async function adminPollsLoad(){try{const r=await fetch('/api/polls?all=1',{credentials:'same-origin',cache:'no-store'}),d=await (typeof newsJson==='function'?newsJson(r):r.json());if(!r.ok)throw Error(d.error);pollUI.admin.list=d.polls||[];}catch(e){pollUI.admin.message=e.message||'Liste indisponible.';}pollUI.admin.loaded=true;pollUI.admin.loading=false;if(view==='admin'&&adminUI.tab==='polls')renderAdmin();}
const adminPollPost=async body=>{const r=await fetch('/api/polls',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),d=await (typeof newsJson==='function'?newsJson(r):r.json()).catch(e=>{if(e.transient)throw e;return {};});if(!r.ok)throw Error(d.error||'Action impossible.');return d;};
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{const b=e.target.closest('[data-poll-add],[data-poll-remove],[data-poll-close],[data-poll-delete],[data-poll-pin]');if(!b||view!=='admin')return;const a=pollUI.admin;adminPollSync();
 if(b.hasAttribute('data-poll-add')){if(a.draft.options.length<6)a.draft.options.push('');}
 else if(b.dataset.pollRemove){a.draft.options.splice(Number(b.dataset.pollRemove),1);}
 else if(b.dataset.pollPin){const pin=b.dataset.pinned==='1';try{await adminPollPost({action:'pin',id:b.dataset.pollPin,pinned:pin});a.message=pin?'📌 Sondage épinglé en haut des News.':'Sondage désépinglé.';await adminPollsLoad();loadPolls(true);}catch(err){a.message=err.message;}}
 else{const close=!!b.dataset.pollClose;try{await adminPollPost({action:close?'close':'delete',id:b.dataset.pollClose||b.dataset.pollDelete});a.message=close?'Sondage clôturé : les joueurs voient les résultats finaux.':'Sondage retiré.';await adminPollsLoad();loadPolls(true);}catch(err){a.message=err.message;}}
 renderAdmin();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"polls.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(!e.target.closest('#adminPollForm'))return;adminPollSync();const p=document.querySelector('.admin-poll-preview');if(p)p.innerHTML=adminPollPreview();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"polls.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('change',e=>{if(!e.target.closest('#adminPollForm'))return;adminPollSync();const p=document.querySelector('.admin-poll-preview');if(p)p.innerHTML=adminPollPreview();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"polls.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('submit',async e=>{if(e.target.id!=='adminPollForm')return;e.preventDefault();adminPollSync();const a=pollUI.admin,d=a.draft;
 try{await adminPollPost({action:'create',question:d.question,options:d.options,days:Number(d.days),pinned:!!d.pinned});a.message='✓ Sondage publié pour tous les joueurs.';a.draft={question:'',options:['',''],days:'7',pinned:false};await adminPollsLoad();loadPolls(true);}
 catch(err){a.message=err.message;renderAdmin();}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"polls.js");}
/* ranked.js */
globalThis.__yuroSkip=0;
let rankedCombatCaption;
if(!globalThis.__yuroSkip)try{rankedCombatCaption=document.querySelector('.primary-nav [data-view="combat"] .nav-copy em');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked.js");}
if(!globalThis.__yuroSkip)try{if(rankedCombatCaption)rankedCombatCaption.textContent='Story, Raid & Ranked';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked.js");}
const rankedUI={data:null,loading:false,busy:false,error:'',active:0,target:0,signature:'',seen:{},animating:false,animationSide:null,animationTimer:null,showLobby:true,historyId:null,finishVisual:rankedFinishVisual,nextPollAt:0,readVersion:0,pendingSnapshot:null,animationDeadline:0,lastSyncAt:0};
function rankedCurrent(){if(rankedUI.historyId)return rankedUI.data?.history.find(m=>m.id===rankedUI.historyId);return rankedUI.data?.match;}
async function rankedRequest(body){const r=await fetch('/api/ranked'+(!body&&rankedUI.data?.match?.status==='active'?'?match='+encodeURIComponent(rankedUI.data.match.id)+rankedRevParam():''),{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(15000)}),d=await r.json();if(!r.ok||d.error){const e=Error(d.error||'Ranked indisponible.');e.code=d.code;e.status=r.status;throw e;}return d;}
function rankedRevParam(){const m=rankedUI.data?.match,p=rankedUI.pendingSnapshot?.match;let r=Number(m?.revision);if(p&&p.id===m?.id&&Number(p.revision)>r)r=Number(p.revision);return Number.isSafeInteger(r)&&r>0?'&rev='+r:'';}
function applyRankedSnapshot(data){if(data?.unchanged)return;if(data.activeUpdate)data={...rankedUI.data,...data}; if(rankedUI.assistHold){rankedHoldSnapshot(data);return;}if(typeof globalThis.yuroRankedAssistHold==='function'&&globalThis.yuroRankedAssistHold(data))return;const before=rankedUI.data?.match;rankedUI.data=data;if(data.match?.status==='active'&&before?.id!==data.match.id){rankedUI.tab='arena';rankedUI.showLobby=false;rankedUI.historyId=null;rankedUI.active=0;rankedUI.target=0;}if(before?.status==='active'&&data.match?.id===before.id&&data.match.status==='finished'&&typeof uiSound==='function')uiSound(data.match.battle.winner===data.match.side?'win':'loss');}
async function loadRanked(){if(rankedUI.loading||rankedUI.busy)return;rankedUI.loading=true;const version=++rankedUI.readVersion;
 if(!cloudIsLive()){rankedUI.data={preview:true,profile:{elo:0,wins:0,losses:0,draws:0},match:null,queue:null,history:[]};rankedUI.loading=false;renderRanked();return;}
 try{const data=await rankedRequest();if(version!==rankedUI.readVersion||rankedUI.busy)return;if(data.unchanged){rankedSyncClock({match:{serverNow:data.serverNow}});if(data.deadline&&rankedUI.data?.match?.status==='active'&&rankedUI.data.match.deadline!==data.deadline)rankedUI.data.match.deadline=data.deadline;rankedUI.lastSyncAt=Date.now();rankedUI.error='';return;}rankedSyncClock(data);if(rankedUI.animating)rankedHoldSnapshot(data);else applyRankedSnapshot(data);rankedUI.lastSyncAt=Date.now();rankedUI.error='';}catch(e){if(version===rankedUI.readVersion&&!rankedUI.busy)rankedUI.error=e.message;}finally{rankedUI.loading=false;rankedUI.nextPollAt=Date.now()+(rankedUI.error?10000:(rankedUI.data?.queue||rankedUI.data?.match?.status==='active')?2000:30000); rankedPollAtExchange();if(view==='combat'&&storyMode==='ranked'&&!rankedUI.animating)renderRanked();}}
function rankedFinishVisual(){clearTimeout(rankedUI.animationTimer);rankedUI.animationTimer=null;rankedUI.animating=false;rankedUI.animationSide=null;rankedUI.animationDeadline=0;if(rankedUI.pendingSnapshot){const snapshot=rankedUI.pendingSnapshot;rankedUI.pendingSnapshot=null;applyRankedSnapshot(snapshot);}rankedUI.nextPollAt=0;storyAnimating=false;storyImpact=null;storyEntering=false;rankedUI.signature='';rankedUI.paintKey=null;rankedUI.paintRoot=null;if(view==='combat'&&storyMode==='ranked')renderRanked();else{storySpeed=state.story.preferences?.speed===2?2:1;storyAuto=state.story.preferences?.auto===true;}}
function rankedActionKey(data){const m=data?.match,b=m?.battle;if(!b)return '';return (b.last?(b.last.at||'r'+m.revision):'')+'|'+(b.soloAssist?.at||'');}
function rankedHoldSnapshot(data){const p=rankedUI.pendingSnapshot,cur=rankedUI.data;
 if(p&&p.match&&data?.match&&p.match.id===data.match.id&&p.match.id===cur?.match?.id&&Number(p.match.revision)<Number(data.match.revision)){const k=rankedActionKey(p);if(k!=='|'&&k!==rankedActionKey(cur)&&k!==rankedActionKey(data))return;}
 rankedUI.pendingSnapshot=data;}
function rankedSyncClock(data){const t=Number(data?.match?.serverNow);if(Number.isFinite(t)&&t>0){const skew=t-Date.now(); rankedUI.clockSkew=Number.isFinite(rankedUI.clockSkew)?Math.round(rankedUI.clockSkew*.7+skew*.3):skew;}}
function rankedPollAtExchange(){clearTimeout(rankedUI.exchangeTimer);rankedUI.exchangeTimer=null;const m=(rankedUI.pendingSnapshot||rankedUI.data)?.match,at=Number(m?.battle?.sim?.pending?.at);if(m?.status!=='active'||!Number.isFinite(at)||at<=0)return;
 const wait=Math.max(250,Math.min(16000,at-(Date.now()+(rankedUI.clockSkew||0))+300));rankedUI.exchangeTimer=setTimeout(()=>{rankedUI.exchangeTimer=null;if(document.hidden||view!=='combat'||storyMode!=='ranked')return;rankedUI.nextPollAt=0;void loadRanked();},wait);}
function rankedTeamHTML(){const team=storyAvailableTeam();return '<div class="ranked-squad">'+[0,1,2].map(i=>{const c=team[i];return c?'<button class="card-open collectible-card portrait-card anime-card-frame shiny-v ranked-squad-card" data-card="'+c.id+'" data-tilt aria-label="Voir '+escapeHTML(c.name)+'">'+cardFrontHTML(c)+'</button>':'<button class="ranked-empty-slot" data-combat-mode="squad" aria-label="Compléter la Squad">＋<small>Choisir une carte</small></button>';}).join('')+'</div>';}
function rankedLobbyHTML(){const data=rankedUI.data,p=data?.profile||{elo:0,wins:0,losses:0,draws:0},r=rankedRank(p.elo),queued=!!data?.queue,active=data?.match?.status==='active',ready=storyAvailableTeam().length===3,live=cloudIsLive()||globalThis.yuroRankedPreview===true,waiting=queued?Math.max(0,Math.floor((Date.now()-Date.parse(data.queue.joinedAt))/1000)):0;
  
 const tierTitle=n=>n.toLowerCase().replace(/(^|[\s'’])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/ D(?=['’])/g,' d').replace(/ De /g,' de '),roman=d=>['I','II','III'][d-1]||'',rankTitle=x=>tierTitle(x.name)+' '+roman(x.division),nextR=r.next===null?null:rankedRank(r.next);
 return '<header class="ranked-profile rk3-hero" style="--rank-color:'+r.color+'"><div class="rk3-emblem">'+rankedBadgeHTML(r)+'</div><div class="rk3-rank"><p class="rk3-label">Ton rang</p><h1>'+rankTitle(r)+'</h1><p class="rk3-elo"><b>'+p.elo+'</b> Elo</p><div class="rk3-progress"><progress max="100" value="'+r.progress+'" aria-label="Progression du rang"></progress><span>'+(nextR===null?'Division la plus haute. Garde ta place.':(r.next-r.elo)+' Elo avant '+rankTitle(nextR))+'</span></div><dl class="rk3-record"><div><dt>Victoires</dt><dd>'+p.wins+'</dd></div><div><dt>Défaites</dt><dd>'+p.losses+'</dd></div><div><dt>Égalités</dt><dd>'+p.draws+'</dd></div></dl></div><div class="rk3-side"><p class="rk3-live"><i aria-hidden="true"></i>Duels en direct contre de vrais joueurs</p><ul class="rk3-rules"><li><b>+20</b><span>Elo par victoire</span></li><li><b>−'+r.loss+'</b><span>Elo par défaite, jamais sous 0</span></li><li><b>120 s</b><span>par tour, techniques spéciales comprises</span></li></ul></div></header>'
 +'<section class="ranked-matchmaking rk3-squad"><div class="rk3-squad-head"><div><h2>'+(active?'Ton combat t’attend':queued?'On cherche ton adversaire':'Ta Squad')+'</h2><p>'+storyAvailableTeam().length+' carte'+(storyAvailableTeam().length>1?'s':'')+' sur 3 prêtes au combat</p></div><button class="btn ghost small" data-combat-mode="squad" '+(queued||active?'disabled':'')+'>Modifier ma Squad</button></div>'+rankedTeamHTML()+(queued?'<div class="ranked-search-state" role="status"><div class="ranked-search-orbit" aria-hidden="true"><span>⚔</span></div><div><b>Recherche d’un vrai joueur</b><p>Aucun bot. La recherche s’élargit peu à peu autour de ton Elo.</p><small data-ranked-queue-clock>'+waiting+' s d’attente</small></div></div>':'')+(active?'<button class="btn primary ranked-search-button" data-ranked-resume>Reprendre mon combat</button>':queued?'<button class="btn ghost ranked-search-button" data-ranked-cancel '+(rankedUI.busy?'disabled':'')+'>Annuler la recherche</button>':'<button class="btn primary ranked-search-button" data-ranked-join '+(!live||!ready||rankedUI.busy||rankedUI.loading||!data?'disabled':'')+'>'+(rankedUI.busy?'Connexion à l’arène…':!live?'Connexion Discord requise':!ready?'Compose une Squad de 3 cartes':'Chercher un adversaire')+'</button>')+'<p class="ranked-search-note">'+(globalThis.yuroRankedPreview===true?'Entraînement local contre des bots : aucun Elo ni récompense en ligne.':!live?'Aperçu local : les vrais combats Ranked sont disponibles sur le site en ligne.':'Sans auto-play ni vitesse ×2. Une déconnexion prolongée ou un abandon compte comme une défaite.')+'</p></section>'
 +'<section class="ranked-ladder"><div class="rk3-ladder-head"><h2>Les rangs</h2><p>21 divisions de 100 Elo, de Givre à Calamité</p></div><div class="ranked-tier-grid">'+rankedRanks.map((tier,i)=>{const cur=r.name===tier.name;return '<article class="'+(cur?'current':'')+'" style="--rank-color:'+tier.color+'">'+rankedBadgeHTML(rankedRank(i*300+(cur?(r.division-1)*100:0)),true)+'<h3>'+tierTitle(tier.name)+'</h3><p>'+i*300+(i===6?' Elo et plus':' à '+(i*300+299)+' Elo')+'</p><small>Défaite −'+tier.loss+' Elo</small>'+(cur?'<em>Tu es ici</em>':'')+'</article>';}).join('')+'</div></section>'
 +'<section class="ranked-history"><div class="ranked-section-title"><h2>Derniers duels classés</h2><button class="btn ghost small" data-ranked-refresh '+(rankedUI.loading?'disabled':'')+'>Actualiser</button></div>'+(data?.history?.length?'<div class="ranked-history-list">'+data.history.map(m=>{const delta=m.eloDelta?.[m.side]||0,draw=m.battle.winner==='draw',win=m.battle.winner===m.side;return '<button data-ranked-history="'+m.id+'" class="'+(win?'won':draw?'draw':'lost')+'"><span>'+(draw?'ÉGALITÉ':win?'VICTOIRE':'DÉFAITE')+'</span><b>'+escapeHTML(m.names[1-m.side])+'</b><small>'+new Date(m.createdAt).toLocaleDateString('fr-FR')+'</small><strong>'+(delta>0?'+':'')+delta+' Elo</strong><i aria-hidden="true">↗</i></button>';}).join('')+'</div>':'<div class="ranked-empty-history">Ton premier combat classé ouvrira ton historique.</div>')+'</section>';}
function rankedResultHTML(d){const draw=d.battle.winner==='draw',win=d.battle.winner===d.side,delta=d.eloDelta?.[d.side]||0,after=rankedRank((d.eloBefore?.[d.side]||0)+delta);return '<section class="story-end-screen '+(win?'won':'lost')+'"><div class="story-end-panel"><span class="ranked-eyebrow">COMBAT CLASSÉ TERMINÉ</span><div class="story-result-trophy">'+storyResultEmblem(win)+'</div><h2>'+(draw?'ÉGALITÉ':win?'VICTOIRE':'DÉFAITE')+'</h2><p>Contre '+escapeHTML(d.names[1-d.side])+'.</p><strong class="ranked-result-elo '+(delta>0?'positive':'')+'">'+(delta>0?'+':'')+delta+' <small>ELO</small></strong><p>'+after.label+' · '+after.elo+' Elo</p><button class="btn primary" data-ranked-back>Retour à l’arène →</button></div></section>';}
function renderRanked(){if(view!=='combat'||storyMode!=='ranked')return; if(rankedUI.data?.match?.status==='active'&&!rankedUI.historyId)rankedUI.showLobby=false;const d=rankedCurrent(),show=d&&!rankedUI.showLobby;const paintKey=JSON.stringify([show,rankedUI.tab,d?.id,d?.revision,d?.status,d?.battle?.turn,d?.deadline,rankedUI.active,rankedUI.target,rankedUI.animating,rankedUI.animationSide,rankedUI.error,rankedUI.busy, (rankedUI.data?.queue||rankedUI.data?.match?.status==='active')?false:rankedUI.loading,show?null:rankedUI.data?.profile,show?null:rankedUI.data?.queue?.joinedAt||null,show?null:rankedUI.data?.history?.map(m=>[m.id,m.revision,m.status,m.eloDelta]),show?null:(typeof state!=='undefined'?state.story?.assist??null:null),show?null:storyAvailableTeam().map(c=>[c.id,c.name,c.image,c.rarity,c.combatStats,typeof cardStarCount==='function'?cardStarCount(c):0]),storyMode]);const paintRoot=document.querySelector('.ranked-page');if(paintRoot&&paintRoot===rankedUI.paintRoot&&paintKey===rankedUI.paintKey){updateRankedClocks();return;}let content='';if(show){content='<div id="rankedBattleRoot" class="ranked-battle-root"><header class="ranked-live-heading"><span class="ranked-eyebrow">RANKED · COMBAT EN DIRECT</span><b>'+escapeHTML(d.names[d.side])+' <em>VS</em> '+escapeHTML(d.names[1-d.side])+'</b><span>'+(globalThis.yuroRankedPreview===true?'ENTRAÎNEMENT · BOT LOCAL':'+20 Elo à la victoire')+'</span></header>'+duelBattleHTML(d,rankedUI).replaceAll('data-duel-','data-ranked-').replace('<button class="btn ghost small" data-ranked-back>← Quitter le combat</button>',d.status==='active'&&!rankedUI.historyId?'<button class="btn ghost small ranked-surrender-top" data-ranked-surrender>Abandonner</button>':'<button class="btn ghost small" data-ranked-back>← Retour à l’arène</button>')+'</div>';}else content=rankedLobbyHTML();const html='<section class="combat-page ranked-page">'+infinityNavHTML()+(rankedUI.error?'<p class="ranked-error" role="status">'+escapeHTML(rankedUI.error)+'</p>':'')+content+'</section>';if(html!==rankedUI.signature||rankedUI.boundBusy!==rankedUI.busy||!document.querySelector('.ranked-page')){rankedUI.signature=html;rankedUI.boundBusy=rankedUI.busy;$('viewRoot').innerHTML=html;if(show){const root=$('rankedBattleRoot');duelBindBattle(root,d,rankedUI,'ranked');root.querySelector('[data-ranked-action="timeout"]')?.remove();}}rankedUI.paintKey=paintKey;rankedUI.paintRoot=document.querySelector('.ranked-page');if(!rankedUI.data&&!rankedUI.loading&&!rankedUI.error)loadRanked();updateRankedClocks();}
function updateRankedClocks(){const d=rankedCurrent(),clock=document.querySelector('[data-ranked-clock]');if(clock&&d?.status==='active'){const seconds=Math.max(0,Math.ceil((Date.parse(d.deadline)-Date.now()-(rankedUI.clockSkew||0))/1000));clock.textContent=(d.battle.sim?(typeof duelSimCanPick==='function'&&duelSimCanPick(d)?'À toi de choisir':d.battle.sim.pending?'Échange en cours':'En attente de l’adversaire'):d.battle.turn===d.side?'Ton tour':'Tour adverse')+' · '+seconds+' s restantes';}const q=document.querySelector('[data-ranked-queue-clock]');if(q&&rankedUI.data?.queue)q.textContent=Math.max(0,Math.floor((Date.now()-Date.parse(rankedUI.data.queue.joinedAt))/1000))+' s d’attente'; const sc=document.querySelector('[data-ranked-queue-scope]');if(sc&&rankedUI.data?.queue&&typeof globalThis.rankedQueueScopeHTML==='function'){const html=globalThis.rankedQueueScopeHTML(rankedUI.data,Math.max(0,Math.floor((Date.now()-Date.parse(rankedUI.data.queue.joinedAt))/1000)));if(sc.dataset.scope!==html){sc.dataset.scope=html;sc.innerHTML=html;}}}
async function rankedSend(action){if(rankedUI.busy||rankedUI.animating&&action!=='abandon')return;if(action==='abandon')rankedFinishVisual();rankedUI.readVersion++;rankedUI.busy=true;rankedUI.error='';renderRanked();try{
 if(!cloudIsLive())throw Error('Connecte-toi au site en ligne pour jouer en Ranked.');let extra={};
 if(action==='join'){if(state.story.battle&&!state.story.battle.result||infinityUI.data?.me?.battle&&!infinityUI.data.me.battle.result)throw Error('Termine ton combat actuel avant de chercher un adversaire.');await flushCloudSave();if(cloudSaveState.blocked||cloudSaveState.error||!cloudSaveState.configured)throw Error('Synchronise ta sauvegarde avant de jouer.');extra.team=duelSquad();rankedUI.historyId=null;}
 else if(action!=='cancel'){const d=rankedCurrent();extra={id:d?.id,revision:d?.revision,active:rankedUI.active,target:rankedUI.target}; if(Number.isInteger(rankedUI.assistTarget))extra.assist=rankedUI.assistTarget; if(action==='skill'&&[0,1,2].includes(window.tojiPvpPick))extra.weapon=window.tojiPvpPick;window.tojiPvpPick=undefined;}
 {const resp=await rankedRequest({action,...extra});rankedSyncClock(resp);applyRankedSnapshot(resp);}
 }catch(e){rankedUI.error=e.message;if(e.code==='conflict'){try{applyRankedSnapshot(await rankedRequest());rankedUI.error='';}catch{rankedUI.error='Reconnexion au combat…';}}}finally{rankedUI.busy=false;rankedUI.nextPollAt=0;rankedPollAtExchange();renderRanked();}}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const b=event.target.closest('button');if(!b||b.disabled)return;if(b.hasAttribute('data-ranked-join'))rankedSend('join');else if(b.hasAttribute('data-ranked-cancel'))rankedSend('cancel');else if(b.hasAttribute('data-ranked-refresh'))loadRanked();else if(b.hasAttribute('data-ranked-resume')){rankedUI.showLobby=false;rankedUI.historyId=null;renderRanked();}else if(b.dataset.rankedHistory){rankedUI.historyId=b.dataset.rankedHistory;rankedUI.showLobby=false;renderRanked();}else if(b.hasAttribute('data-ranked-back')){if(rankedUI.data?.match?.status==='active'&&!rankedUI.historyId){rankedConfirmAbandon();return;}rankedUI.showLobby=true;rankedUI.historyId=null;rankedFinishVisual();renderRanked();}else if(b.hasAttribute('data-ranked-unit')){rankedUI.active=Number(b.dataset.rankedUnit);renderRanked();}else if(b.hasAttribute('data-ranked-target')){rankedUI.target=Number(b.dataset.rankedTarget);renderRanked();}else if(b.hasAttribute('data-ranked-surrender')){rankedConfirmAbandon();}else if(b.dataset.rankedAction)rankedSend(b.dataset.rankedAction);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{if(view!=='combat'||storyMode!=='ranked')return;const b=event.target.closest('button,[data-view]');if(!b)return;const mode=b.dataset.combatMode||b.dataset.sidebarCombat;const leaving=mode&&mode!=='ranked'||b.dataset.view&&b.dataset.view!=='combat'&&b.dataset.view!=='ranked';if(!leaving)return; if(rankedUI.data?.match?.status==='active'){event.preventDefault();event.stopImmediatePropagation();return;}if(rankedUI.data?.queue&&cloudIsLive())fetch('/api/ranked',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'cancel'}),keepalive:true}).then(()=>{rankedUI.data.queue=null;}).catch(()=>{});if(rankedUI.animating){rankedUI.animating=false;clearTimeout(rankedUI.animationTimer);storyAnimating=false;storyImpact=null;}},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked.js");}
if(!globalThis.__yuroSkip)try{setInterval(()=>{if(rankedUI.animating&&rankedUI.animationDeadline&&Date.now()>rankedUI.animationDeadline+1000)rankedFinishVisual();updateRankedClocks();if(!document.hidden&&view==='combat'&&storyMode==='ranked'&&Date.now()>=rankedUI.nextPollAt)loadRanked();},2000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked.js");}
if(!globalThis.__yuroSkip)try{try{if(location.hash==='#combat'&&sessionStorage.getItem('yuro-combat-mode')==='ranked'){storyMode='ranked';renderCombat();}}catch{}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked.js");}
function rankedConfirmAbandon(){if(rankedUI.data?.match?.status==='active'&&!rankedUI.busy){rankedSend('abandon');}}
function rankedConfirmAbandonDialog(){let d=document.getElementById('rankedAbandonDialog');if(!d){d=document.createElement('dialog');d.id='rankedAbandonDialog';d.className='ranked-confirm-dialog';d.setAttribute('aria-labelledby','rankedAbandonTitle');d.addEventListener('close',()=>{if(d.returnValue==='abandon')rankedSend('abandon');});document.body.append(d);}
  
 const m=rankedUI.data?.match,foe=m?.names?.[1-m.side]||'ton adversaire',loss=typeof rankedRank==='function'?rankedRank(Number(rankedUI.data?.profile?.elo)||0).loss:0;
 d.innerHTML='<form method="dialog"><span class="ranked-eyebrow">COMBAT CLASSÉ</span><h2 id="rankedAbandonTitle">Abandonner le combat ?</h2><p>Un combat classé ne se met pas en pause. Si tu abandonnes, le match s’arrête tout de suite : victoire pour <b>'+escapeHTML(foe)+'</b>, défaite pour toi'+(loss?' (−'+loss+' Elo)':'')+'.</p><div><button class="btn ghost" value="cancel" autofocus>Continuer le combat</button><button class="btn primary" value="abandon">Abandonner</button></div></form>';d.returnValue='cancel';d.showModal();}
function rankedResumeSync(){if(document.hidden||view!=='combat'||storyMode!=='ranked')return;if(rankedUI.animating&&Date.now()>rankedUI.animationDeadline)rankedFinishVisual();rankedUI.nextPollAt=0;void loadRanked();}
if(!globalThis.__yuroSkip)try{document.addEventListener('visibilitychange',rankedResumeSync);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked.js");}
if(!globalThis.__yuroSkip)try{window.addEventListener('focus',rankedResumeSync);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked.js");}
if(!globalThis.__yuroSkip)try{window.addEventListener('online',rankedResumeSync);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked.js");}
/* ranked-leaderboard.js */
globalThis.__yuroSkip=0;
const rankedStandingsUI={data:null,loading:false,error:'',loadedAt:0};
if(!globalThis.__yuroSkip)try{rankedUI.tab='arena';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-leaderboard.js");}
function rankedPageTabsHTML(){return '<nav class="ranked-page-tabs" aria-label="Espace Ranked"><button data-ranked-tab="arena" aria-pressed="'+(rankedUI.tab==='arena')+'"><span aria-hidden="true">⚔</span> L’arène</button><button data-ranked-tab="leaderboard" aria-pressed="'+(rankedUI.tab==='leaderboard')+'" '+(rankedUI.data?.match?.status==='active'?'disabled':'')+'><span aria-hidden="true">♛</span> Classement <small>TOP 50</small></button></nav>';}
function rankedAvatarHTML(p){let avatar=typeof p.avatar==='string'&&/^\/api\/avatar\?p=[a-f0-9-]{36}$/i.test(p.avatar)?p.avatar:'';if(typeof p.avatar==='string'&&p.avatar.length<=300000&&/^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(p.avatar))avatar=p.avatar;if(!avatar)try{const u=new URL(p.avatar);if(u.protocol==='https:'&&!u.username&&!u.password)avatar=u.href;}catch{}const h='<span class="ranked-avatar"><b aria-hidden="true">'+escapeHTML(Array.from(String(p.name||'J').trim())[0]||'J')+'</b>'+(avatar?'<img src="'+escapeHTML(avatar)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'')+'</span>';return typeof yuroFramed==='function'?yuroFramed(h,p.frame):h;}
function rankedStandingRowHTML(p){const r=rankedRank(p.elo),games=p.wins+p.losses+p.draws,rate=games?Math.round(p.wins/games*100):0;return '<article class="ranked-standing-row '+(p.mine?'is-me':'')+(p.pid&&!p.mine?' is-link':'')+'"'+(p.pid&&!p.mine?' data-lb-player="'+escapeHTML(p.pid)+'" role="button" tabindex="0"':'')+'><span class="standing-position">'+String(p.position).padStart(2,'0')+'</span><div class="standing-player">'+rankedAvatarHTML(p)+'<b>'+escapeHTML(p.name)+(p.mine?'<em>TOI</em>':'')+'</b></div><div class="standing-rank">'+rankedBadgeHTML(r,true)+'<span>'+r.label+'</span></div><strong>'+p.elo.toLocaleString('fr-FR')+' <small>ELO</small></strong><div class="standing-record"><b>'+p.wins+' V</b><small>'+rate+' % de victoires</small></div></article>';}
function rankedStandingsHTML(){const s=rankedStandingsUI,d=s.data,players=d?.players||[],podium=[players[1],players[0],players[2]].filter(Boolean);return '<section class="ranked-standings"><header class="ranked-standings-hero"><div><span class="ranked-eyebrow">LE SOMMET DE L’ARÈNE</span><h1>Les places se gagnent.<br><em>La gloire se partage.</em></h1><p>Les meilleurs joueurs de YURO, classés par Elo. Chaque victoire écrit la suite du classement.</p></div><div class="ranked-standings-count"><strong>'+(d?d.total.toLocaleString('fr-FR'):'—')+'</strong><span>joueurs classés</span></div></header><div class="ranked-standings-toolbar"><span><i aria-hidden="true"></i> CLASSEMENT GLOBAL · TOP 50</span><button class="btn ghost small" data-ranked-board-refresh '+(s.loading?'disabled':'')+'>'+(s.loading?'Actualisation…':'↻ Actualiser')+'</button></div>'+(s.error?'<p class="ranked-error" role="status">'+escapeHTML(s.error)+'</p>':'')+(players.length?'<div class="ranked-podium">'+podium.map(p=>{const r=rankedRank(p.elo);return '<article class="ranked-podium-player place-'+p.position+' '+(p.mine?'is-me':'')+(p.pid&&!p.mine?' is-link':'')+'"'+(p.pid&&!p.mine?' data-lb-player="'+escapeHTML(p.pid)+'" role="button" tabindex="0"':'')+'><span class="ranked-podium-position">'+(p.position===1?'♛ PREMIÈRE PLACE':'TOP '+p.position)+'</span><div class="ranked-podium-avatar">'+rankedAvatarHTML(p)+rankedBadgeHTML(r,true)+'</div><h2>'+escapeHTML(p.name)+(p.mine?'<small>TOI</small>':'')+'</h2><span class="ranked-podium-rank" style="color:'+r.color+'">'+r.label+'</span><strong>'+p.elo.toLocaleString('fr-FR')+' <small>ELO</small></strong><div><span>'+p.wins+' victoires</span><span>'+Math.round(p.wins/Math.max(1,p.wins+p.losses+p.draws)*100)+' % de réussite</span></div></article>';}).join('')+'</div>':'<div class="ranked-board-empty" role="status"><div class="ranked-board-empty-emblem">'+rankedBadgeHTML(rankedRank(1800))+'</div><span class="ranked-eyebrow">LE SOMMET T’ATTEND</span><h2>'+(s.loading?'Chargement des champions…':'Le premier nom peut être le tien.')+'</h2><p>Termine un combat Ranked pour entrer dans le classement.</p><button class="btn primary" data-ranked-tab="arena">Entrer dans l’arène →</button></div>')+(d?.me?'<section class="ranked-my-standing"><header><span class="ranked-eyebrow">TA PLACE DANS L’ARÈNE</span><span>'+(d.me.position<=50?'Tu fais partie du top 50.':'Le top 50 n’est plus très loin.')+'</span></header>'+rankedStandingRowHTML(d.me)+'</section>':'')+(players.length?'<section class="ranked-standings-table" aria-label="Classement Elo"><header><span>PLACE</span><span>JOUEUR</span><span>RANG</span><span>ELO</span><span>VICTOIRES</span></header>'+players.map(rankedStandingRowHTML).join('')+'</section>':'')+'<p class="ranked-standings-note">Seuls les joueurs ayant terminé au moins un match apparaissent. Tri par Elo, puis par victoires. Les statistiques sont validées par le serveur.</p>'+(d?.preview?'<p class="ranked-error">Aperçu local : les vrais classements seront chargés sur le site en ligne.</p>':'')+'</section>';}
async function loadRankedStandings(force=false){const s=rankedStandingsUI;if(s.loading||!force&&s.data&&Date.now()-s.loadedAt<15000)return;s.loading=true;s.error='';if(!cloudIsLive()){s.data={preview:true,total:0,players:[],me:null};s.loadedAt=Date.now();s.loading=false;if(view==='combat'&&storyMode==='ranked')renderRanked();return;}try{const r=await fetch('/api/ranked?leaderboard=1',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(15000)}),d=await r.json();if(!r.ok)throw Error(d.error||'Classement indisponible.');s.data=d;s.loadedAt=Date.now();}catch(e){s.error=e.message;s.loadedAt=Date.now();}finally{s.loading=false;if(view==='combat'&&storyMode==='ranked'&&rankedUI.tab==='leaderboard')renderRanked();}}
function rankedPatchHTML(root,prevHTML,nextHTML){try{const a=document.createElement('template'),b=document.createElement('template');a.innerHTML=prevHTML;b.innerHTML=nextHTML;
 const walk=(live,p,n)=>{if(p.isEqualNode(n))return true;if(p.nodeType!==n.nodeType||p.nodeName!==n.nodeName)return false;
  if(p.nodeType===3){if(live.nodeType!==3)return false;if(live.data!==n.data)live.data=n.data;return true;}
  if(p.nodeType!==1||live.nodeType!==1||live.nodeName!==p.nodeName)return false;
  for(const at of p.attributes)if(!n.hasAttribute(at.name)&&!(at.name==='open'&&p.nodeName==='DETAILS'))live.removeAttribute(at.name);
  for(const at of n.attributes)if(p.getAttribute(at.name)!==at.value&&!(at.name==='open'&&p.nodeName==='DETAILS'))live.setAttribute(at.name,at.value);
  return kids(live,p,n);};
 
 const key=x=>x.nodeType===1?x.nodeName+'.'+(x.classList[0]||''):x.nodeName;
 const kids=(live,p,n)=>{const pc=[...p.childNodes],nc=[...n.childNodes],lc=[...live.childNodes],map=[];let j=0;
  for(const c of pc){while(j<lc.length&&key(lc[j])!==key(c))j++;if(j>=lc.length)return false;map.push(lc[j++]);}
  if(pc.length!==nc.length){if(lc.length!==pc.length)return false;live.replaceChildren(...nc.map(x=>x.cloneNode(true)));return true;}
  for(let i=0;i<pc.length;i++){if(pc[i].isEqualNode(nc[i]))continue;if(!walk(map[i],pc[i],nc[i]))live.replaceChild(nc[i].cloneNode(true),map[i]);}
  return true;};
 return kids(root,a.content,b.content);}catch{return false;}}
const renderRankedBeforeStandings=renderRanked;
if(!globalThis.__yuroSkip)try{renderRanked=function(){if(view!=='combat'||storyMode!=='ranked')return;if(rankedUI.tab==='leaderboard'){const html='<section class="combat-page ranked-page">'+rankedPageTabsHTML()+rankedStandingsHTML()+'</section>';if(rankedUI.signature!==html||!document.querySelector('.ranked-page')){const prev=rankedUI.signature;rankedUI.signature=html;if(!(prev&&document.querySelector('#viewRoot>.ranked-page')&&rankedPatchHTML($('viewRoot'),prev,html)))$('viewRoot').innerHTML=html;}if(!rankedStandingsUI.data&&!rankedStandingsUI.loading&&!rankedStandingsUI.error)loadRankedStandings();}else{renderRankedBeforeStandings();const page=document.querySelector('.ranked-page');if(page&&!page.querySelector('.ranked-page-tabs'))page.insertAdjacentHTML('afterbegin',rankedPageTabsHTML());}};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-leaderboard.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',event=>{const b=event.target.closest('[data-ranked-tab],[data-ranked-board-refresh]');if(!b||b.disabled)return;if(b.dataset.rankedTab){rankedUI.tab=b.dataset.rankedTab==='leaderboard'?'leaderboard':'arena';rankedUI.signature='';renderRanked();if(rankedUI.tab==='leaderboard')loadRankedStandings();}else loadRankedStandings(true);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-leaderboard.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('error',event=>{if(event.target.matches?.('.ranked-avatar img'))event.target.hidden=true;},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-leaderboard.js");}
if(!globalThis.__yuroSkip)try{setInterval(()=>{if(!document.hidden&&view==='combat'&&storyMode==='ranked'&&rankedUI.tab==='leaderboard'&&Date.now()-rankedStandingsUI.loadedAt>=15000)loadRankedStandings();},5000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-leaderboard.js");}
if(!globalThis.__yuroSkip)try{if(view==='combat'&&storyMode==='ranked')renderRanked();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-leaderboard.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const a=e.target.closest?.('.ranked-standing-row[data-lb-player],.ranked-podium-player[data-lb-player]');if(a&&typeof openSharedPlayerProfile==='function')openSharedPlayerProfile(a.dataset.lbPlayer);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-leaderboard.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const a=e.target.closest?.('.ranked-standing-row[data-lb-player],.ranked-podium-player[data-lb-player]');if(a&&typeof openSharedPlayerProfile==='function'){e.preventDefault();openSharedPlayerProfile(a.dataset.lbPlayer);}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-leaderboard.js");}
/* nav-tweaks.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 const panel=document.getElementById('headerExtrasPanel'),friends=panel?.querySelector('[data-view="friends"]');
 if(panel&&!panel.querySelector('[data-view="ranking"]')){const b=document.createElement('button');b.type='button';b.className=friends?.className||'header-community-button';b.dataset.view='ranking';b.dataset.extrasDescription='Les meilleurs collectionneurs';b.dataset.extrasIcon='♛';b.textContent='♛ Classement';friends?friends.after(b):panel.prepend(b);}
 for(const sel of ['.primary-nav [data-view="ranking"]','#sidebarRankingModes','.primary-nav [data-view="profile"]'])document.querySelectorAll(sel).forEach(el=>el.remove());
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"nav-tweaks.js");}
if(!globalThis.__yuroSkip)try{{const combat=document.querySelector('.primary-nav [data-view="combat"]'),menu=document.getElementById('sidebarCombatModes');if(combat&&menu)combat.after(menu);}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"nav-tweaks.js");}
if(!globalThis.__yuroSkip)try{{const panel=document.getElementById('headerExtrasPanel');if(panel){let guide=panel.querySelector('[data-tutorial-resume]');if(!guide){guide=document.createElement('button');guide.type='button';guide.dataset.tutorialResume='';guide.textContent='Guide de départ';}guide.classList.add('header-community-button');guide.dataset.extrasIcon='✦';guide.dataset.extrasDescription='Reprendre les premiers pas dans YURO';panel.prepend(guide);}}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"nav-tweaks.js");}
if(!globalThis.__yuroSkip)try{{const icons={combat:'<path d="m5 3 6 6-2 2-6-6V3Zm14 0-6 6 2 2 6-6V3ZM8 14l-4 5m3-6 4 4m5-3 4 5m-3-6-4 4M9 11l4 4m2-4-4 4"/>',event:'<rect x="4" y="6" width="16" height="15" rx="3"/><path d="M8 3v6m8-6v6M4 11h16m-8 3 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>'};for(const [name,paths] of Object.entries(icons)){const icon=document.querySelector(name==='combat'?'.primary-nav [data-view="combat"] .nav-icon':'.primary-nav .creator-event-nav .nav-icon');if(icon)icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths+'</svg>';}}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"nav-tweaks.js");}
/* halloween-retired.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 document.querySelectorAll('[data-event-nav],#sidebarEventModes,.event-tabs').forEach(n=>n.remove());
 halloweenAutoReplayEnabled=false;clearTimeout(halloweenAutoReplayTimer);
 if(state.story.battle?.mode==='event'){state.halloween.suspendedBattle=state.story.battle;state.story.battle=null;resetStoryPlayback();save();}
 state.halloween.settings.enabled=false;
 halloweenCanStart=()=>false;
 startHalloweenBattle=()=>{notify('L’événement Halloween est terminé.');return false;};
 renderHalloween=function(){switchView('boosters',{scroll:false});};
 renderHalloweenCombat=function(){storyMode='story';try{sessionStorage.setItem('yuro-combat-mode','story');}catch{}renderCombat();};
 const previousOpenPack=openPack;openPack=function(payment,quantity,packId,...rest){if(payment==='candy'||packId==='halloween'){notify('L’événement Halloween est terminé.');return;}return previousOpenPack.call(this,payment,quantity,packId,...rest);};
 if(typeof yuroUpdateEntries!=='undefined'){yuroUpdateEntries.splice(0,yuroUpdateEntries.length,{version:'2.0',title:'L’ÈRE DU PRESTIGE'});}
 if(view==='halloween')renderHalloween();else if(view==='combat'&&storyMode==='event')renderHalloweenCombat();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"halloween-retired.js");}
/* legal-i18n.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
const form=(t)=>'<form data-sf-report><input name="contact" maxlength="200" placeholder="'+t.contact+'"><textarea name="body" maxlength="1500" rows="4" required minlength="10" placeholder="'+t.body+'"></textarea><p class="sf-error" role="alert"></p><footer><span class="sf-muted">'+t.hint+'</span><button type="submit" class="sf-btn primary">'+t.send+'</button></footer></form>';
const s=(id,title,body)=>({id,title,body});
globalThis.yuroLegalI18n={
en:{
 ui:{updated:'Updated on November 1, 2026',chapter:'Chapter',brief:'In short',toc:'Contents',end:'End of chapter · YURO, unofficial fan project',side:'YURO · unofficial fan project',heading:'Legal<br>information',note:'Translation provided for convenience: only the French version is legally binding.',sent:'✓ Request sent. Thanks, the team will handle it shortly.',fail:'Sending isn’t possible right now.'},
 rights:{title:'Copyright',lead:'YURO is a free, unofficial fan project. The characters and their artwork belong to their creators: here is how we use them and how to request a takedown.',
  brief:[['Fan project','Unofficial, free, no ads and no purchases.'],['Works stay with their authors','We claim no rights over the characters.'],['Fast takedown','A rights holder can request removal of content at any time.']],
  sections:[
   s('statut','A fan project, not an official product','<p>YURO is a card collecting game made by fans, for fans. It is <b>not affiliated with, endorsed or supported</b> by the studios, publishers, authors, broadcasters or rights holders of the works shown, nor by AniList.</p><p>The game is completely <b>free</b>: there are no ads, no subscriptions and no in-app purchases, and the project generates no revenue.</p>'),
   s('oeuvres','Who owns the characters?','<p>The characters, their names, their artwork, series titles and related trademarks <b>belong to their respective rights holders</b> (authors, publishers, animation studios). Their presence in YURO implies no ownership on our part and does not mean those rights holders support the project.</p><p>The cards only serve to showcase and celebrate these characters in a fan setting: each card links to the character’s AniList page so you can discover the original work.</p>'),
   s('yuro','What belongs to YURO','<p>The YURO name and logo, the site’s code, layout, game rules, original texts, animations and visual effects created for the game are the property of the YURO project. Please do not reproduce them for another service without permission.</p>'),
   s('valeur','Nothing is sold','<p>Ki, boosters, cards and all in-game items are <b>game elements with no real value</b>. They cannot be bought with money, nor resold or exchanged for money or real goods, on YURO or elsewhere. The market and trades between players use ki only.</p>'),
   s('retrait','Request a takedown','<p>You hold the rights to a character, artwork or other content in YURO and want it removed? Send a request with the form below. It goes straight to the team.</p><ol class="sf-steps"><li><b>Say which content</b>: character or card name, original series.</li><li><b>Give the reason</b> and, if possible, your connection to the work.</li><li><b>Leave a way to reach you</b> (email, Discord) so we can reply.</li></ol><p>The content is removed <b>as quickly as possible</b>, usually within a few days, and removed cards disappear from boosters.</p>'+form({contact:'Your contact (email, Discord…) so we can reply',body:'Content concerned (character or card name…) and reason for the request',hint:'This form is also used for requests about your personal data.',send:'Send request'}))]},
 terms:{title:'Terms of use',lead:'The rules of the game, explained simply. By playing YURO, you accept these terms: they protect players and keep the game fair.',
  brief:[['Free game','No payments, no game item has real value.'],['No cheating','Bots, scripts, bug exploits and multi-accounting are forbidden.'],['Respect','No insults, harassment or shocking content.']],
  sections:[
   s('service','The service','<p>YURO is a free card collecting game, playable in a browser or the Windows app. It is provided “as is” by a small team of enthusiasts: we do our best, but we cannot guarantee permanent availability or a total absence of bugs.</p><p>Game content (cards, drop rates, balance, events, rewards) <b>may change at any time</b> to improve the experience.</p>'),
   s('compte','Your account','<ul><li>You log in with your <b>Discord</b> account. You are responsible for what is done with your account.</li><li><b>One account per person.</b> Multiple accounts created to stack rewards (free boosters, referrals, quests) are forbidden.</li><li>You must meet the minimum age required by Discord to use its account.</li></ul>'),
   s('jeu','Game items','<ul><li>Ki, boosters, cards and items <b>have no monetary value</b> and remain the property of the game: you have a right to use them within YURO.</li><li>Selling, buying or exchanging them for money or real goods is forbidden, including outside the site.</li><li>We may fix, remove or rebalance game items, especially after a bug or a distribution error.</li></ul>'),
   s('comportement','Expected behavior','<p>The following are forbidden:</p><ul><li>cheating in any form: bots, scripts, macros, request tampering, unauthorized server access;</li><li>deliberately exploiting a bug instead of reporting it;</li><li>abusive, hateful, harassing, discriminatory, sexual or illegal messages, in guild chat, private messages, profiles, names or reviews;</li><li>impersonating another player or the team.</li></ul><p>Found a bug? Report it on Discord: it’s appreciated, and sometimes rewarded.</p>'),
   s('marche','Market, trades and duels','<p>Market sales, trades and duels happen between players, using game items only. A confirmed transaction is in principle final. Scams, forced trades and using secondary accounts to transfer cards are forbidden.</p><p>To prevent duplicate accounts: the market, trades and referrals open once your Discord account is at least 14 days old; trades between accounts used on the same internet connection are refused; a new listing can be bought 30 to 60 seconds after it goes live.</p>'),
   s('sanctions','Sanctions','<p>If these rules are broken, depending on severity, we may: hide or delete content, cancel abnormally obtained gains, remove cards, temporarily suspend or permanently delete an account, <b>without compensation</b>.</p>'),
   s('contenu','What you post','<p>You remain responsible for what you post (name, profile picture, messages, reviews). By posting it, you allow us to display it in the game for as long as necessary. We may hide or delete any content that breaks these rules.</p>'),
   s('responsabilite','Liability','<p>YURO is a fan project provided free of charge. To the extent permitted by law, we are not liable for lost progress, service interruptions or indirect damage related to its use. A copy of your progress is stored on our servers to limit this risk.</p>'),
   s('modifs','Changes and end of service','<p>These terms may be updated; the date of the last update is shown at the top of this page. Continuing to play after an update means you accept the new version. If the project were to stop, we would announce it in advance on Discord.</p>')]},
 privacy:{title:'Privacy',lead:'What data we use, why, where it is stored and how to exercise your rights. Short version: only what the game needs to run, never advertising.',
  brief:[['The bare minimum','Your Discord account, your progress and a connection fingerprint against duplicate accounts.'],['Zero ads','No resale, no ad tracking.'],['Your rights','Access, correction or deletion on request.']],
  sections:[
   s('donnees','Data used','<ul><li><b>Your Discord account</b>: ID, name and picture sent by Discord at login. They are only used to identify you and display your profile. We never receive your password, email address, servers or Discord messages.</li><li><b>Your game data</b>: collection, ki, progress, quests, guild, friends, private and guild messages, trades, sales, duels, reviews and settings.</li><li><b>Technical data</b>: temporary logs (errors, requests) used to fix bugs and protect the server.</li><li><b>Connection fingerprint</b>: a fingerprint of your IP address computed with a secret key (the address itself is never stored). It is pseudonymized data, used only to prevent trades between duplicate accounts, based on our legitimate interest in preventing fraud. It is erased at the latest a few days after 30 days without a connection from that network.</li></ul>'),
   s('pourquoi','Why this data?','<ul><li>Running the game and saving your progress across all your devices.</li><li>Showing your profile, friends, leaderboards and “big pulls” visible to other players.</li><li>Checking game actions on the server to prevent cheating and keep the game fair.</li><li>Preventing trades between duplicate accounts (connection fingerprint, 30 days).</li><li>Answering your requests and handling reports.</li></ul>'),
   s('public','What other players see','<p>Your profile name and picture, level, showcased cards, leaderboard position, best pulls and market listings are visible to other players. Your private messages are only visible to you and your friend; guild messages, to guild members.</p>'),
   s('cookies','Cookies and local storage','<ul><li>A <b>login cookie</b> (session), required to stay logged in.</li><li>If you arrive through a referral link, a cookie stores <b>that link’s code</b> until you log in.</li><li>A copy of your progress and preferences (sound, battle speed…) is kept in your browser for faster loading.</li><li><b>No advertising, tracking or third-party analytics cookies.</b></li></ul>'),
   s('stockage','Where is the data stored?','<p>The site is hosted by <b>Vercel Inc.</b> and game data is stored by <b>Supabase Inc.</b>. These providers may process data outside the European Union, under contractual safeguards provided for by the GDPR. Character artwork comes from AniList.</p>'),
   s('duree','How long?','<p>Your game data is kept as long as your account is active. Technical logs are deleted automatically after a short time, and the connection fingerprint after 30 days without a connection from that network (automatic deletion within a few days). If you request account deletion, your progress and profile are deleted; some items already shared (for example a review or a guild message) may be anonymized rather than deleted.</p>'),
   s('droits','Your rights','<p>Under the GDPR, you can request <b>access</b> to your data, its <b>correction</b> or <b>deletion</b>, or object to its use. Send your request with the form in the “Copyright” tab, stating your Discord name. You can also contact the CNIL (cnil.fr), the French data protection authority, if you believe your rights are not respected.</p><p>Your data is <b>never sold</b> or shared for advertising purposes.</p>')]},
 legal:{title:'Legal notice',lead:'Information about the site’s publisher, its hosts and how to contact us.',
  brief:[['Personal project','Published on a non-professional, free and non-commercial basis.'],['Hosting','Vercel (site) and Supabase (data).'],['Contact','Through the form or the official Discord.']],
  sections:[
   s('editeur','Site publisher','<p><b>YURO</b> (yurocollection.fr) is a card collecting game published on a <b>personal, non-professional</b> basis by a private individual, with no commercial activity. Under French law (LCEN), a non-professional publisher may remain anonymous; their details are provided to the host.</p>'),
   s('hebergement','Hosting','<ul><li><b>Website</b>: Vercel Inc. — vercel.com</li><li><b>Database and backups</b>: Supabase Inc. — supabase.com</li><li><b>Login</b>: Discord Inc. — discord.com (authentication only)</li></ul>'),
   s('contact','Contact us','<ul><li>Through the <b>form</b> in the “Copyright” tab (takedown requests, personal data, reports).</li><li>On the <b>official Discord</b>: discord.gg/yurocollection (support, bugs, suggestions).</li></ul>'),
   s('pi','Intellectual property','<p>Characters and artwork belong to their rights holders (see the “Copyright” tab). The YURO name, logo, code and original creations of the game belong to the YURO project.</p>'),
   s('version','Version','<p>Site version: <b>#VERSION#</b>. This information was last updated on November 1, 2026.</p>')]},
 anilist:{title:'AniList data',lead:'Character sheets (names, series, artwork) come from AniList, a community database about anime and manga.',
  brief:[['Source of the sheets','Names, series and artwork come from AniList.'],['Not affiliated','YURO is not linked to or endorsed by AniList.'],['Go further','Each card links to the character’s AniList page.']],
  sections:[
   s('quoi','What is AniList?','<p><a href="https://anilist.co" target="_blank" rel="noopener noreferrer">AniList</a> is a community site listing anime, manga and their characters. Its information is available through a public API, which YURO uses to build card sheets.</p>'),
   s('utilise','What YURO fetches','<ul><li>The character’s <b>name</b> (and native name when there is one).</li><li>The original <b>series</b> and its popularity, which helps set card rarity.</li><li>The character’s <b>artwork</b>, shown on the card.</li><li>The link to the <b>AniList page</b>, available from each card’s details.</li></ul><p>This information is fetched once and then cached on our servers, so AniList isn’t queried every time a booster is opened.</p>'),
   s('import','How cards are created','<p>To add a series, the team searches for the anime on AniList and picks the characters that become cards. No AniList account login is needed, for the team or for players: only public information is read.</p>'),
   s('affiliation','No affiliation','<p>YURO is an independent project: it is <b>not affiliated with, endorsed or supported</b> by AniList. The data remains that of the AniList community and the artwork belongs to its rights holders.</p>'),
   s('erreur','A mistake on a card?','<p>A misspelled name, a wrong picture or an incorrect series? Report it on Discord or through the form in the “Copyright” tab: we will fix the card. If the error comes from AniList, the community can also fix it directly on their site.</p>')]}},
es:{
 ui:{updated:'Actualizado el 1 de noviembre de 2026',chapter:'Capítulo',brief:'En resumen',toc:'Índice',end:'Fin del capítulo · YURO, proyecto fan no oficial',side:'YURO · proyecto fan no oficial',heading:'Información<br>legal',note:'Traducción ofrecida por comodidad: solo la versión francesa tiene validez legal.',sent:'✓ Solicitud enviada. Gracias, el equipo la tramitará rápidamente.',fail:'No se puede enviar por ahora.'},
 rights:{title:'Derechos de autor',lead:'YURO es un proyecto fan, gratuito y no oficial. Los personajes y sus ilustraciones pertenecen a sus creadores: así es como los usamos y cómo solicitar una retirada.',
  brief:[['Proyecto fan','No oficial, gratuito, sin publicidad ni compras.'],['Las obras son de sus autores','No reclamamos ningún derecho sobre los personajes.'],['Retirada rápida','Un titular de derechos puede pedir la retirada de un contenido en cualquier momento.']],
  sections:[
   s('statut','Un proyecto fan, no un producto oficial','<p>YURO es un juego de colección de cartas creado por fans, para fans. <b>No está afiliado, aprobado ni respaldado</b> por los estudios, editoriales, autores, distribuidores o titulares de derechos de las obras presentadas, ni por AniList.</p><p>El juego es totalmente <b>gratuito</b>: no hay publicidad, ni suscripción, ni compras integradas, y el proyecto no genera ingresos.</p>'),
   s('oeuvres','¿A quién pertenecen los personajes?','<p>Los personajes, sus nombres, sus ilustraciones, los títulos de las series y las marcas asociadas <b>pertenecen a sus respectivos titulares de derechos</b> (autores, editoriales, estudios de animación). Su presencia en YURO no implica ningún derecho de propiedad por nuestra parte ni significa que dichos titulares apoyen el proyecto.</p><p>Las cartas solo sirven para presentar y celebrar a estos personajes en un marco fan: cada carta enlaza con la ficha de AniList del personaje para descubrir la obra original.</p>'),
   s('yuro','Lo que pertenece a YURO','<p>El nombre y el logotipo de YURO, el código de la web, el diseño, las reglas del juego, los textos originales, las animaciones y los efectos visuales creados para el juego son propiedad del proyecto YURO. Por favor, no los reproduzcas para otro servicio sin autorización.</p>'),
   s('valeur','Nada se vende','<p>El ki, los sobres, las cartas y todos los objetos del juego son <b>elementos de juego sin valor real</b>. No se pueden comprar con dinero, ni revender o intercambiar por dinero o bienes reales, en YURO ni en ningún otro sitio. El mercado y los intercambios entre jugadores se hacen únicamente en ki.</p>'),
   s('retrait','Solicitar la retirada de un contenido','<p>¿Eres titular de los derechos de un personaje, una ilustración u otro contenido de YURO y quieres que se retire? Envía una solicitud con el formulario de abajo. Llega directamente al equipo.</p><ol class="sf-steps"><li><b>Indica el contenido</b>: nombre del personaje o de la carta, serie de origen.</li><li><b>Explica el motivo</b> y, si es posible, tu relación con la obra.</li><li><b>Deja un medio de contacto</b> (e-mail, Discord) para que podamos responderte.</li></ol><p>El contenido se retira <b>lo antes posible</b>, normalmente en pocos días, y las cartas retiradas desaparecen de los sobres.</p>'+form({contact:'Tu contacto (e-mail, Discord…) para poder responderte',body:'Contenido afectado (nombre del personaje, de la carta…) y motivo de la solicitud',hint:'Este formulario también sirve para solicitudes sobre tus datos personales.',send:'Enviar la solicitud'}))]},
 terms:{title:'Condiciones de uso',lead:'Las reglas del juego, explicadas de forma sencilla. Al jugar a YURO, aceptas estas condiciones: protegen a los jugadores y el equilibrio del juego.',
  brief:[['Juego gratuito','Sin pagos, ningún elemento del juego tiene valor real.'],['Sin trampas','Bots, scripts, bugs explotados o multicuentas están prohibidos.'],['Respeto','Nada de insultos, acoso ni contenido ofensivo.']],
  sections:[
   s('service','El servicio','<p>YURO es un juego de colección de cartas gratuito, accesible desde un navegador o la aplicación de Windows. Se ofrece «tal cual» por un pequeño equipo de aficionados: hacemos lo que podemos, pero no podemos garantizar una disponibilidad permanente ni la ausencia total de bugs.</p><p>El contenido del juego (cartas, probabilidades, equilibrio, eventos, recompensas) <b>puede cambiar en cualquier momento</b> para mejorar la experiencia.</p>'),
   s('compte','Tu cuenta','<ul><li>La conexión se hace con tu cuenta de <b>Discord</b>. Eres responsable de lo que se haga con tu cuenta.</li><li><b>Una sola cuenta por persona.</b> Están prohibidas las cuentas múltiples creadas para acumular recompensas (sobres gratis, invitaciones, misiones).</li><li>Debes cumplir la edad mínima que exige Discord para usar su cuenta.</li></ul>'),
   s('jeu','Los elementos del juego','<ul><li>El ki, los sobres, las cartas y los objetos <b>no tienen valor monetario</b> y siguen siendo propiedad del juego: tienes un derecho de uso dentro de YURO.</li><li>Está prohibido venderlos, comprarlos o intercambiarlos por dinero o bienes reales, también fuera de la web.</li><li>Podemos corregir, retirar o reequilibrar elementos del juego, sobre todo tras un bug o un error de distribución.</li></ul>'),
   s('comportement','Comportamiento esperado','<p>Está prohibido:</p><ul><li>hacer trampas de cualquier forma: robots, scripts, macros, modificación de peticiones, acceso no autorizado al servidor;</li><li>explotar a propósito un bug en lugar de reportarlo;</li><li>los mensajes injuriosos, de odio, acosadores, discriminatorios, sexuales o ilegales, en el chat del gremio, los mensajes privados, los perfiles, los nombres o las opiniones;</li><li>suplantar la identidad de otro jugador o del equipo.</li></ul><p>¿Has encontrado un bug? Repórtalo en Discord: se agradece, y a veces se recompensa.</p>'),
   s('marche','Mercado, intercambios y duelos','<p>Las ventas en el mercado, los intercambios y los duelos se hacen entre jugadores, solo con elementos del juego. Una transacción validada es en principio definitiva. Están prohibidas las estafas, los intercambios forzados y el uso de cuentas secundarias para transferir cartas.</p><p>Para impedir las cuentas dobles: el mercado, los intercambios y las invitaciones se abren cuando tu cuenta de Discord tiene al menos 14 días; se rechazan los intercambios entre cuentas usadas en la misma conexión a internet; un anuncio nuevo puede comprarse entre 30 y 60 segundos después de publicarse.</p>'),
   s('sanctions','Sanciones','<p>Si no se respetan estas reglas, según la gravedad, podemos: ocultar o eliminar un contenido, anular ganancias obtenidas de forma anormal, retirar cartas, suspender temporalmente o eliminar definitivamente una cuenta, <b>sin compensación</b>.</p>'),
   s('contenu','Lo que publicas','<p>Sigues siendo responsable de lo que publicas (nombre, foto de perfil, mensajes, opiniones). Al publicarlo, nos autorizas a mostrarlo en el juego durante el tiempo necesario. Podemos ocultar o eliminar cualquier contenido contrario a estas reglas.</p>'),
   s('responsabilite','Responsabilidad','<p>YURO es un proyecto fan ofrecido gratuitamente. En los límites que permite la ley, no somos responsables de una pérdida de progreso, una interrupción del servicio o un daño indirecto relacionado con su uso. Se guarda una copia de tu progreso en nuestros servidores para limitar ese riesgo.</p>'),
   s('modifs','Cambios y fin del servicio','<p>Estas condiciones pueden actualizarse; la fecha de la última actualización figura en la parte superior de esta página. Seguir jugando tras una actualización implica aceptar la nueva versión. Si el proyecto tuviera que terminar, lo anunciaríamos con antelación en Discord.</p>')]},
 privacy:{title:'Privacidad',lead:'Qué datos usamos, por qué, dónde se guardan y cómo ejercer tus derechos. Versión corta: solo lo necesario para que funcione el juego, nunca publicidad.',
  brief:[['Lo estrictamente necesario','Tu cuenta de Discord, tu progreso y una huella de conexión contra las cuentas dobles.'],['Cero publicidad','Ninguna reventa, ningún rastreo publicitario.'],['Tus derechos','Acceso, corrección o eliminación con una simple solicitud.']],
  sections:[
   s('donnees','Los datos utilizados','<ul><li><b>Tu cuenta de Discord</b>: identificador, nombre y foto enviados por Discord al conectarte. Solo sirven para identificarte y mostrar tu perfil. No recibimos tu contraseña, tu dirección de e-mail, tus servidores ni tus mensajes de Discord.</li><li><b>Tus datos de juego</b>: colección, ki, progreso, misiones, gremio, amigos, mensajes privados y de gremio, intercambios, ventas, duelos, opiniones y ajustes.</li><li><b>Datos técnicos</b>: registros temporales (errores, peticiones) usados para corregir bugs y proteger el servidor.</li><li><b>Huella de conexión</b>: una huella de tu dirección IP calculada con una clave secreta (la dirección en sí nunca se guarda). Es un dato seudonimizado, usado solo para impedir intercambios entre cuentas dobles, sobre la base de nuestro interés legítimo en prevenir el fraude. Se borra como muy tarde unos días después de 30 días sin conexión desde esa red.</li></ul>'),
   s('pourquoi','¿Por qué estos datos?','<ul><li>Hacer funcionar el juego y guardar tu progreso en todos tus dispositivos.</li><li>Mostrar tu perfil, tus amigos, las clasificaciones y las «grandes tiradas» visibles para otros jugadores.</li><li>Verificar las acciones del juego en el servidor para impedir las trampas y mantener un juego justo.</li><li>Impedir los intercambios entre cuentas dobles (huella de conexión, 30 días).</li><li>Responder a tus solicitudes y tramitar los reportes.</li></ul>'),
   s('public','Lo que ven los demás jugadores','<p>Tu nombre y foto de perfil, tu nivel, las cartas de tu escaparate, tu puesto en las clasificaciones, tus mejores tiradas y tus anuncios en el mercado son visibles para los demás jugadores. Tus mensajes privados solo los veis tú y tu amigo; los mensajes del gremio, sus miembros.</p>'),
   s('cookies','Cookies y almacenamiento local','<ul><li>Una <b>cookie de sesión</b>, imprescindible para seguir conectado.</li><li>Si llegas a través de un enlace de invitación, una cookie guarda <b>el código de ese enlace</b> hasta que te conectes.</li><li>Se guarda en tu navegador una copia de tu progreso y tus preferencias (sonido, velocidad de combate…) para una carga más rápida.</li><li><b>Ninguna cookie de publicidad, rastreo o medición de audiencia de terceros.</b></li></ul>'),
   s('stockage','¿Dónde se guardan los datos?','<p>La web está alojada por <b>Vercel Inc.</b> y los datos del juego los guarda <b>Supabase Inc.</b>. Estos proveedores pueden tratar datos fuera de la Unión Europea, con las garantías contractuales previstas por el RGPD. Las ilustraciones de los personajes proceden de AniList.</p>'),
   s('duree','¿Durante cuánto tiempo?','<p>Tus datos de juego se conservan mientras tu cuenta esté activa. Los registros técnicos se borran automáticamente tras poco tiempo, y la huella de conexión tras 30 días sin conexión desde esa red (borrado automático en unos días). Si pides eliminar tu cuenta, se borran tu progreso y tu perfil; algunos elementos ya compartidos (por ejemplo una opinión o un mensaje de gremio) pueden anonimizarse en lugar de borrarse.</p>'),
   s('droits','Tus derechos','<p>Conforme al RGPD, puedes solicitar el <b>acceso</b> a tus datos, su <b>corrección</b>, su <b>eliminación</b> u oponerte a su uso. Envía tu solicitud con el formulario de la pestaña «Derechos de autor» indicando tu nombre de Discord. También puedes acudir a la CNIL (cnil.fr), la autoridad francesa de protección de datos, si consideras que no se respetan tus derechos.</p><p>Tus datos <b>nunca se venden</b> ni se comparten con fines publicitarios.</p>')]},
 legal:{title:'Aviso legal',lead:'La información sobre el editor de la web, sus proveedores de alojamiento y cómo contactarnos.',
  brief:[['Proyecto personal','Editado a título no profesional, gratuito y no comercial.'],['Alojamiento','Vercel (web) y Supabase (datos).'],['Contacto','Por el formulario o el Discord oficial.']],
  sections:[
   s('editeur','Editor de la web','<p><b>YURO</b> (yurocollection.fr) es un juego de colección de cartas editado a título <b>personal y no profesional</b> por un particular, sin actividad comercial. Según la ley francesa (LCEN), el editor no profesional puede mantener el anonimato; sus datos se comunican al proveedor de alojamiento.</p>'),
   s('hebergement','Alojamiento','<ul><li><b>Web</b>: Vercel Inc. — vercel.com</li><li><b>Base de datos y copias de seguridad</b>: Supabase Inc. — supabase.com</li><li><b>Conexión</b>: Discord Inc. — discord.com (solo autenticación)</li></ul>'),
   s('contact','Contactarnos','<ul><li>Por el <b>formulario</b> de la pestaña «Derechos de autor» (solicitudes de retirada, datos personales, reportes).</li><li>En el <b>Discord oficial</b>: discord.gg/yurocollection (soporte, bugs, sugerencias).</li></ul>'),
   s('pi','Propiedad intelectual','<p>Los personajes y las ilustraciones pertenecen a sus titulares de derechos (ver la pestaña «Derechos de autor»). El nombre YURO, el logotipo, el código y las creaciones originales del juego pertenecen al proyecto YURO.</p>'),
   s('version','Versión','<p>Versión de la web: <b>#VERSION#</b>. Esta información se actualizó el 1 de noviembre de 2026.</p>')]},
 anilist:{title:'Datos de AniList',lead:'Las fichas de los personajes (nombres, series, ilustraciones) proceden de AniList, una base de datos comunitaria sobre anime y manga.',
  brief:[['Fuente de las fichas','Los nombres, series e ilustraciones vienen de AniList.'],['Sin afiliación','YURO no está vinculado ni aprobado por AniList.'],['Ve más allá','Cada carta enlaza con la ficha de AniList del personaje.']],
  sections:[
   s('quoi','¿Qué es AniList?','<p><a href="https://anilist.co" target="_blank" rel="noopener noreferrer">AniList</a> es una web comunitaria que recopila animes, mangas y sus personajes. Su información está disponible mediante una API pública, que YURO usa para crear las fichas de las cartas.</p>'),
   s('utilise','Lo que obtiene YURO','<ul><li>El <b>nombre</b> del personaje (y su nombre original cuando existe).</li><li>La <b>serie</b> de origen y su popularidad, que ayuda a fijar la rareza de las cartas.</li><li>La <b>ilustración</b> del personaje, mostrada en la carta.</li><li>El enlace a la <b>ficha de AniList</b>, accesible desde el detalle de cada carta.</li></ul><p>Esta información se obtiene una vez y luego se guarda en caché en nuestros servidores, para no consultar AniList cada vez que se abre un sobre.</p>'),
   s('import','Cómo se crean las cartas','<p>Para añadir una serie, el equipo busca el anime en AniList y elige los personajes que se convierten en cartas. No hace falta conectarse a ninguna cuenta de AniList, ni el equipo ni los jugadores: solo se lee la información pública.</p>'),
   s('affiliation','Sin afiliación','<p>YURO es un proyecto independiente: <b>no está afiliado, aprobado ni respaldado</b> por AniList. Los datos siguen siendo de la comunidad de AniList y las ilustraciones pertenecen a sus titulares de derechos.</p>'),
   s('erreur','¿Un error en una carta?','<p>¿Un nombre mal escrito, una ilustración equivocada o una serie incorrecta? Repórtalo en Discord o con el formulario de la pestaña «Derechos de autor»: corregiremos la carta. Si el error viene de AniList, la comunidad también puede corregirlo directamente en su web.</p>')]}},
de:{
 ui:{updated:'Aktualisiert am 1. November 2026',chapter:'Kapitel',brief:'Kurz gesagt',toc:'Inhalt',end:'Ende des Kapitels · YURO, inoffizielles Fanprojekt',side:'YURO · inoffizielles Fanprojekt',heading:'Rechtliche<br>Hinweise',note:'Übersetzung zur Information: rechtlich verbindlich ist nur die französische Fassung.',sent:'✓ Anfrage gesendet. Danke, das Team kümmert sich schnell darum.',fail:'Senden ist gerade nicht möglich.'},
 rights:{title:'Urheberrecht',lead:'YURO ist ein kostenloses, inoffizielles Fanprojekt. Die Figuren und ihre Illustrationen gehören ihren Schöpfern: so nutzen wir sie und so beantragst du eine Entfernung.',
  brief:[['Fanprojekt','Inoffiziell, kostenlos, ohne Werbung und Käufe.'],['Die Werke gehören ihren Urhebern','Wir beanspruchen keine Rechte an den Figuren.'],['Schnelle Entfernung','Ein Rechteinhaber kann jederzeit die Entfernung eines Inhalts verlangen.']],
  sections:[
   s('statut','Ein Fanprojekt, kein offizielles Produkt','<p>YURO ist ein Sammelkartenspiel von Fans für Fans. Es ist <b>weder verbunden mit noch genehmigt oder unterstützt</b> von den Studios, Verlagen, Autoren, Sendern oder Rechteinhabern der gezeigten Werke, noch von AniList.</p><p>Das Spiel ist komplett <b>kostenlos</b>: keine Werbung, kein Abo, keine In-App-Käufe, und das Projekt erzielt keine Einnahmen.</p>'),
   s('oeuvres','Wem gehören die Figuren?','<p>Die Figuren, ihre Namen, ihre Illustrationen, die Serientitel und die zugehörigen Marken <b>gehören ihren jeweiligen Rechteinhabern</b> (Autoren, Verlage, Animationsstudios). Ihre Präsenz in YURO bedeutet kein Eigentumsrecht unsererseits und auch nicht, dass diese Rechteinhaber das Projekt unterstützen.</p><p>Die Karten dienen nur dazu, diese Figuren im Rahmen eines Fanprojekts vorzustellen und zu feiern: jede Karte verlinkt auf die AniList-Seite der Figur, um das Originalwerk zu entdecken.</p>'),
   s('yuro','Was YURO gehört','<p>Der Name und das Logo von YURO, der Code der Seite, das Layout, die Spielregeln, die Originaltexte, Animationen und visuellen Effekte des Spiels sind Eigentum des Projekts YURO. Bitte vervielfältige sie nicht ohne Erlaubnis für einen anderen Dienst.</p>'),
   s('valeur','Nichts wird verkauft','<p>Ki, Booster, Karten und alle Spielgegenstände sind <b>Spielelemente ohne realen Wert</b>. Sie können nicht mit Geld gekauft und auch nicht gegen Geld oder reale Güter verkauft oder getauscht werden, weder auf YURO noch anderswo. Markt und Tausch zwischen Spielern laufen ausschließlich über Ki.</p>'),
   s('retrait','Entfernung eines Inhalts beantragen','<p>Du hältst die Rechte an einer Figur, einer Illustration oder einem anderen Inhalt in YURO und möchtest die Entfernung? Sende eine Anfrage über das Formular unten. Sie geht direkt an das Team.</p><ol class="sf-steps"><li><b>Nenne den Inhalt</b>: Name der Figur oder Karte, Ursprungsserie.</li><li><b>Gib den Grund an</b> und, wenn möglich, deine Verbindung zum Werk.</li><li><b>Hinterlasse eine Kontaktmöglichkeit</b> (E-Mail, Discord), damit wir dir antworten können.</li></ol><p>Der Inhalt wird <b>so schnell wie möglich</b> entfernt, meist innerhalb weniger Tage, und entfernte Karten verschwinden aus den Boostern.</p>'+form({contact:'Dein Kontakt (E-Mail, Discord…), damit wir dir antworten können',body:'Betroffener Inhalt (Name der Figur, der Karte…) und Grund der Anfrage',hint:'Dieses Formular dient auch für Anfragen zu deinen personenbezogenen Daten.',send:'Anfrage senden'}))]},
 terms:{title:'Nutzungsbedingungen',lead:'Die Spielregeln, einfach erklärt. Wer YURO spielt, akzeptiert diese Bedingungen: sie schützen die Spieler und das Gleichgewicht des Spiels.',
  brief:[['Kostenloses Spiel','Keine Zahlungen, kein Spielelement hat realen Wert.'],['Kein Schummeln','Bots, Skripte, ausgenutzte Bugs und Mehrfachkonten sind verboten.'],['Respekt','Keine Beleidigungen, Belästigung oder schockierenden Inhalte.']],
  sections:[
   s('service','Der Dienst','<p>YURO ist ein kostenloses Sammelkartenspiel, spielbar im Browser oder in der Windows-App. Es wird „wie besehen“ von einem kleinen Team von Enthusiasten angeboten: wir geben unser Bestes, können aber keine ständige Verfügbarkeit und keine völlige Fehlerfreiheit garantieren.</p><p>Spielinhalte (Karten, Ziehungsraten, Balancing, Events, Belohnungen) <b>können sich jederzeit ändern</b>, um das Erlebnis zu verbessern.</p>'),
   s('compte','Dein Konto','<ul><li>Die Anmeldung erfolgt mit deinem <b>Discord</b>-Konto. Du bist verantwortlich für alles, was mit deinem Konto geschieht.</li><li><b>Ein Konto pro Person.</b> Mehrfachkonten, um Belohnungen zu sammeln (Gratis-Booster, Empfehlungen, Quests), sind verboten.</li><li>Du musst das von Discord verlangte Mindestalter für dessen Konto erfüllen.</li></ul>'),
   s('jeu','Die Spielelemente','<ul><li>Ki, Booster, Karten und Gegenstände <b>haben keinen Geldwert</b> und bleiben Eigentum des Spiels: du hast ein Nutzungsrecht innerhalb von YURO.</li><li>Es ist verboten, sie gegen Geld oder reale Güter zu verkaufen, zu kaufen oder zu tauschen, auch außerhalb der Seite.</li><li>Wir können Spielelemente korrigieren, entfernen oder neu ausbalancieren, insbesondere nach einem Bug oder einem Verteilungsfehler.</li></ul>'),
   s('comportement','Erwartetes Verhalten','<p>Verboten sind:</p><ul><li>Schummeln in jeder Form: Bots, Skripte, Makros, Manipulation von Anfragen, unbefugter Serverzugriff;</li><li>das absichtliche Ausnutzen eines Bugs, statt ihn zu melden;</li><li>beleidigende, hasserfüllte, belästigende, diskriminierende, sexuelle oder illegale Nachrichten im Gildenchat, in privaten Nachrichten, Profilen, Namen oder Bewertungen;</li><li>sich als ein anderer Spieler oder als das Team auszugeben.</li></ul><p>Einen Bug gefunden? Melde ihn auf Discord: das wird geschätzt und manchmal belohnt.</p>'),
   s('marche','Markt, Tausch und Duelle','<p>Marktverkäufe, Tausch und Duelle finden zwischen Spielern statt, ausschließlich mit Spielelementen. Eine bestätigte Transaktion ist grundsätzlich endgültig. Betrug, erzwungener Tausch und die Nutzung von Zweitkonten zum Übertragen von Karten sind verboten.</p><p>Gegen Doppelkonten: Markt, Tausch und Empfehlungen öffnen sich, wenn dein Discord-Konto mindestens 14 Tage alt ist; Tausch zwischen Konten, die dieselbe Internetverbindung nutzen, wird abgelehnt; ein neues Angebot kann 30 bis 60 Sekunden nach dem Einstellen gekauft werden.</p>'),
   s('sanctions','Sanktionen','<p>Bei Verstößen gegen diese Regeln können wir je nach Schwere: Inhalte ausblenden oder löschen, unrechtmäßig erzielte Gewinne annullieren, Karten entfernen, ein Konto vorübergehend sperren oder endgültig löschen, <b>ohne Entschädigung</b>.</p>'),
   s('contenu','Was du veröffentlichst','<p>Du bleibst verantwortlich für das, was du veröffentlichst (Name, Profilbild, Nachrichten, Bewertungen). Mit der Veröffentlichung erlaubst du uns, es so lange wie nötig im Spiel anzuzeigen. Wir können Inhalte, die gegen diese Regeln verstoßen, ausblenden oder löschen.</p>'),
   s('responsabilite','Haftung','<p>YURO ist ein kostenlos bereitgestelltes Fanprojekt. Soweit gesetzlich zulässig, haften wir nicht für verlorenen Fortschritt, Dienstunterbrechungen oder indirekte Schäden im Zusammenhang mit der Nutzung. Eine Kopie deines Fortschritts wird auf unseren Servern gespeichert, um dieses Risiko zu begrenzen.</p>'),
   s('modifs','Änderungen und Einstellung des Dienstes','<p>Diese Bedingungen können aktualisiert werden; das Datum der letzten Aktualisierung steht oben auf dieser Seite. Wer nach einer Aktualisierung weiterspielt, akzeptiert die neue Fassung. Sollte das Projekt eingestellt werden, kündigen wir das vorher auf Discord an.</p>')]},
 privacy:{title:'Datenschutz',lead:'Welche Daten wir nutzen, warum, wo sie gespeichert werden und wie du deine Rechte ausübst. Kurz: nur was das Spiel zum Laufen braucht, niemals Werbung.',
  brief:[['Das Nötigste','Dein Discord-Konto, dein Fortschritt und ein Verbindungs-Fingerabdruck gegen Doppelkonten.'],['Null Werbung','Kein Weiterverkauf, kein Werbe-Tracking.'],['Deine Rechte','Auskunft, Berichtigung oder Löschung auf einfache Anfrage.']],
  sections:[
   s('donnees','Genutzte Daten','<ul><li><b>Dein Discord-Konto</b>: ID, Name und Bild, die Discord bei der Anmeldung übermittelt. Sie dienen nur dazu, dich zu identifizieren und dein Profil anzuzeigen. Wir erhalten weder dein Passwort noch deine E-Mail-Adresse, deine Server oder deine Discord-Nachrichten.</li><li><b>Deine Spieldaten</b>: Sammlung, Ki, Fortschritt, Quests, Gilde, Freunde, private und Gildennachrichten, Tausch, Verkäufe, Duelle, Bewertungen und Einstellungen.</li><li><b>Technische Daten</b>: temporäre Protokolle (Fehler, Anfragen) zur Fehlerbehebung und zum Schutz des Servers.</li><li><b>Verbindungs-Fingerabdruck</b>: ein mit einem geheimen Schlüssel berechneter Fingerabdruck deiner IP-Adresse (die Adresse selbst wird nie gespeichert). Es handelt sich um pseudonymisierte Daten, die nur genutzt werden, um Tausch zwischen Doppelkonten zu verhindern, auf Grundlage unseres berechtigten Interesses an Betrugsprävention. Er wird spätestens wenige Tage nach 30 Tagen ohne Verbindung aus diesem Netz gelöscht.</li></ul>'),
   s('pourquoi','Warum diese Daten?','<ul><li>Das Spiel betreiben und deinen Fortschritt auf allen deinen Geräten speichern.</li><li>Dein Profil, deine Freunde, die Ranglisten und die für andere Spieler sichtbaren „großen Ziehungen“ anzeigen.</li><li>Spielaktionen auf dem Server prüfen, um Schummeln zu verhindern und das Spiel fair zu halten.</li><li>Tausch zwischen Doppelkonten verhindern (Verbindungs-Fingerabdruck, 30 Tage).</li><li>Deine Anfragen beantworten und Meldungen bearbeiten.</li></ul>'),
   s('public','Was andere Spieler sehen','<p>Dein Profilname und -bild, dein Level, deine Vitrinenkarten, dein Ranglistenplatz, deine besten Ziehungen und deine Marktangebote sind für andere Spieler sichtbar. Deine privaten Nachrichten sehen nur du und dein Freund; Gildennachrichten nur die Gildenmitglieder.</p>'),
   s('cookies','Cookies und lokaler Speicher','<ul><li>Ein <b>Anmelde-Cookie</b> (Sitzung), notwendig, um angemeldet zu bleiben.</li><li>Kommst du über einen Empfehlungslink, speichert ein Cookie <b>den Code dieses Links</b> bis zu deiner Anmeldung.</li><li>Eine Kopie deines Fortschritts und deiner Einstellungen (Ton, Kampfgeschwindigkeit…) wird für schnelleres Laden in deinem Browser gespeichert.</li><li><b>Keine Werbe-, Tracking- oder Analyse-Cookies von Dritten.</b></li></ul>'),
   s('stockage','Wo werden die Daten gespeichert?','<p>Die Seite wird von <b>Vercel Inc.</b> gehostet, die Spieldaten speichert <b>Supabase Inc.</b>. Diese Anbieter können Daten außerhalb der Europäischen Union verarbeiten, im Rahmen der von der DSGVO vorgesehenen vertraglichen Garantien. Die Illustrationen der Figuren stammen von AniList.</p>'),
   s('duree','Wie lange?','<p>Deine Spieldaten werden aufbewahrt, solange dein Konto aktiv ist. Technische Protokolle werden nach kurzer Zeit automatisch gelöscht, der Verbindungs-Fingerabdruck nach 30 Tagen ohne Verbindung aus diesem Netz (automatische Löschung innerhalb weniger Tage). Wenn du die Löschung deines Kontos beantragst, werden dein Fortschritt und dein Profil gelöscht; einige bereits geteilte Elemente (zum Beispiel eine Bewertung oder eine Gildennachricht) können anonymisiert statt gelöscht werden.</p>'),
   s('droits','Deine Rechte','<p>Gemäß DSGVO kannst du <b>Auskunft</b> über deine Daten, ihre <b>Berichtigung</b> oder <b>Löschung</b> verlangen oder ihrer Nutzung widersprechen. Sende deine Anfrage über das Formular im Tab „Urheberrecht“ und gib deinen Discord-Namen an. Du kannst dich auch an die CNIL (cnil.fr) wenden, die französische Datenschutzbehörde, wenn du meinst, dass deine Rechte nicht gewahrt werden.</p><p>Deine Daten werden <b>niemals verkauft</b> oder zu Werbezwecken weitergegeben.</p>')]},
 legal:{title:'Impressum',lead:'Angaben zum Herausgeber der Seite, zu den Hostern und dazu, wie du uns kontaktierst.',
  brief:[['Privates Projekt','Nicht beruflich, kostenlos und nicht kommerziell herausgegeben.'],['Hosting','Vercel (Seite) und Supabase (Daten).'],['Kontakt','Über das Formular oder den offiziellen Discord.']],
  sections:[
   s('editeur','Herausgeber der Seite','<p><b>YURO</b> (yurocollection.fr) ist ein Sammelkartenspiel, das <b>privat und nicht beruflich</b> von einer Privatperson ohne kommerzielle Tätigkeit herausgegeben wird. Nach französischem Recht (LCEN) darf ein nicht beruflicher Herausgeber anonym bleiben; seine Angaben liegen dem Hoster vor.</p>'),
   s('hebergement','Hosting','<ul><li><b>Website</b>: Vercel Inc. — vercel.com</li><li><b>Datenbank und Sicherungen</b>: Supabase Inc. — supabase.com</li><li><b>Anmeldung</b>: Discord Inc. — discord.com (nur Authentifizierung)</li></ul>'),
   s('contact','Kontakt','<ul><li>Über das <b>Formular</b> im Tab „Urheberrecht“ (Entfernungsanfragen, personenbezogene Daten, Meldungen).</li><li>Auf dem <b>offiziellen Discord</b>: discord.gg/yurocollection (Support, Bugs, Vorschläge).</li></ul>'),
   s('pi','Geistiges Eigentum','<p>Die Figuren und Illustrationen gehören ihren Rechteinhabern (siehe Tab „Urheberrecht“). Der Name YURO, das Logo, der Code und die Originalschöpfungen des Spiels gehören dem Projekt YURO.</p>'),
   s('version','Version','<p>Version der Seite: <b>#VERSION#</b>. Diese Angaben wurden am 1. November 2026 aktualisiert.</p>')]},
 anilist:{title:'AniList-Daten',lead:'Die Steckbriefe der Figuren (Namen, Serien, Illustrationen) stammen von AniList, einer Community-Datenbank zu Anime und Manga.',
  brief:[['Quelle der Steckbriefe','Namen, Serien und Illustrationen kommen von AniList.'],['Nicht verbunden','YURO ist weder mit AniList verbunden noch von AniList genehmigt.'],['Mehr erfahren','Jede Karte verlinkt auf die AniList-Seite der Figur.']],
  sections:[
   s('quoi','Was ist AniList?','<p><a href="https://anilist.co" target="_blank" rel="noopener noreferrer">AniList</a> ist eine Community-Seite, die Animes, Mangas und ihre Figuren erfasst. Ihre Informationen sind über eine öffentliche API verfügbar, die YURO für die Kartensteckbriefe nutzt.</p>'),
   s('utilise','Was YURO abruft','<ul><li>Den <b>Namen</b> der Figur (und ihren Originalnamen, falls vorhanden).</li><li>Die Ursprungs-<b>Serie</b> und ihre Beliebtheit, die bei der Festlegung der Kartenseltenheit hilft.</li><li>Die <b>Illustration</b> der Figur, die auf der Karte angezeigt wird.</li><li>Den Link zur <b>AniList-Seite</b>, erreichbar in den Details jeder Karte.</li></ul><p>Diese Informationen werden einmal abgerufen und dann auf unseren Servern zwischengespeichert, damit AniList nicht bei jeder Booster-Öffnung abgefragt wird.</p>'),
   s('import','Wie Karten entstehen','<p>Um eine Serie hinzuzufügen, sucht das Team den Anime auf AniList und wählt die Figuren, die zu Karten werden. Eine Anmeldung bei einem AniList-Konto ist weder für das Team noch für die Spieler nötig: es werden nur öffentliche Informationen gelesen.</p>'),
   s('affiliation','Keine Verbindung','<p>YURO ist ein unabhängiges Projekt: es ist <b>weder verbunden mit noch genehmigt oder unterstützt</b> von AniList. Die Daten bleiben die der AniList-Community, und die Illustrationen gehören ihren Rechteinhabern.</p>'),
   s('erreur','Ein Fehler auf einer Karte?','<p>Ein falsch geschriebener Name, eine falsche Illustration oder eine falsche Serie? Melde es auf Discord oder über das Formular im Tab „Urheberrecht“: wir korrigieren die Karte. Stammt der Fehler von AniList, kann die Community ihn auch direkt auf deren Seite korrigieren.</p>')]}},
zh:{
 ui:{updated:'更新于 2026 年 11 月 1 日',chapter:'章节',brief:'简要',toc:'目录',end:'本章结束 · YURO，非官方粉丝项目',side:'YURO · 非官方粉丝项目',heading:'法律<br>信息',note:'译文仅供参考：只有法语版本具有法律效力。',sent:'✓ 请求已发送。谢谢，团队会尽快处理。',fail:'暂时无法发送。'},
 rights:{title:'版权',lead:'YURO 是一个免费的非官方粉丝项目。角色及其插画归其创作者所有：以下说明我们如何使用它们，以及如何申请下架。',
  brief:[['粉丝项目','非官方、免费，没有广告，也没有任何付费。'],['作品归作者所有','我们不主张对角色的任何权利。'],['快速下架','权利人可随时申请删除内容。']],
  sections:[
   s('statut','粉丝项目，而非官方产品','<p>YURO 是一款由粉丝为粉丝制作的卡牌收集游戏。它<b>与所展示作品的制作公司、出版商、作者、播出方或权利人均无关联，也未获得其认可或支持</b>，与 AniList 亦无关联。</p><p>游戏完全<b>免费</b>：没有广告、没有订阅、没有应用内购买，项目不产生任何收入。</p>'),
   s('oeuvres','角色归谁所有？','<p>角色、角色名称、插画、作品标题及相关商标<b>归其各自的权利人所有</b>（作者、出版商、动画公司）。它们出现在 YURO 中并不意味着我们拥有任何权利，也不代表这些权利人支持本项目。</p><p>卡牌仅用于在粉丝环境中展示和致敬这些角色：每张卡牌都链接到该角色的 AniList 页面，方便你了解原作。</p>'),
   s('yuro','属于 YURO 的内容','<p>YURO 的名称和标志、网站代码、版面、游戏规则、原创文字，以及为游戏制作的动画和视觉效果均为 YURO 项目所有。未经许可，请勿将其复制用于其他服务。</p>'),
   s('valeur','不出售任何东西','<p>ki、卡包、卡牌以及所有游戏内物品都是<b>没有现实价值的游戏元素</b>。它们无法用金钱购买，也不能在 YURO 或其他任何地方转售或兑换成金钱或实物。市场和玩家间交换只使用 ki。</p>'),
   s('retrait','申请下架','<p>你拥有 YURO 中某个角色、插画或其他内容的权利，并希望将其删除？请使用下面的表单发送请求，它会直接送达团队。</p><ol class="sf-steps"><li><b>说明是哪项内容</b>：角色或卡牌名称、原作系列。</li><li><b>说明理由</b>，如有可能，请说明你与该作品的关系。</li><li><b>留下联系方式</b>（邮箱、Discord），方便我们回复。</li></ol><p>内容会<b>尽快</b>删除，通常在几天之内，被删除的卡牌也会从卡包中消失。</p>'+form({contact:'你的联系方式（邮箱、Discord……），方便我们回复你',body:'相关内容（角色名、卡牌名……）以及申请理由',hint:'此表单也可用于有关你个人数据的请求。',send:'发送请求'}))]},
 terms:{title:'使用条款',lead:'用简单的话说明游戏规则。游玩 YURO 即表示你接受这些条款：它们保护玩家，并确保游戏公平。',
  brief:[['免费游戏','没有付费，任何游戏物品都没有现实价值。'],['禁止作弊','禁止机器人、脚本、利用漏洞和多开账户。'],['相互尊重','禁止辱骂、骚扰或令人不适的内容。']],
  sections:[
   s('service','服务','<p>YURO 是一款免费的卡牌收集游戏，可在浏览器或 Windows 应用中游玩。它由一个热爱游戏的小团队“按现状”提供：我们会尽力而为，但无法保证服务始终可用或完全没有问题。</p><p>游戏内容（卡牌、掉率、平衡、活动、奖励）<b>可能随时调整</b>，以改善体验。</p>'),
   s('compte','你的账户','<ul><li>你使用 <b>Discord</b> 账户登录。你需要对使用你账户进行的一切行为负责。</li><li><b>每人一个账户。</b>禁止为叠加奖励（免费卡包、邀请奖励、任务）而创建多个账户。</li><li>你必须达到 Discord 要求的最低使用年龄。</li></ul>'),
   s('jeu','游戏物品','<ul><li>ki、卡包、卡牌和物品<b>没有任何货币价值</b>，所有权属于游戏：你拥有在 YURO 内使用它们的权利。</li><li>禁止以金钱或实物出售、购买或交换它们，包括在网站之外。</li><li>我们可能会修正、移除或重新平衡游戏物品，尤其是在出现漏洞或发放错误之后。</li></ul>'),
   s('comportement','行为准则','<p>以下行为被禁止：</p><ul><li>任何形式的作弊：机器人、脚本、宏、篡改请求、未经授权访问服务器；</li><li>故意利用漏洞而不报告；</li><li>在公会聊天、私信、资料、名称或评价中发布辱骂、仇恨、骚扰、歧视、色情或违法内容；</li><li>冒充其他玩家或团队成员。</li></ul><p>发现漏洞？请在 Discord 上报告：我们非常感谢，有时还会给予奖励。</p>'),
   s('marche','市场、交换与对决','<p>市场出售、交换和对决发生在玩家之间，只涉及游戏物品。已确认的交易原则上不可撤销。禁止诈骗、强迫交换以及利用小号转移卡牌。</p><p>为防止重复账户：Discord 账户注册满 14 天后才能使用市场、交换和邀请功能；在同一网络连接上使用的账户之间的交换会被拒绝；新挂单上架 30 到 60 秒后才能被购买。</p>'),
   s('sanctions','处罚','<p>如违反这些规则，视情节轻重，我们可能会：隐藏或删除内容、取消异常获得的收益、移除卡牌、暂时封禁或永久删除账户，且<b>不作任何补偿</b>。</p>'),
   s('contenu','你发布的内容','<p>你需要对自己发布的内容（名称、头像、消息、评价）负责。发布即表示你允许我们在必要期间于游戏中显示这些内容。我们可以隐藏或删除任何违反本规则的内容。</p>'),
   s('responsabilite','责任','<p>YURO 是一个免费提供的粉丝项目。在法律允许的范围内，我们不对进度丢失、服务中断或与使用相关的间接损失承担责任。为降低这一风险，你的进度会在我们的服务器上保存一份副本。</p>'),
   s('modifs','条款变更与服务终止','<p>本条款可能会更新，最近一次更新的日期显示在本页顶部。更新后继续游玩即表示你接受新版本。如果项目将要停止，我们会提前在 Discord 上公告。</p>')]},
 privacy:{title:'隐私',lead:'我们使用哪些数据、为什么使用、存储在哪里，以及如何行使你的权利。简而言之：只使用游戏运行所需的数据，绝不用于广告。',
  brief:[['最少的数据','你的 Discord 账户、你的进度，以及用于防止重复账户的连接指纹。'],['零广告','不转售，不做广告追踪。'],['你的权利','可申请查阅、更正或删除。']],
  sections:[
   s('donnees','使用的数据','<ul><li><b>你的 Discord 账户</b>：登录时由 Discord 提供的 ID、名称和头像，仅用于识别你并显示你的资料。我们永远不会获得你的密码、邮箱地址、服务器或 Discord 消息。</li><li><b>你的游戏数据</b>：收藏、ki、进度、任务、公会、好友、私信和公会消息、交换、出售、对决、评价和设置。</li><li><b>技术数据</b>：临时日志（错误、请求），用于修复问题和保护服务器。</li><li><b>连接指纹</b>：用密钥对你的 IP 地址计算得到的指纹（地址本身从不保存）。这是假名化数据，仅用于基于我们防止欺诈的正当利益，阻止重复账户之间的交换。该网络连续 30 天没有连接后，最迟几天内会被删除。</li></ul>'),
   s('pourquoi','为什么需要这些数据？','<ul><li>运行游戏，并在你的所有设备上保存进度。</li><li>显示你的资料、好友、排行榜，以及其他玩家可见的“大奖抽卡”。</li><li>在服务器上验证游戏操作，防止作弊，确保游戏公平。</li><li>阻止重复账户之间的交换（连接指纹，30 天）。</li><li>回复你的请求并处理举报。</li></ul>'),
   s('public','其他玩家能看到什么','<p>你的资料名称和头像、等级、展柜卡牌、排行榜名次、最佳抽卡和市场挂单对其他玩家可见。你的私信只有你和你的好友可见；公会消息仅公会成员可见。</p>'),
   s('cookies','Cookie 与本地存储','<ul><li>一个<b>登录 Cookie</b>（会话），用于保持登录状态，必不可少。</li><li>如果你通过邀请链接进入，一个 Cookie 会保存<b>该链接的代码</b>，直到你登录。</li><li>你的进度和偏好设置（声音、战斗速度……）会在浏览器中保留一份副本，以加快加载。</li><li><b>没有任何广告、追踪或第三方统计 Cookie。</b></li></ul>'),
   s('stockage','数据存储在哪里？','<p>网站由 <b>Vercel Inc.</b> 托管，游戏数据由 <b>Supabase Inc.</b> 存储。这些服务商可能在欧盟以外处理数据，并受 GDPR 规定的合同保障约束。角色插画来自 AniList。</p>'),
   s('duree','保存多久？','<p>只要你的账户处于活跃状态，你的游戏数据就会被保留。技术日志会在短时间后自动删除；连接指纹在该网络连续 30 天没有连接后删除（几天内自动删除）。如果你申请删除账户，你的进度和资料会被删除；部分已共享的内容（例如评价或公会消息）可能会被匿名化而非删除。</p>'),
   s('droits','你的权利','<p>根据 GDPR，你可以申请<b>查阅</b>、<b>更正</b>或<b>删除</b>你的数据，或反对其使用。请使用“版权”标签页中的表单发送请求，并注明你的 Discord 名称。如果你认为自己的权利未得到尊重，也可以联系法国数据保护机构 CNIL（cnil.fr）。</p><p>你的数据<b>绝不会被出售</b>，也不会用于广告目的。</p>')]},
 legal:{title:'法律声明',lead:'关于网站发布者、托管服务商以及联系方式的信息。',
  brief:[['个人项目','以非职业、免费、非商业的方式发布。'],['托管','Vercel（网站）和 Supabase（数据）。'],['联系','通过表单或官方 Discord。']],
  sections:[
   s('editeur','网站发布者','<p><b>YURO</b>（yurocollection.fr）是一款卡牌收集游戏，由一名个人以<b>个人、非职业</b>身份发布，不从事任何商业活动。根据法国法律（LCEN），非职业发布者可以保持匿名；其身份信息已提供给托管服务商。</p>'),
   s('hebergement','托管','<ul><li><b>网站</b>：Vercel Inc. — vercel.com</li><li><b>数据库和备份</b>：Supabase Inc. — supabase.com</li><li><b>登录</b>：Discord Inc. — discord.com（仅用于身份验证）</li></ul>'),
   s('contact','联系我们','<ul><li>通过“版权”标签页中的<b>表单</b>（下架申请、个人数据、举报）。</li><li>在<b>官方 Discord</b>：discord.gg/yurocollection（支持、问题反馈、建议）。</li></ul>'),
   s('pi','知识产权','<p>角色和插画归其权利人所有（见“版权”标签页）。YURO 的名称、标志、代码和游戏原创内容归 YURO 项目所有。</p>'),
   s('version','版本','<p>网站版本：<b>#VERSION#</b>。本信息最近更新于 2026 年 11 月 1 日。</p>')]},
 anilist:{title:'AniList 数据',lead:'角色资料（名称、系列、插画）来自 AniList，一个关于动漫和漫画的社区数据库。',
  brief:[['资料来源','名称、系列和插画来自 AniList。'],['无关联','YURO 与 AniList 无关，也未获其认可。'],['了解更多','每张卡牌都链接到该角色的 AniList 页面。']],
  sections:[
   s('quoi','AniList 是什么？','<p><a href="https://anilist.co" target="_blank" rel="noopener noreferrer">AniList</a> 是一个收录动漫、漫画及其角色的社区网站。其信息可通过公开 API 获取，YURO 用它来生成卡牌资料。</p>'),
   s('utilise','YURO 获取哪些内容','<ul><li>角色的<b>名称</b>（如有原文名称也会一并获取）。</li><li>原作<b>系列</b>及其人气，用于帮助确定卡牌稀有度。</li><li>角色的<b>插画</b>，显示在卡牌上。</li><li><b>AniList 页面</b>链接，可在每张卡牌的详情中找到。</li></ul><p>这些信息只获取一次，之后缓存在我们的服务器上，因此不会在每次开卡包时都请求 AniList。</p>'),
   s('import','卡牌是如何制作的','<p>添加一个系列时，团队会在 AniList 上搜索该动漫，并挑选成为卡牌的角色。团队和玩家都无需登录 AniList 账户：只会读取公开信息。</p>'),
   s('affiliation','无关联','<p>YURO 是一个独立项目：它<b>与 AniList 无关联，也未获得其认可或支持</b>。数据仍属于 AniList 社区，插画归其权利人所有。</p>'),
   s('erreur','卡牌有错误？','<p>名称拼写错误、图片不对或系列有误？请在 Discord 上或通过“版权”标签页中的表单告诉我们：我们会修正卡牌。如果错误来自 AniList，社区也可以直接在其网站上修正。</p>')]}}};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"legal-i18n.js");}
/* site-footer.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
const footerVersion='2.0 · Prestige';
const fx={data:null,page:0,timer:0,loading:false};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const starsHTML=(n,size='')=>'<span class="sf-stars '+size+'" aria-label="'+esc(n)+' sur 5">'+[1,2,3,4,5].map(i=>'<i class="'+(i<=Math.round(Number(n)||0)?'on':'')+'">★</i>').join('')+'</span>';
const dateFR=at=>{try{return new Date(at).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});}catch{return '';}};
const avatarHTML=r=>{const ok=typeof r.avatar==='string'&&(/^https:\/\//.test(r.avatar)||/^\/api\/avatar\?p=[a-f0-9-]{36}$/.test(r.avatar));return '<span class="sf-avatar">'+(ok?'<img src="'+esc(r.avatar)+'" alt="" loading="lazy" decoding="async" onerror="this.remove()">':'')+esc(String(r.name||'?').slice(0,1).toUpperCase())+'</span>';};
const reviewCard=r=>'<article class="sf-review">'+'<header>'+avatarHTML(r)+'<div><b>'+esc(r.name)+'</b><small>'+dateFR(r.at)+'</small></div>'+starsHTML(r.rating)+'</header>'+(r.body?'<p>'+esc(r.body)+'</p>':'<p class="sf-muted">Sans commentaire.</p>')+(fx.data?.admin&&!r.mine?'<button type="button" class="sf-hide" data-sf-hide="'+esc(r.id)+'">Masquer</button>':'')+'</article>';
function perPage(){return window.innerWidth<700?2:window.innerWidth<1100?4:6;}
function reviewsHTML(){const d=fx.data;if(!d)return '<p class="sf-muted">Chargement des avis…</p>';if(d.code==='reviews-unavailable')return '<p class="sf-muted">Les avis arrivent très bientôt.</p>';
 const list=d.reviews||[],n=perPage(),pages=Math.max(1,Math.ceil(list.length/n));fx.page=Math.min(fx.page,pages-1);const slice=list.slice(fx.page*n,fx.page*n+n);
 return '<div class="sf-score">'+(d.count?'<span class="sf3-stamp" aria-hidden="true"><b lang="ja">評</b></span><strong>'+esc(String(d.average).replace('.',','))+'<small>/5</small></strong><div class="sf3-score-meta">'+starsHTML(d.average,'big')+'<span>'+esc(d.count)+' avis</span></div>':'<span class="sf3-stamp is-empty" aria-hidden="true"><b lang="ja">空</b></span><span class="sf-muted">Aucun avis pour le moment : sois le premier !</span>')+'</div>'+
 (list.length?'<div class="sf-review-grid">'+slice.map(reviewCard).join('')+'</div>'+(pages>1?'<div class="sf-dots" role="tablist">'+Array.from({length:pages},(_,i)=>'<button type="button" data-sf-page="'+i+'" class="'+(i===fx.page?'on':'')+'" aria-label="Page '+(i+1)+'"></button>').join('')+'</div>':''):'')+
 '<div class="sf-actions">'+(document.body.classList.contains('login-page')?'':'<button type="button" class="sf-btn" data-sf-review>'+(list.some(r=>r.mine)?'Modifier mon avis':'Donner mon avis')+'</button>')+(list.length?'<button type="button" class="sf-link" data-sf-all>Voir tous les avis →</button>':'')+'</div>';}
function paint(){const root=document.getElementById('siteFooter');if(!root)return;const reviews=root.querySelector('#sfReviews');if(reviews)reviews.innerHTML=reviewsHTML();}
function build(){const root=document.getElementById('siteFooter');if(!root||root.dataset.ready)return;root.dataset.ready='1';
 root.innerHTML='<section class="sf-reviews-wrap" aria-labelledby="sfReviewsTitle"><header class="sf3-head"><span class="sf3-seal" lang="ja" aria-hidden="true">芳</span><div><h2 id="sfReviewsTitle" class="sf-title">Avis des joueurs</h2><p>Le livre d’or de YURO : chaque note est publique et signée.</p></div></header><div id="sfReviews">'+reviewsHTML()+'</div></section>'+
 '<p class="sf-motto"><span lang="ja" aria-hidden="true">一冊</span>Tous tes univers. Un seul album.</p><div class="sf-bar sf3-colophon"><span class="sf3-colo-tag" lang="ja" aria-hidden="true">奥付</span><div class="sf3-colo-id"><svg class="sf3-mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g transform="rotate(-5 32 32)"><rect x="6" y="6" width="52" height="52" rx="12" fill="#e8433a"/><path d="M15 15h11.5l5.5 10.5L37.5 15H49L37.6 34v15H26.4V34Z" fill="#f2ece0"/><path d="M41 49h8v-8z" fill="#f5c84b"/></g></svg><p><b>YURO.</b> Projet de fan non officiel et gratuit. Les personnages appartiennent à leurs ayants droit.</p></div><nav aria-label="Informations légales"><button type="button" data-sf-legal="rights"><i lang="ja" aria-hidden="true">権</i>Droits d’auteur</button><button type="button" data-sf-legal="terms"><i lang="ja" aria-hidden="true">約</i>Conditions d’utilisation</button><button type="button" data-sf-legal="privacy"><i lang="ja" aria-hidden="true">秘</i>Confidentialité</button><button type="button" data-sf-legal="legal"><i lang="ja" aria-hidden="true">法</i>Mentions légales</button><button type="button" data-sf-legal="anilist"><i lang="ja" aria-hidden="true">源</i>Données AniList</button></nav><p class="sf3-edition"><small>Édition</small><span>Version '+esc(footerVersion)+'</span></p></div>';
 
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){io.disconnect();load();}},{rootMargin:'600px'});io.observe(root);}else load();}
async function load(){if(fx.loading)return;fx.loading=true;try{const r=await fetch('/api/reviews'+(globalThis.yuroAdminAccess===true?'?admin=1':''),{credentials:'same-origin',cache:'no-store'});fx.data=await r.json();}catch{fx.data={code:'reviews-unavailable'};}finally{fx.loading=false;paint();}}
function dialog(id,html){let d=document.getElementById(id);if(!d){d=document.createElement('dialog');d.id=id;d.className='sf-dialog';document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-sf-close]'))d.close();});}d.innerHTML='<button type="button" class="sf-close" data-sf-close aria-label="Fermer">×</button>'+html;d.showModal();return d;}
function openReviewForm(){const mine=(fx.data?.reviews||[]).find(r=>r.mine);let rating=mine?.rating||0;
 const d=dialog('sfReviewDialog','<header class="sf3-dlg-head"><span class="sf3-seal" lang="ja" aria-hidden="true">記</span><h2>Ton avis sur YURO</h2></header><p class="sf-muted">Ta note et ton commentaire sont visibles par tous les joueurs, avec ton nom de profil. Un seul avis par compte, modifiable à tout moment.</p><form data-sf-form><div class="sf-star-input" role="radiogroup" aria-label="Note">'+[1,2,3,4,5].map(i=>'<button type="button" data-sf-star="'+i+'" aria-label="'+i+' étoile'+(i>1?'s':'')+'">★</button>').join('')+'</div><textarea name="body" maxlength="300" rows="4" placeholder="Qu’est-ce qui te plaît, qu’est-ce qu’on peut améliorer ? (facultatif, sans lien)">'+esc(mine?.body||'')+'</textarea><small class="sf-count"></small><p class="sf-error" role="alert"></p><footer>'+(mine?'<button type="button" class="sf-link danger" data-sf-delete>Supprimer mon avis</button>':'<span></span>')+'<button type="submit" class="sf-btn primary">Publier</button></footer></form>');
 const paintStars=()=>d.querySelectorAll('[data-sf-star]').forEach(b=>b.classList.toggle('on',Number(b.dataset.sfStar)<=rating));paintStars();
 const area=d.querySelector('textarea'),count=d.querySelector('.sf-count'),upd=()=>count.textContent=area.value.length+' / 300';area.addEventListener('input',upd);upd();
 d.querySelectorAll('[data-sf-star]').forEach(b=>b.onclick=()=>{rating=Number(b.dataset.sfStar);paintStars();});
 d.querySelector('[data-sf-delete]')?.addEventListener('click',async()=>{if(await send({action:'delete'},d))d.close();});
 d.querySelector('form').onsubmit=async e=>{e.preventDefault();if(!rating){d.querySelector('.sf-error').textContent='Choisis une note de 1 à 5 étoiles.';return;}if(await send({rating,body:area.value},d)){d.close();if(typeof notify==='function')notify('Merci pour ton avis ✓');}};}
async function send(payload,d){const err=d?.querySelector('.sf-error');try{const r=await fetch('/api/reviews',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}),data=await r.json().catch(()=>({}));if(!r.ok||!data.ok)throw Error(data.error||'Impossible d’enregistrer pour le moment.');await load();return true;}catch(e){if(err)err.textContent=e.message;else if(typeof notify==='function')notify(e.message);return false;}}
function openAll(){const list=fx.data?.reviews||[];const counts=Array.isArray(fx.data?.stars)?fx.data.stars:[0,0,0,0,0],total=Math.max(1,Number(fx.data?.count)||0);
 dialog('sfAllDialog','<header class="sf3-dlg-head"><span class="sf3-seal" lang="ja" aria-hidden="true">芳</span><h2>Tous les avis</h2></header><div class="sf-breakdown">'+[5,4,3,2,1].map(n=>'<div><span>'+n+' ★</span><i><b style="width:'+(Math.round((Number(counts[n-1])||0)/total*100))+'%"></b></i><em>'+esc(Number(counts[n-1])||0)+'</em></div>').join('')+'</div><div class="sf-all-list">'+list.map(reviewCard).join('')+'</div>'+(fx.data?.count>list.length?'<p class="sf-muted">Les '+list.length+' avis les plus récents sont affichés.</p>':''));}
const legalUpdated='1er novembre 2026';
const sec=(id,icon,title,body)=>({id,icon,title,body});
const legal={
 rights:{title:'Droits d’auteur',icon:'©',color:'#ffd25e',kanji:'権',lead:'YURO est un projet de fans, gratuit et non officiel. Les personnages et leurs illustrations appartiennent à leurs créateurs : voici comment nous les utilisons et comment demander un retrait.',
  brief:[['✦','Projet de fan','Non officiel, gratuit, sans publicité ni achat.'],['◎','Les œuvres restent à leurs auteurs','Nous ne revendiquons aucun droit sur les personnages.'],['↺','Retrait rapide','Un ayant droit peut demander le retrait d’un contenu à tout moment.']],
  sections:[
   sec('statut','✦','Un projet de fan, pas un produit officiel','<p>YURO est un jeu de collection de cartes créé par des fans, pour des fans. Il n’est <b>ni affilié, ni approuvé, ni soutenu</b> par les studios, éditeurs, auteurs, diffuseurs ou ayants droit des œuvres présentées, ni par AniList.</p><p>Le jeu est entièrement <b>gratuit</b> : il n’y a ni publicité, ni abonnement, ni achat intégré, et le projet ne génère aucun revenu.</p>'),
   sec('oeuvres','◎','À qui appartiennent les personnages ?','<p>Les personnages, leurs noms, leurs illustrations, les titres des séries et les marques associées <b>appartiennent à leurs ayants droit respectifs</b> (auteurs, éditeurs, studios d’animation). Leur présence dans YURO n’implique aucun droit de propriété de notre part et ne signifie pas que ces ayants droit soutiennent le projet.</p><p>Les cartes servent uniquement à présenter et célébrer ces personnages dans un cadre de fan : chaque carte renvoie vers la fiche AniList du personnage pour découvrir l’œuvre d’origine.</p>'),
   sec('yuro','❖','Ce qui appartient à YURO','<p>Le nom et le logo YURO, le code du site, la mise en page, les règles du jeu, les textes originaux, les animations et les effets visuels créés pour le jeu sont la propriété du projet YURO. Merci de ne pas les reproduire pour un autre service sans autorisation.</p>'),
   sec('valeur','◇','Rien n’est vendu','<p>Le ki, les boosters, les cartes et tous les objets du jeu sont des <b>éléments de jeu sans valeur réelle</b>. Ils ne peuvent pas être achetés avec de l’argent, ni revendus ou échangés contre de l’argent ou des biens réels, sur YURO ou ailleurs. Le marché et les échanges entre joueurs se font uniquement en ki.</p>'),
   sec('retrait','↺','Demander le retrait d’un contenu','<p>Tu détiens les droits sur un personnage, une illustration ou un autre contenu présent dans YURO et tu souhaites son retrait ? Envoie une demande avec le formulaire ci-dessous. Elle est transmise directement à l’équipe.</p><ol class="sf-steps"><li><b>Indique le contenu concerné</b> : nom du personnage ou de la carte, série d’origine.</li><li><b>Précise le motif</b> et, si possible, ton lien avec l’œuvre.</li><li><b>Laisse un moyen de contact</b> (e-mail, Discord) pour qu’on puisse te répondre.</li></ol><p>Le contenu concerné est retiré <b>dans les meilleurs délais</b>, en général sous quelques jours, et les cartes retirées disparaissent des boosters.</p><form data-sf-report><input name="contact" maxlength="200" placeholder="Ton contact (e-mail, Discord…) pour qu’on puisse te répondre"><textarea name="body" maxlength="1500" rows="4" required minlength="10" placeholder="Contenu concerné (nom du personnage, de la carte…) et motif de la demande"></textarea><p class="sf-error" role="alert"></p><footer><span class="sf-muted">Ce formulaire sert aussi pour les demandes liées à tes données personnelles.</span><button type="submit" class="sf-btn primary">Envoyer la demande</button></footer></form>')]},
 terms:{title:'Conditions d’utilisation',icon:'§',color:'#7fd8ff',kanji:'約',lead:'Les règles du jeu, expliquées simplement. En jouant à YURO, tu acceptes ces conditions : elles protègent les joueurs et l’équilibre du jeu.',
  brief:[['♡','Jeu gratuit','Aucun paiement, aucun élément de jeu n’a de valeur réelle.'],['✋','Pas de triche','Bots, scripts, bugs exploités ou multi-comptes sont interdits.'],['☺','Respect','Pas d’insultes, de harcèlement ni de contenu choquant.']],
  sections:[
   sec('service','1','Le service','<p>YURO est un jeu de collection de cartes gratuit, accessible depuis un navigateur ou l’application Windows. Il est proposé « tel quel », par une petite équipe de passionnés : nous faisons de notre mieux, mais nous ne pouvons pas garantir une disponibilité permanente ni l’absence totale de bugs.</p><p>Le contenu du jeu (cartes, taux d’obtention, équilibrage, événements, récompenses) <b>peut évoluer à tout moment</b> pour améliorer l’expérience.</p>'),
   sec('compte','2','Ton compte','<ul><li>La connexion se fait avec ton compte <b>Discord</b>. Tu es responsable de ce qui est fait avec ton compte.</li><li><b>Un seul compte par personne.</b> Les comptes multiples créés pour cumuler des récompenses (boosters gratuits, parrainages, quêtes) sont interdits.</li><li>Il faut respecter l’âge minimum demandé par Discord pour utiliser son compte.</li></ul>'),
   sec('jeu','3','Les éléments de jeu','<ul><li>Le ki, les boosters, les cartes et les objets <b>n’ont aucune valeur monétaire</b> et restent la propriété du jeu : tu disposes d’un droit d’utilisation dans YURO.</li><li>Il est interdit de les vendre, de les acheter ou de les échanger contre de l’argent ou des biens réels, y compris en dehors du site.</li><li>Nous pouvons corriger, retirer ou rééquilibrer des éléments de jeu, notamment après un bug ou une erreur de distribution.</li></ul>'),
   sec('comportement','4','Comportement attendu','<p>Sont interdits :</p><ul><li>la triche sous toutes ses formes : robots, scripts, macros, modification des requêtes, accès non autorisé au serveur ;</li><li>l’exploitation volontaire d’un bug au lieu de le signaler ;</li><li>les messages injurieux, haineux, harcelants, discriminatoires, sexuels ou illégaux, dans le chat de guilde, les messages privés, les profils, les noms ou les avis ;</li><li>l’usurpation de l’identité d’un autre joueur ou de l’équipe.</li></ul><p>Tu as trouvé un bug ? Signale-le sur le Discord : c’est apprécié, et parfois récompensé.</p>'),
   sec('marche','5','Marché, échanges et duels','<p>Les ventes au marché, les échanges et les duels se font entre joueurs, uniquement avec des éléments de jeu. Une transaction validée est en principe définitive. Les arnaques, les échanges forcés et l’utilisation de comptes secondaires pour transférer des cartes sont interdits.</p><p>Pour empêcher les doubles comptes : le marché, les échanges et le parrainage s’ouvrent quand ton compte Discord a au moins 14 jours ; le parrainage entre comptes utilisés sur la même connexion internet est refusé ; une nouvelle annonce peut être achetée 30 à 60 secondes après sa mise en ligne.</p>'),
   sec('sanctions','6','Sanctions','<p>En cas de non-respect de ces règles, nous pouvons, selon la gravité : masquer ou supprimer un contenu, annuler des gains obtenus de façon anormale, retirer des cartes, suspendre temporairement ou supprimer définitivement un compte, <b>sans compensation</b>.</p>'),
   sec('contenu','7','Ce que tu publies','<p>Tu restes responsable de ce que tu publies (nom, photo de profil, messages, avis). En le publiant, tu nous autorises à l’afficher dans le jeu aussi longtemps que nécessaire. Nous pouvons masquer ou supprimer tout contenu contraire à ces règles.</p>'),
   sec('responsabilite','8','Responsabilité','<p>YURO est un projet de fan fourni gratuitement. Dans les limites permises par la loi, nous ne sommes pas responsables d’une perte de progression, d’une interruption du service ou d’un dommage indirect lié à son utilisation. Une copie de ta progression est enregistrée sur nos serveurs pour limiter ce risque.</p>'),
   sec('modifs','9','Modifications et fin du service','<p>Ces conditions peuvent être mises à jour ; la date de dernière mise à jour est indiquée en haut de cette page. Continuer à jouer après une mise à jour vaut acceptation de la nouvelle version. Si le projet devait s’arrêter, nous l’annoncerions à l’avance sur le Discord.</p>')]},
 privacy:{title:'Confidentialité',icon:'◉',color:'#3ddc97',kanji:'秘',lead:'Quelles données nous utilisons, pourquoi, où elles sont stockées et comment exercer tes droits. Version courte : uniquement ce qu’il faut pour faire tourner le jeu, jamais de publicité.',
  brief:[['◉','Le strict nécessaire','Ton compte Discord, ta progression et une empreinte de connexion contre les doubles comptes.'],['⊘','Zéro publicité','Aucune revente, aucun pistage publicitaire.'],['✎','Tes droits','Accès, correction ou suppression sur simple demande.']],
  sections:[
   sec('donnees','◉','Les données utilisées','<ul><li><b>Ton compte Discord</b> : identifiant, nom et photo envoyés par Discord lors de la connexion. Ils servent uniquement à t’identifier et à afficher ton profil. Nous ne recevons ni ton mot de passe, ni ton adresse e-mail, ni tes serveurs ou messages Discord.</li><li><b>Tes données de jeu</b> : collection, ki, progression, quêtes, guilde, amis, messages privés et de guilde, échanges, ventes, duels, avis et réglages.</li><li><b>Données techniques</b> : journaux temporaires (erreurs, requêtes) utilisés pour corriger les bugs et protéger le serveur.</li><li><b>Empreinte de connexion</b> : une empreinte de ton adresse IP calculée avec une clé secrète (l’adresse elle-même n’est jamais enregistrée). C’est une donnée pseudonymisée, utilisée seulement pour empêcher le parrainage entre doubles comptes, sur la base de notre intérêt légitime à prévenir la fraude. Elle est effacée au plus tard quelques jours après 30 jours sans connexion depuis ce réseau.</li></ul>'),
   sec('pourquoi','?','Pourquoi ces données ?','<ul><li>Faire fonctionner le jeu et sauvegarder ta progression sur tous tes appareils.</li><li>Afficher ton profil, tes amis, les classements et les « gros tirages » visibles par les autres joueurs.</li><li>Vérifier les actions de jeu côté serveur pour empêcher la triche et garder un jeu équitable.</li><li>Empêcher les échanges entre doubles comptes (empreinte de connexion, 30 jours).</li><li>Répondre à tes demandes et traiter les signalements.</li></ul>'),
   sec('public','◐','Ce que les autres joueurs voient','<p>Ton nom et ta photo de profil, ton niveau, les cartes mises en vitrine, ta place dans les classements, tes plus beaux tirages et tes annonces au marché sont visibles par les autres joueurs. Tes messages privés ne sont visibles que par toi et ton ami ; les messages de guilde, par les membres de la guilde.</p>'),
   sec('cookies','◔','Cookies et stockage local','<ul><li>Un <b>cookie de connexion</b> (session), indispensable pour rester connecté.</li><li>Si tu arrives par un lien de parrainage, un cookie mémorise le <b>code de ce lien</b> jusqu’à ta connexion.</li><li>Une copie de ta progression et de tes préférences (son, vitesse de combat…) est gardée dans ton navigateur pour un chargement plus rapide.</li><li><b>Aucun cookie de publicité, de pistage ou de mesure d’audience tierce.</b></li></ul>'),
   sec('stockage','▣','Où sont stockées les données ?','<p>Le site est hébergé par <b>Vercel Inc.</b> et les données de jeu sont stockées par <b>Supabase Inc.</b>. Ces prestataires peuvent traiter des données hors de l’Union européenne, dans le cadre de garanties contractuelles prévues par le RGPD. Les illustrations des personnages proviennent d’AniList.</p>'),
   sec('duree','⧗','Combien de temps ?','<p>Tes données de jeu sont conservées tant que ton compte est actif. Les journaux techniques sont effacés automatiquement après une courte durée, et l’empreinte de connexion après 30 jours sans connexion depuis ce réseau (effacement automatique sous quelques jours). Si tu demandes la suppression de ton compte, ta progression et ton profil sont supprimés ; certains éléments déjà partagés (par exemple un avis ou un message de guilde) peuvent être anonymisés plutôt que supprimés.</p>'),
   sec('droits','✎','Tes droits','<p>Conformément au RGPD, tu peux demander l’<b>accès</b> à tes données, leur <b>correction</b>, leur <b>suppression</b> ou t’opposer à leur utilisation. Envoie ta demande via le formulaire de l’onglet « Droits d’auteur » en précisant ton nom Discord. Tu peux aussi saisir la CNIL (cnil.fr) si tu estimes que tes droits ne sont pas respectés.</p><p>Tes données ne sont <b>jamais vendues</b> ni partagées à des fins publicitaires.</p>')]},
 legal:{title:'Mentions légales',icon:'⚖',color:'#c9a2ff',kanji:'法',lead:'Les informations sur l’éditeur du site, ses hébergeurs et la façon de nous contacter.',
  brief:[['⚖','Projet personnel','Édité à titre non professionnel, gratuit et non commercial.'],['▣','Hébergement','Vercel (site) et Supabase (données).'],['✉','Contact','Via le formulaire ou le Discord officiel.']],
  sections:[
   sec('editeur','⚖','Éditeur du site','<p><b>YURO</b> (yurocollection.fr) est un jeu de collection de cartes édité à titre <b>personnel et non professionnel</b> par un particulier, sans activité commerciale. Conformément à la loi pour la confiance dans l’économie numérique (LCEN), l’éditeur non professionnel peut garder l’anonymat ; ses coordonnées sont communiquées à l’hébergeur.</p>'),
   sec('hebergement','▣','Hébergement','<ul><li><b>Site web</b> : Vercel Inc. — vercel.com</li><li><b>Base de données et sauvegardes</b> : Supabase Inc. — supabase.com</li><li><b>Connexion</b> : Discord Inc. — discord.com (authentification uniquement)</li></ul>'),
   sec('contact','✉','Nous contacter','<ul><li>Par le <b>formulaire</b> de l’onglet « Droits d’auteur » (demandes de retrait, données personnelles, signalements).</li><li>Sur le <b>Discord officiel</b> : discord.gg/yurocollection (support, bugs, suggestions).</li></ul>'),
   sec('pi','©','Propriété intellectuelle','<p>Les personnages et illustrations appartiennent à leurs ayants droit (voir l’onglet « Droits d’auteur »). Le nom YURO, le logo, le code et les créations originales du jeu appartiennent au projet YURO.</p>'),
   sec('version','ⓘ','Version','<p>Version du site : <b>${footerVersion}</b>. Ces informations ont été mises à jour le ${legalUpdated}.</p>')]},
 anilist:{title:'Données AniList',icon:'A',color:'#3db4f2',kanji:'源',lead:'Les fiches des personnages (noms, séries, illustrations) proviennent d’AniList, une base de données communautaire sur l’animation et le manga.',
  brief:[['A','Source des fiches','Noms, séries et illustrations viennent d’AniList.'],['≠','Pas affilié','YURO n’est ni lié ni approuvé par AniList.'],['↗','Va plus loin','Chaque carte renvoie vers la fiche AniList du personnage.']],
  sections:[
   sec('quoi','A','Qu’est-ce qu’AniList ?','<p><a href="https://anilist.co" target="_blank" rel="noopener noreferrer">AniList</a> est un site communautaire qui recense les animés, les mangas et leurs personnages. Ses informations sont accessibles via une API publique, que YURO utilise pour constituer les fiches des cartes.</p>'),
   sec('utilise','⇣','Ce que YURO récupère','<ul><li>Le <b>nom</b> du personnage (et son nom d’origine quand il existe).</li><li>La <b>série</b> d’origine et sa popularité, qui aide à fixer la rareté des cartes.</li><li>L’<b>illustration</b> du personnage, affichée sur la carte.</li><li>Le lien vers la <b>fiche AniList</b>, accessible depuis le détail de chaque carte.</li></ul><p>Ces informations sont récupérées une fois puis mises en cache sur nos serveurs, pour ne pas solliciter AniList à chaque ouverture de booster.</p>'),
   sec('import','⇄','Comment les cartes sont créées','<p>Pour ajouter une série, l’équipe recherche l’animé sur AniList puis choisit les personnages qui deviennent des cartes. Aucune connexion à un compte AniList n’est nécessaire, ni pour l’équipe ni pour les joueurs : seules les informations publiques sont lues.</p>'),
   sec('affiliation','≠','Pas d’affiliation','<p>YURO est un projet indépendant : il n’est <b>ni affilié, ni approuvé, ni soutenu</b> par AniList. Les données restent celles de la communauté AniList et les illustrations appartiennent à leurs ayants droit.</p>'),
   sec('erreur','⚑','Une erreur sur une carte ?','<p>Un nom mal orthographié, une mauvaise illustration ou une série incorrecte ? Signale-le sur le Discord ou via le formulaire de l’onglet « Droits d’auteur » : nous corrigeons la carte. Si l’erreur vient d’AniList, elle peut aussi être corrigée directement sur leur site par la communauté.</p>')]}};
const legalOrder=['rights','terms','privacy','legal','anilist'];
const pad2=n=>String(n).padStart(2,'0');

const LT=()=>{const l=globalThis.yuroLang;return l&&l!=='fr'?globalThis.yuroLegalI18n?.[l]:null;};
const LUI={updated:'Mis à jour le '+legalUpdated,chapter:'Chapitre',brief:'En bref',toc:'Sommaire',end:'Fin du chapitre · YURO, projet de fan non officiel',side:'YURO · projet de fan non officiel',heading:'Informations <br>légales',note:'',sent:'✓ Demande envoyée. Merci, l’équipe va la traiter rapidement.',fail:'Envoi impossible pour le moment.'};
const legalUI=()=>LT()?.ui||LUI;
function legalPage(key){const L=legal[key],T=LT()?.[key];if(!T)return L;
 return {...L,title:T.title,lead:T.lead,brief:T.brief.map(([t,d],i)=>[L.brief[i]?.[0],t,d]),sections:T.sections.map(x=>({...x,body:x.body.replace('#VERSION#',footerVersion)}))};}
function legalPageHTML(key){const L=legalPage(key),U=legalUI(),n=legalOrder.indexOf(key)+1;return '<div class="lg2-page" data-no-i18n><header class="lg2-head"><span class="lg2-seal lg2-num" aria-hidden="true">'+pad2(n)+'</span><div class="lg2-head-txt"><p class="lg2-kicker"><span>'+U.chapter+' '+pad2(n)+' / '+pad2(legalOrder.length)+'</span><span>'+U.updated+'</span></p><h3>'+L.title+'</h3><p class="lg2-lead">'+L.lead+'</p>'+(U.note?'<p class="lg2-note">'+U.note+'</p>':'')+'</div></header>'+
 '<section class="lg2-brief" aria-label="'+U.brief+'"><h4>'+U.brief+'</h4><div>'+L.brief.map(([,t,d],i)=>'<article><em>'+pad2(i+1)+'</em><b>'+t+'</b><small>'+d+'</small></article>').join('')+'</div></section>'+
 '<nav class="lg2-toc" aria-label="'+U.toc+'"><span>'+U.toc+'</span><div class="lg2-toc-list">'+L.sections.map((x,i)=>'<button type="button" data-sfl-jump="'+x.id+'"><em>§'+pad2(i+1)+'</em>'+x.title+'</button>').join('')+'</div></nav>'+
 L.sections.map((x,i)=>'<section class="lg2-sec" id="sfl-'+x.id+'"><h4><em>§'+pad2(i+1)+'</em>'+x.title+'</h4><div class="lg2-body">'+x.body+'</div></section>').join('')+
 '<p class="lg2-end">'+U.end+'</p></div>';}
function openLegal(key){if(!legal[key])key='rights';const U=legalUI();const d=dialog('sfLegalDialog','<div class="lg2"><aside class="lg2-side" data-no-i18n><header><img class="lg2-side-logo" src="/assets/yuro-mark.svg" alt="" aria-hidden="true"><h2>'+U.heading+'</h2></header><nav class="lg2-tabs" aria-label="'+U.toc+'">'+legalOrder.map((k,i)=>'<button type="button" data-sf-legal-tab="'+k+'" class="'+(k===key?'on':'')+'"'+(k===key?' aria-current="page"':'')+'><em>'+pad2(i+1)+'</em><span>'+legalPage(k).title+'</span></button>').join('')+'</nav><p class="lg2-side-foot">'+U.side+'</p></aside><div class="sf-legal-body lg2-main"><div class="lg2-progress" aria-hidden="true"><i></i></div>'+legalPageHTML(key)+'</div></div>');
 d.classList.add('sfl-dialog','lg2-dialog');const body=d.querySelector('.sf-legal-body');if(body)body.scrollTop=0;
 d.querySelectorAll('[data-sf-legal-tab]').forEach(b=>b.onclick=()=>openLegal(b.dataset.sfLegalTab));
 d.querySelectorAll('[data-sfl-jump]').forEach(b=>b.onclick=()=>{const t=d.querySelector('#sfl-'+b.dataset.sflJump);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});
 
 if(body){const bar=body.querySelector('.lg2-progress>i'),jumps=[...d.querySelectorAll('[data-sfl-jump]')],secs=jumps.map(b=>d.querySelector('#sfl-'+b.dataset.sflJump));let raf=0;
  const spy=()=>{raf=0;const max=body.scrollHeight-body.clientHeight;if(bar)bar.style.transform='scaleX('+(max>0?Math.min(1,body.scrollTop/max):1)+')';const top=body.getBoundingClientRect().top+120;let cur=-1;secs.forEach((x,i)=>{if(x&&x.getBoundingClientRect().top<=top)cur=i;});jumps.forEach((b,i)=>b.classList.toggle('is-on',i===cur));const on=jumps[cur],toc=on&&on.parentElement;if(on&&on!==spy.last&&toc){spy.last=on;const tr=toc.getBoundingClientRect(),br=on.getBoundingClientRect(),l=br.left-tr.left+toc.scrollLeft,r=l+br.width;if(l<toc.scrollLeft||r>toc.scrollLeft+toc.clientWidth-24)toc.scrollTo({left:Math.max(0,l-40),behavior:'smooth'});}};
  body.onscroll=()=>{if(!raf)raf=requestAnimationFrame(spy);};spy();}

 const f=d.querySelector('[data-sf-report]');if(f)f.onsubmit=async e=>{e.preventDefault();const body=f.elements.body.value.trim(),contact=f.elements.contact.value.trim(),err=f.querySelector('.sf-error');try{const r=await fetch('/api/reviews',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'report',kind:'takedown',body,contact})}),data=await r.json().catch(()=>({}));if(!r.ok||!data.ok)throw Error(data.error||U.fail);f.innerHTML='<p class="sf-ok">'+U.sent+'</p>';}catch(x){err.textContent=x.message;}};}
document.addEventListener('click',e=>{const t=e.target.closest?.('[data-sf-review],[data-sf-all],[data-sf-page],[data-sf-legal],[data-sf-hide]');if(!t)return;
 if(t.hasAttribute('data-sf-review'))openReviewForm();else if(t.hasAttribute('data-sf-all'))openAll();else if(t.dataset.sfPage){fx.page=Number(t.dataset.sfPage);paint();}else if(t.dataset.sfLegal)openLegal(t.dataset.sfLegal);else if(t.dataset.sfHide)send({action:'hide',id:t.dataset.sfHide});});
let resizeTimer=0;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(paint,200);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
setInterval(()=>{if(!document.hidden&&fx.data?.reviews?.length>perPage()){const pages=Math.ceil(fx.data.reviews.length/perPage());fx.page=(fx.page+1)%pages;const box=document.querySelector('#siteFooter .sf-review-grid');if(box&&!box.matches(':hover'))paint();}},9000);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"site-footer.js");}
/* guilds.js */
globalThis.__yuroSkip=0;
const guildUI={data:null,catalog:[],loading:false,busy:false,error:'',pending:null,catalogVersion:null,needsSync:false,readVersion:0,roomTab:'chat',cardQuery:'',drafts:{}};
async function guildSyncInventory(){const saved=await cloudApi('/api/save');if(saved.accountId!==cloudIdentity()||!saved.save?.game)throw Error('La sauvegarde doit être vérifiée avant de reprendre.');await cloudReplaceAndReload(saved,{explicit:true});guildUI.needsSync=cloudSaveState.revision!==saved.revision;if(guildUI.needsSync)cloudSaveState.blocked=true;}
if(!globalThis.__yuroSkip)try{headings.guilds=['JOUE EN ÉQUIPE','Guildes','Retrouve ta guilde et discute avec ton clan.'];
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
function guildOnline(){return typeof cloudIsLive==='function'&&cloudIsLive();}
function guildKey(c){return c.catalogKey?'key:'+c.catalogKey:c.anilistCharacterId?'anilist:'+c.anilistCharacterId+'|'+c.series:'name:'+String(c.name).trim()+'|'+c.series;}
function guildOwned(c){const own=cards.find(x=>guildKey(x)===c.key);return own&&!own.adminArchived&&!state.retiredCardIds?.includes(own.id)?Number(state.qty[own.id]||0):0;}
let guildSeen;
if(!globalThis.__yuroSkip)try{guildSeen=new Set();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
let guildSeenReady=false;
function guildHashText(t){let h=0;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return h;}
function guildMemberColor(id){let h=0;for(const ch of String(id||''))h=(h*31+ch.charCodeAt(0))>>>0;return 'hsl('+(h%360)+' 70% 62%)';}
function guildSeenMessage(m){const k=m.id??(m.at+':'+m.body);if(guildSeen.has(k))return true;guildSeen.add(k);return !guildSeenReady;}
function guildEmpty(){return '<p class="guild-empty">Aucun message. Lance la discussion.</p>';}
function guildStatus(){const quiet=!guildUI.error&&!guildUI.needsSync&&!!guildUI.data?.guild;return '<p id="guildStatus" class="guild-status'+(quiet?' is-quiet':'')+'" role="status">'+escapeHTML(guildUI.error||(guildUI.needsSync?'Actualise ta sauvegarde avec le bandeau affiché pour retrouver tes nouvelles cartes.':!guildOnline()?'Aperçu local · connecte-toi sur le site en ligne pour créer ou rejoindre ta guilde.':guildUI.loading?'Chargement des guildes…':guildUI.busy?'Enregistrement…':''))+'</p>';}
function guildDayKey(at){const t=Date.parse(at);if(!Number.isFinite(t))return '';const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function guildDayLabel(at){const t=Date.parse(at),d=new Date(t),n=new Date(),y=new Date(n.getFullYear(),n.getMonth(),n.getDate()-1);if(guildDayKey(at)===guildDayKey(n.toISOString()))return 'Aujourd’hui';if(guildDayKey(at)===guildDayKey(y.toISOString()))return 'Hier';const l=d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});return l.charAt(0).toUpperCase()+l.slice(1);}
function guildFeed(){const d=guildUI.data;if(!d?.guild)return ''; const msgs=[...(d.messages||[])].sort((a,b)=>Date.parse(a.at)-Date.parse(b.at)),cont=new Set();for(let i=1;i<msgs.length;i++){const a=msgs[i-1],b=msgs[i];if((a.author||a.name)===(b.author||b.name)&&!!a.mine===!!b.mine&&Date.parse(b.at)-Date.parse(a.at)<300000&&guildDayKey(a.at)===guildDayKey(b.at))cont.add(b);}const feed=[...msgs.map(m=>({at:m.at,html:'<article class="guild-message gv3-msg '+(m.mine?'is-mine':'')+(cont.has(m)?' is-cont':'')+(guildSeenMessage(m)?'':' is-new')+'" data-day="'+guildDayKey(m.at)+'" style="--mc:'+guildMemberColor(m.author||m.name)+'">'+'<span class="guild-author-avatar"'+(m.pid&&!m.mine?' data-player-pid="'+escapeHTML(String(m.pid))+'" title="Voir le profil"':'')+'>'+guildMemberAvatar(guildMessageAuthor(m))+'</span><div class="gv3-bubble"><header><b'+(m.pid&&!m.mine?' data-player-pid="'+escapeHTML(String(m.pid))+'" title="Voir le profil"':'')+'>'+escapeHTML(m.mine?'Toi':m.name)+'</b><time>'+guildMessageTime(m.at)+'</time></header><p>'+escapeHTML(m.body)+'</p></div></article>'}))].sort((a,b)=>Date.parse(a.at)-Date.parse(b.at));let lastDay='';return feed.map(x=>{const day=guildDayKey(x.at),sep=day&&day!==lastDay?'<div class="guild-day" role="separator"><span>'+guildDayLabel(x.at)+'</span></div>':'';lastDay=day;return sep+x.html;}).join('')||guildEmpty();}
function guildMemberAvatar(m){return typeof yuroFramed==='function'?yuroFramed(guildMemberAvatarBase(m),m?.frame):guildMemberAvatarBase(m);}
function guildMemberAvatarBase(m){const src=m.avatar==='member'?'/api/guilds/avatar?m='+encodeURIComponent(m.id):(typeof m.avatar==='string'&&/^https:\/\//.test(m.avatar)?m.avatar:'');return src?'<span class="guild-member-photo"><img src="'+escapeHTML(src)+'" alt="" loading="lazy" decoding="async" onerror="this.remove()">'+escapeHTML(String(m.name||'?').slice(0,1).toUpperCase())+'</span>':'<span>'+escapeHTML(String(m.name||'?').slice(0,1).toUpperCase())+'</span>';}
function guildMembers(){const d=guildUI.data;return [...(d?.members||[])].sort((a,b)=>(b.owner-a.owner)||((b.id===d.me)-(a.id===d.me))).map(m=>'<div class="guild-member'+(m.owner?' is-owner':'')+(m.id===d.me?' is-me':'')+'" style="--mc:'+guildMemberColor(m.id)+'"'+(m.pid&&m.id!==d.me?' data-player-pid="'+escapeHTML(String(m.pid))+'" title="Voir le profil de '+escapeHTML(m.name)+'"':'')+'>'+guildMemberAvatar(m)+'<div><b>'+escapeHTML(m.name)+(m.id===d.me?' <em>(toi)</em>':'')+'</b><small>'+(m.owner?'👑 Chef de guilde':'Membre')+'</small></div></div>').join('');}
function guildMessageAuthor(m){const d=guildUI.data;if(m.mine)return d.members.find(x=>x.id===d.me)||{name:'Toi'};return d.members.find(x=>x.name===m.name)||{name:m.name};}
function guildMessageTime(at){const t=new Date(at),today=new Date().toDateString()===t.toDateString();return today?t.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):t.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'})+' · '+t.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});}
function guildHeroHTML(d){const g=d.guild,owner=d.members.find(m=>m.owner),color=typeof guildHubSafeColor==='function'?guildHubSafeColor(g.color):'#c2ee45',emblem=typeof guildEmblemHTML==='function'?guildEmblemHTML(g.emblem):'♜',avatar=typeof g.avatar==='string'&&/^\/api\/guilds\/emblem\?g=[a-f0-9-]{36}&v=\d+$/.test(g.avatar)?g.avatar:'';
 return '<header class="guild-hero gv3-hero" style="--gh:'+color+'"><div class="gv3-avatar'+(avatar?' has-photo':'')+'">'+(avatar?'<img src="'+escapeHTML(avatar)+'" alt="Photo de la guilde '+escapeHTML(g.name)+'" decoding="async">':'<span class="gv3-emblem">'+emblem+'</span>')+(g.owner?'<label class="gv3-avatar-edit" title="Changer la photo de la guilde"><input type="file" accept="image/png,image/jpeg,image/webp" data-guild-avatar-file hidden><span aria-hidden="true">📷</span><b>Changer</b></label>':'')+'</div><div class="gv3-id"><span class="guild-kicker">Ta guilde</span><h1>'+escapeHTML(g.name)+'</h1><p>'+escapeHTML(g.description||'Une guilde de collectionneurs YURO.')+'</p><div class="gv3-chips"><span>👥 <b id="guildMemberCount">'+d.members.length+' / 50 membres</b></span>'+(owner?'<span>👑 Chef : <b>'+escapeHTML(owner.name)+'</b></span>':'')+(g.owner?'<span class="gv3-owner">Tu es le chef</span>':'')+(g.owner&&avatar?'<button class="gv3-chip-btn" data-guild-avatar-clear>Retirer la photo</button>':'')+'</div></div><div class="guild-code gv3-code"><small>Code d’invitation</small><button data-guild-copy title="Copier le code">'+escapeHTML(g.code)+' <span aria-hidden="true">⧉</span></button><span>Partage-le pour inviter tes amis</span></div></header>';}
async function guildAvatarFromFile(file){if(!file)return;if(!/^image\/(png|jpeg|webp)$/.test(file.type)){notify('Choisis une image PNG, JPG ou WebP.');return;}if(file.size>8*1024*1024){notify('Image trop lourde (8 Mo maximum).');return;}
 let bitmap;try{bitmap=await createImageBitmap(file);}catch{notify('Impossible de lire cette image.');return;}
 const size=256,canvas=document.createElement('canvas');canvas.width=canvas.height=size;const ctx=canvas.getContext('2d'),side=Math.min(bitmap.width,bitmap.height);ctx.drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,size,size);bitmap.close?.();
 let image='';for(const q of [.86,.75,.6]){image=canvas.toDataURL('image/webp',q);if(!image.startsWith('data:image/webp'))image=canvas.toDataURL('image/jpeg',q);if(image.length<=150000)break;}
 if(image.length>150000){notify('Image trop détaillée, essaie une autre image.');return;}
 await guildAvatarSend(image);}
async function guildAvatarSend(image){if(guildUI.busy)return;guildUI.busy=true;guildUpdateControls();try{const r=await fetch('/api/guilds',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'avatar',image})}),data=await r.json().catch(()=>({}));if(!r.ok||!data.ok)throw Error(data.error||'La photo n’a pas pu être enregistrée.');if(guildUI.data?.guild)guildUI.data.guild.avatar=data.avatar||undefined;notify(image?'Photo de guilde mise à jour ✓':'Photo de guilde retirée.');}catch(e){notify(e.message);}finally{guildUI.busy=false;if(view==='guilds')renderGuilds();}}
if(!globalThis.__yuroSkip)try{document.addEventListener('change',e=>{const input=e.target.closest?.('[data-guild-avatar-file]');if(!input)return;const file=input.files?.[0];input.value='';guildAvatarFromFile(file);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{if(e.target.closest?.('[data-guild-avatar-clear]'))guildAvatarSend(null);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
function guildJumpState(fresh){const btn=document.getElementById('guildJump'),feed=$('guildFeed');if(!btn||!feed)return;const far=feed.scrollHeight-feed.scrollTop-feed.clientHeight>160;if(fresh)btn.dataset.fresh='1';if(!far)delete btn.dataset.fresh;btn.hidden=!far;btn.querySelector('span').textContent=btn.dataset.fresh?'Nouveaux messages':'Revenir en bas';}
function guildPaintFeed(){if(view!=='guilds'||!guildUI.data?.guild)return;const feed=$('guildFeed');if(feed){const bottom=feed.scrollHeight-feed.scrollTop-feed.clientHeight<80;const html=guildFeed();if(feed.dataset.sig!==String(html.length)+':'+guildHashText(html)){const prevTop=feed.scrollTop,prevCount=feed.querySelectorAll('.guild-message,.guild-offer').length;feed.innerHTML=html;feed.dataset.sig=String(html.length)+':'+guildHashText(html);if(bottom)feed.scrollTop=feed.scrollHeight;else{feed.scrollTop=prevTop; if(prevCount&&feed.querySelectorAll('.guild-message,.guild-offer').length>prevCount)guildJumpState(true);}}}const members=$('guildMembers');if(members){const mh=guildMembers(),sig=String(mh.length)+':'+guildHashText(mh);if(members.dataset.sig!==sig){members.innerHTML=mh;members.dataset.sig=sig;}}guildSeenReady=true;if($('guildMemberCount'))$('guildMemberCount').textContent=guildUI.data.members.length+' / 50 membres';if($('guildMemberCountAside'))$('guildMemberCountAside').textContent=guildUI.data.members.length+' membres';$('guildStatus')?.replaceWith(Object.assign(document.createElement('p'),{id:'guildStatus',className:'guild-status',textContent:guildUI.error||''}));guildUpdateControls();}
function renderGuilds(){
 guildRememberDrafts();const s=guildUI,d=s.data,g=d?.guild,online=guildOnline();
 document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');
  
 if(!d&&online&&!s.error){$('viewRoot').innerHTML='<section class="guild-page guild-page-loading" aria-busy="true"><div class="guild-skel" role="status"><span class="guild-skel-blazon"></span><span class="guild-skel-lines"><i></i><i></i></span><span class="sr-only">Chargement de ta guilde…</span></div><div class="guild-skel-room"><i></i><i></i><i></i></div></section>';if(!s.loading)loadGuilds(true);return;}
 $('viewRoot').innerHTML='<section class="guild-page'+(g?' gv3-page':'')+'">'+(g?guildHeroHTML(d):'<header class="guild-hero"><div class="guild-blazon" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><path d="M32 5 55 14v17c0 16-23 28-23 28S9 47 9 31V14Z"/><path d="M23 23h18v17H23zM23 30h18M32 23v17"/></svg></div><div><span class="guild-kicker">COMMUNAUTÉ / GUILDES</span><h1>Guildes</h1><p>Crée ton groupe ou rejoins tes amis pour discuter et jouer ensemble.</p></div><span class="guild-hero-tag">50 membres maximum</span></header>')+guildStatus()+(g?guildRoomHTML():guildWelcomeHTML(online))+'</section>';
 guildRestoreDrafts();guildUpdateControls();if(!d&&!s.loading&&!s.error&&online)loadGuilds(true);
 if(g){const feed=$('guildFeed');if(feed)feed.scrollTop=feed.scrollHeight;guildSeenReady=true;}
}
function guildWelcomeHTML(online){const off=!online||guildUI.busy?'disabled':'';return '<div class="guild-welcome-grid"><section class="guild-panel"><span class="guild-kicker">CRÉER UNE GUILDE</span><h2>Créer une guilde</h2><p>Rassemble jusqu’à 50 joueurs autour de tes univers préférés.</p><form data-guild-form="create"><label>Nom de la guilde<input name="name" required minlength="3" maxlength="32" placeholder="Nom de ta guilde"></label><label>Description<textarea name="description" maxlength="160" placeholder="Présente ta guilde en quelques mots."></textarea></label><button class="guild-primary" '+off+'>Créer ma guilde ↗</button></form></section><section class="guild-panel"><span class="guild-kicker">REJOINDRE UNE GUILDE</span><h2>Rejoindre par code</h2><p>Entre le code partagé par le chef ou un membre.</p><form data-guild-form="join"><label>Code d’invitation<input name="code" required minlength="12" maxlength="12" placeholder="12 caractères" autocomplete="off"></label><button class="guild-primary" '+off+'>Rejoindre →</button></form><div class="guild-perks"><span>◈ Chat privé</span><span>番 Classement du clan</span></div></section></div><section class="guild-panel guild-directory"><header><h2>Annuaire des guildes</h2><button data-guild-refresh>Actualiser ↻</button></header>'+(guildUI.data?.directory?.length?'<div>'+guildUI.data.directory.map(g=>'<article><span class="guild-mini-blazon">♜</span><div><h3>'+escapeHTML(g.name)+'</h3><p>'+escapeHTML(g.description)+'</p><small>'+g.members+' / 50 membres</small></div><button data-guild-join="'+escapeHTML(g.code)+'">Rejoindre ↗</button></article>').join('')+'</div>':'<p class="guild-empty">'+(online?'Aucune guilde à afficher pour le moment. Crée la première.':'Les guildes des joueurs apparaîtront ici sur le site en ligne.')+'</p>')+'</section>';}
function guildRememberDrafts(){if(typeof document.querySelectorAll!=='function')return;document.querySelectorAll('[data-guild-form] [name]').forEach(i=>{if(i.closest('#guildCreateDialog'))return;const key=i.closest('[data-guild-form]').dataset.guildForm+':'+i.name;guildUI.drafts[key]=i.value;});}
function guildRestoreDrafts(){document.querySelectorAll('[data-guild-form] [name]').forEach(i=>{const key=i.closest('[data-guild-form]').dataset.guildForm+':'+i.name;if(Object.hasOwn(guildUI.drafts,key)&&(!i.options||[...i.options].some(o=>o.value===guildUI.drafts[key])))i.value=guildUI.drafts[key];});}
function guildUpdateControls(){document.querySelectorAll('[data-guild-form] button[type="submit"], [data-guild-form] button:not([type]),[data-guild-action]').forEach(b=>b.disabled=guildUI.busy||!!guildUI.pending||guildUI.needsSync||b.hasAttribute('data-unavailable'));}
function guildRoomHTML(){const d=guildUI.data,tab=guildUI.roomTab==='members'?'members':'chat';return '<nav class="guild-room-tabs" aria-label="Salon de guilde">'+[['chat','Discussion'],['members','Membres · '+d.members.length]].map(([id,label])=>'<button data-guild-room-tab="'+id+'" aria-pressed="'+(tab===id)+'">'+label+'</button>').join('')+'</nav><div class="guild-room guild-room-v2" data-room-tab="'+tab+'"><section class="guild-panel guild-chat" '+(tab==='members'?'hidden':'')+'><header><div><h2>La discussion</h2></div><button data-guild-refresh aria-label="Actualiser le tchat">↻</button></header><div class="guild-feed-wrap"><div id="guildFeed" class="guild-feed" aria-label="Messages" aria-live="polite">'+guildFeed()+'</div><button type="button" id="guildJump" class="guild-jump" hidden><span>Revenir en bas</span> <i aria-hidden="true">↓</i></button></div><form data-guild-form="message" class="guild-composer"><input name="body" required maxlength="500" autocomplete="off" enterkeyhint="send" placeholder="Écris à ta guilde…" aria-label="Message à la guilde"><span class="guild-count" aria-hidden="true"></span><button type="submit" class="guild-primary guild-send" aria-label="Envoyer le message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6l-.1 6.5L15 12 3.3 13.9z" fill="currentColor"/></svg><b>Envoyer</b></button></form></section>'+(tab==='members'?'<section class="guild-panel guild-member-panel"><header><h2>L’équipe</h2><small id="guildMemberCountAside">'+d.members.length+' / 50 membres</small></header><div id="guildMembers">'+guildMembers()+'</div><details class="guild-leave"><summary>Quitter la guilde</summary><p>Le chef transmet sa place au membre le plus ancien.</p><button data-guild-action="leave">Confirmer mon départ</button></details></section>':'<aside class="guild-room-info gv3-aside"><section><header><h3 class="gv6-side-title">L’équipe</h3><button class="gv3-link" data-guild-room-tab="members">Tout voir ('+d.members.length+')</button></header><div class="gv3-member-preview">'+[...d.members].sort((a,b)=>b.owner-a.owner).slice(0,6).map(m=>'<div title="'+escapeHTML(m.name)+'" style="--mc:'+guildMemberColor(m.id)+'"'+(m.pid&&m.id!==d.me?' data-player-pid="'+escapeHTML(String(m.pid))+'" title="Voir le profil de '+escapeHTML(m.name)+'"':'')+'>'+guildMemberAvatar(m)+'<span>'+escapeHTML(m.name)+'</span>'+(m.owner?'<i aria-label="Chef">👑</i>':'')+'</div>').join('')+'</div></section><small>Le chat s’actualise automatiquement.</small></aside>')+'</div>';}
async function loadGuilds(full=false){guildPolledAt=Date.now();if(guildUI.loading||guildUI.busy||guildUI.pending||guildUI.needsSync||!guildOnline())return;guildUI.loading=true;const version=++guildUI.readVersion;try{const r=await fetch('/api/guilds'+(!guildUI.catalog.length?'?catalog=1':''),{credentials:'same-origin',signal:AbortSignal.timeout(15000)}),data=await r.json();if(!r.ok)throw Error(data.error||'Connexion indisponible.');if(version!==guildUI.readVersion||guildUI.busy)return;const old=guildUI.data?.guild?.id;guildUI.data=data;if(data.catalog){guildUI.catalog=data.catalog;guildUI.catalogVersion=data.catalogVersion;}else if(guildUI.catalogVersion!==data.catalogVersion){guildUI.catalog=[];guildUI.catalogVersion=null;full=true;}guildUI.error='';if(view==='guilds'){if(full||old!==data.guild?.id)renderGuilds();else guildPaintFeed();}}catch(e){guildUI.error=e.message;if(view==='guilds'){if(!guildUI.data)renderGuilds();else guildPaintFeed();}}finally{guildUI.loading=false;}}
async function guildAction(payload,retry=false){if(guildUI.busy)return;if(!guildOnline()){notify('Les guildes sont disponibles sur le site en ligne.');return;}guildRememberDrafts();guildUI.readVersion++;guildUI.busy=true;guildUI.error='';guildUpdateControls();const inventory=!globalThis.yuroDemoGuild&&['leave','kick'].includes(payload?.action||guildUI.pending?.action);let sent=false;try{
 if(!retry){if(inventory){
 let ready=false;for(let i=0;i<4&&!ready;i++){await flushCloudSave();ready=cloudSaveState.configured&&!cloudSaveState.blocked&&!cloudSaveState.error&&cloudSaveState.fingerprint===JSON.stringify(cloudSnapshot());if(!ready)await new Promise(r=>setTimeout(r,700));}if(!ready)throw Error('Ta progression se sauvegarde encore, réessaie dans quelques secondes.');}guildUI.pending={...payload,requestId:crypto.randomUUID(),catalogVersion:guildUI.catalogVersion,expectedRevision:cloudSaveState.revision};}
 if(!guildUI.pending)throw Error('Aucune demande à vérifier.');if(inventory)globalThis.yuroMarketBusy=true;guildPaintFeed();sent=true;const r=await fetch('/api/guilds',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(guildUI.pending),signal:AbortSignal.timeout(20000)}),data=await r.json();if(!r.ok){if(r.status<500)guildUI.pending=null;if(data.code==='catalog-conflict')guildUI.catalog=[];if(data.code==='save-conflict')await cloudReplaceAndReload(await cloudApi('/api/save'),{explicit:true});throw Error(data.error||'Action indisponible.');}
 guildUI.pending=null;guildUI.data=data;if(payload?.action==='message'){const input=document.querySelector('[data-guild-form="message"] [name="body"]');if(input&&input.value.trim()===payload.body.trim())input.value='';delete guildUI.drafts['message:body'];}if(inventory)await guildSyncInventory();guildUI.busy=false;if(view==='guilds')renderGuilds();notify('✓ Guilde mise à jour.');
 }catch(e){if(inventory&&sent&&guildUI.pending){cloudSaveState.blocked=true;guildUI.needsSync=true;}guildUI.error=e.message+(guildUI.pending?' Ta demande est conservée : utilise « Vérifier ma demande ».':'');if(view==='guilds'){const status=$('guildStatus');if(status){status.textContent=guildUI.error;if(guildUI.pending){const b=document.createElement('button');b.textContent='Vérifier ma demande';b.dataset.guildRetry='';status.append(b);}else if(inventory){const b=document.createElement('button');b.textContent='Actualiser ma sauvegarde';b.dataset.guildSync='';status.append(b);}}}}finally{guildUI.busy=false;if(inventory)globalThis.yuroMarketBusy=false;guildUpdateControls();}}
if(!globalThis.__yuroSkip)try{document.addEventListener('submit',e=>{const f=e.target.closest('[data-guild-form]');if(!f||view!=='guilds')return;e.preventDefault();if(guildUI.pending){notify('Vérifie ta demande précédente avant de continuer.');return;}const b=Object.fromEntries(new FormData(f));b.action=f.dataset.guildForm;guildAction(b);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{if(view!=='guilds')return;const b=e.target.closest('button');if(!b||b.disabled)return;if(b.hasAttribute('data-guild-copy'))navigator.clipboard.writeText(guildUI.data.guild.code).then(()=>notify('Code copié ✓')).catch(()=>notify('Code : '+guildUI.data.guild.code));if(b.hasAttribute('data-guild-sync'))guildSyncInventory().then(()=>{guildUI.error='';if(view==='guilds')renderGuilds();}).catch(()=>notify('Sauvegarde encore indisponible. Réessaie dans un instant.'));if(b.hasAttribute('data-guild-refresh'))loadGuilds(true);if(b.hasAttribute('data-guild-retry'))guildAction(null,true);if(b.dataset.guildJoin)guildAction({action:'join',code:b.dataset.guildJoin});if(b.dataset.guildAction){if(guildUI.pending){notify('Vérifie ta demande précédente.');return;}guildAction({action:b.dataset.guildAction,id:b.dataset.id});}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
const guildPreviousRender=renderView;
if(!globalThis.__yuroSkip)try{renderView=function(){if(view==='guilds')renderGuilds();else guildPreviousRender();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
let guildNav;
if(!globalThis.__yuroSkip)try{guildNav=document.createElement('button');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{guildNav.className='nav-item';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{guildNav.dataset.view='guilds';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{guildNav.innerHTML='<span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3 21 6v6c0 5-9 9-9 9s-9-4-9-9V6Z"/><path d="m8 8 8 8m0-8-8 8"/></svg></span><span class="nav-copy"><b>GUILDS</b><em>Chat &amp; clan</em></span>';
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
let guildNavAnchor;
if(!globalThis.__yuroSkip)try{guildNavAnchor=document.querySelector('.sidebar [data-view="evolution"]');
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{if(guildNavAnchor)guildNavAnchor.after(guildNav);else document.querySelector('.sidebar nav')?.append(guildNav);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
var guildPolledAt=guildPolledAt||0;
if(!globalThis.__yuroSkip)try{setInterval(()=>{if(view!=='guilds'||document.visibilityState!=='visible'||(typeof yuroPlayerIdle==='function'&&yuroPlayerIdle()))return;const every=guildUI.data?.guild?15000:90000;if(Date.now()-guildPolledAt<every)return;guildPolledAt=Date.now();loadGuilds();},5000);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{if(location.hash==='#guilds')switchView('guilds',{scroll:false});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest('[data-guild-room-tab]');if(!b||view!=='guilds')return;guildUI.roomTab=b.dataset.guildRoomTab;renderGuilds();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('scroll',e=>{if(e.target?.id==='guildFeed')guildJumpState(false);},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest?.('#guildJump');if(!b)return;const f=$('guildFeed');if(f)f.scrollTo({top:f.scrollHeight,behavior:'smooth'});delete b.dataset.fresh;b.hidden=true;});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{const i=e.target.closest?.('[data-guild-form="message"] [name="body"]');if(!i)return;const c=i.form?.querySelector('.guild-count');if(c){const n=i.value.length;c.textContent=n>=400?n+' / 500':'';c.classList.toggle('is-max',n>=490);}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guilds.js");}
/* guild-demo.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof location==='undefined'||!(/^yuro-git-[a-z0-9-]+\.vercel\.app$/.test(location.hostname)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname)))return; 
 
 if(typeof guildOnline==='function')guildOnline=function(){return true;};
 globalThis.yuroDemoGuild=true;
 const KEY='yuro-demo-guild-v1',ME='demo-me-0000-0000-000000000000';
 const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.guild)return s;}catch{}return null;};
 const store=s=>{try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}};
 const now=()=>new Date().toISOString(),uid=()=>('d'+Math.random().toString(16).slice(2)+'0000000000000000').slice(0,32);
 function fresh(){const name=(typeof state!=='undefined'&&(state.profile?.name||state.profile?.pseudo))||'Toi';const t=Date.now();
  return {left:false,guild:{id:'demo-guild-0000-0000-000000000000',code:'DEMO',name:'Les Sentinelles du Soleil',color:'#f4c64d',owner:true,emblem:'flame',description:'Guilde de démonstration — visible seulement sur le site d’aperçu.'},
   members:[{id:ME,pid:'',name,owner:true,avatar:''},{id:'demo-a',pid:'',name:'Kaito',owner:false,avatar:''},{id:'demo-b',pid:'',name:'Mira',owner:false,avatar:''},{id:'demo-c',pid:'',name:'Ren',owner:false,avatar:''}],
   messages:[{id:uid(),at:new Date(t-3600e3).toISOString(),author:'demo-a',name:'Kaito',body:'Bienvenue dans la guilde de démo ! 🔥',mine:false,pid:'',avatar:''},{id:uid(),at:new Date(t-1800e3).toISOString(),author:'demo-b',name:'Mira',body:'Ici tout reste sur l’aperçu, rien ne part sur le vrai site.',mine:false,pid:'',avatar:''}]};}
 let demo=load()||fresh();store(demo);
 const json=(d,status=200)=>new Response(JSON.stringify(d),{status,headers:{'Content-Type':'application/json'}});
 const realFetch=window.fetch.bind(window);
 async function payload(url){let base={};try{const r=await realFetch(url,{credentials:'same-origin',cache:'no-store'});if(r.ok)base=await r.json();}catch{}
  if(demo.left)return base;const seed={[ME]:[1180,14,6,typeof state!=='undefined'?Number(state.ki)||0:0,typeof state!=='undefined'&&state.qty?Object.values(state.qty).filter(n=>n>0).length:0],'demo-a':[1325,31,12,52000,410],'demo-b':[1090,9,8,18000,265],'demo-c':[1240,22,15,8600,198]};const memberStats=demo.members.map((m,i)=>{const v=seed[m.id]||[1000,0,0,0,0];return {id:m.id,elo:v[0],wins:v[1],losses:v[2],draws:0,ki:v[3],owned:v[4],joined:new Date(Date.now()-(i+1)*86400000*7).toISOString()};});return {...base,me:ME,guild:demo.guild,members:demo.members,messages:demo.messages,offers:[],memberStats};}
 window.fetch=async function(input,init){const url=typeof input==='string'?input:input?.url||'';
  if(!/^\/api\/guilds(?:\?|$)/.test(url.replace(location.origin,'')))return realFetch(input,init);
  const method=(init?.method||'GET').toUpperCase();if(method==='GET')return json(await payload(url));
  let b={};try{b=JSON.parse(init?.body||'{}');}catch{}
  if(b.action==='style'){const st=typeof normalizeGuildStyle==='function'?normalizeGuildStyle(b.style):null;if(!st)return json({error:'Personnalisation invalide.'},400);demo.guild.style=st;store(demo);return json({ok:true,style:st});}
  if(b.action==='avatar'){demo.guild.avatar=b.image||undefined;store(demo);return json({ok:true,avatar:b.image||null});}
  if(b.action==='message'){const body=String(b.body||'').trim().slice(0,400);if(body){const me=demo.members.find(m=>m.id===ME);demo.messages.push({id:uid(),at:now(),author:ME,name:me?.name||'Toi',body,mine:true,pid:'',avatar:''});demo.messages=demo.messages.slice(-60);}}
  else if(b.action==='leave'){demo.left=true;}
  else if(b.action==='kick'){demo.members=demo.members.filter(m=>m.id!==b.member||m.id===ME);}
  else if(b.action==='create'||b.action==='join'){demo=fresh();if(b.action==='create'&&typeof b.name==='string'&&b.name.trim().length>=3){demo.guild.name=b.name.trim().slice(0,32);demo.guild.description=String(b.description||demo.guild.description).slice(0,160);if(b.color)demo.guild.color=b.color;if(b.emblem)demo.guild.emblem=b.emblem;}}
  else return json({error:'Les échanges sont désactivés dans la guilde de démonstration.'},400);
  store(demo);return json(await payload('/api/guilds'));};
 window.yuroDemoGuildReset=()=>{demo=fresh();store(demo);};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-demo.js");}
/* pack-presentation.js */
globalThis.__yuroSkip=0;
const packVisualTiers={Commun:{color:'#a5b4c9',glyph:'凡',short:'C'},Rare:{color:'#4099ff',glyph:'希',short:'R'},Épique:{color:'#b466ff',glyph:'紫',short:'SR'},Légendaire:{color:'#ffc642',glyph:'伝',short:'SSR'},Mythique:{color:'#db80ff',glyph:'幻',short:'UR'},Secret:{color:'#ff405f',glyph:'秘',short:'LR'},Exclusive:{color:'#44edaa',glyph:'極',short:'EX'},Transcendant:{color:'#9eefff',glyph:'神',short:'TRS'}};
function packVisualTier(card){const r=card?.rarity,t=packVisualTiers[r]||packVisualTiers.Commun;return {...t,color:(typeof rarityColors!=='undefined'&&rarityColors[r])||t.color,glyph:(typeof cardRarityKanji!=='undefined'&&cardRarityKanji[r])||t.glyph};}
const packMysteryTier={color:'#d8b25e',glyph:'運',short:'?'};
function packSummaryFan(){return packFlow.phase==='summary'&&currentPull.length===5;}
function packSummaryFanOrder(){const o=packSummaryOrder();return [o[3],o[1],o[0],o[2],o[4]];}
let packTileStatsFlow,packTileStatsMemo;
if(!globalThis.__yuroSkip)try{packTileStatsFlow=null;
packTileStatsMemo=new Map();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-presentation.js");}
function packTileStats(c){if(packTileStatsFlow!==packFlow){packTileStatsFlow=packFlow;packTileStatsMemo=new Map();}const k=c.id+'|'+c.rarity+'|'+(c.transcendentEdition||'');if(!packTileStatsMemo.has(k))packTileStatsMemo.set(k,typeof storyUnit==='function'?storyUnit(c):null);return packTileStatsMemo.get(k);}
function packSummaryTileHTML(index){
 const base=cardById(currentPull[index]),c=base?.rarity==='Transcendant'?{...base,transcendentEdition:typeof transcendentPullNumbers!=='undefined'?transcendentPullNumbers.get(index):null}:base;if(!c)return '';
 const shown=packFlow.revealed.has(index),t=packVisualTier(c),fresh=packFlow.fresh[index],stats=packTileStats(c);
  
 const best=packFlow.phase==='summary'&&currentPull.length>1&&typeof packSummaryOrder==='function'&&packSummaryOrder()[0]===index;
 const fanSlot=packSummaryFan()?packSummaryFanOrder().indexOf(index)-2:null;
 return (fanSlot!==null?'<span class="pack-fan-slot" style="--slot:'+fanSlot+';--abs:'+Math.abs(fanSlot)+'"><span class="pack-fan-lift">':'')+'<button class="reveal-card pack-summary-tile '+(best?(fanSlot!==null?'pack-fan-best ':'pack-summary-best '):'')+(c.rarity==='Mythique'?'mythic-summary ':'')+(shown?'revealed':'big-pull-hidden')+'" data-reveal="'+index+'" data-tilt style="--r:'+t.color+';--tile-color:'+t.color+'" aria-label="'+escapeHTML(shown?c.name+', '+c.rarity:'Carte mystère : touche pour révéler')+'" aria-pressed="'+shown+'"><span class="reveal-inner"><span class="reveal-back" aria-hidden="'+shown+'"><span class="yuro-card-back-art"><img src="assets/card-back-yuro-v5.svg" alt="Dos de carte YURO" decoding="async" draggable="false"></span><b>À RÉVÉLER</b></span><span class="reveal-front" aria-hidden="'+!shown+'"><span class="summary-card-top"><strong>'+escapeHTML(c.name)+'</strong><span title="'+escapeHTML(c.rarity)+'">'+t.short+'</span></span><span class="summary-card-art"><img src="'+escapeHTML(typeof cardThumb==='function'?cardThumb(c.image):c.image)+'" data-full="'+escapeHTML(c.image)+'" alt="" loading="eager" draggable="false"><span>'+escapeHTML(typeof serial==='function'?serial(c.id):'#'+c.id)+(c.transcendentEdition?' · N° '+c.transcendentEdition:'')+'</span></span><span class="summary-card-series">'+escapeHTML(c.series)+'</span><span class="summary-card-stats"><span>PV <b>'+Number(stats?.maxHp||cardVisualIdentity(c).hp)+'</b></span><span>ATQ <b>'+Number(stats?.attack||stats?.atk||0)+'</b></span></span></span></span>'+(best?'<span class="summary-best-ribbon" aria-hidden="true">✦ Meilleure carte</span><span class="summary-best-aura" aria-hidden="true"></span>':'')+'<span class="summary-copy-tag '+(fresh?'is-new':'')+'">'+(shown?(fresh?'Nouveau':'Doublon'):'Mystère')+'</span></button>'+(fanSlot!==null?'</span></span>':'');
}
function updatePackPresentation(){
 const d=$('packDialog');if(!d||!currentPull.length||!['review','summary'].includes(packFlow.phase))return;
 const summary=packFlow.phase==='summary',order=packSummaryOrder(),card=cardById(currentPull[summary?order[0]:packFlow.index]),shown=summary||packFlow.revealed.has(packFlow.index),tier=shown?packVisualTier(card):packMysteryTier;
 d.classList.add('pack-color-presentation');d.classList[summary&&packSummaryFan()?'add':'remove']('pack-fan');d.style.setProperty('--pack-theme',tier.color);d.dataset.packVisualRarity=shown?card.rarity:'mystery';
 let scene=$('packRarityScenery');if(!scene){scene=document.createElement('div');scene.id='packRarityScenery';scene.className='pack-rarity-scenery';scene.setAttribute('aria-hidden','true');scene.innerHTML='<span class="pack-rarity-kanji"></span><i class="pack-halo halo-one"></i><i class="pack-halo halo-two"></i>';d.prepend(scene);}
 scene.querySelector('.pack-rarity-kanji').textContent=shown?tier.glyph:'運';
 let recap=$('packOpeningRecap');if(!recap){recap=document.createElement('div');recap.id='packOpeningRecap';$('revealHint').after(recap);}recap.hidden=!summary;
 if(summary){
  document.querySelectorAll('#packCards .pack-summary-tile').forEach(b=>{const i=Number(b.dataset.reveal),tag=b.querySelector('.summary-copy-tag'),visible=packFlow.revealed.has(i);if(tag){tag.textContent=visible?(packFlow.fresh[i]?'Nouveau':'Doublon'):'Mystère';tag.classList.toggle('is-new',visible&&!!packFlow.fresh[i]);}});
  const booster=typeof activeBooster==='function'?activeBooster():null,fresh=packFlow.fresh.filter(Boolean).length,duplicates=currentPull.length-fresh,best=cardById(currentPull[order[0]]),bestTier=packVisualTier(best),names={multivers:'Multivers',eclipse:'Éclipse','secret-dev':'Cosmic · DEV'};
   const hw=typeof packOpeningId!=='undefined'&&packOpeningId==='hw26';$('packTitle').textContent=hw?(currentPull.length>5?Math.ceil(currentPull.length/5)+' citrouilles d’Halloween':'Citrouille d’Halloween'):(typeof packOpeningId!=='undefined'&&packOpeningId==='prestige'?'Prestige':names[booster?.id]||booster?.name||'Ton ouverture');$('revealHint').textContent=Math.ceil(currentPull.length/5)+(hw?' citrouille':' booster')+(currentPull.length>5?'s':'')+' · '+currentPull.length+' cartes';
  recap.innerHTML='<span class="pack-best-pull" style="--best:'+bestTier.color+'">'+(best?.rarity==='Secret'?'✦ Tirage royal':best?.rarity==='Transcendant'?'✧ Une découverte transcendante':['Légendaire','Mythique'].includes(best?.rarity)?'✦ Un tirage chanceux':'✧ Ta collection s’agrandit')+'</span><p class="pack-fan-counts">'+fresh+' nouvelle'+(fresh>1?'s':'')+' carte'+(fresh>1?'s':'')+(duplicates?', '+duplicates+' doublon'+(duplicates>1?'s':''):'')+'</p><div class="pack-recap-counts"><span><b>'+fresh+'</b> nouvelle'+(fresh>1?'s':'')+'</span><i></i><span><b>'+duplicates+'</b> doublon'+(duplicates>1?'s':'')+'</span><i></i><span>Plus rares en premier ↓</span></div>';
 }
}
const packOriginalPresentation=pullPresentationHTML;
if(!globalThis.__yuroSkip)try{pullPresentationHTML=function(index,position=index){return packFlow.phase==='summary'?packSummaryTileHTML(index):packOriginalPresentation(index,position);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-presentation.js");}
const packOriginalLabels=updatePackReviewLabels;
if(!globalThis.__yuroSkip)try{updatePackReviewLabels=function(){packOriginalLabels();updatePackPresentation();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-presentation.js");}
const packOriginalCancel=cancelPackReview;
if(!globalThis.__yuroSkip)try{cancelPackReview=function(){packOriginalCancel();$('packDialog')?.classList.remove('pack-color-presentation','pack-fan');};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-presentation.js");}
if(!globalThis.__yuroSkip)try{if(typeof packSummaryPageIndices==='function'){const packOriginalPageIndices=packSummaryPageIndices;packSummaryPageIndices=function(){return packSummaryFan()?packSummaryFanOrder():packOriginalPageIndices();};}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-presentation.js");}
if(!globalThis.__yuroSkip)try{if(typeof document.addEventListener==='function')document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;const slot=e.target.closest?.('#packDialog.pack-fan .pack-fan-slot');if(!slot)return;document.querySelectorAll('#packDialog .pack-fan-slot.is-front').forEach(x=>{if(x!==slot)x.classList.remove('is-front');});slot.classList.add('is-front');});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-presentation.js");}
/* experience-refinement.js */
globalThis.__yuroSkip=0;
let packSceneryKey='';
const basePackReviewInit=initializePackReview;
if(!globalThis.__yuroSkip)try{initializePackReview=function(fresh){packSceneryKey='';return basePackReviewInit(fresh);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"experience-refinement.js");}
const basePackPresentationUpdate=updatePackPresentation;
if(!globalThis.__yuroSkip)try{updatePackPresentation=function(){basePackPresentationUpdate();const scene=$('packRarityScenery'),glyph=scene?.querySelector('.pack-rarity-kanji'),key=packFlow.phase+':'+packFlow.index+':'+$('packDialog')?.dataset.packVisualRarity;if(!glyph||key===packSceneryKey)return;packSceneryKey=key;glyph._appearance?.cancel();if(!reducedMotion()&&glyph.animate) glyph._appearance=glyph.animate([{opacity:0,transform:'scale(.96)'},{transform:'scale(1)'}],{duration:850,easing:'cubic-bezier(.2,.65,.3,1)'});};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"experience-refinement.js");}
function packFoley(type){const kind={summary:'pack-summary',page:'page',hover:'hover-tile'}[type];if(kind&&typeof yuroSfx==='function')yuroSfx(kind);}
const basePackSwitchSound=playCardSwitchSound;
if(!globalThis.__yuroSkip)try{playCardSwitchSound=function(){basePackSwitchSound();if($('packDialog')?.open)packFoley('step');};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"experience-refinement.js");}
const baseTearFoley=playPackTearSound;
if(!globalThis.__yuroSkip)try{playPackTearSound=function(){baseTearFoley();packFoley('open');};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"experience-refinement.js");}
let packSummaryWasVisible=false;
const basePackReviewRender=renderPackReview;
if(!globalThis.__yuroSkip)try{renderPackReview=function(){basePackReviewRender();const summary=packFlow.phase==='summary';if(summary&&!packSummaryWasVisible&&$('packDialog')?.open)packFoley('summary');packSummaryWasVisible=summary;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"experience-refinement.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest('[data-summary-page]');if(b&&!b.disabled&&$('packDialog')?.open)packFoley('page');});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"experience-refinement.js");}
let packHoverSoundAt=0;
if(!globalThis.__yuroSkip)try{document.addEventListener('pointerover',e=>{if(packFlow.phase!=='summary'||!$('packDialog')?.open)return;const tile=e.target.closest('.pack-summary-tile');if(!tile||tile.contains(e.relatedTarget)||Date.now()-packHoverSoundAt<140)return;packHoverSoundAt=Date.now();packFoley('hover');});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"experience-refinement.js");}
/* guild-hub.js */
globalThis.__yuroSkip=0;
let guildHubTab='home',guildHubRank='elo',guildHubSearch='';
const guildHubColors=['#c2ee45','#f4c64d','#55d6ee','#ad8cff','#ff7f91','#f0f0f0'];
function guildEmblemHTML(type='shield'){const shapes={shield:'<path d="M60 9 101 24v31c0 30-41 55-41 55S19 85 19 55V24Z"/><path class="gh-icon-facet" d="M60 19v78S29 77 29 54V31Z"/>',star:'<path d="m60 8 15 31 35 5-25 25 6 36-31-17-31 17 6-36L10 44l35-5Z"/><path class="gh-icon-facet" d="m60 8 0 53-31 44 6-36L10 44l35-5Z"/>',flame:'<path d="M65 7c6 29 32 37 32 64a37 37 0 0 1-74 0c0-19 13-33 27-48-2 18 2 26 7 28 12-13 11-28 8-44Z"/><path class="gh-icon-facet" d="M61 48c5 19 18 24 18 38a19 19 0 0 1-38 0c0-13 12-24 20-38Z"/>',crown:'<path d="m17 36 23 18 20-34 20 34 23-18-10 57H27Z"/><path class="gh-icon-facet" d="m17 36 23 18 20-34v73H27Z"/><path d="M27 102h66" fill="none"/>'};return '<svg viewBox="0 0 120 120" aria-hidden="true">'+(shapes[type]||shapes.shield)+'</svg>';}
function guildHubDecor(){return '<svg class="gh-ornament" viewBox="0 0 320 420" aria-hidden="true"><path d="M-80 270C-20 90 240 60 270 190S90 380 100 245s170-65 240-20M-75 300C-10 130 200 110 225 200S135 340 140 260s130-40 200 0M-80 350C30 190 150 180 178 230s-10 95-35 72M-40 40C130-45 230 20 210 78S95 130 112 62s112-40 208 0"/></svg>';}
function guildHubHeader(title,description){const home=guildHubTab==='home';const words=String(title).replace(/\.$/,'').split(' '),last=words.pop(),dot=/\.$/.test(title)?'.':'';
 const chips=home?'<ul class="gh-chips"><li><b>50</b> membres maximum</li><li><b>◉</b> Chat privé</li><li><b>番</b> Classement du clan</li></ul>':'';
 return '<header class="gh-header gh-hero'+(home?' is-home':'')+'"><div class="gh-hero-copy"><span class="gh-kicker"><b aria-hidden="true">団</b>YURO · GUILDES</span><h1>'+escapeHTML(words.join(' '))+' <em>'+escapeHTML(last)+'</em>'+dot+'</h1><p>'+description+'</p>'+chips+(guildUI.data?.guild?'<button class="gh-quiet" data-gh-room>Retour à ma guilde →</button>':'')+'</div><div class="gh-hero-art" aria-hidden="true"><i class="gh-ring r1"></i><i class="gh-ring r2"></i><span class="gh-orb">'+guildEmblemHTML('shield')+'</span><span class="gh-kanji">仲間</span></div></header>';}
function guildHubHomeHTML(){return guildHubHeader('Ta guilde. Ton équipe.','Crée un groupe, rejoins des collectionneurs et discute avec ton clan.')+'<div class="gh-choices">'+[['create','shield','Créer une guilde','Choisis ton blason. Rassemble ton équipe.','#f4c64d','FONDER'],['join','flame','Rejoindre une guilde','Trouve une guilde publique ou utilise un code.','#c2ee45','EXPLORER'],['ranking','star','Classement','Les guildes qui dominent le mode classé.','#55d6ee','DÉCOUVRIR']].map(([tab,icon,title,copy,color,action])=>'<button class="gh-choice" data-gh-tab="'+tab+'" style="--gh:'+color+'">'+guildHubDecor()+'<span class="gh-choice-label">'+action+'</span><span class="gh-choice-icon">'+guildEmblemHTML(icon)+'</span><span class="gh-choice-copy"><strong>'+title+'</strong><small>'+copy+'</small></span><span class="gh-choice-arrow">↗</span></button>').join('')+'</div><div class="gh-bottom-note"><span>50 membres maximum par guilde</span><span>Chat privé · Classement du clan</span></div>';}
function guildHubBackHTML(){return '<button class="gh-back" data-gh-tab="home">← Toutes les options</button>';}
function guildCandidateList(){const q=guildHubSearch.toLocaleLowerCase('fr');return (guildUI.data?.directory||[]).filter(g=>g.name.toLocaleLowerCase('fr').includes(q));}
function guildPublicRowsHTML(){const list=guildCandidateList();return list.length?list.map(g=>'<article class="gh-public-row">'+guildSmallMark(g)+'<div><h3>'+escapeHTML(g.name)+'</h3><p>'+escapeHTML(g.description||'Guilde publique')+'</p></div><span class="gh-member-count">'+g.members+' <small>/ 50</small></span><button data-guild-join="'+escapeHTML(g.code)+'" '+(!guildOnline()||guildUI.data?.guild?'disabled':'')+'>Rejoindre →</button></article>').join(''):'<div class="gh-empty"><b>Aucune guilde à afficher</b><p>'+(!guildOnline()?'Les guildes publiques apparaîtront après connexion sur le site en ligne.':'Essaie un autre nom ou crée ta propre guilde.')+'</p></div>';}
function guildSmallMark(g){const a=typeof g.avatar==='string'&&/^\/api\/guilds\/emblem\?g=[a-f0-9-]{36}&v=\d+$/.test(g.avatar)?g.avatar:'';return '<span class="gh-small-emblem'+(a?' has-photo':'')+'" style="--gh:'+guildHubSafeColor(g.color)+'">'+(a?'<img src="'+escapeHTML(a)+'" alt="" loading="lazy" decoding="async">':guildEmblemHTML(g.emblem))+'</span>';}
function guildHubSafeColor(color){return guildHubColors.includes(color)?color:guildHubColors[0];}
function guildHubJoinHTML(){return guildHubBackHTML()+guildHubHeader('Trouve ton équipe.','Parcours les guildes publiques ou rejoins tes amis avec leur code.')+'<div class="gh-join-layout"><section class="gh-list-panel"><header><label class="gh-search"><span>⌕</span><input id="guildPublicSearch" type="search" maxlength="50" aria-label="Rechercher une guilde publique" placeholder="Rechercher une guilde" value="'+escapeHTML(guildHubSearch)+'"></label><button data-gh-random '+(!guildOnline()||guildUI.data?.guild||!guildCandidateList().length?'disabled':'')+'>Au hasard ↗</button><button data-guild-refresh aria-label="Actualiser les guildes">↻</button></header><div id="guildPublicRows">'+guildPublicRowsHTML()+'</div></section><aside class="gh-code-panel"><span>INVITATION</span><h2>Tu as un code ?</h2><p>Entre le code envoyé par un membre de la guilde.</p><form data-guild-form="join"><input name="code" required minlength="12" maxlength="12" placeholder="Code de la guilde" aria-label="Code de la guilde"><button '+(!guildOnline()||guildUI.data?.guild?'disabled':'')+'>Rejoindre →</button></form></aside></div>';}
function guildHubRankingHTML(){const list=guildHubRank==='elo'?guildUI.data?.eloLeaders:guildUI.data?.winLeaders;return guildHubBackHTML()+guildHubHeader('Les meilleures guildes.','Les résultats classés de chaque membre font avancer toute la guilde.')+'<section class="gh-ranking"><nav aria-label="Classement des guildes"><button data-gh-rank="elo" aria-pressed="'+(guildHubRank==='elo')+'">Elo cumulé</button><button data-gh-rank="wins" aria-pressed="'+(guildHubRank==='wins')+'">Victoires</button></nav><div class="gh-ranking-labels"><span>GUILDE</span><span>MEMBRES</span><span>'+ (guildHubRank==='elo'?'ELO CUMULÉ':'VICTOIRES')+'</span></div>'+(list?.length?list.map(g=>'<article class="gh-rank-row rank-'+Math.min(g.rank,4)+'"><strong class="gh-position">#'+g.rank+'</strong>'+guildSmallMark(g)+'<b>'+escapeHTML(g.name)+'</b><span>'+g.members+' <small>/ 50</small></span><strong class="gh-rank-value">'+Number(guildHubRank==='elo'?g.elo:g.wins).toLocaleString('fr-FR')+'</strong></article>').join(''):'<div class="gh-empty"><b>Le classement attend ses premières guildes.</b><p>'+(!guildOnline()?'Disponible sur le site en ligne, avec les vrais résultats des joueurs.':'Crée ou rejoins une guilde, puis dispute des combats classés.')+'</p></div>')+'<footer>Classement calculé à partir du mode Ranked · les nouveaux membres apportent leurs résultats actuels.</footer></section>';}
function openGuildCreation(){let dialog=$('guildCreateDialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='guildCreateDialog';dialog.className='gh-create-dialog';dialog.setAttribute('aria-labelledby','guildCreateTitle');document.body.append(dialog);}dialog.innerHTML='<header><div><span>FONDER TON ÉQUIPE</span><h2 id="guildCreateTitle">Créer une guilde</h2></div><button data-gh-close aria-label="Fermer la création de guilde">×</button></header><form data-guild-form="create"><div class="gh-create-content"><aside><div id="guildCreateEmblem" class="gh-create-emblem" style="--gh:#c2ee45">'+guildEmblemHTML('shield')+'</div><div class="gh-emblem-options">'+['shield','star','flame','crown'].map((v,i)=>'<label title="'+['Bouclier','Étoile','Flamme','Couronne'][i]+'"><input type="radio" name="emblem" aria-label="'+['Bouclier','Étoile','Flamme','Couronne'][i]+'" value="'+v+'" '+(!i?'checked':'')+'><span>'+guildEmblemHTML(v)+'</span></label>').join('')+'</div></aside><div class="gh-create-fields"><label>Nom<input name="name" required minlength="3" maxlength="32" placeholder="Nom de ta guilde"></label><label>Devise<textarea name="description" maxlength="160" placeholder="Quelques mots pour présenter ton équipe"></textarea></label><fieldset><legend>Couleur du blason</legend><div class="gh-color-options">'+guildHubColors.map((v,i)=>'<label style="--swatch:'+v+'" title="'+['Citron vert','Or','Cyan','Violet','Rose','Blanc'][i]+'"><input type="radio" name="color" aria-label="'+['Citron vert','Or','Cyan','Violet','Rose','Blanc'][i]+'" value="'+v+'" '+(!i?'checked':'')+'><span></span></label>').join('')+'</div></fieldset></div></div><footer><span>Création gratuite · 50 membres maximum</span><button type="button" data-gh-close>Annuler</button><button type="submit" '+(!guildOnline()||guildUI.data?.guild?'disabled':'')+'>Créer ma guilde →</button></footer></form>'+(!guildOnline()?'<p class="gh-local-note">Création disponible après connexion sur le site en ligne.</p>':'');dialog.showModal();}
const guildRoomRender=renderGuilds;
if(!globalThis.__yuroSkip)try{renderGuilds=function(){ if(!guildUI.data&&!guildUI.error&&guildHubTab==='home'&&typeof guildOnline==='function'&&guildOnline()){guildRoomRender();return;}if(guildUI.data?.guild&&guildHubTab==='home'){guildRoomRender();const mark=document.querySelector('.guild-blazon');if(mark&&!guildUI.data.guild.avatar){mark.innerHTML=guildEmblemHTML(guildUI.data.guild.emblem);mark.style.setProperty('--gh',guildHubSafeColor(guildUI.data.guild.color));}const hero=document.querySelector('.guild-hero');if(hero&&!hero.querySelector('[data-gh-tab]')){const b=document.createElement('button');b.dataset.ghTab='ranking';b.className='gh-quiet';b.textContent='Classement des guildes';hero.append(b);}return;}document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');$('viewRoot').innerHTML='<section class="guild-hub">'+(guildHubTab==='join'?guildHubJoinHTML():guildHubTab==='ranking'?guildHubRankingHTML():guildHubHomeHTML())+guildStatus()+'</section>';if(!guildUI.data&&!guildUI.loading&&!guildUI.error&&guildOnline())loadGuilds(true);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-hub.js");}
const guildHubOriginalAction=guildAction;
if(!globalThis.__yuroSkip)try{guildAction=async function(...args){await guildHubOriginalAction(...args);if(guildUI.data?.guild&&['create','join'].includes(args[0]?.action)){guildHubTab='home';$('guildCreateDialog')?.close();if(view==='guilds')renderGuilds();}else if(guildUI.error&&$('guildCreateDialog')?.open){let error=$('guildCreateError');if(!error){error=document.createElement('p');error.id='guildCreateError';error.setAttribute('role','status');$('guildCreateDialog').append(error);}error.textContent=guildUI.error;}};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-hub.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.hasAttribute('data-gh-close')){$('guildCreateDialog')?.close();return;}if(view!=='guilds')return;if(b.dataset.ghTab){if(b.dataset.ghTab==='create'){openGuildCreation();return;}guildHubTab=b.dataset.ghTab;renderGuilds();}if(b.dataset.ghRank){guildHubRank=b.dataset.ghRank;renderGuilds();}if(b.hasAttribute('data-gh-room')){guildHubTab='home';renderGuilds();}if(b.hasAttribute('data-gh-random')){const list=guildCandidateList();if(list.length)guildAction({action:'join',code:list[Math.floor(Math.random()*list.length)].code});}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-hub.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(e.target.id!=='guildPublicSearch')return;guildHubSearch=e.target.value;$('guildPublicRows').innerHTML=guildPublicRowsHTML();const random=document.querySelector('[data-gh-random]');if(random)random.disabled=!guildOnline()||!!guildUI.data?.guild||!guildCandidateList().length;});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-hub.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('change',e=>{if(!e.target.closest('#guildCreateDialog'))return;const form=e.target.form;if(!form)return;const preview=$('guildCreateEmblem');if(e.target.name==='color')preview.style.setProperty('--gh',guildHubSafeColor(e.target.value));if(e.target.name==='emblem')preview.innerHTML=guildEmblemHTML(e.target.value);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-hub.js");}
if(!globalThis.__yuroSkip)try{if(view==='guilds')renderGuilds();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-hub.js");}
/* guild-v5.js */
globalThis.__yuroSkip=0;
const gv5={tab:'home',rank:'elo',filter:'',sort:'role',kick:''};
const gv5Icons={home:'<path d="M4 11.5 12 5l8 6.5V20H4z"/><path d="M10 20v-5h4v5"/>',chat:'<path d="M5 5.5h14v10H10l-4 3.5v-3.5H5z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/>',members:'<path d="M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11z"/><path d="M3.5 19.5c.6-3.3 2.8-5.3 5.5-5.3s4.9 2 5.5 5.3M16 4.8a3 3 0 0 1 0 5.9M17.6 14.4c1.7.6 2.8 2.4 3.1 5.1"/>',ranking:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a2.5 2.5 0 0 0 3 4M16 6h3a2.5 2.5 0 0 1-3 4M12 13v3.5M8.5 20h7M9.5 20l.5-3.5h4l.5 3.5"/>',trades:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',copy:'<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V6a1 1 0 0 1 1-1h9"/>',crown:'<path d="M4 8l4 3.5L12 5l4 6.5L20 8l-1.6 10H5.6z"/>',sword:'<path d="M5 4l9.5 9.5M4 5l1-1 3 .5 10 10-1.8 1.8-10-10z"/><path d="M8.5 15.5 5 19M6.5 14l3.5 3.5"/>',coin:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3H14"/>',cards:'<rect x="4" y="3.5" width="11" height="15" rx="2"/><path d="M18 6.5l1.6.5a1.5 1.5 0 0 1 1 1.9l-3.4 11a1.5 1.5 0 0 1-1.9 1L9 19"/>',camera:'<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.2"/>'};
function gv5Ico(k,size=17){return '<svg class="gv5-ico" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(gv5Icons[k]||'')+'</svg>';}
function gv5Stats(){const s=guildUI.data?.memberStats;const m=new Map();if(Array.isArray(s))for(const x of s)m.set(String(x.id),x);return m;}
function gv5Pid(m){const p=String(m?.pid||'').toLowerCase().replace(/-/g,'');return /^[a-f0-9]{32}$/.test(p)?p:'';}
function gv5Num(n){return (Number(n)||0).toLocaleString('fr-FR');}
function gv5Avatar(m,cls=''){return '<span class="gv5-av '+cls+'" style="--mc:'+guildMemberColor(m.id)+'">'+guildMemberAvatar(m)+'</span>';}
function gv5Ago(at){const t=Date.parse(at);if(!t)return '';const d=Math.floor((Date.now()-t)/86400000);return d<=0?'aujourd’hui':d===1?'hier':d<30?'il y a '+d+' j':'il y a '+Math.floor(d/30)+' mois';}
function gv5RankValue(st,key){if(!st)return 0;return key==='elo'?st.elo:key==='wins'?st.wins:key==='ki'?st.ki:st.owned;}
function gv5Ranked(key){const d=guildUI.data,st=gv5Stats();return [...(d.members||[])].map(m=>({m,st:st.get(String(m.id))})).sort((a,b)=>gv5RankValue(b.st,key)-gv5RankValue(a.st,key)||String(a.m.name).localeCompare(String(b.m.name),'fr'));}
function gv5RankLabel(st,key){if(!st)return '—';if(key==='elo')return gv5Num(st.elo)+' <small>ELO</small>';if(key==='wins')return gv5Num(st.wins)+' <small>V · '+gv5Num(st.losses)+' D</small>';if(key==='ki')return gv5Num(st.ki)+' <small>ki</small>';return gv5Num(st.owned)+' <small>cartes</small>';}
function gv5ProfileAttr(m){const d=guildUI.data,pid=gv5Pid(m);return pid&&m.id!==d.me?' data-gv5-profile="'+pid+'" role="button" tabindex="0" title="Voir le profil de '+escapeHTML(m.name)+'"':'';}
function gv5Hero(){const d=guildUI.data,g=d.guild,owner=d.members.find(m=>m.owner),st=gv5Stats(),avatar=typeof g.avatar==='string'&&/^\/api\/guilds\/emblem\?g=[a-f0-9-]{36}&v=\d+$/.test(g.avatar)?g.avatar:'';
 const elos=d.members.map(m=>st.get(String(m.id))?.elo).filter(Number.isFinite),avg=elos.length?Math.round(elos.reduce((a,b)=>a+b,0)/elos.length):0,wins=[...st.values()].reduce((n,x)=>n+(x.wins||0),0);
 return '<header class="gv5-hero"><div class="gv5-hero-bg" aria-hidden="true"></div><div class="gv5-crest'+(avatar?' has-photo':'')+'">'+(avatar?'<img src="'+escapeHTML(avatar)+'" alt="" decoding="async">':'<span>'+(typeof guildEmblemHTML==='function'?guildEmblemHTML(g.emblem):'♜')+'</span>')+(g.owner?'<label class="gv5-crest-edit" title="Changer la photo"><input type="file" accept="image/png,image/jpeg,image/webp" data-guild-avatar-file hidden>'+gv5Ico('camera',16)+'</label>':'')+'</div>'
  +'<div class="gv5-id"><span class="gv5-kicker">Ta guilde<i aria-hidden="true">ギルド</i></span><h1>'+escapeHTML(g.name)+'</h1><p>'+escapeHTML(g.description||'Une guilde de collectionneurs YURO.')+'</p>'
  +'<div class="gv5-chips"><span>'+gv5Ico('members',15)+'<b>'+d.members.length+'</b>/50</span>'+(owner?'<span>'+gv5Ico('crown',15)+escapeHTML(owner.name)+'</span>':'')+(avg?'<span>'+gv5Ico('sword',15)+'Elo moyen <b>'+gv5Num(avg)+'</b></span>':'')+(wins?'<span>'+gv5Ico('ranking',15)+'<b>'+gv5Num(wins)+'</b> victoires</span>':'')+(g.owner?'<span class="gv5-chief">Tu es le chef</span>':'')+'</div></div>'
  +'<div class="gv5-hero-side"><button class="gv5-code" data-guild-copy title="Copier le code d’invitation"><small>Code d’invitation</small><b>'+escapeHTML(g.code)+'</b><i>'+gv5Ico('copy',13)+' Copier</i></button><div class="gv5-hero-actions"><button data-gh-tab="ranking" class="gv5-ghost">Classement des guildes</button><button data-guild-refresh class="gv5-ghost" title="Actualiser">↻</button></div></div></header>';}
function gv5Tabs(){const d=guildUI.data,unread=(d.messages||[]).filter(m=>!m.mine&&typeof guildSeenMessage==='function'&&!guildSeenMessage(m)).length;
 return '<nav class="gv5-tabs" aria-label="Salle de guilde">'+[['home','home','Aperçu',0],['chat','chat','Discussion',unread],['members','members','Membres',0,d.members.length],['ranking','ranking','Classement',0]].map(([id,ic,label,badge,count])=>'<button data-gv5-tab="'+id+'" aria-pressed="'+(gv5.tab===id)+'"><span aria-hidden="true">'+gv5Ico(ic)+'</span>'+label+(count?'<em>'+count+'</em>':'')+(badge?'<b class="gv5-badge">'+badge+'</b>':'')+'</button>').join('')+'</nav>';}
function gv5Podium(key){const list=gv5Ranked(key).slice(0,3);if(!list.length)return '';const order=[1,0,2].filter(i=>list[i]);
 return '<div class="gv5-podium">'+order.map(i=>{const {m,st}=list[i];return '<article class="gv5-step place-'+(i+1)+'"'+gv5ProfileAttr(m)+'><div class="gv5-step-who">'+gv5Avatar(m,'is-big')+'<b class="gv5-place">'+(i+1)+'</b><h3>'+escapeHTML(m.name)+'</h3><strong>'+gv5RankLabel(st,key)+'</strong></div><div class="gv5-step-block"></div></article>';}).join('')+'</div>';}
function gv5Home(){const d=guildUI.data,st=gv5Stats(),last=(d.messages||[]).slice(-3).reverse();
 const tot=k=>[...st.values()].reduce((n,x)=>n+(Number(x[k])||0),0);
 return '<div class="gv5-home"><section class="gv5-card gv5-top"><header><h2>Les meilleurs de la guilde</h2><button class="gv5-link" data-gv5-tab="ranking">Classement complet</button></header>'+(st.size?gv5Podium('elo'):'<p class="gv5-muted">Les statistiques des membres arrivent dès la prochaine actualisation.</p>')+'</section>'
  +'<section class="gv5-card gv5-totals"><header><h2>La guilde en chiffres</h2></header><div class="gv5-kpis"><div><b>'+d.members.length+'<small>/50</small></b><span>membres</span></div><div><b>'+gv5Num(tot('wins'))+'</b><span>victoires classées</span></div><div><b>'+gv5Num(tot('ki'))+'</b><span>ki cumulés</span></div><div><b>'+gv5Num(tot('owned'))+'</b><span>cartes possédées</span></div></div>'
  +'</section>'
  +'<section class="gv5-card gv5-recent"><header><h2>Derniers messages</h2><button class="gv5-link" data-gv5-tab="chat">Ouvrir la discussion</button></header>'+(last.length?last.map(m=>'<article><b>'+escapeHTML(m.mine?'Toi':m.name)+'</b><p>'+escapeHTML(String(m.body||'').slice(0,140))+'</p><small>'+(typeof guildMessageTime==='function'?guildMessageTime(m.at):'')+'</small></article>').join(''):'<p class="gv5-muted">Aucun message pour l’instant. Écris le premier dans la discussion.</p>')+'</section>'
  +'<section class="gv5-card gv5-quick"><header><h2>Actions rapides</h2></header><div class="gv5-quick-grid"><button data-guild-copy>'+gv5Ico('copy',20)+'<span>Inviter un ami</span><small>Copier le code</small></button><button data-gv5-tab="members">'+gv5Ico('members',20)+'<span>Voir l’équipe</span><small>'+d.members.length+' membres</small></button><button data-gh-tab="ranking">'+gv5Ico('ranking',20)+'<span>Classement</span><small>des guildes</small></button></div></section></div>';}
function gv5Members(){const d=guildUI.data,g=d.guild,st=gv5Stats(),q=gv5.filter.trim().toLowerCase();
 let list=[...(d.members||[])].filter(m=>!q||String(m.name).toLowerCase().includes(q));
 const by={role:(a,b)=>(b.owner-a.owner)||((b.id===d.me)-(a.id===d.me))||String(a.name).localeCompare(String(b.name),'fr'),elo:(a,b)=>(st.get(String(b.id))?.elo||0)-(st.get(String(a.id))?.elo||0),name:(a,b)=>String(a.name).localeCompare(String(b.name),'fr'),recent:(a,b)=>(Date.parse(st.get(String(b.id))?.joined)||0)-(Date.parse(st.get(String(a.id))?.joined)||0)};
 list.sort(by[gv5.sort]||by.role);
 return '<section class="gv5-card gv5-members"><header><h2>L’équipe <small>'+d.members.length+' / 50</small></h2><div class="gv5-tools"><input type="search" data-gv5-filter placeholder="Rechercher un membre…" value="'+escapeHTML(gv5.filter)+'" aria-label="Rechercher un membre"><select data-gv5-sort aria-label="Trier les membres">'+[['role','Rôle'],['elo','Elo'],['name','Nom'],['recent','Arrivée']].map(([v,l])=>'<option value="'+v+'"'+(gv5.sort===v?' selected':'')+'>Tri : '+l+'</option>').join('')+'</select></div></header>'
  +'<div class="gv5-grid">'+(list.length?list.map(m=>{const s=st.get(String(m.id)),me=m.id===d.me,canKick=g.owner&&!me&&!m.owner,confirm=gv5.kick===m.id;
   return '<article class="gv5-member'+(m.owner?' is-owner':'')+(me?' is-me':'')+'"><div class="gv5-member-top"'+gv5ProfileAttr(m)+'>'+gv5Avatar(m)+'<div><b>'+escapeHTML(m.name)+(me?' <em>toi</em>':'')+'</b><small>'+(m.owner?'Chef de guilde':'Membre')+(s?.joined?' · arrivé '+gv5Ago(s.joined):'')+'</small></div></div>'
    +(s?'<dl class="gv5-stats"><div><dt>Elo</dt><dd>'+gv5Num(s.elo)+'</dd></div><div><dt>V / D</dt><dd>'+gv5Num(s.wins)+' / '+gv5Num(s.losses)+'</dd></div><div><dt>Ki</dt><dd>'+gv5Num(s.ki)+'</dd></div><div><dt>Cartes</dt><dd>'+gv5Num(s.owned)+'</dd></div></dl>':'')
    +'<div class="gv5-member-actions">'+(gv5Pid(m)&&!me?'<button class="gv5-ghost" data-gv5-profile="'+gv5Pid(m)+'">Voir le profil</button>':'')+(canKick?(confirm?'<button class="gv5-danger is-confirm" data-gv5-kick="'+escapeHTML(m.id)+'">Confirmer l’exclusion</button><button class="gv5-ghost" data-gv5-kick-cancel>Annuler</button>':'<button class="gv5-danger" data-gv5-kick="'+escapeHTML(m.id)+'">Exclure</button>'):'')+'</div></article>';}).join(''):'<p class="gv5-muted">Aucun membre ne correspond.</p>')+'</div>'
  +'<details class="gv5-leave"><summary>Quitter la guilde</summary><p>Tes propositions en attente seront annulées et tes cartes réservées rendues.'+(g.owner?' Le membre le plus ancien deviendra chef.':'')+'</p><button class="gv5-danger" data-guild-action="leave">Confirmer mon départ</button></details></section>';}
function gv5Ranking(){const key=gv5.rank,list=gv5Ranked(key),st=gv5Stats();
 return '<section class="gv5-card gv5-ranking"><header><h2>Classement de la guilde</h2><nav class="gv5-seg" aria-label="Critère du classement">'+[['elo','sword','ELO'],['wins','ranking','Victoires'],['ki','coin','Fortune'],['owned','cards','Collection']].map(([k,i,l])=>'<button data-gv5-rank="'+k+'" aria-pressed="'+(key===k)+'">'+gv5Ico(i,15)+l+'</button>').join('')+'</nav></header>'
  +(st.size?gv5Podium(key)+'<ol class="gv5-list">'+list.map(({m,st},i)=>'<li class="'+(m.id===guildUI.data.me?'is-me':'')+'"'+gv5ProfileAttr(m)+'><b class="gv5-rank-n">'+(i+1)+'</b>'+gv5Avatar(m)+'<span class="gv5-rank-name">'+escapeHTML(m.name)+(m.owner?' <i title="Chef">👑</i>':'')+'</span><strong>'+gv5RankLabel(st,key)+'</strong></li>').join('')+'</ol>':'<p class="gv5-muted">Le classement apparaît dès que les statistiques des membres sont chargées.</p>')+'</section>';}
function gv5RoomRender(){guildRememberDrafts();const d=guildUI.data,g=d.guild;if(!g){gv5.tab='home';return;}
 document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');
 if(gv5.tab==='trades')gv5.tab='home'; if(gv5.tab==='chat')guildUI.roomTab='chat';
 const body=gv5.tab==='chat'?'<div class="gv5-room">'+guildRoomHTML()+'</div>':gv5.tab==='members'?gv5Members():gv5.tab==='ranking'?gv5Ranking():gv5Home();
 const color=typeof guildHubSafeColor==='function'?guildHubSafeColor(g.color):'#c2ee45';
 $('viewRoot').innerHTML='<section class="guild-page gv5" style="--gh:'+color+'">'+gv5Hero()+guildStatus()+gv5Tabs()+'<div class="gv5-body" data-gv5-view="'+gv5.tab+'">'+body+'</div></section>';
 guildRestoreDrafts();guildUpdateControls();
 if(gv5.tab==='chat'){const feed=$('guildFeed');if(feed)feed.scrollTop=feed.scrollHeight;guildSeenReady=true;}}
const gv5HubRender=renderGuilds;
if(!globalThis.__yuroSkip)try{renderGuilds=function(){if(guildUI.data?.guild&&(typeof guildHubTab==='undefined'||guildHubTab==='home')){gv5RoomRender();return;}gv5HubRender();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v5.js");}
function gv5Open(pid){if(pid&&typeof openSharedPlayerProfile==='function')openSharedPlayerProfile(pid);}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{if(view!=='guilds'||!e.target.closest?.('.gv5'))return;const t=e.target.closest('[data-gv5-tab],[data-gv5-rank],[data-gv5-kick],[data-gv5-kick-cancel],[data-gv5-profile]');if(!t)return;
 if(t.dataset.gv5Tab){gv5.tab=t.dataset.gv5Tab;gv5.kick='';renderGuilds();window.scrollTo?.({top:0,behavior:'smooth'});return;}
 if(t.dataset.gv5Rank){gv5.rank=t.dataset.gv5Rank;renderGuilds();return;}
 if(t.hasAttribute('data-gv5-kick-cancel')){gv5.kick='';renderGuilds();return;}
 if(t.dataset.gv5Kick){const id=t.dataset.gv5Kick;if(gv5.kick!==id){gv5.kick=id;renderGuilds();return;}gv5.kick='';const name=guildUI.data.members.find(m=>m.id===id)?.name||'Ce joueur';guildAction({action:'kick',member:id}).then(()=>{if(!guildUI.error&&!guildUI.data.members.some(m=>m.id===id))notify(name+' a été exclu de la guilde.');});return;}
 if(t.dataset.gv5Profile){e.stopPropagation();gv5Open(t.dataset.gv5Profile);}},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v5.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('keydown',e=>{if(e.key!=='Enter'||view!=='guilds')return;if(e.target.closest?.('button'))return;const t=e.target.closest?.('.gv5 [data-gv5-profile]');if(t){e.preventDefault();gv5Open(t.dataset.gv5Profile);}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v5.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{const f=e.target.closest?.('.gv5 [data-gv5-filter]');if(!f)return;gv5.filter=f.value;const pos=f.selectionStart;renderGuilds();const n=document.querySelector('.gv5 [data-gv5-filter]');if(n){n.focus();try{n.setSelectionRange(pos,pos);}catch{}}});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v5.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('change',e=>{const s=e.target.closest?.('.gv5 [data-gv5-sort]');if(!s)return;gv5.sort=s.value;renderGuilds();});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v5.js");}
/* guild-v6.js */
globalThis.__yuroSkip=0;
const gd6={pane:'chat'};
function gd6Color(g){return typeof guildHubSafeColor==='function'?guildHubSafeColor(g?.color):'#f4c64d';}
function gd6Photo(g){return typeof g?.avatar==='string'&&/^\/api\/guilds\/emblem\?g=[a-f0-9-]{36}&v=\d+$/.test(g.avatar)?g.avatar:'';}
function gd6Mon(g,cls=''){const a=gd6Photo(g);return '<span class="gd-mon'+(cls?' '+cls:'')+(a?' has-photo':'')+'" style="--gh:'+gd6Color(g)+'">'+(a?'<img src="'+escapeHTML(a)+'" alt="" decoding="async" loading="lazy">':guildEmblemHTML(g?.emblem))+'</span>';}
function gd6Nobori(g,name,extra=''){return '<div class="gd-nobori'+extra+'" style="--gh:'+gd6Color(g)+'" aria-hidden="true"><i class="gd-nobori-pole"></i><div class="gd-nobori-cloth">'+gd6Mon(g)+'<b>'+escapeHTML(name)+'</b></div></div>';}
function gd6Maku(){return '<div class="gd-maku" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>';}
function gd6Avg(){const d=guildUI.data,st=gv5Stats(),e=d.members.map(m=>st.get(String(m.id))?.elo).filter(Number.isFinite);return e.length?Math.round(e.reduce((a,b)=>a+b,0)/e.length):0;}
function gd6Code(){const g=guildUI.data.guild;return '<button class="gd-code" data-guild-copy title="Copier le code d’invitation"><small>招 Code d’invitation</small><b>'+escapeHTML(g.code)+'</b><i>Copier</i></button>';}
function gd6Camp(view){const d=guildUI.data,g=d.guild,owner=d.members.find(m=>m.owner),n=d.members.length,avg=gd6Avg(),compact=view!=='home';
 const rank=(d.eloLeaders||[]).find(x=>x&&x.name===g.name)?.rank;
 const titles={ranking:'Classement du clan',settings:'Pavillon du chef'},seals={ranking:'番',settings:'将'};
 const acts=compact?'<button class="gd-btn is-ghost" data-gv5-tab="home">← Retour au camp</button>'
  :gd6Code()
   +(g.owner?'<button class="gd-btn is-ghost" data-gv5-tab="settings"><b aria-hidden="true">将</b>Réglages du chef</button>':'<button class="gd-btn is-ghost" data-gh-tab="ranking"><b aria-hidden="true">番</b>Classement des guildes</button>');
 return '<header class="gd-camp'+(compact?' is-compact':'')+'">'+gd6Maku()+gd6Nobori(g,g.name)
  +'<div class="gd-ident"><span class="gd-kicker"><b lang="ja">'+(compact?seals[view]||'陣':'陣')+'</b>'+(compact?escapeHTML(titles[view]||'Camp du clan'):'Camp du clan'+(g.owner?'<em>· tu es le chef</em>':''))+'</span><h1>'+escapeHTML(g.name)+'</h1>'
   +(compact?'':'<p class="gd-motto">'+escapeHTML(g.description||'Une guilde de collectionneurs YURO.')+'</p>')
   +'<ul class="gd-facts"><li class="gd-fact-count"><b data-gd-count>'+n+'</b><small>/ 50 membres</small><i style="--f:'+Math.min(100,n*2)+'%"></i></li>'
   +(avg?'<li><b>'+gv5Num(avg)+'</b><small>Elo moyen</small></li>':'')+(rank?'<li><b>#'+Number(rank)+'</b><small>classement</small></li>':'')
   +(owner&&!compact?'<li class="gd-fact-chief"><b>'+escapeHTML(owner.name)+'</b><small>chef 将</small></li>':'')+'</ul></div>'
  +'<div class="gd-acts">'+acts+'</div></header>';}
if(!globalThis.__yuroSkip)try{guildMembers=function(){const d=guildUI.data,st=typeof gv5Stats==='function'?gv5Stats():new Map();
 return [...(d?.members||[])].sort((a,b)=>(b.owner-a.owner)||((b.id===d.me)-(a.id===d.me))||(st.get(String(b.id))?.elo||0)-(st.get(String(a.id))?.elo||0)).map(m=>{const s=st.get(String(m.id)),me=m.id===d.me;
  return '<div class="gd-member'+(m.owner?' is-chief':'')+(me?' is-me':'')+'"'+gv5ProfileAttr(m)+'>'+gv5Avatar(m)+'<span class="gd-member-id"><b>'+escapeHTML(m.name)+(me?' <em>toi</em>':'')+'</b><small>'+(s?gv5Num(s.elo)+' Elo · '+gv5Num(s.wins)+' V':m.owner?'Chef de guilde':'Membre')+'</small></span><i class="gd-role" title="'+(m.owner?'Chef de guilde':'Membre')+'" lang="ja">'+(m.owner?'将':'士')+'</i>'+gd6KickHTML(m,me)+'</div>';}).join('');};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
function gd6KickHTML(m,me){const d=guildUI.data;if(!d?.guild?.owner||me||m.owner)return '';const id=escapeHTML(m.id);
 return '<span class="gd-member-kick">'+(gv5.kick===m.id?'<button type="button" class="gd-btn is-danger is-sm" data-gv5-kick="'+id+'">Confirmer</button><button type="button" class="gd-btn is-ghost is-sm" data-gv5-kick-cancel>Annuler</button>':'<button type="button" class="gd-btn is-ghost is-sm" data-gv5-kick="'+id+'" title="Exclure '+escapeHTML(m.name)+' de la guilde">Exclure</button>')+'</span>';}
function gd6Hall(){const d=guildUI.data,pane=gd6.pane==='members'?'members':'chat';
 return '<nav class="gd-panes" aria-label="Chat et registre"><button type="button" data-gd-pane="chat" aria-pressed="'+(pane==='chat')+'"><b lang="ja" aria-hidden="true">談</b>Chat</button><button type="button" data-gd-pane="members" aria-pressed="'+(pane==='members')+'"><b lang="ja" aria-hidden="true">名</b>Registre <em data-gd-count>'+d.members.length+'</em></button></nav>'
  +'<div class="gd-hall" data-pane="'+pane+'"><section class="guild-panel guild-chat gd-talk" aria-labelledby="gdTalkTitle"><header><h2 id="gdTalkTitle"><b lang="ja" aria-hidden="true">談</b>Chat du camp</h2><small>s’actualise tout seul</small><button class="gd-icon" data-guild-refresh aria-label="Actualiser le tchat">↻</button></header>'
   +'<div class="guild-feed-wrap"><div id="guildFeed" class="guild-feed" aria-label="Messages" aria-live="polite">'+guildFeed()+'</div><button type="button" id="guildJump" class="guild-jump" hidden><span>Revenir en bas</span> <i aria-hidden="true">↓</i></button></div>'
   +'<form data-guild-form="message" class="guild-composer"><input name="body" required maxlength="500" autocomplete="off" enterkeyhint="send" placeholder="Écris à ton clan…" aria-label="Message à la guilde"><span class="guild-count" aria-hidden="true"></span><button type="submit" class="guild-send" aria-label="Envoyer le message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6l-.1 6.5L15 12 3.3 13.9z" fill="currentColor"/></svg><b>Envoyer</b></button></form></section>'
  +'<aside class="gd-roll" aria-labelledby="gdRollTitle"><header><h2 id="gdRollTitle"><b lang="ja" aria-hidden="true">名</b>Registre</h2><small id="guildMemberCountAside">'+d.members.length+' membres</small><button class="gd-link" data-gv5-tab="ranking">Classement →</button></header><div id="guildMembers" class="gd-roll-list">'+guildMembers()+'</div></aside></div>';}
function gd6Leave(){const g=guildUI.data.guild;return '<details class="gd-leave"><summary>Quitter la guilde</summary><p>'+(g.owner?'Le membre le plus ancien deviendra chef.':'Tu pourras rejoindre une autre guilde ensuite.')+'</p><button class="gd-btn is-danger" data-guild-action="leave">Confirmer mon départ</button></details>';}
function gd6Foot(){const g=guildUI.data.guild;return '<footer class="gd-foot">'+(g.owner?'<button class="gd-chief-link" data-gv5-tab="settings"><b lang="ja" aria-hidden="true">将</b><span><strong>Pavillon du chef</strong><small>Sceau du clan, invitation, exclusions</small></span><i aria-hidden="true">→</i></button>':'')+'<button class="gd-link" data-gh-tab="ranking">番 Classement des guildes →</button>'+gd6Leave()+'</footer>';}
function gd6Settings(){const d=guildUI.data,g=d.guild,photo=gd6Photo(g);
 const rows=[...d.members].filter(m=>m.id!==d.me&&!m.owner).sort((a,b)=>String(a.name).localeCompare(String(b.name),'fr')).map(m=>{const confirm=gv5.kick===m.id;return '<li>'+gv5Avatar(m)+'<b>'+escapeHTML(m.name)+'</b>'+(confirm?'<button class="gd-btn is-danger is-sm" data-gv5-kick="'+escapeHTML(m.id)+'">Confirmer</button><button class="gd-btn is-ghost is-sm" data-gv5-kick-cancel>Annuler</button>':'<button class="gd-btn is-ghost is-sm" data-gv5-kick="'+escapeHTML(m.id)+'">Exclure</button>')+'</li>';}).join('');
 return '<div class="gd-pavilion">'
  +(g.owner?'<section class="gd-sheet"><header><b lang="ja" aria-hidden="true">印</b><h2>Sceau du clan</h2></header><div class="gd-seal-edit">'+gd6Mon(g,'is-big')+'<div><p>Une image carrée remplace le blason sur la bannière et dans l’annuaire.</p><div class="gd-row"><label class="gd-btn"><input type="file" accept="image/png,image/jpeg,image/webp" data-guild-avatar-file hidden>Changer la photo</label>'+(photo?'<button class="gd-btn is-ghost" data-guild-avatar-clear>Retirer la photo</button>':'')+'</div></div></div></section>':'')
  +'<section class="gd-sheet"><header><b lang="ja" aria-hidden="true">招</b><h2>Invitation</h2></header><p>Partage ce code : il suffit de l’entrer dans l’onglet Guildes pour rejoindre le clan.</p>'+gd6Code()+'</section>'
  +(g.owner?'<section class="gd-sheet gd-sheet-wide"><header><b lang="ja" aria-hidden="true">除</b><h2>Exclure un membre</h2></header>'+(rows?'<ul class="gd-kick">'+rows+'</ul>':'<p class="gd-muted">Personne à exclure pour le moment.</p>')+'</section>':'')
  +'<section class="gd-sheet gd-sheet-wide"><header><b lang="ja" aria-hidden="true">去</b><h2>Quitter</h2></header>'+gd6Leave()+'</section></div>';}
function gd6Room(){guildRememberDrafts();const d=guildUI.data,g=d.guild;let view=gv5.tab;
 if(view==='chat'||view==='members'){gd6.pane=view;view='home';}if(!['home','ranking','settings'].includes(view))view='home'; 
 guildUI.roomTab='chat';
 const body=view==='ranking'?gv5Ranking():view==='settings'?gd6Settings():gd6Hall()+gd6Foot();
 $('viewRoot').innerHTML='<section class="gd gv5 gd-room" data-gd-view="'+view+'" style="--gh:'+gd6Color(g)+'">'+gd6Camp(view)+guildStatus()+body+'</section>';
 guildRestoreDrafts();guildUpdateControls();
 const feed=$('guildFeed');if(feed){feed.scrollTop=feed.scrollHeight;guildSeenReady=true;}}
if(!globalThis.__yuroSkip)try{guildPublicRowsHTML=function(){const list=guildCandidateList(),dis=!guildOnline()||guildUI.data?.guild?' disabled':'';
 return list.length?list.map(g=>{const n=Math.max(0,Math.min(50,Number(g.members)||0));return '<article class="gd-banner" style="--gh:'+gd6Color(g)+'">'+gd6Mon(g)+'<div class="gd-banner-id"><h3 title="'+escapeHTML(g.name)+'">'+escapeHTML(g.name)+'</h3><p>'+escapeHTML(g.description||'Clan ouvert à tous.')+'</p></div><div class="gd-banner-foot"><span class="gd-fill" aria-hidden="true"><i style="--f:'+n*2+'%"></i></span><small><b>'+n+'</b> / 50</small><button class="gd-btn is-sm" data-guild-join="'+escapeHTML(g.code)+'"'+dis+'>Rejoindre</button></div></article>';}).join('')
  :'<div class="gd-empty"><b lang="ja" aria-hidden="true">空</b><h3>Aucun camp à afficher</h3><p>'+(!guildOnline()?'Les guildes publiques apparaîtront après connexion sur le site en ligne.':'Essaie un autre nom ou fonde ton propre clan.')+'</p></div>';};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
function gd6Gate(title,lead,acts){return '<header class="gd-gate">'+gd6Maku()+'<div class="gd-gate-seal" aria-hidden="true"><b lang="ja">団</b></div><div class="gd-ident"><span class="gd-kicker"><b lang="ja">陣</b>Guildes · camps des clans</span><h1>'+title+'</h1><p class="gd-motto">'+lead+'</p></div>'+(acts?'<div class="gd-acts">'+acts+'</div>':'')+'</header>';}
function gd6Lobby(){const online=guildOnline(),off=!online||guildUI.data?.guild?' disabled':'',random=!online||guildUI.data?.guild||!guildCandidateList().length?' disabled':'';
 return '<section class="gd guild-hub gd-lobby">'+gd6Gate('Lève ta bannière.','Rejoins un clan de collectionneurs ou fonde le tien : chat privé et classement du clan.',
  '<button class="gd-btn is-primary" data-gh-tab="create"><b aria-hidden="true">旗</b>Fonder un clan</button><form data-guild-form="join" class="gd-join"><label for="gdJoinCode">J’ai un code d’invitation</label><div class="gd-row"><input id="gdJoinCode" name="code" required minlength="12" maxlength="12" placeholder="12 caractères" autocomplete="off"><button class="gd-btn"'+off+'>Rejoindre</button></div></form>')
  +'<ul class="gd-perks" aria-label="Dans un clan"><li><b lang="ja" aria-hidden="true">談</b>Chat privé</li><li><b lang="ja" aria-hidden="true">番</b>Classement du clan</li><li><b lang="ja" aria-hidden="true">名</b>50 membres maximum</li></ul>'
  +guildStatus()
  +'<section class="gd-camps" aria-labelledby="gdCampsTitle"><header><h2 id="gdCampsTitle"><b lang="ja" aria-hidden="true">営</b>Les camps ouverts</h2><div class="gd-tools"><label class="gd-search"><span aria-hidden="true">⌕</span><input id="guildPublicSearch" type="search" maxlength="50" aria-label="Rechercher une guilde publique" placeholder="Chercher un clan" value="'+escapeHTML(guildHubSearch)+'"></label><button class="gd-btn is-ghost is-sm" data-gh-random'+random+'>Au hasard</button><button class="gd-btn is-ghost is-sm gd-icon" data-guild-refresh aria-label="Actualiser les guildes">↻</button><button class="gd-btn is-ghost is-sm" data-gh-tab="ranking">番 Classement</button></div></header><div id="guildPublicRows" class="gd-camp-grid">'+guildPublicRowsHTML()+'</div></section></section>';}
function gd6Ranking(){const list=guildHubRank==='elo'?guildUI.data?.eloLeaders:guildUI.data?.winLeaders,stamp=['金','銀','銅'];
 const rows=list?.length?'<ol class="gd-ranks">'+list.map(g=>{const r=Number(g.rank)||0;return '<li class="'+(r<=3?'is-podium is-'+r:'')+'" style="--gh:'+gd6Color(g)+'"><b class="gd-rank-n">'+(r<=3?'<i lang="ja">'+stamp[r-1]+'</i>':'')+r+'</b>'+gd6Mon(g)+'<span class="gd-rank-name">'+escapeHTML(g.name)+'<small>'+(Number(g.members)||0)+' / 50 membres</small></span><strong>'+Number(guildHubRank==='elo'?g.elo:g.wins).toLocaleString('fr-FR')+'<small>'+(guildHubRank==='elo'?'Elo':'victoires')+'</small></strong></li>';}).join('')+'</ol>'
  :'<div class="gd-empty"><b lang="ja" aria-hidden="true">空</b><h3>Le classement attend ses premières guildes.</h3><p>'+(!guildOnline()?'Disponible sur le site en ligne, avec les vrais résultats des joueurs.':'Crée ou rejoins une guilde, puis dispute des combats classés.')+'</p></div>';
 return '<section class="gd guild-hub gd-lobby gd-ranking-page">'+gd6Gate('Les clans qui dominent.','Les résultats classés de chaque membre font avancer toute la guilde.','<button class="gd-btn is-ghost" data-gh-tab="home">← '+(guildUI.data?.guild?'Retour au camp':'Tous les camps')+'</button>')+guildStatus()
  +'<section class="gd-sheet gd-board"><header><b lang="ja" aria-hidden="true">番</b><h2>Classement des guildes</h2><nav class="gd-seg" aria-label="Critère du classement"><button data-gh-rank="elo" aria-pressed="'+(guildHubRank==='elo')+'">Elo cumulé</button><button data-gh-rank="wins" aria-pressed="'+(guildHubRank==='wins')+'">Victoires</button></nav></header>'+rows+'<p class="gd-muted">Calculé à partir du mode Ranked · les nouveaux membres apportent leurs résultats actuels.</p></section></section>';}
function gd6Loading(){return '<section class="guild-page guild-page-loading gd gd-loading" aria-busy="true"><div class="guild-skel gd-skel-camp" role="status">'+gd6Maku()+'<span class="gd-skel-nobori"></span><span class="gd-skel-lines"><i></i><i></i><i></i></span><span class="sr-only">Chargement de ta guilde…</span></div><div class="gd-skel-defi"></div><div class="gd-skel-hall"><i></i><i></i></div></section>';}
if(!globalThis.__yuroSkip)try{renderGuilds=function(){const s=guildUI,d=s.data,online=guildOnline();
 document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');
 if(!d&&online&&!s.error){$('viewRoot').innerHTML=gd6Loading();if(!s.loading)loadGuilds(true);return;}
 if(d?.guild&&guildHubTab!=='ranking'){guildHubTab='home';gd6Room();return;}
 if(!d?.guild&&typeof gv5!=='undefined'){gv5.tab='home';gv5.kick='';}
 guildRememberDrafts();$('viewRoot').innerHTML=guildHubTab==='ranking'?gd6Ranking():gd6Lobby();guildRestoreDrafts();guildUpdateControls();
 if(!d&&!s.loading&&!s.error&&online)loadGuilds(true);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
const gd6PaintFeed=guildPaintFeed;
if(!globalThis.__yuroSkip)try{guildPaintFeed=function(){gd6PaintFeed.apply(this,arguments);const n=guildUI.data?.members?.length;if(n)document.querySelectorAll('.gd [data-gd-count]').forEach(e=>{e.textContent=n;});};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
if(!globalThis.__yuroSkip)try{openGuildCreation=function(){let dialog=$('guildCreateDialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='guildCreateDialog';dialog.setAttribute('aria-labelledby','guildCreateTitle');document.body.append(dialog);}dialog.className='gh-create-dialog gd-create';
 const em=[['shield','Bouclier'],['star','Étoile'],['flame','Flamme'],['crown','Couronne']],co=['Citron vert','Or','Cyan','Violet','Rose','Blanc'];
 dialog.innerHTML='<header><div><span>旗 Fonder un clan</span><h2 id="guildCreateTitle">Lève ta bannière</h2></div><button data-gh-close aria-label="Fermer la création de guilde">×</button></header><form data-guild-form="create"><div class="gd-create-body"><div class="gd-create-preview">'
  +'<div class="gd-nobori is-preview" id="guildCreateBanner" style="--gh:'+guildHubColors[0]+'" aria-hidden="true"><i class="gd-nobori-pole"></i><div class="gd-nobori-cloth"><span id="guildCreateEmblem" class="gd-mon" style="--gh:'+guildHubColors[0]+'">'+guildEmblemHTML('shield')+'</span><b id="guildCreateName">Ton clan</b></div></div></div>'
  +'<div class="gd-create-fields"><label>Nom du clan<input name="name" required minlength="3" maxlength="32" placeholder="Nom de ta guilde"></label><label>Devise<textarea name="description" maxlength="160" placeholder="Quelques mots pour présenter ton équipe"></textarea></label>'
  +'<fieldset><legend>Blason</legend><div class="gd-emblems">'+em.map(([v,l],i)=>'<label title="'+l+'"><input type="radio" name="emblem" aria-label="'+l+'" value="'+v+'"'+(!i?' checked':'')+'><span>'+guildEmblemHTML(v)+'</span></label>').join('')+'</div></fieldset>'
  +'<fieldset><legend>Couleur de la bannière</legend><div class="gd-colors">'+guildHubColors.map((v,i)=>'<label style="--swatch:'+v+'" title="'+co[i]+'"><input type="radio" name="color" aria-label="'+co[i]+'" value="'+v+'"'+(!i?' checked':'')+'><span></span></label>').join('')+'</div></fieldset></div></div>'
  +'<footer><span>Gratuit · 50 membres maximum</span><button type="button" data-gh-close>Annuler</button><button type="submit"'+(!guildOnline()||guildUI.data?.guild?' disabled':'')+'>Lever la bannière →</button></footer></form>'+(!guildOnline()?'<p class="gh-local-note">Création disponible après connexion sur le site en ligne.</p>':'');
 dialog.showModal();};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(e.target.name!=='name'||!e.target.closest?.('#guildCreateDialog'))return;const n=$('guildCreateName');if(n)n.textContent=e.target.value.trim()||'Ton clan';});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('change',e=>{if(e.target.name!=='color'||!e.target.closest?.('#guildCreateDialog'))return;$('guildCreateBanner')?.style.setProperty('--gh',guildHubSafeColor(e.target.value));});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest?.('.gd [data-gd-pane]');if(!b)return;gd6.pane=b.dataset.gdPane==='members'?'members':'chat';const hall=document.querySelector('.gd-hall');if(hall)hall.dataset.pane=gd6.pane;document.querySelectorAll('.gd [data-gd-pane]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
if(!globalThis.__yuroSkip)try{if(view==='guilds')renderGuilds();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
function gdFitNobori(){for(const b of document.querySelectorAll('.gd-nobori-cloth>b')){if(!b.offsetParent)continue;b.style.removeProperty('font-size');b.style.overflowWrap='normal';
 let fs=parseFloat(getComputedStyle(b).fontSize)||14;for(let i=0;i<12&&fs>8&&(b.scrollHeight>b.clientHeight+1||b.scrollWidth>b.clientWidth+1);i++){fs-=.5;b.style.fontSize=fs+'px';}}}
if(!globalThis.__yuroSkip)try{if(typeof renderGuilds==='function'){const gdRender0=renderGuilds;renderGuilds=function(){const r=gdRender0.apply(this,arguments);requestAnimationFrame(gdFitNobori);return r;};}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('input',e=>{if(e.target.closest?.('#guildCreateDialog'))requestAnimationFrame(gdFitNobori);});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
if(!globalThis.__yuroSkip)try{addEventListener('resize',()=>requestAnimationFrame(gdFitNobori));
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
if(!globalThis.__yuroSkip)try{document.fonts?.ready?.then(()=>requestAnimationFrame(gdFitNobori));
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-v6.js");}
/* guild-style-rules.js */
globalThis.__yuroSkip=0;
const GUILD_STYLE={
 banners:{
  nuit:{name:'Nuit du clan',k:'夜'},sakura:{name:'Sakura',k:'桜'},volcan:{name:'Volcan',k:'炎'},abysses:{name:'Abysses',k:'淵'},
  tempete:{name:'Tempête',k:'雷'},jade:{name:'Forêt de jade',k:'森'},aube:{name:'Aube dorée',k:'暁'},neon:{name:'Néon',k:'光'},
  lune:{name:'Lune de sang',k:'月'},neige:{name:'Neige',k:'雪'}
 },
 patterns:{none:'Uni',seigaiha:'Vagues',asanoha:'Chanvre',kikko:'Écailles',stripes:'Rayures',dots:'Pois'},
 accents:['#e8433a','#ff7f91','#ff9a3c','#f4c64d','#c2ee45','#3ee08f','#55d6ee','#4f8cff','#ad8cff','#e46bff','#f0f0f0','#d8b25e'],
 kanji:['陣','龍','虎','鬼','神','魂','炎','雷','風','月','星','剣','盾','王','武','夢','影','光','闇','桜','狼','鷹','凪','極'],
 tags:['Chill','Compétitif','Ranked','Château','Collection','Échanges','Boss','Débutants bienvenus','Actifs le soir','Francophones'],
 recruit:{open:'Recrutement ouvert',request:'Sur invitation',closed:'Complet / fermé'},
 crests:['1','2','3','4','5','6'],
 mottoMax:60,tagsMax:3
};
function normalizeGuildStyle(value){
 if(!value||typeof value!=='object'||Array.isArray(value))return null;
 const S=GUILD_STYLE,pick=(v,list)=>typeof v==='string'&&list.includes(v)?v:undefined;
 const out={};
 out.banner=pick(value.banner,Object.keys(S.banners))||'nuit';
 out.pattern=pick(value.pattern,Object.keys(S.patterns))||'none';
 out.accent=pick(value.accent,S.accents)||S.accents[0];
 out.kanji=pick(value.kanji,S.kanji)||S.kanji[0];
 out.recruit=pick(value.recruit,Object.keys(S.recruit))||'open';
 const crest=pick(value.crest,S.crests);if(crest)out.crest=crest;  
 const motto=typeof value.motto==='string'?value.motto.replace(/[\u0000-\u001f\u007f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,S.mottoMax):'';
 if(motto)out.motto=motto;
 const tags=Array.isArray(value.tags)?[...new Set(value.tags.filter(t=>S.tags.includes(t)))].slice(0,S.tagsMax):[];
 if(tags.length)out.tags=tags;
 return out;
}
/* guild-style.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof GUILD_STYLE==='undefined'||typeof normalizeGuildStyle!=='function'||typeof gd6Camp!=='function')return;
 const S=GUILD_STYLE,esc=v=>typeof escapeHTML==='function'?escapeHTML(String(v??'')):String(v??'');
 const styleOf=g=>g&&g.style?normalizeGuildStyle(g.style):null;
 const attrs=st=>st?` data-gs-banner="${st.banner}" data-gs-pattern="${st.pattern}" style="--gs:${st.accent}"`:'';
 const chips=st=>{if(!st)return '';const r=S.recruit[st.recruit];return `<ul class="gs-chips">${r?`<li class="gs-recruit is-${st.recruit}">${esc(r)}</li>`:''}${(st.tags||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;};
 const deco=st=>st?`<i class="gs-deco" aria-hidden="true"><b lang="ja">${esc(S.banners[st.banner]?.k||'')}</b></i>`:'';
 globalThis.yuroGuildStyleOf=styleOf;

 
 const campBase=gd6Camp;gd6Camp=function(viewName){let html=campBase.apply(this,arguments);const g=guildUI.data?.guild,st=styleOf(g);
  
  if(g?.owner&&viewName==='home')html=html.replace('<b aria-hidden="true">将</b>Réglages du chef</button>','<b aria-hidden="true">彩</b>Personnaliser</button>');
  if(!st)return html;
  html=html.replace('<header class="gd-camp','<header'+attrs(st)+' class="gs-dressed gd-camp');
  html=html.replace('<div class="gd-ident">',deco(st)+'<div class="gd-ident">');
  
  html=html.replace('<div class="gd-nobori-cloth">','<div class="gd-nobori-cloth"><i class="gs-nobori-k" lang="ja" aria-hidden="true">'+esc(st.kanji)+'</i>');
  html=html.replace(/(<h1>[\s\S]*?<\/h1>)/,'$1'+(st.motto?'<p class="gs-motto">« '+esc(st.motto)+' »</p>':'')+chips(st));
  return html;};
 
 const roomBase=gd6Room;gd6Room=function(){const r=roomBase.apply(this,arguments);const st=styleOf(guildUI.data?.guild),room=document.querySelector('.gd-room');if(room&&st){room.style.setProperty('--gs',st.accent);room.classList.add('gs-room');}return r;};

 
 if(typeof guildPublicRowsHTML==='function'){const rowsBase=guildPublicRowsHTML;guildPublicRowsHTML=function(){let html=rowsBase.apply(this,arguments);const list=typeof guildCandidateList==='function'?guildCandidateList():[];
  let i=0;return html.replace(/<article class="gd-banner" style="--gh:([^"]*)">/g,(m,color)=>{const g=list[i++],st=styleOf(g);if(!st)return m;return `<article class="gd-banner gs-dressed"${attrs(st).replace('style="--gs:','style="--gh:'+color+';--gs:')}>`+deco(st)+(st.motto?`<p class="gs-motto gs-card-motto">« ${esc(st.motto)} »</p>`:'')+chips(st).replace('gs-chips','gs-chips gs-card-chips');});};}

 
 const draft={value:null};
 const tile=(name,val,cur,label,inner='')=>`<label class="gs-opt${val===cur?' is-on':''}" title="${esc(label)}"><input type="radio" name="${name}" value="${esc(val)}"${val===cur?' checked':''}><span>${inner}</span><small>${esc(label)}</small></label>`;
 function editorHTML(g){const st=draft.value||styleOf(g)||normalizeGuildStyle({});draft.value=st;
  return `<section class="gd-sheet gd-sheet-wide gs-editor" aria-labelledby="gsTitle"><header><b lang="ja" aria-hidden="true">彩</b><h2 id="gsTitle">Personnaliser le clan</h2><small>Visible par tous dans le camp et l’annuaire</small></header>
   <div class="gs-preview"${attrs(st)}><span class="gs-preview-k" lang="ja">${esc(st.kanji)}</span><div><b>${esc(g.name)}</b><p class="gs-motto" data-gs-motto-preview>${st.motto?'« '+esc(st.motto)+' »':'Ta devise ici'}</p>${chips(st)}</div>${deco(st)}</div>
   <form class="gs-form" data-gs-form>
    <fieldset><legend>Décor de la bannière</legend><div class="gs-grid is-banners">${Object.entries(S.banners).map(([k,b])=>tile('banner',k,st.banner,b.name,`<i class="gs-swatch" data-gs-banner="${k}"><b lang="ja">${b.k}</b></i>`)).join('')}</div></fieldset>
    <fieldset><legend>Motif</legend><div class="gs-grid is-patterns">${Object.entries(S.patterns).map(([k,n])=>tile('pattern',k,st.pattern,n,`<i class="gs-swatch" data-gs-banner="${st.banner}" data-gs-pattern="${k}"></i>`)).join('')}</div></fieldset>
    <fieldset><legend>Couleur d’accent</legend><div class="gs-grid is-accents">${S.accents.map(c=>`<label class="gs-dot${c===st.accent?' is-on':''}" style="--c:${c}" title="${c}"><input type="radio" name="accent" value="${c}"${c===st.accent?' checked':''} aria-label="Couleur ${c}"><span></span></label>`).join('')}</div></fieldset>
    <fieldset><legend>Sceau du clan</legend><div class="gs-grid is-kanji">${S.kanji.map(k=>`<label class="gs-k${k===st.kanji?' is-on':''}"><input type="radio" name="kanji" value="${k}"${k===st.kanji?' checked':''} aria-label="Kanji ${k}"><span lang="ja">${k}</span></label>`).join('')}</div></fieldset>
    <fieldset><legend>Devise <small>(${S.mottoMax} caractères)</small></legend><input class="gs-input" name="motto" maxlength="${S.mottoMax}" value="${esc(st.motto||'')}" placeholder="Ex. : Ensemble jusqu’au sommet" autocomplete="off"></fieldset>
    <fieldset><legend>Ambiance <small>(${S.tagsMax} au plus)</small></legend><div class="gs-tags">${S.tags.map(t=>`<label class="gs-tag${(st.tags||[]).includes(t)?' is-on':''}"><input type="checkbox" name="tags" value="${esc(t)}"${(st.tags||[]).includes(t)?' checked':''}><span>${esc(t)}</span></label>`).join('')}</div></fieldset>
    <fieldset><legend>Recrutement</legend><div class="gs-seg">${Object.entries(S.recruit).map(([k,n])=>`<label class="${k===st.recruit?'is-on':''}"><input type="radio" name="recruit" value="${k}"${k===st.recruit?' checked':''}><span>${esc(n)}</span></label>`).join('')}</div></fieldset>
    <div class="gs-actions"><button type="submit" class="gd-btn is-primary">Enregistrer le style</button><button type="button" class="gd-btn is-ghost" data-gs-reset>Annuler les changements</button></div>
   </form></section>`;}
 const settingsBase=gd6Settings;gd6Settings=function(){const html=settingsBase.apply(this,arguments),g=guildUI.data?.guild;if(!g?.owner)return html;return html.replace('<div class="gd-pavilion">','<div class="gd-pavilion">'+editorHTML(g));};
 function readForm(form){const f=new FormData(form);return normalizeGuildStyle({banner:f.get('banner'),pattern:f.get('pattern'),accent:f.get('accent'),kanji:f.get('kanji'),motto:f.get('motto')||'',recruit:f.get('recruit'),tags:f.getAll('tags'),crest:f.get('crest')||draft.value?.crest});}
 function paintPreview(form){const st=readForm(form),ed=form.closest('.gs-editor');if(!st||!ed)return;draft.value=st;const p=ed.querySelector('.gs-preview');
  p.dataset.gsBanner=st.banner;p.dataset.gsPattern=st.pattern;p.style.setProperty('--gs',st.accent);p.querySelector('.gs-preview-k').textContent=st.kanji;
  p.querySelector('[data-gs-motto-preview]').textContent=st.motto?'« '+st.motto+' »':'Ta devise ici';const c=p.querySelector('.gs-chips');if(c)c.outerHTML=chips(st);const d=p.querySelector('.gs-deco b');if(d)d.textContent=S.banners[st.banner]?.k||'';
  ed.querySelectorAll('.is-patterns .gs-swatch').forEach(s=>s.dataset.gsBanner=st.banner);
  ed.querySelectorAll('.gs-opt,.gs-dot,.gs-k,.gs-tag,.gs-seg label').forEach(l=>{const i=l.querySelector('input');l.classList.toggle('is-on',!!i?.checked);});}
 document.addEventListener('change',e=>{const form=e.target.closest?.('[data-gs-form]');if(!form)return;
  if(e.target.name==='tags'){const on=form.querySelectorAll('input[name="tags"]:checked');if(on.length>S.tagsMax){e.target.checked=false;if(typeof notify==='function')notify(S.tagsMax+' étiquettes au plus.');}}paintPreview(form);});
 document.addEventListener('input',e=>{const form=e.target.closest?.('[data-gs-form]');if(form&&e.target.name==='motto')paintPreview(form);});
 document.addEventListener('click',e=>{if(!e.target.closest?.('[data-gs-reset]'))return;draft.value=null;if(typeof renderGuilds==='function')renderGuilds();});
 document.addEventListener('submit',async e=>{const form=e.target.closest?.('[data-gs-form]');if(!form)return;e.preventDefault();if(guildUI.busy)return;const style=readForm(form);if(!style)return;
  guildUI.busy=true;const btn=form.querySelector('[type="submit"]');if(btn){btn.disabled=true;btn.textContent='Enregistrement…';}
  try{const r=await fetch('/api/guilds',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'style',style})}),data=await r.json().catch(()=>({}));
   if(!r.ok||!data.ok)throw Error(data.error||'Le style n’a pas pu être enregistré.');if(guildUI.data?.guild)guildUI.data.guild.style=data.style||style;draft.value=null;if(typeof notify==='function')notify('Style du clan enregistré ✓');}
  catch(err){if(typeof notify==='function')notify(err.message);}
  finally{guildUI.busy=false;if(typeof view!=='undefined'&&view==='guilds'&&typeof renderGuilds==='function')renderGuilds();}});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"guild-style.js");}
/* ui-sounds.js */
globalThis.__yuroSkip=0;
function playUISound(kind='tap',opts){const alias={nav:'tab',menu:'menu-open',close:'menu-close'};return typeof yuroSfx==='function'?yuroSfx(alias[kind]||kind,opts):false;}
const UI_TAB_ATTR=/^data-(?:[a-z0-9]+-)*(?:tab|filter|mode|period|sort|rank|view|go)$/;
function uiSoundKind(b){
 if(b.matches('[data-favorite],[data-wishlist-toggle]'))return ['favorite',{off:b.getAttribute('aria-pressed')==='true'}];
 if(b.matches('[data-card-upgrade],[data-evolve],[data-evolution-confirm],[data-bulk-upgrade-confirm]'))return ['upgrade'];
 if(b.matches('[data-market-buy]'))return ['purchase'];
 if(b.matches('[data-sell-card],[data-sell-duplicates],[data-claim-ki],[data-claim-quest],[data-claim-all-quests],[data-market-claim]'))return ['coins'];
 
 if(b.matches('[data-booster-type]'))return ['card-pick'];
 if(b.matches('[data-buy-booster],[data-free-booster],[data-quest-booster],[data-referral-booster],[data-halloween-open],[data-open-pack],[data-select-booster],[data-buy-pack],.boutique-buy,.bv4-open'))return ['pack-open'];
 if(b.matches('[data-close],.dialog-close,[aria-label^="Fermer"]'))return ['menu-close'];
 if(b.tagName==='SUMMARY'){const d=b.parentElement;return [d?.open?'menu-close':'menu-open'];}
 if(b.hasAttribute('aria-expanded'))return [b.getAttribute('aria-expanded')==='true'?'menu-close':'menu-open'];
 if(b.matches('[data-card],[data-card-upgrade-open],[aria-haspopup]'))return ['menu-open'];
 if(b.matches('.brand,[role="tab"],[aria-selected]')||b.closest('[role="tablist"],.cxb-tabs'))return ['tab'];
 for(const a of b.attributes)if(UI_TAB_ATTR.test(a.name))return ['tab'];
 if(b.matches('.btn.primary,.market-primary,.bv4-daily,[type="submit"],.is-primary'))return ['stamp'];
 return ['tap'];
}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',e=>{const b=e.target.closest?.('button,a,summary');if(!e.isTrusted||!b||b.disabled||b.getAttribute('aria-disabled')==='true'||b.id==='soundToggle'||b.closest('#packDialog,.story-arena,.story-actions,.story-controls'))return;const [kind,opts]=uiSoundKind(b);
 
 if(b.closest('#cardDialog')&&['tap','tab','stamp','menu-open'].includes(kind))return;
 playUISound(kind,opts);},{capture:true});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ui-sounds.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('change',e=>{if(e.target.matches?.('select,input[type="radio"],input[type="checkbox"],input[type="range"]')&&!e.target.closest('#packDialog'))playUISound('tick');});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ui-sounds.js");}
let uiNotifyAt=0;
const notifyWithoutUISound=notify;
if(!globalThis.__yuroSkip)try{notify=function(message,...args){notifyWithoutUISound(message,...args);const text=String(message);if(/insuffisant|impossible|indisponible|invalide|refusée|erreur|échec/i.test(text))playUISound('error');else if(/✓|copié|enregistré|récompense.*récup/i.test(text))playUISound('success');else if(Date.now()-uiNotifyAt>1500&&(typeof view==='undefined'||view!=='combat')){uiNotifyAt=Date.now();playUISound('notify');}};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ui-sounds.js");}
/* server-authority.js */
globalThis.__yuroSkip=0;
let authorityBusy=false;
let authorityAccount,authorityKey;
if(!globalThis.__yuroSkip)try{authorityAccount=cloudIdentity();
authorityKey=()=> 'yuro-command-journal:'+authorityAccount;
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
let authorityCommands;
if(!globalThis.__yuroSkip)try{authorityCommands=(()=>{try{const v=JSON.parse(localStorage.getItem(authorityKey()));return Array.isArray(v)?v.slice(0,80):[];}catch{return [];}})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
function serverAuthorityPending(){return cloudIsLive()&&cloudIdentity()===authorityAccount?structuredClone(authorityCommands):[];}
let authorityRejected;
if(!globalThis.__yuroSkip)try{authorityRejected=new Set();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
function serverAuthorityReject(id){authorityRejected.add(id);authorityCommands=authorityCommands.filter(c=>c.id!==id);authorityRemember();notify('Cette action a été refusée par le serveur.');}
function authorityReplayPending(fromServer=()=>true){
 const price=card=>typeof salePrices!=='undefined'&&card?salePrices[card.rarity]||0:0,add=n=>{state.ki=Math.min(999999999,(Number(state.ki)||0)+n);};
 for(const c of authorityCommands){
  if(c.kind==='sale'){const card=cardById(c.cardId);if(!card)continue;if(fromServer(c.cardId)){if(state.qty[c.cardId]>0&&!(typeof prestigeNormalCopies==='function'&&prestigeNormalCopies(state,c.cardId)<1)){state.qty[c.cardId]--;add(price(card));}}else add(price(card));}
  else if(c.kind==='sale-duplicates'&&Array.isArray(c.cardIds)){const ids=[...new Set(c.cardIds)];if(ids.every(id=>fromServer(id))){for(const id of ids){const card=cardById(id),extra=typeof prestigeSpareCopies==='function'?prestigeSpareCopies(state,id):Math.max(0,(state.qty[id]||0)-1);if(card&&extra&&price(card)){state.qty[id]-=extra;add(extra*price(card));}}}else if(Number.isSafeInteger(c.gain)&&c.gain>0)add(c.gain);}}
  for(const c of authorityCommands)if(c.kind==='rogue'&&typeof rogueCommand==='function'){try{rogueCommand(c.op,c.arg);}catch{}}
 for(const c of authorityCommands)if(c.kind==='upgrade'&&typeof upgradeCard==='function'&&[c.cardId].every(id=>fromServer(id))){try{if(c.source!==undefined&&typeof cardUpgradeSourceChoice!=='undefined')cardUpgradeSourceChoice.set(c.cardId,String(c.source));upgradeCard(c.cardId,c.stars,undefined,Number.isInteger(c.target)?c.target:5,c.gold===true);}catch{}}
}
function authorityRemember(){ if(globalThis.yuroTabInactive)return;try{localStorage.setItem(authorityKey(),JSON.stringify(authorityCommands));}catch{notify('Espace local insuffisant pour conserver ton action.');}}
function authorityQueue(command){if(cloudIdentity()!==authorityAccount)throw Error('Le compte connecté a changé. Recharge la page.');if(authorityCommands.length>=75)throw Error('Attends la synchronisation des actions en cours.');const value={...command,id:crypto.randomUUID(),at:Date.now()};authorityCommands.push(value);authorityRemember();queueCloudSave();return value;}
function serverAuthorityAcknowledge(data,snapshot){
 if(globalThis.yuroTabInactive)return;
 if(!data.save?.game||data.accountId!==cloudIdentity())return;
 if(Array.isArray(data.refused)&&data.refused.length){for(const r of data.refused)authorityRejected.add(r.id);
  
  const shown=data.refused.filter(r=>!['story-action','story-assist','story-leave'].includes(r.kind)),r=shown[shown.length-1];if(r?.error)notify(r.error);}
 const migrated=state._authorityVersion!==1&&data.save.game._authorityVersion===1,oldBattle=!!state.story?.battle&&!state.story.battle.result;const done=new Set(data.processed||[]);authorityCommands=authorityCommands.filter(c=>!done.has(c.id));authorityRemember();
 const preferences=state.story?.preferences,team=state.story?.team,favorites=state.favorites;
 
 
 const visible=()=>{try{return JSON.stringify([state.ki,state.qty,state.levels,(b=>b&&[b.result,b.turn,b.reward,b.loot,b.players?.map(u=>[u.hp,u.acted]),b.enemies?.map(u=>u.hp)])(state.story?.battle),state.story?.cardStars,state.story?.progress,state.evolution?.items,state.freeBoosters,state.questBoosters,state.referralBoosters]);}catch{return Math.random();}},visibleBefore=visible();
 
 const campaignKeep=data.save.slim&&state.story?Object.fromEntries(['worlds','deletedWorlds','deletedActs','enemyCards','enemyBalance','enemyNames','enemyIllustrations','raidWorlds','campaignBase','campaignVersion'].filter(k=>Object.hasOwn(state.story,k)).map(k=>[k,state.story[k]])):null;
 const battleBefore=state.story?.battle||null;
 Object.assign(state,data.save.game); {const last=typeof authorityCommands==='undefined'?null:[...authorityCommands].reverse().find(c=>/^story-(start|leave)$/.test(c.kind));if(last?.kind==='story-leave'&&state.story)state.story.battle=null;}if(campaignKeep&&data.save.game.story&&state.story)for(const [k,v] of Object.entries(campaignKeep))if(!Object.hasOwn(data.save.game.story,k))state.story[k]=v;if(preferences)state.story.preferences=preferences;if(team)state.story.team=team;if(favorites)state.favorites=favorites;
 
 
 authorityReplayPending();
 

 try{const nb=state.story?.battle;if(nb&&!nb.result&&!storyAuto&&(!battleBefore||battleBefore.result||battleBefore.serverStartedAt!==nb.serverStartedAt)&&!storyAnimating&&view==='combat'&&['story','raid','farm','hw26','abyss'].includes(nb.mode||'story')){storyMode=nb.mode||'story';storySpeed=state.story.preferences?.speed===2?2:1;storyAuto=state.story.preferences?.auto===true;renderCombat();setTimeout(scheduleStoryAuto,300);}}catch{}
 try{localStorage.setItem(storageKey,typeof yuroLocalEncode==='function'?yuroLocalEncode(state):JSON.stringify(state));}catch{}
 let noticeSeen=false;try{noticeSeen=localStorage.getItem('yuro-authority-notice:'+cloudIdentity())==='1';if(migrated)localStorage.setItem('yuro-authority-notice:'+cloudIdentity(),'1');}catch{}
 
 if(migrated&&!noticeSeen)notify(oldBattle?'Sécurité mise à jour : recommence ce combat. Les anciens compteurs de quêtes sont archivés.':'Sécurité mise à jour : les objectifs comptent désormais les actions vérifiées par le serveur.');updateStats();if(visible()===visibleBefore&&!migrated)return;if(view==='combat'){if(!storyAnimating){renderCombat();if(typeof scheduleCombatAutoNext==='function')scheduleCombatAutoNext();}}else if(!document.querySelector('dialog[open]'))renderView();
}
async function authorityBackground(command,onRefused){
 let queued;try{queued=authorityQueue(command);}catch(e){notify(e.message);if(onRefused)onRefused();return false;}
 const pending=()=>authorityCommands.some(c=>c.id===queued.id);
 for(let i=0;i<6&&pending()&&!authorityRejected.has(queued.id);i++){
  if(typeof cloudRetryAt!=='undefined'&&cloudRetryAt>Date.now())cloudRetryAt=Date.now();
  if(cloudSaveFlight)await cloudSaveFlight;
  if(!pending()||cloudSaveState.blocked)break;
  await saveCloudProgress();
  if(pending()&&!authorityRejected.has(queued.id))await new Promise(r=>setTimeout(r,600*(i+1)));
 }
 if(!authorityRejected.has(queued.id)&&!pending())return true;
 if(pending())notify('Action en attente de validation : elle sera envoyée dès que possible.');
 try{if(authorityRejected.has(queued.id))await cloudReplaceAndReload(await cloudApi('/api/save'),{explicit:true,preserveCatalog:true});}catch{}
 if(onRefused)onRefused();return false;
}
async function authorityImmediate(command){
 
 for(let i=0;(authorityBusy||cloudSaveFlight||globalThis.yuroMarketBusy)&&i<40;i++)await new Promise(r=>setTimeout(r,150));
 if(authorityBusy||cloudSaveFlight||globalThis.yuroMarketBusy){notify('Synchronisation en cours…');return false;}
 authorityBusy=true;
 try{clearTimeout(cloudSaveTimer);if(cloudSaveState.error&&!cloudSaveState.blocked){cloudSaveState.error='';}if(cloudSaveState.blocked){await loadCloudSaveStatus(true);}if(cloudSaveState.blocked)throw Error('Attends la reprise de la sauvegarde.');  if(authorityCommands.length>=70){if(typeof cloudRetryAt!=='undefined'&&cloudRetryAt>Date.now())cloudRetryAt=Date.now();await saveCloudProgress();await cloudSaveFlight;if(authorityCommands.length>=70)throw Error('Synchronisation en cours… le combat reprend dès qu’elle est terminée.');}if(!['story-start','story-leave','authority-init','rogue'].includes(command.kind)&&authorityCommands.some(c=>c.kind===command.kind))throw Error('Action précédente en attente de validation : patiente un instant.');const queued=authorityQueue(command);
if(typeof cloudRetryAt!=='undefined'&&cloudRetryAt>Date.now())cloudRetryAt=Date.now();await saveCloudProgress();for(let i=0;i<4&&authorityCommands.some(c=>c.id===queued.id)&&!cloudSaveState.blocked&&cloudRetryReady();i++){await new Promise(r=>setTimeout(r,1500));await cloudSaveFlight;if(!cloudRetryReady())break;await saveCloudProgress();}if(authorityCommands.some(c=>c.id===queued.id))throw Error('Action en attente : elle sera validée automatiquement dès que la connexion revient.'); if(authorityRejected.has(queued.id)){return false;}return true;}
 catch(e){notify(e.message);return false;}finally{authorityBusy=false;}
}
const authorityNormalizeStory=normalizeStory;
if(!globalThis.__yuroSkip)try{normalizeStory=function(value){const result=authorityNormalizeStory(value);if(result.battle&&value?.battle){for(const k of ['rngState','serverStartedAt','serverActionAt','serverActions'])if(Number.isSafeInteger(value.battle[k]))result.battle[k]=value.battle[k];}return result;};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
if(!globalThis.__yuroSkip)try{if(state.story.battle&&prior.story?.battle)for(const k of ['rngState','serverStartedAt','serverActionAt'])if(Number.isSafeInteger(prior.story.battle[k]))state.story.battle[k]=prior.story.battle[k];
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
const authorityStartStory=startStoryBattle,authorityStartRaid=startRaidBattle;
const YURO_STORY_TICKETS_DEFAULT=true;
function storyTicketsOn(){try{const v=localStorage.getItem('yuro-story-ticket');if(v==='0')return false;if(v==='1')return true;}catch{}return YURO_STORY_TICKETS_DEFAULT;}
async function authorityStartTicket(mode,level,team,retried=false){
 for(let i=0;(authorityBusy||cloudSaveFlight||globalThis.yuroMarketBusy)&&i<40;i++)await new Promise(r=>setTimeout(r,150));
 if(authorityBusy||globalThis.yuroMarketBusy)return 'busy';
 
 
 const assist=mode==='rogue'||typeof storyAssistId!=='function'?null:storyAssistId(team),withAssist=assist===null?{}:{assist};
 const pre=globalThis.yuroStoryNext,preOk=!!(pre&&pre.mode===mode&&pre.level===level&&Array.isArray(pre.team)&&pre.team.join()===team.join()&&(pre.assist??null)===assist&&pre.revision===cloudSaveState.revision&&Date.now()-pre.at<10*60000&&pre.battle);
 
  const deferredOnly=preOk&&pre.deferred===true&&serverAuthorityPending().length<=35&&serverAuthorityPending().every(c=>['story-start','story-action','story-assist','story-leave'].includes(c.kind));
 if(serverAuthorityPending().length&&!deferredOnly){if(typeof cloudRetryAt!=='undefined'&&cloudRetryAt>Date.now()&&Date.now()-(globalThis.yuroAutoKick||0)>6000){globalThis.yuroAutoKick=Date.now();cloudRetryAt=Date.now();}await saveCloudProgress();if(serverAuthorityPending().length)return 'busy';return authorityStartTicket(mode,level,team);}
 if(preOk&&authorityCommands.length>=74)return 'busy';
 authorityBusy=true;globalThis.yuroStoryNext=null;
 if(preOk){
  try{if(mode!=='rogue')state.story.team=pre.team;state.story.battle=pre.battle;authorityQueue({kind:'story-start',mode,level,team,...withAssist,ticket:pre.ticket});return true;}finally{authorityBusy=false;}}
 try{
  const d=await cloudApi('/api/save/story-start',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode,level,team,...withAssist,expectedRevision:cloudSaveState.revision})});
  if(!d?.battle||typeof d.ticket!=='string'||d.accountId!==cloudIdentity())return null;
  if(mode!=='rogue')state.story.team=Array.isArray(d.team)?d.team:team;state.story.battle=d.battle;
  
  authorityQueue({kind:'story-start',mode,level,team,...withAssist,ticket:d.ticket});
  return true;
 }catch(e){if(e?.code==='game-action-refused'){notify(e.message);return false;} if(e?.code==='save-conflict'&&!retried&&typeof cloudLiteMode==='function'&&cloudLiteMode()&&!serverAuthorityPending().length){try{const st=await cloudApi('/api/save/status');if(st?.accountId===cloudIdentity()&&Number.isSafeInteger(st.revision)&&st.revision>cloudSaveState.revision){cloudSaveState.revision=st.revision;cloudSaveState.fingerprint='';authorityBusy=false;return await authorityStartTicket(mode,level,team,true);}}catch{}return 'busy';} if(!e?.status||e.status>=500||e.status===429)return 'busy';return null;}
 finally{authorityBusy=false;}
}
const authorityStartAbyss=typeof startAbyssBattle==='function'?startAbyssBattle:null;
async function authorityStart(mode,level){
 if(mode!=='rogue'){const clash=typeof teamCategoryError==='function'?teamCategoryError(storyAvailableTeam()):'';if(clash){notify(clash);return false;}}
 if(!cloudIsLive()&&mode==='gboss'){try{return typeof startGbossBattle==='function'&&startGbossBattle(String(guildUI?.data?.guild?.id||''));}catch(e){notify(e.message);return false;}}
 if(!cloudIsLive())return (mode==='hw26'&&typeof startHw26Battle==='function'?startHw26Battle:mode==='abyss'&&authorityStartAbyss?authorityStartAbyss:mode==='raid'?authorityStartRaid:mode==='rogue'&&typeof startRogueBattle==='function'?startRogueBattle:mode==='farm'?authorityStartFarm:authorityStartStory)(level);
  
 const team=mode==='rogue'&&typeof rogueState==='function'?(rogueState().run?.team||[]).slice(0,3):storyAvailableTeam().map(c=>c.id);
  if(((typeof cloudSaveState!=='undefined'&&cloudSaveState.blocked)||authorityBusy||globalThis.yuroMarketBusy)&&!(typeof combatAutoNext!=='undefined'&&combatAutoNext)&&typeof combatAutoUnstick==='function'){try{await combatAutoUnstick(15000);}catch{}}
 let ticket=storyTicketsOn()?await authorityStartTicket(mode,level,team):null;
 

 if(ticket==='busy'&&!(typeof combatAutoNext!=='undefined'&&combatAutoNext)&&typeof combatAutoUnstick==='function'){try{await combatAutoUnstick(15000);}catch{}ticket=await authorityStartTicket(mode,level,team);}
 if(ticket===false)return false;
 if(ticket==='busy'){if(typeof combatAutoNext==='undefined'||!combatAutoNext)notify('Synchronisation en cours… relance le combat dans un instant.');return null;}
 
 if(ticket===null&&!await authorityImmediate({kind:'story-start',mode,level,team,...(mode==='rogue'||typeof storyAssistId!=='function'||storyAssistId(team)===null?{}:{assist:storyAssistId(team)})}))return false;
 resetStoryPlayback();storyMode=mode;storySpeed=state.story.preferences?.speed===2?2:1;storyAuto=state.story.preferences?.auto===true;storyEntering=!reducedMotion();storyAnimating=storyEntering;if(view==='combat')renderCombat();if(storyEntering)storyDelay(1100,finishStoryAnimation);else scheduleStoryAuto();return true;
}
if(!globalThis.__yuroSkip)try{if(authorityStartAbyss)startAbyssBattle=level=>authorityStart('abyss',level);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
const authorityStartFarm=startFarmBattle;
if(!globalThis.__yuroSkip)try{startStoryBattle=level=>authorityStart('story',typeof ecoEncodeLevel==='function'?ecoEncodeLevel(level):level);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
if(!globalThis.__yuroSkip)try{startRaidBattle=level=>authorityStart('raid',level);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
if(!globalThis.__yuroSkip)try{startFarmBattle=level=>authorityStart('farm',level);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
function authorityWaitNote(){const now=Date.now();if(!globalThis.yuroSyncWaitSince)globalThis.yuroSyncWaitSince=now;if(now-globalThis.yuroSyncWaitSince<20000||now-(globalThis.yuroSyncWaitNoted||0)<30000)return;globalThis.yuroSyncWaitNoted=now;
 const why=cloudSaveState.blocked?'sauvegarde à reprendre':globalThis.yuroMarketBusy?'transaction en cours':cloudSaveFlight?'envoi en cours':(typeof cloudRetryAt!=='undefined'&&cloudRetryAt>now)?'serveur injoignable, nouvel essai dans '+Math.ceil((cloudRetryAt-now)/1000)+' s':'';const err=(typeof cloudLastSaveError!=='undefined'&&cloudLastSaveError)||cloudSaveState.error||'';
 console.warn('[auto] synchro en attente',{actions:authorityCommands.length,why,err,revision:cloudSaveState.revision,blocked:cloudSaveState.blocked,market:!!globalThis.yuroMarketBusy});
 const reason=(why||String(err).replace(/[.\s]+$/,'')).slice(0,90);notify('Synchronisation en attente ('+authorityCommands.length+' actions)'+(reason?' : '+reason:'')+'. Le combat reprend tout seul.');}
const authorityPerformStory=performStoryAction;
if(!globalThis.__yuroSkip)try{performStoryAction=function(action,automatic=false){
 if(!cloudIsLive())return authorityPerformStory(action,automatic);
 

 if(authorityCommands.length>=66){authorityWaitNote();  if(!cloudSaveFlight&&!authorityBusy){if(typeof cloudRetryAt!=='undefined'&&cloudRetryAt>Date.now()&&Date.now()-(globalThis.yuroAutoKick||0)>6000){globalThis.yuroAutoKick=Date.now();cloudRetryAt=Date.now();}void saveCloudProgress();}if(automatic){if(storyAuto)setTimeout(scheduleStoryAuto,900);return 'busy';}notify('Synchronisation en cours…');return false;}globalThis.yuroSyncWaitSince=0;
 
 if(authorityBusy||cloudSaveFlight){if(storyAuto&&automatic)setTimeout(scheduleStoryAuto,300);else if(!automatic&&!globalThis.yuroQueuedStoryAction){globalThis.yuroQueuedStoryAction=action;const retry=()=>{if(authorityBusy||cloudSaveFlight){setTimeout(retry,120);return;}const a=globalThis.yuroQueuedStoryAction;globalThis.yuroQueuedStoryAction=null;if(a&&state.story.battle&&!state.story.battle.result)performStoryAction(a);};setTimeout(retry,120);}return automatic?'busy':false;}
 const b=state.story.battle;if(!b||b.result)return false;if(!Number.isSafeInteger(b.rngState)){notify('Recommence ce combat pour activer sa validation serveur.');return false;}
 const active=b.active,target=b.target??b.enemies.findIndex(u=>u.hp>0),at=Date.now(),previous=Math.random;
 
 const pk=b.players[active],weapon=action==='skill'&&[0,1,2].includes(pk?.tojiPick)?pk.tojiPick:undefined;if(pk)delete pk.tojiPick;
 Math.random=()=>{let x=b.rngState>>>0;x^=x<<13;x^=x>>>17;x^=x<<5;b.rngState=x>>>0;return b.rngState/4294967296;};let result;
 
 const renderNow=renderCombat;let renderLater=false;renderCombat=function(){renderLater=true;};
 try{result=authorityPerformStory(action,automatic);}finally{Math.random=previous;renderCombat=renderNow;}
 if(renderLater)renderCombat();
 if(result){try{authorityQueue({kind:'story-action',action,active,target,at,...(weapon!==undefined?{weapon}:{})});}catch(e){void saveCloudProgress();}
if(b.result||authorityCommands.length>=60)void saveCloudProgress(false,{defer:!!b.result});}return result;
};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
const authorityPerformAssist=performStoryAssist;
if(!globalThis.__yuroSkip)try{performStoryAssist=function(index){
 if(!cloudIsLive())return authorityPerformAssist(index);
 if(authorityBusy||cloudSaveFlight||authorityCommands.length>=64){if(!storyAuto)notify('Synchronisation en cours, réessaie dans un instant.');if(authorityCommands.length>=64&&!cloudSaveFlight&&!authorityBusy)void saveCloudProgress();return null;}
 const b=state.story.battle;if(!b||b.result||!Number.isSafeInteger(b.rngState))return null;const previous=Math.random;
 Math.random=()=>{let x=b.rngState>>>0;x^=x<<13;x^=x>>>17;x^=x<<5;b.rngState=x>>>0;return b.rngState/4294967296;};let result;
 try{result=authorityPerformAssist(index);}finally{Math.random=previous;}
 if(result){try{authorityQueue({kind:'story-assist',index});}catch(e){void saveCloudProgress();}}return result;
};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
const authorityGrantLoot=grantEvolutionLoot;
if(!globalThis.__yuroSkip)try{grantEvolutionLoot=function(...args){return cloudIsLive()?[]:authorityGrantLoot(...args);};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
const authoritySellDuplicates=sellDuplicates;
if(!globalThis.__yuroSkip)try{sellDuplicates=function(){if(!cloudIsLive())return authoritySellDuplicates();const ids=dupSaleCards(collectionScope()).map(c=>c.id);if(!ids.length){notify('Aucun doublon à revendre avec ces filtres.');return;}if(authorityBusy||cloudSaveState.blocked){void authorityImmediate({kind:'sale-duplicates',cardIds:ids}).then(ok=>{if(ok){updateStats();renderView();}});return;}const kiBefore=state.ki;authoritySellDuplicates();void authorityBackground({kind:'sale-duplicates',cardIds:ids,gain:Math.max(0,state.ki-kiBefore)},()=>{updateStats();if(!document.querySelector('dialog[open]'))renderView();});};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
const authoritySellCard=sellCard;
if(!globalThis.__yuroSkip)try{sellCard=function(id){if(!cloudIsLive())return authoritySellCard(id);if(authorityBusy||cloudSaveState.blocked){void authorityImmediate({kind:'sale',cardId:id}).then(ok=>{if(ok&&detailId===id&&$('cardDialog')?.open)renderDetail(id);});return;}const before=state.qty[id];authoritySellCard(id);if(state.qty[id]===before)return;void authorityBackground({kind:'sale',cardId:id},()=>{updateStats();if(detailId===id&&$('cardDialog')?.open)renderDetail(id);else if(!document.querySelector('dialog[open]'))renderView();});};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
if(!globalThis.__yuroSkip)try{document.addEventListener('click',async e=>{
 if(!cloudIsLive())return;const b=e.target.closest('button');if(!b||b.disabled)return;
 let command=null;
 if(b.hasAttribute('data-claim-ki'))command={kind:'daily'};
 else if(b.hasAttribute('data-story-map')){e.preventDefault();e.stopImmediatePropagation();stopStoryAuto();  const leaving=state.story?.battle;resetStoryPlayback();try{if(!authorityCommands.some(c=>c.kind==='story-leave'))authorityQueue({kind:'story-leave'});}catch(err){void authorityImmediate({kind:'story-leave'});}if(leaving){if(leaving.mode==='rogue'&&typeof rogueFlee==='function')rogueFlee(leaving);state.story.battle=null;if(typeof save==='function')save();}renderCombat();if(!cloudSaveFlight)void saveCloudProgress();return;}
 else if(b.hasAttribute('data-evo-go')){e.preventDefault();e.stopImmediatePropagation();const rule=evolutionRule(b.dataset.evoGo),from=rule&&evolutionCard(rule.from),to=rule&&evolutionCard(rule.to);const prestige=b.dataset.evoPrestige==='1'?true:b.dataset.evoPrestige==='0'?false:undefined; if(await authorityImmediate({kind:'evolution',ruleId:b.dataset.evoGo,...(prestige===undefined?{}:{prestige})})){if(rule&&from&&to&&typeof evoCinematic==='function')await evoCinematic({rule,from,to,prestige:prestige===true||(prestige===undefined&&typeof evolutionNormalCopies==='function'&&evolutionNormalCopies(from.id)<rule.copies)});if(view==='evolution')renderEvolution();}return;}
 else if(b.hasAttribute('data-confirm-card-upgrade')&&pendingCardUpgrade){const pending={...pendingCardUpgrade};e.preventDefault();e.stopImmediatePropagation();
  
  if(!authorityBusy&&!cloudSaveState.blocked){let stars=null;try{stars=upgradeCard(pending.id,pending.stars,pending.spend,pending.target,pending.gold===true);}catch(error){notify(error.message);return;}pendingCardUpgrade=null;$('cardUpgradeDialog')?.close();if(typeof renderView==='function'&&(view!=='combat'||!storyAnimating))renderView();openDetail(pending.id);notify('★ '+cardById(pending.id).name+' · '+stars+' / 5 étoiles');void authorityBackground({kind:'upgrade',cardId:pending.id,stars:pending.stars,target:pending.target,source:cardUpgradeSourceChoice.get(pending.id)||'auto',gold:pending.gold===true},()=>{updateStats();if(!document.querySelector('dialog[open]'))renderView();});return;}
  if(await authorityImmediate({kind:'upgrade',cardId:pending.id,stars:pending.stars,target:pending.target,source:cardUpgradeSourceChoice.get(pending.id)||'auto',gold:pending.gold===true})){pendingCardUpgrade=null;$('cardUpgradeDialog')?.close();openDetail(pending.id);notify('★ Amélioration validée.');}return;}
 if(!command)return;e.preventDefault();e.stopImmediatePropagation();b.disabled=true;try{if(await authorityImmediate(command))renderView();}finally{if(b.isConnected)b.disabled=false;}
},true);
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
if(!globalThis.__yuroSkip)try{if(cloudIsLive()&&state._authorityVersion!==1)void authorityImmediate({kind:'authority-init'});
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
if(!globalThis.__yuroSkip)try{{const authoritySwitchView=switchView;switchView=function(next,...rest){try{if(next!=='combat'&&globalThis.yuroStoryNext?.deferred===true&&serverAuthorityPending().length)void saveCloudProgress();}catch{}return authoritySwitchView(next,...rest);};}
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"server-authority.js");}
/* select-search.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
 const normalizeText=v=>String(v||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
 function enhance(select){
  if(select.dataset.searchReady||select.multiple||select.options.length<=12)return;
  select.dataset.searchReady='1';
  
  const around=select.parentElement?.parentElement;if(around&&around.querySelector('input[type=search],input[data-search],.admin-select-search'))return;
  const all=[...select.options].map(o=>o.cloneNode(true));
  const input=document.createElement('input');
  input.type='search';input.className='select-search';input.placeholder='Rechercher par nom…';input.autocomplete='off';
  input.setAttribute('aria-label','Rechercher dans la liste');
  input.style.cssText='display:block;width:100%;box-sizing:border-box;margin:6px 0 4px;padding:8px 10px;border-radius:10px;border:1px solid #ffffff2b;background:#0d0f17;color:inherit;font:inherit;font-size:14px';
  select.before(input);
  input.addEventListener('input',()=>{
   const q=normalizeText(input.value),current=select.value;
   const matches=q?all.filter(o=>!o.value||normalizeText(o.textContent).includes(q)):all;
   select.replaceChildren(...matches.map(o=>o.cloneNode(true)));
   if(!select.options.length){const none=document.createElement('option');none.textContent='Aucune carte trouvée';none.value='';none.disabled=true;select.append(none);}
   if([...select.options].some(o=>o.value===current))select.value=current;
   if(select.value!==current)select.dispatchEvent(new Event('change',{bubbles:true}));
  });
  
  input.addEventListener('keydown',e=>{if(e.key==='Enter')e.preventDefault();});
 }
 let queued=false;
 const scan=()=>{queued=false;for(const s of document.querySelectorAll('select:not([data-search-ready])'))enhance(s);};
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(scan);}};
 if(typeof MutationObserver==='function'&&document.body){new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});schedule();}
 else document.addEventListener('DOMContentLoaded',()=>{if(document.body)new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});schedule();});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"select-search.js");}
/* discord-tab.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){const INVITE='https://discord.gg/yurocollection';
 if(typeof headings!=='undefined')headings.discord=['COMMUNAUTÉ','Discord','Rejoins le serveur YURO.'];
 const icon='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.6 5.3A17.6 17.6 0 0 0 15.3 4l-.5 1a16 16 0 0 0-5.6 0L8.7 4a17.6 17.6 0 0 0-4.3 1.3C1.7 9.4 1 13.4 1.3 17.3a17.8 17.8 0 0 0 5.3 2.7l1.1-1.8a11.5 11.5 0 0 1-1.8-.9l.4-.3a12.6 12.6 0 0 0 11.4 0l.4.3c-.6.4-1.2.7-1.8.9l1.1 1.8a17.7 17.7 0 0 0 5.3-2.7c.4-4.6-.7-8.5-3.1-12ZM8.5 14.9c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2 1.9 1 1.9 2.2-.8 2.2-1.9 2.2Zm7 0c-1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2 1.9 1 1.9 2.2-.8 2.2-1.9 2.2Z"/></svg>';
 const nav=document.createElement('button');nav.className='nav-item discord-nav';nav.dataset.view='discord';nav.innerHTML='<span class="nav-icon">'+icon+'</span><span class="nav-copy"><b>DISCORD</b><em>Mises à jour & leaks</em></span>';
 
 
 const menu=document.getElementById('sidebarCreatorEvents'),trigger=document.querySelector('.sidebar [aria-controls="sidebarCreatorEvents"]')||document.querySelector('.sidebar [data-view="contest"]');
 if(menu&&menu.closest('.sidebar'))menu.after(nav);else if(trigger)trigger.after(nav);else document.querySelector('.sidebar nav')?.append(nav);
 
 
 
 
 
 const perks=[['新','Les mises à jour en premier','Chaque patch est annoncé sur le Discord avant d’arriver sur le site, avec la liste des nouveautés.'],['秘','Leaks de fonctionnalités','Aperçus exclusifs des cartes, modes et événements en préparation.'],['祭','Événements & concours','Concours, défis communautaires et récompenses réservées aux membres.'],['交','Échanges entre joueurs','Trouve la carte qu’il te manque et organise tes échanges.'],['声','Ton avis compte','Sondages et suggestions : la communauté décide des prochaines nouveautés.'],['助','Aide & signalement de bugs','Une question ou un souci ? L’équipe répond directement sur le serveur.']];
 const mark='<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#e8433a"/><path d="M15 15h11.5l5.5 10.5L37.5 15H49L37.6 34v15H26.4V34Z" fill="#f2ece0"/><path d="M41 49h8v-8z" fill="#f5c84b"/></svg>';
 const ext='target="_blank" rel="noopener noreferrer"';
 function html(){return `<section class="dc3" aria-labelledby="dc3Title">
  <header class="dc3-sign"><span class="dcx-sealdc" aria-hidden="true">${icon}</span><div class="dc3-id"><span class="dc3-kicker">COMMUNAUTÉ · DISCORD</span><h1 id="dc3Title" class="dc3-title">Le serveur de YURO</h1><p>Mises à jour en avant-première, leaks, événements et échanges : tout se passe d’abord sur le serveur.</p></div></header>
  <article class="dcx" aria-labelledby="dc3PassTitle"><div class="dcx-copy">
    <span class="dcx-k">${icon}<span>SERVEUR DISCORD OFFICIEL</span></span>
    <h2 id="dc3PassTitle" class="dcx-title">Viens discuter<br><em>avec les autres joueurs.</em></h2>
    <p class="dcx-lead">Un clic suffit : le lien ouvre Discord, dans l’application ou dans ton navigateur.</p>
    <div class="dcx-address"><span>L’ADRESSE DU SERVEUR</span><strong>discord.gg/yurocollection</strong><button type="button" class="dcx-copybtn" data-discord-copy>Copier</button></div>
    <a class="dcx-join" href="${INVITE}" ${ext}>${icon}<span>Rejoindre le Discord</span><b aria-hidden="true">→</b></a></div>
   <div class="dcx-art" aria-hidden="true"><span class="dcx-logo">${icon}</span>
    <div class="dcx-server"><span class="dcx-avatar">${mark}</span><div><strong>YURO</strong><small>Serveur officiel</small></div></div>
    <span class="dcx-badge"><i></i>Gratuit · Ouvert à tous</span></div></article>
  <section class="dc3-index" aria-labelledby="dc3IndexTitle"><h2 id="dc3IndexTitle" class="dc3-h"><b aria-hidden="true">目</b>Au sommaire du serveur</h2><ol>${perks.map(([k,t,d],i)=>`<li><span class="dc3-num" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span class="dc3-stamp" aria-hidden="true">${k}</span><div><strong>${t}</strong><p>${d}</p></div></li>`).join('')}</ol></section>
  <footer class="dc3-foot"><p>Le lien s’ouvre dans un nouvel onglet.</p><a class="dc3-btn dcx-footbtn" href="${INVITE}" ${ext}>${icon}<span>Ouvrir discord.gg/yurocollection</span></a></footer>
 </section>`;}
 const prev=renderView;renderView=function(){if(view==='discord'){document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');$('viewRoot').innerHTML=html();}else prev();};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-discord-copy]');if(!b)return;navigator.clipboard?.writeText(INVITE).then(()=>notify('Lien Discord copié ✓')).catch(()=>notify(INVITE));});
 if(location.hash==='#discord')switchView('discord',{scroll:false});})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"discord-tab.js");}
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
  <div class="mg-games">${Object.entries(GAMES).map(([id,g],k)=>`<article class="mg-game" style="--c:${g.color};--d:${k*90}ms"><span class="mg-game-k" aria-hidden="true" lang="ja">${g.kanji}</span><h2>${esc(g.title)}</h2><p>${esc(g.pitch)}</p><ul class="mg-game-facts"><li>${g.questions} questions</li><li>${live()?'+'+g.perAnswer+' ki par bonne réponse':'Sans ki (entraînement)'}</li>${id==='blindtest'?'<li>Extraits officiels Apple Music</li>':''}${Number(rec[id])>0?`<li class="is-rec">Record ${fr(rec[id])} / ${g.questions}</li>`:''}</ul><button type="button" class="mg-btn is-primary" data-mg-start="${id}" ${ui.busy?'disabled':''}>${ui.busy&&ui.game===id?'Préparation…':'Jouer'}</button></article>`).join('')}${typeof btrHubCard==='function'?btrHubCard(Object.keys(GAMES).length):''}</div></section>`;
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
  <div class="mg-choices is-posters">${q.choices.map((c,k)=>{const cls=r?(k===r.answer?'is-win':ui.answers[ui.i]===k?'is-lose is-shake':'is-dim'):'';return `<button type="button" class="mg-choice ${cls}" data-mg-answer="${k}" ${r||ui.busy?'disabled':''} style="--d:${k*60}ms"><span class="mg-poster">${coverFor(c.series)?`<img src="${esc(coverFor(c.series))}" data-series="${esc(c.series)}" alt="" loading="eager" decoding="async" referrerpolicy="no-referrer">`:`<img data-series="${esc(c.series)}" alt="" hidden referrerpolicy="no-referrer">`}</span><span>${esc(c.series)}</span>${flyKi(k)}</button>`;}).join('')}</div>`;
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
 
 function html(){if(typeof btrOpen==='function'&&btrOpen())return btrHTML();return ui.screen==='play'&&ui.round?playHTML():ui.screen==='result'?resultHTML():hubHTML();}
 
 function countUp(root){const els=root.querySelectorAll('[data-mg-count]');if(!els.length)return;const t0=performance.now(),dur=650;
  const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);for(const el of els)el.textContent=fr(Math.round(Number(el.dataset.mgCount)*e));if(p<1&&root.isConnected)requestAnimationFrame(step);};requestAnimationFrame(step);}
 function render(){
  if(typeof view==='undefined'||view!=='minigames')return;const root=document.getElementById('viewRoot');if(!root)return;
  const anim=ui.anim;root.innerHTML=html();ui.anim='';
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
globalThis.__yuroSkip=0;
