// ---- Ranked 3.0 (règles du jeu, ranked-rules.js) ----
// Chaque échange : les deux camps choisissent en secret une carte prête, une action et une cible ; la carte la plus RAPIDE
// (unitSpeed, vitesse en combat) joue en premier, pile ou face si même vitesse. La seconde joue ensuite si elle est encore prête
// (pas K.O., pas étourdie). Quand plus aucune carte n'est prête des deux côtés, fin de manche (mêmes effets que la fin de tour du jeu).
// Pour les simulateurs, les deux choix d'un échange sont faits l'un après l'autre : le premier reste en attente (D.pk) sans changer le combat,
// le second déclenche l'échange. Les actions possibles : attaque, technique, et les techniques spéciales (ultime, HOLLOW PURPLE, RAGE).
function duelSw(b){var o=Object.assign({},b);o.players=b.enemies;o.enemies=b.players;if(b.assists)o.assists=[b.assists[1],b.assists[0]];if(b.rs)o.rs=[b.rs[1],b.rs[0]];return o;}
function duelPersp(b,side){return side?duelSw(b):b;}
function duelReady(u){return !!u&&u.hp>0&&!u.acted&&!u.banished&&(!(u.frozen>0)||rimuruSelfCleanse(u));}
function duelAvail(team){return team.some(duelReady);}
function duelTeam(b,s){return s?b.enemies:b.players;}
function duelNeed(b){return [0,1].filter(function(s){return duelAvail(duelTeam(b,s));});}
function duelWinner(b){var a=b.players.every(function(u){return u.hp===0;}),e=b.enemies.every(function(u){return u.hp===0;});if(a&&e)return 'draw';if(e)return 0;if(a)return 1;return null;}
function duelFrozenTick(team){for(const e of team)if(!(e.frozen>0)){if(e.stunGuard>0)e.stunGuard--;}else{if(e.frozenFresh){delete e.frozenFresh;continue;}e.frozen--;if(!e.frozen){if(e.frozenStun||e.frozenIce||e.frozenControl||e.frozenHaki)e.stunGuard=1;delete e.frozenStun;delete e.frozenControl;delete e.frozenWorld;delete e.frozenVoid;delete e.frozenHaki;delete e.frozenIce;delete e.frozenGeass;delete e.frozenDoor;delete e.banished;}}}
// Fin de manche : les mêmes effets que la fin de tour du jeu, appliqués aux deux équipes.
function duelRoundTicks(b){
  var sides=[[b.players,b.enemies],[b.enemies,b.players]];b.turn++;
  for(const s of sides)tickMadara(s[0]);tickStatus(b.players);tickStatus(b.enemies);for(const s of sides)tickAlmighty(s[0]);
  for(const s of sides){const burst=tickFireArmor(s[0],s[1]);if(burst.length)b.log.push('L’armure de feu d’Escanor éclate : '+burst[0].total+' dégâts renvoyés à l’équipe adverse.');}
  for(const s of sides){const gone=tickSummons(s[0]);if(gone.heals.length)b.log.push('Daki soigne l’équipe : +'+gone.heals.reduce((n,h)=>n+h.amount,0)+' PV.');if(gone.length)b.log.push(gone.every(u=>u.summon==='Rika')?'Rika disparaît et retourne auprès de Yuta.':gone.map(u=>u.summon).join(', ')+(gone.length>1?' disparaissent.':' disparaît.'));}
  for(const s of sides){const bled=tickBleed(s[0]);if(bled)b.log.push('Saignement : '+bled.filter(Boolean).reduce((n,h)=>n+h.damage,0)+' dégâts.');}
  duelFrozenTick(b.players);duelFrozenTick(b.enemies);
  for(const s of sides)for(const p of s[0]){p.acted=false;p.cooldown=Math.max(0,(p.cooldown||0)-1);tickGalaxyTired(p);delete p.struck;}
  b.log=b.log.slice(-30);
}
// Assist (04/12, arène) : A.assist / B.assist = id de la carte d'assist, comme dans le jeu (assistCreate : une carte avec un rôle, hors équipe).
function duelAssistOf(T,units){var id=T&&T.assist;if(!Number.isInteger(id)||typeof assistCreate!=='function')return null;try{var c=cards.find(function(x){return x.id===id;});var a=c?assistCreate(c,units.map(function(u){return u.cardId;})):null;if(a){a.key=String(id);a.name=c.name;a.image=c.image;}return a;}catch(e){return null;}}
function duelStart(A,B,starter){var b={room:1,players:A.map(bfUnit),enemies:B.map(bfUnit),turn:1,alt:0,result:null,assists:null,log:['Le combat ranked commence. À chaque échange, la carte la plus rapide joue en premier.']};// Égalité parfaite de vitesse (même carte des deux côtés) : le camp « réel » (équipe 1 du match, A.rs/B.rs) passe d'abord, identique sur tous les écrans.
if(Number.isInteger(A.rs)&&Number.isInteger(B.rs))b.rs=[A.rs,B.rs];var a0=duelAssistOf(A,b.players),a1=duelAssistOf(B,b.enemies);if(a0||a1)b.assists=[a0,a1];else delete b.assists;return {b:b,s:starter,last:1-starter,winner:null,pk:null,ex:1,first:starter};}
function duelName(u){return u&&(u.shadowName||u.name)||'?';}
// Action d'un camp dans le combat vu en absolu ; replis comme dans le jeu (rkSimRun) : autre cible, puis attaque.
function duelRun(b,side,p){var pb=duelPersp(b,side),T=duelTargets(pb),alt=T.length?T[0]:-1;
  var tries=[[p.a,p.t],[p.a,alt],['attack',alt]];
  for(const x of tries){if(!(x[1]>=0))continue;try{var nx=duelAdvanceCore(pb,x[0],p.i,x[1]);var r=side?duelSw(nx):nx;r.result=null;return {b:r,a:x[0],t:x[1]};}catch(e){}}
  return null;}
