/* Écran de combat de la Brigade Fantôme sur le moteur et les cinématiques du jeu YURO 3.0 (fichier généré par tools/build-frame3.py). */
var __R=document;
function __bfNoop(){}
try{if(!infinityUI.data)infinityUI.data={me:{battle:null,best:0}};if(!infinityUI.data.me)infinityUI.data.me={battle:null,best:0};}catch(e){}
// ---- Pilote Brigade Fantôme : branche l'écran de combat du jeu sur le moteur du jeu ----
// Sans cet ensemble, le son d'impact plantait avant le calcul de la direction des attaques : la carte fonçait tout droit au lieu d'aller vers sa cible.

var __host=null,__opts=null,__hist=[],__hidx=0,__spect=false,__spTimer=null,__spPlay=false;
function renderInfinity(){
  if(!__R||!(__R===document||__R.host))return;storyAuto=infinityPlayback.auto;storyAnimating=infinityPlayback.animating;
  var b=infinityUI.data.me.battle;if(!b)return;
  (__R.getElementById('viewRoot')||__R.getElementById('bfStage')).innerHTML='<section class="combat-page infinity-page"><div class="infinity-layout is-fighting">'+infinityBattleHTML(b)+'</div></section>';
  try{positionStoryEffects();}catch(e){}try{infinityRefreshControls();}catch(e){}
  if(__spect)__R.querySelectorAll('[data-infinity-action],[data-infinity-active],[data-infinity-target],[data-infinity-autoplay],[data-infinity-replay],[data-infinity-start]').forEach(function(x){if(x.matches('[data-infinity-action],[data-infinity-autoplay],[data-infinity-replay],[data-infinity-start]'))x.style.display='none';x.disabled=true;x.style.pointerEvents='none';});
  if(__opts&&__opts.onChange)__opts.onChange(api.info());
}
function infinityScheduleAuto(){clearTimeout(infinityPlayback.timer);infinityPlayback.timer=null;var b=infinityUI.data.me.battle;if(!infinityPlayback.auto||!b||infinityPlayback.animating||b.result)return;
  var valid=function(u){return u&&u.hp>0&&!u.acted;};if(!valid(b.players[infinityPlayback.active]))infinityPlayback.active=b.players.findIndex(valid);if(infinityPlayback.active<0)return;
  infinityPlayback.timer=setTimeout(function(){infinityPlayback.timer=null;var bt=infinityUI.data.me.battle;if(!infinityPlayback.auto||infinityPlayback.animating||bt.result)return;var a=bt.players[infinityPlayback.active];if(!valid(a)){infinityPlayback.active=bt.players.findIndex(valid);a=bt.players[infinityPlayback.active];}
    if(a)performInfinityAction(canFullPower(a)?'ultimate':canHollowPurple(a)?'purple':canRage(a)?'rage':a.cooldown===0&&!combatSpentSpecial(a)&&!atomicLocked(a,a,bt)?'skill':'attack');},400/storySpeed);}
