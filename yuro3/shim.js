/* Brigade Fantôme : environnement minimal pour faire tourner le moteur du jeu YURO 3.0 hors de la page du jeu
   (workers de simulation). Tout ce qui touche à l'écran est neutralisé : seules les règles de combat comptent. */
(function(G){
 if(G.__bfShim)return;G.__bfShim=1;
 var noop=function(){};
 function stub(name){var f=function(){return stub(name+'()');};return new Proxy(f,{get:function(t,k){if(k===Symbol.toPrimitive)return function(){return '';};if(k==='then')return undefined;if(k==='length')return 0;if(k===Symbol.iterator)return function*(){};if(k==='toString'||k==='valueOf')return function(){return '';};if(k in t&&k!=='name')return t[k];return stub(name+'.'+String(k));},set:function(){return true;},apply:function(){return stub(name+'()');},construct:function(){return stub('new '+name);},has:function(){return true;}});}
 var el=function(){return stub('el');};
 var doc={documentElement:stub('html'),body:stub('body'),head:stub('head'),readyState:'complete',hidden:true,visibilityState:'hidden',cookie:'',title:'',
  querySelector:function(){return stub('el');},querySelectorAll:function(){return [];},getElementById:function(){return stub('el');},getElementsByClassName:function(){return [];},getElementsByTagName:function(){return [];},
  createElement:el,createElementNS:el,createTextNode:el,createDocumentFragment:el,addEventListener:noop,removeEventListener:noop,dispatchEvent:noop,elementFromPoint:function(){return null;},
  fonts:{ready:Promise.resolve(),load:function(){return Promise.resolve();},add:noop},startViewTransition:undefined};
 G.document=G.document||doc;G.window=G.window||G;
 var ls={},store={getItem:function(k){return k in ls?ls[k]:null;},setItem:function(k,v){ls[k]=String(v);},removeItem:function(k){delete ls[k];},clear:function(){ls={};},key:function(i){return Object.keys(ls)[i]||null;},get length(){return Object.keys(ls).length;}};
 try{G.localStorage.getItem('x');}catch(e){try{Object.defineProperty(G,'localStorage',{value:store});}catch(_){}}
 if(!G.localStorage)G.localStorage=store;if(!G.sessionStorage)G.sessionStorage=store;
 G.location=G.location&&G.location.href?G.location:{href:'https://yurocollection.fr/',origin:'https://yurocollection.fr',hostname:'yurocollection.fr',pathname:'/',search:'',hash:'',reload:noop,replace:noop,assign:noop};
 G.navigator=G.navigator||{userAgent:'BF-sim',language:'fr',languages:['fr'],onLine:false};
 ['addEventListener','removeEventListener','dispatchEvent','scrollTo','open','focus','blur','print','alert','confirm','prompt','matchMedia','getComputedStyle','requestIdleCallback','cancelIdleCallback'].forEach(function(k){if(typeof G[k]!=='function')G[k]=k==='matchMedia'?function(){return {matches:false,addEventListener:noop,removeEventListener:noop,addListener:noop};}:k==='getComputedStyle'?function(){return stub('style');}:noop;});
 G.requestAnimationFrame=G.requestAnimationFrame||function(f){return setTimeout(function(){f(Date.now());},16);};G.cancelAnimationFrame=G.cancelAnimationFrame||clearTimeout;
 ['MutationObserver','ResizeObserver','IntersectionObserver','PerformanceObserver'].forEach(function(k){if(!G[k])G[k]=function(){return {observe:noop,disconnect:noop,unobserve:noop,takeRecords:function(){return [];}};};});
 ['HTMLMediaElement','HTMLElement','Element','Node','HTMLCanvasElement','HTMLImageElement','HTMLAudioElement','HTMLVideoElement','SVGElement','Image','Audio','CustomEvent','Event','KeyboardEvent','PointerEvent','DOMRect','DOMParser','AudioContext','webkitAudioContext','Notification','BroadcastChannel','EventSource','WebSocket'].forEach(function(k){if(!G[k])G[k]=function(){return stub(k);};});
 G.innerWidth=G.innerWidth||1280;G.scrollX=0;G.scrollY=0;G.pageYOffset=0;G.pageXOffset=0;G.innerHeight=G.innerHeight||800;G.devicePixelRatio=G.devicePixelRatio||1;G.screen=G.screen||{width:1280,height:800};
 G.history=G.history||{pushState:noop,replaceState:noop,back:noop,state:null};
 // Aucun appel réseau depuis le moteur : le simulateur n'a besoin d'aucune donnée du serveur.
 G.fetch=function(){return Promise.reject(new Error('hors ligne (simulateur)'));};
 G.reportError=noop;
 var st=G.setTimeout;G.setTimeout=function(f,ms){var a=[].slice.call(arguments,2);return st(function(){try{typeof f==='function'&&f.apply(null,a);}catch(e){}},ms);};G.setInterval=function(){return 0;};
})(typeof self!=='undefined'?self:globalThis);