function duelHpCap(b){var hp=function(t){return t.reduce(function(a,u){return a+u.hp/u.maxHp;},0);};return hp(b.players)>=hp(b.enemies)?0:1;}
// Choix du camp D.s. Le coup est vérifié tout de suite (il doit être jouable maintenant).
function duelStep(D,mv){if(D.winner!=null)throw Error('Match terminé.');var side=D.s,pb=duelPersp(D.b,side);
  duelAdvanceCore(pb,mv.a,mv.i,mv.t);
  var need=duelNeed(D.b),pick={side:side,i:mv.i,a:mv.a,t:mv.t};
  if(!D.pk&&need.indexOf(1-side)>=0)return {b:D.b,s:1-side,last:side,winner:null,pk:pick,ex:D.ex,first:D.first};
  return duelResolve(D,D.pk?[D.pk,pick]:[pick]);}
// Pile ou face : tiré de l'état du combat (même résultat sur les deux appareils d'un match à distance, et pour un même état dans les simulations).
function duelCoin(b,ex){var h=2166136261^(ex|0);[b.turn].concat(b.players.map(function(u){return u.hp;}),b.enemies.map(function(u){return u.hp;}),[b.rngState|0]).forEach(function(v){h=Math.imul(h^(v|0),16777619);});h^=h>>>13;h=Math.imul(h,0x5bd1e995);h^=h>>>15;return (h>>>0)/4294967296;}
function duelResolve(D,picks,rand){rand=rand||function(){return duelCoin(D.b,D.ex);};var b=structuredClone(D.b),order=picks.slice(),flip=false,seq=[];
  var unitOf=function(p){return duelTeam(b,p.side)[p.i];};
  if(order.length===2){var a=unitSpeed(unitOf(order[0])),c=unitSpeed(unitOf(order[1]));if(a===c){flip=true;if(rand()<.5)order.reverse();}else if(c>a)order.reverse();
    var u1=unitOf(order[0]),u2=unitOf(order[1]);b.log.push(flip?'Même vitesse ('+unitSpeed(u1)+') : pile ou face, '+duelName(u1)+' joue en premier.':duelName(u1)+' (vitesse '+unitSpeed(u1)+') est plus rapide que '+duelName(u2)+' (vitesse '+unitSpeed(u2)+') : '+duelName(u1)+' joue en premier.');}
  var R={b:b,s:D.s,last:order[order.length-1].side,winner:null,pk:null,ex:(D.ex||1)+1,first:D.first,order:order.map(function(p){return p.side;}),flip:flip,seq:seq};
  for(var k=0;k<order.length;k++){var p=order[k],u=unitOf(p),prev=R.b;
    if(!duelReady(u)){R.b=structuredClone(prev);R.b.log.push(duelName(u)+(u&&u.hp>0?' est étourdi : il ne joue pas cet échange.':' est hors combat : il ne joue pas.'));seq.push({side:p.side,skip:true,prev:prev,b:R.b,mv:{i:p.i,a:p.a,t:p.t}});continue;}
    var r=duelRun(prev,p.side,p);
    if(!r){R.b=structuredClone(prev);R.b.log.push(duelName(u)+' ne peut pas jouer.');seq.push({side:p.side,skip:true,prev:prev,b:R.b,mv:{i:p.i,a:p.a,t:p.t}});continue;}
    R.b=r.b;R.b.log=R.b.log.filter(function(x){return !/^Chambre \d+ conquise|^Défaite\. Ton record/.test(x);}).slice(-30);seq.push({side:p.side,prev:prev,b:R.b,mv:{i:p.i,a:r.a,t:r.t}});
    var w=duelWinner(R.b);if(w!=null){R.winner=w;return R;}}
  // Échange suivant : fin de manche si plus aucune carte n'est prête ; le camp qui choisit en premier alterne.
  var nb=R.b;
  for(var g=0;g<4&&!duelNeed(nb).length;g++){if(nb===seq[seq.length-1].b)nb=R.b=structuredClone(nb);duelRoundTicks(nb);var w2=duelWinner(nb);if(w2!=null){R.winner=w2;return R;}}
  if(nb.turn>60){R.winner=duelHpCap(nb);return R;}
  var need=duelNeed(nb),f=1-(D.first==null?0:D.first);R.first=f;R.s=need.length===1?need[0]:f;
  if(!need.length)R.winner=duelHpCap(nb);
  return R;}