function performInfinityAction(action){
  if(action==='replay'||action==='start'){api.start(action==='start'?__opts.room+1:__opts.room);return;}
  var previous=infinityUI.data.me.battle;if(!previous||previous.result||infinityPlayback.animating)return;
  var target=previous.enemies[infinityPlayback.target]&&previous.enemies[infinityPlayback.target].hp>0&&!previous.enemies[infinityPlayback.target].banished?infinityPlayback.target:(function(i){return i<0?undefined:i;})(previous.enemies.findIndex(function(u){return u.hp>0&&!u.banished;}));
  var active=infinityPlayback.active,next;
  try{next=bfAdvance(previous,action,active,target);}catch(e){if(!(infinityPlayback.auto&&action==='skill')){notify(e.message);return;}try{next=bfAdvance(previous,'attack',active,target);action='attack';}catch(e2){notify(e2.message);return;}}
  __hist=__hist.slice(0,__hidx+1);__hist.push({b:next,action:action,active:active,target:target,from:previous});__hidx=__hist.length-1;
  infinityUI.data.me.battle=next;infinityAnimate(action,previous);renderInfinity();
}
function __click(e){
  var el=e.target.closest('button,[data-infinity-active],[data-infinity-target]');if(!el||el.disabled)return;var d=el.dataset;
  if(__spect&&!el.hasAttribute('data-infinity-speed')&&!el.hasAttribute('data-combat-fullscreen')&&!el.hasAttribute('data-infinity-lobby'))return;
  if(d.infinityAction){performInfinityAction(d.infinityAction);return;}
  if(d.infinityActive!==undefined&&!el.closest('[data-infinity-target]')){var u=infinityUI.data.me.battle.players[+d.infinityActive];if(u&&u.hp>0&&!u.acted&&!infinityPlayback.animating){infinityPlayback.active=+d.infinityActive;renderInfinity();}return;}
  if(d.infinityTarget!==undefined){infinityPlayback.target=+d.infinityTarget;renderInfinity();return;}
  if(el.hasAttribute('data-infinity-speed')){state.story.preferences.speed=state.story.preferences.speed===2?1:2;storySpeed=state.story.preferences.speed;renderInfinity();return;}
  if(el.hasAttribute('data-infinity-autoplay')){infinityPlayback.auto=!infinityPlayback.auto;renderInfinity();infinityScheduleAuto();return;}
  if(el.hasAttribute('data-infinity-replay')){performInfinityAction('replay');return;}
  if(el.hasAttribute('data-infinity-start')){performInfinityAction('start');return;}
  if(el.hasAttribute('data-infinity-lobby')){if(__opts.onQuit)__opts.onQuit();return;}
  if(el.hasAttribute('data-combat-fullscreen')){var h=__host;(document.fullscreenElement?document.exitFullscreen():h.requestFullscreen&&h.requestFullscreen());return;}
}
function __spStep(){clearTimeout(__spTimer);if(!__spect||!__spPlay)return;if(infinityPlayback.animating){__spTimer=setTimeout(__spStep,120);return;}if(__hidx>=__hist.length-1){__spPlay=false;if(__opts&&__opts.onChange)__opts.onChange(api.info());return;}
  __spTimer=setTimeout(function(){if(!__spect||!__spPlay||infinityPlayback.animating){__spStep();return;}var h=__hist[__hidx+1];__hidx++;infinityUI.data.me.battle=h.b;infinityPlayback.active=Math.max(0,h.active|0);infinityPlayback.target=h.target|0;infinityAnimate(h.action,h.from);renderInfinity();__spStep();},500/storySpeed);}
function __stop(){clearTimeout(__spTimer);clearTimeout(infinityPlayback.timer);clearTimeout(infinityPlayback.animationTimer);infinityPlayback.animating=false;storyAnimating=false;storyImpact=null;storyEntering=false;}

var api={
  mount:function(host,opts){__mode='castle';__opts=opts;if(opts.frame){__host=document.documentElement;__R=document;if(!document.__bfc){document.addEventListener('click',__click);document.__bfc=1;}return;}__host=host;var sr=host.shadowRoot||host.attachShadow({mode:'open'});
    sr.innerHTML='<link rel="stylesheet" href="'+opts.css+'"><div id="bfStage" class="bf-castle"></div>';__R=sr;sr.addEventListener('click',__click);},
  // Mode spectateur : rejoue un combat déjà simulé (états du moteur), sans pouvoir le modifier.
  spectate:function(steps,room){__mode='castle';__stop();__spect=true;__opts.room=room;state.story.preferences.speed=1;storySpeed=1;infinityPlayback.auto=false;
    __hist=steps.map(function(x,k){return {b:x.b,action:x.action,active:x.active,target:x.target,from:k?steps[k-1].b:null};});__hidx=0;infinityUI.data.me.battle=__hist[0].b;infinityPlayback.active=0;infinityPlayback.target=0;infinityAnimate('start',null);renderInfinity();__spPlay=true;__spTimer=setTimeout(__spStep,900);},
  play:function(on){__spPlay=on==null?!__spPlay:!!on;if(__spPlay)__spStep();else clearTimeout(__spTimer);if(__opts&&__opts.onChange)__opts.onChange(api.info());},
  start:function(room){__mode='castle';__stop();__spect=false;__opts.room=room;var b=bfCreate(room,__opts.team,null,{day:__opts.day});
    __hist=[{b:b,from:null}];__hidx=0;infinityUI.data.me.battle=b;infinityPlayback.active=Math.max(0,speedNextIndex(b.players));infinityPlayback.target=0;infinityAnimate('start',null);renderInfinity();},
  go:function(i){if(i<0||i>=__hist.length)return;__stop();__spPlay=false;__hidx=i;infinityUI.data.me.battle=__hist[i].b;infinityPlayback.active=Math.max(0,__hist[i].b.players.findIndex(function(p){return p.hp>0&&!p.acted;}));renderInfinity();},
  info:function(){return {hist:__hist,idx:__hidx,room:__opts&&__opts.room,battle:infinityUI.data.me.battle,spect:__spect,playing:__spPlay};},
  stop:__stop,
  engine:BF_ENGINE
};
(typeof window!=="undefined"?window:self).BFCastle=api;

