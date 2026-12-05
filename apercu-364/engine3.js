/* Moteur de combat YURO 3.0 pour les simulateurs de la Brigade Fantôme.
   Le moteur est CELUI DU JEU (scripts du jeu du 04/12/2026 soir, dossier yuro3/, repris avec l'accord du développeur) :
   mêmes règles, stats, vitesse, critiques, types, techniques, modules et gardiens que dans le jeu.
   Dans un worker, on charge le jeu derrière un environnement neutre (yuro3/shim.js) ; dans l'écran de combat, le jeu tourne dans la vraie page.
   Fichier généré par tools/build-engine3.py. */
(function(G){
var YV='fdf8ce0495';
var FILES=["i18n.4926999c1df7.js", "scripts.4361d935bca8.js", "scripts.d76e1042fe79.js", "scripts.ea181535d386.js", "scripts.ce75f13ee527.js", "scripts.4ee6b6352d4a.js", "scripts.b310325f64c7.js", "scripts.6a05f9e81db5.js", "scripts.88f756dcddef.js", "scripts.755efcd64ad6.js", "scripts.1de00735acaa.js", "scripts.f90fb1e0db3e.js"];
// Base des fichiers : dossier de ce script (worker classique) ; un worker « blob » doit poser self.__bfBase (URL du site) avant importScripts.
var BASE=G.__bfBase||(function(){try{var h=String(G.location&&G.location.href||'');return /^blob:|^data:/.test(h)?'':h.replace(/[^\/]*$/,'');}catch(e){return '';}})();
if(typeof importScripts==='function'&&typeof towerActCore==='undefined'){importScripts(BASE+'yuro3/shim.js?v='+YV);FILES.forEach(function(f){try{importScripts(BASE+'yuro3/'+f+'?v='+YV);}catch(e){}});}
})(typeof self!=='undefined'?self:globalThis);
// ---- Cartes : stats du jeu (étoiles, vitesse, critique, types, modules) ----
var __bfIdx=null;
function bfNorm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();}
function bfCard(name){if(!__bfIdx){__bfIdx=new Map();for(const c of cards){const k=bfNorm(c.name);const o=__bfIdx.get(k);if(!o||(TYPE_RARITIES.includes(c.rarity)&&!TYPE_RARITIES.includes(o.rarity)))__bfIdx.set(k,c);}}
 var k=bfNorm(name),c=__bfIdx.get(k);if(!c&&name){var b=k.split(' (')[0];for(const [kk,v] of __bfIdx)if(kk.split(' (')[0]===b){c=v;break;}}return c||null;}
// u = {name, image?, rarity?, hp?/maxHp?, atk?/attack?, stars?, mods?:[{s:'hp'|'atk'|'spd'|'crit',v}]}
// hp/atk donnés = stats déjà étoilées du joueur ; sinon stats de base du jeu × multiplicateur d'étoiles (stars).
function bfUnit(u){u=u||{};var c=(u.id!=null&&cards.find(function(x){return x.id===u.id;}))||bfCard(u.name);
 var src=c?Object.assign({},c):{name:u.name,image:u.image,rarity:u.rarity||'Secret',series:u.series||''};
 var x=towerUnit(src);var hp=u.hp||u.maxHp,atk=u.atk||u.attack;
 if(hp>0)x.maxHp=x.hp=Math.round(hp);else if(u.stars>0&&c){var m=cardStarMultiplier(u.stars);x.maxHp=x.hp=Math.round(x.maxHp*m);x.attack=Math.round(x.attack*m);}
 if(atk>0)x.attack=Math.round(atk);
 if(Array.isArray(u.mods)&&u.mods.length){var mm=u.mods.map(function(m){return typeof m==='string'?{s:m,v:(typeof ECO_MODULE_BONUS!=='undefined'&&ECO_MODULE_BONUS[m])||0}:m;}).filter(function(m){return m&&m.s&&m.v;}).slice(0,2);if(mm.length)towerApplyMods(x,mm,c||src);}
 if(u.image)x.image=u.image;x.cooldown=0;return x;}