function duelTargets(pb){var idx=pb.enemies.map(function(e,i){return i;}),T=idx.filter(function(i){return pb.enemies[i].hp>0&&!pb.enemies[i].banished;});return T.length?T:idx.filter(function(i){return pb.enemies[i].hp>0;});}
function duelActions(pb,p){var acts=['attack'];if(!(p.cooldown>0)&&!combatSpentSpecial(p)&&!atomicLocked(p,p,pb))acts.push('skill');if(canHollowPurple(p))acts.push('purple');if(canRage(p))acts.push('rage');if(canFullPower(p))acts.push('ultimate');if(p.frozen>0)acts=acts.filter(function(a){return a==='skill';});return acts;}
function duelOptions(D){if(D.winner!=null)return [];var pb=duelPersp(D.b,D.s),out=[],T=duelTargets(pb);pb.players.forEach(function(p,i){if(!duelReady(p))return;for(const a of duelActions(pb,p))for(const t of T)out.push({i:i,a:a,t:t});});return out;}
// Choix secret : ce que voit le camp qui choisit en second (le choix adverse en attente est masqué).
function duelHide(D){return D&&D.pk?Object.assign({},D,{pk:null}):D;}
// Jeu simple des deux camps pour rejouer la suite (et pour l'adversaire joué par l'ordinateur).
function duelPolicy(D){var pb=duelPersp(D.b,D.s),T=duelTargets(pb);if(!T.length)return null;
  var prot=function(u){return u.janembaDodges>0||u.mui>0||u.xebecWard>0||u.dodges>0;};
  var ready=pb.players.map(function(p,i){return i;}).filter(function(i){return duelReady(pb.players[i]);});if(!ready.length)return null;
  var open=T.filter(function(j){return !prot(pb.enemies[j]);}),pool=open.length?open:T;
  // Qui joue : en priorité une carte qui peut achever une cible non protégée, sinon la première prête.
  var i=ready[0];for(const k of ready){var a=pb.players[k].attack||0;if(pool.some(function(j){return pb.enemies[j].hp<=a;})){i=k;break;}}
  // Variété de jeu (seulement pour les évaluations d'équipes) : parfois une autre carte ou une autre cible, comme un vrai joueur.
  var pn=(typeof self!=='undefined'&&self.__pn)||0;if(pn&&Math.random()<pn)i=ready[Math.floor(Math.random()*ready.length)];
  var p=pb.players[i],atk=p.attack||0;
  var kill=pool.filter(function(j){return pb.enemies[j].hp<=atk;});
  // Ayanokouji se focus en dernier (consigne Nicolas) : tant qu'il reste une autre cible, on ne la tape que si on peut l'achever, pour finir en 2 contre 1 où son échange ne sert plus.
  var isAya=function(j){return /ayanokouji/i.test(pb.enemies[j].name||'');},noAya=pool.filter(function(j){return !isAya(j);}),base=kill.length?kill:(noAya.length?noAya:pool);
  var t=base.reduce(function(x,j){return pb.enemies[j].hp<pb.enemies[x].hp?j:x;},base[0]);
  if(pn&&Math.random()<pn)t=pool[Math.floor(Math.random()*pool.length)];
  var high=T.reduce(function(x,j){return pb.enemies[j].hp>pb.enemies[x].hp?j:x;},T[0]);
  var acts=duelActions(pb,p).filter(function(a){return a!=='attack';});
  var order=[];
  ['ultimate','purple','rage'].forEach(function(a){if(acts.indexOf(a)>=0)order.push(a);});
  if(acts.indexOf('skill')>=0){
    if(/ayanokouji/i.test(p.name)){if(p.hp/p.maxHp<=.35){order.push('skill');t=high;}}
    else if(/seiichi|rimuru/i.test(p.name)){var al=pb.players.filter(function(u){return u.hp>0;}),miss=al.reduce(function(a,u){return a+(u.maxHp-u.hp);},0),tot=al.reduce(function(a,u){return a+u.maxHp;},0);if(miss>=tot*.25||al.some(function(u){return u.hp/u.maxHp<.35;}))order.push('skill');}
    else order.push('skill');}
  if(!(p.frozen>0))order.push('attack');
  return {i:i,order:order,t:t};}