/*__DUEL_BEGIN*/
/* moteur ranked : engine3.js */
var __mode='castle',__D=null,__dh=[],__di=0;
var __cRender=renderInfinity,__cAuto=infinityScheduleAuto,__cPerform=performInfinityAction,__cResult=infinityResultHTML;
infinityResultHTML=function(b){if(__mode!=='duel')return __cResult(b);var D=__D,won=D.winner===0,draw=D.winner==='draw',n=__opts.names||['Toi','Adversaire'];
  return '<section class="story-end-screen '+(won?'won':'lost')+'"><div class="story-end-panel"><div class="story-result-trophy">'+storyResultEmblem(won)+'</div><h2 id="storyResultTitle" tabindex="-1">'+(draw?'ÉGALITÉ':won?'VICTOIRE':'DÉFAITE')+'</h2><p>'+escapeHTML(n[0])+' contre '+escapeHTML(n[1])+' · '+(D.b.turn)+' tours.</p>'+(__opts.remote?'<p>Tournoi de la Brigade : la suite arrive dans quelques secondes.</p>':'<p>Simulation : aucun Elo n’est en jeu.</p><div class="story-end-actions"><button class="btn primary" data-infinity-replay>Rejouer le match</button><button class="btn ghost" data-infinity-lobby>Changer les équipes</button></div>')+'</div></section>';};
function duelView(){var D=__D,anim=infinityPlayback.animating&&D.animB,side=anim?D.animSide:(D.winner!=null?0:D.s);var pb=anim?D.animB:duelPersp(D.b,side);pb=Object.assign({},pb);
  pb.room=1;pb.result=D.winner==null||anim&&!D.animB.result?null:(D.winner===side?'win':'loss');return {pb:pb,side:side,anim:!!anim};}
renderInfinity=function(){if(__mode!=='duel'){__cRender();__animToggle();return;}if(!__R||!(__R===document||__R.host)||!__D)return;storyAuto=infinityPlayback.auto;storyAnimating=infinityPlayback.animating;
  var D=__D,v=duelView(),pb=v.pb,n=__opts.names||['Toi','Adversaire'];infinityUI.data.me.battle=pb;
  if(!v.anim&&!duelReady(pb.players[infinityPlayback.active])){var k=pb.players.findIndex(duelReady);infinityPlayback.active=k<0?0:k;}
  if(!pb.enemies[infinityPlayback.target]||pb.enemies[infinityPlayback.target].hp<=0){var t=pb.enemies.findIndex(function(u){return u.hp>0;});infinityPlayback.target=t<0?0:t;}
  var title=v.anim?(v.side===0?'Tu passes à l’action':n[v.side]+' passe à l’action'):n[0]+' VS '+n[1];
  var html=duelSimBattleHTML(pb,v.side!==((__opts&&__opts.bottom)|0)).replace(/Chambre 1(?!\d)/g,escapeHTML(title)).replace(/CHAMBRE 1(?!\d)/g,'RANKED · SIMULATION').replace(/Château de l’infini/g,'Combat Ranked');
  (__R.getElementById('viewRoot')||__R.getElementById('bfStage')).innerHTML='<section class="combat-page infinity-page"><div class="infinity-layout is-fighting">'+html+'</div></section>';
  var ar=__R.querySelector('.story-arena');if(ar){ar.setAttribute('data-ranked-arena','true');ar.style.setProperty('--ranked-arena-bg','url("https://yurocollection.fr/card-art/39bf0ebd97948441.webp")');}
  var pl=__R.querySelector('.story-playback>span');if(pl)pl.textContent=D.winner!=null?'MATCH TERMINÉ':v.anim?(v.side===0?'TON ACTION':'ACTION DE '+n[v.side].toUpperCase()):(D.s===0?'À TOI DE JOUER':'AU TOUR DE '+n[D.s].toUpperCase());
  try{positionStoryEffects();}catch(e){}try{infinityRefreshControls();}catch(e){}
  var ai=!v.anim&&D.winner==null&&__opts.ai&&__opts.ai[D.s];var me=pb.players[infinityPlayback.active];
  __R.querySelectorAll('[data-infinity-active]').forEach(function(b){var u=pb.players[+b.dataset.infinityActive];if(ai||!duelReady(u))b.disabled=true;});
  __R.querySelectorAll('[data-infinity-action]').forEach(function(b){var a=b.dataset.infinityAction;if(a==='replay'||a==='start')return;if(ai||v.anim||(me&&me.frozen>0&&a!=='skill'))b.disabled=true;});
  __animToggle();if(__opts.onChange)__opts.onChange(duelApi.info());};
