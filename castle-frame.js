/* Simulateur du Château : le code du jeu 3.0 tel quel (renderInfinity, performInfinityAction → infinityLocalPlay → towerAdvanceBattle,
   infinityAnimate, Auto Play, boutons son / ×2 / passer). Seul le serveur du château est remplacé par un combat créé ici avec le moteur du jeu.
   Chargé après frame3.js : remet les fonctions d'origine du jeu (gardées dans window.__G0 par battle-frame3.html) et remplace window.BFCastle. */
(function(){
  var W=window,G=W.__G0||{},O=null,H=[],I=0,spect=false,spPlay=false,spT=null,mode='off',busy=false;
  function on(){return mode==='castle';}
  // Fonctions d'origine du jeu, chacune seulement quand le château de la Brigade est actif (le ranked et l'Abysse gardent les leurs).
  ['renderInfinity','infinityScheduleAuto','performInfinityAction','infinityResultHTML','infinityAnimate'].forEach(function(k){var orig=G[k],glue=W[k];if(typeof orig!=='function')return;
    W[k]=function(){return (on()||typeof glue!=='function')?orig.apply(this,arguments):glue.apply(this,arguments);};});
  var renderOrig=W.renderInfinity;
  W.renderInfinity=function(){var r=renderOrig.apply(this,arguments);if(on()){if(spect)lockControls();if(O&&O.onChange)try{O.onChange(api.info());}catch(e){}}return r;};
  // Le serveur du château : ici rien ne part sur internet.
  var reqOrig=W.infinityRequest;
  W.infinityRequest=function(body){if(!on())return reqOrig?reqOrig.apply(this,arguments):Promise.reject(new Error('hors ligne'));
    var a=body&&body.action;if(a==='abandon'){var b=Object.assign({},infinityUI.data.me.battle,{result:'loss'});return Promise.resolve({me:{battle:b}});}
    return Promise.resolve({});};
  // Chaque coup joué en local par le jeu est gardé pour les flèches ‹ › et le coach.
  var lpOrig=W.infinityLocalPlay;
  W.infinityLocalPlay=function(action){var before=infinityUI.data&&infinityUI.data.me&&infinityUI.data.me.battle,act=infinityPlayback.active,tg=infinityPlayback.target;
    var r=lpOrig.apply(this,arguments);
    if(on()){var after=infinityUI.data.me.battle;try{infinityPending.actions.length=0;}catch(e){}
      if(after&&after!==before){H=H.slice(0,I+1);H.push({b:after,action:action,active:act,target:tg,from:before});I=H.length-1;if(O&&O.onChange)try{O.onChange(api.info());}catch(e){}}}
    return r;};
  try{W.infinityPendingSave=(function(o){return function(){if(on())return;return o&&o.apply(this,arguments);};})(W.infinityPendingSave);}catch(e){}
  // Boutons de fin de combat : rejouer / chambre suivante / quitter, gérés ici (le jeu demanderait au serveur).
  document.addEventListener('click',function(e){if(!on())return;var b=e.target.closest&&e.target.closest('button,[data-infinity-replay],[data-infinity-start],[data-infinity-lobby]');if(!b)return;
    if(spect&&b.closest('.story-actions,[data-infinity-target],[data-infinity-active]')){e.preventDefault();e.stopImmediatePropagation();return;}
    if(b.hasAttribute('data-infinity-replay')||b.dataset.infinityAction==='replay'){e.preventDefault();e.stopImmediatePropagation();api.start(O.room);}
    else if(b.hasAttribute('data-infinity-start')||b.dataset.infinityAction==='start'){e.preventDefault();e.stopImmediatePropagation();api.start((O.room|0)+1);}
    else if(b.hasAttribute('data-infinity-lobby')||b.hasAttribute('data-story-map')||/Quitter le combat/.test(b.textContent||'')){e.preventDefault();e.stopImmediatePropagation();stop();if(O.onQuit)O.onQuit();}},true);
  function lockControls(){document.querySelectorAll('#viewRoot .story-actions button,#viewRoot [data-infinity-autoplay],#viewRoot [data-infinity-target],#viewRoot [data-infinity-active]').forEach(function(x){x.disabled=true;x.style.pointerEvents='none';});}
  function setup(){try{if(W.BFDuel&&W.BFDuel.off)W.BFDuel.off();}catch(e){}var st=document.getElementById('bfStage');if(st&&!document.getElementById('viewRoot'))st.innerHTML='<div id="viewRoot"></div>';
    mode='castle';try{view='combat';storyMode='infinity';}catch(e){}
    try{if(!infinityUI.data||!infinityUI.data.season)infinityUI.data={season:{id:'BF',active:true},me:{battle:null,best:0,revision:1}};infinityUI.showLobby=false;infinityUI.error='';infinityUI.busy=false;infinityUI.loading=false;}catch(e){}
    try{cloudIsLive=function(){return false;};save=function(){};}catch(e){}}
  function stop(){clearTimeout(spT);spPlay=false;try{clearTimeout(infinityPlayback.timer);clearTimeout(infinityPlayback.animationTimer);infinityPlayback.auto=false;infinityPlayback.animating=false;storyAnimating=false;storyImpact=null;storyEntering=false;}catch(e){}}
  function show(b,animFrom,action){infinityUI.data.me=Object.assign({},infinityUI.data.me,{battle:b,best:Math.max(infinityUI.data.me.best||0,(O&&O.room|0)-1)});infinityUI.showLobby=false;
    if(action){infinityAnimate(action,animFrom);}renderInfinity();}
  function spStep(){clearTimeout(spT);if(!spect||!spPlay)return;if(infinityPlayback.animating){spT=setTimeout(spStep,120);return;}
    if(I>=H.length-1){spPlay=false;if(O&&O.onChange)O.onChange(api.info());return;}
    spT=setTimeout(function(){if(!spect||!spPlay||infinityPlayback.animating)return spStep();var h=H[I+1];I++;infinityPlayback.active=Math.max(0,h.active|0);infinityPlayback.target=h.target|0;show(h.b,h.from,h.action);spStep();},500/(storySpeed||1));}
  var api={
    mount:function(host,opts){O=opts||{};setup();},
    start:function(room){if(!O)return;stop();setup();spect=false;O.room=room;var b=bfCreate(room,O.team,null,{day:O.day});if(!Number.isSafeInteger(b.rngState))b.rngState=(Math.random()*2147483647)>>>0;
      H=[{b:b,from:null}];I=0;infinityPlayback.active=Math.max(0,speedNextIndex(b.players));infinityPlayback.target=0;show(b,null,'start');},
    spectate:function(steps,room){if(!O)return;stop();setup();spect=true;O.room=room;try{state.story.preferences.speed=1;storySpeed=1;}catch(e){}
      H=steps.map(function(x,k){return {b:x.b,action:x.action,active:x.active,target:x.target,from:k?steps[k-1].b:null};});I=0;infinityPlayback.active=0;infinityPlayback.target=0;show(H[0].b,null,'start');spPlay=true;spT=setTimeout(spStep,900);},
    play:function(v){spPlay=v==null?!spPlay:!!v;if(spPlay)spStep();else clearTimeout(spT);if(O&&O.onChange)O.onChange(api.info());},
    go:function(i){if(i<0||i>=H.length)return;stop();I=i;var b=H[i].b;infinityPlayback.active=Math.max(0,b.players.findIndex(function(p){return p.hp>0&&!p.acted;}));show(b,null,null);},
    info:function(){return {hist:H,idx:I,room:O&&O.room,battle:infinityUI.data&&infinityUI.data.me&&infinityUI.data.me.battle,spect:spect,playing:spPlay};},
    stop:function(){stop();},
    off:function(){stop();mode='off';},
    engine:(W.BFCastle&&W.BFCastle.engine)||W.BF_ENGINE
  };
  W.BFCastle=api;
  // Quand le ranked ou l'Abysse prend le cadre, le château se met en veille.
  ['BFDuel','BFAbyss'].forEach(function(n){var o=W[n];if(!o)return;['mount','start','jump'].forEach(function(m){var f=o[m];if(typeof f==='function')o[m]=function(){mode='off';if(n==='BFAbyss')try{W.BFDuel.off();}catch(e){}return f.apply(this,arguments);};});});
})();