function duelPolicyStep(D){var m=duelPolicy(D);if(!m)return null;for(const a of m.order){try{return {D:duelStep(D,{i:m.i,a:a,t:m.t}),mv:{i:m.i,a:a,t:m.t}};}catch(e){}}return null;}
// ---- Ranked TOUR PAR TOUR (jeu du 02/12 après-midi) : chaque manche, toutes les cartes des deux camps jouent une fois, de la plus rapide à la plus lente (speedCmp du jeu). ----
function tbStart(A,B,starter){var D=duelStart(A,B,starter|0);D.tb=1;D.b.log=['Le combat ranked commence. Chaque carte joue à son tour, de la plus rapide à la plus lente (les deux équipes mélangées).'];return tbAdvance(D);}
function tbOrder(b){var L=[];[0,1].forEach(function(s){duelTeam(b,s).forEach(function(u,i){if(duelReady(u))L.push({s:s,i:i,u:u});});});L.sort(function(x,y){return speedCmp(x.u,y.u)||(b.rs?b.rs[x.s]-b.rs[y.s]:x.s-y.s)||x.i-y.i;});return L;}
function tbAdvance(D){var b=D.b;for(var g=0;g<6;g++){var w=duelWinner(b);if(w!=null){D.winner=w;D.s=null;D.next=null;return D;}var L=tbOrder(b);if(L.length){D.s=L[0].s;D.next=L[0].i;return D;}if(g&&b===D.b)b=D.b=structuredClone(b);duelRoundTicks(b);if(b.turn>60){D.winner=duelHpCap(b);D.s=null;D.next=null;return D;}}D.winner=duelHpCap(b);return D;}
// Assist joué avec l'action (comme le ranked du jeu : la cible d'assist part avec le coup). Effet : assistCast du jeu.
function tbAssist(b,side,as){if(!Number.isInteger(as)||!b.assists)return null;var pb=duelPersp(b,side),a=pb.assists&&pb.assists[0];if(!a||typeof assistCast!=='function')return null;var r=assistCast(a,pb.players,pb.enemies,as);try{var who=(r.side==='foe'?pb.enemies:pb.players)[as];b.log=(b.log||[]).concat([typeof assistLogText==='function'?assistLogText(r,who&&who.name):'ASSIST']).slice(-30);}catch(e){}return r;}
function tbStep(D,mv){if(D.winner!=null)throw Error('Match terminé.');var side=D.s,i=Number.isInteger(D.next)?D.next:mv.i;var B0=D.b,AR=null;if(Number.isInteger(mv.as)){B0=structuredClone(D.b);AR=tbAssist(B0,side,mv.as);}var r=duelRun(B0,side,{i:i,a:mv.a,t:mv.t});if(!r)throw Error('Action impossible.');
  var b=r.b;b.log=b.log.filter(function(x){return !/^Chambre \d+ conquise|^Défaite\. Ton record/.test(x);}).slice(-30);
  var N={b:b,s:null,next:null,winner:null,tb:1,first:D.first,ex:(D.ex||1)+1,last:{side:side,i:i,a:r.a,t:r.t,as:AR?mv.as:undefined,ar:AR||undefined}};return tbAdvance(N);}
// Coup de l'IA du jeu pour la carte qui doit jouer.
function tbPolicy(D){if(D.winner!=null||D.s==null)return null;var b=structuredClone(D.b);duelTeam(b,D.s).forEach(function(u,k){if(k!==D.next)u.acted=true;});var X={b:b,s:D.s,last:1-D.s,winner:null,pk:null,ex:D.ex||1,first:D.first};var m=duelPolicy(X);if(!m)return null;return {i:D.next,t:m.t,order:m.order};}
function tbPolicyStep(D){var m=tbPolicy(D);if(!m)return null;for(var k=0;k<m.order.length;k++){try{return {D:tbStep(D,{i:m.i,a:m.order[k],t:m.t}),mv:{i:m.i,a:m.order[k],t:m.t}};}catch(e){}}try{var pb=duelPersp(D.b,D.s),T=duelTargets(pb);return {D:tbStep(D,{i:D.next,a:'attack',t:T[0]}),mv:{i:D.next,a:'attack',t:T[0]}};}catch(e){}return null;}