infinityScheduleAuto=function(){if(__mode!=='duel')return __cAuto();clearTimeout(infinityPlayback.timer);infinityPlayback.timer=null;var D=__D;if(!D||D.winner!=null||infinityPlayback.animating||__di!==__dh.length-1)return;
  var ai=__opts.ai&&__opts.ai[D.s];if(!ai&&!infinityPlayback.auto)return;
  infinityPlayback.timer=setTimeout(function(){infinityPlayback.timer=null;if(infinityPlayback.animating||__D!==D)return;
    var simple=function(){var m=duelPolicy(D);if(!m)return;infinityPlayback.active=m.i;infinityPlayback.target=m.t;for(const a of m.order){if(duelPerform(a,true))return;}};
    // Ordinateur « fort » : il joue le coup que le coach juge le meilleur (mêmes calculs que l'analyse de tes coups).
    if(ai&&__opts.aiPick){var tok=D;Promise.resolve(__opts.aiPick(D)).then(function(mv){if(__D!==tok)return;if(__opts.remote){if(!mv)return;var go=function(){if(__D!==tok)return;if(infinityPlayback.animating)return setTimeout(go,150);infinityPlayback.active=mv.i;infinityPlayback.target=mv.t;if(!duelPerform(mv.a,true)&&__opts.onBad)__opts.onBad(mv);};return go();}if(infinityPlayback.animating)return;if(!mv)return simple();infinityPlayback.active=mv.i;infinityPlayback.target=mv.t;if(!duelPerform(mv.a,true))simple();}).catch(function(){if(__D===tok&&!__opts.remote)simple();});return;}
    simple();},(ai?600:400)/storySpeed);};
function duelPerform(action,quiet){var D=__D;if(!D||D.winner!=null||infinityPlayback.animating)return false;var side=D.s,pb=duelPersp(D.b,side),active=infinityPlayback.active,actor=pb.players[active];
  if(!duelReady(actor)){if(!quiet)notify('Cette carte a déjà joué, est figée ou K.O.');return false;}
  if(actor.frozen>0&&action!=='skill'){if(!quiet)notify(actor.name+' est figé : il ne peut pas agir.');return false;}
  var target=pb.enemies[infinityPlayback.target]&&pb.enemies[infinityPlayback.target].hp>0&&!pb.enemies[infinityPlayback.target].banished?infinityPlayback.target:(function(i){return i<0?undefined:i;})(pb.enemies.findIndex(function(u){return u.hp>0&&!u.banished;}));
  var next;try{next=duelAdvanceCore(pb,action,active,target);}catch(e){if(!quiet)notify(e.message);return false;}
  var D2=duelAfter(side,structuredClone(next));D2.animSide=side;D2.animB=next;next.result=D2.winner==null?null:(D2.winner===side?'win':'loss');
  __dh=__dh.slice(0,__di+1);__dh.push({D:D2,from:D,side:side,mv:{i:active,a:action,t:target}});__di=__dh.length-1;__D=D2;
  infinityUI.data.me.battle=next;infinityAnimate(action,pb);renderInfinity();return true;}
