'use strict';
// 12/11 · YURO en anglais, espagnol et allemand. 26/11 · et en chinois simplifié.
// Le jeu est écrit en français ; ce moteur remplace à la volée les textes de l'interface par leur traduction
// (dictionnaires web/i18n/<langue>.json : « texte français » → « traduction »). Les nombres sont remplacés par # dans
// les clés, pour que « 5 / 10 boosters gratuits » et « 3 / 10 boosters gratuits » partagent la même entrée.
// Les noms des cartes, des séries et des joueurs ne sont jamais dans les dictionnaires : ils restent tels quels.
// Le remplacement se fait dans le MutationObserver, avant l'affichage : aucun texte français ne clignote.
(()=>{
const LANGS={fr:{name:'Français',short:'FR'},en:{name:'English',short:'EN'},es:{name:'Español',short:'ES'},de:{name:'Deutsch',short:'DE'},zh:{name:'中文（简体）',short:'中文'}};
const KEY='yuro-lang';
const DICT_VERSION='92fb054555'; // remplacé par scripts/i18n-build.mjs (empreinte des dictionnaires)
let lang='fr';
try{lang=localStorage.getItem(KEY)||'';}catch{}
// première visite : la langue du navigateur si on la propose, sinon le français
/* aucune langue choisie : on prend la première langue du navigateur que le site propose (zh-CN, zh-TW, en-US… → zh, en), une langue non proposée (japonais, italien…) → anglais */
if(!LANGS[lang]){const nav=[].concat(navigator.languages||[],navigator.language||[]).map(l=>String(l).slice(0,2).toLowerCase());lang=nav.find(n=>LANGS[n])||(nav.length?'en':'fr');}
globalThis.yuroLang=lang;document.documentElement.lang=lang;
const NUM=/\d+(?:[   .,:]\d+)*/g;
let dict=null;
if(lang!=='fr'){try{const x=new XMLHttpRequest();x.open('GET','i18n/'+lang+'.json?v='+DICT_VERSION,false);x.send();if(x.status===200)dict=JSON.parse(x.responseText);}catch(e){console.warn('[i18n] dictionnaire indisponible',e);}}
// clés avec * (nom de carte ou de joueur, gardé tel quel) : compilées une fois en expressions régulières
let wild=null;
function wildList(){if(wild)return wild;wild=[];const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 for(const k of Object.keys(dict)){if(!k.includes('*'))continue;
  const src='^'+k.split(/([#*])/).map(p=>p==='#'?'(\\d+(?:[\\u00a0\\u202f .,:]\\d+)*)':p==='*'?'(.+?)':esc(p)).join('')+'$';
  // 26/11 · plus long morceau fixe de la clé : test rapide avant l'expression régulière (des centaines de clés avec *)
  const lit=k.split(/[#*]/).reduce((a,b)=>b.trim().length>a.length?b.trim():a,'');
  wild.push([new RegExp(src),k.match(/[#*]/g),dict[k],lit,k.replace(/[#*]/g,'').length]);}
 // la clé la plus précise d'abord : « Occupé par * · cliquer pour retirer le filtre » passe avant « Occupé par * »
 wild.sort((a,b)=>b[4]-a[4]);
 return wild;}
// 26/11 · un * qui est lui-même un texte du dictionnaire (rareté, rôle, difficulté…) est traduit aussi ; un nom de carte reste tel quel
function fill(out,vals){const by={'#':[],'*':[]};vals.forEach(([k,v])=>by[k].push(k==='*'&&dict[v]!==undefined?dict[v]:v));return out.replace(/[#*]/g,m=>by[m].length?by[m].shift():m);}
const WILD_FR=/^(?:(?:les?|la|des?|du|mes|tes|ses|ma|mon|ta|ton|sa|son|un|une|au|aux|à)(?:\s|$)|l[’'])/i;
const cache=new Map(),raw=new Map();const LETTER=/[A-Za-zÀ-ÿ]/;
function tr(text){
 if(!dict)return null;
 // chemin rapide : même texte brut déjà vu (la grande majorité des appels : noms de cartes, nombres, textes répétés)
 const seen=raw.get(text);if(seen!==undefined)return seen;
 if(!LETTER.test(text)){if(raw.size>30000)raw.clear();raw.set(text,null);return null;}
 const t=text.replace(/\s+/g,' ').trim();if(t.length<2)return null;
 if(cache.has(t)){const r=cache.get(t);raw.set(text,r);return r;}
 let res=null,hit=dict[t];
 if(hit!==undefined)res=hit;
 else{const nums=t.match(NUM);
  if(nums&&(hit=dict[t.replace(NUM,'#')])!==undefined){let i=0;res=hit.replace(/#/g,()=>nums[i++]??'#');}
  else for(const [re,kinds,out,lit] of wildList()){if(lit&&!t.includes(lit))continue;const m=t.match(re);/* 20/11 · un * est un nom (carte, joueur) : jamais une suite de phrase en français (« Voir les paliers » donnait « View les paliers ») */if(m&&!kinds.some((k,i)=>k==='*'&&WILD_FR.test(m[i+1]))){res=fill(out,kinds.map((k,i)=>[k,m[i+1]]));break;}}}
 if(cache.size>20000)cache.clear();cache.set(t,res);if(raw.size>30000)raw.clear();raw.set(text,res);return res;}
globalThis.yuroT=s=>{const r=tr(String(s));return r==null?String(s):r;};
if(!dict){addPicker();return;}
// textes jamais touchés : code, styles, et ce que le joueur tape (les placeholder des champs, eux, sont traduits)
const SKIP=new Set(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','CODE','PRE']);
const ATTRS=['placeholder','title','aria-label'];
const blocked=el=>!el||SKIP.has(el.tagName)||el.isContentEditable||el.closest('[lang="ja"],[data-no-i18n]');
// textes déjà traduits par nous : leur propre changement n'est pas retraité
const mine=new WeakSet();
function textNode(n){const v=n.nodeValue;if(!v||v.length<2)return;const r=tr(v);if(r==null)return;
 // zone protégée (kanji, sélecteur…) vérifiée seulement quand il y a une traduction : la plupart des textes n'en ont pas
 if(blocked(n.parentElement))return;
 const lead=v.match(/^\s*/)[0],trail=v.match(/\s*$/)[0],next=lead+r+trail;if(next!==v){mine.add(n);n.nodeValue=next;}}
function attrs(el){for(const a of ATTRS){const v=el.getAttribute(a);if(!v)continue;const r=tr(v);if(r!=null&&r!==v&&!blocked(el))el.setAttribute(a,r);}}
function walk(root){
 if(root.nodeType===3){textNode(root);return;}
 if(root.nodeType!==1&&root.nodeType!==11)return;
 if(root.nodeType===1){if(blocked(root))return;attrs(root);}
 const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeType===1&&SKIP.has(n.tagName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 let n;while(n=w.nextNode()){if(n.nodeType===3)textNode(n);else if(n.hasAttribute('placeholder')||n.hasAttribute('title')||n.hasAttribute('aria-label'))attrs(n);}}
const mo=new MutationObserver(list=>{for(const m of list){
 if(m.type==='childList'){for(const n of m.addedNodes)walk(n);}
 else if(m.type==='characterData'){if(mine.has(m.target)){mine.delete(m.target);continue;}textNode(m.target);}
 else if(m.type==='attributes'){const v=m.target.getAttribute(m.attributeName);const r=v&&tr(v);if(r!=null&&r!==v&&!blocked(m.target))m.target.setAttribute(m.attributeName,r);}}});
// on observe dès maintenant (avant que le corps de la page soit lu) : les textes écrits par le HTML sont traduits avant d'être affichés
mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
if(document.body)walk(document.body);
const fixTitle=()=>{const t=tr(document.title);if(t&&t!==document.title)document.title=t;};
document.addEventListener('DOMContentLoaded',()=>{fixTitle();addPicker();},{once:true});
if(document.readyState!=='loading'){fixTitle();addPicker();}

// ---------- sélecteur de langue (barre du haut + pied de page) ----------
function addPicker(){
 const make=()=>{const wrap=document.createElement('div');wrap.className='yl-pick';wrap.setAttribute('data-no-i18n','');
  wrap.innerHTML='<button type="button" class="yl-btn" aria-haspopup="true" aria-expanded="false" title="Langue · Language"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3Z"/></svg><b>'+LANGS[lang].short+'</b></button><div class="yl-menu" role="menu" hidden>'+Object.entries(LANGS).map(([k,v])=>'<button type="button" role="menuitemradio" aria-checked="'+(k===lang)+'" data-yl="'+k+'"><em>'+v.short+'</em>'+v.name+'</button>').join('')+'</div>';
  const btn=wrap.querySelector('.yl-btn'),menu=wrap.querySelector('.yl-menu');
  btn.onclick=e=>{e.stopPropagation();const open=menu.hidden;menu.hidden=!open;btn.setAttribute('aria-expanded',String(open));};
  menu.onclick=e=>{const b=e.target.closest('[data-yl]');if(!b)return;const k=b.dataset.yl;if(k===lang){menu.hidden=true;return;}try{localStorage.setItem(KEY,k);}catch{}location.reload();};
  document.addEventListener('click',()=>{/* 28/11 (perf) : pas de réécriture à l'identique à chaque clic */if(!menu.hidden)menu.hidden=true;if(btn.getAttribute('aria-expanded')!=='false')btn.setAttribute('aria-expanded','false');});
  return wrap;};
 const place=()=>{const bar=document.querySelector('.topbar .profile');if(bar&&!bar.querySelector('.yl-pick'))bar.prepend(make());
  const login=document.querySelector('body.login-page');if(login&&!document.querySelector('.yl-pick.is-floating')){const w=make();w.classList.add('is-floating');document.body.append(w);}};
 if(document.body)place();else document.addEventListener('DOMContentLoaded',place,{once:true});
 // la barre du haut est parfois redessinée : on remet le sélecteur si besoin
 let pending=0;const keep=new MutationObserver(()=>{if(pending)return;pending=requestAnimationFrame(()=>{pending=0;const bar=document.querySelector('.topbar .profile');if(bar&&!bar.querySelector('.yl-pick'))place();});});
 const watch=()=>{const top=document.querySelector('.topbar');if(top)keep.observe(top,{childList:true,subtree:true});};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch,{once:true});else watch();
 setTimeout(place,1500);setTimeout(place,4000);}
})();


