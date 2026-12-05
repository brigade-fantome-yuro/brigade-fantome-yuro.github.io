# Génère frame3.js : l'écran de combat de la Brigade branché sur le jeu 3.0 chargé dans la page (battle-frame3.html).
import re,os
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.environ.get('SITE') or os.path.dirname(HERE)
t=open(os.path.join(HERE,'frame-glue-v2.js')).read()
t=re.sub(r'\}\)\(\);\s*$','',t)
# variables déjà déclarées par le jeu
t=t.replace("var soundedBattleImpacts=(typeof soundedBattleImpacts!=='undefined'&&soundedBattleImpacts&&typeof soundedBattleImpacts.has==='function')?soundedBattleImpacts:new WeakSet();","")
# moteur de duel / unités : fournis par engine3.js (moteur du jeu 3.0)
a=t.index('function duelAdvanceCore(');b=t.index('var __mode=\'castle\',__D=null')
t=t[:a]+'/* moteur ranked : engine3.js */\n'+t[b:]
# règle des techniques basses : déjà dans le jeu 3.0
t=re.sub(r"// Mise à jour du jeu \(relevée le 25/11\).*?\n(function techniqueTierBlocked.*?\n)?isAriseCaster=.*?\n","",t,flags=re.S)
start=re.search(r"start:function\(room\)\{__mode='castle';.*?renderInfinity\(\);\},",t,re.S).group(0)
t=t.replace(start,"start:function(room){__mode='castle';__stop();__spect=false;__opts.room=room;var b=bfCreate(room,__opts.team,null,{day:__opts.day});\n    __hist=[{b:b,from:null}];__hidx=0;infinityUI.data.me.battle=b;infinityPlayback.active=Math.max(0,speedNextIndex(b.players));infinityPlayback.target=0;infinityAnimate('start',null);renderInfinity();},")
t=t.replace("try{next=towerAdvanceBattleCore(previous,action,active,target);}catch(e){","try{next=bfAdvance(previous,action,active,target);}catch(e){")
t=t.replace("try{next=towerAdvanceBattleCore(previous,'attack',active,target);action='attack';}","try{next=bfAdvance(previous,'attack',active,target);action='attack';}")
t=re.sub(r"engine:\{towerCreateBattle:towerCreateBattle,[^\n]*\n","engine:BF_ENGINE\n",t,count=1)
t=re.sub(r"engine:\{start:duelStart,step:duelStep,[^}]*\}","engine:BF_DUEL",t,count=1)
t=t.replace("__R.getElementById('bfStage').innerHTML=","(__R.getElementById('viewRoot')||__R.getElementById('bfStage')).innerHTML=")
head="/* Écran de combat de la Brigade Fantôme sur le moteur et les cinématiques du jeu YURO 3.0 (fichier généré par tools/build-frame3.py). */\nvar __R=document;\nfunction __bfNoop(){}\ntry{if(!infinityUI.data)infinityUI.data={me:{battle:null,best:0}};if(!infinityUI.data.me)infinityUI.data.me={battle:null,best:0};}catch(e){}\n"
open(os.path.join(ROOT,'frame3.js'),'w').write(head+t)
print(len(t))