performInfinityAction=function(action){if(__mode!=='duel')return __cPerform(action);if(action==='replay'||action==='start'||action==='lobby'){if(__opts.remote)return;duelApi.start(__opts.starter);return;}duelPerform(action,false);};
var duelApi={
  mount:function(host,opts){__mode='duel';__opts=opts;if(opts.frame){__host=document.documentElement;__R=document;if(!document.__bfc){document.addEventListener('click',__click);document.__bfc=1;}return;}__host=host;var sr=host.shadowRoot||host.attachShadow({mode:'open'});
    sr.innerHTML='<link rel="stylesheet" href="'+opts.css+'"><div id="bfStage" class="bf-castle"></div>';__R=sr;if(!sr.__bfc){sr.addEventListener('click',__click);sr.__bfc=1;}},
  start:function(starter){__mode='duel';__stop();if(starter==null)starter=Math.random()<.5?0:1;__opts.starter=starter;__D=duelStart(__opts.A,__opts.B,starter);__dh=[{D:__D,from:null}];__di=0;infinityPlayback.active=0;infinityPlayback.target=0;
    infinityUI.data.me.battle=duelPersp(__D.b,__D.s);infinityAnimate('start',null);renderInfinity();infinityScheduleAuto();},
  go:function(i){if(i<0||i>=__dh.length)return;__stop();__di=i;__D=__dh[i].D;infinityPlayback.active=0;renderInfinity();infinityScheduleAuto();},
  info:function(){return {hist:__dh,idx:__di,D:__D};},
  // Arène de tournoi : reprend un combat déjà commencé (coups rejoués par le moteur) sans animation.
  jump:function(D){__mode='duel';__stop();__D=D;__dh=[{D:D,from:null}];__di=0;infinityPlayback.active=0;infinityPlayback.target=0;infinityUI.data.me.battle=duelPersp(D.b,D.winner!=null?0:D.s);renderInfinity();infinityScheduleAuto();},
  stop:function(){__stop();},
  engine:BF_DUEL
};
(typeof window!=="undefined"?window:self).BFDuel=duelApi;

// Case à cocher « Animations des techniques » : quand elle est décochée, les techniques s'appliquent sans leur cinématique.
var __noSkillAnim=false;try{__noSkillAnim=typeof localStorage!=='undefined'&&localStorage.getItem('bf-noSkillAnim')==='1';}catch(e){}
var __cAnimate=infinityAnimate,__cReduced=reducedMotion;
infinityAnimate=function(action,previous){var off=__noSkillAnim&&action&&['attack','start','replay','guard'].indexOf(action)<0;var r;if(!off)r=__cAnimate(action,previous);else{reducedMotion=function(){return true;};try{r=__cAnimate(action,previous);}finally{reducedMotion=__cReduced;}}__seiichiRiseMark(previous);return r;};
// Résurrection de Seiichi (GAIBU SUZAKU) : le jeu lance la cinématique quand storyImpact.seiichiRise est posé ; notre copie du moteur ne le posait pas, la cinématique ne se voyait donc jamais (25/11).
function __seiichiRiseMark(previous){try{var nb=infinityUI.data.me&&infinityUI.data.me.battle;if(!storyImpact||!nb||!previous)return;for(var k=0;k<nb.players.length;k++){var u=nb.players[k],o=previous.players[k];if(u&&o&&u.seiichiRevived&&!o.seiichiRevived){storyImpact.seiichiRise=k+1;storyImpact.seiichiRiseAt=(nb.lastCounters||[]).some(function(h){return h.player===k;})?'counter':'hit';break;}}}catch(e){}}
function __animToggle(){if(!__R||!__R.querySelector)return;var host=__R.querySelector('.story-playback')||__R.querySelector('.story-actions');if(!host||__R.getElementById('bfAnimTg'))return;
  // Les deux cases (animations, son) l'une sous l'autre, alignées sur le même bord gauche, le bloc centré (Nicolas 29/11).
  var wr=document.createElement('div');wr.id='bfTgWrap';wr.style.cssText='display:grid;justify-content:center;justify-items:start;gap:8px;margin-top:10px';host.appendChild(wr);
  var l=document.createElement('label');l.id='bfAnimTg';l.style.cssText='display:flex;align-items:center;gap:8px;font:600 12px/1.2 Outfit,system-ui,sans-serif;letter-spacing:.04em;color:#e9e3ff;cursor:pointer;user-select:none;justify-content:flex-start';
  l.innerHTML='<input type="checkbox" style="width:16px;height:16px;accent-color:#b297f5;cursor:pointer"'+(__noSkillAnim?'':' checked')+'><span>Animations des techniques</span>';
  l.querySelector('input').addEventListener('change',function(e){__noSkillAnim=!e.target.checked;try{localStorage.setItem('bf-noSkillAnim',__noSkillAnim?'1':'0');}catch(_){}});wr.appendChild(l);
  // Son des combats (voix et bruitages du jeu) : coupable comme les animations, choix gardé sur l'appareil.
  if(!__R.getElementById('bfSndTg')){var sl=document.createElement('label');sl.id='bfSndTg';sl.style.cssText=l.style.cssText;
    sl.innerHTML='<input type="checkbox" style="width:16px;height:16px;accent-color:#b297f5;cursor:pointer"'+(state.sound?' checked':'')+'><span>Son</span>';
    sl.querySelector('input').addEventListener('change',function(e){state.sound=!!e.target.checked;try{localStorage.setItem('bf-sound',state.sound?'1':'0');}catch(_){}
      if(!state.sound){try{if(typeof stopTechniqueAudio==='function')stopTechniqueAudio();}catch(_){}try{cardAudioContext&&cardAudioContext.suspend();}catch(_){}try{document.querySelectorAll('audio').forEach(function(a){a.pause();});}catch(_){}}
      else{try{cardAudioContext&&cardAudioContext.resume();}catch(_){}}});wr.appendChild(sl);}}

