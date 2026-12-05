/* Simulateur ranked de la Brigade Fantôme : le VRAI écran Ranked 3.0 du jeu (renderRanked / duelBattleHTML, choix secrets simultanés,
   boutons et animations du jeu), branché sur un « serveur ranked » local qui fait tourner le moteur du jeu (engine3.js).
   Chargé par battle-frame3.html après frame3.js : remplace window.BFDuel en gardant la même interface (mount, start, go, info, jump, stop, engine). */
(function(){
  var O=null,D=null,H=[],I=0,gen=0,rev=0,atN=0,queued=null,aiTok=0,playing=false,mounted=false;
  var W=window;
  function nowIso(t){return new Date(t||Date.now()).toISOString();}
  function names(){return (O&&O.names)||['Toi','Adversaire'];}
  function isAi(s){return !!(O&&O.ai&&O.ai[s]);}
  // Camp vu à l'écran : le camp humain ; si les deux sont humains, le camp qui choisit ; si aucun, le camp du bas.
  function viewSide(){if(!O)return 0;var a0=isAi(0),a1=isAi(1);if(!a0&&a1)return 0;if(a0&&!a1)return 1;if(!a0&&!a1)return D&&D.winner==null?(D.tb?(D.s==null?0:D.s):(D.pk?1-D.pk.side:D.s)):0;return (O.bottom|0);}
  function team(b,s){return s?b.enemies:b.players;}
  function snapshot(o){o=o||{};var b=o.b||D.b,side=o.side!=null?o.side:viewSide(),picks=[null,null];
    if(o.picks)picks=o.picks;else if(D.pk){var p=D.pk;picks[p.side]=(p.side===side&&!isAi(p.side))?{active:p.i,action:p.a}:{hidden:true};}
    if(!o.picks&&queued&&D.winner==null)picks[queued.side]={active:queued.mv.i,action:queued.mv.a};
    var fin=D.winner!=null&&!o.mid,t=Date.now();
    var m={id:'bf-sim-'+gen,revision:++rev,status:fin?'finished':'active',side:side,names:names().slice(),deadline:nowIso(t+120000),updatedAt:nowIso(t),serverNow:t,createdAt:nowIso(t-600000),kind:'ranked',
      battle:D.tb?{teams:[b.players,b.enemies],turn:D.s==null?0:D.s,next:Number.isInteger(D.next)?D.next:null,round:b.turn,log:(b.log||[]).slice(-30),last:o.last||null,winner:fin?D.winner:null,assists:b.assists?[b.assists[0],b.assists[1]]:undefined,soloAssist:o.solo||null}:{teams:[b.players,b.enemies],turn:D.s,next:null,round:b.turn,log:(b.log||[]).slice(-30),last:o.last||null,
        sim:{ex:D.ex||1,picks:picks,pending:o.pending||null,order:o.order||null,flip:!!o.flip},winner:fin?D.winner:null,soloAssist:null},
      eloDelta:[0,0],eloBefore:[0,0]};
    return {profile:{elo:0,wins:0,losses:0,draws:0},queue:null,match:m,history:[]};}
  // Dernière action, au format que l'écran du jeu anime (duelPrepareVisual).
  function lastOf(st){var prev=st.prev,nb=st.b,foe=team(prev,1-st.side),foe2=team(nb,1-st.side),t=st.mv.t,old=foe[t]?foe[t].hp:0,neu=foe2[t]?foe2[t].hp:0;
    var L={side:st.side,active:st.mv.i,target:t,action:st.mv.a,damage:Math.max(0,old-neu),oldHp:old,oldTeams:[structuredClone(prev.players),structuredClone(prev.enemies)],at:'bf'+(++atN)};
    try{var bp=duelPersp(prev,st.side),bn=duelPersp(nb,st.side),imp=bfImpact(bp,bn,st.mv.i,st.mv.a);if(imp){L.bfImp=imp;L.action=imp.action||L.action;if(imp.atomicHits)L.atomicHits=imp.atomicHits;}}catch(e){}
    return L;}
  // Animations des techniques (04/12) : le serveur ranked du jeu envoie le nom de la technique (cannon, infinityvoid, haki…) et ses cibles ;
  // on les calcule avec le code du jeu lui-même (le même calcul que le Château dans infinityAnimate), sinon l'écran ne jouait qu'une attaque simple.
  var bfImpFn=null;
  function bfImpact(prev,next,i,action){
    if(bfImpFn===null){bfImpFn=false;try{var src=String((W.__G0&&W.__G0.infinityAnimate)||W.infinityAnimate),a=src.indexOf('storyImpact={player:i+1'),pa=src.indexOf('const i=infinityPlayback.active,');
      if(a>0&&pa>0&&pa<a){var k=src.indexOf('{',a),d=0,q=null,e=-1;for(var j=k;j<src.length;j++){var c=src[j];if(q){if(c==='\\'){j++;continue;}if(c===q)q=null;continue;}if(c==="'"||c==='"'||c==='`'){q=c;continue;}if(c==='{')d++;else if(c==='}'){d--;if(!d){e=j;break;}}}
        if(e>0)bfImpFn=new Function('previous','next','i','action','const '+src.slice(pa+'const i=infinityPlayback.active,'.length,a)+'return '+src.slice(k,e+1)+';');}}catch(x){bfImpFn=false;}}
    if(!bfImpFn||!prev||!next)return null;try{return bfImpFn(prev,next,i,action);}catch(x){return null;}}
  W.__bfImpact=bfImpact;   // contrôle (tests)
  (function(){var o=W.duelPrepareVisual;if(typeof o!=='function'||o.__bf)return;var f=function(d,ui){var l=d&&d.battle&&d.battle.last,r=o.apply(this,arguments);
      try{if(l&&l.bfImp&&storyImpact&&ui&&ui.animating&&ui.seenAt&&ui.seenAt[d.id]===l.at){var imp=Object.assign({},l.bfImp,{turn:storyImpact.turn});try{if(typeof higMarkImpact==='function')higMarkImpact(imp,d.battle&&d.battle.teams&&d.battle.teams[l.side]&&d.battle.teams[l.side][l.active],l.side===d.side?'player':'enemy',l.active);}catch(x){}storyImpact=imp;}}catch(x){}return r;};f.__bf=1;W.duelPrepareVisual=f;})();
  // Chaque redessin du jeu remettait la zone de combat en haut (téléphone) : on garde la position, puis on recadre si besoin.
  (function(){var o=W.renderRanked;if(typeof o!=='function'||o.__bf)return;var f=function(){var sc=W.document.querySelector('section.combat-page'),st=sc?sc.scrollTop:0,r=o.apply(this,arguments);if(O&&D&&W.innerWidth<700){var s2=W.document.querySelector('section.combat-page');if(s2&&st&&s2.scrollTop!==st)s2.scrollTop=st;}return r;};f.__bf=1;W.renderRanked=f;})();
  function push(s){try{if(rankedUI.animating){rankedHoldSnapshot(s);return;}rankedUI.pendingSnapshot=null;applyRankedSnapshot(s);}catch(e){console.warn('[bf ranked]',e);}paint();}
  function paint(){if(!act)return;var sy=W.scrollY||0,sc0=W.document.querySelector('section.combat-page'),st0=sc0?sc0.scrollTop:0;try{view='combat';storyMode='ranked';rankedUI.showLobby=false;rankedUI.historyId=null;rankedUI.paintKey=null;renderRanked();}catch(e){console.warn('[bf ranked] rendu',e);}
    // Téléphone : l'écran ne remonte plus tout en haut à chaque coup (on garde la position du joueur, près des boutons d'action).
    try{if(sy>0&&W.scrollY!==sy){W.scrollTo(0,sy);requestAnimationFrame(function(){if(Math.abs(W.scrollY-sy)>4)W.scrollTo(0,sy);});}}catch(e){}
    // Téléphone : l'écran du jeu défile dans sa propre zone (section.combat-page). On garde la position, puis on montre l'arène pendant une action
    // (les cinématiques se jouent sur les cartes) et l'arène + les boutons quand c'est au joueur de choisir.
    phoneView(st0);setTimeout(function(){phoneView(0);},160);
    if(O&&O.onChange)try{O.onChange(api.info());}catch(e){}}
  function phoneView(st0){try{if(W.innerWidth>=700||!D)return;var sc=W.document.querySelector('section.combat-page');if(!sc)return;if(st0)sc.scrollTop=st0;
      var ar=W.document.querySelector('.story-arena'),ac=W.document.querySelector('.story-actions'),off=function(e){return e.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop;},tg=null;
      if(ar&&rankedUI.animating)tg=off(ar)-8;else if(ar&&ac&&D.winner==null&&D.s!=null&&!isAi(D.s))tg=Math.max(off(ar)-8,off(ac)+ac.offsetHeight-sc.clientHeight+8);
      if(tg!=null&&Math.abs(sc.scrollTop-tg)>30)sc.scrollTo({top:Math.max(0,tg),behavior:st0?'smooth':'auto'});}catch(e){}}
  function softPaint(){if(!act)return;try{if(!rankedUI.animating)renderRanked();}catch(e){}}
  function idle(){return !rankedUI.animating&&!rankedUI.pendingSnapshot;}
  function whenIdle(tok,fn){(function w(){if(tok!==gen)return;if(!idle())return setTimeout(w,120);fn();})();}
  // Sans animation (début, retour en arrière) : nouvel identifiant de match, l'écran se redessine sans rejouer d'action.
  function fresh(){gen++;rankedUI.seen={};rankedUI.seenAt={};try{rankedFinishVisual();}catch(e){}rankedUI.pendingSnapshot=null;rankedUI.active=0;rankedUI.target=0;push(snapshot());}
  function record(from,side,mv,after){H=H.slice(0,I+1);H.push({D:after,from:from,side:side,mv:mv});I=H.length-1;}
  // Un camp choisit (coup secret). Renvoie false si le coup est impossible.
  function choose(side,mv){if(!D||D.winner!=null||D.s!==side)return false;var from=D,R;if(D.tb&&Number.isInteger(D.next))mv=Object.assign({},mv,{i:D.next});try{R=EN().step(D,mv);}catch(e){return false;}
    record(from,side,mv,R);D=R;
    if(R.tb){var st={side:side,prev:from.b,b:R.b,mv:R.last?{i:R.last.i,a:R.last.a,t:R.last.t}:mv},ar=R.last&&R.last.ar,aa=ar&&R.b.assists&&R.b.assists[side],solo=ar?Object.assign({},ar,{side:side,key:aa&&aa.key,name:aa&&aa.name,image:aa&&aa.image,at:Date.now()}):null;try{rankedUI.assistTarget=null;}catch(e){}push(snapshot({last:lastOf(st),solo:solo}));next();return true;}
    if(R.pk&&R.seq==null){push(snapshot());next();return true;}
    play(from,R);return true;}
  // Révélation de l'échange : les deux actions s'animent l'une après l'autre, comme sur le serveur du jeu.
  function play(from,R){var tok=gen,seq=R.seq||[],order=R.order||[],picks=[null,null];
    seq.forEach(function(st){picks[st.side]={active:st.mv.i,action:st.mv.a};});
    playing=true;var k=0;
    (function step(){if(tok!==gen)return;
      if(k>=seq.length){playing=false;push(snapshot());next();return;}
      var st=seq[k++],lastStep=k>=seq.length;
      if(st.skip){if(lastStep){playing=false;push(snapshot());next();return;}return step();}
      var o={b:lastStep?D.b:st.b,last:lastOf(st),picks:picks,order:order,flip:R.flip,mid:!lastStep};
      if(!lastStep)o.pending={at:Date.now()+1500};
      if(lastStep){playing=false;o.picks=null;delete o.order;push(snapshot(o));next();return;}
      push(snapshot(o));whenIdle(tok,step);})();}
  // Le camp suivant : l'ordinateur choisit tout de suite ; l'humain choisit en même temps (son choix attend celui de l'ordinateur).
  function next(){if(!D||D.winner!=null||I!==H.length-1)return;var s=D.s;
    if(isAi(s))return aiPlay(s);
    if(queued&&queued.side===s){var q=queued;queued=null;if(!choose(s,q.mv))paint();return;}
    // L'humain choisit en premier : l'ordinateur réfléchit déjà à son propre coup (il ne voit pas celui de l'humain).
  }
  function EN(){return W.BF_DUEL||api.engine;}
  // L'ordinateur = LE STRATÈGE uniquement (aucune IA simple) : s'il ne répond pas, on lui redemande le coup.
  function aiPlay(s,tries){var tok=++aiTok,g=gen,Dx=D;tries=tries|0;
    var again=function(){if(tok!==aiTok||g!==gen||D!==Dx)return;if(tries<4)setTimeout(function(){aiPlay(s,tries+1);},400);else note('Le Stratège ne répond pas : relance le combat.');};
    var done=function(mv){if(tok!==aiTok||g!==gen||D!==Dx)return;
      if(!mv){if(O.remote)return;return again();}
      var go=function(){if(tok!==aiTok||g!==gen||D!==Dx)return;if(playing||!idle())return setTimeout(go,150);
        if(!choose(s,mv)){if(O.remote){if(O.onBad)O.onBad(mv);return;}again();}};
      go();};
    if(O.aiPick){Promise.resolve().then(function(){return O.aiPick(Dx);}).then(done,function(){done(null);});}
    else note('Ordinateur indisponible : seul le Stratège peut jouer.');}
  // Action cliquée par le joueur (boutons du jeu).
  function humanAction(action){if(!D)return;var s=viewSide();
    if(action==='abandon'){gen++;aiTok++;queued=null;D=Object.assign({},D,{winner:1-s});if(O.onQuit&&O.abandonQuits)return O.onQuit();push(snapshot());return;}
    if(action==='timeout')return;
    if(D.winner!=null||playing||isAi(s))return;
    var mv={i:(D.tb&&Number.isInteger(D.next)&&D.s===s)?D.next:(rankedUI.active|0),a:action,t:rankedUI.target|0},pb=D.b;if(Number.isInteger(rankedUI.assistTarget))mv.as=rankedUI.assistTarget;var mine=team(pb,s)[mv.i];
    if(!duelReady(mine)){note('Cette carte a déjà joué, est figée ou K.O.');return;}
    var foes=team(pb,1-s);if(!foes[mv.t]||foes[mv.t].hp<=0||foes[mv.t].banished){var t=foes.findIndex(function(u){return u.hp>0&&!u.banished;});mv.t=t<0?0:t;}
    // Coup vérifié tout de suite avec le moteur du jeu.
    try{duelAdvanceCore(duelPersp(pb,s),mv.a,mv.i,mv.t);}catch(e){note(e.message||'Action impossible.');return;}
    if(D.tb){if(D.s!==s)return;if(!choose(s,mv))note('Action impossible.');return;}
    if(D.s===s){if(!choose(s,mv))note('Action impossible.');return;}
    // L'ordinateur n'a pas encore choisi : ton choix reste secret et part dès qu'il a choisi.
    if(D.pk&&D.pk.side===s)return;queued={side:s,mv:mv};push(snapshot());}
  function note(m){try{if(typeof notify==='function')notify(m);}catch(e){}}
  // Le jeu parle à son serveur ranked : ici tout se passe en local.
  // Pages du site écrites pour l'ancien écran (tournoi, colisée, mercato, pack battle) : elles appellent encore renderInfinity / performInfinityAction.
  try{if(!W.infinityPlayback)W.infinityPlayback=infinityPlayback;}catch(e){}
  var act=false,prevR=W.renderInfinity,prevP=W.performInfinityAction;
  W.renderInfinity=function(){if(act&&O&&D){if(rankedUI.animating)return;return paint();}return prevR&&prevR.apply(this,arguments);};
  W.performInfinityAction=function(a){if(act&&O&&D){try{rankedUI.active=infinityPlayback.active|0;rankedUI.target=infinityPlayback.target|0;}catch(e){}if(a==='replay'||a==='start')return api.start(O.starter);humanAction(a);return;}return prevP&&prevP.apply(this,arguments);};
  W.rankedSend=function(action){if(!O||!D){return;}if(rankedUI.busy||rankedUI.animating&&action!=='abandon')return;humanAction(action);};
  W.loadRanked=function(){if(O&&D)softPaint();};  // le jeu appelle loadRanked toutes les quelques secondes : jamais de redessin forcé (il relançait l'animation en cours = « double attaque »)
  W.rankedRequest=function(){return Promise.reject(new Error('Simulation locale.'));};
  W.rankedConfirmAbandon=function(){if(D&&D.winner==null)humanAction('abandon');};
  var resultOrig=W.rankedResultHTML;
  W.rankedResultHTML=function(d){if(!O)return resultOrig?resultOrig(d):'';var draw=d.battle.winner==='draw',win=d.battle.winner===d.side,n=names();
    return '<section class="story-end-screen '+(win?'won':'lost')+'"><div class="story-end-panel"><span class="ranked-eyebrow">SIMULATION RANKED · BRIGADE FANTÔME</span><div class="story-result-trophy">'+storyResultEmblem(win)+'</div><h2>'+(draw?'ÉGALITÉ':win?'VICTOIRE':'DÉFAITE')+'</h2><p>'+escapeHTML(n[d.side])+' contre '+escapeHTML(n[1-d.side])+' · '+(d.battle.round||1)+' manches.</p><p>Simulation : aucun Elo n’est en jeu.</p>'+(O.remote?'':'<div class="story-end-actions"><button class="btn primary" data-bf-replay>Rejouer le match</button><button class="btn ghost" data-bf-lobby>Changer les équipes</button></div>')+'</div></section>';};
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(!b||!O)return;
    if(b.hasAttribute('data-bf-replay')){e.preventDefault();api.start(O.starter);}
    else if(b.hasAttribute('data-bf-lobby')||(b.hasAttribute('data-ranked-back')&&D&&D.winner!=null&&!O.remote)){e.preventDefault();e.stopImmediatePropagation();if(O.onQuit)O.onQuit();}},true);
  function mount(){var st=document.getElementById('bfStage');if(st&&!document.getElementById('viewRoot')){st.innerHTML='<div id="viewRoot"></div>';}
    try{cloudIsLive=function(){return false;};save=function(){};}catch(e){}
    globalThis.yuroRankedPreview=true;mounted=true;}
  var api={
    mount:function(host,opts){O=opts||{};act=true;mount();},
    off:function(){act=false;gen++;aiTok++;queued=null;playing=false;},
    start:function(starter){if(!O)return;mount();if(starter==null)starter=Math.random()<.5?0:1;O.starter=starter;queued=null;aiTok++;playing=false;
      D=EN().start(O.A,O.B,starter);H=[{D:D,from:null}];I=0;fresh();next();},
    go:function(i){if(i<0||i>=H.length)return;aiTok++;queued=null;playing=false;I=i;D=H[i].D;fresh();next();},
    info:function(){return {hist:H,idx:I,D:D};},
    jump:function(Dx){if(!O)return;mount();aiTok++;queued=null;playing=false;D=Dx;H=[{D:Dx,from:null}];I=0;fresh();next();},
    stop:function(){gen++;aiTok++;queued=null;playing=false;try{rankedFinishVisual();}catch(e){}},
    engine:(W.BFDuel&&W.BFDuel.engine)||W.BF_DUEL
  };
  W.BFDuel=api;
})();