function bfDayNow(day){if(!day)return Date.now();var t=Date.now();for(var k=0;k<7;k++){var n=t+k*864e5;if(towerDayType(n)===day)return n;}return t;}
// Chambre du château : gardiens tirés comme dans le jeu, dans TOUT le catalogue du jeu (type du jour, techniques des gardiens dès la chambre 50). Le catalogue envoyé par le site est ignoré.
function bfCreate(room,team,cat,o){o=o||{};var units=team.map(bfUnit);
 var b=towerCreateBattle(room,units.map(function(u){return {name:u.name,image:u.image,rarity:u.rarity,series:''};}),cards,o.random||Math.random,bfDayNow(o.day));
 b.players=units.map(function(u){return Object.assign({},u);});b.active=speedNextIndex(b.players);if(o.rng!=null)b.rngState=o.rng>>>0;return b;}
// Château 3.0 : l'ordre de jeu suit la VITESSE (comme dans le jeu) ; si la carte demandée n'est pas celle qui doit jouer, c'est la bonne carte qui joue.
function bfAdvance(b,a,i,t){if(b&&b.alt===1){var w=speedNextIndex(b.players);if(w>=0)i=w;}return towerAdvanceBattle(b,a,i,t);}
// ---- Ranked : chaque camp joue à tour de rôle avec l'action du jeu (sans riposte automatique de l'autre camp) ----
(0,eval)(String(towerActCore).replace('function towerActCore(','function duelAdvanceCore(').replace("['attack','skill','guard','ultimate','purple','rage'].includes(action)","['attack','skill','ultimate','purple','rage'].includes(action)").split('towerEndTurn();').join('/*duel*/'));
// Ranked : seules l'attaque, la technique et les techniques spéciales existent dans les simulateurs de la Brigade.
(function(){var core=duelAdvanceCore;duelAdvanceCore=function(b,a,i,t){if(['attack','skill','ultimate','purple','rage'].indexOf(a)<0)throw Error('Action indisponible.');return core(b,a,i,t);};})();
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

var BF_ENGINE={version:'3.0',towerCreateBattle:bfCreate,create:bfCreate,advance:bfAdvance,unit:bfUnit,cardByName:bfCard,
 canFullPower:canFullPower,canHollowPurple:canHollowPurple,canRage:canRage,combatSpentSpecial:combatSpentSpecial,atomicLocked:atomicLocked,
 towerRoomStats:towerRoomStats,towerDayType:towerDayType,dayNow:bfDayNow,towerCoinFor:towerCoinFor,typeMultiplier:typeMultiplier,cardTypes:cardTypes,
 techniqueCategory:techniqueCategory,teamCategoryClash:teamCategoryClash,speedNextIndex:speedNextIndex,cardStarMultiplier:cardStarMultiplier};
// Ranked du jeu depuis le 02/12 après-midi : TOUR PAR TOUR (ordre de vitesse). Les états D.tb suivent ces règles ; self.__bfSim=true remet les choix secrets simultanés.
var BF_DUEL={version:'3.0b',tb:true,
 start:function(A,B,s){return self.__bfSim?duelStart(A,B,s):tbStart(A,B,s);},
 step:function(D,m){return D&&D.tb?tbStep(D,m):duelStep(D,m);},
 options:function(D){if(!(D&&D.tb))return duelOptions(D);if(D.winner!=null||D.s==null)return [];var b=structuredClone(D.b);duelTeam(b,D.s).forEach(function(u,k){if(k!==D.next)u.acted=true;});return duelOptions({b:b,s:D.s,last:1-D.s,winner:null,pk:null,ex:D.ex||1,first:D.first});},
 policy:function(D){return D&&D.tb?tbPolicy(D):duelPolicy(D);},
 policyStep:function(D){return D&&D.tb?tbPolicyStep(D):duelPolicyStep(D);},
 persp:duelPersp,ready:duelReady,winner:duelWinner,need:function(D){return D&&D.tb?(D.s==null?[]:[D.s]):duelNeed(D);},hide:duelHide,speed:unitSpeed,
 tbStart:tbStart,tbStep:tbStep,tbPolicy:tbPolicy,tbPolicyStep:tbPolicyStep,tbOrder:tbOrder,simStart:duelStart,simStep:duelStep};