// Même écran que infinityBattleHTML, mais ton équipe reste toujours en bas : quand l'adversaire agit, ses cartes restent en haut (comme l'écran de duel du jeu, option reverseTeams).
function duelSimBattleHTML(raw,reverse){var map=function(u,i,enemy){return Object.assign({},u,{cardId:enemy?-i-1:i+1});};
  var act=raw.players[infinityPlayback.active]&&raw.players[infinityPlayback.active].hp>0&&!raw.players[infinityPlayback.active].acted?infinityPlayback.active:raw.players.findIndex(function(p){return p.hp>0&&!p.acted;});
  var b=Object.assign({},raw,{mode:'infinity',active:act,target:infinityPlayback.target,players:raw.players.map(function(u,i){return map(u,i,false);}),enemies:raw.enemies.map(function(u,i){return map(u,i,true);}),result:raw.result==='win'?'won':raw.result==='loss'?'lost':null});infinityPlayback.active=b.active;
  var html=storyBattleHTML(b,{reverseTeams:!!reverse,level:{id:'infinity',worldId:'infinity',act:raw.room,title:'Chambre '+raw.room,series:'Château de l’infini',color:'#b6b0ed'},fighter:function(u,i,enemy,battle){return storyFighterHTML(u,i,enemy,Object.assign({},battle,{mode:'duel'}),Object.assign({},u,{color:rarityColors[u.rarity]||'#bd9df1'}));},end:infinityResultHTML});
  return html.replace('class="story-battle ','class="story-battle infinity-shared-battle ').replaceAll('data-story-map','data-infinity-lobby').replaceAll('data-story-action','data-infinity-action').replaceAll('data-story-active','data-infinity-active').replaceAll('data-story-target','data-infinity-target').replaceAll('data-story-speed','data-infinity-speed').replaceAll('data-story-autoplay','data-infinity-autoplay').replace(/MONDE [^<·]*· ACTE \d+/,'CHAMBRE '+raw.room);}

/*__bfCounterFix 27/11 : (1) la riposte vient de l'ennemi noté dans lastCounters ; avant, le « premier ennemi vivant » fonçait AUSSI,
  d'où deux cartes qui bougeaient en même temps sur une attaque simple. (2) Une riposte annulée par le Haki n'avait aucune animation :
  l'ennemi fonce maintenant sur la carte protégée au moment où « ANNULÉ » s'affiche. */
try{infinityAnimate=(function(f){return function(action,previous){var r=f.apply(this,arguments);try{var I=storyImpact,next=infinityUI.data.me.battle;if(I&&previous&&next){
 I.counters=(I.counters||[]).slice();
 if(I.hakiBlocks&&I.hakiBlocks.length){var L=(next.log||[]).slice((previous.log||[]).length);L.forEach(function(t){var m=/^HAKI ! L’attaque de (.+) sur (.+) est annulée\.$/.exec(t);if(!m)return;var e=next.enemies.findIndex(function(u){return u.name===m[1];}),p=next.players.findIndex(function(u){return u.name===m[2];});if(e>=0&&p>=0)I.counters.push({enemy:-e-1,player:p+1,damage:0,oldHp:next.players[p].hp,blocked:true});});}
 if(I.counters.length){var own=I.counters.find(function(h){return h.player===I.player&&!h.blocked;})||I.counters[0];I.counterEnemy=own.enemy;}
}}catch(_){}return r;};})(infinityAnimate);}catch(_){}
/*__bfCounterSeq 27/11 (Nicolas : « dans le jeu les cartes attaquent l'une après l'autre, pas en même temps ») :
  quand plusieurs ennemis frappent dans le même coup (fin de tour), chaque frappe part après la précédente (0,75 s d'écart à vitesse ×1),
  la carte touchée encaisse au moment de SA frappe, et le coup suivant attend la fin de la dernière frappe. */
