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
/*DUEL*/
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
