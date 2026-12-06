// Génère MODS_AB (mods3.js) à partir de abmod_0.json + abmod_1.json (Stratège, Abysse).
const h=require('./harness');const fs=require('fs');
const D=JSON.parse(fs.readFileSync(require('path').join(__dirname,'abmod_all.json')));
const out={};for(const [n,x] of Object.entries(D)){const c=cards.find(c=>c.name===n);if(!c)throw 'id '+n;out[c.id]={n,t:x.t,r:x.r};}
const S=(process.env.SITE?require('path').resolve(process.env.SITE)+'/':require('path').join(__dirname,'../../'))+'mods3.js';let s=fs.readFileSync(S,'utf8');
s=s.replace(/\/\/ MODS_AB : vide[^\n]*\n/,'// MODS_AB : Abysse refaite par le Stratège le 03/12/2026 : chaque LR (avec deux partenaires des meilleures équipes Abysse), dans sa meilleure équipe, sans module puis les 6 paires, 16 combats identiques (mêmes graines) par réglage.\n');
s=s.replace(/export const MODS_AB = \{[^;]*\};/,'export const MODS_AB = '+JSON.stringify(out)+';');
fs.writeFileSync(S,s);console.log(Object.keys(out).length,'cartes', Object.values(out).map(x=>x.n).join(', '));