var __bfSeqGap=.75;
try{infinityAnimate=(function(f){return function(action,previous){var nb=infinityUI.data.me.battle,n=((nb&&nb.lastCounters)||[]).length+((nb&&nb.lastHakiBlocks)||[]).length,extra=n>1?(n-1)*__bfSeqGap*1000/(storySpeed||1):0;
 if(!extra)return f.apply(this,arguments);var st=window.setTimeout;window.setTimeout=function(fn,ms){if(fn===infinityFinishAnimation)ms=(+ms||0)+extra;return st.apply(window,arguments.length>2?[fn,ms].concat([].slice.call(arguments,2)):[fn,ms]);};
 try{return f.apply(this,arguments);}finally{window.setTimeout=st;}};})(infinityAnimate);}catch(_){}
try{positionStoryEffects=(function(f){return function(){var r=f.apply(this,arguments);try{var I=storyImpact,root=(typeof __R!=='undefined'&&__R)||document,arena=root.querySelector('.story-battle');if(!I||!arena||!I.counters||I.counters.length<2)return r;
 var base=getComputedStyle(arena).getPropertyValue('--counter-moment').trim()||'1.02s',bt=1/(storySpeed||1),mom=function(k){return k?'calc('+base+' + '+(k*__bfSeqGap*bt).toFixed(3)+'s)':base;},doneE={},byP={};
 I.counters.forEach(function(h,k){var e=root.querySelector('[data-fighter-side="enemy"][data-fighter-id="'+h.enemy+'"]');if(e&&!doneE[h.enemy]){doneE[h.enemy]=1;if(k)e.style.setProperty('--counter-moment',mom(k));}(byP[h.player]=byP[h.player]||[]).push({k:k,h:h});});
 Object.keys(byP).forEach(function(pid){var L=byP[pid],pl=root.querySelector('[data-fighter-side="player"][data-fighter-id="'+pid+'"]');if(!pl)return;var first=L[0].k,last=L[L.length-1].k;
  if(first)pl.style.setProperty('--counter-moment',mom(first));
  pl.style.setProperty('--player-fall','calc('+mom(last)+' + '+(.43*bt).toFixed(3)+'s)');
  var lab=pl.querySelector('.story-changing-label');if(lab)lab.style.setProperty('--label-impact',mom(last));
  var dmg=function(h){return Math.max(0,Math.min(h.damage,Number.isFinite(h.oldHp)?h.oldHp:h.damage));},hits=L.filter(function(x){return !x.h.blocked&&dmg(x.h)>0;});if(hits.length<2)return;
  // Un chiffre de dégâts par frappe, chacun au moment de SA frappe (avant : le total d'un coup, à la première).
  var sp=[].slice.call(pl.querySelectorAll('.story-damage.is-counter')).find(function(x){return !x.classList.contains('geass-extra');});
  if(sp){sp.textContent='−'+dmg(hits[0].h);sp.style.animationDelay=mom(hits[0].k);for(var q=1;q<hits.length;q++){var c=sp.cloneNode(true);c.textContent='−'+dmg(hits[q].h);c.style.animationDelay=mom(hits[q].k);sp.parentNode.appendChild(c);}}
  // Secousse à CHAQUE frappe, y compris quand la dernière met la carte K.O. (la chute vient après la dernière frappe).
  var sec=function(v){var pr=document.createElement('i');pr.style.animationDelay=v;pl.appendChild(pr);var t=parseFloat(getComputedStyle(pr).animationDelay)||0;pr.remove();return t;};
  var btn=pl.querySelector(':scope>button');if(btn){var parts;
   if(pl.classList.contains('is-dying'))parts=hits.map(function(x){return 'cardHitShake calc(.5s * '+bt+') '+mom(x.k)+' ease both';}).concat(['cardDefeat calc(.9s * '+bt+') calc('+mom(last)+' + '+(.43*bt).toFixed(3)+'s) cubic-bezier(.25,.5,.5,1) both']);
   else if(pl.classList.contains('counter-hit'))parts=hits.map(function(x){return 'storyHeavyImpact calc(.4s * '+bt+') '+mom(x.k)+' ease-out both';});
   if(parts)btn.style.setProperty('animation',parts.join(', '),'important');}
  // PV : le chiffre et la barre descendent frappe après frappe (avant : directement au total).
  var mx=+((pl.querySelector('[aria-valuemax]')||{}).getAttribute?pl.querySelector('[aria-valuemax]').getAttribute('aria-valuemax'):0)||0,hd=pl.querySelector('.story-health'),aft=pl.querySelector('.story-hp-after');
  if(mx&&hd&&aft){var after=function(q){return Math.max(0,hits[q].h.oldHp-dmg(hits[q].h));},txt=function(v){return '♥ '+v+' / '+mx+' PV'+(v===0?' · K.O.':'');};
   if(lab)lab.style.setProperty('--label-impact',mom(hits[0].k));aft.textContent=txt(after(0));hd.style.setProperty('--hp-after',(after(0)/mx*100)+'%');var bi=hd.querySelector('i');if(bi)bi.style.width=(after(0)/mx*100)+'%';
   var t0=performance.now();hits.slice(1).forEach(function(x,q){var at=sec(mom(x.k))*1000;setTimeout(function(){if(!pl.isConnected)return;var prev=after(q),now=after(q+1);aft.textContent=txt(now);hd.style.setProperty('--hp-before',(prev/mx*100)+'%');hd.style.setProperty('--hp-after',(now/mx*100)+'%');if(bi){bi.style.width=(now/mx*100)+'%';bi.style.animation='none';void bi.offsetWidth;bi.style.animation='combatHp '+(.45*bt).toFixed(3)+'s 0s ease both';}},Math.max(0,at-(performance.now()-t0)));});}
 });}catch(_){window.__bfSeqErr=String(_&&_.stack||_);}return r;};})(positionStoryEffects);}catch(_){}