(function(G){G.BFCastle=G.BFCastle||{};G.BFCastle.engine=BF_ENGINE;G.BFDuel=G.BFDuel||{};G.BFDuel.engine=BF_DUEL;})(typeof self!=='undefined'?self:globalThis);
// ---- Histoire (Normal / Difficile / Cauchemar), raids, salle du temps, Abysse : combats lancés par les fonctions du jeu (hors ligne) ----
// Les combats se jouent avec l'action locale du jeu (performStoryAction) ; les délais d'animation sont supprimés.
var __bfStoryReady=false;
function bfStoryPrep(){if(__bfStoryReady)return;__bfStoryReady=true;
 try{(0,eval)("storyActDelay=function(ms,f){if(typeof f==='function')f();};storyDelay=function(ms,f){if(typeof f==='function')f();};");}catch(e){}
 try{(0,eval)("renderCombat=function(){};save=function(){};notify=function(){};cloudIsLive=function(){return false;};");}catch(e){}}
// team : [{name, stars?, mods?}] ; mode : 'story' | 'raid' | 'farm' | 'abyss' ; level : id du niveau (storyLevels / raidLevels) ; diff : 0 Normal, 1 Difficile, 2 Cauchemar.
function bfStoryCreate(o){bfStoryPrep();var ids=[];state.qty=state.qty||{};state.story.cardStars=state.story.cardStars||{};state.story.eco=state.story.eco||{};state.story.eco.mods={};
 (o.team||[]).forEach(function(u){var c=(u.id!=null&&cards.find(function(x){return x.id===u.id;}))||bfCard(u.name);if(!c)return;ids.push(c.id);state.qty[c.id]=Math.max(1,state.qty[c.id]||0);state.story.cardStars[c.id]=Math.max(0,Math.min(5,u.stars|0));if(Array.isArray(u.mods)&&u.mods.length)state.story.eco.mods[c.id]=u.mods.slice(0,2);});
 state.story.team=ids;state.story.battle=null;try{storyAnimating=false;storyAuto=false;}catch(e){}
 var ok=false,m=o.mode||'story';
 if(m==='story'){var lv=typeof ecoEncodeLevel==='function'&&o.diff?ecoEncodeLevel(o.level,o.diff):o.level;try{state.story.cleared=storyLevels.map(function(l){return l.id;});var e=ecoState();if(e){e.d1=storyLevels.map(function(l){return l.id;});e.d2=e.d1.slice();}}catch(_){}ok=startStoryBattle(lv);}
 else if(m==='raid'){try{state.story.raidCleared=raidLevels.map(function(l){return l.id;});}catch(_){}ok=startRaidBattle(o.level);}
 else if(m==='farm')ok=startFarmBattle();
 else if(m==='abyss'){try{var ee=ecoState();if(ee)ee.tickets=Math.max(ee.tickets||0,1);}catch(_){}ok=startAbyssBattle(ABYSS.level);}
 var b=state.story.battle;if(!b)throw Error('Combat impossible à lancer ('+m+').');
 // Stats du joueur imposées (hp/atk étoilés) et ennemis imposés (les PV/ATQ exacts de l'histoire et des raids dépendent des données de campagne du serveur) :
 (o.team||[]).forEach(function(u,k){var p=b.players[k];if(!p)return;var hp=u.hp||u.maxHp,atk=u.atk||u.attack;if(hp>0){p.maxHp=p.hp=Math.round(hp);}if(atk>0)p.attack=Math.round(atk);});
 if(Array.isArray(o.foes)&&o.foes.length){b.enemies=o.foes.map(function(f,k){var base=b.enemies[k]||b.enemies[0]||{};var c=f.name&&__bfIdx&&__bfIdx.get(bfNorm(f.name))||null;var e=Object.assign({},base,c?{cardId:c.id,name:c.name,image:c.image,rarity:c.rarity}:{name:f.name||base.name});e.maxHp=e.hp=Math.round(f.hp||base.maxHp);e.attack=Math.round(f.atk||f.attack||base.attack);if(f.types)e.types=f.types.slice();if(f.spd)e.spd=f.spd;if(f.crit!=null)e.crit=f.crit;return e;});}if(o.rng!=null)b.rngState=o.rng>>>0;else if(!Number.isSafeInteger(b.rngState))b.rngState=(Math.random()*4294967296)>>>0;
 return structuredClone(b);}
