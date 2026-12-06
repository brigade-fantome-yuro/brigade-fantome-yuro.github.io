'use strict';
globalThis.__yuroBundleError||=function(e,f){try{if(typeof reportError==='function')reportError(e);else console.error('['+f+']',e);}catch(_){}};
/* pack-sachet.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof preparePackScene!=='function'||typeof beginPackReview!=='function')return;
 const SKIP=new Set(['hw26','halloween']);
 const RANKS=['Commun','Rare','Épique','Légendaire','Mythique','Secret','Exclusive','Transcendant'];
 
 
 const LIGHT={Commun:'#fff7e8',Rare:'#79b8ff','Épique':'#a657ff',Légendaire:'#f5ce65',Mythique:'#c282ff',Secret:'#ff414e',Exclusive:'#56e8a2',Transcendant:'#f4f4ff'};
 
 const SEAL={Rare:'★ RARE','Épique':'★ SR',Légendaire:'SSR',Mythique:'UR',Secret:'LR · SECRET',Exclusive:'EX · EXCLUSIVE',Transcendant:'TRS · TRANSCENDANT'};
 const SAY={Commun:'Le sachet est ouvert.',Rare:'Lumière bleue : une carte rare.','Épique':'Lumière violette : une carte SR.',Légendaire:'Lumière dorée : une carte SSR !',Mythique:'Lumière mauve : une carte UR !',Secret:'Lumière rouge : une carte LR secrète !',Exclusive:'Lumière verte : une carte EX !',Transcendant:'Lumière arc-en-ciel : une carte transcendante !'};
 const SITE_COLORS={Commun:'#a6a4b8',Rare:'#79b8ff','Épique':'#a657ff',Légendaire:'#f5ce65',Mythique:'#c282ff',Secret:'#ff414e',Exclusive:'#56e8a2',Transcendant:'#f4f4ff'};
 
 const T={light:70,chime:300,rise:470,settle:540},CARDS=[430,520,640,760,900],GOLD=430,AUTO=400;
 const esc=v=>typeof escapeHTML==='function'?escapeHTML(String(v??'')):String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const dlg=()=>document.getElementById('packDialog');
 const sfx=(k,o)=>{try{if(typeof yuroSfx==='function')yuroSfx(k,o);}catch{}};
 const flow=()=>typeof packFlow!=='undefined'?packFlow:null;
 const idle=(fn,ms)=>typeof requestIdleCallback==='function'?requestIdleCallback(fn,{timeout:ms}):setTimeout(fn,Math.min(ms,200));
 function reading(ids){let best=0;for(const id of ids){const r=RANKS.indexOf(typeof cardById==='function'?cardById(id)?.rarity:'');if(r>best)best=r;}
  const name=RANKS[best],tier=best>=5?4:best===4?3:best===3?2:best>=1?1:0;
  const colors=typeof rarityColors!=='undefined'&&rarityColors?rarityColors:SITE_COLORS;
  return {tier,best:name,light:LIGHT[name]||LIGHT.Commun,seal:SEAL[name]||'',color:colors[name]||SITE_COLORS[name]||'#f2ece0',say:SAY[name]||SAY.Commun,trs:name==='Transcendant'};}
 const SKIP_ICON='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3.5 3.5 8 8l-4.5 4.5M8.5 3.5 13 8l-4.5 4.5"/></svg>';
 
 const FAN=[[-8,3,-7],[8,2.5,6],[-4,1.4,-3],[4,1,2.5]];
 let sc=null,last=null,priming=false,SLOW=1,pendingStart=0;

 
 function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
 
 function edgeSVG(w,seed,top){const r=rng(seed),h=7,pts=[];let x=0;while(x<w){pts.push([x,(top?2.2:1.2)+r()*(h-3.4)]);x+=1.4+r()*2.6;}pts.push([w,2+r()*3]);
  const line=pts.map(([x,y],i)=>(i?'L':'M')+x.toFixed(1)+' '+(top?y:h-y).toFixed(1)).join('');
  const fill=top?line+'L'+w+' 0L0 0Z':line+'L'+w+' '+h+'L0 '+h+'Z';
  let fib='';for(let i=0;i<w/7;i++){const p=pts[Math.floor(r()*pts.length)],y=top?p[1]:h-p[1],d=1.6+r()*3.2;fib+=`<path d="M${p[0].toFixed(1)} ${y.toFixed(1)}l${(r()*2-1).toFixed(1)} ${(top?d:-d).toFixed(1)}"/>`;}
  return `<svg class="psh-tooth" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="t" d="${fill}"/><path class="l" d="${line}"/><g class="f">${fib}</g></svg>`;}

 
 function capHTML(sach){const open=sach.match(/^<span class="sch[^>]*>/),crimp=sach.match(/<span class="sch-crimp is-top">.*?<\/span><\/span>/);return open&&crimp?open[0]+crimp[0]+'</span>':sach;}
 function ghostHTML(sach){const open=sach.match(/^<span class="sch[^>]*>/);return open?open[0]+'<span class="sch-crimp is-top"></span><span class="sch-face"><span class="sch-bg"></span><span class="sch-bulge"></span></span><span class="sch-crimp is-bottom"></span></span>':'';}

 function sceneHTML(pack,count){const sach=typeof yuroSachetHTML==='function'?yuroSachetHTML(pack):'<span class="sch"></span>',cap=capHTML(sach),ghost=count>1?ghostHTML(sach):'';
  const cards=Array.isArray(currentPull)?currentPull.length:count*5,name=String(pack?.name||'Booster').replace(/\s*·\s*DEV$/,'');
  return `<div class="psh-amb" aria-hidden="true"><div class="psh-bg"></div><div class="psh-glow"><i></i></div><div class="psh-rays"></div></div>
  <div class="psh-deck" aria-hidden="true"></div>
  <p class="psh-title"><b>${esc(name)}</b><span>${count>1?count+' boosters · ':''}${cards} cartes</span></p>
  <div class="psh-center"><div class="psh-shake"><div class="psh-float">
   ${ghost?`<div class="psh-pile" aria-hidden="true"><i class="psh-ghost">${ghost}</i><i class="psh-ghost">${ghost}</i></div>`:''}
   <div class="psh-pack" role="button" tabindex="0" aria-label="Déchirer le booster : glisse sur la bande du haut, touche le sachet ou appuie sur Espace">
    <div class="psh-body" aria-hidden="true"><div class="psh-in">${sach}</div></div>
    <i class="psh-lw" aria-hidden="true"><i class="psh-light"><b></b></i></i>
    <i class="psh-slit psh-win" aria-hidden="true"><i class="psh-wi"><i class="psh-slit-glow"></i><i class="psh-edge"></i></i></i>
    <div class="psh-capR psh-win" aria-hidden="true"><div class="psh-wi"><div class="psh-in">${cap}</div></div></div>
    <div class="psh-fly" aria-hidden="true"><div class="psh-capL"><div class="psh-win"><div class="psh-wi"><div class="psh-in">${cap}</div><i class="psh-fringe"></i></div></div></div></div>
    <i class="psh-cue" aria-hidden="true"></i>
    <i class="psh-fx" aria-hidden="true">${'<i class="psh-bit"></i><i class="psh-bit"></i><i class="psh-bit is-acc"></i>'.repeat(4).slice(0,-0)}${'<i class="psh-spark"></i>'.repeat(14)}</i>
    ${count>1?`<span class="psh-badge" aria-hidden="true">×${count}</span>`:''}
   </div>
  </div></div><b class="psh-ono" lang="ja" aria-hidden="true">キィン</b></div>
  <p class="psh-hint">Glisse sur la bande du haut pour déchirer<span>ou touche le sachet</span></p>
  <button type="button" class="psh-skip"><span>Passer</span>${SKIP_ICON}</button>
  <p class="psh-sr" aria-live="polite"></p>`;}

 function start(pid){
  const d=dlg();if(!d)return;
  const pack=typeof getBoosterDefinition==='function'?(getBoosterDefinition(pid)||getBoosterDefinition('multivers')):{id:pid,name:'Booster'};
  const count=Math.max(1,Number(typeof packBatchCount!=='undefined'?packBatchCount:1)||1),info=reading(currentPull);
  const el=document.createElement('section');el.className='psh';el.id='packSachet';el.setAttribute('aria-label','Ouverture du booster');
  
  el.dataset.state='idle';el.dataset.pack=String(pack?.id||pid);if(count>1)el.dataset.batch=String(count);
  el.style.setProperty('--acc',pack?.color||'#e8433a');
  el.innerHTML=sceneHTML(pack,count);d.append(el);d.classList.add('psh-on');d.classList.remove('psh-hand');
  
  hideReview(true);
  const s=sc={el,pack:el.querySelector('.psh-pack'),deck:el.querySelector('.psh-deck'),info,count,state:'idle',seen:['idle'],timers:[],anims:[],done:false,leaving:false,skipped:false,how:'',t0:performance.now(),
   down:null,p:0,dir:1,primed:false,card:null,flip:false,loop:null,raf:0,seed:(Date.now()^(currentPull?.[0]||7)*2654435761)>>>0};
  s.parts={capR:el.querySelector('.psh-capR'),capRi:el.querySelector('.psh-capR>.psh-wi'),capL:el.querySelector('.psh-capL'),capLw:el.querySelector('.psh-capL>.psh-win'),capLi:el.querySelector('.psh-capL .psh-wi'),
   slit:el.querySelector('.psh-slit'),slitI:el.querySelector('.psh-slit>.psh-wi'),glow:el.querySelector('.psh-slit-glow'),fly:el.querySelector('.psh-fly'),fringe:el.querySelector('.psh-fringe'),edge:el.querySelector('.psh-edge')};
  bindGesture(s);
  el.querySelector('.psh-skip').addEventListener('click',e=>{e.preventDefault();skip();});
  const focus=()=>{if(sc===s&&s.state==='idle'&&d.open&&!el.contains(document.activeElement))s.pack.focus({preventScroll:true});};
  requestAnimationFrame(focus);s.timers.push(setTimeout(focus,60),setTimeout(focus,220));
  
  
  
  ahead(s,520);}
 function ahead(s,delay){const ok=()=>sc===s&&s.state==='idle'&&!s.leaving&&!s.down;
  s.timers.push(setTimeout(()=>idle(()=>{if(!ok())return;warmCard();idle(()=>{if(!ok()||s.primed)return;prime(s,true,true);idle(()=>{if(ok()&&s.card)buildDeck(s);},500);},500);},700),delay));}
 
 function warmCard(){try{const c=typeof cardById==='function'?cardById(currentPull[0]):null;if(c&&typeof storyUnit==='function')storyUnit(c);}catch{}}

 function setState(s,st){s.state=st;s.seen.push(st);s.el.dataset.state=st;}
 function later(s,fn,ms){s.timers.push(setTimeout(()=>{if(sc===s&&!s.leaving&&!s.done)fn();},ms*SLOW));}
 function say(s,t){const n=s.el.querySelector('.psh-sr');if(n)n.textContent=t;}

 
 function measure(s){const k=s.pack;s.W=k.offsetWidth;s.H=Math.round(s.W*.115*100)/100;
  if(!s.edged){s.edged=true;const w=Math.max(40,Math.round(s.W));s.parts.fringe.innerHTML=edgeSVG(w,s.seed,true);s.parts.edge.innerHTML=edgeSVG(w,s.seed,false);}}
 
 const slide=(win,inner,x)=>{win.style.transform=`translate3d(${x.toFixed(2)}px,0,0)`;inner.style.transform=`translate3d(${(-x).toFixed(2)}px,0,0)`;};
 function setProgress(s,p,dir){if(!s.W)measure(s);if(dir&&s.p===0&&dir!==s.dir){s.dir=dir;s.pack.classList.toggle('is-rtl',dir<0);}
  s.p=Math.max(0,Math.min(1,p));const {W,H}=s,t=s.p*W,ltr=s.dir>0,P=s.parts;
  
  slide(P.capR,P.capRi,ltr?t:-t);
  slide(P.capLw,P.capLi,ltr?t-W:W-t);
  slide(P.slit,P.slitI,ltr?t-W:W-t);
  const on=s.p>0.001;if(on!==s.torn){s.torn=on;s.pack.classList.toggle('is-torn',on);}
  
  const px=ltr?t:W-t,a=(3+11*s.p)*(ltr?1:-1),ry=(ltr?-1:1)*10*s.p,lift=-(1.5+3*s.p)*Math.min(1,s.p*6);
  P.capL.style.transform=`translate3d(${px.toFixed(2)}px,${(H+lift).toFixed(2)}px,0) perspective(${(W*3).toFixed(0)}px) rotateY(${ry.toFixed(2)}deg) rotate(${a.toFixed(2)}deg) translate3d(${(-px).toFixed(2)}px,${(-H).toFixed(2)}px,0)`;
  P.glow.style.opacity=String(Math.min(1,s.p*2.2).toFixed(3));}

 
 function loopOn(s){if(s.loop!==null)return;try{s.loop=typeof yuroSfx==='function'&&yuroSfx.tearLoop?yuroSfx.tearLoop():null;}catch{s.loop=null;}if(!s.loop)s.loop=false;}
 function loopSpeed(s,v){if(s.loop)try{s.loop.set(v);}catch{}}
 function loopOff(s){if(s.loop)try{s.loop.stop();}catch{}s.loop=false;}

 
 function bindGesture(s){const k=s.pack;
  k.addEventListener('dragstart',e=>e.preventDefault());
  k.addEventListener('pointerdown',e=>{if(s.state!=='idle'||e.button>0)return;e.preventDefault();const r=k.getBoundingClientRect();measure(s);
   s.down={x:e.clientX,y:e.clientY,left:r.left,w:r.width,seam:e.clientY<=r.top+r.width*.2+14,moved:false,id:e.pointerId,t:performance.now(),lx:e.clientX};try{k.setPointerCapture(e.pointerId);}catch{}k.classList.add('is-held');});
  k.addEventListener('pointermove',e=>{const d=s.down;if(!d||s.state!=='idle')return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>10)d.moved=true;
   if(!d.seam||Math.abs(dx)<=6&&!k.classList.contains('is-drag'))return;
   if(!k.classList.contains('is-drag')){k.classList.add('is-drag');if(s.p===0){s.dir=dx<0?-1:1;k.classList.toggle('is-rtl',s.dir<0);}loopOn(s);}
   
   const rel=(e.clientX-d.left)/d.w,p=Math.max(s.p,s.dir>0?rel/.94:(1-rel)/.94);
   const now=performance.now(),v=Math.abs(e.clientX-d.lx)/Math.max(8,now-d.t);d.t=now;d.lx=e.clientX;loopSpeed(s,v);
   setProgress(s,p);if(s.p>=1){s.down=null;k.classList.remove('is-held','is-drag');open(s,'glisser');}});
  const up=e=>{const d=s.down;if(!d)return;s.down=null;k.classList.remove('is-held');if(s.state!=='idle')return;loopSpeed(s,0);
   if(d.seam&&d.moved&&s.p>=.5){k.classList.remove('is-drag');autoTear(s,'glisser',true);return;}
   if(!d.moved&&e.type==='pointerup'){k.classList.remove('is-drag');autoTear(s,'clic');return;}
   k.classList.remove('is-drag');if(!s.primed)ahead(s,250);};
  k.addEventListener('pointerup',up);k.addEventListener('pointercancel',up);
  k.addEventListener('click',e=>{if(e.detail===0&&s.state==='idle')autoTear(s,'clavier');});}
 
 function autoTear(s,how,finish){if(s.state!=='idle')return;s.how=how;setState(s,'tearing');s.pack.classList.add('is-auto');measure(s);loopOn(s);
  const p0=s.p,dur=(finish?Math.max(140,AUTO*(1-p0)):AUTO)*SLOW,t0=performance.now();let lastP=p0;
  const step=()=>{if(sc!==s||s.leaving||s.done)return;const now=performance.now(),k=Math.min(1,(now-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,p=p0+(1-p0)*e;
   loopSpeed(s,Math.min(2.2,(p-lastP)*s.W/16*1.4));lastP=p;setProgress(s,p);if(k<1)s.raf=requestAnimationFrame(step);else open(s,how);};
  s.raf=requestAnimationFrame(step);}

 
 function hideReview(on){const d=dlg();if(!d)return;for(const n of d.children){if(n.classList.contains('psh')||n.classList.contains('dialog-close'))continue;if(on)n.inert=true;else if(n.inert)n.inert=false;}}
 function prime(s,early,noDeck){if(s.primed)return !!s.card;s.primed=true;const d=dlg();if(!d?.open)return false;
  if(early)hideReview(true);
  if(d.classList.contains('staged')){document.getElementById('packStage')?.classList.add('hidden');d.classList.remove('staged','tearing');}
  priming=true;try{baseBegin();}catch(err){console.warn('pack-sachet',err);}finally{priming=false;}
  const f=flow();if(f)f.busy=true;
  const card=d.querySelector('#packCards .reveal-card');
  if(early&&s.state==='idle'&&!s.el.contains(document.activeElement))s.pack.focus({preventScroll:true});
  if(!card)return false;
  s.card=card;card.style.setProperty('animation','none','important');card.style.visibility='hidden';card.classList.add('po5-landing');
  if(card.classList.contains('revealed')){const inner=card.querySelector('.reveal-inner');s.flip=true;if(inner)inner.style.transition='none';card.classList.remove('revealed');}
  if(!noDeck)buildDeck(s);return true;}
 
 function buildDeck(s){const deck=s.deck,card=s.card;if(!deck||!card||s.decked)return;s.decked=true;
  const R=card.getBoundingClientRect();s.R=R;place(deck,R);
  const copy=()=>{const c=card.cloneNode(true);c.removeAttribute('data-reveal');c.removeAttribute('id');c.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));c.querySelectorAll('.reveal-front').forEach(n=>n.remove());
   c.classList.remove('po5-landing','revealed');c.classList.add('po5-card');c.setAttribute('tabindex','-1');c.setAttribute('aria-hidden','true');c.removeAttribute('aria-label');c.removeAttribute('aria-pressed');c.inert=true;
   c.style.removeProperty('visibility');c.style.setProperty('animation','none','important');c.style.setProperty('transition','none','important');return c;};
  const total=Array.isArray(currentPull)?currentPull.length:5,n=Math.max(0,Math.min(4,total-1)),list=[];
  for(let i=n-1;i>=0;i--){const c=copy();c.classList.add('po5-under');c.style.setProperty('--card-border-paint','#cdbf9f');c.dataset.fan=String(i);list.push(c);}
  const top=copy();top.classList.add('po5-top');list.push(top);
  if(total>5){const b=document.createElement('b');b.className='psh-deck-n';b.textContent='×'+total;list.push(b);}
  deck.replaceChildren(...list);s.deckCards=list.filter(c=>c.classList.contains('po5-card'));}
 function place(el,R){el.style.left=R.left+'px';el.style.top=R.top+'px';el.style.width=R.width+'px';el.style.height=R.height+'px';}
 const boxTf=(B,R)=>`translate(${(B.left-R.left).toFixed(2)}px,${(B.top-R.top).toFixed(2)}px) scale(${(B.width/R.width).toFixed(4)})`;
 function anim(s,el,kf,o){if(!el?.animate)return null;const a=el.animate(kf,{fill:'forwards',...o});s.anims.push(a);return a;}
 
 
 function burst(s,kind,make){const list=[...s.el.querySelectorAll('.psh-fx>.psh-'+kind)];list.forEach((e,i)=>{const [kf,o]=make(i,e);e.animate?.(kf,{fill:'forwards',...o});});}

 
 function open(s,how){if(s.state==='open'||s.state==='out'||s.leaving||s.done)return;if(!s.how)s.how=how;cancelAnimationFrame(s.raf);setProgress(s,1);
  const P=s.pack.getBoundingClientRect();s.P=P;
  
  const info=s.info,t=info.tier,lr=t>=4,ur=t===3;s.el.dataset.tier=String(t);if(info.trs)s.el.dataset.trs='1';s.el.style.setProperty('--lc',info.light);s.el.style.setProperty('--rc',info.color);
  setState(s,'open');s.el.classList.add('is-open');
  loopOff(s);sfx('tear-snap');try{globalThis.yuroPackHaptic?.('tear');}catch{} 
  rip(s);
  
  if(!prime(s)){later(s,()=>finish(s),lr?1500:900);return;}
  buildDeck(s);hideReview(false);
  later(s,()=>{sfx('pack-light',{tier:t});seal(s);},T.light);
  later(s,()=>sfx('pack-chime',{tier:t}),lr?GOLD+40:T.chime);
  if(ur)later(s,()=>sparks(s),T.light+60);
  if(lr)later(s,()=>{s.el.classList.add('is-gold');try{globalThis.yuroPackHaptic?.('gold');}catch{}},GOLD);
  const tc=CARDS[t];later(s,()=>rise(s),tc);later(s,()=>settle(s),tc+T.rise-40);}
 
 function rip(s){const P=s.parts,W=s.W,H=s.H,dir=s.dir,vh=innerHeight;s.pack.classList.add('is-ripped');
  P.fly.style.transformOrigin=(dir>0?W*.7:W*.3).toFixed(1)+'px '+(H/2).toFixed(1)+'px';
  P.fly.animate([{transform:'translate3d(0,0,0) rotate(0) rotateX(0)',opacity:1,easing:'cubic-bezier(.2,.7,.4,1)'},
   {transform:`translate3d(${dir*W*.22}px,${-H*2.6}px,0) rotate(${dir*-24}deg) rotateX(40deg)`,opacity:1,offset:.22,easing:'cubic-bezier(.3,0,.7,.6)'},
   {transform:`translate3d(${dir*W*.62}px,${-H*1.4}px,0) rotate(${dir*-130}deg) rotateX(160deg)`,opacity:1,offset:.5,easing:'cubic-bezier(.45,0,.9,.55)'},
   {transform:`translate3d(${dir*W*1.05}px,${vh*.9}px,0) rotate(${dir*-400}deg) rotateX(420deg)`,opacity:0}],{duration:1150,fill:'forwards'});
  
  const x0=dir>0?W*.96:W*.04;
  burst(s,'bit',(i,e)=>{const r=rng(s.seed+i*97),x=i<5?x0:W*(.15+r()*.7),vx=(i<5?dir*(18+r()*60):(r()*2-1)*40),vy=-(26+r()*70),sz=5+r()*7;
   e.style.left=x.toFixed(1)+'px';e.style.top=H.toFixed(1)+'px';e.style.width=sz.toFixed(1)+'px';e.style.height=(sz*.55).toFixed(1)+'px';
   return [[{transform:`translate(0,0) rotate(0deg)`,opacity:1},{transform:`translate(${vx*.6}px,${vy}px) rotate(${(r()*2-1)*260}deg)`,opacity:1,offset:.35},{transform:`translate(${vx}px,${vy+150+r()*90}px) rotate(${(r()*2-1)*720}deg)`,opacity:0}],{duration:800+r()*400,easing:'cubic-bezier(.25,.6,.5,1)'}];});
  s.el.querySelector('.psh-shake')?.animate([{transform:'none'},{transform:`translate(${dir*-3}px,5px) rotate(${dir*-1.2}deg)`},{transform:`translate(${dir*2}px,-2px) rotate(${dir*.6}deg)`},{transform:'translate(-1px,1px)'},{transform:'none'}],{duration:300,easing:'ease-out'});}
 
 function seal(s){const i=s.info;say(s,s.count>1&&i.seal?i.say.replace(/\s*[!.]$/,'')+' dans ce lot !':i.say);if(!i.seal)return;
  const b=document.createElement('p');b.className='psh-seal';b.dataset.rarity=i.best;b.style.setProperty('--rc',i.color);b.setAttribute('aria-hidden','true');
  b.innerHTML=`<b>${esc(i.seal)}</b>${s.count>1?'<small>meilleure carte du lot</small>':''}`;s.el.querySelector('.psh-center')?.append(b);}
 
 function sparks(s){const W=s.W,H=s.H;burst(s,'spark',(i,e)=>{const r=rng(s.seed+i*131),x=W*(.2+r()*.6),vx=(r()*2-1)*W*.35,vy=-(W*.35+r()*W*.55);
  e.style.left=x.toFixed(1)+'px';e.style.top=H.toFixed(1)+'px';
  return [[{transform:'translate(0,0) scale(.4)',opacity:0},{transform:`translate(${vx*.4}px,${vy*.45}px) scale(1)`,opacity:1,offset:.25},{transform:`translate(${vx}px,${vy}px) scale(.3)`,opacity:0}],{duration:700+r()*500,delay:r()*160,easing:'cubic-bezier(.15,.7,.4,1)'}];});
  s.el.querySelector('.psh-shake')?.animate([{transform:'none'},{transform:'translate(-3px,1px)'},{transform:'translate(3px,-1px)'},{transform:'translate(-2px,0)'},{transform:'none'}],{duration:260,delay:40});}

 
 function rise(s){setState(s,'out');say(s,'Tes cartes sortent du sachet.');sfx('pack-cards',{n:s.deckCards?.length||1});
  const P=s.P,R=s.R,w=P.width*.8,h=w*R.height/R.width,cut=P.top+P.width*.115,left=P.left+(P.width-w)/2;
  const inside={left,top:cut+P.width*.04,width:w},out={left,top:Math.max(cut-h*.68,Math.min(cut-h*.4,14)),width:w};s.out=out;
  s.el.classList.add('is-deck');
  anim(s,s.deck,[{transform:boxTf(inside,R)},{transform:boxTf(out,R)}],{duration:T.rise,easing:'cubic-bezier(.2,.85,.25,1)'});
  (s.deckCards||[]).forEach(c=>{const i=c.dataset.fan;if(i===undefined)return;const [x,y,r]=FAN[i];
   anim(s,c,[{transform:'translate(0,0) rotate(0deg)'},{transform:`translate(${x}%,${y}%) rotate(${r}deg)`}],{duration:T.rise-60,delay:40+i*35,easing:'cubic-bezier(.2,.8,.3,1)'});});}

 
 function settle(s){const card=s.card,deck=s.deck;if(!card||!deck)return finish(s);setState(s,'deck');
  const cur=deck.getBoundingClientRect(),R=card.getBoundingClientRect();
  s.anims.forEach(a=>{try{a.commitStyles?.();}catch{}a.cancel();});s.anims=[];
  s.R=R;place(deck,R);const from=boxTf(cur,R);deck.style.transform=from;
  s.el.classList.add('is-drop');dlg()?.classList.add('psh-hand');
  const a=anim(s,deck,[{transform:from},{transform:'translate(0px,0px) scale(1)'}],{duration:T.settle,easing:'cubic-bezier(.32,.72,.2,1)'});
  (s.deckCards||[]).forEach(c=>{if(c.dataset.fan===undefined)return;const tf=c.style.transform||getComputedStyle(c).transform;c.style.removeProperty('transform');
   anim(s,c,[{transform:tf==='none'?'translate(0,0) rotate(0deg)':tf},{transform:'translate(0,0) rotate(0deg)'}],{duration:T.settle-40,easing:'cubic-bezier(.4,.1,.2,1)'});});
  if(a)a.finished.then(()=>{if(sc===s&&!s.done)land(s);}).catch(()=>{});else land(s);}

 
 function land(s){if(s.done)return;s.done=true;const card=s.card;
  if(card){card.style.removeProperty('visibility');card.classList.remove('po5-landing');}
  if(s.deck){s.deck.hidden=true;s.deck.replaceChildren();}
  s.anims.forEach(a=>a.cancel());s.anims=[];
  last=snapshot(s);sfx('pack-settle');
  flipNow(s);leave(s);}
 function flipNow(s){const card=s.card,f=flow();if(!card){if(f)f.busy=false;return;}
  card.focus?.({preventScroll:true});
  if(!s.flip){if(f)f.busy=false;return;}
  const inner=card.querySelector('.reveal-inner');
  requestAnimationFrame(()=>{if(!card.isConnected){if(f)f.busy=false;return;}
   if(inner)inner.style.removeProperty('transition');card.classList.add('revealed','po5-flip');
   try{const c=typeof cardById==='function'?cardById(currentPull[0]):null;if(c&&['Commun','Rare','Épique'].includes(c.rarity)&&typeof playRarityRevealSound==='function')playRarityRevealSound(c.rarity);else sfx('reveal-ssr');}catch{}
   setTimeout(()=>{card.classList.remove('po5-flip');if(flow()===f&&f&&f.phase==='review')f.busy=false;},680);});}

 
 function finish(s){if(!s||s.done)return;s.timers.forEach(clearTimeout);s.timers=[];cancelAnimationFrame(s.raf);loopOff(s);
  const ok=prime(s);s.done=true;s.anims.forEach(a=>a.cancel());s.anims=[];hideReview(false);
  if(!ok){const f=flow();if(f)f.busy=false;leave(s);return;}
  if(s.card){s.card.style.removeProperty('visibility');s.card.classList.remove('po5-landing');}
  if(s.deck){s.deck.hidden=true;s.deck.replaceChildren();}
  dlg()?.classList.add('psh-hand');last=snapshot(s);leave(s);
  setTimeout(()=>{if(s.card?.isConnected)flipNow(s);else{const f=flow();if(f)f.busy=false;}},160);}
 function skip(){const s=sc;if(!s||s.done||s.leaving)return;s.skipped=true;sfx('card-slide');const f=flow();if(f)f.lastAct=performance.now();finish(s);}
 const snapshot=s=>({seen:s.seen.slice(),tier:s.info.tier,light:s.info.light,seal:s.info.seal,skipped:s.skipped,how:s.how,ms:Math.round(performance.now()-s.t0)});
 function leave(s){if(!s||s.leaving)return;s.leaving=true;s.timers.forEach(clearTimeout);s.timers=[];cancelAnimationFrame(s.raf);loopOff(s);
  if(!last||last.ms===undefined)last=snapshot(s);
  s.el.classList.add('is-leaving');s.el.setAttribute('aria-hidden','true');s.el.inert=true;
  setTimeout(()=>{if(sc===s)stop();},s.skipped?300:380);}
 function stop(){if(pendingStart){cancelAnimationFrame(pendingStart);clearTimeout(pendingStart);pendingStart=0;if(!sc){dlg()?.classList.remove('psh-on');hideReview(false);}}const s=sc;if(!s)return;sc=null;s.timers.forEach(clearTimeout);s.anims.forEach(a=>a.cancel());cancelAnimationFrame(s.raf);loopOff(s);
  if(!s.leaving)last=snapshot(s);
  if(s.card&&!s.done){s.card.style.removeProperty('visibility');s.card.classList.remove('po5-landing');}
  hideReview(false);s.el.remove();const d=dlg();d?.classList.remove('psh-on','psh-hand');}

 
 function onKey(e){const s=sc;if(!s||s.leaving||s.done||!dlg()?.open||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;
  if(k==='Tab')return;
  if(k==='Escape'){e.preventDefault();e.stopImmediatePropagation();return;}
  if(k===' '||k==='Enter'||k==='Spacebar'){e.stopImmediatePropagation();if(e.target?.closest?.('.psh-skip'))return;e.preventDefault();if(e.type==='keydown'&&!e.repeat)autoTear(s,'clavier');return;}
  if(k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();e.stopImmediatePropagation();}}
 addEventListener('keydown',onKey,true);addEventListener('keyup',onKey,true);
 function bindDialog(){const d=dlg();if(!d||d.dataset.pshBound)return;d.dataset.pshBound='1';
  d.addEventListener('cancel',e=>{if(sc&&!sc.leaving&&!sc.done)e.preventDefault();});
  d.addEventListener('close',()=>{if(!d.open)stop();});}
 bindDialog();document.addEventListener('DOMContentLoaded',bindDialog);

 
 const basePrepare=preparePackScene;
 preparePackScene=function(...a){stop();const r=basePrepare.apply(this,a);
  const pid=typeof packOpeningId!=='undefined'?packOpeningId:'multivers';
  
  
  if(!SKIP.has(pid)&&Array.isArray(currentPull)&&currentPull.length){const d=dlg(),pull=currentPull;d?.classList.add('psh-on');hideReview(true);
   const go=()=>{pendingStart=0;if(sc||!dlg()?.open||currentPull!==pull){if(!sc)dlg()?.classList.remove('psh-on');if(!sc)hideReview(false);return;}try{start(pid);}catch(err){console.warn('pack-sachet',err);stop();}};
   pendingStart=requestAnimationFrame(()=>{pendingStart=setTimeout(go,0);});}
  return r;};
 if(typeof startPackScene==='function'){const baseStart=startPackScene;startPackScene=function(...a){if(pendingStart)return;if(sc&&!sc.leaving){if(sc.state==='idle')autoTear(sc,'raccourci');return;}return baseStart.apply(this,a);};}
 const baseBegin=beginPackReview;
 beginPackReview=function(...a){if(sc&&!priming&&!sc.done){const s=sc;s.done=true;s.timers.forEach(clearTimeout);s.anims.forEach(x=>x.cancel());hideReview(false);leave(s);}return baseBegin.apply(this,a);};
 globalThis.yuroPackSachet={
  state:()=>sc&&!sc.leaving?{phase:sc.state,skipped:sc.skipped,seen:sc.seen.slice(),tier:sc.state==='idle'||sc.state==='tearing'?null:sc.info.tier,light:sc.state==='idle'||sc.state==='tearing'?null:sc.info.light,count:sc.count,how:sc.how,progress:sc.p,dir:sc.dir,primed:sc.primed,leaving:sc.leaving}:{phase:'none',last},
  tear:()=>{if(sc&&sc.state==='idle')autoTear(sc,'script');},
  
  progress:(p,dir)=>{if(sc&&sc.state==='idle'){measure(sc);if(dir&&sc.p===0){sc.dir=dir;sc.pack.classList.toggle('is-rtl',dir<0);}setProgress(sc,p);}},
  
  slow:k=>{SLOW=Math.max(1,Number(k)||1);},
  skip,reading,timing:()=>({...T,cards:CARDS[0],ur:CARDS[3],lr:CARDS[4],gold:GOLD,auto:AUTO})};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-sachet.js");}
/* pack-extras.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof window==='undefined')return;
 const byId=id=>document.getElementById(id);
 const dlg=()=>byId('packDialog');
 const flowPhase=()=>{try{return packFlow.phase;}catch{return '';}};
 const pull=()=>{try{return Array.isArray(currentPull)?currentPull:[];}catch{return [];}};
 const packId=()=>{try{return packOpeningId;}catch{return '';}};
 const isSummary=()=>!!dlg()?.open&&flowPhase()==='summary';
 const soundOn=()=>{try{return state.sound!==false;}catch{return true;}};

 
 let toastEl=null,toastTimer=0;
 function toast(text,action){const d=dlg();if(!d)return;if(!toastEl){toastEl=document.createElement('div');toastEl.className='pxa-toast';toastEl.setAttribute('role','status');toastEl.setAttribute('aria-live','polite');}
  if(toastEl.parentNode!==d)d.append(toastEl);toastEl.replaceChildren();const p=document.createElement('span');p.textContent=text;toastEl.append(p);
  if(action){const b=document.createElement('button');b.type='button';b.className='pxa-toast-action';b.textContent=action.label;b.addEventListener('click',()=>{try{action.run();}catch{}});toastEl.append(b);}
  toastEl.classList.add('is-on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl?.classList.remove('is-on'),action?8000:3200);}

 
 
 
 const VKEY='yuro-vibrations';
 function vibrationsOn(){try{return localStorage.getItem(VKEY)!=='0';}catch{return true;}}
 function setVibrations(on){try{localStorage.setItem(VKEY,on?'1':'0');}catch{}}
 const canVibrate=()=>typeof navigator!=='undefined'&&typeof navigator.vibrate==='function';
 const PATTERN={ur:[40,60,40],lr:[60,40,60,40,120],tear:[15],gold:[18,40,18]};
 function buzz(pattern){if(!canVibrate()||!vibrationsOn()||!soundOn()||document.hidden)return false;try{return navigator.vibrate(pattern.slice())!==false;}catch{return false;}}
 function rarityPattern(r){return r==='Mythique'||r==='Exclusive'?PATTERN.ur:r==='Secret'||r==='Transcendant'?PATTERN.lr:null;}
 
 let buzzPull=null;const buzzed=new Set();
 function buzzReveal(button,card){const p=rarityPattern(card?.rarity);if(!p)return;const cur=pull();if(cur!==buzzPull){buzzPull=cur;buzzed.clear();}
  const key=button?.dataset?.reveal??('c'+card?.id);if(buzzed.has(key))return;buzzed.add(key);buzz(p);}
 let tearAt=-1e9;function buzzTear(){const now=performance.now();if(now-tearAt<500)return;tearAt=now;buzz(PATTERN.tear);}
 
 if(typeof playHighRarityRevealEffect==='function'){const base=playHighRarityRevealEffect;playHighRarityRevealEffect=function(button,card){try{buzzReveal(button,card);}catch{}return base.apply(this,arguments);};}
 
 if(typeof playPackTearSound==='function'){const base=playPackTearSound;playPackTearSound=function(){try{buzzTear();}catch{}return base.apply(this,arguments);};}

 
 
 let audioPrimed=false;
 function primeAudio(){if(!soundOn())return;let ctx=null;try{ctx=typeof gameAudio==='function'?gameAudio():null;}catch{}if(!ctx)return;
  if(audioPrimed&&ctx.state==='running')return;
  try{const r=ctx.resume?.();r?.catch?.(()=>{});}catch{}
  try{const b=ctx.createBuffer(1,1,22050),s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);s.onended=()=>{try{s.disconnect();}catch{}};s.start(0);}catch{}
  audioPrimed=true;}
 for(const ev of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(ev,primeAudio,{capture:true,passive:true});

 
 
 
 
 let last=null;
 
 
 if(typeof openPack==='function'){const base=openPack;openPack=function(payment='ki',quantity=1,packId='multivers'){const before=pull();const note=()=>{try{const now=pull();if(now!==before&&now.length)last={payment,quantity,packId,pull:now};}catch{}};const r=base.apply(this,arguments);if(r&&typeof r.then==='function')r.then(note,()=>{});else note();return r;};}
 const fmt=n=>Number(n).toLocaleString('fr-FR');
 function reopenInfo(){
  if(!isSummary())return null;const pid=packId();
  if(pid==='hw26')return {hw:true};
  if(!last||last.pull!==pull()||last.packId!==pid)return null;
  const offer=typeof getBoosterDefinition==='function'?getBoosterDefinition(last.packId):null;if(!offer)return null;
  const q=last.quantity,pay=last.payment;try{if(typeof syncFreeBoosters==='function')syncFreeBoosters();}catch{}
  const live=typeof cloudIsLive==='function'&&cloudIsLive();let cost,ok,why;
  if(pay==='ki'){const total=offer.price*q;cost=fmt(total)+' ki';ok=(Number(state.ki)||0)>=total;why='Plus assez de ki';}
  else if(pay==='free'){cost='Gratuit';ok=(Number(state.freeBoosters)||0)+(last.packId==='multivers'?Math.max(0,Number(state.questBoosters)||0):0)>=q;why='Plus de boosters gratuits';}
  else if(pay==='quest'){cost='Gratuit';ok=(Number(state.questBoosters)||0)>=q;why='Plus de boosters de quête';}
  else if(pay==='referral'){cost='Gratuit';ok=live&&(Number(state.referralBoosters)||0)>=q;why=live?'Plus de boosters de parrainage':'Parrainage : site en ligne';}
  else return null;
  return {offer,q,pay,cost,ok,why,label:`Rouvrir · ${offer.name} ×${q} · ${cost}`};}

 let reopenBtn=null,shareBtn=null,vibeBtn=null,row=null,reopenBusy=false;
 function setReopenLabel(text,aria){reopenBtn.textContent=text;reopenBtn.setAttribute('aria-label',aria||text);}
 function refresh(){
  ensureButtons();if(!reopenBtn)return;const summary=isSummary();
  row.hidden=!summary;shareBtn.hidden=!summary||!pull().length;
  vibeBtn.hidden=!summary||!canVibrate()||!matchMedia('(pointer:coarse)').matches;
  vibeBtn.setAttribute('aria-pressed',String(vibrationsOn()));vibeBtn.textContent='Vibrations · '+(vibrationsOn()?'oui':'non');
  if(reopenBusy){reopenBtn.hidden=false;return;}
  const info=summary?reopenInfo():null;
  if(!info||info.hw){reopenBtn.hidden=true;reopenBtn.disabled=true;return;}
  reopenBtn.hidden=false;reopenBtn.disabled=!info.ok;reopenBtn.removeAttribute('aria-busy');
  if(info.ok){setReopenLabel(info.label,info.label+' (touche R)');reopenBtn.title='Rouvrir le même booster (R)';}
  else{setReopenLabel('Rouvrir · '+info.why,info.label+' : '+info.why);reopenBtn.title=info.why;}
  reopenBtn.dataset.pay=info.pay;}
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 async function waitFor(test,max){const t0=performance.now();while(!test()&&performance.now()-t0<max)await sleep(25);return test();}
 async function reopen(){
  if(reopenBusy||!isSummary())return false;const info=reopenInfo();if(!info)return false;
  if(info.hw){byId('openAnotherPack')?.click();return true;}
  if(!info.ok){toast(info.why+'.');return false;}
  reopenBusy=true;reopenBtn.disabled=true;reopenBtn.setAttribute('aria-busy','true');setReopenLabel('Ouverture…');
  const before=pull();
  try{
   
   try{selectedBoosterId=info.offer.id;boosterQuantity=info.q;boosterSelected=true;}catch{}
   if(typeof closeDialog==='function')closeDialog('packDialog');await waitFor(()=>!dlg()?.open,1500);await sleep(30);
   
   if(info.pay==='ki')openPack('ki',boosterQuantity,selectedBoosterId);
   else if(info.pay==='free')openPack('free',boosterStockQuantity(state.freeBoosters+(selectedBoosterId==='multivers'?Math.max(0,Number(state.questBoosters)||0):0)),selectedBoosterId);
   else if(info.pay==='quest')openPack('quest',boosterStockQuantity(state.questBoosters),'multivers');
   else if(info.pay==='referral')await openPackFromServer('referral',boosterStockQuantity(state.referralBoosters),'eclipse');
   
   await sleep(0);await waitFor(()=>{try{return !serverBoosterBusy;}catch{return true;}},30000);
   
   if(!dlg()?.open&&pull()===before){try{await switchView('boosters');if(typeof focusBoosterCheckout==='function')focusBoosterCheckout();}catch{}}
   return pull()!==before;
  }finally{reopenBusy=false;refresh();}}

 
 
 
 const W=1200,H=630,INK='#0d0a0f',CREAM='#f2ece0',RED='#e8433a',GOLD='#f5c84b',MUTE='#a79e92';
 const RANK=['Commun','Rare','Épique','Légendaire','Mythique','Exclusive','Secret','Transcendant'];
 const rcol=r=>{try{return rarityColors[r]||'#a6a4b8';}catch{return '#a6a4b8';}};
 const rcode=r=>{try{return typeof rarityLabel==='function'?rarityLabel(r):r;}catch{return r;}};
 
 const clean=(s,max=48)=>String(s??'').replace(/[\u0000-\u001f\u007f-\u009f‪-‮⁦-⁩]/g,'').replace(/\s+/g,' ').trim().slice(0,max);
 function playerName(){let n='';try{if(typeof readPlayerProfile==='function')n=readPlayerProfile()?.name||'';}catch{}if(!n)try{n=discordAccount?.user?.name||'';}catch{}return clean(n,32)||'Collectionneur';}
 
 function artSource(src,thumb){src=String(src||'');if(!src)return '';try{if(typeof cardArtSource==='function')src=cardArtSource(src);}catch{}
  const m=/\/card-art\/(?:t\/)?([0-9a-z-]+\.webp)(?:\?.*)?$/i.exec(src);if(m)return '/card-art/'+(thumb?'t/':'')+m[1];
  if(/^data:image\//.test(src))return src;
  try{const u=new URL(src,location.href);if(u.origin===location.origin||u.protocol==='https:')return u.href;}catch{}return '';}
 const probe=document.createElement('canvas');probe.width=probe.height=1;
 
 function loadArt(src){return new Promise(res=>{if(!src)return res(null);const img=new Image();let done=false;const end=v=>{if(done)return;done=true;clearTimeout(t);img.onload=img.onerror=null;res(v);};
  const t=setTimeout(()=>end(null),6000);img.crossOrigin='anonymous';img.referrerPolicy='no-referrer';img.decoding='async';
  img.onload=()=>{if(!img.naturalWidth)return end(null);try{const c=probe.getContext('2d');c.clearRect(0,0,1,1);c.drawImage(img,0,0,1,1);c.getImageData(0,0,1,1);end(img);}catch{end(null);}};img.onerror=()=>end(null);img.src=src;});}
 function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
 function fit(ctx,text,max){text=String(text);if(ctx.measureText(text).width<=max)return text;while(text.length>1&&ctx.measureText(text+'…').width>max)text=text.slice(0,-1);return text.trimEnd()+'…';}
 const MARK=typeof Path2D==='function'?new Path2D('M15 15h11.5l5.5 10.5L37.5 15H49L37.6 34v15H26.4V34Z'):null;
 function drawMark(ctx,x,y,s){ctx.save();ctx.translate(x+s/2,y+s/2);ctx.rotate(-5*Math.PI/180);ctx.translate(-s/2,-s/2);ctx.scale(s/64,s/64);
  rr(ctx,6,6,52,52,12);ctx.fillStyle=RED;ctx.fill();if(MARK){ctx.fillStyle=CREAM;ctx.fill(MARK);}ctx.beginPath();ctx.moveTo(41,49);ctx.lineTo(49,49);ctx.lineTo(49,41);ctx.closePath();ctx.fillStyle=GOLD;ctx.fill();ctx.restore();}
 function drawSachet(ctx,x,y,w,h,offer){ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(-6*Math.PI/180);ctx.translate(-w/2,-h/2);
  ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=18;ctx.shadowOffsetY=8;rr(ctx,0,0,w,h,7);const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,offer.color);g.addColorStop(.48,'#1a1420');g.addColorStop(1,offer.color);ctx.fillStyle=g;ctx.fill();ctx.shadowColor='transparent';
  
  const sh=ctx.createLinearGradient(0,0,w,0);sh.addColorStop(0,'rgba(255,255,255,0)');sh.addColorStop(.5,'rgba(255,255,255,.18)');sh.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=sh;rr(ctx,0,0,w,h,7);ctx.fill();
  ctx.beginPath();const ty=h*.115;ctx.moveTo(4,ty);for(let i=0,n=10;i<=n;i++)ctx.lineTo(4+i*(w-8)/n,ty+(i%2?3:-3));ctx.strokeStyle='rgba(242,236,224,.75)';ctx.lineWidth=1.4;ctx.stroke();
  ctx.strokeStyle=GOLD;ctx.lineWidth=2;rr(ctx,4,ty+8,w-8,h-ty-14,5);ctx.stroke();
  ctx.fillStyle=CREAM;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`900 ${Math.round(w*.46)}px "Dela Gothic One","Noto Sans JP",sans-serif`;ctx.fillText(offer.symbol||'開',w/2,h*.52);
  ctx.font=`800 ${Math.round(w*.15)}px Outfit,sans-serif`;ctx.fillStyle=GOLD;ctx.fillText('YURO',w/2,h*.86);ctx.restore();}
 function drawCard(ctx,x,y,w,h,card,img,best){const col=rcol(card.rarity),r=Math.max(6,w*.065);
  ctx.save();ctx.shadowColor=col;ctx.shadowBlur=best?46:14;rr(ctx,x,y,w,h,r);ctx.fillStyle='#16111a';ctx.fill();ctx.restore();
  ctx.save();rr(ctx,x,y,w,h,r);ctx.clip();
  if(img){const s=Math.max(w/img.naturalWidth,h/img.naturalHeight),dw=img.naturalWidth*s,dh=img.naturalHeight*s;ctx.drawImage(img,x+(w-dw)/2,y+(h-dh)*.2,dw,dh);}
  else{
   const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,col+'66');g.addColorStop(.55,'#1b1520');g.addColorStop(1,col+'33');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
   ctx.fillStyle=col;ctx.globalAlpha=.9;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`900 ${Math.round(w*.5)}px "Dela Gothic One",Outfit,sans-serif`;ctx.fillText((clean(card.name,8)[0]||'?').toUpperCase(),x+w/2,y+h*.42);ctx.globalAlpha=1;}
  const sh=ctx.createLinearGradient(0,y+h*.58,0,y+h);sh.addColorStop(0,'rgba(10,8,12,0)');sh.addColorStop(1,'rgba(10,8,12,.94)');ctx.fillStyle=sh;ctx.fillRect(x,y+h*.58,w,h*.42);
  const fs=Math.max(11,Math.round(w*(best?.085:.095)));ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle=CREAM;ctx.font=`800 ${fs}px Outfit,sans-serif`;
  const pad=Math.round(w*.07);ctx.fillText(fit(ctx,clean(card.name),w-pad*2),x+pad,y+h-pad-(best||h>200?fs*.95:0));
  if(best||h>200){ctx.fillStyle=MUTE;ctx.font=`600 ${Math.round(fs*.62)}px Outfit,sans-serif`;ctx.fillText(fit(ctx,clean(card.series,40),w-pad*2),x+pad,y+h-pad);}
  ctx.restore();
  
  const code=clean(rcode(card.rarity),12),bf=Math.max(10,Math.round(w*(best?.075:.085)));ctx.font=`900 ${bf}px Outfit,sans-serif`;const bw=ctx.measureText(code).width+bf*1.1,bh=bf*1.6;
  rr(ctx,x+pad*.7,y+pad*.7,bw,bh,bh/2);ctx.fillStyle=col;ctx.fill();ctx.fillStyle=card.rarity==='Transcendant'||card.rarity==='Légendaire'?'#17121b':'#fff8ef';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(code,x+pad*.7+bw/2,y+pad*.7+bh/2+1);
  
  ctx.lineWidth=best?5:3;ctx.strokeStyle=col;rr(ctx,x,y,w,h,r);ctx.stroke();ctx.lineWidth=1;ctx.strokeStyle='rgba(245,200,75,.55)';rr(ctx,x+5,y+5,w-10,h-10,Math.max(3,r-4));ctx.stroke();}
 async function fontsReady(){try{if(!document.fonts?.load)return;await Promise.race([Promise.all(['900 40px "Dela Gothic One"','800 20px Outfit','600 14px Outfit'].map(f=>document.fonts.load(f))),sleep(1500)]);}catch{}}
 function pullData(){const ids=pull(),cards=ids.map(id=>{try{return cardById(id);}catch{return null;}}).filter(Boolean);
  const order=cards.map((c,i)=>i).sort((a,b)=>RANK.indexOf(cards[b].rarity)-RANK.indexOf(cards[a].rarity)||a-b);
  const pid=packId(),def=typeof getBoosterDefinition==='function'?getBoosterDefinition(pid):null;
  const offer=def?{name:clean(def.name,24),symbol:def.symbol,color:def.color||RED}:pid==='hw26'?{name:'Citrouille',symbol:'祭',color:'#e79a50'}:{name:'Booster',symbol:'開',color:RED};
  let batch=1;try{batch=Number(packBatchCount)||Math.max(1,Math.round(cards.length/5));}catch{batch=Math.max(1,Math.round(cards.length/5));}
  return {cards,order,offer,batch};}
 
 async function render({images=true}={}){
  const {cards,order,offer,batch}=pullData();if(!cards.length)throw Error('Aucun tirage');
  const best=cards[order[0]],rest=order.slice(1).map(i=>cards[i]);
  
  const n=rest.length,area={x:350,y:150,w:796,h:388};let cols,rows,shown,more=0;
  if(n<=4){cols=Math.max(1,n);rows=1;shown=n;}else if(n<=10){cols=5;rows=2;shown=n;}else{cols=6;rows=2;shown=11;more=n-11;}
  const gap=rows===1?28:18,cw=Math.min((area.w-gap*(cols-1))/cols,rows===1?178:((area.h-gap)/2)/1.4),ch=cw*1.4;
  await fontsReady();
  const arts=images?await Promise.all([artSource(best.image,false),...rest.slice(0,shown).map(c=>artSource(c.image,cw<150))].map(loadArt)):[];
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const ctx=canvas.getContext('2d');
  
  ctx.fillStyle=INK;ctx.fillRect(0,0,W,H);
  let g=ctx.createRadialGradient(178,330,10,178,330,380);g.addColorStop(0,rcol(best.rarity)+'55');g.addColorStop(1,'rgba(13,10,15,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  g=ctx.createRadialGradient(1080,70,10,1080,70,420);g.addColorStop(0,offer.color+'38');g.addColorStop(1,'rgba(13,10,15,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(242,236,224,.035)';for(let i=-H;i<W;i+=26){ctx.beginPath();ctx.moveTo(i,H);ctx.lineTo(i+H,0);ctx.lineTo(i+H+9,0);ctx.lineTo(i+9,H);ctx.closePath();ctx.fill();}
  ctx.strokeStyle='rgba(245,200,75,.5)';ctx.lineWidth=1.5;rr(ctx,14,14,W-28,H-28,18);ctx.stroke();
  
  drawMark(ctx,40,34,58);ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle=CREAM;ctx.font='900 38px "Dela Gothic One",Outfit,sans-serif';ctx.fillText('YURO',108,78);
  ctx.fillStyle=RED;ctx.font='800 13px Outfit,sans-serif';ctx.fillText('MON TIRAGE',112,100);
  drawSachet(ctx,1078,26,74,106,offer);
  ctx.textAlign='right';ctx.fillStyle=GOLD;ctx.font='800 13px Outfit,sans-serif';ctx.fillText(offer.name==='Citrouille'?'HALLOWEEN':'BOOSTER',1052,58);
  ctx.fillStyle=CREAM;ctx.font='900 30px "Dela Gothic One",Outfit,sans-serif';ctx.fillText(fit(ctx,offer.name+(batch>1?' ×'+batch:''),420),1052,94);
  ctx.fillStyle=MUTE;ctx.font='600 14px Outfit,sans-serif';ctx.fillText(cards.length+' cartes',1052,116);
  
  ctx.textAlign='left';ctx.fillStyle=GOLD;ctx.font='800 13px Outfit,sans-serif';ctx.fillText('★ MEILLEURE CARTE',62,142);
  drawCard(ctx,58,154,240,336,best,arts[0]||null,true);
  
  if(shown){ctx.fillStyle=MUTE;ctx.font='800 13px Outfit,sans-serif';ctx.fillText('LE RESTE DU TIRAGE',area.x,142);
   const gridW=cols*cw+(cols-1)*gap,x0=area.x+(area.w-gridW)/2,y0=rows===1?area.y+(area.h-ch)/2-20:area.y+4;
   rest.slice(0,shown).forEach((c,i)=>{const cx=x0+(i%cols)*(cw+gap),cy=y0+Math.floor(i/cols)*(ch+gap);drawCard(ctx,cx,cy,cw,ch,c,arts[i+1]||null,false);});
   if(more){const i=shown,cx=x0+(i%cols)*(cw+gap),cy=y0+Math.floor(i/cols)*(ch+gap);rr(ctx,cx,cy,cw,ch,8);ctx.fillStyle='rgba(242,236,224,.06)';ctx.fill();ctx.strokeStyle='rgba(245,200,75,.5)';ctx.setLineDash([6,5]);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=CREAM;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 26px "Dela Gothic One",Outfit,sans-serif';ctx.fillText('+'+more,cx+cw/2,cy+ch/2-8);ctx.font='600 12px Outfit,sans-serif';ctx.fillStyle=MUTE;ctx.fillText('autres cartes',cx+cw/2,cy+ch/2+18);}}
  
  ctx.strokeStyle='rgba(245,200,75,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(40,548);ctx.lineTo(W-40,548);ctx.stroke();
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle=MUTE;ctx.font='600 15px Outfit,sans-serif';ctx.fillText('Tirage de',42,590);const lw=ctx.measureText('Tirage de ').width;
  ctx.fillStyle=CREAM;ctx.font='800 22px Outfit,sans-serif';ctx.fillText(fit(ctx,playerName(),330),42+lw,591);
  const tally=RANK.slice().reverse().map(r=>[r,cards.filter(c=>c.rarity===r).length]).filter(([,k])=>k).slice(0,5);
  ctx.textAlign='center';ctx.font='800 14px Outfit,sans-serif';const parts=tally.map(([r,k])=>k+' '+clean(rcode(r),12));const total=parts.reduce((s,p)=>s+ctx.measureText(p).width+26,0)-26;let tx=640-total/2;
  ctx.textAlign='left';tally.forEach(([r],i)=>{ctx.fillStyle=rcol(r);ctx.fillText(parts[i],tx,590);tx+=ctx.measureText(parts[i]).width+26;});
  ctx.textAlign='right';ctx.fillStyle=GOLD;ctx.font='800 18px Outfit,sans-serif';ctx.fillText('yurocollection.fr',W-42,590);
  
  try{ctx.getImageData(0,0,1,1);}catch{if(images)return render({images:false});throw Error('canvas');}
  const blob=await new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(Error('png')),'image/png'));
  return {blob,canvas,width:W,height:H,fallbacks:images?[best,...rest.slice(0,shown)].filter((c,i)=>!arts[i]).length:shown+1,best:{name:best.name,rarity:best.rarity},offer:offer.name};}

 const canCopy=()=>!!(navigator.clipboard?.write&&typeof ClipboardItem==='function');
 async function copyImage(blob){try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);toast('Image copiée.');return true;}catch{toast('Copie impossible : l’image est téléchargée.');return false;}}
 function download(blob){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='yuro-tirage.png';a.hidden=true;(dlg()||document.body).append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);}
 let sharing=false,lastShot=null;
 async function share(){
  if(sharing||!pull().length)return null;sharing=true;shareBtn.disabled=true;shareBtn.setAttribute('aria-busy','true');const label=shareBtn.textContent;shareBtn.textContent='Préparation…';
  try{
   const shot=await render();lastShot=shot;const file=new File([shot.blob],'yuro-tirage.png',{type:'image/png'});
   const text=`Mon tirage YURO : ${clean(shot.best.name)} (${clean(rcode(shot.best.rarity),12)}) dans un booster ${shot.offer} ! yurocollection.fr`;
   let canShareFiles=false;try{canShareFiles=!!(navigator.share&&navigator.canShare?.({files:[file]}));}catch{}
   if(canShareFiles){
    try{await navigator.share({files:[file],title:'Mon tirage YURO',text});toast('Image prête');shot.how='share';}
    catch(e){if(e?.name==='AbortError'){toast('Image prête');shot.how='share-cancel';}
     
     else{toast('Image prête',{label:'Partager',run:()=>navigator.share({files:[file],title:'Mon tirage YURO',text}).catch(()=>{})});shot.how='share-retry';}}
   }else{download(shot.blob);shot.how='download';toast('Image prête · yuro-tirage.png téléchargée',canCopy()?{label:'Copier l’image',run:()=>copyImage(shot.blob)}:null);}
   return shot;
  }catch{toast('L’image n’a pas pu être créée. Réessaie.');return null;}
  finally{sharing=false;shareBtn.disabled=false;shareBtn.removeAttribute('aria-busy');shareBtn.textContent=label;}}

 
 function ensureButtons(){const d=dlg(),actions=d?.querySelector('.pack-actions');if(!actions)return;
  if(!reopenBtn){reopenBtn=document.createElement('button');reopenBtn.type='button';reopenBtn.id='reopenSamePack';reopenBtn.className='btn primary pxa-btn pxa-reopen';reopenBtn.hidden=true;reopenBtn.setAttribute('aria-keyshortcuts','R');reopenBtn.addEventListener('click',()=>{void reopen();});
   row=document.createElement('div');row.className='pxa-row';row.hidden=true;
   shareBtn=document.createElement('button');shareBtn.type='button';shareBtn.id='sharePull';shareBtn.className='btn ghost pxa-btn pxa-share';shareBtn.textContent='Partager mon tirage';shareBtn.addEventListener('click',()=>{void share();});
   vibeBtn=document.createElement('button');vibeBtn.type='button';vibeBtn.id='packVibrations';vibeBtn.className='btn ghost pxa-btn pxa-vibe';vibeBtn.hidden=true;vibeBtn.title='Vibrations du téléphone aux grandes révélations';
   vibeBtn.addEventListener('click',()=>{setVibrations(!vibrationsOn());refresh();if(vibrationsOn())buzz(PATTERN.tear);});
   row.append(shareBtn,vibeBtn);}
  const anchor=byId('openAnotherPack');
  if(reopenBtn.parentNode!==actions){if(anchor?.parentNode===actions)anchor.after(reopenBtn);else actions.append(reopenBtn);}
  if(row.parentNode!==actions)reopenBtn.after(row);}
 function bind(){const d=dlg();if(!d||d.dataset.pxaBound)return;d.dataset.pxaBound='1';ensureButtons();
  let wasSummary=false;new MutationObserver(()=>{const s=d.classList.contains('summary-active')&&d.open;if(s!==wasSummary){wasSummary=s;refresh();}}).observe(d,{attributes:true,attributeFilter:['class','open']});
  d.addEventListener('close',()=>{wasSummary=false;toastEl?.classList.remove('is-on');refresh();});
  refresh();}
 
 document.addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||!(e.key==='r'||e.key==='R'))return;if(!isSummary())return;
  const t=e.target;if(t?.closest?.('input,textarea,select,[contenteditable="true"]'))return;e.preventDefault();void reopen();});
 bind();document.addEventListener('DOMContentLoaded',bind);

 
 globalThis.yuroPackHaptic=kind=>{if(kind==='tear')buzzTear();else if(kind==='gold')buzz(PATTERN.gold);};
 globalThis.yuroPackExtras={reopen,reopenInfo,share,render,refresh,last:()=>last&&{payment:last.payment,quantity:last.quantity,packId:last.packId},
  vibrations:{on:vibrationsOn,set:on=>{setVibrations(!!on);refresh();},patterns:PATTERN},busy:()=>reopenBusy,lastShot:()=>lastShot};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"pack-extras.js");}
/* combat-v3.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n||0).toLocaleString('fr-FR');
const MODES={
 story:{k:'物',name:'Story',what:'Avance monde par monde et bats les adversaires de chaque acte.',gain:'Ki à la première victoire de chaque acte, objets d’évolution'},
 raid:{k:'襲',name:'Raid',what:'Affronte des boss renforcés, un raid après l’autre.',gain:'300 ki par premier raid gagné, 1 500 ki par monde terminé'},
 ranked:{k:'位',name:'Classé',alt:'Ranked',what:'Un duel en direct contre un vrai joueur, tour par tour.',gain:'+20 Elo par victoire, rangs de Brique à Royal'},
 infinity:{k:'塔',name:'La Tour',alt:'Château de l’infini',what:'Gravis les chambres une à une, le plus haut possible.',gain:'Ki à chaque palier, cartes UR aux chambres 50, 100 et 200'},
 farm:{k:'時',name:'Salle du temps',alt:'Farm',what:'Des combats rapides à enchaîner sans fin.',gain:'Ki et boosters, un booster garanti régulièrement'}, rogue:{k:'迷',name:'Le Labyrinthe',alt:'Rogue-lite',what:'Départ de zéro avec 3 Communes : recrues, buffs et reliques, étages sans fin.',gain:'Ki à chaque salle, classement de la semaine'},

 duels:{k:'決',name:'Non classé',what:'Affronte un joueur au hasard, une action chacun.',gain:'Pour l’honneur : ni Elo ni ki en jeu'},
 squad:{k:'隊',name:'Équipe',alt:'Squad',what:'Choisis les 3 cartes qui combattent pour toi partout.',gain:'Une équipe solide gagne plus vite'}
};
globalThis.combatV3Modes=MODES;

function team(){try{return storyAvailableTeam();}catch{return [];}}
function unitOf(c){try{return typeof squadU==='function'?squadU(c):storyUnit(c);}catch{return {attack:0,maxHp:0};}}
function fighting(){const b=state.story?.battle;if(b&&!b.result)return b.mode==='abyss'?'abyss' :b.mode==='raid'?'raid':b.mode==='rogue'?'rogue':b.mode==='farm'?'farm':b.mode==='event'?'event':['hw26','gboss'].includes(b.mode)?'story':'story';
 try{if(typeof infinityUI!=='undefined'&&infinityUI.data?.me?.battle&&!infinityUI.data.me.battle.result)return 'infinity';}catch{}
 try{if(typeof rankedUI!=='undefined'&&(rankedUI.data?.match?.status==='active'||rankedUI.data?.queue))return 'ranked';}catch{}
 return '';}
function storyInfo(){const levels=typeof storyLevels!=='undefined'?storyLevels:[],cleared=new Set(state.story?.cleared||[]),done=levels.filter(l=>cleared.has(l.id)).length;
 const next=levels.find(l=>!cleared.has(l.id)&&storyCanStart(l.id));const world=next&&storyWorlds.find(w=>w.id===next.worldId);
 return {done,total:levels.length,next,world,worldNo:next?storyWorldDisplayNumber(next.worldId):null,firstKi:next&&!(state.story.rewardClaims||[]).includes('story:'+next.id)?(typeof evolutionKiReward==='function'?evolutionKiReward('story',next.id):null)??150:0};}
function raidInfo(){const levels=typeof raidLevels!=='undefined'?raidLevels:[],cleared=new Set(state.story?.raidCleared||[]),done=levels.filter(l=>cleared.has(l.id)).length;
 const next=levels.find(l=>!cleared.has(l.id)&&raidCanStart(l.id));const world=next&&raidWorlds.find(w=>w.id===next.raidWorld);return {done,total:levels.length,left:levels.length-done,next,world};}
function towerInfo(){try{const me=infinityUI.data?.me;return me?{best:me.best||0,rank:me.rank||null}:null;}catch{return null;}}
function rankedInfo(){try{const p=rankedUI.data?.profile;return p?{p,r:rankedRank(p.elo)}:null;}catch{return null;}}
function duelInfo(){try{const l=duelUI.list||[],now=Date.now();return {active:l.filter(d=>d.status==='active').length,invites:l.filter(d=>d.status==='pending'&&d.side===1&&now-Date.parse(d.createdAt)<300000).length, unranked:l.filter(d=>d.unranked&&d.status==='active').length,searching:!!duelUI.queue};}catch{return {active:0,invites:0,unranked:0,searching:false};}}
function farmInfo(){try{const f=farmState();return {wins:f.wins||0,left:farmPityLeft(f)};}catch{return null;}}

const seal=(k,cls='')=>`<span class="cv-seal ${cls}" aria-hidden="true">${k}</span>`;

function squadSlotsHTML(t){const units=t.map(unitOf);
 const col=c=>(typeof rarityColors!=='undefined'&&rarityColors[c.rarity])||c.color||'#e8433a';
 const code=c=>typeof rarityLabel==='function'?rarityLabel(c.rarity):(c.rarity||'');
 return [0,1,2].map(i=>{const c=t[i],u=units[i];const tag=i===0?'Leader':String(i+1);
  if(!c)return `<button type="button" class="cv-slot is-free" data-combat-mode="squad" aria-label="Choisir une carte"><span class="cv-slot-tag">${tag}</span><span class="cv-slot-plus" aria-hidden="true">＋</span><span class="cv-slot-hint">Place libre</span></button>`;
  return `<span class="cv-slot" style="--sr:${esc(col(c))}"><span class="cv-slot-art"><img src="${esc(c.image)}" alt="" loading="lazy" draggable="false" onerror="this.remove()"><b aria-hidden="true">${esc((c.name||'?').trim().charAt(0))}</b></span><span class="cv-slot-tag">${tag}</span><span class="cv-slot-rar">${esc(code(c))}</span><span class="cv-slot-name" data-no-i18n>${esc(c.name||'')}</span><span class="cv-slot-atk">⚔ ${fmt(u?.attack||0)}</span></span>`;}).join('');}
function squadTotals(t){const units=t.map(unitOf);return {power:units.reduce((s,u)=>s+(u.attack||0),0),hp:units.reduce((s,u)=>s+(u.maxHp||u.hp||0),0)};}
globalThis.cvSquadSlotsHTML=squadSlotsHTML;globalThis.cvSquadTotals=squadTotals;
function teamHTML(t){const {power,hp}=squadTotals(t);const ready=t.length===3,empty=!t.length;
 return `<section class="cv-team ${empty?'is-empty':ready?'is-ready':'is-partial'}" aria-label="Ta Squad">
  <div class="cv-team-slots">${squadSlotsHTML(t)}</div>
  <div class="cv-team-id"><p class="cv-team-kicker"><span lang="ja" aria-hidden="true">隊</span>Ta Squad</p><p class="cv-team-state">${empty?'Ton équipe est vide':ready?'Équipe prête':'Équipe incomplète'}</p>
   ${empty?'<p class="cv-team-meta">Choisis jusqu’à 3 cartes de ta collection : elles combattront dans tous les modes.</p>':`<ul class="cv-team-stats"><li><b>${t.length}/3</b><span>cartes</span></li><li><b class="is-atk">⚔ ${fmt(power)}</b><span>puissance</span></li><li><b class="is-hp">♥ ${fmt(hp)}</b><span>PV</span></li></ul>`}
   <button type="button" class="cv-btn ${empty||!ready?'is-primary':'is-ghost'}" data-combat-mode="squad">${empty?'Préparer mon équipe':ready?'Modifier':'Compléter mon équipe'}</button></div></section>`;}
function rec(t){const s=storyInfo(),r=raidInfo(),f=fighting();
 if(f)return {mode:f==='event'?'story':f,title:'Reprendre ton combat',line:'Un combat est en cours : termine-le pour récolter tes récompenses.',btn:'Reprendre le combat',attr:`data-combat-mode="${f==='event'?'story':f}"`};
 if(!t.length)return {mode:'squad',title:'Prépare ton équipe',line:'Choisis jusqu’à 3 cartes de ta collection : elles combattront dans tous les modes.',btn:'Préparer mon équipe',attr:'data-combat-mode="squad"'};
 if(s.next)return {mode:'story',title:`${esc(s.world?.title||s.next.series||'Story')} · Acte ${s.next.act}`,sub:esc(s.next.title||''),line:esc(s.next.description||MODES.story.what),
  gain:s.firstKi?`+${fmt(s.firstKi)} ki à la première victoire`:'Objets d’évolution à chaque victoire',btn:s.done?'Continuer la Story':'Commencer la Story',attr:`data-story-level="${Number(s.next.id)}"`,second:'<button type="button" class="cv-btn is-ink" data-combat-mode="story">Voir les mondes</button>',art:s.world?.background||s.world?.image,progress:[s.done,s.total,'actes terminés']};
 if(r.next)return {mode:'raid',title:`Raid · ${esc(r.next.title||'')}`,sub:esc(r.world?.title||''),line:MODES.raid.what,gain:MODES.raid.gain,btn:'Affronter le boss',attr:'data-combat-mode="raid"',art:r.world?.background||r.world?.image,progress:[r.done,r.total,'raids gagnés']};
 return {mode:'infinity',title:'Monte dans la Tour',line:MODES.infinity.what,gain:MODES.infinity.gain,btn:'Entrer dans la Tour',attr:'data-combat-mode="infinity"'};}
function posterHTML(x){const m=MODES[x.mode];const pct=x.progress?Math.round(x.progress[0]/Math.max(1,x.progress[1])*100):null;
 return `<article class="cv-poster" data-mode="${x.mode}" aria-labelledby="cvPosterTitle">
  <div class="cv-poster-art" aria-hidden="true">${x.art?`<img src="${esc(x.art)}" alt="" loading="lazy" draggable="false" onerror="this.remove()">`:''}<span class="cv-poster-k">${m.k}</span><svg class="cv-lines" viewBox="0 0 200 200" preserveAspectRatio="none">${Array.from({length:36},(_,i)=>{const a=i*10*Math.PI/180,b=a+.05;return `<polygon points="100,100 ${100+150*Math.cos(a)},${100+150*Math.sin(a)} ${100+150*Math.cos(b)},${100+150*Math.sin(b)}"/>`;}).join('')}</svg></div>
  <div class="cv-poster-body"><p class="cv-poster-tag"><span class="cv-stamp" aria-hidden="true">今</span>À faire maintenant · ${esc(m.name)}</p>
   <h2 id="cvPosterTitle" class="cv-poster-title">${x.title}</h2>${x.sub?`<p class="cv-poster-sub">« ${x.sub} »</p>`:''}<p class="cv-poster-line">${x.line}</p>
   ${x.gain?`<p class="cv-poster-gain"><span>Tu gagnes</span>${esc(x.gain)}</p>`:''}
   ${pct!==null?`<div class="cv-poster-progress"><i style="--p:${pct}%"></i><small>${x.progress[0]}/${x.progress[1]} ${x.progress[2]}</small></div>`:''}
   <div class="cv-poster-actions"><button type="button" class="cv-btn is-primary is-big" ${x.attr}><span aria-hidden="true">▶</span> ${x.btn}</button>${x.second||''}</div></div></article>`;}


function tileHTML(mode,{status,attr,gain,gainSmall='',bar=null,badge='',hot=false}){const m=MODES[mode];const pct=bar?Math.max(0,Math.min(100,Math.round(bar[0]/Math.max(1,bar[1])*100))):null;
 return `<li class="cv-tile${hot?' is-hot':''}" data-mode="${mode}"><span class="cv-tile-k" aria-hidden="true">${m.k}</span><span class="cv-tile-seal" aria-hidden="true">${m.k}</span>
  <div class="cv-tile-id"><h4 class="cv-tile-name">${m.name}${m.alt?` <small>${m.alt}</small>`:''}</h4>${badge?`<em class="cv-tile-badge">${badge}</em>`:''}<p class="cv-tile-status">${status}</p>
   ${pct!==null?`<div class="cv-tile-bar" role="img" aria-label="${bar[0]} sur ${bar[1]} ${bar[2]}"><i style="--p:${pct}%"></i><small>${bar[0]}/${bar[1]} ${bar[2]}</small></div>`:''}</div>
  <p class="cv-tile-gain"><span>Tu gagnes</span><b>${gain}</b>${gainSmall?`<small>${gainSmall}</small>`:''}</p>
  <button type="button" class="cv-btn is-play" ${attr} aria-label="Jouer : ${m.name}"><span aria-hidden="true">▶</span> Jouer</button></li>`;}
const plural=(n,w)=>`${fmt(n)} ${w}${n>1?'s':''}`;
function boardHTML(x){const s=storyInfo(),r=raidInfo(),tw=towerInfo(),rk=rankedInfo(),du=duelInfo(),fa=farmInfo(),f=fighting(),hot=m=>x.mode===m,live=m=>f===m||(m==='story'&&f==='event');
 const urNext=tw?[50,100,200].find(n=>n>tw.best):null,pity=(()=>{try{return FARM_RATES.pity+1;}catch{return 0;}})();
 const solo=[
  tileHTML('story',{status:s.next?`Monde ${s.worldNo} · Acte ${s.next.act}`:'Story terminée',attr:'data-combat-mode="story"',bar:s.total?[s.done,s.total,'actes']:null,
   gain:s.firstKi?`+${fmt(s.firstKi)} ki`:'Objets d’évolution',gainSmall:s.firstKi?'à la première victoire de l’acte':'à chaque victoire',badge:live('story')?'En cours':'',hot:hot('story')}),
  tileHTML('raid',{status:r.next?`Boss : ${esc(r.next.title)}`:r.left?plural(r.left,'raid')+' à gagner':'Tous les raids gagnés',attr:'data-combat-mode="raid"',bar:r.total?[r.done,r.total,'raids']:null,
   gain:'+300 ki',gainSmall:'par premier raid gagné, +1 500 par monde',badge:live('raid')?'En cours':'',hot:hot('raid')}),
  tileHTML('infinity',{status:tw?`Chambre ${fmt(tw.best+1)}${tw.rank?' · #'+fmt(tw.rank):''}`:'Record affiché dans la Tour',attr:'data-combat-mode="infinity"',bar:urNext?[tw.best,urNext,'chambres']:null,
   gain:'Cartes UR',gainSmall:urNext?`prochaine à la chambre ${urNext}`:'aux chambres 50, 100 et 200',badge:live('infinity')?'En cours':'',hot:hot('infinity')}),
  tileHTML('farm',{status:fa?plural(fa.wins,'victoire'):'Prêt à enchaîner',attr:'data-combat-mode="farm"',bar:fa&&pity?[pity-fa.left,pity,'vers le booster']:null,
   gain:'Booster garanti',gainSmall:fa?`dans ${plural(fa.left,'victoire')} · ki à chaque combat`:'régulièrement · ki à chaque combat',badge:live('farm')?'En cours':fa&&fa.left<=3?'Booster proche':'',hot:hot('farm')})
,
  ...(typeof rogueAvailable==='function'&&rogueAvailable()?[tileHTML('rogue',{status:'Départ de zéro · 3 Communes au hasard',attr:'data-combat-mode="rogue"',gain:'Ki',gainSmall:'selon jusqu’où va ta run · sans plafond',badge:'Nouveau',hot:false})]:[])
 ];
 const pvp=[
  tileHTML('ranked',{status:rk?`${esc(rk.r.label)} · ${fmt(rk.p.elo)} Elo`:'Rang affiché dans l’arène',attr:'data-combat-mode="ranked"',bar:rk&&rk.r.next?[rk.p.elo-rk.r.floor,rk.r.next-rk.r.floor,'Elo vers le palier']:null,
   gain:'+20 Elo',gainSmall:'par victoire · de Givre à Calamité',badge:live('ranked')?'En cours':'',hot:hot('ranked')}),
  tileHTML('duels',{status:du.searching?'Recherche d’un adversaire…':du.unranked?'Combat en cours':'Adversaire au hasard',attr:'data-cv-duels',
   gain:'Pour l’honneur',gainSmall:'ni Elo ni ki en jeu',badge:du.searching?'Recherche':du.unranked?'En cours':'Nouveau',hot:false})
 ];
 const fam=(id,k,title,sub,list)=>`<section class="cv-fam" data-family="${id}" aria-labelledby="cvFam-${id}"><h3 id="cvFam-${id}" class="cv-fam-title"><span aria-hidden="true">${k}</span>${title}<small>${sub}</small></h3><ol class="cv-tiles">${list.join('')}</ol></section>`;
 return `<section class="cv-board" aria-labelledby="cvBoardTitle"><h2 id="cvBoardTitle" class="cv-board-title">${seal('挑','is-small')}Tous les modes</h2>
  <div class="cv-fams">${fam('solo','独','Solo','contre l’ordinateur',solo)}${fam('pvp','対','Contre des joueurs','en direct ou entre amis',pvp)}</div></section>`;}
function homeHTML(){const t=team(),x=rec(t);
 return `<div class="cv" data-cv-home>
  <header class="cv-sign">${seal('戦','is-big')}<div class="cv-sign-id"><h1 class="cv-title">Dojo des combats</h1><p>Choisis un défi. Chaque victoire rapporte du ki, des objets ou du rang.</p></div></header>
  ${teamHTML(t)}
  ${x.mode==='squad'?'':posterHTML(x)}
  ${boardHTML(x)}
 </div>`;}
globalThis.combatHomeHTML=homeHTML;

globalThis.combatV3Info={storyInfo,raidInfo,towerInfo,rankedInfo,duelInfo,farmInfo,team,fighting,unitOf,rec};

function inBattle(){const b=state.story?.battle;if(['story','raid','farm','rogue'].includes(storyMode)&&b&&(storyMode!=='raid'||b.mode==='raid')&&(storyMode!=='farm'||b.mode==='farm'))return true;
 if(storyMode==='infinity')try{return !!(infinityUI.data?.me?.battle&&!infinityUI.showLobby);}catch{}
 if(storyMode==='ranked')try{return !!(rankedCurrent()&&!rankedUI.showLobby);}catch{}
 return false;}
function barHTML(){const mode=storyMode,m=MODES[mode];if(!m||mode==='home'||inBattle())return '';
 return `<header class="cv-bar" data-mode="${mode}"><button type="button" class="cv-back" data-cv-home><span aria-hidden="true">←</span> Tous les modes</button>${seal(m.k)}<div class="cv-bar-id"><p class="cv-bar-name">${m.name}${m.alt?` <small>${m.alt}</small>`:''}</p><p class="cv-bar-what">${m.what}</p></div><p class="cv-bar-gain"><span>Tu gagnes</span>${m.gain}</p></header>`;}
if(typeof infinityNavHTML==='function'){const navBeforeDojo=infinityNavHTML;infinityNavHTML=function(){return navBeforeDojo.apply(this,arguments)+barHTML();};}

function syncMenu(){document.querySelectorAll('[data-sidebar-combat]').forEach(b=>{const on=b.dataset.sidebarCombat===storyMode;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));});
 const h=document.querySelector('[data-cv-home-menu]');if(h){h.classList.toggle('selected',storyMode==='home');h.setAttribute('aria-pressed',String(storyMode==='home'));}}
function renderHome(){const root=$('viewRoot');if(!root)return;root.innerHTML=`<section class="combat-page cv-page">${infinityNavHTML()}${homeHTML()}</section>`;syncMenu();}


function fixRewardText(){const shell=document.querySelector('#viewRoot .mission-shell');if(!shell)return;const raid=shell.classList.contains('mission-raid');
 const btn=shell.querySelector('[data-story-level],[data-raid-level]'),id=Number(btn?.dataset.storyLevel||btn?.dataset.raidLevel);
 const custom=id&&typeof evolutionKiReward==='function'?evolutionKiReward(raid?'raid':'story',id):null;if(custom!==null&&custom!==undefined)return;
 const def=raid?'200':'100',real=raid?'300':'150',re=new RegExp('^(\\s*\\+?)'+def+'(\\s*(ki|Ki|KI)?\\s*)$'),walk=document.createTreeWalker(shell,NodeFilter.SHOW_TEXT);
 for(let n=walk.nextNode();n;n=walk.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(def,real);else if(n.nodeValue.includes('+1 000 ki en terminant le raid'))n.nodeValue=n.nodeValue.replace('+1 000 ki','+1 500 ki');}}

function nextFirst(){const row=document.querySelector('#viewRoot .story-end-screen.won .story-result-buttons');if(!row)return;const next=row.children[1];row.classList.toggle('cv-next-first',!!next&&next.classList.contains('ghost')&&!next.disabled);}
if(typeof renderCombat==='function'){const renderCombatBeforeDojo=renderCombat;renderCombat=function(){if(storyMode==='home'){const f=fighting();if(f){storyMode=f;}else{renderHome();return;}}const r=renderCombatBeforeDojo.apply(this,arguments);try{fixRewardText();}catch{}try{nextFirst();}catch{}const h=document.querySelector('[data-cv-home-menu]');if(h){h.classList.remove('selected');h.setAttribute('aria-pressed','false');}return r;};}

const goHome=async()=>{const f=fighting();if(f&&view==='combat'&&storyMode==='squad'){storyMode=f;renderCombat();scrollTo({top:0});return;}if(f){notify('Termine ton combat en cours avant de changer de mode.');return;}storyMode='home';try{sessionStorage.removeItem('yuro-combat-mode');}catch{}if(view==='combat'){renderCombat();scrollTo({top:0});}else await switchView('combat');};
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||b.disabled)return;
 if(b.hasAttribute('data-cv-home')||b.hasAttribute('data-cv-home-menu')){e.preventDefault();goHome();const m=document.getElementById('sidebarCombatModes');if(b.hasAttribute('data-cv-home-menu')&&m&&matchMedia('(min-width:761px)').matches){m.hidden=true;document.querySelector('.primary-nav [data-view="combat"]')?.setAttribute('aria-expanded','false');}}
 else if(b.hasAttribute('data-cv-duels')){e.preventDefault();if(typeof openUnranked==='function')openUnranked();else if(typeof openDuels==='function')openDuels();const m=document.getElementById('sidebarCombatModes');if(b.closest('#sidebarCombatModes')&&m&&matchMedia('(min-width:761px)').matches){m.hidden=true;document.querySelector('.primary-nav [data-view="combat"]')?.setAttribute('aria-expanded','false');}}});

document.addEventListener('click',e=>{const b=e.target.closest?.('[data-view="combat"]');if(!b||typeof view==='undefined'||view==='combat')return;if(!fighting())storyMode='home';},true);

function menu(){const m=document.getElementById('sidebarCombatModes');if(!m||m.querySelector('[data-cv-home-menu]'))return;
 const item=(attr,k,name,desc)=>`<button type="button" ${attr} class="cv-menu-item" title="${desc}"><span class="cv-menu-k" aria-hidden="true">${k}</span><div><strong>${name}</strong><small>${desc}</small></div><b aria-hidden="true">›</b></button>`;
 m.insertAdjacentHTML('beforeend',item('data-cv-duels','決','Non classé','Un joueur au hasard')+item('data-cv-home-menu aria-pressed="false"','戦','Tous les modes','L’accueil des combats'));m.classList.add('cv-menu');}
menu();



setTimeout(()=>{try{if(typeof view==='undefined'||view!=='combat'||fighting()||storyMode!=='story')return;const m=sessionStorage.getItem('yuro-combat-mode');
 if(!m||m==='home'){storyMode='home';renderCombat();}else if(m==='raid'||m==='farm'||m==='rogue'){storyMode=m;renderCombat();}}catch{}},0);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-v3.js");}
/* mission-v5.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
const fmt=n=>Number(n||0).toLocaleString('fr-FR');
function squadPanel(old){
 let team=[];try{team=typeof storyAvailableTeam==='function'?storyAvailableTeam():[];}catch{}
 const slots=typeof globalThis.cvSquadSlotsHTML==='function'?globalThis.cvSquadSlotsHTML(team):'';if(!slots)return;
 const tot=typeof globalThis.cvSquadTotals==='function'?globalThis.cvSquadTotals(team):{power:0,hp:0};
 const farm=!!old.closest('.farm-missions');
 old.classList.add('mv5-squad');old.dataset.mv5='1';
 old.innerHTML=`<header class="mv5-squad-head"><div><small>TES GARDIENS</small><h3>Ta Squad</h3></div><b>${team.length}<small>/3</small></b></header>
  <div class="mv5-slots">${slots}</div>
  ${team.length?`<ul class="mv5-squad-stats"><li><b class="is-atk">⚔ ${fmt(tot.power)}</b><span>puissance</span></li><li><b class="is-hp">♥ ${fmt(tot.hp)}</b><span>PV</span></li></ul>`:`<p class="mv5-squad-empty">${farm?'Compose ta Squad pour entrer dans la salle.':'Compose ta Squad pour partir au combat.'}</p>`}
  <button type="button" class="mv5-squad-edit${team.length?'':' is-primary'}" data-combat-mode="squad">${team.length?'Modifier ma Squad':'Composer ma Squad'}</button>`;}


function farmStage(shell,copy){const enemies=copy.querySelector('.mission-enemies');if(!enemies)return;
 const chips=[...shell.querySelectorAll('.farm-banner-loot>span')].map(x=>x.querySelector('b')?.textContent.trim()||'');
 const ki=chips[0]||'+20',chance=chips[1]||'6 %',pity=(shell.querySelector('.farm-pity')?.textContent.match(/\d+/)||['16'])[0];
 const duo=document.createElement('div');duo.className='mv5-duo';
 const foes=document.createElement('section');foes.className='mv5-col mv5-foes';foes.innerHTML='<h3>◈ Adversaires</h3>';
 const loot=document.createElement('section');loot.className='evo-act-loot mv5-col';
 loot.innerHTML='<h3 class="evo-act-loot-title">✦ Récompenses possibles <small>à chaque victoire</small></h3><div class="evo-loot-tiles">'
  +'<span class="evo-loot-tile" style="--ir:#f3cf7a;--ip:#f3cf7a;--p:100%"><em class="evo-loot-qty">'+ki+'</em><span class="evo-ico lg" style="--ir:#f3cf7a;--ip:#f3cf7a"><img src="assets/ki-orb.webp" alt="" draggable="false"></span><b>Ki</b><span class="evo-loot-bar" aria-hidden="true"><i></i></span><small><strong>100 %</strong> · à chaque victoire</small></span>'
  +'<span class="evo-loot-tile" style="--ir:#7fd6ff;--ip:#7fd6ff;--p:'+parseInt(chance)+'%"><em class="evo-loot-qty">×1</em><span class="evo-ico lg" style="--ir:#7fd6ff;--ip:#7fd6ff"><img src="assets/ui/pack-multivers.webp" alt="" draggable="false"></span><b>Booster</b><span class="evo-loot-bar" aria-hidden="true"><i></i></span><small><strong>'+chance+'</strong> · garanti en '+pity+' victoires</small></span></div>';
 enemies.before(duo);foes.append(enemies);duo.append(foes,loot);
 const sum=copy.querySelector('.encounter-summary');if(sum&&!(sum.previousElementSibling?.tagName==='H3')){const h=document.createElement('h3');h.textContent='⚔ Informations du combat';sum.before(h);}
 copy.querySelector('.mission-rewards')?.remove();}
function stage(shell){
 const copy=shell.querySelector('.mission-stage-copy');if(!copy||copy.querySelector('.mv5-duo'))return;
 if(shell.classList.contains('farm-missions')){farmStage(shell,copy);return;}
 const enemies=copy.querySelector('.mission-enemies'),loot=copy.querySelector('.evo-act-loot');if(!enemies||!loot)return;
 const title=enemies.previousElementSibling&&enemies.previousElementSibling.tagName==='H3'?enemies.previousElementSibling:null;
 const duo=document.createElement('div');duo.className='mv5-duo';const a=document.createElement('section');a.className='mv5-col mv5-foes';
 enemies.before(duo);if(title)a.append(title);a.append(enemies);duo.append(a,loot);loot.classList.add('mv5-col');}
function enhance(){
 for(const shell of document.querySelectorAll('#viewRoot .mission-shell')){
  shell.classList.add('mv5');
  const aside=shell.querySelector('.mission-aside');const sq=aside?.querySelector('.hw-squad-panel');
  if(sq&&sq.dataset.mv5!=='1'){squadPanel(sq);aside.prepend(sq);}
  stage(shell);
  
  shell.closest('.combat-page')?.classList.add('mv5-page');}}
let queued=0;const run=()=>{if(queued)return;queued=requestAnimationFrame(()=>{queued=0;try{enhance();}catch(e){console.warn('[mission-v5]',e);}});};
const start=()=>{const root=document.getElementById('viewRoot');if(!root)return;new MutationObserver(run).observe(root,{childList:true,subtree:true});run();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"mission-v5.js");}
/* rogue-rules.js */
globalThis.__yuroSkip=0;
const ROGUE_LEVEL_ID=990777,ROGUE_MAX_FLOOR=199,ROGUE_ROWS=5,ROGUE_TEAM=3;
const ROGUE_KI={fight:15,elite:30,boss:80,milestone:100};
const rogueKiFor=(type,floor)=>Math.round((ROGUE_KI[type]||0)*(1+Math.min(1,floor*.1)));
const ROGUE_LEVEL={id:ROGUE_LEVEL_ID,mode:'rogue',title:'Le Labyrinthe',act:'?',worldId:'rogue',series:'Le Labyrinthe',color:'#e8433a'};
const ROGUE_ROOMS={fight:{k:'戦',name:'Combat'},elite:{k:'鬼',name:'Élite'},rest:{k:'休',name:'Repos'},shop:{k:'商',name:'Marchand'},boss:{k:'王',name:'Boss'}};
const ROGUE_RELICS=[
 {id:'konoha',k:'葉',name:'Bandeau de Konoha',text:'+10 % d’attaque pour toute la Squad.',atk:.10},
 {id:'gourde',k:'砂',name:'Gourde de Gaara',text:'+15 % de PV max pour toute la Squad.',hp:.15},
 {id:'ramen',k:'麺',name:'Ramen d’Ichiraku',text:'Après chaque victoire, la Squad récupère 15 % de ses PV.',heal:.15},
 {id:'haki',k:'覇',name:'Haki de l’armement',text:'+25 % d’attaque pour le Leader.',leader:.25},
 {id:'senzu',k:'豆',name:'Haricot Senzu',text:'Au prochain combat, un allié K.O. revient avec 50 % de ses PV. Une seule fois.',senzu:true},
 {id:'berry',k:'貝',name:'Trésor de Roger',text:'+40 % d’or gagné en combat.',gold:.40},
 {id:'akatsuki',k:'暁',name:'Cape de l’Akatsuki',text:'+30 % d’attaque contre les élites et les boss.',slayer:.30},
 {id:'hollow',k:'虚',name:'Masque de Hollow',text:'+25 % d’attaque, mais −10 % de PV max.',atk:.25,hp:-.10},
 {id:'chakra',k:'気',name:'Sceau de chakra',text:'+6 % d’attaque et de PV max par relique possédée.',scale:.06}];
const rogueRelic=id=>ROGUE_RELICS.find(r=>r.id===id);
const ROGUE_TIERS=['Commun','Rare','Épique','Légendaire'];
const ROGUE_BOONS=[
 {id:'rage',kind:'buff',name:'Rage',v:[.06,.10,.15,.22],text:'+{0} % d’attaque pour toute la Squad.'},
 {id:'vigueur',kind:'buff',name:'Vigueur',v:[.08,.12,.18,.26],text:'+{0} % de PV max pour toute la Squad.'},
 {id:'equilibre',kind:'buff',name:'Équilibre',v:[.04,.06,.09,.13],text:'+{0} % d’attaque et +{0} % de PV max pour toute la Squad.'},
 {id:'meneur',kind:'buff',name:'Meneur',v:[.10,.15,.22,.32],text:'+{0} % d’attaque pour le Leader.'},
 {id:'veteran',kind:'buff',name:'Vétéran',v:[.12,.20,.30,.42],text:'+{0} % de PV max pour le Leader.'},
 {id:'adrenaline',kind:'buff',name:'Adrénaline',v:[.20,.30,.45,.65],text:'+{0} % d’attaque pour la Squad, au prochain combat seulement.'},
 {id:'soin',kind:'buff',name:'Soin',v:[.25,.35,.50,.75],text:'La Squad récupère {0} % de ses PV.'},
 {id:'gardien',kind:'buff',name:'Gardien',v:[.40,.60,.80,1],text:'L’allié le plus blessé récupère {0} % de ses PV.'},
 {id:'reveil',kind:'buff',name:'Réveil',v:[.35,.50,.70,1],w:[.10,.15,.20,.30],text:'Un allié K.O. revient avec {0} % de ses PV (sinon : la Squad récupère {1} %).'},
 {id:'fortune',kind:'buff',name:'Fortune',v:[25,40,70,120],gold:true,text:'+{0} or pour la run.'},
 {id:'souffle',kind:'buff',name:'Second souffle',v:[.04,.06,.09,.13],text:'Après chaque victoire, la Squad récupère {0} % de ses PV.'},
 {id:'equipe',kind:'buff',name:'Esprit d’équipe',v:[.08,.12,.18,.26],text:'+{0} % d’attaque pour les 2 cartes qui ne sont pas Leader.'}];
const ROGUE_PERKS=[
 {id:'brulure',name:'Brûlure',v:[.15,.22,.30,.40],text:'Ses coups brûlent la cible : {0} % de son attaque par tour, pendant 2 tours.'},
 {id:'vampire',name:'Vampirisme',v:[.10,.15,.22,.30],text:'Elle récupère {0} % des dégâts qu’elle inflige.'},
 {id:'critique',name:'Coup critique',v:[.15,.20,.27,.35],text:'{0} % de chances d’infliger des dégâts doublés.'},
 {id:'gel',name:'Gel',v:[.10,.14,.19,.25],text:'{0} % de chances d’étourdir la cible pendant 1 tour.'},
 {id:'fracas',name:'Fracas',v:[.15,.20,.27,.35],text:'{0} % de chances de marquer la cible : +30 % de dégâts subis pendant 2 tours.'}];
const roguePerk=id=>ROGUE_PERKS.find(p=>p.id===id);
const ROGUE_TIER_ODDS=[[62,30,7,1],[48,36,13,3],[36,38,19,7],[26,38,25,11],[18,34,32,16]];
function rogueTier(rnd,floor){const odds=ROGUE_TIER_ODDS[Math.min(ROGUE_TIER_ODDS.length-1,floor<3?floor:floor<6?3:4)],total=odds.reduce((a,b)=>a+b,0);let x=rnd()*total;for(let t=0;t<odds.length;t++){if((x-=odds[t])<0)return t;}return 0;}
const rogueTierOf=t=>Number.isSafeInteger(t)&&t>=0&&t<ROGUE_TIERS.length?t:1;
function rogueBoonValue(b,t,key='v'){return b[key]?.[rogueTierOf(t)]??0;}
function roguePerkText(p,t){return p.text.replace(/\{0\}/g,String(Math.round((p.v[rogueTierOf(t)]||0)*100)));}
function rogueBoonText(b,t){const f=x=>b.gold?String(x):String(Math.round(x*100));return b.text.replace(/\{0\}/g,f(rogueBoonValue(b,t))).replace(/\{1\}/g,f(rogueBoonValue(b,t,'w')));}
const rogueBoon=id=>ROGUE_BOONS.find(b=>b.id===id);
const ROGUE_RECRUIT=[[['Commun',35],['Rare',52],['Épique',13]],[['Rare',40],['Épique',45],['Légendaire',15]],[['Épique',40],['Légendaire',46],['Mythique',14]],[['Épique',25],['Légendaire',50],['Mythique',25]],[['Légendaire',45],['Mythique',45],['Secret',10]],[['Légendaire',30],['Mythique',50],['Secret',20]]];
const ROGUE_RECRUIT_FLOOR=f=>f<4?f:f<6?4:5;
const ROGUE_LADDER=['Commun','Rare','Épique','Légendaire','Mythique','Secret'];
const ROGUE_REST=.30;
const ROGUE_CAP={atk:1.2,hp:1.2,lead:.8};
const ROGUE_CARD_PRICE={Commun:40,Rare:60,'Épique':90,'Légendaire':130,Mythique:180,Secret:240};
function rogueRng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function rogueParisDay(now=Date.now()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(now));}
function rogueWeekId(now=Date.now()){const [y,m,d]=rogueParisDay(now).split('-').map(Number),t=Date.UTC(y,m-1,d),wd=(new Date(t).getUTCDay()+6)%7,thu=t+(3-wd)*86400000,ty=new Date(thu).getUTCFullYear(),jan4=Date.UTC(ty,0,4),firstThu=jan4+(3-(new Date(jan4).getUTCDay()+6)%7)*86400000,w=1+Math.round((thu-firstThu)/604800000);return ty+'-W'+String(w).padStart(2,'0');}
function rogueWeekSeed(week){let h=2166136261;for(const ch of 'yuro-labyrinthe-'+week){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function rogueState(){const n=(x,max=1e9)=>Number.isSafeInteger(x)&&x>=0?Math.min(x,max):0;const v=state.rogue&&typeof state.rogue==='object'&&!Array.isArray(state.rogue)?state.rogue:{};
 const day=rogueParisDay(),week=rogueWeekId();
 const out={best:n(v.best,100000),runs:n(v.runs,1e6),week:v.week&&v.week.id===week?{id:week,best:n(v.week.best,100000)}:{id:week,best:0},day:v.day&&v.day.d===day?{d:day,ki:n(v.day.ki,1e7)}:{d:day,ki:0},run:rogueNormalRun(v.run)};
 state.rogue=out;return out;}
const rogueFrac=(x,max)=>Math.min(max,Math.max(0,Math.round((Number(x)||0)*100)/100));
function rogueNormalChoice(o){if(!o||typeof o!=='object')return null;if(o.kind==='card'&&Number.isSafeInteger(o.id)&&o.id>0)return {kind:'card',id:o.id};if(o.kind==='perk'){const p=roguePerk(o.id);return p?{kind:'perk',id:p.id,tier:rogueTierOf(o.tier)}:null;}const b=rogueBoon(o.id);return b&&b.kind===o.kind?{kind:b.kind,id:b.id,tier:rogueTierOf(o.tier)}:null;}
function rogueNormalRun(r){if(!r||typeof r!=='object'||r.v!==3||!Number.isSafeInteger(r.seed)||typeof r.week!=='string')return null;const n=(x,max)=>Number.isSafeInteger(x)&&x>=0?Math.min(x,max):0;
 const floor=Math.min(ROGUE_MAX_FLOOR,n(r.floor,ROGUE_MAX_FLOOR)),row=Number.isSafeInteger(r.row)&&r.row>=-1&&r.row<=ROGUE_ROWS?r.row:-1;
 const team=Array.isArray(r.team)?[...new Set(r.team.filter(id=>Number.isSafeInteger(id)&&id>0))].slice(0,ROGUE_TEAM):[];const hp={};if(r.hp&&typeof r.hp==='object')for(const id of team)if(Number.isSafeInteger(r.hp[id])&&r.hp[id]>=0)hp[id]=r.hp[id];
 const perks={};if(r.perks&&typeof r.perks==='object')for(const id of team){const p=r.perks[id];if(p&&roguePerk(p.id))perks[id]={id:p.id,tier:rogueTierOf(p.tier)};}
 const relics=Array.isArray(r.relics)?r.relics.filter(id=>rogueRelic(id)).slice(0,24):[];
 let pending=null;const p=r.pending;
 if(p&&p.type==='relic'&&Array.isArray(p.choices))pending={type:'relic',choices:p.choices.filter(id=>rogueRelic(id)).slice(0,3),boss:p.boss===true};
 else if(p&&p.type==='draft'&&Array.isArray(p.choices))pending={type:'draft',choices:p.choices.map(rogueNormalChoice).filter(Boolean).slice(0,3)};
 else if(p&&p.type==='rest')pending={type:'rest'};
 else if(p&&p.type==='shop'&&Array.isArray(p.offers))pending={type:'shop',offers:p.offers.slice(0,5).map(o=>{const kind=['relic','heal','revive','card'].includes(o?.kind)?o.kind:'heal';return {kind,...(kind==='relic'&&rogueRelic(o.id)?{id:o.id}:{}),...(kind==='card'&&Number.isSafeInteger(o.id)?{id:o.id}:{}),price:n(o?.price,999),...(o?.sold===true?{sold:true}:{})};})};
 const base=r.base&&typeof r.base==='object'?{hp:Math.max(1,n(r.base.hp,1e7)),atk:Math.max(1,n(r.base.atk,1e5))}:{hp:100,atk:10};
 return {v:3,seed:r.seed>>>0,luck:Number.isSafeInteger(r.luck)&&r.luck>=0?r.luck>>>0:0,week:r.week.slice(0,10),floor,row,node:Number.isSafeInteger(r.node)&&r.node>=0&&r.node<4?r.node:null,room:Object.keys(ROGUE_ROOMS).includes(r.room)?r.room:null,team,hp,relics,gold:n(r.gold,1e6),base,
  atkBuff:rogueFrac(r.atkBuff,ROGUE_CAP.atk),hpBuff:rogueFrac(r.hpBuff,ROGUE_CAP.hp),leadBuff:rogueFrac(r.leadBuff,ROGUE_CAP.lead),leadHp:rogueFrac(r.leadHp,ROGUE_CAP.lead),regen:rogueFrac(r.regen,.3),supportAtk:rogueFrac(r.supportAtk,ROGUE_CAP.lead),perks,nextAtk:rogueFrac(r.nextAtk,.65),eAtk:rogueFrac(r.eAtk,.5),eHp:rogueFrac(r.eHp,.5),bossNerf:rogueFrac(r.bossNerf,.5),
  sinceDraft:Math.min(3,n(r.sinceDraft,3)),cleared:n(r.cleared,100000),over:r.over==='won'||r.over==='lost'?r.over:null,pending,kiRun:n(r.kiRun,1e6),
  back:r.back&&typeof r.back==='object'&&Number.isSafeInteger(r.back.row)&&r.back.row>=-1&&r.back.row<ROGUE_ROWS?{row:r.back.row,node:Number.isSafeInteger(r.back.node)&&r.back.node>=0&&r.back.node<4?r.back.node:null,room:Object.keys(ROGUE_ROOMS).includes(r.back.room)?r.back.room:null}:null};}
function rogueFloor(seed,floor){const r=rogueRng(seed+floor*977+13),rows=[];
 for(let row=0;row<ROGUE_ROWS;row++){const n=row===0?2:3,nodes=[];
  for(let i=0;i<n;i++){let t='fight';if(row>0){const x=r();t=x<.5?'fight':x<.66?'elite':x<.83?'rest':'shop';}if(row===ROGUE_ROWS-1&&t==='elite')t='rest';nodes.push({t,to:[]});}
  rows.push(nodes);}
 rows.push([{t:'boss',to:[]}]);
 for(let row=0;row<rows.length-1;row++){const cur=rows[row],next=rows[row+1];
  cur.forEach((node,i)=>{const pos=next.length===1?0:Math.round(i*(next.length-1)/Math.max(1,cur.length-1));node.to=[pos];if(next.length>1&&r()<.55){const alt=Math.min(next.length-1,Math.max(0,pos+(r()<.5?-1:1)));if(!node.to.includes(alt))node.to.push(alt);}});
  next.forEach((_,j)=>{if(!cur.some(n=>n.to.includes(j))){const k=Math.min(cur.length-1,Math.round(j*(cur.length-1)/Math.max(1,next.length-1)));cur[k].to.push(j);}});}
 return rows;}
function rogueMap(run){return rogueFloor(run.seed,run.floor);}
function rogueReachable(run){const rows=rogueMap(run);if(run.row<0)return rows[0].map((_,i)=>i);return rows[run.row]?.[run.node]?.to||[];}
function rogueCardOk(c){return !!c&&!c.legacySlot&&!c.retired&&!c.adminArchived&&!c.farmHidden&&!c.enemyOnly&&!!c.image&&!(typeof isRetiredCatalogCard==='function'&&isRetiredCatalogCard(c));}
function rogueCardPool(rarity){return cards.filter(c=>c.rarity===rarity&&rogueCardOk(c)).sort((a,b)=>a.id-b.id);}
function rogueTeamCards(run){return (run.team||[]).map(id=>cardById(id)).filter(rogueCardOk);}
function rogueRoll(run,salt){return rogueRng(((run.seed^Math.imul((run.luck||0)+1,0x9E3779B1))>>>0)+run.cleared*61+run.floor*7+salt);}
function rogueDrawCard(rnd,rarity,exclude){const at=Math.max(0,ROGUE_LADDER.indexOf(rarity));const order=[at,...ROGUE_LADDER.map((_,i)=>i).filter(i=>i!==at).sort((a,b)=>Math.abs(a-at)-Math.abs(b-at)||b-a)];
 for(const i of order){const pool=rogueCardPool(ROGUE_LADDER[i]).filter(c=>!exclude.has(c.id));if(pool.length)return pool[Math.floor(rnd()*pool.length)];}return null;}
function rogueRarity(rnd,floor){const table=ROGUE_RECRUIT[ROGUE_RECRUIT_FLOOR(floor)],total=table.reduce((s,[,w])=>s+w,0);let x=rnd()*total;for(const [r,w] of table){if((x-=w)<0)return r;}return table[0][0];}
function rogueUnit(c){const u=storyUnit(c);const m=cardStarMultiplier(typeof cardStarCount==='function'?cardStarCount(c):0)*(typeof combatEvolutionMultiplier==='function'?combatEvolutionMultiplier(c):1);if(m!==1){u.maxHp=u.hp=Math.max(1,Math.round(u.maxHp/m));u.attack=Math.max(1,Math.round(u.attack/m));}return u;}
function rogueMods(run){let atk=run.atkBuff||0,hp=run.hpBuff||0;const n=run.relics.length;for(const id of run.relics){const r=rogueRelic(id);if(!r)continue;atk+=r.atk||0;hp+=r.hp||0;if(r.scale){atk+=r.scale*n;hp+=r.scale*n;}}return {atk,hp,has:id=>run.relics.includes(id)};}
function rogueMaxHp(run,c){return Math.max(1,Math.round(rogueUnit(c).maxHp*(1+rogueMods(run).hp+(run.team[0]===c.id?run.leadHp||0:0))));}
function rogueHpOf(run,c){const max=rogueMaxHp(run,c),v=run.hp[c.id];return v===undefined?max:Math.max(0,Math.min(max,v));}
function roguePlayers(run,type){const m=rogueMods(run);return rogueTeamCards(run).map((c,i)=>{const u=rogueUnit(c),max=rogueMaxHp(run,c);let atk=u.attack*(1+m.atk)*(1+(run.nextAtk||0));if(i===0){if(m.has('haki'))atk*=1.25;atk*=1+(run.leadBuff||0);}else atk*=1+(run.supportAtk||0);if(['elite','boss'].includes(type)&&m.has('akatsuki'))atk*=1.30;u.maxHp=max;u.attack=Math.max(1,Math.round(atk));u.hp=rogueHpOf(run,c);return u;});}
function rogueEnemyPool(run,boss){const team=new Set(run.team);const want=boss?['Mythique','Secret']:['Épique','Légendaire','Mythique'];
 return cards.filter(c=>want.includes(c.rarity)&&!team.has(c.id)&&rogueCardOk(c)).sort((a,b)=>a.id-b.id);}
function rogueEnemies(run,type){const r=rogueRng(run.seed+run.floor*131+run.row*17+(run.node||0)*7+3),base=run.base,depth=run.floor*(ROGUE_ROWS+1)+Math.max(0,run.row);
 const pool=rogueEnemyPool(run,type==='boss');if(!pool.length)return [];const pick=()=>pool[Math.floor(r()*pool.length)];
 const hpCut=(1-(run.eHp||0))*(type==='boss'?1-(run.bossNerf||0):1),atkCut=1-(run.eAtk||0);
 const make=(hpK,atkK)=>{const u=storyUnit(pick());u.maxHp=u.hp=Math.max(40,Math.round(base.hp*hpK*hpCut));u.attack=Math.max(4,Math.round(base.atk*atkK*atkCut));return u;};
  const hpK=.55+.10*depth+.0025*depth*depth+.00004*depth*depth*depth,atkK=.45+.05*depth+.0008*depth*depth+.00001*depth*depth*depth;
 if(type==='boss')return [make(hpK*2.4,atkK*1.25)];
 if(type==='elite')return [make(hpK*1.6,atkK*1.25),make(hpK*1.6,atkK*1.25)];
 return Array.from({length:run.row<=0?2:(r()<.5?2:3)},()=>make(hpK,atkK));}
function rogueNoteBest(s,run){s.best=Math.max(s.best,run.cleared);if(run.week===s.week.id)s.week.best=Math.max(s.week.best,run.cleared);}
function rogueGiveKi(s,run,amount){const k=Math.max(0,Math.round(amount));if(k<=0)return 0;const before=Number.isSafeInteger(state.ki)&&state.ki>=0?state.ki:0;state.ki=Math.min(999999999,before+k);s.day.ki+=k;run.kiRun=(run.kiRun||0)+k;return k;}
function rogueNew(arg){const s=rogueState();const pick=Number.isSafeInteger(Number(arg))?Number(arg)>>>0:0;
 if(state.story?.battle&&!state.story.battle.result)throw Error('Termine ou quitte le combat en cours.');
 const week=s.week.id,run={v:3,seed:rogueWeekSeed(week),luck:(Math.imul(s.runs+1,2654435761)^pick)>>>0,week,floor:0,row:-1,node:null,room:null,team:[],hp:{},relics:[],gold:0,base:{hp:100,atk:10},atkBuff:0,hpBuff:0,leadBuff:0,leadHp:0,regen:0,supportAtk:0,perks:{},nextAtk:0,eAtk:0,eHp:0,bossNerf:0,sinceDraft:0,cleared:0,over:null,pending:null,kiRun:0};
 const rnd=rogueRoll(run,7),picked=new Set();for(let i=0;i<ROGUE_TEAM;i++){const c=rogueDrawCard(rnd,'Commun',picked);if(c)picked.add(c.id);}
 if(!picked.size)throw Error('Aucune carte disponible pour le Labyrinthe.');
 run.team=[...picked];const us=rogueTeamCards(run).map(rogueUnit);run.base={hp:Math.max(1,Math.round(us.reduce((t,u)=>t+u.maxHp,0)/us.length)),atk:Math.max(1,Math.round(us.reduce((t,u)=>t+u.attack,0)/us.length))};
 s.run=run;s.runs++;return run;}
function rogueRelicChoices(run,n=3){const r=rogueRng(run.seed+run.cleared*53+run.floor*7+11+(run.luck||0)*389);const free=ROGUE_RELICS.filter(x=>!run.relics.includes(x.id)||x.id==='senzu');const out=[];while(out.length<n&&free.length)out.push(free.splice(Math.floor(r()*free.length),1)[0].id);return out;}
function rogueDraftChoices(run){const rnd=rogueRoll(run,101),pool=[...ROGUE_BOONS.map(b=>['buff',b.id]),...ROGUE_PERKS.map(p=>['perk',p.id])],picks=[];while(picks.length<2&&pool.length)picks.push(pool.splice(Math.floor(rnd()*pool.length),1)[0]);
 const card=rogueDrawCard(rnd,rogueRarity(rnd,run.floor),new Set(run.team));
 return [...(card?[{kind:'card',id:card.id}]:[]),...picks.map(([kind,id])=>({kind,id,tier:rogueTier(rnd,run.floor)}))];}
function rogueShopOffers(run){const rnd=rogueRoll(run,211),rarity=ROGUE_LADDER[Math.min(ROGUE_LADDER.length-1,ROGUE_LADDER.indexOf(rogueRarity(rnd,run.floor))+1)],card=rogueDrawCard(rnd,rarity,new Set(run.team));const rel=rogueRelicChoices(run,1);
 return [...(card?[{kind:'card',id:card.id,price:ROGUE_CARD_PRICE[card.rarity]||90}]:[]),...rel.map(id=>({kind:'relic',id,price:70+Math.floor(rogueRng(run.seed+id.length*31+run.cleared)()*31)})),{kind:'heal',price:30},{kind:'revive',price:55}];}
function rogueHealAll(run,k){for(const c of rogueTeamCards(run)){const max=rogueMaxHp(run,c),cur=rogueHpOf(run,c);if(cur>0)run.hp[c.id]=Math.min(max,cur+Math.round(max*k));}}
function rogueKeepHp(run,fn){const before=new Map(rogueTeamCards(run).map(c=>[c.id,rogueMaxHp(run,c)]));fn();for(const c of rogueTeamCards(run)){if(run.hp[c.id]>0)run.hp[c.id]=Math.min(rogueMaxHp(run,c),run.hp[c.id]+Math.max(0,rogueMaxHp(run,c)-before.get(c.id)));}}
function rogueApplyBoon(run,id,tier=1){const b=rogueBoon(id);if(!b)throw Error('Carte indisponible.');const v=rogueBoonValue(b,tier),w=rogueBoonValue(b,tier,'w');switch(id){
 case 'rage':run.atkBuff=rogueFrac(run.atkBuff+v,ROGUE_CAP.atk);break;
 case 'vigueur':rogueKeepHp(run,()=>{run.hpBuff=rogueFrac(run.hpBuff+v,ROGUE_CAP.hp);});break;
 case 'equilibre':run.atkBuff=rogueFrac(run.atkBuff+v,ROGUE_CAP.atk);rogueKeepHp(run,()=>{run.hpBuff=rogueFrac(run.hpBuff+v,ROGUE_CAP.hp);});break;
 case 'meneur':run.leadBuff=rogueFrac(run.leadBuff+v,ROGUE_CAP.lead);break;
 case 'veteran':rogueKeepHp(run,()=>{run.leadHp=rogueFrac(run.leadHp+v,ROGUE_CAP.lead);});break;
 case 'adrenaline':run.nextAtk=Math.max(run.nextAtk||0,v);break;
 case 'soin':rogueHealAll(run,v);break;
 case 'gardien':{const alive=rogueTeamCards(run).filter(c=>rogueHpOf(run,c)>0).sort((a,b)=>rogueHpOf(run,a)/rogueMaxHp(run,a)-rogueHpOf(run,b)/rogueMaxHp(run,b));const c=alive[0];if(c)run.hp[c.id]=Math.min(rogueMaxHp(run,c),rogueHpOf(run,c)+Math.round(rogueMaxHp(run,c)*v));break;}
 case 'reveil':{const dead=rogueTeamCards(run).find(c=>run.hp[c.id]===0);if(dead)run.hp[dead.id]=Math.round(rogueMaxHp(run,dead)*v);else rogueHealAll(run,w);break;}
 case 'fortune':run.gold=Math.min(1e6,run.gold+v);break;
 case 'souffle':run.regen=rogueFrac((run.regen||0)+v,.3);break;
 case 'equipe':run.supportAtk=rogueFrac((run.supportAtk||0)+v,ROGUE_CAP.lead);break;
 default:throw Error('Carte indisponible.');}}
function rogueRecruit(run,id,slot){const c=cardById(id);if(!rogueCardOk(c)||run.team.includes(id))throw Error('Recrue indisponible.');
 if(run.team.length<ROGUE_TEAM){run.team.push(id);return;}
 if(!Number.isSafeInteger(slot)||slot<0||slot>=run.team.length)throw Error('Choisis la carte à remplacer.');
 delete run.hp[run.team[slot]];if(run.perks)delete run.perks[run.team[slot]];run.team[slot]=id;}
const rogueArgs=arg=>{const [a,b]=String(arg??'').split(':');return [Number(a),b===undefined||b===''?null:Number(b)];};
function rogueDraft(arg){const run=rogueState().run;if(!run?.pending||run.pending.type!=='draft')throw Error('Aucune carte à choisir.');const [i,slot]=rogueArgs(arg),o=run.pending.choices[i];if(!o)throw Error('Carte indisponible.');
 if(o.kind==='card')rogueRecruit(run,o.id,slot);else if(o.kind==='perk'){const id=run.team[slot];if(!Number.isSafeInteger(slot)||!id)throw Error('Choisis la carte qui reçoit l’effet.');(run.perks||={})[id]={id:o.id,tier:o.tier};}else rogueApplyBoon(run,o.id,o.tier);run.pending=null;return run;}
function rogueLead(slot){const run=rogueState().run;if(!run||run.over)throw Error('Aucune run en cours.');if(state.story?.battle?.mode==='rogue'&&!state.story.battle.result)throw Error('Termine le combat en cours.');
 slot=Number(slot);if(!Number.isSafeInteger(slot)||slot<=0||slot>=run.team.length)throw Error('Emplacement invalide.');const [id]=run.team.splice(slot,1);run.team.unshift(id);return run;}
function rogueEnterNode(i){const s=rogueState(),run=s.run;if(!run||run.over||run.pending)throw Error('Aucune salle à ouvrir.');if(!rogueReachable(run).includes(i))throw Error('Salle inaccessible.');
 const row=run.row+1,node=rogueMap(run)[row]?.[i];if(!node||!['rest','shop'].includes(node.t))throw Error('Salle de combat : lance le combat.');
 run.row=row;run.node=i;run.room=node.t;run.pending={type:node.t,...(node.t==='shop'?{offers:rogueShopOffers(run)}:{})};return run;}
function rogueBeginRoom(i){const s=rogueState(),run=s.run;if(!run||run.over||run.pending)return false;if(state.story.battle&&!state.story.battle.result)return false;if(!Number.isSafeInteger(i)||!rogueReachable(run).includes(i))return false;
 const row=run.row+1,node=rogueMap(run)[row]?.[i];if(!node||!['fight','elite','boss'].includes(node.t))return false;
 const players0=rogueTeamCards(run);if(!players0.length)return false;
 run.back={row:run.row,node:run.node,room:run.room};run.row=row;run.node=i;run.room=node.t;
 const senzuAt=run.relics.indexOf('senzu');if(senzuAt>=0){const dead=players0.find(c=>run.hp[c.id]===0);if(dead){run.hp[dead.id]=Math.round(rogueMaxHp(run,dead)*.5);run.relics.splice(senzuAt,1);}}
 return node.t;}
function startRogueBattle(i,begun=false){const s=rogueState(),run=s.run;if(!run)return false;const type=begun?run.room:rogueBeginRoom(i);if(!type)return false;
 const players=roguePlayers(run,type).filter(u=>u.hp>0),enemies=rogueEnemies(run,type);if(!players.length){run.over='lost';return false;}if(!enemies.length)return false;
 state.story.battle={alt:1,mode:'rogue',level:ROGUE_LEVEL_ID,players,enemies,active:0,turn:1,result:null,log:[type==='boss'?'Le gardien de l’étage se dresse devant ta Squad.':type==='elite'?'Une élite du Labyrinthe barre la route.':'Des adversaires surgissent du Labyrinthe.']};
 typeof storyStrictStart==='function'&&storyStrictStart(state.story.battle);return true;}
function roguePerkStrike(actor,target,damage){const run=rogueState().run,p=run?.perks?.[actor?.cardId],perk=p&&roguePerk(p.id);if(!perk||!target||!(actor.hp>0))return null;const v=perk.v[rogueTierOf(p.tier)];
 switch(perk.id){
  case 'brulure':if(!(target.hp>0))return null;target.bleed=Math.max(Number(target.bleed)||0,2);target.bleedDamage=Math.max(Number(target.bleedDamage)||0,Math.max(1,Math.round(actor.attack*v)));target.burn=true;return {text:'Brûlure : la cible brûle.'};
  case 'vampire':{const before=actor.hp;actor.hp=Math.min(actor.maxHp,actor.hp+Math.max(1,Math.round(damage*v)));const heal=actor.hp-before;return heal>0?{heal,text:'Vampirisme : +'+heal+' PV.'}:null;}
  case 'critique':{if(!(target.hp>0)||Math.random()>=v)return null;const extra=Math.min(target.hp,Math.max(1,Math.round(damage)));target.hp-=extra;return {extra,text:'Coup critique : +'+extra+' dégâts.'};}
  case 'gel':return target.hp>0&&Math.random()<v&&typeof applyStun==='function'&&applyStun(target)?{text:'Gel : la cible est étourdie.'}:null;
  case 'fracas':if(!(target.hp>0)||Math.random()>=v)return null;target.markTurns=Math.max(Number(target.markTurns)||0,2);return {text:'Fracas : la cible est marquée.'};}
 return null;}
function rogueNextFloor(run){run.floor=Math.min(ROGUE_MAX_FLOOR,run.floor+1);run.row=-1;run.node=null;run.room=null;}
function rogueFlee(b){const run=rogueState().run;if(!run||!b||b.mode!=='rogue'||b.result||!run.back)return false;
 for(const u of b.players||[])if(run.team.includes(u.cardId)&&Number.isFinite(u.hp))run.hp[u.cardId]=Math.max(0,Math.min(Math.round(u.hp),run.hp[u.cardId]??Infinity));
 run.row=run.back.row;run.node=run.back.node;run.room=run.back.room;run.back=null;
 if(rogueTeamCards(run).every(c=>rogueHpOf(run,c)<=0)){run.over='lost';rogueNoteBest(rogueState(),run);}return true;}
function completeRogueBattle(b,won){b.result=won?'won':'lost';const s=rogueState(),run=s.run;if(!run){b.log.push(won?'Victoire !':'Défaite.');return;}const type=run.room||'fight';run.back=null;run.nextAtk=0;
 for(const u of b.players)if(run.team.includes(u.cardId))run.hp[u.cardId]=Math.max(0,Math.round(u.hp));
 if(!won){run.over='lost';rogueNoteBest(s,run);b.rogueResult={won:false,cleared:run.cleared,ki:0};b.log.push('Ta Squad tombe dans le Labyrinthe. La run s’arrête ici.');return;}
 const m=rogueMods(run),gold=Math.round((type==='boss'?80:type==='elite'?45:22+Math.floor(rogueRng(run.seed+run.cleared)()*11))*(m.has('berry')?1.4:1));run.gold+=gold;run.cleared++;rogueNoteBest(s,run);
 if(type==='boss')run.bossNerf=0;
 if(m.has('ramen'))rogueHealAll(run,.15);if(run.regen)rogueHealAll(run,run.regen);
 let ki=rogueGiveKi(s,run,rogueKiFor(type,run.floor));
 run.sinceDraft=Math.min(3,(run.sinceDraft||0)+1);
 if(type==='elite'||type==='boss')run.pending={type:'relic',choices:rogueRelicChoices(run),boss:type==='boss'};
 else rogueMaybeDraft(run);
 if(type==='boss'&&(run.floor+1)%5===0)ki+=rogueGiveKi(s,run,ROGUE_KI.milestone);
 b.rogueResult={won:true,gold,type,cleared:run.cleared,ki,kiRun:run.kiRun};b.log.push('Victoire ! +'+gold+' or pour la run'+(ki?' et +'+ki+' ki':'')+'.');}
function rogueRoomDone(run){run.sinceDraft=Math.min(3,(run.sinceDraft||0)+1);rogueMaybeDraft(run);}
function rogueMaybeDraft(run){if(!run.pending&&!run.over&&(run.sinceDraft||0)>=3){run.pending={type:'draft',choices:rogueDraftChoices(run)};run.sinceDraft=0;}}
function rogueAfterRelic(run){const boss=run.pending?.boss;run.pending=null;if(boss)rogueNextFloor(run);rogueMaybeDraft(run);}
function rogueChooseRelic(id){const s=rogueState(),run=s.run;if(!run?.pending||run.pending.type!=='relic'||!run.pending.choices.includes(id))throw Error('Relique indisponible.');run.relics.push(id);rogueAfterRelic(run);return run;}
function rogueSkipRelic(){const run=rogueState().run;if(run?.pending?.type==='draft'){run.pending=null;return run;}if(!run?.pending||run.pending.type!=='relic')throw Error('Rien à passer.');rogueAfterRelic(run);return run;}
function rogueRest(){const s=rogueState(),run=s.run;if(!run?.pending||run.pending.type!=='rest')throw Error('Aucune salle de repos ouverte.');
 rogueHealAll(run,ROGUE_REST);run.pending=null;run.cleared++;rogueNoteBest(s,run);rogueRoomDone(run);return run;}
function rogueBuy(arg){const run=rogueState().run;const [i,slot]=rogueArgs(arg);const o=run?.pending?.type==='shop'?run.pending.offers?.[i]:null;if(!o||o.sold)throw Error('Offre indisponible.');if(run.gold<o.price)throw Error('Pas assez d’or.');
 if(o.kind==='relic'){if(!rogueRelic(o.id))throw Error('Offre indisponible.');run.relics.push(o.id);}
 else if(o.kind==='card')rogueRecruit(run,o.id,slot);
 else if(o.kind==='heal')rogueHealAll(run,.25);
 else{const dead=rogueTeamCards(run).find(c=>run.hp[c.id]===0);if(!dead)throw Error('Aucun allié K.O. à ranimer.');run.hp[dead.id]=Math.round(rogueMaxHp(run,dead)*.5);}
 run.gold-=o.price;o.sold=true;return run;}
function rogueLeaveShop(){const s=rogueState(),run=s.run;if(!run?.pending||run.pending.type!=='shop')throw Error('Aucun marchand ouvert.');run.pending=null;run.cleared++;rogueNoteBest(s,run);rogueRoomDone(run);return run;}
function rogueAbandon(){const s=rogueState(),run=s.run;if(!run)throw Error('Aucune run en cours.');if(state.story?.battle?.mode==='rogue'&&!state.story.battle.result)throw Error('Termine ou quitte le combat en cours.');if(run.over){s.run=null;return null;}run.over='lost';rogueNoteBest(s,run);return run;}
function rogueCommand(op,arg){switch(op){
 case 'new':return rogueNew(arg);case 'node':return rogueEnterNode(Number(arg));case 'relic':return rogueChooseRelic(String(arg));case 'skip':return rogueSkipRelic();
 case 'draft':return rogueDraft(arg);case 'lead':return rogueLead(arg);
 case 'rest':return rogueRest();case 'buy':return rogueBuy(arg);case 'leave':return rogueLeaveShop();case 'abandon':return rogueAbandon();
 default:throw Error('Action du Labyrinthe inconnue.');}}
function rogueLevel(){return ROGUE_LEVEL;}
/* rogue.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(()=>{
const T=s=>typeof yuroT==='function'?yuroT(s):s;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n||0).toLocaleString('fr-FR');
const online=()=>typeof cloudIsLive==='function'&&cloudIsLive()&&typeof authorityStart==='function';
let busy=false,board={top:null,me:null,at:0,error:''},swap=null,squadOpen=false; 

function send(op,arg){if(online()&&typeof authorityBackground==='function')authorityBackground({kind:'rogue',op,...(arg!==undefined?{arg}:{})});}
function act(op,arg){swap=null;try{rogueCommand(op,arg);}catch(e){notify(e.message);render();return false;}save();render();send(op,arg);return true;}
async function launch(i){if(busy)return;const run=rogueState().run;if(!run)return;busy=true;squadOpen=false;
 try{
  if(!online()){if(!startRogueBattle(i)){notify('Cette salle ne peut pas être lancée.');render();return;}save();resetStoryPlayback();storyMode='rogue';storySpeed=state.story.preferences.speed;storyAuto=state.story.preferences.auto;
   if(view==='combat'){storyEntering=!reducedMotion();storyAnimating=storyEntering;renderCombat();if(storyEntering)storyDelay(1100,finishStoryAnimation);else scheduleStoryAuto();}return;}
  
  const snap=JSON.stringify(state.rogue);if(!rogueBeginRoom(i)){notify('Cette salle ne peut pas être lancée.');render();return;}save();
  const ok=await authorityStart('rogue',i);if(!ok){state.rogue=JSON.parse(snap);save();render();}}
 finally{busy=false;}}
async function loadBoard(force=false){if(!online())return;if(!force&&Date.now()-board.at<60000)return;board.at=Date.now();
 try{const r=await fetch('/api/rogue/top',{credentials:'same-origin',cache:'no-store'});const d=await r.json();if(!r.ok)throw Error(d.error||'');board={...board,top:Array.isArray(d.top)?d.top:[],me:d.me||null,error:''};}
 catch{board={...board,top:board.top||[],error:'down'};}if(storyMode==='rogue'&&!(state.story.battle&&state.story.battle.mode==='rogue'))render();}

function rogueScenes(){const pool=[];for(const list of [typeof storyWorlds!=='undefined'?storyWorlds:[],typeof raidWorlds!=='undefined'?raidWorlds:[]])for(const w of list||[]){const url=w&&(w.background||w.image);if(typeof url==='string'&&/^(https:\/\/|\/|data:image\/)/.test(url)&&url.length<2000000)pool.push({url,name:w.title||w.series||''});}return pool;}
function sceneHash(...xs){let h=2166136261;for(const x of xs){h^=(x>>>0);h=Math.imul(h,16777619);h^=h>>>13;}return h>>>0;}
function rogueScene(run,salt){const pool=rogueScenes();return pool.length?pool[sceneHash(run.seed,run.luck||0,salt)%pool.length]:null;}
const cssUrl=u=>'url("'+String(u).replace(/["\\\n]/g,'')+'")';
const SVG=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ROOM_ICON={fight:SVG('<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"/><path d="m5 14 4 4"/><path d="m7 17-3 3"/><path d="m3 19 2 2"/>'),elite:SVG('<path d="m12.5 17-.5-1-.5 1h1z"/><path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="12" r="1"/>'),rest:SVG('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),shop:SVG('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>'),boss:SVG('<path d="M11.56 3.27a.5.5 0 0 1 .88 0l2.95 5.6a1 1 0 0 0 1.52.3l4.27-3.67a.5.5 0 0 1 .8.52l-2.83 10.25a1 1 0 0 1-.96.73H5.81a1 1 0 0 1-.96-.73L2.02 6.02a.5.5 0 0 1 .8-.52l4.27 3.67a1 1 0 0 0 1.52-.3z"/><path d="M5 21h14"/>'),start:SVG('<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.33 2q2 0 3.07-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.53"/>')};
const BOON_ICON={rage:SVG('<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>'),vigueur:SVG('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'),equilibre:SVG('<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>'),veteran:SVG('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>'),adrenaline:SVG('<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>'),soin:SVG('<circle cx="12" cy="12" r="10"/><path d="M12 7v10"/><path d="M7 12h10"/>'),gardien:SVG('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M9 12h6"/><path d="M12 9v6"/>'),reveil:SVG('<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.13a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.13 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.13a.5.5 0 0 1-.96 0z"/>'),fortune:SVG('<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/>')};
Object.assign(BOON_ICON,{souffle:SVG('<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>'),equipe:SVG('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>')});
const PERK_ICON={brulure:ROOM_ICON.rest,vampire:SVG('<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>'),critique:SVG('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),gel:SVG('<path d="M2 12h20"/><path d="M12 2v20"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/>'),fracas:SVG('<path d="m15 12-8.37 8.37a2.12 2.12 0 1 1-3-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/>')};
const tierColor=t=>(typeof rarityColors!=='undefined'&&rarityColors[ROGUE_TIERS[rogueTierOf(t)]])||'';
function perkChip(run,id){const p=run.perks?.[id],perk=p&&roguePerk(p.id);return perk?`<span class="rg-perk" style="--sr:${esc(tierColor(p.tier))}" title="${esc(roguePerkText(perk,p.tier))}">${PERK_ICON[perk.id]||''}${esc(perk.name)}</span>`:'';}
const RELIC_ICON=SVG('<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>');
const ROOM_HINT={fight:'+15 ki',elite:'+30 ki · relique',rest:'regagne des PV',shop:'dépense ton or',boss:'+80 ki · relique'};
const ROOM_HELP={fight:'Un combat classique.',elite:'Deux ennemis plus costauds. Gagne pour choisir une relique.',rest:'Pas de combat : ta Squad regagne une partie de ses PV.',shop:'Pas de combat : dépense l’or gagné en combat.',boss:'Le gardien de l’étage. Le battre ouvre l’étage suivant.'};
const rcol=c=>(typeof rarityColors!=='undefined'&&rarityColors[c.rarity])||'#e8433a';

function runStats(run){const m=rogueMods(run),cs=rogueTeamCards(run);return {atk:Math.round(m.atk*100),hp:Math.round(m.hp*100),lead:Math.round((run.leadBuff||0)*100),leadHp:Math.round((run.leadHp||0)*100),next:Math.round((run.nextAtk||0)*100),sup:Math.round((run.supportAtk||0)*100),regen:Math.round((run.regen||0)*100),cur:cs.reduce((t,c)=>t+rogueHpOf(run,c),0),max:cs.reduce((t,c)=>t+rogueMaxHp(run,c),0),ko:cs.filter(c=>rogueHpOf(run,c)<=0).length,gold:run.gold};}
function previewHTML(a,b){const L=[],pc=x=>(x>0?'+':'')+x+' %';
 if(a.atk!==b.atk)L.push(['ATK Squad',pc(a.atk),pc(b.atk)]);if(a.hp!==b.hp)L.push(['PV max Squad',pc(a.hp),pc(b.hp)]);if(a.lead!==b.lead)L.push(['ATK Leader',pc(a.lead),pc(b.lead)]);if(a.leadHp!==b.leadHp)L.push(['PV max Leader',pc(a.leadHp),pc(b.leadHp)]);
 if(a.next!==b.next)L.push(['Prochain combat',pc(a.next),pc(b.next)]);if(a.sup!==b.sup)L.push(['ATK hors Leader',pc(a.sup),pc(b.sup)]);if(a.regen!==b.regen)L.push(['Soin après victoire',a.regen+' %',b.regen+' %']);if(a.cur!==b.cur&&a.hp===b.hp&&a.leadHp===b.leadHp)L.push(['PV Squad',fmt(a.cur),fmt(b.cur)]);if(a.ko!==b.ko)L.push(['Alliés K.O.',a.ko,b.ko]);if(a.gold!==b.gold)L.push(['Or',fmt(a.gold),fmt(b.gold)]);
 return L.length?`<dl class="rg-prev">${L.map(([k,x,y])=>`<div><dt>${k}</dt><dd><s>${x}</s> → <b>${y}</b></dd></div>`).join('')}</dl>`:'<p class="rg-prev is-none">Aucun effet pour le moment.</p>';}
function previewOf(run,fn){try{const a=runStats(run),copy=JSON.parse(JSON.stringify(run));fn(copy);return previewHTML(a,runStats(copy));}catch{return '';}}

function choiceHTML({tone='gold',face,kind,name,text='',extra='',go,attrs='',disabled=false,noI18nName=false,sr=''}){
 return `<button type="button" class="rg-choice2 is-${tone}"${sr?` style="--sr:${esc(sr)}"`:''} ${attrs}${disabled?' disabled':''}><span class="rg-face">${face}</span><span class="rg-kind">${kind}</span><b${noI18nName?' data-no-i18n':''}>${esc(name)}</b>${text?`<p>${esc(text)}</p>`:''}${extra}<span class="rg-go">${go}</span></button>`;}
const cardFace=c=>`<img src="${esc(c.image)}" alt="" draggable="false" loading="lazy"><span class="rg-rar">${esc(c.rarity)}</span>`;
const iconFace=svg=>`<span class="rg-face-ico">${svg}</span>`;
function screenHTML(kicker,title,sub,items,footer=''){return `<section class="rg-screen"><header><small>${kicker}</small><h3>${title}</h3>${sub?`<p>${sub}</p>`:''}</header><div class="rg-choices">${items}</div>${footer?`<footer>${footer}</footer>`:''}</section>`;}

function swapHTML(run,c){const u=rogueUnit(c);
 return screenHTML('SQUAD COMPLÈTE',`Qui laisse sa place ?`,`<span class="rg-arrive"><img src="${esc(c.image)}" alt=""><b data-no-i18n>${esc(c.name)}</b> ⚔ ${fmt(u.attack)} · ♥ ${fmt(u.maxHp)}</span>`,
  rogueTeamCards(run).map((t,k)=>{const v=roguePlayers(run,'fight')[k]||rogueUnit(t);return choiceHTML({tone:'red',face:cardFace(t),kind:k===0?'Leader':'Squad',name:t.name,noI18nName:true,sr:rcol(t),extra:`<p class="rg-stat">⚔ ${fmt(v.attack)} · ♥ ${fmt(rogueHpOf(run,t))} / ${fmt(rogueMaxHp(run,t))}</p>`,go:'Remplacer',attrs:`data-rogue-slot="${k}"`});}).join(''),
  '<button type="button" class="rg-btn is-ghost" data-rogue-cancel>Annuler</button>');}
function perkTargetHTML(run,o){const p=roguePerk(o.id);return screenHTML('EFFET · '+esc(ROGUE_TIERS[rogueTierOf(o.tier)]),`Sur quelle carte ?`,`<b>${esc(p.name)}</b> — ${esc(roguePerkText(p,o.tier))} Une carte ne garde qu’un seul effet : le nouveau remplace l’ancien.`,
  rogueTeamCards(run).map((t,k)=>{const cur=perkChip(run,t.id);return choiceHTML({tone:'red',face:cardFace(t),kind:k===0?'Leader':'Squad',name:t.name,noI18nName:true,sr:rcol(t),extra:cur?`<p class="rg-stat">Actuel : ${cur}</p>`:'<p class="rg-stat">Aucun effet</p>',go:cur?'Remplacer l’effet':'Donner l’effet',attrs:`data-rogue-slot="${k}"`});}).join(''),'<button type="button" class="rg-btn is-ghost" data-rogue-cancel>Annuler</button>');}
function pendingHTML(run){const p=run.pending;if(!p)return '';
 if(swap?.perk){const o=p.choices?.[swap.i];if(o?.kind==='perk')return perkTargetHTML(run,o);swap=null;}
 if(swap){const o=swap.op==='draft'?p.choices?.[swap.i]:p.offers?.[swap.i],c=o&&o.kind==='card'?cardById(o.id):null;if(c)return swapHTML(run,c);swap=null;}
 if(p.type==='draft')return screenHTML('RÉCOMPENSE','Choisis une carte','Une recrue pour ta Squad, ou un buff jusqu’à la fin de la run.',p.choices.map((o,i)=>{
   if(o.kind==='card'){const c=cardById(o.id);if(!c)return '';const u=rogueUnit(c);return choiceHTML({tone:'gold',face:cardFace(c),kind:'Recrue',name:c.name,noI18nName:true,sr:rcol(c),extra:`<p class="rg-stat">⚔ ${fmt(u.attack)} · ♥ ${fmt(u.maxHp)}</p>`,go:'Recruter',attrs:`data-rogue-draft="${i}"`});}
   if(o.kind==='perk'){const p=roguePerk(o.id);if(!p)return '';const tier=ROGUE_TIERS[rogueTierOf(o.tier)];return choiceHTML({tone:'red',face:iconFace(PERK_ICON[p.id]||RELIC_ICON)+`<span class="rg-rar">${esc(tier)}</span>`,kind:'Effet · 1 carte',name:p.name,sr:tierColor(o.tier),text:roguePerkText(p,o.tier),go:'Choisir la carte',attrs:`data-rogue-draft="${i}" data-tier="${rogueTierOf(o.tier)}"`});}
   const b=rogueBoon(o.id);if(!b)return '';const tier=ROGUE_TIERS[rogueTierOf(o.tier)];return choiceHTML({tone:'green',face:iconFace(BOON_ICON[b.id]||RELIC_ICON)+`<span class="rg-rar">${esc(tier)}</span>`,kind:'Buff',name:b.name,sr:(typeof rarityColors!=='undefined'&&rarityColors[tier])||'',text:rogueBoonText(b,o.tier),extra:previewOf(run,r=>rogueApplyBoon(r,b.id,o.tier)),go:'Prendre',attrs:`data-rogue-draft="${i}" data-tier="${rogueTierOf(o.tier)}"`});}).join(''),
  '<button type="button" class="rg-btn is-ghost" data-rogue-skip>Passer</button>');
 if(p.type==='relic')return screenHTML(p.boss?'BOSS VAINCU':'ÉLITE VAINCUE','Choisis une relique','Une relique reste active jusqu’à la fin de la run.',p.choices.map(id=>{const r=rogueRelic(id);return r?choiceHTML({tone:'gold',face:iconFace(RELIC_ICON),kind:'Relique',name:r.name,text:r.text,go:'Prendre',attrs:`data-rogue-relic="${id}"`}):'';}).join(''),
  '<button type="button" class="rg-btn is-ghost" data-rogue-skip>Passer</button>');
 if(p.type==='rest')return screenHTML('SALLE DE REPOS','Un instant de calme','Ta Squad regagne une partie de ses PV. Les cartes K.O. restent K.O.',
  choiceHTML({tone:'green',face:iconFace(ROOM_ICON.rest),kind:'Repos',name:'Se reposer',text:`La Squad récupère ${Math.round(ROGUE_REST*100)} % de ses PV.`,extra:previewOf(run,r=>rogueHealAll(r,ROGUE_REST)),go:'Se reposer',attrs:'data-rogue-rest="heal"'}));
 if(p.type==='shop')return screenHTML('LE MARCHAND','Dépense ton or',`Tu as <b class="rg-gold">● ${fmt(run.gold)}</b>`,p.offers.map((o,i)=>{const off=o.sold||run.gold<o.price,go=o.sold?'Vendu':'● '+o.price,attrs=`data-rogue-buy="${i}"`;
   if(o.kind==='card'){const c=cardById(o.id);if(!c)return '';const u=rogueUnit(c);return choiceHTML({tone:'gold',face:cardFace(c),kind:'Recrue',name:c.name,noI18nName:true,sr:rcol(c),extra:`<p class="rg-stat">⚔ ${fmt(u.attack)} · ♥ ${fmt(u.maxHp)}</p>`,go,attrs,disabled:off});}
   if(o.kind==='relic'){const r=rogueRelic(o.id);return r?choiceHTML({tone:'gold',face:iconFace(RELIC_ICON),kind:'Relique',name:r.name,text:r.text,go,attrs,disabled:off}):'';}
   if(o.kind==='heal')return choiceHTML({tone:'green',face:iconFace(ROOM_ICON.rest),kind:'Soins',name:'Soins',text:'La Squad récupère 25 % de ses PV.',go,attrs,disabled:off});
   return choiceHTML({tone:'green',face:iconFace(BOON_ICON.reveil),kind:'Soins',name:'Résurrection',text:'Un allié K.O. revient avec 50 % de ses PV.',go,attrs,disabled:off});}).join(''),
  '<button type="button" class="rg-btn is-ghost" data-rogue-leave>Quitter le marchand →</button>');
 return '';}




function trailOf(run){const key='yuro-rogue-trail',id=`${run.seed}:${run.luck||0}:${run.floor}`;let t={};try{t=JSON.parse(localStorage.getItem(key)||'{}');}catch{}
 if(t.id!==id)t={id,p:{}};if(run.row>=0&&Number.isSafeInteger(run.node))t.p[run.row]=run.node;try{localStorage.setItem(key,JSON.stringify(t));}catch{}return t.p;}
function mapHTML(run){const rows=rogueMap(run),can=new Set(run.over||run.pending?[]:rogueReachable(run)),last=rows.length-1;const trail=trailOf(run);
 const node=(n,row,i)=>{const here=row===run.row&&i===run.node,open=row===run.row+1&&can.has(i),boss=row===last;
  const walked=row<run.row&&trail[row]===i,sc=rogueScene(run,1000+run.floor*97+row*13+i),label=boss?'Boss':ROGUE_ROOMS[n.t].name;
  const cls=`rg-node lb-node is-${boss?'boss':n.t}${walked||here?' is-lit':''}${here?' is-here':''}${open?' is-open':''}${row<=run.row&&!here&&!walked?' is-past':''}${row>run.row+1?' is-far':''}`;
  return `<button type="button" class="${cls}" ${open?`data-rogue-node="${i}" data-rogue-type="${n.t}"`:here||row<=run.row?'disabled':'aria-disabled="true" data-rogue-locked'} data-row="${row}" data-i="${i}" aria-label="Salle ${row+1} · ${label}${open?' · jouable':''}">
   <span class="lb-ring" aria-hidden="true"><i></i>${ROOM_ICON[boss?'boss':n.t]}</span>
   <span class="lb-tag"><small>${run.floor+1}-${row+1}</small><b>${label}</b>${open?`<em>▶ ${ROOM_HINT[boss?'boss':n.t]}</em>`:walked||here?'<em class="is-ok">✓</em>':''}</span>
   <span class="lb-peek" aria-hidden="true">${sc?`<img src="${esc(sc.url)}" alt="" loading="lazy" draggable="false" onerror="this.classList.add('is-broken')">`:''}<span class="lb-peek-k">${ROGUE_ROOMS[boss?'boss':n.t].k}</span><span class="lb-peek-c"><small>${esc(sc?.name||'')}</small><b>${label}</b><span>${esc(ROOM_HELP[boss?'boss':n.t])}</span><u>${ROOM_HINT[boss?'boss':n.t]}</u></span></span></button>`;};
 const start=`<div class="rg-row lb-col is-start"><button type="button" class="rg-node lb-node is-start is-lit${run.row<0?' is-here':''}" disabled data-row="-1" data-i="0"><span class="lb-ring" aria-hidden="true"><i></i>${ROOM_ICON.start}</span><span class="lb-tag"><small>${run.floor+1}-0</small><b>Départ</b></span></button></div>`;
 const toBoss=run.row+1===last;
 return `<p class="rg-hint"><span class="rg-hint-dot" aria-hidden="true"></span>${toBoss?'Le boss t’attend. Tes PV ne remontent pas : vérifie ta Squad avant d’y aller.':'Choisis une salle qui pulse. Tu ne peux aller que vers les salles reliées à ta position. Survole une salle pour voir son décor.'}</p>
  <div class="rg-map lb-map" data-floor="${run.floor}"><svg class="rg-links" aria-hidden="true"></svg>${start}${rows.map((nodes,row)=>`<div class="rg-row lb-col${row===run.row+1?' is-next':''}${row===last?' is-boss':''}">${nodes.map((n,i)=>node(n,row,i)).join('')}</div>`).join('')}</div>`;}

function drawLinks(){const map=document.querySelector('.rg-map'),svg=map?.querySelector('.rg-links'),run=rogueState().run;if(!map||!svg||!run)return;const box=map.getBoundingClientRect();const rows=rogueMap(run);let d='',lit='',open='';
 const ring=el=>{const r=(el.querySelector('.lb-ring')||el).getBoundingClientRect();return {x:r.left+r.width/2-box.left,y:r.top+r.height/2-box.top,r:r.width/2};};
 const links=[[-1,0,rows[0].map((_,j)=>j)],...rows.flatMap((nodes,row)=>nodes.map((n,i)=>[row,i,n.to]))];
 const on=(row,i)=>{const el=map.querySelector(`.rg-node[data-row="${row}"][data-i="${i}"]`);return el&&el.classList.contains('is-lit');};
 for(const [row,i,to] of links){const a=map.querySelector(`.rg-node[data-row="${row}"][data-i="${i}"]`);if(!a)continue;const A=ring(a);for(const j of to){const b=map.querySelector(`.rg-node[data-row="${row+1}"][data-i="${j}"]`);if(!b)continue;const B=ring(b);
  const mx=Math.round((A.x+B.x)/2+(j-i)*6),seg=`M${A.x+A.r} ${A.y} H${mx} V${B.y} H${B.x-B.r} `;
  if(on(row,i)&&on(row+1,j))lit+=seg;else if(on(row,i)&&b.classList.contains('is-open')&&(row<0||row===run.row))open+=seg;else d+=seg;}}
 svg.setAttribute('width',box.width);svg.setAttribute('height',box.height);svg.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);
 svg.innerHTML=`<path d="${d}" class="rg-link"/><path d="${lit}" class="rg-link is-done"/><path d="${open}" class="rg-link is-glow"/><path d="${open}" class="rg-link is-hot"/>`;}

function squadButtonHTML(run){return `<button type="button" class="rg-squadbtn${squadOpen?' is-on':''}" data-rogue-squad aria-expanded="${squadOpen}"><span class="rg-squadbtn-faces">${rogueTeamCards(run).map(c=>{const p=Math.round(rogueHpOf(run,c)/rogueMaxHp(run,c)*100);return `<span class="${p<=0?'is-ko':''}" style="--p:${p}%"><img src="${esc(c.image)}" alt=""></span>`;}).join('')}</span><b>Squad</b></button>`;}
function drawerHTML(run){const players=roguePlayers(run,'fight'),m=rogueMods(run),p=x=>Math.round(x*100);
 const buffs=[m.atk?`ATK Squad +${p(m.atk)} %`:'',m.hp?`PV max Squad ${m.hp>0?'+':''}${p(m.hp)} %`:'',run.leadBuff?`ATK Leader +${p(run.leadBuff)} %`:'',run.leadHp?`PV max Leader +${p(run.leadHp)} %`:'',run.nextAtk?`Prochain combat +${p(run.nextAtk)} %`:'',run.supportAtk?`ATK hors Leader +${p(run.supportAtk)} %`:'',run.regen?`Soin après victoire ${p(run.regen)} %`:''].filter(Boolean);
 return `<div class="rg-drawer-back" data-rogue-squad-close></div><aside class="rg-drawer" aria-label="Ta Squad"><header><h3>Ta Squad</h3><button type="button" class="rg-x" data-rogue-squad-close aria-label="Fermer">×</button></header>
  <ul class="rg-dsquad">${rogueTeamCards(run).map((c,i)=>{const max=rogueMaxHp(run,c),cur=rogueHpOf(run,c),u=players[i]||rogueUnit(c);return `<li class="${cur<=0?'is-ko':''}${i===0?' is-lead':''}" style="--sr:${esc(rcol(c))}"><span class="rg-dface"><img src="${esc(c.image)}" alt=""><span class="rg-rar">${esc(c.rarity)}</span>${cur<=0?'<em>K.O.</em>':''}</span><div><b data-no-i18n>${esc(c.name)}</b><span class="rg-hp"><i style="--p:${Math.round(cur/max*100)}%"></i></span><small>♥ ${fmt(cur)} / ${fmt(max)} · ⚔ ${fmt(u.attack)}</small>${perkChip(run,c.id)}${i===0?'<em class="rg-leadtag">★ Leader</em>':run.over?'':`<button type="button" class="rg-btn is-ghost is-small" data-rogue-lead="${i}">★ Passer Leader</button>`}</div></li>`;}).join('')}</ul>
  <section><h4>Buffs</h4>${buffs.length?`<ul class="rg-tags">${buffs.map(x=>`<li>${x}</li>`).join('')}</ul>`:'<p class="rg-muted">Une récompense toutes les 3 salles : recrue ou buff.</p>'}</section>
  <section><h4>Reliques</h4>${run.relics.length?`<ul class="rg-relics2">${run.relics.map(id=>{const r=rogueRelic(id);return r?`<li><b>${esc(r.name)}</b><small>${esc(r.text)}</small></li>`:''}).join('')}</ul>`:'<p class="rg-muted">Bats une élite ou un boss pour en gagner.</p>'}</section></aside>`;}

function boardHTML(s){
 const head=`<header><span lang="ja" aria-hidden="true">番</span><div><small>LABYRINTHE DE LA SEMAINE · ${esc(s.week.id)}</small><h3>Classement</h3></div><b class="rg-mine">${fmt(s.week.best)}<small>ton record</small></b></header>`;
 if(!online())return `<section class="rg-panel rg-board">${head}<p class="rg-muted">Le classement de la semaine s’affiche sur le site en ligne.</p><p class="rg-note">Même labyrinthe pour tout le monde jusqu’à lundi. Le classement compte les salles franchies dans une run.</p></section>`;
 if(board.top===null)loadBoard();
 const rows=(board.top||[]).map((p,i)=>`<li class="${p.me?'is-me':''}"><em>${i+1}</em><span class="rg-av">${p.avatar?`<img src="${esc(p.avatar)}" alt="" loading="lazy">`:''}<i>${esc(String(p.name||'?').slice(0,1).toUpperCase())}</i></span><b data-no-i18n>${esc(p.name||'Joueur')}</b><strong>${fmt(p.best)}</strong></li>`).join('');
 return `<section class="rg-panel rg-board">${head}
  ${board.error==='down'&&!rows?'<p class="rg-muted">Le classement ne répond pas pour le moment.</p>':rows?`<ol class="rg-top">${rows}</ol>`:board.top===null?'<p class="rg-muted">Chargement du classement…</p>':'<p class="rg-muted">Personne n’a encore exploré le Labyrinthe cette semaine : à toi d’ouvrir le classement.</p>'}
  <p class="rg-note">Même labyrinthe pour tout le monde jusqu’à lundi. Le classement compte les salles franchies dans une run.</p></section>`;}
function lobbyHTML(s){const busyElsewhere=state.story.battle&&!state.story.battle.result&&state.story.battle.mode!=='rogue';
 return `<section class="rg-lobby"><div class="rg-lobby-main"><small>ROGUE-LITE · LABYRINTHE DE LA SEMAINE</small><h2>Le Labyrinthe</h2>
  <p>Tu pars de zéro avec 3 cartes Communes tirées au hasard. Toutes les 3 salles, choisis une recrue ou un buff. Les étages ne s’arrêtent jamais : un boss à chaque étage, des ennemis de plus en plus forts, et les PV ne remontent pas entre les combats.</p>
  <ul class="rg-facts"><li><b>∞</b><span>étages</span></li><li><b>${fmt(ROGUE_KI.fight)}+</b><span>ki par salle</span></li><li><b>${fmt(s.best)}</b><span>record</span></li></ul>
  <button type="button" class="rg-btn is-big" data-rogue-new ${busyElsewhere?'disabled':''}>${busyElsewhere?'Combat en cours ailleurs':'Entrer dans le Labyrinthe →'}</button></div>${boardHTML(s)}</section>`;}
function overHTML(s,run){const record=run.cleared>0&&run.cleared>=s.best,team=rogueTeamCards(run);
 return `<section class="rg-over"><span class="rg-over-ico">${ROOM_ICON.elite}</span><small>FIN DE LA RUN</small><h3>Ta Squad est tombée</h3>
  <p>${record?'<b class="rg-gold">Nouveau record !</b> ':''}Tu as atteint l’étage <b>${run.floor+1}</b>.</p>
  <ul class="rg-over-stats"><li><b>${fmt(run.floor+1)}</b><span>étage atteint</span></li><li><b>${fmt(run.cleared)}</b><span>salles franchies</span></li><li><b class="rg-gold">+${fmt(run.kiRun)}</b><span>ki gagnés</span></li><li><b>${fmt(s.best)}</b><span>meilleure run</span></li></ul>
  <ul class="rg-over-team">${team.map(c=>`<li><img src="${esc(c.image)}" alt=""><span data-no-i18n>${esc(c.name)}</span></li>`).join('')}</ul>
  <div class="rg-over-actions"><button type="button" class="rg-btn is-big" data-rogue-new>Nouvelle run →</button><button type="button" class="rg-btn is-ghost is-big" data-rogue-exit>Retour aux modes</button></div></section>${boardHTML(s)}`;}
function render(){if(typeof view!=='undefined'&&view!=='combat')return;if(storyMode!=='rogue')return;const s=rogueState(),run=s.run;
 const nav=typeof infinityNavHTML==='function'?infinityNavHTML():'';let body;
 if(!run){squadOpen=false;body=lobbyHTML(s);}
 else{const over=run.over,rows=rogueMap(run),sc=rogueScene(run,run.floor*7+1),left=Math.max(0,3-(run.sinceDraft||0));
  body=`<section class="rg-run"${sc?` style="--rg-scene:${esc(cssUrl(sc.url))}"`:''}>
   <header class="rg-bar"><button type="button" class="rg-exit" data-rogue-exit aria-label="Revenir aux modes de combat">←</button>
    <div class="rg-bar-id"><small>LE LABYRINTHE${sc?.name?` · <span data-no-i18n>${esc(sc.name)}</span>`:''}</small><b>${over?'Fin de la run':`Étage ${run.floor+1}`}</b></div>
    ${over?'':`<ol class="rg-progress" aria-label="Progression dans l’étage">${rows.map((_,r)=>`<li class="${r<=run.row?'is-done':r===run.row+1?'is-next':''}${r===rows.length-1?' is-boss':''}"></li>`).join('')}</ol>`}
    <ul class="rg-bar-stats"><li><b class="rg-gold">● ${fmt(run.gold)}</b><span>or</span></li><li><b>+${fmt(run.kiRun)}</b><span>ki</span></li>${over?'':`<li title="Une récompense toutes les 3 salles"><b>${left}</b><span>${left>1?'salles avant récompense':'salle avant récompense'}</span></li>`}</ul>
    ${squadButtonHTML(run)}${over?'':'<button type="button" class="rg-btn is-ghost rg-abandon" data-rogue-abandon>Abandonner</button>'}</header>
   <div class="rg-center">${over?overHTML(s,run):pendingHTML(run)||mapHTML(run)}</div></section>${squadOpen?drawerHTML(run):''}`;}
 $('viewRoot').innerHTML=`<section class="combat-page rogue-page">${nav}<section class="rg">${body}</section></section>`;
 requestAnimationFrame(drawLinks);}

function endHTML(b){const r=b.rogueResult||{},won=b.result==='won',run=rogueState().run,type=r.type||run?.room||'fight',sc=run?rogueScene(run,1000+run.floor*97+Math.max(0,run.row)*13+(run.node||0)):null;
 const team=b.players.map(u=>{const c=cardById(u.cardId);return c?`<li class="${u.hp>0?'':'is-ko'}"><img src="${esc(c.image)}" alt="" draggable="false"><span data-no-i18n>${esc(c.name)}</span></li>`:'';}).join('');
 const title=won?(type==='boss'?'Boss vaincu':type==='elite'?'Élite vaincue':'Salle franchie'):'Run terminée';
 return `<section class="rg-endscreen ${won?'won':'lost'}" role="dialog" aria-modal="true" aria-labelledby="storyResultTitle"${sc?` style="--rg-end:${esc(cssUrl(sc.url))}"`:''}><div class="rg-endpanel"><button type="button" class="rg-end-close" data-story-map aria-label="Revenir au Labyrinthe">×</button>
  <span class="rg-end-ico is-${won?type:'lost'}">${won?(ROOM_ICON[type]||ROOM_ICON.fight):ROOM_ICON.elite}</span>
  <small class="rg-end-kicker">LE LABYRINTHE · ÉTAGE ${(run?.floor||0)+1}</small><h2 id="storyResultTitle" tabindex="-1">${title}</h2>
  <p>${won?(type==='boss'?'Le gardien de l’étage est tombé.':type==='elite'?'L’élite est vaincue : une relique t’attend.':'La salle est franchie.'):'Ta Squad est tombée. Retente ta chance avec une nouvelle run.'}</p>
  ${won?`<ul class="rg-end-gains"><li><b>+${fmt(r.ki)}</b><span>ki</span></li><li><b class="rg-gold">+${fmt(r.gold)}</b><span>or</span></li><li><b>${fmt(r.cleared||run?.cleared||0)}</b><span>salles</span></li></ul>`:''}
  <ul class="rg-end-team">${team}</ul>
  <button type="button" class="rg-btn is-big" data-story-map>${won?'Continuer →':'Voir le bilan'}</button></div></section>`;}

function armed(b,label){if(b.dataset.armed==='1')return true;b.dataset.armed='1';b.dataset.label=b.textContent;b.textContent=T(label);b.classList.add('is-armed');setTimeout(()=>{if(b.isConnected&&b.dataset.armed==='1'){b.dataset.armed='';b.textContent=b.dataset.label;b.classList.remove('is-armed');}},4000);return false;}

globalThis.rogueEndHTML=endHTML;globalThis.renderRogue=render;
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-rogue-new],[data-rogue-node],[data-rogue-relic],[data-rogue-skip],[data-rogue-rest],[data-rogue-buy],[data-rogue-leave],[data-rogue-abandon],[data-rogue-draft],[data-rogue-slot],[data-rogue-cancel],[data-rogue-lead],[data-rogue-locked],[data-rogue-exit],[data-rogue-squad],[data-rogue-squad-close]');if(!b||b.disabled)return;
 if(b.hasAttribute('data-rogue-locked')){notify(T('Salle pas encore accessible : clique sur une salle marquée ▶, reliée à ta position.'));return;}
 if(b.hasAttribute('data-rogue-squad')){squadOpen=!squadOpen;render();return;}
 if(b.hasAttribute('data-rogue-squad-close')){squadOpen=false;render();return;}
 if(b.hasAttribute('data-rogue-exit')){squadOpen=false;const home=document.querySelector('[data-cv-home-menu]');if(home)home.click();else{storyMode='home';renderCombat();}return;}
 if(b.hasAttribute('data-rogue-new')){const run=rogueState().run;if(run&&!run.over){if(!armed(b,'Clique encore pour abandonner'))return;try{rogueCommand('abandon');send('abandon');}catch{}}act('new',Math.floor(Math.random()*4294967296));}
 else if(b.dataset.rogueNode!==undefined){const i=Number(b.dataset.rogueNode),t=b.dataset.rogueType;if(['rest','shop'].includes(t))act('node',i);else launch(i);}
 else if(b.dataset.rogueRelic)act('relic',b.dataset.rogueRelic);
 else if(b.hasAttribute('data-rogue-skip'))act('skip');
 else if(b.dataset.rogueRest)act('rest');
 else if(b.dataset.rogueDraft!==undefined||b.dataset.rogueBuy!==undefined){const op=b.dataset.rogueDraft!==undefined?'draft':'buy',i=Number(op==='draft'?b.dataset.rogueDraft:b.dataset.rogueBuy),run=rogueState().run,o=op==='draft'?run?.pending?.choices?.[i]:run?.pending?.offers?.[i];
  if(o?.kind==='card'&&rogueTeamCards(run).length>=ROGUE_TEAM){swap={op,i};render();return;}if(o?.kind==='perk'){swap={op,i,perk:true};render();return;}act(op,String(i));}
 else if(b.dataset.rogueSlot!==undefined){if(!swap)return;const {op,i}=swap;act(op,i+':'+Number(b.dataset.rogueSlot));}
 else if(b.hasAttribute('data-rogue-cancel')){swap=null;render();}
 else if(b.dataset.rogueLead!==undefined)act('lead',Number(b.dataset.rogueLead));
 else if(b.hasAttribute('data-rogue-leave'))act('leave');
 else if(b.hasAttribute('data-rogue-abandon')){if(armed(b,'Confirmer l’abandon ?')){squadOpen=false;act('abandon');}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&squadOpen){squadOpen=false;render();}});

function paintArena(){const a=document.querySelector('.story-arena[data-battle-mode="rogue"]');if(!a||a.dataset.rgScene)return;const run=rogueState().run;if(!run)return;const sc=rogueScene(run,1000+run.floor*97+Math.max(0,run.row)*13+(run.node||0));if(!sc)return;a.dataset.rgScene='1';a.style.setProperty('--rg-arena',cssUrl(sc.url));}
{const root=document.getElementById('viewRoot');if(root)new MutationObserver(()=>{if(state.story?.battle?.mode==='rogue')paintArena();}).observe(root,{childList:true,subtree:true});}
let resizeT=0;addEventListener('resize',()=>{clearTimeout(resizeT);resizeT=setTimeout(()=>{if(document.querySelector('.rg-map'))drawLinks();},120);});

globalThis.rogueAvailable=()=>true;
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"rogue.js");}
/* combat-arena.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=n=>Number(n||0).toLocaleString('fr-FR');
 const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='off';

 
 let wiping=false;
 function yuroWipe(k,label,next){
  if(wiping)return;if(reduce()){next();return;}wiping=true;
  let el=document.getElementById('gxWipe');
  if(!el){el=document.createElement('div');el.id='gxWipe';el.className='gx-wipe';el.setAttribute('aria-hidden','true');el.innerHTML='<i class="gx-wipe-a"></i><i class="gx-wipe-b"></i><i class="gx-wipe-s"></i><span class="gx-wipe-k"></span><b class="gx-wipe-n"></b>';document.body.appendChild(el);}
  el.querySelector('.gx-wipe-k').textContent=k||'結';el.querySelector('.gx-wipe-n').textContent=label||'';
  

  const a=el.querySelector('.gx-wipe-a');let started=false,done=false;
  const go=()=>{if(started)return;started=true;setTimeout(()=>{try{next();}catch(e){console.warn('[combat-arena]',e);}},270);setTimeout(end,780);}; 
  const end=()=>{if(done)return;done=true;a.removeEventListener('animationstart',go);el.classList.remove('run');wiping=false;};
  a.addEventListener('animationstart',go,{once:true});
  el.classList.remove('run');void el.offsetWidth;el.classList.add('run');
  setTimeout(go,450);
 }
 globalThis.yuroWipe=yuroWipe;

 
 const MODES={
  story:{k:'物',name:'Story',sub:'Mondes & actes'},
  raid:{k:'襲',name:'Raid',sub:'Boss renforcés'},
  infinity:{k:'塔',name:'La Tour',sub:'Château de l’infini'},
  farm:{k:'時',name:'Salle du temps',sub:'Combats rapides'},
  rogue:{k:'迷',name:'Le Labyrinthe',sub:'Rogue-lite · étages sans fin'},
  abyss:{k:'淵',name:'L’Abysse',sub:'Défi · très difficile'},
  ranked:{k:'位',name:'Ranked',sub:'Duel classé en direct'},
  duels:{k:'決',name:'Non classé',sub:'Duel sans Elo en direct'}};
 const TIERS=['Commun','Rare','Épique','Légendaire','Mythique','Secret','Exclusive','Transcendant'];
 const art=c=>{try{return typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image;}catch{return c?.image;}};
 const owned=()=>cards.filter(c=>state.qty&&state.qty[c.id]>0).sort((a,b)=>TIERS.indexOf(b.rarity)-TIERS.indexOf(a.rarity)||a.id-b.id);
 function seriesCard(series){if(!series)return null;const list=cards.filter(c=>c.series===series&&c.image).sort((a,b)=>TIERS.indexOf(b.rarity)-TIERS.indexOf(a.rarity));return list[0]||null;}
 function foeCard(level){const f=level&&(level.enemies||level.foes);const id=Array.isArray(f)?(f[0]?.cardId??f[0]):null;return id!=null&&typeof cardById==='function'?cardById(Number(id)):null;}
 function data(){
  const I=globalThis.combatV3Info,s=I.storyInfo(),r=I.raidInfo(),tw=I.towerInfo(),rk=I.rankedInfo(),du=I.duelInfo(),fa=I.farmInfo(),f=I.fighting(),t=I.team(),x=I.rec(t),top=owned();
  const live=m=>f===m||(m==='story'&&f==='event');
  const pity=(()=>{try{return FARM_RATES.pity+1;}catch{return 0;}})(),urNext=tw?[50,100,200].find(n=>n>tw.best):null;
   
  const rg=(()=>{try{const st=rogueState();return {run:st.run&&!st.run.over?st.run:null,best:st.best,week:st.week?.id||''};}catch{return null;}})();
   
  const bgs=(()=>{try{return [...(storyWorlds||[]),...(raidWorlds||[])].map(w=>w.background).filter(Boolean);}catch{return [];}})();
  const rgImg=bgs.length?bgs[(Number(String(rg?.week||'').replace(/\D/g,''))||7)%bgs.length]:'assets/infinity-room-background.webp';
  const rkImg=(()=>{try{const list=rankedBackgroundChoices(),id=rankedBackgroundId();return (list.find(c=>c.id===id)||list[0])?.image||'';}catch{return '';}})();
   
  const lastW=(get,key)=>{try{const [levels,worlds]=get();return worlds.find(w=>w.id===levels[levels.length-1]?.[key]);}catch{return null;}};
  const sW=s.world||lastW(()=>[storyLevels,storyWorlds],'worldId'),rW=r.world||lastW(()=>[raidLevels,raidWorlds],'raidWorld');
  const sImg=foeCard(s.next)||seriesCard(sW?.series)||top[0],rImg=foeCard(r.next)||seriesCard(rW?.series)||top[1];
  return {f,t,x,list:[
   {id:'story',img:sW?.background||(sImg&&art(sImg)),st:s.next?`Monde ${s.worldNo} · ${esc(s.world?.title||'')} · acte ${s.next.act}`:'Story terminée',bar:s.total?[s.done,s.total,'actes']:null,gain:s.firstKi?`+${fmt(s.firstKi)} ki`:'Objets d’évolution',gs:s.firstKi?'à la première victoire':'à chaque victoire',badge:live('story')?'En cours':''},
   {id:'raid',img:rW?.background||(rImg&&art(rImg)),st:r.next?`Boss : ${esc(r.next.title||'')}`:r.left?`${r.left} raids à gagner`:'Tous les raids gagnés',bar:r.total?[r.done,r.total,'raids']:null,gain:'+300 ki',gs:'par premier raid gagné',badge:live('raid')?'En cours':''},
   {id:'infinity',img:'assets/tour/escalier.webp',st:tw?`Chambre ${fmt(tw.best+1)}${tw.rank?' · #'+fmt(tw.rank):''}`:'Gravis les chambres',bar:urNext&&tw?[tw.best,urNext,'chambres']:null,gain:'Cartes UR',gs:urNext?`chambre ${urNext}`:'chambres 50, 100, 200',badge:live('infinity')?'En cours':''},
   {id:'farm',img:'assets/salle-du-temps.webp',st:fa?`${fmt(fa.wins)} victoire${fa.wins>1?'s':''}`:'Prêt à enchaîner',bar:fa&&pity?[pity-fa.left,pity,'vers le booster']:null,gain:'Booster garanti',gs:fa?`dans ${fa.left} victoire${fa.left>1?'s':''}`:'régulièrement',badge:live('farm')?'En cours':typeof farmWeatherBoost==='function'&&farmWeatherBoost()?'Boostée ×'+(typeof WX_KINDS!=='undefined'?WX_KINDS.temps.ki:3):fa&&fa.left<=3?'Booster proche':'', boost:typeof farmWeatherBoost==='function'&&farmWeatherBoost()},
   {id:'rogue',img:rgImg,st:rg?.run?`Étage ${fmt(rg.run.floor+1)} · ${fmt(rg.run.cleared)} salles`:'Départ de zéro · 3 Communes',bar:null,gain:'Ki',gs:'selon jusqu’où va ta run',badge:live('rogue')?'En cours':rg?.run?'Run en cours':(rg&&rg.best?`Record : ${fmt(rg.best)} salles`:'Nouveau')},
    
   {id:'abyss',img:'assets/combat-bg/common-ruin-inside.webp',st:'3 boss complets, avec phases',bar:null,gain:'Récompenses',gs:'bientôt dévoilées',badge:'Nouveau'},
   {id:'ranked',img:rkImg||(top[0]&&art(top[0])),st:rk?`${esc(rk.r.label)} · ${fmt(rk.p.elo)} Elo`:'Affronte de vrais joueurs',bar:rk&&rk.r.next?[rk.p.elo-rk.r.floor,rk.r.next-rk.r.floor,'Elo']:null,gain:'+20 Elo',gs:'par victoire',badge:live('ranked')?'En cours':''},
   {id:'duels',img:(top[1]||top[0])&&art(top[1]||top[0]),st:du.searching?'Recherche d’un adversaire…':du.unranked?'Combat en cours':'Affronte un joueur au hasard',bar:null,gain:'Pour l’honneur',gs:'ni Elo ni ki en jeu',badge:du.searching?'Recherche':du.unranked?'En cours':'Nouveau'}]};
 }
 function panel(m,i,hot){const d=MODES[m.id],pct=m.bar?Math.max(0,Math.min(100,Math.round(m.bar[0]/Math.max(1,m.bar[1])*100))):null;
  return `<button type="button" class="ca-p ca-${m.id}${hot?' is-hot':''}${m.boost?' is-wx':''}" data-ca-mode="${m.id}" style="--i:${i}" aria-label="${esc(d.name)} : ${esc(m.st.replace(/<[^>]+>/g,''))}">
   <span class="ca-art" aria-hidden="true">${m.img?`<img src="${esc(m.img)}" alt="" loading="lazy" draggable="false">`:''}</span><i class="ca-edge" aria-hidden="true"></i>
   <span class="ca-k" aria-hidden="true" lang="ja">${d.k}</span>${m.badge?`<em class="ca-badge">${esc(m.badge)}</em>`:''}
   <span class="ca-body"><small class="ca-sub">${esc(d.sub)}</small><b class="ca-name">${esc(d.name)}</b><span class="ca-st">${m.st}</span>
    ${pct!==null?`<span class="ca-bar" role="img" aria-label="${m.bar[0]} sur ${m.bar[1]} ${m.bar[2]}"><i style="--p:${pct}%"></i><small>${fmt(m.bar[0])}/${fmt(m.bar[1])} ${m.bar[2]}</small></span>`:''}
    <span class="ca-gain"><small>Tu gagnes</small><b>${m.gain}</b><small>${m.gs}</small></span>${m.boost?`<span class="ca-wx"><b>×${typeof WX_KINDS!=='undefined'?WX_KINDS.temps.ki:3}</b><span>ki et boosters</span><i data-wx-left>--:--</i></span>`:''}</span>
   <span class="ca-go" aria-hidden="true">Jouer ›</span></button>`;}
 function html(){
  const {list,t,x,f}=data(),I=globalThis.combatV3Info,power=t.map(I.unitOf).reduce((s,u)=>s+(u.attack||0),0);
  const solo=list.slice(0,4),stack=list.slice(4,6),pvp=list.slice(6);
  const faces=[0,1,2].map(i=>{const c=t[i];return c?`<span class="ca-face"><img src="${esc(art(c))}" alt="" loading="lazy" draggable="false"></span>`:'<span class="ca-face is-free" aria-hidden="true">＋</span>';}).join('');
  const resume=f?`<button type="button" class="ca-resume" data-ca-mode="${f==='event'?'story':f}"><span lang="ja" aria-hidden="true">続</span>Reprendre ton combat<small>Un combat est en cours</small></button>`:'';
  return `<section class="ca" aria-labelledby="caTitle">
   <div class="ca-bg" aria-hidden="true"><i></i></div><span class="ca-kanji" aria-hidden="true" lang="ja">戦</span>
   <header class="ca-head"><div class="ca-title"><small>Choisis ton terrain</small><h1 id="caTitle">Combat</h1></div>${resume}
    <div class="ca-team"><div class="ca-faces">${faces}</div><div class="ca-team-id"><small>Ta Squad</small><b>${t.length?`${fmt(power)} de puissance`:'Équipe vide'}</b></div><button type="button" class="ca-btn" data-combat-mode="squad">${t.length===3?'Modifier':'Compléter'} la Squad</button></div></header>
   <div class="ca-grid">
    <p class="ca-fam ca-fam-solo" style="grid-column:1/6"><span lang="ja" aria-hidden="true">独</span>Solo<small>contre l’ordinateur</small></p><p class="ca-fam ca-fam-pvp" style="grid-column:6/7"><span lang="ja" aria-hidden="true">対</span>Contre des joueurs</p>
    ${solo.map((m,i)=>panel(m,i,x.mode===m.id)).join('')}<div class="ca-pvp ca-stack">${stack.map((m,i)=>panel(m,i+4,x.mode===m.id)).join('')}</div><div class="ca-pvp">${pvp.map((m,i)=>panel(m,i+6,false)).join('')}</div>
   </div></section>`;
 }
 function render(){const root=document.getElementById('viewRoot');if(!root)return;root.innerHTML=html();document.documentElement.dataset.section='combat';document.documentElement.classList.add('ca-on');}

 
 function boot(){
  if(typeof renderCombat!=='function'||!globalThis.combatV3Info)return;
  const prev=renderCombat;
  renderCombat=function(){document.documentElement.classList.remove('ca-on');
   if(storyMode==='home'&&!globalThis.combatV3Info.fighting()){try{render();return;}catch(e){console.warn('[combat-arena]',e);}}
   return prev.apply(this,arguments);};
  const prevRV=typeof renderView==='function'?renderView:null;
  if(prevRV)renderView=function(...a){if(typeof view!=='undefined'&&view!=='combat'&&document.documentElement.classList.contains('ca-on'))document.documentElement.classList.remove('ca-on');return prevRV.call(this,...a);};
  
  const root=document.getElementById('viewRoot');if(root)new MutationObserver(()=>{const on=!!root.querySelector(':scope>.ca');if(document.documentElement.classList.contains('ca-on')!==on)document.documentElement.classList.toggle('ca-on',on);}).observe(root,{childList:true});
  
  if(root){let queued=false;const sync=()=>{queued=false;const on=!!root.querySelector(':scope>.combat-page>.story-battle,:scope>.combat-page>.ranked-battle-root .story-battle,:scope>.combat-page>.infinity-layout.is-fighting>.story-battle,:scope>.story-battle') ||!!document.querySelector('#duelDialog[open] .story-battle') ; if(document.documentElement.classList.contains('in-battle')!==on){document.documentElement.classList.toggle('in-battle',on);if(on)scrollTo(0,0);}};
   new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(sync);}}).observe(root,{childList:true,subtree:true});sync();
    
   const later=()=>{if(!queued){queued=true;requestAnimationFrame(sync);}};if(typeof renderDuel==='function'){const rd=renderDuel;renderDuel=function(){const r=rd.apply(this,arguments);later();return r;};}document.addEventListener('close',e=>{if(e.target?.id==='duelDialog')later();},true);}
 }
 
 function trigger(mode){const b=document.createElement('button');b.type='button';b.hidden=true;if(mode==='duels')b.setAttribute('data-cv-duels','');else b.dataset.combatMode=mode;(document.getElementById('viewRoot')||document.body).appendChild(b);b.click();b.remove();}
 document.addEventListener('click',e=>{const p=e.target.closest?.('[data-ca-mode]');if(!p||p.disabled)return;e.preventDefault();const m=MODES[p.dataset.caMode];
  if(p.dataset.caMode==='abyss'&&typeof globalThis.openAbyss!=='function'){try{notify('L’Abysse ouvre bientôt : 3 boss complets t’y attendent.');}catch{}return;}
  if(p.dataset.caMode==='abyss'){p.classList.add('is-pressed');yuroWipe(m.k,m.name,()=>{globalThis.openAbyss();scrollTo({top:0});});return;}
  p.classList.add('is-pressed');yuroWipe(m?.k,m?.name,()=>{trigger(p.dataset.caMode);scrollTo({top:0});});});
 
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-cv-home]');if(!b||b.dataset.caPass)return;e.preventDefault();e.stopImmediatePropagation();
  yuroWipe('戦','Combat',()=>{b.dataset.caPass='1';b.click();delete b.dataset.caPass;});},true);
 try{boot();}catch(e){console.warn('[combat-arena]',e);}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-arena.js");}
/* abyss.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ROMAN=['I','II','III'];
 
 const ABYSS_BOSSES=[
  {id:'b1',level:980001,name:'Ulquiorra Cifer',title:'Le 4e Espada',color:'#2fd6b5',splash:'assets/abyss/ulquiorra-splash.webp',thumb:'assets/abyss/ulquiorra-v2.webp',focus:'62% 40%',thumbFocus:'48% 22%',
   relic:{art:'assets/abyss/ulq/relique.webp',rarity:'LR'},
   desc:'Premier gardien de l’Abysse. Il change de forme à chaque phase : tiens jusqu’au bout pour descendre plus bas.',
    
   mech:[
    {ico:'assets/ui/ico-shield-m.webp',n:'Hierro',s:'−50 % de dégâts subis',d:'Phases 1 et 2. Chaque coup retire des points : avantage de type 2, neutre 1, désavantage 0, technique ×2. À 0, il se brise 2 tours : Ulquiorra est étourdi et subit +25 % de dégâts.'},
    {ico:'assets/ui/fiche/cat-stunner.webp',n:'Insensible aux contrôles',s:'Sauf Hierro brisé',d:'Étourdissement, arrêt du temps, paralysie et échange de PV n’ont aucun effet sur lui, sauf quand son Hierro est brisé.'},
    {ico:'assets/ui/ico-search2.webp',n:'Œil du Vide',s:'3 attaques = Observé',d:'Une carte qui l’attaque 3 fois en attaque normale devient Observée : −40 % sur ses attaques et cible prioritaire. Une technique ou une garde efface la marque.'},
    {ico:'assets/ui/fiche/tech.webp',n:'Résonance du Vide',s:'Varie les types',d:'4 actions du même type en 2 tours : Cero sur toutes les cartes de ce type, qui gagnent Vide (+15 % de dégâts subis, max 3).'},
    {ico:'assets/ui/fiche/cat-tank.webp',n:'Provocation',s:'Le Tank attire ses coups',d:'La technique d’un Tank attire ses coups sur une cible jusqu’à la fin du tour, Lanza del Relámpago comprise.'}],
   phases:[
    {n:'Forme scellée',type:'ombre',d:'Il teste ton équipe : attaques rapides, peu de dégâts.',
     skills:[{n:'Bala',v:'60 % ATK',d:'Un tir rapide sur une carte.'},{n:'Cero',v:'110 % ATK',d:'Sur la carte qui a le plus d’attaque : +30 % de dégâts sur elle.'}],
     tip:'Brise vite le Hierro avec des cartes qui ont l’avantage de type et des techniques.'},
    {n:'Murciélago',type:'sang',d:'Libération : ses ailes et ses lances de lumière frappent plus fort.',enter:'À son arrivée, la pluie noire efface tes bonus et retire 10 % des PV max.',
     skills:[{n:'Luz de la Luna',v:'130 % ATK',d:'Vise une carte faible contre lui et lui vole 10 de vitesse (3 fois max).'},{n:'Cero Oscuras',v:'110 % à toute l’équipe',d:'Annoncé 3 tours à l’avance. La garde réduit les dégâts de moitié.'},{n:'Régénération',v:'+5 % PV par tour',d:'Bloquée pour le tour par un coup critique ou une technique avec avantage de type (Blessure ouverte).'}],
     tip:'Mets-toi en garde quand le Cero Oscuras arrive et place un critique ou une technique chaque tour.'},
    {n:'Segunda Etapa',type:'lumiere',d:'Dernière forme : dégâts lourds et attaques de zone. Tout se joue ici.',enter:'À son arrivée, chaque carte perd 15 % de ses PV. Plus de Hierro.',
     skills:[{n:'Lanza del Relámpago',v:'300 % ATK',d:'Annoncée sur une carte, +50 % aux autres. La garde la divise par deux, un Tank qui provoque l’attire.'},{n:'Látigo',v:'70 % à toute l’équipe',d:'Ajoute Désespoir : −10 % d’attaque par marque (max 3).'},{n:'Rage',v:'+5 % ATK par tour',d:'Au tour 10, Cero Oscuras total : toute l’équipe tombe.'},{n:'Dernier Cero',v:'200 % à toute l’équipe',d:'Une seule fois, sous 15 % de PV. Annoncé un tour avant.'}],
     tip:'Fais vite : garde-toi pour la Lanza et le dernier Cero, et finis-le avant le tour 10.'}]},
  
  {id:'b2',mystery:true,name:'???',title:'Boss inconnu',color:'#8b8b93',desc:'Ce gardien n’a pas encore été dévoilé.',
   phases:[{n:'???',d:'Bientôt dévoilé.'},{n:'???',d:'Bientôt dévoilé.'},{n:'???',d:'Bientôt dévoilé.'}]},
  {id:'b3',mystery:true,name:'???',title:'Boss inconnu',color:'#8b8b93',desc:'Ce gardien n’a pas encore été dévoilé.',
   phases:[{n:'???',d:'Bientôt dévoilé.'},{n:'???',d:'Bientôt dévoilé.'},{n:'???',d:'Bientôt dévoilé.'}]}];
 globalThis.ABYSS_BOSSES=ABYSS_BOSSES;
 const ui={sel:0,info:false,page:0,tok:0,shown:''};
 const TYPE=k=>{try{return typeof CARD_TYPES!=='undefined'&&CARD_TYPES[k]?{k,...CARD_TYPES[k]}:null;}catch{return null;}};
 const beats=k=>{try{return typeof TYPE_BEATS!=='undefined'?TYPE_BEATS[k]||null:null;}catch{return null;}};
 const beatenBy=k=>{try{return typeof TYPE_BEATS!=='undefined'?Object.keys(TYPE_BEATS).find(x=>TYPE_BEATS[x]===k)||null:null;}catch{return null;}};
 const typeIco=k=>k?`<img src="assets/types/${esc(k)}.webp" alt="" draggable="false">`:'';
 const ARROW='assets/ui/fiche/arrow.webp';
 const cardArt=b=>{try{const c=typeof cardById==='function'&&b.cardId!=null?cardById(b.cardId):null;if(!c?.image)return '';return typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image;}catch{return '';}};
 const MYST='assets/abyss/boss-mystere.webp';
 const splash=b=>b.mystery?'':(b.splash||cardArt(b)),thumb=b=>b.mystery?MYST:(b.thumb||b.splash||cardArt(b));
 
 const cleared=()=>{try{return new Set([...(state.abyss?.cleared||[]),...(Array.isArray(state.story?.eco?.ab?.c)?state.story.eco.ab.c:[])]);}catch{return new Set();}};
  
 const open=i=>!ABYSS_BOSSES[i]?.mystery&&!!ABYSS_BOSSES[i]?.level&&(i===0||cleared().has(ABYSS_BOSSES[i-1].id));

 function frame(b,i){const on=i===ui.sel,ok=open(i),done=cleared().has(b.id),img=thumb(b);
  return `<li class="ab-f${on?' is-on':''}${ok?'':' is-locked'}${b.mystery?' is-mystery':''}" style="--bc:${esc(b.color)};--i:${i}"><i class="ab-f-dot" aria-hidden="true"></i>
   <button type="button" class="ab-f-btn" data-ab-pick="${i}" aria-pressed="${on}"${ok?'':' disabled aria-disabled="true"'} aria-label="Boss ${i+1} : ${esc(b.name)}${ok?'':' (verrouillé)'}">
    <span class="ab-f-art" aria-hidden="true">${img?`<img src="${esc(img)}" alt="" loading="lazy" draggable="false" style="object-position:${esc(b.thumbFocus||'50% 22%')}">`:''}</span>
    <span class="ab-f-tag" aria-hidden="true">${ROMAN[i]}</span>
    <span class="ab-f-name" data-no-i18n>${esc(b.name)}</span>
    ${done?'<em class="ab-f-st">Vaincu</em>':ok?'':'<span class="ab-f-lock" aria-hidden="true"></span>'}</button></li>`;}
 
 function pageOf(b){const n=b.mystery?1:1+b.phases.length;return Math.max(0,Math.min(n-1,ui.page|0));}
 function sheetHTML(b){const pg=pageOf(b),n=b.mystery?1:1+b.phases.length;
  const tabs=b.mystery?'':`<nav class="ab-tabs" aria-label="Pages de la fiche"><button type="button" data-ab-page="0" class="${pg===0?'is-on':''}" aria-pressed="${pg===0}"><span>Aperçu</span></button>${b.phases.map((p,k)=>{const T=TYPE(p.type);return `<button type="button" data-ab-page="${k+1}" class="${pg===k+1?'is-on':''}" aria-pressed="${pg===k+1}" style="--tc:${T?T.color:'var(--bc)'}">${typeIco(p.type)}<span><small>Phase ${k+1}</small><b>${esc(T?T.label:'?')}</b></span></button>`;}).join('')}</nav>`;
  const nav=n>1?`<div class="ab-nav"><button type="button" class="ab-nav-b is-prev" data-ab-page="${pg-1}" ${pg<=0?'disabled':''}><img src="${ARROW}" alt="" draggable="false"><span>Précédent</span></button>
    <span class="ab-dots" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i class="${i===pg?'is-on':''}"></i>`).join('')}</span>
    <button type="button" class="ab-nav-b is-next" data-ab-page="${pg+1}" ${pg>=n-1?'disabled':''}><span>Suivant</span><img src="${ARROW}" alt="" draggable="false"></button></div>`:'';
  return `<button type="button" class="ab-x" data-ab-close aria-label="Fermer">×</button>
   <p class="ab-num"><span>${ROMAN[ui.sel]}</span>Boss ${ui.sel+1} sur 3</p><h2 id="abInfoT" class="ab-name" data-no-i18n>${esc(b.name)}</h2><p class="ab-sub">${esc(b.title)}</p>
   ${tabs}<div class="ab-page">${pg===0?overviewHTML(b):phaseHTML(b,pg-1)}</div>${nav}`;}
 function overviewHTML(b){
  return `<p class="ab-desc">${esc(b.desc)}</p>${b.mech?`<h3 class="ab-h">Mécaniques du boss</h3><ul class="ab-mech-l">${b.mech.map(m=>`<li><span class="ab-mi"><img src="${esc(m.ico)}" alt="" draggable="false"></span><span><strong>${esc(m.n)}</strong><em>${esc(m.s)}</em><small>${esc(m.d)}</small></span></li>`).join('')}</ul>`:''}
   <h3 class="ab-h">Les phases</h3><ol class="ab-ph">${b.phases.map((p,k)=>{const T=TYPE(p.type);return `<li style="--tc:${T?T.color:'var(--bc)'}"><b>${k+1}</b><span><strong>${esc(p.n)}</strong>${T?`<i class="ab-ty">${typeIco(p.type)}<span>${esc(T.label)}</span></i>`:''}${esc(p.d)}</span>${b.mystery?'':`<button type="button" class="ab-ph-go" data-ab-page="${k+1}" aria-label="Phase ${k+1}"><img src="${ARROW}" alt="" draggable="false"></button>`}</li>`;}).join('')}</ol>`;}
 function phaseHTML(b,k){const p=b.phases[k],T=TYPE(p.type),R=typeof ABYSS!=='undefined'?ABYSS.phases[k]:null,strong=TYPE(beatenBy(p.type)),weak=TYPE(beats(p.type)),fmt=n=>Number(n).toLocaleString(typeof yuroLocale==='function'?yuroLocale():'fr-FR');
  const stats=R?`<ul class="ab-stats"><li><img src="assets/ui/fiche/hp.webp" alt="" draggable="false"><small>PV</small><b data-no-i18n>${fmt(R.hp)}</b></li><li><img src="assets/ui/fiche/atk.webp" alt="" draggable="false"><small>ATK</small><b data-no-i18n>${fmt(R.atk)}</b></li><li><img src="assets/ui/fiche/spd.webp" alt="" draggable="false"><small>Vitesse</small><b data-no-i18n>${R.spd}</b></li><li><img src="assets/ui/fiche/crit.webp" alt="" draggable="false"><small>Crit</small><b data-no-i18n>${R.crit} %</b></li></ul>`:'';
  const hierro=R&&R.hierro>0?`<p class="ab-pill is-hierro"><img src="assets/ui/ico-shield-m.webp" alt="" draggable="false"><b>Hierro</b><span>${R.hierro} points</span><span>−50 % de dégâts subis</span></p>`:R?'<p class="ab-pill is-nohierro"><img src="assets/ui/ico-shield-m.webp" alt="" draggable="false"><b>Sans Hierro</b><span>dégâts normaux</span></p>':'';
  return `<div class="ab-phase" style="--tc:${T?T.color:'var(--bc)'}">
   <figure class="ab-art">${R?`<img src="${esc(R.img)}" alt="" draggable="false">`:''}<figcaption>${typeIco(p.type)}<span><small>Phase ${k+1}</small><b>${esc(T?T.label:'?')}</b></span></figcaption></figure>
   <div class="ab-pd"><h3 class="ab-pn">${esc(p.n)}</h3><p class="ab-pdesc">${esc(p.d)}</p>${stats}${hierro}
    ${p.enter?`<p class="ab-enterph">${esc(p.enter)}</p>`:''}
    <ul class="ab-skills">${(p.skills||[]).map(x=>`<li><strong>${esc(x.n)}</strong><em>${esc(x.v)}</em><small>${esc(x.d)}</small></li>`).join('')}</ul>
    ${strong||weak?`<p class="ab-adv">${strong?`<span class="is-good" style="--tc:${strong.color}"><small>Avantage contre lui</small>${typeIco(strong.k)}<b>${esc(strong.label)}</b></span>`:''}${weak?`<span class="is-bad" style="--tc:${weak.color}"><small>Il frappe fort</small>${typeIco(weak.k)}<b>${esc(weak.label)}</b></span>`:''}</p>`:''}
    ${p.tip?`<p class="ab-tip"><b>Conseil</b><span>${esc(p.tip)}</span></p>`:''}</div></div>`;}
 function infoHTML(b){if(!ui.info)return '';
  return `<div class="ab-modal" role="dialog" aria-modal="true" aria-labelledby="abInfoT" data-ab-close-bg><div class="ab-sheet${b.mystery?'':' is-wide'}" style="--bc:${esc(b.color)}">${sheetHTML(b)}</div></div>`;}
 function setPage(p){const b=ABYSS_BOSSES[ui.sel];ui.page=p;ui.page=pageOf(b);const sh=document.querySelector('#viewRoot>.ab .ab-sheet');if(sh){sh.innerHTML=sheetHTML(b);sh.scrollTop=0;}else update();}
 function html(){const b=ABYSS_BOSSES[ui.sel],img=splash(b);
  return `<section class="ab${b.mystery?' is-mystery':''}" style="--bc:${esc(b.color)}" aria-labelledby="abTitle">
   <div class="ab-bg" aria-hidden="true">${img?`<img src="${esc(img)}" alt="" draggable="false" style="object-position:${esc(b.focus||'50% 30%')}">`:''}<i></i></div>
   <header class="ab-head"><button type="button" class="ab-back" data-cv-home><span aria-hidden="true">←</span> Combat</button>
    <div class="ab-title"><small>Défi · très difficile</small><h1 id="abTitle">L’Abysse</h1></div></header>
   <ol class="ab-list" aria-label="Les 3 boss de l’Abysse">${ABYSS_BOSSES.map(frame).join('')}</ol>
   <div class="ab-dock">${dockHTML(b)}</div>${infoHTML(b)}</section>`;}
 function dockHTML(b){const ok=open(ui.sel);
  return `${b.mech?`<div class="ab-mechs" role="list" aria-label="Mécaniques du boss">${b.mech.map(m=>`<button type="button" role="listitem" class="ab-mech" data-ab-info="0"><span class="ab-mi"><img src="${esc(m.ico)}" alt="" draggable="false"></span><span><b>${esc(m.n)}</b><small>${esc(m.s)}</small></span></button>`).join('')}</div>`:''}
    <button type="button" class="ab-box ab-boss" data-ab-info aria-haspopup="dialog">
     <span class="ab-box-t"><span class="ab-num-i">${ROMAN[ui.sel]}</span>Boss ${ui.sel+1} sur 3 · ${b.phases.length} phases</span>
     <b class="ab-boss-n" data-no-i18n>${esc(b.name)}</b><small class="ab-boss-s">${esc(b.title)}</small>
     <span class="ab-chips">${b.phases.map((p,k)=>{const T=TYPE(p.type);return `<i data-ab-info="${b.mystery?0:k+1}" style="--tc:${T?T.color:'#8b8b93'}">${T?typeIco(p.type):'<em>?</em>'}<span><small>Phase ${k+1}</small><b>${esc(T?T.label:'???')}</b></span></i>`;}).join('')}</span>
     <span class="ab-more">Détails du boss ›</span></button>
    ${rewHTML(b)}
    <div class="ab-go">${ok?costHTML():'<p class="ab-cost is-lock">Bats le boss précédent</p>'}
     <button type="button" class="ab-enter" data-ab-go ${ok?'':'disabled'}>${ok?'Entrer ›':'Verrouillé'}</button></div>`;}
  
 const abEco=()=>{try{return state.story?.eco?.ab||{};}catch{return {};}};
 function rewHTML(b){if(b.mystery||!b.level)return `<div class="ab-box ab-rew"><span class="ab-box-t">Récompenses</span><ul class="ab-slots"><li><span>?</span></li><li><span>?</span></li><li><span>?</span></li><li><span>?</span></li></ul><small class="ab-rew-s">Bientôt dévoilées</small></div>`;
  const R=typeof ABYSS!=='undefined'?ABYSS.reward:{ki:10000,modules:1,frags:1,need:10},f=Math.max(0,Number(abEco().f)||0),fmt=n=>Number(n).toLocaleString(typeof yuroLocale==='function'?yuroLocale():'fr-FR');
  return `<div class="ab-box ab-rew"><span class="ab-box-t">Récompenses</span>
     <ul class="ab-slots"><li><img src="assets/ki-orb.webp" alt="" draggable="false"><small data-no-icons><b data-no-i18n>${fmt(R.ki)}</b> ki</small></li>
      <li><img src="assets/module-chip.webp" alt="" draggable="false"><small><b data-no-i18n>×${R.modules}</b> module</small></li>
      <li class="ab-frag"><button type="button" data-ab-relic aria-label="Morceaux de la carte">${shardMini(b)}</button><small>Morceau <b data-no-i18n>${Math.min(f,R.need)}/${R.need}</b></small></li>
      <li class="ab-card"><span>?</span><small>Carte</small></li></ul>
     <button type="button" class="ab-relic-open" data-ab-relic><span>Morceaux de la carte</span><b data-no-i18n>${Math.min(f,R.need)}/${R.need}</b><img src="${ARROW}" alt="" draggable="false"></button></div>`;}
 
 const ABYSS_COST=1,TICKET_IMG='assets/abyss/ticket-abysse.webp';
 const tickets=()=>{try{return Math.max(0,Number(state.story?.eco?.tickets)||0);}catch{return 0;}};
 function costHTML(){const t=tickets(),low=t<ABYSS_COST;
  return `<p class="ab-cost${low?' is-low':''}"><img src="${TICKET_IMG}" alt="" draggable="false">
   <span>Tes tickets <b>${t}</b></span><i aria-hidden="true"></i><span>Entrée <b>${ABYSS_COST}</b> ticket</span></p>`;}
 

 const SHARDS=[{"p":"0% 0%,44.7% 0%,46% 11.4%,26% 28.3%,0% 24.6%","c":[23.3,12.9]},{"p":"44.7% 0%,100% 0%,100% 18.2%,68.8% 25.2%,46% 11.4%","c":[71.9,11]},{"p":"34.9% 40.2%,26% 28.3%,46% 11.4%,68.8% 25.2%,60.8% 41.3%","c":[47.3,29.3]},{"p":"0% 59.4%,0% 24.6%,26% 28.3%,34.9% 40.2%,22.9% 57.3%","c":[16.8,42]},{"p":"100% 18.2%,100% 54.9%,70% 52%,60.8% 41.3%,68.8% 25.2%","c":[79.9,38.3]},{"p":"41.7% 69%,22.9% 57.3%,34.9% 40.2%,60.8% 41.3%,70% 52%,53.3% 68.2%","c":[47.3,54.7]},{"p":"21.5% 100%,0% 100%,0% 59.4%,22.9% 57.3%,41.7% 69%","c":[17.2,77.1]},{"p":"100% 54.9%,100% 76.2%,71.3% 83.4%,53.3% 68.2%,70% 52%","c":[78.9,66.9]},{"p":"63.9% 100%,21.5% 100%,41.7% 69%,53.3% 68.2%,71.3% 83.4%","c":[50.3,84.1]},{"p":"100% 76.2%,100% 100%,63.9% 100%,71.3% 83.4%","c":[83.8,89.9]}];
 const relicCard=()=>{try{return typeof abyssRewardCard==='function'?abyssRewardCard():null;}catch{return null;}};
 const relicArt=b=>{const c=relicCard();if(c?.image)return typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image;return b.relic?.art||b.thumb||'';};
 const relicNeed=()=>typeof ABYSS!=='undefined'?ABYSS.reward.need:10,relicHave=()=>Math.max(0,Number(abEco().f)||0),relicOwned=()=>{const c=relicCard();try{return !!(c&&state.qty?.[c.id]>0);}catch{return false;}};
 
 function shardMini(b,k){const n=Math.min(relicNeed()-1,k??relicHave()%relicNeed()),S=SHARDS[n];return `<span class="ab-shard-mini" style="--art:url('${esc(relicArt(b))}');--bx:${S.c[0]}%;--by:${S.c[1]}%" aria-hidden="true"></span>`;}
 globalThis.abyssShardMini=k=>shardMini(ABYSS_BOSSES[0],k);
 const relicUi={open:false,busy:false,done:null};
 function boardHTML(b,have,joined){return `<div class="ab-board${joined?' is-joined is-revealed':''}" style="--art:url('${esc(relicArt(b))}')">${SHARDS.map((S,k)=>{const on=joined||k<have,dx=((S.c[0]-50)*.42).toFixed(1),dy=((S.c[1]-50)*.3).toFixed(1),r=((k%2?1:-1)*(2+k%3*1.5)).toFixed(1);
   return `<div class="ab-shard ${on?'is-have':'is-miss'}" style="--i:${k};--dx:${dx}%;--dy:${dy}%;--r:${r}deg;transform-origin:${S.c[0]}% ${S.c[1]}%"><div class="ab-shard-in" style="clip-path:polygon(${S.p})"><b style="left:${S.c[0]}%;top:${S.c[1]}%">${k+1}</b></div></div>`;}).join('')}
   <div class="ab-card-face" aria-hidden="true"><i class="ab-card-shine"></i><span class="ab-card-rar">秘 ${esc(b.relic?.rarity||'LR')}</span><span class="ab-card-name" data-no-i18n>${esc(b.name)}</span></div><i class="ab-board-flash" aria-hidden="true"></i></div>`;}
 function relicHTML(){if(!relicUi.open)return '';const b=ABYSS_BOSSES[0],need=relicNeed(),have=Math.min(need,relicHave()),ready=have>=need,owned=relicOwned(),done=relicUi.done;
  const foot=done?`<p class="ab-relic-ok"><b>Carte obtenue !</b><span>${esc(b.name)} rejoint ta collection.</span></p><button type="button" class="ab-forge" data-ab-close>Fermer</button>`
   :`<div class="ab-relic-bar"><span><b data-no-i18n>${have}/${need}</b> morceaux</span><i style="--p:${Math.round(have/need*100)}%"></i></div>
    <p class="ab-relic-hint">${ready?'Tous les morceaux sont réunis.':'1 morceau par victoire contre '+esc(b.name)+'.'}${owned?' Tu possèdes déjà la carte : une nouvelle copie compte comme doublon.':''}</p>
    <button type="button" class="ab-forge" data-ab-forge ${ready&&!relicUi.busy?'':'disabled'}>${ready?'Reconstituer':'Encore '+(need-have)+' morceau'+(need-have>1?'x':'')}</button>`;
  return `<div class="ab-modal ab-relic-modal" role="dialog" aria-modal="true" aria-labelledby="abRelicT" data-ab-close-bg><div class="ab-sheet ab-relic" style="--bc:${esc(b.color)}">
   <button type="button" class="ab-x" data-ab-close aria-label="Fermer">×</button>
   <p class="ab-num">Relique de l’Abysse</p><h2 id="abRelicT" class="ab-name" data-no-i18n>${esc(b.name)}</h2><p class="ab-sub">Carte <span data-no-i18n>${esc(b.relic?.rarity||'LR')}</span> à reconstituer</p>
   ${boardHTML(b,have,!!done)}<div class="ab-relic-foot">${foot}</div></div></div>`;}
 function relicShow(){const el=document.querySelector('#viewRoot>.ab');if(!el)return;el.querySelector('.ab-relic-modal')?.remove();if(relicUi.open)el.insertAdjacentHTML('beforeend',relicHTML());}
 async function relicForge(btn){if(relicUi.busy)return;relicUi.busy=true;btn.disabled=true;let r=null;
  try{if(typeof cloudIsLive==='function'&&cloudIsLive()&&typeof authorityImmediate==='function'){const before=relicHave();const ok=await authorityImmediate({kind:'abyss-forge'});if(ok&&relicHave()<before)r={ok:1};}
   else{r=abyssForge();if(typeof save==='function')save();}}
  catch(e){notify(e?.message||'La carte n’a pas pu être reconstituée.');}
  if(!r){relicUi.busy=false;if(btn.isConnected)btn.disabled=false;return;}
  if(typeof updateStats==='function')try{updateStats();}catch{}
  const board=document.querySelector('.ab-relic .ab-board'),foot=document.querySelector('.ab-relic .ab-relic-foot');if(foot)foot.style.visibility='hidden';
  const reduced=typeof reducedMotion==='function'&&reducedMotion();if(typeof uiSound==='function')try{uiSound('reward');}catch{}
  const finish=()=>{relicUi.busy=false;relicUi.done=true;const f=document.querySelector('.ab-relic .ab-relic-foot');if(f){f.style.visibility='';f.innerHTML=`<p class="ab-relic-ok"><b>Carte obtenue !</b><span>${esc(ABYSS_BOSSES[0].name)} rejoint ta collection.</span></p><button type="button" class="ab-forge" data-ab-close>Fermer</button>`;}
   const d=document.querySelector('#viewRoot>.ab .ab-dock');if(d)d.innerHTML=dockHTML(ABYSS_BOSSES[ui.sel]);};
  if(!board||reduced){if(board)board.classList.add('is-forging','is-joined','is-revealed');board?.querySelectorAll('.ab-shard').forEach(x=>x.classList.replace('is-miss','is-have'));finish();return;}
  board.querySelectorAll('.ab-shard').forEach(x=>x.classList.replace('is-miss','is-have'));
  board.classList.add('is-forging');setTimeout(()=>board.classList.add('is-joined'),1500);setTimeout(()=>{board.classList.add('is-revealed');finish();},2100);}
 document.addEventListener('click',e=>{if(!e.target.closest?.('.ab'))return;
  if(e.target.closest('[data-ab-relic]')){e.preventDefault();e.stopPropagation();relicUi.open=true;relicUi.done=null;relicShow();return;}
  const fb=e.target.closest('[data-ab-forge]');if(fb){e.preventDefault();e.stopPropagation();if(!fb.disabled)relicForge(fb);return;}
  if(relicUi.open&&(e.target.closest('.ab-relic-modal [data-ab-close]')||e.target.matches('.ab-relic-modal[data-ab-close-bg]'))){e.preventDefault();e.stopPropagation();if(relicUi.busy)return;relicUi.open=false;relicUi.done=null;relicShow();}},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&relicUi.open&&!relicUi.busy&&document.querySelector('.ab-relic-modal')){e.stopImmediatePropagation();relicUi.open=false;relicShow();}},true);
 
 function update(){const el=document.querySelector('#viewRoot>.ab');if(!el){render();return;}const b=ABYSS_BOSSES[ui.sel];
  el.style.setProperty('--bc',b.color);el.classList.add('is-live');
  
  const bg=el.querySelector('.ab-bg'),src=splash(b),tok=++ui.tok;el.classList.toggle('is-mystery',!!b.mystery);
  if(!src&&ui.shown){ui.shown='';bg.querySelectorAll('img').forEach(x=>x.classList.add('is-new'));clearTimeout(ui.clean);ui.clean=setTimeout(()=>{if(tok===ui.tok)bg.querySelectorAll('img').forEach(x=>x.remove());},450);}
  if(src&&ui.shown!==src){const im=new Image();im.alt='';im.draggable=false;im.className='is-new';im.style.objectPosition=b.focus||'50% 30%';
   const show=()=>{if(tok!==ui.tok||!bg.isConnected)return;ui.shown=src;bg.insertBefore(im,bg.querySelector('i'));
    requestAnimationFrame(()=>requestAnimationFrame(()=>im.classList.remove('is-new')));
    clearTimeout(ui.clean);ui.clean=setTimeout(()=>{const keep=bg.querySelectorAll('img');keep.forEach(x=>{if(x!==keep[keep.length-1])x.remove();});},450);};
   im.onload=show;im.onerror=show;im.src=src;}
  el.querySelectorAll('.ab-f').forEach((f,i)=>{const on=i===ui.sel;f.classList.toggle('is-on',on);f.querySelector('.ab-f-btn')?.setAttribute('aria-pressed',String(on));});
  const dock=el.querySelector('.ab-dock');if(dock)dock.innerHTML=dockHTML(b);
  el.querySelector('.ab-modal')?.remove();if(ui.info)el.insertAdjacentHTML('beforeend',infoHTML(b));}
 function render(){const root=document.getElementById('viewRoot');if(!root)return;root.innerHTML=html();ui.shown=splash(ABYSS_BOSSES[ui.sel]);ui.tok++;document.documentElement.classList.add('ab-on');document.documentElement.dataset.section='combat';}
 globalThis.openAbyss=async function(){ try{storyMode='abyss';}catch{}try{if(typeof view!=='undefined'&&view!=='combat'&&typeof switchView==='function')await switchView('combat');}catch{}ui.info=false;render();scrollTo({top:0});};
 globalThis.renderAbyssScreen=function(){if(document.querySelector('#viewRoot>.ab'))return;ui.info=false;render();};
 document.addEventListener('click',e=>{if(!e.target.closest?.('.ab'))return;
  const p=e.target.closest('[data-ab-pick]');if(p){e.preventDefault();const i=Number(p.dataset.abPick);if(!open(i))return;if(i!==ui.sel){ui.sel=i;update();}return;}
  const pg=e.target.closest('[data-ab-page]');if(pg){e.preventDefault();if(!pg.disabled)setPage(Number(pg.dataset.abPage)||0);return;}
  const inf=e.target.closest('[data-ab-info]');if(inf){e.preventDefault();ui.info=true;ui.page=Number(inf.dataset.abInfo)||0;update();return;}
  if(e.target.closest('[data-ab-close]')||e.target.matches('[data-ab-close-bg]')){e.preventDefault();ui.info=false;update();return;}
  const g=e.target.closest('[data-ab-go]');if(g&&!g.disabled){e.preventDefault();enter(g);}});
  
 let starting=false;
 async function enter(btn){if(starting)return;const b=ABYSS_BOSSES[ui.sel];if(b.mystery||!b.level){notify('Ce gardien n’a pas encore été dévoilé.');return;}
  if(tickets()<ABYSS_COST){notify('Il te faut 1 ticket d’Abysse pour entrer. Tu en gagnes avec les Raids ou dans la Boutique du Château.');return;}
  starting=true;btn.disabled=true;let ok=false;
  try{ok=typeof authorityStart==='function'?await authorityStart('abyss',b.level):typeof startAbyssBattle==='function'&&startAbyssBattle(b.level);}catch(e){notify(e?.message||'Le combat n’a pas pu démarrer.');}
  finally{starting=false;if(btn.isConnected)btn.disabled=false;}
  if(ok){document.documentElement.classList.remove('ab-on');try{if(typeof renderCombat==='function'&&typeof view!=='undefined'&&view==='combat'&&!document.querySelector('#viewRoot .story-battle'))renderCombat();}catch{}}}
 
 let fromAbyss=false;
  window.addEventListener('click',e=>{const t=e.target.closest?.('[data-story-map],[data-ab-replay]');fromAbyss=!!(t&&state.story?.battle?.mode==='abyss'); if(fromAbyss&&t.hasAttribute('data-story-map')&&typeof globalThis.openAbyss==='function'){fromAbyss=false;setTimeout(()=>globalThis.openAbyss(),0);}},true);
 document.addEventListener('click',e=>{if(!fromAbyss)return;fromAbyss=false;const t=e.target.closest?.('[data-story-map],[data-ab-replay]');if(!t)return;
  if(t.hasAttribute('data-ab-replay')){e.preventDefault();if(state.story.battle?.result){if(typeof resetStoryPlayback==='function')resetStoryPlayback();state.story.battle=null;}enter(t);return;}
  if(typeof globalThis.openAbyss==='function')setTimeout(()=>globalThis.openAbyss(),0);});
 document.addEventListener('keydown',e=>{if(!ui.info||!document.querySelector('.ab'))return;if(e.key==='Escape'){ui.info=false;update();}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();setPage(ui.page+(e.key==='ArrowRight'?1:-1));}});
 
 const root=document.getElementById('viewRoot');
 if(root)new MutationObserver(()=>{const on=!!root.querySelector(':scope>.ab');if(document.documentElement.classList.contains('ab-on')!==on)document.documentElement.classList.toggle('ab-on',on);}).observe(root,{childList:true});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"abyss.js");}
/* eco-ui.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof ECO==='undefined')return;
 const esc=s=>typeof escapeHTML==='function'?escapeHTML(String(s??'')):String(s??'');
 const eco=()=>state.story?.eco||normalizeEco();
 let busy=false,shop=null;
 async function run(command,local){if(busy)return false;busy=true;try{if(typeof cloudIsLive==='function'&&cloudIsLive()&&typeof authorityImmediate==='function'){if(!await authorityImmediate(command))return false;}else{local();if(typeof save==='function')save();}return true;}catch(e){notify(e.message||'Action impossible.');return false;}finally{busy=false;}}
  
 function diffHTML(levelId){const open=[0,1,2].map(d=>d===0||ecoDiffOpen(levelId,d));if(!open[storyDiff])storyDiff=0;
  return `<div class="eco-diff" role="radiogroup" aria-label="Difficulté">${ECO_DIFF_LABEL.map((l,d)=>`<button type="button" role="radio" data-eco-diff="${d}" aria-checked="${storyDiff===d}" ${open[d]?'':'disabled title="Termine ce monde en '+ECO_DIFF_LABEL[Math.max(0,d-1)]+'"'} class="d${d}">${l}${open[d]?'':' 🔒'}</button>`).join('')}</div><p class="eco-diff-note">${storyDiff===0?'Ki à la 1re victoire, objets d’évolution.':storyDiff===1?'Ennemis plus forts · objets d’évolution plus fréquents · 1 éclat d’étoile par acte et par semaine.':'Ennemis très forts · objets d’évolution encore plus fréquents · 2 éclats d’étoiles par acte et par semaine.'}</p>`;}
 function decorate(){
  for(const box of document.querySelectorAll('.mission-entry-buttons')){const btn=box.querySelector('[data-story-level]');const old=box.querySelector('.eco-diff-wrap');if(!btn){old?.remove();continue;}const id=Number(btn.dataset.storyLevel);if(old&&old.dataset.level===String(id)&&old.dataset.diff===String(storyDiff))continue;old?.remove();const w=document.createElement('div');w.className='eco-diff-wrap';w.dataset.level=id;w.dataset.diff=storyDiff;w.innerHTML=diffHTML(id);box.prepend(w);w.dataset.diff=storyDiff;}
   
  document.querySelector('.eco-open')?.remove();
 }
  
 const statLine=m=>`${ECO_STAT_LABEL[m.s]} +${m.v} %`;
 function cardRow(c){const e=eco(),x=cardFullExtras(c,true),mods=e.mods[c.id]||[],stars=cardStarCount(c);
  return `<article class="eco-card"><img src="${esc(c.image)}" alt="" loading="lazy"><div class="eco-card-body"><b>${esc(c.name)}</b><span class="eco-stars">${'★'.repeat(stars)}${'☆'.repeat(5-stars)}</span>${x.spd>0?`<small>Vitesse ${x.spd} · Crit ${x.crit} %</small>`:'<small>Vitesse et Crit : LR, EX et TRS seulement</small>'}
   <div class="eco-slots">${[0,1].map(i=>mods[i]?`<span class="eco-slot full">${statLine(mods[i])}</span>`:`<span class="eco-slot">Module ${i+1} vide</span>`).join('')}</div>
   <div class="eco-actions"><button type="button" data-eco-star="${c.id}" ${stars>=5||e.shards<ECO.starShards?'disabled':''}>+1 ★ (${ECO.starShards} éclats)</button><button type="button" data-eco-equip="${c.id}" ${mods.length>=2||e.modules<1?'disabled':''}>Poser un module</button><button type="button" data-eco-reset="${c.id}" ${!mods.length||e.resets<1?'disabled':''}>Reset (${e.resets})</button></div></div></article>`;}
 function shopHTML(){if(!shop)return `<p class="eco-muted">Boutique de la Tour : connexion requise.</p>`;const left=shop.coins-shop.spent;
  return `<h3>Boutique de la Tour <small>saison ${shop.season} · étage ${shop.best}/${ECO.towerMax} · ${left} pièces</small></h3><div class="eco-shop">${Object.entries(ECO.shop).map(([k,it])=>`<div class="eco-shop-item"><span>${esc(it.label)} <small>${shop.bought[k]}/${it.max}</small></span><button type="button" data-eco-buy="${k}" ${left<it.p||shop.bought[k]>=it.max?'disabled':''}>${it.p} pièces</button></div>`).join('')}</div><p class="eco-muted">10 + (étage ÷ 5) pièces par nouvel étage franchi. Remise à zéro à chaque saison (1 mois).</p>`;}
 function dialogHTML(){const e=eco(),team=(typeof storyAvailableTeam==='function'?storyAvailableTeam():[]),assist=state.story?.assist&&state.qty[state.story.assist]>0?cardById(state.story.assist):null,list=[...team,...(assist&&!team.includes(assist)?[assist]:[])];
  return `<div class="eco-head"><h2>Ressources</h2><button type="button" class="eco-close" aria-label="Fermer">×</button></div>
  <div class="eco-res"><span>Éclats d'étoiles <b>${e.shards}</b></span><span>Poudre <b>${e.powder}</b></span><span>Modules <b>${e.modules}</b></span><span>Tickets d'Abysse <b>${e.tickets}</b></span><span>Resets de module <b>${e.resets}</b></span></div>
  <div class="eco-row"><button type="button" data-eco-craft ${e.powder<ECO.powderPerModule?'disabled':''}>Fabriquer un module (${ECO.powderPerModule} poudres)</button><span class="eco-muted">Salle du temps aujourd'hui : type ${esc(ecoFarmType())}</span></div>
  <h3>Ta Squad</h3><div class="eco-cards">${list.length?list.map(cardRow).join(''):'<p class="eco-muted">Compose ta Squad pour améliorer tes cartes ici.</p>'}</div><p class="eco-muted">La boutique de la Tour est dans le Château de l’infini, onglet Boutique.</p>`;}
 function render(){const d=document.querySelector('dialog.eco-dialog');if(d)d.innerHTML=dialogHTML();}
 async function loadShop(){try{const r=await fetch('/api/tower-shop',{credentials:'same-origin'});if(r.ok)shop=await r.json();}catch{}render();}
 function open(){let d=document.querySelector('dialog.eco-dialog');if(!d){d=document.createElement('dialog');d.className='eco-dialog';document.body.appendChild(d);}d.innerHTML=dialogHTML();if(!d.open)d.showModal?.();}
 async function buy(item){if(busy)return;busy=true;try{if(typeof flushCloudSave==='function')await flushCloudSave();globalThis.yuroMarketBusy=true;const r=await fetch('/api/tower-shop',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({item,revision:cloudSaveState.revision})});const data=await r.json().catch(()=>({}));if(!r.ok)throw Error(data.error||'Achat impossible.');if(typeof questApplyServerSave==='function')await questApplyServerSave(data);else if(typeof cloudReplaceAndReload==='function')await cloudReplaceAndReload(data,{explicit:true});shop={...shop,...data};notify(ECO.shop[item].label+' acheté !');}catch(e){notify(e.message||'Achat impossible.');}finally{globalThis.yuroMarketBusy=false;busy=false;render();}}
  
 const RESET_SKIP='yuro-mod-reset-skip';
 function confirmModuleReset(id){let skip=false;try{skip=localStorage.getItem(RESET_SKIP)==='1';}catch{}if(skip)return Promise.resolve(true);
  const c=typeof cardById==='function'?cardById(id):null,n=(eco().mods[id]||[]).length;
  return new Promise(resolve=>{const d=document.createElement('dialog');d.className='mod-reset-dialog';d.setAttribute('aria-labelledby','modResetTitle');
   d.innerHTML=`<h2 id="modResetTitle">Supprimer les modules ?</h2><p>${n>1?`Les ${n} modules`:'Le module'} de ${esc(c?.name||'ce perso')} ${n>1?'seront perdus':'sera perdu'} définitivement.</p><p>Ils ne reviennent pas dans ton stock : il faudra en fabriquer de nouveaux pour en reposer.</p><p class="mod-reset-cost">Coût : 1 reset de module.</p><label class="mod-reset-skip"><input type="checkbox"><span>Ne plus afficher ce message</span></label><div class="mod-reset-actions"><button type="button" class="mod-btn" data-mod-reset-no>Annuler</button><button type="button" class="mod-btn danger" data-mod-reset-yes>Supprimer les modules</button></div>`;
   let ok=false;const end=()=>{if(ok&&d.querySelector('input').checked)try{localStorage.setItem(RESET_SKIP,'1');}catch{}d.remove();resolve(ok);};
   d.addEventListener('click',e=>{if(e.target.closest('[data-mod-reset-yes]')){ok=true;d.close();}else if(e.target.closest('[data-mod-reset-no]')||e.target===d)d.close();});
   d.addEventListener('close',end,{once:true});document.body.appendChild(d);d.showModal?.();d.querySelector('[data-mod-reset-no]')?.focus();});}
 document.addEventListener('click',async ev=>{const t=ev.target.closest('[data-eco-diff],.eco-open,.eco-close,[data-eco-star],[data-eco-equip],[data-eco-reset],[data-eco-craft],[data-eco-buy]');if(!t)return;
  if(t.dataset.ecoDiff!==undefined){storyDiff=Number(t.dataset.ecoDiff)||0;decorate();return;}
  if(t.classList.contains('eco-open')){open();return;}if(t.classList.contains('eco-close')){t.closest('dialog')?.close();return;}
  const id=Number(t.dataset.ecoStar||t.dataset.ecoEquip||t.dataset.ecoReset);
  if(t.dataset.ecoStar){if(await run({kind:'eco',action:'star',cardId:id},()=>ecoStarUp(id)))notify('Étoile ajoutée !');}
  else if(t.dataset.ecoEquip){const stat=t.dataset.ecoStat;if(!stat){if(typeof openDetail==='function'){detailTab='modules';t.closest('dialog')?.close();openDetail(id);}return;}if(await run({kind:'eco',action:'equip',cardId:id,stat},()=>ecoEquipModule(id,stat))){const m=(eco().mods[id]||[]).at(-1);if(m)notify('Module posé : '+statLine(m));}}
  else if(t.dataset.ecoReset){if(!await confirmModuleReset(id))return;const lost=(eco().mods[id]||[]).map(statLine).join(' · ');if(await run({kind:'eco',action:'reset',cardId:id},()=>ecoResetModules(id))){notify('Modules supprimés : '+lost);setTimeout(refreshDetailModules,50);}}
  else if(t.dataset.ecoCraft!==undefined){if(await run({kind:'eco',action:'craft'},()=>ecoCraftModule()))notify('Module fabriqué !');}
  else if(t.dataset.ecoBuy){await buy(t.dataset.ecoBuy);return;}
  if(typeof updateStats==='function')updateStats();render();});
  
 const MOD_ICON={hp:'♥',atk:'⚔',spd:'⚡',crit:'✸'};
 function cardModulesHTML(c){const e=eco(),owned=Number(state.qty?.[c.id])>0,mods=e.mods[c.id]||[],speedy=typeof cardHasSpeed==='function'&&cardHasSpeed(c),x=cardFullExtras(c,true);
  return `<section class="mod-panel" data-mod-card="${c.id}"><header class="mod-head"><img src="assets/module-chip.webp" alt="" width="64" height="64"><div><small>AMÉLIORATION DE COMBAT</small><h3>Modules</h3><p>2 modules par personnage. Chaque module donne un bonus tiré au hasard : PV, Attaque, Vitesse ou Crit.</p></div></header>
   <div class="mod-slots">${[0,1].map(i=>{const m=mods[i];return m?`<div class="mod-slot is-full mod-${m.s}"><img src="assets/module-chip.webp" alt=""><span><small>MODULE ${i+1}</small><b>${MOD_ICON[m.s]} ${esc(ECO_STAT_LABEL[m.s])} +${m.v} %</b>${(m.s==='spd'||m.s==='crit')&&!speedy?'<em>Sans effet : Vitesse et Crit seulement sur LR, EX et TRS</em>':''}</span></div>`:`<div class="mod-slot"><img src="assets/module-chip.webp" alt="" class="is-empty"><span><small>MODULE ${i+1}</small><b>Emplacement vide</b></span></div>`;}).join('')}</div>
   ${speedy?`<p class="mod-stats">Avec tes modules : <b>⚡ Vitesse ${x.spd}</b> · <b>✸ Crit ${x.crit} %</b></p>`:''}
   <div class="mod-inv"><span>Modules en stock <b>${e.modules}</b></span><span>Poudre <b>${e.powder}/${ECO.powderPerModule}</b></span><span>Resets <b>${e.resets}</b></span><span>Éclats d'étoiles <b>${e.shards}</b></span></div>
   <div class="mod-actions"><button type="button" class="mod-btn primary" data-eco-equip="${c.id}" ${!owned||mods.length>=2||e.modules<1?'disabled':''}>◆ Poser un module</button><button type="button" class="mod-btn" data-eco-craft ${e.powder<ECO.powderPerModule?'disabled':''}>Fabriquer (${ECO.powderPerModule} poudres)</button><button type="button" class="mod-btn" data-eco-reset="${c.id}" ${!owned||!mods.length||e.resets<1?'disabled':''}>Retirer les modules (1 reset)</button><button type="button" class="mod-btn" data-eco-star="${c.id}" ${!owned||cardStarCount(c)>=5||e.shards<ECO.starShards?'disabled':''}>+1 ★ (${ECO.starShards} éclats)</button></div>
   ${owned?'':'<p class="mod-note">Obtiens cette carte pour lui poser des modules.</p>'}<p class="mod-note">La poudre se gagne en Raid (1 par raid et par semaine) ; les resets à la boutique du Château.</p></section>`;}
 globalThis.cardModulesHTML=cardModulesHTML;
  
 function moduleForgeHTML(){const e=eco(),need=ECO.powderPerModule,pct=Math.min(100,Math.round(e.powder/need*100)),can=Math.floor(e.powder/need);
  return `<section class="mod-forge" aria-label="Fabrication de modules"><img src="assets/module-chip.webp" alt="" width="56" height="56"><div class="mod-forge-info"><small>ATELIER DE MODULES</small><b>Poudre ${e.powder} / ${need}</b><span class="mod-forge-bar"><i style="width:${pct}%"></i></span><p>${need} poudres = 1 module. Modules en stock : <b>${e.modules}</b>. Pose-les dans l'onglet Modules d'une carte.</p></div><button type="button" class="mod-btn primary" data-eco-craft ${can<1?'disabled':''}>Fabriquer un module</button></section>`;}
 globalThis.moduleForgeHTML=moduleForgeHTML;
 document.addEventListener('click',ev=>{if(ev.target.closest('.mod-forge [data-eco-craft]'))setTimeout(()=>{const f=document.querySelector('.mod-forge');if(f)f.outerHTML=moduleForgeHTML();},350);});
 function refreshDetailModules(){const p=document.querySelector('#cardDialog [data-dv2="modules"]'),c=p&&typeof cardById==='function'?cardById(Number(p.querySelector('[data-mod-card]')?.dataset.modCard)):null;if(!c)return;p.innerHTML=(globalThis.cardModulesHTML||cardModulesHTML)(c); const cb=document.querySelector('#cardDialog [data-dv2="combat"]');if(cb&&typeof combatCardInfoHTML==='function')cb.innerHTML=combatCardInfoHTML(c);}
 document.addEventListener('click',ev=>{if(ev.target.closest('#cardDialog [data-eco-equip],#cardDialog [data-eco-reset],#cardDialog [data-eco-craft]'))setTimeout(refreshDetailModules,350);else{const st=ev.target.closest('#cardDialog [data-eco-star]');if(st)setTimeout(()=>{if(typeof renderDetail==='function')renderDetail(Number(st.dataset.ecoStar));},350);}});
 new MutationObserver(()=>decorate()).observe(document.documentElement,{childList:true,subtree:true});
 globalThis.openEcoPanel=open;
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"eco-ui.js");}
/* ranked-v3.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
if(typeof rankedLobbyHTML!=='function'||typeof rankedRank!=='function')return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n||0).toLocaleString('fr-FR');
const tierTitle=n=>n.toLowerCase().replace(/(^|[\s'’])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/ D(?=['’])/g,' d').replace(/ De /g,' de '),roman=d=>['I','II','III'][d-1]||'',rankTitle=x=>tierTitle(x.name)+' '+roman(x.division);
const seal=(k,cls='')=>`<span class="rv-seal ${cls}" lang="ja" aria-hidden="true">${k}</span>`;
const tierIndex=r=>rankedRanks.findIndex(x=>x.name===r.name);
const speed='<svg class="rv-speed" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true">'+Array.from({length:24},(_,i)=>{const a=i*15*Math.PI/180,b=a+.035;return `<polygon points="100,100 ${(100+160*Math.cos(a)).toFixed(1)},${(100+160*Math.sin(a)).toFixed(1)} ${(100+160*Math.cos(b)).toFixed(1)},${(100+160*Math.sin(b)).toFixed(1)}"/>`;}).join('')+'</svg>';


const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8l4 3.5L12 5l4 6.5L20 8l-1.6 10H5.6z"/><path d="M6 21h12"/></svg>';
const isRanked=()=>typeof view!=='undefined'&&view==='combat'&&typeof storyMode!=='undefined'&&storyMode==='ranked';
function tab(){const nav=document.querySelector('.primary-nav');if(!nav)return null;let b=nav.querySelector(':scope>.nav-item[data-view="ranked"]');
 if(!b){b=document.createElement('button');b.type='button';b.className='nav-item';b.dataset.view='ranked';
  b.innerHTML=`<span class="nav-icon">${ICON}</span><span class="nav-copy"><b>Ranked</b><em>Duels classés · Elo</em></span><span class="nav-chevron" aria-hidden="true">›</span>`;
  
  nav.append(b);}
 return b;}


function light(el,on){let changed=false;if(el.classList.contains('active')!==on){el.classList.toggle('active',on);changed=true;}
 if(on&&el.getAttribute('aria-current')!=='page')el.setAttribute('aria-current','page');else if(!on&&el.hasAttribute('aria-current'))el.removeAttribute('aria-current');return changed;}
function sync(){const b=tab();if(!b)return;const on=isRanked(),c=document.querySelector('.primary-nav>.nav-item[data-view="combat"]');
 let changed=light(b,on);if(c&&light(c,typeof view!=='undefined'&&view==='combat'&&!on))changed=true;
 if(changed)(globalThis.yuroMotion?.scanSoon||globalThis.yuroMotion?.scan)?.();}
tab();

if(typeof switchView==='function'){const prev=switchView;switchView=async function(next,...rest){if(next==='ranked'){storyMode='ranked';try{sessionStorage.setItem('yuro-combat-mode','ranked');}catch{}
  const r=await prev.call(this,'combat',...rest);sync();return r;}const r=await prev.call(this,next,...rest);sync();return r;};}
if(typeof renderCombat==='function'){const prevRender=renderCombat;renderCombat=function(){const r=prevRender.apply(this,arguments);try{sync();}catch{}return r;};}

document.addEventListener('click',e=>{const b=e.target.closest?.('.primary-nav>.nav-item[data-view="combat"]');if(!b||!isRanked())return;
 try{if(rankedUI.data?.match?.status==='active'||rankedUI.data?.queue)return;}catch{}storyMode='home';try{sessionStorage.removeItem('yuro-combat-mode');}catch{}},true);
document.addEventListener('click',e=>{if(e.target.closest?.('.primary-nav,.mnav,.mnav-sheet,#sidebarCombatModes,.tn-more,[data-combat-mode],[data-cv-home]'))requestAnimationFrame(sync);});


function statsHTML(p){const games=p.wins+p.losses+p.draws,rate=games?Math.round(p.wins/games*100):0;
 return `<dl class="rv-stats"><div><dt>Victoires</dt><dd>${fmt(p.wins)}</dd></div><div><dt>Défaites</dt><dd>${fmt(p.losses)}</dd></div><div><dt>Égalités</dt><dd>${fmt(p.draws)}</dd></div><div class="is-rate"><dt>Réussite</dt><dd>${rate}<small> %</small></dd></div></dl>`;}
function progressHTML(r,{label=true}={}){const next=r.next===null?null:rankedRank(r.next),left=next?r.next-r.elo:0,wins=Math.ceil(left/20);
 return `<div class="rv-progress${next?'':' is-max'}"><div class="rv-progress-ends"><span>${esc(rankTitle(r))}</span><span>${next?esc(rankTitle(next)):'Sommet'}</span></div>
  <div class="rv-bar" role="progressbar" aria-label="Progression vers le rang suivant" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r.progress}"><i style="--p:${r.progress/100}"></i><b aria-hidden="true"></b><b aria-hidden="true"></b><b aria-hidden="true"></b></div>
  ${label?`<p class="rv-progress-left">${next?`<b>${left}</b> Elo avant <b>${esc(rankTitle(next))}</b> · environ ${wins} victoire${wins>1?'s':''}`:'Division la plus haute : garde ta place.'}</p>`:''}</div>`;}
function bannerHTML(r){return `<div class="rv-banner" style="--rank-color:${r.color}"><span class="rv-banner-pole" aria-hidden="true"></span><div class="rv-banner-cloth">${speed}<div class="rv-banner-emblem">${rankedBadgeHTML(r)}</div><p class="rv-banner-tier">${esc(tierTitle(r.name))}</p><p class="rv-banner-div">Division ${roman(r.division)}</p></div>${seal('位','rv-banner-seal')}</div>`;}
 
function rankedQueueScopeHTML(data,waiting){const p=data?.profile||{},tier=Math.min(6,Math.floor(Math.max(0,Number(p.elo)||0)/300)),games=(p.wins||0)+(p.losses||0)+(p.draws||0),spread=waiting<60?0:waiting<180?1:2,name=i=>esc(tierTitle(rankedRanks[i].name));
 if(games<10&&waiting<45)return '<span>Adversaires recherchés</span> <b>Nouveaux joueurs de ton rang</b>';
 const lo=Math.max(0,tier-spread),hi=Math.min(6,tier+spread);return '<span>Adversaires recherchés</span> <b>'+name(lo)+'</b>'+(hi>lo?' → <b>'+name(hi)+'</b>':'');}
globalThis.rankedQueueScopeHTML=rankedQueueScopeHTML;
function ctaHTML(data,r){const queued=!!data?.queue,active=data?.match?.status==='active',ready=storyAvailableTeam().length===3,live=cloudIsLive()||globalThis.yuroRankedPreview===true,
 waiting=queued?Math.max(0,Math.floor((Date.now()-Date.parse(data.queue.joinedAt))/1000)):0,busy=rankedUI.busy;
 let body;
 if(active)body=`<p class="rv-cta-state is-live">${seal('戦','is-small')}Ton combat t’attend</p><button type="button" class="rv-go" data-ranked-resume><span>Reprendre mon combat</span><i aria-hidden="true">→</i></button>`;
 else if(queued)body=`<div class="rv-queue" role="status" aria-live="polite"><div class="rv-radar" aria-hidden="true"><i></i><i></i><span lang="ja">位</span></div><div class="rv-queue-copy"><b>Recherche d’un adversaire…</b><p>Un vrai joueur, pas de bot. D’abord ton rang, puis au plus 2 rangs d’écart.</p><p class="rv-queue-scope" data-ranked-queue-scope>${rankedQueueScopeHTML(data,waiting)}</p><small class="rv-queue-clock" data-ranked-queue-clock>${waiting} s d’attente</small></div></div>
  <button type="button" class="rv-cancel" data-ranked-cancel ${busy?'disabled':''}>Annuler la recherche</button>`;
 else body=`<p class="rv-cta-state">${seal('闘','is-small')}${ready?'Ta Squad est prête':'Squad incomplète'}</p><button type="button" class="rv-go" data-ranked-join ${!live||!ready||busy||rankedUI.loading||!data?'disabled':''}><span>${busy?'Connexion à l’arène…':!live?'Connexion Discord requise':!ready?'Compose une Squad de 3 cartes':'Chercher un adversaire'}</span><i aria-hidden="true">→</i></button>`;
 return `<div class="rv-cta${queued?' is-queued':active?' is-active':''}">${body}
  <ul class="rv-rules"><li><b class="is-win">+20</b><span>Elo par victoire</span></li><li><b class="is-loss">−${r.loss}</b><span>par défaite à ton rang</span></li><li><b>120 s</b><span>par tour</span></li></ul>
  <p class="rv-note">${globalThis.yuroRankedPreview===true?'Entraînement local contre des bots : aucun Elo ni récompense en ligne.':!live?'Aperçu local : les vrais combats Ranked sont disponibles sur le site en ligne.':'Sans auto-play ni vitesse ×2. Un abandon ou une longue absence compte comme une défaite.'}</p></div>`;}
function topHTML(){const d=typeof rankedStandingsUI!=='undefined'?rankedStandingsUI.data:null,players=(d?.players||[]).slice(0,5),me=d?.me;
 const row=p=>{const r=rankedRank(p.elo);return `<li class="rv-top-row${p.mine?' is-me':''}${p.position<=3?' is-podium place-'+p.position:''}"><span class="rv-top-pos">${p.position}</span><span class="rv-top-mini" aria-hidden="true">${rankedBadgeHTML(r,true)}</span><b class="rv-top-name">${esc(p.name)}${p.mine?'<em>Toi</em>':''}</b><span class="rv-top-elo">${fmt(p.elo)}<small> Elo</small></span></li>`;};
 return `<section class="rv-panel rv-top" aria-labelledby="rvTopTitle"><header class="rv-panel-head">${seal('番','is-small')}<div><h2 id="rvTopTitle">Haut du classement</h2><p>${d?fmt(d.total)+' joueurs classés':'Les meilleurs Elo de YURO'}</p></div></header>
  ${players.length?`<ol class="rv-top-list">${players.map(row).join('')}</ol>${me&&!players.some(p=>p.mine)?`<ol class="rv-top-list is-mine">${row(me)}</ol>`:''}`:`<p class="rv-top-empty">${d?'Personne n’est encore classé : la première place est libre.':'Ouvre le classement pour voir qui tient le sommet.'}</p>`}
  <button type="button" class="rv-link" data-ranked-tab="leaderboard">Voir le classement complet <i aria-hidden="true">→</i></button></section>`;}
function squadHTML(data){const queued=!!data?.queue,active=data?.match?.status==='active',n=storyAvailableTeam().length;
 return `<section class="rv-panel rv-squad" aria-labelledby="rvSquadTitle"><header class="rv-panel-head">${seal('隊','is-small')}<div><h2 id="rvSquadTitle">Ta Squad</h2><p>${n} carte${n>1?'s':''} sur 3 prêtes au combat</p></div><button type="button" class="rv-ghost" data-combat-mode="squad" ${queued||active?'disabled':''}>Modifier</button></header>${rankedTeamHTML()}${assistLineHTML(queued||active)}</section>`;}
 
function assistLineHTML(locked){const id=state.story?.assist,c=Number.isInteger(id)&&state.qty?.[id]>0&&!(state.story.team||[]).includes(id)&&typeof cardById==='function'?cardById(id):null,role=c&&typeof assistRoleOf==='function'?assistRoleOf(c):null,m=role&&typeof TECH_CATEGORIES!=='undefined'?TECH_CATEGORIES[role]:null,img=c?(typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image):'';
 return c&&role?`<button type="button" class="rv-assist" data-combat-mode="squad" style="--ac:${m?.color||'#ffd36a'}" ${locked?'disabled':''} aria-label="Assist : ${esc(c.name)}, ${esc(m?.label||role)}"><img class="rv-assist-art" src="${esc(img)}" alt=""><span><small>ASSIST</small><b>${esc(c.name)}</b></span><em><img src="assets/assist/${role}.webp" alt="">${esc(m?.label||role)}</em></button>`:`<button type="button" class="rv-assist is-empty" data-combat-mode="squad" ${locked?'disabled':''}><span><small>ASSIST</small><b>Aucun assist</b></span><em>Choisir dans Squad</em></button>`;}
function roadHTML(r){const cur=tierIndex(r);
 return `<section class="rv-panel rv-road" aria-labelledby="rvRoadTitle"><header class="rv-panel-head">${seal('賞','is-small')}<div><h2 id="rvRoadTitle">Route des rangs et récompenses de saison</h2><p>21 divisions de 100 Elo, de Givre à Calamité</p></div></header>
  <ol class="rv-road-list">${rankedRanks.map((t,i)=>`<li class="${i<cur?'is-done':i===cur?'is-here':'is-next'}" style="--rank-color:${t.color}">${rankedBadgeHTML(rankedRank(i*300+(i===cur?(r.division-1)*100:0)),true)}<b>${esc(tierTitle(t.name))}</b><small>${i*300}${i===6?'+':''} Elo</small><span class="rv-road-loss">défaite −${t.loss}</span>${i===cur?'<em>Tu es ici</em>':''}</li>`).join('')}</ol>
  <div class="rv-season"><span class="rv-stamp" lang="ja" aria-hidden="true">季</span><p><b>Fin de saison</b> Aucune récompense de fin de saison n’est annoncée pour l’instant. Ton emblème de rang et ta place au classement restent visibles de tous : c’est ta gloire.</p></div></section>`;}
function historyHTML(data){return `<section class="rv-panel rv-history" aria-labelledby="rvHistTitle"><header class="rv-panel-head">${seal('記','is-small')}<div><h2 id="rvHistTitle">Derniers duels classés</h2><p>Tes derniers combats classés</p></div><button type="button" class="rv-ghost" data-ranked-refresh ${rankedUI.loading?'disabled':''}>Actualiser</button></header>
  ${data?.history?.length?`<div class="rv-hist-list">${data.history.map(m=>{const delta=m.eloDelta?.[m.side]||0,draw=m.battle.winner==='draw',win=m.battle.winner===m.side;return `<div class="rv-hist-row ${win?'is-won':draw?'is-draw':'is-lost'}"><span class="rv-hist-stamp" lang="ja" aria-hidden="true">${draw?'分':win?'勝':'敗'}</span><span class="rv-hist-copy"><b>${draw?'Égalité':win?'Victoire':'Défaite'}</b><small>contre ${esc(m.names[1-m.side])} · ${new Date(m.createdAt).toLocaleDateString('fr-FR')}</small></span><strong>${delta>0?'+':''}${delta} Elo</strong></div>`;}).join('')}</div>`:'<p class="rv-top-empty">Ton premier combat classé ouvrira ton historique.</p>'}</section>`;}
rankedLobbyHTML=function(){const data=rankedUI.data,p=data?.profile||{elo:0,wins:0,losses:0,draws:0},r=rankedRank(p.elo);
 return `<div class="rv" data-rv-lobby style="--rank-color:${r.color}">
  <section class="rv-hero" aria-labelledby="rvRankTitle">${bannerHTML(r)}
   <div class="rv-hero-main"><div class="rv-id"><p class="rv-kicker"><span class="rv-live" aria-hidden="true"></span>Arène classée · duels en direct</p>
    <p class="rv-label">Ton rang</p><h1 id="rvRankTitle" class="rv-rank">${esc(rankTitle(r))}</h1><p class="rv-elo"><b>${fmt(p.elo)}</b> Elo</p></div>
    ${progressHTML(r)}${statsHTML(p)}</div>
   ${ctaHTML(data,r)}</section>
  <div class="rv-grid">${squadHTML(data)}${topHTML()}</div>
  ${roadHTML(r)}
  ${typeof rankedBackgroundPickerHTML==='function'?rankedBackgroundPickerHTML():''}
  ${historyHTML(data)}</div>`;};


rankedResultHTML=function(d){const draw=d.battle.winner==='draw',win=d.battle.winner===d.side,delta=d.eloDelta?.[d.side]||0,beforeElo=d.eloBefore?.[d.side]||0,before=rankedRank(beforeElo),after=rankedRank(beforeElo+delta);
 const stepB=Math.floor(before.floor/100),stepA=Math.floor(after.floor/100),up=stepA>stepB,down=stepA<stepB,tierUp=up&&before.name!==after.name;
 const cls=draw?'is-draw':win?'is-won':'is-lost';
 const change=up||down?`<div class="rv-end-change ${up?'is-up':'is-down'}"><p class="rv-end-change-title">${up?(tierUp?'Nouveau rang !':'Division supérieure !'):'Division perdue'}</p><div class="rv-end-emblems"><div class="rv-end-from" style="--rank-color:${before.color}">${rankedBadgeHTML(before,true)}<small>${esc(rankTitle(before))}</small></div><span class="rv-end-arrow" aria-hidden="true">${up?'→':'↘'}</span><div class="rv-end-to" style="--rank-color:${after.color}">${rankedBadgeHTML(after)}<b>${esc(rankTitle(after))}</b></div></div></div>`
  :`<div class="rv-end-change is-same"><div class="rv-end-emblems"><div class="rv-end-to" style="--rank-color:${after.color}">${rankedBadgeHTML(after)}<b>${esc(rankTitle(after))}</b></div></div></div>`;
 return `<section class="rv-end ${cls}" style="--rank-color:${after.color}" aria-labelledby="rvEndTitle"><div class="rv-end-card">${speed}
  <span class="rv-end-stamp" lang="ja" aria-hidden="true">${draw?'分':win?'勝':'敗'}</span>
  <p class="rv-end-eyebrow">${seal('位','is-small')}Combat classé terminé · contre <b>${esc(d.names[1-d.side])}</b></p>
  <h2 id="rvEndTitle" class="rv-end-title">${draw?'Égalité':win?'Victoire':'Défaite'}</h2>
  <p class="rv-end-elo ${delta>0?'is-plus':delta<0?'is-minus':''}"><b>${delta>0?'+':''}${delta}</b> Elo<small>${fmt(beforeElo)} → ${fmt(after.elo)}</small></p>
  ${change}
  ${progressHTML(after)}
  <button type="button" class="rv-go" data-ranked-back><span>Retour à l’arène</span><i aria-hidden="true">→</i></button></div></section>`;};


rankedPageTabsHTML=function(){return `<nav class="ranked-page-tabs rv-tabs" aria-label="Espace Ranked"><button type="button" data-ranked-tab="arena" aria-pressed="${rankedUI.tab==='arena'}"><span lang="ja" aria-hidden="true">闘</span>L’arène</button><button type="button" data-ranked-tab="leaderboard" aria-pressed="${rankedUI.tab==='leaderboard'}" ${rankedUI.data?.match?.status==='active'?'disabled':''}><span lang="ja" aria-hidden="true">番</span>Classement <small>Top 50</small></button></nav>`;};
if(typeof rankedStandingsHTML==='function'){
 const link=p=>p.pid&&!p.mine?` data-lb-player="${esc(p.pid)}" role="button" tabindex="0"`:'';
 const rowHTML=p=>{const r=rankedRank(p.elo),games=p.wins+p.losses+p.draws,rate=games?Math.round(p.wins/games*100):0;
  return `<article class="rv-row${p.mine?' is-me':''}${p.pid&&!p.mine?' is-link':''}"${link(p)}><span class="rv-row-pos">${p.position}</span><div class="rv-row-player">${rankedAvatarHTML(p)}<b>${esc(p.name)}${p.mine?'<em>Toi</em>':''}</b></div><div class="rv-row-rank" style="--rank-color:${r.color}">${rankedBadgeHTML(r,true)}<span>${esc(rankTitle(r))}</span></div><strong class="rv-row-elo">${fmt(p.elo)}<small> Elo</small></strong><span class="rv-row-rec"><b>${fmt(p.wins)} V</b><small>${rate} %</small></span></article>`;};
 rankedStandingsHTML=function(){const s=rankedStandingsUI,d=s.data,players=d?.players||[],podium=[players[1],players[0],players[2]].filter(Boolean);
  return `<section class="rv rv-board"><header class="rv-board-sign">${seal('番','is-big')}<div><p class="rv-kicker">Tableau d’honneur de l’arène</p><h1 class="rv-board-title">Classement Ranked</h1><p>Les meilleurs joueurs de YURO, classés par Elo puis par victoires.</p></div><p class="rv-board-count"><b>${d?fmt(d.total):'—'}</b><small>joueurs classés</small></p></header>
   <div class="rv-board-bar"><span><i class="rv-live" aria-hidden="true"></i>Classement global · Top 50</span><button type="button" class="rv-ghost" data-ranked-board-refresh ${s.loading?'disabled':''}>${s.loading?'Actualisation…':'↻ Actualiser'}</button></div>
   ${s.error?`<p class="ranked-error" role="status">${esc(s.error)}</p>`:''}
   ${players.length?`<div class="rv-podium">${podium.map(p=>{const r=rankedRank(p.elo);return `<article class="rv-pod place-${p.position}${p.mine?' is-me':''}${p.pid&&!p.mine?' is-link':''}" style="--rank-color:${r.color}"${link(p)}><span class="rv-pod-pole" aria-hidden="true"></span><div class="rv-pod-cloth"><span class="rv-pod-stamp" lang="ja" aria-hidden="true">${['金','銀','銅'][p.position-1]}</span><p class="rv-pod-place">${p.position===1?'1re place':p.position+'e place'}</p><div class="rv-pod-avatar">${rankedAvatarHTML(p)}</div><h2>${esc(p.name)}${p.mine?'<small>Toi</small>':''}</h2><p class="rv-pod-rank">${esc(rankTitle(r))}</p><strong>${fmt(p.elo)}<small> Elo</small></strong><p class="rv-pod-rec">${fmt(p.wins)} victoires</p></div></article>`;}).join('')}</div>`
    :`<div class="rv-panel rv-board-empty" role="status"><div class="rv-board-empty-emblem">${rankedBadgeHTML(rankedRank(1800))}</div><h2>${s.loading?'Chargement des champions…':'Le premier nom peut être le tien.'}</h2><p>Termine un combat Ranked pour entrer dans le classement.</p><button type="button" class="rv-go" data-ranked-tab="arena"><span>Entrer dans l’arène</span><i aria-hidden="true">→</i></button></div>`}
   ${d?.me?`<section class="rv-mine" aria-label="Ta place"><p class="rv-mine-label">${d.me.position<=50?'Ta place · tu es dans le top 50':'Ta place · le top 50 n’est plus loin'}</p>${rowHTML(d.me)}</section>`:''}
   ${players.length?`<section class="rv-table" aria-label="Classement Elo"><header><span>Place</span><span>Joueur</span><span>Rang</span><span>Elo</span><span>Victoires</span></header>${players.map(rowHTML).join('')}</section>`:''}
   <p class="rv-note">Seuls les joueurs ayant terminé au moins un match apparaissent. Les statistiques sont validées par le serveur.</p>
   ${d?.preview?'<p class="ranked-error">Aperçu local : les vrais classements seront chargés sur le site en ligne.</p>':''}</section>`;};
}

document.addEventListener('click',e=>{const a=e.target.closest?.('.rv [data-lb-player]');if(a&&typeof openSharedPlayerProfile==='function')openSharedPlayerProfile(a.dataset.lbPlayer);});
document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const a=e.target.closest?.('.rv [data-lb-player]');if(a&&typeof openSharedPlayerProfile==='function'){e.preventDefault();openSharedPlayerProfile(a.dataset.lbPlayer);}});
globalThis.yuroRankedV3={sync};
if(isRanked()&&typeof renderRanked==='function'){rankedUI.signature='';rankedUI.paintKey=null;renderRanked();}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"ranked-v3.js");}
/* battle-pass.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof BP_SEASON==='undefined')return;
 if(typeof headings!=='undefined')headings.battlepass=['PASSE DE COMBAT · 戦券','Passe de combat','Monte de niveau avec les missions du passe et récupère des récompenses.'];
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fr=n=>Number(n||0).toLocaleString('fr-FR');
 let busy=false,help=false,premiumInfo=false,giftOpen=false,tab='rewards',mtab='daily';
 const game=()=>typeof state!=='undefined'?state:null;
 const st=()=>bpState(game());
 const card=id=>{try{return typeof cardById==='function'?cardById(id):null;}catch{return null;}};
 
 
 
 
 const keyCard=k=>{try{const list=typeof allCards!=='undefined'?allCards:typeof cards!=='undefined'?cards:[];return list.find(c=>c&&c.catalogKey===k)||null;}catch{return null;}};
 const previewCard=x=>{try{if(x.cardKey){const c=keyCard(x.cardKey);if(c)return c;}const nm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();const n=nm(x.name),list=typeof allCards!=='undefined'?allCards:typeof cards!=='undefined'?cards:[];const same=list.filter(c=>c.series===x.series&&nm(c.name).startsWith(n));return same.find(c=>c.rarity===x.rarity)||same[0]||card(x.preview);}catch{return card(x.preview);}};
 const art=c=>{try{return typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image;}catch{return c?.image||'';}};
 const thumb=c=>{const u=String(art(c)||'');return /\/card-art\/[0-9a-f]+\.webp$/.test(u)?u.replace('/card-art/','/card-art/t/'):u;};
 const rarColOf=r=>(typeof rarityColors!=='undefined'&&rarityColors[r])||'#a49c8c';
 const rarCode=r=>r==='Transcendant'?'TRS':typeof rarityLabel==='function'?rarityLabel(r):r;
 function timeLeft(now=Date.now()){
  const before=now<BP_SEASON.start,ms=(before?BP_SEASON.start:BP_SEASON.end)-now;if(before&&ms>0){const d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000);return 'commence dans '+(d>0?d+' j '+h+' h':h+' h '+Math.floor(ms%3600000/60000)+' min');}if(ms<=0)return 'saison terminée';
  const d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000),m=Math.floor(ms%3600000/60000);
  return d>0?`${d} j ${h} h`:h>0?`${h} h ${m} min`:`${m} min`;}
 function info(){const b=st(),lv=bpLevel(b.xp),max=lv>=BP_MAX_LEVEL,cur=max?BP_XP_PER_LEVEL:b.xp%BP_XP_PER_LEVEL;return {b,lv,max,cur,pct:Math.round(100*cur/BP_XP_PER_LEVEL),ready:bpClaimable(game()).length};}
 
 function cardInfo(r){
  if(r.cardKey){const c=keyCard(r.cardKey);if(c)return {id:c.id,name:c.name,series:c.series,rarity:c.rarity,img:thumb(c),full:art(c),soon:false};}
  if(Number.isSafeInteger(r.card)){const c=card(r.card);return c?{id:c.id,name:c.name,series:c.series,rarity:c.rarity,img:thumb(c),full:art(c),soon:false}:null;}
  if(r.cardSoon){const s=r.cardSoon,p=previewCard(s);return {name:s.name,series:s.series,rarity:s.rarity,img:p?thumb(p):'',full:p?art(p):'',soon:true};}
  return null;}

 
 const BP_ECO_UI=[['shards','assets/ui/story-map/eclat-etoile.webp','éclat d’étoile','éclats d’étoile','#ffd86b'],['powder','assets/ui/story-map/poudre.webp','poudre','poudres','#c9b6ff'],['modules','assets/module-chip.webp','module','modules','#7fe0ff'],['tickets','assets/ui/story-map/ticket-abysse.webp','ticket d’Abysse','tickets d’Abysse','#ff7a9a'],['resets','assets/ui/ico-refresh.webp','reset de module','resets de module','#9fe7b5']];
 const COS={title:['Titre','称'],frame:['Cadre de profil','框'],resource:['Ressource','資']};
 function items(r){const out=[];const c=cardInfo(r);
  if(c)out.push({kind:'card',c,col:rarColOf(c.rarity),qty:rarCode(c.rarity),label:c.name+(c.soon?' (à venir)':'')});
  if(r.cosmetic){const [t,k]=COS[r.cosmetic.type]||COS.resource,tt=r.cosmetic.type==='title'&&r.cosmetic.id&&typeof yuroTitleById==='function'?yuroTitleById(r.cosmetic.id):null,ff=r.cosmetic.type==='frame'&&r.cosmetic.id&&typeof yuroFrameById==='function'?yuroFrameById(r.cosmetic.id):null;out.push({kind:'cos',type:r.cosmetic.type,k,col:'#c9a7ff',qty:t,label:(tt?'Titre « '+tt.name+' »':ff?'Cadre « '+ff.name+' »':r.cosmetic.name),title:tt,frame:ff});}
  if(r.ki)out.push({kind:'ki',img:'assets/ki-orb.webp',col:'#8fb7ff',qty:fr(r.ki),label:fr(r.ki)+' ki'});
  if(r.boosters)out.push({kind:'booster',img:'assets/ui/pack-multivers.webp',col:'#6fd0ff',qty:'×'+r.boosters,label:r.boosters+' booster'+(r.boosters>1?'s':'')+' Multivers'});
  if(r.eclipse)out.push({kind:'eclipse',img:'assets/ui/pack-eclipse.webp',col:'#b58cff',qty:'×'+r.eclipse,label:r.eclipse+' booster'+(r.eclipse>1?'s':'')+' Éclipse'});
   
  for(const [k,img,one,many,col] of BP_ECO_UI)if(r[k])out.push({kind:'eco',img,col,qty:'×'+fr(r[k]),label:fr(r[k])+' '+(r[k]>1?many:one)});
  return out;}
 function itemHTML(x,main){
  let vis;
  if(x.kind==='card')vis=`<span class="bp-art">${x.c.img?`<img src="${esc(x.c.img)}" alt="" loading="lazy" draggable="false">`:''}<em class="bp-rar">${esc(x.qty)}</em></span>`;
  else if(x.kind==='cos'&&x.frame?.image)vis=`<span class="bp-cos-frame"><img src="${esc(x.frame.image)}" alt="" draggable="false"></span>`; 
  else if(x.kind==='cos'&&x.title?.image)vis=`<span class="bp-cos-title">${typeof yuroTitleBadge==='function'?yuroTitleBadge(x.title,'m'):''}</span>`; 
  else if(x.kind==='cos')vis=`<span class="bp-cos is-${esc(x.type)}" aria-hidden="true"><b lang="ja">${x.k}</b></span>`;
  else vis=`<img src="${esc(x.img)}" alt="" loading="lazy" draggable="false">`;
  return `<span class="bp-item k-${x.kind}${x.title?.image?' k-title':''}${x.frame?.image?' k-frame':''}${main?' is-main':''}" style="--rc:${x.col}" title="${esc(x.label)}"><span class="bp-ico">${vis}</span><span class="bp-qty">${esc(x.kind==='card'?x.c.name:x.qty)}</span></span>`;}
 function cell(track,lv,o){
  const r=BP_REWARDS[lv-1][track],shared=typeof BP_SHARED_CARD!=='undefined'&&BP_SHARED_CARD.includes(lv),list=items(r).filter(x=>!(shared&&x.kind==='card')),got=(track==='free'?o.b.f:o.b.p).includes(lv),reached=lv<=o.lv,locked=track==='premium'&&!o.b.premium,soon=bpRewardSoon(r),can=reached&&!got&&!locked&&!soon;
  const cls=['bp-cell','is-'+track,got?'is-got':'',can?'is-ready':'',!reached?'is-far':'',locked?'is-locked':'',soon?'is-soon':''].filter(Boolean).join(' ');
  const label=list.map(x=>x.label).join(' + ')+(got?' · récupéré':soon?' · bientôt disponible':locked?' · Voie premium':!reached?' · niveau '+lv:'');
  return `<button type="button" class="${cls}" ${can?`data-bp-claim="${track}:${lv}"`:''} title="${esc(label)}" aria-label="${esc(label)}">
   <span class="bp-items n${Math.min(list.length,4)}">${list.map((x,i)=>itemHTML(x,i===0&&list.length>1)).join('')}</span>
   ${got?'<span class="bp-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>':''}
   ${locked&&!got?'<span class="bp-lock" aria-hidden="true"><img src="assets/ui/ico-lock2.webp" alt="" draggable="false"></span>':''}
   ${soon&&!got?'<span class="bp-soon-tag">Bientôt</span>':''}
   ${can?'<span class="bp-take">Récupérer</span>':''}</button>`;}
 function column(lv,o,pin){
  const big=BP_REWARDS[lv-1].big;
  return `<div class="bp-col${typeof BP_SHARED_CARD!=='undefined'&&BP_SHARED_CARD.includes(lv)?' has-bigcard':''}${lv<=o.lv?' is-reached':''}${lv===o.lv?' is-current':''}${big?' is-big':''}${pin?' is-pin':''}" data-bp-lv="${lv}">
   <header aria-label="Niveau ${lv}"><i aria-hidden="true">‹</i><span>${lv}</span><i aria-hidden="true">›</i></header>
   ${cell('free',lv,o)}<span class="bp-sep" aria-hidden="true"><i>✦</i></span>${cell('premium',lv,o)}${bigCard(lv,o)}</div>`;}
 
 function bigCard(lv,o){if(typeof BP_SHARED_CARD==='undefined'||!BP_SHARED_CARD.includes(lv))return '';const c=cardInfo(BP_REWARDS[lv-1].free);if(!c)return '';
  const got=o.b.f.includes(lv);return `<div class="bp-bigcard${got?' is-got':''}${lv<=o.lv?' is-reached':''}"${c.id!=null?` data-bp-card="${c.id}" role="button" tabindex="0"`:''} style="--rc:${rarColOf(c.rarity)}" title="${esc(c.name+' · '+rarCode(c.rarity)+' · les deux voies')}">${itemHTML({kind:'card',c,col:rarColOf(c.rarity),qty:rarCode(c.rarity),label:c.name},true)}<span class="bp-bigcard-tag">Les deux voies</span>${got?'<span class="bp-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>':''}</div>`;}
 function nextPin(o){const big=BP_BIG.find(n=>n>o.lv);return big||BP_MAX_LEVEL;}
 const giftSVG='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 20h32v22H8zM6 13h36v7H6zM24 13v29" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 13c-4-7-12-7-12-2 0 3 6 2 12 2zm0 0c4-7 12-7 12-2 0 3-6 2-12 2z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/></svg>';
 const crestSVG='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l5 9 10-2-3 10 8 6-9 5 1 10-10-4-6 8-6-8-10 4 1-10-9-5 8-6-3-10 10 2z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="26" r="7" fill="currentColor" opacity=".9"/></svg>';
 function showcase(o){
  const f=BP_SEASON.featured,p=previewCard(f),col=rarColOf(f.rarity),bigF=BP_REWARDS[BP_MAX_LEVEL-1];
  return `<aside class="bp-show" style="--rc:${col}">
   <div class="bp-show-tag"><span>Récompense ultime</span><b>Niv. ${BP_MAX_LEVEL}</b></div>
   <div class="bp-show-name"><em class="bp-show-rar">${esc(rarCode(f.rarity))}</em><b>${esc(f.name)}</b><small>${esc(f.series)}</small></div>
   <ul class="bp-show-list">
    <li><i class="is-free"></i>Voie libre<span>${esc(f.name)} ${esc(rarCode(f.rarity))} · ${fr(bigF.free.ki)} ki · ${bigF.free.boosters} boosters</span></li>
    <li><i class="is-prem"></i>Voie premium<span>+ ${fr(bigF.premium.ki)} ki${bigF.premium.boosters?` · ${bigF.premium.boosters} boosters`:""}</span></li></ul>
   ${o.b.premium?'<div class="bp-unlock is-on">'+crestSVG+'Voie premium active</div>'
    :`<button type="button" class="bp-unlock" data-bp-pay>${crestSVG}Débloquer pour ${price()}</button>`}
  </aside>`;}
 
 
 
 
 const BP_THEMES=['astral','yuro','argent'];
 const theme=()=>BP_THEMES.includes(globalThis.bpTheme)?globalThis.bpTheme:'astral';
 const compassSVG='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M34 14a38 38 0 1 0 50 50 32 32 0 1 1-50-50Z" fill="#5d4fa6" opacity=".75"/><circle cx="50" cy="50" r="30" fill="none" stroke="#fff" stroke-width="1.4" opacity=".75"/><circle cx="50" cy="50" r="25" fill="#6f62b8" opacity=".55"/><path d="M50 14 55 45 86 50 55 55 50 86 45 55 14 50 45 45Z" fill="#fff"/><path d="M50 28 53 47 72 50 53 53 50 72 47 53 28 50 47 47Z" transform="rotate(45 50 50)" fill="#fff" opacity=".85"/><circle cx="50" cy="50" r="4" fill="#fff"/></svg>';
 const sunSVG='<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#fff6cf">'+Array.from({length:24},(_,i)=>`<path transform="rotate(${i*15} 50 50)" d="M50 3 52 14 48 14Z" opacity="${i%2?'.6':'1'}"/>`).join('')+'</g><circle cx="50" cy="50" r="35" fill="none" stroke="#fff" stroke-width="2"/><circle cx="50" cy="50" r="31" fill="none" stroke="#fff3c4" stroke-width="1" stroke-dasharray="1.5 2.5"/><g fill="#fff">'+Array.from({length:8},(_,i)=>`<path transform="rotate(${i*45} 50 50)" d="M50 8 54 20 50 26 46 20Z"/>`).join('')+'</g><circle cx="50" cy="50" r="21" fill="#f7d98a" stroke="#fff" stroke-width="1.6"/><path d="M58 36a16 16 0 1 0 0 28 13 13 0 1 1 0-28Z" fill="#fff" opacity=".95"/><path d="M50 30 52.5 47.5 70 50 52.5 52.5 50 70 47.5 52.5 30 50 47.5 47.5Z" fill="#fff"/><path d="M50 38 51.5 48.5 62 50 51.5 51.5 50 62 48.5 51.5 38 50 48.5 48.5Z" transform="rotate(45 50 50)" fill="#fff" opacity=".85"/><circle cx="50" cy="50" r="4" fill="#fff"/></svg>';
 const hourglass='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
 
 function res(){const g=game()||{},n=v=>Number.isSafeInteger(v)&&v>0?v:0;
  return [['assets/ki-orb.webp',fr(n(g.ki)),'ki']]
   .map(([img,v,l])=>`<span title="${esc(v+' '+l)}"><b>${v}</b><img src="${img}" alt="" draggable="false"></span>`).join('');}
 function html(){
  const o=info(),f=BP_SEASON.featured,p=previewCard(f),pin=nextPin(o),col=rarColOf(f.rarity);
  
  
  const words=String(typeof yuroT==='function'?yuroT(BP_SEASON.title):BP_SEASON.title).split(' ');const half=Math.ceil(words.length/2);
  return `<section class="bp3${o.b.premium?' is-premium':''}" data-bp-theme="${theme()}" aria-label="Passe de combat">
   <div class="bp3-bg" aria-hidden="true"><i class="bp3-map"></i></div>
   <aside class="bp3-hero" style="--rc:${col}">
    ${p?`<img class="bp3-hero-art" src="${esc(art(p))}" alt="" draggable="false">`:''}<i class="bp3-hero-fade" aria-hidden="true"></i>
    <header class="bp3-brand"><button type="button" class="bp-back" data-bp-back aria-label="Retour à l’accueil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
     <div><b>Passe de combat</b><small>Battle Pass · ${esc(BP_SEASON.name)}</small></div></header>
    <div class="bp3-plate"><em>${esc(rarCode(f.rarity))}</em><div><b>${esc(f.name)}</b><span aria-hidden="true">★★★★★</span><small>Récompense ultime · Niv. ${BP_MAX_LEVEL}</small></div></div>
    <div class="bp3-season" role="heading" aria-level="1" data-no-i18n><span>${esc(words.slice(0,half).join(' '))}</span><span>${esc(words.slice(half).join(' '))}</span></div>
    <div class="bp3-time">${hourglass}<span>${esc(timeLeft())}</span></div>
   </aside>
   <div class="bp3-main">
    <div class="bp3-res">${res()}</div>
    <div class="bp3-hud">
     <div class="bp3-lv"><small>Niv.</small><b>${o.lv}</b></div>
     <div class="bp3-xp"><div class="bp3-xp-row"><span>XP <b>${o.max?'MAX':fr(o.cur)+'/'+fr(BP_XP_PER_LEVEL)}</b></span><span>${missionHint()}</span></div><i class="bp3-bar"><em style="width:${o.pct}%"></em></i></div>
     <button type="button" class="bp3-gold is-small" data-bp-help>Règles</button>
    </div>
    ${tab==='missions'?missionsHTML():`<div class="bp3-board">
     <div class="bp3-rail">
      <div class="bp3-lane is-free"><b>Voie libre</b><span class="bp3-emb"><img src="assets/battle-pass/emblem-free.webp" alt="" draggable="false"></span><small>Free pass</small></div>
      <div class="bp3-lane is-prem${o.b.premium?' is-on':''}"><small class="bp3-tk-top">${o.b.gf?'Offert par '+esc(o.b.gf):'Premium pass'}</small><b>Voie premium</b><span class="bp3-emb"><img src="assets/battle-pass/emblem-premium.webp" alt="" draggable="false"></span><svg class="bp3-arch" viewBox="0 0 160 80" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="bpArchClip"><path d="M5 0V62H38.3A47 26 0 0 0 121.7 62H155V0Z"/></clipPath></defs><g clip-path="url(#bpArchClip)" fill="none" stroke="#fff8dc" stroke-linecap="round">${Array.from({length:21},(_,i)=>{const a=Math.PI*(i+1)/22,c=Math.cos(a),n=Math.sin(a);return `<path d="M${(80-46*c).toFixed(1)} ${(72-36*n).toFixed(1)}L${(80-90*c).toFixed(1)} ${(72-80*n).toFixed(1)}" stroke-width=".7" opacity=".6"/>`;}).join("")}<path d="M34 72A46 36 0 0 1 126 72" stroke-width="1.2" opacity=".95"/><path d="M27 72A53 43 0 0 1 133 72" stroke-width=".9" stroke-dasharray="1 3" opacity=".8"/></g><path d="M5 0V62H38.3A47 26 0 0 0 121.7 62H155V0" fill="none" stroke="#fff8dc" stroke-width="1" opacity=".9"/><path d="M80 31 83.5 36 80 41 76.5 36Z" fill="#fff8dc"/><circle cx="80" cy="73" r="2.6" fill="#fff8dc" opacity=".9"/></svg>${o.b.premium?'':'<i class="bp3-tk-lock" aria-label="Verrouillée"><img src="assets/ui/ico-lock2.webp" alt="" draggable="false"></i>'}</div>
      <i class="bp3-perf" aria-hidden="true"></i>
     </div>
     <div class="bp2-track bp3-track" id="bpTrack" tabindex="0" aria-label="Niveaux du passe">${BP_REWARDS.map(r=>column(r.lv,o,false)).join('')}</div>
     <div class="bp3-pin">${column(pin,o,true)}</div>
    </div>`}
    <footer class="bp3-foot">
     <div class="bp3-tabs" role="tablist"><button type="button" class="${tab==='rewards'?'is-on':''}" role="tab" aria-selected="${tab==='rewards'}" data-bp-tab="rewards">Récompenses${tab!=='rewards'&&o.ready?'<i class="bp3-dot" aria-hidden="true"></i>':''}</button><button type="button" class="${tab==='missions'?'is-on':''}" role="tab" aria-selected="${tab==='missions'}" data-bp-tab="missions">Missions${tab!=='missions'&&mReady().length?'<i class="bp3-dot" aria-hidden="true"></i>':''}</button></div>
     <button type="button" class="bp3-gift" data-bp-gift title="Offrir la Voie premium à un joueur" aria-label="Offrir la Voie premium à un joueur"><i class="bpm-mask" style="--ic:url(assets/battle-pass/gift.webp)" aria-hidden="true"></i></button>
     ${o.b.premium?'':`<button type="button" class="bp3-gold bp-pay" data-bp-pay>Débloquer pour ${price()}</button>`}
     ${tab==='missions'?`<button type="button" class="bp3-gold bp-claim-all" data-bp-mission="all" ${mReady().length&&!busy?'':'disabled'}>Tout réclamer${mReady().length?` <b>${mReady().length}</b>`:''}</button>`
      :`<button type="button" class="bp3-gold bp-claim-all" data-bp-claim-all ${o.ready&&!busy?'':'disabled'}>Tout récupérer${o.ready?` <b>${o.ready}</b>`:''}</button>`}
    </footer>
   </div>
   ${help?helpHTML():''}${premiumInfo?premiumHTML(o):''}${giftOpen?giftHTML():''}
  </section>`;}
 function helpHTML(){return `<div class="bp-modal" role="dialog" aria-label="Règles du passe"><div class="bp-modal-box">
  <header><small>RÈGLES · 規則</small><h2>Comment ça marche</h2><button type="button" data-bp-help aria-label="Fermer">×</button></header>
  <ul class="bp-rules">
   <li><b>+${fr(mTotal('daily'))} XP</b><span>par jour : ouvre ${G('d-pack')} boosters, gagne ${G('d-story')} combats en Histoire, ${G('d-raid')} en Raid et ${G('d-farm')} dans la Salle du temps, et ${G('d-pvp')} combats Ranked</span></li>
   <li><b>+${fr(mTotal('weekly'))} XP</b><span>par semaine : ${G('w-pack')} boosters, ${G('w-story')} victoires en Histoire, ${G('w-raid')} en Raid, ${G('w-farm')} dans la Salle du temps et ${G('w-pvp')} en Ranked</span></li>
   <li><b>+${fr(mTotal('season'))} XP</b><span>une fois par saison : réclame des missions quotidiennes et hebdo, et fais ${BP_FULL_DAY} missions quotidiennes le même jour pendant 7 jours</span></li>
   <li><b>${fr(BP_XP_PER_LEVEL)} XP</b><span>par niveau, jusqu’au niveau ${BP_MAX_LEVEL}</span></li></ul>
  <p>Seules les missions du passe donnent de l’XP : les quêtes n’en donnent pas. En faisant toutes les missions, tu atteins le niveau ${BP_MAX_LEVEL} en 2 semaines. À un rythme tranquille (${BP_FULL_DAY} missions quotidiennes par jour, sans le Ranked), compte environ 3 semaines.</p>
  <p>Grandes cases aux niveaux ${BP_BIG.join(' et ')} : une carte LR, du ki et des boosters. La Voie premium donne encore plus de ressources à chaque niveau. Tout repart à zéro à chaque saison.</p>
  <button type="button" class="bp-modal-go" data-bp-tab="missions">Voir les missions</button></div></div>`;}
 function premiumHTML(o){const admin=globalThis.yuroAdminAccess===true,f=BP_SEASON.featured;return `<div class="bp-modal" role="dialog" aria-label="Voie premium"><div class="bp-modal-box is-prem">
  <header><small>VOIE PREMIUM · 極</small><h2>Débloquer la Voie premium</h2><button type="button" data-bp-premium aria-label="Fermer">×</button></header>
  <p>Une récompense en plus à chaque niveau : titres et cadres de profil exclusifs, ressources, boosters Éclipse et plus de ki, et une deuxième ${esc(f.name)} ${esc(rarCode(f.rarity))} au niveau ${BP_MAX_LEVEL}.</p>
  <button type="button" class="bp3-gold bp-pay" data-bp-pay>Débloquer pour ${price()}</button>
  <p class="bp-soon">Paiement sécurisé par Stripe. Tu reviens ici automatiquement après le paiement.</p>
  ${admin?'<button type="button" class="bp-modal-go" data-bp-grant>Activer pour mon compte (admin)</button>':''}</div></div>`;}
 const price=()=>(BP_PREMIUM_PRICE_CENTS/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
 
 async function payStart(){
  try{if(typeof flushCloudSave==='function')await flushCloudSave();
   const r=await fetch('/api/battle-pass/checkout',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({lang:globalThis.yuroLang||'fr'}),signal:AbortSignal.timeout(20000)});
   const d=await r.json().catch(()=>({}));if(!r.ok||!d.url)throw Error(d.error||'Paiement indisponible. Réessaie dans un instant.');
   location.href=d.url;
  }catch(e){notify(e.message||'Paiement indisponible.');document.querySelectorAll('[data-bp-pay]').forEach(b=>b.disabled=false);}}
 async function payConfirm(sessionId,tries=0){
  try{const r=await fetch('/api/battle-pass/confirm',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId}),signal:AbortSignal.timeout(20000)});
   const d=await r.json().catch(()=>({}));
   if(r.status===402&&tries<4){setTimeout(()=>payConfirm(sessionId,tries+1),2500);return;}
   if(!r.ok)throw Error(d.error||'Vérification du paiement impossible.');
   if(d.gift){notify(d.granted?`Cadeau envoyé : ${d.to} a maintenant la Voie premium. Merci !`:`${d.to} avait déjà la Voie premium : écris-nous pour être remboursé.`);giftOpen=false;if(typeof view!=='undefined'&&view==='battlepass')render();return;}
   if(d.save){if(typeof questApplyServerSave==='function')await questApplyServerSave(d);else if(typeof cloudReplaceAndReload==='function')await cloudReplaceAndReload(d,{explicit:true});}
   notify('Merci ! La Voie premium est débloquée.');premiumInfo=false;if(typeof view!=='undefined'&&view==='battlepass')render();
  }catch(e){notify(e.message||'Vérification du paiement impossible.');}}
 function payReturn(){const u=new URL(location.href),id=u.searchParams.get('bp_session'),cancel=u.searchParams.has('bp_cancel');if(!id&&!cancel)return;
  u.searchParams.delete('bp_session');u.searchParams.delete('bp_cancel');history.replaceState(null,'',u.pathname+u.search+u.hash);
  if(cancel){notify('Paiement annulé : rien n’a été débité.');return;}
  const go=()=>{if(typeof cloudSaveState!=='undefined'&&cloudSaveState.configured&&!cloudSaveState.revision&&!cloudSaveState.error){setTimeout(go,500);return;}payConfirm(id);};setTimeout(go,800);}

 
 

 let lastHTML='';
 function render(opts={}){
  const host=document.getElementById('viewRoot');if(!host)return;
  document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');
  const shown=!!host.querySelector('.bp3'),h=html();
  if(shown&&!opts.anim&&!opts.force&&h===lastHTML)return;
  if(shown&&giftOpen&&!opts.anim&&!opts.force)return; 
  lastHTML=h;
  const old=document.getElementById('bpTrack'),keep=old?old.scrollLeft:null;
  host.innerHTML=h;giftSeen();if(shown&&!opts.anim)host.querySelector('.bpm')?.classList.add('bpm-quiet');
  fit();paintButtons();
  const t=document.getElementById('bpTrack');if(!t)return;
  
  if(keep!==null){t.style.scrollBehavior='auto';t.scrollLeft=keep;t.style.scrollBehavior='';}
  else requestAnimationFrame(()=>{const o=info(),ready=bpClaimable(game()).map(x=>x.lv),first=ready.length?Math.min(...ready):o.lv,col=t.querySelector(`[data-bp-lv="${Math.max(1,first-1)}"]`);if(col){t.style.scrollBehavior='auto';t.scrollLeft=Math.max(0,col.offsetLeft-t.offsetLeft);t.style.scrollBehavior='';}syncPin();});
  requestAnimationFrame(syncPin);
 }
 
 
 function syncPin(){const t=document.getElementById('bpTrack'),box=document.querySelector('#viewRoot .bp3-pin');if(!t||!box)return;
  const o=info(),tr=t.getBoundingClientRect(),edge=Math.min(tr.right,box.getBoundingClientRect().left);
  let want=BP_MAX_LEVEL;for(const lv of BP_BIG){if(lv<=o.lv&&lv!==BP_MAX_LEVEL)continue;const c=t.querySelector(`[data-bp-lv="${lv}"]`);if(!c){want=lv;break;}const r=c.getBoundingClientRect();if(r.left>=edge-8){want=lv;break;}}
  const cur=box.querySelector('[data-bp-lv]');if(cur&&Number(cur.dataset.bpLv)===want)return;box.innerHTML=column(want,o,true);}
 document.addEventListener('scroll',e=>{if(e.target?.id==='bpTrack')syncPin();},{capture:true,passive:true});
 addEventListener('resize',()=>{if(typeof view!=='undefined'&&view==='battlepass')syncPin();});
 
 function fit(){const el=document.querySelector('#viewRoot .bp3');if(!el)return;const top=Math.max(0,el.getBoundingClientRect().top+scrollY);el.style.setProperty('--bp-h',Math.max(600,innerHeight-top)+'px');}
 addEventListener('resize',()=>{if(typeof view!=='undefined'&&view==='battlepass'){fit();paintButtons();}});
 
 const BPG_SEG={o:[[26,.5],[15,.5,11,9,10,16],[9,22,6,26,.5,28],[6,30,9,34,10,40],[11,47,15,55.5,26,55.5]],
  b:[[26.5,4],[17.5,4,14,11,13,17],[12,22.5,9.5,26,5,28],[9.5,30,12,33.5,13,39],[14,45,17.5,52,26.5,52]],
  i:[[27,7],[19.5,7,16.5,13,15.6,18],[14.8,23,13,26.4,9.5,28],[13,29.6,14.8,33,15.6,38],[16.5,43,19.5,49,27,49]]};
 function bpgPath(seg,W,s){const L=(x,y)=>`${(x*s).toFixed(2)} ${(y*s).toFixed(2)}`,R=(x,y)=>`${(W-x*s).toFixed(2)} ${(y*s).toFixed(2)}`;
  const y0=seg[0][1],y1=seg[4][5];let d=`M${L(44,y0)}L${R(44,y0)}L${R(seg[0][0],y0)}`;
  for(let k=1;k<5;k++){const c=seg[k];d+=`C${R(c[0],c[1])} ${R(c[2],c[3])} ${R(c[4],c[5])}`;}
  d+=`L${R(44,y1)}L${L(44,y1)}L${L(seg[4][4],seg[4][5])}`;
  const pts=[seg[0].slice(0,2),...seg.slice(1).map(c=>c.slice(4,6))];
  for(let k=4;k>=1;k--){const c=seg[k],e=pts[k-1];d+=`C${L(c[2],c[3])} ${L(c[0],c[1])} ${L(e[0],e[1])}`;}
  return d+'Z';}
 function paintButtons(){document.querySelectorAll('.bp3 .bp3-gold').forEach(b=>{
  const w=b.offsetWidth,h=b.offsetHeight;if(!w||!h)return;const key=w+'x'+h;if(b.dataset.bpg===key)return;b.dataset.bpg=key;
  const H=h+8,s=H/56,cw=44*s,W=w+2*cw-2*s*2,lav=b.classList.contains('is-prem');
  const c=lav?{t0:'#f1edff',t1:'#d3cbf5',b0:'#b9aee8',b1:'#9b8ed7',ln:'#ffffff',ed:'#8d82c8',hl:'#ffffff'}:{t0:'#f8e294',t1:'#edcb6a',b0:'#ddb453',b1:'#c99a3c',ln:'#fff2c0',ed:'#b8923f',hl:'#fffbe8'};
  const id='bpg'+Math.random().toString(36).slice(2,7);
  const deco=side=>{const X=x=>side?(W-x*s):(x*s),Y=y=>y*s,sx=side?-1:1;
   return `<path d="M${X(32.8)} ${Y(14.8)}A${14*s} ${14*s} 0 0 ${side?1:0} ${X(32.8)} ${Y(41.2)}" fill="none" stroke="${c.ln}" stroke-width="${.8*s}" opacity=".85"/>
   <path d="M${X(35)} ${Y(12)}A${17*s} ${17*s} 0 0 ${side?1:0} ${X(35)} ${Y(44)}" fill="none" stroke="${c.ln}" stroke-width="${1.1*s}" stroke-dasharray="${.4*s} ${2.6*s}" stroke-linecap="round" opacity=".9"/>
   <path d="M${X(12)} ${Y(28)}H${X(42)}" stroke="${c.ln}" stroke-width="${.6*s}" opacity=".7"/>
   <path d="M${X(9.5)} ${Y(24)}L${X(13.5)} ${Y(28)} ${X(9.5)} ${Y(32)} ${X(5.5)} ${Y(28)}Z" fill="${c.hl}"/>`;};
  const svg=`<svg class="bpg-bg" viewBox="0 0 ${W.toFixed(2)} ${H}" width="${W.toFixed(2)}" height="${H}" aria-hidden="true"><defs>
   <linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="${4*s}" x2="0" y2="${52*s}"><stop offset="0" stop-color="${c.t0}"/><stop offset=".495" stop-color="${c.t1}"/><stop offset=".505" stop-color="${c.b0}"/><stop offset="1" stop-color="${c.b1}"/></linearGradient>
   <radialGradient id="${id}h" cx=".5" cy="0" r=".5" gradientTransform="matrix(.5 0 0 1 .25 0)"><stop offset="0" stop-color="${c.hl}" stop-opacity=".95"/><stop offset="1" stop-color="${c.hl}" stop-opacity="0"/></radialGradient>
   <pattern id="${id}d" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".55" fill="#fff" opacity=".35"/></pattern></defs>
   <path d="${bpgPath(BPG_SEG.o,W,s)}" fill="#141826" stroke="${c.ed}" stroke-width="${s}"/>
   <path d="${bpgPath(BPG_SEG.b,W,s)}" fill="url(#${id}g)"/><path d="${bpgPath(BPG_SEG.b,W,s)}" fill="url(#${id}d)"/><path d="${bpgPath(BPG_SEG.b,W,s)}" fill="url(#${id}h)"/>
   <path d="${bpgPath(BPG_SEG.i,W,s)}" fill="none" stroke="${c.ln}" stroke-width="${.9*s}"/>${deco(0)}${deco(1)}</svg>`;
  b.querySelector(':scope>.bpg-bg')?.remove();b.insertAdjacentHTML('afterbegin',svg);
  const g=b.firstElementChild;g.style.left=(-(cw-2*s))+'px';g.style.top='-4px';});}
 
 
 function modal(){const sec=document.querySelector('#viewRoot .bp3');if(!sec){render();return;}
  sec.querySelectorAll(':scope>.bp-modal').forEach(m=>{if(m.classList.contains('is-closing'))return;m.classList.add('is-closing');setTimeout(()=>m.remove(),200);});
  const h=help?helpHTML():premiumInfo?premiumHTML(info()):giftOpen?giftHTML():'';if(h){sec.insertAdjacentHTML('beforeend',h);paintButtons();}}
 
 document.addEventListener('pointerdown',e=>{if(typeof view==='undefined'||view!=='battlepass')return;const b=e.target.closest?.('.bp3 :is(.bp3-gold,.bp-unlock,.bp-modal-go,.bp3-tabs>button,.bp-back,.bp-modal-box header button)');if(!b||b.disabled)return;
  b.classList.remove('bp-press');void b.offsetWidth;b.classList.add('bp-press');b.querySelector(':scope>.bp-glint')?.remove();
  if(b.matches('.bp3-gold,.bp-modal-go,.bp-unlock')){const g=document.createElement('i');g.className='bp-glint';g.setAttribute('aria-hidden','true');b.append(g);setTimeout(()=>g.remove(),520);}
  setTimeout(()=>b.classList.remove('bp-press'),520);});
 globalThis.renderBattlePass=render;
 if(typeof renderView==='function'){const prev=renderView;renderView=function(){if(view==='battlepass')render();else prev();};}

 
 function rewardText(r){const p=[];if(r.ki)p.push('+'+fr(r.ki)+' ki');if(r.boosters)p.push('+'+r.boosters+' booster'+(r.boosters>1?'s':'')+' Multivers');if(r.eclipse)p.push('+'+r.eclipse+' booster'+(r.eclipse>1?'s':'')+' Éclipse');for(const id of r.cards||[]){const c=card(id);p.push(c?c.name+' ('+rarCode(c.rarity)+')':'une carte');}for(const [k,,one,many] of BP_ECO_UI){const n=r.eco?.[k];if(n)p.push('+'+fr(n)+' '+(n>1?many:one));}for(const id of r.titles||[]){const t=typeof yuroTitleById==='function'?yuroTitleById(id):null;if(t)p.push('Titre « '+t.name+' »');}for(const id of r.frames||[]){const f=typeof yuroFrameById==='function'?yuroFrameById(id):null;if(f)p.push('Cadre « '+f.name+' »');}return p.join(' · ');}
 async function call(body){
  if(busy)throw Error('Récupération en cours.');busy=true;
  try{
   if(typeof flushCloudSave==='function')await flushCloudSave();
   if(typeof cloudSaveState==='undefined'||!cloudSaveState.configured||cloudSaveState.blocked||cloudSaveState.error)throw Error('Synchronise ta progression avant de récupérer tes récompenses.');
   globalThis.yuroMarketBusy=true;if(typeof cloudSaveTimer!=='undefined')clearTimeout(cloudSaveTimer);
   const response=await fetch('/api/battle-pass',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,revision:cloudSaveState.revision,partial:1}),signal:AbortSignal.timeout(20000)});
   const data=await response.json().catch(()=>({}));if(!response.ok){ if(data.bp&&typeof data.bp==='object'&&!Array.isArray(data.bp)&&typeof state!=='undefined')state.battlePass=data.bp;throw Error(data.error||'Passe de combat indisponible. Réessaie dans un instant.');}
   if(typeof questApplyServerSave==='function')await questApplyServerSave(data);else if(typeof cloudReplaceAndReload==='function')await cloudReplaceAndReload(data,{explicit:true});
   return data;
  }finally{globalThis.yuroMarketBusy=false;busy=false;}
 }
 async function claim(body){
  document.querySelectorAll('[data-bp-claim],[data-bp-claim-all]').forEach(b=>b.disabled=true);
  try{const r=await call({action:'claim',...body});notify('Passe de combat : '+rewardText(r));}
  catch(e){notify(e.message||'Récupération impossible.');}
  finally{if(view==='battlepass')render({force:true});}
 }
 
 function openBpCard(el){const id=Number(el.dataset.bpCard);if(Number.isFinite(id)&&typeof openDetail==='function')openDetail(id);}
 document.addEventListener('click',e=>{if(typeof view==='undefined'||view!=='battlepass')return;const el=e.target.closest?.('[data-bp-card]');if(el&&el.closest('.bp3')){e.preventDefault();openBpCard(el);}});
 document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const el=e.target.closest?.('[data-bp-card]');if(el&&el.closest('.bp3')){e.preventDefault();openBpCard(el);}});
 document.addEventListener('click',e=>{
  if(typeof view==='undefined'||view!=='battlepass')return;
  const t=e.target.closest?.('button');if(!t||!t.closest('.bp3'))return;
  if(t.hasAttribute('data-bp-back')){switchView('home');return;}
  if(t.hasAttribute('data-bp-help')){help=!help;premiumInfo=false;modal();return;}
  if(t.hasAttribute('data-bp-premium')){premiumInfo=!premiumInfo;help=false;giftOpen=false;modal();return;}
  if(t.hasAttribute('data-bp-gift')){giftOpen=!giftOpen;help=premiumInfo=false;modal();if(giftOpen)setTimeout(()=>document.getElementById('bpGiftQ')?.focus(),60);return;}
  if(t.dataset.bpGiftTo){t.disabled=true;giftPay(t.dataset.bpGiftTo,t.dataset.bpGiftName||'');return;}
  if(t.dataset.bpTab){const next=t.dataset.bpTab;help=false;if(next!==tab){tab=next;render({anim:true});if(tab==='missions')pullPvp();}else if(t.closest('.bp-modal'))modal();return;}
  if(t.dataset.bpMtab){const n=t.dataset.bpMtab;if(n!==mtab){mtab=n;render({anim:true});}return;}
  if(t.dataset.bpGo){switchView(t.dataset.bpGo);return;}
  if(t.dataset.bpMission){claimMission(t.dataset.bpMission);return;}
  if(t.dataset.bpClaim){const [track,lv]=t.dataset.bpClaim.split(':');claim({track,lv:Number(lv)});return;}
  if(t.hasAttribute('data-bp-claim-all')){claim({});return;}
  if(t.hasAttribute('data-bp-pay')){t.disabled=true;payStart();return;}
  if(t.hasAttribute('data-bp-grant')){call({action:'grant'}).then(()=>{premiumInfo=false;notify('Voie premium activée pour ton compte.');}).catch(err=>notify(err.message)).finally(()=>{if(view==='battlepass')render();});return;}
 });
 
 
 
 
 document.addEventListener('wheel',e=>{const t=e.target.closest?.('#bpTrack');if(!t||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;const d=e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?t.clientWidth:1);if(t.style.scrollBehavior!=='auto')t.style.scrollBehavior='auto';t.scrollLeft+=d;e.preventDefault();},{passive:false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&typeof view!=='undefined'&&view==='battlepass'&&(help||premiumInfo||giftOpen)){help=premiumInfo=giftOpen=false;modal();}});

 
 
 
 let giftQ='',giftList=[],giftMsg='Tape au moins 2 lettres du pseudo.',giftTimer=0,giftCtrl=null;
 const avatarOk=u=>typeof u==='string'&&(u.startsWith('/api/avatar?p=')||/^https:\/\//.test(u));
 function giftRows(){if(!giftList.length)return `<p class="bp-gift-msg">${esc(giftMsg)}</p>`;
  return `<ul class="bp-gift-list">${giftList.map(r=>`<li><span class="bp-gift-av">${avatarOk(r.avatar)?`<img src="${esc(r.avatar)}" alt="" loading="lazy" draggable="false">`:`<i class="bpm-mask" style="--ic:url(assets/ui/ico-friend.webp)" aria-hidden="true"></i>`}</span><b>${esc(r.name)}</b>${r.relation==='accepted'?'<small>Ami</small>':''}<button type="button" class="bp3-gold is-small bp-gift-go" data-bp-gift-to="${esc(r.id)}" data-bp-gift-name="${esc(r.name)}">Offrir<span class="bp-gift-price"> · ${price()}</span></button></li>`).join('')}</ul>`;}
 function giftHTML(){return `<div class="bp-modal" role="dialog" aria-label="Offrir la Voie premium"><div class="bp-modal-box is-prem is-gift">
  <header><small>CADEAU · 贈</small><h2>Offrir la Voie premium</h2><button type="button" data-bp-gift aria-label="Fermer">×</button></header>
  <div class="bp-gift-hero"><span class="bp-gift-ico"><i class="bpm-mask" style="--ic:url(assets/battle-pass/gift.webp)" aria-hidden="true"></i></span><p>Le joueur choisi reçoit la Voie premium de la ${esc(BP_SEASON.name)} et voit que c’est toi qui la lui offres.</p></div>
  <label class="bp-gift-search"><i class="bpm-mask" style="--ic:url(assets/ui/ico-search.webp)" aria-hidden="true"></i><input id="bpGiftQ" type="search" maxlength="32" placeholder="Pseudo du joueur…" autocomplete="off" value="${esc(giftQ)}"></label>
  <div id="bpGiftRes">${giftRows()}</div>
  <p class="bp-soon">Paiement sécurisé par Stripe. Le cadeau est activé dès que le paiement est validé.</p></div></div>`;}
 function giftPaint(){const el=document.getElementById('bpGiftRes');if(el){el.innerHTML=giftRows();paintButtons();}}
 async function giftSearch(){const q=giftQ.trim();giftCtrl?.abort();if(q.length<2){giftList=[];giftMsg='Tape au moins 2 lettres du pseudo.';giftPaint();return;}
  const ctrl=new AbortController();giftCtrl=ctrl;giftMsg='Recherche…';giftList=[];giftPaint();
  try{const r=await fetch('/api/friends?q='+encodeURIComponent(q),{credentials:'same-origin',cache:'no-store',signal:ctrl.signal}),d=await r.json().catch(()=>({}));if(ctrl!==giftCtrl)return;
   if(!r.ok||d.error)throw Error(d.error||'Recherche indisponible.');giftList=(Array.isArray(d.results)?d.results:[]).slice(0,6);giftMsg=giftList.length?'':'Aucun joueur trouvé avec ce pseudo.';}
  catch(e){if(e.name==='AbortError')return;giftList=[];giftMsg=e.message||'Recherche indisponible.';}
  giftPaint();}
 document.addEventListener('input',e=>{if(e.target?.id!=='bpGiftQ')return;giftQ=e.target.value;clearTimeout(giftTimer);giftTimer=setTimeout(giftSearch,250);});
 async function giftPay(id,name){
  try{if(typeof flushCloudSave==='function')await flushCloudSave();
   const r=await fetch('/api/battle-pass/checkout',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({gift:id,lang:globalThis.yuroLang||'fr'}),signal:AbortSignal.timeout(20000)});
   const d=await r.json().catch(()=>({}));if(!r.ok||!d.url)throw Error(d.error||'Paiement indisponible. Réessaie dans un instant.');location.href=d.url;
  }catch(e){notify(e.message||'Paiement indisponible.');document.querySelectorAll('[data-bp-gift-to]').forEach(b=>b.disabled=false);}}
 
 function giftSeen(){const b=st();if(!b.premium||!b.gf)return;const k='yuro-bp-gift-'+BP_SEASON.id;try{if(localStorage.getItem(k))return;localStorage.setItem(k,'1');}catch{}setTimeout(()=>notify(`${b.gf} t’a offert la Voie premium du passe de combat !`),400);}

 
 
 
 const MTABS={daily:['Quotidien','Missions du jour'],weekly:['Hebdo','Missions de la semaine'],season:['Saison','Missions de saison']};
 
 const IC=n=>`assets/ui/bp-missions/${n}.webp`;
 const MICO={pack:IC('boosters'),story:IC('story'),raid:IC('raid'),farm:IC('farm'),pvp:IC('pvp'),nd:IC('daily'),nw:IC('weekly'),fd:IC('fullday')};
 const TICO={daily:IC('daily'),weekly:IC('weekly'),season:IC('season')};
 const MGO={pack:'boosters',story:'combat',raid:'combat',farm:'combat',pvp:'ranked'};
 const mTotal=t=>BP_MISSIONS.filter(x=>x.tab===t).reduce((n,x)=>n+x.xp,0);
 const G=id=>BP_MISSIONS.find(x=>x.id===id)?.goal??0;
 
 function pvpNow(){const w=globalThis.yuroPvpQuestWins,k=questPeriodKeys();if(!w||!w.keys)return null;const v=w.bp&&typeof w.bp==='object'?w.bp:w; return {daily:w.keys.daily===k.daily?Number(v.daily)||0:0,weekly:w.keys.weekly===k.weekly?Number(v.weekly)||0:0};}
 
 
 function mgame(){const g=game();try{if(!g||!bpSeasonOpen())return g;const k=questPeriodKeys(),b=bpState(g);if(k.weekly>=bpSeasonStartDay()||b.wb&&b.wb.wk===k.weekly)return g;const c={...g,battlePass:g.battlePass&&typeof g.battlePass==='object'?{...g.battlePass}:null};bpWeekBase(c,g);return c;}catch{return g;}}
 function mReady(){try{return bpSeasonOpen()?bpMissionReady(mgame(),Date.now(),pvpNow()):[];}catch{return [];}}
 function missionHint(){const m=bpMissionState(game()),d=BP_MISSIONS.filter(x=>x.tab==='daily').length,w=BP_MISSIONS.filter(x=>x.tab==='weekly').length;return `Missions : jour ${m.d.length}/${d} · semaine ${m.w.length}/${w}`;}
 let pvpAt=0;
 async function pullPvp(){if(Date.now()-pvpAt<60000)return;if(typeof cloudIsLive==='function'&&!cloudIsLive())return;pvpAt=Date.now();
  try{const r=await fetch('/api/ranked',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(12000)});if(!r.ok)return;const d=await r.json();if(d?.questWins){globalThis.yuroPvpQuestWins=d.questWins;if(view==='battlepass'&&tab==='missions')render();}}catch(_){}}
 function resetIn(t){if(t==='season')return Date.now()<BP_SEASON.start?'Saison '+timeLeft():'Fin de saison dans '+timeLeft();const now=Date.now(),k=questPeriodKeys(now);let a=now+60000;const step=t==='daily'?600000:3600000;for(let i=0;i<400;i++,a+=step){if(questPeriodKeys(a)[t]!==k[t])break;}const ms=Math.max(60000,a-now),d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000),mn=Math.floor(ms%3600000/60000);return 'Nouvelles dans '+(d?d+' j '+h+' h':h?h+' h'+(t==='daily'?' '+mn+' min':''):mn+' min');}
 const ico=(u,cls='bpm-mask')=>`<i class="${cls}" style="--ic:url(${u})" aria-hidden="true"></i>`;
 function missionRow(x,m,pvp,open,i){
  const n=bpMissionCount(mgame(),x,Date.now(),pvp,m),done=bpMissionDone(m,x),ready=!done&&n>=x.goal&&open,pct=Math.round(100*n/x.goal),key=x.event||x.stat,go=MGO[x.event];
  const act=done?`<span class="bpm-stamp"><img src="${IC('check')}" alt="" draggable="false"><b>Réclamée</b></span>`
   :ready?`<button type="button" class="bpm-btn is-claim" data-bp-mission="${esc(x.id)}">Réclamer</button>`
   :go?`<button type="button" class="bpm-btn is-go" data-bp-go="${go}">Aller<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`
   :`<span class="bpm-btn is-wait">En cours</span>`;
  return `<li class="bpm-row${done?' is-done':ready?' is-ready':''}" style="--d:${i*40}ms">
   <span class="bpm-ico">${ico(MICO[key]||MICO.nd)}</span>
   <div class="bpm-txt"><b>${esc(x.title)}</b><span class="bpm-prog"><i class="bpm-bar"><em style="width:${pct}%"></em></i><small><b>${fr(n)}</b> / ${fr(x.goal)}</small></span></div>
   <span class="bpm-rew" title="${esc(fr(x.xp)+' XP du passe')}"><img src="assets/battle-pass/emblem-free.webp" alt="" draggable="false"><b>+${fr(x.xp)}</b><small>XP</small></span>
   <span class="bpm-act">${act}</span></li>`;}
 function missionsHTML(){
  const g=mgame(),m=bpMissionState(g),pvp=pvpNow(),open=bpSeasonOpen(),list=BP_MISSIONS.filter(x=>x.tab===mtab);
  const tabs=BP_MISSION_TABS.map(t=>{const mine=BP_MISSIONS.filter(x=>x.tab===t),ready=open&&mine.some(x=>!bpMissionDone(m,x)&&bpMissionCount(g,x,Date.now(),pvp,m)>=x.goal),done=mine.filter(x=>bpMissionDone(m,x)).length;
   return `<button type="button" role="tab" class="${t===mtab?'is-on':''}${ready?' has-ready':''}" aria-selected="${t===mtab}" data-bp-mtab="${t}"><span class="bpm-tb">${ico(TICO[t],'bpm-mask bpm-ti')}</span><span class="bpm-tl"><b>${MTABS[t][0]}</b><small>${done} / ${mine.length}${ready?' · à réclamer':''}</small></span>${ready?'<i class="bpm-tdot" aria-hidden="true"></i>':''}</button>`;}).join('<i class="bpm-tsep" aria-hidden="true"></i>');
  const sum=list.filter(x=>bpMissionDone(m,x)).reduce((n,x)=>n+x.xp,0),tot=mTotal(mtab);
  return `<div class="bpm" aria-label="Missions du passe">
   <div class="bpm-tabs" role="tablist">${tabs}</div>
   <div class="bpm-head">
    <span class="bpm-hico">${ico(TICO[mtab])}</span>
    <div class="bpm-htxt"><b>${MTABS[mtab][1]}</b><small>${open||Date.now()>=BP_SEASON.start?esc(resetIn(mtab)):'Missions ouvertes au lancement de la saison · '+esc(timeLeft())}</small></div>
    <div class="bpm-hxp"><span><img src="assets/battle-pass/emblem-free.webp" alt="" draggable="false"><b>${fr(sum)}</b> / ${fr(tot)} XP</span><i class="bpm-bar is-gold"><em style="width:${Math.round(100*sum/tot)}%"></em></i></div>
   </div>
   <ol class="bpm-list n${list.length}">${list.map((x,i)=>missionRow(x,m,pvp,open,i)).join('')}</ol>
   
  </div>`;}
 async function claimMission(id){
  document.querySelectorAll('[data-bp-mission]').forEach(b=>b.disabled=true);
  try{const r=await call({action:'mission',id});const lv=bpLevel(st().xp);notify(`Passe de combat : +${fr(r.xp)} XP`+(r.count>1?` (${r.count} missions)`:'')+` · niveau ${lv}`);}
  catch(e){notify(e.message||'Réclamation impossible.');}
  finally{if(view==='battlepass')render({force:true});}}

 
 
 globalThis.bpHomeTile=function(){const o=info(),f=BP_SEASON.featured,p=previewCard(f);
  return `<button type="button" class="gx-tile gx-bp-tile is-wide${o.ready?' has-ready':''}" data-gx-go="battlepass" style="--i:0;--p:${o.pct}">
   ${p?`<span class="gx-bp-art" aria-hidden="true"><img src="${esc(thumb(p))}" alt="" draggable="false"></span>`:''}
   <span class="gx-bp-shine" aria-hidden="true"></span>
   <span class="gx-bp-lv"><b>${o.lv}</b><small>NIV.</small></span>
   <span class="gx-tile-copy"><small class="gx-bp-kicker">${esc(BP_SEASON.name)} · ${esc(timeLeft())}</small><b>Passe de combat</b><i class="gx-bp-bar"><em style="width:${o.pct}%"></em></i></span>
   <span class="gx-tile-meta">${o.ready?`<b>${o.ready}</b> à récupérer`:o.b.premium?'<b>Premium</b> actif':`<b>${fr(o.cur)}</b>/${fr(BP_XP_PER_LEVEL)} XP`}</span></button>`;};
 function mobileChip(){const lobby=document.querySelector('#viewRoot .gx-lobby.gxm');if(!lobby||lobby.querySelector('.bp-m-chip'))return;const o=info();
  const b=document.createElement('button');b.type='button';b.className='bp-m-chip'+(o.ready?' has-ready':'');b.dataset.gxGo='battlepass';b.style.setProperty('--p',o.pct);
  b.innerHTML=`<span class="bp-m-k" lang="ja" aria-hidden="true">券</span><span class="bp-m-copy"><small>Passe de combat</small><b>Niv. ${o.lv}</b><i><em style="width:${o.pct}%"></em></i></span>${o.ready?`<span class="bp-m-dot">${o.ready}</span>`:''}`;
  lobby.appendChild(b);}
 function navItem(){const nav=document.querySelector('.primary-nav');if(!nav||nav.querySelector('[data-view="battlepass"]'))return;const q=nav.querySelector('.nav-item[data-view="quests"]');if(!q)return;
  const n=document.createElement('button');n.type='button';n.className='nav-item bp-nav';n.dataset.view='battlepass';
  n.innerHTML='<span class="nav-icon" aria-hidden="true" lang="ja">券</span><span class="nav-copy"><b>Passe de combat</b><em>'+esc(BP_SEASON.name)+'</em></span><span class="nav-chevron" aria-hidden="true">›</span>';q.after(n);}
 function watch(){const v=document.getElementById('viewRoot');if(!v){setTimeout(watch,300);return;}
  new MutationObserver(()=>{if(typeof view!=='undefined'&&view==='home')mobileChip();}).observe(v,{childList:true,subtree:true});navItem();mobileChip();
  const nav=document.querySelector('.primary-nav');if(nav)new MutationObserver(navItem).observe(nav,{childList:true});
  if(location.hash==='#passe'&&typeof switchView==='function')switchView('battlepass',{scroll:false});
  payReturn();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"battle-pass.js");}
/* advent-rules.js */
globalThis.__yuroSkip=0;
let ADV;
if(!globalThis.__yuroSkip)try{ADV={id:2026,
 start:Date.UTC(2026,10,30,23,0),
 end:Date.UTC(2026,11,31,23,0),
 days:25,esdeathKey:'advent-esdeath-2026'};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"advent-rules.js");}
let ADV_REWARDS_V1;
if(!globalThis.__yuroSkip)try{ADV_REWARDS_V1=[
 {ki:2000,boosters:3},{eclipse:1},{shards:5},{ki:3000},{boosters:5},
 {eclipse:2,tickets:1},{powder:50},{ki:4000},{tickets:2},{eclipse:2},
 {shards:10},{ki:5000,boosters:5},{eclipse:3},{powder:100},{ki:7500,boosters:10,big:true},
 {tickets:3},{eclipse:3},{shards:10},{ki:8000},{eclipse:4,boosters:10},
 {powder:150},{ki:10000},{eclipse:5,shards:20},{cardKey:ADV.esdeathKey,ki:15000,big:true},{ki:25000,eclipse:10,boosters:20,big:true}];
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"advent-rules.js");}
let ADV_REWARDS;
if(!globalThis.__yuroSkip)try{ADV_REWARDS=[
 {ki:15000,boosters:10},{ki:15000,eclipse:5},{ki:15000,shards:5},{ki:20000,boosters:20},{ki:20000,powder:25},
 {ki:50000,eclipse:15,boosters:40,big:true},{ki:20000,tickets:1},{ki:20000,eclipse:5},{ki:20000,shards:5},{ki:25000,boosters:20},
 {ki:25000,powder:25},{ki:25000,tickets:1},{ki:60000,eclipse:15,shards:5,big:true},{ki:25000,eclipse:8},{ki:25000,boosters:30},
 {ki:25000,shards:5},{ki:25000,powder:50},{ki:25000,tickets:2},{ki:25000,eclipse:8},{ki:75000,eclipse:20,boosters:55,big:true},
 {ki:30000,shards:5},{ki:30000,powder:50},{ki:30000,eclipse:10},{cardKey:ADV.esdeathKey,ki:60000,big:true},{ki:100000,eclipse:25,boosters:75,big:true}];
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"advent-rules.js");}
const ADV_BONUS={ki:100000,boosters:40,eclipse:25,shards:10};
const ADV_KEYS=['ki','boosters','eclipse','shards','powder','tickets'];
function advCatchup(game){const a=game?.advent;const s=advState(game);if(s.v>=2||!s.d.length)return null;const out={};let any=false;
 for(const n of s.d){const o=ADV_REWARDS_V1[n-1]||{},w=ADV_REWARDS[n-1]||{};for(const k of ADV_KEYS){const d=(w[k]||0)-(o[k]||0);if(d>0){out[k]=(out[k]||0)+d;any=true;}}}
 return any?out:null;}
function advLockedCard(c){if(!c||typeof c!=='object')return false;return String(c.catalogKey||c.key||c.cardKey||c.card_key||'').replace(/^key:/,'')===ADV.esdeathKey;}
function advParisDate(now=Date.now()){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(now)).split('-').map(Number);return {y:p[0],m:p[1],d:p[2]};}
function advOpenDay(now=Date.now()){if(now<ADV.start)return 0;if(now>=ADV.end)return ADV.days;const t=advParisDate(now);return t.y===ADV.id&&t.m===12?Math.min(ADV.days,t.d):ADV.days;}
function advActive(now=Date.now()){return now>=ADV.start&&now<ADV.end;}
function advDays(list){return Array.isArray(list)?[...new Set(list.filter(n=>Number.isSafeInteger(n)&&n>=1&&n<=ADV.days))].sort((a,b)=>a-b):[];}
function advState(game){const a=game?.advent;if(!a||typeof a!=='object'||Array.isArray(a)||a.y!==ADV.id)return {y:ADV.id,d:[],v:2,b:0}; return {y:ADV.id,d:advDays(a.d),v:a.v===2?2:a.d&&a.d.length?1:2,b:a.b===1?1:0};}
function advBonusReady(game){const s=advState(game);return s.d.length>=ADV.days&&!s.b;}
function advClaimable(game,now=Date.now()){if(!advActive(now))return [];const s=advState(game),open=advOpenDay(now),out=[];for(let n=1;n<=open;n++)if(!s.d.includes(n))out.push(n);return out;}
function advCardIdIn(game,key){const cs=Array.isArray(game?.customCards)?game.customCards:[];const i=cs.findIndex(c=>c&&c.catalogKey===key);return i<0?-1:i+65;}
function advClaim(game,which='all',now=Date.now()){
 if(now<ADV.start)throw Error('Le calendrier de l’Avent ouvre le 1er décembre.');
 if(now>=ADV.end)throw Error('Le calendrier de l’Avent est terminé.');
 const s=advState(game),open=advOpenDay(now);let list,bonus=false;
 if(which==='all')list=advClaimable(game,now);
 else if(which==='bonus'){if(s.b)throw Error('Coffre déjà ouvert.');if(s.d.length<ADV.days)throw Error('Ouvre les 25 cases pour débloquer le coffre.');list=[];bonus=true;}
 else{const n=which;
  if(!Number.isSafeInteger(n)||n<1||n>ADV.days)throw Error('Case introuvable.');
  if(n>open)throw Error('Cette case s’ouvrira le '+n+' décembre.');
  if(s.d.includes(n))throw Error('Case déjà ouverte.');
  list=[n];}
 if(!list.length&&!bonus)throw Error('Aucune case à ouvrir pour le moment.');
 const total={ki:0,boosters:0,eclipse:0,shards:0,powder:0,tickets:0,cards:[]};
  
 const catchup=advCatchup(game);if(catchup)for(const k of ADV_KEYS)total[k]+=catchup[k]||0;
 if(bonus)for(const k of ADV_KEYS)total[k]+=ADV_BONUS[k]||0;
 for(const n of list){const r=ADV_REWARDS[n-1];for(const k of ADV_KEYS)total[k]+=r[k]||0;
  if(r.cardKey){let id=advCardIdIn(game,r.cardKey);if(id<0){const seed=typeof serverCatalog!=='undefined'&&Array.isArray(serverCatalog)?serverCatalog.find(c=>c&&c.catalogKey===r.cardKey):null;if(!seed)throw Error('Carte du calendrier introuvable.');if(!Array.isArray(game.customCards))game.customCards=[];game.customCards.push(structuredClone(seed));id=game.customCards.length+64;}total.cards.push(id);}}
 const tickets=Number.isSafeInteger(game.questBoosters)?Math.max(0,game.questBoosters):0,eTickets=Number.isSafeInteger(game.referralBoosters)?Math.max(0,game.referralBoosters):0;
 if(tickets+total.boosters>9999||eTickets+total.eclipse>9999)throw Error('Ouvre quelques boosters de récompense avant d’ouvrir cette case.');
 const before=Number(game.ki)||0;game.ki=Math.min(999999999,before+total.ki);
 game.questBoosters=tickets+total.boosters;if(total.eclipse)game.referralBoosters=eTickets+total.eclipse;
 if(total.shards||total.powder||total.tickets){if(!game.story||typeof game.story!=='object'||Array.isArray(game.story))game.story={};const e=game.story.eco=typeof normalizeEco==='function'?normalizeEco(game.story.eco):(game.story.eco&&typeof game.story.eco==='object'?game.story.eco:{});
  for(const k of ['shards','powder','tickets'])if(total[k])e[k]=Math.min(999999,(Number.isSafeInteger(e[k])&&e[k]>0?e[k]:0)+total[k]);}
 if(total.cards.length){if(!Array.isArray(game.qty))game.qty=[];for(const id of total.cards){while(game.qty.length<=id)game.qty.push(0);game.qty[id]=(Number.isSafeInteger(game.qty[id])?game.qty[id]:0)+1;}}
 s.d=advDays([...s.d,...list]);s.v=2;if(bonus)s.b=1;game.advent=s;
 return {count:list.length,days:list,bonus,catchup,ki:game.ki-before,boosters:total.boosters,eclipse:total.eclipse,shards:total.shards,powder:total.powder,tickets:total.tickets,cards:total.cards};
}
/* advent.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof ADV==='undefined')return;
 const VIEW='advent';
 if(typeof headings!=='undefined')headings[VIEW]=['CALENDRIER DE L’AVENT','Calendrier de l’Avent','Une case à ouvrir chaque jour, du 1er au 25 décembre.'];
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fr=n=>Number(n||0).toLocaleString('fr-FR');
 const game=()=>typeof state!=='undefined'?state:null;
 const onPage=()=>typeof view!=='undefined'&&view===VIEW;
 
 const here=()=>{const s=document.documentElement.dataset.section;return onPage()&&!!document.querySelector('#viewRoot .noel')&&(!s||s==='advent');};
 const sandbox=()=>typeof yuroTestSandbox!=='undefined'&&yuroTestSandbox;
 let busy=false,lastHTML='',reveal=null;const held=new Set();
 
 const now=()=>Date.now();

 
 const keyCard=k=>{try{const list=typeof allCards!=='undefined'?allCards:typeof cards!=='undefined'?cards:[];return list.find(c=>c&&c.catalogKey===k)||null;}catch{return null;}};
 const art=c=>{try{return typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image;}catch{return c?.image||'';}};
 const thumb=c=>{const u=String(art(c)||'');return /\/card-art\/[0-9a-f]+\.webp$/.test(u)?u.replace('/card-art/','/card-art/t/'):u;};
 const esdeath=()=>keyCard(ADV.esdeathKey);
 const cardName=id=>{try{const c=typeof cardById==='function'?cardById(id):null;return c?c.name:'';}catch{return '';}};

 
 const ITEMS=[
  ['ki','assets/ki-orb.webp',n=>fr(n)+' ki',n=>fr(n)],
  ['boosters','assets/ui/pack-multivers.webp',n=>n+' booster'+(n>1?'s':'')+' Multivers',n=>'×'+n],
  ['eclipse','assets/ui/pack-eclipse.webp',n=>n+' booster'+(n>1?'s':'')+' Éclipse',n=>'×'+n],
  ['shards','assets/ui/story-map/eclat-etoile.webp',n=>n+' éclat'+(n>1?'s':'')+' d’étoile',n=>'×'+n],
  ['powder','assets/ui/story-map/poudre.webp',n=>n+' poudre'+(n>1?'s':''),n=>'×'+n],
  ['tickets','assets/ui/story-map/ticket-abysse.webp',n=>n+' ticket'+(n>1?'s':'')+' d’Abysse',n=>'×'+n]];
 function items(r){const out=[];if(r.cardKey){const c=keyCard(r.cardKey);out.push({kind:'card',img:c?thumb(c):'',label:(c?c.name:'Esdeath')+' EX',qty:'EX'});}
  for(const [k,img,label,qty] of ITEMS)if(r[k])out.push({kind:k,img,label:label(r[k]),qty:qty(r[k])});return out;}
 function itemHTML(x){return `<span class="noel-item k-${x.kind}" title="${esc(x.label)}"><span class="noel-ico">${x.img?`<img src="${esc(x.img)}" alt="" loading="lazy" draggable="false">`:''}${x.kind==='card'?'<em>EX</em>':''}</span><b>${esc(x.qty)}</b></span>`;}

 
 function info(t=now()){const s=advState(game()),open=advOpenDay(t),ready=advClaimable(game(),t);return {s,open,ready,active:advActive(t),before:t<ADV.start,over:t>=ADV.end};}
 function countdown(t=now()){const ms=ADV.start-t;if(ms<=0)return '';const d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000),m=Math.floor(ms%3600000/60000);return d>0?d+' j '+h+' h':h>0?h+' h '+m+' min':m+' min';}
 function statusText(o){if(o.before)return 'Ouverture dans '+countdown();if(o.over)return 'Calendrier terminé';if(o.ready.length)return o.ready.length+(o.ready.length>1?' cases à ouvrir':' case à ouvrir');return o.open>=ADV.days?'Joyeux Noël !':'Prochaine case demain';}

 
 const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.2" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
 const CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 

 function peek(r,list,ready){const main=list.filter(x=>x.kind!=='ki');const show=(main.length?main:list).slice(0,r.big?2:1);
  return `<span class="noel-peek${ready?' is-clear':''}${r.big?' is-big':''}" aria-hidden="true">${show.map(x=>`<span class="noel-peek-i k-${x.kind}">${x.img?`<img src="${esc(x.img)}" alt="" loading="lazy" draggable="false">`:''}</span>`).join('')}</span>`;}
 function door(n,o){
  const got0=o.s.d.includes(n),r=(got0&&o.s.v<2&&typeof ADV_REWARDS_V1!=='undefined'?ADV_REWARDS_V1:ADV_REWARDS)[n-1],got=got0,ready=!got&&o.active&&n<=o.open,locked=!got&&!ready,pd=advParisDate(now()),today=ready&&pd.m===12&&pd.d===n;
  const list=items(r);
  const cls=['noel-door',got?'is-open':'',ready?'is-ready':'',locked?'is-locked':'',r.big?'is-big':'',n===24?'is-ex':'',today?'is-today':''].filter(Boolean).join(' ');
  const label=n+' décembre · '+(got?'ouverte':ready?'à ouvrir':'s’ouvre le '+n+' décembre');
  return `<button type="button" class="${cls}" data-noel-day="${n}" style="--d:${n}" aria-label="${esc(label)}" ${ready?'':'aria-disabled="true"'}>
   <span class="noel-in"><span class="noel-in-n" aria-hidden="true">${n}</span>
    <span class="noel-gift n${Math.min(list.length,3)}">${list.map(itemHTML).join('')}</span>
    ${got?`<span class="noel-got">${CHECK}</span>`:''}
   </span>
   <span class="noel-leaf"><i class="noel-edge" aria-hidden="true"></i>${ locked||ready?'':peek(r,list,ready)}${ready?`<span class="noel-go">${today?'Aujourd’hui':'Ouvrir'}</span>`:locked?`<span class="noel-lock">${LOCK}</span>`:''}<b class="noel-n">${n}</b><small>${n===24?'Esdeath EX':n===25?'Joyeux Noël':r.big?'Grande case':'décembre'}</small></span>
  </button>`;}
 
 function cardButton(c,extra=''){if(!c||typeof cardFrontHTML!=='function')return '';const col=c.color||(typeof rarityColors!=='undefined'&&rarityColors[c.rarity])||'#56e8a2';
  return `<button type="button" class="card-open collectible-card portrait-card anime-card-frame shiny-v yuro-material-surface noel-ex-card ${extra}" data-card="${c.id}" data-tilt style="--r:${esc(col)}" aria-label="Voir la fiche de ${esc(c.name)}">${cardFrontHTML(c)}</button>`;}
 function feature(o){const c=esdeath(),got=o.s.d.includes(24);
  return `<aside class="noel-feature">
   <div class="noel-card-wrap">${cardButton(c)}</div>
   <div class="noel-feature-copy"><small>Case du 24 · carte exclusive</small><b>Esdeath</b><em>Reine des glaces · Akame ga Kill!</em>
    <ul><li>Exclusive</li><li>Invendable</li><li>Hors boosters</li></ul>
    <p><span>${got?'Déjà dans ta collection.':'Obtenable uniquement dans le calendrier de l’Avent.'}</span> <span>Touche la carte pour voir sa fiche.</span></p></div>
  </aside>`;}
 
 function progress(o){const got=o.s.d,tot={},table=o.s.v<2&&typeof ADV_REWARDS_V1!=='undefined'?ADV_REWARDS_V1:ADV_REWARDS;for(const n of got){const r=table[n-1];for(const [k] of ITEMS)if(r[k])tot[k]=(tot[k]||0)+r[k];}
  const seg=Array.from({length:ADV.days},(_,i)=>{const n=i+1,r=ADV_REWARDS[i];return `<i class="${got.includes(n)?'on':o.ready.includes(n)?'ready':''}${r.big?' big':''}${n===24?' ex':''}"></i>`;}).join('');
  const have=ITEMS.filter(([k])=>tot[k]);
  return `<section class="noel-prog" aria-label="Ta progression">
   <i class="noel-prog-edge" aria-hidden="true"></i>
   <div class="noel-prog-head"><small>Ta progression</small><b>${got.length}<i>/${ADV.days}</i></b></div>
   <div class="noel-prog-bar" aria-hidden="true">${seg}</div>
   ${have.length?`<div class="noel-prog-got"><small>Récolté</small><span>${have.map(([k,img])=>`<span title="${esc(NAMES[k][1])}"><img src="${esc(img)}" alt="" draggable="false"><b>${fr(tot[k])}</b></span>`).join('')}</span></div>`:''}
   ${o.active&&o.open<ADV.days?`<p class="noel-prog-next"><span>Prochaine case dans</span> <b data-noel-next></b></p>`:''}
   ${chest(o)}
  </section>`;}
 
 function chest(o){if(typeof ADV_BONUS==='undefined')return '';const got=o.s.d.length,done=!!o.s.b,ready=!done&&got>=ADV.days&&o.active;
  return `<div class="noel-chest${ready?' is-ready':''}${done?' is-done':''}" aria-label="Coffre des 25 cases">
   <div class="noel-chest-head"><small>Bonus</small><b>Coffre des 25 cases</b><em>${done?'Coffre ouvert':ready?'Débloqué !':'Ouvre les 25 cases'}</em>${!done&&!ready?`<span class="noel-chest-n">${got}/${ADV.days}</span>`:''}</div>
   <div class="noel-chest-items">${done?items(ADV_BONUS).map(itemHTML).join(''):'<span class="noel-chest-q" aria-hidden="true"><i>?</i><i>?</i><i>?</i></span>'}</div>
   ${ready?'<button type="button" class="noel-all noel-chest-go" data-noel-bonus>Ouvrir le coffre</button>':''}
  </div>`;}
 
 function nextLeft(t=now()){const o=advOpenDay(t),at=ADV.start+o*86400000,ms=Math.max(0,at-t),h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000);return h>0?h+' h '+String(m).padStart(2,'0')+' min':m+' min';}
 function nextTick(){const el=document.querySelector('#viewRoot [data-noel-next]');if(!el)return;const s=nextLeft();if(el.textContent!==s)el.textContent=s;}
 function html(){const o=info();
  return `<section class="noel${o.before?' is-before':''}" aria-label="Calendrier de l’Avent">
  <div class="noel-bg" aria-hidden="true"><i class="noel-glow"></i><i class="noel-hills"></i></div>
  <canvas class="noel-snow" aria-hidden="true"></canvas>
  <div class="noel-lights" aria-hidden="true">${Array.from({length:22},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div>
  <header class="noel-top">
   <button type="button" class="noel-round noel-back" data-noel-back aria-label="Retour à l’accueil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
   <div class="noel-title"><small>Événement de Noël</small><h1>Calendrier de l’Avent</h1></div>
   <div class="noel-top-right">
    <span class="noel-status${o.ready.length?' has-ready':''}">${esc(statusText(o))}</span>
   </div>
  </header>
  <div class="noel-body">
   <div class="noel-side">${feature(o)}${progress(o)}</div>
   <div class="noel-board">
    <div class="noel-grid">${Array.from({length:ADV.days},(_,i)=>door(i+1,o)).join('')}</div>
    <footer class="noel-foot">
     <p>${o.before?'Les cases s’ouvrent à minuit, une par jour, à partir du 1er décembre.':'Une case par jour à minuit. Une case oubliée reste ouvrable jusqu’au 31 décembre.'}</p>
     <button type="button" class="noel-all" data-noel-all ${o.ready.length?'':'disabled'}>Tout ouvrir${o.ready.length?` <b>${o.ready.length}</b>`:''}</button>
    </footer>
   </div>
  </div>
  </section>`;}
 
 
 
 
 
 const NAMES={ki:['ki','ki'],boosters:['booster Multivers','boosters Multivers'],eclipse:['booster Éclipse','boosters Éclipse'],shards:['éclat d’étoile','éclats d’étoile'],powder:['poudre','poudres'],tickets:['ticket d’Abysse','tickets d’Abysse']};
 const RV={fly:600,charge:750,step:140};
 function revealHTML(r){const ex=(r.cards||[]).length>0,c=ex?esdeath():null,big=r.bonus||r.days.some(n=>ADV_REWARDS[n-1].big);
  const list=[];for(const [k,img] of ITEMS)if(r[k])list.push({k,img,n:r[k]});
  const title=r.bonus?'Coffre des 25 cases':r.days.length>1?r.days.length+' cases ouvertes':r.days[0]+' décembre';
  const cu=r.catchup?ITEMS.filter(([k])=>r.catchup[k]).map(([k,img])=>`<span class="noel-cu-i"><img src="${esc(img)}" alt="" draggable="false"><b>${k==='ki'?fr(r.catchup[k]):'×'+r.catchup[k]}</b></span>`).join(''):'';
  return `<div class="noel-reveal${ex?' is-ex':''}${big?' is-big':''}" role="dialog" aria-modal="true" aria-label="Récompense du calendrier">
   <i class="noel-rv-halo" aria-hidden="true"></i><i class="noel-rv-rays" aria-hidden="true"></i><i class="noel-rv-ring" aria-hidden="true"></i><i class="noel-rv-flash" aria-hidden="true"></i>
   <canvas class="noel-rv-fx" aria-hidden="true"></canvas>
   <div class="noel-reveal-box">
    <small>Calendrier de l’Avent</small><h2>${esc(title)}</h2>
    <div class="noel-rv-stage">
     <div class="noel-rv-gift" aria-hidden="true"><i class="noel-rv-glow"></i><i class="noel-rv-beam"></i><i class="noel-rv-shadow"></i><span class="noel-rv-body"><i class="noel-rv-seam"></i><b>${r.bonus?'25':r.days.length>1?'×'+r.days.length:r.days[0]}</b></span><span class="noel-rv-lid"><i class="noel-rv-bow"><i></i></i></span></div>
     ${ex?`<div class="noel-rv-ex"><div class="noel-reveal-card"><span class="noel-rv-back" aria-hidden="true"><img src="assets/card-back-yuro-v5.svg" alt="" draggable="false"></span><span class="noel-rv-front">${cardButton(c)}</span></div><p class="noel-reveal-new"><span>Nouvelle carte EX</span><b>${esc(c?c.name:cardName(r.cards[0])||'Esdeath')}</b></p></div>`:''}
     <div class="noel-reveal-items n${Math.min(list.length,4)}">${list.map((x,i)=>`<span class="noel-ritem k-${x.k}" style="--i:${i}"><span class="noel-ritem-ico"><img src="${esc(x.img)}" alt="" draggable="false"></span><b data-noel-count="${x.n}">0</b><small>${esc(NAMES[x.k][x.n>1?1:0])}</small></span>`).join('')}</div>
    </div>
    ${cu?`<div class="noel-rv-catchup"><p><b>Cadeau en plus</b><span>Les cases que tu avais déjà ouvertes ont été remises à niveau, la différence est incluse.</span></p><div class="noel-cu">${cu}</div></div>`:''}
    <div class="noel-rv-foot"><button type="button" class="noel-all noel-rv-ok" data-noel-close>Super !</button><p class="noel-rv-skip">Touche pour passer</p></div>
   </div></div>`;}
 let rvTimers=[],rvRaf=0,fxRaf=0,rvEl=null;
 function rvClear(){rvTimers.forEach(clearTimeout);rvTimers=[];cancelAnimationFrame(rvRaf);rvRaf=0;}
 
 function showReveal(r,from){closeReveal(true);
  const tpl=document.createElement('template');tpl.innerHTML=revealHTML(r).trim();const box=tpl.content.firstElementChild;
  document.body.appendChild(box);rvEl=box;
  const g=box.querySelector('.noel-rv-gift');
  
  if(g)g.style.animation='none';
  if(from&&g){const gr=g.getBoundingClientRect(),cx=from.left+from.width/2,cy=from.top+from.height/2;
   g.style.setProperty('--fx',Math.round(cx-(gr.left+gr.width/2))+'px');g.style.setProperty('--fy',Math.round(cy-(gr.top+gr.height/2))+'px');g.style.setProperty('--fs',Math.max(.25,Math.min(.8,from.width/gr.width)).toFixed(2));}
  
  if(g){const gr=g.getBoundingClientRect(),gx=gr.left+gr.width/2,gy=gr.top+gr.height/2;
   for(const it of box.querySelectorAll('.noel-ritem')){const q=it.getBoundingClientRect();it.style.setProperty('--ox',Math.round(gx-(q.left+q.width/2))+'px');it.style.setProperty('--oy',Math.round(gy-(q.top+q.height/2))+'px');}
   const br=box.getBoundingClientRect();box.style.setProperty('--gx',((gx-br.left)/br.width*100).toFixed(1)+'%');box.style.setProperty('--gy',((gy-br.top)/br.height*100).toFixed(1)+'%');}
  if(g){void g.offsetWidth;g.style.animation='';}
  box.querySelector('[data-noel-close]')?.focus({preventScroll:true});
  runReveal(box);}
 
 
 
 const RVT={drop:650,tease:1200,charge:520};
 function runReveal(box){rvClear();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){box.classList.add('is-burst');rvFinish(box);return;}
  const ex=box.classList.contains('is-ex'),counts=[...box.querySelectorAll('[data-noel-count]')];
  const at=(ms,f)=>rvTimers.push(setTimeout(()=>{if(box.isConnected)f();},ms));
  box.classList.add('is-drop');sfx('card-slide');
  at(RVT.drop-120,()=>sfx('pack-light'));
  at(RVT.drop,()=>box.classList.add('is-tease'));
  [0,400,800].forEach((d,i)=>at(RVT.drop+d+120,()=>{sfx(i<2?'card-slide':'pack-light');}));
  const C=RVT.drop+RVT.tease;
  at(C,()=>{box.classList.add('is-charge');sfx('pack-chime');});
  const B=C+RVT.charge;
  at(B,()=>{box.classList.add('is-burst');sfx('tear-snap');confetti(box,ex);});
  if(ex){at(B+150,()=>sfx('reveal-ur'));at(B+750,()=>sfx('reveal-lr'));}
  const tItems=B+(ex?1050:420);
  counts.forEach((el,i)=>at(tItems+i*RV.step*1.6,()=>{sfx(i?'card-slide':'pack-chime');countUp(el);}));
  at(tItems+counts.length*RV.step*1.6+550,()=>rvFinish(box));}
 function rvFinish(box){rvClear();box.classList.add('is-burst','is-done');box.querySelectorAll('[data-noel-count]').forEach(el=>{const t=fr(el.dataset.noelCount);if(el.textContent!==t)el.textContent=t;});}
 function closeReveal(now){rvClear();cancelAnimationFrame(fxRaf);fxRaf=0;const box=rvEl;rvEl=null;reveal=null;if(!box)return;if(held.size)setTimeout(openHeld,now?0:180);
  if(now||!box.isConnected){box.remove();return;}
  box.classList.add('is-closing');setTimeout(()=>box.remove(),260);
  document.querySelector('#viewRoot .noel-door.is-open:focus, #viewRoot [data-noel-all]')?.focus?.({preventScroll:true});}
 function countUp(el){const to=Number(el.dataset.noelCount)||0,dur=to>50?750:to>5?450:250,t0=performance.now();
  const step=t=>{if(!el.isConnected)return;const k=Math.min(1,(t-t0)/dur),v=Math.round(to*(1-Math.pow(1-k,3)));const s=fr(v);if(el.textContent!==s)el.textContent=s;if(k<1)requestAnimationFrame(step);else el.classList.add('is-full');};requestAnimationFrame(step);}
 
 function confetti(box,ex){const cv=box.querySelector('.noel-rv-fx'),g=box.querySelector('.noel-rv-gift');if(!cv||!g)return;
  const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);const ctx=cv.getContext('2d');
  const gr=g.getBoundingClientRect(),cr=cv.getBoundingClientRect(),ox=gr.left+gr.width/2-cr.left,oy=gr.top+gr.height*.4-cr.top;
  const cols=ex?['#56e8a2','#9ff5ca','#f4efe6','#ffffff','#f5c84b']:['#e8433a','#f5c84b','#f4efe6','#59d38f','#ffffff'];
  const ps=Array.from({length:ex?150:110},()=>{const a=-Math.PI/2+(Math.random()-.5)*Math.PI*1.5,v=6+Math.random()*10;return {x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,s:3+Math.random()*5,c:cols[Math.random()*cols.length|0],f:Math.random()<.3};});
  let last=performance.now(),life=0;
  const frame=t=>{if(!cv.isConnected)return;const dt=Math.min(40,t-last)/16.7;last=t;life+=dt*16.7;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
   const fade=Math.max(0,1-Math.max(0,life-1600)/900);if(fade<=0){ctx.clearRect(0,0,w,h);return;}
   for(const p of ps){p.vy+=.28*dt;p.vx*=Math.pow(.985,dt);p.vy*=Math.pow(.985,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;ctx.globalAlpha=fade;ctx.fillStyle=p.c;
    if(p.f){ctx.beginPath();ctx.arc(p.x,p.y,p.s*.45,0,6.283);ctx.fill();}else{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2*Math.abs(Math.cos(p.r*1.7))+1);ctx.restore();}}
   ctx.globalAlpha=1;fxRaf=requestAnimationFrame(frame);};
  cancelAnimationFrame(fxRaf);fxRaf=requestAnimationFrame(frame);}

 
 
 
 const PARTS=['.noel-status','.noel-prog','.noel-foot','.noel-feature-copy','.noel-door[data-noel-day]'];
 function patch(host,h){const root=host.querySelector('.noel'),tpl=document.createElement('template');tpl.innerHTML=h;const next=tpl.content.querySelector('.noel');
  if(!root||!next||root.className!==next.className)return false;
  for(const sel of PARTS){const a=[...root.querySelectorAll(sel)],b=[...next.querySelectorAll(sel)];if(a.length!==b.length)return false;
   a.forEach((el,i)=>{const nb=b[i];if(el.outerHTML===nb.outerHTML)return;
    
    if(el.classList.contains('is-flip'))return;
     if(held.has(Number(el.dataset.noelDay)))return;
    el.replaceWith(nb);});}
  return true;}
 function render(opts={}){
  const host=document.getElementById('viewRoot');if(!host)return;
  document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');
  const shown=!!host.querySelector('.noel'),h=html();
  if(shown&&h===lastHTML&&!opts.force)return;
  if(!(shown&&patch(host,h))){host.innerHTML=h;if(shown)host.querySelector('.noel')?.classList.add('is-quiet');
   if(!shown)try{scrollTo(0,0);requestAnimationFrame(()=>{if(here()&&scrollY)scrollTo(0,0);});}catch{}}
  lastHTML=h;snowStart();tick();nextTick();
 }
 globalThis.renderAdvent=render;
 if(typeof renderView==='function'){const prev=renderView;renderView=function(){if(onPage())render();else{leave();prev();}};}

 
 let snowRaf=0,flakes=[],snowCv=null;
 function snowStart(){const cv=document.querySelector('#viewRoot .noel-snow');if(!cv)return;if(cv===snowCv&&snowRaf)return;snowCv=cv;cancelAnimationFrame(snowRaf);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,dpr=Math.min(2,devicePixelRatio||1);let w=0,h=0,last=performance.now();
  const size=()=>{w=cv.clientWidth;h=cv.clientHeight;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);};size();
  const count=Math.round(Math.min(reduce?40:150,w*h/9000));
  flakes=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:.6+Math.random()*2.4,s:.25+Math.random()*.9,p:Math.random()*6.28,a:.35+Math.random()*.6}));
  const ctx=cv.getContext('2d');
  const frame=t=>{if(!onPage()||!cv.isConnected){snowRaf=0;return;}snowRaf=requestAnimationFrame(frame);
   const root=document.documentElement;if(document.hidden||root.classList.contains('yuro-idle')||root.classList.contains('yuro-hidden')){last=t;return;}
   const dt=Math.min(50,t-last)/16.7;last=t;if(cv.clientWidth!==w||cv.clientHeight!==h)size();
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff';
   for(const f of flakes){f.y+=f.s*dt*(reduce?.5:1)*(1+f.r*.25);f.p+=.012*dt;f.x+=Math.sin(f.p)*.35*dt;if(f.y>h+4){f.y=-4;f.x=Math.random()*w;}if(f.x>w+4)f.x=-4;if(f.x<-4)f.x=w+4;
    ctx.globalAlpha=f.a;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.283);ctx.fill();}
   ctx.globalAlpha=1;};
  snowRaf=requestAnimationFrame(frame);}

 function leave(){closeReveal(true);cancelAnimationFrame(snowRaf);snowRaf=0;snowCv=null;lastHTML='';}

 
 let tickT=0;function tick(){clearTimeout(tickT);if(!onPage())return;tickT=setTimeout(()=>{if(!onPage())return;nextTick();const st=document.querySelector('#viewRoot .noel-status');const h=html();if(h!==lastHTML){if(busy){tick();return;}render();}else tick();if(st&&!st.isConnected)return;},30000);}

 
 async function call(body){
  if(busy)throw Error('Ouverture en cours.');busy=true;
  try{
   
   if(sandbox()){const g=state,r=advClaim(g,body.action==='bonus'?'bonus':body.day===undefined?'all':body.day,now());if(typeof save==='function')save();return r;}
   if(typeof flushCloudSave==='function')await flushCloudSave();
   if(typeof cloudSaveState==='undefined'||!cloudSaveState.configured||cloudSaveState.blocked||cloudSaveState.error)throw Error('Synchronise ta progression avant d’ouvrir une case.');
   globalThis.yuroMarketBusy=true;if(typeof cloudSaveTimer!=='undefined')clearTimeout(cloudSaveTimer);
   const response=await fetch('/api/advent',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'claim',...body,revision:cloudSaveState.revision,partial:2}),signal:AbortSignal.timeout(20000)});
   const data=await response.json().catch(()=>({}));if(!response.ok)throw Error(data.error||'Calendrier indisponible. Réessaie dans un instant.');
   
   
   const g=data.save?.game;if(g&&Object.hasOwn(g,'storyEco')){if(state.story&&typeof state.story==='object'&&g.storyEco)state.story.eco=g.storyEco;delete g.storyEco;}
   if(typeof questApplyServerSave==='function')await questApplyServerSave(data);else if(typeof cloudReplaceAndReload==='function')await cloudReplaceAndReload(data,{explicit:true});
   return data;
  }finally{globalThis.yuroMarketBusy=false;busy=false;}
 }
 const sfx=n=>{if(!here())return;try{if(typeof yuroSfx==='function')yuroSfx(n);}catch{}};
 

 async function open(body,el){
  document.querySelectorAll('#viewRoot [data-noel-all]').forEach(b=>b.disabled=true);
  if(el)el.classList.add('is-opening');
  try{const r=await call(body);
   for(const n of r.days||[])held.add(n);
   if(typeof updateStats==='function')updateStats();
   if(!onPage()){held.clear();return;}
   reveal=r;showReveal(r,el?.getBoundingClientRect()||null);
   render({force:true});
  }catch(e){held.clear();el?.classList.remove('is-opening');if(typeof notify==='function')notify(e.message||'Ouverture impossible.');render({force:true});}
 }
 function openHeld(){const days=[...held];held.clear();if(!onPage()||!days.length){render({force:true});return;}
  const flip=days.map(n=>document.querySelector(`#viewRoot .noel-door[data-noel-day="${n}"]`)).filter(Boolean);
  for(const d of flip){d.classList.remove('is-opening','is-ready','is-today','is-locked');d.classList.add('is-flip');}
  requestAnimationFrame(()=>{for(const d of flip)d.classList.add('is-open');});
  setTimeout(()=>{flip.forEach(d=>d.classList.remove('is-flip'));if(onPage())render({force:true});},850);}
 document.addEventListener('click',e=>{
  const go=e.target.closest?.('[data-noel-go]');
  if(go){e.preventDefault();const run=()=>switchView(VIEW);if(typeof yuroWipe==='function'&&typeof view!=='undefined'&&view==='home')yuroWipe('✦','Calendrier de l’Avent',run);else run();return;}
  
  const m=e.target.closest?.('.noel-reveal');
  if(m){if(!m.classList.contains('is-done')){e.preventDefault();e.stopPropagation();rvFinish(m);return;}
   if(e.target.closest('[data-noel-close]')){e.preventDefault();closeReveal();}return;}
  if(!onPage())return;
  const t=e.target.closest?.('button');if(!t||!t.closest('.noel'))return;
  if(t.hasAttribute('data-noel-back')){switchView('home');return;}
  if(t.hasAttribute('data-noel-all')&&!t.hasAttribute('data-noel-bonus')){if(!busy)open({},null);return;}
  if(t.hasAttribute('data-noel-bonus')){if(!busy)open({action:'bonus'},null);return;}
  if(t.dataset.noelDay){const n=Number(t.dataset.noelDay);if(t.classList.contains('is-ready')){if(!busy)open({day:n},t);}else if(t.classList.contains('is-locked')){t.classList.remove('is-nudge');void t.offsetWidth;t.classList.add('is-nudge');if(typeof notify==='function')notify(now()<ADV.start?'Le calendrier de l’Avent ouvre le 1er décembre.':'Cette case s’ouvrira le '+n+' décembre.');}return;}
 });
 
 document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!onPage()||document.querySelector('dialog[open]'))return;if(rvEl){if(!rvEl.classList.contains('is-done'))rvFinish(rvEl);else closeReveal();}else switchView('home');});

 
 const visible=()=>now()<ADV.end+3*86400000;
 const TREE='<svg viewBox="0 0 24 24"><path d="M12 2l1.1 2.3 2.5.3-1.8 1.7.5 2.5L12 7.6 9.7 8.8l.5-2.5-1.8-1.7 2.5-.3Z" fill="#f5c84b"/><path d="M12 8l4.5 5h-2.2l3.7 4.5h-4.3V20h-3.4v-2.5H6l3.7-4.5H7.5Z" fill="currentColor"/></svg>';
 globalThis.advDockHTML=function(){if(!visible())return '';const o=info(),n=o.ready.length,c=esdeath(),img=c?thumb(c):'';
  const st=o.before?'Ouverture dans '+countdown():o.over?'Calendrier terminé':n?n+(n>1?' cases à ouvrir':' case à ouvrir'):'Prochaine case demain';
  return `<button type="button" class="gx-noel${n?' has-ready':''}" data-noel-go aria-label="Calendrier de l’Avent · ${esc(st)}">${img?`<img class="gx-noel-art" src="${esc(img)}" alt="" loading="lazy" draggable="false">`:''}<i class="gx-noel-snow" aria-hidden="true"></i><span class="gx-noel-tag">Noël</span><span class="gx-noel-copy"><b>Calendrier de l’Avent</b><small>${esc(st)}</small></span><span class="gx-noel-short">${TREE}Avent</span>${n?`<span class="gx-noel-dot">${n}</span>`:''}</button>`;};
 function navItem(){if(!visible())return;const nav=document.querySelector('.primary-nav');if(!nav||nav.querySelector('[data-view="advent"]'))return;const after=nav.querySelector('.nav-item[data-view="battlepass"]')||nav.querySelector('.nav-item[data-view="quests"]');if(!after)return;
  const b=document.createElement('button');b.type='button';b.className='nav-item noel-nav';b.dataset.view=VIEW;
  b.innerHTML='<span class="nav-icon noel-nav-ico" aria-hidden="true">'+TREE+'</span><span class="nav-copy"><b>Calendrier de l’Avent</b><em>1er au 25 décembre</em></span><span class="nav-chevron" aria-hidden="true">›</span>';after.after(b);}
 
 function dock(){const d=document.querySelector('#viewRoot .gx-dock');if(d&&!d.querySelector('.gx-noel')){const h=advDockHTML();if(h)d.insertAdjacentHTML('beforeend',h);}}
 
 new MutationObserver(()=>{if(!here()&&(snowRaf||rvTimers.length))leave();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-section']});
 function watch(){const nav=document.querySelector('.primary-nav');navItem();dock();if(nav)new MutationObserver(navItem).observe(nav,{childList:true});
  if(location.hash==='#avent'&&typeof switchView==='function')switchView(VIEW,{scroll:false});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"advent.js");}
/* gacha-ui.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof document.querySelector!=='function')return;
 const KEY='yuro-lobby-v1';
 const ACCENTS=[['#ff4d6d','Sakura'],['#19b5fe','Azur'],['#f5c84b','Or'],['#b07cff','Améthyste'],['#39e6a0','Jade'],['#ff8a3d','Braise'],['#d7ff3f','Néon'],['#f2ece0','Ivoire']];
 const MATS=[['glass','Verre'],['ivory','Ivoire'],['neon','Néon']];
 const SHAPES=[['bevel','Biseau'],['round','Arrondi'],['pill','Pilule'],['blade','Lame']];
 const LAYOUTS=[['tilt','Incliné'],['grid','Grille'],['list','Liste'],['dock','Dock']];
 const FRAMES=[['slant','Lame'],['card','Carte'],['full','Plein écran']];
 const WALLS=[['reflet','Reflet'],['encre','Encre'],['vitesse','Vitesse'],['aurore','Aurore'],['brume','Brume']];
 const FONTS=[['yuro','YURO','"Saira Condensed","Roboto Condensed","Arial Narrow",sans-serif','Kanit,"Saira Condensed",Outfit,sans-serif'],
  ['serif','Élégant','"Cormorant Garamond","Noto Serif",Georgia,serif','"Cormorant Garamond","Noto Serif",Georgia,serif'],
  ['tech','Tech','"Chakra Petch","JetBrains Mono",ui-monospace,monospace','"Chakra Petch","JetBrains Mono",ui-monospace,monospace'],
  ['soft','Doux','Outfit,system-ui,sans-serif','Outfit,system-ui,sans-serif']];
 const TILE_IDS=['combat','squad','collection','boosters','evolution','ranked','market','quests','guilds','friends','profile','ranking','hw26'];
 const MODS=[['player','Carte de joueur','Niveau, nom et expérience'],['clock','Horloge',''],['plate','Nom de l’assistant',''],['event','Événement en cours',''],['links','Raccourcis','Amis, profil, classement'],['kanji','Grand kanji en filigrane','']];
 const DEFAULTS={assistant:null,shuffle:false,accent:ACCENTS[0][0],mat:'glass',shape:'bevel',layout:'tilt',frame:'slant',wall:'reflet',side:'right',zoom:100,shift:0,glass:60,font:'yuro',motion:true,
  player:true,clock:true,voice:true,plate:true,event:true,links:true,kanji:true,landing:true,skin:true,order:TILE_IDS.slice(),hidden:['friends','profile','ranking','hw26'],big:['combat']};
 const THEMES=[
  ['Sakura','Le style d’origine',{accent:'#ff4d6d',mat:'glass',wall:'reflet'}],
  ['Tactique','Tuiles claires, fond encre',{accent:'#19b5fe',mat:'ivory',wall:'encre'}],
  ['Urbain','Tuiles néon, fond vitesse',{accent:'#d7ff3f',mat:'neon',wall:'vitesse'}]];
 const TIERS=['Commun','Rare','Épique','Légendaire','Mythique','Secret','Exclusive','Transcendant'];
 const LINES=[
  n=>`${n} au rapport. On ouvre un booster ?`,
  n=>`Ta collection n’attend que toi. ${n} veille sur l’album.`,
  n=>`${n} : « La Squad est prête. Dis-moi quand on y va. »`,
  n=>`Un doublon de plus, une étoile de plus. ${n} approuve.`,
  n=>`${n} : « Le marché bouge aujourd’hui, jette un œil. »`,
  n=>`Pas de pitié en Ranked. ${n} compte sur toi.`,
  n=>`${n} : « Tes quêtes du jour ne vont pas se faire toutes seules. »`,
  n=>`Chaque carte a une histoire. Celle de ${n} continue ici.`];
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const root=document.documentElement;
 const hex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v.toLowerCase():null;
 const inList=(list,v)=>list.some(([k])=>k===v);
 const BOOLS=['shuffle','motion','player','clock','voice','plate','event','links','kanji','landing','skin'];
 
 const LOCKED=['shuffle','zoom','shift','glass','shape','layout','font','player','clock','event','links','landing','skin','order','hidden','big'];
 const EDITABLE=['motion','plate','kanji'];

 
 function load(){let raw=null;try{raw=JSON.parse(localStorage.getItem(KEY)||'null');}catch{}const s={...DEFAULTS,order:DEFAULTS.order.slice(),hidden:DEFAULTS.hidden.slice(),big:DEFAULTS.big.slice()};if(raw&&typeof raw==='object'){
   if(Number.isSafeInteger(raw.assistant)&&raw.assistant>=0)s.assistant=raw.assistant;
   s.accent=hex(raw.accent)||s.accent;
   
   const mat=raw.mat||{bevel:'ivory',glass:'glass',neon:'neon'}[raw.tiles],wall=raw.wall||{art:'reflet',grid:'grille',stars:'voie',speed:'vitesse'}[raw.bg];
   if(inList(MATS,mat))s.mat=mat;if(inList(WALLS,wall))s.wall=wall;
   if(inList(SHAPES,raw.shape))s.shape=raw.shape;if(inList(LAYOUTS,raw.layout))s.layout=raw.layout;if(inList(FRAMES,raw.frame))s.frame=raw.frame;if(inList(FONTS,raw.font))s.font=raw.font;
   if(raw.side==='left'||raw.side==='right')s.side=raw.side;
   if(Number.isFinite(raw.zoom))s.zoom=Math.min(160,Math.max(100,Math.round(raw.zoom)));
   if(Number.isFinite(raw.shift))s.shift=Math.min(40,Math.max(-40,Math.round(raw.shift)));
   if(Number.isFinite(raw.glass))s.glass=Math.min(100,Math.max(0,Math.round(raw.glass)));
   for(const k of BOOLS)if(typeof raw[k]==='boolean')s[k]=raw[k];
   const ids=a=>Array.isArray(a)?[...new Set(a.filter(x=>TILE_IDS.includes(x)))]:null;
   const o=ids(raw.order);if(o)s.order=[...o,...TILE_IDS.filter(x=>!o.includes(x))];
   const h=ids(raw.hidden);if(h)s.hidden=h;const b=ids(raw.big);if(b)s.big=b;}
  for(const k of LOCKED)s[k]=Array.isArray(DEFAULTS[k])?DEFAULTS[k].slice():DEFAULTS[k];
  return s;}
 let cfg=load();
 const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch{}};
 const ui={custom:false,hidden:false,query:'',line:0,shuffled:null,tab:'themes'};
 
 try{document.fonts.load('700 16px "Saira Condensed"').then(f=>{if(!f||!f.length)return;root.classList.add('gx-fonts');requestAnimationFrame(()=>{try{dispatchEvent(new Event('resize'));}catch{}});}).catch(()=>{});}catch{}
 const fontOf=()=>FONTS.find(([k])=>k===cfg.font)||FONTS[0];
 function applySkin(){root.style.setProperty('--gx',cfg.accent);root.classList.toggle('gx-skin',cfg.skin!==false);
  const f=FONTS.find(([k])=>k===cfg.font)||FONTS[0];
  if(cfg.skin!==false){root.dataset.gxShape=cfg.shape;root.dataset.gxFont=cfg.font;root.style.setProperty('--gx-display',f[2]);root.style.setProperty('--gx-title',f[3]);}
  else{delete root.dataset.gxShape;delete root.dataset.gxFont;root.style.removeProperty('--gx-display');root.style.removeProperty('--gx-title');}}
 applySkin();

 
 const ready=()=>typeof state!=='undefined'&&typeof cards!=='undefined'&&typeof switchView==='function'&&typeof headings!=='undefined';
 const owns=c=>!!c&&state.qty&&state.qty[c.id]>0;
 const tier=c=>TIERS.indexOf(c.rarity);
 const colorOf=c=>(typeof rarityColors!=='undefined'&&rarityColors[c.rarity])||c.color||'#a49c8c';
 const shortRarity=c=>c.rarity==='Transcendant'?'TRS':typeof rarityLabel==='function'?rarityLabel(c.rarity):c.rarity;
 const art=c=>{try{return typeof hostedArtUrl==='function'?hostedArtUrl(c.image):c.image;}catch{return c.image;}};
 const thumb=c=>{const u=String(art(c)||'');return /\/card-art\/[0-9a-f]+\.webp$/.test(u)?u.replace('/card-art/','/card-art/t/'):u;};
 function ownedCards(){return cards.filter(owns);}
 function pool(){const fav=(state.favorites||[]).map(id=>typeof cardById==='function'?cardById(id):null).filter(owns);if(fav.length)return fav;return ownedCards().sort((a,b)=>tier(b)-tier(a)||a.id-b.id).slice(0,12);}
 function assistant(){
  if(cfg.shuffle){const p=pool();if(p.length){if(ui.shuffled===null||!p.some(c=>c.id===ui.shuffled))ui.shuffled=p[Math.floor(Math.random()*p.length)].id;return p.find(c=>c.id===ui.shuffled);}}
  const chosen=cfg.assistant!==null&&typeof cardById==='function'?cardById(cfg.assistant):null;if(owns(chosen))return chosen;return pool()[0]||null;}
 function level(){try{return playerLevel(normalizePlayerProgress(state.playerProgress));}catch{return {level:1,current:0,next:1};}}
 function playerName(){try{return (typeof discordAccount!=='undefined'&&discordAccount.user?.name)||'Collectionneur';}catch{return 'Collectionneur';}}
 function squad(){try{const t=storyAvailableTeam();return {n:t.length,power:t.map(c=>storyUnit(c)).reduce((s,u)=>s+u.attack,0)};}catch{return {n:0,power:0};}}
 function freePacks(){try{return calculateFreeBoosters(state.freeBoosters,state.freeBoosterAt);}catch{return null;}}
  const has=v=>!!headings[v]&&!(v==='hw26'&&typeof HW26!=='undefined'&&HW26.closed);
 const fr=n=>Number(n||0).toLocaleString('fr-FR');
 const packText=fp=>fp?(fp.count>0?`<b>${fp.count}</b> gratuit${fp.count>1?'s':''}`:`<b>${typeof freeBoosterTime==='function'?freeBoosterTime(fp.remaining):'…'}</b>`):'';

 
 function tileDefs(){
  const own=ownedCards().length,sq=squad();
  return {
   combat:{k:'戦',label:'Combat',sub:'Story · Raid · Château',meta:`<b>${sq.n}</b>/3 en Squad`,ok:true},
   squad:{k:'隊',label:'Squad',sub:'Compose ton équipe',meta:sq.power?`<b>${fr(sq.power)}</b> puissance`:'',ok:true},
   collection:{k:'集',label:'Collection',sub:'Cartes & univers',meta:`<b>${fr(own)}</b>/${fr(cards.length)}`,ok:true},
   boosters:{k:'開',label:'Boosters',sub:'Invocation',accent:true,meta:packText(freePacks()),metaId:'gxPackMeta',ok:true},
   evolution:{k:'進',label:'Évolution',sub:'Éveille tes cartes',ok:has('evolution')},
   ranked:{k:'位',label:'Ranked',sub:'Duel classé',accent:true,ok:!!document.querySelector('.nav-item[data-view="ranked"]')},
   market:{k:'市',label:'Marché',sub:'Ventes & échanges',ok:has('market')},
   quests:{k:'任',label:'Quêtes',sub:'Défis du jour',ok:has('quests')},
   guilds:{k:'団',label:'Guildes',sub:'Chat & entraide',ok:has('guilds')},
   friends:{k:'友',label:'Amis',sub:'Liste & messages',ok:has('friends')},
   profile:{k:'己',label:'Profil',sub:'Ta vitrine',ok:has('profile')},
   ranking:{k:'番',label:'Classement',sub:'Les meilleurs',ok:has('ranking')},
   hw26:{k:'祭',label:'Halloween',sub:'Événement',accent:true,ok:has('hw26')},
   battlepass:{k:'券',label:'Passe de combat',sub:'Saison',ok:false}};
 }
 function tile(id,o,i){const big=cfg.big.includes(id);return `<button type="button" class="gx-tile gx-t-${id}${o.accent?' is-accent':''}${big?' is-wide':''}" data-gx-go="${id}" style="--i:${i}"><span class="gx-tile-k" aria-hidden="true" lang="ja">${o.k}</span><span class="gx-tile-copy"><b>${esc(o.label)}</b><small>${esc(o.sub)}</small></span>${o.meta?`<span class="gx-tile-meta"${o.metaId?` id="${o.metaId}"`:''}>${o.meta}</span>`:''}<i class="gx-tile-edge" aria-hidden="true"></i></button>`;}
 function tilesHTML(){const defs=tileDefs();return  (typeof bpHomeTile==='function'?bpHomeTile():'')+cfg.order.filter(id=>defs[id]?.ok&&!cfg.hidden.includes(id)).map((id,i)=>tile(id,defs[id],i)).join('');}
 function eventHTML(){
  if(has('hw26'))return `<button type="button" class="gx-event" data-gx-go="hw26"><img src="assets/hw26-cover.webp" alt="" loading="lazy" draggable="false"><span class="gx-event-tag">ÉVÉNEMENT</span><span class="gx-event-copy"><b>La Nuit des Citrouilles</b><small>Bonbons, citrouilles et cartes exclusives</small></span></button>`;
   return '';}
 function clockText(){const d=new Date();return {t:d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}),d:d.toLocaleDateString('fr-FR',{weekday:'short',day:'2-digit',month:'short'}).replace(/\./g,'')};}

 
 function lobbyHTML(){
  const a=assistant(),lv=level(),pct=Math.max(0,Math.min(100,Math.round(100*lv.current/Math.max(1,lv.next)))),ck=clockText(),first=a?a.name.split(/[\s(]/)[0]:'YURO';
  const line=LINES[ui.line%LINES.length](first),g=cfg.glass/100;
  return `<section class="gx-lobby${ui.hidden?' is-hidden-ui':''}${ui.custom?' is-custom':''}${cfg.motion?'':' is-still'}" data-tiles="${cfg.mat}" data-shape="${cfg.shape}" data-layout="${cfg.layout}" data-frame="${cfg.frame}" data-wall="${cfg.wall}" data-side="${cfg.side}" data-font="${cfg.font}" style="--gx-display:${esc(fontOf()[2])};--gx-title:${esc(fontOf()[3])};--gx:${cfg.accent};--gx-r:${a?colorOf(a):cfg.accent};--gx-zoom:${cfg.zoom/100};--gx-shift:${cfg.shift}%;--gx-ga:${g};--gx-blur:${Math.round(4+g*26)}px" aria-label="Accueil">
  <div class="gx-bg" aria-hidden="true">${a&&cfg.wall==='reflet'?`<img src="${esc(thumb(a))}" alt="" draggable="false">`:''}<i class="gx-bg-fx"></i><i class="gx-bg-veil"></i></div>
  ${cfg.kanji?'<span class="gx-kanji" aria-hidden="true" lang="ja">結</span>':''}
  <div class="gx-stage">
   <button type="button" class="gx-art" data-gx-talk aria-label="${a?esc(a.name)+', ton assistant':'Aucun assistant'}">${a?`<img src="${esc(art(a))}" alt="" draggable="false"><span class="gx-art-shine" aria-hidden="true"></span>`:'<span class="gx-art-empty" lang="ja">結</span>'}</button>
   ${a&&cfg.plate?`<div class="gx-nameplate"><span class="gx-rar">${esc(shortRarity(a))}</span><b>${esc(a.name)}</b><small>${esc(a.series||'')}</small></div>`:''}
  </div>
  <div class="gx-hud">
   ${cfg.player?`<div class="gx-player"><span class="gx-ring" style="--p:${pct}"><b>${lv.level}</b><small>LV</small></span><span class="gx-player-copy"><small>COLLECTIONNEUR</small><b>${esc(playerName())}</b><i><em style="width:${pct}%"></em></i><small class="gx-xp">${fr(lv.current)} / ${fr(lv.next)} XP</small></span></div>`:'<span></span>'}
   ${cfg.clock?`<div class="gx-clock"><b id="gxClock">${ck.t}</b><small id="gxDate">${esc(ck.d)}</small></div>`:''}
  </div>
  
  <div class="gx-ctl${cfg.player?'':' is-top'}">
   <button type="button" class="gx-round" data-gx-hide aria-pressed="${ui.hidden}" title="${ui.hidden?'Afficher l’interface':'Masquer l’interface'}" aria-label="${ui.hidden?'Afficher l’interface':'Masquer l’interface'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>${ui.hidden?'':'<path d="M4 20 20 4"/>'}</svg></button>
   <button type="button" class="gx-round" data-gx-swap title="Changer d’assistant" aria-label="Changer d’assistant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.3L4 8.5M4 4v4.5h4.5M4 13a8 8 0 0 0 14.3 4.3L20 15.5m0 4.5v-4.5h-4.5"/></svg></button>
   <button type="button" class="gx-pill" data-gx-custom aria-expanded="${ui.custom}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.8-1.8 0-1.4-1-1.6-1-2.7 0-.9.7-1.5 1.6-1.5H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8Z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>Personnaliser</button>
  </div>
  ${cfg.event||cfg.links?`<div class="gx-dock">${cfg.event?eventHTML():''}${cfg.links?'<div class="gx-dock-links"><button type="button" data-gx-go="friends"><span lang="ja" aria-hidden="true">友</span>Amis</button><button type="button" data-gx-go="profile"><span lang="ja" aria-hidden="true">己</span>Profil</button><button type="button" data-gx-go="ranking"><span lang="ja" aria-hidden="true">番</span>Classement</button></div>':''}${ typeof advDockHTML==='function'?advDockHTML():''}</div>`:''}
  <nav class="gx-menu" aria-label="Menu principal"><div class="gx-menu-grid">${tilesHTML()}</div></nav>
  ${ui.custom?customHTML(a):''}
  </section>`;}

 
 const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
 
 
 
 function pickList(){const q=norm(ui.query);return ownedCards().filter(c=>!q||norm(c.name+' '+c.series).includes(q)).sort((x,y)=>tier(y)-tier(x)||x.name.localeCompare(y.name,'fr'));}
 function pickBtn(c,a){return `<button type="button" class="gx-pick${a&&a.id===c.id&&!cfg.shuffle?' is-on':''}" data-gx-assist="${c.id}" style="--r:${colorOf(c)}" title="${esc(c.name)} · ${esc(c.series||'')}" aria-pressed="${!!(a&&a.id===c.id&&!cfg.shuffle)}"><img src="${esc(thumb(c))}" data-gx-full="${esc(art(c)||'')}" alt="" loading="lazy" draggable="false"><span>${esc(c.name)}</span></button>`;}
 
 
 document.addEventListener('error',e=>{const i=e.target;if(!(i instanceof HTMLImageElement)||!i.closest('.gx-pick'))return;const f=i.dataset.gxFull;if(f&&i.getAttribute('src')!==f){i.src=f;}else i.closest('.gx-pick').classList.add('is-noart');},true);
 function pickerHTML(a){const list=pickList();return list.length?list.map(c=>pickBtn(c,a)).join(''):'<p class="gx-empty">Aucune carte possédée ne correspond.</p>';}
 const picksKey=()=>ui.query+'|'+ownedCards().length;
 function fillPicks(el){const list=pickList(),job=(el._gxJob=(el._gxJob||0)+1);el.dataset.key=picksKey();
  if(!list.length){el.innerHTML='<p class="gx-empty">Aucune carte possédée ne correspond.</p>';return;}
  const first=60,chunk=240;el.innerHTML=list.slice(0,first).map(c=>pickBtn(c,assistant())).join('');let i=first;
  const step=()=>{if(el._gxJob!==job||i>=list.length)return;const a=assistant();el.insertAdjacentHTML('beforeend',list.slice(i,i+chunk).map(c=>pickBtn(c,a)).join(''));i+=chunk;setTimeout(step,16);};
  setTimeout(step,16);}
 function syncPicks(el){const a=assistant(),want=a&&!cfg.shuffle?el.querySelector(`.gx-pick[data-gx-assist="${a.id}"]`):null;[...el.querySelectorAll('.gx-pick.is-on'),want].filter(Boolean).forEach(b=>{const on=!!(a&&String(a.id)===b.dataset.gxAssist&&!cfg.shuffle);if(b.classList.contains('is-on')!==on){b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',String(on));}});}
 const sw=(k,label,hint)=>`<label class="gx-switch"><input type="checkbox" data-gx-toggle="${k}" ${cfg[k]?'checked':''}><i aria-hidden="true"></i><span><b>${label}</b>${hint?`<small>${hint}</small>`:''}</span></label>`;
 const seg=(key,list)=>`<div class="gx-seg">${list.map(([k,l])=>`<button type="button" data-gx-set="${key}:${k}" class="${cfg[key]===k?'is-on':''}" aria-pressed="${cfg[key]===k}">${l}</button>`).join('')}</div>`;
 const range=(k,label,min,max,step,out)=>`<label class="gx-range"><span>${label} <b id="gxOut-${k}">${out}</b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${cfg[k]}" data-gx-range="${k}"></label>`;
 const themeOn=p=>Object.entries(p).every(([k,v])=>cfg[k]===v);
 const TABS=[['themes','Thèmes'],['assist','Assistant'],['menu','Menu'],['decor','Décor']];
 function tabHTML(a){
  if(ui.tab==='themes')return `<section><h3><span>01</span>Thèmes rapides</h3><p>Un clic change la couleur, les tuiles et le fond. Le reste de tes réglages ne bouge pas.</p>
    <div class="gx-themes">${THEMES.map(([n,d,p],i)=>`<button type="button" class="gx-theme${themeOn(p)?' is-on':''}" data-gx-theme="${i}" data-wall="${p.wall}" style="--c:${p.accent}" aria-pressed="${themeOn(p)}"><i class="gx-theme-bg" aria-hidden="true"></i><i class="gx-theme-tile s-${p.shape} m-${p.mat}" aria-hidden="true"></i><span><b>${n}</b><small>${d}</small></span></button>`).join('')}</div></section>
   <section><h3><span>02</span>Couleur d’accent</h3><div class="gx-swatches">${ACCENTS.map(([c,n])=>`<button type="button" class="gx-swatch${cfg.accent===c?' is-on':''}" data-gx-accent="${c}" style="--c:${c}" title="${n}" aria-label="${n}" aria-pressed="${cfg.accent===c}"></button>`).join('')}<label class="gx-swatch gx-swatch-free${ACCENTS.some(([c])=>c===cfg.accent)?'':' is-on'}" title="Couleur libre"><input type="color" id="gxAccentFree" value="${cfg.accent}" aria-label="Couleur libre"></label></div>
    <p class="gx-note">La couleur d’accent s’applique à tout le site.</p></section>`;
  if(ui.tab==='assist')return `<section><h3><span>01</span>Assistant</h3><p>La carte qui t’accueille. Seules tes cartes possédées sont proposées.</p>
    <label class="gx-search"><span aria-hidden="true">⌕</span><input type="search" id="gxAssistSearch" placeholder="Chercher un personnage ou un univers…" aria-label="Chercher une carte" value="${esc(ui.query)}"></label>
    <div class="gx-picks" id="gxPicks"></div></section>
   <section><h3><span>02</span>Cadre</h3>${seg('frame',FRAMES)}
    ${sw('plate','Nom de l’assistant')}</section>`;
  if(ui.tab==='menu')return `<section><h3><span>01</span>Côté du menu</h3>${seg('side',[['right','Menu à droite'],['left','Menu à gauche']])}</section>
   <section><h3><span>02</span>Matière des tuiles</h3>${seg('mat',MATS)}</section>`;
  if(ui.tab==='decor')return `<section><h3><span>01</span>Fond d’écran</h3><p>Cinq fonds, teintés par ta couleur d’accent.</p>
    <div class="gx-walls">${WALLS.map(([k,l])=>`<button type="button" class="gx-wall${cfg.wall===k?' is-on':''}" data-gx-set="wall:${k}" data-wall="${k}" aria-pressed="${cfg.wall===k}"><i aria-hidden="true"></i><span>${l}</span></button>`).join('')}</div></section>
   <section><h3><span>02</span>Ambiance</h3>${sw('kanji','Grand kanji en filigrane')}${sw('motion','Animations','Fonds animés, reflets et entrées des tuiles')}</section>
   <section><button type="button" class="gx-reset" data-gx-reset>Tout rétablir</button><p class="gx-note">Ces réglages sont visuels et restent sur cet appareil.</p></section>`;
  return '';
 }
 function customHTML(a){return `<aside class="gx-custom" role="dialog" aria-label="Personnaliser l’accueil">
  <header><div><small>STYLE · 飾</small><h2>Personnaliser</h2></div><button type="button" class="gx-round" data-gx-custom aria-label="Fermer la personnalisation">×</button></header>
  <nav class="gx-tabs" role="tablist">${TABS.map(([k,l])=>`<button type="button" role="tab" data-gx-tab="${k}" class="${ui.tab===k?'is-on':''}" aria-selected="${ui.tab===k}">${l}</button>`).join('')}</nav>
  <div class="gx-custom-body">${tabHTML(a)}</div></aside>`;}

 function render(keepFocus){
  const host=document.getElementById('viewRoot');if(!host)return;
  document.querySelector('.page-heading')?.classList.add('hidden');document.querySelector('.stats')?.classList.add('hidden');
  const body=host.querySelector('.gx-custom-body'),scroll=body?body.scrollTop:0,picks=host.querySelector('#gxPicks'),ps=picks?picks.scrollTop:0,wasTab=host.querySelector('.gx-tabs .is-on')?.dataset.gxTab;
  if(root.dataset.section!=='home')root.dataset.section='home';
  host.innerHTML=lobbyHTML();measure();
  
  const np=host.querySelector('#gxPicks');let keep=null;
  if(np){if(picks&&picks.dataset.key===picksKey()){np.replaceWith(picks);syncPicks(picks);keep=picks;}else fillPicks(np);}
  const nb=host.querySelector('.gx-custom-body');if(nb&&wasTab===ui.tab&&scroll)nb.scrollTop=scroll;if(keep&&ps)keep.scrollTop=ps;
  if(ui.custom)host.querySelector('.gx-lobby').classList.add('no-intro');
  if(keepFocus){const el=host.querySelector(keepFocus);if(el){try{el.focus({preventScroll:true});}catch{}}}
 }
 function measure(){if(root.classList.contains('gx-skin')){root.style.setProperty('--gx-top','0px');return;}const bar=document.querySelector('body>.topbar');let top=0;if(bar){const r=bar.getBoundingClientRect();top=Math.max(0,Math.round(r.bottom));}root.style.setProperty('--gx-top',top+'px');}
 const onHome=()=>typeof view!=='undefined'&&view==='home';

 
 function go(target){
  if(!headings[target]&&target!=='ranked'&&target!=='squad')return;
  const d=tileDefs()[target],run=()=>{if(target==='squad'){try{storyMode='squad';sessionStorage.setItem('yuro-combat-mode','squad');}catch{}switchView('combat');return;}if(target==='combat'){try{storyMode='home';}catch{}}switchView(target);};
  const el=document.querySelector(`.gx-lobby [data-gx-go="${target}"]`);if(el)el.classList.add('is-pressed');
  if(typeof yuroWipe==='function')yuroWipe(d?.k,d?.label,run);else run();}
 function update(patch,focus){Object.assign(cfg,patch);store();applySkin();render(focus);}
 const SETS={mat:MATS,frame:FRAMES,wall:WALLS,side:[['left'],['right']]};
 document.addEventListener('click',e=>{
  if(!onHome())return;const t=e.target.closest?.('button,[data-gx-go]');if(!t||t.disabled||!t.closest('.gx-lobby'))return;
  if(t.dataset.gxGo){go(t.dataset.gxGo);return;}
  if(t.hasAttribute('data-gx-hide')){ui.hidden=!ui.hidden;if(ui.hidden)ui.custom=false;render('[data-gx-hide]');return;}
  if(t.hasAttribute('data-gx-swap')){const p=pool();if(!p.length)return;const cur=assistant(),i=p.findIndex(c=>cur&&c.id===cur.id),next=p[(i+1)%p.length];ui.line++;if(cfg.shuffle){ui.shuffled=next.id;render('[data-gx-swap]');}else update({assistant:next.id},'[data-gx-swap]');return;}
  if(t.hasAttribute('data-gx-custom')){ui.custom=!ui.custom;ui.hidden=false;render(ui.custom?'.gx-custom [data-gx-custom]':'.gx-ctl [data-gx-custom]');return;}
  if(t.dataset.gxTab&&TABS.some(([k])=>k===t.dataset.gxTab)){ui.tab=t.dataset.gxTab;render(`[data-gx-tab="${ui.tab}"]`);return;}
  if(t.hasAttribute('data-gx-talk')){ui.line++;const v=document.querySelector('.gx-voice');const a=assistant();if(v&&a){v.lastChild.nodeValue=LINES[ui.line%LINES.length](a.name.split(/[\s(]/)[0]);v.classList.remove('is-pop');void v.offsetWidth;v.classList.add('is-pop');}return;}
  if(t.dataset.gxTheme!==undefined){const th=THEMES[Number(t.dataset.gxTheme)];if(th){ui.custom=true;update({...th[2]},`[data-gx-theme="${t.dataset.gxTheme}"]`);}return;}
  if(t.dataset.gxAssist!==undefined){const id=Number(t.dataset.gxAssist);if(Number.isSafeInteger(id))update({assistant:id},`[data-gx-assist="${id}"]`);return;}
  if(t.dataset.gxAccent){const c=hex(t.dataset.gxAccent);if(c)update({accent:c},`[data-gx-accent="${c}"]`);return;}
  if(t.dataset.gxSet){const [k,v]=t.dataset.gxSet.split(':');if(SETS[k]&&inList(SETS[k],v))update({[k]:v},`[data-gx-set="${k}:${v}"]`);return;}
  if(t.dataset.gxMove){const [id,d]=t.dataset.gxMove.split(':'),defs=tileDefs(),rows=cfg.order.filter(x=>defs[x]?.ok),i=rows.indexOf(id),j=i+Number(d);if(i<0||j<0||j>=rows.length)return;
   const order=cfg.order.slice(),a=order.indexOf(id),b=order.indexOf(rows[j]);[order[a],order[b]]=[order[b],order[a]];update({order},`[data-gx-move="${id}:${d}"]`);return;}
  if(t.dataset.gxBig&&TILE_IDS.includes(t.dataset.gxBig)){const id=t.dataset.gxBig;update({big:cfg.big.includes(id)?cfg.big.filter(x=>x!==id):[...cfg.big,id]},`[data-gx-big="${id}"]`);return;}
  if(t.dataset.gxVis&&TILE_IDS.includes(t.dataset.gxVis)){const id=t.dataset.gxVis;update({hidden:cfg.hidden.includes(id)?cfg.hidden.filter(x=>x!==id):[...cfg.hidden,id]},`[data-gx-vis="${id}"]`);return;}
  if(t.hasAttribute('data-gx-reset')){cfg={...DEFAULTS,assistant:cfg.assistant,order:DEFAULTS.order.slice(),hidden:DEFAULTS.hidden.slice(),big:DEFAULTS.big.slice()};ui.shuffled=null;store();applySkin();render('[data-gx-reset]');return;}
 });
 document.addEventListener('change',e=>{
  if(!onHome())return;const t=e.target;if(!t.closest?.('.gx-custom'))return;
  if(t.dataset.gxToggle&&EDITABLE.includes(t.dataset.gxToggle)){update({[t.dataset.gxToggle]:t.checked},`[data-gx-toggle="${t.dataset.gxToggle}"]`);return;}
  if(t.id==='gxAccentFree'){const c=hex(t.value);if(c)update({accent:c},'#gxAccentFree');return;}
  if(t.dataset.gxRange){store();}
 });
 document.addEventListener('input',e=>{
  if(!onHome())return;const t=e.target;if(!t.closest?.('.gx-custom'))return;
  if(t.id==='gxAssistSearch'){ui.query=t.value;const p=document.getElementById('gxPicks');if(p){fillPicks(p);p.scrollTop=0;}return;}
  const k=t.dataset.gxRange;if(false){const v=Number(t.value);if(!Number.isFinite(v))return;
   cfg[k]=k==='zoom'?Math.min(160,Math.max(100,v)):k==='shift'?Math.min(40,Math.max(-40,v)):Math.min(100,Math.max(0,v));
   const l=document.querySelector('.gx-lobby');if(l){l.style.setProperty('--gx-zoom',cfg.zoom/100);l.style.setProperty('--gx-shift',cfg.shift+'%');l.style.setProperty('--gx-ga',cfg.glass/100);l.style.setProperty('--gx-blur',Math.round(4+cfg.glass/100*26)+'px');}
   const o=document.getElementById('gxOut-'+k);if(o)o.textContent=k==='shift'?(cfg.shift>0?'+':'')+cfg.shift:cfg[k]+' %';}
 });
 document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!onHome()||document.querySelector('dialog[open]'))return;if(ui.custom){ui.custom=false;render('.gx-ctl [data-gx-custom]');}else if(ui.hidden){ui.hidden=false;render('[data-gx-hide]');}});
 
 let seen='';const signature=()=>{try{const s=squad();return [level().level,ownedCards().length,s.n,s.power,assistant()?.id??''].join('|');}catch{return '';}};
 setInterval(()=>{if(!onHome()||document.hidden)return;const sig=signature();if(sig!==seen){const first=seen==='';seen=sig;if(!first&&!ui.custom&&!document.querySelector('dialog[open]')&&document.querySelector('.gx-lobby')){render();return;}}
  

  const setText=(el,t)=>{const n=el.firstChild;if(n&&n.nodeType===3&&!n.nextSibling){if(n.data!==t)n.data=t;}else if(el.textContent!==t)el.textContent=t;};
  const c=document.getElementById('gxClock');if(c)setText(c,clockText().t);
  const m=document.getElementById('gxPackMeta');if(m){const h=packText(freePacks());if(h&&m.innerHTML!==h){const only=/^<b>([^<]*)<\/b>$/.exec(h),b0=m.firstElementChild;if(only&&m.childNodes.length===1&&b0?.localName==='b')setText(b0,only[1].replace(/&amp;/g,'&'));else m.innerHTML=h;}}},1000);
 addEventListener('resize',()=>{if(onHome())measure();},{passive:true});

 
 function boot(){
  if(!ready())return;
  headings.home=['TON QUARTIER GÉNÉRAL','Accueil','Ton écran d’accueil, à ton image.'];
  const prev=renderView;renderView=function(...a){if(view==='home'){render();return;}return prev.call(this,...a);};
  
  const brand=document.querySelector('.topbar .brand');if(brand){brand.setAttribute('href','#home');brand.setAttribute('aria-label','YURO, accueil');brand.title='Accueil';brand.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();e.stopPropagation(); if(view!=='home')switchView('home');});}
  const bar=document.querySelector('body>.topbar');if(bar&&brand&&!bar.querySelector('.gx-menu-btn')){const m=document.createElement('button');m.type='button';m.className='gx-menu-btn';m.setAttribute('aria-expanded','false');m.setAttribute('aria-label','Ouvrir le menu');m.innerHTML='<i aria-hidden="true"><b></b><b></b><b></b></i>Menu';brand.after(m);
   const close=()=>{root.classList.remove('gx-nav-open');m.setAttribute('aria-expanded','false');};
    
   const markMenu=()=>{try{const defs=tileDefs(),shown=new Set(cfg.order.filter(id=>defs[id]?.ok&&!cfg.hidden.includes(id)));if(cfg.links)['friends','profile','ranking'].forEach(v=>shown.add(v));document.querySelectorAll('.sidebar .nav-item[data-view]').forEach(n=>n.classList.toggle('gx-on-home',shown.has(n.dataset.view)));}catch{}};
   m.addEventListener('click',e=>{e.stopPropagation();const open=!root.classList.contains('gx-nav-open');if(open)markMenu();root.classList.toggle('gx-nav-open',open);m.setAttribute('aria-expanded',String(open));});
   document.addEventListener('click',e=>{if(!root.classList.contains('gx-nav-open'))return;if(e.target.closest('.sidebar .nav-item[data-view]')){setTimeout(close,0);return;}if(!e.target.closest('.sidebar,.gx-menu-btn'))close();});
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('gx-nav-open')){close();m.focus();}});}
  
  

  const reopened=()=>{try{const n=performance.getEntriesByType('navigation')[0];return !n||n.type!=='reload';}catch{return true;}};
  const land=()=>{try{const h=location.hash.slice(1);if(cfg.landing&&ownedCards().length>0&&(!h&&view==='collection'||reopened()&&['boosters','collection'].includes(h)&&view===h))switchView('home',{scroll:false});}catch{}};
  if(location.hash==='#home')setTimeout(()=>{try{if(view!=='home')switchView('home',{scroll:false});}catch{}},0);else setTimeout(land,0);
 }
 try{boot();}catch(error){try{console.warn('[gacha-ui]',error);}catch{}}
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"gacha-ui.js");}
/* topnav.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined'||typeof document.querySelector!=='function')return;
 const KANJI={boosters:'開',collection:'集',favorites:'集',album:'集',combat:'戦',hw26:'祭',halloween:'祭',market:'市',evolution:'進',guilds:'団',contest:'催',cagnotte:'援',discord:'話',minigames:'遊',prestige:'栄',import:'取',admin:'管',ranking:'番',ranked:'位',quests:'任',friends:'友',profile:'己'};
 const SECONDARY=new Set(['cagnotte','discord','minigames','prestige','import','admin']);
 const EVENT=new Set(['hw26','halloween']);
 const SUB={combat:'sidebarCombatModes'}; 
 const mobile=matchMedia('(max-width:760px)');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const label=b=>{let t=(b.querySelector('.nav-copy b')?.firstChild?.nodeValue||b.querySelector('.nav-copy b')?.textContent||b.textContent||'').replace(/\s+/g,' ').trim();if(t===t.toUpperCase()&&t.length>3)t=t.charAt(0)+t.slice(1).toLowerCase();return t;};
 let nav,side,more,morePanel,profile,acct,acctBtn,acctPanel,lastTrigger=0;

 
 function tag(){
  
  {const c=nav.querySelector(':scope>.nav-item[data-view="combat"]'),evo=nav.querySelector(':scope>.nav-item[data-view="evolution"]');
   if(c&&evo){const m=document.getElementById('sidebarCombatModes');const a=m&&c.nextElementSibling===m?m:c;if(a.nextElementSibling!==evo)a.after(evo);}}
  
  {const rk=nav.querySelector(':scope>.nav-item[data-view="ranked"]');if(rk){const main=[...nav.querySelectorAll(':scope>.nav-item[data-view]')].filter(b=>b!==rk&&!SECONDARY.has(b.dataset.view)),last=main[main.length-1];
   
   
   if(last){let ok=false;for(let n=last.nextElementSibling;n;n=n.nextElementSibling){if(n===rk){ok=true;break;}if(n.matches('.nav-item[data-view]')&&!SECONDARY.has(n.dataset.view))break;}
    if(!ok){const sub=SUB[last.dataset.view]&&document.getElementById(SUB[last.dataset.view]);(sub&&last.nextElementSibling===sub?sub:last).after(rk);}}}}
  for(const b of nav.querySelectorAll(':scope>.nav-item[data-view]')){
   const v=b.dataset.view;if(b.dataset.tnK!==(KANJI[v]||'・'))b.dataset.tnK=KANJI[v]||'・';
   if(SECONDARY.has(v)&&!b.hasAttribute('data-tn-secondary'))b.dataset.tnSecondary='';if(EVENT.has(v)&&!b.hasAttribute('data-tn-event'))b.dataset.tnEvent='';
   if(SUB[v]&&!b.hasAttribute('data-tn-sub')){b.dataset.tnSub='';b.setAttribute('aria-haspopup','true');}
   const l=label(b);if(l&&b.getAttribute('aria-label')!==l&&!b.querySelector('.nav-free-booster-badge:not([hidden])'))b.setAttribute('aria-label',l);
  }
  const packs=nav.querySelector('#navPacks');if(packs){const z=!(Number(packs.textContent)>0);if(packs.classList.contains('tn-zero')!==z)packs.classList.toggle('tn-zero',z);}
  
  for(const b of nav.querySelectorAll(':scope>.nav-item[data-view]')){const on=b.classList.contains('active');if(on&&b.getAttribute('aria-current')!=='page')b.setAttribute('aria-current','page');else if(!on&&b.hasAttribute('aria-current'))b.removeAttribute('aria-current');}
 }
 const items=()=>[...nav.querySelectorAll(':scope>.nav-item[data-view]')];
 
 function exists(b){const was=b.classList.contains('tn-fold');if(was)b.classList.remove('tn-fold');const ok=getComputedStyle(b).display!=='none';if(was)b.classList.add('tn-fold');return ok;}
 
 
 
 
 
 const TRANSIENT=new Set(['active','tn-fold','is-open','ym-tap']);let fitMemo=null,navW=-1;
 
 
 
 let navVer=0,navMO=null;const itemHTML=new WeakMap();const inItem=n=>{for(let e=n&&n.nodeType===1?n:n?.parentElement;e&&e!==nav;e=e.parentElement)if(e.parentElement===nav)return e.matches?.('.nav-item[data-view]');return false;};
 const fx=n=>n.nodeType===1&&(n.classList?.contains('press-ripple')||n.localName==='ym-ink');
 function navRecords(rs){for(const r of rs){
  if(r.type==='childList'){if(r.target===nav){if([...r.addedNodes,...r.removedNodes].some(n=>!fx(n)))navVer++;continue;}if(!inItem(r.target))continue;if([...r.addedNodes,...r.removedNodes].every(fx))continue;
   
   let it=r.target.nodeType===1?r.target:r.target.parentElement;while(it&&it.parentElement!==nav)it=it.parentElement;const html=it?it.innerHTML.replace(/<span class="press-ripple"[^>]*><\/span>/g,''):'';if(it&&itemHTML.get(it)===html)continue;if(it)itemHTML.set(it,html);navVer++;continue;}
  if(!inItem(r.target))continue;
  if(r.type==='characterData'&&r.oldValue===r.target.data)continue;
  
  if(r.type==='attributes'&&r.attributeName!=='class'&&r.oldValue===r.target.getAttribute(r.attributeName))continue;
  if(r.type==='attributes'){if(r.attributeName==='aria-current'||r.attributeName==='aria-expanded')continue;if(r.attributeName==='class'&&r.target.parentElement===nav){const a=String(r.oldValue||'').split(/\s+/).filter(c=>c&&!TRANSIENT.has(c)).sort().join(' '),b=[...r.target.classList].filter(c=>!TRANSIENT.has(c)).sort().join(' ');if(a===b)continue;}if(r.attributeName==='class'&&fx(r.target))continue;}
  navVer++;}}
 const fitSig=list=>{if(!navMO&&typeof MutationObserver==='function'&&nav){navMO=new MutationObserver(navRecords);navMO.observe(nav,{subtree:true,childList:true,attributes:true,attributeOldValue:true,characterData:true,characterDataOldValue:true});for(const b of nav.querySelectorAll(':scope>.nav-item'))itemHTML.set(b,b.innerHTML.replace(/<span class="press-ripple"[^>]*><\/span>/g,''));navVer++;}
  if(navMO)navRecords(navMO.takeRecords());
  return [innerWidth,devicePixelRatio,document.fonts?.status||'',navW,document.documentElement.className.replace(/\btn-kbd\b/g,''),document.body?.className||'',navMO?navVer:Math.random(),list.map(b=>b.dataset.view).join(',')].join('\n');};
 
 function foldPlan(info,avail){const total=info.reduce((a,x)=>a+x.w,0),out=new Set();
  if(total>avail+1){const idx=info.map((x,i)=>i).reverse().filter(i=>!info[i].active);const rk=i=>info[i].view==='ranked';const order=[...idx.filter(i=>!info[i].event&&!rk(i)),...idx.filter(rk),...idx.filter(i=>info[i].event)];let t=total;for(const i of order){if(t<=avail+1)break;out.add(i);t-=info[i].w;}}
  return out;}
 function fitState(folded){
  more.hidden=!folded.length;
  const activeFolded=folded.some(b=>b.classList.contains('active'));
  if(nav.classList.contains('tn-active-folded')!==activeFolded)nav.classList.toggle('tn-active-folded',activeFolded);if(more.classList.contains('is-current')!==activeFolded)more.classList.toggle('is-current',activeFolded);
  const mb=more.querySelector('.tn-more-btn');if(activeFolded){if(mb.getAttribute('aria-current')!=='page')mb.setAttribute('aria-current','page');}else if(mb.hasAttribute('aria-current'))mb.removeAttribute('aria-current');
  const pip=folded.some(b=>b.matches('.has-qol-dot')||b.querySelector('.evo-nav-dot:not([hidden]),.qol-dot:not([hidden])'));if(more.classList.contains('has-pip')!==pip)more.classList.toggle('has-pip',pip);
  (globalThis.yuroMotion?.scanSoon||globalThis.yuroMotion?.scan)?.();
 }
 function fit(){
  if(!nav||mobile.matches)return;
  const list=items();
  if(fitMemo&&typeof ResizeObserver==='function'){const sig=fitSig(list);
   if(sig===fitMemo.sig&&list.length===fitMemo.n&&list.every(b=>b.classList.contains('tn-fold')===fitMemo.fold.has(b))){
    const info=fitMemo.shown.map(x=>({...x,active:x.b.classList.contains('active')}));const plan=foldPlan(info,fitMemo.avail);
    if(plan.size===fitMemo.plan.size&&[...plan].every(i=>fitMemo.plan.has(i))){fitState(list.filter(b=>fitMemo.folded.has(b)));return;}}}
  for(const b of list)b.classList.toggle('tn-fold',b.hasAttribute('data-tn-secondary'));
  const avail=nav.clientWidth;const gap=parseFloat(getComputedStyle(nav).columnGap)||0;
  const shownEls=list.filter(b=>!b.classList.contains('tn-fold')&&getComputedStyle(b).display!=='none');
  
  const info=shownEls.map(b=>({b,view:b.dataset.view,w:b.offsetWidth+gap,event:b.hasAttribute('data-tn-event'),active:b.classList.contains('active')}));
  const plan=foldPlan(info,avail);for(const i of plan)info[i].b.classList.add('tn-fold');
  
  
  const sec=list.filter(b=>b.hasAttribute('data-tn-secondary'));for(const b of sec)b.classList.remove('tn-fold');const secShown=new Set(sec.filter(b=>getComputedStyle(b).display!=='none'));for(const b of sec)b.classList.add('tn-fold');
  const folded=list.filter(b=>b.classList.contains('tn-fold')&&(secShown.has(b)||shownEls.includes(b)));
  fitMemo={sig:fitSig(list),n:list.length,avail,shown:info.map(({b,view,w,event})=>({b,view,w,event})),plan,folded:new Set(folded),fold:new Set(list.filter(b=>b.classList.contains('tn-fold')))};
  fitState(folded);
 }
 
 const TINT={boosters:'#ffd25e',collection:'#f2ece0',combat:'#ff6b5e',ranked:'#5cc8ff',hw26:'#f5c84b',halloween:'#f5c84b',market:'#ffb347',evolution:'#b78cff',guilds:'#c6f36b',contest:'#ff9a5b',cagnotte:'#ff7aa8',discord:'#8f99ff',minigames:'#7ee0c3',prestige:'#c79bff',import:'#a6c1ff',admin:'#ffb16d'};
 const ADMIN=new Set(['import','admin']);
 const hintOf=b=>b.querySelector('.nav-copy em')?.textContent.replace(/\s+/g,' ').trim()||'';
 
 function moreEntries(){
  const out=[];
  for(const b of items()){if(!b.classList.contains('tn-fold')||!exists(b))continue;const v=b.dataset.view;
   const group=ADMIN.has(v)?'admin':b.hasAttribute('data-tn-secondary')?'main':'bar';
   const subId=SUB[v],sub=subId&&document.getElementById(subId);
   const e={src:b,view:v,group,k:KANJI[v]||'・',tint:TINT[v]||'#a49c8c',name:label(b),hint:hintOf(b),active:b.classList.contains('active'),event:EVENT.has(v),badge:b.querySelector('.evo-nav-dot:not([hidden])')?.textContent||(b.classList.contains('has-qol-dot')?'!':''),subs:[]};
   if(sub)for(const s of sub.querySelectorAll(':scope>button'))e.subs.push({src:s,sub:true,name:(s.querySelector('strong,b')?.textContent||s.textContent).trim(),hint:s.querySelector('small')?.textContent||'',active:s.classList.contains('selected')||s.classList.contains('active')});
   out.push(e);
  }
  return out;
 }
 function paintMore(){
  const list=moreEntries(),flat=[];
  const idx=e=>{flat.push(e);return flat.length-1;};
  const tile=e=>`<button type="button" class="tn-tile${e.active?' is-active':''}${e.event?' is-event':''}" data-tn-more="${idx(e)}" style="--tn-tint:${e.tint}"${e.active?' aria-current="page"':''}><span class="tn-k" lang="ja" aria-hidden="true">${esc(e.k)}</span><span class="tn-tile-copy"><b>${esc(e.name)}</b>${e.hint?`<small>${esc(e.hint)}</small>`:''}</span>${e.badge?`<i class="tn-badge" aria-label="à voir">${esc(e.badge)}</i>`:''}</button>`;
  const row=e=>`<div class="tn-row-wrap">${tile(e).replace('tn-tile','tn-tile is-row')}${e.subs.length?`<div class="tn-chips" role="group" aria-label="${esc(e.name)}">${e.subs.map(s=>`<button type="button" class="tn-chip${s.active?' is-active':''}" data-tn-more="${idx(s)}" title="${esc(s.hint)}"><b>${esc(s.name)}</b></button>`).join('')}</div>`:''}</div>`;
  const by=g=>list.filter(e=>e.group===g);
  const sec=(cls,k,title,html)=>html?`<section class="tn-sec ${cls}"><h3 class="tn-sec-title"><span lang="ja" aria-hidden="true">${k}</span>${title}</h3>${html}</section>`:'';
  const ext=document.querySelector('.topbar .xo-discord')?.getAttribute('href');
  let i=0;
  morePanel.innerHTML='<header class="tn-more-head"><span class="tn-more-seal" lang="ja" aria-hidden="true">他</span><b>Plus</b><small>Le reste de Yuro</small></header>'+
   sec('is-main','探','À découvrir',by('main').length?`<div class="tn-tiles">${by('main').map(tile).join('')}</div>`:'')+
   sec('is-bar','欄','Aussi dans la barre',by('bar').map(row).join(''))+
   sec('is-links','外','Liens',ext?`<a class="tn-link" href="${esc(ext)}" target="_blank" rel="noopener noreferrer" data-tn-ext><span class="tn-k" lang="ja" aria-hidden="true" style="--tn-tint:#8f99ff">話</span><span class="tn-tile-copy"><b>Serveur Discord</b><small>Rejoindre la communauté</small></span><i class="tn-ext" aria-hidden="true">↗</i><span class="sr-only">(nouvel onglet)</span></a>`:'')+
   sec('is-admin','管','Administration',by('admin').map(e=>tile(e).replace('tn-tile','tn-tile is-row')).join(''));
  morePanel.querySelectorAll('.tn-tile,.tn-chip,.tn-link').forEach(b=>b.style.setProperty('--i',i++));
  morePanel._entries=flat;
 }
 
 function placeMore(){const r=more.getBoundingClientRect(),w=Math.min(400,innerWidth-24);let left=r.right-w;left=Math.max(12,Math.min(left,innerWidth-12-w));morePanel.style.width=w+'px';morePanel.style.left=(left-r.left)+'px';morePanel.style.right='auto';}

 
 const menus=new Map();
 function focusables(panel){return [...panel.querySelectorAll('button:not([disabled]),a[href]')].filter(e=>e.offsetParent!==null||e.getClientRects().length);}
 function isOpen(panel){return !panel.hidden;}
 function openMenu(panel,{focus=false}={}){
  const m=menus.get(panel);if(!m)return;for(const [p] of menus)if(p!==panel&&isOpen(p))closeMenu(p);
  m.onOpen?.();panel.hidden=false;m.trigger.setAttribute('aria-expanded','true');m.trigger.classList.add('is-open');m.place?.();
  if(focus)requestAnimationFrame(()=>focusables(panel)[focus==='last'?focusables(panel).length-1:0]?.focus());
 }
 function closeMenu(panel,{restore=false}={}){
  const m=menus.get(panel);if(!m||panel.hidden)return;panel.hidden=true;m.trigger.setAttribute('aria-expanded','false');m.trigger.classList.remove('is-open');if(restore)m.trigger.focus();
 }
 function closeAll(except){for(const [p] of menus)if(p!==except)closeMenu(p);}
 function register(panel,trigger,opts={}){menus.set(panel,{trigger,...opts});
  trigger.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!isOpen(panel))opts.toggle?opts.toggle(true):openMenu(panel);requestAnimationFrame(()=>{const f=focusables(panel);(e.key==='ArrowUp'?f[f.length-1]:f[0])?.focus();});}else if(e.key==='Escape'&&isOpen(panel)){e.preventDefault();closeMenu(panel);}});
  panel.addEventListener('keydown',e=>{const f=focusables(panel),i=f.indexOf(document.activeElement);
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeMenu(panel,{restore:true});}
   else if(e.key==='ArrowDown'){e.preventDefault();f[(i+1)%f.length]?.focus();}
   else if(e.key==='ArrowUp'){e.preventDefault();f[(i-1+f.length)%f.length]?.focus();}
   else if(e.key==='Home'){e.preventDefault();f[0]?.focus();}else if(e.key==='End'){e.preventDefault();f[f.length-1]?.focus();}
   else if(e.key==='Tab'&&((!e.shiftKey&&i===f.length-1)||(e.shiftKey&&i===0))){closeMenu(panel);}});
 }
 document.addEventListener('click',e=>{for(const [p,m] of menus){if(!isOpen(p))continue;if(p.contains(e.target)||m.trigger.contains(e.target))continue;closeMenu(p);}},true);
 
 
 
 try{const p=document.createElement('div');p.style.cssText='position:absolute;top:-200px;width:100px;height:50px;overflow:scroll;visibility:hidden';document.documentElement.append(p);if(p.offsetWidth-p.clientWidth>0)document.documentElement.classList.add('tn-gutter');p.remove();}catch{}
 
 
 try{const de=document.documentElement;if(de.classList.contains('tn-gutter')){let q=0;
  const sync=()=>{q=0;const on=de.scrollHeight>de.clientHeight+1;if(de.classList.contains('tn-scrolls')!==on)de.classList.toggle('tn-scrolls',on);};
  const ask=()=>{if(!q)q=requestAnimationFrame(sync);};
  sync();addEventListener('resize',ask);addEventListener('load',ask);
  if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(ask);ro.observe(document.body);const vr=document.getElementById('viewRoot');if(vr)ro.observe(vr);}
  new MutationObserver(ask).observe(de,{attributes:true,attributeFilter:['class','data-section']});}}catch{}
 
 
 const KBD=new Set(['Tab','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End']);
 document.addEventListener('keydown',e=>{if(KBD.has(e.key)&&!document.documentElement.classList.contains('tn-kbd'))document.documentElement.classList.add('tn-kbd');},true);
 document.addEventListener('pointerdown',()=>{if(document.documentElement.classList.contains('tn-kbd'))document.documentElement.classList.remove('tn-kbd');},{capture:true,passive:true});
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;for(const [p,m] of menus)if(isOpen(p)){closeMenu(p,{restore:p.contains(document.activeElement)});void m;}});

 
 function wireSub(view){
  const id=SUB[view],panel=document.getElementById(id),trigger=nav.querySelector(`:scope>.nav-item[data-view="${view}"]`);if(!panel||!trigger||menus.has(panel))return;
  panel.classList.add('tn-drop');
  register(panel,trigger,{place(){if(mobile.matches)return;panel.style.setProperty('--tn-x',Math.max(0,Math.min(trigger.offsetLeft,nav.clientWidth-260))+'px');},toggle(open){if(open&&panel.hidden){panel.hidden=false;trigger.setAttribute('aria-expanded','true');this.place();}}});
  trigger.addEventListener('click',()=>{lastTrigger=Date.now();requestAnimationFrame(()=>{if(!panel.hidden){closeAll(panel);menus.get(panel).place();trigger.classList.add('is-open');}else trigger.classList.remove('is-open');});});
  panel.addEventListener('click',e=>{if(mobile.matches)return;if(e.target.closest('button'))setTimeout(()=>closeMenu(panel),0);});
   
  let placeSoon=0;new MutationObserver(()=>{if(!mobile.matches&&!panel.hidden&&!placeSoon)placeSoon=requestAnimationFrame(()=>{placeSoon=0;if(!mobile.matches&&!panel.hidden)menus.get(panel).place();});trigger.classList.toggle('is-open',!panel.hidden);}).observe(panel,{attributes:true,attributeFilter:['hidden']});
 }

 
 function buildAccount(){
  profile=document.querySelector('.topbar .profile');if(!profile)return;
  const profileBtn=document.getElementById('discordAccountButton');
  acct=document.createElement('div');acct.className='tn-account';
  acct.innerHTML='<button type="button" id="tnAvatar" class="tn-avatar" aria-expanded="false" aria-controls="tnAccountMenu" aria-label="Mon compte : profil, messages, quêtes"><span class="tn-avatar-pic" aria-hidden="true"></span><i class="tn-pip" hidden></i><span class="tn-avatar-caret" aria-hidden="true"></span></button>'+
   '<div id="tnAccountMenu" class="tn-account-menu" hidden role="group" aria-label="Mon compte"><div class="tn-acct-head"></div><p class="tn-menu-title" aria-hidden="true"><span lang="ja">便</span>Raccourcis</p><div class="tn-acct-quick"></div><div class="tn-acct-extras"></div><div class="tn-acct-foot"></div></div>';
  profile.append(acct);
  acctBtn=acct.querySelector('#tnAvatar');acctPanel=acct.querySelector('#tnAccountMenu');
  if(profileBtn)acctPanel.querySelector('.tn-acct-head').append(profileBtn);
  moveQuick();
  register(acctPanel,acctBtn,{onOpen:paintFoot});
  acctBtn.addEventListener('click',()=>isOpen(acctPanel)?closeMenu(acctPanel):openMenu(acctPanel));
  
  acctPanel.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b||b.closest('.tn-acct-foot [data-tn-keep]'))return;setTimeout(()=>closeMenu(acctPanel),0);});
 }
 function moveQuick(){
  if(!acctPanel)return;const quick=acctPanel.querySelector('.tn-acct-quick'),extras=acctPanel.querySelector('.tn-acct-extras');
  
  const want=['.header-quest-tab','#mailboxButton','#newsButton','.header-update-log'].map(sel=>profile.querySelector(sel)).filter(Boolean);
  if(want.some((b,i)=>quick.children[i]!==b))for(const b of want)quick.append(b);
  const ex=profile.querySelector(':scope>.header-extras');if(ex)extras.append(ex);
  
  
  const panel=document.getElementById('headerExtrasPanel');if(panel){if(!panel.hidden)panel.hidden=true;if(!panel.classList.contains('tn-inline'))panel.classList.add('tn-inline');}
  const p=document.getElementById('discordAccountButton');if(p&&p.parentElement!==acctPanel.querySelector('.tn-acct-head'))acctPanel.querySelector('.tn-acct-head').append(p);
 }
 function paintFoot(){
  moveQuick();const foot=acctPanel.querySelector('.tn-acct-foot');const user=typeof discordAccount!=='undefined'?discordAccount.user:null;
  const banner=document.querySelector('.yuro-install-banner'),desktop=document.documentElement.dataset.yuroDesktop==='true';
  foot.innerHTML=(banner&&!desktop?'<button type="button" class="tn-foot-btn" data-tn-install><span aria-hidden="true">↧</span>Installer YURO pour Windows</button>':'')+
   (user?'<button type="button" class="tn-foot-btn is-danger" data-tn-logout><span aria-hidden="true">⏻</span>Se déconnecter</button>':'<a class="tn-foot-btn" href="/connexion"><span aria-hidden="true">◉</span>Se connecter avec Discord</a>');
 }
 document.addEventListener('click',async e=>{
  const inst=e.target.closest('[data-tn-install]');if(inst){document.querySelector('.yuro-install-banner .install-banner-download')?.click();return;}
  const out=e.target.closest('[data-tn-logout]');if(!out)return;out.disabled=true;
  
  try{if(typeof flushCloudSave==='function')await flushCloudSave();const r=await fetch('/api/auth/discord/logout',{method:'POST',credentials:'same-origin'});if(!r.ok)throw Error();if(typeof discordAccount!=='undefined')discordAccount.user=null;location.assign('/connexion');}catch{out.disabled=false;if(typeof notify==='function')notify('Déconnexion impossible, réessaie.');}
 });
 
 function syncAccount(){
  if(!acctBtn)return;const src=document.querySelector('#discordAccountButton .header-avatar'),pic=acctBtn.querySelector('.tn-avatar-pic');
  const html=src?src.innerHTML:'?';if(pic.innerHTML!==html)pic.innerHTML=html;
  const mail=Number(document.querySelector('#mailboxButton .mailbox-count')?.textContent)||0,news=Number(document.querySelector('#newsButton .news-count')?.textContent)||0,quest=!!document.querySelector('.extras-quest-alert:not([hidden])');
  const n=mail+news,pip=acctBtn.querySelector('.tn-pip');const txt=n>0?(n>9?'9+':String(n)):quest?'!':'';
  if(pip.textContent!==txt)pip.textContent=txt;if(pip.hidden!==!txt)pip.hidden=!txt;
  const lab='Mon compte : profil, messages, quêtes'+(mail?` · ${mail} message${mail>1?'s':''} non lu${mail>1?'s':''}`:'')+(news?` · ${news} news`:'')+(quest?' · quête à récupérer':'');{const cur=acctBtn.getAttribute('aria-label'); if(cur!==lab&&cur!==(globalThis.yuroT||String)(lab))acctBtn.setAttribute('aria-label',lab);}
 }

 
 function start(){
  nav=document.querySelector('.topbar .sidebar .primary-nav')||document.querySelector('.primary-nav');side=nav?.closest('.sidebar');if(!nav||!side)return;
  document.documentElement.classList.add('tn-on');
  nav.setAttribute('aria-label','Onglets du jeu');
  more=document.createElement('div');more.className='tn-more';more.hidden=true;
  more.innerHTML='<button type="button" class="tn-more-btn" aria-expanded="false" aria-controls="tnMoreMenu"><span class="tn-k" lang="ja" aria-hidden="true">他</span><span class="tn-more-label">Plus</span><span class="tn-caret" aria-hidden="true"></span></button><div id="tnMoreMenu" class="tn-more-menu" role="group" aria-label="Plus d’onglets" hidden></div>';
  nav.after(more);morePanel=more.querySelector('.tn-more-menu');const moreBtn=more.querySelector('.tn-more-btn');
  
  register(morePanel,moreBtn,{onOpen:paintMore,place:placeMore});addEventListener("resize",()=>{if(!morePanel.hidden)placeMore();},{passive:true});
  moreBtn.addEventListener('click',()=>isOpen(morePanel)?closeMenu(morePanel):openMenu(morePanel));
  morePanel.addEventListener('click',e=>{if(e.target.closest('[data-tn-ext]')){setTimeout(()=>closeMenu(morePanel),0);return;}const it=e.target.closest('[data-tn-more]');if(!it)return;const s=morePanel._entries?.[Number(it.dataset.tnMore)];closeMenu(morePanel,{restore:true});if(s?.src){
   
   s.src.click();const id=SUB[s.src.dataset?.view];if(id){const p=document.getElementById(id);if(p&&!p.hidden){p.hidden=true;s.src.setAttribute('aria-expanded','false');}}}});
  tag();for(const v of Object.keys(SUB))wireSub(v);
  buildAccount();syncAccount();
  
  let q=0;const later=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;try{tag();for(const v of Object.keys(SUB))wireSub(v);fit();moveQuick();syncAccount();}finally{navObs.takeRecords();profObs.takeRecords();}});};
  const navObs=new MutationObserver(rs=>{if(rs.some(r=>r.type==='childList'?[...r.addedNodes,...r.removedNodes].some(n=>n.localName!=='ym-ink'):r.target.parentElement===nav))later();});
  navObs.observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
  const profObs=new MutationObserver(later);profObs.observe(profile||side,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','class']});
  addEventListener('resize',later,{passive:true});mobile.addEventListener?.('change',()=>{closeAll();later();});
  
  if(typeof ResizeObserver==='function')new ResizeObserver(es=>{const w=Math.round((es[es.length-1].contentRect?.width||0)*2)/2;if(w!==navW){navW=w;later();}}).observe(nav);
  document.fonts?.ready?.then(later);
  
  if(typeof switchView==='function'){const prev=switchView;switchView=async function(){const r=await prev.apply(this,arguments);try{if(!mobile.matches&&Date.now()-lastTrigger>600)for(const v of Object.keys(SUB)){const p=document.getElementById(SUB[v]);if(p)closeMenu(p);}tag();later();}catch{}return r;};}
  setInterval(()=>{if(!document.hidden)syncAccount();},1500);
  fit();
  
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(start,0));else setTimeout(start,0);
 globalThis.yuroTopNav={fit:()=>fit(),closeAll:()=>closeAll()};
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"topnav.js");}
/* wallet-v3.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof document==='undefined')return;
 const KI_SVG='<img src="assets/ki-orb.webp" alt="" draggable="false" decoding="async">';
 const CANDY_SVG='<svg viewBox="0 0 32 32" focusable="false" aria-hidden="true"><circle cx="17.2" cy="17.4" r="14" fill="#0b0a0c"/><circle cx="16" cy="16" r="14" fill="#f07a2a" stroke="#0b0a0c" stroke-width="1.8"/><path d="M8.2 9.6A10 10 0 0 1 14 6.3" fill="none" stroke="#ffd2a6" stroke-width="2" stroke-linecap="round"/><g stroke="#0b0a0c" stroke-width="1.5" stroke-linejoin="round"><path d="M9.6 16 5.2 11.6 6.6 16 5.2 20.4Z" fill="#f2ece0"/><path d="M22.4 16 26.8 11.6 25.4 16 26.8 20.4Z" fill="#f2ece0"/><ellipse cx="16" cy="16" rx="6.6" ry="5.3" fill="#f2ece0"/></g><path d="M12.6 11.6 15.4 20.6M16.6 11 19.4 20.2" stroke="#e8433a" stroke-width="1.7" stroke-linecap="round"/><path d="M11.6 13.6A5 4 0 0 1 14.4 11.6" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></svg>';
 const token=kind=>`<span class="wv3-token is-${kind}" aria-hidden="true">${kind==='ki'?KI_SVG:CANDY_SVG}</span>`;
 const short=v=>typeof kiShort==='function'?kiShort(v):String(Math.max(0,Math.floor(Number(v)||0)));
 const full=v=>(Math.max(0,Math.floor(Number(v)||0))).toLocaleString('fr-FR');
 
 const parse=t=>{const m=String(t||'').match(/\d[\d\s  ]*/);return m?Number(m[0].replace(/\D/g,'')):null;};
 globalThis.yuroWallet={candyToken:()=>token('candy'),short,full};
 let fx=null,since=Infinity;
 function layer(){if(fx&&fx.isConnected)return fx;fx=document.createElement('div');fx.className='wv3-fx';fx.setAttribute('aria-hidden','true');document.body.append(fx);return fx;}
 function bump(chip,delta,kind){
  chip.classList.remove('is-bump','is-up','is-down');void chip.offsetWidth;chip.classList.add('is-bump',delta>0?'is-up':'is-down');
  clearTimeout(chip._wv3t);chip._wv3t=setTimeout(()=>chip.classList.remove('is-bump','is-up','is-down'),760);
  const r=chip.getBoundingClientRect();if(!r.width)return;
  const d=document.createElement('span');d.className='wv3-delta is-'+kind+(delta>0?' is-up':' is-down');
  const a=Math.abs(delta);d.textContent=(delta>0?'+':'−')+(a>=10000?short(a):full(a));
  d.style.left=(r.left+r.width/2).toFixed(1)+'px';d.style.top=(r.bottom+2).toFixed(1)+'px';
  layer().append(d);const kill=()=>d.remove();d.addEventListener('animationend',kill,{once:true});setTimeout(kill,1500);
 }
 function watch(chip,kind,read){
  if(!chip||chip._wv3)return;chip._wv3={v:read()};
  new MutationObserver(()=>{const v=read();if(v==null)return;const prev=chip._wv3.v;chip._wv3.v=v;
   if(kind==='ki'){const lab=chip.getAttribute('aria-label');if(lab&&chip.title!==lab)chip.title=lab;}
   if(prev!=null&&v!==prev&&performance.now()-since>2500)bump(chip,v-prev,kind);}).observe(chip,{attributes:true,attributeFilter:['aria-label']});
 }
 function setupKi(){const w=document.querySelector('.topbar .ki-wallet');if(!w)return false;
  if(!w.classList.contains('wv3')){w.classList.add('wv3','wv3-ki');w.setAttribute('role','img');w.insertAdjacentHTML('afterbegin',token('ki'));
   const lab=w.getAttribute('aria-label');if(lab)w.title=lab;}
  watch(w,'ki',()=>{const s=typeof state!=='undefined'&&state&&Number.isFinite(Number(state.ki))?Number(state.ki):null;return s??parse(w.getAttribute('aria-label'));});return true;}
 function setupCandy(){const c=document.getElementById('hw26TopCandy');if(!c)return false;
  if(!c.classList.contains('wv3'))c.classList.add('wv3','wv3-candy');
  watch(c,'candy',()=>parse(c.getAttribute('aria-label')));return true;}
 function start(){
  since=performance.now();
  setupKi();
  
  try{if(typeof updateStats==='function')updateStats();}catch{}
  if(!setupCandy()){let n=0;const t=setInterval(()=>{if(setupCandy()||++n>40){clearInterval(t);try{if(typeof updateStats==='function')updateStats();}catch{}}},250);}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(start,0));else setTimeout(start,0);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"wallet-v3.js");}
/* combat-replay-lock.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof storyBattleHTML!=='function'||typeof toggleStorySpeed!=='function')return;
 function locked(){const b=typeof state!=='undefined'?state.story?.battle:null;if(!b||b.result||!['story','raid'].includes(b.mode)||(typeof storyMode!=='undefined'&&!['story','raid'].includes(storyMode)))return false;
  const done=b.mode==='raid'?state.story.raidCleared:state.story.cleared;return !(Array.isArray(done)&&done.includes(b.level));}
 globalThis.yuroReplayLocked=locked;
 

 const autoFree=()=>typeof combatAutoNext!=='undefined'&&combatAutoNext==='next';globalThis.yuroReplayAutoLocked=()=>locked()&&!autoFree();
 const clampSpeed=()=>{if(!locked())return false;if(storySpeed!==1)storySpeed=1;return true;};
 const clamp=()=>{if(!clampSpeed())return false;if(autoFree())return false;if(storyAuto){storyAuto=false;clearTimeout(storyAutoTimer);}return true;};
 const hint='Termine ce niveau une fois pour débloquer ×2 et Auto Play.';
 const speedBase=toggleStorySpeed;toggleStorySpeed=function(){if(clampSpeed()){if(typeof notify==='function')notify(hint);return;}return speedBase.apply(this,arguments);};
 const autoBase=toggleStoryAuto;toggleStoryAuto=function(){if(clamp()){if(typeof notify==='function')notify(hint);return;}return autoBase.apply(this,arguments);};
 const schedBase=scheduleStoryAuto;scheduleStoryAuto=function(){if(clamp())return;return schedBase.apply(this,arguments);};
 const delayBase=storyDelay;storyDelay=function(){clampSpeed();clamp();return delayBase.apply(this,arguments);};
 const htmlBase=storyBattleHTML;storyBattleHTML=function(){const lockAuto=clamp();if(!clampSpeed())return htmlBase.apply(this,arguments);
  const html=htmlBase.apply(this,arguments);
  const out=html.replace(/<button type="button" id="storySpeedButton"[^>]*>[\s\S]*?<\/button>/,`<button type="button" id="storySpeedButton" data-story-speed class="is-replay-locked" aria-disabled="true" title="${hint}" aria-label="×2 verrouillé. ${hint}">🔒 ×2 <small>APRÈS 1 VICTOIRE</small></button>`)
  ;return lockAuto?out.replace(/<button type="button" id="storyAutoButton"[^>]*>[\s\S]*?<\/button>/,`<button type="button" id="storyAutoButton" data-story-autoplay class="is-replay-locked" aria-disabled="true" title="${hint}" aria-label="Auto Play verrouillé. ${hint}">🔒 Auto Play</button>`):out;};
 
 if(typeof refreshStoryControls==='function'){const refBase=refreshStoryControls;refreshStoryControls=function(){const r=refBase.apply(this,arguments);if(locked()){const s=document.getElementById('storySpeedButton'),a=globalThis.yuroReplayAutoLocked()?document.getElementById('storyAutoButton'):null;if(s){s.classList.add('is-replay-locked');s.classList.remove('active');s.setAttribute('aria-pressed','false');s.innerHTML='🔒 ×2 <small>APRÈS 1 VICTOIRE</small>';}if(a){a.classList.add('is-replay-locked');a.classList.remove('active');a.setAttribute('aria-pressed','false');a.textContent='🔒 Auto Play';}}return r;};}
 const css=document.createElement('style');css.textContent='.story-playback button.is-replay-locked{opacity:.5;cursor:not-allowed;filter:grayscale(1)}.story-playback button.is-replay-locked small{font-size:.72em}';document.head.append(css);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-replay-lock.js");}
/* combat-nav-direct.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 const desktop=()=>matchMedia('(min-width:761px)').matches;
 const menu=()=>document.getElementById('sidebarCombatModes');
 const navBtn=()=>document.querySelector('.primary-nav [data-view="combat"]');
 const closeMenu=()=>{const m=menu(),b=navBtn();if(m&&!m.hidden)m.hidden=true;b?.setAttribute('aria-expanded','false');b?.classList.remove('is-open');};
 const fighting=()=>{try{return !!(state.story?.battle&&!state.story.battle.result)||!!(typeof infinityUI!=='undefined'&&infinityUI.data?.me?.battle&&!infinityUI.data.me.battle.result);}catch{return false;}};
 function home(){if(fighting()||typeof storyMode==='undefined')return;if(storyMode!=='home'){storyMode='home';try{sessionStorage.removeItem('yuro-combat-mode');}catch{}if(typeof view!=='undefined'&&view==='combat'&&typeof renderCombat==='function'){renderCombat();scrollTo({top:0});}}}
 
 
 document.addEventListener('click',e=>{const b=e.target.closest?.('.primary-nav [data-view="combat"],[data-mnav="combat"]');if(!b)return;const later=()=>{if(desktop())closeMenu();home();};setTimeout(later,0);setTimeout(later,350);},true);
 
 if(typeof switchView==='function'){const sv=switchView;switchView=async function(){const r=await sv.apply(this,arguments);try{if(desktop()&&typeof view!=='undefined'&&view==='combat')closeMenu();}catch{}return r;};}
 setTimeout(()=>{if(desktop()&&typeof view!=='undefined'&&view==='combat')closeMenu();},50);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"combat-nav-direct.js");}
/* hw26-retired.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof HW26==='undefined'||!HW26.closed)return;
 const GONE=new Set(['hw26','halloween']);
 
 if(typeof halloweenEndHTML!=='function')globalThis.halloweenEndHTML=()=>'';
 if(typeof halloweenUpdateLogHTML!=='function')globalThis.halloweenUpdateLogHTML=()=>typeof update20HTML==='function'?update20HTML():'';
 const css=document.createElement('style');css.id='hw26-retired';
 css.textContent='[data-view="hw26"],[data-view="halloween"],[data-mnav="hw26"],[data-mnav="halloween"],#hw26TopCandy,.hw26-top-candy,[data-hw26-shop],[data-event-nav],#sidebarEventModes{display:none!important}';
 document.head.append(css);
 function sweep(){document.querySelectorAll('.sidebar [data-view="hw26"],.sidebar [data-view="halloween"],#hw26TopCandy,.hw26-top-candy').forEach(n=>n.remove());}
 function wipe(){try{if(state.hw26&&typeof state.hw26==='object'&&(state.hw26.candies||state.hw26.last)){state.hw26.candies=0;state.hw26.last=null;}if(state.halloween&&typeof state.halloween==='object'&&state.halloween.candies)state.halloween.candies=0;
   if(state.story?.battle&&['hw26','event'].includes(state.story.battle.mode)){if(typeof resetStoryPlayback==='function')resetStoryPlayback();state.story.battle=null;}}catch{}}
 
 if(typeof switchView==='function'){const sv=switchView;switchView=function(next,...rest){if(GONE.has(next))next='boosters';return sv.call(this,next,...rest);};}
 if(typeof openPack==='function'){const op=openPack;openPack=function(payment,quantity,packId,...rest){if(payment==='candy'||GONE.has(packId))return;return op.call(this,payment,quantity,packId,...rest);};}
 if(typeof storyMode!=='undefined'&&storyMode==='hw26')storyMode='home';
 wipe();sweep();try{save();}catch{}
 const fix=()=>{sweep();if(GONE.has(String(location.hash||'').replace('#',''))||(typeof view!=='undefined'&&GONE.has(view))){try{switchView('boosters');}catch{}}};
 fix();document.addEventListener('DOMContentLoaded',fix);setTimeout(fix,0);addEventListener('hashchange',fix);
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"hw26-retired.js");}
/* trade-value.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{globalThis.tradeValueGap=function(){return '';};
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"trade-value.js");}
/* collection-filter-scroll.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 document.addEventListener('click',e=>{const b=e.target.closest?.('#viewRoot .cxb-tab,#viewRoot .cxb-seg>button');if(!b)return;
  const y=scrollY;
  requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{const bar=document.querySelector('#viewRoot .cxb-tabs');if(!bar)return;
   const head=(document.querySelector('.topbar')?.getBoundingClientRect().height||64)+12,top=bar.getBoundingClientRect().top;
   if(scrollY<y-2&&top<head)window.scrollTo({top:Math.max(0,scrollY+top-head),behavior:'auto'});},30)));});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"collection-filter-scroll.js");}
/* detail-compact.js */
globalThis.__yuroSkip=0;
if(!globalThis.__yuroSkip)try{(function(){
 if(typeof renderDetail!=='function')return;
 const ICON={flip:['⟳','Retourner la carte'],zoom:['⤢','Agrandir la carte']};
 function compact(){const col=document.querySelector('#detailContent .detail-card-column');if(!col||col.dataset.dcx)return;col.dataset.dcx='1';col.classList.add('dcx');
  const acts=col.querySelector('.cdx-actions');if(!acts)return;
  for(const b of acts.querySelectorAll('button')){let icon='',label='';
   if(b.dataset.action&&ICON[b.dataset.action])[icon,label]=ICON[b.dataset.action];
   else if(b.hasAttribute('data-wishlist-toggle')){const on=b.getAttribute('aria-pressed')==='true';icon=on?'★':'☆';label=on?'Retirer de mes souhaits':'Ajouter à mes souhaits';}
   else if(b.hasAttribute('data-favorite')){const on=b.getAttribute('aria-pressed')==='true';icon=on?'♥':'♡';label=on?'Retirer des favoris':'Ajouter aux favoris';}
   if(!icon)continue;b.classList.add('dcx-pill');b.title=label;b.setAttribute('aria-label',label);b.innerHTML='<span aria-hidden="true">'+icon+'</span>';}}
 const base=renderDetail;renderDetail=function(){const r=base.apply(this,arguments);try{compact();}catch{}return r;};
 
 const redo=()=>{const col=document.querySelector('#detailContent .detail-card-column');if(!col)return;delete col.dataset.dcx;compact();};
 document.addEventListener('click',e=>{if(!e.target.closest?.('#detailContent .cdx-actions'))return;setTimeout(redo,0);setTimeout(redo,200);});
})();
}catch(e){globalThis.__yuroSkip=1;globalThis.__yuroBundleError(e,"detail-compact.js");}
globalThis.__yuroSkip=0;