/*__bfAudioUnlock 27/11 : sur iPhone/iPad, le son ne part que si le contexte audio est créé ou relancé PENDANT un geste (toucher, clic),
  et la session audio doit être en « playback » pour ne pas être coupée par le bouton silencieux. Avant, le contexte était créé au premier son
  (hors geste) et restait muet. */
try{(function(){var unl=function(){try{if(!state.sound)return;try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(_){}
 var A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!cardAudioContext)cardAudioContext=new A();
 if(cardAudioContext.state!=='running')cardAudioContext.resume().catch(function(){});
 var b=cardAudioContext.createBuffer(1,1,22050),src=cardAudioContext.createBufferSource();src.buffer=b;src.connect(cardAudioContext.destination);src.start(0);
 if(!unl.el){try{unl.el=new Audio('data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMAAAAAAAAAAAAAAA//tQxAADB8AhSmxhIIEVCSiJrDCQBTcu3UrAIwUdkRgQbFAZC1CQEwTJ9mjRvBA4UOLD8nKVOWfh+UlK3z/177OXrfOdKl7pyn3Xf//WreyTRUoAWgBgkOAGbZHBgG1OF6zM82DWbZaUmMBptgQhGjsyYqc9ae9XFz280948NMBWInljyzsNRFLPWdnZGWrddDsjK1unuSrVN9jJsK8KuQtQCtMBjCEtImISdNKJOopIpBFpNSMbIHCSRpRR5iakjTiyzLhchUUBwCgyKiweBv/7UsQbg8isVNoMPMjAAAA0gAAABEVFGmgqK////9bP/6XCykxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq');unl.el.setAttribute('playsinline','');}catch(_){unl.el=null;}}
 if(unl.el){try{var pp=unl.el.play();if(pp&&pp.catch)pp.catch(function(){});}catch(_){}}
 }catch(_){}};['pointerdown','touchend','click','keydown'].forEach(function(ev){document.addEventListener(ev,unl,{capture:true,passive:true});});})();}catch(_){}
/*__DUEL_END*/
