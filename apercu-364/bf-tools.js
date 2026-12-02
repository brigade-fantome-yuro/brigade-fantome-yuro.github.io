/* Boutons du site au-dessus de l'écran de combat du jeu : passer l'animation en cours, couper / remettre le son, plein écran. */
(function(){
  if(window.__bfTools)return;window.__bfTools=1;
  var st=document.createElement('style');
  st.textContent='#bfTools{position:fixed;right:12px;bottom:12px;z-index:2147483000;display:flex;gap:8px;font:600 13px Outfit,system-ui,sans-serif}#bfTools button{background:rgba(10,10,18,.82);color:#f3eefc;border:1px solid rgba(243,220,160,.55);border-radius:999px;padding:8px 14px;cursor:pointer;backdrop-filter:blur(6px)}#bfTools button:hover{background:rgba(40,30,14,.95)}#bfTools button[disabled]{opacity:.45;cursor:default}';
  document.head.appendChild(st);
  var bar=document.createElement('div');bar.id='bfTools';
  bar.innerHTML='<button type="button" data-bf-skip title="Passer l’animation en cours">⏭ Passer l’animation</button><button type="button" data-bf-sound></button><button type="button" data-bf-full title="Plein écran">⛶</button>';
  document.body.appendChild(bar);
  function soundOn(){try{return !!state.sound;}catch(e){return true;}}
  function paint(){var b=bar.querySelector('[data-bf-sound]');b.textContent=soundOn()?'🔊 Son':'🔇 Son coupé';var anim=false;try{anim=!!(storyAnimating||infinityPlayback.animating||rankedUI.animating);}catch(e){}bar.querySelector('[data-bf-skip]').disabled=!anim;}
  function skip(){
    try{if(typeof rankedUI!=='undefined'&&rankedUI.animating&&typeof rankedFinishVisual==='function'){rankedFinishVisual();}}catch(e){}
    try{if(typeof infinityPlayback!=='undefined'&&infinityPlayback.animating&&typeof infinityFinishAnimation==='function'){infinityFinishAnimation();}}catch(e){}
    try{if(typeof storySkipAnimation==='function')storySkipAnimation();}catch(e){}
    try{document.querySelectorAll('body>[class*="-layer"],body>canvas.pk-gl,.pk-front').forEach(function(x){x.style.display='none';setTimeout(function(){x.style.display='';},400);});}catch(e){}
    paint();}
  function sound(){try{state.sound=!state.sound;}catch(e){}try{var c=typeof gameAudio==='function'?gameAudio():null;if(c){if(soundOn())c.resume&&c.resume();else c.suspend&&c.suspend();}}catch(e){}try{document.querySelectorAll('audio,video').forEach(function(a){a.muted=!soundOn();});}catch(e){}paint();}
  bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;e.stopPropagation();
    if(b.hasAttribute('data-bf-skip'))skip();else if(b.hasAttribute('data-bf-sound'))sound();
    else if(b.hasAttribute('data-bf-full')){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen();}catch(e){}try{parent.postMessage('bf-fullscreen','*');}catch(e){}}});
  setInterval(paint,250);paint();
})();