function bfStoryStep(b,action,i,t){bfStoryPrep();var x=structuredClone(b);if(Number.isInteger(i))x.active=i;if(x.alt===1){var w=speedNextIndex(x.players);if(w>=0)x.active=w;}if(Number.isInteger(t))x.target=t;
 state.story.battle=x;try{storyAnimating=false;storyAuto=false;}catch(e){}
 var r=performStoryAction(action,true);var nb=state.story.battle;try{storyAnimating=false;}catch(e){}
 if(!r||!nb)throw Error('Action impossible.');bfStoryFix(nb);return structuredClone(nb);}
// Fin de combat sûre hors de la page du jeu : équipe K.O. = défaite ; ennemis K.O. = victoire (Abysse : seulement en phase 3).
function bfStoryFix(b){if(!b||b.result)return b;if(b.players.every(function(u){return !(u.hp>0);}))b.result='lost';
 else if(b.enemies.every(function(u){return !(u.hp>0);})){var bo=b.enemies.find(function(u){return u&&u.abyss;});
  // Abysse : un boss tombé avant la phase 3 (brûlure, saignement en fin de manche…) passe à la phase suivante, comme dans le jeu.
  if(bo&&bo.abyss.ph<3){try{abyssPhaseDown(b,bo,storyImpact||{counters:[]});}catch(e){}}else if(!bo||bo.abyss.ph>=3)b.result='won';}return b;}
// Carte qui joue maintenant (ordre de vitesse du jeu).
function bfStoryActor(b){var i=speedNextIndex(b.players);if(!(i>=0)||!b.players[i]||!(b.players[i].hp>0))i=b.players.findIndex(function(u){return u.hp>0&&!u.acted;});if(i<0)i=b.players.findIndex(function(u){return u.hp>0;});return i;}
// Jeu automatique du joueur (attaque, technique, techniques spéciales), pensé pour l'Abysse :
// techniques spéciales dès qu'elles sont prêtes ; technique dès qu'elle est prête (elle efface l'Œil du vide et retire 2 fois plus de Hierro) ;
// un soigneur attend que l'équipe ait perdu des PV pour sa technique ; sinon attaque.
function bfStoryPolicy(b){var i=bfStoryActor(b);if(i<0)return null;var p=b.players[i],acts=[];
 if(canFullPower(p))acts.push('ultimate');if(canHollowPurple(p))acts.push('purple');if(canRage(p))acts.push('rage');
 var ready=!(p.cooldown>0)&&!combatSpentSpecial(p)&&!atomicLocked(p,p,b),cat=null;try{cat=techniqueCategory(cardById(p.cardId));}catch(e){}
 if(ready){if(cat==='healer'){var al=b.players.filter(function(u){return u.hp>0;}),miss=al.reduce(function(a,u){return a+(u.maxHp-u.hp);},0),tot=al.reduce(function(a,u){return a+u.maxHp;},0);if(miss>=tot*.2||al.some(function(u){return u.hp/u.maxHp<.4;}))acts.push('skill');}else acts.push('skill');}
 acts.push('attack');var T=b.enemies.map(function(e,j){return j;}).filter(function(j){return b.enemies[j].hp>0;});var t=T.length?T.reduce(function(x,j){return b.enemies[j].hp<b.enemies[x].hp?j:x;},T[0]):0;
 return {i:i,acts:acts,t:t};}
function bfStoryAuto(b){var m=bfStoryPolicy(b);if(!m)return null;for(var k=0;k<m.acts.length;k++){try{return {b:bfStoryStep(b,m.acts[k],m.i,m.t),mv:{i:m.i,a:m.acts[k],t:m.t}};}catch(e){}}return null;}
var BF_STORY={create:bfStoryCreate,step:bfStoryStep,auto:bfStoryAuto,policy:bfStoryPolicy,actor:bfStoryActor,teamOk:function(names){try{var cs=names.map(function(n){return bfCard(n);});return teamCategoryClash?!teamCategoryClash(cs):true;}catch(e){return true;}},levels:function(){return storyLevels.map(function(l){return {id:l.id,world:l.worldId||l.world,name:l.name||l.title};});},raids:function(){return raidLevels.map(function(l){return {id:l.id,world:l.raidWorld,name:l.name};});},abyss:function(){return ABYSS;}};
(function(G){G.BFStory=BF_STORY;})(typeof self!=='undefined'?self:globalThis);
