// Modules Abysse au Stratège pour toutes les LR : chaque LR avec la première paire de partenaires valide (une carte par rôle)
// prise dans les meilleures équipes Abysse, sans module puis les 6 paires, 16 combats identiques (mêmes graines) par réglage.
const h=require('./harness');const fs=require('fs'),vm=require('vm');let got=[];global.postMessage=m=>got.push(m);
const src=fs.readFileSync((process.env.SITE?require('path').resolve(process.env.SITE)+'/':require('path').join(__dirname,'../../'))+'abyss-worker.js','utf8').replace(/importScripts\([^)]*\);/,'').replace('const S = self.BFStory, RND = Math.random;','const S = self.BFStory; var RND = Math.random;').replace('let SM_K = 0;','var SM_K = 0;').replace('Math.random = seeded(seed);\n  try {','RND = seeded(seed ^ 0x5bd1e995); Math.random = seeded(seed); SM_K = 0;\n  try {');
vm.runInThisContext('(function(){'+src+'\n;self.__ab=onmessage;})()');
const done=new Set();
const cat=n=>{try{return techniqueCategory(cards.find(c=>c.name===n))||''}catch(e){return ''}};
const PAIRS=[['Shinra Kusakabe','Lelouch Lamperouge'],['Lelouch Lamperouge','Rimuru Tempest'],['Lelouch Lamperouge','Xebec'],['Lelouch Lamperouge','Frieren ( Black Hole )'],['Lelouch Lamperouge','Genryuusai Yamamoto'],['Lelouch Lamperouge','Hashirama Senju'],['Shinra Kusakabe','Rimuru Tempest'],['Shinra Kusakabe','Frieren ( Black Hole )'],['Xebec','Genryuusai Yamamoto'],['Frieren ( Black Hole )','Hashirama Senju'],['Rimuru Tempest','Xebec'],['Shinra Kusakabe','Xebec']];
const ONLY=process.env.ONLY?process.env.ONLY.split('|'):null;const LR=cards.filter(c=>c.rarity==='Secret'&&!c.retired&&!c.enemyOnly).map(c=>c.name).filter(n=>!done.has(n)&&(!ONLY||ONLY.includes(n)));
const V={hp:13,atk:13,spd:25,crit:25};const S=['hp','atk','spd','crit'];const SET=[[]];for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)SET.push([S[a],S[b]]);
const [part,parts]=process.argv[2].split('/').map(Number);const N=16;const F='abmod3_'+part+'.json';const out=fs.existsSync(F)?JSON.parse(fs.readFileSync(F)):{};
LR.forEach((c,ci)=>{if(ci%parts!==part||out[c]&&Object.keys(out[c].r).length===7)return;const cc=cat(c);const p=PAIRS.find(pr=>!pr.includes(c)&&new Set([cc,...pr.map(cat)]).size===3&&cc);if(!p){console.log('pas d equipe',c,cc);return;}const t=[c,...p];if(!(out[c]&&out[c].r))out[c]={t,r:{}};
 SET.forEach(set=>{if((set.length?set.join('+'):'none') in out[c].r)return;got=[];self.__ab({data:{id:1,kind:'rate',strat:true,team:t.map(x=>({name:x,stars:5,mods:x===c&&set.length?set.map(s=>({s,v:V[s]})):undefined})),n:N,seed:9100}});
  const r=got.find(x=>x.r||x.err);out[c].r[set.length?set.join('+'):'none']=r.r?Math.round(r.r.w/r.r.n*1000)/10:null;fs.writeFileSync(F,JSON.stringify(out));});
 console.log(c,JSON.stringify(out[c]));});
console.log('done');
